{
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
const loop=w=>w.loop||w.pieces.map(p=>p.clip),cover=w=>w.cover||jpg(loop(w)[0]),many=w=>w.pieces.length>1,page=w=>many(w)?w.id+'-all':w.pieces[0].id,film=w=>w.reel||(isV(w.pieces[0].main)?w.pieces[0].main:'');
const port='<i class="port l"></i><i class="port r"></i>',ticks=w=>`<div class="ticks">${loop(w).length>1?loop(w).map(()=>'<u></u>').join(''):''}</div>`,pic=w=>`<div class="pic"><img src="${src(cover(w))}" alt="${w.name}">${ticks(w)}</div>`;
const big=S.work.filter(w=>w.size=='big'),small=S.work.filter(w=>w.size!='big');
const tile=w=>`<a class="tile ${w.look||''}" data-i="${S.work.indexOf(w)}" href="#${w.size=='big'?w.id:'more'}"><div class="bar">${w.name}${w.size=='big'?`<span>${many(w)?w.pieces[0].name:w.tools[0]}</span>`:''}</div>${pic(w)}</a>`;
const gizmo='<svg class="axis" viewBox="0 0 92 92" aria-hidden="true"><path stroke="#e0584f" d="M40 52L78 62"/><path stroke="#8fce5a" d="M40 52V14"/><path stroke="#5b9bea" d="M40 52L14 70"/></svg>';
const sealArt='<circle cx="30" cy="30" r="28" fill="#060505"/><circle cx="30" cy="30" r="22" stroke-dasharray="1.5 5"/><path d="M30 11L46.500 39.500H13.500ZM30 49L13.500 20.500H46.500Z"/><circle cx="30" cy="30" r="6" fill="#d9ae55"/>',sealOf=c=>`<svg class="${c}" viewBox="0 0 60 60" fill="none" stroke="#d9ae55" aria-hidden="true">${sealArt}</svg>`;
const lay='<svg class="wires" aria-hidden="true"></svg><svg class="nodes" aria-hidden="true"></svg><div class="sparks" aria-hidden="true"></div>';
const sec=(w,i)=>`<section class="proj${i%2?'':' flip'}" id="${w.id}"><i class="part"></i><div class="info"><h2>${w.name}</h2><p>${w.text}</p><ul>${w.tools.map(t=>`<li>${t}</li>`).join('')}</ul><a class="btn go" href="#${page(w)}">View</a></div>
<a class="view" href="#${page(w)}" aria-label="View ${w.name}">${port}<div class="bar">${w.name}</div><div class="screen">${show(film(w)||cover(w),w.name)}${gizmo}</div></a></section>`;
$('home').innerHTML=`${lay}
<header id="top"><div class="intro"><h1>${S.name.join('<br>')}</h1><p class="role">${S.role}</p><p>${rich(S.about)}</p><a class="btn" href="#work">See my work</a></div><button id="obj" aria-label="Change the object"><span>Click to change</span></button><dl>${S.skills.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></header>
<section id="work"><i class="part"></i><div class="map"><h2>Selected work</h2><div class="grid big">${big.map(tile).join('')}</div>${sealOf('hub')}<div class="grid small">${small.map(tile).join('')}</div></div></section>
${big.map(sec).join('')}
<section id="more"><i class="part"></i><h2>Games and 3D</h2>${sealOf('hub2')}<div class="trio">${small.map(w=>`<div class="mini"><a class="tile" data-i="${S.work.indexOf(w)}" href="#${page(w)}" aria-label="View ${w.name}"><div class="bar">${w.name}<span>${w.tools[0]}</span></div>${pic(w)}</a><p>${w.pieces[0].line}</p><a class="btn go" href="#${page(w)}">View</a></div>`).join('')}</div></section>
<section id="contact"><i class="part"></i><div class="sky" aria-hidden="true"></div><svg class="orbit" viewBox="0 0 800 800" fill="none" stroke="#d9ae55" aria-hidden="true"><g><circle cx="400" cy="400" r="390" stroke-dasharray="2 14" stroke-linecap="round"/><circle cx="400" cy="400" r="350" stroke-opacity=".55"/><path d="M400 50L703 575H97ZM400 750L97 225H703Z" stroke-opacity=".28"/></g><g class="rev"><circle cx="400" cy="400" r="300" stroke-dasharray="22 16"/><circle cx="400" cy="400" r="262" stroke="#b79cff" stroke-opacity=".6"/></g></svg>
<div class="say"><h2>Contact</h2><p class="mail">${S.email}</p><div class="row"><a class="btn fill" href="mailto:${S.email}">Send an email</a><a href="${S.linkedin}">LinkedIn</a><a href="${S.github}">GitHub</a>${links(S)}</div></div></section>`;

// Every box plays what is inside. The small ones on the map only when you point at them
document.querySelectorAll('.tile').forEach((t,n)=>{const w=S.work[t.dataset.i],b=t.querySelector('.pic'),u=t.querySelectorAll('u'),name=t.querySelector('.bar span'),own=!t.closest('.grid.small')||touch;
  const p=player(b,loop(w),{auto:own,skip:n%4*.8,on:i=>{u.forEach((x,j)=>x.classList.toggle('on',j==i));if(name&&many(w))name.textContent=w.pieces[i].name}});
  if(!own&&!still){for(const e of['mouseenter','focus'])t.addEventListener(e,p.start);for(const e of['mouseleave','blur'])t.addEventListener(e,()=>{p.clear();u.forEach(x=>x.classList.remove('on'))})}});
$('obj').addEventListener('click',()=>dustNext());for(const[e,v]of[['mouseenter',1],['mouseleave',0],['focus',1],['blur',0]])$('obj').addEventListener(e,()=>dustOver(v));

// Clips only play while they are on screen
const eye=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});
function watch(el){if(!still)el.querySelectorAll('video').forEach(v=>eye.observe(v))}
watch($('home'));

