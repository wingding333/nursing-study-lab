/* Sim Lab engine. Data files (mod_sim_ch50.js, mod_sim_ch51.js, mod_sim_ch21.js) call SIM.push({...}).
   Module schema: {id:'sim-b5', tp:'b5', title, region:'brain'|'eye'|'ear'|'skin'|'muscle'|'meds', intro, steps:[...], check:[renderQ questions]}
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
/* Pharm regions (NURS 210 Exam 4): pin x/y sit on the 200x400 body map in simBody(). lungs/iv kept only as fallbacks. */
const SIMREG={brain:{c:'#8B5CF6',x:100,y:26},eye:{c:'#0EA5E9',x:78,y:62},ear:{c:'#D97706',x:128,y:64},skin:{c:'#DB2777',x:150,y:170},
  muscle:{c:'#0D9488',x:80,y:300},meds:{c:'#7C3AED',x:168,y:52},lungs:{c:'#2563EB',x:100,y:138},iv:{c:'#2563EB',x:46,y:186}};
const SIM_ORDER=['brain','eye','ear','skin','muscle','meds','lungs','iv'];
const SIMROUTE={eye:'Ophthalmic',ear:'Otic',skin:'Topical / oral',brain:'Oral',muscle:'Oral',meds:'Oral'};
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
      return `<button class="simtile ${CH[t.ch].cls}${d?' done':''}" onclick="location.hash='sim-${simKey(m)}'"><span class=simtile-top><span class="pill ${CH[t.ch].cls}">${esc(CH[t.ch].short||CH[t.ch].name)} · ${esc(label(t))}</span>${d?`<span class=simbadge>✓ ${d.best}%</span>`:'<span class=simnew>New</span>'}</span>
      <b>${esc(m.title)}</b><small>${m.steps.length} steps · ${(m.check||[]).length} check questions</small><span class=simkinds>${[...new Set(m.steps.map(s=>s.kind))].map(k=>`<i>${SIMKIND[k]||k}</i>`).join('')}</span></button>`}).join('')}</div></section>`).join('');
  return `<div class=sec-h><h2>Sim Lab</h2><p>One hands-on module per blueprint topic, placed where it acts on the body. Sort, sequence, read the monitor, decide, then answer 2–3 check questions.</p></div>
  ${simLevelBar()}
  <div class=sim-stats><div class=simstat><b>${nDone}/${mods.length}</b><small>modules complete</small><span class=simbar><i style="width:${mods.length?100*nDone/mods.length:0}%"></i></span></div>
   <div class=simstat><b>${cm?Math.round(100*cs/cm)+'%':'—'}</b><small>average check-question score</small></div>
   <div class="simstat simkeys"><small>Chapter color key</small><div>${key}</div></div></div>
  ${mods.length?`<div class=sim-lay><div class=sim-map><div class=sim-mapcard>${simBody(counts)}<p class=small>Tap a pin to jump to that region.</p></div></div><div class=sim-list>${stations}</div></div>`
   :`<div class=card><p>No sim modules for this chapter yet.</p></div>`}`};

/* ---------- RUN ---------- */
/* Premium sim-room UI (12/6 reference direction): lit hospital-room scene (SVG), frosted-glass HUD panels, live bedside monitor (canvas ring buffers,
   reacts to correct/wrong actions), equipment panel, briefing + objectives + roles, Team Communication bar, Focus and Low-distraction toggles.
   One rAF loop (SIMLOOP) runs only while #simmon is in the DOM; it stops itself on route change, so nothing leaks. */
const SIMROLES=[['Team Lead','Nursing Student (You)',['pick','vitals']],['Primary Nurse','Student 2',['sort']],['Medication Nurse','Student 3',['calc']],['Documentation','Student 4',['order']]];
const SIMSAY=['Introduce yourself and verify two patient identifiers.','Starting a focused assessment now.','SBAR to provider: situation, background, assessment, request.','Reassessing after the intervention.'];
const SIMNORM={hr:78,spo2:97,rr:16,sys:118,dia:72};
const simTxt=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const simFocus=()=>!!store.get('simFocus',false), simLow=()=>!!store.get('simLow',false)||document.documentElement.classList.contains('calm');
function simPt(m){const intro=simTxt(m.intro);const vm=m.steps.find(s=>s.mon);const mon=vm&&vm.mon;
  let name='',age='';const r=intro.match(/^((?:Mr|Mrs|Ms|Mx|Dr)\.?\s+[\w'’\-]+),?\s*(\d{1,3})?/);
  if(mon&&mon.who){const w=mon.who.split(',');name=w[0].trim();age=(w[1]||'').trim()}else if(r){name=r[1];age=r[2]||''}
  /* strip a leading "Mr. Name, 34," and never split sentences after a title (Mr./Ms./Dr.) */
  let rest=r&&name===r[1]?intro.slice(r[0].length).replace(/^[,\s]+/,''):intro;rest=rest.charAt(0).toUpperCase()+rest.slice(1);const sent=rest.split(/(?<!\b(?:Mr|Mrs|Ms|Mx|Dr))(?<=[.?!])\s+/);
  return {name:name||'Simulated client',age:age?age+' years':'Age per scenario',hx:mon&&mon.dx?mon.dx:(sent[0]||'').slice(0,90),pres:((mon&&mon.dx?sent:sent.slice(1)).join(' ')||rest).slice(0,200)}}
function simObjs(m){return m.steps.map(s=>{const t=simTxt(s.prompt);let f=t.split(/(?<=[.?!])\s/)[0];if(f.length>64)f=f.slice(0,61).replace(/\s+\S*$/,'')+'…';return f})}
function simVitBase(m,i){const s=m.steps[i];const mon=(s&&s.mon)||(m.steps.find(x=>x.mon)||{}).mon;
  if(!mon)return {...SIMNORM};const bp=String(mon.bp||'').split('/');return {hr:+mon.hr||78,spo2:+mon.spo2||97,rr:+mon.rr||16,sys:+bp[0]||118,dia:+bp[1]||72}}
function simRoomSVG(m){return `<svg class=simscene viewBox="0 0 1200 640" preserveAspectRatio="xMidYMax slice" aria-hidden=true focusable=false>
 <defs><linearGradient id=smw x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="var(--surface2)"/><stop offset=1 stop-color="var(--surface3)"/></linearGradient>
 <linearGradient id=smf x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="var(--surface3)"/><stop offset=1 stop-color="var(--line-strong)"/></linearGradient>
 <radialGradient id=sml cx=.5 cy=0 r=.9><stop offset=0 stop-color="var(--surface)" stop-opacity=".95"/><stop offset=1 stop-color="var(--surface)" stop-opacity="0"/></radialGradient>
 <radialGradient id=smg cx=.5 cy=.5 r=.5><stop offset=0 stop-color="var(--accent)" stop-opacity=".35"/><stop offset=1 stop-color="var(--accent)" stop-opacity="0"/></radialGradient></defs>
 <rect width=1200 height=640 fill="url(#smw)"/><rect y=470 width=1200 height=170 fill="url(#smf)"/><rect y=466 width=1200 height=6 fill="var(--line-strong)" opacity=".6"/>
 <g class=smlights><rect x=120 y=14 width=260 height=16 rx=8 fill="var(--surface)"/><rect x=470 y=14 width=260 height=16 rx=8 fill="var(--surface)"/><rect x=820 y=14 width=260 height=16 rx=8 fill="var(--surface)"/>
  <ellipse cx=250 cy=120 rx=260 ry=190 fill="url(#sml)"/><ellipse cx=600 cy=120 rx=260 ry=190 fill="url(#sml)"/><ellipse cx=950 cy=120 rx=260 ry=190 fill="url(#sml)"/></g>
 <g opacity=.5>${Array.from({length:9},(_,i)=>`<rect x=${70+i*14} y=70 width=10 height=250 rx=3 fill="var(--surface)"/>`).join('')}</g>
 <ellipse cx=860 cy=470 rx=300 ry=70 fill="url(#smg)"/>
 <g class=smbed><rect x=640 y=396 width=470 height=26 rx=8 fill="var(--faint)" opacity=".55"/><rect x=654 y=420 width=14 height=56 fill="var(--faint)" opacity=".5"/><rect x=1082 y=420 width=14 height=56 fill="var(--faint)" opacity=".5"/>
  <rect x=650 y=352 width=450 height=52 rx=16 fill="var(--surface)" stroke="var(--line-strong)"/><rect x=1070 y=300 width=34 height=104 rx=10 fill="var(--faint)" opacity=".55"/>
  <ellipse cx=760 cy=336 rx=44 ry=22 fill="var(--surface)" stroke="var(--line-strong)"/><circle cx=760 cy=326 r=22 fill="var(--ink)" opacity=".2"/><path d="M788 340 C840 322 930 330 1060 346 L1060 372 L788 372Z" fill="var(--accent)" opacity=".22"/>
  <path d="M740 346 C790 318 880 322 1060 340" fill=none stroke="var(--ink)" stroke-opacity=.12 stroke-width=14 stroke-linecap=round/></g>
 <g class=smiv><rect x=588 y=120 width=6 height=356 rx=3 fill="var(--faint)" opacity=".7"/><rect x=560 y=120 width=62 height=5 rx=2 fill="var(--faint)" opacity=".7"/>
  <rect x=566 y=128 width=22 height=44 rx=7 fill="var(--surface)" stroke="var(--line-strong)"/><rect x=568 y=146 width=18 height=24 rx=5 fill="var(--accent)" opacity=".35"/><path d="M577 172V232L640 340" fill=none stroke="var(--line-strong)" stroke-width="2"/>
  <circle class=smdrip cx=577 cy=182 r=3 fill="var(--accent)"/></g>
 <g opacity=.55><rect x=60 y=392 width=210 height=74 rx=10 fill="var(--surface)" stroke="var(--line-strong)"/><rect x=72 y=404 width=186 height=8 rx=4 fill="var(--line-strong)"/><rect x=72 y=424 width=186 height=8 rx=4 fill="var(--line-strong)"/><rect x=72 y=444 width=186 height=8 rx=4 fill="var(--line-strong)"/></g></svg>`}
function simRun(m){const t=TOPIC(m.tp);if(!SIMS||SIMS.id!==m.id)SIMS={id:m.id,i:0,st:[],ck:[],qi:0,el:0,paused:false,spike:0,glow:0,say:'',v:null};
  const ch=t?t.ch:'';const nx=simNext(m);const pt=simPt(m);const reg=simRegName(m.region);const vent=m.region==='lungs';
  const fo=simFocus(),lo=simLow();
  const roles=SIMROLES.map((r,i)=>`<div class="simrole" data-k="${r[2].join(' ')}"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
  const equip=vent?`<div class="simeq glass"><h4>Ventilator <small>A/C VC · illustrative</small></h4><div class=simeq-g><span><small>Vt</small>450 mL</span><span><small>RR set</small>14</span><span><small>FiO₂</small>0.40</span><span><small>PEEP</small>5 cmH₂O</span></div></div>`
   :`<div class="simeq glass"><h4>Medication pass <small>MAR · illustrative</small></h4><div class=simeq-g><span><small>Route</small>${SIMROUTE[m.region]||'Oral'}</span><span><small>Status</small><i class=simrun></i>Due now</span><span><small>Rights</small>Verified</span></div></div>`;
  return `<div class=sim-head><a href="#sim" class=small>← Sim Lab</a></div>
  <div class="simroom${fo?' focus':''}${lo?' lowd':''}" id=simroom>${simRoomSVG(m)}
  <div class=simhud>
   <div class="simtop glass"><span class=simbrand><svg width=22 height=22 viewBox="0 0 24 24" aria-hidden=true><rect x=9 y=2 width=6 height=20 rx=2 fill="var(--accent)"/><rect x=2 y=9 width=20 height=6 rx=2 fill="var(--accent)"/></svg><b>Medical Simulation</b><em>Sim Lab</em></span>
    <span class=simchips>${t?`<span class="pill ${CH[ch].cls}">${esc(CH[ch].name)} · ${esc(label(t))}</span>`:''}<span class=pill style="--rc:${(SIMREG[m.region]||{}).c}">${esc(reg)}</span></span>
    <span class=simtimer><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 aria-hidden=true><circle cx=12 cy=13 r=8 /><path d="M12 9v4l3 2M9 2h6"/></svg><b id=simclock>00:00</b><small>Scenario time</small><button type=button class="simpause" id=simpausebtn aria-label="Pause scenario" onclick="simPause()">❚❚</button></span>
    <span class=simmode><span class="simlvchip ${simLevel()}">${SIMLVI[simLevel()][0]} mode</span><span class=simxp title="Level progress"><b id=simlv></b><i><u id=simxpb></u></i></span></span></div>
   <div class=simmain>
    <div class="simcol simcolL"><div class="simbrief glass"><h3>Scenario</h3><h2 class=sim-title>${esc(m.title)}</h2>
      <dl><div><dt>Patient</dt><dd>${esc(pt.name)}</dd></div><div><dt>Age</dt><dd>${esc(pt.age)}</dd></div><div><dt>Hx</dt><dd>${esc(pt.hx)}</dd></div></dl><p class=simpres><b>Presenting:</b> ${esc(pt.pres)}</p>
      <details class=simfull><summary>Full scenario</summary><p class=sim-intro>${m.intro||''}</p></details></div>
     <div class="simroles glass"><h4>Role assignments</h4>${roles}</div>
     <div class="simmodes glass"><h4>Modes</h4><button type=button class="simtog${fo?' on':''}" id=simfocusb role=switch aria-checked="${fo}" onclick="simToggle('Focus')"><span><b>Focus mode</b><small>Hides side panels. One task at a time.</small></span><i></i></button>
      <button type=button class="simtog${lo?' on':''}" id=simlowb role=switch aria-checked="${lo}" onclick="simToggle('Low')"><span><b>Low-distraction mode</b><small>Stops animation and flashing alarms.</small></span><i></i></button>${simLevelBar()}</div></div>
    <div class="simcol simcolC"><div class="simpips glass"><div class=sim-dots id=simdots></div><span id=simprogtx class=small></span></div>
     <div class=simstagewrap><div id=simstage></div><div class=simpausev id=simpausev hidden><b>Paused</b><span>Timer and monitor are stopped.</span><button type=button class="btn primary" onclick="simPause()">Resume</button></div></div></div>
    <div class="simcol simcolR"><div class="simmonc glass" id=simmonc><div class=simmonh><span>● BEDSIDE MONITOR</span><span class=simal id=simal hidden>ALARM</span></div><canvas id=simmon width=360 height=200 role=img aria-label="Live bedside monitor"></canvas><p class=sr id=simmonsr aria-live=off></p></div>
     ${equip}
     <div class="simobj glass"><h4>Scenario objectives <span id=simobjn></span></h4><div class=simbar2><i id=simobjb></i></div><ul id=simobjl></ul></div></div>
   </div>
   <div class="simcomm glass"><b class=simcomm-h>Team communication</b><div class=simsay role=group aria-label="Spoken prompts">${SIMSAY.map((x,i)=>`<button type=button class=simsayb aria-pressed=false onclick="simSay(${i})">${x}</button>`).join('')}</div>
    <div class=simsayout id=simsayout aria-live=polite></div><span class=simcommbtns><button type=button class=btn onclick="simPause()">Pause</button><button type=button class="btn primary" id=simnextb onclick="simNextBtn()">Next step →</button></span></div>
  </div></div>
  <div class=sim-foot><button class=btn onclick="simRestart()">Restart module</button>${nx?`<button class=btn onclick="SIMS=null;location.hash='sim-${simKey(nx)}'">Next module →</button>`:''}</div>`}
