// Admin > Write problems: write a problem in LaTeX, add a picture, choose its section, and save it to the site.
// Admin > All problems: every problem on the site, with search, Edit, Hide and Restore original.
// Saved problems go to the database (Supabase table "problems"), so nothing has to be uploaded or deployed.
window.Writer = (() => {
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const LET = 'ABCDE', USES = [['practice', 'Practice'], ['sheet', 'Worksheets'], ['test', 'Mock tests']];
const KINDS = [['choice', 'Choices A to E'], ['number', 'Number answer'], ['proof', 'Proof or written answer']];
const empty = () => ({id: '', track: '', uses: ['practice', 'sheet', 'test'], topic: '', newTopic: false, sub: '', diff: 2, kind: 'choice', q: '', choices: ['', '', '', '', ''], ans: '', num: '', sol: '', hint: '', img: '', live: true});
// Symbol buttons: label (LaTeX), inserted text, where the cursor lands (| marks it).
const KEYS = [['\\frac ab', '\\frac{|}{}', 'Fraction'], ['\\sqrt x', '\\sqrt{|}', 'Square root'], ['x^n', '^{|}', 'Power'], ['x_n', '_{|}', 'Subscript'], ['\\times', '\\times ', 'Times'], ['\\cdot', '\\cdot ', 'Dot'], ['\\le', '\\le ', 'Less than or equal'], ['\\ge', '\\ge ', 'Greater than or equal'], ['\\ne', '\\ne ', 'Not equal'], ['\\pi', '\\pi ', 'Pi'], ['\\theta', '\\theta ', 'Theta'], ['90^\\circ', '^\\circ ', 'Degrees'], ['\\angle', '\\angle ', 'Angle'], ['\\triangle', '\\triangle ', 'Triangle'], ['\\binom nk', '\\binom{|}{}', 'Binomial'], ['\\sum', '\\sum_{|}^{}', 'Sum'], ['\\int', '\\int_{|}^{}\\,dx', 'Integral'], ['\\equiv', '\\equiv | \\pmod{}', 'Congruence'], ['\\lfloor x\\rfloor', '\\lfloor |\\rfloor', 'Floor']];
let F = null, X = null, allRows = [], flash = '', err = '', note = '', filter = '', busy = false, blob = null, blobURL = '', focused = 'q', tried = false, back = '';

const text = {practice: 'Practice', sheet: 'Worksheets', test: 'Mock tests'};
// A problem is either in practice, worksheets and mock tests (any of the three) or only on the Adaptive page.
const adaptive = () => F.uses.includes('adaptive');
// The 1,000 ready-made adaptive problems stay on that page. A copy can go anywhere.
const inSet = id => /^aq-/.test(id);
const canTest = () => !F.track || X.testable(F.track, {kind: F.kind});
const draft = () => { try { localStorage.setItem('amc8.draft', JSON.stringify(F)); } catch {} };
const setImage = b => { if (blobURL) URL.revokeObjectURL(blobURL); blob = b; blobURL = b ? URL.createObjectURL(b) : ''; };

async function render(ctx) {
  X = ctx;
  if (!F) { F = Object.assign(empty(), X.ls.get('amc8.draft') || {}); if (!X.SECT[F.track]) F.track = ''; }
  if (X.start && !F.id) { F.track = X.start; startKind(); }
  if (F.track) { try { await (F.of ? X.loadAll : X.loadBank)(F.track); } catch {} if (!X.isOn()) return; }
  if (F.of && !origin()) { F = empty(); draft(); }
  if (copyTo) { const {f, fig, src} = copyTo; copyTo = null; copy(f); if (fig || src) { try { setImage(src ? dataBlob(src) : await drawingBlob(fig)); draw(); } catch {} } await reload(); return; }
  draw(); await reload();
}
// The built-in problem that is being edited, as it was first written.
const origin = () => { const p = F.of && X.every(F.track).find(p => p.id === F.of); return p ? p.base || p : null; };
async function reload() {
  try { allRows = (await X.store.problems()).map(X.fromRow).sort((a, b) => b.at - a.at); err = ''; } catch (e) { err = e; }
  if (X.isOn()) { drawList(); const s = $('#wsetup'); if (s) s.innerHTML = setup(); }
}
// The table is missing until the SQL has been run once in Supabase.
const missing = e => /PGRST205|42P01|schema cache|does not exist|Bucket not found/i.test(`${e?.code || ''} ${e?.message || e || ''}`);
// A new section needs one more line of SQL before problems can be saved in it.
const newSec = e => /23514|problems_track_check/.test(`${e?.code || ''} ${e?.message || e || ''}`);
const why = e => missing(e) ? 'One setup step is left in Supabase: run problems-5.2.sql once in the SQL Editor.' : newSec(e) ? 'One setup step is left for this new section: open Supabase, choose SQL Editor, paste the text of sections-5.4.sql and press Run.' : esc(e?.message || e || '');
const setup = () => !err ? '' : missing(err) ? `<div class="fb bad plain"><strong>One setup step is left.</strong>Open Supabase, choose SQL Editor, paste the text of <b>problems-5.2.sql</b> and press Run. Then refresh this page. Your draft is kept in this browser.</div>` : `<div class="fb bad plain"><strong>Your saved problems could not be loaded.</strong>${esc(err.message || err)}</div>`;

function startKind() {
  const blank = !F.choices.some(c => c.trim()) && !F.num;
  if (blank && F.track) F.kind = X.SECT[F.track].proof ? 'proof' : /^(aime|mathcounts)$/.test(F.track) ? 'number' : 'choice';
}
const topicsOf = k => [...new Set(X.subs(k).map(x => x.topic))];

function draw() {
  const c = F.track ? X.colorOf(F.track) : null, list = F.track ? topicsOf(F.track) : [];
  if (F.topic && !list.includes(F.topic)) F.newTopic = true;
  const O = origin(), art = F.img === 'keep' && (O?.fig || O?.img), hasPic = blobURL || art || (F.img && F.img !== 'keep');
  const subs = F.track ? X.subs(F.track).filter(x => x.topic === F.topic).map(x => x.sub) : [];
  X.app.innerHTML = `${X.tabs}<div class="pagehead"><div><span class="kicker">Admin</span><h2>${F.id ? 'Edit a problem' : 'Write a problem'}</h2><p class="mute">${F.of ? 'This problem came with the site. Your version replaces it for students, and you can bring the original back at any time.' : 'Type it in LaTeX, check the preview, and save. Students of the section get it the next time they open the site.'}</p></div></div>
  <div id="wsetup">${setup()}</div><div id="wnote" role="status">${note}</div>
  <div class="writer"><form class="card wform2" onsubmit="return false" autocomplete="off">
    <fieldset class="wsecs"><legend>${F.of ? 'Section' : 'Add to which section?'}</legend><div>${X.TRACKS.map(k => `<button type="button" data-k="${k}" class="${k === F.track ? 'on' : ''}" aria-pressed="${k === F.track}" ${F.of && k !== F.track ? 'disabled' : ''} style="--c:${X.colorOf(k)[0]}">${esc(X.nameOf(k))}</button>`).join('')}</div>
      <p class="small ${F.track ? 'mute' : 'need'}">${F.of ? `This problem stays in ${esc(X.nameOf(F.track))}. To use it in another section too, press Copy in All problems.` : F.track ? `Only ${esc(X.nameOf(F.track))} students will see this problem.` : 'Choose a section first. Each one has its own practice, worksheets and mock tests.'}</p></fieldset>
    <fieldset><legend>Where do students get it?</legend>${inSet(F.of) ? `<p class="small mute" style="margin:0">Only on the <b>Adaptive</b> page of ${esc(X.nameOf(F.track))}. To use it in practice, worksheets or tests too, press Copy in All problems.</p>` : `<div class="wplace">${[['', 'Practice, worksheets and tests', 'The usual place for a problem.'], ['1', 'Adaptive only', 'It appears on the Adaptive page and nowhere else.']].map(([v, l, d]) => `<button type="button" data-place="${v}" class="${!!v === adaptive() ? 'on' : ''}" aria-pressed="${!!v === adaptive()}"><b>${l}</b><span>${d}</span></button>`).join('')}</div>
      ${adaptive() ? '<p class="small mute">Adaptive gives it to a student who needs this topic and level. Adaptive is part of Premium.</p>' : `<div class="wuses">${USES.map(([u, l]) => { const off = u === 'test' && !canTest(); return `<label class="ck ${off ? 'off' : ''}"><input type="checkbox" data-u="${u}" ${F.uses.includes(u) && !off ? 'checked' : ''} ${off ? 'disabled' : ''}> ${l}</label>`; }).join('')}</div>${canTest() ? '' : `<p class="small mute">${X.SECT[F.track].proof ? `Mock tests in ${esc(X.nameOf(F.track))} are made of proofs only.` : 'Mock tests in this section have no proofs, because the site marks them by itself.'}</p>`}`}`}</fieldset>
    <div class="grid3">
      <label>Topic<select id="wtopic" ${F.track ? '' : 'disabled'}><option value="">${F.track ? 'Choose a topic' : 'Choose a section first'}</option>${list.map(t => `<option ${t === F.topic && !F.newTopic ? 'selected' : ''}>${esc(t)}</option>`).join('')}<option value="+new" ${F.newTopic ? 'selected' : ''}>Add a new topic</option></select>${F.newTopic ? `<input id="wnewtopic" maxlength="80" placeholder="Name of the new topic" value="${esc(F.topic)}">` : ''}</label>
      <label>Subtopic<input id="wsub" list="wsubs" maxlength="80" placeholder="Pick one or type a new one" value="${esc(F.sub)}" ${F.track ? '' : 'disabled'}><datalist id="wsubs">${subs.map(s => `<option value="${esc(s)}">`).join('')}</datalist></label>
      <label>Difficulty<select id="wdiff">${[[1, 'Warm-up'], [2, 'Core'], [3, 'Challenge']].map(([v, l]) => `<option value="${v}" ${v === +F.diff ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    </div>
    <fieldset><legend>Kind of answer</legend><div class="wkinds">${KINDS.map(([k, l]) => `<button type="button" data-kind="${k}" class="${k === F.kind ? 'on' : ''}" aria-pressed="${k === F.kind}">${l}</button>`).join('')}</div></fieldset>
    <div class="wkeys" role="group" aria-label="Insert a symbol">${KEYS.map(([t, , n], i) => `<button type="button" data-key="${i}" title="${n}" aria-label="${n}">${window.TX.tex(t)}</button>`).join('')}</div>
    <label>Problem<textarea id="wq" rows="7" placeholder="Let $x$ and $y$ be positive integers with $x^2 - y^2 = 45$. How many pairs $(x, y)$ are there?">${esc(F.q)}</textarea></label>
    <p class="small mute tip">Put formulas between dollar signs, like <code>$x^2+1$</code>. Use <code>$$ $$</code> for a formula on its own line and <code>\\$</code> for money. If you paste a problem with its choices (A) to (E), they move to their own boxes.</p>
    <div class="wpic" id="wpic" tabindex="0" role="group" aria-label="Picture"><div>${art ? `<span class="wart">${X.figOf(O)}</span>` : hasPic ? `<img src="${esc(blobURL || F.img)}" alt="Picture you added">` : ''}<span><b>Picture</b> <span class="mute small">${art ? 'This is the drawing that came with the problem.' : 'Optional. Drop it here, paste it, or choose a file.'}</span></span></div><span class="row" style="margin:0"><button type="button" id="wfile">${hasPic ? 'Change picture' : 'Choose picture'}</button>${hasPic ? '<button type="button" id="wnopic" class="ghost">Remove</button>' : ''}</span><input type="file" id="wfilein" accept="image/*" hidden></div>
    ${F.kind === 'choice' ? `<fieldset class="wch"><legend>Choices. Tap the letter of the right one.</legend>${F.choices.map((v, i) => `<div><button type="button" data-right="${i}" class="${String(F.ans) === String(i) ? 'on' : ''}" aria-pressed="${String(F.ans) === String(i)}" aria-label="${LET[i]} is the right answer">${LET[i]}</button>${O?.cfig ? `<span class="wpicch">${X.chText(O, i)}</span>` : ''}<input ${O?.cfig ? 'hidden' : ''} data-c="${i}" value="${esc(v)}" placeholder="${['$12$', '$\\frac{3}{4}$', '', '', ''][i]}" aria-label="Choice ${LET[i]}"></div>`).join('')}</fieldset>`
      : F.kind === 'number' ? `<label class="wnum">Right answer<input id="wnum" inputmode="text" maxlength="12" placeholder="${F.track === 'aime' ? '0 to 999' : '42'}" value="${esc(F.num)}"></label>` : ''}
    <label>${F.kind === 'proof' ? 'Full solution' : 'Solution'}<textarea id="wsol" rows="5" placeholder="Factor: $(x-y)(x+y) = 45$, and ...">${esc(F.sol)}</textarea></label>
    <label>Hint (optional)<input id="whint" value="${esc(F.hint)}" placeholder="Factor the left side."></label>
    <div id="wissues"></div>
    <div class="row wacts"><button type="button" class="pri" id="wsave" style="${c ? `background:${c[0]}` : ''}">${busy ? 'Saving...' : F.id ? 'Save changes' : F.track ? `Add to ${esc(X.nameOf(F.track))}${adaptive() ? ' Adaptive' : ''}` : 'Add to the site'}</button>
      <button type="button" id="whide">${F.id ? F.live ? 'Save and hide' : 'Save and show' : 'Save, but keep hidden'}</button><button type="button" class="ghost" id="wclear">${F.id ? 'Cancel editing' : 'Clear the form'}</button></div>
  </form><aside class="wprev"><h3>What students see</h3><div id="wcard"></div></aside></div>
  <section id="wlist"></section>`;
  wire(); preview(); drawList();
}

function wire() {
  const again = f => { const y = scrollY; f(); draft(); draw(); scrollTo(0, y); };
  const on = (id, key, f) => { const el = $(id); if (el) el.oninput = () => { F[key] = el.value; f?.(el); draft(); preview(); }; };
  X.app.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
    const k = b.dataset.k; if (k === F.track) return;
    try { await X.loadBank(k); } catch { return; }
    again(() => { F.track = k; if (!topicsOf(k).includes(F.topic)) { F.topic = ''; F.sub = ''; F.newTopic = false; } startKind(); });
  });
  X.app.querySelectorAll('[data-place]').forEach(b => b.onclick = () => { if (!!b.dataset.place !== adaptive()) again(() => { F.uses = b.dataset.place ? ['adaptive'] : empty().uses; }); X.app.querySelector('[data-place].on').focus({preventScroll: true}); });
  X.app.querySelectorAll('[data-u]').forEach(b => b.onchange = () => { F.uses = b.checked ? [...new Set([...F.uses, b.dataset.u])] : F.uses.filter(u => u !== b.dataset.u); draft(); issues(); });
  X.app.querySelectorAll('[data-kind]').forEach(b => b.onclick = () => again(() => { F.kind = b.dataset.kind; }));
  $('#wtopic').onchange = e => again(() => { F.newTopic = e.target.value === '+new'; F.topic = F.newTopic ? '' : e.target.value; F.sub = ''; });
  on('#wnewtopic', 'topic'); on('#wsub', 'sub'); on('#wdiff', 'diff'); on('#wq', 'q'); on('#wsol', 'sol'); on('#whint', 'hint'); on('#wnum', 'num');
  X.app.querySelectorAll('[data-c]').forEach(el => el.oninput = () => { F.choices[+el.dataset.c] = el.value; draft(); preview(); });
  X.app.querySelectorAll('[data-right]').forEach(b => b.onclick = () => again(() => { F.ans = +b.dataset.right; }));
  // Remember the last box that was typed in, so a symbol button knows where to insert.
  X.app.querySelectorAll('#wq,#wsol,#whint,[data-c]').forEach(el => el.onfocus = () => { focused = el.id || `[data-c="${el.dataset.c}"]`; });
  X.app.querySelectorAll('[data-key]').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => insert(KEYS[+b.dataset.key][1]); });
  $('#wq').onpaste = e => {
    const t = e.clipboardData?.getData('text/plain') || '', got = t && window.TX.takeChoices(t); if (!got) return;
    e.preventDefault();
    const el = e.target; again(() => { F.q = (el.value.slice(0, el.selectionStart) + got.stem + el.value.slice(el.selectionEnd)).trim(); F.choices = LET.split('').map((_, i) => got.choices[i] || ''); F.kind = 'choice'; F.ans = ''; });
    say('The choices moved to their own boxes. Now tap the letter of the right one.');
  };
  const drop = $('#wpic');
  $('#wfile').onclick = () => $('#wfilein').click();
  $('#wfilein').onchange = e => addPicture(e.target.files[0]);
  $('#wnopic')?.addEventListener('click', () => { setImage(null); again(() => { F.img = ''; }); });
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); addPicture(e.dataTransfer.files[0]); };
  X.app.querySelector('.wform2').onpaste = e => { const f = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith('image/')); if (f) { e.preventDefault(); addPicture(f); } };
  $('#wsave').onclick = () => save(F.id ? F.live : true); $('#whide').onclick = () => save(F.id ? !F.live : false);
  $('#wclear').onclick = () => { const to = F.id && back; note = ''; tried = false; back = ''; clear(); if (to) location.hash = to; else { draw(); scrollTo(0, 0); } };
}
function clear(keep) { const k = keep ? {track: F.track, topic: F.topic, newTopic: false, sub: F.sub, diff: F.diff, uses: F.uses, kind: F.kind} : {}; F = Object.assign(empty(), k); setImage(null); draft(); }
function say(t) { note = `<div class="fb ok plain">${esc(t)}</div>`; const n = $('#wnote'); if (n) n.innerHTML = note; note = ''; }

function insert(tpl) {
  const el = $(focused.startsWith('[') ? focused : '#' + focused) || $('#wq'), v = el.value, a = el.selectionStart ?? v.length, b = el.selectionEnd ?? a;
  // Outside a formula the symbol brings its own dollar signs.
  const inside = (v.slice(0, a).replace(/\\\$/g, '').match(/\$/g) || []).length % 2 === 1;
  const sel = v.slice(a, b); let t = tpl.includes('|') ? tpl : tpl + '|';
  if (!inside && /^[\^_]/.test(t)) t = 'x' + t;
  t = t.replace('|', () => sel + '\u0000'); if (!inside) t = '$' + (t.endsWith(' \u0000') ? t.replace(' \u0000', '\u0000') : t) + '$';
  const at = a + t.indexOf('\u0000'); el.value = v.slice(0, a) + t.replace('\u0000', '') + v.slice(b);
  el.focus(); el.setSelectionRange(at, at); el.dispatchEvent(new Event('input'));
}

// Shrinks the picture in the browser, so pages stay quick.
async function addPicture(file) {
  if (!file) return;
  try {
    const url = URL.createObjectURL(file), im = new Image(); im.src = url; await im.decode();
    const max = X.store.imagePx || 1000, k = Math.min(1, max / Math.max(im.naturalWidth || max, im.naturalHeight || max)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round((im.naturalWidth || max) * k)); c.height = Math.max(1, Math.round((im.naturalHeight || max) * k));
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    const make = (t, q) => new Promise(r => c.toBlob(r, t, q));
    let b = await make('image/webp', .9); if (!b || b.type !== 'image/webp') b = await make('image/jpeg', .9);
    setImage(b); const y = scrollY; draw(); scrollTo(0, y);
  } catch { const n = $('#wnote'); n.innerHTML = '<div class="fb bad plain">That file could not be opened as a picture. Please use a PNG or JPG.</div>'; n.scrollIntoView({block: 'center'}); }
}

const asProblem = () => ({...(origin()?.cfig ? {cfig: origin().cfig} : {}), ...(F.img === 'keep' && origin()?.fig ? {fig: origin().fig} : {}), ...(F.img === 'keep' && origin()?.alt ? {alt: origin().alt} : {}), id: F.id || 'new', topic: F.topic, sub: F.sub, diff: +F.diff, ...(F.kind === 'choice' ? {} : {kind: F.kind}), q: F.q, choices: F.choices.slice(0, lastChoice() + 1), ans: F.kind === 'number' ? F.num : F.ans, sol: F.sol, hint: F.hint, img: F.img === 'keep' ? origin()?.img || '' : F.img, x: 1, r: 1, own: 1});
const lastChoice = () => F.choices.reduce((m, c, i) => c.trim() ? i : m, -1);
const numOf = v => String(v).trim().replace(/[−–]/g, '-').replace(/,/g, '');
function wrong() {
  const out = [], has = v => v.trim();
  if (!F.track) out.push('Choose the section this problem belongs to.');
  if (!F.uses.filter(u => u !== 'test' || canTest()).length) out.push('Tick at least one place to use it: practice, worksheets or mock tests.');
  if (F.track && !has(F.topic)) out.push('Choose a topic.');
  if (F.track && !has(F.sub)) out.push('Give it a subtopic.');
  if (!has(F.q)) out.push('Write the problem.');
  if (F.kind === 'choice') {
    const n = lastChoice() + 1, c = F.choices.slice(0, n).map(v => v.trim());
    if (n < 2) out.push('Write at least two choices.'); else if (c.some(v => !v)) out.push('One choice in the middle is empty.');
    else if (new Set(c).size < n) out.push('Two choices are the same.');
    if (F.ans === '' || +F.ans >= n) out.push('Tap the letter of the right choice.');
  }
  if (F.kind === 'number') { const v = numOf(F.num); if (v === '' || !isFinite(+v)) out.push('Type the right answer as a number, such as 42 or -1.5.'); else if (F.track === 'aime' && !/^\d{1,3}$/.test(v)) out.push('An AIME answer is a whole number from 0 to 999.'); else if (F.track === 'mathcounts' && !/^\d{1,9}$/.test(v)) out.push('In this section students can type whole numbers only. Use choices for any other answer.'); }
  if (!has(F.sol)) out.push('Write the solution. Students read it after they answer.');
  return out;
}
const latex = () => [['Problem', F.q], ...(F.kind === 'choice' ? F.choices.map((c, i) => ['Choice ' + LET[i], c]) : []), ['Solution', F.sol], ['Hint', F.hint]].flatMap(([n, v]) => window.TX.check(v).map(m => `${n}: ${m}`));
function issues() {
  const el = $('#wissues'); if (!el) return;
  const bad = [...(tried ? wrong() : []), ...latex()];
  el.innerHTML = bad.length ? `<div class="fb bad plain"><strong>${tried ? 'Before it can be saved' : 'Check the LaTeX'}</strong><ul>${bad.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>` : '';
}
function preview() {
  const p = asProblem(), T = window.TX; if (blobURL) p.img = p.fig = '';
  const pic = blobURL ? `<figure class="pfig photo"><img src="${blobURL}" alt="Picture for this problem"></figure>` : X.figOf(p);
  $('#wcard').innerHTML = `<div class="card pcard" style="${X.style(F.topic || 'Algebra')}"><i class="tape"></i><div class="meta"><span>${esc(F.topic || 'Topic')} · ${esc(F.sub || 'Subtopic')}</span><span>${X.chip(+F.diff)}</span></div>
    <p class="q">${F.q.trim() ? T.rich(F.q) : '<span class="mute">Your problem appears here as you type.</span>'}</p>${pic}
    ${F.kind === 'choice' ? (lastChoice() >= 0 ? `<div class="choices">${p.choices.map((c, i) => `<div class="pch ${String(F.ans) === String(i) ? 'good' : ''}"><b>${LET[i]}</b>${p.cfig ? X.chText(p, i) : `<span class="cht">${T.rich(c, true)}</span>`}</div>`).join('')}</div>` : '') : F.kind === 'number' ? `<div class="ansrow bigans"><b>Your answer</b><span class="nbox">${esc(F.num) || '?'}</span></div>` : ''}
    ${F.hint.trim() ? `<div class="hintbox"><b>Hint</b> ${T.rich(F.hint)}</div>` : ''}${F.sol.trim() ? `<div class="fb plain proof"><strong>Solution</strong><span class="sol">${T.rich(F.sol)}</span></div>${X.flowOf({...p, r: 1, hint: F.hint}, true)}` : ''}</div>`;
  issues();
}

async function save(live) {
  if (busy) return; tried = true; issues();
  if (wrong().length || latex().length) { $('#wissues').scrollIntoView({block: 'center', behavior: 'smooth'}); return; }
  busy = true; $('#wsave').textContent = 'Saving...'; $('#wsave').disabled = $('#whide').disabled = true;
  const pre = X.prefix[F.track] || 'a8', old = F.id, mine = allRows.find(r => r.id === old);
  // Moving a problem to another section gives it a new id there and takes the old one away.
  const id = old && old.startsWith(pre + '-') ? old : `${pre}-u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  try {
    let image = F.img; if (blob) image = await X.store.upload(blob, `${id}-${Date.now().toString(36)}.${blob.type.split('/')[1]}`);
    const row = rowOf({...F, id, img: image, live}, F.uses.filter(u => u !== 'test' || canTest()));
    // Back to exactly the original text: then no edit is needed at all.
    if (F.of && same(row, rowOf(formOf(origin(), F.track)))) { if (allRows.some(r => r.id === id)) await X.store.dropProblem(id, ''); }
    else await X.store.saveProblem({...row, ...(mine?.at && id === old ? {created_at: new Date(mine.at).toISOString()} : {})});
    if (old && id !== old) { await X.store.dropProblem(old); X.changed(mine?.track || F.track); }
    await X.changed(F.track);
    if (old && back) { const to = back; back = ''; flash = to !== '#bank' ? '' : `Your changes to the ${X.nameOf(F.track)} problem are saved${live ? '' : ', and it is hidden'}. Students get them the next time they open the site.`; F = empty(); setImage(null); draft(); tried = false; busy = false; location.hash = to; return; }
    const name = X.nameOf(F.track), full = {...F, choices: [...F.choices], id: '', img: image};
    note = `<div class="fb ok"><strong>${old ? 'Changes saved' : `Added to ${esc(name)}${full.uses.includes('adaptive') ? ' Adaptive' : ''}`}${live ? '' : ' (hidden)'}</strong>${live ? full.uses.includes('adaptive') ? `Only ${esc(name)} students will see it, and only on their Adaptive page.` : `Only ${esc(name)} students will see it.` : 'Students cannot see it until you press Show.'} You can write the next one now.<div class="row" style="margin:10px 0 0"><button type="button" id="wcopy">Add the same problem to another section</button><a class="alink2" href="#home" data-open="${F.track}">See the ${esc(name)} area</a></div></div>`;
    clear(true); tried = false; busy = false; draw(); scrollTo({top: 0, behavior: 'smooth'}); note = '';
    $('#wcopy').onclick = () => copy(full);
    await reload();
  } catch (e) {
    busy = false; draw();
    $('#wissues').innerHTML = `<div class="fb bad plain"><strong>It was not saved.</strong>${why(e)} Your text is still here.</div>`;
    $('#wissues').scrollIntoView({block: 'center'});
  }
}
// The database row for a form. A hidden edit of a built-in problem must still reach students, so that the original
// does not come back: it is saved as visible with the extra use 'off'.
const rowOf = (f, uses = f.uses) => { const n = f.choices.reduce((m, c, i) => c.trim() ? i + 1 : m, 0); return {id: f.id, track: f.track, topic: f.topic.trim(), sub: f.sub.trim(), diff: +f.diff, kind: f.kind, question: f.q.trim(), choices: f.kind === 'choice' ? f.choices.slice(0, n).map(c => c.trim()) : [], answer: f.kind === 'choice' ? String(f.ans) : f.kind === 'number' ? String(+numOf(f.num)) : '', solution: f.sol.trim(), hint: f.hint.trim(), image: f.img, uses: f.of && !f.live ? [...uses, 'off'] : uses, live: f.of ? true : f.live}; };
const same = (a, b) => JSON.stringify({...a, uses: [...a.uses].sort()}) === JSON.stringify({...b, uses: [...b.uses].sort()});
function copy(f) { back = ''; if (f.img === 'keep') f = {...f, img: ''}; F = Object.assign(empty(), f, {id: '', of: '', live: true, track: '', topic: '', sub: '', newTopic: false}); setImage(null); tried = false; draft(); draw(); say('Now choose the other section and its topic, then save.'); scrollTo({top: 0, behavior: 'smooth'}); }
// A problem as form values. Built-in problems get the id of their edit, and AMC 8 plain text becomes LaTeX.
const formOf = (p, k = p.track) => {
  const own = !!p.own, t = v => p.x || own ? String(v ?? '') : window.TX.toLatex(v), o = p.base || p;
  return {...empty(), id: own ? p.id : X.editId(k, p.id), of: own ? '' : p.id, track: k, uses: p.uses ? [...p.uses] : USES.map(u => u[0]).filter(u => u !== 'test' || X.testable(k, p)), topic: p.topic, sub: p.sub, diff: p.diff, kind: p.kind || 'choice', q: t(p.q), choices: LET.split('').map((_, i) => t(p.choices?.[i] ?? '')), ans: p.kind ? '' : p.ans, num: p.kind === 'number' ? String(p.ans) : '', sol: t(p.sol), hint: t(p.hint), img: !own && ((o.fig && p.fig) || (o.img && p.img === o.img)) ? 'keep' : p.img || '', live: p.live !== false};
};

const adOnlyChip = p => X.adOnly(p) ? '<span class="chip ad">Adaptive only</span>' : `<span class="mute">${p.uses.map(u => text[u]).join(', ')}</span>`;
function drawList() {
  const el = $('#wlist'); if (!el) return;
  const rows = allRows.filter(r => r.own);
  if (filter && !rows.some(r => r.track === filter)) filter = '';
  const shown = rows.filter(r => !filter || r.track === filter);
  el.innerHTML = `<h2>Problems you wrote</h2>${rows.length ? `<div class="wfilter"><button data-f="" class="${filter ? '' : 'on'}">All sections <b>${rows.length}</b></button>${X.TRACKS.filter(k => rows.some(r => r.track === k)).map(k => `<button data-f="${k}" class="${filter === k ? 'on' : ''}" style="--c:${X.colorOf(k)[0]}">${esc(X.nameOf(k))} <b>${rows.filter(r => r.track === k).length}</b></button>`).join('')}</div>` : `<p class="mute">${err ? 'They will be listed here.' : 'None yet. The first one you add will be listed here.'}</p>`}
    ${shown.map(p => `<article class="card wrow ${p.live ? '' : 'off'}" style="--c:${X.colorOf(p.track)[0]}"><div><div class="wmeta"><span class="tag">${esc(X.nameOf(p.track))}</span><span>${esc(p.topic)} · ${esc(p.sub)}</span>${adOnlyChip(p)}${p.live ? '' : '<span class="chip c2">Hidden</span>'}</div><p class="q">${window.TX.rich(p.q)}</p>${p.img ? '<span class="small mute">With a picture</span>' : ''}</div>
      <div class="wbtns"><button data-edit="${p.id}">Edit</button><button data-show="${p.id}">${p.live ? 'Hide' : 'Show'}</button><button data-copy="${p.id}">Copy to a section</button><button data-del="${p.id}" class="ghost">Delete</button></div></article>`).join('')}`;
  const by = id => rows.find(r => r.id === id), each = (a, f) => el.querySelectorAll(`[data-${a}]`).forEach(b => b.onclick = () => f(by(b.dataset[a]), b));
  el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; drawList(); });
  each('edit', async p => { try { await X.loadBank(p.track); } catch {} F = formOf(p); setImage(null); tried = false; draft(); draw(); scrollTo({top: 0, behavior: 'smooth'}); });
  each('copy', p => copy(formOf(p)));
  each('show', async (p, b) => {
    b.disabled = true;
    try { await toggle(p, p.track); await reload(); } catch (e) { b.disabled = false; b.textContent = 'Not saved'; }
  });
  each('del', p => ask('Delete this problem?', `It leaves the ${esc(X.nameOf(p.track))} section for good. To keep it for later, use Hide instead.`, 'Delete it', async () => { await remove(p); if (F.id === p.id) { clear(); draw(); } await reload(); }));
}
function ask(title, text, yes, f) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card"><h3>${title}</h3><p class="mute">${text}</p><div class="row"><button id="dno">Cancel</button><button class="pri" id="dyes">${yes}</button></div></div>`;
  document.body.append(m); m.querySelector('#dno').onclick = () => m.remove(); m.querySelector('#dno').focus();
  m.querySelector('#dyes').onclick = async () => { try { await f(); m.remove(); } catch (e) { m.querySelector('p').textContent = 'That did not work. ' + why(e); } };
}
async function remove(p) { const id = p.own ? p.id : X.editId(p.track, p.id); await X.store.dropProblem(id, /^https:/.test(p.img) && !allRows.some(r => r.id !== id && r.img === p.img) ? p.img : ''); await X.changed(p.track); }
async function toggle(p, k) {
  const f = formOf(p, k), row = rowOf({...f, live: !f.live}), at = p.at ? {created_at: new Date(p.at).toISOString()} : {};
  if (f.of && !f.live && same(row, rowOf(formOf(p.base || p, k)))) await X.store.dropProblem(row.id, ''); else await X.store.saveProblem({...row, ...at});
  await X.changed(k);
}

/* ---------- Admin > All problems ---------- */
const PAGE = 20, B = {sec: 'amc8', q: '', topic: '', sub: '', diff: '', show: '', place: '', n: PAGE, y: 0};
const SHOW = [['', 'All problems'], ['own', 'Written by a teacher'], ['edited', 'Edited'], ['hidden', 'Hidden'], ['built', 'Original, not edited']];
const clean = v => window.TX.plain(v).replace(/\\(?:d|t)?frac/g, ' ').replace(/[\\{}]/g, ' ').replace(/−/g, '-').toLowerCase().replace(/\s+/g, ' ');
const words = new WeakMap(), wordsOf = p => { if (!words.has(p)) words.set(p, clean([p.topic, p.sub, p.q, ...(p.choices || [])].join(' ')) + ' ' + String(p.q).toLowerCase()); return words.get(p); };
async function library(ctx) {
  X = ctx; if (!F) F = Object.assign(empty(), X.ls.get('amc8.draft') || {});
  if (X.start && X.start !== B.sec) Object.assign(B, {sec: X.start, q: '', topic: '', sub: '', diff: '', show: '', place: '', n: PAGE, y: 0});
  X.app.innerHTML = `${X.tabs}<div class="pagehead"><div><span class="kicker">Admin</span><h2>All problems</h2><p class="mute">Loading every section...</p></div></div>`;
  try { await X.loadBanks(); } catch { if (X.isOn()) X.app.querySelector('.pagehead .mute').textContent = 'The problems could not be loaded. Check your connection and refresh the page.'; return; }
  try { allRows = (await X.store.problems()).map(X.fromRow).sort((a, b) => b.at - a.at); X.setMine(allRows); err = ''; } catch (e) { err = e; }
  if (!X.isOn()) return;
  drawLibrary(); scrollTo(0, B.y);
}
function drawLibrary() {
  const count = Object.fromEntries(X.TRACKS.map(k => [k, X.every(k).length])), total = Object.values(count).reduce((a, b) => a + b, 0);
  X.app.innerHTML = `${X.tabs}<div class="pagehead"><div><span class="kicker">Admin</span><h2>All problems</h2><p class="mute">Every problem on the site, ${total.toLocaleString('en-US')} in all. Press Edit on any of them to change its text, choices, answer, solution or picture.</p></div></div>
  <div id="wsetup">${setup()}</div><div role="status" id="wnote">${flash ? `<div class="fb ok plain">${esc(flash)}</div>` : ''}</div>
  <div class="wfilter lsecs" role="group" aria-label="Section">${X.TRACKS.map(k => `<button data-s="${k}" class="${k === B.sec ? 'on' : ''}" aria-pressed="${k === B.sec}" style="--c:${X.colorOf(k)[0]}">${esc(X.nameOf(k))} <b>${count[k].toLocaleString('en-US')}</b></button>`).join('')}</div>
  <div class="lplace" role="group" aria-label="Where students get it">${PLACE.map(([v, l]) => `<button data-p="${v}" class="${v === B.place ? 'on' : ''}" aria-pressed="${v === B.place}">${l} <b>${inPlace(X.every(B.sec), v).length.toLocaleString('en-US')}</b></button>`).join('')}<button class="lnew" id="lnew">Write ${B.place === 'set' ? 'an adaptive problem' : 'a problem'}</button></div>
  <div class="card lbar"><label class="lq">Search<input id="lq" type="search" placeholder="A word, a number or some LaTeX" value="${esc(B.q)}"></label><label>Topic<select id="lt"></select></label><label>Subtopic<select id="ls"></select></label><label>Difficulty<select id="ld">${[['', 'Any'], [1, 'Warm-up'], [2, 'Core'], [3, 'Challenge']].map(([v, l]) => `<option value="${v}" ${String(v) === String(B.diff) ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label>Show<select id="lw">${SHOW.map(([v, l]) => `<option value="${v}" ${v === B.show ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div>
  <div id="llist"></div>`;
  flash = '';
  X.app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { Object.assign(B, {sec: b.dataset.s, topic: '', sub: '', n: PAGE}); drawLibrary(); X.app.querySelector('[data-s].on').focus({preventScroll: true}); });
  X.app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { Object.assign(B, {place: b.dataset.p, topic: '', sub: '', n: PAGE}); drawLibrary(); X.app.querySelector('[data-p].on').focus({preventScroll: true}); });
  $('#lnew').onclick = () => { B.y = 0; F = Object.assign(empty(), {track: B.sec, topic: B.topic, sub: B.sub, ...(B.place === 'set' ? {uses: ['adaptive']} : {})}); startKind(); setImage(null); tried = false; back = ''; note = ''; draft(); location.hash = '#problems'; };
  let t; $('#lq').oninput = e => { clearTimeout(t); t = setTimeout(() => { B.q = e.target.value; B.n = PAGE; drawRows(); }, 150); };
  $('#lt').onchange = e => { B.topic = e.target.value; B.sub = ''; B.n = PAGE; menus(); drawRows(); };
  $('#ls').onchange = e => { B.sub = e.target.value; B.n = PAGE; drawRows(); };
  $('#ld').onchange = e => { B.diff = e.target.value; B.n = PAGE; drawRows(); };
  $('#lw').onchange = e => { B.show = e.target.value; B.n = PAGE; drawRows(); };
  menus(); drawRows();
}
function menus() {
  const all = inPlace(X.every(B.sec)), o = (list, v, any) => `<option value="">${any}</option>` + [...new Set(list)].map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('');
  $('#lt').innerHTML = o(all.map(p => p.topic), B.topic, 'All topics'); $('#ls').innerHTML = o(all.filter(p => !B.topic || p.topic === B.topic).map(p => p.sub).sort(), B.sub, 'All subtopics');
}
const hidden = p => p.live === false;
const PLACE = [['', 'Everything'], ['bank', 'Practice, worksheets and tests'], ['set', 'Adaptive only']];
const inPlace = (list, v = B.place) => !v ? list : list.filter(p => X.adOnly(p) === (v === 'set'));
function drawRows() {
  const el = $('#llist'), k = B.sec, q = clean(B.q).trim().split(' ').filter(Boolean), raw = B.q.trim().toLowerCase();
  const list = inPlace(X.every(k)).filter(p => (!B.topic || p.topic === B.topic) && (!B.sub || p.sub === B.sub) && (!B.diff || p.diff === +B.diff)
    && (!B.show || (B.show === 'own' ? p.own : B.show === 'edited' ? p.edited : B.show === 'hidden' ? hidden(p) : !p.own && !p.edited))
    && (!raw || q.every(w => wordsOf(p).includes(w)) || wordsOf(p).includes(raw))).sort((a, b) => (b.own || 0) - (a.own || 0));
  const shown = list.slice(0, B.n), uses = p => p.uses || USES.map(u => u[0]).filter(u => u !== 'test' || X.testable(k, p));
  el.innerHTML = `<p class="mute lcount" role="status">${list.length ? `${list.length.toLocaleString('en-US')} ${list.length === 1 ? 'problem' : 'problems'} in ${esc(X.nameOf(k))}${shown.length < list.length ? `. Showing the first ${shown.length}.` : '.'}` : B.place === 'set' && !inPlace(X.every(k)).length ? `No problem is only for Adaptive in ${esc(X.nameOf(k))} yet, so its Adaptive page picks from the practice problems. Press Write an adaptive problem to add the first one.` : `No ${esc(X.nameOf(k))} problem fits these filters.`}</p>
  ${shown.map((p, i) => `<article class="card wrow lrow ${hidden(p) ? 'off' : ''}" style="--c:${X.colorOf(k)[0]}"><div><div class="wmeta">${p.own ? '<span class="chip own">Written by a teacher</span>' : p.edited && !hidden(p) ? '<span class="chip c1">Edited</span>' : ''}${hidden(p) ? '<span class="chip c2">Hidden from students</span>' : ''}${X.adOnly(p) ? '<span class="chip ad">Adaptive only</span>' : ''}<span><b>${esc(p.topic)}</b> · ${esc(p.sub)}</span>${X.chip(p.diff)}${uses(p).length < 3 && !X.adOnly(p) ? `<span class="mute">${uses(p).map(u => text[u]).join(', ')}</span>` : ''}</div>
    <p class="q">${X.PT(p, p.q)}</p>${X.figOf(p, 'sm')}
    <details><summary>Answer and solution</summary>${p.kind ? '' : `<ol class="lch">${p.choices.map((c, j) => `<li class="${j === p.ans ? 'good' : ''}"><b>${LET[j]}</b>${X.chText(p, j, true)}</li>`).join('')}</ol>`}<p class="sol">${p.kind === 'number' ? `<b>${X.ansHTML(p)}</b>. ` : ''}${X.PT(p, p.sol)}</p>${p.hint ? `<p class="small mute">Hint: ${X.PT(p, p.hint)}</p>` : ''}${X.flowOf(p)}</details></div>
    <div class="wbtns"><button class="pri" data-edit="${i}">Edit</button><button data-show="${i}">${hidden(p) ? 'Show' : 'Hide'}</button>${p.cfig ? '' : `<button data-copy="${i}">Copy</button>`}${p.own ? `<button class="ghost" data-del="${i}">Delete</button>` : p.edited ? `<button class="ghost" data-orig="${i}">Restore original</button>` : ''}</div></article>`).join('')}
  ${shown.length < list.length ? `<div class="row lmore"><button id="lmore">Show ${Math.min(PAGE, list.length - shown.length)} more</button></div>` : ''}`;
  const each = (a, f) => el.querySelectorAll(`[data-${a}]`).forEach(b => b.onclick = () => f(shown[+b.dataset[a]], b));
  const again = async () => { const y = scrollY; try { allRows = (await X.store.problems()).map(X.fromRow).sort((a, b) => b.at - a.at); X.setMine(allRows); } catch {} drawLibrary(); scrollTo(0, y); };
  const more = $('#lmore'); if (more) more.onclick = () => { B.n += PAGE; drawRows(); };
  each('edit', p => { B.y = scrollY; edit(X, p, k, '#bank'); });
  each('show', async (p, b) => { b.disabled = true; try { await toggle(p, k); flash = hidden(p) ? 'Students can see the problem again.' : 'The problem is hidden from students.'; await again(); } catch (e) { flash = ''; b.disabled = false; b.textContent = 'Not saved'; $('#wsetup').innerHTML = `<div class="fb bad plain"><strong>It was not saved.</strong>${why(e)}</div>`; $('#wsetup').scrollIntoView({block: 'center'}); } });
  each('copy', async p => { B.y = scrollY; const f = formOf(p, k); const keep = f.img === 'keep'; copyTo = {f: {...f, img: keep ? '' : f.img}, fig: keep ? p.fig : '', src: keep && !p.fig ? p.img : ''}; location.hash = '#problems'; });
  each('del', p => ask('Delete this problem?', `It leaves the ${esc(X.nameOf(k))} section for good. To keep it for later, use Hide instead.`, 'Delete it', async () => { await remove({...p, track: k}); if (F.id === p.id) clear(); flash = 'The problem is deleted.'; await again(); }));
  each('orig', p => ask('Bring back the original?', 'Your changes to this problem will be deleted, and students will see the version that came with the site.', 'Restore original', async () => { await remove({...p, track: k}); if (F.of === p.id) clear(); flash = 'The original problem is back.'; await again(); }));
}
// Opens a problem in the form, then returns to the page it came from.
function edit(ctx, p, k, from) { X = ctx; F = formOf(p, k); setImage(null); tried = false; back = from; draft(); location.hash = '#problems'; }
let copyTo = null;
const dataBlob = u => { const [h, d] = u.split(','), b = atob(d); return new Blob([Uint8Array.from(b, c => c.charCodeAt(0))], {type: /data:([^;]+)/.exec(h)[1]}); };
// Site drawings are SVG. A copy in another section keeps the drawing as a normal picture.
async function drawingBlob(svg) {
  const box = document.createElement('div'); box.innerHTML = svg; const el = box.querySelector('svg'), v = (el.getAttribute('viewBox') || '0 0 300 200').split(/\s+/).map(Number), W = 900, H = Math.round(900 * v[3] / v[2]);
  el.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); el.setAttribute('width', W); el.setAttribute('height', H); el.setAttribute('style', 'color:#111');
  const src = new XMLSerializer().serializeToString(el).replace(/var\(--paper\d?\)/g, '#fff').replace(/var\(--[\w-]+(?:,[^()]*)?\)/g, '#888');
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src); await im.decode();
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.drawImage(im, 0, 0, W, H);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
return {render, library, edit};
})();
