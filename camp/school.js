/* معسكر القادة — «مدرستي»: المعلّم حكيم 🦉
   دروس يومية قصيرة لكل مرحلة، تمارين تفاعلية، مراجعة لما أخطأ فيه الطفل، تشجيع، ونجوم.
   التقدّم يُحفظ في state.school[kidId] فيتزامن على كل الأجهزة. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, V = C.views, A = C.actions, h = C.h, SC = C.SCHOOL;
  var L = h.L, T = h.T, N = h.N, esc = h.esc, toast = h.toast, view = h.view;
  function ar() { return !h.lang(); }
  function tx(a, e) { return ar() ? a : e; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function fmt(n) { return Number(n).toLocaleString('en-GB'); }
  function weekNo() { return Math.floor((Date.now() / 864e5 + 4) / 7); }

  /* ── الصوت ── */
  var voices = [];
  function loadV() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { } }
  if (window.speechSynthesis) { loadV(); speechSynthesis.onvoiceschanged = loadV; }
  function voiceOn() { return localStorage.getItem('camp-voice') !== 'off'; }
  function say(parts, force) {
    var sy = window.speechSynthesis; if (!sy || (!voiceOn() && !force)) return;
    sy.cancel();
    (parts || []).forEach(function (p) {
      if (!p || !p[0]) return;
      var u = new SpeechSynthesisUtterance(String(p[0]).replace(/[«»﴿﴾…_]/g, ' ')); u.lang = p[1]; u.rate = p[2] || (/^ar/.test(p[1]) ? .85 : .9);
      var v = voices.filter(function (x) { return x.lang.replace('_', '-') === p[1]; })[0] || voices.filter(function (x) { return x.lang.slice(0, 2) === p[1].slice(0, 2); })[0];
      if (v) u.voice = v; sy.speak(u);
    });
  }
  var EN = 'en-GB', AR = 'ar-SA';
  function sayUI(a, e) { return ar() ? [a, AR] : [e, EN]; }

  /* ── بيانات الطفل ── */
  function rec(kid) { return ((S.state.school || {})[kid.id]) || {}; }
  function lvl(kid) { return SC.levelOf(kid); }
  function todayIds(kid) { return SC.TIMETABLE[lvl(kid)][new Date().getDay()]; }
  function doneOn(kid, d) { return (rec(kid).log || {})[d || C.dkey()] || {}; }
  C.schoolToday = function (kid) { var ids = todayIds(kid), d = doneOn(kid); return { done: ids.filter(function (i) { return d[i]; }).length, total: ids.length }; };
  function learnStreak(kid) {
    var lg = rec(kid).log || {}, n = 0, d = new Date();
    for (var i = 0; i < 200; i++) { var k = C.dkey(d); if (lg[k] && Object.keys(lg[k]).length) n++; else if (i > 0) break; d.setDate(d.getDate() - 1); }
    return n;
  }
  function stat(map, k) { var v = (map || {})[k]; return v || [0, 0]; }        // [صح، خطأ]
  function spWeak(map) { map = map || {}; return Object.keys(map).filter(function (w) { var v = map[w]; return v[2] > 0 && v[0] < 3; }).sort(function (a, b) { return map[b][2] - map[a][2]; }); }   // [صندوق، موعد، أخطاء]
  function weak(map) { return Object.keys(map || {}).filter(function (k) { var v = map[k]; return v[1] > 0 && v[1] >= v[0] * .5; }).sort(function (a, b) { return (map[b][1] - map[b][0]) - (map[a][1] - map[a][0]); }); }

  /* ── مولّدات الأسئلة ── item: {p: نص/HTML, en: سؤال إنجليزي؟, say, opts:[{h,v}], ans, type:'num'|'text'|'mc'|'self', key, x, big} ── */
  function mc(opts, ans) { return shuffle(opts).map(function (o) { return { h: o, v: o }; }); }
  function numOpts(ans, spread, min) {
    var s = [ans]; var guard = 0;
    while (s.length < 3 && guard++ < 50) { var v = ans + (rnd(spread * 2 + 1) - spread); if (v >= (min || 0) && s.indexOf(v) < 0) s.push(v); }
    return shuffle(s).map(function (v) { return { h: N(v), v: v }; });
  }

  var G = SC.G = {};   // محرّكات التمارين — study.js يضيف إليها (حفظ القرآن والمراجعة اليومية)
  G.tt = function (kid) {
    var m = rec(kid).tt || {}, pool = [];
    for (var a = 2; a <= 12; a++) for (var b = a; b <= 12; b++) {
      var k = a + 'x' + b, s = stat(m, k), w = 1;
      if (s[1] > s[0]) w += 5; else if (s[1]) w += 2; if (!s[0] && !s[1]) w += 1; if ([6, 7, 8, 9, 12].indexOf(a) >= 0 || [7, 8, 9, 12].indexOf(b) >= 0) w += 1; if (s[0] >= 3 && !s[1]) w = .5;
      pool.push([a, b, w]);
    }
    var items = [], used = {};
    while (items.length < 25) {
      var tot = pool.reduce(function (x, p) { return x + p[2]; }, 0), r = Math.random() * tot, f = pool[0];
      for (var i = 0; i < pool.length; i++) { r -= pool[i][2]; if (r <= 0) { f = pool[i]; break; } }
      var key = f[0] + 'x' + f[1]; if (used[key] && items.length < 20) continue; used[key] = 1;
      var x = f[0], y = f[1]; if (Math.random() < .5) { x = f[1]; y = f[0]; }
      items.push({ p: '<span dir="ltr">' + x + ' × ' + y + ' = ?</span>', big: true, ans: x * y, type: 'num', key: 'tt:' + key, timer: 6 });
    }
    return items;
  };
  G.spell = function (kid) {
    var m = rec(kid).sp || {}, today = Math.floor(Date.now() / 864e5), gaps = [0, 1, 2, 4, 7, 14, 30];
    var due = [], fresh = [];
    SC.SPELL.forEach(function (w) { var s = m[w[0]]; if (!s) fresh.push(w); else if (s[0] < 6 && today >= s[1]) due.push(w); });
    due.sort(function (a, b) { return (m[b[0]][2] || 0) - (m[a[0]][2] || 0); });
    var list = due.slice(0, 6).concat(fresh.slice(0, 10 - Math.min(6, due.length)));
    if (list.length < 10) list = list.concat(shuffle(SC.SPELL).filter(function (w) { return list.indexOf(w) < 0; }).slice(0, 10 - list.length));
    return shuffle(list).map(function (w) { return { p: '🎧', big: true, say: [[w[0], EN, .8], [w[1], EN], [w[0], EN, .8]], hear: true, ans: w[0], type: 'text', key: 'sp:' + w[0], x: w[1] }; });
  };
  var ROM = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  function roman(n) { var s = ''; ROM.forEach(function (r) { while (n >= r[0]) { s += r[1]; n -= r[0]; } }); return s; }
  var AR_T = {
    pv: function () { var n, ds, pos; do { n = 1000 + rnd(9000); ds = String(n).split(''); pos = rnd(4); } while (ds[pos] === '0' || ds.filter(function (d) { return d === ds[pos]; }).length > 1); var val = +ds[pos] * Math.pow(10, 3 - pos); return { p: 'What is the value of the digit <b>' + ds[pos] + '</b> in <b>' + fmt(n) + '</b>?', ans: val, type: 'num' }; },
    round: function () { var n = 1000 + rnd(9000), to = pick([10, 100, 1000]); return { p: 'Round <b>' + fmt(n) + '</b> to the nearest <b>' + fmt(to) + '</b>.', ans: Math.round(n / to) * to, type: 'num' }; },
    add: function () { var a = 1000 + rnd(4000), b = 100 + rnd(4000); return { p: '<span dir="ltr">' + fmt(a) + ' + ' + fmt(b) + ' = ?</span>', ans: a + b, type: 'num' }; },
    sub: function () { var a = 2000 + rnd(8000), b = 100 + rnd(a - 200); return { p: '<span dir="ltr">' + fmt(a) + ' − ' + fmt(b) + ' = ?</span>', ans: a - b, type: 'num' }; },
    thou: function () { var n = 1000 + rnd(8000), up = Math.random() < .5; return { p: 'What is <b>1,000 ' + (up ? 'more' : 'less') + '</b> than <b>' + fmt(n) + '</b>?', ans: up ? n + 1000 : n - 1000, type: 'num' }; },
    roman: function () { var n = 1 + rnd(100); if (Math.random() < .5) return { p: 'Write <b>' + roman(n) + '</b> as a number.', ans: n, type: 'num' }; var o = uniq([n, n + pick([1, -1, 10, -10, 5]), n + pick([4, -4, 9, -9, 2])]).filter(function (v) { return v > 0 && v <= 100; }); while (o.length < 3) o.push(o.length + n + 3); return { p: 'Which is <b>' + n + '</b> in Roman numerals?', opts: shuffle(o).map(function (v) { return { h: roman(v), v: roman(v) }; }), ans: roman(n), type: 'mc' }; },
    neg: function () { var t = rnd(6) + 1, d = t + 1 + rnd(6); return { p: 'It is <b>' + t + '°C</b>. It gets <b>' + d + ' degrees</b> colder. What is the temperature now?', ans: t - d, type: 'num', neg: true }; },
    mult: function () { var a = Math.random() < .6 ? 12 + rnd(88) : 100 + rnd(400), b = 2 + rnd(8); return { p: '<span dir="ltr">' + a + ' × ' + b + ' = ?</span>', ans: a * b, type: 'num' }; },
    div: function () { var b = 2 + rnd(11), q = 2 + rnd(11); return { p: '<span dir="ltr">' + (b * q) + ' ÷ ' + b + ' = ?</span>', ans: q, type: 'num' }; },
    frac: function () { var d = pick([2, 3, 4, 5, 6, 8, 10]), nn = 1 + rnd(d - 1), m = d * (2 + rnd(9)); return { p: 'What is <b>' + nn + '/' + d + '</b> of <b>' + m + '</b>?', ans: m / d * nn, type: 'num' }; },
    dec: function () { var k = rnd(3); if (k === 0) { var t = 1 + rnd(9); return { p: 'Write <b>' + t + '/10</b> as a decimal.', ans: t / 10, type: 'num', dot: true }; } if (k === 1) { var hh = 1 + rnd(99); return { p: 'Write <b>' + hh + '/100</b> as a decimal.', ans: hh / 100, type: 'num', dot: true }; } var n = 11 + rnd(89); return { p: '<span dir="ltr">' + n + ' ÷ 10 = ?</span>', ans: n / 10, type: 'num', dot: true }; },
    time: function () { if (Math.random() < .5) { var hrs = 2 + rnd(4); return { p: 'How many minutes are in <b>' + hrs + ' hours</b>?', ans: hrs * 60, type: 'num' }; } var hh = 1 + rnd(11), mm = pick(['00', '15', '30', '45']), right = (hh + 12) + ':' + mm; return { p: 'Write <b>' + hh + ':' + mm + ' pm</b> in 24-hour time.', opts: shuffle([right, (hh < 10 ? '0' : '') + hh + ':' + mm, (hh + 10) + ':' + mm]).map(function (v) { return { h: v, v: v }; }), ans: right, type: 'mc' }; },
    meas: function () { var k = rnd(3); if (k === 0) { var km = 1 + rnd(9); return { p: '<b>' + km + ' km</b> = how many metres?', ans: km * 1000, type: 'num' }; } if (k === 1) { var m = 1 + rnd(8), cm = 5 + rnd(90); return { p: '<b>' + m + ' m ' + cm + ' cm</b> = how many centimetres?', ans: m * 100 + cm, type: 'num' }; } var c = 2 + rnd(30); return { p: '<b>' + c + ' cm</b> = how many millimetres?', ans: c * 10, type: 'num' }; },
    perim: function () { var w = 2 + rnd(10), hh = 2 + rnd(10); if (Math.random() < .5) return { p: 'A rectangle is <b>' + w + ' cm</b> long and <b>' + hh + ' cm</b> wide. What is its <b>perimeter</b>?', ans: 2 * (w + hh), type: 'num' }; return { p: 'A rectangle is made of squares: <b>' + w + '</b> squares long and <b>' + hh + '</b> squares wide. What is its <b>area</b> in squares?', ans: w * hh, type: 'num' }; }
  };
  var ARSET = { a: ['pv', 'round', 'add', 'sub', 'thou', 'roman', 'neg'], b: ['mult', 'div', 'frac', 'dec', 'time', 'meas', 'perim'] };
  function arItem(t) { var it = AR_T[t](); it.key = 'ar:' + t; it.en = true; return it; }
  G.arith = function (kid, L0) {
    var m = rec(kid).ar || {}, set = ARSET[L0.set], w = weak(m).map(function (k) { return k.slice(3); }).filter(function (t) { return set.indexOf(t) >= 0; });
    var seq = shuffle(set).concat(w, w, shuffle(set)).slice(0, 10);
    return shuffle(seq).map(arItem);
  };
  function quizItem(bank, i) {
    var q = SC.BANKS[bank][i], right = q.o[0];
    var isEmoji = typeof right === 'string' && /^\p{Extended_Pictographic}/u.test(right);
    var arW = bank === 'y4-ar';
    return { p: arW ? '<span class="ay" style="font-size:2.4rem">' + esc(q.q) + '</span>' : esc(L(q.q)), q2: arW ? tx('ما معناها بالإنجليزية؟', 'What does it mean?') : '', en: typeof q.q === 'string' && !arW, opts: shuffle(q.o).map(function (o) { return { h: isEmoji ? '<span class="emo">' + L(o) + '</span>' : esc(L(o)), v: L(o) }; }), ans: L(right), type: 'mc', key: 'q:' + bank + ':' + i, x: q.x, emoji: isEmoji, say: bank === 'y4-ar' ? [[q.q, AR]] : (isEmoji || /^rec/.test(bank)) ? [Array.isArray(q.q) ? sayUI(q.q[0], q.q[1]) : [q.q, EN]] : null };
  }
  G.quiz = function (kid, L0) {
    var bank = L0.bank, m = rec(kid).qz || {}, all = SC.BANKS[bank].map(function (q, i) { return i; });
    var missed = all.filter(function (i) { var s = m[bank + ':' + i]; return s && s[1] > s[0]; });
    var n = /^rec/.test(bank) ? 6 : 8;
    var list = shuffle(missed).slice(0, 3), F = C.CURR && C.CURR.FOCUS && C.CURR.FOCUS.y4[C.CURR.termNow()];
    if (bank === 'y4-sci' && F) shuffle(all.filter(function (i) { return i >= F.sci[0] && i < F.sci[1]; })).forEach(function (i) { if (list.length < 6 && list.indexOf(i) < 0) list.push(i); });   // موضوع نصف الفصل أولًا
    shuffle(all).forEach(function (i) { if (list.length < n && list.indexOf(i) < 0) list.push(i); });
    return shuffle(list).map(function (i) { return quizItem(bank, i); });
  };
  function phonItem(e) {
    var same = e[0].length > 1 ? SC.PHONICS.filter(function (x) { return x[0].length > 1; }) : SC.PHONICS.filter(function (x) { return x[0].length === 1; });
    var opts = [e[0]]; shuffle(same).forEach(function (x) { if (opts.length < 3 && opts.indexOf(x[0]) < 0) opts.push(x[0]); });
    var where = e[1].indexOf(e[0]) === 0 ? 'start' : 'middle';
    if (e[0] === 'x' || e[0] === 'ng') where = 'end';
    return { p: '<span class="emo">' + e[2] + '</span><div class="en-word">' + esc(e[1]) + '</div><small class="muted">' + tx({ start: 'أين الصوت في أول الكلمة؟', middle: 'ما الصوت في وسط الكلمة؟', end: 'ما الصوت في آخر الكلمة؟' }[where], { start: 'Which sound does it start with?', middle: 'Which sound is in the middle?', end: 'Which sound does it end with?' }[where]) + '</small>', say: [[e[1], EN, .75]], opts: shuffle(opts).map(function (o) { return { h: '<span class="gr">' + esc(o) + '</span>', v: o }; }), ans: e[0], type: 'mc', key: 'ph:' + e[0] };
  }
  G.phon = function (kid) {
    var m = rec(kid).ph || {}, wk = weak(m).map(function (k) { return k.slice(3); });
    var known = SC.PHONICS.filter(function (e) { var s = m['ph:' + e[0]]; return s && s[0] >= 2; }).length;
    var reach = Math.min(SC.PHONICS.length, 12 + known);                       // نتقدّم كلما أتقن
    var pool = SC.PHONICS.slice(0, reach);
    var list = SC.PHONICS.filter(function (e) { return wk.indexOf(e[0]) >= 0; }).slice(0, 3);
    shuffle(pool).forEach(function (e) { if (list.length < 8 && list.indexOf(e) < 0) list.push(e); });
    return shuffle(list).map(phonItem);
  };
  function blendItem(w) {
    var opts = [w[1]]; shuffle(SC.BLEND).forEach(function (x) { if (opts.length < 3 && opts.indexOf(x[1]) < 0) opts.push(x[1]); });
    return { p: '<div class="en-word xl">' + esc(w[0]).split('').join('<i></i>') + '</div><small class="muted">' + tx('اقرأ الكلمة صوتًا صوتًا، ثم اختر صورتها', 'Sound it out, then pick the picture') + '</small>', help: [[w[0], EN, .7]], opts: shuffle(opts).map(function (o) { return { h: '<span class="emo">' + o + '</span>', v: o }; }), ans: w[1], type: 'mc', key: 'bl:' + w[0], after: [[w[0], EN]] };
  }
  G.blend = function (kid) { var m = rec(kid).ph || {}, wk = SC.BLEND.filter(function (w) { var s = m['bl:' + w[0]]; return s && s[1] > s[0]; }); var list = wk.slice(0, 2); shuffle(SC.BLEND).forEach(function (w) { if (list.length < 6 && list.indexOf(w) < 0) list.push(w); }); return shuffle(list).map(blendItem); };
  function trickyItem(w) { return { p: '<div class="en-word xl">' + esc(w) + '</div>', help: [[w, EN, .8]], type: 'self', ans: w, key: 'tr:' + w }; }
  G.tricky = function (kid) { var m = rec(kid).ph || {}, seen = SC.TRICKY.filter(function (w) { return !m['tr:' + w] || m['tr:' + w][0] < 3; }); var list = seen.slice(0, 8); if (list.length < 8) list = list.concat(shuffle(SC.TRICKY).filter(function (w) { return list.indexOf(w) < 0; }).slice(0, 8 - list.length)); return shuffle(list).map(trickyItem); };
  function dots(n, emo) { var s = ''; for (var i = 0; i < n; i++) s += '<span>' + emo + '</span>'; return '<div class="objs">' + s + '</div>'; }
  G.count = function (kid, L0) {
    var max = L0.max, items = [], last = 0;
    for (var i = 0; i < 6; i++) {
      var n; do { n = 1 + rnd(max); } while (n === last); last = n; var emo = pick(SC.THINGS);
      items.push({ p: dots(n, emo), say: [sayUI('كم عددها؟', 'How many?')], opts: numOpts(n, max <= 5 ? 2 : 3, 1), ans: n, type: 'mc', after: [sayUI(String(n), String(n))], key: 'ct:' + n });
    }
    return items;
  };
  function frame(n, to) { var s = ''; for (var i = 0; i < to; i++) s += '<span class="' + (i < n ? 'on' : '') + '"></span>'; return '<div class="frame f' + to + '">' + s + '</div>'; }
  G.bonds = function () {
    var items = [];
    for (var i = 0; i < 6; i++) {
      var k = i % 3;
      if (k === 0) { var to = pick([5, 10, 10]), a = rnd(to + 1); items.push({ p: frame(a, to) + '<div class="en-word">' + a + ' + ? = ' + to + '</div>', say: [sayUI('كم نحتاج لنكمل ' + to + '؟', 'How many more make ' + to + '?')], opts: numOpts(to - a, 2, 0), ans: to - a, type: 'mc', key: 'bd:' + to }); }
      else if (k === 1) { var n = 2 + rnd(17), more = Math.random() < .5; items.push({ p: '<div class="en-word xl">' + n + '</div>', say: [sayUI(more ? 'ما العدد الذي بعده؟' : 'ما العدد الذي قبله؟', more ? 'What is one more?' : 'What is one less?')], q2: tx(more ? 'واحد أكثر' : 'واحد أقل', more ? 'One more' : 'One less'), opts: numOpts(more ? n + 1 : n - 1, 2, 0), ans: more ? n + 1 : n - 1, type: 'mc', key: 'bd:pm' }); }
      else { var x = 1 + rnd(9), y; do { y = 1 + rnd(9); } while (y === x); var e1 = pick(SC.THINGS), e2 = pick(SC.THINGS); items.push({ p: tx('أيهما أكثر؟', 'Which has more?'), say: [sayUI('أيهما أكثر؟', 'Which has more?')], opts: [{ h: dots(x, e1), v: x }, { h: dots(y, e2), v: y }], ans: Math.max(x, y), type: 'mc', key: 'bd:cmp' }); }
    }
    return items;
  };
  function shapeSvg(k) {
    var p = { circle: '<circle cx="50" cy="50" r="40"/>', square: '<rect x="12" y="12" width="76" height="76"/>', triangle: '<polygon points="50,8 92,88 8,88"/>', rectangle: '<rect x="4" y="25" width="92" height="50"/>', star: '<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>', heart: '<path d="M50 88 C10 60 5 35 25 20 C38 10 50 22 50 30 C50 22 62 10 75 20 C95 35 90 60 50 88Z"/>', oval: '<ellipse cx="50" cy="50" rx="44" ry="28"/>', hexagon: '<polygon points="27,10 73,10 96,50 73,90 27,90 4,50"/>' }[k];
    return '<svg viewBox="0 0 100 100" class="shp">' + p + '</svg>';
  }
  G.pick = function (kid, L0) {
    var mode = L0.mode, small = lvl(kid) === 'nur', n = small ? 3 : 3, items = [];
    var src = mode === 'colours' ? SC.COLOURS : mode === 'shapes' ? SC.SHAPES.slice(0, small ? 6 : 8) : mode === 'shapes3' ? SC.SHAPES.slice(0, 6).concat(SC.SHAPES3) : SC.ANIMALS;
    var order = shuffle(src).slice(0, 6);
    order.forEach(function (t) {
      var opts = [t]; shuffle(src).forEach(function (x) { if (opts.length < n && opts.indexOf(x) < 0) opts.push(x); });
      var it = { type: 'mc', ans: t[1], key: 'pk:' + t[1], opts: shuffle(opts).map(function (o) {
        var face = mode === 'colours' ? '<span class="sw" style="background:' + o[0] + '"></span>' : mode === 'animals' ? '<span class="emo">' + o[0] + '</span>' : o[2] ? '<span class="emo">' + o[2] + '</span>' : shapeSvg(o[0]);
        return { h: face, v: mode === 'colours' || mode === 'animals' ? o[1] : o[0] };
      }) };
      if (mode === 'colours') { it.p = tx('أين ال' + t[2] + '؟', 'Find ' + t[1] + '!'); it.say = [['Find ' + t[1], EN], ['أين ال' + t[2] + '؟', AR]]; it.after = [[t[1], EN], [t[2], AR]]; }
      else if (mode === 'animals') { it.p = '🔊 «' + (ar() ? t[4] : t[3]) + '»'; it.say = [[t[3], EN], [tx('من يقول هذا؟', 'Who says that?'), ar() ? AR : EN]]; it.after = [[t[1], EN], [t[2], AR]]; }
      else { it.ans = t[0]; it.p = tx('أين ال' + t[1] + '؟', 'Find the ' + t[0] + '!'); it.say = [['Find the ' + t[0], EN], ['أين ال' + t[1] + '؟', AR]]; it.after = [[t[0], EN], [t[1], AR]]; it.key = 'pk:' + t[0]; }
      items.push(it);
    });
    return items;
  };
  function arlItem(e, few) {
    var pool = few ? SC.ARL.slice(0, 10) : SC.ARL, opts = [e[0]]; shuffle(pool).forEach(function (x) { if (opts.length < (few ? 2 : 3) && opts.indexOf(x[0]) < 0) opts.push(x[0]); });
    return { p: '<span class="emo">' + e[3] + '</span><div class="ay" style="font-size:1.6rem">' + esc(e[2]) + '</div><small class="muted">' + tx('أيّ حرف تسمع؟', 'Which letter do you hear?') + '</small>', say: [['حرف ال' + e[1] + '… ' + e[2], AR]], opts: shuffle(opts).map(function (o) { return { h: '<span class="gr ay">' + o + '</span>', v: o }; }), ans: e[0], type: 'mc', key: 'al:' + e[0] };
  }
  G.arl = function (kid, L0) {
    var m = rec(kid).al || {}, pool = L0.few ? SC.ARL.slice(0, 10) : SC.ARL, wk = pool.filter(function (e) { var s = m['al:' + e[0]]; return s && s[1] > s[0]; });
    var list = wk.slice(0, 2); shuffle(pool).forEach(function (e) { if (list.length < 6 && list.indexOf(e) < 0) list.push(e); });
    return shuffle(list).map(function (e) { return arlItem(e, L0.few); });
  };
  /* المراجعة: من أخطاء الطفل في كل الخرائط */
  function reviewItems(kid) {
    var r = rec(kid), out = [], lv = lvl(kid);
    if (lv === 'y4') {
      weak(r.tt).slice(0, 5).forEach(function (k) { var f = k.slice(3).split('x'); out.push({ p: '<span dir="ltr">' + f[0] + ' × ' + f[1] + ' = ?</span>', big: true, ans: f[0] * f[1], type: 'num', key: k }); });
      spWeak(r.sp).slice(0, 3).forEach(function (k) { var w = SC.SPELL.filter(function (x) { return x[0] === k; })[0]; k = 'sp:' + k; if (w) out.push({ p: '🎧', big: true, say: [[w[0], EN, .8], [w[1], EN], [w[0], EN, .8]], hear: true, ans: w[0], type: 'text', key: k, x: w[1] }); });
      weak(r.ar).slice(0, 2).forEach(function (k) { if (AR_T[k.slice(3)]) out.push(arItem(k.slice(3))); });
    } else {
      weak(r.ph).slice(0, 5).forEach(function (k) {
        var id = k.slice(3);
        if (k.indexOf('ph:') === 0) { var e = SC.PHONICS.filter(function (x) { return x[0] === id; })[0]; if (e) out.push(phonItem(e)); }
        if (k.indexOf('bl:') === 0) { var b = SC.BLEND.filter(function (x) { return x[0] === id; })[0]; if (b) out.push(blendItem(b)); }
        if (k.indexOf('tr:') === 0) out.push(trickyItem(id));
      });
      weak(r.al).slice(0, 3).forEach(function (k) { var e = SC.ARL.filter(function (x) { return 'al:' + x[0] === k; })[0]; if (e) out.push(arlItem(e, lv === 'nur')); });
    }
    weak(r.qz).slice(0, 4).forEach(function (k) { var p = k.slice(2).split(':'); if (SC.BANKS[p[0]] && SC.BANKS[p[0]][+p[1]]) out.push(quizItem(p[0], +p[1])); });
    return out.filter(Boolean);
  }
  G.review = function (kid) {
    var it = reviewItems(kid); if (it.length) return shuffle(it).slice(0, 10);
    var lv = lvl(kid); return lv === 'y4' ? G.tt(kid).slice(0, 10) : lv === 'rec' ? G.phon(kid).slice(0, 6) : G.pick(kid, { mode: 'colours' });
  };
  function reviewCount(kid) { return reviewItems(kid).length; }

  /* ── الجلسة ── */
  function lesson(id) { return SC.LESSONS[id]; }
  SC.doneOn = function (kid, d) { return doneOn(kid, d); };
  /* روابط الدرس: من منهج نصف الفصل الحالي إن وُجد، وإلا من القائمة الدورية */
  function curRow(lv, s) { var CU = C.CURR; if (!CU || !CU.LEVELS[lv]) return null; return CU.LEVELS[lv].terms[CU.termNow()].filter(function (r) { return r.s === s; })[0] || null; }
  function rot(L0) {
    var row = L0.cur && curRow(L0.lv, L0.cur), links = row ? row.site.filter(function (x) { return x[1][0] !== '#'; }).map(function (x) { return [x[1], [x[0], x[0]]]; }) : [];
    var r = links.length ? links : (L0.rot || []); return r.length ? r[weekNo() % r.length] : null;
  }
  function poolItem(L0) { var p = SC.OFFLINE[L0.pool] || []; return p.length ? p[(weekNo() * 3 + new Date().getDay()) % p.length] : null; }
  A.scStart = function (el) {
    var kid = h.curKid(), id = el.dataset.id, L0 = lesson(id); if (!kid || !L0) return;
    clearTimeout(view.scTimer);
    view.les = { id: id, kid: kid.id, stage: 'intro', i: 0, ok: 0, res: [], items: null };
    C.render(); window.scrollTo(0, 0);
    say([sayUI('بسم الله. ' + SC.DUA_START[0], 'Bismillah. ' + SC.DUA_START[1])]);
  };
  A.scGo = function () {
    var s = view.les, kid = C.kid(s.kid), L0 = lesson(s.id);
    if (L0.e === 'link' || L0.e === 'offline') { s.stage = 'task'; C.render(); return; }
    s.items = G[L0.e](kid, L0); s.stage = 'q'; s.i = 0; s.t0 = Date.now();
    if (!s.items.length) { toast('…'); view.les = null; C.render(); return; }
    showItem();
  };
  function cur() { var s = view.les; return s && s.items && s.items[s.i]; }
  function showItem() {
    var s = view.les, it = cur(); s.fb = null; s.typed = ''; s.shown = Date.now();
    C.render();
    if (it.onShow) try { it.onShow(it); } catch (e) { }
    if (it.say) say(it.say);
    if (it.timer) { clearTimeout(view.scTimer); view.scTimer = setTimeout(function () { if (view.les === s && cur() === it && !s.fb) answer(null, true); }, it.timer * 1000); }
    setTimeout(function () { var i = document.getElementById('sc-text'); if (i) i.focus(); }, 60);
  }
  function same(a, b) { if (typeof b === 'number') return a !== null && a !== '' && Math.abs(parseFloat(a) - b) < 1e-9; return String(a).trim().toLowerCase() === String(b).trim().toLowerCase(); }
  function answer(v, timeout) {
    var s = view.les, it = cur(); if (!it || s.fb) return;
    clearTimeout(view.scTimer);
    var ok = !timeout && (it.type === 'self' ? v === 'yes' : same(v, it.ans));
    if (ok) s.ok++;
    if (it.onAnswer) try { it.onAnswer(ok, v); } catch (e) { }
    s.res.push({ key: it.key, ok: ok, given: timeout ? '⏱' : v, ans: it.ans, p: it.p, x: it.x, en: it.en });
    s.fb = { ok: ok, given: v, timeout: timeout };
    var fast = it.timer || (ok && it.type !== 'text');
    if (ok && it.after) say(it.after); else if (ok && it.type === 'text') say([[it.ans, EN]]);
    else if (!ok && it.type === 'text') say([[it.ans, EN, .7]]);
    else if (!ok && it.after) say(it.after);
    C.render();
    if (fast) view.scTimer = setTimeout(next, ok ? (it.timer ? 450 : 900) : 1600);
  }
  function next() { var s = view.les; if (!s) return; clearTimeout(view.scTimer); try { window.dispatchEvent(new CustomEvent('camp-study-stop')); } catch (e) { } if (s.i + 1 >= s.items.length) return finish(); s.i++; showItem(); }
  A.scNext = next;
  A.scOpt = function (el) { var it = cur(); if (!it) return; var o = it.opts[+el.dataset.i]; answer(o ? o.v : null); };
  A.scSelf = function (el) { answer(el.dataset.v); };
  A.scHear = function () { var it = cur(); if (it) say(it.help || it.say || [[it.ans, EN]], true); };
  A.scKey = function (el) { keyIn(el.dataset.k); };
  function keyIn(k) {
    var s = view.les, it = cur(); if (!it || it.type !== 'num' || s.fb) return;
    if (k === 'del') s.typed = s.typed.slice(0, -1); else if (k === 'ok') { if (s.typed !== '' && s.typed !== '-') answer(s.typed); return; }
    else if (k === '-') { s.typed = s.typed[0] === '-' ? s.typed.slice(1) : '-' + s.typed; }
    else if (s.typed.length < 7) s.typed += k;
    var d = document.getElementById('sc-typed'); if (d) d.textContent = s.typed || ' ';
  }
  A.scText = function () { var i = document.getElementById('sc-text'); if (i && i.value.trim()) answer(i.value.trim()); };
  document.addEventListener('keydown', function (e) {
    if (!view.les || view.les.stage !== 'q' || location.hash.indexOf('school') < 0) return;
    var it = cur(); if (!it) return;
    if (it.type === 'text') { if (e.key === 'Enter') { e.preventDefault(); if (view.les.fb) next(); else A.scText(); } return; }
    if (it.type === 'num' && !view.les.fb) {
      if (/^[0-9]$/.test(e.key) || (e.key === '.' && it.dot)) { e.preventDefault(); keyIn(e.key); }
      else if (e.key === '-' && it.neg) keyIn('-'); else if (e.key === 'Backspace') { e.preventDefault(); keyIn('del'); } else if (e.key === 'Enter') { e.preventDefault(); keyIn('ok'); }
    } else if (view.les.fb && e.key === 'Enter') next();
    if (it.type === 'mc' && !view.les.fb && /^[1-4]$/.test(e.key)) { var o = it.opts[+e.key - 1]; if (o) answer(o.v); }
  });
  A.scQuit = function () { try { window.dispatchEvent(new CustomEvent('camp-study-stop')); } catch (e) { } clearTimeout(view.scTimer); try { speechSynthesis.cancel(); } catch (e) { } view.les = null; C.render(); };
  A.scVoice = function () { localStorage.setItem('camp-voice', voiceOn() ? 'off' : 'on'); if (!voiceOn()) try { speechSynthesis.cancel(); } catch (e) { } C.render(); };
  A.scOpen = function (el) { window.open(el.dataset.href, '_blank', 'noopener'); if (view.les) { view.les.opened = true; C.render(); } };

  /* حفظ النتيجة: الإتقان، السجل، النجوم */
  var MAPS = { tt: 'tt', sp: 'sp', ar: 'ar', q: 'qz', ph: 'ph', bl: 'ph', tr: 'ph', al: 'al', pk: 'pk', ct: 'pk', bd: 'pk' };
  function teacherStarsToday(kid) {
    var d = C.dkey(), n = 0; Object.keys(S.state.adj || {}).forEach(function (id) { var a = S.state.adj[id]; if (a && a.k === kid && a.src === 'teacher' && a.d === d) n += a.amt; }); return n;
  }
  function award(kid, n, note) {
    var cap = +((S.state.family || {}).teachCap || 10), room = Math.max(0, cap - teacherStarsToday(kid)); n = Math.min(n, room);
    if (n > 0) S.set(['adj', C.uid()], { k: kid, amt: n, note: '🦉 ' + note, t: Date.now(), src: 'teacher', d: C.dkey() });
    return n;
  }
  function finish(manual) {
    var s = view.les, kid = C.kid(s.kid), L0 = lesson(s.id), r = rec(kid), patch = {}, today = Math.floor(Date.now() / 864e5), gaps = [0, 1, 2, 4, 7, 14, 30];
    clearTimeout(view.scTimer);
    s.res.forEach(function (x) {
      if (!x.key) return;
      var pre = x.key.split(':')[0], map = MAPS[pre]; if (!map) return;
      var k = pre === 'q' ? x.key.slice(2) : pre === 'tt' ? x.key.slice(3) : x.key;
      patch[map] = patch[map] || {};
      if (map === 'sp') {
        var w = x.key.slice(3), o = patch.sp[w] || (r.sp || {})[w] || [0, 0, 0], box = x.ok ? Math.min(6, o[0] + 1) : 0;
        patch.sp[w] = [box, today + gaps[box], (o[2] || 0) + (x.ok ? 0 : 1)];
      } else {
        var mk = map === 'tt' ? 'tt:' + k : k, base = patch[map][mk] || (r[map] || {})[mk] || [0, 0];
        patch[map][mk] = [base[0] + (x.ok ? 1 : 0), base[1] + (x.ok ? 0 : 1)];
      }
    });
    Object.keys(patch).forEach(function (m) { S.set(['school', kid.id, m], Object.assign({}, r[m] || {}, patch[m])); });   // خريطة كاملة: كتابة واحدة لكل خريطة
    var n = s.res.length, pct = n ? Math.round(s.ok / n * 100) : 100, best = ((r.best || {})[s.id]) || 0;
    var stars = manual ? 2 : 2 + (pct >= 80 ? 1 : 0) + (n && pct > best && best ? 1 : 0);
    S.set(['school', kid.id, 'log', C.dkey(), s.id], { c: s.ok, n: n, t: Date.now(), m: Math.round((Date.now() - (s.t0 || Date.now())) / 60000) || L0.m });
    if (n && pct > best) S.set(['school', kid.id, 'best', s.id], pct);
    s.stars = award(kid.id, stars, L(L0.n)); s.pct = pct; s.newBest = n && pct > best && best > 0; s.stage = 'end';
    var tier = pct >= 85 ? 'top' : pct >= 60 ? 'good' : 'try'; s.praise = pick(SC.PRAISE[manual ? 'top' : tier]);
    C.render(); window.scrollTo(0, 0);
    say([sayUI(s.praise[0], s.praise[1])]);
  }
  A.scDone = function () { var s = view.les; if (!s) return; s.res = []; finish(true); };

  /* ── الرسم ── */
  function subj(k) { var x = SC.SUBJ[k] || ['📘', ['', '']]; return x; }
  function card(kid, id, d) {
    var L0 = lesson(id), sj = subj(L0.s), dn = d[id];
    var meta = L0.e === 'link' ? '🔗 ' + tx('من الموقع', 'From the site') : L0.e === 'offline' ? '🏠 ' + tx('نشاط في البيت', 'Home activity') : '✏️ ' + tx('تمرين', 'Practice');
    return '<div class="scl' + (dn ? ' done' : '') + '"><div class="ic">' + sj[0] + '</div><div class="tx"><b>' + L(L0.n) + '</b><small>' + L(sj[1]) + ' · ' + N(L0.m) + ' ' + T('minutes') + ' · ' + meta + '</small></div>' +
      (dn ? '<span class="pill g">✓ ' + (dn.n ? N(Math.round(dn.c / dn.n * 100)) + '%' : tx('تم', 'Done')) + '</span><button class="btn sm ghost" data-act="scStart" data-id="' + id + '">↻</button>' : '<button class="btn sm gold" data-act="scStart" data-id="' + id + '">' + tx('ابدأ', 'Start') + '</button>') + '</div>';
  }
  function ttGrid(kid) {
    var m = rec(kid).tt || {}, s = '<div class="ttg"><b></b>';
    for (var c = 1; c <= 12; c++) s += '<b>' + c + '</b>';
    for (var a = 1; a <= 12; a++) {
      s += '<b>' + a + '</b>';
      for (var b = 1; b <= 12; b++) {
        var k = 'tt:' + Math.min(a, b) + 'x' + Math.max(a, b), v = m[k], cl = a === 1 || b === 1 ? 'k' : !v ? '' : v[1] > v[0] ? 'r' : v[1] ? 'o' : v[0] >= 2 ? 'g' : 'y';
        s += '<i class="' + cl + '" title="' + a + '×' + b + '"></i>';
      }
    }
    return s + '</div><p class="muted" style="font-size:.8rem">🟩 ' + tx('متقن', 'Mastered') + ' · 🟨 ' + tx('بداية', 'Started') + ' · 🟧 ' + tx('يحتاج تدريب', 'Needs practice') + ' · 🟥 ' + tx('صعب', 'Tricky') + '</p>';
  }
  function progress(kid) {
    var r = rec(kid), lv = lvl(kid);
    if (lv === 'y4') {
      var sp = r.sp || {}, mast = SC.SPELL.filter(function (w) { return sp[w[0]] && sp[w[0]][0] >= 3; }).length, lrn = SC.SPELL.filter(function (w) { return sp[w[0]] && sp[w[0]][0] < 3; }).length;
      return '<div class="grid g2"><div class="card"><h3>✖️ ' + tx('خريطة جدول الضرب', 'Times-table map') + '</h3>' + ttGrid(kid) + '</div><div class="card"><h3>📝 ' + tx('كلمات الإملاء', 'Spelling words') + '</h3><div class="bar"><i style="width:' + mast + '%"></i></div><p>' + N(mast) + ' ' + tx('كلمة متقنة', 'mastered') + ' · ' + N(lrn) + ' ' + tx('قيد التعلّم', 'learning') + ' · ' + N(100 - mast - lrn) + ' ' + tx('جديدة', 'new') + '</p></div></div>';
    }
    var ph = r.ph || {}, al = r.al || {};
    var snd = SC.PHONICS.filter(function (e) { var v = ph['ph:' + e[0]]; return v && v[0] >= 2 && v[0] > v[1]; }).length, lets = SC.ARL.filter(function (e) { var v = al['al:' + e[0]]; return v && v[0] >= 2 && v[0] > v[1]; }).length;
    var tk = SC.TRICKY.filter(function (w) { var v = ph['tr:' + w]; return v && v[0] >= 2; }).length;
    var pk = Object.keys(r.pk || {}).reduce(function (x, k) { return x + r.pk[k][0]; }, 0);
    return '<div class="grid g3">' + (lv === 'rec' ? '<div class="card"><h3>🔤 ' + tx('أصوات أتقنتها', 'Sounds I know') + '</h3><b style="font-size:1.6rem">' + N(snd) + '</b> / ' + N(SC.PHONICS.length) + '</div><div class="card"><h3>👀 ' + tx('كلمات صعبة أقرؤها', 'Tricky words I can read') + '</h3><b style="font-size:1.6rem">' + N(tk) + '</b> / ' + N(SC.TRICKY.length) + '</div>' : '<div class="card"><h3>🌈 ' + tx('ملصقاتي', 'My stickers') + '</h3><div style="font-size:1.4rem;letter-spacing:.1em">' + '⭐'.repeat(Math.min(20, pk)) + '</div></div>') +
      '<div class="card"><h3>🌙 ' + tx('حروفي العربية', 'My Arabic letters') + '</h3><b style="font-size:1.6rem">' + N(lets) + '</b> / ' + N(lv === 'nur' ? 10 : 28) + '</div></div>';
  }
  function greet() { var hr = new Date().getHours(); return hr < 12 ? tx('صباح الخير', 'Good morning') : hr < 17 ? tx('مساء النور', 'Good afternoon') : tx('مساء الخير', 'Good evening'); }

  function termCard(kid) {
    var CU = C.CURR, lv = lvl(kid); if (!CU || !CU.LEVELS[lv]) return '';
    var ti = CU.termNow(), t = CU.TERMS[ti], rows = CU.LEVELS[lv].terms[ti];
    return '<h2>📘 ' + tx('منهجي هذا النصف', 'My curriculum this half-term') + ' — ' + L(t.n) + '</h2><div class="card"><div class="grid g2">' + rows.map(function (r) {
      var sj = CU.SUBJ[r.s], o = r.o[0], en = !/[\u0600-\u06FF]/.test(o);
      return '<div><b>' + sj[0] + ' ' + L(sj[1]) + '</b><div class="muted"' + (en ? ' dir="ltr" style="text-align:start"' : '') + '>' + esc(o) + '</div></div>';
    }).join('') + '</div><div class="row" style="margin-top:.7rem"><a class="btn sm ghost" href="curriculum.html#' + lv + '" target="_blank" rel="noopener">📘 ' + tx('المنهج الكامل للسنة', 'Full year curriculum') + ' ↗</a></div></div>';
  }
  function home(kid) {
    var lv = lvl(kid), LV = SC.LEVELS[lv], ids = todayIds(kid), d = doneOn(kid), dn = ids.filter(function (i) { return d[i]; }).length, rc = reviewCount(kid), stk = learnStreak(kid);
    var msg = dn === ids.length ? tx('أنهيت دروس اليوم، بارك الله فيك! يمكنك أن تتدرّب أكثر إن أحببت.', 'You finished today’s lessons — barakAllahu feek! You can practise more if you like.') : dn ? tx('بداية رائعة! بقي ' + N(ids.length - dn) + ' من دروس اليوم.', 'Great start! ' + (ids.length - dn) + ' more to go today.') : tx('جاهز؟ دروس اليوم قصيرة وممتعة، نبدأ بسم الله.', 'Ready? Today’s lessons are short and fun. Bismillah!');
    var all = Object.keys(SC.LESSONS).filter(function (id) { return SC.LESSONS[id].lv === lv; }), bySubj = {};
    all.forEach(function (id) { var s = SC.LESSONS[id].s; (bySubj[s] = bySubj[s] || []).push(id); });
    return '<section class="hero sch"><div class="who"><div class="av">' + SC.TEACHER.icon + '</div><div><h1>' + greet() + ' ' + tx('يا', '') + ' ' + esc(kid.name) + '!</h1><div class="rk">' + L(SC.TEACHER.n) + ' · ' + LV.icon + ' ' + L(LV.n) + '</div></div>' +
      '<button class="btn sm ghost sp" data-act="scVoice" title="voice">' + (voiceOn() ? '🔊' : '🔇') + '</button></div><div class="bubble">' + msg + '</div>' +
      '<div class="stats"><div class="stat"><b>' + N(dn) + '/' + N(ids.length) + '</b><span>' + tx('دروس اليوم', 'Today') + '</span></div><div class="stat"><b>' + N(stk) + '</b><span>' + tx('أيام تعلّم متتالية', 'Learning streak') + '</span></div><div class="stat"><b>' + N(teacherStarsToday(kid.id)) + '</b><span>' + tx('نجوم المعلّم اليوم', 'Teacher stars today') + '</span></div></div></section>' +
      '<h2>📅 ' + tx('دروس اليوم', 'Today’s lessons') + ' — ' + C.I18N.days[h.lang()][new Date().getDay()] + '</h2>' + ids.map(function (id) { return card(kid, id, d); }).join('') +
      (rc ? '<div class="card rv"><b>🔁 ' + tx('ركن المراجعة', 'Review corner') + '</b><span>' + tx(N(rc) + ' سؤالًا أخطأت فيها من قبل تنتظرك — كل مراجعة تجعلك أقوى.', rc + ' questions you missed before are waiting — every review makes you stronger.') + '</span><button class="btn sm" data-act="scStart" data-id="' + lv + '-review">' + tx('راجع الآن', 'Review now') + '</button></div>' : '') +
      termCard(kid) +
      '<h2>🌟 ' + tx('تقدّمي', 'My progress') + '</h2>' + progress(kid) +
      '<h2>🧩 ' + tx('تدرّب أكثر', 'More practice') + '</h2><div class="grid g2">' + Object.keys(bySubj).map(function (s) { var sj = subj(s); return '<div class="card"><h3>' + sj[0] + ' ' + L(sj[1]) + '</h3>' + bySubj[s].map(function (id) { return '<button class="chip" data-act="scStart" data-id="' + id + '">' + L(SC.LESSONS[id].n) + (d[id] ? ' ✓' : '') + '</button>'; }).join('') + '</div>'; }).join('') + '</div>';
  }

  function itemView(s, it, L0) {
    var head = '<div class="row"><button class="btn sm ghost" data-act="scQuit">✕</button><div class="dots">' + s.items.map(function (x, i) { var r = s.res[i]; return '<i class="' + (r ? (r.ok ? 'g' : 'r') : i === s.i ? 'on' : '') + '"></i>'; }).join('') + '</div><button class="btn sm ghost" data-act="scVoice">' + (voiceOn() ? '🔊' : '🔇') + '</button></div>';
    var timer = it.timer && !s.fb ? '<div class="tbar"><i style="animation-duration:' + it.timer + 's;animation-delay:-' + ((Date.now() - s.shown) / 1000).toFixed(2) + 's"></i></div>' : '';
    var en = it.en ? ' dir="ltr" lang="en"' : '';
    var prompt = '<div class="qp' + (it.big ? ' big' : '') + (it.emoji ? ' emo-q' : '') + (it.hide && !it.open ? ' qhide' : '') + '"' + en + '>' + it.p + (it.q2 ? '<div class="muted">' + it.q2 + '</div>' : '') + '</div>' + (it.tools ? it.tools(it) : '');
    var hear = !it.quran && (it.say || it.help) ? '<button class="btn sm ghost" data-act="scHear">🔊 ' + (it.help && !it.say ? tx('ساعدني', 'Help me') : tx('اسمع', 'Listen')) + '</button>' : '';
    var body = '';
    if (it.type === 'mc') body = '<div class="opts' + (it.opts.length === 2 ? ' two' : '') + '">' + it.opts.map(function (o, i) {
      var cls = s.fb ? (same(o.v, it.ans) ? ' right' : same(o.v, s.fb.given) ? ' wrong' : ' dim') : '';
      return '<button class="opt' + cls + '"' + (it.en || /^[\x00-\x7F]+$/.test(String(o.v)) ? ' dir="ltr"' : '') + ' data-act="scOpt" data-i="' + i + '">' + o.h + '</button>';
    }).join('') + '</div>';
    else if (it.type === 'num') {
      var keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', it.neg ? '-' : it.dot ? '.' : '', '0', 'del'];
      body = '<div class="ans" dir="ltr" id="sc-typed">' + (s.fb ? esc(s.fb.timeout ? '⏱' : s.fb.given) : (s.typed || ' ')) + '</div>' + (s.fb ? '' : '<div class="pad" dir="ltr">' + keys.map(function (k) { return k ? '<button data-act="scKey" data-k="' + k + '">' + (k === 'del' ? '⌫' : k) + '</button>' : '<span></span>'; }).join('') + '<button class="ok" data-act="scKey" data-k="ok">✓</button></div>');
    }
    else if (it.type === 'text') body = s.fb ? '<div class="ans" dir="ltr">' + esc(s.fb.given) + '</div>' : '<input id="sc-text" class="spell" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + tx('اكتب الكلمة هنا', 'Type the word') + '"><div class="row" style="justify-content:center;margin-top:.7rem"><button class="btn gold" data-act="scText">✓ ' + tx('تحقّق', 'Check') + '</button></div>';
    else if (it.type === 'self') body = s.fb ? '' : (it.hide && !it.open ? '' : '<p class="muted" style="text-align:center">' + (it.hint || tx('اقرأ الكلمة بصوت عالٍ، ثم اضغط «ساعدني» لتتأكد.', 'Read the word out loud, then tap «Help me» to check.')) + '</p><div class="row" style="justify-content:center"><button class="btn" data-act="scSelf" data-v="yes">✓ ' + (it.yesL || tx('قرأتها', 'I read it')) + '</button><button class="btn ghost" data-act="scSelf" data-v="no">↻ ' + (it.noL || tx('ليس بعد', 'Not yet')) + '</button></div>');
    var fb = '';
    if (s.fb) {
      var good = s.fb.ok;
      fb = '<div class="fb ' + (good ? 'g' : 'r') + '">' + (good ? pick(['🌟 ' + tx('أحسنت!', 'Well done!'), '✅ ' + tx('صحيح!', 'Correct!'), '👏 ' + tx('رائع!', 'Brilliant!'), '💪 ' + tx('ما شاء الله!', 'Ma sha Allah!')]) :
        (s.fb.timeout ? '⏱ ' + tx('انتهى الوقت', 'Time’s up') + ' — ' : '💡 ' + tx('الجواب الصحيح', 'The answer is') + ': ') + '<b dir="ltr">' + (typeof it.ans === 'number' ? fmt(it.ans) : esc(it.ans)) + '</b>' + (it.type === 'text' ? ' — ' + diff(s.fb.given, it.ans) : '')) +
        (it.x && (!good || it.type === 'text') ? '<div class="muted" dir="ltr">' + esc(it.x) + '</div>' : '') + '</div>' +
        (it.timer || (good && it.type !== 'text') ? '' : '<div class="row" style="justify-content:center;margin-top:.6rem"><button class="btn" data-act="scNext">' + tx('التالي', 'Next') + ' ' + (h.lang() ? '→' : '←') + '</button></div>');
    }
    return '<div class="lesson">' + head + '<h2 style="justify-content:center">' + subj(L0.s)[0] + ' ' + L(L0.n) + '</h2>' + timer + prompt + (s.fb ? '' : '<div class="row" style="justify-content:center">' + hear + '</div>') + body + fb + '</div>';
  }
  function diff(given, ans) {           // يلوّن الحروف المختلفة في الإملاء
    given = String(given || ''); return '<span dir="ltr" class="df">' + ans.split('').map(function (c, i) { return '<i class="' + ((given[i] || '').toLowerCase() === c.toLowerCase() ? '' : 'x') + '">' + esc(c) + '</i>'; }).join('') + '</span>';
  }
  function introView(s, L0, kid) {
    return '<div class="lesson"><div class="row"><button class="btn sm ghost" data-act="scQuit">✕</button></div><div class="teach"><div class="owl">' + SC.TEACHER.icon + '</div><div class="bubble"><b>' + subj(L0.s)[0] + ' ' + L(L0.n) + '</b><p>' + L(L0.d) + '</p></div></div>' +
      '<div class="card dua"><div class="ay">' + SC.DUA_START[0] + '</div><small class="muted">' + SC.DUA_START[1] + '</small></div>' +
      '<div class="row" style="justify-content:center;margin-top:1rem"><button class="btn gold" data-act="scGo">🤲 ' + tx('بسم الله، نبدأ', 'Bismillah, let’s start') + '</button></div></div>';
  }
  function taskView(s, L0, kid) {
    var body = '';
    if (L0.e === 'link') {
      var r = rot(L0);
      body = '<div class="card"><h3>🔗 ' + L(r[1]) + '</h3><p>' + L(L0.d) + '</p><div class="row" style="margin-top:.6rem"><button class="btn gold" data-act="scOpen" data-href="' + esc(encodeURI(r[0])) + '">' + tx('افتح النشاط', 'Open the activity') + ' ↗</button></div></div>';
      if (L0.ask) body += '<div class="card" style="margin-top:.7rem"><h3>💬 ' + tx('أسئلة المعلّم بعد القصة', 'Teacher’s questions after the story') + '</h3><ul class="ql">' + shuffle(SC.STORYQ).slice(0, 3).map(function (q) { return '<li>' + L(q) + '</li>'; }).join('') + '</ul></div>';
    } else {
      var p = poolItem(L0);
      body = p ? '<div class="card"><h3>' + subj(p.s)[0] + ' ' + L(p.n) + '</h3><p>' + L(p.d) + '</p></div>' : '<div class="card"><p>' + L(L0.d) + '</p></div>';
      if (L0.viper) { var v = SC.VIPERS[(weekNo() + new Date().getDay()) % SC.VIPERS.length]; body += '<div class="card" style="margin-top:.7rem"><h3>❓ ' + tx('سؤال المعلّم (يسأله أبوك أو أمك)', 'Teacher’s question (a parent asks it)') + '</h3><p><span class="pill b">' + v[0] + '</span> ' + L(v[1]) + '</p></div>'; }
    }
    return '<div class="lesson"><div class="row"><button class="btn sm ghost" data-act="scQuit">✕</button></div><div class="teach"><div class="owl">' + SC.TEACHER.icon + '</div><div class="bubble"><b>' + subj(L0.s)[0] + ' ' + L(L0.n) + '</b><p>' + tx('عندما تنتهي اضغط «أنهيت» لتأخذ نجومك.', 'When you finish, tap «Finished» to collect your stars.') + '</p></div></div>' + body +
      '<div class="row" style="justify-content:center;margin-top:1rem"><button class="btn" data-act="scDone">✓ ' + tx('أنهيت', 'Finished') + '</button></div></div>';
  }
  function endView(s, L0, kid) {
    var n = s.res.length, wrong = s.res.filter(function (x) { return !x.ok; });
    return '<div class="lesson end"><div class="teach"><div class="owl">' + SC.TEACHER.icon + '</div><div class="bubble"><b>' + L(s.praise) + '</b></div></div>' +
      (n ? '<div class="score"><b>' + N(s.ok) + '/' + N(n) + '</b><span>' + N(s.pct) + '%</span>' + (s.newBest ? '<em>🏆 ' + tx('أفضل نتيجة لك!', 'Your best ever!') + '</em>' : '') + '</div>' : '') +
      '<div class="card" style="text-align:center"><b style="font-size:1.4rem">＋' + N(s.stars) + ' ⭐</b><div class="muted">' + (s.stars ? tx('من المعلّم حكيم', 'from Teacher Hakim') : tx('وصلت لحدّ نجوم المعلّم اليوم — تعلّمك أجمل من النجوم!', 'You reached today’s teacher-star limit — learning is worth more than stars!')) + '</div></div>' +
      (wrong.length ? '<h2>🔁 ' + tx('سنراجعها معًا لاحقًا', 'We’ll review these later') + '</h2><div class="card">' + wrong.slice(0, 8).map(function (x) { return '<div class="wr"' + (x.en ? ' dir="ltr"' : '') + '><span>' + (x.p === '🎧' ? '🎧' : x.p) + '</span> ' + (h.lang() ? '→' : '←') + ' <b dir="ltr">' + esc(typeof x.ans === 'number' ? fmt(x.ans) : x.ans) + '</b></div>'; }).join('') + '</div>' : '') +
      '<div class="card dua"><div class="ay">' + SC.DUA_END[0] + '</div><small class="muted">' + SC.DUA_END[1] + '</small></div>' +
      '<div class="row" style="justify-content:center;margin-top:1rem"><button class="btn gold" data-act="scQuit">' + tx('العودة إلى مدرستي', 'Back to my school') + '</button>' + (L0.e !== 'link' && L0.e !== 'offline' ? '<button class="btn ghost" data-act="scStart" data-id="' + s.id + '">↻ ' + tx('مرة أخرى', 'Again') + '</button>' : '') + '</div></div>';
  }

  V.school = function (kid) {
    var s = view.les;
    if (s && s.kid !== kid.id) s = view.les = null;
    if (!s) return home(kid);
    var L0 = lesson(s.id);
    if (s.stage === 'intro') return introView(s, L0, kid);
    if (s.stage === 'task') return taskView(s, L0, kid);
    if (s.stage === 'end') return endView(s, L0, kid);
    return itemView(s, cur(), L0);
  };

  /* ── تقرير المعلّم للوالدين ── */
  function weekKeys() { var out = [], d = new Date(); for (var i = 0; i < 7; i++) { out.push(C.dkey(d)); d.setDate(d.getDate() - 1); } return out; }
  function kidReport(kid) {
    var r = rec(kid), lv = lvl(kid), lg = r.log || {}, wk = weekKeys(), sess = 0, mins = 0, c = 0, n = 0, planned = 0, days = 0;
    wk.forEach(function (k, i) { var d = new Date(); d.setDate(d.getDate() - i); planned += SC.TIMETABLE[lv][d.getDay()].length; var e = lg[k] || {}; if (Object.keys(e).length) days++; Object.keys(e).forEach(function (id) { sess++; mins += e[id].m || 0; c += e[id].c || 0; n += e[id].n || 0; }); });
    var avg = n ? Math.round(c / n * 100) : null, w = [];
    var ttw = weak(r.tt).slice(0, 8).map(function (k) { return k.slice(3).replace('x', '×'); });
    var spw = spWeak(r.sp).slice(0, 10);
    var phw = weak(r.ph).slice(0, 8).map(function (k) { return k.slice(3); }), alw = weak(r.al).slice(0, 8).map(function (k) { return k.slice(3); });
    var arw = weak(r.ar).slice(0, 4).map(function (k) { return { pv: 'place value', round: 'rounding', add: 'adding', sub: 'subtracting', thou: '1,000 more/less', roman: 'Roman numerals', neg: 'negative numbers', mult: 'multiplying', div: 'dividing', frac: 'fractions of amounts', dec: 'decimals', time: 'time', meas: 'measures', perim: 'perimeter & area' }[k.slice(3)]; });
    var qw = weak(r.qz).slice(0, 5).map(function (k) { var p = k.split(':'), q = (SC.BANKS[p[0]] || [])[+p[1]]; return q ? L(q.q) + (h.lang() ? ' → ' : ' ← ') + L(q.o[0]) : ''; }).filter(Boolean);
    if (ttw.length) w.push(['✖️', tx('حقائق الضرب', 'Times-table facts'), '<span dir="ltr">' + ttw.join(' · ') + '</span>']);
    if (spw.length) w.push(['📝', tx('كلمات الإملاء', 'Spellings'), '<span dir="ltr">' + spw.join(', ') + '</span>']);
    if (arw.length) w.push(['🔢', tx('مهارات الرياضيات', 'Maths skills'), '<span dir="ltr">' + arw.join(', ') + '</span>']);
    if (phw.length) w.push(['🔤', tx('الصوتيات', 'Phonics'), '<span dir="ltr">' + phw.join(', ') + '</span>']);
    if (alw.length) w.push(['🌙', tx('الحروف العربية', 'Arabic letters'), '<span class="ay">' + alw.join(' ') + '</span>']);
    qw.forEach(function (q) { w.push(['❓', tx('سؤال', 'Question'), esc(q)]); });
    var note = !sess ? tx('لم يبدأ بعد هذا الأسبوع. اجلس معه أول مرة ليتعرّف على المعلّم.', 'Not started this week. Sit with them the first time to meet the teacher.') :
      avg >= 85 ? tx('أداء ممتاز وثابت. ارفع التحدي: اسأله أن يشرح لك ما تعلّمه، فالتعليم أعلى درجات الفهم.', 'Excellent and steady. Raise the challenge: ask them to teach you what they learned.') :
        avg >= 60 ? tx('تقدّم جيد. ركّزوا في البيت على النقاط أدناه خمس دقائق يوميًا.', 'Good progress. Spend five minutes a day at home on the points below.') :
          tx('يحتاج دعمًا وتشجيعًا. اجلس معه أثناء الدرس، وامدح جهده قبل نتيجته.', 'Needs support and encouragement. Sit with them during lessons and praise effort before results.');
    var idea = (SC.OFFLINE[lv === 'y4' ? 'y4' : lv] || [])[weekNo() % (SC.OFFLINE[lv === 'y4' ? 'y4' : lv] || [1]).length];
    var lvSel = '<select data-chg="kidLevel" data-id="' + kid.id + '" style="width:auto">' + Object.keys(SC.LEVELS).map(function (k) { return '<option value="' + k + '"' + (k === lv ? ' selected' : '') + '>' + SC.LEVELS[k].icon + ' ' + L(SC.LEVELS[k].n) + '</option>'; }).join('') + '</select>';
    return '<div class="card" style="margin-bottom:1rem"><div class="row"><h3 style="margin:0">' + esc(kid.avatar) + ' ' + esc(kid.name) + '</h3><span class="sp"></span>' + lvSel + '</div>' +
      '<div class="stats lite"><div class="stat"><b>' + N(sess) + '/' + N(planned) + '</b><span>' + tx('دروس هذا الأسبوع', 'Lessons this week') + '</span></div><div class="stat"><b>' + N(days) + '/' + N(7) + '</b><span>' + tx('أيام تعلّم', 'Learning days') + '</span></div><div class="stat"><b>' + (avg === null ? '—' : N(avg) + '%') + '</b><span>' + tx('متوسط الدقة', 'Accuracy') + '</span></div><div class="stat"><b>' + N(mins) + '</b><span>' + T('minutes') + '</span></div></div>' +
      '<p class="bubble" style="margin:.6rem 0">🦉 ' + note + '</p>' +
      (w.length ? '<h3>🎯 ' + tx('نقاط تحتاج تدريبًا', 'Needs practice') + '</h3><table>' + w.map(function (x) { return '<tr><td>' + x[0] + ' ' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('') + '</table>' : '') +
      (lv === 'y4' ? '<h3 style="margin-top:.8rem">✖️ ' + tx('خريطة جدول الضرب', 'Times-table map') + '</h3>' + ttGrid(kid) : '') +
      (idea ? '<h3 style="margin-top:.8rem">🏠 ' + tx('نشاط مقترح لنهاية الأسبوع', 'Suggested weekend activity') + '</h3><p><b>' + L(idea.n) + '</b> — ' + L(idea.d) + '</p>' : '') + '</div>';
  }
  C.teacherReport = function () {
    var f = S.state.family || {};
    return '<div class="card" style="margin-bottom:1rem"><p>🦉 ' + tx('المعلّم حكيم يعطي كل طفل دروسًا قصيرة يومية حسب مرحلته في المنهج الإنجليزي، مع الدين والعربية من الموقع، ويراجع معه ما أخطأ فيه. اختر مرحلة كل طفل من القائمة بجانب اسمه.', 'Teacher Hakim gives each child short daily lessons for their stage of the English curriculum, plus Islamic studies and Arabic from the site, and reviews what they got wrong. Choose each child’s stage from the menu next to their name.') + '</p>' +
      '<div class="row" style="margin-top:.6rem">' + ['y4', 'rec', 'nur'].map(function (k) { return '<a class="btn sm ghost" href="curriculum.html#' + k + '" target="_blank" rel="noopener">📘 ' + L(SC.LEVELS[k].n) + '</a>'; }).join('') + '</div>' +
      '<div class="form" style="margin-top:.6rem"><label>' + tx('حدّ نجوم المعلّم في اليوم لكل طفل', 'Daily teacher-star limit per child') + '<input type="number" min="0" max="50" data-chg="teachCap" value="' + (f.teachCap == null ? 10 : f.teachCap) + '"></label></div></div>' +
      C.kids().map(kidReport).join('');
  };
  document.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.chg;
    if (k === 'kidLevel') { S.set(['kids', e.target.dataset.id, 'school'], e.target.value); toast('✓'); }
    if (k === 'teachCap') { S.set(['family', 'teachCap'], Math.max(0, Math.min(50, +e.target.value || 0))); toast('✓'); }
  });
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('school') < 0 && view.les) { clearTimeout(view.scTimer); view.les = null; } });
})();
