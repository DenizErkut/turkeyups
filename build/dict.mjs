// Çeviri sözlüğü. Her giriş: [العربية, Français, Türkçe, Русский]
// Rusça (4. öğe) ru.mjs içindeki eşlemeden applyRu() ile eklenir (anahtar: Türkçe metin).
// Türkçe yalnızca gizli /tr/ kontrol sürümü içindir (yazı denetimi).
import { applyRu } from './ru.mjs';
export const IDX = { ar: 0, fr: 1, tr: 2, ru: 3 };

export const UI = {
  // gezinme
  'cat.alias': ['تُبحث أيضًا بهذه الأسماء', 'Également recherché sous les noms', 'Şu adlarla da aranır'],
  'nav.home': ['الرئيسية', 'Accueil', 'Ana Sayfa'],
  'nav.about': ['من نحن', 'À propos', 'Hakkımızda'],
  'nav.products': ['المنتجات', 'Produits', 'Ürünler'],
  'nav.services': ['الخدمات', 'Services', 'Hizmetler'],
  'nav.catalog': ['الكتالوج', 'Catalogue', 'E-katalog'],
  'nav.contact': ['اتصل بنا', 'Contact', 'İletişim'],
  'nav.menu': ['القائمة', 'Menu', 'Menü'],
  'nav.skip': ['تخطَّ إلى المحتوى', 'Aller au contenu', 'İçeriğe geç'],
  'lang.switch': ['اللغة', 'Langue', 'Dil'],
  // düğmeler
  'cta.price': ['احصل على السعر', 'Demander un prix', 'Fiyat Al'],
  'cta.quote': ['اطلب عرض سعر', 'Demander un devis', 'Teklif İste'],
  'cta.contactnow': ['تواصل معنا الآن', 'Contactez-nous', 'Hemen İletişime Geçin'],
  'cta.all': ['جميع المنتجات', 'Tous les produits', 'Tüm Ürünler'],
  'cta.more': ['اقرأ المزيد', 'En savoir plus', 'Detaylar'],
  'cta.datasheet': ['الورقة الفنية (PDF)', 'Fiche technique (PDF)', 'Teknik föy (PDF)'],
  'cta.discover': ['اكتشف منتجاتنا', 'Découvrir nos produits', 'Ürünlerimizi keşfedin'],
  'cta.knowus': ['تعرّف علينا', 'Qui sommes-nous', 'Bizi tanıyın'],
  'cta.askprice': ['اطلب سعر هذا المنتج', 'Demander le prix de ce produit', 'Bu ürün için fiyat isteyin'],
  'cta.back': ['العودة إلى المنتجات', 'Retour aux produits', 'Ürünlere dön'],
  'cta.whatsapp': ['واتساب', 'WhatsApp', 'WhatsApp'],
  // hero
  'hero.eyebrow': ['خبرة {years} عامًا في إلكترونيات القدرة', '{years} ANS D\'EXPERTISE EN ÉLECTRONIQUE DE PUISSANCE', 'GÜÇ ELEKTRONİĞİNDE {years} YILLIK DENEYİM'],
  'hero.h1': ['طاقتك في أمان.<br><em>في كل الظروف.</em>', 'Votre énergie,<br><em>en toute sécurité.</em>', 'Enerjiniz güvende.<br><em>Her koşulda.</em>'],
  'hero.p': [
    'أنظمة UPS ومنظمات الجهد وشواحن البطاريات ومحوّلات التردد والعاكسات. تُصنَّع في إسطنبول وتُصدَّر إلى أكثر من {countries} دولة.',
    'Onduleurs UPS, stabilisateurs de tension, chargeurs de batterie, convertisseurs de fréquence et onduleurs DC/AC. Fabriqués à Istanbul, exportés dans plus de {countries} pays.',
    'UPS, voltaj regülatörü, akü şarj cihazı, frekans konvertörü ve inverter çözümleri. İstanbul\'da üretilir, {countries}+ ülkeye ihraç edilir.',
  ],
  'hero.proof1': ['{years}+ عامًا', '{years}+ ans', '{years}+ yıl'],
  'hero.proof1s': ['من الخبرة الصناعية', 'd\'expérience industrielle', 'sektör deneyimi'],
  'hero.proof2': ['{countries}+ دولة', '{countries}+ pays', '{countries}+ ülke'],
  'hero.proof2s': ['من العملاء حول العالم', 'de clients dans le monde', 'dünya genelinde müşteri'],
  'hero.card1s': ['جودة الطاقة', 'QUALITÉ D\'ÉNERGIE', 'GÜÇ KALİTESİ'],
  'hero.card1b': ['طاقة بلا انقطاع', 'Énergie sans coupure', 'Kesintisiz enerji'],
  'hero.card2s': ['تشغيل موثوق', 'FONCTIONNEMENT FIABLE', 'GÜVENİLİR ÇALIŞMA'],
  'hero.card2b': ['دعم فني على مدار الساعة', 'Assistance technique 24h/24, 7j/7', '7/24 teknik destek'],
  'hero.foot1': ['إسطنبول، تركيا', 'ISTANBUL, TURQUIE', 'İSTANBUL, TÜRKİYE'],
  'hero.foot2': ['نوصل الطاقة إلى المستقبل', 'L\'ÉNERGIE VERS L\'AVENIR', 'ENERJİYİ GELECEĞE TAŞIYORUZ'],
  'ticker.a': ['القدرة بيدك', 'LA PUISSANCE, À VOUS', 'GÜÇ SİZDE'],
  'ticker.b': ['والطاقة منّا', 'L\'ÉNERGIE, DE NOTRE PART', 'ENERJİ BİZDEN'],
  // bölümler
  'sec.range.eyebrow': ['مجموعة المنتجات', 'GAMME DE PRODUITS', 'ÜRÜN GRUBU'],
  'sec.range.h': ['القدرة المناسبة<br><em>لكل احتياج.</em>', 'La bonne puissance<br><em>pour chaque besoin.</em>', 'Her ihtiyaca<br><em>doğru güç.</em>'],
  'sec.range.p': ['حلول طاقة مصمَّمة لحماية أنظمتكم الحرجة وضمان الكفاءة والاستمرارية.', 'Des solutions d\'énergie conçues pour protéger vos systèmes critiques et garantir efficacité et continuité.', 'Kritik sistemlerinizi koruyan, verimlilik ve süreklilik için tasarlanmış güç çözümleri.'],
  'sec.featured.eyebrow': ['سلاسل مميّزة', 'SÉRIES PHARES', 'ÖNE ÇIKAN SERİLER'],
  'sec.featured.h': ['سلاسلنا<br><em>الأكثر طلبًا.</em>', 'Nos séries<br><em>les plus demandées.</em>', 'En çok tercih edilen<br><em>serilerimiz.</em>'],
  'sec.after.eyebrow': ['خدمات ما بعد البيع', 'SERVICE APRÈS-VENTE', 'SATIŞ SONRASI HİZMETLER'],
  'sec.after.guarantee': ['ضمان رضا بنسبة 100%', 'SATISFACTION 100 % GARANTIE', '%100 MEMNUNİYET GARANTİSİ'],
  'sec.after.h': ['خدمة احترافية<br><em>تثقون بها.</em>', 'Un service professionnel<br><em>en toute confiance.</em>', 'Güvenebileceğiniz<br><em>profesyonel hizmet.</em>'],
  'after.1': ['رضا العميل الكامل هو هدفنا الأول.', 'La satisfaction totale du client est notre premier objectif.', 'Tam müşteri memnuniyeti ilk hedefimizdir.'],
  'after.2': ['دعم فني على مدار الساعة طوال أيام الأسبوع.', 'Assistance technique 24h/24 et 7j/7.', 'Haftanın 7 günü 24 saat teknik servis desteği.'],
  'after.3': ['تدريب فني مفصَّل لفرق الصيانة لدى العملاء.', 'Formation technique détaillée pour les équipes de maintenance des clients.', 'Müşterilerin servis personeline ayrıntılı teknik eğitim.'],
  'after.4': ['قطع غيار ووحدات احتياطية متوفرة من المستودع.', 'Pièces de rechange et unités de secours disponibles en stock.', 'Yedek parça ve yedek cihaz tedariki depodan.'],
  'after.5': ['دعم فني مباشر لعملائنا في جميع أنحاء العالم.', 'Assistance technique directe pour nos clients dans le monde entier.', 'Müşterilerimize dünya genelinde doğrudan teknik destek.'],
  'after.6': ['OGS Enerji تخدم السوق المحلي، بينما OGS Power تخدم الأسواق الدولية.', 'OGS Enerji sert le marché local, OGS Power les marchés internationaux.', 'OGS Enerji yerel pazara, OGS Power uluslararası pazara hizmet verir.'],
  'sec.stats.years': ['سنة خبرة', 'ans d\'expérience', 'yıllık deneyim'],
  'sec.stats.countries': ['دولة نصدّر إليها', 'pays desservis', 'ülkeye ihracat'],
  'sec.stats.series': ['سلسلة منتجات', 'séries de produits', 'ürün serisi'],
  'sec.stats.support': ['دعم فني', 'assistance technique', 'teknik destek'],
  'sec.about.eyebrow': ['من المُصنِّع مباشرة', 'DIRECTEMENT DU FABRICANT', 'ÜRETİCİDEN, DOĞRUDAN'],
  'sec.about.h': ['نحن نصنع<br><em>الطاقة.</em>', 'Nous fabriquons<br><em>la puissance.</em>', 'Gücü biz<br><em>üretiyoruz.</em>'],
  'sec.about.p': [
    'نحن شركة رائدة في تطوير وتصنيع إلكترونيات القدرة. بخبرتنا الهندسية الممتدة لأكثر من {years} عامًا وبفريق بحث وتطوير قوي، نطوّر حلولًا مخصَّصة لكل مشروع ونؤمّن طاقة المؤسسات والمستشفيات والمطارات والمنشآت الصناعية.',
    'Développeur et fabricant de premier plan en électronique de puissance, nous sécurisons l\'énergie des entreprises, hôpitaux, aéroports et sites industriels. Forts de plus de {years} ans d\'ingénierie et d\'une équipe R&D solide, nous concevons des solutions sur mesure pour chaque projet.',
    'Güç elektroniği alanında öncü bir geliştirici ve üreticiyiz. {years} yılı aşkın mühendislik tecrübemiz ve güçlü Ar-Ge ekibimizle kurumların, hastanelerin, havalimanlarının ve sanayi tesislerinin enerjisini güvence altına alır, her projeye özel çözümler geliştiririz.',
  ],
  'sec.about.img': ['مصنع إسطنبول', 'SITE DE PRODUCTION · ISTANBUL', 'ÜRETİM TESİSİ · İSTANBUL'],
  'sec.about.badge': ['سنة<br>من الطاقة', 'ANS<br>D\'ÉNERGIE', 'YILDIR<br>GÜÇ VERİYORUZ'],
  'sec.certs': ['الشهادات والمعايير', 'Certifications et normes', 'Sertifikalar ve standartlar'],
  'sec.why.eyebrow': ['لماذا نحن', 'POURQUOI NOUS', 'NEDEN BİZ'],
  'sec.why.h': ['لماذا تختار<br><em>خدماتنا؟</em>', 'Pourquoi nous<br><em>choisir ?</em>', 'Neden bizi<br><em>seçmelisiniz?</em>'],
  'why.1': ['إنتاج مدعوم بالبحث والتطوير', 'Production soutenue par la R&D', 'Ar-Ge destekli üretim'],
  'why.1d': ['نخصّص 5% من رقم أعمالنا للبحث والتطوير.', 'Nous consacrons 5 % de notre chiffre d\'affaires à la R&D.', 'Cirosunun %5\'ini Ar-Ge\'ye ayıran bir yaklaşım.'],
  'why.2': ['أسعار مناسبة', 'Prix compétitifs', 'Uygun fiyat'],
  'why.2d': ['جودة من الدرجة الأولى بتكلفة اقتصادية.', 'Une qualité de premier ordre à un coût maîtrisé.', 'Birinci sınıf kalite, ekonomik maliyet.'],
  'why.3': ['إنتاج حسب الطلب', 'Fabrication sur mesure', 'Özel üretim'],
  'why.3d': ['جهود وترددات وقدرات خاصة وفق احتياج مشروعكم.', 'Tensions, fréquences et puissances spéciales selon votre projet.', 'Projenize özel gerilim, frekans ve güç değerleri.'],
  'why.4': ['تسليم سريع', 'Livraison rapide', 'Hızlı teslimat'],
  'why.4d': ['شحن سريع وآمن إلى جميع الدول.', 'Expéditions rapides et sûres vers tous les pays.', 'Tüm ülkelere hızlı ve güvenli sevkiyat.'],
  'why.5': ['مورِّد معتمد', 'Fournisseur agréé', 'Onaylı tedarikçi'],
  'why.5d': ['مورِّد معتمد لدى Siemens وABB ومترو الرياض ومستشفى PAR في العراق.', 'Fournisseur agréé de Siemens, ABB, du métro de Riyad et de l\'hôpital PAR en Irak.', 'SIEMENS, ABB, Riyad Metrosu ve Irak PAR Hastanesi onaylı tedarikçi.'],
  'why.6': ['دعم قبل البيع', 'Assistance avant-vente', 'Satış öncesi destek'],
  'why.6d': ['نحدد الجهاز الأنسب لاحتياجكم بعد القياسات والدراسة.', 'Nous déterminons l\'équipement adapté après mesures et étude.', 'Ölçüm ve inceleme sonrası size en uygun cihazı belirleriz.'],
  'why.7': ['خدمة ما بعد البيع', 'Service après-vente', 'Satış sonrası servis'],
  'why.7d': ['تركيب وصيانة دورية وصيانة ميدانية وإصلاح.', 'Installation, maintenance périodique, intervention sur site et réparation.', 'Kurulum, periyodik bakım, yerinde servis ve onarım.'],
  'why.8': ['قطع غيار سريعة', 'Pièces de rechange rapides', 'Hızlı yedek parça'],
  'why.8d': ['مخزون قطع الغيار متوفر في المستودع.', 'Stock de pièces détachées disponible en entrepôt.', 'Yedek parça stoğu depoda hazır.'],
  'why.9': ['جودة معتمدة', 'Qualité certifiée', 'Sertifikalı kalite'],
  'why.9d': ['ISO 9001، ISO 14001، CE، SASO، GOST-R، PVOC، SONCAP.', 'ISO 9001, ISO 14001, CE, SASO, GOST-R, PVOC, SONCAP.', 'ISO 9001, ISO 14001, CE, SASO, GOST-R, PVOC, SONCAP.'],
  'sec.refs.eyebrow': ['شركاء موثوقون', 'PARTENAIRES DE CONFIANCE', 'GÜVENİLİR İŞ ORTAKLARI'],
  'sec.refs.h': ['أنظمة طاقة<br><em>تعمل بثقة.</em>', 'Des systèmes d\'énergie<br><em>sur lesquels compter.</em>', 'Güvenle çalışan<br><em>güç sistemleri.</em>'],
  'sec.refs.p': ['في كل مكان تكون فيه الطاقة حرجة، نحن حاضرون مع شركائنا.', 'Partout où l\'énergie est critique, nous sommes aux côtés de nos partenaires.', 'Enerjinin kritik olduğu her yerde iş ortaklarımızla birlikteyiz.'],
  'sec.refs.note': ['أسماء الجهات المذكورة هي مراجع عملاء ومشاريع؛ العلامات التجارية تعود لأصحابها.', 'Les noms cités sont des références clients ; les marques appartiennent à leurs propriétaires.', 'Anılan adlar müşteri/proje referanslarıdır; markalar sahiplerine aittir.'],
  'sec.test.h': ['آراء العملاء', 'Avis de nos clients', 'Müşteri yorumları'],
  'test.1': [
    'بصفتنا شركة تورّد جميع أنواع المستلزمات الطبية إلى الشرق الأوسط، قمنا بتركيب أجهزة UPS مزوَّدة بمحوّلات في عدد كبير من المستشفيات في العراق، وتعمل الأجهزة بشكل ممتاز حتى في ظروف الكهرباء السيئة.',
    'En tant que fournisseur de tout type de matériel médical pour l\'ensemble du Moyen-Orient, nous avons installé des onduleurs à transformateur dans de nombreux hôpitaux en Irak ; ils fonctionnent parfaitement, même dans des conditions électriques difficiles.',
    'Tüm Orta Doğu\'ya her türlü tıbbi malzeme sağlayan bir firma olarak, Irak\'taki çok sayıda hastaneye trafolu UPS kurduk; cihazlar bu kötü elektrik koşullarında bile mükemmel çalışıyor.',
  ],
  'test.1a': ['Melite Intl. — الأردن', 'Melite Intl. — Jordanie', 'Melite Intl. — Ürdün'],
  'test.2': [
    'تم تركيب عشرات أجهزة UPS من OGS Power في أجزاء مختلفة من محطة المترو لدينا ولأغراض متعددة، وجميعها تعمل بلا أعطال منذ فترة طويلة. فلماذا ندفع أكثر مقابل منتجات أوروبية أو أمريكية، بينما يتوفر المنتج نفسه بالتقنية والجودة ذاتها؟',
    'Des dizaines d\'onduleurs OGS Power sont installés dans différentes parties de notre station de métro, pour des usages variés, et tous fonctionnent sans faille depuis longtemps. Pourquoi payer plus cher des produits européens ou américains quand le même produit existe, avec la même technologie et la même qualité ?',
    'Metro istasyonumuzun farklı bölümlerinde, farklı amaçlarla düzinelerce OGS Power marka UPS kuruldu ve hepsi uzun süredir kusursuz çalışıyor. Aynı teknoloji ve kalitede ürün varken neden Avrupa veya Amerika menşeli ürünlere daha fazla ödeyelim?',
  ],
  'test.2a': ['هيئة محطة المترو — الرياض، السعودية', 'Autorité de la station de métro — Riyad, Arabie saoudite', 'Metro İstasyonu İdaresi — Riyad, Suudi Arabistan'],
  'test.3': [
    'بصفتنا شركة مقاولات كهربائية في كينيا، قمنا بتركيب أجهزة OGS Power ونحن راضون جدًا عنها.',
    'En tant qu\'entreprise d\'électricité au Kenya, nous avons installé des équipements OGS Power et nous en sommes très satisfaits.',
    'Kenya\'da faaliyet gösteren bir elektrik taahhüt firması olarak OGS Power cihazları kurduk ve gerçekten memnunuz.',
  ],
  'test.3a': ['Tlexus Co. — كينيا', 'Tlexus Co. — Kenya', 'Tlexus Co. — Kenya'],
  // iletişim / form
  'contact.eyebrow': ['لنتحدث عن مشروعكم', 'PARLONS DE VOTRE PROJET', 'PROJENİZİ KONUŞALIM'],
  'contact.h': ['الحل المناسب<br>لعملكم، <em>بالقدرة المناسبة.</em>', 'La bonne solution<br>pour votre activité, <em>à la bonne puissance.</em>', 'İşiniz için<br>doğru <em>güç.</em>'],
  'contact.p': ['اكتبوا لنا بشأن الطلبات والمنتجات والأسئلة والاقتراحات. سنرد على استفساركم خلال اليوم.', 'Écrivez-nous pour vos commandes, produits, questions et suggestions. Nous répondons dans la journée.', 'Sipariş, ürün, soru ve önerileriniz için bize yazın. Talebiniz gün içinde yanıtlanır.'],
  'contact.tel': ['الهاتف', 'TÉLÉPHONE', 'TELEFON'],
  'contact.fax': ['الفاكس', 'FAX', 'FAKS'],
  'contact.mobile': ['واتساب / جوال', 'WHATSAPP / MOBILE', 'WHATSAPP / CEP'],
  'contact.email': ['البريد الإلكتروني', 'E-MAIL', 'E-POSTA'],
  'contact.address': ['العنوان', 'ADRESSE', 'ADRES'],
  'contact.hours': ['ساعات العمل', 'HORAIRES', 'ÇALIŞMA SAATLERİ'],
  'contact.hours.v': ['الاثنين – السبت: 08:00 – 18:00 · الأحد: مغلق', 'Lundi – samedi : 08h00 – 18h00 · Dimanche : fermé', 'Pazartesi – Cumartesi: 08.00 – 18.00 · Pazar: kapalı'],
  'contact.social': ['تابعونا', 'SUIVEZ-NOUS', 'TAKİP EDİN'],
  'form.title': ['طلب عرض سعر', 'Demande de devis', 'Teklif talebi'],
  'form.name': ['الاسم', 'Nom et prénom', 'Adınız soyadınız'],
  'form.name.ph': ['اكتب اسمك', 'Votre nom', 'Adınızı yazın'],
  'form.email': ['البريد الإلكتروني', 'E-mail', 'E-posta'],
  'form.phone': ['الهاتف / واتساب', 'Téléphone / WhatsApp', 'Telefon / WhatsApp'],
  'form.subject': ['المنتج المطلوب', 'Produit concerné', 'İlgilendiğiniz ürün'],
  'form.subject.ph': ['اختر المنتج', 'Choisir un produit', 'Ürün seçin'],
  'form.other': ['أخرى / لا أعرف بعد', 'Autre / je ne sais pas encore', 'Diğer / henüz bilmiyorum'],
  'form.message': ['رسالتك', 'Votre message', 'Mesajınız'],
  'form.message.ph': ['القدرة، مجال الاستخدام، عدد الأجهزة أو أي سؤال…', 'Puissance, usage, quantité ou toute question…', 'Güç, kullanım alanı, adet veya sorularınız…'],
  'form.send': ['إرسال عبر واتساب', 'Envoyer via WhatsApp', 'WhatsApp ile gönder'],
  'form.sendmail': ['أو أرسل بالبريد الإلكتروني', 'ou envoyer par e-mail', 'veya e-posta ile gönder'],
  'form.note': ['عند الضغط على الزر يُفتح واتساب برسالة جاهزة؛ لا يتم حفظ بياناتك على هذا الموقع.', 'Le bouton ouvre WhatsApp avec un message prérempli ; vos données ne sont pas enregistrées sur ce site.', 'Düğme WhatsApp\'ı hazır mesajla açar; bilgileriniz bu sitede saklanmaz.'],
  'form.msgprefix': ['طلب عرض سعر من الموقع', 'Demande de devis depuis le site', 'Siteden teklif talebi'],
  'form.required': ['يرجى كتابة الاسم والرسالة.', 'Veuillez renseigner le nom et le message.', 'Lütfen ad ve mesaj alanlarını doldurun.'],
  // sayfa başlıkları
  'about.h1': ['من نحن', 'À propos de nous', 'Hakkımızda'],
  'about.lead': ['نسعى إلى تصميم أفضل المنتجات لكم.', 'Nous nous efforçons de concevoir les meilleurs produits pour vous.', 'Sizin için en iyi ürünleri tasarlamak için çalışıyoruz.'],
  'about.p1': [
    'تعمل OGS Power في تطوير إلكترونيات القدرة وتصنيعها وتشغيلها، وتُعدّ من الأسماء الرائدة في هذا المجال. نقدّم لعملائنا في مختلف أنحاء العالم مصادر طاقة إلكترونية وحلولًا للطاقة المتجددة.',
    'OGS Power conçoit, fabrique et exploite des systèmes d\'électronique de puissance, et compte parmi les acteurs de référence du secteur. Notre offre couvre les alimentations électroniques et les solutions d\'énergie renouvelable, destinées à une clientèle présente dans le monde entier.',
    'OGS Power, güç elektroniği sistemlerini geliştiren, üreten ve işleten sektör öncülerindendir. Dünyanın dört bir yanındaki müşterilerimize elektronik güç kaynakları ve yenilenebilir enerji çözümleri sunuyoruz.',
  ],
  'about.p2': [
    'تغطي مجموعتنا أنظمة UPS أحادية الكتلة ومعيارية، بمحوّل أو بدونه، أحادية وثلاثية الطور؛ وعاكسات للاستخدامات الصناعية والمنزلية والشمسية؛ ومحوّلات تردد بمواصفات جهد متعددة، وبخاصة للتطبيقات العسكرية والصناعية؛ ومقوّمات شحن بطاريات أحادية وثلاثية الطور بمستويات جهد متنوعة؛ ومنظمات جهد ساكنة وسيرفو؛ وعاكسات شمسية متصلة بالشبكة ومستقلة عنها؛ ومصادر تيار مستمر حسب الطلب؛ إضافة إلى البطاريات والخزائن وقطع الغيار ومولدات الكهرباء. ويمكنكم الاطلاع على مدى القدرة الكامل لكل منتج في صفحته.',
    'Notre gamme couvre les UPS monobloc et modulaires, avec ou sans transformateur, en monophasé et en triphasé ; les onduleurs pour usages industriels, domestiques et solaires ; les convertisseurs de fréquence sous différentes tensions, notamment pour le militaire et l\'industrie ; les redresseurs-chargeurs de batterie mono et triphasés, pour de nombreux niveaux de tension continue ; les stabilisateurs de tension statiques et à servomoteur ; les onduleurs solaires raccordés ou non au réseau ; les alimentations DC sur mesure ; ainsi que batteries, armoires, pièces de rechange et groupes électrogènes. Les plages de puissance détaillées figurent sur la fiche de chaque produit.',
    'Ürün yelpazemiz; trafolu veya trafosuz, tek ve üç fazlı monoblok ve modüler UPS\'leri; sanayi, ev ve solar kullanım için invertörleri; farklı gerilim değerlerinde, özellikle askeri ve endüstriyel uygulamalara yönelik frekans konvertörlerini; çeşitli DC gerilim seviyelerinde tek ve üç fazlı akü şarj redresörlerini; statik ve servo kontrollü voltaj regülatörlerini; şebekeye bağlı ve bağımsız solar inverterleri; müşteriye özel DC güç kaynaklarını; ayrıca akü, kabin, yedek parça ve jeneratörleri kapsar. Güç aralıklarının ayrıntısı her ürünün sayfasındadır.',
  ],
  'about.p4': [
    'نعمل إلى جانب عملائنا لخفض تكاليف التشغيل، وتحديث المنشآت وصيانتها، وتحقيق استقرار تكاليف الطاقة، ورفع مستوى الراحة داخل المباني، وزيادة موثوقية الإمداد بالطاقة، وحماية البيئة.',
    'Nous travaillons aux côtés de nos clients pour réduire leurs coûts d\'exploitation, moderniser et entretenir leurs installations, stabiliser leurs dépenses d\'énergie, améliorer le confort des occupants, renforcer la fiabilité de l\'alimentation et préserver l\'environnement.',
    'Müşterilerimizle birlikte işletme giderlerini düşürmek, tesisleri yenilemek ve bakımda tutmak, enerji maliyetlerini dengelemek, kullanıcı konforunu artırmak, enerji sürekliliğini güçlendirmek ve çevreyi korumak için çalışıyoruz.',
  ],
  'about.p3': [
    'نفّذنا مشاريع طاقة مراعية للبيئة لصالح جهات محلية ودولية، منها المدارس والمنشآت الصحية والمطارات وهيئات الإسكان، إضافة إلى عملاء من القطاعين التجاري والصناعي.',
    'Nous avons mené à bien des projets énergétiques respectueux de l\'environnement pour des institutions locales et internationales, des écoles, des établissements de santé, des aéroports, des organismes de logement, ainsi que pour des clients commerciaux et industriels.',
    'Yerel ve uluslararası kuruluşlar, okullar, sağlık kurumları, havalimanları, konut idareleri ile ticari ve sanayi müşterileri için çevreye duyarlı enerji projeleri hayata geçirdik.',
  ],
  'brand.ogs': ['TURKEY UPS إحدى شركات OGS POWER.', 'TURKEY UPS est une entreprise OGS POWER.', 'TURKEY UPS, bir OGS POWER kuruluşudur.'],
  'about.exp.h': ['{years} عامًا من النجاح', '{years} ANS DE SUCCÈS', '{years} YILLIK BAŞARI'],
  'about.exp.p': [
    'بخبرة {years} عامًا في المجال، أصبحت OGS Power من رواد أعمال إلكترونيات القدرة وكوّنت قاعدة عملاء واسعة في أكثر من {countries} دولة حول العالم. وبفضل فريق متخصص وخبرة طويلة والتزام راسخ برضا العملاء، نوفّر لكم الموارد اللازمة لتخطيط برنامج الطاقة وتنفيذه، بل وتمويله، بما يحقق فوائد اقتصادية وتشغيلية مستدامة.',
    'Forte de {years} ans d\'expérience, OGS Power est un pionnier de l\'électronique de puissance et compte des clients dans plus de {countries} pays. Grâce à des professionnels expérimentés et un engagement fort envers la satisfaction client, nous vous donnons les moyens de planifier, réaliser et même financer votre programme énergétique, pour des bénéfices économiques et opérationnels durables.',
    '{years} yıllık tecrübesiyle OGS Power, güç elektroniği sektörünün öncülerindendir ve dünya genelinde {countries}\'den fazla ülkede geniş bir müşteri kitlesine ulaşmıştır. Deneyimli ekibimiz ve müşteri memnuniyetine bağlılığımızla; kalıcı ekonomik ve operasyonel fayda sağlayacak enerji programınızı planlamanız, uygulamanız ve finanse etmeniz için gereken kaynakları sunarız.',
  ],
  'about.mission.h': ['رسالتنا', 'Notre mission', 'Misyonumuz'],
  'about.mission': [
    'أن نوفّر مصادر طاقة عالية الجودة بأسعار معقولة، وأن نرافق عملاءنا بخدمة فنية متخصصة قبل البيع وبعده، لتبقى أنظمتهم الحيوية تعمل دون انقطاع، مع احترام البيئة والالتزام بالأنظمة والقوانين.',
    'Fournir des alimentations de haute qualité à des prix raisonnables et accompagner nos clients par un service technique spécialisé avant et après la vente, afin que leurs systèmes critiques fonctionnent sans interruption, dans le respect de l\'environnement et de la réglementation.',
    'Yüksek kaliteli güç kaynaklarını makul fiyatlarla sunmak; satış öncesi ve sonrası uzman teknik hizmetle müşterilerimizin kritik sistemlerinin kesintisiz çalışmasını sağlamak ve bunu çevreye ve mevzuata saygı içinde yapmaktır.',
  ],
  'about.vision.h': ['رؤيتنا', 'Notre vision', 'Vizyonumuz'],
  'about.vision': [
    'أن نكون الخيار المفضَّل عالميًا في إلكترونيات القدرة، حيث يجد كل مشروع مصدر الطاقة المناسب له بسعر في المتناول، وأن نبني مع عملائنا وشركائنا علاقات طويلة الأمد يعتز بها فريقنا.',
    'Devenir une référence mondiale de l\'électronique de puissance, où chaque projet trouve l\'alimentation qui lui convient à un prix accessible, et bâtir avec nos clients et partenaires des relations durables dont nos équipes sont fières.',
    'Güç elektroniğinde dünya çapında tercih edilen bir marka olmak; her projenin kendine uygun güç kaynağına erişilebilir bir fiyatla ulaşmasını sağlamak ve müşterilerimiz ile iş ortaklarımızla ekibimizin gurur duyduğu uzun soluklu ilişkiler kurmaktır.',
  ],
  'about.quality.h': ['سياسة الجودة', 'Politique qualité', 'Kalite politikası'],
  'about.quality': [
    'تلتزم OGS Power بتحقيق رضا العملاء الكامل عبر تقديم أعلى جودة بأنسب الأسعار مع فريق فني متخصص للخدمة قبل البيع وبعده. موظفونا وموردونا وعملاؤنا جزء أساسي لا غنى عنه من شركتنا، ونواصل العمل دون الإضرار بالطبيعة والبيئة وفق القواعد القانونية.',
    'OGS Power s\'engage à la satisfaction totale de ses clients en offrant la meilleure qualité au meilleur prix, avec un personnel technique spécialisé avant et après la vente. Nos employés, fournisseurs et clients font partie intégrante de l\'entreprise, et nous travaillons dans le respect de la nature, de l\'environnement et de la législation.',
    'OGS Power, satış öncesi ve sonrası uzman teknik kadrosuyla, en yüksek kaliteli ürünleri en uygun fiyatla sunarak tam müşteri memnuniyetini taahhüt eder. Çalışanlarımız, tedarikçilerimiz ve müşterilerimiz vazgeçilmez parçamızdır; doğaya ve çevreye zarar vermeden, yasal kurallara uyarak çalışırız.',
  ],
  'about.ops.h': ['نتميّز عن غيرنا', 'Ce qui nous distingue', 'Bizi farklı kılan'],
  'about.ops': [
    'على خلاف مورّدي مصادر الطاقة الآخرين، لدينا خبرة تشغيل وصيانة على مدار الساعة طوال أيام الأسبوع، مع دعم على مستوى الإدارة العليا في مقرنا. ويتمتع فريقنا بخبرة واسعة في إدارة المواقع المتعددة وبناء الشراكات ضمن الميزانية والجدول الزمني المحددين.',
    'À la différence d\'autres fournisseurs d\'alimentations, nous disposons d\'une expérience d\'exploitation et de maintenance 24h/24 et 7j/7, avec un support au niveau de la direction générale. Nos équipes maîtrisent la gestion multi-sites et les partenariats, dans le respect des budgets et des délais.',
    'Diğer güç kaynağı tedarikçilerinden farklı olarak merkezimizde GM seviyesinde 7/24 işletme/bakım tecrübemiz ve desteğimiz vardır. Ekibimiz çok lokasyonlu yönetimden bütçe ve verimlilik yönetimine, iş ortaklıkları kurmaya kadar her konuda deneyimlidir.',
  ],
  'about.cert.h': ['شهاداتنا', 'Nos certifications', 'Sertifikalarımız'],
  'products.h1': ['المنتجات', 'Produits', 'Ürünler'],
  'products.lead': ['اختر فئة المنتج لعرض السلاسل والمواصفات الفنية.', 'Choisissez une catégorie pour voir les séries et leurs caractéristiques techniques.', 'Seri ve teknik özellikleri görmek için bir ürün kategorisi seçin.'],
  'products.models': ['طراز', 'modèles', 'model'],
  'products.series': ['سلسلة', 'séries', 'seri'],
  'prod.zoom': ['تكبير الصورة', 'Agrandir la photo', 'Fotoğrafı büyüt'],
  'prod.zoomclose': ['إغلاق', 'Fermer', 'Kapat'],
  'prod.features': ['الميزات', 'Caractéristiques', 'Özellikler'],
  'prod.specs': ['المواصفات الفنية', 'Caractéristiques techniques', 'Teknik özellikler'],
  'prod.range': ['نطاق القدرة', 'Plage de puissance', 'Güç aralığı'],
  'prod.category': ['الفئة', 'Catégorie', 'Kategori'],
  'prod.related': ['منتجات ذات صلة', 'Produits associés', 'İlgili ürünler'],
  'prod.note': ['المواصفات قابلة للتغيير دون إشعار مسبق. للحصول على الورقة الفنية الكاملة يُرجى التواصل معنا.', 'Les caractéristiques peuvent être modifiées sans préavis. Contactez-nous pour la fiche technique complète.', 'Özellikler önceden haber verilmeksizin değişebilir. Tam teknik föy için bizimle iletişime geçin.'],
  'prod.spec.scroll': ['مرّر الجدول أفقيًا لرؤية جميع الطرازات', 'Faites défiler le tableau pour voir tous les modèles', 'Tüm modelleri görmek için tabloyu kaydırın'],
  'cat.h1.suffix': ['', '', ''],
  'services.h1': ['خدماتنا', 'Nos services', 'Hizmetlerimiz'],
  'services.lead': ['ما هي الخدمات التي نقدمها؟', 'Quels services proposons-nous ?', 'Ne tür hizmetler sunuyoruz?'],
  'services.p': ['نعمل باستمرار على تقديم أفضل الخدمات لكم. فيما يلي الخدمات التي نقدمها، ويمكنكم التواصل معنا للمزيد من التفاصيل.', 'Nous travaillons sans cesse à vous offrir le meilleur service. Voici ce que nous proposons ; contactez-nous pour plus de détails.', 'Size en iyi hizmeti sunmak için sürekli çalışıyoruz. Sunduğumuz hizmetleri aşağıda görebilirsiniz; ayrıntılı bilgi için bize ulaşın.'],
  'services.free': ['مجاني', 'Gratuit', 'Ücretsiz'],
  'catalog.h1': ['الكتالوج الإلكتروني', 'Catalogue en ligne', 'E-katalog'],
  'catalog.lead': ['الأوراق الفنية لجميع سلاسل منتجاتنا.', 'Les fiches techniques de toutes nos séries.', 'Tüm ürün serilerimizin teknik föyleri.'],
  'prod.sheetprev': ['معاينة الورقة الفنية', 'Aperçu de la fiche technique', 'Teknik föy önizleme'],
  'catalog.list.h': ['قائمة المنتجات والأوراق الفنية', 'Liste des produits et fiches techniques', 'Ürün listesi ve teknik föyler'],
  'cat.dl': ['تنزيل', 'Télécharger', 'İndir'],
  'cat.prev.h': ['معاينة الكتالوج', 'Aperçu du catalogue', 'Katalog önizleme'],
  'cat.prev.p': ['تصفّحوا صفحات الكتالوج، وانقروا على أي صفحة لعرضها بحجم كبير. الصفحات باللغة الإنجليزية.', 'Parcourez les pages du catalogue et cliquez sur une page pour l\'agrandir. Les pages sont en anglais.', 'Katalog sayfalarına göz atın; büyütmek için bir sayfaya tıklayın. Sayfalar İngilizcedir.'],
  'cat.prev.prev': ['السابق', 'Précédent', 'Önceki'],
  'cat.prev.next': ['التالي', 'Suivant', 'Sonraki'],
  'cat.prev.page': ['صفحة', 'Page', 'Sayfa'],
  'catalog.p': ['لكل سلسلة ورقة فنية مفصَّلة بصيغة PDF تُفتح مباشرة في صفحة جديدة (الأوراق الفنية باللغة الإنجليزية). كما يمكنكم الاطّلاع على المواصفات في صفحة المنتج.', 'Chaque série dispose d\'une fiche technique PDF qui s\'ouvre directement dans un nouvel onglet (fiches en anglais). Vous pouvez aussi consulter les caractéristiques sur la page produit.', 'Her serinin yeni sekmede doğrudan açılan PDF teknik föyü vardır (föyler İngilizcedir). Özellikleri ürün sayfasında da inceleyebilirsiniz.'],
  'catalog.col.series': ['السلسلة', 'Série', 'Seri'],
  'catalog.col.type': ['النوع', 'Type', 'Tür'],
  'catalog.col.power': ['القدرة', 'Puissance', 'Güç'],
  'catalog.col.action': ['الورقة الفنية', 'Fiche technique', 'Teknik föy'],
  'contact.h1': ['اتصل بنا', 'Contact', 'İletişim'],
  'contact.lead': ['العنوان الصحيح للمنتجات عالية الجودة.', 'La bonne adresse pour des produits de qualité.', 'Kaliteli ürünler için doğru adres.'],
  'contact.write': ['اكتبوا لنا', 'Écrivez-nous', 'Bize yazın'],
  'contact.writep': ['سيتم الرد على استفساركم خلال اليوم.', 'Votre demande recevra une réponse dans la journée.', 'Talebiniz gün içinde yanıtlanacaktır.'],
  'privacy.h1': ['سياسة الخصوصية وملفات تعريف الارتباط', 'Politique de confidentialité et cookies', 'Gizlilik ve çerez politikası'],
  'privacy.body': [
    '<p>نحترم خصوصيتكم. هذا الموقع موقع تعريفي ثابت: <strong>لا يستخدم ملفات تعريف ارتباط للتتبع أو الإعلانات</strong>، ولا يحفظ على خوادمنا أي بيانات تدخلونها في نموذج طلب السعر.</p><p>عند استخدام نموذج طلب السعر، تُجهَّز رسالة جاهزة تُفتح في تطبيق واتساب أو برنامج البريد لديكم، وأنتم من يقرر إرسالها. وتصل المعلومات التي ترسلونها إلينا (الاسم والهاتف والبريد والرسالة) إلى {legal} لغرض الرد على طلبكم فقط.</p><p>يُحمَّل خط الكتابة من خدمة Google Fonts، وقد تتلقى Google عنوان IP الخاص بكم عند تحميل الخط. ويُستضاف الموقع لدى Vercel، التي قد تحتفظ بسجلات الوصول التقنية.</p><p>للاستفسار عن بياناتكم الشخصية أو طلب حذفها (بما في ذلك وفق القانون التركي رقم 6698 لحماية البيانات الشخصية KVKK) راسلونا على {email}.</p>',
    '<p>Nous respectons votre vie privée. Ce site est une vitrine statique : <strong>il n\'utilise aucun cookie de suivi ni de publicité</strong> et n\'enregistre sur nos serveurs aucune donnée saisie dans le formulaire de devis.</p><p>Le formulaire prépare un message qui s\'ouvre dans WhatsApp ou votre messagerie ; c\'est vous qui décidez de l\'envoyer. Les informations que vous nous transmettez (nom, téléphone, e-mail, message) parviennent à {legal} dans le seul but de répondre à votre demande.</p><p>La police de caractères est chargée depuis Google Fonts, qui peut recevoir votre adresse IP lors du chargement. Le site est hébergé par Vercel, qui peut conserver des journaux d\'accès techniques.</p><p>Pour toute question sur vos données personnelles ou pour demander leur suppression (y compris au titre de la loi turque n° 6698 – KVKK), écrivez-nous à {email}.</p>',
    '<p>Gizliliğinize saygı duyarız. Bu site statik bir tanıtım sitesidir: <strong>izleme veya reklam çerezi kullanmaz</strong> ve teklif formuna yazdığınız bilgileri sunucularımızda saklamaz.</p><p>Teklif formu, WhatsApp veya e-posta uygulamanızda açılan hazır bir mesaj oluşturur; göndermeye siz karar verirsiniz. Bize ilettiğiniz bilgiler (ad, telefon, e-posta, mesaj) yalnızca talebinizi yanıtlamak amacıyla {legal} tarafından işlenir.</p><p>Yazı tipi Google Fonts\'tan yüklenir; yükleme sırasında IP adresiniz Google\'a iletilebilir. Site, teknik erişim kayıtları tutabilen Vercel üzerinde barındırılır.</p><p>Kişisel verilerinizle ilgili sorularınız veya silme talepleriniz (6698 sayılı KVKK kapsamında dahil) için {email} adresine yazabilirsiniz.</p>',
  ],
  'privacy.review': ['', '', ''],
  'footer.about': ['نحن قريبون منكم بمكالمة هاتفية لكل ما تحتاجونه من UPS ومنظمات جهد وشواحن بطاريات، ونقدّم حلولًا موثوقة من تركيا: منتجات من الدرجة الأولى، بضمان طويل وسعر اقتصادي.', 'Nous sommes à un appel de vous pour tous vos besoins : onduleurs UPS, stabilisateurs, chargeurs de batterie. Des solutions fiables depuis la Turquie : produits de premier ordre, garantie longue et prix économique.', 'UPS, regülatör, akü şarj cihazı gibi tüm ihtiyaçlarınızda bir telefon kadar yakınız. Türkiye\'den güvenilir çözümler: uzun garantili, ekonomik ve birinci sınıf ürünler.'],
  'footer.cats': ['الفئات', 'Catégories', 'Kategoriler'],
  'footer.menu': ['القائمة', 'Menu', 'Menü'],
  'footer.privacy': ['الخصوصية وملفات تعريف الارتباط', 'Confidentialité et cookies', 'Gizlilik ve çerezler'],
  'footer.rights': ['جميع الحقوق محفوظة', 'Tous droits réservés', 'Tüm hakları saklıdır'],
  'footer.top': ['إلى الأعلى', 'Haut de page', 'Başa dön'],
  'meta.home.title': ['{brand} — أنظمة UPS ومنظمات الجهد وشواحن البطاريات من تركيا', '{brand} — Onduleurs UPS, stabilisateurs et chargeurs de batterie fabriqués en Turquie', '{brand} — Türkiye\'den UPS, voltaj regülatörü ve akü şarj çözümleri'],
  'meta.home.desc': ['مصنّع تركي لأنظمة UPS ومنظمات الجهد ومحوّلات التردد والعاكسات وشواحن البطاريات. تصدير إلى أكثر من {countries} دولة، دعم فني 24/7.', 'Fabricant turc d\'onduleurs UPS, stabilisateurs de tension, convertisseurs de fréquence, onduleurs DC/AC et chargeurs de batterie. Export vers plus de {countries} pays, assistance 24h/24.', 'UPS, voltaj regülatörü, frekans konvertörü, inverter ve akü şarj cihazı üreticisi. {countries}+ ülkeye ihracat, 7/24 teknik destek.'],
  'notfound.h': ['الصفحة غير موجودة', 'Page introuvable', 'Sayfa bulunamadı'],
  'notfound.p': ['الصفحة التي تبحث عنها غير متوفرة. يمكنك العودة إلى الصفحة الرئيسية.', 'La page demandée n\'existe pas. Retournez à l\'accueil.', 'Aradığınız sayfa bulunamadı. Ana sayfaya dönebilirsiniz.'],
  'tr.banner': ['', '', 'Gizli Türkçe kontrol sürümü — yalnızca metin denetimi içindir, indekslenmez.'],
  'cookie.none': ['', '', ''],
};

