/* rasm-9-data.js — «ارسمْ خطوةً خطوة» · book 9 of the «رسمٌ وتلوين» series (level 3, ages 6–10).
   One page per topic: a 6-step board (Gemini, 3×2 panels, no numbers — the book numbers them), two practice squares,
   and «أين تضعه؟». Biggest risk of the series (plan §7, book 9): try 3 topics first; if Gemini cannot keep the six
   steps consistent, use fallback 1 (draw the final picture, then erase parts step by step) or fallback 2 (code-drawn
   steps for the geometric topics only). If a board comes out left-to-right, set `ltr: true` on that page. */
(function () {
  // [key, Arabic name, what to draw (English), where-question, hero, step hints (English)]
  var E = [
    ['hilal', 'هلالٌ ونجمة', 'a crescent moon with a small eight-pointed star (no faces)', 'في أيِّ سماءٍ يظهرُ الهلال؟ ارسمْ حولَه البيوتَ والمسجد.', 'أنس', 'a circle → a second overlapping circle → erase to leave the crescent → add a small square → a second square turned → the star'],
    ['fanus', 'فانوس', 'a Ramadan lantern', 'أين تعلّقُ الفانوس؟ ارسمْ له مكانًا.', 'يوسف', 'ring and cap → body outline → panels → base → window shapes → finished lantern'],
    ['tuffaha', 'تفّاحة', 'an apple with a leaf', 'ضعِ التفّاحةَ في سلّةٍ أو على شجرة!', 'أنس', 'a circle → the dip at the top → the stem → the leaf → a highlight → finished apple'],
    ['zahra', 'زهرة', 'a simple flower with five petals, a stem and two leaves', 'ارسمْ للزهرةِ أصيصًا أو حديقة.', 'أنس', 'a small circle → five petals → a stem → two leaves → petal lines → finished flower'],
    ['samaka', 'سمكة', 'a fish', 'ارسمْ للسمكةِ بحرًا فيه أعشابٌ وفقاقيع.', 'يوسف', 'an oval body → the tail → the fins → the eye and mouth → the scales → finished fish'],
    ['nahla', 'نحلة', 'a bee (natural insect)', 'ارسمِ النحلةَ قربَ زهرةٍ أو خليّة.', 'أنس', 'an oval body → the head → the stripes → the wings → the antennae and sting → finished bee'],
    ['khayma', 'خيمة', 'a desert tent', 'ارسمْ حولَ الخيمةِ صحراءَ ونخلة.', 'يوسف', 'a triangle → the side → the door flap → the poles and ropes → the sand → finished tent'],
    ['nakhla', 'نخلة', 'a date palm tree with dates', 'ارسمْ حولَ النخلةِ واحةً فيها ماء.', 'يوسف', 'a curved trunk → trunk rings → the first fronds → more fronds → bunches of dates → finished palm'],
    ['hamama', 'حمامة', 'a pigeon (dove)', 'ارسمِ الحمامةَ على سورِ المسجد أو في السماء.', 'أنس', 'an egg-shaped body → the head → the beak and eye → the wing → the tail and feet → finished dove'],
    ['qitta', 'قطّة', 'a sitting cat (natural, no clothes)', 'ارسمْ للقطّةِ وعاءَ ماءٍ ومكانًا دافئًا.', 'أنس', 'a circle head → a pear-shaped body → the ears → the face → the tail and paws → finished cat'],
    ['safina', 'سفينة', 'a sailing ship', 'ارسمْ للسفينةِ بحرًا وميناء.', 'يوسف', 'the hull → the deck line → the mast → the sails → the flag (plain, no symbols) and waves → finished ship'],
    ['dalla', 'دلّة', 'an Arabic coffee pot (dallah)', 'ضعِ الدلّةَ على صينيّةٍ مع فناجين.', 'يوسف', 'the body → the lid → the beak spout → the handle → the bands → finished dallah'],
    ['masjid', 'مسجدٌ صغير', 'a small mosque', 'ارسمْ حولَ المسجدِ الحيَّ والطريق.', 'يوسف', 'a square base → the dome → the door → the minaret → the windows → finished mosque'],
    ['midhana', 'مئذنة', 'a minaret', 'ارسمِ المسجدَ الذي بجانبِ المئذنة.', 'يوسف', 'a tall rectangle → the balcony → the upper shaft → the small dome → windows → finished minaret'],
    ['jamal', 'جمل', 'a standing camel with one hump', 'ارسمْ للجملِ صحراءَ وكثبانًا.', 'يوسف', 'an oval body → the hump → the long neck and head → four legs → the tail and face → finished camel'],
    ['hisan', 'حصان', 'a standing horse', 'ارسمْ للحصانِ مرعًى وسياجًا.', 'أنس', 'an oval body → the neck and head → the legs → the mane → the tail and hooves → finished horse'],
    ['zaytun', 'غصنُ زيتون', 'an olive branch with leaves and olives', 'ارسمِ الغصنَ على شجرتِه في القدس.', 'يوسف', 'a curved branch line → small twigs → pairs of long leaves → more leaves → olives → finished branch'],
    ['sahra', 'صحراءُ وشمسٌ وكثبان', 'a desert landscape with sand dunes and a sun (no face)', 'ماذا تضعُ في صحرائك؟ قافلةً أم واحة؟', 'أنس', 'the horizon line → the first dune → more dunes → the sun → a palm on a dune → finished desert'],
    ['farasha', 'فراشة', 'a butterfly (natural insect)', 'ارسمْ للفراشةِ حديقةَ زهور.', 'يوسف', 'the body → the upper wings → the lower wings → the antennae → wing patterns → finished butterfly'],
    ['rahl', 'رَحْلُ القرآن', 'a wooden Qur\'an stand (rahl) holding a CLOSED Qur\'an with a plain cover, no writing', 'أين تضعُ الرَّحْلَ في بيتِك؟ ارسمْ له رفًّا أو ركنًا.', 'أنس', 'an X-shaped wooden stand → the two boards → carved cut-outs → the closed book on it → the book cover border → finished rahl']
  ];
  function pg(e) {
    return { k: e[0], t: 'steps', title: e[1], cap: 'خطوات: ' + e[1], hero: e[4], say: 'انظرْ إلى الخطواتِ الستّ: كلُّ خطوةٍ تزيدُ خطوطًا قليلة. ارسمْ مثلَها في المربّعين: «' + e[1] + '».', ask: e[3],
      pic: 'A step-by-step drawing guide of ' + e[2] + ' in SIX panels arranged 3 columns × 2 rows, separated by thin lines. Panel 1 is the TOP-RIGHT panel; the steps continue LEFT along the top row, then the bottom row from RIGHT to LEFT; panel 6 (bottom-LEFT) is the finished drawing. Steps: ' + e[5] + '. Every panel repeats all the lines of the previous panel exactly, at the same size and position, and adds only a few new lines. Simple, clean, medium-thick outlines, no shading, no numbers or arrows.' };
  }
  function sec(key, title, color, hero, tag, list, guide) {
    return { key: key, title: title, icon: '🪜', color: color, hero: hero, tagline: tag, guide: guide,
      does: ['رسمُ ' + list.length + ' موضوعاتٍ في ستِّ خطوات', 'التدريبُ في مربّعين', 'رسمُ مكانٍ للشيء'], skills: ['الملاحظة', 'التسلسل', 'الرسم', 'الخيال'], pages: list.map(pg) };
  }
  window.RASM_BOOK = {
    no: 9, level: 3, slug: 'khutwa', art: 'art/rasm-09/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'ارسمْ خطوةً خطوة', sub: 'عشرون رسمةً في ستِّ خطوات: من الهلالِ والتفّاحةِ إلى الجملِ والحصانِ ورَحْلِ القرآن — مع يوسفَ وأنس',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ٩ · المستوى ٣: النجوم (٦–١٠ سنوات)',
    ages: '٦ – ١٠', heroes: ['يوسف', 'أنس'], corner: 'أكاديمية المبدعين', certAyah: 'ala2_3',
    coverPic: 'YUSUF (9) shows ANAS (5) how to draw a camel step by step on a big sketch pad; ANAS copies it carefully in his own notebook with his tongue out in concentration; pencils, an eraser and a sharpener on the table, a window with a palm tree. Leave the top third calm for the title. No writing or numbers anywhere.',
    levelNote: 'من الأسهلِ إلى الأصعب. نرسمُ بقلمِ رصاصٍ خفيف أوّلًا، ثمّ نمحو الخطوطَ الزائدةَ ونلوّن.',
    fmx: {
      aims: ['أن يتعلّمَ الطفلُ أنّ كلَّ رسمةٍ أشكالٌ بسيطةٌ تُجمَع.', 'أن يلاحظَ ما يتغيّرُ من خطوةٍ إلى خطوة.', 'أن يرسمَ عشرين شيئًا بنفسِه.', 'أن يصبرَ ويحاولَ مرّتين.', 'أن يضعَ رسمتَه في مكانٍ من خيالِه.'],
      bookP: ['في كلِّ صفحةٍ <b>لوحةُ ستِّ خطوات</b>: كلُّ خطوةٍ تزيدُ خطوطًا قليلةً على التي قبلَها، ثمّ <b>مربّعان للتدريب</b>، ثمّ سؤالٌ: <b>«أين تضعُه؟ ارسمْ له مكانًا»</b>. والموضوعاتُ في ثلاثةِ أقسام: سهلٌ، ومتوسّط، وأصعب.'],
      why: [{ h: 'الرسمُ خطوةً خطوة', ev: { key: 'ala2_3' }, p: ['يتعلّمُ الطفلُ هنا أن ينظرَ إلى الأشياءِ نظرةَ الرسّام: دائرةٌ ومثلّثٌ وخطٌّ منحنٍ. وإذا أخطأ مسحَ وحاولَ ثانيةً؛ فالمربّعان للتجربة، والمحاولةُ الثانيةُ أجملُ دائمًا.'] }],
      say: [['يوسف', 'كلُّ رسمةٍ تبدأُ بدائرة!'], ['أنس', 'أنا أرسمُ جملًا!']]
    },
    sections: [
      sec('sahl', 'سهل', '#1F8A5B', 'أنس', 'هلال، فانوس، تفّاحة، زهرة، سمكة، نحلة، خيمة', E.slice(0, 7), 'نبدأُ بأشياءَ من أشكالٍ بسيطة: دوائرَ ومثلّثاتٍ وخطوط. انظرْ إلى كلِّ خطوة، وارسمْ مثلَها.'),
      sec('mutawassit', 'متوسّط', '#E07B00', 'يوسف', 'نخلة، حمامة، قطّة، سفينة، دلّة، مسجد، مئذنة', E.slice(7, 14), 'الآنَ رسومٌ فيها تفاصيلُ أكثر. ارسمْ بقلمِ رصاصٍ خفيف، وامحُ الزائدَ في آخرِ خطوة.'),
      sec('asab', 'أصعب', '#C0392B', 'يوسف', 'جمل، حصان، غصنُ زيتون، صحراء، فراشة، رَحْلُ القرآن', E.slice(14), 'أنت رسّامٌ ماهرٌ الآن! هذه أصعبُ الرسوم: خذْ وقتَك، وحاولْ أكثرَ من مرّة.')
    ],
    noAnswersNote: 'لا حلولَ لصفحاتِ «خطوةً خطوة»: كلُّ رسمةٍ صحيحةٌ ما دامَ الطفلُ اتّبعَ الخطوات.',
    spot: { n: 5, title: 'طاولةُ الرسّام', pic: 'An artist\'s table seen from above, no people: a sketchbook with a simple drawing of a palm tree, pencils, an eraser, a sharpener, a ruler, a cup of water with a brush, a small plant.',
      diffs: ['one pencil fewer', 'the palm drawing has no dates', 'the eraser is missing', 'the ruler is shorter', 'the plant has an extra leaf'] },
    backKeys: ['fanus', 'masjid', 'jamal', 'farasha'],
    blurb: 'عشرون رسمةً يتعلّمُها طفلُك بنفسِه في ستِّ خطواتٍ سهلة: من الهلالِ والتفّاحةِ والسمكة، إلى النخلةِ والمسجدِ والمئذنة، إلى الجملِ والحصانِ ورَحْلِ القرآن. في كلِّ صفحةٍ مربّعان للتدريب، وسؤالٌ يطلقُ خيالَه: أين تضعُ رسمتَك؟',
    bullets: ['٢٠ رسمةً في ٣ مستويات', 'لوحةُ ستِّ خطواتٍ لكلِّ رسمة', 'مربّعان للتدريب في كلِّ صفحة', '«أين تضعُه؟» لإكمالِ المشهد', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
