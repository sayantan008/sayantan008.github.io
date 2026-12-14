// Interactive Julia / Mandelbrot explorer (WebGL). Move or drag over the parameter plane to choose c.
(function () {
  var root = document.querySelector("[data-explorer]");
  if (!root) return;
  var mc = root.querySelector(".ex-m"), jc = root.querySelector(".ex-j"), out = root.querySelector(".ex-c");

  var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var PAL = "vec3 pal(float t){t=clamp(t,0.,1.);" +
    "vec3 a=vec3(.016,.031,.086),b=vec3(.055,.133,.29),c=vec3(.118,.353,.549),d=vec3(.353,.667,.745),e=vec3(.902,.784,.51),f=vec3(1.,.96,.86);" +
    "float s=t*5.;if(s<1.)return mix(a,b,s);if(s<2.)return mix(b,c,s-1.);if(s<3.)return mix(c,d,s-2.);if(s<4.)return mix(d,e,s-3.);return mix(e,f,s-4.);}";
  var FS_J = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 c;uniform float zoom;" + PAL +
    "void main(){vec2 q=(uv-.5)*vec2(res.x/res.y,1.)*zoom;vec2 z=q;float n=0.;bool esc=false;" +
    "for(int i=0;i<300;i++){z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c;if(dot(z,z)>64.){esc=true;break;}n+=1.;}" +
    "if(!esc){float r=clamp(length(z),0.,1.5)/1.5;gl_FragColor=vec4(vec3(.04,.063,.157)+vec3(.07,.12,.235)*r,1.);return;}" +
    "float sn=n+1.-log2(log(length(z)));gl_FragColor=vec4(pal(pow(clamp(sn/22.,0.,1.),.8)),1.);}";
  var FS_M = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 c;" + PAL +
    "void main(){vec2 k=vec2(-.65,0.)+(uv-.5)*vec2(res.x/res.y,1.)*2.6;vec2 z=vec2(0.);float n=0.;bool esc=false;" +
    "for(int i=0;i<220;i++){z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+k;if(dot(z,z)>64.){esc=true;break;}n+=1.;}" +
    "vec3 col=esc?pal(pow(clamp((n+1.-log2(log(length(z))))/40.,0.,1.),.8))*.9:vec3(.035,.055,.13);" +
    "float d=length((k-c)*res.y/2.6);col=mix(col,vec3(1.,.87,.6),smoothstep(5.,3.5,d)-smoothstep(2.5,1.,d));" +
    "gl_FragColor=vec4(col,1.);}";

  function setup(cv, fs) {
    var gl = cv.getContext("webgl", { antialias: false, preserveDrawingBuffer: false });
    if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr); gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return { gl: gl, pr: pr, cv: cv };
  }
  var J = setup(jc, FS_J), M = setup(mc, FS_M);
  if (!J || !M) { root.classList.add("nogl"); return; }

  var c = [-0.7269, 0.1889], target = c.slice(), zoom = 2.7, dirty = true, auto = true, t0 = performance.now();
  function size(o) {
    var d = Math.min(window.devicePixelRatio || 1, 2), r = o.cv.getBoundingClientRect();
    var w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (o.cv.width !== w || o.cv.height !== h) { o.cv.width = w; o.cv.height = h; }
  }
  function draw(o, extra) {
    size(o); var gl = o.gl; gl.viewport(0, 0, o.cv.width, o.cv.height); gl.useProgram(o.pr);
    gl.uniform2f(gl.getUniformLocation(o.pr, "res"), o.cv.width, o.cv.height);
    gl.uniform2f(gl.getUniformLocation(o.pr, "c"), c[0], c[1]);
    if (extra) extra(gl, o.pr);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  function fmt() { out.textContent = c[0].toFixed(4) + (c[1] < 0 ? " − " : " + ") + Math.abs(c[1]).toFixed(4) + "i"; }
  function frame(now) {
    if (auto) { // drift slowly around the main cardioid until the visitor takes over
      var th = (now - t0) / 9000 * 2 * Math.PI + 2.2, r = 0.99, mr = r * Math.cos(th), mi = r * Math.sin(th);
      target = [mr / 2 - (mr * mr - mi * mi) / 4, mi / 2 - mr * mi / 2];
    }
    var dx = target[0] - c[0], dy = target[1] - c[1];
    if (Math.abs(dx) + Math.abs(dy) > 1e-6 || dirty) {
      c[0] += dx * 0.18; c[1] += dy * 0.18; dirty = false;
      draw(M); draw(J, function (gl, pr) { gl.uniform1f(gl.getUniformLocation(pr, "zoom"), zoom); }); fmt();
    }
    if (visible) requestAnimationFrame(frame); else running = false;
  }
  function pick(e) {
    var r = mc.getBoundingClientRect(), p = e.touches ? e.touches[0] : e;
    var x = (p.clientX - r.left) / r.width - .5, y = .5 - (p.clientY - r.top) / r.height;
    target = [-0.65 + x * (r.width / r.height) * 2.6, y * 2.6]; auto = false;
  }
  mc.addEventListener("pointermove", pick);
  mc.addEventListener("pointerdown", pick);
  mc.addEventListener("touchmove", function (e) { pick(e); e.preventDefault(); }, { passive: false });
  jc.addEventListener("wheel", function (e) { e.preventDefault(); zoom = Math.min(4, Math.max(.4, zoom * Math.exp(e.deltaY * 0.001))); dirty = true; }, { passive: false });
  root.querySelectorAll("[data-c]").forEach(function (b) {
    b.addEventListener("click", function () { var v = b.getAttribute("data-c").split(","); target = [+v[0], +v[1]]; auto = false; });
  });
  var auto_btn = root.querySelector("[data-auto]");
  if (auto_btn) auto_btn.addEventListener("click", function () { auto = true; t0 = performance.now(); });
  window.addEventListener("resize", function () { dirty = true; });

  var visible = false, running = false;
  new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
    if (visible && !running) { running = true; dirty = true; requestAnimationFrame(frame); }
  }).observe(root);
})();
