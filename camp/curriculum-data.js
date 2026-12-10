/* معسكر القادة — المنهج السنوي لكل مرحلة: المنهج الإنجليزي (National Curriculum / EYFS) مقسّمًا على أنصاف الفصول الستة،
   وبجانب كل هدف ما يخدمه من صفحات الموقع، ونشاط للبيت، مع أهداف القرآن والدين والعربية.
   o: أهداف المنهج (بالإنجليزية كما تكتبها المدرسة، أو بالعربية لمواد الدين)، site: صفحات الموقع، home: نشاط البيت. */
(function () {
  'use strict';
  var C = window.CAMP = window.CAMP || {};
  var CU = C.CURR = {};
  var R = '../', CO = '../corners/', LAB = CO + 'lab/', ACT = CO + 'activities/activities/', FM = CO + 'faith-minaret/', TR = CO + 'treasures/', LD = CO + 'little-district/pages/', HF = CO + 'heroes-fortress/', SK = CO + 'skills/', QU = CO + 'quds-ummah/', BR = CO + 'brain/';

  CU.TERMS = [
    { n: ['الخريف الأول', 'Autumn 1'], m: ['سبتمبر – أكتوبر', 'Sep – Oct'] },
    { n: ['الخريف الثاني', 'Autumn 2'], m: ['نوفمبر – ديسمبر', 'Nov – Dec'] },
    { n: ['الربيع الأول', 'Spring 1'], m: ['يناير – فبراير', 'Jan – Feb'] },
    { n: ['الربيع الثاني', 'Spring 2'], m: ['فبراير – مارس', 'Feb – Mar'] },
    { n: ['الصيف الأول', 'Summer 1'], m: ['أبريل – مايو', 'Apr – May'] },
    { n: ['الصيف الثاني', 'Summer 2'], m: ['يونيو – يوليو', 'Jun – Jul'] }
  ];
  /* نصف الفصل الحالي من التاريخ (تقريبي لتقويم المدارس الإنجليزية) */
  CU.termNow = function (d) {
    d = d || new Date(); var m = d.getMonth() + 1, day = d.getDate();
    if (m >= 9 && m <= 10) return 0; if (m >= 11) return 1; if (m === 1 || (m === 2 && day < 18)) return 2;
    if (m <= 3 || (m === 4 && day < 12)) return 3; if (m <= 5) return 4; return 5;
  };

  CU.SUBJ = {
    maths: ['🔢', ['الرياضيات', 'Maths']], english: ['📝', ['الإنجليزي', 'English']], science: ['🔬', ['العلوم', 'Science']], hum: ['🌍', ['التاريخ والجغرافيا', 'History & Geography']],
    islam: ['🕌', ['الدين', 'Islamic studies']], quran: ['📖', ['القرآن', 'Quran']], arabic: ['🌙', ['العربية', 'Arabic']],
    literacy: ['🔤', ['القراءة والكتابة', 'Literacy']], world: ['🌱', ['فهم العالم', 'Understanding the World']], grow: ['🤝', ['النمو الشخصي والتواصل والحركة', 'PSED, Communication & Physical']],
    ead: ['🎨', ['الفنون والتعبير', 'Expressive Arts & Design']], deen: ['🕌', ['ديني وقرآني وحروفي', 'Deen, Quran & Arabic']]
  };

  CU.LEVELS = {};

  /* ════════ Year 4 ════════ */
  CU.LEVELS.y4 = {
    goals: [['إتقان جداول الضرب حتى ١٢×١٢ قبل اختبار MTC في يونيو', 'Know all times tables to 12×12 before the June MTC'], ['كتابة فقرات منظّمة بعلامات ترقيم صحيحة وإملاء الكلمات المئة', 'Write organised paragraphs with correct punctuation and the 100 statutory spellings'], ['فهم المادة والصوت والكهرباء والهضم والكائنات الحية', 'Understand matter, sound, electricity, digestion and living things'], ['حفظ ٤ سور جديدة من جزء عمّ وأحاديث من الأربعين، والمحافظة على الصلوات الخمس', 'Learn 4 new surahs from Juz ʿAmma and hadiths from the Forty, and keep the five prayers'], ['قراءة نص عربي قصير مشكول وفهمه', 'Read and understand a short voweled Arabic text']],
    checks: [['اختبار جداول الضرب (MTC) في يونيو: ٢٥ سؤالًا × ٦ ثوانٍ — يتدرّب عليه يوميًا في «مدرستي».', 'Multiplication Tables Check (MTC) in June: 25 questions × 6 seconds — practised daily in My School.'], ['تقييمات المدرسة نهاية كل فصل، وتقرير المعلّم الأسبوعي في لوحة الوالدين.', 'School assessments each term, plus the weekly teacher report in the parent panel.'], ['تسميع القرآن للشيخ يومي الأحد والثلاثاء.', 'Recite the Quran to the shaykh on Sundays and Tuesdays.']],
    terms: [
      [
        { s: 'maths', o: ['Place value: numbers to 10,000, 1,000 more/less', 'Round to the nearest 10, 100 and 1,000', 'Negative numbers and Roman numerals to 100'], site: [['شيفرة الأرقام', ACT + 'number-cipher.html'], ['نادي الأذكياء', BR + 'index.html']], home: 'لعبة «من يقترب من ٥٠٠٠؟» بأربع بطاقات أرقام.' },
        { s: 'english', o: ['Writing: adventure narrative', 'Grammar: nouns, pronouns, fronted adverbials', 'Spelling: prefixes un-, dis-, mis-, in-, il-, im-, ir-', 'Reading: retrieval (find facts in the text)'], site: [['مكتبة الأبطال القرّاء', CO + 'stories/big.html'], ['الكلمة وعكسها', ACT + 'opposite-words.html']], home: 'يكتب مغامرة صفحة واحدة بطلها صحابي، ويقرؤها في مجلس الأسرة.' },
        { s: 'science', o: ['States of matter: solids, liquids and gases', 'Melting, freezing, evaporation and condensation', 'The water cycle'], site: [['حالات المادة', LAB + 'states.html'], ['دورة الماء', LAB + 'water-cycle.html']], home: 'سباق ذوبان مكعبات الثلج في أماكن مختلفة وتسجيل الوقت.' },
        { s: 'hum', o: ['History: the Roman invasion of Britain (AD 43)', 'Boudicca and the Iceni revolt', 'Chronology: BC and AD on a timeline'], site: [['جولات افتراضية في التاريخ', TR + 'tours.html'], ['مستكشف التاريخ', SK + 'historian.html']], home: 'خط زمني على الحائط: الرومان، ميلاد النبي ﷺ، الهجرة، اليوم.' },
        { s: 'islam', o: ['التوحيد: معنى لا إله إلا الله وأقسامه', 'أسماء الله الحسنى: الخالق، الرزاق، الرحمن، الرحيم', 'الصلاة: شروطها وأركانها وواجباتها'], site: [['رحلة التوحيد', FM + 'tawheed.html'], ['بطاقات أسماء الله الحسنى', TR + 'names-cards.html'], ['رحلة أحب الصلاة', R + 'رحلة أحب الصلاة.html']], home: 'كل يوم اسم من أسماء الله: معناه وأثره في سلوكنا.' },
        { s: 'quran', o: ['مراجعة قصار السور من الناس إلى الضحى وتثبيتها', 'حديث الأربعين ١ و٢: «إنما الأعمال بالنيات»، وحديث جبريل', 'عدّل الأهداف حسب خطة الشيخ'], site: [['ركن الحفظ', CO + 'quran-hifz/index.html'], ['بطاقات الأربعين', TR + 'hadith-cards.html']], home: 'تسميع سورة واحدة بعد المغرب للأب.' },
        { s: 'arabic', o: ['مراجعة الحروف بالحركات والتنوين والشدّة', 'مفردات: الأسرة والبيت', 'الاسم والفعل والحرف'], site: [['رحلة لغتي العربية', HF + 'lugha.html'], ['لعبة الحركات', ACT + 'tashkeel-game.html']], home: 'يسمّي ١٠ أشياء في البيت بالعربية ويلصق عليها بطاقات.' }
      ],
      [
        { s: 'maths', o: ['Add and subtract 4-digit numbers (column method)', 'Estimate and check answers', 'Area by counting squares', 'Times tables 3, 6, 9 and 7'], site: [['جدول الضرب بالمصفوفات', LAB + 'times.html'], ['المتاهة', BR + 'maze.html']], home: 'حساب فاتورة البقالة وتقدير المجموع قبل الدفع.' },
        { s: 'english', o: ['Writing: non-chronological report (the Romans)', 'Grammar: commas after fronted adverbials, paragraphs', 'Spelling: suffixes -ation and -ly', 'Reading: vocabulary and inference'], site: [['الخطابة والإلقاء', HF + 'academy-khataba.html'], ['شبكة البحث عن الكلمات', ACT + 'word-search.html']], home: 'يكتب تقريرًا عن الرومان أو عن مسجد الحي بعناوين فرعية.' },
        { s: 'science', o: ['Sound: how sounds are made by vibrations', 'How sound travels to the ear', 'Pitch and volume'], site: [['العالِم الصغير', SK + 'scientist.html'], ['أذن الحافظ', ACT + 'hafiz-ear.html']], home: 'هاتف الأكواب والخيط، وآلات موسيقية من علب بأحجام مختلفة.' },
        { s: 'hum', o: ['The Roman legacy: roads, baths, Latin, Hadrian’s Wall', 'Compare with the Islamic Golden Age: Baghdad’s House of Wisdom', 'Scholars: al-Khwarizmi, Ibn al-Haytham, Fatima al-Fihri'], site: [['عقول منيرة', HF + 'academy-minds.html'], ['منارة العالم', HF + 'manara.html']], home: 'بطاقة «عالِم مسلم غيّر العالم» يقدّمها في مجلس الجمعة.' },
        { s: 'islam', o: ['الإيمان بالملائكة وأعمالهم', 'الإيمان بالكتب', 'السيرة: من المولد إلى البعثة'], site: [['رحلة جنود النور', FM + 'malaika.html'], ['رحلة البلاغ', FM + 'kutub.html'], ['مواقف النبي ﷺ', TR + 'prophet-moments.html']], home: 'قصة سيرة قبل النوم من «مواقف النبي ﷺ».' },
        { s: 'quran', o: ['حفظ: الشمس، الليل', 'حديث الأربعين ٣ و٤: أركان الإسلام، وخلق الإنسان', 'أذكار الصباح والمساء كاملة'], site: [['بستان السور', ACT + 'surah-garden.html'], ['معاني الأذكار', TR + 'adhkar.html']], home: 'يقود أذكار المساء لإخوته مرة في الأسبوع.' },
        { s: 'arabic', o: ['مفردات: المدرسة والأدوات', 'المذكر والمؤنث', 'قراءة جملة اسمية قصيرة'], site: [['رحلة لغتي العربية', HF + 'lugha.html'], ['ترتيب الحروف المبعثرة', ACT + 'anagram.html']], home: 'يكتب ٥ جمل عن مدرسته بالعربية.' }
      ],
      [
        { s: 'maths', o: ['Multiply 2- and 3-digit numbers by 1-digit', 'Divide with remainders, factor pairs', 'Length and perimeter (km, m, cm, mm)', 'Times tables 11 and 12'], site: [['جدول الضرب بالمصفوفات', LAB + 'times.html'], ['المهندس الصغير', SK + 'engineer.html']], home: 'قياس محيط غرف البيت بالمتر وتحويله إلى سنتيمتر.' },
        { s: 'english', o: ['Writing: persuasive letter', 'Grammar: possessive apostrophes with plural nouns (the girls’ coats)', 'Spelling: -sure, -ture, -sion', 'Reading: explain the author’s choices'], site: [['قصص السنة', TR + 'hadith-stories.html'], ['كلمات متقاطعة مصورة', ACT + 'picture-crossword.html']], home: 'رسالة إقناع لأبيه: «لماذا نزور المكتبة كل أسبوع؟»' },
        { s: 'science', o: ['Electricity: appliances, simple series circuits', 'Switches; why a bulb lights or not', 'Conductors and insulators'], site: [['المهندس الصغير', SK + 'engineer.html'], ['مختبر الاختراعات', ACT + 'invention-lab.html']], home: 'دائرة كهربائية مع الأب، وفرز الأشياء: موصل أم عازل؟' },
        { s: 'hum', o: ['Geography: the UK — countries, capitals, counties and cities', 'Rivers and mountains of the UK', 'Map skills: 8 compass points, 4-figure grid references'], site: [['المعالم الإسلامية والخرائط', TR + 'landmarks.html'], ['الأطلس الإسلامي', QU + 'atlas.html']], home: 'خريطة الحي بالرموز والاتجاهات الثمانية.' },
        { s: 'islam', o: ['الصيام: فضله وأحكامه ومن يُعذر', 'الاستعداد لرمضان: خطة الطفل الصائم', 'الإيمان بالرسل: أولو العزم'], site: [['واحة العبادة', LD + 'ibada.html'], ['يوم الصيام', ACT + 'fasting-day.html'], ['قصص الأنبياء', HF + 'stories.html']], home: 'يصوم نصف يوم في عطلة نهاية الأسبوع تمهيدًا لرمضان.' },
        { s: 'quran', o: ['حفظ: الفجر، الغاشية', 'حديث الأربعين ٥ و٦: «من أحدث في أمرنا»، و«الحلال بيّن»', 'تجويد: أحكام النون الساكنة'], site: [['المقرأة الذكية', ACT + 'smart-reciter.html'], ['الأربعون النووية', LD + 'hadith.html']], home: 'مسابقة أسبوعية في تسميع الحديث مع الأم.' },
        { s: 'arabic', o: ['مفردات: الطعام والشراب', 'المفرد والمثنى والجمع', 'قراءة قصة قصيرة مشكولة'], site: [['رحلة لغتي العربية', HF + 'lugha.html']], home: 'قائمة طعام عربية لعشاء الجمعة يكتبها بنفسه.' }
      ],
      [
        { s: 'maths', o: ['Fractions: equivalent fractions, add/subtract same denominator', 'Fractions of amounts', 'Decimals: tenths and hundredths, divide by 10 and 100'], site: [['الكسور', LAB + 'fractions.html']], home: 'تقسيم تمر الإفطار: ربع، نصف، ثلاثة أرباع.' },
        { s: 'english', o: ['Writing: poetry and a playscript', 'Grammar: inverted commas and punctuating speech', 'Spelling: -tion, -ssion, -cian', 'Reading: predict and summarise'], site: [['فرسان القصص', ACT + 'story-theater.html'], ['مسرح الدمى', ACT + 'puppet-theater.html']], home: 'مسرحية قصيرة عن الصحابة يكتب حوارها ويمثّلها الإخوة.' },
        { s: 'science', o: ['Animals including humans: the digestive system', 'Types of teeth and their jobs; caring for teeth', 'Food chains: producer, predator, prey'], site: [['رحلة لقمة الطعام', LAB + 'digestion.html'], ['القلب والدورة الدموية', LAB + 'heart.html'], ['الطبيب الصغير', SK + 'doctor.html']], home: 'السواك والأسنان: سنّة نبوية وعلم حديث — يشرحها لإخوته.' },
        { s: 'hum', o: ['History: Anglo-Saxons and Scots settle in Britain', 'Village life, kingdoms and beliefs', 'Comparing with Muslim Spain (al-Andalus) at the same time'], site: [['رحلة الأندلس', QU + 'andalus.html'], ['حصن الأبطال', HF + 'fortress.html']], home: 'مقارنة في جدول: لندن الأنجلوسكسونية وقرطبة في القرن العاشر.' },
        { s: 'islam', o: ['رمضان: الصيام والقيام والصدقة', 'زكاة الفطر وآداب العيد', 'السيرة: الهجرة إلى المدينة'], site: [['الأعياد في العبادات', TR + 'eids.html'], ['حصّالة الزكاة', ACT + 'zakat-jar.html'], ['رحلة الهجرة', ACT + 'hijrah-journey.html']], home: 'صندوق صدقة رمضان يديره بنفسه ويختار جهته.' },
        { s: 'quran', o: ['حفظ: الأعلى، الطارق', 'ختمة تلاوة رمضان مع الأسرة (صفحة يوميًا على الأقل)', 'حديث الأربعين ٧: «الدين النصيحة»'], site: [['أنا صاحبك القرآن', LD + 'quran-companions.html'], ['بستان القرآن', LD + 'quran.html']], home: 'لوحة ختمة رمضان على الثلاجة.' },
        { s: 'arabic', o: ['مفردات: الجسم والصحة', 'الفعل الماضي والمضارع', 'كتابة بطاقة تهنئة بالعيد'], site: [['رحلة لغتي العربية', HF + 'lugha.html']], home: 'بطاقات تهنئة بالعيد بالعربية للأقارب.' }
      ],
      [
        { s: 'maths', o: ['Decimals: compare, order and round', 'Money: pounds and pence, solve problems', 'Time: 12- and 24-hour clocks, convert units'], site: [['التاجر الصغير', SK + 'merchant.html'], ['رائد الأعمال الصغير', SK + 'money-series.html']], home: 'يخطّط ميزانية نزهة الأسرة بالجنيه والبنس.' },
        { s: 'english', o: ['Writing: instructions and explanation texts', 'Grammar: expanded noun phrases, determiners', 'Spelling: -ous and homophones', 'Reading: compare two texts'], site: [['الصانع الصغير', SK + 'maker.html'], ['ورشة الصانع الصغير', CO + 'workshop/workshop.html']], home: 'يكتب خطوات الوضوء كنص تعليمات بالإنجليزية ويرسمها.' },
        { s: 'science', o: ['Living things and their habitats', 'Grouping living things; classification keys', 'How environments change and the danger to living things'], site: [['مختبر المخلوقات', ACT + 'creature-lab.html'], ['المزارع الصغير', SK + 'farmer.html'], ['كيف يصنع النبات غذاءه؟', LAB + 'plant.html']], home: 'مفتاح تصنيف لحيوانات الحديقة: له عمود فقري أم لا؟' },
        { s: 'hum', o: ['Geography: rivers — source to mouth, uses of rivers', 'The water cycle in the landscape', 'Field work: a local river or park'], site: [['دورة المطر', ACT + 'rain-cycle.html'], ['توفير المياه', ACT + 'water-save.html']], home: 'نزهة إلى نهر قريب وتسمية أجزائه.' },
        { s: 'islam', o: ['الحج: أركانه وقصة إبراهيم وإسماعيل', 'الأضحية وأيام العشر وعيد الأضحى', 'الإيمان باليوم الآخر'], site: [['محاكي الحج', ACT + 'hajj-sim.html'], ['رحلة العبور', FM + 'akhira.html']], home: 'خريطة مناسك الحج يرسمها ويشرحها في العشر.' },
        { s: 'quran', o: ['حفظ: البروج، الانشقاق', 'حديث الأربعين ٨ و٩', 'أذكار الصلاة بعد السلام كاملة'], site: [['اختبارات بستان القرآن', LD + 'quran-tests.html'], ['يومي وليلتي مع الله', R + 'يومي وليلتي مع الله.html']], home: 'يختبر نفسه في اختبارات البستان كل جمعة.' },
        { s: 'arabic', o: ['مفردات: الطبيعة والحيوان', 'حروف الجر وأسماء الإشارة', 'قراءة نص وصفي والإجابة عن أسئلته'], site: [['رحلة لغتي العربية', HF + 'lugha.html']], home: 'وصف صورة بثلاث جمل عربية.' }
      ],
      [
        { s: 'maths', o: ['Geometry: angles, triangles, quadrilaterals, symmetry', 'Statistics: bar charts and time graphs', 'Position: coordinates and translation', 'MTC in June — final practice'], site: [['لغز الأشكال', BR + 'tangram.html'], ['تلوين الزخارف الإسلامية', ACT + 'pattern-color.html']], home: 'زخرفة إسلامية متماثلة على ورق مربعات.' },
        { s: 'english', o: ['Writing: narrative from another culture and a recount', 'Grammar: Standard English verb forms; revision', 'Spelling: review all statutory Year 3/4 words', 'Reading: book review'], site: [['مكتبة الأبطال القرّاء', CO + 'stories/big.html'], ['ساحة المسابقات', CO + 'competitions/competitions.html']], home: 'يوميات العطلة: صفحة في الأسبوع.' },
        { s: 'science', o: ['Working scientifically: plan a fair test', 'Record results in tables and charts', 'Year review project'], site: [['العالِم الصغير', SK + 'scientist.html'], ['الليل والنهار', LAB + 'day-night.html']], home: 'مشروع صيفي: أفضل تربة لنمو الفول — اختبار عادل.' },
        { s: 'hum', o: ['Europe: countries, capitals and physical features', 'Compare a region of the UK with a region in Europe', 'Al-Quds and the Muslim world on the map'], site: [['الأطلس الإسلامي', QU + 'atlas.html'], ['رحلة الأقصى', QU + 'aqsa.html']], home: 'جواز سفر ورقي: دولة كل أسبوع وعاصمتها ومعلم إسلامي فيها.' },
        { s: 'islam', o: ['الإيمان بالقدر خيره وشره', 'الأخلاق: الصدق والأمانة وبرّ الوالدين', 'القدس والمسجد الأقصى'], site: [['رحلة سر التقدير', FM + 'qadar.html'], ['أخلاق الطفل المسلم', SK + 'akhlaq-series.html'], ['ركن القدس والأمة', LD + 'quds.html']], home: 'تحدّي ٣٠ يومًا لبرّ الوالدين مع لوحة نجوم.' },
        { s: 'quran', o: ['حفظ: المطففين أو بحسب خطة الشيخ', 'مراجعة كل محفوظ السنة', 'حديث الأربعين ١٠ و١١'], site: [['ركن الحفظ', CO + 'quran-hifz/index.html'], ['ما لا يسع الطفل المسلم جهله', R + 'ما لا يسع الطفل المسلم جهله.html']], home: 'حفل ختام السنة: يسمّع محفوظه أمام الأسرة ويُكرَّم.' },
        { s: 'arabic', o: ['مراجعة مفردات السنة', 'كتابة فقرة قصيرة عن نفسه', 'محادثة: التعارف والسؤال عن الحال'], site: [['رحلة لغتي العربية', HF + 'lugha.html']], home: 'يتحدّث بالعربية فقط على العشاء يومًا في الأسبوع.' }
      ]
    ]
  };

  /* ════════ Reception ════════ */
  CU.LEVELS.rec = {
    goals: [['يقرأ كلمات وجملًا قصيرة بالصوتيات (المرحلة ٢–٤) ويكتب جملة بسيطة', 'Reads words and short sentences with phonics (Phases 2–4) and writes a simple sentence'], ['يعرف الأعداد حتى ٢٠ وأصدقاء العشرة', 'Knows numbers to 20 and number bonds to 10'], ['يحفظ الفاتحة وقصار السور، ويتوضأ ويصلي مع أبيه', 'Knows al-Fatihah and short surahs, makes wudu and prays beside his father'], ['يعرف الحروف العربية الـ٢٨ والحركات', 'Knows the 28 Arabic letters and the short vowels'], ['يشارك ويتحدث بجمل كاملة ويعبّر عن مشاعره', 'Shares, speaks in full sentences and names his feelings']],
    checks: [['تقييم البداية (Reception Baseline) في أول ٦ أسابيع — لا يحتاج تحضيرًا.', 'Reception Baseline in the first 6 weeks — no preparation needed.'], ['ملف الطفولة المبكرة (EYFS Profile) نهاية السنة: ١٧ هدفًا للتعلّم المبكر (ELGs).', 'EYFS Profile at the end of the year: 17 Early Learning Goals.'], ['اختبار الصوتيات (Phonics Screening Check) في يونيو من السنة الأولى القادمة — التأسيس يبدأ الآن.', 'Phonics Screening Check in June of Year 1 — the groundwork starts now.']],
    terms: [
      [
        { s: 'literacy', o: ['Phase 2 sounds: s a t p i n m d', 'Oral blending (c-a-t → cat)', 'Writing: mark making and his own name'], site: [['أصوات الحروف', ACT + 'letter-sounds.html']], home: 'صيد الأصوات: ٥ أشياء تبدأ بصوت الأسبوع.' },
        { s: 'maths', o: ['Getting to know you: counting in play', 'Match, sort and compare (size, mass, capacity)', 'Simple AB patterns'], site: [['تلوين الزخارف', ACT + 'pattern-color.html']], home: 'فرز الجوارب والأدوات حسب اللون والحجم.' },
        { s: 'world', o: ['All about me: my body and my family', 'My home and my mosque', 'Autumn changes'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'شجرة العائلة بالصور.' },
        { s: 'grow', o: ['PSED: new routines, making friends, sharing', 'C&L: listening and answering simple questions', 'Physical: dressing independently, holding a pencil'], site: [['أخلاق الطفل المسلم', SK + 'akhlaq-series.html']], home: 'يلبس حذاءه ومعطفه وحده كل صباح.' },
        { s: 'ead', o: ['Nursery rhymes and nasheeds with actions', 'Self-portraits, colour mixing'], site: [['أناشيد الطفل المسلم', SK + 'nasheed-series.html']], home: 'يرسم نفسه وأسرته.' },
        { s: 'islam', o: ['الله خلقني وخلق كل شيء', 'بسم الله قبل الأكل والحمد لله بعده', 'السلام عليكم ورده'], site: [['منارة العقيدة للصغار', CO + 'stories/minaret-journey.html'], ['دعاء لكل موقف', ACT + 'dua-moments.html']], home: 'يقول «بسم الله» بصوت عالٍ عند كل وجبة.' },
        { s: 'quran', o: ['الفاتحة (تلقينًا)'], site: [['بستان القرآن', LD + 'quran.html']], home: 'يسمع الفاتحة قبل النوم كل ليلة.' },
        { s: 'arabic', o: ['الحروف: أ ب ت ث ج ح خ'], site: [['أكتب حروفي', ACT + 'letter-trace.html']], home: 'حرف بالصلصال كل يوم.' }
      ],
      [
        { s: 'literacy', o: ['Phase 2: g o c k ck e u r h b f l ff ll ss', 'Read CVC words; tricky words: I, the, to, no, go', 'Writing: labels and initial sounds'], site: [['الحروف المختبئة', ACT + 'hidden-letters.html']], home: 'يقرأ ٣ كلمات قصيرة على بطاقات كل يوم.' },
        { s: 'maths', o: ['It’s me 1, 2, 3: subitise and count to 3', 'Circles and triangles', 'Numbers 1–5; shapes with 4 sides'], site: [['الفوارق الخمسة', ACT + 'spot-differences.html']], home: 'محقق الأشكال: دائرة ومثلث ومربع في البيت.' },
        { s: 'world', o: ['Celebrations: why we celebrate; light and dark', 'Winter and the seasons', 'People in our community'], site: [['حيّنا الصغير', LD + 'social.html']], home: 'زيارة المسجد ومقابلة الإمام.' },
        { s: 'grow', o: ['PSED: taking turns, naming feelings', 'C&L: retelling a familiar story', 'Physical: scissor skills, throwing and catching'], site: [['ركن القلب السليم', HF + 'heart.html']], home: 'لعبة الكرة في الحديقة ٢٠ دقيقة.' },
        { s: 'ead', o: ['Role play: shop and kitchen', 'Junk modelling'], site: [['بناء المسجد', ACT + 'build-mosque.html']], home: 'مسجد من علب الكرتون.' },
        { s: 'islam', o: ['الوضوء: خطواته بالترتيب', 'النظافة من الإيمان', 'قصة: نوح عليه السلام والسفينة'], site: [['ترتيب الوضوء', ACT + 'wudu-order.html'], ['مكتبة الصغار', CO + 'stories/little.html']], home: 'يتوضأ أمام أبيه مرة يوميًا.' },
        { s: 'quran', o: ['الإخلاص والكوثر'], site: [['بستان السور', ACT + 'surah-garden.html']], home: 'يقرأ ما حفظه في صلاته مع أبيه.' },
        { s: 'arabic', o: ['الحروف: د ذ ر ز س ش ص'], site: [['أكتب حروفي', ACT + 'letter-trace.html']], home: 'بطاقات حروف على باب غرفته.' }
      ],
      [
        { s: 'literacy', o: ['Phase 3: j v w x y z zz qu ch sh th ng', 'Tricky words: he, she, we, me, be, was, you', 'Writing: captions (a big ship)'], site: [['تتبع الكلمات', ACT + 'word-trace.html']], home: 'يكتب تعليقًا من كلمتين تحت رسمته.' },
        { s: 'maths', o: ['Alive in 5: zero, comparing numbers to 5', 'Composition of 4 and 5', 'Mass and capacity'], site: [['نعدّ ونلعب في «مدرستي»', '#/school']], home: 'وزن الفواكه بالميزان: أيها أثقل؟' },
        { s: 'world', o: ['People who help us: doctors, firefighters, police', 'Staying healthy and safe'], site: [['الطبيب الصغير', SK + 'doctor.html']], home: 'لعب أدوار: الطبيب والمريض.' },
        { s: 'grow', o: ['PSED: kind hands, saying sorry', 'C&L: asking “why” and “how” questions', 'Physical: balancing and hopping'], site: [['أخلاق الطفل المسلم', SK + 'akhlaq-series.html']], home: 'لوحة «اعتذرت وسامحت» بالملصقات.' },
        { s: 'ead', o: ['Music: rhythm with instruments', 'Printing and patterns'], site: [['أناشيد الطفل المسلم', SK + 'nasheed-series.html']], home: 'طبول من القدور والملاعق.' },
        { s: 'islam', o: ['الصلاة: حركاتها مع الأب', 'نستعد لرمضان: ما الصيام؟', 'قصة: يونس عليه السلام'], site: [['خطوات الصلاة', ACT + 'salah-steps.html'], ['يوم الصيام', ACT + 'fasting-day.html']], home: 'يصلي ركعتين بجانب أبيه.' },
        { s: 'quran', o: ['الفلق والناس'], site: [['بستان القرآن', LD + 'quran.html']], home: 'المعوّذتان قبل النوم مع الأم.' },
        { s: 'arabic', o: ['الحروف: ض ط ظ ع غ ف ق'], site: [['أصوات الحروف', ACT + 'letter-sounds.html']], home: 'لعبة «أين الحرف؟» في المصحف.' }
      ],
      [
        { s: 'literacy', o: ['Phase 3 vowel sounds: ai ee igh oa oo ar or ur ow oi ear air er', 'Read short sentences', 'Writing: short phrases with finger spaces'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'يقرأ جملة واحدة من كتابه للأم كل مساء.' },
        { s: 'maths', o: ['Growing 6, 7, 8: counting on, doubles', 'Length, height and time (before/after)', 'Building 9 and 10; bonds to 10'], site: [['أصدقاء العشرة في «مدرستي»', '#/school']], home: 'تمرات الإفطار: كم نحتاج لنكمل عشرة؟' },
        { s: 'world', o: ['Growing: seeds, plants and life cycles', 'Ramadan and Eid in our family'], site: [['المزارع الصغير', SK + 'farmer.html']], home: 'زراعة فول في قطن مبلل ومراقبته.' },
        { s: 'grow', o: ['PSED: helping at home, giving', 'C&L: talking about past events', 'Physical: using cutlery well'], site: [['حصّالة الزكاة', ACT + 'zakat-jar.html']], home: 'يوزّع تمر الإفطار على الجيران مع أبيه.' },
        { s: 'ead', o: ['Eid crafts: lanterns and cards', 'Performing a nasheed'], site: [['الأعياد في العبادات', TR + 'eids.html']], home: 'فانوس رمضان من الورق.' },
        { s: 'islam', o: ['رمضان: صيام ساعات، والسحور والإفطار', 'الصدقة والعيد', 'قصة: إبراهيم عليه السلام والأصنام'], site: [['يوم الصيام', ACT + 'fasting-day.html'], ['قصص الأنبياء', HF + 'stories.html']], home: 'يصوم حتى الظهر يومًا في الأسبوع.' },
        { s: 'quran', o: ['العصر والنصر'], site: [['بستان السور', ACT + 'surah-garden.html']], home: 'تسميع بعد الإفطار مع جائزة صغيرة.' },
        { s: 'arabic', o: ['الحروف: ك ل م ن ه و ي (اكتمال الحروف الـ٢٨)'], site: [['أكتب حروفي', ACT + 'letter-trace.html']], home: 'أنشودة الحروف كاملة.' }
      ],
      [
        { s: 'literacy', o: ['Phase 4: adjacent consonants (frog, stop, milk)', 'Tricky words: said, have, like, some, come, were', 'Writing: a simple sentence with a capital letter and full stop'], site: [['تتبع الكلمات', ACT + 'word-trace.html']], home: 'يكتب جملة عن يومه في دفتر صغير.' },
        { s: 'maths', o: ['To 20 and beyond', 'How many now? adding and taking away', 'Compose and decompose shapes'], site: [['لغز الأشكال', BR + 'tangram.html']], home: 'سلّم الأعداد على الدرج حتى ٢٠.' },
        { s: 'world', o: ['Animals and their habitats; minibeasts', 'Caring for living things'], site: [['مختبر المخلوقات', ACT + 'creature-lab.html'], ['فرز البر والبحر', ACT + 'landsea.html']], home: 'صيد الحشرات بالعدسة المكبرة في الحديقة.' },
        { s: 'grow', o: ['PSED: solving problems with friends', 'C&L: explaining his ideas', 'Physical: running, jumping, ball games'], site: [['النادي الرياضي', LD + 'sport.html']], home: 'سباق الحواجز في الحديقة.' },
        { s: 'ead', o: ['Telling stories with puppets', 'Painting nature'], site: [['مسرح الدمى', ACT + 'puppet-theater.html']], home: 'عرض دمى لقصة نبي.' },
        { s: 'islam', o: ['الحج والكعبة وعيد الأضحى', 'قصة إسماعيل وزمزم', 'الرحمة بالحيوان'], site: [['محاكي الحج', ACT + 'hajj-sim.html'], ['قصص القرآن', LD + 'quran-stories.html']], home: 'مجسّم الكعبة من الكرتون.' },
        { s: 'quran', o: ['الفيل وقريش'], site: [['بستان القرآن', LD + 'quran.html']], home: 'يرسم قصة أصحاب الفيل.' },
        { s: 'arabic', o: ['الحركات: الفتحة والكسرة والضمة', 'قراءة مقاطع: بَ بِ بُ'], site: [['لعبة الحركات', ACT + 'tashkeel-game.html']], home: 'بطاقات المقاطع على الثلاجة.' }
      ],
      [
        { s: 'literacy', o: ['Phase 4 review and reading fluency', 'Writing: two sentences about a story', 'Early Learning Goals check at home'], site: [['قصة وسؤال في «مدرستي»', '#/school']], home: 'يقرأ لأخيه الصغير قصة قصيرة.' },
        { s: 'maths', o: ['Sharing and grouping', 'Doubling and halving', 'Patterns and maps'], site: [['شيفرة الأرقام', ACT + 'number-cipher.html']], home: 'تقسيم الحلوى بالتساوي بين الإخوة.' },
        { s: 'world', o: ['Our world: maps, transport, other countries', 'Summer and the sun'], site: [['أطفال العالم المسلم', ACT + 'muslim-kids.html']], home: 'خريطة الطريق من البيت إلى المسجد.' },
        { s: 'grow', o: ['PSED: getting ready for Year 1', 'C&L: confident speaking in a group', 'Physical: writing letters correctly'], site: [['أخلاق الطفل المسلم', SK + 'akhlaq-series.html']], home: 'يقدّم نفسه في مجلس الأسرة دقيقة كاملة.' },
        { s: 'ead', o: ['End-of-year show: nasheed and story'], site: [['أناشيد الطفل المسلم', SK + 'nasheed-series.html']], home: 'حفل الأسرة الصيفي.' },
        { s: 'islam', o: ['النبي محمد ﷺ قدوتي', 'آداب: الاستئذان والشكر والكلمة الطيبة', 'أركان الإسلام الخمسة'], site: [['رحلة أحب الرسول', R + 'رحلة أحب الرسول.html'], ['مواقف النبي ﷺ', TR + 'prophet-moments.html']], home: 'يعدّ أركان الإسلام على أصابعه.' },
        { s: 'quran', o: ['الماعون والكافرون', 'مراجعة كل محفوظ السنة'], site: [['اختبارات بستان القرآن', LD + 'quran-tests.html']], home: 'حفل التسميع والجائزة.' },
        { s: 'arabic', o: ['قراءة كلمات من حرفين وثلاثة: بَابٌ، قَلَمٌ', 'كتابة اسمه بالعربية'], site: [['رحلة لغتي العربية', HF + 'lugha.html']], home: 'يكتب اسمه بالعربية على رسوماته.' }
      ]
    ]
  };

  /* ════════ Nursery ════════ */
  CU.LEVELS.nur = {
    goals: [['يستمع ويميّز الأصوات ويحب القصص والأناشيد (الصوتيات المرحلة ١)', 'Listens, tells sounds apart and loves stories and songs (Phase 1 phonics)'], ['يعدّ حتى ٥ ويعرف الألوان والأشكال الأساسية', 'Counts to 5 and knows the basic colours and shapes'], ['يقول بسم الله والحمد لله والسلام عليكم، ويسمع الفاتحة', 'Says Bismillah, Alhamdulillah and salam, and listens to al-Fatihah'], ['يتكلم بجمل من ٣–٤ كلمات باللغتين', 'Speaks in 3–4 word sentences in both languages'], ['يعتمد على نفسه في الأكل واللبس ودورة المياه', 'Is independent with eating, dressing and the toilet']],
    checks: [['لا توجد اختبارات رسمية في الحضانة؛ المعلّمة تتابع النمو بالملاحظة.', 'No formal tests in Nursery; staff track progress by observation.'], ['تقديم طلب الاستقبال (Reception) للمدرسة الابتدائية: آخر موعد في إنجلترا ١٥ يناير من سنة الالتحاق — تأكّد من موقع مجلسك المحلي.', 'Reception school application: the deadline in England is 15 January of the starting year — check your local council website.']],
    terms: [
      [
        { s: 'literacy', o: ['Phase 1: environmental sounds — listening walks', 'Sharing picture books', 'Mark making with crayons'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'نزهة استماع: ماذا نسمع؟ عصفور، سيارة، ريح.' },
        { s: 'maths', o: ['Counting 1, 2, 3 in songs', 'Big and small'], site: [['نعدّ إلى خمسة في «مدرستي»', '#/school']], home: 'نعدّ الدرجات ونحن نصعد.' },
        { s: 'world', o: ['Me and my family', 'Autumn leaves'], site: [['حيّنا الصغير', LD + 'social.html']], home: 'جمع أوراق الخريف وفرزها بالألوان.' },
        { s: 'grow', o: ['Settling in, saying goodbye happily', 'Using a cup and spoon', 'Two- and three-word sentences'], site: [['أخلاق الطفل المسلم', SK + 'akhlaq-series.html']], home: 'يرتّب ألعابه مع أغنية الترتيب.' },
        { s: 'ead', o: ['Finger painting', 'Nursery rhymes'], site: [['أناشيد الطفل المسلم', SK + 'nasheed-series.html']], home: 'الرسم بالأصابع.' },
        { s: 'deen', o: ['بسم الله قبل الأكل', 'الله خلق الشمس والقمر', 'سماع الفاتحة', 'حروف: أ ب ت (أنشودة)'], site: [['دعاء لكل موقف', ACT + 'dua-moments.html']], home: 'نقول «بسم الله» معًا قبل كل وجبة.' }
      ],
      [
        { s: 'literacy', o: ['Phase 1: instrumental sounds', 'Joining in with repeated phrases in stories'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'آلات من الأرز في علب: صوت عالٍ أم هادئ؟' },
        { s: 'maths', o: ['Shapes: circle, square, triangle', 'Matching pairs'], site: [['الأشكال في «مدرستي»', '#/school']], home: 'فرز الجوارب أزواجًا.' },
        { s: 'world', o: ['Winter: cold and warm clothes', 'Light and dark'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'صندوق الإحساس: ناعم أم خشن؟' },
        { s: 'grow', o: ['Sharing toys, waiting for a turn', 'Putting on coat and shoes with help'], site: [['ركن القلب السليم', HF + 'heart.html']], home: 'لعبة الدور: الكرة لي ثم لك.' },
        { s: 'ead', o: ['Play dough shapes', 'Dancing to nasheeds'], site: [['أناشيد الطفل المسلم', SK + 'nasheed-series.html']], home: 'تشكيل الصلصال: كرة وأفعى.' },
        { s: 'deen', o: ['الحمد لله بعد الأكل وعند الفرح', 'السلام عليكم', 'سماع الإخلاص', 'حروف: ث ج ح'], site: [['بستان القرآن', LD + 'quran.html']], home: 'يسلّم على كل من يدخل البيت.' }
      ],
      [
        { s: 'literacy', o: ['Phase 1: body percussion — clapping syllables', 'Naming objects in pictures'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'نصفّق مقاطع الكلمات: بَ-طّة، سَ-مَ-كة، فِ-يل.' },
        { s: 'maths', o: ['Counting to 5 with one-to-one touching', 'Colours: red, blue, yellow, green'], site: [['الألوان في «مدرستي»', '#/school']], home: 'برج من ٥ مكعبات.' },
        { s: 'world', o: ['Animals and their sounds', 'Farm animals'], site: [['فرز البر والبحر', ACT + 'landsea.html']], home: 'زيارة مزرعة أو حديقة حيوان.' },
        { s: 'grow', o: ['Toilet independence', 'Using “please” and “thank you” / «من فضلك» و«شكرًا»'], site: [['أخلاق الطفل المسلم', SK + 'akhlaq-series.html']], home: 'لوحة ملصقات للاعتماد على النفس.' },
        { s: 'ead', o: ['Animal masks', 'Copying animal movements'], site: [['مسرح الدمى', ACT + 'puppet-theater.html']], home: 'قناع حيوان من الصحن الورقي.' },
        { s: 'deen', o: ['لا إله إلا الله مع رفع الإصبع', 'الله خلق الحيوانات', 'قصة سفينة نوح', 'حروف: خ د ذ'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'لعبة «من خلق…؟» الله خلق القطة!' }
      ],
      [
        { s: 'literacy', o: ['Phase 1: rhythm and rhyme', 'Filling in the missing rhyming word'], site: [['أناشيد الطفل المسلم', SK + 'nasheed-series.html']], home: 'أناشيد قافية: قطة—بطة.' },
        { s: 'maths', o: ['AB patterns with colours', 'More and fewer'], site: [['تلوين الزخارف', ACT + 'pattern-color.html']], home: 'خرز بنمط: أحمر، أزرق، أحمر، أزرق.' },
        { s: 'world', o: ['Growing: seeds and flowers', 'Ramadan and Eid at home'], site: [['المزارع الصغير', SK + 'farmer.html']], home: 'زراعة بذرة في كأس.' },
        { s: 'grow', o: ['Helping at home', 'Holding a crayon with fingers'], site: [['حصّالة الزكاة', ACT + 'zakat-jar.html']], home: 'يضع ثمرة في صندوق الصدقة.' },
        { s: 'ead', o: ['Eid crafts and colouring'], site: [['الأعياد في العبادات', TR + 'eids.html']], home: 'تلوين بطاقة العيد.' },
        { s: 'deen', o: ['الصيام: الكبار يصومون لله', 'نعطي الصدقة ونفرح بالعيد', 'حروف: ر ز س'], site: [['يوم الصيام', ACT + 'fasting-day.html']], home: 'يشارك في تجهيز الإفطار.' }
      ],
      [
        { s: 'literacy', o: ['Phase 1: alliteration and voice sounds', 'Choosing a favourite book'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'أصوات بالفم: صوت الريح، القطار، الثعبان.' },
        { s: 'maths', o: ['Position: in, on, under, behind', 'Comparing size and length'], site: [['المتاهة', BR + 'maze.html']], home: 'لعبة «أين الدب؟» فوق، تحت، داخل.' },
        { s: 'world', o: ['Minibeasts in the garden', 'Water play'], site: [['مختبر المخلوقات', ACT + 'creature-lab.html']], home: 'البحث عن الحلزون والنمل بعد المطر.' },
        { s: 'grow', o: ['Jumping with two feet, kicking a ball', 'Telling an adult what he needs'], site: [['النادي الرياضي', LD + 'sport.html']], home: 'لعب الكرة مع إخوته.' },
        { s: 'ead', o: ['Painting with sponges', 'Building with blocks'], site: [['بناء المسجد', ACT + 'build-mosque.html']], home: 'مسجد من المكعبات.' },
        { s: 'deen', o: ['الكعبة بيت الله', 'نحب النبي ﷺ ونصلي عليه', 'حروف: ش ص ض'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'صورة الكعبة على الحائط: نشير إليها عند الصلاة.' }
      ],
      [
        { s: 'literacy', o: ['Phase 1: oral blending (c-a-t → cat)', 'Recognising his own name'], site: [['مكتبة الصغار', CO + 'stories/little.html']], home: 'لعبة الروبوت: «أعطني الـ ك-و-ب».' },
        { s: 'maths', o: ['Numbers 1–5 as numerals', 'Rote counting to 10'], site: [['نعدّ إلى خمسة في «مدرستي»', '#/school']], home: 'القفز على أرقام مرسومة بالطباشير.' },
        { s: 'world', o: ['Summer, the sun and water', 'Getting ready for Reception'], site: [['أطفال العالم المسلم', ACT + 'muslim-kids.html']], home: 'زيارة المدرسة الجديدة والحديث عنها بفرح.' },
        { s: 'grow', o: ['Dressing himself', 'Speaking in 4-word sentences'], site: [['أخلاق الطفل المسلم', SK + 'akhlaq-series.html']], home: 'يختار ملابسه ويلبسها.' },
        { s: 'ead', o: ['Musical instruments and singing together'], site: [['أناشيد الطفل المسلم', SK + 'nasheed-series.html']], home: 'حفل الأسرة: ينشد أنشودة.' },
        { s: 'deen', o: ['يقلّد أباه في الصلاة', 'يردّد الفاتحة مع الأسرة', 'حروف: ط ظ ع'], site: [['خطوات الصلاة', ACT + 'salah-steps.html']], home: 'سجادة صلاة صغيرة باسمه.' }
      ]
    ]
  };

  /* ما يتدرّب عليه المعلّم أكثر في كل نصف فصل (يستعمله school.js) */
  CU.FOCUS = {
    y4: [{ sci: [0, 7], ar: 'a' }, { sci: [7, 11], ar: 'a' }, { sci: [11, 15], ar: 'b' }, { sci: [15, 23], ar: 'b' }, { sci: [21, 27], ar: 'b' }, { sci: [0, 27], ar: 'b' }]
  };
})();
