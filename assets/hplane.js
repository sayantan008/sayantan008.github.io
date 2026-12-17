/* Preview: parameter plane of relaxed Newton for sin z, N_h(z) = z - h tan z. */
(function () {
  "use strict"
  var root = document.querySelector("[data-hplane]"); if (!root) return
  var DPR = Math.min(2, window.devicePixelRatio || 1)
  var FS = "precision highp float;uniform vec2 res;uniform vec2 ctr;uniform float wid;uniform int mode;uniform vec2 hh;" +
    "vec2 cm(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}" +
    "vec2 cd(vec2 a,vec2 b){return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/dot(b,b);}" +
    "vec2 csq(vec2 z){float r=length(z);return vec2(sqrt(max(0.,(r+z.x)/2.)),sign(z.y+1e-30)*sqrt(max(0.,(r-z.x)/2.)));}" +
    "vec2 clg(vec2 z){return vec2(log(length(z)),atan(z.y,z.x));}" +
    "vec2 cacos(vec2 w){vec2 s=csq(vec2(1.,0.)-cm(w,w));vec2 l=clg(w+vec2(-s.y,s.x));return vec2(l.y,-l.x);}" +
    "float chh(float x){return .5*(exp(x)+exp(-x));}float shh(float x){return .5*(exp(x)-exp(-x));}" +
    "vec2 ctan(vec2 z){if(z.y>18.)return vec2(0.,1.);if(z.y<-18.)return vec2(0.,-1.);float d=cos(2.*z.x)+chh(2.*z.y);return vec2(sin(2.*z.x),shh(2.*z.y))/d;}" +
    "vec3 pal(float t){return .5+.5*cos(6.28318*(t+vec3(0.,.12,.27)));}" +
    "vec2 csn(vec2 z){return vec2(sin(z.x)*chh(z.y),cos(z.x)*shh(z.y));}vec2 ccs(vec2 z){return vec2(cos(z.x)*chh(z.y),-sin(z.x)*shh(z.y));}" +
    "void main(){vec2 p=(gl_FragCoord.xy-res/2.)/res.x*wid+ctr;vec2 a=mode==0?p:hh;vec2 z=mode==0?vec2(0.):p;" +
    "float n=0.;bool ok=false;for(int i=0;i<400;i++){if(abs(z.y)>30.)break;vec2 f=csn(z)+a;if(dot(f,f)<1e-12){ok=true;break;}z-=cd(f,ccs(z));n+=1.;}" +
    "vec3 col;if(ok){float k=floor(z.x/3.14159265+.5);float sh=1.-.8*pow(clamp(n/60.,0.,1.),.5);" +
    "col=pal(k*.137+.05)*sh;}else col=vec3(.02,.025,.05);" +
    "gl_FragColor=vec4(col,1.);}"
  function mk(cv, mode) {
    var gl = cv.getContext("webgl", { preserveDrawingBuffer: true }); if (!gl) return null
    var vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"); gl.compileShader(vs)
    var fs = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fs, FS); gl.compileShader(fs)
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(fs))
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); gl.useProgram(pr)
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    var a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    var U = {}; ["res", "ctr", "wid", "mode", "hh"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k) })
    return { gl: gl, U: U, cv: cv, mode: mode }
  }
  var cvs = root.querySelectorAll("canvas"), P = mk(cvs[0], 0), D = mk(cvs[1], 1), rd = root.querySelector(".hp-read")
  var VP = { c: [0, 0], w: 7.5 }, VD = { c: [0, 0], w: 10 }, h = [1.6, 0.35]
  function draw(R, V) {
    if (!R) return; var cv = R.cv, r = cv.getBoundingClientRect(); cv.width = r.width * DPR; cv.height = r.height * DPR
    var gl = R.gl; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(R.U.res, cv.width, cv.height); gl.uniform2f(R.U.ctr, V.c[0], V.c[1]); gl.uniform1f(R.U.wid, V.w); gl.uniform1i(R.U.mode, R.mode); gl.uniform2f(R.U.hh, h[0], h[1]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
  function all() { draw(P, VP); draw(D, VD); rd.innerHTML = "a = " + h[0].toFixed(4) + (h[1] < 0 ? " − " : " + ") + Math.abs(h[1]).toFixed(4) + "i" }
  function at(cv, V, e) { var r = cv.getBoundingClientRect(); return [V.c[0] + ((e.clientX - r.left) / r.width - .5) * V.w, V.c[1] - ((e.clientY - r.top) / r.width - .5 * r.height / r.width) * V.w] }
  cvs[0].addEventListener("click", function (e) { h = at(cvs[0], VP, e); all() })
  ;[[cvs[0], VP], [cvs[1], VD]].forEach(function (q) {
    q[0].addEventListener("wheel", function (e) { e.preventDefault(); var z = at(q[0], q[1], e), f = e.deltaY > 0 ? 1.25 : 0.8; q[1].c = [z[0] + (q[1].c[0] - z[0]) * f, z[1] + (q[1].c[1] - z[1]) * f]; q[1].w *= f; all() }, { passive: false })
  })
  root.querySelectorAll("[data-zm]").forEach(function (b) { b.addEventListener("click", function () { var V = b.dataset.p == "0" ? VP : VD, f = b.dataset.zm == "in" ? 0.6 : b.dataset.zm == "out" ? 1.6 : 0; if (f) V.w *= f; else if (b.dataset.p == "0") { VP.c = [0, 0]; VP.w = 7.5 } else { VD.c = [0, 0]; VD.w = 10 } all() }) })
  root.querySelectorAll("[data-h]").forEach(function (b) { b.addEventListener("click", function () { var g = b.dataset.h.split(","); h = [+g[0], +g[1]]; all() }) })
  window.HPLANE = { set: function (a, b) { h = [a, b]; all() } }
  if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); all() } }, { rootMargin: "200px" }); io.observe(root) } else all()
  window.addEventListener("resize", all)
})()
