/* ════════════════════════════════════════════════════════════════
   fm-adhkar-en.js — English front matter of «The Shield of Adhkar» (book 3 of the «Worship Oasis» series,
   24 stories in 4 parts). Mirrors fm-adhkar.js: same keys, structure and order.
   Rendered by book2.js (frontMatter) when BOOK2.fm is set.
   The Arabic Qur'an text comes from adhkar-ayat.js (generated from the verified Uthmani data, wird-data.js);
   hadith with their collection and number. The objectives table is translated from the stations' .obj
   fields (adhkar-book-data.js) and written out here, one row per story, in order.
   ════════════════════════════════════════════════════════════════ */
(function () {
  var AY = window.ADHKAR_AYAT || {};
  /* one row per story, in order: [objectives…], [keywords…] */
  var objectives = [
    [['I know what dhikr means: remembering Allah with my tongue and my heart', 'I know that Allah is with whoever remembers Him'], ['Dhikr', 'The shield']],
    [['I remember Allah when I am scared, and my heart becomes calm', 'I learn the dhikr for wind and rain'], ['Calm', 'Allah is enough for me']],
    [['I know that dhikr is the life of the heart', 'I remember Allah every day, not just now and then'], ['Alive', 'Heedless']],
    [['I learn the two words that are light on the tongue and heavy on the Scale', 'I know that dhikr makes my Scale heavy'], ['The Scale', 'Subḥān Allāh wa bi-ḥamdih']],
    [['I say “Allāhu akbar” when I go up and “Subḥān Allāh” when I go down', 'I remember Allah on the road and on outings'], ['Takbīr', 'Tasbīḥ']],
    [['I know what “Subḥān Allāh” means', 'I know the reward of “Subḥān Allāhil-‘Aẓīm wa bi-ḥamdih”'], ['Declaring Allah perfect', 'A palm tree']],
    [['I know what “Al-ḥamdu lillāh” means', 'I praise Allah in every situation'], ['Praise', 'Blessing']],
    [['I know what “Lā ilāha illallāh” means', 'I know that it is the best dhikr'], ['Tawḥīd', 'Tahlīl']],
    [['I know what “Allāhu akbar” means', 'I learn the words most beloved to Allah'], ['Takbīr', 'Courage']],
    [['I say “Subḥān Allāh wa bi-ḥamdih” a hundred times in my day', 'I count my tasbīḥ on my fingers'], ['Fingertips', 'Foam of the sea']],
    [['I know what “Lā ḥawla wa lā quwwata illā billāh” means', 'I try my best and ask Allah for help'], ['Ḥawqalah', 'The treasure']],
    [['I know that seeking forgiveness is for everyone', 'I ask Allah’s forgiveness and say sorry when I make a mistake'], ['Istighfār', 'Repentance']],
    [['I send blessings on the Prophet ﷺ and know their reward', 'I send them often on Friday'], ['Blessings on the Prophet', 'Friday']],
    [['I learn the dhikr for waking up', 'I start my day by praising Allah'], ['Waking up', 'The rising']],
    [['I learn one of the morning adhkar', 'I know that they protect me all day long'], ['Morning', 'Protection']],
    [['I learn the du’a for leaving the house', 'I learn the dhikr for riding'], ['Trusting Allah', 'Riding']],
    [['I say “Bismillāh” before eating and before any work', 'I know what to say if I forget'], ['Saying Bismillāh', 'Blessing']],
    [['I know the adhkar after prayer, in their order', 'I count my tasbīḥ 33 times on my fingers'], ['After the prayer', 'Completing the hundred']],
    [['I learn “A‘ūdhu bi-kalimātillāhit-tāmmāt…”', 'I know when the evening adhkar are said'], ['Evening', 'Seeking refuge']],
    [['I learn Ayat al-Kursi part by part', 'I know its meaning and its virtue before sleeping'], ['Ayat al-Kursi', 'The Guardian']],
    [['I know the adhkar for sleeping and their steps', 'I learn “Allāhumma bismika amūtu wa aḥyā”'], ['Sleep', 'The surahs of refuge']],
    [['I learn the du’a that wipes away the slips of a gathering', 'I say sorry and put things right if I wrong someone'], ['The gathering', 'Expiation']],
    [['I choose a dhikr and keep it up', 'I know that a little done regularly is most beloved to Allah'], ['Keeping it up', 'A moist tongue']],
    [['I make a daily dhikr plan', 'I know who “the mufarridūn” are'], ['The mufarridūn', 'The plan']]
  ];
  window.BOOK_FM_ADHKAR_EN = {
    ages: 'For ages 3 – 10',
    belongs: { h: 'This book belongs to', name: 'Name', cls: 'Class' },

    imprint: {
      about: 'Muslim Kids’ Tarbiyah is an Islamic educational platform that aims to build a balanced Muslim child’s character through activities, stories and trustworthy content that bring together Islamic knowledge, fun and creativity.',
      lines: ['First edition: 1448 AH / 2026 CE', 'The “Worship Oasis” series — Book 3: “The Shield of Adhkar” — 24 stories in four parts'],
      contact: 'For comments, suggestions and corrections: the “About us” page on our website',
      site: 'tarbiyahkids.uk',
      rights: 'Copyright © Muslim Kids’ Tarbiyah, 2026. You may print and copy this book free of charge for home and educational use. It may not be sold.',
      note: 'The explanations are taken from “The Adhkar Journey” in the “Worship Oasis” corner of our website. The wording of the adhkar comes from the two Sahihs and the Sunan, with the hadith numbers. The verses come from the verified Qur’anic text on the website; for any verse not included there — such as Ayat al-Kursi — we give its meaning and reference.'
    },

    about: {
      h: 'About Muslim Kids’ Tarbiyah',
      vision: { h: 'Our vision', t: 'A Qur’anic generation that is aware, creative and connected to its history and Ummah, contributing to the renewal of society.' },
      goal: { h: 'Our goal', t: 'To plant Islamic values in an enjoyable way, and to help children love their religion and identity through play, stories and activities.' },
      aims: {
        h: 'What we hope for every child',
        lead: 'We want every child — and every adult raising them — to:',
        list: [
          'Know Allah through His names and attributes, and so love Him and honour Him.',
          'Love the Prophet ﷺ and follow his Sunnah and character.',
          'Live with the Qur’an: reciting, memorising, reflecting and acting on it.',
          'Learn their worship as the Prophet ﷺ taught it, and taste its sweetness.',
          'Show good character with family, friends and neighbours.',
          'Feel proud of their religion and of the history and heroes of the Ummah.',
          'Love learning, discover their talents and serve people.'
        ]
      }
    },

    values: {
      ayah: { t: (AY._values || {}).text || '', ref: 'Surah al-Insan 76:25', ex: '“And mention the name of your Lord morning and evening.” Allah commands us to mention His name at the beginning of the day and at its end; dhikr fills a believer’s day from morning until evening.' },
      h: 'Values we grow in this book',
      center: 'Remembering Allah',
      list: [['Calm', 'Remembering Allah calms my heart'], ['Tawḥīd', 'There is no god but Allah'], ['Thankfulness', 'All praise is for Allah in every situation'], ['Honouring Allah', 'Allah is greater than everything'],
        ['Trusting Allah', 'There is no power and no strength except with Allah'], ['Repentance', 'I ask Allah’s forgiveness and turn back to Him'], ['Love for the Prophet ﷺ', 'I send blessings on him often'], ['Keeping it up', 'A little that lasts is better than a lot that stops']],
      cornersH: 'The ten corners of Muslim Kids’ Tarbiyah',
      corners: [['🕋', 'Faith Minaret', '#6C5CE7'], ['🌙', 'Worship Oasis', '#117A8B', 1], ['📖', 'Quran Garden', '#1A9B7B'], ['📜', 'Sunnah Keepers', '#0E6B53'], ['🏘️', 'Our Little District', '#E67E22'],
        ['🏰', 'Heroes Fortress', '#C0392B'], ['🏊', 'Sports Club', '#16A085'], ['🔭', 'Innovators Academy', '#2E86C1'], ['🕌', 'Al-Quds & Ummah', '#8E5A2B'], ['💚', 'Pure Heart', '#1F8A5B']],
      cornersNote: 'This book comes from the “Worship Oasis” corner — “The Adhkar Journey”',
      areasH: 'The parts of this book',
      areas: [['🛡️', 'What is dhikr?', 'Stories 1–5', '#2980B9'], ['⚖️', 'Words that fill the Scale', 'Stories 6–13', '#1F8A5B'],
        ['☀️', 'My day with the adhkar', 'Stories 14–21', '#C0563A'], ['🌿', 'Dhikr that never stops', 'Stories 22–24', '#5B4BA8']]
    },

    why: {
      h: 'Why “The Shield of Adhkar”?',
      aimsH: 'Aims of the stories in this book',
      aims: [
        'That the child knows what dhikr means: a living link with Allah and a shield for the heart.',
        'That the child learns the best-known words of dhikr in their correct wording, and understands their meaning and reward.',
        'That the child remembers Allah all through the day: on waking, in the morning, when leaving the house and riding, after prayer, in the evening and at bedtime.',
        'That the child turns to dhikr when scared, tired or after a mistake, and so their heart becomes calm.',
        'That the child keeps up a little, until their tongue stays moist with the remembrance of Allah.'
      ],
      sections: [
        { h: 'The easiest and greatest worship', p: ['Dhikr is an act of worship that needs no special place, no money and no effort: words a child says while walking, playing and waiting. That is why we have given every dhikr a story from our heroes’ day: at home, at school, on the road, by the sea and in the mountains.'] },
        { h: 'Light words, heavy words', ev: { t: '“Two words are light on the tongue, heavy on the Scale and beloved to the Most Merciful: Subḥān Allāh wa bi-ḥamdih, Subḥān Allāhil-‘Aẓīm (Glory be to Allah and praise be to Him; glory be to Allah, the Almighty).”', ref: 'Narrated by al-Bukhari (6406) and Muslim (2694)' },
          p: ['In every story the child learns three things: the meaning of the dhikr, its reward, and how to live it. So dhikr becomes a treasure they understand, not words repeated without the heart.'] },
        { h: 'Dhikr in the morning and evening', ev: { t: (AY._why || {}).text || '', ref: 'Surah Qaf 50:39', ayah: 1 },
          p: ['“And glorify Allah with the praise of your Lord before the rising of the sun and before its setting.” The third part of the book walks with the child through their day from waking up to going to sleep, so they learn the dhikr for each time and build their “Morning Fortress” and “Evening Fortress”.'] },
        { h: 'In their wording, just as they came', p: ['The wording of the adhkar in this book comes from the two Sahihs and the Sunan, and on the “What did the hero learn?” page the adult will find each hadith with its source and number. We have not included any weak dhikr, nor added anything to the wording that has been reported.',
            'The verses come from the verified Qur’anic text on the website. For anything not included there — such as Ayat al-Kursi — we give its meaning and reference, and the child memorises it directly from the Mushaf with someone who recites it well.'] },
        { h: 'We count on our fingers', ev: { t: '“…and count on your fingertips, for they will be questioned and made to speak.”', ref: 'Narrated by Abu Dawud (1501) and at-Tirmidhi (3583)' },
          p: ['Counting tasbīḥ on the fingers is Sunnah, and many scholars permitted prayer beads. In the pictures our heroes count on their fingers, and each one remembers Allah quietly in their own voice.'] },
        { h: 'Four heroes in one home', p: ['The heroes of this book are four brothers and sisters: Yusuf (9 years old), Maryam (7), Anas (5) and Muhammad (3), together with their dad and mum, Grandma Amina and Grandad. In the final story the whole family makes its daily “Shield Plan”.'] }
      ]
    },

    book: {
      h: 'About This Book',
      p: [
        'In “The Shield of Adhkar” your child lives <b>24 illustrated stories</b>, starring four brothers and sisters: <b>Yusuf</b> (9), <b>Maryam</b> (7), <b>Anas</b> (5) and <b>Muhammad</b> (3). The stories come in four parts: What is dhikr?, then Words that fill the Scale, then My day with the adhkar, then Dhikr that never stops.',
        'Each story spreads over two pages with a colour picture, followed by a <b>“What did the hero learn?”</b> page: a simple explanation, the evidence from the Qur’an and the authentic Sunnah with its source, a common wrong idea put right, <b>“I make my shield stronger”</b> — today’s task — and a question to talk about. Then comes a <b>colouring page or activity</b>.',
        'At the end of each part there is an activity, and at the back of the book: “Spot the difference”, “True or false”, the answers, and <b>two certificates</b> — “Shield of Adhkar Bearer” for boys and for girls.',
        'The book suits children <b>aged 3 to 10</b>: a parent reads it to a younger child, and an older child reads it alone.',
        'The best way to use it: <b>one dhikr every two or three days</b>. Tell the story, learn the dhikr in its exact wording, and say it at its time in your day until it becomes a habit.'
      ],
      tipsH: 'Storytelling tips',
      tips: ['Read the story first, then tell it in your own words', 'Say the dhikr in front of your child at its real time', 'Ask: when do we say this dhikr in our day?', 'Put the new dhikr up in your child’s room for a few days', 'Praise your child when they remember the dhikr by themselves'],
      close: 'Children learn dhikr from what they hear at home. When they hear their parents praise Allah on waking, say Bismillāh before eating and seek refuge in Allah in the evening, dhikr becomes the language of their day and the shield of their heart, insha’Allah.',
      note: 'About the pictures: we never depict Allah or any symbol for Him, nor a prophet, a Companion or an angel. Our heroes count their tasbīḥ on their fingers, and we do not show group dhikr in one voice. Girls and women wear full hijab, prayer faces the qiblah, and men and women do not mix in the rows.'
    },

    objH: 'Story Objectives',
    objCols: ['Story', 'Learning objectives', 'Keywords'],
    objectives: objectives,

    letter: {
      hi: 'As-salāmu ‘alaykum wa raḥmatullāhi wa barakātuh!',
      p: ['We are four brothers and sisters, and we’re going to live twenty-four stories with you about the adhkar: we’ll put on “the shield you can’t see”, plant palm trees with tasbīḥ, fill our Scales with praise, and build the Morning Fortress and the Evening Fortress.',
        'At the end of the journey we’ll make our “Shield Plan” together, and a “Shield of Adhkar Bearer” certificate for boys or for girls is waiting for you… let’s begin!'],
      sign: 'With our love and du’as,',
      who: [['Yusuf', '#1F6FB2'], ['Maryam', '#C2185B'], ['Anas', '#1F8A5B'], ['Muhammad', '#E07B00']],
      img: 'art/adhkar/c05.jpg',
      say: [['Yusuf', 'Subḥān Allāh wa bi-ḥamdih!'], ['Maryam', 'Al-ḥamdu lillāh in every situation!'], ['Anas', 'Allāhu akbar!'], ['Muhammad', 'Bismillāh!']]
    },

    words: {
      h: 'Special Words We Say',
      lead: 'When we mention Allah, His prophets or righteous people, we say special words to show love and respect. These words are du’as for them. And in our day there are other words that the Prophet ﷺ taught us.',
      rows: [
        ['Maryam', 'What do I say after the name “Allah”?', 'سبحانَه وتعالى · عزَّ وجلَّ · جلَّ جلالُه', 'Glorified and Exalted is He · Mighty and Majestic · Exalted is His Majesty — words that declare Allah perfect and honour Him'],
        ['Muhammad', 'My name is Muhammad too! Do people say “ﷺ” after my name?', 'No — “ﷺ” is for the Prophet Muhammad alone', 'We say it only after our Prophet’s name, not after our brother Muhammad’s name'],
        ['Anas', 'And after a prophet, or an angel like Jibril?', 'عليه السلام', 'Peace be upon him — we ask Allah to grant him peace'],
        ['Maryam', 'And after a Companion, man or woman?', 'رضيَ اللهُ عنه · رضيَ اللهُ عنها', 'May Allah be pleased with him · May Allah be pleased with her — we ask Allah to be pleased with them'],
        ['Yusuf', 'And when I sneeze?', 'Al-ḥamdu lillāh (All praise is for Allah) · my brother says: Yarḥamuk-Allāh (May Allah have mercy on you) · and I reply: Yahdīkumullāhu wa yuṣliḥu bālakum (May Allah guide you and set your affairs right)', 'Narrated by al-Bukhari (6224)'],
        ['Anas', 'And when someone thanks me or gives me something?', 'جزاك اللهُ خيرًا', 'May Allah reward you with good. Whoever says it has praised in the fullest way — narrated by at-Tirmidhi (2035)']
      ]
    }
  };
})();
