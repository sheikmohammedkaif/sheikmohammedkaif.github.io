{
if(!window.SITE)document.getElementById('home').innerHTML='<p style="padding:120px 6vw">content.js has a typo, usually a missing comma or quote. Undo the last change to bring the site back.</p>';
// A clip without a picture of the same name shows its own first frame instead
addEventListener('error',e=>{const i=e.target;if(i.tagName!='IMG'||!i.src.endsWith('.jpg')||i.dataset.no)return;i.dataset.no=1;const v=document.createElement('video');v.muted=v.playsInline=true;v.preload='metadata';v.src=i.src.replace('.jpg','.mp4#t=0.5');v.onloadeddata=()=>i.replaceWith(v)},true);
const S=window.SITE,$=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
const isV=f=>f.endsWith('.mp4'),jpg=f=>f.replace('.mp4','.jpg'),src=f=>'media/'+f;
const show=(f,n,lazy=1)=>isV(f)?`<video src="${src(f)}" poster="${src(jpg(f))}" muted loop playsinline preload="none"${still?' controls':''} aria-label="${n}"></video>`:`<img src="${src(f)}" alt="${n}"${lazy?' loading="lazy"':''}>`;
const links=s=>`${s.resume?`<a href="${s.resume}" target="_blank" rel="noopener">Resume</a>`:''}`;
$('nav').innerHTML=`<a class="logo" href="#top" aria-label="Home">SMK</a><div>${S.reel?`<a class="reel" href="${S.reel}" target="_blank" rel="noopener">Watch reel</a>`:''}${links(S)}<a href="#contact">Contact</a><a href="#top">Home</a></div>`;

// Plays a list of clips one after another. The next one slides in from the side
const swap=(n,old,dir=1)=>{if(!old||still){old?.remove();return}const o={duration:1050,easing:'cubic-bezier(.6,0,.15,1)',fill:'forwards'};n.animate([{transform:`translateX(${dir*100}%)`},{transform:'none'}],o);old.animate([{transform:'none'},{transform:`translateX(${-dir*100}%)`}],o).onfinish=()=>old.remove()};
const lives=new WeakMap(),onscreen=new IntersectionObserver(es=>es.forEach(e=>{const p=lives.get(e.target);e.isIntersecting?p.start():p.stop()}),{threshold:.25});
function player(el,items,{on=()=>{},auto=1,skip=0}={}){
  let k=-1,run=0,id=0,tm,live=null;
  const next=()=>run&&go((k+1)%items.length);
  const wait=()=>{clearTimeout(tm);if(items.length>1&&!isV(items[k]))tm=setTimeout(next,3600)};
  const go=(i,dir=1)=>{const me=++id,f=items[i],v=isV(f),n=document.createElement(v?'video':'img');clearTimeout(tm);n.className='live';
    const put=()=>{n.oncanplay=null;if(me!=id)return;const old=live;live=n;k=i;el.append(n);on(i);
      if(!old&&v&&skip)n.currentTime=skip;swap(n,old,dir);
      if(v){if(run)n.play().catch(()=>{})}else wait()};
    n.onerror=()=>{if(me==id)tm=setTimeout(()=>{k=i;next()},1500)};
    if(v){n.muted=n.playsInline=true;n.loop=items.length<2;n.preload='auto';n.onended=next;n.oncanplay=put;n.src=src(f);n.load()}else{n.alt='';n.src=src(f);n.decode().then(put,n.onerror)}};
  const p={start(){if(run)return;run=1;if(!live)go(0);else if(isV(items[k]))live.play().catch(()=>{});else wait()},stop(){run=0;id++;clearTimeout(tm);if(live&&isV(items[k]))live.pause()},clear(){p.stop();live?.remove();live=null;k=-1},go};
  lives.set(el,p);if(auto&&!still)onscreen.observe(el);return p}

// ---------- home ----------
const rich=t=>t.replace(/\*(.+?)\*/g,'<b>$1</b>');
const loop=w=>w.loop||w.pieces.map(p=>p.clip||p.main),cover=w=>w.cover||jpg(loop(w)[0]),many=w=>w.pieces.length>1,page=w=>many(w)?w.id+'-all':w.pieces[0].id,film=w=>w.reel||(isV(w.pieces[0].main)?w.pieces[0].main:'');
const port='<i class="port l"></i><i class="port r"></i>',ticks=w=>`<div class="ticks">${loop(w).length>1?loop(w).map(()=>'<u></u>').join(''):''}</div>`,pic=w=>`<div class="pic"><img src="${src(cover(w))}" alt="${w.name}">${ticks(w)}</div>`;
const big=S.work.filter(w=>w.size=='big'),small=S.work.filter(w=>w.size!='big');
const tile=w=>`<a class="tile ${w.look||''}" data-i="${S.work.indexOf(w)}" href="#${w.size=='big'?w.id:'more'}"><div class="bar">${w.name}${w.size=='big'?`<span>${w.tools[0]}</span>`:''}</div>${pic(w)}</a>`;
const gizmo='<svg class="axis" viewBox="0 0 92 92" aria-hidden="true"><path stroke="#e0584f" d="M40 52L78 62"/><path stroke="#8fce5a" d="M40 52V14"/><path stroke="#5b9bea" d="M40 52L14 70"/></svg>';
const sealArt='<circle cx="30" cy="30" r="28" fill="#060505"/><path d="M13 14.500A23 23 0 0 1 47 14.500M13 45.500A23 23 0 0 0 47 45.500" stroke-opacity=".7"/><path d="M30 6Q31.800 28.200 54 30Q31.800 31.800 30 54Q28.200 31.800 6 30Q28.200 28.200 30 6Z" fill="#d9ae55" stroke="none"/><path d="M41 17l2 2-2 2-2-2ZM19 17l2 2-2 2-2-2ZM41 39l2 2-2 2-2-2ZM19 39l2 2-2 2-2-2Z" fill="#b79cff" stroke="none"/><path d="M30 23.500L36.500 30L30 36.500L23.500 30Z" fill="#060505"/><path d="M30 27L33 30L30 33L27 30Z" fill="#b79cff" stroke="none"/>',sealOf=c=>`<svg class="${c}" viewBox="0 0 60 60" fill="none" stroke="#d9ae55" aria-hidden="true">${sealArt}</svg>`;
const part=()=>`<i class="part"></i>${sealOf('sig')}`;
const hx='<svg class="hx" viewBox="0 0 28 32" aria-hidden="true"><path d="M14 1.500L26.500 8.700V23.300L14 30.500L1.500 23.300V8.700Z" fill="#060505" stroke="#d9ae55" stroke-width="2"/><path d="M14 11L19 16L14 21L9 16Z" fill="#b79cff"/></svg>';
const lay='<svg class="wires" aria-hidden="true"></svg><svg class="nodes" aria-hidden="true"></svg><div class="sparks" aria-hidden="true"></div>';
const sec=(w,i)=>`<section class="proj${i%2?'':' flip'}" id="${w.id}">${part()}<div class="info"><h2>${w.name}</h2><p>${w.text}</p>${w.points?`<dl>${w.points.map(([a,b])=>`<div>${hx}<dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`:''}<ul class="chips">${w.tools.map(t=>`<li>${t}</li>`).join('')}</ul><a class="btn go" href="#${page(w)}">View</a></div>
<a class="view" href="#${page(w)}" aria-label="View ${w.name}">${port}<div class="bar">${w.name}</div><div class="screen">${show(film(w)||cover(w),w.name)}${gizmo}</div></a></section>`;
$('home').innerHTML=`${lay}
<header id="top"><div class="intro"><h1>${S.name.join('<br>')}</h1><p class="role">${S.role}</p><p>${rich(S.about)}</p><a class="btn" href="#work">See my work</a></div><button id="obj" aria-label="Change the object"></button><div class="skills">${S.skills.map(([a,b])=>`<div>${hx}<h2>${a}</h2><ul class="chips">${b.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></header>
<section id="work">${part()}<div class="map" style="--n:${small.length}"><h2>Selected work</h2><div class="grid big">${big.map(tile).join('')}</div>${sealOf('hub')}<div class="grid small">${small.map(tile).join('')}</div></div></section>
${big.map(sec).join('')}
<section id="more" aria-label="Games and 3D">${part()}<div class="trio" style="--n:${Math.min(small.length,4)}">${small.map(w=>`<div class="mini"><a class="tile" data-i="${S.work.indexOf(w)}" href="#${page(w)}" aria-label="View ${w.name}"><div class="bar">${w.name}<span>${w.tools[0]}</span></div>${pic(w)}</a><p>${w.pieces[0].line}</p><a class="btn go" href="#${page(w)}">View</a></div>`).join('')}</div></section>
<section id="contact">${part()}<div class="say"><div><h2>Contact</h2><p class="goal">${S.goal}</p></div><div><p class="mail">${S.email}</p><div class="row"><a class="btn fill" href="mailto:${S.email}">Send an email</a><button class="btn" id="copy">Copy email</button>${S.reel?`<a class="btn" href="${S.reel}" target="_blank" rel="noopener">Watch reel</a>`:''}${S.resume?`<a class="btn" href="${S.resume}" target="_blank" rel="noopener">Resume</a>`:''}</div><div class="row"><a href="${S.linkedin}">LinkedIn</a><a href="${S.github}">GitHub</a></div></div></div></section>`;

// Boxes on the map are still pictures until you point at them
document.querySelectorAll('.tile').forEach((t,n)=>{const w=S.work[t.dataset.i],b=t.querySelector('.pic'),u=t.querySelectorAll('u'),name=t.querySelector('.bar span'),own=!t.closest('.map'),rest=name?.textContent;
  const p=player(b,loop(w),{auto:own,skip:n%4*.8,on:i=>{u.forEach((x,j)=>x.classList.toggle('on',j==i));if(name&&many(w))name.textContent=w.pieces[i].name}});
  if(!own&&!still){for(const e of['mouseenter','focus'])t.addEventListener(e,p.start);for(const e of['mouseleave','blur'])t.addEventListener(e,()=>{p.clear();u.forEach(x=>x.classList.remove('on'));if(name)name.textContent=rest})}});
$('copy').addEventListener('click',async e=>{const b=e.target;try{await navigator.clipboard.writeText(S.email);b.textContent='Copied'}catch{b.textContent='Press Ctrl+C';const g=getSelection();g.selectAllChildren(document.querySelector('.mail'))}setTimeout(()=>b.textContent='Copy email',2000)});
$('obj').addEventListener('click',()=>dustNext());for(const[e,v]of[['mouseenter',1],['mouseleave',0],['focus',1],['blur',0]])$('obj').addEventListener(e,()=>dustOver(v));

// Clips only play while they are on screen
const eye=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});
function watch(el){if(!still)el.querySelectorAll('video').forEach(v=>eye.observe(v))}
watch($('home'));

// ---------- the gold lines ----------
const S1=(x1,y1,x2,y2)=>{const m=(y1+y2)/2;return`M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`},join=(a,b)=>a+b.replace(/^M[^A-Z]*/,'');
// Five ways to get from one page to the next, so no two feel the same
function link(kind,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,s=dx<0?-1:1,far=Math.abs(dx)>40;if(!far&&kind!=2&&kind!=3)kind=0;
  const at=t=>{const u=1-t,m=(y1+y2)/2;return[u*u*u*x1+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x2,u*u*u*y1+3*u*u*t*m+3*u*t*t*m+t*t*t*y2]},side=(t,k)=>{const[a,b]=at(t),[c,d]=at(Math.min(1,t+.01)),[e,f]=at(Math.max(0,t-.01)),l=Math.hypot(c-e,d-f)||1;return[a-(d-f)/l*k,b+(c-e)/l*k]};
  // 1: a circuit board track with cut corners
  if(kind==1){const c=Math.min(20,dy*.2),m=(y1+y2)/2;return far?{P:[`M${x1} ${y1}V${m-c}L${x1+s*c} ${m}H${x2-s*c}L${x2} ${m+c}V${y2}`],dot:[[(x1+x2)/2,m,5,3,1]]}:{P:[`M${x1} ${y1}V${m-2*c}L${x1+c} ${m-c}V${m+c}L${x1} ${m+2*c}V${y2}`],dot:[[x1+c,m,4,3,1]]}}
  // 2: splits in two and closes again
  if(kind==2)return far?{P:[`M${x1} ${y1}C${x1} ${y1+dy*.95} ${x1+dx*.35} ${y2-dy*.12} ${x2} ${y2}`,`M${x1} ${y1}C${x1+dx*.65} ${y1+dy*.12} ${x2} ${y1+dy*.05} ${x2} ${y2}`],dot:[]}:{P:[-1,1].map(k=>`M${x1} ${y1}C${x1+k*26} ${y1+dy*.35} ${x1+k*26} ${y2-dy*.35} ${x2} ${y2}`),dot:[]};
  // 3: two strands twisted round each other
  if(kind==3){const n=far?4:3,N=60,P=[-1,1].map(k=>'M'+Array.from({length:N+1},(_,i)=>side(i/N,k*11*Math.sin(i/N*n*Math.PI)).map(v=>v.toFixed(1)).join(' ')).join('L')),dot=[];for(let i=1;i<n;i++)dot.push([...at(i/n),4,1,1]);return{P,dot}}
  // 4: a constellation, straight lines from star to star
  if(kind==4){const p=[[x1,y1],side(.27,far?15:-15),side(.5,far?-17:15),side(.74,far?14:-12),[x2,y2]];return{P:['M'+p.map(q=>q.join(' ')).join('L')],dot:p.slice(1,4).map((q,i)=>[...q,i==1?6:4,i==1?3:1,1])}}
  return{P:[S1(x1,y1,x2,y2)],dot:[]}}
const boxes=o=>{const q=o.getBoundingClientRect(),f=e=>{let x=e.offsetWidth?e:null;const r=e.getBoundingClientRect();if(!x)return{l:r.left-q.left,r:r.right-q.left,x:r.left-q.left+r.width/2,t:r.top-q.top,b:r.bottom-q.top,y:r.top-q.top+r.height/2};
  // offset sizes ignore the hover zoom, so the lines never jump
  let l=0,t=0,n=e;while(n&&n!=o){l+=n.offsetLeft;t+=n.offsetTop;n=n.offsetParent}return{l,r:l+e.offsetWidth,x:l+e.offsetWidth/2,t,b:t+e.offsetHeight,y:t+e.offsetHeight/2}};return s=>typeof s=='string'?[...o.querySelectorAll(s)].map(f):f(s)};
// dot: [x, y, size, kind]. Kinds: 0 open, 1 filled, 2 big divider, 3 violet
function paint(o,{P=[],thin=[],dot=[],run=[],fade=[]}){const[w,n,k]=['.wires','.nodes','.sparks'].map(c=>o.querySelector(c)),W=o.clientWidth,H=o.offsetHeight;for(const e of[w,n]){e.setAttribute('viewBox',`0 0 ${W} ${H}`);e.style.height=H+'px'}
  const dia=(a,b,r,c='')=>`<path d="M${a} ${b-r}L${a+r} ${b}L${a} ${b+r}L${a-r} ${b}Z" class="${c}"/>`,mark=([a,b,r=7,t=0])=>t==2?'':dia(a,b,r,['','f','f','v'][t]);
  w.innerHTML=`<defs>${fade.map((f,i)=>`<linearGradient id="${o.id}f${i}" gradientUnits="userSpaceOnUse" x1="${f[1]}" y1="${f[2]}" x2="${f[3]}" y2="${f[4]}"><stop stop-color="#d9ae55" stop-opacity="0"/><stop offset="1" stop-color="#d9ae55"/></linearGradient>`).join('')}</defs>`+fade.map((f,i)=>`<path d="${f[0]}" style="stroke:url(#${o.id}f${i})"/>`).join('')+thin.map(d=>`<path class="thin" d="${d}"/>`).join('')+P.map(d=>`<path d="${d}"/>`).join('')+dot.filter(d=>d[4]).map(mark).join('');n.innerHTML=dot.filter(d=>!d[4]).map(mark).join('');
  if(!still)k.innerHTML=run.map((d,i)=>`<i${i%3==1?' class="v"':''} style="offset-path:path('${d}');animation-delay:${-(i*1.7%5)}s"></i>`).join('')}
function wires(){
  if($('home').hidden)return;const o=$('home'),B=boxes(o),P=[],thin=[],dot=[],run=[],fade=[],nar=innerWidth<=900;let px,py;
  const parts=B('.part'),bt=B('.grid.big .tile'),sm=B('.grid.small .tile'),first=parts[0];
  if(nar||bt.length!=4){const all=[...bt,...sm],x=first.x,z=all.at(-1),d=`M${x} ${all[0].t-10}V${z.t}`;fade.push([d,0,all[0].t-10,0,all[0].t+40]);run.push(d);
    all.forEach(t=>{if(t.l<x&&t.r>x)return;const e=t.x<x?t.r:t.l;P.push(`M${x} ${t.y}H${e}`);dot.push([x,t.y,4,1])});px=z.x;py=z.b}
  else{const c=B(o.querySelector('.hub')),x=c.x,y=c.y,G=9;
    const drop=S1(first.x,first.t,x,bt[0].t-10)+`V${y}`;P.push(drop);run.push(drop);
    // one clean line to each box, all with the same weight
    bt.forEach((t,i)=>{const e=i%2?t.l:t.r,s=i%2?1:-1,q=`M${x+s*8} ${y}V${y+(t.y-y)*.45}C${x+s*8} ${y+(t.y-y)*.85} ${x+s*8} ${t.y} ${e} ${t.y}`;P.push(q);run.push(q);dot.push([e-s*G,t.y,5,0,1])});
    // right side: three lines to the small boxes
    const m=(bt[1].r+sm[0].l)/2;sm.forEach((t,i)=>{const v=y+(i-(sm.length-1)/2)*8,d=`M${x} ${y}C${x+30} ${y} ${x+30} ${v} ${x+60} ${v}H${bt[1].r+4}C${m+8} ${v} ${m-8} ${t.y} ${t.l} ${t.y}`;P.push(d);run.push(d);dot.push([t.l-G,t.y,5,0,1])});
    // left side: the same three
    const l=bt[0].l,f=Math.min(58,l-14);[[-1,bt[0]],[1,bt[2]]].forEach(([s,t])=>{const v=y+s*8,d=`M${x} ${y}C${x-30} ${y} ${x-30} ${v} ${x-60} ${v}H${l+4}C${l-f*1.25} ${v} ${l-f*1.25} ${t.y} ${l} ${t.y}`;P.push(d);run.push(d);dot.push([l-G,t.y,5,0,1])});
    const mid=`M${x} ${y}H0`;fade.push([mid,0,y,l,y]);run.push(mid);px=x;py=y}
  const fr=[...document.querySelectorAll('.proj')],v=fr.map(s=>B(s.querySelector('.view')));
  const go=(k,a,b,c,d)=>{const l=link(k,a,b,c,d);P.push(...l.P);run.push(l.P[0]);dot.push(...l.dot)};
  fr.forEach((s,i)=>{const d=parts[i+1],n=v[i],k=i%5;if(!i&&!nar&&bt.length==4){P.push(`M${px} ${py}V${bt[3].b}`);py=bt[3].b}go(k,px,py,d.x,d.t);go(k,d.x,d.t,n.x,n.t);dot.push([n.x,n.t]);px=n.x;py=n.b;if(nar)py=B(s).b-10;else dot.push([px,py])});
  // the last three: the symbol on the partition splits into one line each, and they meet again at the end
  const d=parts.at(-2),e=parts.at(-1),tr=B('.trio .tile'),mi=B('.mini'),_=go(4,px,py,d.x,d.t);
  tr.forEach((t,i)=>{const q=nar&&i?S1(mi[i-1].x,mi[i-1].b,t.x,t.t):S1(d.x,d.t,t.x,t.t);P.push(q);run.push(q);dot.push([t.x,t.t-7,6,0,1])});
  (nar?mi.slice(-1):mi).forEach(t=>{const q=S1(t.x,t.b+6,e.x,e.t);fade.push([q,0,t.b+6,0,t.b+60]);run.push(q)});
  paint(o,{P,thin,dot,run,fade})}

// ---------- project pages ----------
const all=S.work.flatMap(w=>w.pieces.map(p=>({...p,w})));
const box=([k,t,a,b])=>k=='text'?`<div class="box text">${bar(t)}<div class="in">${a.map(x=>`<p>${x}</p>`).join('')}<ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`
  :k=='photo'?`<div class="box photo">${bar(t)}<div class="in"><button class="zoom" data-f="${a}" aria-label="Enlarge ${t}"><img src="${src(a)}" alt="${t}"></button></div></div>`
  :k=='play'?`<div class="box play">${bar(t)}<div class="in"><canvas width="1600" height="720" role="img" aria-label="The mask, dissolving as you move the slider"></canvas><label>Dissolve<input type="range" min="0" max="100" value="45"></label></div></div>`
  :`<div class="box photos">${bar(t)}<div class="in" tabindex="0" role="group" aria-label="${t}. Use the left and right arrow keys">${a.map((f,i)=>`<div class="ph" data-f="${f}">${show(f,`${t} ${i+1}`)}</div>`).join('')}</div><div class="arrows"><button data-d="-1" aria-label="Previous">&#8249;</button><button data-d="1" aria-label="Next">&#8250;</button></div></div>`;
const bar=t=>`<div class="bar">${t}</div>`;
let cur=null,at=-1;
// Page 1: everything in one video. Page 2: pick one, step through its versions. Page 3: how it was made
function build(w){cur=w;at=-1;const n=S.work[(S.work.indexOf(w)+1)%S.work.length],one=!many(w)&&w.pieces[0];
  $('page').innerHTML=`${lay}<section class="pan" id="p1"><div class="head"><h1>${w.name}</h1><p>${one?one.line:w.text}</p></div><div class="stage"><button class="side" data-d="-1" aria-label="Previous part">&#8249;</button><div class="frame hero">${port}<div class="m">${show(film(w)||cover(w),w.name,0)}</div><div class="which"></div></div><button class="side" data-d="1" aria-label="Next part">&#8250;</button></div></section>
${one?'':`<section class="pan" id="p2">${part()}<div class="pick" role="group" aria-label="Choose one">${w.pieces.map((p,k)=>`<button data-k="${k}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3L92 26V74L50 97L8 74V26Z"/></svg><img src="${src(jpg(p.clip||p.main))}" alt=""><span>${p.name}</span></button>`).join('')}</div>
<div class="stage"><button class="side" data-d="-1" aria-label="Previous version">&#8249;</button><div class="frame main">${port}<div class="m"></div><div class="which"></div></div><button class="side" data-d="1" aria-label="Next version">&#8250;</button></div><p class="cap"></p></section>`}
<section class="pan" id="p3">${part()}<div id="how"></div><div class="foot"><a class="btn" href="#${w.size=='big'?w.id:'more'}">Back</a><a class="btn fill" href="#${page(n)}">Next: ${n.name}</a></div></section>`;
  if(!film(w)&&loop(w).length>1)player($('page').querySelector('.hero .m'),loop(w));
  if(one){how(one);watch($('page'));tree()}else{watch($('page'));$('page').querySelectorAll('.pick button').forEach((b,k)=>b.addEventListener('click',()=>{history.replaceState(null,'','#'+w.pieces[k].id);pick(k)}));$('page').querySelectorAll('#p2 .side').forEach(b=>b.addEventListener('click',()=>step(+b.dataset.d)))}skip(w)}
// The side buttons on the top video jump between its parts
const dots=(n,i,name)=>`<b>${name}</b>${Array.from({length:n},(_,k)=>`<i${k==i?' class="on"':''}></i>`).join('')}`;
function skip(w){const p=$('p1'),v=p.querySelector('video'),M=w.marks,bs=p.querySelectorAll('.side');if(!v||!M){bs.forEach(b=>b.hidden=true);return}let was=-1;
  const now=()=>{let i=0;M.forEach((m,k)=>{if(v.currentTime>=m[0]-.35)i=k});return i},draw=()=>{const i=now();if(i!=was)p.querySelector('.which').innerHTML=dots(M.length,was=i,M[i][1])};
  v.addEventListener('timeupdate',draw);draw();bs.forEach(b=>b.addEventListener('click',()=>{v.preload='auto';v.currentTime=M[(now()+ +b.dataset.d+M.length)%M.length][0]+.02;draw();v.animate([{opacity:.25},{opacity:1}],450);if(!still)v.play().catch(()=>{})}))}
function how(p){const h=$('how');h.innerHTML=`<div class="boxes n${p.boxes.length}">${p.boxes.map(box).join('')}</div>${p.did?`<p class="did">${p.did}</p>`:''}`;watch(h);h.querySelectorAll('.photos').forEach(spin);const c=h.querySelector('.play');if(c)dissolve(c)}
const views=p=>p.views||[[p.main,p.name]];let vi=0;
function view(dir){const p=cur.pieces[at],V=views(p),m=$('page').querySelector('.main .m'),old=m.lastElementChild,n=document.createElement('div');n.className='live';n.innerHTML=show(V[vi][0],V[vi][1],0);m.append(n);watch(n);[...m.children].slice(0,-2).forEach(x=>x.remove());swap(n,old,dir);
  $('page').querySelector('.main .which').innerHTML=V.length>1?dots(V.length,vi,V[vi][1]):'';$('page').querySelectorAll('#p2 .side').forEach(b=>b.hidden=V.length<2)}
function step(d){const n=views(cur.pieces[at]).length;vi=(vi+d+n)%n;view(d)}
function pick(k){if(k==at)return;const p=cur.pieces[k],d=k<at?-1:1;at=k;vi=0;$('page').querySelectorAll('.pick button').forEach((b,i)=>b.setAttribute('aria-pressed',i==k));view(d);
  $('page').querySelector('.cap').textContent=p.line;how(p);if(!still)$('how').animate([{opacity:0},{opacity:1}],600);tree()}
function tree(){if($('page').hidden||!cur)return;const o=$('page'),B=boxes(o),P=[],thin=[],dot=[],run=[],fade=[],pt=B('.part'),hero=B(o.querySelector('.hero')),kn=B('.pick button');let x=hero.x,y=hero.b;
  const to=d=>{const l=link(1+S.work.indexOf(cur)%4,x,y,d.x,d.t);P.push(...l.P);run.push(l.P[0]);dot.push([x,y],...l.dot);x=d.x;y=d.t};to(pt[0]);
  if(kn.length){const f=B(o.querySelector('.main')),h=kn[0].t+kn[0].r/2-kn[0].l/2;thin.push(`M${kn[0].x} ${h}H${kn.at(-1).x}`);kn.forEach((b,i)=>{const q=S1(x,y,b.x,b.t+4);i==at?P.push(q):thin.push(q);if(i==at){const z=S1(b.x,b.b+4,f.x,f.t);fade.push([z,0,b.b+4,0,b.b+4+(f.t-b.b)*.62]);run.push(q,z);dot.push([f.x,f.t])}});x=f.x;y=f.b;
    const c=B(o.querySelector('.cap')),q=pt[1];fade.push([`M${x} ${y}V${c.t-4}`,0,c.t-4,0,y],[`M${c.x} ${c.b+4}V${q.t}`,0,c.b+4,0,q.t-20]);run.push(`M${c.x} ${c.b+4}V${q.t}`);x=q.x;y=q.t}
  const rows=[];B('.box').forEach(q=>{const l=rows.at(-1);l&&Math.abs(l[0].t-q.t)<4?l.push(q):rows.push([q])});
  rows.forEach(r=>{r.forEach(q=>{const a=S1(x,y,q.x,q.t);P.push(a);run.push(a);dot.push([q.x,q.t-6,6,0,1]);});const w=r.at(-1);x=w.x;y=w.b});paint(o,{P,thin,dot,run,fade})}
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
  if(w){if(cur!=w||!was)build(w);if(many(w))pick(Math.max(k,0));scrollTo({top:many(w)&&k>=0?$('p2').offsetTop:0,behavior:'instant'})}
  else{cur=null;$('page').innerHTML='';wires();const e=$(h||'top');if(e&&(was||h))e.scrollIntoView({behavior:was?'instant':'auto'})}
  dustStill()}
addEventListener('hashchange',route);
const ro=new ResizeObserver(()=>{wires();tree()});ro.observe(document.body);document.fonts?.ready.then(wires);
route();
}
