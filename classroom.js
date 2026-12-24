// Classrooms: a private room for each student with homework, lessons, notes and a chat with the teacher.
// Students open theirs from Home or the Classroom tab. Teachers open all of them in Admin > Classrooms.
// Data: Supabase (supabase/update-6.0.sql). Without a database there is an example classroom in this browser.
// A student's message is also emailed to the teacher by api/notify.js.
window.Classroom = (() => {
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const KIND = {homework: ['Homework', 'work'], classwork: ['Classwork', 'work'], lesson: ['Lesson', 'lesson'], notes: ['Class notes', 'notes'], notice: ['Notice', 'notice'], report: ['Progress note', 'report'], board: ['Board work', 'board']};
const SHOW = [['', 'Everything'], ['work', 'Homework'], ['lesson', 'Lessons'], ['board', 'Board work'], ['notes', 'Class notes'], ['report', 'Progress']];
const MB = 10; // largest file
const isWork = i => KIND[i.kind]?.[1] === 'work';
const start = i => Date.parse(i.due), end = i => start(i) + (i.minutes || 60) * 6e4;
let Z = window.Cal.guess(); // the time zone of the person who is looking
const when = (t, zone) => window.Cal.when(t, Z, zone), clock = t => window.Cal.clock(t, Z);
const dayOf = t => { const k = x => window.Cal.dayOf(x, Z), d = k(t); return d === k(Date.now()) ? 'Today' : d === k(Date.now() - 864e5) ? 'Yesterday' : new Date(t).toLocaleDateString(undefined, {weekday: 'long', month: 'long', day: 'numeric', timeZone: Z}); };
// Typed text: formulas between dollar signs, links, and line breaks as typed. "$5 and $6" stays money.
function say(s) {
  const link = t => esc(t).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)'"&]/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
  let out = '', at = 0;
  for (const m of String(s ?? '').matchAll(/\$(?!\s)((?:\\[^\n]|[^$\\\n])+?)(?<!\s)\$(?!\d)/g)) { out += link(s.slice(at, m.index)) + window.TX.tex(m[1]); at = m.index + m[0].length; }
  return out + link(String(s ?? '').slice(at));
}
const status = i => !isWork(i) ? '' : i.marked_at ? 'marked' : i.handed_at ? 'handed' : i.due && start(i) < Date.now() ? 'late' : 'todo';
const CHIP = {marked: ['c1', 'Marked'], handed: ['own', 'Handed in'], late: ['c3', 'Late'], todo: ['c2', 'To do']};
const missing = e => /PGRST20[25]|42P01|42883|schema cache|does not exist|Bucket not found/i.test(`${e?.code || ''} ${e?.message || e || ''}`);
const why = e => missing(e) ? X && !X.me.teacher ? 'Classrooms are not open yet. Please look again later.' : 'One setup step is left in Supabase: run update-6.0.sql once in the SQL Editor.' : /Failed to fetch|NetworkError|Load failed/i.test(e?.message || '') ? 'Check your internet connection and try again.' : esc(e?.message || e || 'Please try again.');
const newest = (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at);
const nextLesson = items => items.filter(i => i.kind === 'lesson' && i.due && end(i) > Date.now()).sort((a, b) => start(a) - start(b))[0];
const todo = items => items.filter(i => /todo|late/.test(status(i))).sort((a, b) => (start(a) || 9e15) - (start(b) || 9e15));

let X = null, R = null, timer = 0; // X = page context, R = the open room {sid, name, track, items, msgs, show, pane}
const alive = r => R === r && X.isOn() && document.contains($('#room'));

/* ---------- files ---------- */
// Photos are made smaller in the browser. Returns {blob, name}.
async function prepare(file) {
  if (!file) return null;
  if (file.type === 'application/pdf') { if (file.size > MB * 1048576) throw new Error(`This PDF is larger than ${MB} MB.`); return {blob: file, name: file.name}; }
  const url = URL.createObjectURL(file), im = new Image();
  try { im.src = url; await im.decode(); } catch { throw new Error('Please choose a photo or a PDF.'); }
  const k = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .85)); if (!blob) throw new Error('This photo could not be read.');
  return {blob, name: file.name.replace(/\.\w+$/, '') + '.jpg'};
}
const fileBtn = (path, name) => path ? `<button type="button" class="cfile" data-file="${esc(path)}"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l5 5v13H6zM14 3v5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>${esc(name || 'File')}</span></button>` : '';
const pick = (id, label = 'Add a photo or PDF') => `<span class="cpick"><button type="button" data-pick="${id}">${label}</button><span class="small mute" id="${id}-n"></span><input type="file" id="${id}" accept="image/*,application/pdf" hidden></span>`;
document.addEventListener('click', async e => {
  const p = e.target.closest?.('[data-pick]'); if (p) return document.getElementById(p.dataset.pick).click();
  const b = e.target.closest?.('[data-file]'); if (!b || !X) return;
  // The window is opened at once, because browsers block windows that open later.
  const w = window.open('', '_blank'); b.disabled = true;
  try { const u = await X.room.url(b.dataset.file); if (w) { w.opener = null; w.location = u; } else location.href = u; } catch (err) { w?.close(); b.querySelector('span').textContent = 'Could not open the file'; }
  b.disabled = false;
});
document.addEventListener('input', e => { const n = e.target.closest?.('.cin')?.querySelector('[role=alert]'); if (n) n.textContent = ''; });
document.addEventListener('change', e => { if (e.target.matches?.('.cpick input')) $('#' + e.target.id + '-n').textContent = e.target.files[0]?.name || ''; });

