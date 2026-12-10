/* معسكر القادة — «🏆 مسابقات الأطفال»: مسابقة الأسرة على التلفاز، يديرها الوالدان من الريموت.
   🕌 دينية: بنك الموقع «ما لا يسع أطفال المسلمين جهله» (٤٦٢ سؤالًا بثلاثة مستويات: عقيدة، فقه، سيرة، تفسير، حديث، آداب، أخلاق، أذكار، منوعات، من أنا؟، فوازير).
   🏫 مدرسية: من منهج كل طفل (Year 4 / Reception / Nursery) بمواده: جدول الضرب، الحساب، الإملاء، العلوم، القواعد، التاريخ والجغرافيا، العربي، الحروف…
   🌍 عامة: أسئلة إنجليزية من Open Trivia DB (علوم، جغرافيا، حيوانات، رياضيات) — اختيارية وتحتاج إنترنت.
   المستويات: سهل / متوسط / صعب / تلقائي (يرتفع بعد ٣ إجابات صحيحة وينخفض بعد خطأين). لا يتكرر السؤال حتى ينتهي البنك.
   الحالة على التلفاز: state.remote.comp · ما سُئل: state.compSeen · مستوى كل طفل: state.compLv */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, TV = C.TV, SC = C.SCHOOL;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast, tx = TV.tx, rm = TV.rm, setR = TV.setR;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ── بنك الموقع (يُحمَّل عند أول استعمال) ── */
  var BASE = '../corners/competitions/', FILES = ['bank.js', 'bank-en-1.js', 'bank-en-2.js', 'bank-en-3.js', 'bank-puzzles.js', 'bank-en-puzzles.js', 'bank-whoami.js', 'bank-en-whoami.js'], bankState = 0;
  function loadBank() {
    if (bankState) return; bankState = 1;
    FILES.reduce(function (p, f) { return p.then(function () { return TV.loadScript(BASE + f); }); }, Promise.resolve()).then(function () { bankState = 2; C.render(); }, function () { bankState = 0; });
  }
  function bank() { return bankState === 2 && window.COMP_BANK ? window.COMP_BANK : null; }
  function topics() { var b = bank(); return b ? b.topics.filter(function (t) { return b.questions.some(function (q) { return q.topic === t.id; }); }) : []; }

  /* ── مواد المدرسة لكل مرحلة: [المعرّف، الرمز، الاسم، المحرّك/الدرس] ── */
  var SUBJ = {
    y4: [['tt', '✖️', ['جدول الضرب', 'Times tables']], ['ma', '🔢', ['حساب وأعداد', 'Number & calculation']], ['mb', '📐', ['كسور وقياس ووقت', 'Fractions, measures & time']], ['sp', '✍️', ['إملاء', 'Spelling']],
      ['y4-grammar', '📝', ['قواعد إنجليزي', 'Grammar']], ['oak:maths', '🌳', ['رياضيات Oak', 'Oak Maths']], ['oak:english', '🌳', ['إنجليزي Oak', 'Oak English']], ['oak:science', '🔬', ['علوم Oak', 'Oak Science']], ['oak:history', '🏰', ['تاريخ Oak', 'Oak History']], ['y4-hum', '🌍', ['جغرافيا وتاريخ', 'Geography & history']], ['fr', '🇫🇷', ['فرنساوي', 'French']], ['y4-islamic', '🕌', ['دين (المدرسة)', 'Islamic studies']], ['y4-arabic', '🌙', ['عربي', 'Arabic']]],
    rec: [['ph', '🔤', ['أصوات الحروف', 'Phonics']], ['tr', '👀', ['كلمات صعبة', 'Tricky words']], ['bd', '🔟', ['أزواج العدد ١٠', 'Number bonds']], ['ct', '🧮', ['العدّ', 'Counting']], ['rec-world', '🌱', ['فهم العالم', 'The world']], ['rec-islamic', '🕌', ['دين', 'Islamic']], ['oak1:maths', '🌳', ['تحدّي رياضيات (Year 1)', 'Challenge maths (Year 1)']], ['oak1:science', '🌳', ['تحدّي علوم (Year 1)', 'Challenge science (Year 1)']], ['oak1:history', '🌳', ['تحدّي تاريخ (Year 1)', 'Challenge history (Year 1)']]],
    nur: [['nur-colours', '🎨', ['ألوان', 'Colours']], ['nur-shapes', '🔷', ['أشكال', 'Shapes']], ['nur-animals', '🐾', ['حيوانات', 'Animals']], ['nc', '🧮', ['العدّ', 'Counting']]]
  };
  /* ── فرنساوي KS2 (موضوعات Year 3–5 المعتادة): [فرنسي، إنجليزي، عربي، المستوى] ── */
  var FR = [
    ['bonjour', 'hello', 'مرحبًا', 1], ['au revoir', 'goodbye', 'مع السلامة', 1], ['merci', 'thank you', 'شكرًا', 1], ['s\'il vous plaît', 'please', 'من فضلك', 1], ['oui', 'yes', 'نعم', 1], ['non', 'no', 'لا', 1],
    ['je m\'appelle…', 'my name is…', 'اسمي…', 1], ['ça va ?', 'how are you?', 'كيف حالك؟', 1], ['ça va bien', 'I\'m fine', 'أنا بخير', 1], ['bonne nuit', 'good night', 'تصبح على خير', 1],
    ['un', 'one', 'واحد', 1], ['deux', 'two', 'اثنان', 1], ['trois', 'three', 'ثلاثة', 1], ['quatre', 'four', 'أربعة', 1], ['cinq', 'five', 'خمسة', 1], ['six', 'six', 'ستة', 1], ['sept', 'seven', 'سبعة', 1], ['huit', 'eight', 'ثمانية', 1], ['neuf', 'nine', 'تسعة', 1], ['dix', 'ten', 'عشرة', 1],
    ['rouge', 'red', 'أحمر', 1], ['bleu', 'blue', 'أزرق', 1], ['vert', 'green', 'أخضر', 1], ['jaune', 'yellow', 'أصفر', 1], ['noir', 'black', 'أسود', 1], ['blanc', 'white', 'أبيض', 1], ['orange', 'orange', 'برتقالي', 1], ['rose', 'pink', 'وردي', 1],
    ['un chat', 'a cat', 'قطة', 1], ['un chien', 'a dog', 'كلب', 1], ['un oiseau', 'a bird', 'عصفور', 2], ['un poisson', 'a fish', 'سمكة', 2], ['un lapin', 'a rabbit', 'أرنب', 2], ['un cheval', 'a horse', 'حصان', 2], ['une souris', 'a mouse', 'فأر', 2],
    ['onze', 'eleven', 'أحد عشر', 2], ['douze', 'twelve', 'اثنا عشر', 2], ['quinze', 'fifteen', 'خمسة عشر', 2], ['vingt', 'twenty', 'عشرون', 2], ['trente', 'thirty', 'ثلاثون', 3], ['cinquante', 'fifty', 'خمسون', 3], ['cent', 'one hundred', 'مئة', 3],
    ['lundi', 'Monday', 'الاثنين', 2], ['mardi', 'Tuesday', 'الثلاثاء', 2], ['mercredi', 'Wednesday', 'الأربعاء', 2], ['jeudi', 'Thursday', 'الخميس', 2], ['vendredi', 'Friday', 'الجمعة', 2], ['samedi', 'Saturday', 'السبت', 2], ['dimanche', 'Sunday', 'الأحد', 2],
    ['la mère', 'mother', 'الأم', 2], ['le père', 'father', 'الأب', 2], ['le frère', 'brother', 'الأخ', 2], ['la sœur', 'sister', 'الأخت', 2], ['le grand-père', 'grandfather', 'الجد', 3], ['la grand-mère', 'grandmother', 'الجدة', 3],
    ['la tête', 'head', 'الرأس', 2], ['les yeux', 'eyes', 'العينان', 2], ['le nez', 'nose', 'الأنف', 2], ['la bouche', 'mouth', 'الفم', 2], ['la main', 'hand', 'اليد', 2], ['le pied', 'foot', 'القدم', 2],
    ['un stylo', 'a pen', 'قلم', 2], ['un crayon', 'a pencil', 'قلم رصاص', 2], ['un livre', 'a book', 'كتاب', 2], ['une règle', 'a ruler', 'مسطرة', 3], ['une gomme', 'a rubber', 'ممحاة', 3], ['un cahier', 'an exercise book', 'كرّاسة', 3], ['une trousse', 'a pencil case', 'مقلمة', 3],
    ['une pomme', 'an apple', 'تفاحة', 2], ['une banane', 'a banana', 'موزة', 2], ['le pain', 'bread', 'الخبز', 2], ['l\'eau', 'water', 'الماء', 2], ['le lait', 'milk', 'الحليب', 2], ['le fromage', 'cheese', 'الجبن', 3], ['une fraise', 'a strawberry', 'فراولة', 3],
    ['il fait chaud', 'it\'s hot', 'الجو حار', 3], ['il fait froid', 'it\'s cold', 'الجو بارد', 3], ['il pleut', 'it\'s raining', 'إنها تمطر', 3], ['il fait beau', 'the weather is nice', 'الجو جميل', 3], ['il neige', 'it\'s snowing', 'إنها تثلج', 3],
    ['j\'ai huit ans', 'I am eight', 'عمري ثماني سنوات', 3], ['j\'aime', 'I like', 'أحب', 3], ['je n\'aime pas', 'I don\'t like', 'لا أحب', 3], ['j\'habite à…', 'I live in…', 'أسكن في…', 3], ['grand', 'big / tall', 'كبير / طويل', 3], ['petit', 'small', 'صغير', 3]
  ];
  function frQ(lvl) {
    var pool = FR.filter(function (w) { return w[3] <= lvl; }), w = pick(pool), mean = function (x) { return h.lang() ? x[1] : x[2] + ' · ' + x[1]; };
    var wrong = shuffle(FR.filter(function (x) { return x !== w && x[1] !== w[1]; })).slice(0, 2), all = shuffle([w].concat(wrong));
    if (lvl === 2) return { q: '🇫🇷 ' + tx('كيف نقولها بالفرنسي؟', 'How do we say it in French?') + '<div class="cbig">' + esc(mean(w)) + '</div>', opts: all.map(function (x) { return '<span dir="ltr">' + esc(x[0]) + '</span>'; }), ai: all.indexOf(w), ans: esc(w[0]), en: false, after: [[w[0], 'fr-FR', .8]] };
    return { q: '🇫🇷 ' + tx('ما معناها؟', 'What does it mean?') + '<div class="cbig" dir="ltr">' + esc(w[0]) + '</div>' + (lvl === 3 ? '<small class="soft">🔊 ' + tx('واسمع نطقها', 'and hear it said') + '</small>' : ''), opts: all.map(function (x) { return esc(mean(x)); }), ai: all.indexOf(w), ans: esc(w[0]) + ' = ' + esc(mean(w)), say: [[w[0], 'fr-FR', .75], [w[0], 'fr-FR', .75]] };
  }
  var TTSET = { 1: [2, 5, 10, 3], 2: [4, 6, 8, 11], 3: [7, 9, 12] };
  function strip(html) { var d = document.createElement('div'); d.innerHTML = html; return (d.textContent || '').trim(); }
  function fromItem(it) {   // تحويل تمرين «مدرستي» إلى سؤال مسابقة
    var q = { q: it.p + (it.q2 ? '<div class="cq2">' + it.q2 + '</div>' : ''), en: !!it.en };
    if (it.type === 'mc' && it.opts) { q.opts = it.opts.map(function (o) { return o.h; }); q.ai = it.opts.map(function (o) { return String(o.v); }).indexOf(String(it.ans)); q.ans = q.opts[q.ai] || esc(String(it.ans)); }
    else q.ans = '<span dir="ltr">' + esc(typeof it.ans === 'number' ? String(it.ans) : String(it.ans || '')) + '</span>';
    if (it.x) q.x = esc(it.x);
    if (it.say) q.say = it.say; if (it.after) q.after = it.after;
    if (!q.say) { var mw = /class="en-word[^"]*">([^<]+)</.exec(it.p || ''); if (mw) q.say = [[mw[1], 'en-GB', .8], [mw[1], 'en-GB', .8]]; }   // أصوات الحروف: نطق الكلمة
    return q;
  }
  /* ── بنك Oak National Academy (اختبارات بداية ونهاية الدروس، ترخيص OGL): المستوى ١ = Year 3، ٢ = Year 4، ٣ = Year 5؛ وللأوسط تحدّي Year 1 ── */
  var oakState = 0;
  function loadOak() { if (oakState) return; oakState = 1; TV.loadScript('oak-bank.js?v=20261208a').then(function () { oakState = 2; C.render(); }, function () { oakState = 0; }); }
  function oakQ(id, lvl) {
    var O = window.OAK; if (!O) { loadOak(); return 'wait'; }
    var m = id.split(':'), subj = m[1], yr = m[0] === 'oak1' ? 'year-1' : ['year-3', 'year-4', 'year-5'][lvl - 1] || 'year-4';
    var pool = (O.s[subj] || {})[yr] || []; if (!pool.length) return null;
    var seen = S.state.compSeen || {}, key = function (i) { return 'o' + subj.slice(0, 3) + yr.slice(5) + '_' + i; };
    var fresh = []; pool.forEach(function (x, i) { if (!seen[key(i)]) fresh.push(i); });
    if (!fresh.length) { pool.forEach(function (x, i) { if (seen[key(i)]) S.del(['compSeen', key(i)]); }); fresh = pool.map(function (x, i) { return i; }); }   // انتهى البنك: نبدأ من جديد
    var i = pick(fresh), x = pool[i]; S.set(['compSeen', key(i)], 1);
    var q = { q: esc(x[1]) + (x[4] ? '<div><img class="cimg" src="' + esc(x[4]) + '" alt=""></div>' : ''), en: true, x: '🌳 Oak · ' + esc(yr.replace('year-', 'Year ')) + ' · ' + esc(O.u[x[0]] || ''), lvlOverride: m[0] === 'oak1' ? 3 : lvl, oak: 1 };
    if (x[2]) { var o = x[2].map(function (t, j) { return [t, j]; }), sh = shuffle(o); q.opts = sh.map(function (t) { return esc(t[0]); }); q.ai = sh.map(function (t) { return t[1]; }).indexOf(x[3]); q.ans = esc(x[2][x[3]]); }
    else q.ans = esc(String(x[3]).split('|').join(' / '));
    return q;
  }
  function schoolQ(kid, id, lvl) {
    var G = SC.G, Ls = SC.LESSONS, it;
    if (/^oak1?:/.test(id)) return oakQ(id, lvl);
    if (id === 'fr') return frQ(lvl);
    if (id === 'tt') { var a = pick(TTSET[lvl]), b = 2 + Math.floor(Math.random() * 11); if (Math.random() < .5) { var t = a; a = b; b = t; } return { q: '<span dir="ltr" class="cbig">' + a + ' × ' + b + ' = ?</span>', ans: '<span dir="ltr">' + (a * b) + '</span>', en: true }; }
    if (id === 'ma' || id === 'mb') it = G.arith(kid, { set: id === 'ma' ? 'a' : 'b' })[0];
    else if (id === 'sp') { var w = pick(SC.SPELL.slice(lvl === 1 ? 0 : lvl === 2 ? 35 : 70, lvl === 1 ? 35 : lvl === 2 ? 70 : 105)); return { q: '🎧 <b>Spell the word</b><div class="cq2" dir="ltr">' + esc(w[1].replace(new RegExp(w[0], 'i'), '_____')) + '</div>', ans: '<span dir="ltr" class="cbig">' + esc(w[0]) + '</span>', en: true, say: w[0] }; }
    else if (id === 'ph') it = G.phon(kid)[0];
    else if (id === 'tr') { var tw = pick(SC.TRICKY); return { q: '👀 <b>Read this word</b><div class="cbig" dir="ltr">' + esc(tw) + '</div>', ans: '<span dir="ltr" class="cbig">' + esc(tw) + '</span>', en: true, sayAfter: tw }; }
    else if (id === 'bd') it = G.bonds()[0];
    else if (id === 'ct' || id === 'nc') it = G.count(kid, Ls[id === 'ct' ? 'rec-count' : 'nur-count'])[0];
    else if (Ls[id] && Ls[id].e === 'quiz') it = G.quiz(kid, Ls[id])[0];
    else if (Ls[id] && Ls[id].e === 'pick') it = G.pick(kid, Ls[id])[0];
    return it ? fromItem(it) : null;
  }

  /* ── اختيار سؤال ديني لم يُسأل بعد ── */
  /* الاختيارات صالحة فقط إن كانت مختومة برقم هذا السؤال نفسه — أي بقايا من سؤال قديم تُتجاهل */
  function opts(c) { return c && c.sec !== 'rel' && Array.isArray(c.opts) && c.opts.length > 1 && c.ok === c.n ? c.opts : null; }
  function relQ(topic, lvl) {
    var b = bank(); if (!b) return null;
    var seen = S.state.compSeen || {}, all = b.questions.filter(function (q) { return topic === 'mix' ? q.topic !== 'puzzles' : q.topic === topic; });
    var fresh = all.filter(function (q) { return !seen[q.id]; });
    if (!fresh.length) { all.forEach(function (q) { if (seen[q.id]) S.del(['compSeen', String(q.id)]); }); fresh = all; }   // انتهى البنك: نبدأ من جديد
    var at = fresh.filter(function (q) { return q.level === lvl; });
    if (!at.length) at = fresh.filter(function (q) { return Math.abs(q.level - lvl) === 1; });
    if (!at.length) at = fresh;
    var q = pick(at), en = window.BANK_EN && window.BANK_EN[q.id], T = b.topics.filter(function (t) { return t.id === q.topic; })[0] || {};
    var use = h.lang() && en ? { q: en.q, a: en.a } : { q: q.q, a: q.answer };
    S.set(['compSeen', String(q.id)], 1);
    return { q: esc(use.q.replace(/^\((س|Q)\s*[\d٠-٩]+\)\s*/, '')), ans: esc(use.a).replace(/\n/g, '<br>'), tn: (T.icon || '') + ' ' + L([T.name ? T.name.ar : '', T.name ? T.name.en : '']), lvl: q.level, left: fresh.length - 1, src: q.src };
  }

  /* ── أسئلة عامة من الإنترنت (Open Trivia DB) ── */
  var GK = [[17, '🔬', ['علوم وطبيعة', 'Science & Nature']], [22, '🌍', ['جغرافيا', 'Geography']], [27, '🐾', ['حيوانات', 'Animals']], [19, '➗', ['رياضيات', 'Mathematics']], [9, '💡', ['معلومات عامة', 'General knowledge']]];
  function dec(s) { var d = document.createElement('textarea'); d.innerHTML = s; return d.value; }
  function gkQ(cat, lvl) {
    return fetch('https://opentdb.com/api.php?amount=1&type=multiple&category=' + cat + '&difficulty=' + ['easy', 'easy', 'medium', 'hard'][lvl]).then(function (r) { return r.json(); }).then(function (j) {
      var x = j && j.results && j.results[0]; if (!x) throw 0;
      var right = dec(x.correct_answer), opts = shuffle([right].concat(x.incorrect_answers.map(dec)));
      return { q: esc(dec(x.question)), opts: opts.map(function (o) { return esc(o); }), ai: opts.indexOf(right), ans: esc(right), en: true };
    });
  }

  /* ── المستوى التلقائي لكل طفل ── */
  function autoLv(kid, sec) { var v = ((S.state.compLv || {})[kid.id] || {})[sec]; return v ? v.l : (kid.tier === 'big' ? 2 : 1); }
  function adapt(kid, sec, ok) {
    var v = Object.assign({ l: autoLv(kid, sec), s: 0 }, ((S.state.compLv || {})[kid.id] || {})[sec] || {});
    v.s = ok ? Math.max(1, v.s + 1) : Math.min(-1, v.s - 1);
    if (v.s >= 3) { v.l = Math.min(3, v.l + 1); v.s = 0; } else if (v.s <= -2) { v.l = Math.max(1, v.l - 1); v.s = 0; }
    S.set(['compLv', kid.id, sec], v);
  }

  /* ══════════ الريموت ══════════ */
  var ui = { sec: 'rel', topic: 'mix', subj: null, gk: 17, lvl: 0, kid: null, turn: true, busy: false };
  function cp() { return rm().comp || {}; }
  function kidsList() { return C.kids(); }
  function curKid() { var ks = kidsList(); return C.kid(ui.kid) || ks[0]; }
  TV.compRow = function () {
    return '<div class="card cprow"><b>🏆 ' + tx('مسابقات الأطفال', 'Kids\' competitions') + '</b><div class="row" style="gap:.4rem;flex-wrap:wrap"><button class="btn gold" data-act="cpOpen" data-s="rel">🕌 ' + tx('دينية', 'Islamic') + '</button><button class="btn gold" data-act="cpOpen" data-s="sch">🏫 ' + tx('مدرسية', 'School') + '</button><button class="btn ghost" data-act="cpOpen" data-s="day">🎲 ' + tx('مسابقة اليوم', 'Today\'s mix') + '</button></div></div>';
  };
  A.cpOpen = function (el) { ui.sec = el.dataset.s; loadBank(); if (ui.sec !== 'rel') loadOak(); setR('v', 'comp'); setTimeout(function () { var f = document.querySelector('.cpctl'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); };
  TV.CTX.comp = function () {
    loadBank();
    var c = cp(), ks = kidsList(), kid = curKid(), lv = kid ? SC.levelOf(kid) : 'y4', LV = [[0, tx('تلقائي', 'Auto')], [1, tx('سهل', 'Easy')], [2, tx('متوسط', 'Medium')], [3, tx('صعب', 'Hard')]];
    var seg = function (act, list, cur, attr) { return '<div class="row" style="flex-wrap:wrap;gap:.3rem">' + list.map(function (o) { return '<button class="btn sm ' + (String(o[0]) === String(cur) ? 'gold' : 'ghost') + '" data-act="' + act + '" data-' + attr + '="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
    var html = '<h2>🏆 ' + tx('مسابقات الأطفال', 'Kids\' competitions') + '</h2><div class="card cpctl">' +
      seg('cpSec', [['rel', '🕌 ' + tx('دينية', 'Islamic')], ['sch', '🏫 ' + tx('مدرسية', 'School')], ['gk', '🌍 ' + tx('عامة', 'General')], ['day', '🎲 ' + tx('مسابقة اليوم', 'Today\'s mix')]], ui.sec, 's') +
      '<p class="cplab">' + tx('من يجيب؟', 'Who answers?') + '</p>' + seg('cpKid', ks.map(function (k) { return [k.id, esc(k.avatar) + ' ' + esc(k.name)]; }), kid ? kid.id : '', 'k') +
      '<label style="display:flex;gap:.3rem;align-items:center;font-weight:800;margin-top:.3rem"><input type="checkbox" data-cp="turn" style="width:auto"' + (ui.turn ? ' checked' : '') + '> ' + tx('بالدور: ينتقل للطفل التالي بعد كل سؤال', 'Take turns: move to the next child after each question') + '</label>';
    if (ui.sec === 'rel') html += '<p class="cplab">' + tx('الباب', 'Topic') + '</p>' + (bank() ? seg('cpTopic', [['mix', '🎲 ' + tx('منوّع', 'Mixed')]].concat(topics().map(function (t) { return [t.id, t.icon + ' ' + esc(L([t.name.ar, t.name.en]))]; })), ui.topic, 't') : '<p class="muted">… ' + tx('جارٍ تحميل بنك الأسئلة', 'Loading the question bank') + '</p>');
    if (ui.sec === 'sch') { var sj = SUBJ[lv] || []; ui.subjBy = ui.subjBy || {}; ui.subj = ui.subjBy[lv] || 'mix'; /* لكل مرحلة مادتها المختارة */ html += '<p class="cplab">' + tx('المادة — ', 'Subject — ') + (lv === 'y4' ? 'Year 4' : lv === 'rec' ? 'Reception' : 'Nursery') + '</p>' + seg('cpSubj', [['mix', '🎲 ' + tx('منوّع من مواده', 'Mixed subjects')]].concat(sj.map(function (x) { return [x[0], x[1] + ' ' + esc(L(x[2]))]; })), ui.subj, 'j'); }
    if (ui.sec === 'gk') html += '<p class="cplab">' + tx('الفئة (بالإنجليزية، من الإنترنت)', 'Category (English, online)') + '</p>' + seg('cpGk', GK.map(function (g) { return [g[0], g[1] + ' ' + esc(L(g[2]))]; }), ui.gk, 'g');
    if (ui.sec === 'day') html += '<p class="muted" style="margin-top:.4rem">' + tx('كل سؤال لطفل بالدور: مرة سؤال ديني من الموقع ومرة من منهج مدرسته، بمستواه التلقائي.', 'Each question goes to the next child: one Islamic question from the site, then one from his school level, at his auto level.') + '</p>';
    html += '<p class="cplab">' + tx('المستوى', 'Level') + '</p>' + seg('cpLvl', LV, ui.lvl, 'l') +
      '<div class="row" style="justify-content:center;margin-top:.7rem"><button class="btn gold" data-act="cpNew"' + (ui.busy ? ' disabled' : '') + '>▶ ' + (c.q ? tx('السؤال التالي', 'Next question') : tx('ابدأ: أول سؤال', 'Start: first question')) + '</button></div></div>';
    if (c.q) {
      var who = C.kid(c.k), O = opts(c);
      html += '<div class="card cpnow"><div class="muted">' + (c.tn || '') + ' · ' + '⭐'.repeat(c.lvl || 1) + (who ? ' · ' + esc(who.avatar) + ' ' + esc(who.name) : '') + '</div><div class="cpq"' + (c.en ? ' dir="ltr"' : '') + '>' + c.q + '</div>' +
        (O ? '<div class="cpopts"' + (c.en ? ' dir="ltr"' : '') + '>' + O.map(function (o, i) { return '<div class="' + (i === c.ai ? 'ok' : '') + '">' + 'ABCD'[i] + ') ' + o + '</div>'; }).join('') + '</div>' : '') +
        '<div class="cpans"><b>✅ ' + tx('الإجابة (تراها أنت فقط حتى تكشفها)', 'Answer (only you see it until you reveal)') + ':</b><div' + (c.en ? ' dir="ltr"' : '') + '>' + c.ans + '</div>' + (c.x ? '<small class="muted" dir="ltr">' + c.x + '</small>' : '') + '</div>' +
        '<div class="row" style="flex-wrap:wrap;gap:.35rem;justify-content:center;margin-top:.5rem">' + (c.rev ? '' : '<button class="btn ghost" data-act="cpRev">👁 ' + tx('اكشف على التلفاز', 'Reveal on TV') + '</button>') +
        (c.done ? '' : '<button class="btn" data-act="cpMark" data-ok="1">✅ ' + tx('صحيح +⭐', 'Correct +⭐') + '</button><button class="btn ghost" data-act="cpMark" data-ok="0">❌ ' + tx('خطأ', 'Wrong') + '</button>') +
        (c.say || c.sayAfter ? '<button class="btn ghost" data-act="cpSay">🔊 ' + tx('شغّل الصوت', 'Play the sound') + '</button>' : '') +
        (c.hideOpts && !c.showOpts && O ? '<button class="btn ghost" data-act="cpHelp">🆘 ' + tx('أظهر الاختيارات', 'Show the options') + '</button>' : '') + '</div></div>';
    }
    var sc = c.score || {};
    html += '<div class="card"><b>📊 ' + tx('نتيجة كل بطل (تظهر لك فقط — على التلفاز يظهر نجوم صاحب الدور وحده)', 'Each hero\'s score (only you see this — the TV shows only the current child\'s stars)') + '</b><div class="row" style="flex-wrap:wrap;gap:.4rem;margin:.4rem 0">' + ks.map(function (k) { return '<span class="pill">' + esc(k.avatar) + ' ' + esc(k.name) + ': <b>' + N(sc[k.id] || 0) + '</b></span>'; }).join('') + '</div>' +
      '<div class="row" style="gap:.4rem;flex-wrap:wrap"><button class="btn sm gold" data-act="cpEnd">🎉 ' + tx('أحسنت لصاحب الدور', 'Well done to this child') + '</button><button class="btn sm ghost" data-act="cpReset">↺ ' + tx('مسابقة جديدة', 'New competition') + '</button></div></div>';
    return html;
  };
  A.cpSec = function (el) { ui.sec = el.dataset.s; if (ui.sec !== 'rel') loadOak(); C.render(); };
  A.cpKid = function (el) { ui.kid = el.dataset.k; ui.kidPicked = true; C.render(); };   // اختيار الوالد يغلب «بالدور»
  A.cpTopic = function (el) { ui.topic = el.dataset.t; C.render(); };
  A.cpSubj = function (el) { ui.subjBy = ui.subjBy || {}; ui.subjBy[SC.levelOf(curKid())] = el.dataset.j; C.render(); };
  A.cpGk = function (el) { ui.gk = +el.dataset.g; C.render(); };
  A.cpLvl = function (el) { ui.lvl = +el.dataset.l; C.render(); };
  document.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.cp === 'turn') ui.turn = e.target.checked; });
  function push(q, kid, sec, lvl, tn) {
    var c = cp(), tm = q.oak ? 0 : sec === 'gk' || !q.opts && sec !== 'sch' ? 0 : lvl === 3 ? 20 : lvl === 2 ? 40 : 0;   // Oak: الصعوبة من السنة الدراسية نفسها، بلا مؤقّت
    // مهم: Firebase يدمج الحقول مع القديمة (merge)، فنصفّر صراحةً كل حقول السؤال السابق حتى لا تبقى اختياراته أو صوته على التلفاز
    var blank = { q: '', opts: null, ai: null, ans: '', x: null, en: false, say: null, sayAfter: null, after: null, oak: null, lvlOverride: null, sayT: null, fin: null, res: null, left: null, src: null };
    var n = (c.n || 0) + 1; if (sec === 'rel') q.opts = null;
    S.del(['remote', 'comp']);   // نمسح السؤال القديم كله من السحابة قبل كتابة الجديد
    setR('comp', Object.assign(blank, { ok: q.opts ? n : null, on: 1, sec: sec, k: kid ? kid.id : '', lvl: lvl, tn: tn, tm: tm, hideOpts: !!(q.opts && lvl === 3 && sec === 'sch' && !q.oak && kid && kid.tier === 'big' && !/<(svg|span)/.test(q.opts.join(''))), rev: false, done: false, showOpts: false, score: c.score || {}, n: n, t: Date.now() }, q));
    if (rm().v !== 'comp') setR('v', 'comp');
  }
  A.cpNew = function () {
    var ks = kidsList(), c = cp(); if (!ks.length) return;
    if (ui.turn && c.q && c.done && !ui.kidPicked) { var i = ks.map(function (k) { return k.id; }).indexOf(ui.kid || ks[0].id); ui.kid = ks[(i + 1) % ks.length].id; }
    ui.kidPicked = false;
    var kid = curKid(), sec = ui.sec; if (sec === 'day') sec = ((c.n || 0) % 2 === 0) ? 'rel' : 'sch';
    var lvl = ui.lvl || autoLv(kid, sec === 'gk' ? 'sch' : sec);
    if (sec === 'rel') { if (!bank()) { loadBank(); return toast('… ' + tx('لحظة، البنك يُحمَّل', 'One moment, loading')); } var topic = ui.sec === 'day' ? 'mix' : ui.topic, q = relQ(topic, kid.tier === 'small' ? 1 : lvl); if (!q) return; push(q, kid, 'rel', q.lvl, q.tn); }
    else if (sec === 'sch') { var lv = SC.levelOf(kid), sj = SUBJ[lv] || [], want = (ui.subjBy || {})[lv], sid = ui.sec !== 'day' && sj.some(function (x) { return x[0] === want; }) ? want : pick(sj)[0], s0 = sj.filter(function (x) { return x[0] === sid; })[0], q2 = null;
      try { q2 = schoolQ(kid, sid, lvl); } catch (e) { } if (q2 === 'wait') return toast('… ' + tx('لحظة، بنك Oak يُحمَّل — اضغط مرة أخرى', 'One moment, loading the Oak bank — press again')); if (!q2) return toast('⚠️'); push(q2, kid, 'sch', q2.lvlOverride || lvl, s0[1] + ' ' + L(s0[2])); }
    else { ui.busy = true; C.render(); var g = GK.filter(function (x) { return x[0] === ui.gk; })[0] || GK[0]; gkQ(g[0], lvl).then(function (q3) { ui.busy = false; push(q3, kid, 'gk', lvl, g[1] + ' ' + L(g[2])); }, function () { ui.busy = false; C.render(); toast('⚠️ ' + tx('تعذّر جلب السؤال — جرّب بعد قليل', 'Could not fetch a question — try again shortly')); }); }
  };
  A.cpRev = function () { S.set(['remote', 'comp', 'rev'], true); S.set(['remote', 'at'], Date.now()); };
  A.cpHelp = function () { S.set(['remote', 'comp', 'showOpts'], true); };
  function compStarsToday(kid) { var d = C.dkey(), n = 0; Object.keys(S.state.adj || {}).forEach(function (id) { var a = S.state.adj[id]; if (a && a.k === kid && a.src === 'comp' && a.d === d) n += a.amt; }); return n; }
  A.cpMark = function (el) {
    var c = cp(), ok = el.dataset.ok === '1', kid = C.kid(c.k); if (!c.q || c.done) return;
    S.set(['remote', 'comp', 'rev'], true); S.set(['remote', 'comp', 'done'], true); S.set(['remote', 'comp', 'res'], ok ? 1 : 0); S.set(['remote', 'at'], Date.now());
    if (kid) {
      if (ok) { S.set(['remote', 'comp', 'score', kid.id], ((c.score || {})[kid.id] || 0) + 1); if (compStarsToday(kid.id) < 10) S.set(['adj', C.uid()], { k: kid.id, amt: 1, note: '🏆 ' + tx('مسابقة الأسرة', 'Family competition'), t: Date.now(), src: 'comp', d: C.dkey() }); }
      if (!ui.lvl) adapt(kid, c.sec === 'gk' ? 'sch' : c.sec, ok);
    }
    toast(ok ? '⭐ ✓' : '💪');
  };
  A.cpEnd = function () {   // لا مقارنة بين الإخوة: نحتفل بصاحب الدور ونجومه وحده
    var c = cp(), sc = c.score || {}, w = C.kid(c.k) || curKid(); if (!w) return;
    var n = sc[w.id] || 0;
    setR('celeb', { k: w.id, m: n ? tx('أحسنت! جمعت ' + N(n) + ' ⭐ في المسابقة', 'Well done! You earned ' + n + ' ⭐ in the competition') : tx('بطل! شكرًا على المحاولة 💪', 'Hero! Thanks for trying 💪'), t: Date.now() });
  };
  A.cpSay = function () { S.set(['remote', 'comp', 'sayT'], Date.now()); S.set(['remote', 'at'], Date.now()); };
  A.cpReset = function () { if (!confirm(tx('نبدأ مسابقة جديدة ونصفّر النتيجة؟', 'Start a new competition and reset the score?'))) return; var z = {}; kidsList().forEach(function (k) { z[k.id] = 0; }); S.del(['remote', 'comp']); setR('comp', { on: 1, ok: null, score: z, n: 0, t: Date.now(), q: '', opts: null, ai: null, ans: '', x: null, say: null, sayAfter: null, after: null, done: false, rev: false }); };   // أصفار صريحة: Firebase يدمج ولا يحذف

  /* ══════════ شريحة التلفاز ══════════ */
  var lastSay = 0, lastAfter = 0;
  /* نطق على التلفاز: متصفح Android داخل Fully لا يدعم speechSynthesis غالبًا، فنستعمل محرّك Fully للنطق (يحتاج «JavaScript Interface») */
  C.tts = C.tts || function (parts) {
    parts = (parts || []).filter(function (p) { return p && p[0]; }); if (!parts.length) return;
    var F = window.fully, i = 0;
    if (F && F.textToSpeech) {
      (function next() { if (i >= parts.length) return; var p = parts[i++], t = String(p[0]).replace(/[«»﴿﴾…_]/g, ' ');
        try { F.textToSpeech(t, p[1] || 'en-GB'); } catch (e) { try { F.textToSpeech(t); } catch (e2) { } }
        setTimeout(next, 900 + t.length * 90); })();
      return;
    }
    var sy = window.speechSynthesis; if (!sy) return;
    try { sy.cancel(); } catch (e) { }
    var vs = sy.getVoices ? sy.getVoices() : [];
    parts.forEach(function (p) { var u = new SpeechSynthesisUtterance(String(p[0]).replace(/[«»﴿﴾…_]/g, ' ')); u.lang = p[1] || 'en-GB'; u.rate = p[2] || .9; var v = vs.filter(function (x) { return x.lang && x.lang.replace('_', '-').slice(0, 2) === u.lang.slice(0, 2); })[0]; if (v) u.voice = v; try { sy.speak(u); } catch (e) { } });
  };
  TV.SL.comp = function () {
    var c = cp(), ks = kidsList(), sc = c.score || {};
    var me = C.kid(c.k), board = me && c.q ? '<div class="cboard"><div class="on"><span>' + esc(me.avatar) + '</span><b>' + esc(me.name) + '</b><i>' + N(sc[me.id] || 0) + ' ⭐</i></div></div>' : '';   // نجوم صاحب الدور فقط — بلا مقارنة
    if (!c.q) return '<div class="show"><div style="font-size:6rem">🏆</div><h1 class="huge">' + tx('مسابقات الأطفال', 'Kids\' competitions') + '</h1><p class="soft">' + tx('استعدوا يا أبطال… السؤال الأول قادم!', 'Get ready, heroes… the first question is coming!') + '</p>' + board + '</div>';
    var who = C.kid(c.k), O = opts(c), showOpts = O && (!c.hideOpts || c.showOpts || c.rev);
    var sk = Math.max(c.t || 0, c.sayT || 0);
    if ((c.say || c.sayAfter) && sk > lastSay) { lastSay = sk; var sp = c.say ? (typeof c.say === 'string' ? [[c.say, 'en-GB', .8], [c.say, 'en-GB', .8]] : c.say) : [[c.sayAfter, 'en-GB', .8]]; setTimeout(function () { C.tts(sp); }, 600); }
    if (c.rev && c.done && c.res && c.after && c.t > lastAfter) { lastAfter = c.t; setTimeout(function () { C.tts(c.after); }, 300); }
    return '<div class="show comp"><div class="pill big">' + (c.tn || '🏆') + ' · ' + '⭐'.repeat(c.lvl || 1) + ' · ' + tx('سؤال', 'Q') + ' ' + N(c.n || 1) + (who ? ' · ' + tx('دور', 'Turn') + ': ' + esc(who.avatar) + ' ' + esc(who.name) : '') + '</div>' +
      (c.tm && !c.rev ? '<div class="ctime"><i style="animation-duration:' + c.tm + 's;animation-delay:-' + Math.min(c.tm, (Date.now() - c.t) / 1000).toFixed(1) + 's"></i></div>' : '') +
      '<div class="panel wide cq"' + (c.en ? ' dir="ltr"' : '') + '>' + c.q + '</div>' +
      (showOpts ? '<div class="copts"' + (c.en ? ' dir="ltr"' : '') + '>' + O.map(function (o, i) { return '<div class="' + (c.rev ? (i === c.ai ? 'ok' : 'dim') : '') + '"><b>' + 'ABCD'[i] + '</b>' + o + '</div>'; }).join('') + '</div>' : O && !c.rev ? '<p class="soft">🧠 ' + tx('أجب من حفظك — بلا اختيارات!', 'Answer from memory — no options!') + '</p>' : '') +
      (c.rev && (!O || c.x || c.done) ? '<div class="cans ' + (c.done ? (c.res ? 'g' : 'r') : '') + '"' + (c.en ? ' dir="ltr"' : '') + '>' + (c.done ? (c.res ? '🌟 ' : '💡 ') : '✅ ') + (O ? (O[c.ai] || c.ans) : c.ans) + (c.x ? '<small>' + c.x + '</small>' : '') + '</div>' : '') +
      board + '</div>';
  };
  TV.SLIDES.push(['comp', '🏆', ['مسابقات الأطفال', 'Kids\' competitions']]);
})();
