// SEO + GEO içeriği: sayfa başlık/açıklamaları, SSS (soru-cevap) ve yapılandırılmış veri üreticileri.
// Girdiler [ar, fr, tr] sırasındadır (dict.mjs ile aynı). /tr/ gizli sürüm yalnızca metin kontrolü içindir.
import { CONFIG } from './config.mjs';
import { IDX, CERTS } from './dict.mjs';
import { applyRu } from './ru.mjs';

const pick = (arr, lang) => arr[IDX[lang]];

// ───────── Sayfa başlık / açıklamaları (başlık ≤ 60, açıklama 70–160 karakter hedefi) ─────────
export const PAGE_SEO = {
  home: {
    t: ['TURKEY UPS | مصنّع UPS ومنظمات جهد وشواحن بطاريات', 'TURKEY UPS | Onduleurs UPS et stabilisateurs – Turquie', 'TURKEY UPS | UPS, voltaj regülatörü ve akü şarj üreticisi'],
    d: ['مصنّع تركي لأنظمة UPS ومنظمات الجهد ومحوّلات التردد والعاكسات وشواحن البطاريات. خبرة 30 عامًا وتصدير إلى أكثر من 50 دولة ودعم فني 24/7.',
      'Fabricant turc d\'onduleurs UPS, stabilisateurs, convertisseurs de fréquence et chargeurs de batterie. 30 ans d\'expérience, export dans 50+ pays.',
      'UPS, voltaj regülatörü, frekans konvertörü, inverter ve akü şarj redresörü üreten Türk üretici. 30 yıllık tecrübe, 50\'den fazla ülkeye ihracat, 7/24 teknik destek.'],
  },
  about: {
    t: ['من نحن | TURKEY UPS — إحدى شركات OGS POWER', 'À propos | TURKEY UPS, une entreprise OGS POWER', 'Hakkımızda | TURKEY UPS, bir OGS POWER kuruluşu'],
    d: ['تعرّف على TURKEY UPS إحدى شركات OGS POWER في إسطنبول: رسالتنا ورؤيتنا وخبرتنا في تطوير وتصنيع أنظمة UPS ومنظمات الجهد وإلكترونيات القدرة.',
      'TURKEY UPS, entreprise OGS POWER basée à Istanbul : notre mission, notre vision et notre expertise en UPS, stabilisateurs et électronique de puissance.',
      'İstanbul merkezli OGS POWER kuruluşu TURKEY UPS: misyonumuz, vizyonumuz ve UPS, voltaj regülatörü ve güç elektroniği alanındaki tecrübemiz.'],
  },
  products: {
    t: ['منتجاتنا | UPS ومنظمات جهد وشواحن — TURKEY UPS', 'Nos produits | UPS, stabilisateurs, chargeurs – TURKEY UPS', 'Ürünlerimiz | UPS, regülatör, şarj — TURKEY UPS'],
    d: ['جميع منتجات TURKEY UPS: أنظمة UPS ومنظمات الجهد ومحوّلات التردد والعاكسات ومقوّمات شحن البطاريات والخزائن وقطع الغيار، مع المواصفات الفنية.',
      'Gamme TURKEY UPS : UPS, stabilisateurs, convertisseurs de fréquence, onduleurs DC/AC, chargeurs, armoires et pièces, avec fiches techniques.',
      'TURKEY UPS ürün gamı: UPS, voltaj regülatörü, frekans konvertörü, inverter, akü şarj redresörü, kabin ve yedek parçalar; teknik özelliklerle.'],
  },
  services: {
    t: ['خدماتنا | تركيب وصيانة ودعم فني UPS — TURKEY UPS', 'Services | Installation, maintenance et support UPS', 'Hizmetler | UPS montaj, bakım ve teknik destek'],
    d: ['خدمات TURKEY UPS: دراسة واختيار الجهاز، التركيب والتشغيل، الصيانة الدورية والميدانية، قطع الغيار والدعم الفني على مدار الساعة لأنظمة UPS ومنظمات الجهد.',
      'Services TURKEY UPS : étude et choix, installation, mise en service, maintenance préventive et sur site, pièces de rechange, assistance 24h/24.',
      'TURKEY UPS hizmetleri: ürün seçimi ve etüt, montaj ve devreye alma, periyodik ve yerinde bakım, yedek parça ve 7/24 teknik destek.'],
  },
  catalog: {
    t: ['الكتالوج | جداول المواصفات الفنية — TURKEY UPS', 'Catalogue | Fiches techniques UPS – TURKEY UPS', 'Katalog | Teknik veri föyleri — TURKEY UPS'],
    d: ['كتالوج TURKEY UPS: قائمة بجميع سلاسل UPS ومنظمات الجهد ومحوّلات التردد والعاكسات والشواحن مع نطاق القدرة، واطلبوا ملفات PDF الفنية عبر واتساب.',
      'Catalogue TURKEY UPS : séries d\'UPS, stabilisateurs, convertisseurs, onduleurs DC/AC et chargeurs avec plages de puissance ; fiches PDF via WhatsApp.',
      'TURKEY UPS kataloğu: tüm UPS, regülatör, konvertör, inverter ve şarj serileri güç aralıklarıyla; PDF föyleri WhatsApp\'tan isteyin.'],
  },
  contact: {
    t: ['اتصل بنا | اطلب عرض سعر — TURKEY UPS', 'Contact | Demander un devis – TURKEY UPS', 'İletişim | Teklif isteyin — TURKEY UPS'],
    d: ['تواصلوا مع TURKEY UPS في إسطنبول عبر الهاتف أو واتساب +90 537 780 01 76 أو النموذج لطلب عرض سعر على أنظمة UPS ومنظمات الجهد وشواحن البطاريات.',
      'Contactez TURKEY UPS à Istanbul par téléphone, WhatsApp +90 537 780 01 76 ou formulaire pour un devis : UPS, stabilisateurs, chargeurs de batterie.',
      'İstanbul\'daki TURKEY UPS ile telefon, WhatsApp +90 537 780 01 76 veya form üzerinden UPS, regülatör ve akü şarj teklifi için iletişime geçin.'],
  },
  privacy: {
    t: ['الخصوصية وملفات تعريف الارتباط | TURKEY UPS', 'Confidentialité et cookies | TURKEY UPS', 'Gizlilik ve çerezler | TURKEY UPS'],
    d: ['سياسة الخصوصية في موقع TURKEY UPS: لا نستخدم ملفات تتبّع ولا نحفظ بيانات نموذج عرض السعر؛ الرسائل تُرسل عبر واتساب أو البريد الإلكتروني.',
      'Confidentialité TURKEY UPS : aucun cookie de suivi, aucune donnée du formulaire de devis conservée ; messages via WhatsApp ou e-mail.',
      'TURKEY UPS gizlilik politikası: izleme çerezi kullanılmaz, teklif formu verileri saklanmaz; mesajlar WhatsApp veya e-posta ile iletilir.'],
  },
};

