// The class calendar, the time zone in the profile, the plan at the top of Home and the list of whiteboards.
// All times are kept in UTC and shown in the person's own time zone (profiles.time_zone, or the zone of the device until it is chosen).
window.Cal = (() => {
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const EARLY = 5, MIN = 6e4, DAY = 864e5;

/* ---------- time zones ---------- */
const guess = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } };
const known = z => { try { return !!z && !!new Intl.DateTimeFormat('en', {timeZone: z}); } catch { return false; } };
const zoneOf = me => known(me?.zone) ? me.zone : guess();
const FM = {}; const fm = (z, o) => FM[z + JSON.stringify(o)] ??= new Intl.DateTimeFormat(o.en ? 'en-US' : undefined, {...o, en: undefined, timeZone: z});
const fmt = (t, z, o) => fm(z, o).format(new Date(t));
const when = (t, z, zone) => fmt(t, z, {weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'}) + (zone ? ' ' + short(z, t) : '');
const clock = (t, z) => fmt(t, z, {hour: 'numeric', minute: '2-digit'});
// The usual short name (EST, IST, CET). A browser knows it only in the languages of the places that use it, so a few are tried.
const SN = {}, short = (z, t = Date.now()) => { const l = ['en-US', 'en-GB', 'en-IN', 'en-AU', 'en-CA'].map(x => (SN[x + z] ??= new Intl.DateTimeFormat(x, {timeZone: z, timeZoneName: 'short'})).formatToParts(new Date(t)).find(p => p.type === 'timeZoneName')?.value || ''); return l.find(v => v && !/^(GMT|UTC)[+-]/.test(v)) || l[0]; };
const city = z => z === 'UTC' ? 'UTC' : z.split('/').pop().replace(/_/g, ' ').replace('Calcutta', 'Kolkata');
// The date and time on the wall of a zone as YYYY-MM-DDTHH:MM, and back to a moment.
function wall(t, z) { const p = Object.fromEntries(fm(z, {en: 1, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(new Date(t)).map(x => [x.type, x.value])); return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`; }
function moment(w, z) { const u = Date.parse(w + ':00Z'); if (isNaN(u)) return NaN; let t = u; for (let i = 0; i < 3; i++) t += u - Date.parse(wall(t, z) + ':00Z'); return t; }
const dayOf = (t, z) => wall(t, z).slice(0, 10);
const plus = (day, n) => new Date(Date.parse(day + 'T00:00Z') + n * DAY).toISOString().slice(0, 10);
const COMMON = [['America/New_York', 'New York (US Eastern)'], ['America/Chicago', 'Chicago (US Central)'], ['America/Denver', 'Denver (US Mountain)'], ['America/Phoenix', 'Phoenix (Arizona)'], ['America/Los_Angeles', 'Los Angeles (US Pacific)'], ['America/Toronto', 'Toronto'], ['Europe/London', 'London'], ['Europe/Dublin', 'Dublin'], ['Europe/Paris', 'Paris'], ['Europe/Berlin', 'Berlin'], ['Europe/Zurich', 'Zurich'], ['Europe/Warsaw', 'Warsaw'], ['Asia/Dubai', 'Dubai'], ['Asia/Kolkata', 'Kolkata (India)'], ['Asia/Singapore', 'Singapore'], ['Australia/Sydney', 'Sydney']];
function options(cur) {
  let all = []; try { all = Intl.supportedValuesOf('timeZone'); } catch {} const same = z => z === cur || (cur === 'Asia/Calcutta' && z === 'Asia/Kolkata'); let hit = false;
  const o = (z, l) => { const s = !hit && same(z); if (s) hit = true; return `<option value="${esc(z)}" ${s ? 'selected' : ''}>${esc(l)}, now ${clock(Date.now(), z)}</option>`; };
  const top = COMMON.map(([z, l]) => o(z, l)).join(''), g = {}; all.filter(z => z.includes('/') && !COMMON.some(c => c[0] === z) && z !== 'Asia/Calcutta').forEach(z => (g[z.split('/')[0]] ??= []).push(z));
  const rest = Object.entries(g).map(([k, l]) => `<optgroup label="${esc(k)}">${l.map(z => o(z, z.split('/').slice(1).join(', ').replace(/_/g, ' '))).join('')}</optgroup>`).join('');
  return `${hit ? '' : `<option value="${esc(cur)}" selected>${esc(city(cur))}, now ${clock(Date.now(), cur)}</option>`}<optgroup label="Often used">${top}</optgroup>${rest}`;
}

/* ---------- classes ---------- */
const start = i => Date.parse(i.due), len = i => i.minutes || 60, end = i => start(i) + len(i) * MIN;
const isOpen = i => Date.now() >= start(i) - EARLY * MIN && Date.now() <= end(i) + EARLY * MIN;
const next = items => items.filter(i => i.kind === 'lesson' && i.due && end(i) + EARLY * MIN > Date.now()).sort((a, b) => start(a) - start(b))[0];
const missing = e => /PGRST20[245]|42P01|42703|42883|schema cache|does not exist/i.test(`${e?.code || ''} ${e?.message || e || ''}`);
const why = (e, T) => missing(e) ? T ? 'One setup step is left in Supabase: run update-6.0.sql once in the SQL Editor, then refresh this page.' : 'This page is not open yet. Please look again later.' : /fetch|network|load failed/i.test(e?.message || '') ? 'Check your internet connection and try again.' : esc(e?.message || 'Please try again.');
// The buttons of a class: join the video call, and the whiteboard. Both open 5 minutes before for a student.
function buttons(i, T) {
  const on = isOpen(i), past = Date.now() > end(i) + EARLY * MIN, a = [];
  if (i.link && on) a.push(`<a class="cjoin" href="${esc(i.link)}" target="_blank" rel="noopener noreferrer">Join the class</a>`);
  if (T || on) a.push(`<a class="cbtn" href="#board/${esc(i.id)}">Open the board</a>`);
  return a.length ? `<span class="cbtns">${a.join('')}</span>` : past ? '' : `<small class="mute">The ${i.link ? 'join button and the board open' : 'board opens'} ${EARLY} minutes before.</small>`;
}

/* ---------- Home: the plan ---------- */
async function plan(X, el) {
  const T = X.me.teacher, z = zoneOf(X.me), P = X.me.plan || {};
  let items = [], names = {}, fail = false; try { if (T) { const s = await X.room.schedule(); items = s.items; names = Object.fromEntries(s.students.map(p => [p.id, p.name])); } else items = await X.room.items(X.me.id); } catch { fail = true; }
  if (!document.contains(el)) return; const N = next(items), today = items.filter(i => i.kind === 'lesson' && i.due && dayOf(i.due, z) === dayOf(Date.now(), z)).length;
  const until = P.until ? fmt(P.until + 'T12:00Z', 'UTC', {day: 'numeric', month: 'long', year: 'numeric'}) : '';
  el.innerHTML = `<div class="pl1"><small>${T ? 'You are the teacher' : 'My plan'}</small><b>${T ? 'Everything is open' : X.me.premium ? 'Premium' : 'Free plan'}</b>${T ? '' : `<span>${X.me.premium ? `All of ${esc(X.nameOf(X.me.track))} is open for you` : '10 problems, 1 mock test, 1 worksheet'}${until ? `<br>Paid until ${esc(until)}` : ''}</span>`}</div>
    <div class="pl2"><small>${T ? 'Classes today' : 'My classes'}</small><b>${T ? today || 'None' : P.classes ? esc(P.classes) : N ? 'Classes with Subarna Ghosh' : 'No classes booked'}</b>${T ? '' : '<span>Your teacher is Subarna Ghosh</span>'}</div>
    <div class="pl3"><small>Next class</small><b>${fail ? 'Not available' : N ? when(N.due, z, true) : 'Not planned yet'}</b>${N ? `<span>${T ? esc(names[N.student_id] || 'Student') + ', ' : ''}${esc(N.title)}</span>${buttons(N, T)}` : ''}</div><a class="cbtn" href="#calendar">${T ? 'Schedule a class' : 'My calendar'}</a>`;
}

/* ---------- the calendar ---------- */
let V = null, form = null; // V = {y, m, day}
async function render(X) {
  const T = X.me.teacher, z = zoneOf(X.me), now = dayOf(Date.now(), z); V ??= {y: +now.slice(0, 4), m: +now.slice(5, 7), day: now}; form = null;
  const head = `${T ? X.tabs : ''}<div class="pagehead"><div><span class="kicker">${T ? 'Admin' : esc(X.nameOf(X.me.track))}</span><h2>${T ? 'Class calendar' : 'My calendar'}</h2><p class="mute">Times are in ${esc(city(z))} time (${esc(short(z))}). <a href="#profile">Change my time zone</a></p></div>${T ? '<button type="button" class="pri" id="calnew">Schedule a class</button>' : ''}</div>${X.note}`;
  X.app.innerHTML = head + '<div class="skel"><i></i><i style="height:260px"></i></div>';
  let items, people = [], mails, health, trouble = '';
  const load = async () => { if (T) { const s = await X.room.schedule(); items = s.items; people = s.students; mails = s.mails; if (X.room.live) health = await X.room.mailHealth(); } else items = await X.room.items(X.me.id); items = items.filter(i => i.due && /lesson|work$/.test(i.kind)).sort((a, b) => start(a) - start(b)); };
  try { await load(); } catch (e) { if (X.isOn()) X.app.innerHTML = head + `<div class="fb bad plain"><strong>The calendar could not be loaded.</strong>${why(e, T)}</div>`; return; }
  if (!X.isOn()) return;
  const who = id => people.find(p => p.id === id), col = i => X.colorOf(T ? who(i.student_id)?.track || 'amc8' : X.me.track)[0], first = i => (who(i.student_id)?.name || 'Student').split(' ')[0];
  let w0 = 0; try { const l = new Intl.Locale(navigator.language), wi = l.getWeekInfo?.() || l.weekInfo; w0 = (wi?.firstDay ?? 7) % 7; } catch {}
  // After a change: the email goes out at once, then the page looks whether it has arrived at Resend.
  const look = async () => { const busy = () => $('.calf') || document.querySelector('.modal'); if (busy()) return; await load(); if (X.isOn() && !busy()) { const s = scrollY; paint(); scrollTo(0, s); } };
  const send = async () => { try { trouble = await X.room.mailNow(); } catch (e) { console.warn(e); } if (X.isOn()) await look(); };
  const again = async () => { await load(); if (X.isOn()) paint(); if (!X.room.live) return; later(X, look); send().catch(console.warn); };
  const paint = () => {
    const f = `${V.y}-${String(V.m).padStart(2, '0')}-01`, lead = (new Date(f + 'T00:00Z').getUTCDay() - w0 + 7) % 7, days = new Date(Date.UTC(V.y, V.m, 0)).getUTCDate(), cells = Math.ceil((lead + days) / 7) * 7, by = {}; items.forEach(i => (by[dayOf(i.due, z)] ??= []).push(i)); const today = dayOf(Date.now(), z);
    const chip = i => i.kind === 'lesson' ? `<i class="cev" style="--c:${col(i)}"><b>${clock(i.due, z)}</b> ${esc(T ? first(i) : i.title)}</i>` : `<i class="cev hw"><b>Due</b> ${esc(T ? first(i) : i.title)}</i>`;
    const card = i => `<article class="card cday1 ${i.kind === 'lesson' ? '' : 'hw'}" style="--c:${col(i)}"><b>${i.kind === 'lesson' ? `${clock(i.due, z)} to ${clock(end(i), z)}` : `Homework due ${clock(i.due, z)}`}</b><span>${esc(i.title)}</span>${T ? `<span class="small mute">${esc(who(i.student_id)?.name || 'Student')}${i.kind === 'lesson' && who(i.student_id)?.zone ? `, ${when(i.due, zoneOf(who(i.student_id)), true)} for them` : ''}</span>` : ''}
      ${i.kind === 'lesson' ? buttons(i, T) : `<a class="linkb" href="#${T ? 'classes/' + esc(i.student_id) : 'classroom'}">Open the classroom</a>`}${T && i.kind === 'lesson' ? `<span class="cbtns"><button type="button" class="linkb" data-edit="${esc(i.id)}">Change</button><button type="button" class="linkb" data-off="${esc(i.id)}">Cancel this class</button></span>${mails ? told(mails[i.id], i) : ''}` : ''}</article>`;
    const sel = by[V.day] || [], soon = items.filter(i => i.kind === 'lesson' && end(i) > Date.now() && dayOf(i.due, z) !== V.day).slice(0, 5);
    X.app.innerHTML = `${head}${T && X.room.live ? alarm(mails, health, trouble) : ''}<div id="calform"></div><div class="calgrid"><section class="card cal"><div class="calbar"><button type="button" data-go="-1" aria-label="Month before">‹</button><h3 aria-live="polite">${fmt(f + 'T12:00Z', 'UTC', {month: 'long', year: 'numeric'})}</h3><button type="button" data-go="1" aria-label="Next month">›</button><button type="button" data-go="0">Today</button></div>
      <div class="calwk" aria-hidden="true">${Array.from({length: 7}, (_, i) => `<span>${fmt(Date.UTC(2024, 8, 1 + w0 + i, 12), 'UTC', {weekday: 'short'})}</span>`).join('')}</div>
      <div class="caldays">${Array.from({length: cells}, (_, i) => { const d = plus(f, i - lead), l = by[d] || [], out = d.slice(0, 7) !== f.slice(0, 7), n = l.filter(i => i.kind === 'lesson').length; return `<button type="button" data-day="${d}" class="${out ? 'out' : ''} ${d === today ? 'now' : ''} ${d === V.day ? 'on' : ''}" aria-pressed="${d === V.day}" aria-label="${fmt(d + 'T12:00Z', 'UTC', {weekday: 'long', day: 'numeric', month: 'long'})}${n ? `, ${n} class${n > 1 ? 'es' : ''}` : ''}${l.length - n ? ', homework due' : ''}"><span>${+d.slice(8)}</span>${l.slice(0, 3).map(chip).join('')}${l.length > 3 ? `<i class="cmore">${l.length - 3} more</i>` : ''}</button>`; }).join('')}</div></section>
      <aside><h3>${V.day === today ? 'Today' : fmt(V.day + 'T12:00Z', 'UTC', {weekday: 'long', day: 'numeric', month: 'long'})}</h3>${sel.map(card).join('') || `<p class="mute">No class on this day.${T ? ' <button type="button" class="linkb" id="calhere">Schedule one</button>' : ''}</p>`}${soon.length ? `<h3>Coming up</h3>${soon.map(i => `<button type="button" class="csoon" data-day="${dayOf(i.due, z)}" style="--c:${col(i)}"><b>${when(i.due, z)}</b><span>${T ? esc(first(i)) + ', ' : ''}${esc(i.title)}</span></button>`).join('')}` : ''}</aside></div>`;
    X.app.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { const d = b.dataset.day; V = {y: +d.slice(0, 4), m: +d.slice(5, 7), day: d}; const s = scrollY; paint(); scrollTo(0, s); $(`.caldays [data-day="${d}"]`)?.focus({preventScroll: true}); if (innerWidth < 900) $('.calgrid aside').scrollIntoView({block: 'nearest', behavior: 'smooth'}); });
    X.app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const g = +b.dataset.go; if (!g) V = {y: +today.slice(0, 4), m: +today.slice(5, 7), day: today}; else { const d = new Date(Date.UTC(V.y, V.m - 1 + g, 1)); V.y = d.getUTCFullYear(); V.m = d.getUTCMonth() + 1; } paint(); $(`[data-go="${g}"]`).focus({preventScroll: true}); });
    if (!T) return;
    X.app.querySelectorAll('[data-tell]').forEach(b => b.onclick = async () => { b.disabled = true; b.textContent = 'Sending...'; try { await X.room.mailAgain(b.dataset.tell); } catch (e) { console.warn(e); } await again(); });
    const ed = i => { schedule($('#calform'), X, {people, z, item: i, day: V.day, mail: X.room.live && !!mails, soon: !!(health?.clock && health.sender)}, async d => { if (d) V = {y: +d.slice(0, 4), m: +d.slice(5, 7), day: d}; await again(); }); $('#calform').scrollIntoView({block: 'center', behavior: 'smooth'}); };
    $('#calnew').onclick = () => ed(); const h = $('#calhere'); if (h) h.onclick = () => ed();
    X.app.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => ed(items.find(i => i.id === b.dataset.edit)));
    X.app.querySelectorAll('[data-off]').forEach(b => b.onclick = () => { const i = items.find(i => i.id === b.dataset.off); X.ask('Cancel this class?', `${esc(when(i.due, z))} with ${esc(first(i))}. It disappears from both calendars, and ${esc(first(i))} can no longer open its board.${X.room.live && mails ? ` ${esc(first(i))} gets an email about it.` : ''}`, 'Cancel the class', async () => { await X.room.drop(i); await again(); }, 'Keep it'); });
  };
  paint();
  // An email that is still waiting gets another try when the calendar is opened.
  if (T && X.room.live && mails && items.some(i => { const m = mails[i.id]; return m?.known && !m.mailed; })) send().catch(console.warn);
}
// Says what stops the emails to the students. Only the teacher sees it.
function alarm(mails, h, trouble) {
  const box = (a, b) => `<p class="fb bad plain"><strong>${a}</strong>${b}</p>`, run = 'run update-6.6.sql in the SQL Editor of Supabase, then refresh this page.';
  if (mails === null) return box('Students do not get emails about classes yet.', 'One step is left: ' + run); if (!h) return box('Reminders are not switched on yet.', 'One step is left: ' + run);
  if (trouble) return box('The email to the student did not go out.', esc(trouble) + ' Upload the files of the newest version to GitHub again, and look in Vercel whether the last deployment is Ready.');
  if (!h.clock || !h.sender) return box('The reminder 10 minutes before a class cannot go out.', `${h.clock ? 'pg_net is off. In Supabase open Database, then Extensions, and turn on pg_net.' : 'The clock is off. In Supabase open Integrations, then Cron, and turn it on.'} After that ${run}`);
  if (h.ran > 600) return box('The reminder 10 minutes before a class cannot go out.', `The clock in Supabase has not run for ${Math.round(h.ran / 60)} minutes. Please ${run}`);
  if (h.answer) return box('Supabase cannot reach your website, so the reminder 10 minutes before a class cannot go out.', `It calls ${esc(h.site)} and gets: ${esc(h.answer)}.`);
  return '';
}
// Was the student emailed about this class? Shown to the teacher.
function told(m, i) {
  const ahead = start(i) > Date.now(), S = (c, t) => `<span class="small ${c}">${t}</span>`, bell = m?.reminded ? S('mute', 'The reminder was sent') : m?.soon_note && m.soon_note !== 'skipped' ? S('need', reason(m.soon_note).replace('Not emailed', 'Reminder not sent')) : '';
  if (!m || m.known === false) return (ahead ? `<span class="small mute">The student has not been emailed about this class. <button type="button" class="linkb" data-tell="${esc(i.id)}">Email the student</button></span>` : '') + bell;
  return (m.note === 'skipped' ? '' : m.mailed ? S('mute', 'The student was emailed') : S(m.note ? 'need' : 'mute', reason(m.note))) + bell;
}
function reason(note) {
  const m = {note}, t = /^missing (.+)/.exec(note), r = /^resend (\d+)/.exec(note);
  return `${t ? `Not emailed yet: add ${esc(t[1])} in Vercel, then redeploy` : m.note === 'limit' ? 'Not emailed yet: 60 class emails went out today. It follows tomorrow' : r ? r[1] === '401' || r[1] === '400' ? 'Not emailed yet: Resend did not accept the key in Vercel' : r[1] === '403' ? 'Not emailed yet: Resend refused the sender. Check NOTIFY_FROM in Vercel' : r[1] === '429' ? 'Not emailed yet: the free limit of Resend is used up for now' : 'Not emailed yet. The website tries again' : m.note ? 'Not emailed yet. The website tries again' : 'The email is on its way'}`;
}
// After a change: look twice more, in case the email did not go out at once.
let timers = [];
function later(X, look) { timers.forEach(clearTimeout); timers = []; if (!X.room.live) return; timers = [2e4, 13e4].map(t => setTimeout(async () => { if (X.isOn()) try { await look(); } catch (e) { console.warn(e); } }, t)); }
// The form to plan a class or to change one.
function schedule(el, X, {people, z, item, day, mail, soon}, done) {
  if (!people.length) { el.innerHTML = '<div class="fb bad plain"><strong>No students yet.</strong>A student appears here after creating an account.</div>'; return; }
  const w = item ? wall(item.due, z) : (day < dayOf(Date.now(), z) ? dayOf(Date.now(), z) : day) + 'T17:00';
  el.innerHTML = `<form class="card cin calf" novalidate><h3>${item ? 'Change this class' : 'Schedule a class'}</h3><div class="grid3">
    <label>Student<select name="student" ${item ? 'disabled' : ''}>${people.map(p => `<option value="${esc(p.id)}" ${item?.student_id === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(X.nameOf(p.track))})</option>`).join('')}</select></label>
    <label>Day<input type="date" name="day" value="${w.slice(0, 10)}"></label><label>Start (${esc(city(z))} time)<input type="time" name="time" value="${w.slice(11)}"></label>
    <label>Minutes<input type="number" name="minutes" min="5" max="600" value="${item ? len(item) : 60}"></label><label>What is it about?<input name="title" maxlength="200" value="${esc(item?.title || '')}" placeholder="Geometry lesson"></label><label>Meeting link (optional)<input name="link" type="url" value="${esc(item?.link || '')}" placeholder="meet.google.com/..."></label>
    ${item ? '' : `<label>Pages of the board<input type="number" name="pages" min="1" max="30" value="5"></label><label>Repeat<select name="weeks"><option value="1">Only this class</option>${[2, 4, 6, 8, 12, 16, 24, 40].map(n => `<option value="${n}">Every week, ${n} classes</option>`).join('')}</select></label><label id="calkeep" hidden>When the clocks change<select name="keep"><option value="s">Same time for the student</option><option value="t">Same time for me</option></select></label>`}</div>
    <p class="calsee" role="status"></p><div class="row"><button class="pri">${item ? 'Save the change' : 'Put it in the calendar'}</button><button type="button" id="calno">Close</button></div><p class="small need" role="alert"></p></form>`;
  const f = el.querySelector('form'), g = n => f.elements[n], st = () => people.find(p => p.id === g('student').value), sz = () => zoneOf(st().zone ? st() : {zone: z});
  const see = () => { const t = moment(`${g('day').value}T${g('time').value}`, z), n = +(g('weeks')?.value || 1), s = st(); if (f.querySelector('#calkeep')) f.querySelector('#calkeep').hidden = n < 2 || !s.zone; f.querySelector('.calsee').innerHTML = isNaN(t) ? '' : s.zone ? `For ${esc(s.name.split(' ')[0])}: <b>${when(t, sz(), true)}</b>` : `${esc(s.name.split(' ')[0])} has not chosen a time zone yet. The website asks for it when they sign in.`; if (mail && !isNaN(t) && t + 36e5 > Date.now()) f.querySelector('.calsee').innerHTML += `${s.zone ? '.' : ''} ${esc(s.name.split(' ')[0])} gets ${n > 1 ? 'one email with all the dates' : item ? 'an email if the time changes' : 'an email about it'}${soon ? ', and a reminder 10 minutes before' + (n > 1 ? ' each class' : '') : ''}.`; };
  f.oninput = see; see(); el.querySelector('#calno').onclick = () => { el.innerHTML = ''; }; (item ? g('day') : g('student')).focus({preventScroll: true});
  f.onsubmit = async e => {
    e.preventDefault(); const err = f.querySelector('[role=alert]'), b = f.querySelector('.pri'), t0 = moment(`${g('day').value}T${g('time').value}`, z), typed = g('link').value.trim(), link = !typed || /^[a-z]+:/i.test(typed) ? typed : 'https://' + typed, mins = Math.round(+g('minutes').value), s = st();
    const bad = isNaN(t0) ? 'Choose the day and the time.' : !(mins >= 5 && mins <= 600) ? 'A class is 5 to 600 minutes long.' : link && !/^https?:\/\/\S+$/.test(link) ? 'A link starts with https://.' : !item && t0 + mins * MIN < Date.now() ? 'This time is already over.' : ''; err.textContent = bad; if (bad) return;
    const title = g('title').value.trim() || `Class with ${s.name.split(' ')[0]}`, was = b.textContent; b.disabled = true; b.textContent = 'Saving...';
    try {
      if (item) await X.room.patch(item.id, {title, due: new Date(t0).toISOString(), minutes: mins, link});
      else { const n = +g('weeks').value, kz = g('keep').value === 't' ? z : sz(), w0 = wall(t0, kz), pages = Math.max(1, Math.min(30, Math.round(+g('pages').value) || 5)); await X.room.post(Array.from({length: n}, (_, i) => ({student_id: s.id, kind: 'lesson', title, body: '', link, file: '', file_name: '', due: new Date(moment(plus(w0.slice(0, 10), 7 * i) + w0.slice(10), kz)).toISOString(), minutes: mins, pages}))); }
      el.innerHTML = ''; await done(dayOf(t0, z));
    } catch (x) { err.innerHTML = why(x, true); b.disabled = false; b.textContent = was; }
  };
}

/* ---------- the profile, and the question for the time zone ---------- */
function profile(X) {
  const me = X.me, z = zoneOf(me), P = me.plan || {};
  X.app.innerHTML = `<div class="pagehead"><div><span class="kicker">My profile</span><h2>${esc(me.name)}</h2></div></div>${X.note}<div class="card prof"><dl><dt>Section</dt><dd>${me.teacher ? 'All sections (teacher)' : esc(X.nameOf(me.track))}</dd>${me.teacher ? '' : `<dt>Plan</dt><dd>${me.premium ? 'Premium' : 'Free plan'}</dd><dt>Classes</dt><dd>${esc(P.classes || 'No classes booked')}</dd>`}</dl>
    <form class="cin"><label>My time zone<select name="zone">${options(z)}</select></label><p class="small mute">The calendar and all class times use this time zone. We ask for nothing else about where you live.</p><div class="row"><button class="pri">Save</button><span role="status" class="small"></span></div><p class="small need" role="alert"></p></form>${X.password ? '<p style="margin:18px 0 0"><a class="linkb" href="#password">Change my password</a></p>' : ''}</div>`;
  save(X, X.app.querySelector('form'), f => { f.querySelector('[role=status]').textContent = 'Saved.'; });
}
function save(X, f, ok) { f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('.pri'), a = f.querySelector('[role=alert]'); b.disabled = true; a.textContent = ''; try { await X.setZone(f.elements.zone.value); ok(f); } catch (x) { a.innerHTML = why(x, X.me.teacher); } b.disabled = false; }; }
function askZone(X) {
  if ($('#askzone')) return; const m = document.createElement('div'); m.className = 'modal'; m.id = 'askzone';
  m.innerHTML = `<div class="card" role="dialog" aria-modal="true" aria-labelledby="azh"><h3 id="azh">Which time zone are you in?</h3><p class="mute">Your calendar shows every class in your own time. You can change this later in My profile.</p><form class="cin"><label>My time zone<select name="zone">${options(guess())}</select></label><div class="row"><button class="pri">Save</button></div><p class="small need" role="alert"></p></form></div>`;
  document.body.append(m); m.querySelector('select').focus(); save(X, m.querySelector('form'), () => { m.remove(); X.again(); });
}

/* ---------- the list of whiteboards ---------- */
async function boards(X) {
  const T = X.me.teacher, z = zoneOf(X.me), head = `${T ? X.tabs : ''}<div class="pagehead"><div><span class="kicker">${T ? 'Admin' : esc(X.nameOf(X.me.track))}</span><h2>Whiteboard${T ? 's' : ''}</h2><p class="mute">${T ? 'You can open every board at any time. A student can use a board only from 5 minutes before the class until 5 minutes after it.' : 'Every class has its own board. It opens 5 minutes before the class and closes 5 minutes after it.'}</p></div></div>${X.note}`;
  X.app.innerHTML = head + '<div class="skel"><i></i><i></i></div>';
  try {
    if (!T) {
      const items = await X.room.items(X.me.id); if (!X.isOn()) return; const N = next(items), P = items.filter(i => i.kind === 'board').sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
      X.app.innerHTML = `${head}<div class="card bnext"><div><small class="mute">${N && isOpen(N) ? 'Open now' : 'Next board'}</small><h3>${N ? esc(N.title) : 'No class planned yet'}</h3>${N ? `<p>${when(N.due, z, true)}, ${len(N)} minutes</p>` : '<p class="mute">Your teacher puts your classes in the calendar.</p>'}</div>${N ? buttons(N) : ''}</div><h3 class="bh">Board work from your classes</h3>${P.map(i => `<div class="card brow"><div><b>${esc(i.title)}</b><span class="small mute">${when(i.created_at, z)}</span></div>${X.fileBtn(i.file, i.file_name)}</div>`).join('') || '<p class="mute">Your teacher can post the board here after a class.</p>'}`; return;
    }
    const [{boards: L, saved: O}, {items, students}] = await Promise.all([X.room.board.lists(), X.room.schedule()]); if (!X.isOn()) return;
    const nm = id => students.find(s => s.id === id)?.name || '', les = items.filter(i => i.kind === 'lesson' && end(i) + EARLY * MIN > Date.now()).sort((a, b) => start(a) - start(b)).slice(0, 6), it = b => items.find(i => i.id === b.item_id), ends = b => Math.max(Date.parse(b.first_at), it(b) ? start(it(b)) : 0) + DAY;
    const used = L.filter(b => b.first_at || !b.item_id).sort((a, b) => Date.parse(b.first_at || b.created_at) - Date.parse(a.first_at || a.created_at));
    X.app.innerHTML = `${head}<h3 class="bh">Next classes</h3>${les.map(i => `<div class="card brow"><div><b>${esc(nm(i.student_id))}: ${esc(i.title)}</b><span class="small mute">${when(i.due, z)}</span></div><a class="cbtn" href="#board/${esc(i.id)}">Open the board</a></div>`).join('') || '<p class="mute">No class is planned. <a href="#calendar">Schedule one in the calendar.</a></p>'}
      <h3 class="bh">Boards in use</h3><p class="mute">24 hours after the class a board is saved, emailed to you as a PDF and emptied.</p>${used.map(b => `<div class="card brow"><div><b>${esc([nm(b.student_id), b.title || 'My board'].filter(Boolean).join(': '))}</b><span class="small mute">${b.first_at ? `Will be saved ${when(ends(b), z)}` : 'Empty'}${b.student_id ? '' : ', only you can see it'}</span></div><a class="cbtn" href="#board/b-${esc(b.id)}">Open the board</a></div>`).join('') || '<p class="mute">Nothing is drawn on a board now.</p>'}
      <form class="row bnew"><input name="title" maxlength="200" placeholder="Name of a board just for you" aria-label="Name of the board"><input name="pages" type="number" min="1" max="30" value="5" aria-label="Number of pages"><span>pages</span><button>Make a board</button><span class="small need" role="alert"></span></form>
      <h3 class="bh">Saved boards</h3>${O.map(s => `<div class="card brow" data-s="${esc(s.id)}"><div><b>${esc([s.student_name, s.title || 'My board'].filter(Boolean).join(': '))}</b><span class="small mute">Saved ${when(s.saved_at, z)}${s.mailed_at ? ', emailed to you' : ''}</span></div><span class="cbtns"><button type="button" data-a="pdf">Download PDF</button>${s.student_id ? '<button type="button" data-a="post">Post to classroom</button>' : ''}<button type="button" class="linkb" data-a="drop">Delete</button></span></div>`).join('') || '<p class="mute">Saved boards appear here.</p>'}`;
    X.app.querySelector('.bnew').onsubmit = async e => { e.preventDefault(); const f = e.target; try { location.hash = '#board/b-' + await X.room.board.make(f.elements.title.value.trim() || 'My board', Math.max(1, Math.min(30, +f.elements.pages.value || 5))); } catch (x) { f.querySelector('[role=alert]').innerHTML = why(x, true); } };
    X.app.querySelectorAll('[data-a]').forEach(b => b.onclick = async () => {
      const s = O.find(s => s.id === b.closest('[data-s]').dataset.s), a = b.dataset.a, was = b.textContent;
      if (a === 'drop') return X.ask('Delete this saved board?', 'The copy on the website is removed for good. A PDF that was emailed to you stays in your inbox.', 'Delete it', async () => { await X.room.board.dropSaved(s.id); await boards(X); });
      b.disabled = true; b.textContent = 'One moment...'; try { const r = await X.room.board.savedStrokes(s.id), blob = await window.Board.pdf(s.title || 'Whiteboard', [s.student_name, s.class_at && when(s.class_at, z)].filter(Boolean).join(', '), s.pages, r); if (a === 'pdf') window.Board.download(blob, window.Board.fileName(`${s.title} ${s.student_name}`)); else await window.Board.postTo(X.room, s.student_id, s.title, blob); b.textContent = a === 'pdf' ? was : 'Posted'; } catch (x) { console.warn(x); b.textContent = 'That did not work'; } b.disabled = false;
    });
  } catch (e) { if (X.isOn()) X.app.innerHTML = head + `<div class="fb bad plain"><strong>The boards could not be loaded.</strong>${why(e, T)}</div>`; }
}
return {render, plan, profile, askZone, boards, buttons, zoneOf, when, clock, moment, wall, dayOf, city, short, next, known, guess};
})();