function simToggle(w){const k='sim'+w;const v=!store.get(k,false);store.set(k,v);const r=$('#simroom');if(!r)return;
  r.classList.toggle(w==='Focus'?'focus':'lowd',w==='Focus'?v:simLow());const b=$(w==='Focus'?'#simfocusb':'#simlowb');if(b){b.classList.toggle('on',v);b.setAttribute('aria-checked',v)}}
function simPause(){if(!SIMS)return;SIMS.paused=!SIMS.paused;const v=$('#simpausev'),st=$('#simstage'),b=$('#simpausebtn');if(v)v.hidden=!SIMS.paused;if(st)st.inert=SIMS.paused;if(b){b.textContent=SIMS.paused?'▶':'❚❚';b.setAttribute('aria-label',SIMS.paused?'Resume scenario':'Pause scenario')}}
function simSay(i){const out=$('#simsayout');if(!out)return;document.querySelectorAll('.simsayb').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  const rep=['Team: Verified. Wristband and chart match.','Team: Ready. Reporting findings as you go.','Provider: Listening. Give me your recommendation.','Team: Reassessment logged.'][i];out.innerHTML=`<span><b>You:</b> ${esc(SIMSAY[i])}</span> <span class=simrep>${rep}</span>`}
function simNextBtn(){const b=document.querySelector('#simnext .btn.primary');if(b)b.click();else{const s=$('#simnext');if(s)s.scrollIntoView({block:'nearest'})}}
function simReact(good){if(!SIMS)return;if(good<0)SIMS.spike=1;else SIMS.glow=1}
function simHud(){const m=simCur();if(!m||!$('#simroom'))return;const o=simObjs(m),n=m.steps.length;const done=m.steps.filter((x,i)=>SIMS.st[i]!=null).length;
  const l=$('#simobjl');if(l)l.innerHTML=o.map((x,i)=>`<li class="${SIMS.st[i]!=null?'ok':i===SIMS.i?'cur':''}"><span class=cb>${SIMS.st[i]!=null?'✓':''}</span>${esc(x)}</li>`).join('')+`<li class="${SIMS.i>=n+(m.check||[]).length?'ok':SIMS.i>=n?'cur':''}"><span class=cb>${SIMS.i>=n+(m.check||[]).length?'✓':''}</span>Check yourself questions</li>`;
  const c=$('#simobjn');if(c)c.textContent=done+' / '+n+' complete';const bb=$('#simobjb');if(bb)bb.style.width=(100*done/Math.max(1,n))+'%';
  document.querySelectorAll('.simrole').forEach(r=>{const k=(SIMS.i<n?m.steps[SIMS.i].kind:'pick');r.classList.toggle('on',r.dataset.k.split(' ').includes(k))});
  const lv=$('#simlv');if(lv&&typeof Gx!=='undefined'){lv.textContent='Lv '+Gx.level();const x=$('#simxpb');if(x)x.style.width=Gx.lvlPct()+'%'}
  const nb=$('#simnextb');if(nb)nb.disabled=!document.querySelector('#simnext .btn.primary')}
