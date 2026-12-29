/* "One orbit, step by step" on the Explore page (v103). The picture (WebGL, 32-bit numbers) and the white line (64-bit numbers) come from rootlab.js.
   The table follows the orbit of the same start point with BigInt fixed-point arithmetic, so the order of convergence can be read off. */
(function () {
  "use strict"
  var root = document.querySelector("[data-orbit]"); if (!root) return
  var L = window.RootLab; if (!L || !L.GL || typeof BigInt !== "function") { root.classList.add("nogl"); return }
  // Complex fixed-point arithmetic with BigInt, and the one-point root-finding methods for sin z written with it.
  // The formulas are the ones of stepJS in rootlab.js. A number x is stored as the integer floor(x * 2^P).
  function BIGORBIT() {
    "use strict"
    var P, Pb, ONE, PI_
    function setP(bits) { P = bits; Pb = BigInt(bits); ONE = 1n << Pb; PI_ = null }
    function toFix(s) {
      var neg = s[0] == "-"; if (neg || s[0] == "+") s = s.slice(1)
      var parts = s.split("."), fp = parts[1] || "", v = (BigInt((parts[0] || "0") + fp) << Pb) / (10n ** BigInt(fp.length))
      return neg ? -v : v
    }
    function num(v) { var sh = P - 60; return Number(v >> BigInt(sh)) / 1152921504606846976 }
    function atanInv(n) { var x = ONE / n, s = x, t = x, n2 = n * n, k = 1n; while (t !== 0n) { t = -t / n2; s += t / (2n * k + 1n); k++ } return s }
    function pi() { return PI_ || (PI_ = 16n * atanInv(5n) - 4n * atanInv(239n)) }
    var add = function (a, b) { return [a[0] + b[0], a[1] + b[1]] }, sub = function (a, b) { return [a[0] - b[0], a[1] - b[1]] }
    var mul = function (a, b) { return [(a[0] * b[0] - a[1] * b[1]) >> Pb, (a[0] * b[1] + a[1] * b[0]) >> Pb] }
    var div = function (a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [((a[0] * b[0] + a[1] * b[1]) << Pb) / d, ((a[1] * b[0] - a[0] * b[1]) << Pb) / d] }
    var sq = function (a, n, d) { return [a[0] * BigInt(n) / BigInt(d || 1), a[1] * BigInt(n) / BigInt(d || 1)] }   // a * n / d
    var one = function () { return [ONE, 0n] }, rl = function (n) { return [BigInt(n) << Pb, 0n] }
    var mi = function (a) { return [-a[1], a[0]] }   // i a
    function blen(v) { if (v < 0n) v = -v; return v.toString(16).length * 4 }
    // e^w by halving the argument, the power series, and squaring back
    function cexp(w) {
      var k = Math.max(0, Math.max(blen(w[0]), blen(w[1])) - P + 16), kb = BigInt(k), x = [w[0] >> kb, w[1] >> kb]
      var s = one(), t = one(), j = 1n
      while (t[0] !== 0n || t[1] !== 0n) { t = mul(t, x); t = [t[0] / j, t[1] / j]; s = add(s, t); j++ }
      for (var i = 0; i < k; i++) s = mul(s, s)
      return s
    }
    // f, f', f'', f''' for f = sin
    function ev(z) {
      if ((z[1] < 0n ? -z[1] : z[1]) >> Pb > 2000n) throw Error("far")   // e^2000 and beyond: not worth the digits
      var E = cexp(mi(z)), I = div(one(), E), d = sub(E, I), c = add(E, I)
      var s = [d[1] / 2n, -d[0] / 2n], co = [c[0] / 2n, c[1] / 2n]
      return [s, co, [-s[0], -s[1]], [-co[0], -co[1]]]
    }
    function step(m, z) {
      var e = ev(z), f = e[0], f1 = e[1], f2 = e[2], f3 = e[3], o = one()
      if (m === 5) return sub(z, div(mul(f, f), sub(ev(add(z, f))[0], f)))
      var u = div(f, f1), L = mul(u, div(f2, f1))
      if (m === 0) return sub(z, u)
      if (m === 27) return sub(z, div(f, ev(sub(z, f))[1]))
      if (m === 26) return sub(z, mul(u, add(o, div(L, sub(rl(2), mi(L))))))
      if (m === 25) { var hp = [ONE / 2n, ONE / 2n], hm = [ONE / 2n, -ONE / 2n], v = sub(z, mul(hp, u)), ee = ev(v); return sub(add(mul(hm, sub(z, u)), mul(hp, v)), mul(hp, div(ee[0], ee[1]))) }
      if (m === 1) return sub(z, mul(u, add(o, sq(L, 1, 2))))
      if (m === 16) return sub(z, mul(u, add(o, sq(mul(L, add(o, L)), 1, 2))))
      if (m === 2) return sub(z, div(u, sub(o, L)))
      if (m === 3) return sub(z, div(u, sub(o, sq(L, 1, 2))))
      if (m === 4) return sub(z, mul(u, add(o, div(L, sq(sub(o, L), 2)))))
      if (m === 21) return sub(z, mul(u, div(sub(rl(6), sq(L, 3)), add(sub(rl(6), sq(L, 6)), mul(mul(u, u), div(f3, f1))))))
      var y = sub(z, m === 12 ? sq(u, 2, 3) : m === 19 ? sq(u, 1, 2) : u), Y = ev(y)
      if (m === 19) return sub(z, div(f, Y[1]))
      if (m === 20) return sub(z, sq(mul(u, add(o, div(f1, Y[1]))), 1, 2))
      if (m === 8) return sub(z, div(sq(u, 2), add(o, div(Y[1], f1))))
      if (m === 9) return sub(z, div(sq(u, 6), add(o, add(div(Y[1], f1), sq(div(ev(sq(add(z, y), 1, 2))[1], f1), 4)))))
      if (m === 12) { var c = sq(div(Y[1], f1), 3); return sub(z, sq(mul(u, div(add(c, o), sub(c, o))), 1, 2)) }
      var a = div(Y[0], f), ua = mul(u, a)
      if (m === 7) return sub(y, ua)
      if (m === 18) return sub(z, div(u, sub(o, a)))
      if (m === 10) return sub(y, div(ua, sub(o, sq(a, 2))))
      if (m === 11) return sub(y, mul(ua, div(add(o, sq(a, 3)), add(o, a))))
      if (m === 13) {
        var w = sub(y, mul(ua, div(sub(o, sq(a, 1, 2)), sub(o, sq(a, 5, 2))))), b = div(ev(w)[0], f)
        return sub(w, mul(mul(u, b), div(sub(o, a), sub(o, sq(a, 3)))))
      }
      if (m === 14) {
        var q = sub(o, a), A = div(div(a, q), q), w2 = sub(y, mul(u, A)), b2 = div(ev(w2)[0], f), p = sub(o, b2), B = div(div(b2, p), p)
        return sub(w2, mul(mul(u, A), mul(B, div(add(o, mul(a, sub(a, b2))), sub(a, b2)))))
      }
      throw Error("method")
    }
    // log10 of |z - k pi|
    function lerr(z, k) {
      var x = z[0] - BigInt(k) * pi(), v = x * x + z[1] * z[1]; if (v === 0n) return -Infinity
      var n = blen(v), sh = Math.max(0, n - 60), m = Number(v >> BigInt(sh))
      return .5 * (Math.log2(m) + sh - 2 * P) * Math.LOG10E * Math.LN2
    }
    // The orbit of z0 (decimal strings). First with P1 bits until it is within 10^-3 of a root k pi. From there on the steps are
    // computed twice, with P2 and with P2 + 800 bits, and a row is kept only while the two agree: fixed-point numbers cannot hold
    // products far below 2^-P, so the last steps of a fast method would otherwise be wrong. Rows: [n, Re z_n, Im z_n, log10|z_n - k pi|]
    function orbit(m, re, im, o) {
      o = o || {}; var P1 = o.P1 || 320, P2 = o.P2 || 3500, floor = o.floor || 900, max = o.max || 60
      setP(P1); var z = [toFix(re), toFix(im)], pts = [], k = null, steps = -1, why = "", n = 0
      try {
        for (; ; n++) {
          var x = num(z[0]), y = num(z[1]); if (!(Math.abs(y) <= 40 && Math.abs(x) <= 1e4)) { why = "far"; break }
          var kk = Math.round(x / Math.PI), le = lerr(z, kk); pts.push([n, x, y, 0, z])
          if (le < -3) { k = kk; steps = n; break }
          if (n >= max) { why = "long"; break }
          z = step(m, z)
        }
      } catch (e) { why = /far/.test(e.message) ? "far" : "pole" }
      if (k === null) return { ok: false, why: why || "long", n: n }
      for (var i = 0; i <= steps; i++) pts[i][3] = lerr(pts[i][4], k)
      function tail(bits) {
        var sh = BigInt(bits - P1), w = [z[0] << sh, z[1] << sh], out = []; setP(bits)
        try { for (var j = 0; j < 14; j++) { w = step(m, w); var l = lerr(w, k); out.push([steps + 1 + j, num(w[0]), num(w[1]), l]); if (!(l > -floor - 400)) break } } catch (e) { }
        return out
      }
      var A = tail(P2), B = tail(P2 + 800)
      for (i = 0; i < A.length && i < B.length; i++) { if (!(A[i][3] > -floor) || !(Math.abs(A[i][3] - B[i][3]) < 1e-9) || !(A[i][3] < pts[pts.length - 1][3] - .3)) break; pts.push(A[i]) }
      return { ok: true, k: k, steps: steps, rows: pts.map(function (r) { return [r[0], r[1], r[2], r[3]] }) }
    }
    return { orbit: orbit, step: step, setP: setP, toFix: toFix, num: num, ev: ev, lerr: lerr, pi: pi }
  }
  var B = BIGORBIT(), PI = Math.PI, M = L.METHODS, F = L.FUNCS[0]
  var LIST = [0, 3, 1, 2, 4, 16, 26, 5, 27, 19, 8, 20, 7, 18, 9, 25, 10, 11, 12, 21, 13, 14]
  // for sin z: [order, constant] at even multiples of pi, then at odd ones when they differ. C is the limit of |e_{n+1}| / |e_n|^p.
  // Every entry was checked with two independent 1000-digit computations and agrees with the table of Note 11.
  var PC = { 0: [3, "\\tfrac13"], 3: [3, "\\tfrac16"], 1: [3, "\\tfrac16"], 2: [3, "\\tfrac23"], 4: [3, "\\tfrac16"], 16: [3, "\\tfrac16"], 26: [3, "\\tfrac16"],
    5: [3, "1", 5, "\\tfrac{1}{36}"], 27: [3, "\\tfrac16", 3, "\\tfrac{11}{6}"], 19: [3, "\\tfrac{1}{24}"], 8: [3, "\\tfrac{1}{12}"], 20: [3, "\\tfrac{1}{12}"],
    7: [5, "\\tfrac16"], 18: [5, "\\tfrac{1}{18}"], 9: [5, "\\tfrac{161}{2880}"], 25: [3, "\\tfrac{\\sqrt{13}}{12}"], 10: [5, "\\tfrac{1}{18}"], 11: [5, "\\tfrac{1}{18}"],
    12: [5, "\\tfrac{43}{810}"], 21: [5, "\\tfrac{7}{90}"], 13: [7, "\\tfrac{1}{108}"], 14: [11, "\\tfrac{1}{360}"] }
  function pc(m, k) { var a = PC[m], odd = Math.abs(k) % 2 == 1 && a.length > 2; return { p: a[odd ? 2 : 0], C: a[odd ? 3 : 1] } }
  var $ = function (q) { return root.querySelector(q) }, stage = $(".orb-stage"), sel = $(".orb-bar select"), sum = $(".orb-sum"), tw = $(".orb-tw"), note = $(".orb-note")
  var tex = function (s) { try { return window.katex ? window.katex.renderToString(s, { throwOnError: false }) : s } catch (e) { return s } }
  var HOME = [1.3, 0.9], z0 = HOME.slice(), orb = null, timer = 0
  var s = { m: 0, f: 0, p: 0, c: [PI / 2, 0], w: 4 * PI }
  root.classList.add("live")
  if (stage.clientWidth < 640) s.w = 2.6 * PI
  var mn = function (x) { return String(x).replace("-", "−") }
  function fz(x, y, d) { var a = (Math.abs(x) < .5 * Math.pow(10, -d) ? 0 : x).toFixed(d), b = Math.abs(y).toFixed(d); return mn(a) + (y < 0 && +b ? " − " : " + ") + b + "i" }
  function rootTex(k) { return k === 0 ? "0" : (k === 1 ? "" : k === -1 ? "-" : k) + "\\pi" }
  function errTex(k, n) { var zn = "z_{" + n + "}"; return k === 0 ? "|" + zn + "|" : "|" + zn + (k < 0 ? " + " : " - ") + (Math.abs(k) === 1 ? "" : Math.abs(k)) + "\\pi|" }
  function fe(le) { // 10^le with four digits
    if (le === -Infinity) return "0"
    if (le >= -4) return Math.pow(10, le).toPrecision(4)
    var e = Math.floor(le), m = Math.pow(10, le - e); if (m.toFixed(3) == "10.000") { m = 1; e++ }
    return m.toFixed(3) + " × 10<sup>" + mn(e) + "</sup>"
  }
  function dot(x, p, r, fill) { x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fillStyle = fill; x.fill(); x.lineWidth = 2; x.strokeStyle = "#04060d"; x.stroke() }
  function over(x, v) {
    var k0 = Math.floor((s.c[0] - s.w / 2) / PI), k1 = Math.ceil((s.c[0] + s.w / 2) / PI), k, i
    if (orb) {
      var cl = function (p) { return [Math.max(-1e4, Math.min(1e4, p[0])), Math.max(-1e4, Math.min(1e4, p[1]))] }, P = orb.pts.map(function (z) { return cl(v.toP(z)) })
      x.lineJoin = "round"; x.lineCap = "round"
      for (var pass = 0; pass < 2; pass++) { x.beginPath(); for (i = 0; i < P.length; i++) x[i ? "lineTo" : "moveTo"](P[i][0], P[i][1]); x.lineWidth = pass ? 2.2 : 5; x.strokeStyle = pass ? "#fff" : "rgba(4,6,13,.75)"; x.stroke() }
      for (i = 1; i < orb.pts.length; i++) dot(x, P[i], 3, "#0a1024")
    }
    for (k = k0; k <= k1; k++) dot(x, v.toP([k * PI, 0]), 4.5, "#fff")
    var p = v.toP(z0); dot(x, p, 7, "#f1d9a0")
    x.font = "600 12px Inter, system-ui, sans-serif"; var w = x.measureText("start").width + 18, lx = Math.min(v.W - w - 4, Math.max(4, p[0] - w / 2)), ly = p[1] - 34 < 4 ? p[1] + 14 : p[1] - 34
    x.fillStyle = "#0a1024"; x.beginPath(); if (x.roundRect) x.roundRect(lx, ly, w, 22, 11); else x.rect(lx, ly, w, 22); x.fill(); x.fillStyle = "#fff"; x.textBaseline = "middle"; x.fillText("start", lx + 9, ly + 11.5)
  }
  var view = new L.View(stage, s, {
    over: over, tap: function (z) { setStart(z) },
    grab: function (p, r) { var q = view.toP(z0); return Math.hypot(p[0] - q[0], p[1] - q[1]) < r + 4 ? 0 : null },
    dragTo: function (id, z) { setStart(z, true) }
  })
  function setStart(z, fast) {
    z0 = [Math.round(z[0] * 1e6) / 1e6, Math.round(z[1] * 1e6) / 1e6]
    orb = L.orbitJS(s.m, F, z0); view.overlay()
    clearTimeout(timer); timer = setTimeout(table, fast ? 140 : 0)
  }
  function table() {
    var m = s.m, re = z0[0].toFixed(6), im = z0[1].toFixed(6), r, name = M[m].n, head = "<b>" + name + "</b>, from " + tex("z_0 = " + fz(z0[0], z0[1], 6).replace(/−/g, "-")) + ". "
    try { r = B.orbit(m, re, im) } catch (e) { r = { ok: false, why: "pole" } }
    root.dataset.done = "1"
    if (!r.ok) {
      var d = orb && orb.root != null ? " The white line, computed with 64-bit numbers, ends at the root " + tex(rootTex(orb.root)) + " after " + orb.steps + (orb.steps == 1 ? " step." : " steps.") : ""
      sum.innerHTML = head + (r.why == "far" ? "A point of this orbit lies outside the region " + tex("|\\operatorname{Im} z| \\le 40") + ", " + tex("|\\operatorname{Re} z| \\le 10^{4}") + " in which the table is computed, so no table is shown." + d
        : r.why == "pole" ? "A step of this orbit divides by zero, so no table is shown."
        : "None of the points " + tex("z_0, \\dots, z_{60}") + " lies within " + tex("0.001") + " of a root, so no table is shown." + d)
      tw.innerHTML = ""; note.hidden = true; root.dataset.rows = "0"; return
    }
    var k = r.k, q = pc(m, k), rows = r.rows, n = rows.length, last = rows[n - 1]
    var exact = rows[0][3] === -Infinity
    sum.innerHTML = head + (exact ? "This start point is the root " + tex(rootTex(k)) + " itself."
      : "The orbit converges to the root " + tex(rootTex(k)) + (r.steps == 0 ? ". The start point is already within " + tex("0.001") + " of it" : " and is within " + tex("0.001") + " of it after " + r.steps + (r.steps == 1 ? " step" : " steps")) + ".") +
      " At this root the method has order " + tex("p = " + q.p) + " for " + tex("\\sin z") + ", with asymptotic error constant " + tex("C = " + q.C) + "." +
      (m == 5 ? " For Steffensen’s method the order depends on the root: " + tex("3") + " at even multiples of " + tex("\\pi") + ", " + tex("5") + " at odd ones." : "") +
      (m == 27 ? " For Stirling’s method the constant depends on the root: " + tex("\\tfrac16") + " at even multiples of " + tex("\\pi") + ", " + tex("\\tfrac{11}{6}") + " at odd ones." : "")
    var h = "<table class=\"orb-t\"><thead><tr><th>" + tex("n") + "</th><th>" + tex("z_n") + "</th><th>" + tex(errTex(k, "n")) + "</th><th>" + tex("\\dfrac{" + errTex(k, "n") + "}{" + errTex(k, "n-1") + "^{" + q.p + "}}") + "</th></tr></thead><tbody>"
    var skipTo = n > 13 ? Math.max(2, r.steps - 2) : 0, small = stage.clientWidth < 520, dz = small ? 4 : 6
    for (var i = 0; i < n; i++) {
      if (skipTo && i == 2) { h += "<tr class=\"orb-gap\"><td>⋮</td><td colspan=\"3\">" + (skipTo - 2) + " more steps</td></tr>"; i = skipTo }
      var w = rows[i], ratio = i > 0 && rows[i - 1][3] < Math.log10(.5) ? Math.pow(10, w[3] - q.p * rows[i - 1][3]).toPrecision(small ? 5 : 6) : ""
      h += "<tr" + (i == r.steps ? " class=\"orb-hit\"" : "") + "><td>" + w[0] + "</td><td>" + fz(w[1], w[2], dz) + "</td><td>" + fe(w[3]) + "</td><td>" + ratio + "</td></tr>"
    }
    tw.innerHTML = h + "</tbody></table>"; note.hidden = exact; root.dataset.rows = n; root.dataset.k = k; root.dataset.steps = r.steps
  }
  LIST.forEach(function (i) { sel.add(new Option(M[i].n, i)) }); sel.value = 0
  sel.addEventListener("change", function () { s.m = +sel.value; view.draw(); setStart(z0) })
  root.querySelectorAll("[data-oa]").forEach(function (b) {
    b.addEventListener("click", function () { var a = b.dataset.oa; if (a == "zin") view.zoom(.6); else if (a == "zout") view.zoom(1 / .6); else { z0 = HOME.slice(); view.reset(); setStart(z0) } })
  })
  window.ORB = { set: setStart, s: s, view: view, B: B }
  setStart(z0)
})()
