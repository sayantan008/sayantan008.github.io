// Front page, Julia set, and one page per contest. Content lives in contests.js; app.js calls Front.render().
{
const C = window.CONTESTS, $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const LET = 'ABCDE', mx = (s, big) => TX.mix(s, big), au = s => /\$/.test(s) ? TX.mix(s) : TX.auto(s);
const AMC8 = {name: 'AMC 8', short: 'The first step into contests', who: 'Grade 8 and below', color: ['#1d2bd8', '#4a57ff', '#0d158f', '#8f99ff'], order: 2, dates: [{s: [2027, 1, 21], e: [2027, 1, 27], t: 'AMC 8', l: 'January 21 to 27, 2027'}]};
const ALL = {amc8: AMC8, ...C};
const OLY = Object.keys(ALL).filter(k => ALL[k].order).sort((a, b) => ALL[a].order - ALL[b].order);
// Theme per page: [name used in front.css, Google font to load]
const THEME = {ukmt: ['rings', 'Bitter:wght@600;800'], putnam: ['ruled', 'Cormorant+Garamond:wght@600;700'], sat: ['bubbles', 'Manrope:wght@600;800'], apcalc: ['slope', 'Archivo:wght@600;800'], calculus: ['curve', 'Literata:opsz,wght@7..72,500;7..72,700'], linalg: ['matrix', 'IBM+Plex+Sans:wght@500;700'], kangaroo: ['hops', 'Baloo+2:wght@600;800'], cemc: ['plus', 'Lexend:wght@500;700'], mathcounts: ['scoreboard', 'Rubik:wght@700;900'], amc10: ['tiles'], amc12: ['waves', 'Sora:wght@600;800'], aime: ['orbits', 'Syne:wght@600;800'], usajmo: ['notebook', 'Fraunces:ital,opsz,wght@1,9..144,600'], usamo: ['blueprint', 'Space+Grotesk:wght@500;700'], imo: ['chalk', 'Kalam:wght@400;700'], other: ['lattice'], school: ['graph', 'Nunito:wght@700;900'], college: ['lecture', 'Spectral:wght@500;600']};
function loadFont(f) { if (!f || document.querySelector(`link[data-f="${f}"]`)) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.f = f; l.href = `https://fonts.googleapis.com/css2?family=${f}&display=swap`; document.head.append(l); }
const GROUPS = {olympiad: OLY, schools: Object.keys(C).filter(k => C[k].group === 'school'), colleges: Object.keys(C).filter(k => C[k].group === 'college')};
const groupOf = k => ALL[k] ? (ALL[k].group === 'school' ? 'schools' : ALL[k].group === 'college' ? 'colleges' : 'olympiad') : GROUPS[k] ? k : '';
const CHOOSE = {olympiad: ['Which contest?', 'Each one has its own page, countdown and syllabus.', 'Not sure? In grade 8 or below, start with AMC 8. In grade 9 or 10, start with AMC 10.'],
  schools: ['Which school section?', 'Each one has its own page, practice problems and tests.', 'Not sure? Start with School math. It covers what you do in class.'],
  colleges: ['Which college section?', 'Each one has its own page, practice problems and tests.', 'Not sure? Start with College math. It covers the first-year courses together.']};
const FRONT = ['', 'front', 'paths', 'about', 'olympiad', 'schools', 'colleges'];
const parse = s => Object.entries(s).map(([t, v]) => [t, v.split(' | ').map(x => { const i = x.indexOf(': '); return [x.slice(0, i), x.slice(i + 2)]; })]);

/* ---------- dates and countdowns ---------- */
const at = (d, end) => new Date(d[0], d[1] - 1, d[2], end ? 23 : 0, end ? 59 : 0);
const nextDate = (c, now = new Date()) => (c.dates || []).find(d => at(d.e, true) >= now);
const daysTo = d => { const n = new Date(); return Math.round((at(d.s) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
const parts = t => { let s = Math.max(0, Math.floor((t - Date.now()) / 1000)); const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; return {d, h, m: Math.floor(s / 60), s: s % 60}; };
function countdown(c) {
  if (!c.dates?.length) return '';
  const d = nextDate(c);
  if (!d) return `<div class="cdl rise"><div class="now"><b>Next dates to be announced</b><span>${esc(c.name)}</span></div></div>`;
  if (at(d.s) <= new Date()) return `<div class="cdl rise"><div class="now"><b>${esc(d.t)}: happening now</b><span>${esc(d.l)}. Good luck!</span></div></div>`;
  const p = parts(at(d.s)), cell = (u, l) => `<div class="c"><b data-u="${u}">${String(p[u]).padStart(2, '0')}</b><span>${l}</span></div>`;
  return `<div class="cdl rise" data-cdx="${+at(d.s)}"><div class="cdt"><span class="dot"></span>${esc(d.t)} · ${esc(d.l)}</div><div class="cells">${cell('d', 'days')}<i>:</i>${cell('h', 'hours')}<i>:</i>${cell('m', 'min')}<i>:</i>${cell('s', 'sec')}</div></div>${d.tbc ? `<p class="tbc">${esc(d.tbc)}</p>` : ''}`;
}
setInterval(() => document.querySelectorAll('[data-cdx]').forEach(bl => {
  const p = parts(+bl.dataset.cdx);
  bl.querySelectorAll('b[data-u]').forEach(b => { const v = String(p[b.dataset.u]).padStart(2, '0'); if (b.textContent !== v) { b.textContent = v; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); } });
}), 1000);

/* ---------- Julia set: every pixel is computed on the graphics card at the screen's own resolution ---------- */
const FRAG = `precision highp float;uniform vec2 R,C;uniform float Z,A;
vec3 pal(float t){vec3 a=vec3(.114,.169,.847),b=vec3(.251,.322,.98),c=vec3(1.,.42,.29),d=vec3(1.,.69,.204),e=vec3(1.,.839,.376),f=vec3(1.,.969,.863);
 if(t<.10)return mix(a,b,smoothstep(0.,.10,t));if(t<.34)return mix(b,c,smoothstep(.10,.34,t));if(t<.55)return mix(c,d,smoothstep(.34,.55,t));if(t<.75)return mix(d,e,smoothstep(.55,.75,t));return mix(e,f,smoothstep(.75,1.,t));}
vec3 px(vec2 p){vec2 z=(p-.5*R)*Z/R.x,d=vec2(1.,0.);float m=0.,k=-1.,e=0.;
 for(int i=0;i<200;i++){d=2.*vec2(z.x*d.x-z.y*d.y,z.x*d.y+z.y*d.x);if(abs(d.x)+abs(d.y)>1e12){d*=1e-12;e+=27.631;}z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+C;m=dot(z,z);if(m>1e4){k=float(i);break;}}
 if(k<0.)return vec3(1.,.88,.66);
 float t=pow(clamp((k+1.-log2(log2(m)*.5)-5.)/60.,0.,1.),.7);vec3 c=pal(t);
 vec2 u=vec2(z.x*d.x+z.y*d.y,z.y*d.x-z.x*d.y);float l=length(u);float s=l>0.?dot(u/l,vec2(-.6,.8)):0.;s*=smoothstep(.12,.32,t);
 c=s>0.?mix(c,vec3(1.),s*.38):mix(c,vec3(.478,.07,.243),-s*.5);
 // Detail finer than a pixel (by the distance estimate) fades to its average colour instead of flickering.
 float g=.5*log(m)*exp(.5*log(m)-log(max(l/sqrt(m),1e-20))-e)*R.x/Z;return mix(vec3(1.,.88,.66),c,smoothstep(0.,1.2,g));}
void main(){vec2 f=gl_FragCoord.xy;vec3 c=px(f);if(A>1.5){c=(px(f+vec2(-.375,-.125))+px(f+vec2(.125,-.375))+px(f+vec2(.375,.125))+px(f+vec2(-.125,.375)))*.25;}gl_FragColor=vec4(c,1.);}`;
function julia(cv, out) {
  const g = cv.getContext('webgl', {alpha: false, antialias: false, powerPreference: 'high-performance'});
  const show = (r, i) => { if (out) out.innerHTML = TX.tex(`c=${r.toFixed(3)}${i < 0 ? '-' : '+'}${Math.abs(i).toFixed(3)}\\,i`); };
  if (!g) { cv.getContext('2d'); cv.style.background = 'center/cover url(julia-small.jpg)'; show(-.79, .156); return; }
  const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; };
  const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) { cv.style.background = 'center/cover url(julia-small.jpg)'; return; }
  g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(pr, 'p'), 2, g.FLOAT, false, 0, 0);
  const U = n => g.getUniformLocation(pr, n), uR = U('R'), uC = U('C'), uZ = U('Z'), uA = U('A');
  // c glides along an arc just outside the period-2 disc of the Mandelbrot set, where the spirals live.
  let q = 1, aa = 2, on = true, raf = 0, last = 0, slow = 0, n = 0, t = 0, ph = .638, rr = .2616, tph = ph, trr = rr, held = 0;
  const size = () => { const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 3) * q; cv.width = Math.max(2, Math.round(r.width * k)); cv.height = Math.max(2, Math.round(r.height * k)); g.viewport(0, 0, cv.width, cv.height); };
  const draw = () => { const cr = -1 + rr * Math.cos(ph), ci = rr * Math.sin(ph); g.uniform2f(uR, cv.width, cv.height); g.uniform2f(uC, cr, ci); g.uniform1f(uZ, 3.42 + .1 * Math.sin(t * .21)); g.uniform1f(uA, aa); g.drawArrays(g.TRIANGLES, 0, 3); return [cr, ci]; };
  let shown = 0;
  const step = now => {
    raf = 0; if (!cv.isConnected) { g.getExtension('WEBGL_lose_context')?.loseContext(); return; }
    if (!on || document.hidden) { last = 0; return; }
    const dt = last ? now - last : 16; last = now;
    // Keep it smooth on slower devices: first drop the extra samples, then the resolution.
    n++; if (n > 5) { slow = slow * .9 + dt * .1; if (slow > 42 && n > 25) { n = 6; slow = 16; if (aa > 1) aa = 1; else if (q > .4) { q *= .75; size(); } } }
    t += Math.min(dt, 60) / 1000;
    if (now > held) { tph = .638 + .2 * Math.sin(t * .13); trr = .2616 + .0035 * Math.sin(t * .31); }
    const e = 1 - Math.exp(-Math.min(dt, 60) / 420); ph += (tph - ph) * e; rr += (trr - rr) * e;
    const c = draw(); if (now - shown > 120) { shown = now; show(...c); }
    raf = requestAnimationFrame(step);
  };
  const go = () => { if (!raf && on && !document.hidden && cv.isConnected && !reduced()) raf = requestAnimationFrame(step); };
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); tph = .35 + .75 * (e.clientX - r.left) / r.width; trr = .2575 + .02 * (e.clientY - r.top) / r.height; held = performance.now() + 2500; if (reduced()) { ph = tph; rr = trr; show(...draw()); } });
  new IntersectionObserver(es => { on = es[0].isIntersecting; go(); }).observe(cv);
  document.addEventListener('visibilitychange', go);
  new ResizeObserver(() => { size(); draw(); }).observe(cv);
  size(); show(...draw()); go();
}

