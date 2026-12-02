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
function simStepDone(ok,max){const m=simCur();const i=SIMS.i;if(SIMS.st[i]==null){SIMS.st[i]=[ok,max];if(typeof Gx!=='undefined')Gx.award(ok,max,null)}
  const nx=$('#simnext');if(nx)nx.innerHTML=`<button class="btn primary" onclick="simAdv()">${i+1<m.steps.length?'Next step':'Check yourself'} →</button>`}

function simStep(m,s,h){const k=s.kind;
  h.innerHTML=`<div class="card sim-step k-${k}"><div class=sim-kind><span>${SIMKIND[k]||k}</span></div><div class=sim-prompt>${s.prompt}</div><div id=simbody></div><div id=simfb class=sim-fb></div><div class=sim-next id=simnext></div></div>`;
  const b=$('#simbody');
  if(k==='pick'||k==='vitals')simPick(s,b);else if(k==='sort')simSort(s,b);else if(k==='order')simOrder(s,b);else if(k==='calc')simCalc(s,b);
  else{b.innerHTML='<p>Unknown step.</p>';simStepDone(0,0)}}

/* pick / vitals: single best action; wrong choices explain and allow retry */
function simPick(s,b){const ord=shuffle(s.options.map((x,i)=>i));let tries=0;
  b.innerHTML=(s.kind==='vitals'&&s.mon&&typeof stripHTML==='function'?`<div class="bmon sim-mon"><div class=bmon-bar><span>● BEDSIDE MONITOR</span><span>illustrative</span></div><div class=bmon-strip>${stripHTML(s.mon)}</div></div>`:'')+
   (s.scene?`<div class=sim-scene>${s.scene}</div>`:'')+`<div class=sim-opts>${ord.map((i,j)=>`<button class=sim-opt data-i=${i}><span class=sim-l>${String.fromCharCode(65+j)}</span><span>${s.options[i][0]}</span></button>`).join('')}</div>`;
  b.querySelectorAll('.sim-opt').forEach(btn=>btn.onclick=()=>{if(btn.disabled||b.dataset.done)return;const o=s.options[+btn.dataset.i];tries++;
    const fb=$('#simfb');
    if(o[1]){btn.classList.add('ok');b.dataset.done=1;b.querySelectorAll('.sim-opt').forEach(x=>x.disabled=true);
      fb.innerHTML=`<div class="sim-v ok"><b>Correct${tries>1?' (after '+tries+' tries)':''}.</b> ${o[2]}</div>`+
       `<details class=sim-why><summary>Why the other choices are wrong</summary>${s.options.filter(x=>!x[1]).map(x=>`<p><b>${x[0]}</b> — ${x[2]}</p>`).join('')}</details>`;
      simStepDone(tries===1?1:0,1)}
    else{btn.classList.add('no');btn.disabled=true;fb.innerHTML=`<div class="sim-v no"><b>Not the best action.</b> ${o[2]} <span class=sim-retry>Try another choice.</span></div>`}})}

