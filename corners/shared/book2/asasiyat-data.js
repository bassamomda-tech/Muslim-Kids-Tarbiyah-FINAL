/* ════════════════════════════════════════════════════════════════
   asasiyat-data.js — «ما لا يسعُ الطفلَ المسلمَ جهلُه» (Arabic only, ages 6–10)
   Rendered by asasiyat-book.js.
   Fiqh: what the scholars agree on; where they differ, the Shāfiʿī school.
   Qur'an: only from the site's verified text (corners/quran-hifz/data/content.js),
     referenced as q: { s: '<surah key>', a: [ayah numbers] }; anything outside it is
     given as its meaning with the reference (m: true).
   Hadith: authentic only, each with its collection and number.
   Lesson fields: t title · img picture file (art/asasiyat/) · pic English picture brief ·
     p paragraphs (may hold <b>) · steps · say (words we say, in a gold box) ·
     table {h, rows} · ev evidence [{t, src} | {q} | {m, t, src}] · hifz «أحفظ» line · note.
   Activity pages: act: 'order' | 'tf' | 'match' | 'color' | 'track'.
   ════════════════════════════════════════════════════════════════ */
window.ASAS = {
  parts: [
    { key: 'p1', title: 'عقيدتي', tag: 'أعرفُ ربّي وديني ونبيّي ﷺ، وأركانَ الإسلامِ والإيمان', color: '#1F8A5B', icon: '🌿', img: 'o1.jpg',
      pic: 'YUSUF, MARYAM, ANAS and MUHAMMAD sit on a hill at sunrise looking at a wide green valley with palm trees, a river and a small white-domed mosque far away; birds fly in a soft golden sky. Wonder and peace.',
      intro: 'أوّلُ ما يتعلّمُه المسلم: مَن ربُّه، وما دينُه، ومَن نبيُّه ﷺ. ثمّ يعرفُ أركانَ الإسلامِ الخمسة التي يُبنى عليها دينُه، وأركانَ الإيمانِ الستّة التي يؤمنُ بها قلبُه.' },
    { key: 'p2', title: 'طهارتي', tag: 'آدابُ الخلاء، والوضوءُ خطوةً خطوة، والغُسلُ والتيمّم', color: '#2E6FB0', icon: '💧', img: 'o2.jpg',
      pic: 'A clean bright bathroom-free scene: a stone ablution fountain with several taps in a mosque courtyard, clear water running, a folded towel and a pair of sandals beside it; morning light. No people.',
      intro: 'الإسلامُ دينُ النظافة. قبلَ أن نقفَ بين يدي الله نتطهّر: نُنظّفُ أجسامَنا وثيابَنا، ونتوضّأ. وفي هذا الفصلِ نتعلّمُ الوضوءَ خطوةً خطوة.' },
    { key: 'p3', title: 'صلاتي', tag: 'الصلواتُ الخمس، والأذان، وصفةُ الصلاةِ حركةً حركة', color: '#117A8B', icon: '🕌', img: 'o3.jpg',
      pic: 'Inside a calm neighbourhood mosque with a patterned carpet and arched windows: FATHER, YUSUF and ANAS stand in one straight row for prayer, seen from behind and slightly from the side, all facing LEFT toward a simple mihrab on the left wall; soft light. Men only in the row.',
      intro: 'الصلاةُ عمودُ الدين، وأوّلُ ما نُحاسَبُ عليه. في هذا الفصلِ نعرفُ الصلواتِ الخمسَ وأوقاتَها، ثمّ نتعلّمُ الصلاةَ حركةً حركة، ونحفظُ ما نقولُه في كلِّ حركة.' },
    { key: 'p4', title: 'صيامي', tag: 'صيامُ رمضان، وما يُفطِّر، والسحورُ والإفطار', color: '#7B4BA8', icon: '🌙', img: 'o4.jpg',
      pic: 'The family table at sunset in Ramadan: a bowl of dates, glasses of water and a lantern; through the window a thin crescent moon over the minaret of a white-domed mosque. YUSUF, MARYAM, ANAS and MUHAMMAD wait smiling. Warm golden light.',
      intro: 'الصيامُ ركنٌ من أركانِ الإسلام: نتركُ الطعامَ والشرابَ من الفجرِ إلى المغرب طاعةً لله. وأنتَ تتدرّبُ عليه شيئًا فشيئًا حتّى تصومَ الشهرَ كلَّه.' },
    { key: 'p5', title: 'زكاتي وصدقتي', tag: 'مبدأُ الزكاة، وزكاةُ الفطر، والصدقةُ بأنواعها', color: '#B7791F', icon: '🎁', img: 'o5.jpg',
      pic: 'YUSUF and MARYAM carry bags of rice and a basket of bread to a wooden table at the gate of the mosque where boxes of food are being collected; FATHER helps. No needy people shown. Bright morning.',
      intro: 'المالُ مالُ الله، جعلَه بين أيدينا. والزكاةُ حقٌّ فيه للفقراء، والصدقةُ بابٌ واسعٌ للخير: حتّى الابتسامةُ صدقة!' },
    { key: 'p6', title: 'الحجُّ والعمرة', tag: 'الحجُّ ركنٌ لمن استطاع، وخطواتُه ببساطة', color: '#C0392B', icon: '🕋', img: 'o6.jpg',
      pic: 'A wide view of the plain of Arafah at noon: a calm sea of pilgrims in white seen only as a soft distant mass, the Mount of Mercy (Jabal al-Rahmah) in the background, white tents. No faces, no Ka‘bah, no black cube.',
      intro: 'الحجُّ رحلةُ العمر: يذهبُ المسلمُ إلى مكّةَ مرّةً في حياتِه إن استطاع، ويؤدّي مناسكَ علّمنا إيّاها النبيُّ ﷺ. والعمرةُ تُؤدّى في أيِّ وقتٍ من السنة.' },
    { key: 'p7', title: 'أذكاري', tag: 'أذكارُ يومي من الاستيقاظِ إلى النوم', color: '#D35400', icon: '🤲', img: 'o7.jpg',
      pic: 'A cosy bedroom at night: MUHAMMAD in pyjamas tucked in bed raising both small hands in du‘a, MOTHER sitting beside him smiling; a crescent moon and stars in the window, a small lamp glowing. Calm and safe.',
      intro: 'الذِّكرُ يحفظُنا ويُطمئنُ قلوبَنا. في هذا الفصلِ أذكارٌ قصيرةٌ صحيحةٌ نقولُها في يومِنا: عند الاستيقاظ، والطعام، والخروج، والركوب، والنوم.' },
    { key: 'p8', title: 'سوري القصيرة', tag: 'سورٌ نحفظُها ونصلّي بها', color: '#3F51B5', icon: '📖', img: 'o8.jpg',
      pic: 'MARYAM (full hijab) sits on a floor cushion reading from a Qur’an on a wooden stand (pages plain, no visible writing) while MOTHER listens beside her; ANAS and MUHAMMAD sit nearby listening. Soft morning light. Nothing placed on top of the Qur’an.',
      intro: 'نحتاجُ في صلاتِنا إلى سورٍ نحفظُها: الفاتحةُ في كلِّ ركعة، ثمّ ما تيسّرَ من القرآن. وهذه سورٌ قصيرةٌ من أحبِّ ما يحفظُه الصغار.' }
  ],

  lessons: [
    /* ══════════ ١) عقيدتي ══════════ */
    { part: 'p1', t: 'ثلاثةُ أسئلةٍ مهمّة', img: 'a01.jpg',
      pic: 'GRANDFATHER sits on a garden bench under an olive tree holding up three fingers, smiling; YUSUF, MARYAM, ANAS and MUHAMMAD sit on the grass in front of him listening closely. Afternoon light.',
      p: ['هناك ثلاثةُ أسئلةٍ يجبُ أن يعرفَ كلُّ مسلمٍ جوابَها، صغيرًا كان أو كبيرًا، ويُسألُ عنها في قبرِه:'],
      table: { h: ['السؤال', 'الجواب'], rows: [['مَن ربُّك؟', 'ربّيَ الله، الذي خلقني ورزقني'], ['ما دينُك؟', 'دينيَ الإسلام'], ['مَن نبيُّك؟', 'نبيّي محمّدٌ ﷺ']] },
      ev: [{ t: '«فيقولانِ له: مَن ربُّك؟ فيقول: ربّيَ الله. فيقولان له: ما دينُك؟ فيقول: دينيَ الإسلام. فيقولان له: ما هذا الرجلُ الذي بُعثَ فيكم؟ فيقول: هو رسولُ الله ﷺ»', src: 'رواه أبو داود (٤٧٥٣) من حديث البراء بن عازب، وهو صحيح' }],
      hifz: 'ربّيَ الله · دينيَ الإسلام · نبيّي محمّدٌ ﷺ' },

    { part: 'p1', t: 'أركانُ الإسلامِ الخمسة', img: 'a02.jpg',
      pic: 'A friendly illustration of a white house standing on five strong pillars, each pillar a different soft colour, in a green garden with a palm tree; the house has a small dome on top. No people, no text.',
      p: ['الإسلامُ مثلُ بيتٍ جميلٍ قائمٍ على <b>خمسةِ أعمدة</b>. إذا ثبتتِ الأعمدةُ ثبتَ البيت:'],
      steps: ['<b>الشهادتان:</b> أشهدُ أن لا إلهَ إلا الله، وأشهدُ أنّ محمّدًا رسولُ الله.', '<b>إقامُ الصلاة:</b> خمسُ صلواتٍ في اليومِ والليلة.', '<b>إيتاءُ الزكاة:</b> جزءٌ قليلٌ من المالِ يُعطى للفقراء.', '<b>صومُ رمضان:</b> شهرًا كاملًا في السنة.', '<b>حجُّ البيت:</b> مرّةً في العمرِ لمن استطاع.'],
      ev: [{ t: '«بُنيَ الإسلامُ على خمس: شهادةِ أن لا إلهَ إلا اللهُ وأنّ محمّدًا رسولُ الله، وإقامِ الصلاة، وإيتاءِ الزكاة، والحجّ، وصومِ رمضان»', src: 'رواه البخاري (٨) ومسلم (١٦)' }],
      hifz: 'أركانُ الإسلامِ خمسة: الشهادتان، والصلاة، والزكاة، والصوم، والحجّ.' },

    { part: 'p1', t: 'معنى الشهادتين', img: 'a03.jpg',
      pic: 'YUSUF stands on a hilltop at dawn raising his right index finger (the gesture of tawhid), looking peacefully at the sunrise over a quiet town with a minaret. Soft clouds, birds.',
      p: ['<b>«لا إلهَ إلا الله»</b> معناها: لا معبودَ بحقٍّ إلا اللهُ وحدَه. فلا نعبدُ إلا الله، ولا ندعو إلا الله، ولا نسجدُ إلا لله.', '<b>«محمّدٌ رسولُ الله»</b> معناها: أنّ اللهَ أرسلَه إلينا بالدين، فنصدّقُه في كلِّ ما أخبر، ونطيعُه فيما أمر، ونتركُ ما نهى عنه، ونعبدُ اللهَ كما علّمنا.', 'وبهاتين الكلمتين يدخلُ الإنسانُ في الإسلام، وهما أوّلُ أركانِه وأعظمُها.'],
      say: ['أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ'],
      ev: [{ q: { s: 'ikhlas', a: [1, 2, 3, 4] } }] },

    { part: 'p1', t: 'أركانُ الإيمانِ الستّة', img: 'a04.jpg',
      pic: 'A big beautiful tree with six thick branches and deep roots, each branch with leaves of a slightly different colour, on a green hill under a blue sky; a small heart shape formed by leaves at the trunk. No people, no text.',
      p: ['الإيمانُ تصديقٌ بالقلب، وقولٌ باللسان، وعملٌ بالجوارح. وله <b>ستّةُ أركان</b> سنتعرّفُ عليها واحدًا واحدًا:'],
      steps: ['الإيمانُ <b>بالله</b>', 'الإيمانُ <b>بالملائكة</b>', 'الإيمانُ <b>بالكتب</b>', 'الإيمانُ <b>بالرسل</b>', 'الإيمانُ <b>باليومِ الآخر</b>', 'الإيمانُ <b>بالقدرِ خيرِه وشرِّه</b>'],
      ev: [{ t: 'قال جبريلُ عليه السلام: فأخبرني عن الإيمان؟ قال ﷺ: «أن تؤمنَ باللهِ وملائكتِه وكتبِه ورسلِه واليومِ الآخر، وتؤمنَ بالقدرِ خيرِه وشرِّه»', src: 'رواه مسلم (٨) من حديث عمر بن الخطّاب رضي الله عنه' }],
      hifz: 'أركانُ الإيمانِ ستّة: اللهُ، والملائكة، والكتب، والرسل، واليومُ الآخر، والقدر.' },

    { part: 'p1', t: '١ · الإيمانُ بالله', img: 'a05.jpg',
      pic: 'A breathtaking landscape: snowy mountains, a waterfall, a green valley with flowers, a clear lake, a bright day sky turning into stars on one side. No people. Majestic and peaceful, showing the wonders of creation.',
      p: ['نؤمنُ بأنّ اللهَ <b>موجود</b>، وأنّه <b>الخالقُ</b> لكلِّ شيء، الرازقُ المدبّرُ لكلِّ شيء.', 'ونؤمنُ بأنّه <b>وحدَه المستحقُّ للعبادة</b>؛ فلا نعبدُ غيرَه.', 'ونؤمنُ <b>بأسمائِه الحسنى وصفاتِه العُلى</b>: فهو الرحمنُ الرحيم، السميعُ البصير، العليمُ الحكيم، ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ﴾.', 'وكلُّ ما نراه حولَنا — الجبالُ والبحارُ والنجومُ والزهور — يدلُّنا على عظمةِ خالقِه.'],
      ev: [{ q: { s: 'ikhlas', a: [1, 4] } }],
      hifz: 'اللهُ ربّي، خلقني ورزقني، ولا أعبدُ إلا إيّاه.' },

    { part: 'p1', t: '٢ · الإيمانُ بالملائكة', img: 'a06.jpg',
      pic: 'A calm night sky full of stars above a sleeping village, soft clouds glowing gently with moonlight, the tip of a minaret below. No figures, no wings, no beings of light in any shape — sky, stars and clouds only.',
      p: ['الملائكةُ عبادٌ مُكرَمون، <b>خلقهم اللهُ من نور</b>، لا يعصون اللهَ أبدًا، ويفعلون ما يُؤمَرون. لا نراهم، ونؤمنُ بهم لأنّ اللهَ أخبرنا عنهم.', 'ومنهم: <b>جبريلُ</b> ينزلُ بالوحي على الأنبياء، و<b>ميكائيلُ</b> موكَّلٌ بالمطر، و<b>إسرافيلُ</b> ينفخُ في الصور، و<b>ملكُ الموت</b>، ومعنا ملكانِ يكتبانِ أعمالَنا: <b>رقيبٌ وعتيد</b>.'],
      ev: [{ t: '«خُلقتِ الملائكةُ من نور»', src: 'رواه مسلم (٢٩٩٦)' }, { q: { s: 'qaf', a: [18] } }],
      note: 'لا نرسمُ الملائكة؛ لأنّنا لم نرَهم.',
      hifz: 'كلُّ كلمةٍ أقولُها يكتبُها الملَكان.' },

    { part: 'p1', t: '٣ · الإيمانُ بالكتب', img: 'a07.jpg',
      pic: 'A wooden shelf in a quiet library with several closed old books with plain covers in different colours, and in the middle one beautiful closed book on a carved wooden stand with a soft light around the stand (a plain glow, not a shape). No text on any cover, no people.',
      p: ['أنزلَ اللهُ كتبًا على رسلِه، فيها الهدى والنور. نؤمنُ بها كلِّها، ونعرفُ منها:'],
      table: { h: ['الكتاب', 'أُنزلَ على'], rows: [['صحفُ إبراهيم', 'إبراهيمَ عليه السلام'], ['التوراة', 'موسى عليه السلام'], ['الزَّبور', 'داودَ عليه السلام'], ['الإنجيل', 'عيسى عليه السلام'], ['القرآنُ الكريم', 'محمّدٍ ﷺ']] },
      steps: ['<b>القرآنُ</b> آخرُ الكتبِ وأفضلُها، حفظَه اللهُ من التغيير، فنقرؤه ونعملُ به.'],
      ev: [{ m: true, t: 'آمنَ الرسولُ والمؤمنون بما أُنزلَ إليه من ربّه، كلٌّ آمنَ باللهِ وملائكتِه وكتبِه ورسلِه.', src: 'معنى الآية · سورة البقرة · ٢٨٥' }],
      hifz: 'القرآنُ كلامُ الله، آخرُ الكتب، أقرؤه وأعملُ به.' },

    { part: 'p1', t: '٤ · الإيمانُ بالرسل', img: 'a08.jpg',
      pic: 'An open desert landscape at dawn with a long winding path leading over the dunes toward a bright horizon, a few palm trees along the path, footprints in the sand. No people, no figures, no light shaped like a person.',
      p: ['أرسلَ اللهُ رسلًا إلى الناس يدعونهم إلى عبادةِ اللهِ وحدَه. وهم أفضلُ البشر، صادقون أمناء.', '<b>أوّلُهم نوحٌ</b> عليه السلام، و<b>آخرُهم وخاتمُهم محمّدٌ ﷺ</b>؛ فلا نبيَّ بعده.', 'وذكرَ اللهُ في القرآنِ خمسةً وعشرين نبيًّا ورسولًا، و<b>أولو العزمِ</b> منهم خمسة: نوحٌ، وإبراهيمُ، وموسى، وعيسى، ومحمّدٌ ﷺ.', 'نؤمنُ بهم جميعًا، ونحبُّهم، ونتّبعُ نبيَّنا محمّدًا ﷺ.'],
      ev: [{ m: true, t: 'ولقد بعثنا في كلِّ أمّةٍ رسولًا أن اعبدوا اللهَ واجتنبوا الطاغوت.', src: 'معنى الآية · سورة النحل · ٣٦' }, { m: true, t: 'ما كان محمّدٌ أبا أحدٍ من رجالكم، ولكن رسولَ اللهِ وخاتمَ النبيّين.', src: 'معنى الآية · سورة الأحزاب · ٤٠' }],
      note: 'لا نرسمُ الأنبياءَ عليهم السلام أبدًا.',
      hifz: 'محمّدٌ ﷺ خاتمُ الأنبياء والمرسلين.' },

    { part: 'p1', t: '٥ · الإيمانُ باليومِ الآخر', img: 'a09.jpg',
      pic: 'A simple balance scale made of gold standing in a field of flowers under a soft bright sky; on one pan a small glowing heart, on the other a tiny feather, the heart side lower. Symbolic and gentle, no people, no text.',
      p: ['نؤمنُ بأنّ هذه الدنيا ستنتهي، وأنّ اللهَ <b>يبعثُ الناسَ</b> بعد الموت، ويحاسبُهم على أعمالهم.', 'تُوزَنُ الأعمالُ في <b>الميزان</b>، فلا يضيعُ عند اللهِ عملٌ مهما صغُر.', 'ومَن آمنَ وعملَ الصالحات فجزاؤه <b>الجنّة</b>، نعيمٌ لا ينتهي. ومَن كفرَ وعصى فجزاؤه النار، أعاذنا اللهُ منها.', 'فنستعدُّ لذلك اليومِ بالإيمانِ والعملِ الصالح.'],
      ev: [{ q: { s: 'zalzalah', a: [7, 8] } }],
      hifz: 'كلُّ عملٍ صالحٍ مهما صغُرَ أجدُه عند الله.' },

    { part: 'p1', t: '٦ · الإيمانُ بالقدر', img: 'a10.jpg',
      pic: 'ANAS kneels in a garden planting a small seedling and watering it; beside him a big tree full of fruit to show what the seed will become; sunshine and a gentle rain cloud far away. Hopeful mood.',
      p: ['نؤمنُ بأنّ اللهَ <b>يعلمُ كلَّ شيء</b>، و<b>كتبَ</b> كلَّ شيءٍ قبلَ أن يكون، وأنّه لا يقعُ شيءٌ إلا <b>بمشيئتِه</b>، وأنّه <b>خالقُ كلِّ شيء</b>.', 'وهذا لا يعني أن نتركَ العمل؛ بل نعملُ ونجتهدُ ونأخذُ بالأسباب، ونتوكّلُ على الله، ونرضى بما قدّر.', 'فإذا أصابنا خيرٌ شكرنا، وإذا أصابنا ما نكره صبرنا وقلنا: «قدّرَ اللهُ وما شاءَ فعل».'],
      ev: [{ q: { s: 'qamar', a: [49] } }, { t: '«واعلمْ أنّ الأمّةَ لو اجتمعتْ على أن ينفعوك بشيءٍ لم ينفعوك إلا بشيءٍ قد كتبَه اللهُ لك»', src: 'رواه الترمذي (٢٥١٦)، وقال: حسن صحيح' }],
      hifz: 'أعملُ وأجتهد، وأتوكّلُ على الله، وأرضى بقدرِه.' },

    { part: 'p1', t: 'الإحسان: أعلى الدرجات', img: 'a11.jpg',
      pic: 'MARYAM (full hijab) alone in her tidy room carefully folding her clothes and putting them away neatly, a calm smile; nobody watching her; morning sun through the window.',
      p: ['الدينُ ثلاثُ درجات: <b>الإسلام</b>، ثمّ <b>الإيمان</b>، ثمّ <b>الإحسان</b>.', 'والإحسانُ أن تعبدَ اللهَ وتعملَ كلَّ أعمالك وأنت تشعرُ أنّ اللهَ يراك؛ فتُتقنُ صلاتَك، وتصدقُ في كلامِك، وتُحسنُ عملَك ولو لم يرَك أحدٌ من الناس.'],
      ev: [{ t: 'قال: فأخبرني عن الإحسان؟ قال ﷺ: «أن تعبدَ اللهَ كأنّك تراه، فإن لم تكن تراه فإنّه يراك»', src: 'رواه مسلم (٨)' }],
      hifz: 'اللهُ يراني في كلِّ مكان.' },

    { part: 'p1', act: 'match', t: '🧩 صِلْ كلَّ ركنٍ بمعناه', hint: 'ارسمْ خطًّا من الركنِ إلى ما يناسبُه.',
      l: ['الإيمانُ بالله', 'الإيمانُ بالملائكة', 'الإيمانُ بالكتب', 'الإيمانُ بالرسل', 'الإيمانُ باليومِ الآخر', 'الإيمانُ بالقدر'],
      r: ['خلقهم اللهُ من نور ولا يعصونه', 'آخرُها القرآنُ الكريم', 'اللهُ خالقُ كلِّ شيءٍ ولا نعبدُ غيرَه', 'كلُّ شيءٍ بعلمِ اللهِ ومشيئتِه', 'أوّلُهم نوحٌ وآخرُهم محمّدٌ ﷺ', 'البعثُ والميزانُ والجنّة'],
      ans: [2, 0, 1, 4, 5, 3] },

    { part: 'p1', act: 'color', t: '🖍️ لوّنْ أعمدةَ الإسلام', hint: 'لوّنِ الأعمدةَ الخمسةَ الأماميّة، كلَّ عمودٍ بلون، وقلْ اسمَ ركنٍ من أركانِ الإسلامِ مع كلِّ عمود.', img: 'a-c1.png',
      pic: 'COLOURING PAGE: a house standing on five big pillars in a garden with a palm tree and flowers, a small dome on top, birds in the sky.' },

    /* ══════════ ٢) طهارتي ══════════ */
    { part: 'p2', t: 'آدابُ الخلاء', img: 'b01.jpg',
      pic: 'A simple clean bathroom door seen from a hallway: ANAS stepping in with his LEFT foot first, a small towel and a water jug (lota) visible; bright, tidy, modest. Nothing inappropriate shown.',
      steps: ['أدخلُ <b>بالرِّجلِ اليُسرى</b>، وأقولُ قبلَ الدخول الدعاءَ في الأسفل.', 'لا أدخلُ بشيءٍ فيه ذكرُ الله.', 'أستترُ، ولا أستقبلُ القبلةَ ولا أستدبرُها في الصحراء.', 'أنظّفُ نفسي <b>بالماء</b> (الاستنجاء) <b>بيدي اليسرى</b>، أو بالمناديلِ ثلاثَ مرّاتٍ فأكثر.', 'أحذرُ أن يصيبَ البولُ ثيابي أو جسمي.', 'أخرجُ <b>بالرِّجلِ اليُمنى</b> وأقول: «غُفرانَك»، ثمّ أغسلُ يديّ بالماءِ والصابون.'],
      say: ['عند الدخول: بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', 'عند الخروج: غُفْرَانَكَ'],
      ev: [{ t: 'كان النبيُّ ﷺ إذا دخلَ الخلاءَ قال: «اللهمّ إنّي أعوذُ بك من الخُبُثِ والخبائث»', src: 'رواه البخاري (١٤٢) ومسلم (٣٧٥)' }, { t: 'كان النبيُّ ﷺ إذا خرجَ من الخلاءِ قال: «غُفرانَك»', src: 'رواه أبو داود (٣٠) والترمذي (٧)، وهو صحيح' }] },

    { part: 'p2', t: 'الوضوء: مفتاحُ الصلاة', img: 'b02.jpg',
      pic: 'YUSUF sits on a small stool at a clean stone ablution area of a mosque, rolling up his sleeves with a smile before making wudu; the tap is running; morning light. Modest, fully clothed.',
      p: ['لا تصحُّ الصلاةُ إلا بالطهارة. فإذا أحدثنا — بالبولِ أو الغائطِ أو الريحِ أو النوم — توضّأنا.', 'وللوضوءِ <b>فرائضُ</b> لا يصحُّ بدونها، و<b>سننٌ</b> نفعلُها لنزدادَ أجرًا.', 'فرائضُ الوضوءِ عند الشافعيّة <b>ستّة</b>:'],
      steps: ['<b>النيّة</b> بالقلب.', 'غسلُ <b>الوجه</b>.', 'غسلُ <b>اليدين مع المرفقين</b>.', 'مسحُ <b>شيءٍ من الرأس</b>.', 'غسلُ <b>الرِّجلين مع الكعبين</b>.', '<b>الترتيب</b> بين هذه الأعضاء.'],
      ev: [{ t: '«لا تُقبَلُ صلاةُ مَن أحدثَ حتّى يتوضّأ»', src: 'رواه البخاري (٦٩٥٤) ومسلم (٢٢٥)' }, { m: true, t: 'يا أيّها الذين آمنوا إذا قمتم إلى الصلاةِ فاغسلوا وجوهَكم وأيديَكم إلى المرافق، وامسحوا برؤوسكم، وأرجلَكم إلى الكعبين.', src: 'معنى الآية · سورة المائدة · ٦' }] },

    { part: 'p2', t: 'الوضوءُ خطوةً خطوة (١)', img: 'b03.jpg', big: 1,
      pic: 'A clean picture strip of FOUR equal panels side by side (right to left reading order), the same boy YUSUF at a tap in each: 1) eyes closed, hands open, intending (niyyah); 2) washing both hands up to the wrists; 3) rinsing his mouth from a cupped right hand; 4) sniffing water into the nose and blowing it out with the left hand. Same boy, same place, clear gestures.',
      steps: ['<b>النيّة</b> بالقلب، ثمّ أقول: <b>«بسمِ الله»</b>.', 'أغسلُ <b>الكفّين</b> ثلاثًا.', '<b>المضمضة</b>: أُدخلُ الماءَ في فمي وأحرّكُه ثمّ أُخرجُه، ثلاثًا.', '<b>الاستنشاق</b>: أُدخلُ الماءَ في أنفي بيدي اليمنى، ثمّ أُخرجُه (الاستنثار) باليسرى، ثلاثًا.'],
      note: 'الخطواتُ ٢ و٣ و٤ سنن، والتكرارُ ثلاثًا سنّة، والمرّةُ الواحدةُ تكفي.' },

    { part: 'p2', t: 'الوضوءُ خطوةً خطوة (٢)', img: 'b04.jpg', big: 1,
      pic: 'A picture strip of FOUR equal panels (right to left reading order), same boy YUSUF at the tap: 1) washing his face with both hands, from forehead to chin; 2) washing his right arm up to and including the elbow; 3) washing his left arm up to the elbow; 4) wiping his head with wet hands from front to back. Clear and simple.',
      steps: ['أغسلُ <b>الوجه</b> ثلاثًا: من منابتِ شعرِ الرأسِ إلى أسفلِ الذقن، ومن الأذنِ إلى الأذن.', 'أغسلُ <b>اليدَ اليمنى</b> من أطرافِ الأصابع <b>مع المرفق</b> ثلاثًا.', 'ثمّ <b>اليدَ اليسرى</b> كذلك.', '<b>أمسحُ رأسي</b> بيديّ المبلولتين: من مقدَّمِه إلى قفاه، ثمّ أردُّهما.'] },

    { part: 'p2', t: 'الوضوءُ خطوةً خطوة (٣)', img: 'b05.jpg', big: 1,
      pic: 'A picture strip of FOUR equal panels (right to left reading order), same boy YUSUF: 1) wiping inside and behind both ears with his fingers; 2) washing his right foot up to and including the ankle, fingers between the toes; 3) washing his left foot; 4) standing, raising his right index finger and looking up, smiling, saying the du‘a after wudu.',
      steps: ['أمسحُ <b>الأذنين</b>: داخلَهما بالسبّابتين، وخلفَهما بالإبهامين.', 'أغسلُ <b>الرِّجلَ اليمنى مع الكعب</b> ثلاثًا، وأُخلِّلُ بين أصابعِها.', 'ثمّ <b>الرِّجلَ اليسرى</b> كذلك.', 'أقولُ <b>دعاءَ ما بعد الوضوء</b>.'],
      say: ['أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ'],
      ev: [{ t: '«ما منكم من أحدٍ يتوضّأُ فيُبلغُ الوضوءَ ثمّ يقول: أشهدُ أن لا إلهَ إلا اللهُ وحدَه لا شريكَ له وأنّ محمّدًا عبدُه ورسولُه، إلا فُتحتْ له أبوابُ الجنّةِ الثمانية، يدخلُ من أيِّها شاء»', src: 'رواه مسلم (٢٣٤)' }] },

    { part: 'p2', t: 'سننُ الوضوءِ ونواقضُه', img: 'b06.jpg',
      pic: 'A neat still life on a wooden shelf by a mosque wudu area: a miswak stick, a folded towel, a small water jug, and a pair of sandals. Soft light. No people.',
      p: ['<b>من سننِ الوضوء:</b> التسمية، والسواك، وغسلُ الكفّين، والمضمضةُ والاستنشاق، ومسحُ الأذنين، والبدءُ باليمين، والتكرارُ ثلاثًا، وتخليلُ الأصابع، والدعاءُ بعده.', '<b>نواقضُ الوضوء</b> (ما يُبطلُه) عند الشافعيّة:'],
      steps: ['كلُّ ما يخرجُ من القُبُلِ أو الدُّبُر: البولُ والغائطُ والريح.', 'النومُ الذي يغيبُ فيه العقل، إلا نومَ الجالسِ المتمكِّنِ من مقعدته.', 'زوالُ العقلِ بإغماءٍ ونحوِه.', 'مسُّ العورةِ ببطنِ الكفّ.', 'لمسُ بشرةِ الرجلِ بشرةَ المرأةِ الأجنبيّةِ الكبيرة (يتعلّمُه الطفلُ إذا كبر).'],
      ev: [{ t: '«لا يقبلُ اللهُ صلاةَ أحدِكم إذا أحدثَ حتّى يتوضّأ»', src: 'رواه البخاري (١٣٥) ومسلم (٢٢٥)' }],
      hifz: 'إذا خرجَ منّي شيءٌ أو نمتُ نومًا عميقًا، أتوضّأُ من جديد.' },

    { part: 'p2', t: 'الغُسلُ والتيمّم', img: 'b07.jpg',
      pic: 'A desert camp at noon with no water nearby: YUSUF kneels and gently places both palms on clean sand beside a tent, a prayer mat rolled beside him, FATHER watching kindly. Dry, sunny.',
      p: ['<b>الغُسل:</b> أن نغسلَ الجسمَ كلَّه بالماءِ مع النيّة. ويجبُ في أحوالٍ يعلّمُها لك والداك عند البلوغ، و<b>يُسنُّ</b> للجمعةِ والعيدين.', '<b>التيمّم:</b> إذا لم نجدِ الماء، أو كان الماءُ يضرُّنا لمرض، نتيمّمُ بالتراب الطاهر. وصفتُه عند الشافعيّة:'],
      steps: ['أنوي بقلبي، وأقول: «بسمِ الله».', 'أضربُ بكفّيَّ على التراب، ثمّ <b>أمسحُ وجهي</b>.', 'أضربُ ضربةً ثانية، ثمّ <b>أمسحُ يديَّ إلى المرفقين</b>: اليمنى ثمّ اليسرى.'],
      ev: [{ t: '«إذا جاءَ أحدُكم الجمعةَ فليغتسل»', src: 'رواه البخاري (٨٧٧) ومسلم (٨٤٤)' }, { t: '«وجُعلتْ لي الأرضُ مسجدًا وطَهورًا»', src: 'رواه البخاري (٣٣٥) ومسلم (٥٢١)' }] },

    { part: 'p2', act: 'order', t: '🔢 رتّبْ خطواتِ الوضوء', hint: 'اكتبْ رقمَ كلِّ خطوةٍ في المربّع، من ١ إلى ٨.',
      items: ['مسحُ الرأس', 'النيّةُ والتسمية', 'غسلُ الوجه', 'غسلُ الرِّجلين', 'غسلُ الكفّين', 'غسلُ اليدين إلى المرفقين', 'المضمضةُ والاستنشاق', 'مسحُ الأذنين'],
      ans: [6, 1, 4, 8, 2, 5, 3, 7] },

    { part: 'p2', act: 'color', t: '🖍️ لوّنْ مع يوسف', hint: 'يوسفُ يتوضّأ. لوّنِ الصورة، وقلْ ما يفعلُه.', img: 'b-c1.png',
      pic: 'COLOURING PAGE: YUSUF (boy in thobe with sleeves rolled up, kufi) sitting on a stool washing his arm at a tap in a mosque courtyard with arches and a potted plant.' },

    /* ══════════ ٣) صلاتي ══════════ */
    { part: 'p3', t: 'منزلةُ الصلاة', img: 'c01.jpg',
      pic: 'At sunset YUSUF and ANAS walk hand in hand with FATHER along a quiet street toward a white-domed mosque; the minaret is softly lit; other men walk toward the mosque in the distance. Peaceful golden light.',
      p: ['الصلاةُ <b>الركنُ الثاني</b> من أركانِ الإسلام، وهي <b>عمودُ الدين</b>، وصلةٌ بين العبدِ وربِّه، نناجي فيها اللهَ خمسَ مرّاتٍ كلَّ يوم.', 'وهي <b>أوّلُ ما نُحاسَبُ عليه</b> يومَ القيامة؛ فإن صلحت صلحَ سائرُ العمل.', 'ويبدأُ الطفلُ يتعوّدُ عليها <b>من سبعِ سنين</b>، حتّى تصيرَ حبيبةً إلى قلبه.'],
      ev: [{ t: '«أوّلُ ما يُحاسَبُ به العبدُ يومَ القيامةِ الصلاة»', src: 'رواه النسائي (٤٦٥) والترمذي (٤١٣)، وهو صحيح' }, { t: '«مُروا أولادَكم بالصلاةِ وهم أبناءُ سبعِ سنين»', src: 'رواه أبو داود (٤٩٥)، وهو حسن' }],
      hifz: 'الصلاةُ عمودُ الدين، لا أتركُها أبدًا.' },

    { part: 'p3', t: 'الصلواتُ الخمسُ وأوقاتُها', img: 'c02.jpg',
      pic: 'One wide picture showing the sky over the same small town at five moments from right to left: dawn twilight, bright noon sun, afternoon sun lower, orange sunset, dark night with crescent moon; a minaret in each section. No people, no text, no numbers.',
      table: { h: ['الصلاة', 'وقتُها', 'عددُ الركعات'], rows: [['الفجر', 'من طلوعِ الفجرِ إلى طلوعِ الشمس', '٢'], ['الظهر', 'من زوالِ الشمسِ عن وسطِ السماء', '٤'], ['العصر', 'حين يصيرُ ظلُّ الشيءِ مثلَه', '٤'], ['المغرب', 'من غروبِ الشمس', '٣'], ['العشاء', 'من مغيبِ الحُمرةِ في السماء', '٤']] },
      p: ['مجموعُ ركعاتِ الفرائض في اليوم: <b>سبعَ عشرةَ ركعة</b>.', 'ولكلِّ صلاةٍ وقتٌ لا نؤخّرُها عنه. وأحبُّ الأعمالِ إلى الله: <b>الصلاةُ على وقتِها</b>.'],
      ev: [{ t: 'سُئلَ النبيُّ ﷺ: أيُّ العملِ أحبُّ إلى الله؟ قال: «الصلاةُ على وقتِها»', src: 'رواه البخاري (٥٢٧) ومسلم (٨٥)' }] },

    { part: 'p3', t: 'شروطُ الصلاة', img: 'c03.jpg',
      pic: 'MARYAM (7) in a full white prayer garment covering all hair and neck, standing on a clean prayer mat in a tidy room, a small compass on the shelf, the window shows the afternoon sun; she faces LEFT. Calm.',
      p: ['قبلَ أن أبدأَ الصلاةَ أتأكّدُ من <b>شروطِها</b>، فلا تصحُّ الصلاةُ بدونها:'],
      steps: ['<b>الطهارةُ من الحدث</b>: أن أكونَ متوضّئًا.', '<b>طهارةُ</b> البدنِ والثوبِ والمكان من النجاسة.', '<b>سترُ العورة</b>: الولدُ من السرّةِ إلى الركبة، والبنتُ كلُّ جسمِها إلا الوجهَ والكفّين.', '<b>استقبالُ القبلة</b>: أن أتّجهَ إلى الكعبة.', '<b>دخولُ الوقت</b>: فلا أصلّي قبلَ وقتِ الصلاة.'],
      ev: [{ t: '«لا يقبلُ اللهُ صلاةً بغيرِ طُهور»', src: 'رواه مسلم (٢٢٤)' }] },

    { part: 'p3', t: 'الأذانُ والإقامة', img: 'c04.jpg',
      pic: 'At dawn a man (the muezzin, seen from behind) stands on the balcony of a minaret calling the adhan with his hands near his ears; below, the quiet town with lit windows; first light on the horizon. No text.',
      p: ['الأذانُ إعلامٌ بدخولِ وقتِ الصلاة، وكلماتُه:'],
      say: ['اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ · أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ (مرّتين) · أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ (مرّتين) · حَيَّ عَلَى الصَّلَاةِ (مرّتين) · حَيَّ عَلَى الْفَلَاحِ (مرّتين) · اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ · لَا إِلَٰهَ إِلَّا اللَّهُ'],
      steps: ['في <b>أذانِ الفجر</b> نزيدُ بعد «حيّ على الفلاح»: <b>الصلاةُ خيرٌ من النوم</b> (مرّتين).', '<b>الإقامة</b> قبلَ الصلاةِ مباشرة: كلماتُها مرّةً مرّة، إلا التكبيرَ في أوّلِها وآخرِها، و«قد قامتِ الصلاة» فمرّتين.'],
      ev: [{ t: 'أُمرَ بلالٌ أن يشفعَ الأذان، ويُوترَ الإقامة، إلا الإقامة.', src: 'رواه البخاري (٦٠٥) ومسلم (٣٧٨) من حديث أنس رضي الله عنه' }] },

    { part: 'p3', t: 'ماذا أقولُ إذا سمعتُ الأذان؟', img: 'c05.jpg',
      pic: 'ANAS sits on the living-room carpet holding a toy, pausing and looking up toward the window with a listening face, one hand near his ear; through the window a minaret. GRANDMOTHER beside him smiles.',
      steps: ['أردّدُ مثلَ ما يقولُ المؤذّن.', 'إلا عند <b>«حيّ على الصلاة»</b> و<b>«حيّ على الفلاح»</b> فأقول: <b>لا حولَ ولا قوّةَ إلا بالله</b>.', 'ثمّ أصلّي على النبيِّ ﷺ، وأقولُ الدعاء:'],
      say: ['اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ'],
      ev: [{ t: '«مَن قال حين يسمعُ النداء: اللهمّ ربَّ هذه الدعوةِ التامّة… حلّتْ له شفاعتي يومَ القيامة»', src: 'رواه البخاري (٦١٤)' }, { t: 'إذا قال المؤذّن: حيّ على الصلاة، قال: «لا حولَ ولا قوّةَ إلا بالله»', src: 'رواه مسلم (٣٨٥)' }] },

    { part: 'p3', t: 'كيف أصلّي؟', img: 'c06.jpg',
      pic: 'YUSUF stands on a prayer mat facing LEFT, about to begin his prayer, calm and focused; FATHER stands a little behind him watching proudly; a simple mihrab on the left wall of a home prayer corner.',
      p: ['علّمنا النبيُّ ﷺ الصلاةَ بفعلِه، وقال: «صلّوا كما رأيتموني أصلّي».', 'في الصفحاتِ التالية نتعلّمُ الصلاةَ <b>حركةً حركة</b>، مع ما نقولُه في كلِّ حركة. ويوسفُ يصلّي معنا في الصور.', 'واعلمْ أنّ في الصلاةِ: <b>أركانًا</b> لا تصحُّ بدونها، و<b>سننًا</b> تُكمِّلُها وتزيدُ أجرَها. وسنكتبُ بجانبِ كلِّ حركةٍ ما حكمُها عند الشافعيّة.'],
      ev: [{ t: '«صلّوا كما رأيتموني أصلّي»', src: 'رواه البخاري (٦٣١)' }] },

    { part: 'p3', t: '١ · النيّةُ واستقبالُ القبلة', img: 'c07.jpg', big: 1, tag: 'ركن',
      pic: 'YUSUF stands upright on a prayer mat facing LEFT toward the qiblah, arms relaxed by his sides, eyes lowered to the place of prostration, calm face; plain room background.',
      p: ['أقفُ على سجّادتي <b>متّجهًا إلى القبلة</b>، وأنظرُ إلى موضعِ سجودي.', 'وأنوي <b>بقلبي</b> الصلاةَ التي أصلّيها، مثلًا: «صلاةَ الظهرِ فرضًا». النيّةُ مكانُها القلب.', 'والقيامُ <b>ركنٌ</b> في صلاةِ الفرضِ لمن يستطيع.'],
      ev: [{ t: '«إنّما الأعمالُ بالنيّات، وإنّما لكلِّ امرئٍ ما نوى»', src: 'رواه البخاري (١) ومسلم (١٩٠٧)' }] },

    { part: 'p3', t: '٢ · تكبيرةُ الإحرام', img: 'c08.jpg', big: 1, tag: 'ركن',
      pic: 'YUSUF on his prayer mat facing LEFT raises both hands to the level of his shoulders, palms facing forward (toward the qiblah), fingers together, saying Allahu Akbar; side view clearly showing the raised hands.',
      p: ['أرفعُ يديَّ <b>حذوَ منكبيَّ</b> (كتفيّ)، وأقول:'],
      say: ['اللَّهُ أَكْبَرُ'],
      steps: ['بهذه التكبيرةِ أدخلُ في الصلاة، وهي <b>ركن</b>.', 'رفعُ اليدين <b>سنّة</b>.'],
      ev: [{ t: 'كان النبيُّ ﷺ يرفعُ يديه حذوَ منكبيه إذا افتتحَ الصلاة، وإذا كبّرَ للركوع، وإذا رفعَ رأسَه من الركوع، وإذا قامَ من الركعتين.', src: 'رواه البخاري (٧٣٥، ٧٣٩) من حديث ابن عمر رضي الله عنهما' }] },

    { part: 'p3', t: '٣ · وضعُ اليمنى على اليسرى', img: 'c09.jpg', big: 1, tag: 'سنّة',
      pic: 'Close-up side view of YUSUF standing in prayer facing LEFT, his RIGHT hand placed over his LEFT hand/wrist, both resting below the chest and above the navel; calm face looking down.',
      p: ['بعد التكبيرِ أضعُ <b>يدي اليمنى على اليسرى</b>، <b>تحتَ الصدرِ وفوقَ السُّرّة</b> (عند الشافعيّة).', 'وأخشعُ، وأنظرُ إلى موضعِ سجودي، ولا ألتفت.'],
      ev: [{ t: 'كان الناسُ يُؤمرون أن يضعَ الرجلُ اليدَ اليمنى على ذراعِه اليسرى في الصلاة.', src: 'رواه البخاري (٧٤٠) من حديث سهل بن سعد رضي الله عنه' }] },

    { part: 'p3', t: '٤ · دعاءُ الاستفتاح', img: null, tag: 'سنّة',
      p: ['ثمّ أقرأُ <b>دعاءَ الاستفتاح</b> سرًّا، في الركعةِ الأولى فقط. ومنه:'],
      say: ['اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْ خَطَايَايَ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ'],
      steps: ['وله صيغٌ أخرى صحيحة، منها ما اختارَه الإمامُ الشافعيّ: «وجّهتُ وجهيَ للذي فطرَ السماواتِ والأرضَ حنيفًا…» (رواه مسلم ٧٧١).', 'ثمّ أقول: <b>«أعوذُ باللهِ من الشيطانِ الرجيم»</b> سرًّا في كلِّ ركعة.'],
      ev: [{ t: 'كان النبيُّ ﷺ يسكتُ بين التكبيرِ والقراءة، فيقول: «اللهمّ باعدْ بيني وبين خطاياي…»', src: 'رواه البخاري (٧٤٤) ومسلم (٥٩٨)' }],
      hifz: 'أحفظُ دعاءَ الاستفتاح، وأقولُه في أوّلِ كلِّ صلاة.' },

    { part: 'p3', t: '٥ · قراءةُ الفاتحةِ وسورة', img: 'c10.jpg', big: 1, tag: 'الفاتحة ركن',
      pic: 'YUSUF standing in prayer facing LEFT, right hand over left below the chest, lips gently moving as he recites, eyes on the place of prostration; a soft feeling of calm; plain prayer room.',
      p: ['أقرأُ <b>سورةَ الفاتحة</b> في <b>كلِّ ركعة</b>؛ فهي ركن، ولا تصحُّ الصلاةُ بدونها. و<b>البسملةُ آيةٌ منها</b> عند الشافعيّة.', 'وفي <b>الركعتين الأوليين</b> أقرأُ بعدها <b>سورةً</b> أو آياتٍ (سنّة)، مثل: الإخلاص، أو الكوثر.', 'وبعد الفاتحةِ أقول: <b>«آمين»</b>.'],
      ev: [{ t: '«لا صلاةَ لمن لم يقرأْ بفاتحةِ الكتاب»', src: 'رواه البخاري (٧٥٦) ومسلم (٣٩٤)' }],
      hifz: 'الفاتحةُ في كلِّ ركعة، والسورةُ في الركعتين الأوليين.' },

    { part: 'p3', t: '٦ · الركوع', img: 'c11.jpg', big: 1, tag: 'ركن',
      pic: 'Clear side view of YUSUF bowing in ruku‘ facing LEFT: back straight and level like a table, head in line with the back, hands gripping the knees with fingers spread, legs straight. Plain background.',
      p: ['أرفعُ يديَّ وأقول: <b>«اللهُ أكبر»</b>، ثمّ أركع:', 'أجعلُ <b>ظهري مستويًا</b>، ورأسي بمستوى ظهري، وأضعُ <b>يديَّ على ركبتيّ</b> مفرّقًا أصابعي، وأطمئنُّ (أسكنُ قليلًا).', 'وأقولُ ثلاثَ مرّات:'],
      say: ['سُبْحَانَ رَبِّيَ الْعَظِيمِ'],
      steps: ['الركوعُ والطمأنينةُ فيه <b>ركن</b>، والتسبيحُ <b>سنّة</b>.'],
      ev: [{ t: 'كان النبيُّ ﷺ يقولُ في ركوعه: «سبحانَ ربّيَ العظيم»، وفي سجوده: «سبحانَ ربّيَ الأعلى»', src: 'رواه مسلم (٧٧٢) من حديث حذيفة رضي الله عنه' }] },

    { part: 'p3', t: '٧ · الرفعُ من الركوع', img: 'c12.jpg', big: 1, tag: 'ركن',
      pic: 'YUSUF standing upright again after bowing, facing LEFT, both hands raised to shoulder level, palms forward, then arms coming down; calm face. Side view.',
      p: ['أرفعُ رأسي ويديَّ وأقول:'],
      say: ['سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ', 'رَبَّنَا وَلَكَ الْحَمْدُ'],
      steps: ['أقفُ <b>مستقيمًا مطمئنًّا</b> حتّى يرجعَ كلُّ عظمٍ إلى مكانِه، ثمّ أُرسلُ يديَّ.', 'الاعتدالُ والطمأنينةُ فيه <b>ركن</b>.'],
      ev: [{ t: '«إذا قال الإمام: سمعَ اللهُ لمن حمده، فقولوا: اللهمّ ربَّنا لك الحمد»', src: 'رواه البخاري (٧٩٦) ومسلم (٤٠٩)' }] },

    { part: 'p3', t: '٨ · السجود', img: 'c13.jpg', big: 1, tag: 'ركن',
      pic: 'Clear side view of YUSUF in sujud facing LEFT: forehead and nose on the prayer mat, palms flat on the mat beside his shoulders, elbows raised off the ground and away from his sides, knees on the mat, toes of both feet bent pointing toward the qiblah. Plain background.',
      p: ['أكبّرُ وأنزلُ إلى السجود، فأسجدُ على <b>سبعةِ أعضاء</b>:'],
      steps: ['<b>الجبهةُ مع الأنف</b>', '<b>الكفّان</b>', '<b>الركبتان</b>', '<b>أطرافُ أصابعِ القدمين</b> متّجهةً إلى القبلة'],
      say: ['سُبْحَانَ رَبِّيَ الْأَعْلَى · ثلاثَ مرّات'],
      p2: ['وأُبعدُ مرفقيَّ عن جنبيَّ، ولا أضعُ ذراعيَّ على الأرض. والسجودُ أقربُ ما أكونُ فيه من الله، فأُكثرُ فيه الدعاء.'],
      ev: [{ t: '«أُمرتُ أن أسجدَ على سبعةِ أعظُم: على الجبهة — وأشارَ بيدِه على أنفِه — واليدين، والركبتين، وأطرافِ القدمين»', src: 'رواه البخاري (٨١٢) ومسلم (٤٩٠)' }, { t: '«أقربُ ما يكونُ العبدُ من ربِّه وهو ساجد، فأكثروا الدعاء»', src: 'رواه مسلم (٤٨٢)' }] },

    { part: 'p3', t: '٩ · الجلسةُ بين السجدتين', img: 'c14.jpg', big: 1, tag: 'ركن',
      pic: 'Side view of YUSUF sitting between the two prostrations facing LEFT: sitting on his LEFT foot laid flat, RIGHT foot upright with toes bent toward the qiblah, hands resting on his thighs near the knees, back straight.',
      p: ['أرفعُ رأسي مكبّرًا، وأجلسُ <b>مفترشًا</b>: أفرشُ قدمي اليسرى وأجلسُ عليها، وأنصبُ اليمنى، وأضعُ يديَّ على فخذيّ.', 'وأقول:'],
      say: ['رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي'],
      steps: ['ثمّ أسجدُ <b>السجدةَ الثانية</b> مثلَ الأولى.', 'الجلوسُ بين السجدتين والطمأنينةُ فيه <b>ركن</b>.'],
      ev: [{ t: 'كان النبيُّ ﷺ يقولُ بين السجدتين: «ربِّ اغفرْ لي، ربِّ اغفرْ لي»', src: 'رواه أبو داود (٨٧٤) والنسائي (١١٤٥) وابن ماجه (٨٩٧)، وهو صحيح' }] },

    { part: 'p3', t: '١٠ · القيامُ للركعةِ الثانية', img: 'c15.jpg', big: 1, tag: 'سنّة',
      pic: 'Side view of YUSUF rising from the second prostration facing LEFT: sitting very briefly, then pushing up from the floor with both palms flat on the mat to stand up for the next rak‘ah.',
      p: ['بعد السجدةِ الثانيةِ أجلسُ <b>جلسةً خفيفة</b> (جلسةَ الاستراحة، سنّةٌ عند الشافعيّة)، ثمّ أقومُ <b>معتمدًا على يديّ</b>، وأقول: «اللهُ أكبر».', 'ثمّ أصلّي الركعةَ الثانيةَ مثلَ الأولى: الفاتحةُ وسورة، ثمّ الركوع، ثمّ الرفع، ثمّ السجدتان. ولا أقرأُ دعاءَ الاستفتاح.'],
      ev: [{ t: 'رأى مالكُ بنُ الحويرث النبيَّ ﷺ يصلّي، فإذا كان في وترٍ من صلاته لم ينهضْ حتّى يستويَ قاعدًا.', src: 'رواه البخاري (٨٢٣)' }] },

    { part: 'p3', t: '١١ · التشهّدُ الأوّل', img: 'c16.jpg', big: 1, tag: 'سنّة مؤكّدة',
      pic: 'Side view of YUSUF sitting for the tashahhud facing LEFT in iftirash (sitting on his left foot, right foot upright), left hand flat on left thigh, right hand on right thigh with fingers closed except the index finger pointing forward.',
      p: ['بعد الركعةِ الثانيةِ في صلاةِ <b>الظهرِ والعصرِ والمغربِ والعشاء</b> أجلسُ <b>مفترشًا</b> وأقرأُ <b>التشهّد</b> (في الصفحةِ التالية).', 'أضعُ يدي اليسرى على فخذي اليسرى مبسوطة، وأقبضُ أصابعَ اليمنى إلا <b>السبّابة</b> أُشيرُ بها عند قولي: «إلا الله».', 'ثمّ أقومُ مكبّرًا رافعًا يديّ، وأُكملُ الركعاتِ الباقيةَ بالفاتحةِ وحدَها.'],
      ev: [{ t: 'كان النبيُّ ﷺ إذا قعدَ في التشهّدِ وضعَ يدَه اليسرى على ركبتِه اليسرى، ووضعَ يدَه اليمنى على ركبتِه اليمنى، وعقدَ ثلاثةً وخمسين، وأشارَ بالسبّابة.', src: 'رواه مسلم (٥٨٠) من حديث ابن عمر رضي الله عنهما' }],
      note: 'إذا نسيتُ التشهّدَ الأوّلَ سجدتُ للسهوِ قبلَ السلام.' },

    { part: 'p3', t: 'التحيّاتُ لله', img: null, tag: 'أحفظ',
      p: ['هذا <b>التشهّد</b> كما علّمَه النبيُّ ﷺ ابنَ مسعودٍ رضي الله عنه:'],
      say: ['التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ'],
      table: { h: ['الجملة', 'معناها'], rows: [['التحيّاتُ لله', 'كلُّ التعظيمِ والتحيّةِ لله'], ['والصلواتُ والطيّبات', 'الصلواتُ والأقوالُ والأعمالُ الطيّبةُ لله'], ['السلامُ عليك أيّها النبيّ', 'ندعو للنبيِّ ﷺ بالسلامة'], ['السلامُ علينا وعلى عبادِ اللهِ الصالحين', 'ندعو لأنفسِنا ولكلِّ عبدٍ صالح'], ['أشهدُ أن لا إلهَ إلا الله…', 'نجدّدُ الشهادتين']] },
      ev: [{ t: 'علّمني رسولُ الله ﷺ — وكفّي بين كفّيه — التشهّدَ كما يعلّمُني السورةَ من القرآن.', src: 'رواه البخاري (٦٢٦٥، ٨٣١) ومسلم (٤٠٢) من حديث ابن مسعود رضي الله عنه' }],
      note: 'واختارَ الإمامُ الشافعيّ تشهّدَ ابنِ عبّاس: «التحيّاتُ المباركاتُ الصلواتُ الطيّباتُ لله، السلامُ عليك أيّها النبيُّ ورحمةُ اللهِ وبركاتُه، السلامُ علينا وعلى عبادِ اللهِ الصالحين، أشهدُ أن لا إلهَ إلا الله، وأشهدُ أنّ محمّدًا رسولُ الله» (رواه مسلم ٤٠٣)، وكلاهما صحيح.' },

    { part: 'p3', t: '١٢ · التشهّدُ الأخيرُ والصلاةُ الإبراهيميّة', img: 'c17.jpg', big: 1, tag: 'ركن',
      pic: 'Side view of YUSUF sitting in the final tashahhud facing LEFT in tawarruk: sitting with his bottom on the floor, LEFT foot tucked out under his right leg, RIGHT foot upright with toes bent, left hand on left thigh, right index finger pointing.',
      p: ['في الركعةِ الأخيرةِ أجلسُ <b>متورّكًا</b>: أُخرجُ قدمي اليسرى من تحتِ ساقي اليمنى، وأجلسُ على الأرض، وأنصبُ اليمنى.', 'أقرأُ <b>التشهّد</b>، ثمّ <b>الصلاةَ على النبيِّ ﷺ</b> — وكلاهما ركنٌ في التشهّدِ الأخيرِ عند الشافعيّة:'],
      say: ['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ'],
      ev: [{ t: 'قالوا: يا رسولَ الله، كيف نصلّي عليك؟ قال: «قولوا: اللهمّ صلِّ على محمّدٍ وعلى آلِ محمّد…»', src: 'رواه البخاري (٣٣٧٠) ومسلم (٤٠٦) من حديث كعب بن عُجرة رضي الله عنه' }, { t: 'فإذا جلسَ في الركعةِ الأخيرةِ قدّمَ رجلَه اليسرى، ونصبَ الأخرى، وقعدَ على مقعدته.', src: 'رواه البخاري (٨٢٨) من حديث أبي حُميد الساعدي رضي الله عنه' }] },

    { part: 'p3', t: '١٣ · الدعاءُ قبلَ السلام', img: null, tag: 'سنّة',
      p: ['بعد الصلاةِ على النبيِّ ﷺ أدعو اللهَ قبلَ أن أُسلِّم. وأحبُّ الدعاءِ ما علّمَنا النبيُّ ﷺ:'],
      say: ['اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ'],
      steps: ['ولي أن أدعوَ بما أحبُّ من خيرِ الدنيا والآخرة: لوالديّ، ولإخوتي، وللمسلمين.'],
      ev: [{ t: '«إذا فرغَ أحدُكم من التشهّدِ الآخِر فليتعوّذْ باللهِ من أربع: من عذابِ جهنّم، ومن عذابِ القبر، ومن فتنةِ المحيا والممات، ومن شرِّ المسيحِ الدجّال»', src: 'رواه مسلم (٥٨٨)' }] },

    { part: 'p3', t: '١٤ · التسليم', img: 'c18.jpg', big: 1, tag: 'التسليمةُ الأولى ركن',
      pic: 'YUSUF sitting at the end of the prayer facing LEFT, turning his head to his RIGHT shoulder saying the salam, calm smile; a second small inset of him turning his head to the left. Plain prayer room.',
      p: ['ألتفتُ <b>عن يميني</b> وأقول:'],
      say: ['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ'],
      steps: ['ثمّ ألتفتُ <b>عن يساري</b> وأقولُها مرّةً أخرى.', 'التسليمةُ الأولى <b>ركن</b>، والثانيةُ <b>سنّة</b> عند الشافعيّة. وبها تنتهي الصلاة.'],
      ev: [{ t: 'كنتُ أرى رسولَ الله ﷺ يُسلِّمُ عن يمينِه وعن يسارِه حتّى أرى بياضَ خدِّه.', src: 'رواه مسلم (٥٨٢) من حديث سعد بن أبي وقّاص رضي الله عنه' }],
      hifz: 'تمّتْ صلاتي — الحمدُ لله!' },

    { part: 'p3', t: 'صلاةُ البنت', img: 'c19.jpg', big: 1,
      pic: 'MARYAM (7) in a full white prayer garment covering all her hair, neck and body except face and hands, standing in prayer on her prayer mat facing LEFT, right hand over left below the chest; MOTHER prays on her own mat a little to the side, also facing LEFT. Women only, calm home prayer corner.',
      p: ['صلاةُ البنتِ مثلُ صلاةِ الولد في حركاتِها وأقوالِها كلِّها.', 'ولكنّها تلبسُ <b>لباسَ صلاةٍ</b> يسترُ جسمَها كلَّه إلا الوجهَ والكفّين، و<b>تضمُّ</b> بعضَها إلى بعض في الركوعِ والسجود، فلا تُباعدُ مرفقيها عن جنبيها كثيرًا (عند الشافعيّة).', 'وإذا صلّت مع الرجالِ في المسجد صلّت في <b>صفوفِ النساء</b> خلفَهم.'],
      ev: [{ t: '«لا يقبلُ اللهُ صلاةَ حائضٍ إلا بخِمار»', src: 'رواه أبو داود (٦٤١) والترمذي (٣٧٧)، وهو صحيح — والحائضُ هنا: البنتُ التي بلغت' }] },

    { part: 'p3', t: 'أركانُ الصلاةِ وسننُها', img: null,
      p: ['<b>الأركان</b>: لا تصحُّ الصلاةُ إلا بها، ومَن تركَ ركنًا ناسيًا رجعَ إليه أو أعادَ الركعة. وهي عند الشافعيّة:'],
      table: { h: ['#', 'الركن'], rows: [['١', 'النيّة'], ['٢', 'تكبيرةُ الإحرام'], ['٣', 'القيامُ في الفرضِ للقادر'], ['٤', 'قراءةُ الفاتحةِ في كلِّ ركعة'], ['٥', 'الركوعُ مع الطمأنينة'], ['٦', 'الاعتدالُ مع الطمأنينة'], ['٧', 'السجودُ مرّتين مع الطمأنينة'], ['٨', 'الجلوسُ بين السجدتين مع الطمأنينة'], ['٩', 'التشهّدُ الأخيرُ والقعودُ له'], ['١٠', 'الصلاةُ على النبيِّ ﷺ فيه'], ['١١', 'التسليمةُ الأولى'], ['١٢', 'الترتيبُ بين الأركان']] },
      p2: ['<b>السنن</b>: تُكمِّلُ الصلاة. منها سننٌ مهمّةٌ إذا تركناها <b>سجدنا للسهو</b>، كالتشهّدِ الأوّلِ وجلوسِه، و<b>القنوتِ في الصبح</b> (عند الشافعيّة). ومنها سننٌ أخرى كرفعِ اليدين، والاستفتاح، والتسبيحِ في الركوعِ والسجود، والسورةِ بعد الفاتحة.'] },

    { part: 'p3', t: 'ما يُبطلُ الصلاة', img: 'c20.jpg',
      pic: 'ANAS stands praying on his mat facing LEFT, calm and still, while a ball rolls past on the floor and his little brother MUHAMMAD waves at him; Anas keeps his eyes down and does not move. Gentle humour.',
      p: ['تَبطُلُ الصلاةُ إذا فعلتُ شيئًا من هذه:'],
      steps: ['<b>الكلامُ عمدًا</b> بكلامِ الناس.', '<b>الأكلُ أو الشرب</b>.', '<b>انتقاضُ الوضوء</b>.', '<b>الحركةُ الكثيرةُ المتتابعة</b> بلا حاجة (ثلاثُ حركاتٍ متتالية فأكثر عند الشافعيّة).', '<b>تركُ ركنٍ أو شرطٍ</b> عمدًا.', '<b>الضحكُ بصوتٍ</b> يخرجُ منه حرفان فأكثر.', '<b>الانصرافُ عن القبلة</b> بالصدر.'],
      ev: [{ t: '«إنّ هذه الصلاةَ لا يصلحُ فيها شيءٌ من كلامِ الناس، إنّما هو التسبيحُ والتكبيرُ وقراءةُ القرآن»', src: 'رواه مسلم (٥٣٧)' }],
      hifz: 'في الصلاةِ أكونُ ساكنًا خاشعًا، لا أتكلّمُ ولا ألعب.' },

    { part: 'p3', t: 'سجودُ السهو', img: null,
      p: ['إذا <b>نسيتُ</b> في صلاتي — زدتُ شيئًا، أو نقصتُ سنّةً مهمّةً كالتشهّدِ الأوّل، أو <b>شككتُ</b> كم صلّيت — أسجدُ للسهو.', '<b>صفتُه عند الشافعيّة:</b> سجدتان <b>قبلَ السلام</b>، بعد التشهّدِ الأخير، مثلُ سجودِ الصلاة، ثمّ أُسلِّم.', '<b>إذا شككتُ</b>: هل صلّيتُ ثلاثًا أم أربعًا؟ أبني على <b>الأقلّ</b> لأنّه اليقين، فأعدُّها ثلاثًا، وأُكملُ الرابعة، ثمّ أسجدُ للسهو.'],
      ev: [{ t: '«إذا شكَّ أحدُكم في صلاتِه فلم يدرِ كم صلّى، ثلاثًا أم أربعًا؟ فليطرحِ الشكَّ وليبنِ على ما استيقن، ثمّ يسجدُ سجدتين قبلَ أن يُسلِّم»', src: 'رواه مسلم (٥٧١) من حديث أبي سعيد الخدري رضي الله عنه' }],
      hifz: 'إذا شككتُ أخذتُ بالأقلّ، وسجدتُ سجدتين قبلَ السلام.' },

    { part: 'p3', t: 'صلاةُ الجماعةِ والجمعة', img: 'c21.jpg',
      pic: 'A Friday scene: men and boys enter a white-domed mosque, leaving their shoes on racks; YUSUF and ANAS in clean white thobes walk in with FATHER; through the door, straight rows of men sitting facing LEFT. Bright midday.',
      p: ['<b>صلاةُ الجماعة</b> في المسجدِ أفضلُ من صلاةِ الرجلِ وحدَه بسبعٍ وعشرين درجة. نقفُ في <b>صفوفٍ مستقيمة</b>، ونتّبعُ الإمام: لا نسبقُه ولا نتأخّرُ عنه كثيرًا.', '<b>صلاةُ الجمعة</b>: ركعتان بعد خطبتين يومَ الجمعة وقتَ الظهر، وهي واجبةٌ على الرجالِ البالغين. ومن آدابِها: الغُسل، والتطيّب، ولبسُ أحسنِ الثياب، والتبكير، والإنصاتُ للخطبة.'],
      ev: [{ t: '«صلاةُ الجماعةِ أفضلُ من صلاةِ الفذِّ بسبعٍ وعشرين درجة»', src: 'رواه البخاري (٦٤٥) ومسلم (٦٥٠)' }, { q: { s: 'jumua', a: [9] } }] },

    { part: 'p3', t: 'أذكارُ ما بعد الصلاة', img: 'c22.jpg',
      pic: 'After the prayer, YUSUF sits on his prayer mat facing LEFT counting dhikr on the fingers of his RIGHT hand, eyes calm; FATHER sits beside him doing the same. Peaceful mosque corner.',
      say: ['أَسْتَغْفِرُ اللَّهَ (ثلاثًا)', 'اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', 'سُبْحَانَ اللَّهِ (٣٣) · الْحَمْدُ لِلَّهِ (٣٣) · اللَّهُ أَكْبَرُ (٣٣)', 'وتمامُ المئة: لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ'],
      ev: [{ t: 'كان النبيُّ ﷺ إذا انصرفَ من صلاتِه استغفرَ ثلاثًا وقال: «اللهمّ أنتَ السلام ومنك السلام، تباركتَ يا ذا الجلالِ والإكرام»', src: 'رواه مسلم (٥٩١)' }, { t: '«مَن سبّحَ اللهَ في دُبُرِ كلِّ صلاةٍ ثلاثًا وثلاثين… غُفرتْ خطاياه وإن كانت مثلَ زبدِ البحر»', src: 'رواه مسلم (٥٩٧)' }] },

    { part: 'p3', act: 'order', t: '🔢 رتّبْ حركاتِ الصلاة', hint: 'اكتبْ رقمَ كلِّ حركةٍ حسبَ ترتيبِها في الركعةِ الأولى، من ١ إلى ٨.',
      items: ['الركوع', 'تكبيرةُ الإحرام', 'السجدةُ الأولى', 'قراءةُ الفاتحة', 'الرفعُ من الركوع', 'الجلوسُ بين السجدتين', 'النيّةُ واستقبالُ القبلة', 'السجدةُ الثانية'],
      ans: [4, 2, 6, 3, 5, 7, 1, 8] },

    { part: 'p3', act: 'tf', t: '✔️ صحّ أم خطأ؟', hint: 'ضعْ دائرةً حول «صحّ» أو «خطأ».',
      items: [['أقرأُ الفاتحةَ في كلِّ ركعة.', true], ['أقولُ في السجود: سبحانَ ربّيَ العظيم.', false], ['أسجدُ على سبعةِ أعضاء.', true], ['صلاةُ المغربِ أربعُ ركعات.', false], ['التسليمةُ الأولى ركن.', true], ['إذا شككتُ في عددِ الركعات آخذُ بالأكثر.', false], ['أضعُ يدي اليمنى على اليسرى.', true], ['الأكلُ في الصلاةِ يُبطلُها.', true]] },

    { part: 'p3', act: 'track', t: '📅 جدولُ صلواتي', hint: 'لوّنِ الدائرةَ كلّما صلّيتَ الصلاةَ في وقتِها.', cols: ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'] },

    { part: 'p3', act: 'color', t: '🖍️ لوّنْ مع يوسف', hint: 'يوسفُ ساجدٌ يدعو الله. لوّنِ الصورة.', img: 'c-c1.png',
      pic: 'COLOURING PAGE: side view of a boy (YUSUF, thobe and kufi) in sujud on a patterned prayer mat facing LEFT, forehead and nose on the mat, elbows raised, toes bent; a mosque window with arches behind.' },

    { part: 'p3', act: 'color', t: '🖍️ لوّنْ مع مريم', hint: 'مريمُ تصلّي بلباسِ الصلاة. لوّنِ الصورة.', img: 'c-c2.png',
      pic: 'COLOURING PAGE: MARYAM (girl, full prayer garment covering hair and body, face visible) standing in prayer on a prayer mat facing LEFT, right hand over left, in a cosy room with a plant and a window.' },

    /* ══════════ ٤) صيامي ══════════ */
    { part: 'p4', t: 'ما الصيام؟', img: 'd01.jpg',
      pic: 'Before dawn in Ramadan: the family eats suhoor at the kitchen table — FATHER, MOTHER, YUSUF and MARYAM — with dates, bread, yoghurt and water; the window shows a dark sky with the first thin line of dawn; a lantern glows.',
      p: ['الصيامُ أن نتركَ <b>الطعامَ والشرابَ</b> وكلَّ ما يُفطِّر، <b>من طلوعِ الفجرِ إلى غروبِ الشمس</b>، بنيّةٍ لله.', 'وصيامُ <b>شهرِ رمضان</b> ركنٌ من أركانِ الإسلام، يجبُ على كلِّ مسلمٍ بالغٍ عاقلٍ قادر.', 'ومن السنّة: <b>السحور</b> وتأخيرُه، و<b>تعجيلُ الفطر</b> عند غروبِ الشمس على رُطَبٍ أو تمر.'],
      ev: [{ m: true, t: 'يا أيّها الذين آمنوا كُتبَ عليكم الصيامُ كما كُتبَ على الذين من قبلِكم لعلّكم تتّقون.', src: 'معنى الآية · سورة البقرة · ١٨٣' }, { t: '«تسحّروا فإنّ في السَّحورِ بركة»', src: 'رواه البخاري (١٩٢٣) ومسلم (١٠٩٥)' }],
      say: ['دعاءُ الإفطار: ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ'],
      note: 'دعاءُ الإفطار رواه أبو داود (٢٣٥٧)، وهو حسن.' },

    { part: 'p4', t: 'ما يُفطِّرُ وما لا يُفطِّر', img: 'd02.jpg',
      pic: 'ANAS at noon in Ramadan has absent-mindedly taken a sip of water from a glass and suddenly remembers he is fasting, hand over his mouth, surprised; MOTHER smiles kindly at him. Gentle humour.',
      table: { h: ['يُفطِّر', 'لا يُفطِّر'], rows: [['الأكلُ والشربُ عمدًا', 'الأكلُ والشربُ نسيانًا'], ['إدخالُ شيءٍ إلى الجوفِ عمدًا', 'المضمضةُ بلا مبالغة'], ['التقيّؤُ عمدًا', 'القيءُ بغيرِ اختيار'], ['', 'السواكُ والاغتسال']] },
      p: ['فإذا <b>نسيتُ</b> فأكلتُ أو شربت، أُكملُ صيامي وصومي صحيح.'],
      ev: [{ t: '«مَن نسيَ وهو صائمٌ فأكلَ أو شربَ فليُتمَّ صومَه، فإنّما أطعمَه اللهُ وسقاه»', src: 'رواه البخاري (١٩٣٣) ومسلم (١١٥٥)' }] },

    { part: 'p4', t: 'أتدرّبُ على الصيام', img: 'd03.jpg',
      pic: 'MARYAM proudly colours half of a big paper crescent on her bedroom wall to show half a day of fasting; MUHAMMAD watches holding a toy; afternoon light. The crescent has no numbers or letters.',
      p: ['الصيامُ <b>لا يجبُ على الصغير</b> حتّى يبلغ، ولكنّ الصحابةَ كانوا يُعوِّدون أطفالَهم عليه.', 'فأبدأُ بنصفِ يوم، ثمّ يومٍ كامل، ثمّ أيّامٍ أكثر، حتّى أستطيعَ صيامَ رمضانَ كلِّه.', 'وفي رمضان: أُكثرُ من قراءةِ القرآن، والصدقة، وأحفظُ لساني من الكلامِ السيّئ.'],
      ev: [{ t: 'قالت الرُّبيِّعُ بنتُ معوِّذ: فكنّا نصومُه بعدُ ونُصوِّمُ صبيانَنا، ونجعلُ لهم اللعبةَ من العِهن (الصوف)، فإذا بكى أحدُهم على الطعام أعطيناه ذاك حتّى يكونَ عند الإفطار.', src: 'رواه البخاري (١٩٦٠) ومسلم (١١٣٦)' }],
      hifz: 'أتدرّبُ على الصيامِ يومًا بعد يوم.' },

    { part: 'p4', act: 'tf', t: '✔️ صحّ أم خطأ؟', hint: 'ضعْ دائرةً حول «صحّ» أو «خطأ».',
      items: [['الصيامُ من الفجرِ إلى غروبِ الشمس.', true], ['مَن أكلَ ناسيًا بطلَ صومُه.', false], ['السحورُ فيه بركة.', true], ['نؤخّرُ الإفطارَ بعد غروبِ الشمسِ بساعة.', false], ['صيامُ رمضانَ ركنٌ من أركانِ الإسلام.', true], ['الصغيرُ يتدرّبُ على الصيامِ شيئًا فشيئًا.', true]] },

    /* ══════════ ٥) زكاتي وصدقتي ══════════ */
    { part: 'p5', t: 'ما الزكاة؟', img: 'e01.jpg',
      pic: 'FATHER at the dining table counts a small portion from a pile of money and puts it in a separate envelope, while YUSUF watches and learns; a calculator and a notebook with no writing on the table.',
      p: ['الزكاةُ <b>الركنُ الثالث</b> من أركانِ الإسلام: جزءٌ قليلٌ من المالِ يُعطى لمستحقّيه كلَّ سنة.', '<b>مبدؤها:</b> المالُ مالُ الله، جعلَه بين أيدينا، وأمرَنا أن نُعطيَ منه الفقراء. فالزكاةُ <b>تُطهِّرُ</b> المالَ والقلب، و<b>تزيدُ</b> البركة، وتنشرُ المحبّةَ بين الناس.', 'وتجبُ في <b>المال</b> (الذهبِ والفضّةِ والنقود) إذا بلغَ مقدارًا معيّنًا اسمُه <b>النِّصاب</b>، ومرّتْ عليه <b>سنةٌ كاملة</b>؛ فيُخرَجُ منه <b>ربعُ العُشر (٢٫٥٪)</b>. وتجبُ أيضًا في الزروعِ والأنعامِ وعروضِ التجارة بتفصيلٍ يعرفُه الكبار.'],
      ev: [{ m: true, t: 'خُذْ من أموالِهم صدقةً تُطهِّرُهم وتُزكّيهم بها.', src: 'معنى الآية · سورة التوبة · ١٠٣' }, { t: '«ما نقصتْ صدقةٌ من مال»', src: 'رواه مسلم (٢٥٨٨)' }],
      hifz: 'من كلِّ ١٠٠ دينارٍ تجبُ فيها الزكاة: ديناران ونصف.' },

    { part: 'p5', t: 'لمن تُعطى الزكاة؟', img: 'e02.jpg',
      pic: 'Eight simple symbolic objects arranged in a friendly circle on a light background: a bowl of bread, an empty purse, a ledger book (no writing), a heart, a broken chain, a lock with a key, a mosque gate, a walking stick and travel bag. No people, no text.',
      p: ['حدّدَ اللهُ <b>ثمانيةَ أصناف</b> تُعطى لهم الزكاة:'],
      steps: ['<b>الفقراء</b>: لا يجدون ما يكفيهم.', '<b>المساكين</b>: يجدون بعضَ ما يكفيهم.', '<b>العاملون عليها</b>: الذين يجمعونها.', '<b>المؤلَّفةُ قلوبُهم</b>: مَن نرجو قوّةَ إيمانِهم.', '<b>في الرِّقاب</b>: تحريرُ العبيد.', '<b>الغارمون</b>: مَن عليهم ديونٌ لا يستطيعون سدادَها.', '<b>في سبيلِ الله</b>.', '<b>ابنُ السبيل</b>: المسافرُ الذي انقطعتْ به الطريق.'],
      ev: [{ m: true, t: 'إنّما الصدقاتُ للفقراءِ والمساكينِ والعاملين عليها والمؤلَّفةِ قلوبُهم وفي الرقابِ والغارمين وفي سبيلِ اللهِ وابنِ السبيل، فريضةً من الله.', src: 'معنى الآية · سورة التوبة · ٦٠' }] },

    { part: 'p5', t: 'زكاةُ الفطر', img: 'e03.jpg',
      pic: 'On the last night of Ramadan, MARYAM and ANAS help FATHER fill bags of rice and dates at home, ready to give before the Eid prayer; a crescent moon in the window; paper lanterns. No needy people shown.',
      p: ['في آخرِ رمضان يُخرجُ المسلمُ <b>زكاةَ الفطر</b> عن نفسِه وعن كلِّ مَن يُنفقُ عليهم، <b>حتّى عن الطفلِ الصغير</b>.', '<b>مقدارُها:</b> صاعٌ (نحو ٢٫٥ كيلوغرام) <b>من غالبِ طعامِ البلد</b>، كالأرزِّ أو القمحِ أو التمر. وتُعطى طعامًا عند الشافعيّة.', '<b>وقتُها:</b> قبلَ صلاةِ العيد، ويجوزُ تقديمُها من أوّلِ رمضان.', '<b>حكمتُها:</b> تُطهِّرُ الصائمَ من اللغو، وتُغني الفقيرَ يومَ العيد ليفرحَ معنا.'],
      ev: [{ t: 'فرضَ رسولُ الله ﷺ زكاةَ الفطر صاعًا من تمرٍ أو صاعًا من شعير، على العبدِ والحرّ، والذكرِ والأنثى، والصغيرِ والكبيرِ من المسلمين، وأمرَ بها أن تُؤدّى قبلَ خروجِ الناسِ إلى الصلاة.', src: 'رواه البخاري (١٥٠٣) ومسلم (٩٨٤) من حديث ابن عمر رضي الله عنهما' }] },

    { part: 'p5', t: 'الصدقة: بابُ الخيرِ الواسع', img: 'e04.jpg',
      pic: 'A collage-like street scene: MARYAM smiles at an elderly neighbour lady (full hijab); ANAS moves a stone off the pavement; YUSUF puts a coin in a wooden charity box at the mosque gate; MUHAMMAD hands a bottle of water to his friend. Cheerful sunny day.',
      p: ['الصدقةُ ما نُعطيه <b>تطوّعًا</b> بلا وجوب، في أيِّ وقت. وهي ليست مالًا فقط، فكلُّ عملٍ طيّبٍ صدقة:'],
      steps: ['قطعةُ نقودٍ أو طعامٌ أعطيه محتاجًا.', '<b>الابتسامةُ</b> في وجهِ أخي.', '<b>إماطةُ الأذى</b> عن الطريق.', 'الكلمةُ الطيّبة، ومساعدةُ الناس.', 'سُقيا الماء.'],
      ev: [{ t: '«كلُّ معروفٍ صدقة»', src: 'رواه البخاري (٦٠٢١)' }, { t: '«تبسُّمُك في وجهِ أخيك لك صدقة»', src: 'رواه الترمذي (١٩٥٦)، وهو صحيح' }, { t: '«اتّقوا النارَ ولو بشِقِّ تمرة»', src: 'رواه البخاري (١٤١٧) ومسلم (١٠١٦)' }],
      hifz: 'أتصدّقُ كلَّ يوم: بابتسامة، أو مساعدة، أو قطعةِ نقود.' },

    { part: 'p5', act: 'match', t: '🧩 صِلْ كلَّ كلمةٍ بمعناها', hint: 'ارسمْ خطًّا من الكلمةِ إلى معناها.',
      l: ['الزكاة', 'النِّصاب', 'زكاةُ الفطر', 'الصدقة', 'الغارم'],
      r: ['ما نُعطيه تطوّعًا في أيِّ وقت', 'مَن عليه دينٌ لا يستطيعُ سدادَه', 'صاعٌ من الطعامِ قبلَ صلاةِ العيد', 'ركنٌ من أركانِ الإسلامِ في المال', 'المقدارُ الذي تجبُ فيه الزكاة'],
      ans: [3, 4, 2, 0, 1] },

    /* ══════════ ٦) الحجّ والعمرة ══════════ */
    { part: 'p6', t: 'ما الحجّ؟', img: 'f01.jpg',
      pic: 'GRANDFATHER and GRANDMOTHER at the airport about to leave for Hajj: GRANDFATHER wears the two white unstitched ihram towels, GRANDMOTHER a long plain dress and full white headscarf; YUSUF, MARYAM, ANAS and MUHAMMAD hug them goodbye. Emotional, joyful.',
      p: ['الحجُّ <b>الركنُ الخامس</b> من أركانِ الإسلام: أن يقصدَ المسلمُ مكّةَ في <b>شهرِ ذي الحجّة</b> لأداءِ مناسكَ مخصوصة.', 'ويجبُ <b>مرّةً واحدةً في العمر</b> على المسلمِ البالغِ العاقلِ <b>المستطيع</b>: أي عنده المالُ والصحّةُ والطريقُ الآمن.', 'ومَن حجَّ فأحسنَ رجعَ نظيفًا من الذنوب كيومِ ولدتْه أمُّه.'],
      ev: [{ m: true, t: 'وللهِ على الناسِ حجُّ البيتِ مَن استطاعَ إليه سبيلًا.', src: 'معنى الآية · سورة آل عمران · ٩٧' }, { t: '«مَن حجَّ للهِ فلم يرفُثْ ولم يفسُقْ رجعَ كيومِ ولدتْه أمُّه»', src: 'رواه البخاري (١٥٢١) ومسلم (١٣٥٠)' }] },

    { part: 'p6', t: 'الإحرامُ والتلبية', img: 'f02.jpg',
      pic: 'GRANDFATHER in two white unstitched ihram towels (one around the waist, one over the shoulders) stands at the miqat with other men in ihram, raising his face slightly as he says the talbiyah; GRANDMOTHER nearby in plain modest clothes and headscarf; morning light. Faces calm, no Ka‘bah.',
      p: ['أوّلُ الحجِّ <b>الإحرام</b>: أن ينويَ الحاجُّ الدخولَ في الحجّ عند <b>الميقات</b>.', 'يلبسُ الرجلُ <b>إزارًا ورداءً أبيضين</b> بلا خياطة، وتلبسُ المرأةُ ثيابَها الساترةَ المعتادة.', 'ثمّ يُكثرُ من <b>التلبية</b>:'],
      say: ['لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ'],
      ev: [{ t: 'كانت تلبيةُ رسولِ الله ﷺ: «لبّيكَ اللهمّ لبّيك، لبّيكَ لا شريكَ لك لبّيك، إنّ الحمدَ والنعمةَ لك والملك، لا شريكَ لك»', src: 'رواه البخاري (١٥٤٩) ومسلم (١١٨٤)' }] },

    { part: 'p6', t: 'خطواتُ الحجّ', img: 'f03.jpg',
      pic: 'A simple illustrated journey map (no text, no numbers): a winding path with small friendly icons — a white ihram cloth, a field of white tents (Mina), the plain of Arafah with the hill, a starry sky over pebbles (Muzdalifah), three small stone pillars (Jamarat), and the white arcades and minarets of the Sacred Mosque at the end. No Ka‘bah, no people.',
      steps: ['<b>الإحرام</b> والتلبية.', '<b>يومُ التروية (٨ ذي الحجّة)</b>: الذهابُ إلى منى.', '<b>يومُ عرفة (٩)</b>: الوقوفُ بعرفة والدعاء — وهو <b>أعظمُ أركانِ الحجّ</b>.', 'المبيتُ في <b>مزدلفة</b> وجمعُ الحصى.', '<b>يومُ العيد (١٠)</b>: رميُ جمرةِ العقبة، والذبح، والحلقُ أو التقصير، وطوافُ الإفاضة، والسعي.', '<b>أيّامُ التشريق</b>: المبيتُ في منى ورميُ الجمرات الثلاث.', '<b>طوافُ الوداع</b> قبلَ السفر.'],
      p: ['<b>أركانُ الحجّ عند الشافعيّة:</b> الإحرام، والوقوفُ بعرفة، وطوافُ الإفاضة، والسعي، والحلقُ أو التقصير، والترتيبُ في أكثرِها.'],
      ev: [{ t: '«الحجُّ عرفة»', src: 'رواه الترمذي (٨٨٩) وأبو داود (١٩٤٩)، وهو صحيح' }] },

    { part: 'p6', t: 'الطوافُ والسعي', img: 'f04.jpg',
      pic: 'Inside the Sacred Mosque: the long white marble corridor of the Mas‘a between Safa and Marwa with its green lights on the ceiling, pilgrims in white walking as a soft distant crowd without detailed faces; arches and columns. No Ka‘bah anywhere.',
      p: ['<b>الطواف</b>: أن يدورَ الحاجُّ حولَ الكعبةِ <b>سبعةَ أشواط</b>، والكعبةُ عن <b>يسارِه</b>، يذكرُ اللهَ ويدعوه. يبدأُ من الحجرِ الأسودِ وينتهي عنده.', '<b>السعي</b>: أن يمشيَ بين جبلَي <b>الصفا والمروة</b> سبعةَ أشواط، يبدأُ بالصفا وينتهي بالمروة، تذكيرًا بسعي هاجرَ عليها السلام تبحثُ عن الماءِ لابنِها إسماعيل.', 'ونشربُ من ماءِ <b>زمزم</b> المبارك.'],
      ev: [{ m: true, t: 'إنّ الصفا والمروةَ من شعائرِ الله.', src: 'معنى الآية · سورة البقرة · ١٥٨' }],
      note: 'لا نرسمُ الكعبةَ في هذا الكتاب.' },

    { part: 'p6', t: 'العمرة', img: 'f05.jpg',
      pic: 'FATHER, YUSUF and ANAS in white ihram towels walk happily out of the gates of the Sacred Mosque at night after finishing umrah; white arcades and tall minarets lit softly behind them; a calm crowd far away. No Ka‘bah, no women in this picture.',
      p: ['العمرةُ زيارةُ بيتِ الله في <b>أيِّ وقتٍ من السنة</b>. وأعمالُها أربعة:'],
      steps: ['<b>الإحرام</b> من الميقات، والتلبية.', '<b>الطواف</b> حولَ الكعبةِ سبعةَ أشواط.', '<b>السعي</b> بين الصفا والمروة سبعةَ أشواط.', '<b>الحلقُ أو التقصير</b> للرجل، والتقصيرُ للمرأة.'],
      ev: [{ t: '«العمرةُ إلى العمرةِ كفّارةٌ لما بينهما، والحجُّ المبرورُ ليس له جزاءٌ إلا الجنّة»', src: 'رواه البخاري (١٧٧٣) ومسلم (١٣٤٩)' }],
      hifz: 'العمرة: إحرامٌ، وطوافٌ، وسعيٌ، وحلقٌ أو تقصير.' },

    { part: 'p6', act: 'order', t: '🔢 رتّبْ خطواتِ العمرة', hint: 'اكتبْ رقمَ كلِّ خطوةٍ في المربّع، من ١ إلى ٤.',
      items: ['السعيُ بين الصفا والمروة', 'الحلقُ أو التقصير', 'الإحرامُ والتلبية', 'الطوافُ سبعةَ أشواط'], ans: [3, 4, 1, 2] },

    /* ══════════ ٧) أذكاري ══════════ */
    { part: 'p7', t: 'أذكارُ الاستيقاظِ والنوم', img: 'g01.jpg',
      pic: 'Split scene: on the right side morning — ANAS wakes up stretching in bed, sunlight through the curtain; on the left side night — ANAS lying on his RIGHT side in bed, right hand under his cheek, eyes closing, crescent moon in the window.',
      say: ['عند الاستيقاظ: الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَمَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', 'عند النوم: بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'],
      steps: ['قبلَ النوم: أنامُ على <b>جنبي الأيمن</b>، وأجمعُ كفّيَّ وأنفثُ فيهما وأقرأُ <b>الإخلاصَ والفلقَ والناس</b>، ثمّ أمسحُ بهما جسمي — ثلاثَ مرّات.', 'وأقرأُ <b>آيةَ الكرسيّ</b> (البقرة ٢٥٥)، فلا يزالُ عليَّ من اللهِ حافظ.'],
      ev: [{ t: 'كان النبيُّ ﷺ إذا أخذَ مضجعَه قال: «باسمِك اللهمّ أموتُ وأحيا»، وإذا استيقظَ قال: «الحمدُ للهِ الذي أحيانا بعدما أماتنا وإليه النشور»', src: 'رواه البخاري (٦٣١٢، ٦٣٢٤)' }, { t: 'كان ﷺ إذا أوى إلى فراشِه جمعَ كفّيه ثمّ نفثَ فيهما فقرأ: قل هو اللهُ أحد، وقل أعوذُ بربِّ الفلق، وقل أعوذُ بربِّ الناس…', src: 'رواه البخاري (٥٠١٧)' }, { t: '«إذا أويتَ إلى فراشِك فاقرأْ آيةَ الكرسيّ… لن يزالَ عليك من اللهِ حافظ»', src: 'رواه البخاري (٢٣١١)' }] },

    { part: 'p7', t: 'أذكارُ الصباحِ والمساء', img: 'g02.jpg',
      pic: 'Early morning on a balcony: MARYAM (full hijab) and GRANDMOTHER sit side by side with a small tasbih, saying the morning adhkar while the sun rises over the rooftops and a minaret. Peaceful golden light.',
      say: ['أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ (ثلاثًا)'],
      steps: ['وفي المساءِ نقول: «<b>أمسينا وأمسى</b> الملكُ لله…».', 'ونقرأُ <b>الإخلاصَ والمعوّذتين</b> ثلاثًا صباحًا ومساءً.'],
      ev: [{ t: 'كان النبيُّ ﷺ إذا أمسى قال: «أمسينا وأمسى الملكُ لله…»، وإذا أصبحَ قال مثلَ ذلك.', src: 'رواه مسلم (٢٧٢٣)' }, { t: '«مَن قال: بسمِ اللهِ الذي لا يضرُّ مع اسمِه شيء… ثلاثَ مرّات، لم تُصبْه فجأةُ بلاءٍ»', src: 'رواه أبو داود (٥٠٨٨) والترمذي (٣٣٨٨)، وقال: حسن صحيح' }, { t: '«قل هو اللهُ أحد والمعوّذتين حين تُمسي وحين تُصبح ثلاثَ مرّات، تكفيك من كلِّ شيء»', src: 'رواه أبو داود (٥٠٨٢) والترمذي (٣٥٧٥)، وهو حسن' }] },

    { part: 'p7', t: 'أذكارُ الطعام', img: 'g03.jpg',
      pic: 'The family eats lunch together on a floor cloth: MUHAMMAD eats with his RIGHT hand from the side of the plate nearest to him, YUSUF smiles at him; bread, rice and salad. Warm home scene.',
      say: ['قبلَ الأكل: بِسْمِ اللَّهِ', 'إذا نسيتُ في أوّلِه: بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ', 'بعدَ الأكل: الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ'],
      steps: ['آكلُ <b>بيميني</b>، وممّا يليني، ولا أعيبُ طعامًا قطّ.'],
      ev: [{ t: '«يا غلام، سمِّ الله، وكُلْ بيمينك، وكُلْ ممّا يليك»', src: 'رواه البخاري (٥٣٧٦) ومسلم (٢٠٢٢)' }, { t: '«فإن نسيَ أن يذكرَ اسمَ اللهِ في أوّلِه فليقل: بسمِ اللهِ أوّلَه وآخرَه»', src: 'رواه أبو داود (٣٧٦٧) والترمذي (١٨٥٨)، وهو صحيح' }, { t: '«مَن أكلَ طعامًا ثمّ قال: الحمدُ للهِ الذي أطعمني هذا… غُفرَ له ما تقدّمَ من ذنبِه»', src: 'رواه أبو داود (٤٠٢٣) والترمذي (٣٤٥٨)، وهو حسن' }] },

    { part: 'p7', t: 'أذكارُ الخروجِ والدخولِ والمسجد', img: 'g04.jpg',
      pic: 'YUSUF steps out of the front door of his house with his RIGHT foot, saying a du‘a, his school bag on his back; across the street the open door of a small white-domed mosque. Morning sunshine.',
      say: ['عند الخروجِ من البيت: بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', 'عند دخولِ البيت: أقولُ «بسمِ الله» وأُسلِّمُ على أهلي', 'عند دخولِ المسجد (بالرِّجلِ اليمنى): اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', 'عند الخروجِ من المسجد (بالرِّجلِ اليسرى): اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ'],
      ev: [{ t: '«إذا خرجَ الرجلُ من بيتِه فقال: بسمِ الله، توكّلتُ على الله، لا حولَ ولا قوّةَ إلا بالله، يُقالُ له: هُديتَ وكُفيتَ ووُقيت»', src: 'رواه أبو داود (٥٠٩٥) والترمذي (٣٤٢٦)، وهو صحيح' }, { t: '«إذا دخلَ أحدُكم المسجدَ فليقل: اللهمّ افتحْ لي أبوابَ رحمتِك، وإذا خرجَ فليقل: اللهمّ إنّي أسألُك من فضلِك»', src: 'رواه مسلم (٧١٣)' }] },

    { part: 'p7', t: 'ذكرُ الركوب', img: 'g05.jpg',
      pic: 'The family car: MARYAM and ANAS buckled in their seats in the back, smiling, hands raised slightly as they say the travel dhikr; FATHER at the wheel. Sunny road with palm trees outside. No number plate, no text.',
      p: ['إذا ركبتُ السيّارةَ أو الدابّةَ قلتُ: «بسمِ الله»، ثمّ:'],
      ev: [{ q: { s: 'zukhruf', a: [13, 14] } }, { t: 'كان النبيُّ ﷺ إذا استوى على بعيرِه خارجًا إلى سفرٍ كبّرَ ثلاثًا، ثمّ قال: «سبحانَ الذي سخّرَ لنا هذا وما كنّا له مُقرنين، وإنّا إلى ربِّنا لمُنقلبون»', src: 'رواه مسلم (١٣٤٢)' }],
      hifz: 'سبحانَ الذي سخّرَ لنا هذا وما كنّا له مُقرنين، وإنّا إلى ربِّنا لمُنقلبون.' },

    { part: 'p7', t: 'السلامُ والعطاس', img: 'g06.jpg',
      pic: 'Two small scenes side by side: on the right, YUSUF shakes hands with a boy friend at the school gate smiling (greeting with salam); on the left, ANAS sneezes into a tissue while MARYAM says the reply with a smile.',
      say: ['السلام: السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ — والردّ: وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ', 'إذا عطستُ: الْحَمْدُ لِلَّهِ — فيقولُ مَن سمعني: يَرْحَمُكَ اللَّهُ — فأقول: يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ'],
      ev: [{ t: '«ألا أدلُّكم على شيءٍ إذا فعلتموه تحاببتم؟ أفشوا السلامَ بينكم»', src: 'رواه مسلم (٥٤)' }, { t: '«إذا عطسَ أحدُكم فليقل: الحمدُ لله، وليقلْ له أخوه: يرحمُك الله، فإذا قال له: يرحمُك الله، فليقل: يهديكمُ اللهُ ويُصلحُ بالَكم»', src: 'رواه البخاري (٦٢٢٤)' }] },

    { part: 'p7', t: 'أذكارٌ في كلِّ وقت', img: 'g07.jpg',
      pic: 'MUHAMMAD (3) and ANAS (5) in a park sit on the grass looking up at a rainbow after rain, small hands raised in du‘a; puddles reflecting the sky; trees dripping. Happy and fresh.',
      say: ['عند نزولِ المطر: اللَّهُمَّ صَيِّبًا نَافِعًا', 'الاستغفار: أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', 'كنزٌ من كنوزِ الجنّة: لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', 'كلمتان حبيبتان إلى الرحمن: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ', 'في آخرِ المجلس: سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ'],
      ev: [{ t: 'كان النبيُّ ﷺ إذا رأى المطرَ قال: «اللهمّ صيّبًا نافعًا»', src: 'رواه البخاري (١٠٣٢)' }, { t: '«كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحانَ اللهِ وبحمدِه، سبحانَ اللهِ العظيم»', src: 'رواه البخاري (٦٤٠٦) ومسلم (٢٦٩٤)' }, { t: '«لا حولَ ولا قوّةَ إلا بالله، كنزٌ من كنوزِ الجنّة»', src: 'رواه البخاري (٤٢٠٥) ومسلم (٢٧٠٤)' }, { t: 'كفّارةُ المجلس: «سبحانَك اللهمّ وبحمدِك…»', src: 'رواه الترمذي (٣٤٣٣)، وقال: حسن صحيح' }] },

    { part: 'p7', act: 'track', t: '📿 جدولُ أذكاري', hint: 'لوّنِ الدائرةَ كلّما قلتَ الذِّكر.', cols: ['الاستيقاظ', 'الصباح', 'الطعام', 'المساء', 'النوم'] },

    { part: 'p7', act: 'color', t: '🖍️ لوّنْ مع محمد', hint: 'محمدٌ يقولُ «بسمِ الله» قبلَ الطعام. لوّنِ الصورة.', img: 'g-c1.png',
      pic: 'COLOURING PAGE: a toddler boy (MUHAMMAD, small thobe and kufi) sitting at a low table with a plate of food, a cup and a piece of bread, raising his right hand to eat, smiling.' },

    /* ══════════ ٨) سوري القصيرة ══════════ */
    { part: 'p8', t: 'سورةُ الفاتحة', img: null, sura: 'fatiha',
      p: ['أعظمُ سورةٍ في القرآن، نقرؤها في <b>كلِّ ركعة</b>. فيها حمدُ الله، والثناءُ عليه، وطلبُ الهدايةِ إلى الطريقِ المستقيم.'],
      ev: [{ t: '«الحمدُ للهِ ربِّ العالمين، هي السبعُ المثاني، والقرآنُ العظيمُ الذي أوتيتُه»', src: 'رواه البخاري (٤٤٧٤)' }] },
    { part: 'p8', t: 'سورةُ الإخلاص', img: null, sura: 'ikhlas',
      p: ['سورةٌ تُعرِّفُنا بالله: أحدٌ لا شريكَ له، الصمدُ الذي يحتاجُه كلُّ شيءٍ ولا يحتاجُ إلى أحد.'],
      ev: [{ t: '«والذي نفسي بيدِه، إنّها لتعدلُ ثلثَ القرآن»', src: 'رواه البخاري (٥٠١٣)' }] },
    { part: 'p8', t: 'سورةُ الفلق', img: null, sura: 'falaq',
      p: ['نستعيذُ فيها بالله من كلِّ شرّ: من شرِّ الظلام، والسحر، والحسد.'] },
    { part: 'p8', t: 'سورةُ الناس', img: null, sura: 'nas',
      p: ['نستعيذُ فيها بالله من وسوسةِ الشيطان الذي يُوسوسُ في صدورِ الناس.'],
      ev: [{ t: '«ألم ترَ آياتٍ أُنزلتِ الليلةَ لم يُرَ مثلُهنّ قطّ: قل أعوذُ بربِّ الفلق، وقل أعوذُ بربِّ الناس»', src: 'رواه مسلم (٨١٤)' }] },
    { part: 'p8', t: 'سورةُ الكوثر', img: null, sura: 'kawthar',
      p: ['أعطى اللهُ نبيَّه ﷺ الكوثر: نهرًا في الجنّة. فنشكرُ اللهَ بالصلاةِ والنحرِ له وحدَه.'] },
    { part: 'p8', t: 'سورةُ العصر', img: null, sura: 'asr',
      p: ['يُقسمُ اللهُ بالزمن: كلُّ الناسِ خاسرون إلا مَن آمنَ وعملَ صالحًا، وتواصى بالحقِّ والصبر.'] },
    { part: 'p8', t: 'سورةُ النصر', img: null, sura: 'nasr',
      p: ['إذا جاءَ نصرُ اللهِ وفتحُه، نسبّحُ اللهَ ونحمدُه ونستغفرُه.'] },
    { part: 'p8', t: 'سورةُ الكافرون', img: null, sura: 'kafirun',
      p: ['نُعلنُ فيها أنّنا لا نعبدُ إلا الله، ولا نشاركُ أحدًا في عبادةِ غيرِه.'] },

    { part: 'p8', act: 'track', t: '📖 جدولُ حفظي', hint: 'لوّنِ النجمةَ حين تحفظُ السورة، ولوّنِ الدائرةَ كلّما قرأتَها في صلاتك.', cols: ['الفاتحة', 'الإخلاص', 'الفلق', 'الناس', 'الكوثر', 'العصر', 'النصر', 'الكافرون'], rowsLbl: ['حفظتُها ⭐', 'صلّيتُ بها'] }
  ]
};
