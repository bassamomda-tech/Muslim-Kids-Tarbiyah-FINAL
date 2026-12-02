/* Alhadarah Academy — Activities Club brain games. Self-contained: no network, no accounts.
   ALHGames.mount(element, gameId, { T, lang, onWin(gameId, points) })
   Every game can be played alone (against the computer or as a solo puzzle) or together (two players sharing one device). */
window.ALHGames = (function () {
  const LIST = [
    { id: 'chess', icon: '♞', name: 'Chess', blurb: 'The classic game of strategy. Play the computer or a friend.', modes: ['cpu', 'two'] },
    { id: 'xo', icon: '⭕', name: 'X / O', blurb: 'Three in a row wins. Can you beat the computer?', modes: ['cpu', 'two'] },
    { id: 'four', icon: '🔴', name: 'Four in a Row', blurb: 'Drop counters and connect four before your opponent.', modes: ['cpu', 'two'] },
    { id: 'memory', icon: '🃏', name: 'Arabic Memory', blurb: 'Match each picture with its Arabic word.', modes: ['solo', 'two'] },
    { id: 'sudoku', icon: '🔢', name: 'Sudoku', blurb: 'Fill the grid so no number repeats. 4×4 or 9×9.', modes: ['solo'] },
    { id: 'slide', icon: '🧩', name: 'Sliding Puzzle', blurb: 'Slide the tiles back into order in as few moves as you can.', modes: ['solo'] }
  ];
  const el = (tag, attrs, html) => { const e = document.createElement(tag); for (const k in attrs || {}) { if (k === 'style') e.style.cssText = attrs[k]; else if (k.startsWith('on')) e[k] = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const CSS = `
  .gm{max-width:560px}.gm-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
  .gm-status{font-weight:700;color:var(--purple-d);min-height:1.6em;margin:8px 0;font-size:1.05rem}
  .gm-grid{display:grid;gap:6px;user-select:none;-webkit-user-select:none}
  .gm-cell{border:0;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 2px var(--purple-m);font:700 2.2rem/1 var(--sans);color:var(--purple-d);cursor:pointer;aspect-ratio:1;display:grid;place-items:center;padding:0}
  .gm-cell:disabled{cursor:default}.gm-cell.win{background:var(--green-l)}
  .gm-chess{grid-template-columns:repeat(8,1fr);gap:0;border:3px solid var(--purple-d);border-radius:8px;overflow:hidden;direction:ltr}
  .gm-sq{border:0;aspect-ratio:1;padding:0;font-size:clamp(1.4rem,7vw,2.5rem);line-height:1;cursor:pointer;display:grid;place-items:center;font-family:'Segoe UI Symbol','DejaVu Sans','Noto Sans Symbols2',serif}
  .gm-sq.l{background:#f3ecdd}.gm-sq.d{background:#a98bc9}.gm-sq.sel{background:#e6c66a}.gm-sq.last{box-shadow:inset 0 0 0 3px rgba(201,165,92,.9)}.gm-sq.chk{background:#e88}
  .gm-sq.tgt{background-image:radial-gradient(circle,rgba(53,25,79,.45) 18%,transparent 20%)}.gm-sq.cap{background-image:radial-gradient(circle,transparent 58%,rgba(53,25,79,.45) 60%)}
  .gm-w{color:#fff;text-shadow:0 0 2px #000,0 0 1px #000,1px 1px 0 #000}.gm-b{color:#1b1024}
  .gm-four{grid-template-columns:repeat(7,1fr);background:var(--navy);padding:8px;border-radius:14px;gap:6px;direction:ltr}
  .gm-four .gm-cell{border-radius:50%;background:#fff;box-shadow:none}.gm-four .r{background:#d9443b}.gm-four .y{background:#f2c230}
  .gm-mem{grid-template-columns:repeat(4,1fr)}.gm-card{border:0;border-radius:12px;aspect-ratio:3/4;font:700 1.6rem var(--arabic);cursor:pointer;background:var(--purple);color:#fff}
  .gm-card.up{background:#fff;color:var(--purple-d);box-shadow:inset 0 0 0 2px var(--purple-m)}.gm-card.done{background:var(--green-l);color:#1d6335;cursor:default}
  .gm-sud input{width:100%;aspect-ratio:1;text-align:center;font:700 1.2rem var(--sans);border:1px solid #cfc5dc;border-radius:0;padding:0}
  .gm-sud input[readonly]{background:var(--purple-l);color:var(--purple-d)}.gm-sud input.bad{background:var(--red-l)}
  .gm-sud{gap:0;border:3px solid var(--purple-d);direction:ltr}.gm-slide{direction:ltr}.gm-slide .gm-cell.blank{visibility:hidden}
  .gm-score{display:flex;gap:10px;flex-wrap:wrap}.gm-score span{padding:.2em .7em;border-radius:99px;background:var(--purple-l);font-weight:600}.gm-score .on{background:var(--gold);color:var(--purple-d)}`;
  function css() { if (!document.getElementById('gm-css')) document.head.appendChild(el('style', { id: 'gm-css' }, CSS)); }

  /* ---------- shared bits ---------- */
  function shell(root, o, game, opts) {
    const T = o.T, wrap = el('div', { class: 'gm' });
    const bar = el('div', { class: 'gm-bar' });
    const modeLabel = { cpu: T('Play the computer'), two: T('Two players'), solo: T('Play alone') };
    let mode = game.modes[0], level = 'medium';
    if (game.modes.length > 1) {
      const s = el('select', { 'aria-label': T('Mode'), style: 'width:auto' }); game.modes.forEach(m => s.appendChild(el('option', { value: m }, modeLabel[m]))); s.onchange = () => { mode = s.value; lv.hidden = mode !== 'cpu'; start(); }; bar.appendChild(s);
    }
    const lv = el('select', { 'aria-label': T('Level'), style: 'width:auto' }); (opts.levels || ['easy', 'medium', 'hard']).forEach(l => lv.appendChild(el('option', { value: l }, T(l[0].toUpperCase() + l.slice(1))))); lv.value = opts.defaultLevel || 'medium'; lv.onchange = () => { level = lv.value; start(); };
    level = lv.value; if (game.modes.includes('cpu') || opts.levels) bar.appendChild(lv); lv.hidden = !(mode === 'cpu' || opts.levels);
    const again = el('button', { class: 'btn sm', type: 'button' }, T('New game')); again.onclick = () => start(); bar.appendChild(again);
    const status = el('div', { class: 'gm-status', role: 'status', 'aria-live': 'polite' }), board = el('div');
    wrap.append(bar, status, board); root.innerHTML = ''; root.appendChild(wrap);
    const api = { get mode() { return mode; }, get level() { return level; }, status: t => { status.textContent = t; }, board, bar };
    function start() { board.innerHTML = ''; opts.start(api); }
    start(); return api;
  }

  /* ---------- X / O ---------- */
  function xo(root, o) {
    const T = o.T, LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    const winner = b => { for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { p: b[l[0]], l }; return b.every(Boolean) ? { p: 'draw' } : null; };
    const best = (b, me) => { // full minimax: unbeatable
      let bestS = -2, bestM = -1; const op = me === 'X' ? 'O' : 'X';
      const mm = (bb, turn, depth) => { const w = winner(bb); if (w) return w.p === 'draw' ? 0 : (w.p === me ? 10 - depth : depth - 10);
        let s = turn === me ? -99 : 99; bb.forEach((v, i) => { if (v) return; bb[i] = turn; const r = mm(bb, turn === me ? op : me, depth + 1); bb[i] = null; s = turn === me ? Math.max(s, r) : Math.min(s, r); }); return s; };
      b.forEach((v, i) => { if (v) return; b[i] = me; const s = mm(b, op, 1); b[i] = null; if (s > bestS) { bestS = s; bestM = i; } }); return bestM; };
    shell(root, o, LIST[1], { start(g) {
      const b = Array(9).fill(null); let turn = 'X', over = false;
      const grid = el('div', { class: 'gm-grid', style: 'grid-template-columns:repeat(3,1fr);max-width:320px' }); g.board.appendChild(grid);
      const cells = b.map((_, i) => { const c = el('button', { class: 'gm-cell', type: 'button', 'aria-label': T('Square') + ' ' + (i + 1) }); c.onclick = () => play(i); grid.appendChild(c); return c; });
      const say = () => g.status(g.mode === 'cpu' ? (turn === 'X' ? T('Your turn — you are X') : T('Computer is thinking…')) : T('{0} to play', turn));
      function play(i) { if (over || b[i] || (g.mode === 'cpu' && turn === 'O')) return; put(i); if (!over && g.mode === 'cpu') setTimeout(cpu, 350); }
      function put(i) { b[i] = turn; cells[i].textContent = turn; cells[i].style.color = turn === 'X' ? 'var(--purple)' : 'var(--gold)'; const w = winner(b);
        if (w) { over = true; cells.forEach(c => c.disabled = true); if (w.l) w.l.forEach(k => cells[k].classList.add('win'));
          if (w.p === 'draw') g.status(T('A draw! Well played.')); else if (g.mode === 'cpu') { g.status(w.p === 'X' ? T('You win! 🎉') : T('The computer wins this time. Try again!')); if (w.p === 'X') o.onWin('xo', g.level === 'hard' ? 3 : g.level === 'medium' ? 2 : 1); } else g.status(T('{0} wins! 🎉', w.p)); return; }
        turn = turn === 'X' ? 'O' : 'X'; say(); }
      function cpu() { const free = b.map((v, i) => v ? -1 : i).filter(i => i >= 0); const r = Math.random(); const smart = g.level === 'hard' || (g.level === 'medium' && r < .7) || (g.level === 'easy' && r < .25);
        put(smart ? best(b, 'O') : free[Math.floor(Math.random() * free.length)]); }
      say(); } });
  }

  /* ---------- Four in a row ---------- */
  function four(root, o) {
    const T = o.T, W = 7, H = 6;
    const lines = []; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) [[0, 1], [1, 0], [1, 1], [1, -1]].forEach(([dr, dc]) => { const l = []; for (let k = 0; k < 4; k++) { const rr = r + dr * k, cc = c + dc * k; if (rr < 0 || rr >= H || cc < 0 || cc >= W) return; l.push(rr * W + cc); } lines.push(l); });
    const won = (b, p) => lines.find(l => l.every(i => b[i] === p));
    const drop = (b, c) => { for (let r = H - 1; r >= 0; r--) if (!b[r * W + c]) return r * W + c; return -1; };
    const score = (b, me) => { const op = me === 'r' ? 'y' : 'r'; let s = 0; for (let r = 0; r < H; r++) if (b[r * W + 3] === me) s += 3;
      for (const l of lines) { const m = l.filter(i => b[i] === me).length, t = l.filter(i => b[i] === op).length; if (m && !t) s += m === 3 ? 5 : m === 2 ? 2 : 0; if (t && !m) s -= t === 3 ? 6 : t === 2 ? 2 : 0; } return s; };
    const search = (b, depth, a, z, maxi, me) => { const op = me === 'r' ? 'y' : 'r';
      if (won(b, me)) return 10000 + depth; if (won(b, op)) return -10000 - depth; const cols = [3, 2, 4, 1, 5, 0, 6].filter(c => drop(b, c) >= 0); if (!depth || !cols.length) return score(b, me);
      let v = maxi ? -1e9 : 1e9; for (const c of cols) { const i = drop(b, c); b[i] = maxi ? me : op; const s = search(b, depth - 1, a, z, !maxi, me); b[i] = null;
        if (maxi) { v = Math.max(v, s); a = Math.max(a, v); } else { v = Math.min(v, s); z = Math.min(z, v); } if (a >= z) break; } return v; };
    shell(root, o, LIST[2], { start(g) {
      const b = Array(W * H).fill(null); let turn = 'r', over = false;
      const grid = el('div', { class: 'gm-grid gm-four', style: 'max-width:440px' }); g.board.appendChild(grid);
      const cells = b.map((_, i) => { const c = el('button', { class: 'gm-cell', type: 'button', 'aria-label': T('Column') + ' ' + (i % W + 1) }); c.onclick = () => play(i % W); grid.appendChild(c); return c; });
      const name = p => p === 'r' ? T('Red') : T('Yellow');
      const say = () => g.status(g.mode === 'cpu' ? (turn === 'r' ? T('Your turn — you are Red') : T('Computer is thinking…')) : T('{0} to play', name(turn)));
      function play(c) { if (over || (g.mode === 'cpu' && turn === 'y')) return; if (put(c) && !over && g.mode === 'cpu') setTimeout(cpu, 300); }
      function put(c) { const i = drop(b, c); if (i < 0) return false; b[i] = turn; cells[i].classList.add(turn); const w = won(b, turn);
        if (w) { over = true; w.forEach(k => cells[k].style.boxShadow = '0 0 0 4px #fff inset'); if (g.mode === 'cpu') { g.status(turn === 'r' ? T('You win! 🎉') : T('The computer wins this time. Try again!')); if (turn === 'r') o.onWin('four', g.level === 'hard' ? 3 : g.level === 'medium' ? 2 : 1); } else g.status(T('{0} wins! 🎉', name(turn))); return true; }
        if (b.every(Boolean)) { over = true; g.status(T('A draw! Well played.')); return true; } turn = turn === 'r' ? 'y' : 'r'; say(); return true; }
      function cpu() { const depth = g.level === 'hard' ? 6 : g.level === 'medium' ? 4 : 1; const cols = [3, 2, 4, 1, 5, 0, 6].filter(c => drop(b, c) >= 0);
        if (g.level === 'easy' && Math.random() < .5) return put(cols[Math.floor(Math.random() * cols.length)]);
        let best = cols[0], bv = -1e9; for (const c of cols) { const i = drop(b, c); b[i] = 'y'; const v = search(b, depth - 1, -1e9, 1e9, false, 'y'); b[i] = null; if (v > bv) { bv = v; best = c; } } put(best); }
      say(); } });
  }

  /* ---------- Memory (Arabic words) ---------- */
  const WORDS = [['🍎', 'تُفَّاح'], ['🐱', 'قِطَّة'], ['🏠', 'بَيْت'], ['🌙', 'قَمَر'], ['⭐', 'نَجْمَة'], ['📖', 'كِتَاب'], ['🌳', 'شَجَرَة'], ['🐟', 'سَمَكَة'], ['☀️', 'شَمْس'], ['🚗', 'سَيَّارَة'], ['🐪', 'جَمَل'], ['🌹', 'وَرْدَة']];
  function memory(root, o) {
    const T = o.T;
    shell(root, o, LIST[3], { levels: ['easy', 'hard'], defaultLevel: 'easy', start(g) {
      const pairs = shuffle(WORDS).slice(0, g.level === 'hard' ? 8 : 6), cards = shuffle(pairs.flatMap((p, i) => [{ i, t: p[0] }, { i, t: p[1], ar: 1 }]));
      let open = [], lock = false, moves = 0, found = 0, player = 0; const pts = [0, 0];
      const sc = el('div', { class: 'gm-score' }); g.board.appendChild(sc);
      const grid = el('div', { class: 'gm-grid gm-mem', style: 'max-width:420px;margin-top:10px' }); g.board.appendChild(grid);
      const say = () => { if (g.mode === 'two') sc.innerHTML = `<span class="${player ? '' : 'on'}">${T('Player 1')}: ${pts[0]}</span><span class="${player ? 'on' : ''}">${T('Player 2')}: ${pts[1]}</span>`; else sc.innerHTML = `<span>${T('Moves')}: ${moves}</span><span>${T('Pairs')}: ${found}/${pairs.length}</span>`;
        g.status(g.mode === 'two' ? T('{0} to play', T(player ? 'Player 2' : 'Player 1')) : T('Find the picture that matches each word.')); };
      const btns = cards.map((c, k) => { const b = el('button', { class: 'gm-card', type: 'button', 'aria-label': T('Card') + ' ' + (k + 1) }, '?'); b.onclick = () => flip(k); grid.appendChild(b); return b; });
      function flip(k) { if (lock || open.includes(k) || btns[k].classList.contains('done')) return; btns[k].classList.add('up'); btns[k].textContent = cards[k].t; if (cards[k].ar) { btns[k].lang = 'ar'; try { const u = new SpeechSynthesisUtterance(cards[k].t); u.lang = 'ar-SA'; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
        open.push(k); if (open.length < 2) return; moves++; const [a, b] = open;
        if (cards[a].i === cards[b].i) { [a, b].forEach(x => { btns[x].classList.add('done'); btns[x].disabled = true; }); open = []; found++; pts[player]++; say();
          if (found === pairs.length) { if (g.mode === 'two') g.status(pts[0] === pts[1] ? T('A draw! Well played.') : T('{0} wins! 🎉', T(pts[0] > pts[1] ? 'Player 1' : 'Player 2'))); else { g.status(T('All pairs found in {0} moves! 🎉', moves)); o.onWin('memory', g.level === 'hard' ? 3 : 2); } } return; }
        lock = true; setTimeout(() => { [a, b].forEach(x => { btns[x].classList.remove('up'); btns[x].textContent = '?'; }); open = []; lock = false; player = g.mode === 'two' ? 1 - player : 0; say(); }, 900); say(); }
      say(); } });
  }

  /* ---------- Sudoku ---------- */
  function sudoku(root, o) {
    const T = o.T;
    const gen = n => { const box = n === 4 ? 2 : 3, g = Array(n * n).fill(0);
      const ok = (i, v) => { const r = Math.floor(i / n), c = i % n, br = r - r % box, bc = c - c % box; for (let k = 0; k < n; k++) if (g[r * n + k] === v || g[k * n + c] === v) return false; for (let y = 0; y < box; y++) for (let x = 0; x < box; x++) if (g[(br + y) * n + bc + x] === v) return false; return true; };
      const fill = i => { if (i === n * n) return true; for (const v of shuffle([...Array(n)].map((_, k) => k + 1))) if (ok(i, v)) { g[i] = v; if (fill(i + 1)) return true; g[i] = 0; } return false; };
      fill(0); return { sol: g.slice(), box, ok }; };
    shell(root, o, LIST[4], { levels: ['easy', 'medium', 'hard'], defaultLevel: 'easy', start(g) {
      const n = g.level === 'easy' ? 4 : 9, { sol, box } = gen(n), holes = g.level === 'easy' ? 7 : g.level === 'medium' ? 38 : 50;
      const given = sol.map(() => true); shuffle([...sol.keys()]).slice(0, holes).forEach(i => given[i] = false);
      const grid = el('div', { class: 'gm-grid gm-sud', style: `grid-template-columns:repeat(${n},1fr);max-width:${n === 4 ? 260 : 430}px` }); g.board.appendChild(grid);
      const ins = sol.map((v, i) => { const r = Math.floor(i / n), c = i % n, t = el('input', { inputmode: 'numeric', maxlength: '1', 'aria-label': T('Row {0}, column {1}', r + 1, c + 1) });
        t.style.borderRightWidth = (c % box === box - 1 && c < n - 1) ? '3px' : '1px'; t.style.borderBottomWidth = (r % box === box - 1 && r < n - 1) ? '3px' : '1px'; t.style.borderColor = 'var(--purple-d)';
        if (given[i]) { t.value = v; t.readOnly = true; } t.oninput = () => { t.value = t.value.replace(new RegExp('[^1-' + n + ']', 'g'), '').slice(0, 1); check(); }; grid.appendChild(t); return t; });
      function check() { const vals = ins.map(t => +t.value || 0); let full = true;
        ins.forEach((t, i) => { const v = vals[i]; if (!v) { full = false; t.classList.remove('bad'); return; } const r = Math.floor(i / n), c = i % n, br = r - r % box, bc = c - c % box; let clash = false;
          for (let k = 0; k < n; k++) { if (k !== c && vals[r * n + k] === v) clash = true; if (k !== r && vals[k * n + c] === v) clash = true; }
          for (let y = 0; y < box; y++) for (let x = 0; x < box; x++) { const j = (br + y) * n + bc + x; if (j !== i && vals[j] === v) clash = true; } t.classList.toggle('bad', clash); });
        if (full && !ins.some(t => t.classList.contains('bad'))) { g.status(T('Solved! 🎉 Mā shā’ Allāh.')); ins.forEach(t => t.readOnly = true); o.onWin('sudoku', g.level === 'hard' ? 3 : g.level === 'medium' ? 2 : 1); } }
      g.status(T('Each row, column and box must have every number once.')); } });
  }

  /* ---------- Sliding puzzle ---------- */
  function slide(root, o) {
    const T = o.T, AR = '٠١٢٣٤٥٦٧٨٩';
    shell(root, o, LIST[5], { levels: ['easy', 'hard'], defaultLevel: 'easy', start(g) {
      const n = g.level === 'hard' ? 4 : 3, N = n * n; let t = [...Array(N).keys()].map(i => (i + 1) % N), moves = 0, done = false;
      const nb = i => [i - n, i + n, i % n ? i - 1 : -1, i % n < n - 1 ? i + 1 : -1].filter(j => j >= 0 && j < N);
      for (let k = 0, last = -1; k < (n === 3 ? 80 : 200); k++) { const z = t.indexOf(0), opts = nb(z).filter(j => j !== last); const j = opts[Math.floor(Math.random() * opts.length)]; [t[z], t[j]] = [t[j], t[z]]; last = z; }
      if (t.every((v, i) => v === (i + 1) % N)) { const z = t.indexOf(0), j = nb(z)[0]; [t[z], t[j]] = [t[j], t[z]]; }
      const grid = el('div', { class: 'gm-grid gm-slide', style: `grid-template-columns:repeat(${n},1fr);max-width:${n * 90}px` }); g.board.appendChild(grid);
      const num = v => o.lang === 'ar' ? String(v).split('').map(d => AR[d]).join('') : v;
      const draw = () => { grid.innerHTML = ''; t.forEach((v, i) => { const c = el('button', { class: 'gm-cell' + (v ? '' : ' blank'), type: 'button', 'aria-label': v ? T('Tile {0}', v) : T('Empty space') }, v ? num(v) : ''); c.onclick = () => move(i); grid.appendChild(c); });
        g.status(done ? T('Solved in {0} moves! 🎉', moves) : T('Moves') + ': ' + moves); };
      function move(i) { if (done) return; const z = t.indexOf(0); if (!nb(z).includes(i)) return; [t[z], t[i]] = [t[i], t[z]]; moves++;
        if (t.every((v, k) => v === (k + 1) % N)) { done = true; o.onWin('slide', n === 4 ? 3 : 2); } draw(); }
      draw(); } });
  }

  /* ---------- Chess ---------- */
  const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }, VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  const isW = p => p && p === p.toUpperCase(), side = p => p ? (isW(p) ? 'w' : 'b') : null;
  function chessNew() { const b = Array(64).fill(null), back = 'rnbqkbnr'; for (let c = 0; c < 8; c++) { b[c] = back[c]; b[8 + c] = 'p'; b[48 + c] = 'P'; b[56 + c] = back[c].toUpperCase(); } return { b, turn: 'w', cs: { K: 1, Q: 1, k: 1, q: 1 }, ep: -1 }; }
  function attacked(b, sq, by) { const r = sq >> 3, c = sq & 7, at = (rr, cc) => rr >= 0 && rr < 8 && cc >= 0 && cc < 8 ? b[rr * 8 + cc] : undefined;
    const own = p => p && side(p) === by, is = (p, t) => own(p) && p.toLowerCase() === t;
    const pd = by === 'w' ? 1 : -1; if (is(at(r + pd, c - 1), 'p') || is(at(r + pd, c + 1), 'p')) return true;
    for (const [dr, dc] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) if (is(at(r + dr, c + dc), 'n')) return true;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if ((dr || dc) && is(at(r + dr, c + dc), 'k')) return true;
    for (const [dr, dc, t] of [[1, 0, 'r'], [-1, 0, 'r'], [0, 1, 'r'], [0, -1, 'r'], [1, 1, 'b'], [1, -1, 'b'], [-1, 1, 'b'], [-1, -1, 'b']]) {
      let rr = r + dr, cc = c + dc; while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) { const p = b[rr * 8 + cc]; if (p) { if (own(p) && (p.toLowerCase() === t || p.toLowerCase() === 'q')) return true; break; } rr += dr; cc += dc; } }
    return false; }
  function pseudo(s) { const { b, turn } = s, out = [], add = (f, t, x) => out.push(Object.assign({ f, t }, x || {}));
    for (let f = 0; f < 64; f++) { const p = b[f]; if (!p || side(p) !== turn) continue; const r = f >> 3, c = f & 7, t = p.toLowerCase();
      const slide = (dirs, one) => { for (const [dr, dc] of dirs) { let rr = r + dr, cc = c + dc; while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) { const q = b[rr * 8 + cc]; if (q && side(q) === turn) break; add(f, rr * 8 + cc); if (q || one) break; rr += dr; cc += dc; } } };
      if (t === 'p') { const d = turn === 'w' ? -1 : 1, start = turn === 'w' ? 6 : 1, last = turn === 'w' ? 0 : 7, one = f + d * 8;
        if (!b[one]) { add(f, one, { promo: (one >> 3) === last }); if (r === start && !b[one + d * 8]) add(f, one + d * 8, { double: 1 }); }
        for (const dc of [-1, 1]) { const cc = c + dc; if (cc < 0 || cc > 7) continue; const to = (r + d) * 8 + cc; if (b[to] && side(b[to]) !== turn) add(f, to, { promo: (to >> 3) === last }); else if (to === s.ep) add(f, to, { epCap: to - d * 8 }); } }
      else if (t === 'n') slide([[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], true);
      else if (t === 'b') slide([[1, 1], [1, -1], [-1, 1], [-1, -1]]); else if (t === 'r') slide([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      else if (t === 'q') slide([[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]]);
      else if (t === 'k') { slide([[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]], true);
        const op = turn === 'w' ? 'b' : 'w', home = turn === 'w' ? 60 : 4, K = turn === 'w' ? 'K' : 'k', Q = turn === 'w' ? 'Q' : 'q';
        if (f === home && !attacked(b, home, op)) {
          if (s.cs[K] && !b[home + 1] && !b[home + 2] && b[home + 3] && b[home + 3].toLowerCase() === 'r' && !attacked(b, home + 1, op) && !attacked(b, home + 2, op)) add(f, home + 2, { castle: [home + 3, home + 1] });
          if (s.cs[Q] && !b[home - 1] && !b[home - 2] && !b[home - 3] && b[home - 4] && b[home - 4].toLowerCase() === 'r' && !attacked(b, home - 1, op) && !attacked(b, home - 2, op)) add(f, home - 2, { castle: [home - 4, home - 1] }); } } }
    return out; }
  function apply(s, m) { const b = s.b.slice(), p = b[m.f], cs = Object.assign({}, s.cs); b[m.t] = m.promo ? (isW(p) ? 'Q' : 'q') : p; b[m.f] = null;
    if (m.epCap != null) b[m.epCap] = null; if (m.castle) { b[m.castle[1]] = b[m.castle[0]]; b[m.castle[0]] = null; }
    if (p === 'K') cs.K = cs.Q = 0; if (p === 'k') cs.k = cs.q = 0; [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']].forEach(([sq, k]) => { if (m.f === sq || m.t === sq) cs[k] = 0; });
    return { b, turn: s.turn === 'w' ? 'b' : 'w', cs, ep: m.double ? (m.f + m.t) / 2 : -1 }; }
  function legal(s) { return pseudo(s).filter(m => { const n = apply(s, m), k = n.b.indexOf(s.turn === 'w' ? 'K' : 'k'); return !attacked(n.b, k, n.turn); }); }
  const inCheck = s => attacked(s.b, s.b.indexOf(s.turn === 'w' ? 'K' : 'k'), s.turn === 'w' ? 'b' : 'w');
  function evalB(b) { let v = 0; for (let i = 0; i < 64; i++) { const p = b[i]; if (!p) continue; const r = i >> 3, c = i & 7, t = p.toLowerCase(); let x = VAL[t];
      const center = 3.5 - Math.max(Math.abs(3.5 - r), Math.abs(3.5 - c)); if (t === 'n' || t === 'b') x += center * 8; if (t === 'p') x += (isW(p) ? 6 - r : r - 1) * 6 + (c > 1 && c < 6 ? 6 : 0); if (t === 'q') x += center * 2;
      v += isW(p) ? x : -x; } return v; }
  function search(s, d, a, z) { const ms = legal(s); if (!ms.length) return inCheck(s) ? -99999 - d : 0; if (!d) return (s.turn === 'w' ? 1 : -1) * evalB(s.b);
    ms.sort((x, y) => (s.b[y.t] ? VAL[s.b[y.t].toLowerCase()] : 0) - (s.b[x.t] ? VAL[s.b[x.t].toLowerCase()] : 0));
    let best = -1e9; for (const m of ms) { const v = -search(apply(s, m), d - 1, -z, -a); if (v > best) best = v; if (v > a) a = v; if (a >= z) break; } return best; }
  function cpuMove(s, level) { const ms = shuffle(legal(s)); if (level === 'easy' && Math.random() < .35) return ms[0];
    const d = level === 'hard' ? 3 : level === 'medium' ? 2 : 1; let best = ms[0], bv = -1e9; for (const m of ms) { const v = -search(apply(s, m), d - 1, -1e9, 1e9); if (v > bv) { bv = v; best = m; } } return best; }
  function chess(root, o) {
    const T = o.T;
    shell(root, o, LIST[0], { defaultLevel: 'easy', start(g) {
      let s = chessNew(), sel = -1, targets = [], last = null, over = false; const hist = [];
      const grid = el('div', { class: 'gm-grid gm-chess', style: 'max-width:480px' }); g.board.appendChild(grid);
      const undo = el('button', { class: 'btn sm ghost', type: 'button', style: 'margin-top:10px' }, '↶ ' + T('Undo')); g.board.appendChild(undo);
      undo.onclick = () => { if (!hist.length) return; const steps = g.mode === 'cpu' && s.turn === 'w' && hist.length > 1 ? 2 : 1; for (let k = 0; k < steps; k++) { const h = hist.pop(); s = h.s; last = h.last; } over = false; sel = -1; targets = []; draw(); };
      const files = 'abcdefgh';
      function draw() { grid.innerHTML = ''; const chk = inCheck(s) ? s.b.indexOf(s.turn === 'w' ? 'K' : 'k') : -1;
        for (let i = 0; i < 64; i++) { const p = s.b[i], r = i >> 3, c = i & 7, t = targets.find(m => m.t === i);
          const cls = ['gm-sq', (r + c) % 2 ? 'd' : 'l', i === sel ? 'sel' : '', last && (i === last.f || i === last.t) ? 'last' : '', i === chk ? 'chk' : '', t ? (p || t.epCap != null ? 'cap' : 'tgt') : ''].filter(Boolean).join(' ');
          const b = el('button', { class: cls, type: 'button', 'aria-label': files[c] + (8 - r) + (p ? ' ' + (isW(p) ? T('white') : T('black')) + ' ' + T({ k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' }[p.toLowerCase()]) : '') }, p ? `<span class="${isW(p) ? 'gm-w' : 'gm-b'}">${GLYPH[p.toLowerCase()]}︎</span>` : '');
          b.onclick = () => tap(i); grid.appendChild(b); }
        const ms = legal(s), who = s.turn === 'w' ? T('White') : T('Black');
        if (!ms.length) { over = true; if (inCheck(s)) { const winner = s.turn === 'w' ? 'b' : 'w'; if (g.mode === 'cpu') { g.status(winner === 'w' ? T('Checkmate — you win! 🎉') : T('Checkmate — the computer wins. Try again!')); if (winner === 'w') o.onWin('chess', g.level === 'hard' ? 3 : g.level === 'medium' ? 3 : 2); } else g.status(T('Checkmate! {0} wins 🎉', winner === 'w' ? T('White') : T('Black'))); } else g.status(T('Stalemate — a draw.')); return; }
        if (!s.b.some(p => p && !'Kk'.includes(p))) { over = true; g.status(T('Only kings left — a draw.')); return; }
        g.status((g.mode === 'cpu' ? (s.turn === 'w' ? T('Your move — you are White') : T('Computer is thinking…')) : T('{0} to move', who)) + (inCheck(s) ? ' · ' + T('Check!') : '')); }
      function go(m) { hist.push({ s, last }); s = apply(s, m); last = m; sel = -1; targets = []; draw(); if (!over && g.mode === 'cpu' && s.turn === 'b') setTimeout(() => { if (over || s.turn !== 'b') return; const mv = cpuMove(s, g.level); hist.push({ s, last }); s = apply(s, mv); last = mv; draw(); }, 250); }
      function tap(i) { if (over || (g.mode === 'cpu' && s.turn === 'b')) return; const t = targets.find(m => m.t === i); if (t) return go(t);
        if (s.b[i] && side(s.b[i]) === s.turn) { sel = i; targets = legal(s).filter(m => m.f === i); } else { sel = -1; targets = []; } draw(); }
      draw(); } });
  }

  /* ---------- online: two students on different devices ----------
     The match is just the list of moves; each device rebuilds the game from it, so both always agree. */
  const XL = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const FW = 7, FH = 6, FL = []; for (let r = 0; r < FH; r++) for (let c = 0; c < FW; c++) [[0, 1], [1, 0], [1, 1], [1, -1]].forEach(([dr, dc]) => { const l = []; for (let k = 0; k < 4; k++) { const rr = r + dr * k, cc = c + dc * k; if (rr < 0 || rr >= FH || cc < 0 || cc >= FW) return; l.push(rr * FW + cc); } FL.push(l); });
  const fdrop = (b, c) => { for (let r = FH - 1; r >= 0; r--) if (!b[r * FW + c]) return r * FW + c; return -1; };
  function replay(id, moves) {
    moves = moves || [];
    if (id === 'xo') { const b = Array(9).fill(null); moves.forEach((i, k) => { if (!b[i]) b[i] = k % 2 ? 'O' : 'X'; });
      const l = XL.find(l => b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]);
      return { b, turn: moves.length % 2 ? 'b' : 'a', end: l ? (b[l[0]] === 'X' ? 'a' : 'b') : b.every(Boolean) ? 'draw' : null, line: l || [] }; }
    if (id === 'four') { const b = Array(FW * FH).fill(null); let end = null, line = [];
      moves.forEach((c, k) => { if (end) return; const i = fdrop(b, c); if (i < 0) return; const p = k % 2 ? 'y' : 'r'; b[i] = p; const w = FL.find(l => l.every(j => b[j] === p)); if (w) { end = p === 'r' ? 'a' : 'b'; line = w; } });
      if (!end && b.every(Boolean)) end = 'draw'; return { b, turn: moves.length % 2 ? 'b' : 'a', end, line }; }
    let s = chessNew(), last = null; for (const m of moves) { const mv = legal(s).find(x => x.f === m.f && x.t === m.t); if (!mv) break; s = apply(s, mv); last = mv; }
    const ms = legal(s), end = !ms.length ? (inCheck(s) ? (s.turn === 'w' ? 'b' : 'a') : 'draw') : !s.b.some(p => p && !'Kk'.includes(p)) ? 'draw' : null;
    return { s, last, turn: s.turn === 'w' ? 'a' : 'b', end, check: inCheck(s) };
  }
  // o = { T, side: 'a' | 'b' | null (watching), moves, names: { a, b }, onMove(move) }
  function mountOnline(root, id, o) { css(); const T = o.T || (x => x), g = replay(id, o.moves), mine = g.turn === o.side && !g.end && o.live !== false;
    const nm = x => o.names[x] || '—', mark = { xo: { a: 'X', b: 'O' }, four: { a: T('Red'), b: T('Yellow') }, chess: { a: T('White'), b: T('Black') } }[id];
    const status = g.end ? (g.end === 'draw' ? T('A draw! Well played.') : g.end === o.side ? T('You win! 🎉') : T('{0} wins! 🎉', nm(g.end)))
      : !o.side ? T('{0} to play', nm(g.turn)) : mine ? T('Your turn') + ' (' + mark[o.side] + ')' + (g.check ? ' · ' + T('Check!') : '') : T('Waiting for {0} to play…', nm(g.turn));
    const wrap = el('div', { class: 'gm' }), st = el('div', { class: 'gm-status', role: 'status', 'aria-live': 'polite' }, ''); st.textContent = status; wrap.appendChild(st);
    if (id === 'xo') { const grid = el('div', { class: 'gm-grid', style: 'grid-template-columns:repeat(3,1fr);max-width:320px' });
      g.b.forEach((v, i) => { const c = el('button', { class: 'gm-cell' + (g.line.includes(i) ? ' win' : ''), type: 'button', 'aria-label': T('Square') + ' ' + (i + 1) }, v || ''); if (v) c.style.color = v === 'X' ? 'var(--purple)' : 'var(--gold)'; c.disabled = !mine || !!v; c.onclick = () => o.onMove(i); grid.appendChild(c); }); wrap.appendChild(grid); }
    else if (id === 'four') { const grid = el('div', { class: 'gm-grid gm-four', style: 'max-width:440px' });
      g.b.forEach((v, i) => { const c = el('button', { class: 'gm-cell' + (v ? ' ' + v : ''), type: 'button', 'aria-label': T('Column') + ' ' + (i % FW + 1) }); if (g.line.includes(i)) c.style.boxShadow = '0 0 0 4px #fff inset'; c.disabled = !mine || fdrop(g.b, i % FW) < 0; c.onclick = () => o.onMove(i % FW); grid.appendChild(c); }); wrap.appendChild(grid); }
    else { const s = g.s, flip = o.side === 'b', files = 'abcdefgh', grid = el('div', { class: 'gm-grid gm-chess', style: 'max-width:480px' }); let sel = -1, targets = [];
      const draw = () => { grid.innerHTML = ''; const chk = g.check ? s.b.indexOf(s.turn === 'w' ? 'K' : 'k') : -1;
        for (let n = 0; n < 64; n++) { const i = flip ? 63 - n : n, p = s.b[i], r = i >> 3, c = i & 7, t = targets.find(m => m.t === i);
          const cls = ['gm-sq', (r + c) % 2 ? 'd' : 'l', i === sel ? 'sel' : '', g.last && (i === g.last.f || i === g.last.t) ? 'last' : '', i === chk ? 'chk' : '', t ? (p || t.epCap != null ? 'cap' : 'tgt') : ''].filter(Boolean).join(' ');
          const b = el('button', { class: cls, type: 'button', 'aria-label': files[c] + (8 - r) + (p ? ' ' + (isW(p) ? T('white') : T('black')) + ' ' + T({ k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' }[p.toLowerCase()]) : '') }, p ? `<span class="${isW(p) ? 'gm-w' : 'gm-b'}">${GLYPH[p.toLowerCase()]}︎</span>` : '');
          b.onclick = () => { if (!mine) return; const tm = targets.find(m => m.t === i); if (tm) return o.onMove({ f: tm.f, t: tm.t });
            if (p && side(p) === s.turn) { sel = i; targets = legal(s).filter(m => m.f === i); } else { sel = -1; targets = []; } draw(); };
          grid.appendChild(b); } };
      draw(); wrap.appendChild(grid); }
    root.innerHTML = ''; root.appendChild(wrap); return g; }

  const RUN = { chess, xo, four, memory, sudoku, slide };
  return { list: LIST, mount(root, id, o) { css(); (RUN[id] || xo)(root, Object.assign({ T: s => s, lang: 'en', onWin() {} }, o)); },
    online: ['chess', 'xo', 'four'], mountOnline, replay,
    _chess: { chessNew, legal, apply, inCheck, cpuMove } };
})();
