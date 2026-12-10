/* ════════════════════════════════════════════════════════════════
   siyam-book-data.js — builds «الصيام وكنز العطاء» (book 1 of «واحة العبادة», two parts) from
   the site's own data:
   · corners/little-district/pages/data/ibada-fasting.js · ibada-zakah.js  (رحلتا الصيام والزكاة: الشرح، الدليل، المهمّة)
   · corners/shared/book2/siyam-extra.js   (القصص الأربع الجديدة، أرقامُ التخريج، أدلّةٌ مضافة)
   · corners/shared/book2/siyam-ayat.js    (الآيات من النصّ القرآنيّ الموثّق، أو معناها برقمها)
   · window.SIYAM_STORIES (stories-siyam-*.js)
   Station fields: id, n, gn, title, teach (<b> only), evidence (array), flip, action, key.
   ════════════════════════════════════════════════════════════════ */
(function () {
  var J = window.IBADA_JOURNEYS || {}, X = window.SIYAM_EXTRA || {}, AY = window.SIYAM_AYAT || {}, ST = window.SIYAM_STORIES || {};
  var site = {};
  ['fasting', 'zakah'].forEach(function (k) { ((J[k] && J[k].stations) || []).forEach(function (s) { site[s.id] = s; }); });
  function strip(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function keepB(s) { return String(s || '').replace(/<(?!\/?b>)[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }
  function fail(m) { if (window.console) console.error('siyam-book-data: ' + m); throw new Error('siyam-book-data: ' + m); }
  function ayEv(key) {
    var a = AY[key]; if (!a) fail('no verse ' + key);
    return a.text ? { kind: 'ayah', text: a.text, ref: { ar: a.ref } } : { kind: 'hadith', text: { ar: a.meaning }, source: { ar: a.ref } };
  }
  function item(x) { return x.ayah ? ayEv(x.ayah) : { kind: 'hadith', text: { ar: x.h }, source: { ar: x.s } }; }

  var stations = (X.order || []).map(function (id, i) {
    var s = site[id], N = (X.stations || {})[id], S = ST[id] || {}, ev = [];
    if (!s && !N) fail('no station ' + id);
    if (s) {
      var e = s.evidence;
      if (e.kind === 'ayah') ev.push(ayEv(X.ayahFor[id]));   /* the site's verse is outside the verified text */
      else { if (!X.src[id]) fail('no hadith number for ' + id); ev.push({ kind: 'hadith', text: { ar: (X.evText || {})[id] || strip(e.text.ar) }, source: { ar: X.src[id] } }); }
    } else N.ev.forEach(function (x) { ev.push(item(x)); });
    ((X.add || {})[id] || []).forEach(function (x) { ev.push(item(x)); });
    var teach = s ? keepB(s.teach.ar) + ((X.teachAdd || {})[id] ? ' ' + X.teachAdd[id] : '') : N.teach;
    var flip = S.flip ? { claim: { ar: S.flip.claim }, bust: { ar: S.flip.bust } } : (s ? s.flip : { claim: { ar: '' }, bust: { ar: '' } });
    return {
      id: id, n: i + 1, gn: i + 1, season: i < 12 ? 1 : 2,
      title: { ar: s ? strip(s.title.ar) : N.title },
      teach: { ar: teach },
      evidence: ev.length === 1 ? ev[0] : ev,
      flip: flip,
      action: { ar: s ? strip(s.action.ar).replace(/^🏅\s*/, '') : N.action },
      key: { ar: strip(S.key || (s && s.key.ar)) }
    };
  });

  var PARTS = [
    { key: 'sawm', title: { ar: 'مدرسةُ الصيام' }, tagline: { ar: 'اثنتا عشرةَ قصّةً في مدرسةِ الصبر: من أوّلِ تدريبٍ إلى ليلةِ القدرِ وصيامِ التطوّع' }, color: '#8E44AD',
      guide: { ar: 'في هذا الجزءِ يدخلُ أبطالُنا مدرسةَ الصيام: أنسٌ يتدرّبُ إلى الظهر، ويوسفُ يحفظُ درعَه ويُتمُّ يومَه الأوّل، ومريمُ تصبرُ على العطشِ وتصومُ بلسانِها، ومحمدٌ يتسحّرُ مع النجوم. نتعلّمُ لماذا نصوم، وبركةَ السحور، ودعوةَ الصائم، وليلةَ القدر، وصيامَ التطوّع.' } },
    { key: 'ataa', title: { ar: 'كنزُ العطاء' }, tagline: { ar: 'اثنتا عشرةَ قصّةً في الزكاةِ والصدقة: من كيسِ العيدِ إلى حصّالةِ الخير' }, color: '#27AE60',
      guide: { ar: 'يُختَمُ رمضانُ بزكاةِ الفطر، ثمّ نفتحُ كنزَ العطاء: الصدقةُ لا تُنقِصُ المال، وتتضاعفُ سبعَمئةِ ضعف، وتُطفئُ الخطيئة، وكلُّ معروفٍ صدقة. ونعرفُ الزكاةَ ركنًا من أركانِ الإسلام، ونُطعمُ الجار، ونزرعُ صدقةً جارية، ونكونُ اليدَ العليا.' } }
  ];
  window.SIYAM_BOOK = PARTS.map(function (p, k) {
    return { key: p.key, title: p.title, tagline: p.tagline, color: p.color,
      data: { guide: p.guide, stations: stations.filter(function (s) { return s.season === k + 1; }) } };
  });
  window.SIYAM_ALL = stations;
})();