/* ---------- one classroom ---------- */
async function open(ctx, student) {
  X = ctx; Z = window.Cal.zoneOf(ctx.me); clearInterval(timer);
  const r = R = {student, sid: student.id, name: student.name, track: student.track, items: null, msgs: [], show: '', pane: ctx.pane || 'work', first: (student.name || 'Student').split(' ')[0]};
  shell(); await refresh(r, true);
  if (!alive(r)) return;
  if (ctx.pane === 'chat') $('#cpanes [data-pane=chat]')?.click();
  timer = setInterval(() => { if (R !== r || !alive(r)) { if (R === r) clearInterval(timer); return; } if (!document.hidden) refresh(r); }, 12000);
}
async function refresh(r, first) {
  try {
    const [items, msgs] = await Promise.all([X.room.items(r.sid), X.room.messages(r.sid)]);
    if (!alive(r)) return;
    const a = JSON.stringify(items) !== JSON.stringify(r.items), b = JSON.stringify(msgs) !== JSON.stringify(r.msgs);
    r.err = null; r.msgs = msgs;
    // Never redraw the list under someone who is writing an answer or a comment.
    const typing = document.activeElement?.closest?.('#citems') || [...document.querySelectorAll('#citems textarea,#citems input:not([type=file])')].some(t => t.value !== t.defaultValue) || [...document.querySelectorAll('#citems input[type=file]')].some(t => t.files.length);
    if (first || (a && !typing)) { r.items = items; draw(); }
    if (first || b) chat(first);
  } catch (e) { if (first && alive(r)) { r.err = e; $('#citems').innerHTML = `<div class="fb bad plain"><strong>The classroom could not be opened.</strong>${why(e)}</div>`; $('#cmsgs').innerHTML = ''; $('#csend').disabled = true; $('#cfacts').innerHTML = ''; } }
}
function shell() {
  const r = R, t = X.me.teacher, c = X.colorOf(r.track);
  X.app.innerHTML = `${t ? X.tabs + `<p class="cback"><a href="#classes">← All classrooms</a></p>` : ''}${demoNote()}
  <div id="room" class="${t ? 'teach' : ''}" style="--rc:${c[0]};--rc2:${c[1]}">
    <section class="cban rise"><div><span class="sect">${esc(X.nameOf(r.track))} classroom</span><h2>${t ? esc(r.name) : `${esc(r.first)}'s classroom`}</h2><p>${t ? `Only you and ${esc(r.first)} can see this room.` : 'Your teacher is Subarna Ghosh. Only you and your teacher can see this room.'}</p></div><div id="cfacts"></div></section>
    <div class="tabs" id="cpanes" role="group" aria-label="Show"><button data-pane="work" class="on" aria-pressed="true">Classwork</button><button data-pane="chat" aria-pressed="false">Chat <span class="cdot" hidden></span></button></div>
    <div class="cgrid"><div class="cwork">
      ${t ? `<details class="card cnew" id="cnew"><summary>Post homework, a lesson, notes or a progress note</summary><div id="cform"></div></details>${X.setPlan ? `<details class="card cnew" id="cplan"><summary>${esc(r.first)}'s plan and time zone</summary><div class="cpad"></div></details>` : ''}` : ''}
      <div class="wfilter cshow" role="group" aria-label="Show">${SHOW.map(([v, l]) => `<button data-v="${v}" class="${v === r.show ? 'on' : ''}" aria-pressed="${v === r.show}">${l}</button>`).join('')}</div>
      <div id="citems"><div class="skel"><i></i><i></i></div></div></div>
    <aside class="card cchat"><div class="chead"><h3>${t ? `Chat with ${esc(r.first)}` : 'Chat with your teacher'}</h3><p class="small mute">${t ? `${esc(r.first)} sees your answer here.` : 'Ask anything about your maths. Your teacher answers here.'}</p></div>
      <div id="cmsgs" role="log" aria-live="polite" tabindex="0" aria-label="Messages"></div>
      <form id="cbox"><textarea id="ctext" rows="2" maxlength="4000" aria-label="Your message" placeholder="${t ? 'Write an answer' : 'Write your message'}"></textarea><div class="row"><button class="pri" id="csend" type="submit">Send</button>${pick('cphoto', 'Photo or PDF')}</div><p class="small need" id="cerr" role="alert"></p></form></aside></div></div>`;
  $('#cpanes').onclick = e => { const b = e.target.closest('[data-pane]'); if (!b) return; r.pane = b.dataset.pane; $('#room').classList.toggle('onchat', r.pane === 'chat'); $('#cpanes').querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); if (r.pane === 'chat') { chat(true); } };
  X.app.querySelector('.cshow').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; r.show = b.dataset.v; X.app.querySelectorAll('.cshow button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); draw(); };
  $('#cbox').onsubmit = send;
  $('#ctext').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(pointer:fine)').matches) { e.preventDefault(); $('#cbox').requestSubmit(); } };
  if ($('#cplan')) plan($('#cplan'), r.student);
  if (t) form($('#cform'), [{id: r.sid, name: r.name}], r.track, async () => { $('#cnew').open = false; await refresh(r, true); });
}
const demoNote = () => X.room.live ? '' : `<p class="fb ok plain cdemo"><strong>This is an example.</strong> The website is not connected to the database here, so nothing you write is sent to anyone.${X.demoSwitch ? ` <button type="button" class="linkb" data-demo>${X.me.teacher ? 'See it as the student' : 'Back to the teacher view'}</button>` : ''}</p>`;

function facts() {
  const r = R, items = r.items || [], L = nextLesson(items), T = todo(items), M = items.filter(i => status(i) === 'handed').length;
  $('#cfacts').innerHTML = `<div class="cfact"><span>Next lesson</span><b>${L ? when(L.due, true) : 'Not planned yet'}</b>${L ? join(L) : ''}</div><div class="cfact"><span>${X.me.teacher ? 'Waiting for your mark' : 'Homework to do'}</span><b>${X.me.teacher ? M : T.length}</b>${!X.me.teacher && T[0]?.due ? `<small>${status(T[0]) === 'late' ? 'One is late' : 'Next is due ' + when(T[0].due)}</small>` : ''}</div>`;
}
const join = i => window.Cal.buttons(i, X.me.teacher);
function draw() {
  const r = R; if (!r.items) return; facts();
  const t = X.me.teacher, seenBy = v => r.items.filter(i => !v || KIND[i.kind][1] === v || (v === 'notes' && i.kind === 'notice'));
  // To-do first by due date, then coming lessons, then the rest from new to old.
  const rank = i => (t ? status(i) === 'handed' : /todo|late/.test(status(i))) ? 0 : i.kind === 'lesson' && end(i) > Date.now() ? 1 : 2;
  const list = seenBy(r.show).sort((a, b) => rank(a) - rank(b) || (rank(a) < 2 ? (start(a) || 9e15) - (start(b) || 9e15) : newest(a, b)));
  $('#citems').innerHTML = list.map(item).join('') || `<div class="card cempty"><b>${r.show ? 'Nothing here yet.' : t ? 'This classroom is empty.' : 'Your classroom is ready.'}</b><p class="mute">${t ? 'Post the first homework, lesson or note above.' : 'Homework, lesson times and notes from your teacher will appear here.'}</p></div>`;
  $('#citems').querySelectorAll('form[data-in]').forEach(f => f.onsubmit = e => handIn(e, f));
  $('#citems').querySelectorAll('form[data-mark]').forEach(f => f.onsubmit = e => mark(e, f));
  $('#citems').querySelectorAll('[data-del]').forEach(b => b.onclick = () => ask('Remove this post?', `${esc(r.first)} will no longer see it${isWork(r.items.find(i => i.id === b.dataset.del)) ? ', and the answer that was handed in is removed too' : ''}.`, 'Remove it', async () => { await X.room.drop(r.items.find(i => i.id === b.dataset.del)); await refresh(r, true); }));
  $('#citems').querySelectorAll('[data-again]').forEach(b => b.onclick = async () => { b.disabled = true; try { await X.room.patch(b.dataset.again, {marked_at: null}); await refresh(r, true); } catch (e) { b.textContent = 'Not saved'; } });
  $('#citems').querySelectorAll('[data-change]').forEach(b => b.onclick = () => { b.closest('.cpost').querySelector('form[data-in]').hidden = false; b.hidden = true; });
}
function item(i) {
  const t = X.me.teacher, st = status(i), c = CHIP[st], L = i.kind === 'lesson';
  return `<article class="card cpost k-${KIND[i.kind][1]}"><div class="ctop"><span class="ckind">${KIND[i.kind][0]}</span>${c ? `<span class="chip ${c[0]}">${c[1]}</span>` : ''}${i.due ? `<span class="small">${L ? `${when(i.due, true)}${i.minutes ? `, ${i.minutes} minutes` : ''}` : `Due ${when(i.due)}`}</span>` : `<span class="small mute">${when(i.created_at)}</span>`}${t ? `<button type="button" class="linkb cdel" data-del="${i.id}">Remove</button>` : ''}</div>
    <h3>${say(i.title)}</h3>${i.body ? `<div class="csay">${say(i.body)}</div>` : ''}
    ${i.file || (i.link && !L) || (L && join(i)) ? `<div class="cextra">${fileBtn(i.file, i.file_name)}${i.link && !L ? `<a class="cfile" href="${esc(i.link)}" target="_blank" rel="noopener noreferrer"><span>${esc(i.link.replace(/^https?:\/\/(www\.)?/, '').slice(0, 48))}</span></a>` : ''}${L ? join(i) : ''}</div>` : ''}
    ${isWork(i) ? work(i, st, t) : ''}</article>`;
}
function work(i, st, t) {
  const ans = i.handed_at ? `<div class="cans"><b>${t ? `${esc(R.first)}'s answer` : 'Your answer'}</b> <span class="small mute">handed in ${when(i.handed_at)}${i.due && Date.parse(i.handed_at) > start(i) ? ', late' : ''}</span>${i.answer ? `<div class="csay">${say(i.answer)}</div>` : ''}${fileBtn(i.answer_file, i.answer_name)}</div>` : '';
  const res = i.marked_at ? `<div class="cmark"><b>${i.mark ? esc(i.mark) : 'Checked'}</b>${i.comment ? `<div class="csay">${say(i.comment)}</div>` : ''}</div>` : '';
  if (t) return ans + (i.marked_at ? res + `<button type="button" class="linkb" data-again="${i.id}">Change the mark or let ${esc(R.first)} hand it in again</button>`
    : i.handed_at ? `<form data-mark="${i.id}" class="cin"><label>Mark<input name="mark" maxlength="40" placeholder="9 out of 10" value="${esc(i.mark)}"></label><label>Comment<textarea name="comment" rows="3" maxlength="5000" placeholder="What went well, and what to try next">${esc(i.comment)}</textarea></label><div class="row"><button class="pri">Send the mark</button></div><p class="small need" role="alert"></p></form>` : `<p class="small mute">${esc(R.first)} has not handed this in yet.</p>`);
  return ans + res + (i.marked_at ? '' : `${i.handed_at ? '<button type="button" class="linkb" data-change>Change my answer</button>' : ''}<form data-in="${i.id}" class="cin" ${i.handed_at ? 'hidden' : ''}><label>Your answer<textarea name="answer" rows="4" maxlength="20000" placeholder="Write your answer, or add a photo of your work">${esc(i.answer)}</textarea></label><div class="row"><button class="pri">Hand in</button>${pick('f-' + i.id)}</div><p class="small need" role="alert"></p></form>`);
}
// Runs a save with the button switched off, and shows a problem beside the form.
async function saving(f, btn, label, run) {
  const err = f.querySelector('[role=alert]'), was = btn.textContent; err.textContent = ''; btn.disabled = true; btn.textContent = label;
  try { await run(); return true; } catch (e) { err.innerHTML = why(e); return false; } finally { btn.disabled = false; btn.textContent = was; }
}
async function handIn(e, f) {
  e.preventDefault(); const r = R, i = r.items.find(x => x.id === f.dataset.in), text = f.answer.value.trim(), file = f.querySelector('input[type=file]').files[0];
  if (!text && !file && !i.answer_file) { f.querySelector('[role=alert]').textContent = 'Write an answer or add a photo first.'; return; }
  await saving(f, f.querySelector('.pri'), 'Handing in...', async () => {
    let path = i.answer_file, name = i.answer_name; if (file) { const p = await prepare(file); path = await X.room.upload(r.sid, p.blob); name = p.name; }
    await X.room.handIn(i.id, text, path, name); await refresh(r, true);
  });
}
async function mark(e, f) {
  e.preventDefault(); const r = R, m = f.mark.value.trim(), c = f.comment.value.trim(); if (!m && !c) { f.querySelector('[role=alert]').textContent = 'Write a mark or a comment first.'; return; }
  await saving(f, f.querySelector('.pri'), 'Sending...', async () => { await X.room.patch(f.dataset.mark, {mark: m, comment: c, marked_at: new Date().toISOString()}); await refresh(r, true); });
}

// The plan that the student sees at the top of Home.
function plan(el, s) {
  const P = s.plan || {}, box = el.querySelector('.cpad'), zone = window.Cal.known(s.zone) ? `${window.Cal.city(s.zone)}, where it is now ${window.Cal.when(Date.now(), s.zone, true)}` : 'not chosen yet';
  box.innerHTML = `<form class="cin" novalidate><div class="grid3"><label>Website<select name="premium"><option value="">Free plan</option><option value="1" ${s.premium ? 'selected' : ''}>Premium</option></select></label><label>Classes<input name="classes" maxlength="120" value="${esc(P.classes || '')}" placeholder="One-to-one, 8 classes a month"></label><label>Paid until (optional)<input name="until" type="date" value="${esc(P.until || '')}"></label></div><p class="small mute">Time zone: ${esc(zone)}. ${esc(R.first)} sees this plan at the top of Home.</p><div class="row"><button class="pri">Save the plan</button><span class="small" data-ok role="status"></span></div><p class="small need" role="alert"></p></form>`;
  const f = box.querySelector('form'); f.onsubmit = async e => { e.preventDefault(); const v = {premium: !!f.elements.premium.value, classes: f.elements.classes.value.trim(), until: f.elements.until.value || null}; if (await saving(f, f.querySelector('.pri'), 'Saving...', () => X.setPlan(s.id, v))) { Object.assign(s, {premium: v.premium, plan: v}); f.querySelector('[data-ok]').textContent = 'Saved.'; } };
}

/* ---------- chat ---------- */
function chat(jump) {
  const r = R, box = $('#cmsgs'); if (!box || r.err) return; const t = X.me.teacher, low = box.scrollHeight - box.scrollTop - box.clientHeight < 60; let day = '';
  box.innerHTML = r.msgs.map(m => { const d = dayOf(m.created_at), mine = m.from_teacher === !!t, h = d !== day ? `<p class="cday">${d}</p>` : ''; day = d;
    return `${h}<div class="cmsg ${mine ? 'me' : ''}">${m.body ? `<div class="csay">${say(m.body)}</div>` : ''}${fileBtn(m.file, m.file_name)}<small>${mine ? '' : esc(m.from_teacher ? m.sender_name || 'Teacher' : r.first) + ' · '}${clock(m.created_at)}${mine && m.seen_at ? ' · read' : t && mine && m.mailed_at ? ' · emailed' : ''}</small></div>`; }).join('') || `<p class="mute cnone">${t ? `No messages yet. ${esc(r.first)} can write to you here.` : 'No messages yet. Say hello, or ask about a problem.'}</p>`;
  if (jump || low) box.scrollTop = box.scrollHeight;
  const un = r.msgs.filter(m => m.from_teacher !== !!t && !m.seen_at), vis = box.offsetParent && !document.hidden;
  $('#cpanes .cdot').hidden = !un.length || !!vis; $('#cpanes .cdot').textContent = un.length || '';
  if (un.length && vis) X.room.seen(r.sid).then(() => { un.forEach(m => { m.seen_at = 'now'; }); X.badge(); }).catch(() => {});
}
async function send(e) {
  e.preventDefault(); const r = R, el = $('#ctext'), fi = $('#cphoto'), body = el.value.trim(), file = fi.files[0], b = $('#csend'), err = $('#cerr'); if ((!body && !file) || b.disabled) return;
  b.disabled = true; b.textContent = 'Sending...'; err.textContent = '';
  try {
    let path = '', name = ''; if (file) { const p = await prepare(file); path = await X.room.upload(r.sid, p.blob); name = p.name; }
    await X.room.send(r.sid, {body, file: path, file_name: name});
    if (!alive(r)) return;
    if (el.value.trim() === body) el.value = ''; fi.value = ''; $('#cphoto-n').textContent = '';
    r.msgs = await X.room.messages(r.sid); if (alive(r)) chat(true);
  } catch (x) { err.innerHTML = 'It was not sent. ' + why(x); }
  b.disabled = false; b.textContent = 'Send';
}

/* ---------- posting ---------- */
// to = the students who get the post. In a section it is everyone there.
function form(el, to, track, done) {
  let kind = 'homework';
  const paint = keep => {
    const L = kind === 'lesson', W = /work$/.test(kind), v = keep || {};
    el.innerHTML = `<form class="cin" novalidate><div class="wkinds" role="group" aria-label="What to post">${Object.entries(KIND).filter(([k]) => k !== 'board').map(([k, [l]]) => `<button type="button" data-kind="${k}" class="${k === kind ? 'on' : ''}" aria-pressed="${k === kind}">${l}</button>`).join('')}</div>
      <label>Title<input name="title" maxlength="200" value="${esc(v.title || '')}" placeholder="${{homework: 'Fractions, problems 1 to 10', classwork: 'Counting with cases', lesson: 'Geometry lesson', notes: 'Notes from our lesson on angles', notice: 'No lesson next week', report: 'Progress in December'}[kind]}"></label>
      <label>${kind === 'report' ? 'Your words about the progress' : 'Text (optional)'}<textarea name="body" rows="4" maxlength="20000" placeholder="Formulas go between dollar signs, like $x^2+1$">${esc(v.body || '')}</textarea></label>
      <div class="grid3">${L || W ? `<label>${L ? 'Starts (your local time)' : 'Due (optional)'}<input name="due" type="datetime-local" value="${esc(v.due || '')}"></label>` : ''}${L ? `<label>Minutes<input name="minutes" type="number" min="5" max="600" value="${esc(v.minutes || 60)}"></label>` : ''}<label>${L ? 'Meeting link' : 'Link (optional)'}<input name="link" type="url" maxlength="2000" value="${esc(v.link || '')}" placeholder="https://${L ? 'meet.google.com/...' : ''}"></label></div>
      <div class="row"><button class="pri">Post to ${to.length === 1 ? esc(to[0].name.split(' ')[0]) : `all ${to.length} ${esc(X.nameOf(track))} students`}</button>${pick('cpost-f')}</div><p class="small need" role="alert"></p></form>`;
    const f = el.querySelector('form');
    el.querySelectorAll('[data-kind]').forEach(b => b.onclick = () => { const o = Object.fromEntries(new FormData(f)); kind = b.dataset.kind; paint(o); el.querySelector('[data-kind].on').focus({preventScroll: true}); });
    f.onsubmit = async e => {
      e.preventDefault(); const o = Object.fromEntries(new FormData(f)), err = f.querySelector('[role=alert]'), typed = (o.link || '').trim(), link = !typed || /^[a-z]+:/i.test(typed) ? typed : 'https://' + typed;
      const bad = !o.title.trim() ? 'Give it a title.' : L && !o.due ? 'Choose the day and time of the lesson.' : link && !/^https?:\/\/\S+$/.test(link) ? 'A link starts with https://.' : ''; if (bad) { err.textContent = bad; return; }
      const file = f.querySelector('input[type=file]').files[0];
      if (await saving(f, f.querySelector('.pri'), 'Posting...', async () => {
        const p = await prepare(file), rows = [];
        // Every student can open only their own folder, so each one gets a copy of the file.
        for (const s of to) rows.push({student_id: s.id, kind, title: o.title.trim(), body: o.body.trim(), link, file: p ? await X.room.upload(s.id, p.blob) : '', file_name: p ? p.name : '', due: o.due ? new Date(window.Cal.moment(o.due, Z)).toISOString() : null, minutes: L ? Math.max(5, Math.min(600, +o.minutes || 60)) : null});
        await X.room.post(rows);
      })) { kind = 'homework'; paint(); await done(); }
    };
  };
  paint();
}
function ask(title, text, yes, f, no = 'Cancel') {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card" role="dialog" aria-modal="true"><h3>${title}</h3><p class="mute">${text}</p><div class="row"><button id="dno">${no}</button><button class="pri" id="dyes">${yes}</button></div></div>`;
  document.body.append(m); m.querySelector('#dno').onclick = () => m.remove(); m.querySelector('#dno').focus();
  m.querySelector('#dyes').onclick = async () => { try { await f(); m.remove(); } catch (e) { m.querySelector('p').innerHTML = 'That did not work. ' + why(e); } };
}

/* ---------- Admin > Classrooms ---------- */
let sec = 'all', done = '';
async function list(ctx, id) {
  X = ctx; Z = window.Cal.zoneOf(ctx.me); R = null; clearInterval(timer);
  const head = `${X.tabs}<div class="pagehead"><div><span class="kicker">Admin</span><h2>Classrooms</h2><p class="mute">Every student has a private room. Open one to post work, mark it and answer messages.</p></div></div>`;
  X.app.innerHTML = head + '<div class="skel"><i></i><i></i></div>';
  let students, over;
  try { [students, over] = await Promise.all([X.room.students(), X.room.overview()]); } catch (e) { if (X.isOn()) X.app.innerHTML = head + `<div class="fb bad plain"><strong>${missing(e) ? 'One setup step is left.' : 'The classrooms could not be loaded.'}</strong>${missing(e) ? 'Open Supabase, choose SQL Editor, paste the text of <b>update-6.0.sql</b> and press Run. Then refresh this page.' : why(e)}</div>`; return; }
  if (!X.isOn()) return;
  if (id) { const s = students.find(s => s.id === id); if (s) return open(ctx, s); }
  const info = s => { const it = over.items.filter(i => i.student_id === s.id); return {s, un: over.unread.filter(m => m.student_id === s.id).length, mark: it.filter(i => status(i) === 'handed').length, todo: todo(it).length, next: nextLesson(it)}; };
  const all = students.map(info); if (sec !== 'all' && !all.some(r => r.s.track === sec)) sec = 'all';
  const secs = X.TRACKS.filter(k => all.some(r => r.s.track === k));
  const paint = () => {
    const rows = all.filter(r => sec === 'all' || r.s.track === sec).sort((a, b) => b.un - a.un || b.mark - a.mark || a.s.name.localeCompare(b.s.name));
    X.app.innerHTML = `${head}${demoNote()}${done ? `<div class="fb ok plain" role="status">${esc(done)}</div>` : ''}
    ${all.length ? `<div class="wfilter" role="group" aria-label="Section"><button data-sec="all" class="${sec === 'all' ? 'on' : ''}" aria-pressed="${sec === 'all'}">All sections <b>${all.length}</b></button>${secs.map(k => `<button data-sec="${k}" class="${sec === k ? 'on' : ''}" aria-pressed="${sec === k}" style="--c:${X.colorOf(k)[0]}">${esc(X.nameOf(k))} <b>${all.filter(r => r.s.track === k).length}</b></button>`).join('')}</div>` : ''}
    ${sec !== 'all' && rows.length > 1 ? `<details class="card cnew" id="cnew"><summary>Post to every ${esc(X.nameOf(sec))} student</summary><div id="cform"></div></details>` : ''}
    <div class="crooms">${rows.map(r => `<a class="card croom" href="#classes/${esc(r.s.id)}" style="--c:${X.colorOf(r.s.track)[0]}"><span class="cav" aria-hidden="true">${esc((r.s.name || '?').trim().charAt(0).toUpperCase())}</span><span class="cwho"><b>${esc(r.s.name)}</b><span class="tag">${esc(X.nameOf(r.s.track))}</span></span>
      <span class="cinfo">${r.un ? `<span class="chip c3">${r.un} new message${r.un > 1 ? 's' : ''}</span>` : ''}${r.mark ? `<span class="chip own">${r.mark} to mark</span>` : ''}<span class="small mute">${r.next ? 'Next lesson ' + when(r.next.due) : 'No lesson planned'}</span></span></a>`).join('') || '<div class="card cempty"><b>No students yet.</b><p class="mute">A classroom is made by itself when a student creates an account.</p></div>'}</div>
    ${X.room.live ? '<div class="card cmailbox"><div><h3>Messages by email</h3><p class="mute">When a student writes in the chat, the message is also sent to your email address. When you write, the student gets an email right away. A student who is on the website at that moment reads it there instead.</p></div><div><button type="button" id="cmail">Send me a test email</button><p class="small" id="cmailn" role="status"></p></div></div>' : ''}`;
    done = '';
    X.app.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => { sec = b.dataset.sec; paint(); X.app.querySelector('[data-sec].on')?.focus({preventScroll: true}); });
    if ($('#cform')) form($('#cform'), rows.map(r => r.s), sec, async () => { done = `Posted to ${rows.length} students.`; await list(X); });
    const m = $('#cmail'); if (m) m.onclick = async () => { m.disabled = true; $('#cmailn').textContent = 'Sending...'; try { await X.room.testMail(); $('#cmailn').textContent = 'Sent. Look in your inbox, and in the spam folder too.'; } catch (e) { $('#cmailn').textContent = e.message; } m.disabled = false; };
  };
  paint();
}

