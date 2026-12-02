/* Sample school for DEMO mode. Every name here is invented. Dates are worked out from the real calendar
   so the demo always looks current. Nothing in this file is used once the portal is live. */
window.ALH_DEMO = function () {
  const CAL = window.ALH_CAL, pad = n => String(n).padStart(2, '0');
  const d0 = new Date(), today = d0.getFullYear() + '-' + pad(d0.getMonth() + 1) + '-' + pad(d0.getDate());
  const past = CAL.study.filter(d => d <= today), next = CAL.study.find(d => d > today) || CAL.study[CAL.study.length - 1];
  const P = n => past[past.length - 1 - n] || past[0] || CAL.study[0];          // n-th most recent study day
  const o = {};
  const put = (c, id, d) => { (o[c] = o[c] || {})[id] = d; };

  const TEACH = ['Ustadha Maryam', 'Ustadha Maryam', 'Ustadh Yusuf', 'Ustadh Yusuf', 'Ustadha Huda', 'Ustadh Khalid'];
  (window.ALH.starterClasses || []).forEach((c, i) => put('classes', 'c' + (i + 1), { name: c.name, nameAr: c.nameAr, ages: c.ages, order: i + 1, teacher: TEACH[i] || '', room: 'Room ' + (i + 1), liveUrl: '' }));

  put('users', 'demo-parent', { name: 'Amina Rahman', email: 'parent@demo.school', role: 'parent', childIds: ['s1', 's2', 's13'], classIds: [] });
  put('users', 'demo-teacher', { name: 'Ustadha Maryam', email: 'teacher@demo.school', role: 'teacher', childIds: [], classIds: ['c1', 'c2'] });
  put('users', 'demo-admin', { name: 'School Office', email: 'office@demo.school', role: 'admin', childIds: [], classIds: [] });

  const kids = [['s1', 'Zayd Rahman', 'c2', '2017-03-14', 'Amina Rahman'], ['s2', 'Layla Rahman', 'c1', '2020-06-02', 'Amina Rahman'],
    ['s3', 'Ibrahim Saleh', 'c2', '2016-11-21', 'Huda Saleh'], ['s4', 'Maryam Idris', 'c2', '2017-08-05', 'Omar Idris'], ['s5', 'Yusuf Karim', 'c2', '2016-05-30', 'Nadia Karim'],
    ['s6', 'Aisha Noor', 'c1', '2020-01-17', 'Sara Noor'], ['s7', 'Hamza Tariq', 'c1', '2019-09-09', 'Bilal Tariq'], ['s8', 'Safiya Khan', 'c1', '2019-12-25', 'Imran Khan'],
    ['s9', 'Bilal Hassan', 'c4', '2014-04-11', 'Fatima Hassan'], ['s10', 'Noor Ahmed', 'c4', '2014-10-02', 'Khalid Ahmed'], ['s11', 'Khadija Ali', 'c5', '2012-07-19', 'Zainab Ali'], ['s12', 'Adam Malik', 'c6', '2010-02-08', 'Tariq Malik'],
    ['s13', 'Ilyas Rahman', 'c4', '2014-09-01', 'Amina Rahman'], ['s14', 'Sumaya Yusuf', 'c3', '2016-02-13', 'Asma Yusuf'], ['s15', 'Musa Abdi', 'c3', '2016-12-04', 'Hodan Abdi'], ['s16', 'Hafsa Iqbal', 'c5', '2012-03-22', 'Rizwan Iqbal'], ['s17', 'Idris Bello', 'c6', '2010-11-30', 'Kemi Bello']];
  kids.forEach((k, i) => put('students', k[0], { name: k[1], classId: k[2], dob: k[3], parentName: k[4], parentPhone: '07700 9000' + pad(i + 10), parentEmail: k[4] === 'Amina Rahman' ? 'parent@demo.school' : '',
    medical: k[0] === 's1' ? 'Mild asthma — carries a blue inhaler' : 'None', emergencyName: '', emergencyPhone: '', joined: CAL.study[0] }));

  /* lessons: [class, weeksAgo, subject, title, summary, vocab, quiz] */
  const L = [
    ['c2', 0, 'Arabic', 'Colours — الألوان', 'We learned eight colours and how to describe things: “القلم أحمر” — the pen is red. Colours come after the noun in Arabic.',
      [['أحمر', 'aḥmar', 'red'], ['أزرق', 'azraq', 'blue'], ['أخضر', 'akhḍar', 'green'], ['أصفر', 'aṣfar', 'yellow'], ['أبيض', 'abyaḍ', 'white'], ['أسود', 'aswad', 'black'], ['بنّي', 'bunnī', 'brown'], ['برتقالي', 'burtuqālī', 'orange']],
      [['What colour is أخضر?', 'green', 'red', 'blue'], ['How do you say “blue”?', 'أزرق', 'أصفر', 'أسود'], ['“القلم أحمر” means…', 'The pen is red', 'The book is red', 'The pen is blue'], ['Which word means “white”?', 'أبيض', 'أسود', 'بنّي']]],
    ['c2', 0, 'Skills for Life', 'Speaking with confidence', 'Stand tall, look at your listener, speak slowly. Everyone introduced themselves to the class in thirty seconds.',
      [], [['What should you do with your eyes when speaking?', 'Look at your listener', 'Look at the floor', 'Close them'], ['Speaking slowly helps people…', 'understand you', 'get bored', 'leave']]],
    ['c2', 1, 'Arabic', 'My family — عائلتي', 'Family words and “هذا / هذه” (this is…). Practise by introducing your family at dinner tonight!',
      [['أب', 'ab', 'father'], ['أم', 'umm', 'mother'], ['أخ', 'akh', 'brother'], ['أخت', 'ukht', 'sister'], ['جدّ', 'jadd', 'grandfather'], ['جدّة', 'jaddah', 'grandmother']],
      [['أخت means…', 'sister', 'brother', 'mother'], ['How do you say “father”?', 'أب', 'أم', 'جدّ'], ['“هذه أمي” means…', 'This is my mother', 'This is my sister', 'This is my father']]],
    ['c2', 1, 'Islamic Studies', 'The five pillars of Islam', 'Shahādah, ṣalāh, zakāh, ṣawm and ḥajj — and why each one matters in a Muslim’s life.',
      [['الشهادة', 'ash-shahādah', 'testimony of faith'], ['الصلاة', 'aṣ-ṣalāh', 'prayer'], ['الزكاة', 'az-zakāh', 'charity'], ['الصوم', 'aṣ-ṣawm', 'fasting'], ['الحج', 'al-ḥajj', 'pilgrimage']],
      [['How many pillars does Islam have?', 'Five', 'Three', 'Seven'], ['Which pillar is fasting in Ramadan?', 'Ṣawm', 'Zakāh', 'Ḥajj'], ['How many daily prayers are there?', 'Five', 'Two', 'Four']]],
    ['c2', 2, 'Business Skills', 'Needs and wants', 'A need is something we must have; a want is something nice to have. A good business solves a real need — honestly.',
      [], [['Which of these is a need?', 'Water', 'A games console', 'Sweets'], ['A good business…', 'solves a real problem', 'tricks its customers', 'hides its prices']]],
    ['c2', 2, 'Survival Skills', 'Calling for help', 'When to call 999, what to say, and how to stay calm: where you are, what happened, who is hurt.',
      [], [['Which number do you call in an emergency in the UK?', '999', '123', '555'], ['What is the first thing to tell the operator?', 'Where you are', 'Your favourite colour', 'Your school']]],
    ['c1', 0, 'Arabic', 'Letters أ ب ت ث', 'The first four letters, their sounds, and a word for each: أسد، بيت، تفاح، ثعلب.',
      [['أسد', 'asad', 'lion'], ['بيت', 'bayt', 'house'], ['تفاح', 'tuffāḥ', 'apple'], ['ثعلب', 'thaʿlab', 'fox']],
      [['Which word starts with ب?', 'بيت', 'أسد', 'تفاح'], ['أسد is a…', 'lion', 'fox', 'house'], ['Which letter makes the “t” sound?', 'ت', 'ب', 'ث']]],
    ['c4', 0, 'Arabic', 'In the market — في السوق', 'Shopping words and how to ask “بكم هذا؟” — how much is this? We role-played buying fruit.',
      [['سوق', 'sūq', 'market'], ['بكم؟', 'bikam?', 'how much?'], ['رخيص', 'rakhīṣ', 'cheap'], ['غالٍ', 'ghālin', 'expensive'], ['أريد', 'urīd', 'I want']],
      [['“بكم هذا؟” means…', 'How much is this?', 'Where is this?', 'What is this?'], ['رخيص means…', 'cheap', 'expensive', 'market'], ['How do you say “I want”?', 'أريد', 'سوق', 'غالٍ']]],
    ['c4', 0, 'Business Skills', 'Pricing a product', 'Cost + fair profit = price. Teams priced homemade bookmarks and explained their choice.',
      [], [['A fair price must cover…', 'the cost and a fair profit', 'only the cost', 'whatever people will pay']]],
    ['c1', 1, 'Islamic Studies', 'Saying Bismillāh', 'We say “Bismillāh” before we eat, drink and start anything good.',
      [['بسم الله', 'bismillāh', 'in the name of Allah'], ['الحمد لله', 'al-ḥamdu lillāh', 'all praise is for Allah']],
      [['What do we say before eating?', 'Bismillāh', 'Goodbye', 'Nothing'], ['What do we say after eating?', 'Al-ḥamdu lillāh', 'Bismillāh', 'Hello']]],
    ['c2', 0, 'Tafakkur', 'Look closely: the honeybee', 'We reflected on “and your Lord inspired the bee…” (an-Naḥl 68) and asked: what can a tiny bee teach us about teamwork and order?',
      [['تفكّر', 'tafakkur', 'reflection'], ['نحلة', 'naḥlah', 'bee'], ['سؤال', 'suʾāl', 'question']],
      [['Tafakkur means…', 'thinking and reflecting', 'running fast', 'sleeping'], ['Bees work…', 'together as a team', 'always alone', 'only at night']]],
    ['c4', 0, 'Tafakkur', 'Fact or opinion?', 'How to tell a fact from an opinion, and why a careful thinker checks before believing or sharing.',
      [], [['“Manchester is in England” is a…', 'fact', 'opinion', 'guess'], ['Before sharing news, a good thinker…', 'checks it is true', 'shares it quickly', 'adds to it']]]
  ];
  L.forEach((l, i) => put('lessons', 'l' + (i + 1), { classId: l[0], date: P(l[1]), subject: l[2], title: l[3], summary: l[4], videoUrl: '', resources: [],
    vocab: l[5].map(v => ({ ar: v[0], tr: v[1], en: v[2] })), quiz: l[6].map(q => ({ q: q[0], options: [q[1], q[2], q[3]], answer: 0 })), author: 'Ustadha Maryam' }));

  [['h1', 'c2', 'Arabic', 'Colour hunt', 'Find five things at home and write a sentence for each, e.g. “الباب بنّي”. Bring your sheet on Sunday or type the sentences here.', next, 10],
   ['h2', 'c2', 'Islamic Studies', 'Five pillars poster', 'Draw a poster of the five pillars with one sentence about each.', P(0), 10],
   ['h3', 'c2', 'Arabic', 'Family tree', 'Draw your family tree and label it in Arabic.', P(1), 10],
   ['h4', 'c1', 'Arabic', 'Trace أ ب ت ث', 'Trace each letter five times and colour the pictures on the worksheet.', next, 5],
   ['h6', 'c4', 'Arabic', 'Shopping list', 'Write a shopping list of six items in Arabic and the question you would ask the shopkeeper.', next, 10],
   ['h7', 'c2', 'Tafakkur', 'Three questions about nature', 'Go outside (or look out of the window) and write three “why” or “how” questions about something Allah created.', next, 10],
   ['h5', 'c1', 'Islamic Studies', 'Bismillāh chart', 'Tick the chart each time you remember to say Bismillāh before eating this week.', P(0), 5]]
    .forEach(h => put('homework', h[0], { classId: h[1], subject: h[2], title: h[3], details: h[4], due: h[5], outOf: h[6], set: P(1) }));

  put('submissions', 'h2_s1', { homeworkId: 'h2', studentId: 's1', classId: 'c2', text: 'Poster finished — handed in on Sunday.', link: '', submittedAt: P(0) + 'T18:20:00', mark: 9, feedback: 'Beautiful, clear poster, Zayd. Next time add the Arabic name for each pillar. ⭐', status: 'marked' });
  put('submissions', 'h3_s1', { homeworkId: 'h3', studentId: 's1', classId: 'c2', text: 'أبي، أمي، أختي ليلى، جدّي، جدّتي', link: '', submittedAt: P(1) + 'T17:05:00', mark: 10, feedback: 'Excellent — every word spelled correctly!', status: 'marked' });
  put('submissions', 'h2_s3', { homeworkId: 'h2', studentId: 's3', classId: 'c2', text: 'Here is my poster.', link: '', submittedAt: P(0) + 'T19:00:00', status: 'submitted' });
  put('submissions', 'h2_s4', { homeworkId: 'h2', studentId: 's4', classId: 'c2', text: 'I wrote about salah and zakah the most.', link: '', submittedAt: P(0) + 'T20:10:00', status: 'submitted' });
  put('submissions', 'h5_s2', { homeworkId: 'h5', studentId: 's2', classId: 'c1', text: 'Layla ticked 12 boxes this week!', link: '', submittedAt: P(0) + 'T16:00:00', mark: 5, feedback: 'Mā shā’ Allāh, well done Layla!', status: 'marked' });

  past.forEach((d, wi) => kids.forEach((k, si) => {
    const r = (wi * 7 + si * 13) % 17, status = r === 3 ? 'absent' : r === 8 ? 'late' : r === 12 ? 'authorised' : 'present';
    put('attendance', d + '_' + k[0], { date: d, studentId: k[0], classId: k[2], status, note: status === 'authorised' ? 'Parent reported: unwell' : '' });
  }));

  const pr = (id, s, c, type, subject, title, score, outOf, note, date) => put('progress', id, { studentId: s, classId: c, type, subject, title, score, outOf, note, date, by: 'Ustadha Maryam' });
  pr('p1', 's1', 'c2', 'assessment', 'Arabic', 'Half-term reading check', 17, 20, 'Reads short words confidently; working on long vowels.', P(3));
  pr('p2', 's1', 'c2', 'assessment', 'Islamic Studies', 'Pillars of Islam quiz', 9, 10, '', P(1));
  pr('p3', 's1', 'c2', 'quran', 'Qur’an', 'Sūrat al-Fīl', 5, 5, 'Āyāt 1–5 memorised. Revise Sūrat Quraysh.', P(0));
  pr('p4', 's1', 'c2', 'quran', 'Qur’an', 'Sūrat Quraysh', 4, 5, 'Āyāt 1–4. Small slip in āyah 2.', P(1));
  pr('p5', 's1', 'c2', 'merit', 'Character', 'Helped a new classmate find his way', 5, null, '', P(0));
  pr('p6', 's1', 'c2', 'merit', 'Arabic', 'Great effort in conversation', 3, null, '', P(2));
  pr('p7', 's2', 'c1', 'quran', 'Qur’an', 'Sūrat al-Ikhlāṣ', 5, 5, 'Whole sūrah, beautifully recited.', P(0));
  pr('p8', 's2', 'c1', 'merit', 'Character', 'Shared her colours with a friend', 3, null, '', P(1));
  pr('p9', 's2', 'c1', 'assessment', 'Arabic', 'Letter sounds check', 8, 10, 'Knows أ to خ. Practise ج ح خ.', P(2));
  pr('p10', 's1', 'c2', 'quiz', 'Arabic', 'My family — عائلتي', 3, 3, '', P(1));
  pr('p12', 's13', 'c4', 'quran', 'Qur’an', 'Sūrat al-Mulk 1–10', 4, 5, 'Strong memorisation. Work on madd in āyah 3.', P(0));
  pr('p13', 's13', 'c4', 'merit', 'Business Skills', 'Best pitch in the bookmark challenge', 5, null, '', P(0));
  pr('p11', 's3', 'c2', 'merit', 'Skills for Life', 'Confident introduction', 3, null, '', P(0));

  [['s1', 190, 190, 'paid'], ['s2', 190, 95, 'part-paid'], ['s3', 190, 0, 'due'], ['s4', 190, 190, 'paid'], ['s6', 190, 0, 'due']]
    .concat([['s13', 190, 0, 'due']]).forEach((f, i) => put('fees', 'f' + (i + 1), { studentId: f[0], classId: (o.students[f[0]] || {}).classId || '', term: 'Autumn 2026', amount: f[1], paid: f[2], due: P(5), status: f[3], note: f[0] === 's2' ? 'Sibling discount applied to the spring term.' : '', claimed: f[0] === 's6' ? P(0) : '', claimNote: f[0] === 's6' ? 'Bank transfer on Sunday evening' : '' }));

  put('messages', 'm1', { studentId: 's1', classId: 'c2', fromUid: 'demo-teacher', fromName: 'Ustadha Maryam', fromRole: 'teacher', text: 'As-salāmu ʿalaykum. Zayd did wonderfully in conversation today — please keep practising the colour words at home.', at: P(0) + 'T16:10:00' });
  put('messages', 'm3', { studentId: 's13', classId: 'c4', fromUid: 'demo-teacher', fromName: 'Ustadh Yusuf', fromRole: 'teacher', text: 'Ilyas gave the best pitch in our business challenge today — please ask him about it!', at: P(0) + 'T16:30:00' });
  put('messages', 'm2', { studentId: 's1', classId: 'c2', fromUid: 'demo-parent', fromName: 'Amina Rahman', fromRole: 'parent', text: 'Wa ʿalaykum as-salām, jazākillāhu khayran! We will. Is there a worksheet for the colour hunt?', at: P(0) + 'T19:42:00' });

  const hol = CAL.holidays.find(d => d >= today);
  if (hol) put('announcements', 'a0', { title: 'No school on ' + new Date(hol + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), body: 'A reminder that there is no school on this date. Lessons and homework stay open in the portal — a good week to catch up!', audience: 'all', date: today, author: 'School Office' });
  put('announcements', 'a1', { title: 'Welcome to the new portal', body: 'You can now see attendance, homework, lesson recaps and messages in one place. Tap “Student view” to let your child learn on their own page.', audience: 'all', date: P(1), author: 'School Office' });
  put('announcements', 'a2', { title: 'Explorers: bring a coloured object', body: 'Please bring one small coloured object from home on Sunday for our Arabic colours game.', audience: 'c2', date: P(0), author: 'Ustadha Maryam' });

  /* reading clubs + books (stories written for this demo) */
  put('clubs', 'k1', { name: 'Young Readers', nameAr: 'القرّاء الصغار', description: 'Short picture stories to read with a grown-up. One story a week!', classIds: ['c1', 'c2'], leader: 'Ustadha Maryam', order: 1 });
  put('clubs', 'k2', { name: 'Arabic Story Club', nameAr: 'نادي القصة العربية', description: 'Simple Arabic stories to build reading fluency. Read aloud, then answer the questions.', classIds: ['c2', 'c3', 'c4'], leader: 'Ustadh Yusuf', order: 2 });
  put('clubs', 'k3', { name: 'Book Circle', nameAr: 'حلقة الكتاب', description: 'Longer reads and discussion for older students. Bring your thoughts on Sunday.', classIds: ['c4', 'c5', 'c6'], leader: 'Ustadha Huda', order: 3 });
  const book = (id, club, title, author, language, level, emoji, color, desc, pages) => put('books', id, { clubId: club, title, author, language, level, emoji, color, description: desc, pages, url: '', filePath: '', addedBy: 'Ustadha Maryam', addedAt: P(2) });
  book('b1', 'k1', 'The Lost Kite', 'Alhadarah Academy', 'English', 'Starter', '🪁', '#d9f2d9', 'Adam loses his kite — and finds a friend.', [
    'Adam had a red kite. On a windy day he ran up the hill with his little sister, Sara.',
    'The wind pulled and pulled. “Hold on!” said Sara. But the string slipped, and the kite flew away over the trees.',
    'Adam felt sad. Then he remembered what his mum says: “Say Bismillāh, and try again.”',
    'They walked to the park. An old man was holding a red kite. “Is this yours?” he smiled.',
    '“Jazāk Allāhu khayran!” said Adam. The next Sunday, Adam and Sara shared their kite with the old man’s grandson. The end.']);
  book('b2', 'k1', 'Huda Shares Her Dates', 'Alhadarah Academy', 'English', 'Starter', '🌴', '#f6ecd4', 'A short story about sharing at iftar.', [
    'It was Ramadan. Huda had a little box of sweet dates.',
    'At the masjid she saw a boy sitting alone. He had nothing to break his fast.',
    'Huda remembered the Prophet ﷺ loved sharing. She gave him half of her dates.',
    'The boy smiled. Huda smiled too. Sharing made the dates taste even sweeter. The end.']);
  book('b3', 'k2', 'قطة سلمى', 'أكاديمية الحضارة', 'Arabic', 'Level 1', '🐱', '#efe9f6', 'قصة قصيرة بكلمات سهلة عن الرحمة بالحيوان.', [
    'عِنْدَ سَلْمَى قِطَّةٌ صَغِيرَةٌ. اِسْمُهَا لُؤْلُؤَة.',
    'لُؤْلُؤَةُ بَيْضَاءُ. لَهَا عَيْنَانِ زَرْقَاوَانِ.',
    'تُعْطِي سَلْمَى القِطَّةَ مَاءً وَطَعَامًا كُلَّ يَوْمٍ.',
    'قَالَتْ أُمُّ سَلْمَى: «الرَّحْمَةُ بِالحَيَوَانِ يُحِبُّهَا اللهُ».',
    'فَرِحَتْ سَلْمَى، وَنَامَتْ لُؤْلُؤَةُ فِي حِضْنِهَا. النِّهَايَة.']);
  book('b4', 'k2', 'في السوق', 'أكاديمية الحضارة', 'Arabic', 'Level 2', '🍊', '#fdf0d0', 'يذهب عمر مع أبيه إلى السوق — قصة تراجع كلمات الدرس.', [
    'ذَهَبَ عُمَرُ مَعَ أَبِيهِ إِلَى السُّوقِ يَوْمَ السَّبْتِ.',
    'رَأَى عُمَرُ تُفَّاحًا أَحْمَرَ وَبُرْتُقَالًا وَمَوْزًا.',
    'سَأَلَ عُمَرُ البَائِعَ: «بِكَمْ هَذَا التُّفَّاحُ؟» قَالَ البَائِعُ: «بِثَلَاثَةِ جُنَيْهَاتٍ».',
    'قَالَ عُمَرُ: «أُرِيدُ كِيلُو، مِنْ فَضْلِكَ». وَشَكَرَ البَائِعَ.',
    'فِي البَيْتِ أَكَلَتِ العَائِلَةُ التُّفَّاحَ وَقَالُوا: الحَمْدُ للهِ. النِّهَايَة.']);
  book('b5', 'k3', 'The Honest Trader', 'Alhadarah Academy', 'English', 'Level 3', '⚖️', '#d9cdea', 'A market trader faces a choice between profit and honesty.', [
    'Yusuf sold apples in the busy market of his town. Every morning he chose the best fruit and placed it at the front of his stall.',
    'One day a rich traveller wanted to buy the whole box. “Are they all as good as the ones on top?” he asked.',
    'Yusuf hesitated. Some apples at the bottom were bruised. He could stay quiet and earn far more than usual.',
    'He remembered the hadith: “Whoever cheats is not one of us.” He tipped the box over and showed the traveller every apple.',
    'The traveller paid a fair price for the good apples — and came back every month for years, bringing his friends with him.',
    'Think about it: what did honesty cost Yusuf that day, and what did it earn him in the end? Bring your answer to Book Circle.']);
  put('reading', 'b1_s2', { studentId: 's2', classId: 'c1', bookId: 'b1', clubId: 'k1', status: 'finished', page: 5, pages: 5, rating: 5, review: 'I liked when they found the kite!', date: P(0), minutes: 10 });
  put('reading', 'b3_s1', { studentId: 's1', classId: 'c2', bookId: 'b3', clubId: 'k2', status: 'reading', page: 3, pages: 5, rating: 0, review: '', date: P(0), minutes: 15 });
  put('reading', 'b1_s1', { studentId: 's1', classId: 'c2', bookId: 'b1', clubId: 'k1', status: 'finished', page: 5, pages: 5, rating: 4, review: '', date: P(1), minutes: 8 });
  put('reading', 'b5_s13', { studentId: 's13', classId: 'c4', bookId: 'b5', clubId: 'k3', status: 'finished', page: 6, pages: 6, rating: 5, review: 'Honesty cost him money that day but earned him trust.', date: P(0), minutes: 12 });

  /* child details filled in by the demo parent (Zayd complete, Ilyas partly) */
  put('profiles', 's1', { studentId: 's1', classId: 'c2', legalName: 'Zayd Rahman', preferredName: '', dob: (o.students.s1 || {}).dob || '', sex: 'Male', firstLanguage: 'English', otherLanguages: 'Arabic (some), Bengali', mainSchool: 'Example Primary School', yearGroup: 'Year 3',
    address: '1 Example Road\nManchester', postcode: 'M00 0AA', p1Name: 'Amina Rahman', p1Relation: 'Mother', p1Phone: '07700 900010', p1Email: 'parent@demo.school', p1PR: 'Yes', p2Name: 'Tariq Rahman', p2Relation: 'Father', p2Phone: '07700 900011', p2Email: '', p2PR: 'Yes',
    e1Name: 'Khadija Ali', e1Relation: 'Aunt', e1Phone: '07700 900012', e2Name: '', e2Relation: '', e2Phone: '', collectors: 'Amina Rahman (mother), Tariq Rahman (father), Khadija Ali (aunt)', collectPassword: 'kite', walkHome: 'No', courtOrder: '',
    gpName: 'Example Medical Practice', gpPhone: '0161 000 0000', conditions: 'Mild asthma — blue inhaler in his bag', allergies: 'Peanuts', allergyLevel: 'Severe — carries an adrenaline auto-injector (EpiPen)', medication: 'Salbutamol inhaler when needed', dietary: 'No nuts', send: '', otherNeeds: '',
    cPhotoInternal: 'Yes', cPhotoWeb: 'Yes', cPhotoSocial: 'No', cFirstAid: 'Yes', cEmergency: 'Yes', cTrips: 'Yes', cData: 'Yes', signedName: 'Amina Rahman', updatedAt: P(1) + 'T20:00:00', updatedBy: 'Amina Rahman', byUid: 'demo-parent' });
  put('profiles', 's13', { studentId: 's13', classId: 'c4', legalName: 'Ilyas Rahman', dob: (o.students.s13 || {}).dob || '', sex: 'Male', p1Name: 'Amina Rahman', p1Phone: '07700 900010', updatedAt: P(2) + 'T20:00:00', updatedBy: 'Amina Rahman', byUid: 'demo-parent' });

  /* a form sent to parents, with one reply */
  put('forms', 'fm1', { title: 'Trip consent: Science & Industry Museum', intro: 'Pioneers, Leaders and Scholars will visit the Science and Industry Museum after the spring holiday. The trip is free; we leave at 11:00 and return by 15:00.', audience: 'all', due: next, questions: [{ q: 'May your child take part?', choices: ['Yes', 'No'] }, { q: 'Emergency phone number on the day', choices: [] }, { q: 'Anything we should know (medical, dietary)?', choices: [], required: false }], sign: true, status: 'open', date: P(0), author: 'School Office' });
  put('formResponses', 'fm1_s2', { formId: 'fm1', studentId: 's2', classId: 'c1', answers: ['Yes', '07700 900456', 'No nuts please'], signedName: 'Amina Rahman', byUid: 'demo-parent', byName: 'Amina Rahman', at: P(0) + 'T20:05:00' });

  put('applications', 'ap1', { kind: 'Enrolment application', childName: 'Sumayyah Farah', dob: '2018-05-12', arabicLevel: 'Understands, cannot read', parentName: 'Hodan Farah', phone: '07700 900123', email: 'hodan@example.com', medical: 'none', consentData: 'yes', createdAt: today + 'T09:15:00', status: 'new' });
  return o;
};
