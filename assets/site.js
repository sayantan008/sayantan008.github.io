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
  }, { threshold: 0, rootMargin: "0px 0px -10% 0px" }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  // home page zoom: no video. 26 computed pictures of the Tandelbrot set, each one twice as deep as the one before, are drawn
  // on a canvas; the next picture sits in the middle of the current one, so a steady enlargement looks like one endless dive.
  // Nothing here needs the browser's permission to play. Until the first pictures are there, the still (= first view) is shown.
  var cvs = document.querySelector("canvas.dive"), b = document.querySelector(".vidctl"), cv = document.getElementById("cval");
  if (cvs && cvs.getContext) (function () {
    var N = 24, MARGIN = 1.15, RATE = 0.55, X0 = 519;      // doublings; the pictures are 15 % wider than the view; doublings per second; zoom of the first view
    // big pictures (c..) are 16:9 with the target at 64 % of the width, so that it is not behind the words; small ones (b..) are 3:2, target in the middle
    var small = Math.min(window.innerWidth, window.innerHeight) < 700 || window.innerWidth <= 860, FX = small ? .5 : .64;
    var ctx = cvs.getContext("2d", { alpha: false }) || cvs.getContext("2d"), pic = {}, u = 0, prev = 0, run = true, seen = true, drawn = false, txt = "";
    var ready = function (k) { return pic[k] && pic[k].full; };
    function put(k, im) { pic[k] = { full: im, w: im.width, h: im.height }; }
    var pads = [];          // the picture inside the current one needs soft edges: two spare canvases are enough (one for the melt at the end)
    function soft(k) {
      var i, p = pic[k]; for (i = 0; i < pads.length; i++) if (pads[i].k === k) return pads[i].c;
      if (pads.length < 2) pads.push({ c: document.createElement("canvas") }); else pads.push(pads.shift());
      var s = pads[pads.length - 1], c = s.c, g; s.k = k; c.width = p.w; c.height = p.h; g = c.getContext("2d");
      g.drawImage(p.full, 0, 0); g.globalCompositeOperation = "destination-in";
      [[p.w, 0], [0, p.h]].forEach(function (d) {
        var q = g.createLinearGradient(0, 0, d[0], d[1]); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(.06, "#000"); q.addColorStop(.94, "#000"); q.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = q; g.fillRect(0, 0, p.w, p.h);
      });
      return c;
    }
    function load(k) {
      if (pic[k]) return; pic[k] = {};
      var url = cvs.dataset.src + (small ? "b" : "c") + ("0" + (k + 1)).slice(-2) + ".webp";
      var fail = function () { setTimeout(function () { delete pic[k]; }, 2000); };   // asked for again by the next frame that needs it
      var plain = function () { var im = new Image(); im.onload = function () { put(k, im); }; im.onerror = fail; im.src = url; };
      if (!window.createImageBitmap || !window.fetch) { plain(); return; }
      fetch(url).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (f) { return createImageBitmap(f); }).then(function (im) { put(k, im); }).catch(plain);
    }
    function size() {
      var r = Math.min(window.devicePixelRatio || 1, 2, 2600 / Math.max(1, cvs.clientWidth)), w = Math.round(cvs.clientWidth * r), h = Math.round(cvs.clientHeight * r);
      if (w && h && (cvs.width !== w || cvs.height !== h)) { cvs.width = w; cvs.height = h; if (drawn) paint(); }
    }
    function one(p, img, s) {
      var f = Math.max(cvs.width / p.w, cvs.height / p.h) * MARGIN * s, w = p.w * f, h = p.h * f;
      ctx.drawImage(img, (cvs.width - w) * FX, (cvs.height - h) / 2, w, h);
    }
    function view(x) {      // the view after x doublings
      var k = Math.min(Math.floor(x), N), s = Math.pow(2, x - k); if (!ready(k)) return;
      one(pic[k], pic[k].full, s); if (ready(k + 1)) one(pic[k + 1], soft(k + 1), s / 2);
    }
    function paint() {
      view(u); var a = u - (N - 1);
      if (a > 0 && ready(-1) && ready(0)) { ctx.globalAlpha = a * a * (3 - 2 * a); view(u - N); ctx.globalAlpha = 1; }   // the last doubling melts into the beginning
      if (cv) { var e = Math.log(X0) / Math.LN10 + u * Math.log(2) / Math.LN10, k = Math.floor(e), t = e < 3 ? "zoom ×" + Math.round(Math.pow(10, e)) : "zoom ×" + Math.pow(10, e - k).toFixed(1) + "·10" + String(k).replace(/\d/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); if (t !== txt) { cv.textContent = t; txt = t; } }
    }
    function need() {       // the pictures for now and the next few seconds; the others are dropped
      var k = Math.floor(u), want = [k, k + 1, k + 2].filter(function (j) { return j <= N; });
      if (k + 2 >= N) want.push(-1, 0, 1);
      want.forEach(load); Object.keys(pic).forEach(function (j) { if (pic[j].full && want.indexOf(+j) < 0) { if (pic[j].full.close) pic[j].full.close(); delete pic[j]; } });
    }
    function step(now) {
      requestAnimationFrame(step); var dt = Math.min(.1, (now - prev) / 1000 || 0); prev = now; if (!seen && drawn) return;
      need(); var k = Math.floor(u); if (!ready(k)) return;
      if (run) {
        var v = u + dt * RATE, lim = k + 1;                // never run past a picture that has not arrived yet: wait there
        if (k < N - 1 ? !ready(k + 1) : !(ready(-1) && ready(0) && ready(1) && ready(Math.min(k + 1, N)))) v = u;
        else if (v >= lim && lim < N && !ready(lim + 1)) v = lim;
        if (v >= N) v -= N; u = v;
      } else if (drawn) return;
      size(); paint(); if (!drawn) { drawn = true; cvs.classList.add("on"); }
    }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }).observe(cvs);
    window.addEventListener("resize", size); size(); requestAnimationFrame(step);
    if (b) { var lab = function () { b.textContent = run ? "\u275a\u275a" : "\u25b6"; b.setAttribute("aria-label", (run ? "Pause" : "Play") + " the zoom"); }; lab(); b.addEventListener("click", function (e) { e.stopPropagation(); run = !run; lab(); }); }
    cvs.diveState = function () { return { u: u, run: run, have: Object.keys(pic).filter(ready).map(Number) }; };   // for tests
  })();

  // links like notes.html#sg-newton: the maths (KaTeX) and fonts finish after the browser has jumped, and Safari has no
  // scroll anchoring, so the target can drift away. Jump again once everything has settled, unless the reader has moved.
  if (location.hash.length > 1) {
    var tgt = null; try { tgt = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
    if (tgt) {
      var moved = false, stop = function () { moved = true; };
      ["touchstart", "wheel", "keydown", "mousedown"].forEach(function (ev) { window.addEventListener(ev, stop, { passive: true, once: true }); });
      var rv = tgt.closest(".reveal"); if (rv) rv.classList.add("in");
      var fix = function () { if (moved) return; var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 84; window.scrollTo(0, Math.max(0, tgt.getBoundingClientRect().top + window.pageYOffset - pad)); };
      var later = function () { fix(); setTimeout(fix, 350); setTimeout(fix, 1200); setTimeout(fix, 2500); };
      if (document.readyState === "complete") later(); else window.addEventListener("load", later);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fix, 50); });
    }
  }

  // the seal and the small mark in the menu: under the mouse they turn at one even speed; when the mouse leaves,
  // they finish the turn at the same speed and come to rest upright
  if (!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) document.querySelectorAll(".seal, .brand").forEach(function (el) {
    var over = false, ring = el.querySelector(".s-ring") || el.querySelector("img"); if (!ring) return;
    el.addEventListener("pointerenter", function () { over = true; el.classList.add("turn"); });
    el.addEventListener("pointerleave", function () { over = false; });
    ring.addEventListener("animationiteration", function () { if (!over) el.classList.remove("turn"); });
  });

  // reading progress bar
  var bar = document.querySelector(".progress");
  function prog() { if (!bar) return; var h = document.documentElement; var m = h.scrollHeight - h.clientHeight; bar.style.width = (m > 0 ? (h.scrollTop / m) * 100 : 0) + "%"; }
  window.addEventListener("scroll", prog, { passive: true }); prog();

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

  // ---------- guard: a dark-mode tool repainting the light theme ----------
  // Extensions such as Dark Reader or Noir rewrite a light page's colours: the paper turns brown, gradient text goes
  // dark. The site has a dark theme of its own, so when that happens we show it instead, for this tab only; the saved
  // choice is kept. Nothing here runs unless the computed colours differ from the ones in style.css.
  function repainted() {
    if (root.dataset.theme !== "light" || !document.body) return false;
    if (window.matchMedia && window.matchMedia("(forced-colors: active)").matches) return false;
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(getComputedStyle(document.body).backgroundColor);
    return !m || Math.abs(m[1] - 246) > 8 || Math.abs(m[2] - 241) > 8 || Math.abs(m[3] - 230) > 8;   // --bg is #f6f1e6
  }
  function fixName() {   // the hero name is gradient text; if a tool darkened the gradient, use a solid colour
    var h = document.querySelector(".hero h1"); if (!h || h.dataset.solid) return;
    var cs = getComputedStyle(h), bi = cs.backgroundImage || "";
    if (bi.indexOf("244, 239, 226") < 0 && bi.indexOf("f4efe2") < 0 && /rgba\(\d+, \d+, \d+, 0\)|transparent/.test(cs.color)) {
      h.dataset.solid = "1"; h.style.setProperty("background", "none", "important"); h.style.setProperty("color", "#f4efe2", "important");
      h.style.setProperty("-webkit-text-fill-color", "#f4efe2", "important");
    }
  }
  function rcNote() {
    var n = document.createElement("div"); n.setAttribute("role", "status");
    n.textContent = "A dark-mode extension is repainting this page, so the site is showing its own dark theme.";
    n.style.cssText = "position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;max-width:min(92vw,560px);padding:12px 18px;border-radius:12px;background:#111a33;color:#ece8dd;border:1px solid rgba(217,182,107,.45);font:500 .9rem/1.45 Inter,system-ui,sans-serif;box-shadow:0 18px 50px -18px rgba(0,0,0,.7);transition:opacity .5s";
    document.body.appendChild(n); setTimeout(function () { n.style.opacity = "0"; }, 6500); setTimeout(function () { n.remove(); }, 7200);
  }
  function guard() {
    if (repainted()) {
      root.dataset.theme = "dark"; root.dataset.rc = "1"; setThemeUI();
      try { sessionStorage.setItem("rc", "1"); } catch (e) {}
      if (wantNote) { wantNote = false; rcNote(); }
    }
    fixName();
  }
  var wantNote = false;
  guard(); [250, 800, 2000, 5000].forEach(function (t) { setTimeout(guard, t); }); window.addEventListener("load", guard);

  if (tb) tb.addEventListener("click", function () {
    var next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") {   // try the light theme again; if it is still being repainted, come back and say why
      delete root.dataset.rc; try { sessionStorage.removeItem("rc"); } catch (e) {}
      wantNote = true; setTimeout(guard, 900); setTimeout(function () { guard(); wantNote = false; }, 2500);
    }
    var flip = function () { root.dataset.theme = next; setThemeUI(); try { localStorage.setItem("theme", next); } catch (e) {} };
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // ink-drop reveal: the new theme spreads out in a circle from the button
      var r = tb.getBoundingClientRect(); root.style.setProperty("--tx", (r.left + r.width / 2) + "px"); root.style.setProperty("--ty", (r.top + r.height / 2) + "px");
      root.classList.add("theme-flip");
      var vt = document.startViewTransition(flip);
      var done = function () { root.classList.remove("theme-flip"); }; vt.finished.then(done, done); setTimeout(done, 1200);
    } else flip();
  });

  // ---------- live fractal behind page headers: each page has its own map, always moving ----------
  // Glossy "art basins" look: colour by root (or by escape), relief lighting from the smooth iteration count,
  // and a bright rim on the Julia set. Same picture in both themes, toned for each.
  (function () {
    var ph = document.querySelector(".phead"), cv = ph && ph.querySelector(".pjulia");
    if (!cv) return;
    var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
    if (location.pathname.indexOf("/notes/") === 0) page = "notes";
    var TAU = 2 * Math.PI, PI = Math.PI;
    // fam: 0 λe^z, 1 λ sin z, 2 the Mandelbrot set, 4 Newton, 5 Chebyshev, 6 Schröder, 7 Abbasbandy (all for sin z), 8 z²+λ/z³,
    // 9 z^d+c, 10 Newton for z³−λ. ph is the accent colour of the page (phL in the light theme); navy and gold are shared.
    // view(t) = [centre x, centre y, half-height, rotation]; p(t) = parameters. t runs once round every 40 s.
    // ks spreads the colours of the roots, sl says how many steps count as slow (slow points turn gold)
    var S = Math.sin, O = Math.cos;
    var CFG = {
      // the picture of the common-boundaries paper: two basins of Newton's method for sin z and the pole between them
      research: { fam: 4, ks: .5, ph: [.10, .36, .80], view: function (t) { return [1.5708 + .04 * S(t), .03 * S(t / 2), .46 + .05 * S(t), .1 * S(t / 2)]; } },
      // Chebyshev's flower at a pole
      visualisations: { fam: 5, ks: .5, ph: [.50, .16, .62], view: function (t) { return [1.52, .015 * S(t), .54 + .05 * S(t), .14 * S(t / 2)]; } },
      // Abbasbandy's ten-spoke flower
      "zoom-story": { fam: 7, ks: .5, ph: [.62, .22, .40], view: function (t) { return [1.40, .015 * S(t), .64 + .05 * S(t), .14 * S(t / 2)]; } },
      explore: { fam: 2, sl: 2, ph: [.02, .50, .58], view: function (t) { return [-.6 + .03 * O(t), .03 * S(t), 1.2 + .06 * S(t / 2), .05 * S(t / 2)]; } },
      // spirals of z² − 0.8 + 0.156i
      gallery: { fam: 9, sl: 4, ph: [.72, .18, .36], view: function (t) { return [-.3, 0, 1.22 + .06 * S(t / 2), .1 * S(t / 2)]; }, p: function (t) { return [-.8 + .003 * O(t), .156 + .003 * S(t), 2, 0]; } },
      // Douady's rabbit
      notes: { fam: 9, ph: [.05, .48, .46], view: function (t) { return [-.05, .02 * S(t), 1.16 + .06 * S(t / 2), .1 * S(t / 2)]; }, p: function (t) { return [-.123 + .03 * O(t), .745 + .03 * S(t), 2, 0]; } },
      // golden-mean rotation: just inside the main cardioid, next to a Siegel disc (c = μ/2 − μ²/4, |μ| = .975)
      teaching: { fam: 9, ph: [.74, .32, .10], view: function (t) { return [0, 0, 1.24 + .06 * S(t / 2), .1 * S(t / 2)]; }, p: function (t) { var h = 2 * Math.PI * .618034 + .05 * S(t), r = .975; return [r * O(h) / 2 - r * r * O(2 * h) / 4, r * S(h) / 2 - r * r * S(2 * h) / 4, 2, 0]; } },
      cv: { fam: 8, ph: [.16, .34, .66], view: function (t) { return [0, 0, 1.3 + .1 * S(t / 2), .12 * t]; }, p: function (t) { return [.0006 * O(t), .0006 * S(t), 0, 0]; } },
      // the basilica: its pieces touch at single points
      contact: { fam: 9, ph: [.38, .24, .70], view: function (t) { return [0, 0, 1.02 + .05 * S(t / 2), .1 * S(t / 2)]; }, p: function (t) { return [-1 + .08 * O(t), .08 * S(t), 2, 0]; } }
    };
    var C = CFG[page] || { fam: 9, sl: 3, ph: [.72, .34, .12], view: function (t) { return [0, 0, 1.08 + .05 * S(t / 2), .1 * S(t / 2)]; }, p: function (t) { return [-.7269 + .002 * O(t), .1889 + .002 * S(t), 2, 0]; } };
    if (!C.p) C.p = function () { return [0, 0, 0, 0]; };
    var gl, pr, U, ok = false;
    var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
    function FS(deriv) { return [
      deriv ? "#extension GL_OES_standard_derivatives : enable" : "",
      "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec4 view;uniform vec4 P;uniform int fam;uniform vec3 ph;uniform float lite;uniform float ks;uniform float sl;",
      "vec2 cm(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}",
      "vec2 cd(vec2 a,vec2 b){float d=dot(b,b)+1e-30;return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/d;}",
      "float sh(float y){float e=exp(clamp(y,-40.,40.));return .5*(e-1./e);}float ch(float y){float e=exp(clamp(y,-40.,40.));return .5*(e+1./e);}",
      "vec2 cexp(vec2 z){return exp(clamp(z.x,-80.,80.))*vec2(cos(z.y),sin(z.y));}",
      "vec2 csin(vec2 z){return vec2(sin(z.x)*ch(z.y),cos(z.x)*sh(z.y));}",
      "vec2 ctan(vec2 z){if(abs(z.y)>20.)return vec2(0.,sign(z.y));float c=ch(z.y),h=sh(z.y);return cd(vec2(sin(z.x)*c,cos(z.x)*h),vec2(cos(z.x)*c,-sin(z.x)*h));}",
      "vec2 K;",
      "vec2 F(vec2 z){vec2 l=P.xy;",
      " if(fam==0)return cm(l,cexp(z));if(fam==1)return cm(l,csin(z));if(fam==4)return z-ctan(z);",
      " if(fam==5){vec2 t=ctan(z);return z-cm(t,vec2(1.,0.)-.5*cm(t,t));}",
      " if(fam==6){vec2 s=csin(2.*z);return z-.5*s;}",
      " if(fam==2)return cm(z,z)+K;",
      " if(fam==7){vec2 t=ctan(z),q=cm(t,t);return z-cm(t,vec2(1.,0.)-.5*q+.5*cm(q,q));}",
      " if(fam==8){vec2 z2=cm(z,z);return z2+cd(l,cm(z2,z));}",
      " if(fam==9){vec2 w=cm(z,z);if(P.z>2.5)w=cm(w,z);return w+l;}",
      " vec2 z2=cm(z,z);return z-l.x*cd(cm(z2,z)-vec2(1.,0.),3.*z2);}",
      "bool esc(vec2 z){if(fam==0)return z.x>50.;if(fam==1||fam==6)return abs(z.y)>30.;if(fam==8||fam==9||fam==2)return dot(z,z)>1e6;return false;}",
      "vec3 pal(float t){float a=.5-.5*cos(6.2832*(t+.12)),b=.5-.5*cos(6.2832*(t*1.6+.1));b=.12+.8*b*b;a=.6*pow(a,7.);",
      " vec3 d=mix(mix(vec3(.035,.07,.2),ph,b),vec3(.88,.72,.4),a);if(lite<.5)return d;",
      " vec3 p=vec3(.95,.92,.85);return mix(mix(p,mix(p,ph,.55),b),vec3(.83,.66,.36),a*.8);}",
      "void main(){vec2 q=(uv-vec2(.7,.5))*vec2(res.x/res.y,1.)*2.*view.z;float cr=cos(view.w),sr=sin(view.w);",
      " vec2 z=view.xy+vec2(cr*q.x-sr*q.y,sr*q.x+cr*q.y);K=z;if(fam==2)z=vec2(0.);vec2 a=z;float n=0.;int k=0;float d2=1.;float tr=1e9;",
      " for(int i=0;i<170;i++){a=z;z=F(z);n+=1.;tr=min(tr,dot(z,z));if(esc(z)){k=1;break;}if(fam>=4&&fam<=7){vec2 w=z-vec2(floor(z.x/3.14159265+.5)*3.14159265,0.);d2=dot(w,w);}else d2=dot(z-a,z-a);if(d2<1e-6){k=2;break;}}",
      // smooth height: escape uses the usual log-log; convergence uses the order of the root (3 for the sin z methods)
      " float s=n;",
      " if(k==1){float lz=(fam==0)?z.x:((fam==1||fam==6)?abs(z.y):.5*log(dot(z,z)));s=n-log2(max(lz,1.0001))/(fam==9&&P.z>2.5?1.585:1.);}",
      " if(k==2&&fam!=10){s=n-log(max(log(d2+1e-30)/log(1e-6),1.))/log(3.);}",
      " float tq=sqrt(sqrt(tr));float h=k==0?5.*tq:s;",
      // which basin (roots kπ for the sin z methods; cube roots of 1 for relaxed Newton)
      " float id=0.;if(k==2){if(fam==10)id=floor(atan(z.y,z.x)/2.0944+.5)/3.;else id=floor(z.x/3.14159+.5)*ks;}",
      " if(k==1)id=.0;",
      deriv ? " vec2 g=vec2(dFdx(h),dFdy(h));" : " vec2 g=vec2(0.);",
      " float gm=length(g);g=clamp(g,-3.,3.);vec3 nr=normalize(vec3(-g*2.2,1.));vec3 L=normalize(vec3(-.5,.6,.65));",
      " float dif=max(dot(nr,L),0.);float sp=pow(max(dot(nr,normalize(L+vec3(0.,0.,1.))),0.),30.);",
      " float band=k==1?s*.07:(k==2?s*(fam==10?.012:.04):.0);vec3 base=k==0?mix(lite<.5?vec3(.03,.06,.17):vec3(.93,.9,.83),mix(ph,vec3(.9,.74,.42),.3),clamp(.1+1.15*tq,0.,.85)*(lite<.5?1.:.6)):pal(id+band);",
      " float slow=k==0?.08:clamp((s-(k==1?4.:3.))/(sl*(k==1?40.:22.)),0.,1.);",           // near the Julia set orbits take longer
      " float rim=clamp(gm*.35,0.,1.);",
      " vec3 col=base*(.32+.78*dif)+sp*.55;",
      " vec3 gold=vec3(1.,.86,.55);col=mix(col,gold,clamp(slow*1.1+rim*.6,0.,1.)*.85);",
      
      " vec3 dark=vec3(.025,.035,.08);vec3 paper=vec3(.965,.945,.9);",
      // dark theme: deep tones; light theme: same picture, lifted towards paper, rim in dark ink
      " vec3 cd0=mix(dark,col,.92);vec3 inkc=mix(col,vec3(.22,.14,.07),clamp(slow*1.1+rim*.6,0.,1.)*.8);vec3 cl=mix(paper,inkc,.88);",
      " gl_FragColor=vec4(mix(cd0,cl,lite),1.);}"
    ].join("\n"); }
    function setup() {
      gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
      if (!gl) return false;
      var deriv = !!gl.getExtension("OES_standard_derivatives");
      function shd(t, src) { var o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; }
      pr = gl.createProgram(); gl.attachShader(pr, shd(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, shd(gl.FRAGMENT_SHADER, FS(deriv))); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
      gl.useProgram(pr);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      U = {}; ["res", "view", "P", "fam", "ph", "lite", "ks", "sl"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
      gl.uniform1i(U.fam, C.fam); gl.uniform3f(U.ph, C.ph[0], C.ph[1], C.ph[2]); gl.uniform1f(U.ks, C.ks || .137); gl.uniform1f(U.sl, C.sl || 1);
      return true;
    }
    ok = setup(); if (!ok) return;
    var touch = window.matchMedia("(hover: none)").matches;
    // resolution: start sharp, step down if the machine struggles, step back up when it copes. Never stops.
    var vis = false, last = 0, t0 = performance.now(), q = touch ? .55 : .85, slow = 0, fast = 0, frameGap = touch ? 50 : 34, lost = false;
    var running = false;
    function kick() { if (!running && vis && !lost) { running = true; requestAnimationFrame(loop); } }
    function start() { new IntersectionObserver(function (es) { vis = es[0].isIntersecting; kick(); }).observe(ph); }
    var go = function () { (window.requestIdleCallback || setTimeout)(start, { timeout: 1200 }); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); lost = true; });
    cv.addEventListener("webglcontextrestored", function () { lost = !setup(); kick(); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) { last = 0; kick(); } });
    function loop(now) {
      if (!vis || lost) { running = false; return; }
      if (now - last > frameGap) {
        var dt = last ? now - last : frameGap;
        if (dt > frameGap * 2.2 && dt < 1000) { slow++; fast = 0; } else { fast++; slow = Math.max(0, slow - 1); }
        if (slow > 6) { q = Math.max(.3, q * .8); slow = 0; }
        if (fast > 90 && q < (touch ? .55 : .85)) { q = Math.min(touch ? .55 : .85, q * 1.1); fast = 0; }
        last = now;
        var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2) * q, w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d));
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        var t = TAU * ((window.__hdrT != null ? window.__hdrT : now - t0) / 40000), v = C.view(t), p = C.p(t);
        gl.viewport(0, 0, w, h); gl.uniform2f(U.res, w, h); gl.uniform4f(U.view, v[0], v[1], v[2], v[3] || 0); gl.uniform4f(U.P, p[0], p[1], p[2], p[3]);
        var lt = document.documentElement.dataset.theme === "light", pp = window.__hdrPh || (lt && C.phL) || C.ph;
        gl.uniform1f(U.lite, lt ? 1 : 0); gl.uniform3f(U.ph, pp[0], pp[1], pp[2]);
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