/* ---------- drawings ---------- */
const ds = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ln = (p, q) => `M${p}L${q}`;
function tri(A, B, D) {
  const a = ds(B, D), b = ds(A, D), c = ds(A, B), s = (a + b + c) / 2, I = [0, 1].map(i => (a * A[i] + b * B[i] + c * D[i]) / (a + b + c)), r = Math.sqrt((s - a) * (s - b) * (s - c) / s);
  const q = 2 * (A[0] * (B[1] - D[1]) + B[0] * (D[1] - A[1]) + D[0] * (A[1] - B[1])), n = p => p[0] ** 2 + p[1] ** 2;
  const O = [(n(A) * (B[1] - D[1]) + n(B) * (D[1] - A[1]) + n(D) * (A[1] - B[1])) / q, (n(A) * (D[0] - B[0]) + n(B) * (A[0] - D[0]) + n(D) * (B[0] - A[0])) / q];
  return {I, r, O, R: ds(O, A), H: [0, 1].map(i => A[i] + B[i] + D[i] - 2 * O[i])};
}
function doorArt() {
  const N = '#0a0e3d', A = [172, 26], B = [92, 178], D = [318, 178], T = tri(A, B, D);
  const oly = `<circle cx="${T.O[0]}" cy="${T.O[1]}" r="${T.R}" fill="#ff8a6e"/><path d="M${A}L${B}L${D}Z" fill="#fff4ee"/><circle cx="${T.I[0]}" cy="${T.I[1]}" r="${T.r}" fill="#ffc93c"/><path d="${ln(A, mid(B, D))}${ln(B, mid(A, D))}${ln(D, mid(A, B))}" stroke="#1d2bd8" stroke-width="2.5"/><path d="M${A}L${B}L${D}Z" fill="none" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>${[A, B, D].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${N}"/>`).join('')}`;
  let grid = '', d = ''; const Y = x => 52 + (x - 200) ** 2 / 92, m = 2 * 62 / 92;
  for (let x = 8; x < 400; x += 24) grid += `M${x} 0V220`; for (let y = 10; y < 220; y += 24) grid += `M0 ${y}H400`;
  for (let x = 74; x <= 326; x += 4) d += `${d ? 'L' : 'M'}${x} ${Y(x).toFixed(1)}`;
  const sch = `<path d="${grid}" stroke="#e0a800" stroke-opacity=".55" stroke-width="1.5"/><path d="M20 178H384M200 210V14" stroke="#2b2000" stroke-width="3.5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#1d2bd8" stroke-width="7"/><path d="M204 ${Y(262) - 58 * m}L328 ${Y(262) + 66 * m}" stroke="#d93a16" stroke-width="5" stroke-linecap="round"/><circle cx="262" cy="${Y(262)}" r="9" fill="#fff" stroke="#2b2000" stroke-width="4"/>`;
  const z = (x, y) => { const r = Math.hypot(x, y) * 2.1; return r < .01 ? 1 : Math.sin(r * 1.6) / (r * 1.6); }, pt = (x, y) => [200 + (x - y) * 31, 128 + (x + y) * 14 - z(x, y) * 92], q = [], st = .3;
  for (let i = -3; i < 2.99; i += st) for (let j = -3; j < 2.99; j += st) q.push([i + j, [pt(i, j), pt(i + st, j), pt(i + st, j + st), pt(i, j + st)], z(i + st / 2, j + st / 2)]);
  const mix = v => { const t = Math.max(0, Math.min(.999, (v + .22) / 1.1)) * 2, [a, b] = t < 1 ? [[29, 43, 216], [255, 107, 74]] : [[255, 107, 74], [255, 201, 60]]; return `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * (t % 1)))})`; };
  const col = q.sort((a, b) => a[0] - b[0]).map(([, p, v]) => `<path d="M${p.map(k => k.map(n => n.toFixed(1))).join('L')}Z" fill="${mix(v)}" stroke="${N}" stroke-width=".8"/>`).join('');
  return {oly, sch, col};
}
// Notebook page in the same style as the AMC 8 hero, with a different drawing for each contest.
function scene(k, c) {
  const P = [], T = [], F = [], ink = c.color[0], dot = (x, y, f = '#ffc93c', r = 7) => F.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${ink}" stroke-width="2.5"/>`);
  const p = d => P.push(d), t = (x, y, s, z = 20, f = '') => T.push(`<text x="${x}" y="${y}" font-size="${z}" ${f ? `fill="${f}"` : ''} text-anchor="middle">${s}</text>`);
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const fn = (f, a, b, n = 60) => { let d = ''; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; } return d; };
  let title = '';
  if (k === 'mathcounts') { title = '1+4+6+4+1=2^4'; let row = [1]; for (let r = 0; r < 5; r++) { row.forEach((v, i) => { const x = 290 + (i - r / 2) * 62, y = 140 + r * 50; p(circ(x, y, 19)); if (r === 4) F.push(`<circle cx="${x}" cy="${y}" r="17" fill="#ffe7a3"/>`); t(x, y + 7, v); }); row = [1, ...row.slice(1).map((v, i) => v + row[i]), 1]; } }
  else if (k === 'amc10') { title = 'PA\\cdot PB=PC\\cdot PD'; const O = [280, 245], r = 98, on = a => [O[0] + r * Math.cos(a), O[1] + r * Math.sin(a)], A = on(3.5), B = on(.35), G = on(4.4), D = on(1.9); p(circ(...O, r)); p(ln(A, B)); p(ln(G, D)); const den = (A[0] - B[0]) * (G[1] - D[1]) - (A[1] - B[1]) * (G[0] - D[0]), u = ((A[0] - G[0]) * (G[1] - D[1]) - (A[1] - G[1]) * (G[0] - D[0])) / den, X = [A[0] + u * (B[0] - A[0]), A[1] + u * (B[1] - A[1])]; dot(...X); [[A, 'A', -16, 0], [B, 'B', 16, 8], [G, 'C', -4, -10], [D, 'D', -4, 22], [X, 'P', 16, -8]].forEach(([q, s, x, y]) => t(q[0] + x, q[1] + y, s)); }
  else if (k === 'amc12') { title = '\\sin^2\\theta+\\cos^2\\theta=1'; p(circ(200, 245, 76)); p('M108 245H470M200 155V335'); const a = .9, q = [200 + 76 * Math.cos(a), 245 - 76 * Math.sin(a)]; p(ln([200, 245], q)); p(ln(q, [q[0], 245])); p(fn(x => 245 - 76 * Math.sin((x - 300) / 27), 300, 466)); dot(...q); t(222, 238, 'θ', 17); dot(300 + a * 27, q[1], '#ffc93c', 6); }
  else if (k === 'aime') { title = 'z^7=1'; const O = [285, 245], r = 96, w = [...Array(7)].map((_, i) => [O[0] + r * Math.cos(2 * Math.PI * i / 7), O[1] - r * Math.sin(2 * Math.PI * i / 7)]); p('M150 245H425M285 135V358'); p(circ(...O, r)); p('M' + w.map(q => q.map(n => n.toFixed(1))).join('L') + 'Z'); w.forEach(q => dot(...q, '#ffc93c', 6)); t(403, 236, '1', 18); t(w[1][0] + 16, w[1][1] - 6, 'ω', 20); }
  else if (k === 'usajmo') { title = '\\sqrt{ab}\\le\\tfrac{a+b}2'; const x0 = 140, x1 = 430, r = 145, xh = 340, h = Math.sqrt((xh - x0) * (x1 - xh)); p(`M${x0} 300A${r} ${r} 0 0 1 ${x1} 300Z`); p(`M${xh} 300V${300 - h}`); p('M285 300V155'); p(`M${x0} 300L${xh} ${300 - h}L${x1} 300`); dot(xh, 300 - h); t(240, 325, 'a'); t(386, 325, 'b'); t(xh + 16, 250, 'h', 19); t(262, 230, 'R', 17); }
  else if (k === 'usamo') { title = '\\text{O, G, H on one line}'; const A = [240, 135], B = [160, 330], D = [420, 330], S = tri(A, B, D), G = [0, 1].map(i => (A[i] + B[i] + D[i]) / 3), N = mid(S.O, S.H); p(`M${A}L${B}L${D}Z`); p(circ(...N, S.R / 2)); const v = [S.O[0] - S.H[0], S.O[1] - S.H[1]]; p(ln([S.H[0] - v[0] * .5, S.H[1] - v[1] * .5], [S.O[0] + v[0] * .5, S.O[1] + v[1] * .5])); p(`M${A}V330`); [[S.O, 'O'], [G, 'G'], [S.H, 'H']].forEach(([q, s]) => { dot(...q, '#ffc93c', 6); t(q[0] + 15, q[1] - 8, s, 17); }); }
  else if (k === 'imo') { title = '\\text{two colours, one triangle}'; const h = 110 * Math.sqrt(3), X = [170, 335], Y = [280, 335], Z = [390, 335], R = [280, 335 - h], p1 = mid(X, R), q1 = mid(Z, R); p(`M${X}L${Z}L${R}Z`); p(`M${p1}L${q1}L${Y}Z`); [X, Y, Z].forEach(q => dot(...q, '#ff5a3c', 11)); [R, p1, q1].forEach(q => dot(...q, '#4a78ff', 11)); }
  else if (k === 'other') { title = '\\text{5 points, 4 types}'; for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) F.push(`<circle cx="${150 + i * 40}" cy="${140 + j * 40}" r="3" fill="${ink}" opacity=".4"/>`); const q = [[150, 180], [310, 340], [230, 140], [350, 220], [430, 300]]; p(ln(q[0], q[1])); q.forEach(z => dot(...z)); dot(230, 260, '#ff5a3c', 8); t(212, 288, 'M', 18); }
  else if (k === 'kangaroo') { title = '4\\times3=12'; p('M120 300H470'); for (let i = 0; i <= 12; i++) { p(`M${140 + i * 26} 293v14`); if (i % 3 === 0) t(140 + i * 26, 334, i, 17); } for (let j = 0; j < 4; j++) { const a = 140 + j * 78; p(`M${a} 296Q${a + 39} ${190 - j * 14} ${a + 78} 296`); } [0, 3, 6, 9, 12].forEach(i => dot(140 + i * 26, 300)); }
  else if (k === 'cemc') { title = '1+2+\\cdots+n=\\tfrac{n(n+1)}2'; for (let r = 0; r < 6; r++) for (let q = 0; q < 7; q++) dot(170 + q * 40, 150 + r * 36, q <= r ? '#ffc93c' : '#ffb3c0', 11); p('M150 132H430V348H150Z'); let d = 'M190 132'; for (let r = 0; r < 6; r++) d += 'v36' + (r < 5 ? 'h40' : ''); p(d); }
  else if (k === 'ukmt') { title = '1+3+5+7=4^2'; const col = ['#ffc93c', '#f2a3e6', '#9ad7ff', '#b5f0a8']; for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) dot(215 + q * 50, 165 + r * 50, col[Math.max(r, q)], 15); for (let m = 1; m < 4; m++) p(`M${190 + m * 50} 140V${140 + m * 50}H190`); p('M190 140H390V340H190Z'); }
  else if (k === 'putnam') { title = 'e^{\\pi}>\\pi^{e}'; const X = u => 150 + 38 * (u - 1), f = x => { const u = (x - 150) / 38 + 1; return 320 - 440 * Math.log(u) / u; }; p('M130 320H468M150 345V135'); p(fn(f, 150, 462)); p(`M${X(Math.E)} 320V${f(X(Math.E))}`); p(`M${X(Math.PI)} 320V${f(X(Math.PI))}`); dot(X(Math.E), f(X(Math.E))); dot(X(Math.PI), f(X(Math.PI)), '#ff5a3c'); t(X(Math.E) - 6, 344, 'e', 18); t(X(Math.PI) + 8, 344, 'π', 18); t(385, 236, 'y = ln x / x', 17); }
  else if (k === 'sat') { title = 'x=\\tfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}'; const f = x => 318 - 150 * ((x - 300) / 95) ** 2, r = 95 * Math.sqrt(70 / 150); p('M130 248H468M300 350V135'); p(fn(f, 200, 400)); dot(300 - r, 248); dot(300 + r, 248); dot(300, 318, '#ff5a3c'); }
  else if (k === 'apcalc') { title = 'f\'(a)=\\lim_{h\\to0}\\tfrac{f(a+h)-f(a)}h'; const f = x => 330 - 190 * ((x - 140) / 320) ** 2, m = -380 * .5 / 320, y0 = f(300); p('M130 335H468M150 350V135'); p(fn(f, 140, 460)); p(ln([190, y0 + m * (190 - 300)], [440, y0 + m * (440 - 300)])); F.push(`<path d="${ln([300, y0], [420, f(420)])}" stroke="${ink}" stroke-width="2.5" stroke-dasharray="7 7" fill="none"/>`); dot(300, y0); dot(420, f(420), '#ff5a3c'); t(300, 356, 'a', 18); t(420, 356, 'a + h', 17); }
  else if (k === 'calculus') { title = 'e^x=1+x+\\tfrac{x^2}2+\\cdots'; const X = u => 300 + 72 * u, Y = v => 318 - 38 * v; p('M130 318H468M300 350V135'); p(fn(x => Y(Math.exp((x - 300) / 72)), X(-2.2), X(1.58))); F.push(`<path d="${ln([X(-1.6), Y(-.6)], [X(1.6), Y(2.6)])}" stroke="${ink}" stroke-width="2.2" stroke-dasharray="3 7" fill="none"/>`); F.push(`<path d="${fn(x => { const u = (x - 300) / 72; return Y(1 + u + u * u / 2); }, X(-2.2), X(1.6))}" stroke="#ff5a3c" stroke-width="2.6" stroke-dasharray="9 6" fill="none"/>`); dot(300, Y(1)); }
  else if (k === 'linalg') { title = 'Av=\\lambda v'; const O = [175, 325], P = (a, b) => [O[0] + 58 * a, O[1] - 58 * b]; p('M135 325H468M175 350V135'); F.push(`<path d="M${P(0, 0)}L${P(2, 1)}L${P(3, 3)}L${P(1, 2)}Z" fill="#ffc93c" fill-opacity=".45" stroke="${ink}" stroke-width="2"/>`); p(`M${P(0, 0)}L${P(1, 0)}L${P(1, 1)}L${P(0, 1)}Z`); p(ln(P(0, 0), P(3, 3))); dot(...P(1, 1)); dot(...P(3, 3), '#ff5a3c'); t(P(1, 1)[0] + 20, P(1, 1)[1] + 22, 'v', 19); t(P(3, 3)[0] + 26, P(3, 3)[1] + 6, 'Av', 19); }
  else if (k === 'school') { title = 'y=\\tfrac12x+1'; for (let i = 0; i < 8; i++) F.push(`<path d="M${160 + i * 40} 140V350M140 ${150 + Math.min(i, 5) * 40}H460" stroke="${ink}" stroke-opacity=".18"/>`); p('M130 310H465M160 360V130'); p(ln([140, 280], [460, 120])); dot(160, 270); dot(240, 230); dot(320, 190); p('M240 230H320V190'); t(280, 252, '2', 17); t(336, 216, '1', 17); }
  else if (k === 'college') { title = '\\int_a^b f\'(x)\\,dx=f(b)-f(a)'; const f = x => 250 - 62 * Math.sin((x - 130) / 52) - (x - 130) * .1; F.push(`<path d="${fn(f, 200, 380)}L380 335L200 335Z" fill="#ffc93c" fill-opacity=".55"/>`); p('M120 335H470M140 355V130'); p(fn(f, 140, 460)); p(`M200 335V${f(200)}M380 335V${f(380)}`); t(200, 358, 'a'); t(380, 358, 'b'); t(290, 300, '∫', 34); }
  const pc = P.map((d, i) => `<path class="draw" style="animation-delay:${(.2 + i * .16).toFixed(2)}s" d="${d}"/>`).join('');
  return `<svg class="scene" viewBox="0 0 520 420" aria-hidden="true"><defs><filter id="rough"><feTurbulence baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6"/></filter></defs><g transform="rotate(-4 260 210)"><rect x="40" y="30" width="440" height="360" rx="10" fill="#fffdf6" stroke="#e4ddc8"/><g stroke="#e3e6f3">${Array.from({length: 11}, (_, i) => `<path d="M40 ${64 + i * 30}H480"/>`).join('')}</g><path d="M96 30V390" stroke="#ffb3b3" stroke-width="1.5"/><g class="ink">${F.filter(x => !x.startsWith('<circle') || /opacity|ffe7a3/.test(x)).join('')}</g><g fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)">${pc}</g><g class="ink">${F.filter(x => x.startsWith('<circle') && !/opacity|ffe7a3/.test(x)).join('')}</g><g class="ink" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="600" fill="${ink}">${T.join('')}</g></g><g class="pencil" transform="rotate(35 470 90)"><rect x="462" y="20" width="16" height="120" rx="3" fill="#ffc93c" stroke="${ink}" stroke-width="2"/><path d="M462 140 l8 22 l8 -22 Z" fill="#f3d2a0" stroke="${ink}" stroke-width="2"/><path d="M467 154 l3 8 l3 -8 Z" fill="${ink}"/><rect x="462" y="20" width="16" height="14" rx="3" fill="#ff6b4a" stroke="${ink}" stroke-width="2"/></g></svg><div class="stitle" aria-hidden="true">${TX.tex(title)}</div>`;
}

