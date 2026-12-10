# Handover — Image-generation session for «Muslim kids 2» (Cowork)

Last updated: 24 Nov 2026

## Status
All planned books are illustrated and built:
- Ulama, Quds, Siyam, Hajj (Hajj-FINAL.pdf + hajj-images.zip), Adhkar (Adhkar-FINAL.pdf, 125 pp + adhkar-images.zip)
- Skills series (Prompts-Dhaka.md): all 92 images in `art/shared` + `art/dhaka-1…7`. Built as final PDFs:
  1) ألعب وأتعلّم مع محمد وأنس — 83 pp · 2) المفكّر الصغير — 85 · 3) حروفي وأرقامي الذكية — 84 · 4) عقول منيرة — 97 · 5) حاسب الأبطال — 95 · 6) لغتي الجميلة — 83 · 7) مهارات الحياة والمال — 97
- Files sent by the chat: Skills-All-FINAL.zip, Skills-7-FINAL.pdf, skills-images.zip, books-update.zip (books also added to All-Books.zip → 5-Skills).
- **Nothing uploaded.** Upload only when the user writes «ارفع».

## Open / optional items
- Optional redos: Siyam c08, c14; Adhkar c04 (Yusuf's thobe mixed with Maryam's dress).
- Check: d5-cover (Maryam looks a bit older than 7); d7-hidden-market (toy train and bread may appear twice); d7-open-4 (two jars, not three).
- Spot-the-difference pairs with fewer differences than planned — confirm count/circles: d4-spot2 (book open, hijab pink, bucket red, basket gone, fewer date bunches), d5-spot (umbrella colour, clock time, bag gone), d6-spot (clock gone, green lamp, extra plant, notebook closed, shelf books changed), d7-spot (4 — already fixed by the chat: «أوجِد أربعة فروق في السوق»).
- Seq strips d7-seq-bed and d7-seq-fold were drawn left-to-right; chat says columns were mirrored (as with d1-seq-shoes).

## Content changes made during generation
- d6-open-1: toy heart/dog → two picture cards (heart, dog).
- d7-hidden-market: teddy bear → small wooden toy train; carved figurines removed.
- d7-open-4: banknotes are plain (no faces/numbers).
- d7-wrong-kitchen: toddler boy reaches toward the knife (does not hold it).
- d6-open-3: Qur'an copies closed (no visible writing).
- d6-open-4: window shows a simple white-dome neighbourhood mosque (not a famous mosque).

## Image rules (apply to every image)
No prophet/companion/angel; no Kaaba; no green-dome famous mosques (domes sand/white). No writing, labels or names anywhere. Hijab covers hair and neck. Prayer/sujood faces LEFT. Colouring pages: pure black lines on white, no grey/solid black (hair & beards as outlines). No weapons, blood, idols/statues, pigs, wings, framed face photos, musical instruments. No extra/duplicate characters. No faces on objects, no dolls/teddies. Nothing on top of the Qur'an; mushaf pages show no writing. Men and women never in one row.

## Workflow notes (Gemini Pro, gemini.google.com/u/1)
- Paste heroes reference (+ family reference for grandfather scenes), then the prompt; one new chat per image; fixes and spot-B as follow-ups in the same chat.
- Gemini tends to: write name/age labels (fix: describe characters without names), make spot-A portrait (fix: state "wide landscape 16:9"), draw Maryam as an adult (fix: "small 7-year-old girl, shorter than her brother"), add rounded borders, label jars, add figurines.
- Send images to the chat 4 at a time with names and folder, ending «لا ترفع شيئًا».

## Repository state (added by the Claude Code session)
- Branch: `claude/confident-carson-03qb0v`. Last commit on it: `819ce54`. About 1,400 changed/new files are **uncommitted** — all of them are in `books-update.zip` (rebuilt after every batch). Nothing is pushed.
- Final art folders (`Books/Published/…`):
  - Story books: `Heroes Fortress/art/{anbiya,seerah,sahaba,tabiin,futuhat}`, `Quran Garden/art/qasas`, `Innovators Academy/art/ulama`, `Al-Quds and Ummah/art/quds`, `Worship Oasis/art/{siyam,hajj,adhkar,salah}`.
  - Skills: `Activities/Skills/art/shared` (icons-1/2/3, goods-7 with transparent background, icons-line, cert-boy, cert-girl, heroes) and `Activities/Skills/art/dhaka-1…7`.
  - Anasheed 2: `Skills Maker/art/anasheed-2/` (prefix `2-`).
- Book pages: `Activities/Skills/Skills Activity Book 1…7 - *.html`, `Worship Oasis/{Fasting Zakah,Hajj Dua,Adhkar} Story Book.html`, `Al-Quds and Ummah/Quds Andalus Ummah Story Book.html`, `Skills Maker/Anasheed Book 2.html`.
- Data files edited (`corners/shared/book2/`): `dhaka-1…7-data.js` (spot/hidden/wrong counts, titles and circle positions now match the real pictures), `dhaka-icons.js` (g-teddy → g-train «قطار لعبة»), `skills-book.js` (shared-art path fix) and `skills-book.css` (icon placeholders hidden), `stories-hajj-1.js` + `fm-hajj.js` (no Kaaba in pictures/text; 🕋 → 🕌 in the Hajj book), `fm-adhkar.js` (letter picture c24 → c05), `anasheed2-data.js` (2 new lessons).
- Prompt files edited: `Books/Prompts-Quds.md`, `Prompts-Ulama.md` (no piggy bank), `Prompts-Siyam.md`, `Prompts-Hajj.md`, `Prompts-Adhkar.md` (mother: plain dark-green hijab/jilbab), `Prompts-Dhaka.md` (toy train; picture cards). New: `Books/Prompts-Anasheed2-Additions.md`.
- **Still to do:**
  - Anasheed Book 2: 2 new lessons added (مثلث قطرب — explaining verses only; حسّان «بطيبة رسم للرسول», 8 verses). Their pictures `2-qutrub.jpg` and `2-hassan.jpg` are not generated yet (prompts in `Prompts-Anasheed2-Additions.md`). Two more poems requested by the user wait for their text/poet: «القصيدة الرباعية في الوعظ والسنة» and «يا أرض أندلس الخضراء حيّينا».
  - 🕋 still appears in ~25 files of other books (Akhlaq, Seerah, Sahaba, Futuhat…) — waiting for the user's decision.
  - Optional redos also include Hajj c04 (grandmother looks young) and Quds c11.
