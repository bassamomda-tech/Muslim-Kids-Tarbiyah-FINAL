/* Alhadarah Academy portal — shell, sign-in, and the family side (parent view + student view).
   Teacher and admin screens are in portal-staff.js. Data comes from store.js (demo or live). */
(function () {
  const S = window.ALHStore, CAL = window.ALH_CAL, C = window.ALH, app = document.getElementById('app');
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mem = {}, ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return mem[k]; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } } };
  let lang = (function () { try { const q = (location.search.match(/[?&]lang=(ar|en)\b/) || [])[1]; if (q) { localStorage.setItem('alh.lang', q); return q; } const s = localStorage.getItem('alh.lang'); if (s) return s; } catch (e) {} return /^ar\b/i.test(navigator.language || '') ? 'ar' : 'en'; })(), me = null, mode = null, childId = ls.get('alh.child') || null, cache = {}, token = 0;
  const T = (s, ...a) => { let t = (lang === 'ar' && window.ALH_AR && window.ALH_AR[s]) || s; if (lang === 'ar' && t === s && window.ALH_MISS) window.ALH_MISS.add(s); a.forEach((v, i) => { t = t.replace('{' + i + '}', v); }); return t; };

  /* ---------- small helpers ---------- */
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => iso(new Date());
  const fmt = (s, long) => { if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', long ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short', year: 'numeric' }); };
  const nextSession = () => CAL.study.find(d => d >= today());
  const lastSession = () => [...CAL.study].reverse().find(d => d <= today()) || CAL.study[0];
  const by = (k, desc) => (a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * (desc ? -1 : 1);
  const uniq = a => [...new Set(a)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const toast = m => { $$('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); };
  const page = (title, body, actions) => `<div class="p-head"><h1>${title}</h1><div class="chips no-print">${actions || ''}</div></div>${body}`;
  const empty = m => `<p class="muted center" style="padding:28px 0">${m}</p>`;
  const pill = (t, cls) => `<span class="pill ${cls || ''}">${esc(T(t))}</span>`;
  const STATUS = { present: 'green', late: 'amber', absent: 'red', authorised: '' };
  const SUBJECTS = (window.ALH.subjects || []).map(s => s.name);
  (window.ALH.subjects || []).forEach(s => { if (s.nameAr) (window.ALH_AR = window.ALH_AR || {})[s.name] = s.nameAr; });
  const speak = t => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'ar-SA'; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
  const canSpeak = 'speechSynthesis' in window;

  /* ---------- data, scoped to what this user may see (mirrors firestore.rules) ---------- */
  const q = (coll, where) => { const k = coll + JSON.stringify(where || ''); return cache[k] || (cache[k] = S.list(coll, where)); };
  async function kids() {
    if (!cache._kids) cache._kids = (async () => {
      const r = me.role === 'admin' ? await q('students') : me.role === 'teacher' ? await q('students', [['classId', 'in', me.classIds || []]])
        : (await Promise.all((me.childIds || []).map(id => S.get('students', id).catch(() => null)))).filter(Boolean);
      return r.sort(by('name'));
    })();
    return cache._kids;
  }
  async function scoped(coll) {
    if (me.role === 'admin' || coll === 'books') return q(coll);
    if (me.role === 'teacher') return q(coll, [['classId', 'in', me.classIds || []]]);
    if (coll === 'lessons' || coll === 'homework' || coll === 'books') return q(coll, [['classId', 'in', uniq((await kids()).map(k => k.classId))]]);
    return q(coll, [['studentId', 'in', me.childIds || []]]);
  }
  const classes = async () => (await q('classes')).sort((a, b) => ((+a.order || 99) - (+b.order || 99)) || String(a.name).localeCompare(b.name));
  const clubs = async () => (await q('clubs')).sort((a, b) => ((+a.order || 99) - (+b.order || 99)) || String(a.name).localeCompare(b.name));
  const clubsFor = async k => (await clubs()).filter(c => (c.classIds || []).includes(k.classId));
  const className = (cs, id) => { const c = cs.find(x => x.id === id); return c ? (lang === 'ar' && c.nameAr) || c.name : '—'; };
  async function child() { const ks = await kids(); return ks.find(k => k.id === childId) || ks[0] || null; }
  async function write(p, msg) {
    try { await p; cache = {}; toast(msg || T('Saved')); await render(); return true; }
    catch (e) { console.error(e); toast(T('Could not save — please try again')); return false; }
  }
  async function stats(k) {
    const [att, hw, subs, prog, rd] = await Promise.all(['attendance', 'homework', 'submissions', 'progress', 'reading'].map(scoped));
    const a = att.filter(x => x.studentId === k.id).sort(by('date', true)), pres = a.filter(x => x.status === 'present' || x.status === 'late').length;
    const myHw = hw.filter(h => h.classId === k.classId).sort(by('due', true)), mySubs = subs.filter(s => s.studentId === k.id);
    const pr = prog.filter(p => p.studentId === k.id).sort(by('date', true));
    const quizzes = pr.filter(p => p.type === 'quiz'), merits = pr.filter(p => p.type === 'merit');
    const reads = rd.filter(r => r.studentId === k.id), finished = reads.filter(r => r.status === 'finished'), games = pr.filter(p => p.subject === 'Activities club');
    const points = pr.filter(p => ['merit', 'quiz', 'practice'].includes(p.type)).reduce((n, p) => n + (+p.score || 0), 0) + mySubs.length * 5 + pres * 2 + finished.length * 10;
    return { reads, finished, games, att: a, pres, pct: a.length ? Math.round(pres / a.length * 100) : null, hw: myHw, subs: mySubs, todo: myHw.filter(h => !mySubs.some(s => s.homeworkId === h.id)), prog: pr, quizzes, merits, points };
  }
  const BADGES = [
    ['🌱', 'First steps', 'Finish your first online quiz', s => s.quizzes.length >= 1], ['🧠', 'Quiz whizz', 'Finish five online quizzes', s => s.quizzes.length >= 5],
    ['💯', 'Full marks', 'Get every answer right in a quiz', s => s.quizzes.some(q => q.outOf && q.score === q.outOf)], ['✏️', 'Homework hero', 'Hand in three pieces of homework', s => s.subs.length >= 3],
    ['🗓', 'Always here', 'Attend five Sundays', s => s.pres >= 5], ['⭐', 'Star character', 'Earn a merit from your teacher', s => s.merits.length >= 1],
    ['📖', 'Qur’an keeper', 'Have three Qur’an checks recorded', s => s.prog.filter(p => p.type === 'quran').length >= 3], ['📚', 'Bookworm', 'Finish three books in your reading club', s => s.finished.length >= 3],
    ['♞', 'Thinker', 'Win five brain games', s => s.games.reduce((n, g) => n + (+g.wins || 1), 0) >= 5], ['🏆', 'Fifty club', 'Reach 50 points', s => s.points >= 50]
  ];

  /* ---------- views ---------- */
  const views = {}, acts = {}, saves = {};
  const NAV = {
    parent: [['home', '🏠', 'Home'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['attendance', '🗓', 'Attendance'], ['progress', '📈', 'Progress'], ['reading', '📗', 'Reading'], ['details', '🧾', 'Child details'], ['messages', '💬', 'Messages'], ['forms', '📝', 'Forms'], ['fees', '💷', 'Fees'], ['account', '👤', 'Account']],
    student: [['home', '🏠', 'Home'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['reading', '📗', 'Reading club'], ['games', '♞', 'Activities club'], ['practice', '🔤', 'Practice'], ['quran', '📖', 'Qur’an'], ['badges', '🏅', 'Badges']],
    teacher: [['home', '🏠', 'Home'], ['register', '✅', 'Register'], ['sheet', '🗒', 'Attendance sheet'], ['grades', '🎓', 'Gradebook'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['records', '📈', 'Progress'], ['clubs', '📗', 'Reading clubs'], ['games', '♞', 'Activities club'], ['messages', '💬', 'Messages'], ['news', '📣', 'Announcements']],
    admin: [['home', '🏠', 'Dashboard'], ['students', '🧒', 'Students'], ['classes', '🏫', 'Classes'], ['applications', '📥', 'Applications'], ['fees', '💷', 'Fees'], ['news', '📣', 'Announcements'], ['forms', '📝', 'Forms'], ['register', '✅', 'Register'], ['sheet', '🗒', 'Attendance sheet'], ['grades', '🎓', 'Gradebook'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['records', '📈', 'Progress'], ['clubs', '📗', 'Reading clubs'], ['games', '♞', 'Activities club'], ['messages', '💬', 'Messages'], ['people', '🔑', 'Accounts']]
  };
  const isFamily = () => mode === 'parent' || mode === 'student';

  function nextCard() {
    const n = nextSession(), h = CAL.holidays.find(d => d >= today());
    return `<div class="card"><div class="eyebrow">${T('Next session')}</div>${n ? `<div class="stat" style="font-size:1.3rem">${fmt(n, 1)}</div><p class="muted small">${CAL.start} – ${CAL.end}</p>` : `<p>${T('The school year has finished.')}</p>`}
      ${h && (!n || h < n) ? `<p class="note small">${T('No school on {0}', fmt(h, 1))}</p>` : ''}<a class="small" href="calendar.html">${T('Full calendar')}</a></div>`;
  }
  async function newsList(limit) {
    const ks = isFamily() ? await kids() : [], cls = ks.map(k => k.classId), cs = await classes();
    let a = (await q('announcements')).filter(x => !isFamily() || x.audience === 'all' || cls.includes(x.audience)).sort(by('date', true));
    if (limit) a = a.slice(0, limit);
    a.sort((x, y) => (!!y.important - !!x.important) || 0);
    return a.length ? `<ul class="list">${a.map(x => `<li${x.important ? ' style="background:var(--gold-l);border-radius:10px;padding:12px"' : ''}><div class="rowx"><b>${x.important ? '📌 ' : ''}${esc(x.title)}</b><span class="small muted">${fmt(x.date)}</span></div><p style="margin:.3em 0;white-space:pre-line">${esc(x.body)}</p>${safeUrl(x.link) ? `<p style="margin:.3em 0"><a href="${esc(x.link)}" target="_blank" rel="noopener">${T('Open link')} ↗</a></p>` : ''}<span class="small muted">${esc(x.author || '')} · ${x.audience === 'all' ? T('Whole school') : esc(className(cs, x.audience))}</span>
      ${!isFamily() ? ` <button class="btn sm ghost" data-act="emailNews" data-id="${x.id}">✉ ${T('Email to parents')}</button> <button class="btn sm ghost" data-act="delNews" data-id="${x.id}">${T('Delete')}</button>` : ''}</li>`).join('')}</ul>` : empty(T('No announcements yet.'));
  }

  views['parent:home'] = async () => {
    const ks = await kids(), cs = await classes();
    if (!ks.length) return page(T('Welcome'), `<p class="note info">${T('Your account is active but no child is linked to it yet. Please ask the school office to link your children.')}</p>`);
    const cards = await Promise.all(ks.map(async k => {
      const s = await stats(k);
      const c = cs.find(x => x.id === k.classId) || {};
      return `<div class="card"><div class="rowx"><h3 style="margin:0">${esc(k.name)}</h3>${pill(className(cs, k.classId), 'gold')}</div>${c.teacher ? `<p class="small muted" style="margin:.3em 0 0">${T('Teacher')}: ${esc(c.teacher)}</p>` : ''}
        <div class="grid" style="grid-template-columns:repeat(3,1fr);margin:14px 0;text-align:center"><div><div class="stat">${s.pct == null ? '–' : s.pct + '%'}</div><span class="small muted">${T('Attendance')}</span></div>
        <div><div class="stat">${s.todo.length}</div><span class="small muted">${T('Homework to do')}</span></div><div><div class="stat">${s.points}</div><span class="small muted">${T('Points')}</span></div></div>
        <div class="chips"><button class="btn sm" data-act="pick" data-id="${k.id}" data-go="homework">${T('Homework')}</button><button class="btn sm ghost" data-act="pick" data-id="${k.id}" data-go="progress">${T('Progress')}</button>
        <button class="btn sm gold" data-act="studentView" data-id="${k.id}">${T('Open student view')}</button></div></div>`;
    }));
    const prof = await scoped('profiles'), missing = ks.filter(k => !profileDone(prof.find(p => p.studentId === k.id)));
    const todo = (await formsToDo(ks)).length, fees = await scoped('fees'), owed = fees.reduce((n, f) => n + Math.max(0, (+f.amount || 0) - (+f.paid || 0)), 0);
    const alerts = [...missing.map(k => `<button class="btn sm danger" data-act="pick" data-id="${k.id}" data-go="details">🧾 ${T('Complete {0}’s details', esc(k.name.split(' ')[0]))}</button>`), todo ? `<a class="btn sm" href="#/forms">📝 ${T('{0} forms to complete', todo)}</a>` : '', owed > 0 ? `<a class="btn sm gold" href="#/fees">💷 ${T('Fees to pay: £{0}', owed.toFixed(2))}</a>` : ''].filter(Boolean);
    return page(T('As-salāmu ʿalaykum, {0}', esc(me.name.split(' ')[0])), (alerts.length ? `<div class="card chips" style="margin-bottom:16px;background:var(--purple-l)"><b>${T('Needs your attention')}:</b> ${alerts.join('')}</div>` : '') + `<div class="grid g2">${cards.join('')}</div>
      <div class="grid g2" style="margin-top:20px;align-items:start">${nextCard()}<div class="card"><h3>${T('Quick actions')}</h3><div class="chips"><a class="btn sm ghost" href="#/attendance">${T('Report an absence')}</a><a class="btn sm ghost" href="#/messages">${T('Message the teacher')}</a><a class="btn sm ghost" href="#/fees">${T('Fees')}</a></div></div></div>
      <div class="card" style="margin-top:20px"><h3>${T('Announcements')}</h3>${await newsList(4)}</div>`);
  };

  views['student:home'] = async () => {
    const k = await child(); if (!k) return empty(T('No student selected.'));
    const s = await stats(k), ls2 = (await scoped('lessons')).filter(l => l.classId === k.classId).sort(by('date', true)).slice(0, 3);
    const earned = BADGES.filter(b => b[3](s)).length;
    return page(T('As-salāmu ʿalaykum, {0}!', esc(k.name.split(' ')[0])) + ' 👋', `<div class="grid g3">
        <div class="card center"><div class="stat">⭐ ${s.points}</div><span class="muted">${T('Points')}</span></div>
        <div class="card center"><div class="stat">🏅 ${earned}/${BADGES.length}</div><a href="#/badges">${T('Badges')}</a></div>
        <div class="card center"><div class="stat">✏️ ${s.todo.length}</div><a href="#/homework">${T('Homework to do')}</a></div></div>
      <h2 style="font-size:1.3rem;margin-top:24px">${T('This week’s lessons')}</h2>
      <div class="grid g3">${ls2.map(l => lessonCard(l, s)).join('') || empty(T('No lessons yet.'))}</div>
      <div class="grid g2" style="margin-top:20px">${nextCard()}<div class="card"><h3>🔤 ${T('Daily practice')}</h3><p class="muted">${T('Ten minutes a day makes a big difference.')}</p><a class="btn sm" href="#/practice">${T('Practise Arabic letters')}</a></div></div>`);
  };

  const lessonCard = (l, s) => { const done = s && s.quizzes.find(p => p.id === 'quiz_' + l.id + '_' + p.studentId); return `<a class="card" href="#/lesson/${l.id}" style="text-decoration:none;color:inherit;display:block">
    <div class="rowx">${pill(l.subject)}<span class="small muted">${fmt(l.date)}</span></div><h3 style="margin:.5em 0 .3em">${esc(l.title)}</h3>
    <p class="muted small" style="margin:0">${esc((l.summary || '').slice(0, 90))}${(l.summary || '').length > 90 ? '…' : ''}</p>${done ? `<p style="margin:.6em 0 0">${pill('Quiz done', 'green')} ${done.score}/${done.outOf}</p>` : ''}</a>`; };

  views['family:lessons'] = async () => {
    const k = await child(); if (!k) return empty(T('No student selected.'));
    const live = safeUrl(((await classes()).find(c => c.id === k.classId) || {}).liveUrl), s = await stats(k), all = (await scoped('lessons')).filter(l => l.classId === k.classId).sort(by('date', true));
    return page(T('Lessons') + (mode === 'parent' ? ' — ' + esc(k.name) : ''), `<p class="muted">${T('Every Sunday lesson is saved here with its recap, words and a short quiz.')}</p>
      <div class="grid g3">${all.map(l => lessonCard(l, s)).join('') || empty(T('No lessons yet.'))}</div>`, live ? `<a class="btn sm gold" href="${esc(live)}" target="_blank" rel="noopener">🎥 ${T('Join the online class')}</a>` : '');
  };

  const ytId = u => { const m = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/.exec(u || ''); return m && m[1]; };
  const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';
  views['family:lesson'] = views['staff:lesson'] = async id => {
    const l = await S.get('lessons', id); if (!l) return empty(T('Lesson not found.'));
    const k = isFamily() ? await child() : null, yt = ytId(l.videoUrl), res = (l.resources || []).filter(r => safeUrl(r.url));
    const prev = k ? (await scoped('progress')).find(p => p.id === 'quiz_' + l.id + '_' + k.id) : null;
    return page(esc(l.title), `<p>${pill(l.subject)} <span class="muted small">${fmt(l.date, 1)} · ${esc(l.author || '')}</span></p>
      <div class="card"><h3>${T('Lesson recap')}</h3><p style="white-space:pre-line">${esc(l.summary)}</p>
        ${yt ? `<div style="position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;margin-top:10px"><iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="${esc(l.title)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allowfullscreen loading="lazy"></iframe></div>` : safeUrl(l.videoUrl) ? `<a class="btn sm" href="${esc(l.videoUrl)}" target="_blank" rel="noopener">▶ ${T('Watch the video')}</a>` : ''}
        ${res.length || (l.files || []).length ? `<h3 style="margin-top:16px">${T('Resources')}</h3><ul>${res.map(r => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title || r.url)}</a></li>`).join('')}${fileItems(l.files)}</ul>` : ''}</div>
      ${(l.vocab || []).length ? `<div class="card" style="margin-top:16px"><h3>${T('Words to learn')}</h3><p class="muted small">${T('Tap a card to see the meaning.')}</p><div class="flash">${l.vocab.map(v => `<button class="fc" type="button" data-act="flip" data-ar="${esc(v.ar)}"><span><b lang="ar">${esc(v.ar)}</b><span class="back" hidden><br><i>${esc(v.tr || '')}</i><br>${esc(v.en)}</span></span></button>`).join('')}</div></div>` : ''}
      ${(l.quiz || []).length ? `<div class="card quiz" style="margin-top:16px"><h3>${T('Quick quiz')}</h3>${prev ? `<p class="note ok">${T('Best score so far: {0}/{1}', prev.score, prev.outOf)}</p>` : ''}
        <form data-save="quiz" data-id="${l.id}">${l.quiz.map((qq, i) => `<fieldset><legend>${i + 1}. ${esc(qq.q)}</legend>${shuffle(qq.options.map((o, j) => [o, j])).map(o => `<label><input type="radio" name="q${i}" value="${o[1]}" required> <span>${esc(o[0])}</span></label>`).join('')}</fieldset>`).join('')}
        <button class="btn" type="submit">${T('Check my answers')}</button></form></div>` : ''}
      <p style="margin-top:16px"><a href="#/lessons">← ${T('All lessons')}</a></p>`);
  };
  acts.flip = el => { el.classList.toggle('flip'); const b = $('.back', el); b.hidden = !b.hidden; if (!b.hidden && canSpeak) speak(el.dataset.ar); };
  saves.quiz = async (d, form) => {
    const l = await S.get('lessons', form.dataset.id), k = isFamily() ? await child() : null;
    let score = 0; l.quiz.forEach((qq, i) => { const ok = +d['q' + i] === qq.answer; if (ok) score++; const fs = $$('fieldset', form)[i]; fs.style.borderColor = ok ? 'var(--green)' : 'var(--red)'; fs.style.background = ok ? 'var(--green-l)' : 'var(--red-l)'; });
    const msg = score === l.quiz.length ? T('Mā shā’ Allāh — full marks! 🎉') : T('You scored {0} out of {1}. Have another go!', score, l.quiz.length);
    let out = $('.result', form); if (!out) { out = document.createElement('p'); out.className = 'result note ok'; form.appendChild(out); } out.textContent = msg; out.setAttribute('role', 'status');
    if (k) { const id = 'quiz_' + l.id + '_' + k.id, old = await S.get('progress', id).catch(() => null);
      if (!old || score > old.score) { await S.set('progress', id, { studentId: k.id, classId: k.classId, type: 'quiz', subject: l.subject, title: l.title, score, outOf: l.quiz.length, date: today(), lessonId: l.id, by: 'online' }); cache = {}; } }
  };

  views['family:homework'] = async () => {
    const k = await child(); if (!k) return empty(T('No student selected.'));
    const s = await stats(k);
    const item = h => { const sub = s.subs.find(x => x.homeworkId === h.id), late = !sub && h.due < today();
      return `<div class="card" style="margin-bottom:14px"><div class="rowx"><div>${pill(h.subject)} ${sub ? (sub.status === 'marked' ? pill('Marked', 'green') : pill('Handed in', 'gold')) : late ? pill('Overdue', 'red') : pill('To do', 'amber')}</div><span class="small muted">${T('Due')} ${fmt(h.due)}</span></div>
        <h3 style="margin:.5em 0 .2em">${esc(h.title)}</h3><p style="white-space:pre-line">${esc(h.details)}</p>${safeUrl(h.link) ? `<p><a class="btn sm ghost" href="${esc(h.link)}" target="_blank" rel="noopener">📎 ${T('Worksheet / resource')}</a></p>` : ''}${(h.files || []).length ? `<ul class="small">${fileItems(h.files)}</ul>` : ''}
        ${sub && sub.status === 'marked' ? `<p class="note ok"><b>${sub.mark}/${h.outOf}</b> — ${esc(sub.feedback || '')}</p>` : ''}
        ${sub ? `<p class="small muted">${T('Handed in')} ${fmt(sub.submittedAt)}: ${esc(sub.text)}</p>` : ''}
        ${!sub || sub.status !== 'marked' ? `<details class="form"><summary>${sub ? T('Change my answer') : T('Hand in')}</summary><form data-save="submit" data-id="${h.id}" style="margin-top:10px">
          <div class="field"><label>${T('Your answer, or a note for the teacher')}</label><textarea name="text" required>${sub ? esc(sub.text) : ''}</textarea></div>
          <div class="field"><label>${T('Link to a photo or file (optional)')}</label><input name="link" type="url" placeholder="https://" value="${sub ? esc(sub.link || '') : ''}"></div>
          <button class="btn sm" type="submit">${T('Hand in')}</button></form></details>` : ''}</div>`; };
    return page(T('Homework') + (mode === 'parent' ? ' — ' + esc(k.name) : ''), s.hw.map(item).join('') || empty(T('No homework has been set yet.')));
  };
  saves.submit = async (d, form) => { const k = await child(), h = await S.get('homework', form.dataset.id);
    await write(S.set('submissions', h.id + '_' + k.id, { homeworkId: h.id, studentId: k.id, classId: k.classId, text: d.text, link: safeUrl(d.link), submittedAt: new Date().toISOString(), status: 'submitted' }), T('Handed in — well done!')); };

  views['parent:attendance'] = async () => {
    const k = await child(); if (!k) return empty(T('No student selected.'));
    const s = await stats(k), abs = (await scoped('absences')).filter(a => a.studentId === k.id && a.date >= today()).sort(by('date'));
    const upcoming = CAL.study.filter(d => d >= today()).slice(0, 10);
    return page(T('Attendance') + ' — ' + esc(k.name), `<div class="grid g2" style="align-items:start">
      <div class="card"><div class="stat">${s.pct == null ? '–' : s.pct + '%'}</div><p class="muted">${T('{0} of {1} Sundays attended', s.pres, s.att.length)}</p><div class="bar"><i style="width:${s.pct || 0}%"></i></div>
        <div class="scroll" style="margin-top:16px"><table class="data"><thead><tr><th>${T('Date')}</th><th>${T('Status')}</th><th>${T('Note')}</th></tr></thead><tbody>
        ${s.att.map(a => `<tr><td>${fmt(a.date)}</td><td>${pill(a.status, STATUS[a.status])}</td><td>${esc(a.note || '')}</td></tr>`).join('') || `<tr><td colspan="3">${T('No registers yet.')}</td></tr>`}</tbody></table></div></div>
      <div class="card"><h3>${T('Report an absence')}</h3><form data-save="absence"><div class="field"><label>${T('Which Sunday?')}</label><select name="date" required>${upcoming.map(d => `<option value="${d}">${fmt(d, 1)}</option>`).join('')}</select></div>
        <div class="field"><label>${T('Reason')}</label><textarea name="reason" required></textarea></div><button class="btn sm" type="submit">${T('Send to the school')}</button></form>
        ${abs.length ? `<h3 style="margin-top:18px">${T('Absences you have reported')}</h3><ul class="list">${abs.map(a => `<li>${fmt(a.date, 1)} — ${esc(a.reason)}</li>`).join('')}</ul>` : ''}</div></div>`);
  };
  saves.absence = async d => { const k = await child(); await write(S.set('absences', d.date + '_' + k.id, { studentId: k.id, classId: k.classId, studentName: k.name, date: d.date, reason: d.reason, by: me.name, byUid: me.uid, at: new Date().toISOString() }), T('Thank you — the school has been told.')); };

  const recTable = (rows, cols) => rows.length ? `<div class="scroll"><table class="data"><thead><tr>${cols.map(c => `<th>${T(c[0])}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${cols.map(c => `<td>${c[1](r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : empty(T('Nothing recorded yet.'));
  const score = r => r.outOf ? `<b>${r.score}/${r.outOf}</b>` : r.score != null ? `<b>+${r.score}</b>` : '';
  const recCols = [['Date', r => fmt(r.date)], ['Subject', r => esc(T(r.subject))], ['Details', r => esc(r.title)], ['Result', score], ['Teacher’s note', r => esc(r.note || '')]];
  views['parent:progress'] = async () => {
    const k = await child(); if (!k) return empty(T('No student selected.'));
    const s = await stats(k), cs = await classes(), of = t => s.prog.filter(p => p.type === t);
    return page(T('Progress') + ' — ' + esc(k.name), `<p class="muted">${esc(className(cs, k.classId))} · ${T('Attendance')} ${s.pct == null ? '–' : s.pct + '%'} · ${T('Points')} ${s.points}</p>
      <div class="card" style="margin-bottom:16px"><h3>📝 ${T('Assessments')}</h3>${recTable(of('assessment'), recCols)}</div>
      <div class="card" style="margin-bottom:16px"><h3>📖 ${T('Qur’an')}</h3>${recTable(of('quran'), recCols)}</div>
      <div class="card" style="margin-bottom:16px"><h3>⭐ ${T('Merits')}</h3>${recTable(of('merit'), recCols.slice(0, 4))}</div>
      <div class="card" style="margin-bottom:16px"><h3>💻 ${T('Online quizzes & practice')}</h3>${recTable(s.prog.filter(p => p.type === 'quiz' || p.type === 'practice'), recCols.slice(0, 4))}</div>
      ${of('report').length ? `<div class="card"><h3>🗒 ${T('Teacher reports')}</h3>${of('report').map(r => `<p><b>${esc(r.title)}</b> <span class="small muted">${fmt(r.date)} · ${esc(r.by || '')}</span><br>${esc(r.note)}</p>`).join('')}</div>` : ''}`,
      `<button class="btn sm ghost" data-act="print">🖨 ${T('Print report')}</button>`);
  };
  acts.print = () => window.print();

  views['student:quran'] = async () => {
    const k = await child(), s = await stats(k), rows = s.prog.filter(p => p.type === 'quran');
    return page('📖 ' + T('My Qur’an'), `<div class="card" style="margin-bottom:16px"><h3>${T('What my teacher heard')}</h3>${recTable(rows, [['Date', r => fmt(r.date)], ['Details', r => esc(r.title)], ['Result', r => '⭐'.repeat(Math.max(0, Math.min(5, +r.score || 0)))], ['Teacher’s note', r => esc(r.note || '')]])}</div>
      <div class="card"><h3>${T('Practice at home')}</h3><p class="muted">${T('Did you read or revise Qur’an today? Log it and earn 2 points.')}</p>
      ${s.prog.some(p => p.id === 'practice_quran_' + today() + '_' + k.id) ? `<p class="note ok">${T('Logged for today — bārakAllāhu fīk!')}</p>` : `<button class="btn" data-act="logQuran">${T('I practised today')} ✅</button>`}</div>`);
  };
  acts.logQuran = async () => { const k = await child(); await write(S.set('progress', 'practice_quran_' + today() + '_' + k.id, { studentId: k.id, classId: k.classId, type: 'practice', subject: 'Qur’an', title: 'Qur’an practice at home', score: 2, date: today(), by: 'online' }), T('Logged — well done!')); };

  views['student:badges'] = async () => { const k = await child(), s = await stats(k);
    return page('🏅 ' + T('Badges'), `<p class="lead">⭐ ${T('{0} points so far', s.points)}</p><div class="grid g4">${BADGES.map(b => `<div class="badge ${b[3](s) ? '' : 'off'}"><div class="e">${b[0]}</div><b>${T(b[1])}</b><span class="small muted">${T(b[2])}</span></div>`).join('')}</div>
      <p class="muted small" style="margin-top:16px">${T('Points come from attendance, homework, quizzes, practice and merits from your teacher.')}</p>`); };

  /* Arabic letters practice */
  const LETTERS = [['ا', 'Alif'], ['ب', 'Bā’'], ['ت', 'Tā’'], ['ث', 'Thā’'], ['ج', 'Jīm'], ['ح', 'Ḥā’'], ['خ', 'Khā’'], ['د', 'Dāl'], ['ذ', 'Dhāl'], ['ر', 'Rā’'], ['ز', 'Zāy'], ['س', 'Sīn'], ['ش', 'Shīn'], ['ص', 'Ṣād'], ['ض', 'Ḍād'], ['ط', 'Ṭā’'], ['ظ', 'Ẓā’'], ['ع', 'ʿAyn'], ['غ', 'Ghayn'], ['ف', 'Fā’'], ['ق', 'Qāf'], ['ك', 'Kāf'], ['ل', 'Lām'], ['م', 'Mīm'], ['ن', 'Nūn'], ['ه', 'Hā’'], ['و', 'Wāw'], ['ي', 'Yā’']];
  let game = null;
  views['student:practice'] = async () => {
    if (game && game.i < game.qs.length) { const g = game, cur = g.qs[g.i];
      return page('🔤 ' + T('Letter challenge'), `<div class="card"><p class="muted">${T('Question {0} of {1}', g.i + 1, g.qs.length)} · ${T('Score')} ${g.score}</p><div class="bar" style="margin-bottom:16px"><i style="width:${g.i * 10}%"></i></div>
        <h2>${T('Which letter is “{0}”?', cur.a[1])}</h2><div class="opts">${cur.opts.map(o => `<button type="button" data-act="answer" data-l="${o[0]}" lang="ar">${o[0]}</button>`).join('')}</div></div>`); }
    const done = game; game = null;
    return page('🔤 ' + T('Practise Arabic letters'), `${done ? `<p class="note ok">${T('You scored {0} out of {1}. Have another go!', done.score, done.qs.length)}</p>` : ''}
      <div class="card" style="margin-bottom:16px"><h3>${T('Letter challenge')}</h3><p class="muted">${T('Ten quick questions. Each right answer is a point.')}</p><button class="btn" data-act="startGame">${T('Start')}</button></div>
      <div class="card"><h3>${T('The alphabet')}</h3><p class="muted small">${canSpeak ? T('Tap a letter to hear it.') : T('Say each letter out loud.')}</p><div class="letters">${LETTERS.map(l => `<button type="button" data-act="say" data-l="${l[0]}" title="${l[1]}" lang="ar">${l[0]}</button>`).join('')}</div></div>`);
  };
  acts.say = el => { speak(el.dataset.l); toast(LETTERS.find(l => l[0] === el.dataset.l)[1]); };
  acts.startGame = () => { game = { i: 0, score: 0, qs: shuffle(LETTERS).slice(0, 10).map(a => ({ a, opts: shuffle([a, ...shuffle(LETTERS.filter(l => l !== a)).slice(0, 3)]) })) }; render(); };
  acts.answer = async el => { const g = game, ok = el.dataset.l === g.qs[g.i].a[0]; $$('.opts button').forEach(b => { b.disabled = true; if (b.dataset.l === g.qs[g.i].a[0]) b.classList.add('ok'); }); if (!ok) el.classList.add('no'); else g.score++;
    setTimeout(async () => { g.i++; if (g.i >= g.qs.length && g.score) { const k = await child(); const id = 'practice_letters_' + today() + '_' + k.id, old = await S.get('progress', id).catch(() => null);
      if (!old || g.score > old.score) { try { await S.set('progress', id, { studentId: k.id, classId: k.classId, type: 'practice', subject: 'Arabic', title: 'Letter challenge', score: g.score, outOf: 10, date: today(), by: 'online' }); cache = {}; } catch (e) {} } } render(); }, 700); };

  /* messages: one conversation per child, between the family and the class teachers */
  async function threadHTML(k) {
    const ms = (await scoped('messages')).filter(m => m.studentId === k.id).sort(by('at'));
    return `<div class="thread" id="thread">${ms.map(m => `<div class="msg ${m.fromUid === me.uid ? 'mine' : ''}">${esc(m.text)}<small>${esc(m.fromName)} · ${fmt(m.at)}</small></div>`).join('') || empty(T('No messages yet. Say salām!'))}</div>
      <form data-save="message" data-id="${k.id}" style="display:flex;gap:8px;margin-top:12px"><label class="sr" for="msg-t">${T('Message')}</label><input id="msg-t" name="text" required placeholder="${T('Write a message…')}" autocomplete="off"><button class="btn sm" type="submit">${T('Send')}</button></form>
      <p class="small muted" style="margin-top:8px">${T('Messages are between parents and school staff, and can be seen by the school office.')}</p>`;
  }
  views['parent:messages'] = async () => { const k = await child(); if (!k) return empty(T('No student selected.')); const cs = await classes(), c = cs.find(x => x.id === k.classId);
    return page(T('Messages'), `<div class="card"><p class="muted">${T('About {0} — with {1}', esc(k.name), esc((c && c.teacher) || T('the class teacher')))}</p>${await threadHTML(k)}</div>`); };
  saves.message = async (d, form) => { const k = (await kids()).find(x => x.id === form.dataset.id);
    await write(S.add('messages', { studentId: k.id, classId: k.classId, fromUid: me.uid, fromName: me.name, fromRole: me.role, text: d.text, at: new Date().toISOString() }), T('Sent')); };

  views['parent:fees'] = async () => { const pay = await paySettings(), ks = await kids(), fees = (await scoped('fees')).sort(by('due', true)), nm = id => (ks.find(k => k.id === id) || {}).name || '';
    const owed = fees.reduce((n, f) => n + Math.max(0, (+f.amount || 0) - (+f.paid || 0)), 0);
    return page(T('Fees'), `<div class="card" style="margin-bottom:16px"><div class="stat">£${owed.toFixed(2)}</div><span class="muted">${T('Balance to pay')}</span></div>
      ${recTable(fees, [['Child', f => esc(nm(f.studentId))], ['Term', f => esc(f.term)], ['Amount', f => '£' + (+f.amount).toFixed(2)], ['Paid', f => '£' + (+f.paid || 0).toFixed(2)], ['Due', f => f.due ? fmt(f.due) : ''], ['Status', f => pill(f.status, f.status === 'paid' ? 'green' : f.status === 'due' ? 'red' : 'amber')], ['Note', f => esc(f.note || '')],
        ['', f => f.status === 'paid' ? '' : (safeUrl(f.payUrl || pay.payUrl) ? `<a class="btn sm" href="${esc(f.payUrl || pay.payUrl)}" target="_blank" rel="noopener" style="margin-bottom:6px">${T('Pay now')} ↗</a><br>` : '') + (f.claimed ? `<span class="small">${pill('You told us you paid', 'gold')}<br>${fmt(f.claimed)} — ${T('the office will confirm')}</span>` : `<details><summary class="small">${T('I have paid')}</summary><form data-save="claimFee" data-id="${f.id}" style="margin-top:8px;min-width:200px"><input name="claimNote" required placeholder="${T('How and when? e.g. bank transfer 3 Dec')}" aria-label="${T('How did you pay?')}"><button class="btn sm" type="submit" style="margin-top:6px">${T('Tell the office')}</button></form></details>`)]])}
      ${payBox(pay)}<p class="note info" style="margin-top:16px">${T('If fees are a difficulty, please speak to us in confidence — no child is turned away for inability to pay.')}</p>`); };
  async function paySettings() { let st = null; try { st = await S.get('settings', 'payment'); } catch (e) {} const p = Object.assign({}, window.ALH.payment || {}); if (st) Object.keys(st).forEach(k => { if (k !== 'id' && st[k] !== '') p[k] = st[k]; }); return p; }
  function payBox(p) { const rows = [['Account name', p.accountName], ['Sort code', p.sortCode], ['Account number', p.accountNumber], ['Reference', p.reference && T(p.reference)]].filter(r => r[1]);
    if (!rows.length && !p.payUrl) return `<p class="note" style="margin-top:16px">${T('Payment details are given by the school office.')}</p>`;
    return `<div class="card" style="margin-top:16px"><h3>${T('How to pay')}</h3>${rows.length ? `<table class="data" style="max-width:460px"><tbody>${rows.map(r => `<tr><th>${T(r[0])}</th><td><b>${esc(r[1])}</b></td></tr>`).join('')}</tbody></table>` : ''}
      ${safeUrl(p.payUrl) ? `<p style="margin-top:12px"><a class="btn" href="${esc(p.payUrl)}" target="_blank" rel="noopener">${T('Pay online')} ↗</a></p>` : ''}${p.note ? `<p class="small muted">${esc(T(p.note))}</p>` : ''}</div>`; }
  saves.claimFee = (d, f) => write(S.set('fees', f.dataset.id, { claimed: today(), claimNote: String(d.claimNote).slice(0, 300) }), T('Thank you — the office has been told.'));

  /* ---------- child details, filled in by the parent (admission / registration form) ---------- */
  const YN = ['Yes', 'No'];
  const PROFILE = [
    ['About your child', [['legalName', 'Legal full name', 'text', 1], ['preferredName', 'Preferred name (if different)', 'text'], ['dob', 'Date of birth', 'date', 1], ['sex', 'Sex', ['Male', 'Female'], 1],
      ['firstLanguage', 'First language at home', 'text', 1], ['otherLanguages', 'Other languages spoken', 'text'], ['mainSchool', 'Main (weekday) school', 'text'], ['yearGroup', 'School year group', 'text']]],
    ['Home address', [['address', 'Address', 'textarea', 1], ['postcode', 'Postcode', 'text', 1]]],
    ['Parent / carer 1', [['p1Name', 'Full name', 'text', 1], ['p1Relation', 'Relationship to child', 'text', 1], ['p1Phone', 'Mobile', 'tel', 1], ['p1Email', 'Email', 'email', 1], ['p1PR', 'Has parental responsibility?', YN, 1]]],
    ['Parent / carer 2', [['p2Name', 'Full name', 'text'], ['p2Relation', 'Relationship to child', 'text'], ['p2Phone', 'Mobile', 'tel'], ['p2Email', 'Email', 'email'], ['p2PR', 'Has parental responsibility?', YN]]],
    ['Emergency contacts (other than parents)', [['e1Name', 'Contact 1 — name', 'text', 1], ['e1Relation', 'Contact 1 — relationship', 'text', 1], ['e1Phone', 'Contact 1 — phone', 'tel', 1], ['e2Name', 'Contact 2 — name', 'text'], ['e2Relation', 'Contact 2 — relationship', 'text'], ['e2Phone', 'Contact 2 — phone', 'tel']]],
    ['Collection & safety', [['collectors', 'Who may collect your child? (names & relationship)', 'textarea', 1], ['collectPassword', 'Collection password (for anyone not listed)', 'text'], ['walkHome', 'May your child leave on their own at the end of the day? (age 11+ only)', YN, 1], ['courtOrder', 'Is there any court order or person who must NOT collect your child?', 'textarea']]],
    ['Health & medical', [['gpName', 'GP surgery name', 'text', 1], ['gpPhone', 'GP phone', 'tel'], ['conditions', 'Medical conditions (e.g. asthma, epilepsy, diabetes) — write “None” if none', 'textarea', 1],
      ['allergies', 'Allergies (food, medicine, other) — write “None” if none', 'textarea', 1], ['allergyLevel', 'How serious is the allergy?', ['No allergy', 'Mild', 'Severe', 'Severe — carries an adrenaline auto-injector (EpiPen)'], 1], ['medication', 'Regular medication (name, dose, when)', 'textarea'],
      ['dietary', 'Dietary needs', 'textarea'], ['send', 'Learning, behaviour or special educational needs (SEND) we should know about', 'textarea'], ['otherNeeds', 'Anything else that helps us care for your child', 'textarea']]],
    ['Consents', [['cPhotoInternal', 'Photos of my child may be used inside the school (displays, portal)', YN, 1], ['cPhotoWeb', 'Photos may be used on the school website and printed leaflets (no names)', YN, 1], ['cPhotoSocial', 'Photos may be used on the school’s social media (no names)', YN, 1],
      ['cFirstAid', 'Trained staff may give basic first aid', YN, 1], ['cEmergency', 'In an emergency, staff may seek medical treatment if I cannot be reached', YN, 1], ['cTrips', 'My child may join local walks and visits during school hours', YN, 1], ['cData', 'I agree to the school holding this information to care for my child (see the privacy notice)', ['Yes'], 1]]],
    ['Declaration', [['signedName', 'Type your full name to confirm the information is correct', 'text', 1]]]
  ];
  const PFIELDS = [].concat(...PROFILE.map(s => s[1]));
  const profileDone = p => !!p && PFIELDS.every(f => !f[3] || String(p[f[0]] || '').trim());
  const profileAlerts = p => { if (!p) return []; const a = [];
    if (p.allergyLevel && p.allergyLevel !== 'No allergy') a.push(['⚠', T('Allergy') + ': ' + (p.allergies || '') + ' (' + T(p.allergyLevel) + ')', 'red']);
    if (p.conditions && !/^\s*(none|no|n\/a|-)\s*$/i.test(p.conditions)) a.push(['⚕', p.conditions, 'red']);
    if (p.medication && !/^\s*(none|no|n\/a|-)\s*$/i.test(p.medication)) a.push(['💊', p.medication, 'amber']);
    if (p.cPhotoInternal === 'No' || p.cPhotoWeb === 'No' || p.cPhotoSocial === 'No') a.push(['📷', p.cPhotoInternal === 'No' ? T('No photos at all') : T('No photos online'), 'amber']);
    if (p.courtOrder && p.courtOrder.trim()) a.push(['🛑', T('Collection restriction — see details'), 'red']); return a; };
  const profileView = p => !p ? `<p class="muted">${T('Not filled in by the parent yet.')}</p>` : PROFILE.map(s => { const rows = s[1].filter(f => String(p[f[0]] || '').trim());
    return rows.length ? `<h4 style="margin:14px 0 6px">${T(s[0])}</h4><table class="data" style="table-layout:fixed;width:100%"><tbody>${rows.map(f => `<tr><th style="width:45%;font-weight:500;white-space:normal">${T(f[1])}</th><td style="white-space:pre-line;overflow-wrap:anywhere">${esc(T(p[f[0]]))}</td></tr>`).join('')}</tbody></table>` : ''; }).join('') + `<p class="small muted" style="margin-top:10px">${T('Last updated {0} by {1}', fmt(p.updatedAt), esc(p.updatedBy || ''))}</p>`;
  views['parent:details'] = async () => { const k = await child(); if (!k) return empty(T('No student selected.'));
    const p = (await scoped('profiles')).find(x => x.studentId === k.id), v = Object.assign({ legalName: k.name, dob: k.dob, p1Name: me.name, p1Email: me.email, signedName: '' }, p || {});
    const ctl = f => { const [key, label, type, req] = f, val = v[key] == null ? '' : v[key], r = req ? ' required' : '';
      const inner = Array.isArray(type) ? `<select name="${key}"${r}><option value="">${T('Choose…')}</option>${type.map(o => `<option value="${esc(o)}"${o === val ? ' selected' : ''}>${esc(T(o))}</option>`).join('')}</select>`
        : type === 'textarea' ? `<textarea name="${key}"${r} style="min-height:70px">${esc(val)}</textarea>` : `<input name="${key}" type="${type}" value="${esc(val)}"${r}${type === 'date' ? ` max="${today()}"` : ''}>`;
      return `<div class="field"${type === 'textarea' ? ' style="grid-column:1/-1"' : ''}><label>${T(label)}${req ? ' <span style="color:var(--red)">*</span>' : ''}${inner}</label></div>`; };
    return page(T('Child details') + ' — ' + esc(k.name), `${profileDone(p) ? `<p class="note ok">${T('Thank you — {0}’s details are complete. Please update them whenever something changes (new phone number, allergy, address…).', esc(k.name.split(' ')[0]))}</p>` : `<p class="note info">${T('Please fill in your child’s details. The school needs these to keep your child safe — especially medical needs, allergies and emergency contacts. Fields marked * are required.')}</p>`}
      <form data-save="profile" data-kid="${k.id}">${PROFILE.map(s => `<fieldset class="card" style="margin-bottom:16px"><legend style="font:700 1.05rem var(--serif);color:var(--purple-d);padding:0 6px">${T(s[0])}</legend><div class="row">${s[1].map(ctl).join('')}</div></fieldset>`).join('')}
      <p class="small muted">${T('Only the school office and your child’s teachers can see this information. It is kept in line with UK GDPR and deleted when your child leaves, unless the law requires us to keep it.')}</p><button class="btn" type="submit">${T('Save details')}</button></form>`); };
  saves.profile = async (d, f) => { const k = (await kids()).find(x => x.id === f.dataset.kid), doc = { studentId: k.id, classId: k.classId, updatedAt: new Date().toISOString(), updatedBy: me.name, byUid: me.uid };
    PFIELDS.forEach(x => { doc[x[0]] = String(d[x[0]] == null ? '' : d[x[0]]).slice(0, 2000); });
    await write(S.set('profiles', k.id, doc), T('Details saved — thank you!')); };

  /* ---------- forms sent by the school (consent, trips, surveys) ---------- */
  const formFor = (f, k) => f.status === 'open' && (f.audience === 'all' || f.audience === k.classId);
  async function formsToDo(ks) { const fs = await q('forms'), rs = await scoped('formResponses'); const out = [];
    ks.forEach(k => fs.filter(f => formFor(f, k)).forEach(f => { if (!rs.find(r => r.formId === f.id && r.studentId === k.id)) out.push([f, k]); })); return out; }
  const answerList = (f, r) => `<ul class="small" style="margin:.4em 0">${(f.questions || []).map((x, i) => `<li>${esc(x.q)} — <b>${esc((r.answers || [])[i] || '—')}</b></li>`).join('')}</ul>${r.signedName ? `<p class="small muted">${T('Signed')}: ${esc(r.signedName)} · ${fmt(r.at)}</p>` : ''}`;
  views['parent:forms'] = async () => { const ks = await kids(), cs = await classes(), fs = (await q('forms')).sort(by('date', true)), rs = await scoped('formResponses');
    const blocks = []; fs.forEach(f => ks.filter(k => f.audience === 'all' || f.audience === k.classId).forEach(k => { const r = rs.find(x => x.formId === f.id && x.studentId === k.id); if (f.status !== 'open' && !r) return;
      const qs = (f.questions || []).map((x, i) => `<div class="field"><label>${esc(x.q)}${(x.choices || []).length ? `<select name="a${i}"${x.required === false ? '' : ' required'}><option value="">${T('Choose…')}</option>${x.choices.map(c => `<option${r && r.answers[i] === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select>` : `<input name="a${i}" value="${esc(r ? r.answers[i] || '' : '')}"${x.required === false ? '' : ' required'}>`}</label></div>`).join('');
      blocks.push(`<div class="card" style="margin-bottom:16px"><div class="rowx"><h3 style="margin:0">${esc(f.title)}</h3>${r ? pill('Sent', 'green') : pill('To complete', 'amber')}</div><p class="small muted">${T('For')} <b>${esc(k.name)}</b> (${esc(className(cs, k.classId))})${f.due ? ' · ' + T('Please reply by {0}', fmt(f.due)) : ''}</p>
        ${f.intro ? `<p style="white-space:pre-line">${esc(f.intro)}</p>` : ''}${r ? answerList(f, r) : ''}
        ${f.status === 'open' ? `<details class="form"${r ? '' : ' open'}><summary>${r ? T('Change my answers') : T('Fill in the form')}</summary><form data-save="formReply" data-form="${f.id}" data-kid="${k.id}" style="margin-top:10px">${qs}
          ${f.sign ? `<div class="field"><label>${T('Type your full name to sign (parent / guardian)')}<input name="signedName" required value="${esc(r ? r.signedName : me.name)}"></label></div>` : ''}<button class="btn sm" type="submit">${T('Send to the school')}</button></form></details>` : `<p class="small muted">${T('This form is closed.')}</p>`}</div>`); }));
    return page(T('Forms'), blocks.join('') || empty(T('No forms right now. The school will send consent forms, trip slips and surveys here.'))); };
  saves.formReply = async (d, el) => { const f = await S.get('forms', el.dataset.form), k = (await kids()).find(x => x.id === el.dataset.kid);
    await write(S.set('formResponses', f.id + '_' + k.id, { formId: f.id, studentId: k.id, classId: k.classId, answers: (f.questions || []).map((x, i) => String(d['a' + i] || '').slice(0, 1000)), signedName: f.sign ? d.signedName : '', byUid: me.uid, byName: me.name, at: new Date().toISOString() }), T('Sent — thank you!')); };


  views['parent:account'] = async () => { const ks = await kids(), cs = await classes();
    return page(T('Account'), `<div class="grid g2" style="align-items:start"><div class="card"><h3>${esc(me.name)}</h3><p class="muted">${esc(me.email || '')}</p><p class="small muted">${T('To change your details or your child’s medical information, message the school office.')}</p></div>
      ${ks.map(k => `<div class="card"><div class="rowx"><h3 style="margin:0">${esc(k.name)}</h3>${pill(className(cs, k.classId), 'gold')}</div><p class="small" style="margin-top:10px"><b>${T('Date of birth')}:</b> ${fmt(k.dob)}<br><b>${T('Medical notes')}:</b> ${esc(k.medical || '—')}<br><b>${T('Emergency contact')}:</b> ${esc([k.emergencyName, k.emergencyPhone].filter(Boolean).join(' · ') || '—')}</p></div>`).join('')}</div>`); };

  async function kidTabs(go) {
    const ks = await kids(); if (ks.length < 2) return ''; const k = await child(), cs = await classes();
    return `<div class="chips no-print" role="tablist" aria-label="${T('Child')}" style="margin-bottom:14px">${ks.map(x => `<button class="btn sm ${x.id === k.id ? '' : 'ghost'}" role="tab" aria-selected="${x.id === k.id}" data-act="pick" data-id="${x.id}" data-go="${go}">${esc(x.name.split(' ')[0])} <span class="small" style="opacity:.8">· ${esc(className(cs, x.classId))}</span></button>`).join('')}</div>`;
  }
  acts.pick = el => { childId = el.dataset.id; ls.set('alh.child', childId); if (location.hash === '#/' + el.dataset.go) render(); else location.hash = '#/' + el.dataset.go; };
  acts.studentView = el => { childId = el.dataset.id; ls.set('alh.child', childId); setMode('student'); };
  acts.parentView = () => setMode('parent');
  acts.lang = () => { lang = lang === 'ar' ? 'en' : 'ar'; ls.set('alh.lang', lang); render(); };
  acts.signOut = () => { cache = {}; S.signOut(); };
  acts.resetDemo = () => { if (confirm(T('Reset the demo to its starting data?'))) { S.resetDemo(); location.hash = ''; location.reload(); } };
  acts.demo = el => S.demoSignIn(el.dataset.id).then(() => { if (el.dataset.mode) setMode(el.dataset.mode); });
  function setMode(m) { mode = m; try { sessionStorage.setItem('alh.mode', m); } catch (e) {} if (location.hash === '#/home') render(); else location.hash = '#/home'; }

  /* ---------- sign-in ---------- */
  function login(err) {
    const bar = $('#demo-bar'); bar.hidden = true;
    const head = `<div class="center" style="margin-bottom:20px"><img src="assets/img/logo.svg" alt="" width="90"><h1 style="font-size:1.6rem;margin:.3em 0 0">${esc(lang === 'ar' ? C.nameAr : C.name)}</h1><p class="muted">${T('Parent, student & staff portal')}</p></div>`;
    const foot = `<p class="center small" style="margin-top:16px"><a href="index.html">← ${T('Back to the website')}</a> · <button class="lang" data-act="lang">${lang === 'ar' ? 'English' : 'العربية'}</button></p>`;
    if (S.mode === 'demo') {
      const P = [['demo-parent', 'parent', '👨‍👩‍👧', 'Parent', 'Follow your children: attendance, homework, progress, messages, fees'], ['demo-parent', 'student', '🧒', 'Student', 'Lessons, quizzes, homework, letter practice, points and badges'],
        ['demo-teacher', '', '👩‍🏫', 'Teacher', 'Register, lessons, homework marking, progress records, messages'], ['demo-admin', '', '🏫', 'School office', 'Students, classes, applications, fees, announcements, accounts']];
      app.innerHTML = `<div class="login">${head}<div class="card"><p class="note">${T('This is a demonstration with invented families. Choose who to sign in as:')}</p>
        <div class="persona">${P.map(p => `<button data-act="demo" data-id="${p[0]}" data-mode="${p[1]}"><span class="e">${p[2]}</span><span><b>${T(p[3])}</b><br><span class="small muted">${T(p[4])}</span></span></button>`).join('')}</div></div>${foot}</div>`;
    } else {
      app.innerHTML = `<div class="login">${head}<div class="card">${err ? `<p class="note" role="alert">${esc(err)}</p>` : ''}
        <form data-save="signIn"><div class="field"><label for="li-e">${T('Email')}</label><input id="li-e" name="email" type="email" required autocomplete="username"></div>
        <div class="field"><label for="li-p">${T('Password')}</label><input id="li-p" name="password" type="password" required autocomplete="current-password" minlength="6"></div>
        <button class="btn" type="submit" style="width:100%">${T('Sign in')}</button></form>
        <p class="small center" style="margin:12px 0 0"><button class="lang" data-act="forgot">${T('Forgot password?')}</button></p>
        <details style="margin-top:14px"><summary>${T('New parent? Create your account')}</summary><form data-save="signUp" style="margin-top:10px">
          <div class="field"><label>${T('Your full name')}</label><input name="name" required autocomplete="name"></div><div class="field"><label>${T('Email')}</label><input name="email" type="email" required autocomplete="email"></div>
          <div class="field"><label>${T('Choose a password (8+ characters)')}</label><input name="password" type="password" required minlength="8" autocomplete="new-password"></div>
          <button class="btn sm" type="submit">${T('Create account')}</button><p class="small muted" style="margin-top:8px">${T('The school office will then link your children to your account.')}</p></form></details></div>${foot}</div>`;
    }
  }
  const authErr = e => ({ 'auth/invalid-credential': T('That email or password is not right.'), 'auth/wrong-password': T('That email or password is not right.'), 'auth/user-not-found': T('That email or password is not right.'), 'auth/email-already-in-use': T('There is already an account with that email. Try signing in.'), 'auth/too-many-requests': T('Too many attempts. Please wait a few minutes.'), 'auth/weak-password': T('Please choose a longer password.') }[e && e.code] || T('Something went wrong. Please try again.'));
  saves.signIn = async d => { try { await S.signIn(d.email, d.password); } catch (e) { login(authErr(e)); } };
  saves.signUp = async d => { try { await S.signUp(d.name, d.email, d.password); } catch (e) { login(authErr(e)); } };
  acts.forgot = async () => { const e = ($('#li-e') || {}).value; if (!e) return toast(T('Type your email first.')); try { await S.resetPassword(e); } catch (x) {} toast(T('If that email has an account, a reset link is on its way.')); };

  /* ---------- shell + router ---------- */
  function shell(name) {
    const nav = NAV[mode], bar = $('#demo-bar');
    bar.hidden = S.mode !== 'demo'; bar.innerHTML = `${T('Demo mode — sample data, saved only in this browser.')} <button class="lang" data-act="resetDemo" style="padding:.1em .7em">${T('Reset demo')}</button>`;
    app.innerHTML = `<div class="p-shell"><aside class="p-side"><div class="p-in"><div class="p-top"><a class="brand" href="index.html"><img src="assets/img/logo.svg" alt="" width="44"><div><b>${esc(lang === 'ar' ? C.nameAr : C.name)}</b><span>${T(mode === 'student' ? 'Student view' : mode === 'parent' ? 'Parent portal' : mode === 'teacher' ? 'Teacher portal' : 'School office')}</span></div></a></div>
      <div class="p-who" id="who">${esc(me.name)}</div>
      <nav class="p-nav" aria-label="Portal">${nav.map(n => `<a href="#/${n[0]}"${n[0] === name || (name === 'lesson' && n[0] === 'lessons') || (name === 'book' && (n[0] === 'reading' || n[0] === 'clubs')) ? ' aria-current="page"' : ''}><span aria-hidden="true">${n[1]}</span> ${T(n[2])}</a>`).join('')}</nav>
      <div class="p-foot"><button data-act="lang">${lang === 'ar' ? 'English' : 'العربية'}</button><button data-act="signOut">${T('Sign out')}</button></div></div></aside>
      <main class="p-main" id="view" tabindex="-1"><p class="muted">${T('Loading…')}</p></main></div>`;
    if (isFamily()) kids().then(async ks => { const k = await child(), who = $('#who'); if (!who || !k) return;
      who.innerHTML = (mode === 'student' ? `<b>${esc(k.name)}</b>` : esc(me.name)) + (ks.length > 1 ? `<label class="sr" for="kid">${T('Child')}</label><select id="kid">${ks.map(x => `<option value="${x.id}"${x.id === k.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : '') +
        `<button class="btn sm gold" style="margin-top:8px" data-act="${mode === 'student' ? 'parentView' : 'studentView'}" data-id="${k.id}">${T(mode === 'student' ? 'Back to parent view' : 'Student view')}</button>`; });
  }
  async function render() {
    const my = ++token;
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (!me) return login();
    if (!NAV[me.role]) { $('#demo-bar').hidden = true; app.innerHTML = `<div class="login"><div class="card center"><img src="assets/img/logo.svg" alt="" width="80"><h1 style="font-size:1.4rem">${T('Nearly there')}</h1><p>${T('Your account has been created. The school office now needs to activate it and link your children — you will be able to sign in as soon as that is done.')}</p><button class="btn ghost sm" data-act="signOut">${T('Sign out')}</button></div></div>`; return; }
    if (!mode || !NAV[mode] || (me.role !== 'parent' ? mode !== me.role : !isFamily())) { let m = null; try { m = sessionStorage.getItem('alh.mode'); } catch (e) {} mode = me.role === 'parent' ? (m === 'student' ? 'student' : 'parent') : me.role; }
    const [name, arg, arg2] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
    shell(name);
    const fn = views[mode + ':' + name] || views[(isFamily() ? 'family' : 'staff') + ':' + name];
    let html; try { html = fn ? await fn(arg, arg2) : empty(T('Page not found.')); } catch (e) { console.error(e); html = `<p class="note" role="alert">${T('Sorry — this page could not be loaded. Please check your connection and try again.')}</p>`; }
    if (my !== token) return;
    if (mode === 'parent' && ['lessons', 'lesson', 'homework', 'attendance', 'progress', 'reading', 'messages', 'details'].includes(name)) html = (await kidTabs(name === 'lesson' ? 'lessons' : name)) + html;
    const v = $('#view'); if (v) { v.innerHTML = html; const th = $('#thread'); if (th) th.scrollTop = th.scrollHeight; }
  }

  document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el && acts[el.dataset.act]) { e.preventDefault(); acts[el.dataset.act](el); } });
  document.addEventListener('change', e => { if (e.target.id === 'kid') { childId = e.target.value; ls.set('alh.child', childId); render(); } if (e.target.dataset.change && acts[e.target.dataset.change]) acts[e.target.dataset.change](e.target); });
  document.addEventListener('submit', async e => { const f = e.target.closest('form[data-save]'); if (!f) return; e.preventDefault();
    const d = {}; new FormData(f).forEach((v, k) => { d[k] = typeof v === 'string' ? v.trim() : v; });
    const b = $('button[type=submit]', f); if (b) b.disabled = true; try { await saves[f.dataset.save](d, f); } catch (x) { console.error(x); toast(T('Could not save — please try again')); } if (b && b.isConnected) b.disabled = false; });
  window.addEventListener('hashchange', () => { if (window.__alhUnwatch) { window.__alhUnwatch(); window.__alhUnwatch = null; } cache = {}; render(); });   // fresh data on every page change

  /* ---------- reading clubs (family side) ---------- */
  const cover = b => `<div aria-hidden="true" style="background:${esc(/^#[0-9a-f]{3,6}$/i.test(b.color || '') ? b.color : '#efe9f6')};border-radius:10px;aspect-ratio:3/4;display:grid;place-items:center;font-size:2.6rem;margin-bottom:10px">${esc(b.emoji || '📘')}</div>`;
  const stars = n => '★'.repeat(n || 0) + '☆'.repeat(5 - (n || 0));
  const readState = (r, b) => !r ? pill('Not started') : r.status === 'finished' ? pill('Finished', 'green') : pill(T('Reading') + (b && (b.pages || []).length ? ` · ${r.page}/${b.pages.length}` : ''), 'amber');
  const bookCard = (b, r) => `<a class="card" href="#/book/${b.id}" style="text-decoration:none;color:inherit;display:block;padding:14px">${cover(b)}<b style="display:block;line-height:1.3" ${b.language === 'Arabic' ? 'lang="ar" dir="rtl"' : ''}>${esc(b.title)}</b><span class="small muted">${esc(b.author || '')}${b.level ? ' · ' + esc(b.level) : ''}</span><div style="margin-top:6px">${readState(r, b)}</div></a>`;
  views['student:reading'] = async () => {
    const k = await child(); if (!k) return empty(T('No student selected.'));
    const cl = await clubsFor(k), books = await scoped('books'), s = await stats(k);
    if (!cl.length) return page('📗 ' + T('Reading club'), empty(T('Your class has not joined a reading club yet.')));
    return page('📗 ' + T('Reading club'), `<p class="lead">📚 ${T('{0} books finished', s.finished.length)} · ⭐ ${T('Each finished book earns 10 points')}</p>` + cl.map(c => {
      const bs = books.filter(b => b.clubId === c.id).sort(by('addedAt', true));
      return `<div class="card" style="margin-bottom:18px"><div class="rowx"><h2 style="font-size:1.3rem;margin:0">${esc(lang === 'ar' && c.nameAr || c.name)}</h2>${c.leader ? `<span class="small muted">${esc(c.leader)}</span>` : ''}</div><p class="muted">${esc(c.description || '')}</p>
        <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${bs.map(b => bookCard(b, s.reads.find(r => r.bookId === b.id))).join('') || empty(T('No books yet.'))}</div></div>`; }).join(''));
  };
  views['parent:reading'] = async () => {
    const k = await child(); if (!k) return empty(T('No student selected.'));
    const s = await stats(k), books = await scoped('books'), cl = await clubsFor(k), bk = id => books.find(b => b.id === id) || {};
    return page(T('Reading') + ' — ' + esc(k.name), `<p class="muted">${T('Clubs')}: ${cl.map(c => esc(lang === 'ar' && c.nameAr || c.name)).join(', ') || '—'} · ${T('{0} books finished', s.finished.length)}</p>
      <div class="card">${recTable(s.reads.sort(by('date', true)), [['Date', r => fmt(r.date)], ['Book', r => `<a href="#/book/${r.bookId}">${esc(bk(r.bookId).title || '—')}</a>`], ['Status', r => readState(r, bk(r.bookId))], ['Rating', r => r.rating ? `<span style="color:var(--gold)">${stars(r.rating)}</span>` : ''], ['Review', r => esc(r.review || '')]])}</div>
      <p class="note info" style="margin-top:16px">${T('Tip: read together for ten minutes, then ask your child to tell you the story in their own words.')}</p>`, `<button class="btn sm gold" data-act="studentView" data-id="${k.id}">${T('Open student view')}</button>`);
  };
  let bookUrlCache = {};
  views['family:book'] = views['staff:book'] = async (id, pg) => {
    const b = (await scoped('books')).find(x => x.id === id) || await S.get('books', id).catch(() => null); if (!b) return empty(T('Book not found.'));
    const k = isFamily() ? await child() : null, r = k ? (await scoped('reading')).find(x => x.bookId === b.id && x.studentId === k.id) : null, pages = b.pages || [], ar = b.language === 'Arabic';
    let link = safeUrl(b.url); if (!link && b.filePath && S.fileUrl) { try { link = bookUrlCache[b.filePath] || (bookUrlCache[b.filePath] = await S.fileUrl(b.filePath)); } catch (e) { link = ''; } }
    const n = Math.min(Math.max(+pg || (r && r.status !== 'finished' ? +r.page || 1 : 1), 1), pages.length || 1);
    const finish = k && (!r || r.status !== 'finished') && (!pages.length || n === pages.length) ? `<div class="card" style="margin-top:16px"><h3>${T('Finished the book?')}</h3><form data-save="finishBook" data-id="${b.id}">
        <fieldset><legend>${T('How many stars?')}</legend><div class="chips">${[1, 2, 3, 4, 5].map(i => `<label class="check"><input type="radio" name="rating" value="${i}" required> ${'★'.repeat(i)}</label>`).join('')}</div></fieldset>
        <div class="field"><label>${T('What did you learn or enjoy? (optional)')}<textarea name="review"></textarea></label></div><button class="btn gold" type="submit">${T('I finished it!')} 🎉</button></form></div>` : '';
    return page(esc(b.title), `<p>${pill(b.language || 'English')} ${b.level ? pill(b.level, 'gold') : ''} <span class="small muted">${esc(b.author || '')}</span></p>
      ${b.description ? `<p class="muted">${esc(b.description)}</p>` : ''}
      ${pages.length ? `<div class="card" style="max-width:720px"><div class="rowx" style="margin-bottom:10px"><span class="small muted">${T('Page {0} of {1}', n, pages.length)}</span>${'speechSynthesis' in window ? `<button class="btn sm ghost" data-act="readAloud" data-lang="${ar ? 'ar-SA' : 'en-GB'}">🔊 ${T('Read aloud')}</button>` : ''}</div>
          <div class="bar" style="margin-bottom:18px"><i style="width:${Math.round(n / pages.length * 100)}%"></i></div>
          <p id="book-page" ${ar ? 'lang="ar" dir="rtl" style="font:600 1.7rem/2.2 var(--arabic);text-align:right"' : 'style="font:500 1.35rem/1.8 var(--serif)"'}>${esc(pages[n - 1])}</p>
          <div class="rowx" style="margin-top:20px"><button class="btn ghost sm" data-act="turn" data-id="${b.id}" data-p="${n - 1}" ${n <= 1 ? 'disabled' : ''}>← ${T('Back')}</button><button class="btn sm" data-act="turn" data-id="${b.id}" data-p="${n + 1}" ${n >= pages.length ? 'disabled' : ''}>${T('Next page')} →</button></div></div>` : ''}
      ${link ? `<div class="card"><p>${T('This book opens in a new tab. Come back here when you have finished reading.')}</p><a class="btn" href="${esc(link)}" target="_blank" rel="noopener" data-act-open="1">📖 ${T('Open the book')}</a></div>` : ''}
      ${!pages.length && !link ? `<p class="note">${T('This book has no pages or file yet.')}</p>` : ''}
      ${r && r.status === 'finished' ? `<p class="note ok" style="margin-top:16px">${T('Finished!')} <span style="color:var(--gold)">${stars(r.rating)}</span> ${esc(r.review || '')}</p>` : ''}${finish}
      <p style="margin-top:16px"><a href="#/${isFamily() ? 'reading' : 'clubs'}">← ${T(isFamily() ? 'Reading club' : 'Reading clubs')}</a></p>`);
  };
  acts.readAloud = el => { const t = ($('#book-page') || {}).textContent; if (!t) return; try { const u = new SpeechSynthesisUtterance(t); u.lang = el.dataset.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
  acts.turn = async el => { try { speechSynthesis.cancel(); } catch (e) {} const b = (await scoped('books')).find(x => x.id === el.dataset.id), p = +el.dataset.p, k = isFamily() ? await child() : null;
    if (k && b) { const id = b.id + '_' + k.id, old = await S.get('reading', id).catch(() => null);
      if (!old || (old.status !== 'finished' && p > (+old.page || 0))) { try { await S.set('reading', id, { studentId: k.id, classId: k.classId, bookId: b.id, clubId: b.clubId, status: 'reading', page: p, pages: (b.pages || []).length, rating: 0, review: '', date: today(), by: 'online' }); cache = {}; } catch (e) {} } }
    location.hash = '#/book/' + el.dataset.id + '/' + p; };
  saves.finishBook = async (d, f) => { const k = await child(), b = (await scoped('books')).find(x => x.id === f.dataset.id);
    await write(S.set('reading', b.id + '_' + k.id, { studentId: k.id, classId: k.classId, bookId: b.id, clubId: b.clubId, status: 'finished', page: (b.pages || []).length, pages: (b.pages || []).length, rating: +d.rating, review: d.review || '', date: today(), by: 'online' }), T('Well done — 10 points! 📚')); };

  /* ---------- activities club ---------- */
  views['family:games'] = views['staff:games'] = async (id, arg2) => {
    const G = window.ALHGames; if (!G) return empty(T('Games could not be loaded.'));
    if (id === 'play' && arg2) return matchView(arg2);
    if (id) { const g = G.list.find(x => x.id === id); if (!g) return empty(T('Not found.'));
      setTimeout(() => { const root = $('#game-root'); if (root) G.mount(root, id, { T, lang, onWin: logWin }); });
      return page(g.icon + ' ' + T(g.name), `<p class="muted">${T(g.blurb)}</p><div id="game-root"></div><p style="margin-top:18px"><a href="#/games">← ${T('All games')}</a></p>`); }
    const k = isFamily() ? await child() : null, s = k ? await stats(k) : null, wins = gid => s ? s.games.filter(x => x.game === gid).reduce((n, x) => n + (+x.wins || 0), 0) : 0;
    return page('♞ ' + T('Activities club'), `<p class="lead">${T('Brain games to play alone or together. Two players can share one device and take turns.')}</p>
      <div class="grid g3">${G.list.map(g => `<a class="card" href="#/games/${g.id}" style="text-decoration:none;color:inherit"><div class="ico" style="font-size:1.8rem">${g.icon}</div><h3>${T(g.name)}</h3><p class="muted small">${T(g.blurb)}</p>
        <div class="chips">${g.modes.map(m => pill(m === 'cpu' ? 'vs computer' : m === 'two' ? '2 players' : 'Solo')).join('')}${wins(g.id) ? pill(T('{0} wins', wins(g.id)), 'green') : ''}</div></a>`).join('')}</div>
      ${s ? `<p class="muted small" style="margin-top:16px">${T('Wins against the computer and solved puzzles earn points (up to 6 a day per game).')}</p>` : ''}
      ${k ? await onlineLobby(k) : await staffMatches()}`);
  };
  /* uploaded files (lessons, homework): open through the store so private links are made on demand */
  function fileItems(files) { return (files || []).map(f => `<li><a href="#" data-act="openFile" data-path="${esc(f.path)}">📎 ${esc(f.name)}</a></li>`).join(''); }
  acts.openFile = async el => { const w = window.open('', '_blank'); try { let u = await S.fileUrl(el.dataset.path); if (!u) throw 0;
      if (u.startsWith('data:')) u = URL.createObjectURL(await (await fetch(u)).blob()); if (w) w.location = u; else location.href = u; } catch (e) { if (w) w.close(); toast(T('This file could not be opened.')); } };

  /* ---------- online games between students (different devices) ---------- */
  const first = n => String(n || '').split(' ')[0];
  async function onlineLobby(k) {
    const G = window.ALHGames, cs = await classes(), ms = await q('matches'), fresh = m => Date.now() - Date.parse(m.updatedAt || m.createdAt || 0) < 3 * 3600e3;
    const mine = ms.filter(m => (m.a === k.id || m.b === k.id) && ['waiting', 'playing'].includes(m.status) && fresh(m)).sort(by('updatedAt', true));
    const open = ms.filter(m => m.status === 'waiting' && m.a !== k.id && fresh(m) && (m.scope === 'school' || m.aClassId === k.classId)).sort(by('createdAt', true));
    const gname = id => { const g = G.list.find(x => x.id === id) || {}; return (g.icon || '') + ' ' + T(g.name || id); };
    return `<div class="card" style="margin-top:20px"><h2 style="font-size:1.3rem;margin-top:0">🌐 ${T('Play a classmate online')}</h2>
      <p class="small muted">${T('Play chess, X / O or four in a row against another Alhadarah student on their own device. Only students of the school can join; you see first names and classes only, and there is no chat.')}</p>
      ${mine.length ? `<h3 style="font-size:1rem">${T('My games')}</h3><ul class="list">${mine.map(m => `<li class="rowx"><span>${gname(m.game)} — ${m.status === 'waiting' ? T('waiting for a player (code {0})', m.code) : T('vs {0}', esc(m.a === k.id ? m.bName : m.aName))}</span><a class="btn sm" href="#/games/play/${m.id}">${T('Open')}</a></li>`).join('')}</ul>` : ''}
      ${open.length ? `<h3 style="font-size:1rem">${T('Join a game')}</h3><ul class="list">${open.map(m => `<li class="rowx"><span>${gname(m.game)} — <b>${esc(m.aName)}</b> <span class="small muted">(${esc(className(cs, m.aClassId))})</span></span><button class="btn sm" data-act="joinMatch" data-id="${m.id}">${T('Join')}</button></li>`).join('')}</ul>` : `<p class="small muted">${T('No open games right now — start one and tell a friend your code.')}</p>`}
      <div class="grid g2" style="margin-top:12px;align-items:end"><form data-save="newMatch" class="chips"><select name="game" aria-label="${T('Game')}" style="width:auto">${G.online.map(id => `<option value="${id}">${gname(id)}</option>`).join('')}</select><select name="scope" aria-label="${T('Who can join?')}" style="width:auto"><option value="class">${T('My class')}</option><option value="school">${T('Whole school')}</option></select><button class="btn sm" type="submit">${T('Start a game')}</button></form>
      <form data-save="joinCode" class="chips"><input name="code" inputmode="numeric" maxlength="4" placeholder="${T('Code')}" aria-label="${T('Game code')}" style="width:90px" required><button class="btn sm ghost" type="submit">${T('Join with a code')}</button></form></div></div>`;
  }
  const me4 = k => ({ name: first(k.name), classId: k.classId });
  saves.newMatch = async d => { const k = await child(), id = S.newId(), now = new Date().toISOString();
    await S.set('matches', id, { game: d.game, scope: d.scope === 'school' ? 'school' : 'class', code: String(Math.floor(1000 + Math.random() * 9000)), status: 'waiting', a: k.id, aName: me4(k).name, aClassId: k.classId, b: '', bName: '', bClassId: '', moves: [], result: '', createdAt: now, updatedAt: now });
    location.hash = '#/games/play/' + id; };
  async function joinMatch(m) { const k = await child(); if (!m || m.status !== 'waiting') return toast(T('That game has already started or finished.')); if (m.a === k.id) { location.hash = '#/games/play/' + m.id; return; }
    try { await S.set('matches', m.id, { b: k.id, bName: me4(k).name, bClassId: k.classId, status: 'playing', updatedAt: new Date().toISOString() }); location.hash = '#/games/play/' + m.id; } catch (e) { toast(T('That game has already started or finished.')); } }
  acts.joinMatch = async el => joinMatch(await S.get('matches', el.dataset.id));
  saves.joinCode = async d => { const ms = (await q('matches')).filter(m => m.status === 'waiting' && m.code === String(d.code).trim()); if (!ms.length) return toast(T('No waiting game has that code.')); joinMatch(ms.sort(by('createdAt', true))[0]); };
  async function matchView(mid) {
    const G = window.ALHGames, k = isFamily() ? await child() : null, cs = await classes(), h = location.hash;
    setTimeout(() => { if (window.__alhUnwatch) window.__alhUnwatch(); let stop = null;
      stop = S.watch('matches', mid, m => { if (location.hash !== h) { if (stop) stop(); return; } const root = $('#match-root'), info = $('#match-info'); if (!root) return;
        if (!m) { root.innerHTML = empty(T('This game no longer exists.')); return; }
        const side = k ? (m.a === k.id ? 'a' : m.b === k.id ? 'b' : null) : null, names = { a: m.aName, b: m.bName || '…' };
        info.innerHTML = `<p><b>${esc(m.aName)}</b> <span class="small muted">(${esc(className(cs, m.aClassId))})</span> ${T('vs')} <b>${esc(m.bName || '…')}</b>${m.bClassId ? ` <span class="small muted">(${esc(className(cs, m.bClassId))})</span>` : ''}</p>` +
          (m.status === 'waiting' ? `<div class="note info"><b>${T('Waiting for a classmate to join…')}</b><br>${T('Tell your friend this code:')} <span style="font:700 1.6rem var(--serif);letter-spacing:.15em">${esc(m.code)}</span><br><span class="small">${T('They can also see your game under “Join a game”.')}</span></div>` : '') +
          (m.status === 'cancelled' ? `<p class="note">${T('This game was cancelled.')}</p>` : '') + (m.result && m.result.startsWith('resign') ? `<p class="note">${T('{0} resigned.', esc(m.result === 'resign-a' ? m.aName : m.bName))}</p>` : '');
        if (m.status === 'waiting') { root.innerHTML = ''; } else G.mountOnline(root, m.game, { T, side, moves: m.moves || [], names, live: m.status === 'playing', onMove: mv => {
          const moves = (m.moves || []).concat([mv]), end = G.replay(m.game, moves).end;
          S.set('matches', m.id, { moves, status: end ? 'done' : 'playing', result: end || '', updatedAt: new Date().toISOString() }).catch(() => toast(T('That move could not be sent — check your connection.'))); } });
        const won = m.status === 'done' && side && (m.result === side || m.result === 'resign-' + (side === 'a' ? 'b' : 'a'));
        if (won) { let seen = null; try { seen = localStorage.getItem('alh.won.' + m.id); localStorage.setItem('alh.won.' + m.id, '1'); } catch (e) {} if (!seen) logWin(m.game, 2); }
        const btns = $('#match-btns'); if (btns) btns.innerHTML = (side && m.status === 'playing' ? `<button class="btn sm ghost" data-act="resign" data-id="${m.id}" data-side="${side}">🏳 ${T('Resign')}</button>` : '') + (side === 'a' && m.status === 'waiting' ? `<button class="btn sm ghost" data-act="cancelMatch" data-id="${m.id}">${T('Cancel game')}</button>` : '') + (['done', 'cancelled'].includes(m.status) && k ? `<a class="btn sm" href="#/games">${T('Play again')}</a>` : '');
      }); window.__alhUnwatch = stop; });
    return page('🌐 ' + T('Online game'), `<div id="match-info"></div><div id="match-root"><p class="muted">${T('Loading…')}</p></div><p class="chips" id="match-btns" style="margin-top:14px"></p><p><a href="#/games">← ${T('All games')}</a></p>`);
  }
  acts.resign = el => { if (confirm(T('Resign this game?'))) S.set('matches', el.dataset.id, { status: 'done', result: 'resign-' + el.dataset.side, updatedAt: new Date().toISOString() }); };
  acts.cancelMatch = el => S.set('matches', el.dataset.id, { status: 'cancelled', updatedAt: new Date().toISOString() }).then(() => { location.hash = '#/games'; });

  async function staffMatches() { const G = window.ALHGames, cs = await classes(), ms = (await q('matches')).sort(by('updatedAt', true)).slice(0, 30);
    return `<div class="card" style="margin-top:20px"><h2 style="font-size:1.3rem;margin-top:0">🌐 ${T('Online games between students')}</h2><p class="small muted">${T('For safeguarding, staff can see every online game. Students see first names and classes only, and there is no chat.')}</p>
      ${recTable(ms, [['Date', m => fmt(m.updatedAt || m.createdAt)], ['Game', m => esc(T((G.list.find(x => x.id === m.game) || {}).name || m.game))], ['Players', m => `${esc(m.aName)} (${esc(className(cs, m.aClassId))}) ${T('vs')} ${esc(m.bName || '…')}${m.bClassId ? ' (' + esc(className(cs, m.bClassId)) + ')' : ''}`], ['Status', m => pill(m.status, m.status === 'playing' ? 'green' : '')], ['', m => `<a class="btn sm ghost" href="#/games/play/${m.id}">${T('Watch')}</a>`]])}</div>`; }
  async function logWin(gid, pts) { if (!isFamily()) return toast(T('Well played!')); const k = await child(), id = 'practice_game_' + gid + '_' + today() + '_' + k.id;
    try { const old = await S.get('progress', id).catch(() => null); const score = Math.min(6, (old ? +old.score : 0) + pts);
      await S.set('progress', id, { studentId: k.id, classId: k.classId, type: 'practice', subject: 'Activities club', title: (window.ALHGames.list.find(g => g.id === gid) || {}).name || gid, game: gid, wins: (old ? +old.wins || 0 : 0) + 1, score, outOf: null, date: today(), by: 'online' });
      cache = {}; toast(T('+{0} points!', score - (old ? +old.score : 0)) + ' 🎉'); } catch (e) { toast(T('Well played!')); } }

  window.ALHPortal = { fileItems, paySettings, PROFILE, PFIELDS, profileDone, profileAlerts, profileView, formsToDo, answerList, S, T, clubs, cover, bookCard, stars, readState, esc, $, $$, views, acts, saves, page, empty, pill, fmt, today, by, uniq, kids, scoped, classes, className, q, write, toast, stats, threadHTML, recTable, newsList, nextCard, lastSession, nextSession, safeUrl, SUBJECTS, STATUS, CAL, render,
    get me() { return me; }, get lang() { return lang; }, clear() { cache = {}; } };
  const start = () => S.onAuth(u => { me = u; cache = {}; if (!u) { mode = null; if (window.__alhUnwatch) { window.__alhUnwatch(); window.__alhUnwatch = null; } } render(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
