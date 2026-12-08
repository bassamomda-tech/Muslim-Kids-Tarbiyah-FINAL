/* معسكر القادة — شاشة العرض والريموت
   التلفاز يفتح ‎#/tv‎ والهاتف يفتح ‎#/remote‎ بالحساب نفسه؛ الهاتف يكتب state.remote فيتغيّر التلفاز فورًا عبر المزامنة.
   الدرس يمكن «إرساله» من أي جهاز إلى التلفاز: يُعرض السؤال كبيرًا ويجيب الطفل من جهازه. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, V = C.views, A = C.actions, h = C.h;
  var L = h.L, T = h.T, N = h.N, esc = h.esc, toast = h.toast, view = h.view;
  function tx(a, e) { return h.lang() ? e : a; }
  function rm() { return S.state.remote || {}; }
  function setR(k, v) { S.set(['remote', k], v); if (k !== 'qnow' && k !== 'cast') S.set(['remote', 'at'], Date.now()); }   // at: آخر لمسة من الهاتف (تُلغي الوضع الليلي مؤقتًا)

  var SLIDES = [
    ['home', '🏠', ['اللوحة', 'Dashboard']], ['prayer', '🕌', ['الصلاة', 'Prayer']], ['week', '🌿', ['خُلق الأسبوع', 'Value of the week']], ['team', '🤝', ['فريق الأسرة', 'Family team']],
    ['kid', '🧒', ['القائد', 'Leader']], ['lesson', '🍎', ['درس على الشاشة', 'Lesson on screen']], ['quran', '📖', ['القرآن', 'Quran']], ['adhkar', '📿', ['الأذكار', 'Adhkar']],
    ['now', '🧭', ['ماذا الآن؟', 'What now?']], ['dyk', '💡', ['هل تعلم؟', 'Did you know?']], ['challenge', '🏆', ['تحدي اليوم', "Today's challenge"]], ['countdown', '⏳', ['العدّ التنازلي', 'Countdowns']], ['msg', '📣', ['رسالة من الوالدين', 'Message from parents']],
    ['curr', '📘', ['المنهج', 'Curriculum']], ['banner', '🚩', ['رايتنا', 'Our banner']], ['calm', '🌙', ['شاشة هادئة', 'Calm screen']]
  ];
  var ROTATE = ['home', 'now', 'dyk', 'prayer', 'challenge', 'week', 'team', 'countdown'];

  /* ══════════ التلفاز ══════════ */
  var tvHome = V.tv;                       // اللوحة الأصلية
  var tvA = new Audio(), soundOK = false, lastQ = 0, qRep = 0, Qs = { slug: null, i: -1, playing: false }, lastZ = '', rotT = null;
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function ensureIndex() { window.SURAHS = window.SURAHS || {}; return window.SURAH_INDEX ? Promise.resolve() : loadScript('../corners/quran-hifz/quran-data/index_data.js'); }
  function ensureSurah(slug) { return ensureIndex().then(function () { return window.SURAHS[slug] ? null : loadScript('../corners/quran-hifz/quran-data/' + slug + '.js'); }); }
  function pad(n) { return String(n).padStart(3, '0'); }
  function onTV() { return /^#\/tv/.test(location.hash); }

  function tvPlay(i) {
    var q = rm().q || {}, su = window.SURAHS && window.SURAHS[Qs.slug], idx = (window.SURAH_INDEX || []).filter(function (s) { return s.slug === Qs.slug; })[0];
    if (!su || !idx || i >= su.verses.length || (q.end != null && i > q.end)) { Qs.playing = false; Qs.i = -1; setR('qnow', { slug: Qs.slug, i: -1 }); C.render(); return; }
    Qs.i = i; Qs.playing = true; qRep = 0;
    tvA.src = 'https://everyayah.com/data/' + (q.rc || C.RECITERS[0][0]) + '/' + pad(idx.num) + pad(i + 1) + '.mp3';
    if (soundOK) tvA.play().catch(function () { soundOK = false; C.render(); });
    setR('qnow', { slug: Qs.slug, i: i });
    C.render();
  }
  tvA.addEventListener('ended', function () { var want = +((rm().q || {}).rep || 1); if (++qRep < want) { tvA.currentTime = 0; tvA.play(); } else tvPlay(Qs.i + 1); });

  /* تطبيق أوامر الريموت على التلفاز */
  function applyRemote() {
    if (!onTV()) return;
    var r = rm(), q = r.q;
    if (q && q.t && q.t !== lastQ) {
      var stale = !lastQ && Date.now() - q.t > 10 * 60e3;   // أمر قديم عند فتح الشاشة: نعرض السورة دون تشغيل
      lastQ = q.t; if (stale) q = Object.assign({}, q, { cmd: 'load' });
      if (q.slug && q.slug !== Qs.slug) { tvA.pause(); Qs = { slug: q.slug, i: -1, playing: false }; }
      ensureSurah(q.slug).then(function () {
        if (q.cmd === 'play') tvPlay(q.i != null ? q.i : Math.max(0, Qs.i));
        else if (q.cmd === 'pause') { tvA.pause(); Qs.playing = false; C.render(); }
        else if (q.cmd === 'next') tvPlay(Qs.i + 1);
        else if (q.cmd === 'prev') tvPlay(Math.max(0, Qs.i - 1));
        else C.render();
      }, function () { toast('⚠️'); });
    }
    var z = r.z, zk = z ? z.g + ':' + z.i : '';
    if (z && z.say && zk !== lastZ && r.v === 'adhkar') { lastZ = zk; var it = adhkarItem(z); if (it) speakAr(it.ar); } else lastZ = zk;
    clearInterval(rotT);
    if (r.auto && ['quran', 'lesson', 'adhkar', 'comp', 'quiz', 'media', 'timer'].indexOf(r.v) < 0) rotT = setInterval(function () { if (!onTV()) return; var R = C.TV.rotList ? C.TV.rotList() : ROTATE, i = R.indexOf(tvSlide), nx = R[(i + 1) % R.length]; tvSlide = nx; C.render(); }, C.TV.rotMs ? C.TV.rotMs() : 25000);
  }
  var tvSlide = null;                      // للتدوير التلقائي محليًا دون كتابة
  S.on(function () { tvSlide = null; applyRemote(); });
  window.addEventListener('hashchange', function () { if (!onTV()) { tvA.pause(); clearInterval(rotT); } else applyRemote(); });
  function speakAr(t) { try { var sy = speechSynthesis; sy.cancel(); var u = new SpeechSynthesisUtterance(String(t).replace(/[«»﴿﴾]/g, ' ')); u.lang = 'ar-SA'; u.rate = .85; sy.speak(u); } catch (e) { } }
  function adhkarItem(z) { var g = C.ADHKAR.filter(function (x) { return x.id === z.g; })[0] || C.ADHKAR[0]; return g.items[Math.min(z.i || 0, g.items.length - 1)]; }

  A.tvSound = function () { soundOK = true; try { tvA.play().catch(function () { }); if (!Qs.playing) tvA.pause(); speechSynthesis && speechSynthesis.cancel(); } catch (e) { } C.render(); };
  A.tvFull = function () { var d = document.documentElement; (d.requestFullscreen || d.webkitRequestFullscreen || function () { }).call(d); };

  function kidById(id) { return C.kid(id) || C.kids()[0]; }
  function weekObj() { var wi = C.weekNow(); return { w: window.CAMP_WEEKS[wi], we: C.WEEKS_EN[wi] }; }
  function ring(pct, label) { return '<div class="ring" style="--p:' + pct + '"><b>' + label + '</b></div>'; }

  var SL = {};
  SL.home = function () { return tvHome(); };
  SL.prayer = function () {
    var np = h.nextPrayer();
    return '<div class="show"><div class="tvclock big">' + h.hm(new Date()) + '</div>' + (np ? '<h1 class="huge">🕌 ' + L(C.I18N.prayers[np.k]) + '</h1><h2 class="mid">' + T('after') + ' ' + h.countdown(np.at) + '</h2><div class="wide light">' + h.prayStrip() + '</div>' : '<h1>' + T('city') + '</h1>') +
      '<p class="ay soft">«إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا»</p></div>';
  };
  SL.week = function () {
    var o = weekObj(), w = o.w, we = o.we, d = new Date().getDay(), lang = h.lang();
    return '<div class="show"><div class="pill big">🌿 ' + T('weekKhuluq') + '</div><h1 class="huge">' + esc(lang ? we[1] : w.k) + '</h1>' +
      '<div class="panel wide" style="text-align:center"><div class="pill">🔑 ' + T('password') + '</div><div class="ay" style="font-size:clamp(1.6rem,3.4vw,3rem);color:var(--pine)">' + esc(w.p[0]) + '</div><div style="font-size:clamp(1rem,2vw,1.6rem);font-weight:900">' + T('childSays') + ': <span class="ay" style="color:var(--fire)">' + esc(w.p[1]) + '</span></div></div>' +
      '<div class="panel wide"><b>' + L(C.THEMES[d]) + '</b> — ' + esc(h.nm(w.d[d])) + '</div></div>';
  };
  SL.team = function () {
    var tot = 0, cards = C.kids().map(function (k) {
      var s = C.stats(k.id), sc = C.schoolToday ? C.schoolToday(k) : { done: 0, total: 0 }, ms = C.missionsFor(k), day = ((S.state.log || {})[C.dkey()] || {})[k.id] || {}, dn = ms.filter(function (m) { return day[m.id]; }).length;
      tot += s.today;
      return '<div class="tvk"><div class="av">' + esc(k.avatar) + '</div><h2 style="color:#fff;justify-content:center">' + esc(k.name) + '</h2>' + ring(ms.length ? Math.round(dn / ms.length * 100) : 0, N(dn) + '/' + N(ms.length)) +
        '<div>🎯 ' + T('missions') + ' · 🍎 ' + N(sc.done) + '/' + N(sc.total) + ' · 🔥 ' + N(s.streak) + '</div></div>';
    }).join('');
    var goal = Math.max(10, C.kids().length * 15);
    return '<div class="show"><h1 class="huge">🤝 ' + tx('فريق الأسرة', 'Family team') + '</h1><div class="wide"><div class="bar thick"><i style="width:' + Math.min(100, Math.round(tot / goal * 100)) + '%"></i></div><h2 class="mid" style="justify-content:center">⭐ ' + N(tot) + ' / ' + N(goal) + ' — ' + tx('نجوم الأسرة اليوم معًا', 'family stars today, together') + '</h2></div><div class="whos wide">' + cards + '</div><p class="soft">' + tx('كلٌّ يتسابق مع نفسه، والفريق يفوز معًا.', 'Everyone races only against themselves — the team wins together.') + '</p></div>';
  };
  SL.kid = function () {
    var k = kidById(rm().k); if (!k) return SL.home();
    var s = C.stats(k.id), r = C.rankOf(s.life), ms = C.missionsFor(k), day = ((S.state.log || {})[C.dkey()] || {})[k.id] || {};
    var SC = C.SCHOOL, ids = SC ? SC.TIMETABLE[SC.levelOf(k)][new Date().getDay()] : [], lg = ((((S.state.school || {})[k.id] || {}).log) || {})[C.dkey()] || {};
    return '<div class="show"><div class="who-big"><div class="av">' + esc(k.avatar) + '</div><div><h1 class="huge">' + esc(k.name) + '</h1><div class="rk">' + r.rank.icon + ' ' + L(r.rank.n) + ' · ⭐ ' + N(s.balance) + ' · 🔥 ' + N(s.streak) + '</div></div></div>' +
      '<div class="bar thick wide"><i style="width:' + r.pct + '%"></i></div>' +
      '<div class="grid g2 wide"><div class="panel"><h2>🎯 ' + T('missions') + '</h2>' + ms.filter(function (m) { return !day[m.id]; }).concat(ms.filter(function (m) { return day[m.id]; })).slice(0, 8).map(function (m) { var e = day[m.id]; return '<div class="srow">' + (e && e.s === 'a' ? '✅' : e ? '⏳' : '⬜') + ' ' + L(m.n) + '</div>'; }).join('') + '</div>' +
      '<div class="panel"><h2>🍎 ' + T('school') + '</h2>' + ids.map(function (id) { var L0 = SC.LESSONS[id], d = lg[id]; return '<div class="srow">' + (d ? '✅' : '⬜') + ' ' + L(L0.n) + (d && d.n ? ' — ' + N(Math.round(d.c / d.n * 100)) + '%' : '') + '</div>'; }).join('') + '</div></div></div>';
  };
  SL.curr = function () {
    var k = kidById(rm().k), CU = C.CURR, SC = C.SCHOOL; if (!k || !CU) return SL.home();
    var lv = SC.levelOf(k), ti = CU.termNow(), rows = CU.LEVELS[lv].terms[ti];
    return '<div class="show"><h1 class="huge">📘 ' + esc(k.avatar) + ' ' + esc(k.name) + ' — ' + L(CU.TERMS[ti].n) + '</h1><div class="grid wide currg">' + rows.map(function (r) {
      var sj = CU.SUBJ[r.s]; return '<div class="panel"><h2>' + sj[0] + ' ' + L(sj[1]) + '</h2>' + r.o.map(function (o) { var en = !/[؀-ۿ]/.test(o); return '<div class="srow"' + (en ? ' dir="ltr" style="text-align:left"' : '') + '>• ' + esc(o) + '</div>'; }).join('') + '</div>';
    }).join('') + '</div></div>';
  };
  SL.banner = function () {
    return '<div class="show"><h1 class="huge">🚩 ' + T('vision') + '</h1><div class="grid g3 wide">' + C.VISION.map(function (v) { return '<div class="panel" style="text-align:center"><div style="font-size:3rem">' + v[0] + '</div><b style="font-size:1.4rem">' + L(v[1]) + '</b></div>'; }).join('') + '</div>' +
      '<h1>📜 ' + T('constitution') + '</h1><div class="grid g2 wide">' + C.CONSTITUTION.map(function (c, i) { return '<div class="panel"><b style="font-size:1.25rem">' + c[0] + ' ' + N(i + 1) + '. ' + L(c[1]) + '</b><div class="muted">' + L(c[2]) + '</div></div>'; }).join('') + '</div></div>';
  };
  SL.calm = function () {
    var lines = [['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', 'Glory be to Allah and praise Him'], ['لَا إِلَهَ إِلَّا اللَّهُ', 'There is no god but Allah'], ['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', 'O Allah, send blessings upon Muhammad'], ['أَسْتَغْفِرُ اللَّهَ', 'I seek Allah’s forgiveness']];
    var l = lines[Math.floor(Date.now() / 60000) % lines.length];
    return '<div class="show calm"><div class="tvclock big">' + h.hm(new Date()) + '</div><div class="ay huge" style="color:var(--gold2)">' + l[0] + '</div><p class="soft">' + l[1] + '</p></div>';
  };
  /* ── ماذا الآن؟ دليل اليوم ── */
  function dayPlan() {
    var t = C.times ? C.times(new Date()) : null, d = new Date(), wd = d.getDay(), schoolDay = wd >= 1 && wd <= 5;
    return (C.TVDATA ? C.TVDATA.DAY : []).filter(function (b) { return (!b.school || schoolDay) && (!(b.home) || !schoolDay); }).map(function (b) {
      var at = null;
      if (b.at.p) at = t && t[b.at.p]; else { var m = /^(\d+):(\d+)$/.exec(b.at.h); at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +m[1], +m[2]); }
      if (b.school && wd === 5) b = Object.assign({}, b, { n: [b.n[0] + ' (حتى ١:٠٠)', b.n[1] + ' (until 1:00)'] });
      return at ? { at: at, b: b } : null;
    }).filter(Boolean).sort(function (x, y) { return x.at - y.at; });
  }
  SL.now = function () {
    var plan = dayPlan(), now = new Date(), cur = -1;
    plan.forEach(function (x, i) { if (x.at <= now) cur = i; });
    var c = plan[cur], n = plan[cur + 1];
    return '<div class="show"><div class="pill big">🧭 ' + tx('ماذا الآن؟', 'What now?') + ' · ' + h.hm(now) + '</div>' +
      (c ? '<div style="font-size:clamp(4rem,9vw,8rem)">' + c.b.ic + '</div><h1 class="huge">' + L(c.b.n) + '</h1>' : '<h1 class="huge">🌙 ' + tx('وقت النوم', 'Bedtime') + '</h1>') +
      (n ? '<h2 class="mid" style="justify-content:center">' + tx('التالي', 'Next') + ': ' + n.b.ic + ' ' + L(n.b.n) + ' — ' + h.hm(n.at) + '</h2>' : '') +
      '<div class="tline wide">' + plan.map(function (x, i) { return '<div class="' + (i === cur ? 'on' : i < cur ? 'done' : '') + '"><b>' + h.hm(x.at) + '</b><span>' + x.b.ic + '</span><small>' + L(x.b.n) + '</small></div>'; }).join('') + '</div></div>';
  };
  /* ── هل تعلم؟ ── */
  var dykLoading = false;
  function dykList() {   // معلومات الموقع (١٠٠) + عامة ودينية ومن أركان الموقع، متداخلة حتى تتنوّع
    var a = (window.DYK || []).filter(function (x) { return x.ar.indexOf('العبوس') < 0; }), b = C.DYK_EXTRA || [], out = [];
    for (var i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) out.push(a[i]); if (b[i]) out.push(b[i]); }
    return out;
  }
  SL.dyk = function () {
    var list = dykList();
    if (!list.length) { if (!dykLoading) { dykLoading = true; loadScript('../corners/competitions/didyouknow.js').then(C.render, function () { }); } return '<div class="show"><h1>💡 …</h1></div>'; }
    var i = (Math.floor(Date.now() / 36e5) + (rm().dyk || 0)) % list.length, x = list[(i + list.length) % list.length];
    var cats = { aam: ['🌐', ['معلومات عامة', 'General knowledge']], din: ['🕌', ['معلومة دينية', 'Islamic knowledge']], site: ['⛺', ['من موقعنا', 'From our site']], quran: ['📖', ['آيات ومعجزات', 'Signs and miracles']], hayawan: ['🐾', ['عالم الحيوان', 'Animal world']], jism: ['🫀', ['جسمي العجيب', 'My amazing body']], kawn: ['🌍', ['الكون والطبيعة', 'Universe and nature']], amal: ['🌟', ['فضائل الأعمال', 'Good deeds']] }, ct = cats[x.cat] || ['💡', ['', '']];
    return '<div class="show"><div class="pill big">💡 ' + tx('هل تعلم؟', 'Did you know?') + ' · ' + ct[0] + ' ' + L(ct[1]) + '</div><div style="font-size:clamp(5rem,12vw,10rem);line-height:1">' + x.ic + '</div>' +
      '<div class="panel wide" style="text-align:center"><div style="font-size:clamp(1.5rem,3.2vw,3rem);font-weight:900;line-height:1.6;color:var(--night)">' + esc(h.lang() ? x.en : x.ar) + '</div>' + (h.lang() ? '' : '<p class="muted" dir="ltr" style="font-size:clamp(.9rem,1.4vw,1.3rem);margin-top:.6rem">' + esc(x.en) + '</p>') + '</div><p class="soft">' + tx('سبحان الله! شارك هذه المعلومة على العشاء 🍽️', 'SubhanAllah! Share this fact at dinner 🍽️') + '</p></div>';
  };
  /* ── تحدي اليوم ── */
  function challenge() { var L0 = (C.TVDATA || {}).CHALLENGES || []; var n = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + (rm().ch || 0); return L0.length ? L0[((n % L0.length) + L0.length) % L0.length] : null; }
  SL.challenge = function () {
    var c = challenge(); if (!c) return SL.home();
    var ty = C.TVDATA.TYPES[c.t], rev = rm().rev === C.dkey();
    return '<div class="show"><div class="pill big">🏆 ' + tx('تحدي اليوم', "Today's challenge") + '</div><div style="font-size:clamp(5rem,11vw,9rem);line-height:1">' + ty[0] + '</div><h2 class="mid" style="justify-content:center;color:var(--gold2)">' + L(ty[1]) + '</h2>' +
      '<div class="panel wide" style="text-align:center"><div style="font-size:clamp(1.6rem,3.6vw,3.4rem);font-weight:900;line-height:1.5;color:var(--night)">' + esc(L(c.n)) + '</div>' +
      (c.a ? (rev ? '<div class="fb g big" style="margin-top:1rem">✅ ' + esc(L(c.a)) + '</div>' : '<p class="muted" style="margin-top:.8rem;font-size:1.2rem">🤫 ' + tx('الحل يكشفه بابا من الهاتف…', 'Dad reveals the answer from the phone…') + '</p>') : '') + '</div>' +
      '<p class="soft">⭐ ' + tx('من ينجز التحدي يخبر الوالدين ليأخذ نجومه', 'Finish the challenge and tell a parent to earn your stars') + '</p></div>';
  };
  /* ── العدّ التنازلي للمناسبات ── */
  var hjF = null;
  function hj(d) { try { hjF = hjF || new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }); var p = {}; hjF.formatToParts(d).forEach(function (x) { p[x.type] = +x.value; }); return p; } catch (e) { return null; } }
  var evCache = { k: '', v: [] };
  function events() {
    var dk = C.dkey(); if (evCache.k === dk) return evCache.v;
    var want = [[9, 1, '🌙', ['رمضان', 'Ramadan']], [10, 1, '🎉', ['عيد الفطر', 'Eid al-Fitr']], [12, 9, '🏔️', ['يوم عرفة', 'Day of Arafah']], [12, 10, '🐑', ['عيد الأضحى', 'Eid al-Adha']], [1, 1, '📅', ['رأس السنة الهجرية', 'Islamic New Year']], [1, 10, '🌊', ['يوم عاشوراء', 'Ashura']], [0, 13, '⚪', ['الأيام البيض', 'The White Days']]];
    var found = {}, d = new Date(); d.setHours(12, 0, 0, 0);
    for (var i = 0; i < 400 && Object.keys(found).length < want.length; i++) {
      var p = hj(d); if (!p) break;
      want.forEach(function (w, j) { if (found[j] == null && (w[0] === 0 || p.month === w[0]) && p.day === w[1]) found[j] = i; });
      d.setDate(d.getDate() + 1);
    }
    var fri = (5 - new Date().getDay() + 7) % 7;
    var out = [{ ic: '🕌', n: ['الجمعة', "Jumu'ah"], d: fri }].concat(want.map(function (w, j) { return found[j] == null ? null : { ic: w[2], n: w[3], d: found[j] }; }).filter(Boolean)).sort(function (a, b) { return a.d - b.d; });
    evCache = { k: dk, v: out }; return out;
  }
  SL.countdown = function () {
    var ev = events().slice(0, 6);
    return '<div class="show"><h1 class="huge">⏳ ' + tx('كم بقي على…؟', 'How long until…?') + '</h1><div class="grid g3 wide">' + ev.map(function (e) {
      return '<div class="panel" style="text-align:center"><div style="font-size:3.4rem">' + e.ic + '</div><b style="font-size:clamp(1.2rem,2.2vw,2rem)">' + L(e.n) + '</b><div style="font-size:clamp(2.2rem,4.5vw,4rem);font-weight:900;color:var(--fire)">' + (e.d === 0 ? tx('اليوم!', 'Today!') : N(e.d)) + '</div><div class="muted">' + (e.d === 0 ? '' : e.d === 1 ? tx('يوم', 'day') : tx('يومًا', 'days')) + '</div></div>';
    }).join('') + '</div><p class="soft">' + tx('المواعيد الهجرية تقريبية حسب تقويم أم القرى، وقد تختلف يومًا برؤية الهلال.', 'Hijri dates are approximate (Umm al-Qura) and may differ by a day with the moon sighting.') + '</p></div>';
  };
  /* ── رسالة من الوالدين ── */
  SL.msg = function () {
    var m = rm().msg || {};
    return '<div class="show"><div class="pill big">📣 ' + tx('رسالة من بابا وماما', 'A message from Mum and Dad') + '</div><div style="font-size:clamp(5rem,11vw,9rem);line-height:1">' + esc(m.ic || '💌') + '</div>' +
      '<div class="panel wide" style="text-align:center"><div style="font-size:clamp(1.8rem,4.2vw,4rem);font-weight:900;line-height:1.5;color:var(--night)">' + esc(m.t || tx('نحبكم في الله ❤️', 'We love you for the sake of Allah ❤️')) + '</div></div></div>';
  };
  SL.quran = function () {
    var q = rm().q || {}, slug = Qs.slug || q.slug || 'fatihah', su = window.SURAHS && window.SURAHS[slug];
    if (!su) { ensureSurah(slug).then(C.render, function () { }); return '<div class="show"><h1>📖 …</h1></div>'; }
    var idx = (window.SURAH_INDEX || []).filter(function (s) { return s.slug === slug; })[0] || {}, i = Qs.i, lo = Math.max(0, i - 1), hi = Math.min(su.verses.length, lo + 4);
    if (i < 0) { lo = 0; hi = Math.min(su.verses.length, 4); }
    var vs = su.verses.slice(lo, hi), cur = i >= lo && i < hi ? su.verses[i] : null;
    return '<div class="show">' + mushaf({ name: (idx.nameAr || '').replace(/^سورة\s*/, ''), verses: vs, from: lo + 1, on: i - lo, slug: slug }) +
      (cur && cur.trans ? '<p class="soft" style="max-width:70rem">' + esc(L([cur.trans.ar, cur.trans.en])) + '</p>' : '') +
      '<p class="soft">' + (Qs.playing ? '🔊 ' + tx('تلاوة', 'Reciting') : '⏸') + ' · ' + N(Math.max(0, i) + 1) + '/' + N(su.verses.length) + ' · ' + esc(idx.nameEn || '') + '</p></div>';
  };
  SL.adhkar = function () {
    var z = rm().z || { g: C.ADHKAR[0].id, i: 0, c: 0 }, g = C.ADHKAR.filter(function (x) { return x.id === z.g; })[0] || C.ADHKAR[0], it = adhkarItem(z), n = it.n || 1;
    return '<div class="show"><div class="pill big">' + g.icon + ' ' + L(g.n) + ' · ' + N((z.i || 0) + 1) + '/' + N(g.items.length) + '</div><div class="panel wide" style="text-align:center"><div class="ay" style="font-size:clamp(1.6rem,3.6vw,3.2rem);line-height:2">' + esc(it.ar) + '</div>' +
      '<p style="font-size:clamp(1rem,1.8vw,1.5rem);font-weight:700;color:var(--soft)">' + esc(L(it.m)) + '</p><p class="muted">' + esc(L(it.src)) + '</p></div>' + (n > 1 ? ring(Math.round(Math.min(n, z.c || 0) / n * 100), N(z.c || 0) + '/' + N(n)) : '') + '</div>';
  };
  SL.lesson = function () {
    var c = rm().cast;
    if (!c || !c.t || Date.now() - c.t > 20 * 60e3 || c.stage === 'idle') return '<div class="show"><div style="font-size:6rem">🦉</div><h1 class="huge">' + tx('في انتظار درس…', 'Waiting for a lesson…') + '</h1><p class="soft">' + tx('افتح درسًا في «مدرستي» على أي جهاز واضغط 📺', 'Open a lesson in My School on any device and tap 📺') + '</p></div>';
    var head = '<div class="who-big"><div class="av">' + esc(c.av || '🦉') + '</div><div><h2 class="mid" style="color:#fff">' + esc(c.kn || '') + '</h2><div class="rk">' + esc(c.title || '') + '</div></div></div>';
    if (c.stage === 'intro' || c.stage === 'task') return '<div class="show">' + head + '<div style="font-size:5rem">🦉</div><h1 class="huge">' + esc(c.title) + '</h1><div class="ay mid" style="color:var(--gold2)">رَبِّ زِدْنِي عِلْمًا</div></div>';
    if (c.stage === 'end') return '<div class="show">' + head + '<div style="font-size:6rem">🏆</div>' + (c.n ? '<h1 class="huge">' + N(c.ok) + '/' + N(c.n) + '</h1>' : '') + '<h2 class="mid" style="justify-content:center;text-align:center">' + esc(c.praise || '') + '</h2><div class="pill big">＋' + N(c.stars || 0) + ' ⭐</div></div>';
    var dots = '<div class="dots big">' + (c.res || []).map(function (x) { return '<i class="' + (x ? 'g' : 'r') + '"></i>'; }).join('') + '<i class="on"></i></div>';
    var opts = (c.opts || []).map(function (o) { var cl = c.fb ? (o.r ? ' right' : o.w ? ' wrong' : ' dim') : ''; return '<div class="opt tvopt' + cl + '"' + (c.en ? ' dir="ltr"' : '') + '>' + o.h + '</div>'; }).join('');
    var fb = c.fb ? '<div class="fb ' + (c.fb.ok ? 'g' : 'r') + ' big">' + (c.fb.ok ? '🌟 ' + tx('أحسنت!', 'Well done!') : '💡 ' + esc(String(c.fb.ans))) + '</div>' : '';
    return '<div class="show">' + head + dots + '<div class="panel wide tvq"><div class="qp big"' + (c.en ? ' dir="ltr"' : '') + '>' + c.p + '</div>' + (opts ? '<div class="opts">' + opts + '</div>' : c.typed != null ? '<div class="ans">' + esc(c.typed || '…') + '</div>' : '') + fb + '</div></div>';
  };


  /* ══════════ ملاءمة الشاشة: تصغير الشريحة تلقائيًا حتى تظهر كاملة على أي تلفاز (مع هامش للحواف المقصوصة) ══════════ */
  C.fitTV = function () {
    var w = document.querySelector('.tvwrap'), t = w && w.querySelector('.tvin');
    if (!t) return;
    if (w.dataset.v === 'photos') { t.style.zoom = ''; w.style.paddingTop = ''; return; }   // الصور تملأ الشاشة كما هي
    t.style.zoom = ''; w.style.paddingTop = '';
    var H = window.innerHeight * 0.95, W = window.innerWidth * 0.97;
    var h = t.scrollHeight, ww = t.scrollWidth;
    var z = Math.min(1, H / h, W / ww);
    if (z < 0.995) t.style.zoom = z.toFixed(3); else z = 1;
    w.style.paddingTop = Math.max(0, (window.innerHeight - h * z) / 2) + 'px';
  };
  window.addEventListener('resize', function () { if (onTV()) C.fitTV(); });
  document.addEventListener('load', function (e) { if (onTV() && e.target && e.target.tagName === 'IMG') C.fitTV(); }, true);


  /* ══════════ عرض الآيات كصفحة المصحف: خط «أميري قرآن»، إطار مزخرف، ترويسة السورة، علامة نهاية الآية ۝ ══════════ */
  function arNum(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  var mushaf = function (o) {   // o: { name, verses:[{ar}], from (رقم أول آية), on (فهرس الآية الحالية أو -1), slug }
    var head = '<div class="msura"><span>سُورَةُ ' + esc(o.name || '') + '</span></div>';
    var bas = o.from === 1 && o.slug !== 'fatihah' && o.slug !== 'tawbah' ? '<div class="mbas">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>' : '';
    var body = o.verses.map(function (v, i) { return '<span class="mv' + (i === o.on ? ' on' : '') + '">' + esc(v.ar) + ' <span class="mend">\u06DD' + arNum(o.from + i) + '</span></span>'; }).join(' ');
    return '<div class="mushaf"><div class="mpage">' + head + bas + '<div class="mtext">' + body + '</div></div></div>';
  };

  var lastTvV = null;
  V.tv = function () {
    var r = rm(), v = tvSlide || r.v || 'home';
    if (C.TV.pick) v = C.TV.pick(v, r) || v;                     // الوضع الليلي وغيره
    var body = (SL[v] || SL.home)();
    var bar = '<div class="tvbar"><button data-act="tvFull" title="fullscreen">⛶</button>' + (soundOK ? '' : '<button class="gold" data-act="tvSound">🔊 ' + tx('فعّل الصوت', 'Enable sound') + '</button>') + '<span>' + (S.sync === 'on' ? '☁️' : '📱 ' + tx('سجّل الدخول ليعمل الريموت', 'Sign in for the remote')) + '</span></div>';
    var enter = v !== lastTvV; lastTvV = v;                  // الحركة عند تغيّر الشريحة فقط، لا عند كل تحديث
    return '<div class="tvwrap ' + (C.TV.theme ? C.TV.theme(v) : '') + '" data-v="' + v + '">' + bar + '<div class="tvin' + (enter ? ' enter' : '') + '">' + body + '</div>' + (C.TV.overlay ? C.TV.overlay() : '') + '</div>';
  };
  setInterval(function () { if (onTV()) { var v = tvSlide || rm().v || 'home'; if (['home', 'prayer', 'calm', 'team', 'now', 'dyk', 'timer', 'morning', 'bed'].indexOf(v) >= 0 || C.TV.pick) C.render(); } }, 30e3);

  /* ══════════ إرسال الدرس من الجهاز إلى التلفاز ══════════ */
  var lastCast = '';
  function castNow() {
    if (!view.cast || !S.user) return;
    var s = view.les, kid = h.curKid(), SC = C.SCHOOL, payload;
    if (!s) payload = { stage: 'idle' };
    else {
      var L0 = SC.LESSONS[s.id], it = s.items && s.items[s.i];
      payload = { stage: s.stage, title: L(L0.n), kn: kid ? kid.name : '', av: kid ? kid.avatar : '', ok: s.ok, n: (s.res || []).length, stars: s.stars || 0, praise: s.praise ? L(s.praise) : '' };
      if (s.stage === 'q' && it) {
        payload.p = it.p; payload.en = !!it.en; payload.res = (s.res || []).map(function (x) { return x.ok ? 1 : 0; }).slice(-30);
        if (it.opts) payload.opts = it.opts.map(function (o) { return { h: o.h, r: !!(s.fb && String(o.v).toLowerCase() === String(it.ans).toLowerCase()), w: !!(s.fb && !s.fb.ok && String(o.v) === String(s.fb.given)) }; });
        else payload.typed = s.fb ? String(s.fb.given || '') : '';
        if (s.fb) payload.fb = { ok: s.fb.ok, ans: it.ans };
      }
    }
    var j = JSON.stringify(payload); if (j === lastCast) return; lastCast = j;
    payload.t = Date.now(); setR('cast', payload);
  }
  var prevAfter = C.afterRender;
  C.afterRender = function (r, kid) {
    if (prevAfter) prevAfter(r, kid);
    if (r !== 'school') return;
    var row = document.querySelector('.lesson .row');
    if (row && S.canSync() && !row.querySelector('[data-act=castToggle]')) { var b = document.createElement('button'); b.className = 'btn sm ' + (view.cast ? 'gold' : 'ghost'); b.dataset.act = 'castToggle'; b.textContent = view.cast ? '📺 ' + tx('على التلفاز', 'On TV') : '📺'; b.title = tx('اعرض على التلفاز', 'Show on TV'); row.appendChild(b); }
    castNow();
  };
  A.castToggle = function () {
    if (!S.user) return toast(tx('سجّل الدخول أولًا ليصل الدرس إلى التلفاز', 'Sign in first to send the lesson to the TV'));
    view.cast = !view.cast; lastCast = '';
    if (view.cast) { setR('v', 'lesson'); toast('📺 ✓'); } else setR('cast', { stage: 'idle', t: Date.now() });
    C.render();
  };

  /* ══════════ الريموت (الهاتف) ══════════ */
  V.remote = function () {
    var r = rm(), v = r.v || 'home', kids = C.kids(), ar = !h.lang();
    var langRow = '<div class="row" style="justify-content:center;margin-bottom:.6rem"><span style="font-weight:800">🌐 ' + tx('لغة الشاشة', 'Screen language') + ':</span><button class="btn sm' + (tx(1, 0) ? ' gold' : ' ghost') + '" data-act="langSet" data-l="ar">العربية</button><button class="btn sm' + (tx(0, 1) ? ' gold' : ' ghost') + '" data-act="langSet" data-l="en">English</button></div>';
    var warn = S.sync !== 'on' ? '<div class="card" style="border-color:#E7B95A;background:#FFF9EA;margin-bottom:.8rem">⚠️ ' + tx('الريموت يحتاج تسجيل الدخول بالحساب نفسه على الهاتف والتلفاز.', 'The remote needs the same account signed in on the phone and the TV.') + ' <a href="#/parent">' + tx('الوالدان ← المزامنة', 'Parents → Sync') + '</a></div>' : '';
    var grid = '<div class="rgrid">' + SLIDES.map(function (s) { return '<button class="rbtn' + (s[0] === v ? ' on' : '') + '" data-act="rmSlide" data-v="' + s[0] + '"><b>' + s[1] + '</b>' + L(s[2]) + '</button>'; }).join('') + '</div>';
    var nav = '<div class="row" style="justify-content:center;margin:.8rem 0"><button class="btn ghost" data-act="rmStep" data-d="-1">' + (ar ? '→' : '←') + ' ' + tx('السابق', 'Prev') + '</button><button class="btn ' + (r.auto ? 'gold' : 'ghost') + '" data-act="rmAuto">🔄 ' + tx('تدوير تلقائي', 'Auto-rotate') + '</button><button class="btn ghost" data-act="rmStep" data-d="1">' + tx('التالي', 'Next') + ' ' + (ar ? '←' : '→') + '</button></div>';
    var ctx = '';
    if (v === 'kid' || v === 'curr') ctx = '<h2>🧒 ' + tx('اختر القائد', 'Choose the leader') + '</h2><div class="row">' + kids.map(function (k) { return '<button class="btn ' + (r.k === k.id ? 'gold' : 'ghost') + '" data-act="rmKid" data-id="' + k.id + '">' + esc(k.avatar) + ' ' + esc(k.name) + '</button>'; }).join('') + '</div>';
    if (v === 'quran') {
      var q = r.q || {}, now = r.qnow || {}, opts = (window.SURAH_INDEX || []).map(function (s) { return '<option value="' + s.slug + '"' + (s.slug === (q.slug || 'fatihah') ? ' selected' : '') + '>' + s.num + ' · ' + (ar ? s.nameAr : s.nameEn) + '</option>'; }).join('');
      if (!window.SURAH_INDEX) ensureIndex().then(C.render, function () { });
      ctx = '<h2>📖 ' + tx('التلاوة على التلفاز', 'Recitation on the TV') + '</h2><div class="card"><div class="form"><label>' + T('quran') + '<select data-chg="rmSurah">' + opts + '</select></label><label>' + T('reciter') + '<select data-chg="rmRc">' + C.RECITERS.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === q.rc ? ' selected' : '') + '>' + L(x[1]) + '</option>'; }).join('') + '</select></label><label>' + T('repeat') + '<select data-chg="rmRep">' + [1, 2, 3, 5, 10].map(function (n) { return '<option value="' + n + '"' + (+q.rep === n ? ' selected' : '') + '>' + N(n) + '×</option>'; }).join('') + '</select></label></div>' +
        '<div class="row" style="justify-content:center;margin-top:.8rem"><button class="btn ghost" data-act="rmQ" data-c="prev">⏮</button><button class="btn gold" data-act="rmQ" data-c="play">▶</button><button class="btn ghost" data-act="rmQ" data-c="pause">⏸</button><button class="btn ghost" data-act="rmQ" data-c="next">⏭</button></div>' +
        '<p class="muted" style="text-align:center">' + (now.slug ? tx('الآية الآن', 'Now') + ': ' + N((now.i || 0) + 1) : '') + '</p></div>';
    }
    if (v === 'adhkar') {
      var z = r.z || { g: C.ADHKAR[0].id, i: 0, c: 0 }, it = adhkarItem(z);
      ctx = '<h2>📿 ' + tx('الأذكار على التلفاز', 'Adhkar on the TV') + '</h2><div class="seg">' + C.ADHKAR.map(function (g) { return '<button class="' + (g.id === z.g ? 'on' : '') + '" data-act="rmZg" data-id="' + g.id + '">' + g.icon + ' ' + L(g.n) + '</button>'; }).join('') + '</div>' +
        '<div class="card" style="text-align:center"><div class="ay" style="font-size:1.2rem">' + esc(it.ar).slice(0, 140) + '</div><div class="row" style="justify-content:center;margin-top:.7rem"><button class="btn ghost" data-act="rmZ" data-d="-1">' + (ar ? '→' : '←') + '</button><button class="btn gold" data-act="rmZc">＋١ (' + N(z.c || 0) + '/' + N(it.n || 1) + ')</button><button class="btn ghost" data-act="rmZ" data-d="1">' + (ar ? '←' : '→') + '</button><button class="btn ' + (z.say ? 'gold' : 'ghost') + '" data-act="rmZs">🗣️</button></div></div>';
    }
    if (v === 'dyk') ctx = '<div class="row" style="justify-content:center"><button class="btn gold" data-act="rmDyk">💡 ' + tx('معلومة أخرى', 'Another fact') + '</button></div>';
    if (v === 'challenge') { var chl = challenge(); ctx = '<div class="card"><p><b>' + (chl ? esc(L(chl.n)) : '') + '</b></p>' + (chl && chl.a ? '<p class="muted">🤫 ' + esc(L(chl.a)) + '</p>' : '') + '<div class="row" style="margin-top:.6rem">' + (chl && chl.a ? '<button class="btn gold" data-act="rmRev">👁 ' + tx('اكشف الحل على التلفاز', 'Reveal on the TV') + '</button>' : '') + '<button class="btn ghost" data-act="rmCh">🔀 ' + tx('تحدٍّ آخر', 'Another challenge') + '</button></div></div>'; }
    if (v === 'msg') { var mm = r.msg || {}; ctx = '<h2>📣 ' + tx('اكتب رسالة تظهر على التلفاز', 'Write a message for the TV') + '</h2><div class="card"><div class="form"><label>' + tx('الرسالة', 'Message') + '<input type="text" maxlength="120" data-k="rm-msg" value="' + esc(mm.t || '') + '" placeholder="' + tx('أحسنتم اليوم يا أبطال! نزهة السبت إن شاء الله 🎉', 'Well done today, heroes! Saturday trip in sha Allah 🎉') + '"></label><label>' + tx('رمز', 'Icon') + '<select data-k="rm-ic">' + ['💌', '🎉', '🏆', '🌟', '🕌', '🍕', '🏞️', '📚', '❤️', '⚽'].map(function (x) { return '<option' + (x === mm.ic ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label></div><div class="row" style="margin-top:.6rem"><button class="btn gold" data-act="rmMsg">📣 ' + tx('اعرض على التلفاز', 'Show on the TV') + '</button></div></div>'; }
    if (v === 'lesson') {
      var SC = C.SCHOOL;
      ctx = '<h2>🍎 ' + tx('ابدأ درسًا على التلفاز — الهاتف لوحة الإجابة', 'Start a lesson on the TV — this phone is the answer pad') + '</h2>' + kids.map(function (k) {
        var ids = SC.TIMETABLE[SC.levelOf(k)][new Date().getDay()];
        return '<div class="card" style="margin-bottom:.6rem"><b>' + esc(k.avatar) + ' ' + esc(k.name) + '</b><div style="margin-top:.4rem">' + ids.map(function (id) { return '<button class="chip" data-act="rmLesson" data-k="' + k.id + '" data-id="' + id + '">▶ ' + L(SC.LESSONS[id].n) + '</button>'; }).join('') + '</div></div>';
      }).join('');
    }
    if (C.TV.CTX[v]) ctx = C.TV.CTX[v](r);
    var how = '<details class="card" style="margin-top:1rem"><summary><b>📺 ' + tx('كيف أفتح الشاشة على التلفاز؟', 'How do I open the screen on the TV?') + '</b></summary><ol style="padding-inline-start:1.2rem;line-height:2;margin-top:.5rem">' +
      tx('<li>افتح متصفح التلفاز (أو جهاز Fire TV / Google TV / لابتوب موصول بالـHDMI).</li><li>اكتب العنوان: <b dir="ltr">' + esc(location.origin + location.pathname) + '#/tv</b></li><li>سجّل الدخول مرة واحدة بحساب الأسرة، ثم اضغط «فعّل الصوت» و«⛶» لملء الشاشة.</li><li>تحكّم من هذه الصفحة على هاتفك.</li>',
        '<li>Open the TV’s browser (or a Fire TV / Google TV stick / a laptop on HDMI).</li><li>Go to: <b dir="ltr">' + esc(location.origin + location.pathname) + '#/tv</b></li><li>Sign in once with the family account, then press «Enable sound» and «⛶» for full screen.</li><li>Control it from this page on your phone.</li>') + '</ol></details>';
    return '<div class="shell" style="grid-template-columns:1fr"><main class="main"><div class="row"><h1>📱 ' + tx('ريموت التلفاز', 'TV remote') + '</h1>' + (C.TV.status ? C.TV.status() : '') + '<a class="btn ghost sm sp" href="#/who">' + T('back') + '</a></div>' + warn + (C.TV.compRow ? C.TV.compRow() : '') + (C.TV.volRow ? C.TV.volRow() : '') + (C.TV.msgRow ? C.TV.msgRow() : '') + langRow + grid + nav + ctx + how + '</main></div>';
  };
  A.rmSlide = function (el) { var v = el.dataset.v; setR('v', v); if ((v === 'kid' || v === 'curr') && !rm().k && C.kids()[0]) setR('k', C.kids()[0].id); if (v === 'quran' && !rm().q) setR('q', { slug: 'fatihah', rc: C.RECITERS[0][0], rep: 1, cmd: 'load', t: Date.now() }); };
  A.rmStep = function (el) { var i = SLIDES.map(function (s) { return s[0]; }).indexOf(rm().v || 'home'), n = SLIDES.length; setR('v', SLIDES[(i + +el.dataset.d + n) % n][0]); };
  A.rmDyk = function () { setR('dyk', (rm().dyk || 0) + 1); };
  A.rmCh = function () { setR('ch', (rm().ch || 0) + 1); setR('rev', ''); };
  A.rmRev = function () { setR('rev', C.dkey()); };
  A.rmMsg = function () { setR('msg', { t: h.val('rm-msg'), ic: h.val('rm-ic') || '💌', at: Date.now() }); setR('v', 'msg'); toast('📣 ✓'); };
  A.rmAuto = function () { setR('auto', !rm().auto); };
  A.rmKid = function (el) { setR('k', el.dataset.id); };
  function qset(patch) { var q = Object.assign({ slug: 'fatihah', rc: C.RECITERS[0][0], rep: 1 }, rm().q || {}, patch); q.t = Date.now(); setR('q', q); }
  A.rmQ = function (el) { qset({ cmd: el.dataset.c, i: null }); };
  A.rmZg = function (el) { setR('z', { g: el.dataset.id, i: 0, c: 0, say: !!(rm().z || {}).say }); };
  A.rmZ = function (el) { var z = Object.assign({ g: C.ADHKAR[0].id, i: 0, c: 0 }, rm().z || {}), g = C.ADHKAR.filter(function (x) { return x.id === z.g; })[0] || C.ADHKAR[0]; z.i = Math.max(0, Math.min(g.items.length - 1, (z.i || 0) + +el.dataset.d)); z.c = 0; setR('z', z); };
  A.rmZc = function () { var z = Object.assign({ g: C.ADHKAR[0].id, i: 0, c: 0 }, rm().z || {}); z.c = (z.c || 0) + 1; setR('z', z); };
  A.rmZs = function () { var z = Object.assign({ g: C.ADHKAR[0].id, i: 0, c: 0 }, rm().z || {}); z.say = !z.say; setR('z', z); };
  A.rmLesson = function (el) {
    localStorage.setItem('camp-kid', el.dataset.k); view.cast = true; lastCast = ''; setR('v', 'lesson');
    location.hash = '#/school';
    setTimeout(function () { var b = document.createElement('button'); b.dataset.act = 'scStart'; b.dataset.id = el.dataset.id; document.body.appendChild(b); b.click(); b.remove(); }, 80);
  };
  document.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.chg;
    if (k === 'rmSurah') qset({ slug: e.target.value, cmd: 'load', i: null });
    if (k === 'rmRc') qset({ rc: e.target.value, cmd: 'none' });
    if (k === 'rmRep') qset({ rep: +e.target.value, cmd: 'none' });
  });
  /* واجهة للإضافات (tv-plus.js) */
  C.TV = { SL: SL, SLIDES: SLIDES, ROTATE: ROTATE, CTX: {}, setR: setR, rm: rm, loadScript: loadScript, ensureSurah: ensureSurah, onTV: onTV, tx: tx };
  C.TV.mushaf = mushaf;
})();