/* ---------- the card on Home ---------- */
async function home(ctx, el) {
  Z = window.Cal.zoneOf(ctx.me);
  try {
    if (ctx.me.teacher) {
      const {items, unread} = await ctx.room.overview(), M = items.filter(i => status(i) === 'handed').length, L = nextLesson(items); if (!document.contains(el)) return;
      el.querySelector('.chl').innerHTML = `<span><small>Messages</small><b>${unread.length ? unread.length + ' new' : 'No new ones'}</b></span><span><small>Waiting for your mark</small><b>${M || 'Nothing'}</b></span><span><small>Next lesson</small><b>${L ? when(L.due) : 'Not planned yet'}</b></span>`; return;
    }
    const [items, msgs] = await Promise.all([ctx.room.items(ctx.me.id), ctx.room.messages(ctx.me.id)]); if (!document.contains(el)) return;
    const L = nextLesson(items), T = todo(items), un = msgs.filter(m => m.from_teacher && !m.seen_at).length, marked = items.filter(i => status(i) === 'marked').sort((a, b) => Date.parse(b.marked_at) - Date.parse(a.marked_at))[0];
    el.querySelector('.chl').innerHTML = `<span><small>Next lesson</small><b>${L ? when(L.due) : 'Not planned yet'}</b></span><span><small>Homework to do</small><b>${T.length ? `${T.length}${T[0].due ? status(T[0]) === 'late' ? ', one is late' : ', due ' + when(T[0].due) : ''}` : 'All done'}</b></span><span><small>Messages</small><b>${un ? `${un} new from your teacher` : 'No new ones'}</b></span>${marked && Date.now() - Date.parse(marked.marked_at) < 7 * 864e5 ? `<span><small>Last mark</small><b>${esc(marked.mark || 'Checked')}</b></span>` : ''}`;
  } catch (e) { if (missing(e) && !ctx.me.teacher) el.remove(); }
}

