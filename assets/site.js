// ===== EDIT THIS ONE LINE to show your email on the website =====
// Put your address between the quotes, for example: const EMAIL = "name@example.com";
// Leave it empty ("") to hide the email everywhere.
const EMAIL = "";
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
