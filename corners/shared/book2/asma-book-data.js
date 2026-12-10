/* ════════════════════════════════════════════════════════════════
   asma-book-data.js — builds the «أسماء الله الحسنى» book (two volumes) from
   the site's own data:
   · corners/heroes-fortress/data/chapters/<id>.js  (ركن القلب السليم: الشرح، العهد، الدعاء)
   · corners/heroes-fortress/data/name-diffs.js     (الفرق بين الأسماء — من سلسلة بيسان الباز وغيرها)
   · corners/shared/book2/asma-ayat.js              (الآية من النصّ القرآنيّ الموثّق في الموقع، أو معناها برقمها)
   · window.ASMA_STORIES (stories-asma-*.js)        (قصص الكتاب)
   window.ASMA_VOLUME = 1 | 2 chooses the volume (stations 1–26 or 27–52).
   ════════════════════════════════════════════════════════════════ */
(function () {
  var H = (window.HISN || {}).chapters || {}, D = (window.HISN || {}).nameDiffs || {}, AY = window.ASMA_AYAT || {}, ST = window.ASMA_STORIES || {};
  var IDS = ['allah', 'wahid', 'rahman', 'khaliq', 'razzaq', 'alim', 'qadir', 'sami_basir', 'wahhab',
    'ghafur', 'afuww', 'wadud', 'halim', 'latif', 'hafiz', 'salam', 'shakur', 'mujib',
    'azim', 'hadi', 'hakim', 'hayy', 'al_malik', 'quddus', 'aziz', 'jabbar',
    'qahhar', 'aliy', 'awwal', 'raqib', 'khabir', 'ghaniy', 'hamid', 'barr', 'haqq',
    'wakil', 'wali', 'fattah', 'muqit', 'wasi', 'hafiy', 'warith', 'rabb',
    'jamil', 'jawad', 'mannan', 'hakam', 'hayiy', 'rafiq', 'shafi', 'qabid', 'muqaddim'];
  /* an authentic hadith that carries the name, where the station has no verified verse text */
  var HADITH = {
    jamil: { t: '«إنّ اللهَ جميلٌ يحبُّ الجمال»', s: 'رواه مسلم (٩١)' },
    rafiq: { t: '«إنّ اللهَ رفيقٌ يحبُّ الرفقَ في الأمرِ كلِّه»', s: 'رواه البخاري (٦٩٢٧) ومسلم (٢١٦٥)' },
    hayiy: { t: '«إنّ ربَّكم تباركَ وتعالى حييٌّ كريم، يستحيي من عبدِه إذا رفعَ يديه إليه أن يردَّهما صِفرًا»', s: 'رواه أبو داود (١٤٨٨) والترمذي (٣٥٥٦)، وصحّحه الألباني' }
  };
  function strip(s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function keepB(s) { return String(s || '').replace(/<(?!\/?b>)[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }
  function AN(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  /* the dua's source line: a narration keeps its reference; a dua we compose with the name is labelled as such */
  function duaSrc(ref) {
    ref = strip(ref);
    if (/^رواه|دعائه ﷺ|من السنّة|دعاء يونس/.test(ref)) return ref;
    return 'دعاءٌ ندعو به بهذا الاسم';
  }

  var stations = IDS.map(function (id, i) {
    var c = H[id] || {}, n = i + 1, S = ST['asma-' + n] || {}, k = c.knowledge || {}, m = c.memorize || {}, d = D[id];
    var teach = keepB(k.who && k.who.ar);
    if (d && d.diff) teach += ' <b>والفرقُ بين هذه الأسماء:</b> ' + keepB(d.diff.ar);
    var ev = [], a = AY[id];
    if (a && a.text) ev.push({ kind: 'ayah', text: a.text, ref: { ar: a.ref } });
    else if (a) ev.push({ kind: 'hadith', text: { ar: a.meaning }, source: { ar: a.ref } });
    if (HADITH[id]) ev.push({ kind: 'hadith', text: { ar: HADITH[id].t }, source: { ar: HADITH[id].s } });
    if (m.dua) ev.push({ kind: 'hadith', text: { ar: '🤲 ' + strip(m.dua.ar) }, source: { ar: duaSrc(m.dua.ref && m.dua.ref.ar) } });
    var pledge = ((m.pledge && m.pledge.lines) || []).slice(0, 3).map(function (l, j) { return AN(j + 1) + ') ' + strip(l.ar); });
    return {
      id: 'asma-' + n, n: n, gn: n, season: 0,
      title: { ar: strip(c.name && c.name.ar) },
      teach: { ar: teach },
      evidence: ev.length === 1 ? ev[0] : ev,
      flip: S.flip ? { claim: { ar: S.flip.claim }, bust: { ar: S.flip.bust } } : { claim: { ar: '' }, bust: { ar: '' } },
      action: { ar: pledge.join('  ') },
      key: { ar: strip(S.key || (c.tag && c.tag.ar)) }
    };
  });
  /* parts: 1–9 · 10–18 · 19–26 · 27–35 · 36–43 · 44–52 */
  var CUT = [[1, 9], [10, 18], [19, 26], [27, 35], [36, 43], [44, 52]];
  stations.forEach(function (s) { CUT.forEach(function (r, k) { if (s.n >= r[0] && s.n <= r[1]) s.season = k + 1; }); });

  var PARTS = [
    { key: 'asm1', title: { ar: 'أعرفُ ربّي' }, tagline: { ar: 'اللهُ الواحدُ الرحمنُ الخالقُ الرزّاقُ العليمُ القديرُ السميعُ البصيرُ الوهّاب' }, color: '#1F8A5B',
      guide: { ar: 'في هذا القسمِ نتعرّفُ على ربِّنا بأسمائه: هو اللهُ الواحدُ الذي لا شريكَ له، الرحمنُ الذي وسعت رحمتُه كلَّ شيء، الخالقُ الرزّاقُ العليمُ القدير. ومن عرفَ ربَّه أحبَّه وأطاعه.' } },
    { key: 'asm2', title: { ar: 'رحمتُه ومغفرتُه' }, tagline: { ar: 'الغفورُ العفوُّ الودودُ الحليمُ اللطيفُ الحفيظُ السلامُ الشكورُ المجيب' }, color: '#C0563A',
      guide: { ar: 'في هذا القسمِ نعيشُ مع أبطالنا رحمةَ اللهِ ومغفرتَه: يغفرُ لمن تاب، ويعفو، ويحبُّ عبادَه، ويحلمُ عليهم، ويلطفُ بهم، ويحفظُهم، ويشكرُ القليل، ويجيبُ الدعاء.' } },
    { key: 'asm3', title: { ar: 'عظمتُه' }, tagline: { ar: 'العظيمُ الهادي الحكيمُ الحيُّ القيّومُ الملكُ القدّوسُ العزيزُ الجبّار' }, color: '#2E6FB0',
      guide: { ar: 'في هذا القسمِ نعظّمُ ربَّنا: العظيمُ الكبير، الهادي الحكيم، الحيُّ القيّومُ الذي لا ينام، الملكُ القدّوس، العزيزُ القويّ، الجبّارُ الذي يجبرُ القلوبَ المكسورة.' } },
    { key: 'asm4', title: { ar: 'علوُّه وإحاطتُه' }, tagline: { ar: 'القهّارُ العليُّ الأوّلُ الرقيبُ الخبيرُ الغنيُّ الحميدُ البرُّ الحقّ' }, color: '#5B4BA8',
      guide: { ar: 'في هذا القسمِ نعرفُ أنّ اللهَ العليَّ الأعلى فوقَ كلِّ شيء، يرى ويسمعُ ويعلمُ كلَّ شيء، غنيٌّ عنّا ونحن الفقراءُ إليه، حميدٌ بَرٌّ رؤوف، وهو الحقّ.' } },
    { key: 'asm5', title: { ar: 'أتوكّلُ عليه' }, tagline: { ar: 'الوكيلُ الوليُّ الفتّاحُ المقيتُ الواسعُ الحفيُّ الوارثُ الربّ' }, color: '#0F6F6A',
      guide: { ar: 'في هذا القسمِ نتعلّمُ التوكّلَ على الله: هو الوكيلُ الحسيب، والوليُّ النصير، والفتّاحُ الذي يفتحُ الأبوابَ المغلقة، والمقيتُ الواسعُ الحفيّ، والربُّ الذي ربّانا.' } },
    { key: 'asm6', title: { ar: 'كرمُه وجمالُه وحكمتُه' }, tagline: { ar: 'الجميلُ الجوادُ المنّانُ الحَكَمُ الحييُّ الرفيقُ الشافي القابضُ الباسطُ المقدِّم' }, color: '#C2185B',
      guide: { ar: 'في هذا القسمِ نرى كرمَ اللهِ وجمالَه وحكمتَه: جميلٌ يحبُّ الجمال، جوادٌ منّان، حَكَمٌ عادل، حييٌّ ستّير، رفيقٌ يحبُّ الرفق، شافٍ لا شفاءَ إلا شفاؤه، يقدّمُ ويؤخّرُ بحكمة.' } }
  ];
  var VOL = window.ASMA_VOLUME || 1, from = VOL === 2 ? 3 : 0;
  window.ASMA_BOOK = PARTS.slice(from, from + 3).map(function (p, k) {
    var no = from + k + 1;
    return { key: p.key, title: p.title, tagline: p.tagline, color: p.color,
      data: { guide: p.guide, stations: stations.filter(function (s) { return s.season === no; }) } };
  });
  window.ASMA_ALL = stations;
})();
