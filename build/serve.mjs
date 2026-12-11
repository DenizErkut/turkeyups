// Yerel önizleme: node build/serve.mjs [port]   (Vercel yönlendirmelerini taklit eder)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site');
const PORT = Number(process.argv[2] || 4173);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') { const fr = /^fr/i.test(req.headers['accept-language'] || ''); res.writeHead(307, { Location: fr ? '/fr/' : '/ar/' }); return res.end(); }
  const tryFiles = [p, p + (p.endsWith('/') ? 'index.html' : '/index.html')];
  for (const t of tryFiles) {
    const f = path.join(SITE, t);
    if (f.startsWith(SITE) && fs.existsSync(f) && fs.statSync(f).isFile()) {
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
      return fs.createReadStream(f).pipe(res);
    }
  }
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(path.join(SITE, '404.html')));
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
