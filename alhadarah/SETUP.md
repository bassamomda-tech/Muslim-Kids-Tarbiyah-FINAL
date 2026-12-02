# Alhadarah Academy — website & learning portal

Everything is plain HTML/CSS/JavaScript: no build step, no server to maintain. Open `index.html` to view it,
or upload this folder to any web host (GitHub Pages, Netlify, Cloudflare Pages, the school's own hosting).

**Step-by-step go-live guide for the school** (no coding): [English](docs/go-live-guide-en.html) · [العربية](docs/go-live-guide-ar.html)

## What is here

| File | What it is |
|---|---|
| `index.html` | Public home page (values, programmes, Sunday timetable, blended learning, FAQ, contact form) |
| `calendar.html` | 2026–27 academic calendar — add-to-phone (.ics), print, poster download |
| `admissions.html` | Enrolment application, visit booking, volunteer/teacher interest forms |
| `policies.html` | Parent handbook & policy summaries (**draft — the committee must review**) |
| `portal.html` | The portal: parent view, student view, teacher tools, school-office tools |
| `assets/js/config.js` | **The one file to edit**: contact details, social links, form delivery, live mode |
| `assets/js/calendar-data.js` | Study days and holidays — edit when dates change |
| `firestore.rules` | Security rules for live mode (database) |
| `storage.rules` | Security rules for uploaded files (Reading Club books, lesson & homework resources) |

English and Arabic (right-to-left) throughout — the **العربية / English** button is at the top of every page. Phones set to Arabic open the site in Arabic; the visitor's choice is remembered. To share the Arabic version directly, add `?lang=ar` to any link (e.g. `index.html?lang=ar`, `portal.html?lang=ar`).

## Step 1 — fill in `assets/js/config.js`

Add the email, phone, WhatsApp number, address and map link. Anything left empty is simply not shown.
With an email set, the website forms open the visitor's email app ready to send — enough to launch the public site.

Also in `config.js`:
- `subjects` — the subjects used in lessons, homework, the gradebook and progress (Arabic, Islamic Studies, Tafakkur / منهج تفكّر, …). Add, rename or remove freely.
- `starterClasses` — the six classes the office creates with one click (School office → Classes). More classes can be added there at any time.
- `payment` — starting bank details / online payment link shown on every parent's Fees page. Once live, the office can change these
  in the portal (Fees → *Payment details shown to parents*) without editing files, and can put a different payment link on each fee request.

## Step 2 — demo mode (how it works today)

`firebase: null` means the portal runs as a **demo**: invented families, saved only in the visitor's own browser.
Use it to show parents and teachers how the portal works. Nothing is shared between devices in demo mode.

## Step 3 — go live (real logins, shared data)

1. Create a free project at <https://console.firebase.google.com> (owned by a school account, not a personal one). Choose a **Europe (e.g. london / europe-west2)** location for Firestore.
2. Build → **Authentication** → enable *Email/Password*.
3. Build → **Firestore Database** → create (production mode) → *Rules* tab → paste the contents of `firestore.rules` → Publish.
4. Project settings → *Your apps* → add a Web app → copy the config object into `config.js`:
   ```js
   firebase: { apiKey: '…', authDomain: '…', projectId: '…', storageBucket: '…', appId: '…' },
   ```
   For **file uploads** (Reading Club books, and the worksheets, slides, pictures and audio teachers attach to lessons and homework) also:
   Build → **Storage** → Get started (same Europe location) → *Rules* tab → paste `storage.rules` → Publish, and keep `storageBucket`
   in the config. Files up to 30 MB each. Without Storage, teachers can still paste links (Google Drive, YouTube) and type stories.
   Note: Firebase now asks for the pay-as-you-go (Blaze) plan to turn on Storage; a small school stays inside the free allowance,
   and you can set a £1 budget alert.
5. In Authentication → Settings → *Authorised domains*, add the website's domain.
6. Open `portal.html`, choose **Create your account** for the office account. Then in the Firebase console open
   Firestore → `users` → that document → change `role` from `pending` to `admin`. (Only this first admin is set by hand.)
7. Sign in as admin: **Classes** → *Create 6 classes* (rename as needed), then **Students**. Teachers and parents create their own accounts on the sign-in
   page; activate them under **Accounts** (choose the role, tick their classes or children). Children whose parent email
  matches the account are suggested automatically. A parent can have several children in different classes; a child can have
  two parent accounts (mother and father) — manage this from the student's page → *Parent accounts*.
8. Ask parents to complete **Child details** (contacts, medical, allergies, consents). School office → Students shows who is missing and can send reminders.

From then on the website forms are saved straight into the portal (School office → Applications).

### Who can see what (enforced by `firestore.rules`, tested with the Firebase emulator)

- **Parent**: only the children linked to their account — attendance, homework, progress, reading, messages, forms, fees. Can hand in homework,
  report absences, message the teacher, fill in **Child details** and **Forms**, tell the office “I have paid”, and save quiz, practice,
  reading and game scores. Cannot change marks, attendance, fees or another child's anything.
- **Student view**: the same family account, child-friendly screens (lessons, quizzes, **Reading club**, **Activities club** — chess, X/O,
  four in a row, Arabic memory, sudoku, sliding puzzle — letter practice, Qur’an log, points and badges).
  **Play a classmate online**: chess, X/O or four in a row against another Alhadarah student on a different device — start a game for
  the class or whole school and share the 4-digit code. Safeguarding: only school members can join, students see first names and
  classes only, there is no chat, and staff can watch every game (Activities club → *Online games between students*).
- **Teacher**: only the classes assigned to them — register, **attendance sheet** (whole term, %, print/CSV), **gradebook** (one assessment for the
  whole class), lessons, homework (several classes at once, with a worksheet link) & marking, progress records, reading clubs (add books),
  messages, announcements. Sees each child's allergy / medical / photo-consent flags on the register. No fees, no accounts.
- **School office (admin)**: everything, plus students & child details, classes, reading clubs, applications, **forms to parents**
  (consent, trips, surveys — with templates, replies table, reminders and CSV), **fee requests** (whole school or a class, sibling rate,
  reminders, confirm payments), announcements (pinned + “email to parents”), and accounts.
- **Visitors**: can only send a form; they can read nothing.

## Before launch — checklist

- [ ] Contact details in `config.js`; real logo file in `assets/img/logo.svg` (the current one is a redraw of the poster logo)
- [ ] Committee reviews `policies.html`, names the Designated Safeguarding Lead, then sets `policiesReviewed: true`
- [ ] Confirm the programmes, sample Sunday timetable and FAQ answers on `index.html` match the school
- [ ] Remove `<meta name="robots" content="noindex">` from the four public pages so Google can list the site
- [ ] Live mode: register with the ICO as a data controller if not already (the portal holds children's data)
- [ ] Add real photos (with parental consent)

## Not included (needs an outside service or a decision)

Taking card payments inside the portal itself (use a Stripe / SumUp / PayPal payment link — parents get a “Pay now” button), automatic
emails/SMS (the “Email to parents” button opens the office's email app with every parent in BCC), families uploading files when handing
in homework (they paste a link), and separate logins for older students. Each can be added later.
