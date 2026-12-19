// Statik site üretici: dict/products → site/{ar,fr,tr}/…  (çıktı depoya da işlenir; Vercel build adımı gerekmez)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { CONFIG, LANG_META, ALL_LANGS } from './config.mjs';
import { UI, CATS, CAT_ALIASES, CAT_ORDER, SERVICES, CERTS, REFS, IDX } from './dict.mjs';
import { F, S, V } from './specdict.mjs';
import { PRODUCTS, FEATURED } from './products.mjs';
import { art, logoSvg, sprite, factorySvg, icon, faviconSvg } from './art.mjs';
import { PAGE_SEO, CAT_TITLE_SUFFIX, PROD_DESC_CTA, FAQ_TITLE, FAQ, fit, organizationSchema, websiteSchema, breadcrumbSchema, faqSchema, itemListSchema, llmsTxt } from './seo.mjs';
const SHOW_PHOTOS = CONFIG.productPhotos === true;
const PHOTOS = SHOW_PHOTOS ? JSON.parse(fs.readFileSync(new URL('./photos.json', import.meta.url), 'utf8')) : {};
const PHOTOS_XS = SHOW_PHOTOS ? JSON.parse(fs.readFileSync(new URL('./photos-xs.json', import.meta.url), 'utf8')) : {};
const PHOTOS_SM = SHOW_PHOTOS ? JSON.parse(fs.readFileSync(new URL('./photos-sm.json', import.meta.url), 'utf8')) : {};
const CAT_PHOTO = { ups: 'alfa-3000-10-160', stabilizers: 'eta-30000', converters: 'zeta', inverters: 'sigma-industrial', chargers: 'heta', other: 'cabinets-spare-parts' };
// Ürün fotoğrafı varsa <img>, yoksa vektör yer tutucu
function photo(p, large = false, slug = p.slug, alt = p.name) {
  const d = PHOTOS[slug];
  if (!SHOW_PHOTOS) return '';
  if (!d) return art(p, large);
  const smw = PHOTOS_SM[slug];
  const xsw = PHOTOS_XS[slug];
  const set = !large && smw ? ` srcset="${xsw ? `/assets/img/products/${slug}-xs.webp ${xsw}w, ` : ''}/assets/img/products/${slug}-sm.webp ${smw}w, /assets/img/products/${slug}.webp ${d[0]}w" sizes="(max-width: 700px) 60vw, 380px"` : '';
  return `<img class="photo" src="/assets/img/products/${slug}.webp"${set} width="${d[0]}" height="${d[1]}" alt="${esc(alt || '')}"${large ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'site');

// ───────── yardımcılar ─────────
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PARAMS = () => ({ years: CONFIG.yearsExperience, countries: CONFIG.countries, brand: CONFIG.brand, legal: CONFIG.legalName, email: CONFIG.emailInfo });
function fill(str, p) { return str.replace(/\{(\w+)\}/g, (m, k) => (p[k] !== undefined ? p[k] : m)); }
const u = (key, lang, extra = {}) => {
  const row = UI[key];
  if (!row) throw new Error('UI anahtarı yok: ' + key);
  return fill(row[IDX[lang]], { ...PARAMS(), ...extra });
};
const isHidden = (lang) => CONFIG.hiddenLangs.includes(lang);
const dirOf = (lang) => LANG_META[lang].dir;
const arrow = (lang) => (dirOf(lang) === 'rtl' ? '←' : '→');
const DEFAULT_LANG = CONFIG.publicLangs[0]; // varsayılan dil kökte yayınlanır (/), diğerleri /fr/, /tr/
const langPrefix = (lang) => (lang === DEFAULT_LANG ? '' : `/${lang}`);
const url = (lang, p = '') => `${langPrefix(lang)}${p}` || '/'; // p: '' | '/about/' ...
const abs = (lang, p = '') => CONFIG.domain + url(lang, p || '/');
const prodUrl = (lang, slug) => url(lang, `/product/${slug}/`);
const catUrl = (lang, cat) => url(lang, `/products/${cat}/`);
const byCat = (cat) => PRODUCTS.filter((p) => p.cat === cat);
const prodName = (p) => p.name;
const prodKind = (p, lang) => p.kind[IDX[lang]];
const featText = (f, lang) => {
  const [key, v] = Array.isArray(f) ? f : [f];
  const row = F[key];
  if (!row) throw new Error('Özellik anahtarı yok: ' + key);
  return fill(row[IDX[lang]], { v });
};
const sheetHref = (p, lang) => (fs.existsSync(path.join(ROOT, 'assets', 'datasheets', `${p.slug}.pdf`)) ? `/assets/datasheets/${p.slug}.pdf` : wa(lang, 'sheet', p.name));
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const WA_HELLO = {
  gen: ['السلام عليكم، أرغب في الحصول على عرض سعر.', 'Bonjour, je souhaite recevoir un devis.', 'Merhaba, fiyat teklifi almak istiyorum.', 'Здравствуйте, я хотел бы получить коммерческое предложение.'],
  prod: ['السلام عليكم، أرغب في الحصول على عرض سعر للمنتج: {name}', 'Bonjour, je souhaite un devis pour le produit : {name}', 'Merhaba, şu ürün için fiyat teklifi almak istiyorum: {name}', 'Здравствуйте, я хотел бы получить коммерческое предложение на продукт: {name}'],
  sheet: ['السلام عليكم، أرجو إرسال الورقة الفنية (PDF) للمنتج: {name}', 'Bonjour, pourriez-vous m\'envoyer la fiche technique (PDF) du produit : {name} ?', 'Merhaba, şu ürünün teknik föyünü (PDF) rica ediyorum: {name}', 'Здравствуйте, пришлите, пожалуйста, техническое описание (PDF) продукта: {name}'],
};
const wa = (lang, kind = 'gen', name = '') => waLink(fill(WA_HELLO[kind][IDX[lang]], { name }));
const telHref = (n) => 'tel:' + n.replace(/[^+\d]/g, '');

// ───────── teknik tablo ─────────
// Arapça (RTL) hücrelerde sayı/birim/karşılaştırma işaretlerini LTR izole et:
// aksi halde ≤ ≥ < > aynalanır ve "145–295" aralığı ters görünür.
const NUM_RE = /(?:[≤≥<>±]\s?)?\d[\d.,]*(?:\s?[–\-/×]\s?\d[\d.,]*)*\s?(?:%|[A-Za-z]{1,4}\b)?/g;
export function bidi(raw, lang) {
  if (lang !== 'ar') return esc(raw);
  let out = '';
  let last = 0;
  for (const m of raw.matchAll(NUM_RE)) {
    const core = m[0].trimEnd();
    out += esc(raw.slice(last, m.index)) + `<bdi dir="ltr">${esc(core)}</bdi>` + m[0].slice(core.length);
    last = m.index + m[0].length;
  }
  return out + esc(raw.slice(last));
}
function cellVal(v, lang) {
  if (v == null) return '';
  if (typeof v === 'string') return bidi(v, lang);
  if (v.t) {
    const row = V[v.t];
    if (!row) throw new Error('Değer anahtarı yok: ' + v.t);
    return bidi(fill(row[IDX[lang]], { v: v.v }), lang);
  }
  throw new Error('Geçersiz değer: ' + JSON.stringify(v));
}
const label = (k, lang) => {
  if (!S[k]) throw new Error('Etiket anahtarı yok: ' + k);
  return esc(S[k][IDX[lang]]);
};

function specTable(p, lang) {
  const cap = esc(u('prod.specs', lang));
  if (p.matrix) {
    const { head, rows } = p.matrix;
    return `<div class="tablewrap" tabindex="0" role="region" aria-label="${cap}"><table class="spec matrix"><thead><tr>${head.map((h) => `<th scope="col">${label(h, lang)}</th>`).join('')}</tr></thead><tbody>${rows
      .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${cellVal(c, lang)}</th>` : `<td>${cellVal(c, lang)}</td>`)).join('')}</tr>`)
      .join('')}</tbody></table></div>`;
  }
  if (!p.table) return '';
  const { cols, rows, colPrefix = '' } = p.table;
  if (!cols) {
    return `<div class="tablewrap" tabindex="0" role="region" aria-label="${cap}"><table class="spec"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${label(k, lang)}</th><td>${cellVal(v, lang)}</td></tr>`).join('')}</tbody></table></div>`;
  }
  const head = `<thead><tr><th scope="col">${esc(S.model[IDX[lang]])}</th>${cols.map((c) => `<th scope="col">${esc(colPrefix + c)}</th>`).join('')}</tr></thead>`;
  const body = rows
    .map(([k, v]) => {
      let cells;
      if (Array.isArray(v)) {
        cells = v.map((it) => (typeof it === 'object' && it.s ? `<td colspan="${it.s}">${cellVal(it.x, lang)}</td>` : `<td>${cellVal(it, lang)}</td>`)).join('');
      } else cells = `<td colspan="${cols.length}" class="span">${cellVal(v, lang)}</td>`;
      return `<tr><th scope="row">${label(k, lang)}</th>${cells}</tr>`;
    })
    .join('');
  return `<div class="tablewrap" tabindex="0" role="region" aria-label="${cap}"><table class="spec">${head}<tbody>${body}</tbody></table></div><p class="hint scrollhint">${esc(u('prod.spec.scroll', lang))}</p>`;
}

