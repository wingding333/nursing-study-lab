/* Sim Lab engine. Data files (mod_sim_ch50.js, mod_sim_ch51.js, mod_sim_ch21.js) call SIM.push({...}).
   Module schema: {id:'sim-b5', tp:'b5', title, region:'liver'|'lungs'|'brain'|'gut'|'skin'|'iv'|'meds', intro, steps:[...], check:[renderQ questions]}
   Step kinds (every choice/item carries a rationale):
     {kind:'sort', prompt, buckets:[..], items:[[text,bucketIndex,rationale],...]}
     {kind:'order', prompt, items:[[text,rationale],...]}            (data lists the CORRECT order; engine shuffles)
     {kind:'pick', prompt, scene:'html', options:[[text,1|0,rationale],...]}
     {kind:'vitals', prompt, mon:{who,dx,hr,bp,spo2,rr,t,alarm:[]}, options:[[text,1|0,rationale],...]}
     {kind:'calc', prompt, ans, tol, unit, steps:'<ol>…</ol>'}
   Check questions are pushed to XQ automatically (ids default to '<module id>-c1' …, tp defaults to the module tp). */
const SIM=[];
SIM.push=function(...ms){ms.forEach(m=>{if(!m||!m.id)return;(m.check||[]).forEach((q,k)=>{q.id=q.id||m.id+'-c'+(k+1);q.tp=q.tp||m.tp;
  if(typeof XQ!=='undefined'&&!XQ.some(x=>x.id===q.id))XQ.push(q)})});return Array.prototype.push.apply(this,ms)};
const SIMREG={brain:{c:'#8B5CF6',x:100,y:50},lungs:{c:'#0EA5E9',x:100,y:138},liver:{c:'#D97706',x:86,y:184},gut:{c:'#0D9488',x:112,y:230},
  skin:{c:'#DB2777',x:150,y:170},iv:{c:'#2563EB',x:46,y:186},meds:{c:'#7C3AED',x:166,y:52}};
const SIM_ORDER=['brain','lungs','liver','gut','iv','skin','meds'];
let SIMS=null;
const simDone=()=>store.get('simdone',{});
const simMods=()=>SIM.filter(m=>{const t=TOPIC(m.tp);return t&&inFilter(t)});
const simKey=m=>m.id.replace(/^sim-/,'');
const simPct=(a)=>a&&a[1]?Math.round(100*a[0]/a[1]):0;
const simRegName=r=>(typeof REGIONS!=='undefined'&&REGIONS[r])||r;
/* Difficulty levels (Lia 12/3: "SIM LAB is TOO TOUGH"). Persisted as n316e4:simLevel; default Guided.
   Only scaffolding, hints and scoring change; every module's content and rationales are identical at all levels.
   guided    = hints free; step 1 of a module partly done for you; pick/vitals/calc earn credit within 2 (calc 3) tries;
               sort/order keep your BEST attempt; a missed calc reveals the worked setup so you can retry with it.
   standard  = a hint button, but using it forfeits that step's credit (hint-placed items are not credited); first-try credit.
   challenge = no hints; first-try credit only (the original scoring). */
const SIMLV=['guided','standard','challenge'];
const SIMLVI={guided:['Guided','Free hints. Step 1 is partly done for you. A couple of tries still earn credit.'],
  standard:['Standard','Hints on request. A hint forfeits that step’s credit. First-try scoring.'],
  challenge:['Challenge','No hints. First-try scoring only.']};
const simLevel=()=>{const v=store.get('simLevel','guided');return SIMLV.includes(v)?v:'guided'};
function simSetLevel(v){if(!SIMLV.includes(v))return;store.set('simLevel',v);route()}
function simLevelBar(){const l=simLevel();
  return `<div class=sim-lv role=radiogroup aria-label="Sim lab difficulty">${SIMLV.map(k=>`<button type=button role=radio aria-checked="${k===l}" class="${k===l?'on':''}" onclick="simSetLevel('${k}')">${SIMLVI[k][0]}</button>`).join('')}<span class=sim-lvtx>${SIMLVI[l][1]}</span></div>`}
const SIMKIND={sort:'Sort',order:'Put in order',pick:'Bedside decision',vitals:'Monitor check',calc:'Calculate'};

