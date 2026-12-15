// Tek yerden değiştirilebilen site ayarları.
// Not: Telefon / adres / e-posta OGS Power'ın yayındaki sitesi ve kataloğundan alınmıştır.
export const CONFIG = {
  domain: 'https://turkeyups.com',
  brand: 'TURKEY UPS',
  brandSub: 'by OGS Power',
  legalName: 'OGS POWER LTD. ŞTİ.',
  yearsExperience: 30, // OGS anlatımıyla tutarlı (30 yıl)
  countries: 50, // "50+ ülke"
  phone: '+90 216 706 32 25',
  fax: '+90 216 706 32 26',
  mobile: '+90 537 780 01 76',
  whatsapp: '905377800176',
  indexNowKey: '6ba22725e5f89ecffa96e4347046ff7f',
  emailInfo: 'info@ogspower.com',
  emailExport: 'export@ogspower.com',
  addressLines: {
    ar: ['يلكن بلازا، حي كورتكوي، شارع أنقرة رقم 289/21', 'بلوك B، الطابق 2، بنديك، إسطنبول، تركيا'],
    fr: ['Yelken Plaza, Kurtköy Mah., Ankara Cad. No:289/21', 'Bloc B, 2e étage, Pendik, Istanbul, Turquie'],
    ru: ['Yelken Plaza, Kurtköy Mah., Ankara Cad. No:289/21', 'Блок B, 2 этаж, Пендик, Стамбул, Турция'],
    tr: ['Yelken Plaza, Kurtköy Mah., Ankara Cad. No:289/21', 'B Blok Kat:2, Pendik, İstanbul, Türkiye'],
  },
  social: [], // şimdilik gösterilmiyor (hesaplar doğrulanınca doldurulur)
  productPhotos: true, // Ürün fotoğrafları: Innovasis tabanlı (markasız, OGS logolu); lambda/lota/kappa kullanıcı görselinden (marka temizlenmiş), cabinets-spare-parts kod render
  publicLangs: ['ar', 'fr', 'ru'], // herkese açık diller (ilk = varsayılan)
  hiddenLangs: ['tr'], // yalnızca /tr/ adresinden, indekslenmez
  geo: { lat: 40.8963, lon: 29.2297 }, // Pendik/Kurtköy yaklaşık
};

export const LANG_META = {
  ar: { dir: 'rtl', name: 'العربية', short: 'AR', locale: 'ar_SA', hreflang: 'ar' },
  fr: { dir: 'ltr', name: 'Français', short: 'FR', locale: 'fr_FR', hreflang: 'fr' },
  ru: { dir: 'ltr', name: 'Русский', short: 'RU', locale: 'ru_RU', hreflang: 'ru' },
  tr: { dir: 'ltr', name: 'Türkçe', short: 'TR', locale: 'tr_TR', hreflang: 'tr' },
};
export const ALL_LANGS = ['ar', 'fr', 'ru', 'tr'];
