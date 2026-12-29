{
const S=window.SITE,$=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
const isV=f=>f.endsWith('.mp4'),jpg=f=>f.replace('.mp4','.jpg'),src=f=>'media/'+f;
const show=(f,n,lazy=1)=>isV(f)?`<video src="${src(f)}" poster="${src(jpg(f))}" muted loop playsinline preload="none"${still?' controls':''} aria-label="${n}"></video>`:`<img src="${src(f)}" alt="${n}"${lazy?' loading="lazy"':''}>`;
const links=s=>`${s.resume?`<a href="${s.resume}" target="_blank" rel="noopener">Resume</a>`:''}`;
$('nav').innerHTML=`<a class="logo" href="#top" aria-label="Home">SMK</a><div>${S.reel?`<a class="reel" href="${S.reel}" target="_blank" rel="noopener">Watch reel</a>`:''}${links(S)}<a href="#contact">Contact</a><a href="#top">Home</a></div>`;

// ---------- home ----------
const port='<i class="port l"></i><i class="port r"></i>',first=w=>w.cover||(isV(w.hover[0][0])?jpg(w.hover[0][0]):w.pieces[0].main);
const tile=(w,i)=>`<a class="tile ${w.size} ${w.look||''}" data-i="${i}" href="#${w.size=='big'?w.id:w.pieces[0].id}">${port}<div class="bar">${w.name}<span>${w.size=='big'?w.tools.join(', '):''}</span></div><div class="pic"><img src="${src(first(w))}" alt="${w.name}"><div class="ticks"></div></div></a>`;
const big=S.work.filter(w=>w.size=='big'),small=S.work.filter(w=>w.size!='big');
const gizmo='<svg class="axis" viewBox="0 0 92 92" aria-hidden="true"><path stroke="#e0584f" d="M40 52L78 62"/><path stroke="#8fce5a" d="M40 52V14"/><path stroke="#5b9bea" d="M40 52L14 70"/></svg>';
const sec=(w,i)=>`<section class="proj${i%2?'':' flip'}" id="${w.id}"><div class="info"><h2>${w.name}</h2><p>${w.text}</p><ul>${w.tools.map(t=>`<li>${t}</li>`).join('')}</ul></div>
<div class="view"><i class="port l"></i><i class="port r"></i><div class="bar"><b>${w.pieces[0].name}</b>${w.pieces.length>1?`<div class="tabs">${w.pieces.map((p,k)=>`<button data-w="${w.id}" data-k="${k}" aria-pressed="${!k}">${p.name}</button>`).join('')}</div>`:''}</div><div class="screen"><div class="m">${show(w.pieces[0].main,w.pieces[0].name)}</div>${gizmo}</div></div>
<a class="btn go" href="#${w.pieces[0].id}">View</a></section>`;
$('home').innerHTML=`<svg id="wires" aria-hidden="true"></svg>
<header id="top"><div class="intro"><h1>${S.name.join('<br>')}</h1><p class="role">${S.role}</p><p>${S.about}</p><a class="btn" href="#work">See my work</a></div><dl>${S.skills.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></header>
<section id="work"><h2>Selected work</h2><div class="grid big">${big.map(w=>tile(w,S.work.indexOf(w))).join('')}</div><div class="grid small">${small.map(w=>tile(w,S.work.indexOf(w))).join('')}</div>
<svg class="ring" viewBox="0 0 320 640" fill="none" stroke="#d9ae55" aria-hidden="true"><circle cx="320" cy="320" r="312" stroke-dasharray="2 13" stroke-linecap="round"/><circle cx="320" cy="320" r="272" stroke-opacity=".6"/><circle cx="320" cy="320" r="214" stroke-dasharray="16 12"/><circle cx="320" cy="320" r="146" stroke-opacity=".5"/></svg></section>
${big.map(sec).join('')}
<section id="contact"><h2>Contact</h2><p class="mail">${S.email}</p><div class="row"><a class="btn fill" href="mailto:${S.email}">Send an email</a><a href="${S.linkedin}">LinkedIn</a><a href="${S.github}">GitHub</a>${links(S)}</div></section>`;

$('home').addEventListener('click',e=>{const b=e.target.closest('.tabs button');if(!b)return;const w=S.work.find(x=>x.id==b.dataset.w),p=w.pieces[b.dataset.k],v=b.closest('.proj');
  v.querySelector('.m').innerHTML=show(p.main,p.name);v.querySelector('.bar b').textContent=p.name;v.querySelector('.go').href='#'+p.id;v.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x==b));watch(v)});

