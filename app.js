// The front page and the contest pages are in front.js and contests.js.
// Practice by topic, timed mock tests and progress tracking, with one separate section per contest (AMC 8, AMC 10, ...).
// The AMC 8 problems are in problems.js. Every other section has its own file in banks/, loaded only when it is needed.
// Storage: Supabase when config.js has keys, Claude artifact database when opened as a Claude artifact,
// otherwise this browser only (localStorage).
{
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Per section: timed tests, seconds allowed per problem (0 hides the pace ring) and test rules.
const SECT = {
  amc8: {pace: 96, rule: 'Like the real AMC 8 there is no penalty for guessing, so answer every question.', sheet: 'Choose the one best answer for each problem. No calculator. Show your work in the margin or on scratch paper, the way you would at the real AMC 8.', tests: [[25, 40, 'Full AMC 8'], [12, 20, 'Half test'], [6, 10, 'Quick set']]},
  mathcounts: {pace: 80, rule: 'Type a whole number for each answer. There is no penalty for a wrong answer.', sheet: 'Write your answer beside each problem. No calculator, as in the Sprint round.', tests: [[30, 40, 'Sprint round'], [8, 24, 'Target length'], [10, 8, 'Quick fire']]},
  kangaroo: {pace: 150, rule: 'On the real paper the questions are worth 3, 4 or 5 points and a wrong answer costs nothing. Here each right answer counts 1.', sheet: 'Choose the one best answer for each problem. No calculator.', tests: [[30, 75, 'Full paper, grades 5 to 12'], [24, 75, 'Full paper, grades 1 to 4'], [10, 25, 'Quick set']]},
  ukmt: {pace: 144, rule: 'On the real papers the later questions are worth more. Here each right answer counts 1.', sheet: 'Choose the one best answer for each problem. No calculator.', tests: [[25, 60, 'Full paper, Junior or Intermediate'], [12, 30, 'Half paper'], [6, 15, 'Quick set']]},
  amc10: {pace: 180, rule: 'On the real AMC 10 a blank earns 1.5 points and a wrong answer earns none. Here each right answer counts 1.', sheet: 'Choose the one best answer for each problem. No calculator.', tests: [[25, 75, 'Full AMC 10'], [12, 36, 'Half test'], [6, 18, 'Quick set']]},
  amc12: {pace: 180, rule: 'On the real AMC 12 a blank earns 1.5 points and a wrong answer earns none. Here each right answer counts 1.', sheet: 'Choose the one best answer for each problem. No calculator.', tests: [[25, 75, 'Full AMC 12'], [12, 36, 'Half test'], [6, 18, 'Quick set']]},
  cemc: {pace: 144, rule: 'Some answers are a choice from A to E and some are a whole number, as in Part C. Here each right answer counts 1.', sheet: 'Choose the one best answer. Where there are no choices, write a whole number.', tests: [[25, 60, 'Full paper'], [12, 30, 'Half paper'], [6, 15, 'Quick set']]},
  aime: {pace: 720, rule: 'Every answer is a whole number from 0 to 999. There is no penalty for a wrong answer.', sheet: 'Every answer is a whole number from 0 to 999. No calculator.', tests: [[15, 180, 'Full AIME'], [8, 90, 'Part 1 length'], [4, 45, 'Quick set']]},
  usajmo: {proof: 1, tests: [[3, 270, 'Olympiad day'], [1, 90, 'One problem']]},
  usamo: {proof: 1, tests: [[3, 270, 'Olympiad day'], [1, 90, 'One problem']]},
  imo: {proof: 1, tests: [[3, 270, 'Olympiad day'], [1, 90, 'One problem']]},
  other: {proof: 1, tests: [[3, 180, 'Olympiad paper'], [1, 60, 'One problem']]},
  putnam: {proof: 1, tests: [[3, 90, 'One session'], [6, 180, 'Half a Putnam'], [1, 30, 'One problem']]},
  school: {pace: 120, rule: 'There is no penalty for a wrong answer, so answer every question.', sheet: 'Choose the one best answer for each problem. Show your working.', tests: [[20, 40, 'Full test'], [10, 20, 'Short test'], [5, 10, 'Quick set']]},
  sat: {pace: 95, rule: 'As on the real SAT, there is no penalty for a wrong answer, so answer every question. Some answers are a choice from A to D and some are typed in.', sheet: 'Choose the one best answer. Where there are no choices, write your answer. A calculator is allowed.', tests: [[22, 35, 'One module'], [44, 70, 'Full math section'], [10, 16, 'Quick set']]},
  apcalc: {pace: 140, rule: 'As on the real exam, there is no penalty for a wrong answer, so answer every question.', sheet: 'Choose the one best answer for each problem. Show your working.', tests: [[30, 60, 'Part A length, no calculator'], [15, 45, 'Part B length'], [8, 16, 'Quick set']]},
  college: {pace: 180, rule: 'There is no penalty for a wrong answer, so answer every question.', sheet: 'Choose the one best answer for each problem. Show your working.', tests: [[20, 60, 'Full test'], [10, 30, 'Short test'], [5, 15, 'Quick set']]},
  calculus: {pace: 180, rule: 'There is no penalty for a wrong answer, so answer every question.', sheet: 'Choose the one best answer for each problem. Show your working.', tests: [[20, 60, 'Full test'], [10, 30, 'Short test'], [5, 15, 'Quick set']]},
  linalg: {pace: 180, rule: 'There is no penalty for a wrong answer, so answer every question.', sheet: 'Choose the one best answer for each problem. Show your working.', tests: [[20, 60, 'Full test'], [10, 30, 'Short test'], [5, 15, 'Quick set']]}
};
for (const k in SECT) if (SECT[k].proof) Object.assign(SECT[k], {pace: 0, rule: 'Write full proofs on paper. When you finish, you read each solution and mark your own proof out of 7.', sheet: 'Write a complete proof for each problem on your own paper. State clearly what you use.'});
const TRACKS = Object.keys(SECT), okTrack = k => SECT[k] ? k : 'amc8';
const nameOf = k => window.Front.names(k) || 'AMC 8', colorOf = k => window.CONTESTS[k]?.color || ['#1d2bd8', '#4a57ff', '#121a86', '#8f99ff'];
const PREFIX = {uk: 'ukmt', pt: 'putnam', sa: 'sat', ap: 'apcalc', ca: 'calculus', la: 'linalg', mk: 'kangaroo', cw: 'cemc', mc: 'mathcounts', a10: 'amc10', a12: 'amc12', ae: 'aime', jm: 'usajmo', us: 'usamo', im: 'imo', ot: 'other', sc: 'school', co: 'college'};
const trackOfId = id => PREFIX[/^(\w+)-(?:\d{3}|u\w+)$/.exec(id)?.[1]] || 'amc8';
const LET = 'ABCDE';
const bankOf = k => k === 'amc8' ? window.PROBLEMS || [] : window.BANKS?.[k] || [];
async function loadBank(k) { if (k === 'amc8' || window.BANKS?.[k]) return; await loadScript(`banks/${k}.js`); window.BANKS[k].forEach(p => { p.x = 1; }); }
// Everything below reads the current section from these. useTrack() switches them.
let TRACK = '', TV = -1, PROBS = [], EVERY = [], byId = {}, ADOWN = [], adById = {}, ALLSUBS = [], TOPICS = [], PRESETS = [], CONTEST = null;
// Problems the teachers wrote in Admin > Problems, by section. MINEV goes up whenever they change.
const MINE = {}, MINEAT = {}; let MINEV = 0;
const fromRow = r => ({id: r.id, track: r.track, topic: r.topic, sub: r.sub, diff: +r.diff || 2, ...(r.kind === 'choice' ? {} : {kind: r.kind}), q: r.question, choices: r.choices || [], ans: r.kind === 'proof' ? '' : +r.answer, sol: r.solution || '', hint: r.hint || '', img: r.image || '', uses: r.uses || [], live: r.live !== false, at: Date.parse(r.created_at) || 0, x: 1, r: 1, own: 1, ...(/-uedit/.test(r.id) ? {own: 0, edited: 1, live: !(r.uses || []).includes('off'), uses: (r.uses || []).filter(u => u !== 'off')} : {})});
// A teacher's edit of a built-in problem is a row of its own (a10-uedita10001 for a10-001). It replaces the original
// wherever the problem appears. The image 'keep' means the original drawing, and the use 'off' means hidden.
const editId = (k, id) => `${Object.keys(PREFIX).find(a => PREFIX[a] === k) || 'a8'}-uedit${id.replace(/-/g, '')}`;
function withEdits(k, list) {
  const ed = new Map((MINE[k] || []).filter(r => r.edited).map(r => [r.id, r]));
  return !ed.size ? list : list.map(p => {
    const e = ed.get(editId(k, p.id)); if (!e) return p;
    const keep = e.img === 'keep';
    return {...e, id: p.id, base: p, img: keep ? p.img || '' : e.img, ...(keep && p.alt ? {alt: p.alt} : {}), ...(p.fam != null ? {fam: p.fam} : {}), ...(keep && p.fig ? {fig: p.fig} : {}), ...(p.cfig && String(p.choices) === String(e.choices) ? {cfig: p.cfig} : {})};
  });
}
const everyOf = k => [...withEdits(k, bankOf(k)), ...(MINE[k] || []).filter(r => r.own)];
// "Adaptive only": the use 'adaptive' keeps a problem on the Adaptive page and out of practice, worksheets and mock tests.
const adOnly = p => !!p.uses?.includes('adaptive');
// The same for an answered problem of any section: a problem that a teacher wrote for Adaptive, found by its id.
const mineOnly = id => /-u(?!edit)/.test(id) && (MINE[trackOfId(id)] || []).find(p => p.id === id && p.own && adOnly(p)) || null;
async function loadMine(k, force) {
  if (!store?.problems || !me || (!force && Date.now() - (MINEAT[k] || 0) < 45000)) return;
  MINEAT[k] = Date.now();
  try {
    const rows = (await store.problems(k)).map(fromRow);
    if (JSON.stringify(rows) !== JSON.stringify(MINE[k] || [])) { MINE[k] = rows; MINEV++; }
  } catch (e) { console.warn('teacher problems not loaded', e.message || e); }
}
const loadSection = k => Promise.all([loadBank(k), loadMine(k)]);
// Which problems feed practice, worksheets and mock tests. Olympiad papers hold proofs only; the other tests hold none.
const testable = (k, p) => (p.kind === 'proof') === !!SECT[k].proof;
const usable = u => EVERY.filter(p => !(p.own || p.edited) || (p.live && p.uses.includes(u) && (u !== 'test' || testable(TRACK, p))));
const subsIn = (k, list) => k === 'amc8' ? window.Adaptive.allSubs(list) : [...new Map(list.map(p => [p.topic + '|' + p.sub, {topic: p.topic, sub: p.sub}])).values()];
function useTrack(k) {
  k = okTrack(k); A.scope.track = k; if (k === TRACK && TV === MINEV && PROBS.length) return;
  TRACK = k; TV = MINEV;
  const all = everyOf(k), only = all.filter(adOnly);
  EVERY = all.filter(p => !adOnly(p)); PROBS = usable('practice'); byId = Object.fromEntries(EVERY.map(p => [p.id, p]));
  ADOWN = only.filter(p => p.live); adById = Object.fromEntries(only.map(p => [p.id, p]));
  ALLSUBS = subsIn(k, PROBS);
  TOPICS = [...new Set(ALLSUBS.map(x => x.topic))];
  PRESETS = SECT[k].tests.map(([n, m, name]) => ({n, m, name, d: `${n} ${n === 1 ? 'problem' : SECT[k].proof ? 'problems' : 'questions'}, ${m >= 120 && m % 30 === 0 ? m / 60 + ' hours' : m + ' minutes'}`}));
  CONTEST = nextContest(k);
  [...new Set([...TOPICS, ...all.map(p => p.topic)])].forEach((t, i) => styleTopic(t, i));
}
function nextContest(k) {
  if (k === 'amc8') return AMC8_WINDOW;
  const d = (window.CONTESTS[k]?.dates || []).find(d => new Date(d.e[0], d.e[1] - 1, d.e[2], 23, 59) >= new Date());
  return d ? {start: new Date(d.s[0], d.s[1] - 1, d.s[2]), end: new Date(d.e[0], d.e[1] - 1, d.e[2], 23, 59), label: d.l, name: d.t} : null;
}
const subsOf = t => ALLSUBS.filter(x => x.topic === t).map(x => x.sub);
// One student's record, limited to the section on screen (a student who was moved keeps both).
const inTrack = (id, p) => { const g = p?.gen?.[id]; return g ? (g.track || 'amc8') === TRACK : !!byId[id] || trackOfId(id) === TRACK; };
const view = p => ({...p, answers: Object.fromEntries(Object.entries(p.answers).filter(([id]) => inTrack(id, p))), tests: p.tests.filter(t => t.items?.length ? inTrack(t.items[0][0]) : TRACK === 'amc8')});
// Problem text and answers. Kinds: choices A to E (default), 'number' (typed) and 'proof' (self-marked).
const PT = (p, s, big) => p.r ? TX.rich(s, big) : p.x ? TX.mix(s, big) : TX.auto(s, big);
const codeOf = (p, pick) => p.kind ? String(pick) : LET[pick];
const isRight = (p, c) => p.kind === 'proof' ? c === 'S' || +c >= 6 : p.kind === 'number' ? c !== '' && Math.abs(+c - p.ans) < 1e-9 : c === LET[p.ans];
const ansHTML = p => p.kind === 'number' ? `Answer: ${p.ans}` : p.kind === 'proof' ? 'Solution' : `${LET[p.ans]}) ${chText(p, p.ans, true)}`;
// Whole numbers in the contests; a minus sign and a decimal point are allowed in the other sections.
const cleanNum = v => /^(aime|mathcounts)$/.test(TRACK) ? String(v).replace(/[^\d]/g, '').slice(0, 9) : String(v).replace(/[−–]/g, '-').replace(/[^\d.-]/g, '').replace(/(?!^)-/g, '').replace(/(\..*)\./g, '$1').slice(0, 12);
const isNum = v => v !== '' && isFinite(+v);
const numMode = () => /^(aime|mathcounts)$/.test(TRACK) ? 'numeric' : 'text';
const app = $('#app');
const blank = () => ({answers: {}, tests: [], gen: {}, ai: {}, levels: {}});
const fix = p => Object.assign(blank(), p || {});
const A = window.Adaptive;
// The teacher's own problems for the Adaptive page (banks/adaptive-amc8.js, with their pictures in a second file).
// They are loaded only when needed and are never added to PROBS, so Practice, tests and worksheets do not have them.
// Admin > All problems lists them with the others, and an edit of one is a row like any other edit.
const READY_N = {amc8: 1000}, READY = {}, readyById = {}; let readyLoad = null;
function loadReady(k = TRACK) {
  if (!READY_N[k] || READY[k]) return Promise.resolve();
  return readyLoad ??= Promise.all([loadScript('banks/adaptive-amc8.js'), loadScript('banks/adaptive-amc8-pics.js')]).then(() => {
    for (const p of window.ADAPTIVE_AMC8) {
      const pic = window.ADAPTIVE_AMC8_PICS[p.id];
      Object.assign(p, {x: 1, track: 'amc8', uses: ['adaptive'], ...(pic ? {img: 'data:image/webp;base64,' + pic[0], alt: pic[1]} : {})}); readyById[p.id] = p;
    }
    READY.amc8 = window.ADAPTIVE_AMC8;
  }).catch(e => { readyLoad = null; throw e; });
}
const isReady = id => /^aq-\d{4}$/.test(id);
// The ready-made set with the teachers' edits (hidden ones have live: false).
let readyMemo = {};
function readySet(k = TRACK) {
  if (!READY[k]) return [];
  if (readyMemo.k !== k || readyMemo.v !== MINEV) { const list = withEdits(k, READY[k]); readyMemo = {k, v: MINEV, list, by: Object.fromEntries(list.map(p => [p.id, p]))}; }
  return readyMemo.list;
}
const readyP = id => isReady(id) && readyById[id] ? (readySet('amc8'), readyMemo.by[id]) : undefined;
// How many problems a section has that are only on its Adaptive page.
const onlyN = (k = TRACK) => (READY_N[k] || 0) + (MINE[k] || []).reduce((n, r) => n + (r.own && adOnly(r) && r.live ? 1 : r.edited && !r.live && /-ueditaq\d{4}$/.test(r.id) ? -1 : 0), 0);
const getP = id => byId[id] || adById[id] || readyP(id) || prog.gen?.[id];
// The flowchart solution under the written one (flow.js). main = open on a problem card, unless the student closed it.
const flowOf = (p, main) => window.Flow.box(p, {pt: s => PT(p, s), ans: p.kind ? ansHTML(p) : `Answer: ${ansHTML(p)}`, hint: p.hint ? PT(p, p.hint) : ''}, main && ls.get('amc8.flow') !== 'closed', main);

/* ---------- free plan ---------- */
// What an account without Premium gets, in its own section. Change the numbers here.
// The problems, the test paper and the worksheet are the same for every free account, so a new account does not give new ones.
const FREE = {problems: 10, sheet: 10, proofSheet: 3};
const needsPremium = () => !!store?.setPremium && !!me && !me.teacher && !me.premium;
// A teacher can look at a section as a free student: S.peek is the time that view was opened.
const isFree = () => needsPremium() || !!S.peek;
const idHash = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h = Math.imul(h ^ (h >>> 15), 2246822507); return (h ^ (h >>> 13)) >>> 0; };
const freeOrder = (list, salt) => list.filter(p => !p.own).map(p => [idHash(salt + p.id), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
// Ten problems spread over the topics: about four easy, four medium and two hard.
let freeMemo = {};
function freeSet() {
  if (freeMemo.k === TRACK && freeMemo.v === MINEV) return freeMemo.list;
  const all = freeOrder(PROBS, 'practice'), out = [], used = {}, want = [1, 2, 1, 2, 3, 1, 2, 1, 2, 3];
  while (out.length < Math.min(FREE.problems, all.length)) {
    const left = all.filter(q => !out.includes(q)), d = want[out.length % want.length];
    left.sort((a, b) => (used[a.topic] || 0) - (used[b.topic] || 0) || Math.abs(a.diff - d) - Math.abs(b.diff - d));
    out.push(left[0]); used[left[0].topic] = (used[left[0].topic] || 0) + 1;
  }
  freeMemo = {k: TRACK, v: MINEV, list: out, ids: new Set(out.map(q => q.id))};
  return out;
}
// The problems this person may open in Practice.
const openList = () => isFree() ? freeSet() : PROBS;
const isOpen = id => !!byId[id] && (!isFree() || (freeSet(), freeMemo.ids.has(id)));
// Problems the free practice set does not use come first, so the paper and the worksheet are new to the student.
function freePick(use, n, salt) {
  const all = freeOrder(usable(use), salt), ten = new Set(freeSet().map(q => q.id));
  const list = [...all.filter(q => !ten.has(q.id)), ...all.filter(q => ten.has(q.id))];
  const want = {1: Math.round(n * .4), 2: Math.round(n * .4)}; want[3] = n - want[1] - want[2];
  const out = []; [1, 2, 3].forEach(d => out.push(...list.filter(q => q.diff === d).slice(0, want[d])));
  list.forEach(q => { if (out.length < n && !out.includes(q)) out.push(q); });
  return out.sort((a, b) => a.diff - b.diff || (a.id < b.id ? -1 : 1));
}
// The free mock test is the longest paper of the section.
const fullPreset = () => PRESETS.reduce((a, b) => b.n > a.n ? b : a);
const freeTest = () => freePick('test', fullPreset().n, 'test');
// The full mock test that used up the free one, if there is one. Shorter tests from before the limit do not count.
const freeTestDone = () => view(prog).tests.find(t => (t.items?.length || 0) >= freeTest().length && (needsPremium() || t.at > S.peek));

let store = null, me = null, prog = blank();
let S = {track: 'amc8', sec: 'all', shown: null, ai: {busy: false, err: '', target: null, topic: '', sub: ''}, view: 'practice', mode: 'browse', topic: '', sub: '', filter: 'all', cur: null, picked: null, checked: false, t0: Date.now(), preset: 0, ttopic: '', test: null, result: null, open: null};
let tick = null;

/* ---------- storage adapters ---------- */
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

function localStore() {
  return {
    mode: 'local',
    async init() { const n = ls.get('amc8.name'); return n ? {id: 'local', name: n, teacher: true, zone: ls.get('amc8.zone'), track: ls.get('amc8.track') || 'amc8'} : null; },
    async signIn(name, _e, _p, _s, track) { ls.set('amc8.name', name); ls.set('amc8.track', track); ls.set('amc8.teachTrack', track); return {id: 'local', name, teacher: true, track}; },
    async signOut() { try { localStorage.removeItem('amc8.name'); } catch {} },
    async load() { return fix(ls.get('amc8.prog')); },
    async answer() { ls.set('amc8.prog', prog); },
    async test() { ls.set('amc8.prog', prog); },
    async students() { return [{id: me.id, name: me.name, track: me.track, prog}]; },
    async problems(k) { return (ls.get('amc8.mine') || []).filter(r => !k || r.track === k); },
    async saveProblem(row) { const l = (ls.get('amc8.mine') || []).filter(r => r.id !== row.id); localStorage.setItem('amc8.mine', JSON.stringify([...l, {created_at: new Date().toISOString(), ...row}])); },
    async dropProblem(id) { ls.set('amc8.mine', (ls.get('amc8.mine') || []).filter(r => r.id !== id)); },
    imagePx: 800, async upload(blob) { return dataURL(blob); }
  };
}

async function claudeStore() {
  const withTimeout = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
  const [db, user] = await withTimeout(Promise.all([claude.use('db'), claude.use('user')]), 15000) || [];
  if (!db || !user) return null;
  const id = await user.id();
  const who = await user.me();
  const teacher = (await user.isOwner()) || (await user.canEdit());
  let chain = Promise.resolve();
  const save = () => { const copy = JSON.parse(JSON.stringify({...prog, uid: id})); chain = chain.then(() => db.doc('progress/' + id).set(copy)).catch(e => console.warn('save failed', e)); return chain; };
  return {
    mode: 'claude',
    async init() { return {id, name: who?.name || 'You', teacher, zone: ls.get('amc8.zone'), track: ls.get('amc8.track') || 'amc8'}; },
    async load() {
      const s = await db.doc('progress/' + id).get();
      return fix(s.exists ? JSON.parse(JSON.stringify(s.data())) : null);
    },
    answer: save, test: save,
    async students() {
      const q = await db.collection('progress').get();
      const rows = q.docs.map(d => { const v = d.data(); return {id: v.uid || d.id, prog: v}; });
      const ps = await user.profiles(rows.map(r => r.id));
      return rows.map(r => ({...r, track: okTrack(r.prog.track), prog: fix(r.prog), name: ps?.[r.id]?.name || 'Student'}));
    },
    async problems(k) { const q = await db.collection('problems').get(); return q.docs.map(d => JSON.parse(JSON.stringify(d.data()))).filter(r => !k || r.track === k).sort((x, y) => x.created_at < y.created_at ? -1 : 1); },
    async saveProblem(row) { await db.doc('problems/' + row.id).set({created_at: new Date().toISOString(), ...row}); },
    async dropProblem(id) { await db.doc('problems/' + id).delete(); },
    imagePx: 700, async upload(blob) { return dataURL(blob); },
  };
}

const dataURL = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
function loadScript(src) {
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
}

async function supaStore(cfg) {
  await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js');
  const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {realtime: {params: {eventsPerSecond: 20}}});
  const profileOf = async u => {
    const {data} = await sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
    return {id: u.id, email: u.email, name: data?.full_name || u.email, teacher: !!data?.is_teacher, premium: !!data?.is_premium, zone: data?.time_zone, plan: {classes: data?.plan_classes, until: data?.plan_until}, track: okTrack(data ? data.track : u.user_metadata?.track)};
  };
  const build = (attempts, tests, gens) => {
    const p = blank();
    for (const g of gens || []) p.gen[g.id] = {id: g.id, track: okTrack(g.track), ...(g.track && g.track !== 'amc8' ? {x: 1} : {}), ...(g.kind && g.kind !== 'choice' ? {kind: g.kind} : {}), topic: g.topic, sub: g.sub, level: g.level, diff: Math.min(3, Math.ceil(g.level * 3 / 5)), q: g.question, choices: g.choices, ans: g.kind === 'number' ? +g.answer : g.kind === 'proof' ? '' : g.answer_index, sol: g.solution, ...(g.hint ? {hint: g.hint} : {}), at: Date.parse(g.created_at)};
    for (const a of attempts) {
      // A practice problem given on the Adaptive page moves the level too.
      if (a.mode === 'adaptive' && !p.answers[a.problem_id] && !p.gen[a.problem_id] && !isReady(a.problem_id) && !mineOnly(a.problem_id)) { const k = trackOfId(a.problem_id), q = [...bankOf(k), ...(MINE[k] || [])].find(q => q.id === a.problem_id); if (q) A.bump(p, q.topic, q.sub, a.correct, k); }
      addAnswer(p, a.problem_id, a.choice, a.correct, a.seconds, Date.parse(a.created_at));
    }
    p.tests = tests.map(t => ({at: Date.parse(t.created_at), total: t.total, score: t.score, secs: t.seconds, mins: t.minutes, items: t.items || []}));
    return p;
  };
  // Supabase gives at most 1,000 rows at a time, so longer lists are read page by page.
  const every = async (table, uid) => {
    const out = [];
    for (let i = 0; ; i += 1000) {
      let q = sb.from(table).select('*'); if (uid) q = q.eq('user_id', uid);
      const {data} = await q.order('created_at').order('id').range(i, i + 999); out.push(...(data || [])); if ((data || []).length < 1000) return out;
    }
  };
  // The levels of the Adaptive page are worked out from the answers, which needs the problems themselves.
  const withReady = async list => {
    const ids = list.map(a => a.problem_id), mine = ids.filter(id => /-u(?!edit)/.test(id)).map(trackOfId), set = ids.some(isReady);
    await Promise.all([set && loadReady('amc8').catch(e => console.warn(e)), ...[...new Set([...mine, ...(set ? ['amc8'] : [])])].map(k => loadMine(k))]);
    return list;
  };
  return {
    mode: 'supabase', email: true, room: window.Classroom.live(sb, () => me), ...window.Ask.live(sb),
    async init() { const {data} = await sb.auth.getSession(); return data.session ? profileOf(data.session.user) : null; },
    async signIn(name, email, password, signup, track = 'amc8') {
      const r = signup
        ? await sb.auth.signUp({email, password, options: {data: {full_name: name, track}}})
        : await sb.auth.signInWithPassword({email, password});
      if (r.error) throw /invalid login/i.test(r.error.message) ? new Error('The email or the password is not right.') : /not confirmed/i.test(r.error.message) ? new Error('Please confirm your account first: open the link in the email we sent you.') : r.error;
      if (!r.data.session) throw new Error('Check your email to confirm your account, then sign in.');
      return profileOf(r.data.user);
    },
    async signOut() { await sb.auth.signOut(); },
    // Supabase sends the email. Its link comes back to this website, signed in, with type=recovery in the address.
    async forgot(email) { const {error} = await sb.auth.resetPasswordForEmail(email, {redirectTo: location.origin + '/'}); if (error) throw error; },
    async setPassword(password) { const {error} = await sb.auth.updateUser({password}); if (error) throw error; await sb.auth.signOut({scope: 'others'}).catch(() => {}); },
    async load() {
      const [a, t, g] = await Promise.all([
        every('attempts', me.id).then(withReady), every('tests', me.id), every('ai_problems', me.id)
      ]);
      return build(a, t, g);
    },
    async answer(pid, choice, ok, secs, mode) {
      await sb.from('attempts').insert({user_id: me.id, problem_id: pid, choice, correct: ok, seconds: secs, mode});
    },
    async test(t) {
      await sb.from('tests').insert({user_id: me.id, total: t.total, score: t.score, seconds: t.secs, minutes: t.mins, items: t.items});
    },
    async students() {
      const [pr, a, t, g] = await Promise.all([
        sb.from('profiles').select('*').order('full_name'),
        every('attempts').then(withReady), every('tests'), every('ai_problems')
      ]);
      return (pr.data || []).filter(p => !p.is_teacher).map(p => ({
        id: p.id, name: p.full_name || 'Student', premium: !!p.is_premium, track: okTrack(p.track),
        prog: build(a.filter(x => x.user_id === p.id), t.filter(x => x.user_id === p.id), g.filter(x => x.user_id === p.id))
      }));
    },
    // The server picks examples itself, writes the problem, checks it with a second solve and saves it.
    async generate(target) {
      const {data} = await sb.auth.getSession();
      const r = await fetch('/api/generate', {method: 'POST', headers: {'content-type': 'application/json', authorization: 'Bearer ' + data.session?.access_token},
        body: JSON.stringify({track: TRACK, topic: target.topic, sub: target.sub, level: target.level})});
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw Object.assign(new Error(j.error || (r.status === 504 ? 'This one took too long to write. Please try again.' : r.status === 404 || r.status === 405 ? 'Adaptive problems are not switched on yet.' : 'Could not create a problem right now.')), {off: [403, 404, 405, 503].includes(r.status)});
      return j.problem;
    },
    // Moves a student to another section. Their answers are kept, so they can be moved back.
    async setTrack(id, track) {
      const {data, error} = await sb.from('profiles').update({track}).eq('id', id).select('track');
      if (error) throw error;
      if (!data?.length) throw new Error('Not allowed');
    },
    // Problems written in Admin. The database shows a student only the visible ones of their own section.
    async problems(k) {
      const out = [];
      for (let i = 0; ; i += 1000) {
        let q = sb.from('problems').select('*').order('created_at').range(i, i + 999); if (k) q = q.eq('track', k);
        const {data, error} = await q; if (error) throw error;
        out.push(...data); if (data.length < 1000) return out;
      }
    },
    async saveProblem(row) { const {data, error} = await sb.from('problems').upsert(row).select('id'); if (error) throw error; if (!data?.length) throw new Error('Not allowed'); },
    async dropProblem(id, image) {
      const {data, error} = await sb.from('problems').delete().eq('id', id).select('id'); if (error) throw error; if (!data?.length) throw new Error('Not allowed');
      const f = image?.split('/problem-images/')[1]; if (f) await sb.storage.from('problem-images').remove([decodeURIComponent(f)]).catch(() => {});
    },
    imagePx: 1400,
    async upload(blob, name) {
      const {error} = await sb.storage.from('problem-images').upload(name, blob, {contentType: blob.type, cacheControl: '31536000'}); if (error) throw error;
      return sb.storage.from('problem-images').getPublicUrl(name).data.publicUrl;
    },
    site(url) { sb.rpc('set_site', {url}).then(() => {}, () => {}); },
    async setZone(zone) { const {error} = await sb.rpc('set_time_zone', {zone}); if (error) throw error; },
    async setPlan(id, v) { const {data, error} = await sb.from('profiles').update({is_premium: v.premium, plan_classes: v.classes, plan_until: v.until}).eq('id', id).select('id'); if (error) throw error; if (!data?.length) throw new Error('Not allowed'); },
    async setPremium(id, on) {
      const {error} = await sb.from('profiles').update({is_premium: on}).eq('id', id);
      if (error) throw error;
    }
  };
}

/* ---------- progress maths ---------- */
function addAnswer(p, pid, choice, ok, secs, at) {
  const r = p.answers[pid];
  const g = p.gen?.[pid] || readyP(pid) || mineOnly(pid);
  if (!r && g) {
    const k = A.key(g.topic, g.sub, g.track || 'amc8');
    p.ai[k] = p.ai[k] || {n: 0, first: 0};
    p.ai[k].n++; if (ok) p.ai[k].first++;
    A.bump(p, g.topic, g.sub, ok, g.track || 'amc8');
  }
  if (!r) p.answers[pid] = {n: 1, first: ok, solved: ok, last: choice, ok, secs, at, at0: at, wrong: ok ? 0 : 1, run: ok ? 1 : 0, tsum: secs || 0, tn: secs ? 1 : 0};
  else Object.assign(r, {n: r.n + 1, solved: r.solved || ok, last: choice, ok, secs, at, wrong: (r.wrong || 0) + (ok ? 0 : 1), run: ok ? (r.run || 0) + 1 : 0, tsum: (r.tsum || 0) + (secs || 0), tn: (r.tn || 0) + (secs ? 1 : 0)});
}
// Spaced review: a problem you got wrong comes back after 1, 3, 7 and 14 days of correct answers, then retires.
const REVIEW_GAP = [0, 1, 3, 7, 14];
function reviewDue(p, now = Date.now()) {
  const out = [];
  for (const [id, a] of Object.entries(p.answers)) {
    if (!isOpen(id) || !a.wrong) continue;
    const run = a.run || 0;
    if (run >= REVIEW_GAP.length) continue;
    const due = a.at + REVIEW_GAP[run] * 864e5;
    if (due <= now) out.push({id, a, due});
  }
  return out.sort((x, y) => (x.a.run - y.a.run) || (x.due - y.due));
}
function reviewNext(p) {
  let soonest = null;
  for (const [id, a] of Object.entries(p.answers)) {
    if (!isOpen(id) || !a.wrong || (a.run || 0) >= REVIEW_GAP.length) continue;
    const due = a.at + REVIEW_GAP[a.run || 0] * 864e5;
    if (soonest == null || due < soonest) soonest = due;
  }
  return soonest;
}
// Smart practice: a bank problem from the weakest subtopic, at the difficulty that matches the student's level there.
function smartPick(p, exclude) {
  const st = statsOf(p);
  const left = openList().filter(q => !p.answers[q.id]?.solved && q.id !== exclude);
  if (!left.length) return null;
  const score = s => { const n = s.tried + s.aiN, f = s.first + s.aiFirst; return n ? (f + 1) / (n + 2) : 0.5 + Math.random() * 0.05; };
  const subs = st.subs.filter(s => left.some(q => q.topic === s.topic && q.sub === s.sub)).sort((a, b) => score(a) - score(b));
  const pickFrom = subs.slice(0, 3);
  const sub = pickFrom[Math.floor(Math.random() * Math.random() * pickFrom.length)] || subs[0];
  const lv = A.levelOf(p, sub.topic, sub.sub);
  const want = lv <= 2 ? 1 : lv === 3 ? 2 : 3;
  const c = left.filter(q => q.topic === sub.topic && q.sub === sub.sub).sort((a, b) => Math.abs(a.diff - want) - Math.abs(b.diff - want) || (p.answers[a.id] ? 1 : 0) - (p.answers[b.id] ? 1 : 0));
  const n = st.subs.find(s => s === sub);
  const why = n.tried + n.aiN ? `${pct(n.first + n.aiFirst, n.tried + n.aiN)}% right first try here so far` : 'a subtopic you have not tried yet';
  return {id: c[0].id, why};
}
// Experience points and levels, computed from the record (nothing extra to store).
const LEVELS_XP = [[0, 'Starter'], [120, 'Explorer'], [350, 'Solver'], [800, 'Strategist'], [1600, 'Challenger'], [3000, 'Champion'], [5500, 'Olympian']];
function xpOf(p) {
  p = view(p);
  let xp = 0;
  for (const [id, a] of Object.entries(p.answers)) { const q = byId[id] || adById[id] || readyP(id) || p.gen?.[id]; if (!q) continue; if (a.solved) xp += (q.diff || 2) * 10; if (a.first) xp += 8; }
  for (const t of p.tests) xp += t.score * 6 + (t.score === t.total && t.total >= 10 ? 60 : 0);
  return xp;
}
function levelInfo(p) {
  const xp = xpOf(p);
  let i = 0; while (i + 1 < LEVELS_XP.length && xp >= LEVELS_XP[i + 1][0]) i++;
  const cur = LEVELS_XP[i], nxt = LEVELS_XP[i + 1];
  return {xp, n: i + 1, name: cur[1], next: nxt?.[1], into: xp - cur[0], span: nxt ? nxt[0] - cur[0] : 1, pct: nxt ? pct(xp - cur[0], nxt[0] - cur[0]) : 100};
}
const BADGES = [
  ['first', 'First step', 'Solve your first problem', '★', p => Object.values(p.answers).some(a => a.solved)],
  ['ten', 'Ten down', 'Solve 10 problems', '10', p => Object.values(p.answers).filter(a => a.solved).length >= 10],
  ['fifty', 'Half century', 'Solve 50 problems', '50', p => Object.values(p.answers).filter(a => a.solved).length >= 50],
  ['hundred', 'Centurion', 'Solve 100 problems', '100', p => Object.values(p.answers).filter(a => a.solved).length >= 100],
  ['streak3', 'On a roll', 'Practice 3 days in a row', '3d', p => streakOf(p) >= 3],
  ['streak7', 'Week warrior', 'Practice 7 days in a row', '7d', p => streakOf(p) >= 7],
  ['sharp', 'Sharp eye', '10 first-try correct in a row', '⚡', p => { let run = 0; for (const a of Object.values(p.answers).sort((x, y) => x.at - y.at)) { run = a.first ? run + 1 : 0; if (run >= 10) return true; } return false; }],
  ['test1', 'Test taker', 'Finish a mock test', '⏱', p => p.tests.length >= 1],
  ['test80', 'Top form', 'Score 80% or more on a full-length test', '80', p => p.tests.some(t => t.items?.length >= PRESETS[0].n && pct(t.score, t.total) >= 80)],
  ['perfect', 'Flawless', 'A perfect score on any test of 10 or more', '✓', p => p.tests.some(t => t.total >= 10 && t.score === t.total)],
  ['explorer', 'Explorer', 'Try every topic', '✦', p => TOPICS.every(t => PROBS.some(q => q.topic === t && p.answers[q.id]))],
  ['allsubs', 'Cartographer', 'Try every subtopic', '∀', p => ALLSUBS.every(x => PROBS.some(q => q.topic === x.topic && q.sub === x.sub && p.answers[q.id]))],
  ['challenge', 'Fearless', 'Solve 20 challenge-level problems', '!', p => PROBS.filter(q => q.diff === 3 && p.answers[q.id]?.solved).length >= 20],
  ['comeback', 'Comeback', 'Solve 10 problems you once missed', '↻', p => Object.values(p.answers).filter(a => a.wrong && a.solved).length >= 10]
];
const earned = q => { const p = view(q); return BADGES.filter(b => { try { return b[4](p); } catch { return false; } }); };
// Problem of the day: the same bank problem for everyone, chosen from the date.
function dailyProblem(d = new Date()) {
  const key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  let h = key * 2654435761 % 4294967296; h = (h ^ (h >>> 13)) * 1274126177 % 4294967296;
  const from = openList(), mids = from.filter(q => q.diff >= 2);
  return mids[Math.abs(h) % mids.length] || from[0];
}
// The next AMC 8 window (each school picks one day inside it).
const AMC8_WINDOW = {name: 'AMC 8', start: new Date(2027, 0, 21), end: new Date(2027, 0, 27, 23, 59), label: 'January 21 to 27, 2027'};
// The hero sky follows the visitor's clock: dawn, day, dusk, night.
function skyOf(h = new Date().getHours()) { return h < 5 ? 'night' : h < 8 ? 'dawn' : h < 17 ? 'day' : h < 20 ? 'dusk' : 'night'; }
// Drifting math symbols in the hero (positions seeded so every load looks a little different).
const SYMS = ['\\sum', '\\pi', '\\sqrt2', '\\infty', '\\theta', '\\ne', '\\approx', '\\tfrac12', 'x^2', '\\Delta', '\\varphi', '7!', '\\angle', '\\equiv', '90^\\circ'];
function driftHTML(syms = SYMS) {
  const n = innerWidth < 600 ? 7 : 14, out = [];
  for (let i = 0; i < n; i++) { const r = Math.random; out.push(`<b style="left:${(r() * 96).toFixed(1)}%;font-size:${(18 + r() * 34).toFixed(0)}px;animation-duration:${(16 + r() * 18).toFixed(1)}s;animation-delay:-${(r() * 30).toFixed(1)}s;opacity:${(.08 + r() * .14).toFixed(2)}">${TX.tex(syms[i % syms.length])}</b>`); }
  return out.join('');
}
const FORMULAS = [['a^2+b^2=c^2', 'Pythagoras'], ['\\binom nk=\\frac{n!}{k!\\,(n-k)!}', 'Choosing'], ['1+2+\\cdots+n=\\frac{n(n+1)}2', 'Triangular numbers'], ['A=\\pi r^2', 'Area of a circle'], ['\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b)=ab', 'GCF times LCM'], ['(a+b)^2=a^2+2ab+b^2', 'A perfect square'], ['V-E+F=2', "Euler's formula"], ['P(A)=\\frac{\\text{favourable}}{\\text{total}}', 'Probability'], ['x^2-y^2=(x-y)(x+y)', 'Difference of squares'], ['0.999\\ldots=1', 'A famous surprise'], ['180^\\circ(n-2)', 'Angles of a polygon']];
// Live countdown: one shared ticker updates every [data-cd] block on the page each second.
function cdParts(start, now = new Date()) {
  let ms = Math.max(0, start - now);
  const d = Math.floor(ms / 864e5); ms -= d * 864e5;
  const h = Math.floor(ms / 36e5); ms -= h * 36e5;
  const m = Math.floor(ms / 6e4); ms -= m * 6e4;
  return {d, h, m, s: Math.floor(ms / 1e3)};
}
function countdownHTML(cls = '', C = CONTEST) {
  const CI = contestInfo(C); if (!CI) return '';
  if (!CI.days && CI.text) return `<div class="cdl ${cls}"><div class="now"><b>${CI.text}</b><span>${CI.sub}</span></div></div>`;
  const p = cdParts(C.start), cell = (v, u, l) => `<div class="c"><b data-u="${u}">${String(v).padStart(2, '0')}</b><span>${l}</span></div>`;
  return `<div class="cdl ${cls}" data-cd="${+C.start}"><div class="cdt"><span class="dot"></span>${esc(C.name)} · ${esc(C.label)}</div><div class="cells">${cell(p.d, 'd', 'days')}<i>:</i>${cell(p.h, 'h', 'hours')}<i>:</i>${cell(p.m, 'm', 'min')}<i>:</i>${cell(p.s, 's', 'sec')}</div></div>`;
}
function startCountdown() {
  if (S.cdT) return;
  S.cdT = setInterval(() => {
    const blocks = document.querySelectorAll('[data-cd]'); if (!blocks.length) return;
    let done = false;
    blocks.forEach(bl => { const p = cdParts(+bl.dataset.cd); if (!p.d && !p.h && !p.m && !p.s) done = true; bl.querySelectorAll('b[data-u]').forEach(b => { const v = String(p[b.dataset.u]).padStart(2, '0'); if (b.textContent !== v) { b.textContent = v; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); } }); });
    if (done) { clearInterval(S.cdT); S.cdT = 0; render(); }
  }, 1000);
}
function contestInfo(C = CONTEST, now = new Date()) {
  if (!C) return null;
  const days = Math.ceil((C.start - now) / 864e5);
  if (days > 0) return {days, text: `${days} day${days === 1 ? '' : 's'} to the ${C.name}`, sub: C.label};
  if (now <= C.end) return {days: 0, text: `${C.name} is here`, sub: 'Good luck!'};
  return null;
}
const weekStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; };
const weekCount = p => Object.values(p.answers).filter(a => a.at >= weekStart()).length + p.tests.filter(t => t.at >= weekStart()).reduce((n, t) => n + t.total, 0);
const goalOf = () => +ls.get('amc8.goal.' + (me?.id || '')) || 20;
const avgSecs = (p, f) => { let s = 0, n = 0; for (const q of PROBS) { const a = p.answers[q.id]; if (a && f(q) && a.tn) { s += a.tsum; n += a.tn; } } return n ? Math.round(s / n) : 0; };
function statsOf(p) {
  const by = {};
  for (const x of ALLSUBS) by[x.topic + '|' + x.sub] = {topic: x.topic, sub: x.sub, total: 0, tried: 0, first: 0, solved: 0};
  for (const q of PROBS) {
    const k = q.topic + '|' + q.sub;
    by[k] ??= {topic: q.topic, sub: q.sub, total: 0, tried: 0, first: 0, solved: 0};
    const b = by[k], a = p.answers[q.id];
    b.total++;
    if (a) { b.tried++; if (a.first) b.first++; if (a.solved) b.solved++; }
  }
  for (const b of Object.values(by)) { const x = p.ai?.[A.key(b.topic, b.sub)]; b.aiN = x?.n || 0; b.aiFirst = x?.first || 0; }
  const all = Object.values(by);
  const sum = f => all.reduce((s, b) => s + b[f], 0);
  return {subs: all, tried: sum('tried'), first: sum('first'), solved: sum('solved'), total: PROBS.length, aiN: sum('aiN'), aiFirst: sum('aiFirst')};
}
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const topicRoll = subs => TOPICS.map(t => {
  const s = subs.filter(x => x.topic === t);
  return {topic: t, subs: s, tried: s.reduce((a, b) => a + b.tried, 0), first: s.reduce((a, b) => a + b.first, 0), solved: s.reduce((a, b) => a + b.solved, 0), total: s.reduce((a, b) => a + b.total, 0)};
});
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const fmtDate = t => new Date(t).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'});

