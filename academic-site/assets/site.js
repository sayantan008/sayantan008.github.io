// ===== EDIT THIS ONE LINE to show your email on the website =====
// Put your address between the quotes, for example: const EMAIL = "name@example.com";
// Leave it empty ("") to hide the email everywhere.
const EMAIL = "chakrabortysayantan51@gmail.com";
// =================================================================

(function () {
  // email links
  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (!EMAIL) { el.setAttribute("data-email-hidden", ""); return; }
    if (el.tagName === "A") el.href = "mailto:" + EMAIL;
    var t = el.querySelector("[data-email-text]");
    if (t) t.textContent = EMAIL;
  });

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
  var lb = document.createElement("div"); lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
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
