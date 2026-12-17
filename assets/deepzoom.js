/* Deep-zoom Mandelbrot explorer (preview). Perturbation theory with rebasing:
   one reference orbit in exact BigInt fixed point, every pixel as a small double offset. */
(function () {
  "use strict"
  var root = document.querySelector("[data-deep]"); if (!root) return
  var cv = root.querySelector("canvas"), ctx = cv.getContext("2d"), rd = root.querySelector(".dz-read")
  var DPR = Math.min(2, window.devicePixelRatio || 1)
  // view: centre as decimal strings, width as mantissa * 10^exp
  var V = { re: root.dataset.re || "-0.75", im: root.dataset.im || "0", w: +(root.dataset.w || 3), we: +(root.dataset.we || 0), maxit: 0 }
  function bits() { return Math.max(64, Math.ceil(-(Math.log2(V.w) + V.we * Math.log2(10))) + 80) }
  function toFix(s, P) { // decimal string -> BigInt * 2^P
    var neg = s[0] == "-"; if (neg || s[0] == "+") s = s.slice(1)
    var e = 0, m = s.toLowerCase().split("e"); if (m[1]) e = parseInt(m[1]); s = m[0]
    var parts = s.split("."), ip = parts[0] || "0", fp = parts[1] || ""
    var digits = BigInt(ip + fp), d = fp.length - e
    var v = d >= 0 ? (digits << BigInt(P)) / (10n ** BigInt(d)) : (digits << BigInt(P)) * (10n ** BigInt(-d))
    return neg ? -v : v
  }
  function fixToStr(v, P, nd) { // BigInt*2^-P -> decimal string with nd digits
    var neg = v < 0n; if (neg) v = -v
    var ip = v >> BigInt(P), fr = v - (ip << BigInt(P)), s = ip.toString() + "."
    var f = (fr * (10n ** BigInt(nd))) >> BigInt(P), fs = f.toString().padStart(nd, "0")
    return (neg ? "-" : "") + s + fs
  }
  function fixToNum(v, P) { // to double (for reference orbit values, |v| < 4)
    var sh = P - 60; return sh > 0 ? Number(v >> BigInt(sh)) / 2 ** 60 : Number(v) / 2 ** P
  }
  function refOrbit(P, maxit) {
    var cr = toFix(V.re, P), ci = toFix(V.im, P), zr = 0n, zi = 0n, ZR = new Float64Array(maxit + 1), ZI = new Float64Array(maxit + 1), four = 4n << BigInt(P), Pb = BigInt(P), n
    for (n = 0; n <= maxit; n++) {
      ZR[n] = fixToNum(zr, P); ZI[n] = fixToNum(zi, P)
      var r2 = (zr * zr) >> Pb, i2 = (zi * zi) >> Pb
      if (r2 + i2 > four) { n++; break }
      var t = r2 - i2 + cr; zi = ((zr * zi) >> (Pb - 1n)) + ci; zr = t
    }
    return { ZR: ZR, ZI: ZI, len: Math.min(n, maxit + 1) }
  }
  var STOPS = [[6, 9, 22], [40, 30, 70], [180, 70, 40], [243, 200, 113], [255, 244, 214], [120, 160, 200], [20, 40, 80], [6, 9, 22]]
  function pal(t) { t = t - Math.floor(t); var x = t * (STOPS.length - 1), k = Math.floor(x), f = x - k, a = STOPS[k], b = STOPS[k + 1]
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f] }
  var job = 0
  function render() {
    var my = ++job, r = cv.getBoundingClientRect(); var SC = matchMedia("(pointer:coarse)").matches ? 0.55 : 0.6; cv.width = Math.round(r.width * DPR * SC); cv.height = Math.round(r.height * DPR * SC)
    var W = cv.width, H = cv.height, P = bits(), depth = -(Math.log10(V.w) + V.we)
    var maxit = V.maxit || Math.round(Math.min(20000, 400 + 120 * depth))
    var ref = refOrbit(P, maxit), ZR = ref.ZR, ZI = ref.ZI, L = ref.len
    var pw = V.w / W, ps = Math.pow(10, V.we) // pixel width = pw * ps (double; fine down to 1e-300)
    var img = ctx.createImageData(W, H), d = img.data, row = 0, t0 = performance.now()
    rd.textContent = "rendering…"
    function chunk() {
      if (my != job) return
      var end = Math.min(H, row + 8)
      for (; row < end; row++) for (var i = 0; i < W; i++) {
        var dcr = (i - W / 2) * pw * ps, dci = -(row - H / 2) * pw * ps
        var dr = 0, di = 0, m = 0, n = 0, esc = false, zr2 = 0
        for (; n < maxit; n++) {
          var Zr = ZR[m], Zi = ZI[m]
          var t = 2 * (Zr * dr - Zi * di) + (dr * dr - di * di) + dcr
          di = 2 * (Zr * di + Zi * dr) + 2 * dr * di + dci; dr = t; m++
          var zr = ZR[m] + dr, zi = ZI[m] + di; zr2 = zr * zr + zi * zi
          if (zr2 > 1e4) { esc = true; break }
          if (m >= L - 1 || zr2 < dr * dr + di * di) { dr = zr; di = zi; m = 0 } // rebase
        }
        var k = 4 * (row * W + i)
        if (!esc) { d[k] = 8; d[k + 1] = 8; d[k + 2] = 16 }
        else { var s = n + 1 - Math.log2(Math.log2(zr2) / 2), c = pal(Math.log(s + 1) * 1.7 + 0.15); d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2] }
        d[k + 3] = 255
      }
      ctx.putImageData(img, 0, 0, 0, 0, W, row)
      if (row < H) setTimeout(chunk, 0)
      else { rd.innerHTML = "width " + (V.w).toFixed(2) + "×10<sup>" + V.we + "</sup> · zoom ×10<sup>" + Math.round(depth + Math.log10(3)) + "</sup> · " + maxit + " iterations · " + P + "-bit reference · " + ((performance.now() - t0) / 1000).toFixed(1) + " s"; root.dataset.done = "1" }
    }
    root.dataset.done = ""; chunk()
  }
  function norm() { while (V.w < 1) { V.w *= 10; V.we-- } while (V.w >= 10) { V.w /= 10; V.we++ } }
  cv.addEventListener("click", function (e) {
    var r = cv.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width - 0.5, fy = (e.clientY - r.top) / r.height - 0.5
    var P = bits() + 8, wfix = toFix(V.w.toString() + "e" + V.we, P)
    var re = toFix(V.re, P) + (wfix * BigInt(Math.round(fx * 1e6))) / 1000000n
    var im = toFix(V.im, P) - (wfix * BigInt(Math.round(fy * r.height / r.width * 1e6))) / 1000000n
    var nd = Math.ceil(-V.we + 8); V.re = fixToStr(re, P, nd); V.im = fixToStr(im, P, nd)
    V.w /= e.shiftKey ? 0.25 : 4; norm(); render()
  })
  root.querySelectorAll("[data-zo]").forEach(function (b) { b.addEventListener("click", function () { V.w *= 4; norm(); if (V.we >= 0 && V.w > 4) { V.w = 4 } render() }) })
  root.querySelectorAll("[data-go]").forEach(function (b) {
    b.addEventListener("click", function () { var g = b.dataset.go.split(","); V.re = g[0]; V.im = g[1]; V.w = +g[2]; V.we = +g[3]; norm(); render() })
  })
  window.DEEP = { V: V, render: render, norm: norm }
  if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); render() } }, { rootMargin: "200px" }); io.observe(root) } else render()
})()