// ───────── parçalar ─────────
function langSwitch(lang, p) {
  const langs = isHidden(lang) ? ALL_LANGS : CONFIG.publicLangs;
  return `<div class="langs" role="group" aria-label="${esc(u('lang.switch', lang))}">${langs
    .map((l) => `<a href="${url(l, p)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true" class="on"' : ''}>${LANG_META[l].short}</a>`)
    .join('')}</div>`;
}

function header(lang, p) {
  const cats = CAT_ORDER.map((c) => `<a href="${catUrl(lang, c)}">${esc(CATS[c].name[IDX[lang]])}</a>`).join('');
  const link = (href, key, match) => `<a href="${url(lang, href)}"${p === match ? ' aria-current="page"' : ''}>${esc(u(key, lang))}</a>`;
  return `<a class="skip" href="#main">${esc(u('nav.skip', lang))}</a>
<div class="util"><div class="wrap"><span class="util-l"><bdi dir="ltr">${esc(CONFIG.legalName)}</bdi></span><span class="util-r"><a href="tel:${CONFIG.phone.replace(/\s/g, '')}" dir="ltr">${esc(CONFIG.phone)}</a><a href="mailto:${CONFIG.emailExport}" dir="ltr" class="mail-x">${esc(CONFIG.emailExport)}</a><a href="mailto:${CONFIG.emailInfo}" dir="ltr" class="mail-i">${esc(CONFIG.emailInfo)}</a></span></div></div>
<header class="top"><div class="wrap bar">
<a class="brand" href="${url(lang, '/')}" aria-label="${esc(CONFIG.brand)}">${logoSvg()}<span class="bn">${esc(CONFIG.brand)}<small>${esc(CONFIG.brandSub)}</small></span></a>
<nav id="nav" class="nav" aria-label="${esc(u('nav.menu', lang))}">
${link('/', 'nav.home', '/')}${link('/about/', 'nav.about', '/about/')}
<div class="dd"><a href="${url(lang, '/products/')}"${p.startsWith('/product') ? ' aria-current="page"' : ''}>${esc(u('nav.products', lang))} <span class="caret" aria-hidden="true">▾</span></a><div class="ddmenu">${cats}</div></div>
${link('/services/', 'nav.services', '/services/')}${link('/catalog/', 'nav.catalog', '/catalog/')}${link('/contact/', 'nav.contact', '/contact/')}
</nav>
<div class="tools">${langSwitch(lang, p)}<a class="topcta" href="${wa(lang)}" target="_blank" rel="noopener">${esc(u('cta.price', lang))} <b>${arrow(lang) === '←' ? '↖' : '↗'}</b></a></div>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="${esc(u('nav.menu', lang))}"><span></span><span></span><span></span></button>
</div></header>`;
}

function footer(lang) {
  const cats = CAT_ORDER.map((c) => `<li><a href="${catUrl(lang, c)}">${esc(CATS[c].name[IDX[lang]])}</a></li>`).join('');
  const nav = [['/', 'nav.home'], ['/about/', 'nav.about'], ['/products/', 'nav.products'], ['/services/', 'nav.services'], ['/catalog/', 'nav.catalog'], ['/contact/', 'nav.contact'], ['/privacy/', 'footer.privacy']]
    .map(([h, k]) => `<li><a href="${url(lang, h)}">${esc(u(k, lang))}</a></li>`)
    .join('');
  return `<footer class="foot"><div class="wrap">