// Ürün kategorileri
// Pazarda sık aranan teknik adlar (arama eş anlamlıları), her dilde yerelleştirilmiş
export const CAT_ALIASES = {
 "ups": {
  "ar": [
   "مصدر طاقة غير منقطع",
   "UPS صناعي",
   "UPS أونلاين",
   "UPS معياري",
   "UPS ثلاثي الطور",
   "UPS أحادي الطور",
   "UPS حسب الطلب",
   "UPS ديناميكي"
  ],
  "fr": [
   "Alimentation sans interruption",
   "Onduleur industriel",
   "Onduleur online",
   "Onduleur modulaire",
   "Onduleur triphasé",
   "Onduleur monophasé",
   "Onduleur sur mesure",
   "Onduleur dynamique"
  ],
  "tr": [
   "Kesintisiz güç kaynağı",
   "Endüstriyel UPS",
   "Online UPS",
   "Modüler UPS",
   "Üç fazlı UPS",
   "Tek fazlı UPS",
   "Özel üretim UPS",
   "Dinamik UPS"
  ],
  "ru": [
   "Источник бесперебойного питания",
   "Промышленный ИБП",
   "Онлайн-ИБП",
   "Модульный ИБП",
   "Трёхфазный ИБП",
   "Однофазный ИБП",
   "ИБП под заказ",
   "Динамический ИБП"
  ]
 },
 "converters": {
  "ar": [
   "محوّل تردد",
   "محوّل تردد صناعي",
   "محوّل تردد ساكن",
   "محوّل تردد ثلاثي الطور",
   "محوّل تردد حسب الطلب"
  ],
  "fr": [
   "Convertisseur de fréquence",
   "Convertisseur de fréquence industriel",
   "Convertisseur de fréquence statique",
   "Convertisseur de fréquence triphasé",
   "Convertisseur de fréquence sur mesure"
  ],
  "tr": [
   "Frekans konvertörü",
   "Endüstriyel frekans konvertörü",
   "Statik frekans konvertörü",
   "Üç fazlı frekans konvertörü",
   "Özel üretim frekans konvertörü"
  ],
  "ru": [
   "Преобразователь частоты",
   "Промышленный преобразователь частоты",
   "Статический преобразователь частоты",
   "Трёхфазный преобразователь частоты",
   "Преобразователь частоты под заказ"
  ]
 },
 "stabilizers": {
  "ar": [
   "منظم جهد ساكن",
   "منظم جهد سيرفو",
   "منظم جهد صناعي",
   "منظم جهد ثلاثي الطور",
   "منظم جهد أوتوماتيكي",
   "محوّل جهد ساكن",
   "محوّل جهد سيرفو"
  ],
  "fr": [
   "Stabilisateur de tension statique",
   "Stabilisateur de tension à servomoteur",
   "Régulateur de tension statique",
   "Régulateur de tension servo",
   "Stabilisateur de tension industriel",
   "Stabilisateur triphasé",
   "Transformateur de tension statique",
   "Transformateur de tension servo"
  ],
  "tr": [
   "Statik voltaj regülatörü",
   "Servo voltaj regülatörü",
   "Endüstriyel voltaj regülatörü",
   "Üç fazlı voltaj regülatörü",
   "Voltaj stabilizatörü",
   "Statik voltaj transformatörü",
   "Servo voltaj transformatörü"
  ],
  "ru": [
   "Статический стабилизатор напряжения",
   "Серво-стабилизатор напряжения",
   "Промышленный стабилизатор напряжения",
   "Трёхфазный стабилизатор напряжения",
   "Статический трансформатор напряжения",
   "Серво-трансформатор напряжения"
  ]
 },
 "chargers": {
  "ar": [
   "شاحن بطاريات",
   "مقوّم شحن بطاريات",
   "شاحن بطاريات تيار مستمر",
   "شاحن بطاريات صناعي"
  ],
  "fr": [
   "Chargeur de batterie",
   "Redresseur chargeur de batterie",
   "Chargeur de batterie DC",
   "Chargeur de batterie industriel"
  ],
  "tr": [
   "Akü şarj cihazı",
   "Akü şarj redresörü",
   "DC akü şarj cihazı",
   "Endüstriyel akü şarj cihazı"
  ],
  "ru": [
   "Зарядное устройство для аккумуляторов",
   "Выпрямитель-зарядное устройство",
   "Промышленное зарядное устройство",
   "Зарядное устройство постоянного тока"
  ]
 },
 "inverters": {
  "ar": [
   "عاكس",
   "عاكس طاقة",
   "عاكس شمسي",
   "عاكس شمسي متصل بالشبكة",
   "عاكس شمسي مستقل عن الشبكة",
   "عاكس صناعي",
   "عاكس منزلي"
  ],
  "fr": [
   "Onduleur DC/AC",
   "Onduleur solaire",
   "Onduleur solaire raccordé au réseau",
   "Onduleur solaire autonome",
   "Onduleur industriel DC/AC",
   "Onduleur domestique"
  ],
  "tr": [
   "İnverter",
   "Solar inverter",
   "Şebeke bağlantılı solar inverter",
   "Şebekeden bağımsız solar inverter",
   "Endüstriyel inverter",
   "Ev tipi inverter"
  ],
  "ru": [
   "Инвертор",
   "Солнечный инвертор",
   "Сетевой солнечный инвертор",
   "Автономный солнечный инвертор",
   "Промышленный инвертор",
   "Бытовой инвертор"
  ]
 },
 "other": {
  "ar": [
   "مولد ديزل",
   "مولد كهرباء",
   "مولد صناعي",
   "محوّل قدرة",
   "محوّل كهربائي صناعي",
   "بطارية VRLA",
   "بطارية ثابتة",
   "خزائن بطاريات",
   "أرفف بطاريات",
   "لوحات توزيع",
   "قطع غيار UPS",
   "مولد محمول",
   "محوّل خافض للجهد",
   "بطارية نيكل-كادميوم",
   "بطارية شمسية",
   "بطارية جيل"
  ],
  "fr": [
   "Groupe électrogène diesel",
   "Générateur électrique",
   "Transformateur de puissance",
   "Transformateur industriel",
   "Batterie VRLA",
   "Batterie stationnaire",
   "Armoires de batteries",
   "Étagères de batteries",
   "Tableaux de distribution",
   "Pièces de rechange UPS",
   "Groupe électrogène portable",
   "Transformateur abaisseur",
   "Batterie Ni-Cd",
   "Batterie solaire",
   "Batterie GEL"
  ],
  "tr": [
   "Dizel jeneratör",
   "Güç jeneratörü",
   "Güç transformatörü",
   "Endüstriyel transformatör",
   "VRLA akü",
   "Stasyoner akü",
   "Akü kabinleri",
   "Akü rafları",
   "Dağıtım panoları",
   "UPS yedek parçaları",
   "Portatif jeneratör",
   "Düşürücü transformatör",
   "Ni-Cd akü",
   "Solar akü",
   "Jel akü"
  ],
  "ru": [
   "Дизель-генератор",
   "Электрогенератор",
   "Силовой трансформатор",
   "Промышленный трансформатор",
   "Аккумулятор VRLA",
   "Стационарный аккумулятор",
   "Батарейные шкафы",
   "Стеллажи для аккумуляторов",
   "Распределительные щиты",
   "Запчасти для ИБП",
   "Переносной генератор",
   "Понижающий трансформатор",
   "Никель-кадмиевый аккумулятор",
   "Солнечный аккумулятор",
   "GEL-аккумулятор"
  ]
 }
};

