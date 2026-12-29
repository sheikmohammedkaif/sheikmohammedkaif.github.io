{
const S=window.SITE,$=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
const isV=f=>f.endsWith('.mp4'),jpg=f=>f.replace('.mp4','.jpg'),src=f=>'media/'+f;
const show=(f,n,lazy=1)=>isV(f)?`<video src="${src(f)}" poster="${src(jpg(f))}" muted loop playsinline preload="none"${still?' controls':''} aria-label="${n}"></video>`:`<img src="${src(f)}" alt="${n}"${lazy?' loading="lazy"':''}>`;
const links=s=>`${s.resume?`<a href="${s.resume}" target="_blank" rel="noopener">Resume</a>`:''}`;
$('nav').innerHTML=`<a class="logo" href="#top" aria-label="Home">SMK</a><div>${S.reel?`<a class="reel" href="${S.reel}" target="_blank" rel="noopener">Watch reel</a>`:''}${links(S)}<a href="#contact">Contact</a><a href="#top">Home</a></div>`;

// Plays a list of clips one after another. The next one slides in from below, or from above when you go back
const lives=new WeakMap(),onscreen=new IntersectionObserver(es=>es.forEach(e=>{const p=lives.get(e.target);e.isIntersecting?p.start():p.stop()}),{threshold:.25});
function player(el,items,{on=()=>{},auto=1}={}){
  let k=-1,run=0,id=0,tm,live=null;
  const next=()=>run&&go((k+1)%items.length);
  const wait=()=>{clearTimeout(tm);if(items.length>1&&!isV(items[k]))tm=setTimeout(next,3000)};
  const go=(i,dir=1)=>{const me=++id,f=items[i],v=isV(f),n=document.createElement(v?'video':'img');clearTimeout(tm);n.className='live';
    const put=()=>{n.oncanplay=null;if(me!=id)return;const old=live;live=n;k=i;el.append(n);on(i);
      if(old&&!still){const o={duration:560,easing:'cubic-bezier(.65,0,.2,1)',fill:'forwards'};n.animate([{transform:`translateY(${dir*100}%)`},{transform:'none'}],o);old.animate([{transform:'none'},{transform:`translateY(${-dir*100}%)`}],o).onfinish=()=>old.remove()}else old?.remove();
      if(v){if(run)n.play().catch(()=>{})}else wait()};
    n.onerror=()=>{if(me==id)tm=setTimeout(()=>{k=i;next()},1500)};
    if(v){n.muted=n.playsInline=true;n.loop=items.length<2;n.preload='auto';n.onended=next;n.oncanplay=put;n.src=src(f);n.load()}else{n.alt='';n.src=src(f);n.decode().then(put,n.onerror)}};
  const p={start(){if(run)return;run=1;if(!live)go(0);else if(isV(items[k]))live.play().catch(()=>{});else wait()},stop(){run=0;id++;clearTimeout(tm);if(live&&isV(items[k]))live.pause()},clear(){p.stop();live?.remove();live=null;k=-1},go};
  lives.set(el,p);if(auto&&!still)onscreen.observe(el);return p}

// ---------- home ----------
const loop=w=>w.loop||w.pieces.map(p=>p.clip),cover=w=>w.cover||jpg(loop(w)[0]),many=w=>w.pieces.length>1,page=w=>many(w)?w.id+'-all':w.pieces[0].id;
const port='<i class="port l"></i><i class="port r"></i>';
const tile=w=>`<a class="tile ${w.look||''}" data-i="${S.work.indexOf(w)}" href="#${w.size=='big'?w.id:page(w)}">${port}<div class="bar">${w.name}${w.size=='big'?`<span>${many(w)?w.pieces[0].name:w.tools[0]}</span>`:''}</div><div class="pic"><img src="${src(cover(w))}" alt="${w.name}"><div class="ticks">${loop(w).length>1?loop(w).map(()=>'<u></u>').join(''):''}</div></div></a>`;
const big=S.work.filter(w=>w.size=='big'),small=S.work.filter(w=>w.size!='big');
const gizmo='<svg class="axis" viewBox="0 0 92 92" aria-hidden="true"><path stroke="#e0584f" d="M40 52L78 62"/><path stroke="#8fce5a" d="M40 52V14"/><path stroke="#5b9bea" d="M40 52L14 70"/></svg>';
const sealArt='<circle cx="30" cy="30" r="28" fill="#060505"/><circle cx="30" cy="30" r="22" stroke-dasharray="1.5 5"/><path d="M30 11L46.500 39.500H13.500ZM30 49L13.500 20.500H46.500Z"/><circle cx="30" cy="30" r="6" fill="#d9ae55"/>';
const sec=(w,i)=>`<section class="proj${i%2?'':' flip'}" id="${w.id}"><i class="part"></i><div class="info"><h2>${w.name}</h2><p>${w.text}</p><ul>${w.tools.map(t=>`<li>${t}</li>`).join('')}</ul><a class="btn go" href="#${page(w)}">View</a></div>
<div class="view">${port}${many(w)?`<div class="tabs auto" role="group" aria-label="${w.name}">${w.pieces.map((p,k)=>`<button data-k="${k}" aria-pressed="${!k}">${p.name}</button>`).join('')}</div>`:`<div class="bar">${w.name}</div>`}<div class="screen"><div class="m"><img src="${src(cover(w))}" alt="${w.name}"></div>${gizmo}</div></div></section>`;
$('home').innerHTML=`<svg id="wires" aria-hidden="true"></svg><svg id="nodes" aria-hidden="true"></svg><div id="sparks" aria-hidden="true"></div>
<header id="top"><div class="intro"><h1>${S.name.join('<br>')}</h1><p class="role">${S.role}</p><p>${S.about}</p><a class="btn" href="#work">See my work</a></div><dl>${S.skills.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></header>
<section id="work"><i class="part"></i><div class="map"><h2>Selected work</h2><div class="grid big">${big.map(tile).join('')}</div><svg class="hub" viewBox="0 0 60 60" fill="none" stroke="#d9ae55" aria-hidden="true">${sealArt}</svg><div class="grid small">${small.map(tile).join('')}</div></div></section>
${big.map(sec).join('')}
<section id="contact"><i class="part"></i><h2>Contact</h2><p class="mail">${S.email}</p><div class="row"><a class="btn fill" href="mailto:${S.email}">Send an email</a><a href="${S.linkedin}">LinkedIn</a><a href="${S.github}">GitHub</a>${links(S)}</div></section>`;

// Every box plays what is inside. Big ones by themselves, small ones when you point at them
document.querySelectorAll('.tile').forEach(t=>{const w=S.work[t.dataset.i],b=t.querySelector('.pic'),u=t.querySelectorAll('u'),name=t.querySelector('.bar span'),own=w.size=='big'||touch;
  const p=player(b,loop(w),{auto:own,on:i=>{u.forEach((x,j)=>x.classList.toggle('on',j==i));if(name&&many(w))name.textContent=w.pieces[i].name}});
  if(!own&&!still){for(const e of['mouseenter','focus'])t.addEventListener(e,p.start);for(const e of['mouseleave','blur'])t.addEventListener(e,()=>{p.clear();u.forEach(x=>x.classList.remove('on'))})}});
document.querySelectorAll('.proj').forEach(s=>{const w=S.work.find(x=>x.id==s.id),m=s.querySelector('.m'),bs=[...s.querySelectorAll('.tabs button')],mark=i=>bs.forEach((b,j)=>b.setAttribute('aria-pressed',i==j));let at=0,hand=0;
  // A single long clip plays as it is. Groups show 3 seconds of each piece
  const p=player(m,many(w)?loop(w):isV(w.pieces[0].main)?[w.pieces[0].main]:loop(w),{on:i=>{if(!hand){at=i;mark(i)}}});
  bs.forEach((b,i)=>b.addEventListener('click',()=>{const q=w.pieces[i],d=i<at?-1:1;hand=1;p.stop();at=i;mark(i);s.querySelector('.tabs').classList.remove('auto');s.querySelector('.go').href='#'+q.id;s.querySelector('.go').textContent='View '+q.name;
    m.querySelectorAll('.live').forEach(x=>x.remove());const box=document.createElement('div');box.className='live';m.append(box);onscreen.unobserve(m);if(!still)box.animate([{transform:`translateY(${d*100}%)`},{transform:'none'}],{duration:450,easing:'cubic-bezier(.65,0,.2,1)'});box.innerHTML=show(q.main,q.name);watch(box)}))});

// Clips only play while they are on screen
const eye=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});
function watch(el){if(!still)el.querySelectorAll('video').forEach(v=>eye.observe(v))}
watch($('home'));

