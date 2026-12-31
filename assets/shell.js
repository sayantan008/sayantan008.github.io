/* The main shell component S_1(rho), drawn from the explicit formula of Theorem 3.5 (arXiv:2612.18057). */
(function(){
"use strict";
var PI=Math.PI;
// complex helpers on [re,im]
function ex(a,b){var e=Math.exp(a);return[e*Math.cos(b),e*Math.sin(b)]}
function mul(a,b){return[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]]}
function div(a,b){var d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]}
function sigma(x,y){if(x===0&&y===0)return[1,0];return div([x,y],[Math.sinh(x)*Math.cos(y),Math.cosh(x)*Math.sin(y)])}
function A(r,x,y){var s=sigma(x,y),m=mul(s,ex(-x,-y)),p=mul(s,ex(x,y));return div([r-m[0],-m[1]],[r-p[0],-p[1]])}
// right-hand solution x = X(y) of |sinh xi|^2 = k |xi|^2
function X(k,y){var f=function(x){var s=Math.sinh(x),t=Math.sin(y);return s*s+t*t-k*(x*x+y*y)},lo=1e-9,hi=1;while(f(hi)<=0)hi*=1.6;for(var i=0;i<46;i++){var m=(lo+hi)/2;if(f(m)>0)hi=m;else lo=m}return(lo+hi)/2}
function ell(x,y){var e=ex(-2*x,-2*y);return y-Math.atan2(y,x)+Math.atan2(-e[1],1-e[0])}
function curve(r,q,Y){ // boundary |multiplier| = q for y in [0,Y]; the rest by symmetry
 var k=1/(Math.abs(r)*q),P=[],y=0,h;while(y<=Y){var x=X(k,y);P.push(A(r,x,y));h=y<40?.035:.06;y+=h}return P}
function cusp(r,n){var k=1/Math.abs(r),t=-(r<0?PI/2:0)-PI*n,lo=-Math.abs(t)-5,hi=Math.abs(t)+5;if(t===0)return A(r,X(k,0),0);
 for(var i=0;i<52;i++){var m=(lo+hi)/2;if(ell(X(k,m),m)<t)lo=m;else hi=m}return A(r,X(k,(lo+hi)/2),(lo+hi)/2)}
