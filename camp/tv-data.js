/* معسكر القادة — محتوى فقرات التلفاز: تحدي اليوم، ومناسبات العدّ التنازلي، ودليل اليوم */
(function () {
  'use strict';
  var C = window.CAMP = window.CAMP || {};
  var TV = C.TVDATA = {};

  /* تحدي اليوم: t نوعه، n النص، a الحل (للألغاز يكشفه الوالد من الهاتف)، s نجوم مقترحة */
  TV.TYPES = { move: ['🏃', ['تحدي الحركة', 'Movement challenge']], akhlaq: ['💚', ['تحدي الأخلاق', 'Character challenge']], brain: ['🧠', ['لغز اليوم', 'Riddle of the day']], quran: ['📖', ['تحدي القرآن', 'Quran challenge']], family: ['🏠', ['تحدي الأسرة', 'Family challenge']], science: ['🔬', ['تجربة اليوم', 'Experiment of the day']] };
  TV.CHALLENGES = [
    { t: 'move', n: ['١٠ قفزات نجمة، ثم ١٠ قرفصاء — من يكملها دون توقف؟', '10 star jumps then 10 squats — who can do them without stopping?'] },
    { t: 'akhlaq', n: ['قل لكل فرد في البيت كلمة شكر واحدة قبل النوم.', 'Say one thank-you to every person at home before bed.'] },
    { t: 'brain', n: ['شيء له أسنان ولا يعضّ، فما هو؟', 'What has teeth but never bites?'], a: ['المشط', 'A comb'] },
    { t: 'quran', n: ['اقرأ آية الكرسي غيبًا أمام الأسرة بعد العشاء.', 'Recite Ayat al-Kursi from memory to the family after Isha.'] },
    { t: 'family', n: ['جهّزوا السفرة معًا في ٥ دقائق فقط!', 'Set the table together in just 5 minutes!'] },
    { t: 'science', n: ['ضع ورقة في كأس فارغ واقلبه في الماء: هل تبتل الورقة؟ لماذا؟', 'Push an upside-down cup with a tissue inside into water: does the tissue get wet? Why?'], a: ['لا تبتل، لأن الهواء المحبوس يشغل المكان ويمنع الماء.', 'No — the trapped air takes up the space and keeps the water out.'] },
    { t: 'move', n: ['المشي كالدب ١٠ خطوات، ثم كالسلطعون ١٠ خطوات.', 'Bear-walk 10 steps, then crab-walk 10 steps.'] },
    { t: 'akhlaq', n: ['ساعد أمك في عمل دون أن تطلبه — ثم لا تخبر أحدًا!', 'Help your mum with a job without being asked — and tell no one!'] },
    { t: 'brain', n: ['كلما أخذت منه كبر، فما هو؟', 'The more you take away from it, the bigger it gets. What is it?'], a: ['الحفرة', 'A hole'] },
    { t: 'quran', n: ['اذكر ٥ أنبياء ورد ذكرهم في القرآن في دقيقة واحدة.', 'Name 5 prophets mentioned in the Quran in one minute.'] },
    { t: 'family', n: ['اتصلوا بالجدة أو الجد وقولوا لهم شيئًا جميلًا تعلمتموه اليوم.', 'Call a grandparent and tell them something nice you learned today.'] },
    { t: 'brain', n: ['ما الشيء الذي يكتب ولا يقرأ؟', 'What writes but cannot read?'], a: ['القلم', 'A pen'] },
    { t: 'move', n: ['قف على قدم واحدة وأنت تعدّ إلى ٣٠ — ثم على الأخرى.', 'Stand on one foot while counting to 30 — then the other.'] },
    { t: 'akhlaq', n: ['يوم بلا شكوى: كلما أردت أن تشتكي قل «الحمد لله».', 'A day with no complaining: whenever you want to moan, say «Alhamdulillah».'] },
    { t: 'science', n: ['ضع بيضة في ماء عادي ثم في ماء فيه ملح كثير: ماذا يحدث؟', 'Put an egg in plain water, then in very salty water: what happens?'], a: ['تطفو في الماء المالح لأنه أكثف.', 'It floats in salty water because salty water is denser.'] },
    { t: 'quran', n: ['ابحث في المصحف عن سورة باسم حيوان. كم سورة تجد؟', 'Find surahs in the Quran named after animals. How many can you find?'], a: ['البقرة، الأنعام، النحل، النمل، العنكبوت، الفيل', 'Al-Baqarah, Al-An‘am, An-Nahl, An-Naml, Al-‘Ankabut, Al-Fil'] },
    { t: 'brain', n: ['له رقبة وليس له رأس، فما هو؟', 'It has a neck but no head. What is it?'], a: ['الزجاجة', 'A bottle'] },
    { t: 'family', n: ['كل واحد يرسم الآخر في دقيقتين — ثم معرض في الصالة!', 'Everyone draws someone else in two minutes — then hold an exhibition!'] },
    { t: 'move', n: ['سباق ترتيب الغرفة: من يرتّب غرفته أولًا وأحسن؟', 'Room-tidy race: who tidies their room first and best?'] },
    { t: 'akhlaq', n: ['ابتسم في وجه ٥ أشخاص اليوم — «تبسّمك في وجه أخيك صدقة».', 'Smile at 5 people today — «Your smile to your brother is charity».'] },
    { t: 'brain', n: ['ما الذي يمشي بلا أرجل ويبكي بلا عيون؟', 'What moves without legs and cries without eyes?'], a: ['السحاب', 'A cloud'] },
    { t: 'science', n: ['ازرع حبة فاصولياء في قطن مبلل وارسمها كل يوم.', 'Grow a bean in wet cotton wool and draw it every day.'] },
    { t: 'quran', n: ['تحدي الأذكار: من يقول أذكار المساء كاملة اليوم؟', 'Adhkar challenge: who will say all the evening adhkar today?'] },
    { t: 'family', n: ['اختاروا معًا جهة صدقة هذا الأسبوع، وضع كل واحد شيئًا في الصندوق.', 'Choose this week’s charity together and everyone puts something in the box.'] },
    { t: 'brain', n: ['أخوان وأبوان ذهبوا للصيد فاصطادوا ٣ سمكات، لكل واحد سمكة. كيف؟', 'Two fathers and two sons caught 3 fish, one each. How?'], a: ['هم ثلاثة: جدّ وأب وابن.', 'There were three of them: a grandfather, a father and a son.'] },
    { t: 'move', n: ['تمرين البطل: ١٠ ضغط + ٢٠ ثانية بلانك.', 'Hero workout: 10 push-ups + a 20-second plank.'] },
    { t: 'akhlaq', n: ['اعتذر لمن أخطأت في حقه هذا الأسبوع — القوي يعتذر.', 'Say sorry to anyone you wronged this week — the strong one apologises.'] },
    { t: 'science', n: ['عدّ نبضات قلبك ٣٠ ثانية، ثم اقفز دقيقة وعدّها مرة أخرى. ماذا تلاحظ؟', 'Count your pulse for 30 seconds, jump for a minute, then count again. What do you notice?'], a: ['يزيد النبض لأن العضلات تحتاج دمًا وأكسجينًا أكثر.', 'Your pulse rises because your muscles need more blood and oxygen.'] }
  ];

  /* دليل اليوم: كتل الوقت بعد المدرسة، مربوطة بالصلوات (p) أو بساعة ثابتة (h) */
  TV.DAY = [
    { at: { p: 'fajr' }, ic: '🌅', n: ['صلاة الفجر وأذكار الصباح', 'Fajr prayer and morning adhkar'] },
    { at: { h: '07:00' }, ic: '☀️', n: ['استيقاظ، وضوء، فطور', 'Wake up, wudu, breakfast'] },
    { at: { h: '08:00' }, ic: '🎒', n: ['المدرسة', 'School'], school: true },
    { at: { h: '15:15' }, ic: '🍎', n: ['وصول، وجبة خفيفة، راحة', 'Home, snack, rest'] },
    { at: { h: '15:45' }, ic: '🦉', n: ['دروس «مدرستي» (١٥ دقيقة)', 'My School lessons (15 min)'] },
    { at: { p: 'dhuhr' }, ic: '🕌', n: ['صلاة الظهر', 'Dhuhr prayer'], home: true },
    { at: { p: 'asr' }, ic: '🕌', n: ['صلاة العصر', 'Asr prayer'] },
    { at: { h: '16:30' }, ic: '⚽', n: ['لعب وحركة', 'Play and movement'] },
    { at: { p: 'maghrib' }, ic: '🕌', n: ['صلاة المغرب ثم ورد القرآن', 'Maghrib, then Quran'] },
    { at: { h: '17:45' }, ic: '🍽️', n: ['العشاء مع الأسرة', 'Family dinner'] },
    { at: { p: 'isha' }, ic: '🕌', n: ['صلاة العشاء', 'Isha prayer'] },
    { at: { h: '19:00' }, ic: '📖', n: ['قصة الليلة وأذكار النوم', "Tonight's story and bedtime adhkar"] },
    { at: { h: '19:30' }, ic: '🌙', n: ['نوم الصغار — والكبير قراءة ثم نوم ٨:٣٠', 'Little ones to bed — the eldest reads, sleeps at 8:30'] }
  ];
})();