// ---------- the gold line ----------
const S1=(x1,y1,x2,y2)=>{const m=(y1+y2)/2;return`M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`};
function wires(){
  if($('home').hidden)return;const o=$('home').getBoundingClientRect(),B=e=>{const r=e.getBoundingClientRect();return{l:r.left-o.left,r:r.right-o.left,x:r.left-o.left+r.width/2,t:r.top-o.top,b:r.bottom-o.top,y:r.top-o.top+r.height/2}},P=[],thin=[],dot=[],run=[];
  const bt=[...document.querySelectorAll('.grid.big .tile')].map(B),sm=[...document.querySelectorAll('.grid.small .tile')].map(B),nar=innerWidth<=900;let px,py;
  if(nar||bt.length!=4){const rows=[];for(const t of[...bt,...sm]){const r=rows.at(-1);r&&Math.abs(r[0].t-t.t)<4?r.push(t):rows.push([t])}
    rows.forEach((r,i)=>{r.forEach((t,j)=>r[j+1]&&P.push(`M${t.r} ${t.y}H${r[j+1].l}`));const n=rows[i+1];if(n)P.push(S1(r[0].x,r[0].b,n[0].x,n[0].t))});const L=rows.at(-1);px=L.at(-1).x;py=L.at(-1).b}
  else{const c=B(document.querySelector('.hub')),x=c.x,y=c.y;
    // four branches from the seal, each with two thin strands beside it
    bt.forEach((t,i)=>{const e=i%2?t.l:t.r,s=i%2?1:-1,v=i<2?-1:1,q=k=>{const h=t.y+k;return`M${x+s*3} ${y}C${x+s*3} ${y+(h-y)*.62} ${x+s*4} ${h} ${e} ${h}`};P.push(q(0));run.push(q(0));for(const k of[-26,26]){thin.push(q(k));dot.push([e,t.y+k,3])}});
    // three strands to the small boxes
    const m=(bt[1].r+sm[0].l)/2;sm.forEach((t,i)=>{const h=y+(i-(sm.length-1)/2)*8,d=`M${x} ${y}C${x+30} ${y} ${x+30} ${h} ${x+60} ${h}H${bt[1].r+4}C${m+8} ${h} ${m-8} ${t.y} ${t.l} ${t.y}`;P.push(d);run.push(d)});
    thin.push(`M0 ${y}H${x}`);dot.push([bt[0].l-24,y]);px=x;py=y}
  const parts=[...document.querySelectorAll('.part')].slice(1).map(B),v=[...document.querySelectorAll('.proj .view')].map(B),end=B(document.querySelector('#contact h2'));
  parts.forEach((d,i)=>{const n=v[i]||{x:end.x,t:end.t-22},a=i||nar?S1(px,py,d.x,d.t):`M${px} ${py}V${bt[3].b}`+S1(px,bt[3].b,d.x,d.t).replace('M','L'),b=S1(d.x,d.t,n.x,n.t);P.push(a,b);run.push(a+b.replace(/^M[^C]*/,''));dot.push([d.x,d.t,9],[n.x,n.t]);if(v[i]){px=nar?n.x:n.x;py=n.b;if(nar){const s=B(v[i]&&document.querySelectorAll('.proj')[i]);py=s.b-10}else dot.push([px,py])}});
  for(const id of['wires','nodes']){const w=$(id);w.setAttribute('viewBox',`0 0 ${o.width} ${o.height}`);w.style.height=o.height+'px'}
  $('wires').innerHTML=thin.map(d=>`<path class="thin" d="${d}"/>`).join('')+P.map(d=>`<path d="${d}"/>`).join('');
  $('nodes').innerHTML=dot.map(([a,b,r=7])=>`<path d="M${a} ${b-r}L${a+r} ${b}L${a} ${b+r}L${a-r} ${b}Z"${r!=7?' class="f"':''}/>${r==9?`<path d="M${a} ${b-16}L${a+16} ${b}L${a} ${b+16}L${a-16} ${b}Z" class="o"/>`:''}`).join('');
  if(!still)$('sparks').innerHTML=run.map((d,i)=>`<i style="offset-path:path('${d}');animation-delay:${-(i*1.7%4)}s"></i>`).join('')}

