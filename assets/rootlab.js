/* Root-finding lab (v91): thirty-one root-finding methods, once as a WebGL2 shader (pictures) and once in plain
   JavaScript double precision (statistics). Used by compare.js. Everything is kept inside RootLab. */
var RootLab = (function () {
// Shared engine: thirty-one root-finding methods, once as a WebGL2 shader (pictures)
// and once in plain JavaScript double precision (orbits, statistics).
// Every method is written with u = f/f', L = f f''/f'^2 and ratios such as a = f(y)/f(z), so nothing overflows.
"use strict";
const PI = Math.PI;

// ord: order for a general f; os: order for sin z, where f'' = 0 at the roots; ev: evaluations per step
const METHODS = [
  { n: "Newton", ord: 2, os: 3, ev: 2, tex: "z - \\frac{f}{f'}" },
  { n: "Chebyshev", ord: 3, os: 3, ev: 3, tex: "z - \\left(1 + \\tfrac{L}{2}\\right)\\frac{f}{f'}" },
  { n: "Schröder", ord: 2, os: 3, ev: 3, tex: "z - \\frac{1}{1 - L}\\,\\frac{f}{f'}" },
  { n: "Halley", ord: 3, os: 3, ev: 3, tex: "z - \\frac{2}{2 - L}\\,\\frac{f}{f'}" },
  { n: "Super-Halley", ord: 3, os: 3, ev: 3, tex: "z - \\left(1 + \\frac{L}{2(1-L)}\\right)\\frac{f}{f'}" },
  { n: "Steffensen", ord: 2, os: 3, ev: 2, tex: "z - \\frac{f(z)^2}{f(z + f(z)) - f(z)}" },
  { n: "Laguerre", ord: 3, os: 1, ev: 3, tex: "z - \\frac{n f}{f' \\pm \\sqrt{(n-1)^2 f'^2 - n(n-1) f f''}}" },
  { n: "Potra–Pták", ord: 3, os: 5, ev: 3, tex: "z - \\frac{f(z) + f(y)}{f'(z)}" },
  { n: "Weerakoon–Fernando", ord: 3, os: 3, ev: 3, tex: "z - \\frac{2 f(z)}{f'(z) + f'(y)}" },
  { n: "Simpson–Newton", ord: 3, os: 5, ev: 4, tex: "z - \\frac{6 f(z)}{f'(z) + 4 f'(\\frac{z+y}{2}) + f'(y)}" },
  { n: "Ostrowski", ord: 4, os: 5, ev: 3, tex: "y - \\frac{f(y)}{f'(z)}\\cdot\\frac{f(z)}{f(z) - 2f(y)}" },
  { n: "King (β = 3)", ord: 4, os: 5, ev: 3, tex: "y - \\frac{f(y)}{f'(z)}\\cdot\\frac{f(z) + 3f(y)}{f(z) + f(y)}" },
  { n: "Jarratt", ord: 4, os: 5, ev: 3, tex: "z - \\frac12\\cdot\\frac{3f'(y) + f'(z)}{3f'(y) - f'(z)}\\cdot\\frac{f(z)}{f'(z)}" },
  { n: "Neta (α = −½)", ord: 6, os: 7, ev: 4, tex: "w - \\frac{f(w)}{f'(z)}\\cdot\\frac{f(z) - f(y)}{f(z) - 3f(y)}", pre: ["w = y - \\frac{f(y)}{f'(z)}\\cdot\\frac{f(z) - \\frac12 f(y)}{f(z) - \\frac52 f(y)}"] },
  { n: "Kung–Traub", ord: 8, os: 11, ev: 4, pre: ["w = y - \\frac{f(z)^2 f(y)}{f'(z)\\,(f(z)-f(y))^2}"], tex: "w - \\frac{f(z)^2 f(y) f(w)}{f'(z)\\,(f(z)-f(y))^2}\\\\[4pt]&\\qquad\\cdot\\frac{f(z)^2 + f(y)\\,(f(y)-f(w))}{(f(z)-f(w))^2\\,(f(y)-f(w))}" },
  { n: "Secant", ord: 1.618, os: 2, ev: 1, tex: "z_n - f(z_n)\\,\\frac{z_n - z_{n-1}}{f(z_n) - f(z_{n-1})}" },
  { n: "Abbasbandy", ord: 3, os: 3, ev: 3, tex: "z - \\left(1 + \\tfrac{L}{2} + \\tfrac{L^2}{2}\\right)\\frac{f}{f'}" },
  { n: "Exponential Newton", ord: 2, os: 2, ev: 2, tex: "z\\,\\exp\\left(-\\frac{f}{z f'}\\right)" },
  { n: "Newton–secant", ord: 3, os: 5, ev: 3, tex: "z - \\frac{f(z)^2}{f'(z)\\,(f(z) - f(y))}" },
  { n: "Midpoint Newton", ord: 3, os: 3, ev: 3, tex: "z - \\frac{f(z)}{f'\\left(z - \\frac{f(z)}{2f'(z)}\\right)}" },
  { n: "Harmonic-mean Newton", ord: 3, os: 3, ev: 3, tex: "z - \\frac{f(z)}{2}\\left(\\frac{1}{f'(z)} + \\frac{1}{f'(y)}\\right)" },
  { n: "Householder", ord: 4, os: 5, ev: 4, tex: "z - \\frac{6 f f'^2 - 3 f^2 f''}{6 f'^3 - 6 f f' f'' + f^2 f'''}" },
  { n: "King–Werner", ord: 2.414, os: 3, ev: 2, tex: "x' = x - \\frac{f(x)}{f'(\\frac{x+y}{2})}" },
  { n: "Newton with momentum", ord: 1.414, os: 1.732, ev: 2, tex: "y - \\frac{f(y)}{f'(y)},\\;\\; y = z_n + \\tfrac12(z_n - z_{n-1})" },
  { n: "Runge–Kutta on Newton’s flow", ord: 1, os: 1, ev: 8, tex: "z + \\tfrac{5}{12}(k_1 + 2k_2 + 2k_3 + k_4)" },
  { n: "S-iteration", ord: 2, os: 3, ev: 4, tex: "(1 - a)\\,N(z) + a\\,N(v),\\;\\; a = \\tfrac{1+i}{2}" },
  { n: "Chebyshev–Halley (α = i/2)", ord: 3, os: 3, ev: 3, tex: "z - \\left(1 + \\frac{L}{2 - iL}\\right)\\frac{f}{f'}" },
  { n: "Stirling", ord: 2, os: 3, ev: 2, tex: "z - \\frac{f(z)}{f'(z - f(z))}" },
  { n: "Inverse quadratic interpolation", ord: 1.839, os: 1.8392867552, ev: 1, tex: "z_{n+1} = P(0),\\;\\; P(f(z_k)) = z_k" },
  { n: "Ehrlich–Aberth (3 finders)", ord: 2, os: 2, ev: 6, tex: "v_k - \\frac{t_k}{1 - t_k S_k},\\;\\; S_k = \\sum_{l \\ne k}\\frac{1}{v_k - v_l}" },
  { n: "Newton with heavy ball (β = i/2)", ord: 1, os: 1, ev: 2, tex: "z_n - \\frac{f(z_n)}{f'(z_n)} + \\tfrac{i}{2}(z_n - z_{n-1})" },
];

const C = (r, i = 0) => [r, i];
const cube = (r, a = 0) => [0, 1, 2].map(k => { const t = (a + 2 * PI * k) / 3; return [r * Math.cos(t), r * Math.sin(t)]; });
const g = (Math.sqrt(5) - 1) / 2;
const FUNCS = [
  { id: "sin", n: "sin z", sin: true, c: [PI / 2, 0], w: 3.2 },
  { id: "z3", n: "z³ − 1", r: cube(1), c: [0, 0], w: 4 },
  { id: "z4", n: "z⁴ − 1", r: [[1, 0], [0, 1], [-1, 0], [0, -1]], c: [0, 0], w: 4 },
  { id: "trap", n: "z³ − 2z + 2", r: [[-1.7692923542386314, 0], [0.8846461771193157, 0.5897428050222055], [0.8846461771193157, -0.5897428050222055]], c: [0, 0], w: 4.4 },
  { id: "z6", n: "z⁶ + z³ − 1", r: [...cube(Math.cbrt(g)), ...cube(Math.cbrt(1 / g), PI)], c: [0, 0], w: 4 },
  { id: "drag", n: "Drag the roots", r: [[-1, 0.35], [0.9, 0.8], [0.35, -0.95]], c: [0, 0], w: 4.4, drag: true },
];

// colour = a + b cos(2 pi (t + d)), the same recipe as the videos
const PALS = [
  { n: "Cobalt and apricot", a: [.60, .55, .55], b: [.38, .32, .40], c: [1, 1, 1], d: [.55, .65, .85] },
  { n: "Ember and ice", a: [.56, .50, .52], b: [.38, .34, .36], c: [1, 1, 1], d: [.05, .20, .45] },
  { n: "Nebula", a: [.58, .50, .65], b: [.38, .35, .32], c: [1, .9, .8], d: [.70, .15, .35] },
  { n: "Aqua and gold", a: [.58, .56, .52], b: [.38, .34, .32], c: [1, 1, 1], d: [.45, .25, .10] },
  { n: "Aurora", a: [.56, .55, .55], b: [.42, .40, .40], c: [1, 1, 1], d: [0, .10, .20] },
  { n: "Teal and magenta", a: [.50, .45, .55], b: [.45, .45, .45], c: [1, 1, 1], d: [.60, .25, .15] },
  { n: "Glacier", a: [.55, .58, .62], b: [.35, .33, .30], c: [1, 1, 1], d: [.50, .30, .15] },
  { n: "Copper and sky", a: [.55, .50, .48], b: [.40, .35, .38], c: [1, 1, 1], d: [0, .15, .30] },
];

/* ---------- double precision ---------- */
const add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], sc = (a, s) => [a[0] * s, a[1] * s];
const div = (a, b) => { const m = Math.max(Math.abs(b[0]), Math.abs(b[1])) || 1e-300, x = b[0] / m, y = b[1] / m, d = (x * x + y * y) * m; return [(a[0] * x + a[1] * y) / d, (a[1] * x - a[0] * y) / d]; };
const abs = a => Math.hypot(a[0], a[1]), one = [1, 0];
const csqrt = a => { const m = abs(a), r = Math.sqrt((m + Math.abs(a[0])) / 2) || 0; if (!r) return [0, 0]; const s = a[1] / (2 * r); return a[0] >= 0 ? [r, s] : [Math.abs(s), a[1] < 0 ? -r : r]; };
function evalF(F, z) {
  if (F.sin) {
    const y = Math.max(-300, Math.min(300, z[1])), ch = Math.cosh(y), sh = Math.sinh(y), s = Math.sin(z[0]), c = Math.cos(z[0]);
    const f = [s * ch, c * sh]; return [f, [c * ch, -s * sh], [-f[0], -f[1]], [-c * ch, s * sh]];
  }
  const m = abs(z); if (m > 1e40) z = sc(z, 1e40 / m);
  let p = [1, 0], d = [0, 0], s = [0, 0], q = [0, 0];
  for (const r of F.r) { const t = sub(z, r); q = add(mul(q, t), sc(s, 3)); s = add(mul(s, t), sc(d, 2)); d = add(mul(d, t), p); p = mul(p, t); }
  return [p, d, s, q];
}
// some methods carry more than one point along: King-Werner the point y, the two with momentum the point before,
// inverse quadratic interpolation the two points before (prev and prev.q), Ehrlich-Aberth the other two finders (prev and prev.q)
const two = m => m === 22 || m === 23 || m === 28 || m === 30, KWD = .3615445437847923; // King-Werner far from the axis: |y - x| settles to this
const IQD = .834115194352401; // inverse quadratic interpolation far from the axis: the length of a step for sin z
const OFF = { 22: [0, -KWD], 23: [0, 2], 28: [0, IQD], 30: [-.4, .8] }; // where the point before lies, once the walk back to the axis has settled (above the axis)
const pair = (a, b) => { const p = [a[0], a[1]]; p.q = [b[0], b[1]]; return p; };
function start(m, F, z) {
  if (m === 22 || m === 23 || m === 30) return z;
  if (m === 28) return pair([z[0] + .5, z[1]], [z[0] - .5, z[1]]);
  if (m === 29) { const d = sub(z, F.c), h = Math.sqrt(3) / 2; return pair(add(F.c, mul(d, [-.5, h])), add(F.c, mul(d, [-.5, -h]))); }
  return [z[0] + .1, z[1]];
}
// close to a root d away: is the method really settling there?
const calm = (m, z, p, eps) => !two(m) || abs(sub(z, p)) < (m === 30 ? 3 * eps : .3);
// (f(z) - f(p)) / (z - p), written without subtracting nearly equal numbers
function slope(F, z, p) {
  if (F.sin) { let h = sc(sub(z, p), .5); if (abs(h) < 1e-150) h = [1e-150, 0]; return div(mul(evalF(F, sc(add(z, p), .5))[1], evalF(F, h)[0]), h); }
  let dd = [0, 0], pre = [1, 0]; const suf = [[1, 0]]; for (let i = F.r.length - 1; i >= 0; i--) suf.unshift(mul(suf[0], sub(p, F.r[i])));
  F.r.forEach((q, i) => { dd = add(dd, mul(pre, suf[i + 1])); pre = mul(pre, sub(z, q)); }); return dd;
}
// z as a quadratic polynomial of the value f(z), through three points, read off at the value 0. A point whose value is astronomically large drops out.
function inverseQuad(F, a, b, c) {
  const f = x => evalF(F, x)[0], sec = (u, v) => { if (abs(f(v)) < abs(f(u))) [u, v] = [v, u]; return sub(u, div(f(u), slope(F, u, v))); }, big = x => F.sin ? Math.abs(x[1]) : F.r.length * Math.log(1 + abs(x));
  const P = [a, b, c].map(x => [big(x), x]).sort((x, y) => x[0] - y[0]), H = 45;
  if (P[1][0] > H && P[1][0] - P[0][0] > H) return P[0][1].slice(0, 2);
  if (P[2][0] > H && P[2][0] - P[1][0] > H) return sec(P[0][1], P[1][1]);
  if (abs(sub(c, a)) < abs(sub(c, b))) [a, b] = [b, a];
  const fc = f(c), D1 = div(one, slope(F, c, b)), D2 = div(one, slope(F, b, a)); return add(sub(c, mul(fc, D1)), mul(div(mul(sub(D1, D2), fc), mul(slope(F, c, a), sub(c, a))), f(b)));
}
// one finder's step; a and b are the other two
function aberth(F, v, a, b) { const e = evalF(F, v), g = d => div(one, abs(d) < 1e-100 ? [1e-100, 0] : d), S = add(g(sub(v, a)), g(sub(v, b))); return sub(v, div(e[0], sub(e[1], mul(e[0], S)))); }
// sin a / cos m, also when both are astronomically large
function sinOverCos(a, m) {
  const A = Math.abs(a[1]), B = Math.abs(m[1]); if (A < 20 || B < 20) return div(evalF(FUNCS[0], a)[0], evalF(FUNCS[0], m)[1]);
  const s = Math.sign(a[1]), e = Math.exp(Math.max(-690, Math.min(690, A - B))), p = Math.sign(m[1]) * m[0] - s * a[0]; return [-s * e * Math.sin(p), s * e * Math.cos(p)];
}
const cap = a => { const m = abs(a); return m > 1e100 ? sc(a, 1e100 / m) : a; };
function stepJS(m, F, z, prev) {
  if (m === 22) { // the pair (z, prev) -> (n, n.q)
    const c = sc(add(z, prev), .5), g = F.sin ? w => sinOverCos(w, c) : w => div(evalF(F, w)[0], evalF(F, c)[1]);
    const n = sub(z, g(z)); n.q = sub(n, g(n)).map(t => Math.max(-1e100, Math.min(1e100, t || 0))); return n;
  }
  if (m === 23) { const y = add(z, sc(sub(z, prev), .5)); return stepJS(0, F, y); }
  if (m === 28) { const n = inverseQuad(F, prev.q, prev, z).map(t => Math.max(-1e100, Math.min(1e100, t))); n.q = pair(z, prev); return n; }
  if (m === 29) { const n = aberth(F, z, prev, prev.q), k = v => v.map(t => Math.max(-1e100, Math.min(1e100, t || 0))); n.q = pair(k(aberth(F, prev, z, prev.q)), k(aberth(F, prev.q, z, prev))); return n; }
  const [f, f1, f2, f3] = evalF(F, z);
  if (m === 15) { // f(z) - f(p) written without subtracting nearly equal numbers
    if (F.sin) { const h = sc(sub(z, prev), .5); return sub(z, mul(f, div(h, mul(evalF(F, sc(add(z, prev), .5))[1], evalF(F, h)[0])))); }
    return sub(z, div(f, slope(F, z, prev)));
  }
  if (m === 5) {
    if (F.sin) { const h = sc(f, .5), q = add(z, h); return sub(z, div(mul(f, f), sc(mul(evalF(F, q)[1], evalF(F, h)[0]), 2))); }
    return sub(z, mul(f, div(f, sub(evalF(F, add(z, f))[0], f))));
  }
  const u = div(f, f1), L = mul(u, div(f2, f1));
  if (m === 0) return sub(z, u);
  if (m === 27) return sub(z, div(f, evalF(F, sub(z, f))[1]));
  if (m === 30) return add(sub(z, u), mul([0, .5], sub(z, prev)));
  if (m === 24) { const T = w => { const e = evalF(F, w); return div(e[0], e[1]); }, k2 = T(sub(z, sc(u, 1.25))), k3 = T(sub(z, sc(k2, 1.25))), k4 = T(sub(z, sc(k3, 2.5))); return sub(z, sc(add(add(u, k4), sc(add(k2, k3), 2)), 5 / 12)); }
  if (m === 25) { const v = sub(z, mul([.5, .5], u)), e = evalF(F, v); return sub(add(mul([.5, -.5], sub(z, u)), mul([.5, .5], v)), mul([.5, .5], div(e[0], e[1]))); }
  if (m === 26) return sub(z, mul(u, add(one, div(L, sub([2, 0], mul([0, 1], L))))));
  if (m === 1) return sub(z, mul(u, add(one, sc(L, .5))));
  if (m === 16) return sub(z, mul(u, add(one, sc(mul(L, add(one, L)), .5))));
  if (m === 2) return sub(z, div(u, sub(one, L)));
  if (m === 3) return sub(z, div(u, sub(one, sc(L, .5))));
  if (m === 4) return sub(z, F.sin ? sc(add(u, mul(f, f1)), .5) : mul(u, add(one, div(L, sc(sub(one, L), 2)))));
  if (m === 6) {
    const n = F.sin ? .7 : F.r.length, r = csqrt(sub([(n - 1) * (n - 1), 0], sc(L, n * (n - 1))));
    const p = add(one, r), q = sub(one, r); return sub(z, div(sc(u, n), abs(p) > abs(q) ? p : q));
  }
  if (m === 17) { const w = div(u, z), e = Math.exp(Math.max(-700, Math.min(700, -w[0]))); return mul(z, [e * Math.cos(w[1]), -e * Math.sin(w[1])]); }
  if (m === 21) return sub(z, mul(u, div(sub([6, 0], sc(L, 3)), add(sub([6, 0], sc(L, 6)), mul(mul(u, u), div(f3, f1))))));
  const y = sub(z, sc(u, m === 12 ? 2 / 3 : m === 19 ? .5 : 1)), Y = evalF(F, y);
  if (m === 19) return sub(z, div(f, Y[1]));
  if (m === 20) return sub(z, sc(mul(u, add(one, div(f1, Y[1]))), .5));
  if (m === 8) return sub(z, div(sc(u, 2), add(one, cap(div(Y[1], f1)))));
  if (m === 9) return sub(z, div(sc(u, 6), add(one, add(cap(div(Y[1], f1)), sc(cap(div(evalF(F, sc(add(z, y), .5))[1], f1)), 4)))));
  if (m === 12) { const c = sc(cap(div(Y[1], f1)), 3); return sub(z, sc(mul(u, div(add(c, one), sub(c, one))), .5)); }
  const a = cap(div(Y[0], f)), ua = mul(u, a);
  if (m === 7) return sub(y, ua);
  if (m === 18) return sub(z, div(u, sub(one, a)));
  if (m === 10) return sub(y, div(ua, sub(one, sc(a, 2))));
  if (m === 11) return sub(y, mul(ua, div(add(one, sc(a, 3)), add(one, a))));
  if (m === 13) {
    const w = sub(y, mul(ua, div(sub(one, sc(a, .5)), sub(one, sc(a, 2.5))))), b = cap(div(evalF(F, w)[0], f));
    return sub(w, mul(mul(u, b), div(sub(one, a), sub(one, sc(a, 3)))));
  }
  const q = sub(one, a), A = div(div(a, q), q), w = sub(y, mul(u, A)), b = cap(div(evalF(F, w)[0], f)), p = sub(one, b), B = div(div(b, p), p);
  return sub(w, mul(mul(u, A), mul(B, div(add(one, mul(a, sub(a, b))), sub(a, b)))));
}
// far above or below the real axis most methods for sin z move by a fixed amount D towards the axis
const WALK = METHODS.map((_, m) => [2, 4, 5, 15, 17, 27, 29].includes(m) ? 0 : m === 22 ? 1.198142297544897 : m === 23 ? 2 : m === 28 ? IQD : m === 30 ? .8 : 16 - stepJS(m, FUNCS[0], [.3, 16])[1]);
const SIDE = METHODS.map((_, m) => m === 25 ? .5 : m === 26 ? .2 : m === 30 ? .4 : 0); // three of them also move sideways, to the right above the axis and to the left below it
// a method with memory only moves by D once its points have settled
const settled = (m, z, p) => { const s = Math.sign(z[1]), o = OFF[m], t = 1e-9 + 1e-14 * abs(z), k = (a, b) => Math.abs(b[0] - a[0] - s * o[0]) < t && Math.abs(b[1] - a[1] - s * o[1]) < t; return k(z, p) && (m !== 28 || k(p, p.q)); };
// ... and then j steps are taken at once: [new point, new point before]
function walkOn(m, z, j) { const s = Math.sign(z[1]), o = OFF[m], w = [z[0] + s * j * SIDE[m], z[1] - s * j * WALK[m]], p = o && [w[0] + s * o[0], w[1] + s * o[1]]; if (m === 28) p.q = [w[0] + 2 * s * o[0], w[1] + 2 * s * o[1]]; return [w, p]; }
// Ehrlich-Aberth for sin z, first finder far away, the others at rest on two roots: with v = (r1 + r2)/2 + ix a step is x -> x - 1 - 2x/(x^2 - 2x + D), and
// -x + 2 log x + 1/x + (D + 5/6)/x^2 + (5/9 - D)/x^3 + ... grows by exactly 1, D = (r1 - r2)^2/4. So k steps are taken at once by solving for x.
function fallE(v, p) {
  const q = p.q, r1 = Math.round(p[0] / PI) * PI, r2 = Math.round(q[0] / PI) * PI; if (Math.hypot(p[0] - r1, p[1]) > 1e-6 || Math.hypot(q[0] - r2, q[1]) > 1e-6) return [v, 0];
  const up = v[1] > 0, m = (r1 + r2) / 2, D = (r1 - r2) * (r1 - r2) / 4, x = [Math.abs(v[1]), up ? m - v[0] : v[0] - m], E = 24 + Math.sqrt(D), k = Math.floor(x[0] - E + 2 * Math.log(Math.hypot(E, x[1]) / abs(x))); if (k < 1) return [v, 0];
  const al = x => { const i = div(one, x); return add([2 * Math.log(abs(x)), 2 * Math.atan2(x[1], x[0])], mul(i, add(one, mul(i, add([D + 5 / 6, 0], sc(i, 5 / 9 - D)))))); };
  const a = al(x), t = [x[0] - k, x[1]]; let w = t; for (let i = 0; i < 60; i++) { const n = add(t, sub(al(w), a)), e = abs(sub(n, w)); w = n; if (e < 1e-12 * (1 + abs(w))) break; }
  return [[up ? m - w[1] : m + w[1], up ? w[0] : -w[0]], k];
}
// Exponential Newton far from the real axis: with q = -iz (above) or iz (below) a step is q -> q e^(-1/q), and
// alpha(q) = -q - log(q)/2 - 1/(6q) + 1/(16q^2) - ... grows by exactly 1. So k steps are taken at once by solving for q.
function fall(z) {
  const up = z[1] > 0, q = up ? [z[1], -z[0]] : [-z[1], z[0]], k = Math.floor(q[0] - 9); if (k < 1) return [z, 0];
  const al = q => { const i = div(one, q); return add([-.5 * Math.log(abs(q)), -.5 * Math.atan2(q[1], q[0])], mul(i, add([-1 / 6, 0], mul(i, add([1 / 16, 0], sc(i, -19 / 540)))))); };
  const a = al(q), t = [q[0] - k, q[1]]; let p = t; for (let i = 0; i < 60; i++) { const n = add(t, sub(al(p), a)), e = abs(sub(n, p)); p = n; if (e < 1e-12 * (1 + abs(p))) break; }
  return [up ? [-p[1], p[0]] : [p[1], -p[0]], k];
}
const rootOf = (F, z) => {
  if (F.sin) { const k = Math.round(z[0] / PI); return [k, Math.hypot(z[0] - k * PI, z[1])]; }
  let b = 0, d = 1e9; F.r.forEach((r, i) => { const e = abs(sub(z, r)); if (e < d) { d = e; b = i; } }); return [b, d];
};
// One orbit, with the same rules as the pictures. For sin z, a point more than 12 from the real axis is moved by
// whole far-field steps (each is a shift by D up to an error of order e^-24); methods with no such shift stop at 18.
function orbitJS(m, F, z0, max = 200, eps = 1e-3) {
  let z = z0, prev = start(m, F, z0), steps = 0; const pts = [z0], D = F.sin ? WALK[m] : 0, far = F.sin && m >= 16 ? 1e12 : 1e6; // from Abbasbandy on: every thrown point of sin z walks back
  for (let i = 0; i < max; i++) {
    const [k, d] = rootOf(F, z); if (d < eps && calm(m, z, prev, eps)) return { pts, root: k, steps };
    if (F.sin && Math.abs(z[1]) > 12) {
      if (m === 17) { const [w, j] = fall(z); if (j) { z = w; steps += j; pts.push(z); continue; } }
      else if (m === 29) { const [w, j] = fallE(z, prev); if (j) { z = w; steps += j; pts.push(z); continue; } }
      else if (D && (!two(m) || settled(m, z, prev))) {
        const j = Math.floor((Math.abs(z[1]) - 11) / D) + 1, w = walkOn(m, z, j); if (two(m)) prev = w[1]; z = w[0]; steps += j; pts.push(z); continue;
      }
      if (m !== 17 && m !== 29 && !two(m) && Math.abs(z[1]) > 18) return { pts, root: null, steps, why: "far" };
    }
    const nz = stepJS(m, F, z, prev); prev = nz.q || z; steps++;
    if (!(abs(nz) < far)) return { pts, root: null, steps, why: "thrown" };
    z = nz; pts.push(z);
  }
  return { pts, root: null, steps, why: "lost" };
}
// error e -> K e^p near a root: log(K)/(p-1), which makes the smooth step count continuous
function errK(m, F, k) {
  const p = F.sin ? METHODS[m].os : METHODS[m].ord; if (p === 1 || m === 15 || m === 29 || (two(m) && !F.sin)) return 0; if (m === 28) return -.5 * Math.log(6); if (m === 23) return -.5 * Math.log(24);
  /* Exponential Newton is only linear at 0, so measure it at pi */
  const r = F.sin ? [m === 17 ? PI : 0, 0] : F.r[k], e = .03; let s = 0;
  for (let j = 0; j < 4; j++) { const t = .4 + j * PI / 2, d = abs(sub(stepJS(m, F, [r[0] + e * Math.cos(t), r[1] + e * Math.sin(t)], r), r)); s += Math.log(Math.max(d, 1e-300)) - p * Math.log(e); }
  return Math.max(-3, Math.min(3, s / 4 / (p - 1)));
}
const rootName = (F, k) => F.sin ? (k === 0 ? "0" : (k === 1 ? "" : k === -1 ? "−" : String(k).replace("-", "−")) + "π") : fmt(F.r[k]);
const fmt = (z, n = 3) => { const s = x => (Math.abs(x) < .5 * 10 ** -n ? 0 : x).toFixed(n).replace("-", "−"), i = s(Math.abs(z[1])); return Number(i) === 0 ? s(z[0]) : `${s(z[0])} ${z[1] < 0 ? "−" : "+"} ${i}i`; };

/* ---------- shader ---------- */
const FS = `#version 300 es
precision highp float; precision highp int; out vec4 O;
uniform vec2 ctr,off,full,cen; uniform float wid,split,D[2],SX[2],lord[2]; uniform int mode,met[2],aa,sinf,deg,N,raw; uniform vec2 rt[6]; uniform float lk[12]; uniform vec3 pa,pb,pc,pd;
const float PI=3.14159265359; const vec2 I=vec2(1.,0.);
vec2 mul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}
vec2 dv(vec2 a,vec2 b){float m=max(abs(b.x),abs(b.y))+1e-30;b/=m;a/=m;return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/dot(b,b);}
vec2 csq(vec2 a){float m=length(a),r=sqrt(.5*(m+abs(a.x)));if(r==0.)return vec2(0.);float s=a.y/(2.*r);return a.x>=0.?vec2(r,s):vec2(abs(s),a.y<0.?-r:r);}
vec2 cap(vec2 a){a=clamp(a,-1e30,1e30);float m=max(abs(a.x),abs(a.y));return m>1e8?a*(1e8/m):a;}
void F(vec2 z,out vec2 f,out vec2 g,out vec2 h){
 if(sinf==1){float y=clamp(z.y,-40.,40.),c=cosh(y),s=abs(y)<.1?y*(1.+y*y/6.):sinh(y);float sx=sin(z.x),cx=cos(z.x);f=vec2(sx*c,cx*s);g=vec2(cx*c,-sx*s);h=-f;return;}
 float m=max(abs(z.x),abs(z.y));if(m>1e6)z*=1e6/m;vec2 p=I,d=vec2(0.),s=vec2(0.);
 for(int i=0;i<deg;i++){vec2 t=z-rt[i];s=mul(s,t)+2.*d;d=mul(d,t)+p;p=mul(p,t);}f=p;g=d;h=s;}
vec2 F3(vec2 z,vec2 g){if(sinf==1)return -g;float m=max(abs(z.x),abs(z.y));if(m>1e6)z*=1e6/m;vec2 p=I,d=vec2(0.),s=d,q=d;for(int i=0;i<deg;i++){vec2 t=z-rt[i];q=mul(q,t)+3.*s;s=mul(s,t)+2.*d;d=mul(d,t)+p;p=mul(p,t);}return q;}
vec2 clg(vec2 q){return vec2(log(length(q)),atan(q.y,q.x));}
vec2 al(vec2 q){vec2 i=dv(I,q);return -.5*clg(q)+mul(i,vec2(-1./6.,0.)+mul(i,vec2(.0625,0.)-.035185*i));}
float fall(inout vec2 z){bool up=z.y>0.;vec2 q=up?vec2(z.y,-z.x):vec2(-z.y,z.x);float k=floor(q.x-9.);if(k<1.)return 0.;vec2 t=vec2(q.x-k,q.y),a=al(q),p=t;for(int i=0;i<12;i++)p=t+al(p)-a;z=up?vec2(-p.y,p.x):vec2(p.y,-p.x);return k;}
vec2 YN,WN,PW;
vec2 soc(vec2 a,vec2 m){vec2 f,g,h,p,q,r;if(sinf==1&&abs(a.y)>12.&&abs(m.y)>12.){float s=sign(a.y),e=exp(clamp(abs(a.y)-abs(m.y),-60.,60.)),t=sign(m.y)*m.x-s*a.x;return s*e*vec2(-sin(t),cos(t));}F(a,f,g,h);F(m,p,q,r);return dv(f,q);}
vec2 nw(vec2 z){vec2 f,g,h;F(z,f,g,h);return dv(f,g);}
vec2 slope(vec2 z,vec2 p){if(sinf==1){vec2 h=.5*(z-p),s,c,q,r;F(h,s,q,r);F(.5*(z+p),q,c,r);return max(abs(h.x),abs(h.y))<1e-3?c:dv(mul(c,s),h);}
 vec2 dd=vec2(0.),pre=I,suf[7];suf[deg]=I;for(int i=deg-1;i>=0;i--)suf[i]=mul(suf[i+1],p-rt[i]);for(int i=0;i<deg;i++){dd+=mul(pre,suf[i+1]);pre=mul(pre,z-rt[i]);}return dd;}
vec2 sec(vec2 u,vec2 v){vec2 f,g,p,q,r;F(u,f,q,r);F(v,g,q,r);if(dot(g,g)<dot(f,f)){p=u;u=v;v=p;f=g;}return u-dv(f,slope(u,v));}
float big(vec2 z){return sinf==1?abs(z.y):float(deg)*log(1.+length(z));}
vec2 iq(vec2 A,vec2 B,vec2 z){float a=big(A),b=big(B),c=big(z),mx=max(a,max(b,c)),mn=min(a,min(b,c)),md=a+b+c-mx-mn;const float H=14.;
 if(md>H&&md-mn>H)return mn==a?A:mn==b?B:z; if(mx>H&&mx-md>H)return mx==a?sec(z,B):mx==b?sec(z,A):sec(B,A);
 vec2 f,g,q,r;if(length(z-A)<length(z-B)){q=A;A=B;B=q;}F(z,f,q,r);F(B,g,q,r);q=dv(I,slope(z,B));r=dv(I,slope(B,A));return z-mul(f,q)+mul(dv(mul(q-r,f),mul(slope(z,A),z-A)),g);}
vec2 inv(vec2 d){return dv(I,dot(d,d)<1e-16?vec2(1e-8,0.):d);}
vec2 ea(vec2 v,vec2 a,vec2 b){vec2 f,g,h;F(v,f,g,h);return v-dv(f,g-mul(f,inv(v-a)+inv(v-b)));}
vec2 aE(vec2 x,float D){vec2 i=dv(I,x);return 2.*clg(x)+mul(i,I+mul(i,vec2(D+.8333333,0.)+(.5555556-D)*i));}
float fallE(inout vec2 v,vec2 p,vec2 q){float r1=PI*floor(p.x/PI+.5),r2=PI*floor(q.x/PI+.5);if(length(p-vec2(r1,0.))>.02||length(q-vec2(r2,0.))>.02)return 0.;
 bool up=v.y>0.;float m=.5*(r1+r2),D=.25*(r1-r2)*(r1-r2),E=16.+sqrt(D);vec2 x=vec2(abs(v.y),up?m-v.x:v.x-m);float k=floor(x.x-E+2.*log(length(vec2(E,x.y))/length(x)));if(k<1.)return 0.;
 vec2 t=vec2(x.x-k,x.y),a=aE(x,D),w=t;for(int i=0;i<14;i++)w=t+aE(w,D)-a;v=vec2(up?m-w.y:m+w.y,up?w.x:-w.x);return k;}
vec2 step1(int m,vec2 z,vec2 pv){
 if(m==28){YN=z;WN=pv;return clamp(iq(PW,pv,z),-1e30,1e30);}
 if(m==29){YN=clamp(ea(pv,z,PW),-1e5,1e5);WN=clamp(ea(PW,z,pv),-1e5,1e5);return ea(z,pv,PW);}
 if(m==30){vec2 d=.5*(z-pv);return z-nw(z)+vec2(-d.y,d.x);}
 if(m==22){vec2 c=.5*(z+pv),n=z-soc(z,c);YN=clamp(n-soc(n,c),-1e6,1e6);return n;}
 if(m==23){vec2 y=z+.5*(z-pv);return y-nw(y);}
 vec2 f,f1,f2,p,q,r;F(z,f,f1,f2);
 if(m==15){if(sinf==1){vec2 h=.5*(z-pv),s,c;F(h,s,q,r);F(.5*(z+pv),p,c,r);return z-mul(f,dv(h,mul(c,s)));}
  vec2 dd=vec2(0.),pre=I,suf[7];suf[deg]=I;for(int i=deg-1;i>=0;i--)suf[i]=mul(suf[i+1],pv-rt[i]);
  for(int i=0;i<deg;i++){dd+=mul(pre,suf[i+1]);pre=mul(pre,z-rt[i]);}return z-dv(f,dd);}
 if(m==5){if(sinf==1){vec2 h=.5*f,c,s;F(z+h,p,c,r);F(h,s,q,r);return z-mul(dv(f,2.*s),dv(f,c));}vec2 w=z+f;if(max(abs(w.x),abs(w.y))>1e6){vec2 t=f;for(int i=0;i<deg;i++)t=dv(t,w);return z-mul(f,t);}F(w,p,q,r);return z-mul(f,dv(f,p-f));}
 vec2 u=dv(f,f1),L=mul(u,dv(f2,f1));
 if(m==24){p=nw(z-1.25*u);q=nw(z-1.25*p);r=nw(z-2.5*q);return z-.4166666667*(u+2.*p+2.*q+r);}
 if(m==25){p=z-mul(vec2(.5),u);return z-.5*u-mul(vec2(.5),nw(p));}
 if(m==26)return z-mul(u,I+dv(L,vec2(2.,0.)-vec2(-L.y,L.x)));
 if(m==27){F(z-f,p,q,r);return z-dv(f,q);}
 if(m==0)return z-u; if(m==1)return z-mul(u,I+.5*L); if(m==16)return z-mul(u,I+.5*mul(L,I+L)); if(m==2)return z-dv(u,I-L); if(m==3)return z-dv(u,I-.5*L);
 if(m==4)return sinf==1?z-.5*(u+mul(f,f1)):z-mul(u,I+dv(L,2.*(I-L)));
 if(m==6){float n=sinf==1?.7:float(deg);r=csq(vec2((n-1.)*(n-1.),0.)-n*(n-1.)*L);p=I+r;q=I-r;return z-dv(n*u,length(p)>length(q)?p:q);}
 if(m==17){vec2 w=dv(u,z);float e=exp(clamp(-w.x,-80.,80.));return mul(z,e*vec2(cos(w.y),-sin(w.y)));}
 if(m==21)return z-mul(u,dv(6.*I-3.*L,6.*I-6.*L+mul(mul(u,u),dv(F3(z,f1),f1))));
 vec2 y=z-u*(m==12?2./3.:m==19?.5:1.),Y,Y1,t;F(y,Y,Y1,t);
 if(m==19)return z-mul(u,dv(I,cap(dv(Y1,f1)))); if(m==20)return z-.5*mul(u,I+dv(I,cap(dv(Y1,f1))));
 if(m==8)return z-dv(2.*u,I+cap(dv(Y1,f1)));
 if(m==9){F(.5*(z+y),p,q,r);return z-dv(6.*u,I+4.*cap(dv(q,f1))+cap(dv(Y1,f1)));}
 if(m==12){vec2 c=3.*cap(dv(Y1,f1));return z-.5*mul(u,dv(c+I,c-I));}
 vec2 a=cap(dv(Y,f)),ua=mul(u,a);
 if(m==7)return y-ua; if(m==18)return z-dv(u,I-a); if(m==10)return y-dv(ua,I-2.*a); if(m==11)return y-mul(ua,dv(I+3.*a,I+a));
 if(m==13){vec2 w=y-mul(ua,dv(I-.5*a,I-2.5*a));F(w,p,q,r);vec2 b=cap(dv(p,f));return w-mul(mul(u,b),dv(I-a,I-3.*a));}
 vec2 e=I-a,A=dv(dv(a,e),e),w=y-mul(u,A);F(w,p,q,r);vec2 b=cap(dv(p,f)),g=I-b,B=dv(dv(b,g),g);
 return w-mul(mul(u,A),mul(B,dv(I+mul(a,a-b),a-b)));}
vec3 pal(float t){return clamp(pa+pb*cos(6.28318531*(pc*t+pd)),0.,1.);}
vec3 lit(float h,vec3 c){float k=full.x/1280.;float gx=clamp(dFdx(h)*k*float(aa),-9.,9.),gy=clamp(-dFdy(h)*k*float(aa),-9.,9.);k=1./sqrt(1.+40.*(gx*gx+gy*gy));float l=clamp((-gx*4.+gy*4.)*k*.6+k,0.,1.3);return clamp(c*(.55+.45*l),0.,1.);}
vec3 roots(vec2 z,int w){
 int m=met[w];float n=0.,st=0.,ct=0.,k=0.,d=0.,dp=1.;int res=0;bool tw=m==22||m==23||m==28||m==30;vec2 pv=tw?z:z+vec2(.1,0.),of=m==22?vec2(0.,-.3615445):m==28?vec2(0.,.8341152):m==30?vec2(-.4,.8):vec2(0.,2.);
 if(m==28){PW=z-vec2(.5,0.);pv=z+vec2(.5,0.);}if(m==29){vec2 e=z-cen;pv=cen+mul(e,vec2(-.5,.8660254));PW=cen+mul(e,vec2(-.5,-.8660254));}
 for(int i=0;i<N;i++){
  if(sinf==1&&m==17){if(abs(z.y)>12.){float j=fall(z);if(j>0.){n+=log(1.+j);continue;}}k=floor(z.x/PI+.5);d=length(z-vec2(k*PI,0.));}
  else if(sinf==1){if(abs(z.x)>30.){float s=6.*PI*floor(z.x/(6.*PI)+.5);z.x-=s;pv.x-=s;PW.x-=s;}
   if(abs(z.y)>12.){if(D[w]>0.&&(!tw||(length(pv-z-sign(z.y)*of)<4e-3+4e-7*length(z)&&(m!=28||length(PW-pv-sign(z.y)*of)<4e-3+4e-7*length(z))))){float s=sign(z.y),j=floor((abs(z.y)-11.)/D[w])+1.;z+=s*j*vec2(SX[w],-D[w]);if(tw){pv=z+s*of;PW=z+2.*s*of;}n+=log(1.+j);continue;}else if(m==29){float j=fallE(z,pv,PW);if(j>0.){n+=log(1.+j);continue;}}else if(m==27)break;else if(!tw&&abs(z.y)>18.){res=2;break;}}
   k=floor(z.x/PI+.5);d=length(z-vec2(k*PI,0.));}
  else{d=1e9;for(int j=0;j<deg;j++){float e=length(z-rt[j]);if(e<d){d=e;k=float(j);}}}
  if(d<2e-3&&(!tw||length(z-pv)<(m==30?6e-3:.3))){res=1;if(m==17&&sinf==1&&k==0.)n+=clamp(1.-log(2e-3/max(d,1e-30)),0.,1.);else if(lord[w]>0.){float q=lk[w*6+(sinf==1?0:int(k))];if(m==27&&sinf==1)q=mod(k,2.)<.5?-.8958797:.3030679;if(m==29&&lord[w]<1.){vec2 a,b,c;F(z,a,b,c);q=log(max(.05,length(.5*dv(c,b)-inv(z-pv)-inv(z-PW))));}float ld=log(max(d,1e-30));if(d<2e-5)ld=m==15||m==28?-10.8:min(-10.8,exp(lord[w])*log(dp)+q*(exp(lord[w])-1.));n+=clamp(1.-log(max(ld+q,-1e4)/-6.2146)/lord[w],-1.,2.);}else n+=clamp(1.-log(2e-3/max(d,1e-9))/(m==24?.4331896:m==30?.091678:.7732),0.,1.);break;}
  dp=d;
  vec2 f,g,h;F(z,f,g,h);st+=.5+.5*sin(3.*atan(f.y,f.x));ct+=1.;
  vec2 y=step1(m,z,pv);pv=m==22||m==28||m==29?YN:z;if(m>27)PW=WN;
  if(!(length(y)<(m==17?3e4:1e6))&&!(m==28&&sinf==1&&abs(y.y)>30.)){res=2;break;}
  z=y;n+=1.;}
 if(raw==1)return vec3(float(res)/2.,(clamp(k,-100.,100.)+100.)/255.,0.);
 float h=log(1.+n);st/=max(ct,1.);float M=sinf==1?3.:float(deg);
 vec3 c=res==1?pal(.55*h+mod(k,M)/M+.1*st):res==2&&m>=16&&sinf==1?pa:res==2?pal(.55*h+.1*st)*.45:vec3(.015,.015,.03);
 vec3 s=lit(h*3.,c);return res==0?c:s;}
vec3 mandel(vec2 c){vec2 z=vec2(0.);float q=length(c-vec2(.25,0.));
 bool in1=c.x<q-2.*q*q+.25||dot(c+I,c+I)<.0625;
 for(int i=0;i<N*4&&!in1;i++){z=mul(z,z)+c;float m=dot(z,z);if(m>1e4){float h=log(max(float(i)+2.-log2(.5*log(m)),1.));return pal(.45*h+.05)*smoothstep(-.6,2.6,h);}}
 return vec3(.03,.045,.09);}
void main(){vec3 s=vec3(0.);float A=float(aa);vec2 fc=gl_FragCoord.xy+off;
 for(int i=0;i<aa;i++)for(int j=0;j<aa;j++){vec2 p=(fc-.5+(vec2(i,j)+.5)/A-.5*full)/full.x;vec2 z=ctr+p*wid;
  s+=mode==1?mandel(z):roots(z,fc.x/full.x<split?0:1);}
 O=vec4(s/(A*A),1.);}`;

const GL = (() => {
  const cv = document.createElement("canvas"), gl = cv.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false });
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr); const U = {}; const u = n => U[n] ??= gl.getUniformLocation(pr, n);
  // draws one tile of a W x H picture; without a tile, the whole picture
  return (s, W, H, aa, tile) => {
    const [x, y, w, h] = tile || [0, 0, W, H];
    if (cv.width < w || cv.height < h) { cv.width = Math.max(cv.width, w); cv.height = Math.max(cv.height, h); }
    gl.viewport(0, 0, w, h); const F = FUNCS[s.f || 0], P = PALS[s.p], ms = [s.m || 0, s.m2 ?? s.m ?? 0];
    gl.uniform2f(u("ctr"), ...s.c); gl.uniform2f(u("off"), x, H - y - h); gl.uniform2f(u("full"), W, H); gl.uniform1f(u("wid"), s.w);
    gl.uniform1f(u("split"), s.split ?? 2); gl.uniform1i(u("mode"), s.mandel ? 1 : 0); gl.uniform1iv(u("met[0]"), ms);
    gl.uniform1i(u("aa"), aa); gl.uniform1i(u("sinf"), F.sin ? 1 : 0); gl.uniform1i(u("N"), ms.some(m => m > 28) ? 400 : 160); gl.uniform2f(u("cen"), ...F.c); gl.uniform1i(u("raw"), s.raw ? 1 : 0);
    gl.uniform1fv(u("D[0]"), ms.map(m => WALK[m])); gl.uniform1fv(u("SX[0]"), ms.map(m => SIDE[m])); gl.uniform1fv(u("lord[0]"), ms.map(m => F.sin ? Math.log(METHODS[m].os) : Math.log(m === 29 && F.r.length === 3 ? 3 : METHODS[m].ord)));
    const K = new Float32Array(12); ms.forEach((m, i) => (F.r || [0]).forEach((_, k) => K[i * 6 + k] = errK(m, F, k))); gl.uniform1fv(u("lk[0]"), K);
    if (F.r) { gl.uniform1i(u("deg"), F.r.length); gl.uniform2fv(u("rt[0]"), F.r.flat()); }
    gl.uniform3f(u("pa"), ...P.a); gl.uniform3f(u("pb"), ...P.b); gl.uniform3f(u("pc"), ...P.c); gl.uniform3f(u("pd"), ...P.d);
    gl.drawArrays(gl.TRIANGLES, 0, 3); return [cv, 0, cv.height - h, w, h];
  };
})();

