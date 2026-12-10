/* ════════════════════════════════════════════════════════════════
   akhlaq-en-data.js — English edition of «أخلاق الطفل المسلم»
   («Good Manners of the Muslim Child»). Loaded after akhlaq-book-data.js
   and akhlaq-en-text.js (window.AKHLAQ_EN_TEXT: the translated stories and
   station texts). Adds the English text to every station (title, teach,
   evidence meaning and source, wrong idea, task, key idea) and builds
   window.STORIES_EN for book2.js (?lang=en).
   The Qur'an stays in its Arabic Uthmani text from the site's verified
   data; the English gives its meaning with the reference.
   ════════════════════════════════════════════════════════════════ */
(function () {
  var E = window.AKHLAQ_EN_TEXT, B = window.AKHLAQ_BOOK, EN = new URLSearchParams(location.search).get('lang') === 'en';
  if (!E || !B) return;
  window.STORIES_EN = window.STORIES_EN || {};
  var SEASONS_EN = [
    { title: 'My manners with Allah and with myself', tagline: 'Manners with Allah and His Messenger ﷺ, truthfulness, trustworthiness, patience, modesty and humility',
      guide: 'In this part we learn that good character lives in the heart and shows in our words and actions, that Allah sees us everywhere, and how to be truthful, trustworthy, patient and humble.' },
    { title: 'My manners at home and with people', tagline: 'Parents, relatives, friends, neighbours and guests, and the manners of my day',
      guide: 'In this part we live with our heroes at home and among people: kindness to parents, keeping ties with relatives, the rights of neighbours, honouring guests, and the manners of eating, sleeping, asking permission and greeting with salam.' },
    { title: 'My manners on the road, in the mosque and at play', tagline: 'Manners of the road and the mosque, helping each other and playing, and bad habits to avoid',
      guide: 'In this part we go out with our heroes to the road, the mosque and the playground: we learn to help each other and to be gentle with animals, and we keep away from anger, envy, backbiting and cheating.' }
  ];
  B.forEach(function (p, k) {
    var s = SEASONS_EN[k];
    p.title.en = s.title; p.tagline.en = s.tagline; p.data.guide.en = s.guide;
    p.data.stations.forEach(function (st) {
      var e = E[st.id]; if (!e) return;
      var x = e.station || {}, S = e.story || {};
      st.title.en = x.title; st.teach.en = x.teach; st.action.en = x.action; st.key.en = x.key;
      if (S.flip) { st.flip.claim.en = S.flip.claim; st.flip.bust.en = S.flip.bust; }
      [].concat(st.evidence).forEach(function (ev) {
        if (ev.kind === 'ayah') { if (x.ayahRef) ev.ref.en = x.ayahRef; if (x.ayahMeaning && EN) ev.explain = { ar: '', en: x.ayahMeaning }; }
        else { if (x.hadith) ev.text.en = x.hadith; if (x.hadithSource) ev.source.en = x.hadithSource; }
      });
      window.STORIES_EN[st.id] = S;
    });
  });
})();