/* sort: tap an item, then tap a bucket */
function simSort(s,b){const st={sel:null,where:{},checked:false,first:null};const ord=shuffle(s.items.map((x,i)=>i));
  const paint=()=>{const chip=i=>{const w=st.where[i];const cls=st.checked&&w!=null?(s.items[i][1]===w?' ok':' no'):'';
      return `<button class="sim-chip${st.sel===i?' sel':''}${cls}" data-i=${i} aria-pressed=${st.sel===i}>${s.items[i][0]}</button>`};
    const tray=ord.filter(i=>st.where[i]==null);
    b.innerHTML=`<div class=sim-tray>${tray.length?tray.map(chip).join(''):'<span class=small>All items placed.</span>'}</div>
    <p class="small sim-hint">${st.sel!=null?'Now tap a box to place it.':'Tap an item, then tap the box it belongs in. Tap a placed item to move it.'}</p>
    <div class=sim-buckets style="--n:${Math.min(s.buckets.length,3)}">${s.buckets.map((bk,bi)=>`<div class=sim-bucket data-b=${bi} role=button tabindex=0><div class=sim-bh>${bk}</div><div class=sim-bin>${ord.filter(i=>st.where[i]===bi).map(chip).join('')}</div></div>`).join('')}</div>
    <div class=sim-act><button class="btn primary" id=simchk ${tray.length?'disabled':''}>Check</button>${st.checked&&ord.some(i=>s.items[i][1]!==st.where[i])?'<button class=btn id=simfix>Move the wrong ones back</button>':''}</div>`;
    b.querySelectorAll('.sim-chip').forEach(c=>c.onclick=e=>{e.stopPropagation();const i=+c.dataset.i;const z=c.closest('.sim-bucket');
      if(z&&st.sel!=null&&st.sel!==i){st.where[st.sel]=+z.dataset.b;st.sel=null;st.checked=false;paint();return}
      if(st.checked&&s.items[i][1]===st.where[i])return;st.sel=st.sel===i?null:i;paint()});
    b.querySelectorAll('.sim-bucket').forEach(z=>{const go=()=>{if(st.sel==null)return;st.where[st.sel]=+z.dataset.b;st.sel=null;st.checked=false;paint()};z.onclick=go;z.onkeydown=e=>{if(e.key==='Enter')go()}});
    const ck=$('#simchk');if(ck)ck.onclick=()=>{st.checked=true;const right=ord.filter(i=>s.items[i][1]===st.where[i]).length;if(st.first==null){st.first=right;simStepDone(right,ord.length)}
      $('#simfb').innerHTML=`<div class="sim-v ${right===ord.length?'ok':'no'}"><b>${right} of ${ord.length} placed correctly${st.first!=null&&right===ord.length&&st.first<ord.length?' now':''}.</b>${right<ord.length?' Wrong items are marked red; read why below, then move them back and retry.':''}</div>
      <div class=sim-rats>${s.items.map((it,i)=>{const ok=it[1]===st.where[i];return `<div class="sim-rat ${ok?'ok':'no'}"><span>${ok?'✓':'✗'}</span><div><b>${it[0]}</b> → ${s.buckets[it[1]]}. ${it[2]}</div></div>`}).join('')}</div>`;paint()};
    const fx=$('#simfix');if(fx)fx.onclick=()=>{ord.forEach(i=>{if(s.items[i][1]!==st.where[i])delete st.where[i]});st.checked=false;paint()}};
  paint()}

/* order: tap items to build the sequence */
function simOrder(s,b){const n=s.items.length;let ord=shuffle(s.items.map((x,i)=>i));if(n>1&&ord.every((x,i)=>x===i))ord=ord.slice(1).concat(ord[0]);
  const st={seq:[],checked:false,first:null};
  const paint=()=>{const pool=ord.filter(i=>!st.seq.includes(i));
    b.innerHTML=`<div class=sim-seq>${Array.from({length:n},(_,k)=>{const i=st.seq[k];const cls=st.checked&&i!=null?(i===k?' ok':' no'):'';
      return `<div class="sim-slot${i!=null?' full':''}${cls}"><span class=sim-num>${k+1}</span>${i!=null?`<button class=sim-chip data-q=${k}>${s.items[i][0]}</button>`:'<span class=small>tap an item below</span>'}</div>`}).join('')}</div>
    <div class=sim-tray>${pool.map(i=>`<button class=sim-chip data-i=${i}>${s.items[i][0]}</button>`).join('')||'<span class=small>All items placed.</span>'}</div>
    <div class=sim-act><button class="btn primary" id=simchk ${pool.length?'disabled':''}>Check order</button>${st.checked&&st.seq.some((i,k)=>i!==k)?'<button class=btn id=simfix>Clear wrong positions</button>':''}${st.seq.length&&!st.checked?'<button class=btn id=simclr>Clear</button>':''}</div>`;
    b.querySelectorAll('.sim-tray .sim-chip').forEach(c=>c.onclick=()=>{st.seq.push(+c.dataset.i);st.checked=false;paint()});
    b.querySelectorAll('.sim-seq .sim-chip').forEach(c=>c.onclick=()=>{const k=+c.dataset.q;if(st.checked&&st.seq[k]===k)return;st.seq.splice(k,1);st.checked=false;paint()});
    const cl=$('#simclr');if(cl)cl.onclick=()=>{st.seq=[];paint()};
    const ck=$('#simchk');if(ck)ck.onclick=()=>{st.checked=true;const right=st.seq.filter((i,k)=>i===k).length;if(st.first==null){st.first=right;simStepDone(right,n)}
      $('#simfb').innerHTML=`<div class="sim-v ${right===n?'ok':'no'}"><b>${right} of ${n} in the correct position.</b>${right<n?' Correct order and reasons below.':''}</div>
      <ol class=sim-rats>${s.items.map((it,k)=>`<li class="sim-rat ${st.seq[k]===k?'ok':'no'}"><div><b>${it[0]}</b> — ${it[1]}</div></li>`).join('')}</ol>`;paint()};
    const fx=$('#simfix');if(fx)fx.onclick=()=>{let keep=[];for(let k=0;k<st.seq.length;k++){if(st.seq[k]===k)keep.push(k);else break}st.seq=keep;st.checked=false;paint()}};
  paint()}

