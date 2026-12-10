/* rasm-5-data.js — «رمضانُ والعيد — ألوّنُ فرحتي» · book 5 of the «رسمٌ وتلوين» series (level 2, ages 5–8).
   Rendered by activity-book.js. `pic` = the line-art brief (English) that becomes a prompt in Books/Prompts-Rasm-Talwin.md;
   picture files (l01.png …) are numbered by RASM_PREP in book order. Verses: keys of rasm-ayat.js (verified text). */
window.RASM_BOOK = {
  no: 5, level: 2, slug: 'ramadan', art: 'art/rasm-05/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
  title: 'رمضانُ والعيد', sub: 'ألوّنُ فرحتي — نستقبلُ الشهرَ، ونصومُ ونُعطي، ونفرحُ بالعيد مع يوسفَ ومريمَ وأنسٍ ومحمد',
  kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ٥ · المستوى ٢: الزهور (٥–٨ سنوات)',
  ages: '٥ – ٨', heroes: ['يوسف', 'مريم', 'أنس', 'محمد'], corner: 'واحة العبادة', certAyah: 'qadr1',
  coverPic: 'the four siblings on the flat rooftop of their home at sunset in the last evening of Sha‘ban: YUSUF points at a thin new crescent moon low in the pink-orange sky, MARYAM holds a glowing paper lantern, ANAS hangs a string of eight-pointed star decorations, MUHAMMAD claps happily; the minaret of the neighbourhood mosque and palm trees in the background. Leave the top third as calm open sky for the title.',
  levelNote: 'خطوطٌ واضحةٌ ومساحاتٌ متوسّطة، وأنشطةٌ تحتاجُ قليلًا من القراءة بمساعدةِ الكبار.',
  fmx: {
    bookP: ['هذا كتابُ رمضانَ والعيدِ للصغار: يلوّنُ فيه الطفلُ <b>استقبالَ الهلال</b>، و<b>يومَ الصائم</b> من السَّحورِ إلى التراويح، و<b>العطاءَ</b> في زكاةِ الفطرِ والصدقة، ثمّ <b>فرحةَ العيد</b>. وفي كلِّ صفحةٍ آيةٌ أو حديثٌ قصيرٌ يقرؤه معه الكبير.'],
    why: [{ h: 'رمضانُ شهرُ القرآن', ev: { key: 'baqara185' }, p: ['نريدُ أن يحبَّ الطفلُ رمضانَ قبلَ أن يصومَه كلَّه: يزيّنُ البيت، ويساعدُ في الإفطار، ويحملُ الطبقَ إلى الجار، ويعدُّ أيّامَ الشهرِ في تقويمِه. والتلوينُ يجعلُ هذه الذكرياتِ قريبةً من قلبِه.'] }],
    say: [['يوسف', 'رأيتُ الهلال!'], ['مريم', 'رمضانُ كريم!'], ['أنس', 'أحملُ الطبقَ للجار!'], ['محمد', 'عيدٌ مبارك!']]
  },
  sections: [
    { key: 'ahlan', title: 'أهلًا رمضان', icon: '🌙', color: '#6C4AB6', hero: 'يوسف', tagline: 'نرى الهلال، ونزيّنُ البيت، ونصمّمُ الفانوس',
      guide: 'رأينا الهلال! جاءَ رمضانُ شهرُ الخير. في هذا القسمِ نلوّنُ الهلالَ وزينةَ البيت، ونصمّمُ فانوسَنا، ونرسمُه خطوةً خطوة.',
      does: ['تلوينُ رؤيةِ الهلالِ وزينةِ البيت', 'تصميمُ فانوسٍ بالزخارف', 'إكمالُ نصفِ الفانوس، وصِلُ النقاط', 'رسمُ فانوسٍ خطوةً خطوة'], skills: ['التلوين', 'التماثل', 'التسلسل', 'التصميم'],
      pages: [
        { k: 'hilal', t: 'color', title: 'نرى الهلال', hero: 'يوسف', say: 'صعدنا إلى السطحِ مع أبي، ورأينا الهلالَ الرقيق. لوّنِ السماءَ بألوانِ المغرب.', ev: { t: '«صوموا لرؤيتِه، وأفطِروا لرؤيتِه».', ref: 'رواه البخاري (١٩٠٩) ومسلم (١٠٨١)' },
          pic: 'Sunset on the flat rooftop of a family home: FATHER points to a very thin new crescent moon low in the sky; YUSUF and ANAS stand beside him looking up, MUHAMMAD sits on FATHER\'s shoulders; a low rooftop wall, potted plants, the neighbourhood mosque minaret and palm trees behind. Large simple sky area.' },
        { k: 'zina', t: 'color', title: 'زينةُ البيت', hero: 'مريم', say: 'زيّنّا البيتَ بالفوانيسِ والنجوم. لوّنْ كلَّ فانوسٍ بلونٍ مختلف!', ev: { key: 'baqara185' },
          pic: 'A cosy living room decorated for Ramadan, no people: strings of hanging lanterns and eight-pointed stars across the ceiling, a big lantern on a low table, floor cushions, a window showing a crescent moon and stars, a bowl of dates. Plain decorations with absolutely no writing.' },
        { k: 'fanus', t: 'design', title: 'صمّمْ فانوسَك', hero: 'أنس', say: 'هذا فانوسٌ فارغ. زيّنْ زجاجَه بالنجومِ والأهلّةِ والنقوش، ثمّ لوّنه.', ask: 'أيُّ لونٍ سيكونُ ضوءُ فانوسِك؟',
          pic: 'One large traditional Ramadan lantern (fanous) as an EMPTY template: a domed cap with a ring on top, six tall plain glass panels with completely blank insides, a small base; centred, filling the page, thick outlines, no decoration inside the panels.' },
        { t: 'half', title: 'أكمِلْ نصفَ الفانوس', hero: 'يوسف', say: 'ارسمْ نصفَ الفانوسِ الأيسرَ كالمرآة: انظرْ إلى النصفِ الأيمن، وانقلْه نقطةً نقطة.',
          pic: 'One traditional Ramadan lantern with a domed cap, a ring on top, pointed-arch window panels with simple star cut-outs and a small base, perfectly left-right symmetrical, centred, filling the frame, plain white background.' },
        { t: 'dots', title: 'صِلِ النقاط: الهلال', hero: 'محمد', say: 'صِلِ النقاطَ من ١ إلى ١٦ فيظهرُ الهلال! ثمّ ارسمْ حولَه نجومًا.', shape: 'crescent', box: [5, 4, 44, 40],
          pic: 'A quiet night scene: the neighbourhood mosque with a dome and one minaret on the right side, palm trees, little houses; the WHOLE upper-left part of the sky is completely empty white (no moon, no stars, no clouds there) because the child will draw the crescent there.' },
        { t: 'steps', title: 'ارسمْ فانوسًا خطوةً خطوة', hero: 'يوسف', say: 'انظرْ إلى الخطوات الستّ، ثمّ ارسمْ فانوسَك في المربّعين.', ask: 'أين تعلّقُ فانوسَك؟ ارسمْ له مكانًا.',
          pic: 'A step-by-step drawing guide of a Ramadan lantern in SIX panels arranged 3 columns × 2 rows, separated by thin lines; panel 1 (top-RIGHT) shows only a ring and a small dome cap, each next panel (moving LEFT along the top row, then the bottom row from right to left) adds a few new lines: the body outline, the panels, the base, the window shapes, and panel 6 (bottom-LEFT) is the finished lantern. Same size and position in every panel.' }
      ] },
    { key: 'sawm', title: 'يومُ الصائم', icon: '🍽️', color: '#E07B00', hero: 'أنس', tagline: 'من السَّحورِ إلى التراويح',
      guide: 'نستيقظُ للسَّحور، ونقرأُ القرآن، ونحملُ الطبقَ إلى جارِنا، ونجتمعُ على الإفطار، ثمّ نصلّي التراويح. لوّنْ يومَ الصائمِ معي!',
      does: ['تلوينُ السَّحورِ والقرآنِ والإفطار', 'تلوينٌ بالأرقام: مائدةُ الإفطار', 'إكمالُ مائدةٍ فارغة', 'تقويمُ رمضان: ٣٠ هلالًا'], skills: ['التلوين بالأرقام', 'الخيال', 'العدّ', 'العادات اليوميّة'],
      pages: [
        { k: 'suhur', t: 'color', title: 'السَّحور', hero: 'أنس', say: 'قبلَ الفجرِ أكلنا السَّحور: تمرًا ولبنًا وخبزًا. لوّنِ المائدة!', ev: { t: '«تسحَّروا؛ فإنّ في السَّحورِ بركة».', ref: 'رواه البخاري (١٩٢٣) ومسلم (١٠٩٥)' },
          pic: 'Before dawn in the family kitchen: FATHER, YUSUF and ANAS sit at a low table eating suhoor — a bowl of dates, a jug of milk, cups, flat bread, a small plate of cheese; a dark window with a few stars and a hanging lantern. Calm sleepy mood.' },
        { k: 'quran', t: 'color', title: 'نقرأُ القرآن', hero: 'مريم', say: 'أقرأُ القرآنَ مع أمّي بعد العصر. لوّنِ الوسائدَ والسجّادة.', ev: { key: 'muzzammil4x' },
          pic: 'MARYAM and MOTHER sit on floor cushions on a patterned rug by a window; a closed Qur\'an rests on a carved wooden folding stand (rahl) in front of them, its cover plain with no writing; a potted plant and a small lantern nearby. Both in full hijab.' },
        { k: 'jar', t: 'color', title: 'طبقٌ للجار', hero: 'أنس', say: 'حملتُ طبقَ الإفطارِ إلى جارِنا. لوّنِ الطبقَ والباب.', ev: { t: '«إذا طبختَ مرقةً فأكثِرْ ماءَها، وتعاهَدْ جيرانَك».', ref: 'رواه مسلم (٢٦٢٥)' },
          pic: 'ANAS carefully carries a covered dish with both hands towards the neighbour\'s front door; FATHER walks beside him; the neighbour\'s door with a doormat and a potted plant, a street lamp, evening sky.' },
        { k: 'iftar', t: 'cbn', title: 'مائدةُ الإفطار', hero: 'أنس', say: 'لوّنْ كلَّ رقمٍ بلونِه، كما في المفتاح.', ev: { t: '«ذهبَ الظمأُ، وابتلّتِ العروق، وثبتَ الأجرُ إن شاء الله».', ref: 'دعاءُ الإفطار · رواه أبو داود (٢٣٥٧)' },
          key: [['١', 'بنّيّ', '#8D5A3B'], ['٢', 'أحمر', '#E53935'], ['٣', 'أخضر', '#43A047'], ['٤', 'أصفر', '#FDD835'], ['٥', 'أزرق', '#1E88E5'], ['٦', 'برتقاليّ', '#FB8C00']], marks: [[44,57,0],[53,60,0],[50,66,4],[24,71,3],[26,79,0],[18,57,5],[15,62,1],[49,49,1],[80,61,5],[72,69,2],[85,70,2],[58,77,4],[50,19,3],[12,9,3],[88,8,3],[29,24,3],[73,24,3],[12,39,3],[88,36,3],[35,51,4],[69,51,4]],
          pic: 'An iftar table seen from the front, no people: a large bowl of dates, a water jug and glasses, a soup bowl, a basket of round bread, a plate of salad, a jug of orange juice, a lantern; very LARGE simple areas, few details, bold outlines.' },
        { t: 'scene', title: 'أكمِلِ المائدة', hero: 'مريم', say: 'المائدةُ جاهزة، لكنّ الأطباقَ فارغة!', ask: 'ماذا تضعُ على مائدةِ الإفطار؟ ارسمْه في الأطباق.', ev: { t: '«مَن فطّرَ صائمًا كان له مثلُ أجرِه».', ref: 'رواه الترمذي (٨٠٧) وصحّحه' },
          pic: 'An iftar table with a tablecloth, five EMPTY plates, empty bowls and empty cups, a jug and a lantern; nothing at all on the plates and bowls (the child will draw the food); a window with sunset behind.' },
        { k: 'tarawih', t: 'color', title: 'صلاةُ التراويح', hero: 'يوسف', say: 'صلّينا التراويحَ في المسجد. لوّنِ السجّادَ والقناديل.', ev: { t: '«مَن قامَ رمضانَ إيمانًا واحتسابًا غُفِرَ له ما تقدّمَ من ذنبِه».', ref: 'رواه البخاري (٣٧) ومسلم (٧٥٩)' },
          pic: 'Inside a mosque at night: one straight row of men and boys only (FATHER, YUSUF, ANAS and two other men) standing in prayer shoulder to shoulder, all FACING LEFT towards the mihrab on the left wall; hanging lamps, arches, a patterned carpet with prayer lines. No women in this picture.' },
        { t: 'act', k: 'ramadan', title: 'تقويمُ رمضان', hero: 'محمد', say: 'كلَّ يومٍ نصومُ — أو نصومُ بعضَه — نلوّنُ هلالًا. كم هلالًا ستلوّن؟' }
      ] },
    { key: 'ata', title: 'العطاء', icon: '🤲', color: '#1A9B7B', hero: 'يوسف', tagline: 'نُعطي ونفرحُ بالعطاء',
      guide: 'رمضانُ شهرُ الكرم: نُخرجُ زكاةَ الفطر، ونضعُ الصدقة، ونجهّزُ سلالَ الطعام، ونرحمُ الحيوان. لوّنْ صفحاتِ العطاء!',
      does: ['تلوينُ زكاةِ الفطرِ والصدقة', 'تلوينُ سلالِ الطعام', 'الرحمةُ بالحيوان'], skills: ['التلوين', 'الحوار', 'الكرم'],
      pages: [
        { k: 'fitr', t: 'color', title: 'زكاةُ الفطر', hero: 'يوسف', say: 'قبلَ العيدِ نُخرجُ زكاةَ الفطرِ طعامًا للفقراء. لوّنِ الأكياس.', ev: { t: '«فرضَ رسولُ اللهِ ﷺ زكاةَ الفطرِ صاعًا من تمرٍ، أو صاعًا من شعير…».', ref: 'رواه البخاري (١٥٠٣) ومسلم (٩٨٤)' },
          pic: 'No people: cloth sacks and paper bags full of food lined up on a wooden table — dates, rice, wheat, flour — tied with string, a wooden measuring scoop (sa\') beside them; a mosque window in the background. Large simple shapes.' },
        { k: 'sadaqa', t: 'color', title: 'صندوقُ الصدقة', hero: 'يوسف', say: 'وضعتُ صدقتي في الصندوقِ ولم أخبرْ أحدًا. لوّنِ الصندوق.', ev: { t: '«اتّقوا النارَ ولو بشقِّ تمرة».', ref: 'رواه البخاري (١٤١٧) ومسلم (١٠١٦)' },
          pic: 'YUSUF drops a coin into a wooden charity box with a slot, standing by a mosque door with carved arches; shoes on a shelf beside the door; the charity box is plain with no writing.' },
        { k: 'silal', t: 'color', title: 'سلالُ الطعام', hero: 'مريم', say: 'جهّزنا سلالَ الطعامِ للعائلاتِ المحتاجة. لوّنْ ما في السلال.', ev: { key: 'insan8' },
          pic: 'Inside the family home: MOTHER and MARYAM on one side of a big table and FATHER and ANAS on the other side, packing food baskets — bread, rice, dates, oil bottles, fruit — into woven baskets; several baskets ready on the floor.' },
        { k: 'qitta', t: 'color', title: 'محمدٌ يسقي القطّة', hero: 'محمد', say: 'القطّةُ عطشانة! وضعتُ لها ماءً. لوّنِ القطّةَ والوعاء.', ev: { t: '«في كلِّ كبدٍ رطبةٍ أجر».', ref: 'رواه البخاري (٢٣٦٣) ومسلم (٢٢٤٤)' },
          pic: 'MUHAMMAD (3) crouches in the courtyard and puts a bowl of water down for a thirsty cat (natural cat, no clothes); a potted plant, a doorway, a small lantern on the wall.' }
      ] },
    { key: 'eid', title: 'عيدٌ مبارك', icon: '🎉', color: '#C2185B', hero: 'مريم', tagline: 'نفرحُ بالعيد ونُفرحُ غيرَنا',
      guide: 'جاءَ العيد! نلبسُ الجديد، ونذهبُ إلى المصلّى نكبّر، ونزورُ الجدّين، ونتبادلُ الهدايا والحلوى. لوّنْ فرحتَك!',
      does: ['تلوينُ صلاةِ العيدِ والزيارةِ والهدايا', 'تلوينٌ بالأرقام: كعكُ العيد', 'تصميمُ بطاقةِ العيد'], skills: ['التلوين بالأرقام', 'التصميم', 'صلةُ الرحم'],
      pages: [
        { k: 'musalla', t: 'color', title: 'إلى المصلّى', hero: 'أنس', say: 'أكلنا تمراتٍ ثمّ ذهبنا إلى المصلّى نكبّر. لوّنْ ثيابَ العيد!', ev: { t: 'كان رسولُ اللهِ ﷺ لا يخرجُ يومَ الفطرِ حتّى يأكلَ تمرات.', ref: 'رواه البخاري (٩٥٣)' },
          pic: 'Early Eid morning: FATHER, YUSUF, ANAS and MUHAMMAD in new clean thobes walk happily along a street towards an open prayer ground with a low wall and a minaret in the distance; other men and boys walk ahead; balloons tied to a gate; sunrise.' },
        { k: 'thiyab', t: 'color', title: 'ثيابُ العيد', hero: 'مريم', say: 'هذه ثيابُ العيدِ الجديدة! لوّنْها بأجملِ الألوان.',
          pic: 'No people: new Eid clothes laid neatly on a bed — a boy\'s thobe and kufi, a girl\'s long dress and a matching hijab scarf, a small toddler thobe; new shoes on the floor, a gift box with a ribbon; a window with morning light.' },
        { k: 'jadd', t: 'color', title: 'نزورُ الجدّين', hero: 'مريم', say: 'زرنا جدّي وجدّتي، وقبّلنا أيديَهما. لوّنِ البيتَ والحديقة.', ev: { t: '«مَن أحبَّ أن يُبسَطَ له في رزقِه، ويُنسَأَ له في أثرِه، فليَصِلْ رحمَه».', ref: 'رواه البخاري (٥٩٨٦) ومسلم (٢٥٥٧)' },
          pic: 'At the front door of the grandparents\' house with a garden and a lemon tree: GRANDMOTHER (full headscarf, long dress) and GRANDFATHER (white beard, kufi) welcome the family; YUSUF shakes grandfather\'s hand, MARYAM hugs grandmother, ANAS and MUHAMMAD hold a gift box.' },
        { k: 'hadaya', t: 'color', title: 'هدايا العيد', hero: 'أنس', say: 'هدايا كثيرة! لوّنِ الأشرطةَ والعُلَب.', ev: { t: '«تهادَوا تحابُّوا».', ref: 'رواه البخاري في «الأدب المفرد» (٥٩٤) وحسّنه الألباني' },
          pic: 'No people: a pile of wrapped gift boxes of different sizes with ribbons and bows, decorated with simple eight-pointed stars, crescents and dots (no writing), a small basket of sweets beside them, a lantern.' },
        { k: 'kaak', t: 'cbn', title: 'كعكُ العيد', hero: 'محمد', say: 'كعكُ جدّتي لذيذ! لوّنْ كلَّ رقمٍ بلونِه.', key: [['١', 'بنّيّ', '#8D5A3B'], ['٢', 'أصفر', '#FDD835'], ['٣', 'برتقاليّ', '#FB8C00'], ['٤', 'زهريّ', '#EC407A'], ['٥', 'أزرق', '#1E88E5']], marks: [[25.5,35,1],[14.5,42,1],[11.5,51,1],[18.5,61,1],[27.5,66,1],[49,35,2],[41,45,2],[32,52,2],[59,44,0],[46,54,0],[62,53,0],[51,65,0],[40,74,3],[57,70,4],[75,34,4],[77,27,3],[85,44,3],[84,56,3]],
          pic: 'A large round tray seen from above, filled with Eid cookies: round ka\'ak rings, domed ma\'amoul with simple pressed patterns, star-shaped biscuits; a teapot and two small cups beside the tray; very LARGE simple areas, bold outlines.' },
        { t: 'design', title: 'صمّمْ بطاقةَ العيد', hero: 'مريم', say: 'لوّنْ عبارةَ «عيد مبارك»، وزيّنِ البطاقة، ثمّ أهدِها لمن تحبّ.', phrase: 'عيد مبارك', phraseY: 24, phraseSize: 120,
          pic: 'A large EMPTY greeting card template standing open, with a plain wide frame border made of simple arches; the TOP THIRD of the card front is completely blank (the book prints a phrase there) and the middle and bottom are blank for the child\'s drawing; centred, thick outlines.' },
        { k: 'halwa', t: 'color', title: 'نوزّعُ الحلوى', hero: 'أنس', say: 'وزّعنا حلوى العيدِ على أطفالِ الجيران. لوّنِ الصحنَ والحلوى!', ev: { t: '«لا يؤمنُ أحدُكم حتّى يحبَّ لأخيه ما يحبُّ لنفسِه».', ref: 'رواه البخاري (١٣) ومسلم (٤٥)' },
          pic: 'In front of the family home: ANAS holds a big plate of wrapped sweets and offers them to two neighbour boys; MARYAM stands at the doorway holding a second plate for two neighbour girls in hijab; houses and a tree behind.' },
        { k: 'hadiqa', t: 'color', title: 'العيدُ في الحديقة', hero: 'يوسف', say: 'لعبنا في الحديقةِ مع الأصدقاء. لوّنِ البالوناتِ والأرجوحة!',
          pic: 'A public park on Eid afternoon: YUSUF and ANAS play ball with friends, MUHAMMAD holds a bunch of balloons, a swing and a slide, trees and flower beds, a picnic blanket; no music or instruments.' }
      ] }
  ],
  spot: { n: 5, title: 'زينةُ رمضان في البيت', pic: 'A living room decorated for Ramadan, no people: a row of hanging lanterns, strings of eight-pointed stars, a low table with a bowl of dates and a teapot, floor cushions, a window with a crescent moon, a potted plant.',
    diffs: ['one lantern missing from the row', 'the crescent in the window faces the other way', 'the teapot has no spout', 'two cushions instead of three', 'the potted plant has an extra flower'] },
  backKeys: ['hilal', 'iftar', 'qitta', 'kaak'],
  blurb: 'مع يوسفَ ومريمَ وأنسٍ ومحمدٍ يلوّنُ طفلُك فرحةَ رمضانَ والعيد: يرى الهلال، ويزيّنُ البيت، ويصمّمُ فانوسَه، ويحملُ طبقَ الإفطارِ لجارِه، ويعدُّ أيّامَ الشهرِ في تقويمِه، ثمّ يلبسُ ثيابَ العيدِ ويصمّمُ بطاقتَه. ومع كلِّ صفحةٍ آيةٌ أو حديثٌ صحيحٌ قصير.',
  bullets: ['٢٧ صفحةَ نشاط في ٤ أقسام', 'تلوين، ولوّن بالأرقام، وأكمل النصف، وصِل النقاط، وخطوة خطوة', 'تقويمُ رمضان: ٣٠ هلالًا', 'آياتٌ من النصِّ الموثّق وأحاديثُ صحيحة', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
};