<div class="foot-grid">
<div class="foot-brand"><a class="brand light" href="${url(lang, '/')}">${logoSvg()}<span class="bn">${esc(CONFIG.brand)}<small>${esc(CONFIG.brandSub)}</small></span></a><p>${esc(u('footer.about', lang))}</p><p class="foot-ogs">${esc(u('brand.ogs', lang))}</p></div>
<div><h3>${esc(u('footer.cats', lang))}</h3><ul>${cats}</ul></div>
<div><h3>${esc(u('footer.menu', lang))}</h3><ul>${nav}</ul></div>
<div><h3>${esc(u('nav.contact', lang))}</h3><ul class="plain">
<li><a href="${telHref(CONFIG.phone)}" dir="ltr">${esc(CONFIG.phone)}</a></li>
<li><a href="${telHref(CONFIG.mobile)}" dir="ltr">${esc(CONFIG.mobile)}</a></li>
<li><a href="mailto:${CONFIG.emailExport}" dir="ltr" class="mail-x">${esc(CONFIG.emailExport)}</a></li>
<li><a href="mailto:${CONFIG.emailInfo}" dir="ltr" class="mail-i">${esc(CONFIG.emailInfo)}</a></li></ul></div>
</div>
<div class="foot-bottom"><span>© ${new Date().getFullYear()} <bdi dir="ltr">${esc(CONFIG.legalName)}</bdi> · ${esc(u('footer.rights', lang))}</span><span class="soc">${socialBoxes()}</span><a href="#top">${esc(u('footer.top', lang))} ↑</a></div>
</div></footer>
<a class="fab" href="${wa(lang)}" target="_blank" rel="noopener" aria-label="${esc(u('cta.price', lang))} — WhatsApp"><span class="fab-t">${esc(u('cta.price', lang))}</span><span class="fab-i">${icon('wa')}</span></a>`;
}

const eyebrow = (txt, dark = false) => `<div class="eyebrow${dark ? ' dark' : ''}"><i></i>${txt}</div>`;
const btn = (href, txt, lang, cls = '', ext = false) => `<a class="btn ${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(txt)} <span aria-hidden="true">${lang && dirOf(lang) === 'rtl' ? '↖' : '↗'}</span></a>`;
let LAST_CRUMBS = null;
const pageHead = (title, lead, lang, crumbs) => (LAST_CRUMBS = crumbs, `<section class="pagehead"><div class="wrap"><nav class="crumbs" aria-label="breadcrumb">${crumbs.map(([h, t]) => (h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`)).join('<i>/</i>')}</nav><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></section>`);
const crumbHome = (lang) => [url(lang, '/'), u('nav.home', lang)];

function faqSection(lang, key) {
  const items = FAQ[key];
  if (!items) return '';
  return `<section class="section tint faq-s"><div class="wrap narrow"><h2 class="h2s">${esc(FAQ_TITLE[IDX[lang]])}</h2><div class="faq">${items
    .map((it) => `<details><summary>${esc(it.q[IDX[lang]])}</summary><p>${esc(it.a[IDX[lang]])}</p></details>`)
    .join('')}</div></div></section>`;
}

function prodCard(p, lang) {
  return `<article class="card prod"><a class="cardlink" href="${prodUrl(lang, p.slug)}" aria-label="${esc(prodName(p))}"></a>
${SHOW_PHOTOS ? `<div class="card-art">${photo(p, false, p.slug, `${p.name} — ${prodKind(p, lang)}`)}</div>` : ''}
<div class="card-body"><span class="tag">${esc(CATS[p.cat].short[IDX[lang]])}</span><h3>${esc(prodName(p))}</h3><p class="kind">${esc(prodKind(p, lang))}</p>${p.range ? `<p class="range" dir="ltr">${esc(p.range)}</p>` : ''}<span class="more">${esc(u('cta.more', lang))} ${arrow(lang)}</span></div></article>`;
}

function quoteForm(lang, selected = '') {
  const opts = PRODUCTS.map((p) => `<option value="${esc(p.name + ' ' + p.range)}"${selected === p.slug ? ' selected' : ''}>${esc(p.name + (p.range ? ' — ' + p.range : ''))}</option>`).join('');
  return `<form class="quote" id="quote" data-wa="${CONFIG.whatsapp}" data-mail="${CONFIG.emailInfo}" data-prefix="${esc(u('form.msgprefix', lang))}" data-required="${esc(u('form.required', lang))}" data-labels='${esc(JSON.stringify({ name: u('form.name', lang), email: u('form.email', lang), phone: u('form.phone', lang), product: u('form.subject', lang) }))}' action="mailto:${CONFIG.emailInfo}" method="post" enctype="text/plain">
<div class="form-head"><b>${esc(u('form.title', lang))}</b></div>
<label>${esc(u('form.name', lang))}<input name="name" required autocomplete="name" placeholder="${esc(u('form.name.ph', lang))}"></label>
<div class="form-row"><label>${esc(u('form.email', lang))}<input type="email" name="email" autocomplete="email" dir="ltr" placeholder="name@company.com"></label>
<label>${esc(u('form.phone', lang))}<input name="phone" autocomplete="tel" dir="ltr" placeholder="+"></label></div>
<label>${esc(u('form.subject', lang))}<select name="product"><option value="">${esc(u('form.subject.ph', lang))}</option>${opts}<option value="${esc(u('form.other', lang))}">${esc(u('form.other', lang))}</option></select></label>
<label>${esc(u('form.message', lang))}<textarea name="message" rows="4" required placeholder="${esc(u('form.message.ph', lang))}"></textarea></label>
<button class="btn submit" type="submit">${esc(u('form.send', lang))} <span aria-hidden="true">${dirOf(lang) === 'rtl' ? '↖' : '↗'}</span></button>
<button class="linkbtn" type="button" data-mailto>${esc(u('form.sendmail', lang))}</button>
<p class="hint">${esc(u('form.note', lang))}</p><div class="notice" role="alert" aria-live="polite"></div></form>`;
}


const SOC_SVG = {
  Facebook: '<path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/>',
  Instagram: '<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.1" cy="6.9" r="1.2"/>',
  'X (Twitter)': '<path d="M17.7 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.7 3zm-1.1 16.2h1.7L7.3 4.7H5.5l11.1 14.5z"/>',
  YouTube: '<path fill-rule="evenodd" d="M7.5 5h9A4.5 4.5 0 0 1 21 9.5v5a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 14.5v-5A4.5 4.5 0 0 1 7.5 5zM10 9v6l5.2-3z"/>',
  LinkedIn: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.84-2 3.8-2 4.06 0 4.8 2.67 4.8 6.14V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/>',
};
const socialBoxes = () => `<ul class="sboxes">${CONFIG.social.map((s) => `<li><a class="sbox" href="${s.url}" target="_blank" rel="noopener me" aria-label="${esc(s.name + ' — ' + s.handle)}" title="${esc(s.name)}"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false">${SOC_SVG[s.name] || ''}</svg></a></li>`).join('')}</ul>`;
const socialBar = (lang) => (CONFIG.social.length ? `<section class="socbar"><div class="wrap"><span class="socbar-t">${esc(u('contact.social', lang))}</span>${socialBoxes()}</div></section>` : '');

function contactBlock(lang, withSocial = false) {
  const addr = CONFIG.addressLines[lang].map(esc).join('<br>');
  const item = (k, v) => `<div class="contact-item"><span>${esc(u(k, lang))}</span><b>${v}</b></div>`;
  return `${item('contact.tel', `<a href="${telHref(CONFIG.phone)}" dir="ltr">${esc(CONFIG.phone)}</a>`)}