// Keep a comma, full stop or bracket on the same line as the formula before it
(function () {
  function glue() {
    var ks = document.querySelectorAll(".katex");
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i]; if (k.closest(".katex-display") || k.closest(".mglue")) continue;
      var w = k, p = k.parentElement;
      if (!k.nextSibling && p && p.tagName === "SPAN" && p.children.length === 1 && !p.className) w = p;
      var n = w.nextSibling;
      if (!n || n.nodeType !== 3) continue;
      var m = /^[,.;:)!?\u2019\u201d]+/.exec(n.nodeValue); if (!m) continue;
      var s = document.createElement("span"); s.className = "mglue"; s.style.whiteSpace = "nowrap";
      w.parentNode.insertBefore(s, w); s.appendChild(w); s.appendChild(document.createTextNode(m[0]));
      n.nodeValue = n.nodeValue.slice(m[0].length);
    }
  }
  if (document.readyState === "complete") glue(); else window.addEventListener("load", glue);
})();

// One formula, one line (style.css forbids breaks inside a formula). A formula wider than its column is made
// smaller until it fits; under 55% of its size a displayed one scrolls sideways and one in a sentence may break.
(function () {
  var MIN = 0.55;
  function fit() {
    var ks = document.querySelectorAll(".katex"), jobs = [];
    for (var i = 0; i < ks.length; i++) { ks[i].style.fontSize = ""; ks[i].style.whiteSpace = ""; }
    for (i = 0; i < ks.length; i++) {
      var k = ks[i], d = k.closest(".katex-display"), h = k.querySelector(".katex-html"), box, w = 0, cs, room;
      if (!h || !h.getClientRects().length) continue;
      if (d) { box = d; w = d.scrollWidth > d.clientWidth ? d.scrollWidth : 0; }
      else { box = k.parentElement; while (box && getComputedStyle(box).display === "inline") box = box.parentElement; w = h.getBoundingClientRect().width; }
      if (!box || !w) continue;
      cs = getComputedStyle(box); room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (d) { w = 0; var c = h.querySelectorAll(":scope > .base"); for (var j = 0; j < c.length; j++) w += c[j].getBoundingClientRect().width; }
      if (room > 40 && w > room + 0.5) jobs.push([k, d, room / w]);
    }
    jobs.forEach(function (j) {
      var r = Math.floor(j[2] * 98) / 100, k = j[0];
      if (r < MIN) { if (!j[1]) { k.style.whiteSpace = "normal"; return; } r = MIN; }
      k.style.fontSize = (parseFloat(getComputedStyle(k).fontSize) * r).toFixed(2) + "px";
    });
  }
  var t; function soon() { clearTimeout(t); t = setTimeout(fit, 80); }
  function start() {
    fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    var W = innerWidth; addEventListener("resize", function () { if (innerWidth !== W) { W = innerWidth; soon(); } });
    new MutationObserver(function (m) { m.forEach(function (x) { x.addedNodes.forEach(function (n) { if (n.nodeType === 1 && (n.classList.contains("katex") || n.querySelector(".katex")) && !n.classList.contains("mglue")) soon(); }); }); }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("toggle", soon, true);
  }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
