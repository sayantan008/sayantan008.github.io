// Interactive Mandelbrot / Julia explorer (WebGL)
// Mandelbrot: hover to preview c, click or drag to choose it.
// Julia: scroll or pinch-zoom toward the pointer, drag to pan, click a point to draw its orbit, double-click to reset.
(function () {
  var root = document.querySelector("[data-explorer]");
  if (!root) return;
  var mc = root.querySelector(".ex-m"), jc = root.querySelector(".ex-j"), oc = root.querySelector(".ex-o");
  var outC = root.querySelector(".ex-c"), outK = root.querySelector(".ex-k"), outZ = root.querySelector(".ex-z");

  var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  // Palettes: 0 Gold, 1 Fire, 2 Aurora (smooth ramps) and 3 Ember Rosary, 4 Nested Flowers, 5 Jewel, 6 Ice (cyclic, banded, with stripe texture like the zoom videos)
  var PAL =
    "uniform int theme;" +
    "vec3 ramp(float t,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,vec3 f){float s=clamp(t,0.,1.)*5.;" +
    "if(s<1.)return mix(a,b,s);if(s<2.)return mix(b,c,s-1.);if(s<3.)return mix(c,d,s-2.);if(s<4.)return mix(d,e,s-3.);return mix(e,f,s-4.);}" +
    "vec3 cosp(float t,vec3 a,vec3 b,vec3 c,vec3 d){return a+b*cos(6.28318*(c*t+d));}" +
    "vec3 pal(float t){" +
    "if(theme==1)return ramp(t,vec3(.03,.01,.01),vec3(.25,.03,.02),vec3(.6,.12,.03),vec3(.9,.38,.08),vec3(1.,.72,.3),vec3(1.,.95,.8));" +
    "if(theme==2)return ramp(t,vec3(.02,.01,.05),vec3(.18,.04,.3),vec3(.6,.1,.55),vec3(.15,.6,.5),vec3(.5,.95,.6),vec3(.92,1.,.95));" +
    "return ramp(t,vec3(.016,.031,.086),vec3(.055,.133,.29),vec3(.118,.353,.549),vec3(.353,.667,.745),vec3(.902,.784,.51),vec3(1.,.96,.86));}" +
    "vec3 cyc(float u){" +
    "if(theme==3)return cosp(u,vec3(.55,.28,.14),vec3(.45,.27,.14),vec3(1.,1.,1.),vec3(0.,.08,.18));" +
    "if(theme==4)return cosp(u,vec3(.5,.42,.55),vec3(.45,.4,.4),vec3(1.,1.,1.),vec3(.85,.2,.55));" +
    "if(theme==5)return cosp(u,vec3(.5),vec3(.5),vec3(1.,1.,1.),vec3(0.,.33,.67));" +
    "return cosp(u,vec3(.45,.6,.75),vec3(.35,.35,.3),vec3(1.,1.,1.),vec3(.55,.6,.65));}" +
    "vec3 escCol(float sn,float st,float mx){" +
    "if(theme<3){float t=log(1.+sn)/log(1.+min(mx,60.));return pal(pow(clamp(t,0.,1.),1.6));}" +
    "float u=log(1.+sn)*.55;vec3 col=cyc(u);col*=.55+.6*st;" +
    "float fade=pow(clamp((log(1.+sn)-.5)/2.3,0.,1.),1.4);return mix(vec3(.01,.01,.02),col,fade);}" +
    "vec3 inner(float r){if(theme==1||theme==3)return vec3(.05,.015,.01)+vec3(.12,.03,.02)*r;if(theme==2||theme==4)return vec3(.03,.015,.06)+vec3(.08,.03,.12)*r;if(theme==5)return vec3(.01)+vec3(.05)*r;return vec3(.04,.063,.157)+vec3(.07,.12,.235)*r;}";
  var FS_J = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 c;uniform vec2 ctr;uniform float zoom;uniform float maxit;" + PAL +
    "void main(){vec2 z=ctr+(uv-.5)*vec2(res.x/res.y,1.)*zoom;float n=0.;bool esc=false;float st=0.,pst=0.;" +
    "for(int i=0;i<1500;i++){if(float(i)>=maxit)break;z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c;pst=st;st+=.5+.5*sin(5.*atan(z.y,z.x));if(dot(z,z)>1e4){esc=true;break;}n+=1.;}" +
    "if(!esc){gl_FragColor=vec4(inner(clamp(length(z),0.,1.5)/1.5),1.);return;}" +
    "float fr=1.+log2(log(1e4)/log(length(z)));fr=clamp(fr,0.,1.);float a1=st/(n+1.),a0=pst/max(n,1.);float s2=mix(a0,a1,fr);" +
    "float sn=n+1.-log2(log(length(z)));gl_FragColor=vec4(escCol(sn,s2,maxit),1.);}";
  var FS_M = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 c;uniform vec2 hov;uniform float scale;" + PAL +
    "void main(){vec2 k=vec2(-.65,0.)+(uv-.5)*vec2(res.x/res.y,1.)*scale;vec2 z=vec2(0.);float n=0.;bool esc=false;float st=0.,pst=0.;" +
    "for(int i=0;i<300;i++){z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+k;pst=st;st+=.5+.5*sin(5.*atan(z.y,z.x));if(dot(z,z)>1e4){esc=true;break;}n+=1.;}" +
    "vec3 col;if(esc){float fr=clamp(1.+log2(log(1e4)/log(length(z))),0.,1.);float s2=mix(pst/max(n,1.),st/(n+1.),fr);" +
    "col=escCol(n+1.-log2(log(length(z))),s2,60.)*.95;}else col=inner(0.);" +
    "float px=res.y/scale;float d=length(k-c)*px;col=mix(col,vec3(1.,.95,.8),smoothstep(6.,4.5,d)-smoothstep(3.,1.5,d));" +
    "float h=length(k-hov)*px;col=mix(col,vec3(1.),.6*(smoothstep(5.,4.,h)-smoothstep(3.5,2.5,h)));" +
    "gl_FragColor=vec4(col,1.);}";

  function setup(cv, fs) {
    var gl = cv.getContext("webgl", { antialias: false });
    if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ["res", "c", "ctr", "zoom", "maxit", "hov", "scale", "theme"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    return { gl: gl, pr: pr, cv: cv, U: U };
  }
  var J = setup(jc, FS_J), M = setup(mc, FS_M);
  if (!J || !M) { root.classList.add("nogl"); return; }

  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var S = { c: [-0.7269, 0.1889], target: [-0.7269, 0.1889], chosen: [-0.7269, 0.1889], hov: [9, 9],
            ctr: [0, 0], zoom: 3, theme: 3, auto: true, orbit: null, dirty: true };
  var t0 = performance.now();

  function fit(o) {
    var r = o.cv.getBoundingClientRect(), w = Math.round(r.width * DPR), h = Math.round(r.height * DPR);
    if (o.cv.width !== w || o.cv.height !== h) { o.cv.width = w; o.cv.height = h; }
    return r;
  }
  function mScale() { var r = mc.getBoundingClientRect(); return Math.max(2.7, 3.2 / (r.width / r.height)); }
  function maxit() { return Math.min(1500, Math.round(120 + 90 * Math.max(0, Math.log2(3 / S.zoom)))); }

  function draw() {
    fit(M); var g = M.gl; g.viewport(0, 0, mc.width, mc.height); g.useProgram(M.pr);
    g.uniform2f(M.U.res, mc.width, mc.height); g.uniform2f(M.U.c, S.c[0], S.c[1]); g.uniform2f(M.U.hov, S.hov[0], S.hov[1]);
    g.uniform1f(M.U.scale, mScale()); g.uniform1i(M.U.theme, S.theme); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    fit(J); g = J.gl; g.viewport(0, 0, jc.width, jc.height); g.useProgram(J.pr);
    g.uniform2f(J.U.res, jc.width, jc.height); g.uniform2f(J.U.c, S.c[0], S.c[1]); g.uniform2f(J.U.ctr, S.ctr[0], S.ctr[1]);
    g.uniform1f(J.U.zoom, S.zoom); g.uniform1f(J.U.maxit, maxit()); g.uniform1i(J.U.theme, S.theme); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    drawOrbit(); label();
  }

  // ----- helpers between screen and plane
  function jToPlane(e) {
    var r = jc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = .5 - (e.clientY - r.top) / r.height;
    return [S.ctr[0] + x * (r.width / r.height) * S.zoom, S.ctr[1] + y * S.zoom];
  }
  function planeToJ(p) {
    var r = jc.getBoundingClientRect();
    return [((p[0] - S.ctr[0]) / ((r.width / r.height) * S.zoom) + .5) * r.width, (.5 - (p[1] - S.ctr[1]) / S.zoom) * r.height];
  }
  function mToPlane(e) {
    var r = mc.getBoundingClientRect(), s = mScale(), x = (e.clientX - r.left) / r.width - .5, y = .5 - (e.clientY - r.top) / r.height;
    return [-0.65 + x * (r.width / r.height) * s, y * s];
  }
  function inM(c) { var x = 0, y = 0; for (var i = 0; i < 600; i++) { var t = x * x - y * y + c[0]; y = 2 * x * y + c[1]; x = t; if (x * x + y * y > 4) return false; } return true; }
  function fmt(v) { return v[0].toFixed(4) + (v[1] < 0 ? " − " : " + ") + Math.abs(v[1]).toFixed(4) + "i"; }
  var lastK = null;
  function label() {
    outC.textContent = fmt(S.c);
    if (outZ) outZ.textContent = "×" + (3 / S.zoom < 10 ? (3 / S.zoom).toFixed(1) : Math.round(3 / S.zoom).toLocaleString());
    if (outK) { var k = inM(S.c); if (k !== lastK) { lastK = k; outK.textContent = k ? "connected · c in M" : "Cantor dust · c not in M"; outK.className = "ex-k " + (k ? "yes" : "no"); } }
  }

  // ----- orbit overlay
  function drawOrbit() {
    var r = fit({ cv: oc }), ctx = oc.getContext("2d");
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
    if (!S.orbit) return;
    var z = S.orbit.slice(), pts = [z.slice()];
    for (var i = 0; i < 120; i++) { var t = z[0] * z[0] - z[1] * z[1] + S.c[0]; z[1] = 2 * z[0] * z[1] + S.c[1]; z[0] = t; if (z[0] * z[0] + z[1] * z[1] > 1e4) break; pts.push(z.slice()); }
    ctx.lineWidth = 1.2; ctx.lineJoin = "round";
    for (var j = 1; j < pts.length; j++) {
      var a = planeToJ(pts[j - 1]), b = planeToJ(pts[j]), f = 1 - j / (pts.length + 4);
      ctx.strokeStyle = "rgba(241,217,160," + (0.15 + 0.75 * f) + ")";
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    pts.forEach(function (p, j) {
      var q = planeToJ(p); ctx.fillStyle = j === 0 ? "#fff" : "rgba(241,217,160," + (0.3 + 0.7 * (1 - j / pts.length)) + ")";
      ctx.beginPath(); ctx.arc(q[0], q[1], j === 0 ? 4 : 2.2, 0, 7); ctx.fill();
    });
  }

  // ----- animation loop (runs only while visible)
  var visible = false, running = false;
  function frame(now) {
    if (S.auto) {
      var th = (now - t0) / 11000 * 2 * Math.PI + 2.2, r = 0.99, mr = r * Math.cos(th), mi = r * Math.sin(th);
      S.target = [mr / 2 - (mr * mr - mi * mi) / 4, mi / 2 - mr * mi / 2];
    }
    var dx = S.target[0] - S.c[0], dy = S.target[1] - S.c[1];
    if (Math.abs(dx) + Math.abs(dy) > 1e-7 || S.dirty) {
      S.c[0] += dx * 0.2; S.c[1] += dy * 0.2; S.dirty = false; draw();
    }
    if (visible) requestAnimationFrame(frame); else running = false;
  }
  function kick() { S.dirty = true; if (visible && !running) { running = true; requestAnimationFrame(frame); } }

  // ----- Mandelbrot: hover previews, click/drag chooses, leaving restores the chosen c
  var mDown = false;
  mc.addEventListener("pointermove", function (e) {
    var p = mToPlane(e); S.hov = p; S.auto = false;
    S.target = p; if (mDown) S.chosen = p.slice(); kick();
  });
  mc.addEventListener("pointerdown", function (e) { mDown = true; mc.setPointerCapture(e.pointerId); var p = mToPlane(e); S.auto = false; S.chosen = p.slice(); S.target = p; kick(); });
  mc.addEventListener("pointerup", function () { mDown = false; });
  mc.addEventListener("pointerleave", function () { if (!mDown) { S.hov = [9, 9]; if (!S.auto) S.target = S.chosen.slice(); kick(); } });

  // ----- Julia: zoom toward pointer, drag to pan, click for orbit
  function zoomAt(p, f) {
    var nz = Math.min(4, Math.max(2e-5, S.zoom * f)); f = nz / S.zoom;
    S.ctr = [p[0] + (S.ctr[0] - p[0]) * f, p[1] + (S.ctr[1] - p[1]) * f]; S.zoom = nz; kick();
  }
  jc.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(jToPlane(e), Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0022))); }, { passive: false });
  var drag = null, pointers = {};
  jc.addEventListener("pointerdown", function (e) {
    jc.setPointerCapture(e.pointerId); pointers[e.pointerId] = [e.clientX, e.clientY];
    drag = { x: e.clientX, y: e.clientY, ctr: S.ctr.slice(), moved: false, pinch: null };
    var ids = Object.keys(pointers);
    if (ids.length === 2) { var a = pointers[ids[0]], b = pointers[ids[1]]; drag.pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), zoom: S.zoom }; }
  });
  jc.addEventListener("pointermove", function (e) {
    if (!drag || !pointers[e.pointerId]) return;
    pointers[e.pointerId] = [e.clientX, e.clientY];
    var ids = Object.keys(pointers), r = jc.getBoundingClientRect();
    if (ids.length === 2 && drag.pinch) {
      var a = pointers[ids[0]], b = pointers[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      var mid = jToPlane({ clientX: (a[0] + b[0]) / 2, clientY: (a[1] + b[1]) / 2 });
      zoomAt(mid, (drag.pinch.zoom * drag.pinch.d / d) / S.zoom); drag.moved = true; return;
    }
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    if (drag.moved) { S.ctr = [drag.ctr[0] - dx / r.height * S.zoom, drag.ctr[1] + dy / r.height * S.zoom]; jc.classList.add("grabbing"); kick(); }
  });
  function up(e) {
    delete pointers[e.pointerId]; jc.classList.remove("grabbing");
    if (drag && !drag.moved && e.type === "pointerup") { S.orbit = jToPlane(e); kick(); }
    if (!Object.keys(pointers).length) drag = null;
  }
  jc.addEventListener("pointerup", up); jc.addEventListener("pointercancel", up);
  jc.addEventListener("dblclick", function () { S.ctr = [0, 0]; S.zoom = 3; S.orbit = null; kick(); });

  // ----- controls
  root.querySelectorAll("[data-c]").forEach(function (b) {
    b.addEventListener("click", function () { var v = b.getAttribute("data-c").split(","); S.target = [+v[0], +v[1]]; S.chosen = S.target.slice(); S.auto = false; S.ctr = [0, 0]; S.zoom = 3; S.orbit = null; kick(); });
  });
  root.querySelectorAll("[data-theme]").forEach(function (b) {
    b.addEventListener("click", function () {
      S.theme = +b.getAttribute("data-theme"); root.setAttribute("data-t", S.theme);
      root.querySelectorAll("[data-theme]").forEach(function (x) { x.classList.toggle("on", x === b); }); kick();
    });
  });
  var act = { "zin": function () { zoomAt(S.ctr, 0.5); }, "zout": function () { zoomAt(S.ctr, 2); },
    "reset": function () { S.ctr = [0, 0]; S.zoom = 3; S.orbit = null; kick(); },
    "drift": function () { S.auto = true; t0 = performance.now(); S.orbit = null; kick(); },
    "clear": function () { S.orbit = null; kick(); } };
  root.querySelectorAll("[data-act]").forEach(function (b) { b.addEventListener("click", function () { act[b.getAttribute("data-act")](); }); });
  window.addEventListener("resize", kick);

  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }).observe(root);
})();
