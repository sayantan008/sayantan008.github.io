/* Fractal of the day: a different dynamical system each day. The pictures in /assets/fotd/ were computed beforehand,
   one for each entry: fam = family, p = parameters, v = centre and half height of the view, pal = palette. */
(function () {
  "use strict";
  // fam: 0 λe^z, 1 λ sin z, 2 λ cos z, 3 λ tan z, 4 Newton sin, 5 Schröder sin, 6 Chebyshev sin,
  //      7 Newton cubic z^3+az+b, 8 McMullen z^2+λ/z^3, 9 z^d+c, 10 relaxed Newton z^3-1, 11 λ z e^z (unused)
  var E = window.FOTD_ENTRIES = [
    { fam: 0, p: [0.32, 0], v: [2.4, 0, 2.2], pal: 0, t: "Cantor bouquet", f: "$\\lambda e^{z},\\ \\lambda = 0.32$",
      n: "For $0 < \\lambda < 1/e$ the Julia set is a Cantor bouquet: uncountably many hairs reaching out to infinity. Karpińska's paradox: the endpoints of the hairs have Hausdorff dimension 2, while the hairs without their endpoints have dimension 1." },
    { fam: 0, p: [2.5, 1.5], v: [0, 0, 3], pal: 1, t: "Exponential, complex $\\lambda$", f: "$\\lambda e^{z},\\ \\lambda = 2.5 + 1.5i$",
      n: "Move $\\lambda$ off the real axis and the hairs twist. The coloured regions are attracted to a cycle of period three. In the dark region on the right orbits are thrown too far out to follow. Every point that really escapes to infinity belongs to the Julia set, like the gold threads." },
    { fam: 1, p: [1.0, 0.1], v: [0, 0, 3.6], pal: 2, t: "The sine family", f: "$\\lambda \\sin z,\\ \\lambda = 1 + 0.1i$",
      n: "An entire map with two critical values. Points race off to infinity along vertical directions, leaving a lacework of escaping curves." },
    { fam: 2, p: [2.95, 0], v: [0, 0, 4.2], pal: 0, t: "Cosine, near the edge", f: "$\\lambda \\cos z,\\ \\lambda = 2.95$",
      n: "A real $\\lambda$ makes the picture symmetric about the real axis. Escaping points form hairs that run off vertically, and the bright beads along the real line are where orbits linger longest." },
    { fam: 3, p: [0.0, 0.9], v: [0, 0, 3], pal: 2, t: "Tangent family", f: "$\\lambda \\tan z,\\ \\lambda = 0.9i$",
      n: "A cousin of the family behind the Tandelbrot set. Here $\\lambda\\tan z$ is meromorphic: it has poles, and the Julia set is the closure of their backward orbits." },
    { fam: 3, p: [1.0, 1.0], v: [0, 0, 3], pal: 4, t: "Tangent, attracting cycle", f: "$\\lambda \\tan z,\\ \\lambda = 1 + i$",
      n: "For a meromorphic map like this, the orbits of the two asymptotic values $\\pm\\lambda i$ decide which Fatou components can exist. Here they are drawn to attracting cycles, whose basins fill the coloured regions." },
    { fam: 4, p: [0, 0], v: [1.5708, 0, 1.1], pal: 3, t: "Newton's method for $\\sin z$ at a pole", f: "$N(z) = z - \\tan z$",
      n: "Zoomed in at $\\frac{\\pi}{2}$, where the line $\\operatorname{Re} z = \\frac{\\pi}{2}$ is the common boundary of two immediate basins. Bubbles of every other root crowd along it: Cayley's question, transcendental edition." },
    { fam: 5, p: [0, 0], v: [0.8, 1.2, 1.6], pal: 3, t: "Schröder's method for $\\sin z$", f: "$S(z) = z - \\tfrac{1}{2}\\sin 2z$",
      n: "Schröder's method, $z - \\frac{ff'}{f'^{2} - ff''}$, converges quadratically even at multiple roots. For $\\sin z$ every root is still superattracting, and the basin boundaries fold into strings of beads: the rosary from the Schröder zoom video." },
    { fam: 6, p: [0, 0], v: [1.3, -0.25, 1.4], pal: 3, t: "Chebyshev's method for $\\sin z$", f: "$C(z) = z - \\bigl(1 - \\tfrac{1}{2}\\tan^{2} z\\bigr)\\tan z$",
      n: "A third-order method. Flowers of nested petals open at the poles, and the petals repeat on smaller and smaller scales. The Chebyshev zoom on the Visualisations page explores these flowers." },
    { fam: 3, p: [1.2, 0.4], v: [0, 0, 3], pal: 1, t: "Tangent waves", f: "$\\lambda \\tan z,\\ \\lambda = 1.2 + 0.4i$",
      n: "Two attracting fixed points, mirror images under $z \\mapsto -z$, split the plane into an upper and a lower basin. Their common boundary wraps around every pole $k\\pi + \\frac{\\pi}{2}$, so the waves repeat with period $\\pi$." },
    { fam: 7, p: [-2, 0, 2, 0], v: [0.45, 0, 1.15], pal: 4, t: "When Newton fails", f: "Newton's method for $z^{3} - 2z + 2$",
      n: "This cubic has an attracting 2-cycle $\\{0, 1\\}$ that is not a root. The copper ovals are starting points that end up bouncing between $0$ and $1$ forever: a whole open set where Newton's method fails." },
    { fam: 7, p: [-1, 0.2, 0, 0], v: [0, 0, 1.7], pal: 3, t: "Newton for a cubic", f: "Newton's method for $z^{3} - (1 - 0.2i)\\,z$",
      n: "Three roots, three basins, and any point on the boundary of one is on the boundary of all three: the Lakes of Wada, drawn by an algorithm from 1669." },
    { fam: 8, p: [0.0004, 0], v: [0, 0, 1.45], pal: 2, t: "McMullen map: a sieve", f: "$z^{2} + \\dfrac{\\lambda}{z^{3}},\\ \\lambda = 0.0004$",
      n: "The dark holes are the trap door around the pole at $0$ and its preimages: everything in them escapes to infinity. For a much smaller $\\lambda$, below about $4 \\times 10^{-5}$, the holes join up into rings and the Julia set becomes a Cantor set of circles (McMullen). For how that looks, see Rings of lace." },
    { fam: 9, p: [0.56, 0.12, 5, 0], v: [0, 0, 1.25], pal: 1, t: "A degree-five Julia set", f: "$z^{5} + c,\\ c = 0.56 + 0.12i$",
      n: "Higher degree, same story: the critical point decides connectivity. Five-fold symmetry comes free with $z \\mapsto e^{2\\pi i/5} z$." },
    { fam: 10, p: [1.4, 0], v: [0, 0, 1.6], pal: 1, t: "Relaxed Newton", f: "$z - h\\,\\dfrac{z^{3} - 1}{3z^{2}},\\ h = 1.4$",
      n: "Scale Newton's step by $h$ and the roots stop being superattracting: the multiplier at each root becomes $1 - h$. Here it is $-0.4$, so orbits flip from side to side as they settle, and at $h = 2$ the roots stop attracting at all." },
    { fam: 11, p: [-0.749391, -0.662128, 4, 0], v: [0, 0, 3], pal: 0, t: "A Herman ring", f: "$e^{2\\pi i t}\\,\\dfrac{z^{2}(z - 4)}{1 - 4z},\\ t \\approx 0.61517$",
      n: "The dark brown annuli are a Herman ring and its preimages. On the ring the map is conjugate to an irrational rotation, so orbits circle forever and never settle. Polynomials and entire maps can't have Herman rings; this rational example is from Milnor's book." },
    { fam: 12, p: [0, 0], v: [-2, 3.14, 2], pal: 0, t: "Fatou's function", f: "$z + 1 + e^{-z}$",
      n: "Fatou's example from 1926. The cream region is a Baker domain: an invariant Fatou component in which every orbit drifts off to infinity. The dark hairs are the Julia set." },
    { fam: 8, p: [-0.06, 0, 2, 2], v: [0, 0, 1.4], pal: 2, t: "Holes inside holes", f: "$z^{2} - \\dfrac{0.06}{z^{2}}$",
      n: "A McMullen-type map with $n = d = 2$. Each hole is a preimage of the trap door, the region that falls straight into the basin of $\\infty$, and the holes nest without touching: the look of a Sierpiński carpet." },
    { fam: 13, p: [0, 0.7, 0.2, 0.1], v: [0, 0, 1.5], pal: 1, t: "A cubic Julia set", f: "$z^{3} + (0.2 + 0.1i)\\,z + 0.7i$",
      n: "A cubic has two critical points, so two orbits decide the picture instead of one. Here neither escapes, and the Julia set stays in one piece." },
    { fam: 14, p: [3, 0], v: [0, 0, 1.6], pal: 3, t: "Halley's method", f: "$z - \\dfrac{2ff'}{2f'^{2} - ff''},\\ f = z^{3} - 1$",
      n: "Halley's method converges cubically. The three basins still meet in a fractal boundary, but the bubbles strung along it are smaller than in Newton's picture." },
    { fam: 14, p: [5, 0], v: [0, 0, 1.4], pal: 4, t: "Halley for five roots", f: "Halley's method for $f = z^{5} - 1$",
      n: "Five roots, five basins, and the Wada property: every boundary point touches all five colours, because for a rational map the Julia set is the boundary of every basin." },
    { fam: 15, p: [0, 0], v: [0, 0, 2.2], pal: 3, t: "Newton's eight roots", f: "Newton's method for $z^{8} + 15z^{4} - 16$",
      n: "The roots are the fourth roots of $1$ and of $-16$. Eight basins weave into a single boundary: a classic test picture for Newton's method." },
    { fam: 2, p: [2.95, 0], v: [0, 0, 1.2], pal: 1, t: "Frost on the real line", f: "$\\lambda \\cos z,\\ \\lambda = 2.95$, zoomed in",
      n: "A closer look at the cosine family. The bright filaments are curves of escaping points, branching off one another like frost on a window." },
    { fam: 0, p: [0.32, 0], v: [3.2, 0, 0.8], pal: 2, t: "Inside a Cantor bouquet", f: "$\\lambda e^{z},\\ \\lambda = 0.32$, zoomed in",
      n: "Where the hairs fan out. Every hair is a curve of points escaping to infinity, no two hairs meet, and between any two there are uncountably many more." },
    { fam: 3, p: [1, 1], v: [1.5708, 0, 0.5], pal: 4, t: "At a pole of $\\lambda\\tan z$", f: "$\\lambda \\tan z,\\ \\lambda = 1 + i$, near $\\frac{\\pi}{2}$",
      n: "Poles and their preimages are dense in the Julia set of a meromorphic map, so structure piles up around every pole. Here is the neighbourhood of $\\frac{\\pi}{2}$." },
    { fam: 8, p: [-0.05, 0, 3, 3], v: [0, 0, 1.2], pal: 1, t: "A six-fold carpet", f: "$z^{3} - \\dfrac{0.05}{z^{3}}$",
      n: "Raise both degrees to 3 and the symmetry becomes six-fold. Every dark hole is a preimage of the trap door around the pole at $0$. The small gold blobs along six directions never escape: they belong to an attracting cycle. The Julia set is the lace in between." },
    { fam: 8, p: [0.04, 0.02, 3, 3], v: [0, 0, 1.2], pal: 2, t: "A twisted carpet", f: "$z^{3} + \\dfrac{\\lambda}{z^{3}},\\ \\lambda = 0.04 + 0.02i$",
      n: "The same family with a complex $\\lambda$. The mirror symmetry is gone, so the holes lean and stretch, but the six-fold rotation survives." },
    { fam: 8, p: [-0.2, 0, 2, 1], v: [0, 0, 1.4], pal: 2, t: "A three-fold net", f: "$z^{2} - \\dfrac{0.2}{z}$",
      n: "With a simple pole the symmetry drops to three-fold (degree plus pole order). The Julia set is a net of curves wrapped around the holes that fall through the pole to $\\infty$." },
    { fam: 8, p: [0.06, 0.1, 2, 2], v: [0, 0, 1.4], pal: 0, t: "A carpet in the wind", f: "$z^{2} + \\dfrac{\\lambda}{z^{2}},\\ \\lambda = 0.06 + 0.1i$",
      n: "A cousin of the Sierpiński carpet with a complex $\\lambda$: four-fold rotational symmetry, but every hole is pushed a little sideways." },
    { fam: 8, p: [0.001, 0, 3, 2], v: [0, 0, 1.3], pal: 2, t: "Rings of lace", f: "$z^{3} + \\dfrac{0.001}{z^{2}}$",
      n: "McMullen's theorem at work: for small $\\lambda$ the Julia set of $z^{n} + \\frac{\\lambda}{z^{d}}$ with $\\frac{1}{n} + \\frac{1}{d} < 1$ is a Cantor set of nested closed curves: uncountably many, and no two of them touch." },
    { fam: 9, p: [-0.2, 0.78, 3, 0], v: [0, 0, 1.3], pal: 2, t: "Spiral dust", f: "$z^{3} + c,\\ c = -0.2 + 0.78i$",
      n: "The critical point $0$ escapes to infinity, so the Julia set is totally disconnected: a Cantor dust. The dust still remembers the spirals of the connected Julia sets nearby." },
    { fam: 9, p: [0.55, 0.47, 3, 0], v: [0, 0, 1.3], pal: 0, t: "A cubic dragon", f: "$z^{3} + c,\\ c = 0.55 + 0.47i$",
      n: "Here the critical orbit stays bounded, so the Julia set is connected: a single piece, however thin the necks get." },
    { fam: 13, p: [0, 0, -0.737369, -0.675490], v: [0, 0, 1.4], pal: 1, t: "Golden Siegel disks", f: "$z^{3} + \\lambda z,\\ \\lambda = e^{2\\pi i\\theta},\\ \\theta = \\dfrac{\\sqrt{5} - 1}{2}$",
      n: "At $0$ the map turns by the golden angle and is conjugate to a pure rotation: a Siegel disk, where orbits circle for ever without converging or escaping. The dark discs are the Siegel disk and its preimages." },
    { fam: 10, p: [1.9, 0], v: [0, 0, 1.6], pal: 4, t: "Newton, overshooting", f: "$z - h\\,\\dfrac{z^{3} - 1}{3z^{2}},\\ h = 1.9$",
      n: "Relaxed Newton with almost double the step. Each root still attracts, but only just (its multiplier is $1 - h = -0.9$), so orbits swing from side to side for a long time and the basin boundaries swell into lace." },
    { fam: 1, p: [1.0, 0.4], v: [0, 0, 3.6], pal: 2, t: "Sine spirals", f: "$\\lambda \\sin z,\\ \\lambda = 1 + 0.4i$",
      n: "The fixed point $0$ now repels with a twist, which winds everything around it into a spiral, copied at every multiple of $\\pi$. Numerically both critical orbits escape, and then the Julia set is the whole plane: the colours only show how fast points escape." },
    { fam: 1, p: [1.57, 0.2], v: [0, 0, 3.6], pal: 0, t: "Sine cells", f: "$\\lambda \\sin z,\\ \\lambda = 1.57 + 0.2i$",
      n: "With $\\lambda$ close to $\\frac{\\pi}{2}$ there is an attracting fixed point near $1.60 + 0.19i$, right next to the critical point $\\frac{\\pi}{2}$, and a mirror image at its negative. The blue cells are their basins." },
    { fam: 2, p: [1.5, 0.9], v: [0, 0, 4], pal: 1, t: "Fern forest", f: "$\\lambda \\cos z,\\ \\lambda = 1.5 + 0.9i$",
      n: "Points whose orbits run off to infinity line up along curves called hairs. Here the critical orbits escape too (numerically), no basin is left to interrupt them, and the hairs grow into fronds." },
    { fam: 0, p: [0.2, 1.0], v: [0, 0, 3], pal: 1, t: "Exponential spirals", f: "$\\lambda e^{z},\\ \\lambda = 0.2 + i$",
      n: "There is an attracting fixed point at about $-0.33 + 0.66i$. Its multiplier is the point itself, a complex number, so nearby orbits spiral in, and the whole basin inherits the spiral." },
    { fam: 9, p: [-0.7269, 0.1889, 2, 0], v: [0, 0, 1.1], pal: 0, t: "A spiral galaxy", f: "$z^{2} + c,\\ c = -0.7269 + 0.1889i$",
      n: "This $c$ sits a hair outside the Mandelbrot set: the orbit of $0$ needs over four hundred steps to escape. So the Julia set is technically a Cantor dust, yet it still remembers the spiralling arms of its connected neighbours. The dark eyes are points that take hundreds of steps to leave." },
    { fam: 9, p: [-0.8, 0.156, 2, 0], v: [0, 0, 1.1], pal: 2, t: "Dragon dust", f: "$z^{2} + c,\\ c = -0.8 + 0.156i$",
      n: "Just outside the Mandelbrot set, beside its period-two disc. Every point of this Julia set is a separate speck of dust, but the specks line up into curling dragon tails: a picture of the parameter plane's nearby spirals." },
    { fam: 9, p: [-0.75, 0.11, 2, 0], v: [0, 0, 1.15], pal: 1, t: "Seahorse valley", f: "$z^{2} + c,\\ c = -0.75 + 0.11i$",
      n: "Seahorse valley is the cleft of the Mandelbrot set at $c = -\\frac{3}{4}$, between the main cardioid and the period-two disc. Julia sets from there coil into seahorse tails; here $c$ is slightly outside, so the coils break into dust." },
    { fam: 9, p: [0.285, 0.01, 2, 0], v: [0, 0, 1.3], pal: 0, t: "Past the cusp", f: "$z^{2} + c,\\ c = 0.285 + 0.01i$",
      n: "Just beyond the cusp $c = \\frac{1}{4}$ of the main cardioid. At the cusp the fixed point is parabolic; push $c$ past it and the basin bursts open. This is parabolic implosion, and the Julia set shatters into dust that still looks like a cauliflower." },
    { fam: 9, p: [-0.1011, 0.9563, 2, 0], v: [0, 0, 1.2], pal: 2, t: "Almost a dendrite", f: "$z^{2} + c,\\ c = -0.1011 + 0.9563i$",
      n: "Near $c = i$, where the Julia set is a dendrite: a tree with no interior and branches at every scale. Here $c$ has just left the Mandelbrot set, so the branches are made of dust." },
    { fam: 9, p: [0.6, 0.55, 4, 0], v: [0, 0, 1.2], pal: 1, t: "A quartic snowflake", f: "$z^{4} + c,\\ c = 0.6 + 0.55i$",
      n: "Degree four gives four-fold symmetry: rotating by a quarter turn maps the picture to itself, since $(iz)^{4} = z^{4}$. The critical point $0$ escapes, but slowly, so the dust keeps an icy, branching shape." },
    { fam: 9, p: [-0.5, 0.5, 6, 0], v: [0, 0, 1.15], pal: 0, t: "A sextic quasicircle", f: "$z^{6} + c,\\ c = -0.5 + 0.5i$",
      n: "Here the critical point is drawn to an attracting fixed point, so the Julia set is a quasicircle: a closed curve, fractal at every scale, bounding the gold basin. Six-fold symmetry comes from $z \\mapsto e^{2\\pi i/6} z$." },
    { fam: 6, p: [0, 0], v: [1.30351, -0.25137, 0.13], pal: 3, t: "Inside a Chebyshev flower", f: "$C(z) = z - \\bigl(1 - \\tfrac{1}{2}\\tan^{2} z\\bigr)\\tan z$",
      n: "A close-up of one of the flowers of Chebyshev's method for $\\sin z$. Each colour band is a basin of a root $k\\pi$, and the petals repeat on smaller and smaller scales. The Visualisations header shows this flower moving." },
    { fam: 5, p: [0, 0], v: [0.89477, 1.48643, 0.2], pal: 4, t: "Schröder's rosary, close up", f: "$S(z) = z - \\tfrac{1}{2}\\sin 2z$",
      n: "Zooming into the beads of Schröder's method for $\\sin z$. The long tongues belong to single basins, and the beads along their edges repeat the same pattern on smaller and smaller scales." },
    { fam: 14, p: [7, 0], v: [0, 0, 1.4], pal: 3, t: "Halley for seven roots", f: "$z^{7} - 1$, Halley's method",
      n: "Halley's method converges with order three. The seven basins reach the middle along seven arms, and along every arm the basins of all seven roots alternate in ever-smaller bubbles." },
    { fam: 7, p: [-2, 0, 2, 0], v: [0, 0, 0.3], pal: 4, t: "Where Newton gets stuck", f: "$N(z)$ for $z^{3} - 2z + 2$",
      n: "Newton's method for $z^{3} - 2z + 2$ has an attracting cycle $0 \\to 1 \\to 0$, so a whole open set of starting points never finds a root. This zoom at $0$ shows that set in the middle, fringed by bubbles of all three roots." },
    { fam: 8, p: [0.002, 0, 4, 4], v: [0, 0, 1.25], pal: 2, t: "Four-fold Cantor circles", f: "$z^{4} + \\dfrac{\\lambda}{z^{4}},\\ \\lambda = 0.002$",
      n: "McMullen's condition $\\frac{1}{4} + \\frac{1}{4} < 1$ holds, so for small $\\lambda$ the Julia set is a Cantor set of circles: nested closed curves, none touching another. Only the biggest few are visible; there are uncountably many." },
    { fam: 12, p: [0, 0], v: [-1, 3.14159, 0.7], pal: 0, t: "Fatou's fingers", f: "$z + 1 + e^{-z}$",
      n: "Fatou's function has a Baker domain: an invariant region where every orbit escapes to infinity, moving right. Its boundary is the Julia set, and near the line $\\operatorname{Im} z = \\pi$ that boundary frays into long fingers, each splitting into finer ones." },
    { fam: 1, p: [0.2, 0.95], v: [0, 0, 3.6], pal: 0, t: "Sine lace", f: "$\\lambda \\sin z,\\ \\lambda = 0.2 + 0.95i$",
      n: "With a nearly imaginary $\\lambda$ the escaping points form ferns that grow up and down from the real axis. Since $|\\lambda| < 1$, the origin is an attracting fixed point, and the gold beads along the real axis are its basin, where orbits settle down instead of escaping." },
    { fam: 15, p: [0, 0], v: [1, 0, 0.35], pal: 4, t: "Where eight roots meet", f: "$N(z)$ for $z^{8} + 15z^{4} - 16$",
      n: "A zoom at the root $z = 1$ of $z^{8} + 15z^{4} - 16 = (z^{4} - 1)(z^{4} + 16)$. For a Newton map of a polynomial, every basin has the same boundary, so wherever two colours touch, all eight are there too." }
  ];

  // The picture is drawn on a canvas and moves gently: a slow zoom in and out with a little drift and turn. The clock only
  // counts frames that were really shown, so after a pause of the browser the picture goes on from where it was: it never jumps.
  var box = document.querySelector(".fotd"); if (!box) return;
  var cv = box.querySelector("canvas"), img = box.querySelector(".fotd-img"), T = box.querySelector(".fotd-t"), Fm = box.querySelector(".fotd-f"), N = box.querySelector(".fotd-n"), D = box.querySelector(".fotd-d");
  var now = new Date(), day = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  var idx = ((day * 7) % E.length + E.length) % E.length, ctx = cv && cv.getContext && cv.getContext("2d");
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ROUND = 56, ZOOM = .2, FADE = .6;      // seconds for in and out again; 20 % closer at the deepest point; seconds from one picture to the next
  if (D) D.textContent = now.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
  // formulas are LaTeX between $ signs, typeset with the site's KaTeX
  function tex(el) {
    var go = function () { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false }); };
    if (window.renderMathInElement) go(); else window.addEventListener("load", go);
  }
  function pic(i) { return "/assets/fotd/" + (i < 10 ? "0" : "") + i + ".webp?v=1"; }
  var cur = null, old = null, seen = false, going = false, prev = 0, ask = 0;
  // the picture once in just the size that is needed, so that every frame only enlarges or reduces it very little (no shimmer)
  function fit(p) {
    var w = Math.round(cv.width * (1 + ZOOM)), h = Math.round(w * p.im.naturalHeight / p.im.naturalWidth); if (p.w === w) return;
    p.w = w; p.src = p.im; if (w >= p.im.naturalWidth) return;
    var c = document.createElement("canvas"), g; c.width = w; c.height = h; g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(p.im, 0, 0, w, h); p.src = c;
  }
  function one(p) {
    fit(p); var a = p.t * 2 * Math.PI / ROUND, q = (1 - Math.cos(a)) / 2, W = cv.width, H = cv.height, s = Math.max(W / p.im.naturalWidth, H / p.im.naturalHeight) * (1 + ZOOM * q);
    var w = p.im.naturalWidth * s, h = p.im.naturalHeight * s;
    ctx.setTransform(1, 0, 0, 1, W / 2 + .012 * W * q * Math.sin(a), H / 2 - .012 * H * q); ctx.rotate(.016 * q * Math.sin(a)); ctx.drawImage(p.src, -w / 2, -h / 2, w, h); ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  function paint() {
    var d = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
    if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    if (old) one(old);
    var f = old ? Math.min(1, cur.t / FADE) : 1; ctx.globalAlpha = f * f * (3 - 2 * f); one(cur); ctx.globalAlpha = 1; if (f >= 1) old = null;
    box.classList.add("drawn");
  }
  function step(t) {
    if (!seen || !cur) { going = false; return; }
    var dt = prev ? Math.max(0, Math.min(.034, (t - prev) / 1000)) : 0; prev = t; cur.t += dt; if (old) old.t += dt; paint();
    if (still && !old) { going = false; return; } requestAnimationFrame(step);
  }
  function kick() { if (!going && seen && cur) { going = true; prev = 0; requestAnimationFrame(step); } }
  function words(i) { var e = E[i]; T.textContent = e.t; Fm.textContent = e.f; N.textContent = e.n; if (img) img.alt = "Fractal of the day: " + e.t.replace(/\$/g, ""); tex(box); }
  function show(i) {      // words and picture change together, once the new picture has arrived
    var n = ++ask, im = new Image(), done = false;
    var on = function () { if (done || n !== ask) return; done = true; words(i); if (ctx && im.naturalWidth) { old = cur; cur = { im: im, t: 0 }; kick(); } else if (img) img.src = im.src; new Image().src = pic((i + 1) % E.length); };
    im.src = pic(i); if (im.decode) im.decode().then(on, on); else { im.onload = on; im.onerror = on; }
  }
  var more = box.querySelector(".fotd-more");
  if (more) more.addEventListener("click", function () { idx = (idx + 1) % E.length; show(idx); });
  if (img) img.src = pic(idx); words(idx);
  function start() { show(idx); window.addEventListener("resize", function () { if (cur && ctx) paint(); }); }
  box.fotdState = function () { return { t: cur && cur.t, going: going, idx: idx }; };   // for tests
  if ("IntersectionObserver" in window) {
    var begun = false;
    new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen && !begun) { begun = true; start(); } kick(); }, { rootMargin: "200px" }).observe(box);
  } else { seen = true; start(); }
})();