// ---------- project pages ----------
const all=S.work.flatMap(w=>w.pieces.map(p=>({...p,w})));
const box=([k,t,a,b])=>k=='text'?`<div class="box text">${bar(t)}<div class="in">${a.map(x=>`<p>${x}</p>`).join('')}<ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`
  :k=='photo'?`<div class="box photo">${bar(t)}<div class="in"><button class="zoom" data-f="${a}" aria-label="Enlarge ${t}"><img src="${src(a)}" alt="${t}"></button></div></div>`
  :k=='play'?`<div class="box play">${bar(t)}<div class="in"><canvas width="1600" height="720" role="img" aria-label="The mask, dissolving as you move the slider"></canvas><label>Dissolve<input type="range" min="0" max="100" value="45"></label></div></div>`
  :`<div class="box photos">${bar(t)}<div class="in" tabindex="0" role="group" aria-label="${t}. Use the left and right arrow keys">${a.map((f,i)=>`<div class="ph" data-f="${f}">${show(f,`${t} ${i+1}`)}</div>`).join('')}</div><div class="arrows"><button data-d="-1" aria-label="Previous">&#8249;</button><button data-d="1" aria-label="Next">&#8250;</button></div></div>`;
const bar=t=>`<i class="port up"></i><div class="bar">${t}</div>`;
const seal=`<svg class="seal" viewBox="0 0 60 60" fill="none" stroke="#d9ae55" aria-hidden="true">${sealArt}</svg>`;
const inside=p=>`<div class="tree"><svg class="lines" aria-hidden="true"></svg>${seal}<div class="boxes n${p.boxes.length}">${p.boxes.map(box).join('')}</div></div>${p.did?`<p class="did">${p.did}</p>`:''}`;
const wake=el=>{watch(el);el.querySelectorAll('.photos').forEach(spin);const c=el.querySelector('.play');if(c)dissolve(c);tree()};
let cur=null,at=-1;
function build(w){cur=w;at=-1;const n=S.work[(S.work.indexOf(w)+1)%S.work.length],one=!many(w)&&w.pieces[0];
  $('page').innerHTML=`<div class="head"><h1>${w.name}</h1><p>${one?one.line:w.text}</p></div><div class="frame hero">${port}<div class="m">${show(one&&isV(one.main)?one.main:cover(w),w.name,0)}</div>${one?'':'<b class="now"></b>'}</div>
${one?inside(one):`<i class="stem"></i><div class="pick" role="group" aria-label="Choose one">${w.pieces.map((p,k)=>`<button data-k="${k}"><img src="${src(jpg(p.clip))}" alt="">${p.name}</button>`).join('')}</div><div id="stage"></div>`}
<div class="foot"><a class="btn" href="#${w.size=='big'?w.id:'work'}">Back</a><a class="btn fill" href="#${page(n)}">Next: ${n.name}</a></div>`;
  if(one){if(!isV(one.main)&&loop(w).length>1)player($('page').querySelector('.hero .m'),loop(w));wake($('page'))}
  else{const now=$('page').querySelector('.now');now.textContent=w.pieces[0].name;player($('page').querySelector('.hero .m'),loop(w),{on:i=>now.textContent=w.pieces[i].name});
    $('page').querySelectorAll('.pick button').forEach((b,k)=>b.addEventListener('click',()=>{history.replaceState(null,'','#'+w.pieces[k].id);pick(k);toStage()}))}}
