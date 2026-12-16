/* Ray-landing playground for N(z) = z - tan z (Ahamed, Allu, Chakraborty, arXiv:2612.12594).
   Internal rays of the immediate basin U0 are computed by pulling back through the Böttcher
   coordinate B (B(N z) = B(z)^3, B'(0) = i/sqrt3), i.e. by solving N^n(z) = B^{-1}(small) with Newton. */
(function () {
  var root = document.querySelector("[data-rays]");
  if (!root) return;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches, cv = root.querySelector(".rp-c"), dk = root.querySelector(".rp-d"), out = root.querySelector(".rp-out"), thR = root.querySelector(".rp-th");
  var TMIN = 1e-7, PI = Math.PI, TAU = 2 * PI, XS = 1.1655611852072114; // x*: root of tan x = 2x
  var LEVELS = [1.75, 2.5, 3.6], level = 0, VIEW = { cx: 0, cy: 0, h: LEVELS[0] }; // half-height of the visible window; zooms out when a ray lands higher up

  // ---- complex helpers on [re, im] ----
  function tanc(x, y) {
    if (Math.abs(y) > 20) return [0, y > 0 ? 1 : -1];
    var d = Math.cos(2 * x) + Math.cosh(2 * y); return [Math.sin(2 * x) / d, Math.sinh(2 * y) / d];
  }
  function N(z) { var t = tanc(z[0], z[1]); return [z[0] - t[0], z[1] - t[1]]; }
  function dN(z) { var t = tanc(z[0], z[1]); return [-(t[0] * t[0] - t[1] * t[1]), -2 * t[0] * t[1]]; } // -tan^2 z
  function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function div(a, b) { var d = b[0] * b[0] + b[1] * b[1] || 1e-300; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }

  // ---- internal ray R(theta) as a polyline, from near 0 out to (almost) the boundary ----
  function ray(theta) {
    var pts = [], t = 4, z = null, ok = true;
    while (t > TMIN && ok) {
      var n = 0, s = t; while (s < 4) { s *= 3; n++; }
      var a = TAU * ((theta * Math.pow(3, n)) % 1), m = Math.exp(-s), sq3 = Math.sqrt(3);
      var w = [sq3 * m * Math.sin(a), -sq3 * m * Math.cos(a)]; // B^{-1}(u) ~ -i*sqrt3*u
      if (!z) z = w.slice();
      for (var it = 0; it < 12; it++) {
        var y = z.slice(), d = [1, 0];
        for (var k = 0; k < n; k++) { d = mul(d, dN(y)); y = N(y); }
        var step = div([y[0] - w[0], y[1] - w[1]], d);
        var sl = Math.hypot(step[0], step[1]); if (!isFinite(sl)) { ok = false; break; }
        if (sl > .3) { step[0] *= .3 / sl; step[1] *= .3 / sl; }
        z = [z[0] - step[0], z[1] - step[1]];
        if (sl < 1e-12) break;
      }
      if (!ok || Math.abs(z[1]) > 60) break;
      pts.push(z.slice());
      t *= .92;
    }
    return pts;
  }

  // rays to poles and prepoles creep in only logarithmically, so finish them with the exact point:
  // solve N^(n-1)(v) = ±π/2 by Newton, starting from where the computed ray stopped
  function prepole(th, n, z) {
    var a = (th * Math.pow(3, n - 1)) % 1, tgt = [a < .5 ? PI / 2 : -PI / 2, 0];
    z = z.slice();
    for (var it = 0; it < 40; it++) {
      var y = z.slice(), d = [1, 0];
      for (var k = 0; k < n - 1; k++) { d = mul(d, dN(y)); y = N(y); }
      var st = div([y[0] - tgt[0], y[1] - tgt[1]], d), sl = Math.hypot(st[0], st[1]);
      if (!isFinite(sl)) return null; if (sl > .05) { st[0] *= .05 / sl; st[1] *= .05 / sl; }
      z = [z[0] - st[0], z[1] - st[1]]; if (sl < 1e-13) break;
    }
    return z;
  }

  // ---- what Theorem 2.3 says about an angle ----
  var DEN = [2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 27, 32, 36, 48, 54, 72, 81, 108, 144, 162, 180, 243, 324, 360, 486, 720, 1458];
  function frac(th) {
    for (var i = 0; i < DEN.length; i++) { var q = DEN[i], p = Math.round(th * q); if (Math.abs(th * q - p) < 1e-9) { var g = gcd(p, q); return [p / g, q / g]; } }
    return null;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a) || 1; }
  function tex(f) { return f ? (f[0] === 0 ? "0" : "\\tfrac{" + f[0] + "}{" + f[1] + "}") : null; }
  function show(th) { var f = frac(th); return f && f[1] <= 162 ? tex(f) : th.toFixed(4); }
  // exact test for a rational p/q in [0,1]: is it in the middle-thirds Cantor set? (ternary digits by integer arithmetic)
  function cantorQ(p, q) {
    var seen = {};
    for (;;) { if (p === 0 || p === q || seen[p]) return true; seen[p] = 1; p *= 3; var d = Math.floor(p / q); p -= d * q; if (d === 1) return p === 0; }
  }
  function inCantor(x) { // floating-point angle: digits are only trustworthy to about 3^-18
    for (var i = 0; i < 18; i++) { if (x < 1e-7 || x > 1 - 1e-7) return true; x *= 3; var d = Math.floor(x); if (d === 1) return x - 1 < 1e-6; x -= d; }
    return true;
  }
  function leafPartner(th) {
    if (Math.abs(th) < 1e-9 || Math.abs(th - 1) < 1e-9) return [.5, 0];
    if (Math.abs(th - .5) < 1e-9) return [0, 0];
    for (var n = 1; n <= 6; n++) {
      var q = 2 * Math.pow(3, n), m = Math.round(th * q);
      if (Math.abs(th * q - m) > 1e-9) continue;
      if (m % 3 === 1) return [(m + 1) / q, n];
      if (m % 3 === 2) return [(m - 1) / q, n];
    }
    return null;
  }
  function describe(th) {
    var f = frac(th), lp = leafPartner(th), name = "$R(" + show(th) + ")$", s, onL0, onL1;
    if (f) { onL0 = 2 * f[0] <= f[1] && cantorQ(2 * f[0], f[1]); onL1 = 2 * f[0] >= f[1] && cantorQ(2 * f[0] - f[1], f[1]); }
    else { onL0 = th <= .5 && inCantor(2 * th); onL1 = th >= .5 && inCantor(2 * th - 1); }
    if (lp && lp[1] === 0) s = name + " goes off to $\\infty$, together with $R(" + show(lp[0]) + ")$: these are the two accesses to infinity.";
    else if (Math.abs(th - .25) < 1e-9) s = name + " is the real segment $(0, x^*)$ and lands at $x^* \\approx 1.16556$ (the root of $\\tan x = 2x$).";
    else if (Math.abs(th - .75) < 1e-9) s = name + " is the real segment $(-x^*, 0)$ and lands at $-x^*$.";
    else if (lp) {
      var pf = show(lp[0]), pole = (th < .5) ? "\\tfrac{\\pi}{2}" : "-\\tfrac{\\pi}{2}";
      s = name + " and $R(" + pf + ")$ land <b>together</b>" + (lp[1] === 1 ? " at the pole $" + pole + "$." : ": their common landing point hits a pole after " + (lp[1] - 1) + (lp[1] === 2 ? " step" : " steps") + " of $N$.");
    } else if (onL0 || onL1) s = name + " lands on the wall $\\operatorname{Re} z = " + (onL0 ? "" : "-") + "\\tfrac{\\pi}{2}$ that $\\mathcal U_0$ shares with $\\mathcal U_{" + (onL0 ? "1" : "-1") + "}$ (its angle is in " + (onL0 ? "$\\tfrac12 C$" : "$\\tfrac12 + \\tfrac12 C$") + "). The mirror ray from the neighbouring basin lands at the same point.";
    else s = name + " lands at a point that only it reaches. Almost every angle does this: the angles that reach the wall form a Cantor set of measure zero, so a random drag misses it. Try a preset.";
    return { s: s, lp: lp, wall: onL0 ? 1 : (onL1 ? -1 : 0) };
  }

  // ---- exact landing points on the walls ----
  // On Re z = ±π/2 the map is N(±π/2 + iy) = ±π/2 + i(y - coth y). The ray R(p/q) lands at a point with the same
  // (pre)period under N as p/q has under tripling, so solve g^(a+b)(y) = g^a(y) for it, starting from the ray's end.
  function orbitOf(f) { var p = f[0], q = f[1], seen = {}, i = 0; while (!(p in seen)) { seen[p] = i++; p = (3 * p) % q; } return [seen[p], i - seen[p]]; }
  function gw(y) { return y - 1 / Math.tanh(y); }
  function refineWall(f, e) {
    var ab = orbitOf(f), a = ab[0], b = ab[1]; if (a + b > 40) return null;
    function h(y) { var u = y, i; for (i = 0; i < a; i++) u = gw(u); var w = u; for (i = 0; i < b; i++) w = gw(w); return w - u; }
    var y = e[1];
    for (var it = 0; it < 60; it++) { var hv = h(y), d = (h(y + 1e-7) - h(y - 1e-7)) / 2e-7; if (!isFinite(hv) || !isFinite(d) || !d) return null; var st = hv / d; y -= st; if (Math.abs(st) < 1e-13) break; }
    return (isFinite(y) && Math.abs(y - e[1]) < .02) ? [e[0] > 0 ? PI / 2 : -PI / 2, y] : null;
  }
  // what to say about where the ray lands (only for points we know accurately: wall points and prepoles)
  function landingText(info, e, exact) {
    var isInf = info.lp && info.lp[1] === 0, isPole = info.lp && info.lp[1] === 1, top = LEVELS[LEVELS.length - 1];
    if (!e || isInf) return "";
    var off = Math.abs(e[1]) > top ? ", off the " + (e[1] > 0 ? "top" : "bottom") + " of the picture." : ".";
    if (!isPole && (info.wall || info.lp)) {
      var onW = Math.abs(Math.abs(e[0]) - PI / 2) < 1e-6, sure = exact || info.lp, dg = sure ? 3 : 2;
      var re = onW || info.wall ? (e[0] > 0 ? "" : "-") + "\\tfrac{\\pi}{2}" : e[0].toFixed(4);
      var im = Math.abs(e[1]) < 5e-5 ? "" : " " + (e[1] >= 0 ? "+" : "-") + " " + Math.abs(e[1]).toFixed(dg) + "\\,i";
      return " Landing point: <span style=\"white-space:nowrap\">$" + ((onW || info.wall) && sure ? "" : "\\approx ") + re + im + "$</span>" + off;
    }
    return Math.abs(e[1]) > top ? " Its landing point is off the " + (e[1] > 0 ? "top" : "bottom") + " of the picture." : "";
  }

  // ---- background: basins of N, the immediate basin U0 lit in gold ----
  var ctx = cv.getContext("2d"), bg = null, bgs = [], W = 0, H = 0, dpr = 1;
  function toPx(z) { var s = H / (2 * VIEW.h); return [W / 2 + (z[0] - VIEW.cx) * s, H / 2 - (z[1] - VIEW.cy) * s]; }
  function render(lv) {
    level = lv; VIEW.h = LEVELS[lv];
    var r = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
    var q = (window.matchMedia("(hover: none)").matches ? .75 : 1);
    W = Math.max(2, Math.round(r.width * dpr * q)); H = Math.max(2, Math.round(r.height * dpr * q));
    cv.width = W; cv.height = H;
    var img = ctx.createImageData(W, H), D = img.data, K = new Int16Array(W * H), Hg = new Float32Array(W * H), s = 2 * VIEW.h / H, LG3 = Math.log(3), SQ3 = Math.sqrt(3);
    // pass 1: which root, and a smooth height hg = -log3(potential). The potential is the Böttcher one,
    // G = -log|B|, so the level curves hg = integer are equipotentials and N sends each to the previous one
    for (var j = 0; j < H; j++) for (var i = 0; i < W; i++) {
      var x = VIEW.cx + (i - W / 2) * s, y = VIEW.cy - (j - H / 2) * s, n = 0, k = 999, hg = 60;
      for (; n < 70; n++) {
        if (Math.abs(y) > 30) break;
        var d = Math.cos(2 * x) + Math.cosh(2 * y), tx = Math.sin(2 * x) / d, ty = Math.sinh(2 * y) / d, m2 = tx * tx + ty * ty;
        if (m2 < 1e-6) { k = Math.round(x / PI); hg = n - Math.log(-Math.log(Math.sqrt(m2) / SQ3 + 1e-300)) / LG3; break; }
        x -= tx; y -= ty;
      }
      K[j * W + i] = k; Hg[j * W + i] = hg;
    }
    // pass 2: flood-fill the immediate basin of 0 from the centre pixel
    var U = new Uint8Array(W * H), st = [], c0 = toPx([0, 0]), p0 = Math.round(c0[1]) * W + Math.round(c0[0]);
    if (K[p0] === 0) { U[p0] = 1; st.push(p0); }
    while (st.length) {
      var p = st.pop(), px = p % W, py = (p - px) / W;
      var nb = [px > 0 ? p - 1 : -1, px < W - 1 ? p + 1 : -1, py > 0 ? p - W : -1, py < H - 1 ? p + W : -1];
      for (var e = 0; e < 4; e++) { var b = nb[e]; if (b >= 0 && !U[b] && K[b] === 0) { U[b] = 1; st.push(b); } }
    }
    // pass 3: colour. Relief lighting from the height, equipotential rings, and a bright rim on the Julia set
    var GOLD = [[255, 222, 150], [222, 160, 72], [150, 92, 34], [78, 44, 18]], BRNZ = [[150, 112, 70], [104, 72, 40], [60, 40, 24], [30, 20, 14]],
        BLUE = [[96, 150, 222], [40, 84, 168], [18, 42, 104], [8, 18, 52]], TEAL = [[92, 190, 196], [30, 110, 140], [14, 56, 92], [6, 22, 48]];
    function ramp(P, u) { u = u < 0 ? 0 : (u > 1 ? 1 : u); var t = u * 3, a = Math.min(2, Math.floor(t)), f = t - a, A = P[a], B = P[a + 1]; return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f]; }
    var Lx = -.46, Ly = -.58, Lz = .67, Hx = Lx, Hy = Ly, Hz = Lz + 1, hl = Math.hypot(Hx, Hy, Hz); Hx /= hl; Hy /= hl; Hz /= hl;
    var KS = 1.5 * (H / 1000) * (LEVELS[0] / VIEW.h) + .9; // relief strength, kept similar at every zoom level and size
    for (var jj = 0; jj < H; jj++) for (var ii = 0; ii < W; ii++) {
      var o = jj * W + ii, kk = K[o], h0 = Hg[o], rgb, rim = 0;
      if (kk === 999) { D[4 * o] = 250; D[4 * o + 1] = 232; D[4 * o + 2] = 190; D[4 * o + 3] = 255; continue; }
      var l = ii > 0 ? o - 1 : o, r2 = ii < W - 1 ? o + 1 : o, u = jj > 0 ? o - W : o, dn = jj < H - 1 ? o + W : o;
      if (K[l] !== kk || K[r2] !== kk || K[u] !== kk || K[dn] !== kk) rim = 1;
      var gx = (K[l] === kk && K[r2] === kk) ? (Hg[r2] - Hg[l]) * .5 : 0, gy = (K[u] === kk && K[dn] === kk) ? (Hg[dn] - Hg[u]) * .5 : 0;
      var gm = Math.hypot(gx, gy), nx = -gx * KS, ny = -gy * KS, nl = Math.hypot(nx, ny, 1); nx /= nl; ny /= nl; var nz = 1 / nl;
      var dif = Math.max(0, nx * Lx + ny * Ly + nz * Lz), sp = Math.pow(Math.max(0, nx * Hx + ny * Hy + nz * Hz), 40);
      var uu = (h0 + 1.6) / 7.5;
      rgb = ramp(U[o] ? GOLD : (kk === 0 ? BRNZ : ((kk & 1) ? BLUE : TEAL)), uu);
      var sh = .5 + .62 * dif, ring = 0;
      if (gm > 1e-6) { var fr = h0 - Math.floor(h0), dd = Math.min(fr, 1 - fr) / gm; ring = dd < 1.1 ? (1 - dd / 1.1) * (U[o] ? .34 : .2) * Math.max(0, 1 - uu * .8) : 0; } // equipotential lines, about a pixel wide
      var glow = Math.min(1, Math.max(0, (h0 - 5) / 14)) * .5; // points that take long sit close to the Julia set
      for (var c3 = 0; c3 < 3; c3++) {
        var v = rgb[c3] * sh + 255 * sp * (U[o] ? .55 : .4);
        v += (255 - v) * ring;
        var G = c3 === 0 ? 255 : (c3 === 1 ? 232 : 186); v += (G - v) * Math.max(glow, rim * .8);
        D[4 * o + c3] = v > 255 ? 255 : v;
      }
      D[4 * o + 3] = 255;
    }
    bg = bgs[lv] = img;
  }

  // ---- drawing the rays ----
  var theta = 1 / 6, comb = null, cur = null, partner = null;
  function line(pts, col, w, glow) {
    if (!pts || pts.length < 2) return;
    ctx.save(); ctx.lineJoin = ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.lineWidth = w * dpr;
    if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow * dpr; }
    ctx.beginPath(); var a = toPx(pts[0]); ctx.moveTo(a[0], a[1]);
    for (var i = 1; i < pts.length; i++) { a = toPx(pts[i]); ctx.lineTo(a[0], a[1]); }
    ctx.stroke(); ctx.restore();
  }
  function dot(z, col, r) { var a = toPx(z); ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14 * dpr; ctx.beginPath(); ctx.arc(a[0], a[1], r * dpr, 0, TAU); ctx.fill(); ctx.restore(); }
  function mirror(pts, side) { return pts.map(function (z) { return [side * PI - z[0], z[1]]; }); }
  function reach() { // how far up or down the picture has to go to show the landing point
    var m = 0; [cur, partner].forEach(function (p) { if (p && p.length) m = Math.max(m, Math.abs(p[p.length - 1][1])); });
    return m;
  }
  function draw(prog, pulse) {
    if (!W) return;
    if (prog === undefined) prog = 1;
    function part(p) { return (!p || prog >= 1) ? p : p.slice(0, Math.max(2, Math.ceil(p.length * prog))); }
    var need = (info && info.lp && info.lp[1] === 0) ? 0 : reach() * 1.12, lv = 0;
    while (lv < LEVELS.length - 1 && LEVELS[lv] < need) lv++;
    if (bgs[lv]) { level = lv; VIEW.h = LEVELS[lv]; bg = bgs[lv]; } else render(lv);
    ctx.putImageData(bg, 0, 0);
    // the two walls Re z = ±π/2 and the poles
    ctx.save(); ctx.setLineDash([6 * dpr, 6 * dpr]); ctx.lineWidth = 1 * dpr;
    [-1, 1].forEach(function (sg) {
      ctx.strokeStyle = (info && info.wall === sg) ? "rgba(255,226,160,.95)" : "rgba(232,200,140,.35)";
      var a = toPx([sg * PI / 2, -9]), b = toPx([sg * PI / 2, 9]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    });
    ctx.restore();
    if (!comb) { comb = []; for (var i = 0; i < 36; i++) comb.push(ray(i / 36)); }
    comb.forEach(function (p) { line(p, "rgba(255,240,210,.16)", 1); });
    [-1, 1].forEach(function (sg) { var a = toPx([sg * PI / 2, 0]); ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.5 * dpr; var r = 5 * dpr; ctx.beginPath(); ctx.moveTo(a[0] - r, a[1] - r); ctx.lineTo(a[0] + r, a[1] + r); ctx.moveTo(a[0] + r, a[1] - r); ctx.lineTo(a[0] - r, a[1] + r); ctx.stroke(); ctx.restore(); });
    if (info && info.wall && cur) line(part(mirror(cur, info.wall)), "#7fd6d0", 2.4, 12);
    if (partner) line(part(partner), "#ff8fa3", 2.6, 14);
    if (cur) { line(part(cur), "rgba(255,255,255,.35)", 6, 18); line(part(cur), "#fffaf0", 2.6, 10); }
    dot([0, 0], "#ffd27a", 4);
    var end = cur && cur.length ? cur[cur.length - 1] : null;
    if (end && Math.abs(end[1]) <= VIEW.h) {
      if (prog >= 1) dot(end, "#ffffff", 5);
      if (pulse >= 0 && pulse <= 1) { var a3 = toPx(end); ctx.save(); ctx.strokeStyle = "rgba(255,255,255," + (.85 * (1 - pulse)) + ")"; ctx.lineWidth = 2 * dpr; ctx.beginPath(); ctx.arc(a3[0], a3[1], (6 + 30 * pulse) * dpr, 0, TAU); ctx.stroke(); ctx.restore(); }
    }
    else if (prog >= 1 && end && !(info && info.lp && info.lp[1] === 0)) { // landing point is off the picture: mark where the ray leaves
      var up = end[1] > 0, x = null;
      for (var i2 = cur.length - 1; i2 >= 0; i2--) if (Math.abs(cur[i2][1]) <= VIEW.h) { x = toPx(cur[i2])[0]; break; }
      if (x !== null) { var y0 = up ? 6 * dpr : H - 6 * dpr, sg2 = up ? 1 : -1, a2 = 8 * dpr; ctx.save(); ctx.fillStyle = "#fff"; ctx.shadowColor = "#fff"; ctx.shadowBlur = 10 * dpr; ctx.beginPath(); ctx.moveTo(x, y0 - sg2 * 2 * dpr); ctx.lineTo(x - a2, y0 + sg2 * a2); ctx.lineTo(x + a2, y0 + sg2 * a2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    }
  }

  // ---- the disc of angles: Cantor arcs and the leaves of the landing relation ----
  var dctx = dk.getContext("2d"), DS = 0;
  function sizeDisc() { var r = dk.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2); DS = Math.round(r.width * d); dk.width = dk.height = DS; }
  function ang(t) { return -(TAU * t - PI / 2); } // same direction as the ray leaves 0 (B'(0) = i/sqrt3); canvas y points down
  function onC(t, R) { var a = ang(t); return [DS / 2 + R * Math.cos(a), DS / 2 + R * Math.sin(a)]; }
  function geo(t1, t2, R) { // hyperbolic geodesic between two boundary points
    var a = onC(t1, R), b = onC(t2, R), m = (t1 + t2) / 2, dt = Math.abs(t2 - t1);
    if (Math.abs(dt - .5) < 1e-9) { dctx.moveTo(a[0], a[1]); dctx.lineTo(b[0], b[1]); return; }
    var half = PI * dt, rc = R * Math.tan(half), dc = R / Math.cos(half), c = onC(m, dc), a1 = Math.atan2(a[1] - c[1], a[0] - c[0]), a2 = Math.atan2(b[1] - c[1], b[0] - c[0]);
    var d = a2 - a1; while (d > PI) d -= TAU; while (d < -PI) d += TAU;
    dctx.moveTo(a[0], a[1]); dctx.arc(c[0], c[1], rc, a1, a1 + d, d < 0);
  }
  function drawDisc() {
    if (!DS) return;
    var R = DS * .37; dctx.clearRect(0, 0, DS, DS);
    var gr = dctx.createRadialGradient(DS / 2, DS / 2, 0, DS / 2, DS / 2, R); gr.addColorStop(0, "rgba(255,214,140,.22)"); gr.addColorStop(.6, "rgba(255,200,120,.07)"); gr.addColorStop(1, "rgba(255,200,120,.02)");
    dctx.fillStyle = gr; dctx.beginPath(); dctx.arc(DS / 2, DS / 2, R, 0, TAU); dctx.fill();
    dctx.strokeStyle = "rgba(255,255,255,.25)"; dctx.lineWidth = 1; dctx.stroke();
    // leaves up to level 4
    dctx.strokeStyle = "rgba(255,232,190,.5)"; dctx.lineWidth = Math.max(1, DS / 320); dctx.beginPath(); geo(0, .5, R);
    for (var n = 1; n <= 4; n++) { var q = 2 * Math.pow(3, n); for (var m = 1; m < q; m += 3) geo(m / q, (m + 1) / q, R); }
    dctx.stroke();
    // Cantor sets ½C (wall Re z = π/2) and ½+½C (wall Re z = −π/2), to depth 5
    function cant(a, b, d, col) { if (d === 0) { dctx.strokeStyle = col; dctx.beginPath(); dctx.arc(DS / 2, DS / 2, R + DS * .03, ang(b), ang(a)); dctx.stroke(); return; } var t = (b - a) / 3; cant(a, a + t, d - 1, col); cant(b - t, b, d - 1, col); }
    dctx.lineWidth = DS * .022; cant(0, .5, 5, "#ffd27a"); cant(.5, 1, 5, "#7fd6d0");
    // current angle and partner
    var p = onC(theta, R); dctx.strokeStyle = "#fff3d6"; dctx.lineWidth = DS / 160; dctx.beginPath(); dctx.moveTo(DS / 2, DS / 2); dctx.lineTo(p[0], p[1]); dctx.stroke();
    if (info && info.lp) { var pp = onC(info.lp[0], R); dctx.strokeStyle = "#ff8fa3"; dctx.beginPath(); geo(theta, info.lp[0], R); dctx.stroke(); dctx.fillStyle = "#ff8fa3"; dctx.beginPath(); dctx.arc(pp[0], pp[1], DS / 55, 0, TAU); dctx.fill(); }
    dctx.save(); dctx.shadowColor = "#ffe6b0"; dctx.shadowBlur = DS / 18; dctx.fillStyle = "#fff8e8"; dctx.beginPath(); dctx.arc(p[0], p[1], DS / 38, 0, TAU); dctx.fill(); dctx.restore();
    // labels 0, ¼, ½, ¾
    dctx.fillStyle = "rgba(255,255,255,.8)"; dctx.font = "600 " + (DS / 17) + "px Inter, sans-serif"; dctx.textAlign = "center"; dctx.textBaseline = "middle";
    [[0, "0"], [.25, "¼"], [.5, "½"], [.75, "¾"]].forEach(function (l) { var c = onC(l[0], R + DS * .1); dctx.fillText(l[1], c[0], c[1]); });
  }

  // ---- state ----
  var info = null, aid = 0;
  function animate() { // the ray grows out of the root, then a ripple marks where it lands
    cancelAnimationFrame(aid); var t0 = performance.now();
    (function step(now) { var e = now - t0, pr = Math.min(1, e / 650); pr = 1 - Math.pow(1 - pr, 3); draw(pr, (e - 650) / 900); if (e < 1550) aid = requestAnimationFrame(step); else draw(); })(t0);
  }
  function typeset(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false }); }
  function set(th, snap, anim) {
    th = ((th % 1) + 1) % 1;
    if (snap) { var best = null, bd = .006; [0, .5, .25, .75].concat((function () { var a = []; for (var n = 1; n <= 3; n++) { var q = 2 * Math.pow(3, n); for (var m = 0; m <= q; m++) if (m % 3) a.push(m / q); } return a; })()).forEach(function (c) { var d = Math.abs(th - c); d = Math.min(d, 1 - d); if (d < bd) { bd = d; best = c; } }); if (best !== null) th = best % 1; }
    var fq = frac(th); if (fq) th = fq[0] / fq[1];
    theta = th; info = describe(th);
    cur = ray(th); partner = info.lp ? ray(info.lp[0]) : null;
    if (info.lp && info.lp[1] >= 1 && cur.length && partner.length) {
      var e1 = cur[cur.length - 1], e2 = partner[partner.length - 1], v = prepole(th, info.lp[1], [(e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2]);
      if (v && Math.hypot(v[0] - e1[0], v[1] - e1[1]) < .4) { cur.push(v); partner.push(v); }
    }
    thR.textContent = "$\\theta = " + show(th) + "$"; typeset(thR);
    var fine = (info.wall && !info.lp && fq && cur.length) ? refineWall(fq, cur[cur.length - 1]) : null; // exact landing point of a wall ray
    if (fine) cur.push(fine);
    var extra = landingText(info, cur.length ? cur[cur.length - 1] : null, !!fine);
    out.innerHTML = info.s + extra; typeset(out);
    if (anim && !calm) animate(); else { cancelAnimationFrame(aid); draw(); }
    drawDisc();
  }
  function fromDisc(e) {
    var r = dk.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    return (((-Math.atan2(y, x) + PI / 2) / TAU) % 1 + 1) % 1;
  }
  var dragging = false, raf = 0, pend = null;
  function queue(th) { pend = th; if (!raf) raf = requestAnimationFrame(function () { raf = 0; set(pend, true); }); }
  dk.addEventListener("pointerdown", function (e) { dragging = true; dk.setPointerCapture(e.pointerId); stop(); queue(fromDisc(e)); });
  dk.addEventListener("pointermove", function (e) { if (dragging) queue(fromDisc(e)); });
  dk.addEventListener("pointerup", function () { dragging = false; });
  dk.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0); if (d) { e.preventDefault(); stop(); set(theta + d / 162, false); } });

  // presets, ×3 and play
  root.querySelectorAll("[data-th]").forEach(function (b) { b.addEventListener("click", function () { stop(); var v = b.getAttribute("data-th").split("/"); set(+v[0] / (+v[1] || 1), false, true); }); });
  var times = root.querySelector("[data-times3]");
  if (times) times.addEventListener("click", function () { stop(); var f = frac(theta); set(f ? ((3 * f[0]) % f[1]) / f[1] : (3 * theta) % 1, false, true); });
  var playB = root.querySelector("[data-play]"), timer = 0;
  function stop() { if (timer) { clearInterval(timer); timer = 0; if (playB) { playB.classList.remove("on"); playB.textContent = "▶ Spin"; } } }
  if (playB) playB.addEventListener("click", function () { if (timer) return stop(); playB.classList.add("on"); playB.textContent = "■ Stop"; var k = Math.round(theta * 720); timer = setInterval(function () { k = (k + 1) % 720; set(k / 720, false); }, 60); });

  // start when visible
  var started = false;
  function start() {
    if (started) return; started = true;
    sizeDisc(); render(0); var hm = /ray=(\d+)\/(\d+)/.exec(location.hash); set(hm && +hm[2] ? +hm[1] / +hm[2] : 1 / 6, false, true); // #ray=11/24 opens that ray
    var rt = 0; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { sizeDisc(); bgs = []; render(0); set(theta, false); }, 200); });
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { ob.disconnect(); setTimeout(start, 50); } }, { rootMargin: "200px" }).observe(root);
  else start();
})();
