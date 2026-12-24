// The whiteboard: several pages, drawn on by the teacher and the student at the same time.
// Each class of the calendar has its own board. A student can use it from 5 minutes before the class until 5 minutes after
// it; the database checks this for every line (supabase/calendar-board-6.0.sql). Teachers can always open it.
// Everything drawn goes through room.board.sync(), which is called about once a second. When Supabase Realtime is reachable,
// the pen is also shown while it is still moving. 24 hours after the class the database saves the board and empties it.
window.Board = (() => {
const W = 1600, H = 1000, MAXP = 30;
const INK = [['Black', '#12143a'], ['Blue', '#1d2bd8'], ['Red', '#d42619'], ['Green', '#087a45'], ['Orange', '#ed7700'], ['Purple', '#7d29b5']];
const WIDE = [['Thin', 3], ['Medium', 6], ['Thick', 12]];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const ic = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TOOLS = [
  ['s', 'Move and resize', '<path d="M6 3l13 9-6 1.200L10 19z"/>'],
  ['p', 'Pen', '<path d="M4 20l1.200-4.600L16.600 4a2 2 0 0 1 2.800 0l.6.6a2 2 0 0 1 0 2.800L8.600 18.800z"/><path d="M14.500 6.200l3.300 3.300"/>'],
  ['h', 'Marker', '<path d="M9 14l-3 3v3h4l2-2M9 14l7-10 5 4-8 9zM3 21h5"/>'],
  ['l', 'Straight line', '<path d="M5 19L19 5"/>'], ['r', 'Rectangle', '<rect x="4" y="6" width="16" height="12" rx="1"/>'], ['e', 'Circle or ellipse', '<ellipse cx="12" cy="12" rx="8.500" ry="7"/>'],
  ['x', 'Text', '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>'],
  ['rub', 'Eraser', '<path d="M8.500 19.500l-4.700-4.700a1.800 1.800 0 0 1 0-2.600l7.900-7.900a1.800 1.800 0 0 1 2.600 0l5.400 5.400a1.800 1.800 0 0 1 0 2.600l-7.200 7.200z"/><path d="M8 8l7.600 7.600M8.500 19.500H20"/>']];
const SHAPE = /^[lre]$/, MAXV = 180000; // letters in a picture; the database takes 200,000 for one drawing
const tip = {s: 'V', p: 'P', h: 'M', l: 'L', r: 'R', e: 'O', x: 'T', rub: 'E'};
const pref = {get(k, d) { try { return localStorage.getItem('board.' + k) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('board.' + k, v); } catch {} }};
const uid = () => crypto.randomUUID?.() || '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16));
const r1 = v => Math.round(v * 10) / 10;

/* ---------- drawing ---------- */
const thick = (d, i) => Math.max(.8, d.w * (.45 + 1.1 * d.p[i + 2]));
function piece(g, d, i) { // the part of a pen line that ends at point i
  const p = d.p, a = i - 3, b = i - 6; g.lineWidth = (thick(d, a) + thick(d, i)) / 2; g.beginPath();
  if (b < 0) { g.moveTo(p[a], p[a + 1]); g.lineTo((p[a] + p[i]) / 2, (p[a + 1] + p[i + 1]) / 2); }
  else { g.moveTo((p[b] + p[a]) / 2, (p[b + 1] + p[a + 1]) / 2); g.quadraticCurveTo(p[a], p[a + 1], (p[a] + p[i]) / 2, (p[a + 1] + p[i + 1]) / 2); }
  g.stroke();
}
// Pictures are kept inside the drawing as a JPEG, so a board needs no other files.
const PICS = new Map();
function pic(v) { let i = PICS.get(v); if (!i) { i = new Image(); i.onload = () => { if (B) redraw(B); }; if (/^data:image\/jpeg;base64,[\w+/=]+$/.test(v)) i.src = v; PICS.set(v, i); } return i; }
const FONT = s => `500 ${s}px Inter, Arial, sans-serif`;
function paint(g, d) {
  const p = d.p, c = (INK[d.c] || INK[0])[1]; g.strokeStyle = g.fillStyle = c; g.lineCap = g.lineJoin = 'round'; g.lineWidth = d.w;
  if (d.t === 'x') { g.font = FONT(d.s); g.textBaseline = 'alphabetic'; d.v.split('\n').forEach((l, i) => g.fillText(l, p[0], p[1] + d.s * (i * 1.25 + .8))); return; }
  if (d.t === 'i') { const i = pic(d.v); if (i.complete && i.naturalWidth) g.drawImage(i, p[0], p[1], p[2] - p[0], p[3] - p[1]); else { g.fillStyle = '#eceffa'; g.fillRect(p[0], p[1], p[2] - p[0], p[3] - p[1]); } return; }
  g.beginPath();
  if (d.t === 'l') { g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); return g.stroke(); }
  if (d.t === 'r') { g.rect(Math.min(p[0], p[2]), Math.min(p[1], p[3]), Math.abs(p[2] - p[0]), Math.abs(p[3] - p[1])); return g.stroke(); }
  if (d.t === 'e') { g.ellipse((p[0] + p[2]) / 2, (p[1] + p[3]) / 2, Math.abs(p[2] - p[0]) / 2, Math.abs(p[3] - p[1]) / 2, 0, 0, 7); return g.stroke(); }
  if (d.t === 'h') { g.globalAlpha = .35; g.moveTo(p[0], p[1]); if (p.length < 6) g.lineTo(p[0] + .1, p[1]); for (let i = 3; i < p.length; i += 3) g.lineTo(p[i], p[i + 1]); g.stroke(); g.globalAlpha = 1; return; }
  for (let i = 3; i < p.length; i += 3) piece(g, d, i);
  const e = p.length - 3; g.lineWidth = thick(d, e); g.beginPath();
  if (e < 3) { g.moveTo(p[0], p[1]); g.lineTo(p[0] + .1, p[1]); } else { g.moveTo((p[e - 3] + p[e]) / 2, (p[e - 2] + p[e + 1]) / 2); g.lineTo(p[e], p[e + 1]); }
  g.stroke();
}
const seg = (ax, ay, bx, by, x, y) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(ax + t * dx - x, ay + t * dy - y); };
// What is left of a drawing when the eraser passes at (x, y): the same drawing, nothing, or the pieces of a pen line.
function rub(d, x, y, r) {
  if (d.t === 'i') return null; // the eraser takes away what was written on a picture, not the picture
  const p = d.p, R = r + (d.w || 0) / 2, hit = (a, b, c, e) => seg(a, b, c, e, x, y) < R;
  if (d.t === 'l') return hit(...p) ? [] : null;
  if (d.t === 'r') return hit(p[0], p[1], p[2], p[1]) || hit(p[2], p[1], p[2], p[3]) || hit(p[2], p[3], p[0], p[3]) || hit(p[0], p[3], p[0], p[1]) ? [] : null;
  if (d.t === 'e') { const cx = (p[0] + p[2]) / 2, cy = (p[1] + p[3]) / 2, a = Math.abs(p[2] - p[0]) / 2, b = Math.abs(p[3] - p[1]) / 2; for (let i = 0; i < 48; i++) { const u = i * Math.PI / 24, v = u + Math.PI / 24; if (hit(cx + a * Math.cos(u), cy + b * Math.sin(u), cx + a * Math.cos(v), cy + b * Math.sin(v))) return []; } return null; }
  if (d.t === 'x') { const l = d.v.split('\n'), w = Math.max(...l.map(s => s.length)) * d.s * .56; return x > p[0] - r && x < p[0] + w + r && y > p[1] - r && y < p[1] + l.length * d.s * 1.25 + r ? [] : null; }
  let cut = false, cur = []; const out = [];
  for (let i = 0; i < p.length; i += 3) {
    const on = Math.hypot(p[i] - x, p[i + 1] - y) < R;
    if (on || (i && hit(p[i - 3], p[i - 2], p[i], p[i + 1]))) { cut = true; if (cur.length > 3) out.push(cur); cur = []; }
    if (!on) cur.push(p[i], p[i + 1], p[i + 2]);
  }
  if (!cut) return null; if (cur.length > 3) out.push(cur); return out.map(q => ({...d, p: q}));
}