/* ---------- views ---------- */
// Four live drawings. Each entry: name, formula, title, one-line explanation.
const ART4 = [
  ['sun', '\\theta_n=n\\cdot137.5^\\circ,\\quad r_n=\\sqrt n', 'The sunflower', 'Turn by the golden angle, step out a little, and repeat. Seeds pack themselves into spirals.'],
  ['times', 'n\\longmapsto kn\\pmod{240}', 'The times table circle', 'Join every point to its multiple. The two times table draws a heart-shaped curve.'],
  ['fourier', '\\sum_{k\\text{ odd}}\\frac{\\sin kt}k', 'Circles that build a square', 'Add spinning circles of size 1, 1/3, 1/5 and so on, and a smooth curve turns into a square wave.'],
  ['rose', 'r=\\cos\\tfrac{7}{4}\\theta', 'The rose', 'One cosine in polar coordinates opens into petals, one slow turn at a time.']];
function gallery(app) {
  const live = new Set(), TAU = 2 * Math.PI, G = Math.PI * (3 - Math.sqrt(5));
  const draw = {
    sun(g, s, t) { const n = 620, m = s * .46 / Math.sqrt(n), b = 1 + .018 * Math.sin(t * .5), sp = t * .06; for (let i = 1; i < n; i++) { const r = m * Math.sqrt(i), a = i * G * b ** .02 + sp, k = i / n, pulse = 1 + .35 * Math.sin(t * 1.6 - k * 9); g.fillStyle = `hsl(${46 - 38 * k} 100% ${66 - 10 * k}%)`; g.beginPath(); g.arc(s / 2 + r * Math.cos(a), s / 2 + r * Math.sin(a), s * .0068 * pulse * (.7 + .6 * k), 0, TAU); g.fill(); } },
    times(g, s, t) { const N = 240, R = s * .45, k = 2 + (t * .045) % 5, p = i => [s / 2 - R * Math.cos(TAU * i / N), s / 2 - R * Math.sin(TAU * i / N)]; g.lineWidth = s * .0016; for (let i = 0; i < N; i++) { const [x, y] = p(i), [u, v] = p(i * k); g.strokeStyle = `hsla(${215 + 60 * Math.sin(i / N * Math.PI)} 95% 76% / .62)`; g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); } g.strokeStyle = '#8f99ff'; g.lineWidth = s * .004; g.beginPath(); g.arc(s / 2, s / 2, R, 0, TAU); g.stroke(); },
    fourier(g, s, t) { const u = s * .17, w = t * .9, x0 = s * .3, K = 9, f = a => { let y = 0; for (let k = 1; k <= K; k += 2) y += Math.sin(k * a) / k; return y; }; let x = x0, y = s / 2; g.lineWidth = s * .003; for (let k = 1; k <= K; k += 2) { g.strokeStyle = 'rgba(255,255,255,.38)'; g.beginPath(); g.arc(x, y, u / k, 0, TAU); g.stroke(); const X = x + u / k * Math.cos(k * w), Y = y - u / k * Math.sin(k * w); g.strokeStyle = '#ffc93c'; g.lineWidth = s * .006; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); g.lineWidth = s * .003; x = X; y = Y; } const x1 = s * .55; g.setLineDash([s * .01, s * .012]); g.strokeStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y); g.stroke(); g.setLineDash([]); g.strokeStyle = '#ff8a6a'; g.lineWidth = s * .008; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 240; i++) { const X = x1 + i / 240 * s * .4, Y = s / 2 - u * f(w - i / 240 * 8.4); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); g.fillStyle = '#ffc93c'; g.beginPath(); g.arc(x1, y, s * .013, 0, TAU); g.fill(); },
    rose(g, s, t) { const R = s * .45, L = 8 * Math.PI, e = L * Math.min(1, ((t * .09) % 1.35)), n = 1600; g.lineWidth = s * .0055; g.lineCap = 'round'; for (let j = 0; j < 32; j++) { const a = e * j / 32, b = e * (j + 1) / 32; g.strokeStyle = `hsl(${165 + 150 * j / 32} 80% 70%)`; g.beginPath(); for (let i = 0; i <= n / 32; i++) { const q = a + (b - a) * i / (n / 32), r = R * Math.cos(1.75 * q), X = s / 2 + r * Math.cos(q), Y = s / 2 + r * Math.sin(q); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); } const r = R * Math.cos(1.75 * e); g.fillStyle = '#fff'; g.beginPath(); g.arc(s / 2 + r * Math.cos(e), s / 2 + r * Math.sin(e), s * .012, 0, TAU); g.fill(); }
  };
  const paint = (c, t) => { const g = c.getContext('2d'), w = Math.round(c.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (!w) return; if (c.width !== w) c.width = c.height = w; g.clearRect(0, 0, w, w); draw[c.dataset.art](g, w, t); };
  const cs = [...app.querySelectorAll('canvas[data-art]')]; let raf = 0;
  if (reduced()) { cs.forEach(c => paint(c, 11)); return; }
  const loop = now => { raf = 0; if (!cs[0].isConnected) return; if (!document.hidden) live.forEach(c => paint(c, now / 1000)); if (live.size) raf = requestAnimationFrame(loop); };
  const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target)); if (live.size && !raf) raf = requestAnimationFrame(loop); }, {rootMargin: '80px'});
  cs.forEach(c => { paint(c, 0); io.observe(c); });
}
function chooser(kind) {
  let d = $('#chooser');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'chooser'; d.setAttribute('aria-labelledby', 'chT');
    document.body.append(d);
    const leave = () => { location.hash = '#paths'; };
    d.addEventListener('cancel', e => { e.preventDefault(); leave(); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) leave(); });
  }
  if (kind && d.dataset.kind !== kind) {
    const [h, p, hint] = CHOOSE[kind]; d.dataset.kind = kind;
    d.innerHTML = `<div class="dh"><div><h2 id="chT">${h}</h2><p>${p}</p></div><button class="x" aria-label="Close">×</button></div><div class="list">${GROUPS[kind].map(k => `<a href="#${k}" style="--c:${ALL[k].color[0]}"><b>${esc(ALL[k].name)}</b><span>${esc(ALL[k].short || ALL[k].lead.split('. ')[0])}</span><i>${esc(ALL[k].who)}</i></a>`).join('')}</div><p class="hint">${hint}</p>`;
  }
  if (kind && !d.open) d.showModal(); else if (!kind && d.open) d.close();
}
function renderFront(x, h) {
  const {app, me} = x;
  if (!app.querySelector('.fhero')) {
    const a = doorArt(), cal = Object.keys(ALL).map(k => [k, nextDate(ALL[k])]).filter(r => r[1]).sort((p, q) => at(p[1].s) - at(q[1].s));
    app.innerHTML = `<section class="fhero"><div class="in"><div>
      <h1>I teach math because <em>I love it.</em></h1>
      <p class="lead">One short rule, ${TX.tex('z^2+c')}, draws the whole fractal on this page. That is what I love about mathematics: simple ideas, followed patiently, open into something beautiful. I tutor so that students get to feel that for themselves.</p>
      <div class="acts">${me ? `<a class="fx-btn" href="#home">Continue, ${esc((me.name || '').split(' ')[0])}</a><a class="fx-btn line" href="#paths">All paths</a>` : '<a class="fx-btn" href="#paths">Choose your path</a><a class="fx-btn line" href="#about">More about me</a>'}</div>
    </div><div class="frac"><canvas id="julia" role="img" aria-label="An animated Julia set, a fractal drawn from the rule z squared plus c"></canvas><p><b id="jc"></b><br>Move across the picture to change ${TX.tex('c')}${window.claude ? '' : ' · <a href="julia-16k.jpg" target="_blank" rel="noopener">16K picture (17 MB)</a>'}</p></div></div></section>
    <section class="doors" id="paths" aria-label="Choose your path">
      <a class="door d1" href="#olympiad"><svg viewBox="0 0 400 220" aria-hidden="true">${a.oly}</svg><span><b>Olympiad</b><i>AMC, MATHCOUNTS, Math Kangaroo, UKMT, CEMC, AIME, USAMO, IMO, Putnam and more.</i><u>Choose your contest</u></span></a>
      <a class="door d2" href="#schools"><svg viewBox="0 0 400 220" aria-hidden="true">${a.sch}</svg><span><b>School</b><i>School math, SAT Math and AP Calculus: clear foundations and steady exam preparation.</i><u>Choose your section</u></span></a>
      <a class="door d3" href="#colleges"><svg viewBox="0 0 400 220" aria-hidden="true">${a.col}</svg><span><b>College</b><i>Calculus, linear algebra and the proof courses that follow.</i><u>Choose your section</u></span></a>
    </section>
    <section class="band" id="about"><div class="lovein"><img src="teacher.jpg" alt="Subarna Ghosh" width="480" height="600"><div><h2>Why I tutor</h2>
      <p>The best moment in a lesson is the quiet one just before a student says "oh, I see it." I teach for that moment.</p>
      <p>Some students come to me for a contest, some for a school exam, some for a college course that has stopped making sense. The work is the same: find the idea underneath, and build from there.</p>
      <div class="trio"><div><b>M.Sc. Mathematics</b><span class="mute">Jadavpur University</span></div><div><b>Teaching since 2021</b><span class="mute">Elementary to college</span></div><div><b>Researcher</b><span class="mute">Complex dynamics</span></div></div></div></div></section>
    <section class="gal"><div class="in"><h2>Small rules, beautiful pictures</h2><p>Four drawings, made live by your browser from one line of mathematics each.</p>
      <div class="gals">${ART4.map(a => `<figure><canvas data-art="${a[0]}" role="img" aria-label="${esc(a[2])}"></canvas><figcaption><div>${TX.tex(a[1])}</div><b>${esc(a[2])}</b><span>${esc(a[3])}</span></figcaption></figure>`).join('')}</div></div></section>
    <section class="band"><h2>Contest and exam calendar</h2><p class="lead">The next date for every contest and exam on this site.</p>
      <div class="cal">${cal.map(([k, d]) => { const n = daysTo(d); return `<a href="#${k}" style="--c:${ALL[k].color[0]}"><b><i></i>${esc(ALL[k].name)}</b><span class="mute">${esc(d.t === ALL[k].name || d.t.startsWith(ALL[k].name) ? d.l : d.t + ', ' + d.l)}</span><span class="n">${n > 0 ? `${d.tbc && d.tbc.includes('counts') ? '~' : ''}${n} <small>day${n === 1 ? '' : 's'}</small>` : '<small>on now</small>'}</span></a>`; }).join('')}</div></section>`;
    julia($('#julia'), $('#jc')); gallery(app);
    scrollTo(0, 0);
  }
  chooser(GROUPS[h] ? h : null);
  if (h === 'paths' || h === 'about') $('#' + h).scrollIntoView(); else if (h === 'front' || (h === '' && !x.first)) scrollTo(0, 0);
}
// Signed-in card. Each account opens one section; teachers can open them all.
function card(k, me) {
  const c = ALL[k], n = k === 'amc8' ? (window.PROBLEMS || []).length : c.count, own = me.teacher || me.track === k, first = esc((me.name || '').split(' ')[0]);
  if (own) return `<div class="auth rise"><h2>Welcome, ${first}</h2><p class="mute small" style="margin:0">${me.teacher ? 'You are signed in as a teacher, so every section is open to you.' : `This is your section.`} ${me.teacher || me.premium !== false ? n : 'Your free'} ${esc(c.name)} problems with solutions are ready.</p><a class="pri alink" href="#home" data-open="${k}">Open ${me.teacher ? '' : 'my '}${esc(c.name)} area</a></div>`;
  return `<div class="auth rise"><h2>Hello, ${first}</h2><p class="mute small" style="margin:0">Your account is for <b>${esc(ALL[me.track]?.name || 'AMC 8')}</b>. You can read this page, but the ${esc(c.name)} practice area is only for ${esc(c.name)} students. If you want to change, ask your teacher to move your account.</p><a class="pri alink" href="#home">Open my ${esc(ALL[me.track]?.name || 'AMC 8')} area</a></div>`;
}
const acct = c => ({'Other olympiads': 'olympiad', 'School math': 'school math', 'College math': 'college math', 'Calculus': 'calculus', 'Linear algebra': 'linear algebra'})[c.name] || esc(c.name);
function form(x, c) {
  const {me, store} = x, mail = store?.email, up = x.mode !== 'signin';
  if (me) return card(x.k, me);
  return `<form class="auth rise" id="lf">${mail ? `<div class="tabs"><button type="button" id="tin" class="${up ? '' : 'on'}">Sign in</button><button type="button" id="tup" class="${up ? 'on' : ''}">Create account</button></div>` : ''}
    <h2>${mail && !up ? 'Welcome back' : `Create your free ${acct(c)} account`}</h2><p class="mute small" style="margin:0">${mail ? (up ? `This account opens the ${esc(c.name)} section: 10 free problems with solutions, 1 full mock test and 1 worksheet. Premium opens all ${c.count} problems and more.` : 'You will go straight to your own section.') : 'Enter your name to begin. It is saved in this browser.'}</p>
    ${!mail || up ? '<input id="lname" placeholder="Your name" aria-label="Your name" autocomplete="name" required>' : ''}
    ${mail ? `<input id="lemail" type="email" placeholder="Email" aria-label="Email" autocomplete="email" required><input id="lpass" type="password" placeholder="Password (at least 6 characters)" aria-label="Password" autocomplete="${up ? 'new-password' : 'current-password'}" required minlength="6">` : ''}
    ${x.err ? `<p class="fb bad plain" style="margin:0" role="alert">${esc(x.err)}</p>` : ''}<button class="pri" id="lgo">${mail && !up ? 'Sign in' : 'Create account'}</button>${mail && !up ? '<a class="linkb forgot" href="#forgot">Forgot your password?</a>' : ''}</form>`;
}
function sample(s) {
  const act = s.kind === 'choice' ? `<div class="choices" id="cxs">${s.choices.map((c, i) => `<button type="button" data-i="${i}"><b>${LET[i]}</b><span>${mx(c, true)}</span></button>`).join('')}</div>`
    : s.kind === 'number' ? '<form class="ansrow" id="cxn"><input id="cxa" inputmode="numeric" placeholder="Your answer" aria-label="Your answer" autocomplete="off"><button class="pri">Check</button></form>'
    : '<div class="ansrow"><button type="button" id="cxh">Show a hint</button><button type="button" class="pri" id="cxp">Show the proof</button></div>';
  return `<div class="try"><div><span class="tag">${esc(s.tag)}</span><h3 style="font-size:24px;margin:12px 0 8px">${s.kind === 'proof' ? 'Here the answer is a proof' : s.kind === 'number' ? 'No choices: type your answer' : `Pick an answer, A to ${LET[s.choices.length - 1]}`}</h3><p class="mute" style="margin:0">${s.kind === 'proof' ? 'Try it on paper first. This is a warm-up, easier than the real paper, chosen to show what a full solution looks like.' : 'A warm-up at the gentler end of this level. The solution appears when you get it right.'}</p></div><div><p class="q">${mx(s.q)}</p>${act}<div id="cxf" aria-live="polite"></div></div></div>`;
}
function bindSample(s, x) {
  const kind = s.kind === 'choice' ? undefined : s.kind;
  const flow = window.Flow.box({...s, x: 1, kind}, {pt: t => mx(t), ans: kind ? `Answer: ${s.ans}` : `Answer: ${LET[s.ans]}) ${mx(s.choices?.[s.ans])}`, hint: s.hint ? mx(s.hint) : ''}, true);
  const f = $('#cxf'), ok = () => { f.innerHTML = `<div class="fb ok"><strong>Correct!</strong><span class="sol">${mx(s.sol)}</span></div>${flow}`; x.confetti(); }, no = () => { f.innerHTML = `<div class="fb bad"><strong>Not quite.</strong> ${mx(s.hint)}</div>`; };
  document.querySelectorAll('#cxs button').forEach(b => b.onclick = () => { document.querySelectorAll('#cxs button').forEach(o => o.classList.remove('right', 'wrong')); const good = +b.dataset.i === s.ans; b.classList.add(good ? 'right' : 'wrong'); good ? ok() : no(); });
  $('#cxn')?.addEventListener('submit', e => { e.preventDefault(); const v = $('#cxa').value.trim(); if (v) /^\d+$/.test(v) && +v === s.ans ? ok() : no(); });
  if ($('#cxh')) $('#cxh').onclick = () => { f.innerHTML = `<div class="fb plain"><strong>Hint.</strong> ${mx(s.hint)}</div>`; };
  if ($('#cxp')) $('#cxp').onclick = () => { f.innerHTML = `<div class="fb ok"><strong>Proof.</strong><span class="sol">${mx(s.sol)}</span></div>${flow}`; };
}
function renderContest(x, k) {
  const c = C[k], {app} = x, syl = parse(c.syllabus), subs = syl.flatMap(s => s[1].map(q => q[0])), nx = nextDate(c), oly = !!c.order;
  const title = `${c.head[0].split(' ').map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ')} <em class="w" style="--i:6">${esc(c.head[1])}<svg class="hl" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path d="M4 10 C 80 2 220 2 296 8" fill="none" stroke="var(--h2)" stroke-width="6" stroke-linecap="round"/></svg></em>`;
  loadFont(THEME[k]?.[1]);
  app.innerHTML = `<div class="cxp" data-th="${THEME[k]?.[0] || ''}"><section class="hero cx ${x.sky}"><div class="sky"></div><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>${x.ART}<div class="drift" aria-hidden="true">${x.drift(c.syms)}</div><div class="in"><div>
      <a href="#${groupOf(k)}" class="why" style="display:inline-block;margin-bottom:12px">← ${oly ? 'All contests' : c.group === 'school' ? 'School sections' : 'College sections'}</a><br><span class="pill rise"><i></i>${esc(c.who)}</span><h1 class="words">${title}</h1>
      <p class="lead rise">${esc(c.lead)}</p>
      <div class="by rise"><img src="teacher.jpg" alt="" width="44" height="44"><span>Taught by <b>Subarna Ghosh</b></span></div>
      <div class="facts rise">${[...c.facts.slice(0, 2), [String(c.count), c.sample.kind === 'proof' ? 'proof problems here' : 'practice problems here'], ...c.facts.slice(2)].map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>${countdown(c)}
    </div><div class="right"><div class="scenewrap rise">${scene(k, c)}</div>${form({...x, k}, c)}</div></div>
    <svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 240 70 480 0 720 25 C 960 50 1200 65 1440 30 L1440 60 L0 60 Z"/></svg></section>
  <div class="ticker" aria-hidden="true"><div>${[...subs, ...subs].map(s => `<span>${esc(s)}</span>`).join('<i>✦</i>')}</div></div>
  <section class="band reveal"><h2>${c.how ? esc(c.how) : oly ? `How the ${/^Other/.test(c.name) ? 'lessons work' : esc(c.name) + ' works'}` : 'How I can help'}</h2><div class="feats">${c.format.map(([a, b]) => `<div class="feat"><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div></section>
  ${c.dates.length ? `<section class="band reveal" style="padding-top:0"><h2>Key dates</h2><p class="lead">${esc(c.dnote)}</p><div class="dates">${c.dates.map(d => `<div class="${d === nx ? 'nx' : at(d.e, true) < new Date() ? 'past' : ''}"><b>${esc(d.t)}</b><span>${esc(d.l)}</span>${d.tbc ? `<br><span class="small mute">${esc(d.tbc)}</span>` : ''}</div>`).join('')}</div><p class="small mute">Source: <a href="${esc(c.src[1])}" target="_blank" rel="noopener">${esc(c.src[0])}</a>, checked December 2026. Always confirm dates and rules there before you register.</p></section>` : ''}
  <section class="band" id="syllabus" style="padding-top:0"><h2>${oly || c.exam ? 'The full syllabus' : 'What we cover'}</h2><p class="lead">${subs.length} topics in ${syl.length} areas. ${c.dates.length ? `This is my study list, based on the kinds of problems the ${c.exam ? 'exam' : 'contest'} asks. It is not an official document.` : 'We start from the ones you need.'}</p>
    <div class="syl">${syl.map(([t, s]) => `<section><h3>${esc(t)}<small>${s.length} topics</small></h3><dl>${s.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${au(/^\w[: ]/.test(b) && /^[a-z] [−=]/.test(b) || /^\w:/.test(b) ? b : b.charAt(0).toUpperCase() + b.slice(1))}</dd>`).join('')}</dl></section>`).join('')}</div></section>
  <div class="ribbon" aria-hidden="true"><div>${[...c.formulas, ...c.formulas, ...c.formulas].map(f => `<span>${TX.tex(f[0])}</span>`).join('<i>✦</i>')}</div></div>
  <section class="band reveal" style="padding-top:0"><h2>Ideas you will meet</h2><p class="lead">A few of the results that carry the most weight here. Each one is a lesson of its own.</p><div class="fcards">${c.formulas.map(([t, n], i) => `<figure class="${t.length > 46 ? 'w' : ''}" style="--i:${i}"><div>${TX.tex(t, true)}</div><figcaption>${esc(n)}</figcaption></figure>`).join('')}</div></section>
  <section class="band reveal" style="padding-top:0"><h2>Try one now</h2>${sample(c.sample)}</section>
  <section class="band reveal" style="padding-top:0"><h2>How we prepare</h2><div class="steps">${c.plan.map(([a, b], i) => `<div data-n="${i + 1}"><b>${esc(a)}</b><span class="mute">${esc(b)}</span></div>`).join('')}</div></section>
  ${oly ? `<section class="band reveal" style="padding-top:0"><h2>Where it sits on the path</h2><div class="ladder">${OLY.filter(o => o !== 'other').map((o, i) => `<a href="#${o}" style="--c:${ALL[o].color[0]};--i:${i}" ${o === k ? 'aria-current="page"' : ''}><b>${esc(ALL[o].name)}</b><span>${esc(ALL[o].who)}</span></a>`).join('')}</div></section>` : ''}
  <section class="band reveal" style="padding-top:0">${x.about}</section>
  <section class="cta reveal"><h2>Ready to start?</h2><a class="pri alink" id="cxgo" href="#home" ${x.me?.teacher ? `data-open="${k}"` : ''}>${x.me ? `Open ${x.me.teacher ? esc(c.name) : 'my ' + esc(ALL[x.me.track]?.name || 'AMC 8')} area` : `Create your free ${acct(c)} account`}</a></section></div>`;
  x.reveal(); bindSample(c.sample, x);
  // the path is wider than the page now: start it with this contest in view
  const lad = $('.ladder'), here = lad?.querySelector('[aria-current]'); if (here) lad.scrollLeft = here.offsetLeft - lad.offsetLeft - (lad.clientWidth - here.offsetWidth) / 2;
  if (!x.me) {
    $('#cxgo').onclick = e => { e.preventDefault(); scrollTo({top: 0, behavior: 'smooth'}); setTimeout(() => ($('#lname') || $('#lemail'))?.focus(), 500); };
    const redo = o => { const y = scrollY; renderContest({...x, ...o}, k); scrollTo(0, y); };
    $('#tin')?.addEventListener('click', () => redo({mode: 'signin', err: ''})); $('#tup')?.addEventListener('click', () => redo({mode: 'signup', err: ''}));
    $('#lf').onsubmit = async e => { e.preventDefault(); const up = !x.store?.email || x.mode !== 'signin', b = $('#lgo'); b.disabled = true;
      try { const name = $('#lname')?.value.trim() || ''; if (up && !name) throw new Error('Please type your name.'); await x.signIn(name, $('#lemail')?.value.trim(), $('#lpass')?.value, up, k); }
      catch (er) { redo({err: er.message || String(er)}); } };
  }
}
window.Front = {
  has: h => FRONT.includes(h) || !!C[h],
  groupOf, names: k => ALL[k]?.name || '', theme: k => { loadFont(THEME[k]?.[1]); return THEME[k]?.[0] || ''; }, card,
  render(h, x) {
    const c = C[h], st = x.app.style;
    ['--acc', '--acc2', '--h1', '--h2', '--h3'].forEach(v => st.removeProperty(v));
    if (!c) return renderFront(x, h);
    chooser(null);
    st.setProperty('--acc', c.color[0]); st.setProperty('--acc2', `light-dark(${c.color[0]},${c.color[3]})`); st.setProperty('--h1', c.color[0]); st.setProperty('--h2', c.color[1]); st.setProperty('--h3', c.color[2]);
    renderContest(x, h); scrollTo(0, 0);
  },
  leave(app) { ['--acc', '--acc2', '--h1', '--h2', '--h3'].forEach(v => app.style.removeProperty(v)); chooser(null); }
};
}
