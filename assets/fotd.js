/* Fractal of the day: a different dynamical system each day, rendered live with WebGL.
   Families follow the research: exponential, sine, cosine and tangent families, Newton / Schröder /
   Chebyshev maps for sin z, Newton maps of cubics, McMullen maps, unicritical polynomials. */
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

  var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = [
    "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec3 view;uniform int fam;uniform vec4 P;uniform int pal;uniform float lite;",
    "vec2 cm(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}",
    "vec2 cd(vec2 a,vec2 b){float d=dot(b,b)+1e-30;return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/d;}",
    "vec2 cexp(vec2 z){float e=exp(clamp(z.x,-80.,80.));return e*vec2(cos(z.y),sin(z.y));}",
    "float sh(float y){float e=exp(clamp(y,-40.,40.));return .5*(e-1./e);}float ch(float y){float e=exp(clamp(y,-40.,40.));return .5*(e+1./e);}",
    "vec2 csin(vec2 z){return vec2(sin(z.x)*ch(z.y),cos(z.x)*sh(z.y));}",
    "vec2 ccos(vec2 z){return vec2(cos(z.x)*ch(z.y),-sin(z.x)*sh(z.y));}",
    "vec2 ctan(vec2 z){if(abs(z.y)>20.)return vec2(0.,sign(z.y));float d=cos(2.*z.x)+ch(2.*z.y);return vec2(sin(2.*z.x),sh(2.*z.y))/d;}",
    "vec2 cpow(vec2 z,int d){vec2 w=vec2(1.,0.);for(int i=0;i<8;i++){if(i>=d)break;w=cm(w,z);}return w;}",
    "vec2 F(vec2 z){vec2 l=P.xy;",
    " if(fam==0)return cm(l,cexp(z));",
    " if(fam==1)return cm(l,csin(z));",
    " if(fam==2)return cm(l,ccos(z));",
    " if(fam==3)return cm(l,ctan(z));",
    " if(fam==4)return z-ctan(z);",
    " if(fam==5)return z-.5*csin(2.*z);",
    " if(fam==6){vec2 t=ctan(z);return z-cm(vec2(1.,0.)-.5*cm(t,t),t);}",
    " if(fam==7){vec2 z2=cm(z,z);vec2 p=cm(z2,z)+cm(P.xy,z)+P.zw;vec2 q=3.*z2+P.xy;return z-cd(p,q);}",
    " if(fam==8){return cpow(z,int(P.z>0.?P.z:2.))+cd(l,cpow(z,int(P.w>0.?P.w:3.)));}",
    " if(fam==11){vec2 z2=cm(z,z);return cm(l,cd(cm(z2,z-vec2(P.z,0.)),vec2(1.,0.)-P.z*z));}",
    " if(fam==12){return z+vec2(1.,0.)+cexp(-z);}",
    " if(fam==13){return cm(cm(z,z),z)+cm(P.zw,z)+l;}",
    " if(fam==14){int d=int(P.x);vec2 zn1=cpow(z,d-1);vec2 f=cm(zn1,z)-vec2(1.,0.);vec2 f1=float(d)*zn1;vec2 f2=float(d*(d-1))*cpow(z,d-2);return z-cd(2.*cm(f,f1),2.*cm(f1,f1)-cm(f,f2));}",
    " if(fam==15){vec2 z4=cm(cm(z,z),cm(z,z));vec2 f=cm(z4,z4)+15.*z4-vec2(16.,0.);vec2 f1=8.*cm(z4,cm(cm(z,z),z))+60.*cm(cm(z,z),z);return z-cd(f,f1);}",
    " if(fam==9){return cpow(z,int(P.z))+l;}",
    " vec2 z2=cm(z,z);return z-l.x*cd(cm(z2,z)-vec2(1.,0.),3.*z2);}",
    "bool esc(vec2 z){if(fam==0)return z.x>50.;if(fam==12)return z.x>60.;if(fam==1||fam==2)return abs(z.y)>40.;if(fam==8||fam==9||fam==11||fam==13)return dot(z,z)>1e6;return false;}",
    "vec3 ramp(float t,int k){t=clamp(t,0.,1.);vec3 c0=vec3(.015,.02,.06),c1=vec3(.07,.11,.28),c2=vec3(.42,.22,.2),c3=vec3(.88,.64,.3),c4=vec3(1.,.95,.82);",
    " if(k==1){c1=vec3(.03,.18,.24);c2=vec3(.12,.45,.45);c3=vec3(.6,.82,.62);}",
    " if(k==2){c1=vec3(.2,.05,.2);c2=vec3(.55,.15,.3);c3=vec3(.95,.55,.4);}",
    " if(t<.3)return mix(c0,c1,t/.3);if(t<.6)return mix(c1,c2,(t-.3)/.3);if(t<.85)return mix(c2,c3,(t-.6)/.25);return mix(c3,c4,(t-.85)/.15);}",
    "vec3 tone(float h){h=fract(h);",
    " if(h<.1667)return vec3(.16,.42,.5);if(h<.3333)return vec3(.52,.16,.24);if(h<.5)return vec3(.22,.24,.58);if(h<.6667)return vec3(.62,.42,.14);if(h<.8333)return vec3(.24,.46,.3);return vec3(.46,.22,.52);}",
    "vec3 gold=vec3(.96,.78,.42);",
    "vec3 shadeAt(vec2 z,out float nn){",
    " vec2 a1=z,a2=z,a3=z,a4=z;int kind=0;float n=0.;",
    " for(int i=0;i<300;i++){a4=a3;a3=a2;a2=a1;a1=z;z=F(z);n+=1.;",
    "  if(esc(z)){kind=1;break;}",
    "  float dd=dot(z-a1,z-a1);if(dd<1e-9){kind=2;n-=clamp(log2(max(log(max(dd,1e-30))/log(1e-9),1.)),0.,1.);break;}",
    "  if(i>4&&(dot(z-a2,z-a2)<1e-9||dot(z-a3,z-a3)<1e-9||dot(z-a4,z-a4)<1e-9)){kind=3;break;}}",
    " vec3 col;",
    " if(kind==1){float R=(fam==0)?50.:(fam==12?60.:((fam==1||fam==2)?40.:1000.));float fr=(fam==0||fam==12)?clamp(z.x/R-1.,0.,1.):(fam==1||fam==2)?clamp(abs(z.y)/R-1.,0.,1.):clamp(log(length(z))/log(R)-1.,0.,1.);",
    "  float ns=max(n-fr,1.);float t=pow(clamp(log(ns)/log(60.),0.,1.),1.1);col=ramp(t,pal-3*(pal/3));nn=ns;}",
    " else if(kind>=2){float h;",
    "  if(fam>=4&&fam<=6)h=(floor(z.x/3.14159+.5)+.5)/6.;else if(fam==7||fam==10||fam==14||fam==15)h=dot(z,z)<1e-6?.58:atan(z.y,z.x)/6.2832+.11*float(pal);else h=.11+.1667*float(pal);",
    "  if(kind==3)h=.58+.1667*float(pal);float lv=.5+.5*cos(n*.55);float band=.9+.1*cos(n*3.14159);",
    "  col=tone(h)*(.45+.55*lv)*band*1.15;",
    "  if(kind==3){col=mix(col,vec3(.62,.46,.18),.55);}nn=n+1000.*float(kind)+100.*h;}",
    " else {col=vec3(.2,.16,.1)*(.8+.2*cos(length(z)*12.));nn=5000.;}",
    " return col;}",
    "void main(){vec2 px=vec2(res.x/res.y,1.)*2.*view.z/res;vec2 c0=view.xy+(uv-.5)*vec2(res.x/res.y,1.)*2.*view.z;",
    " vec3 acc=vec3(0.);float lo=1e9,hi=-1e9,cnt=0.;",
    " for(int j=0;j<3;j++){for(int i=0;i<3;i++){if(i>=SS||j>=SS)continue;",
    "  vec2 o=(vec2(float(i),float(j))+.5)/float(SS)-.5;float nn;acc+=shadeAt(c0+o*px,nn);lo=min(lo,nn);hi=max(hi,nn);cnt+=1.;}}",
    " vec3 col=acc/cnt;",
    " float spread=clamp((hi-lo)/6.,0.,1.);",
    " col=mix(col,gold,spread*.75);",
    " gl_FragColor=vec4(col,1.);}"
  ].join("\n");

  function make(cv) {
    var gl = cv.getContext("webgl", { antialias: false, preserveDrawingBuffer: false });
    if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; }
    var ss = (window.devicePixelRatio || 1) >= 2 || window.innerWidth < 700 ? 2 : 3;
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, "#define SS " + ss + "\n" + FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ["res", "view", "fam", "P", "pal", "lite"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    return function draw(e) {
      var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(U.res, w, h); gl.uniform3f(U.view, e.v[0], e.v[1], e.v[2]); gl.uniform1i(U.fam, e.fam);
      var p = e.p.concat([0, 0, 0, 0]); gl.uniform4f(U.P, p[0], p[1], p[2], p[3]); gl.uniform1i(U.pal, e.pal);
      gl.uniform1f(U.lite, document.documentElement.dataset.theme === "light" ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  }
  window.FOTD_make = make;

  // the home-page card: a pre-rendered picture always shows; on desktops a live, full-resolution render replaces it
  var box = document.querySelector(".fotd"); if (!box) return;
  var cv = box.querySelector("canvas"), img = box.querySelector(".fotd-img"), T = box.querySelector(".fotd-t"), Fm = box.querySelector(".fotd-f"), N = box.querySelector(".fotd-n"), D = box.querySelector(".fotd-d");
  var now = new Date(), day = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  var idx = ((day * 7) % E.length + E.length) % E.length, draw = null, lost = false;
  // touch devices (iPhone, iPad) get the pictures only: heavy shaders there risk a GPU reset
  var live = !window.matchMedia("(hover: none)").matches && !(navigator.connection && navigator.connection.saveData);
  if (D) D.textContent = now.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
  // formulas are LaTeX between $ signs, typeset with the site's KaTeX
  function tex(el) {
    var go = function () { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false }); };
    if (window.renderMathInElement) go(); else window.addEventListener("load", go);
  }
  function pic(i) { return "/assets/fotd/" + (i < 10 ? "0" : "") + i + ".webp?v=1"; }
  function show(i) {
    var e = E[i]; T.textContent = e.t; Fm.textContent = e.f; N.textContent = e.n; tex(box);
    if (img) { img.alt = "Fractal of the day: " + e.t.replace(/\$/g, ""); img.src = pic(i); }
    box.classList.remove("drawn");
    if (draw && !lost) {
      try { draw(e); requestAnimationFrame(function () { if (!lost) box.classList.add("drawn"); }); } catch (x) { lost = true; }
    }
  }
  function start() {
    if (live) {
      cv.addEventListener("webglcontextlost", function (ev) { ev.preventDefault(); lost = true; box.classList.remove("drawn"); });
      try { draw = make(cv); } catch (x) { draw = null; }
    }
    show(idx);
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (draw && !lost) show(idx); }, 200); });
  }
  var more = box.querySelector(".fotd-more");
  if (more) more.addEventListener("click", function () { idx = (idx + 1) % E.length; show(idx); });
  if (img) img.src = pic(idx);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "200px" });
    io.observe(box);
  } else start();
})();
