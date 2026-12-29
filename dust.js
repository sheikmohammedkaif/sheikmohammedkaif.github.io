// Gold dust. On the first screen it gathers into a game object, and scatters when you scroll away.
{
const cv=document.getElementById('dust'),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const COUNT=1250,KEEP=4; // fewer = calmer. 1 in KEEP stays behind when an object forms
const R=Math.random,ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const D=Array.from({length:COUNT},(_,i)=>({x:R(),y:R(),z:.3+R()*.7,s:R()**8*1.7+.5,p:R()*6.28,f:.4+R(),b:.3+R()*.7,d:R(),q:R()*6.28,keep:i%KEEP==0}));
// scale, lean, tilt
// turn: how it moves, [start angle, swing, speed]. No swing means it spins all the way round
const SET={pad:[.31,-.13,-.27],potion:[.34,.2,-.22],sword:[.34,.62,-.12],crown:[.285,.1,-.34],chest:[.265,.04,-.36],stick:[.235,-.06,-.42],shield:[.32,.08,-.1],axe:[.245,.5,-.1]},
TURN={pad:[-.35,.3,.7],sword:[.5,.35,.8],chest:[-.55,.35,.6],stick:[.4,.45,.55],shield:[-.3,.5,.6],axe:[.35,.4,.7]};
// The controller always comes first. The rest come in a new random order on every visit
const mix=a=>{for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let ORDER=['pad',...mix(Object.keys(SET).slice(1))];
const step=()=>{if(++cur<ORDER.length)return;const last=ORDER.at(-1);do mix(ORDER);while(ORDER[0]==last);cur=0};
const COL=[[150,108,42],[38,33,27],[232,190,104],[255,176,60]];
let M,W=0,H=0,k=1,cur=0,G=0,shade=0,held=0,next=0,rest=0,kick=0,over=0,grow=0,last=0,slow=0,skip=0,lite=1;
// Gives every grain of dust its own spot on the surface, bigger faces get more
function scatter(m){let sum=0;const A=m.f.map(f=>{const[p,q,r]=f.slice(0,3).map(i=>m.v[i]),u=q.map((x,i)=>x-p[i]),v=r.map((x,i)=>x-p[i]);return sum+=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])});
  m.s=D.map(()=>{const x=R()*sum;let a=0,b=A.length-1,u=R(),v=R();while(a<b){const c=a+b>>1;A[c]<x?a=c+1:b=c}if(u+v>1){u=1-u;v=1-v}return[a,u,v]})}
function size(){k=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*k;cv.height=H*k;if(still)frame(0)}
function place(){const n=W<900,z=1+.07*grow;return n?{x:W*.5,y:H*.235-scrollY*.0,s:Math.min(W*.62,H*.36)*z}:{x:W*.755,y:H*.43,s:Math.min(W*.38,H*.62)*z}}
function project(o,t){const[S0,c,b0]=SET[o],pl=place(),S=S0*pl.s,w=TURN[o],a=w?w[0]+w[1]*Math.sin(t*w[2]):t*.4,b=b0+.05*Math.cos(t*.6),ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);
  return M[o].v.map(([x,y,z])=>{const X=x*ca+z*sa;let Z=-x*sa+z*ca;const Y=y*cb-Z*sb;Z=y*sb+Z*cb;const q=6/(6-Z);return[pl.x+(X*cc-Y*sc)*S*q,pl.y+(X*sc+Y*cc)*S*q,Z,X,Y]})}
// Wireframe that turns into the finished model
function mesh(o,P,A){const m=M[o],ax=o=='pad'?0:1,lo=m.lo[ax],hi=m.hi[ax],cut=ax?hi-(hi-lo)*shade:lo+(hi-lo)*shade;g.globalAlpha=A;
  const T=m.f.map(f=>{const p=P[f[0]],q=P[f[1]],r=P[f[2]],a=q[3]-p[3],b=q[4]-p[4],c=q[2]-p[2],d=r[3]-p[3],e=r[4]-p[4],h=r[2]-p[2];let x=b*h-c*e,y=c*d-a*h,z=a*e-b*d;const l=(Math.hypot(x,y,z)||1)*(z<0?-1:1);const s=(m.v[f[0]][ax]+m.v[f[1]][ax]+m.v[f[2]][ax])/3;return{p,q,r,back:z<0,x:x/l,y:y/l,z:z/l,m:f[3],d:(p[2]+q[2]+r[2])/3+(o=='pad'&&f[3]?.35:f[4]||0),on:ax?s>cut:s<cut}}).filter(e=>!e.back).sort((a,b)=>a.d-b.d);
  for(const e of T){g.beginPath();g.moveTo(e.p[0],e.p[1]);g.lineTo(e.q[0],e.q[1]);g.lineTo(e.r[0],e.r[1]);g.closePath();
    if(e.on){const d=Math.max(0,e.x*-.45+e.y*-.62+e.z*.64),sp=d**14,rm=(1-Math.abs(e.z))**2.5,B=COL[e.m],w=e.m==3?.5+.6*d:.12+.95*d,h=e.m==1?.35:.6;g.fillStyle=g.strokeStyle=`rgb(${Math.min(255,B[0]*w+sp*255*h+rm*66)|0},${Math.min(255,B[1]*w+sp*232*h+rm*45)|0},${Math.min(255,B[2]*w+sp*180*h+rm*16)|0})`;g.lineWidth=.7;g.fill();g.stroke()}
    else{g.fillStyle='#070605';g.fill();g.strokeStyle=e.m==1||e.m==2?'rgba(248,230,184,.7)':'rgba(217,174,85,.55)';g.lineWidth=.8;g.stroke()}}
  g.globalAlpha=1}
