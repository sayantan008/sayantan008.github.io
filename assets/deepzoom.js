/* Deep-zoom Mandelbrot explorer (v102). Perturbation theory with rebasing: one reference orbit in exact BigInt
   fixed point, every pixel as a small double offset, computed in background workers. Each pixel also carries
   dz/dc, which gives the distance estimate b = 2 |z| ln|z| / |dz/dc| used to mark the Mandelbrot set itself. */
(function () {
  "use strict"
  var root = document.querySelector("[data-deep]"); if (!root) return
  function DZCORE() {
    "use strict"
    // decimal string -> BigInt * 2^P
    function toFix(s, P) {
      var neg = s[0] == "-"; if (neg || s[0] == "+") s = s.slice(1)
      var e = 0, m = s.toLowerCase().split("e"); if (m[1]) e = parseInt(m[1]); s = m[0]
      var parts = s.split("."), ip = parts[0] || "0", fp = parts[1] || ""
      var digits = BigInt(ip + fp), d = fp.length - e
      var v = d >= 0 ? (digits << BigInt(P)) / (10n ** BigInt(d)) : (digits << BigInt(P)) * (10n ** BigInt(-d))
      return neg ? -v : v
    }
    function fixToNum(v, P) { var sh = P - 60; return sh > 0 ? Number(v >> BigInt(sh)) / 1152921504606846976 : Number(v) / Math.pow(2, P) }
    // the orbit of 0 under z^2 + c for the centre c, exact to P bits, stored as doubles
    function refOrbit(re, im, P, maxit) {
      var cr = toFix(re, P), ci = toFix(im, P), zr = 0n, zi = 0n, ZR = new Float64Array(maxit + 2), ZI = new Float64Array(maxit + 2), four = 4n << BigInt(P), Pb = BigInt(P), n
      for (n = 0; n <= maxit; n++) {
        ZR[n] = fixToNum(zr, P); ZI[n] = fixToNum(zi, P)
        var r2 = (zr * zr) >> Pb, i2 = (zi * zi) >> Pb
        if (r2 + i2 > four) { n++; break }
        var t = r2 - i2 + cr; zi = ((zr * zi) >> (Pb - 1n)) + ci; zr = t
      }
      return { ZR: ZR, ZI: ZI, len: Math.min(n, maxit + 1) }
    }
    var key = "", ref = null
    // one band of rows. Each pixel c = centre + (x + iy) h e^{i ang}; z_n = Z_m + delta (perturbation, with rebasing),
    // and d_n = dz_n/dc by d_{n+1} = 2 z_n d_n + 1. Result per pixel: S = smooth escape count (-1: no escape within the limit),
    // T = b / h with b = 2 |z_n| ln|z_n| / |d_n| the distance estimate.
    function band(j) {
      var k = j.re + "|" + j.im + "|" + j.P + "|" + j.maxit
      if (k != key) { ref = refOrbit(j.re, j.im, j.P, j.maxit); key = k }
      var ZR = ref.ZR, ZI = ref.ZI, L = ref.len, W = j.W, H = j.H, h = j.h, ca = Math.cos(j.ang), sa = Math.sin(j.ang), maxit = j.maxit, R2 = 1e6
      var rows = j.y1 - j.y0, S = new Float32Array(rows * W), T = new Float32Array(rows * W), nmin = 1e9, nmax = 0, inside = 0, q = 0
      for (var row = j.y0; row < j.y1; row++) for (var i = 0; i < W; i++, q++) {
        var x = (i + .5 - W / 2) * h, y = -(row + .5 - H / 2) * h
        var dcr = x * ca - y * sa, dci = x * sa + y * ca
        var dr = 0, di = 0, m = 0, n = 0, zr = 0, zi = 0, ar = 0, ai = 0, r2 = 0, esc = false, t
        for (; n < maxit; n++) {
          t = 2 * (zr * ar - zi * ai) + 1; ai = 2 * (zr * ai + zi * ar); ar = t
          var Zr = ZR[m], Zi = ZI[m]
          t = 2 * (Zr * dr - Zi * di) + (dr * dr - di * di) + dcr
          di = 2 * (Zr * di + Zi * dr) + 2 * dr * di + dci; dr = t; m++
          zr = ZR[m] + dr; zi = ZI[m] + di; r2 = zr * zr + zi * zi
          if (r2 > R2) { esc = true; break }
          if (m >= L - 1 || r2 < dr * dr + di * di) { dr = zr; di = zi; m = 0 }
        }
        if (!esc) { S[q] = -1; T[q] = 0; inside++ }
        else {
          var steps = n + 1; if (steps < nmin) nmin = steps; if (steps > nmax) nmax = steps
          S[q] = n + 1 - Math.log2(Math.log2(r2) / 2)
          var b = Math.sqrt(r2) * Math.log(r2) / Math.sqrt(ar * ar + ai * ai)   // 2 |z| ln|z| / |d|
          t = b / j.hfull; T[q] = t < 1e30 ? t : 1e30
        }
      }
      return { id: j.id, pass: j.pass, y0: j.y0, y1: j.y1, W: W, S: S, T: T, nmin: nmin, nmax: nmax, inside: inside, L: L }
    }
    if (typeof self !== "undefined" && typeof importScripts === "function") self.onmessage = function (e) { var r = band(e.data); self.postMessage(r, [r.S.buffer, r.T.buffer]) }
    return { band: band, refOrbit: refOrbit, toFix: toFix }
  }
  var cv = root.querySelector("canvas"), ctx = cv.getContext("2d"), rd = root.querySelector(".dz-read")
  var DPR = Math.min(2, window.devicePixelRatio || 1), touch = matchMedia("(pointer:coarse)").matches
  var M0 = { re: root.dataset.mre || "", im: root.dataset.mim || "" }, RHO = (root.dataset.rho || "1,0").split(",").map(Number)
  var RA = Math.hypot(RHO[0], RHO[1]), RP = Math.atan2(RHO[1], RHO[0]), DEEPEST = -120
  // view: centre as decimal strings, width as mantissa * 10^exp, ang = angle of the frame (the picture's x-axis points along e^{i ang})
  var V = { re: root.dataset.re || "-0.75", im: root.dataset.im || "0", w: +(root.dataset.w || 3), we: +(root.dataset.we || 0), ang: 0 }
  if (V.re == "M") { V.re = M0.re; V.im = M0.im }
  var showM = true, job = 0, S = null, T = null, done = null, W = 0, H = 0, st = null
  function bits() { return Math.max(64, Math.ceil(-(Math.log2(V.w) + V.we * Math.log2(10))) + 80) }
  function atM() { return V.re === M0.re && V.im === M0.im }
  var core = DZCORE(), toFix = core.toFix
  function fixToStr(v, P, nd) {
    var neg = v < 0n; if (neg) v = -v
    var ip = v >> BigInt(P), fr = v - (ip << BigInt(P)), f = (fr * (10n ** BigInt(nd))) >> BigInt(P)
    return (neg ? "-" : "") + ip.toString() + "." + f.toString().padStart(nd, "0")
  }
  var STOPS = [[6, 9, 22], [40, 30, 70], [180, 70, 40], [243, 200, 113], [255, 244, 214], [120, 160, 200], [20, 40, 80], [6, 9, 22]]
  function paint(y0, y1) { // rows y0..y1-1 from S, T
    var img = ctx.createImageData(W, y1 - y0), d = img.data, q = y0 * W, k = 0, n = (y1 - y0) * W, e = STOPS.length - 1
    for (var i = 0; i < n; i++, q++, k += 4) {
      var s = S[q], r, g, b
      if (s < 0) { r = g = 8; b = 16 }
      else {
        var t = Math.log(s + 1) * 1.7 + 0.15; t = (t - Math.floor(t)) * e; var j = Math.floor(t), f = t - j, A = STOPS[j], B = STOPS[j + 1]
        r = A[0] + (B[0] - A[0]) * f; g = A[1] + (B[1] - A[1]) * f; b = A[2] + (B[2] - A[2]) * f
        if (showM) { var a = T[q]; if (a < 1) { a = a < .5 ? 0 : 2 * a - 1; r = 8 + (r - 8) * a; g = 8 + (g - 8) * a; b = 16 + (b - 16) * a } }
      }
      d[k] = r; d[k + 1] = g; d[k + 2] = b; d[k + 3] = 255
    }
    ctx.putImageData(img, 0, y0)
  }
  var tmp = document.createElement("canvas")
  function paintCoarse(r) { // a band of the quick first pass, four times coarser, stretched over rows that are not finished yet
    var w = r.W, h = r.y1 - r.y0, oS = S, oT = T, oW = W
    tmp.width = w; tmp.height = h; var keep = ctx; ctx = tmp.getContext("2d"); S = r.S; T = r.T; W = w; paint(0, h); ctx = keep; S = oS; T = oT; W = oW
    ctx.imageSmoothingEnabled = true; ctx.drawImage(tmp, 0, 0, w, h, 0, r.y0 * 4, W, h * 4)
    for (var y = r.y0 * 4, a = -1; y <= Math.min(H, r.y1 * 4); y++) { // put finished rows back
      if (y < H && y < r.y1 * 4 && done[y]) { if (a < 0) a = y } else if (a >= 0) { paint(a, y); a = -1 }
    }
  }
  // workers, made from this script's own text; without them the same code runs here in small slices
  var pool = [], idle = [], queue = [], local = false, timer = 0
  function accept(r) {
    if (r.id != job) return
    if (r.pass == 0) { paintCoarse(r); return }
    S.set(r.S, r.y0 * W); T.set(r.T, r.y0 * W); for (var y = r.y0; y < r.y1; y++) done[y] = 1
    paint(r.y0, r.y1)
    if (r.nmin < st.nmin) st.nmin = r.nmin; if (r.nmax > st.nmax) st.nmax = r.nmax; st.inside += r.inside; st.left--
    if (!st.left) finish()
  }
  function pump() {
    if (local) { if (!timer) { timer = 1; later() } return }
    while (idle.length && queue.length) { var j = queue.shift(); if (j.id != job) continue; idle.pop().postMessage(j) }
  }
  // without workers: bands are computed here, about 30 ms at a time, and the page gets its turn in between
  var chan = typeof MessageChannel == "function" ? new MessageChannel() : null
  function slice() { var t0 = performance.now(); while (queue.length && performance.now() - t0 < 30) { var j = queue.shift(); if (j.id == job) accept(core.band(j)) } if (queue.length) later(); else timer = 0 }
  function later() { if (chan) chan.port2.postMessage(0); else setTimeout(slice, 0) }
  if (chan) chan.port1.onmessage = slice
  function goLocal() { if (local) return; local = true; pool.forEach(function (w) { try { w.terminate() } catch (e) { } }); pool = []; idle = []; render() }
  try {
    var url = URL.createObjectURL(new Blob(["(" + DZCORE.toString() + ")()"], { type: "text/javascript" }))
    var nw = Math.max(1, Math.min(8, (navigator.hardwareConcurrency || 4) - 1))
    for (var i = 0; i < nw; i++) (function () {
      var w = new Worker(url); w.onmessage = function (e) { idle.push(w); accept(e.data); pump() }; w.onerror = goLocal; pool.push(w); idle.push(w)
    })()
  } catch (e) { local = true }
  if (!pool.length) local = true

  function depth() { return -(Math.log10(V.w) + V.we) }
  function render() {
    var my = ++job, r = cv.getBoundingClientRect(), SC = touch ? .55 : DPR > 1 ? .75 : 1
    W = Math.max(8, Math.round(r.width * DPR * SC / 4) * 4); H = Math.max(8, Math.round(r.height * DPR * SC / 4) * 4)
    var first = cv.width != W || cv.height != H; if (first) { cv.width = W; cv.height = H }
    S = new Float32Array(W * H); T = new Float32Array(W * H); done = new Uint8Array(H)
    var P = bits(), maxit = Math.round(Math.min(20000, 400 + 120 * depth())), width = V.w * Math.pow(10, V.we), h = width / W
    var base = { id: my, re: V.re, im: V.im, P: P, maxit: maxit, ang: V.ang }, rows = local ? 8 : 16, y
    queue = []; st = { nmin: 1e9, nmax: 0, inside: 0, left: 0, t0: performance.now(), P: P, maxit: maxit }
    var Wc = W / 4, Hc = H / 4, cb = Math.ceil(Hc / (local ? 12 : Math.max(1, pool.length)))
    function add(o) { for (var k in base) o[k] = base[k]; queue.push(o) }
    for (y = 0; y < Hc; y += cb) add({ pass: 0, W: Wc, H: Hc, h: h * 4, hfull: h * 4, y0: y, y1: Math.min(Hc, y + cb) })
    for (y = 0; y < H; y += rows) { add({ pass: 1, W: W, H: H, h: h, hfull: h, y0: y, y1: Math.min(H, y + rows) }); st.left++ }
    rd.textContent = "computing…"; root.dataset.done = ""; buttons(); pump()
  }
  function sup(n) { return "<sup>" + String(n).replace("-", "−") + "</sup>" }
  function finish() {
    var d = depth(), turn = ((V.ang * 180 / Math.PI) % 360 + 540) % 360 - 180
    rd.innerHTML = "width " + V.w.toFixed(2) + "×10" + sup(V.we) + " · zoom ×10" + sup(Math.round(d + Math.log10(3))) +
      " · limit " + st.maxit + " steps, used " + (st.nmax ? st.nmin + " to " + st.nmax : "none") +
      (st.inside ? " · " + st.inside + " pixels did not escape within the limit" : "") +
      " · " + st.P + "-bit reference orbit" + (Math.abs(turn) > .05 ? " · frame turned by " + turn.toFixed(1).replace("-", "−") + "°" : "") +
      " · " + ((performance.now() - st.t0) / 1000).toFixed(1) + " s"
    root.dataset.done = "1"; root.dataset.used = st.nmin + "," + st.nmax + "," + st.inside
  }
  function norm() { while (V.w < 1) { V.w *= 10; V.we-- } while (V.w >= 10) { V.w /= 10; V.we++ } }
  function room(f) { return Math.log10(V.w / f) + V.we >= DEEPEST }
  function buttons() {
    root.querySelectorAll("[data-rho]").forEach(function (b) { b.disabled = !atM() || (+b.dataset.rho > 0 ? !room(RA) : depth() < 3) })
    var n = root.querySelector(".dz-off"); if (n) n.hidden = atM()
  }
  cv.addEventListener("click", function (e) {
    var out = e.shiftKey, f = out ? .25 : 4; if (!out && !room(f)) { rd.textContent = "This is the deepest this page goes: width 10⁻¹²⁰."; return }
    var r = cv.getBoundingClientRect(), u = (e.clientX - r.left) / r.width - .5, v = -((e.clientY - r.top) / r.height - .5) * r.height / r.width
    var x = u * Math.cos(V.ang) - v * Math.sin(V.ang), y = u * Math.sin(V.ang) + v * Math.cos(V.ang)
    var P = bits() + 8, wfix = toFix(V.w.toString() + "e" + V.we, P)
    var re = toFix(V.re, P) + (wfix * BigInt(Math.round(x * 1e6))) / 1000000n, im = toFix(V.im, P) + (wfix * BigInt(Math.round(y * 1e6))) / 1000000n
    var nd = Math.ceil(-V.we + 8); V.re = fixToStr(re, P, nd); V.im = fixToStr(im, P, nd)
    V.w /= f; norm(); render()
  })
  root.querySelectorAll("[data-zo]").forEach(function (b) { b.addEventListener("click", function () { V.w *= 4; norm(); if (V.we >= 0 && V.w > 4) { V.w = 4 } render() }) })
  root.querySelectorAll("[data-go]").forEach(function (b) {
    b.addEventListener("click", function () { var g = b.dataset.go.split(","); if (g[0] == "M") { g = [M0.re, M0.im, g[1], g[2]] } V.re = g[0]; V.im = g[1]; V.w = +g[2]; V.we = +g[3]; V.ang = 0; norm(); render() })
  })
  // magnify by rho about the Misiurewicz point: the width is divided by |rho| and the frame turns by -arg rho
  root.querySelectorAll("[data-rho]").forEach(function (b) {
    b.addEventListener("click", function () { if (!atM()) return; var s = +b.dataset.rho > 0 ? 1 : -1; if (s > 0 && !room(RA)) return; V.w /= Math.pow(RA, s); V.ang -= s * RP; norm(); render() })
  })
  root.querySelectorAll("[data-m]").forEach(function (b) {
    b.addEventListener("click", function () { showM = !showM; b.setAttribute("aria-pressed", showM); b.textContent = showM ? "Hide the set" : "Show the set"; if (S) for (var y = 0, a = -1; y <= H; y++) { if (y < H && done[y]) { if (a < 0) a = y } else if (a >= 0) { paint(a, y); a = -1 } } })
  })
  window.DEEP = { V: V, render: render, norm: norm, core: core, local: function () { return local }, workers: function () { return pool.length } }
  if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); render() } }, { rootMargin: "200px" }); io.observe(root) } else render()
})()
