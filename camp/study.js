/* معسكر القادة — «📚 مذاكرتي اليومية»: نظام مذاكرة يومي ممتع لكل طفل حسب مرحلته.
   القرآن (جزء عمّ والفاتحة، نص مصحف المدينة وصوت الحصري المعلّم):
     🎧 اسمع ثم اقرأ — الآية مخفية حتى تنتهي التلاوة، ثم تظهر فيقرؤها الطفل. الكبير يحفظ بالصفحة (حدود صفحات المصحف).
     ✍️ أكمل الآية — بداية الآية ويختار تكملتها من السور التي حفظها.
     🔀 المتشابهات — آيات متشابهة في جزء عمّ (وما أدراك ما…، والليل إذا…، هل أتاك حديث…، إلا الذين آمنوا…).
     كل آية لها «صندوق» تكرار متباعد: ما يُتقن يتباعد (١، ٢، ٤، ٧، ١٤، ٣٠ يومًا)، وما يُنسى يعود غدًا.
   🧠 مراجعة المدرسة — أسئلة قصيرة مختلطة من منهج مرحلته (جدول الضرب، الإملاء، العلوم، القواعد، الحروف…) + ما أخطأ فيه.
   🌳 درس اليوم من Oak National Academy لمرحلة Year 4.
   البيانات: state.hifz[طفل] = { cur, pos, mem:{slug:1}, b:{'slug:آية':[صندوق, يوم الاستحقاق]}, per } */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, V = C.views, SC = C.SCHOOL, G = SC.G;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast;
  function tx(a, e) { return h.lang() ? e : a; }
  var GAPS = [0, 1, 2, 4, 7, 14, 30], REC = 'Husary_Muallim_128kbps';
  function today() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n) { return String(n).padStart(3, '0'); }
  function arNum(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }

  /* ── بيانات القرآن ── */
  function IDX() { return window.SURAH_INDEX || []; }
  function meta(slug) { return IDX().filter(function (s) { return s.slug === slug; })[0] || (C.QEXT || []).filter(function (s) { return s.slug === slug; })[0] || null; }
  var EXT = ['yasin', 'saffat', 'sad', 'zumar', 'ghafir', 'fussilat', 'shura', 'zukhruf', 'dukhan', 'jathiya', 'ahqaf', 'muhammad', 'fath', 'hujurat', 'qaf', 'dhariyat', 'tur', 'najm', 'qamar', 'rahman', 'waqiah', 'hadid', 'mujadila', 'hashr', 'mumtahanah', 'saff', 'jumuah', 'munafiqun', 'taghabun', 'talaq', 'tahrim', 'mulk', 'qalam', 'haqqah', 'maarij', 'nuh', 'jinn', 'muzzammil', 'muddaththir', 'qiyamah', 'insan', 'mursalat'];
  function verses(slug) { var s = window.SURAHS && window.SURAHS[slug]; return s ? s.verses : null; }
  var loading = {};
  function need(slugs) {   // يحمّل نصوص السور المطلوبة مرة واحدة ثم يعيد رسم الصفحة
    if (slugs.some(function (x) { return EXT.indexOf(x) >= 0 && !verses(x); }) && !loading._x) { loading._x = 1; C.TV.loadScript('quran-ext.js').then(function () { C.render(); }, function () { delete loading._x; }); }
    var miss = slugs.filter(function (x) { return x && EXT.indexOf(x) < 0 && !verses(x) && !loading[x]; });
    miss.forEach(function (x) { loading[x] = 1; C.TV.ensureSurah(x).then(function () { delete loading[x]; C.render(); }, function () { delete loading[x]; }); });
    if (!IDX().length && !loading._i) { loading._i = 1; C.TV.ensureSurah('fatihah').then(function () { delete loading._i; C.render(); }, function () { }); }
    if (!(window.QG && window.QG.pageBreaks) && !loading._p) { loading._p = 1; C.TV.loadScript('../corners/quran-hifz/data/pagebreaks.js').then(function () { C.render(); }, function () { }); }
    return slugs.every(function (x) { return !x || verses(x); });
  }
  function audioUrl(slug, a) { var m = meta(slug); return m ? 'https://everyayah.com/data/' + REC + '/' + pad(m.num) + pad(a) + '.mp3' : ''; }
  var au = new Audio(), auQ = [], auDone = null;
  function play(list, done) { auQ = list.slice(); auDone = done || null; nextAu(); }
  function nextAu() { var u = auQ.shift(); if (!u) { var d = auDone; auDone = null; if (d) d(); return; } au.src = u; au.play().catch(function () { var d = auDone; auDone = null; auQ = []; if (d) d(); }); }
  au.addEventListener('ended', nextAu);
  function stop() { auQ = []; auDone = null; try { au.pause(); } catch (e) { } }
  window.addEventListener('camp-study-stop', stop);
  window.addEventListener('camp-adhan', stop);
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('school') < 0) stop(); });

  /* ── حالة الحفظ لكل طفل ── */
  var ORDER;
  function initOrder() { return ['fatihah', 'nas', 'falaq', 'ikhlas', 'masad', 'nasr', 'kafirun', 'kawthar', 'maun', 'quraysh', 'fil', 'humazah', 'asr', 'takathur', 'qariah', 'adiyat', 'zalzalah', 'bayyinah', 'qadr', 'alaq', 'tin', 'sharh', 'duha', 'layl', 'shams', 'balad', 'fajr', 'ghashiyah', 'ala', 'tariq', 'buruj', 'inshiqaq', 'mutaffifin', 'infitar', 'takwir', 'abasa', 'naziat', 'naba'].concat(EXT.slice().reverse()); }
  ORDER = initOrder();
  var PER = { big: 0, mid: 2, small: 1 };   // ٠ = صفحة المصحف كاملة (للكبير)
  function H(kid) { var x = (S.state.hifz || {})[kid.id] || {}; return { cur: x.cur || 'nas', pos: +x.pos || 0, mem: x.mem || {}, b: x.b || {}, per: x.per == null ? PER[kid.tier] : +x.per, rep: x.rep || (kid.tier === 'small' ? 3 : kid.tier === 'mid' ? 2 : 1), pp: x.pp || (kid.tier === 'big' ? 2 : 1) }; }
  function setH(kid, k, v) { S.set(['hifz', kid.id, k], v); }
  function pageEnd(slug, from) {   // آخر آية في صفحة المصحف التي تبدأ عندها «from» (حدود مصحف المدينة)
    var m = meta(slug), pb = m && window.QG && window.QG.pageBreaks && window.QG.pageBreaks[m.num], v = verses(slug), n = v ? v.length : 0;
    if (!pb) return Math.min(n, from + 6);
    var nx = pb.breaks.filter(function (b) { return b > from + 1; })[0];
    return Math.min(n, nx ? nx - 1 : n);
  }
  function dueAyat(kid, max) {
    var st = H(kid), t = today(), out = [];
    Object.keys(st.b).forEach(function (k) { var b = st.b[k]; if (b && b[1] <= t) out.push(k); });
    return shuffle(out).slice(0, max);
  }
  function pool(kid) {   // آيات يحفظها: السور المحفوظة + ما حُفظ من السورة الحالية
    var st = H(kid), out = [];
    Object.keys(st.mem).forEach(function (s) { var v = verses(s); if (v) v.forEach(function (x, i) { out.push([s, i + 1]); }); });
    var v = verses(st.cur); if (v) for (var i = 0; i < Math.min(st.pos, v.length); i++) out.push([st.cur, i + 1]);
    return out;
  }
  function mus(text, slug, a, cls) { var m = meta(slug); return '<div class="stmus ' + (cls || '') + '"><div class="stsura">' + esc(m ? m.nameAr : '') + '</div><div class="sttext">' + text + ' <span class="mend">۝' + arNum(a) + '</span></div></div>'; }
  function words(t) { return String(t).split(/\s+/).filter(Boolean); }

  /* ══ 🎧 اسمع ثم اقرأ ══ */
  G.qlisten = function (kid) {
    var st = H(kid), v = verses(st.cur), items = [], t = today();
    if (!v) return [];
    var rev = dueAyat(kid, kid.tier === 'big' ? 4 : 2);
    rev.forEach(function (k) { var p = k.split(':'), vv = verses(p[0]); if (vv && vv[+p[1] - 1]) items.push(ayahItem(kid, p[0], +p[1], true)); });
    if (st.pos >= v.length) return items;
    var from = st.pos, to = st.per ? Math.min(v.length, from + st.per) : pageEnd(st.cur, from);
    for (var a = from + 1; a <= to; a++) items.push(ayahItem(kid, st.cur, a, false));
    return items;
  };
  function ayahItem(kid, slug, a, review) {
    var st = H(kid), txt = verses(slug)[a - 1].ar, rep = review ? 1 : st.rep, url = audioUrl(slug, a);
    var it = {
      type: 'self', quran: 1, hide: true, open: false, key: 'qa:' + slug + ':' + a, url: url,
      p: (review ? '<div class="pill">🔁 ' + tx('مراجعة', 'Review') + '</div>' : '<div class="pill gold">✨ ' + tx('آية جديدة', 'New ayah') + '</div>') + mus(esc(txt), slug, a),
      hint: tx('اقرأ الآية بصوتك الآن (مع الشيخ أو وحدك)، ثم اختر:', 'Now recite the ayah yourself (with the shaykh or alone), then choose:'),
      yesL: tx('قرأتها صحيحة', 'I recited it right'), noL: tx('أحتاج تكرارًا', 'I need to repeat'),
      tools: function (x) { return '<div class="row" style="justify-content:center;gap:.4rem">' + (x.open ? '' : '<span class="muted">🎧 ' + tx('استمع جيدًا… ستظهر الآية بعد التلاوة', 'Listen carefully… the ayah appears after the recitation') + '</span>') + '<button class="btn sm ghost" data-act="stPlay">🔊 ' + tx('أعد التلاوة', 'Play again') + '</button>' + (x.open ? '' : '<button class="btn sm ghost" data-act="stOpen">👁 ' + tx('أظهر الآية', 'Show the ayah') + '</button>') + '</div>'; },
      onShow: function (x) { cur = x; var l = []; for (var i = 0; i < rep; i++) l.push(url); play(l, function () { if (cur === x && !x.open) { x.open = true; C.render(); play([url]); } }); },
      onAnswer: function (ok) { stop(); grade(kid, slug, a, ok, !review); }
    };
    return it;
  }
  var cur = null;
  A.stPlay = function () { if (cur && cur.url) play([cur.url]); };
  A.stOpen = function () { if (cur) { cur.open = true; stop(); C.render(); } };
  function grade(kid, slug, a, ok, fresh) {
    var st = H(kid), k = slug + ':' + a, o = st.b[k] || [0, 0], box = ok ? Math.min(6, o[0] + 1) : 1;
    S.set(['hifz', kid.id, 'b', k], [box, today() + GAPS[box]]);
    if (fresh && ok && slug === st.cur && a === st.pos + 1) {
      setH(kid, 'pos', a);
      var v = verses(slug);
      if (v && a >= v.length) {   // أتمّ السورة: تُضاف للمحفوظ، وننتقل للسورة التالية في الترتيب
        S.set(['hifz', kid.id, 'mem', slug], 1);
        var nx = ORDER.filter(function (x) { return !st.mem[x] && x !== slug; })[0];
        if (nx) { setH(kid, 'cur', nx); setH(kid, 'pos', 0); }
        S.set(['adj', C.uid()], { k: kid.id, amt: 10, note: '📖 ' + tx('أتمّ حفظ سورة ', 'Finished memorising ') + ((meta(slug) || {}).nameAr || ''), t: Date.now(), src: 'hifz', d: C.dkey() });
        toast('🎉 ' + tx('ما شاء الله! أتممت السورة', 'Ma sha Allah! Surah complete'));
      }
    }
  }


  /* ══ 📄 مراجعة المحفوظ بالصفحة: يقرأ من حفظه، وكل آية تظهر بلمسة أو مع التلاوة ══ */
  function segments(kid) {   // صفحات المصحف للسور المحفوظة (جزء الصفحة الذي يخصّ كل سورة)
    var st = H(kid), out = [], pbAll = window.QG && window.QG.pageBreaks;
    ORDER.filter(function (x) { return st.mem[x]; }).forEach(function (slug) {
      var m = meta(slug), v = verses(slug); if (!m || !v) return;
      var pb = pbAll && pbAll[m.num], starts = [1].concat(pb ? pb.breaks : []), pg = pb ? pb.start : 0;
      starts.forEach(function (a0, i) { var a1 = (starts[i + 1] || v.length + 1) - 1; if (a0 <= v.length) out.push({ k: 'pg:' + slug + ':' + a0, slug: slug, from: a0, to: Math.min(a1, v.length), page: pg + i }); });
    });
    return out;
  }
  function duePages(kid, max) {
    var st = H(kid), t = today(), segs = segments(kid);
    return segs.map(function (g, i) { var b = st.b[g.k]; return { g: g, due: b ? b[1] : t + Math.floor(i / st.pp) }; })   // ما لم يُراجَع بعد: صفحتان كل يوم بالترتيب
      .filter(function (x) { return x.due <= t; }).sort(function (a, b) { return a.due - b.due; }).slice(0, max).map(function (x) { return x.g; });
  }
  G.qpage = function (kid) { return duePages(kid, H(kid).pp).map(function (g) { return pageItem(kid, g); }); };
  function pageItem(kid, g) {
    var v = verses(g.slug), m = meta(g.slug), shown = {};
    var it = { type: 'self', quran: 1, key: g.k, seg: g, shown: shown,
      pf: function () { return '<div class="pill">📄 ' + tx('مراجعة صفحة ', 'Page review ') + arNum(g.page || '') + ' — ' + esc(m ? m.nameAr : '') + ' ' + arNum(g.from) + '–' + arNum(g.to) + '</div><div class="stmus stpage"><div class="sttext">' +
        v.slice(g.from - 1, g.to).map(function (x, i) { var a = g.from + i; return '<span class="pv' + (shown[a] ? '' : ' hid') + '" data-act="stPv" data-a="' + a + '">' + esc(x.ar) + ' <span class="mend">\u06DD' + arNum(a) + '</span></span>'; }).join(' ') + '</div></div>'; },
      hint: tx('اقرأ الصفحة من حفظك آيةً آية، والمس الآية لتظهر وتتأكد. ثم قيّم مراجعتك:', 'Recite the page from memory, ayah by ayah; tap an ayah to reveal and check it. Then rate your review:'),
      yesL: tx('راجعتها جيدًا', 'Reviewed it well'), noL: tx('تحتاج تثبيتًا', 'Needs more work'),
      tools: function () { return '<div class="row" style="justify-content:center;gap:.4rem"><button class="btn sm ghost" data-act="stPgPlay">🔊 ' + tx('اسمع الصفحة', 'Listen to the page') + '</button><button class="btn sm ghost" data-act="stPgAll">👁 ' + tx('أظهر الكل', 'Show all') + '</button></div>'; },
      onShow: function (x) { cur = x; },
      onAnswer: function (ok) { stop(); var st = H(kid), o = st.b[g.k] || [2, 0], box = ok ? Math.min(6, o[0] + 1) : 1; S.set(['hifz', kid.id, 'b', g.k], [box, today() + Math.max(1, GAPS[box])]); } };
    Object.defineProperty(it, 'p', { get: it.pf });   // يُعاد بناؤها مع كل رسم فتبقى الآيات المكشوفة ظاهرة
    return it;
  }
  function repaintPage() { var x = cur; if (!x || !x.seg) return; document.querySelectorAll('.stpage .pv').forEach(function (el) { if (x.shown[+el.dataset.a]) el.classList.remove('hid'); }); }
  A.stPv = function (el) { if (!cur || !cur.seg) return; var a = +el.dataset.a; cur.shown[a] = 1; el.classList.remove('hid'); play([audioUrl(cur.seg.slug, a)]); };
  A.stPgAll = function () { if (!cur || !cur.seg) return; for (var a = cur.seg.from; a <= cur.seg.to; a++) cur.shown[a] = 1; repaintPage(); };
  A.stPgPlay = function () {   // تلاوة الصفحة: كل آية تظهر عند بدء تلاوتها
    if (!cur || !cur.seg) return; var g = cur.seg, x = cur, a = g.from;
    (function step() { if (cur !== x || a > g.to) return; x.shown[a] = 1; repaintPage(); var u = audioUrl(g.slug, a++); play([u], step); })();
  };

  /* ══ ✍️ أكمل الآية ══ */
  G.qcomplete = function (kid) {
    var p = pool(kid).filter(function (x) { return words(verses(x[0])[x[1] - 1].ar).length >= 3; }), n = kid.tier === 'big' ? 8 : 4, out = [];
    shuffle(p).slice(0, n).forEach(function (x) {
      var w = words(verses(x[0])[x[1] - 1].ar), k = Math.max(1, Math.min(w.length - 1, Math.ceil(w.length * .4))), head = w.slice(0, k).join(' '), rest = w.slice(k).join(' ');
      var others = shuffle(p.filter(function (y) { return !(y[0] === x[0] && y[1] === x[1]); })).map(function (y) { var ww = words(verses(y[0])[y[1] - 1].ar); return ww.slice(Math.max(1, Math.ceil(ww.length * .4))).join(' '); })
        .filter(function (r, i, arr) { return r && r !== rest && arr.indexOf(r) === i; }).slice(0, kid.tier === 'big' ? 2 : 1);
      if (!others.length) return;
      out.push({ type: 'mc', quran: 1, key: 'qc:' + x[0] + ':' + x[1], p: '<div class="pill">✍️ ' + tx('أكمل الآية', 'Complete the ayah') + '</div>' + mus(esc(head) + ' <span class="stgap">…</span>', x[0], x[1]),
        opts: shuffle([rest].concat(others)).map(function (o) { return { v: o, h: '<span class="stopt">' + esc(o) + '</span>' }; }), ans: rest,
        onAnswer: function () { play([audioUrl(x[0], x[1])]); } });
    });
    return out;
  };

  /* ══ 🔀 المتشابهات (جزء عمّ) — مراجعة على نص المصحف في الموقع ══ */
  var MUT = [
    { k: 3, l: [['qariah', 3], ['humazah', 5], ['qadr', 2], ['tariq', 2], ['balad', 12], ['mutaffifin', 8], ['mutaffifin', 19], ['infitar', 17]] },   // وما أدراك ما…
    { k: 2, l: [['layl', 1], ['duha', 2], ['takwir', 17], ['fajr', 4], ['shams', 4]] },                                                              // والليل إذا…
    { k: 3, l: [['ghashiyah', 1], ['buruj', 17], ['naziat', 15]] },                                                                                  // هل أتاك حديث…
    { k: 5, l: [['tin', 6], ['inshiqaq', 25], ['asr', 3]] },                                                                                         // إلا الذين آمنوا وعملوا الصالحات…
    { k: 5, l: [['buruj', 11], ['bayyinah', 7]] },                                                                                                   // إن الذين آمنوا وعملوا الصالحات…
    { k: 2, l: [['infitar', 1], ['inshiqaq', 1]] },                                                                                                  // إذا السماء…
    { k: 2, l: [['naziat', 34], ['abasa', 33]] },                                                                                                    // فإذا جاءت…
    { k: 2, l: [['abasa', 24], ['tariq', 5]] },                                                                                                      // فلينظر الإنسان…
    { k: 1, l: [['alaq', 1], ['alaq', 3]] }                                                                                                          // اقرأ…
  ];
  var NEXT = [[['infitar', 13], ['mutaffifin', 22]], [['kafirun', 2], ['kafirun', 4]], [['ghafir', 1], ['fussilat', 1], ['shura', 1], ['zukhruf', 1], ['dukhan', 1], ['jathiya', 1], ['ahqaf', 1]]];   // ما بعد «حم» في كل سورة من الحواميم   // الآية نفسها أو شبهها: ما الذي يأتي بعدها في هذه السورة؟
  var WHICH = [[['takathur', 3], ['naba', 4]], [['takathur', 4], ['naba', 5]]];            // في أي سورة؟
  function mutSlugs() { var o = {}; MUT.concat([]).forEach(function (g) { g.l.forEach(function (x) { o[x[0]] = 1; }); }); NEXT.concat(WHICH).forEach(function (g) { g.forEach(function (x) { o[x[0]] = 1; }); }); return Object.keys(o); }
  function known(kid) { var st = H(kid), o = {}; Object.keys(st.mem).forEach(function (s) { o[s] = 1; }); if (st.pos > 0) o[st.cur] = 1; return o; }
  G.qmut = function (kid) {
    var kn = known(kid), out = [];
    MUT.forEach(function (g) {
      g.l.forEach(function (x) {
        if (!kn[x[0]] || !verses(x[0])) return;
        var w = words(verses(x[0])[x[1] - 1].ar), head = w.slice(0, g.k).join(' '), rest = w.slice(g.k).join(' ');
        var others = g.l.filter(function (y) { return !(y[0] === x[0] && y[1] === x[1]) && verses(y[0]); }).map(function (y) { return words(verses(y[0])[y[1] - 1].ar).slice(g.k).join(' '); }).filter(function (r, i, a) { return r !== rest && a.indexOf(r) === i; });
        others = shuffle(others).slice(0, 3); if (!others.length) return;
        out.push({ type: 'mc', quran: 1, key: 'qm:' + x[0] + ':' + x[1], p: '<div class="pill">🔀 ' + tx('من المتشابهات — أكمل في سورة ', 'Similar verses — complete in Surah ') + esc((meta(x[0]) || {}).nameAr || '') + '</div>' + mus(esc(head) + ' <span class="stgap">…</span>', x[0], x[1]),
          opts: shuffle([rest].concat(others)).map(function (o) { return { v: o, h: '<span class="stopt">' + esc(o) + '</span>' }; }), ans: rest, onAnswer: function () { play([audioUrl(x[0], x[1])]); } });
      });
    });
    NEXT.forEach(function (g) {
      g.forEach(function (x) {
        if (!kn[x[0]] || !verses(x[0])) return; var v = verses(x[0]), nx = v[x[1]] && v[x[1]].ar; if (!nx) return;
        var others = shuffle(g.filter(function (y) { return y !== x && verses(y[0]) && verses(y[0])[y[1]]; }).map(function (y) { return verses(y[0])[y[1]].ar; }).filter(function (r, i, a) { return r !== nx && a.indexOf(r) === i; })).slice(0, 3);
        if (!others.length) return;
        out.push({ type: 'mc', quran: 1, key: 'qn:' + x[0] + ':' + x[1], p: '<div class="pill">🔀 ' + tx('ما الآية التالية في سورة ', 'What comes next in Surah ') + esc((meta(x[0]) || {}).nameAr || '') + '؟</div>' + mus(esc(v[x[1] - 1].ar), x[0], x[1]),
          opts: shuffle([nx].concat(others)).map(function (o) { return { v: o, h: '<span class="stopt">' + esc(o) + '</span>' }; }), ans: nx, onAnswer: function () { play([audioUrl(x[0], x[1] + 1)]); } });
      });
    });
    WHICH.forEach(function (g) {
      g.forEach(function (x) {
        if (!kn[x[0]] || !verses(x[0])) return; var right = (meta(x[0]) || {}).nameAr;
        var others = g.filter(function (y) { return y[0] !== x[0]; }).map(function (y) { return (meta(y[0]) || {}).nameAr; });
        out.push({ type: 'mc', quran: 1, key: 'qw:' + x[0] + ':' + x[1], p: '<div class="pill">🔀 ' + tx('في أي سورة هذه الآية؟', 'Which surah is this ayah in?') + '</div>' + mus(esc(verses(x[0])[x[1] - 1].ar), x[0], x[1], 'nosura'),
          opts: shuffle([right].concat(others)).map(function (o) { return { v: o, h: esc(o) }; }), ans: right, onAnswer: function () { play([audioUrl(x[0], x[1])]); } });
      });
    });
    return shuffle(out).slice(0, kid.tier === 'big' ? 8 : 4);
  };

  /* ══ 🧠 مراجعة المدرسة اليومية: خليط قصير من منهج المرحلة + ما أخطأ فيه ══ */
  function take(fn, n) { try { return (fn() || []).slice(0, n); } catch (e) { return []; } }
  var BANKS = { y4: ['y4-science', 'y4-grammar', 'y4-hum', 'y4-islamic', 'y4-arabic'], rec: ['rec-world', 'rec-islamic'] };
  G.daily = function (kid) {
    var lv = SC.levelOf(kid), Ls = SC.LESSONS, d = new Date().getDay(), out = [];
    if (lv === 'y4') {
      out = out.concat(take(function () { return G.review(kid); }, 2), take(function () { return G.tt(kid); }, 4), take(function () { return G.spell(kid); }, 3));
      [BANKS.y4[d % 5], BANKS.y4[(d + 2) % 5]].forEach(function (b) { out = out.concat(take(function () { return G.quiz(kid, Ls[b]); }, 2)); });
    } else if (lv === 'rec') {
      out = out.concat(take(function () { return G.review(kid); }, 1), take(function () { return G.phon(kid); }, 3), take(function () { return G.tricky(kid); }, 2), take(function () { return G.bonds(); }, 2),
        take(function () { return G.quiz(kid, Ls[BANKS.rec[d % 2]]); }, 1));
    } else {
      out = out.concat(take(function () { return G.pick(kid, Ls['nur-colours']); }, 2), take(function () { return G.count(kid, Ls['nur-count']); }, 2), take(function () { return G.pick(kid, Ls['nur-animals']); }, 2));
    }
    return out;
  };

  /* ── الدروس الجديدة في «مدرستي» ── */
  ['y4', 'rec', 'nur'].forEach(function (lv) {
    SC.LESSONS['st-listen-' + lv] = { lv: lv, s: 'quran', e: 'qlisten', m: lv === 'y4' ? 10 : 5, n: ['🎧 اسمع ثم اقرأ', '🎧 Listen, then recite'], d: ['تسمع الآية بصوت الشيخ الحصري، ثم تظهر فتقرؤها بصوتك.', 'Hear the ayah from Shaykh al-Husary, then it appears and you recite it.'] };
    SC.LESSONS['st-page-' + lv] = { lv: lv, s: 'quran', e: 'qpage', m: 10, n: ['📄 مراجعة المحفوظ', '📄 Review what you know'], d: ['صفحة أو صفحتان من محفوظك كل يوم بالترتيب — تقرأ من حفظك وتلمس الآية لتظهر.', 'One or two pages of what you know each day, in order — recite from memory and tap an ayah to reveal it.'] };
    SC.LESSONS['st-complete-' + lv] = { lv: lv, s: 'quran', e: 'qcomplete', m: 5, n: ['✍️ أكمل الآية', '✍️ Complete the ayah'], d: ['بداية آية من محفوظك — اختر تكملتها.', 'The start of an ayah you know — pick how it continues.'] };
    SC.LESSONS['st-mut-' + lv] = { lv: lv, s: 'quran', e: 'qmut', m: 5, n: ['🔀 المتشابهات', '🔀 Similar verses'], d: ['آيات تتشابه بدايتها — ميّز كل واحدة في سورتها.', 'Verses that start alike — tell each one apart in its surah.'] };
    SC.LESSONS['st-daily-' + lv] = { lv: lv, s: lv === 'nur' ? 'world' : 'english', e: 'daily', m: lv === 'y4' ? 8 : 5, n: ['🧠 مراجعة المدرسة', '🧠 School review'], d: ['أسئلة قصيرة مختلطة من منهج مرحلتك، وما أخطأت فيه من قبل.', 'Short mixed questions from your level, plus ones you got wrong before.'] };
  });

  /* ══ 🌳 درس اليوم من Oak (Year 4) ══ */
  var OAK = { 1: ['maths', ['رياضيات', 'Maths']], 2: ['english', ['إنجليزي', 'English']], 3: ['science', ['علوم', 'Science']], 4: ['history', ['تاريخ', 'History']], 5: ['geography', ['جغرافيا', 'Geography']], 6: ['maths', ['رياضيات', 'Maths']], 0: ['english', ['إنجليزي', 'English']] };
  function oakLink(lv) { if (lv !== 'y4') return lv === 'rec' ? ['https://www.teachyourmonster.org/', ['Teach Your Monster to Read', 'Teach Your Monster to Read']] : ['https://www.bbc.co.uk/tiny-happy-people', ['BBC Tiny Happy People', 'BBC Tiny Happy People']]; var o = OAK[new Date().getDay()]; return ['https://www.thenational.academy/pupils/programmes/' + o[0] + '-primary-year-4/units', ['Oak — ' + o[1][0], 'Oak — ' + o[1][1]]]; }

  /* ══ الصفحة: مذاكرتي اليومية ══ */
  var setOpen = false;
  function streak(kid) { var lg = ((S.state.school || {})[kid.id] || {}).log || {}, n = 0, d = new Date(); for (var i = 0; i < 400; i++) { var x = lg[C.dkey(d)] || {}; if (Object.keys(x).some(function (k) { return k.indexOf('st-') === 0; })) n++; else if (i > 0) break; d.setDate(d.getDate() - 1); } return n; }
  V.study = function (kid) {
    var lv = SC.levelOf(kid), st = H(kid), ready = need([st.cur].concat(Object.keys(st.mem), mutSlugs().filter(function (x) { return st.mem[x]; }))) && IDX().length;
    var dn = SC.doneOn ? SC.doneOn(kid) : {}, m = meta(st.cur), v = verses(st.cur), n = v ? v.length : 0, mut = new Date().getDate() % 2 === 0;
    var to = v ? (st.per ? Math.min(n, st.pos + st.per) : pageEnd(st.cur, st.pos)) : 0, due = dueAyat(kid, 99).length, pl = ready ? pool(kid).length : 0;
    var steps = [
      ['st-listen-' + lv, '🎧', tx('حفظ اليوم', 'Today\'s memorising'), m ? (st.pos >= n ? tx('أتممت ', 'Finished ') + m.nameAr : m.nameAr + ' · ' + tx('الآيات', 'ayat') + ' ' + arNum(st.pos + 1) + '–' + arNum(to) + (due ? ' · 🔁 ' + arNum(due) : '')) : '…'],
      ['st-page-' + lv, '📄', tx('مراجعة المحفوظ', 'Review what you know'), ready ? (function () { var dp = duePages(kid, st.pp); return dp.length ? dp.map(function (g) { return esc((meta(g.slug) || {}).nameAr || '') + ' ' + arNum(g.from) + '–' + arNum(g.to); }).join(' · ') : tx('لا مراجعة اليوم 👍', 'Nothing due today 👍'); })() : '…'],
      [(mut ? 'st-mut-' : 'st-complete-') + lv, mut ? '🔀' : '✍️', mut ? tx('المتشابهات', 'Similar verses') : tx('أكمل الآية', 'Complete the ayah'), pl < 4 ? tx('تفتح بعد حفظ آيات أكثر', 'Opens once more ayat are memorised') : tx('من محفوظك', 'From what you know')],
      ['st-daily-' + lv, '🧠', tx('مراجعة المدرسة', 'School review'), tx('أسئلة قصيرة من منهج ', 'Short questions from ') + (lv === 'y4' ? 'Year 4' : lv === 'rec' ? 'Reception' : 'Nursery')]
    ];
    var ok = steps.filter(function (s) { return dn[s[0]]; }).length, ok2 = Math.round(ok / steps.length * 100), oak = oakLink(lv);
    var html = '<div class="row"><h1>📚 ' + tx('مذاكرتي اليومية', 'My daily study') + '</h1><span class="pill sp">🔥 ' + arNum(streak(kid)) + ' ' + tx('يوم', 'days') + '</span><button class="btn sm ghost" data-act="stSet">⚙️</button></div>' +
      '<div class="card"><div class="fbar light"><i style="width:' + Math.max(4, ok2) + '%"></i></div><p class="muted" style="margin-top:.3rem">' + arNum(ok) + ' / ' + arNum(steps.length) + ' ' + tx('خطوات اليوم — حوالي ١٥ دقيقة، والنجوم تُضاف لخزينتك', 'steps today — about 15 minutes, stars go to your Treasury') + '</p></div>' +
      '<div class="stgrid">' + steps.map(function (s, i) {
        var locked = (i === 2 && pl < 4) || (i === 1 && ready && !Object.keys(st.mem).length), d = dn[s[0]];
        return '<div class="card stcard' + (d ? ' done' : '') + (locked ? ' locked' : '') + '"><div class="stic">' + s[1] + '</div><b>' + arNum(i + 1) + '. ' + s[2] + '</b><small class="muted">' + s[3] + '</small>' +
          (locked || !ready ? '<button class="btn sm ghost" disabled>' + (ready ? '🔒' : '…') + '</button>' : '<button class="btn sm ' + (d ? 'ghost' : 'gold') + '" data-act="stGo" data-id="' + s[0] + '">' + (d ? '✓ ' + tx('أعد', 'Again') : '▶ ' + tx('ابدأ', 'Start')) + '</button>') + '</div>';
      }).join('') +
      '<div class="card stcard"><div class="stic">🌳</div><b>٥. ' + tx('درس اليوم', 'Today\'s lesson') + '</b><small class="muted">' + esc(L(oak[1])) + '</small><a class="btn sm ghost" href="' + oak[0] + '" target="_blank" rel="noopener">↗ ' + tx('افتح', 'Open') + '</a></div></div>' +
      '<h2>📖 ' + tx('رحلة الحفظ', 'Memorisation journey') + '</h2><div class="card">' + (m ? '<b>' + esc(m.nameAr) + '</b> — ' + arNum(Math.min(st.pos, n)) + ' / ' + arNum(n) + ' ' + tx('آية', 'ayat') + '<div class="fbar light"><i style="width:' + Math.max(3, Math.round(Math.min(st.pos, n) / Math.max(1, n) * 100)) + '%"></i></div>' : '') +
      '<p style="margin-top:.5rem">' + (Object.keys(st.mem).length ? '✅ ' + tx('حفظتُ', 'Memorised') + ': ' + (Object.keys(st.mem).length > 10 ? (function () { var ms = Object.keys(st.mem).map(meta).filter(Boolean).filter(function (x) { return x.num > 1; }).sort(function (a, b) { return a.num - b.num; }), sg = ready ? segments(kid).length : 0; return '<b>' + arNum(Object.keys(st.mem).length) + ' ' + tx('سورة', 'surahs') + '</b> — ' + (st.mem.fatihah ? tx('الفاتحة، و', 'Al-Fatihah, and ') : '') + tx('من ', 'from ') + esc(ms[0] ? ms[0].nameAr : '') + tx(' إلى ', ' to ') + esc(ms.length ? ms[ms.length - 1].nameAr : '') + (sg ? ' · ' + arNum(sg) + ' ' + tx('صفحة تُراجَع بالدور', 'pages reviewed in turn') : ''); })() : Object.keys(st.mem).map(function (s) { return '<span class="pill">' + esc((meta(s) || {}).nameAr || s) + '</span>'; }).join(' ')) : '<span class="muted">' + tx('السور التي تتمّها تظهر هنا.', 'Surahs you finish appear here.') + '</span>') + '</p>' +
      (!st.mem.fatihah && !Object.keys(st.mem).length ? '<p class="muted">💡 ' + tx('الوالدان: اضغطوا ⚙️ وحدّدوا ما يحفظه مسبقًا والسورة الحالية.', 'Parents: tap ⚙️ to mark what he already knows and the current surah.') + '</p>' : '') + '</div>';
    if (setOpen) html += settings(kid);
    return html;
  };
  function settings(kid) {
    var st = H(kid), list = ORDER.map(meta).filter(Boolean);
    return '<h2>⚙️ ' + tx('إعدادات الحفظ (للوالدين)', 'Memorisation settings (parents)') + '</h2><div class="card"><div class="form">' +
      '<label>' + tx('السورة التي يحفظها الآن', 'Surah being memorised now') + '<select data-k="st-cur">' + list.map(function (s) { return '<option value="' + s.slug + '"' + (s.slug === st.cur ? ' selected' : '') + '>' + esc(s.nameAr) + ' (' + s.num + ')</option>'; }).join('') + '</select></label>' +
      '<label>' + tx('بدأ من الآية رقم', 'Start from ayah no.') + '<input type="number" min="1" data-k="st-pos" value="' + (st.pos + 1) + '"></label>' +
      '<label>' + tx('مقدار الحفظ اليومي', 'Daily amount') + '<select data-k="st-per">' + [[0, tx('صفحة من المصحف', 'One mushaf page')], [1, tx('آية واحدة', '1 ayah')], [2, tx('آيتان', '2 ayat')], [3, tx('٣ آيات', '3 ayat')], [5, tx('٥ آيات', '5 ayat')]].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === st.per ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
      '<label>' + tx('صفحات المراجعة يوميًا', 'Review pages per day') + '<select data-k="st-pp">' + [1, 2, 3, 5, 10, 20].map(function (r) { return '<option value="' + r + '"' + (r === st.pp ? ' selected' : '') + '>' + r + (r === 20 ? ' (' + tx('جزء', 'a juz') + ')' : '') + '</option>'; }).join('') + '</select></label>' +
      '<label>' + tx('تكرار التلاوة قبل ظهور الآية', 'Times the ayah plays before it appears') + '<select data-k="st-rep">' + [1, 2, 3].map(function (r) { return '<option' + (r === st.rep ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select></label></div>' +
      '<label style="margin-top:.6rem;display:block">' + tx('اختصار: حافظ من سورة … حتى الناس (مع الفاتحة)', 'Shortcut: knows from Surah … to An-Nas (with Al-Fatihah)') + '<select data-k="st-from"><option value="">—</option>' + list.slice().sort(function (a, b) { return a.num - b.num; }).map(function (s) { return '<option value="' + s.num + '">' + esc(s.nameAr) + ' (' + s.num + ')</option>'; }).join('') + '</select></label><button class="btn sm ghost" data-act="stRange">✔️ ' + tx('علّم هذا المدى', 'Tick this range') + '</button>' +
      '<p style="margin-top:.6rem"><b>' + tx('ما يحفظه مسبقًا (يدخل في المراجعة والمتشابهات):', 'Already memorised (used in review and similar verses):') + '</b></p><div class="stmem">' + list.map(function (s) { return '<label><input type="checkbox" data-stmem="' + s.slug + '"' + (st.mem[s.slug] ? ' checked' : '') + ' style="width:auto"> ' + esc(s.nameAr) + '</label>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:.6rem"><button class="btn gold" data-act="stSave">' + tx('حفظ', 'Save') + '</button><button class="btn ghost" data-act="stSet">' + tx('إغلاق', 'Close') + '</button></div></div>';
  }
  A.stSet = function () { if (setOpen) { setOpen = false; C.render(); return; } h.askPin(function () { setOpen = true; need(ORDER); C.render(); }); };
  A.stSave = function () {
    var kid = h.curKid(); if (!kid) return; var st = H(kid), cur = (document.querySelector('[data-k="st-cur"]') || {}).value || st.cur;
    var pos = Math.max(0, (+h.val('st-pos') || 1) - 1), per = +((document.querySelector('[data-k="st-per"]') || {}).value || 0), rep = +((document.querySelector('[data-k="st-rep"]') || {}).value || 1), pp = +((document.querySelector('[data-k="st-pp"]') || {}).value || st.pp);
    var mem = {}; document.querySelectorAll('[data-stmem]').forEach(function (c) { if (c.checked) mem[c.dataset.stmem] = 1; });
    S.set(['hifz', kid.id], Object.assign({}, (S.state.hifz || {})[kid.id] || {}, { cur: cur, pos: pos, per: per, rep: rep, pp: pp, mem: mem }));
    setOpen = false; toast('✓'); C.render();   // المحفوظ يُراجَع بالصفحات (صفحتان يوميًا بالترتيب) في «مراجعة المحفوظ»
  };
  A.stRange = function () { var f = +((document.querySelector('[data-k="st-from"]') || {}).value || 0); if (!f) return; document.querySelectorAll('[data-stmem]').forEach(function (c) { var m = meta(c.dataset.stmem); c.checked = !!m && (m.num >= f || m.num === 1); }); toast('✔️'); };
  A.stGo = function (el) {
    var id = el.dataset.id; if (location.hash.indexOf('#/school') !== 0) location.hash = '#/school';
    setTimeout(function () { A.scStart({ dataset: { id: id } }); }, 60);
  };
})();
