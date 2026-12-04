export type Locale = 'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar';

export const LOCALES: Locale[] = ['de', 'en', 'tr', 'ru', 'uk', 'ar'];
export const DEFAULT_LOCALE: Locale = 'de';
export const RTL_LOCALES: Locale[] = ['ar'];

export function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar';
}

export type CategoryId = 'licht-routen' | 'street-portraits' | 'urban-tools-recht';

export interface CategoryInfo {
  id: CategoryId;
  slugs: Record<Locale, string>;
  names: Record<Locale, string>;
  descriptions: Record<Locale, string>;
  badge: Record<Locale, string>;
}

export const CATEGORIES: Record<CategoryId, CategoryInfo> = {
  'licht-routen': {
    id: 'licht-routen',
    slugs: {
      de: 'urbane-licht-routen',
      en: 'urban-light-routes',
      tr: 'kentsel-isik-rotalari',
      ru: 'gorodskie-svetovye-marshruty',
      uk: 'miski-svitlovi-marshruty',
      ar: 'masarat-al-idhaa-al-hadariya',
    },
    names: {
      de: 'Urbane Licht-Routen',
      en: 'Urban Light Routes',
      tr: 'Kentsel Işık Rotaları',
      ru: 'Городские световые маршруты',
      uk: 'Міські світлові маршрути',
      ar: 'مسارات الإضاءة الحضرية',
    },
    descriptions: {
      de: 'Stundengenaue Architektur- und Licht-Routen durch deutsche Metropolen: Glasfassaden, Brückenachsen, Sonnenwinkel und Blaue Stunde im Überblick.',
      en: 'Hour-by-hour architecture and natural light routes across German cities: glass facades, bridge axes, solar angles, and blue hour timings.',
      tr: 'Alman metropollerinde saatlik mimari ve doğal ışık rotaları: cam cephe yansımaları, köprü aksları, güneş açısı ve mavi saat planlaması.',
      ru: 'Почасовые архитектурные и световые маршруты по мегаполисам Германии: стеклянные фасады, мосты, углы солнца и режимный свет.',
      uk: 'Погодинні архітектурні та світлові маршрути містами Німеччини: скляні фасади, осі мостів, кути сонця та синя година.',
      ar: 'مسارات معمارية وضوئية دقيقة حسب الساعة عبر المدن الألمانية: الواجهات الزجاجية، المحاور الجسرية، زوايا الشمس والساعة الزرقاء.',
    },
    badge: {
      de: 'Architektur & Licht',
      en: 'Architecture & Light',
      tr: 'Mimari & Işık',
      ru: 'Архитектура и свет',
      uk: 'Архітектура і світло',
      ar: 'العمارة والضوء',
    },
  },
  'street-portraits': {
    id: 'street-portraits',
    slugs: {
      de: 'street-portraits-aesthetics',
      en: 'street-portraits-aesthetics',
      tr: 'sokak-portresi-estetik',
      ru: 'ulichnye-portrety-estetika',
      uk: 'vulychni-portrety-estetyka',
      ar: 'bortreh-al-shari-wal-jamaliya',
    },
    names: {
      de: 'Street-Porträts & Stil',
      en: 'Street Portraits & Style',
      tr: 'Sokak Portresi & Stil',
      ru: 'Уличные портреты и стиль',
      uk: 'Вуличні портрети та стиль',
      ar: 'بورتريه الشارع والأناقة',
    },
    descriptions: {
      de: 'Praxisnahe Leitfäden für urbane Porträtfotografie, Outfit-Farbharmonie vor Beton und Glas sowie souveräne Posen in belebten Städten.',
      en: 'Practical guides for urban portrait photography, wardrobe color harmony against concrete and glass, and natural posing on busy city streets.',
      tr: 'Kentsel portre fotoğrafçılığı, beton ve cam dokulara uyumlu kıyafet renk paletleri ve kalabalık şehir sokaklarında doğal poz rehberleri.',
      ru: 'Практические гиды по городским портретам: подбор гардероба под бетон и стекло, работа с глубиной резкости и естественное позирование.',
      uk: 'Практичні гіди з міської портретної фотографії: гармонія кольорів одягу на тлі бетону й скла та природне позування у місті.',
      ar: 'أدلة عملية لتصوير البورتريه الحضري وتناغم ألوان الملابس مع الخرسانة والزجاج والوقوف الطبيعي في الشوارع.',
    },
    badge: {
      de: 'Porträt & Styling',
      en: 'Portrait & Styling',
      tr: 'Portre & Stil',
      ru: 'Портрет и стиль',
      uk: 'Портрет і стиль',
      ar: 'البورتريه والأناقة',
    },
  },
  'urban-tools-recht': {
    id: 'urban-tools-recht',
    slugs: {
      de: 'urban-gear-fotorecht',
      en: 'urban-gear-photo-law',
      tr: 'sehir-ekipman-fotograf-hukuku',
      ru: 'gorodskaya-tekhnika-i-pravo',
      uk: 'miska-tekhnika-ta-fotopravo',
      ar: 'adawat-al-taswir-wal-qanun',
    },
    names: {
      de: 'Urban Gear & Fotorecht',
      en: 'Urban Gear & Photo Law',
      tr: 'Ekipman & Fotoğraf Hukuku',
      ru: 'Техника и фотоправо',
      uk: 'Техніка та фотоправо',
      ar: 'المعدات وقانون التصوير',
    },
    descriptions: {
      de: 'Kompakte City-Objektive im Vergleich, rechtssicheres Fotografieren in Deutschland (§ 59 UrhG Panoramafreiheit, § 22 KUG) und interaktive Stadt-Tools.',
      en: 'Compact city prime lenses compared, legal photography in Germany (Panoramafreiheit § 59 UrhG, § 22 KUG), and interactive urban planning tools.',
      tr: 'Hafif şehir lensleri karşılaştırması, Almanya’da yasal çekim sınırları (§ 59 UrhG Panoramafreiheit, § 22 KUG) ve interaktif şehir araçları.',
      ru: 'Сравнение легких фикс-объективов для города, правовые нормы съемки в Германии (§ 59 UrhG, § 22 KUG) и интерактивные инструменты.',
      uk: 'Порівняння компактних фікс-об’єктивів для міста, правові норми зйомки у Німеччині (§ 59 UrhG, § 22 KUG) та інтерактивні інструменти.',
      ar: 'مقارنة العدسات الخفيفة للمدن، القوانين الألمانية للتصوير في الأماكن العامة، وأدوات التخطيط الحضرية التفاعلية.',
    },
    badge: {
      de: 'Technik & Recht',
      en: 'Gear & Law',
      tr: 'Ekipman & Hukuk',
      ru: 'Техника и право',
      uk: 'Техніка і право',
      ar: 'التقنية والقانون',
    },
  },
};

