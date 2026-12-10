/* ═══ activity-book.js — the «رسمٌ وتلوين» activity-book engine ═══
   Builds a print-ready colouring / drawing book from window.RASM_BOOK (a book's data file),
   in the house look of book2.js (cover, 13-page front matter, part openers, answers,
   the two certificates, back cover, printer's wrap cover) — book2.css is reused for that
   look; activity-book.css adds the activity page types. book2.js itself is not used.
   Pictures: every slot shows <art>/<file> when it exists, otherwise a labelled dashed
   placeholder. Shapes, dots, grids, hollow letters, patterns … are drawn by rasm-draw.js.
   URL options:
     ?size=print      8.5×11 in trim + 0.125 in bleed (default: A4 for home printing)
     ?cover=wrap      the printer's cover (back + spine + front) as one sheet
     ?part=<key>      one section only
     ?verso=draw|blank|none   what goes on the back of each colouring page
                      (default: none on A4 — print single-sided — and draw on the printer edition) */
(function () {
  'use strict';
  var Q = new URLSearchParams(location.search);
  var PRINT = Q.get('size') === 'print' || Q.get('size') === 'kdp';
  var ONLY = Q.get('part');
  var VERSO = Q.get('verso') || (PRINT ? 'draw' : 'none');
  var B = window.RASM_PREP(window.RASM_BOOK), D = window.RASMDRAW, SER = window.RASM_SERIES, AY = window.RASM_AYAT || {};
  var ART = B.art, SART = B.seriesArt || 'art/rasm/';
  document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
  if (PRINT) document.documentElement.classList.add('kdp');
  var st = document.createElement('style');
  st.textContent = '@page{size:' + (PRINT ? '8.625in 11.25in' : '210mm 297mm') + ';margin:0}';
  document.head.appendChild(st);

  var N = D.N;
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function safe(s) { return String(s || '').replace(/<(?!\/?b>)[^>]*>/g, ''); }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function m(c) { return Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k); } return '#' + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1); }
  function vars(c) { return '--pc:' + c + ';--pcd:' + shade(c, -.35) + ';--pcl:' + shade(c, .86); }
  var TITLE = esc(B.title), BRAND = esc(SER.brand), LV = SER.levels[B.level];
  var pages = [], answers = [];
  function pg(cls, html, o) { pages.push({ cls: cls, html: html, o: o || {} }); }

  /* ── pictures ── */
  var ARS = { p: 3 / 4, l: 4 / 3, s: 1, w: 3 / 2 };
  var DEF_AR = { color: 'p', cbn: 'p', scene: 'p', design: 'p', half: 's', dots: 'p', steps: 'w', grid: 's', path: 'l', L1: 's', N2: 'l', shape: 's' };
  function arOf(P) { return ARS[P.ar || DEF_AR[P.t] || 'p']; }
  var NOTE = {
    cbn: 'صورة خطوط بمساحاتٍ كبيرة — تُوضَع دوائرُ الألوان بعد وصولها', half: 'صورة متماثلة — يغطّي الكتابُ نصفَها الأيسر', dots: 'مشهدٌ فيه مكانٌ فارغ — النقاطُ يرسمها الكتاب',
    steps: 'لوحةُ ٦ خطوات (٣×٢) — الأرقامُ يضعها الكتاب', grid: 'صورةٌ بسيطة — الشبكةُ يرسمها الكتاب', path: 'البدايةُ يمينًا والنهايةُ يسارًا — الخطُّ يرسمه الكتاب',
    scene: 'مشهدٌ ينقصه شيءٌ عن قصد', design: 'قالبٌ فارغٌ للتصميم'
  };
  function ph(file, label, note) { return '<div class="ph"><b>🖼️ ' + esc(label || 'صورة') + '</b><code>' + esc(file) + '</code>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</div>'; }
  function img(dir, file) { return '<img src="' + esc(dir + file) + '" alt="" onerror="this.remove()">'; }
  function frame(P, overlay, cls) {   /* a picture slot: fixed aspect, placeholder under the picture, overlay on top */
    var ar = arOf(P), W = 1000, H = Math.round(1000 / ar);
    return '<div class="ab-slot ' + (cls || '') + '"><div class="ab-frame" data-ar="' + ar.toFixed(4) + '">' + ph(P.img, P.cap || P.title, NOTE[P.t]) + img(ART, P.img) +
      (overlay ? '<svg class="ov" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + overlay(W, H) + '</svg>' : '') + '</div></div>';
  }
  function codeSlot(svgStr, ar, cls) { return '<div class="ab-slot ' + (cls || '') + '"><div class="ab-frame code" data-ar="' + ar.toFixed(4) + '">' + svgStr + '</div></div>'; }
  function thumb(file, label, dir) { return '<div class="ab-th">' + ph(file, label) + img(dir || ART, file) + '</div>'; }
  function refImg(r) { var P = B.byKey[r]; if (!P) throw new Error('rasm: unknown page key ' + r); return P; }

  /* ── evidence (a verse from the verified text, or a hadith / meaning with its source) ── */
  function ev(e) {
    if (!e) return '';
    if (typeof e === 'string') e = { key: e };
    var t = e.t, r = e.ref, ay = false;
    if (e.key) { var a = AY[e.key]; if (!a) throw new Error('rasm: missing verse ' + e.key); if (a.meaning) { t = a.meaning; r = a.ref; } else { t = a.text; r = a.ref; ay = true; } }
    return '<div class="ab-ev' + (ay ? ' ay' : '') + '"><div class="t">' + esc(t) + '</div><div class="r">' + esc(r) + '</div></div>';
  }

  /* ── shared bits of an activity page ── */
  var KIND = {
    color: '🖍️ لوّن', cbn: '🔢 لوّن بالأرقام', path: '〰️ خطوطي الأولى', half: '🪞 أكمِلِ النصف', dots: '🔵 صِلِ النقاط', steps: '🪜 خطوةً خطوة', scene: '🧩 أكمِلِ المشهد',
    design: '🎨 صمّمْ بنفسك', grid: '▦ ارسمْ بالشبكة', free: '💭 ارسمْ بخيالك', geo: '✨ زخرفة', calli: '✒️ لوّنِ الخطّ', L1: '🔤 حرفي', L2: '✏️ أتتبّع', N1: '🔢 رقمي', N2: '🧮 عُدَّ ولوّن', N3: '🔢 أتتبّعُ وأعُدّ',
    shape: '🔷 أشكالي', act: '🧠 نشاط', compass: '📐 بالفرجار'
  };
  function say(P, sec) {
    var h = P.hero || sec.hero || B.heroes[0], c = (SER.heroes[h] || {}).c || '#555';
    return P.say ? '<div class="ab-say" style="--hc:' + c + '"><span class="av">' + esc(h.charAt(0)) + '</span><p><b>' + esc(h) + ':</b> ' + safe(P.say) + '</p></div>' : '';
  }
  function foot() { return '<div class="ab-foot"><span class="ab-star">' + D.starBadge() + '</span><span class="ab-done">أنهيتُ الصفحة؟ لوّنْ نجمةَ الإنجاز!</span><span class="ab-name">اسمي: <i></i></span></div>'; }
  function shell(P, sec, body, o) {
    o = o || {};
    var run = '<div class="run"><span>' + TITLE + '</span><b>' + esc(sec.title) + '</b></div>';
    return run + '<div class="ab-h"><span class="ab-k">' + (o.kind || KIND[P.t] || '') + '</span><h2>' + esc(P.title) + '</h2></div>' + say(P, sec) + ev(P.ev) +
      '<div class="ab-body">' + body + '</div>' + (o.nofoot ? '' : foot());
  }
  function ask(t) { return t ? '<div class="ab-ask">' + safe(t) + '</div>' : ''; }
  function lines(n, lbl) { if (!n) return ''; var o = '<div class="ab-lines">' + (lbl ? '<b>' + esc(lbl) + '</b>' : ''); for (var i = 0; i < n; i++) o += '<i></i>'; return o + '</div>'; }
  function info(list) { return list && list.length ? '<div class="ab-info">' + list.map(function (l) { return '<p>' + safe(l) + '</p>'; }).join('') + '</div>' : ''; }
  function drawBox(lbl, cls) { return '<div class="ab-draw ' + (cls || '') + '"><span>' + esc(lbl || '✏️ ارسمْ هنا…') + '</span></div>'; }

  /* ── page types ── */
  var halfDefs = '<defs><pattern id="dg" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="2.6" fill="#B9B9B9"/></pattern></defs>';
  var TYPES = {
    color: function (P) { return frame(P) + info(P.info) + ask(P.ask) + lines(P.lines) + (P.draw ? drawBox(P.draw, 'sm') : ''); },
    cbn: function (P) {
      var key = P.key || [];
      return frame(P, function (W, H) { return D.marks(P.marks, W, H, key); }) +
        '<div class="ab-key">' + key.map(function (k) { return '<span><i style="background:' + k[2] + '">' + (k[3] ? '' : esc(k[0])) + '</i>' + (k[3] ? '' : '= ') + esc(k[1]) + '</span>'; }).join('') + '</div>' + ask(P.ask);
    },
    path: function (P) {
      return frame(P, function () { return D.pathOverlay(P.pattern || 'straight'); }) +
        '<div class="ab-prow">' + D.pathRow(P.pattern || 'straight') + D.pathRow(P.pattern || 'straight') + '</div>';
    },
    half: function (P) {
      answers.push({ sec: P.sec, w: 3, h: '<div class="ansbox"><h3>' + esc(P.title) + ' — الصورة كاملة</h3>' + thumb(P.img, P.cap || P.title) + '</div>' });
      return frame(P, function (W, H) { return halfDefs + '<rect x="0" y="0" width="' + W / 2 + '" height="' + H + '" fill="#fff"/><rect x="0" y="0" width="' + W / 2 + '" height="' + H + '" fill="url(#dg)"/><path d="M' + W / 2 + ' 0V' + H + '" stroke="#E5574A" stroke-width="5" stroke-dasharray="16 12"/>'; }) + ask(P.ask);
    },
    dots: function (P) {
      answers.push({ sec: P.sec, w: 2, h: '<div class="ansbox"><h3>' + esc(P.title) + '</h3><div style="width:40mm">' + D.dotsSVG(P.shape, true) + '</div></div>' });
      return frame(P, function (W, H) { return D.dotsOverlay(P.shape, P.box || [50, 6, 44, 40], W, H); }) + ask(P.ask);
    },
    steps: function (P) {
      return frame(P, function (W, H) { return D.stepNums(3, 2, W, H, !P.ltr); }) +
        '<div class="ab-try">' + drawBox('✏️ جرّبْ هنا (١)') + drawBox('✏️ جرّبْ هنا (٢)') + '</div>' + ask(P.ask);
    },
    scene: function (P) { return frame(P) + ask(P.ask) + lines(P.lines); },
    design: function (P) {
      return frame(P, P.phrase ? function (W, H) { var y = (P.phraseY || 18) / 100 * H; return '<text x="' + W / 2 + '" y="' + y + '" text-anchor="middle" font-family="Aref Ruqaa,Amiri,serif" font-weight="700" font-size="' + (P.phraseSize || 110) + '" fill="#fff" stroke="#111" stroke-width="4" paint-order="stroke">' + esc(P.phrase) + '</text>'; } : null) +
        '<div class="ab-motifs"><b>أفكارٌ للزخرفة:</b>' + D.motifStrip(P.motifs) + '</div>' + ask(P.ask);
    },
    grid: function (P) {
      var n = P.n || 6;
      return frame(P, function (W, H) { return D.gridLines(n, W, H, true); }, 'half') + '<div class="ab-gl">↓ انقلِ الصورةَ مربّعًا مربّعًا إلى الشبكةِ الفارغة ↓</div>' + codeSlot(D.emptyGrid(n), 1, 'half');
    },
    free: function (P) { return '<div class="ab-free">' + (P.frameLabel ? '<span>' + esc(P.frameLabel) + '</span>' : '') + '</div>' + ask(P.ask) + lines(P.lines); },
    geo: function (P) { return codeSlot(D.geoSVG(P.pat), 700 / 900) + ask(P.ask); },
    compass: function (P) {
      var o = '<div class="ab-csteps">'; for (var k = 1; k <= 6; k++) o += '<div><b>' + N(k) + '</b>' + D.compassStep(k) + '<small>' + esc(P.steps[k - 1]) + '</small></div>'; o += '</div>';
      return o + drawBox('✏️ ارسمْ نجمتَك هنا بالفرجارِ والمسطرة');
    },
    calli: function (P) {
      var fam = { ruqaa: 'Aref Ruqaa', kufi: 'Reem Kufi', naskh: 'Amiri' }[P.font || 'ruqaa'];
      var body = '<rect x="10" y="10" width="980" height="580" rx="40" fill="#fff" stroke="#111" stroke-width="5"/><rect x="34" y="34" width="932" height="532" rx="26" fill="none" stroke="#111" stroke-width="2.4" stroke-dasharray="3 12" stroke-linecap="round"/>' +
        [[70, 70], [930, 70], [70, 530], [930, 530]].map(function (p) { return '<path d="' + D.star8D(p[0], p[1], 26) + '" fill="#fff" stroke="#111" stroke-width="3"/>'; }).join('') +
        '<text x="500" y="' + (P.y || 360) + '" text-anchor="middle" direction="rtl" font-family="' + fam + '" font-weight="700" font-size="' + (P.size || 190) + '" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round" paint-order="stroke">' + esc(P.phrase) + '</text>';
      return codeSlot(D.svg(1000, 600, body, 'calli'), 1000 / 600) + info(P.info) + '<div class="ab-motifs"><b>زيّنِ الإطار:</b>' + D.motifStrip(['star8', 'flower', 'leaf', 'diamond', 'dots', 'octagon']) + '</div>';
    },
    shape: function (P) {
      return '<div class="ab-row">' + codeSlot(D.shapeSVG(P.shape, 'trace'), 1) + frame(P) + '</div>' +
        '<div class="ab-srow">' + [1, 2, 3, 4, 5].map(function () { return D.shapeSVG(P.shape, 'trace'); }).join('') + '</div>' + ask(P.ask);
    },
    L1: function (P) {
      return '<div class="ab-row">' + codeSlot(D.hollow(P.letter, { size: P.size || 290, y: P.ly || 268, sw: 5 }), 1) + frame(P) + '</div>' +
        '<div class="ab-word"><span class="w">' + esc(P.word) + '</span><span class="l">«' + esc(P.word) + '» تبدأ بحرف <b>' + esc(P.letter) + '</b></span></div>';
    },
    L2: function (P) {
      var ch = P.letter, nc = 'اأدذرزو'.indexOf(ch) > -1, ZW = '‍';
      var forms = nc ? [['وحدَه', ch], ['في آخرِ الكلمة', ZW + ch]] : [['وحدَه', ch], ['في أوّلِ الكلمة', ch + ZW], ['في وسطِ الكلمة', ZW + ch + ZW], ['في آخرِ الكلمة', ZW + ch]];
      var tr = ''; for (var i = 0; i < 6; i++) tr += '<text x="' + (930 - i * 168) + '" y="182" text-anchor="middle" font-family="Amiri" font-weight="700" font-size="170" fill="' + (i ? '#EDEDED' : '#fff') + '" stroke="' + (i ? '#8d8d8d' : '#111') + '" stroke-width="' + (i ? 2.4 : 4) + '"' + (i ? ' stroke-dasharray="6 6"' : '') + ' paint-order="stroke">' + ch + '</text>';
      var g = D.letterGrid(ch, 31 + ch.charCodeAt(0));
      answers.push({ sec: P.sec, w: 1, h: '<p><b>حرف ' + esc(ch) + ':</b> في الشبكة ' + N(g.count) + ' مرّات.</p>' });
      return '<div class="ab-sub">✏️ أتتبّعُ الحرف</div>' + D.svg(1000, 230, '<path d="M20 195H980M20 60H980" stroke="#cfd8e3" stroke-width="2"/>' + tr, 'trow') +
        '<div class="ab-sub">🔤 أشكالُ الحرف</div><div class="ab-forms' + (nc ? ' two' : '') + '">' + forms.map(function (fm) { return '<div><span>' + fm[1] + '</span><small>' + fm[0] + '</small></div>'; }).join('') + '</div>' +
        (nc ? '<div class="ab-note">حرفُ «' + esc(ch) + '» لا يتّصلُ بما بعدَه، فله شكلان فقط.</div>' : '') +
        '<div class="ab-sub">🔎 ابحثْ عن حرفِ «' + esc(ch) + '» في الشبكة ولوّنه — كم مرّةً وجدتَه؟ <i class="ab-cnt"></i></div>' + D.letterGridHTML(g);
    },
    N1: function (P) {
      var n = P.num, ar = N(n), wd = String(n), tr = '', i;
      for (i = 0; i < 6; i++) tr += '<text x="' + (930 - i * 168) + '" y="160" text-anchor="middle" font-family="Tajawal" font-weight="800" font-size="150" fill="#EDEDED" stroke="#8d8d8d" stroke-width="2.4" stroke-dasharray="6 6" paint-order="stroke">' + ar + '</text>';
      var tw = ''; for (i = 0; i < 6; i++) tw += '<text x="' + (70 + i * 168) + '" y="160" text-anchor="middle" direction="ltr" font-family="Nunito" font-weight="800" font-size="140" fill="#EDEDED" stroke="#8d8d8d" stroke-width="2.4" stroke-dasharray="6 6" paint-order="stroke">' + wd + '</text>';
      return '<div class="ab-row num">' + codeSlot(D.hollow(ar, { font: 'Tajawal', weight: 800, size: 330, y: 300, sw: 5 }), 1) + codeSlot(D.hollow(wd, { font: 'Nunito', weight: 800, size: 260, y: 290, sw: 5, ltr: true }), 1, 'small') + '</div>' +
        '<div class="ab-word"><span class="w">' + esc(P.name) + '</span><span class="l">الرقم ' + ar + ' — ويُكتَبُ أيضًا ' + wd + '</span></div>' +
        '<div class="ab-sub">✏️ أتتبّعُ الرقم ' + ar + '</div>' + D.svg(1000, 200, '<path d="M20 170H980" stroke="#cfd8e3" stroke-width="2"/>' + tr, 'trow') +
        '<div class="ab-sub">✏️ وأتتبّعُ ' + wd + '</div>' + D.svg(1000, 200, '<path d="M20 170H980" stroke="#cfd8e3" stroke-width="2"/>' + tw, 'trow');
    },
    N2: function (P) {
      var c = '', i; for (i = 0; i < P.num; i++) c += '<i></i>';
      return frame(P) + '<div class="ab-count"><div class="cc">' + c + '</div><div class="nb"><small>كم عددُها؟</small>' + D.hollow(N(P.num), { font: 'Tajawal', weight: 800, size: 150, w: 200, h: 200, y: 150, mode: 'trace' }) + '</div></div>' + ask(P.ask);
    },
    N3: function (P) {
      var n = P.num, ar = N(n), tr = '', i;
      for (i = 0; i < 4; i++) tr += '<text x="' + (900 - i * 250) + '" y="160" text-anchor="middle" font-family="Tajawal" font-weight="800" font-size="150" fill="' + (i ? '#EDEDED' : '#fff') + '" stroke="' + (i ? '#8d8d8d' : '#111') + '" stroke-width="' + (i ? 2.4 : 4) + '"' + (i ? ' stroke-dasharray="6 6"' : '') + ' paint-order="stroke">' + ar + '</text>';
      return '<div class="ab-word big"><span class="w">' + esc(P.name) + '</span><span class="l">' + ar + ' = ' + n + '</span></div>' +
        '<div class="ab-sub">✏️ أتتبّعُ الرقم</div>' + D.svg(1000, 200, '<path d="M20 170H980" stroke="#cfd8e3" stroke-width="2"/>' + tr, 'trow') +
        '<div class="ab-sub">🟡 لوّنْ ' + ar + ' ' + (n > 10 ? 'دائرةً' : 'دوائر') + ' — عشرةٌ في الإطارِ الأوّل، ثمّ أكمِلْ في الثاني</div>' + codeSlot(D.tenFrames(), 1000 / 430);
    },
    act: function (P) { return ACT[P.k](P); }
  };

  /* ── activities (ن) ── */
  var ABJ = 'أبجدهوزحطي';
  var ACT = {
    order: function (P) {   /* P.items in the right order; P.show = display order (indices) */
      var show = P.show || P.items.map(function (x, i) { return i; }).reverse();
      answers.push({ sec: P.sec, w: 1, h: '<p><b>' + esc(P.title) + ':</b> ' + show.map(function (i, pos) { return ABJ.charAt(pos) + ' = ' + N(i + 1); }).join(' · ') + '</p>' });
      return '<div class="ab-order c' + Math.min(4, show.length > 4 ? 3 : show.length) + '">' + show.map(function (i, pos) {
        var it = P.items[i], pic = it.ref ? thumb(refImg(it.ref).img, it.label) : (it.svg || '');
        return '<div class="o"><span class="b"></span>' + pic + '<p><b>' + ABJ.charAt(pos) + '</b> ' + esc(it.label) + '</p></div>';
      }).join('') + '</div>' + ask(P.ask);
    },
    match: function (P) {   /* left[i] matches right[i]; P.show = display order of the right column */
      var show = P.show;
      answers.push({ sec: P.sec, w: 1, h: '<p><b>' + esc(P.title) + ':</b> ' + P.left.map(function (l, i) { return N(i + 1) + ' ← ' + ABJ.charAt(show.indexOf(i)); }).join(' · ') + '</p>' });
      function cell(x) { return typeof x === 'string' ? '<span class="tx">' + esc(x) + '</span>' : x.ref ? thumb(refImg(x.ref).img, x.label) + (x.label && !x.hide ? '<small>' + esc(x.label) + '</small>' : '') : x.svg ? '<span class="sv">' + x.svg + '</span>' : '<span class="big">' + esc(x.big) + '</span>'; }
      return '<div class="ab-match' + (P.tall ? ' tall' : '') + '"><div>' + P.left.map(function (l, i) { return '<div class="ml"><b>' + N(i + 1) + '</b>' + cell(l) + '<i></i></div>'; }).join('') + '</div>' +
        '<div>' + show.map(function (ri, pos) { return '<div class="mr"><i></i>' + cell(P.right[ri]) + '<b>' + ABJ.charAt(pos) + '</b></div>'; }).join('') + '</div></div>' + ask(P.ask);
    },
    tf: function (P) {
      answers.push({ sec: P.sec, w: 1, h: '<p><b>' + esc(P.title) + ':</b> ' + P.items.map(function (it, k) { return N(k + 1) + ') ' + (it[1] ? 'صحّ' : 'خطأ'); }).join(' · ') + '</p>' });
      return '<div class="ab-tf">' + P.items.map(function (it, k) { return '<div><b>' + N(k + 1) + '</b><span>' + esc(it[0]) + '</span><em>صحّ</em><em>خطأ</em></div>'; }).join('') + '</div>';
    },
    tracker: function (P) {
      var cols = ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'], days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
      return '<div class="ab-trk"><table><tr><th></th>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>' + days.map(function (d) { return '<tr><td class="d">' + d + '</td>' + cols.map(function () { return '<td><span></span></td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' + ask(P.ask);
    },
    ramadan: function () {
      var o = '<div class="ab-ram">'; for (var d = 1; d <= 30; d++) o += '<div><b>' + N(d) + '</b>' + D.svg(100, 100, '<path d="' + D.crescentD(46, 50, 34) + '" fill="#fff" stroke="#111" stroke-width="3"/>', 'cr') + '<span></span></div>';
      return o + '</div><div class="ab-ramkey"><span>🌙 لوّنِ الهلالَ إذا صمتَ اليوم</span><span>☐ ضعْ ✓ إذا قرأتَ شيئًا من القرآن</span></div>';
    },
    nummaze: function (P) {
      var m = D.numMaze(P.seed || 7);
      answers.push({ sec: P.sec, w: 3, h: '<div class="ansbox"><h3>' + esc(P.title) + '</h3>' + D.numMazeHTML(m, true) + '</div>' });
      return '<div class="ab-nmz">' + D.numMazeHTML(m) + '</div>' + ask(P.ask);
    },
    moon: function (P) {
      var show = P.show;
      answers.push({ sec: P.sec, w: 1, h: '<p><b>' + esc(P.title) + ':</b> ' + show.map(function (k, pos) { return ABJ.charAt(pos) + ' = ' + N(k + 1); }).join(' · ') + '</p>' });
      return '<div class="ab-order c3">' + show.map(function (k, pos) { return '<div class="o"><span class="b"></span><div class="mv">' + D.moonPhase(k) + '</div><p><b>' + ABJ.charAt(pos) + '</b></p></div>'; }).join('') + '</div>' + ask(P.ask);
    },
    sort: function (P) {
      answers.push({ sec: P.sec, w: 1, h: '<p><b>' + esc(P.title) + ':</b> ' + P.cols.map(function (c, ci) { return esc(c) + ': ' + P.items.map(function (it, k) { return it[1] === ci ? N(k + 1) : null; }).filter(Boolean).join('، '); }).join(' — ') + '</p>' });
      return '<div class="ab-chips">' + P.items.map(function (it, k) { return '<span><b>' + N(k + 1) + '</b>' + esc(it[0]) + '</span>'; }).join('') + '</div>' +
        '<div class="ab-bins" style="grid-template-columns:repeat(' + P.cols.length + ',1fr)">' + P.cols.map(function (c) { return '<div><b>' + esc(c) + '</b></div>'; }).join('') + '</div>';
    },
    write: function (P) { return lines(P.n || 8) + ask(P.ask); }
  };

  /* ════ build ════ */
  var secs = B.sections.filter(function (s) { return !ONLY || ONLY === s.key; });
  var FM = window.RASM_FM(B);

  function cover() {
    if (PRINT) return;
    pg('cover', '<div class="art ab-cart">' + ph('cover.jpg', 'غلافٌ ملوّن: ' + B.title, 'صورةٌ ملوّنة') + img(ART, 'cover.jpg') + '</div><div class="ttl"><div class="kick">' + esc(B.kicker) + '</div><h1>' + TITLE + '</h1><div class="orn"></div><div class="sub">' + esc(B.sub) + '</div><div class="brand">🖍️ ' + esc(SER.name) + ' · ' + BRAND + '</div></div>', { nonum: true });
  }

  /* front matter: 13 pages in the curriculum-book style of book2 (book2.css classes) */
  function frontMatter() {
    var F = FM, LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي', 'ك', 'ل', 'م', 'ن', 'س', 'ع'], k = 0, BISM = 'بِسمِ اللهِ الرَّحمٰنِ الرَّحيم';
    function fp(cls, inner, sec, o) {
      var side = k % 2 ? 'r' : 'l', n = LET[k++] || ''; o = o || {}; o.nonum = true;
      pg('fm ' + cls + ' s' + side, '<div class="fm-tab">' + TITLE + '</div><div class="fm-card">' + inner + '</div><div class="fm-foot"><span class="fm-no">' + n + '</span><span class="fm-sec">' + esc(sec || '') + '</span><span class="fm-logo"><img src="' + B.logo + '" alt="">' + BRAND + '</span></div>', o);
    }
    // 1 belongs to
    pg('fm fm-belong', '<div class="fm-card"><div class="bism">' + BISM + '</div><h1>' + TITLE + '</h1><div class="fm-pill">' + esc(F.ages) + '</div>' +
      '<div class="fm-tim">' + img(SART, 'heroes.jpg') + '</div><div class="fm-bh">' + esc(F.belongs.h) + '</div><div class="fm-line"><b>' + esc(F.belongs.name) + '</b><i></i></div><div class="fm-line"><b>' + esc(F.belongs.cls) + '</b><i></i></div></div>', { nonum: true });
    // 2 imprint
    var I = F.imprint;
    pg('fm fm-imp white', '<div class="fm-impin"><img class="fm-implogo" src="' + B.logo + '" alt=""><div class="fm-impname">' + BRAND + '</div><p>' + esc(I.about) + '</p>' + I.lines.map(function (l) { return '<p class="sm">' + esc(l) + '</p>'; }).join('') +
      '<p class="sm">' + esc(I.contact) + '</p><p class="site">' + esc(I.site) + '</p><p class="sm">' + esc(I.rights) + '</p><p class="sm it">' + esc(I.note) + '</p></div>', { nonum: true });
    // 3 contents
    fp('toc' + (secs.length > 10 ? ' toc-many' : ''), '<h2 class="fm-h">المحتويات</h2><div id="tocRows"></div>', 'المحتويات');
    // 4 about us
    var A = F.about;
    fp('fm-about', '<h2 class="fm-h teal">' + esc(A.h) + '</h2><div class="fm-box pink"><h3>' + esc(A.vision.h) + '</h3><p>' + esc(A.vision.t) + '</p></div><div class="fm-box cream"><h3>' + esc(A.goal.h) + '</h3><p>' + esc(A.goal.t) + '</p></div>' +
      '<div class="fm-box mint"><h3>' + esc(A.aims.h) + '</h3><p>' + esc(A.aims.lead) + '</p><ol>' + A.aims.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>', A.h);
    // 5 values + corners
    var V = F.values, va = AY[V.ayahKey];
    fp('fm-values', '<div class="fm-ayah"><div class="a">' + esc(va.text) + '</div><div class="r">' + esc(va.ref) + '</div><p>' + esc(V.ex) + '</p></div>' +
      '<h3 class="fm-h3">' + esc(V.h) + '</h3><div class="fm-vals"><div class="c">' + esc(V.center) + '</div>' + V.list.map(function (v, i) { return '<div class="v v' + i + '"><b>' + esc(v[0]) + '</b><small>' + esc(v[1]) + '</small></div>'; }).join('') + '</div>' +
      '<div class="fm-areas ab-areas"><h3>' + esc(V.areasH) + '</h3><div class="g" style="grid-template-columns:repeat(' + V.areas.length + ',1fr)">' + V.areas.map(function (x) { return '<div class="ar" style="--ac:' + x[3] + '"><b>' + esc(x[1]) + '</b><span>' + x[0] + '</span><small>' + esc(x[2]) + '</small></div>'; }).join('') + '</div></div>' +
      '<div class="fm-corners"><h3>' + esc(V.cornersH) + '</h3><div class="g">' + V.corners.map(function (c) { return '<div class="cn' + (c[3] ? ' on' : '') + '" style="--cc:' + c[2] + '"><span>' + c[0] + '</span><b>' + esc(c[1]) + '</b></div>'; }).join('') + '</div><p>' + esc(V.cornersNote) + '</p></div>', A.h);
    // 6–7 why
    var W = F.why;
    function sec(x) {
      var e = x.ev && x.ev.key ? { t: AY[x.ev.key].text, ref: AY[x.ev.key].ref, ayah: 1 } : x.ev;
      return '<h4 class="fm-h4">' + esc(x.h) + '</h4>' + (e ? '<div class="fm-ev' + (e.ayah ? ' ay' : '') + '"><div class="t">' + esc(e.t) + '</div><div class="r">' + esc(e.ref) + '</div></div>' : '') + x.p.map(function (q) { return '<p class="fm-p">' + esc(q) + '</p>'; }).join('');
    }
    fp('fm-why', '<h2 class="fm-h">' + esc(W.h) + '</h2><div class="fm-aims"><h3>' + esc(W.aimsH) + '</h3>' + W.aims.map(function (a, i) { return '<div class="ai ai' + i + '"><span>' + N(i + 1) + '</span><p>' + esc(a) + '</p></div>'; }).join('') + '</div>' + W.sections.slice(0, 2).map(sec).join(''), W.h);
    fp('fm-why2', W.sections.slice(2).map(sec).join(''), W.h);
    // 8 about this book
    var Bk = F.book;
    fp('fm-book', '<h2 class="fm-h">' + esc(Bk.h) + '</h2><div class="bism sm">' + BISM + '</div>' + Bk.p.map(function (q) { return '<p class="fm-p">' + safe(q) + '</p>'; }).join('') +
      '<div class="fm-tips"><div class="bk"><span>' + esc(Bk.tipsH) + '</span></div><div class="rib">' + Bk.tips.map(function (t, i) { return '<div class="t t' + i + '">' + esc(t) + '</div>'; }).join('') + '</div></div>' +
      '<p class="fm-p">' + esc(Bk.close) + '</p><p class="fm-note">' + esc(Bk.note) + '</p>', Bk.h);
    // 9 tips for parents
    var Tp = F.tips;
    fp('ab-tips', '<h2 class="fm-h teal">' + esc(Tp.h) + '</h2><div class="ab-tools"><h3>🖍️ أدواتٌ تناسبُ كلَّ عمر</h3>' + Tp.tools.map(function (t) { return '<div><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join('') + '</div>' +
      '<div class="ab-cards">' + Tp.cards.map(function (c, i) { return '<div class="c c' + i + '"><b>' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>'; }).join('') + '</div><p class="fm-note">🎮 ' + esc(Tp.site) + '</p>', Tp.h);
    // 10 skills table
    var rows = secs.map(function (s) { return '<tr><td class="l"><small>القسم ' + N(s.no) + ' · ' + N(s.pages.length) + ' صفحات</small><b>' + esc(s.title) + '</b></td><td><ul>' + (s.does || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></td><td class="kw">' + (s.skills || []).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</td></tr>'; });
    var per = Math.ceil(rows.length / Math.ceil(rows.length / 7));   /* a long table (a volume of several books) runs over 2 pages */
    for (var r0 = 0; r0 < rows.length; r0 += per) { var last = r0 + per >= rows.length;
      fp('fm-obj ab-obj', '<h2 class="fm-h">' + esc(F.objH) + '</h2><table class="fm-tbl"><thead><tr>' + F.objCols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.slice(r0, r0 + per).join('') + '</tbody></table>' +
      (last ? '<div class="ab-lvl"><b>المستوى ' + N(B.level) + ': ' + esc(LV.n) + ' (' + esc(LV.ages) + ' سنوات)</b><span>' + esc(B.levelNote || '') + '</span></div>' : ''), F.objH); }
    // 11 letter from the heroes
    var Lt = F.letter;
    pg('fm fm-letter', '<div class="fm-lt"><p class="hi">' + esc(Lt.hi) + '</p>' + Lt.p.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') +
      '<p>' + esc(Lt.sign) + '</p><div class="who">' + Lt.who.map(function (w, i) { return (i ? '<i>·</i>' : '') + '<b style="color:' + w[1] + '">' + esc(w[0]) + '</b>'; }).join('') + '</div></div>' +
      '<div class="fm-say">' + Lt.say.map(function (x, i) { return '<div class="b b' + i + '"><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</div>'; }).join('') + '</div>' +
      '<div class="fm-limg">' + ph('heroes.jpg', 'صفحة الأبطال', '') + img(SART, 'heroes.jpg') + '</div>', { nonum: true });
    // 12 my tools and words
    var Wd = F.words;
    pg('fm fm-words ab-words', '<div class="fm-card"><div class="fm-wh">' + esc(Wd.h) + '</div><p class="fm-wl">' + esc(Wd.lead) + '</p>' +
      '<h3>🎨 ألواني</h3><div class="sw">' + Wd.colors.map(function (c) { return '<div><i style="border-color:' + c[1] + '"><u style="background:' + c[1] + '"></u></i><b>' + esc(c[0]) + '</b></div>'; }).join('') + '</div>' +
      '<h3>✏️ أدواتي</h3><div class="tl">' + Wd.tools.map(function (t) { return '<div><span>' + t[0] + '</span><b>' + esc(t[1]) + '</b></div>'; }).join('') + '</div>' +
      '<h3>🔷 أشكالي</h3><div class="sh">' + Wd.shapes.map(function (s) { return '<div>' + D.shapeSVG(s[0], 'line') + '<b>' + esc(s[1]) + '</b></div>'; }).join('') + '</div></div>', { nonum: true });
    // 13 how to use my book
    var used = {}; B.sections.forEach(function (s) { s.pages.forEach(function (P) { used[P.t === 'act' ? 'act' : P.t] = 1; }); });
    var EXPL = { color: 'لوّنِ الصورةَ بألوانِك', cbn: 'كلُّ رقمٍ له لون: انظرْ إلى المفتاح', path: 'امشِ بالقلمِ على الخطِّ المتقطّع', half: 'ارسمِ النصفَ الناقصَ كالمرآة', dots: 'صِلِ النقاطَ بالترتيب: ١ ثمّ ٢ ثمّ ٣…', steps: 'انظرْ إلى الخطوات، وارسمْ مثلَها', scene: 'ارسمِ الشيءَ الناقصَ في الصورة', design: 'زيّنِ القالبَ بزخارفِك', grid: 'انقلِ الصورةَ مربّعًا مربّعًا', free: 'ارسمْ ما تتخيّل', geo: 'لوّنِ الزخرفةَ الهندسيّة', calli: 'لوّنِ الحروفَ المفرّغة', L1: 'لوّنِ الحرفَ والصورة', L2: 'تتبّعِ الحرفَ وابحثْ عنه', N1: 'لوّنِ الرقمَ وتتبّعه', N2: 'عُدَّ الأشياءَ ولوّنها', N3: 'تتبّعِ الرقمَ ولوّنِ الدوائر', shape: 'تتبّعِ الشكل', act: 'حُلَّ النشاطَ ثمّ انظرْ في الحلول', compass: 'ارسمْ بالفرجارِ خطوةً خطوة' };
    fp('ab-how', '<h2 class="fm-h">كيف أستعملُ كتابي؟</h2><div class="ab-legend">' + Object.keys(KIND).filter(function (k) { return used[k]; }).map(function (k) { return '<div><span class="ab-k">' + KIND[k] + '</span><p>' + esc(EXPL[k]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="ab-howfoot"><div><span class="ab-star">' + D.starBadge() + '</span><p><b>نجمةُ الإنجاز:</b> في أسفلِ كلِّ صفحة. لوّنْها حين تُنهي الصفحة!</p></div><div><span class="ab-name">اسمي: <i></i></span><p><b>سطرُ الاسم:</b> اكتبْ اسمَك، فالصفحةُ صفحتُك.</p></div></div>', 'كيف أستعملُ كتابي؟');
  }

  function opener(sec) {
    var th = (sec.thumbs || sec.pages.filter(function (P) { return P.img; }).slice(0, 2).map(function (P) { return P.k || P; })).map(function (r) { var P = typeof r === 'string' ? refImg(r) : r; return thumb(P.img, P.cap || P.title); });
    var h = sec.hero || B.heroes[0], c = SER.heroes[h].c;
    pg('ab-open', '<div class="ab-oart">' + (th.length ? th.join('') : '<div class="ab-ogeo">' + D.geoSVG(sec.geo || 'khatam') + '</div>') + '</div><div class="ab-obody"><div class="pills"><span class="partno">القسم ' + N(sec.no) + '</span><span class="partno alt">' + N(sec.pages.length) + ' صفحات</span></div>' +
      '<h2>' + esc(sec.title) + '</h2><div class="tag">' + esc(sec.tagline || '') + '</div>' +
      '<div class="ab-say big" style="--hc:' + c + '"><span class="av">' + esc(h.charAt(0)) + '</span><p><b>' + esc(h) + ':</b> ' + safe(sec.guide || '') + '</p></div>' +
      '<div class="ab-olist">' + sec.pages.map(function (P) { return '<span>' + esc(P.title) + '</span>'; }).join('') + '</div></div>', { vars: vars(sec.color), anchor: 'part-' + sec.key });
  }
  var VERSO_T = { color: 1, cbn: 1, scene: 1, design: 1, half: 1, dots: 1, steps: 1, grid: 1, geo: 1, calli: 1, L1: 1, N2: 1, path: 1 };
  function section(sec) {
    opener(sec);
    sec.pages.forEach(function (P) {
      var body = TYPES[P.t](P);
      pg('ab white t-' + P.t + (P.act ? '' : ''), shell(P, sec, body), { vars: vars(sec.color) });
      if (VERSO !== 'none' && VERSO_T[P.t]) pg('ab white ab-verso', VERSO === 'draw' ? '<div class="ab-h"><span class="ab-k">💭 ارسمْ بحرّيّة</span><h2>صفحتي الحرّة</h2></div><div class="ab-body"><div class="ab-free"><span>ارسمْ هنا ما تحبّ</span></div></div>' + foot() : '<div class="ab-blank">هذه الصفحةُ فارغةٌ عمدًا، حتّى لا تظهرَ ألوانُ الصفحةِ السابقةِ من الخلف.</div>', { vars: vars(sec.color), verso: true });
    });
  }

  function endPages() {
    var c = B.endColor || '#C9962A';
    pg('ab white ab-gal', '<div class="ab-h"><span class="ab-k">🖼️ معرضي</span><h2>معرضُ رسوماتي</h2></div><div class="ab-say" style="--hc:' + SER.heroes[B.heroes[0]].c + '"><span class="av">' + B.heroes[0].charAt(0) + '</span><p><b>' + B.heroes[0] + ':</b> ' + esc(B.galleryAsk || 'ارسمْ في هذا الإطارِ أجملَ ما تعلّمتَه في هذا الكتاب، ثمّ علّقْه في البيت!') + '</p></div>' +
      '<div class="ab-body"><div class="ab-galf"><div></div></div><div class="ab-galcap"><span>اسمُ اللوحة: <i></i></span><span>الرسّام: <i></i></span><span>التاريخ: <i></i></span></div></div>', { vars: vars(c), anchor: 'gallery' });
    var spotSec = { title: 'أوجِدِ الفروق', color: c };
    (B.spots || [B.spot]).forEach(function (S, si) { var n = S.n || 5, sd = S.dir || '';
    pg('ab white ab-spot', '<div class="ab-h"><span class="ab-k">🔎 أوجِدِ الفروق</span><h2>أوجِدْ ' + N(n) + ' فروق — ' + esc(S.title) + '</h2></div><div class="ab-say" style="--hc:' + SER.heroes[B.heroes[0]].c + '"><span class="av">' + B.heroes[0].charAt(0) + '</span><p><b>' + B.heroes[0] + ':</b> انظرْ جيّدًا إلى الصورتين، وضعْ دائرةً حولَ كلِّ فرق، ثمّ لوّنِ الصورتين!</p></div>' +
      '<div class="ab-body">' + frame({ img: sd + 'spotA.jpg', cap: 'أوجِدِ الفروق (أ)', ar: 'l' }) + frame({ img: sd + 'spotB.jpg', cap: 'أوجِدِ الفروق (ب)', ar: 'l' }) + '<div class="ab-stars">' + new Array(n + 1).join('☆ ') + '</div></div>' + foot(), { vars: vars(c), anchor: si ? null : 'spot' });
    answers.push({ sec: spotSec, w: 3, h: '<div class="ansbox"><h3>' + esc(S.title) + '</h3>' + thumb(sd + 'spotKey.jpg', 'حلّ الفروق') + '</div>' }); });
  }

  function back() {
    /* answers, packed */
    var cur = [], w = 0, first = true, last = null;
    function flush() { if (!cur.length) return; pg('ans white ab-ans', (first ? '<h2 class="ab-ansh">الحلول</h2>' : '') + cur.join(''), { anchor: first ? 'answers' : null }); first = false; cur = []; w = 0; last = null; }
    if (B.noAnswersNote) answers.unshift({ sec: { title: 'عن الحلول', color: '#7A6A58' }, w: 1, h: '<p>' + esc(B.noAnswersNote) + '</p>' });
    answers.forEach(function (a) {
      if (w + a.w > 10) flush();
      if (last !== a.sec) { cur.push('<h2 class="ab-anss" style="color:' + shade(a.sec.color || '#7A6A58', -.3) + '">' + esc(a.sec.title) + '</h2>'); last = a.sec; }
      cur.push('<div class="ab-ai" style="' + vars(a.sec.color || '#7A6A58') + '">' + a.h + '</div>'); w += a.w;
    });
    flush();
    /* the two certificates (book2 look) */
    var corner = '<svg viewBox="0 0 60 60"><path d="M30 2 L36 24 L58 30 L36 36 L30 58 L24 36 L2 30 L24 24 Z" fill="#E2B04A" stroke="#7A4E0A" stroke-width="1.5"/><path d="M30 14 L33 27 L46 30 L33 33 L30 46 L27 33 L14 30 L27 27 Z" fill="#FFF3C8" stroke="#7A4E0A" stroke-width="1"/><circle cx="30" cy="30" r="4" fill="#7A4E0A"/></svg>';
    var ay = AY[B.certAyah];
    [['boy', 'cert-boy.jpg', 'شهادةُ «الرسّامِ الصغير»', 'تُمنَحُ هذه الشهادةُ للرسّامِ الصغير:', 'الذي أتمَّ صفحاتِ هذا الكتاب، فلوّنَ ورسمَ وأتقنَ وصبر. نسألُ اللهَ أن يباركَ في يديه وعينيه، وأن يجعلَه يحبُّ الجمالَ ويُحسِنُ في كلِّ عمل.', 'رسّامٌ<br>صغير'],
      ['girl', 'cert-girl.jpg', 'شهادةُ «الرسّامةِ الصغيرة»', 'تُمنَحُ هذه الشهادةُ للرسّامةِ الصغيرة:', 'التي أتمّت صفحاتِ هذا الكتاب، فلوّنت ورسمت وأتقنت وصبرت. نسألُ اللهَ أن يباركَ في يديها وعينيها، وأن يجعلَها تحبُّ الجمالَ وتُحسِنُ في كلِّ عمل.', 'رسّامةٌ<br>صغيرة']].forEach(function (c, k) {
      pg('cert2 ' + c[0], '<div class="cframe"><div class="cin">' + ['tl', 'tr', 'bl', 'br'].map(function (q) { return '<span class="cc ' + q + '">' + corner + '</span>'; }).join('') +
        '<div class="carch">' + ph(c[1], k ? 'مريم ترسم (للسلسلة كلّها)' : 'يوسف يرسم (للسلسلة كلّها)', 'صورةٌ ملوّنة') + img(SART, c[1]) + '</div>' +
        '<div class="cbism">بِسمِ اللهِ الرَّحمٰنِ الرَّحيم</div><h2>' + c[2] + '</h2><div class="csub">تقديرًا لإتمامِ «' + TITLE + '» — سلسلة «رسمٌ وتلوين» · ' + (B.vol ? 'الجزء' : 'الكتاب') + ' ' + N(B.no) + '</div>' +
        '<div class="cto">' + c[3] + '</div><div class="cname"></div><p>' + c[4] + '</p>' +
        '<div class="cayah">' + esc(ay.text) + '<small>' + esc(ay.ref) + '</small></div><div class="cstars">★ ★ ★ ★ ★</div>' +
        '<div class="cfoot"><span>التاريخ</span><div class="cseal"><b>🖍️</b>' + c[5] + '</div><span>توقيعُ وليِّ الأمر</span></div></div></div>', { anchor: k === 0 ? 'cert' : null, nonum: true });
    });
    if (!PRINT) pg('back', '<h2>' + TITLE + '</h2><p>' + esc(B.blurb) + '</p><div class="grid ab-bgrid">' + backPics().map(function (P) { return thumb(P.img, P.cap || P.title); }).join('') + '</div><ul>' + B.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul><div class="site">tarbiyahkids.uk</div>', { nonum: true });
  }
  function backPics() { return (B.backKeys || []).map(refImg).concat(B.sections.map(function (s) { return s.pages.filter(function (P) { return P.img; })[0]; }).filter(Boolean)).slice(0, 4); }

  /* printer's wrap cover: back + spine + front, 0.125 in bleed (as book2) */
  function wrap(nPages) {
    var spine = Math.max(.06, nPages * .002252), w = 8.5 * 2 + spine + .25, h = 11.25;
    st.textContent = '@page{size:' + w.toFixed(3) + 'in ' + h + 'in;margin:0}';
    var front = '<div dir="rtl" style="width:8.625in;height:100%;display:flex;flex-direction:column;background:#0F3B33;color:#fff"><div class="ab-cart" style="height:62%;position:relative">' + ph('cover.jpg', 'غلافٌ ملوّن', '') + img(ART, 'cover.jpg') + '</div><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6mm .8in .55in"><div style="font:800 13pt/1.6 Tajawal;color:#F5CC5A;margin:0 0 4mm">' + esc(B.kicker) + '</div><h1 style="font:700 50pt/1.75 Amiri;margin:0;color:#FFF3C8">' + TITLE + '</h1><div style="font:700 15pt/1.7 Tajawal;color:#E6F4EF;max-width:6.4in">' + esc(B.sub) + '</div><div style="margin-top:5mm;font:900 11.5pt Tajawal;background:#F5CC5A;color:#0F3B33;border-radius:99px;padding:1.6mm 5mm">🖍️ ' + esc(SER.name) + ' · ' + BRAND + '</div></div></div>';
    var backC = '<div dir="rtl" style="width:8.625in;height:100%;background:#0F3B33;color:#EAF5F1;padding:.7in .75in;box-sizing:border-box;display:flex;flex-direction:column"><h2 style="font:700 26pt/1.75 Amiri;color:#FFF3C8;text-align:center;margin:0 0 4mm">' + TITLE + '</h2><p style="font:600 12.5pt/1.9 Tajawal">' + esc(B.blurb) + '</p><div class="ab-bgrid" style="display:grid;grid-template-columns:1fr 1fr;gap:4mm">' + backPics().map(function (P) { return thumb(P.img, P.title); }).join('') + '</div><div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end"><b style="font:900 13pt Tajawal;color:#F5CC5A">tarbiyahkids.uk</b><div style="width:2in;height:1.2in;background:#fff;border-radius:2mm;color:#999;font:700 8pt Tajawal;display:grid;place-items:center">barcode area</div></div></div>';
    var sp = '<div style="width:' + spine.toFixed(3) + 'in;height:100%;background:#0B2E28;display:flex;align-items:center;justify-content:center"><div style="transform:rotate(90deg);white-space:nowrap;font:900 ' + Math.min(14, spine * 72 * .55).toFixed(1) + 'pt Tajawal;color:#F5CC5A">' + TITLE + ' · ' + BRAND + '</div></div>';
    var bk = document.getElementById('book'); bk.style.cssText = 'display:block;padding:0';
    bk.innerHTML = '<div class="pg" style="width:' + w.toFixed(3) + 'in;height:' + h + 'in;padding:0;flex-direction:row;direction:ltr">' + front + sp + backC + '</div>';
  }

  /* ── render + table of contents ── */
  function render() {
    var book = document.getElementById('book'), no = 0, out = [];
    pages.forEach(function (p) {
      if (!p.o.nonum) no++; p.no = p.o.nonum ? 0 : no;
      out.push('<section class="pg ' + p.cls + '"' + (p.o.vars ? ' style="' + p.o.vars + '"' : '') + (p.o.anchor ? ' id="' + p.o.anchor + '"' : '') + '>' + p.html + (p.no ? '<div class="num"><i>' + N(p.no) + '</i></div>' : '') + '</section>');
    });
    book.innerHTML = out.join('');
    function pnum(id) { var el = document.getElementById(id); if (!el) return ''; var i = Array.prototype.indexOf.call(book.children, el); if (pages[i].no) return N(pages[i].no); for (var j = i + 1; j < pages.length; j++) if (pages[j].no) return N(pages[j].no - (j - i)); return ''; }
    var rows = secs.map(function (s) { return '<div class="row" style="' + vars(s.color) + '"><span class="dot"></span><span class="t">القسم ' + N(s.no) + ': ' + esc(s.title) + '<small>' + esc(s.tagline || '') + '</small></span><span class="p">' + pnum('part-' + s.key) + '</span></div>'; });
    [['gallery', 'معرضُ رسوماتي', '#5B8DB8'], ['spot', 'أوجِدِ الفروق', '#8E5A2B'], ['answers', 'الحلول', '#7A6A58'], ['cert', 'الشهادتان', '#C9962A']].forEach(function (x) { rows.push('<div class="row" style="--pc:' + x[2] + '"><span class="dot"></span><span class="t">' + x[1] + '</span><span class="p">' + pnum(x[0]) + '</span></div>'); });
    var tr = document.getElementById('tocRows'); if (tr) tr.innerHTML = rows.join('') + '<div class="ab-tocnote">' + esc('صفحاتُ الكتاب: ' + N(no) + ' صفحةً مرقّمة') + '</div>';
    return no;
  }
  function fit() {   /* size every fixed-aspect frame to the room its slot has */
    Array.prototype.forEach.call(document.querySelectorAll('.ab-slot'), function (s) { s.firstChild.style.width = s.firstChild.style.height = '0px'; });
    Array.prototype.forEach.call(document.querySelectorAll('.ab-slot'), function (s) {
      var fr = s.firstChild, ar = +fr.dataset.ar, W = s.clientWidth, H = s.clientHeight;
      var h = Math.max(10, Math.min(H, W / ar)); fr.style.height = h + 'px'; fr.style.width = (h * ar) + 'px';
    });
  }
  function toolbar(n) {
    var tb = document.createElement('div'); tb.className = 'tb';
    function link(k, v) { var u = new URLSearchParams(location.search); if (v == null) u.delete(k); else u.set(k, v); return '?' + u.toString(); }
    tb.innerHTML = '<button class="main" onclick="print()">🖨️ احفظ PDF / اطبع</button>' +
      '<button onclick="location.search=\'' + link('size', PRINT ? null : 'print') + '\'">' + (PRINT ? 'A4' : '8.5×11 in (للمطبعة)') + '</button>' +
      (PRINT ? '<button onclick="location.search=\'' + link('cover', 'wrap') + '\'">غلاف المطبعة</button>' : '') +
      '<select onchange="location.search=this.value"><option value="' + link('part', null) + '">الكتاب كاملًا</option>' + B.sections.map(function (s) { return '<option value="' + link('part', s.key) + '"' + (ONLY === s.key ? ' selected' : '') + '>' + esc(s.title) + '</option>'; }).join('') + '</select>' +
      '<span class="info">' + N(n) + ' صفحة</span>';
    document.body.insertBefore(tb, document.body.firstChild);
  }

  function build() { cover(); frontMatter(); secs.forEach(section); if (!ONLY) endPages(); back(); }
  function go() {
    if (Q.get('cover') === 'wrap') {
      build(); var n = pages.filter(function (p) { return !/cover|back/.test(p.cls); }).length;
      wrap(n); var l0 = document.getElementById('loading'); if (l0) l0.remove(); window.BOOK_READY = true; window.BOOK_PAGES = 1; return;
    }
    build(); render();
    var done = function () { fit(); toolbar(pages.length); var l = document.getElementById('loading'); if (l) l.remove(); window.BOOK_READY = true; window.BOOK_PAGES = pages.length; };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(done, 60); }); else setTimeout(done, 600);
    window.addEventListener('resize', fit); window.addEventListener('beforeprint', fit);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