// Hover a box: it plays everything inside, one after another
let run=0;
function play(t){const w=S.work[t.dataset.i],box=t.querySelector('.pic'),tk=t.querySelector('.ticks'),me=++run;t.run=me;if(still)return;
  tk.innerHTML=w.hover.map(()=>'<u></u>').join('');let a=0,b=0;
  const next=()=>{if(t.run!=me)return;const set=w.hover[a],f=set[b];tk.querySelectorAll('u').forEach((u,i)=>u.classList.toggle('on',i<=a));
    const step=()=>{if(++b>=set.length){b=0;a=(a+1)%w.hover.length}next()};
    const old=box.querySelector('.live');let el;
    if(isV(f)){el=document.createElement('video');el.muted=true;el.playsInline=true;el.src=src(f);el.onended=step;el.onerror=()=>setTimeout(step,1500)}else{el=new Image();el.src=src(f);el.alt=''}
    el.className='live';const put=()=>{if(t.run!=me)return;box.append(el);old?.remove();if(isV(f))el.play().catch(()=>{});else setTimeout(step,w.pieces.length>1||set.length>4?430:1300)};
    if(isV(f))el.oncanplay=()=>{el.oncanplay=null;put()};else el.decode().then(put,()=>setTimeout(step,500))};next()}
function stop(t){t.run=0;t.querySelector('.live')?.remove();t.querySelector('.ticks').innerHTML=''}
document.querySelectorAll('.tile').forEach(t=>{t.addEventListener('mouseenter',()=>!touch&&play(t));t.addEventListener('mouseleave',()=>!touch&&stop(t));t.addEventListener('focus',()=>!touch&&t.matches(':focus-visible')&&play(t));t.addEventListener('blur',()=>!touch&&stop(t))});
if(touch){const seen=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.run||play(e.target):e.target.run&&stop(e.target)),{threshold:.75});document.querySelectorAll('.tile').forEach(t=>seen.observe(t))}

// Clips only play while they are on screen
const eye=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});
function watch(el){if(!still)el.querySelectorAll('video').forEach(v=>eye.observe(v))}
watch($('home'));

// ---------- the gold line ----------
const S1=(x1,y1,x2,y2)=>{const m=(y1+y2)/2;return`M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`};
function wires(){
  if($('home').hidden)return;const o=$('home').getBoundingClientRect(),B=e=>{const r=e.getBoundingClientRect();return{l:r.left-o.left,r:r.right-o.left,x:r.left-o.left+r.width/2,t:r.top-o.top,b:r.bottom-o.top,y:r.top-o.top+r.height/2}},P=[],dot=[];
  const bt=[...document.querySelectorAll('.grid.big .tile')].map(B),sm=[...document.querySelectorAll('.grid.small .tile')].map(B),rows=[];for(const t of[...bt,...sm]){const r=rows.at(-1);r&&Math.abs(r[0].t-t.t)<4?r.push(t):rows.push([t])}
  const mid=r=>{const b=document.querySelector('.tile .bar').offsetHeight;return r.t+b+(r.b-r.t-b)/2};
  rows.forEach((r,i)=>{r.forEach((t,j)=>r[j+1]&&P.push(`M${t.r} ${mid(t)}H${r[j+1].l}`));const n=rows[i+1];if(!n)return;
    if(innerWidth>1240&&r.length>1){const a=r.at(-1),b=n.at(-1),x=a.r+58;P.push(`M${a.r} ${mid(a)}C${x+20} ${mid(a)} ${x} ${(mid(a)+mid(b))/2-60} ${x} ${(mid(a)+mid(b))/2}S${x+20} ${mid(b)} ${b.r} ${mid(b)}`);dot.push([x,(mid(a)+mid(b))/2,1])}else P.push(S1(r[0].x,r[0].b,n[0].x,n[0].t))});
  const v=[...document.querySelectorAll('.proj')],end=B(document.querySelector('#contact h2')),L=rows.at(-1),nar=innerWidth<=900;let px=nar?L.at(-1).x:L[Math.floor(L.length/2)].x,py=L.at(-1).b;
  v.forEach(s=>{const b=B(s.querySelector('.view'));P.push(S1(px,py,b.x,b.t));dot.push([b.x,b.t]);if(nar){const g=B(s.querySelector('.go'));px=b.x;py=B(s).b}else{px=b.x;py=b.b;dot.push([px,py])}});
  P.push(S1(px,py,end.x,end.t-22));dot.push([end.x,end.t-22]);
  const w=$('wires');w.setAttribute('viewBox',`0 0 ${o.width} ${o.height}`);w.style.height=o.height+'px';w.innerHTML=P.map(d=>`<path d="${d}"/>`).join('')+dot.map(d=>`<circle cx="${d[0]}" cy="${d[1]}" r="${d[2]?6:5}"${d[2]?' class="f"':''}/>`).join('')}

