# TURKEY UPS — SEO ve GEO planı (Arapça + Fransızca)

Bu belge hem **yapılanları** hem **canlıya çıkınca yapılacakları** listeler. Arama hacmi rakamı **uydurulmamıştır**; anahtar kelimeler Search Console / Google Keyword Planner ile doğrulanmalıdır.

## 1. Kodla yapılanlar (siteye gömülü)

| Alan | Uygulama |
|---|---|
| Başlık / açıklama | Tüm herkese açık sayfalarda dile özgü, 20–70 karakter başlık, 70–175 karakter açıklama (`build/seo.mjs`). Ürün sayfalarında `ÜRÜN güç — tür | TURKEY UPS` + CTA; kategorilerde "… fabriqués en Turquie / صناعة تركية". |
| Çok dillilik | `hreflang` ar/fr + `x-default`, sitemap'te xhtml alternatifleri, kök yönlendirme. `/tr/` hiçbirinde yok. |
| Sosyal önizleme | `og:image` 1200×630 (marka, ürün/kategori görselleri), `twitter:card=summary_large_image`. Görseller `python3 build/og.py` ile üretilir. |
| Yapılandırılmış veri | Organization (+ OGS POWER ana kuruluş, iletişim, `knowsAbout`), WebSite, BreadcrumbList (iç sayfalar), CollectionPage + ItemList (kategoriler), Product (marka, üretici, görsel, güç aralığı), FAQPage (ana sayfa + kategoriler). |
| Görünür SSS | Ana sayfa (5) ve kategori sayfalarında; JSON-LD ile birebir aynı metin (Google kuralı: yalnızca sayfada görünen içerik). |
| GEO | `/llms.txt` (İngilizce özet + ar/fr bağlantı listeleri), net olgusal SSS yanıtları, tutarlı varlık adı (TURKEY UPS / OGS POWER), ürün başına tek, açıklayıcı sayfa. `robots.txt` yapay zekâ botlarını engellemez. |
| Erişilebilirlik / içerik | Tüm görsellerde anlamlı `alt` (`ÜRÜN — tür`), tek `h1`, mantıklı başlık hiyerarşisi. |
| Otomatik denetim | `node build/check.mjs`: başlık/açıklama uzunluğu, og:image, JSON-LD geçerliliği, BreadcrumbList, alt, `</<`, llms.txt'te `/tr/` yok. |

## 2. Anahtar kelime kümeleri (doğrulanmamış hipotez)

**Arapça (hedef: Suudi, Irak, Libya, Cezayir, Fas, Mısır, Körfez):**
- أجهزة UPS / يو بي إس / مزود طاقة غير منقطع
- منظم جهد (ستابلايزر) / منظم جهد سيرفو / منظم جهد ثلاثي الطور
- محوّل تردد / عاكس (انفرتر) / انفرتر شمسي
- شاحن بطاريات / مقوّم شحن
- مصنّع UPS تركي / مصدّر UPS من تركيا / UPS صناعي 3 فاز
- UPS للمستشفيات / لمراكز البيانات / للمصانع

**Fransızca (hedef: Fas, Cezayir, Tunus, Senegal, Fildişi Sahili, Kamerun, Fransa):**
- onduleur UPS industriel / onduleur online triphasé / UPS modulaire
- stabilisateur de tension (servo / statique) / régulateur de tension triphasé
- convertisseur de fréquence 50/60 Hz / onduleur solaire
- chargeur de batterie industriel / redresseur chargeur
- fabricant d'onduleurs en Turquie / fournisseur UPS export

Not: ürün adı sorguları (ALFA, STIGMA…) marka bilinirliği olmadan düşük hacimlidir; asıl trafik "kategori + Türkiye üretimi" ve kullanım alanı sorgularından gelir.

## 3. Canlıya çıkınca (siz/ekip) yapılacaklar

1. **Alan adı bağla**, üretim dalını `main`'e taşı (bkz. README). Bağlamadan önce haber verin.
2. **Google Search Console** (domain mülkü, DNS doğrulama) → `sitemap.xml` gönder. **Bing Webmaster Tools** → içe aktar (Copilot/ChatGPT arama Bing indeksinden beslenir).
3. **Google Business Profile**: Pendik adresi, telefon, WhatsApp, kategori "UPS sistemleri tedarikçisi". Arapça/Fransızca açıklama.
4. **Dizinler / B2B**: Alibaba, Made-in-Turkey, TİM / İstanbul Sanayi Odası üye profili, Kompass, Europages, Tradekey — hepsinde **aynı** firma adı, adres, telefon ve `turkeyups.com` bağlantısı (NAP tutarlılığı).
5. **ogspower.com → turkeyups.com** karşılıklı bağlantı (aynı firma; Organization `parentOrganization` ile tutarlı).
6. **İçerik (ar/fr)** — ayda 2 makale: "UPS kapasitesi nasıl hesaplanır", "online mı line-interactive mi", "servo mu statik regülatör mü", "50/60 Hz dönüşüm ne zaman gerekir". Her makale kısa tanım + tablo + SSS ile; LLM'lerin alıntılaması için ilk paragraf doğrudan yanıt olsun. İnsan editör şart.
7. **WhatsApp Business** profili (katalog, çalışma saatleri) — dönüşümün asıl kanalı.
8. **Ölçüm**: Search Console (sorgu/ülke), WhatsApp tıklama olayı (ileride), "AI'dan gelen" yönlendirmeler (referrer: chatgpt.com, perplexity.ai, copilot.microsoft.com). Her ay 10 sorguluk "AI görünürlük" elle testi (Arapça+Fransızca soru → marka anılıyor mu).
9. **Sertifika / referans** yayınlandıkça Organization şemasına `hasCredential` ve sayfaya ekleyin (süresi dolmuş belge yayınlamayın).

## 4. Karar / onay gerektirenler

- ISO 9001/14001 belgeleri katalogda **Ağustos 2024'te sona ermiş** görünüyor; güncel belge yoksa site metinlerindeki ISO ifadeleri kaldırılmalı (SSS'ler sertifika iddiası içermez).
- "Jeneratör" ifadesi Hakkımızda'da var, sitede jeneratör ürünü yok (katalogda PENTA3000 dizel jeneratör sayfası var, eklenmedi).
- Misyon/vizyon metinleri taslaktır, onay gerekir. "25 yıl" ifadesi OGS'in "30 yıl" anlatımıyla tutarlı hâle getirilmeli.
- Referans/müşteri yorumları ogspower.com'dan kopyalandı; doğrulanmadı. Gizlilik metni hukuki inceleme ister.
- E-postalar ogspower.com adresleri; turkeyups.com adresi açılırsa güncellenmeli.
- Instagram/X bağlantıları tahminidir; doğrulayın.
- Ürün fotoğrafları düşük çözünürlüklü (300–900 px); yüksek çözünürlüklü fotoğraf `og:image` ve Product şemasının kalitesini artırır.