/* live monitor: ring buffers per trace, phase accumulators so rate changes stay smooth */
let SIMLOOP=0;
function simLoopStart(){cancelAnimationFrame(SIMLOOP);const cv=$('#simmon');if(!cv)return;const m=simCur();if(!m)return;const ctx=cv.getContext('2d');
  const N=240,SW=5;let last=performance.now(),acc=0,ph=0,rph=0,gap=0,sx=0,lastLo=0,cw=0;const buf=[0,1,2,3].map(()=>new Float32Array(N));let ptr=0;
  const V=SIMS.v||(SIMS.v={...simVitBase(m,SIMS.i)}),S0=SIMS;const cols=['#22C55E','#38BDF8','#F87171','#FACC15'];const gs=(x,c,w)=>Math.exp(-((x-c)/w)*((x-c)/w));
  const frame=now=>{if(cv!==$('#simmon')||!cv.isConnected||!SIMS||SIMS.id!==m.id){SIMLOOP=0;return}SIMLOOP=requestAnimationFrame(frame);
    const dt=Math.min(.1,(now-last)/1000);last=now;const low=simLow();
    if(!SIMS.paused){SIMS.el+=dt;SIMS.spike=Math.max(0,SIMS.spike-dt/8);SIMS.glow=Math.max(0,SIMS.glow-dt/1.2)}
    const clk=$('#simclock');if(clk){const sec=Math.floor(SIMS.el),tx=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');if(clk.textContent!==tx)clk.textContent=tx}
    const doneN=SIMS.st.filter(x=>x&&x[0]>=x[1]).length,p=Math.min(1,doneN/Math.max(1,m.steps.length));const b=simVitBase(m,Math.min(SIMS.i,m.steps.length-1)),sp=SIMS.spike;
    const T={hr:b.hr+(SIMNORM.hr-b.hr)*.55*p+16*sp,spo2:b.spo2+(SIMNORM.spo2-b.spo2)*.6*p-3*sp,rr:b.rr+(SIMNORM.rr-b.rr)*.5*p+4*sp,sys:b.sys+(SIMNORM.sys-b.sys)*.5*p+10*sp,dia:b.dia+(SIMNORM.dia-b.dia)*.5*p+5*sp};
    const k=SIMS.paused?0:Math.min(1,dt*1.6);for(const q in T)V[q]+=(T[q]-V[q])*k;
    const alarm=V.spo2<90||V.hr>=120||V.hr<=45||V.sys<90;
    if(!low&&!SIMS.paused){acc+=dt/SW*N;let n=Math.floor(acc);acc-=n;n=Math.min(n,N);const ds=SW/N;
      while(n-->0){ph=(ph+ds*V.hr/60)%1;rph=(rph+ds*V.rr/60)%1;const e=.12*gs(ph,.15,.03)-.1*gs(ph,.27,.008)+gs(ph,.3,.011)-.2*gs(ph,.33,.01)+.26*gs(ph,.58,.05);
        const pp=(ph+.88)%1,pl=gs(pp,.2,.09)+.28*gs(pp,.45,.07),ab=gs(pp,.18,.08)+.18*gs(pp,.42,.06),rs=Math.sin(rph*6.283);
        buf[0][ptr]=e;buf[1][ptr]=pl;buf[2][ptr]=ab;buf[3][ptr]=rs;ptr=(ptr+1)%N;gap=ptr}}
    if(now-lastLo<(low?500:30)&&cw)return;lastLo=now;
    const dpr=Math.min(devicePixelRatio||1,1.25),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}cw=cv.width;
    const W=cv.width,H=cv.height,tw=W*.66,rh=H/4;ctx.fillStyle='#04070c';ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(120,160,200,.07)';ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<tw;x+=tw/12){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=0;y<=H;y+=rh/2){ctx.moveTo(0,y);ctx.lineTo(tw,y)}ctx.stroke();
    const amp=[.38,.36,.38,.3],base=[.62,.85,.85,.5];const vals=[Math.round(V.hr),Math.round(V.spo2),Math.round(V.sys)+'/'+Math.round(V.dia),Math.round(V.rr)],labs=['HR','SpO₂','BP','RR'];
    for(let r=0;r<4;r++){const y0=r*rh;ctx.strokeStyle=cols[r];ctx.lineWidth=Math.max(1.5,dpr*1.4);ctx.beginPath();let pen=false;
      for(let i=0;i<N;i++){const idx=(gap+i)%N;const x=i/N*tw;if(i>N-9){pen=false;continue}const y=y0+rh*(base[r]-buf[r][idx]*amp[r]);if(!pen){ctx.moveTo(x,y);pen=true}else ctx.lineTo(x,y)}ctx.stroke();
      ctx.fillStyle=cols[r];ctx.font=`700 ${Math.round(rh*.2)}px system-ui,sans-serif`;ctx.textAlign='left';ctx.fillText(labs[r],tw+W*.03,y0+rh*.34);
      ctx.font=`700 ${Math.round(rh*(r===2?.42:.55))}px system-ui,sans-serif`;ctx.textAlign='right';ctx.fillText(vals[r],W-W*.03,y0+rh*.88)}
    ctx.strokeStyle=alarm?(low||Math.floor(now/450)%2?'#EF4444':'rgba(239,68,68,.2)'):SIMS.glow>0?`rgba(34,197,94,${SIMS.glow})`:'rgba(120,160,200,.18)';ctx.lineWidth=3;ctx.strokeRect(1.5,1.5,W-3,H-3);
    const al=$('#simal');if(al&&al.hidden===alarm)al.hidden=!alarm;
    if(now-sx>1500){sx=now;const sr=$('#simmonsr');if(sr)sr.textContent=`HR ${Math.round(V.hr)}, SpO2 ${Math.round(V.spo2)} percent, BP ${Math.round(V.sys)} over ${Math.round(V.dia)}, RR ${Math.round(V.rr)}`}};
  SIMLOOP=requestAnimationFrame(frame)}
