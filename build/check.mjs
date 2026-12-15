// Doğrulama: çeviri eksikleri, tablo yapısı, iç bağlantılar, SEO/gizlilik kuralları.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONFIG, ALL_LANGS } from './config.mjs';
import { UI, CATS, CAT_ORDER, SERVICES, IDX } from './dict.mjs';
import { F, S, V } from './specdict.mjs';
import { PRODUCTS, FEATURED } from './products.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const ALLOW_EMPTY = new Set(['tr.banner', 'privacy.review', 'cat.h1.suffix', 'cookie.none']);

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    e.isDirectory() ? walk(f, out) : out.push(f);
  }
  return out;
}

export function runChecks() {
  const errors = [];
  const err = (m) => errors.push(m);

  // 1) sözlükler: her girişte tüm diller, boş yok
  const dicts = { UI, F, S, V };
  for (const [dn, d] of Object.entries(dicts)) {
    for (const [k, row] of Object.entries(d)) {
      if (!Array.isArray(row) || row.length !== ALL_LANGS.length) { err(`${dn}.${k}: ${ALL_LANGS.length} dil girişi olmalı`); continue; }
      row.forEach((s, i) => { if (!s && !(dn === 'UI' && ALLOW_EMPTY.has(k))) err(`${dn}.${k}: ${Object.keys(IDX)[i]} boş`); });
      // yer tutucu tutarlılığı
      const ph = row.map((s) => (String(s).match(/\{\w+\}/g) || []).sort().join(','));
      if (new Set(ph).size > 1 && !ALLOW_EMPTY.has(k)) err(`${dn}.${k}: yer tutucular diller arasında farklı (${ph.join(' | ')})`);
    }
  }
  for (const [k, c] of Object.entries(CATS)) for (const f of ['name', 'short', 'desc']) if (c[f].length !== ALL_LANGS.length || c[f].some((x) => !x)) err(`CATS.${k}.${f} eksik`);
  for (const s of SERVICES) for (const f of ['t', 'd']) if (s[f].length !== ALL_LANGS.length || s[f].some((x) => !x)) err(`SERVICES.${s.id}.${f} eksik`);

  // 2) ürün verisi
  const slugs = new Set();
  for (const p of PRODUCTS) {
    if (slugs.has(p.slug)) err(`yinelenen slug: ${p.slug}`);
    slugs.add(p.slug);
    if (!CAT_ORDER.includes(p.cat)) err(`${p.slug}: bilinmeyen kategori`);
    if (!p.kind || p.kind.length !== ALL_LANGS.length || p.kind.some((x) => !x)) err(`${p.slug}: kind tüm dillerde olmalı`);
    for (const f of p.feats) { const k = Array.isArray(f) ? f[0] : f; if (!F[k]) err(`${p.slug}: özellik yok → ${k}`); }
    const checkVal = (v, where) => {
      if (v && typeof v === 'object' && v.t && !V[v.t]) err(`${where}: değer anahtarı yok → ${v.t}`);
    };
    if (p.table) {
      const { cols, rows } = p.table;
      for (const [k, v] of rows) {
        if (!S[k]) err(`${p.slug}: etiket yok → ${k}`);
        if (Array.isArray(v)) {
          if (!cols) { err(`${p.slug}.${k}: sütunsuz tabloda dizi`); continue; }
          const n = v.reduce((a, it) => a + (typeof it === 'object' && it.s ? it.s : 1), 0);
          if (n !== cols.length) err(`${p.slug}.${k}: sütun toplamı ${n} ≠ ${cols.length}`);
          v.forEach((it) => checkVal(typeof it === 'object' && it.s ? it.x : it, `${p.slug}.${k}`));
        } else checkVal(v, `${p.slug}.${k}`);
      }
    }
    if (p.matrix) {
      for (const h of p.matrix.head) if (!S[h]) err(`${p.slug}: matrix başlığı yok → ${h}`);
      for (const r of p.matrix.rows) {
        if (r.length !== p.matrix.head.length) err(`${p.slug}: matrix satırı ${r[0]?.t || r[0]} hücre sayısı uyuşmuyor`);
        r.forEach((c) => checkVal(c, p.slug));
      }
    }
  }
  for (const s of FEATURED) if (!slugs.has(s)) err(`FEATURED: ${s} yok`);

  // 3) üretilen site
  if (!fs.existsSync(SITE)) { err('site/ yok — önce npm run build'); return errors; }
  const files = walk(SITE);
  const rel = (f) => '/' + path.relative(SITE, f).split(path.sep).join('/');
  const exists = (p) => {
    const clean = decodeURI(p.split('#')[0].split('?')[0]);
    if (!clean) return true;
    const cand = [clean, clean.endsWith('/') ? clean + 'index.html' : clean, clean + '/index.html'];
    return cand.some((c) => fs.existsSync(path.join(SITE, c)) && fs.statSync(path.join(SITE, c)).isFile());
  };
  const seenTitles = new Map();
  const htmls = files.filter((f) => f.endsWith('.html'));
  for (const f of htmls) {
    const html = fs.readFileSync(f, 'utf8');
    const r = rel(f);
    const lang = (r.match(/^\/(fr|ru|tr)\//) || [])[1] || (r === '/404.html' ? undefined : 'ar');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!exists(m[1])) err(`${r}: kırık bağlantı ${m[1]}`);
    if (!lang) continue;
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (!html.includes(`<html lang="${lang}" dir="${dir}">`)) err(`${r}: lang/dir hatalı`);
    if (lang === 'tr') {
      if (!/<meta name="robots" content="noindex,nofollow/.test(html)) err(`${r}: tr sayfasında noindex yok`);
      if (/hreflang=/.test(html.replace(/<a [^>]*hreflang="[^"]*"[^>]*>/g, ''))) err(`${r}: tr sayfasında hreflang alternatifi olmamalı`);
    } else {
      if (!/<meta name="robots" content="index,follow/.test(html)) err(`${r}: robots index değil`);
      for (const l of CONFIG.publicLangs) if (!html.includes(`<link rel="alternate" hreflang="${l}"`)) err(`${r}: hreflang ${l} eksik`);
      if (html.includes('/tr/')) err(`${r}: herkese açık sayfada /tr/ bağlantısı var`);
      // SEO/GEO kuralları (herkese açık sayfalar)
      const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
      const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
      if (seenTitles.has(title)) err(`${r}: title ${seenTitles.get(title)} ile aynı`); else seenTitles.set(title, r);
      if (title.length < 20 || title.length > 70) err(`${r}: title uzunluğu ${title.length} (20–70)`);
      if (desc.length < 70 || desc.length > 175) err(`${r}: description uzunluğu ${desc.length} (70–175)`);
      if (!/<meta property="og:image" content="https:\/\/[^"]+\.jpg"/.test(html)) err(`${r}: og:image yok`);
      if (!html.includes('twitter:card')) err(`${r}: twitter:card yok`);
      const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
      if (!ld.length) err(`${r}: JSON-LD yok`);
      for (const m of ld) { try { JSON.parse(m[1]); } catch { err(`${r}: JSON-LD geçersiz`); } }
      if (!['/index.html', '/fr/index.html', '/ru/index.html'].includes(r) && !html.includes('"BreadcrumbList"')) err(`${r}: BreadcrumbList yok`);
      for (const m of html.matchAll(/<img [^>]*>/g)) if (!/ alt="[^"]+"/.test(m[0])) err(`${r}: img alt boş/yok`);
    }
    if (lang === 'ar' && !/[؀-ۿ]/.test(html)) err(`${r}: Arapça metin yok`);
    if (lang === 'fr' && /[؀-ۿ]/.test(html)) err(`${r}: Fransızca sayfada Arapça karakter var`);
    if (lang === 'ru' && /[؀-ۿ]/.test(html)) err(`${r}: Rusça sayfada Arapça karakter var`);
    if (lang === 'ru' && !/[Ѐ-ӿ]/.test(html)) err(`${r}: Rusça (Kiril) metin yok`);
    if (lang === 'fr' && /[Ѐ-ӿ]/.test(html)) err(`${r}: Fransızca sayfada Kiril karakter var`);
    if (/\{[a-z]+\}/.test(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''))) err(`${r}: doldurulmamış yer tutucu`);
    if (/ogspower\.com\/wp-content/.test(html)) err(`${r}: OGS görseli referansı`);
    if (!/<h1[ >]/.test(html)) err(`${r}: h1 yok`);
    if (/<\/</.test(html)) err(`${r}: bozuk etiket ("</<")`);
  }
  const sm = fs.existsSync(path.join(SITE, 'sitemap.xml')) ? fs.readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8') : '';
  if (!sm) err('sitemap.xml yok');
  if (/\/tr\//.test(sm)) err('sitemap /tr/ içeriyor');
  const robots = fs.existsSync(path.join(SITE, 'robots.txt')) ? fs.readFileSync(path.join(SITE, 'robots.txt'), 'utf8') : '';
  if (/\/tr/.test(robots)) err('robots.txt /tr yolunu ele veriyor');
  const llms = fs.existsSync(path.join(SITE, 'llms.txt')) ? fs.readFileSync(path.join(SITE, 'llms.txt'), 'utf8') : '';
  if (!llms) err('llms.txt yok');
  if (/\/tr\//.test(llms)) err('llms.txt /tr/ içeriyor');
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = runChecks();
  if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} hata`); process.exit(1); }
  console.log('Tüm denetimler geçti.');
}
