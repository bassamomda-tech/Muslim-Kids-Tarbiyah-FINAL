/* Alhadarah Academy portal — shell, sign-in, and the family side (parent view + student view).
   Teacher and admin screens are in portal-staff.js. Data comes from store.js (demo or live). */
(function () {
  const S = window.ALHStore, CAL = window.ALH_CAL, C = window.ALH, app = document.getElementById('app');
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mem = {}, ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return mem[k]; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } } };
  let lang = ls.get('alh.lang') || 'en', me = null, mode = null, childId = ls.get('alh.child') || null, cache = {}, token = 0;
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
  const SUBJECTS = ['Arabic', 'Qur’an', 'Islamic Studies', 'Skills for Life', 'Business Skills', 'Survival Skills', 'Character'];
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
    if (me.role === 'admin') return q(coll);
    if (me.role === 'teacher') return q(coll, [['classId', 'in', me.classIds || []]]);
    if (coll === 'lessons' || coll === 'homework') return q(coll, [['classId', 'in', uniq((await kids()).map(k => k.classId))]]);
    return q(coll, [['studentId', 'in', me.childIds || []]]);
  }
  const classes = async () => (await q('classes')).sort(by('name'));
  const className = (cs, id) => { const c = cs.find(x => x.id === id); return c ? (lang === 'ar' && c.nameAr) || c.name : '—'; };
  async function child() { const ks = await kids(); return ks.find(k => k.id === childId) || ks[0] || null; }
  async function write(p, msg) {
    try { await p; cache = {}; toast(msg || T('Saved')); await render(); return true; }
    catch (e) { console.error(e); toast(T('Could not save — please try again')); return false; }
  }
  async function stats(k) {
    const [att, hw, subs, prog] = await Promise.all(['attendance', 'homework', 'submissions', 'progress'].map(scoped));
    const a = att.filter(x => x.studentId === k.id).sort(by('date', true)), pres = a.filter(x => x.status === 'present' || x.status === 'late').length;
    const myHw = hw.filter(h => h.classId === k.classId).sort(by('due', true)), mySubs = subs.filter(s => s.studentId === k.id);
    const pr = prog.filter(p => p.studentId === k.id).sort(by('date', true));
    const quizzes = pr.filter(p => p.type === 'quiz'), merits = pr.filter(p => p.type === 'merit');
    const points = pr.filter(p => ['merit', 'quiz', 'practice'].includes(p.type)).reduce((n, p) => n + (+p.score || 0), 0) + mySubs.length * 5 + pres * 2;
    return { att: a, pres, pct: a.length ? Math.round(pres / a.length * 100) : null, hw: myHw, subs: mySubs, todo: myHw.filter(h => !mySubs.some(s => s.homeworkId === h.id)), prog: pr, quizzes, merits, points };
  }
  const BADGES = [
    ['🌱', 'First steps', 'Finish your first online quiz', s => s.quizzes.length >= 1], ['🧠', 'Quiz whizz', 'Finish five online quizzes', s => s.quizzes.length >= 5],
    ['💯', 'Full marks', 'Get every answer right in a quiz', s => s.quizzes.some(q => q.outOf && q.score === q.outOf)], ['✏️', 'Homework hero', 'Hand in three pieces of homework', s => s.subs.length >= 3],
    ['🗓', 'Always here', 'Attend five Sundays', s => s.pres >= 5], ['⭐', 'Star character', 'Earn a merit from your teacher', s => s.merits.length >= 1],
    ['📖', 'Qur’an keeper', 'Have three Qur’an checks recorded', s => s.prog.filter(p => p.type === 'quran').length >= 3], ['🏆', 'Fifty club', 'Reach 50 points', s => s.points >= 50]
  ];

  /* ---------- views ---------- */
  const views = {}, acts = {}, saves = {};
  const NAV = {
    parent: [['home', '🏠', 'Home'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['attendance', '🗓', 'Attendance'], ['progress', '📈', 'Progress'], ['messages', '💬', 'Messages'], ['fees', '💷', 'Fees'], ['account', '👤', 'Account']],
    student: [['home', '🏠', 'Home'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['practice', '🔤', 'Practice'], ['quran', '📖', 'Qur’an'], ['badges', '🏅', 'Badges']],
    teacher: [['home', '🏠', 'Home'], ['register', '✅', 'Register'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['records', '📈', 'Progress'], ['messages', '💬', 'Messages'], ['news', '📣', 'Announcements']],
    admin: [['home', '🏠', 'Dashboard'], ['students', '🧒', 'Students'], ['classes', '🏫', 'Classes'], ['applications', '📥', 'Applications'], ['fees', '💷', 'Fees'], ['news', '📣', 'Announcements'], ['register', '✅', 'Register'], ['lessons', '📚', 'Lessons'], ['homework', '✏️', 'Homework'], ['records', '📈', 'Progress'], ['messages', '💬', 'Messages'], ['people', '🔑', 'Accounts']]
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
    return a.length ? `<ul class="list">${a.map(x => `<li><div class="rowx"><b>${esc(x.title)}</b><span class="small muted">${fmt(x.date)}</span></div><p style="margin:.3em 0">${esc(x.body)}</p><span class="small muted">${esc(x.author || '')} · ${x.audience === 'all' ? T('Whole school') : esc(className(cs, x.audience))}</span>
      ${!isFamily() ? ` <button class="btn sm ghost" data-act="delNews" data-id="${x.id}">${T('Delete')}</button>` : ''}</li>`).join('')}</ul>` : empty(T('No announcements yet.'));
  }

  views['parent:home'] = async () => {
    const ks = await kids(), cs = await classes();
    if (!ks.length) return page(T('Welcome'), `<p class="note info">${T('Your account is active but no child is linked to it yet. Please ask the school office to link your children.')}</p>`);
    const cards = await Promise.all(ks.map(async k => {
      const s = await stats(k);
      return `<div class="card"><div class="rowx"><h3 style="margin:0">${esc(k.name)}</h3>${pill(className(cs, k.classId), 'gold')}</div>
        <div class="grid" style="grid-template-columns:repeat(3,1fr);margin:14px 0;text-align:center"><div><div class="stat">${s.pct == null ? '–' : s.pct + '%'}</div><span class="small muted">${T('Attendance')}</span></div>
        <div><div class="stat">${s.todo.length}</div><span class="small muted">${T('Homework to do')}</span></div><div><div class="stat">${s.points}</div><span class="small muted">${T('Points')}</span></div></div>
        <div class="chips"><button class="btn sm" data-act="pick" data-id="${k.id}" data-go="homework">${T('Homework')}</button><button class="btn sm ghost" data-act="pick" data-id="${k.id}" data-go="progress">${T('Progress')}</button>
        <button class="btn sm gold" data-act="studentView" data-id="${k.id}">${T('Open student view')}</button></div></div>`;
    }));
    return page(T('As-salāmu ʿalaykum, {0}', esc(me.name.split(' ')[0])), `<div class="grid g2">${cards.join('')}</div>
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
        ${res.length ? `<h3 style="margin-top:16px">${T('Resources')}</h3><ul>${res.map(r => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title || r.url)}</a></li>`).join('')}</ul>` : ''}</div>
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
        <h3 style="margin:.5em 0 .2em">${esc(h.title)}</h3><p style="white-space:pre-line">${esc(h.details)}</p>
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

  views['parent:fees'] = async () => { const ks = await kids(), fees = (await scoped('fees')).sort(by('due', true)), nm = id => (ks.find(k => k.id === id) || {}).name || '';
    const owed = fees.reduce((n, f) => n + Math.max(0, (+f.amount || 0) - (+f.paid || 0)), 0);
    return page(T('Fees'), `<div class="card" style="margin-bottom:16px"><div class="stat">£${owed.toFixed(2)}</div><span class="muted">${T('Balance to pay')}</span></div>
      ${recTable(fees, [['Child', f => esc(nm(f.studentId))], ['Term', f => esc(f.term)], ['Amount', f => '£' + (+f.amount).toFixed(2)], ['Paid', f => '£' + (+f.paid || 0).toFixed(2)], ['Status', f => pill(f.status, f.status === 'paid' ? 'green' : f.status === 'due' ? 'red' : 'amber')], ['Note', f => esc(f.note || '')]])}
      <p class="note info" style="margin-top:16px">${T('Payment details are given by the school office. If fees are a difficulty, please speak to us in confidence.')}</p>`); };

  views['parent:account'] = async () => { const ks = await kids(), cs = await classes();
    return page(T('Account'), `<div class="grid g2" style="align-items:start"><div class="card"><h3>${esc(me.name)}</h3><p class="muted">${esc(me.email || '')}</p><p class="small muted">${T('To change your details or your child’s medical information, message the school office.')}</p></div>
      ${ks.map(k => `<div class="card"><div class="rowx"><h3 style="margin:0">${esc(k.name)}</h3>${pill(className(cs, k.classId), 'gold')}</div><p class="small" style="margin-top:10px"><b>${T('Date of birth')}:</b> ${fmt(k.dob)}<br><b>${T('Medical notes')}:</b> ${esc(k.medical || '—')}<br><b>${T('Emergency contact')}:</b> ${esc([k.emergencyName, k.emergencyPhone].filter(Boolean).join(' · ') || '—')}</p></div>`).join('')}</div>`); };

  acts.pick = el => { childId = el.dataset.id; ls.set('alh.child', childId); location.hash = '#/' + el.dataset.go; };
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
      <nav class="p-nav" aria-label="Portal">${nav.map(n => `<a href="#/${n[0]}"${n[0] === name || (name === 'lesson' && n[0] === 'lessons') ? ' aria-current="page"' : ''}><span aria-hidden="true">${n[1]}</span> ${T(n[2])}</a>`).join('')}</nav>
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
    const [name, arg] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
    shell(name);
    const fn = views[mode + ':' + name] || views[(isFamily() ? 'family' : 'staff') + ':' + name];
    let html; try { html = fn ? await fn(arg) : empty(T('Page not found.')); } catch (e) { console.error(e); html = `<p class="note" role="alert">${T('Sorry — this page could not be loaded. Please check your connection and try again.')}</p>`; }
    if (my !== token) return;
    const v = $('#view'); if (v) { v.innerHTML = html; const th = $('#thread'); if (th) th.scrollTop = th.scrollHeight; }
  }

  document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el && acts[el.dataset.act]) { e.preventDefault(); acts[el.dataset.act](el); } });
  document.addEventListener('change', e => { if (e.target.id === 'kid') { childId = e.target.value; ls.set('alh.child', childId); render(); } if (e.target.dataset.change && acts[e.target.dataset.change]) acts[e.target.dataset.change](e.target); });
  document.addEventListener('submit', async e => { const f = e.target.closest('form[data-save]'); if (!f) return; e.preventDefault();
    const d = {}; new FormData(f).forEach((v, k) => { d[k] = typeof v === 'string' ? v.trim() : v; });
    const b = $('button[type=submit]', f); if (b) b.disabled = true; try { await saves[f.dataset.save](d, f); } catch (x) { console.error(x); toast(T('Could not save — please try again')); } if (b && b.isConnected) b.disabled = false; });
  window.addEventListener('hashchange', () => { cache = {}; render(); });   // fresh data on every page change

  window.ALHPortal = { S, T, esc, $, $$, views, acts, saves, page, empty, pill, fmt, today, by, uniq, kids, scoped, classes, className, q, write, toast, stats, threadHTML, recTable, newsList, nextCard, lastSession, nextSession, safeUrl, SUBJECTS, STATUS, CAL, render,
    get me() { return me; }, get lang() { return lang; }, clear() { cache = {}; } };
  const start = () => S.onAuth(u => { me = u; cache = {}; if (!u) mode = null; render(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
