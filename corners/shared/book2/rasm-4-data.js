/* rasm-4-data.js — «أتوضّأُ وأصلّي — ألوّنُ خطواتي» · book 4 of the «رسمٌ وتلوين» series (level 2, ages 5–7).
   From the Worship Oasis corner; completes the Salah story book. Wudu steps: ANAS at home (a boy; Maryam never in wudu steps).
   Prayer: YUSUF in the mosque, MARYAM at home in her prayer garment; everyone praying faces LEFT. */
(function () {
  var A = 'ANAS (5), in a short white thobe with sleeves rolled up to above the elbows, at the bathroom washbasin at home, tap running; ';
  function wu(k, title, say, pic, ev) { return { k: k, t: 'color', title: title, hero: 'أنس', say: say, ev: ev, pic: A + pic + ' Clean simple bathroom, thick outlines, large areas.' }; }
  var Y = 'Inside the neighbourhood mosque: YUSUF (9) in a white thobe and kufi, alone on a patterned prayer carpet, shown from the side, FACING LEFT towards the mihrab on the left; ';
  function sl(k, title, say, pic) { return { k: k, t: 'color', title: title, hero: 'يوسف', say: say, pic: Y + pic + ' Arches and a hanging lamp in the background, thick outlines.' }; }
  var M = 'At home: MARYAM (7) in a full white one-piece prayer garment (khimar) covering her hair, neck, arms and reaching the floor, only face and hands showing, on a small prayer rug, shown from the side, FACING LEFT; ';
  function mr(k, title, say, pic) { return { k: k, t: 'color', title: title, hero: 'مريم', say: say, pic: M + pic + ' A quiet room with a window and a plant, thick outlines.' }; }
  function sky(k, title, say, pic, ev) { return { k: k, t: 'color', title: title, hero: 'يوسف', say: say, ev: ev, pic: 'No people: the same neighbourhood mosque with a dome and one minaret, houses and palm trees, seen from the same place; ' + pic + ' Large sky area to colour, thick outlines.' }; }
  window.RASM_BOOK = {
    no: 4, level: 2, slug: 'salah', art: 'art/rasm-04/', seriesArt: 'art/rasm/', logo: '../../../../assets/icon-192.png',
    title: 'أتوضّأُ وأصلّي', sub: 'ألوّنُ خطواتي — الوضوءُ خطوةً خطوة، والصلاةُ كما علّمنا النبيُّ ﷺ، وأوقاتُ صلاتي، مع أنسٍ ومريمَ ويوسف',
    kicker: 'سلسلة «رسمٌ وتلوين» · الكتاب ٤ · المستوى ٢: الزهور (٥–٧ سنوات)',
    ages: '٥ – ٧', heroes: ['أنس', 'مريم', 'يوسف'], corner: 'واحة العبادة', certAyah: 'ala14_15',
    coverPic: 'Morning courtyard of the neighbourhood mosque: YUSUF (9) and ANAS (5) walk towards the mosque door with prayer rugs under their arms, FATHER beside them; on a balcony of the family house nearby MARYAM (7) in full hijab waves holding her rolled prayer rug; dome, minaret, palm trees, doves. Leave the top third calm for the title.',
    levelNote: 'تعليماتٌ قصيرة يقرؤها الكبيرُ مع الطفل، وصورٌ بمساحاتٍ متوسّطة. والمصلّي في كلِّ الصورِ يتّجهُ إلى اليسار.',
    fmx: {
      aims: ['أن يعرفَ الطفلُ خطواتِ الوضوءِ بالترتيب.', 'أن يعرفَ حركاتِ الصلاةِ وما نقولُه فيها.', 'أن يعرفَ أوقاتَ الصلواتِ الخمس.', 'أن يحبَّ المسجدَ ويحافظَ على صلاتِه.', 'أن يصمّمَ سجّادتَه ويرسمَ مسجدَه.'],
      bookP: ['هذا الكتابُ من ركنِ «واحة العبادة»، ويكمّلُ كتابَ «رحلة الصلاة». يلوّنُ فيه الطفلُ <b>خطواتِ الوضوء</b> مع أنس، و<b>حركاتِ الصلاة</b> مع يوسفَ في المسجد، و<b>صلاةَ مريمَ</b> في البيت، ثمّ <b>أوقاتَ الصلاة</b> في السماء، ويختمُ بأنشطةِ الرسمِ والتصميم.'],
      why: [{ h: 'صلّوا كما رأيتموني أصلّي', ev: { t: '«صلّوا كما رأيتموني أصلّي».', ref: 'رواه البخاري (٦٣١)' }, p: ['نتعلّمُ الوضوءَ والصلاةَ كما علّمنا النبيُّ ﷺ. والصورُ تذكيرٌ بالترتيب، أمّا التعلّمُ الحقيقيُّ فيكونُ بأن يرى الطفلُ والديه يتوضّآن ويصلّيان معه.'] }],
      say: [['أنس', 'أتوضّأُ كلَّ يوم!'], ['مريم', 'أصلّي في وقتها!'], ['يوسف', 'هيّا إلى المسجد!']]
    },
    sections: [
      { key: 'wudu', title: 'أتوضّأ', icon: '💧', color: '#1E88E5', hero: 'أنس', tagline: 'ثماني خطواتٍ مع أنس',
        guide: 'قبلَ الصلاةِ نتوضّأ. أقولُ: بسمِ الله، ثمّ أغسلُ كفّيّ، وأتمضمض، وأستنشق، وأغسلُ وجهي، ويديَّ إلى المرفقين، وأمسحُ رأسي وأذنيّ، وأغسلُ رجليّ. لوّنْ معي!',
        does: ['تلوينُ ثماني خطواتٍ للوضوء', 'ترتيبُ خطواتِ الوضوء'], skills: ['التسلسل', 'التلوين', 'الطهارة'],
        pages: [
          wu('w1', 'أغسلُ كفّيّ', 'أقولُ: بسمِ الله، وأغسلُ كفّيَّ ثلاثًا. لوّنِ الماءَ والصنبور.', 'washing both hands under the tap, rubbing between the fingers.', { key: 'maida6' }),
          wu('w2', 'المضمضة', 'آخذُ الماءَ بيدي اليمنى وأتمضمض. لوّنِ الحوض.', 'taking water in his cupped RIGHT hand to his mouth to rinse it.'),
          wu('w3', 'الاستنشاق', 'أستنشقُ الماءَ بأنفي برفق، ثمّ أُخرجُه. لوّنِ المنشفة.', 'bringing water in his right hand close to his nose, left hand ready below.'),
          wu('w4', 'أغسلُ وجهي', 'أغسلُ وجهي كلَّه ثلاثًا. لوّنِ المرآة.', 'washing his whole face with both hands full of water, eyes closed, a mirror above the basin.'),
          wu('w5', 'يدايَ إلى المرفقين', 'أغسلُ يدي اليمنى إلى المرفق، ثمّ اليسرى. لوّنِ الصابون.', 'washing his RIGHT arm up to and including the elbow with his left hand.'),
          wu('w6', 'أمسحُ رأسي وأذنيّ', 'أمسحُ رأسي بيديّ المبلولتين، ثمّ أذنيّ. لوّنِ البلاط.', 'wiping over his head with both wet hands from the front to the back (his kufi placed on a shelf).'),
          wu('w7', 'أغسلُ رجليّ', 'أغسلُ رجلي اليمنى إلى الكعبين، ثمّ اليسرى. لوّنِ الإبريق.', 'sitting on a small stool washing his RIGHT foot up to the ankle with a water jug, the other foot dry on a towel.'),
          { k: 'w8', t: 'color', title: 'دعاءُ ما بعدَ الوضوء', hero: 'أنس', say: 'بعدَ الوضوءِ أرفعُ إصبعي وأقولُ الشهادتين. لوّنِ النافذةَ والسماء.', ev: { t: '«أشهدُ أن لا إلهَ إلّا اللهُ وحدَه لا شريكَ له، وأشهدُ أنّ محمّدًا عبدُه ورسولُه».', ref: 'رواه مسلم (٢٣٤)' },
            pic: 'ANAS (5) standing by an open window after wudu, face and hands still wet, a towel over his shoulder, raising his right index finger; a mosque minaret visible through the window. Thick outlines.' },
          { t: 'act', k: 'order', title: 'رتّبْ خطواتِ الوضوء', hero: 'أنس', say: 'اكتبْ في كلِّ مربّعٍ رقمَ الخطوة: ١ للخطوةِ الأولى، وهكذا.', items: [{ ref: 'w1', label: 'الكفّان' }, { ref: 'w2', label: 'المضمضة' }, { ref: 'w4', label: 'الوجه' }, { ref: 'w5', label: 'اليدان' }, { ref: 'w6', label: 'الرأس' }, { ref: 'w7', label: 'الرجلان' }], show: [3, 0, 5, 2, 4, 1] }
        ] },
      { key: 'salah', title: 'أصلّي', icon: '🕌', color: '#1F8A5B', hero: 'يوسف', tagline: 'مع يوسفَ في المسجد',
        guide: 'دخلتُ المسجدَ برجلي اليمنى، ووقفتُ في الصفّ. تعالَ نلوّنُ حركاتِ الصلاة، ثمّ نصلُ كلَّ حركةٍ بما نقولُه فيها.',
        does: ['تلوينُ ثماني حركاتٍ للصلاة', 'صِلِ الحركةَ بما نقولُه فيها'], skills: ['التسلسل', 'الحفظ', 'الخشوع'],
        pages: [
          sl('s1', 'التكبير', 'أرفعُ يديَّ وأقول: الله أكبر. لوّنِ السجّادة.', 'raising both hands to the level of his shoulders for the opening takbir.'),
          sl('s2', 'القيام', 'أضعُ يدي اليمنى على اليسرى، وأقرأُ الفاتحة. لوّنِ المحراب.', 'standing straight with his right hand over his left on his chest, eyes looking down to the place of sujud.'),
          sl('s3', 'الركوع', 'أركعُ وظهري مستوٍ، وأقول: سبحانَ ربّيَ العظيم.', 'in ruku\': bowing with a straight flat back, hands on his knees.'),
          sl('s4', 'الرفعُ من الركوع', 'أرفعُ وأقول: سمعَ اللهُ لمن حمده، ربّنا ولك الحمد.', 'standing up straight again after ruku\', arms by his sides.'),
          sl('s5', 'السجود', 'أسجدُ على سبعة أعضاء، وأقول: سبحانَ ربّيَ الأعلى.', 'in sujud: forehead and nose on the carpet, palms flat on the floor, knees and toes on the ground, elbows raised.'),
          sl('s6', 'الجلوسُ بين السجدتين', 'أجلسُ مطمئنًّا وأقول: ربِّ اغفرْ لي.', 'sitting calmly between the two prostrations, hands on his thighs.'),
          sl('s7', 'التشهّد', 'أجلسُ وأقرأُ التحيّات، وأشيرُ بإصبعي.', 'sitting for tashahhud, hands on his thighs, right index finger pointing forward.'),
          sl('s8', 'التسليم', 'ألتفتُ يمينًا ثمّ يسارًا وأقول: السلامُ عليكم ورحمةُ الله.', 'sitting and turning his head to the RIGHT for the closing salam.'),
          { t: 'act', k: 'match', title: 'صِلِ الحركةَ بما نقولُه فيها', hero: 'يوسف', say: 'ماذا نقولُ في كلِّ حركة؟ صِلْ بخط.', ev: { t: '«صلّوا كما رأيتموني أصلّي».', ref: 'رواه البخاري (٦٣١)' },
            left: [{ ref: 's1', label: 'التكبير', hide: 1 }, { ref: 's3', label: 'الركوع', hide: 1 }, { ref: 's4', label: 'الرفع', hide: 1 }, { ref: 's5', label: 'السجود', hide: 1 }, { ref: 's6', label: 'الجلوس', hide: 1 }, { ref: 's8', label: 'التسليم', hide: 1 }],
            right: ['الله أكبر', 'سبحانَ ربّيَ العظيم', 'سمعَ اللهُ لمن حمده', 'سبحانَ ربّيَ الأعلى', 'ربِّ اغفرْ لي', 'السلامُ عليكم ورحمةُ الله'], show: [3, 0, 5, 1, 4, 2] }
        ] },
      { key: 'maryam', title: 'مريمُ تصلّي في البيت', icon: '🧕', color: '#C2185B', hero: 'مريم', tagline: 'بثوبِ الصلاةِ الكامل',
        guide: 'أصلّي في البيتِ بثوبِ صلاتي الذي يغطّيني كلّي. وأحافظُ على صلاتي في وقتها. لوّنْ ثوبي بلونٍ هادئ!',
        does: ['تلوينُ أربعِ حركاتٍ لصلاةِ مريم'], skills: ['التلوين', 'الحياء', 'المحافظة على الصلاة'],
        pages: [
          mr('m1', 'مريمُ تكبّر', 'أكبّرُ تكبيرةَ الإحرام. لوّنْ سجّادتي.', 'raising both hands for the opening takbir.'),
          mr('m2', 'مريمُ تركع', 'أركعُ وأقولُ: سبحانَ ربّيَ العظيم.', 'bowing in ruku\' with a flat back, hands on knees.'),
          mr('m3', 'مريمُ تسجد', 'أسجدُ وأدعو اللهَ بما أحبّ.', 'in sujud with forehead on the rug, the garment covering her completely.'),
          mr('m4', 'مريمُ تجلس', 'أجلسُ للتشهّدِ وأشيرُ بإصبعي.', 'sitting for tashahhud, right index finger pointing.')
        ] },
      { key: 'awqat', title: 'أوقاتُ صلاتي', icon: '⏰', color: '#E07B00', hero: 'يوسف', tagline: 'لوّنِ السماءَ بلونِ وقتِها',
        guide: 'خمسُ صلواتٍ في اليومِ والليلة. السماءُ تتغيّرُ في كلِّ وقت: لوّنْها بلونِ الفجرِ ثمّ الظهرِ ثمّ العصرِ ثمّ المغربِ ثمّ العشاء.',
        does: ['تلوينُ السماءِ في الأوقاتِ الخمسة', 'جدولُ الصلواتِ الأسبوعيّ'], skills: ['الوقت', 'الألوان', 'المحافظة'],
        pages: [
          sky('fajr', 'الفجر', 'في الفجرِ تبدأُ السماءُ بالبياضِ قليلًا. لوّنْها بالأزرقِ الداكنِ والورديّ.', 'early dawn: a thin line of light on the horizon, a few last stars.', { key: 'fajr1_2' }),
          sky('zuhr', 'الظهر', 'في الظهرِ الشمسُ عاليةٌ فوقَ رؤوسنا. لوّنِ السماءَ بالأزرقِ الصافي.', 'noon: a high sun (no face) straight above, short shadows.', { key: 'qaf39' }),
          sky('asr', 'العصر', 'في العصرِ تميلُ الشمسُ، وتطولُ الظلال.', 'afternoon: the sun lower to one side, long shadows of the palm trees.'),
          sky('maghrib', 'المغرب', 'في المغربِ تغيبُ الشمس. لوّنِ السماءَ بالبرتقاليِّ والأحمر.', 'sunset: half of the sun (no face) sinking behind the houses, birds flying home.'),
          sky('isha', 'العشاء', 'في العشاءِ يأتي الليل. لوّنِ السماءَ بالأزرقِ الداكن، واتركِ النجومَ بيضاء.', 'night: a crescent moon (no face) and stars, lit windows, a lit lantern at the mosque door.', { key: 'ghafir61x' }),
          { t: 'act', k: 'tracker', title: 'جدولُ صلواتي', hero: 'يوسف', say: 'لوّنْ دائرةً لكلِّ صلاةٍ صلّيتَها في وقتها هذا الأسبوع.', ask: 'أيُّ صلاةٍ تحتاجُ أن تنتبهَ لها أكثر؟' }
        ] },
      { key: 'tasmim', title: 'أرسمُ وأصمّم', icon: '🎨', color: '#6C4AB6', hero: 'مريم', tagline: 'سجّادتي ومسجدي',
        guide: 'الآنَ دورُك! صمّمْ سجّادةَ صلاتِك، وأكمِلْ نصفَ المسجد، وصِلِ النقاطَ لتظهرَ القبّة، وارسمْ مسجدًا خطوةً خطوة.',
        does: ['تصميمُ سجّادةِ الصلاة', 'إكمالُ نصفِ المسجد، وصِلُ النقاط', 'رسمُ مسجدٍ خطوةً خطوة', 'إكمالُ المشهد: المئذنة'], skills: ['التصميم', 'التماثل', 'الخيال'],
        pages: [
          { t: 'design', title: 'زيّنْ سجّادةَ صلاتِك', hero: 'مريم', say: 'هذه سجّادةٌ فارغة، فيها محراب. زيّنْها بالنقوشِ والأشكال، بلا صورِ ناسٍ ولا حيوان.', ask: 'أيُّ ألوانٍ تختارُ لسجّادتِك؟',
            pic: 'A large EMPTY prayer rug template seen from above, vertical: a fringe at both ends, a plain border band, and a simple pointed mihrab arch shape at the top of the field; everything inside left completely blank for the child\'s own patterns. Centred, thick outlines.' },
          { t: 'half', title: 'أكمِلْ نصفَ المسجد', hero: 'يوسف', say: 'ارسمِ النصفَ الأيسرَ كالمرآة: قبّةً ومئذنةً وبابًا.',
            pic: 'The front of a small mosque, perfectly left-right symmetrical and centred: one central dome with a crescent finial, TWO identical minarets one on each side, a pointed-arch door in the middle and two arched windows; plain white background.' },
          { t: 'dots', title: 'صِلِ النقاط: القبّة', hero: 'أنس', say: 'صِلِ النقاطَ من ١ إلى ١٥ لتظهرَ قبّةُ المسجد.', shape: 'dome', box: [22, 3, 56, 34],
            pic: 'The front of a mosque building with walls, a door, windows and a minaret on the right side, but WITHOUT a dome: the whole top-centre area above the roof line is completely empty white (the child will draw the dome there with the dots).' },
          { t: 'steps', title: 'ارسمْ مسجدًا خطوةً خطوة', hero: 'يوسف', say: 'انظرْ إلى الخطوات الستّ، ثمّ ارسمْ مسجدًا في المربّعين.',
            pic: 'A step-by-step drawing guide of a simple mosque in SIX panels arranged 3 columns × 2 rows, separated by thin lines; panel 1 (top-RIGHT) shows only a square base, each next panel (moving LEFT along the top row, then the bottom row from right to left) adds a few lines: the dome, the door, the minaret, the windows, and panel 6 (bottom-LEFT) is the finished mosque with a crescent on the dome. Same size and position in every panel.' },
          { t: 'scene', title: 'أكمِلِ المشهد: المئذنة', hero: 'أنس', say: 'مسجدُ حيِّنا بلا مئذنة! ارسمْ له مئذنةً عالية.', ask: 'ارسمِ المئذنةَ في المكانِ الفارغ، ثمّ لوّنِ المسجد.',
            pic: 'The courtyard of a neighbourhood mosque with a dome, arches, a fountain and palm trees; on the LEFT side there is an empty space with only a square base where a minaret should stand, and the whole sky above it is empty white (the child will draw the minaret).' }
        ] }
    ],
    spot: { n: 5, title: 'في مسجدِ الحيّ', pic: 'The inside of the neighbourhood mosque, no people: the mihrab on the left wall, a wooden minbar, hanging lamps, a shelf with closed Qur\'ans (no writing), shoe racks, a patterned carpet, two windows.',
      diffs: ['one hanging lamp missing', 'the minbar has one step fewer', 'a window is round instead of arched', 'one Qur\'an fewer on the shelf', 'an extra pair of shoes on the rack'] },
    backKeys: ['w4', 's5', 'm1', 'maghrib'],
    blurb: 'كتابُ تلوينٍ يعلّمُ الطفلَ الوضوءَ والصلاةَ خطوةً خطوة: يلوّنُ خطواتِ الوضوءِ مع أنس، وحركاتِ الصلاةِ مع يوسفَ في المسجد، وصلاةَ مريمَ في البيت، ويلوّنُ السماءَ في أوقاتِ الصلواتِ الخمس، ثمّ يصمّمُ سجّادتَه ويرسمُ مسجدَه.',
    bullets: ['٣٤ صفحةَ نشاط في ٥ أقسام', 'خطواتُ الوضوءِ وحركاتُ الصلاةِ بالترتيب', 'أوقاتُ الصلاةِ وجدولُ الأسبوع', 'أكمل النصف، وصِل النقاط، وخطوة خطوة', 'شهادتا «الرسّام الصغير» و«الرسّامة الصغيرة»']
  };
})();
