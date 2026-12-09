export async function GET(): Promise<Response> {
  const publicUrl = (process.env.R2_PUBLIC_URL || process.env.VITE_R2_PUBLIC_URL || '')
    .trim()
    .replace(/\/+$/, '');

  let safePublicUrl = '';
  if (publicUrl) {
    try {
      const parsed = new URL(publicUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        safePublicUrl = publicUrl;
      }
    } catch {
      safePublicUrl = '';
    }
  }

  return Response.json(
    {
      configured: Boolean(safePublicUrl),
      publicUrl: safePublicUrl,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=60',
      },
    }
  );
}
