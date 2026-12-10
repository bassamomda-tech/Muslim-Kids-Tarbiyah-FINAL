/* rasm-7-data.js — «مساجدُ وعمارة» · book 7 of the «رسمٌ وتلوين» series (level 3, ages 7–10).
   Facts about the mosques are short and general; every one is to be checked before printing (plan §7, book 7).
   No people in the architecture pictures; the Prophet's Mosque only from outside; the Dome of the Rock shown as part of Al-Aqsa. */
(function () {
  var LN = ' Medium detail, clean black outlines, no people, no writing or calligraphy anywhere (leave panels and friezes plain).';
  function m(k, title, city, info, pic, hero) { return { k: k, t: 'color', title: title, cap: title + ' — ' + city, hero: hero || 'يوسف', say: 'سافرنا إلى ' + city + '! لوّنْ هذا المسجد، واقرأْ عنه.', info: info, pic: pic + LN }; }
  function part(k, title, say, info, pic) { return { k: k, t: 'color', title: title, hero: 'مريم', say: say, info: [info], lines: 1, pic: pic + LN }; }
  window.RASM_BOOK = {
    no: 7, level: 3, slug: 'masajid', art: 'art/rasm-07/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'مساجدُ وعمارة', sub: 'ألوّنُ المساجدَ الثلاثةَ ومساجدَ العالم، وأتعلّمُ أجزاءَ المسجد، ثمّ أكونُ المعماريّ — مع يوسفَ ومريم',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ٧ · المستوى ٣: النجوم (٧–١٠ سنوات)',
    ages: '٧ – ١٠', heroes: ['يوسف', 'مريم'], corner: 'القدس والأمة', certAyah: 'jinn18',
    coverPic: 'YUSUF (9) and MARYAM (7, full hijab) sit at a big table covered with drawings of mosques: YUSUF uses a ruler and a compass to draw a dome, MARYAM colours a picture of an arch; behind them a big window shows a skyline of different mosque domes and minarets (a square minaret, a round one, a spiral one). Leave the top third calm for the title. No writing anywhere.',
    levelNote: 'معلوماتٌ قصيرةٌ يقرؤها الطفلُ بنفسِه، وصورٌ بتفاصيلَ متوسّطة، وأنشطةُ رسمٍ هندسيّ بالمسطرةِ والشبكة.',
    fmx: {
      aims: ['أن يعرفَ الطفلُ المساجدَ الثلاثةَ وفضلَها.', 'أن يتعرّفَ مساجدَ مشهورةً في بلادِ المسلمين.', 'أن يعرفَ أجزاءَ المسجدِ وأسماءَها.', 'أن يرسمَ القبابَ والأقواسَ والمآذنَ بالشبكةِ والنقاط.', 'أن يحبَّ المسجدَ ويعتزَّ بحضارةِ أمّتِه.'],
      bookP: ['يتعرّفُ الطفلُ في هذا الكتابِ <b>المساجدَ الثلاثة</b> التي تُشَدُّ إليها الرحال، ثمّ يسافرُ إلى <b>عشرةِ مساجدَ حول العالم</b>، ويتعلّمُ <b>أجزاءَ المسجد</b>، ثمّ يصيرُ <b>معماريًّا</b> يرسمُ القبّةَ والقوسَ والمئذنةَ ويصمّمُ مسجدَ حيِّه.'],
      why: [{ h: 'المساجدُ بيوتُ الله', ev: { key: 'jinn18' }, p: ['بنى المسلمون مساجدَهم في كلِّ بلدٍ بموادِّه وطرازِه: بالحجرِ والرخامِ والطين والخشب. فاختلفت الأشكال، واتّحدت القبلة. ونحن نلوّنُها لنحبَّها ونعرفَ تاريخَ أمّتِنا. والمعلوماتُ مختصرةٌ عامّة، تُراجَعُ قبلَ الطباعة.'] }],
      imprintNote: 'معلوماتُ المساجدِ مختصرةٌ من مراجعَ عامّة.',
      say: [['يوسف', 'سأكونُ معماريًّا!'], ['مريم', 'أحبُّ الأقواسَ والزخارف!']]
    },
    sections: [
      { key: 'thalatha', title: 'المساجدُ الثلاثة', icon: '🕋', color: '#0E6B53', hero: 'يوسف', tagline: 'الحرام، والنبويّ، والأقصى',
        guide: 'ثلاثةُ مساجدَ لها فضلٌ عظيم: المسجدُ الحرامُ في مكّة، والمسجدُ النبويُّ في المدينة، والمسجدُ الأقصى في القدس. لوّنْها، واقرأْ عن كلٍّ منها.',
        does: ['تلوينُ المساجدِ الثلاثة', 'قراءةُ معلومةٍ عن كلٍّ منها'], skills: ['التلوين', 'المعرفة', 'حبّ المساجد'],
        pages: [
          { k: 'haram', t: 'color', title: 'المسجدُ الحرام', hero: 'يوسف', say: 'هذه الكعبةُ في وسطِ المسجدِ الحرام، وإليها نتّجهُ في صلاتِنا. لوّنْها.', ev: { key: 'quraysh3' },
            info: ['في مكّةَ المكرّمة، وفي وسطِه الكعبةُ المشرّفة، قبلةُ المسلمين.', '«لا تُشَدُّ الرِّحالُ إلّا إلى ثلاثةِ مساجد: المسجدِ الحرام، ومسجدِ الرسولِ ﷺ، والمسجدِ الأقصى» — رواه البخاري (١١٨٩) ومسلم (١٣٩٧).'],
            pic: 'The Kaaba (a simple cube with a band around the upper part left PLAIN, no calligraphy) in the middle of the open courtyard of the Sacred Mosque, the white marble floor, the surrounding arcades and several tall minarets around; seen from a high angle.' + LN },
          { k: 'nabawi', t: 'color', title: 'المسجدُ النبويّ', hero: 'مريم', say: 'هذا المسجدُ النبويُّ في المدينةِ المنوّرة، من الخارج. لوّنِ القبّةَ والمآذن.', ev: { t: '«صلاةٌ في مسجدي هذا خيرٌ من ألفِ صلاةٍ فيما سواه، إلّا المسجدَ الحرام».', ref: 'رواه البخاري (١١٩٠) ومسلم (١٣٩٤)' },
            info: ['في المدينةِ المنوّرة، بناه النبيُّ ﷺ مع أصحابِه بعد الهجرة، ثمّ وُسِّعَ مرّاتٍ كثيرة.'],
            pic: 'The Prophet\'s Mosque in Madinah seen from OUTSIDE only: the large courtyard with big folded umbrella-canopies, tall minarets and the famous dome on the roof, arches along the walls, palm trees.' + LN },
          { k: 'aqsa', t: 'color', title: 'المسجدُ الأقصى', hero: 'يوسف', say: 'الأقصى هو المسجدُ كلُّه بساحاتِه، وفيه المسجدُ القِبليّ وقبّةُ الصخرة. لوّنْهما.', ev: { key: 'isra1' },
            info: ['في القدس. «المسجدُ الأقصى» هو كلُّ ما داخلَ السور: المسجدُ القِبليُّ ذو القبّةِ الرماديّة، وقبّةُ الصخرةِ الذهبيّة، والساحاتُ والأشجار.'],
            pic: 'The Al-Aqsa Mosque compound in Jerusalem seen from the Mount of Olives: the wide walled compound with olive and cypress trees, the Qibli mosque with its grey dome at the south end, and the Dome of the Rock (octagonal building with a large round dome) on its raised platform; the old city wall in front.' + LN }
        ] },
      { key: 'alam', title: 'مساجدُ حول العالم', icon: '🌍', color: '#2E86C1', hero: 'مريم', tagline: 'عشرةُ مساجد من عشرِ مدن',
        guide: 'بنى المسلمون مساجدَ جميلةً في كلِّ بلد: من الأندلسِ إلى الصين، ومن مالي إلى إندونيسيا. سافرْ معي، ولوّنْ كلَّ مسجد!',
        does: ['تلوينُ عشرةِ مساجد مشهورة', 'معرفةُ مدينةِ كلِّ مسجدٍ ومعلومةٍ عنه'], skills: ['التلوين', 'الجغرافيا', 'الحضارة'],
        pages: [
          m('qurtuba', 'جامعُ قرطبة', 'قرطبة (الأندلس)', ['بُنيَ في القرنِ الثاني الهجريّ، وأشهرُ ما فيه غابةٌ من الأعمدةِ عليها أقواسٌ مزدوجةٌ مخطّطةٌ بالأحمرِ والأبيض.'], 'The interior of the Great Mosque of Cordoba: a forest of columns carrying double-tier horseshoe arches with striped voussoirs, seen in perspective.', 'مريم'),
          m('qayrawan', 'جامعُ القيروان', 'القيروان (تونس)', ['من أقدمِ مساجدِ المغرب، أسّسه عقبةُ بنُ نافع، ومئذنتُه مربّعةٌ ضخمةٌ من ثلاثِ طبقات.'], 'The Great Mosque of Kairouan: a big courtyard surrounded by arcades and a massive square three-tier minaret, a ribbed dome.'),
          m('sultan', 'جامعُ السلطان أحمد', 'إسطنبول (تركيا)', ['له ستُّ مآذنَ رفيعة، وقبابٌ كثيرةٌ متدرّجة، ويُسمّى «الجامعَ الأزرق» لبلاطِه الأزرقِ من الداخل.'], 'The Sultan Ahmed Mosque in Istanbul: a cascade of domes and half-domes rising to a big central dome, six slender pencil minarets, a courtyard in front.', 'مريم'),
          m('zayed', 'جامعُ الشيخ زايد', 'أبوظبي (الإمارات)', ['من أكبرِ مساجدِ العالم، قبابُه بيضاءُ من الرخام، وحولَه بِرَكُ ماءٍ تعكسُ أعمدتَه.'], 'The Sheikh Zayed Grand Mosque in Abu Dhabi: many white domes, four tall minarets at the corners, rows of columns with palm-shaped tops, reflecting pools in front.'),
          m('hasan', 'جامعُ الحسن الثاني', 'الدار البيضاء (المغرب)', ['بُنيَ على شاطئِ المحيطِ الأطلسيّ، ومئذنتُه المربّعةُ من أطولِ المآذنِ في العالم، مزيّنةٌ بالزليج.'], 'The Hassan II Mosque in Casablanca on the edge of the ocean: a very tall square minaret decorated with simple geometric tile panels, arches, waves of the sea at its foot.', 'مريم'),
          m('jenne', 'الجامعُ الكبيرُ في جِنّي', 'جِنّي (مالي)', ['أكبرُ بناءٍ من الطينِ في العالم، وفي جدرانِه أخشابٌ بارزة، ويجدّدُ أهلُ المدينةِ طينَه كلَّ عامٍ معًا.'], 'The Great Mosque of Djenné in Mali: a large building made of mud brick with three tower-like minarets, rounded pinnacles and rows of wooden beams sticking out of the walls, a market square in front without people.'),
          m('xian', 'المسجدُ الكبيرُ في شيان', 'شيان (الصين)', ['بُنيَ على طرازِ البيوتِ الصينيّة: ساحاتٌ وحدائقُ وبواباتٌ خشبيّةٌ بأسقفٍ منحنية، ومئذنتُه برجٌ خشبيٌّ صغير.'], 'The Great Mosque of Xi\'an in China: courtyards with gardens, carved wooden gateways and pavilions with curved tiled roofs in Chinese style, a small wooden tower used as minaret, stone paths; no statues and no other religious symbols.', 'مريم'),
          m('badshahi', 'جامعُ بادشاهي', 'لاهور (باكستان)', ['مبنيٌّ من الحجرِ الرمليِّ الأحمر، وله أربعُ مآذنَ كبيرةٌ في زواياه، وثلاثُ قبابٍ من الرخامِ الأبيض.'], 'The Badshahi Mosque in Lahore: a huge courtyard, the prayer hall with three white bulbous domes, four tall octagonal corner minarets, big arched gateway.'),
          m('istiqlal', 'مسجدُ الاستقلال', 'جاكرتا (إندونيسيا)', ['أكبرُ مسجدٍ في جنوبِ شرقِ آسيا، قبّتُه الكبيرةُ كرةٌ بيضاءُ فوقَ مبنًى واسع، ومئذنتُه واحدةٌ عالية.'], 'The Istiqlal Mosque in Jakarta: a large modern building with one big round white dome on a square hall, one tall single minaret, tropical palm trees.', 'مريم'),
          m('faisal', 'مسجدُ فيصل', 'إسلام آباد (باكستان)', ['شكلُه يشبهُ خيمةَ الصحراء، وله أربعُ مآذنَ رفيعةٌ كأقلامِ الرصاص، عند سفحِ الجبال.'], 'The Faisal Mosque in Islamabad: a tent-shaped prayer hall with sloping triangular roofs, four very slender pencil-like minarets at the corners, green hills behind.')
        ] },
      { key: 'ajza', title: 'أجزاءُ المسجد', icon: '🧱', color: '#8E5A2B', hero: 'مريم', tagline: 'القبّةُ والمئذنةُ والمحرابُ والمنبر…',
        guide: 'لكلِّ جزءٍ في المسجدِ اسمٌ ووظيفة. لوّنْ كلَّ جزء، واكتبْ اسمَه على السطر، ثمّ صِلْ كلَّ صورةٍ باسمِها.',
        does: ['تلوينُ ثمانيةِ أجزاءٍ من المسجد', 'كتابةُ اسمِ كلِّ جزء', 'صِلِ الصورةَ باسمِها'], skills: ['المفردات', 'الملاحظة', 'الكتابة'],
        pages: [
          part('qubba', 'القبّة', 'القبّةُ سقفٌ مستديرٌ عالٍ. لوّنْها، واكتبِ اسمَها.', 'القبّةُ تجعلُ المكانَ واسعًا عاليًا، وتحملُ الصوتَ في المسجد.', 'A single large mosque dome on an octagonal drum with small arched windows around it, a crescent finial on top, seen alone.'),
          part('maadhin', 'أشكالُ المآذن', 'هذه ثلاثُ مآذن: مربّعة، وأسطوانيّة، وملويّة. لوّنْها.', 'المئذنةُ مكانٌ عالٍ للأذان. منها المربّعةُ كمئذنةِ القيروان، والأسطوانيّةُ الرفيعة، والملويّةُ الحلزونيّةُ كملويّةِ سامرّاء.', 'Three minarets side by side: a massive square tiered minaret, a slender round cylindrical minaret with a balcony, and a spiral ramp minaret like the Malwiya of Samarra.'),
          part('mihrab', 'المحراب', 'المحرابُ يدلُّنا على القبلة. لوّنْه.', 'المحرابُ تجويفٌ في جدارِ القبلة، يقفُ أمامَه الإمام.', 'A decorated mihrab niche in a qibla wall: a pointed arch with geometric borders and a hanging lamp in front, no calligraphy.'),
          part('minbar', 'المنبر', 'المنبرُ درجٌ يقفُ عليه الخطيبُ يومَ الجمعة. لوّنْه.', 'المنبرُ درجٌ من خشبٍ يخطبُ عليه الإمامُ يومَ الجمعة، في أعلاه مقعدٌ صغير.', 'A carved wooden minbar with a staircase of steps, a small arched door at the bottom, geometric lattice side panels and a small dome-shaped canopy at the top.'),
          part('aqwas', 'الأقواس', 'هذان قوسان: حدوةُ الفرس، والمدبّب. لوّنْهما.', 'قوسُ حدوةِ الفرسِ يكثرُ في الأندلسِ والمغرب، والقوسُ المدبّبُ يلتقي في رأسٍ حادّ.', 'Two big arches side by side on columns: a horseshoe arch with striped voussoirs on the right and a pointed arch on the left.'),
          part('muqarnas', 'المقرنصات', 'المقرنصاتُ زخرفةٌ كخلايا النحلِ في السقف. لوّنْها.', 'المقرنصاتُ طبقاتٌ صغيرةٌ متدرّجةٌ في الأقواسِ والقباب، تشبهُ خلايا النحل.', 'A muqarnas half-dome over an entrance seen from below: many small honeycomb-like niches arranged in stepped tiers.'),
          part('mashrabiya', 'المشربيّة', 'المشربيّةُ نافذةٌ من خشبٍ مشبّك. لوّنْها.', 'المشربيّةُ نافذةٌ خشبيّةٌ مخرّمة، تُدخلُ الهواءَ والضوءَ وتحفظُ مَن في الداخل.', 'A projecting wooden mashrabiya window with a fine lattice of turned wood and small geometric star panels, on a stone wall.'),
          part('sahn', 'الفناءُ والنافورة', 'الفناءُ ساحةٌ مكشوفة، وفي وسطِها نافورةُ الوضوء. لوّنْها.', 'الفناءُ ساحةٌ مكشوفةٌ في المسجد، وتكونُ فيه نافورةٌ أو ميضأةٌ للوضوء.', 'A mosque courtyard surrounded by arcades, an octagonal ablution fountain with a small dome in the middle, a tree in a corner.'),
          { t: 'act', k: 'match', title: 'صِلِ الجزءَ باسمِه', hero: 'يوسف', say: 'صِلْ كلَّ صورةٍ باسمِ الجزء.', left: ['qubba', 'mihrab', 'minbar', 'aqwas', 'mashrabiya', 'sahn'].map(function (r) { return { ref: r, hide: 1 }; }),
            right: ['القبّة', 'المحراب', 'المنبر', 'الأقواس', 'المشربيّة', 'الفناءُ والنافورة'], show: [4, 1, 5, 0, 3, 2] }
        ] },
      { key: 'muhandis', title: 'أنا المعماريّ', icon: '📐', color: '#6C4AB6', hero: 'يوسف', tagline: 'أرسمُ القبّةَ والقوسَ والمئذنة',
        guide: 'الآنَ أنت المعماريّ! أكمِلْ نصفَ القبّة، وارسمِ المئذنة، وانقلِ القبّةَ بالشبكة، وصِلِ النقاطَ لتظهرَ القوس، ثمّ صمّمْ مسجدَ حيِّك.',
        does: ['أكملِ النصف، وأكملِ المشهد', 'انقلْ بالشبكة، وصِلِ النقاط', 'ارسمْ مئذنةً خطوةً خطوة', 'صمّمْ مسجدَ حيِّك'], skills: ['التماثل', 'النقل بالشبكة', 'التصميم', 'الهندسة'],
        pages: [
          { t: 'half', title: 'أكمِلْ نصفَ القبّة', hero: 'يوسف', say: 'القبّةُ متماثلة: ارسمْ نصفَها الأيسرَ كالمرآة.', pic: 'One large onion-shaped mosque dome on a drum with arched windows, a crescent finial, perfectly left-right symmetrical, centred, filling the frame, plain background.' + LN },
          { t: 'scene', title: 'أكمِلِ المئذنة', hero: 'مريم', say: 'بُنيَ نصفُ المئذنةِ فقط! أكمِلْها إلى الأعلى بشرفةٍ وقبّةٍ صغيرة.', ask: 'ارسمْ بقيّةَ المئذنة، ثمّ لوّن.', pic: 'A mosque with a dome on the right; on the left only the LOWER HALF of a minaret is built (it stops halfway with a flat top), and the whole sky above it is completely empty white.' + LN },
          { t: 'grid', title: 'انقلِ القبّةَ بالشبكة', hero: 'يوسف', say: 'انظرْ إلى كلِّ مربّعٍ في الصورة، وارسمْ ما فيه في المربّعِ نفسِه من الشبكةِ الفارغة.', n: 6, pic: 'A very simple bold outline drawing of a mosque dome on a short drum with three arched windows and a crescent on top, centred on plain white, nothing else.' },
          { t: 'dots', title: 'صِلِ النقاط: القوس', hero: 'مريم', say: 'صِلِ النقاطَ من ١ إلى ١٣ ليظهرَ قوسُ الباب.', shape: 'arch', box: [26, 34, 48, 52], pic: 'The stone front wall of a mosque with two small windows high up and steps at the bottom; in the CENTRE of the wall there is a large completely empty white area where the door should be (the child will draw the arch with dots).' + LN },
          { t: 'steps', title: 'ارسمْ مئذنةً خطوةً خطوة', hero: 'يوسف', say: 'اتبعِ الخطوات الستّ، ثمّ ارسمْ مئذنتَك.', ask: 'أين تبني مئذنتَك؟ ارسمْ حولَها المسجد.', pic: 'A step-by-step drawing guide of a minaret in SIX panels arranged 3 columns × 2 rows, separated by thin lines; panel 1 (top-RIGHT) shows only a tall rectangle base, each next panel (moving LEFT along the top row, then the bottom row from right to left) adds: the balcony, the upper shaft, the small dome, the windows and decorations, and panel 6 (bottom-LEFT) is the finished minaret with a crescent on top. Same size and position in every panel.' },
          { t: 'scene', title: 'صمّمْ مسجدَ حيِّك', hero: 'مريم', say: 'هذه أرضٌ فارغةٌ في حيِّنا. صمّمْ عليها مسجدًا: قبّةً ومئذنةً وبابًا وحديقة.', ask: 'كم قبّةً لمسجدِك؟ وكم مئذنة؟ ارسمْه، ثمّ سمِّه.', lines: 1, ev: { t: '«مَن بنى مسجدًا يبتغي به وجهَ الله، بنى اللهُ له مثلَه في الجنّة».', ref: 'رواه البخاري (٤٥٠) ومسلم (٥٣٣)' },
            pic: 'An empty plot of land in a neighbourhood: houses and trees on both sides, a pavement and a street in front, and a big completely EMPTY area in the middle of the plot and the sky above it (the child designs the mosque there).' + LN }
        ] }
    ],
    spot: { n: 5, title: 'فناءُ المسجد', pic: 'A mosque courtyard with arcades, an ablution fountain, a minaret, two trees, doves on the ground, no people.',
      diffs: ['one arch of the arcade is missing', 'the minaret has no balcony', 'one dove fewer', 'the fountain has no small dome', 'one tree has fewer leaves'] },
    backKeys: ['aqsa', 'qurtuba', 'jenne', 'mihrab'],
    blurb: 'رحلةٌ ملوّنةٌ في عمارةِ المساجد: يلوّنُ طفلُك المسجدَ الحرامَ والمسجدَ النبويَّ والمسجدَ الأقصى، ثمّ عشرةَ مساجدَ من الأندلسِ إلى إندونيسيا مع معلومةٍ عن كلٍّ منها، ويتعلّمُ أجزاءَ المسجد، ثمّ يصيرُ معماريًّا: يكملُ القبّة، وينقلُ بالشبكة، ويصمّمُ مسجدَ حيِّه.',
    bullets: ['٢٨ صفحةَ نشاط في ٤ أقسام', 'المساجدُ الثلاثة وعشرةُ مساجد حول العالم', 'أجزاءُ المسجد بأسمائها', 'شبكة، ونقاط، ونصف، وخطوة خطوة', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