/* ---------- moving and resizing ---------- */
const ruler = document.createElement('canvas').getContext('2d');
const wideOf = d => { ruler.font = FONT(100); return Math.max(...d.v.split('\n').map(l => ruler.measureText(l).width)) * d.s / 100; };
function box(d) { // left, top, right, bottom
  const p = d.p; if (d.t === 'x') return [p[0], p[1], p[0] + wideOf(d), p[1] + d.v.split('\n').length * d.s * 1.25];
  const n = d.t === 'p' || d.t === 'h' ? 3 : 2, b = [1e9, 1e9, -1e9, -1e9], m = d.t === 'i' ? 0 : (d.w || 0) / 2; for (let i = 0; i < p.length; i += n) { b[0] = Math.min(b[0], p[i]); b[1] = Math.min(b[1], p[i + 1]); b[2] = Math.max(b[2], p[i]); b[3] = Math.max(b[3], p[i + 1]); } return [b[0] - m, b[1] - m, b[2] + m, b[3] + m];
}
// The same drawing, f times as large around the point (x, y), and then moved.
function shift(d, dx, dy, f = 1, x = 0, y = 0) { const n = d.t === 'p' || d.t === 'h' ? 3 : 2; return {...d, ...(d.t === 'x' ? {s: r1(d.s * f)} : {}), p: d.p.map((v, i) => i % n === 0 ? r1(x + (v - x) * f + dx) : i % n === 1 ? r1(y + (v - y) * f + dy) : v)}; }
function touches(d, x, y, r) { if (d.t === 'i' || d.t === 'x') { const b = box(d); return x > b[0] - r && x < b[2] + r && y > b[1] - r && y < b[3] + r; } return !!rub(d, x, y, r); }

/* ---------- PDF ---------- */
async function pdf(title, note, pages, strokes) {
  const deflate = window.CompressionStream ? async u => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()) : null;
  return new Blob([await window.boardPDF({title, note, pages, strokes}, deflate)], {type: 'application/pdf'});
}
const fileName = s => (s.normalize('NFKD').replace(/[^\w -]+/g, '').trim().replace(/\s+/g, '-').slice(0, 80) || 'board') + '.pdf';
function download(blob, name) { const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(blob), download: name}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }

/* ---------- one open board ---------- */
let B = null;
let tool = 'p', ink = 0, wide = 0, pen = pref.get('pen', '') === '1', grid = pref.get('grid', '1') === '1', side = pref.get('side', 'bottom'), hidden = false, shape = 'l';