function simNext(m){const ms=simMods();const i=ms.indexOf(m);return i>=0?ms[i+1]:null}
VIEWS.sim.after=(arg)=>{if(!arg){cancelAnimationFrame(SIMLOOP);SIMLOOP=0;return}const m=SIM.find(x=>x.id==='sim-'+arg||x.id===arg);if(m){simPaint(m);simPause();simPause();simLoopStart()}};
function simCur(){return SIM.find(x=>SIMS&&x.id===SIMS.id)}
function simRestart(){const m=simCur();SIMS=null;if(m){route()}}
function simPaintProg(m){simHud();const n=m.steps.length,c=(m.check||[]).length,tot=n+c+1;const pos=SIMS.i;
  const lab=i=>i<n?(SIMKIND[m.steps[i].kind]||'Step'):i<n+c?'Check '+(i-n+1):'Result';
  $('#simdots').innerHTML=Array.from({length:tot},(_,i)=>`<span class="sd${i<pos?' past':''}${i===pos?' cur':''}${i>=n&&i<n+c?' ck':''}${i===tot-1?' end':''}" title="${lab(i)}">${i===tot-1?'★':i+1}</span>`).join('');
  $('#simprogtx').textContent=pos<n?`Step ${pos+1} of ${n} · ${lab(pos)}`:pos<n+c?`Check yourself ${pos-n+1} of ${c}`:'Result'}