/* ---------- storage: Supabase ---------- */
function live(sb, me) {
  const ok = async q => { const {data, error} = await q; if (error) throw error; return data; };
  const pages = async make => { const out = []; for (let i = 0; ; i += 1000) { const d = await ok(make().range(i, i + 999)); out.push(...d); if (d.length < 1000) return out; } };
  const call = async body => { const {data} = await sb.auth.getSession(); return fetch('/api/notify', {method: 'POST', headers: {'content-type': 'application/json', authorization: 'Bearer ' + data.session?.access_token}, body: JSON.stringify(body), keepalive: true}); };
  // The email is sent in the background. If it fails it is tried once more; the chat itself does not depend on it.
  const mail = async (id, tries) => { let r; try { r = await call({id}); } catch {} if ((!r || r.status === 502) && tries > 1) setTimeout(() => mail(id, tries - 1), 15000); };
  return {
    live: true,
    students: async () => (await pages(() => sb.from('profiles').select('*').order('full_name').order('id'))).filter(p => !p.is_teacher).map(p => ({id: p.id, name: p.full_name || 'Student', track: p.track || 'amc8', premium: !!p.is_premium, zone: p.time_zone, plan: {classes: p.plan_classes, until: p.plan_until}})),
    async schedule() { const [students, items] = await Promise.all([this.students(), pages(() => sb.from('class_items').select('id,student_id,kind,title,due,minutes,link,created_at').in('kind', ['homework', 'classwork', 'lesson']).not('due', 'is', null).order('due').order('id'))]); return {students, items, mails: await this.mails()}; },
    // Which classes the student was emailed about (supabase/update-6.6.sql). null = that file has not been run yet.
    async mails() { const {data, error} = await sb.rpc('class_mail_status'); return error ? null : Object.fromEntries(data.map(r => [r.item, r])); },
    // Sends at once what the students have to hear about their classes and messages. Answers with a reason if the website itself is the problem.
    // The clock of the database does the same every minute, and sends the reminders.
    async mailNow() {
      const {data, error} = await sb.rpc('class_mail_now'); if (error) { await sb.rpc('class_mail_sweep'); return ''; }
      const all = await Promise.all(data.map(async r => {
        try { const x = await fetch('/api/schedule', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({id: r.mail, token: r.secret}), keepalive: true}); if (x.ok) return ''; const j = await x.json().catch(() => null); return j?.noted ? '' : j?.error || `The email part of the website did not answer (${x.status}).`; }
        catch { return 'The email part of the website could not be reached.'; }
      }));
      return all.find(Boolean) || '';
    },
    // Can the emails go out? null = supabase/update-6.6.sql has not been run yet.
    async mailHealth() { const {data, error} = await sb.rpc('class_mail_health'); return error ? null : data; },
    mailAgain: item => ok(sb.rpc('class_mail_again', {item})),
    overview: async () => { const [items, unread] = await Promise.all([pages(() => sb.from('class_items').select('id,student_id,kind,due,minutes,handed_at,marked_at').in('kind', ['homework', 'classwork', 'lesson']).order('created_at').order('id')), pages(() => sb.from('class_messages').select('id,student_id').eq('from_teacher', false).is('seen_at', null).order('created_at').order('id'))]); return {items, unread}; },
    items: sid => pages(() => sb.from('class_items').select('*').eq('student_id', sid).order('created_at').order('id')),
    // The newest 300 messages, oldest first.
    messages: async sid => (await ok(sb.from('class_messages').select('id,from_teacher,sender_name,body,file,file_name,created_at,seen_at,mailed_at').eq('student_id', sid).order('created_at', {ascending: false}).range(0, 299))).reverse(),
    unread: async () => { const {count, error} = await sb.from('class_messages').select('id', {count: 'exact', head: true}).eq('from_teacher', !me().teacher).is('seen_at', null); if (error) throw error; return count || 0; },
    async send(sid, m) { const d = await ok(sb.from('class_messages').insert({student_id: sid, ...m}).select('id')); if (!me().teacher && d?.[0]) mail(d[0].id, 2); if (me().teacher) { const go = () => this.mailNow().catch(() => {}); go(); clearTimeout(this.rest); this.rest = setTimeout(go, 65e3); } },
    post: rows => ok(sb.from('class_items').insert(rows).select('id')),
    async patch(id, f) { if (!(await ok(sb.from('class_items').update(f).eq('id', id).select('id')))?.length) throw new Error('Not allowed'); },
    async drop(i) { if (!(await ok(sb.from('class_items').delete().eq('id', i.id).select('id')))?.length) throw new Error('Not allowed'); const f = [i.file, i.answer_file].filter(Boolean); if (f.length) await sb.storage.from('classroom').remove(f).catch(() => {}); },
    handIn: (id, answer, file, name) => ok(sb.rpc('hand_in', {item: id, answer, file, file_name: name})),
    seen: sid => ok(sb.rpc('seen_messages', {student: sid})),
    async upload(sid, blob) { const p = `${sid}/${crypto.randomUUID()}.${blob.type === 'application/pdf' ? 'pdf' : 'jpg'}`; await ok(sb.storage.from('classroom').upload(p, blob, {contentType: blob.type})); return p; },
    url: async p => (await ok(sb.storage.from('classroom').createSignedUrl(p, 3600))).signedUrl,
    board: {
      open: item => ok(sb.rpc('board_open', {item})), make: (name, page_count) => ok(sb.rpc('board_make', {name, page_count})),
      sync: (board, {since, changes, page = null, pages = null}) => ok(sb.rpc('board_sync', {board, since, changes, page, page_count: pages})),
      async lists() {
        // The database does this by itself every 5 minutes; here it is done once more, in case its clock is not switched on.
        await sb.rpc('board_sweep'); const get = async () => ok(sb.from('board_saved').select('id,student_id,student_name,title,class_at,pages,saved_at,mailed_at,mail_tries,token').order('saved_at', {ascending: false}).range(0, 199));
        const [boards, saved] = await Promise.all([pages(() => sb.from('boards').select('id,item_id,student_id,title,pages,first_at,created_at').order('created_at').order('id')), get()]);
        saved.filter(s => !s.mailed_at && !s.mail_tries).slice(0, 5).forEach(s => fetch('/api/boards', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({id: s.id, token: s.token})}).catch(() => {}));
        return {boards, saved};
      },
      savedStrokes: async id => (await ok(sb.from('board_saved').select('strokes').eq('id', id).single())).strokes,
      dropSaved: async id => { if (!(await ok(sb.from('board_saved').delete().eq('id', id).select('id')))?.length) throw new Error('Not allowed'); },
      // Supabase Realtime carries the moving pen. Without it the board still works, a second later.
      async live(id, cb) {
        const {data} = await sb.auth.getSession(); let on = false; sb.realtime.setAuth(data.session?.access_token);
        const c = sb.channel('board:' + id, {config: {private: true, broadcast: {self: false, ack: false}}});
        c.on('broadcast', {event: 'd'}, m => cb(m.payload)).subscribe(s => { on = s === 'SUBSCRIBED'; });
        return {on: () => on, send: payload => { if (on) c.send({type: 'broadcast', event: 'd', payload}); }, stop: () => { on = false; sb.removeChannel(c); }};
      }
    },
    async testMail() { let r; try { r = await call({test: true}); } catch { throw new Error('Check your internet connection and try again.'); } const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'The email function is not on the website yet. Upload the folder "api" and wait a minute.'); }
  };
}