// ---------- the gold lines ----------
const S1=(x1,y1,x2,y2)=>{const m=(y1+y2)/2;return`M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`},join=(a,b)=>a+b.replace(/^M[^A-Z]*/,'');
const boxes=o=>{const q=o.getBoundingClientRect(),f=e=>{let x=e.offsetWidth?e:null;const r=e.getBoundingClientRect();if(!x)return{l:r.left-q.left,r:r.right-q.left,x:r.left-q.left+r.width/2,t:r.top-q.top,b:r.bottom-q.top,y:r.top-q.top+r.height/2};
  // offset sizes ignore the hover zoom, so the lines never jump
  let l=0,t=0,n=e;while(n&&n!=o){l+=n.offsetLeft;t+=n.offsetTop;n=n.offsetParent}return{l,r:l+e.offsetWidth,x:l+e.offsetWidth/2,t,b:t+e.offsetHeight,y:t+e.offsetHeight/2}};return s=>typeof s=='string'?[...o.querySelectorAll(s)].map(f):f(s)};
// dot: [x, y, size, kind]. Kinds: 0 open, 1 filled, 2 big divider, 3 violet
function paint(o,{P=[],thin=[],dot=[],run=[]}){const[w,n,k]=['.wires','.nodes','.sparks'].map(c=>o.querySelector(c)),W=o.clientWidth,H=o.offsetHeight;for(const e of[w,n]){e.setAttribute('viewBox',`0 0 ${W} ${H}`);e.style.height=H+'px'}
  const dia=(a,b,r,c='')=>`<path d="M${a} ${b-r}L${a+r} ${b}L${a} ${b+r}L${a-r} ${b}Z" class="${c}"/>`,mark=([a,b,r=7,t=0])=>dia(a,b,r,['','f','f','v'][t])+(t==2?dia(a,b,r+7,'o'):'');
  w.innerHTML=thin.map(d=>`<path class="thin" d="${d}"/>`).join('')+P.map(d=>`<path d="${d}"/>`).join('')+dot.filter(d=>d[4]).map(mark).join('');n.innerHTML=dot.filter(d=>!d[4]).map(mark).join('');
  if(!still)k.innerHTML=run.map((d,i)=>`<i${i%3==1?' class="v"':''} style="offset-path:path('${d}');animation-delay:${-(i*1.7%5)}s"></i>`).join('')}
