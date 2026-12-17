/* Preview: 3D relief of Newton's method for sin z. Height = smoothed number of steps a point needs
   to reach a root (low in the middle of a basin, high near the Julia set). Drag to rotate. */
(function () {
  "use strict"
  var root = document.querySelector("[data-relief]"); if (!root) return
  var cv = root.querySelector("canvas"), gl = cv.getContext("webgl", { antialias: true, preserveDrawingBuffer: true }); if (!gl) return
  function init() {
  var COARSE = matchMedia("(pointer:coarse)").matches, NX = COARSE ? 300 : 420, NY = COARSE ? 186 : 260, X0 = -2.9, X1 = 2.9, Y0 = -1.7, Y1 = 1.7, HMAX = 12
  var cols = [[0.95, 0.74, 0.38], [0.33, 0.6, 0.86], [0.82, 0.34, 0.3], [0.5, 0.8, 0.55], [0.72, 0.52, 0.88]]
  function tan(x, y) { if (y > 18) return [0, 1]; if (y < -18) return [0, -1]; var d = Math.cos(2 * x) + Math.cosh(2 * y); return [Math.sin(2 * x) / d, Math.sinh(2 * y) / d] }
  var H = new Float32Array(NX * NY), K = new Int32Array(NX * NY)
  for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) {
    var x = X0 + (X1 - X0) * i / (NX - 1), y = Y0 + (Y1 - Y0) * j / (NY - 1), h = HMAX, k = 0
    for (var n = 0; n < 60; n++) {
      var kk = Math.round(x / Math.PI), dx = x - kk * Math.PI, d = Math.hypot(dx, y)
      if (d < 1e-3) { h = Math.min(HMAX, n - Math.log(Math.log(d) / Math.log(1e-3)) / Math.log(3)); k = kk; break }
      var t = tan(x, y); x -= t[0]; y -= t[1]; if (!isFinite(x) || Math.abs(y) > 50) break
    }
    H[j * NX + i] = Math.log(1 + Math.max(0, h)); K[j * NX + i] = k
  }
  for (var pass = 0; pass < 2; pass++) { var T2 = new Float32Array(H.length)
    for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { var s2 = 0, c2 = 0
      for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) { var ii = i + di, jj = j + dj; if (ii >= 0 && jj >= 0 && ii < NX && jj < NY) { s2 += H[jj * NX + ii]; c2++ } }
      T2[j * NX + i] = s2 / c2 }
    H = T2 }
  var sx = 5.8 / (X1 - X0), hz = 0.55
  var pos = [], nor = [], col = [], idx = []
  function P(i, j) { return [(X0 + (X1 - X0) * i / (NX - 1)) * sx / 2, H[j * NX + i] * hz, (Y0 + (Y1 - Y0) * j / (NY - 1)) * sx / 2] }
  for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) {
    var p = P(i, j); pos.push(p[0], p[1], p[2])
    var a = P(Math.min(NX - 1, i + 1), j), b = P(Math.max(0, i - 1), j), c = P(i, Math.min(NY - 1, j + 1)), e = P(i, Math.max(0, j - 1))
    var u = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], v = [c[0] - e[0], c[1] - e[1], c[2] - e[2]]
    var nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = Math.hypot(nn[0], nn[1], nn[2]) || 1
    if (nn[1] < 0) L = -L; nor.push(nn[0] / L, nn[1] / L, nn[2] / L)
    var hh = H[j * NX + i] / Math.log(1 + HMAX), cc = cols[((K[j * NX + i] % 5) + 5) % 5], s = 1 - 0.55 * Math.pow(hh, 1.4)
    if (hh > 0.995) cc = [1, 0.9, 0.65], s = 1
    col.push(cc[0] * s, cc[1] * s, cc[2] * s)
  }
  for (var j = 0; j < NY - 1; j++) for (var i = 0; i < NX - 1; i++) { var q = j * NX + i; idx.push(q, q + 1, q + NX, q + 1, q + NX + 1, q + NX) }
  var ext = gl.getExtension("OES_element_index_uint")
  function buf(data, kind, T) { var b = gl.createBuffer(); gl.bindBuffer(kind, b); gl.bufferData(kind, new T(data), gl.STATIC_DRAW); return b }
  var VS = "attribute vec3 p;attribute vec3 n;attribute vec3 c;uniform mat4 M;varying vec3 vn;varying vec3 vc;varying float vy;void main(){vn=n;vc=c;vy=p.y;gl_Position=M*vec4(p,1.);}"
  var FS = "precision mediump float;varying vec3 vn;varying vec3 vc;varying float vy;void main(){vec3 l=normalize(vec3(-.4,.85,.35));float d=max(dot(normalize(vn),l),0.);vec3 h=normalize(l+vec3(0.,.6,.8));float sp=pow(max(dot(normalize(vn),h),0.),40.);" +
    "vec3 col=vc*(.28+.85*d)+vec3(1.,.9,.7)*sp*.35;gl_FragColor=vec4(col,1.);}"
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o }
  var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr)
  function attr(name, b) { var a = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 0, 0) }
  attr("p", buf(pos, gl.ARRAY_BUFFER, Float32Array)); attr("n", buf(nor, gl.ARRAY_BUFFER, Float32Array)); attr("c", buf(col, gl.ARRAY_BUFFER, Float32Array))
  buf(idx, gl.ELEMENT_ARRAY_BUFFER, Uint32Array)
  var uM = gl.getUniformLocation(pr, "M"), yaw = -0.5, pitch = 0.75, dist = 3.7, auto = true
  function mul(a, b) { var r = new Float32Array(16); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; r[i * 4 + j] = s } return r }
  function draw() {
    var r = cv.getBoundingClientRect(), D = Math.min(2, devicePixelRatio || 1); cv.width = r.width * D; cv.height = r.height * D; gl.viewport(0, 0, cv.width, cv.height)
    gl.clearColor(0.027, 0.043, 0.094, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST)
    var asp = cv.width / cv.height, f = 1 / Math.tan(0.45), nr = 0.1, fr = 50
    var Pm = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0])
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
    var Ry = new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]), Rx = new Float32Array([1, 0, 0, 0, 0, cp, sp, 0, 0, -sp, cp, 0, 0, 0, 0, 1])
    var T = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, -0.5, -dist, 1])
    gl.uniformMatrix4fv(uM, false, mul(Pm, mul(T, mul(Rx, Ry)))); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0)
  }
  var drag = null
  cv.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, yaw, pitch]; auto = false; cv.setPointerCapture(e.pointerId) })
  cv.addEventListener("pointermove", function (e) { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) * 0.008; pitch = Math.max(0.15, Math.min(1.45, drag[3] + (e.clientY - drag[1]) * 0.006)); draw() })
  cv.addEventListener("pointerup", function () { drag = null })
  cv.addEventListener("wheel", function (e) { e.preventDefault(); dist = Math.max(2.2, Math.min(9, dist * (e.deltaY > 0 ? 1.1 : 0.9))); draw() }, { passive: false })
  var vis = true; if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting }).observe(cv)
  function spin() { if (auto && vis && !window.RELIEF_STILL) { yaw += 0.0025; draw() } requestAnimationFrame(spin) }
  window.RELIEF = { set: function (y, p, d) { yaw = y; pitch = p; dist = d; auto = false; draw() } }
  draw(); requestAnimationFrame(spin); window.addEventListener("resize", draw)
  }
  if ("IntersectionObserver" in window) { var io0 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io0.disconnect(); init() } }, { rootMargin: "300px" }); io0.observe(root) } else init()
})()
