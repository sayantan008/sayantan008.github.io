// Gallery viewer: full screen, swipe / arrow keys, sharp 4K picture loads over the thumbnail
(function () {
  var items = [].slice.call(document.querySelectorAll(".gitem")), V = document.querySelector(".gview");
  if (!items.length || !V) return;
  var lo = V.querySelector(".gv-lo"), hi = V.querySelector(".gv-hi"), T = V.querySelector(".gv-t"), F = V.querySelector(".gv-f"),
      N = V.querySelector(".gv-n"), K = V.querySelector(".gv-k"), DL = V.querySelector(".gv-dl"), stage = V.querySelector(".gv-stage");
  var cur = 0, opener = null, n = items.length;
  function show(i, dir) {
    cur = (i + n) % n; var a = items[cur];
    lo.src = a.querySelector("img").src; hi.classList.remove("ok"); hi.removeAttribute("src");
    var src = a.getAttribute("href"); hi.onload = function () { hi.classList.add("ok"); }; hi.src = src;
    hi.alt = a.querySelector("img").alt;
    K.textContent = (cur + 1) + " / " + n; T.textContent = a.dataset.t; F.textContent = a.dataset.f; N.textContent = a.dataset.n;
    if (window.renderMathInElement) renderMathInElement(V.querySelector(".gv-cap"), { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
    DL.href = src; DL.setAttribute("download", "fractal-" + (cur + 1) + "-" + a.dataset.t.replace(/\$|\\[a-z]+/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".webp");
    stage.classList.remove("in-l", "in-r"); void stage.offsetWidth; if (dir) stage.classList.add(dir > 0 ? "in-r" : "in-l");
    var nx = new Image(); nx.src = items[(cur + 1) % n].getAttribute("href");   // warm the next one
  }
  function open(i) { opener = document.activeElement; V.hidden = false; document.documentElement.classList.add("gv-open"); show(i, 0); V.querySelector(".gv-x").focus(); }
  function close() { V.hidden = true; document.documentElement.classList.remove("gv-open"); if (opener) opener.focus(); }
  items.forEach(function (a, i) { a.addEventListener("click", function (e) { e.preventDefault(); open(i); }); });
  V.querySelector(".gv-x").addEventListener("click", close);
  V.querySelector(".gv-prev").addEventListener("click", function () { show(cur - 1, -1); });
  V.querySelector(".gv-next").addEventListener("click", function () { show(cur + 1, 1); });
  stage.addEventListener("click", function () { V.classList.toggle("bare"); });   // tap the picture to hide/show the caption
  document.addEventListener("keydown", function (e) {
    if (V.hidden) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowRight") show(cur + 1, 1); else if (e.key === "ArrowLeft") show(cur - 1, -1);
  });
  var x0 = null, y0 = 0;
  V.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
  V.addEventListener("touchend", function (e) {
    if (x0 === null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) close();
  }, { passive: true });
})();