// A picture you can drag, pinch and click. s is its state; o.over(ctx, view) draws on top, o.tap(z) gets clicks.
class View {
  constructor(el, s, o = {}) {
    this.el = el; this.s = s; this.o = o; this.home = { c: [...s.c], w: s.w };
    this.cv = document.createElement("canvas"); this.ov = document.createElement("canvas"); this.ov.className = "ov"; el.prepend(this.cv, this.ov);
    const io = new IntersectionObserver(e => { this.vis = e[e.length - 1].isIntersecting; if (this.vis && this.dirty) this.draw(); }, { rootMargin: "200px" }); io.observe(el);
    const ro = new ResizeObserver(() => this.draw()); ro.observe(el); this.events();
  }
  get W() { return this.el.clientWidth; } get H() { return this.el.clientHeight; }
  toZ(x, y) { const k = this.s.w / this.W; return [this.s.c[0] + (x - this.W / 2) * k, this.s.c[1] - (y - this.H / 2) * k]; }
  toP(z) { const k = this.W / this.s.w; return [(z[0] - this.s.c[0]) * k + this.W / 2, this.H / 2 - (z[1] - this.s.c[1]) * k]; }
  draw(fast) {
    if (!GL || !this.W) return; if (!this.vis) { this.dirty = true; return; }
    this.fast = fast; clearTimeout(this.tm); if (fast) this.tm = setTimeout(() => this.draw(), 180);
    if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.paint(); });
  }
  paint() {
    this.dirty = false; const r = Math.min(devicePixelRatio || 1, 2) * (this.fast ? .5 : 1), W = Math.round(this.W * r), H = Math.round(this.H * r);
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    this.cv.getContext("2d").drawImage(...GL(this.s, W, H, this.fast ? 1 : 2), 0, 0, W, H); this.overlay(); this.o.drawn?.(this.fast);
  }
  overlay() {
    const r = Math.min(devicePixelRatio || 1, 2), W = Math.round(this.W * r), H = Math.round(this.H * r);
    if (this.ov.width !== W || this.ov.height !== H) { this.ov.width = W; this.ov.height = H; }
    const x = this.ov.getContext("2d"); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, this.W, this.H); this.o.over?.(x, this);
  }
  zoom(k, x = this.W / 2, y = this.H / 2) {
    const a = this.toZ(x, y); this.s.w = Math.max(this.s.mandel ? 2e-3 : 4e-3, Math.min(60, this.s.w * k)); const b = this.toZ(x, y);
    this.s.c = [this.s.c[0] + a[0] - b[0], this.s.c[1] + a[1] - b[1]]; this.draw(true);
  }
  reset() { this.s.c = [...this.home.c]; this.s.w = this.home.w; this.draw(); }
  events() {
    const P = new Map(), e = this.ov; let moved = 0, dist = 0, grab = null;
    const at = v => { const r = e.getBoundingClientRect(); return [v.clientX - r.left, v.clientY - r.top]; };
    e.addEventListener("pointerdown", v => { const p = at(v); P.set(v.pointerId, p); e.setPointerCapture(v.pointerId); moved = P.size > 1 ? 99 : 0; grab = P.size === 1 ? this.o.grab?.(p, v.pointerType === "touch" ? 26 : 16) ?? null : null; if (P.size === 2) { const [a, b] = [...P.values()]; dist = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    e.addEventListener("pointermove", v => {
      const p = at(v); if (!P.has(v.pointerId)) { if (this.o.grab) e.style.cursor = this.o.grab(p, 16) != null ? "grab" : ""; return; }
      const q = P.get(v.pointerId), dx = p[0] - q[0], dy = p[1] - q[1]; moved += Math.abs(dx) + Math.abs(dy); P.set(v.pointerId, p);
      if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); this.zoom(dist / d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); dist = d; }
      else if (grab != null) this.o.dragTo(grab, this.toZ(...p));
      else if (moved > 5) { const k = this.s.w / this.W; this.s.c = [this.s.c[0] - dx * k, this.s.c[1] + dy * k]; this.draw(true); }
    });
    const up = v => { if (!P.has(v.pointerId)) return; const p = at(v); P.delete(v.pointerId); if (v.type === "pointerup" && moved <= 5 && grab == null) this.o.tap?.(this.toZ(...p)); };
    e.addEventListener("pointerup", up); e.addEventListener("pointercancel", up);
    e.addEventListener("wheel", v => { if (!v.ctrlKey && !v.metaKey) return; v.preventDefault(); this.zoom(Math.exp(v.deltaY * .01), ...at(v)); }, { passive: false });
    e.addEventListener("dblclick", v => this.zoom(.5, ...at(v)));
  }
}

