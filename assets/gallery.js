// Gallery viewer: full screen, swipe / arrow keys, sharp 4K picture loads over the thumbnail
(function () {
  var items = [].slice.call(document.querySelectorAll(".gitem")), V = document.querySelector(".gview");
  if (!items.length || !V) return;
  var lo = V.querySelector(".gv-lo"), hi = V.querySelector(".gv-hi"), T = V.querySelector(".gv-t"), F = V.querySelector(".gv-f"),
      N = V.querySelector(".gv-n"), K = V.querySelector(".gv-k"), DL = V.querySelector(".gv-dl"), stage = V.querySelector(".gv-stage");
  var cur = 0, opener = null, n = items.length;
  var VID = document.createElement("a"); VID.className = "gv-dl gv-vid"; VID.hidden = true; DL.parentNode.insertBefore(VID, DL.nextSibling);
  var K8 = document.createElement("a"); K8.className = "gv-dl gv-8k"; K8.hidden = true; K8.textContent = "Open in 8K ↓"; VID.parentNode.insertBefore(K8, VID.nextSibling);   // the 8K original, once the page has found the file
  var K16 = document.createElement("a"); K16.className = "gv-dl gv-8k"; K16.hidden = true; K16.textContent = "Open in 16K ↓"; K8.parentNode.insertBefore(K16, K8.nextSibling);   // 15360 x 8640, only for files that are there
  function k8(a) { if (a.dataset.k && a.dataset.k8) { K8.href = a.dataset.k; K8.hidden = false; } else K8.hidden = true; if (a.dataset.k16 && a.dataset.k16ok) { K16.href = a.dataset.k16; K16.hidden = false; } else K16.hidden = true; }
  document.addEventListener("g8k", function () { if (!V.hidden) k8(items[cur]); });   // link to the picture's video
  function show(i, dir) {
    if (typeof closeFrame === "function" && job) closeFrame(); cur = (i + n) % n; var a = items[cur];
    lo.src = a.querySelector("img").src; hi.classList.remove("ok"); hi.removeAttribute("src");
    var src = a.getAttribute("href"); hi.onload = function () { hi.classList.add("ok"); }; hi.src = src;
    hi.alt = a.querySelector("img").alt;
    K.textContent = (cur + 1) + " / " + n; T.textContent = a.dataset.t; F.textContent = a.dataset.f; N.textContent = a.dataset.n;
    if (window.renderMathInElement) renderMathInElement(V.querySelector(".gv-cap"), { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
    if (a.dataset.v) { VID.href = a.dataset.v; VID.textContent = a.dataset.vl || "Watch the video ▶"; VID.hidden = false; } else VID.hidden = true;
    k8(a);
    var num = src.replace(/^.*\/(g\d+)\.webp$/, "$1"); try { history.replaceState(null, "", "#" + num); } catch (e) {}
    DL.href = src; DL.setAttribute("download", "fractal-" + (cur + 1) + "-" + a.dataset.t.replace(/\$/g, "").replace(/\\([a-z]+)/g, "$1").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".webp");
    stage.classList.remove("in-l", "in-r"); void stage.offsetWidth; if (dir) stage.classList.add(dir > 0 ? "in-r" : "in-l");
    var nx = new Image(); nx.src = items[(cur + 1) % n].getAttribute("href");   // warm the next one
    V.scrollTop = 0;
  }
  function open(i) { opener = document.activeElement; V.hidden = false; V.scrollTop = 0; V.classList.remove("bare"); document.documentElement.classList.add("gv-open"); show(i, 0); V.querySelector(".gv-x").focus(); }
  function close() { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} closeFrame(); menu.hidden = true; V.hidden = true; document.documentElement.classList.remove("gv-open"); if (opener) opener.focus(); }
  items.forEach(function (a, i) { a.addEventListener("click", function (e) { e.preventDefault(); open(i); }); });
  // gallery.html#g106 opens the viewer on that picture (links from the video cards)
  function fromHash() { var m = /^#(g\d+)$/.exec(location.hash); if (!m) return; for (var i = 0; i < n; i++) if (items[i].getAttribute("href") === "/assets/gallery/" + m[1] + ".webp") { if (V.hidden) { items[i].scrollIntoView({ block: "center" }); open(i); } else show(i, 0); return; } }
  window.addEventListener("hashchange", fromHash); fromHash();
  V.querySelector(".gv-x").addEventListener("click", close);
  V.querySelector(".gv-prev").addEventListener("click", function () { show(cur - 1, -1); });
  V.querySelector(".gv-next").addEventListener("click", function () { show(cur + 1, 1); });
  stage.addEventListener("click", function () { V.classList.toggle("bare"); });   // tap the picture to hide/show the caption
  document.addEventListener("keydown", function (e) {
    if (V.hidden) return;
    if (e.key === "Escape") { if (job) closeFrame(); else close(); } else if (e.key === "ArrowRight") show(cur + 1, 1); else if (e.key === "ArrowLeft") show(cur - 1, -1);
  });
  var x0 = null, y0 = 0, st0 = 0;
  V.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; st0 = V.scrollTop; } }, { passive: true });
  V.addEventListener("touchend", function (e) {
    if (x0 === null || job) { x0 = null; return; } var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5 && st0 <= 0) close();
  }, { passive: true });

  // ----- Wallpapers: crop the 4K still to a screen shape, in the browser, and save it as a JPEG
  var WP = { desktop: [3840, 2160], laptop: [2880, 1800], phone: [1290, 2796], tablet: [2048, 2732] };
  var menu = V.querySelector(".gv-menu"), wpb = V.querySelector(".gv-wp"), fr = V.querySelector(".gv-frame"), box = V.querySelector(".gv-box");
  var job = null;   // { kind, fx } with fx = left edge of the crop as a fraction of the free width
  function slug() { var a = items[cur]; return "fractal-" + (cur + 1) + "-" + a.dataset.t.replace(/\$/g, "").replace(/\\([a-z]+)/g, "$1").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function loadFull(cb) {
    var im = new Image(); im.decoding = "async";
    im.onload = function () { cb(im); }; im.onerror = function () { cb(null); };
    im.src = items[cur].getAttribute("href");
  }
  function crop(im, kind, fx) {
    var t = WP[kind], iw = im.naturalWidth, ih = im.naturalHeight, ar = t[0] / t[1];
    var sw = Math.min(iw, ih * ar), sh = sw / ar, sx = (iw - sw) * fx, sy = (ih - sh) / 2;
    var c = document.createElement("canvas"); c.width = t[0]; c.height = t[1];
    var g = c.getContext("2d"); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    g.drawImage(im, sx, sy, sw, sh, 0, 0, t[0], t[1]); return c;
  }
  function save(c, name) {
    c.toBlob(function (b) {
      if (!b) return;
      var file = null; try { file = new File([b], name, { type: "image/jpeg" }); } catch (e) {}
      var touch = window.matchMedia("(hover: none)").matches;
      if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: name }).catch(function () {});   // phones: "Save Image" puts it in Photos
        return;
      }
      var u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = name;
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
    }, "image/jpeg", 0.93);
  }
  function busy(on) { wpb.textContent = on ? "Making it…" : "Wallpaper ↓"; wpb.disabled = on; }
  function shown() {   // where the picture sits on screen (object-fit: contain)
    var r = stage.getBoundingClientRect(), iar = 16 / 9, w = r.width, h = r.width / iar;
    if (h > r.height) { h = r.height; w = h * iar; }
    return { x: r.left + (r.width - w) / 2, y: r.top + (r.height - h) / 2, w: w, h: h };
  }
  function place() {
    var t = WP[job.kind], ar = t[0] / t[1], s = shown(), bw = Math.min(s.w, s.h * ar), bh = bw / ar;
    box.style.width = bw + "px"; box.style.height = bh + "px";
    box.style.left = (s.x + (s.w - bw) * job.fx) + "px"; box.style.top = (s.y + (s.h - bh) / 2) + "px";
  }
  function closeFrame() { job = null; fr.hidden = true; V.classList.remove("framing"); }
  wpb.addEventListener("click", function (e) { e.stopPropagation(); var o = menu.hidden; menu.hidden = !o; wpb.setAttribute("aria-expanded", o ? "true" : "false"); });
  menu.querySelectorAll("[data-wp]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation(); var kind = b.getAttribute("data-wp"); menu.hidden = true; wpb.setAttribute("aria-expanded", "false");
      if (kind === "desktop") { busy(true); loadFull(function (im) { busy(false); if (im) save(crop(im, kind, .5), slug() + "-desktop-3840x2160.jpg"); }); return; }
      V.scrollTop = 0; job = { kind: kind, fx: .5 }; fr.hidden = false; V.classList.add("framing"); place();
    });
  });
  var dragX = null;
  box.addEventListener("pointerdown", function (e) { e.stopPropagation(); box.setPointerCapture(e.pointerId); dragX = { x: e.clientX, fx: job.fx }; box.classList.add("grab"); });
  box.addEventListener("pointermove", function (e) {
    if (!dragX || !job) return; var s = shown(), t = WP[job.kind], bw = Math.min(s.w, s.h * t[0] / t[1]), free = s.w - bw;
    if (free > 1) { job.fx = Math.max(0, Math.min(1, dragX.fx + (e.clientX - dragX.x) / free)); place(); }
  });
  box.addEventListener("pointerup", function () { dragX = null; box.classList.remove("grab"); });
  box.addEventListener("pointercancel", function () { dragX = null; box.classList.remove("grab"); });
  fr.addEventListener("click", function (e) { e.stopPropagation(); });
  fr.querySelector(".gv-cancel").addEventListener("click", closeFrame);
  fr.querySelector(".gv-save").addEventListener("click", function () {
    if (!job) return; var j = job, t = WP[j.kind], btn = this; btn.textContent = "Making it…";
    loadFull(function (im) { btn.textContent = "Save wallpaper ↓"; if (im) save(crop(im, j.kind, j.fx), slug() + "-" + j.kind + "-" + t[0] + "x" + t[1] + ".jpg"); closeFrame(); });
  });
  window.addEventListener("resize", function () { if (job) place(); });
  // phones: the long text over a section is cut to three lines, with a button that opens it
  [].forEach.call(document.querySelectorAll(".gsec-h p"), function (p) {
    if (p.textContent.length < 170) return; p.classList.add("gclamp");
    var b = document.createElement("button"); b.type = "button"; b.className = "gmore"; b.textContent = "Read more ↓"; b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", function () { var o = p.classList.toggle("gclamp"); b.textContent = o ? "Read more ↓" : "Show less ↑"; b.setAttribute("aria-expanded", o ? "false" : "true"); });
    p.parentNode.insertBefore(b, p.nextSibling);
  });
  window.GALLERY_WP = { crop: crop, WP: WP };   // for testing
})();
