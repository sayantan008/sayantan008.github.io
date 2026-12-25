/* Guided zoom stories (v84). The page scrolls, the picture dives. The buttons, a pinch and the keys + and - do the same:
   they move the page to the matching place, so all of them can be mixed.
   Still k (0 ... 36) is 2^k times deeper than the opening view and keeps the end point at the same place on the
   screen. The 4K stills (3840 x 2160, each averaged from a 15360 x 8640 render) of one method sit one after the
   other in <slug>-4k.bin (two files if one would be too large), their 1920 x 1080 copies in <slug>-hd.bin (for phones, small screens, data saving and
   low-memory devices); the zooms added in v78 keep both sizes in one file, <slug>.bin; the 1920 x 1080 stills of the zooms added in v84 share the file dives-84-hd.bin, and their
   4K stills are AVIF pictures in <slug>-4k.bin. If the 4K file is missing, or the browser cannot show its pictures, the page uses the
   1920 x 1080 stills instead. The page asks the server only for the bytes of the stills it needs; if the server sends the
   whole file instead, that copy is used for all of them. */
(function () {
  "use strict";
  var story = document.querySelector("[data-zoomstory]"); if (!story) return;
  var stick = story.querySelector(".zs-stick"), cv = story.querySelector("canvas"), dep = story.querySelector(".zs-depth"),
    hint = story.querySelector(".zs-hint"), caps = [].slice.call(story.querySelectorAll(".zs-cap")), cfg = JSON.parse(story.dataset.zoomstory);
  var N = 36, AR = 16 / 9, FX = cfg.x, FY = cfg.y;                        // where the end point sits in every still
  var con = navigator.connection, dpr = function () { return Math.min(window.devicePixelRatio || 1, 2); };
  var big = !(con && con.saveData) && !(navigator.deviceMemory < 4) && Math.max(screen.width, screen.height * AR, innerWidth) * dpr() > 2100;
  var pack, off, file;                                                     // where still k starts, and in which file
  function use(p) { pack = p; off = []; file = []; p.files.forEach(function (f, j) { var at = f.at || 0; f.len.forEach(function (n) { file.push(j); off.push([at, at += n]); }); }); }
  use(big ? cfg.big : cfg.small);
  var coarse = window.matchMedia && matchMedia("(pointer:coarse)").matches, keep = coarse ? 2 : 3;
  var im = [], blob = [], whole = [], stops = caps.map(function (c) { return +c.dataset.k; }),
    look = caps.map(function (c) { return c.dataset.x ? +c.dataset.x : FX; }), raf = 0, tries = [];
  var nav = document.querySelector("header.nav"), n = stops.length - 1, cur = 0, now = 0, held = null;   // depth, place in the story, place set by a button

  // where the camera is at place t (0 ... 1): it rests at every stop, but starts moving with the first bit of scrolling
  function place(t) {
    var seg = Math.min(n - 1, Math.floor(t * n)), u = t * n - seg, a = seg ? .22 : .02, e = Math.max(0, Math.min(1, (u - a) / (.78 - a)));
    e = seg ? e * e * (3 - 2 * e) : e * (2 - e); return { seg: seg, u: u, e: e, d: stops[seg] + (stops[seg + 1] - stops[seg]) * e };
  }
  function placeOf(d) {                                                    // the other way round
    for (var j = 0; j <= n; j++) if (Math.abs(d - stops[j]) < .004) return j / n;
    var a = 0, b = 1; for (var i = 0; i < 40; i++) { var m = (a + b) / 2; if (place(m).d < d) a = m; else b = m; } return (a + b) / 2;
  }

  function bytes(k) {                                                      // a promise of the k-th still as a blob
    if (blob[k]) return blob[k];
    var j = file[k], a = off[k][0], z = off[k][1], type = pack.files[j].type || "image/webp", cut = function (b) { return b.slice(a, z, type); };
    var p = whole[j] ? whole[j].then(cut) : fetch(pack.files[j].url, { headers: { Range: "bytes=" + a + "-" + (z - 1) } }).then(function (r) {
      if (r.status === 206) return r.blob().then(function (b) {
        if (b.size !== z - a) throw new Error("wrong length"); return b.slice(0, b.size, type); });
      if (!r.ok) { var bad = new Error(r.status); bad.gone = r.status === 404; throw bad; }
      if (whole[j]) { if (r.body && r.body.cancel) r.body.cancel(); } else whole[j] = r.blob();
      return whole[j].then(cut);
    });
    blob[k] = p; p.catch(function () { if (blob[k] === p) { blob[k] = null; whole[j] = null; } }); return p;
  }
  function load(k) {
    if (k < 0 || k > N || im[k] != null || tries[k] > 3) return;
    var slot = im[k] = { el: null, src: "" };
    bytes(k).then(function (b) {
      if (im[k] !== slot) return;
      var i = new Image(); i.decoding = "async"; slot.src = URL.createObjectURL(b);
      i.onload = function () { slot.el = i; queue(); }; i.onerror = function () { smaller(slot, k); }; i.src = slot.src;
    }, function (e) { if (e && e.gone) smaller(slot, k); else fail(k, slot); });
  }
  function smaller(slot, k) {                                              // no 4K stills here: start again with the smaller ones
    if (im[k] !== slot) return; if (pack === cfg.small) return fail(k, slot);
    for (var i = 0; i <= N; i++) if (im[i]) drop(i);
    blob = []; whole = []; tries = []; use(cfg.small); queue();
  }
  function fail(k, slot) {                                                 // try again a little later, three times at most
    if (im[k] !== slot) return; tries[k] = (tries[k] || 0) + 1; blob[k] = null;
    setTimeout(function () { if (im[k] === slot) drop(k); queue(); }, 800 * tries[k]);
  }
  function drop(k) { var s = im[k]; im[k] = null; if (s && s.src) URL.revokeObjectURL(s.src); }
  function draw() {
    var top = nav ? nav.offsetHeight : 0, tall = window.innerHeight - top;               // Safari hides its bars while scrolling: follow the real height
    if (stick.style.top !== top + "px" || stick.offsetHeight !== tall) { stick.style.top = top + "px"; stick.style.height = tall + "px"; }
    var box = story.getBoundingClientRect(), H = stick.clientHeight, W = stick.clientWidth;
    if (box.top > innerHeight * 1.5 || box.bottom < 0) return;
    var t = Math.max(0, Math.min(1, -(box.top - top) / (box.height - H)));
    if (held != null) { if (Math.abs(held - t) * (box.height - H) < 3) t = held; else held = null; }   // a pixel of scrolling is coarser than the camera
    var p = place(t), seg = p.seg, u = p.u, e = p.e, d = p.d; cur = d; now = t;
    var r = dpr(), cw = Math.round(W * r), ch = Math.round(H * r); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    var x = cv.getContext("2d"); x.setTransform(r, 0, 0, r, 0, 0); x.imageSmoothingQuality = "high";
    var k0 = Math.min(N, Math.floor(d)), base = Math.max(W, H * AR),
      // where the end point goes on the screen; on a tall screen the picture also moves sideways to what the caption is about
      at = function (j) { return Math.max(W - base * (1 - FX), Math.min(base * FX, W * .5 + (FX - look[j]) * base)); },
      ax = at(seg) + (at(seg + 1) - at(seg)) * e, ay = Math.max(H - base / AR * (1 - FY), Math.min(base / AR * FY, H * .5));
    [k0, k0 + 1, k0 - 1, k0 + 2].concat(coarse ? [] : [k0 + 3]).forEach(load);
    im.forEach(function (s, k) { if (s && Math.abs(k - k0) > keep) drop(k); });   // let far stills go
    // the next still lies on top and fades in on the way, so that at a stop there is one picture and no seam
    var fr = Math.max(0, (d - k0 - .25) / .75); fr = fr * fr * (3 - 2 * fr);
    for (var k = Math.max(0, k0 - 1); k <= Math.min(N, k0 + 1); k++) {
      var i = im[k] && im[k].el; if (!i) continue;
      var w = base * Math.pow(2, d - k), h = w / AR; x.globalAlpha = k > k0 ? fr : 1; x.drawImage(i, ax - w * FX, ay - h * FY, w, h);
    }
    x.globalAlpha = 1;
    var by = Math.pow(2, d); dep.textContent = "× " + (by > 1.04 && by < 9.95 ? by.toFixed(1) : Math.round(by).toLocaleString("en"));
    var on = u < .27 ? seg : u > .73 ? seg + 1 : -1; caps.forEach(function (c, j) { c.classList.toggle("on", j === on); });
    minus.disabled = d <= stops[0]; plus.disabled = d >= stops[n];
    if (hint) hint.classList.toggle("off", t > .02);
  }
  function queue() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; draw(); }); }

  /* ---- buttons, pinch, keys ---- */
  function to(d) {                                                         // take the camera to depth d
    d = Math.max(stops[0], Math.min(stops[n], d)); var t = placeOf(d), box = story.getBoundingClientRect(), top = nav ? nav.offsetHeight : 0;
    held = t; window.scrollTo({ top: Math.round(window.scrollY + box.top - top + t * (box.height - stick.clientHeight)), behavior: "instant" }); cur = d; queue();
  }
  var move = 0, goal = 0, speed = 0, last = 0, pressed = 0, playing = false, rest = 0, still = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  function run(ts) {
    if (!move) return; var dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts;
    if (pressed && ts - pressed > 380) { goal = speed > 0 ? stops[n] : stops[0]; }                       // held down: keep going
    if (rest > ts) { requestAnimationFrame(run); return; }
    var left = goal - cur, v = (pressed && ts - pressed > 380) || playing ? 2.4 : 3 * Math.min(1, .25 + Math.abs(left)), step = Math.min(Math.abs(left), v * dt);
    var a = cur, b = a + (left < 0 ? -step : step);
    if (playing) for (var j = 1; j <= n; j++) if (a < stops[j] - .004 && b >= stops[j] - .004) { b = stops[j]; rest = ts + 4200; }   // time to read the caption
    to(b);
    if (Math.abs(goal - b) < .002 && !(pressed && b > stops[0] && b < stops[n])) { halt(); return; }
    requestAnimationFrame(run);
  }
  function start(g, s) { goal = Math.max(stops[0], Math.min(stops[n], g)); speed = s; if (still) { to(goal); return; } if (!move) { move = 1; last = 0; requestAnimationFrame(function (ts) { last = ts; run(ts); }); } }
  function halt() { move = 0; rest = 0; pressed = 0; if (playing) { playing = false; face(); } }
  function button(label, text, cls) { var b = document.createElement("button"); b.type = "button"; b.className = cls || ""; b.setAttribute("aria-label", label); b.title = label; b.textContent = text; box.appendChild(b); return b; }
  var box = document.createElement("div"); box.className = "zs-tools"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Zoom");
  var plus = button("Zoom in", "+"), minus = button("Zoom out", "−"), play = button("Play the whole dive", "", "zs-play"); stick.appendChild(box);
  function face() { play.innerHTML = playing ? '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'; var l = playing ? "Pause" : "Play the whole dive"; play.title = l; play.setAttribute("aria-label", l); }
  face();
  [[plus, 1], [minus, -1]].forEach(function (q) {
    var b = q[0], s = q[1], base;
    b.addEventListener("pointerdown", function (e) { if (e.button) return; if (playing) halt(); base = move && speed === s ? goal : Math.round(cur); pressed = performance.now(); start(base + s, s); });
    ["pointerup", "pointercancel", "pointerleave", "blur"].forEach(function (ev) { b.addEventListener(ev, function () {
      if (!pressed) return; var long = performance.now() - pressed > 380; pressed = 0; if (long) goal = s > 0 ? Math.min(stops[n], Math.ceil(cur)) : Math.max(stops[0], Math.floor(cur)); }); });
    b.addEventListener("click", function (e) { if (e.detail === 0) start(Math.round(cur) + s, s); });    // keyboard and screen readers
    b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  });
  play.addEventListener("click", function () { if (playing) { halt(); return; } halt(); playing = true; face(); if (cur >= stops[n] - .01) to(stops[0]); start(stops[n], 1); });
  stick.addEventListener("wheel", function (e) { if (move) halt(); if (e.ctrlKey) { e.preventDefault(); to(cur - e.deltaY * .02); } }, { passive: false });
  var pin = null, span = function (e) { return Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); };
  stick.addEventListener("touchstart", function (e) { if (e.target.closest(".zs-tools")) return; if (move) halt(); if (e.touches.length === 2) { e.preventDefault(); pin = { s: span(e), d: cur }; } }, { passive: false });
  stick.addEventListener("touchmove", function (e) { if (pin && e.touches.length === 2) { e.preventDefault(); to(pin.d + 1.5 * Math.log(span(e) / pin.s) / Math.LN2); } }, { passive: false });
  stick.addEventListener("touchend", function (e) { if (e.touches.length < 2) pin = null; });
  var gd = 0; stick.addEventListener("gesturestart", function (e) { e.preventDefault(); gd = cur; });      // a trackpad pinch in Safari
  stick.addEventListener("gesturechange", function (e) { e.preventDefault(); if (!pin && !coarse) to(gd + 1.5 * Math.log(e.scale) / Math.LN2); });
  addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; var b = story.getBoundingClientRect(); if (b.top > innerHeight / 2 || b.bottom < innerHeight / 2) return;
    if (e.key === "+" || e.key === "=") { e.preventDefault(); start((move && speed > 0 ? goal : Math.round(cur)) + 1, 1); } else if (e.key === "-") { e.preventDefault(); start((move && speed < 0 ? goal : Math.round(cur)) - 1, -1); }
  });
  if (hint) hint.textContent = "Scroll, or press +";

  addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); queue();
  var pick = document.getElementById("zs-pick"); if (pick) pick.addEventListener("change", function () { location.href = pick.value; });
})();
