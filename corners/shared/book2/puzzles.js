/* ═══ puzzles.js — seeded, self-checking puzzle generators for the «أنشطة ذكاء ومهارات» books ═══
   Every generator is deterministic: the same seed always gives the same puzzle, so the printed
   answers always match the printed page. Each returns { html, ans } (ans = answer HTML or null for
   open answers). Generators that can be wrong check themselves (unique sudoku / logic grid /
   futoshiki / magic square / kakuro, every word placed in a word search, a connected crossword,
   one path in a maze…) and throw if the check fails, so a bad puzzle can never reach print.
   Used by skills-book.js. Reads no site data; shapes, grids, clocks and coins are drawn here. */
(function () {
  'use strict';
  var P = window.PUZ = {};

  /* ── basics ── */
  P.rng = function (seed) { var s = Math.abs(Math.floor(seed)) % 2147483647 || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
  function ri(R, a, b) { return a + Math.floor(R() * (b - a + 1)); }
  function sh(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pk(R, a) { return a[Math.floor(R() * a.length)]; }
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  function fail(m) { throw new Error('PUZ: ' + m); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function N(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function hex(c) { c = c.replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { var x = hex(a), y = hex(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(''); }
  P.dark = function (c, t) { return mix(c, '#1a1008', t == null ? .35 : t); };
  P.light = function (c, t) { return mix(c, '#ffffff', t == null ? .8 : t); };
  P.ri = ri; P.sh = sh; P.pk = pk; P.N = N; P.esc = esc; P.range = range;
  var LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح', 'ط', 'ي', 'ك', 'ل'];
  P.LET = LET;
  /* the Arabic alphabet in order (used by ciphers and letter games) */
  var ABC = ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'];
  P.ABC = ABC;
  function bare(s) { return String(s).replace(/[ً-ٰٟـ]/g, ''); }
  P.bare = bare;

  /* ── colours & shapes (drawn, not pictures) ── */
  var COL = { r: ['#E5574A', 'أحمر'], b: ['#2E86C1', 'أزرق'], y: ['#F2C230', 'أصفر'], g: ['#2FA36B', 'أخضر'], o: ['#F08A24', 'برتقاليّ'], p: ['#8E5BB5', 'بنفسجيّ'] };
  var SHP = { c: 'دائرة', s: 'مربّع', t: 'مثلّث', st: 'نجمة', h: 'قلب', d: 'معيّن', x: 'سداسيّ', r: 'مستطيل', m: 'هلال' };
  P.COL = COL; P.SHP = SHP;
  function star(cx, cy, n, R1, R2, rot) { var o = []; for (var i = 0; i < n * 2; i++) { var a = (rot || -90) * Math.PI / 180 + i * Math.PI / n, r = i % 2 ? R2 : R1; o.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); } return o.join(' '); }
  function poly(cx, cy, n, r, rot) { var o = []; for (var i = 0; i < n; i++) { var a = (rot || -90) * Math.PI / 180 + i * 2 * Math.PI / n; o.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); } return o.join(' '); }
  function shapeEl(k) {
    switch (k) {
      case 'c': return '<circle cx="50" cy="50" r="40"/>';
      case 's': return '<rect x="13" y="13" width="74" height="74" rx="3"/>';
      case 't': return '<polygon points="50,10 92,86 8,86"/>';
      case 'st': return '<polygon points="' + star(50, 53, 5, 44, 19) + '"/>';
      case 'h': return '<path d="M50 86 C18 64 6 46 14 28 C22 12 42 12 50 28 C58 12 78 12 86 28 C94 46 82 64 50 86Z"/>';
      case 'd': return '<polygon points="50,6 90,50 50,94 10,50"/>';
      case 'x': return '<polygon points="' + poly(50, 50, 6, 42, 0) + '"/>';
      case 'r': return '<rect x="6" y="27" width="88" height="46" rx="3"/>';
      case 'm': return '<path d="M62 10 A40 40 0 1 0 62 90 A32 32 0 1 1 62 10Z"/>';
      case 'o8': return '<polygon points="' + star(50, 50, 8, 44, 31, -90) + '"/>';
    }
    return '';
  }
  /* one shape as inline SVG. o: {size (css), outline, dash, rot, sw} */
  P.shape = function (k, col, o) {
    o = o || {}; var c = COL[col] ? COL[col][0] : (col || '#fff');
    var fill = o.outline ? 'none' : c, stroke = o.outline ? (o.ink || '#2B2118') : P.dark(c, .3);
    return '<svg class="shp" viewBox="0 0 100 100" style="width:' + (o.size || '14mm') + ';height:' + (o.size || '14mm') + '"><g fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (o.sw || (o.outline ? 3.5 : 3)) + '" stroke-linejoin="round"' + (o.dash ? ' stroke-dasharray="7 6"' : '') + (o.rot ? ' transform="rotate(' + o.rot + ' 50 50)"' : '') + '>' + shapeEl(k) + '</g></svg>';
  };
  P.shapeEl = shapeEl;
  function box(w) { return '<span class="pz-box"' + (w ? ' style="min-width:' + w + '"' : '') + '></span>'; }
  P.box = box;

  /* ═════════ MAZES ═════════ */
  /* rectangular maze (recursive backtracker) — a perfect maze has exactly one path between any two cells */
  P.mazeData = function (seed, cols, rows) {
    var R = P.rng(seed), cells = [], i, stack = [];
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
    var prev = {}, q = [[0, 0]], seen = { '0,0': 1 }, cnt = 1;
    while (q.length) { var c = q.shift(); D.forEach(function (d) { if (cells[idx(c[0], c[1])].w[d[2]]) return; var k = (c[0] + d[0]) + ',' + (c[1] + d[1]); if (!seen[k]) { seen[k] = 1; cnt++; prev[k] = c; q.push([c[0] + d[0], c[1] + d[1]]); } }); }
    if (cnt !== cols * rows) fail('maze not connected');
    var edges = 0; cells.forEach(function (c) { c.w.forEach(function (w) { if (!w) edges++; }); });
    if (edges / 2 !== cols * rows - 1) fail('maze has loops');   // a tree: exactly one path
    var path = [], at = [cols - 1, rows - 1]; while (at) { path.push(at); at = prev[at[0] + ',' + at[1]]; } path.reverse();
    return { cells: cells, cols: cols, rows: rows, path: path };
  };
  P.mazeSVG = function (m, a, b, solve, thick) {
    var s = 30, W = m.cols * s, H = m.rows * s, o = '<svg viewBox="-44 -44 ' + (W + 88) + ' ' + (H + 88) + '" xmlns="http://www.w3.org/2000/svg">';
    o += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff"/>';
    if (solve) o += '<polyline points="' + m.path.map(function (p) { return (p[0] * s + s / 2) + ',' + (p[1] * s + s / 2); }).join(' ') + '" fill="none" stroke="#E5574A" stroke-width="' + (thick ? 9 : 6) + '" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>';
    var d = '';
    for (var y = 0; y < m.rows; y++) for (var x = 0; x < m.cols; x++) {
      var w = m.cells[y * m.cols + x].w, X = x * s, Y = y * s;
      if (w[0] && !(x === 0 && y === 0)) d += 'M' + X + ' ' + Y + 'h' + s;
      if (w[3] && !(x === 0 && y === 0)) d += 'M' + X + ' ' + Y + 'v' + s;
      if (w[1] && !(x === m.cols - 1 && y === m.rows - 1)) d += 'M' + (X + s) + ' ' + Y + 'v' + s;
      if (w[2] && !(x === m.cols - 1 && y === m.rows - 1)) d += 'M' + X + ' ' + (Y + s) + 'h' + s;
    }
    o += '<path d="' + d + '" stroke="#2B2118" stroke-width="' + (thick ? 4.5 : 3.2) + '" stroke-linecap="square" fill="none"/>';
    o += '<text x="-24" y="-6" font-size="' + (thick ? 30 : 34) + '">' + (a || '🚩') + '</text><text x="' + (W - 6) + '" y="' + (H + 34) + '" font-size="' + (thick ? 30 : 34) + '">' + (b || '⭐') + '</text>';
    return o + '</svg>';
  };
  /* circular (theta) maze — rings of cells, carved by the same backtracker */
  P.cmazeData = function (seed, rings) {
    var R = P.rng(seed), cellsPer = [1], r;
    for (r = 1; r <= rings; r++) { var prev = cellsPer[r - 1], c = prev; if (r === 1) c = 6; else if (2 * Math.PI * r / prev > 1.6 * 1) c = prev; if (r > 1 && (2 * Math.PI * r) / c > 1.9) c = prev * 2; cellsPer.push(c); }
    var id = [], all = [], k = 0;
    for (r = 0; r <= rings; r++) { id.push([]); for (var i = 0; i < cellsPer[r]; i++) { id[r].push(k); all.push({ r: r, i: i }); k++; } }
    var nb = all.map(function () { return []; });
    function link(a, b) { nb[a].push(b); nb[b].push(a); }
    for (r = 1; r <= rings; r++) {
      var n = cellsPer[r], pn = cellsPer[r - 1];
      for (i = 0; i < n; i++) {
        link(id[r][i], id[r][(i + 1) % n]);
        var pi = r === 1 ? 0 : Math.floor(i * pn / n); link(id[r][i], id[r - 1][pi]);
      }
    }
    // de-duplicate neighbour lists (ring of size 1 links itself)
    nb = nb.map(function (l, a) { return l.filter(function (b, j) { return b !== a && l.indexOf(b) === j; }); });
    var open = {}, seen = [], st = [0]; seen[0] = 1;
    function key(a, b) { return a < b ? a + '-' + b : b + '-' + a; }
    while (st.length) { var cur = st[st.length - 1], op = nb[cur].filter(function (b) { return !seen[b]; }); if (!op.length) { st.pop(); continue; } var nx = pk(R, op); open[key(cur, nx)] = 1; seen[nx] = 1; st.push(nx); }
    var exitCell = id[rings][ri(R, 0, cellsPer[rings] - 1)];
    var pv = {}, q = [exitCell], sn = {}; sn[exitCell] = 1;
    while (q.length) { var c2 = q.shift(); nb[c2].forEach(function (b) { if (open[key(c2, b)] && !sn[b]) { sn[b] = 1; pv[b] = c2; q.push(b); } }); }
    if (Object.keys(sn).length !== all.length) fail('circular maze not connected');
    var path = [], at = 0; while (at !== undefined) { path.push(at); at = pv[at]; }
    return { rings: rings, per: cellsPer, all: all, id: id, open: open, key: key, exit: exitCell, path: path, nb: nb };
  };
  P.cmazeSVG = function (m, solve) {
    var S = 26, C = (m.rings + 1) * S, o = '<svg viewBox="' + (-C - 30) + ' ' + (-C - 30) + ' ' + (2 * C + 60) + ' ' + (2 * C + 60) + '" xmlns="http://www.w3.org/2000/svg"><circle r="' + C + '" fill="#fff"/>', d = '';
    function pt(r, a) { return [(r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1)]; }
    function arc(r, a1, a2) { var p1 = pt(r, a1), p2 = pt(r, a2); return 'M' + p1[0] + ' ' + p1[1] + 'A' + r + ' ' + r + ' 0 0 1 ' + p2[0] + ' ' + p2[1]; }
    for (var r = 1; r <= m.rings; r++) {
      var n = m.per[r], pn = m.per[r - 1];
      for (var i = 0; i < n; i++) {
        var a1 = -Math.PI / 2 + i * 2 * Math.PI / n, a2 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n, me = m.id[r][i];
        var inner = r === 1 ? m.id[0][0] : m.id[r - 1][Math.floor(i * pn / n)];
        if (!m.open[m.key(me, inner)]) d += arc(r * S, a1, a2);
        var nxt = m.id[r][(i + 1) % n];
        if (!m.open[m.key(me, nxt)]) { var p1 = pt(r * S, a2), p2 = pt((r + 1) * S, a2); d += 'M' + p1[0] + ' ' + p1[1] + 'L' + p2[0] + ' ' + p2[1]; }
        if (r === m.rings && me !== m.exit) d += arc((r + 1) * S, a1, a2);
      }
    }
    if (solve) {
      o += '<polyline fill="none" stroke="#E5574A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".85" points="' + m.path.map(function (c) {
        var cell = m.all[c]; if (cell.r === 0) return '0,0'; var n2 = m.per[cell.r], a = -Math.PI / 2 + (cell.i + .5) * 2 * Math.PI / n2, p = pt((cell.r + .5) * S, a); return p.join(',');
      }).join(' ') + '"/>';
    }
    o += '<path d="' + d + '" stroke="#2B2118" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    var ex = m.all[m.exit], ea = -Math.PI / 2 + (ex.i + .5) * 2 * Math.PI / m.per[ex.r], ep = pt(C + 16, ea);
    o += '<text x="' + ep[0] + '" y="' + ep[1] + '" font-size="26" text-anchor="middle" dominant-baseline="middle">🚪</text><text x="0" y="2" font-size="22" text-anchor="middle" dominant-baseline="middle">⭐</text>';
    return o + '</svg>';
  };

  /* number path: follow 1 → n through touching squares; only one way works */
  P.numPath = function (seed, cols, rows, n, step) {
    step = step || 1;
    for (var t = 0; t < 400; t++) {
      var R = P.rng(seed + t * 101), path = [[0, 0]], used = { '0,0': 1 };
      var ok = (function walk() {
        if (path.length === n) return true;
        var c = path[path.length - 1], D = sh(R, [[1, 0], [-1, 0], [0, 1], [0, -1]]);
        for (var i = 0; i < D.length; i++) { var x = c[0] + D[i][0], y = c[1] + D[i][1], k = x + ',' + y; if (x < 0 || y < 0 || x >= cols || y >= rows || used[k]) continue; used[k] = 1; path.push([x, y]); if (walk()) return true; path.pop(); delete used[k]; }
        return false;
      })();
      if (!ok) continue;
      var g = []; for (var y = 0; y < rows; y++) { g.push([]); for (var x = 0; x < cols; x++) g[y].push(0); }
      path.forEach(function (p, i) { g[p[1]][p[0]] = 1 + i * step; });
      var good = true;
      for (y = 0; y < rows && good; y++) for (x = 0; x < cols && good; x++) {
        if (g[y][x]) continue;
        var bad = {};
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var X = x + d[0], Y = y + d[1]; if (X >= 0 && Y >= 0 && X < cols && Y < rows && g[Y][X] && used[X + ',' + Y]) bad[g[Y][X] + step] = 1; });
        var choices = range(1, n).map(function (v) { return 1 + (v - 1) * step; }).filter(function (v) { return !bad[v]; });
        if (!choices.length) { good = false; break; }
        g[y][x] = -pk(R, choices);   // negative = filler
      }
      if (!good) continue;
      // check: from every path number, exactly one neighbour holds the next number
      for (var i = 0; i < path.length - 1; i++) {
        var c = path[i], want = 1 + (i + 1) * step, cnt = 0;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var X = c[0] + d[0], Y = c[1] + d[1]; if (X >= 0 && Y >= 0 && X < cols && Y < rows && Math.abs(g[Y][X]) === want) cnt++; });
        if (cnt !== 1) { good = false; break; }
      }
      if (good) return { g: g, path: path, cols: cols, rows: rows };
    }
    fail('number path');
  };

  /* ═════════ WORD SEARCH ═════════ */
  var AR_FILL = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  P.wordSearch = function (words, seed, n, diag) {
    for (var t = 0; t < 60; t++) {
      var R = P.rng(seed + t * 7919), grid = [], placed = [], i, j;
      for (i = 0; i < n; i++) { grid.push([]); for (j = 0; j < n; j++) grid[i].push(''); }
      var dirs = [[0, 1], [1, 0]]; if (diag) dirs.push([1, 1]);
      var all = true;
      words.slice().sort(function (a, b) { return b.length - a.length; }).forEach(function (w) {
        var L = Array.from(bare(w).replace(/\s/g, '')), ok = false;
        for (var tries = 0; tries < 400 && !ok; tries++) {
          var d = pk(R, dirs), r = Math.floor(R() * n), c = Math.floor(R() * n);
          if (r + d[0] * (L.length - 1) >= n || c + d[1] * (L.length - 1) >= n) continue;
          var fit = true;
          for (var k = 0; k < L.length; k++) { var g = grid[r + d[0] * k][c + d[1] * k]; if (g && g !== L[k]) { fit = false; break; } }
          if (!fit) continue;
          for (k = 0; k < L.length; k++) grid[r + d[0] * k][c + d[1] * k] = L[k];
          placed.push({ w: w, r: r, c: c, d: d, n: L.length }); ok = true;
        }
        if (!ok) all = false;
      });
      if (!all) continue;
      var key = grid.map(function (row) { return row.map(function (x) { return !!x; }); });
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) if (!grid[i][j]) grid[i][j] = AR_FILL[Math.floor(R() * AR_FILL.length)];
      // every word must appear exactly once in the allowed directions
      var flat = function (w) { return Array.from(bare(w).replace(/\s/g, '')); };
      var good = words.every(function (w) {
        var L = flat(w), cnt = 0;
        for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) dirs.forEach(function (d) {
          for (var k = 0; k < L.length; k++) { var rr = r + d[0] * k, cc = c + d[1] * k; if (rr >= n || cc >= n || grid[rr][cc] !== L[k]) return; } cnt++;
        });
        return cnt === 1;
      });
      if (!good) continue;
      placed.sort(function (a, b) { return words.indexOf(a.w) - words.indexOf(b.w); });
      return { grid: grid, key: key, placed: placed, n: n };
    }
    fail('word search: could not place ' + words.join(','));
  };
  P.wsTable = function (ws, showKey, cell) {
    return '<table class="pz-ws" style="direction:rtl">' + ws.grid.map(function (row, i) {
      return '<tr>' + row.map(function (ch, j) { var on = showKey && ws.key[i][j]; return '<td style="' + (cell ? 'width:' + cell + ';height:' + cell + ';font-size:calc(' + cell + ' * .62);' : '') + (on ? 'background:var(--pcl);color:var(--pcd);font-weight:900' : (showKey ? 'color:#bbb' : '')) + '">' + ch + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  };

  /* ═════════ SUDOKU (unique solution guaranteed) ═════════ */
  function sudokuBoxes(n) { return n === 4 ? [2, 2] : n === 6 ? [2, 3] : [3, 3]; }
  function sudokuSolve(g, n, limit) {
    var bx = sudokuBoxes(n), cnt = 0, sol = null, cells = [];
    for (var i = 0; i < n * n; i++) if (!g[i]) cells.push(i);
    function ok(i, v) {
      var r = Math.floor(i / n), c = i % n, br = Math.floor(r / bx[0]) * bx[0], bc = Math.floor(c / bx[1]) * bx[1], k;
      for (k = 0; k < n; k++) { if (g[r * n + k] === v || g[k * n + c] === v) return false; }
      for (var a = 0; a < bx[0]; a++) for (var b = 0; b < bx[1]; b++) if (g[(br + a) * n + bc + b] === v) return false;
      return true;
    }
    (function go(k) {
      if (cnt >= limit) return;
      if (k === cells.length) { cnt++; sol = g.slice(); return; }
      var i = cells[k];
      for (var v = 1; v <= n; v++) if (ok(i, v)) { g[i] = v; go(k + 1); g[i] = 0; if (cnt >= limit) return; }
    })(0);
    return { count: cnt, sol: sol };
  }
  P.sudoku = function (seed, n, holes) {
    var R = P.rng(seed), bx = sudokuBoxes(n), g = [], i;
    for (i = 0; i < n * n; i++) g.push(0);
    // fill a full grid with a seeded order
    var order = sh(R, range(1, n));
    (function fill(k) {
      if (k === n * n) return true;
      var r = Math.floor(k / n), c = k % n, br = Math.floor(r / bx[0]) * bx[0], bc = Math.floor(c / bx[1]) * bx[1];
      var vals = sh(R, order);
      for (var t = 0; t < n; t++) {
        var v = vals[t], okv = true, q;
        for (q = 0; q < n; q++) if (g[r * n + q] === v || g[q * n + c] === v) { okv = false; break; }
        if (okv) for (var a = 0; a < bx[0] && okv; a++) for (var b = 0; b < bx[1]; b++) if (g[(br + a) * n + bc + b] === v) { okv = false; break; }
        if (!okv) continue;
        g[k] = v; if (fill(k + 1)) return true; g[k] = 0;
      }
      return false;
    })(0);
    var sol = g.slice(), puz = g.slice(), cells = sh(R, range(0, n * n - 1)), removed = 0;
    for (i = 0; i < cells.length && removed < holes; i++) {
      var keep = puz[cells[i]]; puz[cells[i]] = 0;
      if (sudokuSolve(puz.slice(), n, 2).count !== 1) puz[cells[i]] = keep; else removed++;
    }
    var chk = sudokuSolve(puz.slice(), n, 2);
    if (chk.count !== 1 || chk.sol.join() !== sol.join()) fail('sudoku not unique');
    return { n: n, puz: puz, sol: sol, box: bx };
  };
  P.sudokuHTML = function (s, show, sym, cellmm) {
    var bx = s.box, n = s.n, cm = cellmm || (n === 4 ? 30 : n === 6 ? 22 : 16.5);
    var o = '<table class="pz-sud" style="--cm:' + cm + 'mm">';
    for (var r = 0; r < n; r++) {
      o += '<tr>';
      for (var c = 0; c < n; c++) {
        var v = s.puz[r * n + c], sv = s.sol[r * n + c], cls = [];
        if ((c + 1) % bx[1] === 0 && c < n - 1) cls.push('bl'); if ((r + 1) % bx[0] === 0 && r < n - 1) cls.push('bb');
        var inner = v ? (sym ? sym(v) : N(v)) : (show ? '<span class="sv">' + (sym ? sym(sv) : N(sv)) + '</span>' : '');
        o += '<td class="' + cls.join(' ') + (v ? ' giv' : '') + '">' + inner + '</td>';
      }
      o += '</tr>';
    }
    return o + '</table>';
  };

  /* ═════════ LATIN-SQUARE PUZZLES: futoshiki ═════════ */
  P.futoshiki = function (seed, n) {
    var R = P.rng(seed);
    var base = sh(R, range(1, n)), rows = sh(R, range(0, n - 1)), cols = sh(R, range(0, n - 1));
    var sol = []; for (var r = 0; r < n; r++) { sol.push([]); for (var c = 0; c < n; c++) sol[r].push(base[(rows[r] + cols[c]) % n]); }
    var ineq = [];   // [r,c,dir] dir 'h' (between c and c+1) or 'v' (between r and r+1)
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) { if (c < n - 1) ineq.push([r, c, 'h']); if (r < n - 1) ineq.push([r, c, 'v']); }
    ineq = sh(R, ineq);
    var chosen = [], givens = [];
    function count(lim) {
      var g = []; for (var r2 = 0; r2 < n; r2++) { g.push([]); for (var c2 = 0; c2 < n; c2++) g[r2].push(0); }
      givens.forEach(function (x) { g[x[0]][x[1]] = sol[x[0]][x[1]]; });
      var cnt = 0;
      function okc(r2, c2, v) {
        for (var k = 0; k < n; k++) if ((k !== c2 && g[r2][k] === v) || (k !== r2 && g[k][c2] === v)) return false;
        for (var q = 0; q < chosen.length; q++) {
          var e = chosen[q], a = [e[0], e[1]], b = e[2] === 'h' ? [e[0], e[1] + 1] : [e[0] + 1, e[1]];
          var gt = sol[a[0]][a[1]] > sol[b[0]][b[1]];
          var va = (a[0] === r2 && a[1] === c2) ? v : g[a[0]][a[1]], vb = (b[0] === r2 && b[1] === c2) ? v : g[b[0]][b[1]];
          if (va && vb && (gt ? va <= vb : va >= vb)) return false;
        }
        return true;
      }
      (function go(k) {
        if (cnt >= lim) return; if (k === n * n) { cnt++; return; }
        var r2 = Math.floor(k / n), c2 = k % n;
        if (g[r2][c2]) { if (okc(r2, c2, g[r2][c2])) go(k + 1); return; }
        for (var v = 1; v <= n; v++) if (okc(r2, c2, v)) { g[r2][c2] = v; go(k + 1); g[r2][c2] = 0; }
      })(0);
      return cnt;
    }
    var cellsAll = sh(R, range(0, n * n - 1)); givens.push([Math.floor(cellsAll[0] / n), cellsAll[0] % n]);
    var qi = 0;
    while (count(2) > 1) {
      if (chosen.length < Math.round(n * 1.6) && qi < ineq.length) chosen.push(ineq[qi++]);
      else { var cc = cellsAll[givens.length]; givens.push([Math.floor(cc / n), cc % n]); }
      if (givens.length > n * n - 2) fail('futoshiki');
    }
    // drop clues that are not needed
    for (var i = chosen.length - 1; i >= 0; i--) { var e = chosen.splice(i, 1)[0]; if (count(2) !== 1) chosen.splice(i, 0, e); }
    if (count(2) !== 1) fail('futoshiki unique');
    return { n: n, sol: sol, ineq: chosen, givens: givens };
  };
  P.futoshikiHTML = function (f, show) {
    var n = f.n, S = 40, G = 22, W = n * S + (n - 1) * G, o = '<svg class="pz-fut" viewBox="-4 -4 ' + (W + 8) + ' ' + (W + 8) + '">';
    function X(c) { return W - (c * (S + G)) - S; }   // right-to-left
    function Y(r) { return r * (S + G); }
    var giv = {}; f.givens.forEach(function (g) { giv[g[0] + ',' + g[1]] = 1; });
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      o += '<rect x="' + X(c) + '" y="' + Y(r) + '" width="' + S + '" height="' + S + '" rx="5" fill="' + (giv[r + ',' + c] ? '#FFF4DC' : '#fff') + '" stroke="#2B2118" stroke-width="2"/>';
      if (giv[r + ',' + c] || show) o += '<text x="' + (X(c) + S / 2) + '" y="' + (Y(r) + S / 2 + 9) + '" text-anchor="middle" font-size="25" font-weight="900" font-family="Tajawal" fill="' + (giv[r + ',' + c] ? '#2B2118' : '#C0392B') + '">' + N(f.sol[r][c]) + '</text>';
    }
    f.ineq.forEach(function (e) {
      var r = e[0], c = e[1], a = f.sol[r][c], b = e[2] === 'h' ? f.sol[r][c + 1] : f.sol[r + 1][c], gt = a > b, x, y, sym;
      if (e[2] === 'h') { x = X(c) - G / 2; y = Y(r) + S / 2 + 8; sym = gt ? '<' : '>'; }   // c is to the right of c+1 in RTL: a(right) > b(left) reads "b < a"
      else { x = X(c) + S / 2; y = Y(r) + S + G / 2 + 7; sym = gt ? '∨' : '∧'; }
      o += '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" font-weight="900" fill="#C0392B" font-family="Arial">' + sym + '</text>';
    });
    return o + '</svg>';
  };

  /* magic square 3×3 from the numbers a … a+8 (Lo Shu, rotated/reflected) — unique completion checked */
  P.magic = function (seed, start, holes) {
    var R = P.rng(seed), L = [[2, 7, 6], [9, 5, 1], [4, 3, 8]], t = ri(R, 0, 7), g = L.map(function (r) { return r.slice(); });
    for (var k = 0; k < t % 4; k++) g = g[0].map(function (_, i) { return g.map(function (r) { return r[i]; }).reverse(); });
    if (t > 3) g = g.map(function (r) { return r.slice().reverse(); });
    var off = start - 1; g = g.map(function (r) { return r.map(function (v) { return v + off; }); });
    var S = g[0][0] + g[0][1] + g[0][2], flat = [].concat.apply([], g);
    var cells = sh(R, range(0, 8)), hid = cells.slice(0, holes);
    function solutions() {
      var miss = hid.map(function (i) { return flat[i]; }), cnt = 0;
      (function perm(a, k) {
        if (k === a.length) { var f = flat.slice(); hid.forEach(function (i, j) { f[i] = a[j]; }); var lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; if (lines.every(function (l) { return f[l[0]] + f[l[1]] + f[l[2]] === S; })) cnt++; return; }
        for (var i = k; i < a.length; i++) { var x = a[k]; a[k] = a[i]; a[i] = x; perm(a, k + 1); a[i] = a[k]; a[k] = x; }
      })(miss.slice(), 0);
      return cnt;
    }
    while (solutions() !== 1) hid.pop();
    return { g: flat, S: S, hid: hid, start: start };
  };

  /* number pyramid: every brick = the sum of the two under it; the blanks can be found one by one */
  P.pyramid = function (seed, base, hide, maxv) {
    var R = P.rng(seed), rows = [[]];
    for (var i = 0; i < base; i++) rows[0].push(ri(R, 1, maxv || 9));
    for (var r = 1; r < base; r++) { rows.push([]); for (i = 0; i < base - r; i++) rows[r].push(rows[r - 1][i] + rows[r - 1][i + 1]); }
    var cells = []; rows.forEach(function (row, r) { row.forEach(function (_, i) { cells.push([r, i]); }); });
    for (var t = 0; t < 300; t++) {
      var hid = sh(P.rng(seed + t), cells).slice(0, hide), H = {}; hid.forEach(function (c) { H[c[0] + ',' + c[1]] = 1; });
      var known = {}; cells.forEach(function (c) { if (!H[c[0] + ',' + c[1]]) known[c[0] + ',' + c[1]] = 1; });
      var prog = true;
      while (prog) { prog = false; for (var rr = 1; rr < base; rr++) for (var ii = 0; ii < base - rr; ii++) { var p = rr + ',' + ii, a = (rr - 1) + ',' + ii, b = (rr - 1) + ',' + (ii + 1), s = [known[p], known[a], known[b]].filter(Boolean).length; if (s === 2) { known[p] = known[a] = known[b] = 1; prog = true; } } }
      if (Object.keys(known).length === cells.length) return { rows: rows, hid: H };
    }
    fail('pyramid');
  };
  P.pyramidHTML = function (p, show) {
    var base = p.rows[0].length, W = 30, o = '<div class="pz-pyr">';
    for (var r = base - 1; r >= 0; r--) {
      o += '<div class="row">' + p.rows[r].map(function (v, i) { var h = p.hid[r + ',' + i]; return '<span class="' + (h ? 'h' : '') + '">' + (!h ? N(v) : show ? '<b>' + N(v) + '</b>' : '') + '</span>'; }).join('') + '</div>';
    }
    return o + '</div>';
  };

  /* kakuro-style sum square: 3×3, digits 1–9 once each; row and column sums given; unique */
  P.sumSquare = function (seed, gives) {
    var R = P.rng(seed);
    for (var t = 0; t < 200; t++) {
      var d = sh(P.rng(seed + t * 31), range(1, 9)), rs = [0, 1, 2].map(function (r) { return d[r * 3] + d[r * 3 + 1] + d[r * 3 + 2]; }), cs = [0, 1, 2].map(function (c) { return d[c] + d[3 + c] + d[6 + c]; });
      var giv = sh(P.rng(seed + t), range(0, 8)).slice(0, gives), G = {}; giv.forEach(function (i) { G[i] = d[i]; });
      var cnt = 0, rest = range(1, 9).filter(function (v) { return giv.every(function (i) { return d[i] !== v; }); });
      (function perm(a, k) {
        if (cnt > 1) return;
        if (k === a.length) { var f = [], j = 0; for (var i = 0; i < 9; i++) f.push(G[i] != null ? G[i] : a[j++]); if ([0, 1, 2].every(function (r) { return f[r * 3] + f[r * 3 + 1] + f[r * 3 + 2] === rs[r] && f[r] + f[3 + r] + f[6 + r] === cs[r]; })) cnt++; return; }
        for (var i2 = k; i2 < a.length; i2++) { var x = a[k]; a[k] = a[i2]; a[i2] = x; perm(a, k + 1); a[i2] = a[k]; a[k] = x; }
      })(rest.slice(), 0);
      if (cnt === 1) return { d: d, rs: rs, cs: cs, G: G };
    }
    fail('sum square');
  };

  /* cross-math: a 3×3 grid of numbers with + / − across and down; blanks unique */
  P.crossMath = function (seed, maxv, blanks) {
    for (var t = 0; t < 400; t++) {
      var R = P.rng(seed + t * 13), g = [], i;
      for (i = 0; i < 9; i++) g.push(ri(R, 1, maxv));
      var ops = []; for (i = 0; i < 12; i++) ops.push(R() < .6 ? '+' : '−');
      // rows: g[r0] op g[r1] op g[r2] = rr ; cols likewise (left-to-right evaluation)
      function ev(a, o1, b, o2, c) { var x = o1 === '+' ? a + b : a - b; return o2 === '+' ? x + c : x - c; }
      var rr = [0, 1, 2].map(function (r) { return ev(g[r * 3], ops[r * 2], g[r * 3 + 1], ops[r * 2 + 1], g[r * 3 + 2]); });
      var cc = [0, 1, 2].map(function (c) { return ev(g[c], ops[6 + c * 2], g[3 + c], ops[7 + c * 2], g[6 + c]); });
      if (rr.concat(cc).some(function (v) { return v < 0 || v > maxv * 2; })) continue;
      var hid = sh(R, range(0, 8)).slice(0, blanks), cnt = 0;
      (function go(k, f) {
        if (cnt > 1) return;
        if (k === hid.length) { if ([0, 1, 2].every(function (r) { return ev(f[r * 3], ops[r * 2], f[r * 3 + 1], ops[r * 2 + 1], f[r * 3 + 2]) === rr[r] && ev(f[r], ops[6 + r * 2], f[3 + r], ops[7 + r * 2], f[6 + r]) === cc[r]; })) cnt++; return; }
        for (var v = 0; v <= maxv; v++) { f[hid[k]] = v; go(k + 1, f); }
      })(0, g.slice());
      if (cnt === 1) return { g: g, ops: ops, rr: rr, cc: cc, hid: hid };
    }
    fail('cross math');
  };

  /* ═════════ LOGIC GRID (one solution) ═════════ */
  function perms(a) { if (a.length <= 1) return [a.slice()]; var o = []; a.forEach(function (x, i) { perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { o.push([x].concat(p)); }); }); return o; }
  P.perms = perms;
  /* people[], cats: [{name, items[], verb}] (1 or 2 categories). Returns clues (text) and the solution. */
  P.logic = function (seed, people, cats, girls) {
    var R = P.rng(seed), n = people.length, P1 = perms(range(0, n - 1));
    var sol = cats.map(function () { return pk(R, P1); });   // sol[k][person] = item index
    var space = [[]]; cats.forEach(function () { var ns = []; space.forEach(function (s) { P1.forEach(function (p) { ns.push(s.concat([p])); }); }); space = ns; });
    var cand = [];
    function g(p) { return girls && girls.indexOf(people[p]) > -1; }
    people.forEach(function (_, p) {
      cats.forEach(function (c, k) {
        c.items.forEach(function (it, i) {
          if (sol[k][p] === i) cand.push({ w: 1, txt: c.yes(people[p], it, g(p)), f: (function (p, k, i) { return function (s) { return s[k][p] === i; }; })(p, k, i) });
          else cand.push({ w: 3, txt: c.no(people[p], it, g(p)), f: (function (p, k, i) { return function (s) { return s[k][p] !== i; }; })(p, k, i) });
        });
      });
    });
    if (cats.length === 2) {
      cats[0].items.forEach(function (a, i) {
        cats[1].items.forEach(function (b, j) {
          var who = sol[0].indexOf(i), same = sol[1][who] === j;
          var f = (function (i, j, same) { return function (s) { var w = s[0].indexOf(i); return (s[1][w] === j) === same; }; })(i, j, same);
          cand.push({ w: same ? 1 : 2, txt: same ? cats[0].link(a, b) : cats[0].nolink(a, b), f: f });
        });
      });
    }
    cand = sh(R, cand).sort(function (a, b) { return b.w - a.w + (R() - .5) * 2.5; });
    var chosen = [], left = space;
    for (var i = 0; i < cand.length && left.length > 1; i++) {
      var nl = left.filter(cand[i].f); if (nl.length < left.length && nl.length > 0) { chosen.push(cand[i]); left = nl; }
    }
    if (left.length !== 1) fail('logic not unique');
    for (i = chosen.length - 1; i >= 0; i--) { var trial = chosen.slice(0, i).concat(chosen.slice(i + 1)); if (space.filter(function (s) { return trial.every(function (c) { return c.f(s); }); }).length === 1) chosen = trial; }
    var fin = space.filter(function (s) { return chosen.every(function (c) { return c.f(s); }); });
    if (fin.length !== 1) fail('logic final');
    return { clues: sh(R, chosen).map(function (c) { return c.txt; }), sol: sol, people: people, cats: cats };
  };

  /* ═════════ NONOGRAM ═════════ */
  function lineClue(a) { var o = [], r = 0; a.forEach(function (v) { if (v) r++; else if (r) { o.push(r); r = 0; } }); if (r) o.push(r); return o.length ? o : [0]; }
  function linePlacements(clue, n) {
    if (clue.length === 1 && clue[0] === 0) return [new Array(n).fill(0)];
    var out = [];
    (function go(i, pos, acc) {
      if (i === clue.length) { var a = acc.slice(); while (a.length < n) a.push(0); out.push(a); return; }
      var rest = clue.slice(i + 1).reduce(function (s, v) { return s + v + 1; }, 0);
      for (var p = pos; p + clue[i] + rest <= n; p++) { var a2 = acc.slice(); while (a2.length < p) a2.push(0); for (var k = 0; k < clue[i]; k++) a2.push(1); if (i < clue.length - 1) a2.push(0); go(i + 1, a2.length, a2); }
    })(0, 0, []);
    return out;
  }
  P.nonogram = function (rowsStr) {
    var g = rowsStr.map(function (r) { return Array.from(r).map(function (c) { return c === '#' ? 1 : 0; }); }), H = g.length, W = g[0].length;
    var rc = g.map(lineClue), cc = range(0, W - 1).map(function (c) { return lineClue(g.map(function (r) { return r[c]; })); });
    // line solver: must solve the whole picture by logic alone (so a child can do it)
    var k = g.map(function (r) { return r.map(function () { return -1; }); }), rp = rc.map(function (c) { return linePlacements(c, W); }), cp = cc.map(function (c) { return linePlacements(c, H); }), prog = true;
    function reduce(pl, get) { pl = pl.filter(function (a) { return a.every(function (v, i) { var x = get(i); return x < 0 || x === v; }); }); return pl; }
    while (prog) {
      prog = false;
      for (var r = 0; r < H; r++) { rp[r] = reduce(rp[r], function (i) { return k[r][i]; }); for (var c = 0; c < W; c++) { if (k[r][c] >= 0) continue; var all1 = rp[r].every(function (a) { return a[c] === 1; }), all0 = rp[r].every(function (a) { return a[c] === 0; }); if (all1 || all0) { k[r][c] = all1 ? 1 : 0; prog = true; } } }
      for (c = 0; c < W; c++) { cp[c] = reduce(cp[c], function (i) { return k[i][c]; }); for (r = 0; r < H; r++) { if (k[r][c] >= 0) continue; var a1 = cp[c].every(function (a) { return a[r] === 1; }), a0 = cp[c].every(function (a) { return a[r] === 0; }); if (a1 || a0) { k[r][c] = a1 ? 1 : 0; prog = true; } } }
    }
    for (r = 0; r < H; r++) for (c = 0; c < W; c++) if (k[r][c] !== g[r][c]) fail('nonogram not line-solvable');
    return { g: g, rc: rc, cc: cc, W: W, H: H };
  };
  P.nonogramHTML = function (q, show, cellmm) {
    var cm = cellmm || 11, maxR = Math.max.apply(null, q.rc.map(function (c) { return c.length; })), maxC = Math.max.apply(null, q.cc.map(function (c) { return c.length; }));
    var o = '<table class="pz-non" style="--cm:' + cm + 'mm">';
    for (var i = 0; i < maxC; i++) {
      o += '<tr>' + q.cc.map(function (c) { var v = c[c.length - maxC + i]; return '<th class="cc">' + (v != null ? N(v) : '') + '</th>'; }).join('') + '<th class="corner" colspan="' + maxR + '"></th></tr>';
    }
    q.g.forEach(function (row, r) {
      o += '<tr>' + row.map(function (v, c) { return '<td class="' + ((c + 1) % 5 === 0 && c < q.W - 1 ? 'bl ' : '') + ((r + 1) % 5 === 0 && r < q.H - 1 ? 'bb ' : '') + (show && v ? 'on' : '') + '"></td>'; }).join('') +
        '<th class="rc" colspan="' + maxR + '">' + q.rc[r].map(N).join(' ') + '</th></tr>';
    });
    return o + '</table>';
  };

  /* ═════════ SHAPES & SPACE ═════════ */
  /* polyomino helpers */
  function norm(cells) { var mx = Math.min.apply(null, cells.map(function (c) { return c[0]; })), my = Math.min.apply(null, cells.map(function (c) { return c[1]; })); return cells.map(function (c) { return [c[0] - mx, c[1] - my]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; }); }
  function keyOf(c) { return norm(c).map(function (x) { return x.join(','); }).join(';'); }
  function rot(c) { return c.map(function (p) { return [-p[1], p[0]]; }); }
  function mir(c) { return c.map(function (p) { return [-p[0], p[1]]; }); }
  function randPoly(R, size, box) {
    for (var t = 0; t < 500; t++) {
      var c = [[ri(R, 0, box - 1), ri(R, 0, box - 1)]], seen = {}; seen[c[0].join()] = 1;
      while (c.length < size) { var b = pk(R, c), d = pk(R, [[1, 0], [-1, 0], [0, 1], [0, -1]]), x = b[0] + d[0], y = b[1] + d[1]; if (x < 0 || y < 0 || x >= box || y >= box || seen[x + ',' + y]) continue; seen[x + ',' + y] = 1; c.push([x, y]); }
      var rots = [c]; for (var i = 0; i < 3; i++) rots.push(rot(rots[i]));
      var mk = keyOf(mir(c)); if (rots.some(function (q) { return keyOf(q) === mk; })) continue;   // must be chiral
      if (new Set(rots.map(keyOf)).size < 4) continue;
      return c;
    }
    fail('poly');
  }
  P.polySVG = function (cells, col, sz) {
    var c = norm(cells), w = Math.max.apply(null, c.map(function (p) { return p[0]; })) + 1, h = Math.max.apply(null, c.map(function (p) { return p[1]; })) + 1, S = 20, m = Math.max(w, h) * S;
    var ox = (m - w * S) / 2, oy = (m - h * S) / 2;
    return '<svg viewBox="-4 -4 ' + (m + 8) + ' ' + (m + 8) + '" style="width:' + (sz || '30mm') + '">' + c.map(function (p, i) { return '<rect x="' + (ox + p[0] * S) + '" y="' + (oy + p[1] * S) + '" width="' + S + '" height="' + S + '" fill="' + (i === 0 ? P.dark(col, .2) : col) + '" stroke="#2B2118" stroke-width="1.6"/>'; }).join('') + '</svg>';
  };
  /* "which one is the same shape turned?" — one answer is a rotation, the others are mirror images */
  P.rotation = function (seed, size, mode) {
    var R = P.rng(seed), c = randPoly(R, size, 4), rs = [c, rot(c), rot(rot(c)), rot(rot(rot(c)))], ms = rs.map(mir);
    var opts, ans;
    if (mode === 'odd') { var mpos = ri(R, 0, 3); opts = sh(R, rs.slice(1)).slice(0, 3); opts.splice(mpos, 0, pk(R, ms)); ans = mpos; }
    else { ans = ri(R, 0, 3); opts = sh(R, ms).slice(0, 3); opts.splice(ans, 0, pk(R, rs.slice(1))); }
    // self-check
    var tk = rs.map(keyOf), okCount = opts.filter(function (o) { return tk.indexOf(keyOf(o)) > -1; }).length;
    if (mode === 'odd' ? okCount !== 3 : okCount !== 1) fail('rotation');
    return { target: c, opts: opts, ans: ans };
  };
  /* cube nets — a net is valid if rolling a die over it visits all six faces */
  function foldsToCube(cells) {
    var S = {}; cells.forEach(function (c) { S[c.join()] = 1; });
    var faces = {}, st = [[cells[0], { t: 'T', b: 'B', n: 'N', s: 'S', e: 'E', w: 'W' }]], seen = {}; seen[cells[0].join()] = 1; faces['B'] = 1;
    while (st.length) {
      var it = st.pop(), c = it[0], o = it[1];
      [[1, 0, 'e'], [-1, 0, 'w'], [0, 1, 's'], [0, -1, 'n']].forEach(function (d) {
        var nc = [c[0] + d[0], c[1] + d[1]], k = nc.join(); if (!S[k] || seen[k]) return; seen[k] = 1;
        var no = Object.assign({}, o);
        if (d[2] === 'e') { no.b = o.e; no.e = o.t; no.t = o.w; no.w = o.b; }
        if (d[2] === 'w') { no.b = o.w; no.w = o.t; no.t = o.e; no.e = o.b; }
        if (d[2] === 's') { no.b = o.s; no.s = o.t; no.t = o.n; no.n = o.b; }
        if (d[2] === 'n') { no.b = o.n; no.n = o.t; no.t = o.s; no.s = o.b; }
        faces[no.b] = 1; st.push([nc, no]);
      });
    }
    return Object.keys(faces).length === 6;
  }
  P.foldsToCube = foldsToCube;
  P.nets = function (seed, nValid, nBad) {
    var R = P.rng(seed), good = [], bad = [], seenK = {};
    for (var t = 0; t < 4000 && (good.length < nValid || bad.length < nBad); t++) {
      var c = [[0, 0]], s = { '0,0': 1 };
      while (c.length < 6) { var b = pk(R, c), d = pk(R, [[1, 0], [-1, 0], [0, 1], [0, -1]]), x = b[0] + d[0], y = b[1] + d[1]; if (s[x + ',' + y]) continue; if (Math.abs(x) > 3 || Math.abs(y) > 3) continue; s[x + ',' + y] = 1; c.push([x, y]); }
      var n = norm(c), w = Math.max.apply(null, n.map(function (p) { return p[0]; })) + 1, h = Math.max.apply(null, n.map(function (p) { return p[1]; })) + 1;
      if (w > 4 || h > 4) continue;
      var k = keyOf(n); if (seenK[k]) continue; seenK[k] = 1;
      var ok = foldsToCube(n);
      // bad nets must at least look tempting: no 2×2 block of four is too easy, keep a mix
      if (ok && good.length < nValid) good.push(n); else if (!ok && bad.length < nBad && R() < .5) bad.push(n);
    }
    if (good.length < nValid || bad.length < nBad) fail('nets');
    var all = sh(R, good.map(function (g) { return { c: g, ok: true }; }).concat(bad.map(function (b) { return { c: b, ok: false }; })));
    return all;
  };

  /* how many squares / triangles / rectangles? (figures whose count has a formula) */
  P.countFig = function (kind, a, b) {
    var o = '<svg viewBox="-6 -6 212 212" class="pz-fig">', n = 0, i, j;
    if (kind === 'squares') {   // a×a grid of squares: Σ k²
      var s = 200 / a; for (i = 0; i <= a; i++) o += '<line x1="0" y1="' + i * s + '" x2="200" y2="' + i * s + '"/><line x1="' + i * s + '" y1="0" x2="' + i * s + '" y2="200"/>';
      for (i = 1; i <= a; i++) n += i * i;
    } else if (kind === 'rects') {   // a×b grid: C(a+1,2)·C(b+1,2)
      var sw = 200 / a, shh = 120 / b; o = '<svg viewBox="-6 -46 212 212" class="pz-fig">';
      for (i = 0; i <= a; i++) o += '<line x1="' + i * sw + '" y1="0" x2="' + i * sw + '" y2="120"/>';
      for (j = 0; j <= b; j++) o += '<line x1="0" y1="' + j * shh + '" x2="200" y2="' + j * shh + '"/>';
      n = (a * (a + 1) / 2) * (b * (b + 1) / 2);
    } else {   // triangle: base cut into a parts by lines from the top, plus b lines across → (b+1)·a(a+1)/2
      var A = [100, 4], B = [4, 196], C = [196, 196];
      o += '<polygon points="100,4 4,196 196,196"/>';
      for (i = 1; i < a; i++) o += '<line x1="100" y1="4" x2="' + (4 + 192 * i / a) + '" y2="196"/>';
      for (j = 1; j <= b; j++) { var t = j / (b + 1), y = 4 + 192 * t; o += '<line x1="' + (100 - 96 * t) + '" y1="' + y + '" x2="' + (100 + 96 * t) + '" y2="' + y + '"/>'; }
      n = (b + 1) * a * (a + 1) / 2;
    }
    return { svg: o + '</svg>', n: n };
  };

  /* tangram — the classic 7 pieces in a 4×4 square (units); silhouettes are built from the same
     pieces, so every silhouette can really be made. Checked: no overlaps, areas add up. */
  P.TAN = {
    L1: [[0, 0], [4, 0], [2, 2]], L2: [[0, 0], [2, 2], [0, 4]], M: [[4, 4], [2, 4], [4, 2]], S1: [[4, 0], [4, 2], [3, 1]],
    S2: [[2, 2], [3, 3], [1, 3]], Q: [[2, 2], [3, 1], [4, 2], [3, 3]], PL: [[0, 4], [1, 3], [3, 3], [2, 4]]
  };
  P.TANCOL = { L1: '#E5574A', L2: '#2E86C1', M: '#F2C230', S1: '#2FA36B', S2: '#8E5BB5', Q: '#F08A24', PL: '#1ABC9C' };
  function area(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function inPoly(x, y, p) { var c = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) { if (((p[i][1] > y) !== (p[j][1] > y)) && (x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0])) c = !c; } return c; }
  P.tanCheck = function (pieces) {
    var tot = 0; pieces.forEach(function (p) { tot += area(p); });
    var bad = 0, minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9; pieces.forEach(function (p) { p.forEach(function (q) { minx = Math.min(minx, q[0]); maxx = Math.max(maxx, q[0]); miny = Math.min(miny, q[1]); maxy = Math.max(maxy, q[1]); }); });
    for (var x = minx + .013; x < maxx; x += .05) for (var y = miny + .017; y < maxy; y += .05) { var h = 0; pieces.forEach(function (p) { if (inPoly(x, y, p)) h++; }); if (h > 1) bad++; }
    if (bad) fail('tangram overlap'); return tot;
  };
  P.tanSVG = function (pieces, mode, sz, cols) {
    var all = [].concat.apply([], pieces), minx = Math.min.apply(null, all.map(function (q) { return q[0]; })), maxx = Math.max.apply(null, all.map(function (q) { return q[0]; })), miny = Math.min.apply(null, all.map(function (q) { return q[1]; })), maxy = Math.max.apply(null, all.map(function (q) { return q[1]; }));
    var S = 40, pad = 6;
    return '<svg viewBox="' + (minx * S - pad) + ' ' + (miny * S - pad) + ' ' + ((maxx - minx) * S + 2 * pad) + ' ' + ((maxy - miny) * S + 2 * pad) + '" style="height:' + (sz || '40mm') + '">' + pieces.map(function (p, i) {
      var pts = p.map(function (q) { return (q[0] * S).toFixed(1) + ',' + (q[1] * S).toFixed(1); }).join(' ');
      if (mode === 'sil') return '<polygon points="' + pts + '" fill="#2B2118" stroke="#2B2118" stroke-width="1.2" stroke-linejoin="round"/>';
      if (mode === 'cut') return '<polygon points="' + pts + '" fill="' + (cols ? cols[i] : '#fff') + '" stroke="#2B2118" stroke-width="2.2" stroke-dasharray="6 4"/>';
      return '<polygon points="' + pts + '" fill="' + (cols ? cols[i] : '#ddd') + '" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>';
    }).join('') + '</svg>';
  };
  P.tMove = function (p, dx, dy) { return p.map(function (q) { return [q[0] + dx, q[1] + dy]; }); };

  /* seven-segment matchstick equations: find puzzles where moving ONE stick makes a true sum */
  var SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
  function segOf(s) { for (var d in SEG) if (SEG[d] === s.split('').sort().join('')) return +d; return null; }
  P.matchFind = function (seed, want) {
    var R = P.rng(seed), found = [], L = 'abcdefg'.split('');
    // tokens: [d1, op, d2, '=', d3]; op '+' = 2 sticks (h+v), '−' = 1 stick
    function evalT(t) { return (t[1] === '+' ? t[0] + t[2] : t[0] - t[2]) === t[3]; }
    function states(t) { // list of [sets...] where op is a set {'h','v'}
      return [SEG[t[0]].split(''), t[1] === '+' ? ['h', 'v'] : ['h'], SEG[t[2]].split(''), SEG[t[3]].split('')];
    }
    function decode(st) {
      var a = segOf(st[0].join('')), b = segOf(st[2].join('')), c = segOf(st[3].join('')), op = st[1].length === 2 ? '+' : (st[1].length === 1 && st[1][0] === 'h' ? '−' : null);
      return (a == null || b == null || c == null || !op) ? null : [a, op, b, c];
    }
    for (var a = 0; a <= 9; a++) for (var b = 0; b <= 9; b++) for (var c = 0; c <= 9; c++) ['+', '−'].forEach(function (op) {
      var t = [a, op, b, c]; if (evalT(t)) return;
      var st = states(t), sols = [];
      for (var i = 0; i < 4; i++) for (var si = 0; si < st[i].length; si++) {
        var seg = st[i][si];
        for (var j = 0; j < 4; j++) {
          var pool = j === 1 ? ['h', 'v'] : L;
          pool.forEach(function (ns) {
            if (i === j && ns === seg) return;
            var cp = st.map(function (x) { return x.slice(); }); cp[i].splice(cp[i].indexOf(seg), 1);
            if (cp[j].indexOf(ns) > -1) return; cp[j].push(ns);
            var d = decode(cp); if (d && evalT(d)) { var k = d.join(' '); if (sols.indexOf(k) < 0) sols.push(k); }
          });
        }
      }
      if (sols.length === 1) found.push({ q: t, a: sols[0].split(' ').map(function (x) { return isNaN(+x) ? x : +x; }) });
    });
    found = sh(R, found);
    if (found.length < want) fail('matchsticks');
    return found.slice(0, want);
  };
  P.matchSVG = function (t, h) {
    var o = '<svg viewBox="0 0 330 110" style="height:' + (h || '24mm') + ';direction:ltr">', x = 10;
    function stick(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#E9B872" stroke-width="7" stroke-linecap="round"/><circle cx="' + x2 + '" cy="' + y2 + '" r="5" fill="#C0392B"/>'; }
    function digit(d, X) {
      var s = SEG[d], W = 40, H = 45, Y = 10, q = '';
      if (s.indexOf('a') > -1) q += stick(X + 4, Y, X + W - 4, Y);
      if (s.indexOf('b') > -1) q += stick(X + W, Y + 4, X + W, Y + H - 4);
      if (s.indexOf('c') > -1) q += stick(X + W, Y + H + 4, X + W, Y + 2 * H - 4);
      if (s.indexOf('d') > -1) q += stick(X + 4, Y + 2 * H, X + W - 4, Y + 2 * H);
      if (s.indexOf('e') > -1) q += stick(X, Y + H + 4, X, Y + 2 * H - 4);
      if (s.indexOf('f') > -1) q += stick(X, Y + 4, X, Y + H - 4);
      if (s.indexOf('g') > -1) q += stick(X + 4, Y + H, X + W - 4, Y + H);
      return q;
    }
    o += digit(t[0], x); x += 70;
    o += stick(x, 55, x + 36, 55); if (t[1] === '+') o += stick(x + 18, 37, x + 18, 73); x += 66;
    o += digit(t[2], x); x += 70;
    o += '<rect x="' + x + '" y="44" width="34" height="6" rx="3" fill="#7A6A58"/><rect x="' + x + '" y="60" width="34" height="6" rx="3" fill="#7A6A58"/>'; x += 54;
    o += digit(t[3], x);
    return o + '</svg>';
  };

  /* ═════════ NUMBERS: clocks, coins, fractions, rulers, charts ═════════ */
  P.clock = function (h, m, o) {
    o = o || {};
    var s = '<svg viewBox="-60 -60 120 120" style="width:' + (o.size || '38mm') + '"><circle r="56" fill="#fff" stroke="#2B2118" stroke-width="3"/><circle r="52" fill="none" stroke="' + (o.col || '#2E86C1') + '" stroke-width="1.5" opacity=".5"/>';
    for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6 - Math.PI / 2; s += '<text x="' + (40 * Math.cos(a)).toFixed(1) + '" y="' + (40 * Math.sin(a) + 5).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="800" font-family="Tajawal" fill="#2B2118">' + (o.latin ? i : N(i)) + '</text>'; }
    for (i = 0; i < 60; i++) { var b = i * Math.PI / 30, L = i % 5 ? 2.5 : 5; s += '<line x1="' + (52 * Math.cos(b)).toFixed(1) + '" y1="' + (52 * Math.sin(b)).toFixed(1) + '" x2="' + ((52 - L) * Math.cos(b)).toFixed(1) + '" y2="' + ((52 - L) * Math.sin(b)).toFixed(1) + '" stroke="#2B2118" stroke-width="' + (i % 5 ? .8 : 1.6) + '"/>'; }
    if (!o.empty) {
      var ha = ((h % 12) + m / 60) * Math.PI / 6 - Math.PI / 2, ma = m * Math.PI / 30 - Math.PI / 2;
      s += '<line x1="0" y1="0" x2="' + (24 * Math.cos(ha)).toFixed(1) + '" y2="' + (24 * Math.sin(ha)).toFixed(1) + '" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/>';
      s += '<line x1="0" y1="0" x2="' + (38 * Math.cos(ma)).toFixed(1) + '" y2="' + (38 * Math.sin(ma)).toFixed(1) + '" stroke="#2B2118" stroke-width="3" stroke-linecap="round"/>';
    }
    return s + '<circle r="3.5" fill="#2B2118"/></svg>';
  };
  P.timeStr = function (h, m) { return N(h) + ':' + N(('0' + m).slice(-2)); };
  /* a coin (circle) or a note (rectangle) with its value written on it */
  P.coin = function (v, o) {
    o = o || {};
    if (v >= 20) return '<svg viewBox="0 0 120 60" style="width:' + (o.nw || '26mm') + '"><rect x="2" y="2" width="116" height="56" rx="6" fill="' + (v >= 50 ? '#B9E4C9' : '#CFE3F7') + '" stroke="#2B2118" stroke-width="2"/><rect x="9" y="9" width="102" height="42" rx="4" fill="none" stroke="#2B2118" stroke-width="1" stroke-dasharray="3 3"/><text x="60" y="40" text-anchor="middle" font-size="24" font-weight="900" font-family="Tajawal" fill="#2B2118">' + N(v) + '</text></svg>';
    var c = v >= 10 ? '#E8C35A' : v >= 5 ? '#D9D9D9' : v >= 2 ? '#E7B07A' : '#F0D9A8';
    return '<svg viewBox="0 0 60 60" style="width:' + (o.size || (v >= 10 ? '15mm' : v >= 5 ? '13.5mm' : '12mm')) + '"><circle cx="30" cy="30" r="27" fill="' + c + '" stroke="#2B2118" stroke-width="2"/><circle cx="30" cy="30" r="21" fill="none" stroke="#2B2118" stroke-width="1" stroke-dasharray="2 3"/><text x="30" y="38" text-anchor="middle" font-size="22" font-weight="900" font-family="Tajawal" fill="#2B2118">' + N(v) + '</text></svg>';
  };
  /* fraction drawings: circle pie or bar, n parts, k shaded (k=0: blank to colour) */
  P.frac = function (n, k, kind, sz, col) {
    col = col || '#F2C230';
    var o = '<svg viewBox="-52 -52 104 104" style="width:' + (sz || '30mm') + '">';
    if (kind === 'bar') {
      o = '<svg viewBox="0 0 160 44" style="width:' + (sz || '50mm') + '">';
      for (var i = 0; i < n; i++) o += '<rect x="' + (2 + i * 156 / n) + '" y="2" width="' + (156 / n) + '" height="40" fill="' + (i < k ? col : '#fff') + '" stroke="#2B2118" stroke-width="2"/>';
      return o + '</svg>';
    }
    if (n === 1) return o + '<circle r="48" fill="' + (k ? col : '#fff') + '" stroke="#2B2118" stroke-width="2.4"/></svg>';
    for (i = 0; i < n; i++) {
      var a1 = -Math.PI / 2 + i * 2 * Math.PI / n, a2 = a1 + 2 * Math.PI / n;
      o += '<path d="M0 0 L' + (48 * Math.cos(a1)).toFixed(2) + ' ' + (48 * Math.sin(a1)).toFixed(2) + ' A48 48 0 ' + (n === 1 ? 1 : 0) + ' 1 ' + (48 * Math.cos(a2)).toFixed(2) + ' ' + (48 * Math.sin(a2)).toFixed(2) + 'Z" fill="' + (i < k ? col : '#fff') + '" stroke="#2B2118" stroke-width="2.2" stroke-linejoin="round"/>';
    }
    return o + '</svg>';
  };
  P.fracTxt = function (a, b) { return '<span class="pz-fr"><b>' + N(a) + '</b><i>' + N(b) + '</i></span>'; };
  /* a true-size centimetre ruler (1 cm = 10 mm on paper) */
  P.ruler = function (cm) {
    var o = '<svg viewBox="-3 0 ' + (cm * 10 + 6) + ' 14" style="width:' + (cm * 10 + 6) + 'mm;height:14mm;direction:ltr"><rect x="-2" y="0" width="' + (cm * 10 + 4) + '" height="13" rx="1" fill="#FFF4C7" stroke="#2B2118" stroke-width=".35"/>';
    for (var i = 0; i <= cm * 10; i++) o += '<line x1="' + i + '" y1="0" x2="' + i + '" y2="' + (i % 10 ? (i % 5 ? 2.2 : 3.4) : 5) + '" stroke="#2B2118" stroke-width=".25"/>' + (i % 10 ? '' : '<text x="' + i + '" y="9.5" text-anchor="middle" font-size="3.6" font-weight="700" font-family="Tajawal">' + N(i / 10) + '</text>');
    return o + '</svg>';
  };

  /* ═════════ CROSSWORD (connected, checked) ═════════ */
  /* words: [{w, clue}] — builds a crossword where every word crosses another */
  P.crossword = function (seed, words, maxN) {
    maxN = maxN || 11;
    for (var t = 0; t < 120; t++) {
      var R = P.rng(seed + t * 977), list = t < 15 ? sh(R, words).sort(function (a, b) { return bare(b.w).length - bare(a.w).length + (R() - .5); }) : sh(R, words);
      var G = {}, placed = [];
      function L(w) { return Array.from(bare(w).replace(/\s/g, '').replace(/[أإآ]/g, 'ا')); }  // hamza seats share the alif box
      function can(L1, r, c, d) {
        var dr = d ? 1 : 0, dc = d ? 0 : 1, cross = 0;
        if (G[(r - dr) + ',' + (c - dc)] || G[(r + dr * L1.length) + ',' + (c + dc * L1.length)]) return -1;
        for (var k = 0; k < L1.length; k++) {
          var rr = r + dr * k, cc = c + dc * k, g = G[rr + ',' + cc];
          if (g) { if (g.ch !== L1[k] || g['d' + d]) return -1; cross++; }
          else {
            if (d) { if (G[rr + ',' + (cc - 1)] || G[rr + ',' + (cc + 1)]) return -1; }
            else { if (G[(rr - 1) + ',' + cc] || G[(rr + 1) + ',' + cc]) return -1; }
          }
        }
        return cross;
      }
      function put(item, r, c, d) { var L1 = L(item.w); for (var k = 0; k < L1.length; k++) { var key = (r + (d ? k : 0)) + ',' + (c + (d ? 0 : k)); G[key] = G[key] || { ch: L1[k] }; G[key]['d' + d] = 1; } placed.push({ w: item.w, clue: item.clue, ic: item.ic, r: r, c: c, d: d, L: L1 }); }
      put(list[0], 0, 0, 0);
      var okAll = true, queue = list.slice(1), miss = 0;
      while (queue.length) {
        var item = queue.shift(), L1 = L(item.w), best = null;
        Object.keys(G).forEach(function (k) {
          var p = k.split(',').map(Number), g = G[k];
          L1.forEach(function (ch, j) {
            if (ch !== g.ch) return;
            [0, 1].forEach(function (d) { var r = p[0] - (d ? j : 0), c = p[1] - (d ? 0 : j), x = can(L1, r, c, d); if (x > 0 && (!best || x > best.x || (x === best.x && R() < .3))) best = { r: r, c: c, d: d, x: x }; });
          });
        });
        if (!best) { if (++miss > queue.length + 1) { okAll = false; break; } queue.push(item); continue; }
        miss = 0; put(item, best.r, best.c, best.d);
      }
      if (!okAll) continue;
      var ks = Object.keys(G).map(function (k) { return k.split(',').map(Number); }), r0 = Math.min.apply(null, ks.map(function (k) { return k[0]; })), c0 = Math.min.apply(null, ks.map(function (k) { return k[1]; }));
      var H = Math.max.apply(null, ks.map(function (k) { return k[0]; })) - r0 + 1, W = Math.max.apply(null, ks.map(function (k) { return k[1]; })) - c0 + 1;
      if (H > maxN || W > maxN) continue;
      // number the starts (reading order: top to bottom, right to left)
      placed.forEach(function (p) { p.r -= r0; p.c -= c0; });
      var starts = {}; placed.forEach(function (p) { starts[p.r + ',' + p.c] = 1; });
      var order = Object.keys(starts).map(function (k) { return k.split(',').map(Number); }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      order.forEach(function (s, i) { starts[s[0] + ',' + s[1]] = i + 1; });
      placed.forEach(function (p) { p.no = starts[p.r + ',' + p.c]; });
      var grid = {}; ks.forEach(function (k) { grid[(k[0] - r0) + ',' + (k[1] - c0)] = G[k.join(',')].ch; });
      return { placed: placed, grid: grid, H: H, W: W, starts: starts };
    }
    fail('crossword: ' + words.map(function (w) { return w.w; }).join(','));
  };
  /* Arabic crosswords run right-to-left: column c is drawn from the right */
  P.crosswordHTML = function (x, show, cellmm) {
    var cm = cellmm || 12, o = '<table class="pz-xw" style="--cm:' + cm + 'mm;direction:rtl">';
    for (var r = 0; r < x.H; r++) {
      o += '<tr>';
      for (var c = 0; c < x.W; c++) { var ch = x.grid[r + ',' + c], no = x.starts[r + ',' + c]; o += ch ? '<td class="on">' + (no ? '<i>' + N(no) + '</i>' : '') + (show ? '<b>' + ch + '</b>' : '') + '</td>' : '<td></td>'; }
      o += '</tr>';
    }
    return o + '</table>';
  };

  /* ═════════ dot-to-dot figures (geometric only) ═════════ */
  P.DOTS = {
    star: (function () { var o = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 40 : 95; o.push([100 + r * Math.cos(a), 108 + r * Math.sin(a)]); } return o; })(),
    house: [[40, 190], [40, 100], [100, 30], [160, 100], [160, 190], [120, 190], [120, 140], [80, 140], [80, 190]],
    lantern: [[100, 10], [125, 40], [150, 60], [150, 150], [125, 175], [100, 195], [75, 175], [50, 150], [50, 60], [75, 40]],
    star8: (function () { var o = []; for (var i = 0; i < 16; i++) { var a = -Math.PI / 2 + i * Math.PI / 8, r = i % 2 ? 62 : 95; o.push([100 + r * Math.cos(a), 104 + r * Math.sin(a)]); } return o; })(),
    boat: [[20, 130], [180, 130], [150, 180], [50, 180], [20, 130], [95, 130], [95, 20], [160, 110], [95, 110]],
    diamond: [[100, 10], [150, 60], [190, 105], [150, 150], [100, 200], [50, 150], [10, 105], [50, 60]],
    cup: [[50, 40], [150, 40], [140, 150], [120, 175], [80, 175], [60, 150]],
    tent: [[10, 190], [100, 20], [190, 190], [130, 190], [100, 120], [70, 190]],
    moon: (function () { var o = []; for (var i = 0; i <= 8; i++) { var a = -Math.PI / 2 - 0.35 + i * (Math.PI + .7) / 8; o.push([100 - 90 * Math.cos(a) * -1, 105 + 90 * Math.sin(a)]); } for (i = 7; i >= 1; i--) { var b = -Math.PI / 2 - .2 + i * (Math.PI + .4) / 8; o.push([130 - 70 * Math.cos(b) * -1, 105 + 75 * Math.sin(b)]); } return o; })()
  };
  P.dotsSVG = function (pts, show, sz, latin) {
    var o = '<svg viewBox="-10 -10 220 225" style="width:' + (sz || '120mm') + '">';
    if (show) o += '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="#FFF3C8" stroke="#2B2118" stroke-width="3" stroke-linejoin="round"/>';
    pts.forEach(function (p, i) {
      var dx = p[0] - 100, dy = p[1] - 105, L = Math.sqrt(dx * dx + dy * dy) || 1;
      o += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (show ? 2.5 : 4) + '" fill="#2B2118"/>';
      if (!show) o += '<text x="' + (p[0] + dx / L * 11).toFixed(1) + '" y="' + (p[1] + dy / L * 11 + 4).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="900" font-family="Tajawal" fill="#C0392B">' + (latin ? i + 1 : N(i + 1)) + '</text>';
    });
    return o + '</svg>';
  };

  /* colour-by-number geometric tile (an 8-point-star tiling) — regions numbered 1–4 */
  P.colorNum = function (seed, cols, rows, show, sz, palette) {
    var R = P.rng(seed), S = 60, o = '<svg viewBox="0 0 ' + (cols * S) + ' ' + (rows * S) + '" style="width:' + (sz || '150mm') + '">', pal = palette || ['#F2C230', '#2E86C1', '#2FA36B', '#E5574A'];
    var variant = ri(R, 0, 2);
    function tx(x, y, n) { return show ? '' : '<text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="900" font-family="Tajawal" fill="#7A6A58">' + N(n) + '</text>'; }
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var X = x * S, Y = y * S, cx = X + S / 2, cy = Y + S / 2, k = (x + y) % 2;
      var bg = variant === 2 ? (k ? 4 : 1) : 1, starN = variant === 1 ? (k ? 2 : 3) : 2, mid = variant === 0 ? 3 : (k ? 3 : 4);
      o += '<rect x="' + X + '" y="' + Y + '" width="' + S + '" height="' + S + '" fill="' + (show ? pal[bg - 1] : '#fff') + '" stroke="#2B2118" stroke-width="1.4"/>' + tx(X + 7, Y + 7, bg);
      o += '<polygon points="' + star(cx, cy, 8, 27, 19, -90) + '" fill="' + (show ? pal[starN - 1] : '#fff') + '" stroke="#2B2118" stroke-width="1.4"/>' + tx(cx, cy - 15, starN);
      o += '<polygon points="' + poly(cx, cy, 8, 11, -90 + 22.5) + '" fill="' + (show ? pal[mid - 1] : '#fff') + '" stroke="#2B2118" stroke-width="1.4"/>' + tx(cx, cy, mid);
    }
    return o + '</svg>';
  };

  /* symmetric pictures for "complete the other half" (8 wide; mirrored down the middle) */
  P.HALVES = {
    heart: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...', '........'],
    house: ['...##...', '..####..', '.######.', '########', '.##..##.', '.##..##.', '.######.', '.######.'],
    tree: ['...##...', '..####..', '.######.', '########', '.######.', '...##...', '...##...', '..####..'],
    lantern: ['...##...', '..####..', '.##..##.', '.#.##.#.', '.#.##.#.', '.##..##.', '..####..', '...##...'],
    dome: ['...##...', '..####..', '.######.', '.######.', '########', '#.#..#.#', '#.#..#.#', '########'],
    cup: ['........', '########', '#.####.#', '.######.', '.######.', '..####..', '...##...', '.######.'],
    star: ['...##...', '...##...', '########', '.######.', '..####..', '.######.', '.##..##.', '##....##'],
    boat: ['...#....', '...##...', '...###..', '...#....', '########', '.######.', '..####..', '........']
  };
  P.gridArt = function (rows, mode, cellmm, col) {
    var H = rows.length, W = rows[0].length, cm = cellmm || 10, o = '<table class="pz-ga" style="--cm:' + cm + 'mm">';
    rows.forEach(function (row) {
      o += '<tr>' + Array.from(row).map(function (ch, c) {
        var on = ch === '#', half = mode === 'half' ? c >= W / 2 : true, cls = c === W / 2 - 1 && mode === 'half' ? ' axis' : '';
        return '<td class="' + cls + '" style="' + (on && (mode === 'full' || (mode === 'half' && !half) || mode === 'show') ? 'background:' + (col || '#2E86C1') : '') + '"></td>';
      }).join('') + '</tr>';
    });
    return o + '</table>';
  };

  /* arrows on a grid (unplugged coding) */
  P.arrowGrid = function (seed, n, rocks) {
    var R = P.rng(seed);
    for (var t = 0; t < 400; t++) {
      var S = [0, n - 1], G = [n - 1, 0], rk = {}, i;
      for (i = 0; i < rocks; i++) { var x = ri(R, 0, n - 1), y = ri(R, 0, n - 1); if ((x === S[0] && y === S[1]) || (x === G[0] && y === G[1])) continue; rk[x + ',' + y] = 1; }
      var pv = {}, q = [S], seen = {}; seen[S.join()] = 1;
      while (q.length) { var c = q.shift(); [[1, 0, '←'], [-1, 0, '→'], [0, -1, '↑'], [0, 1, '↓']].forEach(function (d) { var nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny; if (nx < 0 || ny < 0 || nx >= n || ny >= n || rk[k] || seen[k]) return; seen[k] = 1; pv[k] = [c, d[2]]; q.push([nx, ny]); }); }
      if (!seen[G.join()]) continue;
      var path = [], at = G.join(); while (pv[at]) { path.unshift(pv[at][1]); at = pv[at][0].join(); }
      var turns = 0; for (i = 1; i < path.length; i++) if (path[i] !== path[i - 1]) turns++;
      if (path.length < n + 1 || turns < 3) continue;
      return { n: n, S: S, G: G, rk: rk, path: path };
    }
    fail('arrows');
  };
  /* x grows to the LEFT on the page (RTL), so '←' moves x+1 */
  P.arrowSVG = function (a, opt) {
    opt = opt || {}; var n = a.n, S = 40, o = '<svg viewBox="-4 -4 ' + (n * S + 8) + ' ' + (n * S + 8) + '" style="width:' + (opt.w || '70mm') + '">';
    function X(x) { return (n - 1 - x) * S; }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var k = x + ',' + y; o += '<rect x="' + X(x) + '" y="' + y * S + '" width="' + S + '" height="' + S + '" fill="' + (a.rk[k] ? '#9C8F7D' : '#fff') + '" stroke="#2B2118" stroke-width="1.5"/>';
      if (a.rk[k]) o += '<text x="' + (X(x) + S / 2) + '" y="' + (y * S + S / 2 + 8) + '" text-anchor="middle" font-size="22">🪨</text>';
    }
    if (opt.path) { var c = a.S.slice(), pts = [[X(c[0]) + S / 2, c[1] * S + S / 2]]; opt.path.forEach(function (d) { if (d === '←') c[0]++; if (d === '→') c[0]--; if (d === '↑') c[1]--; if (d === '↓') c[1]++; pts.push([X(c[0]) + S / 2, c[1] * S + S / 2]); }); o += '<polyline points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="#E5574A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>'; }
    o += '<text x="' + (X(a.S[0]) + S / 2) + '" y="' + (a.S[1] * S + S / 2 + 9) + '" text-anchor="middle" font-size="24">' + (opt.from || '🐝') + '</text>';
    if (!opt.noGoal) o += '<text x="' + (X(a.G[0]) + S / 2) + '" y="' + (a.G[1] * S + S / 2 + 9) + '" text-anchor="middle" font-size="24">' + (opt.to || '🌸') + '</text>';
    if (opt.labels) { for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (!a.rk[x + ',' + y] && !(x === a.S[0] && y === a.S[1])) o += '<text x="' + (X(x) + 6) + '" y="' + (y * S + 12) + '" font-size="9" font-weight="800" fill="#B8A88F" font-family="Tajawal">' + LET[y] + N(x + 1) + '</text>'; }
    return o + '</svg>';
  };
  P.arrowRun = function (a, prog) { var c = a.S.slice(); prog.forEach(function (d) { if (d === '←') c[0]++; if (d === '→') c[0]--; if (d === '↑') c[1]--; if (d === '↓') c[1]++; if (c[0] < 0 || c[1] < 0 || c[0] >= a.n || c[1] >= a.n || a.rk[c.join()]) fail('arrow program leaves the board'); }); return c; };

  /* ciphers */
  P.cipherKey = function (seed, letters) { var R = P.rng(seed), nums = sh(R, range(1, letters.length)); var k = {}; letters.forEach(function (l, i) { k[l] = nums[i]; }); return k; };
})();
