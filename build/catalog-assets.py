# Katalog önizleme görsellerini ve temizlenmiş föyleri üretir (PyMuPDF gerekir).
# Kaynak PDF'ler depoda yok; bkz. README "Katalog önizlemeleri". Çalıştırma: python3 build/catalog-assets.py <kaynak-klasör>
import warnings; warnings.filterwarnings('ignore')
import pymupdf as fitz, json, sys, os, io
from PIL import Image
SRC = sys.argv[1]; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f'{R}/assets/catalog'; DS = f'{R}/assets/datasheets'; os.makedirs(OUT, exist_ok=True)

def save(page, name, w, q):
    z = w / page.rect.width
    pix = page.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
    im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    im.save(f'{OUT}/{name}.webp', quality=q, method=6); return im.size

TITLES = {4:'LAMBDA — Single phase 500-1000VA boiler UPS',5:'LOTA — Single phase 1000/1500W rolling shutter UPS',6:'KAPPA — Line-interactive UPS up to 2000VA',7:'ALFA100 — 1/1 phase 1-10kVA online UPS',8:'ALFA200 — 3/1 phase 10-20kVA online UPS',9:'BETA100 — 1/1 phase 5-15kVA transformer-based online UPS',10:'BETA200 — 3/1 phase 6-40kVA transformer-based online UPS',11:'ALFA3000 — 3/3 phase 10-160kVA IGBT online UPS',12:'ALFA3000 — 3/3 phase 200-650kVA IGBT online UPS',13:'GAMA3000 — 3/3 phase 10-80kVA transformer-based online UPS',14:'GAMA3000 — 3/3 phase 100-300kVA transformer-based online UPS',15:'STIGMA3000 — 3/3 phase 30-900kVA modular online UPS',16:'ETA100 — Single phase servo voltage stabilizer',17:'ETA30000 — Three phase servo voltage stabilizer',18:'OMEGA1000 — Single phase static voltage stabilizer',19:'OMEGA30000 — Three phase static voltage stabilizer',20:'SIGMA — Single and three phase inverters',21:'HETA — Battery charging rectifiers',22:'ZETA — 3 phase 10-1000kVA frequency converters',24:'Transformers & batteries',25:'Spare parts & accessories'}
CAT_SLUGS = {4:['lambda'],5:['lota'],6:['kappa'],7:['alfa-100'],8:['alfa-200'],9:['beta-100'],10:['beta-200'],11:['alfa-3000-10-160'],12:['alfa-3000-200-650'],13:['gama-3000-10-80'],14:['gama-3000-100-300'],15:['stigma-30-900'],16:['eta-100'],17:['eta-30000'],18:['omega-1000'],19:['omega-30000'],20:['sigma-solar','sigma-industrial'],21:['heta'],22:['zeta'],24:['transformers-batteries'],25:['cabinets-spare-parts']}

# 1) Katalog sayfaları: üstteki "www.ogspower.com" yazısı silinir (banner görüntüsü kalır)
cat = fitz.open(f'{SRC}/Catalog.pdf'); entries = {}
for n in TITLES:
    p = cat[n - 1]
    for r in p.search_for('www.ogspower.com'): p.add_redact_annot(r, fill=False)
    p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
    w, h = save(p, f'p{n:02d}-t', 360, 78); save(p, f'p{n:02d}-l', 1240, 82)
    entries[n] = {'id': f'p{n:02d}', 'title': TITLES[n], 'w': w, 'h': h, 'slugs': CAT_SLUGS[n]}

# 2) Katalogda sayfası olmayan 4 ürün: föylerinden; OGS logoları kaldırılır
EXTRA = {'alfa-100-rack': ('ALFA1P 1-10KVA RACKTYPE-TOWER UPS', 'ALFA100-R — 1/1 phase 1-10kVA rack/tower online UPS', []),
         'stigma-10-90': ('STIGMA 10-90kVA MODULAR UPS', 'STIGMA — 3/3 phase 10-90kVA modular online UPS', [17]),
         'stigma-25-200': ('STIGMA200 25-200KVA MODULAR UPS', 'STIGMA250 — 3/3 phase 25-200kVA rack mounted modular UPS', [48]),
         'stigma-40-1500': ('STIGMA500 40-1500KVA MODULAR UPS', 'STIGMA500 — 3/3 phase 40-1500kVA modular online UPS', [33])}
extra = {}
for slug, (fn, title, logos) in EXTRA.items():
    d = fitz.open(f'{SRC}/{fn}.pdf'); lst = []
    for pn, p in enumerate(d):
        for xref in logos:
            for r in p.get_image_rects(xref): p.add_redact_annot(r, fill=(1, 1, 1))
        if logos: p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_REMOVE)
        w, h = save(p, f'ds-{slug}-{pn+1}-t', 360, 78); save(p, f'ds-{slug}-{pn+1}-l', 1240, 82)
        lst.append({'id': f'ds-{slug}-{pn+1}', 'title': f'{title} ({pn+1}/{len(d)})', 'w': w, 'h': h, 'slugs': [slug]})
    extra[slug] = lst
    d.save(f'{DS}/{slug}.pdf', garbage=4, deflate=True)

# 3) SIGMA endüstriyel föyü: OGS logolu kapak ve arka sayfa çıkarılır
d = fitz.open(f'{SRC}/SIGMA IND. INVERTERS.pdf'); d.select([1, 2]); d.save(f'{DS}/sigma-industrial.pdf', garbage=4, deflate=True)

# sıra: katalog sırası + ekstra ürünler ilgili ailenin yanında
order = []
for n in TITLES:
    if n == 15: order += extra['stigma-10-90'] + extra['stigma-25-200']
    order.append(entries[n])
    if n == 7: order += extra['alfa-100-rack']
    if n == 15: order += extra['stigma-40-1500']
json.dump(order, open(f'{R}/build/catalog-pages.json', 'w'), ensure_ascii=False, indent=1)
print(len(order), 'sayfa')
