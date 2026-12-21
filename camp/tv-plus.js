/* معسكر القادة — فقرات التلفاز الإضافية:
   آية اليوم وتفكّر · حديث الأسبوع · اسم من أسماء الله · كلمة اليوم · من أنا؟ · مسابقة الأسرة · ساعة المهمة ·
   روتين النوم · وضع الصباح والطقس · بطل الخُلق · شجرة الأسرة · رحلة الأسرة · أفتخر بنفسي · لحظات الأسبوع (صور) ·
   احتفال على الشاشة · تذكير قبل الصلاة · مظهر يتغيّر مع الوقت ورمضان والعيد · الوضع الليلي. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, TV = C.TV, SL = TV.SL;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast, tx = TV.tx, rm = TV.rm, setR = TV.setR;
  function dayNo() { var d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); }
  function weekNo() { return Math.floor((dayNo() + 4) / 7); }
  function pickDay(list, off) { return list.length ? list[(((dayNo() + (off || 0)) % list.length) + list.length) % list.length] : null; }
  function kids() { return C.kids(); }
  function kidOf(id) { return C.kid(id) || kids()[0]; }
  function hm(d) { return h.hm(d); }
  function onTV() { return TV.onTV(); }

  /* ── أصوات لطيفة بلا ملفات ── */
  var actx = null;
  function chime(kind) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
      var notes = kind === 'win' ? [523, 659, 784, 1047] : kind === 'end' ? [784, 659, 523] : [660, 880];
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * .18;
        o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + 1.1);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 1.2);
      });
    } catch (e) { }
  }
  function sayEn(t) { try { var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } }

  /* ══════════ المحتوى ══════════ */
  /* آيات من جزء عمّ للتأمل: [سورة، من، إلى، صورة، موضوع] */
  var AYAT = [
    ['sharh', 5, 6, '🌄', ['مع العسر يسر', 'Ease comes with hardship']], ['ghashiyah', 17, 20, '🐫', ['تفكّر في الإبل والسماء والجبال والأرض', 'Reflect on camels, sky, mountains and earth']],
    ['naba', 6, 11, '⛰️', ['الأرض مهاد والجبال أوتاد', 'The earth a bed, the mountains pegs']], ['abasa', 24, 32, '🌾', ['انظر إلى طعامك', 'Look at your food']],
    ['shams', 1, 4, '☀️', ['الشمس وضحاها', 'The sun and its brightness']], ['tin', 4, 4, '🧒', ['في أحسن تقويم', 'In the best form']],
    ['alaq', 1, 5, '📖', ['اقرأ', 'Read']], ['duha', 3, 5, '🤲', ['ما ودّعك ربك', 'Your Lord has not left you']],
    ['asr', 1, 3, '⏳', ['قيمة الوقت', 'The value of time']], ['zalzalah', 7, 8, '⚖️', ['مثقال ذرة', "An atom's weight"]],
    ['ikhlas', 1, 4, '☝️', ['الله أحد', 'Allah is One']], ['qadr', 1, 5, '🌙', ['ليلة القدر', 'The Night of Decree']],
    ['layl', 5, 7, '🎁', ['من أعطى واتقى', 'Whoever gives and is mindful']], ['balad', 8, 10, '👀', ['ألم نجعل له عينين', 'Did We not give him two eyes?']],
    ['takwir', 1, 3, '🌌', ['إذا الشمس كوّرت', 'When the sun is wrapped up']], ['fil', 1, 5, '🐘', ['أصحاب الفيل', 'The people of the elephant']],
    ['nasr', 1, 3, '🏳️', ['النصر والاستغفار', 'Victory and seeking forgiveness']], ['maun', 1, 7, '🍲', ['لا تمنع الماعون', 'Do not hold back small kindnesses']]
  ];
  var WHO = [
    { a: ['أبو بكر الصديق', 'Abu Bakr as-Siddiq'], ic: '🤝', c: [['أول من أسلم من الرجال الكبار', 'The first grown man to accept Islam'], ['رافق النبي ﷺ في الغار يوم الهجرة', 'He stayed with the Prophet ﷺ in the cave during the Hijrah'], ['أول الخلفاء الراشدين، ولقبه «الصدّيق»', 'The first rightly guided caliph, called «the Truthful»']] },
    { a: ['عمر بن الخطاب', 'Umar ibn al-Khattab'], ic: '⚖️', c: [['كان قويًا يخافه المشركون', 'He was strong and the idolaters feared him'], ['لُقّب بالفاروق لأنه يفرق بين الحق والباطل', 'Called al-Faruq: he separated truth from falsehood'], ['الخليفة الثاني، وفي عهده فُتحت القدس', 'The second caliph; Jerusalem was opened in his time']] },
    { a: ['بلال بن رباح', 'Bilal ibn Rabah'], ic: '📢', c: [['عُذّب في الصحراء وهو يقول: أحدٌ أحد', 'He was tortured in the desert, saying: One, One'], ['اشتراه أبو بكر وأعتقه', 'Abu Bakr bought him and set him free'], ['أول مؤذن في الإسلام', 'The first muezzin in Islam']] },
    { a: ['يوسف عليه السلام', 'Prophet Yusuf (AS)'], ic: '🌾', c: [['رأى في المنام أحد عشر كوكبًا والشمس والقمر', 'He dreamed of eleven stars, the sun and the moon'], ['ألقاه إخوته في البئر', 'His brothers threw him into a well'], ['صار عزيز مصر وسامح إخوته', 'He became a minister of Egypt and forgave his brothers']] },
    { a: ['نوح عليه السلام', 'Prophet Nuh (AS)'], ic: '⛵', c: [['دعا قومه ٩٥٠ سنة', 'He called his people for 950 years'], ['بنى شيئًا ضخمًا على اليابسة', 'He built something huge on dry land'], ['حمل من كل زوجين اثنين في السفينة', 'He carried a pair of every kind on the ark']] },
    { a: ['يونس عليه السلام', 'Prophet Yunus (AS)'], ic: '🐋', c: [['ركب سفينة وغضب من قومه', 'He boarded a ship, upset with his people'], ['دعا: لا إله إلا أنت سبحانك إني كنت من الظالمين', 'He prayed: There is no god but You, glory be to You'], ['ابتلعه الحوت ثم نجّاه الله', 'A whale swallowed him, then Allah saved him']] },
    { a: ['خالد بن الوليد', 'Khalid ibn al-Walid'], ic: '⚔️', c: [['قائد عسكري لم يُهزم في معركة', 'A commander never defeated in battle'], ['أنقذ جيش المسلمين في مؤتة', 'He saved the Muslim army at Mu’tah'], ['لقبه «سيف الله المسلول»', 'His title: «the Drawn Sword of Allah»']] },
    { a: ['خديجة بنت خويلد', 'Khadijah bint Khuwaylid'], ic: '💚', c: [['كانت تاجرة كريمة في مكة', 'She was a generous merchant in Makkah'], ['أول من آمن بالنبي ﷺ', 'The first person to believe in the Prophet ﷺ'], ['زوجة النبي ﷺ وأم المؤمنين', 'Wife of the Prophet ﷺ and Mother of the Believers']] },
    { a: ['موسى عليه السلام', 'Prophet Musa (AS)'], ic: '🌊', c: [['وضعته أمه في صندوق في النهر', 'His mother placed him in a box on the river'], ['كلّمه الله عند الطور', 'Allah spoke to him at Mount Tur'], ['ضرب البحر بعصاه فانشق', 'He struck the sea with his staff and it parted']] },
    { a: ['صلاح الدين الأيوبي', 'Salahuddin al-Ayyubi'], ic: '🏰', c: [['قائد كردي عادل', 'A just Kurdish leader'], ['انتصر في معركة حطين', 'He won the Battle of Hattin'], ['حرّر القدس سنة ١١٨٧ وعفا عن أهلها', 'He freed Jerusalem in 1187 and pardoned its people']] },
    { a: ['إبراهيم عليه السلام', 'Prophet Ibrahim (AS)'], ic: '🔥', c: [['حطّم الأصنام وترك كبيرها', 'He broke the idols and left the biggest one'], ['قال الله للنار: كوني بردًا وسلامًا عليه', 'Allah told the fire: be cool and safe for him'], ['بنى الكعبة مع ابنه إسماعيل', 'He built the Kaaba with his son Ismail']] },
    { a: ['عثمان بن عفان', 'Uthman ibn Affan'], ic: '📜', c: [['كان كريمًا جهّز جيش العسرة', 'He was generous and equipped an army'], ['لقبه «ذو النورين»', 'His title: «the Possessor of Two Lights»'], ['جمع الناس على مصحف واحد', 'He united people on one written Quran']] }
  ];
  var BED = [['🪥', ['أسناني', 'Teeth']], ['🚿', ['الحمّام والوضوء', 'Toilet & wudu']], ['👕', ['ملابس النوم', 'Pyjamas']], ['📖', ['قصة', 'Story']], ['🤲', ['أذكار النوم', 'Bedtime adhkar']], ['😴', ['نوم على الجنب الأيمن', 'Sleep on the right side']]];
  var BAG = [['💧', ['قارورة الماء', 'Water bottle']], ['📚', ['كتاب القراءة', 'Reading book']], ['🍎', ['الوجبة الخفيفة', 'Snack']], ['🧥', ['المعطف', 'Coat']], ['🎒', ['الواجب', 'Homework']]];
  var JOURNEY = [[0, '🕋', ['مكة', 'Makkah'], ['هنا وُلد النبي ﷺ وبدأ الوحي', 'Where the Prophet ﷺ was born and revelation began']], [300, '🌴', ['المدينة', 'Madinah'], ['مدينة الهجرة وأول مسجد بُني', 'City of the Hijrah and the first mosque']], [900, '🕌', ['القدس', 'Jerusalem'], ['المسجد الأقصى أولى القبلتين', 'Al-Aqsa, the first qiblah']], [1800, '🏛️', ['دمشق', 'Damascus'], ['عاصمة الأمويين والجامع الكبير', 'Umayyad capital and its great mosque']], [3000, '📚', ['بغداد', 'Baghdad'], ['بيت الحكمة وعلماء الدنيا', 'The House of Wisdom']], [4500, '🏺', ['القاهرة', 'Cairo'], ['الأزهر منارة العلم', 'Al-Azhar, a lighthouse of learning']], [6500, '🕍', ['القيروان', 'Kairouan'], ['من أقدم مساجد إفريقيا', 'One of Africa’s oldest mosques']], [9000, '🌹', ['قرطبة', 'Córdoba'], ['الأندلس ومكتباتها العظيمة', 'Al-Andalus and its great libraries']], [12000, '🌉', ['إسطنبول', 'Istanbul'], ['الفتح الذي بشّر به النبي ﷺ', 'The conquest the Prophet ﷺ foretold']]];

  /* ══════════ الشرائح ══════════ */
  function show(inner, cls) { return '<div class="show ' + (cls || '') + '">' + inner + '</div>'; }
  function pill(t) { return '<div class="pill big">' + t + '</div>'; }

  SL.ayah = function () {
    var a = pickDay(AYAT, rm().ay || 0), su = window.SURAHS && window.SURAHS[a[0]];
    if (!su) { TV.ensureSurah(a[0]).then(C.render, function () { }); return show('<h1>📖 …</h1>'); }
    var idx = (window.SURAH_INDEX || []).filter(function (s) { return s.slug === a[0]; })[0] || {};
    var vs = su.verses.slice(a[1] - 1, a[2]);
    return show(pill('📖 ' + tx('آية اليوم · تفكّر', 'Ayah of the day · Reflect') + ' — ' + L(a[4])) +
      TV.mushaf({ name: (idx.nameAr || '').replace(/^سورة\s*/, ''), verses: vs, from: a[1], on: -1, slug: a[0] }) +
      '<p style="font-size:clamp(1rem,1.7vw,1.5rem);font-weight:700;color:#DCEBE6;margin-top:.3rem;max-width:70rem">' + vs.map(function (v) { return esc(v.trans ? L([v.trans.ar, v.trans.en]) : ''); }).join(' ') + '</p>');
  };
  var hadLoading = {};
  SL.hadith = function () {
    window.HADITHS = window.HADITHS || {};
    var n = (weekNo() + (rm().hd || 0)) % 42, slug = 'h' + String(n + 1).padStart(2, '0'), hd = window.HADITHS[slug];
    if (!hd) { if (!hadLoading[slug]) { hadLoading[slug] = 1; TV.loadScript('../corners/little-district/pages/hadith-data/' + slug + '.js').then(C.render, function () { }); } return show('<h1>📜 …</h1>'); }
    var m = hd.matn || {}, txt = m.ar || '', short = txt.length > 260 ? txt.slice(0, 260) + '…' : txt;
    return show(pill('📜 ' + tx('حديث الأسبوع', 'Hadith of the week') + ' · ' + tx('الأربعون النووية', 'The Forty') + ' ' + N(n + 1)) +
      '<div class="panel wide" style="text-align:center"><div class="ay" style="font-size:clamp(1.5rem,3.1vw,2.8rem);line-height:2;color:var(--night)">«' + esc(short) + '»</div>' +
      '<p dir="ltr" style="font-size:clamp(.95rem,1.5vw,1.35rem);color:var(--soft);font-weight:700;margin-top:.5rem">' + esc((m.en || '').slice(0, 300)) + '</p>' +
      '<p class="muted" style="margin-top:.4rem">' + esc(hd.narrator ? L([hd.narrator.ar, hd.narrator.en]) : '') + ' · ' + esc(hd.source ? L([hd.source.ar, hd.source.en]) : '') + '</p></div>' +
      '<p class="soft">' + tx('نحفظه هذا الأسبوع ونسمّعه في مجلس الجمعة', 'We memorise it this week and recite it at the Friday council') + '</p>');
  };
  SL.name = function () {
    var x = pickDay(C.NAMES || [], rm().nm || 0); if (!x) return SL.home();
    return show(pill('✨ ' + tx('اسم من أسماء الله الحسنى', 'A beautiful name of Allah')) + '<div class="ay" style="font-size:clamp(4rem,10vw,8.5rem);color:var(--gold2);line-height:1.4">' + esc(x.n) + '</div><h2 class="mid" style="justify-content:center">' + esc(x.en) + '</h2>' +
      '<div class="grid g2 wide"><div class="panel" style="text-align:center"><b>💡 ' + tx('معناه', 'Its meaning') + '</b><div style="font-size:clamp(1.2rem,2.3vw,2rem);font-weight:900;margin-top:.4rem">' + esc(h.lang() ? x.se : x.sa) + '</div></div>' +
      '<div class="panel" style="text-align:center"><b>🌱 ' + tx('أثره في سلوكي', 'How it changes me') + '</b><div style="font-size:clamp(1.1rem,2vw,1.7rem);font-weight:800;margin-top:.4rem">' + esc(h.lang() ? x.ee : x.ea) + '</div></div></div>');
  };
  SL.word = function () {
    var SC = C.SCHOOL, en = pickDay(SC.SPELL, rm().wd || 0), arq = pickDay(SC.BANKS['y4-ar'], rm().wd || 0);
    return show(pill('🔤 ' + tx('كلمة اليوم', 'Word of the day')) + '<div class="grid g2 wide">' +
      '<div class="panel" style="text-align:center"><b>🇬🇧 English</b><div dir="ltr" style="font-family:Nunito;font-size:clamp(3rem,7vw,6rem);font-weight:900;color:var(--sky);letter-spacing:.04em">' + esc(en[0]) + '</div><div dir="ltr" style="font-size:clamp(1rem,1.8vw,1.6rem);font-weight:700">' + esc(en[1]) + '</div><p class="muted">' + tx('من كلمات الإملاء الرسمية للسنة ٣–٤', 'From the statutory Year 3/4 spellings') + '</p></div>' +
      '<div class="panel" style="text-align:center"><b>🌙 العربية</b><div class="ay" style="font-size:clamp(3rem,7vw,6rem);color:var(--pine)">' + esc(arq.q) + '</div><div dir="ltr" style="font-size:clamp(1.3rem,2.4vw,2.2rem);font-weight:900">= ' + esc(arq.o[0]) + '</div><p class="muted">' + tx('استعملها في جملة على العشاء!', 'Use it in a sentence at dinner!') + '</p></div></div>');
  };
  SL.who = function () {
    var w = rm().who || {}, x = WHO[((w.i || 0) % WHO.length + WHO.length) % WHO.length], c = Math.max(1, Math.min(3, w.c || 1));
    return show(pill('🕵️ ' + tx('من أنا؟', 'Who am I?')) + '<div style="font-size:clamp(4rem,9vw,7rem);line-height:1">' + (w.rev ? x.ic : '❓') + '</div>' +
      '<div class="wide" style="display:grid;gap:.7rem">' + x.c.map(function (cl, i) { return '<div class="panel clue' + (i < c ? '' : ' hid') + '"><b>' + tx('الدليل', 'Clue') + ' ' + N(i + 1) + ':</b> ' + (i < c ? esc(L(cl)) : '…') + '</div>'; }).join('') + '</div>' +
      (w.rev ? '<h1 class="huge" style="color:var(--gold2)">' + esc(L(x.a)) + '</h1>' : '<p class="soft">' + tx('من يعرف؟ ارفع يدك!', 'Who knows? Put your hand up!') + '</p>'));
  };
  /* مسابقة الأسرة */
  var QB = { y4: ['y4-isl', 'y4-sci', 'y4-hum', 'y4-gram'], rec: ['rec-isl', 'rec-world'], nur: ['rec-world'] };
  SL.quiz = function () {
    var z = rm().quiz; if (!z || !C.SCHOOL.BANKS[z.b]) return show('<div style="font-size:6rem">🎯</div><h1 class="huge">' + tx('مسابقة الأسرة', 'Family quiz') + '</h1><p class="soft">' + tx('بابا يختار السؤال من الهاتف…', 'Dad picks a question from the phone…') + '</p>');
    var q = C.SCHOOL.BANKS[z.b][z.i], k = kidOf(z.k), right = L(q.o[0]), opts = (z.ord || [0, 1, 2, 3]).filter(function (i) { return q.o[i] != null; }).map(function (i) { return L(q.o[i]); });
    var emo = /^\p{Extended_Pictographic}/u.test(right), en = typeof q.q === 'string';
    return show('<div class="who-big"><div class="av">' + esc(k.avatar) + '</div><div><h2 class="mid" style="color:#fff">' + tx('سؤال لـ', 'A question for') + ' ' + esc(k.name) + '</h2><div class="rk">🎯 ' + tx('مسابقة الأسرة', 'Family quiz') + '</div></div></div>' +
      '<div class="panel wide tvq"><div class="qp big"' + (en ? ' dir="ltr"' : '') + ' style="font-size:clamp(1.8rem,4vw,3.6rem)">' + esc(L(q.q)) + '</div><div class="opts">' + opts.map(function (o, i) {
        return '<div class="opt tvopt' + (z.rev ? (o === right ? ' right' : ' dim') : '') + '"' + (en ? ' dir="ltr"' : '') + '><b style="opacity:.5;margin-inline-end:.6rem">' + 'ABCD'[i] + '</b>' + (emo ? '<span class="emo">' + o + '</span>' : esc(o)) + '</div>';
      }).join('') + '</div>' + (z.rev && q.x ? '<p class="muted" dir="ltr" style="margin-top:.6rem;font-size:1.2rem">' + esc(q.x) + '</p>' : '') + '</div>');
  };
  /* ساعة المهمة */
  SL.timer = function () {
    var t = rm().timer || {}, left = Math.max(0, Math.round(((t.end || 0) - Date.now()) / 1000)), done = t.end && left <= 0;
    return show(pill('⏱️ ' + esc(t.l || tx('ساعة المهمة', 'Task timer'))) + (done ? '<div style="font-size:clamp(5rem,12vw,10rem)">🎉</div><h1 class="huge">' + tx('انتهى الوقت! أحسنتم', 'Time’s up! Well done') + '</h1>' :
      '<div class="tvclock big" id="tv-timer" dir="ltr">' + mmss(left) + '</div><div class="bar thick wide"><i id="tv-timer-bar" style="width:' + (t.dur ? Math.round(left / t.dur * 100) : 0) + '%"></i></div><p class="soft">' + tx('هيا يا أبطال، الوقت يمضي!', 'Go, heroes — the clock is ticking!') + '</p>'));
  };
  function mmss(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  var timerDoneFor = 0;
  setInterval(function () {
    if (!onTV()) return; var t = rm().timer, el = document.getElementById('tv-timer'); if (!t || !t.end) return;
    var left = Math.max(0, Math.round((t.end - Date.now()) / 1000));
    if (el) { el.textContent = mmss(left); var b = document.getElementById('tv-timer-bar'); if (b && t.dur) b.style.width = Math.round(left / t.dur * 100) + '%'; }
    if (left <= 0 && timerDoneFor !== t.end && Date.now() - t.end < 5000) { timerDoneFor = t.end; chime('win'); C.render(); }
  }, 1000);
  /* روتين النوم */
  SL.bed = function () {
    var b = rm().bed || {}, st = b.d === C.dkey() ? (b.k || {}) : {};
    return show('<h1 class="huge">🌙 ' + tx('روتين النوم', 'Bedtime routine') + '</h1><div class="bedg wide"><div></div>' + BED.map(function (s) { return '<div class="bh"><span>' + s[0] + '</span>' + L(s[1]) + '</div>'; }).join('') +
      kids().map(function (k) { var m = st[k.id] || {}, all = BED.every(function (s, i) { return m[i]; }); return '<div class="bk">' + esc(k.avatar) + ' ' + esc(k.name) + (all ? ' 🌟' : '') + '</div>' + BED.map(function (s, i) { return '<div class="bc' + (m[i] ? ' on' : '') + '">' + (m[i] ? '✅' : '') + '</div>'; }).join(''); }).join('') +
      '</div><p class="ay soft" style="font-size:clamp(1.2rem,2.2vw,2rem)">«بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا»</p>');
  };
  /* وضع الصباح والطقس */
  var wx = { at: 0, d: null };
  function weather() {
    var c = (S.state.family || {}).city; if (!c || c.lat == null) return null;
    if (Date.now() - wx.at > 30 * 60e3) {
      wx.at = Date.now();
      fetch('https://api.open-meteo.com/v1/forecast?latitude=' + c.lat + '&longitude=' + c.lng + '&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1')
        .then(function (r) { return r.json(); }).then(function (j) { wx.d = j; C.render(); }, function () { });
    }
    return wx.d;
  }
  function wIcon(c) { return c === 0 ? '☀️' : c <= 2 ? '🌤️' : c === 3 ? '☁️' : c <= 48 ? '🌫️' : c <= 67 ? '🌧️' : c <= 77 ? '❄️' : c <= 82 ? '🌦️' : '⛈️'; }
  SL.morning = function () {
    var w = weather(), cur = w && w.current, dl = w && w.daily, rain = dl && dl.precipitation_probability_max && dl.precipitation_probability_max[0];
    var school = new Date().getDay() >= 1 && new Date().getDay() <= 5, sab = (C.ADHKAR.filter(function (g) { return g.id === 'sabah'; })[0] || C.ADHKAR[0]).items[0];
    return show('<div class="tvclock big">' + hm(new Date()) + '</div><h1 class="huge">☀️ ' + tx('صباح الخير يا أبطال!', 'Good morning, heroes!') + '</h1>' +
      '<div class="grid g3 wide">' +
      '<div class="panel" style="text-align:center"><b>🌦️ ' + tx('طقس اليوم', "Today's weather") + '</b>' + (cur ? '<div style="font-size:4rem">' + wIcon(cur.weather_code) + '</div><div style="font-size:2rem;font-weight:900">' + N(Math.round(cur.temperature_2m)) + '°</div><div class="muted">' + N(Math.round(dl.temperature_2m_min[0])) + '° – ' + N(Math.round(dl.temperature_2m_max[0])) + '°</div>' + (rain >= 50 ? '<div class="pill b">☂️ ' + tx('خذ المظلة', 'Take an umbrella') + '</div>' : cur.temperature_2m < 8 ? '<div class="pill b">🧥 ' + tx('البس المعطف', 'Wear your coat') + '</div>' : '') : '<p class="muted">…</p>') + '</div>' +
      '<div class="panel" style="text-align:center"><b>🤲 ' + tx('ذكر الصباح', 'Morning dhikr') + '</b><div class="ay" style="font-size:clamp(1rem,1.6vw,1.4rem);line-height:2">' + esc(sab.ar.slice(0, 160)) + '</div></div>' +
      '<div class="panel"><b>🎒 ' + (school ? tx('حقيبتي اليوم', 'My bag today') : tx('يوم عطلة: خطة اليوم', 'Day off: today’s plan')) + '</b>' + (school ? BAG.map(function (x) { return '<div class="srow">⬜ ' + x[0] + ' ' + L(x[1]) + '</div>'; }).join('') : '<div class="srow">⚽ ' + tx('لعب وحركة', 'Play and sport') + '</div><div class="srow">📖 ' + tx('حفظ ومراجعة', 'Quran revision') + '</div><div class="srow">🏞️ ' + tx('نزهة الأسرة', 'Family outing') + '</div>') + '</div></div>');
  };
  /* بطل الخُلق */
  SL.hero = function () {
    var x = rm().hero; if (!x || !x.k) return show('<div style="font-size:6rem">🏅</div><h1 class="huge">' + tx('بطل خُلق الأسبوع', 'Character hero of the week') + '</h1><p class="soft">' + tx('يُعلن في مجلس الجمعة', 'Announced at the Friday council') + '</p>');
    var k = kidOf(x.k);
    return show('<div class="medal">🏅</div>' + pill('🌿 ' + tx('بطل خُلق الأسبوع', 'Character hero of the week')) + '<div class="who-big"><div class="av">' + esc(k.avatar) + '</div><h1 class="huge">' + esc(k.name) + '</h1></div>' +
      (x.why ? '<div class="panel wide" style="text-align:center;font-size:clamp(1.4rem,3vw,2.6rem);font-weight:900">' + esc(x.why) + '</div>' : '') + '<p class="soft">' + tx('«إنّ من أحبّكم إليّ أحسنَكم أخلاقًا» — رواه البخاري (٣٧٥٩)', '«The most beloved of you to me are those best in character» — al-Bukhari') + '</p>');
  };
  /* شجرة الأسرة: ورقة لكل مهمة معتمدة هذا الأسبوع، وثمرة لكل ٢٠ */
  function weekDone() {
    var n = 0, d = new Date(); for (var i = 0; i < 7; i++) { var day = (S.state.log || {})[C.dkey(d)] || {}; Object.keys(day).forEach(function (k) { Object.keys(day[k] || {}).forEach(function (m) { if (day[k][m] && day[k][m].s === 'a') n++; }); }); d.setDate(d.getDate() - 1); }
    return n;
  }
  function rnd(seed) { var x = Math.sin(seed) * 10000; return x - Math.floor(x); }
  SL.tree = function () {
    var n = weekDone(), fruits = Math.floor(n / 20), leaves = '', i;
    for (i = 0; i < Math.min(n, 160); i++) { var a = rnd(i + 1) * Math.PI * 2, r = Math.sqrt(rnd(i + 99)) * 1, x = 200 + Math.cos(a) * r * 150, y = 150 + Math.sin(a) * r * 100; leaves += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="9" ry="5.5" transform="rotate(' + Math.round(rnd(i + 7) * 180) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="hsl(' + (95 + Math.round(rnd(i + 3) * 50)) + ',55%,' + (38 + Math.round(rnd(i + 5) * 18)) + '%)"/>'; }
    for (i = 0; i < Math.min(fruits, 20); i++) { var fa = rnd(i + 500) * Math.PI * 2, fr = Math.sqrt(rnd(i + 600)) * .85; leaves += '<circle cx="' + (200 + Math.cos(fa) * fr * 140).toFixed(1) + '" cy="' + (150 + Math.sin(fa) * fr * 90).toFixed(1) + '" r="10" fill="#E2622B" stroke="#fff" stroke-width="2"/>'; }
    var svg = '<svg viewBox="0 0 400 400" class="treesvg"><ellipse cx="200" cy="385" rx="140" ry="12" fill="rgba(0,0,0,.25)"/><path d="M188 385 C190 300 180 260 170 230 L190 240 C195 210 200 200 200 180 C202 205 206 215 212 240 L230 228 C220 262 210 300 212 385Z" fill="#7A4E2D"/>' +
      (n ? '' : '<circle cx="200" cy="170" r="6" fill="#43A574"/>') + leaves + '</svg>';
    return show('<h1 class="huge">🌳 ' + tx('شجرة الأسرة', 'Our family tree') + '</h1>' + svg + '<h2 class="mid" style="justify-content:center">🍃 ' + N(n) + ' ' + tx('ورقة', 'leaves') + ' · 🍊 ' + N(fruits) + ' ' + tx('ثمرة', 'fruits') + '</h2><p class="soft">' + tx('كل مهمة يعتمدها الوالدان ورقة، وكل ٢٠ ورقة ثمرة. «كلمةً طيبةً كشجرةٍ طيبة»', 'Every approved mission is a leaf; every 20 leaves a fruit. «A good word is like a good tree»') + '</p>');
  };
  /* رحلة الأسرة */
  function famStars() { return kids().reduce(function (s, k) { return s + C.stats(k.id).life; }, 0); }
  SL.journey = function () {
    var st = famStars(), cur = 0; JOURNEY.forEach(function (j, i) { if (st >= j[0]) cur = i; });
    var nx = JOURNEY[cur + 1], pct = nx ? Math.round((st - JOURNEY[cur][0]) / (nx[0] - JOURNEY[cur][0]) * 100) : 100;
    return show('<h1 class="huge">🐪 ' + tx('رحلة الأسرة', 'Our family journey') + '</h1><div class="jpath wide">' + JOURNEY.map(function (j, i) { return '<div class="' + (i < cur ? 'done' : i === cur ? 'on' : '') + '"><span>' + (i === cur ? '🐪' : j[1]) + '</span><b>' + L(j[2]) + '</b><small>' + N(j[0]) + '⭐</small></div>'; }).join('') + '</div>' +
      '<div class="panel wide" style="text-align:center"><div style="font-size:3rem">' + JOURNEY[cur][1] + '</div><b style="font-size:clamp(1.4rem,3vw,2.6rem)">' + tx('نحن الآن في', 'We are now in') + ' ' + L(JOURNEY[cur][2]) + '</b><p style="font-size:1.3rem;font-weight:700">' + L(JOURNEY[cur][3]) + '</p>' +
      (nx ? '<div class="bar thick" style="background:#EFE7D2"><i style="width:' + pct + '%"></i></div><p class="muted" style="font-size:1.2rem">' + tx('بقي', 'Only') + ' ' + N(nx[0] - st) + ' ⭐ ' + tx('للوصول إلى', 'stars to reach') + ' ' + L(nx[2]) + '</p>' : '<p>🎉 ' + tx('أتممنا الرحلة!', 'Journey complete!') + '</p>') + '</div>');
  };
  /* أفتخر بنفسي */
  SL.proud = function () {
    var p = S.state.proud || {}, days = Object.keys(p).sort().reverse(), list = [];
    days.slice(0, 3).forEach(function (d) { Object.keys(p[d] || {}).forEach(function (kid) { if (p[d][kid] && list.length < 6) list.push({ k: kidOf(kid), t: p[d][kid], d: d }); }); });
    return show('<h1 class="huge">💪 ' + tx('أفتخر بنفسي لأن…', 'I am proud of myself because…') + '</h1>' + (list.length ? '<div class="grid g2 wide">' + list.map(function (x) { return '<div class="panel"><div class="row"><span style="font-size:2.6rem">' + esc(x.k.avatar) + '</span><b style="font-size:1.4rem">' + esc(x.k.name) + '</b></div><div style="font-size:clamp(1.2rem,2.4vw,2rem);font-weight:800;margin-top:.4rem">«' + esc(x.t) + '»</div></div>'; }).join('') + '</div>' : '<p class="soft" style="font-size:1.5rem">' + tx('اكتب في المقرّ: لماذا تفتخر بنفسك اليوم؟', 'Write it on your home page: why are you proud of yourself today?') + '</p>'));
  };
  /* لحظات الأسبوع: صور الأسرة */
  function photos() { var p = S.state.photos || {}; return Object.keys(p).map(function (id) { return Object.assign({ id: id }, p[id]); }).filter(function (x) { return x && x.u; }).sort(function (a, b) { return b.t - a.t; }); }
  SL.photos = function () {
    var ph = photos(); if (!ph.length) return show('<div style="font-size:6rem">📸</div><h1 class="huge">' + tx('لحظات الأسبوع', 'Moments of the week') + '</h1><p class="soft">' + tx('أضف صورًا من الهاتف: الريموت ← لحظات الأسبوع', 'Add photos from the phone: Remote → Moments') + '</p>');
    var x = ph[Math.floor(Date.now() / 12000) % ph.length];
    return '<div class="photo"><img class="bg" src="' + esc(x.u) + '" alt=""><img class="fg" src="' + esc(x.u) + '" alt=""><div class="cap">📸 ' + esc(x.c || tx('لحظات الأسبوع', 'Moments of the week')) + '</div></div>';
  };
  setInterval(function () { if (onTV() && (rm().v === 'photos')) C.render(); }, 12000);

  /* تسجيل الشرائح الجديدة */
  var NEW = [['morning', '🌅', ['وضع الصباح', 'Morning']], ['ayah', '📖', ['آية اليوم', 'Ayah of the day']], ['hadith', '📜', ['حديث الأسبوع', 'Hadith of the week']], ['name', '✨', ['اسم من أسماء الله', 'Name of Allah']], ['word', '🔤', ['كلمة اليوم', 'Word of the day']],
    ['who', '🕵️', ['من أنا؟', 'Who am I?']], ['quiz', '🎯', ['مسابقة الأسرة', 'Family quiz']], ['timer', '⏱️', ['ساعة المهمة', 'Task timer']], ['bed', '🌙', ['روتين النوم', 'Bedtime']],
    ['hero', '🏅', ['بطل الخُلق', 'Character hero']], ['tree', '🌳', ['شجرة الأسرة', 'Family tree']], ['journey', '🐪', ['رحلة الأسرة', 'Family journey']], ['proud', '💪', ['أفتخر بنفسي', 'Proud of myself']], ['photos', '📸', ['لحظات الأسبوع', 'Moments']]];
  var calmAt = TV.SLIDES.map(function (s) { return s[0]; }).indexOf('calm');
  Array.prototype.splice.apply(TV.SLIDES, [calmAt, 0].concat(NEW));
  TV.ROTATE.length = 0;
  ['home', 'now', 'ayah', 'dyk', 'prayer', 'challenge', 'name', 'week', 'team', 'tree', 'journey', 'hadith', 'word', 'countdown', 'photos', 'proud'].forEach(function (v) { TV.ROTATE.push(v); });

  /* ══════════ الريموت: أدوات كل شريحة ══════════ */
  var X = TV.CTX;
  function btn(act, label, cls, data) { return '<button class="btn ' + (cls || 'ghost') + '" data-act="' + act + '"' + (data || '') + '>' + label + '</button>'; }
  function row(html) { return '<div class="row" style="justify-content:center;margin:.6rem 0">' + html + '</div>'; }
  X.ayah = function () { var a = pickDay(AYAT, rm().ay || 0); return '<div class="card">' + row(btn('pAyPlay', '▶ ' + tx('استمع على التلفاز', 'Play on the TV'), 'gold', ' data-s="' + a[0] + '" data-f="' + a[1] + '" data-t="' + a[2] + '"') + btn('pNext', '🔀 ' + tx('آية أخرى', 'Another ayah'), 'ghost', ' data-k="ay"')) + '</div>'; };
  X.hadith = function () { return row(btn('pNext', '🔀 ' + tx('حديث آخر', 'Another hadith'), 'ghost', ' data-k="hd"')); };
  X.name = function () { return row(btn('pNext', '🔀 ' + tx('اسم آخر', 'Another name'), 'ghost', ' data-k="nm"')); };
  X.word = function () { var en = pickDay(C.SCHOOL.SPELL, rm().wd || 0); return row(btn('pSay', '🔊 ' + tx('انطق الكلمة', 'Say the word'), 'gold', ' data-w="' + esc(en[0]) + '"') + btn('pNext', '🔀 ' + tx('كلمة أخرى', 'Another word'), 'ghost', ' data-k="wd"')); };
  X.who = function () { var w = rm().who || {}, x = WHO[((w.i || 0) % WHO.length + WHO.length) % WHO.length]; return '<div class="card"><p class="muted">🤫 ' + esc(L(x.a)) + '</p>' + row(btn('pWho', '➕ ' + tx('دليل آخر', 'Next clue'), 'gold', ' data-x="c"') + btn('pWho', '👁 ' + tx('اكشف', 'Reveal'), 'ghost', ' data-x="r"') + btn('pWho', '🔀 ' + tx('شخصية أخرى', 'Another one'), 'ghost', ' data-x="n"')) + '</div>'; };
  X.quiz = function () {
    var z = rm().quiz, q = z && C.SCHOOL.BANKS[z.b] && C.SCHOOL.BANKS[z.b][z.i];
    return '<h2>🎯 ' + tx('اختر لمن السؤال', 'Choose who answers') + '</h2>' + row(kids().map(function (k) { return btn('pQuiz', esc(k.avatar) + ' ' + esc(k.name), z && z.k === k.id ? 'gold' : 'ghost', ' data-k="' + k.id + '"'); }).join('')) +
      (q ? '<div class="card"><p><b>' + esc(L(q.q)) + '</b></p><p class="muted">✅ ' + esc(L(q.o[0])) + '</p>' + row(btn('pQrev', '👁 ' + tx('اكشف الإجابة', 'Reveal the answer'), 'gold') + btn('pQstar', '⭐ ' + tx('نجمة لـ', 'A star for') + ' ' + esc(kidOf(z.k).name), 'ghost')) + '</div>' : '');
  };
  X.timer = function () { return '<div class="card"><div class="form"><label>' + tx('المهمة', 'Task') + '<input type="text" data-k="tm-l" maxlength="40" placeholder="' + tx('ترتيب الغرف', 'Tidy the rooms') + '"></label></div>' + row([5, 10, 15, 20, 30].map(function (m) { return btn('pTimer', N(m) + ' ' + tx('د', 'min'), 'gold', ' data-m="' + m + '"'); }).join('') + btn('pTimer', '⏹', 'ghost', ' data-m="0"')) + '</div>'; };
  X.bed = function () {
    var b = rm().bed || {}, st = b.d === C.dkey() ? (b.k || {}) : {};
    return kids().map(function (k) { var m = st[k.id] || {}; return '<div class="card" style="margin-bottom:.5rem"><b>' + esc(k.avatar) + ' ' + esc(k.name) + '</b><div style="margin-top:.4rem">' + BED.map(function (s, i) { return '<button class="chip' + (m[i] ? ' on' : '') + '" data-act="pBed" data-k="' + k.id + '" data-i="' + i + '">' + (m[i] ? '✅ ' : '') + s[0] + ' ' + L(s[1]) + '</button>'; }).join('') + '</div></div>'; }).join('');
  };
  X.hero = function () { var x = rm().hero || {}; return '<div class="card"><div class="form"><label>' + tx('البطل', 'Hero') + '<select data-k="hr-k">' + kids().map(function (k) { return '<option value="' + k.id + '"' + (x.k === k.id ? ' selected' : '') + '>' + esc(k.avatar) + ' ' + esc(k.name) + '</option>'; }).join('') + '</select></label><label>' + tx('لماذا؟', 'Why?') + '<input type="text" data-k="hr-w" maxlength="90" value="' + esc(x.why || '') + '" placeholder="' + tx('سامح أخاه وساعد أمه دون أن يُطلب منه', 'Forgave his brother and helped Mum without being asked') + '"></label></div>' + row(btn('pHero', '🏅 ' + tx('أعلن على التلفاز', 'Announce on the TV'), 'gold')) + '</div>'; };
  X.photos = function () {
    var ph = photos();
    return '<div class="card"><p class="muted">' + tx('الصور تُحفظ في حساب الأسرة الخاص ولا يراها غيركم.', 'Photos are saved in your private family account only.') + '</p><div class="form"><label>' + tx('الصورة', 'Photo') + '<input type="file" accept="image/*,video/*" multiple data-k="ph-f"></label><label>' + tx('تعليق', 'Caption') + '<input type="text" data-k="ph-c" maxlength="60"></label></div>' + row(btn('pPhoto', '📤 ' + tx('ارفع واعرض (صور أو فيديوهات)', 'Upload and show (photos or videos)'), 'gold')) + '</div>' +
      (vids().length ? '<h3 style="margin-top:.8rem">🎬 ' + tx('فيديوهات العيلة', 'Family videos') + '</h3>' + vids().map(function (x) { return '<div class="row" style="border-bottom:1px dashed var(--line);padding:.35rem 0"><b style="flex:1">🎬 ' + esc(x.c || tx('فيديو', 'Video')) + ' <small class="muted">' + N(Math.round((x.mb || 0))) + ' MB</small></b><button class="btn sm gold" data-act="pVidPlay" data-id="' + x.id + '">▶ ' + tx('على التلفاز', 'On the TV') + '</button><button class="btn sm ghost" data-act="pVidDel" data-id="' + x.id + '">🗑</button></div>'; }).join('') : '') +
      (ph.length ? '<div class="phlist">' + ph.slice(0, 12).map(function (x) { return '<div><img src="' + esc(x.u) + '" alt=""><button class="btn sm ghost" data-act="pPhDel" data-id="' + x.id + '">🗑</button></div>'; }).join('') + '</div>' : '');
  };
  X.home = X.prayer = function () { return '<div class="card">' + row(btn('pCeleb', '🎉 ' + tx('احتفال على الشاشة الآن', 'Celebrate on the TV now'), 'gold')) + '</div>'; };

  A.pNext = function (el) { var k = el.dataset.k; setR(k, (rm()[k] || 0) + 1); };
  A.pAyPlay = function (el) { setR('q', { slug: el.dataset.s, i: +el.dataset.f - 1, end: +el.dataset.t - 1, rc: ((rm().q || {}).rc) || C.RECITERS[0][0], rep: 1, cmd: 'play', t: Date.now() }); toast('▶'); };
  A.pSay = function (el) { setR('say', { w: el.dataset.w, t: Date.now() }); };
  A.pWho = function (el) { var w = Object.assign({ i: 0, c: 1, rev: false }, rm().who || {}), x = el.dataset.x; if (x === 'c') w.c = Math.min(3, (w.c || 1) + 1); if (x === 'r') { w.rev = true; w.c = 3; } if (x === 'n') w = { i: (w.i || 0) + 1, c: 1, rev: false }; setR('who', w); };
  A.pQuiz = function (el) {
    var k = C.kid(el.dataset.k), lv = C.SCHOOL.levelOf(k), b = QB[lv][Math.floor(Math.random() * QB[lv].length)], bank = C.SCHOOL.BANKS[b];
    var i = Math.floor(Math.random() * bank.length), ord = [0, 1, 2, 3].slice(0, bank[i].o.length).sort(function () { return Math.random() - .5; });
    setR('quiz', { k: k.id, b: b, i: i, ord: ord, rev: false }); setR('v', 'quiz');
  };
  A.pQrev = function () { var z = Object.assign({}, rm().quiz); z.rev = true; setR('quiz', z); };
  A.pQstar = function () { var z = rm().quiz; if (!z) return; S.set(['adj', C.uid()], { k: z.k, amt: 1, note: '🎯 ' + tx('مسابقة الأسرة', 'Family quiz'), t: Date.now(), src: 'quiz', d: C.dkey() }); setR('celeb', { k: z.k, m: tx('إجابة صحيحة!', 'Correct answer!'), t: Date.now() }); toast('⭐'); };
  A.pTimer = function (el) { var m = +el.dataset.m; if (!m) { setR('timer', {}); return; } setR('timer', { l: h.val('tm-l') || tx('ساعة المهمة', 'Task timer'), end: Date.now() + m * 60e3, dur: m * 60 }); setR('v', 'timer'); };
  A.pBed = function (el) { var b = rm().bed || {}; if (b.d !== C.dkey()) b = { d: C.dkey(), k: {} }; b = JSON.parse(JSON.stringify(b)); var k = el.dataset.k, i = el.dataset.i; b.k[k] = b.k[k] || {}; b.k[k][i] = !b.k[k][i]; setR('bed', b); if (BED.every(function (s, j) { return b.k[k][j]; })) setR('celeb', { k: k, m: tx('جاهز للنوم! تصبح على خير', 'Ready for bed! Good night'), t: Date.now() }); };
  A.pHero = function () { setR('hero', { k: h.val('hr-k'), why: h.val('hr-w'), wk: weekNo() }); setR('v', 'hero'); setR('celeb', { k: h.val('hr-k'), m: tx('بطل خُلق الأسبوع!', 'Character hero of the week!'), t: Date.now() }); };
  A.pCeleb = function () { setR('celeb', { m: tx('ما شاء الله! أحسنتم يا أبطال', 'Ma sha Allah! Well done, heroes'), t: Date.now() }); };
  function vids() { var v = S.state.videos || {}; return Object.keys(v).map(function (id) { return Object.assign({ id: id }, v[id]); }).filter(function (x) { return x && x.u; }).sort(function (a, b) { return b.t - a.t; }); }
  A.pVidPlay = function (el) { var x = (S.state.videos || {})[el.dataset.id]; if (!x) return; setR('media', { u: x.u, n: '🎬 ' + (x.c || tx('فيديو العيلة', 'Family video')), loop: false, t: Date.now() }); setR('v', 'media'); toast('▶ 📺'); };
  A.pVidDel = function (el) { var x = (S.state.videos || {})[el.dataset.id]; if (!x || !confirm('🗑?')) return; try { firebase.storage().ref(x.path).delete().catch(function () { }); } catch (e) { } S.del(['videos', el.dataset.id]); };
  function upVideo(f, cap, done) {   // الفيديو يُرفع كما هو (حتى ٢٠٠ ميغابايت) مع نسبة التقدّم، ثم يُشغَّل على التلفاز
    var mb = f.size / 1048576; if (mb > 200) { toast('⚠️ ' + tx('الفيديو أكبر من ٢٠٠ ميغابايت — قصّه أولًا', 'Video is over 200 MB — trim it first')); return done(false); }
    var ext = (/\.(mp4|mov|m4v|webm)$/i.exec(f.name || '') || [, 'mp4'])[1].toLowerCase(), id = C.uid(), path = 'camp/' + S.user.uid + '/videos/' + id + '.' + ext, ref = firebase.storage().ref(path);
    var task = ref.put(f, { contentType: f.type || 'video/mp4' });
    task.on('state_changed', function (sn) { toast('⏫ 🎬 ' + N(Math.round(sn.bytesTransferred / sn.totalBytes * 100)) + '٪'); }, function (e) { toast('⚠️ ' + (e && e.code || '') + (e && /unauthorized|permission/i.test(e.code || '') ? ' — Storage Rules' : '')); done(false); }, function () {
      ref.getDownloadURL().then(function (u) { S.set(['videos', id], { u: u, c: cap, t: Date.now(), mb: Math.round(mb), path: path }); setR('media', { u: u, n: '🎬 ' + (cap || tx('فيديو العيلة', 'Family video')), loop: false, t: Date.now() }); setR('v', 'media'); done(true, true); }, function () { done(false); });
    });
  }
  A.pPhDel = function (el) { if (confirm('🗑?')) { try { firebase.storage().ref('camp/' + S.user.uid + '/photos/' + el.dataset.id).delete().catch(function () { }); } catch (e) { } S.del(['photos', el.dataset.id]); } };
  A.pPhoto = function () {   // صورة أو عدة صور معًا، تُصغَّر على الهاتف ثم تُرفع إلى حساب الأسرة
    var fs = (document.querySelector('[data-k="ph-f"]') || {}).files; fs = fs ? Array.prototype.slice.call(fs) : []; if (!fs.length) return toast('📸 ?');
    if (!S.user || !window.firebase || !firebase.storage) return toast(tx('سجّل الدخول أولًا', 'Sign in first'));
    var cap = h.val('ph-c'), done = 0, n = fs.length, playedVid = false;
    (function one() {
      var f = fs.shift(); if (!f) { if (!playedVid) setR('v', 'photos'); toast('✓ ' + N(done) + '/' + N(n)); return; }
      if (/^video\//.test(f.type) || /\.(mp4|mov|m4v|webm)$/i.test(f.name || '')) return upVideo(f, cap, function (ok, pv) { if (ok) done++; if (pv) playedVid = true; one(); });
      toast('⏫ ' + N(done + 1) + '/' + N(n));
      var img = new Image(), url = URL.createObjectURL(f);
      img.onerror = function () { URL.revokeObjectURL(url); one(); };
      img.onload = function () {
        var max = 1600, sc = Math.min(1, max / Math.max(img.width, img.height)), cv = document.createElement('canvas');
        cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
        cv.toBlob(function (blob) {
          var id = C.uid(), ref = firebase.storage().ref('camp/' + S.user.uid + '/photos/' + id);
          ref.put(blob, { contentType: 'image/jpeg' }).then(function () { return ref.getDownloadURL(); }).then(function (u) {
            S.set(['photos', id], { u: u, c: cap, t: Date.now() }); done++; one();
          }, function (e) { toast('⚠️ ' + (e && e.code || '') + (e && /unauthorized|permission/i.test(e.code || '') ? ' — firebase deploy --only storage' : '')); });
        }, 'image/jpeg', .85);
      };
      img.src = url;
    })();
  };
;

  /* ══════════ الاحتفال، التذكير قبل الصلاة، النطق ══════════ */
  var celeb = null, lastCeleb = 0, lastSay = 0, remind = null;
  function fire(name, msg) { if ((TV.watching && TV.watching())) return; celeb = { n: name, m: msg, until: Date.now() + 9000 }; chime('win'); C.render(); setTimeout(function () { celeb = null; C.render(); }, 9200); }
  TV.overlay = function () {
    var out = '';
    if (celeb && Date.now() < celeb.until) {
      var bits = ''; for (var i = 0; i < 70; i++) bits += '<i style="left:' + Math.round(rnd(i + Date.now() % 97) * 100) + '%;animation-delay:' + (rnd(i * 3) * 2).toFixed(2) + 's;background:hsl(' + Math.round(rnd(i * 7) * 360) + ',85%,60%)"></i>';
      out += '<div class="celeb">' + bits + '<div class="celeb-in"><div style="font-size:7rem">🎉</div>' + (celeb.n ? '<h1 class="huge">' + esc(celeb.n) + '</h1>' : '') + '<h2 class="mid" style="justify-content:center">' + esc(celeb.m) + '</h2></div></div>';
    }
    if (remind && Date.now() < remind.until) out += '<div class="remind"><span>🕌</span><div><b>' + tx('بعد ١٠ دقائق: أذان ', 'In 10 minutes: ') + esc(remind.n) + '</b><small>' + tx('استعدوا… الوضوء الآن 💧', 'Get ready… time for wudu 💧') + '</small></div></div>';
    return out;
  };
  var seen = {};
  S.on(function () {
    if (!onTV()) return;
    var r = rm();
    if (r.celeb && r.celeb.t && r.celeb.t > lastCeleb && Date.now() - r.celeb.t < 60000) { lastCeleb = r.celeb.t; var k = r.celeb.k && C.kid(r.celeb.k); fire(k ? k.avatar + ' ' + k.name : '', r.celeb.m); }
    if (r.say && r.say.t > lastSay && Date.now() - r.say.t < 30000) { lastSay = r.say.t; sayEn(r.say.w); }
    /* احتفال تلقائي: إنهاء كل مهام اليوم، أو رتبة جديدة */
    var dk = C.dkey();
    kids().forEach(function (k) {
      var ms = C.missionsFor(k), day = ((S.state.log || {})[dk] || {})[k.id] || {}, all = ms.length && ms.every(function (m) { return day[m.id] && day[m.id].s === 'a'; });
      var key = 'camp-celeb-' + dk + '-' + k.id;
      if (all && !localStorage.getItem(key)) { localStorage.setItem(key, '1'); if (seen.ready) fire(k.avatar + ' ' + k.name, tx('أنجز كل مهام اليوم! 🌟', 'Finished all of today’s missions! 🌟')); }
      var ri = C.rankOf(C.stats(k.id).life).i, rk = 'camp-rank-' + k.id, old = localStorage.getItem(rk);
      if (old !== null && ri > +old && seen.ready) fire(k.avatar + ' ' + k.name, tx('رتبة جديدة: ', 'New rank: ') + C.RANKS[ri].icon + ' ' + L(C.RANKS[ri].n));
      localStorage.setItem(rk, ri);
    });
    seen.ready = true;
  });
  setInterval(function () {
    if (!onTV() || !C.times) return; var f = S.state.family || {}; if ((f.adhan || {}).remind === false) return;
    var t = C.times(new Date()); if (!t) return; var now = Date.now();
    ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(function (k) {
      var at = t[k] && t[k].getTime(), key = 'camp-remind-' + C.dkey() + '-' + k;
      if (at && now >= at - 10 * 60e3 && now < at - 9 * 60e3 && !localStorage.getItem(key)) { localStorage.setItem(key, '1'); if ((TV.watching && TV.watching())) return; remind = { n: L(C.I18N.prayers[k]), until: now + 90000 }; chime('remind'); C.render(); setTimeout(function () { C.render(); }, 91000); }
    });
  }, 15000);

  /* ══════════ المظهر حسب الوقت والمناسبة، والوضع الليلي والصباحي ══════════ */
  var hjF = null;
  function hijri() { try { return C.hijri(); } catch (e) { return {}; } }
  function period() {
    var t = C.times && C.times(new Date()), n = Date.now(); if (!t) return 'day';
    if (n < t.fajr) return 'night'; if (n < t.sunrise.getTime() + 30 * 60e3) return 'dawn'; if (n < t.asr) return 'day'; if (n < t.maghrib.getTime() - 20 * 60e3) return 'asr'; if (n < t.maghrib.getTime() + 40 * 60e3) return 'sunset'; return 'night';
  }
  TV.theme = function () {
    var hj = hijri(), occ = hj.month === 9 ? ' th-ramadan' : (hj.month === 10 && hj.day <= 3) || (hj.month === 12 && hj.day >= 10 && hj.day <= 13) ? ' th-eid' : '';
    return 'th-' + period() + occ;
  };
  TV.pick = function (v, r) {
    if (v === 'media' || v === 'lesson' || v === 'timer' || v === 'quran' || v === 'comp' || v === 'quiz') return v;   // ما يشغّله الأب لا يُقاطَع بالوضع الليلي
    var f = S.state.family || {}, manual = r.at && Date.now() - r.at < 15 * 60e3, t = C.times && C.times(new Date()); if (!t || manual) return v;
    var n = new Date(), late = new Date(n.getFullYear(), n.getMonth(), n.getDate(), 20, 30), isha1 = new Date(t.isha.getTime() + 60 * 60e3), nightStart = isha1 > late ? isha1 : late;
    if (f.night !== false && (n >= nightStart || n < t.fajr.getTime() - 30 * 60e3)) return 'calm';
    var wd = n.getDay(), school = wd >= 1 && wd <= 5, mEnd = new Date(n.getFullYear(), n.getMonth(), n.getDate(), 8, 0);
    if (f.morning !== false && school && n >= t.fajr && n < mEnd) return 'morning';
    return v;
  };

  /* ══════════ صمود الشاشة: منع النوم، نبض الاتصال، العودة بعد الانقطاع ══════════ */
  var lock = null;
  function wake() { try { if (onTV() && navigator.wakeLock && document.visibilityState === 'visible' && !lock) navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { lock = null; }); }, function () { }); } catch (e) { } }
  document.addEventListener('visibilitychange', wake); window.addEventListener('hashchange', wake); setInterval(wake, 60e3); setTimeout(wake, 3000);
  function beat() { if (onTV() && S.user && S.sync === 'on') S.set(['tvbeat'], { t: Date.now(), v: (rm().v || 'home') }); }   // نبض كل ٥ دقائق ليعرف الهاتف أن الشاشة تعمل
  setInterval(beat, 5 * 60e3); setTimeout(beat, 20e3);
  var wasOff = false; window.addEventListener('offline', function () { wasOff = true; });
  window.addEventListener('online', function () { if ((TV.watching && TV.watching())) { wasOff = false; return; } if (onTV() && wasOff && C.kids().length && !document.querySelector('#app input:focus')) setTimeout(function () { location.reload(); }, 5000); wasOff = false; });   // عاد الإنترنت: نعيد التحميل لنضمن الاتصال
  setInterval(function () { var n = new Date(); if (onTV() && n.getHours() === 3 && n.getMinutes() < 6 && !celeb && !(TV.watching && TV.watching())) location.reload(); }, 5 * 60e3);   // تحديث يومي هادئ الساعة ٣ فجرًا لالتقاط أي تحديث للموقع
  TV.status = function () {
    var b = S.state.tvbeat; if (!b || !b.t) return '<span class="pill">📺 ' + tx('لم تتصل الشاشة بعد', 'The TV has not connected yet') + '</span>';
    var m = Math.round((Date.now() - b.t) / 60e3);
    return m <= 7 ? '<span class="pill g">📺 ' + tx('الشاشة تعمل الآن', 'The TV is on') + '</span>' : '<span class="pill r">📺 ' + tx('الشاشة غير متصلة منذ', 'The TV has been offline for') + ' ' + (m < 120 ? N(m) + ' ' + tx('دقيقة', 'min') : N(Math.round(m / 60)) + ' ' + tx('ساعة', 'h')) + '</span>';
  };

  /* اختصار على الشاشة الرئيسية: الريموت والتلفاز لكلٍّ أيقونته واسمه */
  function headFor() {
    var r = /^#\/(remote|tv)/.exec(location.hash), k = r && r[1];
    function link(rel, href) { var e = document.querySelector('link[rel="' + rel + '"]'); if (!href) { if (e) e.remove(); return; } if (!e) { e = document.createElement('link'); e.rel = rel; document.head.appendChild(e); } e.href = href; }
    function meta(n, c) { var e = document.querySelector('meta[name="' + n + '"]'); if (!e) { e = document.createElement('meta'); e.name = n; document.head.appendChild(e); } e.content = c; }
    link('manifest', k ? k + '.webmanifest' : null); link('apple-touch-icon', k ? 'icon-' + k + '-192.png' : null);
    meta('apple-mobile-web-app-capable', 'yes'); meta('mobile-web-app-capable', 'yes');
    meta('apple-mobile-web-app-title', k === 'remote' ? tx('الريموت', 'Remote') : k === 'tv' ? tx('شاشة البيت', 'Home screen') : tx('معسكر القادة', 'Leaders’ Camp'));
  }
  window.addEventListener('hashchange', headFor); headFor();
  /* فتح الجهاز على شاشة العرض: tv.html ⇐ ‎#/tv?auto‎ يبدأ العرض المتنقّل تلقائيًا عند كل تشغيل */
  var autoDone = false;
  S.on(function () {
    if (autoDone || !/^#\/tv\?auto/.test(location.hash) || !(S.state.family || {}).pin) return;
    autoDone = true; var r = rm();
    if (!r.auto) S.set(['remote', 'auto'], true);
    if (!r.v || r.v === 'lesson' || r.v === 'msg' || r.v === 'timer') S.set(['remote', 'v'], 'home');
  });

  /* «أفتخر بنفسي» في مقرّ الطفل */
  var prevAfter = C.afterRender;
  C.afterRender = function (route, kid) {
    if (prevAfter) prevAfter(route, kid);
    if (route !== 'home' || !kid || document.getElementById('proud-box')) return;
    var main = document.querySelector('.main'); if (!main) return;
    var cur = ((S.state.proud || {})[C.dkey()] || {})[kid.id] || '', d = document.createElement('div');
    d.id = 'proud-box'; d.className = 'card'; d.style.marginTop = '1rem';
    d.innerHTML = '<h3>💪 ' + tx('أفتخر بنفسي اليوم لأن…', 'Today I am proud of myself because…') + '</h3><div class="row"><input type="text" data-k="proud-t" maxlength="90" value="' + esc(cur) + '" style="flex:1;min-width:12rem"><button class="btn sm gold" data-act="proudSave">' + h.T('save') + '</button></div><small class="muted">' + tx('تظهر على شاشة التلفاز في المساء 📺', 'It appears on the TV screen in the evening 📺') + '</small>';
    main.appendChild(d);
  };
  A.proudSave = function () { var kid = h.curKid(), t = h.val('proud-t'); if (!kid) return; S.set(['proud', C.dkey(), kid.id], t); toast('💪 ✓'); };
})();
