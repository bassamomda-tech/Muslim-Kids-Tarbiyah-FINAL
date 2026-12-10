/* ════════════════════════════════════════════════════════════════
   rasm-volume.js — joins several «رسمٌ وتلوين» books into one volume.
   A volume page loads, in order: rasm-ayat.js, rasm-draw.js, rasm-series.js,
   this file, then each book's data file followed by RASM_KEEP(), then its
   own small volume data file that calls RASM_VOLUME({...}), then activity-book.js.
   Each book keeps its own data file and its own art folder (art/rasm-NN/):
     • every picture keeps the file name it has in its own book (l01.png …),
       written as ../rasm-NN/l01.png relative to the volume's art folder;
     • page keys get a book prefix (b4_w1 …) so keys from different books never clash,
       and every reference to a page key inside that book is renamed the same way
       (other "ref" strings, such as hadith sources, are left as they are);
     • each book's «أوجِدِ الفروق» stays, as a list B.spots.
   ════════════════════════════════════════════════════════════════ */
(function () {
  var PARTS = window.RASM_PARTS = [];
  window.RASM_KEEP = function () { PARTS.push(window.RASM_BOOK); window.RASM_BOOK = null; };

  function N(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function dirOf(art) { var m = /rasm-\d+/.exec(art || ''); return '../' + (m ? m[0] : '') + '/'; }

  function renameRefs(o, keys, pre) {
    if (Array.isArray(o)) { o.forEach(function (x) { renameRefs(x, keys, pre); }); return; }
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      if (k === 'sec') return;
      var v = o[k];
      if (k === 'ref' && typeof v === 'string' && keys[v]) o[k] = pre + v;
      else if (v && typeof v === 'object') renameRefs(v, keys, pre);
    });
  }

  window.RASM_VOLUME = function (V) {
    var sections = [], parts = [], spots = [], backKeys = [], aims = [], used = PARTS.slice();
    used.forEach(function (B) {
      window.RASM_PREP(B);                         /* each book numbers its own pictures first */
      var pre = 'b' + B.no + '_', dir = dirOf(B.art), keys = {};
      Object.keys(B.byKey).forEach(function (k) { if (B.byKey[k].t !== 'act') keys[k] = 1; });
      B.sections.forEach(function (sec) {
        sec.key = pre + sec.key;
        if (sec.thumbs) sec.thumbs = sec.thumbs.map(function (r) { return typeof r === 'string' && keys[r] ? pre + r : r; });
        sec.pages.forEach(function (P) {
          renameRefs(P, keys, pre);
          if (P.img) P.img = dir + P.img;
          if (P.k && P.t !== 'act') P.k = pre + P.k;   /* on «act» pages k is the activity type */
        });
        delete sec.no;
        sections.push(sec);
      });
      sections.forEach(function (s) { s.pages.forEach(function (P) { delete P.sec; delete P.pno; }); });
      var np = 0; B.sections.forEach(function (x) { np += x.pages.length; });
      parts.push([B.sections[0].icon || '🖍️', B.title, N(B.sections.length) + ' أقسام · ' + N(np) + ' صفحة', B.sections[0].color]);
      if (B.spot) spots.push({ n: B.spot.n, title: B.spot.title, dir: dir });
      (B.backKeys || []).slice(0, V.backPer || 1).forEach(function (k) { backKeys.push(pre + k); });
      ((B.fmx && B.fmx.aims) || []).slice(0, 2).forEach(function (a) { aims.push(a); });
    });
    var first = used[0], coverBook = used.filter(function (B) { return B.no === V.coverFrom; })[0] || first;
    var B = {
      no: V.vol, vol: V.vol, volOf: V.of, level: V.level, slug: V.slug,
      art: coverBook.art, seriesArt: first.seriesArt, logo: first.logo,
      title: V.title, sub: V.sub, kicker: V.kicker, ages: V.ages,
      heroes: V.heroes, corner: V.corner || '', certAyah: V.certAyah || coverBook.certAyah,
      levelNote: V.levelNote, galleryAsk: V.galleryAsk,
      fmx: { aims: V.aims || aims.slice(0, 6), bookP: V.bookP || [] },
      partsInfo: parts, sections: sections, spot: spots[0], spots: spots,
      noAnswersNote: V.noAnswersNote, endColor: V.endColor,
      backKeys: V.backKeys || backKeys.slice(0, 4),
      blurb: V.blurb, bullets: V.bullets || [],
      books: used.map(function (b) { return b.no; })
    };
    window.RASM_BOOK = B;
    return B;
  };
})();