// ---------- project pages ----------
const all=S.work.flatMap(w=>w.pieces.map(p=>({...p,w})));
const box=([k,t,a,b])=>k=='text'?`<div class="box text">${bar(t)}<div class="in">${a.map(x=>`<p>${x}</p>`).join('')}<ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`
  :k=='photo'?`<div class="box photo">${bar(t)}<div class="in"><button class="zoom" data-f="${a}" aria-label="Enlarge ${t}"><img src="${src(a)}" alt="${t}"></button></div></div>`
  :k=='play'?`<div class="box play">${bar(t)}<div class="in"><canvas width="1600" height="720" role="img" aria-label="The mask, dissolving as you move the slider"></canvas><label>Dissolve<input type="range" min="0" max="100" value="45"></label></div></div>`
  :`<div class="box photos">${bar(t)}<div class="in" tabindex="0" role="group" aria-label="${t}. Use the left and right arrow keys">${a.map((f,i)=>`<div class="ph" data-f="${f}">${show(f,`${t} ${i+1}`)}</div>`).join('')}</div><div class="arrows"><button data-d="-1" aria-label="Previous">&#8249;</button><button data-d="1" aria-label="Next">&#8250;</button></div></div>`;
const bar=t=>`<i class="port up"></i><div class="bar">${t}</div>`;
function build(p){const n=all[(all.findIndex(x=>x.id==p.id)+1)%all.length],sib=p.w.pieces;
  $('page').innerHTML=`<div class="hero">${show(p.main,p.name,0)}</div><div class="title"><div><h1>${p.name}</h1><p>${p.line}</p></div>${sib.length>1?`<div class="sib">${sib.map(q=>`<a href="#${q.id}"${q.id==p.id?' aria-current="page"':''}>${q.name}</a>`).join('')}</div>`:''}</div>
<div class="tree"><svg class="lines" aria-hidden="true"></svg><svg class="seal" viewBox="0 0 60 60" fill="none" stroke="#d9ae55" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#060505"/><circle cx="30" cy="30" r="22" stroke-dasharray="1.5 5"/><path d="M30 11L46.500 39.500H13.500ZM30 49L13.500 20.500H46.500Z"/><circle cx="30" cy="30" r="6" fill="#d9ae55"/></svg><div class="boxes n${p.boxes.length}">${p.boxes.map(box).join('')}</div></div>
${p.did?`<p class="did">${p.did}</p>`:''}<div class="foot"><a class="btn" href="#${p.w.size=='big'?p.w.id:'work'}">Back</a><a class="btn fill" href="#${n.id}">Next: ${n.name}</a></div>`;
  watch($('page'));document.querySelectorAll('.photos').forEach(spin);const c=document.querySelector('.play');if(c)dissolve(c);tree()}
function tree(){const t=document.querySelector('.tree');if(!t)return;const o=t.getBoundingClientRect(),rows=[];t.querySelectorAll('.box').forEach(b=>{const r=b.getBoundingClientRect(),q={x:r.left-o.left+r.width/2,t:r.top-o.top,b:r.bottom-o.top},l=rows.at(-1);l&&Math.abs(l[0].t-q.t)<4?l.push(q):rows.push([q])});
  let x=o.width/2,y=100,d=`<path d="M${x} 0V44"/>`;rows.forEach(r=>{r.forEach(q=>d+=`<path d="${S1(x,y,q.x,q.t-1)}"/>`);const w=r.at(-1);x=w.x;y=w.b});const s=t.querySelector('.lines');s.setAttribute('viewBox',`0 0 ${o.width} ${o.height}`);s.style.height=o.height+'px';s.innerHTML=d}
