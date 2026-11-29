/* معسكر القادة — «مدرستي»: محتوى المعلّم لكل مرحلة (Year 4 · Reception · Nursery)
   مبنيّ على المنهج الإنجليزي (National Curriculum / EYFS) مع ركن الدين والعربية من الموقع.
   مواد الإنجليزية (الإملاء، الصوتيات، القواعد) بالإنجليزية دائمًا لأنها لغة المدرسة. */
(function () {
  'use strict';
  var C = window.CAMP = window.CAMP || {};
  var SC = C.SCHOOL = {};

  SC.TEACHER = { icon: '🦉', n: ['المعلّم حكيم', 'Teacher Hakim'] };

  SC.LEVELS = {
    y4: { icon: '🎒', n: ['السنة الرابعة', 'Year 4'], age: ['٨–٩ سنوات', 'Age 8–9'] },
    rec: { icon: '🧸', n: ['الاستقبال (Reception)', 'Reception'], age: ['٤–٥ سنوات', 'Age 4–5'] },
    nur: { icon: '🐣', n: ['الحضانة (Nursery)', 'Nursery'], age: ['٣–٤ سنوات', 'Age 3–4'] }
  };
  SC.levelOf = function (kid) { return kid.school || { big: 'y4', mid: 'rec', small: 'nur' }[kid.tier] || 'rec'; };

  SC.SUBJ = {
    maths: ['🔢', ['رياضيات', 'Maths']], english: ['📝', ['إنجليزي', 'English']], phonics: ['🔤', ['صوتيات', 'Phonics']],
    science: ['🔬', ['علوم', 'Science']], hum: ['🌍', ['تاريخ وجغرافيا', 'History & Geography']], islam: ['🕌', ['دين', 'Islamic studies']],
    arabic: ['🌙', ['عربي', 'Arabic']], quran: ['📖', ['قرآن', 'Quran']], world: ['🌱', ['فهم العالم', 'Understanding the world']],
    play: ['🧩', ['لعب وتفكير', 'Play & thinking']], move: ['🏃', ['حركة', 'Movement']], art: ['🎨', ['فن وصنع', 'Art & making']],
    reading: ['📚', ['قراءة', 'Reading']], review: ['🔁', ['مراجعة', 'Review']]
  };

  /* ── الدروس: engine = تمرين تفاعلي داخل المعسكر · link = صفحة من الموقع · offline = نشاط في البيت ── */
  var LAB = '../corners/lab/', ACT = '../corners/activities/activities/', BR = '../corners/brain/';
  SC.LESSONS = {
    /* Year 4 */
    'y4-tt': { lv: 'y4', s: 'maths', e: 'tt', m: 5, n: ['جدول الضرب — تدريب اختبار الجداول', 'Times tables — MTC practice'], d: ['٢٥ سؤالًا، ٦ ثوانٍ لكل سؤال، مثل اختبار الجداول في يونيو. يركّز على ما أخطأت فيه.', '25 questions, 6 seconds each, like the June Multiplication Tables Check. Focuses on the facts you missed.'] },
    'y4-spell': { lv: 'y4', s: 'english', e: 'spell', m: 8, n: ['إملاء السنة ٣–٤', 'Year 3/4 spellings'], d: ['أسمع الكلمة في جملة ثم أكتبها. الكلمات المئة الرسمية لمنهج السنة ٣ و٤.', 'Hear the word in a sentence, then type it. The 100 statutory Year 3/4 words.'] },
    'y4-maths': { lv: 'y4', s: 'maths', e: 'arith', set: 'a', m: 8, n: ['رياضيات: القيمة المكانية والتقريب', 'Maths: place value & rounding'], d: ['القيمة المكانية، التقريب، الجمع والطرح، الأعداد الرومانية، الأعداد السالبة.', 'Place value, rounding, adding and subtracting, Roman numerals, negative numbers.'] },
    'y4-maths2': { lv: 'y4', s: 'maths', e: 'arith', set: 'b', m: 8, n: ['رياضيات: الضرب والكسور والقياس', 'Maths: multiply, fractions & measures'], d: ['الضرب والقسمة، الكسور والكسور العشرية، الوقت، القياس، المحيط.', 'Multiplication and division, fractions and decimals, time, measures, perimeter.'] },
    'y4-grammar': { lv: 'y4', s: 'english', e: 'quiz', bank: 'y4-gram', m: 6, n: ['قواعد اللغة الإنجليزية', 'Grammar & punctuation'], d: ['الظرف المتقدّم، الفاصلة العليا، علامات الحوار، المتجانسات، السوابق واللواحق.', 'Fronted adverbials, apostrophes, inverted commas, homophones, prefixes and suffixes.'] },
    'y4-science': { lv: 'y4', s: 'science', e: 'quiz', bank: 'y4-sci', m: 6, n: ['علوم السنة الرابعة', 'Year 4 science'], d: ['حالات المادة، الصوت، الكهرباء، الجهاز الهضمي والأسنان، الكائنات الحية.', 'States of matter, sound, electricity, digestion and teeth, living things.'] },
    'y4-lab': { lv: 'y4', s: 'science', e: 'link', cur: 'science', m: 15, rot: [[LAB + 'states.html', ['حالات المادة', 'States of matter']], [LAB + 'digestion.html', ['رحلة لقمة الطعام', 'Journey of a bite of food']], [LAB + 'water-cycle.html', ['دورة الماء', 'The water cycle']], [LAB + 'fractions.html', ['الكسور', 'Fractions']], [LAB + 'times.html', ['الضرب بالمصفوفات', 'Multiplying with arrays']], [LAB + 'heart.html', ['القلب والدم', 'The heart and blood']], [LAB + 'plant.html', ['غذاء النبات', 'How plants make food']], [LAB + 'day-night.html', ['الليل والنهار', 'Day, night and the Moon']]], n: ['مختبر الاكتشاف', 'Discovery lab'], d: ['تجربة الأسبوع من مختبر الموقع، ثم أخبر أباك أو أمك بثلاثة أشياء تعلمتها.', "This week's experiment from the site lab, then tell a parent three things you learned."] },
    'y4-hum': { lv: 'y4', s: 'hum', e: 'quiz', bank: 'y4-hum', m: 6, n: ['تاريخ وجغرافيا', 'History & geography'], d: ['الرومان في بريطانيا، بريطانيا وخرائطها، العالم، وعلماء الحضارة الإسلامية.', 'Romans in Britain, the UK and its maps, the world, and scholars of Islamic civilisation.'] },
    'y4-islamic': { lv: 'y4', s: 'islam', e: 'quiz', bank: 'y4-isl', m: 6, n: ['دروس الدين', 'Islamic studies'], d: ['العقيدة والعبادة والسيرة والآداب.', 'Belief, worship, seerah and manners.'] },
    'y4-arabic': { lv: 'y4', s: 'arabic', e: 'quiz', bank: 'y4-ar', m: 5, n: ['كلمات عربية', 'Arabic words'], d: ['كلمة عربية ومعناها بالإنجليزية.', 'An Arabic word and its English meaning.'] },
    'y4-quran': { lv: 'y4', s: 'quran', e: 'link', m: 10, rot: [['../corners/quran-hifz/index.html', ['ركن الحفظ', 'Quran memorisation']], [ACT + 'hafiz-ear.html', ['أذن الحافظ', "The hafiz's ear"]], [ACT + 'surah-garden.html', ['بستان السور', 'Garden of surahs']], [ACT + 'smart-reciter.html', ['المقرأة الذكية', 'Smart reciter']]], n: ['مراجعة القرآن', 'Quran revision'], d: ['راجع سورة الأسبوع، ثم سمّعها لأبيك أو للشيخ.', "Revise this week's surah, then recite it to your father or the shaykh."] },
    'y4-read': { lv: 'y4', s: 'reading', e: 'offline', m: 20, viper: true, n: ['قراءة ٢٠ دقيقة', '20 minutes of reading'], d: ['اقرأ كتابك المدرسي أو قصة من المكتبة، ثم أجب عن سؤال المعلّم لوالدك.', 'Read your school book or a library story, then answer the teacher’s question to a parent.'] },
    'y4-review': { lv: 'y4', s: 'review', e: 'review', m: 8, n: ['مراجعة الأسبوع', 'Weekly review'], d: ['أسئلة أخطأت فيها هذا الأسبوع — فرصة لتصبح أقوى.', 'Questions you missed this week — your chance to get stronger.'] },
    'y4-project': { lv: 'y4', s: 'art', e: 'offline', m: 30, pool: 'y4', n: ['مشروع نهاية الأسبوع', 'Weekend project'], d: ['نشاط عملي مع الأسرة يربط الرياضيات والعلوم بالحياة.', 'A hands-on family activity linking maths and science to real life.'] },
    'y4-brain': { lv: 'y4', s: 'play', e: 'link', m: 10, rot: [[BR + 'hanoi.html', ['برج الأقراص', 'Tower of discs']], [BR + 'tangram.html', ['لغز الأشكال', 'Tangram']], [BR + 'maze.html', ['المتاهة', 'The maze']], [BR + 'memory-seq.html', ['تذكّر التتابع', 'Memory sequence']], [BR + 'chess.html', ['الشطرنج', 'Chess']]], n: ['نادي الأذكياء', 'Brain club'], d: ['لعبة تفكير من الموقع.', 'A thinking game from the site.'] },

    /* Reception */
    'rec-phon': { lv: 'rec', s: 'phonics', e: 'phon', m: 5, n: ['أصوات الحروف', 'Letter sounds'], d: ['انظر إلى الصورة واسمع الكلمة، ثم اختر الصوت.', 'Look at the picture, hear the word, then choose the sound.'] },
    'rec-blend': { lv: 'rec', s: 'phonics', e: 'blend', m: 5, n: ['أقرأ الكلمة', 'Read the word'], d: ['اقرأ الكلمة صوتًا صوتًا، ثم اختر صورتها.', 'Sound out the word, then pick its picture.'] },
    'rec-tricky': { lv: 'rec', s: 'phonics', e: 'tricky', m: 4, n: ['الكلمات الصعبة', 'Tricky words'], d: ['كلمات نحفظها بالنظر لأنها لا تُقرأ صوتًا صوتًا.', 'Words we learn by sight because they can’t be sounded out.'] },
    'rec-count': { lv: 'rec', s: 'maths', e: 'count', max: 10, m: 4, n: ['نعدّ معًا', "Let's count"], d: ['عدّ الأشياء واختر الرقم.', 'Count the things and pick the number.'] },
    'rec-bonds': { lv: 'rec', s: 'maths', e: 'bonds', m: 5, n: ['أصدقاء العشرة', 'Number bonds'], d: ['كم نحتاج لنكمل ٥ أو ١٠؟ ومن أكبر؟', 'How many more make 5 or 10? Which is more?'] },
    'rec-shapes': { lv: 'rec', s: 'maths', e: 'pick', mode: 'shapes3', m: 4, n: ['الأشكال', 'Shapes'], d: ['أشكال مسطحة ومجسّمة.', 'Flat and solid shapes.'] },
    'rec-world': { lv: 'rec', s: 'world', e: 'quiz', bank: 'rec-world', m: 4, n: ['عالمنا', 'Our world'], d: ['الحيوانات والفصول والجسم ومن يساعدنا.', 'Animals, seasons, our bodies and people who help us.'] },
    'rec-islamic': { lv: 'rec', s: 'islam', e: 'quiz', bank: 'rec-isl', m: 4, n: ['أنا مسلم', 'I am a Muslim'], d: ['آداب وأذكار صغيرة.', 'Little manners and duas.'] },
    'rec-arabic': { lv: 'rec', s: 'arabic', e: 'arl', m: 4, n: ['حروفي العربية', 'My Arabic letters'], d: ['اسمع الحرف واختره.', 'Hear the letter and choose it.'] },
    'rec-trace': { lv: 'rec', s: 'arabic', e: 'link', cur: 'arabic', m: 10, rot: [[ACT + 'letter-trace.html', ['أكتب حروفي', 'Trace my letters']], [ACT + 'letter-sounds.html', ['أصوات الحروف', 'Letter sounds']], [ACT + 'hidden-letters.html', ['الحروف المختبئة', 'Hidden letters']]], n: ['أكتب وألعب بالحروف', 'Write and play with letters'], d: ['نشاط حروف من الموقع.', 'A letters activity from the site.'] },
    'rec-wudu': { lv: 'rec', s: 'islam', e: 'link', cur: 'islam', m: 8, rot: [[ACT + 'wudu-order.html', ['ترتيب الوضوء', 'Wudu in order']], [ACT + 'salah-steps.html', ['خطوات الصلاة', 'Steps of prayer']], [ACT + 'dua-moments.html', ['دعاء لكل موقف', 'A dua for every moment']]], n: ['أتعلّم ديني', 'Learning my deen'], d: ['لعبة من ركن الأنشطة.', 'A game from the activities corner.'] },
    'rec-story': { lv: 'rec', s: 'reading', e: 'link', m: 10, ask: true, rot: [['../corners/stories/little.html', ['مكتبة الصغار', "Little ones' library"]]], n: ['قصة وسؤال', 'A story and a question'], d: ['استمع إلى قصة، ثم أجب عن أسئلة المعلّم مع والدك.', "Listen to a story, then answer the teacher's questions with a parent."] },
    'rec-review': { lv: 'rec', s: 'review', e: 'review', m: 5, n: ['مراجعة الأسبوع', 'Weekly review'], d: ['ما صعب علينا هذا الأسبوع.', 'What we found tricky this week.'] },
    'rec-make': { lv: 'rec', s: 'art', e: 'offline', m: 20, pool: 'rec', n: ['نصنع ونكتشف', 'Make and explore'], d: ['نشاط في البيت مع أحد الوالدين.', 'A home activity with a parent.'] },

    /* Nursery */
    'nur-colours': { lv: 'nur', s: 'maths', e: 'pick', mode: 'colours', m: 3, n: ['الألوان', 'Colours'], d: ['أين اللون؟', 'Find the colour.'] },
    'nur-shapes': { lv: 'nur', s: 'maths', e: 'pick', mode: 'shapes', m: 3, n: ['الأشكال', 'Shapes'], d: ['أين الشكل؟', 'Find the shape.'] },
    'nur-animals': { lv: 'nur', s: 'world', e: 'pick', mode: 'animals', m: 3, n: ['الحيوانات وأصواتها', 'Animals and their sounds'], d: ['من يقول هذا الصوت؟', 'Who makes this sound?'] },
    'nur-count': { lv: 'nur', s: 'maths', e: 'count', max: 5, m: 3, n: ['نعدّ إلى خمسة', 'Counting to five'], d: ['عدّ بإصبعك.', 'Count with your finger.'] },
    'nur-arabic': { lv: 'nur', s: 'arabic', e: 'arl', few: true, m: 3, n: ['حروفي الأولى', 'My first letters'], d: ['اسمع الحرف واختره.', 'Hear the letter and choose it.'] },
    'nur-rhyme': { lv: 'nur', s: 'reading', e: 'offline', m: 10, pool: 'rhyme', n: ['أنشودة اليوم', "Today's song"], d: ['أنشودة أو قصيدة قصيرة مع الحركات.', 'A song or rhyme with actions.'] },
    'nur-play': { lv: 'nur', s: 'play', e: 'offline', m: 15, pool: 'nur', n: ['نلعب ونتعلّم', 'Play and learn'], d: ['لعب هادف في البيت.', 'Purposeful play at home.'] },
    'nur-story': { lv: 'nur', s: 'reading', e: 'link', m: 8, ask: true, rot: [['../corners/stories/little.html', ['مكتبة الصغار', "Little ones' library"]]], n: ['وقت القصة', 'Story time'], d: ['قصة قصيرة في حضن أحد الوالدين.', "A short story on a parent's lap."] },
    'nur-review': { lv: 'nur', s: 'review', e: 'review', m: 3, n: ['نلعب ونراجع', 'Play and review'], d: ['ما صعب علينا من قبل.', 'What we found tricky before.'] },
    'nur-islamic': { lv: 'nur', s: 'islam', e: 'offline', m: 5, pool: 'nurIslam', n: ['كلمة طيبة', 'A good word'], d: ['ذكر أو أدب صغير نكرّره اليوم.', 'A small dhikr or manner we repeat today.'] }
  };

  /* الجدول: لكل يوم (٠ = الأحد) دروس قصيرة بعد المدرسة.
     الأحد والثلاثاء خفيفان للكبير بسبب درس الشيخ؛ الأحد يوم المراجعة؛ السبت للمشاريع واللعب. */
  SC.TIMETABLE = {
    y4: [['y4-review', 'y4-tt', 'y4-quran'], ['y4-tt', 'y4-spell', 'y4-maths', 'y4-read'], ['y4-tt', 'y4-grammar'], ['y4-tt', 'y4-spell', 'y4-science', 'y4-lab'], ['y4-tt', 'y4-maths2', 'y4-hum', 'y4-read'], ['y4-tt', 'y4-islamic', 'y4-arabic'], ['y4-spell', 'y4-project', 'y4-brain', 'y4-read']],
    rec: [['rec-review', 'rec-story'], ['rec-phon', 'rec-count', 'rec-trace'], ['rec-tricky', 'rec-shapes', 'rec-arabic'], ['rec-phon', 'rec-bonds', 'rec-world'], ['rec-blend', 'rec-count', 'rec-story'], ['rec-islamic', 'rec-wudu', 'rec-arabic'], ['rec-make', 'rec-phon', 'rec-world']],
    nur: [['nur-story', 'nur-arabic'], ['nur-colours', 'nur-rhyme'], ['nur-count', 'nur-animals'], ['nur-shapes', 'nur-play'], ['nur-colours', 'nur-arabic', 'nur-story'], ['nur-islamic', 'nur-count'], ['nur-play', 'nur-animals', 'nur-rhyme']]
  };

  /* ── مواد التمارين ── */

  /* Year 3/4 statutory spelling list */
  SC.SPELL = [
    ['accident', 'It was an accident when the cup fell.'], ['actually', 'I actually enjoyed the test.'], ['address', 'Write your address on the envelope.'], ['answer', 'Put your hand up to answer.'],
    ['appear', 'Stars appear when it gets dark.'], ['arrive', 'We will arrive at the mosque early.'], ['believe', 'I believe you can do it.'], ['bicycle', 'He rode his bicycle to the park.'],
    ['breath', 'Take a deep breath.'], ['breathe', 'Fish breathe through their gills.'], ['build', 'Let us build a tower of blocks.'], ['busy', 'The shop was very busy.'],
    ['business', 'My uncle runs a small business.'], ['calendar', 'Mark Eid on the calendar.'], ['caught', 'She caught the ball.'], ['centre', 'Stand in the centre of the circle.'],
    ['century', 'A century is one hundred years.'], ['certain', 'I am certain it will rain.'], ['circle', 'Draw a circle with a compass.'], ['complete', 'Complete the sentence.'],
    ['consider', 'Consider your answer carefully.'], ['continue', 'Please continue reading.'], ['decide', 'You can decide which book to read.'], ['describe', 'Describe the picture.'],
    ['different', 'Every snowflake is different.'], ['difficult', 'The puzzle was difficult.'], ['disappear', 'The sun will disappear behind the clouds.'], ['early', 'Fajr is very early.'],
    ['earth', 'The Earth goes around the Sun.'], ['eight', 'A spider has eight legs.'], ['eighth', 'He came eighth in the race.'], ['enough', 'Have you had enough to eat?'],
    ['exercise', 'Exercise keeps you strong.'], ['experience', 'Hajj is an amazing experience.'], ['experiment', 'We did an experiment with ice.'], ['extreme', 'The desert has extreme heat.'],
    ['famous', 'The Kaaba is a famous place.'], ['favourite', 'My favourite fruit is the date.'], ['February', 'February is a short month.'], ['forward', 'Take one step forward.'],
    ['fruit', 'Eat a piece of fruit.'], ['grammar', 'Check your grammar.'], ['group', 'Work in a group of four.'], ['guard', 'A guard stood at the gate.'],
    ['guide', 'Our guide showed us the museum.'], ['heard', 'I heard the adhan.'], ['heart', 'Your heart pumps blood.'], ['height', 'Measure your height.'],
    ['history', 'We learn history at school.'], ['imagine', 'Imagine you can fly.'], ['increase', 'Prices increase over time.'], ['important', 'Prayer is very important.'],
    ['interest', 'I have an interest in space.'], ['island', 'An island has water all around it.'], ['knowledge', 'Seek knowledge every day.'], ['learn', 'We learn something new.'],
    ['length', 'Measure the length of the table.'], ['library', 'Borrow a book from the library.'], ['material', 'Wood is a strong material.'], ['medicine', 'Take your medicine after food.'],
    ['mention', 'Did he mention the trip?'], ['minute', 'Wait one minute please.'], ['natural', 'Honey is a natural food.'], ['naughty', 'The kitten was naughty.'],
    ['notice', 'Did you notice the new sign?'], ['occasion', 'Eid is a happy occasion.'], ['often', 'I often read before bed.'], ['opposite', 'Hot is the opposite of cold.'],
    ['ordinary', 'It was an ordinary day.'], ['particular', 'Pick a particular colour.'], ['peculiar', 'What a peculiar noise!'], ['perhaps', 'Perhaps it will snow.'],
    ['popular', 'Football is a popular sport.'], ['position', 'Get into position.'], ['possess', 'Do you possess a library card?'], ['possession', 'The ball is in our possession.'],
    ['possible', 'Anything is possible with effort.'], ['potatoes', 'We had potatoes for dinner.'], ['pressure', 'Press with gentle pressure.'], ['probably', 'It will probably be sunny.'],
    ['promise', 'A Muslim keeps a promise.'], ['purpose', 'What is the purpose of this tool?'], ['quarter', 'Cut the apple into quarters.'], ['question', 'Ask a good question.'],
    ['recent', 'This is a recent photo.'], ['regular', 'Have a regular bedtime.'], ['reign', 'The queen had a long reign.'], ['remember', 'Remember to say Bismillah.'],
    ['sentence', 'Write a full sentence.'], ['separate', 'Separate the eggs.'], ['special', 'Friday is a special day.'], ['straight', 'Draw a straight line.'],
    ['strange', 'We heard a strange sound.'], ['strength', 'Ask Allah for strength.'], ['suppose', 'I suppose you are right.'], ['surprise', 'We planned a surprise.'],
    ['therefore', 'It rained, therefore we stayed in.'], ['though', 'It was cold, though sunny.'], ['although', 'Although he was tired, he prayed.'], ['thought', 'I thought about the question.'],
    ['through', 'We walked through the park.'], ['various', 'There are various kinds of birds.'], ['weight', 'Find the weight of the bag.'], ['woman', 'A woman helped us.'], ['women', 'The women went to the mosque.']
  ];

  /* بنوك الأسئلة: q السؤال، o الخيارات (الأول هو الصحيح)، x شرح قصير. نص بلغة واحدة = إنجليزي ثابت. */
  SC.BANKS = {
    'y4-sci': [
      { q: 'What is ice?', o: ['A solid', 'A liquid', 'A gas'] },
      { q: 'At what temperature does pure water freeze?', o: ['0°C', '100°C', '10°C'] },
      { q: 'At what temperature does water boil?', o: ['100°C', '50°C', '0°C'] },
      { q: 'Puddles dry up in the sun. What is this called?', o: ['Evaporation', 'Condensation', 'Freezing'], x: 'Liquid water turns into water vapour (a gas).' },
      { q: 'Drops form on a cold window. What is this called?', o: ['Condensation', 'Evaporation', 'Melting'], x: 'Water vapour cools and turns back into liquid.' },
      { q: 'Which of these is a gas?', o: ['Steam', 'Milk', 'Sand'] },
      { q: 'A liquid takes the shape of…', o: ['its container', 'a cube', 'nothing'] },
      { q: 'How is a sound made?', o: ['Something vibrates', 'Something gets hot', 'Something shines'] },
      { q: 'As you walk away from a sound, it becomes…', o: ['fainter', 'louder', 'higher'] },
      { q: 'A short guitar string makes a … pitch.', o: ['higher', 'lower', 'silent'] },
      { q: 'Sound travels to our ears through…', o: ['the air', 'light', 'magnets'] },
      { q: 'Which is an electrical conductor?', o: ['Copper wire', 'Plastic ruler', 'Wooden spoon'], x: 'Metals let electricity flow through them.' },
      { q: 'Which is an electrical insulator?', o: ['Rubber', 'Iron nail', 'Aluminium foil'] },
      { q: 'A bulb lights only if the circuit is…', o: ['complete', 'broken', 'open'] },
      { q: 'What does a switch do?', o: ['Opens or closes a circuit', 'Makes the battery bigger', 'Changes the colour of the bulb'] },
      { q: 'Where does digestion start?', o: ['In the mouth', 'In the stomach', 'In the heart'] },
      { q: 'Which tube carries food from the mouth to the stomach?', o: ['The oesophagus', 'The windpipe', 'The large intestine'] },
      { q: 'Where are most nutrients absorbed into the blood?', o: ['The small intestine', 'The mouth', 'The lungs'] },
      { q: 'Which teeth are best for cutting?', o: ['Incisors', 'Molars', 'Canines'] },
      { q: 'Which teeth grind and chew food?', o: ['Molars', 'Incisors', 'Canines'] },
      { q: 'Which teeth are pointed for tearing?', o: ['Canines', 'Molars', 'Incisors'] },
      { q: 'In a food chain, a plant is the…', o: ['producer', 'predator', 'prey'] },
      { q: 'An animal that hunts other animals is a…', o: ['predator', 'producer', 'plant'] },
      { q: 'Which animal is a vertebrate (has a backbone)?', o: ['Frog', 'Worm', 'Snail'] },
      { q: 'Which animal is an invertebrate?', o: ['Spider', 'Eagle', 'Camel'] },
      { q: 'Cutting down a forest is a change that can…', o: ['harm habitats', 'make more trees', 'stop the rain forever'] },
      { q: 'Which group do sharks belong to?', o: ['Fish', 'Mammals', 'Reptiles'] },
      { q: 'Which group do whales belong to?', o: ['Mammals', 'Fish', 'Amphibians'], x: 'Whales breathe air and feed their young on milk.' }
    ],
    'y4-gram': [
      { q: 'Which sentence uses a fronted adverbial correctly?', o: ['After lunch, we played football.', 'We played, after lunch football.', 'After lunch we, played football.'] },
      { q: 'Which word is an adverb?', o: ['quickly', 'quick', 'quickness'] },
      { q: 'Choose the correct word: ___ apple', o: ['an', 'a', 'the a'] },
      { q: 'Choose the correct word: ___ banana', o: ['a', 'an', 'an a'] },
      { q: 'Which shows one dog owning a bone?', o: ["the dog's bone", "the dogs' bone", 'the dogs bone'] },
      { q: 'Which shows several girls owning coats?', o: ["the girls' coats", "the girl's coats", 'the girls coats'] },
      { q: 'Which is punctuated correctly?', o: ['"Come here," said Mum.', '"Come here, said Mum."', 'Come here," said Mum.'] },
      { q: 'Which is Standard English?', o: ['We were playing.', 'We was playing.', 'We is playing.'] },
      { q: 'Which is Standard English?', o: ['I did it.', 'I done it.', 'I doed it.'] },
      { q: 'Which word is a preposition? "The cat hid under the bed."', o: ['under', 'cat', 'hid'] },
      { q: 'Which word is a pronoun? "Sara lost her pen."', o: ['her', 'Sara', 'pen'] },
      { q: 'Pick the conjunction: "I stayed in because it rained."', o: ['because', 'stayed', 'rained'] },
      { q: 'Which prefix makes "possible" mean "not possible"?', o: ['im', 'un', 'dis'] },
      { q: 'Which prefix makes "regular" mean "not regular"?', o: ['ir', 'il', 'in'] },
      { q: 'Which prefix makes "legal" mean "not legal"?', o: ['il', 'ir', 'im'] },
      { q: 'Add -ation to "inform".', o: ['information', 'informtion', 'informateion'] },
      { q: 'Add -ous to "danger".', o: ['dangerous', 'dangerus', 'dangerious'] },
      { q: 'Choose the homophone: "I ate a ___ of cake."', o: ['piece', 'peace'] },
      { q: 'Choose the homophone: "Did you ___ the adhan?"', o: ['hear', 'here'] },
      { q: 'Choose the homophone: "The ___ ran past the window."', o: ['rain', 'reign', 'rein'], x: 'Rain = water from clouds. Reign = a king ruling. Rein = a strap for a horse.' },
      { q: 'Choose the homophone: "Let\'s ___ at the park."', o: ['meet', 'meat'] },
      { q: 'Choose the homophone: "I don\'t know ___ to go."', o: ['whether', 'weather'] },
      { q: 'Choose the homophone: "Be careful not to ___ the glass."', o: ['break', 'brake'] },
      { q: 'What is the plural of "child"?', o: ['children', 'childs', 'childes'] },
      { q: 'Which word should start with a capital letter?', o: ['london', 'city', 'river'] }
    ],
    'y4-hum': [
      { q: 'In which year did the Romans invade Britain under Emperor Claudius?', o: ['AD 43', 'AD 1066', 'AD 1500'] },
      { q: 'Who was the Iceni queen who fought the Romans?', o: ['Boudicca', 'Elizabeth', 'Victoria'] },
      { q: 'Which emperor built a wall across northern England?', o: ['Hadrian', 'Napoleon', 'Alfred'] },
      { q: 'What did the Romans call London?', o: ['Londinium', 'Eboracum', 'Aquae Sulis'] },
      { q: 'Which language did the Romans speak?', o: ['Latin', 'Greek', 'English'] },
      { q: 'Which of these did the Romans bring to Britain?', o: ['Straight roads', 'Trains', 'Electricity'] },
      { q: 'Which people settled in Britain after the Romans left?', o: ['Anglo-Saxons', 'Aztecs', 'Mayans'] },
      { q: 'What is the capital of Scotland?', o: ['Edinburgh', 'Cardiff', 'Belfast'] },
      { q: 'What is the capital of Wales?', o: ['Cardiff', 'Glasgow', 'Leeds'] },
      { q: 'What is the capital of Northern Ireland?', o: ['Belfast', 'Dublin', 'Edinburgh'] },
      { q: 'What is the longest river in the UK?', o: ['River Severn', 'River Thames', 'River Avon'] },
      { q: 'What is the highest mountain in the UK?', o: ['Ben Nevis', 'Snowdon (Yr Wyddfa)', 'Scafell Pike'] },
      { q: 'On a compass, which direction is opposite to north?', o: ['South', 'East', 'West'] },
      { q: 'Which is the largest ocean?', o: ['Pacific', 'Atlantic', 'Indian'] },
      { q: 'Which continent is Egypt in?', o: ['Africa', 'Asia', 'Europe'] },
      { q: 'The imaginary line around the middle of the Earth is the…', o: ['Equator', 'Greenwich line', 'North Pole'] },
      { q: 'Which city had the famous "House of Wisdom" library?', o: ['Baghdad', 'Paris', 'Rome'] },
      { q: 'Al-Khwarizmi gave his name to which maths word?', o: ['Algorithm', 'Triangle', 'Fraction'], x: 'His book "al-Jabr" also gave us the word algebra.' },
      { q: 'Ibn al-Haytham is famous for studying…', o: ['light and vision', 'volcanoes', 'trains'] },
      { q: 'Fatima al-Fihri founded one of the oldest universities in the world. In which city?', o: ['Fes, Morocco', 'Oxford, England', 'Cairo, Egypt'] }
    ],
    'y4-isl': [
      { q: ['كم عدد أركان الإسلام؟', 'How many pillars of Islam are there?'], o: [['خمسة', 'Five'], ['ستة', 'Six'], ['ثلاثة', 'Three']] },
      { q: ['كم عدد أركان الإيمان؟', 'How many pillars of iman are there?'], o: [['ستة', 'Six'], ['خمسة', 'Five'], ['أربعة', 'Four']] },
      { q: ['كم ركعة في صلاة المغرب؟', 'How many rakahs are in Maghrib?'], o: [['ثلاث', 'Three'], ['أربع', 'Four'], ['ركعتان', 'Two']] },
      { q: ['كم ركعة في صلاة الفجر؟', 'How many rakahs are in Fajr?'], o: [['ركعتان', 'Two'], ['أربع', 'Four'], ['ثلاث', 'Three']] },
      { q: ['ما السورة التي نقرؤها في كل ركعة؟', 'Which surah do we recite in every rakah?'], o: [['الفاتحة', 'Al-Fatihah'], ['الإخلاص', 'Al-Ikhlas'], ['الناس', 'An-Nas']] },
      { q: ['ما أول ما يُغسل في الوضوء بعد النية والتسمية؟', 'What do we wash first in wudu after the intention and Bismillah?'], o: [['الكفّان', 'The hands'], ['القدمان', 'The feet'], ['الرأس', 'The head']] },
      { q: ['أيّ هذه ينقض الوضوء؟', 'Which of these breaks wudu?'], o: [['النوم العميق', 'Deep sleep'], ['شرب الماء', 'Drinking water'], ['الضحك بالابتسامة', 'Smiling']] },
      { q: ['في أي شهر نصوم؟', 'In which month do we fast?'], o: [['رمضان', 'Ramadan'], ['شوال', 'Shawwal'], ['محرّم', 'Muharram']] },
      { q: ['في أي مدينة وُلد النبي ﷺ؟', 'In which city was the Prophet ﷺ born?'], o: [['مكة', 'Makkah'], ['المدينة', 'Madinah'], ['القدس', 'Jerusalem']] },
      { q: ['إلى أين هاجر النبي ﷺ؟', 'Where did the Prophet ﷺ migrate to?'], o: [['المدينة', 'Madinah'], ['الطائف', "Ta'if"], ['الحبشة', 'Abyssinia']] },
      { q: ['من رافق النبي ﷺ في الهجرة؟', 'Who travelled with the Prophet ﷺ on the Hijrah?'], o: [['أبو بكر الصديق', 'Abu Bakr as-Siddiq'], ['عمر بن الخطاب', 'Umar ibn al-Khattab'], ['خالد بن الوليد', 'Khalid ibn al-Walid']] },
      { q: ['ما اسم الملَك الذي نزل بالوحي؟', 'Which angel brought the revelation?'], o: [['جبريل', 'Jibril'], ['ميكائيل', 'Mika’il'], ['إسرافيل', 'Israfil']] },
      { q: ['ما أول كلمة نزلت من القرآن؟', 'What was the first word of the Quran revealed?'], o: [['اقرأ', 'Iqra (Read)'], ['قل', 'Qul (Say)'], ['الحمد', 'Al-hamd (Praise)']] },
      { q: ['كم عدد سور القرآن؟', 'How many surahs are in the Quran?'], o: [['١١٤', '114'], ['١٠٠', '100'], ['٣٠', '30']] },
      { q: ['من النبي الذي بنى الكعبة مع ابنه؟', 'Which prophet built the Kaaba with his son?'], o: [['إبراهيم عليه السلام', 'Ibrahim (AS)'], ['نوح عليه السلام', 'Nuh (AS)'], ['موسى عليه السلام', 'Musa (AS)']] },
      { q: ['من النبي الذي ابتلعه الحوت؟', 'Which prophet was swallowed by the whale?'], o: [['يونس عليه السلام', 'Yunus (AS)'], ['يوسف عليه السلام', 'Yusuf (AS)'], ['هود عليه السلام', 'Hud (AS)']] },
      { q: ['ماذا نقول إذا عطس أحد وقال الحمد لله؟', 'What do we say when someone sneezes and says Alhamdulillah?'], o: [['يرحمك الله', 'Yarhamukallah'], ['بارك الله فيك', 'Barakallahu feek'], ['آمين', 'Ameen']] },
      { q: ['أيّ يد نأكل بها؟', 'Which hand do we eat with?'], o: [['اليمين', 'The right'], ['اليسار', 'The left'], ['أي يد', 'Either hand']] },
      { q: ['ما الغزوة الأولى الكبرى في الإسلام؟', 'What was the first major battle in Islam?'], o: [['بدر', 'Badr'], ['أحد', 'Uhud'], ['الخندق', 'The Trench']] },
      { q: ['ما معنى «الصادق الأمين»؟', 'What does "as-Sadiq al-Amin" mean?'], o: [['الصادق الذي يؤتمن', 'The truthful, the trustworthy'], ['القوي الشجاع', 'The strong and brave'], ['الغني الكريم', 'The rich and generous']] }
    ],
    'y4-ar': [
      { q: 'كِتَاب', o: ['book', 'pen', 'door'] }, { q: 'قَلَم', o: ['pen', 'cup', 'chair'] }, { q: 'بَيْت', o: ['house', 'car', 'tree'] },
      { q: 'مَدْرَسَة', o: ['school', 'mosque', 'market'] }, { q: 'مَسْجِد', o: ['mosque', 'garden', 'school'] }, { q: 'شَمْس', o: ['sun', 'moon', 'star'] },
      { q: 'قَمَر', o: ['moon', 'sun', 'cloud'] }, { q: 'مَاء', o: ['water', 'milk', 'bread'] }, { q: 'شَجَرَة', o: ['tree', 'flower', 'grass'] },
      { q: 'بَاب', o: ['door', 'window', 'wall'] }, { q: 'أُمّ', o: ['mother', 'father', 'sister'] }, { q: 'أَب', o: ['father', 'brother', 'uncle'] },
      { q: 'أَخ', o: ['brother', 'friend', 'teacher'] }, { q: 'صَدِيق', o: ['friend', 'neighbour', 'guest'] }, { q: 'مُعَلِّم', o: ['teacher', 'doctor', 'pupil'] },
      { q: 'كَبِير', o: ['big', 'small', 'long'] }, { q: 'صَغِير', o: ['small', 'big', 'tall'] }, { q: 'جَمِيل', o: ['beautiful', 'ugly', 'old'] },
      { q: 'سَمَاء', o: ['sky', 'sea', 'earth'] }, { q: 'بَحْر', o: ['sea', 'river', 'mountain'] }, { q: 'جَبَل', o: ['mountain', 'valley', 'desert'] },
      { q: 'خُبْز', o: ['bread', 'rice', 'meat'] }, { q: 'يَد', o: ['hand', 'foot', 'head'] }, { q: 'عَيْن', o: ['eye', 'ear', 'nose'] },
      { q: 'أَحْمَر', o: ['red', 'green', 'blue'] }, { q: 'أَخْضَر', o: ['green', 'yellow', 'white'] }, { q: 'وَاحِد', o: ['one', 'two', 'ten'] },
      { q: 'ثَلَاثَة', o: ['three', 'five', 'eight'] }, { q: 'يَوْم', o: ['day', 'night', 'week'] }, { q: 'لَيْل', o: ['night', 'morning', 'noon'] }
    ],
    'rec-world': [
      { q: ['من يعيش في الماء؟', 'Who lives in water?'], o: ['🐟', '🐄', '🐦'] },
      { q: ['من يطير في السماء؟', 'Who flies in the sky?'], o: ['🐦', '🐢', '🐫'] },
      { q: ['من يعطينا الحليب؟', 'Who gives us milk?'], o: ['🐄', '🦁', '🐝'] },
      { q: ['من يصنع العسل؟', 'Who makes honey?'], o: ['🐝', '🐜', '🦋'] },
      { q: ['ماذا نلبس في الشتاء البارد؟', 'What do we wear when it is cold?'], o: ['🧥', '🩳', '🕶️'] },
      { q: ['ماذا نحتاج عندما تمطر؟', 'What do we need when it rains?'], o: ['☂️', '🏖️', '🪁'] },
      { q: ['من يساعدنا عندما نمرض؟', 'Who helps us when we are ill?'], o: ['🧑‍⚕️', '🧑‍🍳', '🧑‍🌾'] },
      { q: ['من يطفئ الحريق؟', 'Who puts out fires?'], o: ['🧑‍🚒', '🧑‍🏫', '🧑‍🔧'] },
      { q: ['بماذا نرى؟', 'What do we see with?'], o: ['👀', '👂', '👃'] },
      { q: ['بماذا نسمع؟', 'What do we hear with?'], o: ['👂', '👀', '✋'] },
      { q: ['بماذا نشمّ الوردة؟', 'What do we smell a flower with?'], o: ['👃', '🦶', '👂'] },
      { q: ['ماذا يخرج من البذرة؟', 'What grows from a seed?'], o: ['🌱', '🪨', '🧱'] },
      { q: ['متى ننام؟', 'When do we go to sleep?'], o: ['🌙', '☀️', '🌈'] },
      { q: ['ما الطعام الصحي؟', 'Which food is healthy?'], o: ['🍎', '🍭', '🍩'] },
      { q: ['أين نضع القمامة؟', 'Where does rubbish go?'], o: ['🗑️', '🛏️', '🛁'] },
      { q: ['ماذا يتحول إلى ماء إذا سخن؟', 'What turns into water when it gets warm?'], o: ['🧊', '🪵', '🪨'] }
    ],
    'rec-isl': [
      { q: ['من خلقنا؟', 'Who made us?'], o: [['الله', 'Allah'], ['الشمس', 'The sun'], ['البحر', 'The sea']] },
      { q: ['ماذا نقول قبل الأكل؟', 'What do we say before we eat?'], o: [['بسم الله', 'Bismillah'], ['السلام عليكم', 'Assalamu alaykum'], ['آمين', 'Ameen']] },
      { q: ['ماذا نقول بعد الأكل؟', 'What do we say after we eat?'], o: [['الحمد لله', 'Alhamdulillah'], ['بسم الله', 'Bismillah'], ['إن شاء الله', 'In sha Allah']] },
      { q: ['ماذا نقول عندما نلقى أحدًا؟', 'What do we say when we meet someone?'], o: [['السلام عليكم', 'Assalamu alaykum'], ['تصبح على خير', 'Good night'], ['الحمد لله', 'Alhamdulillah']] },
      { q: ['بأي يد نأكل؟', 'Which hand do we eat with?'], o: [['اليمنى ✋', 'The right ✋'], ['اليسرى', 'The left']] },
      { q: ['كم صلاة نصلي في اليوم؟', 'How many prayers do we pray each day?'], o: [['٥', '5'], ['٣', '3'], ['١٠', '10']] },
      { q: ['أين نصلي مع الجماعة؟', 'Where do we pray together?'], o: ['🕌', '🏪', '🏟️'] },
      { q: ['ماذا نفعل قبل الصلاة؟', 'What do we do before we pray?'], o: [['نتوضأ', 'Make wudu'], ['نلعب', 'Play'], ['ننام', 'Sleep']] },
      { q: ['إلى أين نتجه في الصلاة؟', 'Which way do we face when we pray?'], o: [['الكعبة', 'The Kaaba'], ['الشباك', 'The window'], ['التلفاز', 'The TV']] },
      { q: ['ما اسم نبيّنا؟', 'What is the name of our Prophet?'], o: [['محمد ﷺ', 'Muhammad ﷺ'], ['آدم', 'Adam'], ['نوح', 'Nuh']] },
      { q: ['ما كتابنا الكريم؟', 'What is our holy book?'], o: [['القرآن', 'The Quran'], ['القاموس', 'A dictionary'], ['قصة', 'A storybook']] },
      { q: ['ماذا نقول إذا وعدنا بشيء في المستقبل؟', 'What do we say when we plan to do something?'], o: [['إن شاء الله', 'In sha Allah'], ['ما شاء الله', 'Ma sha Allah'], ['آمين', 'Ameen']] },
      { q: ['ماذا نفعل إذا أخطأنا في حق أحد؟', 'What do we do if we hurt someone?'], o: [['نعتذر', 'Say sorry'], ['نضحك', 'Laugh'], ['نهرب', 'Run away']] }
    ]
  };

  /* Phonics (Phase 2–3): [grapheme, word, picture]. The sound is at the start unless the word says otherwise. */
  SC.PHONICS = [
    ['s', 'sun', '☀️'], ['a', 'apple', '🍎'], ['t', 'tiger', '🐯'], ['p', 'penguin', '🐧'], ['i', 'insect', '🐜'], ['n', 'nose', '👃'],
    ['m', 'moon', '🌙'], ['d', 'dog', '🐶'], ['g', 'goat', '🐐'], ['o', 'octopus', '🐙'], ['c', 'cat', '🐱'], ['k', 'kite', '🪁'],
    ['e', 'egg', '🥚'], ['u', 'umbrella', '☂️'], ['r', 'rabbit', '🐰'], ['h', 'hat', '🎩'], ['b', 'bus', '🚌'], ['f', 'fish', '🐟'],
    ['l', 'lion', '🦁'], ['j', 'juice', '🧃'], ['v', 'van', '🚐'], ['w', 'web', '🕸️'], ['x', 'fox', '🦊'], ['y', 'yo-yo', '🪀'],
    ['z', 'zebra', '🦓'], ['qu', 'queen', '👸'], ['ch', 'chick', '🐥'], ['sh', 'ship', '🚢'], ['th', 'thumb', '👍'], ['ng', 'ring', '💍'],
    ['ai', 'rain', '🌧️'], ['ee', 'tree', '🌳'], ['igh', 'night', '🌃'], ['oa', 'boat', '⛵'], ['oo', 'spoon', '🥄'], ['ar', 'car', '🚗'],
    ['or', 'fork', '🍴'], ['ur', 'purse', '👛'], ['ow', 'cow', '🐄'], ['oi', 'coin', '🪙'], ['ear', 'ear', '👂'], ['air', 'chair', '🪑']
  ];
  /* CVC and digraph words to blend: [word, picture] */
  SC.BLEND = [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['bus', '🚌'], ['hat', '🎩'], ['bed', '🛏️'], ['box', '📦'], ['fox', '🦊'], ['hen', '🐔'],
    ['bat', '🦇'], ['map', '🗺️'], ['net', '🥅'], ['pen', '🖊️'], ['mug', '☕'], ['log', '🪵'], ['van', '🚐'], ['web', '🕸️'], ['pin', '📌'],
    ['cup', '🥤'], ['leg', '🦵'], ['fish', '🐟'], ['ship', '🚢'], ['chip', '🍟'], ['moon', '🌙'], ['rain', '🌧️'], ['tree', '🌳'], ['boat', '⛵'], ['car', '🚗'], ['star', '⭐'], ['book', '📖']];
  SC.TRICKY = ['I', 'the', 'to', 'no', 'go', 'into', 'he', 'she', 'we', 'me', 'be', 'was', 'you', 'they', 'all', 'are', 'my', 'her', 'said', 'have', 'like', 'so', 'do', 'some', 'come', 'were', 'there', 'little', 'one', 'when', 'out', 'what'];

  /* الحروف العربية: [الحرف، اسمه، كلمة، صورة] */
  SC.ARL = [['ا', 'ألف', 'أَسَد', '🦁'], ['ب', 'باء', 'بَطَّة', '🦆'], ['ت', 'تاء', 'تُفَّاحَة', '🍎'], ['ث', 'ثاء', 'ثَعْلَب', '🦊'], ['ج', 'جيم', 'جَمَل', '🐫'], ['ح', 'حاء', 'حِصَان', '🐴'],
    ['خ', 'خاء', 'خَرُوف', '🐑'], ['د', 'دال', 'دُبّ', '🐻'], ['ذ', 'ذال', 'ذُرَة', '🌽'], ['ر', 'راء', 'رِيشَة', '🪶'], ['ز', 'زاي', 'زَرَافَة', '🦒'], ['س', 'سين', 'سَمَكَة', '🐟'],
    ['ش', 'شين', 'شَمْس', '☀️'], ['ص', 'صاد', 'صَقْر', '🦅'], ['ض', 'ضاد', 'ضِفْدَع', '🐸'], ['ط', 'طاء', 'طَائِرَة', '✈️'], ['ظ', 'ظاء', 'ظَرْف', '✉️'], ['ع', 'عين', 'عِنَب', '🍇'],
    ['غ', 'غين', 'غَيْمَة', '☁️'], ['ف', 'فاء', 'فِيل', '🐘'], ['ق', 'قاف', 'قِطَّة', '🐱'], ['ك', 'كاف', 'كِتَاب', '📖'], ['ل', 'لام', 'لَيْمُون', '🍋'], ['م', 'ميم', 'مَوْز', '🍌'],
    ['ن', 'نون', 'نَحْلَة', '🐝'], ['ه', 'هاء', 'هِلَال', '🌙'], ['و', 'واو', 'وَرْدَة', '🌹'], ['ي', 'ياء', 'يَد', '✋']];

  SC.COLOURS = [['#D93A2B', 'red', 'أحمر'], ['#2C6FB2', 'blue', 'أزرق'], ['#F2C200', 'yellow', 'أصفر'], ['#2F9E55', 'green', 'أخضر'], ['#F07C1E', 'orange', 'برتقالي'],
    ['#7B4BB8', 'purple', 'بنفسجي'], ['#E77FAE', 'pink', 'وردي'], ['#7A4E2D', 'brown', 'بنّي'], ['#1E1E1E', 'black', 'أسود'], ['#FFFFFF', 'white', 'أبيض']];
  SC.SHAPES = [['circle', 'دائرة'], ['square', 'مربع'], ['triangle', 'مثلث'], ['rectangle', 'مستطيل'], ['star', 'نجمة'], ['heart', 'قلب'], ['oval', 'بيضاوي'], ['hexagon', 'سداسي']];
  SC.SHAPES3 = [['cube', 'مكعب', '🧊'], ['sphere', 'كرة', '⚽'], ['cylinder', 'أسطوانة', '🥫'], ['cone', 'مخروط', '🍦'], ['pyramid', 'هرم', '🔺']];
  SC.ANIMALS = [['🐄', 'cow', 'بقرة', 'moo', 'مووو'], ['🐑', 'sheep', 'خروف', 'baa', 'ماااء'], ['🐶', 'dog', 'كلب', 'woof woof', 'هَو هَو'], ['🐱', 'cat', 'قطة', 'meow', 'مياو'],
    ['🦆', 'duck', 'بطة', 'quack quack', 'كاك كاك'], ['🐔', 'hen', 'دجاجة', 'cluck cluck', 'كوك كوك'], ['🐴', 'horse', 'حصان', 'neigh', 'هيييه'], ['🦁', 'lion', 'أسد', 'roar', 'زئير'],
    ['🐸', 'frog', 'ضفدع', 'ribbit', 'نق نق'], ['🐝', 'bee', 'نحلة', 'buzz', 'زززز'], ['🐫', 'camel', 'جمل', 'grumble', 'رغاء'], ['🦉', 'owl', 'بومة', 'twit twoo', 'هوو هوو']];
  SC.THINGS = ['🍎', '⭐', '🐟', '🌸', '🚗', '🎈', '🐞', '🍌', '⚽', '🐥', '🧁', '🌙'];

  /* أسئلة القراءة (VIPERS) يطرحها الوالد بعد القراءة */
  SC.VIPERS = [
    ['V', ['اختر كلمة جديدة من القصة: ماذا تعني؟', 'Pick a new word from the story. What does it mean?']],
    ['I', ['بماذا شعرت الشخصية؟ كيف عرفت ذلك؟', 'How did the character feel? How do you know?']],
    ['P', ['ماذا تتوقع أن يحدث بعد ذلك؟ لماذا؟', 'What do you think will happen next? Why?']],
    ['E', ['لماذا اختار الكاتب هذا العنوان؟', 'Why do you think the author chose this title?']],
    ['R', ['من؟ أين؟ متى؟ — أخبرني ثلاث حقائق من الصفحة.', 'Who? Where? When? Tell me three facts from the page.']],
    ['S', ['لخّص ما قرأت في ثلاث جمل.', 'Sum up what you read in three sentences.']],
    ['I', ['ما الخُلق الذي يُعجبك في الشخصية؟ وما الذي كان ينبغي أن تفعله بدلًا؟', 'Which good character trait did you like? What should the character have done instead?']]
  ];
  SC.STORYQ = [['من في القصة؟', 'Who was in the story?'], ['أين حدثت القصة؟', 'Where did the story happen?'], ['ماذا حدث في النهاية؟', 'What happened at the end?'], ['ما الشيء الجميل الذي فعله البطل؟', 'What kind thing did the hero do?'], ['ارسم شيئًا من القصة.', 'Draw something from the story.']];

  /* أنشطة البيت لكل مرحلة */
  SC.OFFLINE = {
    y4: [
      { n: ['طبخ بالمقادير', 'Cooking with fractions'], s: 'maths', d: ['اختر وصفة بسيطة واطبخها مع أمك، ثم ضاعف المقادير أو اقسمها على اثنين.', 'Cook a simple recipe with a parent, then double or halve the ingredients.'] },
      { n: ['محل البقالة', 'Shop keeper'], s: 'maths', d: ['اصنع دكانًا صغيرًا بأسعار بالجنيه والبنس، وأعطِ الباقي لإخوتك.', 'Set up a little shop with prices in pounds and pence and give your brothers their change.'] },
      { n: ['تجربة الذوبان', 'Melting race'], s: 'science', d: ['ضع مكعبات ثلج في أماكن مختلفة في البيت. أيّها يذوب أولًا؟ سجّل الوقت في جدول.', 'Put ice cubes in different places at home. Which melts first? Record the times in a table.'] },
      { n: ['هاتف الأكواب', 'String telephone'], s: 'science', d: ['اصنع هاتفًا من كوبين وخيط. ماذا يحدث للصوت إذا ارخيت الخيط؟', 'Make a telephone from two cups and string. What happens to the sound when the string is loose?'] },
      { n: ['دائرة كهربائية', 'Simple circuit'], s: 'science', d: ['بمساعدة أبيك: بطارية وأسلاك ومصباح صغير. جرّب مواد مختلفة: أيها يوصل الكهرباء؟', 'With a parent: a battery, wires and a bulb. Test materials: which ones conduct electricity?'] },
      { n: ['خريطة الحيّ', 'Map of our area'], s: 'hum', d: ['ارسم خريطة لشارعك فيها المسجد والمدرسة، واستعمل رموز الخريطة والاتجاهات الأربعة.', 'Draw a map of your street with the mosque and school, using map symbols and the four compass points.'] },
      { n: ['درع روماني', 'Roman shield'], s: 'hum', d: ['اصنع درعًا رومانيًا من الكرتون، واكتب عليه ثلاث حقائق عن الرومان في بريطانيا.', 'Make a Roman shield from cardboard and write three facts about the Romans in Britain on it.'] },
      { n: ['صحيفة الأسرة', 'Family newspaper'], s: 'english', d: ['اكتب خبرًا عن حدث في البيت هذا الأسبوع بعنوان وجمل تبدأ بظرف متقدّم.', 'Write a news report about something that happened at home this week, using fronted adverbials.'] },
      { n: ['ميزانية الصدقة', 'Charity budget'], s: 'maths', d: ['معك ١٠ جنيهات للصدقة: وزّعها على ثلاث جهات واشرح السبب.', 'You have £10 for charity: share it between three causes and explain why.'] },
      { n: ['مرصد القمر', 'Moon diary'], s: 'science', d: ['ارسم القمر كل ليلة لمدة أسبوع. ماذا تلاحظ؟ ومتى يبدأ الشهر الهجري؟', 'Draw the Moon every night for a week. What do you notice? When does the Hijri month start?'] }
    ],
    rec: [
      { n: ['صيد الأرقام', 'Number hunt'], s: 'maths', d: ['ابحث في البيت عن الأرقام من ١ إلى ١٠ (على الساعة، الكتب، الأبواب…).', 'Hunt for the numbers 1 to 10 around the house (on clocks, books, doors…).'] },
      { n: ['صيد الأصوات', 'Sound hunt'], s: 'phonics', d: ['اختر صوتًا (مثل s) واجمع ٥ أشياء تبدأ به.', 'Choose a sound (like s) and collect 5 things that start with it.'] },
      { n: ['عجين الحروف', 'Play-dough letters'], s: 'arabic', d: ['شكّل حرفك بالصلصال: حرف من اسمك بالعربي والإنجليزي.', 'Make letters from play-dough: a letter of your name in Arabic and English.'] },
      { n: ['يغطس أم يطفو؟', 'Sink or float?'], s: 'world', d: ['حوض ماء وأشياء من البيت: خمّن أولًا ثم جرّب.', 'A bowl of water and things from home: guess first, then test.'] },
      { n: ['زراعة بذرة', 'Plant a seed'], s: 'world', d: ['ازرع حبة فول في قطن مبلل وراقبها كل يوم. سبحان الله الذي يُخرج الحي!', 'Grow a bean in wet cotton wool and watch it every day. SubhanAllah!'] },
      { n: ['الأشكال في البيت', 'Shape detective'], s: 'maths', d: ['ابحث عن دائرة ومربع ومثلث في البيت، وصوّرها أو ارسمها.', 'Find a circle, a square and a triangle at home and draw them.'] },
      { n: ['قفز وعدّ', 'Hop and count'], s: 'move', d: ['اقفز وعدّ حتى ٢٠، ثم عدّ إلى الخلف من ١٠.', 'Hop and count to 20, then count back from 10.'] },
      { n: ['ترتيب السفرة', 'Set the table'], s: 'maths', d: ['ضع صحنًا وملعقة لكل فرد في الأسرة: كم نحتاج؟', 'Put a plate and a spoon for everyone in the family: how many do we need?'] },
      { n: ['مسجد من المكعبات', 'Block mosque'], s: 'art', d: ['ابنِ مسجدًا بالمكعبات له قبة ومئذنة، وعدّ المكعبات.', 'Build a mosque with blocks, with a dome and a minaret, and count the blocks.'] }
    ],
    nur: [
      { n: ['فرز الجوارب', 'Sock sorting'], s: 'maths', d: ['نفرز الجوارب حسب اللون ونبحث عن الأزواج.', 'Sort socks by colour and find the pairs.'] },
      { n: ['صندوق الإحساس', 'Feely box'], s: 'world', d: ['ضع أشياء في كيس: ناعم أم خشن؟ كبير أم صغير؟', 'Put things in a bag: soft or rough? Big or small?'] },
      { n: ['رسم بالأصابع', 'Finger painting'], s: 'art', d: ['ألوان وأصابع: ارسم الشمس والشجرة.', 'Paint the sun and a tree with your fingers.'] },
      { n: ['نعدّ الدرج', 'Counting stairs'], s: 'maths', d: ['نعدّ الدرجات ونحن نصعد: ١، ٢، ٣…', 'Count the stairs as we climb: 1, 2, 3…'] },
      { n: ['حديقة الطبيعة', 'Nature walk'], s: 'world', d: ['نزهة نجمع فيها ورقة وحجرًا وريشة، ونقول: سبحان الله.', 'A walk to collect a leaf, a stone and a feather, saying SubhanAllah.'] },
      { n: ['برج المكعبات', 'Block tower'], s: 'play', d: ['نبني برجًا من ٥ مكعبات ونعدّها.', 'Build a tower of 5 blocks and count them.'] },
      { n: ['نحن نطبخ', 'Little chef'], s: 'world', d: ['يساعد في غسل الخضار وتقليب العجين.', 'Help wash vegetables and stir the mixture.'] }
    ],
    rhyme: [
      { n: ['Twinkle Twinkle Little Star', 'Twinkle Twinkle Little Star'], s: 'reading', d: ['ننشدها بحركات اليدين، ثم نتذكر: الله خلق النجوم.', 'Sing it with hand actions, then remember: Allah made the stars.'] },
      { n: ['Heads, Shoulders, Knees and Toes', 'Heads, Shoulders, Knees and Toes'], s: 'move', d: ['نلمس أجزاء الجسم بالإنجليزية ثم بالعربية: رأس، كتف، ركبة، أصابع.', 'Touch your body parts in English, then in Arabic.'] },
      { n: ['أنشودة الحروف العربية', 'Arabic alphabet song'], s: 'arabic', d: ['أنشودة أ ب ت ث مع التصفيق.', 'The alif-ba-ta song with clapping.'] },
      { n: ['Old MacDonald Had a Farm', 'Old MacDonald Had a Farm'], s: 'world', d: ['نقلّد أصوات الحيوانات.', 'Copy the animal sounds.'] },
      { n: ['Five Little Ducks', 'Five Little Ducks'], s: 'maths', d: ['نعدّ إلى الخلف بالأصابع من ٥ إلى ١.', 'Count back on your fingers from 5 to 1.'] },
      { n: ['طلع البدر علينا', 'Tala‘al Badru ‘Alayna'], s: 'islam', d: ['ونحكي باختصار كيف فرح أهل المدينة بالنبي ﷺ.', 'And tell briefly how the people of Madinah welcomed the Prophet ﷺ.'] }
    ],
    nurIslam: [
      { n: ['بسم الله', 'Bismillah'], s: 'islam', d: ['نقول «بسم الله» قبل الأكل واللبس والخروج اليوم.', "Say «Bismillah» before eating, dressing and going out today."] },
      { n: ['الحمد لله', 'Alhamdulillah'], s: 'islam', d: ['نقول «الحمد لله» بعد الأكل وعند الفرح.', 'Say «Alhamdulillah» after eating and when happy.'] },
      { n: ['السلام عليكم', 'Assalamu alaykum'], s: 'islam', d: ['نسلّم على كل من في البيت ونبتسم.', 'Greet everyone at home with salam and a smile.'] },
      { n: ['لا إله إلا الله', 'La ilaha illallah'], s: 'islam', d: ['نردّدها معًا ٣ مرات ونرفع إصبع التوحيد.', 'Say it together 3 times, raising the finger of tawhid.'] },
      { n: ['اليد اليمنى', 'The right hand'], s: 'islam', d: ['نأكل ونشرب باليمين، ونلبس الحذاء باليمين أولًا.', 'Eat and drink with the right hand, and put the right shoe on first.'] }
    ]
  };

  /* كلمات المعلّم: تشجيع على الجهد قبل النتيجة */
  SC.PRAISE = {
    top: [['ما شاء الله تبارك الله! عمل متقن، والله يحب إذا عمل أحدكم عملًا أن يتقنه.', 'Ma sha Allah! Excellent work — Allah loves it when we do things well.'], ['رائع! هذا ثمرة تدريبك، استمر.', 'Brilliant! That is what practice does. Keep going.'], ['أحسنت يا بطل! أنت تكبر في العلم كل يوم.', 'Well done, champion! You grow in knowledge every day.']],
    good: [['أحسنت! أخطاؤك القليلة هي دروس الغد.', 'Well done! Your few mistakes are tomorrow’s lessons.'], ['عمل جميل! سنراجع ما فاتك معًا.', 'Good work! We will review what you missed together.'], ['تقدّم واضح، بارك الله فيك.', 'Clear progress — barakAllahu feek.']],
    try: [['أحسنت المحاولة! العقل كالعضلة: يقوى بالتمرين.', 'Great effort! Your brain is like a muscle: it grows with practice.'], ['لا بأس، كل عالم كان مبتدئًا. سنعيدها غدًا وستكون أفضل.', 'That is okay — every scholar was once a beginner. We’ll try again tomorrow.'], ['أنا فخور بصبرك. الخطأ معلّم وليس عيبًا.', 'I’m proud of your patience. Mistakes are teachers, not failures.']]
  };
  SC.DUA_START = ['رَبِّ زِدْنِي عِلْمًا', 'My Lord, increase me in knowledge'];
  SC.DUA_END = ['سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا', 'Glory be to You, we have no knowledge except what You have taught us'];
})();