function simBody(counts){
  const pins=SIM_ORDER.filter(r=>counts[r]).map(r=>{const p=SIMREG[r];
    return `<g class=simpin data-r="${r}" role=button tabindex=0 aria-label="${esc(simRegName(r))}: ${counts[r]} modules" onclick="simJump('${r}')" onkeydown="if(event.key==='Enter')simJump('${r}')">
    <circle class=halo cx=${p.x} cy=${p.y} r=17 fill="${p.c}"/><circle cx=${p.x} cy=${p.y} r=12 fill="${p.c}"/><text x=${p.x} y=${p.y+4.5} text-anchor=middle>${counts[r]}</text></g>`}).join('');
  return `<svg class=sim-body viewBox="0 0 200 400" aria-label="Body map of sim modules">
  <path d="M100 20c18 0 30 14 30 32s-12 34-30 34-30-16-30-34 12-32 30-32zM70 96h60c20 0 34 14 36 34l10 110c1 10-14 12-16 2l-12-86-4 120 14 110c2 12-18 14-20 2l-18-104-18 104c-2 12-22 10-20-2l14-110-4-120-12 86c-2 10-17 8-16-2l10-110c2-20 16-34 36-34z" fill="var(--surface3)"/>
  <path d="M100 100v150" stroke="var(--line-strong)" stroke-dasharray="3 5" fill=none />${pins}</svg>`}
function simJump(r){const el=document.getElementById('simst-'+r);if(!el)return;el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}

VIEWS.sim=(arg)=>{if(arg){const m=SIM.find(x=>x.id==='sim-'+arg||x.id===arg);if(m)return simRun(m)}
  const mods=simMods(),done=simDone();const counts={};mods.forEach(m=>counts[m.region]=(counts[m.region]||0)+1);
  const ck=mods.map(m=>done[m.id]&&done[m.id].ck).filter(Boolean);const cs=ck.reduce((a,b)=>a+b[0],0),cm=ck.reduce((a,b)=>a+b[1],0);
  const nDone=mods.filter(m=>done[m.id]).length;const chs=CH_ORDER.filter(c=>filter==='all'||filter===c);
  const key=chs.map(c=>{const ms=SIM.filter(m=>{const t=TOPIC(m.tp);return t&&t.ch===c});const d=ms.filter(m=>done[m.id]).length;
    return `<span class="simkey ${CH[c].cls}"><i></i>${esc(CH[c].name)} <b>${d}/${ms.length}</b>${ms.length&&d===ms.length?' <em class=simmedal title="Chapter complete">★</em>':''}</span>`}).join('');
  const stations=SIM_ORDER.filter(r=>counts[r]).map(r=>`<section class=simst id="simst-${r}" style="--rc:${SIMREG[r].c}"><h3><span class=rdot></span>${esc(simRegName(r))}<small>${counts[r]} module${counts[r]>1?'s':''}</small></h3>
    <div class=simgrid>${mods.filter(m=>m.region===r).map(m=>{const t=TOPIC(m.tp),d=done[m.id];
      return `<button class="simtile ${CH[t.ch].cls}${d?' done':''}" onclick="location.hash='sim-${simKey(m)}'"><span class=simtile-top><span class="pill ${CH[t.ch].cls}">Ch ${t.ch} · ${esc(label(t))}</span>${d?`<span class=simbadge>✓ ${d.best}%</span>`:'<span class=simnew>New</span>'}</span>
      <b>${esc(m.title)}</b><small>${m.steps.length} steps · ${(m.check||[]).length} check questions</small><span class=simkinds>${[...new Set(m.steps.map(s=>s.kind))].map(k=>`<i>${SIMKIND[k]||k}</i>`).join('')}</span></button>`}).join('')}</div></section>`).join('');
  return `<div class=sec-h><h2>Sim Lab</h2><p>One hands-on module per blueprint topic, placed where it acts on the body. Sort, sequence, read the monitor, decide, then answer 2–3 check questions.</p></div>
  ${simLevelBar()}
  <div class=sim-stats><div class=simstat><b>${nDone}/${mods.length}</b><small>modules complete</small><span class=simbar><i style="width:${mods.length?100*nDone/mods.length:0}%"></i></span></div>
   <div class=simstat><b>${cm?Math.round(100*cs/cm)+'%':'—'}</b><small>average check-question score</small></div>
   <div class="simstat simkeys"><small>Chapter color key</small><div>${key}</div></div></div>
  ${mods.length?`<div class=sim-lay><div class=sim-map><div class=sim-mapcard>${simBody(counts)}<p class=small>Tap a pin to jump to that region.</p></div></div><div class=sim-list>${stations}</div></div>`
   :`<div class=card><p>No sim modules for this chapter yet.</p></div>`}`};

