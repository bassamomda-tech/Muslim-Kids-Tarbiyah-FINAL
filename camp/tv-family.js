/* معسكر القادة — «تقييم الأسرة»: الوالدان والأبناء يتنافسون في الأخلاق والآداب.
   كل يوم يُقيَّم كل فرد في ٨ أخلاق (لم يلتزم / أحيانًا / التزم)، وتعرض الشاشة ترتيب الأسبوع والفائز ونجم كل خُلق.
   البيانات في state.fam.d[يوم][فرد][خُلق] = ٠ أو ١ أو ٢ — تتزامن على كل الأجهزة. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, TV = C.TV;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast, tx = TV.tx, rm = TV.rm, setR = TV.setR;

  var CATS = [
    { k: 'salah', ic: '🕌', n: ['الصلاة في وقتها', 'Praying on time'] },
    { k: 'birr', ic: '❤️', n: ['بر الوالدين والاحترام', 'Respect and kindness to parents'], np: ['الرحمة بالأبناء والاحتواء', 'Mercy and patience with the children'] },
    { k: 'sidq', ic: '🤝', n: ['الصدق والأمانة', 'Honesty and trust'] },
    { k: 'kalam', ic: '🗣️', n: ['الكلمة الطيبة بلا صراخ', 'Kind words, no shouting'] },
    { k: 'hilm', ic: '😌', n: ['الحلم وعدم الغضب', 'Calm, no anger'] },
    { k: 'taawun', ic: '🧹', n: ['التعاون والترتيب', 'Helping and tidying'] },
    { k: 'taam', ic: '🍽️', n: ['آداب الطعام والاستئذان', 'Table manners and asking permission'] },
    { k: 'quran', ic: '📖', n: ['القرآن والأذكار', 'Quran and adhkar'] }
  ];
  var MAX = CATS.length * 2;
  function members() {
    return [{ id: 'dad', av: '👨', name: tx('بابا', 'Dad'), par: 1 }, { id: 'mom', av: '👩', name: tx('ماما', 'Mum'), par: 1 }]
      .concat(C.kids().map(function (k) { return { id: k.id, av: k.avatar, name: k.name }; }));
  }
  function day(dk) { return ((S.state.fam || {}).d || {})[dk] || {}; }
  function score(dk, id) { var r = day(dk)[id] || {}; return CATS.reduce(function (a, c) { return a + (+r[c.k] || 0); }, 0); }
  function weekKeys(now) {   // الأسبوع من السبت إلى الجمعة
    var d = new Date(now || Date.now()), back = (d.getDay() + 1) % 7, out = [];
    for (var i = back; i >= 0; i--) { var x = new Date(d); x.setDate(d.getDate() - i); out.push(C.dkey(x)); }
    return out;
  }
  function weekly() {
    var ks = weekKeys();
    return members().map(function (m) {
      var tot = 0, per = {}; ks.forEach(function (dk) { var r = day(dk)[m.id] || {}; CATS.forEach(function (c) { per[c.k] = (per[c.k] || 0) + (+r[c.k] || 0); }); tot += score(dk, m.id); });
      return Object.assign({ tot: tot, today: score(C.dkey(), m.id), per: per, pct: Math.round(tot / (MAX * ks.length) * 100) }, m);
    });
  }
  function catName(c, m) { return L(m && m.par && c.np ? c.np : c.n); }

  /* ══════════ شريحة التلفاز ══════════ */
  TV.SL.fam = function () {
    var w = weekly(), any = w.some(function (m) { return m.tot > 0; });
    if (!any) return '<div class="show"><div style="font-size:6rem">🏆</div><h1 class="huge">' + tx('تقييم الأسرة', 'Family scoreboard') + '</h1><p class="soft">' + tx('قيّموا بعضكم كل مساء من الريموت: الأخلاق والآداب للوالدين والأبناء.', 'Rate each other every evening from the remote: manners for parents and children.') + '</p><div class="row" style="justify-content:center;gap:.6rem">' + CATS.map(function (c) { return '<span class="pill big">' + c.ic + ' ' + L(c.n) + '</span>'; }).join('') + '</div></div>';
    var sorted = w.slice().sort(function (a, b) { return b.tot - a.tot || b.today - a.today; }), top = sorted[0].tot, fri = new Date().getDay() === 5;
    var stars = CATS.map(function (c) { var best = w.slice().sort(function (a, b) { return (b.per[c.k] || 0) - (a.per[c.k] || 0); })[0]; return best && best.per[c.k] ? '<span class="pill">' + c.ic + ' ' + tx('نجم', 'Star of') + ' «' + esc(catName(c)) + '»: ' + esc(best.av) + ' ' + esc(best.name) + '</span>' : ''; }).join('');
    return '<div class="show"><div class="pill big">🏆 ' + (fri ? tx('فائز الأسبوع', 'Winner of the week') : tx('ترتيب الأسبوع — الأخلاق والآداب', 'This week — manners and character')) + '</div>' +
      '<div class="famrow">' + sorted.map(function (m, i) {
        var win = m.tot === top && top > 0;
        return '<div class="famc' + (win ? ' win' : '') + '"><div class="crown">' + (win ? '👑' : ['', '🥈', '🥉', '', ''][i] || '') + '</div><div class="av">' + esc(m.av) + '</div><h2>' + esc(m.name) + '</h2>' +
          '<div class="fbar"><i style="width:' + Math.max(4, m.pct) + '%"></i></div><b class="fpts">' + N(m.tot) + ' ⭐</b><small>' + tx('اليوم', 'Today') + ': ' + N(m.today) + '/' + N(MAX) + '</small></div>';
      }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;gap:.4rem;flex-wrap:wrap;max-width:80rem">' + stars + '</div>' +
      '<p class="soft">«' + tx('إنّ من أحبّكم إليّ أحسنكم أخلاقًا', 'The most beloved of you to me are those best in character') + '» ﷺ</p></div>';
  };
  TV.SLIDES.push(['fam', '🏆', ['تقييم الأسرة', 'Family scoreboard']]);
  TV.ROTATE.push('fam');

  /* ══════════ الريموت: التقييم اليومي ══════════ */
  var sel = { m: 'dad', off: 0 };
  TV.CTX.fam = function () {
    var ms = members(); if (!ms.some(function (m) { return m.id === sel.m; })) sel.m = ms[0].id;
    var d = new Date(); d.setDate(d.getDate() - sel.off); var dk = C.dkey(d), m = ms.filter(function (x) { return x.id === sel.m; })[0], r = day(dk)[m.id] || {};
    var lab = [tx('لم يلتزم', 'Not yet'), tx('أحيانًا', 'Sometimes'), tx('التزم', 'Yes')], ic = ['⚪', '🟡', '🟢'];
    return '<h2>🏆 ' + tx('قيّم أفراد الأسرة', 'Rate the family') + '</h2><div class="card">' +
      '<div class="seg">' + [0, 1].map(function (o) { return '<button class="' + (sel.off === o ? 'on' : '') + '" data-act="famDay" data-o="' + o + '">' + (o ? tx('أمس', 'Yesterday') : tx('اليوم', 'Today')) + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="flex-wrap:wrap;gap:.35rem;margin:.6rem 0">' + ms.map(function (x) { return '<button class="btn sm ' + (x.id === sel.m ? 'gold' : 'ghost') + '" data-act="famWho" data-id="' + x.id + '">' + esc(x.av) + ' ' + esc(x.name) + ' · ' + N(score(dk, x.id)) + '</button>'; }).join('') + '</div>' +
      CATS.map(function (c) { var v = +r[c.k] || 0; return '<div class="famq"><b>' + c.ic + ' ' + esc(catName(c, m)) + '</b><div class="famo">' + [0, 1, 2].map(function (k) { return '<button class="' + (v === k ? 'on v' + k : '') + '" data-act="famSet" data-c="' + c.k + '" data-v="' + k + '">' + ic[k] + ' ' + lab[k] + '</button>'; }).join('') + '</div></div>'; }).join('') +
      '<p class="muted" style="margin-top:.5rem">' + tx('اجلسوا كل مساء ٥ دقائق: كل فرد يقيّم الآخرين بصدق ورفق — والأبناء يقيّمون بابا وماما أيضًا 😊', 'Sit together for 5 minutes each evening: everyone rates the others honestly and kindly — the children rate Mum and Dad too 😊') + '</p></div>';
  };
  A.famDay = function (el) { sel.off = +el.dataset.o; C.render(); };
  A.famWho = function (el) { sel.m = el.dataset.id; C.render(); };
  A.famSet = function (el) {
    var d = new Date(); d.setDate(d.getDate() - sel.off);
    S.set(['fam', 'd', C.dkey(d), sel.m, el.dataset.c], +el.dataset.v);
  };
})();
