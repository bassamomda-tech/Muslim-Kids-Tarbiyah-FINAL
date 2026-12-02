/* Alhadarah Academy — shared behaviour for the public pages: language, header/footer, calendar, forms. */
(function () {
  const C = window.ALH, CAL = window.ALH_CAL;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* ?lang=ar in a link, then the visitor's last choice, then the device language */
  let lang = (function () { try { const q = (location.search.match(/[?&]lang=(ar|en)\b/) || [])[1]; if (q) { localStorage.setItem('alh.lang', q); return q; } const s = localStorage.getItem('alh.lang'); if (s) return s; } catch (e) {} return /^ar\b/i.test(navigator.language || '') ? 'ar' : 'en'; })();
  const L = (en, ar) => (lang === 'ar' ? ar : en);

  /* ---------- dates ---------- */
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmt = (s, opt) => parse(s).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', opt || { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const nextSession = () => CAL.study.find(d => d >= iso(new Date())) || null;
  const nextHoliday = () => CAL.holidays.find(d => d >= iso(new Date())) || null;

  /* ---------- language ---------- */
  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-ar]').forEach(el => {
      if (el.dataset.en == null) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === 'ar' ? el.dataset.ar : el.dataset.en;
    });
    $$('[data-ar-ph]').forEach(el => {
      if (el.dataset.enPh == null) el.dataset.enPh = el.placeholder || '';
      el.placeholder = lang === 'ar' ? el.dataset.arPh : el.dataset.enPh;
    });
    chrome(); dynamic();
  }
  function setLang(l) { lang = l; try { localStorage.setItem('alh.lang', l); } catch (e) {} applyLang(); document.dispatchEvent(new CustomEvent('alh:lang', { detail: l })); }

  /* ---------- header + footer ---------- */
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const NAV = [
    ['index.html', 'Home', 'الرئيسية'], ['index.html#programmes', 'Programmes', 'البرامج'], ['index.html#blended', 'Blended learning', 'التعلّم المدمج'],
    ['calendar.html', 'Calendar', 'التقويم'], ['admissions.html', 'Admissions', 'التسجيل'], ['policies.html', 'Parents & policies', 'الأهل واللوائح'], ['index.html#contact', 'Contact', 'تواصل']
  ];
  function chrome() {
    const top = $('#top'), foot = $('#foot'), c = C.contact;
    if (top) {
      top.className = 'top';
      top.innerHTML = `<div class="wrap">
        <a class="brand" href="index.html"><img src="assets/img/logo.svg" alt="" width="46" height="37"><div><b>${esc(L(C.name, C.nameAr))}</b><span>${esc(L(C.nameAr, C.name))}</span></div></a>
        <button class="burger" aria-label="${L('Menu', 'القائمة')}" aria-expanded="false">☰</button>
        <nav class="nav" aria-label="Main">
          ${NAV.map(n => `<a href="${n[0]}"${n[0] === page ? ' aria-current="page"' : ''}>${L(n[1], n[2])}</a>`).join('')}
          <button class="lang" type="button">${lang === 'ar' ? 'English' : 'العربية'}</button>
          <a class="btn sm" href="portal.html" style="color:#fff">${L('Portal login', 'دخول البوابة')}</a>
        </nav></div>`;
      const nav = $('.nav', top), bg = $('.burger', top);
      bg.onclick = () => bg.setAttribute('aria-expanded', nav.classList.toggle('open'));
      $('.lang', top).onclick = () => setLang(lang === 'ar' ? 'en' : 'ar');
    }
    if (foot) {
      const soc = Object.entries(C.social).filter(e => e[1]).map(e => `<li><a href="${esc(e[1])}" rel="noopener">${e[0][0].toUpperCase() + e[0].slice(1)}</a></li>`).join('');
      foot.innerHTML = `<div class="wrap"><div class="cols">
        <div><h4>${esc(L(C.name, C.nameAr))}</h4><p>${L('Supplementary school in ' + C.city + ' — every Sunday, ' + CAL.start + ' – ' + CAL.end + '.', 'مدرسة تكميلية في مانشستر — كل يوم أحد، ' + CAL.start + ' – ' + CAL.end + '.')}</p>
          <p class="ar" style="font-size:1.1rem;color:#f6ecd4">بالعلم نبني حضارة</p></div>
        <div><h4>${L('Explore', 'استكشف')}</h4><ul>${NAV.slice(1).map(n => `<li><a href="${n[0]}">${L(n[1], n[2])}</a></li>`).join('')}<li><a href="portal.html">${L('Parent & student portal', 'بوابة الأهل والطلاب')}</a></li></ul></div>
        <div><h4>${L('Contact', 'تواصل معنا')}</h4><ul>
          ${c.address ? `<li>${esc(c.address)}</li>` : `<li>${esc(C.city)}, UK</li>`}
          ${c.phone ? `<li><a href="tel:${esc(c.phone.replace(/\s/g, ''))}">${esc(c.phone)}</a></li>` : ''}
          ${c.email ? `<li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>` : ''}
          ${soc}</ul></div>
        <div><h4>${L('Safeguarding', 'حماية الطفل')}</h4><p>${L('Worried about a child? Speak to our Designated Safeguarding Lead on any Sunday, or see our', 'هل لديك قلق على طفل؟ تحدّث إلى مسؤول الحماية في أي يوم أحد، أو اطّلع على')} <a href="policies.html#safeguarding">${L('safeguarding policy', 'سياسة الحماية')}</a>.</p>
          ${C.donateUrl ? `<a class="btn gold sm" href="${esc(C.donateUrl)}" rel="noopener">${L('Sponsor a learner', 'اكفل طالبًا')}</a>` : ''}</div>
      </div><div class="legal">© ${new Date().getFullYear()} ${esc(C.name)} · ${L('Operated by', 'تديرها')} ${esc(C.operator)} · ${L('Company No.', 'رقم الشركة')} ${esc(C.companyNo)} · <a href="policies.html#privacy">${L('Privacy', 'الخصوصية')}</a></div></div>`;
    }
    let wa = $('.wa');
    if (c.whatsapp && !wa) { wa = document.createElement('a'); wa.className = 'wa'; wa.rel = 'noopener'; wa.href = 'https://wa.me/' + c.whatsapp; document.body.appendChild(wa); }
    if (wa) wa.textContent = L('WhatsApp us', 'واتساب');
  }

  /* ---------- calendar ---------- */
  function monthHTML(y, m) {
    const first = new Date(y, m - 1, 1), days = new Date(y, m, 0).getDate(), lead = (first.getDay() + 6) % 7, today = iso(new Date());
    const name = first.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { month: 'long', year: 'numeric' });
    const dn = lang === 'ar' ? ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    let cells = '<td></td>'.repeat(lead);
    for (let d = 1; d <= days; d++) {
      const k = y + '-' + pad(m) + '-' + pad(d);
      const cls = [CAL.study.includes(k) ? 's' : '', CAL.holidays.includes(k) ? 'h' : '', k === today ? 't' : ''].join(' ').trim();
      const tip = cls.includes('s') ? L('Study day', 'يوم دراسي') : cls.includes('h') ? L('Holiday — no school', 'عطلة') : '';
      cells += `<td${cls ? ` class="${cls}"` : ''}${tip ? ` title="${tip}"` : ''}>${d}</td>`;
      if ((lead + d) % 7 === 0 && d < days) cells += '</tr><tr>';
    }
    return `<div class="month"><h3>${name}</h3><table><thead><tr>${dn.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody><tr>${cells}</tr></tbody></table></div>`;
  }
  function downloadICS() {
    const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
    const t = s => s.replace(':', '') + '00';
    const ev = (d, sum, allDay) => ['BEGIN:VEVENT', 'UID:' + d + (allDay ? '-h' : '-s') + '@alhadarah', 'DTSTAMP:' + stamp,
      allDay ? 'DTSTART;VALUE=DATE:' + d.replace(/-/g, '') : 'DTSTART;TZID=Europe/London:' + d.replace(/-/g, '') + 'T' + t(CAL.start),
      allDay ? '' : 'DTEND;TZID=Europe/London:' + d.replace(/-/g, '') + 'T' + t(CAL.end), 'SUMMARY:' + sum, C.contact.address ? 'LOCATION:' + C.contact.address.replace(/,/g, '\\,') : '', 'END:VEVENT'].filter(Boolean).join('\r\n');
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Alhadarah Academy//Calendar//EN', 'X-WR-CALNAME:' + C.name + ' ' + CAL.year,
      ...CAL.study.map(d => ev(d, C.name + ' — Sunday school')), ...CAL.holidays.map(d => ev(d, C.name + ' — HOLIDAY (no school)', true)), 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = 'alhadarah-academy-2026-27.ics'; a.click();
  }

  /* ---------- dynamic blocks (re-run on language change) ---------- */
  function dynamic() {
    const cal = $('#cal'); if (cal) cal.innerHTML = CAL.months.map(m => monthHTML(m[0], m[1])).join('');
    const hl = $('#holiday-list'); if (hl) hl.innerHTML = CAL.holidays.map(d => `<li>${fmt(d)}</li>`).join('');
    const nx = $('#next'); if (nx) {
      const n = nextSession(), h = nextHoliday(), today = iso(new Date());
      const days = n ? Math.round((parse(n) - parse(today)) / 864e5) : 0;
      nx.innerHTML = n ? `<div class="eyebrow">${L('Next session', 'الحصة القادمة')}</div>
        <div class="big">${fmt(n, { weekday: 'long', day: 'numeric', month: 'long' })}</div>
        <p class="muted">${CAL.start} – ${CAL.end} · ${days === 0 ? L('today', 'اليوم') : days === 1 ? L('tomorrow', 'غدًا') : L('in ' + days + ' days', 'بعد ' + days + ' يومًا')}</p>
        ${h && h < n ? `<p class="note">${L('Reminder: no school on ', 'تذكير: لا دراسة يوم ')}<b>${fmt(h, { weekday: 'long', day: 'numeric', month: 'long' })}</b>.</p>` : ''}
        <a class="btn ghost sm" href="calendar.html">${L('Full year calendar', 'تقويم العام كاملًا')}</a>`
        : `<div class="big">${L('See you next year!', 'نراكم العام القادم!')}</div><p class="muted">${L('The new calendar will be published here.', 'سيُنشر التقويم الجديد هنا.')}</p>`;
    }
    $$('[data-contact]').forEach(el => {
      const c = C.contact, k = el.dataset.contact;
      if (k === 'list') {
        const rows = [
          c.address && `<li>📍 ${esc(c.address)}${c.mapUrl ? ` · <a href="${esc(c.mapUrl)}" rel="noopener">${L('Map', 'الخريطة')}</a>` : ''}</li>`,
          c.phone && `<li>📞 <a href="tel:${esc(c.phone.replace(/\s/g, ''))}">${esc(c.phone)}</a></li>`,
          c.whatsapp && `<li>💬 <a href="https://wa.me/${esc(c.whatsapp)}" rel="noopener">WhatsApp</a></li>`,
          c.email && `<li>✉️ <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`].filter(Boolean);
        el.innerHTML = rows.length ? rows.join('') : `<li>📍 ${esc(C.city)}, UK</li><li class="muted">${L('Use the form and we will reply as soon as we can.', 'استخدم النموذج وسنردّ عليك في أقرب وقت.')}</li>`;
      }
    });
    $$('[data-if-policy-draft]').forEach(el => el.hidden = !!C.policiesReviewed);
  }

  /* ---------- forms (enrolment, contact, open day, volunteer) ---------- */
  async function sendForm(form) {
    const kind = form.dataset.form, out = $('.form-out', form) || form.appendChild(Object.assign(document.createElement('div'), { className: 'form-out' }));
    const fd = new FormData(form), data = {};
    for (const [k, v] of fd.entries()) { if (k === 'website') continue; data[k] = data[k] ? data[k] + ', ' + v : String(v).trim(); }
    if (fd.get('website')) return;                       // honeypot: bots fill it, people never see it
    data.kind = kind; data.createdAt = new Date().toISOString(); data.status = 'new';
    const btn = $('button[type=submit]', form); btn.disabled = true;
    const done = (cls, msg) => { out.className = 'form-out note ' + cls; out.innerHTML = msg; out.setAttribute('role', 'status'); btn.disabled = false; out.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    const text = Object.entries(data).filter(e => !['kind', 'status'].includes(e[0])).map(e => e[0] + ': ' + e[1]).join('\n');
    try {
      const S = window.ALHStore;
      if (S && S.mode === 'live') { await S.add('applications', data); form.reset(); return done('ok', L('Thank you — we have received it and will be in touch soon, in shā’ Allāh.', 'شكرًا لكم — استلمنا الطلب وسنتواصل معكم قريبًا إن شاء الله.')); }
      if (C.formEndpoint) {
        const r = await fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.reset(); return done('ok', L('Thank you — we have received it and will be in touch soon, in shā’ Allāh.', 'شكرًا لكم — استلمنا الطلب وسنتواصل معكم قريبًا إن شاء الله.'));
      }
      if (C.contact.email) {
        location.href = 'mailto:' + C.contact.email + '?subject=' + encodeURIComponent(C.name + ' — ' + kind) + '&body=' + encodeURIComponent(text);
        return done('info', L('Your email app should now open with the form filled in — press <b>Send</b> to finish.', 'سيفتح تطبيق البريد لديك والنموذج جاهز — اضغط <b>إرسال</b> لإتمام الطلب.'));
      }
      if (S) await S.add('applications', data);          // demo: lands in the admin's "Applications" inbox in this browser
      form.reset();
      done('', L('<b>Demo mode:</b> this was saved in this browser only (see Portal → Admin → Applications). Add the school email or go live in <code>config.js</code> so real enquiries reach the school.', '<b>وضع تجريبي:</b> حُفظ الطلب في هذا المتصفح فقط (البوابة ← الإدارة ← الطلبات). أضف بريد المدرسة في <code>config.js</code> لتصل الطلبات فعليًا.'));
    } catch (e) {
      done('', L('Sorry, that did not send. Please try again', 'عذرًا، لم يُرسل الطلب. حاول مرة أخرى') + (C.contact.email ? L(' or email us at ', ' أو راسلنا على ') + esc(C.contact.email) : '') + '.');
    }
  }

  document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (f) { e.preventDefault(); sendForm(f); } });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-ics]')) downloadICS();
    if (e.target.closest('[data-print]')) window.print();
  });
  window.ALHSite = { L, esc, fmt, iso, parse, nextSession, nextHoliday, monthHTML, downloadICS, get lang() { return lang; }, setLang };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyLang); else applyLang();
})();