// o = {room, me, id, item, back, when(t)}: item is the class, id a board that is already known
async function open(o) {
  close();
  const T = !!o.me.teacher, el = document.createElement('section'), b = B = {o, T, el, id: o.id, page: 1, pages: 1, map: new Map(), out: new Map(), since: 0, resets: null, undo: [], redo: [], off: 0, view: {k: 1, x: 0, y: 0}, ghosts: new Map(), live: null, sel: null, hand: 0, chan: null, busy: false, dead: false, err: 0};
  el.id = 'board'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Whiteboard');
  const btn = (k, label, body, extra = '') => `<button type="button" data-k="${k}" aria-label="${label}" title="${label}${tip[k.slice(2)] && k[1] === '-' && k[0] === 't' ? ' (' + tip[k.slice(2)] + ')' : ''}" ${extra}>${body}</button>`, tb = k => { const [, l, d] = TOOLS.find(t => t[0] === k); return btn('t-' + k, l, ic(d)); }, item = (k, l) => `<button type="button" data-k="${k}">${l}</button>`;
  // One small bar floats over the paper. What is needed less often opens from it.
  el.innerHTML = `<div class="bstage"><canvas></canvas><canvas></canvas><div class="bsel" hidden><span></span></div><i class="bscroll" hidden></i><p class="bwait">Opening the board...</p></div>
    <div class="bchip" role="status"><span class="bsave"></span><span class="bclock"></span></div>
    <div class="bdock" role="toolbar" aria-label="Whiteboard">
      <span class="g">${btn('leave', 'Leave the board', ic('<path d="M15 5l-7 7 7 7"/>'), 'class="bback"')}</span>
      <span class="g">${['s', 'p', 'h'].map(tb).join('')}${btn('m-shape', 'Lines and shapes', '', 'aria-haspopup="true" aria-expanded="false"')}${tb('x')}${btn('img', 'Add an image (I)', ic('<rect x="3.500" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="M4 17l5-4.500 3.500 3 3-2.500 5 4"/>'))}${tb('rub')}</span>
      <span class="g">${btn('m-look', 'Color and size', '<i class="bdot"></i>', 'aria-haspopup="true" aria-expanded="false"')}${btn('undo', 'Undo', ic('<path d="M9 7L4.500 11.500 9 16"/><path d="M5 11.500h9a5 5 0 0 1 0 10h-2"/>'))}${btn('redo', 'Redo', ic('<path d="M15 7l4.500 4.500L15 16"/><path d="M19 11.500h-9a5 5 0 0 0 0 10h2"/>'))}</span>
      <span class="g">${btn('prev', 'Page before', '‹')}${btn('m-page', 'Pages', '<b class="bnum">1 / 1</b>', 'aria-haspopup="true" aria-expanded="false"')}${btn('next', 'Next page', '›')}</span>
      <span class="g">${btn('full', 'Full screen (F)', ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'))}${btn('m-more', 'More', ic('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>'), 'aria-haspopup="true" aria-expanded="false"')}${btn('hide', 'Hide the tools (H)', ic(`<path d="M5 9l7 7 7-7"/>`))}</span>
      <div class="bpop" data-pop="shape" hidden>${['l', 'r', 'e'].map(tb).join('')}</div>
      <div class="bpop blook" data-pop="look" hidden><span class="binks">${INK.map(([l, c], i) => btn('c-' + i, l, `<i style="background:${c}"></i>`)).join('')}</span><span class="g">${WIDE.map(([l], i) => btn('w-' + i, l, `<i class="bw" style="height:${[2, 5, 10][i]}px"></i>`)).join('')}</span></div>
      <div class="bpop bpages" data-pop="page" hidden></div>
      <div class="bpop bmenu" data-pop="more" hidden><div class="btitle"><b></b><span></span></div>${item('whole', 'Show the whole page')}<span class="g">${btn('out', 'Zoom out', '−')}<em class="bzoom">100%</em>${btn('in', 'Zoom in', '+')}</span>${item('grid', 'Squared paper')}${item('side', 'Move the bar to the top')}${T ? `<hr>${item('pdf', 'Download PDF')}${item('post', 'Post to classroom')}${item('clear', 'Clear this page')}` : ''}</div>
    </div>
    <button type="button" class="bshow" data-k="hide" aria-label="Show the tools" title="Show the tools (H)"></button><input type="file" accept="image/*" multiple hidden>`;
  document.body.append(el); document.documentElement.classList.add('boardbig'); document.body.setAttribute('data-board', '');
  b.q = s => el.querySelector(s); [b.base, b.top] = el.querySelectorAll('canvas'); b.g = b.base.getContext('2d'); b.tg = b.top.getContext('2d');
  b.ro = new ResizeObserver(() => fit(b)); b.ro.observe(b.q('.bstage')); input(b); pictures(b); if (!(el.requestFullscreen || el.webkitRequestFullscreen)) b.q('[data-k=full]').hidden = true; el.addEventListener('click', e => click(b, e)); el.tabIndex = -1; el.focus({preventScroll: true}); hidden = false;
  b.tick = setInterval(() => clock(b), 1000); bar(b);
  try { b.id ||= await o.room.board.open(o.item); } catch (e) { return shut(b, e); }
  if (b.dead) return;
  await pull(b); if (b.dead) return;
  if (b.resets !== null) { b.q('.bwait')?.remove(); b.page = b.srv; go(b, b.page, true); }
  try { b.chan = await o.room.board.live?.(b.id, m => hear(b, m)); } catch (e) { console.warn('live pen', e.message); }
  if (b.dead) b.chan?.stop();
}
function close() { const b = B; if (!b) return; B = null; PICS.clear(); if (fullEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {}); if (b.out.size && !b.shut) pull(b, true); b.dead = true; clearTimeout(b.timer); clearInterval(b.tick); b.ro.disconnect(); b.chan?.stop(); b.el.remove(); document.documentElement.classList.remove('boardbig'); document.body.removeAttribute('data-board'); }
// The student's time is over, or the board cannot be opened. The drawing is taken off the screen.
function shut(b, e) {
  if (b.dead) return; b.shut = true; clearTimeout(b.timer); b.chan?.stop(); b.chan = null; b.map.clear(); b.ghosts.clear(); b.out.clear(); b.undo = []; b.redo = []; b.live = null; b.sel = null; pop(b); redraw(b); b.typing?.remove();
  const m = e?.message || '', soon = /opens 5 minutes/.test(m), over = /BOARD_CLOSED|class is over/.test(m), none = /PGRST20[25]|42P01|42883|schema cache|does not exist/i.test(`${e?.code || ''} ${m}`);
  b.el.classList.add('shut'); b.q('.bwait')?.remove(); b.q('.bstage').insertAdjacentHTML('beforeend', `<div class="bwait card"><b>${soon ? 'The board is not open yet.' : over ? 'This board is closed.' : 'The board could not be opened.'}</b><p>${soon ? 'It opens 5 minutes before the class starts.' : over ? 'It is open from 5 minutes before the class until 5 minutes after it. Your teacher can post the board work in your classroom.' : none ? b.T ? 'One setup step is left in Supabase: run update-6.0.sql once in the SQL Editor.' : 'The whiteboard is not switched on yet. Please look again later.' : esc(/fetch|network|load failed/i.test(m) ? 'Check your internet connection and try again.' : m)}</p><button type="button" class="pri" data-k="leave">Go back</button></div>`);
  bar(b); clock(b);
}

/* ---------- keeping both sides equal ---------- */
function later(b, ms) { clearTimeout(b.timer); if (!b.dead && !b.shut) b.timer = setTimeout(() => pull(b), ms); }
async function pull(b, last) {
  if (b.busy) { b.again = true; return; } b.busy = true; b.again = false;
  let size = 0; const sent = [...b.out.entries()].slice(0, 120).filter(([, s], i) => { size += s.d.v?.length || 0; return !i || size < 1e6; }), set = b.set || {}; b.set = null;
  try {
    const r = await b.o.room.board.sync(b.id, {since: b.since, changes: sent.map(([id, s]) => ({id, page: s.page, d: s.d, gone: s.gone})), ...set});
    if (b.shut || (b.dead && !last)) return;
    b.err = 0; b.off = Date.parse(r.now) - Date.now();
    if (b.resets !== null && r.resets !== b.resets) { // the board was emptied: start again from nothing
      b.map.clear(); b.out.clear(); b.undo = []; b.redo = []; b.since = 0; b.resets = r.resets; b.busy = false; redraw(b); return pull(b);
    }
    sent.forEach(([id, s]) => { if (b.out.get(id) === s) b.out.delete(id); });
    let dirty = false; const seen = [];
    for (const s of r.strokes) { b.since = Math.max(b.since, s.rev); b.ghosts.delete(s.id); if (b.out.has(s.id)) continue; const old = b.map.get(s.id); if (old && !!old.gone === !!s.gone) continue; b.map.set(s.id, {id: s.id, page: s.page, d: s.d, gone: !!s.gone}); if (s.page === b.page) { dirty = true; if (!s.gone && b.since0) seen.push(s.d); } }
    b.since0 = true;
    const p = [r.pages, r.page].join(), was = b.srv; b.resets = r.resets; b.info = r; b.pages = r.pages; b.srv = r.page;
    if (dirty) redraw(b); if (seen.length) reveal(b, seen);
    if ((sent.length || set.page || set.pages) && inClass(b)) b.chan?.send({k: 'n'});
    if (b.seen !== p) { b.seen = p; if (!b.T && was !== undefined && was !== r.page) go(b, r.page, true); else { if (b.page > b.pages) go(b, b.pages, true); tabs(b); } }
    head(b);
  } catch (e) {
    if (set.page || set.pages) b.set = {...set, ...b.set};
    if (/BOARD_CLOSED|JWT|not allowed|permission/i.test(e.message || '') || (b.resets === null && !/fetch|network|load failed/i.test(e.message || ''))) { b.busy = false; return shut(b, e); }
    b.err++; console.warn('board', e.message);
  } finally { b.busy = false; status(b); if (!last) later(b, b.again || b.out.size > 0 && !b.err ? 80 : b.err ? Math.min(8000, 1000 * b.err) : document.hidden ? 5000 : b.chan?.on() ? 2500 : 900); }
}
// Messages of the live pen: {k:'s', id, page, d} starts or continues a line, {k:'x', id} drops it, {k:'n'} says that something new was saved.
function hear(b, m) {
  if (b.dead || b.shut) return;
  if (m.k === 'n') return later(b, 0);
  if (m.k === 'x') b.ghosts.delete(m.id);
  else if (m.k === 's' && !b.map.has(m.id) && m.d && Array.isArray(m.d.p)) { const g = b.ghosts.get(m.id); if (g && m.d.at) g.d.p.push(...m.d.p); else b.ghosts.set(m.id, {page: m.page, d: {...m.d, at: undefined}, t: Date.now()}); if (m.page === b.page) reveal(b, [{...m.d, p: m.d.p.slice(m.d.t === 'p' || m.d.t === 'h' ? -3 : -4)}]); }
  over(b);
}
const inClass = b => { const i = b.info, n = Date.now() + b.off; return !!i?.starts && n > Date.parse(i.starts) - 3e5 && n < Date.parse(i.closes); };
function tell(b, L, end) { // sends the line that is being drawn, at most about 12 times a second
  if (!b.chan?.on() || !inClass(b)) return; const now = Date.now(); if (!end && now - (L.sent || 0) < 80) return; L.sent = now;
  const d = L.d; if (d.t === 'p' || d.t === 'h') { const from = L.n || 0; if (d.p.length === from) return; b.chan.send({k: 's', id: L.id, page: b.page, d: {...d, p: d.p.slice(from), at: from}}); L.n = d.p.length; } else b.chan.send({k: 's', id: L.id, page: b.page, d});
}
// One step that can be undone: what was added and what was taken away.
function change(b, add, del, note = true) {
  for (const s of add) { const v = {id: s.id, page: s.page, d: s.d, gone: false}; b.map.set(s.id, v); b.out.set(s.id, v); }
  for (const s of del) { const v = {id: s.id, page: s.page, d: s.d, gone: true}; b.map.set(s.id, v); b.out.set(s.id, v); }
  if (note) { b.undo.push({add, del}); if (b.undo.length > 100) b.undo.shift(); b.redo = []; }
  bar(b); status(b); if (b.busy) b.again = true; else later(b, 40);
}
const step = (b, from, to, back) => { const u = from.pop(); if (!u || b.live) return; to.push(u); change(b, back ? u.del : u.add, back ? u.add : u.del, false); const p = (u.add[0] || u.del[0])?.page; if (p && p !== b.page) go(b, p); else redraw(b); };