export const STATIC_PAGE_SLUGS: Record<'about' | 'impressum' | 'privacy' | 'tools' | 'sitemap' | 'blog' | 'schedule', Record<Locale, string>> = {
  about: {
    de: 'ueber-uns',
    en: 'about-us',
    tr: 'hakkimizda',
    ru: 'o-nas',
    uk: 'pro-nas',
    ar: 'an-al-mawqi',
  },
  impressum: {
    de: 'impressum',
    en: 'imprint',
    tr: 'kunye',
    ru: 'vyhodnye-dannye',
    uk: 'vyhidni-dani',
    ar: 'bayanat-al-nashr',
  },
  privacy: {
    de: 'datenschutz',
    en: 'privacy-policy',
    tr: 'gizlilik-politikasi',
    ru: 'politika-konfidentsialnosti',
    uk: 'polityka-konfidentsiynosti',
    ar: 'siyasat-al-khususiya',
  },
  tools: {
    de: 'city-tools',
    en: 'city-tools',
    tr: 'sehir-araclari',
    ru: 'gorodskie-instrumenty',
    uk: 'miski-instrumenty',
    ar: 'adawat-al-madina',
  },
  sitemap: {
    de: 'seitenuebersicht',
    en: 'site-map',
    tr: 'site-haritasi',
    ru: 'karta-sayta',
    uk: 'karta-saytu',
    ar: 'kharitat-al-mawqi',
  },
  blog: {
    de: 'blog',
    en: 'blog',
    tr: 'blog',
    ru: 'blog',
    uk: 'blog',
    ar: 'blog',
  },
  schedule: {
    de: 'redaktionsplan',
    en: 'editorial-schedule',
    tr: 'yayin-takvimi',
    ru: 'plan-publikatsiy',
    uk: 'plan-publikatsiy',
    ar: 'jadwal-al-nashr',
  },
};