function simPaint(m){if(!$('#simstage'))return;simPaintProg(m);const n=m.steps.length,c=(m.check||[]).length,h=$('#simstage');
  if(SIMS.i<n)return simStep(m,m.steps[SIMS.i],h);
  if(SIMS.i<n+c){const k=SIMS.i-n;h.innerHTML=`<div class=sim-ckh><b>Check yourself</b><span class=small>Question ${k+1} of ${c}</span></div><div id=simq></div><div class=sim-next id=simnext></div>`;
    renderQ(m.check[k],$('#simq'),{counter:`Check ${k+1}/${c}`,onDone:(s,mx)=>{SIMS.ck[k]=[s,mx];simReact(s>=mx?1:-1);simHud();$('#simnext').innerHTML=`<button class="btn primary" onclick="simAdv()">${k+1<c?'Next question':'See result'} →</button>`}});return}
  simResult(m,h)}
function simAdv(){const m=simCur();if(!m)return;SIMS.i++;simPaint(m);const s=$('.sim-prog');if(s)s.scrollIntoView({behavior:'smooth',block:'start'})}
function simStepDone(ok,max,raise){const m=simCur();const i=SIMS.i;if(SIMS.st[i]==null){SIMS.st[i]=[ok,max];if(typeof Gx!=='undefined')Gx.award(ok,max,null)}else if(raise&&ok>SIMS.st[i][0])SIMS.st[i]=[ok,max];
  simReact(ok>=max?1:-1);const nx=$('#simnext');if(nx)nx.innerHTML=`<button class="btn primary" onclick="simAdv()">${i+1<m.steps.length?'Next step':'Check yourself'} →</button>`;simHud()}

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
    else{simReact(-1);btn.classList.add('no');btn.disabled=true;fb.innerHTML=`<div class="sim-v no"><b>Not the best action.</b> ${o[2]} <span class=sim-retry>Try another choice.</span></div>`}})}