function real(r){var k=1/Math.abs(r),x=X(k,0),a=A(r,x,0)[0];if(r>0)return{star:a};var lo=1e-12,hi=1-1e-9,c=-r;for(var i=0;i<60;i++){var m=(lo+hi)/2;if(-m*Math.log(m)/(1-m)<c)lo=m;else hi=m}return{pd:a,v:(lo+hi)/2}}
// orbit of 1/alpha in double precision: 0 = tends to 0
function inT(r,a,N){var z=div([1,0],a),c=[r*(a[0]-1),r*a[1]];for(var i=0;i<N;i++){if(Math.hypot(z[0],z[1])<.01)return 0;var w=mul(c,z),e;if(w[0]<=0){e=ex(w[0],w[1]);var ae=mul(a,e);z=div([e[0]-1,e[1]],[ae[0]-1,ae[1]])}else{e=ex(-w[0],-w[1]);z=div([1-e[0],-e[1]],[a[0]-e[0],a[1]-e[1]])}}return 1}
window.ShellMath={A:A,X:X,curve:curve,cusp:cusp,real:real,inT:inT,sigma:sigma};
var FS='#version 300 es\nprecision highp float;uniform vec2 c,sz;uniform float s,r;out vec4 o;'+
'vec2 m(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}vec2 d(vec2 a,vec2 b){return vec2(a.x*b.x+a.y*b.y,a.y*b.x-a.x*b.y)/dot(b,b);}vec2 e(vec2 w){return exp(w.x)*vec2(cos(w.y),sin(w.y));}'+
'vec3 px(vec2 p){vec2 a=c+(p-.5*sz)/sz.y*2.*s,z=d(vec2(1,0),a),k=r*(a-vec2(1,0));float n=-1.,l=1.;for(int i=0;i<220;i++){l=length(z);if(l<.01){n=float(i);break;}vec2 w=m(k,z),q;if(w.x<=0.){q=e(w);z=d(q-vec2(1,0),m(a,q)-vec2(1,0));}else{q=e(-w);z=d(vec2(1,0)-q,a-q);}}'+
'if(n<0.)return vec3(.27,.31,.42);float t=n-log(l/.01)/log(abs(r));float n0=log(.01)/log(abs(r));t=max(t-n0,0.);float g=1.-exp(-.16*t);vec3 u=mix(vec3(.035,.055,.13),vec3(.10,.23,.45),smoothstep(0.,.55,g));u=mix(u,vec3(.42,.66,.80),smoothstep(.5,.95,g));return u*(.93+.07*cos(6.2832*t));}'+
'void main(){vec3 k=vec3(0);for(int i=0;i<4;i++)k+=px(gl_FragCoord.xy+vec2(float(i%2)*.5-.25,float(i/2)*.5-.25));o=vec4(k/4.,1);}';
window.ShellView=function(box,opt){
 opt=opt||{};var gl0=document.createElement('canvas'),cv=document.createElement('canvas');gl0.className='sh-gl';cv.className='sh-ov';box.append(gl0,cv);
 var gl=gl0.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true}),U={},g=cv.getContext('2d');
 if(gl){var pr=gl.createProgram(),mk=function(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)};mk(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0,1);}');mk(gl.FRAGMENT_SHADER,FS);gl.linkProgram(pr);gl.useProgram(pr);['c','sz','s','r'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)})}
 var S={r:.125,cx:0,cy:0,s:1,fit:1,lev:opt.levels!==false,dots:opt.dots!==false,circle:0,label:opt.label!==false},P,Lv,C,R,Yk,raf=0;
 function calc(Y){Yk=Y;P=curve(S.r,1,Y);Lv=[.5,.125].map(function(q){return curve(S.r,q,Math.min(Y,60))});C=[];var N=Math.min(400,Math.ceil(Y/PI));for(var n=S.r<0?-N:0;n<=N;n++){if(S.r<0&&n>=0)continue;var p=cusp(S.r,n);C.push([n,p])}R=real(S.r)}
 function fit(){var a=0,b=0,h=0;P.forEach(function(p){a=Math.min(a,p[0]);b=Math.max(b,p[0]);h=Math.max(h,Math.abs(p[1]))});if(R.v)b=Math.max(b,R.v);var w=cv.clientWidth/cv.clientHeight||1.5;S.cx=(a+b)/2;S.cy=0;S.fit=S.s=Math.max(h*1.22,(b-a)/2/w*1.25)}
 function draw(){raf=0;var D=Math.min(devicePixelRatio||1,2),w=box.clientWidth,h=box.clientHeight;if(!w)return;if(cv.width!==Math.round(w*D)||cv.height!==Math.round(h*D)){cv.width=gl0.width=Math.round(w*D);cv.height=gl0.height=Math.round(h*D)}
  if(gl){gl.viewport(0,0,gl0.width,gl0.height);gl.uniform2f(U.c,S.cx,S.cy);gl.uniform2f(U.sz,gl0.width,gl0.height);gl.uniform1f(U.s,S.s);gl.uniform1f(U.r,S.r);gl.drawArrays(gl.TRIANGLES,0,3)}
  var dm=Math.max(6*S.s/h,Math.hypot(S.cx,S.cy)-S.s*Math.hypot(1,w/h)),need=Math.min(1300,Math.max(60,.7*Math.abs(S.r)/dm));if(need>Yk*1.3)calc(need);
  g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);var q=h/2/S.s,x=function(p){return w/2+(p[0]-S.cx)*q},y=function(p,f){return h/2-((f||1)*p[1]-S.cy)*q},o=[0,0];
  function path(K){g.beginPath();g.moveTo(x(o),y(o));for(var i=K.length-1;i>=0;i--)g.lineTo(x(K[i]),y(K[i]));for(i=0;i<K.length;i++)g.lineTo(x(K[i]),y(K[i],-1));g.closePath()}
  path(P);g.fillStyle='rgba(190,138,58,.80)';g.fill();
  if(S.lev){g.lineWidth=1;g.strokeStyle='rgba(255,240,205,.5)';Lv.forEach(function(K){path(K);g.stroke()})}
  path(P);g.lineJoin='round';g.lineWidth=2.4;g.strokeStyle='#f1d9a0';g.stroke();
  function seg(a,b,c){g.beginPath();g.moveTo(x([a,0]),y([0,0]));g.lineTo(x([b,0]),y([0,0]));g.lineWidth=4;g.strokeStyle=c;g.stroke()}
  if(S.r>0)seg(R.star,0,'#e0763c');else{seg(0,R.pd,'#e0763c');seg(R.pd,R.v,'#7fd0e8')}
  if(S.circle){g.beginPath();g.arc(x(o),y(o),S.circle*q,0,2*PI);g.setLineDash([7,6]);g.lineWidth=1.6;g.strokeStyle='#fff';g.stroke();g.setLineDash([])}
  if(S.dots){var last={'1':[1e9,0],'-1':[1e9,0]};(S.r<0?C.slice().reverse():C).forEach(function(c){[1,-1].forEach(function(f){if(c[1][1]===0&&f<0)return;var a=x(c[1]),b=y(c[1],f);if(a<-20||b<-20||a>w+20||b>h+20)return;if(Math.hypot(a-last[f][0],b-last[f][1])<10)return;last[f]=[a,b];g.beginPath();g.arc(a,b,3.6,0,2*PI);g.fillStyle='#fff';g.fill();g.lineWidth=1.4;g.strokeStyle='#1a1408';g.stroke()})})}
  function dot(a,t,c,up){var X0=x([a,0]),Y0=y(o);if(X0<-9||X0>w+9||Y0<0||Y0>h)return;g.beginPath();g.arc(X0,Y0,5,0,2*PI);g.fillStyle=c;g.fill();g.lineWidth=1.5;g.strokeStyle='#0a0d18';g.stroke();if(!S.label)return;var F='600 13px Inter,system-ui,sans-serif',F2='600 10px Inter,system-ui,sans-serif',k=t.split('_');g.font=F;var W0=g.measureText(k[0]).width;g.font=F2;var W=W0+(k[1]?g.measureText(k[1]).width+1:0)+14,l=Math.max(4,Math.min(w-W-4,X0-W/2)),u=up?Y0-36:Y0+13;g.fillStyle='rgba(7,11,24,.86)';g.beginPath();g.roundRect(l,u,W,23,6);g.fill();g.fillStyle='#ece8dd';g.font=F;g.fillText(k[0],l+7,u+16);if(k[1]){g.font=F2;g.fillText(k[1],l+8+W0,u+20)}}
  dot(0,'0, virtual centre','#0a0d18',1);if(S.r>0)dot(R.star,'α∗, cusp','#fff',0);else{dot(R.pd,'α_pd','#fff',0);dot(R.v,'α_v','#7fd0e8',1)}
  if(opt.on)opt.on(S,R,C)}
 function go(){if(!raf)raf=requestAnimationFrame(draw)}
 var api={set:function(r){S.r=r;calc(60);fit();go()},view:function(a,b,s){S.cx=a;S.cy=b;S.s=s;go()},zoom:function(f,px,py){var h=box.clientHeight,w=box.clientWidth,q=2*S.s/h,ax=px==null?S.cx:S.cx+(px-w/2)*q,ay=py==null?S.cy:S.cy-(py-h/2)*q,n=Math.max(S.fit/4000,Math.min(S.fit*2,S.s/f));f=S.s/n;S.cx=ax+(S.cx-ax)/f;S.cy=ay+(S.cy-ay)/f;S.s=n;go()},fit:function(){fit();go()},cusp:function(n){return cusp(S.r,S.r<0?-n-1:n)},opt:function(k,v){S[k]=v;go()},S:S,now:draw};
 if(opt.drag!==false){var T={};cv.style.touchAction='pan-y';cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!box.classList.contains('on'))return;e.preventDefault();var b=cv.getBoundingClientRect();api.zoom(Math.exp(-e.deltaY*.002),e.clientX-b.left,e.clientY-b.top)},{passive:false});
  cv.addEventListener('pointerdown',function(e){box.classList.add('on');cv.style.touchAction='none';cv.setPointerCapture(e.pointerId);T[e.pointerId]=[e.clientX,e.clientY]});
  cv.addEventListener('pointermove',function(e){var p=T[e.pointerId];if(!p)return;var k=Object.keys(T),n=[e.clientX,e.clientY],q=2*S.s/box.clientHeight;if(k.length===1){S.cx-=(n[0]-p[0])*q;S.cy+=(n[1]-p[1])*q;T[e.pointerId]=n;go()}else if(k.length===2){var o=T[k[0]==e.pointerId?k[1]:k[0]],b=cv.getBoundingClientRect(),d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(n[0]-o[0],n[1]-o[1]);T[e.pointerId]=n;if(d0>5)api.zoom(d1/d0,o[0]-b.left,o[1]-b.top)}});
  document.addEventListener('pointerdown',function(e){if(!box.contains(e.target)){box.classList.remove('on');cv.style.touchAction='pan-y'}});
  ['pointerup','pointercancel'].forEach(function(t){cv.addEventListener(t,function(e){delete T[e.pointerId]})})}
 new ResizeObserver(function(){if(S.s===S.fit&&P)fit();go()}).observe(box);api.set(opt.rho||.125);return api}
})();
/* Note 3 and the open problems page: fills every [data-shell] box when it comes near the window. */
(function(){
"use strict";
var KO={delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}]};
function tex(e){if(window.renderMathInElement)renderMathInElement(e,KO)}
function live(root){
 var q=function(s){return root.querySelector(s)},say=q('.sh-t'),last=null,tm,fly=0,dive=q('[data-dive]'),rg=q('input[type=range]'),box=q('.sh-box');
 function on(S,R){if(S.r===last)return;last=S.r;q('.k2').style.opacity=S.r<0?1:.35;q('output').textContent=S.r.toFixed(3).replace('-','−');clearTimeout(tm);tm=setTimeout(function(){
  say.innerHTML=S.r>0?'<b>Theorem 5.4.</b> For real $\\alpha$, the orbit of $\\tfrac{1}{\\alpha}$ does not converge to $0$ exactly for $\\alpha_* \\le \\alpha &lt; 0$. Here $\\alpha_* \\approx '+R.star.toPrecision(6)+'$, and at this point the boundary has a cusp.':'<b>Theorem 6.3.</b> There is an attracting fixed point other than $0$ for $0 &lt; \\alpha &lt; \\alpha_{\\mathrm{pd}}$, and an attracting cycle of period two for $\\alpha_{\\mathrm{pd}} &lt; \\alpha &lt; \\alpha_{\\mathrm{v}}$. Here $\\alpha_{\\mathrm{pd}} \\approx '+R.pd.toPrecision(6)+'$ and $\\alpha_{\\mathrm{v}} \\approx '+R.v.toPrecision(6)+'$.';tex(say)},60)}
 var V=ShellView(box,{rho:.125,on:on});root.V=V;
 function stop(){cancelAnimationFrame(fly);fly=0;dive.textContent='Fly along the cusps'}
 function halt(){if(fly)stop()}
 rg.oninput=function(){halt();var r=this.value/100;if(Math.abs(r)<.04)r=r<0?-.04:.04;V.set(r)};
 root.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){halt();var r=b.dataset.r==='-2/3'?-2/3:+b.dataset.r;rg.value=r*100;V.set(r)}});
 q('[data-z=in]').onclick=function(){halt();V.zoom(1.6)};q('[data-z=out]').onclick=function(){halt();V.zoom(1/1.6)};
 q('[data-whole]').onclick=function(){halt();V.fit()};q('[data-lev]').onclick=function(){var v=!V.S.lev;this.setAttribute('aria-pressed',v);V.opt('lev',v)};
 function cam(t){var n=Math.floor(t),k=t-n,p=V.cusp(n),q=V.cusp(n+1),u=V.cusp(n+2),g0=Math.hypot(q[0]-p[0],Math.abs(q[1])-Math.abs(p[1])),g1=Math.hypot(u[0]-q[0],Math.abs(u[1])-Math.abs(q[1]));return[p[0]+(q[0]-p[0])*k,Math.abs(p[1])+(Math.abs(q[1])-Math.abs(p[1]))*k,1.7*Math.exp(Math.log(g0)*(1-k)+Math.log(g1)*k)]}
 dive.onclick=function(){if(fly){stop();return}this.textContent='Stop';var S=V.S,A=[S.cx,S.cy,S.s],t0=performance.now();if(matchMedia('(prefers-reduced-motion:reduce)').matches){V.view.apply(V,cam(8));stop();return}
 (function st(t){var a=Math.max(0,(t-t0)/1000),B,k;if(a<2.5){k=a/2.5;k=k*k*(3-2*k);B=cam(1);B=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,Math.exp(Math.log(A[2])*(1-k)+Math.log(B[2])*k)]}else B=cam(Math.min(25,Math.exp((a-2.5)/4.4)));V.view(B[0],B[1],B[2]);if(a<2.5+4.4*Math.log(25))fly=requestAnimationFrame(st);else stop()})(t0)};
 box.addEventListener('pointerdown',function(e){if(!e.target.closest('button'))halt()});
}
function still(box,k){var o={drag:false,levels:false,label:false,dots:k==='8.2'},V=ShellView(box,o);
 if(k==='8.1')V.view(-.0142,.0158,.0062);
 else if(k==='8.2'){var p=V.cusp(5),u=V.cusp(8);V.view((p[0]+u[0])/2-.0002,(Math.abs(p[1])+Math.abs(u[1]))/2,.00085)}
 else{V.opt('circle',.025);V.view(0,0,.0285)}}
function start(e){var k=e.dataset.shell;if(k==='live')live(e);else still(e,k)}
var L=document.querySelectorAll('[data-shell]');
if(!('IntersectionObserver' in window)){L.forEach(start);return}
var O=new IntersectionObserver(function(E){E.forEach(function(x){if(x.isIntersecting){O.unobserve(x.target);start(x.target)}})},{rootMargin:'500px'});L.forEach(function(e){O.observe(e)});
})();