/* ---------- RUN ---------- */
function simRun(m){const t=TOPIC(m.tp);if(!SIMS||SIMS.id!==m.id)SIMS={id:m.id,i:0,st:[],ck:[],qi:0};
  const ch=t?t.ch:'';const nx=simNext(m);
  return `<div class=sim-head><a href="#sim" class=small>← Sim Lab</a>${t?`<span class="pill ${CH[ch].cls}">${esc(CH[ch].name)} · ${esc(label(t))}</span>`:''}<span class=pill style="--rc:${(SIMREG[m.region]||{}).c}">${esc(simRegName(m.region))}</span></div>
  <h1 class=sim-title>${esc(m.title)}</h1><p class=sim-intro>${m.intro||''}</p>
  ${simLevelBar()}
  <div class=sim-prog><div class=sim-dots id=simdots></div><span id=simprogtx class=small></span></div>
  <div id=simstage></div>
  <div class=sim-foot><button class=btn onclick="simRestart()">Restart module</button>${nx?`<button class=btn onclick="SIMS=null;location.hash='sim-${simKey(nx)}'">Next module →</button>`:''}</div>`}
function simNext(m){const ms=simMods();const i=ms.indexOf(m);return i>=0?ms[i+1]:null}
VIEWS.sim.after=(arg)=>{if(!arg)return;const m=SIM.find(x=>x.id==='sim-'+arg||x.id===arg);if(m)simPaint(m)};
function simCur(){return SIM.find(x=>SIMS&&x.id===SIMS.id)}
function simRestart(){const m=simCur();SIMS=null;if(m){route()}}
function simPaintProg(m){const n=m.steps.length,c=(m.check||[]).length,tot=n+c+1;const pos=SIMS.i;
  const lab=i=>i<n?(SIMKIND[m.steps[i].kind]||'Step'):i<n+c?'Check '+(i-n+1):'Result';
  $('#simdots').innerHTML=Array.from({length:tot},(_,i)=>`<span class="sd${i<pos?' past':''}${i===pos?' cur':''}${i>=n&&i<n+c?' ck':''}${i===tot-1?' end':''}" title="${lab(i)}"></span>`).join('');
  $('#simprogtx').textContent=pos<n?`Step ${pos+1} of ${n} · ${lab(pos)}`:pos<n+c?`Check yourself ${pos-n+1} of ${c}`:'Result'}
function simPaint(m){if(!$('#simstage'))return;simPaintProg(m);const n=m.steps.length,c=(m.check||[]).length,h=$('#simstage');
  if(SIMS.i<n)return simStep(m,m.steps[SIMS.i],h);
  if(SIMS.i<n+c){const k=SIMS.i-n;h.innerHTML=`<div class=sim-ckh><b>Check yourself</b><span class=small>Question ${k+1} of ${c}</span></div><div id=simq></div><div class=sim-next id=simnext></div>`;
    renderQ(m.check[k],$('#simq'),{counter:`Check ${k+1}/${c}`,onDone:(s,mx)=>{SIMS.ck[k]=[s,mx];$('#simnext').innerHTML=`<button class="btn primary" onclick="simAdv()">${k+1<c?'Next question':'See result'} →</button>`}});return}
  simResult(m,h)}
function simAdv(){const m=simCur();if(!m)return;SIMS.i++;simPaint(m);const s=$('.sim-prog');if(s)s.scrollIntoView({behavior:'smooth',block:'start'})}
function simStepDone(ok,max,raise){const m=simCur();const i=SIMS.i;if(SIMS.st[i]==null){SIMS.st[i]=[ok,max];if(typeof Gx!=='undefined')Gx.award(ok,max,null)}else if(raise&&ok>SIMS.st[i][0])SIMS.st[i]=[ok,max];
  const nx=$('#simnext');if(nx)nx.innerHTML=`<button class="btn primary" onclick="simAdv()">${i+1<m.steps.length?'Next step':'Check yourself'} →</button>`}