return { PI: PI, METHODS: METHODS, FUNCS: FUNCS, PALS: PALS, GL: GL, View: View, orbitJS: orbitJS, stepJS: stepJS, evalF: evalF, rootOf: rootOf, fall: fall, fallE: fallE, two: two, start: start, calm: calm, walkOn: walkOn, settled: settled, WALK: WALK, SIDE: SIDE, OFF: OFF };
})();
/* Compare two methods (v76): one window, two root-finding methods, a divider to drag.
   The picture and the arithmetic come from rootlab.js. */
(function () {
  "use strict";
  var root = document.querySelector("[data-duo]"); if (!root) return;
  var L = window.RootLab; if (!L || !L.GL) { root.classList.add("nogl"); return; }
  var $ = function (q) { return root.querySelector(q); }, M = L.METHODS, F5 = L.FUNCS.slice(0, 5), PI = Math.PI;
  var TEX = ["\\sin z", "z^3 - 1", "z^4 - 1", "z^3 - 2z + 2", "z^6 + z^3 - 1"];
  var s = { m: 0, m2: 10, f: 0, p: 1, c: [PI / 2, 0], w: 3.2, split: .5 }, timer;
  var stage = $(".duo-stage"), bar = $(".duo-bar");

  function dot(x, p) { x.beginPath(); x.arc(p[0], p[1], 4.5, 0, 7); x.fillStyle = "#fff"; x.fill(); x.lineWidth = 2; x.strokeStyle = "#04060d"; x.stroke(); }
  function roots(x, v) {
    var F = L.FUNCS[s.f], R = F.r || Array.from({ length: 41 }, function (_, i) { return [(i - 20) * PI, 0]; });
    R.forEach(function (r) { var p = v.toP(r); if (p[0] > -10 && p[1] > -10 && p[0] < v.W + 10 && p[1] < v.H + 10) dot(x, p); });
  }
  var view = new L.View(stage, s, { drawn: function () { clearTimeout(timer); timer = setTimeout(stats, 200); }, over: roots });

  // 40 x 40 starting points across the window, each followed in double precision
  function stats() {
    var F = L.FUNCS[s.f], h = s.w * view.H / view.W;
    [[s.m, ".duo-ca", ".duo-cas", ".duo-ta"], [s.m2, ".duo-cb", ".duo-cbs", ".duo-tb"]].forEach(function (q) {
      var m = q[0], a = [], ok;
      for (var i = 0; i < 40; i++) for (var j = 0; j < 40; j++) {
        var o = L.orbitJS(m, F, [s.c[0] + s.w * ((i + .5) / 40 - .5), s.c[1] + h * ((j + .5) / 40 - .5)]);
        if (o.root != null) a.push(o.steps);
      }
      // a few points next to a pole are thrown very far and need thousands of steps, so give the middle value, not the average
      ok = a.length; a.sort(function (x, y) { return x - y; });
      var at = function (p) { return a[Math.ceil(p * ok) - 1]; }, n = at(.5), n9 = at(.9), e = M[m].ev;
      $(q[3]).textContent = M[m].n;
      $(q[1]).textContent = ok ? n + (n === 1 ? " step" : " steps") : "No roots found";
      $(q[2]).textContent = e + " evaluation" + (e > 1 ? "s" : "") + " per step" + (ok ? ", so " + n * e + " in all. Nine points in ten need at most " + n9 + (n9 === 1 ? " step. " : " steps. ") : ". ") + (ok / 16).toFixed(ok === 1600 ? 0 : 1) + "% of points reach a root.";
    });
  }

  function split(x) {
    s.split = Math.max(.02, Math.min(.98, x)); bar.style.left = s.split * 100 + "%";
    bar.setAttribute("aria-valuenow", Math.round(s.split * 100)); view.draw(true);
  }
  bar.addEventListener("pointerdown", function (e) { bar.setPointerCapture(e.pointerId); });
  bar.addEventListener("pointermove", function (e) { if (e.buttons) { var r = stage.getBoundingClientRect(); split((e.clientX - r.left) / r.width); } });
  bar.addEventListener("keydown", function (e) { var d = { ArrowLeft: -.03, ArrowRight: .03 }[e.key]; if (d) { e.preventDefault(); split(s.split + d); } });

  [["#duo-a", "m"], ["#duo-b", "m2"]].forEach(function (q) {
    var sel = $(q[0]); [0, 17, 23, 30, 24, 25, 29, 1, 16, 2, 3, 21, 4, 26, 6, 19, 20, 22, 27, 18, 7, 8, 9, 10, 11, 12, 13, 14, 5, 15, 28].forEach(function (i) { sel.add(new Option(M[i].n, i)); }); sel.value = s[q[1]];
    sel.addEventListener("change", function () { s[q[1]] = +sel.value; view.draw(); });
  });

  var box = $(".duo-f"), btns = F5.map(function (F, i) {
    var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", F.n);
    if (window.katex) { try { window.katex.render(TEX[i], b, { throwOnError: false }); } catch (e) { b.textContent = F.n; } } else b.textContent = F.n;
    b.addEventListener("click", function () { pick(i); s.f = i; s.c = F.c.slice(); s.w = F.w; view.home = { c: F.c.slice(), w: F.w }; view.draw(); });
    box.appendChild(b); return b;
  });
  function pick(i) { btns.forEach(function (b, j) { b.classList.toggle("on", i === j); b.setAttribute("aria-pressed", i === j); }); }
  pick(0);

  root.querySelectorAll("[data-duo-act]").forEach(function (b) {
    b.addEventListener("click", function () { var a = b.dataset.duoAct; if (a === "zin") view.zoom(.6); else if (a === "zout") view.zoom(1 / .6); else view.reset(); });
  });
})();
