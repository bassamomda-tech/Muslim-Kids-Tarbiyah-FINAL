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

  /* Portal mode. null = DEMO (sample data, saved only in this browser).
     To go live, paste the school's Firebase web config here (see SETUP.md). */
  firebase: null,

  policiesReviewed: false   // set true once the committee has approved the policy wording
};