function simStep(m,s,h){const k=s.kind;
  h.innerHTML=`<div class="card sim-step k-${k}"><div class=sim-kind><span>${SIMKIND[k]||k}</span><span class="sim-lvpill ${simLevel()}">${SIMLVI[simLevel()][0]}</span></div><div class=sim-prompt>${s.prompt}</div><div id=simbody></div><div id=simfb class=sim-fb></div><div class=sim-next id=simnext></div></div>`;
  const b=$('#simbody');
  if(k==='pick'||k==='vitals')simPick(s,b);else if(k==='sort')simSort(s,b);else if(k==='order')simOrder(s,b);else if(k==='calc')simCalc(s,b);
  else{b.innerHTML='<p>Unknown step.</p>';simStepDone(0,0)}}

/* pick / vitals: single best action; wrong choices explain and allow retry.
   Guided: first step starts with one wrong choice already ruled out; hint is free; two tries earn credit.
   Standard: hint rules out one wrong choice but forfeits the credit. Challenge: no hint, first try only. */
function simPick(s,b){const ord=shuffle(s.options.map((x,i)=>i));let tries=0,hints=0;const lv=simLevel(),out=new Set();
  const wrongs=()=>s.options.map((x,i)=>i).filter(i=>!s.options[i][1]&&!out.has(i));
  b.innerHTML=(s.kind==='vitals'&&s.mon&&typeof stripHTML==='function'?`<div class="bmon sim-mon"><div class=bmon-bar><span>● BEDSIDE MONITOR</span><span>illustrative</span></div><div class=bmon-strip>${stripHTML(s.mon)}</div></div>`:'')+
   (s.scene?`<div class=sim-scene>${s.scene}</div>`:'')+`<div class=sim-opts>${ord.map((i,j)=>`<button class=sim-opt data-i=${i}><span class=sim-l>${String.fromCharCode(65+j)}</span><span>${s.options[i][0]}</span></button>`).join('')}</div>`+
   (lv!=='challenge'?`<div class=sim-act><button class=btn id=simhint type=button>Hint: rule one choice out${lv==='standard'?' (forfeits this step’s credit)':''}</button></div>`:'');
  const rule=i=>{out.add(i);const btn=b.querySelector('.sim-opt[data-i="'+i+'"]');if(btn){btn.disabled=true;btn.classList.add('out')}
    $('#simfb').innerHTML=`<div class="sim-v hint"><b>Ruled out:</b> ${s.options[i][0]} — ${s.options[i][2]}</div>`;
    const h=$('#simhint');if(h&&wrongs().length<=1)h.disabled=true};
  if(lv==='guided'&&SIMS.i===0&&wrongs().length>1)rule(wrongs()[Math.floor(Math.random()*wrongs().length)]);
  const hb=$('#simhint');if(hb)hb.onclick=()=>{if(b.dataset.done||wrongs().length<=1)return;hints++;rule(wrongs()[Math.floor(Math.random()*wrongs().length)])};
  b.querySelectorAll('.sim-opt').forEach(btn=>btn.onclick=()=>{if(btn.disabled||b.dataset.done)return;const o=s.options[+btn.dataset.i];tries++;
    const fb=$('#simfb');
    if(o[1]){btn.classList.add('ok');b.dataset.done=1;b.querySelectorAll('.sim-opt').forEach(x=>x.disabled=true);if(hb)hb.disabled=true;
      fb.innerHTML=`<div class="sim-v ok"><b>Correct${tries>1?' (after '+tries+' tries)':''}.</b> ${o[2]}</div>`+
       `<details class=sim-why><summary>Why the other choices are wrong</summary>${s.options.filter(x=>!x[1]).map(x=>`<p><b>${x[0]}</b> — ${x[2]}</p>`).join('')}</details>`;
      simStepDone((lv==='guided'?tries<=2:tries===1&&!hints)?1:0,1)}
    else{btn.classList.add('no');btn.disabled=true;fb.innerHTML=`<div class="sim-v no"><b>Not the best action.</b> ${o[2]} <span class=sim-retry>Try another choice.</span></div>`}})}

