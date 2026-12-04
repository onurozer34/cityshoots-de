import type { ArticleTopic, LocalizedArticle } from './types';

function makeToolsArticle(
  slugs: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
  titles: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
  seoTitles: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
  descs: Record<'de' | 'en' | 'tr' | 'ru' | 'uk' | 'ar', string>,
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
      publishedDate: '2026-12-01',
      heroAlt: e.heroAlt,
      intro: e.intro,
      sections: [
        { heading: e.s1h, paragraphs: e.s1p, bullets: e.s1b },
        { heading: e.s2h, paragraphs: e.s2p },
      ],
      faqs: [
        { q: e.faq1q, a: e.faq1a },
        { q: e.faq2q, a: e.faq2a },
      ],
      sources,
    };
  }
  return out;
}

export const ARTICLES_URBAN_TOOLS: ArticleTopic[] = [
  {
    topicId: 'panoramafreiheit-fotorecht-deutschland',
    category: 'urban-tools-recht',
    image: '/images/panoramafreiheit-city-law.webp',
    cityTag: 'Fotorecht DE',
    locales: makeToolsArticle(
      {
        de: 'panoramafreiheit-59-urhg-recht-am-eigenen-bild-stadt',
        en: 'panoramafreiheit-german-street-photography-law-guide',
        tr: 'almanya-panoramafreiheit-sokak-fotografciligi-hukuku',
        ru: 'panoramafreiheit-zakony-ulichnoy-semki-germaniya',
        uk: 'panoramafreiheit-zakony-miskoyi-zyomky-nimechchyna',
        ar: 'qanun-al-taswir-fi-almania-panoramafreiheit',
      },
      {
        de: 'Panoramafreiheit (§ 59 UrhG) & § 22 KUG: Rechtssicher in der Stadt',
        en: 'Panoramafreiheit (§ 59 UrhG) & § 22 KUG: City Photography Law',
        tr: 'Almanya Şehir Çekim Hukuku: Panoramafreiheit (§ 59 UrhG) ve § 22 KUG',
        ru: 'Panoramafreiheit (§ 59 UrhG) и § 22 KUG: законная съемка в городе',
        uk: 'Panoramafreiheit (§ 59 UrhG) та § 22 KUG: законна зйомка у місті',
        ar: 'حرية البانوراما (§ 59 UrhG) وقانون الصورة الشخصية (§ 22 KUG)',
      },
      {
        de: 'Panoramafreiheit § 59 UrhG & § 22 KUG Leitfaden',
        en: 'German City Photo Law: § 59 UrhG & § 22 KUG Guide',
        tr: 'Almanya Fotoğraf Hukuku: Panoramafreiheit Rehberi',
        ru: 'Фотоправо в Германии: § 59 UrhG и § 22 KUG',
        uk: 'Фотоправо у Німеччині: § 59 UrhG та § 22 KUG',
        ar: 'قانون التصوير في ألمانيا: § 59 UrhG و§ 22 KUG',
      },
      {
        de: 'Was auf deutschen Straßen, Brücken, Bahnhöfen und vor moderner Architektur ohne Genehmigung fotografiert werden darf.',
        en: 'Clear guide to photographing buildings, bridges, transit hubs, and street scenes legally in Germany under § 59 UrhG and § 22 KUG.',
        tr: 'Almanya’da sokaklar, köprüler, metro istasyonları ve modern binaların önünde izinsiz çekim sınırlarını açıklayan pratik hukuk rehberi.',
        ru: 'Что разрешено снимать на улицах, мостах, вокзалах и у современной архитектуры в Германии без согласования по § 59 UrhG и § 22 KUG.',
        uk: 'Що дозволено знімати на вулицях, мостах, вокзалах і біля сучасної архітектури в Німеччині за § 59 UrhG та § 22 KUG.',
        ar: 'دليل واضح لما يُسمح بتصويره في شوارع ألمانيا وجسورها ومحطاتها دون تصريح وفق § 59 UrhG و§ 22 KUG.',
      },
      [
        { label: 'Gesetze im Internet — Urheberrechtsgesetz § 59 (Panoramafreiheit)', url: 'https://www.gesetze-im-internet.de/urhg/__59.html' },
        { label: 'Gesetze im Internet — KunstUrhG § 22 (Recht am eigenen Bild)', url: 'https://www.gesetze-im-internet.de/kunsturhg/__22.html' },
      ],
      {
        de: {
          excerpt: 'Öffentlicher Weg vs. Hausrecht: Die klaren Regeln für moderne Gebäude, Drohnen, Bahnhöfe und erkennbare Passanten.',
          heroAlt: 'Öffentlicher Stadtplatz mit moderner Glasarchitektur in Deutschland',
          intro: 'Wer in deutschen Großstädten Architektur und Street-Porträts fotografiert, sollte die drei wichtigsten rechtlichen Grenzen genau kennen: Urheberrecht, Hausrecht und Persönlichkeitsrecht.',
          s1h: 'Wann greift die Panoramafreiheit (§ 59 UrhG)?',
          s1p: [
            'Bleibende Bauwerke und Kunstwerke im öffentlichen Raum dürfen von allgemein zugänglichen Wegen und Plätzen aus fotografiert werden – allerdings ohne Hilfsmittel wie Leitern, Hochstative oder Drohnen.',
            'Innenhöfe, Einkaufszentren und U-Bahn-Stationen unterliegen hingegen meist dem privaten Hausrecht.',
          ],
          s1b: [
            'Standort muss öffentlich ohne Eintritt oder Absperrung begehbar sein',
            'Keine Leiter, kein 3-Meter-Stativ und keine Drohne für Panoramafreiheit',
            'Erkennbare Einzelpersonen benötigen Zustimmung nach § 22 KUG',
          ],
          s2h: 'Bahnhöfe, U-Bahnen & private Passagen',
          s2p: [
            'Private Aufnahmen ohne Stativ sind bei vielen Verkehrsbetrieben geduldet, professionelle oder kommerzielle Produktionen benötigen jedoch vorab eine Dreh- und Fotogenehmigung.',
          ],
          faq1q: 'Gilt Panoramafreiheit auch für Drohnenbilder?',
          faq1a: 'Nein. Nach der Rechtsprechung des Bundesgerichtshofs verlassen Luftaufnahmen die Perspektive öffentlicher Straßen und fallen nicht unter § 59 UrhG.',
          faq2q: 'Wann gelten Passanten rechtlich nur als Beiwerk?',
          faq2a: 'Wenn eine Person zufällig durchs Bild geht, austauschbar bleibt und eindeutig das Bauwerk oder der Platz das Hauptmotiv bildet (§ 23 KUG).',
        },
        en: {
          excerpt: 'Public street vs. private property rules: clear boundaries for modern facades, drones, metro stations, and recognizable pedestrians.',
          heroAlt: 'Public European city square featuring modern glass and steel architecture',
          intro: 'Urban photographers in Germany operate at the intersection of three practical rules: Panoramafreiheit, private Hausrecht, and personal portrait rights.',
          s1h: 'How Panoramafreiheit (§ 59 UrhG) Works',
          s1p: [
            'Permanent buildings visible from public streets may be photographed freely without extra elevation aids like ladders or drones.',
            'Private courtyards, shopping malls, and subway stations are governed by private property rules (Hausrecht).',
          ],
          s1b: [
            'Camera position must be on a publicly accessible street or plaza',
            'No ladders, tall poles, or drones under Panoramafreiheit',
            'Identifiable solo subjects require consent under § 22 KUG',
          ],
          s2h: 'Train Stations & Commercial Shoots',
          s2p: [
            'Casual handheld snapshots are often tolerated, while tripods, lighting gear, and commercial shoots require advance operator clearance.',
          ],
          faq1q: 'Does Panoramafreiheit cover drone photos in Germany?',
          faq1a: 'No. German Federal Court rulings exclude aerial drone perspectives from § 59 UrhG.',
          faq2q: 'When are passersby legally incidental (§ 23 KUG)?',
          faq2a: 'When pedestrians are incidental, replaceable background elements and the architecture or plaza clearly dominates.',
        },
        tr: {
          excerpt: 'Kamusal yol ve özel mülk ayrımı: modern binalar, drone sınırları, metro istasyonları ve sokaktaki kişiler için net kurallar.',
          heroAlt: 'Modern cam ve çelik mimarili kamusal Alman şehir meydanı',
          intro: 'Almanya şehirlerinde fotoğraf çekerken üç temel hukuk sınırını bilmek sahada tüm tereddütleri ortadan kaldırır: Panoramafreiheit, Hausrecht (mekan hakkı) ve kişilik hakları.',
          s1h: 'Panoramafreiheit (§ 59 UrhG) Ne Zaman Geçerlidir?',
          s1p: [
            'Kamuya açık yol ve meydanlardan kalıcı binalar ek yükseklik aracı (merdiven, yüksek tripod veya drone) kullanmadan özgürce fotoğraflanabilir.',
            'Özel avlular, alışveriş merkezleri ve metro istasyonları ise mekan sahibinin Hausrecht iznine tabidir.',
          ],
          s1b: [
            'Çekim noktası herkese açık kamusal yol veya meydan olmalıdır',
            'Merdiven veya drone kullanımı Panoramafreiheit kapsamı dışındadır',
            'Tanınabilir bireysel portreler § 22 KUG gereği izin ister',
          ],
          s2h: 'İstasyonlar ve Ticari Çekimler',
          s2p: [
            'El kamerasıyla bireysel anı fotoğrafları genelde sorun yaratmazken, tripodlu veya ticari prodüksiyonlar işletmeciden önceden izin gerektirir.',
          ],
          faq1q: 'Panoramafreiheit drone çekimlerini kapsar mı?',
          faq1a: 'Hayır. Alman Federal Mahkemesi kararlarına göre hava/drone açıları § 59 UrhG kapsamında değildir.',
          faq2q: 'Yoldan geçenler ne zaman ikincil unsur (Beiwerk) sayılır?',
          faq2a: 'Kişi tamamen rastlantısal, değiştirilebilir küçük bir detay olarak kalıp ana konu bina veya meydan olduğunda (§ 23 KUG).',
        },
        ru: {
          excerpt: 'Улица против частной территории: четкие правила съемки современных зданий, метро, дронов и прохожих в Германии.',
          heroAlt: 'Открытая городская площадь с современной стеклянной архитектурой в Германии',
          intro: 'При съемке в городах Германии важно различать свободу панорамы (§ 59 UrhG), право собственности (Hausrecht) и право на изображение (§ 22 KUG).',
          s1h: 'Границы свободы панорамы (§ 59 UrhG)',
          s1p: [
            'Постоянные здания можно снимать с общественных улиц без лестниц, высоких штативов и дронов.',
            'Вокзалы, метро и торговые центры относятся к частной территории с собственными правилами.',
          ],
          s1b: [
            'Точка съемки — общедоступная улица или площадь',
            'Запрет на вспомогательные подъемы и дроны в рамках § 59 UrhG',
            'Портреты узнаваемых людей требуют согласия (§ 22 KUG)',
          ],
          s2h: 'Транспортные узлы и коммерция',
          s2p: [
            'Для съемки со штативом или коммерческих проектов на станциях требуется разрешение оператора.',
          ],
          faq1q: 'Распространяется ли § 59 UrhG на дроны?',
          faq1a: 'Нет, аэросъемка не подпадает под свободу панорамы в Германии.',
          faq2q: 'Когда прохожие считаются второстепенной деталью?',
          faq2a: 'Если главный объект — архитектура или площадь, а люди в кадре случайны (§ 23 KUG).',
        },
        uk: {
          excerpt: 'Громадська вулиця проти приватного простору: правила зйомки будівель, станцій метро, дронів і перехожих у Німеччині.',
          heroAlt: 'Громадська міська площа із сучасною скляною архітектурою в Німеччині',
          intro: 'Для впевненої міської зйомки в Німеччині варто знати три межі: свободу панорами (§ 59 UrhG), Hausrecht і право на зображення (§ 22 KUG).',
          s1h: 'Коли діє свобода панорами (§ 59 UrhG)',
          s1p: [
            'Будівлі на публічних вулицях можна фотографувати без драбин, високих штативів і дронів.',
            'Метро, вокзали та ТРЦ регулюються приватним правом власника.',
          ],
          s1b: [
            'Точка зйомки має бути загальнодоступною',
            'Без дронів і допоміжних підйомів',
            'Впізнавані портрети потребують згоди (§ 22 KUG)',
          ],
          s2h: 'Вокзали та комерційні зйомки',
          s2p: [
            'Для штатива або комерційної зйомки на станціях потрібен попередній дозвіл.',
          ],
          faq1q: 'Чи поширюється § 59 UrhG на дрони?',
          faq1a: 'Ні, судова практика ФРН виключає зйомку з дронів зі свободи панорами.',
          faq2q: 'Коли перехожі є лише тлом (Beiwerk)?',
          faq2a: 'Якщо головний об’єкт — архітектура або площа, а люди випадкові (§ 23 KUG).',
        },
        ar: {
          excerpt: 'الفرق بين الشارع العام والملكية الخاصة: قواعد واضحة لتصوير المباني ومحطات المترو والطائرات المسيرة والمارة.',
          heroAlt: 'ساحة مدينة عامة في ألمانيا تضم عمارة زجاجية حديثة',
          intro: 'التصوير في المدن الألمانية يعتمد على فهم ثلاث قواعد أساسية: حرية البانوراما، حق المكان الخاص، وحقوق الصورة الشخصية.',
          s1h: 'متى تنطبق حرية البانوراما (§ 59 UrhG)؟',
          s1p: [
            'يسمح بتصوير المباني الدائمة من الطرق العامة دون سلالم أو طائرات مسيرة.',
            'محطات المترو والمراكز التجارية تخضع لقواعد الملكية الخاصة (Hausrecht).',
          ],
          s1b: [
            'الوقوف في طريق أو ساحة عامة مفتوحة للجميع',
            'عدم استخدام سلالم أو طائرات مسيرة',
            'البورتريه الواضح للأفراد يتطلب موافقة (§ 22 KUG)',
          ],
          s2h: 'المحطات والتصوير التجاري',
          s2p: [
            'التصوير التجاري أو باستخدام حامل ثلاثي داخل المحطات يتطلب تصريحاً مسبقاً.',
          ],
          faq1q: 'هل تشمل حرية البانوراما تصوير الدرون؟',
          faq1a: 'لا، تستثني المحاكم الألمانية التصوير الجوي من § 59 UrhG.',
          faq2q: 'متى يُعد المارة عنصراً ثانوياً مسموحاً؟',
          faq2a: 'عندما يكون المبنى هو الموضوع الرئيسي والمارة مجرد وجود عابر (§ 23 KUG).',
        },
      }
    ),
  },
  {
    topicId: 'city-prime-lenses-35-50-85',
    category: 'urban-tools-recht',
    image: '/images/urban-prime-lenses.webp',
    cityTag: 'Gear Guide',
    locales: makeToolsArticle(
      {
        de: '35mm-50mm-85mm-festbrennweiten-stadtfotografie',
        en: '35mm-vs-50mm-vs-85mm-urban-photography-guide',
        tr: '35mm-50mm-85mm-sehir-fotografciligi-lens-rehberi',
        ru: '35mm-50mm-85mm-obektivy-dlya-gorodskoy-semki',
        uk: '35mm-50mm-85mm-obyektyvy-dlya-miskoyi-zyomky',
        ar: '35mm-50mm-85mm-adasat-al-taswir-al-hadari',
      },
      {
        de: '35 mm, 50 mm oder 85 mm: Welche Festbrennweite passt zur Stadt?',
        en: '35mm, 50mm or 85mm: Which Prime Lens Fits Urban Photography?',
        tr: '35mm, 50mm ve 85mm: Şehir Fotoğrafçılığı İçin Hangi Sabit Lens?',
        ru: '35 мм, 50 мм или 85 мм: какой фикс-объектив выбрать для города',
        uk: '35 мм, 50 мм чи 85 мм: який фікс-об’єктив обрати для міста',
        ar: '35 مم أم 50 مم أم 85 مم: أي عدسة ثابتة تناسب تصوير المدينة؟',
      },
      {
        de: '35mm vs 50mm vs 85mm für Stadtfotografie im Vergleich',
        en: '35mm vs 50mm vs 85mm Urban Prime Lens Comparison',
        tr: '35mm vs 50mm vs 85mm Şehir Lensleri Karşılaştırması',
        ru: 'Сравнение 35 мм, 50 мм и 85 мм для города',
        uk: 'Порівняння 35 мм, 50 мм і 85 мм для міста',
        ar: 'مقارنة عدسات 35 و50 و85 مم لتصوير المدن',
      },
      {
        de: 'Praxisvergleich von 35 mm, 50 mm und 85 mm Festbrennweiten in engen Altstadtgassen, U-Bahn-Passagen und offenen Stadtplätzen.',
        en: 'Field comparison of 35mm, 50mm, and 85mm prime lenses across tight European alleys, metro arcades, and wide city plazas.',
        tr: 'Dar sokaklarda, metro pasajlarında ve geniş şehir meydanlarında 35mm, 50mm ve 85mm sabit lenslerin saha karşılaştırması.',
        ru: 'Полевое сравнение фиксов 35 мм, 50 мм и 85 мм на узких улочках, в арках и на широких площадях городов Германии.',
        uk: 'Польове порівняння фіксів 35 мм, 50 мм та 85 мм на вузьких вулицях, в арках і на відкритих міських площах.',
        ar: 'مقارنة ميدانية شاملة لعدسات 35 و50 و85 مم الثابتة في الأزقة الضيقة والممرات المعمارية والساحات الواسعة في مدن ألمانيا.',
      },
      [
        { label: 'Deutsches Patent- und Markenamt (DPMA) — Optik & Technik', url: 'https://www.dpma.de/' },
        { label: 'Wikipedia — Brennweite & Perspektive', url: 'https://de.wikipedia.org/wiki/Brennweite' },
      ],
      {
        de: {
          excerpt: 'Warum ein leichtes 35-mm-Objektiv in engen Gassen unersetzlich bleibt und wann sich das 85-mm-Tele im Stadttrubel lohnt.',
          heroAlt: 'Kompakte spiegellose Kamera mit lichtstarker Festbrennweite auf urbaner Steinkante',
          intro: 'In der Stadt zählt geringes Gewicht ebenso wie Bildwinkel. Wer statt eines schweren 24–70-mm-Zooms eine einzige kompakte Festbrennweite mitnimmt, bewegt sich unauffälliger und komponiert bewusster.',
          s1h: 'Einsatzbereiche der drei Klassiker',
          s1p: [
            '35 mm erfasst sowohl Personen als auch umgebende Fassaden und Straßenfluchten – ideal für enge Altstädte und Reportage-Porträts.',
            '50 mm liefert natürliche Proportionen ohne Weitwinkel-Verzeichnung, während 85 mm unruhige Straßenhintergründe konsequent verdichtet.',
          ],
          s1b: [
            '35 mm f/1.8: Kompaktes Allround-Talent für Architektur + Mensch',
            '50 mm f/1.8: Leicht, unauffällig und extrem flexibel bei wenig Licht',
            '85 mm f/1.8: Maximale Ruhe vor bunten Schildern und Verkehr',
          ],
          s2h: 'Die 1-Objektiv-Regel für City-Walks',
          s2p: [
            'Für dreistündige Licht-Routen durch Berlin oder Hamburg reicht in 90 % aller Fälle eine Kombination aus 35 mm oder 50 mm vollkommen aus.',
          ],
          faq1q: 'Reicht eine einzige Festbrennweite für einen ganzen Städtetrip?',
          faq1a: 'Ja – insbesondere ein kompaktes 35-mm- oder 50-mm-Objektiv deckt Straßen, Fassaden und spontane Porträts mühelos ab.',
          faq2q: 'Verzerrt 35 mm Gesichter bei Nahaufnahmen?',
          faq2a: 'Nur wenn Sie sehr nah herangehen; halten Sie mindestens 1,2 Meter Abstand und richten Sie die Kamera gerade aus.',
        },
        en: {
          excerpt: 'Why a compact 35mm prime dominates tight city alleys and when an 85mm telephoto tames chaotic street backgrounds.',
          heroAlt: 'Compact mirrorless camera with fast prime lens resting on urban stone ledge',
          intro: 'Walking kilometers across a city rewards compact, fast prime lenses over heavy zoom bricks—and forces sharper compositional discipline.',
          s1h: 'Where Each Focal Length Wins',
          s1p: [
            '35mm weaves environmental architecture into portraits without stepping into traffic.',
            '50mm mirrors natural human perspective, whereas 85mm compresses distant city lights into creamy backgrounds.',
          ],
          s1b: [
            '35mm f/1.8: Best single lens for architecture plus people',
            '50mm f/1.8: Lightweight, discreet, and strong in dim arcades',
            '85mm f/1.8: Clearest separation against cluttered street signage',
          ],
          s2h: 'The One-Lens City Walk Principle',
          s2p: [
            'Carrying just one prime removes lens-swap hesitation and keeps you responsive when urban light shifts rapidly.',
          ],
          faq1q: 'Can one prime lens cover an entire city photography walk?',
          faq1a: 'Yes—either a 35mm or 50mm prime easily handles streets, facades, and environmental portraits.',
          faq2q: 'Does 35mm distort faces in street portraits?',
          faq2a: 'Only at very close range; stay at least 1.2 meters back and keep the camera level.',
        },
        tr: {
          excerpt: 'Dar sokaklarda 35mm sabit lensin neden rakipsiz kaldığı ve kalabalık caddelerde 85mm tele odak avantajı.',
          heroAlt: 'Kentsel taş yüzey üzerinde kompakt aynasız kamera ve sabit lens',
          intro: 'Şehir içi yürüyüşlerde ağır zoom lensler yerine tek ve hafif bir sabit lens taşımak hem gizliliği artırır hem de kadraj disiplinini güçlendirir.',
          s1h: 'Üç Klasik Odak Uzaklığının Güçlü Yanları',
          s1p: [
            '35mm yola inmeden hem kişiyi hem mimari dokuyu tek karede birleştirir.',
            '50mm doğal göz perspektifi sunarken, 85mm uzaktaki karmaşayı sıkıştırarak sade bir arka plan yaratır.',
          ],
          s1b: [
            '35mm f/1.8: Mimari ve insan hikayesi için en iyi tek lens',
            '50mm f/1.8: Hafif, göze batmayan ve loş ışıkta hızlı',
            '85mm f/1.8: Kalabalık caddelerde en temiz arka plan ayrımı',
          ],
          s2h: 'Şehir Yürüyüşlerinde Tek Lens Kuralı',
          s2p: [
            'Işık hızla değişirken lens değiştirme telaşını ortadan kaldırmak için tek sabit lensle yürümek en verimli yöntemdir.',
          ],
          faq1q: 'Tüm şehir çekimi tek sabit lensle yapılabilir mi?',
          faq1a: 'Evet; 35mm veya 50mm tek başına sokak, mimari ve portrelerin büyük bölümünü karşılar.',
          faq2q: '35mm yakın portrede yüzü bozar mı?',
          faq2a: 'Çok yaklaşılmadığı sürece hayır; en az 1,2 metre mesafeyi koruyup kamerayı yere paralel tutun.',
        },
        ru: {
          excerpt: 'Почему легкий 35 мм незаменим в узких переулках и когда 85 мм помогает очистить шумный городской фон.',
          heroAlt: 'Компактная беззеркальная камера со светосильным фикс-объективом на каменном парапете',
          intro: 'В длительных прогулках по городу компактный фикс выигрывает у тяжелых зумов по весу и незаметности.',
          s1h: 'Сильные стороны трех фокусных расстояний',
          s1p: [
            '35 мм свободно включает городскую архитектуру в портретный кадр.',
            '50 мм дает естественную перспективу, а 85 мм аккуратно сжимает дальний план.',
          ],
          s1b: [
            '35 мм f/1.8 — универсальный выбор для города и людей',
            '50 мм f/1.8 — легкий и незаметный в толпе',
            '85 мм f/1.8 — максимальное отделение от вывесок и машин',
          ],
          s2h: 'Правило одного объектива',
          s2p: [
            'Отказ от смены оптики на маршруте позволяет быстрее реагировать на мимолетный свет.',
          ],
          faq1q: 'Хватит ли одного фикса на прогулку по городу?',
          faq1a: 'Да, 35 мм или 50 мм закрывают 90% городских сюжетов.',
          faq2q: 'Искажает ли 35 мм черты лица?',
          faq2a: 'При дистанции от 1,2 метра и ровном горизонте искажения минимальны.',
        },
        uk: {
          excerpt: 'Чому компактний 35 мм незамінний на вузьких вулицях і коли 85 мм найкраще приборкує міський фон.',
          heroAlt: 'Компактна бездзеркальна камера зі світлосильним фікс-об’єктивом на міському парапеті',
          intro: 'Під час тривалої міської прогулянки легкий фікс-об’єктив дає свободу руху й точність композиції.',
          s1h: 'Де перемагає кожна фокусна відстань',
          s1p: [
            '35 мм поєднує людину та архітектуру без потреби відходити далеко.',
            '50 мм зберігає природні пропорції, а 85 мм стискає дальній план.',
          ],
          s1b: [
            '35 мм f/1.8 — універсальний міський вибір',
            '50 мм f/1.8 — компактний і непомітний',
            '85 мм f/1.8 — чисте відокремлення від строкатих вулиць',
          ],
          s2h: 'Принцип одного об’єктива',
          s2p: [
            'Один об’єктив на камері дозволяє миттєво ловити зміни міського світла.',
          ],
          faq1q: 'Чи достатньо одного фікс-об’єктива для міста?',
          faq1a: 'Так, 35 мм або 50 мм впевнено охоплюють вулиці, фасади та портрети.',
          faq2q: 'Чи спотворює 35 мм обличчя в портреті?',
          faq2a: 'Якщо тримати дистанцію від 1,2 м і тримати камеру рівно — спотворень немає.',
        },
        ar: {
          excerpt: 'لماذا تتفوق عدسة 35 مم في الأزقة الضيقة ومتى تساعد عدسة 85 مم في تهدئة الخلفيات المزدحمة.',
          heroAlt: 'كاميرا مدمجة مع عدسة ثابتة سريعة على حافة حجرية حضرية',
          intro: 'المشي الطويل في المدن يكافئ العدسات الثابتة الخفيفة على حساب عدسات الزوم الثقيلة.',
          s1h: 'مزايا كل بعد بؤري في المدينة',
          s1p: [
            'عدسة 35 مم تدمج العمارة المحيطة داخل بورتريه الشارع بسهولة.',
            'عدسة 50 مم تحاكي العين البشرية، بينما تعزل 85 مم الفوضى الخلفية.',
          ],
          s1b: [
            '35 مم f/1.8: الأفضل لدمج العمارة والإنسان',
            '50 مم f/1.8: خفيفة ومناسبة للإضاءة المنخفضة',
            '85 مم f/1.8: أعلى عزل لللافتات والازدحام',
          ],
          s2h: 'قاعدة العدسة الواحدة',
          s2p: [
            'الاكتفاء بعدسة واحدة يمنع تضييع لحظات الضوء السريعة أثناء التجوال.',
          ],
          faq1q: 'هل تكفي عدسة ثابتة واحدة لجولة تصوير في المدينة؟',
          faq1a: 'نعم، تغطي عدسة 35 مم أو 50 مم معظم مشاهد الشوارع والبورتريه.',
          faq2q: 'هل تشوه 35 مم ملامح الوجه؟',
          faq2a: 'إذا حافظت على مسافة 1.2 متر على الأقل فالتشوه يكون شبه معدوم.',
        },
      }
    ),
  },
  {
    topicId: 'blue-hour-glass-reflections',
    category: 'urban-tools-recht',
    image: '/images/blue-hour-glass-facade.webp',
    cityTag: 'Lichttechnik',
    locales: makeToolsArticle(
      {
        de: 'blaue-stunde-glasfassaden-spiegelungen-belichtung',
        en: 'blue-hour-glass-facade-reflections-exposure',
        tr: 'mavi-saat-cam-cephe-yansimalari-pozlama',
        ru: 'siniy-chas-steklyannye-fasady-ekspozitsiya',
        uk: 'synya-godyna-sklyani-fasady-ekspozytsiya',
        ar: 'al-saa-al-zarqa-inikasat-al-wajehat-al-zujajiya',
      },
      {
        de: 'Blaue Stunde & Glasfassaden: Spiegelungen ohne Ausbrennen belichten',
        en: 'Blue Hour & Glass Facades: Exposing Urban Reflections Cleanly',
        tr: 'Mavi Saat ve Cam Cepheler: Parlama Olmadan Şehir Yansıması Pozlama',
        ru: 'Синий час и стеклянные фасады: чистая экспозиция без пересветов',
        uk: 'Синя година та скляні фасади: чиста експозиція без пересвітів',
        ar: 'الساعة الزرقاء والواجهات الزجاجية: ضبط التعريض دون احتراق الإضاءة',
      },
      {
        de: 'Blaue Stunde & Glasfassaden richtig belichten',
        en: 'Blue Hour Glass Facades: Exposure & Reflection Guide',
        tr: 'Mavi Saatte Cam Cephe ve Yansıma Pozlama Rehberi',
        ru: 'Синий час и стеклянные фасады: настройки камеры',
        uk: 'Синя година та скляні фасади: налаштування камери',
        ar: 'ضبط التعريض للواجهات الزجاجية في الساعة الزرقاء',
      },
      {
        de: 'Technische Richtwerte für ISO, Verschlusszeit und Weißabgleich bei Glasfassaden und Leuchtschriften in der deutschen Blauen Stunde.',
        en: 'Practical ISO, shutter speed, and white balance benchmarks for shooting glass towers and storefront light during Germany’s blue hour.',
        tr: 'Almanya şehirlerinde mavi saat sırasında cam gökdelenler ve vitrin ışıkları için pratik ISO, enstantane ve beyaz dengesi değerleri.',
        ru: 'Практические ориентиры ISO, выдержки и баланса белого при съемке стеклянных башен и витрин в синий час в Германии.',
        uk: 'Практичні орієнтири ISO, витримки та балансу білого для зйомки скляних фасадів і вітрин у синю годину.',
        ar: 'إعدادات ISO وسرعة الغالق وتوازن اللون الأبيض لتصوير الأبراج الزجاجية خلال الساعة الزرقاء في ألمانيا.',
      },
      [
        { label: 'Deutscher Wetterdienst (DWD) — Astronomische Dämmerung', url: 'https://www.dwd.de/' },
        { label: 'Wikipedia — Blaue Stunde & Dämmerungsphasen', url: 'https://de.wikipedia.org/wiki/Blaue_Stunde' },
      ],
      {
        de: {
          excerpt: 'Warum die ersten 18 Minuten nach Sonnenuntergang die Balance zwischen Himmel und Innenraumlicht exakt treffen.',
          heroAlt: 'Moderne Glasfassade mit tiefblauem Abendhimmel und warmen Bürolichtern',
          intro: 'Zwischen Sonnenuntergang und tiefer Nacht gibt es ein kurzes Zeitfenster von etwa 20 Minuten, in dem Glasfassaden exakt dieselbe Helligkeit wie der Abendhimmel erreichen.',
          s1h: 'Belichtungsdreieck für freihändige City-Abende',
          s1p: [
            'Moderne Stabilisatoren erlauben bei 35 mm problemlos 1/30 s bis 1/60 s aus der Hand. So bleibt der ISO-Wert niedrig und die Dynamik in dunklen Metallrahmen erhalten.',
            'Nutzen Sie die Highlight-Warnung („Zebras“), damit warme Innenraumlichter nicht ausfressen.',
          ],
          s1b: [
            'Zeitfenster: 10–28 Minuten nach offiziellem Sonnenuntergang',
            'Startwert: f/2.8 · 1/60 s · ISO 400–800 (ohne Stativ)',
            'Weißabgleich bei ca. 4200 K hält das Himmelsblau kühl und klar',
          ],
          s2h: 'Spiegelungen mit Schaufenstern kombinieren',
          s2p: [
            'Gehen Sie nah an dunkle Glasflächen heran, um doppelte Ebenen aus Straße und Innenbeleuchtung in einem Bild zu verschmelzen.',
          ],
          faq1q: 'Wie lange dauert die perfekte Blaue Stunde in Deutschland?',
          faq1a: 'Je nach Jahreszeit zwischen 20 Minuten im Winter und rund 35 Minuten rund um die Sommersonnenwende.',
          faq2q: 'Braucht man in der Stadt zwingend ein Stativ zur Blauen Stunde?',
          faq2a: 'Mit lichtstarken Objektiven (f/1.8–f/2.8) und Bildstabilisierung lassen sich fast alle City-Szenen problemlos freihändig fotografieren.',
        },
        en: {
          excerpt: 'Why the first 18 minutes after sunset match sky brightness to warm office interiors across modern glass towers.',
          heroAlt: 'Modern glass office facade glowing warmly under deep blue evening sky',
          intro: 'Right after sunset, there is a sweet spot of roughly 20 minutes where illuminated glass interiors and the indigo sky share equal luminance.',
          s1h: 'Handheld Exposure Benchmarks',
          s1p: [
            'Modern body stabilization handles 1/30s–1/60s cleanly at 35mm, preserving shadow gradients in dark steel frames.',
            'Enable highlight alerts so warm interior lamps keep their texture.',
          ],
          s1b: [
            'Peak window: 10–28 minutes after official sunset',
            'Baseline: f/2.8 · 1/60s · ISO 400–800 handheld',
            'Keep white balance near 4200K for crisp cobalt skies',
          ],
          s2h: 'Layering Glass Reflections',
          s2p: [
            'Angle your lens close to clean shopfront glass to blend passing street silhouettes with warm interior geometry.',
          ],
          faq1q: 'How long does blue hour last across German cities?',
          faq1a: 'Around 20 minutes in winter and up to 35 minutes near mid-June.',
          faq2q: 'Is a tripod required for blue hour street photography?',
          faq2a: 'No—fast primes (f/1.8–f/2.8) plus IBIS allow clean handheld city photography without blocking sidewalks.',
        },
        tr: {
          excerpt: 'Gün batımından sonraki ilk 18 dakikanın gökyüzü ile cam bina iç ışıklarını nasıl eşitlediği.',
          heroAlt: 'Derin mavi akşam gökyüzü altında sıcak iç ışıkları parlayan modern cam cephe',
          intro: 'Gün batımının hemen ardından yaklaşık 20 dakika boyunca cam binaların iç ışıkları ile gökyüzünün parlaklığı tam bir dengeye ulaşır.',
          s1h: 'Eldeki Çekim İçin Pratik Pozlama Değerleri',
          s1p: [
            'Gövde sabitleme (IBIS) sayesinde 35mm’de 1/60 sn ile düşük ISO korunarak koyu metal detaylar temiz kalır.',
            'Parlak ofis lambalarının patlamasını önlemek için zebra/highlight uyarısını açık tutun.',
          ],
          s1b: [
            'Altın pencere: Gün batımından 10–28 dakika sonra',
            'Başlangıç: f/2.8 · 1/60 sn · ISO 400–800 (tripsuz)',
            '4200K beyaz dengesi mavi saati canlı ve net tutar',
          ],
          s2h: 'Vitrin Camlarında Katmanlı Yansıma',
          s2p: [
            'Karanlık cam yüzeylere açılı yaklaşarak sokak siluetlerini iç mekan ışıklarıyla tek karede birleştirebilirsiniz.',
          ],
          faq1q: 'Almanya’da mavi saat ne kadar sürer?',
          faq1a: 'Kışın yaklaşık 20 dakika, Haziran ayında ise 35 dakikaya kadar uzar.',
          faq2q: 'Mavi saatte şehirde tripod şart mı?',
          faq2a: 'Hayır; f/1.8–f/2.8 sabit lens ve gövde sabitleme ile elde net kareler çekilebilir.',
        },
        ru: {
          excerpt: 'Почему первые 18 минут после заката идеально уравнивают яркость неба и огни стеклянных башен.',
          heroAlt: 'Современный стеклянный фасад с теплыми окнами на фоне темно-синего неба',
          intro: 'Сразу после заката наступает 20-минутный баланс между светом неба и подсветкой интерьеров.',
          s1h: 'Параметры съемки с рук',
          s1p: [
            'Стабилизатор на 35 мм позволяет снимать на 1/60 с при умеренном ISO.',
            'Следите за пересветами по гистограмме, чтобы окна не теряли детали.',
          ],
          s1b: [
            'Окно: 10–28 минут после заката',
            'Ориентир: f/2.8 · 1/60 с · ISO 400–800',
            'Баланс белого ~4200K для чистого синего неба',
          ],
          s2h: 'Многослойные отражения в витринах',
          s2p: [
            'Снимайте под острым углом к стеклу, совмещая улицу и интерьер.',
          ],
          faq1q: 'Сколько длится синий час в Германии?',
          faq1a: 'От 20 минут зимой до 35 минут в июне.',
          faq2q: 'Нужен ли штатив для вечерней городской съемки?',
          faq2a: 'Светосильный фикс и стабилизация позволяют комфортно снимать с рук.',
        },
        uk: {
          excerpt: 'Чому перші 18 хвилин після заходу сонця ідеально вирівнюють небо та підсвітку скляних фасадів.',
          heroAlt: 'Сучасний скляний фасад із теплими вогнями під темно-синім вечірнім небом',
          intro: 'Протягом 20 хвилин після заходу сонця яскравість неба й освітлення офісів вирівнюються в один діапазон.',
          s1h: 'Налаштування для зйомки з рук',
          s1p: [
            'Стабілізація дозволяє впевнено тримати 1/60 с на 35 мм без високого ISO.',
            'Контролюйте світлі ділянки за гістограмою.',
          ],
          s1b: [
            'Вікно: 10–28 хвилин після заходу сонця',
            'База: f/2.8 · 1/60 с · ISO 400–800',
            'Баланс білого ~4200K зберігає глибокий синій колір',
          ],
          s2h: 'Шаруваті відображення у вітринах',
          s2p: [
            'Зйомка під гострим кутом до скла об’єднує силуети вулиці та теплий інтер’єр.',
          ],
          faq1q: 'Скільки триває синя година у Німеччині?',
          faq1a: 'Близько 20 хвилин узимку та до 35 хвилин у червні.',
          faq2q: 'Чи обов’язковий штатив у синю годину?',
          faq2a: 'Ні, світлосильні фікси та стабілізація дозволяють знімати з рук.',
        },
        ar: {
          excerpt: 'لماذا تتساوى إضاءة السماء مع الأضواء الداخلية للأبراج الزجاجية خلال أول 18 دقيقة بعد الغروب.',
          heroAlt: 'واجهة زجاجية حديثة تضيء بدفء تحت سماء المساء الزرقاء العميقة',
          intro: 'بعد الغروب مباشرة تتوازن إضاءة السماء النيلية مع الإضاءة الداخلية للمباني لمدة تقارب 20 دقيقة.',
          s1h: 'إعدادات التصوير باليد ليلاً',
          s1p: [
            'يسمح مثبت الاهتزاز بسرعة 1/60 ثانية مع عدسة 35 مم للحفاظ على ISO منخفض.',
            'راقب مناطق الإضاءة العالية لتجنب احتراق مصابيح النوافذ.',
          ],
          s1b: [
            'الوقت المثالي: 10–28 دقيقة بعد الغروب',
            'الإعداد الأساسي: f/2.8 · 1/60 ث · ISO 400–800',
            'توازن أبيض 4200K يحافظ على زرقة السماء الصافية',
          ],
          s2h: 'دمج الانعكاسات في الواجهات',
          s2p: [
            'اقترب بزاوية مائلة من الزجاج لدمج حركة الشارع مع الدفء الداخلي.',
          ],
          faq1q: 'كم تستمر الساعة الزرقاء في ألمانيا؟',
          faq1a: 'نحو 20 دقيقة شتاءً وتصل إلى 35 دقيقة في منتصف الصيف.',
          faq2q: 'هل الحامل الثلاثي ضروري في المدينة؟',
          faq2a: 'مع عدسة سريعة ومثبت اهتزاز يمكن التصوير باليد بسهولة دون عرقلة المارة.',
        },
      }
    ),
  },
];