// Kategori sayfası başlığı (coğrafi + sektörel anahtar sözcük)
export const CAT_TITLE_SUFFIX = [' — صناعة تركية | TURKEY UPS', ' fabriqués en Turquie | TURKEY UPS', ' — Türkiye üretimi | TURKEY UPS'];
export const PROD_DESC_CTA = ['اطلبوا عرض سعر من TURKEY UPS.', 'Demandez un devis à TURKEY UPS.', 'TURKEY UPS\'ten teklif isteyin.'];
export const FAQ_TITLE = ['أسئلة شائعة', 'Questions fréquentes', 'Sık sorulan sorular'];

// En uzun uygun adayı seç (≤ max karakter)
export function fit(cands, max = 60) {
  for (const c of cands) if ([...c].length <= max) return c;
  return [...cands[cands.length - 1]].slice(0, max - 1).join('') + '…';
}

// ───────── SSS: sayfa anahtarına göre. GEO: yanıt-öncelikli, kısa, doğrulanabilir ─────────
// Yalnızca sitede zaten bulunan gerçekler ve genel teknik bilgi; fiyat/stok/garanti iddiası yoktur.
export const FAQ = {
  home: [
    { q: ['ما هي TURKEY UPS وما علاقتها بـ OGS Power؟', 'Qu\'est-ce que TURKEY UPS et quel est son lien avec OGS Power ?', 'TURKEY UPS nedir ve OGS Power ile ilişkisi nedir?'],
      a: ['TURKEY UPS إحدى شركات OGS POWER، وهي مصنّع تركي لإلكترونيات القدرة مقرّه إسطنبول. نقدّم أنظمة UPS ومنظمات الجهد ومحوّلات التردد والعاكسات ومقوّمات شحن البطاريات بخبرة تتجاوز 30 عامًا.',
        'TURKEY UPS est une entreprise OGS POWER, fabricant turc d\'électronique de puissance basé à Istanbul. Nous proposons des UPS, stabilisateurs de tension, convertisseurs de fréquence, onduleurs et chargeurs de batterie, avec plus de 30 ans d\'expérience.',
        'TURKEY UPS, İstanbul merkezli bir Türk güç elektroniği üreticisi olan OGS POWER\'ın kuruluşudur. UPS, voltaj regülatörü, frekans konvertörü, inverter ve akü şarj redresörlerini 30 yılı aşkın tecrübeyle sunuyoruz.'] },
    { q: ['ما المنتجات التي تصنّعها TURKEY UPS؟', 'Quels produits fabrique TURKEY UPS ?', 'TURKEY UPS hangi ürünleri üretiyor?'],
      a: ['أنظمة UPS أحادية وثلاثية الطور من 500 فولت أمبير حتى 1500 ك.ف.أ، ومنظمات جهد من 1 حتى 4000 ك.ف.أ، ومحوّلات تردد من 10 حتى 1000 ك.ف.أ، وعاكسات صناعية حتى 500 ك.ف.أ، ومقوّمات شحن بطاريات من 10 حتى 2000 أمبير، إضافة إلى الخزائن وقطع الغيار.',
        'Des UPS monophasés et triphasés de 500 VA à 1500 kVA, des stabilisateurs de tension de 1 à 4000 kVA, des convertisseurs de fréquence de 10 à 1000 kVA, des onduleurs industriels jusqu\'à 500 kVA, des chargeurs de batterie de 10 à 2000 A, ainsi que des armoires et pièces de rechange.',
        '500 VA\'dan 1500 kVA\'ya tek ve üç fazlı UPS\'ler, 1–4000 kVA voltaj regülatörleri, 10–1000 kVA frekans konvertörleri, 500 kVA\'ya kadar endüstriyel inverterler, 10–2000 A akü şarj redresörleri ile kabin ve yedek parçalar.'] },
    { q: ['هل تصدّرون إلى بلدي؟', 'Exportez-vous vers mon pays ?', 'Ülkeme ihracat yapıyor musunuz?'],
      a: ['نعم، نصدّر إلى أكثر من 50 دولة. يمكن إنتاج جهود وترددات وقدرات خاصة حسب احتياج المشروع؛ تواصلوا معنا عبر واتساب +90 537 780 01 76 أو نموذج الطلب لتأكيد المواصفات المحلية وطريقة الشحن.',
        'Oui, nous exportons dans plus de 50 pays. Des tensions, fréquences et puissances spécifiques peuvent être fabriquées selon le projet ; contactez-nous sur WhatsApp au +90 537 780 01 76 ou via le formulaire pour confirmer les caractéristiques locales et l\'expédition.',
        'Evet, 50\'den fazla ülkeye ihracat yapıyoruz. Projeye özel gerilim, frekans ve güç değerleri üretilebilir; yerel şartları ve sevkiyatı teyit etmek için WhatsApp +90 537 780 01 76 veya form üzerinden yazın.'] },
    { q: ['كيف أحصل على عرض سعر؟', 'Comment obtenir un devis ?', 'Nasıl teklif alabilirim?'],
      a: ['أرسلوا القدرة المطلوبة ومجال الاستخدام وعدد الأجهزة عبر واتساب أو نموذج الطلب في صفحة «اتصل بنا». سنرد على استفساركم خلال اليوم، ويمكننا مساعدتكم في اختيار الجهاز الأنسب بعد دراسة الحمل.',
        'Envoyez la puissance requise, l\'application et la quantité par WhatsApp ou via le formulaire de la page Contact. Nous répondons dans la journée et pouvons vous aider à choisir l\'équipement adapté après étude de la charge.',
        'Gereken gücü, kullanım alanını ve adedi WhatsApp veya İletişim sayfasındaki form ile gönderin. Aynı gün içinde yanıt verir, yükünüzü inceleyip uygun cihazı seçmenize yardımcı oluruz.'] },
    { q: ['ما خدمات ما بعد البيع المتوفرة؟', 'Quels services après-vente proposez-vous ?', 'Satış sonrası hangi hizmetleri sunuyorsunuz?'],
      a: ['نقدّم التركيب والتشغيل، والصيانة الدورية والميدانية، وإصلاح الأعطال، وقطع الغيار من المستودع، والتدريب الفني لفرق الصيانة، ودعمًا فنيًا على مدار الساعة طوال أيام الأسبوع.',
        'Installation et mise en service, maintenance préventive et sur site, réparation, pièces de rechange en stock, formation technique des équipes de maintenance et assistance technique 24h/24 et 7j/7.',
        'Montaj ve devreye alma, periyodik ve yerinde bakım, arıza onarımı, depodan yedek parça, bakım ekipleri için teknik eğitim ve 7/24 teknik destek sunuyoruz.'] },
  ],
  ups: [
    { q: ['ما هو UPS (مصدر الطاقة غير المنقطعة)؟', 'Qu\'est-ce qu\'un UPS (alimentation sans interruption) ?', 'UPS (kesintisiz güç kaynağı) nedir?'],
      a: ['UPS هو مصدر طاقة غير منقطعة يواصل تغذية الأجهزة المتصلة من البطارية عند انقطاع الشبكة أو اضطرابها، كما يحميها من تذبذب الجهد والتشويش. له أنواع منها الأونلاين والتفاعلي والأوفلاين، ويعتمد الاختيار على الحمل ومستوى الحماية المطلوب.', 'Un UPS est une alimentation sans interruption qui continue d\'alimenter les équipements raccordés depuis la batterie lorsque le réseau est coupé ou perturbé ; il les protège aussi des variations de tension et des parasites. Il existe plusieurs types (online, line-interactive, offline) ; le choix dépend de la charge et du niveau de protection requis.', 'UPS, şebeke kesildiğinde veya bozulduğunda bağlı cihazları aküden beslemeye devam eden kesintisiz güç kaynağıdır; ayrıca gerilim dalgalanmalarına ve parazitlere karşı korur. Online, line-interactive ve offline gibi türleri vardır; seçim yüke ve gereken korumaya bağlıdır.'] },
    { q: ['كيف أحسب مدة التشغيل الاحتياطي لبطاريات UPS؟', 'Comment calculer l\'autonomie des batteries d\'un UPS ?', 'UPS akü yedekleme süresi nasıl hesaplanır?'],
      a: ['تُقدَّر المدة بالساعات تقريبًا = جهد البطاريات (فولت) × السعة الإجمالية (أمبير-ساعة) × الكفاءة ÷ الحمل (واط)، ويمكن اعتبار الكفاءة نحو 80–90%. تتغير المدة الفعلية بعمر البطاريات ودرجة الحرارة وتيار التفريغ؛ لذا اعتمدوا على البيانات الفنية للطراز والبطارية، وأرسلوا لنا حملكم لمساعدتكم في الحساب.', 'L\'autonomie approximative (en heures) ≈ tension des batteries (V) × capacité totale (Ah) × rendement ÷ charge (W), avec un rendement d\'environ 80 à 90 %. La durée réelle varie selon l\'âge des batteries, la température et le courant de décharge ; référez-vous aux données techniques du modèle et des batteries, et envoyez-nous votre charge pour vous aider au calcul.', 'Yaklaşık süre (saat) ≈ akü gerilimi (V) × toplam kapasite (Ah) × verim ÷ yük (W) olarak tahmin edilir; verim için yaklaşık %80–90 alınabilir. Gerçek süre akü yaşına, sıcaklığa ve deşarj akımına göre değişir; kesin değer için modelin ve akünün teknik verilerini kullanın, hesap için yükünüzü bize iletebilirsiniz.'] },
    { q: ['ما الفرق بين UPS أونلاين وخطي تفاعلي وأوفلاين؟', 'Quelle différence entre UPS online, line-interactive et offline ?', 'Online, line-interactive ve offline UPS arasındaki fark nedir?'],
      a: ['في UPS الأونلاين (التحويل المزدوج) يغذّي العاكس الحمل باستمرار، فلا يوجد زمن تحويل ويبقى الخرج معزولًا عن اضطرابات الشبكة؛ لذلك يناسب الخوادم والمعدات الطبية والصناعية. أما الخطي التفاعلي فيعدّل الجهد ويتحول إلى البطارية عند الانقطاع بزمن تحويل قصير، ويناسب الحواسيب والمعدات المكتبية. والأوفلاين يمرّر الشبكة مباشرة ويتحول عند الانقطاع وهو الأبسط.',
        'Dans un UPS online (double conversion), l\'onduleur alimente en permanence la charge : aucun temps de transfert et une sortie isolée des perturbations du réseau, idéal pour serveurs, équipements médicaux et industriels. Le line-interactive régule la tension et bascule sur batterie en cas de coupure avec un très court temps de transfert, adapté aux ordinateurs et à la bureautique. L\'offline laisse passer le réseau et bascule à la coupure : c\'est le plus simple.',
        'Online (çift dönüşümlü) UPS\'te evirici yükü sürekli besler; transfer süresi yoktur ve çıkış şebeke bozulmalarından yalıtılır, sunucu, tıbbi ve endüstriyel cihazlar için uygundur. Line-interactive gerilimi düzeltir, kesintide kısa bir transfer süresiyle aküye geçer; bilgisayar ve ofis cihazlarına uygundur. Offline şebekeyi doğrudan geçirir, kesintide devreye girer; en basit türdür.'] },
    { q: ['ما الفرق بين UPS بمحوّل وبدون محوّل؟', 'Quelle différence entre UPS avec et sans transformateur ?', 'Trafolu ve trafosuz UPS arasındaki fark nedir?'],
      a: ['الأجهزة ذات المحوّل توفّر عزلًا جلفانيًا وتتحمل الأحمال الحثية والظروف القاسية وجودة الشبكة الضعيفة. أما الأجهزة بدون محوّل (بمقوّم IGBT) فهي أخف وزنًا وأصغر حجمًا وأعلى كفاءة وأقل تكلفة، وتناسب بيئات مراكز البيانات والمكاتب.',
        'Les UPS à transformateur offrent une isolation galvanique et supportent mieux les charges inductives, les environnements sévères et les réseaux de mauvaise qualité. Les UPS sans transformateur (redresseur IGBT) sont plus légers, plus compacts, plus efficaces et moins coûteux, adaptés aux data centers et aux bureaux.',
        'Trafolu UPS\'ler galvanik izolasyon sağlar; endüktif yüklere, zorlu ortamlara ve kötü şebeke kalitesine daha dayanıklıdır. Trafosuz (IGBT redresörlü) UPS\'ler daha hafif, kompakt, verimli ve ekonomiktir; veri merkezi ve ofis ortamlarına uygundur.'] },
    { q: ['كيف أختار قدرة UPS المناسبة؟', 'Comment choisir la puissance d\'un UPS ?', 'UPS gücünü nasıl seçmeliyim?'],
      a: ['اجمع قدرات الأجهزة التي ستغذّيها (بالواط، أو ك.ف.أ مضروبة في معامل القدرة)، وأضف هامشًا للنمو يقارب 20–30%، وتأكد أن قدرة الخرج الفعلية بالكيلوواط تغطي الحمل. ثم حدّد زمن التشغيل المطلوب عند الانقطاع لاختيار سعة البطاريات. للأحمال الكبيرة اختر نظامًا ثلاثي الطور، ويمكننا مساعدتكم بعد دراسة الحمل.',
        'Additionnez les puissances des équipements à protéger (en watts, ou kVA multiplié par le facteur de puissance), prévoyez environ 20 à 30 % de marge de croissance et vérifiez que la puissance active de sortie en kW couvre la charge. Définissez ensuite l\'autonomie voulue pour dimensionner les batteries. Pour les fortes charges, choisissez un UPS triphasé ; nous pouvons vous aider après étude de la charge.',
        'Besleyeceğiniz cihazların gücünü toplayın (watt veya kVA × güç faktörü), yaklaşık %20–30 büyüme payı ekleyin ve çıkışın kW cinsinden gerçek gücünün yükü karşıladığını doğrulayın. Ardından istediğiniz yedekleme süresine göre akü kapasitesini belirleyin. Büyük yükler için üç fazlı sistem seçin; yük etüdünden sonra size yardımcı olabiliriz.'] },
    { q: ['ما هي أنظمة UPS المعيارية (Modular) ومتى تُستخدم؟', 'Qu\'est-ce qu\'un UPS modulaire et quand l\'utiliser ?', 'Modüler UPS nedir ve ne zaman kullanılır?'],
      a: ['UPS المعياري يتكوّن من وحدات قدرة يمكن إضافتها أو استبدالها أثناء التشغيل (Hot-Swap)، مع إمكانية التكرار الاحتياطي N+X. يناسب مراكز البيانات والمنشآت التي تحتاج إلى توسّع تدريجي وإصلاح سريع دون إيقاف الحمل. تجدون ذلك في سلاسل STIGMA.',
        'Un UPS modulaire est composé de modules de puissance qu\'on peut ajouter ou remplacer à chaud (hot-swap), avec redondance N+X. Il convient aux data centers et sites nécessitant une extension progressive et une réparation rapide sans interrompre la charge. C\'est le cas des séries STIGMA.',
        'Modüler UPS, çalışırken eklenebilen veya değiştirilebilen (hot-swap) güç modüllerinden oluşur ve N+X yedeklilik sunar. Kademeli büyüme ve yükü durdurmadan hızlı onarım gereken veri merkezleri ve tesislere uygundur; STIGMA serilerimiz bu yapıdadır.'] },
  ],
  stabilizers: [
    { q: ['ما هو منظم الجهد؟', 'Qu\'est-ce qu\'un stabilisateur de tension ?', 'Voltaj regülatörü (gerilim dengeleyici) nedir?'],
      a: ['منظم الجهد جهاز يُبقي جهد الخرج عند قيمته الاسمية عندما ينخفض جهد الشبكة أو يرتفع. من أنواعه السيرفو (بمحرك) والساكن (ثايرستور)، ولا يوفر طاقة احتياطية عند انقطاع الكهرباء.', 'Un stabilisateur de tension maintient la tension de sortie à sa valeur nominale lorsque la tension du réseau baisse ou monte. Il existe des modèles à servomoteur et statiques (thyristors) ; il ne fournit pas d\'énergie de secours en cas de coupure.', 'Voltaj regülatörü, şebeke gerilimi düştüğünde veya yükseldiğinde çıkışı nominal değerde tutan cihazdır. Servo (motorlu) ve statik (tristörlü) türleri vardır; enerji kesintisinde yedek güç sağlamaz.'] },
    { q: ['ما الفرق بين منظم الجهد السيرفو والساكن (ثايرستور)؟', 'Quelle différence entre stabilisateur à servomoteur et statique (thyristors) ?', 'Servo ve statik (tristörlü) voltaj regülatörü arasındaki fark nedir?'],
      a: ['المنظم السيرفو يستخدم محرّكًا يحرّك محوّلًا متغيّرًا لتصحيح الجهد بدقة وتحمّل عالٍ وتكلفة مناسبة للقدرات الكبيرة، لكن سرعة تصحيحه أقل. أما الساكن فيعتمد على ثايرستورات بلا أجزاء متحركة ويصحّح الجهد خلال أجزاء من الثانية، ويناسب الأحمال الحساسة.',
        'Le stabilisateur à servomoteur utilise un moteur qui déplace un transformateur variable pour corriger la tension avec précision et robustesse, à coût avantageux pour les fortes puissances, mais avec une vitesse de correction plus faible. Le statique, à thyristors sans pièces mobiles, corrige la tension en quelques millisecondes et convient aux charges sensibles.',
        'Servo regülatör, gerilimi motorla hareket eden değişken trafo üzerinden yüksek hassasiyet ve dayanımla düzeltir; büyük güçlerde ekonomiktir, ancak düzeltme hızı daha düşüktür. Statik regülatör hareketli parça içermeyen tristörlerle gerilimi milisaniyeler içinde düzeltir; hassas yüklere uygundur.'] },
    { q: ['متى أحتاج إلى منظم جهد بدل UPS؟', 'Quand choisir un stabilisateur plutôt qu\'un UPS ?', 'UPS yerine ne zaman voltaj regülatörü gerekir?'],
      a: ['منظم الجهد يحمي الأجهزة من انخفاض الجهد وارتفاعه وتذبذبه، لكنه لا يوفّر طاقة أثناء الانقطاع الكامل. إذا كانت مشكلتكم تذبذب الجهد فقط فالمنظم كافٍ، وإذا احتجتم إلى استمرار التشغيل عند الانقطاع فاختاروا UPS، وكثيرًا ما يُستخدم الاثنان معًا.',
        'Un stabilisateur protège contre les baisses, hausses et fluctuations de tension, mais ne fournit pas d\'énergie lors d\'une coupure totale. Si votre problème se limite aux variations de tension, il suffit ; si vous devez continuer à fonctionner pendant une coupure, choisissez un UPS. Les deux sont souvent associés.',
        'Regülatör düşük, yüksek ve dalgalı gerilime karşı korur, ancak tam kesintide enerji sağlamaz. Sorun yalnızca gerilim dalgalanması ise regülatör yeterlidir; kesintide çalışmaya devam etmek gerekiyorsa UPS seçin. İkisi çoğu zaman birlikte kullanılır.'] },
    { q: ['كيف أحدد قدرة منظم الجهد؟', 'Comment dimensionner un stabilisateur de tension ?', 'Voltaj regülatörü gücü nasıl belirlenir?'],
      a: ['اجمع قدرة الأجهزة المراد حمايتها بالك.ف.أ وأضف هامشًا مناسبًا. إذا كانت الأحمال محرّكات أو مكيفات أو ضواغط فاحسب تيار الإقلاع الأعلى من التيار العادي. اذكروا نطاق جهد الدخل المتوقع وعدد الأطوار عند طلب السعر.',
        'Additionnez la puissance des équipements à protéger en kVA et prévoyez une marge. Pour des moteurs, climatiseurs ou compresseurs, tenez compte du courant de démarrage, supérieur au courant nominal. Indiquez la plage de tension d\'entrée attendue et le nombre de phases dans votre demande.',
        'Korunacak cihazların gücünü kVA olarak toplayıp uygun bir pay ekleyin. Motor, klima veya kompresör gibi yüklerde nominal akımdan yüksek olan kalkış akımını hesaba katın. Teklif isterken beklenen giriş gerilimi aralığını ve faz sayısını belirtin.'] },
  ],
  converters: [
    { q: ['ما هو محوّل التردد ومتى أحتاجه؟', 'Qu\'est-ce qu\'un convertisseur de fréquence et quand en avoir besoin ?', 'Frekans konvertörü nedir ve ne zaman gerekir?'],
      a: ['محوّل التردد يحوّل تردد الشبكة (مثل 50 هرتز) إلى تردد آخر (مثل 60 هرتز) أو العكس، ويقدّم خرجًا ثابتًا ومستقرًا. تحتاجه عند تشغيل معدات مصمّمة لتردد مختلف عن شبكة الموقع، كما في التطبيقات الصناعية والبحرية والعسكرية.',
        'Un convertisseur de fréquence transforme la fréquence du réseau (par exemple 50 Hz) en une autre (par exemple 60 Hz), ou inversement, avec une sortie stable. Il est nécessaire pour alimenter des équipements conçus pour une fréquence différente de celle du site, notamment en applications industrielles, navales et militaires.',
        'Frekans konvertörü şebeke frekansını (ör. 50 Hz) başka bir değere (ör. 60 Hz) veya tersine çevirir ve kararlı bir çıkış verir. Sahadaki şebekeden farklı frekans için tasarlanmış cihazları çalıştırmak gerektiğinde, özellikle endüstriyel, denizcilik ve askeri uygulamalarda kullanılır.'] },
    { q: ['هل يمكن تصنيع محوّلات بجهد وتردد خاصين؟', 'Peut-on fabriquer des convertisseurs à tension et fréquence spécifiques ?', 'Özel gerilim ve frekanslı konvertör üretilebilir mi?'],
      a: ['نعم، نصنّع حسب الطلب جهودًا وترددات وقدرات خاصة وفق احتياج المشروع. أرسلوا لنا جهد وتردد الدخل والخرج والقدرة المطلوبة لنقدّم لكم الحل المناسب.',
        'Oui, nous fabriquons sur demande des tensions, fréquences et puissances spécifiques selon le projet. Envoyez-nous les tension et fréquence d\'entrée et de sortie ainsi que la puissance requise pour une proposition adaptée.',
        'Evet, projeye özel gerilim, frekans ve güç değerlerinde üretim yapıyoruz. Uygun çözümü sunabilmemiz için giriş/çıkış gerilimi, frekansı ve gereken gücü iletin.'] },
  ],
  inverters: [
    { q: ['ما الفرق بين العاكس (Inverter) وUPS؟', 'Quelle différence entre un onduleur DC/AC (inverter) et un UPS ?', 'İnverter ile UPS arasındaki fark nedir?'],
      a: ['العاكس يحوّل التيار المستمر (من البطاريات أو الألواح الشمسية) إلى تيار متناوب. أما UPS فيجمع الشاحن والعاكس ودائرة التحويل لضمان استمرار التغذية عند انقطاع الشبكة. بعض عاكساتنا الشمسية تعمل أيضًا كشاحن للبطاريات.',
        'Un onduleur DC/AC convertit le courant continu (batteries ou panneaux solaires) en courant alternatif. Un UPS combine chargeur, onduleur et commutation pour assurer la continuité en cas de coupure du réseau. Certains de nos onduleurs solaires font aussi office de chargeur de batterie.',
        'İnverter, doğru akımı (akü veya güneş paneli) alternatif akıma çevirir. UPS ise şarj cihazı, inverter ve transfer devresini birleştirerek şebeke kesildiğinde sürekliliği sağlar. Solar inverterlerimizin bir kısmı aynı zamanda akü şarj cihazı olarak çalışır.'] },
    { q: ['ما المقصود بتقنية MPPT في العاكسات الشمسية؟', 'Que signifie MPPT dans un onduleur solaire ?', 'Solar inverterlerde MPPT ne anlama gelir?'],
      a: ['MPPT هو متتبّع نقطة القدرة القصوى؛ يضبط نقطة تشغيل الألواح الشمسية باستمرار لاستخلاص أكبر قدر ممكن من الطاقة وشحن البطاريات بكفاءة أعلى مقارنة بالشواحن التقليدية. تتوفر هذه التقنية في بعض عاكسات/شواحن SIGMA الشمسية.',
        'Le MPPT (suivi du point de puissance maximale) ajuste en continu le point de fonctionnement des panneaux pour extraire un maximum d\'énergie et charger les batteries plus efficacement qu\'un régulateur classique. Cette technologie est disponible sur certains onduleurs/chargeurs solaires SIGMA.',
        'MPPT (maksimum güç noktası takibi), panellerin çalışma noktasını sürekli ayarlayarak en yüksek enerjiyi alır ve aküleri klasik şarj regülatörlerine göre daha verimli şarj eder. Bu teknoloji SIGMA solar inverter/şarj cihazlarının bir kısmında bulunur.'] },
  ],
  chargers: [
    { q: ['ما هي مقوّمات شحن البطاريات وأين تُستخدم؟', 'À quoi servent les redresseurs-chargeurs de batterie ?', 'Akü şarj redresörleri nedir, nerede kullanılır?'],
      a: ['المقوّم الشاحن يحوّل التيار المتناوب إلى مستمر لشحن بنوك البطاريات وتغذية الأحمال المستمرة في آن واحد. يُستخدم في محطات التحويل ومراكز الاتصالات ولوحات التحكم الصناعية وأنظمة الطوارئ، بجهود مستمرة شائعة مثل 12 و24 و48 و110 و220 فولت.',
        'Le redresseur-chargeur convertit le courant alternatif en courant continu pour charger les parcs de batteries et alimenter simultanément les charges DC. Il est utilisé dans les postes électriques, les télécommunications, les armoires de commande industrielles et les systèmes de secours, avec des tensions continues courantes comme 12, 24, 48, 110 et 220 V.',
        'Şarj redresörü, alternatif akımı doğru akıma çevirerek akü gruplarını şarj eder ve DC yükleri aynı anda besler. Trafo merkezleri, haberleşme, endüstriyel kumanda panoları ve acil durum sistemlerinde; 12, 24, 48, 110 ve 220 V gibi yaygın DC gerilimlerinde kullanılır.'] },
  ],
};