export const CATS = {
  ups: {
    name: ['مصادر الطاقة غير المنقطعة (UPS)', 'Onduleurs (UPS)', 'UPS'],
    short: ['UPS', 'UPS', 'UPS'],
    desc: ['أنظمة UPS أحادية وثلاثية الطور من 500 فولت أمبير حتى 1500 ك.ف.أ: تفاعلية، أونلاين، بمحوّل أو بدونه، ومعيارية.', 'UPS monophasés et triphasés de 500 VA à 1500 kVA : line-interactive, online, avec ou sans transformateur, et modulaires.', '500 VA\'dan 1500 kVA\'ya tek ve üç fazlı UPS\'ler: line-interactive, online, trafolu/trafosuz ve modüler.'],
  },
  stabilizers: {
    name: ['منظمات الجهد', 'Stabilisateurs de tension', 'Voltaj regülatörleri'],
    short: ['منظم جهد', 'Stabilisateur', 'Regülatör'],
    desc: ['منظمات جهد أوتوماتيكية بالسيرفو أو الساكنة (ثايرستور) من 1 حتى 4000 ك.ف.أ، أحادية وثلاثية الطور.', 'Stabilisateurs automatiques à servomoteur ou statiques (thyristors), de 1 à 4000 kVA, mono et triphasés.', '1–4000 kVA arası, tek ve üç fazlı, servo veya statik (tristörlü) tam otomatik voltaj regülatörleri.'],
  },
  converters: {
    name: ['محوّلات التردد', 'Convertisseurs de fréquence', 'Frekans konvertörleri'],
    short: ['محوّل تردد', 'Convertisseur', 'Konvertör'],
    desc: ['محوّلات تردد ثابتة بتقنية IGBT من 10 حتى 1000 ك.ف.أ، للتطبيقات الصناعية والبحرية والعسكرية.', 'Convertisseurs de fréquence statiques IGBT de 10 à 1000 kVA pour applications industrielles, marines et militaires.', 'Endüstriyel, denizcilik ve askeri uygulamalar için 10–1000 kVA statik IGBT frekans konvertörleri.'],
  },
  inverters: {
    name: ['العاكسات (Inverters)', 'Onduleurs DC/AC (Inverters)', 'İnverterler'],
    short: ['عاكس', 'Inverter', 'İnverter'],
    desc: ['عاكسات صناعية ثلاثية الطور حتى 500 ك.ف.أ وعاكسات/شواحن شمسية أحادية الطور.', 'Onduleurs industriels triphasés jusqu\'à 500 kVA et onduleurs/chargeurs solaires monophasés.', '500 kVA\'ya kadar üç fazlı endüstriyel inverterler ve tek fazlı solar inverter/şarj cihazları.'],
  },
  chargers: {
    name: ['شواحن البطاريات (المقوّمات)', 'Chargeurs de batterie (redresseurs)', 'Akü şarj cihazları (redresörler)'],
    short: ['شاحن', 'Chargeur', 'Şarj cihazı'],
    desc: ['مقوّمات شحن بطاريات أحادية وثلاثية الطور بنمط التبديل أو الثايرستور، تيار من 10 حتى 2000 أمبير.', 'Redresseurs-chargeurs mono et triphasés à découpage ou à thyristors, de 10 à 2000 A.', 'Anahtarlamalı veya tristör tip, tek ve üç fazlı, 10–2000 A akü şarj redresörleri.'],
  },
  other: {
    name: ['منتجات أخرى', 'Autres produits', 'Diğer ürünler'],
    short: ['أخرى', 'Autres', 'Diğer'],
    desc: ['مولدات ديزل، محوّلات، مفاعلات، بطاريات، خزائن وأرفف بطاريات، وقطع غيار مثل البطاقات الإلكترونية والمكثفات.', 'Groupes électrogènes diesel, transformateurs, réactances, batteries, armoires et étagères de batteries, et pièces de rechange (cartes électroniques, condensateurs).', 'Dizel jeneratörler, trafolar, reaktörler, aküler, akü kabinleri ve rafları ile elektronik kart ve kondansatör gibi yedek parçalar.'],
  },
};
export const CAT_ORDER = ['ups', 'stabilizers', 'converters', 'inverters', 'chargers', 'other'];

