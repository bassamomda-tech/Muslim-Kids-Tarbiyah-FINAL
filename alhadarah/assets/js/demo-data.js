/* Sample school for DEMO mode. Every name here is invented. Dates are worked out from the real calendar
   so the demo always looks current. Nothing in this file is used once the portal is live. */
window.ALH_DEMO = function () {
  const CAL = window.ALH_CAL, pad = n => String(n).padStart(2, '0');
  const d0 = new Date(), today = d0.getFullYear() + '-' + pad(d0.getMonth() + 1) + '-' + pad(d0.getDate());
  const past = CAL.study.filter(d => d <= today), next = CAL.study.find(d => d > today) || CAL.study[CAL.study.length - 1];
  const P = n => past[past.length - 1 - n] || past[0] || CAL.study[0];          // n-th most recent study day
  const o = {};
  const put = (c, id, d) => { (o[c] = o[c] || {})[id] = d; };

  [['c1', 'Buds', 'البراعم', '5–7', 'Ustadha Maryam', 'Room 1'], ['c2', 'Explorers', 'المستكشفون', '8–10', 'Ustadha Maryam', 'Room 2'],
   ['c3', 'Pioneers', 'الروّاد', '11–13', 'Ustadh Yusuf', 'Room 3'], ['c4', 'Leaders', 'القادة', '14–16', 'Ustadh Yusuf', 'Hall']]
    .forEach(c => put('classes', c[0], { name: c[1], nameAr: c[2], ages: c[3], teacher: c[4], room: c[5], liveUrl: '' }));

  put('users', 'demo-parent', { name: 'Amina Rahman', email: 'parent@demo.school', role: 'parent', childIds: ['s1', 's2'], classIds: [] });
  put('users', 'demo-teacher', { name: 'Ustadha Maryam', email: 'teacher@demo.school', role: 'teacher', childIds: [], classIds: ['c1', 'c2'] });
  put('users', 'demo-admin', { name: 'School Office', email: 'office@demo.school', role: 'admin', childIds: [], classIds: [] });

  const kids = [['s1', 'Zayd Rahman', 'c2', '2017-03-14', 'Amina Rahman'], ['s2', 'Layla Rahman', 'c1', '2020-06-02', 'Amina Rahman'],
    ['s3', 'Ibrahim Saleh', 'c2', '2016-11-21', 'Huda Saleh'], ['s4', 'Maryam Idris', 'c2', '2017-08-05', 'Omar Idris'], ['s5', 'Yusuf Karim', 'c2', '2016-05-30', 'Nadia Karim'],
    ['s6', 'Aisha Noor', 'c1', '2020-01-17', 'Sara Noor'], ['s7', 'Hamza Tariq', 'c1', '2019-09-09', 'Bilal Tariq'], ['s8', 'Safiya Khan', 'c1', '2019-12-25', 'Imran Khan'],
    ['s9', 'Bilal Hassan', 'c3', '2014-04-11', 'Fatima Hassan'], ['s10', 'Noor Ahmed', 'c3', '2013-10-02', 'Khalid Ahmed'], ['s11', 'Khadija Ali', 'c4', '2011-07-19', 'Zainab Ali'], ['s12', 'Adam Malik', 'c4', '2010-02-08', 'Tariq Malik']];
  kids.forEach((k, i) => put('students', k[0], { name: k[1], classId: k[2], dob: k[3], parentName: k[4], parentPhone: '07700 9000' + pad(i + 10), parentEmail: i < 2 ? 'parent@demo.school' : '',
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
    ['c1', 1, 'Islamic Studies', 'Saying Bismillāh', 'We say “Bismillāh” before we eat, drink and start anything good.',
      [['بسم الله', 'bismillāh', 'in the name of Allah'], ['الحمد لله', 'al-ḥamdu lillāh', 'all praise is for Allah']],
      [['What do we say before eating?', 'Bismillāh', 'Goodbye', 'Nothing'], ['What do we say after eating?', 'Al-ḥamdu lillāh', 'Bismillāh', 'Hello']]]
  ];
  L.forEach((l, i) => put('lessons', 'l' + (i + 1), { classId: l[0], date: P(l[1]), subject: l[2], title: l[3], summary: l[4], videoUrl: '', resources: [],
    vocab: l[5].map(v => ({ ar: v[0], tr: v[1], en: v[2] })), quiz: l[6].map(q => ({ q: q[0], options: [q[1], q[2], q[3]], answer: 0 })), author: 'Ustadha Maryam' }));

  [['h1', 'c2', 'Arabic', 'Colour hunt', 'Find five things at home and write a sentence for each, e.g. “الباب بنّي”. Bring your sheet on Sunday or type the sentences here.', next, 10],
   ['h2', 'c2', 'Islamic Studies', 'Five pillars poster', 'Draw a poster of the five pillars with one sentence about each.', P(0), 10],
   ['h3', 'c2', 'Arabic', 'Family tree', 'Draw your family tree and label it in Arabic.', P(1), 10],
   ['h4', 'c1', 'Arabic', 'Trace أ ب ت ث', 'Trace each letter five times and colour the pictures on the worksheet.', next, 5],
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
  pr('p11', 's3', 'c2', 'merit', 'Skills for Life', 'Confident introduction', 3, null, '', P(0));

  [['s1', 190, 190, 'paid'], ['s2', 190, 95, 'part-paid'], ['s3', 190, 0, 'due'], ['s4', 190, 190, 'paid'], ['s6', 190, 0, 'due']]
    .forEach((f, i) => put('fees', 'f' + (i + 1), { studentId: f[0], term: 'Autumn 2026', amount: f[1], paid: f[2], due: P(5), status: f[3], note: f[0] === 's2' ? 'Sibling discount applied to the spring term.' : '' }));

  put('messages', 'm1', { studentId: 's1', classId: 'c2', fromUid: 'demo-teacher', fromName: 'Ustadha Maryam', fromRole: 'teacher', text: 'As-salāmu ʿalaykum. Zayd did wonderfully in conversation today — please keep practising the colour words at home.', at: P(0) + 'T16:10:00' });
  put('messages', 'm2', { studentId: 's1', classId: 'c2', fromUid: 'demo-parent', fromName: 'Amina Rahman', fromRole: 'parent', text: 'Wa ʿalaykum as-salām, jazākillāhu khayran! We will. Is there a worksheet for the colour hunt?', at: P(0) + 'T19:42:00' });

  const hol = CAL.holidays.find(d => d >= today);
  if (hol) put('announcements', 'a0', { title: 'No school on ' + new Date(hol + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), body: 'A reminder that there is no school on this date. Lessons and homework stay open in the portal — a good week to catch up!', audience: 'all', date: today, author: 'School Office' });
  put('announcements', 'a1', { title: 'Welcome to the new portal', body: 'You can now see attendance, homework, lesson recaps and messages in one place. Tap “Student view” to let your child learn on their own page.', audience: 'all', date: P(1), author: 'School Office' });
  put('announcements', 'a2', { title: 'Explorers: bring a coloured object', body: 'Please bring one small coloured object from home on Sunday for our Arabic colours game.', audience: 'c2', date: P(0), author: 'Ustadha Maryam' });

  put('applications', 'ap1', { kind: 'Enrolment application', childName: 'Sumayyah Farah', dob: '2018-05-12', arabicLevel: 'Understands, cannot read', parentName: 'Hodan Farah', phone: '07700 900123', email: 'hodan@example.com', medical: 'none', consentData: 'yes', createdAt: today + 'T09:15:00', status: 'new' });
  return o;
};
