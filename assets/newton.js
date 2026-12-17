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
  var FS = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 ctr;uniform float zoom;uniform int method;uniform int theme;uniform float lines;uniform int glossy;" +
    "const float PI=3.14159265359;const float EPS=.04;" +
    "vec2 cmul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}" +
    "vec2 cdiv(vec2 a,vec2 b){return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/(dot(b,b)+1e-30);}" +
    "vec2 ctan(vec2 z){float y2=2.*z.y;if(abs(y2)>40.)return vec2(0.,sign(z.y));float e=exp(y2),ei=1./e;float sh=.5*(e-ei),ch=.5*(e+ei);float d=cos(2.*z.x)+ch;return vec2(sin(2.*z.x),sh)/d;}" +
    "vec2 csin(vec2 z){float e=exp(clamp(z.y,-40.,40.)),ei=1./e;return vec2(sin(z.x)*.5*(e+ei),cos(z.x)*.5*(e-ei));}" +
    "vec2 ccos(vec2 z){float e=exp(clamp(z.y,-40.,40.)),ei=1./e;return vec2(cos(z.x)*.5*(e+ei),-sin(z.x)*.5*(e-ei));}" +
    // 0 Newton, 1 Schroeder, 2 Chebyshev, 3 Halley, 4 Steffensen
    "vec2 step1(vec2 z){if(method==1)return z-.5*csin(2.*z);" +
    "if(method==3)return z-2.*cdiv(csin(2.*z),vec2(3.,0.)+ccos(2.*z));" +
    "if(method==4){vec2 s=csin(z);return z-cdiv(cmul(s,s),csin(z+s)-s);}" +
    "vec2 t=ctan(z);if(method==2){vec2 t2=cmul(t,t);return z-cmul(vec2(1.,0.)-.5*t2,t);}return z-t;}" +
    "vec3 hue(float k){" +
    "if(theme==1){float u=fract(k*.137+.05);return .55+.45*cos(6.2832*(u+vec3(0.,.1,.2)))*vec3(1.,.55,.3);}" +
    "if(theme==2){float u=fract(k*.23);return .5+.45*cos(6.2832*(u+vec3(.85,.2,.55)));}" +
    "float m=mod(k,5.);if(m<.5)return vec3(.16,.47,.83);if(m<1.5)return vec3(.92,.42,.2);if(m<2.5)return vec3(.7,.35,.75);if(m<3.5)return vec3(.95,.78,.25);return vec3(.11,.68,.47);}" +
    "vec3 classic(vec2 z){float n=0.;bool ok=false;float k=0.;float dist=1.;" +
    "for(int i=0;i<300;i++){z=step1(z);if(abs(z.y)>((method==1||method==4)?60.:400.)||z.x!=z.x)break;k=floor(z.x/PI+.5);dist=length(z-vec2(k*PI,0.));if(dist<1e-4){ok=true;break;}n+=1.;}" +
    "vec3 col;if(!ok){col=vec3(.03,.035,.06);}else{float sh=exp(-n*.09);col=hue(k)*(.22+.78*sh);col+=vec3(1.,.95,.85)*.35*pow(sh,6.);}return col;}" +
    // Art Basins: smooth count, root index, stripe average -> a glossy relief, lit from the upper left
    "vec4 orbit(vec2 z){float n=0.,k=0.,d=1.,sa=0.,last=0.;bool ok=false;" +
    "for(int i=0;i<300;i++){z=step1(z);if(abs(z.y)>((method==1||method==4)?60.:400.)||z.x!=z.x)break;k=floor(z.x/PI+.5);vec2 w=z-vec2(k*PI,0.);d=length(w);last=.5+.5*sin(5.*atan(w.y,w.x));if(d<EPS){ok=true;break;}sa+=last;n+=1.;}" +
    "if(!ok)return vec4(n,0.,.5,0.);" +
    "float cc=method==0?-.5493:(method==1?-.2027:(method==4?0.:-.8959));float f=clamp(log((log(d)+cc)/(log(EPS)+cc))/log(3.),0.,1.);float fr=1.-f;" +
    "float s=n+fr;float st=mix(sa/max(n,1.),(sa+last)/(n+1.),fr);return vec4(s,k,st,1.);}" +
    "vec3 palette(float t){vec3 a,b,d;" +
    "if(theme==0){a=vec3(.45,.42,.50);b=vec3(.50,.42,.45);d=vec3(.05,.12,.50);}" +
    "else if(theme==1){a=vec3(.56,.36,.20);b=vec3(.44,.34,.20);d=vec3(.0,.09,.22);}" +
    "else{a=vec3(.42,.40,.44);b=vec3(.40,.36,.40);d=vec3(.55,.70,.92);}return a+b*cos(6.2832*(t+d));}" +
    "float height(vec4 o){return o.x+.18*sin(6.2832*o.x)+.22*o.z;}" +
    "vec3 gloss(vec2 z,float px){vec4 o=orbit(z);if(o.w<.5)return vec3(.015,.02,.045);" +
    "vec4 ox=orbit(z+vec2(px,0.)),oy=orbit(z+vec2(0.,px));float h=height(o);vec2 g=vec2(0.);float edge=0.;" +
    "if(ox.w>.5&&ox.y==o.y)g.x=height(ox)-h;else edge+=.5;if(oy.w>.5&&oy.y==o.y)g.y=height(oy)-h;else edge+=.5;" +
    "g=clamp(g*22.,-6.,6.);g=g/(1.+.45*length(g));vec3 nrm=normalize(vec3(-g,1.));" +
    "vec3 L=normalize(vec3(-.542,.542,.643));vec3 Hv=normalize(L+vec3(0.,0.,1.));float diff=max(dot(nrm,L),0.);float spec=pow(max(dot(nrm,Hv),0.),48.);" +
    "vec3 base=palette(.055*o.x+.05*o.z+.19*o.y+.08);vec3 col=base*(.28+1.05*diff)*(.9+.2*o.z)+vec3(1.,.96,.88)*.6*spec;" +
    "col=mix(col,vec3(1.,.86,.55),.3*smoothstep(8.,26.,o.x));col*=1.-.4*edge;return pow(clamp(col,0.,1.),vec3(.92));}" +
    "void main(){vec2 z0=ctr+(uv-.5)*vec2(res.x/res.y,1.)*zoom;float px=zoom/res.y;" +
    "vec3 col=glossy==1?gloss(z0,px*.75):classic(z0);" +
    "if(lines>.5){col=mix(col,vec3(1.,.93,.7),.55*smoothstep(2.*px,0.,abs(fract(z0.x/PI)-.5)*PI));}" +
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
  var U = {}; ["res", "ctr", "zoom", "method", "theme", "lines", "glossy"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var HOME = { ctr: [0, 0], zoom: 7.5 };
  var S = { ctr: HOME.ctr.slice(), zoom: HOME.zoom, method: 0, theme: 0, lines: 1, glossy: 1, orbit: null };
  var NAMES = ["N(z) = z - \\tan z", "S(z) = z - \\sin z\\cos z", "C(z) = z - \\bigl(1 - \\tfrac{1}{2}\\tan^{2} z\\bigr)\\tan z", "H(z) = z - \\frac{2\\sin 2z}{3 + \\cos 2z}", "T(z) = z - \\frac{\\sin^{2} z}{\\sin(z + \\sin z) - \\sin z}"];

  function fit(c) { var r = c.getBoundingClientRect(), w = Math.round(r.width * DPR), h = Math.round(r.height * DPR); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return r; }
  function toPlane(e) { var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = .5 - (e.clientY - r.top) / r.height; return [S.ctr[0] + x * (r.width / r.height) * S.zoom, S.ctr[1] + y * S.zoom]; }
  function toScreen(p) { var r = cv.getBoundingClientRect(); return [((p[0] - S.ctr[0]) / ((r.width / r.height) * S.zoom) + .5) * r.width, (.5 - (p[1] - S.ctr[1]) / S.zoom) * r.height]; }

  // same maps in JavaScript, for drawing orbits
  function ctan(x, y) { var y2 = 2 * y; if (Math.abs(y2) > 40) return [0, Math.sign(y)]; var ch = Math.cosh(y2), d = Math.cos(2 * x) + ch; return [Math.sin(2 * x) / d, Math.sinh(y2) / d]; }
  function csin(x, y) { return [Math.sin(x) * Math.cosh(y), Math.cos(x) * Math.sinh(y)]; }
  function ccos(x, y) { return [Math.cos(x) * Math.cosh(y), -Math.sin(x) * Math.sinh(y)]; }
  function cmulc(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function cmulr(a, r) { return [a[0] * r, a[1] * r]; }
  function cdivr(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
  function csub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function step(z) {
    var x = z[0], y = z[1];
    if (S.method === 1) { var w = 2 * x, v = 2 * y; return [x - .5 * Math.sin(w) * Math.cosh(v), y - .5 * Math.cos(w) * Math.sinh(v)]; }
    if (S.method === 3) { var s2 = csin(2 * x, 2 * y), c2 = ccos(2 * x, 2 * y); return csub([x, y], cmulr(cdivr(s2, [3 + c2[0], c2[1]]), 2)); }
    if (S.method === 4) { var s = csin(x, y), q = csin(x + s[0], y + s[1]); return csub([x, y], cdivr(cmulc(s, s), [q[0] - s[0], q[1] - s[1]])); }
    var t = ctan(x, y);
    if (S.method === 2) { var t2 = [t[0] * t[0] - t[1] * t[1], 2 * t[0] * t[1]], a = [1 - .5 * t2[0], -.5 * t2[1]]; return [x - (a[0] * t[0] - a[1] * t[1]), y - (a[0] * t[1] + a[1] * t[0])]; }
    return [x - t[0], y - t[1]];
  }

  function draw() {
    fit(cv); gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.ctr, S.ctr[0], S.ctr[1]); gl.uniform1f(U.zoom, S.zoom);
    gl.uniform1i(U.method, S.method); gl.uniform1i(U.theme, S.theme); gl.uniform1f(U.lines, S.lines && S.method !== 4 ? 1 : 0); gl.uniform1i(U.glossy, S.glossy);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    var r = fit(oc), ctx = oc.getContext("2d"); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
    if (window.katex) { try { katex.render(NAMES[S.method], outP, { throwOnError: false }); } catch (e) { outP.textContent = NAMES[S.method]; } } else outP.textContent = NAMES[S.method];
    outZ.textContent = "×" + (7.5 / S.zoom < 10 ? (7.5 / S.zoom).toFixed(1) : Math.round(7.5 / S.zoom).toLocaleString());
    if (!S.orbit) { outR.textContent = "click a point to follow its orbit"; return; }
    var z = S.orbit.slice(), pts = [z.slice()], res = "no root (yet)";
    for (var i = 0; i < 80; i++) {
      z = step(z); if (!isFinite(z[0]) || Math.abs(z[1]) > ((S.method === 1 || S.method === 4) ? 60 : 400)) { res = "escapes to ∞"; break; }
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
  group("data-method", "method"); group("data-ntheme", "theme"); group("data-gloss", "glossy");
  root.querySelectorAll("[data-method]").forEach(function (b) { b.addEventListener("click", function () { root.classList.toggle("nolines", S.method === 4); }); });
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