${item('contact.mobile', `<a href="${telHref(CONFIG.mobile)}" dir="ltr">${esc(CONFIG.mobile)}</a> · <a href="${wa(lang)}" target="_blank" rel="noopener">${esc(u('cta.whatsapp', lang))}</a>`)}
${item('contact.fax', `<span dir="ltr">${esc(CONFIG.fax)}</span>`)}
${item('contact.email', `<a href="mailto:${CONFIG.emailExport}" dir="ltr" class="mail-x">${esc(CONFIG.emailExport)}</a><br><a href="mailto:${CONFIG.emailInfo}" dir="ltr" class="mail-i">${esc(CONFIG.emailInfo)}</a>`)}
${item('contact.address', `<address><bdi dir="ltr">${esc(CONFIG.legalName)}</bdi><br>${addr}</address>`)}
${item('contact.hours', esc(u('contact.hours.v', lang)))}
${withSocial && CONFIG.social.length ? item('contact.social', socialBoxes()) : ''}`;
}

// ───────── sayfalar ─────────
function homePage(lang) {
  const ar = arrow(lang);
  const cats = CAT_ORDER.map((c) => {
    const list = byCat(c);
    return `<a class="catcard" href="${catUrl(lang, c)}">${SHOW_PHOTOS ? `<div class="catart">${photo(list[0], false, CAT_PHOTO[c], CATS[c].name[IDX[lang]])}</div>` : ''}<div class="catinfo"><h3>${esc(CATS[c].name[IDX[lang]])}</h3><p>${esc(CATS[c].desc[IDX[lang]])}</p><span class="more">${list.length} ${esc(u('products.series', lang))} ${ar}</span></div></a>`;
  }).join('');
  const featured = FEATURED.map((s) => prodCard(PRODUCTS.find((p) => p.slug === s), lang)).join('');
  const after = [1, 2, 3, 4, 5, 6].map((i) => `<li>${icon('check')}<span>${esc(u('after.' + i, lang))}</span></li>`).join('');
  const why = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<div class="why"><span class="n">0${i}</span><h3>${esc(u('why.' + i, lang))}</h3><p>${esc(u('why.' + i + 'd', lang))}</p></div>`).join('');
  const certs = CERTS.map((c) => `<li>${esc(c)}</li>`).join('');
  const refs = REFS.map((r) => `<b>${esc(r)}</b>`).join('');
  const tests = [1, 2, 3].map((i) => `<figure class="test"><blockquote>${esc(u('test.' + i, lang))}</blockquote><figcaption>${esc(u('test.' + i + 'a', lang))}</figcaption></figure>`).join('');
  const body = `
<section class="hero" id="top"><div class="hero-bg"></div><div class="wrap hero-grid${SHOW_PHOTOS ? '' : ' nophoto'}">
<div class="hero-copy">${eyebrow(esc(u('hero.eyebrow', lang)))}<h1>${u('hero.h1', lang)}</h1><p>${esc(u('hero.p', lang))}</p>
<div class="actions">${btn(url(lang, '/products/'), u('cta.discover', lang), lang)}<a class="textlink" href="${url(lang, '/about/')}">${esc(u('cta.knowus', lang))} <span>${ar}</span></a></div>
<div class="proof"><div><strong>${bidi(u('hero.proof1', lang), lang)}</strong><small>${esc(u('hero.proof1s', lang))}</small></div><div class="proofline"></div><div><strong>${bidi(u('hero.proof2', lang), lang)}</strong><small>${esc(u('hero.proof2s', lang))}</small></div></div></div>
${SHOW_PHOTOS ? `<div class="hero-visual" aria-hidden="true"><div class="hero-art"><img class="photo" src="/assets/img/hero-products.webp" srcset="/assets/img/hero-products-900.webp 900w, /assets/img/hero-products.webp 1561w" sizes="(max-width: 900px) 92vw, 640px" width="1561" height="1005" alt="${esc(u('hero.card1b', lang))}" fetchpriority="high" decoding="async"></div>
<div class="hero-cap"><span>${esc(u('hero.card1b', lang))}</span><span>${esc(u('hero.card2b', lang))}</span></div></div>` : ''}
</div></section>
<section class="certstrip"><div class="wrap"><span class="cs-l">${esc(u('sec.certs', lang))}</span><ul>${certs}</ul></div></section>
<section class="section"><div class="wrap"><div class="section-head"><div>${eyebrow(esc(u('sec.range.eyebrow', lang)), true)}<h2>${u('sec.range.h', lang)}</h2></div><p>${esc(u('sec.range.p', lang))}</p></div>
<div class="cat-grid">${cats}</div></div></section>
<section class="section tint"><div class="wrap"><div class="section-head"><div>${eyebrow(esc(u('sec.featured.eyebrow', lang)), true)}<h2>${u('sec.featured.h', lang)}</h2></div>${btn(url(lang, '/products/'), u('cta.all', lang), lang, 'dark')}</div>
<div class="prod-grid">${featured}</div></div></section>
<section class="band"><div class="wrap band-grid"><div>${eyebrow(esc(u('sec.after.eyebrow', lang)))}<p class="guar">${esc(u('sec.after.guarantee', lang))}</p><h2>${u('sec.after.h', lang)}</h2>${btn(url(lang, '/contact/'), u('cta.contactnow', lang), lang)}</div><ul class="checks">${after}</ul></div></section>
<section class="stats"><div class="wrap stats-grid"><div><b>${CONFIG.yearsExperience}<span>+</span></b><small>${esc(u('sec.stats.years', lang))}</small></div><div><b>${CONFIG.countries}<span>+</span></b><small>${esc(u('sec.stats.countries', lang))}</small></div><div><b>${PRODUCTS.length}</b><small>${esc(u('sec.stats.series', lang))}</small></div><div><b dir="ltr">24/7</b><small>${esc(u('sec.stats.support', lang))}</small></div></div></section>
<section class="section about-s"><div class="wrap about-grid"><div class="about-image"><div class="image-label"><b>${CONFIG.yearsExperience}</b><span>${u('sec.about.badge', lang)}</span></div>${factorySvg()}<small>${esc(u('sec.about.img', lang))}</small></div>
<div class="about-copy">${eyebrow(esc(u('sec.about.eyebrow', lang)), true)}<h2>${u('sec.about.h', lang)}</h2><p>${esc(u('sec.about.p', lang))}</p><h3 class="mini">${esc(u('sec.certs', lang))}</h3><ul class="certs">${certs}</ul>${btn(url(lang, '/about/'), u('cta.knowus', lang), lang, 'dark')}</div></div></section>
<section class="section tint"><div class="wrap"><div class="section-head"><div>${eyebrow(esc(u('sec.why.eyebrow', lang)), true)}<h2>${u('sec.why.h', lang)}</h2></div>${btn(url(lang, '/contact/'), u('cta.contactnow', lang), lang, 'dark')}</div><div class="why-grid">${why}</div></div></section>
<section class="section refs"><div class="wrap"><div class="section-head"><div>${eyebrow(esc(u('sec.refs.eyebrow', lang)), true)}<h2>${u('sec.refs.h', lang)}</h2></div><p>${esc(u('sec.refs.p', lang))}</p></div><div class="logos">${refs}</div><p class="hint">${esc(u('sec.refs.note', lang))}</p>
<h3 class="mini">${esc(u('sec.test.h', lang))}</h3><div class="tests">${tests}</div></div></section>
${faqSection(lang, 'home')}
<section class="contact" id="contact"><div class="wrap contact-grid"><div class="contact-left">${eyebrow(esc(u('contact.eyebrow', lang)))}<h2>${u('contact.h', lang)}</h2><p>${esc(u('contact.p', lang))}</p>${contactBlock(lang, true)}</div>${quoteForm(lang)}</div></section>`;
  return { title: PAGE_SEO.home.t[IDX[lang]], desc: PAGE_SEO.home.d[IDX[lang]], body, faq: FAQ.home, schema: [organizationSchema(), websiteSchema(lang)] };
}

