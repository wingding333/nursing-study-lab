/* ---------- Interactive practice (#interact): four non-quiz interaction types ----------
   Lia 12/3: "It all seems like the same quizzes... interactiveness is severely lacking."
   Modes: order (drag-to-sequence), hot (labeled-diagram hotspots), match (timed pair matching), flow (timed branching patient).
   ADR-7  One module, one root (#ixroot) repainted from small state objects; one delegated click/pointer listener.
          Why: the router replaces #main on every hash change, so per-mode hashes would wipe state mid-game; modes keep state
          in the closure and only the mode picker uses the hash (#interact, #interact-order, ...).
          Alternative: one module per mode (rejected: 4x boilerplate for header, timer, XP, progress, calm handling).
   ADR-8  Drag is hand-rolled Pointer Events + FLIP (no library: ADR-2 says no network/npm). Touch-safe because only the grip has
          touch-action:none. Every card also has up/down buttons and arrow keys on the grip, so drag is never the only path.
   ADR-9  Diagrams are inline SVG zones that are real focusable buttons (role=button, aria-label), plus a chip list on phones where
          the SVG labels would shrink below 10 px. Scoring = first-try correct, so hints never reveal the answer.
   ADR-10 Flow timers pick the passive choice on timeout (the realistic cost of inaction). Timed is a toggle, default off in calm
          mode, because countdowns are stressful for some ADHD users. Calm mode / reduced motion removes shake, FLIP, bars.
   Content lives in mod_interact_data.js (const IX) and is read lazily. XP via Gx.award(score,max,host). Progress: store 'ix'. */
