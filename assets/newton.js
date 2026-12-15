// Live explorer for root-finding methods applied to f(z) = sin z (WebGL).
// Newton N(z) = z - tan z, Schroeder S(z) = z - sin z cos z, Chebyshev C(z) = z - (1 - tan^2 z / 2) tan z.
// Each point is coloured by the root k*pi its orbit converges to; brightness shows how fast.
// Scroll / pinch to zoom toward the pointer, drag to pan, click to draw an orbit, double-click to reset.
(function () {
  var root = document.querySelector("[data-newton]");
  if (!root) return;
  var cv = root.querySelector(".nw-c"), oc = root.querySelector(".nw-o");
  var outP = root.querySelector(".nw-p"), outZ = root.querySelector(".nw-z"), outR = root.querySelector(".nw-r");

  var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 ctr;uniform float zoom;uniform int method;uniform int theme;uniform float lines;" +
    "const float PI=3.14159265359;" +
    "vec2 cmul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}" +
    "vec2 ctan(vec2 z){float y2=2.*z.y;if(abs(y2)>40.)return vec2(0.,sign(z.y));float e=exp(y2),ei=1./e;float sh=.5*(e-ei),ch=.5*(e+ei);float d=cos(2.*z.x)+ch;return vec2(sin(2.*z.x),sh)/d;}" +
    "vec2 csin2(vec2 z){vec2 w=2.*z;float e=exp(w.y),ei=1./e;return vec2(sin(w.x)*.5*(e+ei),cos(w.x)*.5*(e-ei));}" +
    "vec2 step1(vec2 z){if(method==1)return z-.5*csin2(z);vec2 t=ctan(z);if(method==2){vec2 t2=cmul(t,t);return z-cmul(vec2(1.,0.)-.5*t2,t);}return z-t;}" +
    "vec3 hue(float k){" +
    "if(theme==1){float u=fract(k*.137+.05);return .55+.45*cos(6.2832*(u+vec3(0.,.1,.2)))*vec3(1.,.55,.3);}" +
    "if(theme==2){float u=fract(k*.23);return .5+.45*cos(6.2832*(u+vec3(.85,.2,.55)));}" +
    "float m=mod(k,5.);if(m<.5)return vec3(.16,.47,.83);if(m<1.5)return vec3(.92,.42,.2);if(m<2.5)return vec3(.7,.35,.75);if(m<3.5)return vec3(.95,.78,.25);return vec3(.11,.68,.47);}" +
    "void main(){vec2 z=ctr+(uv-.5)*vec2(res.x/res.y,1.)*zoom;vec2 z0=z;float n=0.;bool ok=false;float k=0.;float dist=1.;" +
    "for(int i=0;i<160;i++){z=step1(z);if(abs(z.y)>60.)break;k=floor(z.x/PI+.5);dist=length(z-vec2(k*PI,0.));if(dist<1e-4){ok=true;break;}n+=1.;}" +
    "vec3 col;if(!ok){col=vec3(.03,.035,.06);}else{float sh=exp(-n*.09);" +
    "col=hue(k)*(.22+.78*sh);col+=vec3(1.,.95,.85)*.35*pow(sh,6.);}" +
    "if(lines>.5&&method==0){float px=zoom/res.y;col=mix(col,vec3(1.,.93,.7),.55*smoothstep(2.*px,0.,abs(fract(z0.x/PI)-.5)*PI));}" +
    "gl_FragColor=vec4(col,1.);}";

  var gl = cv.getContext("webgl", { antialias: false });
  if (!gl) { root.classList.add("nogl"); return; }
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { root.classList.add("nogl"); return; }
  gl.useProgram(pr);
  var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ["res", "ctr", "zoom", "method", "theme", "lines"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var HOME = { ctr: [0, 0], zoom: 7.5 };
  var S = { ctr: HOME.ctr.slice(), zoom: HOME.zoom, method: 0, theme: 0, lines: 1, orbit: null };
  var NAMES = ["N(z) = z - \\tan z", "S(z) = z - \\sin z\\cos z", "C(z) = z - \\bigl(1 - \\tfrac{1}{2}\\tan^{2} z\\bigr)\\tan z"];

  function fit(c) { var r = c.getBoundingClientRect(), w = Math.round(r.width * DPR), h = Math.round(r.height * DPR); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return r; }
  function toPlane(e) { var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = .5 - (e.clientY - r.top) / r.height; return [S.ctr[0] + x * (r.width / r.height) * S.zoom, S.ctr[1] + y * S.zoom]; }
  function toScreen(p) { var r = cv.getBoundingClientRect(); return [((p[0] - S.ctr[0]) / ((r.width / r.height) * S.zoom) + .5) * r.width, (.5 - (p[1] - S.ctr[1]) / S.zoom) * r.height]; }

  // same maps in JavaScript, for drawing orbits
  function ctan(x, y) { var y2 = 2 * y; if (Math.abs(y2) > 40) return [0, Math.sign(y)]; var ch = Math.cosh(y2), d = Math.cos(2 * x) + ch; return [Math.sin(2 * x) / d, Math.sinh(y2) / d]; }
  function step(z) {
    var x = z[0], y = z[1];
    if (S.method === 1) { var w = 2 * x, v = 2 * y; return [x - .5 * Math.sin(w) * Math.cosh(v), y - .5 * Math.cos(w) * Math.sinh(v)]; }
    var t = ctan(x, y);
    if (S.method === 2) { var t2 = [t[0] * t[0] - t[1] * t[1], 2 * t[0] * t[1]], a = [1 - .5 * t2[0], -.5 * t2[1]]; return [x - (a[0] * t[0] - a[1] * t[1]), y - (a[0] * t[1] + a[1] * t[0])]; }
    return [x - t[0], y - t[1]];
  }

  function draw() {
    fit(cv); gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.ctr, S.ctr[0], S.ctr[1]); gl.uniform1f(U.zoom, S.zoom);
    gl.uniform1i(U.method, S.method); gl.uniform1i(U.theme, S.theme); gl.uniform1f(U.lines, S.lines);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    var r = fit(oc), ctx = oc.getContext("2d"); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
    if (window.katex) { try { katex.render(NAMES[S.method], outP, { throwOnError: false }); } catch (e) { outP.textContent = NAMES[S.method]; } } else outP.textContent = NAMES[S.method];
    outZ.textContent = "×" + (7.5 / S.zoom < 10 ? (7.5 / S.zoom).toFixed(1) : Math.round(7.5 / S.zoom).toLocaleString());
    if (!S.orbit) { outR.textContent = "click a point to follow its orbit"; return; }
    var z = S.orbit.slice(), pts = [z.slice()], res = "no root (yet)";
    for (var i = 0; i < 80; i++) {
      z = step(z); if (!isFinite(z[0]) || Math.abs(z[1]) > 60) { res = "escapes to ∞"; break; }
      pts.push(z.slice()); var k = Math.round(z[0] / Math.PI);
      if (Math.hypot(z[0] - k * Math.PI, z[1]) < 1e-6) { res = "→ " + (k === 0 ? "0" : k === 1 ? "π" : k === -1 ? "−π" : (k < 0 ? "−" : "") + Math.abs(k) + "π") + " in " + (i + 1) + " steps"; break; }
    }
    outR.textContent = res;
    ctx.lineWidth = 1.4;
    for (var j = 1; j < pts.length; j++) {
      var a = toScreen(pts[j - 1]), c = toScreen(pts[j]);
      ctx.strokeStyle = "rgba(255,244,220," + (0.95 - 0.7 * j / pts.length) + ")"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
    }
    pts.forEach(function (p, j) { var q = toScreen(p); ctx.fillStyle = j === 0 ? "#fff" : "rgba(255,230,170,.9)"; ctx.beginPath(); ctx.arc(q[0], q[1], j === 0 ? 4.5 : 2.4, 0, 7); ctx.fill(); });
  }
  var pending = false;
  function kick() { if (!pending) { pending = true; requestAnimationFrame(function () { pending = false; draw(); }); } }

  function zoomAt(p, f) { var nz = Math.min(40, Math.max(1e-4, S.zoom * f)); f = nz / S.zoom; S.ctr = [p[0] + (S.ctr[0] - p[0]) * f, p[1] + (S.ctr[1] - p[1]) * f]; S.zoom = nz; kick(); }
  cv.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(toPlane(e), Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0022))); }, { passive: false });
  var drag = null, P = {};
  cv.addEventListener("pointerdown", function (e) {
    cv.setPointerCapture(e.pointerId); P[e.pointerId] = [e.clientX, e.clientY];
    drag = { x: e.clientX, y: e.clientY, ctr: S.ctr.slice(), moved: false, pinch: null };
    var ids = Object.keys(P); if (ids.length === 2) { var a = P[ids[0]], c = P[ids[1]]; drag.pinch = { d: Math.hypot(a[0] - c[0], a[1] - c[1]), zoom: S.zoom }; }
  });
  cv.addEventListener("pointermove", function (e) {
    if (!drag || !P[e.pointerId]) return; P[e.pointerId] = [e.clientX, e.clientY];
    var ids = Object.keys(P), r = cv.getBoundingClientRect();
    if (ids.length === 2 && drag.pinch) { var a = P[ids[0]], c = P[ids[1]], d = Math.hypot(a[0] - c[0], a[1] - c[1]); zoomAt(toPlane({ clientX: (a[0] + c[0]) / 2, clientY: (a[1] + c[1]) / 2 }), (drag.pinch.zoom * drag.pinch.d / d) / S.zoom); drag.moved = true; return; }
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    if (drag.moved) { S.ctr = [drag.ctr[0] - dx / r.height * S.zoom, drag.ctr[1] + dy / r.height * S.zoom]; cv.classList.add("grabbing"); kick(); }
  });
  function up(e) { delete P[e.pointerId]; cv.classList.remove("grabbing"); if (drag && !drag.moved && e.type === "pointerup") { S.orbit = toPlane(e); kick(); } if (!Object.keys(P).length) drag = null; }
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  cv.addEventListener("dblclick", function () { S.ctr = HOME.ctr.slice(); S.zoom = HOME.zoom; S.orbit = null; kick(); });

  function group(attr, key) {
    root.querySelectorAll("[" + attr + "]").forEach(function (btn) {
      btn.addEventListener("click", function () { S[key] = +btn.getAttribute(attr); root.querySelectorAll("[" + attr + "]").forEach(function (x) { x.classList.toggle("on", x === btn); }); kick(); });
    });
  }
  group("data-method", "method"); group("data-ntheme", "theme");
  root.querySelectorAll("[data-view]").forEach(function (btn) {
    btn.addEventListener("click", function () { var v = btn.getAttribute("data-view").split(","); S.ctr = [+v[0], +v[1]]; S.zoom = +v[2]; S.orbit = null; if (v.length > 3) { var mb = root.querySelector('[data-method="' + v[3] + '"]'); if (mb) mb.click(); } kick(); });
  });
  var lt = root.querySelector("[data-lines]");
  if (lt) lt.addEventListener("click", function () { S.lines = S.lines ? 0 : 1; lt.classList.toggle("on", !!S.lines); kick(); });
  var acts = { zin: function () { zoomAt(S.ctr, .5); }, zout: function () { zoomAt(S.ctr, 2); }, reset: function () { S.ctr = HOME.ctr.slice(); S.zoom = HOME.zoom; S.orbit = null; kick(); }, clear: function () { S.orbit = null; kick(); } };
  root.querySelectorAll("[data-nact]").forEach(function (btn) { btn.addEventListener("click", function () { acts[btn.getAttribute("data-nact")](); }); });
  window.addEventListener("resize", kick);
  new IntersectionObserver(function (es) { if (es[0].isIntersecting) kick(); }).observe(root);
})();