function aboutPage(lang) {
  const certs = CERTS.map((c) => `<li>${esc(c)}</li>`).join('');
  const body = `${pageHead(esc(u('about.h1', lang)), esc(u('about.lead', lang)), lang, [crumbHome(lang), [null, u('about.h1', lang)]])}
<section class="section"><div class="wrap prose-grid"><div class="prose"><p class="ogsnote">${esc(u('brand.ogs', lang))}</p><p class="lead2">${esc(u('about.p1', lang))}</p><p>${esc(u('about.p2', lang))}</p><p>${esc(u('about.p4', lang))}</p><p>${esc(u('about.p3', lang))}</p>
<h2>${esc(u('about.exp.h', lang))}</h2><p>${esc(u('about.exp.p', lang))}</p>

<h2>${esc(u('about.quality.h', lang))}</h2><p>${esc(u('about.quality', lang))}</p>
<h2>${esc(u('about.ops.h', lang))}</h2><p>${esc(u('about.ops', lang))}</p></div>
<aside class="side"><div class="sidecard"><h3><bdi dir="ltr">${esc(CONFIG.legalName)}</bdi></h3><p>${CONFIG.addressLines[lang].map(esc).join('<br>')}</p><p><a href="${telHref(CONFIG.phone)}" dir="ltr">${esc(CONFIG.phone)}</a></p></div>
<div class="sidecard"><h3>${esc(u('about.cert.h', lang))}</h3><ul class="certs">${certs}</ul></div>
<div class="sidecard dark"><div class="statline"><b>${CONFIG.yearsExperience}+</b><span>${esc(u('sec.stats.years', lang))}</span></div><div class="statline"><b>${CONFIG.countries}+</b><span>${esc(u('sec.stats.countries', lang))}</span></div>${btn(url(lang, '/contact/'), u('cta.quote', lang), lang)}</div></aside></div></section>
<section class="section tint mv-s"><div class="wrap"><div class="mv"><div class="mvcard"><span class="n">01</span><h2>${esc(u('about.mission.h', lang))}</h2><p>${esc(u('about.mission', lang))}</p></div><div class="mvcard"><span class="n">02</span><h2>${esc(u('about.vision.h', lang))}</h2><p>${esc(u('about.vision', lang))}</p></div></div></div></section>`;
  return { title: PAGE_SEO.about.t[IDX[lang]], desc: PAGE_SEO.about.d[IDX[lang]], body };
}

function productsPage(lang) {
  const secs = CAT_ORDER.map((c) => `<section class="section ${CAT_ORDER.indexOf(c) % 2 ? 'tint' : ''}" id="${c}"><div class="wrap"><div class="section-head"><div><h2>${esc(CATS[c].name[IDX[lang]])}</h2></div><p>${esc(CATS[c].desc[IDX[lang]])}</p></div><div class="prod-grid">${byCat(c).map((p) => prodCard(p, lang)).join('')}</div></div></section>`).join('');
  return { title: PAGE_SEO.products.t[IDX[lang]], desc: PAGE_SEO.products.d[IDX[lang]], body: pageHead(esc(u('products.h1', lang)), esc(u('products.lead', lang)), lang, [crumbHome(lang), [null, u('products.h1', lang)]]) + secs };
}

function categoryPage(lang, c) {
  const name = CATS[c].name[IDX[lang]];
  const body = `${pageHead(esc(name), esc(CATS[c].desc[IDX[lang]]), lang, [crumbHome(lang), [url(lang, '/products/'), u('products.h1', lang)], [null, name]])}
<section class="section"><div class="wrap"><div class="prod-grid">${byCat(c).map((p) => prodCard(p, lang)).join('')}</div>${CAT_ALIASES[c]?.[lang] ? `<p class="aliases"><b>${esc(u('cat.alias', lang))}:</b> <span>${CAT_ALIASES[c][lang].map(esc).join(' · ')}</span></p>` : ''}</div></section>
${faqSection(lang, c)}`;
  const list = byCat(c);
  return {
    title: fit([name + CAT_TITLE_SUFFIX[IDX[lang]], `${name} | ${CONFIG.brand}`, name]), desc: CATS[c].desc[IDX[lang]], body, faq: FAQ[c], og: SHOW_PHOTOS ? `/assets/og/${CAT_PHOTO[c]}.jpg` : undefined,
    schema: itemListSchema(lang, name, list, (x) => abs(lang, `/product/${x.slug}/`)),
  };
}

