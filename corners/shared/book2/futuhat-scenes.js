/* futuhat-scenes.js — صورُ مشاهدِ الفتوح في «أبطال الفتوح» (الطبعة المشروحة): صفحةٌ بعد بطاقةِ الفتحِ والبطل.
   قواعدُ الصور (يقرّرها صاحبُ الموقع):
   • المسلمون يُرسَمون من الخلف غالبًا؛ وإن ظهر وجهُ مسلمٍ فهو ملثَّمٌ لا تظهرُ إلّا عيناه.
   • لا يُرسَمُ قائدٌ بعينه ولا صحابيٌّ أبدًا، ولا نورٌ على هيئةِ إنسان؛ الجيشُ جماعةً فقط.
   • وجوهُ غيرِ المسلمين يجوزُ أن تظهر، بلا تشويهٍ ولا تخويف.
   • لا دماءَ ولا جرحى ولا لحظةَ قتل: المسير، الصفوف، الحصار، السفن، فرقُ العدد.
   • لا كتابةَ ولا رموزَ دينيّة على الأعلامِ والدروع.
   كلُّ مشهد: { img, cap, pic }  — pic هو أمرُ الصورة (يُجمَعُ في Books/Prompts-Futuhat-Scenes.md).          */
window.FUTUHAT_SCENES = {
  'fut-1': [
    { img: 'b01a.jpg', cap: 'المسيرُ من العراقِ إلى الشام: قافلةٌ تمشي ليلًا من بئرٍ إلى بئر، والماءُ في القِرَب.', pic: 'Night in a vast empty desert under a sky full of stars: a long column of Muslim riders on camels and horses seen FROM BEHIND, moving in a neat line across the dunes towards a small stone well with a palm tree; water skins hang from the camels; the riders wear long cloaks and head cloths. Wide quiet landscape, sense of careful planning.' },
    { img: 'b01b.jpg', cap: 'اليرموك: جيشُ المسلمين القليلُ مرتّبٌ في مجموعات، وأمامه جيشُ الرومِ الكبير.', pic: 'Seen FROM BEHIND and slightly above: a SMALL Muslim army arranged in many neat separate groups (each group with its own plain banner, no writing) standing on a low hill above the river valley of Yarmouk; across the valley a HUGE Byzantine army fills the whole plain to the horizon, many times bigger, with plain shields, helmets and many tents. The difference in numbers must be very clear. Calm before the battle, no fighting.' } ],
  'fut-2': [
    { img: 'b02a.jpg', cap: 'القادسيّة: فرسانُ المسلمين أمامَ جيشِ الفُرسِ وفِيَلتِه الضخمة.', pic: 'Seen FROM BEHIND: a line of Muslim horsemen in cloaks and head cloths on a wide flat plain beside a canal, facing a much BIGGER Persian army with huge armoured war elephants carrying wooden towers, many soldiers and tall plain banners; palm trees of Iraq in the distance. The elephants look enormous next to the horses. No fighting, a tense calm moment.' } ],
  'fut-3': [
    { img: 'b03a.jpg', cap: 'أمامَ حصنِ بابِلْيون في مصر: خيامُ المسلمين، وعلى حبلِ إحدى الخيامِ عشُّ يمامة.', pic: 'An old massive Roman stone fortress (Babylon fortress) beside the Nile with palm trees; in front of it a camp of simple Arab tents; on the rope of the nearest tent a small dove sits on her nest with two eggs; a few Muslim soldiers seen FROM BEHIND walk quietly around the tent so as not to disturb the bird. Warm afternoon light.' } ],
  'fut-4': [
    { img: 'b04a.jpg', cap: 'نهاوند: جيشُ المسلمين في وادٍ بين الجبال، والفُرسُ متحصّنون خلفَ الخنادق.', pic: 'A cold mountain valley with snow on the peaks: Muslim horsemen and foot soldiers seen FROM BEHIND stand in ordered ranks; ahead, a large fortified Persian camp with deep trenches, wooden stakes and many soldiers behind them; the Persian army is clearly bigger. Grey-blue morning light, no fighting.' } ],
  'fut-5': [
    { img: 'b05a.jpg', cap: 'ذاتُ الصواري: سفنُ المسلمين مربوطٌ بعضُها ببعض، وأمامها أسطولُ الرومِ الكبير.', pic: 'On the open Mediterranean sea: a group of wooden Muslim sailing ships tied side by side with thick ropes so they form one wide platform, seen FROM BEHIND; facing them a much LARGER fleet of Byzantine warships with many tall masts and sails. Sailors are small and seen from behind. Waves, seagulls, no fighting, no fire.' } ],
  'fut-6': [
    { img: 'b06a.jpg', cap: 'بناءُ القيروان: أوّلُ ما بُنيَ المسجد، ثمّ بيوتُ الناسِ حولَه.', pic: 'A wide plain in North Africa: workers seen FROM BEHIND build a large mosque of mud bricks and stone with a square minaret rising in the middle; wooden scaffolding, baskets of bricks, donkeys carrying stones; around it the first small houses are being marked out. Bright sunny day, hopeful building mood.' } ],
  'fut-7': [
    { img: 'b07a.jpg', cap: 'معلّمُ القرآنِ في قريةٍ بجبالِ المغرب، والصغارُ يتعلّمون.', pic: 'A Berber mountain village of stone houses in the Atlas mountains: a teacher in a white robe and turban seen FROM BEHIND sits under an olive tree teaching a circle of small boys in hooded robes who hold blank wooden writing boards (no letters); goats and terraced fields around. Peaceful morning, love of learning.' } ],
  'fut-8': [
    { img: 'b08a.jpg', cap: 'العبورُ إلى الأندلس: السفنُ تقتربُ من الجبلِ الذي سُمّي «جبلَ طارق».', pic: 'Dawn over a narrow sea strait: several wooden sailing ships full of Muslim soldiers seen FROM BEHIND cross the calm water towards a huge rocky mountain rising from the sea on the other shore (the Rock of Gibraltar); seagulls; soft pink sky. Brave hopeful mood.' },
    { img: 'b08b.jpg', cap: 'وادي لَكّة: جيشُ طارقٍ الصغيرُ أمامَ جيشِ القوطِ الكبير.', pic: 'Seen FROM BEHIND: a small Muslim army of foot soldiers and horsemen in cloaks on the bank of a river, facing across the green valley a much BIGGER Visigoth army with plain shields, helmets and long spears filling the hills. The difference in size must be very clear. No fighting.' } ],
  'fut-9': [
    { img: 'b09a.jpg', cap: 'السفنُ تصلُ إلى ساحلِ السِّند، والجيشُ ينزلُ منظّمًا.', pic: 'A warm sea coast with a walled port city in the distance: wooden Muslim ships anchored near the beach; soldiers seen FROM BEHIND walk down wooden planks in orderly lines carrying their gear; camels and horses on the sand; palm trees. Late afternoon light.' } ],
  'fut-10': [
    { img: 'b10a.jpg', cap: 'سمرقند: الجيشُ يخرجُ من المدينةِ بحكمِ القاضي، وأهلُها ينظرون مندهشين.', pic: 'The great gate of an old Central Asian city with blue-tiled domes behind the walls: a column of Muslim soldiers on horses seen FROM BEHIND rides OUT of the gate away from the city; on both sides of the road the townspeople (men, women and children of Samarkand in local clothes, faces visible, smiling and amazed) watch them leave. Morning light, mood of justice and wonder.' } ],
  'fut-11': [
    { img: 'b11a.jpg', cap: 'بلاطُ الشهداء: جيشُ المسلمين بين غاباتِ فرنسا أمامَ صفوفِ الفرنجة.', pic: 'An autumn landscape of forests and a winding old paved road in France: Muslim horsemen seen FROM BEHIND stand in ranks; ahead, a large Frankish army of foot soldiers stands close together in a tight wall of plain round shields. Orange and brown leaves, grey sky, calm before the battle, no fighting.' } ],
  'fut-12': [
    { img: 'b12a.jpg', cap: 'عمّوريّة: جيشُ المعتصمِ الكبيرُ يحاصرُ المدينةَ ذاتَ الأسوار.', pic: 'A large walled city on a plain in Anatolia with strong towers: a big Muslim army seen FROM BEHIND surrounds it with tents, wooden siege towers and catapults (not firing); banners without writing. Wide view from a hill, morning light, no fighting.' } ],
  'fut-13': [
    { img: 'b13a.jpg', cap: 'ملاذكرد: فرسانُ السلاجقةِ القليلون أمامَ جيشِ الرومِ الضخم.', pic: 'Seen FROM BEHIND: a small army of Seljuk horsemen in cloaks on a high grassy plateau; one rider at the front wears a plain white robe (seen only from behind, face not visible); facing them across the plain a HUGE Byzantine army that stretches to the horizon with many banners, tents and armoured soldiers. The difference in numbers must be very clear. Friday noon light, calm before the battle.' } ],
  'fut-14': [
    { img: 'b14a.jpg', cap: 'الإمبراطورُ الأسيرُ في خيمةِ السلطان: إكرامٌ وعفوٌ وعهد.', pic: 'Inside a large decorated tent: the Byzantine emperor (an older man with a beard, wearing a plain royal robe, face visible, calm and surprised) sits on a cushion with a tray of food and a cup of water before him; opposite him the Seljuk sultan is seen only FROM BEHIND, sitting on a cushion with an open welcoming hand; a guard in a head cloth stands at the entrance seen from behind. Warm lamp light, mood of mercy.' } ],
  'fut-15': [
    { img: 'b15a.jpg', cap: 'نجّارو دمشق يصنعون المنبرَ الجميلَ ليوضعَ في المسجدِ الأقصى بعد تحريرِه.', pic: 'A carpentry workshop in old Damascus: craftsmen seen FROM BEHIND carve a large beautiful wooden minbar (pulpit) decorated with geometric star patterns (no writing); wood shavings, tools, sunlight through a high window; through the door a view of a hospital courtyard with a fountain. Calm patient mood.' } ],
  'fut-16': [
    { img: 'b16a.jpg', cap: 'حِطّين: جيشُ المسلمين على التلال، والصليبيّون في السهلِ العطشانِ بعيدًا عن الماء.', pic: 'Seen FROM BEHIND: the Muslim army stands in long ranks on green hills (the Horns of Hattin); below them in a dry, dusty, hot plain the Crusader army is tired and thirsty, far from water; far away in the distance shines the blue Lake of Tiberias. Hot summer light, no fighting.' },
    { img: 'b16b.jpg', cap: 'تحريرُ بيتِ المقدس: دخلَ المسلمون بالرحمة، وخرج مَن أراد من أهلِها آمنين.', pic: 'The old city of Jerusalem with the golden Dome of the Rock and the Al-Aqsa mosque: a column of Muslim horsemen seen FROM BEHIND enters a city gate peacefully; on the road beside them families of the city (faces visible, Crusader-era European clothes) walk out safely with their belongings on carts and donkeys, unharmed. Soft golden light, mood of mercy.' } ],
  'fut-17': [
    { img: 'b17a.jpg', cap: 'عين جالوت: فرسانُ المماليك أمامَ جيشِ المغولِ الذي ظنّ الناسُ أنّه لا يُهزَم.', pic: 'A green valley with a spring and hills around: Mamluk horsemen in armour and head cloths seen FROM BEHIND stand in ordered ranks; facing them a large Mongol army of horse archers with fur hats (faces visible, not monstrous) fills the far side of the valley. Morning light, calm before the battle, no fighting.' } ],
  'fut-18': [
    { img: 'b18a.jpg', cap: 'بريدُ بيبرس: فارسٌ يسلّمُ الرسالةَ لفارسٍ آخر، فتصلُ بسرعةٍ إلى البلادِ البعيدة.', pic: 'A small stone relay station on a desert road with a well and stables: one rider whose face is wrapped in a cloth (only the eyes visible) hands a leather message pouch to a second rider on a fresh horse who is ready to gallop away; seen mostly FROM BEHIND and from the side; a third horse drinks water. Sunset, sense of speed.' } ],
  'fut-19': [
    { img: 'b19a.jpg', cap: 'بورصة بعد الفتح: مسجدٌ ومدرسةٌ وسوقٌ ومدينةٌ يعيشُ فيها الناسُ بالعدل.', pic: 'The green city of Bursa at the foot of a big mountain: a new mosque with domes and a minaret, a covered market, a school building and stone bridges; townspeople of different kinds (faces visible) shop and walk peacefully; a few Ottoman soldiers seen FROM BEHIND walk calmly in the street. Bright spring day.' } ],
  'fut-20': [
    { img: 'b20a.jpg', cap: 'نيكوبوليس: فرسانُ العثمانيّين يسرعون كالصاعقةِ نحو معسكرِ الحملةِ عند الدانوب.', pic: 'Seen FROM BEHIND: Ottoman horsemen galloping fast across a wide plain in an ordered formation, dust behind them; ahead on the banks of the wide Danube river a large camp of European knights with tents and heavy armour (faces visible). Sense of speed and surprise, no fighting yet.' } ],
  'fut-21': [
    { img: 'b21a.jpg', cap: 'المعلّمُ والأميرُ الصغير: درسُ القرآنِ والعلمِ في القصر.', pic: 'A room in an Ottoman palace with tiled walls and a window onto a garden: a scholar in a white turban and a young boy prince in a small turban sit on cushions at a low wooden reading stand, BOTH seen FROM BEHIND; books (closed covers, no writing) and an inkpot on a shelf. Quiet focused learning mood.' } ],
  'fut-22': [
    { img: 'b22a.jpg', cap: 'السفنُ فوقَ الجبال: نُقِلَت السفنُ ليلًا على ألواحٍ خشبيّةٍ مدهونةٍ بالزيت.', pic: 'Night on a hillside above a harbour: several wooden ships are being pulled UP and over the hill on long greased wooden logs by teams of oxen and many men seen FROM BEHIND; torches light the path; below, the dark water of the harbour and the city walls in the distance. Amazing, clever mood, no fighting.' },
    { img: 'b22b.jpg', cap: 'أسوارُ القسطنطينيّةِ العظيمة، والسلسلةُ الحديديّةُ تغلقُ الميناء.', pic: 'The huge triple walls and towers of Constantinople by the sea; a giant iron chain stretched across the mouth of the harbour, blocking it; Ottoman ships now floating INSIDE the harbour behind the chain; a large Ottoman camp with tents seen from behind on the land side. Dawn light, no fighting.' } ],
  'fut-23': [
    { img: 'b23a.jpg', cap: 'موهاكس: جيشٌ منظّمٌ أُعِدَّ جيّدًا قبلَ أن يتوكّلَ على الله.', pic: 'Seen FROM BEHIND: an Ottoman army in very orderly lines with rows of cannons on wheels and horsemen on a wide marshy plain near a river; facing them across the plain heavy armoured Hungarian knights on horses (faces visible). Late summer, calm before the battle, no fighting.' } ],
  'fut-24': [
    { img: 'b24a.jpg', cap: 'بُرُوزة: سفنُ خيرِ الدين مرتّبةٌ كالهلال أمامَ أسطولٍ أكبرَ منها.', pic: 'On a blue sea near a rocky coast: Ottoman galleys arranged in a crescent-shaped formation, seen FROM BEHIND; facing them a much LARGER allied European fleet with many big sailing ships; wind fills the sails. No fighting, no fire.' },
    { img: 'b24b.jpg', cap: 'سفنُ خيرِ الدين تنقلُ مسلمي الأندلسِ المظلومين إلى برِّ الأمان.', pic: 'A ship arriving at a sunny North African harbour: families of Andalusian Muslims step onto the shore with bundles and baskets, seen FROM BEHIND (women in full hijab and long dresses, men in cloaks, children holding hands); white houses and a minaret on the hill ahead. Hopeful, safe mood.' } ],
  'fut-25': [
    { img: 'b25a.jpg', cap: 'في معسكرِ الأمير: الأسرى يُطعَمون ممّا يأكلُ المجاهدون.', pic: 'A mountain camp in Algeria with tents: French prisoners in 19th-century uniforms (faces visible, surprised and grateful) sit on a rug while Algerian fighters in white burnouses with hoods up, seen FROM BEHIND, serve them bread, dates and water from clay jugs. Warm evening light, mood of kindness.' } ],
  'fut-26': [
    { img: 'b26a.jpg', cap: 'في الجبلِ الأخضر: المجاهدُ معلّمُ القرآن لا يتركُ وِرْدَه حتّى في أصعبِ الأيّام.', pic: 'Dawn in the green rocky mountains of eastern Libya near a cave: an old man in a white turban and a cloak seen FROM BEHIND sits on a rock reading a small book (no visible writing) in the first light; a few horses tied nearby and a small group of fighters seen from behind preparing for the day. Peaceful, steadfast mood.' } ]
};

window.FUTUHAT_SCENE_PAGE = function (s, esc) {
  var L = (window.FUTUHAT_SCENES || {})[s.id]; if (!L || !L.length) return '';
  var dir = window.FUTUHAT_ART || 'art/futuhat/', two = L.length > 1;
  return '<h2>🎨 مشهدٌ من ' + (two ? 'أحداثِ' : '') + ' الفتح</h2><div class="scn' + (two ? ' two' : '') + '">' + L.map(function (x) {
    return '<figure><div class="ph"><img src="' + dir + x.img + '" alt="" onerror="this.remove()"><span>' + esc(x.img) + '</span></div><figcaption>' + esc(x.cap) + '</figcaption></figure>';
  }).join('') + '</div>';
};