/* Keyboard focus survives re-renders: each paint() replaces the step markup, which drops focus to <body>.
   simFocus(b,had,sels) refocuses the first selector that still matches (the moved item first, then fallbacks),
   but only when focus was inside the step before the repaint (mouse users are not yanked around). */
function simFocus(b,had,sels){if(!had)return;for(const q of sels){const el=q&&b.querySelector(q);if(el&&!el.disabled){el.focus({preventScroll:false});return}}}
const simHad=b=>{const a=document.activeElement;return !!a&&(b.contains(a)||a===document.body)};

/* sort: tap an item, then tap a bucket. Keyboard: Enter/Space selects an item and places it in a focused box;
   arrow keys move a placed item to the previous/next box. Focus follows the moved item. */
function simSort(s,b){const lv=simLevel();const st={sel:null,where:{},checked:false,first:null,locked:new Set(),hinted:new Set(),note:''};const ord=shuffle(s.items.map((x,i)=>i));
  if(lv==='guided'&&SIMS.i===0&&ord.length>1){const i=ord[0];st.where[i]=s.items[i][1];st.locked.add(i);st.note=`<div class="sim-v hint"><b>Started for you:</b> ${s.items[i][0]} → ${s.buckets[s.items[i][1]]}. ${s.items[i][2]}</div>`}
  let fo=[];
  const paint=()=>{const had=simHad(b),want=fo;fo=[];const chip=i=>{const w=st.where[i];const cls=st.checked&&w!=null?(s.items[i][1]===w?' ok':' no'):'';
      return `<button class="sim-chip${st.sel===i?' sel':''}${cls}${st.locked.has(i)?' lock':''}" data-i=${i} aria-pressed=${st.sel===i}>${s.items[i][0]}</button>`};
    const tray=ord.filter(i=>st.where[i]==null);
    b.innerHTML=`<div class=sim-tray>${tray.length?tray.map(chip).join(''):'<span class=small>All items placed.</span>'}</div>
    <p class="small sim-hint">${st.sel!=null?'Now tap a box to place it.':'Tap an item, then tap the box it belongs in. Tap a placed item to move it. Keyboard: arrow keys move a placed item between boxes.'}</p>
    <div class=sim-buckets style="--n:${Math.min(s.buckets.length,3)}">${s.buckets.map((bk,bi)=>`<div class=sim-bucket data-b=${bi} role=button tabindex=0><div class=sim-bh>${bk}</div><div class=sim-bin>${ord.filter(i=>st.where[i]===bi).map(chip).join('')}</div></div>`).join('')}</div>
    <div class=sim-act><button class="btn primary" id=simchk ${tray.length?'disabled':''}>Check</button>${st.checked&&ord.some(i=>s.items[i][1]!==st.where[i])?'<button class=btn id=simfix>Move the wrong ones back</button>':''}${lv!=='challenge'&&ord.some(i=>s.items[i][1]!==st.where[i])?`<button class=btn id=simhint type=button>Hint: place one for me${lv==='standard'?' (forfeits its credit)':''}</button>`:''}</div>`;
    b.querySelectorAll('.sim-chip').forEach(c=>c.onclick=e=>{e.stopPropagation();const i=+c.dataset.i;const z=c.closest('.sim-bucket');if(st.locked.has(i))return;
      if(z&&st.sel!=null&&st.sel!==i){const m=st.sel;st.where[m]=+z.dataset.b;st.sel=null;st.checked=false;fo=[`.sim-chip[data-i="${m}"]`];paint();return}
      if(st.checked&&s.items[i][1]===st.where[i])return;st.sel=st.sel===i?null:i;fo=[`.sim-chip[data-i="${i}"]`];paint()});
    b.querySelectorAll('.sim-bucket .sim-chip').forEach(c=>c.onkeydown=e=>{const i=+c.dataset.i,nb=s.buckets.length;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
      if(!d||nb<2||st.locked.has(i)||st.where[i]==null||(st.checked&&s.items[i][1]===st.where[i]))return;e.preventDefault();
      st.where[i]=(st.where[i]+d+nb)%nb;st.sel=null;st.checked=false;fo=[`.sim-chip[data-i="${i}"]`];paint()});
    b.querySelectorAll('.sim-bucket').forEach(z=>{const go=()=>{if(st.sel==null)return;const m=st.sel;st.where[m]=+z.dataset.b;st.sel=null;st.checked=false;fo=[`.sim-chip[data-i="${m}"]`];paint()};z.onclick=go;z.onkeydown=e=>{if(e.target===z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go()}}});
    const hb=$('#simhint');if(hb)hb.onclick=()=>{const miss=ord.filter(i=>s.items[i][1]!==st.where[i]);if(!miss.length)return;const i=miss[Math.floor(Math.random()*miss.length)];
      st.where[i]=s.items[i][1];st.locked.add(i);st.hinted.add(i);st.sel=null;st.checked=false;fo=['#simhint','.sim-tray .sim-chip','#simchk'];paint();$('#simfb').innerHTML=`<div class="sim-v hint"><b>Hint:</b> ${s.items[i][0]} → ${s.buckets[s.items[i][1]]}. ${s.items[i][2]}</div>`};
    if(st.note&&!st.checked&&!$('#simfb').innerHTML)$('#simfb').innerHTML=st.note;
    const ck=$('#simchk');if(ck)ck.onclick=()=>{st.checked=true;const right=ord.filter(i=>s.items[i][1]===st.where[i]).length;
      const credit=lv==='standard'?Math.max(0,right-st.hinted.size):right;
      if(lv==='guided'){st.first=Math.max(st.first||0,credit);simStepDone(st.first,ord.length,true)}else if(st.first==null){st.first=credit;simStepDone(credit,ord.length)}
      $('#simfb').innerHTML=`<div class="sim-v ${right===ord.length?'ok':'no'}"><b>${right} of ${ord.length} placed correctly${right===ord.length&&right>credit?' now':''}.</b>${right<ord.length?' Wrong items are marked red; read why below, then move them back and retry.':''}</div>
      <div class=sim-rats>${s.items.map((it,i)=>{const ok=it[1]===st.where[i];return `<div class="sim-rat ${ok?'ok':'no'}"><span>${ok?'✓':'✗'}</span><div><b>${it[0]}</b> → ${s.buckets[it[1]]}. ${it[2]}</div></div>`}).join('')}</div>`;fo=['#simfix','#simchk'];paint()};
    const fx=$('#simfix');if(fx)fx.onclick=()=>{ord.forEach(i=>{if(s.items[i][1]!==st.where[i])delete st.where[i]});st.checked=false;fo=['.sim-tray .sim-chip','#simchk'];paint()};
    simFocus(b,had,want)};
  paint()}

