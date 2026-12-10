/* ════════════════════════════════════════════════════════════════
   adhkar-en-data.js — English edition of «درع الأذكار» («The Shield of
   Adhkar»). Loaded after adhkar-book-data.js and adhkar-en-text.js
   (window.ADHKAR_EN_TEXT: the translated stories and station texts).
   Adds the English text to every station and builds window.STORIES_EN
   for book2.js (?lang=en). The Qur'an stays in its verified Arabic
   Uthmani text; English gives its meaning with the reference.
   ════════════════════════════════════════════════════════════════ */
(function () {
  var E = window.ADHKAR_EN_TEXT, B = window.ADHKAR_BOOK, EN = new URLSearchParams(location.search).get('lang') === 'en';
  if (!E || !B) return;
  window.STORIES_EN = window.STORIES_EN || {};
  var PARTS_EN = [
    { title: 'What is dhikr?', tagline: 'An invisible shield · a calm heart · a living heart · heavy on the Scales · dhikr on the way',
      guide: 'In this part we learn what dhikr is and why we remember Allah: it is an invisible <b>shield</b> that protects us, a <b>medicine</b> that calms a frightened heart, <b>water</b> that brings the heart to life, light words that <b>weigh heavy on the Scales</b>, and a friend that walks with us on every road.' },
    { title: 'Words that fill the Scales', tagline: 'Subhan Allah · Alhamdulillah · La ilaha illa Allah · Allahu Akbar · La hawla wa la quwwata illa billah · Astaghfirullah · sending blessings on the Prophet ﷺ',
      guide: 'In this part we open <b>eight treasures</b>: the best-known words of dhikr. Each treasure has three questions: <b>What does it mean?</b> <b>What is its reward?</b> and <b>How do we live it in our day?</b>' },
    { title: 'My day with adhkar', tagline: 'Waking up · morning · going out and riding · Bismillah · after prayer · evening · Ayat al-Kursi · sleep',
      guide: 'In this part we walk through a child’s day <b>from waking up to going to sleep</b>: the first words of the morning, the morning fortress, the du‘a for going out and riding, «Bismillah» before every action, the treasure after prayer, the evening fortress, Ayat al-Kursi and the adhkar for sleep.' },
    { title: 'Dhikr that never stops', tagline: 'Ending a gathering · a tongue moist with dhikr · the Shield Plan',
      guide: 'In this last part we learn <b>the secret of keeping going</b>: we end our gatherings with dhikr, we keep doing a little every day so the tongue stays moist with the remembrance of Allah, and then we make the daily <b>Shield Plan</b> with the family.' }
  ];
  function en(o, v) { if (o && typeof o === 'object' && v != null) o.en = v; }
  B.forEach(function (p, k) {
    var s = PARTS_EN[k]; if (!s) return;
    en(p.title, s.title); en(p.tagline, s.tagline); en(p.data.guide, s.guide);
    p.data.stations.forEach(function (st) {
      var e = E[st.id]; if (!e) return;
      var x = e.station || {}, S = e.story || {};
      en(st.title, x.title); en(st.teach, x.teach); en(st.action, x.action); en(st.key, S.key || x.key);
      if (S.flip && st.flip) { en(st.flip.claim, S.flip.claim); en(st.flip.bust, S.flip.bust); }
      var evs = [].concat(st.evidence), xe = x.evidence || [];
      evs.forEach(function (ev, i) {
        var t = xe[i]; if (!t) return;
        if (ev.kind === 'ayah') { if (ev.ref && typeof ev.ref === 'object') ev.ref.en = t.source; if (EN) ev.explain = { ar: '', en: t.text }; }
        else { if (ev.text) ev.text.en = t.text; if (ev.source) ev.source.en = t.source; }
      });
      window.STORIES_EN[st.id] = S;
    });
  });
})();
