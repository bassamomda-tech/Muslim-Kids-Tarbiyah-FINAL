/* rasm-11-data.js — «أكمِلِ الصورةَ بخيالك» · book 11 of the «رسمٌ وتلوين» series (level 2 in the plan's table, ages 5–10).
   «ارسمْ وأكمِل»: every page is a scene from the heroes' life with something missing on purpose, and an open question.
   Every page accepts more than one answer, so the only answers are for «أوجِدِ الفروق». */
(function () {
  var LN = ' Leave the described area completely EMPTY white (no object, no lines there) for the child to draw. Clean thick outlines, medium detail, no writing anywhere.';
  function s(k, title, hero, say, ask, pic, lines) { return { k: k, t: 'scene', title: title, hero: hero, say: say, ask: ask, lines: lines || 0, pic: pic + LN }; }
  var bayt = [
    s('mindhar', 'ماذا يرى يوسفُ في المنظار؟', 'يوسف', 'نظرتُ في المنظارِ إلى السماء… ماذا رأيت؟', 'ارسمْ في الدائرةِ الكبيرةِ ما يراه يوسف: قمرًا؟ نجومًا؟ طيورًا؟', 'YUSUF (9) on the balcony looks through a telescope; next to him a LARGE EMPTY CIRCLE (like a telescope view) fills the upper half of the picture.'),
    s('hadiya', 'ماذا في صندوقِ هديّةِ مريم؟', 'مريم', 'فتحتُ صندوقَ الهديّةِ وفرحت! ماذا كان فيه؟', 'ارسمْ داخلَ الصندوقِ الهديّةَ التي تتمنّاها لمريم.', 'MARYAM (7, full hijab) sits on the floor with a big open gift box in front of her, ribbon and wrapping paper around; the inside of the box and the space above it are EMPTY.'),
    s('mida', 'ماذا على مائدةِ الضيوف؟', 'أنس', 'جاءَ ضيوفٌ إلى بيتِنا، وجهّزنا المائدة.', 'ماذا نقدّمُ لضيوفِنا؟ ارسمِ الطعامَ في الأطباق.', 'A long low table set for guests in the family majlis with cushions around it and EMPTY plates, bowls, cups and trays (nothing on them).'),
    s('ghurfa', 'صمّمْ غرفتَك', 'محمد', 'هذه غرفةٌ فارغة… ستكونُ غرفتَك!', 'ارسمْ فيها سريرَك، وألعابَك، ومكتبتَك، وما تحبّ.', 'An EMPTY bedroom seen from the front: a floor, two walls, a window with curtains and a door; nothing else at all in the room.'),
    s('haqiba', 'حقيبةُ السفرِ إلى الجدّة', 'مريم', 'سنسافرُ لزيارةِ جدّتي! ماذا نضعُ في الحقيبة؟', 'ارسمْ داخلَ الحقيبةِ ما تأخذُه معك في السفر.', 'A big open travel suitcase on a bed seen from above, its inside completely EMPTY, a passport-shaped plain booklet (no writing) and a pair of shoes beside the bed.'),
    s('lawha', 'لوحةُ مريم على الحامل', 'مريم', 'بدأتُ أرسمُ لوحةً على الحامل… أكمِلْها أنت!', 'ماذا ترسمُ على لوحةِ مريم؟', 'MARYAM (7, full hijab) stands with a palette and a brush in front of a big wooden easel; the canvas on the easel is completely EMPTY.'),
    s('maktaba', 'رفوفُ المكتبة', 'يوسف', 'رتّبنا المكتبة، وبقيت رفوفٌ فارغة.', 'ارسمْ على الرفوفِ كتبًا وألعابًا وأشياءَ تحبّها.', 'A tall bookcase with five shelves: the top shelf has a few closed books (no writing on spines), the other four shelves are completely EMPTY; YUSUF stands beside it holding a duster.'),
    s('nafidha', 'ماذا خلفَ النافذة؟', 'محمد', 'نظرتُ من النافذةِ صباحًا… ماذا رأيت؟', 'ارسمْ ما تراه من نافذتِك.', 'MUHAMMAD (3) stands on a small stool looking out of a big window with open curtains; the whole window glass area is completely EMPTY.'),
    s('kaak', 'صينيّةُ الحلوى', 'أنس', 'صنعنا حلوى مع أمّي، والصينيّةُ تنتظر!', 'ارسمْ على الصينيّةِ حلوى العيدِ أو كعكًا.', 'In the kitchen ANAS holds the edge of a big round EMPTY baking tray on the table; bowls, a rolling pin and flour around; MOTHER (full headscarf) smiles in the background.'),
    s('sura', 'صورةُ العائلة', 'يوسف', 'علّقنا إطارًا كبيرًا لصورةِ العائلة… لكنّه فارغ!', 'ارسمْ عائلتَك في الإطار.', 'A living-room wall with a large EMPTY picture frame hanging in the middle, a sofa below it, a lamp and a plant.')
  ];
  var hay = [
    s('tariq', 'الطريقُ إلى المسجد', 'يوسف', 'نريدُ أن نذهبَ إلى المسجد، لكنّ الطريقَ غيرُ مرسوم!', 'ارسمِ الطريقَ من البيتِ إلى المسجد، وما على جانبيه.', 'The family house in the bottom-RIGHT corner and the neighbourhood mosque in the top-LEFT corner; everything between them is completely EMPTY.'),
    s('hadiqa', 'صديقٌ لمحمدٍ في الحديقة', 'محمد', 'أنا في الحديقةِ وحدي… ارسمْ لي صديقًا!', 'ارسمْ صديقًا يلعبُ مع محمد، ولعبةً تلعبانِها.', 'MUHAMMAD (3) stands on the left side of a park with a ball at his feet, swings and trees behind; the right half of the grass is EMPTY.'),
    s('zar', 'ماذا زرعَ أنس؟', 'أنس', 'زرعتُ بذورًا في حديقةِ الحيّ، وها هي كبرت!', 'ارسمْ ما نبتَ في الأحواض: خضارًا أم زهورًا؟', 'ANAS (5) holds a watering can next to three raised garden beds; the soil of the beds and the space above them is completely EMPTY.'),
    s('suq', 'دكّانُ الفاكهة', 'أنس', 'ذهبنا إلى السوق، والصناديقُ فارغة!', 'ارسمِ الفاكهةَ والخضارَ في الصناديق.', 'A fruit and vegetable stall with an awning and six EMPTY wooden crates on its shelves; ANAS and FATHER stand in front holding a basket.'),
    s('minbar', 'ساحةُ المسجد', 'يوسف', 'ساحةُ المسجدِ واسعةٌ وفارغة.', 'ارسمْ فيها نافورةً وأشجارًا ومقاعد.', 'The open courtyard of a mosque surrounded by arcades with the minaret behind; the whole courtyard floor is completely EMPTY.'),
    s('jaar', 'هديّةٌ للجار', 'مريم', 'أعددنا سلّةً لجارتِنا المريضة.', 'ماذا تضعُ في السلّة؟ ارسمْه.', 'MARYAM (7, full hijab) and MOTHER (full headscarf) stand at the neighbour\'s door holding a large EMPTY woven basket between them.'),
    s('mal3ab', 'ملعبُ الحيّ', 'يوسف', 'في ملعبِ الحيّ مكانٌ لم يُبنَ بعد.', 'صمّمْ لعبةً جديدةً للملعب: أرجوحة؟ مِزلقة؟', 'A neighbourhood playground with a fence, a bench and a tree on the edges, and a large EMPTY sandy area in the middle.'),
    s('maktab', 'مكتبةُ الحيّ', 'مريم', 'زرنا مكتبةَ الحيّ… ماذا قرأتَ أنت؟', 'ارسمْ غلافَ كتابٍ تحبُّه — صورةً بلا كتابة.', 'MARYAM (7, full hijab) sits at a library table holding up a big book whose front cover faces the viewer and is completely EMPTY; shelves behind.'),
    s('sayyara', 'سيّارةُ الرحلة', 'محمد', 'السيّارةُ جاهزةٌ للرحلة، لكنّ السقفَ فارغ!', 'ارسمْ ما نحملُه فوقَ السيّارة.', 'The family car parked in front of the house with an EMPTY roof rack and an EMPTY area above it; MUHAMMAD stands by the open car door.'),
    s('lafita', 'لافتةُ السوقِ الخيريّ', 'أنس', 'سنقيمُ سوقًا خيريًّا في المدرسة!', 'ارسمْ على اللوحةِ ما سنبيعُه — صورًا بلا كتابة.', 'A table with a tablecloth outside a school with a big EMPTY sign-board on two poles above it; ANAS and YUSUF stand behind the table.')
  ];
  var rihla = [
    s('shabaka', 'سمكةُ أبي يوسف', 'يوسف', 'خرجنا للصيدِ مع أبي، وفي الشبكةِ سمكة!', 'ارسمِ السمكةَ التي اصطادها أبي، وارسمْ معها سمكًا آخر.', 'FATHER and YUSUF in a small rowing boat on a lake; FATHER pulls up a fishing net that is completely EMPTY inside.'),
    s('khayma', 'خيمةُ المخيّم', 'أنس', 'نصبنا الخيمةَ في البرّ.', 'ماذا تضعُ حولَ الخيمة؟ نارًا للشواء؟ نجومًا في السماء؟', 'A family tent in the countryside at dusk with YUSUF and ANAS sitting at its door; the ground in front of the tent and the sky are EMPTY.'),
    s('jabal', 'ما وراءَ الجبل؟', 'مريم', 'صعدنا التلّة… ماذا وراءَ الجبل؟', 'ارسمْ ما تتخيّلُه خلفَ الجبل.', 'MARYAM (7, full hijab) and YUSUF stand on a hilltop looking towards a mountain; the whole area beyond the mountain and the sky are EMPTY.'),
    s('shati', 'على الشاطئ', 'محمد', 'بنيتُ بيتًا من الرمل، والشاطئُ واسع.', 'ارسمْ على الشاطئِ وفي البحرِ ما تحبّ.', 'MUHAMMAD (3) kneels by a small sand castle on a beach; the rest of the sand and the sea are EMPTY.'),
    s('bustan', 'شجرةُ البستان', 'أنس', 'هذه شجرةٌ كبيرةٌ بلا ثمر!', 'ارسمْ على الشجرةِ ثمرًا تحبُّه، وطيرًا على أغصانِها.', 'ANAS (5) stands under a big tree with many bare branches and leaves but NO fruit; a basket at his feet is EMPTY.'),
    s('qitar', 'نافذةُ القطار', 'يوسف', 'نسافرُ بالقطار، والنافذةُ كبيرة.', 'ارسمْ ما تراه من نافذةِ القطار.', 'Inside a train carriage: YUSUF and ANAS sit by a very large window whose whole glass area is completely EMPTY.'),
    s('sama', 'سماءُ الرحلة', 'مريم', 'استلقينا على العشبِ ننظرُ إلى السماء.', 'ارسمْ في السماءِ غيومًا أو طيورًا أو نجومًا — بلا وجوه.', 'MARYAM (full hijab) and MOTHER (full headscarf) sit on a picnic blanket on grass at the bottom of the picture; the whole sky above is EMPTY.'),
    s('nahr', 'جسرُ النهر', 'يوسف', 'نريدُ أن نعبرَ النهر… ولا جسر!', 'صمّمْ جسرًا يعبرُ عليه الناس.', 'A river with two banks: YUSUF and FATHER stand on the right bank looking across; there is NO bridge, the water and the space over it are EMPTY.'),
    s('hadiqat', 'حديقةُ الحيوان', 'أنس', 'في حديقةِ الحيوانِ أقفاصٌ واسعةٌ فارغة!', 'ارسمْ في كلِّ مكانٍ حيوانًا خلقه الله.', 'A spacious nature park with three large open enclosures with trees, rocks and water troughs, all EMPTY of animals; ANAS and FATHER stand at the fence.'),
    s('dhikra', 'أجملُ ما في رحلتي', 'محمد', 'انتهت الرحلة… ما أجملُ شيءٍ رأيته؟', 'ارسمْه في الإطار، واحكِه لأهلك.', 'MUHAMMAD (3) holds up a large EMPTY drawing paper in front of him in the car on the way home, smiling.', 1)
  ];
  function sec(key, title, icon, color, hero, tag, guide, pages) {
    return { key: key, title: title, icon: icon, color: color, hero: hero, tagline: tag, guide: guide, does: ['إكمالُ عشرةِ مشاهدَ بالخيال', 'الإجابةُ عن سؤالٍ مفتوح بالرسم'], skills: ['الخيال', 'السرد بالرسم', 'التخطيط'], pages: pages };
  }
  window.RASM_BOOK = {
    no: 11, level: 2, slug: 'khayal', art: 'art/rasm-11/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'أكمِلِ الصورةَ بخيالك', sub: 'ثلاثون مشهدًا من حياةِ الأبطال ينقصُها شيء: في البيت، وفي الحيِّ والمسجد، وفي الرحلةِ والطبيعة',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ١١ · لكلِّ الأعمار (٥–١٠ سنوات)',
    ages: '٥ – ١٠', heroes: ['يوسف', 'مريم', 'أنس', 'محمد'], corner: '', certAyah: 'dhariyat20_21',
    coverPic: 'The four siblings around a big sheet of paper on the floor, each drawing their own part of an imaginary landscape: YUSUF a bridge, MARYAM a garden, ANAS a tree, MUHAMMAD a big sun (no face); crayons everywhere, their drawings seem to come alive around them as simple line shapes. Leave the top third calm for the title. No writing.',
    levelNote: 'كلُّ صفحةٍ تقبلُ أكثرَ من جواب. يرسمُ الصغيرُ أشكالًا بسيطة، ويرسمُ الكبيرُ مشهدًا كاملًا، وكلاهما صحيح.',
    galleryAsk: 'ارسمْ مشهدًا من خيالِك بلا أيِّ صورةٍ تساعدُك، ثمّ احكِ قصّتَه لأهلك!',
    fmx: {
      aims: ['أن يطلقَ الطفلُ خيالَه ويعبّرَ عنه بالرسم.', 'أن يكملَ مشهدًا ناقصًا بما يناسبُه.', 'أن يحكيَ قصّةَ رسمتِه بالكلام.', 'أن يرى أنّ للسؤالِ أكثرَ من جوابٍ صحيح.', 'أن يحبَّ البيتَ والحيَّ والمسجدَ والطبيعة.'],
      bookP: ['كتابُ <b>«ارسمْ وأكمِل»</b>: في كلِّ صفحةٍ مشهدٌ من حياةِ الأبطالِ ينقصُه شيءٌ عن قصد، وسؤالٌ مفتوح: ماذا يرى يوسفُ في المنظار؟ ماذا في صندوقِ هديّةِ مريم؟ ارسمْ ما زرعَه أنس… ولكلِّ قسمٍ عشرُ صفحات: <b>في البيت</b>، و<b>في الحيِّ والمسجد</b>، و<b>في الرحلةِ والطبيعة</b>.', 'الكتابُ مناسبٌ لكلِّ الأعمار، وكلُّ صفحةٍ تقبلُ أكثرَ من جواب؛ فلا حلولَ له إلّا «أوجِدِ الفروق».'],
      why: [{ h: 'الخيالُ نعمة', ev: { key: 'dhariyat20_21' }, p: ['الخيالُ نعمةٌ من الله: به يخطّطُ الطفلُ، ويحلُّ المشكلات، ويتصوّرُ ما لم يرَه. وحين نسألُه «ماذا ترى؟» ثمّ نستمعُ إلى قصّةِ رسمتِه، نعلّمُه أنّ رأيَه مهمّ.'] }],
      say: [['يوسف', 'ماذا تتخيّل؟'], ['مريم', 'أكمِلْ لوحتي!'], ['أنس', 'ارسمْ ما زرعتُ!'], ['محمد', 'ارسمْ لي صديقًا!']]
    },
    sections: [
      sec('bayt', 'في البيت', '🏠', '#C2185B', 'مريم', 'المنظار، والهديّة، والمائدة، وغرفتي…', 'في البيتِ أشياءُ كثيرةٌ تنتظرُ خيالَك: منظارُ يوسف، وهديّةُ مريم، ومائدةُ الضيوف، وغرفتُك أنت!', bayt),
      sec('hayy', 'في الحيِّ والمسجد', '🕌', '#1F8A5B', 'يوسف', 'الطريق، والحديقة، والسوق، وساحةُ المسجد…', 'نخرجُ إلى الحيّ: نرسمُ الطريقَ إلى المسجد، وصديقًا لمحمد، وما زرعَه أنس، ونملأُ دكّانَ الفاكهة.', hay),
      sec('rihla', 'في الرحلةِ والطبيعة', '🏕️', '#2E6FB0', 'أنس', 'الصيد، والخيمة، والجبل، والشاطئ…', 'هيّا في رحلة! ماذا في شبكةِ أبي؟ وما وراءَ الجبل؟ وماذا نرى من نافذةِ القطار؟ أكمِلِ الصورَ بخيالِك.', rihla)
    ],
    noAnswersNote: 'صفحاتُ هذا الكتابِ كلُّها تقبلُ أكثرَ من جواب؛ فالحلولُ هنا لـ«أوجِدِ الفروق» فقط.',
    spot: { n: 5, title: 'رحلةُ العائلة', pic: 'A family picnic spot by a lake, no people: a picnic blanket with a basket, a parked car, a tent, a tree with a swing, a boat on the lake, mountains behind.',
      diffs: ['the swing is missing', 'the boat has no oars', 'one mountain fewer', 'the picnic basket has no handle', 'the tent door is closed'] },
    backKeys: ['mindhar', 'hadiya', 'tariq', 'shabaka'],
    blurb: 'ثلاثون مشهدًا من حياةِ يوسفَ ومريمَ وأنسٍ ومحمدٍ ينقصُها شيءٌ عن قصد، وسؤالٌ مفتوحٌ يطلقُ خيالَ طفلِك: ماذا يرى يوسفُ في المنظار؟ ماذا في صندوقِ الهديّة؟ ما الطريقُ إلى المسجد؟ ماذا في شبكةِ الصيد؟ كتابٌ لكلِّ الأعمار، وكلُّ جوابٍ فيه صحيح.',
    bullets: ['٣٠ مشهدًا في ٣ أقسام', 'سؤالٌ مفتوحٌ في كلِّ صفحة', 'لكلِّ الأعمار، ولا جوابَ خاطئ', 'معرضُ رسوماتي وأوجِدِ الفروق', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