/* order: tap items to build the sequence. Keyboard: arrow keys on a placed item swap it with the slot above/below
   (locked slots stay put). Focus follows the moved item; after placing from the tray it moves to the next tray item. */
function simOrder(s,b){const lv=simLevel();const n=s.items.length;let ord=shuffle(s.items.map((x,i)=>i));if(n>1&&ord.every((x,i)=>x===i))ord=ord.slice(1).concat(ord[0]);
  const st={seq:[],checked:false,first:null,lock:0,hinted:new Set()};
  if(lv==='guided'&&SIMS.i===0&&n>1){st.seq=[0];st.lock=1}
  let fo=[];
  const paint=()=>{const had=simHad(b),want=fo;fo=[];const pool=ord.filter(i=>!st.seq.includes(i));
    b.innerHTML=`<div class=sim-seq>${Array.from({length:n},(_,k)=>{const i=st.seq[k];const cls=st.checked&&i!=null?(i===k?' ok':' no'):'';
      return `<div class="sim-slot${i!=null?' full':''}${cls}"><span class=sim-num>${k+1}</span>${i!=null?`<button class="sim-chip${k<st.lock?' lock':''}" data-q=${k}>${s.items[i][0]}</button>`:'<span class=small>tap an item below</span>'}</div>`}).join('')}</div>
    <div class=sim-tray>${pool.map(i=>`<button class=sim-chip data-i=${i}>${s.items[i][0]}</button>`).join('')||'<span class=small>All items placed.</span>'}</div>
    <div class=sim-act><button class="btn primary" id=simchk ${pool.length?'disabled':''}>Check order</button>${st.checked&&st.seq.some((i,k)=>i!==k)?'<button class=btn id=simfix>Clear wrong positions</button>':''}${st.seq.length>st.lock&&!st.checked?'<button class=btn id=simclr>Clear</button>':''}${lv!=='challenge'&&st.seq.length<n?`<button class=btn id=simhint type=button>Hint: place the next one${lv==='standard'?' (forfeits its credit)':''}</button>`:''}</div>`;
    b.querySelectorAll('.sim-tray .sim-chip').forEach((c,j)=>c.onclick=()=>{const i=+c.dataset.i;st.seq.push(i);st.checked=false;const rest=pool.filter(x=>x!==i);
      fo=[rest.length?`.sim-tray .sim-chip[data-i="${rest[Math.min(j,rest.length-1)]}"]`:'',`.sim-seq .sim-chip[data-q="${st.seq.length-1}"]`,'#simchk'];paint()});
    b.querySelectorAll('.sim-seq .sim-chip').forEach(c=>{c.onclick=()=>{const k=+c.dataset.q;if(k<st.lock)return;if(st.checked&&st.seq[k]===k)return;const i=st.seq[k];st.seq.splice(k,1);st.checked=false;
      fo=[`.sim-tray .sim-chip[data-i="${i}"]`];paint()};
      c.onkeydown=e=>{const k=+c.dataset.q;const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;const t=k+d;
        if(k<st.lock||t<st.lock||t>=st.seq.length){e.preventDefault();return}e.preventDefault();
        [st.seq[k],st.seq[t]]=[st.seq[t],st.seq[k]];st.checked=false;fo=[`.sim-seq .sim-chip[data-q="${t}"]`];paint()}});
    const cl=$('#simclr');if(cl)cl.onclick=()=>{st.seq=st.seq.slice(0,st.lock);fo=['.sim-tray .sim-chip'];paint()};
    const hb=$('#simhint');if(hb)hb.onclick=()=>{let p=0;while(p<st.seq.length&&st.seq[p]===p)p++;st.seq=st.seq.slice(0,p);const nx=st.seq.length;if(nx>=n)return;st.seq.push(nx);st.lock=st.seq.length;st.hinted.add(nx);st.checked=false;fo=['#simhint','.sim-tray .sim-chip','#simchk'];paint();
      $('#simfb').innerHTML=`<div class="sim-v hint"><b>Hint:</b> step ${nx+1} is <b>${s.items[nx][0]}</b>. ${s.items[nx][1]}</div>`};
    if(lv==='guided'&&SIMS.i===0&&st.lock===1&&!st.checked&&!$('#simfb').innerHTML)$('#simfb').innerHTML=`<div class="sim-v hint"><b>Started for you:</b> step 1 is <b>${s.items[0][0]}</b>. ${s.items[0][1]}</div>`;
    const ck=$('#simchk');if(ck)ck.onclick=()=>{st.checked=true;const right=st.seq.filter((i,k)=>i===k).length;
      const credit=lv==='standard'?Math.max(0,right-st.hinted.size):right;
      if(lv==='guided'){st.first=Math.max(st.first||0,credit);simStepDone(st.first,n,true)}else if(st.first==null){st.first=credit;simStepDone(credit,n)}
      $('#simfb').innerHTML=`<div class="sim-v ${right===n?'ok':'no'}"><b>${right} of ${n} in the correct position.</b>${right<n?' Correct order and reasons below.':''}</div>
      <ol class=sim-rats>${s.items.map((it,k)=>`<li class="sim-rat ${st.seq[k]===k?'ok':'no'}"><div><b>${it[0]}</b> — ${it[1]}</div></li>`).join('')}</ol>`;fo=['#simfix','#simchk'];paint()};
    const fx=$('#simfix');if(fx)fx.onclick=()=>{let keep=[];for(let k=0;k<st.seq.length;k++){if(st.seq[k]===k)keep.push(k);else break}st.seq=keep;st.checked=false;fo=['.sim-tray .sim-chip','#simchk'];paint()};
    simFocus(b,had,want)};
  paint()}

