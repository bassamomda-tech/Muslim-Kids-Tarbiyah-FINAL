/* ════════════════════════════════════════════════════════════════
   rasm-draw.js — everything the «رسمٌ وتلوين» activity books draw BY CODE
   (never a person, animal or object — those are Gemini line-art pictures):
   tracing shapes, dashed first-lines, numbered dot shapes, grids,
   hollow letters / numbers / phrases from the font, ten-frames, letter
   grids, number mazes, moon phases, motif strips, and the exact Islamic
   geometric patterns (merged from Activities/coloring-scenes.js and extended).
   window.RASMDRAW = { … } — pure functions returning SVG / HTML strings.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var INK = '#111', GREY = '#A9A9A9';
  var S = 'stroke="#111" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  var T = 'stroke="#111" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var G = 'stroke="#9aa0a6" fill="none" stroke-width="2.2" stroke-dasharray="2 9" stroke-linecap="round" stroke-linejoin="round"';
  function f(n) { return (+n).toFixed(1); }
  function N(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function svg(w, h, body, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>'; }

  /* ── geometry helpers (from coloring-scenes.js) ── */
  function nstar(cx, cy, R, r, n, rot, attr) {
    var p = '', i; rot = (rot == null ? -90 : rot) * Math.PI / 180;
    for (i = 0; i < 2 * n; i++) { var a = rot + i * Math.PI / n, rr = (i % 2 ? r : R); p += (i ? 'L' : 'M') + f(cx + rr * Math.cos(a)) + ' ' + f(cy + rr * Math.sin(a)); }
    return '<path d="' + p + 'Z" ' + (attr || S) + '/>';
  }
  function ngon(cx, cy, R, n, rot, attr) {
    var p = '', i; rot = (rot == null ? -90 : rot) * Math.PI / 180;
    for (i = 0; i < n; i++) { var a = rot + i * 2 * Math.PI / n; p += (i ? 'L' : 'M') + f(cx + R * Math.cos(a)) + ' ' + f(cy + R * Math.sin(a)); }
    return '<path d="' + p + 'Z" ' + (attr || S) + '/>';
  }
  function circ(cx, cy, r, attr) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" ' + (attr || S) + '/>'; }
  function petals(cx, cy, R, n, rw, rl, attr) {
    var s = '', i;
    for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, x = f(cx + R * Math.cos(a)), y = f(cy + R * Math.sin(a)), d = f(a * 180 / Math.PI + 90); s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rw + '" ry="' + rl + '" transform="rotate(' + d + ' ' + x + ' ' + y + ')" ' + (attr || T) + '/>'; }
    return s;
  }
  function crescentD(cx, cy, R) {          /* accurate lune: outer circle minus an offset cut-circle (opens to the right) */
    var ox = 0.55 * R, rc = 0.95 * R, x = (R * R - rc * rc + ox * ox) / (2 * ox), y = Math.sqrt(R * R - x * x);
    return 'M' + f(cx + x) + ' ' + f(cy - y) + ' A' + R + ' ' + R + ' 0 1 0 ' + f(cx + x) + ' ' + f(cy + y) + ' A' + f(rc) + ' ' + f(rc) + ' 0 0 1 ' + f(cx + x) + ' ' + f(cy - y) + 'Z';
  }
  function star8D(cx, cy, R) { var r = R * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8), p = '', i; for (i = 0; i < 16; i++) { var a = -Math.PI / 2 + i * Math.PI / 8, rr = i % 2 ? r : R; p += (i ? 'L' : 'M') + f(cx + rr * Math.cos(a)) + ' ' + f(cy + rr * Math.sin(a)); } return p + 'Z'; }

  /* ── 1) shapes in a 100×100 box (tracing pages of «ألواني الأولى») ── */
  var SHAPE = {
    circle: 'M5 50a45 45 0 1 0 90 0a45 45 0 1 0-90 0Z',
    square: 'M9 9H91V91H9Z',
    triangle: 'M50 6L95 90H5Z',
    crescent: crescentD(50, 50, 45),
    star8: star8D(50, 50, 47),
    arch: 'M18 96V52Q18 14 50 5Q82 14 82 52V96'
  };
  function shapeSVG(kind, mode) {   /* mode: 'trace' (grey + dashed) | 'line' (solid) | 'faint' */
    var d = SHAPE[kind];
    var a = mode === 'line' ? 'stroke="#111" stroke-width="3.2" fill="#fff"' : mode === 'faint' ? 'stroke="#C4C4C4" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round" fill="none"' : 'stroke="#9a9a9a" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" fill="none"';
    return svg(100, 100, '<path d="' + d + '" ' + a + ' stroke-linejoin="round"/>' + (mode === 'trace' ? '<circle cx="' + startOf(kind)[0] + '" cy="' + startOf(kind)[1] + '" r="3.4" fill="#E5574A"/>' : ''), 'shp');
  }
  function startOf(kind) { return { circle: [5, 50], square: [9, 9], triangle: [50, 6], crescent: [f(50 + 0.55 * 45 * 0 + 0), 5], star8: [50, 3], arch: [18, 96] }[kind] || [50, 5]; }

  /* ── 2) first lines (ت٤): a dashed path from right (x1) to left (x2) ── */
  function pathPts(kind, x1, x2, y, amp) {
    var pts = [], n = 160, L = x1 - x2, i, t;
    for (i = 0; i <= n; i++) {
      t = i / n; var x = x1 - t * L, yy = y;
      if (kind === 'wave') yy = y + amp * Math.sin(t * Math.PI * 5);
      else if (kind === 'zigzag') { var u = (t * 5) % 1; yy = y + amp * (u < .5 ? (4 * u - 1) : (3 - 4 * u)); }
      else if (kind === 'arcs') { var v = (t * 4) % 1; yy = y - amp * 1.4 * Math.sin(v * Math.PI) + amp * .5; }
      else if (kind === 'hill') yy = y - amp * 1.8 * Math.sin(t * Math.PI) + amp * .6;
      else if (kind === 'steps') { var w = Math.floor(t * 6); yy = y + (w % 2 ? -amp : amp) * .8; }
      else if (kind === 'loops') { var th = t * Math.PI * 2 * 5; x = x1 - t * L + amp * .55 * Math.sin(th); yy = y - amp * .9 * (1 - Math.cos(th)) / 2 * 1.4 + amp * .45; }
      else if (kind === 'mountain') { var m = (t * 3) % 1; yy = y + amp * 1.3 * (m < .5 ? (1 - 4 * m) : (4 * m - 3)) * .9; }
      pts.push([x, yy]);
    }
    if (kind === 'steps') {   /* real right-angled steps */
      pts = []; var k, sw = L / 6;
      for (k = 0; k < 6; k++) { var yk = y + (k % 2 ? -amp : amp) * .8; pts.push([x1 - k * sw, yk]); pts.push([x1 - (k + 1) * sw, yk]); }
    }
    return pts;
  }
  function pathD(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1]); }).join(''); }
  /* overlay for a 4:3 picture (1000×750): start at the right object, end at the left one */
  function pathOverlay(kind) {
    var pts = pathPts(kind, 820, 180, 375, 95);
    return '<path d="' + pathD(pts) + '" fill="none" stroke="#8a8a8a" stroke-width="9" stroke-dasharray="4 20" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="820" cy="375" r="13" fill="#E5574A"/>' + arrowHead(pts);
  }
  function arrowHead(pts) { var a = pts[pts.length - 1], b = pts[pts.length - 6]; var ang = Math.atan2(a[1] - b[1], a[0] - b[0]); var s = 20; return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(a[0] - s * Math.cos(ang - .5)) + ' ' + f(a[1] - s * Math.sin(ang - .5)) + 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(a[0] - s * Math.cos(ang + .5)) + ' ' + f(a[1] - s * Math.sin(ang + .5)) + '" stroke="#8a8a8a" stroke-width="6" stroke-linecap="round" fill="none"/>'; }
  function pathRow(kind) {   /* a practice row 1000×190: red start dot (right) → star (left) */
    var pts = pathPts(kind, 900, 110, 95, 46);
    return svg(1000, 190, '<path d="' + pathD(pts) + '" fill="none" stroke="#9a9a9a" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>' +
      '<circle cx="925" cy="95" r="16" fill="#E5574A"/><path d="' + star8D(70, 95, 26) + '" stroke="#111" stroke-width="3" fill="#fff"/>', 'prow');
  }

  /* ── 3) numbered dot shapes (ر٢) — points in a 100×100 box, in drawing order ── */
  function arcPts(cx, cy, r, a0, a1, n) { var o = [], i; for (i = 0; i < n; i++) { var a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; }
  var DOTS = {
    star8: function () { var r = 46 * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8), o = [], i; for (i = 0; i < 16; i++) { var a = -Math.PI / 2 + i * Math.PI / 8, rr = i % 2 ? r : 46; o.push([50 + rr * Math.cos(a), 50 + rr * Math.sin(a)]); } return o; },
    dome: function () { return [[8, 96], [8, 80], [12, 64], [20, 50], [32, 38], [42, 28], [48, 16], [50, 4], [52, 16], [58, 28], [68, 38], [80, 50], [88, 64], [92, 80], [92, 96]]; },
    lantern: function () { return [[50, 2], [42, 10], [36, 18], [24, 22], [20, 34], [16, 52], [20, 72], [28, 84], [38, 90], [50, 96], [62, 90], [72, 84], [80, 72], [84, 52], [80, 34], [76, 22], [64, 18], [58, 10]]; },
    arch: function () { return [[12, 96], [12, 72], [12, 52], [16, 36], [25, 22], [37, 11], [50, 4], [63, 11], [75, 22], [84, 36], [88, 52], [88, 72], [88, 96]]; },
    minaret: function () { return [[30, 98], [30, 60], [24, 56], [24, 50], [34, 48], [34, 22], [42, 14], [50, 2], [58, 14], [66, 22], [66, 48], [76, 50], [76, 56], [70, 60], [70, 98]]; },
    turtle: function () { return [[50, 4], [58, 8], [60, 18], [70, 22], [80, 16], [88, 24], [80, 34], [86, 48], [84, 62], [92, 72], [84, 82], [74, 76], [64, 86], [56, 90], [50, 98], [44, 90], [36, 86], [26, 76], [16, 82], [8, 72], [16, 62], [14, 48], [20, 34], [12, 24], [20, 16], [30, 22], [40, 18], [42, 8]]; },
    tent: function () { return [[4, 94], [16, 60], [30, 30], [50, 6], [70, 30], [84, 60], [96, 94], [64, 94], [50, 62], [36, 94]]; },
    house: function () { return [[14, 96], [14, 48], [6, 48], [50, 6], [94, 48], [86, 48], [86, 96]]; }
  };
  /* crescent: the outer arc the long way round (top tip → left → bottom tip), then the cut arc back through its left side */
  DOTS.crescent = function () {
    var R = 45, ox = .55 * R, rc = .95 * R, x = (R * R - rc * rc + ox * ox) / (2 * ox), y = Math.sqrt(R * R - x * x), o = [], i, t;
    var aTop = Math.atan2(-y, x), aBot = Math.atan2(y, x), span = 2 * Math.PI - (aBot - aTop);
    for (i = 0; i < 11; i++) { t = aTop - span * i / 10; o.push([50 + R * Math.cos(t), 50 + R * Math.sin(t)]); }
    var bBot = Math.atan2(y, x - ox), bTop = Math.atan2(-y, x - ox) + 2 * Math.PI;
    for (i = 1; i < 6; i++) { t = bBot + (bTop - bBot) * i / 6; o.push([50 + ox + rc * Math.cos(t), 50 + rc * Math.sin(t)]); }
    return o;
  };
  function dotsOverlay(kind, box, W, H, solve) {   /* box: [x%, y%, w%, h%] of the picture */
    var pts = (DOTS[kind] || DOTS.star8)(), x0 = box[0] / 100 * W, y0 = box[1] / 100 * H, bw = box[2] / 100 * W, bh = box[3] / 100 * H, s = Math.min(bw, bh) / 100;
    var ox = x0 + (bw - 100 * s) / 2, oy = y0 + (bh - 100 * s) / 2;
    var P = pts.map(function (p) { return [ox + p[0] * s, oy + p[1] * s]; }), fs = Math.max(15, Math.min(30, 300 * s / 6)), out = '';
    if (solve) out += '<path d="' + pathD(P) + 'Z" fill="#FFF3C8" stroke="#E5574A" stroke-width="' + f(3 * s / 3 + 2) + '" stroke-linejoin="round"/>';
    var area = 0; P.forEach(function (p, i) { var q = P[(i + 1) % P.length]; area += p[0] * q[1] - q[0] * p[1]; });
    var sg = area > 0 ? 1 : -1;   /* outward normal of a closed polygon, whatever its winding */
    P.forEach(function (p, i) {
      var a = P[(i - 1 + P.length) % P.length], b = P[(i + 1) % P.length], tx = b[0] - a[0], ty = b[1] - a[1], d = Math.sqrt(tx * tx + ty * ty) || 1;
      var nx = sg * ty / d, ny = -sg * tx / d;
      out += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(Math.max(4, fs * .26)) + '" fill="#111"/>';
      out += '<text x="' + f(p[0] + nx * fs * .95) + '" y="' + f(p[1] + ny * fs * .95 + fs * .36) + '" font-family="Tajawal,sans-serif" font-weight="900" font-size="' + f(fs) + '" text-anchor="middle" fill="#111" stroke="#fff" stroke-width="4" paint-order="stroke">' + N(i + 1) + '</text>';
    });
    return out;
  }
  function dotsSVG(kind, solve) { return svg(240, 240, dotsOverlay(kind, [6, 6, 88, 88], 240, 240, solve), 'dsv'); }

  /* ── 4) hollow text from the font (letters, numbers, phrases) ── */
  function hollow(text, o) {
    o = o || {};
    var W = o.w || 400, H = o.h || 400, fs = o.size || 300, fam = o.font || 'Amiri', y = o.y || (H / 2 + fs * .32);
    var mode = o.mode || 'hollow', a;
    if (mode === 'trace') a = 'fill="#ECECEC" stroke="#8d8d8d" stroke-width="' + (o.sw || 2.4) + '" stroke-dasharray="' + (o.dash || '6 6') + '"';
    else if (mode === 'solid') a = 'fill="#111"';
    else a = 'fill="#fff" stroke="#111" stroke-width="' + (o.sw || 4) + '"';
    return svg(W, H, '<text x="' + W / 2 + '" y="' + f(y) + '" text-anchor="middle" direction="' + (o.ltr ? 'ltr' : 'rtl') + '" font-family="' + fam + '" font-weight="' + (o.weight || 700) + '" font-size="' + fs + '" ' + a + ' stroke-linejoin="round" paint-order="stroke">' + esc(text) + '</text>', o.cls || 'hol');
  }

  /* ── 5) the achievement star and a small motif strip (design pages) ── */
  function starBadge() { return svg(60, 60, '<path d="' + star8D(30, 30, 27) + '" fill="#fff" stroke="#C9962A" stroke-width="2.6" stroke-linejoin="round"/><circle cx="30" cy="30" r="8" fill="none" stroke="#C9962A" stroke-width="2"/>', 'star'); }
  var MOTIF = {
    star8: function (x, y) { return '<path d="' + star8D(x, y, 26) + '" ' + S + '/>'; },
    octagon: function (x, y) { return ngon(x, y, 26, 8, -90 + 22.5, S) + ngon(x, y, 13, 8, -90 + 22.5, T); },
    flower: function (x, y) { return petals(x, y, 13, 6, 6.5, 11, S) + circ(x, y, 6, S); },
    crescent: function (x, y) { return '<path d="' + crescentD(x, y, 24) + '" ' + S + '/>'; },
    diamond: function (x, y) { return ngon(x, y, 26, 4, -90, S) + ngon(x, y, 11, 4, -90, T); },
    leaf: function (x, y) { return '<path d="M' + (x - 24) + ' ' + (y + 14) + 'Q' + x + ' ' + (y - 34) + ' ' + (x + 24) + ' ' + (y - 14) + 'Q' + x + ' ' + (y + 34) + ' ' + (x - 24) + ' ' + (y + 14) + 'Z" ' + S + '/><path d="M' + (x - 22) + ' ' + (y + 12) + 'L' + (x + 22) + ' ' + (y - 12) + '" ' + T + '/>'; },
    arch: function (x, y) { return '<path d="M' + (x - 20) + ' ' + (y + 26) + 'V' + y + 'Q' + (x - 20) + ' ' + (y - 22) + ' ' + x + ' ' + (y - 28) + 'Q' + (x + 20) + ' ' + (y - 22) + ' ' + (x + 20) + ' ' + y + 'V' + (y + 26) + '" ' + S + '/>'; },
    dots: function (x, y) { return circ(x, y, 7, S) + circ(x - 18, y, 4, T) + circ(x + 18, y, 4, T) + circ(x, y - 18, 4, T) + circ(x, y + 18, 4, T); }
  };
  function motifStrip(list) {
    list = list || ['star8', 'octagon', 'flower', 'crescent', 'diamond', 'leaf', 'arch', 'dots'];
    var w = 74 * list.length, o = '';
    list.forEach(function (k, i) { o += '<rect x="' + (i * 74 + 4) + '" y="4" width="66" height="66" rx="10" fill="#fff" stroke="#ccc" stroke-width="1.6"/>' + MOTIF[k](i * 74 + 37, 37); });
    return svg(w, 74, o, 'motifs');
  }

  /* ── 6) overlays: grid (ر٦), step numbers (ر٣), colour-by-number marks (ت٢), half cover (ر١) ── */
  var ABJ = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي'];
  function gridLines(n, W, H, labels) {
    var o = '', i;
    for (i = 1; i < n; i++) { o += '<path d="M' + f(W * i / n) + ' 0V' + H + 'M0 ' + f(H * i / n) + 'H' + W + '" stroke="#3b7dd8" stroke-width="2.2" opacity=".8"/>'; }
    o += '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" fill="none" stroke="#3b7dd8" stroke-width="3"/>';
    if (labels) for (i = 0; i < n; i++) {
      o += '<text x="' + f(W - W / n * (i + .5)) + '" y="' + f(H / n * .3) + '" font-family="Tajawal" font-weight="900" font-size="' + f(W / n * .2) + '" fill="#3b7dd8" text-anchor="middle">' + N(i + 1) + '</text>';
      o += '<text x="' + f(W - W / n * .14) + '" y="' + f(H / n * (i + .58)) + '" font-family="Tajawal" font-weight="900" font-size="' + f(W / n * .2) + '" fill="#3b7dd8" text-anchor="middle">' + ABJ[i] + '</text>';
    }
    return o;
  }
  function emptyGrid(n) { return svg(600, 600, '<rect width="600" height="600" fill="#fff"/>' + gridLines(n, 600, 600, true).replace(/#3b7dd8/g, '#7a8aa0'), 'egrid'); }
  function stepNums(cols, rows, W, H, rtl) {
    var o = '', k = 0, r, c;
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) {
      var cc = rtl ? cols - 1 - c : c, x = W / cols * cc + (rtl ? W / cols - 46 : 46), y = H / rows * r + 46; k++;
      o += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="30" fill="#fff" stroke="#111" stroke-width="4"/><text x="' + f(x) + '" y="' + f(y + 13) + '" font-family="Tajawal" font-weight="900" font-size="38" text-anchor="middle" fill="#111">' + N(k) + '</text>';
    }
    for (c = 1; c < cols; c++) o += '<path d="M' + f(W * c / cols) + ' 8V' + (H - 8) + '" stroke="#111" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>';
    for (r = 1; r < rows; r++) o += '<path d="M8 ' + f(H * r / rows) + 'H' + (W - 8) + '" stroke="#111" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>';
    return o;
  }
  function marks(list, W, H, key) {   /* list: [[x%, y%, keyIndex], …]; key: [[label, name, colour], …] */
    return (list || []).map(function (m) {
      var k = key[m[2]] || ['?', '', '#fff'], x = m[0] / 100 * W, y = m[1] / 100 * H;
      return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="22" fill="' + (k[3] ? k[2] : '#fff') + '" stroke="#111" stroke-width="3"/>' + (k[3] ? '' : '<text x="' + f(x) + '" y="' + f(y + 10) + '" font-family="Tajawal" font-weight="900" font-size="28" text-anchor="middle">' + esc(k[0]) + '</text>');
    }).join('');
  }

  /* ── 7) counting: ten-frames, dice dots, number maze ── */
  function tenFrames() {   /* two ten-frames (2 rows × 5), 20 circles; the child colours as many as the page asks */
    var o = '', k, cell = 92, x0 = (1000 - 5 * cell) / 2;
    for (k = 0; k < 20; k++) {
      var fr = Math.floor(k / 10), i = k % 10, row = Math.floor(i / 5), col = i % 5;
      var x = x0 + (4 - col) * cell, y = 20 + fr * 214 + row * cell;   /* fill from the right, like Arabic writing */
      o += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" fill="#fff" stroke="#111" stroke-width="3"/>' + circ(x + cell / 2, y + cell / 2, 32, 'fill="#fff" stroke="#111" stroke-width="3"');
    }
    return svg(1000, 430, o, 'tenf');
  }
  function diceDots(n, size) {
    var P = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]], 6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]],
      7: [[25, 20], [75, 20], [25, 50], [50, 50], [75, 50], [25, 80], [75, 80]], 8: [[25, 18], [75, 18], [25, 40], [75, 40], [25, 62], [75, 62], [25, 84], [75, 84]], 9: [[22, 22], [50, 22], [78, 22], [22, 50], [50, 50], [78, 50], [22, 78], [50, 78], [78, 78]], 10: [[18, 25], [34, 25], [50, 25], [66, 25], [82, 25], [18, 75], [34, 75], [50, 75], [66, 75], [82, 75]] }[n];
    return svg(100, 100, '<rect x="3" y="3" width="94" height="94" rx="14" fill="#fff" stroke="#111" stroke-width="3"/>' + P.map(function (p) { return circ(p[0], p[1], 7.5, 'fill="#111"'); }).join(''), 'dice');
  }
  function numMaze(seed) {   /* 6 cols × 5 rows; a path 1→20 through neighbouring cells; every step unique */
    var C = 6, R = 5, tries = 0, Rn = rng(seed);
    while (tries++ < 4000) {
      var path = [[C - 1, 0]], seen = {}; seen[(C - 1) + ',0'] = 1;
      var ok = true;
      while (path.length < 20) {
        var c = path[path.length - 1], opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (d) { return [c[0] + d[0], c[1] + d[1]]; }).filter(function (q) { return q[0] >= 0 && q[1] >= 0 && q[0] < C && q[1] < R && !seen[q[0] + ',' + q[1]]; });
        if (!opts.length) { ok = false; break; }
        var q = opts[Math.floor(Rn() * opts.length)]; seen[q[0] + ',' + q[1]] = 1; path.push(q);
      }
      if (!ok) continue;
      var g = [], x, y; for (y = 0; y < R; y++) { g.push([]); for (x = 0; x < C; x++) g[y].push(0); }
      path.forEach(function (p, i) { g[p[1]][p[0]] = i + 1; });
      for (y = 0; y < R; y++) for (x = 0; x < C; x++) if (!g[y][x]) g[y][x] = -(2 + Math.floor(Rn() * 18));
      /* uniqueness: from k, only one neighbour holds k+1 */
      var bad = false;
      path.forEach(function (p, i) {
        if (i === 19) return; var cnt = 0;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = p[0] + d[0], ny = p[1] + d[1]; if (nx >= 0 && ny >= 0 && nx < C && ny < R && Math.abs(g[ny][nx]) === i + 2) cnt++; });
        if (cnt !== 1) bad = true;
      });
      if (bad) continue;
      return { g: g.map(function (r) { return r.map(Math.abs); }), path: path, C: C, R: R };
    }
    return null;
  }
  function numMazeHTML(m, solve) {
    var on = {}; m.path.forEach(function (p) { on[p[0] + ',' + p[1]] = 1; });
    return '<table class="nmz' + (solve ? ' sm' : '') + '">' + m.g.map(function (row, y) { return '<tr>' + row.map(function (v, x) { var k = x + ',' + y; return '<td class="' + (solve && on[k] ? 'on' : '') + (v === 1 && on[k] ? ' st' : '') + (v === 20 && on[k] ? ' en' : '') + '">' + N(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }

  /* ── 8) letter grid: find the letter and colour it ── */
  var LOOK = { 'ب': 'تثنيف', 'ت': 'بثنيف', 'ث': 'بتنشق', 'ج': 'حخعغ', 'ح': 'جخعغ', 'خ': 'جحغع', 'د': 'ذرزو', 'ذ': 'درزو', 'ر': 'زدذو', 'ز': 'ردذو', 'س': 'شصضق', 'ش': 'سصضث', 'ص': 'ضسشط', 'ض': 'صسشظ', 'ط': 'ظصضك', 'ظ': 'طضصك', 'ع': 'غجحه', 'غ': 'عخجف', 'ف': 'قغوب', 'ق': 'فوثن', 'ك': 'لطظم', 'ل': 'كاند', 'م': 'هنسو', 'ن': 'بتيث', 'ه': 'ةمعو', 'و': 'رزقم', 'ي': 'بتنى', 'ا': 'لدكن' };
  function letterGrid(L, seed) {
    var R = rng(seed), cells = [], n = 30, k = 6 + Math.floor(R() * 3), pool = (LOOK[L] || 'بتثن').split(''), i;
    for (i = 0; i < n; i++) cells.push(pool[Math.floor(R() * pool.length)]);
    var idx = []; while (idx.length < k) { var j = Math.floor(R() * n); if (idx.indexOf(j) < 0) idx.push(j); }
    idx.forEach(function (j) { cells[j] = L; });
    return { cells: cells, count: k, cols: 6 };
  }
  function letterGridHTML(g) {
    var o = '<div class="lgrid">'; g.cells.forEach(function (c) { o += '<span>' + c + '</span>'; }); return o + '</div>';
  }

  /* ── 9) moon phases (order activity) ── */
  function moonPhase(k) {   /* k: 0 thin crescent … 5 full; drawn as outline only */
    var R = 40, cx = 50, cy = 50, frac = [.12, .3, .5, .7, .88, 1][k], body;
    if (frac === 1) body = circ(cx, cy, R, S);
    else {
      var rx = Math.abs(1 - 2 * frac) * R, sweep = frac < .5 ? 0 : 1;
      body = '<circle cx="50" cy="50" r="40" fill="none" stroke="#bbb" stroke-width="1.6" stroke-dasharray="2 5"/><path d="M50 10A40 40 0 0 1 50 90A' + f(rx) + ' 40 0 0 ' + sweep + ' 50 10Z" ' + S + '/>';
    }
    return svg(100, 100, body, 'moon');
  }

  /* ── 10) Islamic geometric pattern pages (viewBox 700×900, no caption) ── */
  function gframe() {
    return '<rect x="14" y="14" width="672" height="872" rx="22" ' + S + '/><rect x="30" y="30" width="640" height="840" rx="14" ' + T + '/>' +
      '<path d="' + star8D(52, 52, 15) + '" ' + T + '/><path d="' + star8D(648, 52, 15) + '" ' + T + '/><path d="' + star8D(52, 848, 15) + '" ' + T + '/><path d="' + star8D(648, 848, 15) + '" ' + T + '/>';
  }
  var GEO = {
    khatam: function () {
      var cx = 350, cy = 450, g = gframe(), i;
      g += circ(cx, cy, 280, T) + circ(cx, cy, 258, S);
      g += ngon(cx, cy, 258, 4, -90, S) + ngon(cx, cy, 258, 4, -45, S);
      g += ngon(cx, cy, 135, 8, -90 + 22.5, S) + nstar(cx, cy, 88, 42, 8, -90, S) + circ(cx, cy, 22, S);
      for (i = 0; i < 16; i++) { var a = Math.PI * 2 * i / 16; g += circ(cx + 280 * Math.cos(a), cy + 280 * Math.sin(a), 6, T); }
      return g;
    },
    flower: function () {
      var cx = 350, cy = 450, r = 86, g = gframe(), i, a;
      g += circ(cx, cy, 3 * r, S) + circ(cx, cy, 3 * r + 16, T) + circ(cx, cy, r, T);
      for (i = 0; i < 6; i++) { a = Math.PI * i / 3; g += circ(cx + r * Math.cos(a), cy + r * Math.sin(a), r, T); }
      for (i = 0; i < 6; i++) { a = Math.PI * i / 3; g += circ(cx + 2 * r * Math.cos(a), cy + 2 * r * Math.sin(a), r, T); }
      for (i = 0; i < 6; i++) { a = Math.PI / 6 + Math.PI * i / 3; g += circ(cx + r * Math.sqrt(3) * Math.cos(a), cy + r * Math.sqrt(3) * Math.sin(a), r, T); }
      return g;
    },
    carpet: function () {
      var g = gframe(), col, row;
      for (row = 0; row < 6; row++) for (col = 0; col < 4; col++) g += nstar(160 + col * 127, 135 + row * 126, 54, 31, 8, -90, S) + circ(160 + col * 127, 135 + row * 126, 12, T);
      for (row = 0; row < 5; row++) for (col = 0; col < 3; col++) g += ngon(160 + col * 127 + 63.5, 135 + row * 126 + 63, 26, 4, -90, T);
      return g;
    },
    rosette: function () {
      var cx = 350, cy = 450, g = gframe(), i;
      g += circ(cx, cy, 262, S) + circ(cx, cy, 238, T) + petals(cx, cy, 212, 20, 9, 26, T) + petals(cx, cy, 155, 16, 11, 30, T) + petals(cx, cy, 98, 12, 12, 26, S) + petals(cx, cy, 45, 8, 10, 20, T) + circ(cx, cy, 20, S);
      for (i = 0; i < 24; i++) { var a = Math.PI * 2 * i / 24; g += circ(cx + 238 * Math.cos(a), cy + 238 * Math.sin(a), 4.5, T); }
      return g;
    },
    zellij: function () {
      var g = gframe(), r, c, ys = [140, 290, 440, 590, 740];
      for (r = 0; r < ys.length; r++) {
        var y = ys[r]; g += '<path d="M70 ' + (y - 66) + 'h560M70 ' + (y + 66) + 'h560" ' + T + '/>';
        for (c = 0; c < 6; c++) { var x = 122 + c * 91.2; g += (r % 2 === 0) ? ngon(x, y, 38, 4, -90, S) + ngon(x, y, 16, 4, -45, T) : nstar(x, y, 34, 19, 8, -90, S); if (c < 5) g += circ(x + 45.6, y, 6, T); }
      }
      return g;
    },
    finish: function () {   /* finish each row: three solid motifs, the rest dotted */
      var g = gframe(), ys = [170, 380, 590, 780], kinds = ['diamond', 'star', 'scallop', 'octa'], i, j;
      for (i = 0; i < 4; i++) {
        var y = ys[i]; g += '<path d="M80 ' + (y - 74) + 'h540M80 ' + (y + 74) + 'h540" ' + T + '/>';
        for (j = 0; j < 7; j++) {
          var x = 590 - j * 80, a = j < 3 ? S : G;
          if (kinds[i] === 'diamond') g += ngon(x, y, 32, 4, -90, a);
          else if (kinds[i] === 'star') g += nstar(x, y, 32, 17, 8, -90, a);
          else if (kinds[i] === 'octa') g += ngon(x, y, 32, 8, -90 + 22.5, a);
          else g += '<path d="M' + (x - 34) + ' ' + (y + 14) + 'a34 34 0 0 1 68 0" ' + a + '/>';
        }
      }
      return g;
    },
    mirror: function () {   /* a square tile in 4 quarters: three are drawn, the top-left quarter is for the child */
      var g = gframe(), cx = 350, cy = 450, H = 270, q;
      g += '<rect x="' + (cx - H) + '" y="' + (cy - H) + '" width="' + 2 * H + '" height="' + 2 * H + '" ' + S + '/>';
      function quarter(sx, sy, a) {
        var o = '', k; function P(x, y) { return f(cx + sx * x) + ' ' + f(cy + sy * y); }
        o += '<path d="M' + P(0, 0) + 'L' + P(H, H) + '" ' + a + '/>';
        o += '<path d="M' + P(H * .5, 0) + 'L' + P(H, H * .5) + 'M' + P(0, H * .5) + 'L' + P(H * .5, H) + '" ' + a + '/>';
        o += '<path d="M' + P(H * .35, H * .08) + 'Q' + P(H * .7, H * .2) + ' ' + P(H * .78, H * .62) + '" ' + a + '/>';
        o += '<path d="M' + P(H * .08, H * .35) + 'Q' + P(H * .2, H * .7) + ' ' + P(H * .62, H * .78) + '" ' + a + '/>';
        for (k = 1; k <= 3; k++) o += '<path d="M' + P(H * k * .25, H) + 'A' + f(H * .1) + ' ' + f(H * .1) + ' 0 0 ' + (sx * sy > 0 ? 0 : 1) + ' ' + P(H * k * .25, H * .82) + '" ' + a + '/>';
        o += '<path d="M' + P(H * .82, H * .5) + 'L' + P(H * .9, H * .32) + 'L' + P(H * .98, H * .5) + 'L' + P(H * .9, H * .68) + 'Z" ' + a + '/>';
        return o;
      }
      g += quarter(1, 1, S) + quarter(-1, 1, S) + quarter(1, -1, S);
      g += quarter(-1, -1, G);
      g += '<path d="M' + cx + ' ' + (cy - H) + 'V' + (cy + H) + 'M' + (cx - H) + ' ' + cy + 'H' + (cx + H) + '" stroke="#E5574A" stroke-width="2.4" stroke-dasharray="10 8"/>';
      g += nstar(cx, cy, 46, 22, 8, -90, 'stroke="#111" fill="#fff" stroke-width="3"');
      return g;
    },
    girih: function () {   /* interlaced 8-point stars and crosses — a classic repeating tile */
      var g = gframe(), r, c, s = 128;
      for (r = 0; r < 6; r++) for (c = 0; c < 5; c++) {
        var x = 94 + c * s, y = 130 + r * s;
        if (x > 640 || y > 820) continue;
        g += nstar(x, y, 48, 25, 8, -90 + 22.5, S);
        if (c < 4 && r < 5) g += ngon(x + s / 2, y + s / 2, 30, 4, -45, T) + ngon(x + s / 2, y + s / 2, 14, 4, -90, T);
      }
      return g;
    },
    tile6: function () {   /* hexagons and six-point rosettes */
      var g = gframe(), r, c, R = 60, w = R * Math.sqrt(3);
      for (r = 0; r < 7; r++) for (c = 0; c < 5; c++) {
        var x = 120 + c * w + (r % 2 ? w / 2 : 0), y = 120 + r * R * 1.5;
        if (x > 610) continue;
        g += ngon(x, y, R, 6, -90, T) + petals(x, y, 22, 6, 9, 20, S) + circ(x, y, 7, T);
      }
      return g;
    }
  };
  function geoSVG(kind) { return svg(700, 900, (GEO[kind] || GEO.khatam)(), 'geo'); }

  /* the 8-point star with a compass and a ruler, in six steps (code-drawn «ارسم خطوة خطوة») */
  function compassStep(k) {
    var cx = 100, cy = 100, R = 80, o = '', i, done = 'stroke="#111" stroke-width="2.6" fill="none"', light = 'stroke="#bbb" stroke-width="1.6" fill="none"', nw = 'stroke="#E5574A" stroke-width="3.2" fill="none" stroke-linecap="round"';
    function A(x) { return k > x ? light : nw; }
    o += circ(cx, cy, 3, 'fill="#111"');
    if (k >= 1) o += circ(cx, cy, R, k === 1 ? nw : light);
    if (k >= 2) o += '<path d="M20 100H180M100 20V180" ' + A(2) + '/>';
    if (k >= 3) o += '<path d="M43.4 43.4L156.6 156.6M156.6 43.4L43.4 156.6" ' + A(3) + '/>';
    if (k >= 4) o += ngon(cx, cy, R, 4, -90, k === 4 ? nw : done);
    if (k >= 5) o += ngon(cx, cy, R, 4, -45, k === 5 ? nw : done);
    if (k >= 6) { o = circ(cx, cy, R, light) + '<path d="' + star8D(cx, cy, R) + '" stroke="#111" stroke-width="3.4" fill="#fff"/>' + ngon(cx, cy, R * .5, 8, -90 + 22.5, done); }
    return svg(200, 200, o, 'cstep');
  }

  /* simple maze (recursive backtracker) — kept for books that want one */
  function maze(seed, cols, rows) {
    var R = rng(seed), cells = [], i, stack = [];
    for (i = 0; i < cols * rows; i++) cells.push({ v: false, w: [true, true, true, true] });
    function idx(x, y) { return y * cols + x; }
    var cur = [0, 0]; cells[0].v = true; stack.push(cur);
    var D = [[0, -1, 0, 2], [1, 0, 1, 3], [0, 1, 2, 0], [-1, 0, 3, 1]];
    while (stack.length) {
      cur = stack[stack.length - 1];
      var opts = D.filter(function (d) { var nx = cur[0] + d[0], ny = cur[1] + d[1]; return nx >= 0 && ny >= 0 && nx < cols && ny < rows && !cells[idx(nx, ny)].v; });
      if (!opts.length) { stack.pop(); continue; }
      var d = opts[Math.floor(R() * opts.length)], nx = cur[0] + d[0], ny = cur[1] + d[1];
      cells[idx(cur[0], cur[1])].w[d[2]] = false; cells[idx(nx, ny)].w[d[3]] = false; cells[idx(nx, ny)].v = true; stack.push([nx, ny]);
    }
    return { cells: cells, cols: cols, rows: rows };
  }

  window.RASMDRAW = {
    N: N, rng: rng, svg: svg, SHAPE: SHAPE, shapeSVG: shapeSVG, star8D: star8D, crescentD: crescentD,
    pathOverlay: pathOverlay, pathRow: pathRow, DOTS: DOTS, dotsOverlay: dotsOverlay, dotsSVG: dotsSVG,
    hollow: hollow, starBadge: starBadge, motifStrip: motifStrip, gridLines: gridLines, emptyGrid: emptyGrid,
    stepNums: stepNums, marks: marks, tenFrames: tenFrames, diceDots: diceDots, numMaze: numMaze, numMazeHTML: numMazeHTML,
    letterGrid: letterGrid, letterGridHTML: letterGridHTML, moonPhase: moonPhase, geoSVG: geoSVG, GEO: GEO, compassStep: compassStep, maze: maze
  };
})();
