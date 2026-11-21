# Alhadarah Academy — website & learning portal

Everything is plain HTML/CSS/JavaScript: no build step, no server to maintain. Open `index.html` to view it,
or upload this folder to any web host (GitHub Pages, Netlify, Cloudflare Pages, the school's own hosting).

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
| `firestore.rules` | Security rules for live mode |

English and Arabic (right-to-left) throughout; the visitor's choice is remembered.

## Step 1 — fill in `assets/js/config.js`

Add the email, phone, WhatsApp number, address and map link. Anything left empty is simply not shown.
With an email set, the website forms open the visitor's email app ready to send — enough to launch the public site.

## Step 2 — demo mode (how it works today)

`firebase: null` means the portal runs as a **demo**: invented families, saved only in the visitor's own browser.
Use it to show parents and teachers how the portal works. Nothing is shared between devices in demo mode.

## Step 3 — go live (real logins, shared data)

1. Create a free project at <https://console.firebase.google.com> (owned by a school account, not a personal one). Choose a **Europe (e.g. london / europe-west2)** location for Firestore.
2. Build → **Authentication** → enable *Email/Password*.
3. Build → **Firestore Database** → create (production mode) → *Rules* tab → paste the contents of `firestore.rules` → Publish.
4. Project settings → *Your apps* → add a Web app → copy the config object into `config.js`:
   ```js
   firebase: { apiKey: '…', authDomain: '…', projectId: '…', appId: '…' },
   ```
5. In Authentication → Settings → *Authorised domains*, add the website's domain.
6. Open `portal.html`, choose **Create your account** for the office account. Then in the Firebase console open
   Firestore → `users` → that document → change `role` from `pending` to `admin`. (Only this first admin is set by hand.)
7. Sign in as admin: add **Classes**, then **Students**. Teachers and parents create their own accounts on the sign-in
   page; activate them under **Accounts** (choose the role, tick their classes or children).

From then on the website forms are saved straight into the portal (School office → Applications).

### Who can see what (enforced by `firestore.rules`, tested with the Firebase emulator)

- **Parent**: only the children linked to their account — attendance, homework, progress, messages, fees. Can hand in homework,
  report absences, message the teacher, and save online quiz/practice scores. Cannot change marks, attendance or fees.
- **Student view**: the same family account, child-friendly screens (lessons, quizzes, letter practice, Qur’an log, badges).
- **Teacher**: only the classes assigned to them — register, lessons, homework & marking, progress records, messages, announcements. No fees, no accounts.
- **School office (admin)**: everything, plus students, classes, applications, fees and accounts.
- **Visitors**: can only send a form; they can read nothing.

## Before launch — checklist

- [ ] Contact details in `config.js`; real logo file in `assets/img/logo.svg` (the current one is a redraw of the poster logo)
- [ ] Committee reviews `policies.html`, names the Designated Safeguarding Lead, then sets `policiesReviewed: true`
- [ ] Confirm the programmes, sample Sunday timetable and FAQ answers on `index.html` match the school
- [ ] Remove `<meta name="robots" content="noindex">` from the four public pages so Google can list the site
- [ ] Live mode: register with the ICO as a data controller if not already (the portal holds children's data)
- [ ] Add real photos (with parental consent)

## Not included (needs an outside service or a decision)

Online card payments, automatic emails/SMS to parents, file uploads for homework (families paste a link instead),
and separate logins for older students. Each can be added later.
