/* معسكر القادة — «الختمة الجماعية للأسرة» وتذكيرات السنن على التلفاز.
   كل فرد يأخذ جزءًا (أو أكثر) ويضغط «تمّ»، والشاشة تعرض تقدّم الختمة. state.khatma = { n: رقم الختمة, start, j: { 1..30: { by, done } } }
   التذكيرات: الكهف يوم الجمعة، صيام الاثنين والخميس، الأيام البيض. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, TV = C.TV;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast, tx = TV.tx;

  function members() {
    return [{ id: 'dad', av: '👨', name: tx('بابا', 'Dad') }, { id: 'mom', av: '👩', name: tx('ماما', 'Mum') }]
      .concat(C.kids().map(function (k) { return { id: k.id, av: k.avatar, name: k.name }; }))
      .concat([{ id: 'all', av: '👨‍👩‍👦', name: tx('الأسرة معًا', 'All together') }]);
  }
  function mem(id) { return members().filter(function (m) { return m.id === id; })[0]; }
  function K() { return S.state.khatma || {}; }
  function parts() { var j = K().j || {}, out = []; for (var i = 1; i <= 30; i++) out.push(Object.assign({ i: i }, j[i] || {})); return out; }
  function doneCount() { return parts().filter(function (p) { return p.done; }).length; }

  /* ── شريحة التلفاز ── */
  TV.SL.khatma = function () {
    var ps = parts(), d = doneCount(), k = K();
    var by = {}; ps.forEach(function (p) { if (p.done && p.by) by[p.by] = (by[p.by] || 0) + 1; });
    return '<div class="show"><div class="pill big">📖 ' + tx('ختمة الأسرة', 'Family khatma') + (k.n ? ' · ' + tx('رقم', 'no.') + ' ' + N(k.n) : '') + '</div>' +
      '<div class="tvclock" style="font-size:clamp(2.6rem,6vw,5rem)">' + N(d) + ' / ' + N(30) + ' ' + tx('جزءًا', 'juz') + '</div>' +
      '<div class="kgrid">' + ps.map(function (p) { var m = p.by && mem(p.by); return '<div class="kj' + (p.done ? ' done' : p.by ? ' taken' : '') + '"><b>' + N(p.i) + '</b><span>' + (p.done ? '✅' : m ? esc(m.av) : '') + '</span></div>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;gap:.4rem;flex-wrap:wrap">' + Object.keys(by).map(function (id) { var m = mem(id); return m ? '<span class="pill">' + esc(m.av) + ' ' + esc(m.name) + ': ' + N(by[id]) + '</span>' : ''; }).join('') + '</div>' +
      (d === 30 ? '<h2 class="mid" style="justify-content:center">🎉 ' + tx('ختمتم القرآن! دعاء الختم معًا', 'You finished the Quran! Make the khatm dua together') + '</h2>' : '<p class="soft">' + tx('«اقرءوا القرآن فإنه يأتي يوم القيامة شفيعًا لأصحابه» — مسلم', '«Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions» — Muslim') + '</p>') + '</div>';
  };
  TV.SLIDES.push(['khatma', '📖', ['ختمة الأسرة', 'Family khatma']]);
  TV.ROTATE.push('khatma');
  var baseRot = TV.rotList;
  TV.rotList = function () { var r = baseRot ? baseRot() : TV.ROTATE; if (r.indexOf('fam') >= 0 && K().j && doneCount() < 30 && r.indexOf('khatma') < 0) r = r.concat(['khatma']); return r; };

  /* ── الريموت ── */
  var who = 'dad';
  TV.CTX.khatma = function () {
    var ms = members(), ps = parts(), d = doneCount();
    return '<h2>📖 ' + tx('ختمة الأسرة', 'Family khatma') + ' — ' + N(d) + '/' + N(30) + '</h2><div class="card"><p class="muted">' + tx('١) اختر من سيقرأ  ٢) اضغط الجزء ليأخذه  ٣) اضغطه مرة أخرى عند الانتهاء «تمّ ✅»  — ضغطة ثالثة تعيده فارغًا.', '1) Choose who reads  2) Tap a juz to take it  3) Tap again when finished «done ✅» — a third tap frees it.') + '</p>' +
      '<div class="row" style="flex-wrap:wrap;gap:.35rem;margin:.5rem 0">' + ms.map(function (m) { return '<button class="btn sm ' + (m.id === who ? 'gold' : 'ghost') + '" data-act="khWho" data-id="' + m.id + '">' + esc(m.av) + ' ' + esc(m.name) + '</button>'; }).join('') + '</div>' +
      '<div class="kgrid sm">' + ps.map(function (p) { var m = p.by && mem(p.by); return '<button class="kj' + (p.done ? ' done' : p.by ? ' taken' : '') + '" data-act="khTap" data-i="' + p.i + '"><b>' + N(p.i) + '</b><span>' + (p.done ? '✅' : m ? esc(m.av) : '') + '</span></button>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;margin-top:.6rem"><button class="btn ghost" data-act="khNew">🔄 ' + tx('ابدأ ختمة جديدة', 'Start a new khatma') + '</button></div>' +
      '<p class="muted" style="margin-top:.5rem">💡 ' + tx('للصغار: جزء عمّ مقسّمًا على الأسبوع، أو «الأسرة معًا» بعد المغرب. وللقراءة والتفسير والحفظ على الآيباد/الآيفون: تطبيق «ختمة تفسيرية» (مجاني).', 'For the little ones: Juz Amma spread over the week, or «All together» after Maghrib. For reading, tafsir and memorising on iPad/iPhone: the free «Khatma Tafseeriya» app.') + ' <a href="https://apps.apple.com/gb/app/id6584512482" target="_blank" rel="noopener">App Store</a></p></div>';
  };
  A.khWho = function (el) { who = el.dataset.id; C.render(); };
  A.khTap = function (el) {
    var i = el.dataset.i, p = (K().j || {})[i] || {};
    if (!K().start) { S.set(['khatma', 'start'], Date.now()); S.set(['khatma', 'n'], 1); }
    if (!p.by) S.set(['khatma', 'j', i], { by: who });
    else if (!p.done) { S.set(['khatma', 'j', i, 'done'], Date.now()); toast('✅ ' + tx('تقبّل الله', 'May Allah accept')); }
    else S.del(['khatma', 'j', i]);
  };
  A.khNew = function () { if (!confirm(tx('نبدأ ختمة جديدة؟', 'Start a new khatma?'))) return; var n = (K().n || 0) + 1; S.del(['khatma', 'j']); S.set(['khatma', 'n'], n); S.set(['khatma', 'start'], Date.now()); toast('📖 ✓'); };

  /* ── تذكيرات السنن (تظهر أعلى شاشة جدول الأبطال والرئيسية) ── */
  C.sunnahNote = function (d) {
    d = d || new Date(); var wd = d.getDay(), hj = C.hijri ? C.hijri(d) : {}, out = [];
    if (wd === 5) out.push(tx('📖 يوم الجمعة: سورة الكهف والصلاة على النبي ﷺ', '📖 Friday: Surat al-Kahf and salawat on the Prophet ﷺ'));
    if (wd === 4 && d.getHours() >= 15) out.push(tx('🕌 غدًا الجمعة: الغُسل والطيب والتبكير', '🕌 Tomorrow is Friday: ghusl, perfume and go early'));
    if ((wd === 0 || wd === 3) && d.getHours() >= 15) out.push(tx('🌙 غدًا صيام ' + (wd === 0 ? 'الاثنين' : 'الخميس') + ' — سُنّة لمن استطاع', '🌙 Tomorrow: Sunnah fast of ' + (wd === 0 ? 'Monday' : 'Thursday') + ' for those who can'));
    if (hj.day === 12 && d.getHours() >= 15) out.push(tx('🌕 الأيام البيض تبدأ غدًا (١٣، ١٤، ١٥)', '🌕 The White Days start tomorrow (13th–15th)'));
    if (hj.day >= 13 && hj.day <= 15) out.push(tx('🌕 من الأيام البيض — صيامها سُنّة', '🌕 One of the White Days — fasting them is Sunnah'));
    return out;
  };
  var baseKids = TV.SL.kids;
  if (baseKids) TV.SL.kids = function () { var html = baseKids(), n = C.sunnahNote(); return n.length ? html.replace('<div class="rtrow">', '<div class="row" style="justify-content:center;gap:.4rem;flex-wrap:wrap">' + n.map(function (x) { return '<span class="pill big">' + esc(x) + '</span>'; }).join('') + '</div><div class="rtrow">') : html; };
})();