// ───────── yapılandırılmış veri üreticileri ─────────
const abs = (lang, p) => `${CONFIG.domain}${lang === CONFIG.publicLangs[0] ? '' : '/' + lang}${p}`;

applyRu(PAGE_SEO);
applyRu(CAT_TITLE_SUFFIX);
applyRu(PROD_DESC_CTA);
applyRu(FAQ_TITLE);
applyRu(FAQ);

export function organizationSchema() {
  return {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${CONFIG.domain}/#org`,
    name: CONFIG.brand, alternateName: 'TURKEY UPS by OGS Power', legalName: CONFIG.legalName, url: CONFIG.domain,
    logo: `${CONFIG.domain}/assets/logo.png`, image: `${CONFIG.domain}/assets/og/default-ar.jpg`,
    description: 'Turkish manufacturer of UPS systems, voltage stabilizers, frequency converters, inverters and battery chargers. A company of OGS POWER.',
    foundingLocation: { '@type': 'Place', name: 'Istanbul, Türkiye' },
    parentOrganization: { '@type': 'Organization', name: 'OGS POWER', legalName: CONFIG.legalName, url: 'https://www.ogspower.com' },
    telephone: CONFIG.phone, email: CONFIG.emailInfo,
    address: { '@type': 'PostalAddress', streetAddress: 'Kurtköy Mah. Ankara Cad. No:289/21, Yelken Plaza', addressLocality: 'Pendik', addressRegion: 'İstanbul', addressCountry: 'TR' },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: CONFIG.mobile, email: CONFIG.emailExport, url: `https://wa.me/${CONFIG.whatsapp}` }],
    hasCertification: CERTS.map((c) => ({ '@type': 'Certification', name: c })),
    knowsAbout: ['Uninterruptible power supply (UPS)', 'Voltage stabilizer', 'Frequency converter', 'Power inverter', 'Battery charger rectifier', 'Modular UPS', 'Solar inverter'],
    ...(CONFIG.social.length ? { sameAs: CONFIG.social.map((s) => s.url) } : {}),
  };
}

