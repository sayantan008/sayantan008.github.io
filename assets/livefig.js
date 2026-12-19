/* Live figures for the Notes page (preview). Three small interactive pictures:
   [data-lf="orbit"]  step through an orbit of z^2 + c over its Julia set
   [data-lf="wall"]   N on the wall Re z = pi/2 next to the doubling map
   [data-lf="explode"] lambda e^z with a slider across 1/e                       */
(function () {
  "use strict"
  var DPR = Math.min(2, window.devicePixelRatio || 1)
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e }
  function tex(s) { return window.katex ? katex.renderToString(s, { throwOnError: false }) : s }
  function fit(cv) { var r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * DPR); cv.height = Math.round(r.height * DPR) }

  /* ---------- 1. orbit stepper ---------- */
  function orbitFig(root) {
    var C = { rabbit: [-0.1226, 0.7449], basilica: [-1, 0], dust: [-0.8, 0.156] }, c = C.rabbit
    root.innerHTML = '<div class="lf-stage"><canvas></canvas><div class="lf-read"></div></div>' +
      '<div class="lf-bar"><span class="lf-k">c</span><button data-c="rabbit" class="on">Rabbit</button><button data-c="basilica">Basilica</button><button data-c="dust">Dust</button>' +
      '<span class="lf-sp"></span><button data-a="step">Step</button><button data-a="play">▶ Play</button><button data-a="clear">Clear</button></div>' +
      '<p class="lf-cap">Click anywhere to start an orbit, then press Step. Gold points start inside the filled Julia set and stay bounded; start outside and the orbit races off.</p>'
    var cv = root.querySelector("canvas"), ctx = cv.getContext("2d"), rd = root.querySelector(".lf-read")
    var bg = null, view = { cx: 0, cy: 0, w: 3.6 }, orb = [], timer = 0
    function toZ(px, py) { var s = view.w / cv.width; return [view.cx + (px - cv.width / 2) * s, view.cy - (py - cv.height / 2) * s] }
    function toP(z) { var s = cv.width / view.w; return [cv.width / 2 + (z[0] - view.cx) * s, cv.height / 2 - (z[1] - view.cy) * s] }
    function render() {
      fit(cv); var W = cv.width, H = cv.height, img = ctx.createImageData(W, H), d = img.data
      for (var j = 0; j < H; j++) for (var i = 0; i < W; i++) {
        var z = toZ(i, j), x = z[0], y = z[1], n = 0, M = 160
        for (; n < M && x * x + y * y < 16; n++) { var t = x * x - y * y + c[0]; y = 2 * x * y + c[1]; x = t }
        var k = 4 * (j * W + i)
        if (n == M) { d[k] = 26; d[k + 1] = 20; d[k + 2] = 12 }
        else { var u = Math.pow(n / M, .45); d[k] = 10 + 210 * u; d[k + 1] = 14 + 170 * u; d[k + 2] = 34 + 80 * u }
        d[k + 3] = 255
      }
      bg = img; draw()
    }
    function draw() {
      if (!bg) return; ctx.putImageData(bg, 0, 0)
      if (!orb.length) { rd.innerHTML = "Click to start an orbit"; return }
      ctx.lineWidth = 1.2 * DPR; ctx.strokeStyle = "rgba(255,226,160,.55)"; ctx.beginPath()
      orb.forEach(function (z, i) { var p = toP(z); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]) }); ctx.stroke()
      orb.forEach(function (z, i) { var p = toP(z); ctx.fillStyle = i == orb.length - 1 ? "#fff" : "rgba(255,206,110,.9)"; ctx.beginPath(); ctx.arc(p[0], p[1], (i == orb.length - 1 ? 4 : 2.4) * DPR, 0, 7); ctx.fill() })
      var z = orb[orb.length - 1], r = Math.hypot(z[0], z[1])
      rd.innerHTML = tex("z_{" + (orb.length - 1) + "} = " + z[0].toFixed(4) + (z[1] < 0 ? " - " : " + ") + Math.abs(z[1]).toFixed(4) + "i") + (r > 2 ? " · escaped" : "")
    }
    function step() { if (!orb.length) return; var z = orb[orb.length - 1]; if (Math.hypot(z[0], z[1]) > 1e3) return stop(); orb.push([z[0] * z[0] - z[1] * z[1] + c[0], 2 * z[0] * z[1] + c[1]]); draw() }
    function stop() { clearInterval(timer); timer = 0; root.querySelector('[data-a="play"]').textContent = "▶ Play" }
    cv.addEventListener("click", function (e) { var r = cv.getBoundingClientRect(); orb = [toZ((e.clientX - r.left) * DPR, (e.clientY - r.top) * DPR)]; draw() })
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return
      if (b.dataset.c) { c = C[b.dataset.c]; root.querySelectorAll("[data-c]").forEach(function (x) { x.classList.toggle("on", x == b) }); orb = []; stop(); render() }
      if (b.dataset.a == "step") step()
      if (b.dataset.a == "clear") { orb = []; stop(); draw() }
      if (b.dataset.a == "play") { if (timer) stop(); else { timer = setInterval(step, 420); b.textContent = "■ Stop" } }
    })
    render(); orb = [[0.32, 0.05]]; for (var i = 0; i < 6; i++) step()
    var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(render, 200) })
  }

  /* ---------- 2. the wall and the doubling map ---------- */
  function wallFig(root) {
    root.innerHTML = '<div class="lf-two"><canvas class="lf-line"></canvas><canvas class="lf-circ"></canvas></div>' +
      '<div class="lf-bar"><span class="lf-k">start</span><button data-t="0.7">t = 0.7</button><button data-t="-1.3">t = −1.3</button><button data-t="2.2">t = 2.2</button><span class="lf-sp"></span><button data-a="step">Apply N</button><button data-a="play">▶ Play</button><button data-a="clear">Restart</button></div>' +
      '<div class="lf-read"></div><div class="lf-bits"></div>' +
      '<p class="lf-cap"><b>Left:</b> Newton\u2019s method for ' + tex("\\sin z") + ' near the wall ' + tex("\\operatorname{Re} z = \\frac{\\pi}{2}") + ', the line between the basin of ' + tex("0") + ' (left) and the basin of ' + tex("\\pi") + ' (right). ' + tex("N") + ' maps the wall to itself: the point ' + tex("\\frac{\\pi}{2} + it") + ' goes to ' + tex("\\frac{\\pi}{2} + i\\,(t - \\coth t)") + '. ' +
      '<b>Right:</b> the same point as an angle ' + tex("x") + ' on a circle, where ' + tex("N") + ' becomes doubling, ' + tex("x \\mapsto 2x") + '. Above the pole (gold, ' + tex("t > 0") + ') matches the gold half of the circle and the binary digit 1; below the pole (blue) matches the blue half and the digit 0. ' +
      'So the list of sides the orbit visits <i>is</i> the binary expansion of ' + tex("x") + '. Drag the dot on the wall to pick a start, then press Apply ' + tex("N") + '.</p>'
    var L = root.querySelector(".lf-line"), Cc = root.querySelector(".lf-circ"), lc = L.getContext("2d"), cc = Cc.getContext("2d"), rd = root.querySelector(".lf-read"), bits = root.querySelector(".lf-bits")
    var t = 0.7, hist = [], timer = 0, TMAX = 4, bg = null, bgW = 0, bgH = 0
    var GOLD = "rgba(240,196,106,", BLUE = "rgba(110,168,240,"
    function h(t) { return t - 1 / Math.tanh(t) }
    function angle(t) { /* x in [0,1): digit 1 while the orbit is on or above the pole, 0 below */
      var x = 0, w = 1, s = t
      for (var n = 0; n < 50; n++) {
        w /= 2
        if (!isFinite(s) || Math.abs(s) > 1e12) { if (s > 0) x += 2 * w; break }   /* +inf: all 1s, -inf: all 0s */
        if (s >= 0) x += w; s = h(s)
      }
      return x % 1
    }
    function yOf(t) { var H = L.height; return H / 2 - (t / TMAX) * (H / 2 - 16 * DPR) }
    function circP(a, R, cx, cy) { return [cx + R * Math.cos(2 * Math.PI * a), cy + R * Math.sin(2 * Math.PI * a)] } /* 1/2..1 drawn on the upper half */
    function basins() { /* Newton for sin z around the wall, dimmed */
      var W = L.width, H = L.height; if (bg && bgW == W && bgH == H) return; bgW = W; bgH = H
      var img = lc.createImageData(W, H), d = img.data, s = (2 * TMAX) / (H - 32 * DPR)
      for (var j = 0; j < H; j++) for (var i = 0; i < W; i++) {
        var x = Math.PI / 2 + (i - W / 2) * s, y = (H / 2 - j) * s, n = 0, r = 99
        for (; n < 40; n++) {
          var e = Math.exp(2 * y), ei = 1 / e, c2 = Math.cos(2 * x), sn2 = Math.sin(2 * x)
          var den = Math.cos(2 * x) + (e + ei) / 2; if (Math.abs(den) < 1e-12 || Math.abs(y) > 30) break
          var tr = sn2 / den, ti = ((e - ei) / 2) / den; x -= tr; y -= ti
          if (tr * tr + ti * ti < 1e-10) { r = Math.round(x / Math.PI); break }
        }
        var k = 4 * (j * W + i), f = .55 * Math.pow(1 - n / 40, 1.6) + .12
        var col = r == 0 ? [40, 70, 130] : r == 1 ? [150, 110, 40] : r == 99 ? [10, 12, 22] : (r % 2 ? [95, 60, 120] : [40, 110, 100])
        d[k] = col[0] * f; d[k + 1] = col[1] * f; d[k + 2] = col[2] * f; d[k + 3] = 255
      }
      bg = img
    }
    function draw() {
      fit(L); fit(Cc); basins()
      var W = L.width, H = L.height, y0 = yOf(0)
      lc.putImageData(bg, 0, 0)
      lc.lineWidth = 3 * DPR
      lc.strokeStyle = GOLD + ".85)"; lc.beginPath(); lc.moveTo(W / 2, 8 * DPR); lc.lineTo(W / 2, y0); lc.stroke()
      lc.strokeStyle = BLUE + ".85)"; lc.beginPath(); lc.moveTo(W / 2, y0); lc.lineTo(W / 2, H - 8 * DPR); lc.stroke()
      lc.font = (11 * DPR) + "px Inter,sans-serif"; lc.textAlign = "left"
      for (var k = -TMAX; k <= TMAX; k++) { var y = yOf(k); lc.fillStyle = "rgba(232,227,212,.75)"; lc.fillRect(W / 2 - 4 * DPR, y, 8 * DPR, 1 * DPR); if (k) lc.fillText((k > 0 ? "t = +" : "t = −") + Math.abs(k), W / 2 + 9 * DPR, y + 4 * DPR) }
      lc.fillStyle = "#fff"; lc.beginPath(); lc.arc(W / 2, y0, 4 * DPR, 0, 7); lc.fill(); lc.fillText("pole π/2", W / 2 + 9 * DPR, y0 + 4 * DPR)
      lc.fillStyle = "rgba(232,227,212,.8)"; lc.textAlign = "center"; lc.fillText("basin of 0", W / 4, H - 10 * DPR); lc.fillText("basin of π", 3 * W / 4, H - 10 * DPR)
      var cx = Cc.width / 2, cy = Cc.height / 2, R = Math.min(cx, cy) - 30 * DPR
      cc.clearRect(0, 0, Cc.width, Cc.height); cc.lineWidth = 4 * DPR
      cc.strokeStyle = GOLD + ".8)"; cc.beginPath(); cc.arc(cx, cy, R, Math.PI, 2 * Math.PI); cc.stroke()
      cc.strokeStyle = BLUE + ".8)"; cc.beginPath(); cc.arc(cx, cy, R, 0, Math.PI); cc.stroke()
      cc.font = (11 * DPR) + "px Inter,sans-serif"; cc.fillStyle = "rgba(232,227,212,.8)"
      cc.textAlign = "left"; cc.fillText("x = 0  ↔  t = ∞", cx + R + 8 * DPR, cy + 4 * DPR)
      cc.textAlign = "right"; cc.fillText("x = ½  ↔  pole", cx - R - 8 * DPR, cy + 4 * DPR)
      cc.textAlign = "center"; cc.fillStyle = GOLD + ".95)"; cc.fillText("digit 1  (t > 0)", cx, cy - R - 10 * DPR)
      cc.fillStyle = BLUE + ".95)"; cc.fillText("digit 0  (t < 0)", cx, cy + R + 20 * DPR)
      var pts = hist.concat([t]), prev = null
      pts.forEach(function (s, i) {
        var last = i == pts.length - 1, a = angle(s), p = circP(a, R, cx, cy), al = 0.35 + 0.6 * (i + 1) / pts.length
        var base = s >= 0 ? GOLD : BLUE
        if (prev) {   /* chord on the circle and hop on the wall */
          cc.strokeStyle = "rgba(255,255,255," + (al * .45) + ")"; cc.lineWidth = 1.2 * DPR; cc.beginPath(); cc.moveTo(prev[0][0], prev[0][1]); cc.lineTo(p[0], p[1]); cc.stroke()
          if (Math.abs(prev[1]) < TMAX * 1.05 && Math.abs(s) < TMAX * 1.05) {
            var ya = yOf(prev[1]), yb = yOf(s), bend = (24 + Math.min(60, Math.abs(yb - ya) / DPR * .3)) * DPR
            lc.strokeStyle = "rgba(255,255,255," + (al * .5) + ")"; lc.lineWidth = 1.2 * DPR; lc.beginPath(); lc.moveTo(W / 2, ya); lc.quadraticCurveTo(W / 2 - bend, (ya + yb) / 2, W / 2, yb); lc.stroke()
          }
        }
        var rr = (last ? 6.5 : 4) * DPR
        cc.fillStyle = last ? "#fff" : base + al + ")"; cc.beginPath(); cc.arc(p[0], p[1], rr, 0, 7); cc.fill()
        cc.fillStyle = "#070b18"; if (!last && i < 9) { cc.font = (9 * DPR) + "px Inter,sans-serif"; cc.fillText(String(i), p[0], p[1] + 3 * DPR) }
        if (Math.abs(s) < TMAX * 1.05) { lc.fillStyle = last ? "#fff" : base + al + ")"; lc.beginPath(); lc.arc(W / 2, yOf(s), rr, 0, 7); lc.fill() }
        prev = [p, s]
      })
      var a = angle(t)
      rd.innerHTML = "step " + hist.length + ": " + tex("t = " + (Math.abs(t) > 1e6 ? "\\infty" : t.toFixed(4))) + " &nbsp;↔&nbsp; " + tex("x \\approx " + a.toFixed(4)) + (Math.abs(t) > TMAX ? " (off the picture)" : "")
      var b = "", s0 = hist.length ? hist[0] : t, s = s0
      for (var n = 0; n < 14; n++) { var on = n == hist.length, dig = s >= 0 ? 1 : 0; b += '<i class="d ' + (dig ? "g" : "b") + (on ? " now" : "") + (n > hist.length ? " later" : "") + '">' + dig + '</i>'; s = h(s); if (!isFinite(s)) s = -1e300 }
      bits.innerHTML = 'binary digits of the start, ' + tex("x_0 = 0.") + b + '… &nbsp; each press of Apply ' + tex("N") + ' shifts them one place left'
    }
    function step() { hist.push(t); t = h(t); if (!isFinite(t)) t = -1e300; if (hist.length > 14) { stop() } draw() }
    function stop() { clearInterval(timer); timer = 0; root.querySelector('[data-a="play"]').textContent = "▶ Play" }
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return
      if (b.dataset.t) { t = +b.dataset.t; hist = []; stop(); draw() }
      if (b.dataset.a == "clear") { if (hist.length) t = hist[0]; hist = []; stop(); draw() }
      if (b.dataset.a == "step") { if (hist.length < 14) step() }
      if (b.dataset.a == "play") { if (timer) stop(); else { if (hist.length >= 14) { t = hist[0]; hist = [] } timer = setInterval(function () { if (hist.length >= 14) stop(); else step() }, 700); b.textContent = "■ Stop" } }
    })
    var drag = false
    function pick(e) { var r = L.getBoundingClientRect(), y = (e.clientY - r.top) * DPR, H = L.height; t = (H / 2 - y) / (H / 2 - 16 * DPR) * TMAX; hist = []; draw() }
    L.addEventListener("pointerdown", function (e) { drag = true; L.setPointerCapture(e.pointerId); stop(); pick(e) })
    L.addEventListener("pointermove", function (e) { if (drag) pick(e) })
    L.addEventListener("pointerup", function () { drag = false })
    draw(); var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(draw, 150) })
  }

  /* ---------- 3. the explosion at 1/e ---------- */
  var FS = "precision highp float;uniform vec2 res;uniform float lam;uniform vec2 q;uniform float hasq;" +
    "void main(){vec2 p=gl_FragCoord.xy/res;vec2 z=vec2(-3.+p.x*10.,(p.y-.5)*10.*res.y/res.x);float n=0.;int st=0;" +
    "for(int i=0;i<300;i++){if(z.x>40.){st=1;break;}if(hasq>.5&&distance(z,q)<2e-3){st=2;break;}z=lam*exp(z.x)*vec2(cos(z.y),sin(z.y));n+=1.;}" +
    "vec3 col;if(st==1){float u=pow(clamp(n/60.,0.,1.),.5);col=mix(vec3(1.,.86,.55),vec3(.55,.22,.06),u);}" +
    "else if(st==2){float u=clamp(n/80.,0.,1.);col=mix(vec3(.10,.30,.42),vec3(.02,.06,.12),u);}else col=vec3(.16,.13,.18);" +
    "gl_FragColor=vec4(col,1.);}"
  function lambertQ(l) { /* attracting fixed point of l e^x on the real line, for l < 1/e */
    var x = 0; for (var i = 0; i < 200; i++) x = l * Math.exp(x); return x
  }
  function explodeFig(root) {
    root.innerHTML = '<div class="lf-stage"><canvas class="lf-gl"></canvas><canvas class="lf-graph"></canvas><div class="lf-read"></div></div>' +
      '<div class="lf-bar"><span class="lf-k">' + tex("\\lambda") + '</span><input type="range" min="0" max="1000" value="300" aria-label="lambda"><span class="lf-val"></span>' +
      '<span class="lf-sp"></span><button data-l="0.32">0.32</button><button data-l="0.3678794">1/e</button><button data-l="0.3716">just past</button><button data-l="1.1">1.1</button></div>' +
      '<p class="lf-cap">Gold: points that escape to the right (the hairs of the Julia set). Blue: the basin of the attracting fixed point ' + tex("q") + ". Grey: still undecided after 300 steps. Slide " + tex("\\lambda") + " past " + tex("1/e") + " and the blue disappears: the Julia set becomes the whole plane. Just past " + tex("1/e") + ", the two grey spots are not Fatou components: they sit around the fixed points " + tex("0.993 \\pm 0.142i") + " (at " + tex("\\lambda = 0.3716") + "), which are only barely repelling, so orbits near them take more than 300 steps to leave.</p>"
    var cv = root.querySelector(".lf-gl"), gr = root.querySelector(".lf-graph"), g2 = gr.getContext("2d"), rng = root.querySelector("input"), val = root.querySelector(".lf-val"), rd = root.querySelector(".lf-read")
    var gl = cv.getContext("webgl", { preserveDrawingBuffer: true }), lam = 0.32
    var pr, U = {}
    if (gl) {
      var vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"); gl.compileShader(vs)
      var fs = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fs, FS); gl.compileShader(fs)
      pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); gl.useProgram(pr)
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
      var a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      ["res", "lam", "q", "hasq"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k) })
    }
    function toL(v) { return 0.2 + 1.0 * Math.pow(v / 1000, 1.6) }
    function fromL(l) { return 1000 * Math.pow((l - 0.2) / 1.0, 1 / 1.6) }
    function graph() {
      fit(gr); var W = gr.width, H = gr.height, X0 = -1.5, X1 = 3.5, Y0 = -1.5, Y1 = 3.5
      function P(x, y) { return [(x - X0) / (X1 - X0) * W, H - (y - Y0) / (Y1 - Y0) * H] }
      g2.clearRect(0, 0, W, H); g2.fillStyle = "rgba(7,11,24,.82)"; g2.fillRect(0, 0, W, H)
      g2.strokeStyle = "rgba(232,227,212,.25)"; g2.lineWidth = DPR; g2.beginPath(); var o = P(0, 0); g2.moveTo(0, o[1]); g2.lineTo(W, o[1]); g2.moveTo(o[0], 0); g2.lineTo(o[0], H); g2.stroke()
      g2.strokeStyle = "rgba(232,227,212,.7)"; g2.beginPath(); var s = P(X0, X0), e = P(X1, X1); g2.moveTo(s[0], s[1]); g2.lineTo(e[0], e[1]); g2.stroke()
      g2.strokeStyle = "#f3c871"; g2.lineWidth = 2 * DPR; g2.beginPath()
      for (var i = 0; i <= 200; i++) { var x = X0 + (X1 - X0) * i / 200, p = P(x, lam * Math.exp(x)); i ? g2.lineTo(p[0], p[1]) : g2.moveTo(p[0], p[1]) } g2.stroke()
      if (lam <= 1 / Math.E) { var qq = lambertQ(lam), p = P(qq, qq); g2.fillStyle = "#7fd0f0"; g2.beginPath(); g2.arc(p[0], p[1], 4 * DPR, 0, 7); g2.fill() }
      g2.fillStyle = "rgba(232,227,212,.8)"; g2.font = (10 * DPR) + "px Inter,sans-serif"; g2.fillText("y = λeˣ and y = x", 6 * DPR, 14 * DPR)
    }
    function draw() {
      val.textContent = lam.toFixed(4)
      var hasq = lam <= 1 / Math.E, qq = hasq ? lambertQ(lam) : 0
      rd.innerHTML = hasq ? (Math.abs(lam - 1 / Math.E) < 1e-6 ? "At " + tex("\\lambda = 1/e") + ": the fixed point " + tex("1") + " is parabolic" : "Attracting fixed point " + tex("q \\approx " + qq.toFixed(4)) + ", multiplier " + tex(qq.toFixed(4))) : "No fixed point on the line: " + tex("J = \\mathbb{C}")
      graph(); if (!gl) return
      fit(cv); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.res, cv.width, cv.height); gl.uniform1f(U.lam, lam)
      gl.uniform2f(U.q, qq, 0); gl.uniform1f(U.hasq, hasq && lam < 1 / Math.E - 1e-4 ? 1 : 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    rng.addEventListener("input", function () { lam = toL(+rng.value); draw() })
    root.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; lam = +b.dataset.l; rng.value = fromL(lam); draw() })
    rng.value = fromL(lam); draw(); window.addEventListener("resize", draw)
  }

  function boot() {
    document.querySelectorAll("[data-lf]").forEach(function (r) {
      var k = r.dataset.lf; if (k == "orbit") orbitFig(r); if (k == "wall") wallFig(r); if (k == "explode") explodeFig(r)
    })
  }
  function whenKatex(f) { if (window.katex) f(); else setTimeout(function () { whenKatex(f) }, 60) }
  if (document.readyState == "loading") document.addEventListener("DOMContentLoaded", function () { whenKatex(boot) }); else whenKatex(boot)
})()