/* calc */
function simCalc(s,b){let tries=0,done=false;
  b.innerHTML=`<div class=numrow><input class="numin sim-in" type=text inputmode=decimal placeholder="Your answer" aria-label="Your answer"><span class=numu>${s.unit||''}</span><button class="btn primary" id=simchk>Check</button></div><div id=simsteps></div>`;
  const inp=b.querySelector('.sim-in');
  const check=()=>{if(done)return;const v=parseFloat(inp.value.replace(/,/g,''));if(isNaN(v)){$('#simfb').innerHTML='<p class=warnmsg>Enter a number.</p>';return}tries++;
    const ok=Math.abs(v-s.ans)<=(s.tol||0);
    if(ok||tries>=2){done=true;inp.disabled=true;$('#simchk').disabled=true;
      $('#simfb').innerHTML=`<div class="sim-v ${ok?'ok':'no'}"><b>${ok?'Correct':'Not quite'}:</b> the answer is <b>${s.ans.toLocaleString()} ${s.unit||''}</b>.</div>`;$('#simsteps').innerHTML=`<div class=steps>${s.steps||''}</div>`;simStepDone(ok&&tries===1?1:0,1)}
    else $('#simfb').innerHTML=`<div class="sim-v no"><b>Not quite.</b> Recheck your setup and units, then try once more.</div>`};
  $('#simchk').onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()}}

/* result */
function simResult(m,h){const st=SIMS.st.filter(Boolean),ss=st.reduce((a,b)=>a+b[0],0),sm=st.reduce((a,b)=>a+b[1],0);
  const ck=SIMS.ck.filter(Boolean),cs=ck.reduce((a,b)=>a+b[0],0),cm=ck.reduce((a,b)=>a+b[1],0);
  const pct=Math.round(100*(ss+cs)/Math.max(1,sm+cm));const all=simDone();const prev=all[m.id];
  const best=Math.max(pct,prev?prev.best:0);all[m.id]={st:[ss,sm],ck:[cs,cm],best,n:(prev?prev.n:0)+1,at:Date.now()};store.set('simdone',all);
  const nx=simNext(m);const t=TOPIC(m.tp);
  h.innerHTML=`<div class="card sim-res"><div class=sim-medal aria-hidden=true>${pct>=80?'★':'✓'}</div><h2>Module complete</h2>
   <p class=small>${esc(m.title)}${t?' · '+esc(CH[t.ch].name):''}</p>
   <div class=sim-resrow><div><b>${ss}/${sm}</b><small>step points on first try</small></div><div><b>${cs}/${cm}</b><small>check questions</small></div><div><b>${pct}%</b><small>this run · best ${best}%</small></div></div>
   <p class=small>${pct>=80?'Solid. Move on to the next module.':pct>=60?'Close. Reread the rationales you missed, then redo this module.':'Review this topic in the guide, then redo the module.'}</p>
   <div class=sim-resbtns><button class=btn onclick="simRestart()">Redo module</button>${t?`<button class=btn onclick="location.hash='topic-${t.id}'">Open guide topic</button>`:''}${nx?`<button class="btn primary" onclick="SIMS=null;location.hash='sim-${simKey(nx)}'">Next module →</button>`:`<button class="btn primary" onclick="SIMS=null;location.hash='sim'">Back to Sim Lab</button>`}</div></div>`}