// Hizmetler
export const SERVICES = [
  { id: 'inspect', t: ['فحص مسبق', 'Pré-inspection', 'Ön inceleme'], d: ['بعد القياسات والفحوصات والتقييمات اللازمة، يحدد فريقنا الفني ذو الخبرة مصدر الطاقة الأنسب لاستهلاككم.', 'Après les mesures, inspections et évaluations nécessaires, notre équipe technique détermine l\'alimentation la plus adaptée à votre consommation.', 'Gerekli ölçüm, inceleme ve değerlendirmeler sonrasında deneyimli teknik ekibimiz tüketiminize en uygun güç kaynağını belirler.'] },
  { id: 'install', t: ['تركيب UPS', 'Installation d\'UPS', 'UPS kurulumu'], d: ['يقوم فريقنا بتركيب أجهزتكم الجديدة أو استبدالها أو نقلها في أقصر وقت ودون أي ضرر.', 'Notre équipe réalise l\'installation, le remplacement ou le déplacement de vos équipements dans les meilleurs délais et sans dommage.', 'Cihazlarınızın yeni kurulumu, değişimi veya yer değiştirmesi deneyimli ekibimizce en kısa sürede ve hasarsız yapılır.'] },
  { id: 'fault', free: true, t: ['كشف الأعطال', 'Détection de pannes', 'Arıza tespiti'], d: ['كشف مجاني للأعطال الأولية في الموقع لأي ماركة وطراز UPS، مع تقرير للعميل بخطوات المعالجة.', 'Détection gratuite sur site des premières pannes de tout UPS, toutes marques et modèles, avec rapport remis au client pour y remédier.', 'Her marka ve model UPS için sahada ilk arızaların tespiti tamamen ücretsizdir; giderilmesi için müşteriye ilgili rapor verilir.'] },
  { id: 'onsite', t: ['صيانة ميدانية', 'Maintenance sur site', 'Yerinde bakım'], d: ['خدمة فنية في الموعد وفي الموقع لكل ماركة وطراز من أجهزة UPS، بما يمنع التوقف ويطيل العمر التشغيلي.', 'Intervention technique ponctuelle et sur site pour toutes marques et modèles d\'onduleurs, afin d\'éviter les arrêts et prolonger la durée de vie.', 'Her marka ve model UPS için zamanında ve yerinde teknik servis; duruşları önler, kullanım ömrünü uzatır.'] },
  { id: 'periodic', t: ['صيانة دورية', 'Maintenance périodique', 'Periyodik bakım'], d: ['توفّر الصيانة الدورية ظروف تشغيل مناسبة لأجهزة UPS والعاكسات والمنظمات، وتطيل عمر البطاريات وتقلل الأعطال لتستمر أعمالكم بسلاسة.', 'La maintenance périodique assure de bonnes conditions de fonctionnement des UPS, onduleurs et stabilisateurs, prolonge la vie des batteries et réduit les pannes.', 'Periyodik bakım; UPS, inverter ve regülatörler için uygun çalışma koşulları sağlar, akü ömrünü uzatır, arıza oranını düşürür.'] },
  { id: 'consult', free: true, t: ['استشارة', 'Conseil', 'Danışmanlık'], d: ['استشارة مجانية لاقتراح الجهاز الأنسب وبأفضل سياسة سعرية وفق احتياجات شركتكم.', 'Conseil gratuit pour vous proposer l\'équipement le plus adapté, à la meilleure politique tarifaire, selon vos besoins.', 'Şirketinizin ihtiyaçlarına göre en uygun cihazı en uygun fiyat politikasıyla önermek için ücretsiz danışmanlık.'] },
  { id: 'repair', t: ['إصلاح', 'Réparation', 'Onarım'], d: ['بفضل فريق فني خبير وإمكانات قطع غيار غير محدودة، ننجز إصلاح الأعطال المعقدة في وقت أقصر من المتوقع ونسلّم الجهاز جاهزًا.', 'Grâce à une équipe expérimentée et à un stock de pièces illimité, nous réparons même les pannes complexes plus vite que prévu.', 'Deneyimli teknik ekibimiz ve sınırsız yedek parça imkânıyla en karmaşık arızaları bile beklenenden kısa sürede onarıp teslim ederiz.'] },
  { id: 'training', free: true, t: ['تدريب', 'Formation', 'Eğitim'], d: ['تدريب نظري وعملي مجاني لموظفي شركتكم للتعرف على أجهزة UPS والاستجابة الأولية عند حدوث الأعطال.', 'Formation théorique et pratique gratuite de votre personnel sur les UPS et sur les premiers gestes en cas de panne.', 'Personelinize UPS hakkında bilgi vermek ve olası arızada ilk müdahaleyi yapabilmeleri için tamamen ücretsiz teorik ve uygulamalı eğitim.'] },
];

export const CERTS = ['ISO 9001', 'ISO 14001', 'CE', 'SASO', 'GOST-R', 'PVOC', 'SONCAP'];
export const REFS = ['SIEMENS', 'ABB', 'Riyadh Metro', 'ARAMCO', 'PAR Hospital', 'Jazan', 'Turki', 'Yamama', 'Sadaf'];

applyRu(UI);
applyRu(CATS);
applyRu(SERVICES);

export function tr(dict, key, lang) {
  const row = dict[key];
  if (!row) throw new Error(`Eksik çeviri anahtarı: ${key}`);
  return row[IDX[lang]];
}
