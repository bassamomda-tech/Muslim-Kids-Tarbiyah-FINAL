// data/stories/cave.js — Seerah · غارُ حِراء وبدءُ الوحي
// Sources: صحيح البخاري (بدء الوحي ٣) · صحيح مسلم · الرحيق المختوم · ابن كثير
window.HISN_STORIES = window.HISN_STORIES || {};
HISN_STORIES.cave = [
  {
    icon: '📖', scene: 'night', character: '🧔', endCharacter: '🌟',
    title: { ar: '«اقرَأ!» — أوَّلُ نورِ الوَحي', en: '"Read!" — The First Light of Revelation' },
    pages: [
      { scene: 'desert', character: '🧔',
        text: {
          ar: 'لمّا بَلَغَ النبيُّ ﷺ الأربَعينَ مِن عُمرِه، صارَ يُحِبُّ <b>الخَلوةَ</b> — أي البُعدَ عن النّاسِ لِيَتَفَكَّرَ ويَتَعَبَّد. كانَ يَنظُرُ إلى عِبادةِ قَومِهِ للأصنامِ فيَحزَن، ويَبحَثُ عن الحَقّ.<br><br>فكانَ يَذهَبُ إلى غارٍ صَغيرٍ في أعلى جَبَلٍ قُربَ مَكّة، اسمُهُ <b>غارُ حِراء</b>. يَصعَدُ الجَبَلَ بِنَفسِه، ويَحمِلُ معه طَعاماً وماءً، ويَبقى الأيّامَ يَتَعَبَّدُ لله وَحدَه، يَتَفَكَّرُ في خَلقِ السَّماواتِ والأرض.',
          en: 'When the Prophet ﷺ reached the age of forty, he came to love <b>seclusion</b> — withdrawing from people to reflect and worship. He would watch his people worshiping idols and feel sorrow, searching for the truth.<br><br>So he would go to a small cave high on a mountain near Makkah, called the <b>Cave of Hira</b>. He would climb the mountain himself, carry food and water, and stay for days worshiping Allah alone, reflecting on the creation of the heavens and the earth.',
        } },
      { scene: 'night', character: '😯',
        text: {
          ar: 'وفي لَيلةٍ مُبارَكةٍ مِن شَهرِ رَمَضان، بَينَما النبيُّ ﷺ في الغار، حَدَثَ أمرٌ عَظيمٌ غَيَّرَ التّاريخَ كُلَّه!<br><br>جاءَهُ <b>المَلَكُ جِبريلُ</b> عليه السَّلام فَجأة، وقالَ له: <b>«اقرَأ!»</b><br><br>فقالَ النبيُّ ﷺ مُتَعَجِّباً وخائفاً: «ما أنا بِقارئ» — أي: لا أعرِفُ القِراءة! فلم يَكُنْ ﷺ يَقرَأُ ولا يَكتُب. فأخَذَهُ جِبريلُ وضَمَّهُ ضَمّةً شَديدة، ثُمَّ أرسَلَهُ وقال: «اقرَأ!» فقالَ مَرّةً أُخرى: «ما أنا بِقارئ».',
          en: 'And on a blessed night in the month of Ramadan, while the Prophet ﷺ was in the cave, something tremendous happened that changed all of history!<br><br>The <b>angel Jibril</b> came to him suddenly and said: <b>"Read!"</b><br><br>The Prophet ﷺ replied, astonished and afraid: "I cannot read" — he ﷺ did not know how to read or write. So Jibril took him and embraced him tightly, then released him and said: "Read!" Again he said: "I cannot read."',
        } },
      { scene: 'night', character: '📖',
        text: {
          ar: 'ضَمَّهُ جِبريلُ ثَلاثَ مَرّات، ثُمَّ تَلا عليه أوَّلَ آياتٍ نَزَلَتْ مِن القرآنِ الكَريم:<br><br><b>﴿اقرَأْ بِاسْمِ رَبِّكَ الَّذي خَلَق ۝ خَلَقَ الإِنسانَ مِن عَلَق ۝ اقرَأْ ورَبُّكَ الأكرَم ۝ الَّذي عَلَّمَ بِالقَلَم ۝ عَلَّمَ الإِنسانَ ما لَم يَعلَم﴾</b> [العلق: ١–٥]<br><br>كانَت هذه أوَّلَ كَلِماتِ اللهِ تَنزِلُ على نَبيِّه! ابتَدَأَتِ الرِّسالةُ بِكَلِمةِ <b>«اقرَأ»</b> — لأنَّ العِلمَ والقِراءةَ بِدايةُ كُلِّ خَير. وانظُرْ: ذَكَرَ اللهُ القَلَمَ والتَّعليمَ في أوَّلِ آيةٍ نَزَلَتْ!',
          en: 'Jibril embraced him three times, then recited to him the first verses ever revealed of the Holy Quran:<br><br><b>"Read in the name of your Lord who created — created man from a clinging clot. Read, and your Lord is the Most Generous, who taught by the pen — taught man what he knew not."</b><br><br>These were the first words of Allah descending upon His Prophet! The message began with the word <b>"Read"</b> — because knowledge and reading are the beginning of all good. And notice: Allah mentioned the pen and teaching in the very first verse revealed!',
        },
        choice: {
          q: { ar: 'بِأيِّ كَلِمةٍ ابتَدَأَ القرآنُ الكَريم؟ ولماذا؟', en: 'With which word did the Quran begin? And why?' },
          opts: [
            { t: { ar: '«اقرَأ» — لأنَّ العِلمَ أساسُ كُلِّ خَير', en: '"Read" — because knowledge is the basis of all good' }, c: true,
              exp: { ar: 'نَعَم! بَدَأَ الدِّينُ بِالعِلمِ والقِراءةِ والقَلَم.', en: 'Yes! The religion began with knowledge, reading and the pen.' } },
            { t: { ar: '«قاتِل» — لأنَّ الدِّينَ حَرب', en: '"Fight" — because the religion is war' }, c: false,
              exp: { ar: 'لا — بَدَأَ بِالعِلمِ والرَّحمة، لا بِالقِتال.', en: 'No — it began with knowledge and mercy, not fighting.' } },
            { t: { ar: '«اجمَعْ» — لأنَّ الدِّينَ مال', en: '"Gather" — because the religion is wealth' }, c: false,
              exp: { ar: 'لا — أوَّلُ كَلِمةٍ كانَتْ «اقرَأ»، دَعوةً للعِلم.', en: 'No — the first word was "Read," a call to knowledge.' } },
          ],
        } },
      { scene: 'desert', character: '😟',
        text: {
          ar: 'رَجَعَ النبيُّ ﷺ إلى بَيتِهِ وقَلبُهُ يَرتَجِفُ مِن هَولِ ما رأى، فقال: «زَمِّلوني زَمِّلوني!» — أي غَطّوني! فغَطَّتْهُ زَوجَتُهُ الوَفيّةُ <b>خَديجةُ</b> رَضيَ اللهُ عنها، حتّى ذَهَبَ عنه الخَوف.<br><br>ثُمَّ حَدَّثَها بِما حَدَث. فطَمأنَتْهُ بِكَلِماتٍ عَظيمةٍ خالِدة: «كَلّا واللهِ، لا يُخزيكَ اللهُ أبَداً! إنَّكَ لَتَصِلُ الرَّحِم، وتَحمِلُ الكَلَّ، وتَكسِبُ المَعدوم، وتَقري الضَّيف، وتُعينُ على نَوائبِ الحَقّ». أيْ: مَن كانَ بِهذا الخُلُقِ الحَسَنِ لن يُخزيهِ اللهُ!',
          en: 'The Prophet ﷺ returned home, his heart trembling from the awe of what he had seen, and said: "Cover me! Cover me!" So his faithful wife <b>Khadijah</b> covered him until his fear went away.<br><br>Then he told her what had happened. She reassured him with great, timeless words: "By Allah, Allah will never disgrace you! You keep good ties with relatives, you carry the burdens of the weak, you give to the needy, you honor the guest, and you help in times of hardship." Meaning: whoever has such good character, Allah will never disgrace him!',
        } },
      { scene: 'madinah', character: '👳',
        text: {
          ar: 'ثُمَّ ذَهَبَتْ خَديجةُ بِالنبيِّ ﷺ إلى ابنِ عَمِّها <b>وَرَقةَ بنِ نَوفَل</b>، وكانَ شَيخاً كَبيراً عالِماً قَرَأَ الكُتُبَ القَديمة. فلمّا سَمِعَ القِصّة، قالَ بِفَرَح: <b>«هذا النّاموسُ الَّذي نَزَّلَ اللهُ على موسى!»</b> — أي المَلَكُ جِبريلُ نَفسُهُ الَّذي جاءَ الأنبياءَ مِن قَبل.<br><br>ثُمَّ قال: «يا لَيتَني أكونُ حَيّاً حينَ يُخرِجُكَ قَومُك». فتَعَجَّبَ النبيُّ ﷺ: «أوَمُخرِجِيَّ هُم؟» فقالَ وَرَقة: «نَعَم، ما جاءَ أحَدٌ بِمِثلِ ما جِئتَ بِهِ إلّا عُودِيَ». عَرَفَ النبيُّ ﷺ أنَّ الطَّريقَ سَيَكونُ صَعباً، لكنَّهُ طَريقُ الحَقّ.',
          en: 'Then Khadijah took the Prophet ﷺ to her cousin <b>Waraqah ibn Nawfal</b>, an old, learned man who had read the ancient scriptures. When he heard the story, he said joyfully: <b>"This is the same angel that Allah sent down to Musa!"</b> — meaning Jibril himself, who came to the prophets before.<br><br>Then he said: "I wish I were young when your people drive you out." The Prophet ﷺ was surprised: "Will they drive me out?" Waraqah said: "Yes — no one has ever brought the like of what you bring without being opposed." The Prophet ﷺ understood the road would be hard — but it was the road of truth.',
        } },
      { scene: 'garden', character: '🌟',
        text: {
          ar: 'في هذه اللَّيلةِ المُبارَكةِ بَدَأَتْ أعظَمُ رِسالةٍ في تاريخِ البَشَريّة! بَدَأَ نُزولُ <b>القرآنِ الكَريم</b> الَّذي سَيَهدي النّاسَ إلى رَبِّهِم، ويُخرِجُهُم مِن الظُّلُماتِ إلى النور.<br><br>وتَعَلَّمنا مِن هذه القِصّة:<br>💎 أنَّ العِلمَ والقِراءةَ أوَّلُ ما أمَرَ به الإسلام<br>💎 أنَّ خَديجةَ كانَت نِعمَ الزَّوجةِ الَّتي تُسانِدُ زَوجَها<br>💎 أنَّ صاحِبَ الأخلاقِ الحَسَنةِ يَحفَظُهُ الله<br>💎 أنَّ طَريقَ الحَقِّ فيهِ صُعوبات، لكنَّ نِهايَتَهُ النَّصرُ والنّور<br><br>قالَ ﷺ: «خَيرُكُم مَن تَعَلَّمَ القرآنَ وعَلَّمَه». فأحِبَّ القرآن، واقرَأهُ، واعمَلْ بِه.',
          en: 'On this blessed night, the greatest message in the history of humanity began! The descent of the <b>Holy Quran</b> began — which would guide people to their Lord and bring them out of darkness into light.<br><br>From this story we learned:<br>💎 That knowledge and reading are the first things Islam commanded<br>💎 That Khadijah was the best of wives, supporting her husband<br>💎 That whoever has good character, Allah protects him<br>💎 That the road of truth has hardships, but its end is victory and light<br><br>He ﷺ said: "The best of you is the one who learns the Quran and teaches it." So love the Quran, read it, and act upon it.',
        } },
    ],
    quiz: [
      { q: { ar: 'أينَ كانَ النبيُّ ﷺ حينَ نَزَلَ عليه الوَحيُ أوَّلَ مَرّة؟', en: 'Where was the Prophet ﷺ when revelation first came to him?' },
        opts: [
          { t: { ar: 'في غارِ حِراء', en: 'In the Cave of Hira' }, c: true },
          { t: { ar: 'في الكَعبة', en: 'In the Kaʿbah' }, c: false },
          { t: { ar: 'في بَيتِه', en: 'In his house' }, c: false },
        ] },
      { q: { ar: 'ما أوَّلُ كَلِمةٍ نَزَلَتْ مِن القرآن؟', en: 'What was the first word revealed of the Quran?' },
        opts: [
          { t: { ar: '«اقرَأ»', en: '"Read"' }, c: true },
          { t: { ar: '«صَلِّ»', en: '"Pray"' }, c: false },
          { t: { ar: '«صُمْ»', en: '"Fast"' }, c: false },
        ] },
      { q: { ar: 'مَن طَمأنَ النبيَّ ﷺ بَعدَ نُزولِ الوَحي؟', en: 'Who reassured the Prophet ﷺ after the revelation came?' },
        opts: [
          { t: { ar: 'زَوجَتُهُ خَديجةُ رَضيَ اللهُ عنها', en: 'His wife Khadijah' }, c: true },
          { t: { ar: 'عَمُّهُ أبو لَهَب', en: 'His uncle Abu Lahab' }, c: false },
          { t: { ar: 'جارُهُ في مَكّة', en: 'His neighbor in Makkah' }, c: false },
        ] },
    ],
    moral: { ar: 'بَدَأَ الإسلامُ بِكَلِمةِ «اقرَأ» — فالعِلمُ نورٌ، والقرآنُ أعظَمُ نور، وخَيرُنا مَن تَعَلَّمَهُ وعَلَّمَه.', en: 'Islam began with the word "Read" — knowledge is light, the Quran is the greatest light, and the best of us is the one who learns and teaches it.' },
    badge: { icon: '📖', title: { ar: 'صاحِبُ النّور', en: 'Bearer of the Light' } },
    reflect: [
      { ar: 'لماذا بَدَأَ القرآنُ بِالأمرِ بِالقِراءةِ والعِلم؟', en: 'Why did the Quran begin with the command to read and to learn?' },
      { ar: 'كيفَ نَجعَلُ القرآنَ جُزءاً مِن يَومِنا كُلَّ يَوم؟', en: 'How can we make the Quran a part of every single day?' },
      { ar: 'كيفَ نُسانِدُ مَن نُحِبُّ كما سانَدَتْ خَديجةُ النبيَّ ﷺ؟', en: 'How can we support those we love, as Khadijah supported the Prophet ﷺ?' },
    ],
    didYouKnow: [
      { ar: 'أوَّلُ ما نَزَلَ مِن القرآنِ خَمسُ آياتٍ مِن سورةِ العَلَق. — رواه البخاري ٣', en: 'The first revelation was five verses from Surat al-ʿAlaq. — Bukhari 3' },
      { ar: 'كانَ النبيُّ ﷺ أُمّيّاً لا يَقرَأُ ولا يَكتُب، وهذا مِن أعظَمِ الأدِلّةِ على صِدقِه. — المصدر: ابن كثير', en: 'The Prophet ﷺ was unlettered — he could not read or write — which is among the greatest proofs of his truthfulness. — Source: Ibn Kathir' },
      { ar: 'نَزَلَ القرآنُ مُنَجَّماً (مُفَرَّقاً) على مَدى ٢٣ سنة، لا مَرّةً واحدة. — المصدر: علوم القرآن', en: 'The Quran was revealed gradually over 23 years, not all at once. — Source: Sciences of the Quran' },
    ],
  },
];
