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
      '<div class="lf-bar"><span class="lf-k">start</span><button data-t="0.7">t = 0.7</button><button data-t="-1.3">t = −1.3</button><button data-t="2.2">t = 2.2</button><span class="lf-sp"></span><button data-a="step">Apply N</button><button data-a="play">▶ Play</button></div>' +
      '<div class="lf-read"></div>' +
      '<p class="lf-cap">Left: the wall ' + tex("\\operatorname{Re} z = \\frac{\\pi}{2}") + ", where " + tex("N") + " acts as " + tex("t \\mapsto t - \\coth t") + ". Right: the same point seen as an angle " + tex("x") + " on the circle, where " + tex("N") + " becomes " + tex("x \\mapsto 2x") + ". The two dots always move together. Drag the dot on the wall to choose a start.</p>"
    var L = root.querySelector(".lf-line"), Cc = root.querySelector(".lf-circ"), lc = L.getContext("2d"), cc = Cc.getContext("2d"), rd = root.querySelector(".lf-read")
    var t = 0.7, hist = [], timer = 0, TMAX = 4
    function h(t) { return t - 1 / Math.tanh(t) }
    function angle(t) { /* x in (0,1): binary digits from the side of 0 each iterate lands on */
      var x = 0, w = 1, s = t
      for (var n = 0; n < 48; n++) { w /= 2; if (!isFinite(s) || Math.abs(s) > 1e12) { x += 0; break } if (s > 0) x += w; s = h(s); if (s === 0) s = 1e-300 }
      return x + w / 2 /* centre of the last cell */
    }
    function yOf(t) { var H = L.height; return H / 2 - (t / TMAX) * (H / 2 - 16 * DPR) }
    function draw() {
      fit(L); fit(Cc)
      var W = L.width, H = L.height
      lc.clearRect(0, 0, W, H); lc.strokeStyle = "rgba(217,182,107,.6)"; lc.lineWidth = 2 * DPR; lc.beginPath(); lc.moveTo(W / 2, 8 * DPR); lc.lineTo(W / 2, H - 8 * DPR); lc.stroke()
      lc.font = (11 * DPR) + "px Inter,sans-serif"; lc.fillStyle = "rgba(232,227,212,.7)"; lc.textAlign = "left"
      for (var k = -TMAX; k <= TMAX; k++) { var y = yOf(k); lc.fillRect(W / 2 - 4 * DPR, y, 8 * DPR, 1 * DPR); lc.fillText(k == 0 ? "π/2 (pole)" : (k > 0 ? "+" : "−") + Math.abs(k) + "i", W / 2 + 9 * DPR, y + 4 * DPR) }
      var cx = Cc.width / 2, cy = Cc.height / 2, R = Math.min(cx, cy) - 26 * DPR
      cc.clearRect(0, 0, Cc.width, Cc.height); cc.strokeStyle = "rgba(217,182,107,.6)"; cc.lineWidth = 2 * DPR; cc.beginPath(); cc.arc(cx, cy, R, 0, 7); cc.stroke()
      cc.font = (11 * DPR) + "px Inter,sans-serif"; cc.fillStyle = "rgba(232,227,212,.7)"; cc.textAlign = "center"
      cc.fillText("0 ↔ ∞", cx + R + 2 * DPR, cy - 10 * DPR); cc.fillText("½ ↔ pole", cx - R, cy - 10 * DPR)
      var pts = hist.concat([t])
      pts.forEach(function (s, i) {
        var last = i == pts.length - 1, a = angle(s), px = cx + R * Math.cos(2 * Math.PI * a), py = cy - R * Math.sin(2 * Math.PI * a)
        var col = last ? "#fff" : "rgba(255,206,110," + (0.3 + 0.6 * i / pts.length) + ")", rr = (last ? 6 : 3.5) * DPR
        cc.fillStyle = col; cc.beginPath(); cc.arc(px, py, rr, 0, 7); cc.fill()
        if (Math.abs(s) < TMAX * 1.05) { lc.fillStyle = col; lc.beginPath(); lc.arc(W / 2, yOf(s), rr, 0, 7); lc.fill() }
      })
      var a = angle(t)
      rd.innerHTML = "step " + hist.length + ": " + tex("t = " + (Math.abs(t) > 1e6 ? "\\infty" : t.toFixed(4))) + " &nbsp;↔&nbsp; " + tex("x \\approx " + a.toFixed(4)) + (Math.abs(t) > TMAX ? " (off the picture)" : "")
    }
    function step() { hist.push(t); t = h(t); if (hist.length > 14) hist.shift(); draw() }
    function stop() { clearInterval(timer); timer = 0; root.querySelector('[data-a="play"]').textContent = "▶ Play" }
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return
      if (b.dataset.t) { t = +b.dataset.t; hist = []; stop(); draw() }
      if (b.dataset.a == "step") step()
      if (b.dataset.a == "play") { if (timer) stop(); else { timer = setInterval(step, 650); b.textContent = "■ Stop" } }
    })
    var drag = false
    function pick(e) { var r = L.getBoundingClientRect(), y = (e.clientY - r.top) * DPR, H = L.height; t = (H / 2 - y) / (H / 2 - 16 * DPR) * TMAX; hist = []; draw() }
    L.addEventListener("pointerdown", function (e) { drag = true; L.setPointerCapture(e.pointerId); stop(); pick(e) })
    L.addEventListener("pointermove", function (e) { if (drag) pick(e) })
    L.addEventListener("pointerup", function () { drag = false })
    draw(); window.addEventListener("resize", draw)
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