export interface UiCopy {
  siteName: string;
  tagline: string;
  navHome: string;
  navTools: string;
  navBlog: string;
  navAbout: string;
  navMenu: string;
  navClose: string;
  themeToggle: string;
  langLabel: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  pillarsTitle: string;
  pillarsSubtitle: string;
  latestTitle: string;
  latestSubtitle: string;
  readMore: string;
  readingTime: string;
  faqTitle: string;
  sourcesTitle: string;
  footerEditorialTitle: string;
  footerEditorialDesc: string;
  footerNavTitle: string;
  footerLegalTitle: string;
  footerRights: string;
  impressumLabel: string;
  privacyLabel: string;
  sitemapLabel: string;
  scheduleLabel: string;
  backToCategory: string;
  tocTitle: string;
  tableCitySpot: string;
  tableBestWindow: string;
  tableFocalLength: string;
  tableTransit: string;
}

export const UI_STRINGS: Record<Locale, UiCopy> = {
  de: {
    siteName: 'CityShoots.de',
    tagline: 'Urban Photography · Light Routes · Street Aesthetics',
    navHome: 'Start',
    navTools: 'City-Tools',
    navBlog: 'Journal',
    navAbout: 'Redaktion',
    navMenu: 'Menü',
    navClose: 'Schließen',
    themeToggle: 'Designmodus wechseln',
    langLabel: 'Sprache',
    heroBadge: 'UNABHÄNGIGES STADTFOTOGRAFIE-MAGAZIN',
    heroTitle: 'Architektur, Licht & urbane Porträts in deutschen Städten',
    heroSubtitle: 'Präzise Licht-Routen durch Berlin, Hamburg, Frankfurt, München und Köln – kombiniert mit Street-Portrait-Ästhetik, deutschem Fotorecht und kompakten Planungstools.',
    heroPrimaryCta: 'Licht-Routen entdecken',
    heroSecondaryCta: 'City-Tools öffnen',
    pillarsTitle: 'Drei redaktionelle Schwerpunkte',
    pillarsSubtitle: 'Strukturiertes Praxiswissen für urbane Fotografie ohne Fülltexte.',
    latestTitle: 'Aktuelle Stadt-Guides & Praxisanalysen',
    latestSubtitle: 'Geprüfte Standorte, Brennweiten-Empfehlungen und transparente Quellen.',
    readMore: 'Guide lesen',
    readingTime: 'Min. Lesezeit',
    faqTitle: 'Häufige Fragen (FAQ)',
    sourcesTitle: 'Weiterführende Quellen & offizielle Referenzen',
    footerEditorialTitle: 'Über CityShoots.de',
    footerEditorialDesc: 'Unabhängiges Fachportal für urbane Architektur- und Straßenfotografie in Deutschland. Erstellt nach Material Design 3 und barrierefreien Webstandards.',
    footerNavTitle: 'Kategorien & Werkzeuge',
    footerLegalTitle: 'Redaktion & Rechtliches',
    footerRights: 'Alle redaktionellen Inhalte urheberrechtlich geschützt.',
    impressumLabel: 'Impressum',
    privacyLabel: 'Datenschutz',
    sitemapLabel: 'Seitenübersicht',
    scheduleLabel: '30-Tage-Plan',
    backToCategory: 'Zur Kategorie',
    tocTitle: 'Inhaltsverzeichnis',
    tableCitySpot: 'Stadt-Sektor / Achse',
    tableBestWindow: 'Optimales Lichtfenster',
    tableFocalLength: 'Empfohlene Brennweite',
    tableTransit: 'ÖPNV-Zugang',
  },
  en: {
    siteName: 'CityShoots.de',
    tagline: 'Urban Photography · Light Routes · Street Aesthetics',
    navHome: 'Home',
    navTools: 'City Tools',
    navBlog: 'Journal',
    navAbout: 'Editorial',
    navMenu: 'Menu',
    navClose: 'Close',
    themeToggle: 'Toggle color theme',
    langLabel: 'Language',
    heroBadge: 'INDEPENDENT URBAN PHOTOGRAPHY MAGAZINE',
    heroTitle: 'Architecture, Natural Light & Urban Portraits across Germany',
    heroSubtitle: 'Hour-by-hour city light routes through Berlin, Hamburg, Frankfurt, Munich, and Cologne—paired with street portrait aesthetics, German photo law, and interactive tools.',
    heroPrimaryCta: 'Explore Light Routes',
    heroSecondaryCta: 'Open City Tools',
    pillarsTitle: 'Three Editorial Pillars',
    pillarsSubtitle: 'Structured field knowledge for urban photography without filler.',
    latestTitle: 'Featured City Guides & Field Analyses',
    latestSubtitle: 'Verified urban sectors, focal length setups, and transparent official references.',
    readMore: 'Read guide',
    readingTime: 'min read',
    faqTitle: 'Frequently Asked Questions',
    sourcesTitle: 'Authoritative References & Official Sources',
    footerEditorialTitle: 'About CityShoots.de',
    footerEditorialDesc: 'Independent editorial publication covering urban architecture, street portrait aesthetics, and photography law in Germany.',
    footerNavTitle: 'Categories & Tools',
    footerLegalTitle: 'Editorial & Legal',
    footerRights: 'All original editorial guides protected by copyright.',
    impressumLabel: 'Imprint',
    privacyLabel: 'Privacy Policy',
    sitemapLabel: 'Sitemap',
    scheduleLabel: '30-Day Plan',
    backToCategory: 'Back to category',
    tocTitle: 'Table of Contents',
    tableCitySpot: 'Urban Sector / Axis',
    tableBestWindow: 'Optimal Light Window',
    tableFocalLength: 'Recommended Lens',
    tableTransit: 'Public Transit',
  },
  tr: {
    siteName: 'CityShoots.de',
    tagline: 'Kentsel Fotoğrafçılık · Işık Rotaları · Sokak Estetiği',
    navHome: 'Ana Sayfa',
    navTools: 'Şehir Araçları',
    navBlog: 'Blog',
    navAbout: 'Editörlük',
    navMenu: 'Menü',
    navClose: 'Kapat',
    themeToggle: 'Tema modunu değiştir',
    langLabel: 'Dil',
    heroBadge: 'BAĞIMSIZ KENTSEL FOTOĞRAFÇILIK DERGİSİ',
    heroTitle: 'Almanya Şehirlerinde Mimari, Işık ve Kentsel Portre Rehberi',
    heroSubtitle: 'Berlin, Hamburg, Frankfurt, Münih ve Köln için saatlik şehir ışık rotaları, kentsel portre estetiği, Alman fotoğraf hukuku ve pratik planlama araçları.',
    heroPrimaryCta: 'Işık Rotalarını Keşfet',
    heroSecondaryCta: 'Şehir Araçlarını Aç',
    pillarsTitle: 'Üç Ana İçerik Kategorisi',
    pillarsSubtitle: 'Gereksiz dolgu metinler olmadan, doğrudan sahada uygulanabilir kentsel çekim bilgisi.',
    latestTitle: 'Öne Çıkan Şehir Rehberleri ve Saha Analizleri',
    latestSubtitle: 'Doğrulanmış şehir aksları, lens tavsiyeleri ve resmi kaynak referansları.',
    readMore: 'Rehberi oku',
    readingTime: 'dk okuma',
    faqTitle: 'Sıkça Sorulan Sorular (SSS)',
    sourcesTitle: 'Resmi Kaynaklar ve Otoriter Referanslar',
    footerEditorialTitle: 'CityShoots.de Hakkında',
    footerEditorialDesc: 'Almanya şehirlerinde mimari, sokak portresi ve fotoğrafçılık hukuku üzerine bağımsız editoryal yayın.',
    footerNavTitle: 'Kategoriler ve Araçlar',
    footerLegalTitle: 'Künye ve Yasal Bilgiler',
    footerRights: 'Tüm editoryal rehberler telif hakkı ile korunmaktadır.',
    impressumLabel: 'Künye',
    privacyLabel: 'Gizlilik Politikası',
    sitemapLabel: 'Site Haritası',
    scheduleLabel: '30 Günlük Plan',
    backToCategory: 'Kategoriye dön',
    tocTitle: 'İçindekiler',
    tableCitySpot: 'Şehir Bölgesi / Aks',
    tableBestWindow: 'En İyi Işık Aralığı',
    tableFocalLength: 'Önerilen Odak Uzaklığı',
    tableTransit: 'Toplu Taşıma',
  },
  ru: {
    siteName: 'CityShoots.de',
    tagline: 'Городская фотография · Световые маршруты · Эстетика улиц',
    navHome: 'Главная',
    navTools: 'Инструменты',
    navBlog: 'Журнал',
    navAbout: 'Редакция',
    navMenu: 'Меню',
    navClose: 'Закрыть',
    themeToggle: 'Переключить тему',
    langLabel: 'Язык',
    heroBadge: 'НЕЗАВИСИМЫЙ ЖУРНАЛ О ГОРОДСКОЙ ФОТОГРАФИИ',
    heroTitle: 'Архитектура, свет и уличные портреты в городах Германии',
    heroSubtitle: 'Почасовые световые маршруты по Берлину, Гамбургу, Франкфурту, Мюнхену и Кёльну, эстетика уличного портрета, немецкое фотоправо и интерактивные инструменты.',
    heroPrimaryCta: 'Изучить маршруты',
    heroSecondaryCta: 'Открыть инструменты',
    pillarsTitle: 'Три тематических направления',
    pillarsSubtitle: 'Структурированные практические знания для городской съемки без воды.',
    latestTitle: 'Актуальные городские гиды и разборы',
    latestSubtitle: 'Проверенные локации, фокусные расстояния и официальные источники.',
    readMore: 'Читать гид',
    readingTime: 'мин чтения',
    faqTitle: 'Частые вопросы (FAQ)',
    sourcesTitle: 'Официальные и авторитетные источники',
    footerEditorialTitle: 'О проекте CityShoots.de',
    footerEditorialDesc: 'Независимое издание о городской архитектуре, уличных портретах и фотоправе в Германии.',
    footerNavTitle: 'Разделы и инструменты',
    footerLegalTitle: 'Редакция и право',
    footerRights: 'Все материалы защищены авторским правом.',
    impressumLabel: 'Выходные данные',
    privacyLabel: 'Конфиденциальность',
    sitemapLabel: 'Карта сайта',
    scheduleLabel: 'План на 30 дней',
    backToCategory: 'К категории',
    tocTitle: 'Содержание',
    tableCitySpot: 'Сектор / Ось',
    tableBestWindow: 'Оптимальный свет',
    tableFocalLength: 'Фокусное расстояние',
    tableTransit: 'Транспорт',
  },
  uk: {
    siteName: 'CityShoots.de',
    tagline: 'Міська фотографія · Світлові маршрути · Естетика вулиць',
    navHome: 'Головна',
    navTools: 'Інструменти',
    navBlog: 'Журнал',
    navAbout: 'Редакція',
    navMenu: 'Меню',
    navClose: 'Закрити',
    themeToggle: 'Змінити тему',
    langLabel: 'Мова',
    heroBadge: 'НЕЗАЛЕЖНИЙ ЖУРНАЛ ПРО МІСЬКУ ФОТОГРАФІЮ',
    heroTitle: 'Архітектура, світло та вуличні портрети у містах Німеччини',
    heroSubtitle: 'Погодинні світлові маршрути Берліном, Гамбургом, Франкфуртом, Мюнхеном і Кельном, естетика міського портрета, німецьке фотоправо та інструменти планування.',
    heroPrimaryCta: 'Відкрити маршрути',
    heroSecondaryCta: 'Міські інструменти',
    pillarsTitle: 'Три редакційні напрямки',
    pillarsSubtitle: 'Структуровані практичні знання для міської фотографії без зайвих слів.',
    latestTitle: 'Актуальні міські гіди та аналізи',
    latestSubtitle: 'Перевірені сектори міст, фокусні відстані та офіційні джерела.',
    readMore: 'Читати гід',
    readingTime: 'хв читання',
    faqTitle: 'Часті запитання (FAQ)',
    sourcesTitle: 'Авторитетні та офіційні джерела',
    footerEditorialTitle: 'Про CityShoots.de',
    footerEditorialDesc: 'Незалежне видання про міську архітектуру, вуличні портрети та правові аспекти фотографії в Німеччині.',
    footerNavTitle: 'Категорії та інструменти',
    footerLegalTitle: 'Редакція та право',
    footerRights: 'Усі редакційні матеріали захищені авторським правом.',
    impressumLabel: 'Вихідні дані',
    privacyLabel: 'Конфіденційність',
    sitemapLabel: 'Карта сайту',
    scheduleLabel: 'План на 30 днів',
    backToCategory: 'До категорії',
    tocTitle: 'Зміст',
    tableCitySpot: 'Міський сектор / Вісь',
    tableBestWindow: 'Найкраще світло',
    tableFocalLength: 'Фокусна відстань',
    tableTransit: 'Громадський транспорт',
  },
  ar: {
    siteName: 'CityShoots.de',
    tagline: 'التصوير الحضري · مسارات الضوء · جماليات الشارع',
    navHome: 'الرئيسية',
    navTools: 'أدوات المدينة',
    navBlog: 'المجلة',
    navAbout: 'التحرير',
    navMenu: 'القائمة',
    navClose: 'إغلاق',
    themeToggle: 'تبديل المظهر',
    langLabel: 'اللغة',
    heroBadge: 'مجلة مستقلة للتصوير الفوتوغرافي الحضري',
    heroTitle: 'العمارة والضوء وبورتريه الشارع في المدن الألمانية',
    heroSubtitle: 'مسارات ضوئية دقيقة حسب الساعة في برلين وهامبورغ وفرانكفورت وميونيخ وكولونيا، مع قواعد أناقة البورتريه وقانون التصوير الألماني وأدوات التخطيط.',
    heroPrimaryCta: 'استكشف المسارات',
    heroSecondaryCta: 'افتح الأدوات',
    pillarsTitle: 'ثلاثة محاور تحريرية',
    pillarsSubtitle: 'معرفة عملية منظمة للتصوير الحضري بعيداً عن الحشو.',
    latestTitle: 'أحدث أدلة المدن والتحليلات الميدانية',
    latestSubtitle: 'مواقع موثقة، عدسات موصى بها ومصادر رسمية موثوقة.',
    readMore: 'اقرأ الدليل',
    readingTime: 'دقيقة قراءة',
    faqTitle: 'الأسئلة الشائعة',
    sourcesTitle: 'مصادر موثوقة ومراجع رسمية',
    footerEditorialTitle: 'حول CityShoots.de',
    footerEditorialDesc: 'منصة تحريرية مستقلة متخصصة في التصوير المعماري وبورتريه الشارع وقوانين التصوير في ألمانيا.',
    footerNavTitle: 'الأقسام والأدوات',
    footerLegalTitle: 'التحرير والبيانات القانونية',
    footerRights: 'جميع الأدلة التحريرية محمية بحقوق النشر.',
    impressumLabel: 'بيانات النشر',
    privacyLabel: 'سياسة الخصوصية',
    sitemapLabel: 'خريطة الموقع',
    scheduleLabel: 'خطة 30 يوماً',
    backToCategory: 'العودة إلى القسم',
    tocTitle: 'جدول المحتويات',
    tableCitySpot: 'القطاع الحضري / المحور',
    tableBestWindow: 'نافذة الإضاءة المثلى',
    tableFocalLength: 'البعد البؤري الموصى به',
    tableTransit: 'المواصلات العامة',
  },
};
