/* Home page zoom (v97). No video: computed pictures of the Tandelbrot set are drawn on a canvas, each one sitting inside the one
   before it, so a steady enlargement looks like one endless dive. Same path, colours and speed as before; what is new is the
   sharpness: the large pictures are 3840 x 2160 (each point the mean of 16 computed ones), there is one for every HALF doubling,
   so nothing is ever enlarged by more than about 1.4, and the canvas follows the screen up to 3840 points across.
   Sets:  d  3840 x 2160, 51 pictures, half doublings, target at 64 % of the width   (large screens; on tablets each picture is
             brought down to 2880 x 1620 when it is unpacked, so that it takes no more memory than before)
          c  2880 x 1620, 26 pictures, doublings, target at 64 %                    (small windows, and whenever d is too much)
          e  1800 x 1200, 26 pictures, doublings, target in the middle              (phones; b = the old 1260 x 840, for data saving)
   Set d is about 30 MB for one round of 44 seconds. A connection too slow for that gets set c, which shows the same window. */
(function () {
  var box = document.querySelector(".hero .dive"), cvs = box && box.querySelector("canvas"), b = document.querySelector(".vidctl"), cv = document.getElementById("cval");
  if (!cvs || !cvs.getContext) return;
  var N = 24, MARGIN = 1.15, RATE = 0.55, X0 = 519;       // doublings; the pictures are 15 % wider than the view; doublings per second; zoom of the first view
  var dpr = window.devicePixelRatio || 1, con = navigator.connection || {}, save = !!con.saveData || /2g/.test(con.effectiveType || "");
  var small = Math.min(window.innerWidth, window.innerHeight) < 700 || window.innerWidth <= 860;
  var touch = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches), lowmem = navigator.deviceMemory && navigator.deviceMemory < 4;
  var SETS = { b: [1, .5, 2600, 2], e: [1, .5, 2600, 3], c: [1, .64, 2600, 2], d: [2, .64, 3840, 2] };   // pictures per doubling, target, most points across, most points per CSS pixel
  var name = small ? (save ? "b" : "e") : (!save && !lowmem && (box.clientWidth || window.innerWidth) * Math.min(dpr, 2) >= 1700 ? "d" : "c");
  var forced = /[?&]dive=([b-e])\b/.exec(location.search); if (forced) name = forced[1];
  var lite = touch ? { resizeWidth: 2880, resizeHeight: 1620, resizeQuality: "high" } : null;
  var PER, FX, capW, maxR, R, LAST, pic = {}, pads = [], got = 0, bytes = 0, t0 = 0, waits = 0;
  function use(n) {        // choose a set of pictures (again): what is loaded of another set is given back
    Object.keys(pic).forEach(function (k) { if (pic[k].full && pic[k].full.close) pic[k].full.close(); }); pic = {}; pads.forEach(function (p) { p.c.width = p.c.height = 1; }); pads = [];
    name = n; PER = SETS[n][0]; FX = SETS[n][1]; capW = n === "d" && lite ? 2600 : SETS[n][2]; maxR = SETS[n][3]; R = Math.pow(2, 1 / PER); LAST = N * PER; got = bytes = t0 = waits = 0;
  }
  use(name);
  var ctx = cvs.getContext("2d", { alpha: false }) || cvs.getContext("2d"), u = 0, sp = RATE, prev = 0, run = true, seen = true, drawn = false, txt = "";
  var ready = function (j) { return !!(pic[j] && pic[j].full); };
  function put(j, im, n, len) {
    if (n !== name) { if (im.close) im.close(); return; }
    if (n === "d" && lite && im.width > lite.resizeWidth) { if (im.close) im.close(); use("c"); return; }      // this browser does not bring pictures down: the lighter set
    pic[j] = { full: im, w: im.width, h: im.height };
    // set d only: the first four pictures tell how fast the connection is. Under 0.8 MB a second the dive would keep waiting, so the lighter set c takes over
    if (n === "d" && !forced && got >= 0 && len) { bytes += len; if (++got === 4) { got = -1; if (bytes / Math.max(1, performance.now() - t0) < .8e3) use("c"); } }
  }
  // the picture inside the current one needs soft edges: two spare canvases are enough (one more for the melt at the end)
  function soft(j) {
    var i, p = pic[j]; for (i = 0; i < pads.length; i++) if (pads[i].j === j) return pads[i].c;
    if (pads.length < 2) pads.push({ c: document.createElement("canvas") }); else pads.push(pads.shift());
    var s = pads[pads.length - 1], c = s.c, g; s.j = j; if (c.width !== p.w || c.height !== p.h) { c.width = p.w; c.height = p.h; } g = c.getContext("2d");
    g.globalCompositeOperation = "copy"; g.drawImage(p.full, 0, 0); g.globalCompositeOperation = "destination-in";
    [[p.w, 0], [0, p.h]].forEach(function (d) {
      var q = g.createLinearGradient(0, 0, d[0], d[1]); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(.06, "#000"); q.addColorStop(.94, "#000"); q.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = q; g.fillRect(0, 0, p.w, p.h);
    });
    return c;
  }
  function load(j) {
    if (pic[j]) return; var mine = pic[j] = {}, n = name, len = 0; if (!t0) t0 = performance.now();
    var url = box.dataset.src + n + ("0" + (j + PER)).slice(-2) + ".webp";
    var fail = function () { setTimeout(function () { if (pic[j] === mine) delete pic[j]; }, 2000); };   // asked for again by the next frame that needs it
    var plain = function () { var im = new Image(); im.onload = function () { put(j, im, n, len); }; im.onerror = fail; im.src = url; };
    if (!window.createImageBitmap || !window.fetch) { plain(); return; }
    fetch(url).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (f) { len = f.size; return n === "d" && lite ? createImageBitmap(f, lite) : createImageBitmap(f); }).then(function (im) { put(j, im, n, len); }).catch(plain);
  }
  function size() {
    var cw = box.clientWidth, r = Math.min(dpr, maxR, capW / Math.max(1, cw)), w = Math.round(cw * r), h = Math.round(box.clientHeight * r);
    if (w && h && (cvs.width !== w || cvs.height !== h)) { cvs.width = w; cvs.height = h; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; if (drawn) paint(); }
  }
  function place(p, s) { var f = Math.max(cvs.width / p.w, cvs.height / p.h) * MARGIN * s, w = p.w * f, h = p.h * f; return [(cvs.width - w) * FX, (cvs.height - h) / 2, w, h]; }
  function view(x) {      // the view after x doublings: picture j, and picture j + 1 inside it
    var q = x * PER, j = Math.min(Math.floor(q), LAST - 1), s = Math.pow(2, (q - j) / PER); if (!ready(j) || !ready(j + 1)) return;
    var a = place(pic[j], s), c = place(pic[j + 1], s / R), m = .065;        // the inner picture is solid from 6 % of its size inwards: the outer one is not drawn there
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cvs.width, cvs.height); ctx.rect(c[0] + m * c[2], c[1] + m * c[3], (1 - 2 * m) * c[2], (1 - 2 * m) * c[3]); ctx.clip("evenodd");
    ctx.drawImage(pic[j].full, a[0], a[1], a[2], a[3]); ctx.restore();
    ctx.drawImage(soft(j + 1), c[0], c[1], c[2], c[3]);
  }
  function paint() {
    view(u); var a = u - (N - 1);
    if (a > 0) { ctx.globalAlpha = a * a * (3 - 2 * a); view(u - N); ctx.globalAlpha = 1; }   // the last doubling melts into the beginning
    if (cv) { var e = Math.log(X0) / Math.LN10 + u * Math.log(2) / Math.LN10, k = Math.floor(e), t = e < 3 ? "zoom ×" + Math.round(Math.pow(10, e)) : "zoom ×" + Math.pow(10, e - k).toFixed(1) + "·10" + String(k).replace(/\d/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); if (t !== txt) { cv.textContent = t; txt = t; } }
  }
  function have(q) {      // is everything there for the view at step q (q counts pictures, not doublings)?
    if (q >= LAST) q -= LAST;
    var j = Math.min(Math.floor(q), LAST - 1); if (!ready(j) || !ready(j + 1)) return false;
    return q <= LAST - PER || (ready(j - LAST) && ready(j - LAST + 1));
  }
  function need() {       // the pictures for now and the next two seconds; the others are dropped
    var j = Math.floor(u * PER), want = [], i;
    for (i = 0; i <= PER + 1; i++) { if (j + i <= LAST) want.push(j + i); if (j + i - LAST >= -PER) want.push(j + i - LAST); }
    want.forEach(load); Object.keys(pic).forEach(function (k) { if (pic[k].full && want.indexOf(+k) < 0) { if (pic[k].full.close) pic[k].full.close(); delete pic[k]; } });
  }
  var slow = 0, cnt = -40, bad = 0;   // two spells slower than 30 pictures a second: the canvas gets fewer points (not below 1600 across), and after that the lighter set
  function step(now) {
    requestAnimationFrame(step); var raw = (now - prev) / 1000 || 0, dt = Math.min(.1, raw); prev = now; if (!seen && drawn) return;
    need(); if (!have(u * PER)) return;
    if (run) {
      var q = u * PER, nb = Math.floor(q) + 1, open = have(nb + 1e-6);       // a picture that has not arrived yet: slow down gently and wait in front of it
      var was = sp; sp += (RATE * (open ? 1 : Math.max(0, Math.min(1, (nb - q) / PER / .2))) - sp) * Math.min(1, dt * 6);
      if (name === "d" && !forced && was >= RATE * .3 && sp < RATE * .3 && ++waits >= 2) { use("c"); return; }     // had to wait twice: the lighter set
      var v = u + dt * sp; if (!open && v * PER >= nb) v = u;
      if (v >= N) v -= N; u = v;
      if (drawn && raw > 0 && raw < .25) {
        if (++cnt > 0) slow += raw;
        if (cnt >= 90) {
          var avg = slow / cnt; slow = 0; cnt = 0; bad = avg > .033 ? bad + 1 : 0;
          if (bad >= 2) { bad = 0; if (cvs.width > 1600) capW = Math.max(1600, Math.round(cvs.width * .75)); else if (name === "d" && !forced && avg > .05) { use("c"); return; } }
        }
      }
    } else if (drawn) return;
    size(); paint(); if (!drawn) { drawn = true; box.classList.add("on"); }
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }).observe(box);
  window.addEventListener("resize", size); size(); requestAnimationFrame(step);
  if (b) { var lab = function () { b.textContent = run ? "\u275a\u275a" : "\u25b6"; b.setAttribute("aria-label", (run ? "Pause" : "Play") + " the zoom"); }; lab(); b.addEventListener("click", function (e) { e.stopPropagation(); run = !run; lab(); }); }
  cvs.diveState = function () { return { u: u, run: run, set: name, cap: capW, w: cvs.width, h: cvs.height, have: Object.keys(pic).filter(ready).map(Number), jump: function (x) { u = x; if (!run) { need(); if (have(u * PER)) { size(); paint(); } } } }; };   // for tests
})();