/* Keyboard focus survives re-render (12/5): paint() rebuilds the list, so the focused element is lost.
   simRefocus restores focus to the moved item (by selector), else to the same control id, without scrolling. */
function simRefocus(b,had,sel,id){if(!had)return;const el=(sel&&b.querySelector(sel))||(id&&b.querySelector('#'+id));if(el&&!el.disabled)el.focus({preventScroll:true})}
const simKeyDir=k=>k==='ArrowRight'||k==='ArrowDown'?1:k==='ArrowLeft'||k==='ArrowUp'?-1:0;

/* sort: tap an item, then tap a bucket. Keyboard: Space/Enter selects; Arrow keys move an item between tray and boxes. */
function simSort(s,b){const lv=simLevel();const st={sel:null,where:{},checked:false,first:null,locked:new Set(),hinted:new Set(),note:''};const ord=shuffle(s.items.map((x,i)=>i));
  if(lv==='guided'&&SIMS.i===0&&ord.length>1){const i=ord[0];st.where[i]=s.items[i][1];st.locked.add(i);st.note=`<div class="sim-v hint"><b>Started for you:</b> ${s.items[i][0]} → ${s.buckets[s.items[i][1]]}. ${s.items[i][2]}</div>`}
  const paint=(mv)=>{const ae=document.activeElement,had=b.contains(ae),fi=mv!=null?mv:(had&&ae.classList.contains('sim-chip')?+ae.dataset.i:null),fid=had?ae.id:'';
    const chip=i=>{const w=st.where[i];const cls=st.checked&&w!=null?(s.items[i][1]===w?' ok':' no'):'';
      return `<button class="sim-chip${st.sel===i?' sel':''}${cls}${st.locked.has(i)?' lock':''}" data-i=${i} aria-pressed=${st.sel===i}>${s.items[i][0]}</button>`};
    const tray=ord.filter(i=>st.where[i]==null);
    b.innerHTML=`<div class=sim-tray>${tray.length?tray.map(chip).join(''):'<span class=small>All items placed.</span>'}</div>
    <p class="small sim-hint">${st.sel!=null?'Now tap a box to place it.':'Tap an item, then tap the box it belongs in. Tap a placed item to move it.'}</p>
    <div class=sim-buckets style="--n:${Math.min(s.buckets.length,3)}">${s.buckets.map((bk,bi)=>`<div class=sim-bucket data-b=${bi} role=button tabindex=0><div class=sim-bh>${bk}</div><div class=sim-bin>${ord.filter(i=>st.where[i]===bi).map(chip).join('')}</div></div>`).join('')}</div>
    <div class=sim-act><button class="btn primary" id=simchk ${tray.length?'disabled':''}>Check</button>${st.checked&&ord.some(i=>s.items[i][1]!==st.where[i])?'<button class=btn id=simfix>Move the wrong ones back</button>':''}${lv!=='challenge'&&ord.some(i=>s.items[i][1]!==st.where[i])?`<button class=btn id=simhint type=button>Hint: place one for me${lv==='standard'?' (forfeits its credit)':''}</button>`:''}</div>`;
    b.querySelectorAll('.sim-chip').forEach(c=>c.onclick=e=>{e.stopPropagation();const i=+c.dataset.i;const z=c.closest('.sim-bucket');if(st.locked.has(i))return;
      if(z&&st.sel!=null&&st.sel!==i){const mv=st.sel;st.where[mv]=+z.dataset.b;st.sel=null;st.checked=false;paint(mv);return}
      if(st.checked&&s.items[i][1]===st.where[i])return;st.sel=st.sel===i?null:i;paint(i)});
    b.querySelectorAll('.sim-chip').forEach(c=>c.onkeydown=e=>{const d=simKeyDir(e.key);if(!d)return;const i=+c.dataset.i;e.preventDefault();
      if(st.locked.has(i)||(st.checked&&s.items[i][1]===st.where[i]))return;const w=st.where[i]==null?-1:st.where[i];const nw=Math.max(-1,Math.min(s.buckets.length-1,w+d));if(nw===w)return;
      if(nw<0)delete st.where[i];else st.where[i]=nw;st.sel=null;st.checked=false;paint(i)});
    b.querySelectorAll('.sim-bucket').forEach(z=>{const go=()=>{if(st.sel==null)return;const mv=st.sel;st.where[mv]=+z.dataset.b;st.sel=null;st.checked=false;paint(mv)};z.onclick=go;z.onkeydown=e=>{if(e.target===z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go()}}});
    const hb=$('#simhint');if(hb)hb.onclick=()=>{const miss=ord.filter(i=>s.items[i][1]!==st.where[i]);if(!miss.length)return;const i=miss[Math.floor(Math.random()*miss.length)];
      st.where[i]=s.items[i][1];st.locked.add(i);st.hinted.add(i);st.sel=null;st.checked=false;paint();$('#simfb').innerHTML=`<div class="sim-v hint"><b>Hint:</b> ${s.items[i][0]} → ${s.buckets[s.items[i][1]]}. ${s.items[i][2]}</div>`};
    if(st.note&&!st.checked&&!$('#simfb').innerHTML)$('#simfb').innerHTML=st.note;
    const ck=$('#simchk');if(ck)ck.onclick=()=>{st.checked=true;const right=ord.filter(i=>s.items[i][1]===st.where[i]).length;
      const credit=lv==='standard'?Math.max(0,right-st.hinted.size):right;
      if(lv==='guided'){st.first=Math.max(st.first||0,credit);simStepDone(st.first,ord.length,true)}else if(st.first==null){st.first=credit;simStepDone(credit,ord.length)}
      $('#simfb').innerHTML=`<div class="sim-v ${right===ord.length?'ok':'no'}"><b>${right} of ${ord.length} placed correctly${right===ord.length&&right>credit?' now':''}.</b>${right<ord.length?' Wrong items are marked red; read why below, then move them back and retry.':''}</div>
      <div class=sim-rats>${s.items.map((it,i)=>{const ok=it[1]===st.where[i];return `<div class="sim-rat ${ok?'ok':'no'}"><span>${ok?'✓':'✗'}</span><div><b>${it[0]}</b> → ${s.buckets[it[1]]}. ${it[2]}</div></div>`}).join('')}</div>`;paint()};
    const fx=$('#simfix');if(fx)fx.onclick=()=>{ord.forEach(i=>{if(s.items[i][1]!==st.where[i])delete st.where[i]});st.checked=false;paint()};
    simRefocus(b,had,fi!=null?`.sim-chip[data-i="${fi}"]`:'',fid);if(had&&!b.contains(document.activeElement)){const f=b.querySelector('.sim-tray .sim-chip,#simchk:not([disabled])');if(f)f.focus({preventScroll:true})}};
  paint()}

