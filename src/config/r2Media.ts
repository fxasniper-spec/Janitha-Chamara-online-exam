const rawViteR2PublicUrl = (import.meta.env.VITE_R2_PUBLIC_URL || '').trim().replace(/\/+$/, '');

function sanitizePublicBaseUrl(raw: string): string {
  if (!raw) return '';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return raw;
    }
  } catch {
    return '';
  }
  return '';
}

export const VITE_R2_PUBLIC_URL = sanitizePublicBaseUrl(rawViteR2PublicUrl);

export function isR2PublicConfigured(): boolean {
  return Boolean(VITE_R2_PUBLIC_URL);
}

export function buildR2PublicUrl(key: string): string {
  const cleanKey = String(key || '').trim().replace(/^\/+/, '');
  if (!cleanKey || cleanKey.includes('..')) return '';
  if (VITE_R2_PUBLIC_URL) {
    return `${VITE_R2_PUBLIC_URL}/${cleanKey}`;
  }
  return `/api/r2/object?key=${encodeURIComponent(cleanKey)}`;
}

export function resolveR2MediaUrl(urlOrKey: string | undefined | null, fallbackUrl = ''): string {
  const s = String(urlOrKey || '').trim();
  if (!s) return fallbackUrl;
  if (/^https?:\/\//i.test(s) || /^(\.\/|\/)?assets\//i.test(s)) {
    return s;
  }
  if (/^(exam-pdfs|lecturer-images|portal-images|uploads)\/[a-zA-Z0-9._-]+$/.test(s)) {
    return buildR2PublicUrl(s) || fallbackUrl;
  }
  return fallbackUrl;
}