function frame(t){
  g.setTransform(k,0,0,k,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);
  const home=!document.getElementById('home').hidden,o=ORDER[cur];let P;
  if(M&&G>.01&&home){P=project(o,t);const A=ease((G-.8)/.2);if(A>0)mesh(o,P,A)}
  g.globalCompositeOperation='lighter';
  const n=home?COUNT*lite:COUNT*.45,L=home?(scrollY<H*.6?1:.85):.6,w=Math.min(1,W/1100);
  for(let i=0;i<n;i++){const d=D[i];if(w<1&&!P&&i%3>w*3)continue;let x=(d.x*(W+40)+t*6*d.z)%(W+40)-20,y=((d.y*H+Math.sin(t*.35+d.p)*10-t*3*d.z-scrollY*.06*d.z)%H+H)%H,e=0;const tw=.5+.5*Math.sin(t*d.f+d.p);
    if(P&&!d.keep){e=ease(G*1.55-d.d*.55);const s=M[o].s[i],f=M[o].f[s[0]],a=P[f[0]],b=P[f[1]],c=P[f[2]],X=a[0]+(b[0]-a[0])*s[1]+(c[0]-a[0])*s[2],Y=a[1]+(b[1]-a[1])*s[1]+(c[1]-a[1])*s[2],r=Math.sin(e*3.1416)*(50+110*d.b+kick*(160+420*d.b));x+=(X-x)*e+Math.cos(d.q+e*4)*r;y+=(Y-y)*e+Math.sin(d.q+e*4)*r}
    let a=d.b*(.25+.75*tw)*L*(i%3?.55:1);if(e>0)a=a*(1-e)+e*.8*d.b*(1-.75*ease((G-.88)/.12));if(a<.02)continue;const r=d.s;
    if(r>1.25){const l=r*4*tw;g.strokeStyle=`rgba(255,232,185,${a*.7})`;g.lineWidth=.8;g.beginPath();g.moveTo(x-l,y);g.lineTo(x+l,y);g.moveTo(x,y-l);g.lineTo(x,y+l);g.stroke()}
    g.fillStyle=r>1.25?`rgba(255,240,205,${a})`:i%9==4?`rgba(183,156,255,${Math.min(1,a*1.5)})`:`rgba(232,186,96,${a})`;g.fillRect(x-r*.8,y-r*.8,r*1.6,r*1.6)}
}
function loop(ms){requestAnimationFrame(loop);if(document.hidden)return;const t=ms/1000,dt=Math.min(.05,t-last);if(slow&&(skip=!skip))return;last=t;
  const top=!document.getElementById('home').hidden&&scrollY<H*.28;
  grow+=((over&&top)-grow)*Math.min(1,dt*9);if(!next)kick=Math.max(0,kick-dt*.6);
  rest=Math.max(0,rest-dt);if(top&&rest)G=0;
  else if(top&&!next&&held<14){G=Math.min(1,G+dt/2);if(G>.95){shade=Math.min(1,shade+dt/2.2);held+=dt}}
  else{G=Math.max(0,G-dt/(next?.75:1.1));if(G==0){if(held>.5||next)step();if(next)rest=4;next=0;held=0;shade=0}}
  const s=performance.now();frame(t);const c=performance.now()-s;avg=avg*.95+c*.05;if(avg>13&&!slow){slow=1;lite=.6}}
let avg=4;
addEventListener('resize',size);
size();
fetch('objects.json'+fresh).then(r=>r.json()).then(j=>{M=j;Object.values(M).forEach(scatter);for(const m of Object.values(M))for(const[k,f]of[['lo',Math.min],['hi',Math.max]])m[k]=[0,1].map(i=>m.v.reduce((a,p)=>f(a,p[i]),0)+(k=='lo'?-.05:.05));if(still){G=1;shade=.55;frame(1)}});
if(!still)requestAnimationFrame(loop);
window.dustNext=()=>{if(still){step();frame(1);return}if(G>.3){next=1;kick=1}};window.dustOver=v=>over=v;
window.dustStill=()=>still&&frame(1);
}