/* ---------- visual helpers ---------- */
const DIFF = {1: ['Warm-up', 'c1'], 2: ['Core', 'c2'], 3: ['Challenge', 'c3']};
const chip = d => `<span class="chip ${DIFF[d]?.[1] || ''}">${DIFF[d]?.[0] || 'Core'}</span>`;
let ringN = 0;
function ring(v, size = 64, label, cls = '') {
  const r = size / 2 - (size > 100 ? 10 : 6), c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, v)) / 100);
  const [c1, c2] = v >= 70 ? ['#35d0a0', '#0f9a5a'] : v >= 40 ? ['#6b78ff', '#1d2bd8'] : ['#ffc93c', '#ff6b4a'];
  const gid = 'rg' + (++ringN);
  return `<svg class="ring ${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--soft)" stroke-width="${size > 100 ? 12 : 7}"/>
    <circle class="arc" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#${gid})" stroke-width="${size > 100 ? 12 : 7}" stroke-linecap="round"
      style="--c:${c.toFixed(1)}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="central">${label ?? Math.round(v) + '%'}</text></svg>`;
}
// One small icon per topic, used in lists and on the landing page.
const ICON = {
  'Arithmetic': '<rect x="4" y="4" width="28" height="28" rx="8" fill="#eef0ff"/><path d="M11 13h14M11 18h14M11 23h8" stroke="#1d2bd8" stroke-width="2.6" stroke-linecap="round"/>',
  'Number Theory': '<circle cx="18" cy="18" r="14" fill="#fff3d1"/><text x="18" y="23" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="800" font-size="15" fill="#8a5a00">17</text>',
  'Algebra': '<rect x="4" y="4" width="28" height="28" rx="8" fill="#e4f7ec"/><text x="18" y="24" text-anchor="middle" font-family="Spectral,serif" font-style="italic" font-weight="600" font-size="18" fill="#0f7a43">x</text>',
  'Geometry': '<circle cx="18" cy="18" r="14" fill="#ffe7e0"/><path d="M18 8l9 16H9z" fill="none" stroke="#ff6b4a" stroke-width="2.6" stroke-linejoin="round"/>',
  'Counting & Probability': '<rect x="4" y="4" width="28" height="28" rx="8" fill="#e9e6ff"/><circle cx="12" cy="12" r="2.4" fill="#5a4fcf"/><circle cx="24" cy="12" r="2.4" fill="#5a4fcf"/><circle cx="18" cy="18" r="2.4" fill="#5a4fcf"/><circle cx="12" cy="24" r="2.4" fill="#5a4fcf"/><circle cx="24" cy="24" r="2.4" fill="#5a4fcf"/>',
  'Statistics & Logic': '<rect x="4" y="4" width="28" height="28" rx="8" fill="#dff3ff"/><path d="M11 25v-6M18 25V11M25 25v-9" stroke="#0a6fa8" stroke-width="3.2" stroke-linecap="round"/>'
};
const icon = t => `<svg viewBox="0 0 36 36" aria-hidden="true">${ICON[t] || ICON['Arithmetic']}</svg>`;
// Larger line illustrations for the topic cards. Drawn with a slightly wobbly hand: round caps, uneven lines.
const ILLO = {
  'Arithmetic': `<circle cx="42" cy="46" r="28"/><path d="M42 46 L42 18 A28 28 0 0 1 70 46 Z" fill="currentColor" fill-opacity=".18"/><path d="M42 46 L70 46 M42 46 L22 66 M42 46 L42 18"/><text x="84" y="40" font-size="22" font-weight="700" font-family="Spectral,Georgia,serif" fill="currentColor" stroke="none">¾</text><path d="M86 48 q10 6 20 0" stroke-opacity=".6"/>`,
  'Number Theory': `<g>${[2,3,4,5,6,7,8,9,10,11,12,13].map((n, i) => `<rect x="${12 + (i % 6) * 17}" y="${22 + Math.floor(i / 6) * 22}" width="14" height="17" rx="3" ${[2,3,5,7,11,13].includes(n) ? 'fill="currentColor" fill-opacity=".22"' : 'fill="none"'}/><text x="${19 + (i % 6) * 17}" y="${35 + Math.floor(i / 6) * 22}" font-size="9.5" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="700" fill="currentColor" stroke="none">${n}</text>`).join('')}</g><path d="M10 72 q50 8 100 0" stroke-opacity=".5" stroke-dasharray="3 5"/>`,
  'Algebra': `<path d="M60 20 v46"/><path d="M48 66 h24"/><path d="M22 30 h76"/><path d="M22 30 l-10 20 h20 z" fill="currentColor" fill-opacity=".15"/><path d="M98 30 l-10 20 h20 z" fill="currentColor" fill-opacity=".15"/><text x="22" y="47" font-size="14" text-anchor="middle" font-family="Spectral,Georgia,serif" font-style="italic" font-weight="700" fill="currentColor" stroke="none">x</text><text x="98" y="47" font-size="13" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="700" fill="currentColor" stroke="none">3</text><circle cx="60" cy="20" r="3" fill="currentColor"/>`,
  'Geometry': `<path d="M18 70 L68 70 L68 22 Z" fill="currentColor" fill-opacity=".14"/><path d="M60 70 v-8 h8"/><path d="M86 18 l-12 50 M86 18 l18 50" stroke-width="3"/><circle cx="86" cy="16" r="4" fill="currentColor"/><path d="M62 72 a40 40 0 0 1 44 -4" stroke-dasharray="4 6" stroke-opacity=".7"/><text x="38" y="66" font-size="11" font-family="Spectral,Georgia,serif" font-style="italic" fill="currentColor" stroke="none">a</text><text x="72" y="48" font-size="11" font-family="Spectral,Georgia,serif" font-style="italic" fill="currentColor" stroke="none">b</text>`,
  'Counting & Probability': `<rect x="14" y="26" width="40" height="40" rx="9" fill="currentColor" fill-opacity=".12"/><g fill="currentColor" stroke="none"><circle cx="25" cy="37" r="3.6"/><circle cx="43" cy="37" r="3.6"/><circle cx="34" cy="46" r="3.6"/><circle cx="25" cy="55" r="3.6"/><circle cx="43" cy="55" r="3.6"/></g><path d="M70 46 h12 M82 46 q8 0 8 -12 h10 M82 46 q8 0 8 12 h10 M100 34 q6 0 6 -6 M100 34 q6 0 6 6 M100 58 q6 0 6 -6 M100 58 q6 0 6 6"/><circle cx="70" cy="46" r="3" fill="currentColor"/>`,
  'Statistics & Logic': `<path d="M14 72 h96"/><rect x="22" y="50" width="12" height="22" rx="3" fill="currentColor" fill-opacity=".2"/><rect x="40" y="36" width="12" height="36" rx="3" fill="currentColor" fill-opacity=".35"/><rect x="58" y="24" width="12" height="48" rx="3" fill="currentColor" fill-opacity=".5"/><rect x="76" y="40" width="12" height="32" rx="3" fill="currentColor" fill-opacity=".3"/><rect x="94" y="56" width="12" height="16" rx="3" fill="currentColor" fill-opacity=".18"/><path d="M14 64 C 40 62 48 18 64 18 S 88 62 110 64" stroke-width="2.6"/>`
};
const illo = t => `<svg class="illo" viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ILLO[t] || ''}</svg>`;
// Each topic has its own colour pair, used on problem cards, topic cards and the practice sidebar.
const TCOL = {'Arithmetic': '#1d2bd8', 'Number Theory': '#d98c00', 'Algebra': '#0f8a4a', 'Geometry': '#ff6b4a', 'Counting & Probability': '#6a4fd8', 'Statistics & Logic': '#0a7fc2'};
const TCOL2 = {'Arithmetic': '#6b78ff', 'Number Theory': '#ffc93c', 'Algebra': '#35d0a0', 'Geometry': '#ffa08a', 'Counting & Probability': '#b39dff', 'Statistics & Logic': '#5fc4ff'};
// Sections beyond AMC 8 bring their own topics: give each a colour pair, an icon and a large letter.
// Lighter partner colours keep topic names readable on the dark theme.
const tcol = t => `light-dark(${TCOL[t] || '#1d2bd8'},${TCOL2[t] || '#6b78ff'})`;
const TPAL = [['#1d2bd8', '#6b78ff'], ['#0f8a4a', '#35d0a0'], ['#ff6b4a', '#ffa08a'], ['#6a4fd8', '#b39dff'], ['#d98c00', '#ffc93c'], ['#0a7fc2', '#5fc4ff'], ['#c2185b', '#ff8ab5']];
const TGLYPH = {'Arithmetic': '÷', 'Number Theory': '17', 'Counting & Probability': '∑', 'Statistics & Logic': 'μ', 'Number sense': '½', 'Number theory': '17', 'Number': '7', 'Algebra': 'x', 'Algebra & functions': 'f', 'Geometry': '△', 'Counting': '!', 'Counting & probability': '∑', 'Combinatorics': '!', 'Probability': 'P', 'Probability & statistics': 'P', 'Statistics & probability': 'μ', 'Statistics & logic': 'μ', 'Trigonometry': 'θ', 'Trigonometry & complex numbers': 'ω', 'Complex numbers': 'i', 'Complex analysis': 'z', 'Proof writing': '∎', 'Precalculus & calculus': '∫', 'Calculus': '∫', 'Linear algebra': 'λ', 'Differential equations': 'y′', 'Real analysis': 'ε', 'Abstract algebra': 'G'};
function styleTopic(t, i) {
  if (!TCOL[t]) [TCOL[t], TCOL2[t]] = TPAL[i % TPAL.length];
  ICON[t] ||= `<rect x="4" y="4" width="28" height="28" rx="8" fill="${TCOL2[t]}" fill-opacity=".28"/><text x="18" y="24.5" text-anchor="middle" font-family="Spectral,Georgia,serif" font-weight="600" font-size="18" style="fill:${tcol(t)}">${TGLYPH[t] || '∑'}</text>`;
}
const shortTopic = t => ({'Number Theory': 'Numbers', 'Number theory': 'Numbers', 'Differential equations': 'Diff. equations', 'Trigonometry & complex numbers': 'Trig & complex', 'Precalculus & calculus': 'Calculus'})[t] || t.replace(/ & .*/, '');
// Floating geometric art for the blue bands (decorative).
const ART = `<svg class="art" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="gy" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ffd76b"/><stop offset="1" stop-color="#ffb02e"/></linearGradient>
  <linearGradient id="gc" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ff8a6a"/><stop offset="1" stop-color="#ff5a36"/></linearGradient></defs>
  <g fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2">
    <g class="spin"><circle cx="1000" cy="80" r="210"/><circle cx="1000" cy="80" r="140" stroke-dasharray="4 14"/><circle cx="1000" cy="80" r="70" stroke-dasharray="18 10"/></g>
    <path d="M20 600 L220 600 L20 420 Z" stroke-opacity=".4"/><path d="M20 575 h25 v25" stroke-opacity=".4"/>
    <path d="M620 40 v150 M620 190 h190"/><path d="M620 190 Q700 70 810 70" stroke-opacity=".6"/>
    <path d="M300 520 h260" stroke-dasharray="2 10"/>
  </g>
  <g fill="#fff" fill-opacity=".12">${Array.from({length: 40}, (_, i) => `<circle cx="${800 + (i % 8) * 36}" cy="${380 + Math.floor(i / 8) * 36}" r="3"/>`).join('')}</g>
  <g class="float1"><circle cx="1120" cy="470" r="52" fill="url(#gy)"/><circle cx="1120" cy="470" r="52" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>
  <g class="float2"><path d="M460 500 l52 -90 l52 90 Z" fill="url(#gc)"/></g>
  <g class="float3"><rect x="660" y="430" width="92" height="92" rx="16" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".5" stroke-width="2" transform="rotate(14 706 476)"/></g>
  <g fill="#fff" fill-opacity=".18" font-family="Spectral,serif" font-size="68"><text x="760" y="120">√2</text><text x="1080" y="320">x²</text><text x="300" y="560">π</text><text x="560" y="300" font-size="48">∑</text></g>
</svg>`;
// Six-axis radar of first-try accuracy per topic.
function radar(roll, size = 220) {
  const c = size / 2, R = c - 34, n = roll.length, ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;
  const pt = (i, r) => `${(c + r * Math.cos(ang(i))).toFixed(1)},${(c + r * Math.sin(ang(i))).toFixed(1)}`;
  const vals = roll.map(r => { const t = r.tried + (r.aiN || 0), f = r.first + (r.aiFirst || 0); return t ? f / t : 0; });
  const poly = vals.map((v, i) => pt(i, Math.max(.06, v) * R)).join(' ');
  const gid = 'rd' + (++ringN);
  return `<svg class="radar" viewBox="-46 0 ${size + 92} ${size}" width="${size + 92}" height="${size}" role="img" aria-label="Accuracy by topic">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b78ff" stop-opacity=".75"/><stop offset="1" stop-color="#ff6b4a" stop-opacity=".55"/></linearGradient></defs>
    ${[.25, .5, .75, 1].map(k => `<polygon points="${roll.map((_, i) => pt(i, R * k)).join(' ')}" fill="none" stroke="var(--line)" stroke-width="1"/>`).join('')}
    ${roll.map((_, i) => `<line x1="${c}" y1="${c}" x2="${pt(i, R).split(',')[0]}" y2="${pt(i, R).split(',')[1]}" stroke="var(--line)"/>`).join('')}
    <polygon class="shape" points="${poly}" fill="url(#${gid})" stroke="var(--acc2)" stroke-width="2.5" stroke-linejoin="round"/>
    ${vals.map((v, i) => `<circle cx="${pt(i, Math.max(.06, v) * R).split(',')[0]}" cy="${pt(i, Math.max(.06, v) * R).split(',')[1]}" r="4" fill="${TCOL[roll[i].topic] || 'var(--acc)'}" stroke="var(--paper)" stroke-width="2"/>`).join('')}
    ${roll.map((r, i) => { const [x, y] = pt(i, R + 20).split(','); const short = shortTopic(r.topic); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="600" style="fill:${tcol(r.topic)}">${esc(short)}</text>`; }).join('')}
  </svg>`;
}
// Twelve-week activity calendar.
function heatmap(p) {
  const counts = {};
  for (const a of Object.values(p.answers)) if (a.at) { const k = new Date(a.at).toDateString(); counts[k] = (counts[k] || 0) + 1; }
  for (const t of p.tests) { const k = new Date(t.at).toDateString(); counts[k] = (counts[k] || 0) + t.total; }
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = new Date(today); start.setDate(start.getDate() - 83 - ((start.getDay() + 6) % 7));
  const cells = [];
  for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) { const n = counts[d.toDateString()] || 0; cells.push(`<i class="l${n ? Math.min(4, Math.ceil(n / 4)) : 0}" title="${fmtDate(+d)}: ${n} problem${n === 1 ? '' : 's'}"></i>`); }
  const months = [], seen = new Set();
  let lastW = -9;
  for (let d = new Date(start), w = 0; d <= today; d.setDate(d.getDate() + 7), w++) { const m = d.toLocaleDateString(undefined, {month: 'short'}); if (!seen.has(m) && w - lastW >= 3) { seen.add(m); lastW = w; months.push(`<span style="grid-column:${w + 1}">${m}</span>`); } }
  return `<div class="heatwrap"><div class="months">${months.join('')}</div><div class="heat2">${cells.join('')}</div><div class="legend small mute">Less <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> More</div></div>`;
}
// Scroll reveals and counting numbers on the landing page.
function reveal() {
  const els = app.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -10% 0px'});
  els.forEach(e => io.observe(e));
}
function countUp() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { app.querySelectorAll(':not(.steps) > [data-n]').forEach(e => e.textContent = e.dataset.n); return; }
  const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 1100), e = 1 - Math.pow(1 - k, 3); app.querySelectorAll(':not(.steps) > [data-n]').forEach(el => el.textContent = Math.round(+el.dataset.n * e)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
// Hand-drawn notebook scene for the hero (strokes draw themselves on load).
const SCENE = `<svg class="scene" viewBox="0 0 520 420" aria-hidden="true">
  <defs><filter id="rough"><feTurbulence baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6"/></filter></defs>
  <g transform="rotate(-4 260 210)">
    <rect x="40" y="30" width="440" height="360" rx="10" fill="#fffdf6" stroke="#e4ddc8"/>
    <g stroke="#dbe4ff" stroke-width="1">${Array.from({length: 11}, (_, i) => `<line x1="40" y1="${64 + i * 30}" x2="480" y2="${64 + i * 30}"/>`).join('')}</g>
    <line x1="96" y1="30" x2="96" y2="390" stroke="#ffb3b3" stroke-width="1.5"/>
    <g fill="none" stroke="#1d2bd8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)">
      <path class="draw d1" d="M130 300 L130 150 L330 300 Z"/>
      <path class="draw d2" d="M130 170 h20 v20"/>
      <path class="draw d3" d="M120 250 h-12 M110 200 h-12 M110 240 h-12"/>
      <path class="draw d4" d="M360 120 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0"/>
      <path class="draw d5" d="M360 120 L400 120"/>
      <path class="draw d6" d="M120 350 H440 M160 342 v16 M240 342 v16 M320 342 v16 M400 342 v16"/>
    </g>
    <g font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="600" fill="#121a86" class="ink">
      <text x="112" y="235" font-size="20">a</text><text x="230" y="320" font-size="20">b</text><text x="235" y="212" font-size="20">c</text>
      <text x="372" y="112" font-size="16">r</text>
      <text x="150" y="110" font-size="26" fill="#ff6b4a">a² + b² = c²</text>
      <text x="300" y="235" font-size="22">A = πr²</text>
      <text x="150" y="378" font-size="13" fill="#595d80">0</text><text x="233" y="378" font-size="13" fill="#595d80">1</text><text x="313" y="378" font-size="13" fill="#595d80">2</text><text x="393" y="378" font-size="13" fill="#595d80">3</text>
    </g>
    <circle class="pop" cx="280" cy="350" r="7" fill="#ffc93c" stroke="#1d2bd8" stroke-width="2.5"/>
    <path class="draw d7" d="M420 300 c 10 -30 40 -30 50 0 c -20 10 -30 10 -50 0" fill="none" stroke="#ff6b4a" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pencil" transform="rotate(35 470 90)"><rect x="462" y="20" width="16" height="120" rx="3" fill="#ffc93c" stroke="#121a86" stroke-width="2"/><path d="M462 140 l8 22 l8 -22 Z" fill="#f3d2a0" stroke="#121a86" stroke-width="2"/><path d="M467 154 l3 8 l3 -8 Z" fill="#121a86"/><rect x="462" y="20" width="16" height="14" rx="3" fill="#ff6b4a" stroke="#121a86" stroke-width="2"/></g>
