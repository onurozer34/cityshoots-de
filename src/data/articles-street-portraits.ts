import type { ArticleTopic, LocalizedArticle } from './types';

function makePortraitArticle(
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
    note?: { title: string; body: string; linkLabel: string; linkUrl: string };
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
      readingMinutes: 5,
      publishedDate: '2026-11-30',
      heroAlt: e.heroAlt,
      intro: e.intro,
      sections: [
        { heading: e.s1h, paragraphs: e.s1p, bullets: e.s1b },
        { heading: e.s2h, paragraphs: e.s2p },
      ],
      editorialNote: e.note,
      faqs: [
        { q: e.faq1q, a: e.faq1a },
        { q: e.faq2q, a: e.faq2a },
      ],
      sources,
    };
  }
  return out;
}

export const ARTICLES_STREET_PORTRAITS: ArticleTopic[] = [
  {
    topicId: 'urban-wardrobe-color-harmony',
    category: 'street-portraits',
    image: '/images/urban-wardrobe-contrast.webp',
    cityTag: 'München',
    locales: makePortraitArticle(
      {
        de: 'urbane-portraets-outfit-farbharmonie-beton-glas',
        en: 'urban-portraits-wardrobe-color-harmony-concrete',
        tr: 'kentsel-portre-kiyafet-renk-uyumu-beton-cam',
        ru: 'gorodskoy-portret-tsveta-odezhdy-beton-steklo',
        uk: 'miskyy-portret-kolory-odyagu-beton-sklo',
        ar: 'tanasuq-alwan-al-malabis-lil-bortreh-al-hadari',
      },
      {
        de: 'Outfit-Farbharmonie für Street-Porträts vor Beton, Backstein & Glas',
        en: 'Wardrobe Color Harmony for Street Portraits Against Concrete & Glass',
        tr: 'Beton, Tuğla ve Cam Önünde Kentsel Portre Kıyafet Renk Uyumu',
        ru: 'Цветовая гармония одежды для портретов на фоне бетона и стекла',
        uk: 'Колірна гармонія одягу для міських портретів на тлі бетону й скла',
        ar: 'تناغم ألوان الملابس لبورتريه الشارع أمام الخرسانة والزجاج',
      },
      {
        de: 'Outfit-Farben für Urban Porträts: Beton & Glas',
        en: 'Urban Portrait Wardrobe Color Guide: Concrete & Glass',
        tr: 'Kentsel Portrelerde Kıyafet Renk Uyumu Rehberi',
        ru: 'Гардероб для городского портрета: цвета и фактуры',
        uk: 'Гардероб для міського портрета: кольори та фактури',
        ar: 'دليل ألوان الملابس للبورتريه الحضري أمام العمارة',
      },
      {
        de: 'Welche Kleidungsfarben vor kühlem Sichtbeton, rotem Backstein und Glasfassaden harmonieren und Bildruhe erzeugen.',
        en: 'Which clothing palettes harmonize with cool concrete, red warehouse brick, and modern glass facades for clean urban portraits.',
        tr: 'Soğuk brüt beton, kırmızı tuğla ve cam cepheler önünde göz yormayan, dengeli kentsel portre kıyafet renkleri rehberi.',
        ru: 'Какие оттенки одежды гармонируют с холодным бетоном, красным кирпичом и стеклянными фасадами в городских портретах.',
        uk: 'Які відтінки одягу гармоніюють із холодним бетоном, червоною цеглою та скляними фасадами у міських портретах.',
        ar: 'الألوان الأنسب للملابس أمام الخرسانة الرمادية والطوب الأحمر والواجهات الزجاجية لتحقيق بورتريه حضري متوازن.',
      },
      [
        { label: 'München.de — Architektur & Stadtgestaltung', url: 'https://www.muenchen.de/' },
        { label: 'W3C Web Accessibility — Contrast Guidelines', url: 'https://www.w3.org/WAI/' },
      ],
      {
        de: {
          excerpt: 'Warum gedeckte Erdtöne vor kühlem Sichtbeton funktionieren und weshalb grelle Logos städtische Porträts unruhig machen.',
          heroAlt: 'Urbanes Street-Porträt in warmem Camel-Mantel vor moderner Beton- und Glasfassade',
          intro: 'In der Stadt konkurriert der Hintergrund ständig um Aufmerksamkeit. Eine durchdachte Farbabstimmung zwischen Kleidung und Architektur sorgt sofort für redaktionelle Ruhe.',
          s1h: 'Die 3-Farben-Regel für urbane Kulissen',
          s1p: [
            'Vor grauem Sichtbeton wirken warme Terrakotta-, Camel- und Creme-Töne als lebendiger Kontrapunkt, während kühle Glasfassaden stark von mattem Anthrazit oder Sandtönen profitieren.',
            'Vermeiden Sie großflächige Neon-Prints oder feine Streifenmuster, da diese im digitalen Sensor schnell Moiré erzeugen.',
          ],
          s1b: [
            'Sichtbeton + Terrakotta / Camel / Dunkelblau',
            'Roter Backstein + Grafit-Indigo / Salbei / Elfenbein',
            'Matte Naturstoffe statt glänzender Kunstfaser gegen Direktlicht',
          ],
          s2h: 'Von der Farbtheorie in die Praxis',
          s2p: [
            'Testen Sie Outfits vorab im Tageslicht: Eine Jacke im Schatten einer engen Gasse verliert schneller Sättigung als im offenen Platzlicht.',
          ],
          note: {
            title: 'Redaktioneller Praxis-Hinweis',
            body: 'Wer ein entspanntes Einzelporträt in urbaner Umgebung direkt professionell umsetzen lassen möchte, findet spezialisierte Vorbereitung und Begleitung bei',
            linkLabel: 'Einzelshooting.de',
            linkUrl: 'https://einzelshooting.de/',
          },
          faq1q: 'Welche Farben sollte man bei Stadtporträts eher meiden?',
          faq1a: 'Große kontrastreiche Schriftzüge, Neonfarben und kleinteilige Nadelstreifen lenken den Blick vom Gesicht ab.',
          faq2q: 'Welche Schuhe und Mäntel wirken in Bewegung am besten?',
          faq2a: 'Strukturierte Wollmäntel oder Trenchcoats erzeugen beim Gehen dynamische Linien ohne aufzubauschen.',
        },
        en: {
          excerpt: 'Why warm earth tones pop against cool concrete and how avoiding loud logos keeps urban portraits timeless.',
          heroAlt: 'Urban portrait wearing warm camel coat in front of modern concrete and glass facade',
          intro: 'City streets are visually busy. Coordinating wardrobe tones with the dominant building material creates instant editorial clarity.',
          s1h: 'The 3-Tone Rule for Urban Backdrops',
          s1p: [
            'Warm terracotta, camel, and cream separate cleanly from cool raw concrete, while matte charcoal and sand balance reflective blue glass.',
            'Skip large brand logos and tight micro-stripes that trigger digital moiré.',
          ],
          s1b: [
            'Raw concrete + terracotta / camel / deep indigo',
            'Red brick + graphite navy / sage / ivory',
            'Matte wool and cotton fabrics prevent harsh midday glare',
          ],
          s2h: 'Checking Tones in Open Shade',
          s2p: [
            'Always evaluate fabric colors in open street shade rather than indoor mirror light, as cool sky bounce shifts warm tones.',
          ],
          note: {
            title: 'Editorial Field Recommendation',
            body: 'For readers looking to apply these styling principles in a dedicated one-on-one outdoor portrait session in Germany, see',
            linkLabel: 'Einzelshooting.de',
            linkUrl: 'https://einzelshooting.de/',
          },
          faq1q: 'Which clothing patterns cause trouble in urban portraits?',
          faq1a: 'High-contrast pinstripes, neon accents, and oversized chest logos distract from facial expression.',
          faq2q: 'What outerwear moves naturally during walking shots?',
          faq2a: 'Mid-weight trench coats and tailored wool coats add clean motion lines without looking bulky.',
        },
        tr: {
          excerpt: 'Soğuk brüt beton önünde sıcak toprak tonlarının neden güçlü göründüğü ve büyük logolardan neden kaçınılması gerektiği.',
          heroAlt: 'Modern beton ve cam cephe önünde camel paltoyla kentsel sokak portresi',
          intro: 'Şehir sokakları görsel açıdan kalabalıktır. Kıyafet tonlarını baskın bina malzemesiyle bilinçli eşleştirmek kareye anında dergi sakinliği katar.',
          s1h: 'Kentsel Arka Planlar İçin 3 Ton Kuralı',
          s1p: [
            'Gri beton önünde sıcak terrakotta, camel ve krem tonları özneyi öne çıkarır; mavi cam cephelerde ise mat antrasit ve kum tonları denge kurar.',
            'Dijital sensörde moiré oluşturan ince çizgilerden ve dikkat dağıtan büyük logolardan kaçının.',
          ],
          s1b: [
            'Brüt beton + terrakotta / camel / koyu indigo',
            'Kırmızı tuğla + grafit lacivert / adaçayı / fildişi',
            'Parlamayı önlemek için mat yün ve pamuklu dokular',
          ],
          s2h: 'Açık Gölgede Ton Kontrolü',
          s2p: [
            'Kumaş renklerini mutlaka sokaktaki açık gölgede test edin; soğuk gökyüzü yansıması kapalı mekandaki renk algısını değiştirir.',
          ],
          note: {
            title: 'Editoryal Uygulama Notu',
            body: 'Bu stil prensiplerini Almanya şehirlerinde profesyonel bir açık hava tek kişilik çekime dönüştürmek isteyenler için referans adres:',
            linkLabel: 'Einzelshooting.de',
            linkUrl: 'https://einzelshooting.de/',
          },
          faq1q: 'Şehir portrelerinde hangi desenlerden kaçınılmalı?',
          faq1a: 'İnce çizgili kumaşlar, neon renkler ve büyük göğüs logoları dikkati yüzden uzaklaştırır.',
          faq2q: 'Yürüyüş karelerinde hangi dış giyim daha akıcı durur?',
          faq2a: 'Orta ağırlıktaki trençkot ve yün kabanlar hareket halinde temiz dikey çizgiler oluşturur.',
        },
        ru: {
          excerpt: 'Почему теплые землистые оттенки выигрывают на фоне бетона и как отказ от логотипов делает портрет чище.',
          heroAlt: 'Городской портрет в верблюжьем пальто на фоне бетонной и стеклянной архитектуры',
          intro: 'Городская среда насыщена деталями. Продуманная цветовая связка одежды и фасадов сразу придает кадру журнальную собранность.',
          s1h: 'Правило трех оттенков для города',
          s1p: [
            'На фоне серого бетона хорошо работают терракотовый, песочный и кремовый, а рядом со стеклянными башнями — графитовый и матовый синий.',
            'Избегайте мелкой полоски и крупных принтов, создающих визуальный шум.',
          ],
          s1b: [
            'Бетон + терракота / кэмел / глубокий индиго',
            'Красный кирпич + графит / шалфей / молочный',
            'Матовые натуральные ткани вместо блестящей синтетики',
          ],
          s2h: 'Проверка цвета в уличной тени',
          s2p: [
            'Оценивайте оттенок ткани в открытой тени улицы, где отраженный свет неба меняет баланс.',
          ],
          faq1q: 'Чего лучше избегать в одежде для уличного портрета?',
          faq1a: 'Крупных логотипов, неоновых вставок и мелкой контрастной полоски.',
          faq2q: 'Какая верхняя одежда лучше смотрится в движении?',
          faq2a: 'Тренчи и структурированные пальто создают чистые линии при ходьбе.',
        },
        uk: {
          excerpt: 'Чому теплі природні відтінки виграшно виглядають на тлі бетону та чому варто уникати великих логотипів.',
          heroAlt: 'Міський портрет у пальті теплого відтінку на тлі бетонного та скляного фасаду',
          intro: 'Місто насичене візуальними деталями. Гармонійне поєднання кольорів одягу й архітектури робить портрет чистим і зібраним.',
          s1h: 'Правило трьох кольорів у місті',
          s1p: [
            'Тепла теракота, кемел і кремовий ефектно виділяються на фоні бетону, а графіт і пісочний пасують до скла.',
            'Відмовтеся від дрібної смужки та великих принтів.',
          ],
          s1b: [
            'Бетон + теракота / кемел / темний індиго',
            'Червона цегла + графіт / шавлія / айворі',
            'Матові натуральні тканини без зайвого блиску',
          ],
          s2h: 'Перевірка відтінків у вуличній тіні',
          s2p: [
            'Перевіряйте поєднання тканин у відкритій міській тіні при природному денному світлі.',
          ],
          faq1q: 'Яких елементів одягу варто уникати на міській зйомці?',
          faq1a: 'Великих логотипів, неонових кольорів та дрібної смужки, що створює муар.',
          faq2q: 'Який верхній одяг найкраще виглядає в русі?',
          faq2a: 'Тренчі та структурні вовняні пальта додають динаміки при ходьбі.',
        },
        ar: {
          excerpt: 'لماذا تبرز الألوان الترابية الدافئة أمام الخرسانة الرمادية وكيف يمنح تجنب الشعارات هدوءاً بصرياً للبورتريه.',
          heroAlt: 'بورتريه حضري بمعطف دافئ أمام واجهة من الخرسانة والزجاج',
          intro: 'الشارع مليء بالتفاصيل البصرية؛ لذلك يمنح تنسيق ألوان الملابس مع خامات المباني وضوحاً فورياً للصورة.',
          s1h: 'قاعدة الألوان الثلاثة في المدينة',
          s1p: [
            'تتألق درجات التيراكوتا والجملي والكريمي أمام الخرسانة الرمادية، بينما يتناغم الرمادي الداكن مع الزجاج العاكس.',
            'تجنب الشعارات الكبيرة والخطوط الدقيقة التي تشتت الانتباه.',
          ],
          s1b: [
            'الخرسانة + تيراكوتا / جملي / نيلي داكن',
            'الطوب الأحمر + جرافيت / أخضر ميرمية / عاجي',
            'أقمشة قطنية وصوفية غير لامعة لتجنب الانعكاسات',
          ],
          s2h: 'اختبار الألوان في الظل المفتوح',
          s2p: [
            'قيّم درجة القماش في ضوء الشارع المفتوح قبل التصوير لضمان توازن اللقطة.',
          ],
          faq1q: 'ما الملابس التي يفضل تجنبها في بورتريه الشارع؟',
          faq1a: 'الشعارات الضخمة والألوان الفسفورية والنقوش المخططة الدقيقة.',
          faq2q: 'أي المعاطف يبدو أجمل أثناء المشي؟',
          faq2a: 'معاطف الترنش والصوف متوسطة الوزن تعطي خطوط حركة أنيقة.',
        },
      }
    ),
  },
  {
    topicId: 'natural-street-posing-bokeh',
    category: 'street-portraits',
    image: '/images/street-portrait-walking.webp',
    cityTag: 'Köln',
    locales: makePortraitArticle(
      {
        de: 'natuerliches-posen-belebte-strassen-bokeh',
        en: 'natural-posing-busy-city-streets-bokeh',
        tr: 'kalabalik-sehirde-dogal-poz-ve-bokeh',
        ru: 'estestvennoe-pozirovanie-v-gorode-boke',
        uk: 'pryrodne-pozuvannya-u-misti-boke',
        ar: 'al-wuquf-al-tabii-fi-al-shari-wal-bokeh',
      },
      {
        de: 'Natürliches Posen in belebten Straßen & Hintergrund-Bokeh steuern',
        en: 'Natural Posing on Busy Streets & Controlling Urban Bokeh',
        tr: 'Kalabalık Sokaklarda Doğal Poz ve Arka Plan Bokeh Kontrolü',
        ru: 'Естественное позирование в городе и управление фоновым боке',
        uk: 'Природне позування у місті та керування фоновим боке',
        ar: 'الوقوف الطبيعي في الشوارع المزدحمة والتحكم في عزل الخلفية',
      },
      {
        de: 'Street-Posing & Bokeh in belebten Städten',
        en: 'Natural Street Posing & Urban Bokeh Control',
        tr: 'Şehirde Doğal Pozlama ve Bokeh Kontrolü',
        ru: 'Позирование в городе и боке: гайд по съемке',
        uk: 'Позування у місті та боке: практичний гід',
        ar: 'دليل الوقوف الطبيعي وعزل الخلفية في الشارع',
      },
      {
        de: 'Wie ruhige Geh-Bewegungen, Abstand zur Wand und gezielte Blendenwahl trotz Großstadttrubel entspannte Porträts ermöglichen.',
        en: 'How slow walking cues, subject-to-background distance, and smart aperture choices create calm portraits in busy city streets.',
        tr: 'Kalabalık şehir sokaklarında yavaş yürüyüş adımları, arka plan mesafesi ve doğru diyafram seçimiyle sakin portreler çekme rehberi.',
        ru: 'Как плавная походка, дистанция до фона и правильная диафрагма помогают снимать спокойные портреты на оживленных улицах.',
        uk: 'Як спокійні кроки, дистанція до фону та вибір діафрагми допомагають створювати чисті портрети серед міського руху.',
        ar: 'كيف تساعد حركة المشي الهادئة والمسافة عن الخلفية واختيار فتحة العدسة في التقاط بورتريه هادئ وسط ازدحام المدينة.',
      },
      [
        { label: 'Köln.de — Rheinauhafen & Stadtarchitektur', url: 'https://www.koeln.de/' },
        { label: 'Gesetze im Internet — KunstUrhG § 23 Beiwerk', url: 'https://www.gesetze-im-internet.de/kunsturhg/__23.html' },
      ],
      {
        de: {
          excerpt: 'Drei einfache Geh- und Blick-Routinen, die verkrampfte Posen sofort lösen und Passanten im weichen Bokeh verschwinden lassen.',
          heroAlt: 'Entspanntes Gehen auf einer urbanen Straße mit weichem Hintergrund-Bokeh in Köln',
          intro: 'Statt starrer Anweisungen funktioniert im öffentlichen Raum vor allem leichte Bewegung entlang architektonischer Linien – kombiniert mit genügend Abstand zum Hintergrund.',
          s1h: 'Abstand schlägt reine Offenblende',
          s1p: [
            'Viele verlassen sich allein auf f/1.4, stehen aber zu nah an einer belebten Hauswand. Mehr Abstand zwischen Motiv und Straßenhintergrund glättet Schilder und Passanten wesentlich natürlicher.',
            'Lassen Sie die fotografierte Person langsam auf einem Zebrastreifen oder entlang einer Kolonnade gehen und lösen Sie im Moment des ruhigen Blickkontakts aus.',
          ],
          s1b: [
            'Mindestens 8–12 Meter Abstand zur nächsten belebten Ladenzeile',
            'Verschlusszeit 1/500 s für knackige Schärfe beim Gehen',
            'Blickrichtung leicht an der Kamera vorbei wirkt oft am authentischsten',
          ],
          s2h: 'Souveräner Umgang mit Passanten',
          s2p: [
            'Wählen Sie leicht erhöhte Brüstungen oder ruhige Nebengassen direkt hinter den Hauptstraßen, um ohne Zeitdruck zu arbeiten.',
          ],
          note: {
            title: 'Professionelle Begleitung vor Ort',
            body: 'Ausführliche Praxisbeispiele für natürliche Einzelporträts ohne Kamera-Stress dokumentiert auch das deutsche Porträt-Projekt',
            linkLabel: 'Einzelshooting.de',
            linkUrl: 'https://einzelshooting.de/',
          },
          faq1q: 'Welche Verschlusszeit verhindert Bewegungsunschärfe beim Gehen?',
          faq1a: 'Ab 1/500 Sekunde bleiben Schritte, Haare und Mantelbewegung zuverlässig scharf.',
          faq2q: 'Hilft ein kleiner Schwenk bei grellem Hintergrund?',
          faq2a: 'Ja – schon zwei Schritte zur Seite ersetzen grelle Leuchtreklame oft durch eine ruhige, dunklere Hausfassade.',
        },
        en: {
          excerpt: 'Three subtle walking and gaze cues that remove camera stiffness and melt street clutter into smooth bokeh.',
          heroAlt: 'Relaxed walking portrait on a European city street with creamy background bokeh',
          intro: 'Static posing quickly feels stiff in public squares. Gentle walking along architectural lines combined with smart background distance creates natural confidence.',
          s1h: 'Distance Beats Wide Aperture Alone',
          s1p: [
            'Shooting at f/1.4 helps, yet increasing distance between your subject and distant shopfronts smooths busy signage far more effectively.',
            'Have your subject walk slowly along a colonnade or quiet side street and capture the natural pause between steps.',
          ],
          s1b: [
            'Keep 8–12 meters between subject and busy storefronts',
            'Use 1/500s shutter speed to freeze natural stride',
            'Looking slightly past the lens reduces camera self-consciousness',
          ],
          s2h: 'Stepping One Block Off Main Squares',
          s2p: [
            'Side streets adjacent to landmarks share the exact same architecture with a fraction of the pedestrian density.',
          ],
          faq1q: 'What shutter speed keeps walking city portraits sharp?',
          faq1a: 'At least 1/500s reliably freezes footsteps, hair, and coat movement.',
          faq2q: 'How do you clean up bright street signs behind a subject?',
          faq2a: 'Shift two steps laterally so a darker stone or brick facade sits behind the subject’s head.',
        },
        tr: {
          excerpt: 'Kameraya karşı kasılmayı anında çözen üç yürüyüş rutini ve kalabalık sokakta arka planı yumuşatma tekniği.',
          heroAlt: 'Köln şehrinde yumuşak arka plan bokehi ile doğal yürüyüş sokak portresi',
          intro: 'Kalabalık meydanlarda sabit durmak yerine mimari çizgiler boyunca yavaşça yürümek hem doğallığı artırır hem de çekim stresini azaltır.',
          s1h: 'Arka Plan Mesafesi Tek Başına Diyaframdan Önemlidir',
          s1p: [
            'f/1.4 diyafram tek başına yeterli değildir; özneyi arka plandaki kalabalık dükkan cephelerinden 8–12 metre uzağa almak tabelaları ve yayaları pürüzsüzce eritir.',
            'Yürüyüş sırasında adım değişim anında kısa seri çekimle en doğal ifadeyi yakalayın.',
          ],
          s1b: [
            'Kalabalık vitrinlerle en az 8–12 metre mesafe bırakın',
            'Yürüyüş netliği için en az 1/500 sn enstantane kullanın',
            'Objektifin hemen yanına bakmak bakışlara doğal bir akış verir',
          ],
          s2h: 'Ana Meydandan Bir Arka Sokağa Geçmek',
          s2p: [
            'Ünlü meydanların hemen yanındaki ara sokaklar aynı şehir dokusunu onda bir yaya trafiğiyle sunar.',
          ],
          faq1q: 'Yürürken net portre için enstantane ne olmalı?',
          faq1a: 'En az 1/500 saniye adım, saç ve palto hareketini keskin yakalar.',
          faq2q: 'Arkadaki parlak tabelalardan nasıl kurtulunur?',
          faq2a: 'Kamerayı iki adım yana kaydırarak baş arkasına daha koyu ve sade bir bina cephesi getirin.',
        },
        ru: {
          excerpt: 'Три простых приема движения, которые убирают скованность перед камерой и превращают улицу в мягкий фон.',
          heroAlt: 'Естественный уличный портрет в движении с мягким размытием городского фона',
          intro: 'Спокойная ходьба вдоль архитектурных линий снимает напряжение гораздо лучше статичных поз.',
          s1h: 'Дистанция важнее открытой диафрагмы',
          s1p: [
            'Дистанция 8–12 метров до витрин и прохожих размывает городской шум мягче, чем просто съемка на f/1.4 вплотную к стене.',
            'Фиксируйте шаг выдержкой не длиннее 1/500 секунды.',
          ],
          s1b: [
            'Дистанция 8–12 м до заднего плана',
            'Выдержка 1/500 с для четкости движения',
            'Взгляд чуть мимо объектива выглядит естественнее',
          ],
          s2h: 'Соседние улицы вместо центральных площадей',
          s2p: [
            'В одном квартале от туристических точек сохраняется та же архитектура, но без толпы.',
          ],
          faq1q: 'Какая выдержка нужна для съемки в движении?',
          faq1a: 'От 1/500 секунды и короче для резкости шага и одежды.',
          faq2q: 'Как убрать яркие вывески за спиной модели?',
          faq2a: 'Достаточно сделать два шага в сторону, чтобы перевести фон на темный фасад.',
        },
        uk: {
          excerpt: 'Три прості прийоми руху, які прибирають напругу перед камерою і перетворюють вулицю на м’яке боке.',
          heroAlt: 'Природний вуличний портрет у русі з м’яким розмиттям міського фону',
          intro: 'Спокійна хода вздовж архітектурних ліній дає значно живіший результат, ніж статичні пози.',
          s1h: 'Дистанція до фону важливіша за саму діафрагму',
          s1p: [
            'Відстань 8–12 метрів до вітрин та перехожих м’якше розчиняє фон, ніж зйомка впритул до стіни.',
            'Використовуйте витримку від 1/500 с для чіткого руху.',
          ],
          s1b: [
            '8–12 метрів дистанції до строкатого фону',
            'Витримка 1/500 с для фіксації кроку',
            'Погляд трохи повз об’єктив додає невимушеності',
          ],
          s2h: 'Сусідні вулиці замість головних площ',
          s2p: [
            'За один квартал від центральних площ та сама архітектура майже без натовпу.',
          ],
          faq1q: 'Яка витримка потрібна для портрета в русі?',
          faq1a: 'Від 1/500 секунди, щоб крок та одяг залишалися різкими.',
          faq2q: 'Як прибрати яскраві вивіски позаду?',
          faq2a: 'Змініть точку зйомки на два кроки вбік, перекривши вивіску темнішим фасадом.',
        },
        ar: {
          excerpt: 'ثلاث حركات مشي بسيطة تزيل التوتر أمام الكاميرا وتحول ازدحام الشارع إلى خلفية ناعمة.',
          heroAlt: 'بورتريه شارع طبيعي أثناء المشي مع عزل ناعم للخلفية الحضرية',
          intro: 'المشي الهادئ بمحاذاة الخطوط المعمارية يمنح ثقة طبيعية أفضل بكثير من الوقوف الجامد.',
          s1h: 'المسافة أهم من فتحة العدسة وحدها',
          s1p: [
            'ترك 8 إلى 12 متراً بين الشخص وواجهات المتاجر ينعّم الخلفية بشكل أكثر طبيعية من الاقتراب من الجدار.',
            'استخدم سرعة غالق 1/500 ثانية لتجميد الحركة بوضوح.',
          ],
          s1b: [
            'مسافة 8–12 متراً عن الخلفية المزدحمة',
            'سرعة غالق 1/500 ثانية لحدة الحركة',
            'النظر بجانب العدسة قليلاً يعطي تعبيراً طبيعياً',
          ],
          s2h: 'اختيار الشوارع الجانبية الهادئة',
          s2p: [
            'الشوارع المتفرعة عن الساحات الرئيسية تمنح نفس الطابع المعماري مع هدوء أكبر.',
          ],
          faq1q: 'ما سرعة الغالق المناسبة لتصوير المشي في الشارع؟',
          faq1a: 'سرعة 1/500 ثانية أو أسرع تضمن حدة الخطوات والملابس.',
          faq2q: 'كيف نتجنب اللافتات المضيئة خلف الرأس؟',
          faq2a: 'الانتقال خطوتين جانباً يضع واجهة حجرية هادئة بدلاً من اللافتات.',
        },
      }
    ),
  },
  {
    topicId: 'rainy-overcast-city-mood',
    category: 'street-portraits',
    image: '/images/rainy-city-reflections.webp',
    cityTag: 'Düsseldorf',
    locales: makePortraitArticle(
      {
        de: 'regen-bewoelkt-stadt-fotografie-spiegelungen',
        en: 'rainy-overcast-city-photography-reflections',
        tr: 'yagmurlu-kapali-havada-sehir-fotografciligi',
        ru: 'dozhd-i-pasmurnaya-pogoda-v-gorodskoy-semke',
        uk: 'doshch-ta-pohmura-pogoda-u-miskiy-zyomtsi',
        ar: 'al-taswir-al-hadari-fi-al-matar-wal-taqs-al-ghaim',
      },
      {
        de: 'Regen & bedeckter Himmel: Warum Schmuddelwetter die Stadt veredelt',
        en: 'Rain & Overcast Skies: Why Moody Weather Elevates City Photos',
        tr: 'Yağmurlu ve Kapalı Havada Şehir Çekimi: Yansımalar ve Yumuşak Işık',
        ru: 'Дождь и пасмурное небо: как непогода улучшает городские кадры',
        uk: 'Дощ і похмуре небо: як негода робить міські фото виразнішими',
        ar: 'المطر والسماء الغائمة: كيف ترفع الأجواء الممطرة جودة صور المدينة',
      },
      {
        de: 'Stadtfotografie bei Regen & Wolken: Licht-Guide',
        en: 'Rainy & Overcast City Photography Guide',
        tr: 'Yağmurlu Havada Şehir Fotoğrafçılığı Rehberi',
        ru: 'Городская съемка в дождь и пасмурную погоду',
        uk: 'Міська зйомка в дощ і похмуру погоду',
        ar: 'دليل التصوير الحضري في المطر والطقس الغائم',
      },
      {
        de: 'Warum geschlossene Wolkendecken wie riesige Softboxen wirken und wie nasser Asphalt Schaufensterlicht in Tiefe verwandelt.',
        en: 'Why overcast skies act as giant softboxes and how wet city pavement turns storefront neon into rich urban depth.',
        tr: 'Kapalı gökyüzünün dev bir softbox gibi cildi nasıl yumuşattığı ve ıslak asfaltın şehir ışıklarını nasıl derinleştirdiği.',
        ru: 'Почему облачное небо работает как гигантский софтбокс и как мокрый асфальт превращает свет витрин в глубину кадра.',
        uk: 'Чому суцільна хмарність працює як гігантський софтбокс і як мокрий асфальт перетворює світло вітрин на глибину кадру.',
        ar: 'كيف تعمل السماء الغائمة كوحدة إضاءة ناعمة عملاقة وكيف يحول الأسفلت المبلل أضواء المدينة إلى عمق بصري.',
      },
      [
        { label: 'DWD — Bewölkung & Niederschlagsradar Deutschland', url: 'https://www.dwd.de/' },
        { label: 'Duesseldorf.de — MedienHafen Architektur', url: 'https://www.duesseldorf.de/' },
      ],
      {
        de: {
          excerpt: 'Bedeckter Himmel eliminiert harte Augenschatten und macht nasse Straßen zum zweiten Himmel für urbane Porträts.',
          heroAlt: 'Nasser Asphalt mit warmen Schaufenster-Spiegelungen bei Regen in der Innenstadt',
          intro: 'Viele verschieben Stadtshootings bei grauem Himmel – dabei bietet genau dieses Wetter gleichmäßiges, weiches Licht aus allen Richtungen und spiegelnden Asphalt.',
          s1h: 'Die Wolkendecke als kostenlose Softbox',
          s1p: [
            'Ohne direktes Mittagslicht entfallen harte Schlagschatten unter Augen und Nase. Hauttöne und dunkle Architekturstrukturen lassen sich sauber in einer einzigen Belichtung erfassen.',
            'Positionieren Sie Ihr Motiv unter einer überdachten Passage oder Glasarkade mit Blick nach draußen – so bleibt Kleidung trocken, während weiches Licht von vorn einfällt.',
          ],
          s1b: [
            'Überdachte Passagen und U-Bahn-Eingänge als trockener Lichtrahmen',
            'Tiefer Kamerastandpunkt über Pfützen für symmetrische Spiegelungen',
            'Weißabgleich auf „Bewölkt“ (ca. 6000 K) gegen kalten Blaustich',
          ],
          s2h: 'Farbakzente in grauen Städten',
          s2p: [
            'Gerade bei grauem Regenwetter leuchten warme Schaufenster, Ampellichter und gedeckte Terrakotta-Töne doppelt intensiv auf nassem Stein.',
          ],
          faq1q: 'Welcher Weißabgleich empfiehlt sich bei Regenwetter?',
          faq1a: 'Stellen Sie etwa 5800–6200 Kelvin („Bewölkt“) ein oder fotografieren Sie in RAW, damit Hauttöne nicht zu kühl ausfallen.',
          faq2q: 'Wie schützt man die Kamera unterwegs ohne großen Aufwand?',
          faq2a: 'Eine Streulichtblende hält Tropfen von der Frontlinse fern; ein einfaches Mikrofasertuch und ein kompakter Klarsicht-Regenschutz reichen meist aus.',
        },
        en: {
          excerpt: 'Overcast clouds erase harsh eye shadows while wet streets turn storefront lights into a second glowing canvas.',
          heroAlt: 'Wet city pavement reflecting warm shopfront lights during light evening rain',
          intro: 'Grey German skies are actually a gift for urban photography: zero harsh overhead shadows and saturated reflections across wet stone.',
          s1h: 'Using Cloud Cover as a Giant Softbox',
          s1p: [
            'Diffused overcast light wraps smoothly around facial features and preserves shadow detail in dark architectural facades.',
            'Stand just inside an open arcade or glass canopy facing the street to stay dry while receiving directional soft daylight.',
          ],
          s1b: [
            'Use open stone arcades for dry, directional soft front light',
            'Lower camera angle close to puddles for crisp reflections',
            'Set white balance near 6000K to keep skin tones natural',
          ],
          s2h: 'Warm Storefront Contrast Against Cool Rain',
          s2p: [
            'Warm café windows and terracotta accents pop vividly against cool blue-grey wet cobblestones.',
          ],
          faq1q: 'What white balance works best on overcast rainy days?',
          faq1a: 'Shoot RAW or dial in 5800–6200K (Cloudy) so skin tones retain warmth.',
          faq2q: 'How can you keep lenses dry in light city rain?',
          faq2a: 'Attach a lens hood to block droplets and keep a microfiber cloth ready inside a coat pocket.',
        },
        tr: {
          excerpt: 'Kapalı bulutların sert gölgeleri nasıl sildiği ve ıslak asfaltın şehir ışıklarını nasıl ikinci bir tuvale dönüştürdüğü.',
          heroAlt: 'Akşam yağmurunda sıcak vitrin ışıklarını yansıtan ıslak şehir kaldırımı',
          intro: 'Birçok kişi kapalı havalarda çekimi erteler; oysa bulutlu gökyüzü sert göz altı gölgelerini yok eden dev bir softbox görevi görür.',
          s1h: 'Dev Softbox Olarak Bulutlu Gökyüzü',
          s1p: [
            'Dağınık ışık yüz hatlarını yumuşatır ve koyu bina cephelerindeki detayları kaybetmeden tek pozlamada dengeli sonuç verir.',
            'Üstü kapalı pasaj girişlerinde durarak ıslanmadan sokaktan gelen yönlü yumuşak ışığı kullanabilirsiniz.',
          ],
          s1b: [
            'Pasaj ve kemer altlarını kuru ışık çerçevesi olarak kullanın',
            'Su birikintilerinde simetrik yansıma için kamerayı alçaltın',
            'Soğuk mavi sapmayı önlemek için beyaz dengesini ~6000K yapın',
          ],
          s2h: 'Gri Havada Sıcak Vitrin Kontrastı',
          s2p: [
            'Yağmurlu gri tonlar arasında sıcak kafe ışıkları ve terrakotta kıyafetler ıslak taş zeminde çok daha güçlü parlar.',
          ],
          faq1q: 'Yağmurlu havalarda hangi beyaz dengesi kullanılmalı?',
          faq1a: 'RAW çekim veya yaklaşık 5800–6200K (Bulutlu) ayarı cilt tonlarının soğumasını engeller.',
          faq2q: 'Hafif yağmurda lensi pratik şekilde nasıl koruruz?',
          faq2a: 'Parasoley (lens hood) ön cama damla gelmesini büyük ölçüde önler; yanınızda küçük bir mikrofiber bez bulundurun.',
        },
        ru: {
          excerpt: 'Как облака убирают резкие тени и почему мокрый асфальт удваивает глубину городских огней.',
          heroAlt: 'Мокрый городской тротуар с теплыми отражениями витрин в вечерний дождь',
          intro: 'Пасмурная погода идеально подходит для города: мягкий рассеянный свет и блестящие отражения на мокрой брусчатке.',
          s1h: 'Облака как гигантский софтбокс',
          s1p: [
            'Отсутствие жестких теней упрощает работу с портретом и архитектурой.',
            'Снимайте из-под крытых галерей и арок, оставляя модель в направленном свете улицы.',
          ],
          s1b: [
            'Арки и галереи для защиты от капель',
            'Низкий ракурс у луж для отражений',
            'Баланс белого около 6000K для естественной кожи',
          ],
          s2h: 'Теплый свет витрин против серого неба',
          s2p: [
            'Теплые огни кафе на фоне мокрого камня создают живой цветовой контраст.',
          ],
          faq1q: 'Какой баланс белого выбрать в пасмурную погоду?',
          faq1a: 'Около 5800–6200K («Облачно») или съемка в RAW.',
          faq2q: 'Как защитить объектив от моросящего дождя?',
          faq2a: 'Наденьте бленду и держите под рукой салфетку из микрофибры.',
        },
        uk: {
          excerpt: 'Як суцільні хмари прибирають жорсткі тіні, а вологий асфальт перетворює вогні вітрин на глибину кадру.',
          heroAlt: 'Мокра міська бруківка з теплими відображеннями вітрин під час вечірнього дощу',
          intro: 'Похмура погода дає міському фотографу м’яке світло без різких тіней та виразні віддзеркалення на мокрому камені.',
          s1h: 'Хмарне небо як природний софтбокс',
          s1p: [
            'Розсіяне світло рівномірно окреслює обличчя й деталі фасадів.',
            'Знімайте з-під критих арок чи пасажів, спрямовуючи світло вулиці спереду.',
          ],
          s1b: [
            'Арки та переходи як сухий захист',
            'Низький ракурс біля калюж для симетрії',
            'Баланс білого ~6000K для теплих тонів шкіри',
          ],
          s2h: 'Контраст теплих вітрин у дощовий вечір',
          s2p: [
            'Вогні кафе на мокрій бруківці підкреслюють атмосферу європейського міста.',
          ],
          faq1q: 'Який баланс білого краще обрати під час дощу?',
          faq1a: 'Приблизно 5800–6200K («Хмарно») або зйомка в RAW.',
          faq2q: 'Як захистити оптику під дрібним дощем?',
          faq2a: 'Використовуйте бленду для захисту передньої лінзи від крапель.',
        },
        ar: {
          excerpt: 'كيف تمحو الغيوم الظلال القاسية ويحول الأسفلت المبلل أضواء المتاجر إلى عمق فني.',
          heroAlt: 'رصيف مدينة مبلل يعكس أضواء الواجهات الدافئة أثناء مطر مسائي خفيف',
          intro: 'السماء الغائمة تمنح إضاءة ناعمة ومتساوية تلغي الظلال القاسية وتضيف انعكاسات غنية على الأرضيات الرطبة.',
          s1h: 'الغيوم كوحدة إضاءة ناعمة مجانية',
          s1p: [
            'يحافظ الضوء المنتشر على تفاصيل البشرة والعمارة في تعريض واحد متوازن.',
            'قف تحت الممرات المسقوفة باتجاه الشارع للبقاء جافاً مع إضاءة أمامية ناعمة.',
          ],
          s1b: [
            'استخدام الممرات المغطاة كإطار إضاءة جاف',
            'زاوية تصوير منخفضة فوق البرك المائية',
            'ضبط توازن اللون الأبيض قرب 6000K',
          ],
          s2h: 'تباين الأضواء الدافئة في الأجواء الرمادية',
          s2p: [
            'تبرز أضواء المقاهي الدافئة بقوة أكبر على الحجر المبلل.',
          ],
          faq1q: 'ما هو توازن اللون الأبيض الأنسب في الطقس الغائم؟',
          faq1a: 'نطاق 5800–6200 كلفن أو التصوير بصيغة RAW.',
          faq2q: 'كيف نحمي العدسة أثناء المطر الخفيف؟',
          faq2a: 'استخدم واقي العدسة (Hood) لحجب القطرات عن الزجاج الأمامي.',
        },
      }
    ),
  },
];
