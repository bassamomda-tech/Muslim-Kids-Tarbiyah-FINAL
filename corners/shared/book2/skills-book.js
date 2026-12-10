/* ═══ skills-book.js — the «أنشطةُ ذكاءٍ ومهارات» activity-book engine ═══
   Same look as book2.js («رحلة الصلاة»): cover, lettered front matter, coloured section openers,
   certificates, printer sizes. But the body is SKILL SECTIONS instead of stories:
     opener (picture + «حكاية التحدّي» + «وقفة») → 10–12 activity pages (★ / ★★ / ★★★,
     «يلعب معك», «حاولتُ بنفسي ☐») → «أنا أستطيع!»
   Every puzzle comes from puzzles.js with a fixed seed, so the answers pages always match.
   Pictures not made yet show a labelled placeholder (the file name to save it as).
   Config: window.SKB (see a book's data file). URL: ?size=print · ?cover=wrap · ?part=<section key> */
(function () {
  'use strict';
  var Q = new URLSearchParams(location.search), PRINT = Q.get('size') === 'print' || Q.get('size') === 'kdp', ONLY = Q.get('part');
  var CFG = window.SKB, P = window.PUZ, IC = window.DHAKA_ICONS, AY = window.DHAKA_AYAT || {};
  document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
  if (PRINT) document.documentElement.classList.add('kdp');
  var stl = document.createElement('style'); stl.textContent = '@page{size:' + (PRINT ? '8.625in 11.25in' : '210mm 297mm') + ';margin:0}'; document.head.appendChild(stl);
  var N = P.N, esc = P.esc, sh = P.sh, ri = P.ri, pk = P.pk, range = P.range, LET = P.LET;
  function T(o) { return o == null ? '' : typeof o === 'string' ? o : (o.ar || ''); }
  function NN(n) { return CFG.dual ? N(n) + '<sub class="wn">' + n + '</sub>' : N(n); }
  function safe(s) { return String(s || '').replace(/<(?!\/?(b|br|small)>)[^>]*>/g, ''); }
  var ART = CFG.art, SHR = new URL(CFG.shared, location.href).href, errors = window.SKB_ERRORS = [], fits = window.SKB_FIT = [];
  var GIRLS = ['مريم'], COLH = { 'يوسف': '#1F6FB2', 'مريم': '#C2185B', 'أنس': '#1F8A5B', 'محمد': '#E07B00' };
  var REM = ['«بسمِ الله» قبلَ أن أبدأ', 'إذا صعبَ اللغز: «لا حولَ ولا قوّةَ إلّا بالله» ثمّ أحاولُ مرّةً أخرى', 'إذا وجدتُ الحلّ: «الحمدُ لله»', 'أنا أمين: لا أنظرُ في الحلولِ قبل أن أحاول'];

  /* ── pictures: a labelled placeholder sits under the <img>; when the picture exists it covers it ── */
  function img(file, cls, dir) {
    var src = (dir || ART) + file;
    return '<div class="ph ' + (cls || '') + '"><div class="phl"><b>🖼️</b><span>صورةٌ تُضافُ لاحقًا</span><code>' + esc(src.replace(/^.*\/art\//, 'art/')) + '</code></div><img src="' + src + '" alt="" onerror="this.remove()"></div>';
  }
  /* an object cut from a 6×4 object sheet; sh = shadow; line = colouring outline */
  function ico(id, o) {
    o = o || {}; var it = IC.by[id]; if (!it) throw new Error('icon ' + id);
    var sheet = o.line ? 'icons-line' : it.sheet, i = it.i, x = (i % 6) * 20, y = Math.floor(i / 6) * (100 / 3);
    return '<span class="ico' + (o.sh ? ' sh' : '') + (o.line ? ' ln' : '') + '" style="--s:' + (o.size || '16mm') + ';--u:url(\'' + SHR + sheet + '.png\');--x:' + x + '%;--y:' + y.toFixed(3) + '%"><em>' + esc(o.sh ? '' : it.ar) + '</em></span>';
  }
  function icName(id) { return IC.by[id].ar; }
  function hashSeed(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 2000000000 + 1; }

  var pages = [], answers = [], secs = [];
  function pg(cls, html, o) { pages.push({ cls: cls, html: html, o: o || {} }); }
  function vars(c) { return '--pc:' + c + ';--pcd:' + P.dark(c, .35) + ';--pcl:' + P.light(c, .84); }

  /* ════════════ ACTIVITY RENDERERS ════════════
     each: (a, C) → { html, ans } ;  C = { R (seeded random), seed, sec } */
  var A = {};
  function opts(list, cls) { return '<div class="k-opts ' + (cls || '') + '">' + list.map(function (h, i) { return '<div class="k-opt"><div class="k-oc">' + h + '</div><b>' + LET[i] + '</b></div>'; }).join('') + '</div>'; }
  function rows(list, cls) { return '<div class="k-rows ' + (cls || '') + '">' + list.map(function (h, i) { return '<div class="k-row"><span class="k-n">' + N(i + 1) + '</span><div class="k-rc">' + h + '</div></div>'; }).join('') + '</div>'; }
  function ansList(list) { return list.map(function (x, i) { return N(i + 1) + ') ' + x; }).join(' · '); }
  function wline(n) { var o = ''; for (var i = 0; i < (n || 1); i++) o += '<div class="k-wl"></div>'; return o; }
  function shapeList(R, n, uniq) { var ks = sh(R, ['c', 's', 't', 'st', 'h', 'd', 'x', 'r']), cs = sh(R, ['r', 'b', 'y', 'g', 'o', 'p']); var o = []; for (var i = 0; i < n; i++) o.push([ks[i % ks.length], cs[(i + (uniq ? Math.floor(i / ks.length) : 0)) % cs.length]]); return o; }
  function sid(s) { return s[0] + s[1]; }
  function shp(s, size, o) { o = o || {}; o.size = size; return P.shape(s[0], s[1], o); }

  /* ── content pages ── */
  A.tf = function (a) {
    var y = a.faces ? '🙂' : 'صحّ', n = a.faces ? '🙁' : 'خطأ';
    return { html: '<div class="k-tf' + (a.faces ? ' faces' : '') + '">' + a.items.map(function (it, k) { return '<div class="item"><span class="n">' + N(k + 1) + '</span><span class="q">' + (it[2] ? ico(it[2], { size: '13mm' }) : '') + esc(it[0]) + '</span><span class="ch"><span>' + y + '</span><span>' + n + '</span></span></div>'; }).join('') + '</div>',
      ans: ansList(a.items.map(function (it) { return it[1] ? y : n; })) };
  };
  A.pick = function (a, C) {
    if (a.shuffle !== false && C) a = Object.assign({}, a, { qs: a.qs.map(function (q) { var ord = sh(C.R, range(0, q.o.length - 1)); return Object.assign({}, q, { o: ord.map(function (i) { return q.o[i]; }), a: ord.indexOf(q.a) }); }) });
    return { html: '<div class="k-pick c' + (a.cols || 1) + '">' + a.qs.map(function (q, k) { return '<div class="pq"><div class="qq"><span class="n">' + N(k + 1) + '</span>' + safe(q.q) + '</div><div class="po">' + q.o.map(function (x, j) { return '<span><b>' + LET[j] + '</b>' + esc(x) + '</span>'; }).join('') + '</div>' + (a.why ? '<div class="k-why">لماذا؟ <i></i></div>' : '') + '</div>'; }).join('') + '</div>',
      ans: ansList(a.qs.map(function (q) { return LET[q.a] + ' (' + esc(q.o[q.a]) + ')'; })) };
  };
  A.match = function (a, C) {
    var ord = a.keep ? range(0, a.R.length - 1) : sh(C.R, range(0, a.R.length - 1));
    if (!a.keep && ord.every(function (v, i) { return v === i; })) ord.push(ord.shift());
    var cell = function (x) { return typeof x === 'object' && x.ic ? ico(x.ic, { size: '15mm', sh: x.sh }) : x && x.h ? x.h : esc(x); };
    return { html: '<div class="k-match' + (a.big ? ' big' : '') + '"><div>' + a.L.map(function (t, k) { return '<div class="ml"><span class="n">' + N(k + 1) + '</span><span class="t">' + cell(t) + '</span><i></i></div>'; }).join('') + '</div><div>' + ord.map(function (ri2, p) { return '<div class="mr"><i></i><span class="t">' + cell(a.R[ri2]) + '</span><b>' + LET[p] + '</b></div>'; }).join('') + '</div></div>',
      ans: a.L.map(function (t, k) { return N(k + 1) + ' ← ' + LET[ord.indexOf(k)]; }).join(' · ') };
  };
  A.sort = function (a, C) {
    var items = a.shuffle === false ? a.items : sh(C.R, a.items);
    var chip = function (it, k) { var x = it[0]; return '<span><b>' + N(k + 1) + '</b>' + (x && x.ic ? ico(x.ic, { size: '13mm' }) : x && x.h ? x.h : esc(x)) + '</span>'; };
    return { html: '<div class="k-chips">' + items.map(chip).join('') + '</div><div class="k-bins" style="grid-template-columns:repeat(' + a.bins.length + ',1fr)">' + a.bins.map(function (c) { return '<div><b>' + esc(c) + '</b><i></i></div>'; }).join('') + '</div>',
      ans: a.bins.map(function (c, ci) { return '<b>' + esc(c) + ':</b> ' + items.map(function (it, k) { return it[1] === ci ? N(k + 1) : null; }).filter(Boolean).join('، '); }).join(' — ') };
  };
  A.order = function (a, C) {
    var ord = sh(C.R, range(0, a.items.length - 1)); if (ord.every(function (v, i) { return v === i; })) ord.reverse();
    return { html: '<div class="k-order">' + ord.map(function (i) { var x = a.items[i]; return '<div class="step"><span class="box"></span><span>' + (x && x.ic ? ico(x.ic, { size: '14mm' }) + esc(x.t || '') : esc(x)) + '</span></div>'; }).join('') + '</div>',
      ans: ord.map(function (i, p) { return LET[p] + ' = ' + N(i + 1); }).join(' · ') };
  };
  A.write = function (a) {
    return { html: '<div class="k-write">' + a.qs.map(function (q) { return '<div class="wq"><b>' + safe(q) + '</b>' + wline(a.lines || 2) + '</div>'; }).join('') + '</div>', ans: a.ans || 'إجاباتٌ متنوّعة — يقبلها الوالدان.' };
  };
  A.draw = function (a) {
    return { html: '<div class="k-draw c' + (a.frames || 1) + '">' + (a.labels || ['']).map(function (l) { return '<div class="fr"><span>' + esc(l) + '</span></div>'; }).join('') + '</div>' + (a.lines ? '<div class="k-write">' + wline(a.lines) + '</div>' : ''), ans: a.ans || 'إجاباتٌ متنوّعة.' };
  };
  A.tracker = function (a) {
    var cols = a.cols || ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    return { html: '<div class="k-trk"><table><tr><th></th>' + cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' + a.rows.map(function (r) { return '<tr><td class="d">' + (r.ic ? ico(r.ic, { size: '10mm' }) : '') + esc(r.t || r) + '</td>' + cols.map(function () { return '<td><span class="circle"></span></td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' + (a.note ? '<div class="k-note">' + safe(a.note) + '</div>' : ''), ans: null };
  };
  /* table with blanks: cell {a: answer} is an empty box; {w:1} an open box */
  A.table = function (a) {
    var al = [];
    var html = (a.pre || '') + '<table class="k-tab">' + (a.head ? '<tr>' + a.head.map(function (h) { return '<th>' + safe(h) + '</th>'; }).join('') + '</tr>' : '') + a.rows.map(function (r) {
      return '<tr>' + r.map(function (c) { if (c && typeof c === 'object' && 'a' in c) { al.push(c.a); return '<td class="bl"><small>' + N(al.length) + '</small></td>'; } if (c && typeof c === 'object' && c.w) return '<td class="bl w"></td>'; return '<td>' + safe(typeof c === 'number' ? N(c) : c) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table>' + (a.post || '');
    return { html: html, ans: al.length ? ansList(al.map(function (v) { return typeof v === 'number' ? N(v) : esc(v); })) : (a.ans || 'إجاباتٌ متنوّعة.') };
  };
  A.fill = function (a, C) {
    var bank = sh(C.R, a.items.map(function (x) { return x[1]; }));
    return { html: (a.bank === false ? '' : '<div class="k-bank">' + bank.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>') + '<div class="k-fill">' + a.items.map(function (x, k) { return '<div class="fl"><span class="n">' + N(k + 1) + '</span>' + esc(x[0]) + ' <i></i> ' + esc(x[2] || '') + '</div>'; }).join('') + '</div>',
      ans: ansList(a.items.map(function (x) { return esc(x[1]); })) };
  };
  A.html = function (a) { return { html: a.body, ans: a.ans || null }; };
  A.bingo = function (a, C) {
    var cells = a.keep ? a.cells : sh(C.R, a.cells);
    return { html: '<div class="k-bingo">' + cells.map(function (c) { return '<div><span>' + esc(c) + '</span></div>'; }).join('') + '</div><div class="k-note">' + esc(a.note || 'كلّما عملتَ عملًا لوّنْ مربّعَه. إذا أكملتَ صفًّا قل: «الحمدُ لله»!') + '</div>', ans: null };
  };
  A.board = function (a) {
    var o = '';
    if (a.kind === 'xo') { o = '<div class="k-xo">'; for (var g = 0; g < 4; g++) o += '<div class="b">' + '<i></i>'.repeat(9) + '</div>'; o += '</div>'; }
    else { o = '<div class="k-c4"><table>'; for (var r = 0; r < 6; r++) { o += '<tr>'; for (var c = 0; c < 7; c++) o += '<td><span></span></td>'; o += '</tr>'; } o += '</table></div>'; }
    return { html: o + '<div class="k-note">' + esc(a.note) + '</div>', ans: null };
  };
  A.cards = function (a, C) {
    var all = []; a.pairs.forEach(function (p) { all.push(p[0]); all.push(p[1]); });
    var cell = function (x) { return x.ic ? ico(x.ic, { size: '22mm' }) : '<span class="w">' + esc(x) + '</span>'; };
    return { html: '<div class="k-cards">' + all.map(function (x) { return '<div>' + cell(x) + '</div>'; }).join('') + '</div><div class="k-note">✂️ قُصَّ البطاقاتِ على الخطوط، واقلبها على الطاولة، والعبْ مع أخيك: اقلبْ بطاقتين، فإن تطابقتا فهما لك.</div>', ans: null };
  };
  A.lines = function (a) {
    function path(k, y) {
      var d = 'M30 ' + y, x;
      if (k === 'straight') d += ' H570';
      if (k === 'zigzag') { for (x = 30; x < 570; x += 45) d += ' L' + (x + 22) + ' ' + (y - 26) + ' L' + (x + 45) + ' ' + y; }
      if (k === 'wave') { for (x = 30; x < 570; x += 60) d += ' Q' + (x + 15) + ' ' + (y - 34) + ' ' + (x + 30) + ' ' + y + ' T' + (x + 60) + ' ' + y; }
      if (k === 'loops') { for (x = 30; x < 540; x += 50) d += ' C' + (x + 40) + ' ' + (y - 50) + ' ' + (x + 10) + ' ' + (y - 50) + ' ' + (x + 50) + ' ' + y; }
      if (k === 'arcs') { for (x = 30; x < 570; x += 60) d += ' A30 30 0 0 1 ' + (x + 60) + ' ' + y; }
      if (k === 'steps') { for (x = 30; x < 560; x += 60) d += ' V' + (y - 30) + ' H' + (x + 30) + ' V' + y + ' H' + (x + 60); }
      if (k === 'spiral') { d = ''; var cx = 300, cy = y - 10, t; for (t = 0; t <= 6 * Math.PI; t += .2) { var r = 4 + t * 3.3; d += (t ? ' L' : 'M') + (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * Math.sin(t)).toFixed(1); } }
      return d;
    }
    var H = a.kinds.length * 120;
    var o = '<svg class="k-pre" viewBox="0 0 600 ' + H + '">' + a.kinds.map(function (k, i) {
      var y = 80 + i * 120;
      return '<path d="' + path(k, y) + '" fill="none" stroke="#B9A88C" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round"/>' + (k === 'spiral' ? '' : '<circle cx="570" cy="' + y + '" r="9" fill="#2FA36B"/><circle cx="30" cy="' + y + '" r="9" fill="#E5574A"/>');
    }).join('') + '</svg>';
    return { html: o, ans: null };
  };
  A.color = function (a) { return { html: img(a.file, 'tall') + (a.cap ? '<div class="k-note">' + esc(a.cap) + '</div>' : ''), ans: null }; };
  function marksHTML(file, marks, w) {
    return '<div class="k-mk" style="width:' + (w || '70mm') + '">' + img(file, 'mk') + '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' + (marks || []).map(function (m) { return '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="' + (m[2] || 7) + '" ry="' + (m[2] || 7) + '" fill="none" stroke="#E5574A" stroke-width="1.4"/>'; }).join('') + '</svg></div>';
  }
  A.spot = function (a) {
    return { html: '<div class="k-spot">' + img(a.a, 'sp') + img(a.b, 'sp') + '</div><div class="k-stars">' + Array(a.n + 1).join('☆ ').trim() + '</div>',
      ans: '<div class="ansbox">' + marksHTML(a.b, a.marks, '62mm') + (a.list ? '<p>' + ansList(a.list) + '</p>' : '') + '</div>' };
  };
  A.hidden = function (a) {
    return { html: '<div class="k-find">' + a.items.map(function (id) { return '<span>' + ico(id, { size: '12mm' }) + '<i></i></span>'; }).join('') + '</div>' + img(a.file, 'hid'),
      ans: '<div class="ansbox">' + marksHTML(a.file, a.marks, '62mm') + '</div>' };
  };
  A.wrong = function (a) {
    return { html: img(a.file, 'wr') + '<div class="k-write">' + range(1, a.n).map(function (i) { return '<div class="wq"><b>' + N(i) + ') الخطأ: </b>' + wline(1) + '</div>'; }).join('') + '</div>',
      ans: '<div class="ansbox">' + marksHTML(a.file, a.marks, '55mm') + '<p>' + ansList(a.fixes.map(esc)) + '</p></div>' };
  };
  A.seqimg = function (a, C) {
    var ord = sh(C.R, [0, 1, 2, 3]); if (ord.join() === '0,1,2,3') ord.reverse();
    // picture panels in reading order (RTL): 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left
    var pos = ['100% 0', '0 0', '100% 100%', '0 100%'];
    return { html: '<div class="k-seq">' + ord.map(function (k, p) { return '<div class="cell"><div class="pic" style="background-image:url(\'' + ART + a.file + '\');background-position:' + pos[k] + '"><span>جزءٌ من الصورة<br><code>' + esc(a.file) + '</code></span></div><div class="box"><b>' + LET[p] + '</b><i></i></div></div>'; }).join('') + '</div><div class="k-note">✂️ يمكنك أن تقصَّ البطاقاتِ وتلصقها بالترتيب في دفترك.</div>',
      ans: ord.map(function (k, p) { return LET[p] + ' = ' + N(k + 1); }).join(' · ') };
  };
  A.look = function (a) {
    return { pages: [
      { html: img(a.file, 'look') + '<div class="k-note">👀 انظرْ إلى الصورة دقيقةً كاملة. تذكّرْ كلَّ ما فيها. ثمّ اقلبِ الصفحةَ ولا تنظرْ إليها مرّةً أخرى!</div>', title: a.title },
      { html: A.pick({ qs: a.qs, shuffle: false }).html, title: 'هل تتذكّر؟', hint: 'لا تقلبِ الصفحة! أجبْ من ذاكرتك، ثمّ ارجعْ إلى الصورة وتأكّد.' }
    ], ans: A.pick({ qs: a.qs, shuffle: false }).ans };
  };

  /* ── attention ── */
  A.same = function (a, C) {
    var R = C.R, rws = [], ans = [];
    for (var r = 0; r < (a.rows || 5); r++) {
      var n = a.n || 4, base = [pk(R, ['c', 's', 't', 'st', 'h', 'd', 'x']), pk(R, ['r', 'b', 'y', 'g', 'o', 'p'])], items = [base], used = {}; used[sid(base)] = 1;
      while (items.length < n) { var v = R() < .5 ? [base[0], pk(R, ['r', 'b', 'y', 'g', 'o', 'p'])] : [pk(R, ['c', 's', 't', 'st', 'h', 'd', 'x']), base[1]]; if (used[sid(v)]) continue; used[sid(v)] = 1; items.push(v); }
      var pos = ri(R, 1, n); items.splice(pos, 0, base); items = items.slice(0, n + 1);
      var tg = items.slice(); var first = tg.findIndex(function (s) { return sid(s) === sid(base); }), second = tg.findIndex(function (s, i) { return i > first && sid(s) === sid(base); });
      rws.push(opts(items.map(function (s) { return shp(s, a.size || '19mm'); })));
      ans.push(LET[first] + ' و' + LET[second]);
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.odd = function (a, C) {
    var R = C.R, rws = [], ans = [], n = a.n || 4;
    for (var r = 0; r < (a.rows || 5); r++) {
      var items, odd = ri(R, 0, n - 1), why = '';
      if (a.mode === 'cat') {
        var cats = sh(R, a.cats || ['food', 'animal', 'school', 'toy', 'nature', 'kitchen', 'clothes', 'bath']).filter(function (c) { return IC.all(c).length >= n; });
        var A1 = sh(R, IC.all(cats[0])).slice(0, n - 1), B1 = pk(R, IC.all(cats[1]));
        items = A1.map(function (x) { return x.id; }); items.splice(odd, 0, B1.id);
        rws.push(opts(items.map(function (id) { return ico(id, { size: '17mm' }); })) + (a.why ? '<div class="k-why">لماذا؟ <i></i></div>' : ''));
        ans.push(LET[odd] + ' (' + B1.ar + ')');
        continue;
      }
      var base = [pk(R, ['c', 's', 't', 'st', 'h', 'd', 'x']), pk(R, ['r', 'b', 'y', 'g', 'o', 'p'])], kind = pk(R, a.kinds || ['col', 'shape', 'rot']);
      if (kind === 'rot' && ['c', 's', 'x', 'd'].indexOf(base[0]) > -1) kind = 'col';
      var o = base.slice(); if (kind === 'rot') o = base.concat([180]); else while (sid(o) === sid(base)) o = kind === 'col' ? [base[0], pk(R, ['r', 'b', 'y', 'g', 'o', 'p'])] : kind === 'shape' ? [pk(R, ['c', 's', 't', 'st', 'h', 'd', 'x']), base[1]] : base.concat([180]);
      items = []; for (var i = 0; i < n; i++) items.push(i === odd ? o : base);
      rws.push(opts(items.map(function (s) { return shp(s, a.size || '19mm', { rot: s[2] }); })) + (a.why ? '<div class="k-why">لماذا؟ <i></i></div>' : ''));
      ans.push(LET[odd] + (a.why ? ' (' + (kind === 'col' ? 'لونُه مختلف' : kind === 'shape' ? 'شكلُه مختلف' : 'مقلوب') + ')' : ''));
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.shadow = function (a, C) {
    var ids = a.ics, ord = sh(C.R, range(0, ids.length - 1));
    return A.match({ L: ids.map(function (id) { return { ic: id }; }), R: ids.map(function (id) { return { ic: id, sh: true }; }), big: true }, C);
  };
  A.findshape = function (a, C) {
    var R = C.R, n = a.n || 35, cnt = 0, o = '<div class="k-scat">';
    var kinds = a.kinds || ['c', 's', 't', 'st', 'h', 'd'];
    for (var i = 0; i < n; i++) { var k = pk(R, kinds), c = pk(R, ['r', 'b', 'y', 'g', 'o', 'p']); if (k === a.target) cnt++; o += '<span style="transform:rotate(' + ri(R, -25, 25) + 'deg)">' + P.shape(k, a.outline ? '#fff' : c, { size: a.size || '17mm', outline: a.outline }) + '</span>'; }
    if (!cnt) return A.findshape(a, { R: P.rng(C.seed + 1), seed: C.seed + 1 });
    return { html: o + '</div><div class="k-count">' + P.shape(a.target, 'r', { size: '13mm' }) + ' كم وجدت؟ ' + P.box('22mm') + '</div>', ans: 'عددُ ' + P.SHP[a.target] + ': ' + NN(cnt) };
  };
  A.findletter = function (a, C) {
    var R = C.R, n = a.n || 48, cnt = 0, cells = [];
    for (var i = 0; i < n; i++) { var t = R() < (a.p || .28); var ch = t ? a.target : pk(R, a.dis); if (t) cnt++; cells.push(ch); }
    return { html: '<div class="k-lgrid" style="grid-template-columns:repeat(' + (a.cols || 8) + ',1fr)">' + cells.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><div class="k-count">لوّنْ كلَّ حرف <b class="big">' + a.target + '</b> · كم وجدت؟ ' + P.box('22mm') + '</div>',
      ans: 'الحرف ' + a.target + ': ' + NN(cnt) };
  };
  A.bigsmall = function (a, C) {
    var R = C.R, rws = [], ans = [];
    a.ics.forEach(function (id, r) {
      var sizes = sh(R, [12, 18, 25, 31].slice(0, a.n || 3)), want = a.ask === 'small' ? Math.min.apply(null, sizes) : Math.max.apply(null, sizes);
      rws.push(opts(sizes.map(function (s) { return '<div class="k-sz">' + ico(id, { size: s + 'mm' }) + '</div>'; })));
      ans.push(LET[sizes.indexOf(want)]);
    });
    return { html: rows(rws, 'tall'), ans: ansList(ans) };
  };
  A.sizeorder = function (a, C) {
    var R = C.R, rws = [], ans = [];
    (a.items || []).forEach(function (it) {
      var sizes = sh(R, [10, 16, 22, 29]);
      rws.push('<div class="k-opts">' + sizes.map(function (s) { return '<div class="k-opt"><div class="k-oc k-sz">' + (it.ic ? ico(it.ic, { size: s + 'mm' }) : P.shape(it.s, it.c, { size: s + 'mm' })) + '</div>' + P.box('11mm') + '</div>'; }).join('') + '</div>');
      ans.push(sizes.map(function (s) { return N([10, 16, 22, 29].indexOf(s) + 1); }).join(' '));
    });
    return { html: rows(rws, 'tall'), ans: ansList(ans) };
  };
  A.paths = function (a, C) {
    var n = a.pairs.length, ord = sh(C.R, range(0, n - 1)), H = n * 100, o = '<div class="k-paths"><div class="cl">' + a.pairs.map(function (p) { return '<div>' + ico(p[0], { size: '17mm' }) + '</div>'; }).join('') + '</div><svg viewBox="0 0 300 ' + H + '" preserveAspectRatio="none">';
    a.pairs.forEach(function (p, i) { var y1 = 50 + i * 100, y2 = 50 + ord.indexOf(i) * 100; o += '<path d="M300 ' + y1 + ' C200 ' + (y1 + (i % 2 ? 60 : -60)) + ' 100 ' + (y2 + (i % 2 ? -60 : 60)) + ' 0 ' + y2 + '" fill="none" stroke="' + ['#E5574A', '#2E86C1', '#2FA36B', '#F08A24', '#8E5BB5'][i % 5] + '" stroke-width="5" stroke-dasharray="3 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/>'; });
    o += '</svg><div class="cl">' + ord.map(function (i) { return '<div>' + ico(a.pairs[i][1], { size: '17mm' }) + '</div>'; }).join('') + '</div></div>';
    return { html: o, ans: null };
  };
  A.maze = function (a, C) {
    var m = P.mazeData(C.seed, a.cols, a.rows), thick = a.cols <= 7;
    return { html: '<div class="k-maze' + (a.wide ? ' wide' : '') + '">' + P.mazeSVG(m, a.from, a.to, false, thick) + '</div>' + (a.note ? '<div class="k-note">' + esc(a.note) + '</div>' : ''), ans: '<div class="ansbox"><div style="width:' + (a.cols > 12 ? 44 : 36) + 'mm">' + P.mazeSVG(m, a.from, a.to, true, thick) + '</div></div>' };
  };
  A.cmaze = function (a, C) {
    var m = P.cmazeData(C.seed, a.rings || 6);
    return { html: '<div class="k-maze c">' + P.cmazeSVG(m) + '</div>', ans: '<div class="ansbox"><div style="width:42mm">' + P.cmazeSVG(m, true) + '</div></div>' };
  };
  A.numpath = function (a, C) {
    var q = P.numPath(C.seed, a.cols || 6, a.rows || 6, a.n || 20, a.step || 1), mul = a.mul || 1;
    function tab(show) { return '<table class="k-np' + (show ? ' sm' : '') + '">' + q.g.map(function (row, y) { return '<tr>' + row.map(function (v, x) { var on = v > 0; return '<td class="' + (show && on ? 'on' : '') + (x === 0 && y === 0 ? ' st' : '') + '">' + NN(Math.abs(v) * mul) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
    return { html: '<div class="k-npw">' + tab(false) + '</div>', ans: '<div class="ansbox">' + tab(true) + '</div>' };
  };
  A.dots = function (a) {
    var pts = P.DOTS[a.fig];
    return { html: '<div class="k-dots">' + P.dotsSVG(pts, false, a.size || '150mm', a.latin) + '</div>', ans: '<div class="ansbox"><div style="width:28mm">' + P.dotsSVG(pts, true, '28mm') + '</div></div>' };
  };
  A.cutshapes = function (a, C) {
    var list = a.shapes || [['c', 'r'], ['s', 'b'], ['t', 'y'], ['st', 'g'], ['h', 'p'], ['d', 'o']], ord = sh(C.R, range(0, list.length - 1));
    return { html: '<div class="k-cuttop">' + list.map(function (s) { return '<div>' + P.shape(s[0], '#fff', { size: '30mm', outline: true, dash: true }) + '<small>' + P.SHP[s[0]] + '</small></div>'; }).join('') + '</div><div class="k-cut">✂️ - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -</div><div class="k-cutbot">' + ord.map(function (i) { return '<div>' + P.shape(list[i][0], list[i][1], { size: '30mm' }) + '</div>'; }).join('') + '</div>', ans: null };
  };

  /* ── counting (ages 3–7) ── */
  A.count = function (a, C) {
    var R = C.R, rws = [], ans = [], ids = sh(R, a.ics);
    for (var r = 0; r < (a.rows || 5); r++) {
      var n = ri(R, a.min || 1, a.max || 10), id = ids[r % ids.length], grp = '';
      for (var i = 0; i < n; i++) grp += ico(id, { size: a.size || '12mm' });
      var right;
      if (a.mode === 'write') right = P.box('20mm');
      else { var ch = [n], tries = 0; while (ch.length < 3 && tries++ < 50) { var v = ri(R, Math.max(1, n - 3), Math.min(a.max || 10, n + 3)); if (ch.indexOf(v) < 0) ch.push(v); } ch = sh(R, ch); right = '<span class="k-nums">' + ch.map(function (v) { return '<span>' + NN(v) + '</span>'; }).join('') + '</span>'; }
      rws.push('<div class="k-cnt"><div class="g">' + grp + '</div>' + right + '</div>');
      ans.push(NN(n));
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.countmatch = function (a, C) {
    var R = C.R, nums = sh(R, range(1, a.max || 10)).slice(0, a.n || 5), ids = sh(R, a.ics);
    var L = nums.map(function (n, i) { var g = ''; for (var k = 0; k < n; k++) g += ico(ids[i % ids.length], { size: '9mm' }); return { h: '<span class="k-grp">' + g + '</span>' }; });
    var Rr = nums.map(function (n) { return { h: '<b class="k-big">' + NN(n) + '</b>' }; });
    return A.match({ L: L, R: Rr }, C);
  };
  A.moreless = function (a, C) {
    var R = C.R, rws = [], ans = [], ids = sh(R, a.ics);
    for (var r = 0; r < (a.rows || 4); r++) {
      var x = ri(R, 1, a.max || 8), y = x; while (y === x) y = ri(R, 1, a.max || 8);
      var g = function (n, id) { var s = ''; for (var k = 0; k < n; k++) s += ico(id, { size: '11mm' }); return '<div class="k-grp">' + s + '</div>'; };
      var id = ids[r % ids.length];
      rws.push(opts([g(x, id), g(y, id)], 'two'));
      ans.push(LET[(a.ask === 'less' ? x < y : x > y) ? 0 : 1]);
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.hand = function (a) {
    function hand(flip, start) {
      var f = [[18, 58, 20], [36, 30, 20], [54, 22, 20], [72, 30, 20], [92, 70, 18]];
      var o = '<svg viewBox="0 0 120 150" style="width:70mm' + (flip ? ';transform:scaleX(-1)' : '') + '"><rect x="14" y="78" width="82" height="66" rx="24" fill="#FFE6CC" stroke="#2B2118" stroke-width="2.4"/>';
      f.forEach(function (q, i) { var x = q[0], y = q[1]; o += i === 4 ? '<rect x="' + (x - 2) + '" y="' + y + '" width="20" height="48" rx="10" transform="rotate(35 ' + x + ' ' + (y + 40) + ')" fill="#FFE6CC" stroke="#2B2118" stroke-width="2.4"/>' : '<rect x="' + (x - 9) + '" y="' + y + '" width="18" height="' + (100 - y) + '" rx="9" fill="#FFE6CC" stroke="#2B2118" stroke-width="2.4"/>'; });
      f.forEach(function (q, i) { var cx = i === 4 ? q[0] + 14 : q[0], cy = i === 4 ? q[1] + 8 : q[1] + 9; o += '<circle cx="' + cx + '" cy="' + cy + '" r="7.5" fill="#fff" stroke="#E5574A" stroke-width="2"/><text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" font-size="9" font-weight="900" font-family="Tajawal"' + (flip ? ' transform="scale(-1 1) translate(' + (-2 * cx) + ' 0)"' : '') + '>' + N(start + i) + '</text>'; });
      return o + '</svg>';
    }
    return { html: '<div class="k-hands">' + hand(false, 1) + hand(true, 6) + '</div><div class="k-say">' + esc(a.say || 'سُبحانَ الله') + '</div><div class="k-beads">' + range(1, a.n || 33).map(function () { return '<i></i>'; }).join('') + '</div>' + (a.note ? '<div class="k-note">' + safe(a.note) + '</div>' : ''), ans: null };
  };

  /* ── patterns ── */
  A.pattern = function (a, C) {
    var R = C.R, rws = [], ans = [];
    a.rows.forEach(function (spec) {
      var kind = spec.k, src = spec.src || 'shape', seq = [], len = spec.len || 8, unit;
      var units = { AB: [0, 1], ABC: [0, 1, 2], AAB: [0, 0, 1], ABB: [0, 1, 1], AABB: [0, 0, 1, 1], ABCD: [0, 1, 2, 3] };
      var pool;
      if (src === 'shape') pool = shapeList(R, 4);
      else if (src === 'color') { var k0 = pk(R, ['c', 's', 'h', 'st']); pool = sh(R, ['r', 'b', 'y', 'g']).map(function (c) { return [k0, c]; }); }
      else if (src === 'icon') pool = sh(R, spec.ics || ['apple', 'date', 'banana', 'grapes']);
      else if (src === 'letter') pool = sh(R, ['ب', 'ت', 'م', 'س', 'ن', 'ر']);
      if (kind === 'grow' || kind === 'step') {
        var st = spec.start || ri(R, 1, 5), d = spec.d || ri(R, 2, 5); for (var i = 0; i < len; i++) seq.push(st + i * d);
      } else { unit = units[kind]; for (i = 0; i < len; i++) seq.push(pool[unit[i % unit.length]]); }
      var holes = spec.holes || [len - 2, len - 1];
      if (spec.mid) holes = [ri(R, 2, len - 3), len - 1];
      var cell = function (x) { return typeof x === 'number' ? '<b class="k-big">' + NN(x) + '</b>' : src === 'icon' ? ico(x, { size: '14mm' }) : src === 'letter' ? '<b class="k-big">' + x + '</b>' : shp(x, '14mm'); };
      rws.push('<div class="k-pat">' + seq.map(function (x, i) { return holes.indexOf(i) > -1 ? '<span class="hole"></span>' : '<span>' + cell(x) + '</span>'; }).join('') + '</div>');
      ans.push(holes.map(function (h) { var x = seq[h]; return typeof x === 'number' ? NN(x) : src === 'icon' ? icName(x) : src === 'letter' ? x : P.SHP[x[0]] + ' ' + P.COL[x[1]][1]; }).join('، '));
    });
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.series = function (a, C) {
    var R = C.R, rws = [], ans = [];
    var gens = [
      function () { var s = ri(R, 1, 20), d = ri(R, 2, 9), o = []; for (var i = 0; i < 6; i++) o.push(s + d * i); return [o, 'نضيف ' + N(d)]; },
      function () { var s = ri(R, 60, 99), d = ri(R, 3, 9), o = []; for (var i = 0; i < 6; i++) o.push(s - d * i); return [o, 'نطرح ' + N(d)]; },
      function () { var s = ri(R, 1, 3), o = []; for (var i = 0; i < 6; i++) o.push(s * Math.pow(2, i)); return [o, 'نضرب في ٢']; },
      function () { var o = [], s = ri(R, 1, 3); for (var i = 0; i < 6; i++) o.push((i + s) * (i + s)); return [o, 'أعدادٌ مربّعة']; },
      function () { var a1 = ri(R, 1, 4), b1 = ri(R, 5, 9), s = ri(R, 1, 10), o = [s]; for (var i = 1; i < 6; i++) o.push(o[i - 1] + (i % 2 ? a1 : b1)); return [o, 'نضيف ' + N(a1) + ' ثمّ ' + N(b1)]; },
      function () { var o = [ri(R, 1, 3), ri(R, 1, 4)]; for (var i = 2; i < 6; i++) o.push(o[i - 1] + o[i - 2]); return [o, 'كلُّ عددٍ = مجموعُ العددين قبله']; }
    ];
    for (var r = 0; r < (a.rows || 6); r++) {
      var g = gens[(a.kinds || [0, 1, 2, 3, 4, 5])[r % (a.kinds || [0, 1, 2, 3, 4, 5]).length]](), seq = g[0], holes = [ri(R, 2, 4), 5];
      rws.push('<div class="k-pat nm">' + seq.map(function (v, i) { return holes.indexOf(i) > -1 ? '<span class="hole"></span>' : '<span><b class="k-big">' + N(v) + '</b></span>'; }).join('') + '</div>');
      ans.push(holes.map(function (h) { return N(seq[h]); }).join('، ') + ' (' + g[1] + ')');
    }
    return { html: rows(rws), ans: ansList(ans) };
  };

  /* ── colouring by rule ── */
  A.colorshape = function (a, C) {
    var R = C.R, key = a.key || [['c', 'r'], ['t', 'y'], ['s', 'b'], ['st', 'g']], o = '<div class="k-legend">' + key.map(function (k) { return '<span>' + P.shape(k[0], '#fff', { size: '11mm', outline: true }) + ' ← ' + P.COL[k[1]][1] + ' <i style="background:' + P.COL[k[1]][0] + '"></i></span>'; }).join('') + '</div><div class="k-scat big">', cnt = {};
    for (var i = 0; i < (a.n || 28); i++) { var k = pk(R, key); cnt[k[0]] = (cnt[k[0]] || 0) + 1; o += '<span style="transform:rotate(' + ri(R, -20, 20) + 'deg)">' + P.shape(k[0], '#fff', { size: ri(R, 15, 22) + 'mm', outline: true }) + '</span>'; }
    return { html: o + '</div>', ans: key.map(function (k) { return P.SHP[k[0]] + ' ' + P.COL[k[1]][1] + ': ' + NN(cnt[k[0]] || 0); }).join(' · ') };
  };
  A.colornum = function (a, C) {
    var pal = ['#F2C230', '#2E86C1', '#2FA36B', '#E5574A'], names = ['أصفر', 'أزرق', 'أخضر', 'أحمر'];
    return { html: '<div class="k-legend">' + pal.map(function (c, i) { return '<span><b class="k-big">' + NN(i + 1) + '</b> ← ' + names[i] + ' <i style="background:' + c + '"></i></span>'; }).join('') + '</div><div class="k-cn">' + P.colorNum(C.seed, a.cols || 3, a.rows || 4, false, a.w || '150mm') + '</div>',
      ans: '<div class="ansbox"><div style="width:30mm">' + P.colorNum(C.seed, a.cols || 3, a.rows || 4, true, '30mm') + '</div></div>' };
  };
  A.half = function (a) {
    var o = '<div class="k-halves c' + a.pics.length + '">' + a.pics.map(function (p) { return '<div>' + P.gridArt(P.HALVES[p], 'half', a.cm || (a.pics.length > 1 ? 9 : 14), a.col) + '</div>'; }).join('') + '</div>';
    return { html: o, ans: '<div class="ansbox">' + a.pics.map(function (p) { return '<div style="display:inline-block;margin:1mm">' + P.gridArt(P.HALVES[p], 'show', 3, a.col) + '</div>'; }).join('') + '</div>' };
  };
  A.copygrid = function (a, C) {
    var R = C.R, n = a.n || 6, pts = [], x = ri(R, 0, n), y = ri(R, 0, n); pts.push([x, y]);
    for (var i = 0; i < (a.len || 7); i++) { var nx, ny, t = 0; do { nx = Math.max(0, Math.min(n, x + ri(R, -2, 2))); ny = Math.max(0, Math.min(n, y + ri(R, -2, 2))); } while ((nx === x && ny === y) && t++ < 20); x = nx; y = ny; pts.push([x, y]); }
    function g(show) { var S = 30, o = '<svg viewBox="-6 -6 ' + (n * S + 12) + ' ' + (n * S + 12) + '" style="width:80mm">'; for (var k = 0; k <= n; k++) o += '<line x1="0" y1="' + k * S + '" x2="' + n * S + '" y2="' + k * S + '" stroke="#C9B99A"/><line x1="' + k * S + '" y1="0" x2="' + k * S + '" y2="' + n * S + '" stroke="#C9B99A"/>'; for (var a1 = 0; a1 <= n; a1++) for (var b = 0; b <= n; b++) o += '<circle cx="' + a1 * S + '" cy="' + b * S + '" r="2" fill="#7A6A58"/>'; if (show) o += '<polyline points="' + pts.map(function (p) { return p[0] * S + ',' + p[1] * S; }).join(' ') + '" fill="none" stroke="#2E86C1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; return o + '</svg>'; }
    return { html: '<div class="k-copy">' + g(true) + g(false) + '</div>', ans: null };
  };

  /* ── memory ── */
  A.missing = function (a, C) {
    var R = C.R, ids = sh(R, a.ics).slice(0, a.n || 6), gone = ri(R, 0, ids.length - 1), rest = ids.filter(function (_, i) { return i !== gone; });
    var top = '<div class="k-mem">' + ids.map(function (id) { return ico(id, { size: '22mm' }); }).join('') + '</div>';
    var bot = '<div class="k-mem">' + sh(R, rest).map(function (id) { return ico(id, { size: '22mm' }); }).join('') + '</div>';
    return { html: '<div class="k-memw"><div class="lab">١) انظرْ وتذكّرْ (عُدَّ إلى عشرين)</div>' + top + '<div class="k-fold">✋ غطِّ الصورةَ العُليا بيدك أو بورقة</div><div class="lab">٢) ماذا اختفى؟ ارسمْه أو اكتبْ اسمه</div>' + bot + '<div class="k-ansline">' + P.box('70mm') + '</div></div>', ans: icName(ids[gone]) };
  };
  A.seqmem = function (a, C) {
    var R = C.R, top = [], bot = [];
    for (var r = 0; r < (a.rows || 4); r++) { var len = (a.len || 3) + r, s = []; for (var i = 0; i < len; i++) s.push([pk(R, a.shapes || ['c', 's', 't', 'h']), pk(R, ['r', 'b', 'y', 'g'])]); top.push('<div class="k-pat">' + s.map(function (x) { return '<span>' + shp(x, '13mm') + '</span>'; }).join('') + '</div>'); bot.push('<div class="k-pat">' + s.map(function () { return '<span class="hole"></span>'; }).join('') + '</div>'); }
    return { html: '<div class="k-memw"><div class="lab">١) انظرْ إلى كلِّ صفٍّ وقلْه بصوتٍ عالٍ: «أحمر، دائرة…»</div>' + rows(top) + '<div class="k-fold">✋ غطِّ الصفوفَ العُليا، ثمّ ارسمْها بالترتيب</div>' + rows(bot) + '</div>', ans: 'قارِنْ رسمَك بالصفوفِ العُليا.' };
  };
  A.coverword = function (a) {
    var w = a.text.split(' '), lines = [], n = w.length;
    for (var k = 0; k <= Math.min(n, a.steps || 4); k++) { var hide = Math.round(k * n / Math.min(n, a.steps || 4)); lines.push(w.map(function (x, i) { return i >= n - hide ? '<span class="gap">' + '_'.repeat(Math.max(3, Array.from(P.bare(x)).length)) + '</span>' : esc(x); }).join(' ')); }
    return { html: '<div class="k-cover">' + lines.map(function (l, i) { return '<div class="cl"><span class="n">' + N(i + 1) + '</span><p>' + l + '</p></div>'; }).join('') + '</div><div class="k-src">' + esc(a.src || '') + '</div>', ans: esc(a.text) + ' — ' + esc(a.src || '') };
  };
  A.route = function (a, C) {
    var g = P.arrowGrid(C.seed, a.n || 6, a.rocks || 5);
    return { html: '<div class="k-memw"><div class="lab">١) انظرْ إلى طريقِ النحلة إلى الوردة، وتذكّرْه</div><div class="k-c">' + P.arrowSVG(g, { path: g.path, w: '78mm' }) + '</div><div class="k-fold">✋ غطِّ الشبكةَ العُليا، ثمّ ارسمِ الطريقَ نفسَه</div><div class="k-c">' + P.arrowSVG(g, { w: '78mm' }) + '</div></div>', ans: null };
  };

  /* ── grids & logic ── */
  var SYM = ['', 'c', 't', 's', 'st', 'h', 'd'], SYMC = ['', 'r', 'y', 'b', 'g', 'p', 'o'];
  A.sudoku = function (a, C) {
    var k = a.count || 1, o = '<div class="k-suds c' + k + '">', ans = '';
    for (var i = 0; i < k; i++) {
      var s = P.sudoku(C.seed + i * 131, a.n, a.holes), sym = a.sym ? function (v) { return P.shape(SYM[v], SYMC[v], { size: a.n === 4 ? '19mm' : '13mm' }); } : null, symS = a.sym ? function (v) { return P.shape(SYM[v], SYMC[v], { size: '5mm' }); } : null;
      o += '<div>' + (k > 1 ? '<b class="k-sn">' + N(i + 1) + '</b>' : '') + P.sudokuHTML(s, false, sym, a.cm || (a.n === 4 ? (k > 1 ? 24 : 30) : a.n === 6 ? (k > 1 ? 15 : 21) : 17)) + '</div>';
      ans += '<div class="ansbox">' + (k > 1 ? '<b>' + N(i + 1) + '</b>' : '') + P.sudokuHTML(s, true, symS, a.n === 9 ? 4.6 : a.n === 6 ? 5.2 : 6.2) + '</div>';
    }
    var legend = a.sym ? '<div class="k-legend">' + range(1, a.n).map(function (v) { return '<span>' + P.shape(SYM[v], SYMC[v], { size: '9mm' }) + '</span>'; }).join('') + '</div>' : '';
    return { html: legend + o + '</div>', ans: ans };
  };
  A.futoshiki = function (a, C) {
    var o = '<div class="k-suds c' + (a.count || 1) + '">', ans = '';
    for (var i = 0; i < (a.count || 1); i++) { var f = P.futoshiki(C.seed + i * 77, a.n || 4); o += '<div style="width:' + (a.count > 1 ? 80 : 120) + 'mm">' + P.futoshikiHTML(f) + '</div>'; ans += '<div class="ansbox"><div style="width:26mm">' + P.futoshikiHTML(f, true) + '</div></div>'; }
    return { html: o + '</div>', ans: ans };
  };
  A.magic = function (a, C) {
    var o = '<div class="k-suds c' + (a.count || 1) + '">', ans = '';
    for (var i = 0; i < (a.count || 1); i++) {
      var m = P.magic(C.seed + i * 53, a.start || 1, a.holes || 5), H = {}; m.hid.forEach(function (h) { H[h] = 1; });
      var tab = function (show) { var t = '<table class="pz-sud k-mag" style="--cm:' + (show ? 6 : 26) + 'mm">'; for (var r = 0; r < 3; r++) { t += '<tr>'; for (var c = 0; c < 3; c++) { var j = r * 3 + c; t += '<td class="' + (H[j] ? '' : 'giv') + '">' + (!H[j] ? N(m.g[j]) : show ? '<span class="sv">' + N(m.g[j]) + '</span>' : '') + '</td>'; } t += '</tr>'; } return t + '</table>'; };
      o += '<div><div class="k-mnote">المجموع في كلّ صفٍّ وعمودٍ وقُطر = <b>' + N(m.S) + '</b><br>استعملِ الأعدادَ من ' + N(m.start) + ' إلى ' + N(m.start + 8) + ' مرّةً واحدة</div>' + tab(false) + '</div>';
      ans += '<div class="ansbox">' + tab(true) + '</div>';
    }
    return { html: o + '</div>', ans: ans };
  };
  A.pyramid = function (a, C) {
    var o = '<div class="k-suds c' + (a.count || 1) + '">', ans = '';
    for (var i = 0; i < (a.count || 1); i++) { var p = P.pyramid(C.seed + i * 41, a.base || 4, a.hide || 5, a.maxv); o += '<div>' + P.pyramidHTML(p) + '</div>'; ans += '<div class="ansbox k-sm">' + P.pyramidHTML(p, true) + '</div>'; }
    return { html: o + '</div>', ans: ans };
  };
  A.sumsq = function (a, C) {
    var o = '<div class="k-suds c' + (a.count || 1) + '">', ans = '';
    for (var i = 0; i < (a.count || 1); i++) {
      var s = P.sumSquare(C.seed + i * 19, a.gives || 3);
      var tab = function (show, cm) { var t = '<table class="pz-sud k-sum" style="--cm:' + cm + 'mm"><tr><td class="x"></td>' + s.cs.map(function (v) { return '<td class="sm">↓' + N(v) + '</td>'; }).join('') + '</tr>'; for (var r = 0; r < 3; r++) { t += '<tr><td class="sm">' + N(s.rs[r]) + '←</td>'; for (var c = 0; c < 3; c++) { var j = r * 3 + c, gv = s.G[j] != null; t += '<td class="' + (gv ? 'giv' : '') + '">' + (gv ? N(s.d[j]) : show ? '<span class="sv">' + N(s.d[j]) + '</span>' : '') + '</td>'; } t += '</tr>'; } return t + '</table>'; };
      o += '<div>' + tab(false, a.count > 1 ? 20 : 26) + '</div>'; ans += '<div class="ansbox">' + tab(true, 6.5) + '</div>';
    }
    return { html: '<div class="k-mnote">ضعِ الأعدادَ من ١ إلى ٩، كلَّ عددٍ مرّةً واحدة، ليكونَ مجموعُ كلِّ صفٍّ وكلِّ عمودٍ كما هو مكتوب.</div>' + o + '</div>', ans: ans };
  };
  A.crossmath = function (a, C) {
    var o = '<div class="k-suds c' + (a.count || 1) + '">', ans = '';
    for (var i = 0; i < (a.count || 1); i++) {
      var q = P.crossMath(C.seed + i * 23, a.maxv || 9, a.blanks || 4), H = {}; q.hid.forEach(function (h) { H[h] = 1; });
      var tab = function (show, cm) {
        var t = '<table class="k-cm" style="--cm:' + cm + 'mm">';
        for (var r = 0; r < 3; r++) {
          t += '<tr>'; for (var c = 0; c < 3; c++) { var j = r * 3 + c; t += '<td class="' + (H[j] ? 'h' : 'n') + '">' + (!H[j] ? N(q.g[j]) : show ? '<b>' + N(q.g[j]) + '</b>' : '') + '</td>'; if (c < 2) t += '<td class="o">' + q.ops[r * 2 + c] + '</td>'; }
          t += '<td class="o">=</td><td class="r">' + N(q.rr[r]) + '</td></tr>';
          if (r < 2) { t += '<tr>'; for (c = 0; c < 3; c++) { t += '<td class="o">' + q.ops[6 + c * 2 + r] + '</td>'; if (c < 2) t += '<td></td>'; } t += '<td></td><td></td></tr>'; }
        }
        t += '<tr>'; for (c = 0; c < 3; c++) { t += '<td class="o">=</td>'; if (c < 2) t += '<td></td>'; } t += '<td></td><td></td></tr><tr>'; for (c = 0; c < 3; c++) { t += '<td class="r">' + N(q.cc[c]) + '</td>'; if (c < 2) t += '<td></td>'; } t += '<td></td><td></td></tr>';
        return t + '</table>';
      };
      o += '<div>' + tab(false, a.count > 1 ? 11 : 15) + '</div>'; ans += '<div class="ansbox">' + tab(true, 4.4) + '</div>';
    }
    return { html: '<div class="k-mnote">احسبْ من اليمين إلى اليسار، ومن الأعلى إلى الأسفل. أكملِ المربّعاتِ الفارغة.</div>' + o + '</div>', ans: ans };
  };
  var LOGIC_CATS = {
    fruit: { items: ['تفّاحة', 'موزة', 'تمرة', 'برتقالة'], yes: function (p, i, g) { return p + (g ? ' أكلت ' : ' أكلَ ') + i + '.'; }, no: function (p, i, g) { return p + (g ? ' لم تأكلِ ' : ' لم يأكلِ ') + i + '.'; }, link: function (a, b) { return 'مَن أكلَ ال' + a.replace(/^ال/, '') + ' ' + b + '.'; }, nolink: function (a, b) { return 'مَن أكلَ ال' + a.replace(/^ال/, '') + ' ليس ' + b + '.'; }, head: 'الفاكهة' },
    colour: { items: ['أحمر', 'أزرق', 'أخضر', 'أصفر'], yes: function (p, i, g) { return 'لونُ حقيبةِ ' + p + ' ' + i + '.'; }, no: function (p, i, g) { return 'حقيبةُ ' + p + ' ليست ' + (g ? i : i) + '.'; }, head: 'لونُ الحقيبة' },
    ball: { items: ['الكرة', 'الكتاب', 'القلم', 'الطائرة الورقية'], yes: function (p, i, g) { return p + (g ? ' أحضرتْ ' : ' أحضرَ ') + i + '.'; }, no: function (p, i, g) { return p + (g ? ' لم تُحضِرِ ' : ' لم يُحضِرِ ') + i + '.'; }, link: function (a, b) { return 'مَن أحضرَ ' + a + ' يجلسُ في ' + b + '.'; }, nolink: function (a, b) { return 'مَن أحضرَ ' + a + ' لا يجلسُ في ' + b + '.'; }, head: 'ماذا أحضر؟' },
    place: { items: ['الحديقة', 'المكتبة', 'المطبخ', 'الشرفة'], yes: function (p, i, g) { return p + (g ? ' تجلسُ في ' : ' يجلسُ في ') + i + '.'; }, no: function (p, i, g) { return p + (g ? ' لا تجلسُ في ' : ' لا يجلسُ في ') + i + '.'; }, head: 'أين يجلس؟' },
    juz: { items: ['جزء عمّ', 'جزء تبارك', 'جزء قد سمع', 'جزء الذاريات'], yes: function (p, i, g) { return p + (g ? ' تحفظُ ' : ' يحفظُ ') + i + '.'; }, no: function (p, i, g) { return p + (g ? ' لا تحفظُ ' : ' لا يحفظُ ') + i + '.'; }, link: function (a, b) { return 'مَن يحفظُ ' + a + ' ' + (b) + '.'; }, nolink: function (a, b) { return 'مَن يحفظُ ' + a + ' ليس ' + b + '.'; }, head: 'ماذا يحفظ؟' },
    day: { items: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء'], yes: function (p, i, g) { return p + (g ? ' تزورُ جدّتَها يومَ ' : ' يزورُ جدّتَه يومَ ') + i + '.'; }, no: function (p, i, g) { return p + (g ? ' لا تزورُ جدّتَها يومَ ' : ' لا يزورُ جدّتَه يومَ ') + i + '.'; }, head: 'يومُ الزيارة' }
  };
  A.logic = function (a, C) {
    var n = a.people.length, cats = a.cats.map(function (k) { var c = Object.assign({}, LOGIC_CATS[k]); c.items = c.items.slice(0, n); return c; });
    if (cats.length === 2 && cats[1] === LOGIC_CATS.colour) { }
    var q = P.logic(C.seed, a.people, cats, GIRLS);
    var tab = function (show, small) {
      return '<div class="k-lg' + (small ? ' sm' : '') + '">' + cats.map(function (c, k) {
        return '<table><tr><th>' + esc(c.head) + '</th>' + c.items.map(function (it) { return '<th>' + esc(it) + '</th>'; }).join('') + '</tr>' + a.people.map(function (p, pi) { return '<tr><th>' + esc(p) + '</th>' + c.items.map(function (_, ii) { return '<td>' + (show ? (q.sol[k][pi] === ii ? '✓' : '') : '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      }).join('') + '</div>';
    };
    return { html: '<div class="k-clues">' + q.clues.map(function (c, i) { return '<div><span class="n">' + N(i + 1) + '</span>' + esc(c) + '</div>'; }).join('') + '</div>' + tab(false) + '<div class="k-note">ضعْ ✗ حيث لا يمكن، و✓ حيث تتأكّد. في كلِّ صفٍّ وكلِّ عمودٍ علامةُ ✓ واحدة.</div>',
      ans: a.people.map(function (p, pi) { return '<b>' + esc(p) + '</b>: ' + cats.map(function (c, k) { return esc(c.items[q.sol[k][pi]]); }).join(' + '); }).join(' · ') };
  };
  A.venn = function (a, C) {
    var R = C.R, F = { even: ['زوجيّ', function (x) { return x % 2 === 0; }], odd: ['فرديّ', function (x) { return x % 2 === 1; }], gt10: ['أكبر من ١٠', function (x) { return x > 10; }], m3: ['من مضاعفات ٣', function (x) { return x % 3 === 0; }], m5: ['من مضاعفات ٥', function (x) { return x % 5 === 0; }], lt10: ['أصغر من ١٠', function (x) { return x < 10; }], m4: ['من مضاعفات ٤', function (x) { return x % 4 === 0; }] };
    var sets = a.sets.map(function (k) { return F[k]; }), nums = sh(R, range(1, a.max || 20)).slice(0, a.n || 12).sort(function (x, y) { return x - y; });
    var svg = sets.length === 2 ? '<svg viewBox="0 0 400 240" class="k-vsvg"><circle cx="150" cy="125" r="105" fill="#2E86C1" fill-opacity=".12" stroke="#2E86C1" stroke-width="3"/><circle cx="250" cy="125" r="105" fill="#E5574A" fill-opacity=".12" stroke="#E5574A" stroke-width="3"/><text x="95" y="14" font-size="17" font-weight="800" fill="#2E86C1" font-family="Tajawal" text-anchor="middle">' + sets[0][0] + '</text><text x="305" y="14" font-size="17" font-weight="800" fill="#E5574A" font-family="Tajawal" text-anchor="middle">' + sets[1][0] + '</text></svg>'
      : '<svg viewBox="0 0 400 380" class="k-vsvg"><circle cx="150" cy="140" r="115" fill="#2E86C1" fill-opacity=".1" stroke="#2E86C1" stroke-width="3"/><circle cx="250" cy="140" r="115" fill="#E5574A" fill-opacity=".1" stroke="#E5574A" stroke-width="3"/><circle cx="200" cy="235" r="115" fill="#2FA36B" fill-opacity=".1" stroke="#2FA36B" stroke-width="3"/><text x="70" y="22" font-size="17" font-weight="800" fill="#2E86C1" font-family="Tajawal" text-anchor="middle">' + sets[0][0] + '</text><text x="330" y="22" font-size="17" font-weight="800" fill="#E5574A" font-family="Tajawal" text-anchor="middle">' + sets[1][0] + '</text><text x="200" y="372" font-size="17" font-weight="800" fill="#2FA36B" font-family="Tajawal" text-anchor="middle">' + sets[2][0] + '</text></svg>';
    var reg = {}; nums.forEach(function (x) { var k = sets.map(function (s, i) { return s[1](x) ? LET[i] : ''; }).join('') || 'خارج'; (reg[k] = reg[k] || []).push(N(x)); });
    var label = function (k) { if (k === 'خارج') return 'خارجَ الدوائر'; return k.split('').map(function (l) { return sets[LET.indexOf(l)][0]; }).join(' و'); };
    // the RTL page: the first circle is drawn on the LEFT in the svg; tell the child by colour, not side
    return { html: '<div class="k-chips">' + nums.map(function (x) { return '<span><b>' + N(x) + '</b></span>'; }).join('') + '</div><div class="k-venn">' + svg + '</div><div class="k-note">اكتبْ كلَّ عددٍ في مكانه. العددُ الذي يناسبُ الصفتين يُكتَبُ حيث تلتقي الدائرتان، والذي لا يناسبُ شيئًا يُكتَبُ خارجها.</div>',
      ans: Object.keys(reg).map(function (k) { return '<b>' + label(k) + ':</b> ' + reg[k].join('، '); }).join(' — ') };
  };

  /* ── space & shape ── */
  A.countfig = function (a) {
    var f = a.figs.map(function (q) { return P.countFig(q[0], q[1], q[2]); }), names = { squares: 'مربّعًا', rects: 'مستطيلًا', triangles: 'مثلّثًا' };
    return { html: '<div class="k-figs c' + f.length + '">' + f.map(function (x, i) { return '<div>' + x.svg + '<div class="k-count">كم ' + names[a.figs[i][0]] + '؟ ' + P.box('22mm') + '</div></div>'; }).join('') + '</div>' + (a.tip ? '<div class="k-note">' + safe(a.tip) + '</div>' : ''),
      ans: ansList(f.map(function (x) { return N(x.n); })) };
  };
  A.rotate = function (a, C) {
    var rws = [], ans = [], cols = ['#2E86C1', '#E5574A', '#2FA36B', '#8E5BB5', '#F08A24'];
    for (var r = 0; r < (a.rows || 4); r++) {
      var q = P.rotation(C.seed + r * 97, a.size || 5, a.mode), col = cols[r % cols.length];
      rws.push('<div class="k-rot"><div class="tg">' + P.polySVG(q.target, col, '26mm') + '</div><span class="eq">' + (a.mode === 'odd' ? '؟' : '=') + '</span>' + opts(q.opts.map(function (o) { return P.polySVG(o, col, '24mm'); })) + '</div>');
      ans.push(LET[q.ans]);
    }
    return { html: rows(rws, 'tall'), ans: ansList(ans) };
  };
  A.nets = function (a, C) {
    var all = P.nets(C.seed, a.good || 3, a.bad || 3);
    var o = '<div class="k-nets">' + all.map(function (x, i) { return '<div class="k-opt"><div class="k-oc">' + P.polySVG(x.c.map(function (p) { return p; }), '#F2C230', '42mm').replace(/fill="#[0-9a-f]+"/gi, 'fill="#FFF0B8"') + '</div><b>' + LET[i] + '</b></div>'; }).join('') + '</div>';
    return { html: o + '<div class="k-note">✂️ إن لم تتأكّد: ارسمِ الشكلَ على ورقة، وقُصَّه، وحاولْ أن تطويَه.</div>', ans: 'تصنعُ مكعّبًا: ' + all.map(function (x, i) { return x.ok ? LET[i] : null; }).filter(Boolean).join('، ') };
  };
  var TS = P.TAN;
  A.tangram = function (a) {
    // every silhouette is drawn from real, non-overlapping piece placements (checked by P.tanCheck)
    var sq = [TS.L1, TS.L2, TS.M, TS.S1, TS.S2, TS.Q, TS.PL];
    var sil = [
      ['المربّعُ الكبير — القطعُ السبع كلُّها', sq],
      ['مربّع — من المثلّثين الكبيرين', [[[0, 0], [2, 0], [0, 2]], [[2, 0], [2, 2], [0, 2]]]],
      ['مثلّث — من المربّعِ والمثلّثين الصغيرين', [[[0, 0], [1, 0], [1, 1], [0, 1]], [[1, 0], [2, 0], [1, 1]], [[0, 1], [1, 1], [0, 2]]]],
      ['بيت — من المربّعِ والمثلّثِ المتوسّط', [[[0, 1], [1, 1], [1, 2], [0, 2]], [[-0.5, 1], [1.5, 1], [0.5, 0]]]]
    ];
    sil.forEach(function (s) { P.tanCheck(s[1]); });
    return { html: '<div class="k-tsil">' + sil.map(function (s) { return '<div>' + P.tanSVG(s[1], 'sil', '46mm') + '<small>' + esc(s[0]) + '</small></div>'; }).join('') + '</div><div class="k-note">استعملْ قطعَ التانغرام في الصفحةِ التالية (قُصَّها أوّلًا) لتصنعَ كلَّ ظلٍّ. القطعُ لا تركبُ بعضَها فوقَ بعض.</div>',
      ans: '<div class="ansbox">' + sil.map(function (s) { return '<div style="display:inline-block;margin:1mm">' + P.tanSVG(s[1], 'col', '17mm', s[1].map(function (_, i) { return ['#E5574A', '#2E86C1', '#F2C230', '#2FA36B', '#8E5BB5', '#F08A24', '#1ABC9C'][i % 7]; })) + '</div>'; }).join('') + '</div>' };
  };
  A.tanpieces = function () {
    var sq = [TS.L1, TS.L2, TS.M, TS.S1, TS.S2, TS.Q, TS.PL];
    P.tanCheck(sq);
    return { html: '<div class="k-tcut">' + P.tanSVG(sq, 'cut', '150mm', ['#FBD3CE', '#CFE3F7', '#FFF0B8', '#CDEFD9', '#E5D5F0', '#FCDDBD', '#C9F2EA']) + '</div><div class="k-note">✂️ اطلبْ من الكبير أن يساعدك: قُصَّ المربّعَ على الخطوطِ المنقّطة، فتحصلَ على سبعِ قطع.</div>', ans: null };
  };
  A.matchsticks = function (a, C) {
    var list = P.matchFind(C.seed, a.k || 3);
    return { html: '<div class="k-mstk">' + list.map(function (q, i) { return '<div><span class="n">' + N(i + 1) + '</span>' + P.matchSVG(q.q, '26mm') + '</div>'; }).join('') + '</div><div class="k-note">حرِّكْ عودًا واحدًا فقط في كلِّ معادلة لتصبحَ صحيحة. (العودان المتقاطعان علامةُ +، والعودُ الواحدُ علامةُ −). يمكنك أن تبنيها بأعوادٍ حقيقيّة أو بأقلامٍ ملوّنة.</div>',
      ans: ansList(list.map(function (q) { return '<span dir="ltr">' + q.a.map(function (x) { return typeof x === 'number' ? N(x) : x; }).join(' ').replace(/ (\S+)$/, ' = $1') + '</span>'; })) };
  };
  A.hanoi = function () {
    var moves = [], P3 = ['أ', 'ب', 'ج'];
    (function h(n, f, t, v) { if (!n) return; h(n - 1, f, v, t); moves.push([n, f, t]); h(n - 1, v, t, f); })(3, 0, 2, 1);
    if (moves.length !== 7) throw new Error('hanoi');
    var pegs = '<svg viewBox="0 0 420 150" class="k-hsvg"><rect x="10" y="130" width="400" height="12" rx="4" fill="#B98552"/>' + [70, 210, 350].map(function (x, i) { return '<rect x="' + (x - 5) + '" y="30" width="10" height="100" fill="#8B5E34"/><text x="' + x + '" y="20" text-anchor="middle" font-size="20" font-weight="900" font-family="Tajawal">' + P3[i] + '</text>'; }).join('') + [[110, '#E5574A'], [80, '#2E86C1'], [50, '#2FA36B']].map(function (d, i) { return '<rect x="' + (350 - d[0] / 2) + '" y="' + (108 - i * 22) + '" width="' + d[0] + '" height="20" rx="6" fill="' + d[1] + '" stroke="#2B2118" stroke-width="1.5"/>'; }).join('') + '</svg>';
    var cut = '<div class="k-hcut">' + [[60, '#E5574A', 'كبير'], [46, '#2E86C1', 'وسط'], [32, '#2FA36B', 'صغير']].map(function (d) { return '<span style="width:' + d[0] + 'mm;background:' + d[1] + '">' + d[2] + '</span>'; }).join('') + '</div>';
    var tab = '<table class="k-tab"><tr><th>الحركة</th><th>القرص</th><th>من</th><th>إلى</th></tr>' + moves.map(function (m, i) { return '<tr><td>' + N(i + 1) + '</td><td class="bl w"></td><td class="bl w"></td><td class="bl w"></td></tr>'; }).join('') + '</table>';
    return { html: pegs + '<div class="k-note">انقلِ الأقراصَ الثلاثةَ من العمود (ج) إلى العمود (أ). تنقلُ قرصًا واحدًا كلَّ مرّة، ولا تضعُ قرصًا كبيرًا فوقَ قرصٍ أصغرَ منه. هل تستطيعُ في ٧ حركات؟</div>' + cut + tab,
      ans: moves.map(function (m, i) { return N(i + 1) + ') ' + ['', 'الصغير', 'الوسط', 'الكبير'][m[0]] + ': ' + P3[2 - m[1]] + '←' + P3[2 - m[2]]; }).join(' · ').replace(/(\S+)←(\S+)/g, 'من $1 إلى $2') };
  };
  A.arrows = function (a, C) {
    var g = P.arrowGrid(C.seed, a.n || 6, a.rocks || 6), R = C.R;
    // part 1: a given program — where does it stop?
    var prog = g.path.slice(0, Math.max(3, Math.floor(g.path.length * .6)));
    var end = P.arrowRun(g, prog), lab = LET[end[1]] + N(end[0] + 1);
    var prS = prog.map(function (d) { return '<span>' + d + '</span>'; }).join('');
    return { html: '<div class="k-arr"><div><div class="lab">١) نفّذِ الأوامر: أين تقفُ النحلة؟ ضعْ عليها دائرة.</div><div class="k-prog">' + prS + '</div>' + P.arrowSVG(g, { w: '74mm', labels: true, noGoal: true }) + '</div><div><div class="lab">٢) اكتبْ أوامرَ توصلُ النحلةَ إلى الوردة، ولا تمرَّ على الصخور.</div>' + P.arrowSVG(g, { w: '74mm' }) + '<div class="k-progb">' + '<span></span>'.repeat(g.path.length + 2) + '</div></div></div>',
      ans: '١) ' + lab + ' · ٢) مثلًا: <span dir="ltr">' + g.path.slice().reverse().reverse().join(' ') + '</span>' };
  };
  A.cipher = function (a, C) {
    var R = C.R, msgs = a.msgs, html = '', ans = [];
    var letters = []; msgs.forEach(function (m) { Array.from(m.replace(/\s/g, '')).forEach(function (ch) { if (letters.indexOf(ch) < 0) letters.push(ch); }); });
    var full = a.full ? P.ABC.concat(['ة', 'ى']).filter(function (l) { return a.mode !== 'shape' || letters.indexOf(l) > -1; }) : letters.slice().sort(function (x, y) { return P.ABC.indexOf(x) - P.ABC.indexOf(y); });
    letters.forEach(function (l) { if (full.indexOf(l) < 0) full.push(l); });
    if (a.mode === 'num') {
      var key = a.abc ? (function () { var k = {}; full.forEach(function (l, i) { k[l] = i + 1; }); return k; })() : P.cipherKey(C.seed, full);
      html += '<div class="k-key">' + full.map(function (l) { return '<span><b>' + l + '</b><i>' + N(key[l]) + '</i></span>'; }).join('') + '</div>';
      html += msgs.map(function (m, i) { return '<div class="k-code"><span class="n">' + N(i + 1) + '</span>' + m.split(' ').map(function (w) { return '<span class="w">' + Array.from(w).map(function (ch) { return '<span class="c"><i>' + N(key[ch]) + '</i><b></b></span>'; }).join('') + '</span>'; }).join('') + '</div>'; }).join('');
    } else if (a.mode === 'shape') {
      var kinds = ['c', 's', 't', 'st', 'h', 'd', 'x', 'r', 'm'], colsS = ['r', 'b', 'g', 'o', 'p'], skey = {}, used = {};
      full.forEach(function (l, i) { var s; do { s = [pk(R, kinds), pk(R, colsS)]; } while (used[sid(s)]); used[sid(s)] = 1; skey[l] = s; });
      html += '<div class="k-key">' + full.map(function (l) { return '<span><b>' + l + '</b><i>' + shp(skey[l], '8mm') + '</i></span>'; }).join('') + '</div>';
      html += msgs.map(function (m, i) { return '<div class="k-code"><span class="n">' + N(i + 1) + '</span>' + m.split(' ').map(function (w) { return '<span class="w">' + Array.from(w).map(function (ch) { return '<span class="c"><i>' + shp(skey[ch], '9mm') + '</i><b></b></span>'; }).join('') + '</span>'; }).join('') + '</div>'; }).join('');
    } else if (a.mode === 'mirror') {
      html += '<div class="k-mir">' + msgs.map(function (m, i) { return '<div><span class="n">' + N(i + 1) + '</span><span class="mw">' + esc(m) + '</span><i></i></div>'; }).join('') + '</div><div class="k-note">🪞 ضعْ مرآةً صغيرةً بجانبِ الكلمة، أو انظرْ إليها من خلفِ الورقة أمامَ ضوءِ النافذة.</div>';
    } else if (a.mode === 'reverse') {
      html += '<div class="k-mir">' + msgs.map(function (m, i) { return '<div><span class="n">' + N(i + 1) + '</span><span class="rw">' + m.split(' ').map(function (w) { return Array.from(w).reverse().join(' '); }).join(' ／ ') + '</span><i></i></div>'; }).join('') + '</div><div class="k-note">كلُّ كلمةٍ مكتوبةٌ بالمقلوب: ابدأ من آخرِ حرفٍ فيها. والخطُّ المائل (／) يفصلُ بين الكلمات.</div>';
    }
    return { html: html, ans: ansList(msgs.map(esc)) };
  };

  /* ── numbers & measures ── */
  A.clock = function (a, C) {
    var items = a.times.map(function (t, i) {
      if (a.mode === 'draw') return '<div class="k-clk">' + P.clock(t[0], t[1], { empty: true, size: a.size || '44mm' }) + '<b>' + P.timeStr(t[0], t[1]) + '</b></div>';
      return '<div class="k-clk">' + P.clock(t[0], t[1], { size: a.size || '44mm' }) + '<span class="bx">' + P.box('14mm') + ' : ' + P.box('14mm') + '</span></div>';
    });
    return { html: '<div class="k-clks c' + (a.cols || 3) + '">' + items.join('') + '</div>' + (a.note ? '<div class="k-note">' + safe(a.note) + '</div>' : ''),
      ans: a.mode === 'draw' ? '<div class="ansbox">' + a.times.map(function (t) { return '<span style="display:inline-block">' + P.clock(t[0], t[1], { size: '13mm' }) + '</span>'; }).join('') + '</div>' : ansList(a.times.map(function (t) { return P.timeStr(t[0], t[1]); })) };
  };
  A.clockmatch = function (a, C) {
    return A.match({ L: a.items.map(function (x) { return { h: '<span class="k-ct">' + esc(x[2]) + '</span>' }; }), R: a.items.map(function (x) { return { h: P.clock(x[0], x[1], { size: '25mm' }) }; }), big: true }, C);
  };
  A.coins = function (a, C) {
    var R = C.R, rws = [], ans = [];
    for (var r = 0; r < (a.rows || 5); r++) {
      var k = ri(R, a.minc || 2, a.maxc || 5), set = a.set || [1, 2, 5, 10], cs = []; for (var i = 0; i < k; i++) cs.push(pk(R, set)); cs.sort(function (x, y) { return y - x; });
      var tot = cs.reduce(function (s, v) { return s + v; }, 0);
      rws.push('<div class="k-cnt"><div class="g">' + cs.map(function (v) { return P.coin(v); }).join('') + '</div><span class="k-eq">= ' + P.box('20mm') + ' ' + esc(CFG.cur || 'درهم') + '</span></div>');
      ans.push(NN(tot));
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.buy = function (a, C) {
    var items = a.items, cards = '<div class="k-shop">' + items.map(function (x) { return '<div>' + ico(x[0], { size: '20mm' }) + '<span class="tag">' + NN(x[1]) + ' ' + esc(CFG.cur || 'درهم') + '</span></div>'; }).join('') + '</div>';
    return { html: cards + '<div class="k-write">' + a.qs.map(function (q, i) { return '<div class="wq"><b>' + N(i + 1) + ') ' + safe(q[0]) + '</b>' + wline(1) + '</div>'; }).join('') + '</div>', ans: ansList(a.qs.map(function (q) { return safe(q[1]); })) };
  };
  A.measure = function (a, C) {
    var R = C.R, rws = [], ans = [];
    var clip = '<svg viewBox="0 0 40 14" style="width:10mm;height:3.5mm"><rect x="1" y="1" width="38" height="12" rx="6" fill="none" stroke="#7A6A58" stroke-width="2"/><rect x="6" y="4" width="26" height="6" rx="3" fill="none" stroke="#7A6A58" stroke-width="1.5"/></svg>';
    a.ics.forEach(function (id, r) {
      var n = ri(R, 3, a.max || 12);
      rws.push('<div class="k-ms"><div class="bar" style="width:' + (n * 10) + 'mm"><span class="ic">' + ico(id, { size: '11mm' }) + '</span></div><div class="clips">' + (r === 0 ? clip.repeat(n) : '') + '</div><span class="k-eq">' + P.box('16mm') + ' مشبكًا</span></div>');
      ans.push(NN(n));
    });
    return { html: rows(rws) + '<div class="k-note">📎 المشبكُ الواحد = ١٠ ملّيمترات. في الصفِّ الأوّلِ مثالٌ مرسوم. ضعْ مشابكَ حقيقيّةً إن كانت عندك!</div>', ans: ansList(ans) };
  };
  A.ruler = function (a, C) {
    var R = C.R, rws = [], ans = [];
    for (var r = 0; r < (a.rows || 5); r++) {
      var n = ri(R, a.min || 3, a.max || 14), half = a.half && R() < .5 ? 5 : 0, L = n * 10 + half, col = ['#2E86C1', '#E5574A', '#2FA36B', '#F08A24', '#8E5BB5'][r % 5];
      rws.push('<div class="k-rl"><svg viewBox="0 0 ' + L + ' 8" style="width:' + L + 'mm;height:8mm;direction:ltr"><rect x="0" y="1" width="' + L + '" height="6" rx="1" fill="' + col + '"/></svg><span class="k-eq">' + P.box('18mm') + ' سم</span></div>');
      ans.push(N(n) + (half ? '½' : '') + ' سم');
    }
    return { html: '<div class="k-ruler">' + P.ruler(15) + '<small>مسطرةٌ بالمقاسِ الحقيقيّ (إذا طُبِعَ الكتابُ بحجمِه الأصليّ). قِسْ بمسطرتك أيضًا.</small></div>' + rows(rws), ans: ansList(ans) };
  };
  A.balance = function (a, C) {
    var R = C.R, rws = [], ans = [];
    function scale(lt, rt, tilt) { var t = tilt === 'l' ? -8 : tilt === 'r' ? 8 : 0; return '<svg viewBox="0 0 220 120" style="width:62mm"><polygon points="110,40 96,112 124,112" fill="#B98552"/><g transform="rotate(' + t + ' 110 40)"><rect x="20" y="36" width="180" height="7" rx="3" fill="#8B5E34"/><line x1="40" y1="40" x2="40" y2="70" stroke="#8B5E34" stroke-width="2"/><line x1="180" y1="40" x2="180" y2="70" stroke="#8B5E34" stroke-width="2"/><path d="M12 70 H68 L58 84 H22Z" fill="#E9C56A" stroke="#2B2118"/><path d="M152 70 H208 L198 84 H162Z" fill="#E9C56A" stroke="#2B2118"/><foreignObject x="0" y="0" width="80" height="70"><div xmlns="http://www.w3.org/1999/xhtml" class="k-pan">' + lt + '</div></foreignObject><foreignObject x="140" y="0" width="80" height="70"><div xmlns="http://www.w3.org/1999/xhtml" class="k-pan">' + rt + '</div></foreignObject></g></svg>'; }
    if (a.mode === 'heavy') {
      a.pairs.forEach(function (p) { var heavyRight = p[2] === 1; rws.push('<div class="k-bal">' + scale(ico(p[0], { size: '13mm' }), ico(p[1], { size: '13mm' }), heavyRight ? 'r' : 'l') + '<span class="k-eq">الأثقل: ' + P.box('30mm') + '</span></div>'); ans.push(icName(heavyRight ? p[1] : p[0])); });
      return { html: rows(rws, 'tall') + '<div class="k-note">الكفّةُ التي تنزلُ إلى الأسفل فيها الشيءُ الأثقل.</div>', ans: ansList(ans) };
    }
    for (var r = 0; r < (a.rows || 4); r++) {
      var w = ri(R, 2, 9), k = ri(R, 2, 4), x = ri(R, 1, 9), tot = w * k + x;
      var wts = function (n, v) { var s = ''; for (var i = 0; i < n; i++) s += '<span class="kg">' + N(v) + '</span>'; return s; };
      rws.push('<div class="k-bal">' + scale(wts(k, w) + '<span class="kg q">؟</span>', '<span class="kg big">' + N(tot) + '</span>', null) + '<span class="k-eq">؟ = ' + P.box('16mm') + ' كغ</span></div>');
      ans.push(N(x) + ' كغ');
    }
    return { html: rows(rws, 'tall') + '<div class="k-note">الميزانُ متوازن: ما في الكفّتين متساوٍ. احسبِ الوزنَ المجهول.</div>', ans: ansList(ans) };
  };
  A.bars = function (a, C) {
    var data = a.data, max = a.max || Math.max.apply(null, data.map(function (d) { return d[1]; })) + 1;
    var chart = '<div class="k-chart" style="--n:' + max + ';--cols:' + data.length + '">' + data.map(function (d) {
      var cells = ''; for (var i = max; i >= 1; i--) cells += '<i class="' + (a.mode === 'read' && i <= d[1] ? 'on' : '') + '"' + (a.mode === 'read' && i <= d[1] ? ' style="background:' + (d[2] || '#2E86C1') + '"' : '') + '></i>';
      return '<div class="col"><div class="cells">' + cells + '</div><div class="lb">' + (d[3] ? ico(d[3], { size: '11mm' }) : '') + '<span>' + esc(d[0]) + '</span></div></div>';
    }).join('') + '<div class="ax">' + range(1, max).reverse().map(function (v) { return '<b>' + NN(v) + '</b>'; }).join('') + '</div></div>';
    var pre = a.mode === 'make' ? '<div class="k-tally">' + data.map(function (d) { var s = ''; for (var i = 0; i < d[1]; i++) s += d[3] ? ico(d[3], { size: '9mm' }) : '<i>|</i>'; return '<div><b>' + esc(d[0]) + '</b><span>' + s + '</span></div>'; }).join('') + '</div>' : '';
    return { html: pre + chart + (a.qs ? '<div class="k-write">' + a.qs.map(function (q, i) { return '<div class="wq"><b>' + N(i + 1) + ') ' + esc(q[0]) + '</b>' + wline(1) + '</div>'; }).join('') + '</div>' : ''),
      ans: a.mode === 'make' ? data.map(function (d) { return esc(d[0]) + ': ' + NN(d[1]); }).join(' · ') : ansList((a.qs || []).map(function (q) { return esc(q[1]); })) };
  };
  A.numline = function (a, C) {
    var R = C.R, rws = [], ans = [], max = a.max || 20;
    for (var r = 0; r < (a.rows || 4); r++) {
      var s = ri(R, 0, max - 6), j = ri(R, 2, Math.min(6, max - s)), e = s + j, minus = a.minus && R() < .5;
      if (minus) { var t = s; s = e; e = t; }
      var W = 560, step = W / max, svg = '<svg viewBox="-10 -40 ' + (W + 20) + ' 80" class="k-nl"><line x1="0" y1="10" x2="' + W + '" y2="10" stroke="#2B2118" stroke-width="2.5"/>';
      for (var i = 0; i <= max; i++) svg += '<line x1="' + i * step + '" y1="3" x2="' + i * step + '" y2="17" stroke="#2B2118" stroke-width="1.5"/><text x="' + i * step + '" y="34" text-anchor="middle" font-size="13" font-weight="800" font-family="Tajawal">' + N(i) + '</text>';
      var dir = s < e ? 1 : -1; for (i = 0; i < Math.abs(e - s); i++) { var x1 = (s + dir * i) * step, x2 = (s + dir * (i + 1)) * step; svg += '<path d="M' + x1 + ' 6 Q' + ((x1 + x2) / 2) + ' -24 ' + x2 + ' 6" fill="none" stroke="#E5574A" stroke-width="2"/>'; }
      svg += '<circle cx="' + s * step + '" cy="10" r="6" fill="#2FA36B"/></svg>';
      rws.push('<div class="k-nlw">' + svg + '<div class="k-eq">' + NN(s) + (minus ? ' − ' : ' + ') + NN(Math.abs(e - s)) + ' = ' + P.box('18mm') + '</div></div>');
      ans.push(NN(e));
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.arith = function (a, C) {
    var R = C.R, rws = [], ans = [], ids = sh(R, a.ics || ['apple', 'date', 'banana', 'bird', 'fish', 'flower']);
    for (var r = 0; r < (a.rows || 5); r++) {
      var x, y, id = ids[r % ids.length], g = function (n, cross) { var s = ''; for (var i = 0; i < n; i++) s += '<span class="' + (cross && i >= n - cross ? 'x' : '') + '">' + ico(id, { size: a.size || '10mm' }) + '</span>'; return '<span class="k-grp">' + s + '</span>'; };
      if (a.op === '-') { x = ri(R, 3, a.max || 10); y = ri(R, 1, x - 1); rws.push('<div class="k-ar">' + g(x, y) + '<span class="k-eq">' + NN(x) + ' − ' + NN(y) + ' = ' + P.box('16mm') + '</span></div>'); ans.push(NN(x - y)); }
      else { x = ri(R, 1, (a.max || 10) - 1); y = ri(R, 1, (a.max || 10) - x); rws.push('<div class="k-ar">' + g(x) + '<b class="k-op">+</b>' + g(y) + '<span class="k-eq">' + NN(x) + ' + ' + NN(y) + ' = ' + P.box('16mm') + '</span></div>'); ans.push(NN(x + y)); }
    }
    return { html: rows(rws) + (a.op === '-' ? '<div class="k-note">الأشياءُ المشطوبة أُكِلت أو ذهبت. عُدَّ ما بقي.</div>' : ''), ans: ansList(ans) };
  };
  A.numfill = function (a, C) {
    var R = C.R, rws = [], ans = [];
    for (var r = 0; r < (a.rows || 6); r++) {
      if (a.mode === 'ba') { var n = ri(R, (a.from || 1) + 1, (a.to || 20) - 1); rws.push('<div class="k-pat nm">' + P.box('20mm') + '<span><b class="k-big">' + NN(n) + '</b></span>' + P.box('20mm') + '</div>'); ans.push(NN(n - 1) + ' ، ' + NN(n + 1)); continue; }
      var st = ri(R, a.from || 1, (a.to || 20) - 6), seq = range(st, st + 6), holes = sh(R, range(1, 5)).slice(0, 2).sort();
      rws.push('<div class="k-pat nm">' + seq.map(function (v, i) { return holes.indexOf(i) > -1 ? '<span class="hole"></span>' : '<span><b class="k-big">' + NN(v) + '</b></span>'; }).join('') + '</div>');
      ans.push(holes.map(function (h) { return NN(seq[h]); }).join('، '));
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  A.arrays = function (a, C) {
    var R = C.R, rws = [], ans = [];
    for (var r = 0; r < (a.rows || 4); r++) {
      var x = ri(R, 2, a.max || 6), y = ri(R, 2, a.max || 6), g = '<span class="k-arrg" style="grid-template-columns:repeat(' + x + ',1fr)">' + '<i></i>'.repeat(x * y) + '</span>';
      rws.push('<div class="k-ar">' + g + '<span class="k-eq">' + P.box('11mm') + ' صفوف × ' + P.box('11mm') + ' في كلّ صفّ = ' + P.box('14mm') + '</span></div>');
      ans.push(N(y) + ' × ' + N(x) + ' = ' + N(x * y));
    }
    return { html: rows(rws), ans: ansList(ans) };
  };
  /* colour by result: a grid of sums/products; colour the cells whose answer is in the key → a picture appears */
  A.colorres = function (a, C) {
    var R = C.R, pic = P.HALVES[a.pic], k = a.k || 3, html = '<table class="k-cres">', ans = [];
    var good = a.good || [12, 15, 18, 21, 24], bad = a.bad || [10, 14, 16, 20, 25];
    pic.forEach(function (row) { html += '<tr>' + Array.from(row).map(function (ch) { var v = pk(R, ch === '#' ? good : bad), f = []; for (var x = 2; x <= 9; x++) if (v % x === 0 && v / x <= 9 && v / x >= 2) f.push([x, v / x]); var q = f.length ? pk(R, f) : null; return '<td>' + (q ? N(q[0]) + '×' + N(q[1]) : N(v)) + '</td>'; }).join('') + '</tr>'; });
    html += '</table>';
    return { html: '<div class="k-mnote">لوّنْ كلَّ مربّعٍ ناتجُه واحدٌ من هذه الأعداد: <b>' + good.map(N).join(' · ') + '</b> — ماذا ظهر؟</div>' + html + '<div class="k-count">ظهرَ لي: ' + P.box('50mm') + '</div>',
      ans: '<div class="ansbox">' + P.gridArt(pic, 'show', 3) + '<p>' + esc(a.name) + '</p></div>' };
  };
  A.fraction = function (a, C) {
    var R = C.R, rws = [], ans = [];
    for (var r = 0; r < (a.rows || 6); r++) {
      var n = pk(R, a.dens || [2, 3, 4, 6, 8]), k = ri(R, 1, n - 1), kind = r % 2 ? 'bar' : 'pie';
      if (a.mode === 'color') { rws.push('<div class="k-fr">' + P.frac(n, 0, kind, kind === 'bar' ? '60mm' : '28mm') + '<span class="k-eq">لوّنْ ' + P.fracTxt(k, n) + '</span></div>'); ans.push('لُوِّنَ ' + N(k) + ' من ' + N(n)); }
      else if (a.mode === 'name') { rws.push('<div class="k-fr">' + P.frac(n, k, kind, kind === 'bar' ? '60mm' : '28mm') + '<span class="k-eq">الجزءُ الملوّن = <span class="pz-fr"><b>' + P.box('11mm') + '</b><i>' + P.box('11mm') + '</i></span></span></div>'); ans.push(N(k) + '/' + N(n)); }
      else if (a.mode === 'compare') {
        var n2 = pk(R, a.dens || [2, 3, 4, 6, 8]), k2 = ri(R, 1, n2 - 1); if (k * n2 === k2 * n) { k2 = k2 > 1 ? k2 - 1 : k2 + (n2 > 2 ? 1 : 0); if (k * n2 === k2 * n) { n2 = n2 === 8 ? 6 : 8; } }
        rws.push('<div class="k-fr">' + P.frac(n, k, 'pie', '24mm') + P.fracTxt(k, n) + '<span class="k-cmp">' + P.box('12mm') + '</span>' + P.fracTxt(k2, n2) + P.frac(n2, k2, 'pie', '24mm') + '</div>');
        var lhs = k / n, rhs = k2 / n2; ans.push(lhs > rhs ? '>' : lhs < rhs ? '<' : '=');
      } else if (a.mode === 'equal') {
        var m = pk(R, [2, 3, 4]), b = pk(R, [2, 3, 4]); if (b * m > 12) m = 2; var aa = ri(R, 1, b - 1);
        rws.push('<div class="k-fr">' + P.frac(b, aa, 'bar', '50mm') + P.fracTxt(aa, b) + ' = <span class="pz-fr"><b>' + P.box('11mm') + '</b><i>' + N(b * m) + '</i></span>' + P.frac(b * m, 0, 'bar', '50mm') + '</div>');
        ans.push(N(aa * m));
      }
    }
    return { html: rows(rws) + (a.mode === 'compare' ? '<div class="k-note">اكتبْ في المربّع: &lt; أو &gt; أو =. (الطرفُ المفتوحُ من العلامة نحو الأكبر)</div>' : ''), ans: ansList(ans) };
  };
  A.calendar = function (a, C) {
    var days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'], start = a.start || 0, len = a.len || 30;
    var o = '<div class="k-cal"><div class="mh">' + esc(a.month) + ' ' + esc(a.year || '') + '</div><table><tr>' + days.map(function (d) { return '<th>' + d + '</th>'; }).join('') + '</tr>', d = 1;
    for (var w = 0; w < 6 && d <= len; w++) { o += '<tr>'; for (var i = 0; i < 7; i++) { if ((w === 0 && i < start) || d > len) o += '<td></td>'; else { o += '<td' + ((a.mark || []).indexOf(d) > -1 ? ' class="mk"' : '') + '><b>' + N(d) + '</b>' + (a.moon ? P.moonSVG(d) : '') + '</td>'; d++; } } o += '</tr>'; }
    o += '</table></div>';
    return { html: o + '<div class="k-write">' + a.qs.map(function (q, i) { return '<div class="wq"><b>' + N(i + 1) + ') ' + esc(q[0]) + '</b>' + wline(1) + '</div>'; }).join('') + '</div>', ans: ansList(a.qs.map(function (q) { return esc(q[1]); })) };
  };
  P.moonSVG = function (d, sz) {   // day d of the lunar month (1..30): lit part grows to the full moon on 14–15
    var f = d <= 15 ? d / 15 : (30 - d) / 15, k = Math.cos(f * Math.PI), waxing = d <= 15, r = 10;
    var sweep = waxing ? 1 : 0, rx = Math.abs(k * r).toFixed(2);
    return '<svg viewBox="-12 -12 24 24" class="mn" style="width:' + (sz || '7mm') + '"><circle r="10" fill="#2B2B48"/><path d="M0 -10 A10 10 0 0 ' + sweep + ' 0 10 A' + rx + ' 10 0 0 ' + (k > 0 ? (waxing ? 0 : 1) : (waxing ? 1 : 0)) + ' 0 -10Z" fill="#F7E27A"/><circle r="10" fill="none" stroke="#2B2118" stroke-width=".8"/></svg>';
  };
  A.moon = function (a, C) {
    var days = [1, 4, 7, 11, 14, 18, 22, 26], ord = sh(C.R, range(0, days.length - 1));
    return { html: '<div class="k-moons">' + ord.map(function (i, p) { return '<div class="k-opt"><div class="k-oc">' + P.moonSVG(days[i], '26mm') + '</div><b>' + LET[p] + '</b>' + P.box('12mm') + '</div>'; }).join('') + '</div><div class="k-note">رقّمِ الصورَ من ١ إلى ٨ بترتيبِ أيّامِ الشهرِ القمريّ: من الهلالِ الرفيع، إلى البدر، ثمّ يصغرُ من الجهةِ الأخرى.</div>',
      ans: ord.map(function (i, p) { return LET[p] + ' = ' + N(i + 1); }).join(' · ') };
  };
  A.shapesides = function (a, C) {
    var list = a.shapes || [[3, 'مثلّث'], [4, 'مربّع'], [5, 'مخمّس'], [6, 'مسدّس'], [8, 'مثمّن'], [4, 'معيّن']];
    var o = '<table class="k-tab"><tr><th>الشكل</th><th>الاسم</th><th>عددُ الأضلاع</th><th>عددُ الرؤوس</th></tr>' + list.map(function (s, i) {
      var pts = s[1] === 'معيّن' ? '50,6 90,50 50,94 10,50' : poly(s[0]); return '<tr><td><svg viewBox="0 0 100 100" style="width:17mm"><polygon points="' + pts + '" fill="' + ['#FBD3CE', '#CFE3F7', '#FFF0B8', '#CDEFD9', '#E5D5F0', '#FCDDBD'][i % 6] + '" stroke="#2B2118" stroke-width="3"/></svg></td><td>' + esc(s[1]) + '</td><td class="bl"></td><td class="bl"></td></tr>';
    }).join('') + '</table>';
    function poly(n) { var o2 = []; for (var i = 0; i < n; i++) { var t = -Math.PI / 2 + i * 2 * Math.PI / n; o2.push((50 + 42 * Math.cos(t)).toFixed(1) + ',' + (52 + 42 * Math.sin(t)).toFixed(1)); } return o2.join(' '); }
    return { html: o, ans: list.map(function (s) { return esc(s[1]) + ': ' + N(s[0]) + ' أضلاع، ' + N(s[0]) + ' رؤوس'; }).join(' · ') };
  };
  A.angles = function (a, C) {
    var R = C.R, rws = [], ans = [];
    for (var r = 0; r < (a.rows || 8); r++) {
      var deg = pk(R, [30, 45, 60, 90, 120, 135, 150, 90, 20, 170]), t = deg * Math.PI / 180, rot = ri(R, 0, 300);
      var svg = '<svg viewBox="-60 -60 120 120" style="width:30mm"><g transform="rotate(' + rot + ')"><line x1="0" y1="0" x2="50" y2="0" stroke="#2B2118" stroke-width="3" stroke-linecap="round"/><line x1="0" y1="0" x2="' + (50 * Math.cos(-t)).toFixed(1) + '" y2="' + (50 * Math.sin(-t)).toFixed(1) + '" stroke="#2B2118" stroke-width="3" stroke-linecap="round"/>' + (deg === 90 ? '<rect x="0" y="-12" width="12" height="12" fill="none" stroke="#E5574A" stroke-width="2"/>' : '<path d="M16 0 A16 16 0 0 0 ' + (16 * Math.cos(-t)).toFixed(1) + ' ' + (16 * Math.sin(-t)).toFixed(1) + '" fill="none" stroke="#E5574A" stroke-width="2"/>') + '</g></svg>';
      rws.push('<div class="k-opt">' + svg + '<span class="k-angc"><span>حادّة</span><span>قائمة</span><span>منفرجة</span></span></div>');
      ans.push(deg < 90 ? 'حادّة' : deg === 90 ? 'قائمة' : 'منفرجة');
    }
    return { html: '<div class="k-angs">' + rws.map(function (h, i) { return '<div><span class="k-n">' + N(i + 1) + '</span>' + h + '</div>'; }).join('') + '</div><div class="k-note">الزاويةُ القائمة مثلُ زاويةِ الورقة. الحادّةُ أصغرُ منها، والمنفرجةُ أكبرُ منها.</div>', ans: ansList(ans) };
  };

  A.ws = function (a, C) {
    var n = a.n || 8, ws = P.wordSearch(a.words, C.seed, n, a.diag), cm = Math.min(15, Math.floor(160 / n)) + 'mm';
    return { html: '<div class="k-wsw">' + P.wsTable(ws, false, cm) + '<div class="k-chips">' + a.words.map(function (w, i) { return '<span>' + (a.ics ? ico(a.ics[i], { size: '10mm' }) : '') + esc(w) + '</span>'; }).join('') + '</div></div>' + (a.diag ? '<div class="k-note">الكلماتُ أفقيّةٌ (من اليمين إلى اليسار)، وعموديّةٌ (من الأعلى إلى الأسفل)، وقُطريّة ↘.</div>' : '<div class="k-note">الكلماتُ أفقيّةٌ (من اليمين إلى اليسار) وعموديّةٌ (من الأعلى إلى الأسفل).</div>'),
      ans: '<div class="ansbox">' + P.wsTable(ws, true, (n > 9 ? 3.6 : 4.4) + 'mm') + '</div>' };
  };
  A.trace = function (a) {
    return { html: '<div class="k-trace">' + a.words.map(function (w) { var c = ''; for (var i = 0; i < 3; i++) c += '<svg viewBox="0 -30 300 175"><text x="150" y="105" text-anchor="middle" class="' + (i ? 'dot' : 'model') + '">' + esc(w) + '</text></svg>'; return '<div class="tr">' + c + '<div class="own"></div></div>'; }).join('') + '</div>', ans: null };
  };
  var NONO = {
    tree: ['....##....', '...####...', '..######..', '.########.', '..######..', '.########.', '##########', '....##....', '....##....', '..######..'],
    lantern: ['....##....', '...####...', '..######..', '..#.##.#..', '..#.##.#..', '..#.##.#..', '..#.##.#..', '..######..', '...####...', '....##....'],
    mosque: ['....##....', '...####...', '..######..', '..######..', '#.######.#', '#.######.#', '##########', '##.####.##', '##.#..#.##', '##########'],
    boat: ['....#.....', '....##....', '....###...', '....####..', '....#.....', '##########', '.########.', '..######..', '..........', '..........'],
    cup: ['..........', '.########.', '.#......##', '.#......#.', '.#......##', '.#......#.', '..######..', '...####...', '..######..', '..........']
  };
  A.nonogram = function (a) {
    var q = P.nonogram(NONO[a.pic]);
    return { html: '<div class="k-c" style="flex:1;align-items:center">' + P.nonogramHTML(q, false, a.cm || 12) + '</div><div class="k-note">الأرقامُ بجانبِ كلِّ صفّ (وفوقَ كلِّ عمود) تقولُ: كم مربّعًا متتاليًا نلوّن. «٢ ٣» = مربّعان، ثمّ فراغٌ واحدٌ على الأقلّ، ثمّ ثلاثة. ضعْ نقطةً في المربّعِ الذي تتأكّدُ أنّه أبيض.</div>',
      ans: '<div class="ansbox">' + P.nonogramHTML(q, true, 3.2) + '<p>' + esc(a.name || '') + '</p></div>' };
  };
  A.oddtile = function (a, C) {
    var R = C.R, base = ['#F2C230', '#2E86C1', '#2FA36B', '#E5574A'], n = a.n || 6, odd = ri(R, 0, n - 1), tiles = [];
    for (var i = 0; i < n; i++) { var pal = base.slice(); if (i === odd) { var t = pal[1]; pal[1] = pal[2]; pal[2] = t; } tiles.push(P.colorNum(C.seed, 2, 2, true, '48mm', pal)); }
    return { html: opts(tiles, 'k-tiles6') + '<div class="k-note">انظرْ إلى الألوانِ وأماكنِها بدقّة. بلاطةٌ واحدةٌ فقط تختلف.</div>', ans: LET[odd] };
  };
  A.digits = function (a, C) {
    var R = C.R, top = [], bot = [];
    for (var r = 0; r < (a.rows || 5); r++) { var len = (a.len || 4) + r, d = ''; for (var i = 0; i < len; i++) d += ri(R, 0, 9); top.push('<b class="k-dig">' + N(d) + '</b>'); bot.push('<span class="k-digb">' + '<i></i>'.repeat(len) + '</span>'); }
    return { html: '<div class="k-memw"><div class="lab">١) اقرأ كلَّ عددٍ مرّتين، وقسّمْه مجموعاتٍ صغيرة (مثل: ٤٥٧ · ٢١)</div>' + rows(top) + '<div class="k-fold">✋ غطِّ الأعدادَ العليا، واكتبْها من ذاكرتك</div>' + rows(bot) + '</div>', ans: 'قارِنْ بالأعدادِ العليا.' };
  };
  /* perimeter & area on a centimetre grid: rectangles and L-shapes */
  A.area = function (a, C) {
    var R = C.R, items = [], ans = [];
    for (var k = 0; k < (a.count || 4); k++) {
      var W = ri(R, 3, 6), H = ri(R, 2, 4), L = k % 2 === 1, cw = L ? ri(R, 1, W - 2) : 0, ch = L ? ri(R, 1, H - 1) : 0, S = 26;
      var o = '<svg viewBox="-4 -4 ' + (7 * S + 8) + ' ' + (5 * S + 8) + '" style="width:72mm">';
      for (var y = 0; y < 5; y++) for (var x = 0; x < 7; x++) { var inS = x < W && y < H && !(L && x >= W - cw && y < ch); o += '<rect x="' + x * S + '" y="' + y * S + '" width="' + S + '" height="' + S + '" fill="' + (inS ? '#CFE3F7' : '#fff') + '" stroke="#C9B99A" stroke-width="1"/>'; }
      var pts = L ? [[0, 0], [W - cw, 0], [W - cw, ch], [W, ch], [W, H], [0, H]] : [[0, 0], [W, 0], [W, H], [0, H]];
      o += '<polygon points="' + pts.map(function (p) { return p[0] * S + ',' + p[1] * S; }).join(' ') + '" fill="none" stroke="#2E86C1" stroke-width="3.5"/></svg>';
      items.push('<div class="k-ar1">' + o + '<div class="k-eq">المساحة = ' + P.box('14mm') + ' مربّعًا · المحيط = ' + P.box('14mm') + ' سم</div></div>');
      ans.push('المساحة ' + N(W * H - cw * ch) + '، المحيط ' + N(2 * (W + H)));
    }
    return { html: '<div class="k-areas">' + items.join('') + '</div><div class="k-note">كلُّ مربّعٍ صغيرٍ ضلعُه ١ سم. المساحةُ: عددُ المربّعاتِ داخلَ الشكل. المحيطُ: طولُ الخطِّ الأزرقِ حولَه.</div>', ans: ansList(ans) };
  };
  /* ── letters & words ── */
  A.letterpos = function (a) {
    return { html: rows(a.items.map(function (x) { return '<div class="k-lp">' + (x[2] ? ico(x[2], { size: '15mm' }) : '') + '<b class="w">' + esc(x[0]) + '</b><span class="tg">الحرف: <b>' + x[1] + '</b></span><span class="k-angc"><span>أوّل</span><span>وسط</span><span>آخر</span></span></div>'; })),
      ans: ansList(a.items.map(function (x) { var w = Array.from(P.bare(x[0])), i = w.indexOf(x[1]); return i === 0 ? 'أوّل' : i === w.length - 1 ? 'آخر' : 'وسط'; })) };
  };
  A.missletter = function (a) {
    return { html: rows(a.items.map(function (x) { var w = Array.from(x[0]), i = x[1]; return '<div class="k-lp">' + (x[3] ? ico(x[3], { size: '15mm' }) : '') + '<b class="w">' + w.map(function (c, j) { return j === i ? '<span class="gapc"></span>' : c; }).join('') + '</b><span class="k-angc">' + x[2].map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</span></div>'; })),
      ans: ansList(a.items.map(function (x) { return Array.from(x[0])[x[1]] + ' (' + esc(x[0]) + ')'; })) };
  };
  A.joinletters = function (a) {
    return { html: rows(a.items.map(function (x) { return '<div class="k-lp">' + (x[1] ? ico(x[1], { size: '15mm' }) : '') + '<span class="k-sep">' + Array.from(x[0]).map(function (c) { return '<b>' + c + '</b>'; }).join('<i>+</i>') + '</span><span class="k-eq">= ' + P.box('40mm') + '</span></div>'; })), ans: ansList(a.items.map(function (x) { return esc(x[0]); })) };
  };
  A.wordpic = function (a, C) { return A.match({ L: a.ids.map(function (id) { return { h: '<b class="k-word">' + esc(IC.by[id].v) + '</b>' }; }), R: a.ids.map(function (id) { return { ic: id }; }), big: true }, C); };
  A.scramble = function (a, C) {
    var R = C.R;
    return { html: rows(a.items.map(function (x) { var L = Array.from(P.bare(x[0])), s = sh(R, L); var t = 0; while (s.join('') === L.join('') && t++ < 10) s = sh(R, L); return '<div class="k-lp">' + (x[1] ? ico(x[1], { size: '15mm' }) : '') + (x[2] ? '<span class="tg">' + esc(x[2]) + '</span>' : '') + '<span class="k-tiles">' + s.map(function (c) { return '<b>' + c + '</b>'; }).join('') + '</span><span class="k-eq">' + P.box('42mm') + '</span></div>'; })),
      ans: ansList(a.items.map(function (x) { return esc(x[0]); })) };
  };
  A.xword = function (a, C) {
    var list = a.words.map(function (w) { return typeof w === 'string' ? { w: IC.by[w].ar, ic: w } : w; });
    var x = P.crossword(C.seed, list, a.maxN || 11), cm = Math.min(a.cm || 13, Math.floor(160 / Math.max(x.W, x.H)));
    var across = x.placed.filter(function (p) { return !p.d; }).sort(function (p, q) { return p.no - q.no; }), down = x.placed.filter(function (p) { return p.d; }).sort(function (p, q) { return p.no - q.no; });
    var clue = function (p) { return '<div><b>' + N(p.no) + '</b> ' + (p.ic ? ico(p.ic, { size: '11mm' }) : esc(p.clue)) + ' <small>(' + N(p.L.length) + ')</small></div>'; };
    return { html: '<div class="k-xwg">' + P.crosswordHTML(x, false, cm) + '</div><div class="k-xcl"><div><h4>⬅️ أفقيًّا</h4>' + across.map(clue).join('') + '</div><div><h4>⬇️ عموديًّا</h4>' + down.map(clue).join('') + '</div></div>',
      ans: '<div class="ansbox">' + P.crosswordHTML(x, true, Math.min(5, Math.floor(56 / Math.max(x.W, x.H)))) + '</div>' };
  };
  var HAR = { 'َ': 'فتحة', 'ُ': 'ضمّة', 'ِ': 'كسرة', 'ْ': 'سكون' };
  A.harakat = function (a) {
    return { html: rows(a.items.map(function (x) { var w = x[0]; return '<div class="k-lp"><b class="w v">' + esc(w) + '</b><span class="tg">حركةُ الحرف «' + x[1] + '»</span><span class="k-angc"><span>فتحة</span><span>ضمّة</span><span>كسرة</span>' + (a.sukun ? '<span>سكون</span>' : '') + '</span></div>'; })),
      ans: ansList(a.items.map(function (x) { var w = Array.from(x[0]), i = w.indexOf(x[1]); if (i < 0) throw new Error('harakat ' + x[0]); var k = 1; while (w[i + k] === 'ّ') k++; var h = HAR[w[i + k]]; if (!h) throw new Error('harakat? ' + x[0]); return h; })) };
  };
  A.ladder = function (a) {
    var o = '<div class="k-lads c' + a.ladders.length + '">' + a.ladders.map(function (L) {
      return '<div class="k-lad">' + L.map(function (st, i) { var w = Array.from(st[0]); return '<div class="rung"><span class="k-tiles">' + w.map(function (c) { return (i === 0 || i === L.length - 1) ? '<b>' + c + '</b>' : '<b class="e"></b>'; }).join('') + '</span><small>' + esc(st[1] || '') + '</small></div>'; }).join('') + '</div>';
    }).join('') + '</div>';
    a.ladders.forEach(function (L) { for (var i = 1; i < L.length; i++) { var x = Array.from(L[i - 1][0]), y = Array.from(L[i][0]), d = 0; if (x.length !== y.length) throw new Error('ladder len'); x.forEach(function (c, j) { if (c !== y[j]) d++; }); if (d !== 1) throw new Error('ladder step ' + L[i][0]); } });
    return { html: o + '<div class="k-note">في كلِّ درجةٍ نغيّرُ حرفًا واحدًا فقط. استعنْ بالتلميحِ الصغيرِ تحت الدرجة.</div>', ans: a.ladders.map(function (L) { return L.map(function (s) { return s[0]; }).join(' ← '); }).join(' · ') };
  };
  A.hiddenword = function (a) {
    a.items.forEach(function (x) { if (P.bare(x[0]).replace(/[\s،.؟!«»]/g, '').indexOf(x[1]) < 0) throw new Error('hidden word ' + x[1]); });
    return { html: rows(a.items.map(function (x) { return '<div class="k-hw"><p>' + esc(x[0]) + '</p><span class="tg">' + (x[2] ? esc(x[2]) : '') + '</span>' + P.box('30mm') + '</div>'; })), ans: ansList(a.items.map(function (x) { return x[1]; })) };
  };
  A.ordersent = function (a, C) {
    var R = C.R;
    return { html: rows(a.items.map(function (s) { var w = s.split(' '), x = sh(R, w); if (x.join(' ') === s) x.reverse(); return '<div class="k-os"><span class="k-tiles wd">' + x.map(function (c) { return '<b>' + esc(c) + '</b>'; }).join('') + '</span>' + wline(1) + '</div>'; })), ans: ansList(a.items.map(esc)) };
  };
  A.asma = function (a) {
    var L = (window.DHAKA_ASMA || []).slice(a.from || 0, (a.from || 0) + 9);
    if (L.length < 9) throw new Error('asma data');
    return { html: '<div class="k-asma">' + L.map(function (x, i) { return '<div><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div>'; }).join('') + '</div><div class="k-fold">✋ احفظِ الأسماءَ التسعة، ثمّ غطِّها واكتبْها من ذاكرتك</div><div class="k-asmab">' + L.map(function () { return '<i></i>'; }).join('') + '</div>', ans: L.map(function (x) { return x[0]; }).join('، ') };
  };
  A.lineart = function (a) {
    return { html: '<div class="k-lineart">' + a.ids.map(function (id) { return '<div>' + ico(id, { size: '52mm', line: true }) + '<b>' + esc(IC.by[id].v) + '</b><span class="k-wl"></span></div>'; }).join('') + '</div>', ans: null };
  };

  /* ════════════ PAGE BUILDING ════════════ */
  function renderAct(a, seedKey) {
    var C = { seed: a.seed || hashSeed(seedKey), sec: null };
    C.R = P.rng(C.seed);
    var f = A[a.t]; if (!f) throw new Error('no activity type ' + a.t);
    return f(a, C);
  }
  var reminderNo = 0;
  function actPage(sec, a, k, si) {
    var id = 'a-' + sec.key + '-' + k, r;
    try { r = renderAct(a, CFG.slug + '|' + sec.key + '|' + k); }
    catch (e) { errors.push(id + ': ' + e.message); r = { html: '<div class="k-err">⚠️ ' + esc(e.message) + '</div>', ans: null }; }
    var multi = r.pages || [{ html: r.html }];
    multi.forEach(function (m, j) {
      var hero = a.hero || sec.hero, title = (j && m.title) || a.title, hint = (j && m.hint) || a.hint || '';
      var lvl = a.lvl || 1, stars = '★★★'.slice(0, lvl) + '<i>' + '★★★'.slice(lvl) + '</i>';
      var ic = a.ic ? '<span class="ki">' + a.ic + '</span>' : '';
      pg('kact white', '<div class="run"><span>' + esc(T(CFG.title)) + '</span><b>' + esc(sec.title) + '</b></div>' +
        '<div class="khead"><span class="lvl l' + lvl + '">' + stars + '</span><h2>' + ic + esc(title) + '</h2><span class="buddy" style="--hc:' + (COLH[hero] || '#7A6A58') + '">' + (GIRLS.indexOf(hero) > -1 ? 'تلعبُ معك' : 'يلعبُ معك') + ': <b>' + esc(hero) + '</b></span></div>' +
        (hint ? '<div class="hint">' + safe(hint) + '</div>' : '') +
        '<div class="kbody"><div class="kin">' + m.html + '</div></div>' +
        '<div class="kfoot"><span class="tried"><i></i>حاولتُ بنفسي</span><span class="rem">' + REM[(reminderNo++) % REM.length] + '</span></div>',
        { vars: vars(sec.color), anchor: j ? null : id, sec: sec, title: a.title, lvl: lvl });
    });
    if (r.ans) answers.push({ sec: sec, id: id, title: a.title, html: r.ans });
  }
  function evHTML(e) {
    if (!e) return '';
    if (e.k === 'ayah') { var v = AY[e.id]; if (!v) { errors.push('ayah ' + e.id); return ''; } return v.text ? '<div class="txt ay">' + esc(v.text) + '</div><div class="src">' + esc(v.ref) + '</div>' + (e.ex ? '<div class="ex">' + esc(e.ex) + '</div>' : '') : '<div class="txt">' + esc(v.meaning) + '</div><div class="src">' + esc(v.ref) + '</div>'; }
    return '<div class="txt">' + esc(e.t) + '</div><div class="src">' + esc(e.src) + '</div>' + (e.ex ? '<div class="ex">' + esc(e.ex) + '</div>' : '');
  }
  function opener(sec) {
    var story = sec.story.map(function (l) {
      if (typeof l === 'string') return '<p>' + esc(l) + '</p>';
      return '<p><b style="color:' + (COLH[l[0]] || '#5A4A3A') + '">' + esc(l[0]) + ':</b> «' + esc(l[1]) + '»</p>';
    }).join('');
    pg('kop', '<div class="kop-art">' + img(sec.img, 'op') + '</div><div class="kop-body"><div class="pills"><span class="partno">القسم ' + N(sec.no) + '</span><span class="partno alt">' + esc(sec.skill) + '</span><span class="partno alt">' + N(sec.acts.length) + ' صفحة</span></div><h2>' + esc(sec.title) + '</h2><div class="tag">' + esc(sec.tag) + '</div>' +
      '<div class="kop-cols"><div class="kop-story"><b class="h">📖 حكايةُ التحدّي</b>' + story + '</div><div class="kop-pause"><b class="h">🌿 وقفة</b>' + evHTML(sec.pause) + '</div></div></div>',
      { vars: vars(sec.color), anchor: 'sec-' + sec.key, sec: sec, fit: true });
  }
  function canDo(sec) {
    var list = sec.acts.map(function (a, i) { return '<div class="cd"><span class="st">☆</span><span class="t">' + esc(a.title) + '</span><span class="lv">' + '★'.repeat(a.lvl || 1) + '</span></div>'; }).join('');
    pg('kcan white', '<div class="run"><span>' + esc(T(CFG.title)) + '</span><b>' + esc(sec.title) + '</b></div><h2>⭐ أنا أستطيع!</h2><div class="hint">لوّنْ نجمةً أمامَ كلِِّ صفحةٍ أنهيتَها في قسم «' + esc(sec.title) + '».</div>' +
      '<div class="kcan-list c' + (sec.acts.length > 8 ? 2 : 1) + '">' + list + '</div>' +
      '<div class="kcan-box"><b>✍️ ماذا تعلّمتُ في هذا القسم؟</b><i></i><i></i></div><div class="kcan-box"><b>💪 أصعبُ صفحةٍ كانت… وكيف حللتُها؟</b><i></i></div>' +
      '<div class="kcan-dua"><b>🤲 دعاء</b><p>«اللهمّ انفعْني بما علّمتَني، وعلِّمْني ما ينفعُني، وزِدْني علمًا»</p><small>رواه الترمذيّ (٣٥٩٩) وابن ماجه (٢٥١)، وصحّحه الألباني</small></div>',
      { vars: vars(sec.color), sec: sec });
  }

  /* ── front matter (same look as book2's) ── */
  function frontMatter(F) {
    var LETF = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي', 'ك', 'ل', 'م', 'ن', 'س', 'ع'], k = 0;
    var BISM = 'بِسمِ اللهِ الرَّحمٰنِ الرَّحيم', TITLE = esc(T(CFG.title));
    function fp(cls, inner, sec, o) {
      var side = k % 2 ? 'r' : 'l', n = LETF[k++] || ''; o = o || {}; o.nonum = true;
      pg('fm ' + cls + ' s' + side, '<div class="fm-tab">' + TITLE + '</div><div class="fm-card">' + inner + '</div><div class="fm-foot"><span class="fm-no">' + n + '</span><span class="fm-sec">' + esc(sec || '') + '</span>' + (CFG.logo ? '<span class="fm-logo"><img src="' + CFG.logo + '" alt="">' + esc(T(CFG.brand)) + '</span>' : '') + '</div>', o);
    }
    pg('fm fm-belong', '<div class="fm-card"><div class="bism">' + BISM + '</div><h1>' + TITLE + '</h1><div class="fm-pill">' + esc(F.ages) + '</div><div class="fm-tim">' + img(CFG.titleImg.file, 'ttl', CFG.titleImg.dir) + '</div><div class="fm-bh">' + esc(F.belongs.h) + '</div><div class="fm-line"><b>' + esc(F.belongs.name) + '</b><i></i></div><div class="fm-line"><b>' + esc(F.belongs.cls) + '</b><i></i></div></div>', { nonum: true });
    var I = F.imprint;
    pg('fm fm-imp white', '<div class="fm-impin">' + (CFG.logo ? '<img class="fm-implogo" src="' + CFG.logo + '" alt="">' : '') + '<div class="fm-impname">' + esc(T(CFG.brand)) + '</div><p>' + esc(I.about) + '</p>' + I.lines.map(function (l) { return '<p class="sm">' + esc(l) + '</p>'; }).join('') + '<p class="sm">' + esc(I.contact) + '</p><p class="site">' + esc(I.site) + '</p><p class="sm">' + esc(I.rights) + '</p><p class="sm it">' + esc(I.note) + '</p></div>', { nonum: true });
    fp('toc', '<h2 class="fm-h">المحتويات</h2><div id="tocRows"></div>', 'المحتويات');
    var Ab = F.about;
    fp('fm-about', '<h2 class="fm-h teal">' + esc(Ab.h) + '</h2><div class="fm-box pink"><h3>' + esc(Ab.vision.h) + '</h3><p>' + esc(Ab.vision.t) + '</p></div><div class="fm-box cream"><h3>' + esc(Ab.goal.h) + '</h3><p>' + esc(Ab.goal.t) + '</p></div><div class="fm-box mint"><h3>' + esc(Ab.aims.h) + '</h3><p>' + esc(Ab.aims.lead) + '</p><ol>' + Ab.aims.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>', Ab.h);
    var V = F.values;
    fp('fm-values', '<div class="fm-ayah"><div class="a">' + esc(V.ayah.t) + '</div><div class="r">' + esc(V.ayah.ref) + '</div><p>' + esc(V.ayah.ex) + '</p></div><h3 class="fm-h3">' + esc(V.h) + '</h3><div class="fm-vals"><div class="c">' + esc(V.center) + '</div>' + V.list.map(function (v, i) { return '<div class="v v' + i + '"><b>' + esc(v[0]) + '</b><small>' + esc(v[1]) + '</small></div>'; }).join('') + '</div>' +
      '<div class="fm-areas"><h3>' + esc(V.areasH) + '</h3><div class="g">' + CFG.sections.map(function (s) { return '<div class="ar" style="--ac:' + s.color + '"><b>' + esc(s.title) + '</b><span>' + s.icon + '</span><small>' + esc(s.skill) + '</small></div>'; }).join('') + '</div></div>' +
      '<div class="fm-corners"><h3>' + esc(V.cornersH) + '</h3><div class="g">' + V.corners.map(function (c) { return '<div class="cn' + (c[3] ? ' on' : '') + '" style="--cc:' + c[2] + '"><span>' + c[0] + '</span><b>' + esc(c[1]) + '</b></div>'; }).join('') + '</div><p>' + esc(V.cornersNote) + '</p></div>', Ab.h);
    var W = F.why;
    function sec(x) { return '<h4 class="fm-h4">' + esc(x.h) + '</h4>' + (x.ev ? '<div class="fm-ev' + (x.ev.ayah ? ' ay' : '') + '"><div class="t">' + esc(x.ev.t) + '</div><div class="r">' + esc(x.ev.ref) + '</div></div>' : '') + x.p.map(function (q) { return '<p class="fm-p">' + esc(q) + '</p>'; }).join(''); }
    fp('fm-why', '<h2 class="fm-h">' + esc(W.h) + '</h2><div class="fm-aims"><h3>' + esc(W.aimsH) + '</h3>' + W.aims.map(function (a, i) { return '<div class="ai ai' + i + '"><span>' + N(i + 1) + '</span><p>' + esc(a) + '</p></div>'; }).join('') + '</div>' + W.sections.slice(0, 2).map(sec).join(''), W.h);
    fp('fm-why2', W.sections.slice(2).map(sec).join(''), W.h);
    var B = F.book;
    fp('fm-book', '<h2 class="fm-h">' + esc(B.h) + '</h2><div class="bism sm">' + BISM + '</div>' + B.p.map(function (q) { return '<p class="fm-p">' + q + '</p>'; }).join('') + '<div class="fm-tips"><div class="bk"><span>' + esc(B.tipsH) + '</span></div><div class="rib">' + B.tips.map(function (t, i) { return '<div class="t t' + i + '">' + esc(t) + '</div>'; }).join('') + '</div></div><p class="fm-note">' + esc(B.note) + '</p>', B.h);
    // how to use (the legend of the activity pages)
    var U = F.use;
    fp('fm-use', '<h2 class="fm-h">' + esc(U.h) + '</h2><div class="k-use">' + U.rows.map(function (r) { return '<div class="u"><span class="s">' + r[0] + '</span><div><b>' + esc(r[1]) + '</b><p>' + esc(r[2]) + '</p></div></div>'; }).join('') + '</div><p class="fm-note">' + esc(U.note) + '</p>', U.h);
    // skills table (one row per section)
    var rowsS = CFG.sections.map(function (s) {
      var cnt = { 1: 0, 2: 0, 3: 0 }; s.acts.forEach(function (a) { cnt[a.lvl || 1]++; });
      return '<tr><td class="l"><small>القسم ' + N(s.no) + ' · ' + esc(s.hero) + '</small><b>' + s.icon + ' ' + esc(s.title) + '</b></td><td><b>' + esc(s.skill) + '</b><ul>' + s.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></td><td class="kw"><span>' + N(s.acts.length) + ' صفحة</span><span>★ ' + N(cnt[1]) + ' · ★★ ' + N(cnt[2]) + ' · ★★★ ' + N(cnt[3]) + '</span></td></tr>';
    });
    fp('fm-obj', '<h2 class="fm-h">' + esc(F.objH) + '</h2><table class="fm-tbl"><thead><tr><th>القسم</th><th>المهارةُ والهدف</th><th>الصفحات</th></tr></thead><tbody>' + rowsS.join('') + '</tbody></table>', F.objH);
    var L = F.letter;
    pg('fm fm-letter', '<div class="fm-lt"><p class="hi">' + esc(L.hi) + '</p>' + L.p.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '<p>' + esc(L.sign) + '</p><div class="who">' + L.who.map(function (w, i) { return (i ? '<i>·</i>' : '') + '<b style="color:' + COLH[w] + '">' + esc(w) + '</b>'; }).join('') + '</div></div><div class="fm-say">' + L.say.map(function (x, i) { return '<div class="b b' + i + '"><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</div>'; }).join('') + '</div><div class="fm-limg">' + img(L.img.file, 'lt', L.img.dir) + '</div>', { nonum: true });
    var Wd = F.words;
    pg('fm fm-words', '<div class="fm-card"><div class="fm-wh">' + esc(Wd.h) + '</div><p class="fm-wl">' + esc(Wd.lead) + '</p>' + Wd.rows.map(function (r) { return '<div class="wq"><span class="av" style="--ac:' + COLH[r[0]] + '">' + esc(r[0].charAt(0)) + '</span><div class="q">' + esc(r[1]) + '</div></div><div class="wa"><div class="ar">' + esc(r[2]) + '</div><div class="mn">' + esc(r[3]) + '</div></div>'; }).join('') + '</div>', { nonum: true });
  }

  function front() {
    if (!PRINT) pg('cover', '<div class="art">' + img(CFG.coverImg, 'cov') + '</div><div class="ttl"><div class="kick">' + esc(T(CFG.kicker)) + '</div><h1>' + esc(T(CFG.title)) + '</h1><div class="orn"></div><div class="sub">' + esc(T(CFG.sub)) + '</div><div class="brand">🌙 ' + esc(T(CFG.brand)) + '</div></div>', { nonum: true });
    frontMatter(window.DHAKA_FM(CFG));
  }
  function body() {
    CFG.sections.forEach(function (s, i) {
      s.no = i + 1;
      if (ONLY && ONLY !== s.key) return;
      secs.push(s); opener(s); s.acts.forEach(function (a, k) { actPage(s, a, k, i); }); canDo(s);
    });
    if (!ONLY || ONLY === 'fin') {
      var fin = { key: 'fin', title: 'تحدّي الأبطال', hero: CFG.finale.hero, color: '#C9962A', acts: CFG.finale.acts };
      pg('kfin', '<div class="kop-art">' + img(CFG.finale.img || CFG.coverImg, 'op') + '</div><div class="kop-body"><div class="pills"><span class="partno">الختام</span></div><h2>🏆 تحدّي الأبطال</h2><div class="tag">' + esc(CFG.finale.tag) + '</div><div class="kop-story wide"><b class="h">📖 قبلَ أن تبدأ</b>' + CFG.finale.story.map(function (l) { return typeof l === 'string' ? '<p>' + esc(l) + '</p>' : '<p><b style="color:' + COLH[l[0]] + '">' + esc(l[0]) + ':</b> «' + esc(l[1]) + '»</p>'; }).join('') + '</div></div>', { vars: vars(fin.color), anchor: 'sec-fin', fit: true });
      fin.acts.forEach(function (a, k) { actPage(fin, a, k, 99); });
    }
  }
  function back() {
    pg('ans white', '<h2 class="kans-h">🔑 الحلول</h2><div class="kans-note">للوالدين: الحلولُ هنا لتراجعوا مع الطفلِ بعدَ أن يحاول. «أنا أمين»: لا ننظرُ قبلَ أن نحاول!</div><div class="kflow"></div>', { anchor: 'answers', ans: true });
    CFG.certs.forEach(function (c, k) {
      var corner = '<svg viewBox="0 0 60 60"><path d="M30 2 L36 24 L58 30 L36 36 L30 58 L24 36 L2 30 L24 24 Z" fill="#E2B04A" stroke="#7A4E0A" stroke-width="1.5"/><path d="M30 14 L33 27 L46 30 L33 33 L30 46 L27 33 L14 30 L27 27 Z" fill="#FFF3C8" stroke="#7A4E0A" stroke-width="1"/><circle cx="30" cy="30" r="4" fill="#7A4E0A"/></svg>';
      pg('cert2 ' + c.cls, '<div class="cframe"><div class="cin">' + ['tl', 'tr', 'bl', 'br'].map(function (q) { return '<span class="cc ' + q + '">' + corner + '</span>'; }).join('') +
        '<div class="carch">' + img(c.img, 'cert', SHR) + '</div><div class="cbism">بِسمِ اللهِ الرَّحمٰنِ الرَّحيم</div><h2>' + esc(c.title) + '</h2><div class="csub">' + esc(c.sub) + '</div><div class="cto">' + esc(c.to) + '</div><div class="cname"></div><p>' + esc(c.text) + '</p>' +
        '<div class="cayah">' + evCert() + '</div><div class="cstars">★ ★ ★ ★ ★</div><div class="cfoot"><span>التاريخ</span><div class="cseal"><b>☾</b>' + c.seal + '</div><span>توقيعُ وليِّ الأمر</span></div></div></div>', { anchor: k === 0 ? 'cert' : null, nonum: true });
    });
    function evCert() { var v = AY[CFG.certAyah]; if (!v) { errors.push('cert ayah'); return ''; } return esc(v.text) + '<small>' + esc(v.ref) + '</small>'; }
    var S = window.DHAKA_SERIES || [];
    pg('kser white', '<h2>📚 كتبُ سلسلة «أنشطةُ ذكاءٍ ومهارات»</h2><div class="hint">سبعةُ كتبٍ في ثلاثةِ مستويات، كلُّها مجّانيّةٌ للطباعة في مكتبة tarbiyahkids.uk</div><div class="kser">' + S.map(function (b) { return '<div class="sb' + (b.n === CFG.num ? ' on' : '') + '" style="--ac:' + b.color + '"><span class="n">' + N(b.n) + '</span><div><b>' + esc(b.title) + '</b><small>' + esc(b.ages) + ' · ' + esc(b.skill) + '</small></div></div>'; }).join('') + '</div>' +
      (CFG.companions ? '<h3 class="kser-h">✏️ كتبٌ مرافقة (للتتبّعِ والتلوين)</h3><div class="kser comp">' + CFG.companions.map(function (c) { return '<div class="sb" style="--ac:#7A6A58"><span class="n">📄</span><div><b>' + esc(c[0]) + '</b><small>' + esc(c[1]) + '</small></div></div>'; }).join('') + '</div>' : ''), { nonum: false });
    if (!PRINT) pg('back', '<h2>' + esc(T(CFG.title)) + '</h2><p>' + esc(T(CFG.blurb)) + '</p><div class="grid">' + CFG.backImgs.map(function (f) { return '<div class="scene">' + img(f, 'bk') + '</div>'; }).join('') + '</div><ul>' + CFG.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul><div class="site">tarbiyahkids.uk</div>', { nonum: true });
  }

  /* printer's wrap cover */
  function wrap(nPages) {
    var spine = Math.max(.06, nPages * .002252), w = 8.5 * 2 + spine + .25, h = 11.25;
    stl.textContent = '@page{size:' + w.toFixed(3) + 'in ' + h + 'in;margin:0}';
    var fr = '<div dir="rtl" style="width:8.625in;height:100%;display:flex;flex-direction:column;background:#0F3B33;color:#fff"><div style="height:62%">' + img(CFG.coverImg, 'cov') + '</div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6mm .8in .55in"><div style="font:800 13pt/1.6 Tajawal;color:#F5CC5A">' + esc(T(CFG.kicker)) + '</div><h1 style="font:700 50pt/1.75 Amiri;margin:0;color:#FFF3C8">' + esc(T(CFG.title)) + '</h1><div style="font:700 15pt/1.7 Tajawal;color:#E6F4EF;max-width:6.4in">' + esc(T(CFG.sub)) + '</div></div></div>';
    var bk = '<div dir="rtl" style="width:8.625in;height:100%;background:#0F3B33;color:#EAF5F1;padding:.7in .75in;box-sizing:border-box;display:flex;flex-direction:column"><h2 style="font:700 26pt/1.75 Amiri;color:#FFF3C8;text-align:center;margin:0 0 4mm">' + esc(T(CFG.title)) + '</h2><p style="font:600 12.5pt/1.9 Tajawal">' + esc(T(CFG.blurb)) + '</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">' + CFG.backImgs.map(function (f) { return '<div style="border-radius:3mm;overflow:hidden;height:2.2in">' + img(f, 'bk') + '</div>'; }).join('') + '</div><div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end"><b style="font:900 13pt Tajawal;color:#F5CC5A">tarbiyahkids.uk</b><div style="width:2in;height:1.2in;background:#fff;border-radius:2mm;color:#999;font:700 8pt Tajawal;display:grid;place-items:center">barcode area</div></div></div>';
    var sp = '<div style="width:' + spine.toFixed(3) + 'in;height:100%;background:#0B2E28;display:flex;align-items:center;justify-content:center"><div style="transform:rotate(90deg);white-space:nowrap;font:900 ' + Math.min(14, spine * 72 * .55).toFixed(1) + 'pt Tajawal;color:#F5CC5A">' + esc(T(CFG.title)) + ' · ' + esc(T(CFG.brand)) + '</div></div>';
    var el = document.getElementById('book'); el.style.cssText = 'display:block;padding:0';
    el.innerHTML = '<div class="pg" style="width:' + w.toFixed(3) + 'in;height:' + h + 'in;padding:0;flex-direction:row;direction:ltr">' + fr + sp + bk + '</div>';
  }

  /* ── render, fit, flow the answers, number, contents ── */
  function render() {
    var el = document.getElementById('book');
    el.innerHTML = pages.map(function (p, i) { return '<section class="pg ' + p.cls + '" data-i="' + i + '"' + (p.o.nonum ? ' data-nonum="1"' : '') + (p.o.vars ? ' style="' + p.o.vars + '"' : '') + (p.o.anchor ? ' id="' + p.o.anchor + '"' : '') + '>' + p.html + '</section>'; }).join('');
  }
  function fitAll() {
    Array.prototype.forEach.call(document.querySelectorAll('.kact .kbody'), function (b) {
      var inner = b.firstElementChild, z = 1;
      while (inner.scrollHeight * z > b.clientHeight + 1 && z > .62) { z -= .03; inner.style.zoom = z.toFixed(2); }
      if (z < 1) fits.push(b.parentNode.id || b.parentNode.dataset.i);
      if (z < .8) fits.push('SMALL:' + (b.parentNode.id || ''));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.kop .kop-cols,.kfin .kop-story'), function (b) {
      var fs = 11.6, kids = [b].concat(Array.prototype.slice.call(b.querySelectorAll('.kop-story,.kop-pause')));
      function over() { return kids.some(function (k) { return k.scrollHeight > k.clientHeight + 1; }); }
      while (over() && fs > 8.6) { fs -= .2; b.style.fontSize = fs.toFixed(1) + 'pt'; }
    });
  }
  function flowAnswers() {
    var first = document.getElementById('answers'); if (!first) return;
    var items = [], last = null;
    answers.forEach(function (a) {
      if (last !== a.sec) { items.push('<h3 class="kans-sec" style="' + vars(a.sec.color) + '">' + esc(a.sec.title) + '</h3>'); last = a.sec; }
      items.push('<div class="kans-it" style="' + vars(a.sec.color) + '"><h4><span class="pref" data-ref="' + a.id + '">ص ٨٨ · </span>' + esc(a.title) + '</h4><div class="b">' + a.html + '</div></div>');
    });
    var page = first, flow = page.querySelector('.kflow');
    items.forEach(function (h) {
      var t = document.createElement('div'); t.innerHTML = h; var node = t.firstChild; flow.appendChild(node);
      if (flow.scrollHeight > flow.clientHeight + 1 && flow.children.length > 1) {
        flow.removeChild(node);
        // a section title must not be left alone at the bottom of a page
        var lastC = flow.lastElementChild, carry = lastC && lastC.classList.contains('kans-sec') ? lastC : null; if (carry) flow.removeChild(carry);
        var np = document.createElement('section'); np.className = 'pg ans white'; np.innerHTML = '<div class="kflow"></div>'; page.parentNode.insertBefore(np, page.nextSibling); page = np; flow = np.querySelector('.kflow');
        if (carry) flow.appendChild(carry); flow.appendChild(node);
      }
    });
    // second pass: late layout changes (wrapping, svg sizes) can still push a page over — move items forward
    for (var guard = 0; guard < 400; guard++) {
      var pgs = Array.prototype.slice.call(document.querySelectorAll('.pg.ans')), moved = false;
      for (var i = 0; i < pgs.length; i++) {
        var f = pgs[i].querySelector('.kflow');
        if (f.scrollHeight > f.clientHeight + 1 && f.children.length > 1) {
          var nx = pgs[i + 1];
          if (!nx) { nx = document.createElement('section'); nx.className = 'pg ans white'; nx.innerHTML = '<div class="kflow"></div>'; pgs[i].parentNode.insertBefore(nx, pgs[i].nextSibling); }
          var nf = nx.querySelector('.kflow'); nf.insertBefore(f.lastElementChild, nf.firstChild); moved = true; break;
        }
      }
      if (!moved) break;
    }
  }
  function numberAndToc() {
    var el = document.getElementById('book'), no = 0, num = {};
    Array.prototype.forEach.call(el.children, function (s) {
      if (s.dataset.nonum) return; no++; var d = document.createElement('div'); d.className = 'num'; d.innerHTML = '<i>' + N(no) + '</i>'; s.appendChild(d); if (s.id) num[s.id] = no;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ref]'), function (x) { var n = num[x.dataset.ref]; x.textContent = n ? 'ص ' + N(n) + ' · ' : ''; });
    var rowsT = secs.map(function (s) { return '<div class="row" style="' + vars(s.color) + '"><span class="dot"></span><span class="t">القسم ' + N(s.no) + ': ' + esc(s.title) + '<small>' + esc(s.skill) + ' · ' + esc(s.tag) + '</small></span><span class="p">' + N(num['sec-' + s.key] || '') + '</span></div>'; });
    if (num['sec-fin']) rowsT.push('<div class="row" style="--pc:#C9962A"><span class="dot"></span><span class="t">🏆 تحدّي الأبطال</span><span class="p">' + N(num['sec-fin']) + '</span></div>');
    rowsT.push('<div class="row" style="--pc:#7A6A58"><span class="dot"></span><span class="t">🔑 الحلول</span><span class="p">' + N(num.answers || '') + '</span></div>');
    var cert = document.getElementById('cert'), cn = '';
    if (cert) { var prev = cert.previousElementSibling; while (prev && prev.dataset.nonum) prev = prev.previousElementSibling; cn = prev ? (+String(prev.querySelector('.num i').textContent).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }) + 1) : ''; }
    rowsT.push('<div class="row" style="--pc:#C9962A"><span class="dot"></span><span class="t">🎖️ الشهادتان</span><span class="p">' + N(cn) + '</span></div>');
    var tr = document.getElementById('tocRows'); if (tr) tr.innerHTML = rowsT.join('');
    return el.children.length;
  }
  function toolbar(n) {
    var tb = document.createElement('div'); tb.className = 'tb';
    function link(k, v) { var u = new URLSearchParams(location.search); if (v == null) u.delete(k); else u.set(k, v); return '?' + u.toString(); }
    tb.innerHTML = '<button class="main" onclick="print()">🖨️ احفظ PDF / اطبع</button><button onclick="location.search=\'' + link('size', PRINT ? null : 'print') + '\'">' + (PRINT ? 'A4' : '8.5×11 in (print)') + '</button>' + (PRINT ? '<button onclick="location.search=\'' + link('cover', 'wrap') + '\'">غلاف المطبعة</button>' : '') +
      '<select onchange="location.search=this.value"><option value="' + link('part', null) + '">الكتاب كاملًا</option>' + CFG.sections.map(function (s) { return '<option value="' + link('part', s.key) + '"' + (ONLY === s.key ? ' selected' : '') + '>' + esc(s.title) + '</option>'; }).join('') + '<option value="' + link('part', 'fin') + '"' + (ONLY === 'fin' ? ' selected' : '') + '>تحدّي الأبطال</option></select><span class="info">' + N(n) + ' صفحة</span>';
    document.body.insertBefore(tb, document.body.firstChild);
  }
  function go() {
    if (Q.get('cover') === 'wrap') { front(); body(); back(); wrap(pages.filter(function (p) { return !/cover|back/.test(p.cls); }).length + Math.ceil(answers.length / 8)); var l0 = document.getElementById('loading'); if (l0) l0.remove(); window.BOOK_READY = true; return; }
    front(); body(); back(); render();
    var done = function () { fitAll(); flowAnswers(); var n = numberAndToc(); toolbar(n); var l = document.getElementById('loading'); if (l) l.remove(); window.BOOK_READY = true; window.BOOK_PAGES = n; };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(done, 80); }); else setTimeout(done, 600);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
