/* معسكر القادة — «شغّل على التلفاز»: ريموت كامل من الهاتف ومن أي مكان.
   • يوتيوب (فيديو أو قائمة) وأي رابط فيديو أو صوت يُعرض على شاشة التلفاز نفسها، مع تشغيل/إيقاف/صوت/كتم.
   • قائمة مفضّلة للأسرة (تلاوات، أناشيد، دروس…) تُشغَّل بلمسة.
   • إن كان التلفاز يعمل بـ Fully Kiosk مع «JavaScript Interface»: فتح تطبيقات التلفاز (يوتيوب، نتفليكس…)، صوت النظام، إطفاء الشاشة وتشغيلها.
   الأوامر تمرّ عبر حساب الأسرة (state.remote.media / state.remote.mc) فتعمل من البيت أو من خارجه. */
(function () {
  'use strict';
  var C = window.CAMP, S = C.S, A = C.actions, h = C.h, TV = C.TV;
  var L = h.L, N = h.N, esc = h.esc, toast = h.toast, tx = TV.tx, rm = TV.rm, setR = TV.setR;
  var FULLY = function () { return window.fully && typeof window.fully.startApplication === 'function' ? window.fully : null; };

  /* ما شغّله الأب من الهاتف يبقى بلا حدّ زمني حتى ينتهي أو يضغط «إنهاء» — الأذان وحده يوقفه مؤقتًا */
  TV.watching = function () { var r = rm(), m = r.media; return !!(TV.onTV() && r.v === 'media' && m && m.t && !m.prog && !m.sched); };
  var endT = null;
  function ended() {   // انتهى المقطع (وليس تكرارًا): نعود للشاشة فيكمل البرنامج
    var m = rm().media || {}; if (!TV.watching() || m.loop) return;
    clearTimeout(endT); endT = setTimeout(function () { if (TV.watching() && (rm().media || {}).t === m.t) { S.set(['remote', 'media'], {}); S.set(['remote', 'v'], 'home'); } }, 6000);
  }

  /* ── تحليل الروابط ── */
  function parse(u) {
    u = String(u || '').trim(); if (!u) return null;
    if (/\s/.test(u)) { var many = u.split(/\s+/).filter(function (x) { return /\.(mp3|m4a|aac|ogg|wav)(\?|$)/i.test(x); }); if (many.length > 1) return { k: 'audio', src: many[0], list: many }; }
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    var m, list = (/[?&]list=([\w-]+)/.exec(u) || [])[1];
    if ((m = /youtu\.be\/([\w-]{11})/.exec(u)) || (m = /[?&]v=([\w-]{11})/.exec(u)) || (m = /youtube\.com\/(?:shorts|live|embed)\/([\w-]{11})/.exec(u))) return { k: 'yt', id: m[1], list: list || '' };
    if (list && /youtube\.com/.test(u)) return { k: 'yt', id: '', list: list };
    if ((m = /youtube\.com\/channel\/(UC[\w-]{22})/.exec(u))) return { k: 'yt', id: '', list: '', ch: m[1] };   // قناة: يعرض بثّها المباشر الحالي دائمًا
    if (/\.(mp3|m4a|aac|ogg|wav)(\?|$)/i.test(u)) return { k: 'audio', src: u };
    if (/\.(mp4|webm|m3u8|mov|m4v)(\?|$)/i.test(u)) return { k: 'video', src: u };
    return { k: 'page', src: u };
  }

  /* ══════════ على التلفاز ══════════ */
  var box = null, cur = '', lastMc = 0;
  function ensureBox() { if (!box) { box = document.createElement('div'); box.id = 'tvmedia'; document.body.appendChild(box); } return box; }
  function ytCmd(func, args) { var f = box && box.querySelector('iframe.yt'); if (f && f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); }
  function mediaEl() { return box && box.querySelector('video,audio'); }
  function syncMedia() {
    var on = TV.onTV(), r = rm(), m = r.media, show = on && r.v === 'media' && m && m.t;
    if (!show) { if (box && cur) { box.innerHTML = ''; box.style.display = 'none'; cur = ''; } return; }
    var key = m.t + '|' + (m.u || '');
    if (key === cur) return;                                   // نفس المقطع: لا نعيد التحميل
    cur = key; var p = parse(m.u), b = ensureBox(), html = '';
    if (!p) { b.style.display = 'none'; return; }
    if (p.k === 'yt') {
      var q = 'autoplay=1&rel=0&playsinline=1&enablejsapi=1&modestbranding=1' + (p.list ? '&list=' + p.list : '') + (p.id && m.loop ? '&loop=1&playlist=' + p.id : '');
      var src = p.ch ? 'https://www.youtube.com/embed/live_stream?channel=' + p.ch + '&' + q : 'https://www.youtube-nocookie.com/embed/' + (p.id || 'videoseries') + '?' + q;
      html = '<iframe class="yt" src="' + src + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
    } else if (p.k === 'video') html = '<video src="' + esc(p.src) + '" autoplay controls playsinline' + (m.loop ? ' loop' : '') + '></video>';
    else if (p.k === 'audio') html = '<div class="aud"><div style="font-size:6rem">🎧</div><h1>' + esc(m.n || tx('يُشغَّل الآن', 'Now playing')) + '</h1>' + (p.list ? '<p class="soft" id="aud-i"></p>' : '') + '<audio src="' + esc(p.src) + '" autoplay controls' + (m.loop && !p.list ? ' loop' : '') + '></audio></div>';
    else if (/aloula\.sba\.sa\/live/.test(p.src)) html = '<iframe class="pg alo" src="' + esc(p.src) + '" allow="autoplay; fullscreen"></iframe>';   // صفحة الأولى: نخفي شريطها العلوي ليظهر البث وحده
    else html = '<iframe class="pg" src="' + esc(p.src) + '" allow="autoplay; fullscreen"></iframe><div class="pgnote">' + tx('إن ظهرت الصفحة فارغة فالموقع يمنع العرض داخل صفحة أخرى — استعمل رابط يوتيوب أو رابط ملف فيديو', 'If this page is blank, the site blocks embedding — use a YouTube link or a direct video link') + '</div>';
    b.innerHTML = html + (m.n ? '<div class="mcap">▶ ' + esc(m.n) + '</div>' : '');
    b.style.display = 'block';
    if (p.list) {   // قائمة ملفات صوتية: تُشغَّل واحدًا بعد الآخر
      var au = b.querySelector('audio'), ix = 0, lab = b.querySelector('#aud-i');
      var showIx = function () { if (lab) lab.textContent = N(ix + 1) + ' / ' + N(p.list.length) + ' — ' + decodeURIComponent(p.list[ix].split('/').pop()).replace(/\.mp3$/i, ''); };
      showIx(); au.addEventListener('ended', function () { ix++; if (ix >= p.list.length) { if (!m.loop) return; ix = 0; } au.src = p.list[ix]; au.play().catch(function () { }); showIx(); });
    }
    setTimeout(function () { ytCmd('setVolume', [r.vol == null ? 80 : r.vol]); }, 2500);
    setTimeout(function () { var f = b.querySelector('iframe.yt'); if (f && f.contentWindow) try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); } catch (x) { } }, 1500);
  }
  function runCmd() {
    if (!TV.onTV()) return; var c = rm().mc; if (!c || !c.t || c.t <= lastMc) return;
    var stale = !lastMc && Date.now() - c.t > 60e3; lastMc = c.t; if (stale) return;   // أمر قديم عند فتح الصفحة: نتجاهله
    var el = mediaEl(), f = FULLY(), vol = rm().vol == null ? 80 : rm().vol;
    switch (c.c) {
      case 'play': ytCmd('playVideo'); if (el) el.play().catch(function () { }); break;
      case 'pause': ytCmd('pauseVideo'); if (el) el.pause(); break;
      case 'vol': ytCmd('unMute'); ytCmd('setVolume', [vol]); if (el) { el.muted = false; el.volume = vol / 100; } break;
      case 'mute': ytCmd('mute'); if (el) el.muted = true; break;
      case 'next': ytCmd('nextVideo'); break;
      case 'prev': ytCmd('previousVideo'); break;
      case 'seek': if (el) el.currentTime = Math.max(0, el.currentTime + (+c.a || 0)); break;   // يوتيوب: التقديم من شاشة التلفاز نفسها
      case 'app': if (f) try { f.startApplication(c.a); } catch (e) { } break;
      case 'sysvol': if (f && f.setAudioVolume) try { f.setAudioVolume(Math.max(0, Math.min(100, +c.a)), 3); } catch (e) { }
        ytCmd('unMute'); ytCmd('setVolume', [vol]); if (el) { el.muted = false; el.volume = vol / 100; } break;   // + و −: صوت التلفاز والفيديو معًا
      case 'screenOff': if (f && f.turnScreenOff) try { f.turnScreenOff(true); } catch (e) { } break;
      case 'screenOn': if (f && f.turnScreenOn) try { f.turnScreenOn(); } catch (e) { } break;
      case 'reload': location.reload(); break;
    }
  }

  /* تعطّل مشغّل يوتيوب (البث انتهى أو ممنوع داخل الصفحات) أو ملف الفيديو: نخبر البرنامج ليجرّب مصدرًا آخر */
  window.addEventListener('message', function (e) {
    if (!/youtube(-nocookie)?\.com$/.test((e.origin || '').replace(/^https?:\/\/(www\.)?/, ''))) return;
    var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    if (d && d.event === 'onStateChange') { if (d.info === 0) ended(); else clearTimeout(endT); }   // قائمة: ينتقل للتالي فيُلغى الإنهاء
    if (d && d.event === 'onError') try { window.dispatchEvent(new CustomEvent('camp-media-error', { detail: d.info })); } catch (x) { }
  });
  document.addEventListener('error', function (e) { if (e.target && /^(VIDEO|AUDIO)$/.test(e.target.tagName) && e.target.closest && e.target.closest('#tvmedia')) try { window.dispatchEvent(new CustomEvent('camp-media-error')); } catch (x) { } }, true);
  document.addEventListener('ended', function (e) { if (e.target && e.target.closest && e.target.closest('#tvmedia') && !e.target.loop && !(parse((rm().media || {}).u) || {}).list) ended(); }, true);
  S.on(function () { syncMedia(); runCmd(); });
  window.addEventListener('hashchange', syncMedia);
  window.addEventListener('camp-adhan', function () { ytCmd('pauseVideo'); var el = mediaEl(); if (el) el.pause(); });
  window.addEventListener('camp-adhan-end', function () { ytCmd('playVideo'); var el = mediaEl(); if (el) el.play().catch(function () { }); });   // بعد الأذان يكمل   // الأذان يوقف المقطع
  /* التلفاز يخبر الهاتف هل Fully متاح */
  setTimeout(function () { if (TV.onTV() && S.user && S.sync === 'on') { var has = !!FULLY(); if ((S.state.tvcaps || {}).fully !== has) S.set(['tvcaps'], { fully: has, t: Date.now() }); } }, 15000);


  /* ══════════ جدول القنوات: في أوقات محددة يتحوّل التلفاز وحده إلى بثّ أو درس (مكة، المدينة، درس…) ثم يعود ══════════ */
  function scheds() { var x = S.state.sched || {}; return Object.keys(x).map(function (id) { return Object.assign({ id: id }, x[id]); }).sort(function (a, b) { return String(a.rel ? PR.indexOf(a.rel) : a.at).localeCompare(String(b.rel ? PR.indexOf(b.rel) : b.at)); }); }
  function prName(k) { return L((C.I18N.prayers || {})[k] || [k, k]); }
  function whenOf(e) { return e.rel ? tx('بعد', 'After') + ' ' + prName(e.rel) + (+e.off ? ' +' + N(e.off) + ' ' + tx('د', 'min') : '') : esc(e.at); }
  var PR = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  function winOf(e, now) {
    var st = new Date(now);
    if (e.rel) {   // بعد صلاة: الفجر + ١٥ دقيقة مثلًا — يتبع مواقيت المسجد كل يوم
      var t = C.times && C.times(st), at = t && t[e.rel]; if (!at) return null;
      st = new Date(+at + (+e.off || 0) * 60e3);
    } else { var hm = String(e.at || '').split(':'); st.setHours(+hm[0] || 0, +hm[1] || 0, 0, 0); }
    var en = st.getTime() + (+e.dur || 60) * 60e3;
    if (now < st.getTime() && !e.rel) { st.setDate(st.getDate() - 1); en = st.getTime() + (+e.dur || 60) * 60e3; }   // بثّ بدأ أمس وما زال (بعد منتصف الليل)
    var days = String(e.days == null ? '0123456' : e.days);
    if (days.indexOf(String(st.getDay())) < 0) return null;
    return now >= st.getTime() && now < en ? { key: e.id + '@' + C.dkey(st), end: en } : null;
  }
  function schedTick() {
    if (!TV.onTV() || !S.user || S.sync !== 'on') return;
    if (C.program && C.program.busy()) return;   // الأذكار وموجز اليوم لها الأولوية
    var now = Date.now(), r = rm(), m = r.media || {}, act = null;
    scheds().forEach(function (e) { if (!act && e.on !== false && parse(e.u)) { var w = winOf(e, now); if (w) act = { e: e, w: w }; } });
    if (m.sched && (!act || act.w.key !== m.sched)) {           // انتهى وقت البثّ المجدول: نعود للشاشة
      if (r.v === 'media') { S.set(['remote', 'media'], {}); S.set(['remote', 'v'], 'home'); }
      return;
    }
    if (!act) return;
    var k = 'camp-sch-' + act.w.key; try { if (localStorage.getItem(k)) return; } catch (x) { }
    if (r.v === 'media' && m.t && !m.sched && !m.prog) return;   // ما يشغّله الأب بنفسه لا يقاطعه الجدول (حتى ٣ ساعات أو حتى يضغط «إنهاء»)
    var F = window.fully; try { if (F && typeof F.isInForeground === 'function' && !F.isInForeground()) return; } catch (x) { }
    try { localStorage.setItem(k, '1'); } catch (x) { }
    S.set(['remote', 'media'], { u: act.e.u, n: '⏰ ' + (act.e.n || ''), loop: false, t: now, sched: act.w.key }); S.set(['remote', 'v'], 'media');
  }
  setInterval(schedTick, 20e3); setTimeout(schedTick, 8000);

  /* شريحة «مشغّل التلفاز»: خلفية هادئة تحت الفيديو */
  TV.SL.media = function () { var m = rm().media; return '<div class="show"><div style="font-size:6rem">📺</div><h1 class="huge">' + (m && m.n ? esc(m.n) : tx('مشغّل التلفاز', 'TV player')) + '</h1><p class="soft">' + tx('اختر ما تريد تشغيله من الريموت على الهاتف', 'Choose what to play from the phone remote') + '</p></div>'; };
  var homeAt = TV.SLIDES.map(function (s) { return s[0]; }).indexOf('home');
  TV.SLIDES.splice(homeAt + 1, 0, ['media', '▶️', ['شغّل على التلفاز', 'Play on TV']]);

  /* ══════════ الريموت (الهاتف) ══════════ */
  var APPS = [['com.google.android.youtube.tv', '▶️', 'YouTube'], ['com.google.android.youtube.tvkids', '🧒', 'YouTube Kids'], ['com.netflix.ninja', '🎬', 'Netflix'], ['com.amazon.amazonvideo.livingroom', '📦', 'Prime Video'], ['com.disney.disneyplus', '🏰', 'Disney+'], ['uk.co.bbc.iplayer', '📺', 'BBC iPlayer'], ['com.spotify.tv.android', '🎵', 'Spotify'], ['com.android.tv.settings', '⚙️', tx('الإعدادات', 'Settings')]];
  function favs() { var f = S.state.fav || {}; return Object.keys(f).map(function (id) { return Object.assign({ id: id }, f[id]); }).sort(function (a, b) { return (a.t || 0) - (b.t || 0); }); }
  var draft = { u: '', n: '', loop: false };              // ما يكتبه الأب يبقى بعد تحديث الصفحة
  document.addEventListener('input', function (e) { var k = e.target.dataset && e.target.dataset.k; if (k === 'md-u') draft.u = e.target.value; if (k === 'md-n') draft.n = e.target.value; });
  document.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.k === 'md-loop') draft.loop = e.target.checked; });
  function mc(c, a) { setR('mc', { c: c, a: a == null ? null : a, t: Date.now() }); }
  TV.CTX.media = function (r) {
    var m = r.media || {}, vol = r.vol == null ? 80 : r.vol, caps = S.state.tvcaps || {}, fv = favs();
    var html = '<div class="card"><div class="form"><label>' + tx('رابط يوتيوب أو رابط فيديو/صوت', 'YouTube link or a video/audio link') + '<input type="url" data-k="md-u" dir="ltr" placeholder="https://youtu.be/…" value="' + esc(draft.u) + '"></label><label>' + tx('اسم (اختياري)', 'Name (optional)') + '<input type="text" data-k="md-n" maxlength="60" value="' + esc(draft.n) + '"></label></div>' +
      '<label style="display:flex;gap:.4rem;align-items:center;margin-top:.4rem;font-weight:800"><input type="checkbox" data-k="md-loop" style="width:auto"' + (draft.loop ? ' checked' : '') + '> ' + tx('تكرار', 'Loop') + '</label>' +
      '<div class="row" style="justify-content:center;margin-top:.6rem"><button class="btn gold" data-act="mdPlay">▶ ' + tx('شغّل على التلفاز', 'Play on the TV') + '</button><button class="btn ghost" data-act="mdFav">⭐ ' + tx('احفظ في المفضّلة', 'Save to favourites') + '</button></div>' +
      '<p class="muted" style="margin-top:.4rem">' + tx('من تطبيق يوتيوب على هاتفك: «مشاركة» ← «نسخ الرابط» ثم الصقه هنا.', 'In the YouTube app on your phone: Share → Copy link, then paste it here.') + '</p></div>';
    if (m.t) html += '<h2>🎛️ ' + tx('التحكّم', 'Controls') + (m.n ? ' — ' + esc(m.n) : '') + '</h2><div class="card"><div class="rgrid">' +
      [['prev', '⏮', tx('السابق', 'Prev')], ['seekB', '⏪', '-10s'], ['play', '▶', tx('تشغيل', 'Play')], ['pause', '⏸', tx('إيقاف مؤقت', 'Pause')], ['seekF', '⏩', '+10s'], ['next', '⏭', tx('التالي', 'Next')], ['mute', '🔇', tx('كتم', 'Mute')], ['stop', '⏹', tx('إنهاء', 'Stop')]].map(function (b) { return '<button class="rbtn" data-act="mdCmd" data-c="' + b[0] + '"><b>' + b[1] + '</b>' + b[2] + '</button>'; }).join('') +
      '</div><label style="display:block;margin-top:.7rem;font-weight:800">🔊 ' + tx('صوت المقطع', 'Video volume') + ' <span id="md-vv">' + N(vol) + '</span><input type="range" min="0" max="100" step="5" data-chg="mdVol" value="' + vol + '"></label></div>';
    html += '<h2>⭐ ' + tx('مفضّلة الأسرة', 'Family favourites') + '</h2>' + (fv.length ? '<div class="card">' + fv.map(function (x) { return '<div class="row" style="border-bottom:1px dashed var(--line);padding:.35rem 0"><b style="flex:1">' + esc(x.n || x.u) + '</b><button class="btn sm gold" data-act="mdFavPlay" data-id="' + x.id + '">▶</button><button class="btn sm ghost" data-act="mdFavDel" data-id="' + x.id + '">🗑</button></div>'; }).join('') + '</div>' : '<p class="muted">' + tx('احفظ تلاواتكم وأناشيدكم ودروسكم المفضّلة لتشغّلها بلمسة.', 'Save your favourite recitations, nasheeds and lessons to play them in one tap.') + '</p>');

    html += '<h2>✨ ' + tx('جاهز وبدون إعلانات', 'Ready and ad-free') + '</h2><div class="card">' + READY.map(function (x, i) { return '<div class="row" style="border-bottom:1px dashed var(--line);padding:.35rem 0"><b style="flex:1">' + esc(L(x.n)) + '</b><button class="btn sm gold" data-act="rdPlay" data-i="' + i + '">▶</button><button class="btn sm ghost" data-act="rdSched" data-i="' + i + '">⏰ ' + tx('أضف للجدول', 'Schedule') + '</button></div>'; }).join('') + '</div>';
    var sc = scheds(), DN = [['أحد', 'Sun'], ['اثنين', 'Mon'], ['ثلاثاء', 'Tue'], ['أربعاء', 'Wed'], ['خميس', 'Thu'], ['جمعة', 'Fri'], ['سبت', 'Sat']];
    html += '<h2>⏰ ' + tx('جدول القنوات والدروس', 'Channel and lesson schedule') + '</h2><div class="card"><p class="muted">' + tx('في الوقت المحدد يتحوّل التلفاز وحده إلى البثّ أو الدرس، ثم يعود للشاشة بعد المدة. الأذان يوقفه وقت الصلاة.', 'At the set time the TV switches by itself to the stream or lesson, then returns to the display after the duration. The adhan pauses it at prayer time.') + '</p>' +
      (sc.length ? sc.map(function (e) { return '<div class="row" style="border-bottom:1px dashed var(--line);padding:.35rem 0;opacity:' + (e.on === false ? '.45' : '1') + '"><b style="flex:1">🕒 ' + whenOf(e) + ' · ' + N(e.dur || 60) + ' ' + tx('د', 'min') + ' — ' + esc(e.n || e.u) + '<br><small class="muted">' + (String(e.days == null ? '0123456' : e.days).length === 7 ? tx('كل يوم', 'Every day') : String(e.days).split('').map(function (d) { return L(DN[+d]); }).join('، ')) + '</small></b><button class="btn sm gold" data-act="scNow" data-id="' + e.id + '">▶</button><button class="btn sm ghost" data-act="scEdit" data-id="' + e.id + '">✏️</button><button class="btn sm ghost" data-act="scTog" data-id="' + e.id + '">' + (e.on === false ? '⏸' : '✅') + '</button><button class="btn sm ghost" data-act="scDel" data-id="' + e.id + '">🗑</button></div>'; }).join('') : '') +
      (sdraft.id ? '<p class="pill" style="margin-top:.6rem">✏️ ' + tx('تعديل', 'Editing') + ': ' + esc(sdraft.n || '') + '</p>' : '') + '<div class="form" style="margin-top:.6rem"><label>' + tx('الاسم', 'Name') + '<input type="text" data-k="sc-n" maxlength="50" value="' + esc(sdraft.n || '') + '" placeholder="' + tx('بثّ الحرم المكي', 'Makkah live') + '"></label><label>' + tx('الرابط (بثّ مباشر أو فيديو أو قناة)', 'Link (live stream, video or channel)') + '<input type="url" data-k="sc-u" dir="ltr" value="' + esc(sdraft.u || '') + '" placeholder="https://youtube.com/live/…"></label>' +
      (fv.length ? '<label>' + tx('أو من المفضّلة', 'Or from favourites') + '<select data-k="sc-fav"><option value="">—</option>' + fv.map(function (x) { return '<option value="' + x.id + '">' + esc(x.n || x.u) + '</option>'; }).join('') + '</select></label>' : '') +
      '<label>' + tx('يبدأ', 'Starts') + '<select data-k="sc-rel"><option value="">' + tx('في ساعة محددة ⬇️', 'At a set time ⬇️') + '</option>' + PR.map(function (k) { return '<option value="' + k + '"' + (sdraft.rel === k ? ' selected' : '') + '>' + tx('بعد', 'After') + ' ' + prName(k) + '</option>'; }).join('') + '</select></label>' +
      '<label>' + tx('الساعة (للوقت المحدد)', 'Time (for a set time)') + '<input type="time" data-k="sc-at" value="' + esc(sdraft.at) + '"></label>' +
      '<label>' + tx('بعد الصلاة بـ', 'Minutes after the prayer') + '<select data-k="sc-off">' + [0, 5, 10, 15, 20, 30, 45, 60].map(function (d) { return '<option value="' + d + '"' + (d === +sdraft.off ? ' selected' : '') + '>' + N(d) + ' ' + tx('دقيقة', 'min') + '</option>'; }).join('') + '</select></label><label>' + tx('المدة', 'Duration') + '<select data-k="sc-dur">' + [15, 30, 45, 60, 90, 120, 180, 240].map(function (d) { return '<option value="' + d + '"' + (d === +sdraft.dur ? ' selected' : '') + '>' + N(d) + ' ' + tx('دقيقة', 'min') + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="row" style="flex-wrap:wrap;gap:.3rem;margin-top:.4rem">' + DN.map(function (d, i) { return '<label style="font-weight:800;display:flex;gap:.2rem;align-items:center"><input type="checkbox" data-sd="' + i + '" style="width:auto"' + (sdraft.days.indexOf(String(i)) >= 0 ? ' checked' : '') + '>' + L(d) + '</label>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;margin-top:.6rem"><button class="btn gold" data-act="scAdd">' + (sdraft.id ? '💾 ' + tx('احفظ التعديل', 'Save changes') : '➕ ' + tx('أضف إلى الجدول', 'Add to schedule')) + '</button>' + (sdraft.id ? '<button class="btn ghost" data-act="scCancel">' + tx('إلغاء', 'Cancel') + '</button>' : '') + '</div>' +
      '<p class="muted" style="margin-top:.4rem">' + tx('رابط البثّ: افتح البثّ المباشر في يوتيوب ← مشاركة ← نسخ الرابط. وإن تغيّر رابط البثّ يومًا فاحذفه وأضفه من جديد، أو استعمل رابط القناة youtube.com/channel/UC… ليعرض بثّها الحالي دائمًا.', 'Stream link: open the live stream in YouTube → Share → Copy link. If a stream link changes one day, delete and re-add it — or use the channel link youtube.com/channel/UC… to always show its current live stream.') + '</p></div>';
    html += '<h2>📱 ' + tx('تطبيقات التلفاز وجهازه', 'TV apps and device') + '</h2><div class="card">' + (caps.fully ? '' : '<p class="muted">⚠️ ' + tx('هذه الأزرار تعمل عندما يفتح التلفاز المعسكر داخل Fully Kiosk مع تفعيل «Enable JavaScript Interface» (خاصية PLUS). لم يُبلغ التلفاز عن ذلك بعد.', 'These buttons work when the TV runs the camp inside Fully Kiosk with «Enable JavaScript Interface» on (a PLUS feature). The TV has not reported it yet.') + '</p>') +
      '<div class="rgrid">' + APPS.map(function (a) { return '<button class="rbtn" data-act="mdApp" data-p="' + a[0] + '"><b>' + a[1] + '</b>' + esc(a[2]) + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;margin-top:.7rem"><button class="btn ghost" data-act="mdSys" data-c="screenOff">🌑 ' + tx('أطفئ الشاشة', 'Screen off') + '</button><button class="btn ghost" data-act="mdSys" data-c="screenOn">💡 ' + tx('شغّل الشاشة', 'Screen on') + '</button><button class="btn ghost" data-act="mdSys" data-c="reload">🔄 ' + tx('أعد تحميل الشاشة', 'Reload the screen') + '</button></div>' +
      '<label style="display:block;margin-top:.7rem;font-weight:800">🔈 ' + tx('صوت التلفاز', 'TV volume') + '<input type="range" min="0" max="100" step="5" data-chg="mdSysVol" value="' + ((r.sysvol == null) ? 50 : r.sysvol) + '"></label>' +
      '<p class="muted" style="margin-top:.4rem">' + tx('بعد فتح تطبيق آخر، ارجع إلى المعسكر بزر Home في ريموت التلفاز (إن كان Fully هو الشاشة الرئيسية).', 'After opening another app, return to the camp with the Home button on the TV remote (when Fully is the home screen).') + '</p></div>';
    return html;
  };


  /* جاهز وبدون إعلانات: ملفات صوت مباشرة من archive.org */
  var READY = [
    { n: ['📿 أذكار الصباح — مشاري العفاسي', '📿 Morning adhkar — Mishary Alafasy'], u: 'https://archive.org/download/adhkar-sabah-wa-masa-efassi/AdhkarSabah_Efassi.mp3', rel: 'fajr', off: 10, dur: 20 },
    { n: ['🌙 أذكار المساء — مشاري العفاسي', '🌙 Evening adhkar — Mishary Alafasy'], u: 'https://archive.org/download/adhkar-sabah-wa-masa-efassi/AdhkarMasa_Efassi.mp3', rel: 'asr', off: 10, dur: 20 },
    { n: ['😴 أذكار النوم — مشاري العفاسي', '😴 Bedtime adhkar — Mishary Alafasy'], u: 'https://archive.org/download/Moath_a4_hotmail_20130508_1123/%25D8%25A3%25D8%25B0%25D9%2583%25D8%25A7%25D8%25B1%20%25D8%25A7%25D9%2584%25D9%2586%25D9%2588%25D9%2585%20-%20%25D9%2585%25D8%25B4%25D8%25A7%25D8%25B1%25D9%258A%20%25D8%25A7%25D9%2584%25D9%2585%25D8%25B9%25D9%2581%25D8%25A7%25D8%25B3%25D9%258A.mp3', rel: 'isha', off: 30, dur: 15 }
  ];
  A.rdPlay = function (el) { var x = READY[+el.dataset.i]; setR('media', { u: x.u, n: L(x.n), loop: false, t: Date.now() }); setR('v', 'media'); toast('▶ 📺'); };
  A.rdSched = function (el) {   // يملأ نموذج الجدول بالاسم والرابط ويترك للأهل اختيار الوقت والأيام
    var x = READY[+el.dataset.i]; sdraft = Object.assign(sdraft, { n: L(x.n), u: x.u, rel: x.rel, off: x.off, dur: x.dur });
    C.render(); setTimeout(function () { var f = document.querySelector('[data-k="sc-rel"]'); if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 80);
    toast(tx('⏰ اختر الوقت والأيام ثم اضغط «أضف إلى الجدول»', '⏰ Choose the time and days, then tap «Add to schedule»'));
  };

  var sdraft = { n: '', u: '', at: '', dur: 60, days: '0123456', rel: '', off: 15 };
  document.addEventListener('change', function (e) {
    var t = e.target, d = t.dataset || {};
    if (d.sd != null) { var set = sdraft.days.split('').filter(function (x) { return x !== d.sd; }); if (t.checked) set.push(d.sd); sdraft.days = set.sort().join(''); }
    if (d.k === 'sc-n') sdraft.n = t.value; if (d.k === 'sc-u') sdraft.u = t.value;
    if (d.k === 'sc-at') sdraft.at = t.value; if (d.k === 'sc-dur') sdraft.dur = +t.value; if (d.k === 'sc-rel') sdraft.rel = t.value; if (d.k === 'sc-off') sdraft.off = +t.value;
  });
  A.scAdd = function () {
    var u = h.val('sc-u'), n = h.val('sc-n'), fid = (document.querySelector('[data-k="sc-fav"]') || {}).value, at = h.val('sc-at') || sdraft.at, dur = +((document.querySelector('[data-k="sc-dur"]') || {}).value || sdraft.dur);
    if (!u && fid && (S.state.fav || {})[fid]) { var f = S.state.fav[fid]; u = f.u; n = n || f.n; }
    if (!parse(u)) return toast(tx('الصق رابطًا أو اختر من المفضّلة', 'Paste a link or pick a favourite'));
    var rel = (document.querySelector('[data-k="sc-rel"]') || {}).value || sdraft.rel || '', off = +((document.querySelector('[data-k="sc-off"]') || {}).value || sdraft.off || 0);
    if (!rel && !/^\d{1,2}:\d{2}$/.test(at)) return toast(tx('اختر وقت البدء أو «بعد صلاة»', 'Choose a start time or «After a prayer»'));
    if (!sdraft.days) return toast(tx('اختر يومًا واحدًا على الأقل', 'Choose at least one day'));
    var id = sdraft.id || C.uid(), was = (S.state.sched || {})[id] || {}, days = sdraft.days;
    sdraft = { n: '', u: '', at: '', dur: 60, days: '0123456', rel: '', off: 15 };
    S.set(['sched', id], { n: n || '', u: u, at: rel ? '' : at, rel: rel, off: rel ? off : 0, dur: dur || 60, days: days, on: was.on === false ? false : true, t: was.t || Date.now() });
    C.render(); toast('⏰ ✓');
  };
  A.scEdit = function (el) {   // يحمّل الموعد في النموذج للتعديل
    var e = (S.state.sched || {})[el.dataset.id]; if (!e) return;
    sdraft = { id: el.dataset.id, n: e.n || '', u: e.u || '', at: e.at || '', dur: +e.dur || 60, days: String(e.days == null ? '0123456' : e.days), rel: e.rel || '', off: +e.off || 0 };
    C.render(); setTimeout(function () { var f = document.querySelector('[data-k="sc-n"]'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
  };
  A.scCancel = function () { sdraft = { n: '', u: '', at: '', dur: 60, days: '0123456', rel: '', off: 15 }; C.render(); };
  A.scDel = function (el) { if (confirm('🗑?')) S.del(['sched', el.dataset.id]); };
  A.scTog = function (el) { var e = (S.state.sched || {})[el.dataset.id]; if (e) S.set(['sched', el.dataset.id, 'on'], e.on === false); };
  A.scNow = function (el) { var e = (S.state.sched || {})[el.dataset.id]; if (!e) return; setR('media', { u: e.u, n: e.n || '', loop: false, t: Date.now() }); setR('v', 'media'); toast('▶ 📺'); };

  A.mdPlay = function () {
    var u = h.val('md-u') || draft.u, p = parse(u); if (!p) return toast(tx('الصق رابطًا أولًا', 'Paste a link first'));
    var loop = !!(document.querySelector('[data-k="md-loop"]') || {}).checked;
    setR('media', { u: u, n: h.val('md-n') || draft.n || '', loop: loop, t: Date.now() }); draft = { u: '', n: '', loop: false }; setR('v', 'media'); toast('▶ 📺');
  };
  A.mdFav = function () { var u = h.val('md-u') || draft.u; if (!parse(u)) return toast(tx('الصق رابطًا أولًا', 'Paste a link first')); draft.u = u; draft.n = h.val('md-n') || draft.n; S.set(['fav', C.uid()], { u: u, n: draft.n || '', t: Date.now() }); toast('⭐ ✓'); };
  A.mdFavPlay = function (el) { var x = (S.state.fav || {})[el.dataset.id]; if (!x) return; setR('media', { u: x.u, n: x.n || '', loop: false, t: Date.now() }); setR('v', 'media'); toast('▶ 📺'); };
  A.mdFavDel = function (el) { if (confirm('🗑?')) S.del(['fav', el.dataset.id]); };
  A.mdCmd = function (el) {
    var c = el.dataset.c;
    if (c === 'stop') { setR('media', {}); setR('v', 'home'); return; }
    if (c === 'seekB') return mc('seek', -10); if (c === 'seekF') return mc('seek', 10);
    mc(c);
  };

  /* ── الصوت بأزرار + و − في أعلى الريموت ── */
  TV.volRow = function () {
    var r = rm(), sv = r.sysvol == null ? 50 : r.sysvol, caps = S.state.tvcaps || {};
    return '<div class="card volrow"><b>🔊 ' + tx('صوت التلفاز', 'TV volume') + '</b><button class="vbtn" data-act="volStep" data-d="-10" aria-label="-">−</button><span class="vnum">' + N(sv) + '</span><button class="vbtn" data-act="volStep" data-d="10" aria-label="+">+</button><button class="btn sm ghost" data-act="volMute">🔇</button>' +
      (caps.fully ? '' : '<small class="muted" style="flex-basis:100%">' + tx('يتحكم في صوت الفيديو والبث؛ وصوت التلفاز كله يحتاج «JavaScript Interface» في Fully.', 'Controls the video/stream volume; the whole TV volume needs «JavaScript Interface» in Fully.') + '</small>') + '</div>';
  };
  A.volStep = function (el) {
    var r = rm(), d = +el.dataset.d, sv = Math.max(0, Math.min(100, (r.sysvol == null ? 50 : r.sysvol) + d)), vv = Math.max(0, Math.min(100, (r.vol == null ? 80 : r.vol) + d));
    setR('sysvol', sv); setR('vol', vv); mc('sysvol', sv);
  };
  A.volMute = function () { mc('mute'); toast('🔇'); };

  /* ══ 📣 رسالة فورية: تكتبها في الريموت فتظهر فوق أي شيء على التلفاز (حتى القناة والفيديو) ══ */
  var fdraft = '';
  document.addEventListener('input', function (e) { if (e.target.dataset && e.target.dataset.k === 'fl-t') fdraft = e.target.value; });
  TV.msgRow = function () {
    var r = rm(), f = r.flash || {}, on = f.t && f.until > Date.now(), hist = (S.state.flashHist || []).slice(0, 4);
    return '<div class="card flrow"><b>📣 ' + tx('رسالة على التلفاز الآن', 'Message on the TV now') + '</b>' +
      '<textarea data-k="fl-t" rows="2" maxlength="140" placeholder="' + tx('مثلًا: يا أبطال، الغداء جاهز 🍽️', 'e.g. Heroes, lunch is ready 🍽️') + '">' + esc(fdraft) + '</textarea>' +
      '<div class="row" style="flex-wrap:wrap;gap:.35rem"><button class="btn gold" data-act="flSend" data-m="2">📣 ' + tx('اعرض الآن', 'Show now') + '</button>' +
      [[5, tx('٥ د', '5 min')], [15, tx('١٥ د', '15 min')], [60, tx('ساعة', '1 hour')]].map(function (o) { return '<button class="btn sm ghost" data-act="flSend" data-m="' + o[0] + '">⏱ ' + o[1] + '</button>'; }).join('') +
      '<label style="display:flex;gap:.3rem;align-items:center;font-weight:800"><input type="checkbox" data-k="fl-say" style="width:auto"' + (localStorage.getItem('camp-fl-say') === '0' ? '' : ' checked') + '> 🔊 ' + tx('بصوت', 'Read aloud') + '</label>' +
      (on ? '<button class="btn sm ghost" data-act="flOff">✕ ' + tx('إخفاء', 'Hide') + '</button>' : '') + '</div>' +
      (hist.length ? '<div class="row" style="flex-wrap:wrap;gap:.3rem;margin-top:.3rem">' + hist.map(function (x, i) { return '<button class="chip" data-act="flAgain" data-i="' + i + '">↺ ' + esc(x.length > 28 ? x.slice(0, 28) + '…' : x) + '</button>'; }).join('') + '</div>' : '') + '</div>';
  };
  function flSend(text, mins) {
    text = String(text || '').trim(); if (!text) return toast(tx('اكتب الرسالة أولًا', 'Type the message first'));
    var say = !!(document.querySelector('[data-k="fl-say"]') || {}).checked; try { localStorage.setItem('camp-fl-say', say ? '1' : '0'); } catch (e) { }
    setR('flash', { text: text, t: Date.now(), until: Date.now() + mins * 60e3, say: say });
    var hst = [text].concat((S.state.flashHist || []).filter(function (x) { return x !== text; })).slice(0, 8); S.set(['flashHist'], hst);
    fdraft = ''; var ta = document.querySelector('[data-k="fl-t"]'); if (ta) ta.value = ''; toast('📣 ✓');
  }
  A.flSend = function (el) { flSend(h.val('fl-t') || fdraft, +el.dataset.m || 2); };
  A.flAgain = function (el) { var x = (S.state.flashHist || [])[+el.dataset.i]; if (x) flSend(x, 2); };
  A.flOff = function () { setR('flash', { t: Date.now(), until: 0 }); };
  /* على التلفاز */
  var flBox = null, flShown = 0, flTimer = null;
  function flashSync() {
    if (!TV.onTV()) return; var f = rm().flash || {}, on = f.t && f.until > Date.now();
    if (!flBox) { flBox = document.createElement('div'); flBox.id = 'tvflash'; document.body.appendChild(flBox); }
    if (!on) { flBox.style.display = 'none'; return; }
    if (f.t !== flShown) {
      flShown = f.t; flBox.innerHTML = '<div class="flc"><div class="fli">📣</div><div class="flt">' + esc(f.text) + '</div><div class="fls">' + tx('رسالة من بابا وماما', 'A message from Mum and Dad') + ' ❤️</div></div>';
      try { var a = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='); a.play().catch(function () { }); } catch (e) { }
      if (f.say && window.speechSynthesis) try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(f.text.replace(/[^\p{L}\p{N}\s،,.!?؟]/gu, ' ')); u.lang = /[\u0600-\u06FF]/.test(f.text) ? 'ar-SA' : 'en-GB'; u.rate = .9; speechSynthesis.speak(u); } catch (e) { }
    }
    flBox.style.display = 'flex';
    clearTimeout(flTimer); flTimer = setTimeout(flashSync, Math.min(60e3, f.until - Date.now() + 500));
  }
  S.on(flashSync); setTimeout(flashSync, 3000);
  A.mdApp = function (el) { mc('app', el.dataset.p); toast('📱 ✓'); };
  A.mdSys = function (el) { mc(el.dataset.c); toast('✓'); };
  document.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.chg;
    if (k === 'mdVol') { setR('vol', +e.target.value); mc('vol'); }
    if (k === 'mdSysVol') { setR('sysvol', +e.target.value); mc('sysvol', +e.target.value); }
  });
  document.addEventListener('input', function (e) { if (e.target.dataset && e.target.dataset.chg === 'mdVol') { var s = document.getElementById('md-vv'); if (s) s.textContent = N(e.target.value); } });
})();
