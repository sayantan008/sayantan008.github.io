// Live explorer for root-finding methods applied to f(z) = sin z (WebGL).
// All thirty-one methods of the site (v91). The first five are written out for sin z; the other twenty-six use the same
// formulas as rootlab.js, which also draws every orbit in double precision. rootlab.js has to load before this file.
// Each point is coloured by the root k*pi its orbit converges to; brightness shows how fast.
// Scroll / pinch to zoom toward the pointer, drag to pan, click to draw an orbit, double-click to reset.
(function () {
  var root = document.querySelector("[data-newton]");
  if (!root) return;
  var cv = root.querySelector(".nw-c"), oc = root.querySelector(".nw-o");
  var outP = root.querySelector(".nw-p"), outZ = root.querySelector(".nw-z"), outR = root.querySelector(".nw-r");

  var VS = "attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = "precision highp float;varying vec2 uv;uniform vec2 res;uniform vec2 ctr;uniform float zoom;const int method=0;const float WD=0.,WX=0.,CC=0.,LP=1.;uniform int theme;uniform float lines;uniform int glossy;" +
    "const float PI=3.14159265359;const float EPS=.04;" +
    "vec2 cmul(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}" +
    "vec2 cdiv(vec2 a,vec2 b){return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/(dot(b,b)+1e-30);}" +
    "vec2 dv(vec2 a,vec2 b){float m=max(abs(b.x),abs(b.y))+1e-30;b/=m;a/=m;return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/dot(b,b);}" +
    "void F(vec2 z,out vec2 f,out vec2 g){float y=clamp(z.y,-40.,40.),e=exp(y),c=.5*(e+1./e),s=abs(y)<.1?y*(1.+y*y/6.):.5*(e-1./e),sx=sin(z.x),cx=cos(z.x);f=vec2(sx*c,cx*s);g=vec2(cx*c,-sx*s);}" +
    "vec2 ctan(vec2 z){if(abs(z.y)>20.)return vec2(0.,sign(z.y));vec2 f,g;F(z,f,g);return dv(f,g);}" +
    "vec2 csin(vec2 z){float e=exp(clamp(z.y,-40.,40.)),ei=1./e;return vec2(sin(z.x)*.5*(e+ei),cos(z.x)*.5*(e-ei));}" +
    "vec2 ccos(vec2 z){float e=exp(clamp(z.y,-40.,40.)),ei=1./e;return vec2(cos(z.x)*.5*(e+ei),-sin(z.x)*.5*(e-ei));}" +
    // 0 Newton, 1 Schroeder, 2 Chebyshev, 3 Halley, 4 Steffensen
    "vec2 step1(vec2 z){if(method==1)return z-.5*csin(2.*z);" +
    "if(method==3)return z-2.*cdiv(csin(2.*z),vec2(3.,0.)+ccos(2.*z));" +
    "if(method==4){vec2 s=csin(z);return z-cdiv(cmul(s,s),csin(z+s)-s);}" +
    "vec2 t=ctan(z);if(method==2){vec2 t2=cmul(t,t);return z-cmul(vec2(1.,0.)-.5*t2,t);}return z-t;}" +
    // 5 Abbasbandy, 6 super-Halley, 7 Laguerre (n = .7), 8 Potra-Ptak, 9 Weerakoon-Fernando, 10 Simpson-Newton, 11 Ostrowski,
    // 12 King (beta = 3), 13 Jarratt, 14 Neta (alpha = -1/2), 15 Kung-Traub, 16 secant (the point before z0 is z0 + 0.1),
    // 17 exponential Newton, 18 Newton-secant, 19 midpoint Newton, 20 harmonic-mean Newton, 21 Householder (order 4),
    // 22 King-Werner (pv is its second point), 23 momentum 1/2, 24 Runge-Kutta with h = 5/2, 25 S-iteration, 26 Chebyshev-Halley with alpha = i/2,
    // 27 Stirling, 28 inverse quadratic interpolation (pv, PW: the two points before), 29 Ehrlich-Aberth (pv, PW: the other two finders), 30 heavy ball i/2.
    // u = f/f', L = f f''/f'^2, a = f(y)/f(z), b = f(w)/f(z): ratios only, so nothing overflows
    "const vec2 I=vec2(1.,0.);" +
    "vec2 csq(vec2 a){float m=length(a),r=sqrt(.5*(m+abs(a.x)));if(r==0.)return vec2(0.);float s=a.y/(2.*r);return a.x>=0.?vec2(r,s):vec2(abs(s),a.y<0.?-r:r);}" +
    "vec2 cap(vec2 a){a=clamp(a,-1e30,1e30);float m=max(abs(a.x),abs(a.y));return m>1e8?a*(1e8/m):a;}" +
    "vec2 al(vec2 q){vec2 i=dv(I,q);return -.5*vec2(log(length(q)),atan(q.y,q.x))+cmul(i,vec2(-1./6.,0.)+cmul(i,vec2(.0625,0.)-.035185*i));}" +
    // exponential Newton far from the real axis: k steps at once (see fall in rootlab.js)
    "float fall(inout vec2 z){bool up=z.y>0.;vec2 q=up?vec2(z.y,-z.x):vec2(-z.y,z.x);float k=floor(q.x-9.);if(k<1.)return 0.;vec2 t=vec2(q.x-k,q.y),a=al(q),p=t;for(int i=0;i<12;i++)p=t+al(p)-a;z=up?vec2(-p.y,p.x):vec2(p.y,-p.x);return k;}" +
    "vec2 YN,WN,PW;vec2 slope(vec2 z,vec2 p){vec2 h=.5*(z-p),s,c,q;F(h,s,q);F(.5*(z+p),q,c);return max(abs(h.x),abs(h.y))<1e-3?c:dv(cmul(c,s),h);}" +
    "vec2 sec(vec2 u,vec2 v){vec2 f,g,p,q;F(u,f,q);F(v,g,q);if(dot(g,g)<dot(f,f)){p=u;u=v;v=p;f=g;}return u-dv(f,slope(u,v));}" +
    "vec2 iq(vec2 A,vec2 B,vec2 z){float a=abs(A.y),b=abs(B.y),c=abs(z.y),mx=max(a,max(b,c)),mn=min(a,min(b,c)),md=a+b+c-mx-mn;if(md>14.&&md-mn>14.)return mn==a?A:mn==b?B:z;if(mx>14.&&mx-md>14.)return mx==a?sec(z,B):mx==b?sec(z,A):sec(B,A);" +
    "vec2 f,g,q,r;if(length(z-A)<length(z-B)){q=A;A=B;B=q;}F(z,f,q);F(B,g,q);q=dv(I,slope(z,B));r=dv(I,slope(B,A));return z-cmul(f,q)+cmul(dv(cmul(q-r,f),cmul(slope(z,A),z-A)),g);}" +
    "vec2 inv(vec2 d){return dv(I,dot(d,d)<1e-16?vec2(1e-8,0.):d);}vec2 ea(vec2 v,vec2 a,vec2 b){vec2 f,g;F(v,f,g);return v-dv(f,g-cmul(f,inv(v-a)+inv(v-b)));}" +
    // Ehrlich-Aberth with the first finder far away: k steps at once (see fallE in rootlab.js)
    "vec2 aE(vec2 x,float D){vec2 i=dv(I,x);return 2.*vec2(log(length(x)),atan(x.y,x.x))+cmul(i,I+cmul(i,vec2(D+.8333333,0.)+(.5555556-D)*i));}" +
    "float fallE(inout vec2 v,vec2 p,vec2 q){float r1=PI*floor(p.x/PI+.5),r2=PI*floor(q.x/PI+.5);if(length(p-vec2(r1,0.))>.02||length(q-vec2(r2,0.))>.02)return 0.;bool up=v.y>0.;float m=.5*(r1+r2),D=.25*(r1-r2)*(r1-r2),E=16.+sqrt(D);" +
    "vec2 x=vec2(abs(v.y),up?m-v.x:v.x-m);float k=floor(x.x-E+2.*log(length(vec2(E,x.y))/length(x)));if(k<1.)return 0.;vec2 t=vec2(x.x-k,x.y),a=aE(x,D),w=t;for(int i=0;i<14;i++)w=t+aE(w,D)-a;v=vec2(up?m-w.y:m+w.y,up?w.x:-w.x);return k;}" +
    "vec2 soc(vec2 a,vec2 m){vec2 f,g,p,q;if(abs(a.y)>12.&&abs(m.y)>12.){float s=sign(a.y),e=exp(clamp(abs(a.y)-abs(m.y),-60.,60.)),t=sign(m.y)*m.x-s*a.x;return s*e*vec2(-sin(t),cos(t));}F(a,f,g);F(m,p,q);return dv(f,q);}" +
    "vec2 stepX(vec2 z,vec2 pv){vec2 f,g,p,q,r;" +
    "if(method==28){YN=z;WN=pv;return clamp(iq(PW,pv,z),-1e30,1e30);}if(method==29){YN=clamp(ea(pv,z,PW),-1e5,1e5);WN=clamp(ea(PW,z,pv),-1e5,1e5);return ea(z,pv,PW);}if(method==30){p=.5*(z-pv);return z-ctan(z)+vec2(-p.y,p.x);}" +
    "if(method==27){F(z,f,g);F(z-f,p,q);return z-dv(f,q);}" +
    "if(method==22){p=.5*(z+pv);q=z-soc(z,p);YN=clamp(q-soc(q,p),-1e6,1e6);return q;}if(method==23){p=z+.5*(z-pv);return p-ctan(p);}F(z,f,g);" +
    "if(method==16){vec2 h=.5*(z-pv),s,c;F(h,s,q);F(.5*(z+pv),p,c);return z-cmul(f,dv(h,cmul(c,s)));}" +
    "vec2 u=dv(f,g),L=-cmul(u,u);" +
    "if(method==5)return z-cmul(u,I+.5*cmul(L,I+L));if(method==6)return z-.5*(u+cmul(f,g));" +
    "if(method==7){r=csq(vec2(.09,0.)+.21*L);p=I+r;q=I-r;return z-dv(.7*u,length(p)>length(q)?p:q);}" +
    "if(method==24){p=ctan(z-1.25*u);q=ctan(z-1.25*p);r=ctan(z-2.5*q);return z-.4166666667*(u+2.*p+2.*q+r);}" +
    "if(method==25)return z-.5*u-cmul(vec2(.5),ctan(z-cmul(vec2(.5),u)));if(method==26)return z-cmul(u,I+dv(L,vec2(2.+L.y,-L.x)));" +
    "if(method==17){p=dv(u,z);float e=exp(clamp(-p.x,-80.,80.));return cmul(z,e*vec2(cos(p.y),-sin(p.y)));}" +
    "if(method==21){p=cmul(u,u);return z-cmul(u,dv(6.*I+3.*p,6.*I+5.*p));}" +
    "vec2 y=z-u*(method==13?2./3.:method==19?.5:1.),Y,Z;F(y,Y,Z);" +
    "if(method==19)return z-cmul(u,dv(I,cap(dv(Z,g))));if(method==20)return z-.5*cmul(u,I+dv(I,cap(dv(Z,g))));" +
    "if(method==9)return z-dv(2.*u,I+cap(dv(Z,g)));" +
    "if(method==10){F(.5*(z+y),p,q);return z-dv(6.*u,I+4.*cap(dv(q,g))+cap(dv(Z,g)));}" +
    "if(method==13){vec2 c=3.*cap(dv(Z,g));return z-.5*cmul(u,dv(c+I,c-I));}" +
    "vec2 a=cap(dv(Y,f)),ua=cmul(u,a);" +
    "if(method==8)return y-ua;if(method==18)return z-dv(u,I-a);if(method==11)return y-dv(ua,I-2.*a);if(method==12)return y-cmul(ua,dv(I+3.*a,I+a));" +
    "if(method==14){vec2 w=y-cmul(ua,dv(I-.5*a,I-2.5*a));F(w,p,q);vec2 b=cap(dv(p,f));return w-cmul(cmul(u,b),dv(I-a,I-3.*a));}" +
    "vec2 e=I-a,A=dv(dv(a,e),e),w=y-cmul(u,A);F(w,p,q);vec2 b=cap(dv(p,f)),v=I-b,B=dv(dv(b,v),v);" +
    "return w-cmul(cmul(u,A),cmul(B,dv(I+cmul(a,a-b),a-b)));}" +
    // One orbit: x is kept near 0 by whole periods, and far from the real axis whole runs of equal steps WD are taken at once.
    // Returns the smooth number of steps, the root, the stripe average and whether a root was reached within 300 steps.
    "vec4 orbitX(vec2 z,float eps){float n=0.,k=0.,ko=0.,d=1.,dp=1.,sa=0.,last=.5,c=0.;bool ok=false;const bool tw=method==22||method==23||method==28||method==30;const vec2 st=method==22?vec2(0.,-.3615445):method==28?vec2(0.,.8341152):method==30?vec2(-.4,.8):vec2(0.,2.);vec2 pv=tw?z:z+vec2(.1,0.);if(method==28){PW=z-vec2(.5,0.);pv=z+vec2(.5,0.);}if(method==29){vec2 e=z-vec2(.5*PI,0.);pv=vec2(.5*PI,0.)+cmul(e,vec2(-.5,.8660254));PW=vec2(.5*PI,0.)+cmul(e,vec2(-.5,-.8660254));}" +
    "for(int i=0;i<300;i++){vec2 y=stepX(z,pv);pv=method==22||method==28||method==29?YN:z;if(method>27)PW=WN;z=y;if(!(max(abs(z.x),abs(z.y))<1e6)&&!(method==28&&abs(z.y)>30.))break;if(method==29&&abs(z.y)>18.)n+=fallE(z,pv,PW);if(method==17&&abs(z.y)>12.){n+=fall(z);}" +
    "if(method!=17&&abs(z.x)>30.){float s=floor(z.x/PI+.5);z.x-=s*PI;pv.x-=s*PI;PW.x-=s*PI;ko+=s;}" +
    "if(method!=17&&abs(z.y)>12.){if(WD>0.&&(!tw||(length(pv-z-sign(z.y)*st)<4e-3+4e-7*length(z)&&(method!=28||length(PW-pv-sign(z.y)*st)<4e-3+4e-7*length(z))))){float s=sign(z.y),j=floor((abs(z.y)-11.)/WD)+1.;z+=s*j*vec2(WX,-WD);if(tw){pv=z+s*st;PW=z+2.*s*st;}n+=j;}else if(!tw&&method!=29&&abs(z.y)>(method==27?12.:40.))break;}" +
    "if(n>299.)break;k=floor(z.x/PI+.5);vec2 w=z-vec2(k*PI,0.);d=length(w);last=d<2e-5?.5:.5+.5*sin(5.*atan(w.y,w.x));if(d<eps&&(!tw||length(z-pv)<(method==30?3.*eps:.3))){ok=true;break;}dp=d;sa+=last;c+=1.;n+=1.;}" +
    "if(!ok)return vec4(n,0.,.5,0.);float f;" +
    "if(LP==0.)f=-log(max(d,1e-9)/eps)/(method==24?.4331896:method==30?.091678:.7732);else if(method==17&&k==0.)f=-log(max(d,1e-30)/eps);" +
    "else{float cc=CC,ld=log(max(d,1e-30));if(method==27)cc=mod(k+ko,2.)<.5?-.8958797:.3030679;if(method==29)cc=log(max(.05,length(inv(z-pv)+inv(z-PW))));if(d<2e-5)ld=method==16||method==28?-10.8:min(-10.8,exp(LP)*log(dp)+cc*(exp(LP)-1.));f=log((ld+cc)/(log(eps)+cc))/LP;}" +
    "float fr=1.-clamp(f,0.,1.);return vec4(n+(eps<EPS?0.:fr),k+ko,mix(sa/max(c,1.),(sa+last)/(c+1.),fr),1.);}" +
    "vec3 hue(float k){" +
    "if(theme==1){float u=fract(k*.137+.05);return .55+.45*cos(6.2832*(u+vec3(0.,.1,.2)))*vec3(1.,.55,.3);}" +
    "if(theme==2){float u=fract(k*.23);return .5+.45*cos(6.2832*(u+vec3(.85,.2,.55)));}" +
    "float m=mod(k,5.);if(m<.5)return vec3(.16,.47,.83);if(m<1.5)return vec3(.92,.42,.2);if(m<2.5)return vec3(.7,.35,.75);if(m<3.5)return vec3(.95,.78,.25);return vec3(.11,.68,.47);}" +
    "vec3 classic(vec2 z){float n=0.;bool ok=false;float k=0.;float dist=1.;" +
    "if(method>4){vec4 o=orbitX(z,1e-4);n=o.x;k=o.y;ok=o.w>.5;}else for(int i=0;i<300;i++){z=step1(z);if(abs(z.y)>((method==1||method==4)?60.:400.)||z.x!=z.x)break;k=floor(z.x/PI+.5);dist=length(z-vec2(k*PI,0.));if(dist<1e-4){ok=true;break;}n+=1.;}" +
    "vec3 col;if(!ok){col=vec3(.03,.035,.06);}else{float sh=exp(-n*.09);col=hue(k)*(.22+.78*sh);col+=vec3(1.,.95,.85)*.35*pow(sh,6.);}return col;}" +
    // Art Basins: smooth count, root index, stripe average -> a glossy relief, lit from the upper left
    "vec4 orbit(vec2 z){if(method>4)return orbitX(z,EPS);float n=0.,k=0.,d=1.,sa=0.,last=0.;bool ok=false;" +
    "for(int i=0;i<300;i++){z=step1(z);if(abs(z.y)>((method==1||method==4)?60.:400.)||z.x!=z.x)break;k=floor(z.x/PI+.5);vec2 w=z-vec2(k*PI,0.);d=length(w);last=.5+.5*sin(5.*atan(w.y,w.x));if(d<EPS){ok=true;break;}sa+=last;n+=1.;}" +
    "if(!ok)return vec4(n,0.,.5,0.);" +
    "float cc=method==0?-.5493:(method==1?-.2027:(method==4?0.:-.8959));float f=clamp(log((log(d)+cc)/(log(EPS)+cc))/log(3.),0.,1.);float fr=1.-f;" +
    "float s=n+fr;float st=mix(sa/max(n,1.),(sa+last)/(n+1.),fr);return vec4(s,k,st,1.);}" +
    "vec3 palette(float t){vec3 a,b,d;" +
    "if(theme==0){a=vec3(.45,.42,.50);b=vec3(.50,.42,.45);d=vec3(.05,.12,.50);}" +
    "else if(theme==1){a=vec3(.56,.36,.20);b=vec3(.44,.34,.20);d=vec3(.0,.09,.22);}" +
    "else{a=vec3(.42,.40,.44);b=vec3(.40,.36,.40);d=vec3(.55,.70,.92);}return a+b*cos(6.2832*(t+d));}" +
    "float height(vec4 o){return o.x+.18*sin(6.2832*o.x)+.22*o.z;}" +
    "vec3 gloss(vec2 z,float px){vec4 o=orbit(z);if(o.w<.5)return vec3(.015,.02,.045);" +
    "vec4 ox=orbit(z+vec2(px,0.)),oy=orbit(z+vec2(0.,px));float h=height(o);vec2 g=vec2(0.);float edge=0.;" +
    "if(ox.w>.5&&ox.y==o.y)g.x=height(ox)-h;else edge+=.5;if(oy.w>.5&&oy.y==o.y)g.y=height(oy)-h;else edge+=.5;" +
    "g=clamp(g*22.,-6.,6.);g=g/(1.+.45*length(g));vec3 nrm=normalize(vec3(-g,1.));" +
    "vec3 L=normalize(vec3(-.542,.542,.643));vec3 Hv=normalize(L+vec3(0.,0.,1.));float diff=max(dot(nrm,L),0.);float spec=pow(max(dot(nrm,Hv),0.),48.);" +
    "vec3 base=palette(.055*o.x+.05*o.z+.19*o.y+.08);vec3 col=base*(.28+1.05*diff)*(.9+.2*o.z)+vec3(1.,.96,.88)*.6*spec;" +
    "col=mix(col,vec3(1.,.86,.55),.3*smoothstep(8.,26.,o.x));col*=1.-.4*edge;return pow(clamp(col,0.,1.),vec3(.92));}" +
    "void main(){vec2 z0=ctr+(uv-.5)*vec2(res.x/res.y,1.)*zoom;float px=zoom/res.y;" +
    "vec3 col=glossy==1?gloss(z0,px*.75):classic(z0);" +
    "if(lines>.5){col=mix(col,vec3(1.,.93,.7),.55*smoothstep(2.*px,0.,abs(fract(z0.x/PI)-.5)*PI));}" +
    "gl_FragColor=vec4(col,1.);}";

  var gl = cv.getContext("webgl", { antialias: false });
  if (!gl) { root.classList.add("nogl"); return; }
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var LAB = window.RootLab, SIN = LAB && LAB.FUNCS[0];
  var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  // id = number of the method in rootlab.js; s = name used in links; v = where its guided zoom goes; tex = the map for sin z
  var Y = "y = z - \\tan z", M = [
    { id: 0, s: "newton", v: [1.5447613798755795, -.0036017334452662936], tex: "N(z) = z - \\tan z" },
    { id: 2, s: "schroeder", v: [.7501070579394579, 1.2871936469354135], tex: "S(z) = z - \\sin z\\cos z" },
    { id: 1, s: "chebyshev", v: [1.183045737707174, .07199052724136971], tex: "C(z) = z - \\bigl(1 - \\tfrac{1}{2}\\tan^{2} z\\bigr)\\tan z" },
    { id: 3, s: "halley", v: [1.5524298508816887, .9207784308892489], tex: "H(z) = z - \\frac{2\\sin 2z}{3 + \\cos 2z}" },
    { id: 5, s: "steffensen", v: [1.129505647834588, -.32595305902297694], tex: "T(z) = z - \\frac{\\sin^{2} z}{\\sin(z + \\sin z) - \\sin z}" },
    { id: 16, s: "abbasbandy", v: [1.1997870805059776, -.2201329060858803], tex: "z - \\tan z + \\tfrac12\\tan^3 z - \\tfrac12\\tan^5 z" },
    { id: 4, s: "super-halley", v: [1.678151391447709, -.05269619779869529], tex: "z - \\tfrac12\\,(\\tan z + \\sin z\\cos z)" },
    { id: 6, s: "laguerre", v: [1.5707963267948966, -.6352879638111516], tex: "z - \\frac{0.7\\tan z}{1 \\pm \\sqrt{0.09 - 0.21\\tan^2 z}}" },
    { id: 7, s: "potra-ptak", v: [1.8357696498005713, -.16101229507750756], tex: "y - \\frac{\\sin y}{\\cos z},\\;\\; " + Y },
    { id: 8, s: "weerakoon-fernando", v: [1.892449159967207, -.016087799022722993], tex: "z - \\frac{2\\sin z}{\\cos z + \\cos y},\\;\\; " + Y },
    { id: 9, s: "simpson-newton", v: [1.4627875548842155, -.036361116488205884], tex: "z - \\frac{6\\sin z}{\\cos z + 4\\cos\\frac{z+y}{2} + \\cos y},\\;\\; " + Y },
    { id: 10, s: "ostrowski", v: [1.4972145016915324, -.002302079167243454], tex: "y - \\frac{\\sin y}{\\cos z}\\cdot\\frac{\\sin z}{\\sin z - 2\\sin y},\\;\\; " + Y },
    { id: 11, s: "king", v: [1.1200820679659949, .1305890179953081], tex: "y - \\frac{\\sin y}{\\cos z}\\cdot\\frac{\\sin z + 3\\sin y}{\\sin z + \\sin y},\\;\\; " + Y },
    { id: 12, s: "jarratt", v: [1.5708583290738363, -.046648097826247265], tex: "z - \\frac{\\tan z}{2}\\cdot\\frac{3\\cos y + \\cos z}{3\\cos y - \\cos z},\\;\\; y = z - \\tfrac23\\tan z" },
    { id: 13, s: "neta", v: [1.8057008772677532, -.021723762489614277], tex: "w - \\frac{\\sin w}{\\cos z}\\cdot\\frac{\\sin z - \\sin y}{\\sin z - 3\\sin y}" },
    { id: 14, s: "kung-traub", v: [1.5720824576052215, .6079352474006294], tex: "z \\to y \\to w \\to \\text{new } z" },
    { id: 15, s: "secant-offset", v: [1.6624157565380469, .038875668687942386], tex: "z_n - \\sin z_n\\,\\frac{z_n - z_{n-1}}{\\sin z_n - \\sin z_{n-1}}" },
    { id: 17, s: "exponential-newton", v: [1.8653259392014356, .14419912801471588], tex: "E(z) = z\\,e^{-\\frac{\\tan z}{z}}" },
    { id: 18, s: "newton-secant", v: [1.4096693016915782, -.015692782174924275], tex: "z - \\frac{\\sin^{2} z}{\\cos z\\,(\\sin z - \\sin y)},\\;\\; " + Y },
    { id: 19, s: "midpoint-newton", v: [1.4537097787277153, -.06109142809662274], tex: "z - \\frac{\\sin z}{\\cos y},\\;\\; y = z - \\tfrac12\\tan z" },
    { id: 20, s: "harmonic-newton", v: [1.227240084449866, -.004196303207390956], tex: "z - \\tfrac12\\tan z\\,\\Bigl(1 + \\frac{\\cos z}{\\cos y}\\Bigr),\\;\\; " + Y },
    { id: 21, s: "householder", v: [1.546972213252638, -.0013627005946172715], tex: "z - \\frac{3\\tan z\\,(2 + \\tan^{2} z)}{6 + 5\\tan^{2} z}" },
    { id: 22, s: "king-werner", v: [1.8444500646755424, .1295363920185187], tex: "x' = x - \\frac{\\sin x}{\\cos\\frac{x+y}{2}},\\;\\; y' = x' - \\frac{\\sin x'}{\\cos\\frac{x+y}{2}}" },
    { id: 23, s: "momentum-newton", v: [1.459561884974196, .010255025025250901], tex: "y - \\tan y,\\;\\; y = z_n + \\tfrac12(z_n - z_{n-1})" },
    { id: 24, s: "rk4-newton-flow", v: [2.149609690511893, .3393786137250678], tex: "z + \\tfrac{5}{12}(k_1 + 2k_2 + 2k_3 + k_4),\\;\\; k = -\\tan" },
    { id: 25, s: "s-iteration", v: [2.013720588074032, -.7706054889664355], tex: "z - \\tfrac12 t - \\tfrac{1+i}{2}\\tan\\bigl(z - \\tfrac{1+i}{2}t\\bigr),\\;\\; t = \\tan z" },
    { id: 26, s: "chebyshev-halley-i2", v: [2.1335949324362318, -.4182258155837752], tex: "z - t\\,\\Bigl(1 - \\frac{t^2}{2 + i\\,t^2}\\Bigr),\\;\\; t = \\tan z" },
    { id: 27, s: "stirling", v: [2.5824874112917551, -.0089746403095079], tex: "z - \\frac{\\sin z}{\\cos(z - \\sin z)}" },
    { id: 28, s: "inverse-quadratic", v: [1.7308857052609592, -.008476569144004421], tex: "z_{n+1} = P(0),\\;\\; P(\\sin z_k) = z_k \\;\\text{ for the last three } z_k" },
    { id: 29, s: "ehrlich-aberth", v: [1.4122847430005587, .7660049187227321], tex: "v_k - \\frac{t_k}{1 - t_k S_k},\\;\\; t_k = \\tan v_k" },
    { id: 30, s: "heavy-ball-newton", v: [1.2257625861334573, -.0031344793864335435], tex: "z_n - \\tan z_n + \\tfrac{i}{2}(z_n - z_{n-1})" }
  ];
  // far from the real axis most methods move by a fixed amount towards it; the others throw orbits outwards
  function walk(m) { return m === 1 || m === 4 || m === 6 || m === 16 || m === 17 || m === 27 || m === 29 || !LAB ? 0 : LAB.WALK[M[m].id]; }
  // near a root the error e becomes about K e^p; log(K) / (p - 1) makes the step count continuous
  function errK(m) {
    var p = LAB.METHODS[M[m].id].os, t = 0; if (p === 1) return 0; if (m === 23) return -.5 * Math.log(24); if (m === 16 || m === 28) return -.5 * Math.log(6); if (m === 29) return 0;
    for (var j = 0; j < 4; j++) { var h = .4 + j * Math.PI / 2, r = m === 17 ? Math.PI : 0, w = LAB.stepJS(M[m].id, SIN, [r + .03 * Math.cos(h), .03 * Math.sin(h)], [r, 0]); t += Math.log(Math.hypot(w[0] - r, w[1])) - p * Math.log(.03); }
    return t / 4 / (p - 1);
  }
  var PR = [], pr, U;
  function use(m) {
    if (!PR[m]) {
      var o = gl.createProgram(), g = function (x) { return x.toFixed(8); }, src = FS;
      if (m > 4) src = src.replace("const float WD=0.,WX=0.,CC=0.,LP=1.;", "const float WD=" + g(walk(m)) + ",WX=" + g(LAB.SIDE[M[m].id]) + ",CC=" + g(errK(m)) + ",LP=" + g(Math.log(LAB.METHODS[M[m].id].os)) + ";");
      gl.attachShader(o, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(o, sh(gl.FRAGMENT_SHADER, src.replace("const int method=0;", "const int method=" + m + ";")));
      gl.bindAttribLocation(o, 0, "p"); gl.linkProgram(o);
      if (!gl.getProgramParameter(o, gl.LINK_STATUS)) return false;
      var u = {}; ["res", "ctr", "zoom", "theme", "lines", "glossy"].forEach(function (n) { u[n] = gl.getUniformLocation(o, n); }); PR[m] = [o, u];
    }
    pr = PR[m][0]; U = PR[m][1]; gl.useProgram(pr); return true;
  }
  if (!use(0)) { root.classList.add("nogl"); return; }
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var HOME = { ctr: [0, 0], zoom: 7.5 };
  var S = { ctr: HOME.ctr.slice(), zoom: HOME.zoom, method: 0, theme: 0, lines: 1, glossy: 1, orbit: null };
  function mirror() { return S.method !== 4 && S.method !== 16 && S.method !== 17 && S.method < 25; } // z -> pi - conj(z) commutes with the other twenty-two; Ehrlich-Aberth (29) keeps only the line through pi/2

  function fit(c) { var r = c.getBoundingClientRect(), w = Math.round(r.width * DPR), h = Math.round(r.height * DPR); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return r; }
  function toPlane(e) { var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = .5 - (e.clientY - r.top) / r.height; return [S.ctr[0] + x * (r.width / r.height) * S.zoom, S.ctr[1] + y * S.zoom]; }
  function toScreen(p) { var r = cv.getBoundingClientRect(); return [((p[0] - S.ctr[0]) / ((r.width / r.height) * S.zoom) + .5) * r.width, (.5 - (p[1] - S.ctr[1]) / S.zoom) * r.height]; }

  // one orbit in double precision, with the same rules as the picture
  function follow(z) {
    var m = S.method, D = walk(m), pts = [z], tw = LAB.two(M[m].id), p = LAB.start(M[m].id, SIN, z), n = 0;
    while (n < 300) {
      var q = LAB.stepJS(M[m].id, SIN, z, p); p = q.q || z; z = q; n++;
      if (m === 27 && !(Math.abs(z[1]) < 12)) { pts.push(z); return { pts: pts, res: "creeps away for ever" }; }
      if (!(Math.hypot(z[0], z[1]) < 1e15) && !(m === 28 && Math.abs(z[1]) > 45)) return { pts: pts, res: "thrown far away" };
      if (m === 17) { var w = LAB.fall(z); z = w[0]; n += w[1]; }
      else if (m === 29) { if (Math.abs(z[1]) > 26) { var fe = LAB.fallE(z, p); z = fe[0]; n += fe[1]; } }
      else if (Math.abs(z[1]) > 12) {
        if (D && (!tw || LAB.settled(m, z, p))) { var j = Math.floor((Math.abs(z[1]) - 11) / D) + 1, wo = LAB.walkOn(M[m].id, z, j); z = wo[0]; if (tw) p = wo[1]; n += j; }
        else if (!tw && Math.abs(z[1]) > 40) return { pts: pts, res: "thrown far away" };
      }
      pts.push(z); var k = Math.round(z[0] / Math.PI);
      if (Math.hypot(z[0] - k * Math.PI, z[1]) < 1e-6 && LAB.calm(M[m].id, z, p, 1e-6) && n <= 300) return { pts: pts, res: "→ " + (k === 0 ? "0" : k === 1 ? "π" : k === -1 ? "−π" : (k < 0 ? "−" : "") + Math.abs(k) + "π") + " in " + n + (n === 1 ? " step" : " steps") };
    }
    return { pts: pts, res: "no root within 300 steps" };
  }

  function draw() {
    if (!use(S.method)) { outR.textContent = "this method does not run on your graphics card"; return; }
    fit(cv); gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.ctr, S.ctr[0], S.ctr[1]); gl.uniform1f(U.zoom, S.zoom);
    gl.uniform1i(U.theme, S.theme); gl.uniform1f(U.lines, S.lines && mirror() ? 1 : 0); gl.uniform1i(U.glossy, S.glossy);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    var r = fit(oc), ctx = oc.getContext("2d"); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
    if (S.shown !== S.method) {
      S.shown = S.method; var tex = M[S.method].tex;
      if (window.katex) { try { katex.render(tex, outP, { throwOnError: false }); } catch (e) { outP.textContent = tex; } } else { outP.textContent = tex; S.shown = -1; }
    }
    outZ.textContent = "×" + (7.5 / S.zoom < 10 ? (7.5 / S.zoom).toFixed(1) : Math.round(7.5 / S.zoom).toLocaleString());
    if (!S.orbit) { outR.textContent = "click a point to follow its orbit"; return; }
    if (!LAB) return;
    var o = follow(S.orbit.slice()), pts = o.pts; outR.textContent = o.res;
    ctx.lineWidth = 1.4;
    for (var j = 1; j < pts.length; j++) {
      var a = toScreen(pts[j - 1]), c = toScreen(pts[j]);
      ctx.strokeStyle = "rgba(255,244,220," + (0.95 - 0.7 * j / pts.length) + ")"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
    }
    pts.forEach(function (p, j) { var q = toScreen(p); ctx.fillStyle = j === 0 ? "#fff" : "rgba(255,230,170,.9)"; ctx.beginPath(); ctx.arc(q[0], q[1], j === 0 ? 4.5 : 2.4, 0, 7); ctx.fill(); });
  }
  var pending = false;
  function kick() { if (!pending) { pending = true; requestAnimationFrame(function () { pending = false; draw(); }); } }

  function zoomAt(p, f) { var nz = Math.min(40, Math.max(1e-4, S.zoom * f)); f = nz / S.zoom; S.ctr = [p[0] + (S.ctr[0] - p[0]) * f, p[1] + (S.ctr[1] - p[1]) * f]; S.zoom = nz; kick(); }
  cv.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(toPlane(e), Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0022))); }, { passive: false });
  var drag = null, P = {};
  cv.addEventListener("pointerdown", function (e) {
    cv.setPointerCapture(e.pointerId); P[e.pointerId] = [e.clientX, e.clientY];
    drag = { x: e.clientX, y: e.clientY, ctr: S.ctr.slice(), moved: false, pinch: null };
    var ids = Object.keys(P); if (ids.length === 2) { var a = P[ids[0]], c = P[ids[1]]; drag.pinch = { d: Math.hypot(a[0] - c[0], a[1] - c[1]), zoom: S.zoom }; }
  });
  cv.addEventListener("pointermove", function (e) {
    if (!drag || !P[e.pointerId]) return; P[e.pointerId] = [e.clientX, e.clientY];
    var ids = Object.keys(P), r = cv.getBoundingClientRect();
    if (ids.length === 2 && drag.pinch) { var a = P[ids[0]], c = P[ids[1]], d = Math.hypot(a[0] - c[0], a[1] - c[1]); zoomAt(toPlane({ clientX: (a[0] + c[0]) / 2, clientY: (a[1] + c[1]) / 2 }), (drag.pinch.zoom * drag.pinch.d / d) / S.zoom); drag.moved = true; return; }
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    if (drag.moved) { S.ctr = [drag.ctr[0] - dx / r.height * S.zoom, drag.ctr[1] + dy / r.height * S.zoom]; cv.classList.add("grabbing"); kick(); }
  });
  function up(e) { delete P[e.pointerId]; cv.classList.remove("grabbing"); if (drag && !drag.moved && e.type === "pointerup") { S.orbit = toPlane(e); kick(); } if (!Object.keys(P).length) drag = null; }
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  cv.addEventListener("dblclick", function () { S.ctr = HOME.ctr.slice(); S.zoom = HOME.zoom; S.orbit = null; kick(); });

  function group(attr, key) {
    root.querySelectorAll("[" + attr + "]").forEach(function (btn) {
      btn.addEventListener("click", function () { S[key] = +btn.getAttribute(attr); root.querySelectorAll("[" + attr + "]").forEach(function (x) { x.classList.toggle("on", x === btn); }); kick(); });
    });
  }
  group("data-method", "method"); group("data-ntheme", "theme"); group("data-gloss", "glossy");
  root.querySelectorAll("[data-method]").forEach(function (b) { b.addEventListener("click", function () { root.classList.toggle("nolines", !mirror()); about(); }); });
  root.querySelectorAll("[data-view]").forEach(function (btn) {
    btn.addEventListener("click", function () { var v = btn.getAttribute("data-view").split(","); S.ctr = [+v[0], +v[1]]; S.zoom = +v[2]; S.orbit = null; if (v.length > 3) pick(+v[3]); kick(); });
  });
  var tg = root.querySelector("[data-target]");
  if (tg) tg.addEventListener("click", function () { S.ctr = M[S.method].v.slice(); S.zoom = .04; S.orbit = null; kick(); });
  function pick(m) { var x = root.querySelector('[data-method="' + m + '"]'); if (x) x.click(); }

  // the line under the picture: order, cost, and the video, guided zoom and note of the same method
  var ab = root.querySelector(".nw-about");
  function part(s) { var P = {"newton-step": "newton exponential-newton momentum-newton heavy-ball-newton rk4-newton-flow s-iteration ehrlich-aberth", "higher-derivatives": "halley chebyshev super-halley chebyshev-halley-i2 abbasbandy schroeder householder laguerre", "better-slopes": "weerakoon-fernando harmonic-newton midpoint-newton simpson-newton king-werner stirling", "corrected": "newton-secant potra-ptak ostrowski king king-family jarratt neta kung-traub", "no-derivatives": "steffensen traub-memory secant kurchatov inverse-quadratic secant-anchor secant-offset", "parameter-planes": "chebyshev-halley newton-sinc halley-sinc chebyshev-sinc"}, k; for (k in P) if ((" " + P[k] + " ").indexOf(" " + s + " ") > -1) return "-" + k; return ""; }  // the six parts of Note 5
  function about() {
    if (!ab || !LAB) return;
    var m = S.method, L = LAB.METHODS[M[m].id], w = m === 16 ? "Order 1.618, and 2 for sin z" : m === 7 ? "Order 3 when n is the degree. With n = 0.7, as here, each step near a root only shrinks the distance to 6/13" : m === 4 ? "Order 2, and 3 for sin z (5 at odd multiples of π)" : m === 17 ? "Order 2, but at the root 0 each step only divides the distance by e" : m === 23 ? "Order √2 ≈ 1.414 per step, and √3 ≈ 1.732 for sin z" : m === 22 ? "Order 1 + √2 ≈ 2.414, and 3 for sin z" : m === 24 ? "Order 1: near a root each step multiplies the distance by 83/128 ≈ 0.648" : m === 28 ? "Order 1.839" : m === 30 ? "Order 1: near a root each step shrinks the distance by about 9% and turns by 121°" : "Order " + L.ord + (L.os === L.ord ? "" : ", and " + L.os + " for sin z");
    ab.innerHTML = "<b></b><span></span><a href='/visualisations.html#v-" + M[m].s + "'>Video</a><a href='/zoom/" + M[m].s + ".html'>Guided zoom</a><a href='/notes/sine-garden" + part(M[m].s) + ".html#sg-" + M[m].s + "'>The maths</a>";
    ab.firstChild.textContent = L.n; ab.childNodes[1].textContent = w + ". " + L.ev + (L.ev === 1 ? " evaluation" : " evaluations") + " per step" + (m === 29 ? ", two for each finder." : ".");
  }
  about();
  function fromHash() { var h = /^#method=([a-z0-9-]+)$/.exec(location.hash); if (!h) return; M.forEach(function (x, i) { if (x.s === h[1]) { pick(i); (document.getElementById("newton") || root).scrollIntoView(); } }); }
  if (!LAB) root.querySelectorAll("[data-method]").forEach(function (x) { if (+x.getAttribute("data-method") > 4) x.hidden = true; });
  window.addEventListener("hashchange", fromHash); window.addEventListener("load", fromHash);
  var lt = root.querySelector("[data-lines]");
  if (lt) lt.addEventListener("click", function () { S.lines = S.lines ? 0 : 1; lt.classList.toggle("on", !!S.lines); kick(); });
  var acts = { zin: function () { zoomAt(S.ctr, .5); }, zout: function () { zoomAt(S.ctr, 2); }, reset: function () { S.ctr = HOME.ctr.slice(); S.zoom = HOME.zoom; S.orbit = null; kick(); }, clear: function () { S.orbit = null; kick(); } };
  root.querySelectorAll("[data-nact]").forEach(function (btn) { btn.addEventListener("click", function () { acts[btn.getAttribute("data-nact")](); }); });
  window.addEventListener("resize", kick);
  new IntersectionObserver(function (es) { if (es[0].isIntersecting) kick(); }).observe(root);
})();
