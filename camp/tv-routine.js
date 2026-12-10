/* معسكر القادة — «جدول الأبطال»: يوم كل طفل حسب مرحلته (Year 4 / Reception / Nursery)، أيام المدرسة والعطلة،
   مع برامج تعلّم حقيقية مجانية مرتبطة بمنهج إنجلترا، و«الوضع المرشد» الهادئ للتلفاز حتى لا يشدّ انتباه الأطفال.
   تعديلات الأهل في state.rt[طفل][wk|we][معرّف] = { t:'HH:MM' أو p:صلاة,o:دقائق, ic, n:[ar,en], k, pg } */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, TV = C.TV;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast, tx = TV.tx, rm = TV.rm, setR = TV.setR;

  /* ── برامج التعلّم: مجانية أو توفّرها المدرسة، وكلها مرتبطة بمنهج إنجلترا ── */
  var PROG = {
    ttrs: { ic: '🎸', n: ['Times Tables Rock Stars', 'Times Tables Rock Stars'], u: 'https://ttrockstars.com/', m: 10, scr: 1, d: ['جدول الضرب — اختبار الضرب الرسمي لـ Year 4 في يونيو. الحساب من المدرسة.', 'Times tables — the official Year 4 Multiplication Tables Check is in June. Login from school.'] },
    wr1: { ic: '➗', n: ['White Rose — 1-Minute Maths', 'White Rose — 1-Minute Maths'], u: 'https://www.whiteroseeducation.com/1-minute-maths', m: 5, scr: 1, d: ['تطبيق مجاني: دقيقة حساب ذهني يوميًا (نفس منهج كثير من مدارس بولتون).', 'Free app: one minute of mental maths a day (same scheme many Bolton schools use).'] },
    oak: { ic: '🌳', n: ['Oak National Academy', 'Oak National Academy'], u: 'https://www.thenational.academy/pupils', m: 20, scr: 1, d: ['دروس مجانية كاملة بمنهج إنجلترا — لمراجعة ما يدرسه في الفصل.', 'Free full lessons on the English curriculum — to revise what is taught in class.'] },
    bks2: { ic: '🐝', n: ['BBC Bitesize KS2', 'BBC Bitesize KS2'], u: 'https://www.bbc.co.uk/bitesize/levels/zbr9wmn', m: 15, scr: 1, d: ['شرح قصير وألعاب لكل مادة.', 'Short explanations and games for every subject.'] },
    bks1: { ic: '🐝', n: ['BBC Bitesize KS1/EYFS', 'BBC Bitesize KS1/EYFS'], u: 'https://www.bbc.co.uk/bitesize/levels/z3g4d2p', m: 10, scr: 1, d: ['ألعاب حروف وأرقام قصيرة.', 'Short phonics and number games.'] },
    owl: { ic: '🦉', n: ['Oxford Owl — كتب مجانية', 'Oxford Owl — free eBooks'], u: 'https://www.oxfordowl.co.uk/', m: 15, scr: 1, d: ['مكتبة كتب إلكترونية مجانية حسب المستوى (سجّل حساب ولي أمر مجاني).', 'Free levelled eBook library (free parent account).'] },
    tym: { ic: '👾', n: ['Teach Your Monster to Read', 'Teach Your Monster to Read'], u: 'https://www.teachyourmonster.org/', m: 10, scr: 1, d: ['لعبة الحروف (Phonics) الأشهر لـ Reception — مجانية على المتصفح.', 'The best-known phonics game for Reception — free in the browser.'] },
    nb: { ic: '🔢', n: ['Numberblocks (BBC)', 'Numberblocks (BBC)'], u: 'https://www.bbc.co.uk/iplayer/episodes/b08bzfnh/numberblocks', m: 5, scr: 1, d: ['حلقة واحدة (٥ دقائق) ثم نعدّ بأشياء حقيقية.', 'One 5-minute episode, then count with real objects.'] },
    ab: { ic: '🔤', n: ['Alphablocks (BBC)', 'Alphablocks (BBC)'], u: 'https://www.bbc.co.uk/iplayer/search?q=alphablocks', m: 5, scr: 1, d: ['حلقة واحدة ثم نكتب الحرف بالإصبع.', 'One episode, then trace the letter with a finger.'] },
    thp: { ic: '👶', n: ['BBC Tiny Happy People', 'BBC Tiny Happy People'], u: 'https://www.bbc.co.uk/tiny-happy-people', m: 10, scr: 0, d: ['للأهل: أنشطة كلام ولعب يومية للصغار (بلا شاشة للطفل).', 'For parents: daily talk and play ideas for little ones (no screen for the child).'] },
    study: { ic: '📒', n: ['مذاكرتي اليومية (في المعسكر)', 'My daily study (in the camp)'], u: '#/study', m: 15, scr: 1, d: ['حفظ القرآن بالاستماع ثم القراءة، وأكمل الآية، والمتشابهات، ومراجعة منهج المدرسة — كل يوم.', 'Quran by listening then reciting, complete the ayah, similar verses, and a school review — every day.'] },
    khatma: { ic: '📗', n: ['تطبيق «ختمة تفسيرية»', '«Khatma Tafseeriya» app'], u: 'https://apps.apple.com/gb/app/id6584512482', m: 15, scr: 1, d: ['مجاني للآيفون والآيباد: مصحف المدينة، ٩ تفاسير، خطة حفظ بالتكرار المتباعد يسمّع لها الطفل والتطبيق يصحّح، وأذكار ومواقيت. لـ Year 4 والوالدين.', 'Free for iPhone/iPad: Madinah Mushaf, 9 tafsirs, a spaced-repetition hifz plan where the child recites and the app corrects, plus adhkar and prayer times. For Year 4 and parents.'] },
    site: { ic: '⛺', n: ['مدرستي — في المعسكر', 'My School — in the camp'], u: '#/school', m: 15, scr: 1, d: ['دروس المعسكر حسب مرحلته: إنجليزي، حساب، علوم، قرآن، عربي.', 'Camp lessons for his level: English, maths, science, Quran, Arabic.'] }
  };
  var TIERPROG = { big: ['study', 'ttrs', 'wr1', 'owl', 'khatma', 'oak', 'bks2', 'site'], mid: ['study', 'tym', 'nb', 'ab', 'owl', 'wr1', 'site'], small: ['study', 'thp', 'nb', 'site'] };
  var SCREEN = { big: 60, mid: 30, small: 20 };   // دقائق شاشة تعليمية يوميًا كحد أقصى (توصية الصحة العالمية: أقل من ساعة لمن هم دون ٥ سنوات)

  /* ── الجدول الافتراضي: يوم مختلف لكل يوم في الأسبوع (الأحد=٠ … السبت=٦) حسب التزامات الأسرة ──
     المدرسة الإنجليزية ٨:٠٠–٣:٠٠ (الجمعة حتى ١٢:٠٠) · مدرسة العربي الأحد ١٠–٤ مع الطريق · درس القرآن: الكبير الأحد والأربعاء، الأوسط السبت والأربعاء ٧ مساءً
     الغداء ٤:٠٠ · الصحيان ٧:٠٠ · النوم ٩:٣٠ · الجمعة: الجمعة بعد المدرسة وتجمّع العائلات ٨ مساءً · السبت: فسحة الأسبوع */
  function I(t, ic, ar, en, k, pg, x) { var o = { ic: ic, n: [ar, en], k: k }; if (typeof t === 'string') o.t = t; else { o.p = t[0]; o.o = t[1] || 0; } if (pg) o.pg = pg; return x ? Object.assign(o, x) : o; }
  var PN = { dhuhr: ['الظهر', 'Dhuhr'], asr: ['العصر', 'Asr'], maghrib: ['المغرب', 'Maghrib'], isha: ['العشاء', 'Isha'] };
  function day(tier, wd) {
    var a = [], add = function () { a.push(I.apply(null, arguments)); };
    var big = tier === 'big', mid = tier === 'mid', school = wd >= 1 && wd <= 5, fri = wd === 5, sun = wd === 0, sat = wd === 6, wed = wd === 3;
    var lesson = big ? (sun || wed) : mid ? (sat || wed) : false;
    if (!big && !mid) return small(wd);
    add('07:00', '☀️', 'الاستيقاظ: «الحمد لله» والوضوء', 'Wake up: «Alhamdulillah» and wudu', 'home');
    add('07:05', '🕌', big ? 'صلاة الفجر قبل الشروق' : 'الفجر بجانب بابا', big ? 'Fajr before sunrise' : 'Fajr next to Dad', 'deen', null, { cond: 'fajr' });
    ['dhuhr', 'asr', 'maghrib', 'isha'].forEach(function (k) { if (fri && k === 'dhuhr') return; add([k, 5], '🕌', big ? 'صلاة ' + PN[k][0] : PN[k][0] + ' بجانب بابا', big ? PN[k][1] + ' prayer' : PN[k][1] + ' next to Dad', 'deen'); });
    if (school) {
      add('07:10', '🛏️', big ? 'رتّب سريرك والبس وحدك' : 'البس واغسل أسنانك', big ? 'Make your bed and get dressed' : 'Get dressed and brush teeth', 'home');
      add('07:20', '🥣', 'الفطور', 'Breakfast', 'home');
      add('07:40', '🎒', 'الحقيبة والحذاء والذهاب للمدرسة', 'Bag, shoes and off to school', 'home');
      add('08:00', '🏫', fri ? 'المدرسة (حتى ١٢:٠٠)' : 'المدرسة (حتى ٣:٠٠)', fri ? 'School (until 12:00)' : 'School (until 3:00)', 'school');
      if (fri) {
        add('12:05', '🚿', 'تغيير ملابس المدرسة: غُسل الجمعة والطيب واللبس النظيف', 'Change out of uniform: Friday ghusl, perfume and clean clothes', 'deen');
        add('12:30', '🕌', 'صلاة الجمعة مع بابا', 'Jumu\'ah prayer with Dad', 'deen');
        add('13:45', '📖', big ? 'سورة الكهف (أو جزء منها)' : 'نسمع سورة الكهف', big ? 'Surat al-Kahf (or part of it)' : 'Listen to Surat al-Kahf', 'deen');
        add('14:15', '⚽', 'راحة ولعب', 'Rest and play', 'play');
        if (big) add('15:00', '🌙', 'واجب القرآن (٣٠ دقيقة)', 'Quran homework (30 minutes)', 'deen', 'study');
        else add('15:00', '🔤', 'الحروف وكتاب مع ماما أو بابا (١٠ دقائق)', 'Phonics and a book with Mum or Dad (10 minutes)', 'learn', 'tym');
        add('16:00', '🍽️', 'الغداء مع الأسرة', 'Family lunch', 'home');
        add('17:00', '💡', 'نتعلّم شيئًا جديدًا اليوم', 'Learn something new today', 'learn', 'site');
        add('17:30', '🧹', 'أساعد في البيت', 'Help at home', 'home');
        add('18:00', '🧱', 'لعب حر', 'Free play', 'play');
        add('19:15', '🛁', 'الاستحمام والاستعداد لتجمّع العائلات', 'Bath and get ready for the family gathering', 'home', null, { bath: 1, alt: ['الاستعداد لتجمّع العائلات', 'Get ready for the family gathering'] });
        add('20:00', '👨‍👩‍👦‍👦', 'تجمّع العائلات', 'Families\' gathering', 'deen');
      } else {
        add('15:05', '👕', 'الرجوع للبيت: تغيير ملابس المدرسة والوضوء', 'Home: change out of school uniform and make wudu', 'home');
        add('15:20', '🍎', 'وجبة خفيفة وراحة (بلا شاشة)', 'Snack and rest (no screens)', 'rest');
        if (big) add('15:30', '🌙', 'واجب القرآن (٣٠ دقيقة)', 'Quran homework (30 minutes)', 'deen', 'study');
        else add('15:30', '🔤', 'الحروف وكتاب مع ماما أو بابا (١٠ دقائق)', 'Phonics and a book with Mum or Dad (10 minutes)', 'learn', 'tym');
        add('16:00', '🍽️', 'الغداء مع الأسرة', 'Family lunch', 'home');
        add('16:40', '⚽', 'راحة ولعب', 'Rest and play', 'play');
        if (big) {
          if (wd === 2 || wd === 4) add('17:15', '✏️', 'واجب المدرسة الأسبوعي (٣٠ دقيقة)', 'Weekly school homework (30 minutes)', 'learn');
          else add('17:15', '🎸', 'جدول الضرب (١٠ دقائق) والقراءة (٢٠ دقيقة)', 'Times tables (10 min) and reading (20 min)', 'learn', 'ttrs');
        } else add('17:15', '🔢', 'العدّ والأشكال بأشياء حقيقية (١٠ دقائق)', 'Counting and shapes with real things (10 minutes)', 'learn', 'nb');
        add('17:45', '💡', 'نتعلّم شيئًا جديدًا اليوم', 'Learn something new today', 'learn', 'site');
        add('18:05', '🧹', big ? 'أساعد في البيت (المائدة / الغسيل / الترتيب)' : 'أساعد في البيت (ترتيب الألعاب / المائدة)', 'Help at home', 'home');
        add('18:20', '🧱', 'لعب حر', 'Free play', 'play');
        if (lesson) { add('18:45', '🎒', 'الاستعداد لدرس القرآن', 'Get ready for the Quran lesson', 'home'); add('19:00', '📖', 'درس القرآن', 'Quran lesson', 'school'); }
        else add('19:00', '👨‍👩‍👦', 'وقت الأسرة: قصة صحابي / تقييم الأسرة', 'Family time: a Companion story / family scoreboard', 'deen');
      }
    } else if (sun) {
      add('07:30', '🥣', 'الفطور', 'Breakfast', 'home');
      add('08:15', '🛏️', 'ترتيب الغرفة وتجهيز حقيبة مدرسة العربي', 'Tidy the room and pack the Arabic school bag', 'home');
      add('09:30', '🚌', 'الطريق إلى مدرسة العربي', 'On the way to Arabic school', 'school');
      add('10:00', '🏫', 'مدرسة العربي (حتى ٤:٠٠ مع الطريق)', 'Arabic school (until 4:00 with travel)', 'school');
      add('16:00', '👕', 'الرجوع: تغيير الملابس والوضوء', 'Home: change clothes and make wudu', 'home');
      add('16:15', '🍽️', 'الغداء مع الأسرة', 'Family lunch', 'home');
      add('16:45', '😌', 'راحة', 'Rest', 'rest');
      if (big) add('17:15', '🌙', 'واجب القرآن (٣٠ دقيقة)', 'Quran homework (30 minutes)', 'deen', 'study');
      add('17:50', '🧹', 'أساعد في البيت', 'Help at home', 'home');
      add('18:10', '💡', 'نتعلّم شيئًا جديدًا اليوم', 'Learn something new today', 'learn', 'site');
      add('18:30', '🎒', 'تجهيز حقيبة المدرسة ليوم الاثنين', 'Pack the school bag for Monday', 'home');
      if (lesson) { add('19:00', '📖', 'درس القرآن', 'Quran lesson', 'school'); }
      else add('19:00', '📚', 'قصة هادئة مع الأسرة', 'A calm story with the family', 'learn');
    } else if (sat) {
      add('07:45', '🥞', 'فطور الأسرة', 'Family breakfast', 'home');
      if (big) add('08:30', '🌙', 'واجب القرآن (٣٠ دقيقة)', 'Quran homework (30 minutes)', 'deen', 'study');
      add('09:00', '🧹', 'مهمة البيت الأسبوعية (الغرفة / المساعدة في التنظيف)', 'Weekly house job (room / help with cleaning)', 'home');
      add('10:00', '🌳', 'فسحة الأسبوع 🎉', 'The weekly outing 🎉', 'play');
      add('16:00', '🍽️', 'الغداء', 'Lunch', 'home');
      add('17:00', '😌', 'راحة', 'Rest', 'rest');
      add('17:45', '💡', 'نتعلّم شيئًا جديدًا اليوم', 'Learn something new today', 'learn', 'site');
      if (lesson) { add('18:45', '🎒', 'الاستعداد لدرس القرآن', 'Get ready for the Quran lesson', 'home'); add('19:00', '📖', 'درس القرآن', 'Quran lesson', 'school'); }
      else add('19:00', '🏆', 'مجلس الأسرة وتقييم الأسبوع', 'Family circle and the weekly scoreboard', 'deen');
    }
    if (sun) add('20:00', '🤝', 'مجلس الأسرة الأسبوعي: نتكلّم عن أي مشكلة ونحلّها معًا', 'Weekly family meeting: talk about any problem and solve it together', 'deen');
    else if (!fri) add('20:00', '🎙️', 'المقرأة (نصف ساعة)', 'Maqra\'a — Quran circle (30 minutes)', 'deen');
    if (!fri) add('20:30', '🛁', big ? 'الاستحمام والأسنان وتجهيز الغد' : 'الاستحمام والأسنان', big ? 'Bath, teeth and get ready for tomorrow' : 'Bath and teeth', 'home', null, { bath: 1, alt: big ? ['الأسنان والوضوء وتجهيز الغد', 'Teeth, wudu and get ready for tomorrow'] : ['الأسنان والوضوء', 'Teeth and wudu'] });
    add('21:00', '📚', 'قصة وأذكار النوم', 'Story and bedtime adhkar', 'deen');
    add('21:30', '😴', 'النوم', 'Sleep', 'rest');
    return a;
  }
  function small(wd) {   // الصغير في البيت مع ماما
    var a = [], add = function () { a.push(I.apply(null, arguments)); }, school = wd >= 1 && wd <= 5;
    add('07:00', '☀️', 'الاستيقاظ وحضن الصباح', 'Wake up and a morning cuddle', 'rest');
    add('07:20', '🥣', 'الفطور مع الإخوة', 'Breakfast with his brothers', 'home');
    if (school) add('07:40', '🚶', 'نوصّل الإخوة للمدرسة', 'Walk his brothers to school', 'play');
    if (wd === 6) add('10:00', '🌳', 'فسحة الأسبوع 🎉', 'The weekly outing 🎉', 'play');
    else {
      add('09:30', '🧩', 'لعب وتعلّم مع ماما (كلمات، ألوان، أرقام)', 'Play and learn with Mum (words, colours, numbers)', 'learn', 'thp');
      add('10:30', '🌳', 'لعب في الخارج', 'Outdoor play', 'play');
      add('12:00', '🍽️', 'غداء خفيف', 'Light lunch', 'home');
      add('12:45', '😴', 'قيلولة', 'Nap', 'rest');
      add('14:30', '🎨', 'عجين وألوان', 'Play-dough and colours', 'play');
      add('15:15', '🧸', 'يلعب مع الإخوة', 'Play with his brothers', 'play');
    }
    if (wd === 5) add('12:30', '🕌', 'يذهب مع بابا للجمعة (إن تيسّر)', 'Goes with Dad to Jumu\'ah (if possible)', 'deen');
    add('16:00', '🍽️', 'الغداء مع الأسرة', 'Family lunch', 'home');
    add(['maghrib', 5], '🕌', 'يقلّد الصلاة بجانب بابا', 'Copies the prayer next to Dad', 'deen');
    add('17:00', '🧹', 'يساعد في ترتيب الألعاب', 'Helps tidy the toys', 'home');
    add('17:30', '🎶', 'أناشيد وكتاب صور', 'Nasheeds and a picture book', 'learn');
    var bath = function (t) { add(t, '🛁', 'الاستحمام', 'Bath', 'home', null, { bath: 1, alt: ['غسل الوجه والأسنان', 'Wash face and teeth'] }); };
    if (wd === 5) { bath('19:15'); add('20:00', '👨‍👩‍👦‍👦', 'تجمّع العائلات', 'Families\' gathering', 'deen'); }
    else if (wd === 0) { add('20:00', '🤝', 'مجلس الأسرة الأسبوعي (يجلس معنا)', 'Weekly family meeting (sits with us)', 'deen'); bath('20:30'); }
    else { add('19:00', '👨‍👩‍👦', 'وقت الأسرة مع الإخوة', 'Family time with his brothers', 'play'); bath('20:30'); }
    add('21:00', '📚', 'قصة و«باسمك اللهم أموت وأحيا»', 'Story and «Bismika Allahumma»', 'deen');
    add('21:30', '😴', 'النوم مع الأسرة', 'Sleep with the family', 'rest');
    return a;
  }

  function dtype(d) { return 'd' + (d || new Date()).getDay(); }
  function items(kid, dt) {   // تعديلات الأهل لهذا اليوم إن وُجدت، وإلا الجدول المقترح
    var o = (((S.state.rt || {})[kid.id] || {})[dt]);
    if (o && Object.keys(o).length) return Object.keys(o).map(function (id) { return Object.assign({ id: id }, o[id]); }).filter(function (x) { return x && x.n; });
    return day(kid.tier || 'big', +String(dt).slice(1) || 0).map(function (x, i) { return Object.assign({ id: 'x' + i }, x); });
  }
  function bathDay(kid, d) {   // الاستحمام يومًا بعد يوم، وبالتناوب بين الأطفال
    var n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), ks = C.kids(), i = Math.max(0, ks.map(function (k) { return k.id; }).indexOf(kid.id));
    return (n + i) % 2 === 0;
  }
  function timed(kid, d) {
    d = d || new Date(); var t = C.times && C.times(d), list = items(kid, dtype(d));
    var out = list.map(function (x) {
      var at = null;
      if (x.p) { at = t && t[x.p] ? new Date(+t[x.p] + (+x.o || 0) * 60e3) : null; }
      else { var m = /^(\d{1,2}):(\d{2})$/.exec(x.t || ''); if (m) at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +m[1], +m[2]); }
      if (at && x.bath && !bathDay(kid, d)) x = Object.assign({}, x, { n: x.alt || x.n, ic: '🪥' });
      return at ? Object.assign({ at: at }, x) : null;
    }).filter(Boolean).sort(function (a, b) { return a.at - b.at; });
    var blocks = [], bed = out.filter(function (x) { return x.k === 'rest' && /😴/.test(x.ic) && !x.p; }).pop();
    out.forEach(function (x, i) { if (x.k === 'school') { var nx = out.slice(i + 1).filter(function (y) { return y.k !== 'school' && !y.p; })[0]; blocks.push([+x.at, nx ? +nx.at : +x.at + 60 * 60e3]); } });
    var seenEnd = {};
    blocks.forEach(function (b) {   // الصلوات التي دخل وقتها في المدرسة تُصلّى عند الرجوع، بالترتيب
      if (seenEnd[b[1]]) return; seenEnd[b[1]] = 1;
      var miss = out.filter(function (x) { return x.p && +x.at >= b[0] && +x.at < b[1] + 20 * 60e3 && (!bed || x.at < bed.at); });   // ومعها صلاة تدخل بعد الرجوع مباشرة، حتى تُصلّى بالترتيب
      if (!miss.some(function (x) { return +x.at < b[1]; })) return;
      if (!miss.length || b[1] - b[0] < 90 * 60e3) return;   // درس القرآن القصير: الصلاة قبله أو بعده كالمعتاد
      miss.forEach(function (x) { x.merged = 1; });
      var names = miss.map(function (x) { return PN[x.p] || [x.p, x.p]; }), big = kid.tier === 'big';
      out.push({ at: new Date(b[1] + 10 * 60e3), ic: '🕌', k: 'deen', id: 'miss' + b[0],
        n: [(big ? 'صلِّ ما دخل وقته في المدرسة: ' : 'نصلّي معًا ما دخل وقته في المدرسة: ') + names.map(function (n) { return n[0]; }).join(' ثم '), (big ? 'Pray what came in at school: ' : 'Pray together what came in at school: ') + names.map(function (n) { return n[1]; }).join(' then ')] });
    });
    out.sort(function (a, b) { return a.at - b.at; });
    return out.filter(function (x) {   // صلاة وقت المدرسة أو الدرس أو بعد النوم تُخفى، والفجر يظهر فقط إن كان قبل الشروق
      if (x.cond === 'fajr') return !!(t && t.sunrise && +t.sunrise > +x.at + 10 * 60e3);
      if (!x.p) return true;
      if (x.merged) return false;
      if (blocks.some(function (b) { return +x.at >= b[0] && +x.at < b[1]; })) return false;
      if (bed && x.at > bed.at) return false; return true;
    });
  }
  function nowOf(kid) { var l = timed(kid), n = new Date(), c = -1; l.forEach(function (x, i) { if (x.at <= n) c = i; }); return { l: l, c: c }; }
  C.routine = { timed: timed, nowOf: nowOf, bathDay: bathDay, PROG: PROG, TIERPROG: TIERPROG };

  /* ══════════ شريحة التلفاز: ماذا يفعل كل بطل الآن؟ ══════════ */
  TV.SL.kids = function () {   // جدول كل طفل: ما فات (باهت) والآن (مضيء) وكل ما بقي من اليوم بالأوقات
    var ks = C.kids(); if (!ks.length) return TV.SL.home();
    return '<div class="show"><div class="pill big">📋 ' + tx('جدول الأبطال', 'Heroes\' schedule') + ' · ' + h.hm(new Date()) + '</div><div class="rtrow">' + ks.map(function (k) {
      var s = nowOf(k), from = Math.max(0, s.c - 1), list = s.l.slice(from, from + 9);
      return '<div class="rtc"><div class="rth"><span class="av">' + esc(k.avatar) + '</span><b>' + esc(k.name) + '</b></div><div class="rtlist">' +
        list.map(function (x, i) { var j = from + i; return '<div class="rti' + (j === s.c ? ' on' : j < s.c ? ' done' : '') + '"><b>' + h.hm(x.at) + '</b><span>' + x.ic + '</span><em>' + esc(L(x.n)) + '</em></div>'; }).join('') +
        (s.l.length > from + 9 ? '<div class="rti more">+ ' + N(s.l.length - from - 9) + ' ' + tx('حتى النوم', 'until bedtime') + '</div>' : '') + '</div></div>';
    }).join('') + '</div></div>';
  };

  TV.SLIDES.push(['kids', '📋', ['جدول الأبطال', 'Heroes\' schedule']]);


  /* ══════════ موجز اليوم: الجدول والمكافآت يظهران وحدهما ٧:٤٥ صباحًا و٤:٠٠ عصرًا و٩:٠٠ مساءً لمدة ١٠ دقائق ══════════ */
  var BRIEF = [[7, 45, ['☀️ موجز الصباح', '☀️ Morning briefing']], [16, 0, ['🌤️ موجز العصر', '🌤️ Afternoon briefing']], [21, 0, ['🌙 موجز المساء', '🌙 Evening briefing']]];
  function briefNow(d) {
    d = d || new Date();
    if (C.program) { var s = C.program.now(+d); return s && s.k === 'brief' ? BRIEF[s.i] : null; }   // الموعد بعد إزاحته عن الأذان والأذكار
    var m = d.getHours() * 60 + d.getMinutes(); for (var i = 0; i < BRIEF.length; i++) { var s0 = BRIEF[i][0] * 60 + BRIEF[i][1]; if (m >= s0 && m < s0 + 10) return BRIEF[i]; } return null; }
  TV.SL.brief = function () {
    var ks = C.kids(), b = briefNow() || BRIEF[0], dk = C.dkey();
    return '<div class="show"><div class="pill big">' + esc(L(b[2])) + ' · ' + h.hm(new Date()) + '</div><div class="rtrow">' + ks.map(function (k) {
      var s = nowOf(k), c = s.l[s.c], nx = s.l.slice(s.c + 1, s.c + 3), ms = C.missionsFor(k, new Date()), lg = ((S.state.log || {})[dk] || {})[k.id] || {};
      var max = ms.reduce(function (a, m) { return a + m.s; }, 0), got = ms.reduce(function (a, m) { return a + ((lg[m.id] || {}).s === 'a' ? m.s : 0); }, 0);
      var left = ms.filter(function (m) { return !lg[m.id]; }), pend = ms.filter(function (m) { return (lg[m.id] || {}).s === 'p'; }).length;
      return '<div class="rtc' + (sayK === k.id ? ' saying' : '') + '"><div class="rth"><span class="av">' + esc(k.avatar) + '</span><b>' + esc(k.name) + '</b></div><div class="rtlove">❤️ ' + esc(loveLine(k)) + '</div>' +
        (c ? '<div class="rtnow" style="font-size:clamp(1rem,2vw,1.6rem)"><span class="ic" style="font-size:2.2rem">' + c.ic + '</span> ' + esc(L(c.n)) + '</div>' : '') +
        nx.map(function (x) { return '<div class="rtnx"><b>' + h.hm(x.at) + '</b> ' + x.ic + ' ' + esc(L(x.n)) + '</div>'; }).join('') +
        (ms.length ? '<div class="fbar" style="margin-top:.6rem"><i style="width:' + Math.max(4, Math.round(got / Math.max(1, max) * 100)) + '%"></i></div><b class="fpts">⭐ ' + N(got) + ' / ' + N(max) + (pend ? ' <small>(' + N(pend) + ' ' + tx('بانتظار الاعتماد', 'awaiting approval') + ')</small>' : '') + '</b>' +
          (left.length ? '<div class="rtleft">' + left.slice(0, 6).map(function (m) { return '<span>☐ ' + esc(L(m.n)) + '</span>'; }).join('') + (left.length > 6 ? '<span>+' + N(left.length - 6) + '</span>' : '') + '</div>' : '<div class="rtnx">🎉 ' + tx('أنجز كل مهامه!', 'All tasks done!') + '</div>') : '') + '</div>';
    }).join('') + '</div></div>';
  };

  /* ── تنبيه صوتي لكل طفل باسمه: «نحبك» ثم ما بقي من مهامه — في بداية كل موجز ── */
  var LOVE = [['بابا وماما يحبّانك كثيرًا', 'Mum and Dad love you so much'], ['نحن فخورون بك يا بطل', 'We are proud of you, champion'], ['أنت نعمة من الله لنا', 'You are a blessing from Allah to us'], ['نحبك في الله', 'We love you for the sake of Allah'], ['قلبنا معك دائمًا', 'Our hearts are always with you']];
  function loveLine(k) { var n = Math.floor(Date.now() / 36e5) + (k.order || 0); return L(LOVE[n % LOVE.length]); }
  var sayK = null;
  function sayText(k) {
    var ms = C.missionsFor(k, new Date()), lg = ((S.state.log || {})[C.dkey()] || {})[k.id] || {}, left = ms.filter(function (m) { return !lg[m.id]; }).slice(0, 3);
    var en = h.lang(), name = k.name;
    var a = (en ? name + ', ' : 'يا ' + name + '، ') + loveLine(k) + (en ? '. ' : '. ');
    if (left.length) a += (en ? 'Still to do: ' : 'تذكّر واجباتك: ') + left.map(function (m) { return L(m.n); }).join(en ? ', ' : '، ') + '.';
    else if (ms.length) a += en ? 'You finished all your tasks today. Well done!' : 'أنهيت كل مهامك اليوم، ما شاء الله!';
    return a;
  }
  function speakAll() {
    var ks = C.kids(), i = 0, sy = window.speechSynthesis; if (!ks.length) return;
    if ((window.fully && window.fully.textToSpeech) || !sy) { if (C.tts) C.tts(ks.map(function (k) { return [sayText(k).replace(/[«»﴿﴾()]/g, ' '), h.lang() ? 'en-GB' : 'ar-SA']; })); return; }   // على تلفاز Fully: محرّك النطق الخاص به
    var vs = sy.getVoices ? sy.getVoices() : [], lang = h.lang() ? 'en-GB' : 'ar-SA', v = vs.filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf(h.lang() ? 'en' : 'ar') === 0; })[0];
    (function next() {
      if (i >= ks.length) { sayK = null; C.render(); return; }
      var k = ks[i++], u = new SpeechSynthesisUtterance(sayText(k).replace(/[«»﴿﴾()]/g, ' ')); u.lang = lang; if (v) u.voice = v; u.rate = .9;
      sayK = k.id; C.render(); u.onend = u.onerror = function () { setTimeout(next, 900); }; try { sy.speak(u); } catch (e) { next(); }
    })();
  }
  setInterval(function () {
    if (!TV.onTV()) return; var s = C.program && C.program.now(); if (!s || s.k !== 'brief') return;
    var key = 'camp-say-' + C.dkey() + '-' + s.i; try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch (e) { }
    if (((S.state.family || {}).kidVoice) === false || (TV.watching && TV.watching())) return;
    setTimeout(speakAll, 4000);
  }, 15e3);
  C.sayKids = speakAll;

  TV.SLIDES.push(['brief', '📝', ['موجز اليوم', 'Daily briefing']]);
  var basePick = TV.pick;
  TV.pick = function (v, r) {
    if (v === 'media' || v === 'lesson' || v === 'timer' || v === 'quran' || v === 'comp' || v === 'quiz') return v;   // ما يشغّله الأب لا يُقاطَع
    var sl = C.program && C.program.now(), fresh = r && r.at && Date.now() - r.at < 5 * 60e3;
    if (!fresh && sl && sl.k === 'dyk') return 'dyk';
    if (briefNow() && !fresh) return 'brief';
    return basePick ? basePick(v, r) : v;
  };

  /* ══════════ الوضع المرشد: التلفاز هادئ، يتغيّر كل ٣ دقائق، ويعرض المهم فقط ══════════ */
  function guide() { return ((S.state.family || {}).tvMode || 'guide') === 'guide'; }
  TV.rotList = function () {
    if (!guide()) return TV.ROTATE;
    var t = C.times && C.times(new Date()), eve = t && t.maghrib && Date.now() > +t.maghrib;
    return eve ? ['kids', 'home', 'fam'] : ['kids', 'home'];
  };
  TV.rotMs = function () { return guide() ? 180e3 : 25e3; };

  /* ══════════ الريموت: الجداول والبرامج والوضع ══════════ */
  var ed = { k: null, dt: null, id: null };
  function atOf(x) { var d = new Date(); if (x.p) { var t = C.times && C.times(d); return t && t[x.p] ? +t[x.p] + (+x.o || 0) * 60e3 : 9e15; } var m = /^(\d{1,2}):(\d{2})$/.exec(x.t || ''); return m ? +new Date(d.getFullYear(), d.getMonth(), d.getDate(), +m[1], +m[2]) : 9e15; }
  TV.CTX.kids = function () {
    var ks = C.kids(); if (!ks.length) return '';
    if (!ed.k || !C.kid(ed.k)) ed.k = ks[0].id; if (!ed.dt || !/^d\d$/.test(ed.dt)) ed.dt = dtype();
    var kid = C.kid(ed.k), list = items(kid, ed.dt).slice().sort(function (a, b) { return atOf(a) - atOf(b); }), cur = ed.id && list.filter(function (x) { return x.id === ed.id; })[0];
    var modes = '<h2>🧭 ' + tx('وضع شاشة التلفاز', 'TV mode') + '</h2><div class="card"><div class="seg">' + [['guide', tx('🌿 مرشد هادئ (مقترح)', '🌿 Calm guide (suggested)')], ['full', tx('🎠 عرض كامل', '🎠 Full show')]].map(function (m) { return '<button class="' + (((S.state.family || {}).tvMode || 'guide') === m[0] ? 'on' : '') + '" data-act="rtMode" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div><p class="muted" style="margin-top:.4rem">' +
      tx('المرشد الهادئ: الساعة والصلاة وما يفعله كل طفل الآن فقط، وتتغيّر الشاشة كل ٣ دقائق — دليل للبيت لا شاشة تُشاهَد. العرض الكامل: كل الفقرات كل ٢٥ ثانية (للمناسبات).', 'Calm guide: only the clock, prayers and what each child does now, changing every 3 minutes — a guide for the house, not something to watch. Full show: every segment every 25 seconds (for special days).') + '</p></div>';
    var head = '<h2>📋 ' + tx('جدول كل طفل', 'Each child\'s schedule') + '</h2><div class="card"><div class="row" style="flex-wrap:wrap;gap:.35rem">' + ks.map(function (k) { return '<button class="btn sm ' + (k.id === ed.k ? 'gold' : 'ghost') + '" data-act="rtKid" data-id="' + k.id + '">' + esc(k.avatar) + ' ' + esc(k.name) + '</button>'; }).join('') + '</div>' +
      '<div class="seg" style="margin-top:.5rem;flex-wrap:wrap">' + [['أحد', 'Sun'], ['اثنين', 'Mon'], ['ثلاثاء', 'Tue'], ['أربعاء', 'Wed'], ['خميس', 'Thu'], ['جمعة', 'Fri'], ['سبت', 'Sat']].map(function (d, i) { return '<button class="' + (ed.dt === 'd' + i ? 'on' : '') + '" data-act="rtDt" data-d="d' + i + '">' + L(d) + '</button>'; }).join('') + '</div>';
    var rows = list.map(function (x) { var pg = x.pg && PROG[x.pg]; return '<div class="row" style="border-bottom:1px dashed var(--line);padding:.35rem 0"><b style="flex:1">' + (x.p ? tx('بعد', 'After') + ' ' + L(C.I18N.prayers[x.p]) + (x.o ? ' +' + N(x.o) : '') : esc(x.t)) + ' · ' + x.ic + ' ' + esc(L(x.n)) + (pg ? '<br><small class="muted">' + pg.ic + ' ' + esc(L(pg.n)) + '</small>' : '') + '</b><button class="btn sm ghost" data-act="rtEdit" data-id="' + x.id + '">✏️</button><button class="btn sm ghost" data-act="rtDel" data-id="' + x.id + '">🗑</button></div>'; }).join('');
    var form = '<div class="form" style="margin-top:.6rem">' + (cur ? '<p class="pill">✏️ ' + esc(L(cur.n)) + '</p>' : '') +
      '<label>' + tx('الوقت', 'Time') + '<input type="time" data-k="rt-t" value="' + esc(cur && cur.t || '') + '"></label>' +
      '<label>' + tx('النشاط', 'Activity') + '<input type="text" data-k="rt-n" maxlength="60" value="' + esc(cur ? L(cur.n) : '') + '" placeholder="' + tx('مثلًا: القراءة ٢٠ دقيقة', 'e.g. Reading, 20 minutes') + '"></label>' +
      '<label>' + tx('رمز', 'Icon') + '<input type="text" data-k="rt-ic" maxlength="4" value="' + esc(cur ? cur.ic : '⭐') + '"></label>' +
      '<label>' + tx('برنامج مرتبط (اختياري)', 'Linked program (optional)') + '<select data-k="rt-pg"><option value="">—</option>' + Object.keys(PROG).map(function (k) { return '<option value="' + k + '"' + (cur && cur.pg === k ? ' selected' : '') + '>' + PROG[k].ic + ' ' + esc(L(PROG[k].n)) + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="row" style="justify-content:center;margin-top:.5rem"><button class="btn gold" data-act="rtSave">' + (cur ? '💾 ' + tx('احفظ', 'Save') : '➕ ' + tx('أضف نشاطًا', 'Add an activity')) + '</button>' + (cur ? '<button class="btn ghost" data-act="rtCancel">' + tx('إلغاء', 'Cancel') + '</button>' : '') + '<button class="btn ghost" data-act="rtReset">↺ ' + tx('الجدول المقترح', 'Suggested schedule') + '</button></div>';
    var pl = (TIERPROG[kid.tier] || []).map(function (k) { var p = PROG[k]; return '<div style="border-bottom:1px dashed var(--line);padding:.4rem 0"><b>' + p.ic + ' <a href="' + p.u + '" target="_blank" rel="noopener">' + esc(L(p.n)) + '</a></b> <span class="pill">' + N(p.m) + ' ' + tx('د', 'min') + (p.scr ? ' · 📱' : ' · ' + tx('بلا شاشة', 'no screen')) + '</span><br><small class="muted">' + esc(L(p.d)) + '</small></div>'; }).join('');
    var progs = '<h2>🎓 ' + tx('برامج التعلّم المناسبة له', 'Learning programs for this child') + '</h2><div class="card">' + pl +
      '<p class="muted" style="margin-top:.5rem">⏱️ ' + tx('حدّ الشاشة التعليمية اليومي المقترح: ', 'Suggested daily learning-screen limit: ') + N(SCREEN[kid.tier] || 30) + ' ' + tx('دقيقة — على التابلت أو اللابتوب، لا على التلفاز، ويفضّل بجانب أحد الوالدين.', 'minutes — on the tablet or laptop, not the TV, ideally next to a parent.') + '</p></div>';
    return modes + head + rows + form + '</div>' + progs;
  };
  function base() {   // أول تعديل: ننسخ الجدول المقترح ثم نعدّل عليه
    var kid = C.kid(ed.k), cur = ((S.state.rt || {})[ed.k] || {})[ed.dt];
    if (cur && Object.keys(cur).length) return;
    var o = {}; items(kid, ed.dt).forEach(function (x) { var y = Object.assign({}, x); delete y.id; o[x.id] = y; });
    S.set(['rt', ed.k, ed.dt], o);
  }
  A.rtMode = function (el) { S.set(['family', 'tvMode'], el.dataset.m); toast('✓'); };
  A.rtKid = function (el) { ed.k = el.dataset.id; ed.id = null; C.render(); };
  A.rtDt = function (el) { ed.dt = el.dataset.d; ed.id = null; C.render(); };
  A.rtEdit = function (el) { ed.id = el.dataset.id; C.render(); setTimeout(function () { var f = document.querySelector('[data-k="rt-t"]'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80); };
  A.rtCancel = function () { ed.id = null; C.render(); };
  A.rtDel = function (el) { if (!confirm('🗑?')) return; base(); S.del(['rt', ed.k, ed.dt, el.dataset.id]); ed.id = null; };
  A.rtReset = function () { if (!confirm(tx('نرجع للجدول المقترح لهذا الطفل؟', 'Go back to the suggested schedule for this child?'))) return; S.del(['rt', ed.k, ed.dt]); ed.id = null; toast('↺ ✓'); };
  A.rtSave = function () {
    var t = h.val('rt-t'), n = h.val('rt-n'), ic = h.val('rt-ic') || '⭐', pg = (document.querySelector('[data-k="rt-pg"]') || {}).value || '';
    var cur = ed.id && items(C.kid(ed.k), ed.dt).filter(function (x) { return x.id === ed.id; })[0];
    if (!n) return toast(tx('اكتب اسم النشاط', 'Type the activity name'));
    if (!/^\d{1,2}:\d{2}$/.test(t) && !(cur && cur.p)) return toast(tx('اختر الوقت', 'Choose the time'));
    base();
    var o = { ic: ic, n: [n, n], k: cur ? cur.k || 'learn' : 'learn' };
    if (/^\d{1,2}:\d{2}$/.test(t)) o.t = t; else { o.p = cur.p; o.o = cur.o || 0; }
    if (pg) o.pg = pg;
    var id = ed.id || C.uid(); ed.id = null;
    if (cur) S.del(['rt', ed.k, ed.dt, id]);
    S.set(['rt', ed.k, ed.dt, id], o); C.render(); toast('✓');
  };
})();