/* ---------- storage: an example in this browser ---------- */
function example(ls, track) {
  const H = 36e5, now = Date.now(), iso = t => new Date(t).toISOString(), files = {}, uid = () => 'x' + Math.random().toString(36).slice(2, 10);
  const round = t => { const d = new Date(t); d.setHours(17, 0, 0, 0); return +d; }, base = {body: '', link: '', file: '', file_name: '', due: null, minutes: null, answer: '', answer_file: '', answer_name: '', handed_at: null, mark: '', comment: '', marked_at: null};
  let D = ls.get('amc8.room6'); if (!D || now - D.at > 7 * 24 * H) D = {at: now, items: {}, msgs: {}, boards: [], saved: [], rev: 1};
  const save = () => ls.set('amc8.room6', D);
  const seed = sid => { if (D.items[sid]) return; const m = sid.startsWith('ex-1');
    D.items[sid] = m ? [
      {...base, id: uid(), kind: 'notes', title: 'Notes from our lesson on ratios', body: 'The main idea: if $a:b = 2:3$ then $a = 2k$ and $b = 3k$.', created_at: iso(now - 80 * H)},
      {...base, id: uid(), kind: 'homework', title: 'Ratios, first set', body: 'Problems 1 to 6. Show every step.', due: iso(round(now - 24 * H)), created_at: iso(now - 78 * H), answer: 'Problem 1: $x = 12$. The rest is on the photo of my notebook.', handed_at: iso(now - 40 * H), mark: '9 out of 10', comment: 'Lovely work. In problem 4, check the units once more.', marked_at: iso(now - 20 * H)},
      {...base, id: uid(), kind: 'report', title: 'Progress in December', body: 'Much faster with fractions than a month ago. Next we work on careful reading of word problems.', created_at: iso(now - 30 * H)},
      {...base, id: uid(), kind: 'homework', title: 'Counting with cases', body: 'How many two-digit numbers have digits that add to $9$? Write how you counted.', due: iso(round(now + 48 * H)), created_at: iso(now - 18 * H)},
      {...base, id: uid(), kind: 'lesson', title: 'Lesson: counting and probability', due: iso(round(now + 24 * H)), minutes: 60, link: 'https://example.com/lesson', created_at: iso(now - 18 * H)}, {...base, id: uid(), kind: 'lesson', title: 'Lesson: geometry review', due: iso(round(now + 7 * 24 * H)), minutes: 60, link: 'https://example.com/lesson', created_at: iso(now - 18 * H)}] : [];
    D.msgs[sid] = m ? [{id: uid(), from_teacher: true, sender_name: 'Subarna Ghosh', body: 'Welcome to your classroom! Write to me here whenever you are stuck.', created_at: iso(now - 26 * H), seen_at: iso(now - 25 * H)}, {id: uid(), from_teacher: false, sender_name: 'Maya', body: 'Thank you! In the homework, does $09$ count as a two-digit number?', created_at: iso(now - 2 * H), seen_at: null}] : []; save(); };
  const people = () => { const t = track(), l = [{id: 'ex-1-' + t, name: 'Maya (example)', track: t}, {id: 'ex-2-' + t, name: 'Noah (example)', track: t}]; l.forEach(s => seed(s.id)); Object.assign(l[0], {premium: true, zone: 'America/New_York', plan: {classes: 'One-to-one, 8 classes a month', until: iso(now + 38 * 24 * H).slice(0, 10)}}); if (D.plan?.[l[0].id]) Object.assign(l[0], D.plan[l[0].id]); if (D.plan?.[l[1].id]) Object.assign(l[1], D.plan[l[1].id]);
    // One example class is always running, so that its board can be tried.
    const L = D.items[l[0].id]; let r = L.find(i => i.live); if (!r) { r = {...base, id: uid(), live: 1, kind: 'lesson', title: 'Example class, running now', link: 'https://example.com/lesson', created_at: iso(now)}; L.push(r); } if (!(end(r) > Date.now() + 5 * 6e4)) { r.due = iso(Math.floor(Date.now() / 6e4) * 6e4 - 10 * 6e4); r.minutes = 60; save(); }
    return l; };
  const find = id => Object.values(D.items).flat().find(i => i.id === id);
  const room = {
    live: false, asStudent: false,
    schedule: async () => { const l = people(); return {students: l, items: l.flatMap(s => D.items[s.id].filter(i => i.due).map(i => ({...i, student_id: s.id})))}; },
    setPlan: async (id, v) => { (D.plan ??= {})[id] = {premium: v.premium, plan: {classes: v.classes, until: v.until}}; save(); },
    board: (() => {
      const get = id => D.boards.find(b => b.id === id), may = b => { const i = b.item_id && find(b.item_id); if (room.asStudent && !(i && Date.now() > start(i) - 3e5 && Date.now() < end(i) + 3e5)) throw new Error('BOARD_CLOSED'); return i; }, fresh = (i, sid) => ({id: crypto.randomUUID(), item_id: i?.id || null, student_id: sid || null, title: i?.title || '', pages: i?.pages || 5, page: 1, resets: 0, first_at: null, created_at: iso(Date.now()), strokes: []});
      return {
        async open(item) { people(); let b = D.boards.find(b => b.item_id === item); const i = find(item); if (!i) throw new Error('This class was not found.'); if (!b) { b = fresh(i, Object.keys(D.items).find(k => D.items[k].includes(i))); D.boards.push(b); } if (room.asStudent && Date.now() < start(i) - 3e5) throw new Error('The board opens 5 minutes before the class.'); may(b); save(); return b.id; },
        async make(title, pages) { const b = {...fresh(), title, pages}; D.boards.push(b); save(); return b.id; },
        async sync(id, {since, changes, page, pages}) { const b = get(id); if (!b) throw new Error('This board was not found.'); const i = may(b); changes.forEach(c => { const o = b.strokes.find(s => s.id === c.id), v = {...JSON.parse(JSON.stringify(c)), rev: ++D.rev}; o ? Object.assign(o, v) : b.strokes.push(v); }); if (changes.length) b.first_at ||= iso(Date.now()); if (!room.asStudent) { if (page) b.page = page; if (pages) b.pages = pages; } if (changes.length || page || pages) save();
          return {now: iso(Date.now()), title: b.title, pages: b.pages, page: b.page, resets: b.resets, strokes: JSON.parse(JSON.stringify(b.strokes.filter(s => s.rev > since && (since || !s.gone)))), student: b.student_id, name: people().find(p => p.id === b.student_id)?.name, starts: i?.due, closes: i && iso(end(i) + 3e5), link: i?.link}; },
        async lists() { D.boards.forEach(b => { const i = b.item_id && find(b.item_id), t = b.first_at && Math.max(Date.parse(b.first_at), i ? start(i) : 0) + 24 * H; if (t && t < Date.now()) { D.saved.unshift({id: uid(), student_id: b.student_id, student_name: people().find(p => p.id === b.student_id)?.name || '', title: b.title, class_at: i?.due, pages: b.pages, saved_at: iso(Date.now()), strokes: b.strokes.filter(s => !s.gone).map(s => ({page: s.page, d: s.d}))}); Object.assign(b, {strokes: [], first_at: null, page: 1, resets: b.resets + 1}); save(); } }); return {boards: D.boards, saved: D.saved}; },
        savedStrokes: async id => D.saved.find(s => s.id === id).strokes, dropSaved: async id => { D.saved = D.saved.filter(s => s.id !== id); save(); }
      };
    })(), students: async () => people(), example: () => people()[0],
    overview: async () => { const l = people(); return {items: l.flatMap(s => D.items[s.id].map(i => ({...i, student_id: s.id}))), unread: l.flatMap(s => D.msgs[s.id].filter(m => !m.from_teacher && !m.seen_at).map(m => ({id: m.id, student_id: s.id})))}; },
    items: async sid => { seed(sid); return JSON.parse(JSON.stringify(D.items[sid])); }, messages: async sid => { seed(sid); return JSON.parse(JSON.stringify(D.msgs[sid])); },
    unread: async () => people().reduce((n, s) => n + D.msgs[s.id].filter(m => m.from_teacher === room.asStudent && !m.seen_at).length, 0),
    async send(sid, m) { D.msgs[sid].push({id: uid(), from_teacher: !room.asStudent, sender_name: room.asStudent ? 'Maya' : 'Subarna Ghosh', ...m, created_at: iso(Date.now()), seen_at: null}); save(); },
    async post(rows) { rows.forEach(({student_id, ...r}) => D.items[student_id].push({...base, ...r, id: uid(), created_at: iso(Date.now())})); save(); },
    async patch(id, f) { Object.assign(find(id), f); save(); }, async drop(i) { for (const k in D.items) D.items[k] = D.items[k].filter(x => x.id !== i.id); save(); },
    async handIn(id, answer, file, name) { Object.assign(find(id), {answer, answer_file: file || '', answer_name: name || '', handed_at: iso(Date.now())}); save(); },
    async seen(sid) { D.msgs[sid].forEach(m => { if (m.from_teacher === room.asStudent) m.seen_at ||= iso(Date.now()); }); save(); },
    async upload(sid, blob) { const p = sid + '/' + uid(); files[p] = URL.createObjectURL(blob); return p; },
    async url(p) { if (!files[p]) throw new Error('This example file is gone.'); return files[p]; }
  };
  return room;
}
const stop = () => { clearInterval(timer); R = null; };
return {open, list, home, live, example, stop, missing, ask, fileBtn, demoNote: ctx => { X = ctx; return demoNote(); }};
})();
