/* rasm-2-data.js — «أتتبّعُ حروفي وألوّنُها» · book 2 of the «رسمٌ وتلوين» series (level 1, ages 4–6).
   Replaces the two old Arabic-letters PDFs. 28 letters in 4 sections of 7; two pages per letter
   (hollow letter + word picture · tracing, letter forms and a find-the-letter grid) and a review per section. */
(function () {
  // [letter, name, word, picture brief, hero]
  var L = [
    ['ا', 'الألف', 'أرنب', 'a rabbit sitting in the grass, long ears'], ['ب', 'الباء', 'بطّة', 'a duck swimming on a little pond'], ['ت', 'التاء', 'تمر', 'a bunch of dates hanging from a palm frond, and three dates on a plate'],
    ['ث', 'الثاء', 'ثوب', 'a boy\'s white thobe hanging on a hanger, no person'], ['ج', 'الجيم', 'جمل', 'a camel with one hump standing on sand'], ['ح', 'الحاء', 'حمامة', 'a pigeon (dove) standing on a low wall'],
    ['خ', 'الخاء', 'خيمة', 'a desert tent with an open door flap and a small palm tree'],
    ['د', 'الدال', 'دلّة', 'an Arabic coffee pot (dallah) with a long curved spout and a small cup'], ['ذ', 'الذال', 'ذرة', 'a corn cob with leaves'], ['ر', 'الراء', 'رمّان', 'two pomegranates, one cut open showing seeds'],
    ['ز', 'الزاي', 'زيتون', 'an olive branch with olives and leaves'], ['س', 'السين', 'سمكة', 'a fish with big fins and bubbles'], ['ش', 'الشين', 'شمس', 'a big sun with rays — NO face, just a circle and rays'],
    ['ص', 'الصاد', 'صندوق', 'a wooden treasure chest (box) with a lid and metal corners'],
    ['ض', 'الضاد', 'ضفدع', 'a frog sitting on a lily pad'], ['ط', 'الطاء', 'طائرة', 'a passenger aeroplane flying among two clouds (no writing on it)'], ['ظ', 'الظاء', 'ظرف', 'a closed envelope with a heart-shaped seal (no writing, no stamp text)'],
    ['ع', 'العين', 'عنب', 'a bunch of grapes with a leaf'], ['غ', 'الغين', 'غيمة', 'a fluffy cloud with raindrops (no face)'], ['ف', 'الفاء', 'فانوس', 'a traditional Ramadan lantern with a ring on top'], ['ق', 'القاف', 'قمر', 'a crescent moon with two stars — NO face'],
    ['ك', 'الكاف', 'كأس', 'a simple trophy cup with two handles (no writing)'], ['ل', 'اللام', 'ليمون', 'two lemons with leaves'], ['م', 'الميم', 'مسجد', 'a small mosque with a dome and one minaret'], ['ن', 'النون', 'نحلة', 'a bee flying near a flower (natural insect)'],
    ['ه', 'الهاء', 'هديّة', 'a gift box with a big ribbon bow'], ['و', 'الواو', 'وردة', 'one rose with leaves'], ['ي', 'الياء', 'يمامة', 'a turtle-dove (yamama) sitting on a branch']
  ];
  var SEC = [['أ', 'من الألف إلى الخاء', '#E53935', 'أنس'], ['ب', 'من الدال إلى الصاد', '#1E88E5', 'محمد'], ['ج', 'من الضاد إلى القاف', '#1F8A5B', 'أنس'], ['د', 'من الكاف إلى الياء', '#8E24AA', 'محمد']];
  var SHOW = [3, 0, 5, 1, 6, 2, 4];
  var sections = SEC.map(function (s, si) {
    var pages = [], letters = L.slice(si * 7, si * 7 + 7);
    letters.forEach(function (x, i) {
      var h = i % 2 ? 'محمد' : 'أنس';
      pages.push({ k: 'w' + (si * 7 + i), t: 'L1', letter: x[0], word: x[2], title: 'حرفُ ' + x[1] + ' (' + x[0] + ')', cap: x[2], hero: h, say: 'هذا حرفُ <b>' + x[1] + '</b>. لوّنِ الحرفَ الكبير، ثمّ لوّنِ ال' + (x[2].charAt(0) === 'أ' ? '' : '') + 'صورة: <b>' + x[2] + '</b>.',
        pic: 'ONE single object, centred on plain white, thick outlines, large simple areas: ' + x[3] + '.' });
      pages.push({ t: 'L2', letter: x[0], title: 'أتتبّعُ حرفَ ' + x[1], hero: h === 'أنس' ? 'محمد' : 'أنس', say: 'امشِ بالقلمِ على الحرفِ الرماديّ من اليمين، ثمّ ابحثْ عن حرفِ <b>' + x[0] + '</b> في الشبكة.' });
    });
    pages.push({ t: 'act', k: 'match', title: 'مراجعة: صِلِ الحرفَ بصورته', hero: s[3], say: 'صِلْ كلَّ حرفٍ بالصورةِ التي تبدأُ به.', tall: true,
      left: letters.map(function (x) { return { big: x[0] }; }), right: letters.map(function (x, i) { return { ref: 'w' + (si * 7 + i), label: x[2] }; }), show: SHOW });
    return { key: 'h' + (si + 1), title: 'الحروف ' + s[1], icon: s[0], color: s[2], hero: s[3], tagline: letters.map(function (x) { return x[0]; }).join(' · '),
      guide: 'في هذا القسمِ سبعةُ حروف. لكلِّ حرفٍ صفحتان: نلوّنُ الحرفَ وصورتَه، ثمّ نتتبّعُه ونعرفُ أشكالَه ونبحثُ عنه. وفي آخرِ القسمِ مراجعة.',
      does: ['تلوينُ ٧ حروفٍ مفرّغةٍ وصورِها', 'تتبّعُ الحرفِ ومعرفةُ أشكالِه', 'البحثُ عن الحرفِ في شبكة', 'مراجعة: صِلِ الحرفَ بصورته'], skills: ['الحروف', 'التتبّع', 'الملاحظة', 'المفردات'],
      pages: pages };
  });
  window.RASM_BOOK = {
    no: 2, level: 1, slug: 'huruf', art: 'art/rasm-02/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'أتتبّعُ حروفي وألوّنُها', sub: 'الحروفُ العربيّةُ الثمانيةُ والعشرون: ألوّنُ الحرفَ وصورتَه، وأتتبّعُه، وأعرفُ أشكالَه — مع أنسٍ ومحمد',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ٢ · المستوى ١: البراعم (٤–٦ سنوات)',
    ages: '٤ – ٦', heroes: ['أنس', 'محمد'], corner: 'بستان القرآن', certAyah: 'alaq4',
    coverPic: 'ANAS (5) and MUHAMMAD (3) sit at a low table colouring big cut-out paper shapes in the form of simple abstract curvy strokes (NOT readable letters), with a rabbit soft toy, a duck toy and a lantern on the table; bright classroom corner with a window and a plant. Leave the top third calm for the title. Absolutely no letters, writing or numbers anywhere.',
    levelNote: 'كلُّ حرفٍ في صفحتين. ونقترحُ حرفًا أو حرفين في اليوم، مع النطقِ بصوتِ الحرفِ لا باسمِه فقط.',
    fmx: {
      aims: ['أن يعرفَ الطفلُ الحروفَ العربيّةَ الثمانيةَ والعشرين بأسمائها وأصواتِها.', 'أن يتتبّعَ شكلَ الحرفِ بالقلمِ من اليمين.', 'أن يعرفَ أشكالَ الحرفِ في أوّلِ الكلمةِ ووسطِها وآخرِها.', 'أن يربطَ كلَّ حرفٍ بكلمةٍ وصورة.', 'أن يحبَّ لغةَ القرآنِ الكريم.'],
      bookP: ['هذا الكتابُ يحلُّ محلَّ ملفّي «تلوينِ الحروفِ العربيّة» و«تدريبِ الكتابة»، ويجمعُهما في كتابٍ واحد. لكلِّ حرفٍ <b>صفحتان</b>: حرفٌ كبيرٌ مفرّغٌ للتلوين مع صورةِ كلمةٍ تبدأُ به، ثمّ صفحةُ <b>تتبّع</b> و<b>أشكالِ الحرف</b> و<b>«ابحثْ عن الحرف»</b>. وفي آخرِ كلِّ قسمٍ مراجعة: «صِلِ الحرفَ بصورته».'],
      why: [{ h: 'لغةُ القرآن', ev: { key: 'alaq4' }, p: ['اللغةُ العربيّةُ لغةُ القرآنِ الكريم. وحين يحبُّ الطفلُ حروفَها ويكتبُها بيدِه، يقتربُ من كتابِ ربِّه، ويستعدُّ لقراءتِه بنفسِه.'] }],
      say: [['أنس', 'أ… أرنب!'], ['محمد', 'ب… بطّة!']]
    },
    sections: sections,
    spot: { n: 4, title: 'ركنُ الحروف في الصفّ', pic: 'A cosy reading corner in a classroom, no people: a low bookshelf with closed books (no writing on spines), a rug, a soft rabbit toy, a lantern, a potted plant, a small table with crayons. Thick outlines.',
      diffs: ['the rabbit toy has one ear', 'a crayon is missing from the table', 'the lantern has no ring', 'the plant has one leaf more'] },
    backKeys: ['w0', 'w4', 'w20', 'w23'],
    blurb: 'كتابٌ واحدٌ للحروفِ العربيّةِ الثمانيةِ والعشرين: يلوّنُ طفلُك الحرفَ الكبيرَ المفرّغ وصورةَ كلمةٍ تبدأُ به، ثمّ يتتبّعُه بالقلم، ويتعرّفُ أشكالَه في أوّلِ الكلمةِ ووسطِها وآخرِها، ويبحثُ عنه في شبكةِ الحروف. مع أنسٍ ومحمد.',
    bullets: ['٢٨ حرفًا في ٦٠ صفحة نشاط', 'حرفٌ مفرّغٌ من الخطّ نفسِه، وصورةُ كلمة', 'تتبّعٌ، وأشكالُ الحرف، و«ابحث عن الحرف»', '٤ صفحاتِ مراجعة', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
