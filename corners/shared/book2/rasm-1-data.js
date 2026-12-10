/* rasm-1-data.js — «ألواني الأولى» · book 1 of the «رسمٌ وتلوين» series (level 1, ages 3–5). Rendered by activity-book.js. */
(function () {
  function col(k, title, name, hex, say, pic, extra) {
    return { k: k, t: 'cbn', title: title, hero: 'أنس', say: say, key: [['', name, hex, true]].concat(extra || []), marks: [], pic: pic + ' ONE single object, centred, VERY thick outlines, very few very large areas, no background details.' };
  }
  function shp(shape, title, obj, say, pic) { return { t: 'shape', shape: shape, title: title, hero: 'أنس', say: say, ask: 'لوّنِ ' + obj + ' بلونِك المفضّل.', pic: pic + ' ONE single object centred on plain white, VERY thick outlines, very few large areas.' }; }
  function path(title, pattern, say, pic) { return { t: 'path', pattern: pattern, title: title, hero: 'أنس', say: say, pic: pic + ' Nothing at all between them: a wide completely empty white band across the middle of the picture (the book prints a dashed line there). VERY thick outlines, very simple shapes.' }; }
  window.RASM_BOOK = {
    no: 1, level: 1, slug: 'alwan', art: 'art/rasm-01/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'ألواني الأولى', sub: 'الألوانُ والأشكالُ ويومي وخطوطي الأولى — مع محمدٍ وأخيه أنس',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ١ · المستوى ١: البراعم (٣–٥ سنوات)',
    ages: '٣ – ٥', heroes: ['محمد', 'أنس'], corner: '', certAyah: 'ghashiya17',
    coverPic: 'MUHAMMAD (3) sits on a colourful floor mat drawing with a fat red crayon on a big sheet of paper, ANAS (5) kneels beside him holding out a box of chunky crayons; around them a red apple, a yellow lemon, a toy ball and paper shapes (circle, square, triangle, crescent); bright playroom, big window with sunshine. Leave the top third calm and simple for the title.',
    levelNote: 'خطوطٌ سميكةٌ جدًّا ومساحاتٌ كبيرة وتفاصيلُ قليلة؛ يحتاجُ الطفلُ إلى من يقرأُ له التعليمة.',
    fmx: {
      aims: ['أن يعرفَ الطفلُ الألوانَ الثمانيةَ وأسماءَها.', 'أن يعرفَ الأشكالَ الأولى: الدائرةَ والمربّعَ والمثلّثَ والهلالَ والنجمةَ والقوس.', 'أن يمسكَ القلمَ ويلوّنَ داخلَ مساحةٍ كبيرة.', 'أن يرسمَ خطوطَه الأولى: مستقيمةً ومتعرّجةً ومنحنية.', 'أن يحبَّ آدابَ يومِه: الدعاءَ والنظافةَ والأكلَ باليمين.'],
      bookP: ['هذا أوّلُ كتابٍ في السلسلة، لأصغرِ أطفالِنا. محمدٌ يتعلّم، وأخوه أنسٌ يساعدُه: يتعرّفان <b>الألوان</b> و<b>الأشكال</b>، ويلوّنان <b>يومَ محمد</b> من الاستيقاظِ إلى النوم، ثمّ يمشيان بالقلمِ على <b>الخطوطِ الأولى</b> التي تسبقُ الكتابة.'],
      say: [['محمد', 'أحبُّ الأحمر!'], ['أنس', 'هيّا نلوّنُ معًا!']]
    },
    sections: [
      { key: 'alwan', title: 'ألواني', icon: '🎨', color: '#E53935', hero: 'أنس', tagline: 'ثمانيةُ ألوانٍ في ثماني صور',
        guide: 'هذه ألوانٌ جميلةٌ خلقها الله! في كلِّ صفحةٍ لونٌ واحد: انظرْ إلى الدائرة، وخذْ قلمًا بلونِها، ولوّنِ الصورة.',
        does: ['معرفةُ ثمانيةِ ألوانٍ بأسمائها', 'التلوينُ داخلَ مساحةٍ كبيرة'], skills: ['الألوان', 'مسك القلم', 'التركيز'],
        pages: [
          col('tuffaha', 'التفّاحةُ الحمراء', 'أحمر', '#E53935', 'هذه تفّاحة! لوّنْها باللونِ <b>الأحمر</b>.', 'A big round apple with one leaf and a short stem.'),
          col('laymuna', 'الليمونةُ الصفراء', 'أصفر', '#FDD835', 'هذه ليمونة! لوّنْها باللونِ <b>الأصفر</b>.', 'A big lemon with one leaf.'),
          col('shajara', 'الشجرةُ الخضراء', 'أخضر', '#43A047', 'هذه شجرة! لوّنْ أوراقَها باللونِ <b>الأخضر</b>.', 'A simple round leafy tree with a thick trunk standing on a little patch of grass.', [['', 'بنّيّ للجذع', '#8D5A3B', true]]),
          col('bahr', 'البحرُ الأزرق', 'أزرق', '#1E88E5', 'هذا البحر! لوّنِ الماءَ باللونِ <b>الأزرق</b>.', 'Three big simple sea waves with a small sailing boat on top.'),
          col('burtuqala', 'البرتقالة', 'برتقاليّ', '#FB8C00', 'هذه برتقالة! لوّنْها باللونِ <b>البرتقاليّ</b>.', 'A big round orange fruit with a small leaf.'),
          col('inab', 'العنبُ البنفسجيّ', 'بنفسجيّ', '#8E24AA', 'هذا عنقودُ عنب! لوّنْه باللونِ <b>البنفسجيّ</b>.', 'A bunch of grapes made of about ten big round grapes, with one leaf.'),
          col('tamra', 'التمرةُ البنّيّة', 'بنّيّ', '#8D5A3B', 'هذه تمرة! لوّنْها باللونِ <b>البنّيّ</b>.', 'Three big dates on a small plate.'),
          col('ghayma', 'الغيمةُ البيضاء', 'أزرق للسماء', '#64B5F6', 'الغيمةُ بيضاء! لوّنِ السماءَ حولَها بالأزرق، واتركِ الغيمةَ بيضاء.', 'One big fluffy cloud in the middle of a square sky frame, with three raindrops under it.', [['', 'أبيض للغيمة', '#FFFFFF', true]])
        ] },
      { key: 'ashkal', title: 'أشكالي', icon: '🔷', color: '#1E88E5', hero: 'أنس', tagline: 'دائرة، مربّع، مثلّث، هلال، نجمة، قوس',
        guide: 'الأشكالُ في كلِّ مكان! امشِ بالقلمِ على الخطِّ المتقطّعِ من النقطةِ الحمراء، ثمّ لوّنِ الصورة.',
        does: ['تتبّعُ ستّةِ أشكال', 'معرفةُ الشكلِ في الأشياءِ حولَنا'], skills: ['الأشكال', 'التتبّع', 'التآزر بين العين واليد'],
        pages: [
          shp('circle', 'الدائرة: الكرة', 'الكرةَ', 'الكرةُ <b>دائرة</b>. تتبّعِ الدائرة، ثمّ ارسمْ دوائرَ صغيرة.', 'A big round ball with a simple curved stripe.'),
          shp('square', 'المربّع: الهديّة', 'الهديّةَ', 'الهديّةُ <b>مربّع</b>. تتبّعِ المربّع، ثمّ المربّعاتِ الصغيرة.', 'A square gift box with a ribbon and a bow.'),
          shp('triangle', 'المثلّث: الخيمة', 'الخيمةَ', 'الخيمةُ <b>مثلّث</b>. تتبّعِ المثلّث.', 'A simple triangular desert tent with an open door flap, on a sand line.'),
          shp('crescent', 'الهلال', 'الهلالَ والسماءَ', 'هذا <b>هلال</b>. تتبّعْه، ثمّ لوّنِ السماءَ حولَه.', 'A big crescent moon (no face) with two small stars in a round night-sky frame.'),
          shp('star8', 'النجمةُ الثمانية', 'النجمةَ', 'هذه <b>نجمةٌ ثمانية</b>، لها ثمانية رؤوس. تتبّعْها!', 'A big eight-pointed star decoration hanging from a string, with a small circle in its centre.'),
          shp('arch', 'القوس: بابُ المسجد', 'البابَ', 'بابُ المسجدِ <b>قوس</b>. تتبّعِ القوس.', 'A big pointed-arch mosque door with two wooden door leaves and a step, very simple.')
        ] },
      { key: 'yawmi', title: 'يومي مع محمد', icon: '☀️', color: '#E07B00', hero: 'محمد', tagline: 'من الاستيقاظِ إلى النوم',
        guide: 'هذا يومي! أستيقظُ وأدعو، وأغسلُ يديّ، وآكلُ بيميني، وألعبُ مع أنس، وأسقي الزرع، وأساعدُ أمّي، وأسلّمُ على جدّي، وأنامُ على جنبي الأيمن.',
        does: ['تلوينُ ثمانيةِ مشاهدَ من يومِ الطفل', 'ترتيبُ صورِ اليوم'], skills: ['التلوين', 'التسلسل', 'الآداب اليوميّة'],
        pages: [
          { k: 'wake', t: 'color', title: 'أستيقظُ وأدعو', hero: 'محمد', say: 'استيقظتُ وقلتُ: «الحمدُ للهِ الذي أحيانا بعدما أماتنا، وإليه النُّشور». لوّنْ سريري!', ev: { t: '«الحمدُ للهِ الذي أحيانا بعدما أماتنا، وإليه النُّشور».', ref: 'رواه البخاري (٦٣١٢)' }, pic: 'MUHAMMAD (3) sits up in his small bed in the morning, stretching his arms with a happy smile; a window with the rising sun (no face), a teddy-shaped pillow, a rug. VERY thick outlines, large areas.' },
          { k: 'wash', t: 'color', title: 'أغسلُ يديّ', hero: 'محمد', say: 'أغسلُ يديّ بالماءِ والصابون. لوّنِ الصابونةَ والمنشفة.', ev: { t: '«إذا استيقظَ أحدُكم من نومِه فلا يغمسْ يدَه في الإناءِ حتّى يغسلَها ثلاثًا».', ref: 'رواه مسلم (٢٧٨)' }, pic: 'MUHAMMAD stands on a small step stool at a bathroom sink washing his hands with bubbles; a bar of soap, a towel on a hook. VERY thick outlines, large areas.' },
          { k: 'eat', t: 'color', title: 'آكلُ بيميني', hero: 'محمد', say: 'أقولُ: بسمِ الله، وآكلُ بيدي اليمنى. لوّنْ طعامي!', ev: { t: '«يا غلام، سمِّ الله، وكُلْ بيمينِك، وكُلْ ممّا يليك».', ref: 'رواه البخاري (٥٣٧٦) ومسلم (٢٠٢٢)' }, pic: 'MUHAMMAD sits at a small table eating with a spoon held in his RIGHT hand; a bowl, a cup and a piece of bread. VERY thick outlines, large areas.' },
          { k: 'play', t: 'color', title: 'ألعبُ بالكرةِ مع أنس', hero: 'أنس', say: 'نلعبُ بالكرةِ في الحديقة. لوّنِ الكرةَ والعشب!', ev: { t: '«المؤمنُ القويُّ خيرٌ وأحبُّ إلى اللهِ من المؤمنِ الضعيف، وفي كلٍّ خير».', ref: 'رواه مسلم (٢٦٦٤)' }, pic: 'ANAS (5) gently rolls a big ball to MUHAMMAD (3) on the grass of a garden; a tree and a flower bed. VERY thick outlines, large areas.' },
          { k: 'water', t: 'color', title: 'أسقي الزرع', hero: 'محمد', say: 'أسقي الزهورَ بالماء. لوّنِ الزهورَ والمِرَشّة.', ev: { t: '«ما من مسلمٍ يغرسُ غرسًا… فيأكلُ منه طيرٌ أو إنسانٌ أو بهيمةٌ إلّا كان له به صدقة».', ref: 'رواه البخاري (٢٣٢٠) ومسلم (١٥٥٣)' }, pic: 'MUHAMMAD waters three big flowers in pots with a small watering can, water drops falling. VERY thick outlines, large areas.' },
          { k: 'help', t: 'color', title: 'أساعدُ أمّي', hero: 'محمد', say: 'أحملُ الصحونَ إلى أمّي. لوّنِ الصحونَ والمطبخ.', ev: { t: 'كان النبيُّ ﷺ في مِهنةِ أهلِه — يعني في خدمةِ أهلِه.', ref: 'رواه البخاري (٦٧٦)' }, pic: 'In a simple kitchen MUHAMMAD carries two small plastic plates towards MOTHER (long dress, full headscarf) who smiles and reaches out; a table and a cupboard. VERY thick outlines, large areas.' },
          { k: 'salam', t: 'color', title: 'أسلّمُ على جدّي', hero: 'محمد', say: 'قلتُ لجدّي: السلامُ عليكم! وقبّلتُ يدَه. لوّنْ كرسيَّ جدّي.', ev: { t: '«يُسلِّمُ الصغيرُ على الكبير…».', ref: 'رواه البخاري (٦٢٣١)' }, pic: 'MUHAMMAD greets GRANDFATHER (white beard, kufi) who sits in an armchair and holds out his hand; a small side table with a cup. VERY thick outlines, large areas.' },
          { k: 'sleep', t: 'color', title: 'أنامُ على جنبي الأيمن', hero: 'محمد', say: 'قرأتُ أذكارَ النوم، ونمتُ على جنبي الأيمن. لوّنِ اللحافَ والنجوم.', ev: { key: 'naba9' }, pic: 'MUHAMMAD sleeps on his RIGHT side in his small bed under a big blanket; a window with a crescent moon and stars (no faces), a small night lamp. VERY thick outlines, large areas.' },
          { t: 'act', k: 'order', title: 'رتّبْ يومي', hero: 'أنس', say: 'ماذا فعلَ محمدٌ أوّلًا؟ اكتبْ في المربّع: ١ ثمّ ٢ ثمّ ٣ ثمّ ٤ — أو ضعْ نقاطًا بعددِها.',
            items: [{ ref: 'wake', label: 'يستيقظ' }, { ref: 'eat', label: 'يأكل' }, { ref: 'water', label: 'يسقي الزرع' }, { ref: 'sleep', label: 'ينام' }], show: [2, 0, 3, 1] }
        ] },
      { key: 'khutut', title: 'خطوطي الأولى', icon: '〰️', color: '#1F8A5B', hero: 'أنس', tagline: 'مستقيمة، متعرّجة، منحنية',
        guide: 'قبلَ أن نكتبَ الحروف، نمشي بالقلمِ على الخطوط. ابدأْ من النقطةِ الحمراءِ على اليمين، وامشِ إلى اليسار.',
        does: ['تتبّعُ ثمانيةِ أنواعٍ من الخطوط', 'من اليمينِ إلى اليسار كالكتابةِ العربيّة'], skills: ['ما قبل الكتابة', 'التحكّم في القلم', 'الاتّجاه'],
        pages: [
          path('ساعدِ النحلةَ إلى الزهرة', 'straight', 'امشِ مع النحلةِ في خطٍّ مستقيمٍ إلى الزهرة.', 'A happy bee (natural insect, no clothes) at the far RIGHT middle edge and a big flower at the far LEFT middle edge.'),
          path('القطّةُ إلى الحليب', 'wave', 'القطّةُ تمشي في خطٍّ موجيّ إلى صحنِ الحليب.', 'A cat (natural, no clothes) at the far RIGHT middle edge and a bowl of milk at the far LEFT middle edge.'),
          path('العصفورُ إلى عشّه', 'arcs', 'العصفورُ يقفزُ قفزاتٍ إلى عشّه.', 'A small bird at the far RIGHT middle edge and a nest with eggs on a branch at the far LEFT middle edge.'),
          path('السمكةُ إلى البحر', 'zigzag', 'السمكةُ تقفزُ في خطٍّ متعرّجٍ إلى البحر.', 'A fish at the far RIGHT middle edge and big sea waves at the far LEFT middle edge.'),
          path('الكرةُ إلى أنس', 'hill', 'الكرةُ تطيرُ فوقَ التلّةِ إلى أنس.', 'A ball at the far RIGHT middle edge and ANAS (5) with open arms at the far LEFT middle edge.'),
          path('القاربُ إلى الشاطئ', 'loops', 'القاربُ يدورُ دوائرَ صغيرةً حتّى يصلَ إلى الشاطئ.', 'A small sailing boat at the far RIGHT middle edge and a beach with a palm tree at the far LEFT middle edge.'),
          path('القطرةُ إلى الزرع', 'steps', 'القطرةُ تنزلُ درجاتٍ إلى الزرع.', 'A big water drop at the far RIGHT middle edge and a small sprouting plant in soil at the far LEFT middle edge.'),
          path('محمدٌ إلى المسجد', 'mountain', 'محمدٌ يصعدُ وينزلُ التلالَ إلى المسجد.', 'MUHAMMAD (3) walking at the far RIGHT middle edge and a small mosque with a dome at the far LEFT middle edge.')
        ] }
    ],
    spot: { n: 4, title: 'غرفةُ محمد', pic: 'MUHAMMAD\'s simple bedroom, no people: a small bed with a blanket, a toy box with a ball, a window with a crescent moon, a shelf with three toy blocks, a rug. VERY thick outlines.',
      diffs: ['the ball is missing from the toy box', 'two blocks on the shelf instead of three', 'the crescent faces the other way', 'the rug has no stripes'] },
    backKeys: ['tuffaha', 'eat', 'play', 'sleep'],
    blurb: 'أوّلُ كتابٍ في سلسلة «رسمٌ وتلوين» لأصغرِ الأطفال: مع محمدٍ وأخيه أنسٍ يتعرّفُ طفلُك ثمانيةَ ألوانٍ وستّةَ أشكال، ويلوّنُ يومَ محمدٍ وآدابَه، ثمّ يمشي بالقلمِ على خطوطِه الأولى قبلَ الكتابة. خطوطٌ سميكةٌ ومساحاتٌ كبيرةٌ تناسبُ الأيديَ الصغيرة.',
    bullets: ['٣١ صفحةَ نشاط في ٤ أقسام', 'الألوان والأشكال بخطوطٍ سميكةٍ جدًّا', 'آدابُ اليومِ بأحاديثَ صحيحة', 'خطوطٌ أولى من اليمينِ إلى اليسار', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
