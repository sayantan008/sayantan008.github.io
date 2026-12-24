/* The form for a question or special request (#ask), and Admin > Requests.
   Data: Supabase (supabase/update-6.6.sql). Without a database there are example messages in this browser. */
window.Ask = (() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const KIND = {question: 'Question', request: 'Special request'};
const HINT = {question: 'For example: which section fits my level, or how do the classes work?', request: 'For example: a different class time, extra practice on one topic, or help before a contest.'};
const mailto = () => document.querySelector('footer a[href^="mailto:"]')?.getAttribute('href').slice(7) || '';
const missing = e => /PGRST20[245]|42P01|42883|schema cache|does not exist/i.test(`${e?.code || ''} ${e?.message || e || ''}`);
const byMail = () => mailto() ? ` You can also write to <a href="mailto:${esc(mailto())}">${esc(mailto())}</a>.` : '';
const SQL = 'One setup step is left in Supabase: run update-6.6.sql once in the SQL Editor, then refresh this page.';
function why(e, X) {
  const m = `${e?.message || ''}`;
  if (missing(e)) return X.me?.teacher ? SQL : 'This form is not open yet.' + byMail();
  if (/ask_limit/.test(m)) return 'You have already sent 5 messages today. Please write again tomorrow.' + byMail();
  if (/ask_full/.test(m)) return 'The form has reached its limit for today.' + byMail();
  if (/ask_links/.test(m)) return 'Please use at most two links in your message.';
  if (/ask_email/.test(m)) return 'Please check your email address.';
  if (/ask_name/.test(m)) return 'Please write your name.';
  if (/ask_body/.test(m)) return 'Please write your question in a few words.';
  if (/fetch|network|load failed/i.test(m)) return 'Your message was not sent. Check your internet connection and try again.';
  return 'Your message was not sent. Please try again in a minute.' + byMail();
}

/* ---------- the form ---------- */
// What was typed stays there when the page is opened again.
let draft = {kind: 'question'};
function form(X) {
  const pupil = X.me && !X.me.teacher, shown = X.me?.teacher, at = Date.now();
  X.app.innerHTML = `<div class="askp"><div class="pagehead"><div><span class="kicker">${pupil ? 'Write to your teacher' : 'Contact'}</span><h2>Ask a question or send a special request</h2></div></div>
    ${shown ? `<p class="fb ok plain"><strong>This is the form that visitors see.</strong> Students see it without the name and email fields. The messages arrive in <a href="#requests">Admin, under Requests</a>.</p>` : ''}
    <form class="card cin" id="askf" novalidate>
      <fieldset class="askk"><legend>What is it about?</legend>${Object.entries(KIND).map(([k, l]) => `<label><input type="radio" name="kind" value="${k}" ${draft.kind === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>
      ${pupil ? '' : `<div class="ask2"><label>Your name<input name="name" autocomplete="name" maxlength="100" required value="${esc(draft.name)}"></label>
      <label>Your email<input name="email" type="email" autocomplete="email" inputmode="email" maxlength="200" required value="${esc(draft.email)}"></label></div>
      <label>Section (optional)<select name="track"><option value="">Not sure yet</option>${X.TRACKS.map(k => `<option value="${k}" ${draft.track === k ? 'selected' : ''}>${esc(X.nameOf(k))}</option>`).join('')}</select></label>`}
      <label>Your message<textarea name="body" rows="7" maxlength="3000" required placeholder="${HINT[draft.kind]}">${esc(draft.body)}</textarea></label>
      <label class="askw" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="need" role="alert"></p>
      <div class="row"><button class="pri">Send</button><span class="mute small">${pupil ? 'Your teacher answers in your classroom.' : 'Your email address is only used to answer you.'}</span></div>
    </form></div>`;
  const f = X.app.querySelector('#askf'), err = f.querySelector('.need'), el = f.elements;
  const keep = () => { draft = {kind: el.kind.value, name: el.name?.value, email: el.email?.value, track: el.track?.value, body: el.body.value}; };
  f.oninput = () => { keep(); el.body.placeholder = HINT[draft.kind]; err.textContent = ''; };
  const stop = (n, t) => { err.textContent = t; el[n].focus(); };
  f.onsubmit = async e => {
    e.preventDefault(); keep(); const v = {kind: draft.kind, name: (draft.name || '').trim(), email: (draft.email || '').trim(), track: draft.track || '', body: draft.body.trim()};
    if (!pupil && !v.name) return stop('name', 'Please write your name.');
    if (!pupil && !/^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"().]{2,}$/.test(v.email)) return stop('email', 'Please check your email address.');
    if (v.body.length < 5) return stop('body', 'Please write your question in a few words.');
    const b = f.querySelector('.pri'); b.disabled = true; b.textContent = 'Sending…';
    try {
      // Programs that fill in every field, or send at once, are not people.
      if (!el.website.value && Date.now() - at > 1500) await X.store.ask(v);
      draft = {kind: 'question', name: draft.name, email: draft.email};
      if (f.isConnected) sent(X, v, pupil);
    } catch (x) { console.warn(x); err.innerHTML = why(x, X); b.disabled = false; b.textContent = 'Send'; }
  };
}
function sent(X, v, pupil) {
  X.app.querySelector('.askp').innerHTML = `<div class="card askok" role="status" tabindex="-1"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="var(--okbg)"/><path d="M20 33l8 8 17-18" fill="none" stroke="var(--ok)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <h2>Your ${v.kind === 'request' ? 'request' : 'question'} has been sent</h2><p>${pupil ? 'Your teacher will answer in your classroom.' : `The answer will come to <b>${esc(v.email)}</b>.`}</p>
    <blockquote>${esc(v.body)}</blockquote>
    <div class="row"><a class="cbtn" href="${X.me ? (X.me.teacher ? '#requests' : '#classroom') : '#olympiad'}">${X.me ? (X.me.teacher ? 'See it in Admin' : 'Open my classroom') : 'Look at the contests'}</a><button type="button" id="askmore">Send another message</button></div></div>`;
  X.app.querySelector('#askmore').onclick = () => form(X); X.app.querySelector('.askok').focus({preventScroll: true}); scrollTo(0, 0);
}

/* ---------- Admin > Requests ---------- */
let show = 'new';
const day = t => new Date(t).toLocaleString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true}).replace(/\b(am|pm)\b/, x => x.toUpperCase());
async function list(X) {
  const head = X.tabs + `<div class="pagehead"><div><span class="kicker">Admin</span><h2>Questions and special requests</h2></div><a class="linkb" href="#ask">See the form</a></div>`;
  X.app.innerHTML = head + '<div class="skel"><i></i><i style="height:180px"></i></div>'; let rows;
  try { rows = await X.store.requests(); } catch (e) { if (X.isOn()) X.app.innerHTML = head + `<div class="fb bad plain"><strong>${missing(e) ? 'One setup step is left.' : 'The messages could not be loaded.'}</strong>${missing(e) ? SQL : 'Check your internet connection and refresh this page.'}</div>`; return; }
  if (!X.isOn()) return;
  X.app.innerHTML = head + `${X.store.demo ? '<p class="fb ok plain"><strong>This is an example.</strong> The website is not connected to the database here, so no message is emailed.</p>' : ''}<div class="wfilter" id="askt"></div><div id="askl"></div>`;
  const draw = () => {
    const n = {new: rows.filter(r => !r.done).length, done: rows.filter(r => r.done).length, all: rows.length}, L = {new: 'To answer', done: 'Answered', all: 'All'};
    X.app.querySelector('#askt').innerHTML = Object.keys(L).map(k => `<button type="button" data-s="${k}" class="${show === k ? 'on' : ''}" aria-pressed="${show === k}">${L[k]} <b>${n[k]}</b></button>`).join('');
    const l = rows.filter(r => show === 'all' || r.done === (show === 'done'));
    X.app.querySelector('#askl').innerHTML = l.map(r => `<article class="card cpost ${r.kind === 'request' ? 'k-lesson' : ''}" style="--rc:${r.track ? X.colorOf(r.track)[0] : 'var(--acc2)'}" data-id="${r.id}">
      <div class="ctop"><span class="ckind">${KIND[r.kind]}</span><span class="mute small">${day(r.created_at)}</span><span class="tag" style="--c:#4a5078">${r.user_id ? 'Student' : 'Visitor'}</span>${r.track ? `<span class="tag" style="--c:var(--rc)">${esc(X.nameOf(r.track))}</span>` : ''}</div>
      <h3>${esc(r.name)}</h3>${r.email ? `<p class="askm">${esc(r.email)}</p>` : ''}<div class="csay">${esc(r.body)}</div>
      <div class="cextra">${r.user_id ? `<a class="cbtn" href="#classes/${esc(r.user_id)}">Answer in the classroom</a>` : `<a class="cbtn" href="mailto:${esc(encodeURIComponent(r.email).replace(/%40/g, '@'))}?subject=${encodeURIComponent('Your ' + (r.kind === 'request' ? 'request' : 'question') + ' to Subarna Ghosh')}&body=${encodeURIComponent('Dear ' + r.name + ',\n\n\n\nYou wrote:\n' + r.body.slice(0, 800))}">Reply by email</a>`}
        <button type="button" data-a="done">${r.done ? 'Mark as not answered' : 'Mark as answered'}</button><button type="button" class="linkb" data-a="del">Delete</button>${X.store.demo ? '' : `<span class="mute small">${r.mailed_at ? 'Emailed to you' : 'Not emailed yet'}</span>`}</div></article>`).join('')
      || `<div class="card cempty"><b>${show === 'done' ? 'Nothing here yet' : 'No messages to answer'}</b><p class="mute">Questions and special requests from the website appear here.</p></div>`;
    X.badge(n.new);
  };
  draw();
  X.app.querySelector('#askt').onclick = e => { const b = e.target.closest('button'); if (b) { show = b.dataset.s; draw(); X.app.querySelector(`[data-s=${show}]`).focus(); } };
  X.app.querySelector('#askl').onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const r = rows.find(r => r.id === b.closest('[data-id]').dataset.id);
    if (b.dataset.a === 'del') return X.ask('Delete this message?', `The message from ${esc(r.name)} will be removed for good.`, 'Delete', async () => { await X.store.dropRequest(r.id); rows = rows.filter(x => x !== r); draw(); });
    b.disabled = true;
    try { await X.store.markRequest(r.id, !r.done); r.done = !r.done; draw(); } catch (x) { console.warn(x); b.disabled = false; b.textContent = 'That did not work. Try again'; }
  };
}

/* ---------- storage ---------- */
function live(sb) {
  const ok = ({data, error}) => { if (error) throw error; return data; }, one = d => { if (!d?.length) throw new Error('Not allowed'); };
  return {
    async ask(v) {
      const m = ok(await sb.rpc('send_request', v));
      // The message is saved now. If the email does not go out here, the database tries again by itself.
      const post = () => fetch('/api/request', {method: 'POST', keepalive: true, headers: {'content-type': 'application/json'}, body: JSON.stringify({id: m.id, token: m.token})});
      post().catch(e => console.warn('email', e));
    },
    async requests() { return ok(await sb.from('requests').select('id,user_id,kind,name,email,track,body,done,created_at,mailed_at').order('created_at', {ascending: false}).limit(500)); },
    async waiting() { const {count, error} = await sb.from('requests').select('id', {count: 'exact', head: true}).eq('done', false); if (error) throw error; return count || 0; },
    async markRequest(id, done) { one(ok(await sb.from('requests').update({done}).eq('id', id).select('id'))); },
    async dropRequest(id) { one(ok(await sb.from('requests').delete().eq('id', id).select('id'))); }
  };
}
function example(ls, me, track) {
  const ago = h => new Date(Date.now() - h * 36e5).toISOString(), KEY = 'amc8.requests';
  const all = () => ls.get(KEY) || [
    {id: 'ex1', kind: 'question', name: 'Example parent', email: 'parent@example.com', track: 'amc8', body: 'My daughter is in grade 6 and likes puzzles. Is AMC 8 the right place to start, or should she try Math Kangaroo first?', done: false, created_at: ago(3)},
    {id: 'ex2', user_id: 'ex-1-' + track(), kind: 'request', name: 'Maya (example)', email: '', track: track(), body: 'Could we move next week\'s class one hour later? I have a school concert.', done: false, created_at: ago(26)},
    {id: 'ex3', kind: 'question', name: 'Example student', email: 'student@example.com', track: 'calculus', body: 'Do you also help with university calculus homework?', done: true, created_at: ago(90)}];
  return {
    demo: true,
    async ask(v) { const u = me(); ls.set(KEY, [{...v, id: 'r' + Date.now(), ...(u && !u.teacher ? {user_id: u.id, name: u.name, email: '', track: u.track} : {}), done: false, created_at: new Date().toISOString()}, ...all()]); },
    async requests() { return all(); }, async waiting() { return all().filter(r => !r.done).length; },
    async markRequest(id, done) { ls.set(KEY, all().map(r => r.id === id ? {...r, done} : r)); }, async dropRequest(id) { ls.set(KEY, all().filter(r => r.id !== id)); }
  };
}
return {form, list, live, example};
})();
