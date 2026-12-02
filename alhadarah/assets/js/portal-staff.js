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
  /* file uploads for teachers' resources (live: Firebase Storage; demo: small files kept in this browser) */
  const ACCEPT = '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.epub,.txt,image/*,audio/*,video/*';
  const canFiles = () => !!S.upload && (S.mode === 'demo' || !!(window.ALH.firebase && window.ALH.firebase.storageBucket));
  const uploadField = (files, label) => canFiles() ? `<fieldset><legend>${T(label || 'Upload files (worksheets, slides, pictures, audio)')}</legend>${(files || []).map((f, i) => `<label class="check"><input type="checkbox" name="keep_${i}" checked> 📎 ${esc(f.name)}</label>`).join('')}
      <input type="file" name="upload" multiple accept="${ACCEPT}"><p class="small muted">${S.mode === 'demo' ? T('Demo: files up to 1.5 MB are kept in this browser only.') : T('Up to 30 MB each. For long videos, use a YouTube link instead.')}</p></fieldset>`
    : `<p class="small note info">${T('To upload files, add storageBucket to the Firebase settings in config.js (see SETUP.md). Meanwhile you can paste a link.')}</p>`;
  async function gatherFiles(form, d, old, folder) { const keep = (old || []).filter((f, i) => d['keep_' + i]), inp = form.querySelector('[name=upload]'), out = keep.slice();
    for (const file of inp ? [...inp.files] : []) { if (file.size > 30 * 1024 * 1024) { toast(T('{0} is larger than 30 MB.', file.name)); continue; }
      toast(T('Uploading {0}…', file.name)); try { out.push({ name: file.name, path: await S.upload(folder + '/' + S.newId() + '-' + file.name.replace(/[^\w.\- ]+/g, '_'), file) }); }
      catch (e) { toast(e.message === 'demo-size' ? T('In the demo, files must be under 1.5 MB.') : T('Upload failed — please try again.')); } }
    return out; }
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
    const ks = (await kids()).filter(k => k.classId === sel.classId), att = (await scoped('attendance')).filter(a => a.date === sel.date), abs = (await scoped('absences')).filter(a => a.date === sel.date), prof = await scoped('profiles');
    const flags = k => P.profileAlerts(prof.find(p => p.studentId === k.id)).map(a => `<br><span class="small" style="color:var(--${a[2] === 'red' ? 'red' : 'amber'})">${a[0]} ${esc(a[1])}</span>`).join('');
    const row = k => { const a = att.find(x => x.studentId === k.id), rep = abs.find(x => x.studentId === k.id), cur = a ? a.status : rep ? 'authorised' : 'present';
      return `<tr><td><b>${esc(k.name)}</b>${rep ? `<br><span class="small muted">${T('Parent reported')}: ${esc(rep.reason)}</span>` : ''}${k.medical && k.medical !== 'None' ? `<br><span class="small" style="color:var(--red)">⚕ ${esc(k.medical)}</span>` : ''}${flags(k)}</td>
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
      ${field('Date', `<select name="date">${opts(CAL.study.map(d => [d, fmt(d)]), l.date || P.lastSession())}</select>`)}${field('Subject', `<select name="subject">${opts(SUBJECTS, l.subject)}</select>`)}</div>
    ${field('Title', input('title', l.title, 'required'))}${field('Lesson recap for families', `<textarea name="summary" required>${esc(l.summary || '')}</textarea>`)}
    <div class="row">${field('Video link (YouTube or other, optional)', input('videoUrl', l.videoUrl, 'type="url" placeholder="https://"'))}</div>
    ${uploadField(l.files)}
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
    const id = form.dataset.id, old = id ? await S.get('lessons', id) : null; doc.files = await gatherFiles(form, d, old && old.files, 'resources/' + d.classId);
    if (await write(id ? S.set('lessons', id, doc) : S.add('lessons', doc), T('Lesson saved')) && id) location.hash = '#/lessons';
  };
  acts.delLesson = del('lessons');

  /* ---------- homework + marking ---------- */
  views['staff:homework'] = async id => {
    const cs = await pickClass(), hw = (await scoped('homework')).sort(by('due', true)), subs = await scoped('submissions'), ks = await kids();
    if (id) { const h = hw.find(x => x.id === id); if (!h) return empty(T('Not found.'));
      const edit = `<details class="form" style="margin-bottom:16px"><summary>✎ ${T('Edit this homework')}</summary><form data-save="hwEdit" data-id="${h.id}" style="margin-top:12px"><div class="row">${field('Title', input('title', h.title, 'required'))}${field('Due', input('due', h.due, 'type="date" required'))}${field('Marked out of', input('outOf', h.outOf, 'type="number" min="1" max="100"'))}</div>${field('Instructions', `<textarea name="details" required>${esc(h.details)}</textarea>`)}${field('Link to a worksheet, video or file (optional)', input('link', h.link, 'type="url" placeholder="https://"'))}${uploadField(h.files)}<button class="btn sm" type="submit">${T('Save changes')}</button></form></details>`;
      const rows = ks.filter(k => k.classId === h.classId).map(k => { const s = subs.find(x => x.homeworkId === h.id && x.studentId === k.id);
        return `<div class="card" style="margin-bottom:12px"><div class="rowx"><b>${esc(k.name)}</b>${s ? (s.status === 'marked' ? pill('Marked', 'green') : pill('Handed in', 'gold')) : pill('Not handed in', 'amber')}</div>
          ${s ? `<p style="white-space:pre-line;margin:.6em 0">${esc(s.text)}</p>${P.safeUrl(s.link) ? `<p><a href="${esc(s.link)}" target="_blank" rel="noopener">${T('Open attached link')}</a></p>` : ''}` : ''}
          <form data-save="mark" data-hw="${h.id}" data-student="${k.id}" class="row" style="align-items:end;grid-template-columns:110px 1fr auto">${field(T('Mark') + ' / ' + h.outOf, input('mark', s && s.mark, `type="number" min="0" max="${h.outOf}" required`))}${field('Feedback', input('feedback', s && s.feedback))}<div class="field"><button class="btn sm" type="submit">${T('Save')}</button></div></form></div>`; });
      return page(esc(h.title), `<p>${pill(h.subject)} ${esc(className(cs, h.classId))} · ${T('Due')} ${fmt(h.due)}</p><p class="muted" style="white-space:pre-line">${esc(h.details)}</p>${P.safeUrl(h.link) ? `<p><a href="${esc(h.link)}" target="_blank" rel="noopener">📎 ${T('Worksheet / resource')}</a></p>` : ''}${(h.files || []).length ? `<ul class="small">${P.fileItems(h.files)}</ul>` : ''}${edit}${rows.join('') || empty(T('No students in this class yet.'))}<p><a href="#/homework">← ${T('All homework')}</a></p>`); }
    const up = CAL.study.filter(d => d >= today());
    if (!cs.length) return page(T('Homework'), empty(T('No class has been assigned to you yet.')));
    return page(T('Homework'), `<details class="form"${hw.length ? '' : ' open'}><summary>＋ ${T('Set new homework')}</summary><form data-save="homework" style="margin-top:12px">
        <fieldset><legend>${T('For which classes?')}</legend><div class="row">${cs.map(c => `<label class="check"><input type="checkbox" name="cls_${c.id}"${c.id === sel.classId ? ' checked' : ''}> ${esc(className(cs, c.id))}</label>`).join('')}</div></fieldset>
        <div class="row">${field('Subject', `<select name="subject">${opts(SUBJECTS)}</select>`)}${field('Due', `<select name="due">${opts(up.map(d => [d, fmt(d)]))}</select>`)}${field('Marked out of', input('outOf', 10, 'type="number" min="1" max="100" required'))}</div>
        ${field('Title', input('title', '', 'required'))}${field('Instructions', '<textarea name="details" required></textarea>')}${field('Link to a worksheet, video or file (optional)', input('link', '', 'type="url" placeholder="https://"'))}${uploadField([])}
        <p class="small muted">${T('Families see it straight away under Homework, and students can hand it in online.')}</p><button class="btn" type="submit">${T('Set homework')}</button></form></details>
      ${recTable(hw, [['Due', h => fmt(h.due)], ['Class', h => esc(className(cs, h.classId))], ['Subject', h => pill(h.subject)], ['Title', h => esc(h.title)],
        ['Handed in', h => { const n = ks.filter(k => k.classId === h.classId).length, s = subs.filter(x => x.homeworkId === h.id); return `${s.length}/${n}` + (s.some(x => x.status !== 'marked') ? ' ' + pill('To mark', 'amber') : ''); }],
        ['', h => `<a class="btn sm" href="#/homework/${h.id}">${T('Mark')}</a> <button class="btn sm ghost" data-act="delHw" data-id="${h.id}">${T('Delete')}</button>`]])}`);
  };
  saves.homework = async (d, f) => { const ids = Object.keys(d).filter(k => k.startsWith('cls_')).map(k => k.slice(4)); if (!ids.length) return toast(T('Choose at least one class.'));
    const files = await gatherFiles(f, d, [], 'resources/homework');
    return write(Promise.all(ids.map(c => S.add('homework', { classId: c, subject: d.subject, title: d.title, details: d.details, link: P.safeUrl(d.link), files, due: d.due, outOf: +d.outOf || 10, set: today(), author: P.me.name }))), T('Homework set')); };
  saves.hwEdit = async (d, f) => { const old = await S.get('homework', f.dataset.id); write(S.set('homework', f.dataset.id, { title: d.title, due: d.due, outOf: +d.outOf || 10, details: d.details, link: P.safeUrl(d.link), files: await gatherFiles(f, d, old.files, 'resources/homework') }), T('Saved')); };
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
      <div class="row">${field('Who is it for?', `<select name="audience">${admin() ? `<option value="all">${T('Whole school')}</option>` : ''}${opts(cs.map(c => [c.id, className(cs, c.id)]))}</select>`)}${field('Link (optional)', input('link', '', 'type="url" placeholder="https://"'))}</div>
      <label class="check"><input type="checkbox" name="important"> ${T('Important — pin it to the top of every parent’s home page')}</label>
      <p class="small muted">${T('Parents see it as soon as they open the portal. To reach families who rarely log in, use “Email to parents” after publishing.')}</p><button class="btn" type="submit">${T('Publish')}</button></form></details><div class="card" style="margin-top:16px">${await P.newsList()}</div>`); };
  saves.news = d => write(S.add('announcements', { title: d.title, body: d.body, audience: d.audience, link: P.safeUrl(d.link), important: !!d.important, date: today(), author: P.me.name }), T('Published'));
  const parentEmails = async audience => uniq((await kids()).filter(k => audience === 'all' || k.classId === audience).map(k => String(k.parentEmail || '').trim()).filter(e => /.+@.+\..+/.test(e)));
  const mailto = (to, subject, body) => { const a = document.createElement('a'); a.href = 'mailto:' + encodeURIComponent(window.ALH.contact.email || '') + '?bcc=' + to.map(encodeURIComponent).join(',') + '&subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); a.click(); };
  acts.emailNews = async el => { const a = await S.get('announcements', el.dataset.id), to = await parentEmails(a.audience); if (!to.length) return toast(T('No parent email addresses on file for this group.'));
    mailto(to, a.title + ' — ' + window.ALH.name, a.body + (a.link ? '\n\n' + a.link : '') + '\n\n' + location.href.split('#')[0]); toast(T('Opening your email app with {0} parents in BCC…', to.length)); };
  acts.delNews = del('announcements');

  /* ---------- admin: students ---------- */
  const studentForm = (k, cs) => `<form data-save="student" data-id="${k.id || ''}"><div class="row">${field('Full name', input('name', k.name, 'required'))}${field('Date of birth', input('dob', k.dob, 'type="date"'))}${field('Class', `<select name="classId">${opts(cs.map(c => [c.id, className(cs, c.id)]), k.classId)}</select>`)}</div>
    <div class="row">${field('Parent / carer name', input('parentName', k.parentName))}${field('Parent phone', input('parentPhone', k.parentPhone, 'type="tel"'))}${field('Parent email', input('parentEmail', k.parentEmail, 'type="email"'))}</div>
    <div class="row">${field('Emergency contact', input('emergencyName', k.emergencyName))}${field('Emergency phone', input('emergencyPhone', k.emergencyPhone, 'type="tel"'))}</div>${field('Medical notes & allergies', `<textarea name="medical">${esc(k.medical || '')}</textarea>`)}
    <button class="btn" type="submit">${T('Save student')}</button></form>`;
  views['admin:students'] = async id => {
    const ks = await kids(), cs = await classes();
    if (id) { const k = id === 'new' ? {} : ks.find(x => x.id === id); if (!k) return empty(T('Not found.'));
      let fam = ''; if (k.id) { const us = await q('users'), linked = us.filter(u => (u.childIds || []).includes(k.id)), others = us.filter(u => !linked.includes(u) && (u.role === 'parent' || u.role === 'pending')).sort((a, b) => (b.email === k.parentEmail) - (a.email === k.parentEmail) || String(a.name).localeCompare(b.name));
        const sibs = ks.filter(x => x.id !== k.id && linked.some(u => (u.childIds || []).includes(x.id)));
        fam = `<div class="card" style="margin-top:16px"><h3>${T('Parent accounts')}</h3><p class="small muted">${T('Parents who can see this child in the portal. A parent can have several children in different classes, and a child can have more than one parent account (e.g. mother and father).')}</p>
          <ul class="list">${linked.map(u => `<li class="rowx"><span><b>${esc(u.name)}</b> <span class="small muted">${esc(u.email || '')}</span></span><button class="btn sm ghost" data-act="unlinkParent" data-uid="${u.id}" data-kid="${k.id}">${T('Remove access')}</button></li>`).join('') || `<li class="muted">${T('No parent account linked yet.')}</li>`}</ul>
          ${others.length ? `<form data-save="linkParent" data-kid="${k.id}" class="chips" style="margin-top:10px"><label class="sr" for="lp">${T('Parent account')}</label><select id="lp" name="uid" style="width:auto">${others.map(u => `<option value="${u.id}">${esc(u.name)} — ${esc(u.email || '')}${u.email && u.email === k.parentEmail ? ' ✓' : ''}${u.role === 'pending' ? ' (' + T('pending') + ')' : ''}</option>`).join('')}</select><button class="btn sm" type="submit">${T('Give access')}</button></form>` : `<p class="small muted">${T('When a parent creates an account on the sign-in page it will appear here.')}</p>`}
          ${sibs.length ? `<p class="small" style="margin-top:10px"><b>${T('Brothers & sisters')}:</b> ${sibs.map(x => `<a href="#/students/${x.id}">${esc(x.name)}</a> (${esc(className(cs, x.classId))})`).join(', ')}</p>` : ''}</div>`; }
      const pr = k.id ? (await q('profiles')).find(p => p.studentId === k.id) : null;
      const det = k.id ? `<div class="card" style="margin-top:16px"><div class="rowx"><h3 style="margin:0">${T('Details from parents')}</h3>${P.profileDone(pr) ? pill('Complete', 'green') : pill(pr ? 'Incomplete' : 'Not filled in', 'red')}</div>
        <div class="chips" style="margin:8px 0">${P.profileAlerts(pr).map(a => pill(a[0] + ' ' + a[1], a[2])).join('')}</div>${P.profileView(pr)}<p class="no-print"><button class="btn sm ghost" data-act="print">🖨 ${T('Print')}</button></p></div>` : '';
      return page(k.id ? esc(k.name) : T('New student'), `<div class="card">${studentForm(k, cs)}</div>${det}${fam}<p class="rowx" style="margin-top:14px"><a href="#/students">← ${T('All students')}</a>${k.id ? `<button class="btn sm danger" data-act="delStudent" data-id="${k.id}">${T('Remove student')}</button>` : ''}</p>`); }
    const prof = await q('profiles'), pOf = k => prof.find(p => p.studentId === k.id), missing = ks.filter(k => !P.profileDone(pOf(k)));
    return page(T('Students'), (missing.length ? `<p class="note info rowx">${T('{0} students’ details have not been completed by their parents yet.', missing.length)} <button class="btn sm" data-act="profileRemind">🔔 ${T('Remind those parents')}</button></p>` : '') + recTable(ks, [['Name', k => `<a href="#/students/${k.id}"><b>${esc(k.name)}</b></a>` + P.profileAlerts(pOf(k)).map(a => ' <span title="' + esc(a[1]) + '">' + a[0] + '</span>').join('')], ['Details', k => P.profileDone(pOf(k)) ? pill('✓', 'green') : pill('Missing', 'red')], ['Class', k => esc(className(cs, k.classId))], ['Date of birth', k => fmt(k.dob)], ['Parent / carer', k => esc(k.parentName || '') + (k.parentPhone ? `<br><span class="small muted">${esc(k.parentPhone)}</span>` : '')], ['Medical', k => esc(k.medical || '')]]),
      `<a class="btn sm" href="#/students/new">＋ ${T('Add student')}</a><button class="btn sm ghost" data-act="csv">⬇ ${T('Export CSV')}</button><button class="btn sm ghost" data-act="profilesCsv">⬇ ${T('Full details (CSV)')}</button>`);
  };
  saves.student = async (d, f) => { const id = f.dataset.id || S.newId(), old = f.dataset.id ? await S.get('students', id) : null;
    const jobs = [S.set('students', id, Object.assign({ joined: old ? old.joined : today() }, d))];
    if (old && old.classId !== d.classId) for (const c of ['attendance', 'submissions', 'progress', 'messages', 'fees', 'absences']) (await S.list(c, [['studentId', '==', id]])).forEach(x => jobs.push(S.set(c, x.id, { classId: d.classId })));   // keep records visible to the new class teacher
    if (await write(Promise.all(jobs), T('Student saved'))) location.hash = '#/students'; };
  saves.linkParent = async (d, f) => { const u = await S.get('users', d.uid); await write(S.set('users', u.id, { role: u.role === 'pending' ? 'parent' : u.role, childIds: uniq((u.childIds || []).concat(f.dataset.kid)) }), T('Access given')); };
  acts.unlinkParent = async el => { const u = await S.get('users', el.dataset.uid); if (confirm(T('Remove this parent’s access to this child?'))) await write(S.set('users', u.id, { childIds: (u.childIds || []).filter(x => x !== el.dataset.kid) }), T('Access removed')); };
  acts.profileRemind = async () => { const prof = await q('profiles'), miss = (await kids()).filter(k => !P.profileDone(prof.find(p => p.studentId === k.id)));
    if (!confirm(T('Send a reminder to {0} families?', miss.length))) return;
    await write(Promise.all(miss.map(k => S.add('messages', { studentId: k.id, classId: k.classId, fromUid: P.me.uid, fromName: P.me.name + ' (' + T('School office') + ')', fromRole: 'admin', text: T('Please complete {0}’s details in the portal (Child details) — we need emergency contacts, medical information and consents to keep your child safe. Jazākum Allāhu khayran.', k.name), at: new Date().toISOString() }))), T('Reminders sent')); };
  acts.profilesCsv = async () => { const ks = await kids(), cs = await classes(), prof = await q('profiles');
    download('student-details-' + today() + '.csv', [['Student', 'Class'].concat(P.PFIELDS.map(f => f[1]), ['Last updated', 'Updated by'])].concat(ks.map(k => { const p = prof.find(x => x.studentId === k.id) || {}; return [k.name, className(cs, k.classId)].concat(P.PFIELDS.map(f => p[f[0]] || ''), [p.updatedAt ? p.updatedAt.slice(0, 10) : 'NOT COMPLETED', p.updatedBy || '']); }))); };
  acts.delStudent = el => { if (confirm(T('Remove this student? Their records stay in the database until deleted separately.'))) write(S.remove('students', el.dataset.id), T('Deleted')).then(() => { location.hash = '#/students'; }); };
  acts.csv = async () => { const ks = await kids(), cs = await classes(), cols = ['name', 'class', 'dob', 'parentName', 'parentPhone', 'parentEmail', 'emergencyName', 'emergencyPhone', 'medical', 'joined'];
    const cell = v => { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };   // quote + neutralise spreadsheet formulas
    const csv = [cols.join(',')].concat(ks.map(k => cols.map(c => cell(c === 'class' ? className(cs, k.classId) : k[c])).join(','))).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = 'alhadarah-students-' + today() + '.csv'; a.click(); };

  /* ---------- admin: classes ---------- */
  const classForm = c => `<form data-save="class" data-id="${c.id || ''}"><div class="row">${field('Class name', input('name', c.name, 'required'))}${field('Arabic name', input('nameAr', c.nameAr, 'dir="rtl"'))}${field('Ages', input('ages', c.ages))}${field('Position in lists', input('order', c.order, 'type="number" min="1" style="max-width:110px"'))}</div>
    <div class="row">${field('Teacher', input('teacher', c.teacher))}${field('Room', input('room', c.room))}${field('Online classroom link (Zoom / Meet)', input('liveUrl', c.liveUrl, 'type="url" placeholder="https://"'))}</div><button class="btn sm" type="submit">${T('Save class')}</button>
    ${c.id ? ` <button class="btn sm ghost" type="button" data-act="delClass" data-id="${c.id}">${T('Delete')}</button>` : ''}</form>`;
  views['admin:classes'] = async () => { const cs = await classes(), ks = await kids(), starter = window.ALH.starterClasses || [];
    const setup = !cs.length && starter.length ? `<div class="card" style="margin-bottom:16px;background:var(--gold-l)"><h3>${T('Set up your classes')}</h3><p>${T('Create the school’s {0} classes in one go — you can rename them, and add more classes at any time.', starter.length)}</p><p class="small muted">${starter.map(c => esc(c.name) + (c.ages ? ' (' + esc(c.ages) + ')' : '')).join(' · ')}</p><button class="btn" data-act="starterClasses">${T('Create {0} classes', starter.length)}</button></div>` : '';
    return page(T('Classes'), `<p class="muted">${T('{0} classes. Add as many as the school needs; each student belongs to one class, and brothers and sisters can be in different classes.', cs.length)}</p>` + setup + cs.map(c => `<details class="card" style="margin-bottom:12px"><summary><b>${esc(className(cs, c.id))}</b> <span class="muted small">${T('ages')} ${esc(c.ages || '')} · ${esc(c.teacher || '')} · ${ks.filter(k => k.classId === c.id).length} ${T('students')}</span></summary><div style="margin-top:12px">${classForm(c)}</div></details>`).join('') +
      `<details class="form"><summary>＋ ${T('Add a class')}</summary><div style="margin-top:12px">${classForm({})}</div></details>`); };
  saves.class = async (d, f) => { const cs = await classes(); write(S.set('classes', f.dataset.id || S.newId(), Object.assign({}, d, { order: +d.order || (Math.max(0, ...cs.map(c => +c.order || 0)) + 1), liveUrl: P.safeUrl(d.liveUrl) })), T('Class saved')); };
  acts.delClass = async el => { const n = (await kids()).filter(k => k.classId === el.dataset.id).length; if (n) return toast(T('This class still has {0} students — move them to another class first.', n)); del('classes', 'Delete this class?')(el); };
  acts.starterClasses = async () => { const st = window.ALH.starterClasses || []; await write(Promise.all(st.map((c, i) => S.add('classes', { name: c.name, nameAr: c.nameAr || '', ages: c.ages || '', order: i + 1, teacher: '', room: '', liveUrl: '' }))), T('Classes created')); };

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
    const cs = await classes(), unpaid = fees.filter(f => f.status !== 'paid'), pay = await P.paySettings();
    return page(T('Fees'), `<div class="grid g3" style="margin-bottom:16px"><div class="card center"><div class="stat">£${got.toFixed(0)}</div><span class="muted">${T('Received')}</span></div><div class="card center"><div class="stat">£${owed.toFixed(0)}</div><span class="muted">${T('Outstanding')}</span></div><div class="card center"><div class="stat">${uniq(unpaid.map(f => f.studentId)).length}</div><span class="muted">${T('Children with fees to pay')}</span>${unpaid.length ? `<button class="btn sm ghost" style="margin-top:8px" data-act="feeRemind">🔔 ${T('Send reminders')}</button>` : ''}</div></div>
      ${fees.some(f => f.claimed && f.status !== 'paid') ? `<p class="note info">${T('{0} parents have told you they paid — check and confirm below.', fees.filter(f => f.claimed && f.status !== 'paid').length)}</p>` : ''}
      <details class="form" style="margin-bottom:12px"${fees.length ? '' : ' open'}><summary>💷 ${T('Ask parents for fees (whole school or one class)')}</summary><form data-save="feeRun" style="margin-top:12px">
        <div class="row">${field('Who pays?', `<select name="audience"><option value="all">${T('Every student')}</option>${opts(cs.map(c => [c.id, className(cs, c.id)]))}</select>`)}${field('Term', input('term', '', 'required placeholder="Spring 2027"'))}${field('Due date', input('due', P.nextSession() || today(), 'type="date" required'))}</div>
        <div class="row">${field('Amount per child (£)', input('amount', '', 'type="number" min="0" step="0.01" required'))}${field('Brothers & sisters pay (£, optional)', input('sibling', '', 'type="number" min="0" step="0.01" placeholder="e.g. 150"'))}${field('Note to parents', input('note', ''))}</div>
        ${field('Payment link for this request (optional — e.g. a Stripe, SumUp or PayPal link)', input('payUrl', '', 'type="url" placeholder="https://"'))}
        <label class="check"><input type="checkbox" name="announce" checked> ${T('Also post an announcement to the parents')}</label>
        <p class="small muted">${T('Each child gets a fee on their parent’s Fees page. Children already charged for this term are skipped. Brothers and sisters are recognised by the same parent email.')}</p><button class="btn" type="submit">${T('Send fee requests')}</button></form></details>
      <details class="form" style="margin-bottom:12px"><summary>🏦 ${T('Payment details shown to parents')}</summary><form data-save="paySettings" style="margin-top:12px">
        <div class="row">${field('Account name', input('accountName', pay.accountName))}${field('Sort code', input('sortCode', pay.sortCode))}${field('Account number', input('accountNumber', pay.accountNumber))}</div>
        <div class="row">${field('Reference parents should use', input('reference', pay.reference))}${field('Online payment link (Stripe, SumUp, PayPal…)', input('payUrl', pay.payUrl, 'type="url" placeholder="https://"'))}</div>${field('Note', input('note', pay.note))}
        <p class="small muted">${T('Parents see a “Pay now” button on every unpaid fee. A link set on a fee request is used for those fees; otherwise this link is used.')}</p><button class="btn sm" type="submit">${T('Save payment details')}</button></form></details>
      <details class="form"><summary>＋ ${T('Add a fee')}</summary><form data-save="fee" style="margin-top:12px"><div class="row">${field('Student', `<select name="studentId" required>${opts(ks.map(k => [k.id, k.name]))}</select>`)}${field('Term', input('term', '', 'required placeholder="Spring 2027"'))}${field('Amount (£)', input('amount', '', 'type="number" min="0" step="0.01" required'))}${field('Due date', input('due', today(), 'type="date"'))}</div>${field('Note', input('note', ''))}<button class="btn" type="submit">${T('Add fee')}</button></form></details>
      ${recTable(fees, [['Student', f => esc(nm(f.studentId))], ['Term', f => esc(f.term)], ['Amount', f => '£' + (+f.amount).toFixed(2)], ['Paid', f => '£' + (+f.paid || 0).toFixed(2)], ['Status', f => pill(f.status, f.status === 'paid' ? 'green' : f.status === 'due' ? 'red' : 'amber') + (f.claimed && f.status !== 'paid' ? `<br>${pill('Parent says paid', 'gold')}<br><span class="small">${fmt(f.claimed)}: ${esc(f.claimNote || '')}</span><br><button class="btn sm" data-act="confirmPaid" data-id="${f.id}">${T('Confirm paid')}</button>` : '')],
        ['', f => `<form data-save="pay" data-id="${f.id}" style="display:flex;gap:6px;min-width:190px"><input name="paid" type="number" min="0" step="0.01" value="${+f.paid || 0}" aria-label="${T('Paid')}" style="width:90px"><button class="btn sm" type="submit">${T('Update')}</button></form>`], ['', f => `<button class="btn sm ghost" data-act="delFee" data-id="${f.id}">${T('Delete')}</button>`]])}`); };
  const feeStatus = (amount, paid) => paid >= amount ? 'paid' : paid > 0 ? 'part-paid' : 'due';
  saves.fee = async d => { const k = (await kids()).find(x => x.id === d.studentId); await write(S.add('fees', { studentId: k.id, classId: k.classId, term: d.term, amount: +d.amount, paid: 0, due: d.due, status: 'due', note: d.note }), T('Fee added')); };
  saves.pay = async (d, f) => { const fee = await S.get('fees', f.dataset.id); await write(S.set('fees', fee.id, { paid: +d.paid || 0, status: feeStatus(+fee.amount, +d.paid || 0) })); };
  acts.delFee = del('fees');
  saves.paySettings = d => write(S.set('settings', 'payment', { accountName: d.accountName, sortCode: d.sortCode, accountNumber: d.accountNumber, reference: d.reference, payUrl: P.safeUrl(d.payUrl), note: d.note }), T('Payment details saved'));
  acts.confirmPaid = async el => { const f = await S.get('fees', el.dataset.id); await write(S.set('fees', f.id, { paid: +f.amount, status: 'paid' }), T('Marked as paid')); };
  saves.feeRun = async d => { const ks = (await kids()).filter(k => d.audience === 'all' || k.classId === d.audience), have = (await q('fees')).filter(f => f.term === d.term), seen = {}, jobs = [];
    ks.slice().sort(by('dob')).forEach(k => { if (have.some(f => f.studentId === k.id)) return; const fam = String(k.parentEmail || k.parentName || k.id).toLowerCase(), sib = seen[fam]; seen[fam] = 1;
      const amt = sib && d.sibling !== '' ? +d.sibling : +d.amount; jobs.push(S.add('fees', { payUrl: P.safeUrl(d.payUrl), studentId: k.id, classId: k.classId, term: d.term, amount: amt, paid: 0, due: d.due, status: amt > 0 ? 'due' : 'paid', note: d.note || (sib && d.sibling !== '' ? T('Sibling rate') : ''), createdAt: today() })); });
    if (!jobs.length) return toast(T('Every child in this group already has a fee for {0}.', d.term));
    if (d.announce) { const cs = await classes(); jobs.push(S.add('announcements', { title: T('Fees for {0}', d.term), body: T('Fees for {0} are now due by {1}. Please see the Fees page in the portal for the amount for each child and how to pay. If fees are a difficulty, please speak to the office in confidence.', d.term, fmt(d.due)), audience: d.audience, important: true, date: today(), author: P.me.name })); }
    await write(Promise.all(jobs), T('{0} fee requests sent', jobs.length - (d.announce ? 1 : 0))); };
  acts.feeRemind = async () => { const fees = (await q('fees')).filter(f => f.status !== 'paid'), ks = await kids(), by = {};
    fees.forEach(f => { (by[f.studentId] = by[f.studentId] || []).push(f); });
    const jobs = Object.keys(by).map(sid => { const k = ks.find(x => x.id === sid); if (!k) return null; const left = by[sid].reduce((n, f) => n + Math.max(0, +f.amount - (+f.paid || 0)), 0);
      return S.add('messages', { studentId: k.id, classId: k.classId, fromUid: P.me.uid, fromName: P.me.name + ' (' + T('School office') + ')', fromRole: 'admin', text: T('Friendly reminder: £{0} is still to pay for {1} ({2}). Payment details are on the Fees page. If you have already paid, please tap “I have paid” there. Jazākum Allāhu khayran.', left.toFixed(2), k.name, by[sid].map(f => f.term).join(', ')), at: new Date().toISOString() }); }).filter(Boolean);
    if (confirm(T('Send a polite reminder message to {0} families?', jobs.length))) await write(Promise.all(jobs), T('Reminders sent')); };

  /* ---------- admin: accounts ---------- */
  views['admin:people'] = async id => { const us = (await q('users')).sort(by('name')), ks = await kids(), cs = await classes();
    if (id) { const u = us.find(x => x.id === id); if (!u) return empty(T('Not found.'));
      return page(esc(u.name), `<div class="card"><p class="muted">${esc(u.email || '')}</p><form data-save="user" data-id="${u.id}">${field('Role', `<select name="role">${opts([['pending', 'Waiting (no access)'], ['parent', 'Parent'], ['teacher', 'Teacher'], ['admin', 'School office (admin)']], u.role === 'pending' ? 'parent' : u.role)}</select>`)}
        <fieldset><legend>${T('Children (for a parent)')}</legend>${(() => { const match = k => u.email && k.parentEmail && k.parentEmail.toLowerCase() === u.email.toLowerCase(), box = k => `<label class="check"><input type="checkbox" name="child_${k.id}"${(u.childIds || []).includes(k.id) || (u.role === 'pending' && match(k)) ? ' checked' : ''}> ${esc(k.name)}${match(k) ? ' ' + pill('email matches', 'green') : ''}</label>`;
          const sug = ks.filter(match); return (sug.length ? `<p class="small"><b>${T('Suggested — the parent email on these students matches this account:')}</b></p><div class="row" style="margin-bottom:12px">${sug.map(box).join('')}</div>` : '') +
            cs.map(c => { const inC = ks.filter(k => k.classId === c.id && !match(k)); return inC.length ? `<details${inC.some(k => (u.childIds || []).includes(k.id)) ? ' open' : ''}><summary>${esc(className(cs, c.id))} <span class="small muted">(${inC.length})</span></summary><div class="row" style="margin-top:8px">${inC.map(box).join('')}</div></details>` : ''; }).join(''); })()}</fieldset>
        <fieldset><legend>${T('Classes (for a teacher)')}</legend><div class="row">${cs.map(c => `<label class="check"><input type="checkbox" name="class_${c.id}"${(u.classIds || []).includes(c.id) ? ' checked' : ''}> ${esc(className(cs, c.id))}</label>`).join('')}</div></fieldset>
        <button class="btn" type="submit">${T('Save account')}</button></form></div><p style="margin-top:14px"><a href="#/people">← ${T('All accounts')}</a></p>`); }
    return page(T('Accounts'), `<p class="note info">${S.mode === 'live' ? T('People create their own account on the sign-in page. Open the account here to give it a role and link children or classes.') : T('In the live portal, parents create their own account and you activate it here. These are the three demo accounts.')}</p>
      ${recTable(us, [['Name', u => `<a href="#/people/${u.id}"><b>${esc(u.name)}</b></a>`], ['Email', u => esc(u.email || '')], ['Role', u => pill(u.role, u.role === 'pending' ? 'amber' : u.role === 'admin' ? 'gold' : '')], ['Linked to', u => esc(u.role === 'teacher' ? (u.classIds || []).map(c => className(cs, c)).join(', ') : (u.childIds || []).map(c => (ks.find(k => k.id === c) || {}).name).filter(Boolean).join(', '))]])}`); };
  saves.user = async (d, f) => { const pick = p => Object.keys(d).filter(k => k.startsWith(p)).map(k => k.slice(p.length));
    if (f.dataset.id === P.me.uid && d.role !== 'admin') return toast(T('You cannot remove your own admin access.'));
    if (await write(S.set('users', f.dataset.id, { role: d.role, childIds: pick('child_'), classIds: pick('class_') }), T('Account saved'))) location.hash = '#/people'; };
  /* ---------- attendance sheet (whole term at a glance) ---------- */
  const TERMS = [['all', 'Whole year', CAL.study[0], CAL.study[CAL.study.length - 1]], ['autumn', 'Autumn term', '2026-09-01', '2026-12-31'], ['spring', 'Spring term', '2027-01-01', '2027-04-10'], ['summer', 'Summer term', '2027-04-11', '2027-08-31']];
  sel.term = 'all';
  acts.setTerm = el => { sel.term = el.value; P.render(); };
  const MARK = { present: '✓', late: 'L', absent: '✗', authorised: 'A' }, MCOL = { present: 'var(--green-l)', late: 'var(--amber-l)', absent: 'var(--red-l)', authorised: 'var(--purple-l)' };
  async function sheetData() { const term = TERMS.find(t => t[0] === sel.term) || TERMS[0], dates = CAL.study.filter(d => d >= term[2] && d <= term[3] && d <= today());
    const ks = (await kids()).filter(k => k.classId === sel.classId), att = (await scoped('attendance')).filter(a => a.classId === sel.classId || ks.some(k => k.id === a.studentId));
    const cell = (k, d) => att.find(a => a.studentId === k.id && a.date === d);
    const rows = ks.map(k => { const cs = dates.map(d => cell(k, d)), taken = cs.filter(Boolean), pres = taken.filter(a => a.status === 'present' || a.status === 'late').length; return { k, cs, pct: taken.length ? Math.round(pres / taken.length * 100) : null, abs: taken.filter(a => a.status === 'absent').length }; });
    return { term, dates, rows }; }
  views['staff:sheet'] = async () => {
    const cs = await pickClass(); if (!cs.length) return page(T('Attendance sheet'), empty(T('No class has been assigned to you yet.')));
    const { dates, rows } = await sheetData(), short = d => fmt(d).replace(/ 20\d\d$/, '');
    return page(T('Attendance sheet'), `<div class="chips no-print" style="margin-bottom:14px">${classSelect(cs)}<select data-change="setTerm" aria-label="${T('Term')}" style="width:auto">${opts(TERMS.map(t => [t[0], t[1]]), sel.term)}</select></div>
      <p class="small muted">${Object.keys(MARK).map(k => `<span style="background:${MCOL[k]};padding:0 .4em;border-radius:4px">${MARK[k]}</span> ${T(k)}`).join(' · ')} · ${T('Click a date to edit that register.')}</p>
      ${rows.length && dates.length ? `<div class="scroll"><table class="data" style="font-size:.82rem"><thead><tr><th>${T('Student')}</th>${dates.map(d => `<th style="text-align:center"><a href="#/register" data-act="openReg" data-d="${d}">${short(d)}</a></th>`).join('')}<th>%</th><th>${T('Absences')}</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td style="white-space:nowrap"><b>${esc(r.k.name)}</b></td>${r.cs.map(a => `<td style="text-align:center;background:${a ? MCOL[a.status] : 'transparent'}" title="${a ? esc(T(a.status) + (a.note ? ' — ' + a.note : '')) : ''}">${a ? MARK[a.status] : '·'}</td>`).join('')}<td><b style="color:${r.pct != null && r.pct < 80 ? 'var(--red)' : 'inherit'}">${r.pct == null ? '–' : r.pct + '%'}</b></td><td>${r.abs}</td></tr>`).join('')}</tbody></table></div>` : empty(T('No registers yet.'))}
      <p class="small muted" style="margin-top:10px">${T('Below 80% is shown in red so the school can follow up with the family.')}</p>`,
      `<button class="btn sm ghost" data-act="print">🖨 ${T('Print')}</button><button class="btn sm ghost" data-act="sheetCsv">⬇ ${T('Export CSV')}</button>`);
  };
  acts.openReg = el => { sel.date = el.dataset.d; };
  const csvCell = v => { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
  const download = (name, rows) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = name; a.click(); };
  acts.sheetCsv = async () => { const { dates, rows } = await sheetData(), cs = await classes();
    download('attendance-' + className(cs, sel.classId) + '-' + today() + '.csv', [['Student', ...dates, 'Attendance %', 'Absences']].concat(rows.map(r => [r.k.name, ...r.cs.map(a => a ? a.status : ''), r.pct == null ? '' : r.pct, r.abs]))); };

  /* ---------- gradebook: one assessment, the whole class at once ---------- */
  views['staff:grades'] = async () => {
    const cs = await pickClass(); if (!cs.length) return page(T('Gradebook'), empty(T('No class has been assigned to you yet.')));
    const ks = (await kids()).filter(k => k.classId === sel.classId), prog = (await scoped('progress')).filter(p => p.type === 'assessment' && ks.some(k => k.id === p.studentId));
    const cols = []; prog.forEach(p => { const key = p.gradeId || (p.date + '|' + p.subject + '|' + p.title); if (!cols.find(c => c.key === key)) cols.push({ key, title: p.title, subject: p.subject, date: p.date, outOf: p.outOf }); }); cols.sort(by('date'));
    const val = (k, c) => prog.find(p => p.studentId === k.id && (p.gradeId || (p.date + '|' + p.subject + '|' + p.title)) === c.key);
    const avg = k => { const xs = cols.map(c => val(k, c)).filter(p => p && p.outOf); return xs.length ? Math.round(xs.reduce((n, p) => n + p.score / p.outOf, 0) / xs.length * 100) : null; };
    return page(T('Gradebook'), `<div class="chips no-print" style="margin-bottom:14px">${classSelect(cs)}</div>
      <details class="form" open><summary>＋ ${T('Enter marks for a new assessment')}</summary><form data-save="grades" style="margin-top:12px">
        <div class="row">${field('Title', input('title', '', 'required placeholder="e.g. Reading test 1"'))}${field('Subject', `<select name="subject">${opts(SUBJECTS)}</select>`)}${field('Marked out of', input('outOf', 10, 'type="number" min="1" required'))}${field('Date', `<select name="date">${opts(CAL.study.filter(d => d <= (P.nextSession() || today())).reverse().map(d => [d, fmt(d)]))}</select>`)}</div>
        ${ks.length ? `<div class="scroll"><table class="data"><thead><tr><th>${T('Student')}</th><th>${T('Mark')}</th><th>${T('Comment for parents (optional)')}</th></tr></thead><tbody>${ks.map(k => `<tr><td><b>${esc(k.name)}</b></td><td style="width:110px"><input name="m_${k.id}" type="number" min="0" step="0.5" aria-label="${T('Mark')} ${esc(k.name)}"></td><td><input name="c_${k.id}" aria-label="${T('Comment')}"></td></tr>`).join('')}</tbody></table></div>
        <p class="small muted">${T('Leave a mark empty if the student was absent. Marks appear straight away in each parent’s Progress page.')}</p><button class="btn" type="submit">${T('Save marks')}</button>` : empty(T('No students in this class yet.'))}</form></details>
      <h2 style="font-size:1.2rem;margin-top:20px">${T('Marks so far')}</h2>
      ${cols.length ? `<div class="scroll"><table class="data"><thead><tr><th>${T('Student')}</th>${cols.map(c => `<th title="${esc(T(c.subject))} · ${fmt(c.date)}">${esc(c.title)}<br><span class="small">/${c.outOf || ''}</span></th>`).join('')}<th>${T('Average')}</th></tr></thead><tbody>
        ${ks.map(k => `<tr><td><b>${esc(k.name)}</b></td>${cols.map(c => { const p = val(k, c); return `<td>${p ? esc(p.score) : '<span class="muted">—</span>'}</td>`; }).join('')}<td><b>${avg(k) == null ? '–' : avg(k) + '%'}</b></td></tr>`).join('')}</tbody></table></div>` : empty(T('No marks entered yet.'))}`,
      cols.length ? `<button class="btn sm ghost" data-act="gradesCsv">⬇ ${T('Export CSV')}</button>` : '');
  };
  saves.grades = async d => { const ks = (await kids()).filter(k => k.classId === sel.classId), gid = S.newId(), jobs = [];
    ks.forEach(k => { const m = d['m_' + k.id]; if (m === '' || m == null) return; jobs.push(S.add('progress', { studentId: k.id, classId: k.classId, type: 'assessment', subject: d.subject, title: d.title, score: +m, outOf: +d.outOf, note: d['c_' + k.id] || '', date: d.date, gradeId: gid, by: P.me.name })); });
    if (!jobs.length) return toast(T('Enter at least one mark.')); await write(Promise.all(jobs), T('{0} marks saved', jobs.length)); };
  acts.gradesCsv = async () => { const ks = (await kids()).filter(k => k.classId === sel.classId), cs = await classes(), prog = (await scoped('progress')).filter(p => p.type === 'assessment' && ks.some(k => k.id === p.studentId)).sort(by('date'));
    download('marks-' + className(cs, sel.classId) + '-' + today() + '.csv', [['Student', 'Date', 'Subject', 'Assessment', 'Mark', 'Out of', 'Comment']].concat(prog.map(p => [(ks.find(k => k.id === p.studentId) || {}).name, p.date, p.subject, p.title, p.score, p.outOf, p.note]))); };

  /* ---------- reading clubs (staff side) ---------- */
  const clubForm = (c, cs) => `<form data-save="club" data-id="${c.id || ''}"><div class="row">${field('Club name', input('name', c.name, 'required'))}${field('Arabic name', input('nameAr', c.nameAr, 'dir="rtl"'))}${field('Club leader', input('leader', c.leader))}</div>
    ${field('Description', `<textarea name="description">${esc(c.description || '')}</textarea>`)}<fieldset><legend>${T('Which classes are in this club?')}</legend><div class="row">${cs.map(x => `<label class="check"><input type="checkbox" name="cls_${x.id}"${(c.classIds || []).includes(x.id) ? ' checked' : ''}> ${esc(className(cs, x.id))}</label>`).join('')}</div></fieldset>
    <button class="btn sm" type="submit">${T('Save club')}</button>${c.id ? ` <button class="btn sm ghost" type="button" data-act="delClub" data-id="${c.id}">${T('Delete')}</button>` : ''}</form>`;
  const canUpload = canFiles;
  const bookForm = (b, cl) => `<form data-save="book" data-id="${b.id || ''}"><div class="row">${field('Club', `<select name="clubId">${opts(cl.map(c => [c.id, c.name]), b.clubId)}</select>`)}${field('Title', input('title', b.title, 'required'))}${field('Author', input('author', b.author))}</div>
    <div class="row">${field('Language', `<select name="language">${opts(['English', 'Arabic', 'Both'], b.language)}</select>`)}${field('Level', input('level', b.level, 'placeholder="Starter, Level 1…"'))}${field('Cover emoji', input('emoji', b.emoji || '📘', 'maxlength="4" style="max-width:90px"'))}${field('Cover colour', `<input name="color" type="color" value="${esc(/^#[0-9a-f]{6}$/i.test(b.color || '') ? b.color : '#efe9f6')}" style="height:42px">`)}</div>
    ${field('Short description', input('description', b.description))}
    <fieldset><legend>${T('The book itself — choose one or more')}</legend>
      ${canUpload() ? field('Upload a file (PDF or EPUB, up to 30 MB)', `<input name="file" type="file" accept=".pdf,.epub,application/pdf,application/epub+zip">${S.mode === 'demo' ? `<span class="small muted">${T('Demo: files up to 1.5 MB are kept in this browser only.')}</span>` : ''}${b.filePath ? `<span class="small muted">${T('A file is already uploaded; choose a new one to replace it.')}</span>` : ''}`) : `<p class="small note info">${S.mode === 'live' ? T('To upload PDF files, add storageBucket to the Firebase settings in config.js (see SETUP.md). Meanwhile you can paste a link.') : T('Uploading PDF / EPUB files works in the live portal. In the demo, paste a link or type the story.')}</p>`}
      ${field('…or a link (Google Drive, a website, a PDF)', input('url', b.url, 'type="url" placeholder="https://"'))}
      ${field('…or type a short story — leave an empty line between pages', `<textarea name="pages" style="min-height:160px" dir="auto">${esc((b.pages || []).join('\n\n'))}</textarea>`)}</fieldset>
    <p class="small muted">${T('Only add books the school has the right to share: its own stories, public-domain books, or books it has a licence for.')}</p>
    <button class="btn" type="submit">${T('Save book')}</button></form>`;
  views['staff:clubs'] = async id => {
    const cs = await classes(), cl = await P.clubs(), books = await scoped('books'), ks = await kids(), rd = await scoped('reading');
    if (id === 'new-book' || (id && books.find(b => b.id === id))) { const b = books.find(x => x.id === id) || {}; if (!cl.length) return page(T('Reading clubs'), empty(T('Create a club first.')));
      return page(b.id ? T('Edit book') : T('Add a book'), `<div class="card">${bookForm(b, cl)}</div><p class="rowx" style="margin-top:14px"><a href="#/clubs">← ${T('Reading clubs')}</a>${b.id ? `<button class="btn sm danger" data-act="delBook" data-id="${b.id}">${T('Delete book')}</button>` : ''}</p>`); }
    const mine = admin() ? cl : cl.filter(c => (c.classIds || []).some(x => (P.me.classIds || []).includes(x)));
    const logRows = rd.filter(r => ks.some(k => k.id === r.studentId)).sort(by('date', true)).slice(0, 40), bk = id => books.find(b => b.id === id) || {};
    return page(T('Reading clubs'), (mine.map(c => { const bs = books.filter(b => b.clubId === c.id);
        return `<div class="card" style="margin-bottom:16px"><div class="rowx"><h2 style="font-size:1.25rem;margin:0">${esc(c.name)} <span class="ar small muted">${esc(c.nameAr || '')}</span></h2><span class="small muted">${(c.classIds || []).map(x => esc(className(cs, x))).join(' · ')}</span></div>
          <p class="muted small">${esc(c.description || '')}${c.leader ? ' — ' + esc(c.leader) : ''}</p>
          <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">${bs.map(b => `<div>${P.bookCard(b, null).replace(/<div style="margin-top:6px">.*?<\/div><\/a>$/, '</a>')}<p class="small center" style="margin:6px 0 0"><a href="#/clubs/${b.id}">${T('Edit')}</a> · ${rd.filter(r => r.bookId === b.id && r.status === 'finished').length} ${T('finished')}</p></div>`).join('') || empty(T('No books yet.'))}</div>
          ${admin() ? `<details style="margin-top:12px"><summary>${T('Edit club')}</summary><div style="margin-top:10px">${clubForm(c, cs)}</div></details>` : ''}</div>`; }).join('') || empty(T('No reading clubs yet.'))) +
      (admin() ? `<details class="form" style="margin-bottom:16px"><summary>＋ ${T('Create a reading club')}</summary><div style="margin-top:12px">${clubForm({}, cs)}</div></details>` : '') +
      `<div class="card"><h3>${T('What my students are reading')}</h3>${recTable(logRows, [['Date', r => fmt(r.date)], ['Student', r => esc((ks.find(k => k.id === r.studentId) || {}).name)], ['Book', r => esc(bk(r.bookId).title || '—')], ['Status', r => P.readState(r, bk(r.bookId))], ['Rating', r => r.rating ? `<span style="color:var(--gold)">${P.stars(r.rating)}</span>` : ''], ['Review', r => esc(r.review || '')]])}</div>`,
      cl.length ? `<a class="btn sm" href="#/clubs/new-book">＋ ${T('Add a book')}</a>` : '');
  };
  saves.club = (d, f) => write(S.set('clubs', f.dataset.id || S.newId(), { name: d.name, nameAr: d.nameAr || '', leader: d.leader || '', description: d.description || '', classIds: Object.keys(d).filter(k => k.startsWith('cls_')).map(k => k.slice(4)) }), T('Club saved'));
  acts.delClub = async el => { if ((await scoped('books')).some(b => b.clubId === el.dataset.id)) return toast(T('Move or delete this club’s books first.')); del('clubs', 'Delete this club?')(el); };
  saves.book = async (d, f) => { const id = f.dataset.id || S.newId(), old = f.dataset.id ? await S.get('books', id) : null, file = f.querySelector('[name=file]') && f.querySelector('[name=file]').files[0];
    const doc = { clubId: d.clubId, title: d.title, author: d.author || '', language: d.language, level: d.level || '', emoji: d.emoji || '📘', color: d.color, description: d.description || '', url: P.safeUrl(d.url),
      pages: String(d.pages || '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean), filePath: old ? old.filePath || '' : '', addedBy: old ? old.addedBy : P.me.name, addedAt: old ? old.addedAt : today() };
    if (file) { if (file.size > 30 * 1024 * 1024) return toast(T('That file is larger than 30 MB.')); toast(T('Uploading…')); try { doc.filePath = await S.upload('books/' + id + '/' + file.name.replace(/[^\w.\- ]+/g, '_'), file); } catch (e) { console.error(e); return toast(e.message === 'demo-size' ? T('In the demo, files must be under 1.5 MB.') : T('Upload failed — please try again.')); } }
    if (!doc.pages.length && !doc.url && !doc.filePath) return toast(T('Add a file, a link or the story text.'));
    if (await write(S.set('books', id, doc), T('Book saved'))) location.hash = '#/clubs'; };
  acts.delBook = el => { if (confirm(T('Delete this book? Reading records stay.'))) write(S.remove('books', el.dataset.id), T('Deleted')).then(() => { location.hash = '#/clubs'; }); };
  /* ---------- forms to parents (consent, trips, surveys) ---------- */
  const TEMPLATES = {
    trip: ['Trip consent', 'We are planning a trip. Please tell us whether your child may come.', 'May your child take part?: Yes / No\nEmergency contact number on the day\nAnything we should know (medical, dietary)? (optional)'],
    photo: ['Photo consent', 'We sometimes take photos of school activities.', 'May we take photos of your child for internal school use?: Yes / No\nMay we use them on our website or social media (no names)?: Yes / No'],
    survey: ['Parent survey', 'Please help us improve the school — it takes two minutes.', 'How happy are you with the school overall?: Very happy / Happy / Not sure / Unhappy\nWhat does your child enjoy most? (optional)\nWhat could we do better? (optional)'],
    medical: ['Medical & contact update', 'Please check that our records for your child are up to date.', 'Any medical conditions or allergies?\nMedication your child takes (optional)\nBest phone number for emergencies']
  };
  const OPT = /\s*\(optional\)\s*$/i;
  const parseQs = txt => String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => { const required = !OPT.test(l); l = l.replace(OPT, ''); const i = l.indexOf(':');
    return Object.assign(i > 0 && l.slice(i + 1).includes('/') ? { q: l.slice(0, i).trim(), choices: l.slice(i + 1).split('/').map(c => c.trim()).filter(Boolean) } : { q: l, choices: [] }, { required }); });
  const unparseQs = qs => (qs || []).map(x => x.q + (x.choices && x.choices.length ? ': ' + x.choices.join(' / ') : '') + (x.required === false ? ' (optional)' : '')).join('\n');
  sel.tpl = '';
  acts.formTpl = el => { sel.tpl = el.dataset.t; P.render(); };
  const formForm = (f, cs) => `<form data-save="form" data-id="${f.id || ''}"><div class="row">${field('Title', input('title', f.title, 'required'))}${field('Who is it for?', `<select name="audience"><option value="all">${T('Whole school')}</option>${opts(cs.map(c => [c.id, className(cs, c.id)]), f.audience)}</select>`)}${field('Reply by', input('due', f.due, 'type="date"'))}</div>
    ${field('Introduction for parents', `<textarea name="intro">${esc(f.intro || '')}</textarea>`)}
    ${field('Questions — one per line. For a choice, add a colon and the options separated by /. End a question with (optional) if it may be left blank.', `<textarea name="questions" required style="min-height:130px" placeholder="${esc('May your child take part?: Yes / No\nAny allergies?')}">${esc(unparseQs(f.questions))}</textarea>`)}
    <label class="check"><input type="checkbox" name="sign"${f.sign !== false ? ' checked' : ''}> ${T('Parent must sign (type their full name)')}</label>
    <button class="btn" type="submit">${f.id ? T('Save changes') : T('Send to parents')}</button></form>`;
  views['staff:forms'] = async id => {
    const cs = await classes(), ks = await kids(), fs = (await q('forms')).sort(by('date', true)), rs = await q('formResponses'), forKids = f => ks.filter(k => f.audience === 'all' || k.classId === f.audience);
    if (id) { const f = fs.find(x => x.id === id); if (!f) return empty(T('Not found.')); const who = forKids(f), got = rs.filter(r => r.formId === f.id), miss = who.filter(k => !got.find(r => r.studentId === k.id));
      return page(esc(f.title), `<p>${f.status === 'open' ? pill('Open', 'green') : pill('Closed')} · ${f.audience === 'all' ? T('Whole school') : esc(className(cs, f.audience))}${f.due ? ' · ' + T('Reply by') + ' ' + fmt(f.due) : ''} · <b>${got.length}/${who.length}</b> ${T('replied')}</p>
        ${miss.length ? `<div class="card" style="margin-bottom:16px;background:var(--amber-l)"><b>${T('Not replied yet')} (${miss.length}):</b> <span class="small">${miss.map(k => esc(k.name) + ' (' + esc(className(cs, k.classId)) + ')').join(', ')}</span>${f.status === 'open' ? `<p style="margin:.6em 0 0"><button class="btn sm" data-act="formRemind" data-id="${f.id}">🔔 ${T('Send a reminder to these families')}</button></p>` : ''}</div>` : ''}
        ${got.length ? `<div class="scroll"><table class="data"><thead><tr><th>${T('Student')}</th>${(f.questions || []).map(x => `<th>${esc(x.q)}</th>`).join('')}${f.sign ? `<th>${T('Signed')}</th>` : ''}<th>${T('Date')}</th></tr></thead><tbody>${got.map(r => `<tr><td><b>${esc((ks.find(k => k.id === r.studentId) || {}).name || '—')}</b></td>${(f.questions || []).map((x, i) => `<td>${esc((r.answers || [])[i] || '')}</td>`).join('')}${f.sign ? `<td>${esc(r.signedName || '')}</td>` : ''}<td class="small">${fmt(r.at)}</td></tr>`).join('')}</tbody></table></div>` : empty(T('No replies yet.'))}
        <details class="form" style="margin-top:16px"><summary>✎ ${T('Edit form')}</summary><div style="margin-top:12px">${formForm(f, cs)}</div></details>
        <p class="rowx" style="margin-top:14px"><a href="#/forms">← ${T('All forms')}</a><span class="chips"><button class="btn sm ghost" data-act="formCsv" data-id="${f.id}">⬇ ${T('Export CSV')}</button><button class="btn sm ghost" data-act="formToggle" data-id="${f.id}">${f.status === 'open' ? T('Close form') : T('Reopen form')}</button><button class="btn sm danger" data-act="delForm" data-id="${f.id}">${T('Delete')}</button></span></p>`); }
    const t = TEMPLATES[sel.tpl], start = t ? { title: T(t[0]), intro: T(t[1]), questions: parseQs(t[2]), sign: true } : { sign: true };
    return page(T('Forms'), `<p class="muted">${T('Send consent forms, trip slips, medical updates and surveys. Parents fill them in on their phone, one reply per child, and you see every answer here.')}</p>
      <details class="form"${sel.tpl || !fs.length ? ' open' : ''}><summary>＋ ${T('New form')}</summary><div style="margin-top:12px"><p class="chips small">${T('Start from:')} ${Object.keys(TEMPLATES).map(k => `<button class="btn sm ghost" type="button" data-act="formTpl" data-t="${k}">${T(TEMPLATES[k][0])}</button>`).join('')}<button class="btn sm ghost" type="button" data-act="formTpl" data-t="">${T('Blank')}</button></p>${formForm(start, cs)}</div></details>
      ${recTable(fs, [['Date', f => fmt(f.date)], ['Form', f => `<a href="#/forms/${f.id}"><b>${esc(f.title)}</b></a>`], ['For', f => f.audience === 'all' ? T('Whole school') : esc(className(cs, f.audience))], ['Replies', f => `${rs.filter(r => r.formId === f.id).length}/${forKids(f).length}`], ['Status', f => f.status === 'open' ? pill('Open', 'green') : pill('Closed')], ['', f => `<a class="btn sm" href="#/forms/${f.id}">${T('See replies')}</a>`]])}`);
  };
  saves.form = async (d, el) => { const qs = parseQs(d.questions); if (!qs.length) return toast(T('Add at least one question.'));
    const doc = { title: d.title, intro: d.intro || '', audience: d.audience, due: d.due || '', questions: qs, sign: !!d.sign };
    if (el.dataset.id) return write(S.set('forms', el.dataset.id, doc), T('Saved'));
    sel.tpl = ''; const id = S.newId(); if (await write(S.set('forms', id, Object.assign(doc, { status: 'open', date: today(), author: P.me.name })), T('Form sent to parents'))) location.hash = '#/forms/' + id; };
  acts.formToggle = async el => { const f = await S.get('forms', el.dataset.id); await write(S.set('forms', f.id, { status: f.status === 'open' ? 'closed' : 'open' })); };
  acts.delForm = el => { if (confirm(T('Delete this form and all its replies?'))) write(Promise.all([S.remove('forms', el.dataset.id)].concat([])), T('Deleted')).then(async () => { for (const r of (await q('formResponses')).filter(r => r.formId === el.dataset.id)) await S.remove('formResponses', r.id); location.hash = '#/forms'; }); };
  acts.formRemind = async el => { const f = await S.get('forms', el.dataset.id), ks = (await kids()).filter(k => f.audience === 'all' || k.classId === f.audience), rs = (await q('formResponses')).filter(r => r.formId === f.id), miss = ks.filter(k => !rs.find(r => r.studentId === k.id));
    if (!confirm(T('Send a reminder to {0} families?', miss.length))) return;
    await write(Promise.all(miss.map(k => S.add('messages', { studentId: k.id, classId: k.classId, fromUid: P.me.uid, fromName: P.me.name + ' (' + T('School office') + ')', fromRole: 'admin', text: T('Reminder: please complete the form “{0}” for {1} — open Forms in the portal.', f.title, k.name) + (f.due ? ' ' + T('Please reply by {0}', fmt(f.due)) + '.' : ''), at: new Date().toISOString() }))), T('Reminders sent')); };
  acts.formCsv = async el => { const f = await S.get('forms', el.dataset.id), ks = await kids(), cs = await classes(), rs = (await q('formResponses')).filter(r => r.formId === f.id);
    download(String(f.title).replace(/[^\w ]+/g, '') + '.csv', [['Student', 'Class'].concat((f.questions || []).map(x => x.q), ['Signed', 'Parent account', 'Date'])].concat(ks.filter(k => f.audience === 'all' || k.classId === f.audience).map(k => { const r = rs.find(x => x.studentId === k.id) || {}; return [k.name, className(cs, k.classId)].concat((f.questions || []).map((x, i) => (r.answers || [])[i] || ''), [r.signedName || '', r.byName || '', r.at ? r.at.slice(0, 10) : 'NOT REPLIED']); }))); };
})();