</svg>`;
// Confetti burst, used when a problem is solved on the first try.
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = $('#fx'); if (!cv) return;
  const ctx = cv.getContext('2d'); cv.hidden = false; cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#1d2bd8', '#ff6b4a', '#ffc93c', '#35d0a0', '#8f99ff'];
  const GL = ['∑', 'π', '√', '∞', '+', '=', '×', '∫', 'θ', '½'];
  const ps = Array.from({length: 110}, (_, i) => ({x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 12 - 4, s: 5 + Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * Math.PI, vr: (Math.random() - .5) * .3, g: i % 3 === 0 ? GL[Math.floor(Math.random() * GL.length)] : ''}));
  let t = 0;
  const step = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .99; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - t / 80); if (p.g) { ctx.font = `700 ${p.s * 3.2}px Outfit, Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.g, 0, 0); } else ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); ctx.restore(); }
    if (++t < 85) requestAnimationFrame(step); else { ctx.clearRect(0, 0, cv.width, cv.height); cv.hidden = true; }
  };
  requestAnimationFrame(step);
}
// Days in a row with at least one answer, counting back from today or yesterday.
function streakOf(p) {
  const days = new Set(Object.values(p.answers).filter(a => a.at).map(a => new Date(a.at).toDateString()));
  p.tests.forEach(t => days.add(new Date(t.at).toDateString()));
  let n = 0, d = new Date();
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) { n++; d.setDate(d.getDate() - 1); }
  return n;
}


