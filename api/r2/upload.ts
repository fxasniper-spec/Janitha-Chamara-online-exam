import crypto from 'node:crypto';
import path from 'node:path';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const MAX_PDF_BYTES = 10 * 1024 * 1024;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_FOLDERS = new Set(['exam-pdfs', 'lecturer-images', 'portal-images', 'uploads']);

const SUPABASE_URL = (process.env.SUPABASE_URL || 'https://prshxhbqsfwtaayogjxp.supabase.co').replace(/\/+$/, '');
const SUPABASE_PUBLISHABLE_KEY =
  process.env.SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_oJiqCd2iu6rDBOduxqd2pw_LpGJZ_-K';

interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  endpoint: string;
  bucketName: string;
  publicUrl: string;
}

interface DetectedMedia {
  kind: 'pdf' | 'image';
  ext: string;
  contentType: string;
  maxBytes: number;
}

function isDisallowedEndpointHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (!host) return true;
  if (host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '0.0.0.0') return true;
  if (host.startsWith('169.254.') || host.startsWith('10.') || host.startsWith('192.168.')) return true;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return true;
  return false;
}

function getR2Config(): R2Config {
  const accountId = (process.env.R2_ACCOUNT_ID || '').trim();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || '').trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || '').trim();
  const explicitEndpoint = (process.env.R2_ENDPOINT || '').trim();
  const bucketName = (process.env.R2_BUCKET_NAME || '').trim();
  const publicUrl = (process.env.R2_PUBLIC_URL || process.env.VITE_R2_PUBLIC_URL || '')
    .trim()
    .replace(/\/+$/, '');

  if (accountId && !/^[a-zA-Z0-9_-]{8,64}$/.test(accountId)) {
    throw new Error('R2_ACCOUNT_ID format is invalid.');
  }

  const endpoint = explicitEndpoint || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');

  const missing: string[] = [];
  if (!endpoint) missing.push('R2_ACCOUNT_ID');
  if (!accessKeyId) missing.push('R2_ACCESS_KEY_ID');
  if (!secretAccessKey) missing.push('R2_SECRET_ACCESS_KEY');
  if (!bucketName) missing.push('R2_BUCKET_NAME');
  if (!publicUrl) missing.push('R2_PUBLIC_URL');

  if (missing.length > 0) {
    throw new Error(`Missing Cloudflare R2 environment variables: ${missing.join(', ')}`);
  }

  for (const [name, raw] of [
    ['R2_ENDPOINT', endpoint],
    ['R2_PUBLIC_URL', publicUrl],
  ] as const) {
    let parsed: URL;
    try {
      parsed = new URL(raw);
    } catch {
      throw new Error(`${name} must be a valid URL.`);
    }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      throw new Error(`${name} must use http:// or https://.`);
    }
    if (name === 'R2_ENDPOINT' && isDisallowedEndpointHost(parsed.hostname)) {
      throw new Error('R2_ENDPOINT host is not allowed.');
    }
  }

  return { accountId, accessKeyId, secretAccessKey, endpoint, bucketName, publicUrl };
}

function detectSafeMediaType(buf: Buffer): DetectedMedia | null {
  if (buf.length < 12) return null;
  if (buf.subarray(0, 5).toString('ascii') === '%PDF-') {
    return { kind: 'pdf', ext: '.pdf', contentType: 'application/pdf', maxBytes: MAX_PDF_BYTES };
  }
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { kind: 'image', ext: '.png', contentType: 'image/png', maxBytes: MAX_IMAGE_BYTES };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { kind: 'image', ext: '.jpg', contentType: 'image/jpeg', maxBytes: MAX_IMAGE_BYTES };
  }
  const gifSig = buf.subarray(0, 6).toString('ascii');
  if (gifSig === 'GIF87a' || gifSig === 'GIF89a') {
    return { kind: 'image', ext: '.gif', contentType: 'image/gif', maxBytes: MAX_IMAGE_BYTES };
  }
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { kind: 'image', ext: '.webp', contentType: 'image/webp', maxBytes: MAX_IMAGE_BYTES };
  }
  return null;
}

function resolveSafeFolder(rawFolder: unknown, mediaKind: 'pdf' | 'image'): string {
  const candidate = typeof rawFolder === 'string' ? rawFolder.trim().toLowerCase() : '';
  if (candidate && ALLOWED_FOLDERS.has(candidate)) {
    if (mediaKind === 'pdf' && (candidate === 'exam-pdfs' || candidate === 'uploads')) {
      return candidate;
    }
    if (
      mediaKind === 'image' &&
      (candidate === 'lecturer-images' || candidate === 'portal-images' || candidate === 'uploads')
    ) {
      return candidate;
    }
  }
  return mediaKind === 'pdf' ? 'exam-pdfs' : 'portal-images';
}