function productPage(lang, p) {
  const cat = CATS[p.cat].name[IDX[lang]];
  const feats = p.feats.map((f) => `<li>${icon('check')}<span>${esc(featText(f, lang))}</span></li>`).join('');
  const rel = byCat(p.cat).filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => prodCard(x, lang)).join('');
  const kind = prodKind(p, lang);
  const body = `${pageHead(esc(p.name), esc(kind), lang, [crumbHome(lang), [url(lang, '/products/'), u('products.h1', lang)], [catUrl(lang, p.cat), cat], [null, p.name]])}
<section class="section"><div class="wrap prod-hero${SHOW_PHOTOS ? '' : ' nophoto'}">${SHOW_PHOTOS ? `<div class="prod-art">${PHOTOS[p.slug] ? `<button type="button" class="zoom" data-zoom="/assets/img/products/${p.slug}.webp" data-alt="${esc(p.name)}" data-close="${esc(u('prod.zoomclose', lang))}" aria-label="${esc(u('prod.zoom', lang))}: ${esc(p.name)}">${photo(p, true, p.slug, `${p.name} — ${kind}`)}</button>` : photo(p, true, p.slug, `${p.name} — ${kind}`)}</div>` : ''}
<div class="prod-sum"><dl class="facts"><div><dt>${esc(u('prod.category', lang))}</dt><dd>${esc(cat)}</dd></div>${p.range ? `<div><dt>${esc(u('prod.range', lang))}</dt><dd dir="ltr">${esc(p.range)}</dd></div>` : ''}</dl>
<h2 class="mini2">${esc(u('prod.features', lang))}</h2><ul class="checks light">${feats}</ul>
<div class="actions">${btn(wa(lang, 'prod', p.name + (p.range ? ' ' + p.range : '')), u('cta.askprice', lang), lang, '', true)}<a class="btn dark" href="${sheetHref(p, lang)}" target="_blank" rel="noopener">${esc(u('cta.datasheet', lang))} <span aria-hidden="true">↗</span></a></div></div></div></section>
${p.table || p.matrix ? `<section class="section tint"><div class="wrap"><h2 class="h2s">${esc(u('prod.specs', lang))}</h2>${specTable(p, lang)}<p class="hint">${esc(u('prod.note', lang))}</p></div></section>` : ''}
${productSheetPreview(lang, p)}
${rel ? `<section class="section"><div class="wrap"><h2 class="h2s">${esc(u('prod.related', lang))}</h2><div class="prod-grid">${rel}</div></div></section>` : ''}
<section class="contact slim"><div class="wrap"><div class="contact-left"><h2>${esc(u('cta.quote', lang))}</h2><p>${esc(u('contact.p', lang))}</p></div>${quoteForm(lang, p.slug)}</div></section>`;
  const sched = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: kind, category: cat,
    brand: { '@type': 'Brand', name: CONFIG.brand }, manufacturer: { '@type': 'Organization', name: CONFIG.legalName, url: CONFIG.domain },
    url: abs(lang, `/product/${p.slug}/`),
    ...(PHOTOS[p.slug] ? { image: `${CONFIG.domain}/assets/img/products/${p.slug}.webp` } : {}),
    ...(p.range ? { additionalProperty: [{ '@type': 'PropertyValue', name: 'Power range', value: p.range }] } : {}),
  };
  const head = `${p.name}${p.range ? ' ' + p.range : ''}`;
  const f0 = featText(p.feats[0], lang);
  const cta = PROD_DESC_CTA[IDX[lang]];
  const desc = fit([`${head} — ${kind}. ${f0}. ${cta}`, `${head} — ${kind}. ${cta}`, `${head} — ${kind}.`], 160);
  const TITLE_CAT = { ups: ['جهاز UPS', 'Onduleur UPS', 'UPS cihazı', 'ИБП (UPS)'], stabilizers: ['منظم جهد', 'Stabilisateur de tension', 'Voltaj regülatörü', 'Стабилизатор напряжения'], inverters: ['عاكس', 'Onduleur DC/AC', 'İnverter', 'Инвертор'] }; // başlıkta dile özgü sözcük (UPS her dilde aynı yazıldığı için yinelenen başlık çıkıyordu)
  const catShort = p.cat === 'other' ? '' : (TITLE_CAT[p.cat] || CATS[p.cat].short)[IDX[lang]];
  const titles = [`${head} — ${kind} | ${CONFIG.brand}`, `${head} — ${kind}`];
  if (catShort) titles.push(`${head} — ${catShort} | ${CONFIG.brand}`, `${head} — ${catShort}`);
  if (p.cat === 'other') titles.push(`${head} — ${CATS.other.short[IDX[lang]]} | ${CONFIG.brand}`);
  titles.push(`${head} | ${CONFIG.brand}`);
  return { title: fit(titles), desc, body, schema: sched, og: SHOW_PHOTOS ? `/assets/og/${p.slug}.jpg` : undefined };
}

function servicesPage(lang) {
  const cards = SERVICES.map((s, i) => `<article class="svc"><span class="n">0${i + 1}</span>${s.free ? `<em class="free">${esc(u('services.free', lang))}</em>` : ''}<h3>${esc(s.t[IDX[lang]])}</h3><p>${esc(s.d[IDX[lang]])}</p></article>`).join('');
  const body = `${pageHead(esc(u('services.h1', lang)), esc(u('services.lead', lang)), lang, [crumbHome(lang), [null, u('services.h1', lang)]])}
<section class="section"><div class="wrap"><p class="lead2 narrow">${esc(u('services.p', lang))}</p><div class="svc-grid">${cards}</div><div class="actions center">${btn(wa(lang), u('cta.price', lang), lang, '', true)}${btn(url(lang, '/contact/'), u('cta.contactnow', lang), lang, 'dark')}</div></div></section>`;
  return { title: PAGE_SEO.services.t[IDX[lang]], desc: PAGE_SEO.services.d[IDX[lang]], body };
}

const CATALOG_PAGES = JSON.parse(fs.readFileSync(new URL('./catalog-pages.json', import.meta.url), 'utf8'));
function galleryStrip(lang, entries, auto = false) {
  const items = entries.map((c, i) => {
    const alt = `${CONFIG.brand} — ${u('cat.prev.page', lang)} ${i + 1}/${entries.length}: ${c.title}`;
    return `<li><button type="button" class="gal" data-zoom="/assets/catalog/${c.id}-l.webp" data-alt="${esc(alt)}"><img src="/assets/catalog/${c.id}-t.webp" width="${c.w}" height="${c.h}" alt="${esc(alt)}" loading="lazy" decoding="async"><span>${esc(c.title)}</span></button></li>`;
  }).join('');
  return `<div class="strip-wrap"${auto ? ' data-auto="1"' : ''} data-prev="${esc(u('cat.prev.prev', lang))}" data-next="${esc(u('cat.prev.next', lang))}" data-close="${esc(u('prod.zoomclose', lang))}"><ul class="strip">${items}</ul></div>`;
}
function catalogPreview(lang) {
  return `<section class="section tint cat-prev"><div class="wrap"><h2 class="h2s center">${esc(u('cat.prev.h', lang))}</h2><p class="lead2 center">${esc(u('cat.prev.p', lang))}</p>${galleryStrip(lang, CATALOG_PAGES, true)}</div></section>`;
}
function productSheetPreview(lang, p) {
  const e = CATALOG_PAGES.filter((c) => c.slugs.includes(p.slug));
  return e.length ? `<section class="section"><div class="wrap"><h2 class="h2s">${esc(u('prod.sheetprev', lang))}</h2>${galleryStrip(lang, e)}</div></section>` : '';
}