// Show one piece under the buttons
function pick(k){if(k==at)return;const p=cur.pieces[k],s=$('stage'),d=k<at?-1:1,first=at<0;at=k;$('page').querySelectorAll('.pick button').forEach((b,i)=>b.setAttribute('aria-pressed',i==k));
  s.innerHTML=`<div class="head"><h2>${p.name}</h2><p>${p.line}</p></div><div class="frame">${port}<div class="m">${show(p.main,p.name,0)}</div></div>${inside(p)}`;
  if(!first&&!still)s.animate([{transform:`translateY(${d*90}px)`,opacity:0},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.7,.2,1)'});wake(s)}
const toStage=(b='smooth')=>{const y=$('stage').offsetTop-$('page').querySelector('.pick').offsetHeight-$('nav').offsetHeight;scrollTo({top:y,behavior:still?'instant':b})};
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
const title=document.title;
function route(){const h=decodeURIComponent(location.hash.slice(1)),w=S.work.find(x=>page(x)==h||x.pieces.some(p=>p.id==h)),was=!$('page').hidden;
  $('home').hidden=!!w;$('page').hidden=!w;document.body.classList.toggle('inner',!!w);const k=w?w.pieces.findIndex(p=>p.id==h):-1;document.title=w?`${k>=0?w.pieces[k].name:w.name} | Sheik Mohammed Kaif`:title;
  if(w){if(cur!=w||!was)build(w);if(many(w))pick(Math.max(k,0));many(w)&&k>=0?toStage('instant'):scrollTo({top:0,behavior:'instant'})}
  else{cur=null;$('page').innerHTML='';wires();const e=$(h||'top');if(e&&(was||h))e.scrollIntoView({behavior:was?'instant':'auto'})}
  dustStill()}
addEventListener('hashchange',route);
const ro=new ResizeObserver(()=>{wires();tree()});ro.observe(document.body);document.fonts?.ready.then(wires);
route();
}
