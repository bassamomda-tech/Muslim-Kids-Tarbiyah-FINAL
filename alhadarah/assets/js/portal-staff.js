/* Alhadarah Academy portal — teacher and school-office (admin) screens. Builds on portal.js. */
(function () {
  const P = window.ALHPortal, { S, T, esc, $, $$, views, acts, saves, page, empty, pill, fmt, today, by, uniq, kids, scoped, classes, className, q, write, toast, recTable, CAL, SUBJECTS, STATUS } = P;
  const sel = { classId: null, date: null };
  const admin = () => P.me.role === 'admin';
  const myClasses = async () => { const cs = await classes(); return admin() ? cs : cs.filter(c => (P.me.classIds || []).includes(c.id)); };
  const pickClass = async () => { const cs = await myClasses(); if (!cs.find(c => c.id === sel.classId)) sel.classId = cs[0] ? cs[0].id : null; return cs; };
  const classSelect = (cs, name) => `<label class="sr" for="cls">${T('Class')}</label><select id="cls" ${name ? `name="${name}"` : 'data-change="setClass"'} style="width:auto">${cs.map(c => `<option value="${c.id}"${c.id === sel.classId ? ' selected' : ''}>${esc(className(cs, c.id))}</option>`).join('')}</select>`;
  const opts = (list, cur) => list.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(T(t))}</option>`; }).join('');
  const field = (label, html) => `<div class="field"><label>${T(label)}${html}</label></div>`;
  const input = (name, val, attrs) => `<input name="${name}" value="${esc(val == null ? '' : val)}" ${attrs || ''}>`;
  acts.setClass = el => { sel.classId = el.value; P.render(); };
  acts.setDate = el => { sel.date = el.value; P.render(); };
  const del = (coll, msg) => el => { if (confirm(T(msg || 'Delete this? This cannot be undone.'))) write(S.remove(coll, el.dataset.id), T('Deleted')); };

  /* ---------- home ---------- */
  views['teacher:home'] = async () => {
    const cs = await myClasses(), ks = await kids(), [hw, subs, abs, att] = await Promise.all(['homework', 'submissions', 'absences', 'attendance'].map(scoped));
    const toMark = subs.filter(s => s.status !== 'marked').length, soon = abs.filter(a => a.date >= today()).sort(by('date')), last = P.lastSession(), taken = att.some(a => a.date === last);
    return page(T('As-salāmu ʿalaykum, {0}', esc(P.me.name)), `<div class="grid g3">
      <div class="card center"><div class="stat">${ks.length}</div><span class="muted">${T('Students in my classes')}</span></div>
      <div class="card center"><div class="stat">${toMark}</div><a href="#/homework">${T('Homework to mark')}</a></div>
      <div class="card center"><div class="stat">${taken ? '✅' : '⏳'}</div><a href="#/register">${taken ? T('Register taken for {0}', fmt(last)) : T('Take the register for {0}', fmt(last))}</a></div></div>
      <div class="grid g2" style="margin-top:20px;align-items:start"><div class="card"><h3>${T('My classes')}</h3><ul class="list">${cs.map(c => `<li class="rowx"><span><b>${esc(className(cs, c.id))}</b> <span class="muted small">${T('ages')} ${esc(c.ages || '')} · ${esc(c.room || '')}</span></span><span class="pill">${ks.filter(k => k.classId === c.id).length} ${T('students')}</span></li>`).join('') || `<li>${T('No class has been assigned to you yet.')}</li>`}</ul></div>
      <div class="card"><h3>${T('Absences reported by parents')}</h3>${soon.length ? `<ul class="list">${soon.map(a => `<li><b>${esc(a.studentName)}</b> — ${fmt(a.date, 1)}<br><span class="small muted">${esc(a.reason)} (${esc(a.by || '')})</span></li>`).join('')}</ul>` : empty(T('None.'))}</div></div>
      <div class="grid g2" style="margin-top:20px;align-items:start">${P.nextCard()}<div class="card"><h3>${T('Announcements')}</h3>${await P.newsList(3)}</div></div>`);
  };
  views['admin:home'] = async () => {
    const [ks, cs, apps, fees, att, users] = await Promise.all([kids(), classes(), q('applications'), q('fees'), q('attendance'), q('users')]);
    const owed = fees.reduce((n, f) => n + Math.max(0, (+f.amount || 0) - (+f.paid || 0)), 0), last = P.lastSession(), la = att.filter(a => a.date === last);
    const pct = la.length ? Math.round(la.filter(a => a.status === 'present' || a.status === 'late').length / la.length * 100) + '%' : '–';
    const stat = (n, label, href) => `<div class="card center"><div class="stat">${n}</div><a href="#/${href}">${T(label)}</a></div>`;
    return page(T('Dashboard'), `<div class="grid g4">${stat(ks.length, 'Students', 'students')}${stat(apps.filter(a => a.status === 'new').length, 'New applications', 'applications')}${stat('£' + owed.toFixed(0), 'Fees outstanding', 'fees')}${stat(pct, 'Attendance last Sunday', 'register')}</div>
      <div class="grid g2" style="margin-top:20px;align-items:start"><div class="card"><h3>${T('Classes')}</h3><ul class="list">${cs.map(c => `<li class="rowx"><span><b>${esc(className(cs, c.id))}</b> <span class="muted small">${esc(c.teacher || '')}</span></span><span class="pill">${ks.filter(k => k.classId === c.id).length} ${T('students')}</span></li>`).join('')}</ul></div>
      <div class="card"><h3>${T('Accounts waiting for activation')}</h3>${users.filter(u => u.role === 'pending').length ? `<ul class="list">${users.filter(u => u.role === 'pending').map(u => `<li class="rowx"><span>${esc(u.name)} <span class="muted small">${esc(u.email)}</span></span><a class="btn sm" href="#/people/${u.id}">${T('Activate')}</a></li>`).join('')}</ul>` : empty(T('None.'))}</div></div>
      <div class="grid g2" style="margin-top:20px;align-items:start">${P.nextCard()}<div class="card"><h3>${T('Announcements')}</h3>${await P.newsList(3)}</div></div>`);
  };

  /* ---------- register ---------- */
  views['staff:register'] = async () => {
    const cs = await pickClass(); if (!cs.length) return page(T('Register'), empty(T('No class has been assigned to you yet.')));
    const dates = CAL.study.filter(d => d <= (P.nextSession() || today())).reverse(); if (!dates.includes(sel.date)) sel.date = P.lastSession();
    const ks = (await kids()).filter(k => k.classId === sel.classId), att = (await scoped('attendance')).filter(a => a.date === sel.date), abs = (await scoped('absences')).filter(a => a.date === sel.date);
    const row = k => { const a = att.find(x => x.studentId === k.id), rep = abs.find(x => x.studentId === k.id), cur = a ? a.status : rep ? 'authorised' : 'present';
      return `<tr><td><b>${esc(k.name)}</b>${rep ? `<br><span class="small muted">${T('Parent reported')}: ${esc(rep.reason)}</span>` : ''}${k.medical && k.medical !== 'None' ? `<br><span class="small" style="color:var(--red)">⚕ ${esc(k.medical)}</span>` : ''}</td>
        <td><div class="seg">${['present', 'late', 'absent', 'authorised'].map(s => `<label><input type="radio" name="s_${k.id}" value="${s}"${s === cur ? ' checked' : ''}><span>${T(s)}</span></label>`).join('')}</div></td>
        <td><input name="n_${k.id}" value="${esc(a ? a.note || '' : rep ? 'Parent reported: ' + rep.reason : '')}" aria-label="${T('Note')}"></td></tr>`; };
    return page(T('Register'), `<div class="chips" style="margin-bottom:14px">${classSelect(cs)}<label class="sr" for="dt">${T('Date')}</label><select id="dt" data-change="setDate" style="width:auto">${dates.map(d => `<option value="${d}"${d === sel.date ? ' selected' : ''}>${fmt(d, 1)}</option>`).join('')}</select>${att.some(a => ks.some(k => k.id === a.studentId)) ? pill('Saved', 'green') : pill('Not taken yet', 'amber')}</div>
      ${ks.length ? `<form data-save="register"><div class="scroll"><table class="data"><thead><tr><th>${T('Student')}</th><th>${T('Status')}</th><th>${T('Note')}</th></tr></thead><tbody>${ks.map(row).join('')}</tbody></table></div><p style="margin-top:14px"><button class="btn" type="submit">${T('Save register')}</button></p></form>` : empty(T('No students in this class yet.'))}`);
  };
  saves.register = async d => { const ks = (await kids()).filter(k => k.classId === sel.classId);
    await write(Promise.all(ks.map(k => S.set('attendance', sel.date + '_' + k.id, { date: sel.date, studentId: k.id, classId: k.classId, status: d['s_' + k.id] || 'present', note: d['n_' + k.id] || '', by: P.me.name }))), T('Register saved')); };

  /* ---------- lessons ---------- */
  const lines = (t, n) => String(t || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(p => p[0] && p.length >= n);
  const lessonForm = (l, cs) => `<form data-save="lesson" data-id="${l.id || ''}"><div class="row">${field('Class', `<select name="classId">${opts(cs.map(c => [c.id, className(cs, c.id)]), l.classId || sel.classId)}</select>`)}
      ${field('Date', `<select name="date">${opts(CAL.study.map(d => [d, fmt(d)]), l.date || P.lastSession())}</select>`)}${field('Subject', `<select name="subject">${opts(SUBJECTS.slice(0, 6), l.subject)}</select>`)}</div>
    ${field('Title', input('title', l.title, 'required'))}${field('Lesson recap for families', `<textarea name="summary" required>${esc(l.summary || '')}</textarea>`)}
    <div class="row">${field('Video link (YouTube or other, optional)', input('videoUrl', l.videoUrl, 'type="url" placeholder="https://"'))}</div>
    ${field('Resources — one per line:  Title | https://link', `<textarea name="resources" dir="ltr">${esc((l.resources || []).map(r => r.title + ' | ' + r.url).join('\n'))}</textarea>`)}
    ${field('Words to learn — one per line:  عربي | pronunciation | meaning', `<textarea name="vocab">${esc((l.vocab || []).map(v => [v.ar, v.tr, v.en].join(' | ')).join('\n'))}</textarea>`)}
    ${field('Quiz — one question per line:  Question | right answer | wrong answer | wrong answer', `<textarea name="quiz">${esc((l.quiz || []).map(x => [x.q, x.options[x.answer], ...x.options.filter((o, i) => i !== x.answer)].join(' | ')).join('\n'))}</textarea>`)}
    <button class="btn" type="submit">${T('Save lesson')}</button></form>`;
  views['staff:lessons'] = async id => {
    const cs = await pickClass(), all = (await scoped('lessons')).sort(by('date', true));
    if (id) { const l = all.find(x => x.id === id); if (!l) return empty(T('Lesson not found.')); return page(T('Edit lesson'), `<div class="card">${lessonForm(l, cs)}</div><p style="margin-top:14px"><a href="#/lessons">← ${T('All lessons')}</a></p>`); }
    return page(T('Lessons'), `<details class="form"><summary>＋ ${T('Post a new lesson')}</summary><div style="margin-top:12px">${lessonForm({}, cs)}</div></details>
      ${recTable(all, [['Date', l => fmt(l.date)], ['Class', l => esc(className(cs, l.classId))], ['Subject', l => pill(l.subject)], ['Title', l => `<a href="#/lesson/${l.id}">${esc(l.title)}</a>`], ['Quiz', l => (l.quiz || []).length + ' ' + T('questions')],
        ['', l => `<a class="btn sm ghost" href="#/lessons/${l.id}">${T('Edit')}</a> <button class="btn sm ghost" data-act="delLesson" data-id="${l.id}">${T('Delete')}</button>`]])}`);
  };
  saves.lesson = async (d, form) => {
    const doc = { classId: d.classId, date: d.date, subject: d.subject, title: d.title, summary: d.summary, videoUrl: P.safeUrl(d.videoUrl), author: P.me.name,
      resources: lines(d.resources, 2).map(p => ({ title: p[0], url: P.safeUrl(p[1]) })).filter(r => r.url), vocab: lines(d.vocab, 2).map(p => p.length > 2 ? { ar: p[0], tr: p[1], en: p[2] } : { ar: p[0], tr: '', en: p[1] }),
      quiz: lines(d.quiz, 3).map(p => ({ q: p[0], options: p.slice(1), answer: 0 })) };
    const id = form.dataset.id; if (await write(id ? S.set('lessons', id, doc) : S.add('lessons', doc), T('Lesson saved')) && id) location.hash = '#/lessons';
  };
  acts.delLesson = del('lessons');

  /* ---------- homework + marking ---------- */
  views['staff:homework'] = async id => {
    const cs = await pickClass(), hw = (await scoped('homework')).sort(by('due', true)), subs = await scoped('submissions'), ks = await kids();
    if (id) { const h = hw.find(x => x.id === id); if (!h) return empty(T('Not found.'));
      const rows = ks.filter(k => k.classId === h.classId).map(k => { const s = subs.find(x => x.homeworkId === h.id && x.studentId === k.id);
        return `<div class="card" style="margin-bottom:12px"><div class="rowx"><b>${esc(k.name)}</b>${s ? (s.status === 'marked' ? pill('Marked', 'green') : pill('Handed in', 'gold')) : pill('Not handed in', 'amber')}</div>
          ${s ? `<p style="white-space:pre-line;margin:.6em 0">${esc(s.text)}</p>${P.safeUrl(s.link) ? `<p><a href="${esc(s.link)}" target="_blank" rel="noopener">${T('Open attached link')}</a></p>` : ''}` : ''}
          <form data-save="mark" data-hw="${h.id}" data-student="${k.id}" class="row" style="align-items:end;grid-template-columns:110px 1fr auto">${field(T('Mark') + ' / ' + h.outOf, input('mark', s && s.mark, `type="number" min="0" max="${h.outOf}" required`))}${field('Feedback', input('feedback', s && s.feedback))}<div class="field"><button class="btn sm" type="submit">${T('Save')}</button></div></form></div>`; });
      return page(esc(h.title), `<p>${pill(h.subject)} ${esc(className(cs, h.classId))} · ${T('Due')} ${fmt(h.due)}</p><p class="muted" style="white-space:pre-line">${esc(h.details)}</p>${rows.join('') || empty(T('No students in this class yet.'))}<p><a href="#/homework">← ${T('All homework')}</a></p>`); }
    const up = CAL.study.filter(d => d >= today());
    return page(T('Homework'), `<details class="form"><summary>＋ ${T('Set new homework')}</summary><form data-save="homework" style="margin-top:12px"><div class="row">${field('Class', `<select name="classId">${opts(cs.map(c => [c.id, className(cs, c.id)]), sel.classId)}</select>`)}${field('Subject', `<select name="subject">${opts(SUBJECTS.slice(0, 6))}</select>`)}
        ${field('Due', `<select name="due">${opts(up.map(d => [d, fmt(d)]))}</select>`)}${field('Marked out of', input('outOf', 10, 'type="number" min="1" max="100" required'))}</div>
        ${field('Title', input('title', '', 'required'))}${field('Instructions', '<textarea name="details" required></textarea>')}<button class="btn" type="submit">${T('Set homework')}</button></form></details>
      ${recTable(hw, [['Due', h => fmt(h.due)], ['Class', h => esc(className(cs, h.classId))], ['Subject', h => pill(h.subject)], ['Title', h => esc(h.title)],
        ['Handed in', h => { const n = ks.filter(k => k.classId === h.classId).length, s = subs.filter(x => x.homeworkId === h.id); return `${s.length}/${n}` + (s.some(x => x.status !== 'marked') ? ' ' + pill('To mark', 'amber') : ''); }],
        ['', h => `<a class="btn sm" href="#/homework/${h.id}">${T('Mark')}</a> <button class="btn sm ghost" data-act="delHw" data-id="${h.id}">${T('Delete')}</button>`]])}`);
  };
  saves.homework = d => write(S.add('homework', { classId: d.classId, subject: d.subject, title: d.title, details: d.details, due: d.due, outOf: +d.outOf || 10, set: today(), author: P.me.name }), T('Homework set'));
  saves.mark = async (d, f) => { const k = (await kids()).find(x => x.id === f.dataset.student), id = f.dataset.hw + '_' + k.id, old = await S.get('submissions', id).catch(() => null);
    await write(S.set('submissions', id, Object.assign({ homeworkId: f.dataset.hw, studentId: k.id, classId: k.classId, text: old ? old.text : T('(handed in on paper)'), submittedAt: old ? old.submittedAt : new Date().toISOString() }, { mark: +d.mark, feedback: d.feedback, status: 'marked', markedBy: P.me.name }))); };
  acts.delHw = del('homework');

  /* ---------- progress records ---------- */
  const TYPES = [['assessment', 'Assessment'], ['quran', 'Qur’an check'], ['merit', 'Merit points'], ['report', 'Report comment']];
  views['staff:records'] = async () => {
    const cs = await pickClass(); if (!cs.length) return page(T('Progress'), empty(T('No class has been assigned to you yet.')));
    const ks = (await kids()).filter(k => k.classId === sel.classId), nm = id => (ks.find(k => k.id === id) || {}).name || '';
    const rec = (await scoped('progress')).filter(r => r.classId === sel.classId && nm(r.studentId)).sort(by('date', true));
    return page(T('Progress'), `<div class="chips" style="margin-bottom:14px">${classSelect(cs)}</div>
      <details class="form" open><summary>＋ ${T('Add a record')}</summary><form data-save="record" style="margin-top:12px"><div class="row">${field('Student', `<select name="studentId" required>${opts(ks.map(k => [k.id, k.name]))}</select>`)}${field('Type', `<select name="type">${opts(TYPES)}</select>`)}${field('Subject', `<select name="subject">${opts(SUBJECTS)}</select>`)}</div>
        ${field('Title (e.g. “Sūrat al-Fīl 1–5”, “Reading check”, “Helped tidy up”)', input('title', '', 'required'))}
        <div class="row">${field('Score / points / stars', input('score', '', 'type="number" min="0"'))}${field('Out of (leave empty for merits)', input('outOf', '', 'type="number" min="1"'))}</div>${field('Note for parents', '<textarea name="note"></textarea>')}
        <button class="btn" type="submit">${T('Save record')}</button></form></details>
      <h2 style="font-size:1.2rem;margin-top:20px">${T('Recent records')}</h2>${recTable(rec.slice(0, 60), [['Date', r => fmt(r.date)], ['Student', r => esc(nm(r.studentId))], ['Type', r => pill(r.type, r.type === 'merit' ? 'gold' : '')], ['Subject', r => esc(T(r.subject))], ['Details', r => esc(r.title) + (r.note ? `<br><span class="small muted">${esc(r.note)}</span>` : '')], ['Result', r => r.outOf ? `${r.score}/${r.outOf}` : r.score != null ? '+' + r.score : ''],
        ['', r => r.by === 'online' ? `<span class="small muted">${T('online')}</span>` : `<button class="btn sm ghost" data-act="delRec" data-id="${r.id}">${T('Delete')}</button>`]])}`);
  };
  saves.record = async d => { const k = (await kids()).find(x => x.id === d.studentId);
    await write(S.add('progress', { studentId: k.id, classId: k.classId, type: d.type, subject: d.subject, title: d.title, score: d.score === '' ? null : +d.score, outOf: d.outOf === '' ? null : +d.outOf, note: d.note, date: today(), by: P.me.name }), T('Record saved')); };
  acts.delRec = del('progress');

  /* ---------- messages ---------- */
  views['staff:messages'] = async id => {
    const ks = await kids(), cs = await classes(), ms = (await scoped('messages')).sort(by('at', true));
    if (id) { const k = ks.find(x => x.id === id); if (!k) return empty(T('Not found.')); return page(T('Messages'), `<div class="card"><p class="muted">${T('Family of {0}', esc(k.name))} · ${esc(k.parentName || '')}</p>${await P.threadHTML(k)}</div><p style="margin-top:12px"><a href="#/messages">← ${T('All conversations')}</a></p>`); }
    const rows = ks.map(k => ({ k, last: ms.find(m => m.studentId === k.id) })).sort((a, b) => ((b.last && b.last.at) || '').localeCompare((a.last && a.last.at) || ''));
    return page(T('Messages'), `<div class="card"><ul class="list">${rows.map(r => `<li class="rowx"><span><b>${esc(r.k.name)}</b> <span class="small muted">${esc(className(cs, r.k.classId))}</span>${r.last ? `<br><span class="small muted">${esc(r.last.fromName)}: ${esc(r.last.text.slice(0, 70))}</span>` : ''}</span>
      <span>${r.last && r.last.fromRole === 'parent' ? pill('Reply needed', 'amber') : ''} <a class="btn sm ghost" href="#/messages/${r.k.id}">${T('Open')}</a></span></li>`).join('') || `<li>${T('No students yet.')}</li>`}</ul></div>`);
  };

  /* ---------- announcements ---------- */
  views['staff:news'] = async () => { const cs = await myClasses();
    return page(T('Announcements'), `<details class="form"><summary>＋ ${T('New announcement')}</summary><form data-save="news" style="margin-top:12px">${field('Title', input('title', '', 'required'))}${field('Message', '<textarea name="body" required></textarea>')}
      ${field('Who is it for?', `<select name="audience">${admin() ? `<option value="all">${T('Whole school')}</option>` : ''}${opts(cs.map(c => [c.id, className(cs, c.id)]))}</select>`)}<button class="btn" type="submit">${T('Publish')}</button></form></details><div class="card" style="margin-top:16px">${await P.newsList()}</div>`); };
  saves.news = d => write(S.add('announcements', { title: d.title, body: d.body, audience: d.audience, date: today(), author: P.me.name }), T('Published'));
  acts.delNews = del('announcements');

  /* ---------- admin: students ---------- */
  const studentForm = (k, cs) => `<form data-save="student" data-id="${k.id || ''}"><div class="row">${field('Full name', input('name', k.name, 'required'))}${field('Date of birth', input('dob', k.dob, 'type="date"'))}${field('Class', `<select name="classId">${opts(cs.map(c => [c.id, className(cs, c.id)]), k.classId)}</select>`)}</div>
    <div class="row">${field('Parent / carer name', input('parentName', k.parentName))}${field('Parent phone', input('parentPhone', k.parentPhone, 'type="tel"'))}${field('Parent email', input('parentEmail', k.parentEmail, 'type="email"'))}</div>
    <div class="row">${field('Emergency contact', input('emergencyName', k.emergencyName))}${field('Emergency phone', input('emergencyPhone', k.emergencyPhone, 'type="tel"'))}</div>${field('Medical notes & allergies', `<textarea name="medical">${esc(k.medical || '')}</textarea>`)}
    <button class="btn" type="submit">${T('Save student')}</button></form>`;
  views['admin:students'] = async id => {
    const ks = await kids(), cs = await classes();
    if (id) { const k = id === 'new' ? {} : ks.find(x => x.id === id); if (!k) return empty(T('Not found.'));
      return page(k.id ? esc(k.name) : T('New student'), `<div class="card">${studentForm(k, cs)}</div><p class="rowx" style="margin-top:14px"><a href="#/students">← ${T('All students')}</a>${k.id ? `<button class="btn sm danger" data-act="delStudent" data-id="${k.id}">${T('Remove student')}</button>` : ''}</p>`); }
    return page(T('Students'), recTable(ks, [['Name', k => `<a href="#/students/${k.id}"><b>${esc(k.name)}</b></a>`], ['Class', k => esc(className(cs, k.classId))], ['Date of birth', k => fmt(k.dob)], ['Parent / carer', k => esc(k.parentName || '') + (k.parentPhone ? `<br><span class="small muted">${esc(k.parentPhone)}</span>` : '')], ['Medical', k => esc(k.medical || '')]]),
      `<a class="btn sm" href="#/students/new">＋ ${T('Add student')}</a><button class="btn sm ghost" data-act="csv">⬇ ${T('Export CSV')}</button>`);
  };
  saves.student = async (d, f) => { const id = f.dataset.id || S.newId(), old = f.dataset.id ? await S.get('students', id) : null;
    const jobs = [S.set('students', id, Object.assign({ joined: old ? old.joined : today() }, d))];
    if (old && old.classId !== d.classId) for (const c of ['attendance', 'submissions', 'progress', 'messages', 'fees', 'absences']) (await S.list(c, [['studentId', '==', id]])).forEach(x => jobs.push(S.set(c, x.id, { classId: d.classId })));   // keep records visible to the new class teacher
    if (await write(Promise.all(jobs), T('Student saved'))) location.hash = '#/students'; };
  acts.delStudent = el => { if (confirm(T('Remove this student? Their records stay in the database until deleted separately.'))) write(S.remove('students', el.dataset.id), T('Deleted')).then(() => { location.hash = '#/students'; }); };
  acts.csv = async () => { const ks = await kids(), cs = await classes(), cols = ['name', 'class', 'dob', 'parentName', 'parentPhone', 'parentEmail', 'emergencyName', 'emergencyPhone', 'medical', 'joined'];
    const cell = v => { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };   // quote + neutralise spreadsheet formulas
    const csv = [cols.join(',')].concat(ks.map(k => cols.map(c => cell(c === 'class' ? className(cs, k.classId) : k[c])).join(','))).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = 'alhadarah-students-' + today() + '.csv'; a.click(); };

  /* ---------- admin: classes ---------- */
  const classForm = c => `<form data-save="class" data-id="${c.id || ''}"><div class="row">${field('Class name', input('name', c.name, 'required'))}${field('Arabic name', input('nameAr', c.nameAr, 'dir="rtl"'))}${field('Ages', input('ages', c.ages))}</div>
    <div class="row">${field('Teacher', input('teacher', c.teacher))}${field('Room', input('room', c.room))}${field('Online classroom link (Zoom / Meet)', input('liveUrl', c.liveUrl, 'type="url" placeholder="https://"'))}</div><button class="btn sm" type="submit">${T('Save class')}</button>
    ${c.id ? ` <button class="btn sm ghost" type="button" data-act="delClass" data-id="${c.id}">${T('Delete')}</button>` : ''}</form>`;
  views['admin:classes'] = async () => { const cs = await classes(), ks = await kids();
    return page(T('Classes'), cs.map(c => `<details class="card" style="margin-bottom:12px"><summary><b>${esc(className(cs, c.id))}</b> <span class="muted small">${T('ages')} ${esc(c.ages || '')} · ${esc(c.teacher || '')} · ${ks.filter(k => k.classId === c.id).length} ${T('students')}</span></summary><div style="margin-top:12px">${classForm(c)}</div></details>`).join('') +
      `<details class="form"><summary>＋ ${T('Add a class')}</summary><div style="margin-top:12px">${classForm({})}</div></details>`); };
  saves.class = (d, f) => write(S.set('classes', f.dataset.id || S.newId(), Object.assign({}, d, { liveUrl: P.safeUrl(d.liveUrl) })), T('Class saved'));
  acts.delClass = del('classes', 'Delete this class? Move its students to another class first.');

  /* ---------- admin: applications ---------- */
  const APP_STATUS = ['new', 'contacted', 'visit booked', 'offered', 'enrolled', 'declined'];
  views['admin:applications'] = async () => { const apps = (await q('applications')).sort(by('createdAt', true)), hide = ['id', 'kind', 'status', 'createdAt', 'website'];
    return page(T('Applications & enquiries'), `<p class="muted">${T('Everything sent from the website forms arrives here.')}</p>` + (apps.map(a => `<details class="card" style="margin-bottom:12px"${a.status === 'new' ? ' open' : ''}><summary><b>${esc(a.childName || a.name || '—')}</b> ${pill(a.kind || 'Enquiry')} ${pill(a.status || 'new', a.status === 'new' ? 'amber' : a.status === 'enrolled' ? 'green' : '')} <span class="small muted">${fmt(a.createdAt)}</span></summary>
      <dl style="display:grid;grid-template-columns:minmax(120px,auto) 1fr;gap:4px 14px;margin:12px 0">${Object.keys(a).filter(k => !hide.includes(k) && a[k]).map(k => `<dt class="small muted">${esc(k)}</dt><dd style="margin:0">${esc(a[k])}</dd>`).join('')}</dl>
      <div class="chips"><label class="sr" for="st-${a.id}">${T('Status')}</label><select id="st-${a.id}" data-change="appStatus" data-id="${a.id}" style="width:auto">${opts(APP_STATUS, a.status || 'new')}</select>
      ${a.childName && a.status !== 'enrolled' ? `<button class="btn sm" data-act="enrol" data-id="${a.id}">${T('Enrol as a student')}</button>` : ''}<button class="btn sm ghost" data-act="delApp" data-id="${a.id}">${T('Delete')}</button></div></details>`).join('') || empty(T('Nothing here yet.')))); };
  acts.appStatus = el => write(S.set('applications', el.dataset.id, { status: el.value }));
  acts.enrol = async el => { const a = await S.get('applications', el.dataset.id), cs = await classes(), id = S.newId();
    await S.set('students', id, { name: a.childName, dob: a.dob || '', classId: cs[0] ? cs[0].id : '', parentName: a.parentName || '', parentPhone: a.phone || '', parentEmail: a.email || '', emergencyName: a.emergencyName || '', emergencyPhone: a.emergencyPhone || '', medical: a.medical || '', joined: today() });
    await S.set('applications', a.id, { status: 'enrolled' }); P.clear(); toast(T('Student created — now choose the class.')); location.hash = '#/students/' + id; };
  acts.delApp = del('applications');

  /* ---------- admin: fees ---------- */
  views['admin:fees'] = async () => { const ks = await kids(), fees = (await q('fees')).sort(by('due', true)), nm = id => (ks.find(k => k.id === id) || {}).name || T('(former student)');
    const owed = fees.reduce((n, f) => n + Math.max(0, (+f.amount || 0) - (+f.paid || 0)), 0), got = fees.reduce((n, f) => n + (+f.paid || 0), 0);
    return page(T('Fees'), `<div class="grid g3" style="margin-bottom:16px"><div class="card center"><div class="stat">£${got.toFixed(0)}</div><span class="muted">${T('Received')}</span></div><div class="card center"><div class="stat">£${owed.toFixed(0)}</div><span class="muted">${T('Outstanding')}</span></div></div>
      <details class="form"><summary>＋ ${T('Add a fee')}</summary><form data-save="fee" style="margin-top:12px"><div class="row">${field('Student', `<select name="studentId" required>${opts(ks.map(k => [k.id, k.name]))}</select>`)}${field('Term', input('term', '', 'required placeholder="Spring 2027"'))}${field('Amount (£)', input('amount', '', 'type="number" min="0" step="0.01" required'))}${field('Due date', input('due', today(), 'type="date"'))}</div>${field('Note', input('note', ''))}<button class="btn" type="submit">${T('Add fee')}</button></form></details>
      ${recTable(fees, [['Student', f => esc(nm(f.studentId))], ['Term', f => esc(f.term)], ['Amount', f => '£' + (+f.amount).toFixed(2)], ['Paid', f => '£' + (+f.paid || 0).toFixed(2)], ['Status', f => pill(f.status, f.status === 'paid' ? 'green' : f.status === 'due' ? 'red' : 'amber')],
        ['', f => `<form data-save="pay" data-id="${f.id}" style="display:flex;gap:6px;min-width:190px"><input name="paid" type="number" min="0" step="0.01" value="${+f.paid || 0}" aria-label="${T('Paid')}" style="width:90px"><button class="btn sm" type="submit">${T('Update')}</button></form>`], ['', f => `<button class="btn sm ghost" data-act="delFee" data-id="${f.id}">${T('Delete')}</button>`]])}`); };
  const feeStatus = (amount, paid) => paid >= amount ? 'paid' : paid > 0 ? 'part-paid' : 'due';
  saves.fee = async d => { const k = (await kids()).find(x => x.id === d.studentId); await write(S.add('fees', { studentId: k.id, classId: k.classId, term: d.term, amount: +d.amount, paid: 0, due: d.due, status: 'due', note: d.note }), T('Fee added')); };
  saves.pay = async (d, f) => { const fee = await S.get('fees', f.dataset.id); await write(S.set('fees', fee.id, { paid: +d.paid || 0, status: feeStatus(+fee.amount, +d.paid || 0) })); };
  acts.delFee = del('fees');

  /* ---------- admin: accounts ---------- */
  views['admin:people'] = async id => { const us = (await q('users')).sort(by('name')), ks = await kids(), cs = await classes();
    if (id) { const u = us.find(x => x.id === id); if (!u) return empty(T('Not found.'));
      return page(esc(u.name), `<div class="card"><p class="muted">${esc(u.email || '')}</p><form data-save="user" data-id="${u.id}">${field('Role', `<select name="role">${opts([['pending', 'Waiting (no access)'], ['parent', 'Parent'], ['teacher', 'Teacher'], ['admin', 'School office (admin)']], u.role)}</select>`)}
        <fieldset><legend>${T('Children (for a parent)')}</legend><div class="row">${ks.map(k => `<label class="check"><input type="checkbox" name="child_${k.id}"${(u.childIds || []).includes(k.id) ? ' checked' : ''}> ${esc(k.name)} <span class="small muted">${esc(k.parentEmail || '')}</span></label>`).join('')}</div></fieldset>
        <fieldset><legend>${T('Classes (for a teacher)')}</legend><div class="row">${cs.map(c => `<label class="check"><input type="checkbox" name="class_${c.id}"${(u.classIds || []).includes(c.id) ? ' checked' : ''}> ${esc(className(cs, c.id))}</label>`).join('')}</div></fieldset>
        <button class="btn" type="submit">${T('Save account')}</button></form></div><p style="margin-top:14px"><a href="#/people">← ${T('All accounts')}</a></p>`); }
    return page(T('Accounts'), `<p class="note info">${S.mode === 'live' ? T('People create their own account on the sign-in page. Open the account here to give it a role and link children or classes.') : T('In the live portal, parents create their own account and you activate it here. These are the three demo accounts.')}</p>
      ${recTable(us, [['Name', u => `<a href="#/people/${u.id}"><b>${esc(u.name)}</b></a>`], ['Email', u => esc(u.email || '')], ['Role', u => pill(u.role, u.role === 'pending' ? 'amber' : u.role === 'admin' ? 'gold' : '')], ['Linked to', u => esc(u.role === 'teacher' ? (u.classIds || []).map(c => className(cs, c)).join(', ') : (u.childIds || []).map(c => (ks.find(k => k.id === c) || {}).name).filter(Boolean).join(', '))]])}`); };
  saves.user = async (d, f) => { const pick = p => Object.keys(d).filter(k => k.startsWith(p)).map(k => k.slice(p.length));
    if (f.dataset.id === P.me.uid && d.role !== 'admin') return toast(T('You cannot remove your own admin access.'));
    if (await write(S.set('users', f.dataset.id, { role: d.role, childIds: pick('child_'), classIds: pick('class_') }), T('Account saved'))) location.hash = '#/people'; };
})();
