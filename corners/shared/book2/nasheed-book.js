/* ════════════════════════════════════════════════════════════════
   nasheed-book.js — renders a nasheed book (window.NBOOK config +
   window.ANASHEED1-style data) as printable A4 pages.
   Pictures: CFG.art is the art folder (relative to the book page).
   Each slot tries <art>/<file>; if the file is missing it falls back
   to a labelled dashed placeholder (so missing art is easy to spot).
   ════════════════════════════════════════════════════════════════ */
(function () {
  var CFG = window.NBOOK, D = CFG.data, S = window.NASHEED_SERIES;
  var Q = new URLSearchParams(location.search), DRAFT = Q.get('draft') !== '0';
  var DIG = '٠١٢٣٤٥٦٧٨٩';
  function N(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function strip(s) { return String(s || '').replace(/<[^>]+>/g, ''); }
  var pages = [], answers = [];
  function pg(cls, html, o) { pages.push({ cls: cls, html: html, o: o || {} }); }
  var ART = CFG.art || '';
  function ph(id, label, cls, fb) {
    var err = fb ? 'if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb=\'\'}else this.remove()' : 'this.remove()';
    return '<div class="ph ' + (cls || '') + '"><img class="art" alt="" src="' + esc(ART + id) + '"' + (fb ? ' data-fb="' + esc(ART + fb) + '"' : '') + ' onload="this.parentNode.classList.add(\'hasimg\')" onerror="' + err + '">' +
      '<div><b>🖼️ ' + esc(label || 'صورة') + '</b>' + esc(id) + '</div></div>';
  }
  var PART = {}; D.parts.forEach(function (p, i) { p.no = i + 1; PART[p.key] = p; });
  function vars(p) { return '--pc:' + p.color + ';--pcl:' + p.color + '1F'; }

  /* site lessons: pull verses, word board, summary and evidence from the series */
  var pic = 0;   /* picture number: a lesson split in parts (L.img) keeps the numbering of the rest */
  D.lessons.forEach(function (L, i) {
    L.n = i + 1; if (L.picNo) pic = L.picNo - 1; if (!L.img) pic++; L.art = CFG.prefix + (L.img || 'c' + ('0' + pic).slice(-2)); L.fb = L.fb ? CFG.prefix + L.fb : '';
    if (!L.site || !S) return;
    var e = S.episodes[L.site - 1];
    L.v = e.verses.map(function (x) { return x.v; });
    if (L.vr) L.v = L.v.slice(L.vr[0] - 1, L.vr[1]);
    if (!L.verified && e.verses.some(function (x) { return x.proposed; })) L.status = 'check';
    if (L.subAt) L.v.splice(L.subAt - 1, 0, L.subTitle || '');   /* a small heading inside the poem */
    var w = []; e.sections.forEach(function (s) { (s.board || []).forEach(function (b) { var m = strip(b).split(/[:：]\s*/); if (w.length < 7) w.push(m.length > 1 ? [m[0], m.slice(1).join(': ')] : [m[0], '']); }); });
    L.words = L.words || w;
    L.meaning = L.meaning || (e.summary || []).map(strip);
    var isl = e.islam || {};
    if (!L.ev && isl.ayah) L.ev = { t: '﴿' + isl.ayah.text + '﴾', ref: isl.ayah.src, ayah: 1 };
    else if (!L.ev && isl.hadith) L.ev = { t: '«' + strip(isl.hadith.text) + '»', ref: isl.hadith.source };
  });

  var STAT = { ok: ['ok', '✅ النصّ جاهز'], check: ['check', '🔎 يُطابَق على مصدره'], todo: ['todo', '⏳ النصّ يُضاف لاحقًا'] };

  /* big, airy text for young children: one verse per row, never squeezed;
     a long nasheed continues on extra pages instead of shrinking */
  var FIRST = CFG.firstRows || 6, MORE = CFG.moreRows || 11;
  function rowHTML(L, r) {
    if (L.v && typeof r === 'string') return '<div class="vsub">' + esc(r) + '</div>';
    return L.v ? '<div class="cp"><span>' + esc(r[0]) + '</span><span>' + esc(r[1]) + '</span></div>' : '<div class="ln">' + esc(r) + '</div>';
  }
  function chunks(L) {
    if (L.pair && L.lines && !L.v) { L.v = []; for (var q = 0; q < L.lines.length; q += 2) L.v.push([L.lines[q], L.lines[q + 1] || '']); }
    var rows = L.v || L.lines || [];
    if (!rows.length) return [null];
    var out = [rows.slice(0, FIRST)], rest = rows.slice(FIRST);
    if (rest.length && rest.length <= 2 && rows.length <= FIRST + 2) { out = [rows]; rest = []; }   /* 1–2 extra lines: keep on one page */
    while (rest.length) { out.push(rest.slice(0, MORE)); rest = rest.slice(MORE); }
    return out;
  }
  function versesHTML(L, part) {
    if (!part) return '<div class="todo">⏳ ' + esc(L.todo || '') + '</div>';
    return part.map(function (r) { return rowHTML(L, r); }).join('');
  }

  /* ── front ── */
  pg('cover', ph(CFG.prefix + 'cover.jpg', 'صورة الغلاف') + '<div class="t"><div class="k">' + esc(CFG.kicker) + '</div><h1>' + esc(CFG.title) + '</h1><div class="s">' + esc(CFG.sub) + '</div><div class="br">🌙 ' + esc(CFG.brand) + '</div></div>', { nonum: 1 });
  pg('title-pg', '<div class="bism">بِسمِ اللهِ الرَّحمٰنِ الرَّحيم</div><h1>' + esc(CFG.title) + '</h1><span class="pill">' + esc(CFG.ages) + '</span>' +
    '<div style="width:72mm;margin:4mm 0">' + ph(CFG.prefix + 'cover.jpg', 'صورة الأبطال', '') .replace('class="ph ', 'style="height:96mm" class="ph ') + '</div>' +
    '<div style="font:900 15pt Tajawal;color:#0F3B33">هذا الكتابُ مِلْكُ</div><div class="line"><span>الاسم</span><i></i></div><div class="line"><span>الصفّ</span><i></i></div>', { nonum: 1 });
  pg('prose', '<h2>إلى الوالدين والمربّين</h2>' + CFG.parents +
    (DRAFT ? '<div class="legend"><b style="font:900 12pt Tajawal">علامات نسخة المراجعة (تُحذَف من الطبعة النهائيّة):</b><span class="draft ok" style="position:static">✅ النصّ جاهز</span><span class="draft check" style="position:static">🔎 النصّ موجود ويُطابَق على مصدره قبل الطباعة</span><span class="draft todo" style="position:static">⏳ النصّ يُضاف بعد الإذن أو التوثيق</span></div>' : ''), { nonum: 1 });
  pg('toc' + (D.lessons.length > 32 ? ' many' : ''), '<h2>المحتويات</h2><div id="tocRows"></div>', { nonum: 1 });

  /* ── parts and lessons ── */
  D.parts.forEach(function (p) {
    var ls = D.lessons.filter(function (L) { return L.part === p.key; });
    pg('opener', '<div class="ic">' + p.icon + '</div><span class="no">الجزء ' + N(p.no) + '</span><h2>' + esc(p.title) + '</h2><div class="tg">' + esc(p.tag) + '</div><ol>' +
      ls.map(function (L) { return '<li>' + esc(L.title) + '</li>'; }).join('') + '</ol>', { vars: vars(p), anchor: 'part-' + p.key });
    ls.forEach(function (L) { lesson(L, p); });
  });

  function head(L, sub) {
    return '<div class="lh"><div class="badge">' + N(L.n) + '</div><div><h2>' + esc(L.title) + '</h2><small>' + esc(sub) + '</small></div></div>';
  }
  function lesson(L, p) {
    var st = STAT[L.status || 'ok'], dr = DRAFT ? '<span class="draft ' + st[0] + '">' + st[1] + '</span>' : '';
    // 1 · the nasheed
    var parts = chunks(L), foot = '<div class="who">' + esc(L.who) + '</div>' + (L.src ? '<div class="src">' + esc(L.src) + '</div>' : '') +
      '<div class="ladder"><span><i></i>قرأتُه</span><span><i></i>حفظتُ نصفَه</span><span><i></i>حفظتُه كلَّه</span><span><i></i>أنشدتُه لأهلي</span></div>';
    parts.forEach(function (part, k) {
      var last = k === parts.length - 1;
      pg('nsh' + (k ? ' cont' : ''), (k ? '' : dr) + head(L, k ? 'النشيد · تكملة (' + N(k + 1) + ')' : 'النشيد · احفظْه' + (parts.length > 1 ? ' — يتبع في الصفحة التالية' : '')) +
        (k ? '' : ph(L.art + '.jpg', 'صورة الدرس', '', L.fb ? L.fb + '.jpg' : '')) +
        '<div class="verses">' + versesHTML(L, part) + '</div>' +
        (last ? foot : '<div class="who">… يتبع ←</div>'),
        { vars: vars(p), anchor: k ? null : 'l' + L.n, fit: 1 });
    });
    // 2 · the meaning
    var w = (L.words || []).filter(function (x) { return x[0]; });
    var mean = [].concat.apply([], (L.meaning || []).map(function (m) { return Array.isArray(m) ? m : [m]; }));
    pg('mng', head(L, 'ماذا يعني النشيد؟') +
      (L.sum ? '<div class="sum"><span>🌟 خلاصةُ الدرس</span><p>' + esc(L.sum) + '</p></div>' : '') +
      (w.length ? '<div class="sec"><b>📖 كلماتٌ جديدة</b><div class="words">' + w.map(function (x) { return '<div><b>' + esc(x[0]) + '</b>' + (x[1] ? ': ' + esc(x[1]) : '') + '</div>'; }).join('') + '</div></div>' : '') +
      '<div class="sec"><b>💡 معنى النشيد</b><ul class="mean">' + mean.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
      (L.ev ? '<div class="sec"><b>' + (L.ev.ayah ? '📗 من القرآن' : '📜 الدليل') + '</b><div class="ev"><div class="t">' + esc(L.ev.t) + '</div><div class="r">' + esc(L.ev.ref) + '</div></div></div>' : '') +
      (L.parents ? '<div class="sec par">👨‍👩‍👧 ' + esc(L.parents) + '</div>' : '') +
      '<div class="sec"><b>⭐ مهمّتي اليوم</b><div class="task"><i></i><span>' + esc(L.task) + '</span></div></div>' +
      '<div class="mine"><b>✍️ أحبُّ من هذا النشيدِ كلمة:</b><i></i></div>' +
      '<div class="rate"><b>كم نجمةً تعطي نفسَك؟</b><span>☆</span><span>☆</span><span>☆</span><span>☆</span><span>☆</span></div>', { vars: vars(p) });
    // 3 · the activity
    pg('act', activity(L), { vars: vars(p) });
  }

  function activity(L) {
    var a = L.act || { type: 'draw', h: 'ارسمْ ما تعلّمتَه' }, h = '<h3>🎨 ' + esc(a.h || '') + '</h3>';
    if (a.type === 'color') return '<h3>🖍️ ' + esc(a.h) + '</h3><div class="hint">لوّنِ الصورةَ بالألوانِ التي تحبُّها</div>' + ph(a.src + '.png', 'رسمة التلوين', 'big');
    if (a.type === 'draw') return h + '<div class="hint">ارسمْ هنا ولوّن</div><div class="frame"></div>';
    if (a.type === 'hand') return '<h3>✋ ' + esc(a.h) + '</h3><div class="hint">عُدَّ على أصابعك واكتبْ</div><div class="hand"><div class="h">🖐️</div><ol>' + a.items.map(function () { return '<li></li>'; }).join('') + '</ol></div>';
    if (a.type === 'match') {
      answers.push([L, a.l.map(function (x, i) { return x + ' ← ' + (a.ans || ['أمُّه', 'مرضعتُه', 'جدُّه', 'عمُّه'])[i]; }).join(' · ')]);
      return '<h3>🔗 ' + esc(a.h) + '</h3><div class="hint">' + esc(a.hint || 'ارسمْ خطًّا يصلُ كلَّ اسمٍ بمن هو') + '</div><div class="match"><div>' + a.l.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div><div>' + a.r.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div></div>';
    }
    if (a.type === 'order') {
      answers.push([L, a.items.map(function (x, i) { return x + ' = ' + N(a.ans[i]); }).join(' · ')]);
      return '<h3>🔢 ' + esc(a.h) + '</h3><div class="hint">اكتبِ الرقمَ في المربّع</div><div class="order">' + a.items.map(function (x) { return '<div><i></i>' + esc(x) + '</div>'; }).join('') + '</div>';
    }
    if (a.type === 'fill') {
      var longV = L.v && L.v.some(function (c) { return (c[0] + c[1]).length > 44; }), src = L.v ? L.v.slice(0, longV ? 3 : 4) : null, bank = [], rows;
      if (src) rows = src.map(function (c) { var w = c[1].trim().split(/\s+/), last = w.pop(); bank.push(last); return '<div class="cp"><span>' + esc(c[0]) + '</span><span>' + esc(w.join(' ')) + ' <span class="blank"></span></span></div>'; }).join('');
      else { rows = (L.lines || []).slice(0, 4).map(function (t) { var w = t.trim().split(/\s+/), last = w.pop(); bank.push(last); return '<div class="ln">' + esc(w.join(' ')) + ' <span class="blank"></span></div>'; }).join(''); }
      answers.push([L, bank.join(' · ')]);
      var sh = bank.slice().sort();
      return '<h3>✏️ أكمِلِ النشيد</h3><div class="hint">اختر الكلمةَ المناسبةَ من الصندوق واكتبْها في مكانها</div><div class="bank">' + sh.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div><div class="fill">' + rows + '</div><h3 style="margin-top:6mm">✍️ ' + (longV ? 'تتبّعِ الكلمة' : 'تتبّعِ الكلمتين') + '</h3>' + trace(bank.filter(function (x, i) { return bank.indexOf(x) === i; }).slice(0, longV ? 1 : 2), 2);
    }
    if (a.type === 'trace') return '<h3>✍️ ' + esc(a.h) + '</h3><div class="hint">مرّرْ قلمَك فوقَ النقاط، ثمّ اكتبْ الكلمةَ وحدك</div>' + trace(a.words, 3);
    if (a.type === 'tf') {
      answers.push([L, a.items.map(function (x) { return (x[1] ? '✔ ' : '✘ ') + x[0]; }).join(' · ')]);
      return '<h3>✅ ' + esc(a.h) + '</h3><div class="hint">لوّنْ ✔ إذا كانت الجملةُ صحيحة، و ✘ إذا كانت خطأ</div><div class="tf">' +
        a.items.map(function (x) { return '<div><span>' + esc(x[0]) + '</span><b>✔</b><b>✘</b></div>'; }).join('') + '</div>';
    }
    if (a.type === 'pick') {
      answers.push([L, a.items.filter(function (x) { return x[2]; }).map(function (x) { return x[1]; }).join(' · ')]);
      return '<h3>⭕ ' + esc(a.h) + '</h3><div class="hint">ضعْ دائرةً حولَ الصورِ الصحيحة</div><div class="pick">' +
        a.items.map(function (x) { return '<div><i>' + x[0] + '</i><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';
    }
    if (a.type === 'maze') return '<h3>🧩 ' + esc(a.h) + '</h3><div class="hint">ابدأْ من ' + a.from + ' وارسمْ الطريقَ حتّى ' + a.to + '</div>' + maze(a);
    return h + '<div class="frame"></div>';
  }

  /* dotted words to trace (SVG text, dashed outline) */
  function trace(words, reps) {
    return '<div class="trace">' + (words || []).map(function (w) {
      var cells = ''; for (var i = 0; i < reps; i++) cells += '<svg viewBox="0 -30 300 175"><text x="150" y="105" text-anchor="middle" class="' + (i ? 'dot' : 'model') + '">' + esc(w) + '</text></svg>';
      return '<div class="tr">' + cells + '<div class="own"></div></div>';
    }).join('') + '</div>';
  }
  /* a small, solvable maze (depth-first, seeded so every print is the same) */
  function maze(a) {
    var C = a.cols || 8, R = a.rows || 8, seed = a.seed || 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var wall = [], seen = [], i, j;
    for (i = 0; i < R; i++) { wall.push([]); seen.push([]); for (j = 0; j < C; j++) { wall[i].push({ n: 1, e: 1, s: 1, w: 1 }); seen[i].push(0); } }
    var st = [[0, 0]]; seen[0][0] = 1;
    while (st.length) {
      var cur = st[st.length - 1], r = cur[0], c = cur[1], nb = [];
      if (r > 0 && !seen[r - 1][c]) nb.push([r - 1, c, 'n', 's']);
      if (r < R - 1 && !seen[r + 1][c]) nb.push([r + 1, c, 's', 'n']);
      if (c > 0 && !seen[r][c - 1]) nb.push([r, c - 1, 'w', 'e']);
      if (c < C - 1 && !seen[r][c + 1]) nb.push([r, c + 1, 'e', 'w']);
      if (!nb.length) { st.pop(); continue; }
      var k = nb[Math.floor(rnd() * nb.length)];
      wall[r][c][k[2]] = 0; wall[k[0]][k[1]][k[3]] = 0; seen[k[0]][k[1]] = 1; st.push([k[0], k[1]]);
    }
    var S = 40, W = C * S, H = R * S, d = '';
    wall[0][C - 1].n = 0; wall[R - 1][0].s = 0;                     /* start top-right (RTL), exit bottom-left */
    for (i = 0; i < R; i++) for (j = 0; j < C; j++) {
      var x = j * S, y = i * S, w = wall[i][j];
      if (w.n) d += 'M' + x + ' ' + y + 'h' + S; if (w.w) d += 'M' + x + ' ' + y + 'v' + S;
      if (i === R - 1 && w.s) d += 'M' + x + ' ' + (y + S) + 'h' + S; if (j === C - 1 && w.e) d += 'M' + (x + S) + ' ' + y + 'v' + S;
    }
    return '<div class="maze"><svg viewBox="-30 -46 ' + (W + 60) + ' ' + (H + 92) + '"><path d="' + d + '" /><text x="' + (W - S / 2) + '" y="-12" text-anchor="middle">' + a.from + '</text>' +
      '<text x="' + (S / 2) + '" y="' + (H + 38) + '" text-anchor="middle">' + a.to + '</text></svg></div>';
  }

  /* ── back ── */
  var P1 = vars(D.parts[0]);
  function hk(h) { return '<div class="hk"><div class="t">«' + esc(h[0]) + '»</div><div class="w">' + esc(h[1]) + (h[2] ? ' — ' + esc(h[2]) : '') + '</div>' + (h[3] ? '<div class="st">' + esc(h[3]) + '</div>' : '') + '</div>'; }
  if (D.hikamGroups) {        /* book 2: a whole part of wisdom, one page per topic */
    var HP = D.hikamPart ? vars(D.hikamPart) : P1;
    pg('opener', '<div class="ic">' + esc((D.hikamPart || {}).icon || '🌟') + '</div><h2>' + esc((D.hikamPart || {}).title || 'الحِكَمُ والمواعظ') + '</h2><div class="tg">' + esc((D.hikamPart || {}).tag || '') + '</div>' +
      '<div class="opimg">' + ph(CFG.prefix + 'hikam.jpg', 'صورة الحِكَم') + '</div>', { vars: HP, anchor: 'part-hikam' });
    D.hikamGroups.forEach(function (g) { pg('prose hkp', '<h2>' + esc(g.title) + '</h2>' + g.items.map(hk).join('') + '<div class="mine"><b>✍️ حكمتي اليوم:</b><i></i></div>', { vars: HP }); });
  } else if (D.hikam) {
    pg('prose', '<h2>🌟 حِكَمٌ صغيرة</h2><p style="text-align:center">أقوالٌ قصيرةٌ من الصحابةِ والتابعين، احفظْ واحدةً كلَّ أسبوع.</p>' + D.hikam.map(hk).join(''), { vars: P1 });
  }
  if (D.listen) pg('prose', '<h2>🎧 أناشيد نسمعها</h2><p style="text-align:center">أناشيدُ جميلةٌ لم نكتبْ كلماتِها لأنّها ملكُ أصحابها؛ اسمعْها مع أهلك بنسخةٍ بلا موسيقى.</p><div class="lst">' +
    D.listen.map(function (x) { return '<div>🎵 ' + esc(x[0]) + ' <small>— ' + esc(x[1]) + '</small></div>'; }).join('') + '</div>', { vars: P1 });
  pg('prose' + (D.lessons.length > 32 ? ' many' : ''), '<h2>⭐ ' + esc(CFG.trackTitle || 'جدولُ الحافظ الصغير') + '</h2><p style="text-align:center">لوّنْ نجمةً لكلِّ درجةٍ من سُلَّمِ الحفظ.</p><div class="trk">' +
    D.lessons.map(function (L) { return '<div style="' + vars(PART[L.part]) + '"><b>' + N(L.n) + '</b>' + esc(L.title.split(':')[0].split('(')[0]) + '<br><i>☆☆☆☆</i></div>'; }).join('') + '</div>', { vars: P1 });
  pg('act', '<h3>🔎 أوجِدْ ' + N(CFG.spotN || 4) + ' فروق</h3><div class="hint">انظرْ جيّدًا إلى الصورتين، وضعْ دائرةً حول كلِّ فرق</div><div style="flex:1;display:grid;gap:5mm">' + ph(CFG.prefix + 'spotA.jpg', 'الصورة الأولى') + ph(CFG.prefix + 'spotB.jpg', 'الصورة الثانية') + '</div>', { vars: P1 });
  pg('prose ans', '<h2>الحلول</h2>' + answers.map(function (a) { return '<h3>' + N(a[0].n) + ') ' + esc(a[0].title) + '</h3><p>' + esc(a[1]) + '</p>'; }).join('') + '<h3>🔎 أوجِد الفروق</h3><p>' + esc(CFG.spotAnswer || '(الحلّ يُضاف مع صور الكتاب)') + '</p>', { vars: P1 });
  if (CFG.hafl) pg('prose hafl', '<h2>🎉 ' + esc(CFG.hafl) + '</h2>' + ph(CFG.prefix + 'hafl.jpg', 'صورة الحفل') +
    '<p style="text-align:center">أتممتَ الكتاب! اجمعْ أهلَك، وأنشدْ لهم ما حفظت، ثمّ لوّنْ نجمةً لكلِّ ما أنجزت:</p><div class="tf">' +
    ['أنشدتُ ثلاثةَ أناشيدَ أمامَ أهلي', 'شرحتُ معنى نشيدٍ واحدٍ بكلماتي', 'طبّقتُ مهمّةً من مهامِّ الكتاب', 'علّمتُ أخي الصغيرَ بيتًا ممّا حفظت'].map(function (x) { return '<div><span>' + esc(x) + '</span><b>☆</b><b>☆</b></div>'; }).join('') + '</div>', { vars: P1 });
  (CFG.certs || [['الحافظ الصغير', 'للبطل', 'الذي أتمّ'], ['الحافظة الصغيرة', 'للبطلة', 'التي أتمّت']]).forEach(function (c) {
    pg('cert', '<div class="in"><div class="bism">بِسمِ اللهِ الرَّحمٰنِ الرَّحيم</div><h2>شهادةُ ' + c[0] + '</h2><div style="font:800 13pt Tajawal">تُمنَحُ هذه الشهادةُ ' + c[1] + ':</div><div class="nm"></div><p>' + c[2] + ' حفظَ أناشيدِ «' + esc(CFG.title) + '». نسألُ اللهَ أن يجعلَ القرآنَ والذكرَ ربيعَ قلبِك، وأن يباركَ فيك.</p><div class="ft"><span>التاريخ</span><span>توقيعُ وليِّ الأمر</span></div></div>', { nonum: 1 });
  });

  /* ── render, contents, fit ── */
  var book = document.getElementById('book'), no = 0;
  book.innerHTML = pages.map(function (p) {
    if (!p.o.nonum) no++; p.no = p.o.nonum ? 0 : no;
    return '<section class="pg ' + p.cls + '"' + (p.o.vars ? ' style="' + p.o.vars + '"' : '') + (p.o.anchor ? ' id="' + p.o.anchor + '"' : '') + '>' + p.html + (p.no ? '<div class="num">' + N(p.no) + '</div>' : '') + '</section>';
  }).join('');
  function pnum(id) { var el = document.getElementById(id); if (!el) return ''; var i = Array.prototype.indexOf.call(book.children, el); return pages[i].no ? N(pages[i].no) : ''; }
  document.getElementById('tocRows').innerHTML = D.parts.map(function (p) {
    return '<div style="' + vars(p) + '"><div class="prt"><span class="d"></span>الجزء ' + N(p.no) + ': ' + esc(p.title) + '</div><div class="rows">' +
      D.lessons.filter(function (L) { return L.part === p.key; }).map(function (L) { return '<div class="r"><b>' + N(L.n) + '</b><span>' + esc(L.title) + '</span><em>' + pnum('l' + L.n) + '</em></div>'; }).join('') + '</div></div>';
  }).join('') + (D.hikamGroups ? '<div style="' + vars(D.hikamPart || D.parts[0]) + '"><div class="prt"><span class="d"></span>' + esc((D.hikamPart || {}).title || 'الحِكَمُ والمواعظ') + '</div><div class="rows">' +
    (D.lessons.length > 32 ? '<div class="r"><b>٧</b><span>' + D.hikamGroups.map(function (g) { return esc(g.title.replace(/^\S+\s/, '')); }).join(' · ') + '</span><em>' + pnum('part-hikam') + '</em></div>' : D.hikamGroups.map(function (g, i) { return '<div class="r"><b>' + N(i + 1) + '</b><span>' + esc(g.title) + '</span><em>' + (i ? '' : pnum('part-hikam')) + '</em></div>'; }).join('')) + '</div></div>' : '');
  function fit() {
    Array.prototype.forEach.call(document.querySelectorAll('.nsh .verses'), function (v) {
      var fs = CFG.fs || 22, pgEl = v.closest('.pg'), imgEl = pgEl.querySelector('.ph');
      var eq = function () {   /* both halves of every verse get the same width, justified edge to edge (like printed diwans) */
        var sp = v.querySelectorAll('.cp span'); if (!sp.length) return;
        v.classList.remove('eq'); var w = 0;
        var ws = Array.prototype.map.call(sp, function (e) { var rg = document.createRange(); rg.selectNodeContents(e); var x = rg.getBoundingClientRect().width; w = Math.max(w, x); return x; });
        Array.prototype.forEach.call(sp, function (e, k) { e.classList.toggle('w1', !/\s/.test(e.textContent.trim()) || ws[k] < w * .7); });   /* a much shorter half is centred, not stretched */
        v.style.setProperty('--w', Math.ceil(w + 2) + 'px'); v.classList.add('eq');
      };
      var over = function () {
        eq();
        if (v.scrollHeight > v.clientHeight + 1) return true;
        var lh = parseFloat(getComputedStyle(v.querySelector('.cp,.ln') || v).lineHeight) || 40;   /* a half-verse wrapping onto two lines */
        if (Array.prototype.some.call(v.querySelectorAll('.cp span,.ln'), function (e) { return e.offsetHeight > lh * 1.5; })) return true;
        var r = v.getBoundingClientRect();           /* two-column mode overflows sideways, not down */
        if (Array.prototype.some.call(v.querySelectorAll('.cp span'), function (e) { var b = e.getBoundingClientRect(); return b.left < r.left - 1 || b.right > r.right + 1; })) return true;
        return Array.prototype.some.call(v.children, function (c) { var b = c.getBoundingClientRect(); return b.bottom > r.bottom + 1 || b.left < r.left - 1 || b.right > r.right + 1; });
      };
      v.style.setProperty('--fs', fs + 'pt');
      var gap = 20;
      while (over() && (fs > (CFG.fsMin || 19) || gap > 14)) {
        if (gap > 14) { gap -= 3; v.style.setProperty('--gap', gap + 'mm'); }
        else { fs -= .5; v.style.setProperty('--fs', fs + 'pt'); }
        if (fs < (CFG.fs || 22) - 1 && imgEl && imgEl.offsetHeight > 250) imgEl.style.height = '66mm';
      }
      if (over()) v.dataset.over = 1;
      v.dataset.fs = fs;
    });
  }
  var tb = document.createElement('div'); tb.className = 'tb';
  tb.innerHTML = '<button onclick="print()">🖨️ طباعة / PDF</button><button onclick="location.search=\'' + (DRAFT ? '?draft=0' : '') + '\'">' + (DRAFT ? 'إخفاء علامات المراجعة' : 'إظهار علامات المراجعة') + '</button>';
  document.body.appendChild(tb);
  var dense = function () {   /* a meaning page with a lot to say gets slightly smaller type */
    Array.prototype.forEach.call(document.querySelectorAll('.pg.mng'), function (pg) { if (pg.scrollHeight > pg.clientHeight + 1) pg.classList.add('dense'); if (pg.scrollHeight > pg.clientHeight + 1) pg.classList.add('denser'); if (pg.scrollHeight > pg.clientHeight + 1) pg.classList.add('densest'); });
  };
  var done = function () { fit(); dense(); var l = document.getElementById('loading'); if (l) l.remove(); window.BOOK_READY = true; window.BOOK_PAGES = pages.length; window.BOOK_ART = document.querySelectorAll('.ph.hasimg').length + '/' + document.querySelectorAll('.ph').length; };
  /* wait for fonts AND every picture (loaded or failed) before BOOK_READY */
  var imgsDone = Promise.all(Array.prototype.map.call(document.querySelectorAll('img.art'), function (im) {
    return im.complete ? 0 : new Promise(function (r) { im.addEventListener('load', r); im.addEventListener('error', r); });
  }));
  var fontsDone = document.fonts && document.fonts.ready ? document.fonts.ready : new Promise(function (r) { setTimeout(r, 500); });
  Promise.all([fontsDone, imgsDone]).then(function () { setTimeout(done, 50); });
})();
