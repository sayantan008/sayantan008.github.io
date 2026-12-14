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

  // background video: pause button, and respect reduced motion
  var v = document.querySelector(".hero video"), b = document.querySelector(".vidctl");
  if (v) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); v.removeAttribute("autoplay"); }
    if (b) b.addEventListener("click", function () {
      if (v.paused) { v.play(); b.textContent = "❚❚"; b.setAttribute("aria-label", "Pause background video"); }
      else { v.pause(); b.textContent = "▶"; b.setAttribute("aria-label", "Play background video"); }
    });
  }


  // reading progress bar
  var bar = document.querySelector(".progress");
  function prog() { if (!bar) return; var h = document.documentElement; var m = h.scrollHeight - h.clientHeight; bar.style.width = (m > 0 ? (h.scrollTop / m) * 100 : 0) + "%"; }
  window.addEventListener("scroll", prog, { passive: true }); prog();

  // live value of c for the Julia-set video (c = mu/2 - mu^2/4, mu = 0.985 e^{2 pi i t / T})
  var cv = document.getElementById("cval");
  if (v && cv) {
    var T = 20;
    (function tick() {
      var th = 2 * Math.PI * ((v.currentTime || 0) % T) / T, r = 0.985;
      var mr = r * Math.cos(th), mi = r * Math.sin(th);
      var cr = mr / 2 - (mr * mr - mi * mi) / 4, ci = mi / 2 - (2 * mr * mi) / 4;
      cv.textContent = cr.toFixed(4) + (ci < 0 ? " − " : " + ") + Math.abs(ci).toFixed(4) + "i";
      requestAnimationFrame(tick);
    })();
  }
  if (v && (navigator.connection && navigator.connection.saveData)) { v.pause(); v.removeAttribute("autoplay"); }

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
      lb.querySelector("img").alt = a.getAttribute("data-caption") || "";
      lb.querySelector("p").textContent = a.getAttribute("data-caption") || "";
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

  // ---------- live Julia set behind page headers (slowly morphing; each page has its own seed) ----------
  (function () {
    var ph = document.querySelector(".phead"), cv = ph && ph.querySelector(".pjulia");
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    var seed = parseFloat(ph.getAttribute("data-seed")) || 0;
    var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
    var FS = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 c;uniform float hue;uniform float lite;" +
      "void main(){vec2 z=(uv-vec2(.72,.5))*vec2(res.x/res.y,1.)*2.6;float n=0.;bool e=false;" +
      "for(int i=0;i<120;i++){z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c;if(dot(z,z)>64.){e=true;break;}n+=1.;}" +
      "vec3 bg=mix(vec3(.03,.045,.1),vec3(.965,.945,.9),lite);if(!e){gl_FragColor=vec4(mix(vec3(.03,.045,.1),vec3(.86,.83,.76),lite),1.);return;}float s=n+1.-log2(log(length(z)));float t=s*.018;" +
      "vec3 col=.55+.45*cos(6.2832*(t+hue+vec3(0.,.1,.22)));col=mix(col,vec3(1.,.82,.45),.35*smoothstep(25.,90.,s));float f=clamp(pow(s/9.,.8),0.,1.);" +
      "col=mix(col,col*vec3(.55,.5,.6),lite);gl_FragColor=vec4(mix(bg,col,f),1.);}";
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uRes = gl.getUniformLocation(pr, "res"), uC = gl.getUniformLocation(pr, "c"), uH = gl.getUniformLocation(pr, "hue"), uL = gl.getUniformLocation(pr, "lite");
    var vis = true, last = 0, t0 = performance.now(), q = .5, slow = 0, tired = 0;
    vis = false;
    function start() { new IntersectionObserver(function (es) { var was = vis; vis = es[0].isIntersecting; if (vis && !was) requestAnimationFrame(loop); }).observe(ph); }
    var go = function () { (window.requestIdleCallback || setTimeout)(start, { timeout: 1500 }); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
    function loop(now) {
      if (!vis) return;
      if (now - last > 42) { // ~24 fps is plenty for a slow drift
        var dt = last ? now - last : 42; slow = dt > 90 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 8) { q = Math.max(.3, q * .7); slow = 0; if (q <= .3) { tired++; } }
        if (tired > 2) return;   // device struggling: keep the last frame, stop animating
        last = now;
        var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2) * q, w = Math.round(r.width * d), h = Math.round(r.height * d);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        var th = 2 * Math.PI * (seed + (now - t0) / 60000), m = .985, mr = m * Math.cos(th), mi = m * Math.sin(th);
        gl.viewport(0, 0, w, h); gl.uniform2f(uRes, w, h); gl.uniform2f(uC, mr / 2 - (mr * mr - mi * mi) / 4, mi / 2 - mr * mi / 2); gl.uniform1f(uH, seed); gl.uniform1f(uL, document.documentElement.dataset.theme === "light" ? 1 : 0);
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
