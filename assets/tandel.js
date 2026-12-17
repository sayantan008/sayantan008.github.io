// Tandelbrot explorer (WebGL). The family T(z) = (e^{ρ(α−1)z} − 1)/(α e^{ρ(α−1)z} − 1), ρ = 1/8,
// from Astorg–Benini–Fagella; arXiv:2612.18057. Fixed point 0 with multiplier ρ, asymptotic values 1 and 1/α.
// Parameter plane: α is outside the Tandelbrot set when the orbit of 1/α falls into 0.
// Left panel: scroll / pinch to zoom, drag to pan, hover to preview, click to choose α.
// Right panel: the dynamical plane of the chosen map; scroll to zoom, drag to pan, click for an orbit.
(function () {
  var root = document.querySelector("[data-tandel]");
  if (!root) return;
  var pc = root.querySelector(".tb-p"), jc = root.querySelector(".tb-j"), oc = root.querySelector(".tb-o");
  var outA = root.querySelector(".tb-a"), outK = root.querySelector(".tb-k"), outZ = root.querySelector(".tb-z"), outPZ = root.querySelector(".tb-pz");
  var RHO = 0.125;

  var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var COMMON = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 ctr;uniform float zoom;uniform float maxit;uniform int theme;uniform vec2 al;uniform vec2 hov;" +
    "vec2 cmul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}" +
    "vec2 cdiv(vec2 a,vec2 b){return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/dot(b,b);}" +
    "vec2 cexp(vec2 z){float e=exp(clamp(z.x,-60.,60.));return e*vec2(cos(z.y),sin(z.y));}" +
    // one step of T_alpha
    "vec2 T(vec2 z,vec2 a){vec2 e=cmul(" + RHO.toFixed(4) + "*(a-vec2(1.,0.)),z);" +
    "if(e.x>40.)return cdiv(vec2(1.,0.),a);if(e.x<-40.)return vec2(1.,0.);vec2 w=cexp(e);return cdiv(w-vec2(1.,0.),cmul(a,w)-vec2(1.,0.));}" +
    "vec3 cosp(float t,vec3 a,vec3 b,vec3 d){return a+b*cos(6.28318*(t+d));}" +
    "vec3 cyc(float u){" +
    "if(theme==1)return cosp(u,vec3(.5,.42,.55),vec3(.45,.4,.4),vec3(.85,.2,.55));" +
    "if(theme==2)return cosp(u,vec3(.45,.6,.75),vec3(.35,.35,.3),vec3(.55,.6,.65));" +
    "if(theme==3)return cosp(u,vec3(.5),vec3(.5),vec3(0.,.33,.67));" +
    "return cosp(u,vec3(.55,.28,.14),vec3(.45,.27,.14),vec3(0.,.08,.18));}" +
    "vec3 inner(float r){if(theme==1)return vec3(.03,.015,.06)+vec3(.1,.04,.14)*r;if(theme==2)return vec3(.02,.04,.08)+vec3(.05,.1,.16)*r;if(theme==3)return vec3(.012)+vec3(.06)*r;return vec3(.05,.015,.01)+vec3(.13,.04,.02)*r;}" +
    // iterate from z; returns colour. Points falling into 0 get a smooth count and a stripe texture.
    "vec3 paint(vec2 z,vec2 a){float n=0.,st=0.,pst=0.;bool hit=false;vec2 zp=z;" +
    "for(int i=0;i<2000;i++){if(float(i)>=maxit)break;zp=z;z=T(z,a);pst=st;st+=.5+.5*sin(4.*atan(z.y,z.x+1e-30));if(dot(z,z)<1e-8){hit=true;break;}n+=1.;}" +
    "if(!hit){float r=.5+.5*cos(atan(z.y,z.x)*3.+length(z-zp)*8.);return inner(r);}" +
    "float f=clamp(log(length(z)/1e-4)/log(" + RHO.toFixed(4) + "),0.,1.);float sn=n+1.-f;" +
    "float s2=mix(st/(n+1.),pst/max(n,1.),f);" +
    "float u=log(1.+sn)*.5+.03*sn;vec3 col=cyc(u)*(.55+.6*s2);" +
    "float fade=pow(clamp((log(1.+sn)-.6)/2.6,0.,1.),1.35);return mix(vec3(.01,.01,.022),col,.06+.94*fade);}";
  var FS_P = COMMON +
    "void main(){vec2 a=ctr+(uv-.5)*vec2(res.x/res.y,1.)*zoom;vec2 z0=cdiv(vec2(1.,0.),a);vec3 col=paint(z0,a);" +
    "float px=res.y/zoom;float d=length(a-al)*px;col=mix(col,vec3(1.,.95,.8),smoothstep(6.,4.5,d)-smoothstep(3.,1.5,d));" +
    "float h=length(a-hov)*px;col=mix(col,vec3(1.),.6*(smoothstep(5.,4.,h)-smoothstep(3.5,2.5,h)));" +
    "gl_FragColor=vec4(col,1.);}";
  var FS_J = COMMON +
    "void main(){vec2 z=ctr+(uv-.5)*vec2(res.x/res.y,1.)*zoom;gl_FragColor=vec4(paint(z,al),1.);}";

  function setup(cv, fs) {
    var gl = cv.getContext("webgl", { antialias: false, preserveDrawingBuffer: true });
    if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ["res", "ctr", "zoom", "maxit", "theme", "al", "hov"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    return { gl: gl, pr: pr, cv: cv, U: U };
  }
  var P = setup(pc, FS_P), J = setup(jc, FS_J);
  if (!P || !J) { root.classList.add("nogl"); return; }

  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var PH = { ctr: [-0.0108, 0], zoom: 0.046 }, JH = { ctr: [-40, 0], zoom: 140 };
  var S = { a: [-0.020788, 0.00826], chosen: [-0.020788, 0.00826], hov: [9, 9], theme: 0, orbit: null,
            p: { ctr: PH.ctr.slice(), zoom: PH.zoom }, j: { ctr: JH.ctr.slice(), zoom: JH.zoom } };

  function fit(cv) { var r = cv.getBoundingClientRect(), w = Math.round(r.width * DPR), h = Math.round(r.height * DPR); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return r; }
  function itP() { return Math.round(Math.min(2000, 160 + 70 * Math.max(0, Math.log2(PH.zoom / S.p.zoom)))); }
  function itJ() { return Math.round(Math.min(2000, 220 + 60 * Math.max(0, Math.log2(JH.zoom / S.j.zoom)))); }
  function render(o, view, it) {
    fit(o.cv); var g = o.gl; g.viewport(0, 0, o.cv.width, o.cv.height); g.useProgram(o.pr);
    g.uniform2f(o.U.res, o.cv.width, o.cv.height); g.uniform2f(o.U.ctr, view.ctr[0], view.ctr[1]); g.uniform1f(o.U.zoom, view.zoom);
    g.uniform1f(o.U.maxit, it); g.uniform1i(o.U.theme, S.theme); g.uniform2f(o.U.al, S.a[0], S.a[1]); g.uniform2f(o.U.hov, S.hov[0], S.hov[1]);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  }

  // same map in JavaScript, for the orbit overlay and the in/out label
  function T(z, a) {
    var ex = RHO * ((a[0] - 1) * z[0] - a[1] * z[1]), ey = RHO * ((a[0] - 1) * z[1] + a[1] * z[0]);
    if (ex > 40) { var d = a[0] * a[0] + a[1] * a[1]; return [a[0] / d, -a[1] / d]; }
    if (ex < -40) return [1, 0];
    var m = Math.exp(ex), wx = m * Math.cos(ey), wy = m * Math.sin(ey);
    var nx = wx - 1, ny = wy, dx = a[0] * wx - a[1] * wy - 1, dy = a[0] * wy + a[1] * wx, dd = dx * dx + dy * dy;
    return [(nx * dx + ny * dy) / dd, (ny * dx - nx * dy) / dd];
  }
  function inT(a) { var d = a[0] * a[0] + a[1] * a[1], z = [a[0] / d, -a[1] / d]; for (var i = 0; i < 3000; i++) { z = T(z, a); if (!isFinite(z[0])) return true; if (z[0] * z[0] + z[1] * z[1] < 1e-10) return false; } return true; }
  function fmt(v) { var p = v[0].toFixed(6), q = Math.abs(v[1]).toFixed(6); return p + (v[1] < 0 ? " − " : " + ") + q + "i"; }
  function zf(h, z) { var f = h / z; return "×" + (f < 10 ? f.toFixed(1) : Math.round(f).toLocaleString()); }

  function toPlane(cv, view, e) { var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = .5 - (e.clientY - r.top) / r.height; return [view.ctr[0] + x * (r.width / r.height) * view.zoom, view.ctr[1] + y * view.zoom]; }
  function toScreen(p) { var r = jc.getBoundingClientRect(), v = S.j; return [((p[0] - v.ctr[0]) / ((r.width / r.height) * v.zoom) + .5) * r.width, (.5 - (p[1] - v.ctr[1]) / v.zoom) * r.height]; }

  var lastK = null;
  function draw() {
    render(P, S.p, itP()); render(J, S.j, itJ());
    outA.textContent = fmt(S.a); outZ.textContent = zf(JH.zoom, S.j.zoom); if (outPZ) outPZ.textContent = zf(PH.zoom, S.p.zoom);
    var k = inT(S.a); if (k !== lastK) { lastK = k; outK.textContent = k ? "α in the Tandelbrot set" : "1/α falls into 0"; outK.className = "ex-k " + (k ? "yes" : "no"); }
    var r = fit(oc), ctx = oc.getContext("2d"); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
    if (!S.orbit) return;
    var z = S.orbit.slice(), pts = [z.slice()];
    for (var i = 0; i < 60; i++) { z = T(z, S.a); if (!isFinite(z[0])) break; pts.push(z.slice()); if (z[0] * z[0] + z[1] * z[1] < 1e-10) break; }
    ctx.lineWidth = 1.2; ctx.lineJoin = "round";
    for (var j = 1; j < pts.length; j++) {
      var a = toScreen(pts[j - 1]), b = toScreen(pts[j]), f = 1 - j / (pts.length + 4);
      ctx.strokeStyle = "rgba(241,217,160," + (0.15 + 0.75 * f) + ")"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    pts.forEach(function (p, j) { var q = toScreen(p); ctx.fillStyle = j === 0 ? "#fff" : "rgba(241,217,160," + (0.3 + 0.7 * (1 - j / pts.length)) + ")"; ctx.beginPath(); ctx.arc(q[0], q[1], j === 0 ? 4 : 2.2, 0, 7); ctx.fill(); });
  }
  var pending = false, visible = false;
  function kick() { if (!pending && visible) { pending = true; requestAnimationFrame(function () { pending = false; draw(); }); } }

  function zoomAt(view, p, f, lo, hi) { var nz = Math.min(hi, Math.max(lo, view.zoom * f)); f = nz / view.zoom; view.ctr = [p[0] + (view.ctr[0] - p[0]) * f, p[1] + (view.ctr[1] - p[1]) * f]; view.zoom = nz; kick(); }
  var LIM = { p: [2e-8, 0.2], j: [1e-3, 400] };

  // pan, pinch, wheel and click on either canvas
  function wire(cv, key, onClick, onHover) {
    var view = function () { return S[key]; };
    cv.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(view(), toPlane(cv, view(), e), Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0022)), LIM[key][0], LIM[key][1]); }, { passive: false });
    var drag = null, ptr = {};
    cv.addEventListener("pointerdown", function (e) {
      cv.setPointerCapture(e.pointerId); ptr[e.pointerId] = [e.clientX, e.clientY];
      drag = { x: e.clientX, y: e.clientY, ctr: view().ctr.slice(), moved: false, pinch: null };
      var ids = Object.keys(ptr); if (ids.length === 2) { var a = ptr[ids[0]], b = ptr[ids[1]]; drag.pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), zoom: view().zoom }; }
    });
    cv.addEventListener("pointermove", function (e) {
      if (!drag) { if (onHover && e.pointerType === "mouse") onHover(toPlane(cv, view(), e)); return; }
      if (!ptr[e.pointerId]) return; ptr[e.pointerId] = [e.clientX, e.clientY];
      var ids = Object.keys(ptr), r = cv.getBoundingClientRect();
      if (ids.length === 2 && drag.pinch) { var a = ptr[ids[0]], b = ptr[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomAt(view(), toPlane(cv, view(), { clientX: (a[0] + b[0]) / 2, clientY: (a[1] + b[1]) / 2 }), (drag.pinch.zoom * drag.pinch.d / d) / view().zoom, LIM[key][0], LIM[key][1]); drag.moved = true; return; }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
      if (drag.moved) { view().ctr = [drag.ctr[0] - dx / r.height * view().zoom, drag.ctr[1] + dy / r.height * view().zoom]; cv.classList.add("grabbing"); kick(); }
    });
    function up(e) { delete ptr[e.pointerId]; cv.classList.remove("grabbing"); if (drag && !drag.moved && e.type === "pointerup") onClick(toPlane(cv, view(), e)); if (!Object.keys(ptr).length) drag = null; }
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  }
  wire(pc, "p", function (a) { S.a = a; S.chosen = a.slice(); S.hov = [9, 9]; S.orbit = null; kick(); },
    function (a) { S.hov = a; S.a = a; kick(); });
  pc.addEventListener("pointerleave", function () { S.hov = [9, 9]; S.a = S.chosen.slice(); kick(); });
  pc.addEventListener("dblclick", function () { S.p = { ctr: PH.ctr.slice(), zoom: PH.zoom }; kick(); });
  wire(jc, "j", function (z) { S.orbit = z; kick(); });
  jc.addEventListener("dblclick", function () { S.j = { ctr: JH.ctr.slice(), zoom: JH.zoom }; S.orbit = null; kick(); });

  root.querySelectorAll("[data-tv]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-tv").split(",").map(Number);
      S.p = { ctr: [v[0], v[1]], zoom: v[2] }; if (v.length > 4) { S.a = [v[3], v[4]]; S.chosen = S.a.slice(); }
      S.j = { ctr: JH.ctr.slice(), zoom: JH.zoom }; S.orbit = null; kick();
    });
  });
  root.querySelectorAll("[data-ttheme]").forEach(function (b) {
    b.addEventListener("click", function () { S.theme = +b.getAttribute("data-ttheme"); root.querySelectorAll("[data-ttheme]").forEach(function (x) { x.classList.toggle("on", x === b); }); kick(); });
  });
  var acts = {
    pin: function () { zoomAt(S.p, S.p.ctr, .5, LIM.p[0], LIM.p[1]); }, pout: function () { zoomAt(S.p, S.p.ctr, 2, LIM.p[0], LIM.p[1]); },
    preset: function () { S.p = { ctr: PH.ctr.slice(), zoom: PH.zoom }; kick(); },
    zin: function () { zoomAt(S.j, S.j.ctr, .5, LIM.j[0], LIM.j[1]); }, zout: function () { zoomAt(S.j, S.j.ctr, 2, LIM.j[0], LIM.j[1]); },
    reset: function () { S.j = { ctr: JH.ctr.slice(), zoom: JH.zoom }; S.orbit = null; kick(); }, clear: function () { S.orbit = null; kick(); }
  };
  root.querySelectorAll("[data-tact]").forEach(function (b) { b.addEventListener("click", function () { acts[b.getAttribute("data-tact")](); }); });
  window.addEventListener("resize", kick);
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }).observe(root);
  window.TANDEL_STATE = S; // for testing
})();
