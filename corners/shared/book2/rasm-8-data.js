/* rasm-8-data.js — «زخارفُ ونقوش» · book 8 of the «رسمٌ وتلوين» series (level 3, ages 7–10).
   Section A and D are drawn entirely by code (exact geometry, hollow calligraphy from the font) — merged from
   Activities/coloring-scenes.js and extended. Allah's name is never put in a hollow colouring phrase. */
(function () {
  var LN = ' Medium detail, clean black outlines on white, no people, no animals, no writing or calligraphy anywhere.';
  function ara(k, title, say, pic) { return { k: k, t: 'color', title: title, hero: 'مريم', say: say, pic: 'An arabesque (islimi) panel made only of interlacing leaves, scrolling vines, buds and split palmettes, no animals, no faces: ' + pic + LN }; }
  function ob(k, title, say, pic) { return { k: k, t: 'color', title: title, hero: 'يوسف', say: say, pic: pic + LN }; }
  function des(title, say, pic, ask, motifs) { return { t: 'design', title: title, hero: 'مريم', say: say, ask: ask, motifs: motifs, pic: 'An EMPTY design template: ' + pic + ' All inner areas left completely blank for the child\'s own patterns, centred, thick clean outlines, no decoration inside.' }; }
  window.RASM_BOOK = {
    no: 8, level: 3, slug: 'zakharif', art: 'art/rasm-08/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'زخارفُ ونقوش', sub: 'الزخرفةُ الهندسيّةُ والنباتيّة، وزخارفُ بيوتِنا، ولوّنِ الخطّ، ثمّ أكونُ المصمّم — مع مريمَ ويوسف',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ٨ · المستوى ٣: النجوم (٧–١٠ سنوات)',
    ages: '٧ – ١٠', heroes: ['مريم', 'يوسف'], corner: 'أكاديمية المبدعين', certAyah: 'mulk3',
    coverPic: 'MARYAM (7, full hijab) colours a big eight-pointed-star geometric pattern on paper with coloured pencils, YUSUF (9) beside her draws a circle with a compass and a ruler; around them a brass ewer, a patterned tile, a mashrabiya window casting star-shaped light on the table. Leave the top third calm for the title. No writing anywhere.',
    levelNote: 'الأنماطُ الهندسيّةُ دقيقةٌ رسمها الكتابُ بالحساب؛ والطفلُ يحتاجُ قلمَ رصاصٍ ومسطرةً وفرجارًا بإشرافِ الكبير.',
    fmx: {
      aims: ['أن يتعرّفَ الطفلُ الزخرفةَ الهندسيّةَ والنباتيّةَ في فنِّ المسلمين.', 'أن يلاحظَ التماثلَ والتكرارَ في الأنماط.', 'أن يرسمَ نجمةً ثمانيةً بالفرجارِ والمسطرة.', 'أن يلوّنَ الخطَّ العربيَّ المفرّغ.', 'أن يصمّمَ زخارفَه بنفسِه.'],
      bookP: ['هذا أقلُّ كتبِ السلسلةِ صورًا: فـ<b>الزخارفُ الهندسيّة</b> و<b>العباراتُ المفرّغة</b> يرسمُها الكتابُ نفسُه بالحسابِ ومن الخطّ، فتأتي دقيقةً تمامًا. وفيه <b>زخارفُ نباتيّة</b> (أرابيسك)، و<b>زخارفُ في بيوتِنا</b>، وقسمُ <b>«أنا المصمّم»</b>.'],
      why: [{ h: 'لماذا الزخرفة؟', ev: { t: '«إنّ اللهَ جميلٌ يحبُّ الجمال».', ref: 'رواه مسلم (٩١)' }, p: ['زيّنَ المسلمون مساجدَهم وبيوتَهم وأدواتِهم بالأشكالِ الهندسيّةِ والأغصانِ والأوراق، وتركوا رسمَ ذواتِ الأرواح في الزخرفة. والطفلُ حين يلوّنُ النجمةَ الثمانيةَ يتعلّمُ الدقّةَ والصبرَ والتماثل.', 'ولا نضعُ اسمَ اللهِ في عبارةٍ مفرّغةٍ للتلوين؛ فنلوّنُ عباراتٍ مثل «السلامُ عليكم» و«رمضانُ كريم» و«عيدٌ مبارك».'] }],
      say: [['مريم', 'أحبُّ النجمةَ الثمانية!'], ['يوسف', 'الفرجارُ صديقي!']]
    },
    sections: [
      { key: 'handasa', title: 'الزخرفةُ الهندسيّة', icon: '✴️', color: '#2E6FB0', hero: 'يوسف', tagline: 'نجومٌ ودوائرُ وبلاطٌ بالحساب', geo: 'khatam',
        guide: 'هذه أنماطٌ رسمها الكتابُ بالمسطرةِ والفرجارِ والحساب. لوّنْها بصبر، وكرّرِ الألوانَ لتظهرَ النجوم. وفي آخرِ القسمِ ترسمُ نجمتَك بالفرجار!',
        does: ['تلوينُ ستّةِ أنماطٍ هندسيّة', 'أكمِلِ الزخرفة، وأكمِلِ الربعَ الناقص', 'ارسمْ نجمةً ثمانيةً بالفرجار'], skills: ['الهندسة', 'التماثل', 'التكرار', 'الدقّة'],
        pages: [
          { t: 'geo', pat: 'khatam', title: 'نجمةُ الخاتم', hero: 'يوسف', say: 'نجمةٌ ثمانيةٌ من مربّعين متداخلين. لوّنِ المربّعين بلونين، والنجمةَ الصغيرةَ بلونٍ ثالث.' },
          { t: 'geo', pat: 'flower', title: 'زهرةُ الأشكال', hero: 'مريم', say: 'دوائرُ متساويةٌ تتداخلُ فتصنعُ زهرة. لوّنِ البتلاتِ بلونٍ واحد.' },
          { t: 'geo', pat: 'carpet', title: 'بساطُ النجوم', hero: 'يوسف', say: 'نجومٌ تتكرّرُ كالسجّاد. لوّنْ كلَّ صفٍّ بلون، أو اصنعْ لونين متبادلين.' },
          { t: 'geo', pat: 'rosette', title: 'الزخرفةُ الدائريّة', hero: 'مريم', say: 'حلقاتٌ من البتلاتِ حولَ مركزٍ واحد. ابدأْ من الوسطِ إلى الخارج.' },
          { t: 'geo', pat: 'zellij', title: 'شريطُ الزليج', hero: 'يوسف', say: 'هذا زليجٌ كالذي في المغربِ والأندلس. لوّنِ المربّعاتِ والنجومَ بالتناوب.' },
          { t: 'geo', pat: 'girih', title: 'نجومٌ وصلبانٌ معقودة', hero: 'مريم', say: 'نجومٌ ثمانيةٌ ومعيّناتٌ بينها. لوّنِ النجومَ أوّلًا، ثمّ الأشكالَ الصغيرة.' },
          { t: 'geo', pat: 'finish', title: 'أكمِلِ الزخرفة', hero: 'يوسف', say: 'في كلِّ صفٍّ ثلاثةُ أشكالٍ كاملة، والباقي منقّط. تتبّعِ المنقّط لتكملَ الصفّ، ثمّ لوّن.' },
          { t: 'geo', pat: 'mirror', title: 'أكمِلِ الربعَ الناقص', hero: 'مريم', say: 'البلاطةُ أربعةُ أرباعٍ متماثلة. الربعُ الأعلى الأيسرُ ناقص: ارسمْه كالمرآة فوقَ الخطوطِ المنقّطة.' },
          { t: 'compass', title: 'ارسمْ نجمةً ثمانيةً بالفرجار', hero: 'يوسف', say: 'اتبعِ الخطواتِ الستّ: الخطُّ الأحمرُ هو الجديدُ في كلِّ خطوة.',
            steps: ['ثبّتِ الفرجارَ وارسمْ دائرة', 'ارسمْ قطرين متعامدين', 'ارسمْ قطرين مائلين', 'صِلِ الرؤوسَ الأربعة: مربّع', 'صِلِ الأربعةَ الأخرى: مربّعٌ ثانٍ', 'امسحِ الزائدَ ولوّنِ النجمة'] }
        ] },
      { key: 'nabatiya', title: 'الزخرفةُ النباتيّة', icon: '🌿', color: '#1F8A5B', hero: 'مريم', tagline: 'الأرابيسك: أغصانٌ وأوراقٌ متداخلة',
        guide: 'الأرابيسكُ زخرفةٌ من الأغصانِ والأوراقِ التي تلتفُّ ولا تنتهي. لوّنْ كلَّ غصنٍ من أوّلِه إلى آخرِه، وبعضُ اللوحاتِ لوّنْها بالأرقام.',
        does: ['تلوينُ ستِّ لوحاتِ أرابيسك', 'لوحتان باللونِ بالأرقام'], skills: ['التلوين الدقيق', 'التتبّع', 'التناسق اللوني'],
        pages: [
          ara('a1', 'غصنٌ يلتفّ', 'اتبعِ الغصنَ بإصبعِك من أوّلِه، ثمّ لوّنه.', 'one continuous vine spiralling across a rectangular panel with leaves and buds.'),
          ara('a2', 'دائرةُ الأوراق', 'أوراقٌ في دائرة. لوّنِ الأوراقَ المتقابلةَ بلونٍ واحد.', 'a round medallion of mirrored leafy scrolls around a central eight-petal flower.'),
          { k: 'a3', t: 'cbn', title: 'أرابيسك بالأرقام (١)', hero: 'مريم', say: 'لوّنْ كلَّ رقمٍ بلونِه.', key: [['١', 'أخضر', '#43A047'], ['٢', 'أزرق', '#1E88E5'], ['٣', 'أصفر', '#FDD835'], ['٤', 'أحمر', '#E53935']], marks: [[50,52,3],[41,55,3],[59,55,3],[50,14,2],[30,25,2],[70,25,2],[50,90,2],[22,77,0],[78,77,0],[33,57,0],[67,57,0],[50,36,1],[18,12,1],[82,12,1]],
            pic: 'An arabesque (islimi) panel of big simple leaves and palmettes on scrolling stems inside a pointed-arch frame, with LARGE clear areas suitable for colour-by-number.' + LN },
          ara('a4', 'إطارُ المحراب', 'زخرفةٌ نباتيّةٌ داخلَ قوس. لوّنِ الخلفيّةَ بلونٍ داكن.', 'leafy scrolls filling a pointed mihrab-shaped arch panel, symmetrical.'),
          { k: 'a5', t: 'cbn', title: 'أرابيسك بالأرقام (٢)', hero: 'يوسف', say: 'لوّنْ كلَّ رقمٍ بلونِه.', key: [['١', 'بنفسجيّ', '#8E24AA'], ['٢', 'برتقاليّ', '#FB8C00'], ['٣', 'أخضر', '#43A047'], ['٤', 'زهريّ', '#EC407A']], marks: [[50,50,1],[35,22,1],[65,22,1],[37,76,1],[63,76,1],[50,25,0],[50,76,0],[14,50,0],[86,50,0],[24,31,3],[76,31,3],[24,70,3],[76,70,3],[42,40,2],[58,40,2],[42,62,2],[58,62,2]],
            pic: 'A square tile with four big symmetrical tulip-like palmettes and leaves growing from the centre, LARGE clear areas suitable for colour-by-number.' + LN },
          ara('a6', 'شريطُ الكرمة', 'شريطٌ من أوراقِ العنبِ وعناقيدِه. لوّنْه.', 'a long horizontal border band of grape vines with leaves and bunches repeated three times, inside a double-line frame.')
        ] },
      { key: 'buyut', title: 'زخارفُ في بيوتِنا', icon: '🏺', color: '#B5651D', hero: 'يوسف', tagline: 'إبريقٌ ودلّةٌ وسجّادةٌ وبابٌ وبلاطٌ ومِشكاة',
        guide: 'الزخرفةُ ليست في المساجدِ وحدَها: هي على الإبريقِ والدلّةِ والسجّادةِ والبابِ والبلاطِ والقنديل. لوّنْها كأنّها حقيقيّة!',
        does: ['تلوينُ ستِّ أدواتٍ مزخرفة'], skills: ['التلوين', 'الملاحظة', 'التراث'],
        pages: [
          ob('ibriq', 'الإبريقُ النحاسيّ', 'إبريقٌ من النحاسِ عليه نقوش. لوّنْه بالذهبيِّ والبنّيّ.', 'A tall brass ewer with a long curved spout, a handle and a lid, engraved with bands of geometric stars and leafy scrolls.'),
          ob('dalla', 'الدلّة', 'دلّةُ القهوةِ العربيّة بمنقارِها الطويل. لوّنْها.', 'An Arabic coffee pot (dallah) with a crescent-shaped beak spout, a pointed lid and engraved bands, beside two small handleless cups.'),
          ob('sajjada', 'السجّادة', 'سجّادةٌ لها حاشيةٌ ووسط. لوّنِ الحاشيةَ أوّلًا.', 'A rectangular carpet seen from above with a wide border of repeating octagons, a central medallion of geometric shapes and fringes at both ends (no animal or human motifs).'),
          ob('bab', 'بابُ المسجدِ الخشبيّ', 'بابٌ خشبيٌّ محفور. لوّنْ كلَّ نجمةٍ فيه.', 'A tall double wooden mosque door in a pointed arch frame, its panels carved with an eight-pointed star geometric pattern, large metal studs and two ring knockers.'),
          ob('balat', 'بلاطُ النافورة', 'بلاطٌ ملوّنٌ حولَ نافورة. لوّنْه بالأزرقِ والأخضر.', 'A small octagonal courtyard fountain covered with geometric tiles (stars and polygons), water jets, seen at an angle.'),
          { k: 'mishkat', t: 'color', title: 'المِشكاة', hero: 'مريم', say: 'المِشكاةُ قنديلٌ من زجاجٍ يُعلَّقُ في المسجد. لوّنْ زجاجَها.', ev: { key: 'nur35m' }, pic: 'A glass mosque lamp (mishkat) hanging from three chains: a wide flaring neck, a round body with small handles, decorated with simple geometric and floral bands (NO writing), a flame inside.' + LN }
        ] },
      { key: 'khatt', title: 'لوّنِ الخطّ', icon: '✒️', color: '#7A3E6A', hero: 'مريم', tagline: 'عباراتٌ جميلةٌ مفرّغة', geo: 'tile6',
        guide: 'هذه عباراتٌ بالخطِّ العربيّ، مفرّغةٌ لتلوّنَها. لوّنْ كلَّ حرفٍ بعناية، ثمّ زيّنِ الإطار. ولا نضعُ اسمَ اللهِ في عبارةٍ مفرّغة.',
        does: ['تلوينُ أربعِ عباراتٍ بخطّي الرقعةِ والكوفيّ'], skills: ['الخطّ العربيّ', 'الدقّة', 'التصميم'],
        pages: [
          { t: 'calli', phrase: 'السلامُ عليكم', font: 'ruqaa', size: 170, title: 'السلامُ عليكم', hero: 'مريم', say: 'نقولُها كلَّما لقينا أحدًا. لوّنِ الحروفَ بلونين.', info: ['بخطِّ الرُّقعة: خطٌّ سريعٌ جميل، نكتبُ به في دفاترِنا.'] },
          { t: 'calli', phrase: 'رمضانُ كريم', font: 'kufi', size: 165, title: 'رمضانُ كريم', hero: 'يوسف', say: 'عبارةٌ نهنّئُ بها في رمضان. لوّنْها كالبلاطِ الملوّن.', info: ['بالخطِّ الكوفيّ: خطٌّ مستقيمُ الزوايا، من أقدمِ الخطوطِ العربيّة.'] },
          { t: 'calli', phrase: 'عيدٌ مبارك', font: 'ruqaa', size: 190, title: 'عيدٌ مبارك', hero: 'مريم', say: 'نقولُها في العيد. لوّنْها بألوانِ الفرح!', info: ['بخطِّ الرُّقعة.'] },
          { t: 'calli', phrase: 'أهلًا وسهلًا', font: 'kufi', size: 170, title: 'أهلًا وسهلًا', hero: 'يوسف', say: 'نرحّبُ بها بضيوفِنا. لوّنْها، وعلّقْها على بابِ غرفتِك!', info: ['بالخطِّ الكوفيّ.'] }
        ] },
      { key: 'musammim', title: 'أنا المصمّم', icon: '🎨', color: '#C2185B', hero: 'مريم', tagline: 'قوالبُ فارغةٌ لزخارفي',
        guide: 'الآنَ أنت المصمّم! هذه قوالبُ فارغة: طبقٌ وبلاطةٌ وسجّادةٌ ونافذةٌ وفانوسٌ وإطارُ مرآة. زيّنْها بالنجومِ والأوراقِ والأشكالِ التي تعلّمتَها.',
        does: ['تصميمُ ستّةِ قوالبَ بالزخارف'], skills: ['التصميم', 'التماثل', 'الإبداع'],
        pages: [
          des('صمّمْ طبقًا', 'زيّنِ الطبقَ بدوائرَ ونجومٍ تدورُ حولَ المركز.', 'a large round plate seen from above with a rim band and a plain centre.', 'هل جعلتَ زخرفتَك متماثلة؟', ['star8', 'flower', 'dots', 'leaf', 'diamond', 'octagon']),
          des('صمّمْ بلاطة', 'البلاطةُ مربّعة: ارسمْ في وسطِها نجمة، وفي زواياها أوراقًا.', 'a square tile with a thin border and faint diagonal and centre guide lines.', 'كيف تبدو بلاطتُك إذا كرّرتَها أربعَ مرّات؟', ['star8', 'octagon', 'diamond', 'leaf', 'flower', 'dots']),
          des('صمّمْ سجّادةَ صلاة', 'زيّنِ السجّادةَ بالأشكالِ الهندسيّة، بلا صورِ ناسٍ ولا حيوان.', 'a vertical prayer rug with fringes, a border band and a pointed mihrab arch outline at the top.', 'ما أجملُ لونٍ لسجّادتِك؟', ['arch', 'star8', 'diamond', 'octagon', 'leaf', 'dots']),
          des('صمّمْ نافذةَ مشربيّة', 'املأِ النافذةَ بشبكةٍ من النجومِ والمعيّنات.', 'a tall arched wooden window frame divided into a few big empty panels.', 'كيف يدخلُ الضوءُ من نافذتِك؟', ['star8', 'diamond', 'octagon', 'dots', 'flower', 'arch']),
          des('صمّمْ فانوسًا', 'زيّنْ زجاجَ الفانوسِ بالأهلّةِ والنجوم.', 'a tall lantern with a domed cap, a ring and six blank glass panels.', 'أين تعلّقُ فانوسَك؟', ['crescent', 'star8', 'dots', 'arch', 'flower', 'diamond']),
          des('صمّمْ إطارَ مرآة', 'زيّنْ إطارَ المرآةِ بشريطٍ من الأوراقِ أو النجوم.', 'a large mirror with a wide empty decorative frame shaped like a pointed arch.', 'ارسمْ في المرآةِ ما تحبُّ أن تراه!', ['leaf', 'flower', 'star8', 'dots', 'diamond', 'crescent'])
        ] }
    ],
    spot: { n: 5, title: 'غرفةُ الضيوف', pic: 'A traditional guest room (majlis), no people: floor cushions along the walls, a carpet with geometric patterns, a brass ewer and a dallah on a low tray, a hanging glass lamp, a mashrabiya window.',
      diffs: ['the dallah has no lid', 'one cushion fewer', 'the lamp hangs from two chains instead of three', 'a star in the carpet centre is missing', 'the mashrabiya has an extra panel'] },
    backKeys: ['a2', 'ibriq', 'bab', 'mishkat'],
    blurb: 'كتابُ الزخرفةِ الإسلاميّة للأطفال: يلوّنُ طفلُك نجمةَ الخاتمِ وزهرةَ الأشكالِ والزليجَ — مرسومةً بدقّةٍ بالحساب — ويرسمُ النجمةَ الثمانيةَ بالفرجار، ثمّ يلوّنُ الأرابيسكَ وزخارفَ البيت، ويلوّنُ عباراتٍ جميلةً بالخطِّ العربيّ، ويصمّمُ زخارفَه في ستّةِ قوالب.',
    bullets: ['٣١ صفحةَ نشاط في ٥ أقسام', 'أنماطٌ هندسيّةٌ دقيقةٌ مرسومةٌ بالحساب', 'النجمةُ الثمانيةُ بالفرجارِ خطوةً خطوة', 'لوّنِ الخطّ: الرقعةُ والكوفيّ', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
