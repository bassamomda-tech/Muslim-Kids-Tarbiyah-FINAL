/* rasm-10-data.js — «تأمّلْ وارسم — عجائبُ خلقِ الله» · book 10 of the «رسمٌ وتلوين» series (level 3, ages 7–10).
   From the Faith Minaret corner (the journey of certainty — wonders of creation). Every page carries a short verse
   from the verified text (rasm-ayat.js); verses outside it (an-Nahl, an-Naml) as meaning + reference.
   We colour what Allah created in order to reflect on it; creation belongs to Allah alone. Sun, moon and clouds never have faces. */
(function () {
  var LN = ' Medium detail, clean black outlines, realistic natural shapes, no faces on the sun, moon, stars or clouds, animals natural with no clothes, no people, no writing.';
  function c(k, title, hero, say, ayah, pic, extra) { var o = { k: k, t: 'color', title: title, hero: hero, say: say, ev: ayah, pic: pic + LN }; for (var x in extra || {}) o[x] = extra[x]; return o; }
  window.RASM_BOOK = {
    no: 10, level: 3, slug: 'khalq', art: 'art/rasm-10/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'تأمّلْ وارسم', sub: 'عجائبُ خلقِ الله — السماءُ والأرضُ والنباتُ والحيوان: آيةٌ نقرؤها، ثمّ نتأمّلُ ونلوّن، مع يوسفَ ومريم',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ١٠ · المستوى ٣: النجوم (٧–١٠ سنوات)',
    ages: '٧ – ١٠', heroes: ['يوسف', 'مريم'], corner: 'منارة العقيدة', certAyah: 'hashr24x',
    coverPic: 'YUSUF (9) and MARYAM (7, full hijab) sit on a grassy hill with sketchbooks at golden hour, drawing what they see: a camel resting nearby, a palm tree, a river, mountains, birds flying in formation across the sky, butterflies on flowers; YUSUF points to the birds, MARYAM looks closely at a flower with a magnifying glass. Leave the top third as calm open sky for the title. Sun with no face.',
    levelNote: 'في كلِّ صفحةٍ آيةٌ قصيرة: يقرؤها الطفلُ أو تُقرأُ له، ثمّ يتأمّلُ الصورةَ قبلَ أن يلوّن.',
    fmx: {
      aims: ['أن يتأمّلَ الطفلُ في خلقِ اللهِ في السماءِ والأرضِ والنباتِ والحيوان.', 'أن يقرأَ آيةً قصيرةً عن كلِّ مخلوق.', 'أن يعرفَ أنّ الخالقَ هو اللهُ وحدَه، فيحمدَه ويشكرَه.', 'أن يلاحظَ الترتيبَ في الخلق: منازلَ القمر، ودورةَ الماء، والبذرةَ والشجرة.', 'أن يرسمَ ما يراه بدقّةٍ وأمانة.'],
      bookP: ['هذا الكتابُ من ركنِ «منارة العقيدة» — «رحلةُ اليقين: عجائبُ المخلوقات». في كلِّ صفحةٍ <b>آيةٌ قصيرةٌ من النصِّ الموثّق</b> فوقَ الصورة، ثمّ «تأمّلْ… ثمّ لوّن». وفيه أربعةُ أقسام: <b>السماء</b>، و<b>الأرض</b>، و<b>النبات</b>، و<b>الحيوان</b>، مع أنشطةِ ترتيبٍ ونقلٍ بالشبكةِ وإكمالِ النصف.'],
      why: [{ h: 'نلوّنُ ما خلقَه اللهُ لنتأمّلَه', ev: { key: 'hashr24x' }, p: ['اللهُ وحدَه الخالقُ البارئُ المصوِّر. ونحن لا نخلقُ شيئًا حين نرسم؛ بل ننظرُ إلى خلقِ اللهِ ونتأمّلُه ونصفُه بالألوان، فنزدادُ معرفةً به وشكرًا له. ولذلك نرسمُ الحيوانَ كما خلقَه اللهُ بلا ملابس، والشمسَ والقمرَ بلا وجوه.'] }],
      say: [['يوسف', 'سبحانَ الخالق!'], ['مريم', 'انظرْ إلى الطيرِ صافّات!']]
    },
    sections: [
      { key: 'sama', title: 'السماء', icon: '🌌', color: '#2E6FB0', hero: 'يوسف', tagline: 'الشمسُ والقمرُ والنجومُ والسحابُ والطير',
        guide: 'ارفعْ رأسَك إلى السماء: شمسٌ تضيء، وقمرٌ يتنقّلُ في منازلِه، ونجومٌ زيّنها الله، وسحابٌ يحملُ المطر، وطيرٌ صافّات. اقرأِ الآية، ثمّ تأمّلْ ولوّن.',
        does: ['تلوينُ السماءِ ومخلوقاتِها', 'ترتيبُ منازلِ القمر', 'ترتيبُ دورةِ الماء'], skills: ['التأمّل', 'الترتيب', 'العلوم'],
        pages: [
          c('shams', 'الشمس', 'يوسف', 'تأمّلْ: الشمسُ تطلعُ كلَّ يومٍ في وقتِها. لوّنْها بالأصفرِ والبرتقاليّ.', { key: 'shams1' }, 'A big sun with rays (NO face) rising over hills and fields, long soft rays across the sky, a few birds.'),
          c('qamar', 'القمرُ في الليل', 'مريم', 'تأمّلْ: القمرُ يكبرُ ويصغرُ كلَّ شهر. لوّنِ الليلَ بالأزرقِ الداكن.', { key: 'yasin39' }, 'A quiet night landscape with a full moon (NO face) over a calm sea, its reflection on the water, a few stars, palm trees on the shore.'),
          { t: 'act', k: 'moon', title: 'رتّبْ منازلَ القمر', hero: 'مريم', say: 'القمرُ يبدأُ هلالًا ثمّ يكبرُ حتّى يصيرَ بدرًا. اكتبْ في المربّعِ رقمَ كلِّ منزل من ١ (الهلال) إلى ٦ (البدر).', ev: { key: 'yasin40x' }, show: [3, 0, 5, 2, 1, 4] },
          c('nujum', 'النجوم', 'يوسف', 'تأمّلْ: زيّنَ اللهُ السماءَ بالنجوم. لوّنِ السماءَ واتركِ النجومَ لامعة.', { key: 'mulk5x' }, 'A dark night sky full of stars of many sizes (simple star shapes, no faces) above desert dunes and a small tent.'),
          c('matar', 'السحابُ والمطر', 'مريم', 'تأمّلْ: السحابُ يحملُ الماءَ الثقيل، ثمّ ينزلُ مطرًا. لوّنِ الغيومَ والمطر.', { key: 'naba14' }, 'Big rain clouds (no faces) pouring rain over green fields, a stream filling, a farmhouse, puddles.'),
          { t: 'act', k: 'order', title: 'رتّبْ دورةَ الماء', hero: 'يوسف', say: 'كيف يعودُ الماءُ من البحرِ إلى البحر؟ اكتبْ في كلِّ مربّعٍ رقمَ الخطوة.', ask: 'ارسمْ دورةَ الماءِ في الإطارِ الأخير إن شئت!',
            items: [{ label: 'تسخّنُ الشمسُ ماءَ البحرِ فيصعدُ بخارًا' }, { label: 'يتجمّعُ البخارُ في السماءِ غيومًا' }, { label: 'تحملُ الرياحُ الغيومَ إلى الجبال' }, { label: 'ينزلُ المطر' }, { label: 'تجري الأنهارُ عائدةً إلى البحر' }], show: [3, 0, 4, 1, 2] },
          c('tayr', 'الطيرُ صافّات', 'مريم', 'تأمّلْ: مَن يمسكُ الطيرَ في السماء؟ لوّنِ الطيرَ والسماء.', { key: 'mulk19' }, 'A flock of birds flying in a V formation with wings spread, some gliding and some flapping, over a lake and reeds.'),
          c('qaws', 'قوسُ المطر', 'يوسف', 'تأمّلْ: بعدَ المطرِ يظهرُ قوسٌ بسبعةِ ألوان. لوّنْه بالترتيب: أحمر، برتقاليّ، أصفر، أخضر، أزرق، نيليّ، بنفسجيّ.', { key: 'mulk3x' }, 'A wide rainbow made of seven separate empty bands over green hills after rain, a few clouds (no faces), wet grass, a small river.')
        ] },
      { key: 'ard', title: 'الأرض', icon: '⛰️', color: '#8E5A2B', hero: 'مريم', tagline: 'الجبالُ والصحراءُ والنهرُ والبحر',
        guide: 'جعلَ اللهُ الأرضَ مهدًا لنا، والجبالَ أوتادًا، وأجرى الأنهار، وملأ البحرَ بالعجائب. اقرأِ الآية، ثمّ تأمّلْ ولوّن.',
        does: ['تلوينُ ستّةِ مشاهدَ من الأرض'], skills: ['التأمّل', 'الجغرافيا', 'التلوين'],
        pages: [
          c('jibal', 'الجبال', 'مريم', 'تأمّلْ: الجبالُ عاليةٌ ثابتة. لوّنِ الصخورَ والثلجَ على القمم.', { key: 'naba6_7' }, 'A range of tall mountains with snowy peaks, pine trees on the slopes, a valley and a winding path.'),
          c('sahra', 'الصحراء', 'يوسف', 'تأمّلْ: الأرضُ مبسوطةٌ ممتدّة. لوّنِ الكثبانَ بألوانِ الرمل.', { key: 'ghashiya19_20' }, 'A wide desert with rolling sand dunes, a few small desert plants, a camel caravan far away on the horizon, a big sun (no face).'),
          c('nahr', 'النهر', 'مريم', 'تأمّلْ: الماءُ المباركُ ينبتُ الجنّاتِ والحبّ. لوّنِ النهرَ والحقول.', { key: 'qaf9' }, 'A river winding through green fields and gardens, a small bridge, palm trees and wheat fields along the banks.'),
          c('marjan', 'البحرُ والمرجان', 'يوسف', 'تأمّلْ: في البحرِ لؤلؤٌ ومرجان. لوّنِ المرجانَ بألوانٍ كثيرة.', { key: 'rahman22' }, 'A coral reef: many kinds of coral (branching, fan, brain coral), an open oyster shell with a pearl, small fish swimming between them.'),
          c('tahtalbahr', 'تحتَ البحر', 'مريم', 'تأمّلْ: سخّرَ اللهُ لنا البحر. لوّنِ السمكَ والأعشاب.', { key: 'nahl14' }, 'Underwater scene: schools of fish, a sea turtle swimming, an octopus, sea grass, sand and shells on the bottom, rays of light from above.'),
          c('waha', 'الواحة', 'يوسف', 'تأمّلْ: بين الرمالِ ماءٌ ونخيل. لوّنِ الواحة.', { key: 'mulk15x' }, 'A desert oasis: a pool of water surrounded by date palms, green bushes, sand dunes around, a few birds drinking at the water.')
        ] },
      { key: 'nabat', title: 'النبات', icon: '🌱', color: '#1F8A5B', hero: 'يوسف', tagline: 'من البذرةِ إلى الشجرة',
        guide: 'بذرةٌ صغيرةٌ في التراب، ثمّ ماء، ثمّ ساقٌ وورق، ثمّ شجرةٌ وثمر! اقرأِ الآية، ثمّ تأمّلْ ولوّن.',
        does: ['ترتيبُ نموِّ النبتة', 'تلوينُ النخلةِ والزيتونِ والتينِ والرمّانِ والزهور'], skills: ['التأمّل', 'التسلسل', 'العلوم'],
        pages: [
          c('budhur', 'من البذرةِ إلى الشجرة', 'يوسف', 'تأمّلْ: كيف خرجت الشجرةُ الكبيرةُ من بذرةٍ صغيرة؟ لوّنِ المراحل.', { key: 'abasa25_27' }, 'Five stages of a plant growing, from left to right along the ground: a seed in the soil, a sprout with two leaves, a small plant, a young tree, a big fruit tree; a cut-away view showing the roots under the ground.'),
          { t: 'act', k: 'order', title: 'رتّبْ نموَّ النبتة', hero: 'مريم', say: 'اكتبْ في كلِّ مربّعٍ رقمَ المرحلة: ١ للبذرة.', items: [{ label: 'بذرةٌ في التراب' }, { label: 'يشقُّ الجذرُ التراب' }, { label: 'تخرجُ ورقتان صغيرتان' }, { label: 'تكبرُ الساقُ والأوراق' }, { label: 'تُزهرُ الشجرةُ ثمّ تُثمر' }], show: [2, 4, 0, 3, 1] },
          c('nakhla', 'النخلة', 'مريم', 'تأمّلْ: النخلةُ عاليةٌ وثمرُها منضود. لوّنِ السعفَ والتمر.', { key: 'qaf10' }, 'A tall date palm with a textured trunk, a crown of fronds and heavy hanging bunches of dates, younger palms beside it.'),
          c('zaytuna', 'الزيتونة', 'يوسف', 'تأمّلْ: أقسمَ اللهُ بالتينِ والزيتون. لوّنِ الزيتونَ الأخضرَ والأسود.', { key: 'tin1' }, 'An old olive tree with a twisted trunk and silvery leaves, branches full of olives, a stone wall and hills behind.'),
          c('tin', 'التين', 'مريم', 'تأمّلْ: ورقُ التينِ كبيرٌ كالكفّ. لوّنِ الثمرَ والورق.', { key: 'tin1' }, 'A fig branch close-up with large lobed leaves and ripe figs, one fig cut open to show the inside.'),
          c('rumman', 'الرمّان', 'يوسف', 'تأمّلْ: في الرمّانةِ حبٌّ مرصوصٌ كالجواهر. لوّنْها.', { key: 'rahman68' }, 'A pomegranate branch with flowers, leaves and fruits, one pomegranate broken open showing the packed seeds.'),
          c('zuhur', 'الزهور', 'مريم', 'تأمّلْ: ألوانٌ كثيرةٌ وأشكالٌ كثيرة. لوّنْ كلَّ زهرةٍ بلون.', { key: 'abasa31' }, 'A flower meadow with many different flowers: tulips, daisies, sunflowers, roses and wild flowers, bees and butterflies among them.')
        ] },
      { key: 'hayawan', title: 'الحيوان', icon: '🐪', color: '#C0563A', hero: 'يوسف', tagline: 'الجملُ والنحلُ والنملُ والحوت…',
        guide: 'خلقَ اللهُ الحيوانَ أشكالًا وألوانًا: الجملُ الصبور، والنحلةُ التي تصنعُ العسل، والنملةُ في بيتِها، والحوتُ العظيم. اقرأْ وتأمّلْ وارسم!',
        does: ['انقلِ الجملَ بالشبكة', 'أكمِلْ نصفَ الفراشة', 'صِلِ النقاط: السلحفاة', 'أكمِلِ المشهد: الغابة'], skills: ['التأمّل', 'النقل بالشبكة', 'التماثل', 'الخيال'],
        pages: [
          { k: 'jamal', t: 'grid', n: 6, title: 'الجمل: انقلْه بالشبكة', hero: 'يوسف', say: 'تأمّلْ: كيف خُلقَ الجملُ ليصبرَ في الصحراء؟ انقلْه مربّعًا مربّعًا.', ev: { key: 'ghashiya17' }, pic: 'A very simple bold outline drawing of a standing camel with one hump, seen from the side, centred on plain white, nothing else.' },
          c('nahla', 'النحلةُ وخليّتُها', 'مريم', 'تأمّلْ: ألهمَ اللهُ النحلَ أن تبنيَ بيوتًا سداسيّة. لوّنِ الخليّةَ والعسل.', { key: 'nahl68' }, 'Bees (natural insects) flying around a wild honeycomb hanging from a tree branch, the hexagonal cells clearly drawn, flowers below.'),
          c('namla', 'النملةُ وبيتُها', 'يوسف', 'تأمّلْ: النملةُ تحذّرُ أخواتِها لتدخلَ بيوتَها. لوّنِ الأنفاق.', { key: 'naml18' }, 'A cut-away view of an ant nest under the ground with tunnels and rooms, ants (natural) carrying seeds in a line, grass and a stone on the surface.'),
          c('hut', 'الحوت', 'مريم', 'تأمّلْ: الحوتُ أكبرُ مخلوقٍ في البحر. لوّنْه بالأزرقِ والرماديّ.', { key: 'dhariyat49' }, 'A huge whale swimming in the open ocean with a small boat far above on the surface for scale, schools of tiny fish around it.'),
          { t: 'half', title: 'الفراشة: أكمِلِ النصف', hero: 'يوسف', say: 'جناحا الفراشةِ متماثلان. ارسمِ الجناحَ الأيسرَ كالمرآة.', ev: { key: 'mulk3x' }, pic: 'One butterfly seen from above with wings fully open, with simple wing patterns (spots and veins), perfectly left-right symmetrical, centred, filling the frame, plain white background.' },
          c('hisan', 'الحصان', 'مريم', 'تأمّلْ: الخيلُ تعدو سريعةً قويّة. لوّنِ الحصان.', { key: 'adiyat1' }, 'A horse galloping across a meadow with its mane and tail flowing, hills behind.'),
          { t: 'dots', title: 'صِلِ النقاط: السلحفاة', hero: 'يوسف', say: 'صِلِ النقاطَ من ١ إلى ٢٨ لتظهرَ السلحفاةُ على الشاطئ.', shape: 'turtle', box: [22, 30, 56, 48], ev: { key: 'dhariyat20_21' },
            pic: 'A sandy beach scene with gentle waves, shells and a palm tree on the right; the CENTRE of the beach is a large completely empty white area (the child draws a turtle there with the dots).' + LN },
          { t: 'scene', title: 'أكمِلِ المشهد: الغابة', hero: 'مريم', say: 'هذه غابةٌ فارغة! ارسمْ فيها الحيواناتِ والطيورَ التي خلقها الله.', ask: 'أيُّ الحيواناتِ تعيشُ في غابتِك؟ ارسمْها، ثمّ قلْ: سبحانَ الخالق!', ev: { key: 'fussilat53x' },
            pic: 'A forest with tall trees, a stream, rocks and bushes, but NO animals and NO birds at all: wide empty clearings on the ground and in the trees for the child to draw animals.' + LN }
        ] }
    ],
    spot: { n: 5, title: 'بستانٌ بعدَ المطر', pic: 'A garden after rain, no people: a palm tree, a pomegranate tree, flowers, a small pond with a frog and a duck, a rainbow, a bird on a branch, puddles.',
      diffs: ['one pomegranate fewer', 'the rainbow has one band fewer', 'the frog is missing', 'the bird faces the other way', 'an extra flower by the pond'] },
    backKeys: ['tayr', 'marjan', 'rumman', 'jamal'],
    blurb: 'كتابٌ يعلّمُ الطفلَ أن ينظرَ ويتأمّل: في كلِّ صفحةٍ آيةٌ قصيرةٌ عن مخلوقٍ من مخلوقاتِ الله — الشمسِ والقمرِ والطيرِ صافّات، والجبالِ والبحرِ والمرجان، والنخلةِ والزيتونِ والرمّان، والجملِ والنحلِ والنمل — ثمّ يتأمّلُ ويلوّن، ويرتّبُ منازلَ القمرِ ودورةَ الماء، وينقلُ الجملَ بالشبكة.',
    bullets: ['٢٩ صفحةَ نشاط في ٤ أقسام', 'آيةٌ من النصِّ الموثّق في كلِّ صفحة', 'منازلُ القمرِ ودورةُ الماءِ ونموُّ النبتة', 'شبكة، ونصف، ونقاط، وأكمل المشهد', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
