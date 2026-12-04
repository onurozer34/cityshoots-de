import type { ArticleTopic, LocalizedArticle } from './types';

function makeRouteArticle(
  slugs: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
  titles: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
  seoTitles: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
  descs: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
  spotTable: LocalizedArticle['spotTable'],
  sources: LocalizedArticle['sources'],
  extra: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', {
    excerpt: string;
    heroAlt: string;
    intro: string;
    s1h: string;
    s1p: string[];
    s1b: string[];
    s2h: string;
    s2p: string[];
    faq1q: string;
    faq1a: string;
    faq2q: string;
    faq2a: string;
  }>
): Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', LocalizedArticle> {
  const langs = ['de', 'en', 'tr', 'ru', 'uk', 'ar'] as const;
  const out = {} as Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', LocalizedArticle>;
  for (const loc of langs) {
    const e = extra[loc];
    out[loc] = {
      slug: slugs[loc],
      title: titles[loc],
      seoTitle: seoTitles[loc],
      description: descs[loc],
      excerpt: e.excerpt,
      readingMinutes: 6,
      publishedDate: '2026-11-28',
      heroAlt: e.heroAlt,
      intro: e.intro,
      sections: [
        { heading: e.s1h, paragraphs: e.s1p, bullets: e.s1b },
        { heading: e.s2h, paragraphs: e.s2p },
      ],
      spotTable,
      faqs: [
        { q: e.faq1q, a: e.faq1a },
        { q: e.faq2q, a: e.faq2a },
      ],
      sources,
    };
  }
  return out;
}

