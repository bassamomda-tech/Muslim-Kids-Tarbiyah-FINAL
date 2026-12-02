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
    khatma: { ic: '📗', n: ['تطبيق «ختمة تفسيرية»', '«Khatma Tafseeriya» app'], u: 'https://apps.apple.com/gb/app/id6584512482', m: 15, scr: 1, d: ['مجاني للآيفون والآيباد: مصحف المدينة، ٩ تفاسير، خطة حفظ بالتكرار المتباعد يسمّع لها الطفل والتطبيق يصحّح، وأذكار ومواقيت. لـ Year 4 والوالدين.', 'Free for iPhone/iPad: Madinah Mushaf, 9 tafsirs, a spaced-repetition hifz plan where the child recites and the app corrects, plus adhkar and prayer times. For Year 4 and parents.'] },
    site: { ic: '⛺', n: ['مدرستي — في المعسكر', 'My School — in the camp'], u: '#/school', m: 15, scr: 1, d: ['دروس المعسكر حسب مرحلته: إنجليزي، حساب، علوم، قرآن، عربي.', 'Camp lessons for his level: English, maths, science, Quran, Arabic.'] }
  };
  var TIERPROG = { big: ['ttrs', 'wr1', 'owl', 'khatma', 'oak', 'bks2', 'site'], mid: ['tym', 'nb', 'ab', 'owl', 'wr1', 'site'], small: ['thp', 'nb', 'site'] };
  var SCREEN = { big: 60, mid: 30, small: 20 };   // دقائق شاشة تعليمية يوميًا كحد أقصى (توصية الصحة العالمية: أقل من ساعة لمن هم دون ٥ سنوات)

  /* ── الجدول الافتراضي لكل مرحلة ── */
  function I(t, ic, ar, en, k, pg) { var o = { ic: ic, n: [ar, en], k: k }; if (typeof t === 'string') o.t = t; else { o.p = t[0]; o.o = t[1] || 0; } if (pg) o.pg = pg; return o; }
  var DEF = {
    big: {
      wk: [I(['fajr', 10], '🕌', 'الفجر والأذكار مع بابا', 'Fajr and adhkar with Dad', 'deen'), I('07:05', '🛏️', 'رتّب سريرك والبس وحدك', 'Make your bed and get dressed', 'home'), I('07:30', '🥣', 'الفطور', 'Breakfast', 'home'),
        I('08:00', '🎒', 'الحقيبة والحذاء والذهاب', 'Bag, shoes and off we go', 'home'), I('08:45', '🏫', 'المدرسة', 'School', 'school'), I('15:20', '🍎', 'وجبة خفيفة وراحة (بلا شاشة)', 'Snack and rest (no screens)', 'rest'),
        I('15:45', '✏️', 'الواجب المدرسي', 'Homework', 'learn'), I('16:05', '🎸', 'جدول الضرب ١٠ دقائق', 'Times tables, 10 minutes', 'learn', 'ttrs'), I('16:20', '📖', 'القراءة ٢٠ دقيقة (كتاب ورقي)', 'Reading, 20 minutes (paper book)', 'learn', 'owl'),
        I('16:45', '🌙', 'مراجعة القرآن والحفظ', 'Quran revision', 'deen'), I('17:05', '⚽', 'لعب حر أو في الخارج', 'Free play or outside', 'play'), I(['maghrib', 5], '🕌', 'المغرب جماعة في البيت', 'Maghrib together at home', 'deen'),
        I('17:45', '🍽️', 'ساعد في المائدة ثم العشاء', 'Help set the table, then dinner', 'home'), I('18:30', '👨‍👩‍👦', 'وقت الأسرة: قصة صحابي / تقييم الأسرة', 'Family time: a Companion story / family scoreboard', 'deen'),
        I('19:15', '🛁', 'الاستحمام والأسنان وتجهيز حقيبة الغد', 'Bath, teeth and pack tomorrow\'s bag', 'home'), I('19:40', '😴', 'أذكار النوم والنوم', 'Bedtime adhkar and sleep', 'rest')],
      we: [I('07:30', '☀️', 'الاستيقاظ وأذكار الصباح', 'Wake up and morning adhkar', 'deen'), I('08:00', '🥞', 'فطور الأسرة', 'Family breakfast', 'home'), I('09:00', '🌙', 'القرآن ٢٠ دقيقة', 'Quran, 20 minutes', 'deen'),
        I('09:30', '🔬', 'مشروع تعلّم ممتع (تجربة / رسم / كتابة)', 'Fun learning project (experiment / drawing / writing)', 'learn', 'site'), I('10:30', '🌳', 'الحديقة أو الدراجة', 'Park or bike', 'play'), I(['dhuhr', 10], '🕌', 'الظهر', 'Dhuhr', 'deen'),
        I('13:00', '🍽️', 'الغداء', 'Lunch', 'home'), I('14:00', '🚶', 'نزهة أو زيارة الأقارب', 'Outing or visiting family', 'play'), I('16:00', '📱', 'وقت شاشة مختار (٣٠ دقيقة)', 'Chosen screen time (30 minutes)', 'learn', 'oak'),
        I('16:30', '🧹', 'مهمة منزلية', 'A house job', 'home'), I(['maghrib', 5], '🕌', 'المغرب جماعة', 'Maghrib together', 'deen'), I('18:00', '🍽️', 'العشاء', 'Dinner', 'home'),
        I('19:00', '🏆', 'مجلس الأسرة وتقييم الأسبوع', 'Family circle and weekly scoreboard', 'deen'), I('20:00', '😴', 'أذكار النوم والنوم', 'Bedtime adhkar and sleep', 'rest')]
    },
    mid: {
      wk: [I('07:00', '☀️', 'الاستيقاظ: «الحمد لله»', 'Wake up: «Alhamdulillah»', 'deen'), I('07:10', '🪥', 'الحمام والأسنان واللبس', 'Toilet, teeth and dressing', 'home'), I('07:30', '🥣', 'الفطور', 'Breakfast', 'home'),
        I('08:00', '🎒', 'الحذاء والمعطف', 'Shoes and coat', 'home'), I('08:50', '🏫', 'المدرسة (Reception)', 'School (Reception)', 'school'), I('15:15', '🍎', 'وجبة خفيفة وحضن 🤗', 'Snack and a cuddle 🤗', 'rest'),
        I('15:45', '🔤', 'الحروف ١٠ دقائق (كتاب الحروف من المدرسة)', 'Phonics, 10 minutes (school phonics book)', 'learn', 'tym'), I('16:00', '🧱', 'لعب حر: مكعبات وتلوين', 'Free play: blocks and colouring', 'play'),
        I('16:45', '🔢', 'العدّ بأشياء حقيقية', 'Counting with real things', 'learn', 'nb'), I(['maghrib', 5], '🕌', 'يقف بجانب بابا في المغرب', 'Stands next to Dad for Maghrib', 'deen'), I('17:30', '🧸', 'ترتيب الألعاب', 'Tidy the toys', 'home'),
        I('17:45', '🍽️', 'العشاء بـ«بسم الله» واليمين', 'Dinner with «Bismillah» and the right hand', 'home'), I('18:30', '🛁', 'الاستحمام والأسنان', 'Bath and teeth', 'home'), I('18:45', '📚', 'قصة قبل النوم', 'Bedtime story', 'learn'), I('19:00', '😴', 'أذكار النوم والنوم', 'Bedtime adhkar and sleep', 'rest')],
      we: [I('07:30', '☀️', 'الاستيقاظ والفطور', 'Wake up and breakfast', 'home'), I('09:00', '🎨', 'رسم وقص ولصق', 'Drawing, cutting and sticking', 'play'), I('09:45', '🔤', 'لعبة الحروف ١٠ دقائق', 'Phonics game, 10 minutes', 'learn', 'tym'),
        I('10:30', '🌳', 'الحديقة', 'The park', 'play'), I('13:00', '🍽️', 'الغداء', 'Lunch', 'home'), I('14:00', '😌', 'راحة هادئة وكتاب صور', 'Quiet rest and a picture book', 'rest'), I('15:00', '🚶', 'نزهة مع الأسرة', 'Family outing', 'play'),
        I('16:30', '📺', 'حلقة واحدة (Numberblocks)', 'One episode (Numberblocks)', 'learn', 'nb'), I(['maghrib', 5], '🕌', 'المغرب مع بابا', 'Maghrib with Dad', 'deen'), I('17:45', '🍽️', 'العشاء', 'Dinner', 'home'),
        I('18:30', '🛁', 'الاستحمام والقصة', 'Bath and story', 'home'), I('19:15', '😴', 'أذكار النوم والنوم', 'Bedtime adhkar and sleep', 'rest')]
    },
    small: {
      wk: [I('07:00', '☀️', 'الاستيقاظ وحضن الصباح', 'Wake up and a morning cuddle', 'rest'), I('07:30', '🥣', 'الفطور', 'Breakfast', 'home'), I('08:45', '🧸', 'الحضانة / لعب مع ماما', 'Nursery / play with Mum', 'school'),
        I('12:00', '🍽️', 'الغداء', 'Lunch', 'home'), I('12:45', '😴', 'قيلولة أو راحة هادئة', 'Nap or quiet rest', 'rest'), I('14:30', '🎨', 'عجين وألوان', 'Play-dough and colours', 'play'), I('15:30', '🎶', 'أناشيد وأصوات الحيوانات', 'Nasheeds and animal sounds', 'learn'),
        I('16:00', '🌳', 'لعب في الخارج', 'Outdoor play', 'play'), I('17:00', '🧸', 'نرتّب الألعاب معًا', 'Tidy toys together', 'home'), I('17:30', '🍽️', 'العشاء', 'Dinner', 'home'), I('18:15', '🛁', 'الاستحمام', 'Bath', 'home'),
        I('18:30', '📚', 'كتاب صور مع بابا أو ماما', 'Picture book with Mum or Dad', 'learn', 'thp'), I('18:45', '😴', '«باسمك اللهم أموت وأحيا» والنوم', '«Bismika Allahumma» and sleep', 'rest')],
      we: [I('07:30', '☀️', 'الاستيقاظ والفطور', 'Wake up and breakfast', 'home'), I('09:00', '🧱', 'لعب مع الإخوة', 'Play with his brothers', 'play'), I('10:30', '🌳', 'الحديقة', 'The park', 'play'), I('12:00', '🍽️', 'الغداء', 'Lunch', 'home'),
        I('12:45', '😴', 'قيلولة', 'Nap', 'rest'), I('15:00', '🚶', 'نزهة مع الأسرة', 'Family outing', 'play'), I('17:30', '🍽️', 'العشاء', 'Dinner', 'home'), I('18:15', '🛁', 'الاستحمام', 'Bath', 'home'), I('18:45', '😴', 'النوم', 'Sleep', 'rest')]
    }
  };

  function dtype(d) { var w = (d || new Date()).getDay(); return w >= 1 && w <= 5 ? 'wk' : 'we'; }
  function items(kid, dt) {   // تعديلات الأهل إن وُجدت، وإلا الافتراضي
    var o = (((S.state.rt || {})[kid.id] || {})[dt]);
    if (o && Object.keys(o).length) return Object.keys(o).map(function (id) { return Object.assign({ id: id }, o[id]); }).filter(function (x) { return x && x.n; });
    return ((DEF[kid.tier] || DEF.big)[dt] || []).map(function (x, i) { return Object.assign({ id: 'd' + i }, x); });
  }
  function timed(kid, d) {
    d = d || new Date(); var t = C.times && C.times(d), list = items(kid, dtype(d));
    var out = list.map(function (x) {
      var at = null;
      if (x.p) { at = t && t[x.p] ? new Date(+t[x.p] + (+x.o || 0) * 60e3) : null; }
      else { var m = /^(\d{1,2}):(\d{2})$/.exec(x.t || ''); if (m) at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +m[1], +m[2]); }
      return at ? Object.assign({ at: at }, x) : null;
    }).filter(Boolean).sort(function (a, b) { return a.at - b.at; });
    var sch = out.filter(function (x) { return x.k === 'school'; })[0], after = sch ? out.filter(function (x) { return x.at > sch.at && x.k !== 'school'; })[0] : null, bed = out.filter(function (x) { return x.k === 'rest' && /😴/.test(x.ic); }).pop();
    return out.filter(function (x) {   // صلاة تقع وقت المدرسة أو بعد النوم تُخفى تلقائيًا
      if (!x.p) return true; if (sch && after && x.at >= sch.at && x.at < after.at) return false; if (bed && x.at > bed.at) return false; return true;
    });
  }
  function nowOf(kid) { var l = timed(kid), n = new Date(), c = -1; l.forEach(function (x, i) { if (x.at <= n) c = i; }); return { l: l, c: c }; }
  C.routine = { timed: timed, nowOf: nowOf, PROG: PROG, TIERPROG: TIERPROG };

  /* ══════════ شريحة التلفاز: ماذا يفعل كل بطل الآن؟ ══════════ */
  TV.SL.kids = function () {
    var ks = C.kids(); if (!ks.length) return TV.SL.home();
    return '<div class="show"><div class="pill big">📋 ' + tx('جدول الأبطال الآن', 'What each hero does now') + ' · ' + h.hm(new Date()) + '</div><div class="rtrow">' + ks.map(function (k) {
      var s = nowOf(k), c = s.l[s.c], nx = s.l.slice(s.c + 1, s.c + 3);
      return '<div class="rtc"><div class="rth"><span class="av">' + esc(k.avatar) + '</span><b>' + esc(k.name) + '</b></div>' +
        (c ? '<div class="rtnow"><div class="ic">' + c.ic + '</div><div>' + esc(L(c.n)) + '</div></div>' : '<div class="rtnow"><div class="ic">😴</div><div>' + tx('نائم', 'Asleep') + '</div></div>') +
        nx.map(function (x) { return '<div class="rtnx"><b>' + h.hm(x.at) + '</b> ' + x.ic + ' ' + esc(L(x.n)) + '</div>'; }).join('') + '</div>';
    }).join('') + '</div></div>';
  };
  TV.SLIDES.push(['kids', '📋', ['جدول الأبطال', 'Heroes\' schedule']]);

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
    if (!ed.k || !C.kid(ed.k)) ed.k = ks[0].id; if (!ed.dt) ed.dt = dtype();
    var kid = C.kid(ed.k), list = items(kid, ed.dt).slice().sort(function (a, b) { return atOf(a) - atOf(b); }), cur = ed.id && list.filter(function (x) { return x.id === ed.id; })[0];
    var modes = '<h2>🧭 ' + tx('وضع شاشة التلفاز', 'TV mode') + '</h2><div class="card"><div class="seg">' + [['guide', tx('🌿 مرشد هادئ (مقترح)', '🌿 Calm guide (suggested)')], ['full', tx('🎠 عرض كامل', '🎠 Full show')]].map(function (m) { return '<button class="' + (((S.state.family || {}).tvMode || 'guide') === m[0] ? 'on' : '') + '" data-act="rtMode" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div><p class="muted" style="margin-top:.4rem">' +
      tx('المرشد الهادئ: الساعة والصلاة وما يفعله كل طفل الآن فقط، وتتغيّر الشاشة كل ٣ دقائق — دليل للبيت لا شاشة تُشاهَد. العرض الكامل: كل الفقرات كل ٢٥ ثانية (للمناسبات).', 'Calm guide: only the clock, prayers and what each child does now, changing every 3 minutes — a guide for the house, not something to watch. Full show: every segment every 25 seconds (for special days).') + '</p></div>';
    var head = '<h2>📋 ' + tx('جدول كل طفل', 'Each child\'s schedule') + '</h2><div class="card"><div class="row" style="flex-wrap:wrap;gap:.35rem">' + ks.map(function (k) { return '<button class="btn sm ' + (k.id === ed.k ? 'gold' : 'ghost') + '" data-act="rtKid" data-id="' + k.id + '">' + esc(k.avatar) + ' ' + esc(k.name) + '</button>'; }).join('') + '</div>' +
      '<div class="seg" style="margin-top:.5rem">' + [['wk', tx('🏫 أيام المدرسة', '🏫 School days')], ['we', tx('🏡 العطلة', '🏡 Weekend')]].map(function (d) { return '<button class="' + (ed.dt === d[0] ? 'on' : '') + '" data-act="rtDt" data-d="' + d[0] + '">' + d[1] + '</button>'; }).join('') + '</div>';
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