/* calc. Guided: 3 tries, a miss reveals the worked setup, any correct try earns credit.
   Standard: 2 tries; the setup button forfeits credit. Challenge: 2 tries, first-try credit. */
function simCalc(s,b){const lv=simLevel(),maxT=lv==='guided'?3:2;let tries=0,done=false,hinted=false;
  b.innerHTML=`<div class=numrow><input class="numin sim-in" type=text inputmode=decimal placeholder="Your answer" aria-label="Your answer"><span class=numu>${s.unit||''}</span><button class="btn primary" id=simchk>Check</button></div>${lv!=='challenge'?`<div class=sim-act><button class=btn id=simhint type=button>Show the worked setup${lv==='standard'?' (forfeits this step’s credit)':''}</button></div>`:''}<div id=simsteps></div>`;
  const inp=b.querySelector('.sim-in');const reveal=()=>{$('#simsteps').innerHTML=`<div class=steps>${s.steps||''}</div>`};
  const check=()=>{if(done)return;const v=parseFloat(inp.value.replace(/,/g,''));if(isNaN(v)){$('#simfb').innerHTML='<p class=warnmsg>Enter a number.</p>';return}tries++;
    const ok=Math.abs(v-s.ans)<=(s.tol||0);
    if(ok||tries>=maxT){done=true;inp.disabled=true;$('#simchk').disabled=true;const hb=$('#simhint');if(hb)hb.disabled=true;
      $('#simfb').innerHTML=`<div class="sim-v ${ok?'ok':'no'}"><b>${ok?'Correct':'Not quite'}:</b> the answer is <b>${s.ans.toLocaleString()} ${s.unit||''}</b>.</div>`;reveal();simStepDone(ok&&(lv==='guided'||(tries===1&&!hinted))?1:0,1)}
    else{$('#simfb').innerHTML=`<div class="sim-v no"><b>Not quite.</b> Recheck your setup and units, then try ${lv==='guided'?'again':'once more'}.${lv==='guided'?' The worked setup is shown below.':''}</div>`;if(lv==='guided')reveal()}};
  $('#simchk').onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()};
  const hb=$('#simhint');if(hb)hb.onclick=()=>{hinted=true;reveal()}}

