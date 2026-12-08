/* معسكر القادة — «البرنامج اليومي» للتلفاز.
   الترتيب من الأعلى أولوية: الأذان الخمس ← الأذكار (الصباح قبل الشروق بساعة، المساء قبل المغرب بنصف ساعة، النوم ٩:٣٠)
   ← موجز اليوم (٧:٤٥ و٤:٠٠ و٩:٠٠) ← جدول القنوات الذي يضيفه الأهل ← القناة الافتراضية: قناة القرآن الكريم (الحرم المكي) وقناة السنة النبوية (المسجد النبوي).
   لا تداخل: كل فترة تُزاح تلقائيًا بعد الأذان أو بعد ما قبلها. في الليل (بعد أذكار النوم حتى أذكار الصباح) تهدأ الشاشة. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, TV = C.TV;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast, tx = TV.tx, rm = TV.rm, setR = TV.setR;

  var CH = {   // لكل قناة أكثر من مصدر: يختار الأهل المصدر، وإن تعطّل يوتيوب ينتقل التلفاز وحده للمصدر التالي
    makkah: { n: ['📺 الحرم المكي — قناة القرآن الكريم', '📺 Makkah — Saudi Quran TV'], src: [['YouTube', 'https://www.youtube.com/live/IsJTAdC3-Jw'], ['YouTube (القناة)', 'https://www.youtube.com/channel/UCos52azQNBgW63_9uDJoPDA']] },
    madinah: { n: ['📺 المسجد النبوي — قناة السنة النبوية', '📺 Madinah — Saudi Sunnah TV'], src: [['الأولى — السنة', 'https://aloula.sba.sa/live/sunna'], ['YouTube (القناة)', 'https://www.youtube.com/channel/UCROKYPep-UuODNwyipe6JMw']] }
  };
  function srcs(c) { var x = ((S.state.family || {}).chSrc || {})[c] || {}, list = CH[c].src.slice(); if (x.custom && !/10aUPlTW8wQ/.test(x.custom)) list.unshift([tx('رابطي', 'My link'), x.custom]); return list; }
  var bad = {};   // مصادر تعطّلت مؤخرًا (نصف ساعة)
  function urlFor(c) {
    var x = ((S.state.family || {}).chSrc || {})[c] || {}, list = srcs(c), pick = x.pick != null ? x.pick : 0, now = Date.now();
    for (var i = 0; i < list.length; i++) { var j = (pick + i) % list.length, u = list[j][1]; if (!bad[u] || now - bad[u] > 30 * 60e3) return u; }
    return list[pick % list.length][1];
  }
  var AD = {
    sabah: { n: ['📿 أذكار الصباح — مشاري العفاسي', '📿 Morning adhkar — Mishary Alafasy'], u: 'https://archive.org/download/adhkar-sabah-wa-masa-efassi/AdhkarSabah_Efassi.mp3', d: 20 },
    masaa: { n: ['🌙 أذكار المساء — مشاري العفاسي', '🌙 Evening adhkar — Mishary Alafasy'], u: 'https://archive.org/download/adhkar-sabah-wa-masa-efassi/AdhkarMasa_Efassi.mp3', d: 20 },
    nawm: { n: ['😴 أذكار النوم — مشاري العفاسي', '😴 Bedtime adhkar — Mishary Alafasy'], u: 'https://archive.org/download/Moath_a4_hotmail_20130508_1123/%25D8%25A3%25D8%25B0%25D9%2583%25D8%25A7%25D8%25B1%20%25D8%25A7%25D9%2584%25D9%2586%25D9%2588%25D9%2585%20-%20%25D9%2585%25D8%25B4%25D8%25A7%25D8%25B1%25D9%258A%20%25D8%25A7%25D9%2584%25D9%2585%25D8%25B9%25D9%2581%25D8%25A7%25D8%25B3%25D9%258A.mp3', d: 12 }
  };
  var PR = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], ADHAN_GAP = 8;   // الأذان ودعاؤه ≈ ٨ دقائق
  function cfg() { var f = S.state.family || {}; return { on: f.prog !== false, ch: f.chan || 'alt', adhkar: f.progAdhkar !== false, dyk: f.progDyk !== false }; }
  function at(d, hh, mm) { return +new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh, mm); }

  /* ── فترات اليوم بلا تداخل ── */
  function slots(d) {
    d = d || new Date(); var t = C.times && C.times(d); if (!t) return [];
    var adh = PR.map(function (k) { return +t[k]; }).filter(Boolean), out = [];
    function clear(st, len) {   // نزيح البداية حتى لا يقع أذان داخل الفترة ولا تتداخل مع ما قبلها
      for (var g = 0; g < 6; g++) {
        var en = st + len * 60e3, hit = adh.filter(function (a) { return a + ADHAN_GAP * 60e3 > st && a < en; })[0];
        var ov = out.filter(function (o) { return o.end > st && o.start < en; })[0];
        if (hit) st = hit + ADHAN_GAP * 60e3; else if (ov) st = ov.end + 60e3; else break;
      }
      return st;
    }
    function put(k, st, len, x) { st = clear(st, len); out.push(Object.assign({ k: k, start: st, end: st + len * 60e3 }, x)); }
    if (cfg().adhkar) {
      put('sabah', +t.sunrise - 60 * 60e3, AD.sabah.d, { a: AD.sabah });
      put('masaa', +t.maghrib - 30 * 60e3, AD.masaa.d, { a: AD.masaa });
      put('nawm', at(d, 21, 30), AD.nawm.d, { a: AD.nawm });
    }
    [[7, 45], [16, 0], [21, 0]].forEach(function (b, i) { put('brief', at(d, b[0], b[1]), 10, { i: i }); });
    if (cfg().dyk) [[17, 30], [19, 45]].forEach(function (b) { put('dyk', at(d, b[0], b[1]), 5, {}); });   // «هل تعلم؟» ٥ دقائق مرتين يوميًا
    return out.sort(function (a, b) { return a.start - b.start; });
  }
  function slotNow(n) { n = n || Date.now(); return slots(new Date(n)).filter(function (s) { return n >= s.start && n < s.end; })[0] || null; }
  function dayWindow(d) { var s = slots(d), sb = s.filter(function (x) { return x.k === 'sabah'; })[0], nw = s.filter(function (x) { return x.k === 'nawm'; })[0]; var t = C.times && C.times(d); return [sb ? sb.start : t ? +t.fajr : at(d, 6, 0), nw ? nw.end : at(d, 21, 45)]; }
  function channelFor(n) {   // الحرم بعد أذكار النوم حتى الفجر ← السنة حتى العصر ← الحرم حتى العشاء ← السنة حتى أذكار النوم
    var c = cfg().ch; if (c === 'off') return null; if (c === 'makkah' || c === 'madinah') return c;
    var d = new Date(n), t = C.times && C.times(d); if (!t) return 'makkah';
    var nw = slots(d).filter(function (x) { return x.k === 'nawm'; })[0], night = nw ? nw.end : +new Date(d.getFullYear(), d.getMonth(), d.getDate(), 21, 45);
    if (n >= night || n < +t.fajr) return 'makkah';
    if (n < +t.asr) return 'madinah';
    if (n < +t.isha) return 'makkah';
    return 'madinah';
  }

  C.program = { slots: slots, now: slotNow, busy: function () { var s = slotNow(); return !!(s && cfg().on); } };

  /* ── على التلفاز: يدير «شغّل على التلفاز» حسب البرنامج ── */
  var adhanOn = false;
  window.addEventListener('camp-adhan', function () { adhanOn = true; });
  window.addEventListener('camp-adhan-end', function () { adhanOn = false; setTimeout(tick, 1500); });
  window.addEventListener('camp-media-error', function () {
    var m = rm().media || {}; if (!m.prog || m.prog.indexOf('ch:') !== 0 || !m.u) return;
    bad[m.u] = Date.now(); setTimeout(tick, 1500);
  });
  function manual(m) { return !!(m && m.t && !m.prog && !m.sched); }
  function tick() {
    if (!TV.onTV() || !S.user || S.sync !== 'on' || !cfg().on || adhanOn) return;
    var F = window.fully; try { if (F && typeof F.isInForeground === 'function' && !F.isInForeground()) return; } catch (x) { }   // تطبيق آخر مفتوح (يوتيوب…): لا نغيّر شيئًا
    var n = Date.now(), r = rm(), m = r.media || {}, s = slotNow(n), win = dayWindow(new Date(n));
    if (r.v === 'media' && manual(m)) return;                                    // ما شغّله الأب بنفسه يبقى
    if (r.v === 'comp' && r.comp && r.comp.t && n - r.comp.t < 60 * 60e3) return;   // المسابقة شغّالة: تبقى ساعة بعد آخر سؤال
    if (r.v && r.v !== 'media' && r.v !== 'home' && r.at && n - r.at < 30 * 60e3) return;   // شريحة اختارها الأب (صور الأسرة مثلًا) تبقى نصف ساعة
    var want = null;
    if (s && s.k !== 'brief' && s.k !== 'dyk') want = { key: 'ad:' + s.k + '@' + C.dkey(), u: s.a.u, n: L(s.a.n) };
    else if (s) want = 'brief';   // موجز اليوم أو «هل تعلم؟»: شريحة على الشاشة
    else if (m.sched) return;                                                     // جدول القنوات الذي أضافه الأهل
    else { var c = channelFor(n); if (c) { var u = urlFor(c); want = { key: 'ch:' + c + ':' + u, u: u, n: L(CH[c].n) }; } }   // القناة ليلًا ونهارًا بين الفقرات
    var put = function (k, v) { S.set(['remote', k], v); };   // كتابة التلفاز نفسه لا تُحسب «لمسة من الهاتف»
    if (want && want !== 'brief') { if (r.v !== 'media' || m.prog !== want.key) { put('media', { u: want.u, n: want.n, loop: false, t: n, prog: want.key }); put('v', 'media'); } }
    else if (m.prog && r.v === 'media') { put('media', {}); put('v', 'home'); }  // موجز اليوم أو الليل: نوقف البرنامج
  }
  setInterval(tick, 20e3); setTimeout(tick, 6000);

  /* ── الريموت ── */
  var DAYN = { sabah: ['📿 أذكار الصباح', '📿 Morning adhkar'], masaa: ['🌙 أذكار المساء', '🌙 Evening adhkar'], nawm: ['😴 أذكار النوم', '😴 Bedtime adhkar'], brief: ['📝 موجز اليوم + تنبيه صوتي لكل طفل', '📝 Daily briefing + a voice note for each child'], dyk: ['💡 هل تعلم؟', '💡 Did you know?'] };
  var baseCtx = TV.CTX.media;
  TV.CTX.media = function (r) {
    var c = cfg(), t = C.times && C.times(new Date()), sl = slots(new Date());
    var rows = [];
    PR.forEach(function (k) { if (t && t[k]) rows.push([+t[k], '📢 ' + tx('أذان', 'Adhan') + ' ' + L(C.I18N.prayers[k]) + ' — ' + tx('يتقدّم على كل شيء', 'overrides everything')]); });
    sl.forEach(function (s) { rows.push([s.start, L(DAYN[s.k]) + ' (' + N(Math.round((s.end - s.start) / 60e3)) + ' ' + tx('د', 'min') + ')']); });
    rows.sort(function (a, b) { return a[0] - b[0]; });
    var html = '<h2>🗓️ ' + tx('البرنامج اليومي للتلفاز', 'The TV daily program') + '</h2><div class="card">' +
      '<label style="display:flex;gap:.4rem;align-items:center;font-weight:800"><input type="checkbox" data-pg="on" style="width:auto"' + (c.on ? ' checked' : '') + '> ' + tx('شغّل البرنامج اليومي تلقائيًا', 'Run the daily program automatically') + '</label>' +
      '<label style="display:flex;gap:.4rem;align-items:center;font-weight:800;margin-top:.3rem"><input type="checkbox" data-pg="adhkar" style="width:auto"' + (c.adhkar ? ' checked' : '') + '> ' + tx('الأذكار: الصباح قبل الشروق بساعة، المساء قبل المغرب بنصف ساعة، النوم ٩:٣٠', 'Adhkar: morning an hour before sunrise, evening half an hour before Maghrib, bedtime at 9:30') + '</label>' +
      '<label style="display:flex;gap:.4rem;align-items:center;font-weight:800;margin-top:.3rem"><input type="checkbox" data-pg="dyk" style="width:auto"' + (c.dyk ? ' checked' : '') + '> ' + tx('«هل تعلم؟» ٥:٣٠ و٧:٤٥ مساءً (٥ دقائق)', '«Did you know?» at 5:30 and 7:45pm (5 minutes)') + '</label>' +
      '<label style="display:flex;gap:.4rem;align-items:center;font-weight:800;margin-top:.3rem"><input type="checkbox" data-pg="voice" style="width:auto"' + ((S.state.family || {}).kidVoice !== false ? ' checked' : '') + '> ' + tx('تنبيه صوتي لكل طفل باسمه في كل موجز (نحبك + واجباتك)', 'A spoken note for each child by name at every briefing (we love you + your tasks)') + '</label>' +
      '<div class="row" style="margin-top:.4rem"><button class="btn sm ghost" data-act="pgSay">🔊 ' + tx('جرّب التنبيه الصوتي الآن على التلفاز', 'Try the spoken note on the TV now') + '</button></div>' +
      ['makkah', 'madinah'].map(function (c) { var x = ((S.state.family || {}).chSrc || {})[c] || {}, l = srcs(c), pk = x.pick || 0;
        return '<p style="margin-top:.5rem"><b>' + esc(L(CH[c].n)) + ' — ' + tx('المصدر', 'source') + '</b></p><div class="row" style="flex-wrap:wrap;gap:.3rem">' + l.map(function (o, i) { return '<button class="btn sm ' + (i === pk ? 'gold' : 'ghost') + '" data-act="pgSrc" data-c="' + c + '" data-i="' + i + '">' + (i === pk ? '✓ ' : '') + esc(o[0]) + '</button>'; }).join('') + '</div>' +
          '<div class="row" style="gap:.3rem;margin-top:.3rem"><input type="url" dir="ltr" data-k="pg-u-' + c + '" placeholder="https://…" value="' + esc(x.custom || '') + '" style="flex:1"><button class="btn sm ghost" data-act="pgSrcAdd" data-c="' + c + '">＋ ' + tx('رابط آخر', 'Other link') + '</button></div>'; }).join('') +
      '<p class="muted" style="margin-top:.3rem">' + tx('إن توقّف بث يوتيوب ينتقل التلفاز وحده للمصدر التالي. «الأولى» صفحة البث الرسمية للهيئة السعودية — قد تحتاج ضغطة تشغيل أول مرة.', 'If the YouTube stream stops, the TV moves to the next source by itself. «Al Aoula» is the Saudi broadcaster\'s official live page — it may need one tap to play the first time.') + '</p>' +
      '<p style="margin-top:.5rem"><b>' + tx('القناة بين الفقرات', 'Channel between segments') + '</b></p><div class="seg">' + [['alt', tx('الحرم والسنة بالتناوب', 'Makkah and Madinah in turn')], ['makkah', tx('الحرم المكي', 'Makkah')], ['madinah', tx('المسجد النبوي', 'Madinah')], ['off', tx('بلا قناة', 'No channel')]].map(function (o) { return '<button class="' + (c.ch === o[0] ? 'on' : '') + '" data-act="pgCh" data-c="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>' +
      '<p style="margin-top:.6rem"><b>' + tx('برنامج اليوم (بلا تداخل)', 'Today\'s program (no overlaps)') + '</b></p>' + rows.map(function (x) { return '<div class="rtnx" style="color:var(--ink)"><b style="color:var(--night)">' + h.hm(new Date(x[0])) + '</b> · ' + esc(x[1]) + '</div>'; }).join('') +
      '<p class="muted" style="margin-top:.4rem">' + tx('بين الفقرات: الحرم المكي بعد أذكار النوم حتى الفجر، ثم السنة النبوية حتى العصر، ثم الحرم حتى العشاء، ثم السنة حتى أذكار النوم. ما تشغّله أنت من الريموت يبقى ساعتين (والأذان يوقفه ثم يكمله).', 'Between segments: Makkah after the bedtime adhkar until Fajr, then Madinah until Asr, then Makkah until Isha, then Madinah until the bedtime adhkar. Anything you play from the remote stays for two hours (the adhan pauses it, then it continues).') + '</p></div>';
    return html + (baseCtx ? baseCtx(r) : '');
  };
  A.pgSay = function () { S.set(['remote', 'say2'], Date.now()); toast('🔊 ✓'); };
  var lastSay = 0; S.on(function () { var t = (rm().say2 || 0); if (TV.onTV() && t > lastSay && Date.now() - t < 60e3) { lastSay = t; if (C.sayKids) C.sayKids(); } else if (!lastSay) lastSay = t; });
  A.pgSrc = function (el) { S.set(['family', 'chSrc', el.dataset.c, 'pick'], +el.dataset.i); bad = {}; toast('✓'); setTimeout(tick, 500); };
  A.pgSrcAdd = function (el) { var c = el.dataset.c, u = h.val('pg-u-' + c); if (!/^https?:\/\//.test(u)) return toast(tx('الصق رابطًا يبدأ بـ https', 'Paste a link starting with https')); S.set(['family', 'chSrc', c], { custom: u, pick: 0 }); bad = {}; toast('✓'); setTimeout(tick, 500); };
  A.pgCh = function (el) { S.set(['family', 'chan'], el.dataset.c); toast('✓'); setTimeout(tick, 500); };
  document.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.pg; if (!k) return;
    if (k === 'on') S.set(['family', 'prog'], e.target.checked);
    if (k === 'adhkar') S.set(['family', 'progAdhkar'], e.target.checked);
    if (k === 'dyk') S.set(['family', 'progDyk'], e.target.checked);
    if (k === 'voice') S.set(['family', 'kidVoice'], e.target.checked);
    toast('✓');
  });
})();
