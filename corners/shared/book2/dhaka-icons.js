/* dhaka-icons.js — the shared "object sheets" of the «أنشطة ذكاء ومهارات» series.
   Each sheet is ONE picture: a strict 6×4 grid of objects on white (prompts in Books/Prompts-Dhaka.md).
   skills-book.js crops a cell with CSS (background-position) and can turn it into a black shadow.
   Names are given plain (for word games) and vowelled (for reading). cat = category (odd-one-out, sorting). */
(function () {
  var S = {
    'icons-1': [
      ['date', 'تمرة', 'تَمْرَة', 'food'], ['grapes', 'عنب', 'عِنَب', 'food'], ['apple', 'تفاحة', 'تُفّاحَة', 'food'], ['banana', 'موزة', 'مَوْزَة', 'food'], ['milk', 'حليب', 'حَلِيب', 'food'], ['bread', 'خبز', 'خُبْز', 'food'],
      ['miswak', 'سواك', 'سِوَاك', 'thing'], ['book', 'كتاب', 'كِتَاب', 'school'], ['pencil', 'قلم', 'قَلَم', 'school'], ['bag', 'حقيبة', 'حَقِيبَة', 'school'], ['ball', 'كرة', 'كُرَة', 'toy'], ['car', 'سيارة', 'سَيّارَة', 'toy'],
      ['kite', 'طائرة ورقية', 'طائِرَةٌ وَرَقِيّة', 'toy'], ['lantern', 'فانوس', 'فَانُوس', 'thing'], ['teapot', 'إبريق', 'إِبْرِيق', 'kitchen'], ['cup', 'كوب', 'كُوب', 'kitchen'], ['camel', 'جمل', 'جَمَل', 'animal'], ['cat', 'قطة', 'قِطّة', 'animal'],
      ['sheep', 'خروف', 'خَرُوف', 'animal'], ['bird', 'عصفور', 'عُصْفُور', 'animal'], ['fish', 'سمكة', 'سَمَكَة', 'animal'], ['tree', 'شجرة', 'شَجَرَة', 'nature'], ['flower', 'وردة', 'وَرْدَة', 'nature'], ['sun', 'شمس', 'شَمْس', 'nature']
    ],
    'icons-2': [
      ['shoe', 'حذاء', 'حِذَاء', 'clothes'], ['sock', 'جورب', 'جَوْرَب', 'clothes'], ['kufi', 'طاقية', 'طاقِيّة', 'clothes'], ['toothbrush', 'فرشاة أسنان', 'فُرْشاةُ أَسْنان', 'bath'], ['soap', 'صابون', 'صَابُون', 'bath'], ['towel', 'منشفة', 'مِنْشَفَة', 'bath'],
      ['spoon', 'ملعقة', 'مِلْعَقَة', 'kitchen'], ['plate', 'صحن', 'صَحْن', 'kitchen'], ['pillow', 'وسادة', 'وِسَادَة', 'room'], ['chair', 'كرسي', 'كُرْسِيّ', 'room'], ['clock', 'ساعة', 'سَاعَة', 'room'], ['key', 'مفتاح', 'مِفْتَاح', 'thing'],
      ['umbrella', 'مظلة', 'مِظَلّة', 'thing'], ['moon', 'قمر', 'قَمَر', 'nature'], ['star', 'نجمة', 'نَجْمَة', 'nature'], ['cloud', 'سحابة', 'سَحَابَة', 'nature'], ['leaf', 'ورقة شجر', 'وَرَقَةُ شَجَر', 'nature'], ['house', 'بيت', 'بَيْت', 'place'],
      ['mosque', 'مسجد', 'مَسْجِد', 'place'], ['boat', 'قارب', 'قَارِب', 'toy'], ['bicycle', 'دراجة', 'دَرّاجَة', 'toy'], ['butterfly', 'فراشة', 'فَرَاشَة', 'animal'], ['bee', 'نحلة', 'نَحْلَة', 'animal'], ['duck', 'بطة', 'بَطّة', 'animal']
    ],
    'icons-3': [
      ['horse', 'حصان', 'حِصَان', 'animal'], ['rabbit', 'أرنب', 'أَرْنَب', 'animal'], ['lion', 'أسد', 'أَسَد', 'animal'], ['elephant', 'فيل', 'فِيل', 'animal'], ['ant', 'نملة', 'نَمْلَة', 'animal'], ['frog', 'ضفدع', 'ضِفْدَع', 'animal'],
      ['turtle', 'سلحفاة', 'سُلَحْفَاة', 'animal'], ['cow', 'بقرة', 'بَقَرَة', 'animal'], ['orange', 'برتقالة', 'بُرْتُقَالَة', 'food'], ['watermelon', 'بطيخة', 'بِطّيخَة', 'food'], ['carrot', 'جزرة', 'جَزَرَة', 'food'], ['egg', 'بيضة', 'بَيْضَة', 'food'],
      ['honey', 'عسل', 'عَسَل', 'food'], ['olive', 'زيتون', 'زَيْتُون', 'food'], ['lemon', 'ليمونة', 'لَيْمُونَة', 'food'], ['tomato', 'طماطم', 'طَمَاطِم', 'food'], ['door', 'باب', 'بَاب', 'place'], ['window', 'نافذة', 'نَافِذَة', 'place'],
      ['lamp', 'مصباح', 'مِصْبَاح', 'thing'], ['rug', 'سجادة', 'سَجّادَة', 'thing'], ['basket', 'سلة', 'سَلّة', 'thing'], ['bucket', 'دلو', 'دَلْو', 'thing'], ['scissors', 'مقص', 'مِقَصّ', 'school'], ['ruler', 'مسطرة', 'مِسْطَرَة', 'school']
    ],
    /* book 7 only: goods for the shop pages */
    'goods-7': [
      ['g-bread', 'خبز', 'خُبْز', 'need'], ['g-milk', 'حليب', 'حَلِيب', 'need'], ['g-eggs', 'بيض', 'بَيْض', 'need'], ['g-rice', 'أرز', 'أَرُزّ', 'need'], ['g-apples', 'تفاح', 'تُفّاح', 'need'], ['g-dates', 'علبة تمر', 'عُلْبَةُ تَمْر', 'need'],
      ['g-water', 'ماء', 'مَاء', 'need'], ['g-soap', 'صابون', 'صَابُون', 'need'], ['g-notebook', 'دفتر', 'دَفْتَر', 'need'], ['g-pencils', 'أقلام', 'أَقْلَام', 'need'], ['g-shoes', 'حذاء رياضي', 'حِذَاءٌ رِيَاضِيّ', 'need'], ['g-coat', 'معطف', 'مِعْطَف', 'need'],
      ['g-sweets', 'حلوى', 'حَلْوَى', 'want'], ['g-toycar', 'سيارة لعبة', 'سَيّارَةُ لُعْبَة', 'want'], ['g-ballon', 'بالون', 'بَالُون', 'want'], ['g-juice', 'عصير', 'عَصِير', 'want'], ['g-stickers', 'ملصقات', 'مُلْصَقَات', 'want'], ['g-icecream', 'مثلجات', 'مُثَلّجَات', 'want'],
      ['g-lemonade', 'كوب ليمون', 'كُوبُ لَيْمُون', 'want'], ['g-cake', 'كعكة', 'كَعْكَة', 'want'], ['g-train', 'قطار لعبة', 'قِطَارُ لُعْبَة', 'want'], ['g-puzzle', 'أحجية', 'أُحْجِيَة', 'want'], ['g-kite', 'طائرة ورقية', 'طائِرَةٌ وَرَقِيّة', 'want'], ['g-crayons', 'ألوان', 'أَلْوَان', 'need']
    ]
  };
  var BY = {};
  Object.keys(S).forEach(function (sheet) { S[sheet].forEach(function (r, i) { BY[r[0]] = { id: r[0], sheet: sheet, i: i, ar: r[1], v: r[2], cat: r[3] }; }); });
  window.DHAKA_ICONS = { sheets: S, by: BY, all: function (cat) { return Object.keys(BY).map(function (k) { return BY[k]; }).filter(function (x) { return !cat || x.cat === cat; }); } };
})();
