/* ════════════════════════════════════════════════════════════════
   asasiyat-book.js — renders «ما لا يسعُ الطفلَ المسلمَ جهلُه» from
   window.ASAS (asasiyat-data.js) into A4 pages, then fits every lesson.
   Qur'an is read only from the site's verified text (window.QG.content).
   Config: window.ASAS_CFG { art, logo, heroes, cover }.
   ════════════════════════════════════════════════════════════════ */
(function () {
  var D = window.ASAS, CFG = window.ASAS_CFG || {}, Q = (window.QG && window.QG.content) || {};
  var ART = CFG.art || 'art/asasiyat/';
  var book = document.getElementById('book');
  var PART = {}; D.parts.forEach(function (p, i) { p.no = i + 1; PART[p.key] = p; });
  var DIG = '٠١٢٣٤٥٦٧٨٩';
  function N(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function safe(s) { return esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>'); }
  var pages = [], answers = [], toc = [];
  function pg(cls, html, o) { o = o || {}; pages.push({ cls: cls, html: html, part: o.part, nonum: o.nonum, run: o.run, anchor: o.anchor }); }
  function img(file, h) {
    if (!file) return '';
    return '<div class="pic"><img src="' + ART + file + '" alt="" onerror="this.parentNode.classList.add(\'ph\');this.parentNode.innerHTML=\'صورةٌ قادمة<br><code>' + file + '</code>\'"></div>';
  }
  function qtext(q) {
    var s = Q[q.s]; if (!s) return '';
    var a = q.a || s.ayat.map(function (_, i) { return i + 1; });
    return '<div class="q">' + a.map(function (n) { return esc(s.ayat[n - 1]) + ' ﴿' + N(n) + '﴾'; }).join(' ') + '</div><div class="src">سورة ' + esc(s.name) + ' · ' + N(a.length > 1 ? a[0] + '–' + a[a.length - 1] : a[0]) + '</div>';
  }
  function evHTML(ev) {
    if (!ev || !ev.length) return '';
    return '<div class="ev"><span class="h">📜 الدليل</span>' + ev.map(function (e) {
      if (e.q) return '<div class="it">' + qtext(e.q) + '</div>';
      if (e.m) return '<div class="it"><div class="m">' + esc(e.t) + '</div><div class="src">' + esc(e.src) + '</div></div>';
      return '<div class="it"><div class="hd">' + esc(e.t) + '</div><div class="src">' + esc(e.src) + '</div></div>';
    }).join('') + '</div>';
  }
  function paras(a) { return (a || []).map(function (t) { return '<p>' + safe(t) + '</p>'; }).join(''); }
  function partVars(p) { return '--pc:' + p.color; }

  /* ── front matter (text can be overridden by window.ASAS.meta) ── */
  var M = D.meta || {};
  var TITLE = M.title || 'ما لا يسعُ الطفلَ المسلمَ جهلُه';
  pg('cover', '<div class="art"><img src="' + ART + 'cover.jpg" alt=""></div><div class="ttl"><div class="kick">' + (M.kicker || 'كتابٌ مصوَّرٌ للأطفال · ٦–١٠ سنوات') + '</div><h1>' + TITLE + '</h1><div class="sub">' + (M.coverSub || 'عقيدتي · طهارتي · صلاتي حركةً حركة · صيامي · زكاتي · الحجّ · أذكاري · سوري') + '</div><div class="brand">🌙 تربية أطفال المسلمين</div></div>', { nonum: 1 });
  pg('title-pg white nobar', '<div class="bism">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><h1>' + TITLE + '</h1><div class="sub">' + (M.titleSub || 'أساسيّاتُ الدينِ لكلِّ طفلٍ مسلم: ما يعتقدُه، وكيف يتطهّرُ ويصلّي، وأركانُ الإسلام، وأذكارُ يومِه، وسورٌ يحفظُها — مع يوسفَ ومريمَ وأنسٍ ومحمد') + '</div><div class="heroes"><img src="' + ART + 'heroes.jpg" alt=""></div><div class="sub">تربية أطفال المسلمين · tarbiyahkids.uk</div>', { nonum: 1 });
  pg('fm white nobar', M.parentsHTML || ('<h2>إلى الوالدين الكريمين</h2>' +
    '<p>هذا الكتابُ يجمعُ لطفلِك <b>أساسيّاتِ دينِه</b> التي لا يسعُ مسلمًا جهلُها: معرفةَ ربِّه ودينِه ونبيِّه ﷺ، وأركانَ الإسلامِ والإيمان، والطهارةَ والوضوء، و<b>الصلاةَ حركةً حركةً</b> بما يُقالُ في كلِّ حركة، ومبادئَ الصيامِ والزكاةِ والصدقةِ والحجّ، وأذكارَ اليوم، وسورًا قصيرةً يحفظُها.</p>' +
    '<p><b>منهجُ الكتاب:</b> نكتبُ ما أجمعَ عليه العلماء، وإذا اختلفوا اخترنا <b>مذهبَ الإمامِ الشافعيّ</b> رحمه الله، ونبّهنا على ذلك. والقرآنُ الكريمُ منقولٌ بالرسمِ العثمانيّ من نصِّ الموقعِ المراجَع، وما لم يكن فيه ذكرنا معناه مع موضعِه. ولا نذكرُ من الأحاديثِ إلا الصحيحَ والحسن، مع مصدرِه ورقمِه.</p>' +
    '<p><b>كيف تستخدمونه؟</b></p><ul><li>صفحةٌ واحدةٌ في اليوم تكفي: اقرآها معًا، وانظرا إلى الصورة، واحفظا سطرَ «أحفظ».</li><li>في فصلِ الصلاة: صلِّ أمامَ طفلِك وهو ينظرُ إلى الصورة، ثمّ ليصلِّ هو وأنت تتابعُه.</li><li>في آخرِ كلِّ فصلٍ نشاطٌ أو صفحةُ تلوين، والحلولُ في آخرِ الكتاب.</li></ul>' +
    '<p class="note">عن الصور: لا نرسمُ نبيًّا ولا صحابيًّا ولا مَلَكًا، ولا نرسمُ الكعبة. والمصلّون في الصورِ متّجهون إلى اليسار، وصلاةُ البنتِ بلباسٍ ساتر.</p>'), { nonum: 1 });

  /* ── body ── */
  var cur = null, num = 0;
  D.lessons.forEach(function (L) {
    var p = PART[L.part];
    if (p !== cur) {
      cur = p; num = 0;
      toc.push({ part: p });
      pg('opener nobar', '<div class="art"><img src="' + ART + p.img + '" alt="" onerror="this.style.display=\'none\'"></div><div class="body"><span class="pill">الفصلُ ' + N(p.no) + ' · ' + p.icon + '</span><h2>' + esc(p.title) + '</h2><div class="tag">' + esc(p.tag) + '</div><div class="intro">' + safe(p.intro) + '</div></div>', { part: p, anchor: 'part-' + p.key });
    }
    var run = '<div class="run"><span>' + (M.run || TITLE) + '</span><b>' + esc(p.title) + '</b></div>';
    if (L.act) { act(L, p, run); toc.push({ t: L.t, act: 1, idx: pages.length - 1 }); return; }
    num++;
    toc.push({ t: L.t, idx: pages.length });
    var h = '<div class="lh"><div class="ic">' + (/^[٠-٩]+ ·/.test(L.t) ? p.icon : N(num)) + '</div><h3>' + esc(L.t) + '</h3>' + (L.tag ? '<span class="tg">' + esc(L.tag) + '</span>' : '') + '</div><div class="lc">';
    if (L.sura) h += sura(L);
    else {
      h += img(L.img, L.big ? 88 : 72) + paras(L.p);
      if (L.table) h += '<table class="t"><tr>' + L.table.h.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + L.table.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      if (L.steps) h += '<ol class="steps">' + L.steps.map(function (x) { return '<li>' + safe(x) + '</li>'; }).join('') + '</ol>';
      if (L.say) h += '<div class="say"><span class="h">🗣️ أقول</span>' + L.say.map(function (x) { return '<div>' + esc(x) + '</div>'; }).join('') + '</div>';
      h += paras(L.p2) + evHTML(L.ev);
      if (L.note) h += '<div class="note">💡 ' + esc(L.note) + '</div>';
      if (L.hifz) h += '<div class="hifz"><span>⭐ أحفظ</span>' + esc(L.hifz) + '</div>';
    }
    pg('lesson', run + h + '</div>', { part: p });
  });

  function sura(L) {
    var s = Q[L.sura]; if (!s) return '<p>—</p>';
    var bsm = L.sura !== 'fatiha';
    var ay = s.ayat.map(function (a, i) { return esc(a) + ' <i>﴿' + N(i + 1) + '﴾</i>'; }).join(' ');
    var gl = Object.keys(s.glosses || {}).slice(0, 8).map(function (k) { return '<span><b>' + esc(k) + '</b>: ' + esc(s.glosses[k]) + '</span>'; }).join('');
    return '<div class="sura">' + (bsm ? '<div class="bsm">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' : '') + '<div class="ay">' + ay + '</div></div>' + paras(L.p) +
      (gl ? '<div class="gl">' + gl + '</div>' : '') + evHTML(L.ev) + '<div class="hifz"><span>⭐ أحفظ</span>أقرؤها في صلاتي، وأحفظُها مع أهلي آيةً آية.</div>';
  }

  function act(L, p, run) {
    var o = '<h2>' + esc(L.t) + '</h2><div class="hint">' + esc(L.hint || '') + '</div>', a = '';
    if (L.act === 'order') {
      o += '<div class="ord">' + L.items.map(function (x) { return '<div><i></i>' + esc(x) + '</div>'; }).join('') + '</div>';
      a = L.items.map(function (x, i) { return esc(x) + ' = ' + N(L.ans[i]); }).join(' · ');
    } else if (L.act === 'tf') {
      o += '<div class="tf">' + L.items.map(function (x, i) { return '<div><span class="n">' + N(i + 1) + '</span><span class="q">' + esc(x[0]) + '</span><span class="ch"><span>صحّ</span><span>خطأ</span></span></div>'; }).join('') + '</div>';
      a = L.items.map(function (x, i) { return N(i + 1) + ') ' + (x[1] ? 'صحّ' : 'خطأ'); }).join(' · ');
    } else if (L.act === 'match') {
      var LET = 'أبجدهوزح';
      o += '<div class="mt"><div class="c l">' + L.l.map(function (x, i) { return '<div><b>' + N(i + 1) + '</b> ' + esc(x) + '</div>'; }).join('') + '</div><div class="c r">' + L.r.map(function (x, i) { return '<div><b>' + LET[i] + '</b> ' + esc(x) + '</div>'; }).join('') + '</div></div>';
      a = L.l.map(function (x, i) { return N(i + 1) + ' ← ' + LET[L.ans[i]]; }).join(' · ');
    } else if (L.act === 'color') {
      o += '<div class="colimg"><img src="' + ART + L.img + '" alt="" onerror="this.parentNode.innerHTML=\'صفحةُ تلوينٍ قادمة — ' + L.img + '\'"></div>';
    } else if (L.act === 'track') {
      var rows = L.rowsLbl || ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
      o += '<div class="trk"><table><tr><th></th>' + L.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' + rows.map(function (d) { return '<tr><td class="d">' + esc(d) + '</td>' + L.cols.map(function () { return '<td><span class="circle"></span></td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
    }
    if (a) answers.push({ t: L.t, p: p, a: a });
    pg('act white', run + o, { part: p });
  }

  /* ── back matter ── */
  var A = '<h2>✅ الحلول</h2>' + answers.map(function (x) { return '<div class="box" style="--c:' + x.p.color + '"><h3>' + esc(x.p.title) + ' — ' + esc(x.t) + '</h3><p>' + x.a + '</p></div>'; }).join('');
  pg('ans white nobar', A);
  pg('cert white nobar', '<div class="frame"><div class="bism">۞</div><h2>' + (M.certTitle || 'شهادةُ «عرفتُ ديني»') + '</h2><div class="lbl">تُمنَحُ هذه الشهادةُ للبطل / للبطلة:</div><div class="name"></div><p>' + (M.certText || 'الذي أتمَّ قراءةَ هذا الكتاب، فعرفَ ربَّه ودينَه ونبيَّه ﷺ، وتعلّمَ الوضوءَ والصلاةَ وأذكارَ يومِه. نسألُ اللهَ أن يجعلَه من المحافظين على الصلاة، وأن يُقرَّ به عينَ والديه.') + '</p><div class="seal"><span>التاريخ</span><span>توقيعُ وليِّ الأمر</span></div></div>', { nonum: 1 });
  pg('back nobar', '<h2>' + TITLE + '</h2><div class="imgs">' + (M.backImgs || ['c13.jpg', 'b04.jpg', 'g02.jpg', 'f01.jpg']).map(function (f) { return '<img src="' + ART + f + '" alt="">'; }).join('') + '</div><p>' + (M.backText || 'كتابٌ مصوَّرٌ يجمعُ للطفلِ أساسيّاتِ دينِه: العقيدة، والطهارة، والصلاة حركةً حركة، والصيام، والزكاة والصدقة، والحجّ والعمرة، والأذكار، وسورًا قصيرة — بما أجمعَ عليه العلماء، وعلى مذهبِ الإمامِ الشافعيّ فيما اختلفوا فيه، وبالأدلّةِ الصحيحةِ ومصادرِها.') + '</p><p>🌙 تربية أطفال المسلمين · tarbiyahkids.uk</p>', { nonum: 1 });

  /* ── table of contents (inserted after the parents' letter) ── */
  var FRONT = 3;
  function tocRows() {
    return toc.map(function (t) {
      if (t.part) return '<div class="row part" style="--c:' + t.part.color + '">' + t.part.icon + ' الفصلُ ' + N(t.part.no) + ': ' + esc(t.part.title) + '</div>';
      return '<div class="row"><span>' + esc(t.t) + '</span><span class="dots"></span><span>' + N(t.idx + 1 + TOCN) + '</span></div>';
    }).join('');
  }
  var TOCN = M.tocPages || 2, tocPgs = [];
  for (var ti = 1; ti <= TOCN; ti++) tocPgs.push({ cls: 'toc white nobar', html: (ti === 1 ? '<h2 style="font:900 21pt Tajawal;color:#1B5E3F;text-align:center;margin-bottom:4mm">الفهرس</h2>' : '') + '<div class="cols" id="toc' + ti + '"></div>', nonum: 1 });
  pages.splice.apply(pages, [FRONT, 0].concat(tocPgs));
  toc.forEach(function (t) { if (t.idx != null && t.idx >= FRONT) { /* indexes were taken before the TOC pages were inserted */ } });

  /* ── render ── */
  book.innerHTML = pages.map(function (P, i) {
    var st = P.part ? ' style="' + partVars(P.part) + '"' : '';
    return '<section class="pg ' + P.cls + '"' + st + (P.anchor ? ' id="' + P.anchor + '"' : '') + '>' + P.html + (P.nonum ? '' : '<div class="num"><i>' + N(i + 1) + '</i></div>') + '</section>';
  }).join('');
  var rowsHTML = tocRows(), tmp = document.createElement('div'); tmp.innerHTML = rowsHTML;
  var all = [].slice.call(tmp.children), t1 = document.getElementById('toc1');
  all.forEach(function (r) { t1.appendChild(r); });
  for (var tk = 1; tk < TOCN; tk++) {
    var ta = document.getElementById('toc' + tk), tb = document.getElementById('toc' + (tk + 1)), pga = ta.closest('.pg');
    while (pga.scrollHeight > pga.clientHeight + 1 && ta.lastChild) tb.insertBefore(ta.lastChild, tb.firstChild);
  }
  var ld = document.getElementById('loading'); if (ld) ld.remove();

  /* ── fit: shrink type, then the picture, until each lesson fits ── */
  function fit() {
    [].forEach.call(document.querySelectorAll('.pg.lesson'), function (s) {
      var lc = s.querySelector('.lc'), pic = lc.querySelector('.pic'), f = 1;
      function over() { return lc.scrollHeight > lc.clientHeight + 1; }
      /* the picture is never cropped: it keeps its own shape, starts at full width,
         and shrinks (width and height together) only as far as the text needs */
      var W = lc.clientWidth, im = pic && pic.querySelector('img'), r = 0.75, h;
      if (im && im.naturalWidth) r = im.naturalHeight / im.naturalWidth;
      function set(x) { h = x; pic.style.height = h + 'px'; pic.style.width = (h / r) + 'px'; }
      if (pic) { set(W * r); while (over() && h > W * r * 0.62) set(h - 6); }
      while (over() && f > 0.8) { f -= 0.03; s.style.setProperty('--fs', f.toFixed(2)); }
      if (pic) while (over() && h > 150) set(h - 6);
      while (over() && f > 0.74) { f -= 0.03; s.style.setProperty('--fs', f.toFixed(2)); }
    });
    /* answers longer than one page continue on the next page */
    var pa = document.querySelector('.pg.ans');
    while (pa && pa.scrollHeight > pa.clientHeight + 1) {
      var np = document.createElement('section'); np.className = pa.className;
      np.innerHTML = '<h2>✅ الحلول (تابع)</h2>'; pa.parentNode.insertBefore(np, pa.nextSibling);
      while (pa.scrollHeight > pa.clientHeight + 1 && pa.children.length > 2) np.insertBefore(pa.lastElementChild, np.children[1] || null);
      pa = np;
    }
    window.BOOK_READY = true;
  }
  var imgs = [].slice.call(document.images);
  Promise.all(imgs.map(function (i) { return i.complete ? 0 : new Promise(function (r) { i.onload = i.onerror = r; }); }))
    .then(function () { return document.fonts ? document.fonts.ready : 0; }).then(fit);
})();
