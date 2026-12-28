// Site search. The list of everything on the site is /assets/search-index.js (loaded when the search is opened first).
// The search runs in the reader's browser: nothing that is typed is sent anywhere.
(function () {
  "use strict";
  var ME = document.currentScript && document.currentScript.src || "", INDEX = "/assets/search-index.js?v=" + ((/[?&]v=(\d+)/.exec(ME) || [0, 2])[1]), KIND = { m: "Methods and videos", n: "Notes", r: "Papers", g: "Pictures", p: "Pages and explorers" }, ORDER = ["m", "n", "r", "p", "g"];
  var FIRST = { m: 4, n: 3, r: 3, p: 3, g: 6 }, WEIGHT = { m: 1.25, n: 1.1, r: 1.15, p: 1, g: .85 };
  var STOP = " a an and are as at be by do does for from how i in is it its of on or that the there this to was what when where which who why with ";
  var SOFT = " method methods video videos picture pictures image images note notes paper papers zoom zooms fractal fractals formula sin z pi page ";
  var BOOST = { video: "m", videos: "m", method: "m", methods: "m", picture: "g", pictures: "g", image: "g", images: "g", still: "g", paper: "r", papers: "r", pdf: "r", arxiv: "r", preprint: "r", note: "n", notes: "n", page: "p" };
  var TRY = ["Newton", "Halley", "order 5", "no derivative", "Mandelbrot", "black areas", "What is a Julia set?", "internal rays", "Hénon"];
  var D, inp, out, chips, stat, E = null, vocab = [], cur = "all", timer, asked = false;

  function fold(s) {
    return String(s).toLowerCase().replace(/[\u2019\u2018`]/g, "'").replace(/ø/g, "o").replace(/ß/g, "ss").replace(/π/g, " pi ")
      .normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/'s\b/g, "");
  }
  var SAME = { schroeder: "schroder", disc: "disk", discs: "disks", color: "colour", colors: "colours", center: "centre", centers: "centres", sine: "sin", cosine: "cos", resume: "cv" };
  function words(s) { return (fold(s).match(/\d+(?:\.\d+)?|[a-z]+\d*|[α-ω]/g) || []).map(function (w) { return SAME.hasOwnProperty(w) ? SAME[w] : w; }); }
  function line(s) { return " " + words(s).join(" ") + " "; }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  function prepare(list) {
    var seen = {};
    E = list.map(function (e) {
      e.T = line(e.p || e.t); e.A = line(e.a || ""); e.S = line((e.s || "") + " " + (e.d || "")); e.B = line(e.b || e.w || "");
      (e.T + e.A).split(" ").forEach(function (w) { if (w.length > 3) seen[w] = 3; });
      e.S.split(" ").forEach(function (w) { if (w.length > 3 && !seen[w]) seen[w] = 1; });
      return e;
    });
    vocab = Object.keys(seen).map(function (w) { return [w, seen[w]]; });
  }
  function hit(l, q, whole, start, part) {          // points for the word q in a line of words
    if (l.indexOf(" " + q + " ") >= 0) return whole;
    if (q.length < 2 || /^\d/.test(q)) return 0;    // "5" must be 5, not 50
    if (l.indexOf(" " + q) >= 0) return start;
    return part && q.length > 3 && l.indexOf(q) >= 0 ? part : 0;
  }
  function word(e, q) {
    var s = Math.max(hit(e.T, q, 12, 8, 4), hit(e.A, q, 7, 5, 0), hit(e.S, q, 4, 2.5, 1.2), hit(e.B, q, 1.5, 1, 0));
    if (!s && q.length > 4 && /s$/.test(q)) s = .9 * word(e, q.slice(0, -1));
    return s;
  }
  function dist(a, b, max) {                        // typing mistakes between two words (a swap of neighbours counts once)
    if (Math.abs(a.length - b.length) > max) return 99;
    var p2, p = [], c, i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      c = [i]; var low = i;
      for (j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
        if (c[j] < low) low = c[j];
      }
      if (low > max) return 99; p2 = p; p = c;
    }
    return p[b.length];
  }
  function near(q) {
    if (q.length < 4 || /\d/.test(q)) return null;
    var max = q.length < 7 ? 1 : 2, best = null, bs = 99;
    vocab.forEach(function (v) {
      var d = dist(q, v[0], max); if (d > max && v[0].length > q.length) d = dist(q, v[0].slice(0, q.length), max) + .4;
      if (d > max + .4) return; d -= v[1] * .1 + (v[0][0] === q[0] ? .3 : 0); if (d < bs) { bs = d; best = v[0]; }
    });
    return best;
  }
  function find(text) {
    var all = words(text), q = all.filter(function (w) { return STOP.indexOf(" " + w + " ") < 0; }), fixed = false, boost = {};
    if (!q.length) q = all; if (!q.length) return { list: [], q: [] };
    q = q.map(function (w) { if (E.some(function (e) { return word(e, w) > 0; })) return w; var n = near(w); if (n) { fixed = true; return n; } return w; });
    q.forEach(function (w) { if (BOOST[w]) boost[BOOST[w]] = 1; });
    var must = q.filter(function (w) { return SOFT.indexOf(" " + w + " ") < 0; }); if (!must.length) must = q;
    function run(any) {
      var r = [];
      E.forEach(function (e) {
        var s = 0, miss = 0, i, x;
        for (i = 0; i < q.length; i++) { x = word(e, q[i]); if (must.indexOf(q[i]) < 0) s += x * .25; else if (x) s += x; else miss++; }
        if (miss && (!any || miss === must.length)) return;
        for (i = 1; i < q.length; i++) { var two = " " + q[i - 1] + " " + q[i]; if (e.T.indexOf(two) >= 0) s += 8; else if ((e.S + e.A).indexOf(two + " ") >= 0) s += 6; else if (e.B.indexOf(two + " ") >= 0) s += 2; }
        if (e.T.indexOf(" " + must.join(" ")) === 0) s += 4;
        s += 3 * must.filter(function (w) { return e.T.indexOf(" " + w) >= 0; }).length / (e.T.split(" ").length - 2);
        r.push([s * WEIGHT[e.k] * (boost[e.k] ? 1.4 : 1) / (1 + miss), e]);
      });
      return r.sort(function (a, b) { return b[0] - a[0]; });
    }
    var list = run(false), part = false; if (!list.length && must.length > 1) { list = run(true); part = list.length > 0; }
    return { list: list, q: must, said: fixed ? q.join(" ") : "", part: part };
  }

  function marked(parent, text, q) {                // text with the words that were found in bold
    var re = /[\p{L}\p{N}]+/gu, m, at = 0;
    while ((m = re.exec(text))) {
      var w = words(m[0])[0] || "", ok = q.some(function (x) { return /^\d/.test(x) || x.length < 2 ? w === x : w.indexOf(x) === 0 || (x.length > 4 && /s$/.test(x) && w === x.slice(0, -1)); });
      if (!ok) continue; parent.appendChild(document.createTextNode(text.slice(at, m.index))); parent.appendChild(el("mark", "", m[0])); at = m.index + m[0].length;
    }
    parent.appendChild(document.createTextNode(text.slice(at))); return parent;
  }
  function extract(e, q) {                          // the sentence that holds the word, if the short text does not
    if (!e.b || (e.d && q.some(function (w) { return hit(line(e.d) + e.T, w, 1, 1, 0); }))) return e.d || cut(e.b, 0);
    var ss = e.b.split(/(?<=[.!?]) (?=[A-Z])/), best = 0, n = 0;
    ss.forEach(function (s, i) { var l = line(s), c = q.filter(function (w) { return hit(l, w, 1, 1, 0); }).length; if (c > n) { n = c; best = i; } });
    return n ? cut(ss.slice(best, best + 2).join(" "), best) : e.d || cut(e.b, 0);
  }
  function cut(s, i) { if (s.length > 190) s = s.slice(0, 190).replace(/\s+\S*$/, "") + " …"; return (i ? "… " : "") + s; }
  function picture(e) { var i = el("img"); i.src = e.i; i.alt = ""; i.loading = "lazy"; i.decoding = "async"; return i; }
  function row(e, q) {
    var r = el("div", "sr-row sr-" + e.k), a = el("a", "sr-a"); a.href = e.u;
    if (e.k === "g") { a.appendChild(picture(e)); a.appendChild(el("b", "", e.t)); r.appendChild(a); return r; }
    if (e.i) { var im = el("span", "sr-im"); im.appendChild(picture(e)); a.appendChild(im); }
    var t = el("span", "sr-tx"); t.appendChild(el("b", "", e.t)); if (e.s) t.appendChild(el("small", "", e.s));
    t.appendChild(marked(el("span", "sr-d"), e.k === "m" ? cut(e.d, 0) : extract(e, q), q)); a.appendChild(t); r.appendChild(a);
    if (e.l) { var l = el("div", "sr-l"); e.l.forEach(function (x) { var b = el("a", "", x[0]); b.href = x[1]; l.appendChild(b); }); r.appendChild(l); }
    return r;
  }
  function chip(id, text, n) { var b = el("button", cur === id ? "on" : "", text); b.type = "button"; b.setAttribute("aria-pressed", cur === id); if (n != null) b.appendChild(el("small", "", n)); b.addEventListener("click", function () { cur = id; draw(); D.querySelector(".sr-out").scrollTop = 0; }); return b; }
  function start() {
    chips.hidden = true; stat.textContent = ""; var a = el("div", "sr-start"); a.appendChild(el("p", "sr-h", "Try"));
    var t = el("div", "sr-try"); TRY.forEach(function (w) { var b = el("button", "", w); b.type = "button"; b.addEventListener("click", function () { inp.value = w; cur = "all"; draw(); }); t.appendChild(b); }); a.appendChild(t);
    a.appendChild(el("p", "sr-tip", "A name, a property such as “order 5”, or a word from a note. Small typing mistakes are fine.")); out.appendChild(a);
  }
  function draw() {
    out.textContent = ""; var v = inp.value.trim(); D.querySelector(".sr-clear").hidden = !v; if (!v) { start(); return; }
    if (!E) { chips.hidden = true; stat.textContent = asked === "failed" ? "The search list could not be loaded. Please check your connection and try again." : "Loading …"; return; }
    var f = find(v), by = {}; f.list.forEach(function (x) { (by[x[1].k] = by[x[1].k] || []).push(x); });
    if (cur !== "all" && !by[cur]) cur = "all";
    chips.textContent = ""; chips.hidden = !f.list.length;
    if (f.list.length) { chips.appendChild(chip("all", "All", f.list.length)); ORDER.forEach(function (k) { if (by[k]) chips.appendChild(chip(k, KIND[k], by[k].length)); }); }
    stat.textContent = !f.list.length ? "Nothing found for “" + v + "”. Try a shorter word, or the name of a method." : f.said ? "Showing results for “" + f.said + "”." : f.part ? "No page has all of these words. The closest ones:" : "";
    D.querySelector(".sr-count").textContent = f.list.length === 1 ? "1 result" : f.list.length + " results";
    if (!f.list.length) return;
    var ks = cur === "all" ? ORDER.filter(function (k) { return by[k]; }).sort(function (a, b) { return by[b][0][0] - by[a][0][0]; }) : [cur];
    ks.forEach(function (k) {
      var s = el("section", "sr-g"), n = cur === "all" ? FIRST[k] : 200, h = el("h2", "sr-h", KIND[k]); s.appendChild(h);
      var box = el("div", k === "g" ? "sr-pics" : "sr-rows"); by[k].slice(0, n).forEach(function (x) { box.appendChild(row(x[1], f.q)); }); s.appendChild(box);
      if (by[k].length > n) { var m = el("button", "sr-more", "Show all " + by[k].length); m.type = "button"; m.addEventListener("click", function () { cur = k; draw(); D.querySelector(".sr-out").scrollTop = 0; }); s.appendChild(m); }
      out.appendChild(s);
    });
    if (window.renderMathInElement) out.querySelectorAll("b").forEach(function (b) { if (b.textContent.indexOf("$") >= 0) renderMathInElement(b, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false }); });
  }
  function load() {
    if (asked === true) return; asked = true; if (window.SITE_INDEX) { prepare(window.SITE_INDEX); return; }
    var s = document.createElement("script"); s.src = INDEX;
    s.onload = function () { prepare(window.SITE_INDEX); if (D.open) draw(); }; s.onerror = function () { asked = "failed"; draw(); }; document.head.appendChild(s);
  }
  function build() {
    D = el("dialog", "srch"); D.setAttribute("aria-label", "Search the website");
    D.innerHTML = '<form class="sr-top" role="search"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><input type="text" inputmode="search" enterkeyhint="search" placeholder="Search the website" aria-label="Search the website" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="80"><button type="button" class="sr-clear" hidden>Clear</button><button type="button" class="sr-x" aria-label="Close the search">✕</button></form><div class="sr-chips" hidden></div><div class="sr-out"><p class="sr-stat" role="status"></p><div class="sr-list"></div></div><p class="sr-count sr" aria-live="polite"></p>';
    document.body.appendChild(D); inp = D.querySelector("input"); out = D.querySelector(".sr-list"); chips = D.querySelector(".sr-chips"); stat = D.querySelector(".sr-stat");
    inp.addEventListener("input", function () { clearTimeout(timer); cur = "all"; timer = setTimeout(function () { draw(); D.querySelector(".sr-out").scrollTop = 0; }, 60); });
    D.querySelector("form").addEventListener("submit", function (ev) { ev.preventDefault(); clearTimeout(timer); draw(); if (matchMedia("(hover:hover)").matches) { var a = out.querySelector(".sr-a"); if (a) a.click(); } else inp.blur(); });
    D.querySelector(".sr-clear").addEventListener("click", function () { inp.value = ""; draw(); inp.focus(); });
    D.querySelector(".sr-x").addEventListener("click", function () { D.close(); });
    D.addEventListener("click", function (ev) { if (ev.target === D) { D.close(); return; } var a = ev.target.closest && ev.target.closest("a"); if (a && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) D.close(); });
    D.addEventListener("close", function () { document.documentElement.classList.remove("sr-open"); });
    D.addEventListener("keydown", function (ev) {
      if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") return; var l = [].slice.call(out.querySelectorAll(".sr-a")), i = l.indexOf(document.activeElement && document.activeElement.closest(".sr-row") ? document.activeElement.closest(".sr-row").querySelector(".sr-a") : null);
      if (!l.length) return; ev.preventDefault(); i += ev.key === "ArrowDown" ? 1 : -1; if (i < 0) { inp.focus(); return; } l[Math.min(i, l.length - 1)].focus();
    });
  }
  function open() {
    if (!D) build(); if (D.open) return; load(); document.documentElement.classList.add("sr-open");
    if (D.showModal) D.showModal(); else D.setAttribute("open", ""); inp.focus(); inp.select(); draw();
  }
  document.querySelectorAll("[data-search]").forEach(function (b) { b.addEventListener("click", open); b.addEventListener("pointerenter", function () { if (!D) build(); load(); }, { once: true }); });
  document.addEventListener("keydown", function (ev) {
    var t = ev.target, typing = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
    if ((ev.key === "k" || ev.key === "K") && (ev.metaKey || ev.ctrlKey) && !ev.shiftKey && !ev.altKey || ev.key === "/" && !typing && !ev.metaKey && !ev.ctrlKey && !ev.altKey) { ev.preventDefault(); open(); }
  });
  window.siteSearch = { find: function (t) { load(); return E ? find(t).list.map(function (x) { return [x[1].p || x[1].t, x[1].k, +x[0].toFixed(1)]; }) : null; }, open: open };   // for tests
})();
