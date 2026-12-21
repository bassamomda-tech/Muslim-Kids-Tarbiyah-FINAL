/* معسكر القادة — «هل تعلم؟» إضافية: معلومات عامة، ومعلومات دينية موثّقة، ومعلومات عن أركان الموقع.
   تُدمج مع ١٠٠ معلومة «هل تعلم؟» الموجودة في الموقع. */
(function () {
  var C = window.CAMP = window.CAMP || {};
  function f(cat, ic, ar, en) { return { cat: cat, ic: ic, ar: ar, en: en }; }
  C.DYK_EXTRA = [
    /* 🌐 معلومات عامة */
    f('aam', '🐙', 'للأخطبوط ثلاثة قلوب، ودمه لونه أزرق!', 'An octopus has three hearts, and its blood is blue!'),
    f('aam', '🦒', 'رقبة الزرافة الطويلة فيها سبع فقرات فقط — مثل رقبة الإنسان تمامًا.', 'A giraffe\'s long neck has only seven bones — exactly like a human neck.'),
    f('aam', '🌍', 'تدور الأرض حول الشمس في ٣٦٥ يومًا وربع، ولذلك نزيد يومًا كل أربع سنوات (السنة الكبيسة).', 'The Earth goes round the Sun in 365¼ days, so every four years we add a day (a leap year).'),
    f('aam', '☀️', 'ضوء الشمس يصل إلى الأرض في نحو ٨ دقائق.', 'Sunlight takes about 8 minutes to reach the Earth.'),
    f('aam', '🌙', 'يبعد القمر عن الأرض نحو ٣٨٤ ألف كيلومتر.', 'The Moon is about 384,000 kilometres from the Earth.'),
    f('aam', '💧', 'الماء يغطي نحو ٧١٪ من سطح الأرض.', 'Water covers about 71% of the Earth\'s surface.'),
    f('aam', '🧠', 'في دماغ الإنسان نحو ٨٦ مليار خلية عصبية!', 'The human brain has about 86 billion nerve cells!'),
    f('aam', '🏔️', 'أعلى جبل في العالم هو إيفرست، وارتفاعه نحو ٨٨٤٩ مترًا.', 'The highest mountain in the world is Everest, about 8,849 metres tall.'),
    f('aam', '🇬🇧', 'المملكة المتحدة أربع دول: إنجلترا واسكتلندا وويلز وأيرلندا الشمالية.', 'The United Kingdom is four countries: England, Scotland, Wales and Northern Ireland.'),
    f('aam', '🌊', 'أطول نهر في بريطانيا هو نهر سيفيرن (Severn).', 'The longest river in Britain is the River Severn.'),
    f('aam', '🦈', 'أسنان القرش تسقط وتنبت من جديد طوال حياته.', 'A shark\'s teeth fall out and grow back again all its life.'),
    f('aam', '🐝', 'ترفرف النحلة بجناحيها أكثر من ٢٠٠ مرة في الثانية — ولذلك نسمع طنينها.', 'A bee flaps its wings over 200 times a second — that is the buzz we hear.'),
    f('aam', '🐧', 'البطريق طائر لا يطير، لكنه سبّاح ماهر جدًا.', 'A penguin is a bird that cannot fly, but it is a brilliant swimmer.'),
    f('aam', '🔢', 'كلمة «Algorithm» في الحاسوب جاءت من اسم العالم المسلم الخوارزمي.', 'The computer word «algorithm» comes from the name of the Muslim scholar al-Khwarizmi.'),
    f('aam', '🔭', 'كثير من أسماء النجوم في الإنجليزية أصلها عربي، مثل «Aldebaran» من «الدَّبَران».', 'Many English star names come from Arabic, like «Aldebaran» from «al-Dabaran».'),
    f('aam', '🐘', 'الفيل هو الحيوان الثديي الوحيد تقريبًا الذي لا يستطيع القفز.', 'The elephant is almost the only mammal that cannot jump.'),
    /* 🕌 معلومات دينية */
    f('din', '🕋', 'الكعبة أول بيت وُضع للناس لعبادة الله: ﴿إنّ أول بيت وُضع للناس للذي ببكة مباركًا﴾ (آل عمران ٩٦).', 'The Kaaba is the first house built for people to worship Allah (Al Imran 96).'),
    f('din', '📖', 'أول ما نزل من القرآن: ﴿اقرأ باسم ربك الذي خلق﴾ [العلق: ١].', 'The first words of the Quran revealed were: «Read in the name of your Lord who created».'),
    f('din', '📚', 'في القرآن ١١٤ سورة: أطولها البقرة، وأقصرها الكوثر.', 'The Quran has 114 surahs: the longest is al-Baqarah and the shortest is al-Kawthar.'),
    f('din', '🕌', 'أول مسجد بُني في الإسلام هو مسجد قُباء قرب المدينة.', 'The first mosque built in Islam is Masjid Quba near Madinah.'),
    f('din', '🐫', 'التقويم الهجري يبدأ من هجرة النبي ﷺ من مكة إلى المدينة، وبدأ العمل به في عهد عمر رضي الله عنه.', 'The Hijri calendar starts from the Prophet\'s ﷺ migration from Makkah to Madinah; it began in the time of Umar رضي الله عنه.'),
    f('din', '🕊️', 'بلال بن رباح رضي الله عنه كان أول مؤذّن في الإسلام.', 'Bilal ibn Rabah رضي الله عنه was the first muezzin in Islam.'),
    f('din', '🌹', 'السيدة خديجة رضي الله عنها أول من آمن بالنبي ﷺ.', 'Khadijah رضي الله عنها was the first to believe in the Prophet ﷺ.'),
    f('din', '👦', 'علي بن أبي طالب رضي الله عنه أول من أسلم من الصبيان، وكان صغيرًا مثلكم!', 'Ali ibn Abi Talib رضي الله عنه was the first boy to accept Islam — he was young like you!'),
    f('din', '🏃', 'كان النبي ﷺ يسابق السيدة عائشة رضي الله عنها في الجري — الرياضة من السنة!', 'The Prophet ﷺ used to race Aishah رضي الله عنها — sport is part of the Sunnah!'),
    f('din', '😊', '«تبسّمك في وجه أخيك لك صدقة» — رواه الترمذي (١٩٥٦).', '«Your smile in your brother\'s face is charity» — at-Tirmidhi.'),
    f('din', '🗣️', '«الكلمة الطيبة صدقة» — متفق عليه (البخاري ٢٩٨٩، ومسلم ١٠٠٩).', '«A good word is charity» — al-Bukhari and Muslim.'),
    f('din', '🌴', '«من قال سبحان الله العظيم وبحمده غُرست له نخلة في الجنة» — رواه الترمذي (٣٤٦٤).', '«Whoever says SubhanAllah al-Azim wa bihamdih, a palm tree is planted for him in Paradise» — at-Tirmidhi.'),
    f('din', '💧', '«الطُّهور شطر الإيمان» — رواه مسلم (٢٢٣). الوضوء نصف الطريق!', '«Purity is half of faith» — Muslim. Wudu is half the way!'),
    f('din', '🐜', 'فهم نبي الله سليمان عليه السلام كلام النملة فتبسّم ضاحكًا (سورة النمل).', 'Prophet Sulayman عليه السلام understood the ant and smiled (Surat an-Naml).'),
    f('din', '🐋', 'دعا يونس عليه السلام في بطن الحوت: «لا إله إلا أنت سبحانك إني كنت من الظالمين» فنجّاه الله.', 'Yunus عليه السلام prayed inside the whale: «There is no god but You, glory be to You…» and Allah saved him.'),
    f('din', '🌟', 'ليلة القدر خير من ألف شهر: ﴿ليلة القدر خير من ألف شهر﴾ [القدر: ٣].', 'Laylat al-Qadr is better than a thousand months.'),
    /* ⛺ من موقعنا */
    f('site', '🍎', 'في المعسكر صفحة «مدرستي» فيها دروس إنجليزي وحساب وعلوم وقرآن على قدّ مرحلتك.', 'The camp has «My School» with English, maths, science and Quran lessons for your level.'),
    f('site', '🧪', 'في موقعنا «مختبر الاكتشاف» — تجارب علمية تعملها في البيت مع بابا وماما.', 'Our site has the «Discovery Lab» — science experiments to do at home with Mum and Dad.'),
    f('site', '🧠', '«نادي الأذكياء» في موقعنا فيه ألغاز وتحديات تقوّي عقلك.', 'The «Brain Club» on our site has puzzles and challenges for your mind.'),
    f('site', '🎨', 'في «مرسمي» تقدر ترسم وتلوّن وتحفظ رسمتك.', 'In «My Art Studio» you can draw, colour and save your picture.'),
    f('site', '📚', '«نادي القراءة» و«مكتبة القصص» فيهما قصص قصيرة جميلة لكل يوم.', 'The «Reading Club» and «Story Library» have short lovely stories for every day.'),
    f('site', '🏆', '«مسابقة الأسبوع» في موقعنا تجمع فيها نقاطًا كل أسبوع.', 'In the «Weekly Contest» on our site you collect points every week.'),
    f('site', '📖', 'ركن «حفظ القرآن» في موقعنا يساعدك على الحفظ والمراجعة والتسميع.', 'The «Quran memorisation» corner helps you memorise, revise and recite.'),
    f('site', '🛠️', '«صانع المهارات» يعلّمك مهارات الحياة خطوة بخطوة.', 'The «Skills Maker» teaches you life skills step by step.'),
    f('site', '❓', 'في «مصنع الأسئلة» تصنع أسئلتك بنفسك وتسأل إخوتك!', 'In the «Question Factory» you make your own questions and quiz your brothers!'),
    f('site', '💰', 'كل نجمة تأخذها من مهامك تُحفظ في «الخزينة» لتبدّلها بمكافأة تحبها.', 'Every star from your tasks is saved in the «Treasury» to swap for a reward you love.')
  ];
})();