function catalogPage(lang) {
  const rows = PRODUCTS.map((p) => `<tr><th scope="row"><a href="${prodUrl(lang, p.slug)}">${esc(p.name)}</a></th><td>${esc(prodKind(p, lang))}</td><td dir="ltr">${esc(p.range || '—')}</td><td><a class="chip" href="${sheetHref(p, lang)}" target="_blank" rel="noopener" aria-label="${esc(u('cta.datasheet', lang))} — ${esc(p.name)}">PDF</a> <a class="chip dl" href="${sheetHref(p, lang)}" download aria-label="${esc(u('cat.dl', lang))} — ${esc(p.name)}">↓ ${esc(u('cat.dl', lang))}</a></td></tr>`).join('');
  const body = `${pageHead(esc(u('catalog.h1', lang)), esc(u('catalog.lead', lang)), lang, [crumbHome(lang), [null, u('catalog.h1', lang)]])}
${catalogPreview(lang)}
<section class="section"><div class="wrap"><h2 class="h2s">${esc(u('catalog.list.h', lang))}</h2><p class="lead2 narrow">${esc(u('catalog.p', lang))}</p><div class="tablewrap" tabindex="0" role="region" aria-label="${esc(u('catalog.h1', lang))}"><table class="spec list"><thead><tr><th scope="col">${esc(u('catalog.col.series', lang))}</th><th scope="col">${esc(u('catalog.col.type', lang))}</th><th scope="col">${esc(u('catalog.col.power', lang))}</th><th scope="col">${esc(u('catalog.col.action', lang))}</th></tr></thead><tbody>${rows}</tbody></table></div></div></section>`;
  return { title: PAGE_SEO.catalog.t[IDX[lang]], desc: PAGE_SEO.catalog.d[IDX[lang]], body };
}

function contactPage(lang) {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Yelken Plaza Kurtköy Pendik İstanbul')}`;
  const body = `${pageHead(esc(u('contact.h1', lang)), esc(u('contact.lead', lang)), lang, [crumbHome(lang), [null, u('contact.h1', lang)]])}
<section class="contact flat"><div class="wrap contact-grid"><div class="contact-left"><h2>${esc(u('contact.write', lang))}</h2><p>${esc(u('contact.writep', lang))}</p>${contactBlock(lang)}<p><a class="textlink" href="${map}" target="_blank" rel="noopener">${esc(u('contact.address', lang))} — Google Maps <span>${arrow(lang)}</span></a></p></div>${quoteForm(lang)}</div></section>
${socialBar(lang)}`;
  return { title: PAGE_SEO.contact.t[IDX[lang]], desc: PAGE_SEO.contact.d[IDX[lang]], body };
}

function privacyPage(lang) {
  const html = fill(UI['privacy.body'][IDX[lang]], { legal: esc(CONFIG.legalName), email: `<a href="mailto:${CONFIG.emailInfo}" dir="ltr">${CONFIG.emailInfo}</a>` });
  const body = `${pageHead(esc(u('privacy.h1', lang)), '', lang, [crumbHome(lang), [null, u('privacy.h1', lang)]])}<section class="section"><div class="wrap"><div class="prose narrow">${html}</div></div></section>`;
  return { title: PAGE_SEO.privacy.t[IDX[lang]], desc: PAGE_SEO.privacy.d[IDX[lang]], body };
}


// ───────── düzen ─────────
const CSS_HASH = () => crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, 'assets/styles.css'))).update(fs.readFileSync(path.join(ROOT, 'assets/app.js'))).digest('hex').slice(0, 8);

function layout(lang, p, page) {
  const meta = LANG_META[lang];
  const hidden = isHidden(lang);
  const canonical = abs(lang, p);
  const alts = hidden ? '' : CONFIG.publicLangs.map((l) => `<link rel="alternate" hreflang="${LANG_META[l].hreflang}" href="${abs(l, p)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${abs(CONFIG.publicLangs[0], p)}">`;
  const pre = (f) => `<link rel="preload" href="/assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`;
  const fontPreload = lang === 'ar' ? pre('cairo-arabic') + pre('cairo-latin') + pre('cairo-latin-ext') : lang === 'ru' ? pre('manrope-cyrillic') + pre('manrope-latin') : pre('manrope-latin') + pre('dmsans-latin');
  const v = CSS_HASH();
  const title = fill(page.title, PARAMS());
  const desc = fill(page.desc, PARAMS());
  const robots = hidden ? '<meta name="robots" content="noindex,nofollow,noarchive">' : '<meta name="robots" content="index,follow,max-image-preview:large">';
  const graph = [].concat(page.schema || []);
  if (page.crumbs && page.crumbs.length > 1) graph.push(breadcrumbSchema(lang, page.crumbs, canonical));
  if (page.faq) graph.push(faqSchema(lang, page.faq));
  const schema = graph.map((g) => `<script type="application/ld+json">${JSON.stringify(g).replace(/</g, '\\u003c')}</script>`).join('');
  const ogPath = page.og && fs.existsSync(path.join(ROOT, page.og.slice(1))) ? page.og : `/assets/og/default-${lang === 'fr' || lang === 'ru' ? lang : 'ar'}.jpg`;
  const ogImg = `${CONFIG.domain}${ogPath}`;
  const banner = hidden ? `<div class="trbar">${esc(u('tr.banner', lang))}</div>` : '';
  return `<!doctype html>
<html lang="${lang}" dir="${meta.dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">${robots}
<link rel="canonical" href="${canonical}">${alts}${lang === DEFAULT_LANG ? LANG_REDIRECT : ''}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canonical}"><meta property="og:locale" content="${meta.locale}"><meta property="og:site_name" content="${esc(CONFIG.brand)}"><meta property="og:image" content="${ogImg}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${ogImg}">
<meta name="theme-color" content="#0a1a2c"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
${fontPreload}
<link rel="stylesheet" href="/assets/styles.css?v=${v}">${schema}</head>
<body class="lang-${lang}">${sprite()}${banner}${header(lang, p)}<main id="main">${page.body}</main>${footer(lang)}<script src="/assets/app.js?v=${v}" defer></script></body></html>`;
}

// Rusça sayfalarda sayıdan sonra gelen ölçü birimlerini Kiril yazıma çevirir (yalnızca metin düğümleri; etiket, script ve stil dokunulmaz; Kiril içermeyen İngilizce cümleler — ör. katalog sayfası başlıkları — olduğu gibi bırakılır).
const RU_UNITS = { kVA: 'кВА', kW: 'кВт', VA: 'ВА', Hz: 'Гц', VAC: 'В AC', Vdc: 'В DC', VDC: 'В DC', mm: 'мм', kg: 'кг', dB: 'дБ', Ah: 'А·ч', kV: 'кВ', V: 'В', W: 'Вт', A: 'А' };
function ruUnits(html) {
  const re = /(\d)(\s?)(kVA|kW|kV|VAC|VDC|Vdc|VA|Hz|mm|kg|dB|Ah|V|W|A)(?![A-Za-z0-9])/g;
  return html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/).map((part, i) => (i % 2 ? part : (/[Ѐ-ӿ]/.test(part) || !/[a-z]{4,}/.test(part.replace(/Solar/g, '')) ? part.replace(re, (m, d, sp, u) => `${d}${sp || ' '}${RU_UNITS[u]}`) : part))).join('');
}

