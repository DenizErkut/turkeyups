// /tr (gizli Türkçe sürüm) için Basic Auth. Şifre TR_PASSWORD ortam değişkeninden gelir.
// Değişken tanımlı değilse /tr herkese kapalıdır (güvenli varsayılan).
export const config = { matcher: ['/tr', '/tr/:path*'] };

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export default function middleware(request) {
  const pass = process.env.TR_PASSWORD;
  const h = request.headers.get('authorization') || '';
  if (pass && h.startsWith('Basic ')) {
    try {
      const cred = atob(h.slice(6));
      const given = cred.slice(cred.indexOf(':') + 1);
      if (safeEqual(given, pass)) return; // devam
    } catch {}
  }
  return new Response('Yetkisiz', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="TR", charset="UTF-8"',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
}
