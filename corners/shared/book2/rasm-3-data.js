/* rasm-3-data.js — «أعُدُّ وألوّن» · book 3 of the «رسمٌ وتلوين» series (level 1, ages 3–6).
   Replaces the Arabic and English numbers PDFs. 1–10: hollow number + tracing, then a picture with EXACTLY that many things.
   11–20: tracing + code-drawn ten-frames (no pictures, so no counting mistakes). Then number games. */
(function () {
  var NAMES = ['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستّة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحدَ عشرَ', 'اثنا عشرَ', 'ثلاثةَ عشرَ', 'أربعةَ عشرَ', 'خمسةَ عشرَ', 'ستّةَ عشرَ', 'سبعةَ عشرَ', 'ثمانيةَ عشرَ', 'تسعةَ عشرَ', 'عشرون'];
  // [count noun (Arabic), English brief]
  var OBJ = [['مسجدٌ واحد', 'ONE single small mosque with a dome and a minaret, alone on a hill'], ['نخلتان', 'EXACTLY TWO palm trees side by side on sand (two trunks, two crowns)'], ['ثلاثةُ فوانيس', 'EXACTLY THREE Ramadan lanterns hanging in a row from one string'],
    ['أربعُ تمرات', 'EXACTLY FOUR big dates in a row on a long plate'], ['خمسُ زهرات', 'EXACTLY FIVE flowers each in its own small pot, in one row'], ['ستُّ سمكات', 'EXACTLY SIX fish swimming in two rows of three in an aquarium'],
    ['سبعُ نجوم', 'EXACTLY SEVEN eight-pointed stars spread over a night sky above a little house'], ['ثماني تفّاحات', 'EXACTLY EIGHT apples in a basket arranged in two rows of four, all clearly visible'],
    ['تسعُ بالونات', 'EXACTLY NINE balloons on strings, tied together, arranged 3 rows of 3'], ['عشرةُ أقلامِ تلوين', 'EXACTLY TEN crayons lying side by side in an open box']];
  var a = [], b = [], c = [];
  for (var n = 1; n <= 10; n++) {
    var h = n % 2 ? 'محمد' : 'أنس', sec = n <= 5 ? a : b;
    sec.push({ t: 'N1', num: n, name: NAMES[n - 1], title: 'الرقم ' + NAMES[n - 1], hero: h, say: 'لوّنِ الرقمَ الكبير، ثمّ امشِ بالقلمِ على الأرقامِ الرماديّة.' });
    sec.push({ k: 'c' + n, t: 'N2', num: n, title: 'عُدَّ ولوّن: ' + OBJ[n - 1][0], cap: OBJ[n - 1][0], hero: h === 'أنس' ? 'محمد' : 'أنس', say: 'عُدَّ معي بإصبعك، ثمّ لوّنِ الصورة. ولوّنْ دائرةً لكلِّ شيءٍ عددتَه.',
      pic: OBJ[n - 1][1] + '. The number of objects must be EXACT and easy to count — nothing else in the picture that could be counted by mistake. Very thick outlines, large simple shapes, plain background.' });
  }
  for (n = 11; n <= 20; n++) c.push({ t: 'N3', num: n, name: NAMES[n - 1], title: 'الرقم ' + NAMES[n - 1], hero: n % 2 ? 'أنس' : 'محمد', say: 'تتبّعِ الرقم، ثمّ لوّنْ في الإطارين ' + String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) + ' دائرة.' });
  var dice = [1, 2, 3, 4, 5, 6];
  window.RASM_BOOK = {
    no: 3, level: 1, slug: 'arqam', art: 'art/rasm-03/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'أعُدُّ وألوّن', sub: 'الأرقامُ من ١ إلى ٢٠: ألوّنُ الرقمَ وأتتبّعُه، وأعُدُّ الأشياءَ وألوّنُها — مع محمدٍ وأنس',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ٣ · المستوى ١: البراعم (٣–٦ سنوات)',
    ages: '٣ – ٦', heroes: ['محمد', 'أنس'], corner: 'أكاديمية المبدعين', certAyah: 'jinn28x',
    coverPic: 'MUHAMMAD (3) and ANAS (5) sit on a rug counting things together: a row of red apples, a basket of balloons and a box of crayons; ANAS points to the apples one by one, MUHAMMAD holds up his fingers; sunny room. Leave the top third calm for the title. Absolutely no numbers, digits or writing anywhere.',
    levelNote: 'نعدُّ الأشياءَ بالإصبعِ واحدًا واحدًا. والأرقامُ تُكتَبُ بالعربيّة (١ ٢ ٣) وتحتها كما تُكتَبُ في كتبٍ أخرى (1 2 3).',
    fmx: {
      aims: ['أن يعدَّ الطفلُ من ١ إلى ٢٠ ويعرفَ شكلَ كلِّ رقم.', 'أن يربطَ الرقمَ بعددِ الأشياء.', 'أن يتتبّعَ الأرقامَ بالقلم.', 'أن يعرفَ الرقمَ بشكليه: ١ و1.', 'أن يرى العدَّ في يومِه: الصلواتِ الخمسَ والتمراتِ والأصابع.'],
      bookP: ['يحلُّ هذا الكتابُ محلَّ ملفّاتِ «الأرقام» القديمة. من <b>١ إلى ١٠</b>: لكلِّ رقمٍ صفحتان: الرقمُ مفرّغًا مع تتبّعِه، ثمّ صورةٌ فيها <b>العددُ نفسُه بالضبط</b> من الأشياء. ومن <b>١١ إلى ٢٠</b>: صفحةٌ لكلِّ رقمٍ فيها تتبّعٌ و<b>إطارا عدّ</b>. وفي القسمِ الأخير: صِلِ الرقمَ بعددِه، ومتاهةُ الأرقام، وجدولُ الصلوات.'],
      say: [['محمد', 'واحد، اثنان، ثلاثة!'], ['أنس', 'أعُدُّ بأصابعي!']]
    },
    sections: [
      { key: 'n1', title: 'من ١ إلى ٥', icon: '١', color: '#E53935', hero: 'محمد', tagline: 'واحد، اثنان، ثلاثة، أربعة، خمسة', guide: 'تعالَ نعُدُّ معًا! لكلِّ رقمٍ صفحتان: نلوّنُه ونتتبّعُه، ثمّ نعُدُّ الأشياءَ ونلوّنُها.',
        does: ['تلوينُ الأرقامِ وتتبّعُها', 'عدُّ الأشياءِ في الصور'], skills: ['العدّ', 'التتبّع', 'التلوين'], pages: a },
      { key: 'n2', title: 'من ٦ إلى ١٠', icon: '٦', color: '#1E88E5', hero: 'أنس', tagline: 'ستّة، سبعة، ثمانية، تسعة، عشرة', guide: 'كبرت الأرقام! عُدَّ ببطءٍ وبإصبعِك، ولا تتعجّل.',
        does: ['تلوينُ الأرقامِ وتتبّعُها', 'عدُّ الأشياءِ في الصور'], skills: ['العدّ', 'التتبّع', 'الصبر'], pages: b },
      { key: 'n3', title: 'من ١١ إلى ٢٠', icon: '٢٠', color: '#1F8A5B', hero: 'أنس', tagline: 'نتتبّعُ ونلوّنُ دوائرَ العدّ', guide: 'بعدَ العشرةِ نعُدُّ بالإطارات: الإطارُ الأوّلُ عشرُ دوائر، ثمّ نكملُ في الثاني.',
        does: ['تتبّعُ الأرقامِ من ١١ إلى ٢٠', 'تلوينُ العددِ في إطاري العدّ'], skills: ['العدّ إلى ٢٠', 'العشرات', 'التتبّع'], pages: c },
      { key: 'n4', title: 'ألعابُ الأرقام', icon: '🎲', color: '#8E24AA', hero: 'محمد', tagline: 'صِلْ، وامشِ في المتاهة، وعُدَّ صلواتك',
        guide: 'هيّا نلعب! نصلُ الرقمَ بعددِه، ونمشي في متاهةِ الأرقامِ من ١ إلى ٢٠، ونعُدُّ صلواتِنا كلَّ يوم.',
        does: ['صِلِ الرقمَ بعددِه', 'متاهةُ الأرقام ١ ← ٢٠', 'جدولُ الصلواتِ الخمس'], skills: ['العدّ', 'الترتيب', 'التخطيط'],
        pages: [
          { t: 'act', k: 'match', title: 'صِلِ الرقمَ بعددِه', hero: 'محمد', say: 'كم نقطةً في كلِّ مربّع؟ صِلْها بالرقم.', left: dice.map(function (d) { return { big: String(d).replace(/\d/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'[x]; }) }; }),
            right: dice.map(function (d) { return { svg: window.RASMDRAW ? window.RASMDRAW.diceDots(d) : '' }; }), show: [4, 1, 5, 0, 3, 2] },
          { t: 'act', k: 'nummaze', seed: 11, title: 'متاهةُ الأرقام', hero: 'أنس', say: 'ابدأْ من ١ في الزاويةِ العليا يمينًا، وامشِ إلى الرقمِ الذي بعده — يمينًا أو يسارًا أو فوقُ أو تحت — حتّى تصلَ إلى ٢٠. لوّنِ الطريق!' },
          { t: 'act', k: 'tracker', title: 'كم صلاةً صلّيتُ اليوم؟', hero: 'أنس', say: 'كلَّ يومٍ خمسُ صلوات. لوّنْ دائرةً لكلِّ صلاةٍ صلّيتَها، ثمّ عُدَّ الدوائر.', ev: { t: 'فرضَ اللهُ على عبادِه خمسَ صلواتٍ في اليومِ والليلة.', ref: 'كما في حديثِ طلحة بن عبيد الله · رواه البخاري (٤٦) ومسلم (١١)' }, ask: 'كم دائرةً لوّنتَ في الأسبوع؟ ______' }
        ] }
    ],
    spot: { n: 4, title: 'سوقُ الفواكه', pic: 'A simple fruit stall, no people: baskets of apples, oranges, bananas and grapes on a wooden stand with an awning. Very thick outlines.',
      diffs: ['one apple fewer in the apple basket', 'the awning has one stripe fewer', 'the bananas are missing', 'an extra orange on the ground'] },
    backKeys: ['c3', 'c5', 'c8', 'c9'],
    blurb: 'كتابُ الأرقامِ من ١ إلى ٢٠ لصغارِنا: يلوّنُ طفلُك الرقمَ المفرّغ ويتتبّعُه بشكليه (١ و1)، ويعُدُّ الأشياءَ في صورٍ فيها العددُ الصحيحُ بالضبط، ثمّ يلوّنُ إطاراتِ العدّ، ويلعبُ «صِلِ الرقمَ بعددِه» و«متاهةَ الأرقام»، ويعُدُّ صلواتِه في جدولِ الأسبوع.',
    bullets: ['الأرقام ١–٢٠ بشكليها', 'صورٌ فيها العددُ الصحيحُ بالضبط', 'إطاراتُ العدِّ للعشرات', 'متاهةُ الأرقامِ وجدولُ الصلوات', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