/* ---------- screen ---------- */
const shown = b => [...b.map.values()].filter(s => s.page === b.page && !s.gone).sort((x, y) => (x.d.z || 0) - (y.d.z || 0));
// The paper fills the breadth of the screen (view.k = 1). What does not fit below is reached by scrolling, or with "Show the whole page".
const fullEl = () => document.fullscreenElement || document.webkitFullscreenElement;
const whole = b => Math.min(1, b.sh / (H * b.k)), PAD = 74; // PAD: the bar may cover this much, so the page can be scrolled past it
function keep(b) { // the view never leaves the page
  const v = b.view; v.k = Math.max(whole(b), Math.min(4, v.k)); const K = b.k * v.k, w = b.sw / K, h = b.sh / K, pad = hidden || h >= H ? 0 : PAD / K;
  v.x = w >= W ? (W - w) / 2 : Math.max(0, Math.min(W - w, v.x)); v.y = h >= H ? (H - h) / 2 : Math.max(side === 'top' ? -pad : 0, Math.min(H - h + (side === 'top' ? 0 : pad), v.y));
}
function fit(b) {
  const s = b.q('.bstage'); b.sw = s.clientWidth; b.sh = s.clientHeight; if (!(b.sw > 0 && b.sh > 0)) return; const all = b.k && b.view.k === b.wk && b.wk < 1; b.k = b.sw / W; b.wk = whole(b); if (all) b.view.k = b.wk;
  const r = Math.min(devicePixelRatio || 1, 2.5, 4096 / b.sw); b.r = r; for (const c of [b.base, b.top]) { c.width = Math.round(b.sw * r); c.height = Math.round(b.sh * r); } keep(b); b.typing?.place(); redraw(b); bar(b);
}
// Shows what the other person is drawing when it is outside the part of the page on this screen.
function reveal(b, list) {
  if (b.live || b.typing || b.sel || Date.now() - b.hand < 2500 || !b.k) return; const v = b.view, h = b.sh / (b.k * v.k), t = Math.min(...list.map(d => box(d)[1])), e = Math.max(...list.map(d => box(d)[3])), foot = side === 'top' || hidden ? 0 : PAD / (b.k * v.k); if (h >= H || (e < v.y + h - foot && t > v.y)) return;
  const from = v.y, was = from; v.y = e - t < h ? (t + e) / 2 - h / 2 : e - h * .8; keep(b); const to = v.y; if (Math.abs(to - was) < 2) return; if (matchMedia('(prefers-reduced-motion:reduce)').matches) return redraw(b);
  const t0 = performance.now(), go1 = n => { if (b.dead || b.live) return; const f = Math.min(1, (n - t0) / 260); v.y = from + (to - from) * f * (2 - f); redraw(b); if (f < 1) requestAnimationFrame(go1); }; v.y = from; requestAnimationFrame(go1);
}
const frame = (b, g) => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, b.base.width, b.base.height); const v = b.view, k = b.k * b.r * v.k; g.setTransform(k, 0, 0, k, -v.x * k, -v.y * k); };
function redraw(b) {
  const g = b.g; if (!b.k) return; frame(b, g); if (b.shut) return over(b);
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
  if (grid) { g.strokeStyle = '#dfe4f3'; g.lineWidth = 1; g.beginPath(); for (let x = 50; x < W; x += 50) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 50; y < H; y += 50) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); }
  const L = b.live; (L?.list || shown(b)).forEach(s => paint(g, s.d)); g.restore(); over(b);
}
function over(b) { if (!b.k) return; frame(b, b.tg); mark(b); const now = Date.now(); for (const [id, s] of b.ghosts) { if (now - s.t > 15000) b.ghosts.delete(id); else if (s.page === b.page) paint(b.tg, s.d); } if (b.live?.d) paint(b.tg, b.live.d); if (b.live?.mode === 'rub') { const L = b.live; b.tg.strokeStyle = '#8a90ad'; b.tg.lineWidth = 2; b.tg.beginPath(); b.tg.arc(L.x, L.y, L.r, 0, 7); b.tg.stroke(); } }
// The frame around the drawing that was tapped with the arrow, and its buttons.
function mark(b) {
  const s = b.sel && b.map.get(b.sel), el = b.q('.bsel'), sc = b.q('.bscroll'), K = b.k * b.view.k, h = b.sh / K; sc.hidden = b.shut || h >= H - 1; if (!sc.hidden) Object.assign(sc.style, {height: b.sh * h / H + 'px', top: Math.max(0, b.view.y / H * b.sh) + 'px'});
  if (!s || s.gone || s.page !== b.page || b.shut) { b.sel = null; el.hidden = true; return; }
  const d = b.live?.d || s.d, q = box(d), x = (q[0] - b.view.x) * K, y = (q[1] - b.view.y) * K; Object.assign(el.style, {left: x + 'px', top: y + 'px', width: (q[2] - q[0]) * K + 'px', height: (q[3] - q[1]) * K + 'px'});
  const bt = el.firstChild; if (el.hidden || el.dataset.id !== s.id) { el.dataset.id = s.id; bt.innerHTML = `${d.t === 'x' ? '<button type="button" data-k="edit">Change text</button>' : ''}<button type="button" data-k="copy">Copy</button><button type="button" data-k="del">Delete</button>`; } el.hidden = false; el.classList.toggle('low', y < 56); el.classList.toggle('end', x + 230 > b.sw);
}
function bar(b) {
  const on = (k, v) => { const x = b.q(`[data-k="${k}"]`); if (x) { x.classList.toggle('on', v); x.setAttribute('aria-pressed', v); } }, put = (k, h) => { const x = b.q(`[data-k="${k}"]`); if (x && x.dataset.h !== h) { x.dataset.h = h; x.innerHTML = h; } };
  if (SHAPE.test(tool)) shape = tool; TOOLS.forEach(([k]) => on('t-' + k, tool === k)); INK.forEach((_, i) => on('c-' + i, ink === i)); WIDE.forEach((_, i) => on('w-' + i, wide === i)); on('grid', grid); put('m-shape', ic(TOOLS.find(t => t[0] === shape)[2])); b.q('[data-k=m-shape]').classList.toggle('on', SHAPE.test(tool));
  Object.assign(b.q('.bdot').style, {background: INK[ink][1], width: [10, 15, 21][wide] + 'px', height: [10, 15, 21][wide] + 'px'});
  const v = b.view, wk = b.k ? whole(b) : 1; b.q('[data-k=undo]').disabled = !b.undo.length; b.q('[data-k=redo]').disabled = !b.redo.length; b.q('[data-k=out]').disabled = v.k <= wk + .001; b.q('[data-k=in]').disabled = v.k >= 4; b.q('.bzoom').textContent = Math.round(v.k * 100) + '%';
  const w = b.q('[data-k=whole]'); w.textContent = v.k < 1 ? 'Fill the screen' : 'Show the whole page'; w.hidden = wk > .995 && v.k <= 1; b.q('[data-k=side]').textContent = `Move the bar to the ${side === 'top' ? 'bottom' : 'top'}`;
  b.top.dataset.tool = tool; b.el.dataset.side = side; b.el.classList.toggle('bare', hidden); const sh = b.q('.bshow'), t = TOOLS.find(t => t[0] === tool); if (sh.dataset.t !== tool + ink) { sh.dataset.t = tool + ink; sh.innerHTML = ic(t[2]); sh.style.color = /rub|^s$/.test(tool) ? '' : INK[ink][1]; }
}
function pop(b, name) { // opens one of the small panels, or closes them all
  b.el.querySelectorAll('[data-pop]').forEach(p => { const on = p.dataset.pop === name && p.hidden, k = b.q(`[data-k="m-${p.dataset.pop}"]`); p.hidden = !on; k.setAttribute('aria-expanded', on); if (on) { const d = b.q('.bdock').getBoundingClientRect(), r = k.getBoundingClientRect(), w = p.offsetWidth; p.style.left = Math.max(6 - d.left, Math.min(innerWidth - 6 - w - d.left, r.left + r.width / 2 - w / 2 - d.left)) + 'px'; } });
}
function tabs(b) {
  const n = b.pages; b.q('.bnum').textContent = `${b.page} / ${n}`; b.q('[data-k=prev]').disabled = b.page < 2; b.q('[data-k=next]').disabled = b.page >= n;
  b.q('.bpages').innerHTML = Array.from({length: n}, (_, i) => `<button type="button" data-p="${i + 1}" class="${b.page === i + 1 ? 'on' : ''}" aria-label="Page ${i + 1}" ${b.page === i + 1 ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('') + (b.T && n < MAXP ? '<button type="button" data-k="more" class="bmore">Add a page</button>' : '');
}
function go(b, p, follow) { // the teacher's page is also shown to the student
  b.typing?.done(); p = Math.max(1, Math.min(b.pages, p)); if (p !== b.page) b.sel = null; b.page = p; b.view = {k: b.view.k < 1 ? b.view.k : 1, x: 0, y: -1e4}; if (b.k) keep(b); tabs(b); bar(b); redraw(b);
  if (b.T && !follow) { b.set = {...b.set, page: p}; if (!b.busy) later(b, 0); else b.again = true; }
}
function head(b) { const i = b.info || {}; b.q('.btitle b').textContent = i.title || 'Whiteboard'; b.sub = b.T ? i.name ? `With ${i.name}${i.starts ? ', ' + b.o.when(i.starts) : ''}` : 'Only you can see this board' : 'With Subarna Ghosh'; const p = b.q('[data-k=post]'); if (p) p.hidden = !i.student; clock(b); }
function clock(b) {
  const el = b.q('.bclock'), i = b.info; if (b.shut || !i) { el.textContent = ''; return; } // the teacher sees it only in the last 10 minutes
  const n = Date.now() + b.off, left = Date.parse(i.closes) - n, m = Math.ceil(left / 6e4), wait = Date.parse(i.starts) - 3e5 - n;
  let s = ''; if (i.closes && left > 0 && wait <= 0) s = m > 90 ? '' : left < 6e5 ? `Closes in ${Math.floor(left / 6e4)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}` : `Closes in ${m} min`;
  const more = b.T && i.closes ? wait > 0 ? 'Not open for the student yet' : left <= 0 ? 'Closed for the student' : s : s; b.q('.btitle span').textContent = [b.sub, more].filter(Boolean).join('. '); el.textContent = b.T && (left > 6e5 || left <= 0) ? '' : s; el.classList.toggle('soon', left > 0 && left < 3e5);
  if (!b.T && i.closes && left < -2000) shut(b, {message: 'BOARD_CLOSED'});
}
function status(b) { const el = b.q?.('.bsave'); if (el) { el.textContent = b.shut ? '' : b.err ? 'No connection. Trying again...' : b.note || ''; el.classList.toggle('bad', !!b.err); el.dataset.state = b.err ? 'off' : b.out.size ? 'saving' : 'saved'; } }
function say(b, t) { b.note = t; status(b); clearTimeout(b.noteT); b.noteT = setTimeout(() => { b.note = ''; status(b); }, 4500); }

function click(b, e) {
  const p = e.target.closest('[data-p]'); if (p) { pop(b); return go(b, +p.dataset.p); }
  const k = e.target.closest('[data-k]')?.dataset.k; if (!k) return;
  if (k === 'leave') { location.hash = b.o.back; return; } if (b.shut) return; if (!/^t-|^c-|^w-|^m-/.test(k)) b.typing?.done(); if (k.startsWith('m-')) return pop(b, k.slice(2)); if (!/^(c-|in$|out$|pdf|post|grid)/.test(k)) pop(b);
  if (k.startsWith('t-')) { b.typing?.done(); tool = k.slice(2); if (tool !== 's') { b.sel = null; over(b); } } else if (k.startsWith('c-')) { ink = +k.slice(2); if (tool === 'rub') tool = 'p'; b.typing?.look(); restyle(b, {c: ink}); } else if (k.startsWith('w-')) { wide = +k.slice(2); b.typing?.look(); restyle(b, {}); }
  else if (k === 'undo') step(b, b.undo, b.redo, true); else if (k === 'redo') step(b, b.redo, b.undo, false);
  else if (k === 'grid') { grid = !grid; pref.set('grid', grid ? '1' : '0'); redraw(b); }
  else if (k === 'in' || k === 'out') zoom(b, k === 'in' ? 1.25 : .8, 0, 0, true);
  else if (k === 'whole') { b.view.k = b.view.k < 1 ? 1 : whole(b); keep(b); redraw(b); }
  else if (k === 'hide') { hidden = !hidden; keep(b); bar(b); redraw(b); b.el.focus({preventScroll: true}); }
  else if (k === 'side') { side = side === 'top' ? 'bottom' : 'top'; pref.set('side', side); keep(b); redraw(b); }
  else if (k === 'full') full(b);
  else if (k === 'img') b.q('input[type=file]').click();
  else if (k === 'del' || k === 'copy' || k === 'edit') {
    const s = b.map.get(b.sel); if (!s) return; if (k === 'del') { b.sel = null; change(b, [], [s]); } else if (k === 'copy') { const n = {id: uid(), page: b.page, d: {...shift(s.d, 40, 40), z: Math.round(Date.now() + b.off)}}; b.sel = n.id; change(b, [n], []); } else { b.sel = null; type(b, s.d.p[0], s.d.p[1], s); } redraw(b);
  }
  else if (k === 'clear') { const l = shown(b); if (l.length) { change(b, [], l); redraw(b); } }
  else if (k === 'prev') go(b, b.page - 1); else if (k === 'next') go(b, b.page + 1);
  else if (k === 'more') { b.pages++; b.set = {...b.set, pages: b.pages}; go(b, b.pages); }
  else if (k === 'pdf' || k === 'post') file(b, k);
  bar(b);
}
function full(b) { const d = document, e = b.el; if (fullEl()) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { try { (e.requestFullscreen || e.webkitRequestFullscreen).call(e)?.catch?.(() => say(b, 'This browser does not allow full screen here.')); } catch { say(b, 'This browser does not allow full screen here.'); } } }
function restyle(b, o) { // a new color or size for the drawing in the frame
  const s = b.sel && b.map.get(b.sel); if (!s || s.gone || s.d.t === 'i') return; const d = {...s.d, ...o}; if (o.c === undefined) { if (d.t === 'x') d.s = [26, 38, 60][wide]; else d.w = d.t === 'h' ? [18, 28, 44][wide] : WIDE[wide][1]; } const n = {id: uid(), page: s.page, d}; b.sel = n.id; change(b, [n], [s]); redraw(b);
}

/* ---------- pictures ---------- */
async function shrink(file) { // any picture that the browser can open, as a JPEG that is small enough
  const url = URL.createObjectURL(file); try {
    const i = new Image(); i.src = url; await i.decode(); const w0 = i.naturalWidth || 800, h0 = i.naturalHeight || 600, c = document.createElement('canvas'), g = c.getContext('2d');
    for (let m = Math.min(1500, Math.max(w0, h0)); m > 100; m *= .78) { const f = m / Math.max(w0, h0); c.width = Math.max(1, Math.round(w0 * f)); c.height = Math.max(1, Math.round(h0 * f)); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); for (const q of [.9, .8, .68]) { const v = c.toDataURL('image/jpeg', q); if (v.length <= MAXV) return {v, w: w0, h: h0}; } }
    throw new Error('large');
  } finally { URL.revokeObjectURL(url); }
}
async function addPics(b, files, at) {
  files = [...files].filter(f => /^image\//.test(f.type) || /\.(heic|heif|jpe?g|png|gif|webp|svg)$/i.test(f.name || '')).slice(0, 8); if (!files.length || b.shut || b.resets === null) return; b.typing?.done(); let n = 0;
  for (const f of files) {
    say(b, 'Adding the image...'); let r; try { r = await shrink(f); } catch { say(b, 'This image could not be opened. Please use a JPG or PNG file.'); continue; } if (b.dead || b.shut) return;
    const K = b.k * b.view.k, vw = Math.min(W, b.sw / K), vh = Math.min(H, (b.sh - PAD) / K), s = Math.min(vw * .55 / r.w, vh * .7 / r.h, 2), w = r.w * s, h = r.h * s, cx = at ? at[0] : Math.max(0, b.view.x) + vw / 2, cy = at ? at[1] : Math.max(0, b.view.y) + vh / 2, x = Math.max(0, Math.min(W - w, cx - w / 2 + n * 40)), y = Math.max(0, Math.min(H - h, cy - h / 2 + n * 40)); n++;
    const o = {id: uid(), page: b.page, d: {t: 'i', c: 0, w: 0, z: Math.round(Date.now() + b.off), p: [x, y, x + w, y + h].map(r1), v: r.v}}; change(b, [o], []); tool = 's'; b.sel = o.id; b.note = ''; status(b); redraw(b); bar(b);
  }
}
function pictures(b) {
  const f = b.q('input[type=file]'), el = b.el; f.onchange = () => { addPics(b, f.files); f.value = ''; };
  el.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } });
  el.addEventListener('drop', e => { e.preventDefault(); const r = b.top.getBoundingClientRect(), K = b.k * b.view.k; addPics(b, e.dataTransfer.files, [b.view.x + (e.clientX - r.left) / K, b.view.y + (e.clientY - r.top) / K]); });
}
document.addEventListener('paste', e => {
  const b = B; if (!b || b.shut || b.typing) return; const l = [...e.clipboardData.files]; if (l.length) { e.preventDefault(); return addPics(b, l); }
  const v = e.clipboardData.getData('text/plain').trim().slice(0, 500); if (v) { e.preventDefault(); const K = b.k * b.view.k; tool = 'x'; type(b, Math.max(0, b.view.x) + 80, Math.max(0, b.view.y) + 120); b.typing.value = v; b.typing.place(); bar(b); }
});
async function file(b, k) {
  const x = b.q(`[data-k=${k}]`), was = x.textContent, i = b.info, all = [...b.map.values()].filter(s => !s.gone).map(s => ({page: s.page, d: s.d})); if (!all.length) { x.textContent = 'The board is empty'; setTimeout(() => { x.textContent = was; }, 2500); return; }
  x.disabled = true; x.textContent = k === 'pdf' ? 'Making the PDF...' : 'Posting...'; let end = was;
  try {
    const blob = await pdf(i.title || 'Whiteboard', [i.name, i.starts && b.o.when(i.starts)].filter(Boolean).join(', '), b.pages, all);
    if (k === 'pdf') download(blob, fileName([i.title || 'Whiteboard', i.name].filter(Boolean).join(' ')));
    else { await postTo(b.o.room, i.student, i.title, blob); end = 'Posted'; }
  } catch (e) { console.warn(e); end = 'That did not work'; }
  x.textContent = end; x.disabled = false; setTimeout(() => { x.textContent = was; }, 3500);
}
async function postTo(room, student, title, blob) { const path = await room.upload(student, blob); await room.post([{student_id: student, kind: 'board', title: `Board: ${title || 'our class'}`.slice(0, 200), body: '', link: '', file: path, file_name: fileName(title || 'board'), due: null, minutes: null}]); }
function zoom(b, f, x, y, centre) { // keeps the point (x, y) of the page in its place
  const v = b.view, k = Math.max(whole(b), Math.min(4, v.k * f)); if (centre) { x = v.x + b.sw / (b.k * v.k) / 2; y = v.y + b.sh / (b.k * v.k) / 2; } v.x = x - (x - v.x) * v.k / k; v.y = y - (y - v.y) * v.k / k; v.k = k; keep(b); b.typing?.place(); redraw(b); bar(b);
}

/* ---------- pen, finger and mouse ---------- */
function input(b) {
  const cv = b.top, fingers = new Map(); let pan = null;
  const at = e => { const r = cv.getBoundingClientRect(), k = b.k * b.view.k; return [b.view.x + (e.clientX - r.left) / k, b.view.y + (e.clientY - r.top) / k]; };
  const press = e => e.pointerType === 'pen' && e.pressure ? Math.min(1, e.pressure) : .5;
  const drop = () => { const L = b.live; if (!L) return; b.live = null; if (L.sent) b.chan?.send({k: 'x', id: L.id}); redraw(b); };
  const two = () => { const [p, q] = [...fingers.values()]; return {x: (p[0] + q[0]) / 2, y: (p[1] + q[1]) / 2, d: Math.hypot(p[0] - q[0], p[1] - q[1]) || 1}; };
  const corner = (x, y) => { const s = b.sel && b.map.get(b.sel); if (!s) return null; const q = box(s.d), r = 16 / (b.k * b.view.k); return [[0, 1], [2, 1], [2, 3], [0, 3]].find(([i, j]) => Math.hypot(q[i] - x, q[j] - y) < r) || null; };
  const wipe = (L, x, y) => { let hit = false; L.list = L.list.flatMap(s => { const left = rub(s.d, x, y, L.r); if (!left) return [s]; hit = true; return left.map(d => ({id: uid(), page: s.page, d})); }); return hit; };
  cv.addEventListener('pointerdown', e => {
    if (b.shut || b.resets === null || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); b.hand = Date.now(); pop(b);
    if (e.pointerType === 'pen' && !pen) { pen = true; pref.set('pen', '1'); }
    if (e.pointerType === 'touch') { fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2 && b.live?.type !== 'pen') { drop(); pan = two(); } if (fingers.size > 1 || pen) { try { cv.setPointerCapture(e.pointerId); } catch {} if (pen && fingers.size === 1) pan = {x: e.clientX, y: e.clientY, d: 0}; return; } }
    if (b.live) { if (e.pointerType === 'pen' && b.live.type === 'touch') drop(); else return; } // the pencil wins over a resting hand
    const had = b.typing; b.typing?.done(); const [x, y] = at(e), mode = e.pointerType === 'pen' && (e.buttons & 32) ? 'rub' : tool;
    if (mode === 'x') { if (!had) { const s = shown(b).reverse().find(s => s.d.t === 'x' && touches(s.d, x, y, 2)); s ? type(b, s.d.p[0], s.d.p[1], s) : type(b, x, y); } return; }
    if (mode === 's') {
      const c = corner(x, y), r = 8 / (b.k * b.view.k), old = b.sel && b.map.get(b.sel), hit = c || (old && touches(old.d, x, y, r)) ? old : shown(b).reverse().find(s => touches(s.d, x, y, r)); b.sel = hit?.id || null; if (!hit) { over(b); return; }
      try { cv.setPointerCapture(e.pointerId); } catch {} const q = box(hit.d); b.live = {id: uid(), ptr: e.pointerId, type: e.pointerType, mode, x, y, s: hit, d: hit.d, list: shown(b).filter(s => s !== hit), at: c && [q[2 - c[0]], q[4 - c[1]], q[c[0]], q[c[1]]]}; redraw(b); return;
    }
    try { cv.setPointerCapture(e.pointerId); } catch {}
    const L = b.live = {id: uid(), ptr: e.pointerId, type: e.pointerType, mode, x, y};
    if (mode === 'rub') { L.from = shown(b); L.list = L.from; L.r = [12, 22, 40][wide] / Math.sqrt(b.view.k); wipe(L, x, y); redraw(b); return; }
    L.d = {t: mode, c: ink, w: mode === 'h' ? [18, 28, 44][wide] : WIDE[wide][1], z: Math.round(Date.now() + b.off), p: mode === 'p' || mode === 'h' ? [r1(x), r1(y), r1(press(e))] : [r1(x), r1(y), r1(x), r1(y)]}; over(b); tell(b, L);
  });
  cv.addEventListener('pointermove', e => {
    if (fingers.has(e.pointerId)) {
      fingers.set(e.pointerId, [e.clientX, e.clientY]);
      if (pan) { const one = [...fingers.values()][0], m = fingers.size > 1 ? two() : {x: one[0], y: one[1], d: 0}, r = cv.getBoundingClientRect(), v = b.view, k = b.k * v.k; if (m.d && pan.d) zoom(b, m.d / pan.d, v.x + (m.x - r.left) / k, v.y + (m.y - r.top) / k); const K = b.k * v.k; v.x -= (m.x - pan.x) / K; v.y -= (m.y - pan.y) / K; keep(b); pan = m; b.hand = Date.now(); redraw(b); return; }
    }
    const L = b.live; if (!L && e.pointerType === 'mouse' && tool === 's') { const [x, y] = at(e), c = corner(x, y); cv.style.cursor = c ? (c[0] === 0) === (c[1] === 1) ? 'nwse-resize' : 'nesw-resize' : shown(b).some(s => touches(s.d, x, y, 6)) ? 'move' : ''; }
    if (!L || L.ptr !== e.pointerId) return; e.preventDefault(); b.hand = Date.now(); b.el.classList.add('drawing');
    if (L.mode === 's') { const [x, y] = at(e); if (L.at) { const [ax, ay, cx, cy] = L.at, f = Math.max(.08, Math.min(12, ((x - ax) * (cx - ax) + (y - ay) * (cy - ay)) / ((cx - ax) ** 2 + (cy - ay) ** 2 || 1))); L.d = shift(L.s.d, 0, 0, f, ax, ay); } else L.d = shift(L.s.d, x - L.x, y - L.y); L.moved = true; return over(b); }
    const evs = e.getCoalescedEvents?.() || [], list = evs.length ? evs : [e];
    if (L.list) { let hit = false; for (const v of list) { const [x, y] = at(v), n = Math.max(1, Math.ceil(Math.hypot(x - L.x, y - L.y) / (L.r * .7))), ox = L.x, oy = L.y; for (let i = 1; i <= n; i++) hit = wipe(L, ox + (x - ox) * i / n, oy + (y - oy) * i / n) || hit; L.x = x; L.y = y; } hit ? redraw(b) : over(b); return; }
    const d = L.d;
    if (d.p.length === 4 && /[lre]/.test(d.t)) { let [x, y] = at(e); if (e.shiftKey) { const dx = x - L.x, dy = y - L.y; if (d.t === 'l') { if (Math.abs(dx) > Math.abs(dy)) y = L.y; else x = L.x; } else { const m = Math.max(Math.abs(dx), Math.abs(dy)); x = L.x + Math.sign(dx || 1) * m; y = L.y + Math.sign(dy || 1) * m; } } d.p[2] = r1(x); d.p[3] = r1(y); over(b); return tell(b, L); }
    for (const v of list) { const [x, y] = at(v), i = d.p.length - 3; if (Math.hypot(x - d.p[i], y - d.p[i + 1]) < 1.8 / b.view.k || d.p.length > 15000) continue; d.p.push(r1(x), r1(y), Math.round((press(v) * .6 + d.p[i + 2] * .4) * 100) / 100); if (d.t === 'p') { b.tg.strokeStyle = INK[d.c][1]; b.tg.lineCap = 'round'; piece(b.tg, d, d.p.length - 3); } }
    if (d.t === 'h') over(b); tell(b, L);
  });
  const end = (e, lost) => {
    b.el.classList.remove('drawing'); fingers.delete(e.pointerId); pan = fingers.size > 1 ? two() : null; const L = b.live; if (!L || L.ptr !== e.pointerId) return; if (lost && L.type === 'touch') return drop();
    if (L.mode === 's') { b.live = null; if (L.moved && !lost && JSON.stringify(L.d.p) !== JSON.stringify(L.s.d.p)) { b.sel = L.id; change(b, [{id: L.id, page: b.page, d: L.d}], [L.s]); } return redraw(b); }
    if (L.list) { b.live = null; const had = new Set(L.from.map(s => s.id)), has = new Set(L.list.map(s => s.id)), del = L.from.filter(s => !has.has(s.id)), add = L.list.filter(s => !had.has(s.id)); if (del.length) change(b, add, del); return redraw(b); }
    if (/[lre]/.test(L.d.t) && Math.hypot(L.d.p[2] - L.d.p[0], L.d.p[3] - L.d.p[1]) < 4) return drop();
    tell(b, L, true); b.live = null; change(b, [{id: L.id, page: b.page, d: L.d}], []); paint(b.g, L.d); over(b);
  };
  cv.addEventListener('pointerup', e => end(e)); cv.addEventListener('pointercancel', e => end(e, true));
  cv.addEventListener('wheel', e => { e.preventDefault(); if (b.shut || !b.k) return; b.hand = Date.now(); const [x, y] = at(e); if (e.ctrlKey || e.metaKey) zoom(b, Math.exp(-e.deltaY / 300), x, y); else { const v = b.view, K = b.k * v.k; const u = e.deltaMode ? 30 : 1; v.x += e.deltaX * u / K; v.y += e.deltaY * u / K; keep(b); b.typing?.place(); redraw(b); } }, {passive: false});
  cv.addEventListener('dblclick', e => { const s = b.sel && b.map.get(b.sel); if (tool === 's' && s?.d.t === 'x') { b.sel = null; type(b, s.d.p[0], s.d.p[1], s); } });
  // Safari on the iPad scrolls and selects text with touch events, so they are stopped on the board.
  ['touchstart', 'touchmove'].forEach(t => cv.addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, {passive: false})); ['contextmenu', 'selectstart', 'dragstart'].forEach(t => cv.addEventListener(t, e => e.preventDefault()));
}
function type(b, x, y, old) { // old: the text that is being changed
  const t = document.createElement('textarea'), size = () => old && !t.sized ? old.d.s : [26, 38, 60][wide], hue = () => old && !t.sized ? old.d.c : ink; t.className = 'btype'; t.rows = 1; t.maxLength = 500; t.setAttribute('aria-label', 'Text on the board'); t.setAttribute('autocomplete', 'off'); t.placeholder = 'Type here';
  if (old) { t.value = old.d.v; b.map.set(old.id, {...old, gone: true}); redraw(b); } else y -= size() * .5; b.q('.bstage').append(t); let gone = false;
  t.place = () => { const k = b.k * b.view.k; Object.assign(t.style, {left: (x - b.view.x) * k + 'px', top: (y - b.view.y) * k + 'px', fontSize: size() * k + 'px', color: INK[hue()][1]}); const l = t.value.split('\n'); t.rows = l.length; t.style.width = Math.max(200, wideOf({v: t.value || ' ', s: size()}) * k + size() * k) + 'px'; };
  t.look = () => { t.sized = true; t.place(); }; t.done = () => {
    if (gone) return; gone = true; b.typing = null; t.remove(); if (b.shut) return; const v = t.value.replace(/\s+$/, ''), d = {t: 'x', c: hue(), w: 0, s: size(), z: old ? old.d.z : Math.round(Date.now() + b.off), p: [r1(x), r1(y)], v}; if (old) b.map.set(old.id, old);
    if (old && v === old.d.v && !t.sized) return redraw(b); if (v || old) { change(b, v ? [{id: uid(), page: b.page, d}] : [], old ? [old] : []); redraw(b); }
  };
  t.oninput = t.place; t.onblur = () => setTimeout(() => { if (document.activeElement !== t && !b.el.contains(document.activeElement)) t.done(); }, 150);
  b.typing = t; t.place(); setTimeout(() => { t.focus(); t.setSelectionRange(t.value.length, t.value.length); }, 0);
}
addEventListener('keydown', e => {
  const b = B; if (!b) return; const typing = /^(input|textarea|select)$/i.test(e.target.tagName || '');
  if ((e.metaKey || e.ctrlKey) && /^[zy]$/i.test(e.key) && !typing) { e.preventDefault(); /y/i.test(e.key) || e.shiftKey ? step(b, b.redo, b.undo, false) : step(b, b.undo, b.redo, true); bar(b); }
  else if (b.typing && (e.key === 'Escape' || (e.key === 'Enter' && (e.metaKey || e.ctrlKey)))) { e.preventDefault(); b.typing.done(); bar(b); } // Enter alone starts a new line
  else if (!typing && e.key === 'PageDown') { e.preventDefault(); go(b, b.page + 1); } else if (!typing && e.key === 'PageUp') { e.preventDefault(); go(b, b.page - 1); }
  else if (!typing && !b.shut && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const k = e.key.toLowerCase(), t = Object.keys(tip).find(x => tip[x].toLowerCase() === k), press = v => { e.preventDefault(); click(b, {target: b.q(`[data-k="${v}"]`)}); };
    if (t) press('t-' + t); else if (k === 'h') press('hide'); else if (k === 'f' && !b.q('[data-k=full]').hidden) press('full'); else if (k === 'i') press('img'); else if ((k === 'delete' || k === 'backspace') && b.sel) press('del');
    else if (k === 'escape') { if (b.el.querySelector('[data-pop]:not([hidden])')) pop(b); else { b.sel = null; over(b); } }
    else if (/^arrow(up|down)$/.test(k)) { e.preventDefault(); b.hand = Date.now(); b.view.y += (k === 'arrowdown' ? 80 : -80) / (b.k * b.view.k); keep(b); redraw(b); } else if (k === 'arrowright') go(b, b.page + 1); else if (k === 'arrowleft') go(b, b.page - 1);
  }
  if (e.key === 'Tab') { const f = [...b.el.querySelectorAll('button,textarea')].filter(x => x.offsetParent && !x.disabled), a = f[0], z = f.at(-1); if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  e.stopPropagation();
}, true);
document.addEventListener('visibilitychange', () => { if (B && !document.hidden) later(B, 0); });
addEventListener('pagehide', () => { if (B?.out.size) pull(B, true); });
return {open, close, pdf, download, fileName, postTo, get current() { return B; }};
})();
