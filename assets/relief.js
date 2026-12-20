/* The Newton landscape of sin z (v2). Every point z of the plane is lifted by the number of steps
   Newton's method N(z) = z - tan z needs to reach a root (log scale): each root k*pi sits at the bottom
   of a valley, the walls Re z = pi/2 + k*pi and the Julia set rise into glowing ridges, and each thin
   contour is one more Newton step. Point anywhere to watch that orbit roll down to its root.
   Drag to turn, pinch (or ctrl + scroll) to move closer. */
(function () {
  "use strict"
  var root = document.querySelector("[data-relief]"); if (!root) return
  var cv = root.querySelector("canvas")
  var gl = cv.getContext("webgl", { antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true }); if (!gl) return
  function init() {
  var COARSE = matchMedia("(pointer:coarse)").matches
  var NX = COARSE ? 400 : 620, NY = COARSE ? 170 : 260, X0 = -4.75, X1 = 4.75, Y0 = -2, Y1 = 2, SMAX = 16
  var PI = Math.PI
  /* root colours by k mod 3, as in the videos: gold, sapphire, rose */
  var COLS = [[0.98, 0.76, 0.36], [0.30, 0.56, 0.98], [0.93, 0.42, 0.56]]
  function tan(x, y) { if (y > 18) return [0, 1]; if (y < -18) return [0, -1]; var d = Math.cos(2 * x) + Math.cosh(2 * y); return [Math.sin(2 * x) / d, Math.sinh(2 * y) / d] }
  /* smoothed step count: n plus the fraction of the last (cubic) step still to go */
  function steps(x, y) {
    for (var n = 0; n < 80; n++) {
      var kk = Math.round(x / PI), dx = x - kk * PI, d = Math.hypot(dx, y)
      if (d < 1e-3) return [Math.min(SMAX, n + Math.max(0, 1 - Math.log(Math.log(Math.max(d, 1e-300)) / Math.log(1e-3)) / Math.log(3))), kk]
      var t = tan(x, y); x -= t[0]; y -= t[1]; if (!isFinite(x) || !isFinite(y) || Math.abs(y) > 60) return [SMAX, 0]
    }
    return [SMAX, 0]
  }
  var S = new Float32Array(NX * NY), K = new Int32Array(NX * NY)
  for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) {
    var r = steps(X0 + (X1 - X0) * i / (NX - 1), Y0 + (Y1 - Y0) * j / (NY - 1)); S[j * NX + i] = r[0]; K[j * NX + i] = r[1]
  }
  /* height = log(1 + steps), lightly smoothed so the ridges read as ridges, not noise */
  var H = new Float32Array(NX * NY); for (var q = 0; q < H.length; q++) H[q] = Math.log(1 + S[q])
  var SS = new Float32Array(S)
  for (var pass = 0; pass < 2; pass++) { var T2 = new Float32Array(H.length), U2 = new Float32Array(H.length)
    for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { var s2 = 0, u2 = 0, c2 = 0
      for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) { var ii = i + di, jj = j + dj; if (ii >= 0 && jj >= 0 && ii < NX && jj < NY) { var w = (di || dj) ? 1 : 2; s2 += H[jj * NX + ii] * w; u2 += SS[jj * NX + ii] * w; c2 += w } }
      T2[j * NX + i] = s2 / c2; U2[j * NX + i] = u2 / c2 }
    H = T2; SS = U2 }
  var HM = Math.log(1 + SMAX), SC = 0.5, HZ = 0.5   /* world: x,z = SC * (Re, Im); y = HZ * height */
  function hAt(x, y) {                                 /* bilinear height at a point of the plane, or -1 outside */
    var fi = (x - X0) / (X1 - X0) * (NX - 1), fj = (y - Y0) / (Y1 - Y0) * (NY - 1)
    if (!(fi >= 0 && fj >= 0 && fi <= NX - 1 && fj <= NY - 1)) return -1
    var i = Math.min(NX - 2, Math.floor(fi)), j = Math.min(NY - 2, Math.floor(fj)), a = fi - i, b = fj - j
    return (H[j * NX + i] * (1 - a) + H[j * NX + i + 1] * a) * (1 - b) + (H[(j + 1) * NX + i] * (1 - a) + H[(j + 1) * NX + i + 1] * a) * b
  }
  var pos = new Float32Array(NX * NY * 3), nor = new Float32Array(NX * NY * 3), col = new Float32Array(NX * NY * 3), stp = new Float32Array(NX * NY)
  function X(i) { return (X0 + (X1 - X0) * i / (NX - 1)) * SC } function Z(j) { return -(Y0 + (Y1 - Y0) * j / (NY - 1)) * SC }   /* Im z points away from the viewer */
  for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) {
    var q = j * NX + i, h = H[q]
    pos[3 * q] = X(i); pos[3 * q + 1] = h * HZ; pos[3 * q + 2] = Z(j)
    var hx = (H[j * NX + Math.min(NX - 1, i + 1)] - H[j * NX + Math.max(0, i - 1)]) * HZ / (X(Math.min(NX - 1, i + 1)) - X(Math.max(0, i - 1)))
    var hz = (H[Math.min(NY - 1, j + 1) * NX + i] - H[Math.max(0, j - 1) * NX + i]) * HZ / (Z(Math.min(NY - 1, j + 1)) - Z(Math.max(0, j - 1)))
    var L = Math.hypot(hx, 1, hz); nor[3 * q] = -hx / L; nor[3 * q + 1] = 1 / L; nor[3 * q + 2] = -hz / L
    var hh = h / HM, c = COLS[((K[q] % 3) + 3) % 3], g = Math.pow(hh, 1.6)
    /* valleys rich, slopes darker, ridges glow ivory-gold */
    var s = 1 - 0.5 * g, glow = Math.max(0, (hh - 0.86) / 0.14)
    col[3 * q] = c[0] * s * (1 - glow) + 1.0 * glow; col[3 * q + 1] = c[1] * s * (1 - glow) + 0.86 * glow; col[3 * q + 2] = c[2] * s * (1 - glow) + 0.55 * glow
    stp[q] = SS[q]
  }
  var idx = new Uint32Array((NX - 1) * (NY - 1) * 6), m = 0
  for (var j = 0; j < NY - 1; j++) for (var i = 0; i < NX - 1; i++) { var q = j * NX + i; idx[m++] = q; idx[m++] = q + 1; idx[m++] = q + NX; idx[m++] = q + 1; idx[m++] = q + NX + 1; idx[m++] = q + NX }
  gl.getExtension("OES_element_index_uint"); var DER = !!gl.getExtension("OES_standard_derivatives")
  function buf(data, kind) { var b = gl.createBuffer(); gl.bindBuffer(kind, b); gl.bufferData(kind, data, gl.STATIC_DRAW); return b }
  var VS = "attribute vec3 p;attribute vec3 n;attribute vec3 c;attribute float s;uniform mat4 M;varying vec3 vn;varying vec3 vc;varying float vs;varying vec3 vp;" +
    "void main(){vn=n;vc=c;vs=s;vp=p;gl_Position=M*vec4(p,1.);}"
  var FS = (DER ? "#extension GL_OES_standard_derivatives : enable\n" : "") +
    "precision highp float;varying vec3 vn;varying vec3 vc;varying float vs;varying vec3 vp;uniform vec3 E;uniform float HT;uniform float FK;" +
    "void main(){vec3 N=normalize(vn);vec3 V=normalize(E-vp);" +
    "vec3 l1=normalize(vec3(-.45,.8,.4));vec3 l2=normalize(vec3(.6,.35,-.7));" +
    "float d=max(dot(N,l1),0.),d2=max(dot(N,l2),0.);" +
    "float sp=pow(max(dot(N,normalize(l1+V)),0.),60.);float rim=pow(1.-max(dot(N,V),0.),3.);" +
    "vec3 col=vc*(.22+.95*d+.25*d2)+vec3(1.,.92,.75)*sp*.4+vec3(.55,.65,1.)*rim*.25;" +
    /* one thin contour per Newton step: the n-th line encloses the points that need at most n steps */
    (DER ? "float f=abs(fract(vs+.5)-.5)/max(fwidth(vs),1e-4);float line=1.-smoothstep(.4,1.4,f);col=mix(col,col*.35+vec3(.06,.05,.03),line*.55*(1.-smoothstep(10.,15.,vs)));" : "") +
    "float glow=smoothstep(.86,1.,vp.y/HT);col+=vec3(1.,.8,.45)*glow*.35;" +
    "float fog=smoothstep(2.6*FK,7.5*FK,length(E-vp));col=mix(col,vec3(.03,.045,.1),fog*.85);" +
    "gl_FragColor=vec4(col,1.);}"
  function sh(t, src) { var o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && window.console) console.warn(gl.getShaderInfoLog(o)); return o }
  var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr)
  function attr(name, b, k) { var a = gl.getAttribLocation(pr, name); if (a < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, k, gl.FLOAT, false, 0, 0) }
  attr("p", buf(pos, gl.ARRAY_BUFFER), 3); attr("n", buf(nor, gl.ARRAY_BUFFER), 3); attr("c", buf(col, gl.ARRAY_BUFFER), 3); attr("s", buf(stp, gl.ARRAY_BUFFER), 1)
  buf(idx, gl.ELEMENT_ARRAY_BUFFER)
  var uM = gl.getUniformLocation(pr, "M"), uE = gl.getUniformLocation(pr, "E"), uHT = gl.getUniformLocation(pr, "HT"), uFK = gl.getUniformLocation(pr, "FK")
  gl.uniform1f(uHT, HM * HZ)

  /* overlay: labels for roots and walls, the hovered orbit, a readout */
  var st = document.createElement("style")
  st.textContent = ".rl .rl-stage{position:relative}.rl .rl-ov{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:10px}" +
    ".rl .rl-lab{position:absolute;transform:translate(-50%,-50%);font:italic 600 15px/1 'Cormorant Garamond',Georgia,serif;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.9);white-space:nowrap}" +
    ".rl .rl-lab.root::before{content:'';display:block;width:9px;height:9px;margin:0 auto 4px;border-radius:50%;background:currentColor;box-shadow:0 0 10px 3px currentColor}" +
    ".rl .rl-lab.wall{font-size:12px;color:#f1d9a0;opacity:.85}" +
    ".rl svg{position:absolute;inset:0;width:100%;height:100%}" +
    ".rl .rl-read{position:absolute;left:10px;top:10px;font:500 12.5px/1.45 Inter,system-ui,sans-serif;color:#e8e3d4;background:rgba(5,8,20,.72);border:1px solid rgba(217,182,107,.3);border-radius:10px;padding:7px 10px;max-width:72%;font-variant-numeric:tabular-nums;backdrop-filter:blur(4px)}" +
    ".rl .rl-read b{color:#f1d9a0;font-weight:600}.rl .rl-btns{display:flex;flex-wrap:wrap;gap:6px;margin:8px 4px 0}" +
    ".rl .rl-btns button{font:inherit;font-size:.82rem;color:#e8e3d4;background:rgba(217,182,107,.08);border:1px solid rgba(217,182,107,.3);border-radius:999px;padding:5px 12px;cursor:pointer}" +
    ".rl .rl-btns button:hover,.rl .rl-btns button.on{background:rgba(217,182,107,.25)}" +
    "@media (max-width:600px){.rl canvas{aspect-ratio:4/3!important}.rl .rl-read{position:static;max-width:none;margin:8px 4px 0;background:none;border:0;padding:0;backdrop-filter:none}}" +
    ".rl canvas{background:radial-gradient(120% 90% at 50% 20%,#16224a 0%,#0a1026 55%,#04060f 100%)!important}"
  document.head.appendChild(st)
  var stage = document.createElement("div"); stage.className = "rl-stage"; cv.parentNode.insertBefore(stage, cv); stage.appendChild(cv)
  var ov = document.createElement("div"); ov.className = "rl-ov"; stage.appendChild(ov)
  var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"); ov.appendChild(svg)
  var path = document.createElementNS(NS, "polyline"); path.setAttribute("fill", "none"); path.setAttribute("stroke", "#fff"); path.setAttribute("stroke-width", "2"); path.setAttribute("stroke-linejoin", "round"); path.setAttribute("style", "filter:drop-shadow(0 0 4px rgba(255,220,150,.9))"); svg.appendChild(path)
  var dots = document.createElementNS(NS, "g"); svg.appendChild(dots)
  var read = document.createElement("div"); read.className = "rl-read"; read.textContent = (COARSE ? "Tap" : "Point at") + " any spot on the landscape to watch that orbit of Newton’s method roll down to its root."
  if (matchMedia("(max-width:600px)").matches) stage.parentNode.insertBefore(read, stage.nextSibling); else ov.appendChild(read)
  var labs = []
  function lab(txt, x, y, cls, c) { var e = document.createElement("div"); e.className = "rl-lab " + cls; e.textContent = txt; if (c) e.style.color = c; ov.appendChild(e); labs.push([e, x, y]) }
  function rgb(c) { return "rgb(" + Math.round(c[0] * 255) + "," + Math.round(c[1] * 255) + "," + Math.round(c[2] * 255) + ")" }
  lab("−π", -PI, 0, "root", rgb(COLS[2])); lab("0", 0, 0, "root", rgb(COLS[0])); lab("π", PI, 0, "root", rgb(COLS[1]))
  lab("Re z = −π/2", -PI / 2, 1.75, "wall"); lab("Re z = π/2", PI / 2, 1.75, "wall")
  var btns = document.createElement("div"); btns.className = "rl-btns"
  var VIEWS = { "Landscape": [-0.42, 0.62, 3.0, 0.85], "From above": [0, 1.45, 3.4, 0.2], "Along the walls": [0, 0.42, 2.4, 1.0] }
  Object.keys(VIEWS).forEach(function (k) { var b = document.createElement("button"); b.type = "button"; b.textContent = k; b.onclick = function () { goTo(VIEWS[k]) }; btns.appendChild(b) })
  var bs = document.createElement("button"); bs.type = "button"; bs.textContent = "■ Stop"; bs.onclick = function () { auto = !auto; bs.textContent = auto ? "■ Stop" : "▶ Spin"; t0 = performance.now() - phase * 1000 }; btns.appendChild(bs)
  var cap = root.querySelector(".lc"); root.insertBefore(btns, cap)

  var EYE = [0, 1, 3], TY = 0.85, yaw = -0.42, pitch = 0.62, dist = 3.0, auto = true, phase = 0, t0 = performance.now(), M = null, W = 1, Hh = 1, orbit = null, anim = null
  function mul(a, b) { var r = new Float32Array(16); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; r[i * 4 + j] = s } return r }
  function proj(x, y, z) { var v = [M[0] * x + M[4] * y + M[8] * z + M[12], M[1] * x + M[5] * y + M[9] * z + M[13], M[3] * x + M[7] * y + M[11] * z + M[15]]; if (v[2] <= 0.05) return null; return [(v[0] / v[2] * 0.5 + 0.5) * W, (0.5 - v[1] / v[2] * 0.5) * Hh, v[2]] }
  function goTo(v) { auto = false; bs.textContent = "▶ Spin"; var a = [yaw, pitch, dist, TY], t1 = performance.now(); anim = function (t) { var u = Math.min(1, (t - t1) / 900), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; yaw = a[0] + (v[0] - a[0]) * e; pitch = a[1] + (v[1] - a[1]) * e; dist = a[2] + (v[2] - a[2]) * e; TY = a[3] + (v[3] - a[3]) * e; if (u >= 1) anim = null } }
  function hidden(x, y, z) {               /* is the terrain between this point and the eye? */
    var len = Math.hypot(EYE[0] - x, EYE[1] - y, EYE[2] - z) || 1
    for (var n = Math.ceil(0.12 / len * 200); n < 200; n++) { var u = n / 200, wx = x + (EYE[0] - x) * u, wy = y + (EYE[1] - y) * u, wz = z + (EYE[2] - z) * u, h = hAt(wx / SC, -wz / SC); if (h >= 0 && h * HZ > wy + 0.004) return true }
    return false
  }
  function draw() {
    var r = cv.getBoundingClientRect(), D = Math.min(2, devicePixelRatio || 1); W = r.width; Hh = r.height
    if (cv.width !== Math.round(W * D) || cv.height !== Math.round(Hh * D)) { cv.width = Math.round(W * D); cv.height = Math.round(Hh * D) }
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST)
    var asp = cv.width / cv.height, f = 1 / Math.tan(0.42), nr = 0.05, fr = 40
    /* stand a little further back, and further still on tall (phone) screens, so the whole landscape fits */
    var Kf = Math.pow(Math.max(1, 1.78 / asp), 0.9), De = dist * 1.15 * Kf, Te = TY * Kf
    var P = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0])
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
    var Ry = new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]), Rx = new Float32Array([1, 0, 0, 0, 0, cp, sp, 0, 0, -sp, cp, 0, 0, 0, 0, 1])
    var T = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, -Te, -De, 1])
    M = mul(P, mul(T, mul(Rx, Ry)))
    /* eye position in world coordinates: undo the rotations applied to (0, TY, dist) */
    var ey = Te, ez = De, y1 = cp * ey + sp * ez, z1 = -sp * ey + cp * ez
    EYE = [sy * z1, y1, cy * z1]; gl.uniform3f(uE, EYE[0], EYE[1], EYE[2])
    gl.uniform1f(uFK, De / 3.45); gl.uniformMatrix4fv(uM, false, M); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0)
    labs.forEach(function (l) { var h = hAt(l[1], l[2]), wy = (h < 0 ? 0 : h) * HZ + 0.03, p = proj(l[1] * SC, wy, -l[2] * SC); if (!p || hidden(l[1] * SC, wy, -l[2] * SC) || p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > Hh) { l[0].style.display = "none"; return } l[0].style.display = ""; l[0].style.left = p[0] + "px"; l[0].style.top = p[1] + "px" })
    drawOrbit()
  }
  function drawOrbit() {
    while (dots.firstChild) dots.removeChild(dots.firstChild)
    if (!orbit) { path.setAttribute("points", ""); return }
    var pts = []
    for (var n = 0; n < orbit.length; n++) {
      var o = orbit[n], h = hAt(o[0], o[1]); if (h < 0) { if (pts.length) break; else continue }
      var p = proj(o[0] * SC, h * HZ + 0.025, -o[1] * SC); if (!p) break
      pts.push(p[0].toFixed(1) + "," + p[1].toFixed(1))
      var c = document.createElementNS(NS, "circle"); c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); c.setAttribute("r", n ? 3.2 : 5); c.setAttribute("fill", n ? "#fff" : "#f1d9a0"); c.setAttribute("stroke", "rgba(0,0,0,.5)"); dots.appendChild(c)
    }
    path.setAttribute("points", pts.join(" "))
  }
  function fmt(x, y) { return x.toFixed(3) + (y < 0 ? " − " : " + ") + Math.abs(y).toFixed(3) + "i" }
  function pick(cx, cy) {
    /* nearest grid point to the pointer, preferring the one in front (coarse pass, then refine) */
    var best = null, bd = 1e9, STEP = 3
    for (var j = 0; j < NY; j += STEP) for (var i = 0; i < NX; i += STEP) {
      var q = j * NX + i, p = proj(pos[3 * q], pos[3 * q + 1], pos[3 * q + 2]); if (!p) continue
      var d2 = (p[0] - cx) * (p[0] - cx) + (p[1] - cy) * (p[1] - cy); if (d2 > 900) continue
      var d = d2 + p[2] * 40; if (d < bd) { bd = d; best = [i, j] }
    }
    if (!best) return null
    var bi = best[0], bj = best[1]; bd = 1e9
    for (var j = Math.max(0, best[1] - STEP); j <= Math.min(NY - 1, best[1] + STEP); j++) for (var i = Math.max(0, best[0] - STEP); i <= Math.min(NX - 1, best[0] + STEP); i++) {
      var q = j * NX + i, p = proj(pos[3 * q], pos[3 * q + 1], pos[3 * q + 2]); if (!p) continue
      var d = (p[0] - cx) * (p[0] - cx) + (p[1] - cy) * (p[1] - cy); if (d < bd) { bd = d; bi = i; bj = j }
    }
    return [X0 + (X1 - X0) * bi / (NX - 1), Y0 + (Y1 - Y0) * bj / (NY - 1)]
  }
  function hover(cx, cy) {
    var z = pick(cx, cy); if (!z) { orbit = null; return }
    var x = z[0], y = z[1], o = [[x, y]], k = null
    for (var n = 0; n < 80; n++) { var kk = Math.round(x / PI); if (Math.hypot(x - kk * PI, y) < 1e-3) { k = kk; break } var t = tan(x, y); x -= t[0]; y -= t[1]; if (!isFinite(x) || Math.abs(y) > 60) break; o.push([x, y]) }
    orbit = o
    var kn = k === null ? "" : (k === 0 ? "0" : k === 1 ? "π" : k === -1 ? "−π" : (k < 0 ? "−" : "") + Math.abs(k) + "π")
    var far = o.some(function (p) { return hAt(p[0], p[1]) < 0 })
    read.innerHTML = "<b>z₀ = " + fmt(z[0], z[1]) + "</b><br>" + (k === null ? "no root within 80 steps" : (o.length - 1) + " Newton step" + (o.length === 2 ? "" : "s") + " to reach the root <b>" + kn + "</b>" + (far ? "<br>(on the way the orbit leaves this window)" : ""))
  }
  var drag = null, moved = false
  cv.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, yaw, pitch]; moved = false; anim = null })
  cv.addEventListener("pointermove", function (e) {
    var r = cv.getBoundingClientRect()
    if (drag && e.buttons) { var dx = e.clientX - drag[0], dy = e.clientY - drag[1]; if (Math.abs(dx) + Math.abs(dy) > 4) { if (!moved) { moved = true; auto = false; bs.textContent = "▶ Spin"; try { cv.setPointerCapture(e.pointerId) } catch (er) {} } yaw = drag[2] + dx * 0.008; pitch = Math.max(0.12, Math.min(1.5, drag[3] + dy * 0.006)) } return }
    if (e.pointerType === "mouse") hover(e.clientX - r.left, e.clientY - r.top)
  })
  cv.addEventListener("pointerup", function (e) { var r = cv.getBoundingClientRect(); if (drag && !moved) hover(e.clientX - r.left, e.clientY - r.top); drag = null })
  cv.addEventListener("pointercancel", function () { drag = null })
  /* zoom only on pinch or ctrl + scroll, so ordinary scrolling still scrolls the page */
  cv.addEventListener("wheel", function (e) { if (!e.ctrlKey) return; e.preventDefault(); dist = Math.max(1.6, Math.min(7, dist * Math.exp(e.deltaY * 0.01))) }, { passive: false })
  var pinch = {}
  cv.addEventListener("touchstart", function (e) { if (e.touches.length === 2) { pinch.d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); pinch.s = dist } }, { passive: true })
  cv.addEventListener("touchmove", function (e) { if (e.touches.length === 2 && pinch.d) { e.preventDefault(); var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); dist = Math.max(1.6, Math.min(7, pinch.s * pinch.d / d)) } }, { passive: false })
  var vis = true; if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting }).observe(cv)
  function loop(t) {
    if (vis && !window.RELIEF_STILL) {
      if (anim) anim(t)
      if (auto) { phase = (t - t0) / 1000; yaw = -0.42 + 0.45 * Math.sin(phase * 0.12); pitch = 0.62 + 0.08 * Math.sin(phase * 0.09); dist += (3.0 - dist) * 0.05; TY += (0.85 - TY) * 0.05 }
      draw()
    }
    requestAnimationFrame(loop)
  }
  window.RELIEF = { set: function (y, p, d, ty) { yaw = y; pitch = p; dist = d; if (ty !== undefined) TY = ty; auto = false; draw() }, hover: function (x, y) { hover(x, y); draw() } }
  draw(); requestAnimationFrame(loop); window.addEventListener("resize", draw)
  }
  if ("IntersectionObserver" in window) { var io0 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io0.disconnect(); init() } }, { rootMargin: "300px" }); io0.observe(root) } else init()
})()
