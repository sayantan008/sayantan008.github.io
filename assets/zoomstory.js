/* Guided zoom stories (v76). The page scrolls, the picture dives.
   Still k (0 ... 36) is 2^k times deeper than the opening view and keeps the end point at the same place on the
   screen. The 4K stills (3840 x 2160, each averaged from a 15360 x 8640 render) of one method sit one after the
   other in <slug>-4k.bin (two files if one would be too large), their 1920 x 1080 copies in <slug>-hd.bin (for phones, small screens, data saving and
   low-memory devices). The page asks the server only for the bytes of the stills it needs; if the server sends the
   whole file instead, that copy is used for all of them. */
(function () {
  "use strict";
  var story = document.querySelector("[data-zoomstory]"); if (!story) return;
  var stick = story.querySelector(".zs-stick"), cv = story.querySelector("canvas"), dep = story.querySelector(".zs-depth"),
    hint = story.querySelector(".zs-hint"), caps = [].slice.call(story.querySelectorAll(".zs-cap")), cfg = JSON.parse(story.dataset.zoomstory);
  var N = 36, AR = 16 / 9, FX = cfg.x, FY = cfg.y;                        // where the end point sits in every still
  var con = navigator.connection, dpr = function () { return Math.min(window.devicePixelRatio || 1, 2); };
  var big = !(con && con.saveData) && !(navigator.deviceMemory < 4) && Math.max(screen.width, screen.height * AR, innerWidth) * dpr() > 2100;
  var pack = big ? cfg.big : cfg.small, off = [], file = [];               // where still k starts, and in which file
  pack.files.forEach(function (f, j) { var at = 0; f.len.forEach(function (n) { file.push(j); off.push([at, at += n]); }); });
  var coarse = window.matchMedia && matchMedia("(pointer:coarse)").matches, keep = coarse ? 2 : 3;
  var im = [], blob = [], whole = [], stops = caps.map(function (c) { return +c.dataset.k; }),
    look = caps.map(function (c) { return c.dataset.x ? +c.dataset.x : FX; }), raf = 0, tries = [];
  var nav = document.querySelector("header.nav");

  function bytes(k) {                                                      // a promise of the k-th still as a blob
    if (blob[k]) return blob[k];
    var j = file[k], a = off[k][0], z = off[k][1], cut = function (b) { return b.slice(a, z, "image/webp"); };
    var p = whole[j] ? whole[j].then(cut) : fetch(pack.files[j].url, { headers: { Range: "bytes=" + a + "-" + (z - 1) } }).then(function (r) {
      if (r.status === 206) return r.blob().then(function (b) {
        if (b.size !== z - a) throw new Error("wrong length"); return b.slice(0, b.size, "image/webp"); });
      if (!r.ok) throw new Error(r.status);
      if (whole[j]) { if (r.body && r.body.cancel) r.body.cancel(); } else whole[j] = r.blob();
      return whole[j].then(cut);
    });
    blob[k] = p; p.catch(function () { blob[k] = null; whole[j] = null; }); return p;
  }
  function load(k) {
    if (k < 0 || k > N || im[k] != null || tries[k] > 3) return;
    var slot = im[k] = { el: null, src: "" };
    bytes(k).then(function (b) {
      if (im[k] !== slot) return;
      var i = new Image(); i.decoding = "async"; slot.src = URL.createObjectURL(b);
      i.onload = function () { slot.el = i; queue(); }; i.onerror = function () { fail(k, slot); }; i.src = slot.src;
    }, function () { fail(k, slot); });
  }
  function fail(k, slot) {                                                 // try again a little later, three times at most
    tries[k] = (tries[k] || 0) + 1; blob[k] = null;
    setTimeout(function () { if (im[k] === slot) drop(k); queue(); }, 800 * tries[k]);
  }
  function drop(k) { var s = im[k]; im[k] = null; if (s && s.src) URL.revokeObjectURL(s.src); }
  function draw() {
    var top = nav ? nav.offsetHeight : 0;
    if (stick.style.top !== top + "px") { stick.style.top = top + "px"; stick.style.height = "calc(100svh - " + top + "px)"; }
    var box = story.getBoundingClientRect(), H = stick.clientHeight, W = stick.clientWidth;
    if (box.top > innerHeight * 1.5 || box.bottom < 0) return;
    var t = Math.max(0, Math.min(1, -(box.top - top) / (box.height - H))), n = stops.length - 1,
      seg = Math.min(n - 1, Math.floor(t * n)), u = t * n - seg, e = Math.max(0, Math.min(1, (u - .22) / .56)),
      d = stops[seg] + (stops[seg + 1] - stops[seg]) * e * e * (3 - 2 * e);   // depth in doublings; it rests at every stop
    var r = dpr(), cw = Math.round(W * r), ch = Math.round(H * r); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    var x = cv.getContext("2d"); x.setTransform(r, 0, 0, r, 0, 0); x.imageSmoothingQuality = "high";
    var k0 = Math.min(N, Math.floor(d)), base = Math.max(W, H * AR),
      // where the end point goes on the screen; on a tall screen the picture also moves sideways to what the caption is about
      at = function (j) { return Math.max(W - base * (1 - FX), Math.min(base * FX, W * .5 + (FX - look[j]) * base)); },
      ax = at(seg) + (at(seg + 1) - at(seg)) * e * e * (3 - 2 * e), ay = Math.max(H - base / AR * (1 - FY), Math.min(base / AR * FY, H * .5));
    [k0, k0 + 1, k0 - 1, k0 + 2].concat(coarse ? [] : [k0 + 3]).forEach(load);
    im.forEach(function (s, k) { if (s && Math.abs(k - k0) > keep) drop(k); });   // let far stills go
    // the next still lies on top and fades in on the way, so that at a stop there is one picture and no seam
    var fr = Math.max(0, (d - k0 - .25) / .75); fr = fr * fr * (3 - 2 * fr);
    for (var k = Math.max(0, k0 - 1); k <= Math.min(N, k0 + 1); k++) {
      var i = im[k] && im[k].el; if (!i) continue;
      var w = base * Math.pow(2, d - k), h = w / AR; x.globalAlpha = k > k0 ? fr : 1; x.drawImage(i, ax - w * FX, ay - h * FY, w, h);
    }
    x.globalAlpha = 1;
    dep.textContent = "× " + Math.round(Math.pow(2, d)).toLocaleString("en");
    var on = u < .27 ? seg : u > .73 ? seg + 1 : -1; caps.forEach(function (c, j) { c.classList.toggle("on", j === on); });
    if (hint) hint.classList.toggle("off", t > .02);
  }
  function queue() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; draw(); }); }
  addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); queue();
  var pick = document.getElementById("zs-pick"); if (pick) pick.addEventListener("change", function () { location.href = pick.value; });
})();