/* result */
function simResult(m,h){const st=SIMS.st.filter(Boolean),ss=st.reduce((a,b)=>a+b[0],0),sm=st.reduce((a,b)=>a+b[1],0);
  const ck=SIMS.ck.filter(Boolean),cs=ck.reduce((a,b)=>a+b[0],0),cm=ck.reduce((a,b)=>a+b[1],0);
  const pct=Math.round(100*(ss+cs)/Math.max(1,sm+cm));const all=simDone();const prev=all[m.id];
  const best=Math.max(pct,prev?prev.best:0);all[m.id]={st:[ss,sm],ck:[cs,cm],best,n:(prev?prev.n:0)+1,at:Date.now()};store.set('simdone',all);
  const nx=simNext(m);const t=TOPIC(m.tp);
  h.innerHTML=`<div class="card sim-res"><div class=sim-medal aria-hidden=true>${pct>=80?'★':'✓'}</div><h2>Module complete</h2>
   <p class=small>${esc(m.title)}${t?' · '+esc(CH[t.ch].name):''}</p>
   <div class=sim-resrow><div><b>${ss}/${sm}</b><small>step points on first try</small></div><div><b>${cs}/${cm}</b><small>check questions</small></div><div><b>${pct}%</b><small>this run · best ${best}%</small></div></div>
   <p class=small>Level: <b>${SIMLVI[simLevel()][0]}</b>${simLevel()==='guided'?'. Guided scoring is forgiving (retries count, sort and order keep your best attempt). Try Standard when this feels easy.':''}</p>
   <p class=small>${pct>=80?'Solid. Move on to the next module.':pct>=60?'Close. Reread the rationales you missed, then redo this module.':'Review this topic in the guide, then redo the module.'}</p>
   <div class=sim-resbtns><button class=btn onclick="simRestart()">Redo module</button>${t?`<button class=btn onclick="location.hash='topic-${t.id}'">Open guide topic</button>`:''}${nx?`<button class="btn primary" onclick="SIMS=null;location.hash='sim-${simKey(nx)}'">Next module →</button>`:`<button class="btn primary" onclick="SIMS=null;location.hash='sim'">Back to Sim Lab</button>`}</div></div>`}