// ───────── üretim ─────────
function write(rel, content) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

// Tarayıcı/cihaz dili Fransızca veya Rusçaysa (ve kullanıcı dili elle seçmediyse) Arapça sayfa yerine ilgili dildeki karşılığı açılır.
const LANG_REDIRECT = `<script>(function(){try{var s=localStorage.getItem('lang');var l=s||((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();var c=l.indexOf('fr')===0?'fr':l.indexOf('ru')===0?'ru':'';if(c){var a=document.querySelector('link[rel=alternate][hreflang='+c+']');if(a)location.replace(new URL(a.href).pathname+location.search+location.hash)}}catch(e){}})();</script>`;

const PAGE_HASH = new Map();
// Görsel adresleri değişmez önbellekte (1 yıl) olduğundan içerik özetiyle sürümlenir
const IMG_V = new Map();
const imgVer = (u) => { if (!IMG_V.has(u)) { const f = path.join(ROOT, u); IMG_V.set(u, fs.existsSync(f) ? crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8) : ''); } return IMG_V.get(u); };
const versionImgs = (html) => html.replace(/(?<=["\s,])(\/assets\/img\/[\w\/.-]+?\.(?:webp|jpg|png))(?=["\s,])/g, (m) => { const v = imgVer(m); return v ? `${m}?v=${v}` : m; });
function emit(lang, p, fn) {
  LAST_CRUMBS = null;
  const page = fn();
  page.crumbs = LAST_CRUMBS;
  const out = layout(lang, p, page);
  const rel = `${langPrefix(lang) ? langPrefix(lang).slice(1) + '/' : ''}${p.replace(/^\//, '')}index.html`;
  const final = versionImgs(lang === 'ru' ? ruUnits(out) : out);
  PAGE_HASH.set(rel, crypto.createHash('sha1').update(final.replace(/\?v=[0-9a-f]+/g, '')).digest('hex').slice(0, 12));
  write(rel, final);
}

export function buildAll() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const pages = []; // { lang, p }
  for (const lang of ALL_LANGS) {
    const defs = [
      ['/', homePage], ['/about/', aboutPage], ['/products/', productsPage], ['/services/', servicesPage],
      ['/catalog/', catalogPage], ['/contact/', contactPage], ['/privacy/', privacyPage],
    ];
    for (const [p, fn] of defs) { emit(lang, p, () => fn(lang)); pages.push({ lang, p }); }
    for (const c of CAT_ORDER) { const p = `/products/${c}/`; emit(lang, p, () => categoryPage(lang, c)); pages.push({ lang, p }); }
    for (const pr of PRODUCTS) { const p = `/product/${pr.slug}/`; emit(lang, p, () => productPage(lang, pr)); pages.push({ lang, p }); }
  }
  // varlıklar
  fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
  fs.cpSync(path.join(ROOT, 'assets'), path.join(OUT, 'assets'), { recursive: true });
  write('assets/favicon.svg', faviconSvg);
  fs.copyFileSync(path.join(ROOT, 'assets/favicon.ico'), path.join(OUT, 'favicon.ico'));

  write('404.html', `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>404 — ${esc(CONFIG.brand)}</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/styles.css?v=${CSS_HASH()}"></head>
<body class="lang-ar nf"><main class="nf-box"><h1>404</h1><p>${esc(u('notfound.p', 'ar'))}</p><p dir="ltr">${esc(u('notfound.p', 'fr'))}</p><p dir="ltr">${esc(u('notfound.p', 'ru'))}</p><p><a class="btn" href="/">العربية</a> <a class="btn dark" href="/fr/">Français</a> <a class="btn dark" href="/ru/">Русский</a></p></main></body></html>`);
  // sitemap (yalnızca herkese açık diller; /tr/ yok)
  const pub = pages.filter((x) => !isHidden(x.lang));
  const paths = [...new Set(pub.map((x) => x.p))];
  // lastmod: sayfa içeriği (CSS sürüm eki hariç) değiştiyse bugün, değişmediyse önceki tarih. build/lastmod.json depoda tutulur.
  const today = new Date().toISOString().slice(0, 10);
  const LM_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'lastmod.json');
  const lm = fs.existsSync(LM_FILE) ? JSON.parse(fs.readFileSync(LM_FILE, 'utf8')) : {};
  for (const [rel, h] of PAGE_HASH) if (!lm[rel] || lm[rel].h !== h) lm[rel] = { h, d: today };
  const relOf = (lang, p) => `${langPrefix(lang) ? langPrefix(lang).slice(1) + '/' : ''}${p.replace(/^\//, '')}index.html`;
  const lastmodOf = (lang, p) => (lm[relOf(lang, p)] || { d: today }).d;
  fs.writeFileSync(LM_FILE, JSON.stringify(Object.fromEntries(Object.entries(lm).filter(([k]) => PAGE_HASH.has(k)).sort(([a], [b]) => a.localeCompare(b))), null, 1) + '\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${paths
    .flatMap((p) => CONFIG.publicLangs.map((lang) => `<url><loc>${abs(lang, p)}</loc><lastmod>${lastmodOf(lang, p)}</lastmod>${CONFIG.publicLangs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(l, p)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(CONFIG.publicLangs[0], p)}"/></url>`))
    .join('\n')}\n</urlset>\n`);
  write('llms.txt', llmsTxt({ cats: CAT_ORDER, products: PRODUCTS, prodKind, catName: (c, l) => CATS[c].name[IDX[l]], prodPath: (x) => `/product/${x.slug}/` }));
  // llms-full.txt: herkese açık sayfaların düz metni (yapay zekâ okuyucuları için tek dosya)
  const plain = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/(p|h[1-6]|li|tr|div|section|dt|dd)>/g, '\n').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').replace(/ *\n[ \n]*/g, '\n').trim();
  const fullParts = [`# ${CONFIG.brand} — full text\n\nPlain-text copy of the public pages (Arabic, French, Russian). See /llms.txt for the index.\n`];
  for (const lang of CONFIG.publicLangs) for (const p of paths) {
    const h = fs.readFileSync(path.join(OUT, relOf(lang, p)), 'utf8');
    const m = h.match(/<main[\s\S]*?<\/main>/);
    if (m) fullParts.push(`\n---\n\n## ${abs(lang, p)}\n\n${plain(m[0])}\n`);
  }
  write('llms-full.txt', fullParts.join(''));
  // IndexNow anahtar dosyası (Bing ve diğer arama motorları sahipliği buradan doğrular)
  write(`${CONFIG.indexNowKey}.txt`, CONFIG.indexNowKey);
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${CONFIG.domain}/sitemap.xml\n`);
  return pages;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pages = buildAll();
  console.log(`Üretildi: ${pages.length} sayfa → site/`);
}
