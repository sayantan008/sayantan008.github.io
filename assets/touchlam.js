// "Touch lambda": left the plane of lambda for f(z) = lambda sin z or lambda e^z, right the plane of z for the chosen lambda.
// While something moves, the graphics card draws a quick preview with 32-bit numbers. As soon as it rests, workers compute the picture with 64-bit numbers.
(function () {
  var root = document.getElementById("lam"); if (!root) return;
  var $ = function (q) { return root.querySelector(q); };
  // ---- 64-bit core. It runs on the page (for the words) and in the workers (for the pictures), so the two always agree.
  // f(z) = lambda sin z (fam 0) or lambda e^z (fam 1). Band n: the first n with |z_n| > 10^6, or Re z_n > 690.
  function core() {
    var abs = Math.hypot, log = Math.log, exp = Math.exp, sin = Math.sin, cos = Math.cos, TAU = 2 * Math.PI, R = { k: 0, n: 0, u: 0, x: 0, y: 0, an: false, q: 0, w: null, lost: false };
    function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
    function f(F, l, z) {
      if (F) { var e = exp(Math.min(700, z[0])); return mul(l, [e * cos(z[1]), e * sin(z[1])]); }
      var y = Math.max(-700, Math.min(700, z[1])); return mul(l, [sin(z[0]) * Math.cosh(y), cos(z[0]) * Math.sinh(y)]);
    }
    function df(F, l, z) { if (F) return f(F, l, z); return mul(l, [cos(z[0]) * Math.cosh(z[1]), -sin(z[0]) * Math.sinh(z[1])]); }
    function big(F, z) { return F ? z[0] > 690 : abs(z[0], z[1]) > 1e6; }
    // Newton's method for f^q(x) = x. Returns the cycle with its least period and log of |multiplier|, or null.
    function newton(F, l, x, q) {
      for (var i = 0; i < 40; i++) {
        var y = x, d = [1, 0], j, a, b, n;
        for (j = 0; j < q; j++) { if (big(F, y)) return null; d = mul(d, df(F, l, y)); y = f(F, l, y); }
        a = [d[0] - 1, d[1]]; b = [y[0] - x[0], y[1] - x[1]]; n = a[0] * a[0] + a[1] * a[1]; if (!(n > 1e-24)) return null;
        var s = [(b[0] * a[0] + b[1] * a[1]) / n, (b[1] * a[0] - b[0] * a[1]) / n]; x = [x[0] - s[0], x[1] - s[1]];
        if (!isFinite(x[0] + x[1])) return null;
        if (abs(s[0], s[1]) < 1e-11 * (1 + abs(x[0], x[1]))) return least(F, l, x, q);
      }
      return null;
    }
    function least(F, l, x, q) {
      var y = f(F, l, x), j = 1, c, i, Q = 0;
      for (; j < q; j++, y = f(F, l, y)) if (q % j === 0 && abs(y[0] - x[0], y[1] - x[1]) < 1e-8 * (1 + abs(x[0], x[1]))) break;
      for (c = [], y = x, i = 0; i < j; i++) { var d = df(F, l, y); c.push(y); Q += F ? log(abs(l[0], l[1])) + y[0] : log(Math.max(1e-300, abs(d[0], d[1]))); y = f(F, l, y); }
      return { per: j, q: Q, c: c };
    }
    // the plane of lambda. px: size of a pixel, or 0 for the words (then nothing is called too fine)
    function param(F, a, b, px, N) {
      var l = [a, b], A = abs(a, b), ll = log(A), zr = a, zi = b, dr = 1, di = 0, ir = a / A / A, ii = -b / A / A, sr = 1e99, si = 0, sn = 0, nx = 4, tol = .01, w1 = 0, w2 = 0, P = ll, mx = 0, lp = 0, n, t, L, z0 = [0], H;
      R.k = 0; R.n = 0; R.u = R.x = R.y = 0; R.an = false; R.w = null; R.lost = false;
      function cyc(r) { R.k = 2; R.n = r.per; R.q = r.q; R.w = r; R.u = F ? 3 * log(1 - r.q) : 4 * log(1 - Math.max(-70 * r.per, r.q)); return R; }
      if (!F && A < 1 || A < 1e-12) return cyc({ per: 1, q: F ? -700 : Math.max(-700, ll), c: [[0, 0]] });
      for (n = 1; n <= N; n++) {
        var az = abs(zr, zi);
        if (F && P < -9 && ll + lp + mx < -9) {   // f^n maps a small disc round 0 into itself: an attracting cycle of period n, or of a divisor of n
          for (t = 1; t < n; t++) if (n % t === 0 && t < z0.length && z0[t] < .05 && (H = newton(F, l, [0, 0], t)) && H.q < 0) return cyc(H);
          H = { per: n, q: 0, c: [] }; var y = [0, 0]; for (t = 0; t < 2 * n; t++) y = f(F, l, y); for (t = 0; t < n; t++) { H.c.push(y); H.q += ll + y[0]; y = f(F, l, y); } return cyc(H);
        }
        if (n < 64) z0[n] = az;
        var back = F && zr > 70, e, c, s, sh, ch, xr, xi, gr, gi;
        if (abs(zr - sr, zi - si) < tol * (1 + az)) { H = newton(F, l, [zr, zi], n - sn); if (H && H.q < -1e-9) return cyc(H); tol = tol > 1e-3 ? 1e-7 : 0; }
        if (n === nx) { sr = zr; si = zi; sn = n; nx *= 2; tol = .01; }
        // the next point (xr, xi)
        if (F) {
          e = exp(zr); c = e * cos(zi); s = e * sin(zi); xr = a * c - b * s; xi = a * s + b * c; gr = dr + ir; gi = di + ii;   // d_{n+1} = z_{n+1} (d_n + 1/lambda)
          if (xr > 690) { L = log(xr); t = xi / xr; R.k = 1; R.n = n + 1; R.u = 3 * log(L); R.x = 3 * (gr - t * gi) / L; R.y = -3 * (t * gr + gi) / L; R.an = true; return fin(n); }
        } else {
          t = Math.abs(zi); c = cos(zr); s = sin(zr);
          if (t > 25) L = ll + t - Math.LN2; else { sh = Math.sinh(zi); ch = Math.cosh(zi); L = ll + .5 * log(s * s + sh * sh); }
          if (L > 13.815510557964274) {
            R.k = 1; R.n = n + 1; R.u = 3 * log(L); R.an = true;
            if (t > 25) { gr = ir + (zi > 0 ? 1 : -1) * di; gi = ii - (zi > 0 ? 1 : -1) * dr; }   // cot z = -i or i
            else { e = s * s + sh * sh; var kr = s * c / e, ki = -sh * ch / e; gr = ir + kr * dr - ki * di; gi = ii + kr * di + ki * dr; }
            R.x = 3 * gr / L; R.y = -3 * gi / L; return fin(n);
          }
        }
        if (px && !back) { var w = log(Math.max(1e-30, abs(dr, di)) * px); if (w > 1.9 && w1 > 1.9 && (w2 > 1.9 || !F) || w > 40) return R; w2 = w1; w1 = w; }
        if (!px && zr > -40 && abs(dr, di) * A * 4e-16 > .01) { R.lost = true; return R; }
        if (F) { mx = Math.max(mx, P); lp = zr; P += ll + lp; if (xr < -690) { dr = di = 0; } else { dr = xr * gr - xi * gi; di = xr * gi + xi * gr; } zr = xr; zi = xi; }
        else {
          kr = s * ch; ki = c * sh; xr = a * kr - b * ki; xi = a * ki + b * kr;
          var pr = c * ch, pi = -s * sh, mr = a * pr - b * pi, mi = a * pi + b * pr; t = kr + mr * dr - mi * di; di = ki + mr * di + mi * dr; dr = t; zr = xr; zi = xi;
        }
      }
      return R;
      function fin(n) { if (!px && zr > -40 && abs(dr, di) * A * 4e-16 > .01) { R.k = 0; R.lost = true; } return R; }
    }
    // Everything about one lambda: its cycle, and a region that certainly lies in the basin.
    function fate(F, l) {
      var r = param(F, l[0], l[1], 0, 20000), t = { tr: [], sng: 0 }, z = l, i, k, p, m, y; 
      if (r.k === 1) { t.band = t.sng = r.n; } t.lost = r.lost;
      for (i = 0; i < 60; i++) { t.tr.push(z); if (big(F, z) || r.lost && i > 7) break; z = f(F, l, z); }
      if (r.k !== 2) return t;
      var c = r.w.c, pick = 0, deg = 1, D = c.map(function (z) { var d = df(F, l, z); return abs(d[0], d[1]); }); p = c.length;
      c.forEach(function (z, i) { if (!F && D[i] < 1e-6) deg *= 2; if (F ? z[0] < c[pick][0] : D[i] < D[pick]) pick = i; });
      var w = c[pick]; t.per = p; t.cyc = c; t.w = w; t.q = r.q; t.abs = exp(r.q); t.deg = deg; t.cut = 0;
      if (F && w[0] < -3) {       // is the half-plane Re z < cut mapped into itself by f^p? It goes onto a disc round 0; check its rim
        for (var h = Math.max(.1, -.05 * w[0]), g = 0; g < 14 && !t.cut; g++, h /= 2) {
          for (k = 0, m = -1e300; k < 128; k++) { y = [cos(TAU * k / 128), sin(TAU * k / 128)]; i = abs(l[0], l[1]) * exp(w[0] + h); y = [y[0] * i, y[1] * i]; for (i = 1; i < p; i++) y = f(F, l, y); m = Math.max(m, y[0]); if (!(y[0] < 1e300)) m = 1e300; }
          if (m < w[0] + h * .98) t.cut = w[0] + h;
        }
      }
      var ep = t.abs < 1e-4 ? .05 : Math.max(1e-6, Math.min(.01, .03 * (1 - t.abs)));       // is the disc of radius ep round w mapped into itself?
      for (g = 0; g < 40; g++, ep /= 2) {
        for (k = 0, m = 0; k < 64; k++) { y = [w[0] + ep * cos(TAU * k / 64), w[1] + ep * sin(TAU * k / 64)]; for (i = 0; i < p; i++) y = f(F, l, y); i = abs(y[0] - w[0], y[1] - w[1]); m = Math.max(m, i === i ? i : 1e9); }
        if (m < ep * Math.max(.98, 1 - .3 * (1 - t.abs))) break;
      }
      t.eps = ep;
      if (F) { for (k = 0, y = [0, 0]; k < 20000; k++, y = f(F, l, y)) if (t.cut ? y[0] < t.cut : abs(y[0] - w[0], y[1] - w[1]) < ep) break; t.sng = k; }
      return t;
    }
    // the plane of z for one lambda, t = fate(F, l)
    function dyn(F, l, t, cr, ci, px, N) {
      var a = l[0], b = l[1], ll = log(abs(a, b)), zr = cr, zi = ci, dr = 1, di = 0, pr = 1, pi = 0, w1 = 0, w2 = 0, n, per = t.per || 0, W = t.w || [0, 0], sup = t.abs < 1e-4 && t.deg > 1, e2 = t.eps * t.eps, L, k, q;
      R.k = 0; R.n = 0; R.u = R.x = R.y = 0; R.an = false;
      for (n = 0; n <= N; n++) {
        if (per) {
          if (t.cut) {
            if (zr < t.cut) { q = 3 - zr; L = log(q); var vr = n ? zr / q * pr - zi / q * pi : dr / q, vi = n ? zr / q * pi + zi / q * pr : di / q; R.k = 2; R.n = n; R.u = 3 * log(L); R.x = -3 * vr / L; R.y = 3 * vi / L; R.an = true; return R; }
          } else {
            var or = zr - W[0], oi = zi - W[1], r2 = or * or + oi * oi, mir = 0;
            if (!F) { var o2 = zr + W[0], o3 = zi + W[1], r3 = o2 * o2 + o3 * o3; if (r3 < r2) { or = o2; oi = o3; r2 = r3; mir = 1; } }
            if (r2 < e2) {
              R.k = 2; R.n = n + mir; var r = Math.max(1e-30, Math.sqrt(r2)), m = n / per, sm = sup ? m - log(log(r) / log(t.eps)) / log(t.deg) : m + log(r / t.eps) / -Math.max(-70, t.q); k = (sup ? 1 : Math.max(1, Math.min(70, -t.q) * .6)) * 1.5; R.u = sm * k;
              if (r2 > 1e-30) { q = sup ? -k / (log(r) * log(t.deg)) : k / Math.min(70, -t.q); R.x = q * (dr * or + di * oi) / r2; R.y = -q * (di * or - dr * oi) / r2; } R.an = true; return R;
            }
          }
        }
        var c, s, e, xr, xi, sh, ch, skip = F && zr > 70, y = Math.abs(zi);
        if (F) {
          e = exp(zr); c = e * cos(zi); s = e * sin(zi); xr = a * c - b * s; xi = a * s + b * c; q = xi / xr;
          if (xr > 690) { L = log(xr); R.k = 1; R.n = n + 1; R.u = 3 * log(L); R.x = 3 * (dr - q * di) / L; R.y = -3 * (q * dr + di) / L; R.an = true; return R; }
          if (xr < -690 && !(t.cut && xr < t.cut)) {     // z_{n+2} is 0 to 300 digits, so the orbit of 0 follows
            L = log(-xr); R.k = per ? 2 : t.sng ? 1 : 0; R.n = n + 2 + t.sng; R.u = 3 * log(L); R.x = 3 * (dr - q * di) / L; R.y = -3 * (q * dr + di) / L; R.an = true; return R;
          }
        } else {
          c = cos(zr); s = sin(zr); if (y > 25) L = ll + y - Math.LN2; else { sh = Math.sinh(zi); ch = Math.cosh(zi); L = ll + .5 * log(s * s + sh * sh); }
          if (n === 0 && abs(zr, zi) > 1e6) { R.k = 1; return R; }
          if (L > 13.815510557964274) {
            R.k = 1; R.n = n + 1; R.u = 3 * log(L); R.an = true; var kr, ki;
            if (y > 25) { kr = 0; ki = zi > 0 ? -1 : 1; } else { e = s * s + sh * sh; kr = s * c / e; ki = -sh * ch / e; }
            R.x = 3 * (kr * dr - ki * di) / L; R.y = -3 * (kr * di + ki * dr) / L; return R;
          }
        }
        if (!skip) { var w = log(Math.max(1e-30, abs(dr, di)) * px); if (w > 1.9 && w1 > 1.9 && (w2 > 1.9 || !F) || w > 40) return R; w2 = w1; w1 = w; }
        pr = dr; pi = di;
        if (F) { dr = xr * pr - xi * pi; di = xr * pi + xi * pr; zr = xr; zi = xi; }
        else {
          kr = s * ch; ki = c * sh; zr = a * kr - b * ki; zi = a * ki + b * kr; kr = c * ch; ki = -s * sh;
          var mr = a * kr - b * ki, mi = a * ki + b * kr; dr = mr * pr - mi * pi; di = mr * pi + mi * pr;
        }
      }
      return R;
    }
    var BAND = [[[.30, .44, .52], [.38, .60, .49], [.25, .33, .55], [.66, .41, .34], [.55, .64, .52], [.21, .25, .45], [.60, .31, .30], [.72, .67, .53]],
      [[.40, .44, .58], [.27, .20, .47], [.60, .53, .77], [.63, .52, .29], [.45, .36, .60], [.76, .70, .56], [.36, .30, .55], [.56, .49, .72]]],
      DISC = [[[.72, .60, .30], [.84, .76, .55], [.55, .40, .20], [.80, .78, .66]], [[.36, .56, .47], [.47, .68, .58], [.20, .38, .36], [.66, .78, .68]]],
      DARK = [[[.12, .10, .15], [.13, .11, .17]], [[.17, .23, .23], [.12, .11, .19]]];
    function steps(t, D) { return D ? t.per ? Math.round(Math.min(12000, 300 + 60 * t.per + 14 * t.per / (1.0001 - t.abs))) : 300 : 2000; }
    // one strip of a picture: rows y0 <= y < y1 from the top, of W x H pixels. raw: the classes too
    function strip(o) {
      var W = o.W, h = o.y1 - o.y0, w2 = W + 2, px = o.z / o.H, K = new Uint8Array(w2 * (h + 2)), M = new Int32Array(w2 * (h + 2)), U = new Float64Array(w2 * (h + 2)), X = new Float64Array(w2 * (h + 2)), Y = new Float64Array(w2 * (h + 2)), A = new Uint8Array(w2 * (h + 2)), N = steps(o.t || {}, o.dyn), i, j, k, r;
      for (j = -1; j <= h; j++) for (i = -1; i <= W; i++) {
        var cx = o.c[0] + (i + .5 - W / 2) * px, cy = o.c[1] - (o.y0 + j + .5 - o.H / 2) * px;
        r = o.dyn ? dyn(o.F, o.l, o.t, cx, cy, px, N) : param(o.F, cx, cy, px, N);
        k = (j + 1) * w2 + i + 1; K[k] = r.k; M[k] = r.n; U[k] = r.u; X[k] = r.x; Y[k] = r.y; A[k] = r.an ? 1 : 0;
      }
      var out = new Uint8ClampedArray(W * h * 4), B = BAND[o.F], D = DISC[o.F], dk = DARK[o.F][o.dyn ? 1 : 0], l1 = .9522, lx = -.45 / l1, ly = .62 / l1, lz = .72 / l1, hl = Math.hypot(.30, .42, .95), hx = -.30 / hl, hy = .42 / hl, hz = .95 / hl; l1 = Math.hypot(.45, .62, .72); lx = -.45 / l1; ly = .62 / l1; lz = .72 / l1;
      function dif(k, s) { var a = K[k - s] === K[k] && M[k - s] === M[k], b = K[k + s] === K[k] && M[k + s] === M[k]; return a && b ? (U[k + s] - U[k - s]) / 2 : b ? U[k + s] - U[k] : a ? U[k] - U[k - s] : 0; }
      function st(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
      for (j = 0; j < h; j++) for (i = 0; i < W; i++) {
        k = (j + 1) * w2 + i + 1; var q = (j * W + i) * 4, C = dk; out[q + 3] = 255;
        if (!K[k]) { out[q] = C[0] * 255; out[q + 1] = C[1] * 255; out[q + 2] = C[2] * 255; continue; }
        C = K[k] === 1 ? B[(M[k] + 7) % 8] : D[M[k] % 4]; var gx, gy; if (A[k]) { gx = X[k] * px; gy = Y[k] * px; } else { gx = dif(k, 1); gy = -dif(k, w2); }
        var gp = Math.hypot(gx, gy), re = gp < 1e300 ? 1 - st((gp - .18) / .32) : 0, sl = gp > 0 && re > 0 ? sin(TAU * (U[k] - Math.floor(U[k]))) * re * .95 / gp : 0, nx = gx * sl || 0, ny = gy * sl || 0, nl = Math.sqrt(nx * nx + ny * ny + 1), li = (nx * lx + ny * ly + lz) / nl, sp = Math.pow(Math.max(0, (nx * hx + ny * hy + hz) / nl), 26) * re * .16; li = .34 + .92 * li;
        out[q] = (C[0] * li + sp) * 255; out[q + 1] = (C[1] * li + sp * .96) * 255; out[q + 2] = (C[2] * li + sp * .88) * 255;
      }
      return o.raw ? { px: out, K: K, M: M } : { px: out };
    }
    return { param: param, dyn: dyn, fate: fate, strip: strip, steps: steps, f: f };
  }

  var C = core();
  var VS = "#version 300 es\nin vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = `#version 300 es
precision highp float;precision highp int;
in vec2 uv;out vec4 O;
uniform vec2 res,ctr,lam,cyc;uniform float zoom,lnr,eps,cut;uniform int fam,dyn,per,N,deg,sng;
const float TAU=6.28318530718;
vec2 mul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}
vec2 inv(vec2 a){return vec2(a.x,-a.y)/dot(a,a);}
float len(vec2 a){float m=max(abs(a.x),abs(a.y));return m==0.?0.:m*length(a/m);}
float red(float y){float k=floor(y/TAU+.5);return ((y-k*6.28125)-k*1.9353071795864769e-3);}
vec2 ce(vec2 z){float y=red(z.y);return exp(z.x)*vec2(cos(y),sin(y));}
vec2 cs(vec2 z){float x=red(z.x),a=exp(z.y),b=1./a,sh=abs(z.y)<.05?z.y*(1.+z.y*z.y/6.):.5*(a-b);return vec2(sin(x)*.5*(a+b),cos(x)*sh);}
vec2 cc(vec2 z){float x=red(z.x),a=exp(z.y),b=1./a,sh=abs(z.y)<.05?z.y*(1.+z.y*z.y/6.):.5*(a-b);return vec2(cos(x)*.5*(a+b),-sin(x)*sh);}
// kind 1: band n; kind 2: attracting, tone n; kind 0: finer than a pixel or undecided
int kind;int nn;float u;vec2 g;bool an;
void orbit(vec2 c,float px){
  vec2 l=dyn==1?lam:c,z=dyn==1?c:l,il=inv(l);kind=0;nn=0;u=0.;g=vec2(0.);an=false;
  vec2 d=vec2(1.,0.);             // dz/dc
  float ll=log(len(l)),P=ll,mx=0.,w1=0.,w2=0.;
  vec2 s=vec2(1e9);int sn=0,nx=8;float lp=0.;
  for(int n=dyn==1?0:1;n<N;n++){
    float a=len(z);
    if(fam==1){                   // lambda e^z
      if(dyn==0&&ll+lp+mx<-9.&&P<-9.){kind=2;nn=n;u=3.*log(1.-P);return;}
      if(z.x>70.){              // convention: band n is the first n with Re z_n > 690
        float R=z.x;vec2 dr=vec2(d.x,-d.y);an=true;
        if(R>690.){kind=1;nn=n;u=3.*log(log(R));g=dr/(R*log(R))*3.;return;}
        float co=cos(red(z.y)+atan(l.y,l.x)),Q=max(2.,R+ll+log(max(abs(co),1e-20)));   // |Re z_{n+1}| = exp(Q)
        if(co>0.){kind=1;nn=n+1;u=3.*log(Q);g=dr/Q*3.;return;}
        // z_{n+1} is far to the left, so z_{n+2} is almost exactly 0: the orbit of 0 starts again
        if(dyn==0){kind=2;nn=n+2;u=3.*Q;g=dr*3.;return;}
        if(per>0&&cut<0.){kind=2;nn=n+1;}else{kind=per>0?2:sng>0?1:0;nn=n+2+sng;}
        u=3.*log(Q);g=dr/Q*3.;return;}
    }else{
      if(a>1e6){kind=1;nn=n;float L=log(a);u=3.*log(L);vec2 q=mul(d,inv(z));g=vec2(q.x,-q.y)/L*3.;an=true;return;}
      if(abs(z.y)>9.){float L=ll+abs(z.y)-.693147;if(L>13.8155){kind=1;nn=n+1;u=3.*log(L);g=sign(z.y)*vec2(d.y,d.x)/L*3.;an=true;return;}}   // the next point, from sinh|y| <= |sin z| <= cosh y
    }
    if(dyn==1&&per>0){
      if(fam==1&&cut<0.){if(z.x<cut){kind=2;nn=n;u=3.*log(log(3.-z.x));g=-vec2(d.x,-d.y)/((3.-z.x)*log(3.-z.x))*3.;an=true;return;}}
      else{
        float r=len(z-cyc);bool mir=false;if(fam==0){float r2=len(z+cyc);if(r2<r){r=r2;mir=true;}}
        if(r<eps){kind=2;nn=n+(mir?1:0);float m=float(n)/float(per);r=max(r,1e-30);
          float sm=deg>1?m-log(log(r)/log(eps))/log(float(deg)):m+log(r/eps)/(-lnr);
          float k=(deg>1?1.:max(1.,-lnr*.6))*1.5;u=sm*k;vec2 o=mir?z+cyc:z-cyc;if(len(o)>1e-15&&len(d)>1e-18){vec2 q=mul(d,inv(o));g=vec2(q.x,-q.y)*(deg>1?-k/(log(r)*log(float(deg))):k/(-lnr));}an=true;return;}
      }
    }
    float w=log(max(len(d),1e-30)*px);
    if(w>1.9&&w1>1.9&&(w2>1.9||fam==0)||w>40.)return;
    w2=w1;w1=w;
    if(dyn==0){
      if(n>8&&len(z-s)<2e-4*(1.+a)&&w<2.){
        float q=0.;int m=0;vec2 y=z;for(int j=0;j<n-sn;j++){if(fam==1){y=mul(l,ce(y));q+=log(max(len(y),1e-30));}else{q+=log(max(len(mul(l,cc(y))),1e-20));y=mul(l,cs(y));}m++;if(len(y-z)<2e-3*(1.+a))break;}
        if(q<-1e-3){kind=2;nn=m;u=fam==1?3.*log(1.-q):5.*log(1.-q)*.8;return;}
      }
      if(n==nx){s=z;sn=n;nx*=2;}
    }
    vec2 k=dyn==0?vec2(1.,0.):vec2(0.);
    if(fam==1){vec2 e=ce(z);lp=z.x;mx=max(mx,P);P+=ll+lp;z=mul(l,e);d=mul(z,(dyn==0?il:vec2(0.))+d);}
    else{vec2 sn_=cs(z);d=(dyn==0?sn_:vec2(0.))+mul(l,mul(cc(z),d));z=mul(l,sn_);}
  }
}
vec3 band(int n){int k=(n+7)%8;
  if(fam==1){vec3 C[8]=vec3[8](vec3(.40,.44,.58),vec3(.27,.20,.47),vec3(.60,.53,.77),vec3(.63,.52,.29),vec3(.45,.36,.60),vec3(.76,.70,.56),vec3(.36,.30,.55),vec3(.56,.49,.72));return C[k];}
  vec3 C[8]=vec3[8](vec3(.30,.44,.52),vec3(.38,.60,.49),vec3(.25,.33,.55),vec3(.66,.41,.34),vec3(.55,.64,.52),vec3(.21,.25,.45),vec3(.60,.31,.30),vec3(.72,.67,.53));return C[k];}
vec3 disc(int n){int k=n%4;
  if(fam==1){vec3 C[4]=vec3[4](vec3(.36,.56,.47),vec3(.47,.68,.58),vec3(.20,.38,.36),vec3(.66,.78,.68));return C[k];}
  vec3 C[4]=vec3[4](vec3(.72,.60,.30),vec3(.84,.76,.55),vec3(.55,.40,.20),vec3(.80,.78,.66));return C[k];}
void main(){
  float px=zoom/res.y;vec2 c=ctr+(uv-.5)*vec2(res.x/res.y,1.)*zoom;
  orbit(c,px);
  vec2 dx=vec2(dFdx(u),dFdy(u))/px*dFdx(uv.x)*res.x;
  int kk=kind;float kd=abs(dFdx(float(kk)))+abs(dFdy(float(kk)))+abs(dFdx(float(nn)))+abs(dFdy(float(nn)));
  vec3 base;float sh=1.;
  if(kk==0){O=vec4(dyn==0?(fam==1?vec3(.17,.23,.23):vec3(.12,.10,.15)):(fam==1?vec3(.12,.11,.19):vec3(.13,.11,.17)),1.);return;}
  vec2 G=an?g:(kd>0.?vec2(0.):dx);
  float gp=length(G)*px;                       // ribs per pixel
  float res_=1.-smoothstep(.18,.5,gp);
  base=kk==1?band(nn):disc(nn);
  float ph=TAU*fract(u);vec2 dir=length(G)>0.?G/length(G):vec2(0.);
  float slope=sin(ph)*res_;
  vec3 nrm=normalize(vec3(dir*slope*.95,1.));
  float li=dot(nrm,normalize(vec3(-.45,.62,.72)));
  float sp=pow(max(0.,dot(nrm,normalize(vec3(-.30,.42,.95)))),26.)*res_;
  O=vec4(base*(.34+.92*li)+vec3(1.,.96,.88)*sp*.16,1.);
}`;

  function setup(cv) {
    var gl = cv.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true }); if (!gl) return null;
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    var U = {}; "res ctr lam cyc zoom lnr eps cut fam dyn per N deg sng".split(" ").forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    return { gl: gl, cv: cv, U: U };
  }
  var HOME = { 0: { p: [1.2, 0, 8.2], j: [0, 0, 7.4] }, 1: { p: [.6, 0, 9.4], j: [1.6, 0, 9.4] } };
  var S = { fam: 0, lam: [1.5, .28], p: null, j: null, fate: {}, tool: "pick", orb: true };
  function home(k) { var h = HOME[S.fam][k]; S[k] = { c: [h[0], h[1]], z: h[2] }; }
  home("p"); home("j");
  var DPR = Math.min(window.devicePixelRatio || 1, 2), LOW = .002;
  var V = {};
  ["p", "j"].forEach(function (k) {
    var o = V[k] = { k: k, g: $(".l" + k), c: $(".l" + k + "c"), o: $(".l" + k + "o"), job: 0, left: 0, pend: false, quick: false, tm: 0 };
    try { o.gl = setup(o.g); } catch (e) { o.gl = null; }
    o.g.addEventListener("webglcontextlost", function () { o.gl = null; kick(k); });
  });

  // ---- workers
  var pool = [], queue = [], jobs = 0, local = false;
  function done(d) {
    var o = V[d.k]; if (o.job !== d.job) return;
    o.c.getContext("2d").putImageData(new ImageData(d.px, d.W), 0, d.y0); if (!--o.left) { o.c.classList.add("full"); root.dispatchEvent(new CustomEvent("lamdone", { detail: d.k })); }
  }
  function feed() {
    pool.forEach(function (w) { if (!w.busy && queue.length) { w.busy = true; w.postMessage(queue.shift()); } });
    if (local && queue.length && !feed.t) feed.t = setTimeout(function () { feed.t = 0; var s = performance.now(); while (queue.length && performance.now() - s < 30) { var q = queue.shift(); q.px = C.strip(q).px; done(q); } feed(); }, 0);
  }
  (function () {
    try {
      var u = URL.createObjectURL(new Blob(["var C=(" + core.toString() + ")();onmessage=function(e){var o=e.data,r=C.strip(o);postMessage({px:r.px,k:o.k,job:o.job,W:o.W,y0:o.y0},[r.px.buffer])}"], { type: "text/javascript" }));
      for (var i = 0, n = Math.max(2, Math.min(8, (navigator.hardwareConcurrency || 4) - 1)); i < n; i++) (function (w) {
        w.onmessage = function (e) { w.busy = false; done(e.data); feed(); };
        w.onerror = function () { pool = []; if (!local) { local = true; V.p.job = V.j.job = 0; queue = []; kick(); } };
        pool.push(w);
      })(new Worker(u));
    } catch (e) { pool = []; local = true; }
  })();
  function job(k, W, H) { var v = S[k], t = S.fate, D = k === "j" ? 1 : 0; return { k: k, F: S.fam, l: S.lam, t: D ? { per: t.per, w: t.w, abs: t.abs, q: t.q, deg: t.deg, cut: t.cut, eps: t.eps, sng: t.sng } : null, dyn: D, c: v.c.slice(), z: v.z, W: W, H: H }; }
  function exact(o) {
    var r = o.c.getBoundingClientRect(), W = Math.max(2, Math.round(r.width * Math.max(2, DPR))), H = Math.max(2, Math.round(r.height * Math.max(2, DPR))), m = H / 2, L = [], y;
    o.c.width = W; o.c.height = H; o.job = ++jobs; o.c.classList.remove("full");
    for (y = 0; y < H; y += 16) { var q = job(o.k, W, H); q.job = o.job; q.y0 = y; q.y1 = Math.min(H, y + 16); L.push(q); }
    L.sort(function (a, b) { return Math.abs(a.y0 - m) - Math.abs(b.y0 - m); }); o.left = L.length;
    var A = queue, B = []; while (A.length || L.length) { if (L.length) B.push(L.shift()); if (A.length) B.push(A.shift()); } queue = B; feed();
  }
  function stop(o) { if (!o.job) return; o.job = 0; queue = queue.filter(function (q) { return q.k !== o.k; }); o.c.width = 2; o.c.height = 2; }

  // ---- quick preview
  function fit(cv, s) { var r = cv.getBoundingClientRect(), w = Math.max(2, Math.round(r.width * s)), h = Math.max(2, Math.round(r.height * s)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return r; }
  function preview(o) {
    var v = S[o.k], t = S.fate, D = o.k === "j" ? 1 : 0;
    if (!o.gl || v.z < LOW) {       // no WebGL, or too deep for 32-bit numbers: a coarse picture with 64-bit numbers
      var r = o.c.getBoundingClientRect(), H = 64, W = Math.max(2, Math.round(H * r.width / r.height)), q = job(o.k, W, H); q.y0 = 0; q.y1 = H;
      o.c.width = W; o.c.height = H; o.c.getContext("2d").putImageData(new ImageData(C.strip(q).px, W), 0, 0); return;
    }
    fit(o.g, o.quick ? Math.min(1, DPR * .5) : Math.max(2, DPR)); var g = o.gl.gl, U = o.gl.U; g.viewport(0, 0, o.g.width, o.g.height);
    g.uniform2f(U.res, o.g.width, o.g.height); g.uniform2f(U.ctr, v.c[0], v.c[1]); g.uniform1f(U.zoom, v.z); g.uniform2f(U.lam, S.lam[0], S.lam[1]);
    g.uniform1i(U.fam, S.fam); g.uniform1i(U.dyn, D); g.uniform1i(U.per, t.per || 0); g.uniform1f(U.cut, t.cut || 0);
    if (t.per) { g.uniform2f(U.cyc, t.w[0], t.w[1]); g.uniform1f(U.lnr, Math.max(-70, t.q)); g.uniform1f(U.eps, Math.max(1e-5, t.eps)); g.uniform1i(U.deg, t.abs < 1e-4 ? t.deg : 1); }
    g.uniform1i(U.sng, t.sng || 0);
    g.uniform1i(U.N, D ? (t.per ? Math.min(900, 120 + 60 * t.per + Math.round(8 / (1.0001 - t.abs))) : 90) : 260);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  }
  function scr(cv, v, z) { var r = cv.getBoundingClientRect(); return [((z[0] - v.c[0]) / (v.z * r.width / r.height) + .5) * r.width, (.5 - (z[1] - v.c[1]) / v.z) * r.height]; }
  function over(k) {
    var o = V[k], r = fit(o.o, DPR), c = o.o.getContext("2d"); c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, r.width, r.height);
    if (k === "p") { var a = scr(o.o, S.p, S.lam); c.lineWidth = 4; c.strokeStyle = "rgba(5,8,18,.75)"; c.beginPath(); c.arc(a[0], a[1], 9, 0, 7); c.stroke(); c.lineWidth = 2; c.strokeStyle = "#fff"; c.beginPath(); c.arc(a[0], a[1], 9, 0, 7); c.stroke(); c.fillStyle = "#fff"; c.beginPath(); c.arc(a[0], a[1], 2.2, 0, 7); c.fill(); return; }
    if (!S.orb || !S.fate.tr) return;
    var pts = [S.fam ? [0, 0] : [Math.PI / 2, 0]].concat(S.fate.tr).map(function (z) { return scr(o.o, S.j, z); });
    c.lineJoin = "round"; c.beginPath(); pts.forEach(function (p, i) { var x = Math.max(-4e3, Math.min(4e3, p[0])), y = Math.max(-4e3, Math.min(4e3, p[1])); i ? c.lineTo(x, y) : c.moveTo(x, y); });
    c.lineWidth = 3; c.strokeStyle = "rgba(5,8,18,.45)"; c.stroke(); c.lineWidth = 1.2; c.strokeStyle = "rgba(255,255,255,.75)"; c.stroke();
    pts.forEach(function (p, i) { c.beginPath(); c.arc(p[0], p[1], i ? 2.6 : 4.4, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 1; c.strokeStyle = "rgba(5,8,18,.8)"; c.stroke(); });
  }

  // ---- words
  function num(x, k) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(k); }
  function fmt(l) { var k = Math.max(3, Math.min(12, Math.ceil(-Math.log10(S.p.z)) + 4)); if (S.p.z > 1) k = 3; return num(l[0], k) + (l[1] < 0 ? " − " : " + ") + Math.abs(l[1]).toFixed(k) + " <i>i</i>"; }
  var EXACT = { "0:3.141592653589793,0": [[Math.PI, 0], [0, 0]], "1:0,6.283185307179586": [[0, 2 * Math.PI]] };      // orbits that are known exactly
  var PROOF = {
    "0:3.141592653589793,0": "For λ = π the critical values ±π land on 0 at the next step, and 0 is a repelling fixed point. So the Julia set is the whole plane.",
    "1:0,6.283185307179586": "For λ = 2πi the orbit of 0 lands at once on the fixed point 2πi, which is repelling. So the Julia set is the whole plane.",
    "1:0.3,0": "The fixed point attracts the orbit of 0. For 0 < λ < 1/e the Julia set is a union of disjoint curves, the hairs (Devaney and Krych, 1984). They are too thin to be seen here. Green points lie in the Fatou set. The other colours leave it open.",
    "1:1,0": "For λ > 1/e the orbit of 0 runs along the real line to ∞, and the Julia set is the whole plane. For λ = 1 this is the theorem of Misiurewicz, 1981."
  };
  function key() { return S.fam + ":" + S.lam.join(","); }
  function rho(t) { return t.abs < 5e-4 ? (t.q < -650 || t.abs < 1e-12 ? "0" : t.abs.toExponential(1)) : t.abs < .01 ? t.abs.toExponential(1) : t.abs.toFixed(t.abs > .999 ? 6 : 3); }
  function sup(s) { return s.replace(/e([+-])(\d+)/, function (_, g, d) { return " · 10" + (g === "-" ? "⁻" : "") + d.replace(/\d/g, function (x) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[x]; }); }); }
  function words() {
    var t = S.fate, big = S.fam ? "Re zₙ > 690" : "|zₙ| > 10⁶", A = S.fam ? "The orbit of 0" : "The critical orbit", h, s, k = key();
    var rest = " The other colours leave it open.";
    if (t.per) {
      h = t.per === 1 ? "An attracting fixed point" : "An attracting cycle of period " + t.per;
      s = A + " converges to it, with multiplier |ρ| ≈ " + sup(rho(t)) + ". ";
      if (S.fam) s += "The Fatou set is its basin, and the Julia set is the rest. Green points lie in the basin." + rest;
      else s += "The Fatou set is the set of all points that this " + (t.per === 1 ? "point" : "cycle") + (sym(t) ? " attracts" : " or its mirror image under z ↦ −z attracts") + ", and the Julia set is the rest. Gold points lie in the Fatou set." + rest;
    } else if (t.band) { h = "No attracting cycle seen"; s = A + " has " + big + " for the first time at n = " + t.band + ", and the computation stops there. This is a convention and not a proof that the orbit tends to ∞."; }
    else if (t.lost) { h = "Undecided"; s = "Here " + A[0].toLowerCase() + A.slice(1) + " depends on λ so sensitively that 64-bit numbers cannot follow it."; }
    else { h = "Undecided"; s = "In 20 000 steps the computation found neither an attracting cycle nor a point with " + big + "."; }
    if (PROOF[k]) { s = PROOF[k]; if (!t.per) h = "No attracting cycle"; }
    $(".lh").textContent = h; $(".ls").textContent = s; $(".lv").innerHTML = "λ = " + fmt(S.lam);
  }
  function sym(t) { return t.cyc.some(function (z) { return Math.hypot(z[0] + t.cyc[0][0], z[1] + t.cyc[0][1]) < 1e-6; }); }

  // ---- when to draw
  var vis = false;
  function draw(o) { o.pend = false; if (!vis) return; preview(o); over(o.k); if (!o.quick) exact(o); }
  function kick(what, quick) {
    (what ? [V[what]] : [V.p, V.j]).forEach(function (o) {
      stop(o); o.quick = !!quick; if (!o.pend) { o.pend = true; requestAnimationFrame(function () { draw(o); }); }
      clearTimeout(o.tm); if (quick) o.tm = setTimeout(function () { o.quick = false; if (!o.pend) { o.pend = true; requestAnimationFrame(function () { draw(o); }); } }, 180);
    });
  }
  function setLam(l, quick) {
    if (Math.hypot(l[0], l[1]) < 1e-3) l = [1e-3, 0];
    S.lam = l; S.fate = C.fate(S.fam, l); var e = EXACT[key()]; if (e) S.fate = { tr: e, sng: 0 };
    words(); root.querySelectorAll("[data-l]").forEach(function (b) { b.classList.toggle("on", b.dataset.l === l.join(",")); });
    over("p"); kick("j", quick);
  }
  function at(cv, v, x, y) { var r = cv.getBoundingClientRect(); return [v.c[0] + ((x - r.left) / r.width - .5) * v.z * r.width / r.height, v.c[1] + (.5 - (y - r.top) / r.height) * v.z]; }
  function zoomAt(k, p, f, quick) { var v = S[k], z = Math.min(40, Math.max(1e-6, v.z * f)); f = z / v.z; v.c = [p[0] + (v.c[0] - p[0]) * f, p[1] + (v.c[1] - p[1]) * f]; v.z = z; if (k === "p") $(".lv").innerHTML = "λ = " + fmt(S.lam); kick(k, quick); }
  function wire(k) {
    var cv = V[k].o, ptr = {}, last = null;
    cv.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(k, at(cv, S[k], e.clientX, e.clientY), Math.exp(e.deltaY * (e.ctrlKey ? .01 : .002)), true); }, { passive: false });
    cv.addEventListener("pointerdown", function (e) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} ptr[e.pointerId] = [e.clientX, e.clientY]; last = null; if (k === "p" && S.tool === "pick" && Object.keys(ptr).length === 1) setLam(at(cv, S.p, e.clientX, e.clientY), true); });
    cv.addEventListener("pointermove", function (e) {
      var o = ptr[e.pointerId]; if (!o) return; var ids = Object.keys(ptr), r = cv.getBoundingClientRect(), v = S[k];
      if (ids.length >= 2) {
        ptr[e.pointerId] = [e.clientX, e.clientY]; var a = ptr[ids[0]], b = ptr[ids[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]));
        if (last) { v.c = [v.c[0] - (m[0] - last.m[0]) / r.height * v.z, v.c[1] + (m[1] - last.m[1]) / r.height * v.z]; zoomAt(k, at(cv, v, m[0], m[1]), last.d / d, true); } last = { m: m, d: d }; return;
      }
      ptr[e.pointerId] = [e.clientX, e.clientY];
      if (k === "p" && S.tool === "pick") { setLam(at(cv, S.p, e.clientX, e.clientY), true); return; }
      v.c = [v.c[0] - (e.clientX - o[0]) / r.height * v.z, v.c[1] + (e.clientY - o[1]) / r.height * v.z]; kick(k, true);
    });
    function up(e) { delete ptr[e.pointerId]; last = null; }
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  }
  wire("p"); wire("j");
  V.p.o.addEventListener("keydown", function (e) { var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); setLam([S.lam[0] + d[0] * S.p.z / 200, S.lam[1] + d[1] * S.p.z / 200], true); });
  root.querySelectorAll("[data-z]").forEach(function (b) { b.addEventListener("click", function () { var q = b.dataset.z.split(" "), k = q[0]; if (q[1] === "home") { home(k); words(); kick(k); } else zoomAt(k, k === "p" ? S.lam : S[k].c, q[1] === "in" ? .5 : 2); }); });
  root.querySelectorAll("[data-tool]").forEach(function (b) { b.addEventListener("click", function () { S.tool = b.dataset.tool; root.querySelectorAll("[data-tool]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); V.p.o.style.cursor = S.tool === "pick" ? "crosshair" : "grab"; }); });
  var lo = $(".lo"); if (lo) lo.addEventListener("click", function () { S.orb = !S.orb; lo.classList.toggle("on", S.orb); lo.setAttribute("aria-pressed", S.orb); over("j"); });
  function family(f, l) { S.fam = f; home("p"); home("j"); root.dataset.fam = f; root.querySelectorAll("button[data-fam]").forEach(function (x) { var y = +x.dataset.fam === f; x.classList.toggle("on", y); x.setAttribute("aria-pressed", y); }); kick("p"); setLam(l); }
  root.querySelectorAll("button[data-fam]").forEach(function (b) { b.addEventListener("click", function () { family(+b.dataset.fam, b.dataset.fam === "0" ? [1.5, .28] : [1.9, 2.55]); }); });
  root.querySelectorAll("[data-l]").forEach(function (b) { b.addEventListener("click", function () { home("j"); home("p"); kick("p"); setLam(b.dataset.l.split(",").map(Number)); }); });
  new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; var was = vis; vis = v; if (v && !was) ["p", "j"].forEach(function (k) { if (!V[k].job) kick(k); }); }, { rootMargin: "200px" }).observe(root);
  var wd = 0; new ResizeObserver(function () { var w = V.p.o.getBoundingClientRect().width; if (Math.abs(w - wd) > .5) { wd = w; kick(); } }).observe(root);
  window.LAMAPI = { S: S, V: V, core: C, mk: core, set: setLam, family: family, kick: kick };
  family(0, S.lam);
})();
