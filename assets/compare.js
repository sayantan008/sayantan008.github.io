/* Compare two methods (v76): one window, two root-finding methods, a divider to drag.
   The picture and the arithmetic come from rootlab.js. */
(function () {
  "use strict";
  var root = document.querySelector("[data-duo]"); if (!root) return;
  var L = window.RootLab; if (!L || !L.GL) { root.classList.add("nogl"); return; }
  var $ = function (q) { return root.querySelector(q); }, M = L.METHODS, F5 = L.FUNCS.slice(0, 5), PI = Math.PI;
  var TEX = ["\\sin z", "z^3 - 1", "z^4 - 1", "z^3 - 2z + 2", "z^6 + z^3 - 1"];
  var s = { m: 0, m2: 10, f: 0, p: 1, c: [PI / 2, 0], w: 3.2, split: .5 }, timer;
  var stage = $(".duo-stage"), bar = $(".duo-bar");

  function dot(x, p) { x.beginPath(); x.arc(p[0], p[1], 4.5, 0, 7); x.fillStyle = "#fff"; x.fill(); x.lineWidth = 2; x.strokeStyle = "#04060d"; x.stroke(); }
  function roots(x, v) {
    var F = L.FUNCS[s.f], R = F.r || Array.from({ length: 41 }, function (_, i) { return [(i - 20) * PI, 0]; });
    R.forEach(function (r) { var p = v.toP(r); if (p[0] > -10 && p[1] > -10 && p[0] < v.W + 10 && p[1] < v.H + 10) dot(x, p); });
  }
  var view = new L.View(stage, s, { drawn: function () { clearTimeout(timer); timer = setTimeout(stats, 200); }, over: roots });

  // 40 x 40 starting points across the window, each followed in double precision
  function stats() {
    var F = L.FUNCS[s.f], h = s.w * view.H / view.W;
    [[s.m, ".duo-ca", ".duo-cas", ".duo-ta"], [s.m2, ".duo-cb", ".duo-cbs", ".duo-tb"]].forEach(function (q) {
      var m = q[0], a = [], ok;
      for (var i = 0; i < 40; i++) for (var j = 0; j < 40; j++) {
        var o = L.orbitJS(m, F, [s.c[0] + s.w * ((i + .5) / 40 - .5), s.c[1] + h * ((j + .5) / 40 - .5)]);
        if (o.root != null) a.push(o.steps);
      }
      // a few points next to a pole are thrown very far and need thousands of steps, so give the middle value, not the average
      ok = a.length; a.sort(function (x, y) { return x - y; });
      var at = function (p) { return a[Math.ceil(p * ok) - 1]; }, n = at(.5), n9 = at(.9), e = M[m].ev;
      $(q[3]).textContent = M[m].n;
      $(q[1]).textContent = ok ? n + (n === 1 ? " step" : " steps") : "No roots found";
      $(q[2]).textContent = e + " evaluation" + (e > 1 ? "s" : "") + " per step" + (ok ? ", so " + n * e + " in all. Nine points in ten need at most " + n9 + (n9 === 1 ? " step. " : " steps. ") : ". ") + (ok / 16).toFixed(ok === 1600 ? 0 : 1) + "% of points reach a root.";
    });
  }

  function split(x) {
    s.split = Math.max(.02, Math.min(.98, x)); bar.style.left = s.split * 100 + "%";
    bar.setAttribute("aria-valuenow", Math.round(s.split * 100)); view.draw(true);
  }
  bar.addEventListener("pointerdown", function (e) { bar.setPointerCapture(e.pointerId); });
  bar.addEventListener("pointermove", function (e) { if (e.buttons) { var r = stage.getBoundingClientRect(); split((e.clientX - r.left) / r.width); } });
  bar.addEventListener("keydown", function (e) { var d = { ArrowLeft: -.03, ArrowRight: .03 }[e.key]; if (d) { e.preventDefault(); split(s.split + d); } });

  [["#duo-a", "m"], ["#duo-b", "m2"]].forEach(function (q) {
    var sel = $(q[0]); [0, 1, 16, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].forEach(function (i) { sel.add(new Option(M[i].n, i)); }); sel.value = s[q[1]];
    sel.addEventListener("change", function () { s[q[1]] = +sel.value; view.draw(); });
  });

  var box = $(".duo-f"), btns = F5.map(function (F, i) {
    var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", F.n);
    if (window.katex) { try { window.katex.render(TEX[i], b, { throwOnError: false }); } catch (e) { b.textContent = F.n; } } else b.textContent = F.n;
    b.addEventListener("click", function () { pick(i); s.f = i; s.c = F.c.slice(); s.w = F.w; view.home = { c: F.c.slice(), w: F.w }; view.draw(); });
    box.appendChild(b); return b;
  });
  function pick(i) { btns.forEach(function (b, j) { b.classList.toggle("on", i === j); b.setAttribute("aria-pressed", i === j); }); }
  pick(0);

  root.querySelectorAll("[data-duo-act]").forEach(function (b) {
    b.addEventListener("click", function () { var a = b.dataset.duoAct; if (a === "zin") view.zoom(.6); else if (a === "zout") view.zoom(1 / .6); else view.reset(); });
  });
})();