/* ----- v4.4 art layer ----- */
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// A living mathematical canvas behind the hero: by day, particles ride a flow field made of sines;
// by night, a drifting constellation. Pointer stirs the field. Pauses when off screen or in a hidden tab.
function fieldCanvas(hero) {
  if (!hero || hero.querySelector('canvas.field') || reduced()) return;
  const cv = document.createElement('canvas'); cv.className = 'field'; cv.setAttribute('aria-hidden', 'true');
  hero.insertBefore(cv, hero.firstChild);
  const ctx = cv.getContext('2d'), night = hero.classList.contains('night');
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  let W = 0, H = 0, ps = [], t = 0, on = true, raf = 0, px = -1e4, py = -1e4;
  const COLS = night ? ['#ffe08a', '#ffffff', '#8f99ff', '#2bd4c6'] : ['#ffc93c', '#ffffff', '#ff8a6b', '#35d0a0', '#b39dff'];
  const size = () => { const r = hero.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const n = night ? (W < 600 ? 40 : 90) : (W < 600 ? 70 : 190);
    ps = Array.from({length: n}, () => spawn(true)); };
  const spawn = any => ({x: Math.random() * W, y: any ? Math.random() * H : Math.random() < .5 ? -4 : H + 4, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, life: 60 + Math.random() * 240, c: COLS[Math.floor(Math.random() * COLS.length)], r: .6 + Math.random() * 1.6, w: .6 + Math.random() * 1.1});
  const ang = (x, y) => Math.sin(x * .0042 + t * .22) * Math.cos(y * .0036 - t * .17) * 4.2 + Math.sin((x + y) * .0021 + t * .11) * 2.1;
  const step = () => {
    raf = 0; if (!cv.isConnected) return; if (!on || document.hidden) return;
    t += .012;
    if (night) {
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) { p.x += p.vx; p.y += p.vy; if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10; const dx = p.x - px, dy = p.y - py, d2 = dx * dx + dy * dy; if (d2 < 22000) { const d = Math.sqrt(d2) || 1; p.x += dx / d * .9; p.y += dy / d * .9; } }
      ctx.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const a = ps[i], b = ps[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy; if (d2 < 12100) { ctx.strokeStyle = `rgba(255,255,255,${(.22 * (1 - d2 / 12100)).toFixed(3)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
      for (const p of ps) { const tw = .55 + .45 * Math.sin(t * 3 + p.life); ctx.globalAlpha = tw; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    } else {
      ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.045)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i], a = ang(p.x, p.y);
        let vx = Math.cos(a) * 1.25, vy = Math.sin(a) * 1.25;
        const dx = p.x - px, dy = p.y - py, d2 = dx * dx + dy * dy;
        if (d2 < 32000) { const d = Math.sqrt(d2) || 1, k = (1 - d / 179) * 2.2; vx += -dy / d * k; vy += dx / d * k; }
        const nx = p.x + vx, ny = p.y + vy;
        ctx.strokeStyle = p.c; ctx.globalAlpha = .55; ctx.lineWidth = p.w; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
        p.x = nx; p.y = ny; p.life--;
        if (p.life <= 0 || p.x < -6 || p.x > W + 6 || p.y < -6 || p.y > H + 6) ps[i] = spawn(false);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    raf = requestAnimationFrame(step);
  };
  const go = () => { if (!raf && on && !document.hidden && cv.isConnected) raf = requestAnimationFrame(step); };
  size(); go();
  new IntersectionObserver(es => { on = es[0].isIntersecting; go(); }, {threshold: .02}).observe(hero);
  document.addEventListener('visibilitychange', go);
  addEventListener('resize', () => { if (cv.isConnected && Math.abs(hero.getBoundingClientRect().width - W) > 2) size(); }, {passive: true});
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; }, {passive: true});
  hero.addEventListener('pointerleave', () => { px = py = -1e4; });
}
// Figures draw themselves: every stroked shape is traced like pen on paper, fills and labels fade in after.
// Only figures that were not on screen in the previous render are animated, so re-renders of one card stay still.
let figPrev = new Set();
function drawFigs(root) {
  const svgs = [...root.querySelectorAll('.pfig svg, .figtile svg')];
  const now = new Set(svgs.map(s => s.outerHTML));
  if (!reduced()) svgs.forEach(svg => {
    if (svg.dataset.drawn || figPrev.has(svg.outerHTML)) return;
    svg.dataset.drawn = '1';
    const shapes = [...svg.querySelectorAll('path, line, polyline, polygon, circle, ellipse, rect')];
    let i = 0;
    const cap = Math.min(1500, 160 + shapes.length * 90);
    shapes.forEach(el => {
      const cs = getComputedStyle(el), st = cs.stroke, hasStroke = st && st !== 'none' && el.getAttribute('stroke') !== 'none';
      const delay = Math.min(cap, i * 90); i++;
      if (hasStroke && !el.getAttribute('stroke-dasharray') && el.getTotalLength) {
        let L = 0; try { L = el.getTotalLength(); } catch {} 
        if (L > 1) { el.style.strokeDasharray = L; el.style.strokeDashoffset = L; const a = el.animate([{strokeDashoffset: L}, {strokeDashoffset: 0}], {duration: Math.min(900, 220 + L * 1.4), delay, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards'}); a.onfinish = () => { el.style.strokeDasharray = ''; el.style.strokeDashoffset = ''; }; }
      } else el.animate([{opacity: 0}, {opacity: 1}], {duration: 400, delay: delay + 200, fill: 'backwards'});
      const fo = parseFloat(cs.fillOpacity); if (cs.fill !== 'none' && hasStroke && fo > 0) el.animate([{fillOpacity: 0}, {fillOpacity: fo}], {duration: 600, delay: delay + 300, fill: 'backwards'});
    });
    svg.querySelectorAll('text').forEach((el, k) => el.animate([{opacity: 0}, {opacity: 1}], {duration: 450, delay: Math.min(cap, 300 + k * 60), fill: 'backwards'}));
  });
  figPrev = now;
}
// Hand-drawn ink marks: a rough ring around the right letter, a cross through a wrong one.
const INK_RING = '<svg class="inkr" viewBox="0 0 64 64" aria-hidden="true"><path d="M33 5 C 48 3 60 14 59 31 C 58 47 46 60 30 59 C 14 58 4 46 5 30 C 6 15 17 6 34 7 C 45 8 53 15 55 24"/></svg>';
const INK_X = '<svg class="inkr x" viewBox="0 0 36 36" aria-hidden="true"><path d="M10 9 C 14 15 21 23 27 28"/><path d="M27 9 C 22 15 15 22 9 27"/></svg>';
// Each solved problem becomes a star in the student's own sky. Positions are fixed per problem, so the sky grows.
function skyHTML(p, newId) {
  const h = s => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; };
  const pos = id => { const a = h(id), b = h(id + '*'); return [3 + (a % 9400) / 100, 4 + (b % 9200) / 100]; };
  const out = [], lit = [];
  for (const q of PROBS) {
    const [x, y] = pos(q.id), s = p.answers[q.id]?.solved;
    if (s) lit.push([x, y, q]); else out.push(`<circle class="ghost" cx="${x}%" cy="${y}%" r="1"/>`);
  }
  let lines = '';
  if (lit.length > 1) { const by = {}; lit.forEach(l => (by[l[2].topic] ??= []).push(l)); for (const t in by) { const L = by[t]; if (L.length < 2) continue; for (let i = 1; i < Math.min(L.length, 40); i++) { const a = L[i - 1], b = L[i]; const dx = a[0] - b[0], dy = a[1] - b[1]; if (dx * dx + dy * dy < 260) lines += `<line x1="${a[0]}%" y1="${a[1]}%" x2="${b[0]}%" y2="${b[1]}%"/>`; } } }
  const stars = lit.map(([x, y, q]) => { const r = (2 + (h(q.id) % 14) / 10).toFixed(1), c = TCOL2[q.topic] || '#fff', d = `${(h(q.id) % 3200) / 1000 - 3.2}s`; return `<circle class="halo" cx="${x}%" cy="${y}%" r="${r * 3.2}" fill="${c}" opacity=".18" style="animation-delay:${d}"/><circle class="${q.id === newId ? 'nova' : ''}" cx="${x}%" cy="${y}%" r="${r}" fill="${c}" style="animation-delay:${d}"/>`; }).join('');
  return `<svg class="skyof" aria-hidden="true" fill="#fff">${out.join('')}${lines}${stars}</svg>`;
}
// A few drawn figures for the landing page, one from each kind of picture.
function figGallery() {
  const want = ['Volume & 3D solids', 'Circles', 'Logic puzzles', 'Grid paths', 'Tables & charts', 'Symmetry & transformations', 'Patterns', 'Angles'];
  const seen = new Set(), out = [];
  for (const s of want) { const q = PROBS.find(p => p.fig && p.sub === s && !seen.has(p.id)); if (q) { seen.add(q.id); out.push(q); } if (out.length >= 6) break; }
  for (const q of PROBS) { if (out.length >= 6) break; if (q.fig && !seen.has(q.id) && !out.some(o => o.sub === q.sub)) { seen.add(q.id); out.push(q); } }
  return out.map(q => `<div class="figtile" style="--tc:${TCOL[q.topic]}">${figOf(q) ? q.fig : ''}<span>${esc(q.topic)} · ${esc(q.sub)}</span></div>`).join('');
}
// Pascal's triangle mod 2 (the Sierpinski pattern), drawn as a quiet ornament.
function pascalSVG(rows = 32) {
  let row = [1], cells = '';
  for (let r = 0; r < rows; r++) { row.forEach((v, c) => { if (v % 2) cells += `<rect x="${(rows - r + 2 * c) * 5}" y="${r * 9}" width="9" height="8" rx="1.5"/>`; }); row = [1, ...row.slice(1).map((v, i) => (v + row[i]) % 2), 1]; }
  return `<svg class="pascal" viewBox="0 0 ${rows * 10 + 10} ${rows * 9}" fill="#fff" aria-hidden="true">${cells}</svg>`;
}
document.addEventListener('click', e => {
  const on = e.target.closest?.('[data-peek]'); if (!on && !e.target.closest?.('#unpeek')) return;
  S.peek = on ? Date.now() : 0; S.cur = null; S.picked = null; S.checked = false; S.test = null; S.result = null; S.ai.target = null; render();
});
// On a phone the tabs of Admin scroll sideways: bring the open one into view.
function showTab() { const on = app.querySelector('.admtabs .on'), bar = on?.parentElement; if (on && showTab.on !== on) bar.scrollLeft = on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2; showTab.on = on; }
// Re-run the art hooks whenever a view is rendered.
new MutationObserver(() => { if (drawFigs.t) return; drawFigs.t = requestAnimationFrame(() => { drawFigs.t = 0; window.Scratch?.tidy(); showTab(); drawFigs(app); fieldCanvas(app.querySelector('.hero')); }); }).observe(app, {childList: true, subtree: true});

/* ---------- views ---------- */
const hashNow = () => location.hash.slice(1);
const APPVIEWS = ['home', 'practice', 'adaptive', 'test', 'sheets', 'progress', 'students', 'problems', 'bank', 'classroom', 'classes', 'calendar', 'boards', 'board', 'profile', 'ask', 'requests', 'password'];
const ADMIN = /^(students|problems|bank|classes|requests)$/, adminView = () => ADMIN.test(S.view) || (me?.teacher && !room()?.asStudent && /^(calendar|boards|board)$/.test(S.view));
// The form for a question is a public page for visitors, and a page of their own area for students.
const isPublic = h => window.Front.has(h) || h === 'amc8' || h === 'why' || (/^(ask|forgot)$/.test(h) && !me);
let firstShow = true;
function renderPublic(h) {
  S.pub = true; document.body.classList.remove('inapp', 'menuon'); $('#menu').hidden = true; $('#peekbar').hidden = true; app.classList.add('wide'); $('#nav').hidden = true; $('#pubnav').hidden = false;
  document.querySelectorAll('#pubnav a').forEach(a => a.classList.toggle('on', (a.hash === '#' + h && a.id !== 'pubin') || (a.hash === '#' + (h === 'amc8' || h === 'why' ? 'olympiad' : window.Front.groupOf(h)))));
  $('#pubapp').hidden = !me; $('#pubin').hidden = !!me; $('#pubask').hidden = !!me; $('#teachbar').hidden = true; areaTheme(null);
  if (me) $('#pubapp').textContent = me.teacher ? 'My practice' : `My ${nameOf(me.track)}`;
  const amc = h === 'amc8' || h === 'why', name = amc ? 'AMC 8' : window.CONTESTS[h]?.name;
  $('#bsub').textContent = amc ? 'AMC 8 Practice' : name || 'Mathematics tutor';
  document.title = name ? `${name} · Subarna Ghosh` : 'Subarna Ghosh · Mathematics tutor';
  if (h === 'ask' || h === 'forgot') { window.Front.leave(app); app.classList.remove('wide'); document.title = `${h === 'ask' ? 'Ask a question' : 'Forgot your password?'} · Subarna Ghosh`; h === 'ask' ? window.Ask.form(askCtx('ask')) : window.Account.forgot({app, store}); scrollTo(0, 0); }
  else if (amc) { window.Front.leave(app); h === 'why' ? renderWhy() : renderLanding(); scrollTo(0, 0); }
  else window.Front.render(h, {app, me, store, first: firstShow, ART, drift: driftHTML, sky: skyOf(), about: aboutHTML(), reveal, confetti,
    signIn: async (...a) => { me = await store.signIn(...a); await afterLogin(); }});

  firstShow = false;
}
function route() {
  const h = hashNow();
  if (isPublic(h)) return render();
  me ? setView(h) : render();
}
function setView(v) {
  // The address of one classroom in Admin is #classes/<student>.
  // A board is #board/<class>, or #board/b-<board> for one without a class.
  S.cid = S.bid = ''; const sub = /^(classes|board)\/(.+)$/.exec(v); if (sub) { v = sub[1]; if (v === 'board') S.bid = decodeURIComponent(sub[2]); else { S.cid = decodeURIComponent(sub[2]); S.back = '#classes/' + sub[2]; } } else if (v === 'board') v = 'boards'; else S.back = '#' + v;
  const R = room(); if (me?.teacher && R) { if (v === 'classroom' && !R.asStudent) v = 'classes'; else if (v === 'classes') R.asStudent = false; }
  if (!APPVIEWS.includes(v)) v = 'home';
  if (S.pub) { S.picked = null; S.checked = false; S.t0 = Date.now(); }
  if (ADMIN.test(v) && !me?.teacher) v = 'home';
  if (me && !S.test) loadMine(okTrack(me.teacher ? S.track : me.track));
  if (v !== S.view) { S.picked = null; S.checked = false; S.t0 = Date.now(); }
  S.view = v;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + (v === 'password' ? 'profile' : /^(problems|bank|requests)$/.test(v) ? 'students' : v === 'classes' ? 'classroom' : v)));
  if (document.startViewTransition && !reduced() && !document.documentElement.classList.contains('vt-theme')) document.startViewTransition(render); else render();
}

function render() {
  if (me && S.view === 'board' && !S.pub && S.bid && window.Board.current?.key === S.bid && hashNow() === 'board/' + S.bid) return;
  clearInterval(tick); tick = null; window.Classroom.stop(); window.Board.close();
  const h = hashNow();
  if (!(app.querySelector('.fhero') && window.Front.has(h) && !window.CONTESTS[h])) { app.classList.remove('swap'); void app.offsetWidth; app.classList.add('swap'); }
  if (isPublic(h) || !me) { useTrack('amc8'); return renderPublic(isPublic(h) ? h : 'amc8'); }
  // A student always works in the section their account was made for. Teachers can open any section.
  if (!me.teacher) S.track = me.track;
  S.track = okTrack(S.track); useTrack(S.track);
  S.pub = false; window.Front.leave(app); app.classList.remove('wide');
  const admin = adminView();
  areaTheme(admin ? null : TRACK);
  const name = nameOf(TRACK);
  $('#nav').hidden = false; $('#pubnav').hidden = true; $('#menu').hidden = false; document.body.classList.add('inapp'); document.body.classList.remove('menuon'); $('#menu').setAttribute('aria-expanded', false);
  if (store.setZone && !me.teacher && me.zone === '' && !S.test && S.view !== 'board' && S.view !== 'password') window.Cal.askZone(calCtx(S.view));
  $('#bsub').textContent = admin ? 'Admin' : `${name} area`; document.title = admin ? 'Admin · Subarna Ghosh' : `${name} · Subarna Ghosh`;
  teachBar();
  scrollTo(0, 0);
  ({home: renderHome, practice: renderPractice, adaptive: renderAdaptive, test: renderTest, sheets: renderSheets, progress: renderProgress, students: renderStudents, problems: renderWriter, bank: renderBank, classroom: renderRoom, classes: renderRooms, calendar: () => window.Cal.render(calCtx('calendar')), boards: () => window.Cal.boards(calCtx('boards')), profile: () => window.Cal.profile(calCtx('profile')), ask: () => window.Ask.form(askCtx('ask')), requests: () => window.Ask.list(askCtx('requests')), password: () => store.setPassword ? window.Account.choose({app, store, me, mailed: S.mailed, address: me.email, saved: () => { S.mailed = 0; }}) : renderHome(), board: renderBoard}[S.view] || renderPractice)();
  snap();
}
// Colours, lettering and background pattern of a section, taken from its public page.
function areaTheme(k) {
  const bg = $('#areabg'), st = app.style, on = !!k && k !== 'amc8';
  bg.hidden = !on; app.classList.toggle('zone', on);
  if (!on) { st.removeProperty('--tf'); if (k) window.Front.leave(app); return; }
  const c = colorOf(k); bg.dataset.th = window.Front.theme(k); bg.style.setProperty('--acc2', `light-dark(${c[0]},${c[3]})`);
  st.setProperty('--acc', c[0]); st.setProperty('--acc2', `light-dark(${c[0]},${c[3]})`); st.setProperty('--h1', c[0]); st.setProperty('--h2', c[1]); st.setProperty('--h3', c[2]);
  st.setProperty('--tf', getComputedStyle(bg).getPropertyValue('--tf') || 'Outfit');
}
// Teachers can look at every section exactly as its students see it.
function teachBar() {
  const pk = $('#peekbar'); if (S.peek && !me?.teacher) S.peek = 0;
  pk.hidden = !S.peek || adminView();
  const b = $('#teachbar'); b.hidden = !me?.teacher || adminView(); if (b.hidden) return;
  b.innerHTML = `<div class="in"><span>Teacher view of</span>${TRACKS.map((k, i) => `${i && window.Front.groupOf(k) !== window.Front.groupOf(TRACKS[i - 1]) ? '<em aria-hidden="true"></em>' : ''}<button data-open="${k}" style="--c:${colorOf(k)[0]}" class="${k === TRACK ? 'on' : ''}" aria-pressed="${k === TRACK}">${esc(nameOf(k))}</button>`).join('')}</div>`;
  b.querySelector('.on')?.scrollIntoView({block: 'nearest', inline: 'center'});
}
async function openTrack(k) {
  k = okTrack(k); if (!me?.teacher) k = me.track;
  try { await loadSection(k); } catch { return; }
  if (k !== S.track) Object.assign(S, {track: k, mode: 'smart', topic: '', sub: '', ttopic: '', preset: 0, cur: null, picked: null, checked: false, shown: null, test: null, result: null, ws: null, aiCur: null, ai: {busy: false, err: '', target: null, topic: '', sub: ''}});
  if (me.teacher) ls.set('amc8.teachTrack', k);
}

const SAMPLE = {q: 'A rectangle is 12 units wide and 8 units tall. P is the midpoint of its top side. What is the area of the triangle formed by P and the two bottom corners?', choices: ['24', '32', '40', '48', '64'], ans: 3, sol: 'The triangle has base 12 (the whole bottom side) and height 8, so its area is ½ × 12 × 8 = 48. Moving P along the top side never changes the area.',
  fig: '<svg viewBox="0 0 220 150" width="286" height="195" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" font-family="Spectral,Georgia,serif" font-size="13" aria-hidden="true"><rect x="30" y="25" width="168" height="112"/><polygon points="30,137 198,137 114,25" fill="currentColor" fill-opacity=".18"/><circle cx="114" cy="25" r="3" fill="currentColor" stroke="none"/><text x="114" y="17" text-anchor="middle" fill="currentColor" stroke="none" font-style="italic">P</text><text x="114" y="152" text-anchor="middle" fill="currentColor" stroke="none" font-size="12">12</text><text x="18" y="85" text-anchor="middle" fill="currentColor" stroke="none" font-size="12">8</text></svg>'};

const aboutHTML = () => `<div class="about">${ART}<div class="photo"><img src="teacher.jpg" alt="Subarna Ghosh" width="480" height="600" loading="lazy"><svg class="orbit" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="orb" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><circle cx="60" cy="60" r="58" fill="var(--sun)"/><text font-size="10" font-weight="700" letter-spacing="1.3" fill="#121a86"><textPath href="#orb">TEACHER · RESEARCHER · DANCER · </textPath></text><text x="60" y="66" text-anchor="middle" font-size="22" fill="#121a86">∑</text></svg></div><div>
      <span class="kicker" style="color:var(--sun)">About your teacher</span><h2>Subarna Ghosh</h2><svg class="sig" viewBox="0 0 150 24" aria-hidden="true"><path d="M3 12 C 40 4 100 3 147 9"/><path d="M40 19 C 70 15 100 15 122 18"/></svg>
      <p>Mathematics teacher and researcher from Kolkata. M.Sc. in Mathematics from Jadavpur University, ranked first in class in the final semester, after a B.Sc. Honours from the University of Calcutta. Teaching since 2021: Olympiad and foundation classes at Cheenta, then undergraduate students in the United States, and now Olympiad and college-level mathematics online with Russian Math Tutors. Co-author of a 2026 research preprint in complex dynamics.</p>
      <div class="creds">
        <div><b>Education</b><span>M.Sc. Mathematics, Jadavpur University · B.Sc. (Hons), University of Calcutta</span></div>
        <div><b>Teaching</b><span>Since 2021 · elementary to college · one-on-one and groups · a lesson plan and quiz for every student</span></div>
        <div><b>Research</b><span>Complex dynamics · co-author, <a href="https://arxiv.org/abs/2612.18057" target="_blank" rel="noopener"><i>The Tandelbrot set: Jordan boundaries, cusps and real dynamics</i></a> (arXiv, 2026)</span></div>
        <div><b>Languages</b><span>English · Hindi · Bengali</span></div>
      </div>
      <div class="row" style="margin-top:18px"><a class="btnw" href="subarna-ghosh-cv.pdf" target="_blank" rel="noopener">Download CV (PDF)</a><a class="btnw ghostw" href="#why">Why the AMC 8?</a><a class="btnw ghostw" href="#ask">Ask me a question</a></div>
    </div></div>`;
function renderLanding(err, mode, samplePick) {
  const email = store?.email;
  const signup = mode === 'signup';
  const nTopics = TOPICS.length, nSubs = ALLSUBS.length;
  const FEATS = [
    ['Practice by subtopic', `${PROBS.length} original problems sorted into ${nSubs} AMC 8 subtopics, from fractions to expected value, each with a worked solution.`, '<rect x="6" y="6" width="36" height="36" rx="11" fill="#eef0ff"/><path d="M15 17h18M15 24h18M15 31h11" stroke="#1d2bd8" stroke-width="3" stroke-linecap="round"/>'],
    ['Adaptive problems', `${READY_N.amc8.toLocaleString('en-US')} more problems that are only on this page, picked for each student: another try at a missed subtopic, and harder ones as they improve.`, '<circle cx="24" cy="24" r="18" fill="#ffe7e0"/><path d="M14 30l7-8 5 5 9-11" fill="none" stroke="#ff6b4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'],
    ['Timed mock tests', 'Full 25-question, 40-minute tests in the AMC 8 format, plus shorter sets, scored with a review of every answer.', '<circle cx="24" cy="26" r="16" fill="#fff3d1"/><path d="M24 17v9l6 4M20 6h8" stroke="#8a5a00" stroke-width="3" stroke-linecap="round"/>'],
    ['Progress you can see', 'Accuracy by topic and subtopic, a daily streak, test history and a short list of what to practice next.', '<rect x="6" y="6" width="36" height="36" rx="11" fill="#e4f7ec"/><path d="M15 33V24M24 33V15M33 33V20" stroke="#0f7a43" stroke-width="4" stroke-linecap="round"/>']
  ];
  const sp = samplePick, sOk = sp === SAMPLE.ans, CI = contestInfo();
  app.innerHTML = `<section class="hero ${skyOf()}"><div class="sky"></div><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>${ART}<div class="drift" aria-hidden="true">${driftHTML()}</div><div class="in">
    <div>
      <span class="pill rise"><i></i>AMC 8 preparation for middle school students</span>
      <h1 class="words">${'Get ready for the AMC 8,'.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ')} <em class="w" style="--i:6">one problem<svg class="hl" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path d="M4 10 C 80 2 220 2 296 8" fill="none" stroke="var(--coral)" stroke-width="6" stroke-linecap="round"/></svg></em> <em>at a time.</em></h1>
      <p class="lead rise">Practice competition math by topic, take timed mock tests, and see exactly where to improve. <a href="#why" class="why">What is the AMC 8? →</a></p>
      <div class="by rise"><img src="teacher.jpg" alt="" width="44" height="44"><span>Built and taught by <b>Subarna Ghosh</b></span></div>
      <div class="facts rise"><div><b data-n="${PROBS.length}">0</b><span>original problems</span></div><div><b data-n="${nSubs}">0</b><span>subtopics in ${nTopics} topics</span></div><div><b><span data-n="40">0</span> min</b><span>full mock tests</span></div></div>
      ${countdownHTML('rise')}
      <div class="margin" aria-hidden="true"><svg viewBox="0 0 46 34"><path d="M44 30 C 30 32 10 26 6 8 M2 14 L6 6 L14 10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>every day until then counts</span></div>
    </div>
    <div class="right"><div class="scenewrap rise">${SCENE}</div>
    ${me ? window.Front.card('amc8', me) : `<form class="auth rise" id="lf">
      ${email ? `<div class="tabs"><button type="button" id="tin" class="${signup ? '' : 'on'}">Sign in</button><button type="button" id="tup" class="${signup ? 'on' : ''}">Create account</button></div>` : ''}
      <h2>${email ? (signup ? 'Create your free account' : 'Welcome back') : 'Start practicing'}</h2>
      <p class="mute small" style="margin:0">${email ? (signup ? 'A free account has 10 practice problems, 1 full mock test and 1 worksheet. Your progress is saved on any device.' : 'Sign in to pick up where you left off.') : 'Enter your name to begin. Progress is saved in this browser.'}</p>
      ${!email || signup ? '<input id="lname" placeholder="Your name" autocomplete="name" required>' : ''}
      ${email ? `<input id="lemail" type="email" placeholder="Email" autocomplete="email" required>
      <input id="lpass" type="password" placeholder="Password (at least 6 characters)" autocomplete="${signup ? 'new-password' : 'current-password'}" required minlength="6">` : ''}
      ${err ? `<p class="fb bad plain" style="margin:0">${esc(err)}</p>` : ''}
      <button class="${signup ? 'hot' : 'pri'}" id="lgo">${email ? (signup ? 'Create account' : 'Sign in') : 'Start practicing'}</button>
      ${email && !signup ? '<a class="linkb forgot" href="#forgot">Forgot your password?</a>' : ''}
    </form>`}</div>
  </div><svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 240 70 480 0 720 25 C 960 50 1200 65 1440 30 L1440 60 L0 60 Z"/></svg></section>
  <div class="ticker" aria-hidden="true"><div>${[...ALLSUBS, ...ALLSUBS].map(x => `<span>${esc(x.sub)}</span>`).join('<i>✦</i>')}</div></div>
  <section class="band reveal">
    <span class="kicker">Try one now</span>
    <h2>A taste of the AMC 8</h2>
    <p class="lead">No sign-in needed. Pick an answer and see the solution the way students do inside the site.</p>
    <div class="try">
      <div>
        <span class="tag">Geometry · Area</span>
        <h3 style="font-size:24px;margin:12px 0 8px">Every problem comes with a short, clear solution</h3>
        <p class="mute" style="margin:0">Multiple choice, A to E, just like the real contest. Right answers unlock the solution; wrong ones let you try again first.</p>
      </div>
      <div>
        <p class="q">${TX.auto(SAMPLE.q)}</p>${figOf(SAMPLE)}
        <div class="choices" id="sc">${SAMPLE.choices.map((c, i) => `<button type="button" data-i="${i}" class="${sp == null ? '' : i === SAMPLE.ans && sOk ? 'right' : i === sp ? 'wrong' : ''}"><b>${LET[i]}</b>${esc(c)}</button>`).join('')}</div>
        ${sp == null ? '' : sOk ? `<div class="fb ok"><strong>Correct!</strong><span class="sol">${TX.auto(SAMPLE.sol)}</span></div>${flowOf(SAMPLE, true)}` : `<div class="fb bad"><strong>Not quite.</strong>Try another choice. Hint: where P sits on the top side does not matter.</div>`}
      </div>
    </div>
  </section>
  <section class="band reveal" style="padding-top:0">
    <span class="kicker">Pictures, like the real paper</span>
    <h2>Figures that draw themselves</h2>
    <p class="lead">${PROBS.filter(p => p.fig).length} problems come with a drawn figure: geometry, nets and cubes, grids, graphs and logic puzzles, each sketched as the problem opens.</p>
    <div class="figband">${figGallery()}</div>
  </section>
  <section class="band reveal" style="padding-top:0">
    <span class="kicker">What students get</span>
    <h2>Everything for AMC 8 practice in one place</h2>
    <div class="feats">${FEATS.map(([t, d, ic]) => `<div class="feat spot"><span class="disc"><svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">${ic}</svg></span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </section>
  <section class="band reveal" style="padding-top:0">
    <span class="kicker">How it works</span>
    <h2>Three steps, every week</h2>
    <div class="steps">
      <div data-n="1"><b>Practice a subtopic</b><span class="mute">Pick a topic, answer A to E, and read the solution right away.</span></div>
      <div data-n="2"><b>Fix weak spots</b><span class="mute">Adaptive mode serves problems where you miss the most, at your level.</span></div>
      <div data-n="3"><b>Test under time</b><span class="mute">Sit a 40-minute mock test, then review every answer.</span></div>
    </div>
  </section>
  <section class="band reveal" style="padding-top:0">
    <span class="kicker">Topics</span>
    <h2>${nSubs} subtopics, the whole AMC 8 syllabus</h2>
    <div class="topicgrid">${TOPICS.map(t => `<div style="--tc:${TCOL[t]}">${illo(t)}<b>${esc(t)}</b><span>${subsOf(t).length} subtopics · ${PROBS.filter(p => p.topic === t).length} problems</span><p class="subchips">${subsOf(t).slice(0, 4).map(x => `<i>${esc(x)}</i>`).join('')}${subsOf(t).length > 4 ? `<i>+${subsOf(t).length - 4}</i>` : ''}</p></div>`).join('')}</div>
  </section>
  <div class="ribbon" aria-hidden="true"><div>${[...FORMULAS, ...FORMULAS].map(f => `<span>${TX.tex(f[0])}</span>`).join('<i>✦</i>')}</div></div>
  <section class="band reveal" style="padding-top:0">
    ${aboutHTML()}
  </section>
  <section class="cta reveal"><h2>Ready to start?</h2><button class="pri" id="ctago" style="padding:14px 28px;font-size:17px">${email ? 'Create a free account' : 'Start practicing'}</button></section>`;
  reveal(); if (samplePick == null && !err) countUp();
  const go = async () => {
    try {
      const name = $('#lname')?.value.trim() || '';
      if ((signup || !email) && !name) throw new Error('Please type your name.');
      me = await store.signIn(name, $('#lemail')?.value.trim(), $('#lpass')?.value, signup);
      await afterLogin();
    } catch (e) { renderLanding(e.message || String(e), mode); }
  };
  if (me) { const own = me.teacher || me.track === 'amc8'; $('#ctago').textContent = own ? 'Open AMC 8 practice' : `Open my ${nameOf(me.track)} area`; if (own) $('#ctago').dataset.open = 'amc8'; } else $('#lf').onsubmit = e => { e.preventDefault(); go(); };
  $('#tin')?.addEventListener('click', () => renderLanding('', 'signin', samplePick));
  $('#tup')?.addEventListener('click', () => renderLanding('', 'signup', samplePick));
  $('#ctago').onclick = () => { if (me) { location.hash = '#home'; return; } if (email && !signup) renderLanding('', 'signup', samplePick); scrollTo({top: 0, behavior: 'smooth'}); setTimeout(() => ($('#lname') || $('#lemail'))?.focus(), 500); };
  app.querySelectorAll('#sc button').forEach(b => b.onclick = () => {
    if (sOk) return;
    const y = scrollY; renderLanding(err, mode, +b.dataset.i); scrollTo(0, y);
    if (+b.dataset.i === SAMPLE.ans) confetti();
  });
}

function renderWhy() {
  app.innerHTML = `<section class="hero small"><div class="blob b1"></div><div class="blob b2"></div>${ART}<div class="in" style="grid-template-columns:minmax(0,1fr)"><div>
      <a href="#amc8" class="why" style="margin:0 0 10px;display:inline-block">← Back</a>
      <span class="pill rise"><i></i>For parents and students</span>
      <h1 class="rise">Why the <em>AMC 8</em>?</h1>
      <p class="lead rise">The AMC 8 is the first step on the path to the USA Math Olympiad, and the friendliest introduction to competition math for students in grade 8 and below.</p></div></div>
    <svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 240 70 480 0 720 25 C 960 50 1200 65 1440 30 L1440 60 L0 60 Z"/></svg></section>
  <section class="band reveal in"><span class="kicker">The contest</span><h2>25 questions, 40 minutes, no calculator</h2>
    <div class="feats">
      <div class="feat"><h3>Who</h3><p>Students in grade 8 or below, usually aged 14½ or under on the day. Many strong grade 5 to 7 students take it too.</p></div>
      <div class="feat"><h3>When</h3><p>Once a year, in late January, at a registered school or centre. Registration opens in the autumn.</p></div>
      <div class="feat"><h3>Format</h3><p>25 multiple choice questions, A to E, in 40 minutes. One point per correct answer, no penalty for guessing.</p></div>
      <div class="feat"><h3>Topics</h3><p>Arithmetic, number theory, algebra, geometry, counting and probability, and logic. Exactly the six topics on this site.</p></div>
    </div></section>
  <section class="band reveal in" style="padding-top:0"><span class="kicker">What scores mean</span><h2>Where a score can take you</h2>
    <div class="timeline">
      <div><b>15+</b><span>Achievement Roll</span><p>Recognition for students in grade 6 and below who score 15 or more. A strong first goal.</p></div>
      <div><b>Top 5%</b><span>Honor Roll</span><p>Typically around 18 to 20 correct, depending on the year. Shows real competition strength.</p></div>
      <div><b>Top 1%</b><span>Distinguished Honor Roll</span><p>Typically 22 or more. These students are ready for the AMC 10 and beyond.</p></div>
      <div><b>Next</b><span>AMC 10 and AIME</span><p>The same habits, timed practice and careful reading, carry straight into the AMC 10, AIME and the Olympiad path.</p></div>
    </div>
    <p class="small mute">Cut-offs change each year; the numbers above are typical of recent contests.</p></section>
  <section class="band reveal in" style="padding-top:0"><span class="kicker">A year of preparation</span><h2>How this site fits the contest year</h2>
    <div class="steps">
      <div data-n="1"><b>Spring and summer</b><span class="mute">Browse by topic and build the toolkit: fractions, factors, angles, counting. Smart practice finds the gaps.</span></div>
      <div data-n="2"><b>Autumn</b><span class="mute">Review mistakes on the spaced schedule, push levels up in adaptive mode, start 10-question timed sets.</span></div>
      <div data-n="3"><b>December and January</b><span class="mute">Full 25-question, 40-minute mock tests every week, then the real contest in late January.</span></div>
    </div></section>
  <section class="cta reveal in"><h2>Start practicing today</h2><a href="#amc8" class="pri" style="display:inline-block;padding:14px 28px;font-size:17px;border-radius:14px;text-decoration:none;color:#fff;background:var(--acc)">Go to sign in</a></section>`;
  scrollTo(0, 0);
}

const formulaOfDay = () => { const f = window.CONTESTS[TRACK]?.formulas || FORMULAS; return f[Math.floor(Date.now() / 864e5) % f.length]; };
function renderHome() {
  const P = view(prog), amc = TRACK === 'amc8', proof = !!SECT[TRACK].proof, sect = nameOf(TRACK), full = isFree() ? fullPreset() : PRESETS[0];
  const st = statsOf(P), roll = topicRoll(st.subs);
  const first = (me.name || '').split(' ')[0];
  const T = A.pickTarget(P, PROBS, '', '', getP, ADOWN);
  const last = P.tests.at(-1);
  const streak = streakOf(P);
  const hour = new Date().getHours(), greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const due = reviewDue(P).length, wk = weekCount(P), goal = goalOf();
  const L = levelInfo(P), D = dailyProblem(), dDone = P.answers[D.id]?.solved, got = earned(P), CI = contestInfo();
  const tod = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  app.innerHTML = `<section class="planbar rise" id="planbar" aria-label="${me.teacher ? 'Your classes' : 'My plan and classes'}"><div class="pl1"><small>${me.teacher ? 'You are the teacher' : 'My plan'}</small><b>${me.teacher ? 'Everything is open' : me.premium ? 'Premium' : 'Free plan'}</b></div></section><section class="welcome rise ${tod}">${ART}${skyHTML(P, S.lastSolved)}<div>
      <span class="sect">${esc(sect)}</span>
      <h2>${greet}, ${esc(first)}.</h2>
      <p>${st.tried ? `You have solved ${st.solved} of ${st.total} problems so far. ${streak > 1 ? `That is ${streak} days in a row. Keep it going!` : 'Keep it going!'}` : `This is your own ${esc(sect)} area: ${isFree() ? `${openList().length} free problems, a full mock test and a worksheet` : `${PROBS.length} ${proof ? 'problems with full proofs' : 'practice problems'}, timed tests and your progress`}.`}${st.solved ? ` Each bright star in this sky is a problem you solved.` : ' Every problem you solve becomes a star in this sky.'}</p>
      <div class="lvl"><span class="lvlb">Level ${L.n}</span><b>${L.name}</b><span class="xp">${L.xp} XP${L.next ? ` · ${L.span - L.into} to ${L.next}` : ' · top level'}</span><div class="t"><i style="width:${L.pct}%"></i></div></div></div>
      <div class="side">${countdownHTML('mini')}
      <div class="streak"><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3 1-6 1-9.5Z" fill="#ffc93c"/><path d="M12 22a3 3 0 0 1-3-3c0-1.5 1-2.5 2-3.5.3 1.3 1 2 2 2 0-1.5.5-3 .5-4.5C14.5 15 15 16.5 15 19a3 3 0 0 1-3 3Z" fill="#ff6b4a"/></svg><b>${streak}</b><span>day streak</span></div></div>
    </section>
    <a class="homeroom rise" href="#classroom" id="homeroom"><span class="hrt"><small>${me.teacher ? 'Admin' : 'Private, for you and your teacher'}</small><b>${me.teacher ? 'Classrooms' : 'My classroom'}</b></span><span class="chl"></span><span class="arrow">Open →</span></a>
    <div class="stats">
      <div class="stat hi rise"><div class="v" data-n="${st.solved}">0</div><div class="l">problems solved</div></div>
      <div class="stat rise"><div class="v">${st.tried + st.aiN ? `<span data-n="${pct(st.first + st.aiFirst, st.tried + st.aiN)}">0</span>%` : '–'}</div><div class="l">right on the first try</div></div>
      <div class="stat rise"><div class="v" data-n="${P.tests.length}">0</div><div class="l">mock tests taken</div></div>
      <div class="stat rise"><div class="v">${last ? last.score + '/' + last.total : '–'}</div><div class="l">last test score</div></div>
    </div>
    ${(n => n ? `<a class="newmine" href="#practice" id="newmine"><span><b>${n} new problem${n === 1 ? '' : 's'} from your teacher</b>Written for the ${esc(sect)} section.</span><span>Solve ${n === 1 ? 'it' : 'them'} →</span></a>` : '')(isFree() ? 0 : PROBS.filter(q => q.own && !P.answers[q.id]).length)}
    ${isFree() ? planStrip() : me.teacher ? '<p class="small mute" style="margin:0 0 18px">You see everything. <button class="linkb" data-peek>See this section as a free student</button></p>' : ''}
    <div class="go">
      <a href="#practice" class="rise" id="homesmart"><span class="chip">Practice</span><b>${due ? `Review ${due} mistake${due > 1 ? 's' : ''}` : 'Smart practice'}</b><span>${due ? 'Problems you missed are due again today.' : `Weak spots first, at your level. ${wk} of ${goal} done this week.`}</span><span class="arrow">${due ? 'Start review →' : 'Start →'}</span></a>
      <a href="#adaptive" id="homeai" class="rise"><span class="chip c3">Adaptive${isFree() ? ' · Premium' : ''}</span><b>${T ? esc(T.sub) : 'Your next problem'}</b><span>${isFree() ? 'New problems for your weak spots, part of the Premium plan.' : T ? 'Suggested next: ' + esc(T.why) + '.' : 'Problems picked for your weak spots.'}</span><span class="arrow">${isFree() ? 'See what you get' : 'Start'} →</span></a>
      <a href="#test" class="rise"><span class="chip c2">Mock test</span><b>${!isFree() ? 'Take a timed test' : freeTestDone() ? 'Free mock test taken' : 'Your free mock test'}</b><span>${esc(full.name)}: ${full.d}.${amc ? ' Just like the real AMC 8.' : ''}</span><span class="arrow">${isFree() && freeTestDone() ? 'See my result' : 'Begin'} →</span></a>
    </div>
    <div class="two" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">
      <a class="daily rise" href="#practice" id="daily"><span class="kicker" style="color:var(--sun)">Problem of the day · ${new Date().toLocaleDateString(undefined, {weekday: 'long'})}</span>
        <p class="q">${D.x ? PT(D, D.q) : TX.auto(D.q.length > 150 ? D.q.slice(0, 147) + '…' : D.q)}</p>${figOf(D, 'sm')}
        <span class="small">${esc(D.topic)} · ${esc(D.sub)} · ${DIFF[D.diff][0]} ${dDone ? '· <b>Solved ✓</b>' : '· <b>Solve it →</b>'}</span></a>
      <div class="card rise radarcard"><h3>Your shape</h3>${radar(roll, 230)}<p class="small mute" style="margin:0">First-try accuracy by topic. A rounder shape means balanced strength.</p></div>
      <div class="card rise"><h3>Badges <span class="mute small" style="font-weight:400">${got.length} of ${BADGES.length}</span></h3>
        <div class="badges mini">${BADGES.map(b => `<span class="badge ${got.includes(b) ? 'got' : ''}" title="${esc(b[1])}: ${esc(b[2])}"><i>${b[3]}</i></span>`).join('')}</div>
        <p class="small mute" style="margin:10px 0 0">${got.length ? `Latest: ${esc(got.at(-1)[1])}. ` : ''}<a href="#progress">See all badges</a></p></div>
    </div>
    <figure class="fday rise"><figcaption>Formula of the day</figcaption><div>${TX.tex(formulaOfDay()[0], true)}</div><b>${esc(formulaOfDay()[1])}</b></figure>
    <h3>Your topics</h3>
    <div class="rings">${roll.map(r => `<a href="#practice" data-t="${esc(r.topic)}" style="--tc:${TCOL[r.topic]}">${icon(r.topic)}${ring(pct(r.solved, r.total), 76)}<span>${esc(r.topic)}</span><small>${r.solved} of ${r.total} solved</small></a>`).join('')}</div>`;
  countUp(); S.lastSolved = null; window.Classroom.home(roomCtx('home'), $('#homeroom')); window.Cal.plan(roomCtx('home'), $('#planbar'));
  app.querySelectorAll('.rings a').forEach(a => a.onclick = () => { S.mode = 'browse'; S.topic = a.dataset.t; S.sub = ''; S.cur = null; });
  $('#homesmart').onclick = () => { S.mode = due ? 'review' : 'smart'; S.cur = null; S.picked = null; S.checked = false; };
  $('#daily').onclick = () => { S.mode = 'daily'; S.cur = D.id; S.picked = null; S.checked = false; S.t0 = Date.now(); };
  $('#newmine')?.addEventListener('click', () => { S.mode = 'browse'; S.topic = ''; S.sub = ''; S.filter = 'own'; S.cur = null; });
}

function pool() {
  if (S.mode === 'review') return reviewDue(prog).map(r => byId[r.id]);
  if (S.mode === 'daily') return [dailyProblem()];
  if (S.mode === 'smart') return S.cur && byId[S.cur] ? [byId[S.cur]] : [];
  // Easier problems first within the chosen area; no problem numbers are shown in Practice.
  return openList().filter(p => (!S.topic || p.topic === S.topic) && (!S.sub || p.sub === S.sub) &&
    (S.filter === 'all' || (S.filter === 'own' && p.own) || (S.filter === 'new' && !prog.answers[p.id]) || (S.filter === 'redo' && prog.answers[p.id] && !prog.answers[p.id].solved)))
    .sort((a, b) => a.diff - b.diff);
}
function pickProblem(id) {
  S.cur = id; S.picked = null; S.checked = false; S.shown = null; S.t0 = Date.now();
  renderPractice();
}
function nextProblem() {
  if (S.mode === 'smart' || S.mode === 'daily') { S.mode = 'smart'; const k = smartPick(prog, S.cur) || smartPick(prog); S.why = k?.why; pickProblem(k?.id || null); snap(); return; }
  const l = pool(), i = l.findIndex(q => q.id === S.cur);
  const after = l.slice(i + 1).concat(l.slice(0, Math.max(0, i)));
  const nxt = after.find(q => !prog.answers[q.id]?.solved) || after[0];
  pickProblem(nxt?.id || S.cur); snap();
}

function areaRow(label, solved, total, attrs, on, ic) {
  return `<button class="area ${on ? 'on' : ''} ${ic ? '' : 'sub'}" ${attrs} style="--tc:${TCOL[ic ? label : S.topic] || 'var(--acc2)'}">${ic ? icon(label) : ''}<span>${esc(label)}</span><span class="mute small">${total ? `${solved} of ${total}` : isFree() ? 'Premium' : 'Adaptive only'}</span>
    <i style="--w:${pct(solved, total)}%"></i></button>`;
}

function renderPractice() {
  const free = isFree(); if (S.cur && !isOpen(S.cur)) S.cur = null;
  if (S.mode === 'smart' && (!S.cur || !byId[S.cur] || (prog.answers[S.cur]?.solved && !S.checked))) { const k = smartPick(prog); S.why = k?.why; S.cur = k?.id || null; S.picked = null; S.checked = false; S.t0 = Date.now(); }
  const list = pool();
  if (S.mode !== 'smart' && (!S.cur || !list.some(q => q.id === S.cur))) { if (!(S.mode === 'review' && S.checked && byId[S.cur])) S.cur = (list.find(p => !prog.answers[p.id]?.solved) || list[0])?.id; }
  const p = byId[S.cur];
  const due = reviewDue(prog).length, nextDue = reviewNext(prog);
  const modes = `<div class="modes">
    <button class="mode ${S.mode === 'smart' ? 'on' : ''}" data-m="smart"><b>Smart practice</b><span>Weak spots first, at your level</span></button>
    <button class="mode ${S.mode === 'review' ? 'on' : ''}" data-m="review"><b>Review mistakes</b><span>${due ? `${due} due now` : nextDue ? 'Next due ' + fmtDate(nextDue) : 'Nothing to review yet'}</span>${due ? `<i class="badge">${due}</i>` : ''}</button>
    <button class="mode ${S.mode === 'browse' ? 'on' : ''}" data-m="browse"><b>Browse by topic</b><span>Pick any subtopic</span></button></div>`;
  const opt = (v, l, cur) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`;
  const solvedIn = f => { const ps = openList().filter(f); return [ps.filter(q => prog.answers[q.id]?.solved).length, ps.length]; };
  let areas;
  if (!S.topic) {
    areas = `<h3>Topics</h3>` + TOPICS.map(t => areaRow(t, ...solvedIn(q => q.topic === t), `data-t="${esc(t)}"`, false, true)).join('');
  } else {
    areas = `<button class="back" data-t="">← All topics</button><h3>${esc(S.topic)}</h3>` +
      areaRow('All subtopics', ...solvedIn(q => q.topic === S.topic), `data-s=""`, !S.sub) +
      subsOf(S.topic).map(sb => areaRow(sb, ...solvedIn(q => q.topic === S.topic && q.sub === sb), `data-s="${esc(sb)}"`, sb === S.sub)).join('');
  }
  const [sv, tot] = solvedIn(q => (!S.topic || q.topic === S.topic) && (!S.sub || q.sub === S.sub));
  const title = S.mode === 'smart' ? 'Smart practice' : S.mode === 'review' ? 'Review mistakes' : S.mode === 'daily' ? 'Problem of the day' : (S.sub || S.topic || 'All topics');
  const sideInfo = S.mode === 'smart' ? `<h3>How it works</h3><p class="small mute" style="margin:0 0 10px">Each problem comes from one of your three weakest subtopics, at the difficulty matching your level there. Untried subtopics count as weak spots too.</p>${S.why ? `<p class="small" style="margin:0"><b>This one:</b> ${esc(p?.sub || '')} · ${esc(S.why)}</p>` : ''}`
    : S.mode === 'review' ? `<h3>Spaced review</h3><p class="small mute" style="margin:0">A problem you missed comes back right away, then after 1, 3, 7 and 14 days of getting it right. After that it retires.</p>`
    : S.mode === 'daily' ? `<h3>Problem of the day</h3><p class="small mute" style="margin:0">Every student gets the same problem today. Solve it, then carry on with smart practice.</p>` : '';
  const empty = free && S.mode !== 'review' ? (S.mode === 'smart' ? premCard(`You solved all ${tot} of your free problems`, `Well done. ${PROBS.length - tot} more ${esc(nameOf(TRACK))} problems open with Premium.`, '<a class="btnlink" href="#practice" id="tobrowse">Look back at my free problems</a>')
      : premCard(`More ${esc(S.sub || S.topic || nameOf(TRACK))} problems are in Premium`, `Your free plan has ${openList().length} problems, and none of them match this choice.`, '<a class="btnlink" href="#practice" id="tobrowse">See all my free problems</a>'))
    : S.mode === 'smart' ? `<div class="card"><p class="q">You have solved every bank problem. Impressive!</p><p class="mute">Get fresh problems from the <a href="#adaptive" id="toai">Adaptive tab</a>, or take a <a href="#test">mock test</a>.</p></div>`
    : S.mode === 'review' ? `<div class="card"><p class="q">${nextDue ? 'Nothing due right now.' : 'No mistakes to review yet.'}</p><p class="mute">${nextDue ? `Your next review is due ${fmtDate(nextDue)}. Until then, try ` : 'Problems you miss will show up here. Try '}<a href="#practice" id="tosmart">smart practice</a>.</p></div>`
    : `<div class="card"><p class="q">${tot ? 'Nothing left here for this filter. Nice work!' : 'No bank problems in this subtopic yet.'}</p>
      <p class="mute">${tot ? 'Pick another area, change the filter, or' : 'You can'} get fresh problems in this area from the <a href="#adaptive" id="toai">Adaptive tab</a>.</p></div>`;
  app.innerHTML = `<div class="pagehead" ${S.mode === 'browse' && S.topic ? `style="--tc:${TCOL[S.topic]}"` : ''}><div><span class="kicker" ${S.mode === 'browse' && S.topic ? 'style="color:var(--tc)"' : ''}>Practice</span><h2>${esc(title)}</h2></div>
    <p class="mute">${S.mode === 'review' ? `${due} due now` : S.mode === 'smart' || S.mode === 'daily' ? `${sv} of ${tot} ${free ? 'free problems solved' : 'solved overall'}` : `${sv} of ${tot} solved${list.length !== tot ? ` · ${list.length} match the filter` : ''}`}</p></div>
  ${modes}
  <div class="grid">
  <aside class="panel">
    ${S.mode === 'browse' || S.mode === 'daily' && false ? `<select id="ffilter" aria-label="Show" style="width:100%;margin-bottom:14px">${opt('all', 'All problems', S.filter)}${openList().some(q => q.own) ? opt('own', 'From your teacher', S.filter) : ''}${opt('new', 'Not tried yet', S.filter)}${opt('redo', 'Missed, not yet solved', S.filter)}</select>
    <div class="areas">${areas}</div>` : sideInfo}
  </aside>
  <section>
    ${p ? problemCard(p) : empty}
  </section></div>`;
  app.querySelectorAll('.mode').forEach(b => b.onclick = () => { S.mode = b.dataset.m; S.cur = null; S.picked = null; S.checked = false; renderPractice(); snap(); });
  $('#tosmart')?.addEventListener('click', e => { e.preventDefault(); S.mode = 'smart'; S.cur = null; renderPractice(); snap(); });
  $('#ffilter')?.addEventListener('change', e => { S.filter = e.target.value; S.cur = null; renderPractice(); snap(); });
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.topic = b.dataset.t; S.sub = ''; S.cur = null; renderPractice(); snap(); });
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { S.sub = b.dataset.s; S.cur = null; renderPractice(); snap(); });
  $('#tobrowse')?.addEventListener('click', e => { e.preventDefault(); S.mode = 'browse'; S.topic = ''; S.sub = ''; S.filter = 'all'; S.cur = null; renderPractice(); snap(); });
  bindPrem();
  $('#toai')?.addEventListener('click', () => { S.ai.topic = S.topic; S.ai.sub = S.sub; S.ai.target = null; });
  if (!p) return;
  bindCard(p, renderPractice, nextProblem);
}

// The scratch paper under a problem (scratch.js). `key` names the sheet: one per problem in Practice, one per question in a test.
function paper(p, key, done) {
  const pic = p.img ? (figOf(p) && `<img src="${esc(p.img)}" alt="">`) : figOf(p) && p.fig;
  window.Scratch?.attach($('#paper'), {key, user: me?.id, done, pic, head: () => `<p class="q">${PT(p, p.q)}</p>${figOf(p)}${p.kind ? '' : `<ol class="shch">${p.choices.map((c, i) => `<li><b>${LET[i]}</b>${chText(p, i)}</li>`).join('')}</ol>`}`});
}
// Pictures of the paper used in a test, for marking and for looking back.
function showPapers(start) {
  if (start) app.querySelectorAll('[data-sheet]').forEach(async d => { const c = await window.Scratch?.picture(`t${start}-${d.dataset.sheet}`, me?.id); if (c && d.isConnected) d.replaceChildren(Object.assign(document.createElement('b'), {textContent: 'Your scratch paper'}), c); });
}
// The buttons and the answer box of a problem card, shared by Practice and Adaptive.
function bindCard(p, draw, next) {
  app.querySelectorAll('.choices button').forEach(b => b.onclick = () => { if (S.checked) return; S.picked = +b.dataset.i; draw(); snap(); });
  $('#check')?.addEventListener('click', checkAnswer);
  $('#skip')?.addEventListener('click', next);
  $('#again')?.addEventListener('click', () => { S.picked = null; S.checked = false; S.t0 = Date.now(); draw(); });
  $('#note')?.addEventListener('input', e => { S.notes ??= {}; S.notes[p.id] = e.target.value; });
  $('#hintb')?.addEventListener('click', () => { S.hinted ??= {}; S.hinted[p.id] = true; draw(); });
  paper(p, 'p' + p.id, !!prog.answers[p.id] && !S.checked);
  startPace();
  $('#next')?.addEventListener('click', next);
  $('#pshow')?.addEventListener('click', () => { S.shown = p.id; draw(); });
  const mark = v => () => { S.picked = v; checkAnswer(); };
  $('#pyes')?.addEventListener('click', mark('S')); $('#pno')?.addEventListener('click', mark('N'));
  const na = $('#numa');
  if (na && !S.checked) {
    if (matchMedia('(hover:hover)').matches) na.focus({preventScroll: true});
    na.oninput = () => { na.value = cleanNum(na.value); S.picked = na.value; $('#check').disabled = !isNum(na.value); };
    na.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#check').click(); } };
  }
}

function problemCard(p, label) {
  const a = prog.answers[p.id];
  const ok = S.checked && isRight(p, codeOf(p, S.picked));
  const hinted = S.hinted?.[p.id], proof = p.kind === 'proof', ready = p.kind === 'number' ? isNum(cleanNum(S.picked ?? '')) : S.picked != null;
  const body = proof ? (S.shown === p.id && !S.checked ? `<div class="fb plain proof"><strong>Solution</strong><span class="sol">${PT(p, p.sol)}</span></div><p class="mark">Compare it with your own proof, line by line. Was yours complete?</p>` : '')
    : p.kind === 'number' ? `<div class="ansrow bigans"><label for="numa">Your answer</label><input id="numa" inputmode="${numMode()}" autocomplete="off" maxlength="12" placeholder="0" value="${esc(S.picked ?? '')}" ${S.checked ? 'disabled' : ''} class="${S.checked ? (ok ? 'right' : 'wrong') : ''}"></div>`
    : `<div class="choices${p.cfig ? ' hasfig' : ''}">${p.choices.map((c, i) => {
      let cls = S.picked === i ? 'sel' : '';
      if (S.checked) cls = i === p.ans && ok ? 'right' : (i === S.picked ? 'wrong' : '');
      return `<button data-i="${i}" class="${cls}" aria-pressed="${S.picked === i}"><b>${LET[i]}${cls === 'right' ? INK_RING : cls === 'wrong' ? INK_X : ''}</b>${chText(p, i)}</button>`;
    }).join('')}</div>`;
  const done = proof ? `<div class="fb ${ok ? 'ok' : 'bad'}"><i class="stamp ${ok ? '' : 'bad'}">${ok ? 'Proved' : 'Not yet'}</i><strong>${ok ? 'Well done.' : 'That is how proofs are learned.'}</strong> ${ok ? 'It counts as solved.' : `${label ? '' : 'This one will come back in your review list. '}Try writing the proof again from memory.`}</div><details><summary>Show the solution again</summary><p class="sol">${PT(p, p.sol)}</p></details>`
    : `<div class="fb ${ok ? 'ok' : 'bad'}"><i class="stamp ${ok ? '' : 'bad'}">${ok ? 'Correct' : 'Try again'}</i><strong>${ok ? 'Correct!' : 'Not quite.'}</strong>
      <span class="sol">${ok ? PT(p, p.sol) : 'Try again, or reveal the solution below.'}</span></div>
      ${ok ? '' : `<details><summary>Show the answer and solution</summary><p class="sol"><b>${ansHTML(p)}</b>. ${PT(p, p.sol)}</p>${flowOf(p, true)}</details>`}`;
  const acts = S.checked ? (ok || proof ? '' : '<button id="again">Try again</button>') + `<button class="pri" id="next">${label ? 'Next adaptive problem' : 'Next problem'}</button>`
    : proof ? (S.shown === p.id ? '<button class="pri" id="pyes">Yes, I proved it</button><button id="pno">Not yet</button>' : `<button class="pri" id="pshow">I have written my proof: show the solution</button>${label ? '' : '<button id="skip">Skip for now</button>'}`)
    : `<button class="pri" id="check" ${ready ? '' : 'disabled'}>Check answer</button>${label || S.mode === 'daily' ? '' : '<button id="skip">Skip for now</button>'}`;
  const pace = SECT[TRACK].pace;
  return `<div class="card pcard flipin" data-g="${TGLYPH[p.topic] || '∑'}" style="--tc:${tcol(p.topic)};--tc2:${TCOL2[p.topic] || 'var(--coral)'}"><i class="tape"></i>
    <div class="meta"><span>${label ? label + ' · ' : ''}${esc(p.topic)} · ${esc(p.sub)}</span>
    <span>${p.own ? '<span class="chip own">From your teacher</span> ' : ''}${a?.wrong && !label ? `<span class="chip c3" title="You missed this before">Review</span> ` : ''}${a ? `tried ${a.n}× · ` : ''}${chip(p.diff)}</span></div>
    <p class="q">${PT(p, p.q)}</p>${figOf(p)}${me?.teacher && (byId[p.id] || adById[p.id] || isReady(p.id)) ? `<button type="button" class="tedit" data-editp="${p.id}">Edit this problem</button>` : ''}
    ${hinted && !S.checked ? `<div class="hintbox"><b>Hint</b> ${hintOf(p)}</div>` : ''}
    ${body}${S.checked ? done : ''}
    <div class="row">
      ${acts}${S.checked || hinted || S.shown === p.id ? '' : '<button id="hintb" class="ghost">Need a hint?</button>'}
      ${S.checked || !pace ? '' : `<span class="pace" id="pace" title="Time on this problem. The real pace is about ${fmtTime(pace)} per problem."><svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="none" stroke="var(--soft)" stroke-width="3"/><circle id="pacearc" cx="15" cy="15" r="12" fill="none" stroke="var(--acc2)" stroke-width="3" stroke-linecap="round" stroke-dasharray="75.4" stroke-dashoffset="75.4" transform="rotate(-90 15 15)"/></svg><span id="pacet">0:00</span></span>`}
      ${proof ? '' : `<span class="hint">${p.kind ? '' : `<kbd>A</kbd>–<kbd>${LET[p.choices.length - 1]}</kbd> to pick · `}<kbd>Enter</kbd> to ${S.checked ? 'continue' : 'check'}</span>`}
    </div>
    ${S.checked ? (ok || proof ? flowOf(p, true) : '') : S.shown === p.id ? flowOf(p, true) : ''}
    <div id="paper"></div>
    <details class="scratch" ${S.notes?.[p.id] ? 'open' : ''}><summary>${proof ? 'Type your proof' : 'Type notes'}</summary><textarea id="note" rows="${proof ? 8 : 4}" placeholder="${proof ? 'Type your proof here if you like. It is not saved, so keep a copy of the ones you like.' : 'Jot your working here. It stays only while this problem is open.'}">${esc(S.notes?.[p.id] || '')}</textarea></details></div>`;
}

async function checkAnswer() {
  const p = getP(S.view === 'adaptive' ? S.aiCur : S.cur);
  if (!p || S.picked == null || S.checked) return;
  const c = codeOf(p, p.kind === 'number' ? cleanNum(S.picked) : S.picked); if (p.kind === 'number' ? !isNum(c) : c === '') return;
  const ok = isRight(p, c), secs = Math.round((Date.now() - S.t0) / 1000);
  S.checked = true;
  const firstTry = !prog.answers[p.id], before = levelInfo(prog).n;
  addAnswer(prog, p.id, c, ok, secs, Date.now());
  if (ok && firstTry) { confetti(); ding(); }
  if (ok) S.lastSolved = p.id;
  if (levelInfo(prog).n > before) setTimeout(() => levelUp(levelInfo(prog)), 700);
  // A practice problem given on the Adaptive page moves the level too.
  if (S.view === 'adaptive' && firstTry && (byId[p.id] || adById[p.id]) && !mineOnly(p.id)) A.bump(prog, p.topic, p.sub, ok, TRACK);
  if (S.view === 'adaptive') S.ai.target = null;
  (S.view === 'adaptive' ? renderAdaptive : renderPractice)(); snap();
  try { await store.answer(p.id, c, ok, secs, S.view === 'adaptive' ? 'adaptive' : 'practice'); } catch (e) { console.warn(e); }
}

/* ----- adaptive ----- */
// What Premium opens. Every page that reaches a free limit shows this card.
function premCard(title, lead, more = '') {
  const name = nameOf(TRACK), item = (t, d) => `<li><b>${t}</b><span>${d}</span></li>`;
  return `<div class="card prem"><span class="premtag">Premium</span><h3>${title}</h3><p class="lead2">${lead}</p>
    <ul>${item(`All ${PROBS.length} ${esc(name)} problems`, 'Every topic and subtopic, with hints and full solutions.')}
      ${item('Mock tests whenever you like', `${esc(PRESETS.map(p => p.name).join(', '))}. Each one is a random set from the whole section.`)}
      ${item('Your own worksheets', 'Choose the topic, the level and the number of problems, then print.')}
      ${item('Adaptive problems', READY_N[TRACK] ? `${onlyN().toLocaleString('en-US')} more problems that are only on this page, picked for your weak spots and your level.` : 'The next problem is always picked for your weak spots and your level.')}</ul>
    <p class="how">To get Premium, ask your teacher. Your teacher switches it on for your account.</p>
    <div class="row"><button class="pri" id="premcheck">My teacher switched it on: check again</button>${more}</div>
    <p class="small mute" id="premnote" role="status" style="margin:12px 0 0"></p></div>`;
}
function bindPrem() {
  const b = $('#premcheck'); if (!b) return;
  b.onclick = async () => {
    if (!needsPremium()) { S.peek = 0; render(); return; }
    const v = S.view, note = t => { const n = $('#premnote'); if (n) n.textContent = t; };
    b.disabled = true; note('Checking…');
    try {
      const fresh = await store.init();
      if (!fresh) return location.reload();
      me.premium = fresh.premium; me.teacher = fresh.teacher;
      if (!needsPremium()) { if (S.view === v && !S.pub) { S.cur = null; render(); } return; }
      note('Not switched on yet. Ask your teacher, then try again.');
    } catch { note('Could not check just now. Try again in a moment.'); }
    b.disabled = false;
  };
}
// The free plan at a glance, on Home.
function planStrip() {
  const ten = freeSet(), n = ten.filter(q => view(prog).answers[q.id]?.solved).length, t = freeTestDone();
  return `<div class="plan rise"><b class="premtag">Free plan</b>
    <a href="#practice"><b>${n} of ${ten.length}</b> practice problems solved</a>
    <a href="#test"><b>1 full mock test</b> ${t ? 'taken' : 'ready'}</a>
    <a href="#sheets"><b>1 worksheet</b> ready</a>
    <a href="#adaptive" class="more">See Premium</a></div>`;
}
function renderPremium() {
  app.innerHTML = `<div class="pagehead"><div><span class="kicker">Adaptive</span><h2>Problems made for you</h2></div>
    <p class="mute">Part of the Premium plan.</p></div>
  ${premCard(`${esc(nameOf(TRACK))} problems, picked for your weak spots`, 'The app finds your weakest subtopics and gives you problems there, at your level. Each one comes with a hint, a full solution and a flowchart.', '<a class="btnlink" href="#practice">Go to my free problems</a>')}`;
  bindPrem();
}

let aiOff = false; // the server has no Claude key (yet): do not ask it again until the page is opened anew
const targetOf = X => A.pickTarget(prog, PROBS, X.topic, X.sub, getP, ADOWN);
function renderAdaptive() {
  if (isFree()) return renderPremium(); // the server checks this too (api/generate.js)
  const X = S.ai, total = onlyN();
  const cur = S.aiCur && getP(S.aiCur);
  // After a reload the problem that was open needs its file first.
  if (S.aiCur && !cur && READY_N[TRACK] && !READY[TRACK]) { const at = TRACK; loadReady().then(() => { if (S.view === 'adaptive' && !S.pub && TRACK === at) renderAdaptive(); }, () => { S.aiCur = null; }); }
  const made = Object.keys(view(prog).answers).filter(id => isReady(id) || adById[id] || prog.gen[id]).length;
  const menu = subsIn(TRACK, [...PROBS, ...ADOWN]), topics = [...new Set(menu.map(x => x.topic))], more = ADOWN.length && !READY_N[TRACK];
  if (!X.target) X.target = targetOf(X);
  const T = X.target;
  const opt = (v, l) => `<option value="${esc(v)}" ${v === X.topic ? 'selected' : ''}>${esc(l)}</option>`;
  const optS = (v, l) => `<option value="${esc(v)}" ${v === (X.sub || '') ? 'selected' : ''}>${esc(l)}</option>`;
  const lv = cur ? prog.levels[A.key(cur.topic, cur.sub)] : null;
  app.innerHTML = `<div class="pagehead"><div><span class="kicker">Adaptive</span><h2>Problems made for you</h2></div>
    <p class="mute">Aimed at your weakest subtopics, at your level.</p></div>
  <div class="grid"><aside class="panel">
    <h3>How it works</h3>
    <p class="small">${total > 0 ? `${total.toLocaleString('en-US')} ${more ? (total === 1 ? 'extra problem from your teacher waits here that is' : 'extra problems from your teacher wait here that are') : 'problems wait here that are'} nowhere else on the site. ` : ''}Each new problem is picked for you from your own answers. After a mistake you get another one on the same subtopic.</p>
    <p class="small mute">The level moves up after a right first try and down after a miss.</p>
    <select id="aitopic" aria-label="Topic">${opt('', 'Any topic (weakest first)')}${topics.map(t => opt(t, t)).join('')}</select>
    ${X.topic ? `<select id="aisub" aria-label="Subtopic" style="margin-top:8px">${optS('', 'Any subtopic')}${menu.filter(x => x.topic === X.topic).map(x => optS(x.sub, x.sub)).join('')}</select>` : ''}
    ${T ? `<div style="margin-top:16px"><span class="tag">Up next</span><p style="margin:6px 0 2px"><b>${esc(T.topic)} · ${esc(T.sub)}</b></p>
      <p class="small mute" style="margin:0">Level ${T.level} of 5, ${esc(A.levelText(TRACK, T.level))}. Chosen as ${esc(T.why)}.</p></div>` : ''}
    ${made ? `<p class="small mute" style="margin-top:16px">${made} adaptive problem${made > 1 ? 's' : ''} so far.</p>` : ''}
    ${me?.teacher ? '<p class="small mute" style="margin-top:16px">Only premium students can use this page. <button class="linkb" data-peek>See this section as a free student</button></p>' : ''}
  </aside><section>
    ${cur ? (X.note ? `<p class="small mute" style="margin:0 0 12px">${esc(X.note)}</p>` : '') + problemCard(cur, 'Adaptive problem') + (S.checked && lv ? `<p class="small mute">Your ${esc(cur.sub)} level is now ${lv} of 5.</p>` : '') : ''}
    ${X.busy ? `<div class="card pcard genc" role="status"><span class="tag">Generating</span><p class="q" style="margin:10px 0 14px">Generating your ${esc(T.sub)} problem…</p>
      <div class="genbar" aria-hidden="true"><i></i></div>
      <ul class="genl"><li>Looking at your answers</li><li>${esc(T.topic)} · ${esc(T.sub)}</li><li>Setting level ${T.level} of 5</li></ul><p class="small mute" id="genslow" style="margin:0"></p></div>` : ''}
    ${X.err ? `<p class="fb bad">${esc(X.err)}</p>` : ''}
    ${!cur && !X.busy ? `<div class="card pcard"><p class="q">Ready for a problem picked for you?</p>
      <button class="pri" id="aigo">Generate my next problem</button></div>` : ''}
  </section></div>`;
  // Another topic puts away a problem that is not answered yet, so the button for a new one is there.
  const chose = () => { X.target = null; X.err = ''; if (!S.checked && !X.busy) { S.aiCur = null; S.picked = null; S.shown = null; } renderAdaptive(); snap(); };
  $('#aitopic').onchange = e => { X.topic = e.target.value; X.sub = ''; chose(); };
  $('#aisub')?.addEventListener('change', e => { X.sub = e.target.value; chose(); });
  $('#aigo')?.addEventListener('click', makeAdaptive);
  if (!cur) return;
  bindCard(cur, renderAdaptive, makeAdaptive);
}

// The next adaptive problem. First the problems that are only for this page (the AMC 8 set, and what teachers added with
// "Adaptive only" in any section); a new one written by AI only when that subtopic is used up. Without a Claude key on the server (aiOff) both fall back to a ready
// problem the student has not answered: the rest of the set, and outside AMC 8 also the section's own bank.
async function makeAdaptive() {
  const X = S.ai;
  if (X.busy || isFree()) return;
  X.target ||= targetOf(X);
  const T = X.target, at = TRACK, last = S.aiCur, t0 = Date.now();
  if (!T) return;
  Object.assign(X, {busy: true, err: '', note: ''}); Object.assign(S, {aiCur: null, picked: null, checked: false, shown: null});
  renderAdaptive();
  const slow = setTimeout(() => { const n = $('#genslow'); if (n && X.busy) n.textContent = 'This one is being written new and checked, so it takes a little longer.'; }, 4000);
  try {
    await loadReady(at).catch(() => { throw new Error('Could not load the problems. Check your internet connection and try again.'); });
    // Problems that are only for Adaptive come first: the ready-made set and the ones teachers wrote for this page.
    const set = [...ADOWN, ...readySet(at)].filter(p => p.live !== false), list = READY[at] ? set : [...set, ...PROBS];
    let p = A.pickReady(set, prog, T, {last});
    if (!p && store.generate && !aiOff) {
      try { p = await store.generate(T); prog.gen[p.id] = p; } catch (e) { if (e.off) aiOff = true; console.warn(e.message); }
      // Keep the newest 30 AI problems in the progress record; their results stay in the subtopic totals.
      const ids = Object.values(prog.gen).sort((a, b) => a.at - b.at).map(g => g.id);
      for (const old of ids.slice(0, -30)) { delete prog.gen[old]; delete prog.answers[old]; }
    }
    p ||= A.pickReady(list, prog, T, {last, wide: true});
    if (S.ai !== X) return; // the teacher opened another section in the meantime
    if (!p) throw new Error('You have answered every problem here. Wonderful work! Ask your teacher for more, or go back to your mistakes in Practice.');
    if (p.sub !== T.sub) X.note = `You have done every ${T.sub} problem here, so this one is about ${p.sub}.`;
    // The card with the three steps stays long enough to be read.
    await new Promise(r => setTimeout(r, Math.max(0, 1300 - (Date.now() - t0))));
    if (S.ai !== X) return;
    S.aiCur = p.id; S.t0 = Date.now();
  } catch (e) { X.err = e?.message || String(e); } finally { clearTimeout(slow); X.busy = false; }
  if (S.ai !== X) return;
  if (S.view === 'adaptive' && !S.pub) renderAdaptive();
  snap();
}

/* ----- mock test ----- */
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function startTest() {
  if (isFree()) {
    if (freeTestDone()) return;
    const pr = fullPreset(), ids = freeTest().map(p => p.id);
    S.test = {ids, picks: {}, flags: {}, i: 0, mins: pr.m, end: Date.now() + pr.m * 60000, start: Date.now()}; S.result = null;
    renderTest(); snap(); return;
  }
  const pr = PRESETS[S.preset];
  const src = usable('test').filter(p => !S.ttopic || p.topic === S.ttopic);
  // Contests run roughly easiest to hardest, so sort the random pick by difficulty.
  const ids = shuffle(src).slice(0, pr.n).sort((a, b) => a.diff - b.diff).map(p => p.id);
  S.test = {ids, picks: {}, flags: {}, i: 0, mins: pr.m, end: Date.now() + pr.m * 60000, start: Date.now()};
  S.result = null;
  renderTest(); snap();
}

function renderTest() {
  clearInterval(tick); tick = null;
  if (S.result) return renderResult();
  if (!S.test && isFree()) {
    const done = freeTestDone(), pr = fullPreset();
    app.innerHTML = `<div class="pagehead"><div><span class="kicker">Mock test</span><h2>${done ? 'Your free mock test is done' : 'Your free mock test'}</h2></div></div>
      ${done ? premCard('Take more mock tests with Premium', `You scored ${done.score} of ${done.total} on ${fmtDate(done.at)}. The free plan has one full mock test.`, '<button id="tlast">See my result again</button>')
      : `<div class="card prem"><span class="premtag">Free plan</span><h3>${esc(pr.name)}</h3><p class="lead2">${pr.d}. ${SECT[TRACK].proof ? '' : 'Answers are hidden until you finish. '}${SECT[TRACK].rule}</p>
        <p class="how">The free plan has one full mock test, and you can finish it once. Start when you have ${pr.m >= 120 && pr.m % 30 === 0 ? pr.m / 60 + ' hours' : pr.m + ' minutes'} without a break.</p>
        <div class="row"><button class="pri" id="tgo">Start test</button><a class="btnlink" href="#adaptive">See what Premium adds</a></div></div>`}`;
    $('#tgo')?.addEventListener('click', startTest);
    $('#tlast')?.addEventListener('click', () => { S.result = done; renderTest(); snap(); });
    bindPrem();
    return;
  }
  if (!S.test) {
    const pool = usable('test'), topics = [...new Set(subsIn(TRACK, pool).map(x => x.topic))];
    const opt = (v, l) => `<option value="${esc(v)}" ${v === S.ttopic ? 'selected' : ''}>${esc(l)}</option>`;
    app.innerHTML = `<div class="pagehead"><div><span class="kicker">Mock test</span><h2>Timed mock test</h2></div></div>
      <p class="mute">${SECT[TRACK].proof ? '' : 'Answers are hidden until you finish. '}${SECT[TRACK].rule}</p>
      <div class="presets">${PRESETS.map((p, i) => `<button data-i="${i}" class="${i === S.preset ? 'sel' : ''}" aria-pressed="${i === S.preset}"><strong>${p.name}</strong><span class="mute">${p.d}</span></button>`).join('')}</div>
      <div class="row"><select id="ttopic" aria-label="Topic">${opt('', 'All topics')}${topics.map(t => opt(t, t)).join('')}</select>
      <button class="pri" id="tgo">Start test</button></div>
      <p class="small mute">The question bank has ${pool.length} ${nameOf(TRACK)} problems, so a test pulls a random set from it. ${PRESETS[S.preset].n > pool.filter(p => !S.ttopic || p.topic === S.ttopic).length ? 'This topic has fewer problems than the test length, so the test will be shorter.' : ''}</p>`;
    app.querySelectorAll('.presets button').forEach(b => b.onclick = () => { S.preset = +b.dataset.i; renderTest(); snap(); });
    $('#ttopic').onchange = e => { S.ttopic = e.target.value; renderTest(); snap(); };
    $('#tgo').onclick = startTest;
    return;
  }
  if (S.test.marking) return renderMarking();
  const T = S.test, p = byId[T.ids[T.i]];
  T.flags ??= {};
  const nFlag = Object.keys(T.flags).length;
  const left = () => Math.max(0, (T.end - Date.now()) / 1000);
  app.innerHTML = `<div class="tbar"><span>Question ${T.i + 1} of ${T.ids.length} · ${Object.keys(T.picks).length} answered${nFlag ? ` · ${nFlag} flagged` : ''}</span>
    <span class="clock" id="clock">${fmtTime(left())}</span><span class="tbtns"><button id="tfocus" title="Hide everything except the test">${document.body.classList.contains('focus') ? 'Exit focus' : 'Focus'}</button><button id="tfin">Finish test</button></span>
    <div class="tl"><i id="tl" style="width:${100 * left() / (T.mins * 60)}%"></i></div></div>
    <div class="grid"><aside class="panel"><div class="dots">${T.ids.map((id, i) => `<button data-i="${i}" class="${T.picks[id] != null ? 'ans' : ''} ${i === T.i ? 'cur' : ''} ${T.flags[id] ? 'flag' : ''}" aria-label="Question ${i + 1}${T.flags[id] ? ', flagged' : ''}">${i + 1}</button>`).join('')}</div>
    <p class="small mute" style="margin-top:14px">Filled: answered. Corner mark: flagged for review. You can change answers until time runs out.</p>
    <p class="small mute keys">${p.kind ? '' : '<kbd>A</kbd>–<kbd>E</kbd> answer &nbsp; '}<kbd>F</kbd> flag &nbsp; <kbd>←</kbd> <kbd>→</kbd> move</p></aside>
    <section><div class="card"><div class="meta"><span>Question ${T.i + 1}</span><span>${chip(p.diff)} <button id="tflag" class="tog ${T.flags[p.id] ? 'on' : ''}" aria-pressed="${!!T.flags[p.id]}">${T.flags[p.id] ? '⚑ Flagged' : '⚐ Flag for review'}</button></span></div>
      <p class="q">${PT(p, p.q)}</p>${figOf(p)}
      ${p.kind === 'proof' ? `<textarea id="tproof" rows="9" aria-label="Your proof" placeholder="Write your proof on the scratch paper below, or type it here.">${esc(T.picks[p.id] ?? '')}</textarea>` : p.kind === 'number' ? `<div class="ansrow bigans"><label for="tnum">Your answer</label><input id="tnum" inputmode="${numMode()}" autocomplete="off" maxlength="12" placeholder="0" value="${esc(T.picks[p.id] ?? '')}"></div>` : `<div class="choices${p.cfig ? ' hasfig' : ''}">${p.choices.map((c, i) => `<button data-c="${i}" class="${T.picks[p.id] === i ? 'sel' : ''}" aria-pressed="${T.picks[p.id] === i}"><b>${LET[i]}</b>${chText(p, i)}</button>`).join('')}</div>`}
      <div class="row"><button id="tprev" ${T.i ? '' : 'disabled'}>Previous</button><button class="pri" id="tnext">${T.i < T.ids.length - 1 ? 'Next' : 'Review and finish'}</button>
      ${T.picks[p.id] != null && !p.kind ? '<button id="tclear">Clear answer</button>' : ''}</div><div id="paper"></div></div></section></div>`;
  paper(p, `t${T.start}-${p.id}`);
  const go = i => { T.i = i; renderTest(); snap(); };
  app.querySelectorAll('.dots button').forEach(b => b.onclick = () => go(+b.dataset.i));
  app.querySelectorAll('.choices button').forEach(b => b.onclick = () => { T.picks[p.id] = +b.dataset.c; renderTest(); snap(); });
  const typed = (el, clean) => { if (el) el.oninput = () => { const v = clean ? (el.value = cleanNum(el.value)) : el.value; if (v.trim()) T.picks[p.id] = v; else delete T.picks[p.id]; app.querySelector('.dots .cur')?.classList.toggle('ans', !!v.trim()); snap(); }; };
  typed($('#tnum'), true); typed($('#tproof'));
  if ($('#tnum')) { if (matchMedia('(hover:hover)').matches) $('#tnum').focus({preventScroll: true}); $('#tnum').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#tnext').click(); } }; }
  $('#tprev').onclick = () => go(T.i - 1);
  $('#tnext').onclick = () => T.i < T.ids.length - 1 ? go(T.i + 1) : confirmFinish();
  $('#tfin').onclick = confirmFinish;
  $('#tfocus').onclick = () => { const on = document.body.classList.toggle('focus'); try { on ? document.documentElement.requestFullscreen?.() : document.fullscreenElement && document.exitFullscreen?.(); } catch {} $('#tfocus').textContent = on ? 'Exit focus' : 'Focus'; };
  $('#tclear')?.addEventListener('click', () => { delete T.picks[p.id]; renderTest(); snap(); });
  $('#tflag').onclick = () => { if (T.flags[p.id]) delete T.flags[p.id]; else T.flags[p.id] = 1; renderTest(); snap(); };
  const clock = $('#clock');
  tick = setInterval(() => {
    const l = left(); clock.textContent = fmtTime(l); clock.classList.toggle('low', l < 120);
    const tl = $('#tl'); if (tl) tl.style.width = 100 * l / (T.mins * 60) + '%';
    if (l <= 0) finishTest();
  }, 1000);
}

function confirmFinish() {
  const T = S.test, un = T.ids.length - Object.keys(T.picks).length, fl = Object.keys(T.flags || {}).length;
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="card"><h3>Finish the test?</h3><p class="mute">${un ? `${un} question${un > 1 ? 's are' : ' is'} still blank.` : 'All questions are answered.'}${SECT[TRACK].proof ? ' Next you will read each solution and mark your own proof.' : ''}${fl ? ` ${fl} question${fl > 1 ? 's are' : ' is'} still flagged for review.` : ''}</p>
    <div class="row"><button id="mno">Keep working</button><button class="pri" id="myes">Finish and see score</button></div></div>`;
  document.body.append(m);
  m.querySelector('#mno').onclick = () => m.remove();
  m.querySelector('#myes').onclick = () => { m.remove(); finishTest(); };
  m.querySelector('#mno').focus();
}

async function finishTest() {
  const T = S.test; if (!T) return;
  clearInterval(tick); tick = null;
  document.querySelector('.modal')?.remove();
  document.body.classList.remove('focus'); try { document.fullscreenElement && document.exitFullscreen?.(); } catch {}
  T.secs ??= Math.round((Math.min(Date.now(), T.end) - T.start) / 1000);
  const proof = !!SECT[TRACK].proof;
  if (proof && !T.marking) { T.marking = {}; renderTest(); snap(); scrollTo(0, 0); return; }
  const items = T.ids.map(id => [id, proof ? String(T.marking[id] ?? 0) : T.picks[id] == null ? '' : codeOf(byId[id], T.picks[id])]);
  const score = proof ? items.reduce((n, x) => n + +x[1], 0) : items.filter(([id, c]) => isRight(byId[id], c)).length;
  const t = {at: Date.now(), total: proof ? 7 * T.ids.length : T.ids.length, score, secs: T.secs, mins: T.mins, items, paper: T.start};
  // A proof marked 6 or 7 counts as solved.
  const log = items.filter(x => x[1] !== '').map(([id, c]) => [id, proof ? (+c >= 6 ? 'S' : 'N') : c, isRight(byId[id], c)]);
  const before = levelInfo(prog).n;
  for (const [id, c, ok] of log) addAnswer(prog, id, c, ok, 0, Date.now());
  prog.tests.push(t);
  if (levelInfo(prog).n > before) setTimeout(() => levelUp(levelInfo(prog)), 1200);
  if (prog.tests.length > 60) prog.tests = prog.tests.slice(-60);
  S.result = t; S.test = null;
  renderTest(); snap();
  try {
    if (store.mode === 'supabase') for (const [id, c, ok] of log) await store.answer(id, c, ok, 0, 'test');
    await store.test(t);
  } catch (e) { console.warn(e); }
}
// Olympiad papers: read each solution, then give your own proof 0 to 7 points as an examiner would.
function renderMarking() {
  const T = S.test, n = Object.keys(T.marking).length;
  app.innerHTML = `<div class="pagehead"><div><span class="kicker">Olympiad paper</span><h2>Mark your proofs</h2></div><p class="mute">${fmtTime(T.secs)} used</p></div>
    <div class="card scheme"><b>7</b><span>complete proof</span><b>6</b><span>complete, with a small slip</span><b>2 to 5</b><span>real progress, with a gap</span><b>1</b><span>one useful idea</span><b>0</b><span>nothing yet</span></div>
    ${T.ids.map((id, i) => { const p = byId[id]; return `<div class="card pcard" style="margin-top:18px;--tc:${tcol(p.topic)};--tc2:${TCOL2[p.topic]}"><div class="meta"><span>Problem ${i + 1} · ${esc(p.topic)} · ${esc(p.sub)}</span></div><p class="q">${PT(p, p.q)}</p>${T.picks[id] ? `<details><summary>What you typed</summary><p style="white-space:pre-wrap">${esc(T.picks[id])}</p></details>` : ''}<div class="usedpaper" data-sheet="${id}"></div>
      <div class="fb plain proof"><strong>Solution</strong><span class="sol">${PT(p, p.sol)}</span></div>${flowOf(p)}
      <div class="marks" role="group" aria-label="Points for problem ${i + 1}">${[0, 1, 2, 3, 4, 5, 6, 7].map(v => `<button data-id="${id}" data-v="${v}" class="${T.marking[id] === v ? 'sel' : ''}" aria-pressed="${T.marking[id] === v}">${v}</button>`).join('')}</div></div>`; }).join('')}
    <div class="row"><button class="pri" id="mdone" ${n < T.ids.length ? 'disabled' : ''}>Save my score</button>${n < T.ids.length ? '<span class="mute small">Give every problem a mark first.</span>' : ''}</div>`;
  app.querySelectorAll('.marks button').forEach(b => b.onclick = () => { const y = scrollY; T.marking[b.dataset.id] = +b.dataset.v; renderMarking(); scrollTo(0, y); snap(); });
  $('#mdone').onclick = finishTest;
  showPapers(T.start);
}

function renderResult() {
  const t = S.result;
  const per = {};
  for (const [id, c] of t.items) { const p = byId[id]; if (!p) continue; per[p.topic] ??= [0, 0]; const w = p.kind === 'proof' ? 7 : 1; per[p.topic][1] += w; per[p.topic][0] += w === 7 ? +c : isRight(p, c) ? 1 : 0; }
  const P = pct(t.score, t.total), tier = P >= 90 ? ['Gold', '#ffc93c', '#b8860b'] : P >= 70 ? ['Silver', '#e6e9f5', '#8e95b3'] : P >= 50 ? ['Bronze', '#e8a26b', '#9c5a24'] : null;
  if (P >= 80) setTimeout(confetti, 200);
  app.innerHTML = `<div class="pagehead"><div><span class="kicker">Mock test result</span><h2 class="hand"><em>${P >= 80 ? 'Excellent work!' : P >= 50 ? 'Good effort!' : 'Every test makes you stronger.'}</em></h2></div><button id="dl">Download result card</button></div>
    <div class="card rise rescard ${tier ? 't-' + tier[0].toLowerCase() : ''}" style="display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:28px;align-items:center;margin-bottom:22px">
      <i class="stamp big ${tier ? tier[0].toLowerCase() : 'plain'}">${tier ? tier[0] : 'Done'} · ${P}%</i>${ring(P, 150, `${t.score}/${t.total}`, 'big')}
      <div><div class="big">${P}%</div><p class="mute" style="margin:4px 0 0">${t.score} of ${t.total} ${SECT[TRACK].proof ? 'points' : 'correct'} · ${fmtTime(t.secs)} used of ${t.mins}:00</p>
      ${P >= 80 ? `<p style="margin:8px 0 0">That is a strong ${nameOf(TRACK)} result. Keep sharpening the hardest problems.</p>` : isFree() ? '<p style="margin:8px 0 0">Read the solutions of the missed problems below.</p>' : '<p style="margin:8px 0 0">Review the missed problems below, then practice those subtopics.</p>'}</div>
      ${tier ? `<div class="medal" style="--m1:${tier[1]};--m2:${tier[2]}"><svg viewBox="0 0 80 110" width="88" height="121" aria-hidden="true"><path d="M22 0h14l10 34H32z" fill="#1d2bd8"/><path d="M44 0h14L48 34H36z" fill="#ff6b4a"/><circle cx="40" cy="68" r="34" fill="url(#mg)"/><circle cx="40" cy="68" r="26" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--m1)"/><stop offset="1" stop-color="var(--m2)"/></linearGradient></defs><text x="40" y="75" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="800" font-size="22" fill="#fff">${P}</text></svg><span>${tier[0]}</span></div>` : ''}</div>
    <div class="card"><h3>By topic</h3>${Object.entries(per).map(([k, [c, n]]) => bar(k, c, n, `${c} of ${n}`)).join('')}
</div>
    <div class="card" style="margin-top:18px"><h3>Review every answer</h3>
    ${t.items.map(([id, c], i) => { const p = byId[id]; if (!p) return ''; const ok = isRight(p, c);
      return `<details><summary>${i + 1}. ${ok ? '✓' : '✗'} <span class="mute small">${esc(p.topic)} · ${esc(p.sub)} · ${p.kind === 'proof' ? `${c} of 7 points` : `your answer ${c || 'blank'}, correct ${p.kind ? p.ans : LET[p.ans]}`}</span></summary>
      <p class="q" style="font-size:18px;margin:10px 0">${PT(p, p.q)}</p>${figOf(p, 'sm')}<p class="sol"><b>${ansHTML(p)}</b>. ${PT(p, p.sol)}</p>${flowOf(p)}<div class="usedpaper" data-sheet="${id}"></div></details>`; }).join('')}</div>
    <div class="row">${isFree() ? '<a class="pri alink" href="#adaptive">See what Premium adds</a>' : '<button class="pri" id="tnew">Take another test</button>'}${t.score < t.total && !isFree() ? '<a href="#practice" id="toreview">Review the missed ones</a>' : ''}<a href="#progress">See all progress</a></div>`;
  $('#tnew')?.addEventListener('click', () => { S.result = null; renderTest(); snap(); });
  $('#toreview')?.addEventListener('click', () => { S.mode = 'review'; S.cur = null; });
  $('#dl').onclick = () => resultCard(t, tier);
  showPapers(t.paper);
}

// Shareable progress card (PNG) with level, streak, solved count and the topic radar.
function progressCard(name, p) {
  const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 630; const x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1200, 630); g.addColorStop(0, '#121a86'); g.addColorStop(1, '#2a36d6'); x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
  const L = levelInfo(p), st = statsOf(p), roll = topicRoll(st.subs), streak = streakOf(p);
  x.fillStyle = '#fff'; x.font = '700 30px Outfit, sans-serif'; x.fillText(`Subarna Ghosh · ${nameOf(TRACK)} practice`, 70, 80);
  x.fillStyle = '#cfd4ff'; x.font = '500 24px Inter, sans-serif'; x.fillText('Progress card · ' + fmtDate(Date.now()), 70, 120);
  x.fillStyle = '#ffc93c'; x.font = '800 26px Outfit, sans-serif'; x.fillText(`LEVEL ${L.n} · ${L.name.toUpperCase()}`, 70, 190);
  x.fillStyle = '#fff'; x.font = '800 64px Outfit, sans-serif'; x.fillText(name, 70, 260);
  const stats = [[st.solved, 'solved'], [st.tried ? pct(st.first, st.tried) + '%' : '–', 'first try'], [streak, 'day streak'], [L.xp, 'XP']];
  stats.forEach(([v, l], i) => { x.fillStyle = '#fff'; x.font = '800 54px Outfit, sans-serif'; x.fillText(String(v), 70 + i * 170, 380); x.fillStyle = '#cfd4ff'; x.font = '400 20px Inter, sans-serif'; x.fillText(l, 70 + i * 170, 410); });
  // radar
  const cx = 950, cy = 330, R = 150, n = roll.length, ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;
  x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 1.5;
  for (const k of [.33, .66, 1]) { x.beginPath(); roll.forEach((_, i) => x[i ? 'lineTo' : 'moveTo'](cx + R * k * Math.cos(ang(i)), cy + R * k * Math.sin(ang(i)))); x.closePath(); x.stroke(); }
  x.beginPath(); roll.forEach((r, i) => { const t = r.tried, v = t ? Math.max(.06, r.first / t) : .06; x[i ? 'lineTo' : 'moveTo'](cx + R * v * Math.cos(ang(i)), cy + R * v * Math.sin(ang(i))); }); x.closePath();
  x.fillStyle = 'rgba(255,201,60,.35)'; x.fill(); x.strokeStyle = '#ffc93c'; x.lineWidth = 3; x.stroke();
  x.fillStyle = '#e3e6ff'; x.font = '600 16px Inter, sans-serif'; x.textAlign = 'center';
  roll.forEach((r, i) => x.fillText(shortTopic(r.topic), cx + (R + 34) * Math.cos(ang(i)), cy + (R + 34) * Math.sin(ang(i)) + 6));
  x.textAlign = 'left'; x.fillStyle = '#cfd4ff'; x.font = '400 22px Inter, sans-serif'; x.fillText('www.subarnaghosh.com', 70, 560);
  const a = Object.assign(document.createElement('a'), {href: cv.toDataURL('image/png'), download: `${TRACK}-progress.png`}); a.click();
}
// A hint is the first clue of the solution, with the final answer masked.
const imgOK = u => /^https:\/\/[^\s"'<>]+$/.test(u) || /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(u);
function figOf(p, cls) {
  if (p?.img && imgOK(p.img)) return `<figure class="pfig photo${cls ? ' ' + cls : ''}"><img src="${esc(p.img)}" alt="${esc(p.alt || 'Picture for this problem')}"></figure>`;
  if (!p || !p.fig || !/^<svg[\s>]/.test(p.fig) || /<script|on\w+=|<foreignObject|href=/i.test(p.fig)) return '';
  return `<figure class="pfig${cls ? ' ' + cls : ''}">${p.fig}</figure>`;
}
function chText(p, i, small) {
  const f = p && p.cfig && p.cfig[i];
  if (f && /^<svg[\s>]/.test(f) && !/<script|on\w+=|<foreignObject|href=/i.test(f)) return `<span class="cfig">${f}</span><span class="cfl">${esc(p.choices[i])}</span>`;
  return `<span class="cht">${PT(p, p.choices[i], !small)}</span>`;
}
function hintOf(p) {
  if (p.hint) return PT(p, p.hint);
  if (p.own || (p.edited && /\\[[(]|\$\$|\\begin/.test(p.sol))) return `This is about ${esc(p.sub)}. Write down what you know, then ask which fact from that topic links it to the question.`;
  if (p.kind === 'number' || p.x) {
    // Sections with typeset maths: the opening of the solution, never the part that gives the answer away.
    const ans = p.kind === 'number' ? String(p.ans) : p.choices[p.ans].replace(/\$/g, ''), has = t => new RegExp(`(^|[^\\d.^_{\\\\])${ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\d}])`).test(t);
    let h = p.sol.split(/(?<=[.!?])\s+/)[0];
    if (has(h)) h = h.split(/, (?=so |which |giving |and |with )|: (?=\$)/)[0].replace(/[.,]?$/, '.');
    return h.length < 12 || has(h) || (h.match(/(?<!\\)\$/g) || []).length % 2 ? `This is about ${esc(p.sub.charAt(0).toLowerCase() === p.sub.charAt(0) ? p.sub : p.sub.charAt(0) + p.sub.slice(1))}. Write down what you know, then ask which fact from that topic links it to the question.` : PT(p, h);
  }
  let h = p.sol.split(/(?<=[.!?])\s+/)[0] || p.sol;
  if (h.length > 110) h = h.slice(0, 107).replace(/[,;:\s]+\S*$/, '') + '…';
  const ans = String(p.choices[p.ans]).trim();
  if (ans && h.includes(ans)) h = h.split(ans).join('▢');
  return PT(p, h);
}
// Small pace ring next to the Check button: fills over the time the real contest allows.
function startPace() {
  clearInterval(tick); tick = null;
  const arc = $('#pacearc'), t = $('#pacet'); if (!arc) return;
  const lim = SECT[TRACK].pace;
  const paint = () => { const s = Math.round((Date.now() - S.t0) / 1000), k = Math.min(1, s / lim); arc.style.strokeDashoffset = (75.4 * (1 - k)).toFixed(1); arc.style.stroke = s > lim ? 'var(--coral)' : s > lim * .63 ? 'var(--sun)' : 'var(--acc2)'; t.textContent = fmtTime(s); };
  paint(); tick = setInterval(paint, 1000);
}
// Level-up celebration overlay.
function levelUp(L) {
  document.querySelector('.levelup')?.remove();
  const m = document.createElement('div'); m.className = 'modal levelup';
  m.innerHTML = `<div class="card lu"><div class="burst"></div><span class="lvlb">Level ${L.n}</span><h2>${esc(L.name)}</h2><p class="mute">${L.xp} XP. ${L.next ? `Next stop: ${esc(L.next)}.` : 'You have reached the top level!'}</p><button class="pri" id="luok">Keep going</button></div>`;
  document.body.append(m); confetti(); ding(true);
  m.querySelector('#luok').onclick = () => m.remove(); m.onclick = e => { if (e.target === m) m.remove(); };
}
// Tiny synthesised sounds (off unless the student turns them on).
const soundOn = () => ls.get('amc8.sound') === true;
function ding(big) {
  if (!soundOn()) return;
  try {
    const ac = ding.ac ||= new (window.AudioContext || window.webkitAudioContext)();
    const notes = big ? [523, 659, 784, 1047] : [660, 880];
    notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, ac.currentTime + i * .09); g.gain.linearRampToValueAtTime(.12, ac.currentTime + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + i * .09 + .35); o.connect(g).connect(ac.destination); o.start(ac.currentTime + i * .09); o.stop(ac.currentTime + i * .09 + .4); });
  } catch {}
}
// Draws a shareable 1200x630 result card and downloads it as a PNG.
function resultCard(t, tier) {
  const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 630;
  const x = cv.getContext('2d'), P = pct(t.score, t.total);
  const g = x.createLinearGradient(0, 0, 1200, 630); g.addColorStop(0, '#121a86'); g.addColorStop(1, '#2a36d6');
  x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
  x.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 60; i++) { x.beginPath(); x.arc(760 + (i % 10) * 44, 380 + Math.floor(i / 10) * 44, 4, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(255,255,255,.18)'; x.lineWidth = 3; x.beginPath(); x.arc(1040, 80, 200, 0, 7); x.stroke();
  x.fillStyle = '#ffc93c'; x.beginPath(); x.arc(1090, 520, 56, 0, 7); x.fill();
  x.fillStyle = '#ff6b4a'; x.beginPath(); x.moveTo(880, 590); x.lineTo(930, 500); x.lineTo(980, 590); x.closePath(); x.fill();
  x.fillStyle = '#fff'; x.font = '700 30px Outfit, sans-serif'; x.fillText(`Subarna Ghosh · ${nameOf(TRACK)} practice`, 70, 80);
  x.fillStyle = '#cfd4ff'; x.font = '500 24px Inter, sans-serif'; x.fillText('Mock test result · ' + fmtDate(t.at), 70, 120);
  x.fillStyle = '#fff'; x.font = '800 150px Outfit, sans-serif'; x.fillText(P + '%', 70, 300);
  x.font = '600 40px Outfit, sans-serif'; x.fillText(`${t.score} of ${t.total} ${SECT[TRACK].proof ? 'points' : 'correct'}`, 70, 370);
  x.fillStyle = '#e3e6ff'; x.font = '400 28px Inter, sans-serif'; x.fillText(`${esc(me.name)} · ${fmtTime(t.secs)} of ${t.mins}:00 used`, 70, 420);
  if (tier) { x.fillStyle = tier[1]; x.beginPath(); x.arc(170, 520, 56, 0, 7); x.fill(); x.fillStyle = '#121a86'; x.font = '800 30px Outfit, sans-serif'; x.textAlign = 'center'; x.fillText(tier[0], 170, 531); x.textAlign = 'left'; }
  x.fillStyle = '#cfd4ff'; x.font = '400 22px Inter, sans-serif'; x.fillText('www.subarnaghosh.com', tier ? 250 : 70, 528);
  const a = Object.assign(document.createElement('a'), {href: cv.toDataURL('image/png'), download: `${TRACK}-result-${new Date(t.at).toISOString().slice(0, 10)}.png`}); a.click();
}

/* ----- progress ----- */
function bar(label, a, b, right) {
  return `<div class="bar"><span>${esc(label)}</span><span class="n">${right}</span><div class="t"><i style="width:${pct(a, b)}%"></i></div></div>`;
}
function spark(vals) {
  if (vals.length < 2) return '';
  const w = 220, h = 56, n = vals.length;
  const x = i => 6 + i * (w - 12) / (n - 1), y = v => h - 6 - v * (h - 12) / 100;
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="var(--acc2)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${vals.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i === n - 1 ? 4.5 : 3}" fill="${i === n - 1 ? 'var(--coral)' : 'var(--acc2)'}"/>`).join('')}</svg>`;
}
function progressHTML(p, name, mine) {
  p = view(p);
  const st = statsOf(p), roll = topicRoll(st.subs);
  const best = p.tests.length ? Math.max(...p.tests.map(t => pct(t.score, t.total))) : null;
  const trend = p.tests.slice(-12).map(t => pct(t.score, t.total));
  const wk = weekCount(p), goal = goalOf();
  const due = reviewDue(p).length;
  const missed = Object.entries(p.answers).filter(([id, a]) => byId[id] && a.wrong).sort((x, y) => (x[1].solved - y[1].solved) || (y[1].at - x[1].at)).slice(0, 8);
  const avgAll = avgSecs(p, () => true);
  const L = levelInfo(p), got = earned(p);
  st.subs.forEach(s => { s.tried += s.aiN; s.first += s.aiFirst; });
  const weak = st.subs.filter(s => s.tried).sort((a, b) => a.first / a.tried - b.first / b.tried).slice(0, 3);
  const fresh = st.subs.filter(s => !s.tried).slice(0, 3 - Math.min(3, weak.filter(w => w.first < w.tried).length));
  const focus = [...weak.filter(w => w.first < w.tried), ...fresh].slice(0, 3);
  return `<div class="levelbar"><div class="lvlb">Level ${L.n}</div><div><b>${L.name}</b><span class="small mute"> · ${L.xp} XP${L.next ? ` · ${L.span - L.into} XP to ${L.next}` : ''}</span><div class="t"><i style="width:${L.pct}%"></i></div></div><div class="small mute">${LEVELS_XP.map((l, i) => `<span class="${i < L.n ? 'on' : ''}">${l[1]}</span>`).join(' › ')}</div></div>
    <div class="stats">
    <div class="stat hi"><div class="v">${st.solved}<span style="font-size:20px;opacity:.75"> / ${st.total}</span></div><div class="l">problems solved</div></div>
    <div class="stat"><div class="v">${st.tried ? pct(st.first, st.tried) + '%' : '–'}</div><div class="l">right on the first try</div></div>
    ${`<div class="stat"><div class="v">${st.aiN ? pct(st.aiFirst, st.aiN) + '%' : '–'}</div><div class="l">right on ${st.aiN} adaptive problem${st.aiN === 1 ? '' : 's'}</div></div>`}
    <div class="stat fire"><div class="v">${streakOf(p)}</div><div class="l">day streak</div></div>
    <div class="stat"><div class="v">${p.tests.length}</div><div class="l">mock tests taken</div></div>
    <div class="stat"><div class="v">${best == null ? '–' : best + '%'}</div><div class="l">best test score</div></div></div>
    <div class="two">
      ${mine ? `<div class="card"><h3>This week</h3><div class="bar"><span>${wk} of ${goal} problems</span><span class="n">${wk >= goal ? 'Goal reached!' : `${goal - wk} to go`}</span><div class="t"><i style="width:${Math.min(100, pct(wk, goal))}%"></i></div></div>
        <p class="small mute" style="margin:10px 0 0">Weekly goal <select id="goal" style="width:auto;min-height:32px;padding:3px 8px;display:inline-block;margin-left:4px">${[10, 20, 40, 60, 100].map(g => `<option ${g === goal ? 'selected' : ''}>${g}</option>`).join('')}</select> · counts practice and test questions since Monday</p></div>` : `<div class="card"><h3>This week</h3><p class="big" style="margin:0">${wk}</p><p class="mute" style="margin:0">problems answered since Monday</p></div>`}
      <div class="card"><h3>Mock test trend</h3>${trend.length >= 2 ? spark(trend) + `<p class="small mute" style="margin:6px 0 0">Last ${trend.length} tests, in percent. Latest: ${trend.at(-1)}%.</p>` : `<p class="mute" style="margin:0">Take two or more mock tests to see a trend.</p>`}</div>
      <div class="card"><h3>Pace</h3><p class="big" style="margin:0">${avgAll ? fmtTime(avgAll) : '–'}</p><p class="mute" style="margin:0">average per practice problem${avgAll ? (SECT[TRACK].pace ? ` · a real ${nameOf(TRACK)} pace is ${fmtTime(SECT[TRACK].pace)} each` : '') : ''}</p>
        ${avgAll ? `<p class="small mute" style="margin:8px 0 0">${roll.filter(r => avgSecs(p, q => q.topic === r.topic)).map(r => `${esc(r.topic)} ${fmtTime(avgSecs(p, q => q.topic === r.topic))}`).join(' · ')}</p>` : ''}</div>
    </div>
    <div class="two" style="grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)">
      <div class="card radarcard"><h3>Topic shape</h3>${radar(roll, 230)}<p class="small mute" style="margin:0">First-try accuracy by topic.</p></div>
      <div class="card"><h3>Activity, last 12 weeks</h3>${heatmap(p)}</div>
    </div>
    ${focus.length || due ? `<div class="focus"><h3>Practice next</h3>${due && mine ? `<p style="margin:4px 0"><a href="#practice" data-m="review"><b>${due} problem${due > 1 ? 's' : ''} due for review</b></a> <span class="small mute">spaced review of earlier mistakes</span></p>` : ''}${focus.map(f => `<p style="margin:4px 0"><a href="#practice" data-t="${esc(f.topic)}" data-s="${esc(f.sub)}">${esc(f.topic)} · ${esc(f.sub)}</a> <span class="small mute">${f.tried ? `${f.first} of ${f.tried} right first try` : 'not tried yet'}</span></p>`).join('')}</div>` : ''}
    <div class="card" style="margin-bottom:24px"><h3>Badges <span class="mute small" style="font-weight:400">${got.length} of ${BADGES.length}</span></h3>
      <div class="badges">${BADGES.map(b => `<div class="badge ${got.includes(b) ? 'got' : ''}"><i>${b[3]}</i><b>${esc(b[1])}</b><span>${esc(b[2])}</span></div>`).join('')}</div></div>
    ${missed.length ? `<div class="card" style="margin-bottom:24px"><h3>Recent mistakes</h3><div class="missed">${missed.map(([id, a]) => { const q = byId[id]; return `<div><span class="chip ${a.solved ? 'c1' : 'c3'}">${a.solved ? 'Solved later' : 'Not yet solved'}</span><p class="sol" style="margin:6px 0 2px">${q.x ? PT(q, q.q) : TX.auto(q.q.length > 140 ? q.q.slice(0, 137) + '…' : q.q)}</p><span class="small mute">${esc(q.topic)} · ${esc(q.sub)} · missed ${a.wrong}×</span>${mine ? ` · <a href="#practice" data-t="${esc(q.topic)}" data-s="${esc(q.sub)}" data-id="${id}" class="small">Retry</a>` : ''}</div>`; }).join('')}</div></div>` : ''}
    <div class="topics">${roll.map(r => `<div class="card tcard" style="--tc:${TCOL[r.topic]};--tc2:${TCOL2[r.topic]}"><div class="thead">${ring(pct(r.solved, r.total), 60)}<div><h3>${icon(r.topic)} ${esc(r.topic)}</h3><span class="small mute">${r.solved} of ${r.total} solved${avgSecs(p, q => q.topic === r.topic) ? ` · ${fmtTime(avgSecs(p, q => q.topic === r.topic))} avg` : ''}</span></div></div>
      ${r.subs.map(s => { const n = s.tried + s.aiN, f = s.first + s.aiFirst, lv = p.levels?.[A.key(s.topic, s.sub)];
        return bar(s.sub, f, n || 1, n ? `${pct(f, n)}% of ${n}${lv ? ' · level ' + lv : ''}` : 'not tried'); }).join('')}</div>`).join('')}</div>
    ${p.tests.length ? `<h3 style="margin-top:28px">Mock tests</h3><table class="stack"><thead><tr><th>Date</th><th>Score</th><th>Percent</th><th>Time</th></tr></thead><tbody>
      ${p.tests.slice().reverse().map(t => `<tr><td>${fmtDate(t.at)}</td><td>${t.score} / ${t.total}</td><td>${pct(t.score, t.total)}%</td><td>${fmtTime(t.secs)} of ${t.mins}:00</td></tr>`).join('')}</tbody></table>` : ''}
    <p class="small mute">Subtopic bars show the share answered right on the first try, counting bank and adaptive problems${TRACK === 'amc8' ? '. Level is the adaptive difficulty, 1 (AMC 8 #1 to #5) to 5 (#21 to #25).' : ' in the ' + esc(nameOf(TRACK)) + ' section. Level is the adaptive difficulty, from 1 to 5.'}</p>`;
}
function bindFocus(root) {
  root.querySelectorAll('a[data-t]').forEach(a => a.onclick = () => { S.mode = 'browse'; S.topic = a.dataset.t; S.sub = a.dataset.s; S.filter = 'all'; S.cur = a.dataset.id || null; S.picked = null; S.checked = false; });
  root.querySelectorAll('a[data-m]').forEach(a => a.onclick = () => { S.mode = a.dataset.m; S.cur = null; S.picked = null; S.checked = false; });
  root.querySelector('#goal')?.addEventListener('change', e => { ls.set('amc8.goal.' + (me?.id || ''), +e.target.value); render(); });
}
/* ---------- printable worksheets ---------- */
// A worksheet is a deterministic pick from the bank: the same set number always gives the same problems,
// so a teacher can hand out "Set 4821" and print the key later.
const WS_DEF = {topic: '', sub: '', n: 10, diff: 'mix', sol: true, flow: false, seed: 0};
function wsRand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function wsPick(W) {
  let pool = usable('sheet').filter(p => (!W.topic || p.topic === W.topic) && (!W.sub || p.sub === W.sub) && (W.diff === 'mix' || p.diff === +W.diff));
  const r = wsRand(W.seed || 1);
  pool = pool.map(p => [r(), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const pick = [];
  if (W.diff === 'mix') { // easy to hard, in roughly 4:5:1 proportions when the pool allows it
    const want = {1: Math.round(W.n * .4), 2: Math.round(W.n * .5), 3: W.n - Math.round(W.n * .4) - Math.round(W.n * .5)};
    [1, 2, 3].forEach(d => pick.push(...pool.filter(p => p.diff === d).slice(0, want[d])));
    pool.filter(p => !pick.includes(p)).forEach(p => { if (pick.length < W.n) pick.push(p); });
  } else pick.push(...pool.slice(0, W.n));
  return pick.sort((a, b) => a.diff - b.diff || a.id.localeCompare(b.id)).slice(0, W.n);
}
function wsTitle(W) { return W.sub || W.topic || 'Mixed review'; }
function wsDoc(W, list) {
  const L = 'ABCDE', today = new Date().toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
  const item = (p, i) => `<li><div class="q">${PT(p, p.q)}${figOf(p)}</div>${p.kind === 'proof' ? '<div class="room"></div>' : p.kind === 'number' ? '<div class="ch blankline">Answer:</div>' : `<div class="ch${p.cfig ? ' hasfig' : ''}">${p.choices.map((c, k) => `<span><b>(${L[k]})</b> ${chText(p, k)}</span>`).join('')}</div>`}</li>`;
  const key = list.every(p => p.kind === 'proof') ? '' : list.map((p, i) => `<div><b>${i + 1}</b>${p.kind === 'proof' ? 'proof' : p.kind ? p.ans : L[p.ans]}</div>`).join('');
  const sols = W.sol ? `<h2>Worked solutions</h2><ol class="sols">${list.map(p => `<li>${p.kind === 'proof' ? '' : `<span class="ans">${p.kind ? p.ans : L[p.ans]}</span> `}${PT(p, p.sol)}</li>`).join('')}</ol>` : '';
  const flows = W.flow ? `<h2>Flowchart solutions</h2><div class="flows">${list.map((p, i) => `<section><h3>${i + 1}</h3>${window.Flow.html(p, {pt: s => PT(p, s), ans: p.kind ? ansHTML(p) : `Answer: ${ansHTML(p)}`, hint: p.hint ? PT(p, p.hint) : ''})}</section>`).join('')}</div>` : '';
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(wsTitle(W))} worksheet</title><link rel="stylesheet" href="katex.css"><link rel="stylesheet" href="flow.css"><style>.flows{columns:2;column-gap:10mm}.flows section{break-inside:avoid;margin-bottom:8mm;font-size:9pt}.flows h3{font:700 11pt Arial,Helvetica,sans-serif;color:#1d2bd8;margin:0 0 4px}.katex{font-size:1.06em!important}.room{height:60mm;border:1px dashed #ccd;border-radius:6px;margin-top:8px}.blankline{border-bottom:1px solid #999;width:60mm}
  @page{margin:16mm 16mm 18mm}
  body{font:11.5pt/1.5 Georgia,"Times New Roman",serif;color:#111;margin:0;padding:24px;background:#fff}
  .top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2.5px solid #1d2bd8;padding-bottom:8px;margin-bottom:10px}
  .top .brand{font:700 10pt Arial,Helvetica,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#1d2bd8}
  .top .site{font:9.5pt Arial,Helvetica,sans-serif;color:#555}
  h1{font:700 20pt Arial,Helvetica,sans-serif;letter-spacing:-.01em;margin:6px 0 2px;color:#0a0e3d}
  .meta{font:9.5pt Arial,Helvetica,sans-serif;color:#555;margin-bottom:12px}
  .line{display:flex;gap:26px;font:10.5pt Arial,Helvetica,sans-serif;margin:14px 0 18px;flex-wrap:wrap}
  .line span{flex:1;min-width:160px;border-bottom:1px solid #999;padding-bottom:3px;white-space:nowrap}
  .rules{font-size:10pt;color:#333;background:#f3f4ff;border-left:4px solid #1d2bd8;padding:8px 12px;margin-bottom:18px}
  ol.probs{padding-left:0;margin:0;list-style:none;counter-reset:q}
  ol.probs li{counter-increment:q;display:grid;grid-template-columns:30px 1fr;gap:4px 10px;padding:12px 0;border-bottom:1px dashed #d8daf0;break-inside:avoid}
  ol.probs li::before{content:counter(q) ".";font:700 11.5pt Arial,Helvetica,sans-serif;color:#1d2bd8;grid-row:1/3}
  ol.probs .q{font-size:11.5pt}
  ol.probs .ch.hasfig{gap:8px 18px}ol.probs .ch.hasfig span{display:inline-flex;align-items:center;gap:6px}ol.probs .cfig svg{height:17mm;width:auto;color:#111}ol.probs .cfl{display:none}
  .disp{display:block;margin:6px 0}.para{display:block;height:7px}.pfig img{max-width:80mm;max-height:55mm}
  ol.probs .pfig{margin:8px 0 2px}ol.probs .pfig svg{max-width:62mm;max-height:42mm;width:auto;height:auto;color:#111}
  ol.probs .ch{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:6px;font-size:11pt}
  ol.probs .ch b{font-family:Arial,Helvetica,sans-serif;font-weight:700;margin-right:3px}
  .foot{margin-top:18px;font:8.5pt Arial,Helvetica,sans-serif;color:#777;text-align:center}
  .key{break-before:page;padding-top:8px}
  h2{font:700 16pt Arial,Helvetica,sans-serif;margin:10px 0 10px;color:#0a0e3d;border-bottom:2px solid #ffc93c;padding-bottom:4px}
  .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:18px}
  .grid div{border:1px solid #ccd;border-radius:8px;padding:6px 10px;font:700 12pt Arial,Helvetica,sans-serif;display:flex;justify-content:space-between}
  .grid b{color:#1d2bd8;font-weight:700}
  ol.sols{padding-left:26px}ol.sols li{margin-bottom:9px;break-inside:avoid;font-size:10.5pt}ol.sols .ans{display:inline-block;font:700 9.5pt Arial,Helvetica,sans-serif;background:#1d2bd8;color:#fff;border-radius:6px;padding:1px 7px;margin-right:6px}
  </style></head><body>
  <div class="top"><div><div class="brand">${esc(nameOf(TRACK))} practice · Subarna Ghosh</div><h1>${esc(wsTitle(W))}</h1><div class="meta">${list.length} problem${list.length === 1 ? '' : 's'}${W.sub ? ` · ${esc(W.topic || list[0]?.topic || '')}` : W.topic ? ' · one topic' : ' · all topics'} · ${W.diff === 'mix' ? 'warm-up to challenge' : DIFF[W.diff][0]} · Set ${W.seed}</div></div><div class="site">www.subarnaghosh.com<br>${today}</div></div>
  <div class="line"><span>Name:</span><span>Date:</span><span>Score: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / ${list.length}</span></div>
  <div class="rules">${SECT[TRACK].sheet}</div>
  <ol class="probs">${list.map(item).join('')}</ol>
  <div class="foot">${TRACK === 'amc8' ? 'Original problems written in the AMC 8 style for www.subarnaghosh.com. The AMC 8 is a competition of the Mathematical Association of America, which does not endorse this site.' : `Practice problems for the ${esc(nameOf(TRACK))} section of www.subarnaghosh.com. No contest organisation endorses this site.`}</div>
  <div class="key">${key ? `<h2>Answer key · Set ${W.seed}</h2><div class="grid">${key}</div>` : ''}${sols}${flows}</div>
  </body></html>`;
}
function renderFreeSheet() {
  const list = freePick('sheet', SECT[TRACK].proof ? FREE.proofSheet : FREE.sheet, 'sheet'), W = {...WS_DEF, n: list.length, seed: 'F1'};
  app.innerHTML = `<section class="rise">
    <div class="pagehead"><div><span class="kicker">Worksheets</span><h2>Your free worksheet</h2><p class="mute">${list.length} problems from easy to hard. The answer key and worked solutions start on a new page. Print it as often as you like.</p></div></div>
    <div class="card wsform"><div class="row wsrow" style="margin:0"><button class="pri" id="wsprint">Print or save as PDF</button><span class="mute small">Choosing topics, levels and new sets is part of Premium. <a href="#adaptive">See what Premium adds</a></span></div></div>
    <div class="sheetwrap"><iframe id="wsframe" title="Worksheet preview" sandbox="allow-same-origin allow-modals"></iframe></div></section>`;
  const fr = $('#wsframe'); fr.srcdoc = wsDoc(W, list);
  fr.onload = () => { try { fr.style.height = Math.min(1400, fr.contentDocument.body.scrollHeight + 40) + 'px'; } catch {} };
  $('#wsprint').onclick = () => { const w = fr.contentWindow; if (w) { w.focus(); w.print(); } };
}
function renderSheets() {
  if (isFree()) return renderFreeSheet();
  const W = S.ws || (S.ws = {...WS_DEF, n: SECT[TRACK].proof ? 3 : 10, seed: 1000 + Math.floor(Math.random() * 9000)});
  const all = usable('sheet'), menu = subsIn(TRACK, all), topics = [...new Set(menu.map(x => x.topic))];
  const list = wsPick(W), subs = menu.filter(x => x.topic === W.topic).map(x => x.sub);
  const opt = (v, l, cur) => `<option value="${esc(v)}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(l)}</option>`;
  const poolN = all.filter(p => (!W.topic || p.topic === W.topic) && (!W.sub || p.sub === W.sub) && (W.diff === 'mix' || p.diff === +W.diff)).length;
  app.innerHTML = `<section class="rise">
    <div class="pagehead"><div><span class="kicker">Worksheets</span><h2>Print a worksheet</h2><p class="mute">Pick a topic or one subtopic, choose how many problems, and print it or save it as a PDF. The answer key and worked solutions start on a new page, so you can hand out the first pages and keep the rest.</p></div></div>
    <div class="card wsform">
      <div class="grid4">
        <label>Topic<select id="wst">${opt('', 'All topics', W.topic)}${topics.map(t => opt(t, t, W.topic)).join('')}</select></label>
        <label>Subtopic<select id="wss" ${W.topic ? '' : 'disabled'}>${opt('', W.topic ? 'All subtopics in ' + W.topic : 'Choose a topic first', W.sub)}${subs.map(x => opt(x, x, W.sub)).join('')}</select></label>
        <label>Problems<select id="wsn">${(SECT[TRACK].proof ? [1, 3, 5, 10] : [5, 10, 15, 20, 25]).map(n => opt(n, n + (n === 1 ? ' problem' : ' problems'), W.n)).join('')}</select></label>
        <label>Difficulty<select id="wsd">${opt('mix', 'Mixed, easy to hard', W.diff)}${[1, 2, 3].map(d => opt(d, DIFF[d][0], W.diff)).join('')}</select></label>
      </div>
      <div class="row wsrow">
        <label class="ck"><input type="checkbox" id="wsol" ${W.sol ? 'checked' : ''}> Include worked solutions after the answer key</label>
        <label class="ck"><input type="checkbox" id="wflow" ${W.flow ? 'checked' : ''}> Include flowchart solutions</label>
        <span class="mute small">Set <b>${W.seed}</b> · ${poolN} problem${poolN === 1 ? ' matches' : 's match'}${poolN < W.n ? ` (only ${poolN} available, pick a wider range)` : ''}</span>
        <span style="flex:1"></span>
        <button class="ghost" id="wsnew">New set</button>
        <button class="pri" id="wsprint" ${list.length ? '' : 'disabled'}>Print or save as PDF</button>
      </div>
    </div>
    <div class="sheetwrap"><iframe id="wsframe" title="Worksheet preview" sandbox="allow-same-origin allow-modals"></iframe></div>
  </section>`;
  const fr = $('#wsframe'); fr.srcdoc = list.length ? wsDoc(W, list) : '<p style="font:16px Arial;padding:30px;color:#666">No problems match this choice yet.</p>';
  fr.onload = () => { try { fr.style.height = Math.min(1400, fr.contentDocument.body.scrollHeight + 40) + 'px'; } catch {} };
  const set = (k, v) => { W[k] = v; if (k === 'topic') W.sub = ''; renderSheets(); };
  $('#wst').onchange = e => set('topic', e.target.value);
  $('#wss').onchange = e => set('sub', e.target.value);
  $('#wsn').onchange = e => set('n', +e.target.value);
  $('#wsd').onchange = e => set('diff', e.target.value);
  $('#wsol').onchange = e => set('sol', e.target.checked);
  $('#wflow').onchange = e => set('flow', e.target.checked);
  $('#wsnew').onclick = () => set('seed', 1000 + Math.floor(Math.random() * 9000));
  $('#wsprint').onclick = () => { const w = fr.contentWindow; if (!w) return; w.focus(); w.print(); };
}

function renderProgress() {
  app.innerHTML = `<div class="pagehead"><div><span class="kicker">Progress</span><h2>${esc(me.name)}'s progress</h2></div><div class="row" style="margin:0"><button id="pcard">Download progress card</button><button id="print">Print report</button></div></div>${progressHTML(prog, me.name, true)}`;
  bindFocus(app);
  $('#print').onclick = () => print();
  $('#pcard').onclick = () => progressCard(me.name, prog);
}

let reqN = 0;
const adminTabs = on => `<div class="admtabs">${[['students', 'Students'], ['classes', 'Classrooms'], ['calendar', 'Calendar'], ['boards', 'Boards'], ['requests', 'Requests'], ['bank', 'All problems'], ['problems', 'Write problems']].map(([h, l]) => `<a href="#${h}" class="${on === h ? 'on' : ''}">${l}${h === 'requests' ? `<i class="reqn"${reqN ? '' : ' hidden'}>${reqN}</i>` : ''}</a>`).join('')}</div>`;
// Admin > All problems and Admin > Write problems are both in writer.js.
const writerCtx = view => ({app, store, tabs: adminTabs(view), TRACKS, SECT, nameOf, colorOf, okTrack, loadBank, fromRow, testable, figOf, PT, chText, ansHTML, flowOf, ls, every: k => [...everyOf(k), ...readySet(k)], editId, adOnly, loadAll: k => Promise.all([loadBank(k), loadReady(k)]),
  prefix: Object.fromEntries(Object.entries(PREFIX).map(([a, b]) => [b, a])),
  subs: k => subsIn(k, everyOf(k)),
  style: t => { styleTopic(t, 0); return `--tc:${tcol(t)};--tc2:${TCOL2[t]}`; }, chip, isOn: () => S.view === view && !S.pub,
  loadBanks: () => Promise.all([...TRACKS.map(loadBank), loadReady('amc8')]),
  setMine: rows => { TRACKS.forEach(k => { MINE[k] = rows.filter(r => r.track === k); MINEAT[k] = Date.now(); }); MINEV++; },
  changed: k => { MINEAT[k] = 0; return loadMine(k, true); }});
function renderWriter() { const start = S.wsec || ''; S.wsec = ''; window.Writer.render({...writerCtx('problems'), start}); }
// "Edit this problem" on a practice card, for teachers.
document.addEventListener('click', e => { const b = e.target.closest?.('[data-editp]'); const p = b && me?.teacher && getP(b.dataset.editp); if (p) window.Writer.edit(writerCtx('problems'), p, TRACK, S.view === 'adaptive' ? '#adaptive' : '#practice'); });
function renderBank() { const start = S.bsec || ''; S.bsec = ''; window.Writer.library({...writerCtx('bank'), start}); }
// Classrooms are in classroom.js. Without a database they show an example, kept in this browser.
const room = () => store && me && (store.room ||= window.Classroom.example(ls, () => TRACK || okTrack(me.track)));
function roomCtx(view) {
  const R = room(), pupil = !R.live && (R.asStudent || !me.teacher); if (pupil) R.asStudent = true;
  return {app, room: R, me: pupil ? {...R.example(), teacher: false} : me, tabs: adminTabs(view), password: !!store.setPassword, setPlan: (id, v) => R.setPlan ? R.setPlan(id, v) : store.setPlan(id, v), TRACKS, nameOf, colorOf, demoSwitch: !R.live && me.teacher, badge: classBadge, isOn: () => S.view === view && !S.pub};
}
function renderRoom() { const X = roomCtx('classroom'); window.Classroom.open({...X, pane: S.pane}, {id: X.me.id, name: X.me.name, track: TRACK}); S.pane = ''; }
// The calendar, the profile and the list of boards are in calendar.js, the whiteboard itself is in board.js.
function calCtx(view) {
  const X = roomCtx(view);
  return {...X, note: window.Classroom.demoNote(X), ask: window.Classroom.ask, fileBtn: window.Classroom.fileBtn, again: () => render(), setZone: async z => { await store.setZone?.(z); if (!store.setZone) ls.set('amc8.zone', z); me.zone = z; }};
}
function renderBoard() {
  const X = calCtx('board'), own = S.bid.startsWith('b-'); app.innerHTML = '';
  window.Board.open({room: X.room, me: X.me, back: S.back || '#home', when: t => window.Cal.when(t, window.Cal.zoneOf(X.me), true), ...(own ? {id: S.bid.slice(2)} : {item: S.bid})}); if (window.Board.current) window.Board.current.key = S.bid;
}
// The form for a question or special request, and Admin > Requests, are in request.js.
const askStore = () => store.requests ? store : (store.asks ||= window.Ask.example(ls, () => me, () => TRACK || okTrack(me?.track)));
const askCtx = view => ({app, me: me && !me.teacher ? me : me && {teacher: true}, store: askStore(), tabs: adminTabs(view), TRACKS, nameOf, colorOf, ask: window.Classroom.ask, isOn: () => S.view === view && !S.pub, badge: reqBadge});
function reqBadge(n) { reqN = n > 99 ? '99+' : n; document.querySelectorAll('.reqn').forEach(el => { el.textContent = reqN; el.hidden = !n; el.setAttribute('aria-label', n + ' to answer'); }); }
function renderRooms() { window.Classroom.list(roomCtx('classes'), S.cid); }
// The menu on the side is a drawer on phones and on a tablet held upright.
const drawer = on => { document.body.classList.toggle('menuon', on); $('#menu').setAttribute('aria-expanded', on); if (on) $('#nav a.on, #nav a')?.focus({preventScroll: true}); };
$('#menu').onclick = () => drawer(!document.body.classList.contains('menuon'));
$('#shade').onclick = () => drawer(false);
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) drawer(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menuon')) { drawer(false); $('#menu').focus(); } });
document.addEventListener('click', e => { if (!e.target.closest?.('[data-demo]') || !me) return; const R = room(); R.asStudent = !R.asStudent; const to = /^(calendar|boards|profile)$/.test(S.view) ? S.view : R.asStudent ? 'classroom' : 'classes'; if (hashNow() === to) setView(to); else location.hash = '#' + to; classBadge(); });
// The number of unread messages, beside "Classroom" in the menu.
async function classBadge() {
  if (me?.teacher && store) askStore().waiting().then(reqBadge, () => reqBadge(0)); else reqBadge(0);
  const el = $('#navRoom'); if (!me || !store) { el.hidden = true; return; }
  try { const R = room(); if (!R.live) roomCtx(''); const n = await R.unread(); el.textContent = n > 99 ? '99+' : n; el.hidden = !n; el.setAttribute('aria-label', n + ' unread'); } catch { el.hidden = true; }
}
setInterval(() => { if (me && !document.hidden) classBadge(); }, 60000);
async function renderStudents() {
  const head = adminTabs('students') + `<div class="pagehead"><div><span class="kicker">Admin</span><h2>Your students, section by section</h2></div></div>`;
  app.innerHTML = head + '<div class="skel"><i></i><i></i><i style="height:220px"></i></div>';
  let list = S.studentsCache; S.studentsCache = null;
  if (!list) { try { list = await store.students(); } catch (e) { app.innerHTML = head + `<p class="fb bad plain">Could not load students: ${esc(e.message || e)}</p>`; return; } }
  if (S.view !== 'students' || S.pub) return;
  list.forEach(r => { r.track = okTrack(r.track); });
  const sec = S.sec = S.sec === 'all' || SECT[S.sec] ? S.sec : 'all', all = list;
  if (sec !== 'all') { try { await loadSection(sec); } catch {} useTrack(sec); if (S.view !== 'students' || S.pub) return; }
  const active = r => Math.max(0, ...Object.values(r.prog.answers).map(a => a.at || 0), ...r.prog.tests.map(t => t.at)), week = Date.now() - 7 * 864e5;
  const tabs = `<div class="secs" role="tablist" aria-label="Sections">${['all', ...TRACKS].map(k => { const m = k === 'all' ? all : all.filter(r => r.track === k), w = m.filter(r => active(r) > week).length; return `<button role="tab" data-sec="${k}" aria-selected="${k === sec}" class="${k === sec ? 'on' : ''} ${m.length ? '' : 'none'}" style="--c:${k === 'all' ? '#0a0e3d' : colorOf(k)[0]};--c2:${k === 'all' ? '#2c3480' : colorOf(k)[1]}"><b>${k === 'all' ? 'Everyone' : esc(nameOf(k))}</b><i>${m.length}</i><span>${m.length ? `${w} active this week` : 'no students yet'}</span></button>`; }).join('')}</div>`;
  const wire = () => {
    app.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => { S.sec = b.dataset.sec; S.open = null; S.studentsCache = all; renderStudents(); });
    app.querySelectorAll('select[data-move]').forEach(el => { el.onclick = e => e.stopPropagation(); el.onchange = async () => {
      const r = all.find(x => x.id === el.dataset.move), to = el.value; el.disabled = true;
      try { await store.setTrack(r.id, to); r.track = to; S.note = `${r.name} is now in the ${nameOf(to)} section. They will see it the next time they open the site.`; }
      catch (e) { S.note = `Could not move ${r.name}. Please try again.`; }
      S.studentsCache = all; renderStudents();
    }; });
  };
  const mover = r => store.setTrack ? `<select class="mv" data-move="${esc(r.id)}" aria-label="Section for ${esc(r.name)}">${TRACKS.map(k => `<option value="${k}" ${k === r.track ? 'selected' : ''}>${esc(nameOf(k))}</option>`).join('')}</select>` : `<span class="tag" style="--c:${colorOf(r.track)[0]}">${esc(nameOf(r.track))}</span>`;
  const note = S.note ? `<p class="fb ok plain" role="status">${esc(S.note)}</p>` : ''; S.note = '';
  if (sec === 'all') {
    const recent = all.map(r => ({r, at: active(r), solved: Object.values(r.prog.answers).filter(a => a.solved).length})).sort((a, b) => b.at - a.at);
    app.innerHTML = head + tabs + note + `<div class="card tablecard"><table class="stack"><thead><tr><th>Student</th><th>Section</th><th>Solved</th><th>Tests</th><th>Last active</th></tr></thead><tbody>
      ${recent.map(({r, at, solved}) => `<tr class="click" data-go="${esc(r.track)}" data-id="${esc(r.id)}" tabindex="0" style="--c:${colorOf(r.track)[0]}"><td class="who"><b>${esc(r.name)}</b></td><td>${mover(r)}</td><td>${solved}</td><td>${r.prog.tests.length}</td><td class="small">${at ? fmtDate(at) : '–'}</td></tr>`).join('') || '<tr><td colspan="5" class="mute">No students yet. Students appear here after they create an account.</td></tr>'}</tbody></table></div>
      <p class="small mute">Each student belongs to the section they signed up in, and sees only that section. Tap a student to open their section and full progress.${store.setTrack ? ' To move someone, choose another section in the list. Their earlier answers are kept.' : ''}</p>`;
    wire();
    app.querySelectorAll('tr[data-go]').forEach(tr => { const go = () => { S.sec = tr.dataset.go; S.open = tr.dataset.id; S.scrollOpen = true; S.studentsCache = all; renderStudents(); }; tr.onclick = e => { if (!e.target.closest('select')) go(); }; tr.onkeydown = e => { if (e.key === 'Enter' && e.target === tr) go(); }; });
    return;
  }
  const rows = list.filter(s => s.track === sec).map(s => ({...s, prog: view(s.prog)})).map(s => ({...s, st: statsOf(s.prog), last: s.prog.tests?.at(-1), roll: null}));
  rows.forEach(r => { r.roll = topicRoll(r.st.subs); r.active = Math.max(0, ...Object.values(r.prog.answers).map(a => a.at || 0), ...r.prog.tests.map(t => t.at)); r.weak = r.st.subs.filter(s => s.tried + s.aiN >= 2).sort((a, b) => (a.first + a.aiFirst) / (a.tried + a.aiN) - (b.first + b.aiFirst) / (b.tried + b.aiN)).slice(0, 2).map(s => s.sub); });
  const prem = !!store.setPremium;
  const nPrem = rows.filter(r => r.premium).length;
  const KEY = {name: r => r.name.toLowerCase(), solved: r => r.st.solved, acc: r => r.st.tried ? r.st.first / r.st.tried : -1, tests: r => r.prog.tests.length, last: r => r.last?.at || 0, active: r => r.active};
  if (S.sortK && KEY[S.sortK]) rows.sort((a, b) => { const x = KEY[S.sortK](a), y = KEY[S.sortK](b); return (x > y ? 1 : x < y ? -1 : 0) * (S.sortD || 1); });
  const th = (k, l) => `<th data-k="${k}" class="sortable ${S.sortK === k ? 'on' : ''}" title="Sort">${l}${S.sortK === k ? (S.sortD === -1 ? ' ↓' : ' ↑') : ''}</th>`;
  // Class-wide view: first-try accuracy per topic per student, and the subtopics the class finds hardest.
  const acc = r => r.tried ? pct(r.first, r.tried) : null;
  const heat = v => v == null ? '' : `style="background:color-mix(in srgb,${v >= 70 ? 'var(--ok)' : v >= 40 ? 'var(--acc2)' : 'var(--coral)'} ${18 + Math.round(v * .5)}%,var(--paper))"`;
  const classSubs = {};
  for (const r of rows) for (const s of r.st.subs) { const k = s.topic + '|' + s.sub; classSubs[k] ??= {topic: s.topic, sub: s.sub, n: 0, f: 0}; classSubs[k].n += s.tried + s.aiN; classSubs[k].f += s.first + s.aiFirst; }
  const hardest = Object.values(classSubs).filter(s => s.n >= 3).sort((a, b) => a.f / a.n - b.f / b.n).slice(0, 6);
  const csv = () => {
    const esc2 = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const lines = [['Student', 'Solved', 'Tried', 'First-try %', 'Tests', 'Best test %', 'Last test', 'Last active', 'Weakest subtopics', ...TOPICS.map(t => t + ' %')]];
    for (const r of rows) lines.push([r.name, r.st.solved, r.st.tried, acc(r.st) ?? '', r.prog.tests.length, r.prog.tests.length ? Math.max(...r.prog.tests.map(t => pct(t.score, t.total))) : '', r.last ? `${r.last.score}/${r.last.total}` : '', r.active ? new Date(r.active).toISOString().slice(0, 10) : '', r.weak.join('; '), ...r.roll.map(x => acc(x) ?? '')]);
    const blob = new Blob([lines.map(l => l.map(esc2).join(',')).join('\n')], {type: 'text/csv'});
    const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(blob), download: `${sec}-students.csv`}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  app.innerHTML = head + tabs + note + `<div class="sechead" style="--c:${colorOf(sec)[0]};--c2:${colorOf(sec)[1]}"><div><h3>${esc(nameOf(sec))} section</h3><p>${PROBS.length} ${SECT[sec].proof ? 'proof problems' : 'practice problems'} in ${TOPICS.length} areas${(n => n ? `, and ${n} of them written by teachers` : '')((MINE[sec] || []).filter(r => r.own && !adOnly(r)).length)}${onlyN(sec) > 0 ? `, plus ${onlyN(sec).toLocaleString('en-US')} only for Adaptive` : ''}. Only students in this section see them.</p></div><span class="row" style="margin:0"><a href="#bank" id="seeall">See and edit all problems</a><a href="#problems" id="addto">Add a problem to ${esc(nameOf(sec))}</a><a href="#home" data-open="${sec}">See it as a student</a></span></div><div class="stats">
      <div class="stat hi"><div class="v">${rows.length}</div><div class="l">student${rows.length === 1 ? '' : 's'} in ${esc(nameOf(sec))}</div></div>
      ${prem ? `<div class="stat"><div class="v">${nPrem}</div><div class="l">premium</div></div>` : ''}
      <div class="stat"><div class="v">${rows.reduce((a, r) => a + (r.prog.tests?.length || 0), 0)}</div><div class="l">mock tests taken</div></div>
    </div>
    <div class="row" style="margin:0 0 16px"><button id="csv">Download CSV</button><span class="small mute">Tap a student for their full progress page.</span></div>
    <div class="card tablecard"><table class="stack"><thead><tr>${th('name', 'Student')}${th('solved', 'Solved')}${th('acc', 'First-try accuracy')}${th('tests', 'Tests')}${th('last', 'Last test')}<th>Weakest</th>${th('active', 'Last active')}${prem ? '<th>Premium</th>' : ''}<th>Section</th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr class="click" data-i="${i}" tabindex="0"><td><b>${esc(r.name)}</b></td><td>${r.st.solved} / ${r.st.total}</td><td>${r.st.tried ? pct(r.st.first, r.st.tried) + '%' : '–'}</td><td>${r.prog.tests?.length || 0}</td><td>${r.last ? `${r.last.score}/${r.last.total} on ${fmtDate(r.last.at)}` : '–'}</td><td class="small">${r.weak.map(esc).join(', ') || '–'}</td><td class="small">${r.active ? fmtDate(r.active) : '–'}</td>${prem ? `<td><button class="tog ${r.premium ? 'on' : ''}" data-p="${i}" aria-pressed="${!!r.premium}">${r.premium ? 'Premium' : 'Free'}</button></td>` : ''}<td>${mover(r)}</td></tr>`).join('') || `<tr><td colspan="${prem ? 9 : 8}" class="mute">No students in this section yet. They appear here when they create an account on the ${esc(nameOf(sec))} page.</td></tr>`}
    </tbody></table></div>
    ${prem ? `<p class="small mute">Tap Free or Premium to switch a student after they pay. A free student has ${FREE.problems} practice problems, 1 full mock test and 1 worksheet. Premium opens everything in their section, with the Adaptive tab.</p>` : ''}
    ${rows.length ? `<div class="two" style="margin-top:24px;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)">
      <div class="card tablecard" style="overflow-x:auto"><h3 style="margin:14px 0 6px">Class heatmap</h3><p class="small mute" style="margin:0 0 8px">First-try accuracy by topic. Green is 70% or more, blue 40 to 69%, coral below 40%.</p>
        <table class="heat"><thead><tr><th>Student</th>${TOPICS.map(t => `<th>${esc(t)}</th>`).join('')}</tr></thead><tbody>
        ${rows.map(r => `<tr><td><b>${esc(r.name)}</b></td>${r.roll.map(x => `<td ${heat(acc(x))}>${acc(x) == null ? '<span class="mute">–</span>' : acc(x) + '%'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="card"><h3>Hardest subtopics for the class</h3>${hardest.length ? hardest.map(s => bar(s.topic + ' · ' + s.sub, s.f, s.n, `${pct(s.f, s.n)}% of ${s.n}`)).join('') : '<p class="mute" style="margin:0">Shows once the class has answered a few problems in a subtopic.</p>'}<p class="small mute" style="margin:10px 0 0">Good candidates for the next lesson.</p></div>
    </div>` : ''}
    <div id="detail" style="margin-top:28px"></div>`;
  wire(); $('#csv').onclick = csv; $('#addto').onclick = () => { S.wsec = sec; }; $('#seeall').onclick = () => { S.bsec = sec; };
  app.querySelectorAll('th[data-k]').forEach(th => th.onclick = () => { const k = th.dataset.k; S.sortK = S.sortK === k ? k : k; S.sortD = S.sortK === k && S.sortD === 1 ? -1 : 1; S.sortK = k; S.studentsCache = all; renderStudents(); });
  const show = i => { const r = rows[i]; S.open = r.id; $('#detail').innerHTML = `<h2 style="font-size:30px">${esc(r.name)}</h2>${progressHTML(r.prog)}`; $('#detail').scrollIntoView({behavior: 'smooth'}); };
  app.querySelectorAll('tr.click').forEach(tr => { tr.onclick = e => { if (!e.target.closest('.tog, select')) show(+tr.dataset.i); }; tr.onkeydown = e => e.key === 'Enter' && e.target === tr && show(+tr.dataset.i); });
  app.querySelectorAll('.tog').forEach(b => b.onclick = async () => {
    const r = rows[+b.dataset.p];
    b.disabled = true;
    try { await store.setPremium(r.id, !r.premium); r.premium = !r.premium; b.classList.toggle('on', r.premium); b.textContent = r.premium ? 'Premium' : 'Free'; b.setAttribute('aria-pressed', r.premium); }
    catch (e) { b.textContent = 'Could not save'; }
    b.disabled = false;
  });
  const o = rows.findIndex(r => r.id === S.open); if (o >= 0) { const r = rows[o]; $('#detail').innerHTML = `<h2 style="font-size:30px">${esc(r.name)}</h2>${progressHTML(r.prog)}`; if (S.scrollOpen) { S.scrollOpen = false; $('#detail').scrollIntoView(); } }
}

/* ---------- boot ---------- */
function renderWho() {
  $('#who').innerHTML = me ? `<a class="av" href="#profile" aria-label="My profile" title="My profile">${esc((me.name || '?').trim().charAt(0).toUpperCase())}</a><span class="nm">${esc(me.name)}</span>${store.mode === 'claude' ? '' : '<button id="out">Sign out</button>'}` : '';
  $('#out')?.addEventListener('click', async () => { await store.signOut(); me = null; prog = blank(); for (const k in MINE) { delete MINE[k]; delete MINEAT[k]; } MINEV++; S.test = null; S.result = null; S.cur = null; S.picked = null; S.checked = false; S.ws = null; S.sec = 'all'; classBadge(); renderWho(); $('#navStudents').hidden = true; app.innerHTML = ''; if (isPublic(hashNow())) render(); else location.hash = '#front'; });
  $('#navStudents').hidden = !me?.teacher; $('#navAsk').hidden = !!me?.teacher;
}
async function afterLogin() {
  try { prog = await store.load(); } catch (e) { console.warn(e); prog = blank(); }
  S.track = okTrack(me.teacher ? ls.get('amc8.teachTrack') || me.track : me.track);
  try { await loadSection(S.track); } catch (e) { console.warn(e); }
  renderWho(); classBadge();
  // Saved boards are emailed by the website, so the database has to know its address.
  if (me.teacher && store.mode === 'supabase' && location.protocol === 'https:' && !/vercel\.app$/.test(location.host)) store.site?.(location.origin);
  const h = hashNow();
  // Signing in from any contest page opens the student's own section.
  if (booted && isPublic(h)) { location.hash = '#home'; return; }
  app.innerHTML = ''; route();
}
let booted = false;
function snap() { try { window.claude?.hot?.snapshot(() => S); } catch {} }

async function boot(saved) {
  if (saved && saved.view) Object.assign(S, saved);
  const cfg = window.APP_CONFIG || {}, from = location.href, reset = /[#&]type=recovery\b/.test(from), dead = /[?#&]error_code=/.test(from);
  try {
    if (cfg.supabaseUrl && cfg.supabaseAnonKey) store = await supaStore(cfg);
    else if (window.claude?.use) store = await claudeStore();
  } catch (e) { console.warn('storage fallback', e); store = null; }
  store ||= localStore();
  // Coming back from the confirmation email: open the student's own section.
  const mailed = /access_token=|[?&]code=/.test(from);
  me = await store.init();
  if (mailed && me) { S.mailed = reset ? 1 : 0; history.replaceState(null, '', location.pathname + (reset ? '#password' : '#home')); }
  // A link that has expired or was used before.
  else if (dead) { window.Account.expired(); history.replaceState(null, '', location.pathname + (me ? '#home' : '#forgot')); }
  if (me) await afterLogin(); else { renderWho(); render(); }
  booted = true;
}
addEventListener('hashchange', route);
// A student who closes the flowchart on a problem card finds it closed on the next one.
document.addEventListener('toggle', e => { if (e.target.matches?.('.flowbox.main')) ls.set('amc8.flow', e.target.open ? 'open' : 'closed'); }, true);
// Links and buttons that open a section (teachers may open any, students only their own).
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-open]'); if (!b || !me) return;
  e.preventDefault(); await openTrack(b.dataset.open);
  const v = b.closest('#teachbar') ? S.view : 'home';
  if (hashNow() === v) setView(v); else location.hash = '#' + v;
});
// Clicking a link to the section you are already on should still scroll there.
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash && window.Front.has(hashNow())) { e.preventDefault(); route(); } });
addEventListener('keydown', e => {
  if (!me || S.pub || e.metaKey || e.ctrlKey || e.altKey || /input|select|textarea/i.test(e.target.tagName)) return;
  const k = e.key.toUpperCase();
  if ((S.view === 'practice' || S.view === 'adaptive') && !e.target.closest('button, a, summary') || (S.view === 'practice' || S.view === 'adaptive') && k !== 'ENTER') {
    if (LET.includes(k) && k.length === 1 && !S.checked) { app.querySelector(`.choices button[data-i="${LET.indexOf(k)}"]`)?.click(); e.preventDefault(); }
    else if (e.key === 'Enter') { ($('#check') || $('#next'))?.click(); e.preventDefault(); }
  } else if (S.view === 'test' && S.test) {
    if (LET.includes(k) && k.length === 1) { app.querySelector(`.choices button[data-c="${LET.indexOf(k)}"]`)?.click(); e.preventDefault(); }
    else if (k === 'F') { $('#tflag')?.click(); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { $('#tnext')?.click(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { $('#tprev')?.click(); e.preventDefault(); }
  }
});
$('#yr').textContent = new Date().getFullYear();
document.querySelector('footer').insertAdjacentHTML('beforeend', pascalSVG());
startCountdown();
// Spotlight that follows the pointer over cards, and a thin reading-progress line.
addEventListener('pointermove', e => {
  const g = $('#glow'); if (g) { g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; g.classList.add('on'); }
  const hero = e.target.closest?.('.hero'); if (hero) { const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; hero.style.setProperty('--px', x.toFixed(3)); hero.style.setProperty('--py', y.toFixed(3)); }
  const el = e.target.closest?.('.feat, .go a, .mode, .topicgrid div, .stat, .daily, .rings a'); if (el) { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); el.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); el.style.setProperty('--ry', ((e.clientY - r.top) / r.height - .5).toFixed(3)); } }, {passive: true});
addEventListener('pointermove', e => { const b = e.target.closest?.('button.pri, .cta .pri'); if (!b || matchMedia('(hover:none)').matches) return; const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 10}px ${((e.clientY - r.top) / r.height - .5) * 8}px`; }, {passive: true});
addEventListener('pointerdown', e => { const b = e.target.closest?.('button, .choices button, .mode'); if (!b || b.disabled) return; const r = b.getBoundingClientRect(), i = document.createElement('i'); i.className = 'rip'; i.style.left = (e.clientX - r.left) + 'px'; i.style.top = (e.clientY - r.top) + 'px'; b.append(i); setTimeout(() => i.remove(), 650); }, {passive: true});
addEventListener('pointerout', e => { const b = e.target.closest?.('button.pri, .cta .pri'); if (b && !b.contains(e.relatedTarget)) b.style.translate = ''; const el = e.target.closest?.('.feat, .go a, .topicgrid div, .stat, .daily'); if (el && !el.contains(e.relatedTarget)) { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); } }, {passive: true});
// Opening curtain: the logo draws itself once per visit, then the page slides up from under it.
(function intro() {
  if (sessionStorage.getItem('amc8.intro') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  sessionStorage.setItem('amc8.intro', '1');
  const d = document.createElement('div'); d.id = 'intro'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = `<svg viewBox="0 0 32 32" width="120" height="120"><circle cx="16" cy="16" r="10" fill="none" stroke="#fff" stroke-width="1.8" class="i1"/><path d="M16 6 L24.7 21 H7.3 Z" fill="none" stroke="#ff6b4a" stroke-width="1.8" stroke-linejoin="round" class="i2"/><circle cx="16" cy="16" r="2" fill="#ffc93c" class="i3"/></svg><span>Subarna Ghosh · Mathematics</span>`;
  document.body.prepend(d);
  setTimeout(() => d.classList.add('out'), 1250); setTimeout(() => d.remove(), 2000);
})();
addEventListener('scroll', () => { const h = document.documentElement, k = h.scrollHeight - h.innerHeight > 0 ? h.scrollTop / (h.scrollHeight - innerHeight) : 0; $('#sp').style.width = (k * 100) + '%'; $('#top').hidden = h.scrollTop < 600; }, {passive: true});
$('#top').onclick = () => scrollTo({top: 0, behavior: 'smooth'});
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {} }
const soundBtn = $('#sound');
const paintSound = () => { soundBtn.classList.toggle('on', soundOn()); soundBtn.setAttribute('aria-pressed', soundOn()); soundBtn.title = soundOn() ? 'Sounds on' : 'Sounds off'; };
paintSound();
soundBtn.onclick = () => { ls.set('amc8.sound', !soundOn()); paintSound(); if (soundOn()) ding(); };
$('#theme').onclick = e => {
  const root = document.documentElement;
  const apply = () => { const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; root.dataset.theme = dark ? 'light' : 'dark'; ls.set('amc8.theme', root.dataset.theme); };
  if (!document.startViewTransition || reduced()) return apply();
  // The new theme spreads out from the button as a growing circle.
  const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('vt-theme');
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => root.animate({clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`]}, {duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)'})).catch(() => {});
  vt.finished.finally(() => root.classList.remove('vt-theme'));
};
const h = window.claude?.hot;
h?.ready ? h.ready(d => boot(d)) : boot(h?.data);
}
