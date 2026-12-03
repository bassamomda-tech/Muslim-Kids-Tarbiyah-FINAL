/* معسكر القادة — الأذان في وقته بصوت الشيخ محمود خليل الحصري، وجدول مواقيت المسجد.
   الأذان يعمل على الأجهزة المفعَّل عليها (التلفاز افتراضيًا) ما دامت صفحة المعسكر مفتوحة.
   الجدول المستورد يُحفظ في state.tt[YYYY-MM-DD] = [فجر، شروق، ظهر، عصر، مغرب، عشاء] فيتزامن على كل الأجهزة. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, L = h.L, N = h.N, esc = h.esc, toast = h.toast;
  function tx(a, e) { return h.lang() ? e : a; }
  var HUSARY = 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/044--.mp3';   // أذان القاهرة — محمود خليل الحصري
  var KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], ALL = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var DUA = ['اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ', 'O Allah, Lord of this perfect call and the prayer to be established, grant Muhammad al-Wasilah and virtue, and raise him to the praised station You promised him (al-Bukhari).'];

  /* ── مواقيت المسجد المتزامنة من masjidbox (مستند عام mosques/{slug} تكتبه دالة mosqueTimes) ── */
  var TOWFIIQ = { slug: 'masjid-at-towfiiq', city: { name: 'Bolton — Masjid At-Towfiiq', lat: 53.5712, lng: -2.4372 }, method: 'ISNA', hanafi: true, offsets: { fajr: -1, dhuhr: 5, asr: 0, maghrib: 3, isha: -3 } };
  try { C.MOSQUE = JSON.parse(localStorage.getItem('camp-mosque')) || null; } catch (e) { C.MOSQUE = null; }
  var mSlug = null, mUnsub = null;
  function watchMosque() {
    var slug = (S.state.family || {}).mosque || null;
    if (slug === mSlug) return; mSlug = slug;
    if (mUnsub) { mUnsub(); mUnsub = null; }
    if (!slug) { C.MOSQUE = null; return; }
    if (C.MOSQUE && C.MOSQUE.slug !== slug) C.MOSQUE = null;
    try {
      if (!window.firebase || !firebase.apps.length) return;
      mUnsub = firebase.firestore().collection('mosques').doc(slug).onSnapshot(function (snap) {
        if (!snap.exists) return; C.MOSQUE = Object.assign({ slug: slug }, snap.data());
        try { localStorage.setItem('camp-mosque', JSON.stringify(C.MOSQUE)); } catch (e) { }
        C.render();
      }, function (e) { console.warn('mosque times', e && e.code); });
    } catch (e) { }
  }
  S.on(watchMosque); setTimeout(watchMosque, 1500);
  A.useTowfiiq = function () {
    S.set(['family', 'mosque'], TOWFIIQ.slug); S.set(['family', 'city'], TOWFIIQ.city); S.set(['family', 'method'], TOWFIIQ.method);
    S.set(['family', 'hanafi'], TOWFIIQ.hanafi); S.set(['family', 'offsets'], TOWFIIQ.offsets); toast('🕌 ✓');
  };
  A.mosqueSrc = function (el) { S.set(['family', 'msrc'], el.dataset.s); toast('🕌 ✓'); };
  A.noMosque = function () { S.set(['family', 'mosque'], null); };

  function cfg() { var a = (S.state.family || {}).adhan || {}; return { on: a.on !== false, p: a.p || { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true }, vol: a.vol == null ? .8 : a.vol }; }
  function devOn() { var v = localStorage.getItem('camp-adhan-dev'); return v === '1' || (v === null && /^#\/tv/.test(location.hash)); }

  /* ── تشغيل الأذان ── */
  var au = new Audio(); au.preload = 'none';
  var box = null, playing = null;
  function overlay(k, blocked) {
    if (!box) { box = document.createElement('div'); box.className = 'adhan-ov'; document.body.appendChild(box); }
    var name = L(C.I18N.prayers[k]);
    box.innerHTML = '<div class="adhan-in"><div style="font-size:4.5rem">🕌</div><h1>' + tx('حان الآن موعد أذان ' + name, 'It is time for the ' + name + ' adhan') + '</h1>' +
      '<p class="soft">' + tx('بصوت الشيخ محمود خليل الحصري', 'In the voice of Shaykh Mahmoud Khalil al-Husary') + '</p>' +
      '<div class="ay adua">' + DUA[0] + '</div><p class="soft" style="font-size:.95rem">' + DUA[1] + '</p>' +
      '<div class="row" style="justify-content:center;margin-top:1rem">' + (blocked ? '<button class="btn gold" data-act="adhanPlay">🔊 ' + tx('اضغط للاستماع', 'Tap to listen') + '</button>' : '') + '<button class="btn ghost" data-act="adhanStop">✕ ' + tx('إغلاق', 'Close') + '</button></div></div>';
    box.style.display = 'flex';
  }
  function play(k, test) {
    playing = k;
    try { window.dispatchEvent(new CustomEvent('camp-adhan')); } catch (e) { }   // يوقف فيديو «شغّل على التلفاز»
    document.querySelectorAll('audio').forEach(function (a) { try { a.pause(); } catch (e) { } });   // نوقف التلاوة أثناء الأذان
    try { speechSynthesis.cancel(); } catch (e) { }
    au.src = HUSARY; au.volume = cfg().vol;
    overlay(k, false);
    au.play().catch(function () { overlay(k, true); });
  }
  au.addEventListener('ended', function () { setTimeout(close, 60000); });     // تبقى دعاء ما بعد الأذان دقيقة
  function close() { var was = playing; playing = null; try { au.pause(); } catch (e) { } if (box) box.style.display = 'none'; if (was) try { window.dispatchEvent(new CustomEvent('camp-adhan-end')); } catch (e) { } }
  A.adhanPlay = function () { au.play().then(function () { overlay(playing || 'dhuhr', false); }, function () { toast('🔇'); }); };
  A.adhanStop = close;
  A.adhanTest = function () { play('dhuhr', true); };

  /* ── المراقبة: كل ١٠ ثوانٍ ننظر هل دخل وقت صلاة ── */
  function tick() {
    var c = cfg(); if (!c.on || !devOn() || !C.times) return;
    var t = C.times(new Date()); if (!t) return;
    var now = Date.now(), dk = C.dkey();
    KEYS.forEach(function (k) {
      var at = t[k]; if (!at || !c.p[k]) return;
      var diff = now - at.getTime(), key = 'camp-adhan-' + dk + '-' + k;
      if (diff >= 0 && diff < 2 * 60e3 && !localStorage.getItem(key)) { localStorage.setItem(key, '1'); play(k); }
    });
  }
  setInterval(tick, 10e3); setTimeout(tick, 3000);

  /* ── استيراد جدول المسجد ── */
  var PRESETS = {
    b6: { n: ['٦ أوقات: فجر، شروق، ظهر، عصر، مغرب، عشاء', '6 times: Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha'], pos: [0, 1, 2, 3, 4, 5] },
    j11: { n: ['١١ وقتًا: فجر، جماعة، شروق، ظهر، جماعة، عصر، جماعة، مغرب، جماعة، عشاء، جماعة', '11 times: Fajr, jamaat, Sunrise, Dhuhr, jamaat, Asr, jamaat, Maghrib, jamaat, Isha, jamaat'], pos: [0, 2, 3, 5, 7, 9] },
    j10: { n: ['١٠ أوقات: فجر، جماعة، شروق، ظهر، جماعة، عصر، جماعة، مغرب، عشاء، جماعة', '10 times: Fajr, jamaat, Sunrise, Dhuhr, jamaat, Asr, jamaat, Maghrib, Isha, jamaat'], pos: [0, 2, 3, 5, 7, 8] },
    j9: { n: ['٩ أوقات: فجر، جماعة، شروق، ظهر، جماعة، عصر، جماعة، مغرب، عشاء', '9 times: Fajr, jamaat, Sunrise, Dhuhr, jamaat, Asr, jamaat, Maghrib, Isha'], pos: [0, 2, 3, 5, 7, 8] }
  };
  function norm(tm, i) {                     // i: ترتيب الصلاة في ALL؛ نحوّل نظام ١٢ ساعة إلى ٢٤
    var m = /(\d{1,2})[:.](\d{2})/.exec(tm); if (!m) return null; var hh = +m[1], mm = +m[2];
    if (i === 2 && hh < 11) hh += 12; if (i >= 3 && hh < 12) hh += 12;
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  }
  function parse(text, y, mo, preset) {
    var P = PRESETS[preset] || PRESETS.b6, out = {}, idx = 0;
    text.split(/\r?\n/).forEach(function (line) {
      var tms = line.match(/\b\d{1,2}[:.]\d{2}\b/g); if (!tms || tms.length < 6) return;
      idx++;
      var rest = line.replace(/\b\d{1,2}[:.]\d{2}\b/g, ' '), dm = /(?:^|\D)(\d{1,2})(?!\d)/.exec(rest), day = dm && +dm[1] >= 1 && +dm[1] <= 31 ? +dm[1] : idx;
      var row = P.pos.map(function (p, i) { return tms[p] ? norm(tms[p], i) : null; });
      if (row.some(function (x) { return !x; })) return;
      var d = new Date(y, mo, day); if (d.getMonth() !== mo) return;
      out[C.dkey(d)] = row;
    });
    return out;
  }
  var preview = null, form = null;
  A.ttPreview = function () {
    var y = +h.val('tt-y'), mo = +h.val('tt-m'), pr = h.val('tt-p'), txt = (document.querySelector('[data-k="tt-txt"]') || {}).value || '';
    form = { y: y, m: mo, p: pr, txt: txt }; preview = parse(txt, y, mo, pr); C.render();
    if (!Object.keys(preview).length) toast(tx('لم أجد صفوفًا صالحة — تأكد من نوع الجدول', 'No valid rows found — check the layout'));
  };
  A.ttSave = function () {
    if (!preview || !Object.keys(preview).length) return;
    S.set(['tt'], Object.assign({}, S.state.tt || {}, preview)); toast('✓ ' + N(Object.keys(preview).length)); preview = null; form = null; C.render();
  };
  A.ttClear = function () { if (confirm(tx('حذف جدول المسجد والعودة إلى الحساب الفلكي؟', 'Delete the mosque timetable and go back to calculated times?'))) S.set(['tt'], {}); };
  A.adhanSave = function () {
    var p = {}; KEYS.forEach(function (k) { p[k] = !!(document.querySelector('[data-k="ad-' + k + '"]') || {}).checked; });
    var ck = function (k) { return !!(document.querySelector('[data-k="' + k + '"]') || {}).checked; };
    S.set(['family', 'adhan'], { on: ck('ad-on'), p: p, vol: +h.val('ad-vol') / 100, remind: ck('ad-rem') });
    S.set(['family', 'night'], ck('ad-night')); S.set(['family', 'morning'], ck('ad-morn'));
    localStorage.setItem('camp-adhan-dev', (document.querySelector('[data-k="ad-dev"]') || {}).checked ? '1' : '0'); toast('✓');
  };

  C.adhanTab = function () {
    var c = cfg(), tt = S.state.tt || {}, days = Object.keys(tt).sort(), today = C.times && C.times(new Date()), now = new Date();
    var months = (h.lang() ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']);
    var chk = function (k, on, label) { return '<label style="display:flex;align-items:center;gap:.4rem;font-weight:800"><input type="checkbox" data-k="' + k + '"' + (on ? ' checked' : '') + ' style="width:auto"> ' + label + '</label>'; };
    var md = C.MOSQUE && C.MOSQUE.days && C.MOSQUE.days[C.dkey()], fm = (S.state.family || {}).mosque;
    var src = days.length ? '🕌 ' + tx('جدول المسجد: ' + N(days.length) + ' يومًا (' + days[0] + ' ← ' + days[days.length - 1] + ')', 'Mosque timetable: ' + days.length + ' days (' + days[0] + ' → ' + days[days.length - 1] + ')') : md ? '🕌 ' + esc(C.MOSQUE.name || fm) + ' — masjidbox · ' + tx('آخر تحديث', 'updated') + ' ' + new Date(C.MOSQUE.updated).toLocaleString(h.lang() ? 'en-GB' : 'ar-EG') : fm ? '🕌 ' + tx('مسجد التوفيق: بانتظار أول مزامنة — نستعمل الآن حسابًا مطابقًا لتوقيته', 'Masjid At-Towfiiq: waiting for the first sync — using a matching calculation meanwhile') : '🧮 ' + tx('محسوبة فلكيًا من المدينة والطريقة في الإعدادات', 'Calculated from the city and method in Settings');
    var iq = md && md.iq ? '<p class="muted" style="margin-top:.4rem">' + tx('الإقامة', 'Iqamah') + ': ' + KEYS.map(function (k) { return md.iq[k] ? L(C.I18N.prayers[k]) + ' <b dir="ltr">' + md.iq[k] + '</b>' : ''; }).filter(Boolean).join(' · ') + (md.jum && md.jum.length ? ' · ' + tx('الجمعة', 'Jumuah') + ' <b dir="ltr">' + md.jum.join(', ') + '</b>' : '') + '</p>' : '';
    var todayRow = today ? '<div class="pray" style="margin-top:.5rem">' + ALL.map(function (k) { return '<div>' + L(C.I18N.prayers[k]) + '<b>' + h.hm(today[k]) + '</b></div>'; }).join('') + '</div>' : '';
    var prev = preview ? '<div class="card" style="margin-top:.7rem"><b>' + tx('معاينة', 'Preview') + ': ' + N(Object.keys(preview).length) + ' ' + tx('يومًا', 'days') + '</b><table style="margin-top:.4rem">' + Object.keys(preview).sort().slice(0, 4).map(function (d) { return '<tr><td>' + d + '</td>' + preview[d].map(function (x) { return '<td dir="ltr">' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table><div class="row" style="margin-top:.6rem"><button class="btn" data-act="ttSave">✓ ' + tx('احفظ الجدول', 'Save timetable') + '</button></div></div>' : '';
    return '<h2>📢 ' + tx('الأذان بصوت الشيخ الحصري', 'Adhan by Shaykh al-Husary') + '</h2><div class="card">' +
      chk('ad-on', c.on, tx('شغّل الأذان في وقت كل صلاة', 'Play the adhan at each prayer time')) +
      '<div class="row" style="gap:1rem;margin:.5rem 0">' + KEYS.map(function (k) { return chk('ad-' + k, c.p[k], L(C.I18N.prayers[k])); }).join('') + '</div>' +
      chk('ad-rem', ((S.state.family || {}).adhan || {}).remind !== false, tx('تذكير على التلفاز قبل كل صلاة بـ١٠ دقائق «استعدوا، الوضوء الآن»', 'A TV reminder 10 minutes before each prayer: «Get ready, time for wudu»')) +
      chk('ad-night', (S.state.family || {}).night !== false, tx('الوضع الليلي: بعد العشاء بساعة (أو ٨:٣٠) تتحوّل الشاشة إلى الشاشة الهادئة', 'Night mode: an hour after Isha (or 8:30pm) the TV switches to the calm screen')) +
      chk('ad-morn', (S.state.family || {}).morning !== false, tx('وضع الصباح في أيام المدرسة من الفجر حتى ٨:٠٠ (الطقس والحقيبة وذكر الصباح)', 'Morning mode on school days from Fajr to 8:00 (weather, bag, morning dhikr)')) +
      chk('ad-dev', devOn(), tx('هذا الجهاز يؤذّن (فعّله على التلفاز أو الجهاز الذي يبقى مفتوحًا في البيت)', 'This device plays the adhan (turn on for the TV or the device that stays open at home)')) +
      '<label style="margin-top:.5rem;display:block">' + tx('مستوى الصوت', 'Volume') + ' <input type="range" min="10" max="100" data-k="ad-vol" value="' + Math.round(c.vol * 100) + '"></label>' +
      '<div class="row" style="margin-top:.7rem"><button class="btn" data-act="adhanSave">' + h.T('save') + '</button><button class="btn ghost" data-act="adhanTest">▶ ' + tx('جرّب الأذان', 'Test the adhan') + '</button></div>' +
      '<p class="muted" style="margin-top:.5rem">' + tx('الأذان يعمل ما دامت صفحة المعسكر مفتوحة والشاشة غير نائمة. على التلفاز اضغط «فعّل الصوت» مرة بعد فتح الصفحة.', 'The adhan plays while the camp page is open and the screen is awake. On the TV, press «Enable sound» once after opening the page.') + '</p></div>' +
      '<h2>🕌 ' + tx('مواقيت المسجد', 'Mosque prayer times') + '</h2><div class="card"><p><b>' + tx('مصدر المواقيت والأذان', 'Source for prayer times and the adhan') + '</b></p><div class="row" style="flex-wrap:wrap;gap:.4rem;margin:.4rem 0 .8rem">' +
        [['zak', tx('🕌 مسجد زكريا الجامع — بولتون', '🕌 Zakariyya Jaame Masjid — Bolton')], ['towfiiq', tx('مسجد التوفيق', 'Masjid At-Towfiiq')], ['calc', tx('🧮 حساب فلكي', '🧮 Calculation')]].map(function (o) { var cur = (S.state.family || {}).msrc || 'zak'; return '<button class="btn sm ' + (cur === o[0] ? 'gold' : 'ghost') + '" data-act="mosqueSrc" data-s="' + o[0] + '">' + (cur === o[0] ? '✓ ' : '') + o[1] + '</button>'; }).join('') + '</div>' +
        (((S.state.family || {}).msrc || 'zak') === 'zak' && C.ZAKARIYYA ? '<p class="muted">' + tx('جدول مسجد زكريا الرسمي لعام ٢٠٢٦ (بداية الوقت + الجماعة). الأذان يُرفع عند بداية الوقت. بعد ٣١ ديسمبر ٢٠٢٦ نستعمل نفس أيام جدول ٢٠٢٦ (فرق دقيقة أو اثنتين) حتى يُضاف جدول ٢٠٢٧.', 'The official Zakariyya Masjid 2026 timetable (start + jamaat). The adhan plays at the start time. After 31 Dec 2026 we reuse the 2026 days (a minute or two off) until the 2027 timetable is added.') + '</p>' : '') + '</div><div class="card"><div class="row" style="margin-bottom:.6rem">' + (fm ? '<span class="pill g">✓ ' + tx('مضبوط على مسجد التوفيق — بولتون', 'Set to Masjid At-Towfiiq, Bolton') + '</span><button class="btn sm ghost" data-act="noMosque">' + tx('إلغاء الربط', 'Unlink') + '</button>' : '<button class="btn gold" data-act="useTowfiiq">🕌 ' + tx('اضبط على مسجد التوفيق — بولتون', 'Use Masjid At-Towfiiq, Bolton') + '</button>') + '</div><p><b>' + tx('المصدر الآن', 'Current source') + ':</b> ' + src + '</p>' + todayRow + iq +
      '<p class="muted" style="margin-top:.6rem">' + tx('لتطابق مسجد التوفيق في بولتون: انسخ جدول الشهر من المسجد (أو من صورته) والصقه هنا، كل يوم في سطر. يكفي أن يحوي السطر رقم اليوم والأوقات.', 'To match Masjid At-Towfiiq in Bolton: copy the month’s timetable from the mosque and paste it here, one day per line. Each line needs the day number and the times.') + '</p>' +
      '<div class="form" style="margin-top:.5rem"><label>' + tx('الشهر', 'Month') + '<select data-k="tt-m">' + months.map(function (m, i) { return '<option value="' + i + '"' + (i === (form ? form.m : now.getMonth()) ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select></label><label>' + tx('السنة', 'Year') + '<input type="number" data-k="tt-y" value="' + (form ? form.y : now.getFullYear()) + '"></label>' +
      '<label>' + tx('شكل الجدول', 'Timetable layout') + '<select data-k="tt-p">' + Object.keys(PRESETS).map(function (k) { return '<option value="' + k + '"' + (form && form.p === k ? ' selected' : '') + '>' + L(PRESETS[k].n) + '</option>'; }).join('') + '</select></label></div>' +
      '<textarea data-k="tt-txt" rows="7" dir="ltr" style="width:100%;margin-top:.5rem;font-family:monospace" placeholder="1  6:12  7:40  12:05  1:55  4:15  5:50\n2  6:13  7:42  12:05  1:54  4:13  5:49">' + esc(form ? form.txt : '') + '</textarea>' +
      '<div class="row" style="margin-top:.6rem"><button class="btn gold" data-act="ttPreview">👁 ' + tx('معاينة', 'Preview') + '</button>' + (days.length ? '<button class="btn ghost" data-act="ttClear">🗑 ' + tx('حذف الجدول', 'Delete timetable') + '</button>' : '') + '</div>' + prev +
      '<p class="muted" style="margin-top:.6rem">' + tx('الأيام التي ليست في الجدول تُحسب فلكيًا تلقائيًا. للحساب: اختر من الإعدادات المدينة «Bolton — Masjid At-Towfiiq» وطريقة الحساب، وعدّل الدقائق إن لزم.', 'Days not in the timetable are calculated automatically. For calculation, choose «Bolton — Masjid At-Towfiiq» in Settings and adjust minutes if needed.') + '</p></div>';
  };
})();
