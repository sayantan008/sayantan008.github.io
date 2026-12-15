/* Ray-landing playground for N(z) = z - tan z (Ahamed, Allu, Chakraborty, arXiv:2612.12594).
   Internal rays of the immediate basin U0 are computed by pulling back through the Böttcher
   coordinate B (B(N z) = B(z)^3, B'(0) = i/sqrt3), i.e. by solving N^n(z) = B^{-1}(small) with Newton. */
(function () {
  var root = document.querySelector("[data-rays]");
  if (!root) return;
  var cv = root.querySelector(".rp-c"), dk = root.querySelector(".rp-d"), out = root.querySelector(".rp-out"), thR = root.querySelector(".rp-th");
  var TMIN = 1e-7, PI = Math.PI, TAU = 2 * PI, XS = 1.1655611852072114; // x*: root of tan x = 2x
  var VIEW = { cx: 0, cy: 0, h: 1.75 }; // half-height of the visible window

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
  var DEN = [2, 3, 4, 6, 8, 9, 12, 18, 24, 27, 36, 54, 72, 81, 108, 162, 243, 324, 486];
  function frac(th) {
    for (var i = 0; i < DEN.length; i++) { var q = DEN[i], p = Math.round(th * q); if (Math.abs(th * q - p) < 1e-9) { var g = gcd(p, q); return [p / g, q / g]; } }
    return null;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a) || 1; }
  function tex(f) { return f ? (f[0] === 0 ? "0" : "\\tfrac{" + f[0] + "}{" + f[1] + "}") : null; }
  function inCantor(x) { // x in [0,1]: is it within 1e-9 of the middle-thirds Cantor set?
    for (var i = 0; i < 30; i++) { if (x < 1e-9 || x > 1 - 1e-9) return true; x *= 3; var d = Math.floor(x); if (d === 1 && x - 1 > 1e-7 && 2 - x > 1e-7) return false; if (d === 1) return true; x -= d; }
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
    var f = frac(th), lp = leafPartner(th), name = f ? "$R(" + tex(f) + ")$" : "$R(" + th.toFixed(4) + ")$", s;
    var onL0 = th <= .5 + 1e-12 && inCantor(2 * th), onL1 = th >= .5 - 1e-12 && inCantor(2 * th - 1);
    if (lp && lp[1] === 0) s = name + " goes off to $\\infty$, together with $R(" + tex(frac(lp[0])) + ")$: these are the two accesses to infinity.";
    else if (Math.abs(th - .25) < 1e-9) s = name + " is the real segment $(0, x^*)$ and lands at $x^* \\approx 1.16556$, the root of $\\tan x = 2x$.";
    else if (Math.abs(th - .75) < 1e-9) s = name + " is the real segment $(-x^*, 0)$ and lands at $-x^*$.";
    else if (lp) {
      var pf = tex(frac(lp[0])), pole = (th < .5) ? "\\tfrac{\\pi}{2}" : "-\\tfrac{\\pi}{2}";
      s = name + " and $R(" + pf + ")$ land <b>together</b>" + (lp[1] === 1 ? " at the pole $" + pole + "$." : ": their common landing point hits a pole after " + (lp[1] - 1) + (lp[1] === 2 ? " step" : " steps") + " of $N$.");
    } else if (onL0 || onL1) s = name + " lands on the wall $\\operatorname{Re} z = " + (onL0 ? "" : "-") + "\\tfrac{\\pi}{2}$ that $\\mathcal U_0$ shares with $\\mathcal U_{" + (onL0 ? "1" : "-1") + "}$ (its angle is in " + (onL0 ? "$\\tfrac12 C$" : "$\\tfrac12 + \\tfrac12 C$") + "). The mirror ray from the neighbouring basin lands at the same point.";
    else s = name + " lands at a point that only it reaches. Almost every angle does this: the angles that reach the wall form a Cantor set of measure zero, so a random drag misses it. Try a preset.";
    return { s: s, lp: lp, wall: onL0 ? 1 : (onL1 ? -1 : 0) };
  }

  // ---- background: basins of N, the immediate basin U0 lit in gold ----
  var ctx = cv.getContext("2d"), bg = null, W = 0, H = 0, dpr = 1;
  function toPx(z) { var s = H / (2 * VIEW.h); return [W / 2 + (z[0] - VIEW.cx) * s, H / 2 - (z[1] - VIEW.cy) * s]; }
  function render() {
    var r = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
    var q = (window.matchMedia("(hover: none)").matches ? .75 : 1);
    W = Math.max(2, Math.round(r.width * dpr * q)); H = Math.max(2, Math.round(r.height * dpr * q));
    cv.width = W; cv.height = H;
    var img = ctx.createImageData(W, H), D = img.data, K = new Int16Array(W * H), C = new Uint8Array(W * H), s = 2 * VIEW.h / H;
    for (var j = 0; j < H; j++) for (var i = 0; i < W; i++) {
      var x = VIEW.cx + (i - W / 2) * s, y = VIEW.cy - (j - H / 2) * s, n = 0, k = 999;
      for (; n < 60; n++) {
        if (Math.abs(y) > 30) break;
        var d = Math.cos(2 * x) + Math.cosh(2 * y), tx = Math.sin(2 * x) / d, ty = Math.sinh(2 * y) / d;
        x -= tx; y -= ty;
        if (tx * tx + ty * ty < 1e-12) { k = Math.round(x / PI); break; }
      }
      K[j * W + i] = k; C[j * W + i] = n;
    }
    // flood-fill the immediate basin of 0 from the centre pixel
    var U = new Uint8Array(W * H), st = [], c0 = toPx([0, 0]), p0 = Math.round(c0[1]) * W + Math.round(c0[0]);
    if (K[p0] === 0) { U[p0] = 1; st.push(p0); }
    while (st.length) {
      var p = st.pop(), px = p % W, py = (p - px) / W;
      var nb = [px > 0 ? p - 1 : -1, px < W - 1 ? p + 1 : -1, py > 0 ? p - W : -1, py < H - 1 ? p + W : -1];
      for (var e = 0; e < 4; e++) { var b = nb[e]; if (b >= 0 && !U[b] && K[b] === 0) { U[b] = 1; st.push(b); } }
    }
    for (var o = 0; o < W * H; o++) {
      var kk = K[o], c = C[o], L = .25 + .75 * Math.exp(-c / 7), rr, gg, bb;
      if (U[o]) { rr = 40 + 150 * L; gg = 28 + 105 * L; bb = 14 + 42 * L; }
      else if (kk === 0) { rr = 70 * L + 20; gg = 50 * L + 14; bb = 30 * L + 12; }
      else if (kk === 999) { rr = 8; gg = 10; bb = 22; }
      else { var odd = kk & 1; rr = 10 + (odd ? 22 : 14) * L; gg = 18 + (odd ? 46 : 60) * L; bb = 38 + (odd ? 90 : 76) * L; }
      var edge = c > 12 ? Math.min(1, (c - 12) / 25) : 0; // slow points sit near the Julia set
      D[4 * o] = rr + (235 - rr) * edge * .55; D[4 * o + 1] = gg + (215 - gg) * edge * .55; D[4 * o + 2] = bb + (170 - bb) * edge * .55; D[4 * o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    bg = ctx.getImageData(0, 0, W, H);
    comb = null; draw();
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
  function draw() {
    if (!bg) return;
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
    if (info && info.wall && cur) line(mirror(cur, info.wall), "#7fd6d0", 2.2, 10);
    if (partner) line(partner, "#ff8fa3", 2.4, 12);
    if (cur) line(cur, "#fff3d6", 2.6, 14);
    dot([0, 0], "#ffd27a", 4);
    var end = cur && cur.length ? cur[cur.length - 1] : null;
    if (end && Math.abs(end[1]) < 8) dot(end, "#ffffff", 4.5);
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
    dctx.fillStyle = "rgba(255,210,122,.05)"; dctx.beginPath(); dctx.arc(DS / 2, DS / 2, R, 0, TAU); dctx.fill();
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
    dctx.fillStyle = "#fff3d6"; dctx.beginPath(); dctx.arc(p[0], p[1], DS / 42, 0, TAU); dctx.fill();
    // labels 0, ¼, ½, ¾
    dctx.fillStyle = "rgba(255,255,255,.55)"; dctx.font = (DS / 26) + "px Inter, sans-serif"; dctx.textAlign = "center"; dctx.textBaseline = "middle";
    [[0, "0"], [.25, "¼"], [.5, "½"], [.75, "¾"]].forEach(function (l) { var c = onC(l[0], R + DS * .085); dctx.fillText(l[1], c[0], c[1]); });
  }

  // ---- state ----
  var info = null;
  function typeset(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false }); }
  function set(th, snap) {
    th = ((th % 1) + 1) % 1;
    if (snap) { var best = null, bd = .006; [0, .5, .25, .75].concat((function () { var a = []; for (var n = 1; n <= 3; n++) { var q = 2 * Math.pow(3, n); for (var m = 0; m <= q; m++) if (m % 3) a.push(m / q); } return a; })()).forEach(function (c) { var d = Math.abs(th - c); d = Math.min(d, 1 - d); if (d < bd) { bd = d; best = c; } }); if (best !== null) th = best % 1; }
    theta = th; info = describe(th);
    cur = ray(th); partner = info.lp ? ray(info.lp[0]) : null;
    if (info.lp && info.lp[1] >= 1 && cur.length && partner.length) {
      var e1 = cur[cur.length - 1], e2 = partner[partner.length - 1], v = prepole(th, info.lp[1], [(e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2]);
      if (v && Math.hypot(v[0] - e1[0], v[1] - e1[1]) < .4) { cur.push(v); partner.push(v); }
    }
    var f = frac(th); thR.textContent = "$\\theta = " + (f ? tex(f) : th.toFixed(4)) + "$"; typeset(thR);
    out.innerHTML = info.s; typeset(out);
    draw(); drawDisc();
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
  root.querySelectorAll("[data-th]").forEach(function (b) { b.addEventListener("click", function () { stop(); var v = b.getAttribute("data-th").split("/"); set(+v[0] / (+v[1] || 1), false); }); });
  var times = root.querySelector("[data-times3]");
  if (times) times.addEventListener("click", function () { stop(); var f = frac(theta); set(f ? ((3 * f[0]) % f[1]) / f[1] : (3 * theta) % 1, false); });
  var playB = root.querySelector("[data-play]"), timer = 0;
  function stop() { if (timer) { clearInterval(timer); timer = 0; if (playB) playB.classList.remove("on"); } }
  if (playB) playB.addEventListener("click", function () { if (timer) return stop(); playB.classList.add("on"); timer = setInterval(function () { set(theta + 1 / 720, false); }, 60); });

  // start when visible
  var started = false;
  function start() {
    if (started) return; started = true;
    sizeDisc(); render(); set(1 / 6, false);
    var rt = 0; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { sizeDisc(); render(); set(theta, false); }, 200); });
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { ob.disconnect(); setTimeout(start, 50); } }, { rootMargin: "200px" }).observe(root);
  else start();
})();