const IXM=(()=>{
  const SV=(p)=>`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true>${p}</svg>`;
  const MODES={
    order:{l:'Put in order',d:'Drag the steps into the right sequence, then see why each step goes where it does.',unit:'sequences',
      ic:SV('<path d="M8 6h12M8 12h12M8 18h12"/><path d="M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>')},
    hot:{l:'Tap the diagram',d:'Link a drug effect or a technique to the exact place on a diagram.',unit:'diagrams',
      ic:SV('<circle cx=12 cy=12 r=9 /><circle cx=12 cy=12 r=3 /><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>')},
    match:{l:'Match pairs',d:'Pair each drug with its key fact against the clock and build a streak.',unit:'rounds',
      ic:SV('<rect x=3 y=4 width=7 height=6 rx=1.5 /><rect x=14 y=14 width=7 height=6 rx=1.5 /><path d="M10 7h2a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2"/>')},
    flow:{l:'Run the case',d:'Make timed decisions as a patient changes. Every choice moves the vital signs.',unit:'cases',
      ic:SV('<path d="M3 12h4l2-6 4 12 2-6h6"/>')}
  };
  const dat=()=>IX;                       // lazy: mod_interact_data.js sorts after this file
  const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const calm=()=>{try{return document.documentElement.classList.contains('calm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)}catch(e){return false}};
  const root=()=>document.getElementById('ixroot');
  const prog=()=>{try{return store.get('ix',{})||{}}catch(e){return {}}};
  const saveProg=(id,pct,extra)=>{try{const p=prog();const o=p[id]||{};o.n=(o.n||0)+1;o.last=pct;o.best=Math.max(o.best||0,pct);Object.assign(o,extra||{});p[id]=o;store.set('ix',p)}catch(e){}};
  const CHL={'50':'Neuro','21':'Eye · Ear · Skin','51':'Psych · Substance'};
  const chipC=ch=>`<span class="chip c${ch} ix-ch">${CHL[ch]||'Ch '+ch}</span>`;
  const shuffle=(a,avoid)=>{const r=a.slice();for(let k=0;k<20;k++){for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}
    if(!avoid||r.some((v,i)=>v!==a[i]))break}return r};
  const award=(s,m)=>{try{if(typeof Gx!=='undefined'&&Gx.award)Gx.award(s,m,root())}catch(e){}};
  let timers=[];const clearTimers=()=>{timers.forEach(t=>clearInterval(t));timers=[]};
  const tick=(fn,ms)=>{const t=setInterval(()=>{if(!root()){clearInterval(t);return}fn()},ms);timers.push(t);return t};
  let ST={mode:null,set:null,g:null};

  /* ---------------- shell: hub, set pickers ---------------- */
  function hubHTML(){const P=prog(),D=dat();
    return `<section class=ix-hero><span class=ix-eye>Beyond multiple choice</span><h1>Interactive practice</h1>
      <p>Four ways to learn that make you do something: sequence, locate, match and decide. Short rounds, instant explanations.</p></section>
     <div class=ix-modes>${Object.keys(MODES).map(k=>{const m=MODES[k],list=D[k],done=list.filter(s=>(P[s.id]||{}).n).length;
      return `<button class="ix-mode" data-act=mode data-mode=${k}><span class=ix-mic>${m.ic}</span><b>${m.l}</b><small>${m.d}</small>
        <span class=ix-mfoot><em>${list.length} ${m.unit}</em><span class="ix-dots">${list.map(s=>`<i class="${(P[s.id]||{}).n?'on':''}"></i>`).join('')}</span><span class=ix-mdone>${done}/${list.length} tried</span></span></button>`}).join('')}</div>`}
  function setsHTML(mode){const m=MODES[mode],P=prog();
    return `<div class=ix-bar><button class=btn data-act=hub>← Interactive</button><span class=ix-mtitle>${m.ic}<b>${m.l}</b></span></div>
     <p class=ix-sub>${m.d}</p>
     <div class=ix-sets>${dat()[mode].map(s=>{const p=P[s.id]||{};
      return `<button class=ix-set data-act=open data-id="${s.id}">${chipC(s.ch)}<b>${esc2(s.title)}</b><small>${mode==='order'?s.steps.length+' steps':mode==='hot'?s.qs.length+' prompts':mode==='match'?s.pairs.length+' pairs':s.nodes.length+' decisions'}</small>
        <span class="ix-best ${p.n?'on':''}">${p.n?'Best '+Math.round((p.best||0)*100)+'%':'New'}</span></button>`}).join('')}</div>`}
  function view(arg){clearTimers();ST={mode:MODES[arg]?arg:null,set:null,g:null};return `<div id=ixroot class=ix>${ST.mode?setsHTML(ST.mode):hubHTML()}</div>`}
  function paint(html){const r=root();if(r)r.innerHTML=html}
  function after(arg){const r=root();if(!r)return;
    r.addEventListener('click',onClick);r.addEventListener('pointerdown',dragStart);r.addEventListener('keydown',onKey)}

  /* ---------------- click router ---------------- */
  function onClick(e){const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;
    if(a==='mode'){location.hash='interact-'+t.dataset.mode;return}
    if(a==='hub'){location.hash='interact';return}
    if(a==='sets'){clearTimers();ST.g=null;paint(setsHTML(ST.mode));return}
    if(a==='open'){openSet(t.dataset.id);return}
    if(a==='again'){openSet(ST.set.id);return}
    if(a==='mv'){move(t.closest('.ix-card'),+t.dataset.d);return}
    if(a==='check')return orderCheck();
    if(a==='zone'||(t.dataset.z&&a==='zonec'))return hotPick(t.dataset.z,t);
    if(a==='hnext')return hotNext();
    if(a==='mi')return matchPick(t);
    if(a==='timed'){ST.g.timed=!ST.g.timed;try{store.set('ixtimed',ST.g.timed)}catch(_){ }flowPaint();return}
    if(a==='fch')return flowChoose(+t.dataset.i,false);
    if(a==='fnext')return flowNext()}
  function openSet(id){const s=dat()[ST.mode].find(x=>x.id===id);if(!s)return;clearTimers();ST.set=s;
    ({order:orderInit,hot:hotInit,match:matchInit,flow:flowInit})[ST.mode](s)}
  function onKey(e){const g=e.target.closest&&e.target.closest('.ix-grip');if(g&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();move(g.closest('.ix-card'),e.key==='ArrowUp'?-1:1);g.focus()}
    const z=e.target.closest&&e.target.closest('.ix-z');if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();hotPick(z.dataset.z,z)}}
  function head(title,sub,extra){return `<div class=ix-bar><button class=btn data-act=sets>← ${MODES[ST.mode].l}</button><span class=ix-mtitle>${chipC(ST.set.ch)}<b>${esc2(title)}</b></span>${extra||''}</div>${sub?`<p class=ix-sub>${sub}</p>`:''}`}
  function pctBar(p){return `<div class=ix-meter><em style="width:${Math.round(p*100)}%"></em></div>`}
  function summaryHTML(title,score,max,lines,extra){const p=max?score/max:0;
    return `<section class="ix-sum ${p>=.8?'good':p>=.5?'mid':'low'}"><div class=ix-ring style="--p:${Math.round(p*100)}"><b>${Math.round(p*100)}%</b></div>
      <div><h2>${esc2(title)}</h2><p>${score} of ${max}${extra?' · '+extra:''}</p></div></section>${lines||''}
      <div class=ix-cta><button class="btn primary big" data-act=again>Try again</button><button class="btn big" data-act=sets>Pick another</button></div>`}

  /* ================= 1. ORDER ================= */
  let OR=null,D=null;
  function orderInit(s){const n=s.steps.length;OR={arr:shuffle([...Array(n).keys()],true),checked:false};orderPaint()}
  function orderPaint(){const s=ST.set,n=s.steps.length;
    const cards=OR.arr.map((si,pos)=>cardHTML(si,pos));
    paint(`${head(s.title,'Drag the grip, or use the arrows, to put the steps in the correct order.')}
     <div class=ix-scn>${esc2(s.scn)}</div>
     <ol class=ix-list id=ixlist>${cards.join('')}</ol>
     <div class=ix-cta><button class="btn primary big" data-act=check>Check my order</button><span class=ix-hint>${n} steps · exact position counts</span></div>`)}
  function cardHTML(si,pos,res){const st=ST.set.steps[si];
    return `<li class="ix-card ${res?res.cls:''}" data-i=${si}><span class=ix-n>${pos+1}</span><button class=ix-grip aria-label="Move step. Drag, or press arrow up or down" ${OR.checked?'disabled':''}><svg viewBox="0 0 24 24" aria-hidden=true><circle cx=9 cy=6 r=1.6 /><circle cx=15 cy=6 r=1.6 /><circle cx=9 cy=12 r=1.6 /><circle cx=15 cy=12 r=1.6 /><circle cx=9 cy=18 r=1.6 /><circle cx=15 cy=18 r=1.6 /></svg></button>
      <div class=ix-ct><span>${esc2(st.t)}</span>${res?`<small class=ix-why>${res.ok?'<b>Correct.</b> ':`<b>Was step ${res.from+1}.</b> `}${esc2(st.why)}</small>`:''}</div>
      ${OR.checked?'':`<span class=ix-mv><button data-act=mv data-d=-1 aria-label="Move up">▲</button><button data-act=mv data-d=1 aria-label="Move down">▼</button></span>`}</li>`}
  const listEl=()=>document.getElementById('ixlist');
  function renumber(){const l=listEl();if(!l)return;[...l.children].forEach((c,i)=>{c.querySelector('.ix-n').textContent=i+1});OR.arr=[...l.children].map(c=>+c.dataset.i)}
  function flip(list,fn,skip){const els=[...list.children];const first=new Map(els.map(e=>[e,e.getBoundingClientRect().top]));fn();
    if(calm())return;els.forEach(e=>{if(e===skip)return;const d=first.get(e)-e.getBoundingClientRect().top;if(!d)return;
      e.style.transition='none';e.style.transform=`translateY(${d}px)`;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='transform .2s cubic-bezier(.2,0,0,1)';e.style.transform=''}))})}
  function move(card,d){if(!card||OR.checked)return;const l=card.parentNode,sib=d<0?card.previousElementSibling:card.nextElementSibling;if(!sib)return;
    flip(l,()=>{if(d<0)l.insertBefore(card,sib);else l.insertBefore(sib,card)},null);renumber()}
  function dragStart(e){const grip=e.target.closest&&e.target.closest('.ix-grip');if(!grip||!OR||OR.checked||grip.disabled)return;e.preventDefault();
    const card=grip.closest('.ix-card'),list=card.parentNode,cr=card.getBoundingClientRect();
    D={card,list,grab:e.clientY-cr.top,id:e.pointerId};card.classList.add('drag');
    document.addEventListener('pointermove',dragMove);document.addEventListener('pointerup',dragEnd);document.addEventListener('pointercancel',dragEnd);dragMove(e)}
  function dragMove(e){if(!D||e.pointerId!==D.id)return;const c=D.card,l=D.list,lr=l.getBoundingClientRect();
    let top=e.clientY-lr.top-D.grab;top=Math.max(0,Math.min(top,l.offsetHeight-c.offsetHeight));
    c.style.transition='none';c.style.transform=`translateY(${top-c.offsetTop}px)`;
    const mid=top+c.offsetHeight/2,nx=c.nextElementSibling,pv=c.previousElementSibling;
    if(nx&&mid>nx.offsetTop+nx.offsetHeight/2){flip(l,()=>l.insertBefore(c,nx.nextSibling),c);c.style.transform=`translateY(${top-c.offsetTop}px)`}
    else if(pv&&mid<pv.offsetTop+pv.offsetHeight/2){flip(l,()=>l.insertBefore(c,pv),c);c.style.transform=`translateY(${top-c.offsetTop}px)`}}
  function dragEnd(e){if(!D)return;const c=D.card;document.removeEventListener('pointermove',dragMove);document.removeEventListener('pointerup',dragEnd);document.removeEventListener('pointercancel',dragEnd);
    c.style.transition=calm()?'none':'transform .18s cubic-bezier(.2,0,0,1)';c.style.transform='';c.classList.remove('drag');D=null;renumber()}
  function orderCheck(){if(OR.checked)return;const s=ST.set,n=s.steps.length,cur=OR.arr.slice();let ok=0;
    const res={};cur.forEach((si,pos)=>{const good=si===pos;if(good)ok++;res[si]={ok:good,from:pos,cls:good?'ok':'bad'}});
    OR.checked=true;OR.arr=[...Array(n).keys()];const l=listEl();const lt0=l.getBoundingClientRect().top;const first=new Map([...l.children].map(e=>[+e.dataset.i,e.getBoundingClientRect().top-lt0]));
    paint(`${head(s.title)}<div class=ix-scn>${esc2(s.scn)}</div>${summaryHTML(ok===n?'Perfect sequence':ok>=n-1?'Nearly there':'Review the order',ok,n,'',`${n-ok} out of place`)}
      <ol class=ix-list id=ixlist>${OR.arr.map((si,pos)=>cardHTML(si,pos,res[si])).join('')}</ol>`);
    if(!calm()){const nl=listEl(),lt1=nl.getBoundingClientRect().top;[...nl.children].forEach(e=>{const d=first.get(+e.dataset.i)-(e.getBoundingClientRect().top-lt1);if(d){e.style.transition='none';e.style.transform=`translateY(${d}px)`;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='transform .45s cubic-bezier(.2,0,0,1)';e.style.transform=''}))}})}
    saveProg(s.id,ok/n);award(ok,n)}

  /* ================= 2. HOTSPOTS ================= */
  const pill=(x,y,t,a,fs)=>{fs=fs||15;const w=Math.ceil(t.length*fs*.56+22),x0=a==='end'?x-w:x;
    return `<g class=ix-pill><rect x=${x0} y=${y-14} width=${w} height=28 rx=14 /><text x=${x0+w/2} y=${y+5} text-anchor=middle font-size=${fs}>${esc2(t)}</text></g>`};
  const zg=(z,name,shape,lab,lead)=>`<g class="ix-z" data-act=zone data-z=${z} tabindex=0 role=button aria-label="${esc2(name)}">${shape}${lead?`<path class=ix-lead d="${lead}" />`:''}${lab}</g>`;
  /* Diagrams (pharm 12/9): eye, ear, skin, synapse, body map. Zone names come from the set's zones list, so labels and chips match. */
  const NM=Z=>Object.fromEntries(Z.map(a=>[a[0],a[1]]));
  const hitP=d=>`<path class=ix-hit d="${d}" />`;
  const hitC=(x,y,r)=>`<circle class=ix-hit cx=${x} cy=${y} r=${r} />`;
  const hitR=(x,y,w,h)=>`<rect class=ix-hit x=${x} y=${y} width=${w} height=${h} />`;
  const orgP=(d,c)=>`<path class="ix-org ${c||''}" d="${d}" />`;
  const ductP=d=>`<path class="ix-duct" d="${d}" /><path class="ix-hit open" d="${d}" />`;
  const deco=(d,st)=>`<path d="${d}" style="${st}" />`;
  function eyeSVG(Z){const nm=NM(Z);
    const globe='M330 70 A130 130 0 1 1 330 330 A130 130 0 1 1 330 70Z';
    const COR='M214 134 Q172 200 214 266';
    const RET='M318 80 A121 121 0 0 1 318 320';
    const LAC='M188 304 C178 322 172 346 174 382';
    return `<svg class=ix-svg viewBox="0 0 600 400" role=group aria-label="Eye cross-section diagram, side view">
      ${deco(globe,'fill:var(--surface2);stroke:var(--line-strong);stroke-width:2')}
      ${deco('M150 118 Q200 96 238 120','fill:none;stroke:var(--faint);stroke-width:10;stroke-linecap:round;opacity:.5')}
      ${deco('M160 296 Q200 318 234 284','fill:none;stroke:var(--faint);stroke-width:10;stroke-linecap:round;opacity:.5')}
      ${zg('retina',nm.retina,ductP(RET),pill(470,52,nm.retina,'start',14),'M470 52 L420 96')}
      ${zg('optic',nm.optic,orgP('M462 186 L560 180 L560 220 L462 214Z','liv')+hitR(462,180,98,40),pill(470,262,nm.optic,'start',14),'M500 248 L510 220')}
      ${zg('lens',nm.lens,`<ellipse class="ix-org pan" cx=264 cy=200 rx=16 ry=38 />`+`<ellipse class=ix-hit cx=264 cy=200 rx=18 ry=40 />`,pill(330,200,nm.lens,'start',14),'M330 200 L282 200')}
      ${zg('iris',nm.iris,orgP('M228 150 h9 v34 h-9Z M228 216 h9 v34 h-9Z','gb')+hitR(224,148,18,38)+hitR(224,214,18,38),pill(300,140,nm.iris,'start',14),'M300 140 L240 160')}
      ${zg('ciliary',nm.ciliary,`<ellipse class="ix-org gb" cx=254 cy=126 rx=12 ry=7 /><ellipse class="ix-org gb" cx=254 cy=274 rx=12 ry=7 />`+hitC(254,126,12)+hitC(254,274,12),pill(250,30,nm.ciliary,'start',14),'M290 44 L258 118')}
      ${zg('angle',nm.angle,`<circle class=ix-dot cx=218 cy=140 r=6 /><circle class=ix-dot cx=218 cy=260 r=6 />`+hitC(218,140,11)+hitC(218,260,11),pill(10,40,nm.angle,'start',14),'M120 54 L212 134')}
      ${zg('cornea',nm.cornea,ductP(COR),pill(10,200,nm.cornea,'start',14),'M84 200 L182 200')}
      ${zg('sac',nm.sac,`<path class="ix-duct" d="M200 290 Q212 306 228 292" /><path class="ix-hit open" d="M200 290 Q212 306 228 292" />`,pill(240,352,nm.sac,'start',14),'M240 352 L216 304')}
      ${zg('lac',nm.lac,`<circle class=ix-dot cx=188 cy=304 r=6 />`+ductP(LAC),pill(10,300,nm.lac,'start',14),'M150 314 L172 330')}
      </svg>`}
  function earSVG(Z){const nm=NM(Z);
    const PIN='M44 112 C20 150 18 262 58 304 C80 326 104 304 98 272 C94 246 108 226 112 204 C116 170 104 118 74 106 C60 101 50 104 44 112Z';
    const CAN='M110 206 C150 200 200 196 246 200';
    const EUS='M318 254 C350 290 380 320 430 352';
    return `<svg class=ix-svg viewBox="0 0 600 400" role=group aria-label="Ear cross-section diagram">
      ${deco('M120 150 C200 140 240 120 300 120 L470 120 L470 300 L300 300 C240 300 200 260 120 260','fill:var(--surface2);stroke:var(--line-strong);stroke-width:1.5;opacity:.55')}
      ${zg('pinna',nm.pinna,orgP(PIN,'liv')+hitP(PIN),pill(20,64,nm.pinna,'start',14),'M60 78 L64 104')}
      ${zg('canal',nm.canal,`<path class=ix-duo d="${CAN}" /><path class="ix-hit open" d="${CAN}" />`,pill(120,330,nm.canal,'start',14),'M170 316 L176 212')}
      ${zg('tm',nm.tm,`<ellipse class="ix-org gb" cx=254 cy=200 rx=5 ry=34 />`+hitR(246,164,15,72),pill(200,92,nm.tm,'start',14),'M254 106 L254 164')}
      ${zg('middle',nm.middle,orgP('M268 156 h56 a10 10 0 0 1 10 10 v70 a10 10 0 0 1 -10 10 h-56Z','pan')+deco('M272 196 l16 -14 l14 12 l12 -8','fill:none;stroke:var(--line-strong);stroke-width:3;stroke-linecap:round')+hitR(268,156,66,90),pill(342,72,nm.middle,'start',14),'M360 86 L316 156')}
      ${zg('eus',nm.eus,ductP(EUS),pill(436,368,nm.eus,'end',14),'M380 354 L390 326')}
      ${zg('inner',nm.inner,`<circle class="ix-org liv" cx=404 cy=196 r=32 /><path d="M404 196 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -18 0 a16 16 0 1 1 30 0" style="fill:none;stroke:var(--c50);stroke-width:3" />`+hitC(404,196,34),pill(448,240,nm.inner,'start',14),'M448 240 L428 216')}
      <text x=446 y=380 font-size=12 style="fill:var(--faint)">to throat</text>
      </svg>`}
  function wave(y,amp,n,x0,x1){let d=`M${x0} ${y}`;const w=(x1-x0)/n;for(let i=0;i<n;i++){const a=i%2?amp:-amp;d+=` Q${x0+w*i+w/2} ${y+a} ${x0+w*(i+1)} ${y}`}return d}
  function skinSVG(Z){const nm=NM(Z),X0=20,X1=340;
    const band=(id,y0,y1,cls,extra,ly)=>zg(id,nm[id],`<rect class="ix-band ${cls}" x=${X0} y=${y0} width=${X1-X0} height=${y1-y0} />${extra||''}<rect class=ix-hit x=${X0} y=${y0} width=${X1-X0} height=${y1-y0} />`,pill(356,ly,nm[id],'start',14),`M${X1} ${ly} L${X1+14} ${ly}`);
    let cells='';for(let i=0;i<8;i++)cells+=`<ellipse class=ix-cell cx=${46+i*38} cy=${74+(i%2)*6} rx=15 ry=8 />`;
    for(let i=0;i<9;i++)cells+=`<rect class="ix-cell b" x=${28+i*35} y=100 width=26 height=13 rx=5 />`;
    let fat='';for(let r=0;r<2;r++)for(let i=0;i<8;i++)fat+=`<circle class=ix-fat cx=${44+i*38+(r%2)*18} cy=${316+r*34} r=16 />`;
    const sweat=`<path class=ix-sweat d="M70 118 C70 170 94 190 74 220 C60 244 92 250 80 270"/><circle class=ix-gl cx=78 cy=272 r=12 />`;
    return `<svg class=ix-svg viewBox="0 0 640 400" role=group aria-label="Skin cross-section diagram">
      ${band('corneum',30,52,'cor',`<path class=ix-flake d="${wave(30,5,10,X0,X1)}"/>`,30)}
      ${band('epi',52,116,'squ',cells,80)}
      ${band('dermis',116,296,'ret',sweat,214)}
      ${band('hypo',296,384,'hyp',fat,344)}
      ${zg('nerve',nm.nerve,`<path class=ix-nerve d="M180 128 L180 196 M181 150 q-10 4 -16 2 M181 164 q10 3 16 0"/>`+hitR(160,124,40,76),pill(356,172,nm.nerve,'start',14),'M200 160 L354 172')}
      ${zg('follicle',nm.follicle,`<path class=ix-hair d="M270 14 L270 212"/><ellipse class=ix-gl cx=270 cy=230 rx=13 ry=17 />`+hitR(258,10,24,240),pill(356,128,nm.follicle,'start',14),'M280 128 L354 128')}
      ${zg('seb',nm.seb,`<ellipse class=ix-gl cx=298 cy=150 rx=14 ry=10 style="fill:rgba(250,204,21,.55)" />`+hitC(298,150,15),pill(356,258,nm.seb,'start',14),'M308 158 L354 258')}
      </svg>`}
  function synSVG(Z){const nm=NM(Z);
    const PRE='M110 20 L490 20 L490 120 C490 160 460 172 420 172 L180 172 C140 172 110 160 110 120Z';
    const POST='M60 250 C200 238 400 238 540 250 L540 310 L60 310Z';
    let ves='';[[200,80],[232,64],[236,100],[204,118],[266,86]].forEach(([x,y])=>{ves+=`<circle cx=${x} cy=${y} r=14 class="ix-org liv" /><circle cx=${x-4} cy=${y-3} r=2.5 style="fill:var(--c50)" /><circle cx=${x+4} cy=${y+3} r=2.5 style="fill:var(--c50)" />`});
    let nt='';[[180,196],[220,214],[260,200],[330,210],[370,194],[450,204],[300,224]].forEach(([x,y])=>{nt+=`<circle cx=${x} cy=${y} r=3.5 style="fill:var(--c50);opacity:.8" />`});
    const rec=(id,x,c,lab,lx,ly,anc)=>zg(id,nm[id],`<path class="ix-org ${c}" d="M${x-16} 246 v-22 h10 v12 h12 v-12 h10 v22Z" />`+hitR(x-22,214,44,46),pill(lx,ly,lab,anc,14),`M${x} 262 L${x} ${ly-14}`);
    return `<svg class=ix-svg viewBox="0 0 600 400" role=group aria-label="Synapse diagram: nerve ending, cleft and receiving neuron">
      ${deco(PRE,'fill:var(--surface2);stroke:var(--line-strong);stroke-width:2')}
      ${deco(POST,'fill:var(--surface2);stroke:var(--line-strong);stroke-width:2')}
      <text x=480 y=40 text-anchor=end font-size=12 style="fill:var(--faint)">sending nerve ending</text>
      <text x=520 y=300 text-anchor=end font-size=12 style="fill:var(--faint)">receiving neuron</text>
      ${nt}
      ${zg('ves',nm.ves,ves+hitC(232,92,46),pill(10,150,nm.ves,'start',14),'M150 150 L196 120')}
      ${zg('mao',nm.mao,`<path class="ix-org gb" d="M370 70 l18 -10 l18 10 v20 l-18 10 l-18 -10Z" />`+hitC(388,80,24),pill(330,140,nm.mao,'start',14),'M380 128 L386 102')}
      ${zg('pump',nm.pump,`<path class="ix-org pan" d="M440 172 v-20 h8 v12 h12 v-12 h8 v20Z" /><path d="M454 196 C470 186 470 172 456 160" style="fill:none;stroke:var(--c21);stroke-width:2.5;stroke-dasharray:4 3" />`+hitR(432,146,44,56),pill(500,196,nm.pump,'end',14) ,'M486 182 L472 170')}
      ${rec('d2',150,'liv',nm.d2,40,344,'start')}
      ${rec('mu',300,'gb',nm.mu,210,380,'start')}
      ${rec('gaba',450,'pan',nm.gaba,590,344,'end')}
      </svg>`}
  function bodySVG(Z){const nm=NM(Z);
    const sil='M300 26 a40 40 0 1 1 -0.1 0Z M284 104 h32 v14 h-32Z M214 118 h172 a18 18 0 0 1 18 18 v190 a18 18 0 0 1 -18 18 h-172 a18 18 0 0 1 -18 -18 v-190 a18 18 0 0 1 18 -18Z';
    const org=(id,shape,hit,lab)=>zg(id,nm[id],shape+hit,lab[0],lab[1]);
    return `<svg class=ix-svg viewBox="0 0 600 420" role=group aria-label="Body map of drug adverse-effect sites">
      ${deco(sil,'fill:var(--surface2);stroke:var(--line-strong);stroke-width:2')}
      ${deco('M196 140 L150 300 M404 140 L450 300 M240 344 L236 410 M360 344 L364 410','fill:none;stroke:var(--line-strong);stroke-width:14;stroke-linecap:round;opacity:.35')}
      ${org('brain',`<path class="ix-org pan" d="M272 50 C272 30 328 30 328 50 C340 56 336 74 324 76 L276 76 C264 74 260 56 272 50Z" />`,hitR(262,30,76,48),[pill(440,40,nm.brain,'start',14),'M440 40 L336 52'])}
      ${org('gums',`<path class="ix-duct" d="M286 94 Q300 102 314 94" />`,hitR(280,84,40,18),[pill(440,96,nm.gums,'start',14),'M440 96 L318 94'])}
      ${org('heart',`<path class="ix-org liv" d="M278 150 c-10 -12 -30 0 -18 16 l18 18 l18 -18 c12 -16 -8 -28 -18 -16Z" />`,hitR(254,140,48,48),[pill(20,160,nm.heart,'start',14),'M124 160 L254 162'])}
      ${org('liver',`<path class="ix-org gb" d="M216 206 C220 188 290 186 296 204 C298 220 260 232 224 228 C214 226 212 216 216 206Z" />`,hitR(212,188,86,42),[pill(20,214,nm.liver,'start',14),'M110 214 L212 210'])}
      ${org('stomach',`<path class="ix-org liv" d="M318 196 C340 186 368 196 366 220 C364 240 336 244 322 232 C330 222 312 210 318 196Z" />`,hitR(310,186,58,58),[pill(440,200,nm.stomach,'start',14),'M440 200 L366 210'])}
      ${org('pancreas',`<path class="ix-org pan" d="M262 252 C280 244 320 244 346 250 C350 258 330 264 300 264 C276 264 258 262 262 252Z" />`,hitR(258,244,92,22),[pill(440,256,nm.pancreas,'start',14),'M440 256 L348 254'])}
      ${org('kidney',`<ellipse class="ix-org gb" cx=236 cy=298 rx=12 ry=20 /><ellipse class="ix-org gb" cx=364 cy=298 rx=12 ry=20 />`,hitR(222,276,28,44)+hitR(350,276,28,44),[pill(20,300,nm.kidney,'start',14),'M118 300 L222 300'])}
      </svg>`}
  const SVGS={eye:eyeSVG,ear:earSVG,skin:skinSVG,syn:synSVG,body:bodySVG};
  function hotInit(s){ST.g={qi:0,first:0,res:[],tried:{},done:false,ok:false};hotPaint()}
  function hotPaint(){const s=ST.set,g=ST.g,q=s.qs[g.qi],svg=(SVGS[s.svg]||skinSVG)(s.zones);
    const chips=s.zones.map(z=>`<button class="ix-zc" data-act=zonec data-z=${z[0]}>${esc2(z[1])}</button>`).join('');
    paint(`${head(s.title,s.intro)}${pctBar(g.qi/s.qs.length)}
     <div class=ix-hot><div class=ix-prompt><span class=ix-qn>Prompt ${g.qi+1} of ${s.qs.length}</span><p>${esc2(q.q)}</p><div id=ixfb class=ix-fb aria-live=polite></div></div>
      <div class=ix-diagram>${svg}</div><div class=ix-zlist>${chips}</div></div>`);
    Object.keys(g.tried).forEach(z=>markZone(z,'bad'))}
  function markZone(z,cls){document.querySelectorAll(`#ixroot [data-z="${z}"]`).forEach(e=>{e.classList.remove('bad','ok');e.classList.add(cls);if(e.classList.contains('ix-zc'))e.disabled=true})}
  function hotPick(z,el){const s=ST.set,g=ST.g;if(!g||g.ok)return;const q=s.qs[g.qi],name=(s.zones.find(a=>a[0]===z)||[])[1]||z;
    if(z===q.z){g.ok=true;const clean=!Object.keys(g.tried).length;if(clean)g.first++;g.res.push(clean);markZone(z,'ok');
      const last=g.qi===s.qs.length-1;const fb=document.getElementById('ixfb');
      fb.className='ix-fb ok';fb.innerHTML=`<b>${clean?'Correct.':'Got it.'}</b> ${esc2(q.why)}<div class=ix-cta><button class="btn primary" data-act=hnext>${last?'See results':'Next prompt'}</button></div>`;
      document.querySelectorAll('#ixroot .ix-z,#ixroot .ix-zc').forEach(e=>{if(!e.classList.contains('ok'))e.setAttribute('aria-disabled','true')})}
    else{if(g.tried[z])return;g.tried[z]=1;markZone(z,'bad');const fb=document.getElementById('ixfb');fb.className='ix-fb bad';fb.innerHTML=`<b>Not the ${esc2(name)}.</b> Reread the clue and try again; only a first-try tap scores.`}}
  function hotNext(){const s=ST.set,g=ST.g;if(g.qi<s.qs.length-1){g.qi++;g.ok=false;g.tried={};hotPaint();return}
    const n=s.qs.length;saveProg(s.id,g.first/n);award(g.first,n);
    paint(`${head(s.title)}${summaryHTML(g.first===n?'Every one on the first tap':'Diagram complete',g.first,n,`<ul class=ix-review>${s.qs.map((q,i)=>`<li class="${g.res[i]?'ok':'bad'}"><b>${esc2((s.zones.find(a=>a[0]===q.z)||[])[1])}</b><span>${esc2(q.why)}</span></li>`).join('')}</ul>`,'first-try taps')}`)}

  /* ================= 3. MATCH ================= */
  function matchInit(s){const n=s.pairs.length;ST.g={L:shuffle([...Array(n).keys()]),R:shuffle([...Array(n).keys()]),sel:null,paired:{},miss:{},streak:0,best:0,wrong:0,t0:Date.now(),secs:0,done:false};matchPaint();
    tick(()=>{const g=ST.g;if(!g||g.done)return;g.secs=Math.floor((Date.now()-g.t0)/1000);const el=document.getElementById('ixmt');if(el)el.textContent=fmtT(g.secs)},500)}
  const fmtT=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  function matchPaint(){const s=ST.set,g=ST.g,n=s.pairs.length,P=prog()[s.id]||{};const done=Object.keys(g.paired).length;
    const col=(side,arr)=>arr.map(pi=>{const pr=g.paired[pi],isSel=g.sel&&g.sel.side===side&&g.sel.pi===pi;
      return `<button class="ix-mi ${pr!==undefined?'paired p'+(pr%8):''} ${isSel?'sel':''}" data-act=mi data-side=${side} data-pi=${pi} ${pr!==undefined?'disabled':''}>${pr!==undefined?'<i>✓</i>':''}<span>${esc2(s.pairs[pi][side==='l'?0:1])}</span></button>`}).join('');
    paint(`${head(s.title,'Tap one item on each side to pair them. A wrong pairing resets your streak.')}
     <div class=ix-mhead><span class=ix-stat><small>Time</small><b id=ixmt>${fmtT(g.secs)}</b></span><span class=ix-stat><small>Streak</small><b id=ixms>${g.streak}</b></span><span class=ix-stat><small>Matched</small><b>${done}/${n}</b></span>${P.bestT?`<span class=ix-stat><small>Best time</small><b>${fmtT(P.bestT)}</b></span>`:''}</div>${pctBar(done/n)}
     <div class=ix-mcols><div class=ix-mcol aria-label="Terms">${col('l',g.L)}</div><div class=ix-mcol aria-label="Matches">${col('r',g.R)}</div></div>`)}
  function matchPick(t){const g=ST.g;if(!g||g.done)return;const side=t.dataset.side,pi=+t.dataset.pi;
    if(!g.sel||g.sel.side===side){g.sel=(g.sel&&g.sel.side===side&&g.sel.pi===pi)?null:{side,pi};return matchPaint()}
    const a=side==='r'?g.sel.pi:pi,b=side==='r'?pi:g.sel.pi,other=g.sel;
    if(a===b){g.paired[a]=Object.keys(g.paired).length;g.streak++;g.best=Math.max(g.best,g.streak);g.sel=null;matchPaint();
      if(Object.keys(g.paired).length===ST.set.pairs.length)matchEnd()}
    else{g.wrong++;g.streak=0;g.miss[a]=1;g.miss[b]=1;g.sel=null;matchPaint();
      if(!calm())document.querySelectorAll(`#ixroot [data-pi="${pi}"][data-side="${side}"],#ixroot [data-pi="${other.pi}"][data-side="${other.side}"]`).forEach(e=>{e.classList.add('shake','wrong');setTimeout(()=>e.classList.remove('shake','wrong'),500)});
      else document.querySelectorAll(`#ixroot [data-pi="${pi}"][data-side="${side}"],#ixroot [data-pi="${other.pi}"][data-side="${other.side}"]`).forEach(e=>{e.classList.add('wrong');setTimeout(()=>e.classList.remove('wrong'),700)})}}
  function matchEnd(){const s=ST.set,g=ST.g,n=s.pairs.length;g.done=true;g.secs=Math.floor((Date.now()-g.t0)/1000);const first=n-Object.keys(g.miss).filter(k=>g.paired[k]!==undefined).length;
    const P=prog()[s.id]||{},newBest=!P.bestT||g.secs<P.bestT;saveProg(s.id,first/n,{bestT:newBest?g.secs:P.bestT});award(first,n);
    setTimeout(()=>paint(`${head(s.title)}${summaryHTML(g.wrong===0?'Clean sweep':'All matched',first,n,
      `<div class=ix-mhead><span class=ix-stat><small>Time</small><b>${fmtT(g.secs)}</b></span><span class=ix-stat><small>Best streak</small><b>${g.best}</b></span><span class=ix-stat><small>Wrong pairings</small><b>${g.wrong}</b></span>${newBest?'<span class="ix-stat new"><small>Record</small><b>New best time</b></span>':''}</div>
       <ul class=ix-review>${s.pairs.map(p=>`<li class="${g.miss[s.pairs.indexOf(p)]?'bad':'ok'}"><b>${esc2(p[0])}</b><span>${esc2(p[1])}</span></li>`).join('')}</ul>`,'matched first try')}`),calm()?0:450)}

  /* ================= 4. FLOW (branching case) ================= */
  const VF={hr:['HR','/min'],bp:['BP','mmHg'],sp:['SpO2','%'],rr:['RR','/min'],t:['Temp','°F']};
  const clampV=v=>({hr:Math.max(30,Math.min(190,Math.round(v.hr))),sbp:Math.max(40,Math.min(220,Math.round(v.sbp))),dbp:Math.max(20,Math.min(130,Math.round(v.dbp))),sp:Math.max(60,Math.min(100,Math.round(v.sp))),rr:Math.max(6,Math.min(50,Math.round(v.rr))),t:Math.round(Math.max(93,Math.min(106,v.t))*10)/10});
  const flag=(k,v)=>{if(k==='hr')return v>120||v<45?'crit':(v>100||v<55?'warn':'');if(k==='bp')return v.s<90?'crit':v.s<100||v.s>160?'warn':'';if(k==='sp')return v<90?'crit':v<94?'warn':'';if(k==='rr')return v>28||v<8?'crit':(v>20?'warn':'');if(k==='t')return v>102||v<96?'crit':(v>100.4||v<97?'warn':'');return ''};
  function vitHTML(v,prev){const tiles=[['hr',v.hr,v.hr,'hr'],['bp',v.sbp+'/'+v.dbp,{s:v.sbp},'sbp'],['sp',v.sp,v.sp,'sp'],['rr',v.rr,v.rr,'rr'],['t',v.t.toFixed(1),v.t,'t']];
    return `<div class=ix-vits role=group aria-label="Vital signs">${tiles.map(([k,txt,fv,pk])=>{const ch=prev&&String(prev[pk])!==String(v[pk]);
      return `<div class="ix-vt ${flag(k,fv)} ${ch?'chg':''}"><small>${VF[k][0]}</small><b>${txt}</b><i>${VF[k][1]}</i></div>`}).join('')}</div>`}
  function enterNode(g,nd){if(nd.enter){g.v=clampV(Object.assign({},g.v,nd.enter));g.hist.push(g.v)}}
  function flowInit(s){let timed;try{timed=store.get('ixtimed',null)}catch(_){ }if(timed===null||timed===undefined)timed=!calm();
    ST.g={v:clampV(s.vit0),hist:[clampV(s.vit0)],node:s.nodes[0],ni:0,picks:[],timed,left:0,ans:null,prev:null};enterNode(ST.g,s.nodes[0]);flowPaint()}
  const SECS=40;
  function flowPaint(){clearTimers();const s=ST.set,g=ST.g,nd=g.node,n=s.nodes.length;
    const ans=g.ans;
    paint(`${head(s.title,esc2(s.intro),`<button class="btn ix-tg" data-act=timed aria-pressed=${g.timed}>⏱ Timed: ${g.timed?'on':'off'}</button>`)}${pctBar(g.ni/n)}
     ${vitHTML(g.v,g.prev)}
     <section class="ix-case"><span class=ix-qn>Decision ${g.ni+1} of ${n}</span><p class=ix-q>${esc2(nd.q)}</p>
      ${g.timed&&!ans?`<div class=ix-timer><em id=ixtb style="width:100%"></em><span id=ixtt>${SECS}s</span></div>`:''}
      <div class=ix-chs>${nd.ch.map((c,i)=>`<button class="ix-chc ${ans?(i===ans.i?'pick '+(c.sc===2?'ok':c.sc===1?'mid':'bad'):(c.sc===2?'best':'')):''}" data-act=fch data-i=${i} ${ans?'disabled':''}><span>${esc2(c.l)}</span></button>`).join('')}</div>
      ${ans?`<div class="ix-fb ${ans.c.sc===2?'ok':ans.c.sc===1?'mid':'bad'}" aria-live=polite><b>${ans.late?'Time ran out, so the passive option happened. ':''}${ans.c.sc===2?'Best choice.':ans.c.sc===1?'Partly right.':'Harmful or unsafe.'}</b> ${esc2(ans.c.fb)}${ans.c.sc<2?`<div class=ix-best-is><b>Best:</b> ${esc2(nd.ch.find(c=>c.sc===2).l)}</div>`:''}<div class=ix-cta><button class="btn primary" data-act=fnext>${ans.c.next?'Next decision':'See debrief'}</button></div></div>`:''}
     </section>`);
    if(g.timed&&!ans){g.left=SECS;const t0=Date.now();tick(()=>{const el=SECS-Math.floor((Date.now()-t0)/1000);const bar=document.getElementById('ixtb'),tx=document.getElementById('ixtt');
      if(bar)bar.style.width=Math.max(0,100*(SECS*1000-(Date.now()-t0))/(SECS*1000))+'%';if(tx)tx.textContent=Math.max(0,el)+'s';if(bar&&el<=10)bar.parentNode.classList.add('low');
      if(el<=0){clearTimers();flowChoose(nd.late,true)}},250)}}
  function flowChoose(i,late){const g=ST.g;if(g.ans)return;clearTimers();const c=g.node.ch[i];if(!c)return;g.prev=Object.assign({},g.v);
    const d=c.v||{};g.v=clampV({hr:g.v.hr+(d.hr||0),sbp:g.v.sbp+(d.sbp||0),dbp:g.v.dbp+(d.dbp||0),sp:g.v.sp+(d.sp||0),rr:g.v.rr+(d.rr||0),t:g.v.t+(d.t||0)});
    g.hist.push(g.v);g.picks.push({node:g.node,i,c,late:!!late});g.ans={i,c,late:!!late};flowPaint()}
  function flowNext(){const s=ST.set,g=ST.g,nx=g.ans&&g.ans.c.next;if(!nx)return flowEnd();g.node=s.nodes.find(x=>x.id===nx);g.ni++;g.ans=null;enterNode(g,g.node);g.prev=null;flowPaint()}
  function flowEnd(){clearTimers();const s=ST.set,g=ST.g,max=g.picks.length*2,sc=g.picks.reduce((a,p)=>a+p.c.sc,0);saveProg(s.id,max?sc/max:0);award(sc,max);
    const a=g.hist[0],b=g.v,row=(lab,x,y,u)=>`<tr><th>${lab}</th><td>${x}</td><td>${y}</td></tr>`;
    paint(`${head(s.title)}${summaryHTML(sc===max?'Ideal care path':sc>=max*.7?'Safe, with room to sharpen':'Review this case',sc,max,
     `<div class=ix-deb><div><h3>Your decisions</h3><ol class=ix-steps>${g.picks.map(p=>`<li class="${p.c.sc===2?'ok':p.c.sc===1?'mid':'bad'}"><b>${esc2(p.c.l)}</b>${p.c.sc<2?`<small>Best: ${esc2(p.node.ch.find(c=>c.sc===2).l)}</small>`:''}${p.late?'<small>Timer expired.</small>':''}</li>`).join('')}</ol></div>
      <div><h3>Vital signs</h3><table class=ix-vtab><tr><th></th><td>Start</td><td>End</td></tr>${row('HR',a.hr,b.hr)}${row('BP',a.sbp+'/'+a.dbp,b.sbp+'/'+b.dbp)}${row('SpO2',a.sp+'%',b.sp+'%')}${row('RR',a.rr,b.rr)}${row('Temp',a.t.toFixed(1)+' °F',b.t.toFixed(1)+' °F')}</table>
      <h3>Key points</h3><ul class=ix-take>${s.take.map(t=>`<li>${esc2(t)}</li>`).join('')}</ul></div></div>`,'points')}`)}

  /* nav injection (same pattern as addBurnSim; guarded for the check.js shim, which has no real DOM) */
  function addNav(){const rail=document.querySelector&&document.querySelector('nav.rail');if(!rail||typeof rail.querySelector!=='function'||rail.querySelector('button[data-v=interact]'))return;
    const b=document.createElement('button');b.title='Interactive';b.dataset.v='interact';b.setAttribute('onclick',"location.hash='interact'");
    b.innerHTML=`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="M9 11V6a2 2 0 0 1 4 0v5"/><path d="M13 10V9a2 2 0 0 1 4 0v3"/><path d="M17 11a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-4a2 2 0 0 1 3-2l2 2V11"/></svg><span>Interactive</span>`;
    const clin=[...rail.querySelectorAll('.sep')].find(s=>/clinical/i.test(s.textContent||''));if(clin)rail.insertBefore(b,clin);else rail.appendChild(b);
    const cur=((location.hash||'').slice(1)||'home').split('-')[0];b.setAttribute('aria-current',cur==='interact'?'page':'false')}
  if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addNav);else addNav()}
  return {view,after,test:{get ST(){return ST},get OR(){return OR}}}
})();
VIEWS.interact=a=>IXM.view(a);
VIEWS.interact.after=a=>IXM.after(a);
