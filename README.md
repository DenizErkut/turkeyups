# TURKEY UPS — turkeyups.com

OGS Power'ın TURKEY UPS sitesi. Statik HTML; Arapça (varsayılan, RTL) ve Fransızca herkese açık, Türkçe sürüm (`/tr/`) yalnızca ekibin metin kontrolü içindir.

## Komutlar

```bash
npm run build   # build/ → site/ üretir (117 sayfa = 39 sayfa × 3 dil)
npm run check   # çeviri, bağlantı, SEO ve gizlilik denetimleri
npm test        # build + denetimler (node:test)
npm run serve   # http://localhost:4173 yerel önizleme
```

`site/` klasörü commit'lenir; Vercel build çalıştırmaz, `site/` dizinini olduğu gibi sunar (`vercel.json`).

## Yapı

| Yol | İçerik |
|---|---|
| `build/config.mjs` | Marka, telefon, e-posta, adres, alan adı, diller |
| `build/dict.mjs` | Arayüz metinleri; her kayıt `[ar, fr, tr]` |
| `build/specdict.mjs` | Ürün özellik ve teknik tablo etiketleri/değerleri |
| `build/products.mjs` | 26 ürün (veri sayfalarından) |
| `build/art.mjs` | Yer tutucu vektör ürün görselleri (OGS görseli kullanılmaz) |
| `build/build.mjs` | Şablonlar ve üretici |
| `assets/` | `styles.css`, `app.js` |

Metin değiştirince `npm run build && npm run check` çalıştırıp `site/` ile birlikte commit'le.

## Gizli Türkçe sürüm (`/tr/`)

- Her sayfada `noindex,nofollow,noarchive` meta etiketi ve `X-Robots-Tag` başlığı (`vercel.json`) var.
- Herkese açık sayfalardan bağlantı yok; sitemap ve robots.txt'de geçmez; hreflang yok.
- `middleware.js` ile Basic Auth korumalıdır (kullanıcı adı boş bırakılabilir). Şifre Vercel'de `TR_PASSWORD` ortam değişkeniyle verilir; değişken yoksa `/tr` herkese kapalıdır. Not: bu katman yalnızca Vercel'de çalışır, yerel önizlemede (`npm run serve`) koruma yoktur.

## Teklif formu

Sunucu tarafı yok; form mesajı hazırlar, WhatsApp (`+90 537 780 01 76`) veya e-posta ile gönderir. Hiçbir veri saklanmaz.

## Ürün fotoğrafları

Ürün fotoğrafları (`assets/img/products`) Innovasis görsellerinden türetilmiştir: marka/model yazıları temizlenmiş, OGS logosu eklenmiştir. Lambda, lota ve kappa kullanıcının sağladığı görsellerden (damga/marka temizlenmiş, OGS logolu), cabinets-spare-parts ise kodla çizilmiş render. Tüm ürünlerin fotoğrafı vardır.

`assets/img/products/*.webp` dosyaları OGS ürün kataloglarındaki fotoğraflardan kırpılıp optimize edilmiştir (26 ürün). Çoğunun çözünürlüğü düşüktür (kaynak 300–900 px). Yeni/daha net bir fotoğraf eklemek için aynı adla (`<slug>.webp`) dosyayı değiştirip `build/photos.json` içine boyutunu yazın; fotoğrafı olmayan ürün otomatik olarak vektör yer tutucuya döner.

## SEO / GEO

Strateji ve yapılacaklar: `docs/seo-geo-plan.md`. Kod tarafı `build/seo.mjs` (başlık/açıklama, SSS, JSON-LD, `llms.txt`). OG görselleri ve logo: `python3 build/og.py` (Pillow). `node build/check.mjs` SEO kurallarını denetler.

### Fotoğraf kalitesi
Kaynak fotoğraflar kataloglardan (300–500 px) alınmış, **Real-ESRGAN x4plus** ile 4× yükseltilip 2×'e indirilmiştir (en uzun kenar ≤ 1800 px). Bu yapay zekâ ile detay tahminidir; gerçek çözünürlük yerine geçmez. Fabrikadan yüksek çözünürlüklü fotoğraf gelirse `assets/img/products/<slug>.webp` üzerine yazıp `build/photos.json` boyutlarını güncelleyin.

### Katalog önizlemeleri
`assets/catalog/*` ve `build/catalog-pages.json`, `python3 build/catalog-assets.py <OGS PDF klasörü>` ile üretilir (PyMuPDF + Pillow gerekir; kaynak PDF'ler depoda yoktur). Betik katalog sayfalarındaki "www.ogspower.com" yazısını siler, STIGMA föylerindeki OGSPOWER logolarını kaldırır ve SIGMA endüstriyel föyünden logolu kapak/arka sayfayı çıkarır; çıktılar `assets/datasheets/` altına yazılır.

## Diller

Arapça (varsayılan, `/`), Fransızca (`/fr/`), **Rusça (`/ru/`, herkese açık, indekslenir)** ve gizli Türkçe (`/tr/`). Sözlük girişleri `[ar, fr, tr, ru]` sırasındadır; Rusça metinler `build/ru.mjs` içinde (anahtar: Türkçe metin) tutulur ve `applyRu()` ile eklenir. Rusça metinlerin anadili Rusça olan biri tarafından gözden geçirilmesi gerekir. Ürün tablolarındaki bazı ham değerler (ör. "kVA", "VAC (full load)", marka adları) çevrilmemiştir.