function wires(){
  if($('home').hidden)return;const o=$('home'),B=boxes(o),P=[],thin=[],dot=[],run=[],W=o.clientWidth,nar=innerWidth<=900;let px,py;
  const parts=B('.part'),bt=B('.grid.big .tile'),sm=B('.grid.small .tile'),top=B($('top')),h=top.b,first=parts[0];
  // first screen: strands that pass behind the name, meet in knots and run round the object
  if(!nar){const ob=B($('obj')),R=Math.min(ob.r-ob.l,ob.b-ob.t)*.56,k1=[W*.3,h*.17],k2=[W*.55,h*.24],k3=[W*.47,h*.77],k4=[W*.2,h*.8];
    const a=`M0 ${h*.21}C${W*.1} ${h*.21} ${W*.16} ${k1[1]} ${k1[0]} ${k1[1]}S${W*.47} ${k2[1]} ${k2[0]} ${k2[1]}C${W*.62} ${h*.24} ${ob.x-R*.9} ${ob.y-R*1.05} ${ob.x} ${ob.y-R*1.05}S${W-30} ${ob.y-R*.5} ${W} ${h*.3}`;
    const c=`M0 ${h*.83}C${W*.07} ${h*.83} ${W*.1} ${k4[1]} ${k4[0]} ${k4[1]}S${W*.4} ${k3[1]} ${k3[0]} ${k3[1]}C${W*.58} ${k3[1]} ${ob.x-R*.9} ${ob.y+R*1.08} ${ob.x} ${ob.y+R*1.08}S${W*.94} ${h*.72} ${W} ${h*.78}`;
    P.push(a,c);run.push(a,c);
    thin.push(`M0 ${h*.14}C${W*.12} ${h*.14} ${W*.18} ${k1[1]} ${k1[0]} ${k1[1]}S${W*.42} ${h*.1} ${W*.5} ${h*.13}S${W*.7} ${h*.02} ${W*.76} 0`,`M${k2[0]} ${k2[1]}C${W*.6} ${h*.36} ${W*.6} ${h*.62} ${k3[0]} ${k3[1]}`,`M${k4[0]} ${k4[1]}C${W*.3} ${h*.83} ${W*.6} ${h*.84} ${W*.68} ${h*.9}S${W*.9} ${h*.86} ${W} ${h*.92}`,`M${k2[0]} ${k2[1]}C${W*.6} ${h*.2} ${W*.62} ${h*.12} ${W*.68} ${h*.1}`);
    dot.push([...k1,8,3,1],[...k2,8,2,1],[...k3,8,2,1],[...k4,7,0,1],[W*.5,h*.13,4,1,1],[W*.68,h*.1,4,1,1],[W*.68,h*.9,5,3,1],[ob.x,ob.y-R*1.05,6,0,1],[ob.x,ob.y+R*1.08,6,0,1]);
    const by=ob.y+R*1.08,d=`M${ob.x} ${by}C${ob.x} ${h*.985} ${W*.6} ${h*.955} ${first.x+30} ${h*.972}Q${first.x} ${h*.978} ${first.x} ${first.t}`;P.push(d);run.push(d);dot.push([first.x,first.t,9,2])}
  if(nar||bt.length!=4){const rows=[];for(const t of[...bt,...sm]){const r=rows.at(-1);r&&Math.abs(r[0].t-t.t)<4?r.push(t):rows.push([t])}
    rows.forEach((r,i)=>{r.forEach((t,j)=>r[j+1]&&P.push(`M${t.r} ${t.y}H${r[j+1].l}`));const n=rows[i+1];if(n)P.push(S1(r[0].x,r[0].b,n[0].x,n[0].t))});const L=rows.at(-1);px=L.at(-1).x;py=L.at(-1).b}
  else{const c=B(o.querySelector('.hub')),x=c.x,y=c.y,G=9;
    const drop=S1(first.x,first.t,x,bt[0].t-10)+`V${y}`;P.push(drop);run.push(drop);
    // four branches from the seal, each with two thin strands beside it
    bt.forEach((t,i)=>{const e=i%2?t.l:t.r,s=i%2?1:-1,q=k=>{const v=t.y+k;return`M${x+s*3} ${y}C${x+s*3} ${y+(v-y)*.62} ${x+s*4} ${v} ${e} ${v}`};P.push(q(0));run.push(q(0));for(const k of[-26,26]){thin.push(q(k));dot.push([e-s*G,t.y+k,4,1,1])}});
    // right side: three strands to the small boxes
    const m=(bt[1].r+sm[0].l)/2;sm.forEach((t,i)=>{const v=y+(i-(sm.length-1)/2)*8,d=`M${x} ${y}C${x+30} ${y} ${x+30} ${v} ${x+60} ${v}H${bt[1].r+4}C${m+8} ${v} ${m-8} ${t.y} ${t.l} ${t.y}`;P.push(d);run.push(d);dot.push([t.l-G,t.y,5,0,1])});
    // left side: the same three strands, curling back into the big boxes
    const l=bt[0].l,f=Math.min(58,l-14);[[-1,bt[0]],[1,bt[2]]].forEach(([s,t])=>{const v=y+s*8,d=`M${x} ${y}C${x-30} ${y} ${x-30} ${v} ${x-60} ${v}H${l+4}C${l-f*1.25} ${v} ${l-f*1.25} ${t.y} ${l} ${t.y}`;P.push(d);run.push(d);dot.push([l-G,t.y,5,0,1]);
      for(const k of[-26,26]){thin.push(`M${l+4} ${v}C${l-f*(1.25+k*s/90)} ${v} ${l-f*(1.25+k*s/90)} ${t.y+k} ${l} ${t.y+k}`);dot.push([l-G,t.y+k,4,1,1])}});
    const mid=`M${x} ${y}H0`;P.push(mid);run.push(mid);px=x;py=y}
  const fr=[...document.querySelectorAll('.proj')],v=fr.map(s=>B(s.querySelector('.view')));
  fr.forEach((s,i)=>{const d=parts[i+1],n=v[i],a=i||nar||bt.length!=4?S1(px,py,d.x,d.t):`M${px} ${py}V${bt[3].b}`+S1(px,bt[3].b,d.x,d.t).replace('M','L'),b=S1(d.x,d.t,n.x,n.t);P.push(a,b);run.push(join(a,b));dot.push([d.x,d.t,9,2],[n.x,n.t]);px=n.x;py=n.b;if(nar)py=B(s).b-10;else dot.push([px,py])});
  // the last three
  const d=parts.at(-2),c=B(o.querySelector('.hub2')),e=parts.at(-1),tr=B('.trio .tile'),mi=B('.mini'),t2=B(o.querySelector('#more h2')),a=S1(px,py,d.x,d.t),b=S1(d.x,d.t,c.x,t2.t-14);P.push(a,b,`M${c.x} ${t2.b+4}V${c.y}`);run.push(join(a,b));dot.push([d.x,d.t,9,2],[c.x,t2.t-14]);
  if(nar)tr.forEach((t,i)=>{P.push(S1(i?mi[i-1].x:c.x,i?mi[i-1].b:c.y,t.x,t.t));dot.push([t.x,t.t])});
  else tr.forEach((t,i)=>{for(const k of[-18,0,18]){const q=S1(c.x+k*.3,c.y,t.x+k,t.t);k?thin.push(q):(P.push(q),run.push(q))}dot.push([t.x,t.t],[t.x-18,t.t,4,1],[t.x+18,t.t,4,1])});
  const h2=B(o.querySelector('#contact h2')),z=nar?S1(mi.at(-1).x,mi.at(-1).b+8,e.x,e.t):'';
  if(nar)P.push(z);else mi.forEach(t=>P.push(S1(t.x,t.b+14,e.x,e.t)));const y=S1(e.x,e.t,h2.x,h2.t-24);P.push(y);run.push(y);dot.push([e.x,e.t,9,2],[h2.x,h2.t-24]);
  paint(o,{P,thin,dot,run})}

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
  $('page').innerHTML=`${lay}<section class="pan" id="p1"><div class="head"><h1>${w.name}</h1><p>${one?one.line:w.text}</p></div><div class="frame hero">${port}<div class="m">${show(film(w)||cover(w),w.name,0)}</div></div></section>
${one?'':`<section class="pan" id="p2"><i class="part"></i><div class="pick" role="group" aria-label="Choose one">${w.pieces.map((p,k)=>`<button data-k="${k}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3L92 26V74L50 97L8 74V26Z"/></svg><img src="${src(jpg(p.clip))}" alt=""><span>${p.name}</span></button>`).join('')}</div>
<div class="stage"><button class="side" data-d="-1" aria-label="Previous version">&#8249;</button><div class="frame main">${port}<div class="m"></div><div class="which"></div></div><button class="side" data-d="1" aria-label="Next version">&#8250;</button></div><div class="cap"><h2></h2><p></p></div></section>`}
<section class="pan" id="p3"><i class="part"></i>${sealOf('seal')}<div id="how"></div><div class="foot"><a class="btn" href="#${w.size=='big'?w.id:'more'}">Back</a><a class="btn fill" href="#${page(n)}">Next: ${n.name}</a></div></section>`;
  if(!film(w)&&loop(w).length>1)player($('page').querySelector('.hero .m'),loop(w));
  if(one){how(one);watch($('page'));tree()}else{watch($('page'));$('page').querySelectorAll('.pick button').forEach((b,k)=>b.addEventListener('click',()=>{history.replaceState(null,'','#'+w.pieces[k].id);pick(k)}));$('page').querySelectorAll('.side').forEach(b=>b.addEventListener('click',()=>step(+b.dataset.d)))}}
function how(p){const h=$('how');h.innerHTML=`<div class="boxes n${p.boxes.length}">${p.boxes.map(box).join('')}</div>${p.did?`<p class="did">${p.did}</p>`:''}`;watch(h);h.querySelectorAll('.photos').forEach(spin);const c=h.querySelector('.play');if(c)dissolve(c)}
const views=p=>p.views||[[p.main,p.name]];let vi=0;
function view(dir){const p=cur.pieces[at],V=views(p),m=$('page').querySelector('.main .m'),old=m.lastElementChild,n=document.createElement('div');n.className='live';n.innerHTML=show(V[vi][0],V[vi][1],0);m.append(n);watch(n);[...m.children].slice(0,-2).forEach(x=>x.remove());swap(n,old,dir);
  $('page').querySelector('.which').innerHTML=V.length>1?`<b>${V[vi][1]}</b>${V.map((_,i)=>`<i${i==vi?' class="on"':''}></i>`).join('')}`:'';$('page').querySelectorAll('.side').forEach(b=>b.hidden=V.length<2)}
function step(d){const n=views(cur.pieces[at]).length;vi=(vi+d+n)%n;view(d)}
function pick(k){if(k==at)return;const p=cur.pieces[k],d=k<at?-1:1;at=k;vi=0;$('page').querySelectorAll('.pick button').forEach((b,i)=>b.setAttribute('aria-pressed',i==k));view(d);
  const c=$('page').querySelector('.cap');c.children[0].textContent=p.name;c.children[1].textContent=p.line;how(p);if(!still)$('how').animate([{opacity:0},{opacity:1}],600);tree()}
function tree(){if($('page').hidden||!cur)return;const o=$('page'),B=boxes(o),P=[],thin=[],dot=[],run=[],pt=B('.part'),hero=B(o.querySelector('.hero')),kn=B('.pick button'),seal=B(o.querySelector('.seal'));let x=hero.x,y=hero.b;
  const to=(d)=>{const a=S1(x,y,d.x,d.t);P.push(a);run.push(a);dot.push([x,y],[d.x,d.t,9,2]);x=d.x;y=d.t};to(pt[0]);
  if(kn.length){const f=B(o.querySelector('.main')),h=kn[0].t+46;thin.push(`M${kn[0].x} ${h}H${kn.at(-1).x}`);kn.forEach((b,i)=>{const q=S1(x,y,b.x,b.t+4);i==at?P.push(q):thin.push(q);if(i==at){const z=S1(b.x,b.b+4,f.x,f.t);P.push(z);run.push(q,z);dot.push([f.x,f.t])}});x=f.x;y=f.b;
    const c=B(o.querySelector('.cap'));P.push(S1(x,y,c.x,c.t-6));y=c.b+8;to(pt[1]);dot.splice(-2,1)}
  const s=S1(x,y,seal.x,seal.y);P.push(s);run.push(s);x=seal.x;y=seal.b;const rows=[];B('.box').forEach(q=>{const l=rows.at(-1);l&&Math.abs(l[0].t-q.t)<4?l.push(q):rows.push([q])});
  rows.forEach(r=>{r.forEach(q=>{const a=S1(x,y,q.x,q.t);P.push(a);run.push(a);dot.push([q.x,q.t]);if(innerWidth>900)for(const k of[-16,16]){thin.push(S1(x,y,q.x+k,q.t));dot.push([q.x+k,q.t,4,1])}});const w=r.at(-1);x=w.x;y=w.b});paint(o,{P,thin,dot,run})}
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
