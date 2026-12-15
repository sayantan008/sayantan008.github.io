// ===== EDIT THIS ONE LINE to show your email on the website =====
// Put your address between the quotes, for example: const EMAIL = "name@example.com";
// Leave it empty ("") to hide the email everywhere.
const EMAIL = "chakrabortysayantan51@gmail.com";
// Your ORCID iD, e.g. "0000-0002-1825-0097". Leave "" to hide ORCID links.
const ORCID = "0009-0000-8198-925X";
// Your Google Scholar profile link, e.g. "https://scholar.google.com/citations?user=XXXX". Leave "" to hide.
const SCHOLAR = "https://scholar.google.com/citations?user=7BOS5IEAAAAJ&hl=en";
// Visitor counter: make a free account at https://www.goatcounter.com, then put your code here, e.g. "sayantan".
const GOATCOUNTER = "sayantan-math";
// =================================================================

(function () {
  // email links
  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (!EMAIL) { el.setAttribute("data-email-hidden", ""); return; }
    if (el.tagName === "A") el.href = "mailto:" + EMAIL;
    var t = el.querySelector("[data-email-text]");
    if (t) t.textContent = EMAIL;
  });

  // ORCID / Scholar links
  document.querySelectorAll("[data-orcid]").forEach(function (el) {
    if (!ORCID) { el.setAttribute("data-email-hidden", ""); return; }
    el.href = "https://orcid.org/" + ORCID; var t = el.querySelector("[data-orcid-text]"); if (t) t.textContent = ORCID;
  });
  document.querySelectorAll("[data-scholar]").forEach(function (el) {
    if (!SCHOLAR) { el.setAttribute("data-email-hidden", ""); return; } el.href = SCHOLAR;
  });
  // privacy-friendly visitor counter (GoatCounter), only if configured
  if (GOATCOUNTER) { var g = document.createElement("script"); g.async = true; g.src = "https://gc.zgo.at/count.js"; g.setAttribute("data-goatcounter", "https://" + GOATCOUNTER + ".goatcounter.com/count"); document.head.appendChild(g); }

  // nav: solid background after scrolling
  var nav = document.querySelector(".nav");
  function onScroll() { if (nav) nav.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // mobile menu
  var burger = document.querySelector(".burger"), links = document.querySelector(".links");
  if (burger) burger.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });

  // fade-in on scroll
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  // background video: the self-hosted Tandelbrot loop. Smaller file on phones / slow links; reduced motion keeps the still.
  var v = document.querySelector(".hero video"), b = document.querySelector(".vidctl");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches, save = navigator.connection && navigator.connection.saveData;
  if (v && v.dataset.hd) {
    if (calm || save) { if (b) b.style.display = "none"; }
    else {
      // portrait screens (phones, upright iPads) get a portrait cut of the 4K master, so they stay as sharp as desktop
      var portrait = window.innerHeight > window.innerWidth && v.dataset.pt;
      if (portrait) { v.classList.add("pt"); v.poster = v.dataset.ptposter; v.src = v.dataset.pt; } else v.src = v.dataset.hd;
      v.muted = true; v.setAttribute("muted", ""); v.preload = "auto";
      var go = function () { var p = v.play(); if (p && p.catch) p.catch(function () { /* autoplay blocked (e.g. Low Power Mode): poster stays */ if (b) { b.textContent = "▶"; b.setAttribute("aria-label", "Play background video"); } }); };
      v.addEventListener("playing", function () { v.classList.add("on"); if (b) { b.textContent = "❚❚"; b.setAttribute("aria-label", "Pause background video"); } });
      if (document.readyState === "complete") go(); else window.addEventListener("load", go);
      // resume if the tab comes back and the browser had paused it
      document.addEventListener("visibilitychange", function () { if (!document.hidden && v.paused && !v.dataset.user) go(); });
    }
    if (b) b.addEventListener("click", function () {
      if (v.paused) { delete v.dataset.user; v.play(); b.textContent = "❚❚"; b.setAttribute("aria-label", "Pause background video"); }
      else { v.dataset.user = "1"; v.pause(); b.textContent = "▶"; b.setAttribute("aria-label", "Play background video"); }
    });
  }

  // reading progress bar
  var bar = document.querySelector(".progress");
  function prog() { if (!bar) return; var h = document.documentElement; var m = h.scrollHeight - h.clientHeight; bar.style.width = (m > 0 ? (h.scrollTop / m) * 100 : 0) + "%"; }
  window.addEventListener("scroll", prog, { passive: true }); prog();

  // live zoom factor for the Tandelbrot video (the source zooms by 2^34.5 over 49 s; the loop starts 2 s in)
  var cv = document.getElementById("cval");
  if (v && cv) {
    var lastTxt = "";
    (function tick() {
      var t = (v.currentTime || 0) + 2, e = 34.5 * Math.min(t, 49) / 49 * Math.LOG10E * Math.LN2, txt;
      if (t > 47) e = e * (49 - t) / 2;   // the last 2 s cross-fade back to the start
      if (e < 3) txt = "zoom ×" + Math.round(Math.pow(10, e)).toLocaleString("en");
      else { var k = Math.floor(e), m = Math.pow(10, e - k); txt = "zoom ×" + m.toFixed(1) + "·10" + String(k).replace(/\d/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); }
      if (txt !== lastTxt) { cv.textContent = txt; lastTxt = txt; }
      setTimeout(function () { requestAnimationFrame(tick); }, 100);
    })();
  }

  // lightbox
  var lb = document.createElement("div"); lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Enlarged figure");
  lb.innerHTML = '<button aria-label="Close">✕</button><img alt=""><p></p>';
  document.body.appendChild(lb);
  function closeLb() { lb.classList.remove("open"); }
  lb.addEventListener("click", function (e) { if (e.target.tagName !== "IMG") closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  document.querySelectorAll("[data-lightbox]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      lb.querySelector("img").src = a.getAttribute("href");
      lb.querySelector("img").alt = (a.getAttribute("data-caption") || "").replace(/\$|\\/g, "");
      lb.querySelector("p").textContent = a.getAttribute("data-caption") || ""; if (window.renderMathInElement) renderMathInElement(lb.querySelector("p"), { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
      lb.classList.add("open");
    });
  });


  // ---------- light / dark toggle (remembered) ----------
  var tb = document.querySelector(".themebtn"), root = document.documentElement;
  function setThemeUI() {
    var lite = root.dataset.theme === "light";
    if (tb) { tb.setAttribute("aria-label", lite ? "Switch to dark mode" : "Switch to light mode"); tb.setAttribute("aria-pressed", lite ? "true" : "false"); }
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", lite ? "#f6f1e6" : "#070b18");
  }
  setThemeUI();
  if (tb) tb.addEventListener("click", function () {
    var next = root.dataset.theme === "light" ? "dark" : "light";
    var flip = function () { root.dataset.theme = next; setThemeUI(); try { localStorage.setItem("theme", next); } catch (e) {} };
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // ink-drop reveal: the new theme spreads out in a circle from the button
      var r = tb.getBoundingClientRect(); root.style.setProperty("--tx", (r.left + r.width / 2) + "px"); root.style.setProperty("--ty", (r.top + r.height / 2) + "px");
      root.classList.add("theme-flip");
      var vt = document.startViewTransition(flip);
      var done = function () { root.classList.remove("theme-flip"); }; vt.finished.then(done, done); setTimeout(done, 1200);
    } else flip();
  });

  // ---------- live fractal behind page headers: each page has its own family, slowly morphing ----------
  (function () {
    var ph = document.querySelector(".phead"), cv = ph && ph.querySelector(".pjulia");
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
    var TAU = 2 * Math.PI;
    // fam: 0 λe^z, 1 λ sin z, 3 λ tan z, 4 Newton sin z, 5 Chebyshev sin z, 8 z²+λ/z³, 9 z^d+c, 10 relaxed Newton z³−1
    var CFG = {
      research:       { fam: 5, g: [1, 2.2],  hue: .08, view: function (t) { return [1.5708 + .4 * Math.sin(t), .2 * Math.cos(t), 1.7]; }, p: function () { return [0, 0, 0, 0]; } },
      publications:   { fam: 3, g: [2.2, 2.2], hue: .55, view: function () { return [.1, 0, 1.7]; }, p: function (t) { return [1 + .22 * Math.cos(t), 1 + .22 * Math.sin(t), 0, 0]; } },
      visualisations: { fam: 1, g: [5, 1],  hue: .0,  view: function () { return [0, 0, 2.8]; }, p: function (t) { return [1 + .12 * Math.cos(t), .12 * Math.sin(t), 0, 0]; } },
      notes:          { fam: 0, g: [4, 1.5],  hue: .62, view: function () { return [1.6, 0, 2.6]; }, p: function (t) { return [.3 + .05 * Math.cos(t), .05 * Math.sin(t), 0, 0]; } },
      teaching:       { fam: 9,  hue: .3,  view: function () { return [0, 0, 1.3]; }, p: function (t) { return [.42 + .08 * Math.cos(t), .5 + .08 * Math.sin(t), 3, 0]; } },
      cv:             { fam: 8, g: [2.5, 1],  hue: .12, view: function () { return [0, 0, 1.35]; }, p: function (t) { return [.0006 * Math.cos(t), .0006 * Math.sin(t), 0, 0]; } },
      gallery:        { fam: 9, g: [1.6, 1], hue: .86, view: function (t) { return [-.15 + .12 * Math.cos(t), .1 * Math.sin(t), 1.25]; }, p: function (t) { return [-.123 + .03 * Math.cos(t), .745 + .03 * Math.sin(t), 2, 0]; } },
      contact:        { fam: 10, g: [1, 3], hue: .45, view: function () { return [0, 0, 1.5]; }, p: function (t) { return [1.35 + .22 * Math.sin(t), 0, 0, 0]; } }
    };
    var C = CFG[page] || { fam: 9, hue: parseFloat(ph.getAttribute("data-seed")) || 0, view: function () { return [0, 0, 1.4]; },
      p: function (t) { var mr = .985 * Math.cos(t), mi = .985 * Math.sin(t); return [mr / 2 - (mr * mr - mi * mi) / 4, mi / 2 - mr * mi / 2, 2, 0]; } };
    var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
    var FS = [
      "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec3 view;uniform vec4 P;uniform int fam;uniform float hue;uniform float lite;uniform vec2 gain;",
      "vec2 cm(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}",
      "vec2 cd(vec2 a,vec2 b){float d=dot(b,b)+1e-30;return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/d;}",
      "float sh(float y){float e=exp(clamp(y,-40.,40.));return .5*(e-1./e);}float ch(float y){float e=exp(clamp(y,-40.,40.));return .5*(e+1./e);}",
      "vec2 cexp(vec2 z){return exp(clamp(z.x,-80.,80.))*vec2(cos(z.y),sin(z.y));}",
      "vec2 csin(vec2 z){return vec2(sin(z.x)*ch(z.y),cos(z.x)*sh(z.y));}",
      "vec2 ctan(vec2 z){if(abs(z.y)>20.)return vec2(0.,sign(z.y));float d=cos(2.*z.x)+ch(2.*z.y);return vec2(sin(2.*z.x),sh(2.*z.y))/d;}",
      "vec2 F(vec2 z){vec2 l=P.xy;",
      " if(fam==0)return cm(l,cexp(z));if(fam==1)return cm(l,csin(z));if(fam==3)return cm(l,ctan(z));if(fam==4)return z-ctan(z);if(fam==5){vec2 t=ctan(z);return z-cm(t,vec2(1.,0.)-.5*cm(t,t));}",
      " if(fam==8){vec2 z2=cm(z,z);return z2+cd(l,cm(z2,z));}",
      " if(fam==9){vec2 w=cm(z,z);if(P.z>2.5)w=cm(w,z);return w+l;}",
      " vec2 z2=cm(z,z);return z-l.x*cd(cm(z2,z)-vec2(1.,0.),3.*z2);}",
      "bool esc(vec2 z){if(fam==0)return z.x>50.;if(fam==1)return abs(z.y)>40.;if(fam==8||fam==9)return dot(z,z)>1e4;return false;}",
      "void main(){vec2 z=view.xy+(uv-vec2(.7,.5))*vec2(res.x/res.y,1.)*2.*view.z;",
      " vec2 a=z;float n=0.;int k=0;",
      " for(int i=0;i<110;i++){a=z;z=F(z);n+=1.;if(esc(z)){k=1;break;}if(dot(z-a,z-a)<1e-7){k=2;break;}}",
      " float h=hue;if(k==2){if(fam==4||fam==5)h+=floor(z.x/3.14159+.5)*.13;else if(fam==10)h+=atan(z.y,z.x)/6.2832;}",
      " float s=n;float f=k==0?.85:(k==1?clamp(pow(n*gain.x/22.,.8),0.,1.):clamp(pow(n*gain.y/34.,1.1),0.,1.));",
      " vec3 col=.55+.45*cos(6.2832*(s*.012+h+vec3(0.,.1,.22)));col=mix(col,vec3(1.,.82,.45),.4*smoothstep(.4,1.,f));",
      " vec3 bg=mix(vec3(.03,.045,.1),vec3(.965,.945,.9),lite);vec3 ink=pow(col,vec3(1.6))*vec3(.78,.62,.5);col=mix(col,ink,lite);f=mix(f,pow(f,.75),lite);",
      " gl_FragColor=vec4(mix(bg,col,f),1.);}"
    ].join("\n");
    function shd(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, shd(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, shd(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ["res", "view", "P", "fam", "hue", "lite", "gain"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    gl.uniform1i(U.fam, C.fam); gl.uniform1f(U.hue, C.hue); var g = C.g || [1, 1]; gl.uniform2f(U.gain, g[0], g[1]);
    var touch = window.matchMedia("(hover: none)").matches;
    var vis = false, last = 0, t0 = performance.now(), q = touch ? .4 : .5, slow = 0, tired = 0, frameGap = touch ? 66 : 42;
    function start() { new IntersectionObserver(function (es) { var was = vis; vis = es[0].isIntersecting; if (vis && !was) requestAnimationFrame(loop); }).observe(ph); }
    var go = function () { (window.requestIdleCallback || setTimeout)(start, { timeout: 1500 }); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); tired = 99; ph.classList.remove("live"); });
    function loop(now) {
      if (!vis || tired > 2) return;
      if (now - last > frameGap) {
        var dt = last ? now - last : frameGap; slow = dt > frameGap * 2.2 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 8) { q = Math.max(.28, q * .7); slow = 0; if (q <= .28) tired++; }
        last = now;
        var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2) * q, w = Math.round(r.width * d), h = Math.round(r.height * d);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        var t = TAU * ((now - t0) / 40000), v = C.view(t).slice(), p = C.p(t);
        v[2] *= 1 + .12 * Math.sin(.5 * t); v[0] += .04 * v[2] * Math.cos(.5 * t); v[1] += .04 * v[2] * Math.sin(.5 * t);
        gl.viewport(0, 0, w, h); gl.uniform2f(U.res, w, h); gl.uniform3f(U.view, v[0], v[1], v[2]); gl.uniform4f(U.P, p[0], p[1], p[2], p[3]);
        gl.uniform1f(U.lite, document.documentElement.dataset.theme === "light" ? 1 : 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (!ph.classList.contains("live")) ph.classList.add("live");
      }
      requestAnimationFrame(loop);
    }
  })();

  // ---------- spotlight glow that follows the pointer on cards ----------
  document.querySelectorAll(".scard,.paper,.ccard,.vcard .vplayer,.ex-panel").forEach(function (el) {
    el.classList.add("spot");
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect(); el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // copy BibTeX
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pre = document.getElementById(btn.getAttribute("data-copy"));
      navigator.clipboard && navigator.clipboard.writeText(pre.textContent).then(function () {
        var o = btn.textContent; btn.textContent = "Copied"; setTimeout(function () { btn.textContent = o; }, 1500);
      });
    });
  });
})();
