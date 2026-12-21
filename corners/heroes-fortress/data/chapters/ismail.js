// data/chapters/ismail.js — Era I · Ismail عليه السلام  (زمزم · الفداء · بناء الكعبة)
window.HISN = window.HISN || {}; HISN.chapters = HISN.chapters || {};
HISN.chapters.ismail = {
  id: 'ismail', era: 'prophets', icon: 'kaaba',
  name: { ar: 'إسْماعيلُ عليه السلام', en: 'Ismail (Ishmael)' },
  tag:  { ar: 'نبيُّ الفِداءِ وباني الكعبة', en: 'Prophet of sacrifice & builder of the Kaaba' },
  accent: '#B8893C', accent2: '#D4A94E',
  greeting: { ar: 'أهلاً يا بطل! إسماعيلُ عليه السلام عَلَّمَنا الطّاعةَ والصبر. منه خرجَ ماءُ زمزم، ومعه بنى أبوهُ إبراهيمُ الكعبةَ المُشَرَّفَة. هيّا نَعيشُ قِصَّتَه!', en: "Hello, hero! Ismail taught us obedience and patience. Through him Zamzam sprang forth, and with him his father Ibrahim built the sacred Kaaba. Let's live his story!" },

  knowledge: {
    didYouKnow: { ar: 'مِن نَسْلِ إسماعيلَ عليه السلام جاءَ نبيُّنا محمدٌ ﷺ، ومِن قِصَّتِه تعلَّمنا السَّعيَ بينَ الصَّفا والمروةِ في الحَجّ.', en: 'From the line of Ismail came our Prophet Muhammad ﷺ, and from his story we learn the walk between Safa and Marwa in Hajj.' },
    who: {
      ar: 'إسماعيلُ عليه السلام هو ابنُ <b>إبراهيمَ</b> الخليل، وُلِدَ بعدَ دعاءٍ طويل. تركه أبوهُ وأُمُّه هاجرُ رَضيعاً في وادي <b>مكّةَ</b> بأمرِ الله، فَفَجَّرَ اللهُ لهم ماءَ <b>زمزم</b>. كبِرَ صابراً مُطيعاً، فكانَ <b>غُلامَ الفِداء</b>، وبنى مع أبيهِ <b>الكعبةَ</b>، وكانَ نبيّاً صادقَ الوَعد.',
      en: 'Ismail was the son of <b>Ibrahim</b> the friend of Allah, born after a long prayer. His father and his mother Hajar left him as a baby in the valley of <b>Makkah</b> by Allah\'s command, and Allah caused the water of <b>Zamzam</b> to gush forth for them. He grew up patient and obedient, becoming the <b>boy of the sacrifice</b>, and with his father he built the <b>Kaaba</b> — a prophet true to his promise.',
    },
    facts: [
      { ar: 'وهبه اللهُ لإبراهيمَ بعدَ دعاءٍ طويلٍ بِغُلامٍ صالح.', en: 'Allah granted him to Ibrahim after a long prayer for a righteous son.' },
      { ar: 'فَجَّرَ اللهُ ماءَ زمزمَ عندَ قدميهِ وهو رضيع.', en: 'Allah caused Zamzam to gush at his feet while he was a baby.' },
      { ar: 'كانَ غُلامَ الفِداء، فداهُ اللهُ بِكَبْشٍ عظيم.', en: 'He was the boy of the sacrifice; Allah ransomed him with a great ram.' },
      { ar: 'بنى مع أبيهِ إبراهيمَ الكعبةَ، أوّلَ بيتٍ للناس.', en: 'With his father Ibrahim he built the Kaaba, the first house for people.' },
    ],
    timeline: [
      { when:{ar:'المَولِد',en:'Birth'}, what:{ar:'وُلِدَ لإبراهيمَ بعدَ دعاءٍ ورجاء.',en:'Born to Ibrahim after prayer and hope.'} },
      { when:{ar:'وادي مكّة',en:'Valley of Makkah'}, what:{ar:'تُرِكَ رضيعاً في وادٍ لا ماءَ فيه.',en:'Left as a baby in a waterless valley.'} },
      { when:{ar:'زمزم',en:'Zamzam'}, what:{ar:'فَجَّرَ اللهُ الماءَ عندَ قدميهِ.',en:'Allah burst water forth at his feet.'} },
      { when:{ar:'الفِداء',en:'The Ransom'}, what:{ar:'أطاعَ أمرَ اللهِ ففداهُ بِكَبشٍ عظيم.',en:'He obeyed Allah, who ransomed him with a ram.'} },
      { when:{ar:'بناءُ الكعبة',en:'Building the Kaaba'}, what:{ar:'بنى مع أبيهِ بيتَ اللهِ الحرام.',en:'With his father he built Allah\'s sacred House.'} },
    ],
    ayah: { ar: '﴿ وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ ﴾', ref:{ ar:'البقرة ١٢٧', en:'Al-Baqarah 127' } },
  },

  story: [
    { scene:'ascend', text:{ ar:'بَقِيَ إبراهيمُ عليه السلام زَماناً طَويلاً بِلا وَلَد، فَرَفَعَ يَدَيْهِ إلى السَّماءِ داعِياً: <b>﴿ رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ ﴾</b> [الصافات: ١٠٠]. فاسْتَجابَ اللهُ دُعاءَه، ووَهَبَهُ غُلاماً حَليماً اسْمُهُ <b>إسماعيل</b>. فَفَرِحَ إبراهيمُ فَرَحاً عَظيماً وشَكَرَ رَبَّه.',
      en:'Ibrahim remained for a long time without a child, so he raised his hands to the sky and prayed: <b>"My Lord, grant me a righteous child."</b> Allah answered his prayer and granted him a gentle boy named <b>Ismail</b>. Ibrahim rejoiced greatly and thanked his Lord.' } },
    { scene:'dwellings', text:{ ar:'ثُمَّ أَمَرَ اللهُ إبراهيمَ أَنْ يَأْخُذَ هاجَرَ وطِفْلَها الرَّضيعَ إلى وادٍ بَعيدٍ لا زَرْعَ فيهِ ولا ماء — وهُوَ وادي مكّة — ويَتْرُكَهُما هُناك. فَفَعَلَ إبراهيمُ واثِقاً بِرَبِّهِ. سَأَلَتْهُ هاجَر: «آللهُ أَمَرَكَ بِهذا؟» قالَ: نَعَم. قالَتْ بِثِقَةٍ: <b>«إِذَنْ لَنْ يُضَيِّعَنا الله»</b>.',
      en:'Then Allah commanded Ibrahim to take Hajar and her infant to a distant valley with no crops and no water — the valley of Makkah — and leave them there. Ibrahim did so, trusting his Lord. Hajar asked him: "Did Allah command you to do this?" He said: Yes. She said with trust: <b>"Then Allah will not abandon us."</b>' },
      choice:{ q:{ar:'لِماذا تَرَكَتْ هاجَرُ خَوْفَها واطْمَأَنَّتْ؟',en:'Why did Hajar let go of her fear and feel at peace?'},
        opts:[
          { t:{ar:'لِأَنَّها وَثِقَتْ أَنَّ اللهَ لَنْ يَتْرُكَها',en:'Because she trusted that Allah would not abandon her'}, c:true, exp:{ar:'نعم! التَّوَكُّلُ على اللهِ يَمْلَأُ القَلْبَ طُمَأْنينَة. هاجَرُ سَعَتْ وعَمِلَتْ، ووَثِقَتْ بِاللهِ لِلباقي.',en:'Yes! Trusting Allah fills the heart with peace. Hajar still worked and tried, and trusted Allah for the rest.'} },
          { t:{ar:'لِأَنَّها لَمْ تَكُنْ تُحِبُّ طِفْلَها',en:'Because she did not love her child'}, c:false, exp:{ar:'لا، بَلْ أَحَبَّتْهُ كَثيراً، لكِنَّها وَثِقَتْ بِاللهِ الَّذي أَمَرَ بِذلِك.',en:'No — she loved him dearly, but she trusted Allah who commanded it.'} },
          { t:{ar:'لِأَنَّ الوادي كانَ مَليئاً بِالماء',en:'Because the valley was full of water'}, c:false, exp:{ar:'لا، فالوادي كانَ صَحْراءَ بِلا ماء، لكِنَّ اللهَ لا يُضَيِّعُ مَنْ تَوَكَّلَ عَلَيْه.',en:'No — the valley was a waterless desert, but Allah never wastes the one who trusts Him.'} },
        ] } },
    { scene:'dwellings', text:{ ar:'بَقِيَتْ هاجَرُ مع طِفْلِها، ومَعَها قَليلٌ مِنَ الماءِ والتَّمْر. فَلَمّا نَفِدَ الماءُ وعَطِشَ الطِّفْلُ وبَكى، لَمْ تَجْلِسْ هاجَرُ تَنْتَظِر، بَلْ صَعِدَتْ جَبَلَ <b>الصَّفا</b> تَبْحَثُ عَنْ ماء، ثُمَّ جَرَتْ إلى جَبَلِ <b>المروة</b>، سَبْعَ مَرّاتٍ ذَهاباً وإِياباً.',
      en:'Hajar stayed with her child, with a little water and dates. When the water ran out and the child grew thirsty and cried, Hajar did not sit and wait — she climbed Mount <b>Safa</b> searching for water, then ran to Mount <b>Marwa</b>, seven times back and forth.' } },
    { scene:'spring', text:{ ar:'وبَيْنَما الطِّفْلُ يَبْكي ويَضْرِبُ الأَرْضَ بِقَدَمِه، فَجَّرَ اللهُ تَحْتَ قَدَمَيْهِ <b>عَيْنَ ماءٍ عَجيبَة</b>! فَفَرِحَتْ هاجَرُ وأَخَذَتْ تَجْمَعُ الماءَ وتَقولُ: «زَمْ زَمْ» (أَيِ اجْتَمِعي). فَسُمِّيَتْ <b>زمزم</b>، ولَمْ تَتَوَقَّفْ إلى يَوْمِنا هذا.',
      en:'While the child cried and struck the ground with his foot, Allah burst forth beneath his feet <b>an amazing spring of water</b>! Hajar rejoiced and began gathering the water, saying: "Zam zam" (gather). So it was named <b>Zamzam</b>, and it has not stopped flowing to this very day.' } },
    { scene:'garden', text:{ ar:'رَأَتِ الطُّيورُ الماءَ فَحامَتْ حَوْلَه، فَعَلِمَ النّاسُ أَنَّ هُناكَ ماء. فَجاءَتْ قَبيلَةٌ كَريمَةٌ واسْتَأْذَنَتْ هاجَرَ أَنْ تَسْكُنَ مَعَها، فَعاشَتْ مكّةُ وكَبِرَ إسماعيلُ بَيْنَهُمْ، وتَعَلَّمَ لُغَتَهُمْ، وصارَ غُلاماً صابِراً طَيِّبَ القَلْب.',
      en:'Birds saw the water and circled above it, so people knew there was water there. A noble tribe came and asked Hajar\'s permission to settle nearby, so Makkah came alive. Ismail grew up among them, learned their language, and became a patient, kind-hearted boy.' } },
    { scene:'ascend', text:{ ar:'ولَمّا كَبِرَ إسماعيلُ، رَأى إبراهيمُ في مَنامِهِ أَنَّهُ يَذْبَحُ ابْنَهُ — ورُؤْيا الأَنْبِياءِ حَقّ. فَأَخْبَرَ إسماعيلَ بِرِفْق، فَقالَ الغُلامُ المُطيع: <b>«يا أَبَتِ افْعَلْ ما تُؤْمَر، سَتَجِدُني إِنْ شاءَ اللهُ مِنَ الصّابِرين»</b>. فَسَلَّمَ الاثْنانِ لِأَمْرِ الله.',
      en:'When Ismail had grown, Ibrahim saw in his dream that he was sacrificing his son — and the dreams of prophets are true. He told Ismail gently, and the obedient boy said: <b>"O my father, do as you are commanded; you will find me, Allah willing, among the patient."</b> So the two submitted to Allah\'s command.' } },
    { scene:'ram', text:{ ar:'وبَيْنَما إبراهيمُ يَهُمُّ بِتَنْفيذِ الأَمْر، ناداهُ الله: <b>«قَدْ صَدَّقْتَ الرُّؤْيا!»</b> — فَقَدْ كانَ الاخْتِبارُ في الطّاعَةِ لا في الذَّبْح. وفَداهُ اللهُ بِكَبْشٍ عَظيمٍ نَزَلَ مِنَ السَّماء. ومِنْ هُنا صارَ المُسْلِمونَ يَذْبَحونَ في <b>عيدِ الأَضْحى</b> شُكْراً لله.',
      en:'As Ibrahim was about to carry out the command, Allah called him: <b>"You have fulfilled the vision!"</b> — for the test was in obedience, not in the sacrifice itself. Allah ransomed Ismail with a great ram sent down from heaven. From this, Muslims sacrifice on <b>Eid al-Adha</b> in thanks to Allah.' } },
    { scene:'kaaba', text:{ ar:'ثُمَّ أَمَرَ اللهُ إبراهيمَ وإسماعيلَ أَنْ يَبْنِيا بَيْتَهُ المُقَدَّس. فَرَفَعا قَواعِدَ <b>الكعبةِ</b> مَعاً: إسماعيلُ يُناوِلُ الحِجارَةَ وإبراهيمُ يَبْني، وهُما يَدْعُوان: <b>﴿ رَبَّنَا تَقَبَّلْ مِنَّا ﴾</b>. فَصارَتِ الكعبةُ أَوَّلَ بَيْتٍ للنّاس، وقِبْلَةَ المُسْلِمين، يَقْصِدونَها لِلحَجِّ مِنْ كُلِّ مَكان.',
      en:'Then Allah commanded Ibrahim and Ismail to build His sacred House. They raised the foundations of the <b>Kaaba</b> together: Ismail handing the stones and Ibrahim building, both praying: <b>"Our Lord, accept this from us."</b> The Kaaba became the first house for people and the qiblah of the Muslims, who travel to it for Hajj from everywhere.' } },
  ],

  traits: [
    { ar:'الطّاعة', en:'Obedience' }, { ar:'الصبر', en:'Patience' },
    { ar:'التوكّل', en:'Trust in Allah' }, { ar:'صِدْقُ الوَعد', en:'True to his word' },
  ],
  lessons: [
    { icon:'🤝', color:'#B8893C', title:{ar:'بِرُّ الوالِدَيْن',en:'Honour your parents'},
      body:{ar:'أَطاعَ إسماعيلُ أباهُ في أَصْعَبِ أَمْرٍ بِحُبٍّ ورِضا، ولَمْ يَعْتَرِض. بِرُّ الوالِدَيْنِ مِنْ أَحَبِّ الأَعْمالِ إلى الله.',en:'Ismail obeyed his father in the hardest command, with love and acceptance, never objecting. Honouring parents is among the most beloved deeds to Allah.'},
      apply:{ar:'أُطيعُ والِديَّ وأُساعِدُهُما في الخَيْرِ بِوَجْهٍ بَشوش.',en:'I obey and help my parents in what is good, with a cheerful face.'} },
    { icon:'⏳', color:'#D4A94E', title:{ar:'الصَّبْرُ الجَميل',en:'Beautiful patience'},
      body:{ar:'صَبَرَ إسماعيلُ رَضيعاً على العَطَش، وصَبَرَ غُلاماً على الاخْتِبارِ العَظيم. الصَّبْرُ مِفْتاحُ الفَرَج.',en:'Ismail was patient as a thirsty baby and patient as a boy in the great test. Patience is the key to relief.'},
      apply:{ar:'أَصْبِرُ وأَهْدَأُ عِنْدَ الصُّعوباتِ ولا أَجْزَع.',en:'I stay patient and calm in difficulties and do not panic.'} },
    { icon:'🤲', color:'#2980B9', title:{ar:'اسْعَ وتَوَكَّلْ',en:'Strive and trust'},
      body:{ar:'لَمْ تَجْلِسْ هاجَرُ تَنْتَظِر، بَلْ سَعَتْ بَيْنَ الجَبَلَيْنِ ووَثِقَتْ بِالله، فَجاءَها الماء. اعْمَلْ بِأَسْبابِكَ وتَوَكَّلْ على رَبِّك.',en:'Hajar did not sit and wait — she ran between the two hills and trusted Allah, and the water came. Take your means and trust your Lord.'},
      apply:{ar:'أَبْذُلُ جُهْدي في عَمَلي ثُمَّ أَتَوَكَّلُ على اللهِ في النَّتيجَة.',en:'I give my best effort, then trust Allah for the result.'} },
    { icon:'🐑', color:'#8E44AD', title:{ar:'التَّسْليمُ لأَمْرِ الله',en:'Submit to Allah\'s command'},
      body:{ar:'سَلَّمَ إبراهيمُ وإسماعيلُ لِأَمْرِ اللهِ ولَوْ كانَ صَعْباً، فَأَبْدَلَهُمُ اللهُ خَيْراً وأَكْرَمَهُما. طاعَةُ اللهِ فيها الخَيْرُ كُلُّه.',en:'Ibrahim and Ismail submitted to Allah\'s command even when it was hard, so Allah replaced it with something better and honoured them. In obeying Allah lies all good.'},
      apply:{ar:'أُطيعُ أَمْرَ اللهِ واثِقاً بِحِكْمَتِهِ ولَوْ لَمْ أَفْهَمْ كُلَّ شَيء.',en:'I obey Allah\'s command, trusting His wisdom even when I don\'t understand everything.'} },
    { icon:'🤞', color:'#1ABC9C', title:{ar:'صِدْقُ الوَعد',en:'Keep your promises'},
      body:{ar:'مَدَحَ اللهُ إسماعيلَ فقال: <b>﴿ إِنَّهُ كَانَ صَادِقَ الْوَعْدِ ﴾</b>. مَنْ وَعَدَ بِشَيءٍ وَفى بِهِ.',en:'Allah praised Ismail, saying: <b>"He was true to his promise."</b> Whoever promises something, fulfils it.'},
      apply:{ar:'إِذا وَعَدْتُ بِشَيءٍ أَفي بِهِ ولا أُخْلِف.',en:'When I promise something, I keep it and never break my word.'} },
  ],

  memorize: {
    hadith:{ ar:'«مَن بنى مسجدًا لله بنى اللهُ له في الجنّة مثلَه»', en:"\"Whoever builds a mosque for Allah, Allah builds for him the like of it in Paradise.\"", ref:{ ar:'[رواه البخاري ٤٥٠، ومسلم ٥٣٣ · صحيح]', en:'[Bukhari 450 & Muslim 533 · sahih]' } },
    ayah:{ ar:'﴿ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ ﴾', ref:{ ar:'البقرة ١٢٧', en:'Al-Baqarah 127' } },
    dua: { ar:'رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ', ref:{ ar:'دعاءُ إبراهيم — الصافّات ١٠٠', en:'Ibrahim\'s du\'a — As-Saffat 100' } },
    pledge:{
      title:{ ar:'عهدُ البطل', en:"The Hero's Pledge" },
      lines:[
        { ar:'أُطيعُ والِديَّ وأُحْسِنُ إِلَيْهِما.', en:'I will obey my parents and be good to them.' },
        { ar:'أَصْبِرُ على الصُّعوباتِ ولا أَجْزَع.', en:'I will be patient in hardship and not panic.' },
        { ar:'أَسْعى وأَعْمَلُ ثُمَّ أَتَوَكَّلُ على الله.', en:'I will strive and work, then trust in Allah.' },
        { ar:'أَفي بِوَعْدي كما كانَ إسماعيلُ صادِقَ الوَعد.', en:'I will keep my word, as Ismail was true to his promise.' },
      ],
    },
  },

  activities: [
    { type:'quiz', title:{ar:'اختبارٌ سريع',en:'Quick Quiz'},
      questions:[
        { q:{ar:'ما اسْمُ الماءِ الَّذي فَجَّرَهُ اللهُ لإسماعيلَ وأُمِّه؟',en:'What is the water Allah burst forth for Ismail and his mother?'},
          options:[{ar:'زمزم',en:'Zamzam'},{ar:'النيل',en:'The Nile'},{ar:'الفُرات',en:'The Euphrates'}], answer:0 },
        { q:{ar:'ماذا بنى إبراهيمُ وإسماعيلُ معاً؟',en:'What did Ibrahim and Ismail build together?'},
          options:[{ar:'الكعبة',en:'The Kaaba'},{ar:'سفينة',en:'An ark'},{ar:'قصراً',en:'A palace'}], answer:0 },
        { q:{ar:'بِمَ فدى اللهُ إسماعيلَ عليه السلام؟',en:'With what did Allah ransom Ismail?'},
          options:[{ar:'بِكَبْشٍ عظيم',en:'A great ram'},{ar:'بِمالٍ كثير',en:'Much wealth'},{ar:'بِناقة',en:'A she-camel'}], answer:0 },
      ] },
    { type:'order', title:{ar:'رتّبِ قصةَ إسماعيل',en:'Put Ismail\'s story in order'},
      items:[
        {ar:'وهبَ اللهُ إبراهيمَ إسماعيل',en:'Allah granted Ibrahim a son, Ismail'},
        {ar:'تركهما إبراهيمُ في وادي مكّةَ بأمرِ الله',en:'Ibrahim left them in Makkah\'s valley by Allah\'s command'},
        {ar:'سعتْ هاجرُ بين الصفا والمروة',en:'Hajar ran between Safa and Marwa'},
        {ar:'فجّرَ اللهُ ماءَ زمزم',en:'Allah burst forth the water of Zamzam'},
        {ar:'بنى إبراهيمُ وإسماعيلُ الكعبة',en:'Ibrahim and Ismail built the Kaaba'},
      ] },
    { type:'whoAmI', title:{ar:'مَن أنا؟',en:'Who am I?'},
      clues:[
        {ar:'وُلِدتُ لإبراهيمَ بعدَ دعاءٍ طويل.',en:'I was born to Ibrahim after a long prayer.'},
        {ar:'خرجَ ماءُ زمزمَ عندَ قدميَّ وأنا رضيع.',en:'Zamzam sprang at my feet when I was a baby.'},
        {ar:'فداني اللهُ بِكبشٍ عظيم.',en:'Allah ransomed me with a great ram.'},
        {ar:'بنيتُ الكعبةَ مع أبي إبراهيم.',en:'I built the Kaaba with my father Ibrahim.'},
      ],
      options:[{ar:'إسماعيل',en:'Ismail'},{ar:'إسحاق',en:'Ishaq'},{ar:'آدم',en:'Adam'}], answer:0 },
  ],

  treasures: {
    medal:{ ar:'وِسامُ الطّاعةِ والفِداء', en:'Medal of Obedience & Sacrifice' },
    stickers:[
      { icon:'kaaba', color:'#3A3A3A', title:{ar:'بيتُ الله',en:"Allah's House"} },
      { icon:'gem',   color:'#2A87B0', title:{ar:'ماءُ زمزم',en:'Water of Zamzam'} },
      { icon:'heart', color:'#8E44AD', title:{ar:'قلبٌ مُطيع',en:'An Obedient Heart'} },
      { icon:'star',  color:'#F4D03F', title:{ar:'نجمُ الفِداء',en:'Star of Sacrifice'} },
    ],
    moral:{ ar:'الطّاعةُ والتسليمُ للهِ بَرَكةٌ ونجاة؛ ومَن أطاعَ اللهَ وبَرَّ والديهِ رفعه الله وأكرمه.', en:'Obedience and submission to Allah bring blessing and rescue; whoever obeys Allah and honours their parents, Allah raises and honours them.' },
    reflect:[
      { ar:'متى يَصعُبُ عليك أن تُطيعَ والديك أو أمرَ الله؟ كيف تتغلّبُ على ذلك؟', en:'When is it hard for you to obey your parents or Allah\'s command? How can you overcome that?' },
      { ar:'إسماعيلُ كان صادقَ الوعد. هل تَفي بوعودِك دائماً، حتى الصغيرةَ منها؟', en:'Ismail was true to his promise. Do you always keep your promises, even the small ones?' },
    ],
  },
};