export function websiteSchema(lang) {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${CONFIG.domain}/#website`, name: CONFIG.brand, url: abs(lang, '/'), inLanguage: lang, publisher: { '@id': `${CONFIG.domain}/#org` } };
}

export function breadcrumbSchema(lang, crumbs, selfUrl) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([href, label], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item: href ? (href.startsWith('http') ? href : CONFIG.domain + href) : selfUrl })),
  };
}

export function faqSchema(lang, items) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang,
    mainEntity: items.map((it) => ({ '@type': 'Question', name: pick(it.q, lang), acceptedAnswer: { '@type': 'Answer', text: pick(it.a, lang) } })),
  };
}

export function itemListSchema(lang, name, products, prodUrlAbs) {
  return {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name, inLanguage: lang,
    mainEntity: { '@type': 'ItemList', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: prodUrlAbs(p), name: p.name })) },
  };
}

// llms.txt: dil modellerinin siteyi doğru özetlemesi için (yalnızca herkese açık diller; /tr/ yok)
export function llmsTxt({ cats, products, prodKind, catName, prodPath }) {
  const L = (lang, head, intro, labels) => {
    const base = `${CONFIG.domain}${lang === CONFIG.publicLangs[0] ? '' : '/' + lang}`;
    return `## ${head}\n\n${intro}\n\n- [${labels.home}](${base}/)\n- [${labels.about}](${base}/about/)\n- [${labels.products}](${base}/products/)\n- [${labels.services}](${base}/services/)\n- [${labels.catalog}](${base}/catalog/)\n- [${labels.contact}](${base}/contact/)\n\n### ${labels.cats}\n\n${cats.map((c) => `- [${catName(c, lang)}](${base}/products/${c}/)`).join('\n')}\n\n### ${labels.prods}\n\n${products.map((p) => `- [${p.name}${p.range ? ' (' + p.range + ')' : ''}](${base}${prodPath(p)}): ${prodKind(p, lang)}`).join('\n')}\n`;
  };
  return `# ${CONFIG.brand}

> TURKEY UPS is a company of OGS POWER (${CONFIG.legalName}), a Turkish manufacturer of power electronics based in Istanbul: UPS systems (online, line-interactive, modular), voltage stabilizers (servo and static), frequency converters, DC/AC and solar inverters, and battery charging rectifiers. About ${CONFIG.yearsExperience} years of experience; exports to more than ${CONFIG.countries} countries. The website is available in Arabic (primary), French and Russian.

Contact: ${CONFIG.phone} · WhatsApp ${CONFIG.mobile} · ${CONFIG.emailInfo} · ${CONFIG.emailExport}
Address: Yelken Plaza, Kurtköy Mah. Ankara Cad. No:289/21 B Blok Kat:2, Pendik, Istanbul, Türkiye
Full text of all pages: ${CONFIG.domain}/llms-full.txt
Quotes: send power requirement, application and quantity via WhatsApp or the contact form. Prices are provided on request; no public price list.

${L('ar', 'العربية (Arabic)', 'الموقع الرئيسي باللغة العربية.', { home: 'الرئيسية', about: 'من نحن', products: 'المنتجات', services: 'الخدمات', catalog: 'الكتالوج', contact: 'اتصل بنا', cats: 'الفئات', prods: 'المنتجات' })}
${L('ru', 'Русский (Russian)', 'Русская версия сайта.', { home: 'Главная', about: 'О компании', products: 'Продукция', services: 'Услуги', catalog: 'Каталог', contact: 'Контакты', cats: 'Категории', prods: 'Продукция' })}
${L('fr', 'Français (French)', 'Version française du site.', { home: 'Accueil', about: 'À propos', products: 'Produits', services: 'Services', catalog: 'Catalogue', contact: 'Contact', cats: 'Catégories', prods: 'Produits' })}`;
}
