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

  /* ── تحليل الروابط ── */
  function parse(u) {
    u = String(u || '').trim(); if (!u) return null;
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    var m, list = (/[?&]list=([\w-]+)/.exec(u) || [])[1];
    if ((m = /youtu\.be\/([\w-]{11})/.exec(u)) || (m = /[?&]v=([\w-]{11})/.exec(u)) || (m = /youtube\.com\/(?:shorts|live|embed)\/([\w-]{11})/.exec(u))) return { k: 'yt', id: m[1], list: list || '' };
    if (list && /youtube\.com/.test(u)) return { k: 'yt', id: '', list: list };
    if (/\.(mp3|m4a|aac|ogg|wav)(\?|$)/i.test(u)) return { k: 'audio', src: u };
    if (/\.(mp4|webm|m3u8|mov)(\?|$)/i.test(u)) return { k: 'video', src: u };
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
      html = '<iframe class="yt" src="https://www.youtube-nocookie.com/embed/' + (p.id || 'videoseries') + '?' + q + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
    } else if (p.k === 'video') html = '<video src="' + esc(p.src) + '" autoplay controls playsinline' + (m.loop ? ' loop' : '') + '></video>';
    else if (p.k === 'audio') html = '<div class="aud"><div style="font-size:6rem">🎧</div><h1>' + esc(m.n || tx('يُشغَّل الآن', 'Now playing')) + '</h1><audio src="' + esc(p.src) + '" autoplay controls' + (m.loop ? ' loop' : '') + '></audio></div>';
    else html = '<iframe class="pg" src="' + esc(p.src) + '" allow="autoplay; fullscreen"></iframe><div class="pgnote">' + tx('إن ظهرت الصفحة فارغة فالموقع يمنع العرض داخل صفحة أخرى — استعمل رابط يوتيوب أو رابط ملف فيديو', 'If this page is blank, the site blocks embedding — use a YouTube link or a direct video link') + '</div>';
    b.innerHTML = html + (m.n ? '<div class="mcap">▶ ' + esc(m.n) + '</div>' : '');
    b.style.display = 'block';
    setTimeout(function () { ytCmd('setVolume', [r.vol == null ? 80 : r.vol]); }, 2500);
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
      case 'sysvol': if (f && f.setAudioVolume) try { f.setAudioVolume(Math.max(0, Math.min(100, +c.a)), 3); } catch (e) { } break;
      case 'screenOff': if (f && f.turnScreenOff) try { f.turnScreenOff(true); } catch (e) { } break;
      case 'screenOn': if (f && f.turnScreenOn) try { f.turnScreenOn(); } catch (e) { } break;
      case 'reload': location.reload(); break;
    }
  }
  S.on(function () { syncMedia(); runCmd(); });
  window.addEventListener('hashchange', syncMedia);
  window.addEventListener('camp-adhan', function () { ytCmd('pauseVideo'); var el = mediaEl(); if (el) el.pause(); });   // الأذان يوقف المقطع
  /* التلفاز يخبر الهاتف هل Fully متاح */
  setTimeout(function () { if (TV.onTV() && S.user && S.sync === 'on') { var has = !!FULLY(); if ((S.state.tvcaps || {}).fully !== has) S.set(['tvcaps'], { fully: has, t: Date.now() }); } }, 15000);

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
    html += '<h2>📱 ' + tx('تطبيقات التلفاز وجهازه', 'TV apps and device') + '</h2><div class="card">' + (caps.fully ? '' : '<p class="muted">⚠️ ' + tx('هذه الأزرار تعمل عندما يفتح التلفاز المعسكر داخل Fully Kiosk مع تفعيل «Enable JavaScript Interface» (خاصية PLUS). لم يُبلغ التلفاز عن ذلك بعد.', 'These buttons work when the TV runs the camp inside Fully Kiosk with «Enable JavaScript Interface» on (a PLUS feature). The TV has not reported it yet.') + '</p>') +
      '<div class="rgrid">' + APPS.map(function (a) { return '<button class="rbtn" data-act="mdApp" data-p="' + a[0] + '"><b>' + a[1] + '</b>' + esc(a[2]) + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="justify-content:center;margin-top:.7rem"><button class="btn ghost" data-act="mdSys" data-c="screenOff">🌑 ' + tx('أطفئ الشاشة', 'Screen off') + '</button><button class="btn ghost" data-act="mdSys" data-c="screenOn">💡 ' + tx('شغّل الشاشة', 'Screen on') + '</button><button class="btn ghost" data-act="mdSys" data-c="reload">🔄 ' + tx('أعد تحميل الشاشة', 'Reload the screen') + '</button></div>' +
      '<label style="display:block;margin-top:.7rem;font-weight:800">🔈 ' + tx('صوت التلفاز', 'TV volume') + '<input type="range" min="0" max="100" step="5" data-chg="mdSysVol" value="' + ((r.sysvol == null) ? 50 : r.sysvol) + '"></label>' +
      '<p class="muted" style="margin-top:.4rem">' + tx('بعد فتح تطبيق آخر، ارجع إلى المعسكر بزر Home في ريموت التلفاز (إن كان Fully هو الشاشة الرئيسية).', 'After opening another app, return to the camp with the Home button on the TV remote (when Fully is the home screen).') + '</p></div>';
    return html;
  };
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
  A.mdApp = function (el) { mc('app', el.dataset.p); toast('📱 ✓'); };
  A.mdSys = function (el) { mc(el.dataset.c); toast('✓'); };
  document.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.chg;
    if (k === 'mdVol') { setR('vol', +e.target.value); mc('vol'); }
    if (k === 'mdSysVol') { setR('sysvol', +e.target.value); mc('sysvol', +e.target.value); }
  });
  document.addEventListener('input', function (e) { if (e.target.dataset && e.target.dataset.chg === 'mdVol') { var s = document.getElementById('md-vv'); if (s) s.textContent = N(e.target.value); } });
})();