export const ARTICLES_LICHT_ROUTEN: ArticleTopic[] = [
  {
    topicId: 'berlin-mitte-licht-route',
    category: 'licht-routen',
    image: '/images/berlin-urban-route.webp',
    cityTag: 'Berlin',
    locales: makeRouteArticle(
      {
        de: 'berlin-mitte-regierungsviertel-licht-route',
        en: 'berlin-mitte-government-district-light-route',
        tr: 'berlin-mitte-mimari-isik-rotasi',
        ru: 'berlin-mitte-svetovoy-marshrut-arkhitektura',
        uk: 'berlin-mitte-svitlovyy-marshrut-arkhitektura',
        ar: 'masar-al-idhaa-berlin-mitte',
      },
      {
        de: 'Berlin Mitte & Spreebogen: Die 3-Stunden-Licht-Route',
        en: 'Berlin Mitte & Spreebogen: 3-Hour Urban Light Route',
        tr: 'Berlin Mitte ve Spree Nehri: 3 Saatlik Mimari Işık Rotası',
        ru: 'Берлин Митте и Шпреебоген: 3-часовой световой маршрут',
        uk: 'Берлін Мітте та Шпреебоген: 3-годинний світловий маршрут',
        ar: 'برلين ميتيه ونهر شبريه: مسار إضاءة حضري لـ 3 ساعات',
      },
      {
        de: 'Berlin Mitte Licht-Route: Architektur & Blaue Stunde',
        en: 'Berlin Mitte Light Route: Urban Architecture Guide',
        tr: 'Berlin Mitte Işık Rotası: Mimari & Mavi Saat Rehberi',
        ru: 'Берлин Митте: световой маршрут и съемка архитектуры',
        uk: 'Берлін Мітте: світловий маршрут та міська архітектура',
        ar: 'برلين ميتيه: مسار الضوء الحضري والعمارة الحديثة',
      },
      {
        de: 'Stundengenaue Fotografie-Route durch Berlin Mitte und das Regierungsviertel mit Sonnenstand, Brennweiten und ÖPNV-Tipps.',
        en: 'Hour-by-hour photography route through Berlin Mitte and the Government District with solar windows, prime lenses, and transit stops.',
        tr: 'Berlin Mitte ve Spreebogen aksında saatlik güneş açısı, cam cephe yansımaları, lens seçimi ve toplu taşıma durakları rehberi.',
        ru: 'Почасовой маршрут для съемки архитектуры в Берлин Митте: углы солнца, отражения на стекле, фокусные расстояния и транспорт.',
        uk: 'Погодинний маршрут для фотографування в Берлін Мітте: кути сонця, відбиття у склі, фокусні відстані та транспорт.',
        ar: 'مسار تصوير دقيق حسب الساعة في برلين ميتيه مع زوايا الشمس وانعكاسات الواجهات الزجاجية والعدسات المناسبة ومحطات النقل.',
      },
      [
        { sector: 'Marie-Elisabeth-Lüders-Haus (Spreeufer)', window: '16:30 – 17:45', focalLength: '35mm / 50mm', transit: 'S+U Hauptbahnhof' },
        { sector: 'Jakob-Kaiser-Haus & Spreebrücke', window: '17:45 – 18:30', focalLength: '24mm / 85mm', transit: 'U Bundestag' },
        { sector: 'Museumsinsel Kolonnaden', window: '07:15 – 08:30', focalLength: '50mm / 85mm', transit: 'U Museumsinsel' },
      ],
      [
        { label: 'Berlin.de — Stadtentwicklung & Architektur', url: 'https://www.berlin.de/' },
        { label: 'Deutscher Wetterdienst (DWD) — Sonnen- & Wetterdaten', url: 'https://www.dwd.de/' },
      ],
      {
        de: {
          excerpt: 'Wie tiefstehendes Westlicht den Sichtbeton am Spreebogen strukturiert und wann die Kolonnaden der Museumsinsel schattenfrei leuchten.',
          heroAlt: 'Moderne Beton- und Glasarchitektur im Regierungsviertel Berlin Mitte zur goldenen Stunde',
          intro: 'Zwischen Hauptbahnhof, Spreebogen und Museumsinsel liegen klare Sichtachsen, die besonders bei flachem Morgen- und spätem Nachmittagslicht plastische Linien erzeugen.',
          s1h: 'Lichtführung entlang der Spree-Achse',
          s1p: [
            'Am späten Nachmittag fällt das Westlicht nahezu parallel in die Spree-Schneise und trennt die Sichtbeton-Treppen des Marie-Elisabeth-Lüders-Hauses scharf von den gegenüberliegenden Glasfassaden.',
            'Wer früh morgens startet, nutzt die östlichen Kolonnaden der Museumsinsel für ruhige Silhouetten ohne Passantenverkehr.',
          ],
          s1b: [
            '35 mm Festbrennweite für Architektur-Kontext und Treppenlinien',
            'Polfilter optional zur Steuerung von Spree-Wasserspiegelungen',
            'ISO 100–400 bis zum Einsetzen der Blauen Stunde',
          ],
          s2h: 'Ruhige Standorte für urbane Porträts',
          s2p: [
            'Die Uferpromenade unterhalb des Band des Bundes bietet windgeschützte Betonbrüstungen als natürliche Führungslinien für Porträts und Street-Aufnahmen.',
          ],
          faq1q: 'Wann ist am Spreebogen am wenigsten Betrieb?',
          faq1a: 'Werktags vor 08:30 Uhr morgens sowie sonntags zwischen 07:30 und 09:30 Uhr lassen sich Achsen fast menschenleer fotografieren.',
          faq2q: 'Braucht man am Regierungsviertel eine Genehmigung?',
          faq2a: 'Freihändige Aufnahmen von öffentlichen Uferwegen fallen unter die Panoramafreiheit (§ 59 UrhG). Drohnen sind im Regierungsviertel dagegen strikt verboten.',
        },
        en: {
          excerpt: 'How low afternoon light sculpts concrete staircases along the Spree and when Museum Island colonnades glow crowd-free.',
          heroAlt: 'Modern concrete and glass architecture in Berlin Mitte during golden hour',
          intro: 'Between Berlin Central Station, the Spreebogen, and Museum Island, clean architectural axes come alive during low morning and late afternoon sunlight.',
          s1h: 'Tracing Light Along the Spree Axis',
          s1p: [
            'Late afternoon western light slices across the Spree corridor, separating raw concrete steps from cool glass facades.',
            'Early risers can photograph the Museum Island colonnades before morning commuters arrive.',
          ],
          s1b: [
            '35mm prime for architectural context and leading stair lines',
            'Optional circular polarizer to manage river glare',
            'Keep ISO between 100 and 400 until blue hour begins',
          ],
          s2h: 'Calm Framing Zones for City Portraits',
          s2p: [
            'The lower riverside promenade offers clean concrete geometry and soft bounced light ideal for minimalist urban portraits.',
          ],
          faq1q: 'When is the Spreebogen quietest for photography?',
          faq1a: 'Weekday mornings before 08:30 and Sunday mornings between 07:30 and 09:30 offer nearly empty walkways.',
          faq2q: 'Do you need a permit around the Government District?',
          faq2a: 'Handheld photography from public paths is permitted under Panoramafreiheit (§ 59 UrhG), while drone flights are strictly prohibited in this zone.',
        },
        tr: {
          excerpt: 'Spree Nehri boyunca beton merdivenlerde ikindi ışığının etkisi ve Müze Adası sütunlarında kalabalıksız çekim saatleri.',
          heroAlt: 'Altın saatte Berlin Mitte Spreebogen modern beton ve cam mimarisi',
          intro: 'Berlin Merkez İstasyonu, Spreebogen ve Müze Adası arasındaki aks, alçak açılı sabah ve ikindi ışığında keskin geometrik çizgiler sunar.',
          s1h: 'Spree Aksında Işık Takibi',
          s1p: [
            'İkindi güneşi Spree koridoruna paralel süzülerek brüt beton merdivenler ile karşıdaki cam cepheler arasında güçlü bir tonal ayrım oluşturur.',
            'Sabah erken saatlerde Müze Adası sütunları neredeyse tamamen boş ve yumuşak doğu ışığıyla aydınlanmış olur.',
          ],
          s1b: [
            'Mimari bağlam ve merdiven çizgileri için 35mm sabit lens',
            'Su yansımalarını dengelemek için isteğe bağlı CPL filtre',
            'Mavi saat başlayana kadar ISO 100–400 aralığı',
          ],
          s2h: 'Kentsel Portreler İçin Sakin Noktalar',
          s2p: [
            'Nehir kenarındaki alt yürüyüş bandı, temiz beton korkulukları ve yansıyan yumuşak ışığıyla minimalist şehir portreleri için idealdir.',
          ],
          faq1q: 'Spreebogen ne zaman en sakin olur?',
          faq1a: 'Hafta içi 08:30 öncesi ve Pazar günleri 07:30–09:30 arasında yaya trafiği minimum düzeydedir.',
          faq2q: 'Hükümet bölgesinde çekim izni gerekir mi?',
          faq2a: 'Kamusal yollardan elde çekim Panoramafreiheit (§ 59 UrhG) kapsamındadır; ancak bu bölgede drone uçurmak kesinlikle yasaktır.',
        },
        ru: {
          excerpt: 'Как низкий западный свет подчеркивает бетонные линии у Шпреебогена и когда колоннады Музейного острова пустуют.',
          heroAlt: 'Современная архитектура из бетона и стекла в Берлин Митте на закате',
          intro: 'Между Главным вокзалом, Шпреебогеном и Музейным островом проходят четкие архитектурные оси, идеально раскрывающиеся в утреннем и закатном свете.',
          s1h: 'Свет вдоль оси Шпрее',
          s1p: [
            'Послеполуденное солнце скользит вдоль реки и резко разделяет бетонные ступени и холодные стеклянные фасады.',
            'На рассвете колоннады Музейного острова освещены мягким восточным светом практически без прохожих.',
          ],
          s1b: [
            'Фикс 35 мм для архитектурной геометрии',
            'Поляризационный фильтр для контроля бликов на воде',
            'ISO 100–400 до начала синего часа',
          ],
          s2h: 'Спокойные точки для городского портрета',
          s2p: [
            'Нижняя набережная у правительственного квартала дает чистый фон без визуального шума.',
          ],
          faq1q: 'Когда у Шпреебогена меньше всего людей?',
          faq1a: 'В будни до 08:30 утра и по воскресеньям с 07:30 до 09:30.',
          faq2q: 'Нужно ли разрешение на съемку в центре Берлина?',
          faq2a: 'Съемка с рук с общественных дорожек разрешена по § 59 UrhG, но полеты дронов здесь запрещены.',
        },
        uk: {
          excerpt: 'Як низьке вечірнє світло підкреслює бетонну геометрію Шпреебогена та коли колонади Музейного острова вільні від натовпу.',
          heroAlt: 'Сучасна бетонна та скляна архітектура Берлін Мітте у золоту годину',
          intro: 'Між Головним вокзалом, Шпреебогеном і Музейним островом зосереджені чіткі архітектурні осі, які найкраще працюють під час низького сонця.',
          s1h: 'Робота зі світлом уздовж Шпрее',
          s1p: [
            'Післяобіднє світло прорізає простір уздовж річки, створюючи контраст між бетонними сходами та склом.',
            'Вранці східні колонади Музейного острова дають м’яке бокове світло без натовпу.',
          ],
          s1b: [
            '35 мм для поєднання архітектури та ліній простору',
            'Поляризаційний фільтр для контролю відблисків на воді',
            'ISO 100–400 до настання синьої години',
          ],
          s2h: 'Спокійні локації для міських портретів',
          s2p: [
            'Нижня набережна забезпечує чисту геометрію бетону та м’яке відбите світло.',
          ],
          faq1q: 'Коли у Шпреебогені найменше перехожих?',
          faq1a: 'У будні до 08:30 ранку та в неділю з 07:30 до 09:30.',
          faq2q: 'Чи потрібен дозвіл для вуличної зйомки в Берлін Мітте?',
          faq2a: 'Зйомка з рук із громадських вулиць дозволена (§ 59 UrhG), проте дрони в урядовому кварталі заборонені.',
        },
        ar: {
          excerpt: 'كيف يرسم ضوء ما بعد الظهيرة تفاصيل الخرسانة على نهر شبريه وأفضل أوقات الهدوء في جزيرة المتاحف.',
          heroAlt: 'عمارة حديثة من الخرسانة والزجاج في برلين ميتيه خلال الساعة الذهبية',
          intro: 'يمتد محور برلين ميتيه بين المحطة المركزية ومنطقة شبريهبوغن وجزيرة المتاحف موفراً خطوطاً هندسية واضحة تحت إضاءة الصباح والغروب.',
          s1h: 'تتبع الضوء على محور نهر شبريه',
          s1p: [
            'يتسلل ضوء الغروب بموازاة النهر ليخلق تبايناً بين الدرج الخرساني والواجهات الزجاجية.',
            'في الصباح الباكر تمنح أعمدة جزيرة المتاحف إضاءة جانبية ناعمة بعيداً عن الزحام.',
          ],
          s1b: [
            'عدسة 35 مم لإبراز التكوين المعماري والخطوط',
            'فلتر استقطاب اختياري لضبط انعكاسات النهر',
            'حساسية ISO 100–400 حتى بدء الساعة الزرقاء',
          ],
          s2h: 'نقاط هادئة لبورتريه المدينة',
          s2p: [
            'يوفر الممشى السفلي بجانب النهر خلفية نظيفة وإضاءة مرتدة متوازنة للبورتريه.',
          ],
          faq1q: 'متى يكون الموقع أقل ازدحاماً؟',
          faq1a: 'في أيام الأسبوع قبل الساعة 08:30 صباحاً وأيام الأحد بين 07:30 و09:30.',
          faq2q: 'هل يتطلب التصوير في الحي الحكومي تصريحاً؟',
          faq2a: 'التصوير باليد من المسارات العامة مسموح بموجب § 59 UrhG، بينما يُمنع استخدام الطائرات المسيرة تماماً.',
        },
      }
    ),
  },
  {
    topicId: 'hamburg-hafencity-speicherstadt',
    category: 'licht-routen',
    image: '/images/hamburg-hafencity-brick.webp',
    cityTag: 'Hamburg',
    locales: makeRouteArticle(
      {
        de: 'hamburg-hafencity-speicherstadt-backstein-licht',
        en: 'hamburg-hafencity-speicherstadt-brick-light',
        tr: 'hamburg-hafencity-speicherstadt-isik-rotasi',
        ru: 'gamburg-hafencity-speicherstadt-svetovoy-marshrut',
        uk: 'gamburg-hafencity-speicherstadt-svitlovyy-marshrut',
        ar: 'hamburg-hafencity-speicherstadt-idhaa',
      },
      {
        de: 'Hamburg HafenCity & Speicherstadt: Backstein trifft Glas',
        en: 'Hamburg HafenCity & Speicherstadt: Brick Meets Glass',
        tr: 'Hamburg HafenCity & Speicherstadt: Tuğla ve Cam Uyumu',
        ru: 'Гамбург Хафенсити и Шпайхерштадт: кирпич и стекло',
        uk: 'Гамбург Гафенсіті та Шпайхерштадт: цегла й скло',
        ar: 'هامبورغ هافن سيتي وشبايخرشتات: الطوب الأحمر والزجاج',
      },
      {
        de: 'Hamburg HafenCity & Speicherstadt Fotografie-Route',
        en: 'Hamburg HafenCity & Speicherstadt Light Guide',
        tr: 'Hamburg HafenCity ve Speicherstadt Işık Rehberi',
        ru: 'Гамбург Хафенсити и Шпайхерштадт: фотомаршрут',
        uk: 'Гамбург Гафенсіті та Шпайхерштадт: фотомаршрут',
        ar: 'هامبورغ هافن سيتي وشبايخرشتات: دليل الإضاءة',
      },
      {
        de: 'Die besten Brücken, Fleet-Spiegelungen und Lichtfenster in der Hamburger Speicherstadt und HafenCity – inklusive Brennweiten und Zeiten.',
        en: 'Best canal bridges, brick textures, and blue-hour reflections across Hamburg Speicherstadt and HafenCity with lens recommendations.',
        tr: 'Hamburg Speicherstadt kanalları ve HafenCity cam mimarisi için en iyi köprü açıları, mavi saat yansımaları ve lens rehberi.',
        ru: 'Лучшие мосты, отражения в каналах и световые окна в Шпайхерштадте и Хафенсити Гамбурга с рекомендациями по объективам.',
        uk: 'Найкращі мости, відображення у каналах та світлові вікна у Шпайхерштадті й Гафенсіті Гамбурга з порадами щодо оптики.',
        ar: 'أفضل الجسور وانعكاسات القنوات وأوقات الساعة الزرقاء في هافن سيتي وشبايخرشتات بهامبورغ مع توصيات العدسات.',
      },
      [
        { sector: 'Poggenmühlen-Brücke (Wasserschloss)', window: 'Blaue Stunde +25 Min', focalLength: '24mm / 35mm', transit: 'U Meßberg' },
        { sector: 'Magellan-Terrassen & Elbphilharmonie', window: '17:00 – 18:15', focalLength: '35mm / 50mm', transit: 'U Baumwall' },
        { sector: 'Marco-Polo-Terrassen (Modern Glass)', window: '08:00 – 09:30', focalLength: '50mm / 85mm', transit: 'U Überseequartier' },
      ],
      [
        { label: 'Hamburg.de — HafenCity & UNESCO-Welterbe Speicherstadt', url: 'https://www.hamburg.de/' },
        { label: 'DWD Küstenwetter & Lichtverhältnisse Norddeutschland', url: 'https://www.dwd.de/' },
      ],
      {
        de: {
          excerpt: 'Warum tiefes Küstenlicht roten Klinker und Elbphilharmonie-Glas zu einem der stärksten Kontraste Europas verbindet.',
          heroAlt: 'Hamburger Speicherstadt Backsteinfassaden und HafenCity Kanäle in der blauen Stunde',
          intro: 'Kaum ein deutsches Stadtquartier bietet auf wenigen hundert Metern einen so starken Materialwechsel wie der Übergang von historischer Speicherstadt zur gläsernen HafenCity.',
          s1h: 'Materialkontrast optimal belichten',
          s1p: [
            'Roter Backstein schluckt viel Licht, während die geschwungenen Glaspaneele der Elbphilharmonie Himmelsfarben stark reflektieren. Belichten Sie konsequent auf die Lichter.',
            'Zur Blauen Stunde balanciert die warme Fassadenbeleuchtung der Fleete exakt gegen das kühle Tiefblau des Himmels.',
          ],
          s1b: [
            'Belichtungskorrektur -0,7 EV bei direkter Sonneneinstrahlung auf Glas',
            'Stativ nur auf öffentlichen Brücken ohne Behinderung des Radwegs',
            '50 mm für klare Porträts vor rotem Klinker',
          ],
          s2h: 'Wettervorteil bei norddeutschem Nieselregen',
          s2p: [
            'Nasses Kopfsteinpflaster rund um den Sandtorkai verstärkt Spiegelungen und macht bedeckte Tage besonders ergiebig für stimmungsvolle Stadtbilder.',
          ],
          faq1q: 'Wann leuchtet das Wasserschloss in der Speicherstadt?',
          faq1a: 'Die warme Architekturbeleuchtung schaltet kurz nach Sonnenuntergang ein – die Balance mit dem Restlicht des Himmels dauert etwa 25 Minuten.',
          faq2q: 'Welche U-Bahn-Station eignet sich als Startpunkt?',
          faq2a: 'Starten Sie an der U-Bahn Meßberg für die Speicherstadt und laufen Sie westwärts Richtung Baumwall und Elbphilharmonie.',
        },
        en: {
          excerpt: 'Why northern coastal light pairs red warehouse brick with Elbphilharmonie glass into one of Europe’s richest urban contrasts.',
          heroAlt: 'Hamburg Speicherstadt brick facades and HafenCity canal reflections at blue hour',
          intro: 'Few districts combine texture shifts as sharply as the 800-meter walk from Hamburg’s historic brick warehouses into modern HafenCity.',
          s1h: 'Exposing for Brick and Glass Together',
          s1p: [
            'Red brick absorbs light while curved glass panels reflect bright sky tones. Expose slightly under to protect highlights.',
            'During blue hour, warm canal floodlights balance naturally against deep indigo sky tones.',
          ],
          s1b: [
            'Use -0.7 EV exposure compensation facing bright glass',
            'Keep bridge walkways clear when setting up a compact tripod',
            '50mm prime excels for portraits framed against warm red brick',
          ],
          s2h: 'Making Rainy Days Work at Sandtorkai',
          s2p: [
            'Damp cobblestones reflect canal lights cleanly, turning overcast Hamburg evenings into ideal urban editorial sessions.',
          ],
          faq1q: 'When are the Speicherstadt brick facades illuminated?',
          faq1a: 'Warm architectural lighting activates shortly after sunset, offering roughly 25 minutes of balanced blue hour color.',
          faq2q: 'Which metro stop is best to start this route?',
          faq2a: 'Begin at U Meßberg and walk west through the canals toward U Baumwall and the Elbphilharmonie plaza.',
        },
        tr: {
          excerpt: 'Kuzey ışığının kırmızı tuğla depoları ve Elbphilharmonie cam cephesiyle nasıl kusursuz bir kentsel kontrast oluşturduğu.',
          heroAlt: 'Mavi saatte Hamburg Speicherstadt tuğla binaları ve kanal yansımaları',
          intro: 'Tarihi Speicherstadt tuğla dokusundan modern cam cepheli HafenCity’ye uzanan 800 metrelik hat, kısa sürede iki farklı şehir estetiği sunar.',
          s1h: 'Tuğla ve Cam Kontrastında Pozlama',
          s1p: [
            'Kırmızı tuğla ışığı emerken Elbphilharmonie camları gökyüzünü yansıtır; parlak alanları korumak için -0,7 EV telafi kullanın.',
            'Mavi saatte kanallardaki sıcak cephe aydınlatması koyu gökyüzüyle dengelenir.',
          ],
          s1b: [
            'Cam cephelere karşı -0,7 EV pozlama telafisi',
            'Köprü yaya/bisiklet yolunu kapatmadan çekim',
            'Kırmızı tuğla önünde portre için 50mm lens',
          ],
          s2h: 'Yağmurlu Havalarda Sandtorkai Avantajı',
          s2p: [
            'Islak Arnavut kaldırımları kanal ışıklarını yansıtarak kapalı günlerde bile derinlikli kareler üretir.',
          ],
          faq1q: 'Speicherstadt cephe ışıkları ne zaman yanar?',
          faq1a: 'Gün batımından hemen sonra yanar ve gökyüzü koyulaşana kadar yaklaşık 25 dakikalık dengeli bir mavi saat penceresi sunar.',
          faq2q: 'Rotaya hangi metro durağından başlanmalı?',
          faq2a: 'U Meßberg durağından başlayıp kanallar boyunca batıya, U Baumwall yönüne yürüyebilirsiniz.',
        },
        ru: {
          excerpt: 'Как северный свет объединяет красный кирпич и стекло Эльбской филармонии в выразительный городской контраст.',
          heroAlt: 'Красный кирпич Шпайхерштадта и отражения каналов в Гамбурге в синий час',
          intro: 'Прогулка длиной 800 метров от исторических складов Шпайхерштадта к современной Хафенсити открывает резкую смену фактур и света.',
          s1h: 'Баланс экспозиции для кирпича и стекла',
          s1p: [
            'Красный клинкер поглощает свет, а изогнутое стекло филармонии отражает яркое небо. Используйте поправку -0,7 EV для защиты светов.',
            'В синий час теплая подсветка каналов гармонично сочетается с глубоким синим небом.',
          ],
          s1b: [
            'Поправка экспозиции -0,7 EV при съемке стекла',
            'Не перекрывайте велодорожки на мостах',
            '50 мм для портретов на фоне кирпичной кладки',
          ],
          s2h: 'Преимущество пасмурной погоды',
          s2p: [
            'Влажная брусчатка на Sandtorkai усиливает отражения фонарей даже в пасмурный вечер.',
          ],
          faq1q: 'Когда включается подсветка зданий у каналов?',
          faq1a: 'Сразу после заката, создавая 25-минутное окно идеального цветового баланса.',
          faq2q: 'С какой станции метро лучше начать?',
          faq2a: 'Начните от U Meßberg и двигайтесь на запад к U Baumwall.',
        },
        uk: {
          excerpt: 'Як північне світло поєднує червону цеглу складів зі склом Ельбської філармонії в один із найвиразніших міських контрастів.',
          heroAlt: 'Цегляні фасади Шпайхерштадту та відображення у каналах Гамбурга в синю годину',
          intro: 'Короткий маршрут від історичного Шпайхерштадту до сучасної Гафенсіті поєднує дві протилежні міські фактури.',
          s1h: 'Точна експозиція для цегли та скла',
          s1p: [
            'Червона цегла поглинає світло, а скляний фасад філармонії активно відбиває небо. Застосовуйте корекцію -0,7 EV.',
            'Під час синьої години тепла підсвітка каналів врівноважується глибоким небом.',
          ],
          s1b: [
            'Корекція експозиції -0,7 EV біля скляних фасадів',
            'Вільний прохід на мостах для пішоходів',
            '50 мм для портретів на тлі теплої цегли',
          ],
          s2h: 'Дощова погода як плюс',
          s2p: [
            'Волога бруківка на Sandtorkai підсилює відображення вогнів каналів.',
          ],
          faq1q: 'Коли вмикається підсвітка фасадів у Шпайхерштадті?',
          faq1a: 'Невдовзі після заходу сонця, забезпечуючи близько 25 хвилин збалансованої синьої години.',
          faq2q: 'З якої станції метро почати маршрут?',
          faq2a: 'Зручно стартувати зі станції U Meßberg у напрямку U Baumwall.',
        },
        ar: {
          excerpt: 'كيف يجمع ضوء الشمال بين الطوب الأحمر التاريخي وزجاج إلبهارموني في تباين معماري فريد.',
          heroAlt: 'واجهات الطوب الأحمر في شبايخرشتات وانعكاسات القنوات في هامبورغ',
          intro: 'يمتد المسار لمسافة 800 متر بين مستودعات الطوب التاريخية والعمارة الزجاجية الحديثة في هافن سيتي.',
          s1h: 'ضبط التعريض بين الطوب والزجاج',
          s1p: [
            'يمتص الطوب الأحمر الضوء بينما تعكس الألواح الزجاجية السماء، لذا يوصى بتخفيض التعريض -0.7 EV لحماية الإبرازات.',
            'في الساعة الزرقاء تتوازن الإضاءة الدافئة للقنوات مع زرقة السماء.',
          ],
          s1b: [
            'تعويض التعريض -0.7 EV أمام الواجهات الزجاجية',
            'ترك الممرات مفتوحة على الجسور أثناء التصوير',
            'عدسة 50 مم مثالية للبورتريه أمام الطوب الأحمر',
          ],
          s2h: 'الاستفادة من الأجواء الممطرة',
          s2p: [
            'تضاعف الأحجار الرطبة انعكاسات أضواء القنوات في الأيام الغائمة.',
          ],
          faq1q: 'متى تضاء واجهات القنوات في شبايخرشتات؟',
          faq1a: 'تبدأ الإضاءة بعد الغروب مباشرة وتستمر نافذة التوازن المثالية نحو 25 دقيقة.',
          faq2q: 'ما هي أفضل محطة مترو لبداية المسار؟',
          faq2a: 'ابدأ من محطة U Meßberg واتجه غرباً نحو U Baumwall.',
        },
      }
    ),
  },
  {
    topicId: 'frankfurt-mainhattan-skyline-axis',
    category: 'licht-routen',
    image: '/images/frankfurt-mainhattan-evening.webp',
    cityTag: 'Frankfurt',
    locales: makeRouteArticle(
      {
        de: 'frankfurt-mainhattan-osthafen-licht-achse',
        en: 'frankfurt-mainhattan-osthafen-light-axis',
        tr: 'frankfurt-mainhattan-osthafen-isik-aksi',
        ru: 'frankfurt-mainhattan-osthafen-svetovaya-os',
        uk: 'frankfurt-mainhattan-osthafen-svitlova-vis',
        ar: 'frankfurt-mainhattan-osthafen-idhaa',
      },
      {
        de: 'Frankfurt Mainhattan & Osthafen: Vertikale Licht-Achsen',
        en: 'Frankfurt Mainhattan & Osthafen: Vertical Light Axes',
        tr: 'Frankfurt Mainhattan & Osthafen: Dikey Işık Aksları',
        ru: 'Франкфурт Майнхэттен и Остхафен: вертикальный свет',
        uk: 'Франкфурт Майнхеттен і Остгафен: вертикальне світло',
        ar: 'فرانكفورت ماينهاتن وأوستهافن: محاور الإضاءة العمودية',
      },
      {
        de: 'Frankfurt Mainhattan Licht-Route: Hochhäuser & Main',
        en: 'Frankfurt Mainhattan Light Route: Skyline & River',
        tr: 'Frankfurt Mainhattan Işık Rotası: Gökdelenler & Main',
        ru: 'Франкфурт Майнхэттен: световой маршрут и небоскребы',
        uk: 'Франкфурт Майнхеттен: світловий маршрут і хмарочоси',
        ar: 'فرانكفورت ماينهاتن: مسار الإضاءة والأبراج الزجاجية',
      },
      {
        de: 'Urbane Hochhaus-Schluchten im Frankfurter Bankenviertel, EZB-Osthafen und Mainbrücken – mit präzisen Zeiten für Goldene und Blaue Stunde.',
        en: 'Skyscraper canyons in Frankfurt’s financial district, ECB Osthafen, and Main bridges with precise solar windows and lens setups.',
        tr: 'Frankfurt Finans Merkezi gökdelen kanyonları, EZB Osthafen ve Main köprüleri için kesin gün batımı, mavi saat ve lens ayarları.',
        ru: 'Небоскребы финансового квартала Франкфурта, ЕЦБ Остхафен и мосты через Майн: точные часы света и подбор фокусных расстояний.',
        uk: 'Хмарочоси фінансового кварталу Франкфурта, ЄЦБ Остгафен і мости через Майн: точні години світла та вибір об’єктивів.',
        ar: 'أخاديد ناطحات السحاب في حي المال بفرانكفورت وجسور نهر الماين مع مواعيد الإضاءة والعدسات المناسبة.',
      },
      [
        { sector: 'Neue Mainzer Straße (Tower Canyon)', window: '13:30 – 15:00 (Spotlicht)', focalLength: '35mm / 50mm', transit: 'U Willy-Brandt-Platz' },
        { sector: 'Deutschherrnbrücke & EZB-Blick', window: 'Sonnenuntergang ±20 Min', focalLength: '24mm / 70mm', transit: 'S Ostendstraße' },
        { sector: 'Holbeinsteg & Museumsufer', window: 'Blaue Stunde', focalLength: '50mm / 85mm', transit: 'U Schweizer Platz' },
      ],
      [
        { label: 'Frankfurt.de — Stadtportrait & Architektur', url: 'https://www.frankfurt.de/' },
        { label: 'Deutscher Wetterdienst (DWD) — Region Rhein-Main', url: 'https://www.dwd.de/' },
      ],
      {
        de: {
          excerpt: 'Wann schmale Lichtkorridore zwischen den Frankfurter Türmen entstehen und welche Mainbrücken klare Perspektiven liefern.',
          heroAlt: 'Frankfurter Bankenviertel und Hochhausfassaden bei warmem Abendlicht',
          intro: 'Das Frankfurter Bankenviertel funktioniert tagsüber wie ein natürlicher Lichtformer: Hochhäuser reflektieren direktes Sonnenlicht gezielt in enge Straßenschluchten.',
          s1h: 'Lichtreflexion in Hochhaus-Schluchten',
          s1p: [
            'In der Neuen Mainzer Straße entstehen zwischen 13:30 und 15:00 Uhr schmale Lichtbänder auf dunklem Asphalt – perfekt für kontrastreiche Street-Fotografie.',
            'Abends verschiebt sich der Fokus an den Main: Von der Deutschherrnbrücke aus fängt man die gesamte Skyline samt Spiegelung ein.',
          ],
          s1b: [
            'Spot-Belichtungsmessung auf helle Lichtinseln für tiefe Schatten',
            '85 mm für komprimierte Hochhaus-Ebenen vom Südufer',
            'Ruhige Linienführung am Holbeinsteg für urbane Porträts',
          ],
          s2h: 'Vom Street-Fokus zum Abendporträt',
          s2p: [
            'Am Museumsufer lässt sich die markante Skyline als weicher Hintergrund für klassische Business- und City-Porträts einsetzen.',
          ],
          faq1q: 'Welche Brücke zeigt die Frankfurter Skyline am vollständigsten?',
          faq1a: 'Die Deutschherrnbrücke im Osten bietet die breiteste unverbaute Sichtachse über den Main auf alle Türme gleichzeitig.',
          faq2q: 'Wann leuchten die meisten Bürofenster in der Skyline?',
          faq2a: 'Von Oktober bis März überschneiden sich Feierabendbeleuchtung und Blaue Stunde am besten zwischen 17:00 und 18:30 Uhr.',
        },
        en: {
          excerpt: 'When narrow sunlight beams hit Frankfurt’s tower canyons and which Main river bridges deliver unobstructed skyline symmetry.',
          heroAlt: 'Frankfurt financial district skyscrapers and glass reflections in evening light',
          intro: 'Frankfurt’s tower cluster acts as a giant natural reflector, bouncing sharp beams of sunlight down into dark asphalt streets around midday.',
          s1h: 'Working Tower Canyon Reflections',
          s1p: [
            'Along Neue Mainzer Straße, narrow light pockets form between 13:30 and 15:00, creating graphic high-contrast street frames.',
            'By sunset, move east to Deutschherrnbrücke to capture the full skyline and river reflection together.',
          ],
          s1b: [
            'Spot-meter bright light corridors for deep editorial shadows',
            '85mm compresses overlapping glass towers from the south bank',
            'Holbeinsteg bridge offers clean steel cables for portrait framing',
          ],
          s2h: 'Evening Portraits Along Museumsufer',
          s2p: [
            'The southern river promenade turns the glowing skyline into a calm, balanced backdrop for modern city portraits.',
          ],
          faq1q: 'Which bridge offers the widest view of the Frankfurt skyline?',
          faq1a: 'Deutschherrnbrücke in the east captures the entire skyline cluster and the ECB tower in one clean sweep.',
          faq2q: 'When are office tower windows brightest during blue hour?',
          faq2a: 'Between October and March, office lights overlap directly with dusk between 17:00 and 18:30.',
        },
        tr: {
          excerpt: 'Frankfurt gökdelen kanyonlarında gün ortası ışık koridorları ve Main köprülerinden en dengeli siluet açıları.',
          heroAlt: 'Akşam ışığında Frankfurt finans merkezi gökdelenleri ve cam yansımaları',
          intro: 'Frankfurt finans merkezi yüksek cam kuleleriyle sokak aralarına dar ama çok keskin yansıma ışıkları düşürür.',
          s1h: 'Gökdelen Kanyonlarında Işık Kullanımı',
          s1p: [
            'Neue Mainzer Straße boyunca 13:30–15:00 arasında koyu asfalt üzerine düşen dar güneş bantları yüksek kontrastlı sokak kareleri verir.',
            'Gün batımında ise Deutschherrnbrücke köprüsü tüm silueti su yansımasıyla birlikte kadraja sığdırır.',
          ],
          s1b: [
            'Parlak ışık adalarına nokta ölçüm (Spot Metering)',
            'Güney yakadan kuleleri sıkıştırmak için 85mm tele odak',
            'Holbeinsteg yaya köprüsünde temiz perspektif portreleri',
          ],
          s2h: 'Museumsufer Akşam Portreleri',
          s2p: [
            'Nehrin güney yakasındaki yürüyüş hattı, ışıklı silueti arka planda yumuşatarak modern şehir portrelerine dönüştürür.',
          ],
          faq1q: 'Frankfurt siluetini en geniş hangi köprü gösterir?',
          faq1a: 'Doğudaki Deutschherrnbrücke tüm gökdelen kümesini kesintisiz tek karede sunar.',
          faq2q: 'Kule ışıkları mavi saatle ne zaman çakışır?',
          faq2a: 'Ekim–Mart döneminde 17:00–18:30 arası ofis ışıkları ile mavi saat aynı anda yakalanır.',
        },
        ru: {
          excerpt: 'Когда в каньонах небоскребов Франкфурта появляются узкие лучи света и с каких мостов лучше снимать панораму.',
          heroAlt: 'Небоскребы Франкфурта на Майне в мягком вечернем освещении',
          intro: 'Деловой квартал Франкфурта работает как гигантский отражатель, направляя лучи солнца в узкие уличные коридоры.',
          s1h: 'Отражения в каньонах небоскребов',
          s1p: [
            'На Neue Mainzer Straße с 13:30 до 15:00 появляются четкие световые пятна на темном асфальте.',
            'К закату переместитесь на мост Deutschherrnbrücke для панорамного вида с отражением в Майне.',
          ],
          s1b: [
            'Точечный замер экспозиции по светлым участкам',
            '85 мм для сжатия перспективы башен с южного берега',
            'Пешеходный мост Holbeinsteg для геометричных портретов',
          ],
          s2h: 'Вечерние портреты на набережной',
          s2p: [
            'Южная набережная превращает огни делового центра в спокойное городское боке.',
          ],
          faq1q: 'С какого моста открывается самый полный вид на Франкфурт?',
          faq1a: 'Мост Deutschherrnbrücke на востоке показывает всю линию небоскребов целиком.',
          faq2q: 'Когда окна башен светятся в синий час?',
          faq2a: 'С октября по март оптимальное совпадение наступает с 17:00 до 18:30.',
        },
        uk: {
          excerpt: 'Коли у каньйонах хмарочосів Франкфурта утворюються вузькі світлові коридори та з яких мостів відкривається найкраща панорама.',
          heroAlt: 'Хмарочоси фінансового центру Франкфурта у вечірньому світлі',
          intro: 'Фінансовий квартал Франкфурта відбиває сонячні промені у вузькі вулиці, створюючи графічний контраст тіней і світла.',
          s1h: 'Робота зі світлом серед хмарочосів',
          s1p: [
            'На Neue Mainzer Straße між 13:30 та 15:00 з’являються вузькі смуги світла на асфальті.',
            'Перед заходом сонця варто перейти на міст Deutschherrnbrücke для зйомки повної панорами над Майном.',
          ],
          s1b: [
            'Точковий замір експозиції за світлими зонами',
            '85 мм для компресії планів із південного берега',
            'Пішохідний міст Holbeinsteg для портретних ліній',
          ],
          s2h: 'Вечірні портрети на Museumsufer',
          s2p: [
            'Набережна перетворює вечірні вогні ділового центру на м’який фон для сучасних портретів.',
          ],
          faq1q: 'З якого мосту найкраще видно всю панораму Франкфурта?',
          faq1a: 'Із мосту Deutschherrnbrücke відкривається найширший панорамний ракурс.',
          faq2q: 'Коли офісні вежі найяскравіші в синю годину?',
          faq2a: 'Із жовтня по березень між 17:00 та 18:30.',
        },
        ar: {
          excerpt: 'متى تتكون الممرات الضوئية الضيقة بين أبراج فرانكفورت وما هي الجسور التي تمنح أوسع إطلالة على الأفق.',
          heroAlt: 'ناطحات السحاب في حي المال بفرانكفورت عند الغروب',
          intro: 'تعمل الأبراج الزجاجية في فرانكفورت كعاكسات ضخمة توجه حزم الضوء نحو الشوارع الضيقة.',
          s1h: 'التصوير بين أخاديد الأبراج',
          s1p: [
            'في شارع Neue Mainzer Straße تتشكل بقع ضوئية حادة بين 13:30 و15:00 مثالية لتصوير الشارع.',
            'عند الغروب يمنح جسر Deutschherrnbrücke إطلالة كاملة على الأفق وانعكاسه في النهر.',
          ],
          s1b: [
            'القياس الموضعي للضوء للحفاظ على عمق الظلال',
            'عدسة 85 مم لضغط طبقات الأبراج من الضفة الجنوبية',
            'جسر Holbeinsteg لتكوينات بورتريه حديثة',
          ],
          s2h: 'بورتريه المساء على ضفة المتاحف',
          s2p: [
            'تحول الضفة الجنوبية أضواء الأبراج إلى خلفية ناعمة ومتوازنة لبورتريه المدينة.',
          ],
          faq1q: 'أي جسر يعرض أفق فرانكفورت بالكامل؟',
          faq1a: 'يوفر جسر Deutschherrnbrücke شرقاً أوسع زاوية غير محجوبة للأبراج.',
          faq2q: 'متى تتزامن أضواء المكاتب مع الساعة الزرقاء؟',
          faq2a: 'من أكتوبر إلى مارس بين الساعة 17:00 و18:30 مساءً.',
        },
      }
    ),
  },
];
