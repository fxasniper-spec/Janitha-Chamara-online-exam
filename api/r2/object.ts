import { S3Client, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';

const SUPABASE_URL = (process.env.SUPABASE_URL || 'https://ambzljoujgrubdzydyhs.supabase.co').replace(/\/+$/, '');
const SUPABASE_PUBLISHABLE_KEY =
  process.env.SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_OpNR3OJm2-tl1zu1J8ZzuQ_PXWrXvQz';

const SAFE_KEY_RE = /^(exam-pdfs|lecturer-images|portal-images|uploads)\/[a-zA-Z0-9._-]+$/;
const SAFE_EXT_MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  endpoint: string;
  bucketName: string;
  publicUrl: string;
  publicBases: string[];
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
  const rawR2Public = (process.env.R2_PUBLIC_URL || '').trim().replace(/\/+$/, '');
  const rawVitePublic = (process.env.VITE_R2_PUBLIC_URL || '').trim().replace(/\/+$/, '');
  const publicUrl = rawR2Public || rawVitePublic;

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

  const publicBases = Array.from(new Set([rawR2Public, rawVitePublic].filter(Boolean)));
  return { accountId, accessKeyId, secretAccessKey, endpoint, bucketName, publicUrl, publicBases };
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

function extractSafeR2Key(
  rawKey: unknown,
  rawUrl: unknown,
  publicBases: string[]
): { key: string | null; externalSkipped: boolean } {
  let candidate = '';
  if (typeof rawKey === 'string' && rawKey.trim()) {
    candidate = rawKey.trim().replace(/^\/+/, '');
  } else if (typeof rawUrl === 'string' && rawUrl.trim()) {
    const trimmed = rawUrl.trim();
    const matchedBase = publicBases.find((base) => trimmed.startsWith(`${base}/`));
    if (!matchedBase) {
      return { key: null, externalSkipped: true };
    }
    candidate = trimmed.slice(matchedBase.length + 1).split('?')[0].split('#')[0];
  }
  try {
    candidate = decodeURIComponent(candidate);
  } catch {
    // Keep raw candidate if malformed URI sequence
  }
  if (!candidate || candidate.includes('..')) {
    return { key: null, externalSkipped: false };
  }
  if (!SAFE_KEY_RE.test(candidate)) {
    return { key: null, externalSkipped: false };
  }
  return { key: candidate, externalSkipped: false };
}

function getSafeMimeForKey(key: string): string | null {
  const lower = key.toLowerCase();
  const match = lower.match(/\.[a-z0-9]+$/);
  return match ? SAFE_EXT_MIME[match[0]] || null : null;
}

export async function GET(request: Request): Promise<Response> {
  try {
    const cfg = getR2Config();
    const reqUrl = new URL(request.url);
    const rawKey = reqUrl.searchParams.get('key');
    const parsed = extractSafeR2Key(rawKey, null, cfg.publicBases);
    if (!parsed.key) {
      return Response.json({ error: 'Invalid or missing R2 object key.' }, { status: 400 });
    }
    const safeMime = getSafeMimeForKey(parsed.key);
    if (!safeMime) {
      return Response.json({ error: 'Unsupported R2 file type.' }, { status: 400 });
    }

    const s3 = new S3Client({
      region: 'auto',
      endpoint: cfg.endpoint,
      credentials: {
        accessKeyId: cfg.accessKeyId,
        secretAccessKey: cfg.secretAccessKey,
      },
    });

    const obj = await s3.send(
      new GetObjectCommand({
        Bucket: cfg.bucketName,
        Key: parsed.key,
      })
    );

    if (!obj.Body) {
      return Response.json({ error: 'Object not found.' }, { status: 404 });
    }

    const bytes = await obj.Body.transformToByteArray();
    return new Response(Buffer.from(bytes), {
      status: 200,
      headers: {
        'Content-Type': safeMime,
        'Content-Length': String(bytes.byteLength),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (err) {
    const statusCode = (err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode;
    if (statusCode === 404 || (err instanceof Error && /NoSuchKey/i.test(err.name || err.message))) {
      return Response.json({ error: 'Object not found.' }, { status: 404 });
    }
    const message = err instanceof Error ? err.message : 'Cloudflare R2 fetch failed.';
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request): Promise<Response> {
  const auth = await verifyAdminToken(request.headers.get('authorization'));
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const cfg = getR2Config();
    const reqUrl = new URL(request.url);
    const body = (await request.json().catch(() => ({}))) as {
      key?: unknown;
      url?: unknown;
    };
    const rawKey = body?.key ?? reqUrl.searchParams.get('key');
    const rawPdfUrl = body?.url ?? reqUrl.searchParams.get('url');
    const parsed = extractSafeR2Key(rawKey, rawPdfUrl, cfg.publicBases);

    if (parsed.externalSkipped) {
      return Response.json(
        { ok: true, skipped: true, reason: 'URL does not belong to configured R2 public domain.' },
        { status: 200 }
      );
    }
    if (!parsed.key) {
      return Response.json({ error: 'No matching R2 object key provided.' }, { status: 400 });
    }

    const s3 = new S3Client({
      region: 'auto',
      endpoint: cfg.endpoint,
      credentials: {
        accessKeyId: cfg.accessKeyId,
        secretAccessKey: cfg.secretAccessKey,
      },
    });

    await s3.send(
      new DeleteObjectCommand({
        Bucket: cfg.bucketName,
        Key: parsed.key,
      })
    );

    return Response.json({ ok: true, deletedKey: parsed.key }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Cloudflare R2 delete failed.';
    return Response.json({ error: message }, { status: 500 });
  }
}