function buildSafeObjectKey(rawOriginalName: unknown, folder: string, ext: string): string {
  let nameStr = typeof rawOriginalName === 'string' ? rawOriginalName : '';
  try {
    nameStr = decodeURIComponent(nameStr);
  } catch {
    // Keep raw string if malformed URI sequence
  }
  const baseName = path.basename(nameStr).replace(/\.[a-z0-9]+$/i, '');
  const safeStem = baseName
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const rand = crypto.randomBytes(6).toString('hex');
  const filePart = safeStem ? `${Date.now()}-${rand}-${safeStem}${ext}` : `${Date.now()}-${rand}${ext}`;
  return `${folder}/${filePart}`;
}

async function verifyAdminToken(
  authHeader: string | null
): Promise<{ ok: true; userId: string } | { ok: false; status: number; error: string }> {
  const match = (authHeader || '').match(/^Bearer\s+(.+)$/i);
  const token = match ? match[1].trim() : '';
  if (!token) {
    return { ok: false, status: 401, error: 'Authentication required.' };
  }

  try {
    const userResp = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${token}`,
      },
    });
    if (!userResp.ok) {
      return { ok: false, status: 401, error: 'Invalid or expired session.' };
    }
    const user = (await userResp.json()) as { id?: string };
    if (!user || typeof user.id !== 'string' || !user.id) {
      return { ok: false, status: 401, error: 'Invalid user session.' };
    }

    const adminResp = await fetch(
      `${SUPABASE_URL}/rest/v1/admins?user_id=eq.${encodeURIComponent(user.id)}&select=user_id`,
      {
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!adminResp.ok) {
      return { ok: false, status: 403, error: 'Admin verification failed.' };
    }
    const admins = (await adminResp.json()) as Array<{ user_id?: string }>;
    if (!Array.isArray(admins) || admins.length === 0 || admins[0].user_id !== user.id) {
      return { ok: false, status: 403, error: 'Admin access required.' };
    }

    return { ok: true, userId: user.id };
  } catch {
    return { ok: false, status: 502, error: 'Could not verify admin session.' };
  }
}

export async function POST(request: Request): Promise<Response> {
  const auth = await verifyAdminToken(request.headers.get('authorization'));
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const contentType = (request.headers.get('content-type') || '').toLowerCase();
    let fileBuffer: Buffer;
    let originalName: unknown = request.headers.get('x-file-name');
    let requestedFolder: unknown = request.headers.get('x-r2-folder');

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const fileEntry = formData.get('file');
      const formFolder = formData.get('folder');
      if (typeof formFolder === 'string' && formFolder.trim()) {
        requestedFolder = formFolder.trim();
      }
      if (
        !fileEntry ||
        typeof fileEntry !== 'object' ||
        typeof (fileEntry as Blob).arrayBuffer !== 'function'
      ) {
        return Response.json({ error: 'No file found in multipart form field "file".' }, { status: 400 });
      }
      const blob = fileEntry as File;
      if (typeof blob.name === 'string' && blob.name) {
        originalName = blob.name;
      }
      if (blob.size > MAX_PDF_BYTES) {
        return Response.json({ error: 'File exceeds the 10 MB limit.' }, { status: 413 });
      }
      fileBuffer = Buffer.from(await blob.arrayBuffer());
    } else if (
      contentType.includes('application/pdf') ||
      contentType.includes('image/png') ||
      contentType.includes('image/jpeg') ||
      contentType.includes('image/webp') ||
      contentType.includes('image/gif')
    ) {
      fileBuffer = Buffer.from(await request.arrayBuffer());
    } else {
      return Response.json(
        { error: 'Unsupported Content-Type. Expected multipart/form-data, application/pdf, or PNG/JPG/WEBP/GIF.' },
        { status: 415 }
      );
    }

    const detected = detectSafeMediaType(fileBuffer);
    if (!detected) {
      return Response.json(
        { error: 'Unsupported or invalid file. Only PDF, PNG, JPG, WEBP, and GIF files are allowed.' },
        { status: 400 }
      );
    }
    if (detected.kind === 'pdf' && fileBuffer.length < 100) {
      return Response.json({ error: 'Uploaded file is not a valid PDF.' }, { status: 400 });
    }
    if (fileBuffer.length > detected.maxBytes) {
      const maxMb = Math.round(detected.maxBytes / (1024 * 1024));
      return Response.json({ error: `File exceeds the ${maxMb} MB limit.` }, { status: 413 });
    }

    const cfg = getR2Config();
    const s3 = new S3Client({
      region: 'auto',
      endpoint: cfg.endpoint,
      credentials: {
        accessKeyId: cfg.accessKeyId,
        secretAccessKey: cfg.secretAccessKey,
      },
    });

    const folder = resolveSafeFolder(requestedFolder, detected.kind);
    const objectKey = buildSafeObjectKey(originalName, folder, detected.ext);

    await s3.send(
      new PutObjectCommand({
        Bucket: cfg.bucketName,
        Key: objectKey,
        Body: fileBuffer,
        ContentType: detected.contentType,
        CacheControl: 'public, max-age=31536000, immutable',
      })
    );

    const publicUrl = `${cfg.publicUrl}/${objectKey}`;
    return Response.json(
      {
        publicUrl,
        key: objectKey,
        folder,
        contentType: detected.contentType,
        size: fileBuffer.length,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Cloudflare R2 upload failed.';
    return Response.json({ error: message }, { status: 500 });
  }
}
