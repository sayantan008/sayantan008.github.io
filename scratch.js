// Scratch paper: a drawing sheet under every problem, for a finger, an Apple Pencil (or other pen) and a mouse.
// Drawings are kept as strokes in this browser only (IndexedDB). Nothing is sent to the server.
//   Scratch.attach(holder, {key, user, head, pic, done})  shows the sheet of one problem inside holder
//   Scratch.picture(key, user)                            a read-only picture of a saved sheet, or null
// All positions are in units of 1/1000 of the sheet's width, so a drawing fits after the iPad is turned.
window.Scratch = (() => {
  const W = 1000, BASE = 460, MORE = 360, MAXH = 6000, KEEP = 200;
  // Ink colours as [light theme, dark theme].
  const INK = [['Ink', '#111333', '#eceefe'], ['Blue', '#1d2bd8', '#8f9bff'], ['Red', '#d43a1c', '#ff8a70'], ['Green', '#0b7a4b', '#5fd6a0']];
  const svg = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    pen: svg('<path d="M4 20l1.2-4.6L16.6 4a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.800z"/><path d="M14.500 6.200l3.300 3.300"/>'),
    line: svg('<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.600"/><circle cx="19" cy="5" r="1.600"/>'),
    rub: svg('<path d="M8.500 19.500l-4.700-4.700a1.800 1.800 0 0 1 0-2.600l7.900-7.900a1.800 1.800 0 0 1 2.600 0l5.400 5.400a1.800 1.800 0 0 1 0 2.600l-7.200 7.200z"/><path d="M8 8l7.600 7.600M8.500 19.500H20"/>'),
    undo: svg('<path d="M9 7L4.500 11.500 9 16"/><path d="M5 11.500h9a5 5 0 0 1 0 10h-2"/>'),
    redo: svg('<path d="M15 7l4.500 4.500L15 16"/><path d="M19 11.500h-9a5 5 0 0 0 0 10h2"/>'),
    big: svg('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>')
  };
  const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const coarse = () => matchMedia('(pointer: coarse)').matches;
  const small = () => innerWidth < 700;
  const pref = { get(k, d) { try { return localStorage.getItem('sheet.' + k) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('sheet.' + k, v); } catch {} } };

  /* ---------- storage on this device ---------- */
  const mem = new Map();
  let dbp = null;
  const db = () => dbp ??= new Promise(ok => {
    try {
      const r = indexedDB.open('scratch', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('sheets', {keyPath: 'id'}).createIndex('at', 'at');
      r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null);
    } catch { ok(null); }
  });
  const run = async (mode, f) => {
    const d = await db(); if (!d) return null;
    return new Promise(ok => { try { const t = d.transaction('sheets', mode), q = f(t.objectStore('sheets')); t.oncomplete = () => ok(q?.result ?? null); t.onerror = t.onabort = () => ok(null); } catch { ok(null); } });
  };
  const idOf = (key, user) => `${user || ''}|${key}`;
  async function load(id) { return mem.get(id) || await run('readonly', s => s.get(id)); }
  let puts = 0;
  async function store(rec) {
    mem.set(rec.id, rec); if (mem.size > 60) mem.delete(mem.keys().next().value);
    await run('readwrite', s => s.put(rec));
    if (puts++ % 25) return;
    // Keep the newest sheets, so the browser's space never fills up.
    const n = await run('readonly', s => s.count()); if (!(n > KEEP)) return;
    let extra = n - KEEP;
    await run('readwrite', s => { s.index('at').openCursor().onsuccess = e => { const c = e.target.result; if (c && extra-- > 0) { c.delete(); c.continue(); } }; });
  }

  /* ---------- drawing ---------- */
  // A stroke is {c: colour, w: width, p: [x, y, pressure, x, y, pressure, ...]}.
  const width = (st, i) => st.w * (0.45 + 1.1 * st.p[i + 2]);
  function piece(g, st, i) { // the part of the stroke that ends at point i, smoothed through the midpoints
    const p = st.p, a = i - 3, b = i - 6;
    g.lineWidth = Math.max(.8, (width(st, a) + width(st, i)) / 2);
    g.beginPath();
    if (b < 0) { g.moveTo(p[a], p[a + 1]); g.lineTo((p[a] + p[i]) / 2, (p[a + 1] + p[i + 1]) / 2); }
    else { g.moveTo((p[b] + p[a]) / 2, (p[b + 1] + p[a + 1]) / 2); g.quadraticCurveTo(p[a], p[a + 1], (p[a] + p[i]) / 2, (p[a + 1] + p[i + 1]) / 2); }
    g.stroke();
  }
  function tail(g, st) { // the last half step, or a dot
    const p = st.p, i = p.length - 3; g.lineWidth = Math.max(.8, width(st, i)); g.beginPath();
    if (i < 3) { g.moveTo(p[0], p[1]); g.lineTo(p[0] + .01, p[1]); } else { g.moveTo((p[i - 3] + p[i]) / 2, (p[i - 2] + p[i + 1]) / 2); g.lineTo(p[i], p[i + 1]); }
    g.stroke();
  }
  function paint(g, st, theme) {
    g.strokeStyle = INK[st.c][theme ? 2 : 1]; g.lineCap = g.lineJoin = 'round';
    for (let i = 3; i < st.p.length; i += 3) piece(g, st, i);
    tail(g, st);
  }
  const bottom = list => { let m = 0; for (const s of list) for (let i = 1; i < s.p.length; i += 3) if (s.p[i] > m) m = s.p[i]; return m; };
  // Does the line from the point before i to point i pass within r of (x, y)?
  function near(p, i, x, y, r) {
    const ax = p[i - 3], ay = p[i - 2], dx = p[i] - ax, dy = p[i + 1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    return (ax + t * dx - x) ** 2 + (ay + t * dy - y) ** 2 < r * r;
  }
  // Rub out what lies within r of (x, y): strokes are cut, not removed whole.
  function rub(list, x, y, r) {
    let hit = false; const out = [];
    for (const s of list) {
      const p = s.p; let cur = [], cut = false;
      for (let i = 0; i < p.length; i += 3) {
        const on = (p[i] - x) ** 2 + (p[i + 1] - y) ** 2 < r * r;
        if (on || (i && near(p, i, x, y, r))) { cut = true; if (cur.length > 3) out.push({c: s.c, w: s.w, p: cur}); cur = []; }
        if (!on) cur.push(p[i], p[i + 1], p[i + 2]);
      }
      if (!cut) out.push(s); else { hit = true; if (cur.length > 3) out.push({c: s.c, w: s.w, p: cur}); }
    }
    return hit ? out : list;
  }

  /* ---------- one sheet ---------- */
  let cur = null, pen = pref.get('pen', '') === '1';
  let tool = 'pen', ink = 0, thick = false, finger = pref.get('finger', '') === '1';

  function build(o) {
    const el = document.createElement('section');
    el.className = 'sheet'; el.setAttribute('aria-label', 'Scratch paper');
    const b = (id, label, body, extra = '') => `<button type="button" data-k="${id}" aria-label="${label}" title="${label}" ${extra}>${body}</button>`;
    el.innerHTML = `<div class="shhead"><button type="button" class="shtoggle" data-k="toggle"><b>Scratch paper</b><span></span></button>${b('big', 'Full screen', IC.big + '<span>Full screen</span>')}</div>
      <div class="shbody"><div class="shprob" tabindex="0"></div><div class="shmain">
        <div class="shbar" role="toolbar" aria-label="Drawing tools">
          <span class="g">${b('pen', 'Pen', IC.pen)}${b('line', 'Straight line', IC.line)}${b('rub', 'Eraser', IC.rub)}</span>
          <span class="g inks">${INK.map((c, i) => b('ink' + i, c[0] + ' colour', `<i style="background:light-dark(${c[1]},${c[2]})"></i>`)).join('')}${b('thick', 'Thicker pen', '<i class="th"></i>')}</span>
          <span class="g hist">${b('undo', 'Undo', IC.undo)}${b('redo', 'Redo', IC.redo)}</span>
          <span class="g wide">${b('clear', 'Clear the paper', 'Clear')}${b('finger', 'Let a finger draw too', 'Finger draws')}${b('pic', 'Put the problem\'s picture on the paper', 'Copy picture')}${b('last', 'Bring back the paper from your last try', 'My last paper')}${b('more', 'Make the paper longer', 'More paper')}</span>
          <span class="g end"><span class="shclock" aria-hidden="true"></span>${b('close', 'Close full screen', 'Done')}</span>
        </div>
        <div class="shscroll"><div class="shpaper"><div class="shpic"></div><canvas></canvas></div></div>
        <p class="shhint"></p></div></div>`;
    const q = s => el.querySelector(s), cv = q('canvas'), g = cv.getContext('2d'), paper = q('.shpaper'), scroller = q('.shscroll');
    const s = {o, el, id: idOf(o.key, o.user), list: [], back: [], fwd: [], extra: 0, pic: false, prev: null, open: false, big: false, live: null, k: 1, h: 0, dead: false, ready: false};

    const visible = () => s.big || s.open;
    function size(force) {
      if (!visible() || !el.isConnected) return;
      const w = paper.clientWidth; if (!w) return;
      const k = w / W, pic = s.pic ? q('.shpic').offsetHeight / k + 60 : 0;
      const room = s.big ? scroller.clientHeight / k - 2 : BASE;
      const h = Math.min(MAXH, Math.max(room, bottom(s.list) + 120, pic, BASE) + s.extra);
      if (!force && Math.abs(k - s.k) < 1e-4 && Math.abs(h - s.h) < 1) return;
      s.k = k; s.h = h;
      // iPads refuse very large canvases, so long sheets use a slightly coarser grid of pixels.
      const css = [w, h * k], r = Math.min(devicePixelRatio || 1, 2.5, Math.sqrt(12e6 / (css[0] * css[1])));
      paper.style.height = css[1] + 'px'; paper.style.setProperty('--g', 40 * k + 'px');
      cv.width = Math.round(css[0] * r); cv.height = Math.round(css[1] * r); s.r = r;
      draw();
    }
    function draw() {
      const t = dark(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(s.k * s.r, 0, 0, s.k * s.r, 0, 0);
      for (const st of s.list) paint(g, st, t);
      if (s.live?.st) paint(g, s.live.st, t);
    }
    function bar() {
      const on = (k, v) => { const x = q(`[data-k="${k}"]`); x.classList.toggle('on', v); x.setAttribute('aria-pressed', v); };
      ['pen', 'line', 'rub'].forEach(k => on(k, tool === k)); INK.forEach((_, i) => on('ink' + i, ink === i && tool !== 'rub')); on('thick', thick); on('finger', finger); on('pic', s.pic);
      q('[data-k="undo"]').disabled = !s.back.length; q('[data-k="redo"]').disabled = !s.fwd.length; q('[data-k="clear"]').disabled = !s.list.length;
      q('[data-k="pic"]').hidden = !o.pic; q('[data-k="last"]').hidden = !s.prev; q('[data-k="finger"]').hidden = !pen;
      cv.dataset.tool = tool;
      q('.shhint').textContent = pen && !finger ? 'Draw with your pencil. Your hand leaves no marks. Scroll the paper with two fingers.' : coarse() ? 'Draw with a finger or a pencil. Scroll the paper with two fingers.' : 'Hold the mouse button and draw. Ctrl+Z or Cmd+Z takes back the last line.';
      q('.shtoggle').setAttribute('aria-expanded', visible());
      q('.shtoggle span').textContent = small() ? (s.list.length ? 'Open my work' : 'Open') : s.open ? 'Hide' : s.list.length ? 'Show my work' : 'Show';
      el.classList.toggle('open', s.open); el.classList.toggle('full', s.big);
    }
    let timer = 0;
    const record = () => ({id: s.id, at: Date.now(), list: s.list, pic: s.pic, extra: s.extra, prev: s.prev});
    function save(now) { if (!s.ready) return; clearTimeout(timer); if (now) { if (s.dirty) { s.dirty = false; store(record()); } } else { s.dirty = true; timer = setTimeout(() => save(true), 600); } }
    function change(list) { if (list === s.list) return; s.back.push(s.list); if (s.back.length > 80) s.back.shift(); s.fwd = []; s.list = list; bar(); save(); }
    function setPic(v) { s.pic = v; q('.shpic').innerHTML = v ? o.pic : ''; q('.shpic').querySelectorAll('img').forEach(i => { i.onload = () => size(true); i.draggable = false; }); }

    /* pointer input */
    const touches = new Map(); let pan = null;
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / s.k, (e.clientY - r.top) / s.k]; };
    const press = e => e.pointerType === 'pen' && e.pressure ? Math.min(1, e.pressure) : .5;
    const round = v => Math.round(v * 10) / 10;
    function drop() { // forget the stroke in progress
      if (!s.live) return; if (s.live.from) s.list = s.live.from; s.live = null; draw();
    }
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button) return;
      e.preventDefault();
      if (e.pointerType === 'pen' && !pen) { pen = true; pref.set('pen', '1'); bar(); }
      if (e.pointerType === 'touch') {
        touches.set(e.pointerId, [e.clientX, e.clientY]);
        if (touches.size === 2 && s.live?.type !== 'pen') { if (s.live) drop(); pan = mid(); }
        if (touches.size > 1 || (pen && !finger)) { try { cv.setPointerCapture(e.pointerId); } catch {} return; }
      }
      if (s.live) { if (e.pointerType === 'pen' && s.live.type === 'touch') drop(); else return; } // the pencil wins over a resting hand
      try { cv.setPointerCapture(e.pointerId); } catch {}
      const [x, y] = at(e);
      s.live = {id: e.pointerId, type: e.pointerType, from: s.list, x, y};
      // The eraser end of a pen (button 5) rubs out whatever tool is chosen.
      s.live.mode = e.pointerType === 'pen' && (e.buttons & 32) ? 'rub' : tool;
      if (s.live.mode === 'rub') { s.list = rub(s.list, x, y, 16); draw(); }
      else { s.live.st = {c: ink, w: thick ? 7 : 3.2, p: [round(x), round(y), round(press(e))]}; const c = s.live.st; g.strokeStyle = INK[c.c][dark() ? 2 : 1]; g.lineCap = g.lineJoin = 'round'; tail(g, c); }
      active = s;
    });
    const mid = () => { const v = [...touches.values()]; return [(v[0][0] + v[1][0]) / 2, (v[0][1] + v[1][1]) / 2]; };
    cv.addEventListener('pointermove', e => {
      if (touches.has(e.pointerId)) {
        touches.set(e.pointerId, [e.clientX, e.clientY]);
        if (pan && touches.size === 2) { const m = mid(), dy = pan[1] - m[1]; pan = m; if (s.big) scroller.scrollTop += dy; else scrollBy({top: dy, behavior: 'instant'}); return; }
      }
      const L = s.live; if (!L || L.id !== e.pointerId) return;
      e.preventDefault();
      const evs = e.getCoalescedEvents?.() || [], list = evs.length ? evs : [e];
      if (L.mode === 'rub') {
        for (const v of list) { const [x, y] = at(v), n = Math.max(1, Math.ceil(Math.hypot(x - L.x, y - L.y) / 10)); for (let i = 1; i <= n; i++) s.list = rub(s.list, L.x + (x - L.x) * i / n, L.y + (y - L.y) * i / n, 16); L.x = x; L.y = y; }
        draw(); return;
      }
      const st = L.st;
      if (L.mode === 'line') {
        let [x, y] = at(e); if (e.shiftKey) { if (Math.abs(x - L.x) > Math.abs(y - L.y)) y = L.y; else x = L.x; }
        const n = Math.max(1, Math.ceil(Math.hypot(x - L.x, y - L.y) / 8)); st.p = [];
        for (let i = 0; i <= n; i++) st.p.push(round(L.x + (x - L.x) * i / n), round(L.y + (y - L.y) * i / n), .5);
        draw(); return;
      }
      for (const v of list) {
        const [x, y] = at(v), i = st.p.length - 3; if (Math.hypot(x - st.p[i], y - st.p[i + 1]) < 1.6) continue;
        st.p.push(round(x), round(y), round(press(v) * .6 + st.p[i + 2] * .4)); piece(g, st, st.p.length - 3);
      }
    });
    function end(e, lost) {
      touches.delete(e.pointerId); if (touches.size < 2) pan = null;
      const L = s.live; if (!L || L.id !== e.pointerId) return;
      if (lost && L.type === 'touch') return drop(); // the system took the touch over
      s.live = null; const now = s.list; s.list = L.from;
      change(L.st ? [...L.from, L.st] : now); draw();
      if (bottom(s.list) > s.h - 60 && s.h < MAXH) size();
    }
    cv.addEventListener('pointerup', e => end(e)); cv.addEventListener('pointercancel', e => end(e, true));
    // Safari on the iPad scrolls and selects text with touch events, so they are stopped on the paper.
    ['touchstart', 'touchmove'].forEach(t => cv.addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, {passive: false}));
    ['contextmenu', 'selectstart', 'dragstart'].forEach(t => cv.addEventListener(t, e => e.preventDefault()));

    s.undo = () => { if (s.back.length && !s.live) { s.fwd.push(s.list); s.list = s.back.pop(); bar(); draw(); save(); } };
    s.redo = () => { if (s.fwd.length && !s.live) { s.back.push(s.list); s.list = s.fwd.pop(); bar(); draw(); save(); } };
    function big(v) {
      if (s.big === v) return; s.big = v;
      if (v) {
        s.y = scrollY; s.focus = document.activeElement; q('.shprob').innerHTML = o.head(); document.body.append(el); document.documentElement.classList.add('sheetbig');
        clock(); s.tick = setInterval(clock, 500); q('[data-k="close"]').focus({preventScroll: true});
      } else {
        clearInterval(s.tick); document.documentElement.classList.remove('sheetbig'); q('.shprob').innerHTML = '';
        if (s.home?.isConnected) s.home.append(el); scrollTo(0, s.y || 0);
      }
      el.setAttribute('role', v ? 'dialog' : 'region'); v ? el.setAttribute('aria-modal', 'true') : el.removeAttribute('aria-modal');
      bar(); size(true);
    }
    function clock() { const c = document.querySelector('#clock'); q('.shclock').textContent = c ? c.textContent : ''; }
    s.big_ = big;
    el.addEventListener('click', e => {
      const k = e.target.closest('[data-k]')?.dataset.k; if (!k) return; active = s;
      if (k === 'toggle') { if (small()) return big(true); s.open = !s.open; pref.set('open', s.open ? '1' : '0'); bar(); size(true); }
      else if (/^(pen|line|rub)$/.test(k)) tool = k;
      else if (/^ink/.test(k)) { ink = +k[3]; if (tool === 'rub') tool = 'pen'; }
      else if (k === 'thick') thick = !thick;
      else if (k === 'finger') { finger = !finger; pref.set('finger', finger ? '1' : '0'); }
      else if (k === 'undo') s.undo(); else if (k === 'redo') s.redo();
      else if (k === 'clear') { change([]); draw(); }
      else if (k === 'pic') { setPic(!s.pic); save(); size(true); }
      else if (k === 'more') { s.extra = Math.min(MAXH, s.extra + MORE); save(); size(); if (s.big) scroller.scrollTop = scroller.scrollHeight; }
      else if (k === 'last') { const p = s.prev; s.prev = null; change(p.list); setPic(p.pic); size(true); }
      else if (k === 'big') big(true); else if (k === 'close') big(false);
      bar();
    });
    s.drop = () => { save(true); if (s.big) big(false); clearInterval(s.tick); ro.disconnect(); s.dead = true; el.remove(); };
    s.flush = () => save(true); s.size = size; s.draw = draw;
    const ro = new ResizeObserver(() => { size(); bar(); }); ro.observe(scroller);
    s.open = !small() && pref.get('open', '1') === '1';
    bar();
    load(s.id).then(r => {
      if (s.dead) return; s.ready = true;
      if (r) {
        // The problem was answered before: start on clean paper, so the old work does not give the answer away.
        if (o.done) s.prev = r.list.length ? {list: r.list, pic: r.pic} : r.prev || null;
        else { s.list = s.list.length ? [...r.list, ...s.list] : r.list; s.extra = r.extra || 0; s.prev = r.prev || null; if (r.pic && o.pic) setPic(true); }
      }
      if (s.list.length && s.dirty !== true && !r) save();
      bar(); size(true);
    });
    return s;
  }

  let active = null;
  function attach(holder, o) {
    if (!holder) return;
    const id = idOf(o.key, o.user);
    if (cur && cur.id !== id) { cur.drop(); cur = active = null; }
    cur ??= build(o);
    cur.o.head = o.head; cur.home = holder;
    if (!cur.big) { holder.append(cur.el); cur.size(); }
  }
  // Called after every page change: puts the sheet away when its problem is no longer on the page.
  function tidy() { if (cur && !cur.home?.isConnected) { cur.drop(); cur = active = null; } }
  async function picture(key, user) {
    if (cur?.id === idOf(key, user)) cur.flush();
    const r = await load(idOf(key, user)); if (!r?.list?.length) return null;
    const h = Math.min(MAXH, Math.max(160, bottom(r.list) + 40)), c = document.createElement('canvas'), k = Math.min(1.4, Math.sqrt(5e6 / (W * h)));
    c.width = W * k; c.height = h * k; c.className = 'shshot'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Your scratch paper');
    const go = () => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(k, 0, 0, k, 0, 0); const t = dark(); r.list.forEach(s => paint(g, s, t)); };
    go(); c.redraw = go; return c;
  }

  // Ctrl+Z, and full screen keeps the answer keys (A to E, Enter, arrows) away from the page behind it.
  addEventListener('keydown', e => {
    if (!cur) return;
    const typing = /^(input|textarea|select)$/i.test(e.target.tagName || '');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !typing && (cur.big || active === cur)) { e.preventDefault(); e.stopPropagation(); e.shiftKey ? cur.redo() : cur.undo(); return; }
    if (!cur.big) return;
    if (e.key === 'Escape') { e.preventDefault(); cur.big_(false); }
    if (e.key === 'Tab') { // stay inside the dialog
      const f = [...cur.el.querySelectorAll('.shprob,button')].filter(x => x.offsetParent && !x.disabled), a = f[0], z = f.at(-1);
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    e.stopPropagation();
  }, true);
  const repaint = () => { cur?.draw(); document.querySelectorAll('.shshot').forEach(c => c.redraw?.()); };
  new MutationObserver(repaint).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', repaint);
  addEventListener('pagehide', () => cur?.flush()); document.addEventListener('visibilitychange', () => { if (document.hidden) cur?.flush(); });
  return {attach, tidy, picture, get current() { return cur; }};
})();