/* order: tap items to build the sequence. Keyboard: Space/Enter places/removes; Arrow keys move a placed item up/down the sequence. */
function simOrder(s,b){const lv=simLevel();const n=s.items.length;let ord=shuffle(s.items.map((x,i)=>i));if(n>1&&ord.every((x,i)=>x===i))ord=ord.slice(1).concat(ord[0]);
  const st={seq:[],checked:false,first:null,lock:0,hinted:new Set()};
  if(lv==='guided'&&SIMS.i===0&&n>1){st.seq=[0];st.lock=1}
  const paint=(mv)=>{const ae=document.activeElement,had=b.contains(ae),fi=mv!=null?mv:(had&&ae.classList.contains('sim-chip')?+(ae.dataset.it||ae.dataset.i):null),fid=had?ae.id:'';const pool=ord.filter(i=>!st.seq.includes(i));
    b.innerHTML=`<div class=sim-seq>${Array.from({length:n},(_,k)=>{const i=st.seq[k];const cls=st.checked&&i!=null?(i===k?' ok':' no'):'';
      return `<div class="sim-slot${i!=null?' full':''}${cls}"><span class=sim-num>${k+1}</span>${i!=null?`<button class="sim-chip${k<st.lock?' lock':''}" data-q=${k} data-it=${i}>${s.items[i][0]}</button>`:'<span class=small>tap an item below</span>'}</div>`}).join('')}</div>
    <div class=sim-tray>${pool.map(i=>`<button class=sim-chip data-i=${i}>${s.items[i][0]}</button>`).join('')||'<span class=small>All items placed.</span>'}</div>
    <div class=sim-act><button class="btn primary" id=simchk ${pool.length?'disabled':''}>Check order</button>${st.checked&&st.seq.some((i,k)=>i!==k)?'<button class=btn id=simfix>Clear wrong positions</button>':''}${st.seq.length>st.lock&&!st.checked?'<button class=btn id=simclr>Clear</button>':''}${lv!=='challenge'&&st.seq.length<n?`<button class=btn id=simhint type=button>Hint: place the next one${lv==='standard'?' (forfeits its credit)':''}</button>`:''}</div>`;
    b.querySelectorAll('.sim-tray .sim-chip').forEach(c=>c.onclick=()=>{const i=+c.dataset.i;st.seq.push(i);st.checked=false;paint(i)});
    b.querySelectorAll('.sim-seq .sim-chip').forEach(c=>{c.onclick=()=>{const k=+c.dataset.q;if(k<st.lock)return;if(st.checked&&st.seq[k]===k)return;const i=st.seq[k];st.seq.splice(k,1);st.checked=false;paint(i)};
      c.onkeydown=e=>{const d=simKeyDir(e.key);if(!d)return;e.preventDefault();const k=+c.dataset.q,j=k+d;if(k<st.lock||j<st.lock||j>=st.seq.length||(st.checked&&(st.seq[k]===k||st.seq[j]===j)))return;
        const i=st.seq[k];st.seq[k]=st.seq[j];st.seq[j]=i;st.checked=false;paint(i)}});
    const cl=$('#simclr');if(cl)cl.onclick=()=>{st.seq=st.seq.slice(0,st.lock);paint()};
    const hb=$('#simhint');if(hb)hb.onclick=()=>{let p=0;while(p<st.seq.length&&st.seq[p]===p)p++;st.seq=st.seq.slice(0,p);const nx=st.seq.length;if(nx>=n)return;st.seq.push(nx);st.lock=st.seq.length;st.hinted.add(nx);st.checked=false;paint();
      $('#simfb').innerHTML=`<div class="sim-v hint"><b>Hint:</b> step ${nx+1} is <b>${s.items[nx][0]}</b>. ${s.items[nx][1]}</div>`};
    if(lv==='guided'&&SIMS.i===0&&st.lock===1&&!st.checked&&!$('#simfb').innerHTML)$('#simfb').innerHTML=`<div class="sim-v hint"><b>Started for you:</b> step 1 is <b>${s.items[0][0]}</b>. ${s.items[0][1]}</div>`;
    const ck=$('#simchk');if(ck)ck.onclick=()=>{st.checked=true;const right=st.seq.filter((i,k)=>i===k).length;
      const credit=lv==='standard'?Math.max(0,right-st.hinted.size):right;
      if(lv==='guided'){st.first=Math.max(st.first||0,credit);simStepDone(st.first,n,true)}else if(st.first==null){st.first=credit;simStepDone(credit,n)}
      $('#simfb').innerHTML=`<div class="sim-v ${right===n?'ok':'no'}"><b>${right} of ${n} in the correct position.</b>${right<n?' Correct order and reasons below.':''}</div>
      <ol class=sim-rats>${s.items.map((it,k)=>`<li class="sim-rat ${st.seq[k]===k?'ok':'no'}"><div><b>${it[0]}</b> — ${it[1]}</div></li>`).join('')}</ol>`;paint()};
    const fx=$('#simfix');if(fx)fx.onclick=()=>{let keep=[];for(let k=0;k<st.seq.length;k++){if(st.seq[k]===k)keep.push(k);else break}st.seq=keep;st.checked=false;paint()};
    simRefocus(b,had,fi!=null?`.sim-seq .sim-chip[data-it="${fi}"],.sim-tray .sim-chip[data-i="${fi}"]`:'',fid);if(had&&!b.contains(document.activeElement)){const f=b.querySelector('.sim-tray .sim-chip,#simchk:not([disabled])');if(f)f.focus({preventScroll:true})}};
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