// Photos on a ring. They turn by themselves, stop when you touch them, and open on click
function spin(b){const a=b.querySelector('.in'),ph=[...a.children],n=ph.length;let at=0,to=0,wait=0,hold=0,last=0;
  const put=()=>{const W=a.clientWidth,H=a.clientHeight;ph.forEach((m,i)=>{const r=(i-at)/n*6.28319,z=Math.cos(r),q=(z+1)/2,w=Math.min(W*.92,H*.8/.62)*(.45+.55*q),h=w*(W<560?.7:.62);m.style.cssText=`width:${w}px;height:${h}px;transform:translate(${W/2+Math.sin(r)*W*.3-w/2}px,${H*(.3+.22*q)-h/2}px);z-index:${Math.round(z*50+60)};filter:brightness(${.28+.72*q*q})`;m.classList.toggle('front',z>.97)})};
  const go=d=>{to=Math.round(to)+d;wait=0};
  a.addEventListener('mouseenter',()=>hold=1);a.addEventListener('mouseleave',()=>hold=0);
  a.addEventListener('keydown',e=>{const f=ph[((Math.round(to)%n)+n)%n];if(e.key=='ArrowRight')go(1);else if(e.key=='ArrowLeft')go(-1);else if(e.key=='Enter')zoom(f.dataset.f);else return;hold=1;e.preventDefault()});
  b.querySelectorAll('.arrows button').forEach(x=>x.addEventListener('click',()=>{hold=1;go(+x.dataset.d)}));
  let sx=null,mv=0;a.addEventListener('pointerdown',e=>{sx=e.clientX;mv=0});a.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>30){mv=1;hold=1;go(d<0?1:-1)}});a.addEventListener('pointercancel',()=>sx=null);
  a.addEventListener('click',e=>{const m=e.target.closest('.ph');if(!m||mv)return;if(m.classList.contains('front'))zoom(m.dataset.f);else{let d=((ph.indexOf(m)-Math.round(to))%n+n)%n;if(d>n/2)d-=n;hold=1;go(d)}});
  new ResizeObserver(put).observe(a);
  (function tick(ms){if(!b.isConnected)return;requestAnimationFrame(tick);const dt=Math.min(.05,(ms-last)/1000||0);last=ms;if(!hold&&!still&&!document.hidden)wait+=dt;if(wait>2.6)go(1);if(Math.abs(to-at)>.0005){at=still?to:at+(to-at)*Math.min(1,dt*4.5);put()}})(0)}
function zoom(f){if(isV(f)){return}$('zoomimg').src=src(f);$('zoom').showModal()}
$('page').addEventListener('click',e=>{const z=e.target.closest('.zoom');if(z)zoom(z.dataset.f)});
$('zoom').addEventListener('click',e=>{if(e.target.id!='zoomimg')$('zoom').close()});
// The dissolve rules from the graph, running on two frames of the clip
function dissolve(b){const cv=b.querySelector('canvas'),r=b.querySelector('input'),gl=cv.getContext('webgl',{preserveDrawingBuffer:true});if(!gl){b.remove();tree();return}
  const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},pr=gl.createProgram();
  gl.attachShader(pr,mk(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;u.y=1.-u.y;gl_Position=vec4(p,0,1);}'));
  gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D a,b;uniform float d;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float v(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float n(vec2 p){return clamp((v(p)*.5+v(p*2.)*.3+v(p*4.)*.2-.2)/.6,0.,1.);}
void main(){vec3 m=texture2D(a,u).rgb,e=texture2D(b,u).rgb;float on=smoothstep(.03,.09,distance(m,e))*(1.-smoothstep(.71,.735,u.y)),k=n(u*vec2(36.,16.)),q=d*1.12-.06;
float cut=step(q,k),edge=cut*(1.-step(q+.07,k));vec3 c=mix(e,m,cut);c=mix(c,mix(vec3(1.,.08,.04),vec3(1.,.8,.55),1.-(k-q)/.07),edge);
float g=0.;for(int i=0;i<12;i++){float t=float(i)*.5236;vec2 o=vec2(cos(t)*.5,sin(t))*(.008+.012*mod(float(i),3.));vec2 w=u+o;float z=n(w*vec2(36.,16.));g+=step(q,z)*(1.-step(q+.07,z))*smoothstep(.03,.09,distance(texture2D(a,w).rgb,texture2D(b,w).rgb))*(1.-smoothstep(.71,.735,w.y));}
c=mix(e,c,on)+vec3(1.,.06,.04)*g/12.*.55;gl_FragColor=vec4(c,1.);}`));
  gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const draw=()=>{gl.uniform1f(gl.getUniformLocation(pr,'d'),r.value/100);gl.drawArrays(gl.TRIANGLES,0,3)};
  Promise.all(['play-whole.jpg','play-empty.jpg'].map((f,i)=>new Promise(ok=>{const m=new Image();m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[a,c]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,c);gl.uniform1i(gl.getUniformLocation(pr,i?'b':'a'),i);ok()};m.src=src(f)}))).then(draw);
  r.addEventListener('input',draw)}

// ---------- which page to show ----------
const title=document.title;let back=0;
function route(){const h=decodeURIComponent(location.hash.slice(1)),p=all.find(x=>x.id==h),was=!$('page').hidden;
  if(p&&!was)back=scrollY;$('home').hidden=!!p;$('page').hidden=!p;document.body.classList.toggle('inner',!!p);document.title=p?`${p.name} | Sheik Mohammed Kaif`:title;
  if(p){build(p);scrollTo({top:0,behavior:'instant'})}else{$('page').innerHTML='';wires();const e=$(h||'top');if(e&&(was||h))e.scrollIntoView({behavior:was?'instant':'auto'})}
  dustStill()}
addEventListener('hashchange',route);
const ro=new ResizeObserver(()=>{wires();tree()});ro.observe(document.body);document.fonts?.ready.then(wires);
route();
}
