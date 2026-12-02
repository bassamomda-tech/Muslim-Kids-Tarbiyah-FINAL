/* Alhadarah Academy — the ONE file the school edits.
   Fill in the blanks below; every page reads from here. Anything left '' is simply hidden on the site. */
window.ALH = {
  name: 'Alhadarah Academy',
  nameAr: 'أكاديمية الحضارة',
  operator: 'Aspire Welfare Community Group',
  companyNo: '14335529',
  city: 'Manchester',

  contact: {
    email: '',        // e.g. 'info@alhadarah.org.uk'
    phone: '',        // e.g. '0161 000 0000'
    whatsapp: '',     // digits only with country code, e.g. '447700900000'
    address: '',      // e.g. 'Community Centre, 1 Example Road, Manchester M00 0AA'
    mapUrl: ''        // a Google Maps link to the venue
  },
  social: { facebook: '', instagram: '', youtube: '' },

  /* Where the enrolment / contact forms are delivered.
     1) Leave '' and set contact.email  → the form opens the parent's email app, ready to send.
     2) Or paste a form-inbox address (e.g. a Formspree endpoint) → forms post there silently.
     3) Or switch the portal to live mode below → forms are saved for the admin team in the portal. */
  formEndpoint: '',

  donateUrl: '',      // optional: link to a donation page ("Sponsor a learner")

  /* How parents pay fees. Shown on every parent's Fees page — leave a line '' to hide it. */
  payment: {
    accountName: '',    // e.g. 'Aspire Welfare Community Group'
    sortCode: '',       // e.g. '00-00-00'
    accountNumber: '',  // e.g. '12345678'
    reference: 'Your child’s name and class',
    payUrl: '',         // optional online payment link (Stripe / SumUp / PayPal…) — shows a “Pay online” button
    note: 'Cash and card payments are also accepted at the school office on Sundays.'
  },

  /* Subjects used across the portal (lessons, homework, gradebook, progress). The first three are the core
     curriculum; add, rename or remove freely. */
  subjects: [
    { name: 'Arabic',          nameAr: 'اللغة العربية' },
    { name: 'Islamic Studies', nameAr: 'التربية الإسلامية' },
    { name: 'Tafakkur',        nameAr: 'منهج تفكّر' },
    { name: 'Qur’an',          nameAr: 'القرآن الكريم' },
    { name: 'Skills for Life', nameAr: 'مهارات الحياة' },
    { name: 'Business Skills', nameAr: 'مهارات الأعمال' },
    { name: 'Survival Skills', nameAr: 'مهارات البقاء' },
    { name: 'Character',       nameAr: 'الأخلاق والسلوك' }
  ],

  /* The school's classes. The office creates these in the portal with one click (School office → Classes),
     and can add more classes there at any time. Rename them to match the school. */
  starterClasses: [
    { name: 'Buds',        nameAr: 'البراعم',     ages: '5–6' },
    { name: 'Explorers',   nameAr: 'المستكشفون',  ages: '7–8' },
    { name: 'Discoverers', nameAr: 'المكتشفون',   ages: '9–10' },
    { name: 'Pioneers',    nameAr: 'الروّاد',      ages: '11–12' },
    { name: 'Leaders',     nameAr: 'القادة',      ages: '13–14' },
    { name: 'Scholars',    nameAr: 'طلبة العلم',  ages: '15+' }
  ],

  /* Portal mode. null = DEMO (sample data, saved only in this browser).
     To go live, paste the school's Firebase web config here (see SETUP.md).
     Include storageBucket so teachers can upload books (PDF / EPUB) to the Reading Clubs. */
  firebase: null,

  policiesReviewed: false   // set true once the committee has approved the policy wording
};
