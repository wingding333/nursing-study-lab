/* ---------- Burn Simulator (#burnsim) ----------
   Lia 12/2 critical: "there should be a burn simulator for this as well." Teaches Parkland + rule of nines by DOING, not quizzing:
   tap body regions on a rule-of-nines diagram → running %TBSA → enter weight + time of burn + prehospital fluid → the math is laid
   out step by step with substituted numbers, not just a final answer. Peds toggle swaps to peds rule-of-nines % and 1 mL/kg/hr UO
   target; weights <30 kg also use the child target. Beginner scaffolding shows every formula; Advanced hides them.
   "Try a case" loads 5 built-in cases (incl. a delayed-arrival case with prehospital fluid) and compares the user's answer to the
   correct one with a worked solution. UO feedback: too low → increase rate / on target / too high → consider titrating down.
   ADR: tap-to-toggle SVG regions (not drag), because ADHD + reduced-motion users; each region is a <button> for keyboard a11y.
   State in BSIM (closure); persists tap pattern + last inputs to localStorage via store.set('burnsim',…). */
const BSIM=(()=>{
  // Adult rule of nines: each region has its chart % (slide S107).
  // Peds (infant <1 yr) differences: head 18, each leg 13.5 (anterior 6.75 + posterior 6.75 ≈ 7 rounded).
  // For simplicity the simulator switches the per-region values rather than redrawing the diagram.
  const ADULT={hA:4.5,hP:4.5,ch:9,ab:9,ub:9,lb:9,raA:4.5,raP:4.5,laA:4.5,laP:4.5,rlA:9,rlP:9,llA:9,llP:9,pe:1};
  const PEDS ={hA:9,  hP:9,  ch:9,ab:9,ub:9,lb:9,raA:4.5,raP:4.5,laA:4.5,laP:4.5,rlA:6.75,rlP:6.75,llA:6.75,llP:6.75,pe:1};
  // Region labels for aria + readout.
  const LAB={hA:'Face & front of head',hP:'Back of head',ch:'Chest',ab:'Abdomen',ub:'Upper back',lb:'Lower back',
    raA:'Front of right arm',raP:'Back of right arm',laA:'Front of left arm',laP:'Back of left arm',
    rlA:'Front of right leg',rlP:'Back of right leg',llA:'Front of left leg',llP:'Back of left leg',pe:'Genitalia & perineum'};
  // Depth options — only partial-thickness and deeper count toward Parkland TBSA.
  const DEPTHS=[['sup','Superficial (1st · sunburn)',false,'#FBBF24'],
    ['spart','Superficial partial (2nd · blisters)',true,'#F59E0B'],
    ['dpart','Deep partial (2nd · dry eschar)',true,'#DC2626'],
    ['full','Full thickness (3rd · leathery)',true,'#7F1D1D']];
  const DEPTH_IDX={sup:0,spart:1,dpart:2,full:3};
  // Default state.
  const DEF={tab:'learn',lmode:'worked',peds:false,level:'beg',sel:{},depth:'spart',wkg:70,wlb:false,burnMin:30,prehosp:0,uo:null,caseId:null};
  let S=Object.assign({},DEF,store.get('burnsim',{})||{});
  // Normalize loaded state so bad storage doesn't break.
  if(!S.sel||typeof S.sel!=='object')S.sel={};
  if(S.tab!=='sandbox')S.tab='learn';if(S.lmode!=='try')S.lmode='worked';
  if(!DEPTHS.find(d=>d[0]===S.depth))S.depth='spart';
  const save=()=>store.set('burnsim',S);
  const fmt=n=>Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
  const slots=()=>S.peds?PEDS:ADULT;
  // Running %TBSA — only counts regions whose chosen depth is partial-thickness or deeper.
  function tbsa(){let t=0;const sl=slots();for(const k in S.sel){const d=S.sel[k];if(!d||!DEPTHS.find(x=>x[0]===d)[2])continue;t+=sl[k]||0}return Math.round(t*10)/10}
  function countedCount(){let n=0,sup=0;for(const k in S.sel){const d=S.sel[k];if(!d)continue;if(DEPTHS.find(x=>x[0]===d)[2])n++;else sup++}return{n,sup}}
  // Child-target rule: user toggle OR weight <30 kg.
  function pedsTarget(){return S.peds||(S.wkg>0&&S.wkg<30)}
  function uoTarget(){return pedsTarget()?1:0.5}
  function uoRate(){return +(S.wkg*uoTarget()).toFixed(1)}
  // Time arithmetic. burnMin = minutes AGO the burn happened; cap at 8 hr for the simulator.
  function elapsed(){return Math.max(0,Math.min(8*60,S.burnMin))}
  function hrsLeft(){return Math.max(0.25,8-elapsed()/60)}
  // Parkland math.
  function park(){const T=tbsa(),kg=S.wkg,eh=elapsed()/60,left=hrsLeft(),ph=S.prehosp||0;
    const total=4*kg*T;const half=total/2;const firstDue=Math.max(0,half-ph);const rate1=left>0?firstDue/left:0;const rate2=half/16;
    return {T,kg,eh,left,ph,total,half,firstDue,rate1,rate2}}
  function uoFB(){if(S.uo==null||!S.wkg)return null;const tgt=uoRate();const u=+S.uo;
    const low=tgt*0.8,hi=tgt*1.2;
    if(u<low)return {k:'low',msg:`Urine output ${fmt(u)} mL/hr is BELOW the target (${fmt(tgt)} mL/hr).`,
      fix:`Hypovolemia: titrate the LR rate UP (small step, many protocols about 10%), then recheck in 1 hr.`,cls:'warn'};
    if(u>hi)return {k:'hi',msg:`Urine output ${fmt(u)} mL/hr is ABOVE the target (${fmt(tgt)} mL/hr).`,
      fix:`Over-resuscitation risk (edema, overload). Titrate the LR rate DOWN (small step), then recheck in 1 hr.`,cls:'warn'};
    return {k:'ok',msg:`Urine output ${fmt(u)} mL/hr is ON TARGET (${fmt(tgt)} mL/hr).`,
      fix:`Keep the current rate. Trend HR, BP, LOC with it; urine output drives the next titration.`,cls:'ok'};}

  // Body regions — split anterior view into two half-bodies so the student can pick FRONT and BACK independently.
  // Coordinates picked for a 440x300 viewBox. Each entry: [key, cx/cy/rx/ry (ellipse), pathData? use ellipse for simplicity].
  // We use circle + rects to keep it simple and legible. Front body is the LEFT half; back body is the RIGHT half, mirrored labels.
  const FRONT=[
    ['hA',{el:[80,34,22,22]}],['ch',{rc:[54,60,52,38]}],['ab',{rc:[54,100,52,38]}],
    ['raA',{rc:[22,62,24,76]}],['laA',{rc:[114,62,24,76]}],
    ['rlA',{rc:[54,142,24,110]}],['llA',{rc:[82,142,24,110]}],
    ['pe',{rc:[72,138,16,8]}]];
  const BACK=[
    ['hP',{el:[360,34,22,22]}],['ub',{rc:[334,60,52,38]}],['lb',{rc:[334,100,52,38]}],
    ['raP',{rc:[302,62,24,76]}],['laP',{rc:[394,62,24,76]}],
    ['rlP',{rc:[334,142,24,110]}],['llP',{rc:[362,142,24,110]}]];

  function colorFor(k,sel0){const d=(sel0||S.sel)[k];if(!d)return'';const row=DEPTHS.find(x=>x[0]===d);return row?row[3]:''}
  function alphaFor(k,sel0){const d=(sel0||S.sel)[k];return d?'0.85':'0.12'}
  // ro = read-only drawing (Learn-mode patient): no buttons, not focusable, not wired to taps.
  function regionSVG(k,geom,sel0,sl0,ro){const SEL=sel0||S.sel,SL=sl0||slots();const fill=colorFor(k,SEL);const sel=!!SEL[k];
    const ariaLabel=`${LAB[k]} — ${SL[k]}%${sel?` · marked ${DEPTHS.find(x=>x[0]===SEL[k])[1]}`:' · tap to burn'}`;
    const common=ro?`class="bsim-zone ro${sel?' bsim-on':''}" data-k="${k}" style="fill:${fill||'var(--surface3)'};fill-opacity:${alphaFor(k,SEL)}"`:`class="bsim-zone${sel?' bsim-on':''}" role="button" tabindex="0" aria-pressed="${sel}" aria-label="${esc(ariaLabel)}" data-k="${k}" style="fill:${fill||'var(--surface3)'};fill-opacity:${alphaFor(k,SEL)}"`;
    if(geom.el){const[cx,cy,rx,ry]=geom.el;return `<ellipse cx=${cx} cy=${cy} rx=${rx} ry=${ry} ${common}/>`}
    const[x,y,w,h]=geom.rc;return `<rect x=${x} y=${y} width=${w} height=${h} rx=5 ${common}/>`;
  }
  function pctLabel(k,geom,sl0){const p=(sl0||slots())[k];const cx=geom.el?geom.el[0]:geom.rc[0]+geom.rc[2]/2;const cy=geom.el?geom.el[1]:geom.rc[1]+geom.rc[3]/2;
    return `<text class="bsim-pct${String(p).length>3?' sm':''}" x=${cx} y=${cy+3} aria-hidden=true>${p}%</text>`}
  function bodySVGx(sel0,peds0,ro){
    const SL=peds0?PEDS:ADULT;
    const t=`<text class=bsim-ttl x=80 y=16 aria-hidden=true>FRONT</text><text class=bsim-ttl x=360 y=16 aria-hidden=true>BACK</text>`;
    const front=FRONT.map(([k,g])=>regionSVG(k,g,sel0,SL,ro)+pctLabel(k,g,SL)).join('');
    const back=BACK.map(([k,g])=>regionSVG(k,g,sel0,SL,ro)+pctLabel(k,g,SL)).join('');
    return `<svg viewBox="0 0 440 300" class="bsim-body${ro?' bsim-ro':''}" aria-label="${ro?'Burn map of this patient':'Rule of nines body diagram'}" role=img>${t}${front}${back}</svg>`}
  function bodySVG(){return bodySVGx(S.sel,S.peds,false)}

  // -------- Cases (built-in). Delivered by "Try a case" button. --------
  const CASES=[
    {id:'c1',title:'80 kg · 36% TBSA · straight-in',brief:'Adult 80 kg with partial- and full-thickness burns to the chest, abdomen and both front legs, totaling 36% TBSA. Burned 30 min ago. No prehospital fluid.',
      set:{peds:false,wkg:80,wlb:false,burnMin:30,prehosp:0,sel:{ch:'dpart',ab:'dpart',rlA:'spart',llA:'spart'},depth:'spart'},
      tbsa:36,note:'Classic board scenario. Count only the partial- and deeper burns.'},
    {id:'c2',title:'65 kg · 27% TBSA · 1 hr out',brief:'Adult 65 kg, 27% TBSA of partial-thickness burns (chest, upper back, both front arms) plus a superficial sunburn on the face, burned 1 hr ago, arrives now. No prehospital fluid.',
      set:{peds:false,wkg:65,wlb:false,burnMin:60,prehosp:0,sel:{ch:'spart',ub:'dpart',raA:'spart',laA:'spart',hA:'sup'},depth:'spart'},
      tbsa:27,note:'The superficial face burn is NOT counted. Subtract the elapsed hour from the first-8-hr window (7 hr left).'},
    {id:'c3',title:'90 kg · 27% TBSA · with prehospital fluid',brief:'Adult 90 kg, 27% TBSA (chest, abdomen, both front arms), burned 2 hr ago, EMS already infused 1,500 mL LR before arrival.',
      set:{peds:false,wkg:90,wlb:false,burnMin:120,prehosp:1500,sel:{ch:'dpart',ab:'dpart',raA:'dpart',laA:'dpart'},depth:'dpart'},
      tbsa:27,note:'Subtract prehospital 1,500 mL from the first-8-hr half before dividing by hours remaining.'},
    {id:'c4',title:'Child 20 kg · 18% TBSA',brief:'Child 20 kg, 18% TBSA (chest and abdomen, 9% each; weight is <30 kg so the UO target is 1 mL/kg/hr). Burned 20 min ago. No prehospital fluid.',
      set:{peds:true,wkg:20,wlb:false,burnMin:20,prehosp:0,sel:{ab:'spart',ch:'spart'},depth:'spart'},
      tbsa:18,note:'Peds flip: the head counts 18% and each leg 13.5% (the trunk stays 18% front, 18% back). Target urine output = 1 mL/kg/hr (= 20 mL/hr). Many pediatric burn protocols use 3 mL/kg/%TBSA plus maintenance fluid; this lab uses the Parkland 4 mL for the exam.'},
    {id:'c5',title:'70 kg · 45% TBSA · DELAYED (late arrival, prehospital fluid)',brief:'Adult 70 kg, 45% TBSA (chest, abdomen, upper back, both front legs), burned 4 hr ago, EMS infused 2,000 mL LR before arrival. Only 4 hr remain in the first window.',
      set:{peds:false,wkg:70,wlb:false,burnMin:240,prehosp:2000,sel:{ch:'full',ab:'full',ub:'full',rlA:'dpart',llA:'dpart'},depth:'dpart'},
      tbsa:45,note:'Late-arrival trap: do NOT divide by 8. Divide (half − prehospital) by HOURS LEFT (= 4 hr).'}
  ];
  function loadCase(id){const c=CASES.find(x=>x.id===id);if(!c)return;S=Object.assign({},DEF,c.set,{level:S.level,tab:S.tab,lmode:S.lmode,caseId:id,uo:null});save();route()}

  // -------- Views --------
  function header(learn){const sum=countedCount();const t=tbsa();
    if(learn)return `<div class=bsim-head><div class=bsim-htitle><span class="pill c21">Ch 21 · Burn Simulator</span><h1>🔥 Burn math, one step at a time</h1>
        <p>Six steps: count %TBSA → 24-hr total → first-8-hr half and hours left → subtract EMS fluid → hourly rates → urine-output target. Watch a worked example, then try one. Every miss is named.</p></div></div>`;
    return `<div class=bsim-head>
      <div class=bsim-htitle><span class="pill c21">Ch 21 · Burn Simulator</span><h1>🔥 Burn simulator — tap · weigh · time · math</h1>
        <p>Learn Parkland by doing. Tap body regions → pick depth → enter weight + time + prehospital fluid. The math appears step by step, with the numbers substituted — not just a final answer.</p></div>
      <div class=bsim-live aria-live=polite>
        <div class=bsim-lv><em id=bsim_tb>${fmt(t)}</em><small>%TBSA (counted)</small></div>
        <div class=bsim-lv><em>${sum.n}</em><small>partial+ regions</small></div>
        ${sum.sup?`<div class=bsim-lv warn><em>${sum.sup}</em><small>superficial<br>(NOT counted)</small></div>`:''}
      </div>
    </div>`}

  function controls(){
    const showForm=S.level==='beg';
    return `<div class=bsim-ctrls>
      <label class=bsim-tog><input type=checkbox id=bsim_peds ${S.peds?'checked':''} onchange="BSIM.setPeds(this.checked)"><span></span><b>Peds chart</b><small>(head 18, each leg 13.5; UO 1 mL/kg/hr)</small></label>
      <label class=bsim-tog><input type=checkbox id=bsim_adv ${S.level==='adv'?'checked':''} onchange="BSIM.setLevel(this.checked?'adv':'beg')"><span></span><b>Advanced</b><small>(hide formulas · harder)</small></label>
      <button class="btn" onclick="BSIM.reset()" title="Clear tapped regions and inputs">↺ Reset</button>
      <button class="btn primary" onclick="BSIM.caseMenu()">🩺 Try a case</button>
    </div>`}

  function depthLegend(){
    return `<div class=bsim-depth role=radiogroup aria-label="Burn depth for next tap">
      <b>Next tap marks:</b>
      ${DEPTHS.map(([k,l,counted,c])=>`<label class="bsim-dp${S.depth===k?' on':''}" style="--dc:${c}"><input type=radio name=bsim_depth value="${k}" ${S.depth===k?'checked':''} onchange="BSIM.setDepth('${k}')"><span class=bsim-sw></span><em>${esc(l)}</em>${counted?'<i class=ok>counted</i>':'<i class=warn>NOT counted</i>'}</label>`).join('')}
    </div>`}

  function regionsList(){const k=Object.keys(S.sel);if(!k.length)return '<p class=bsim-empty>No regions marked yet. Tap a body region to start, or tap <b>🩺 Try a case</b>.</p>';
    const sl=slots();
    return `<ul class=bsim-list>${k.map(key=>{const d=S.sel[key];const row=DEPTHS.find(x=>x[0]===d);const counted=row[2];
      return `<li class="bsim-li${counted?'':' sup'}"><b>${esc(LAB[key])}</b><span>${sl[key]}% · ${esc(row[1])}${counted?'':' <i>(not counted)</i>'}</span>
        <button class="bsim-clr" onclick="BSIM.clear('${key}')" aria-label="Clear ${esc(LAB[key])}">✕</button></li>`}).join('')}</ul>`}

  function inputs(){
    const kg=S.wkg;const lb=Math.round(kg*2.2);
    return `<div class=bsim-ins>
      <label class=bsim-in><span>Weight</span>
        <span class=bsim-ig><input id=bsim_w type=number step=0.1 min=1 value="${kg}" oninput="BSIM.setWkg(this.value)" aria-label="Weight in kilograms"><em>kg</em></span>
        <small>${kg} kg ≈ ${lb} lb${pedsTarget()?' · <b class=warn>child-target UO</b>':''}</small>
      </label>
      <label class=bsim-in><span>Time since burn</span>
        <span class=bsim-ig><input id=bsim_t type=number step=5 min=0 max=480 value="${S.burnMin}" oninput="BSIM.setBurnMin(this.value)" aria-label="Minutes since the burn"><em>min</em></span>
        <small>${(S.burnMin/60).toFixed(2)} hr ago · <b>${hrsLeft().toFixed(2)} hr</b> left in first window</small>
        <div class=bsim-chips>
          <button class=bsim-chip onclick="BSIM.setBurnMin(0)">Now</button>
          <button class=bsim-chip onclick="BSIM.setBurnMin(30)">30 min</button>
          <button class=bsim-chip onclick="BSIM.setBurnMin(60)">1 hr</button>
          <button class=bsim-chip onclick="BSIM.setBurnMin(120)">2 hr</button>
          <button class=bsim-chip onclick="BSIM.setBurnMin(240)">4 hr</button>
        </div>
      </label>
      <label class=bsim-in><span>Prehospital fluid already given</span>
        <span class=bsim-ig><input id=bsim_ph type=number step=50 min=0 value="${S.prehosp}" oninput="BSIM.setPrehosp(this.value)" aria-label="Prehospital fluid in mL"><em>mL LR</em></span>
        <small>Subtracted from the first-8-hr half</small>
      </label>
    </div>`}

  // Step-by-step math with substituted numbers, not just answers.
  function mathOut(){
    const p=park();const adv=S.level==='adv';
    if(!p.kg||p.T<=0)return '<div class=bsim-out bsim-wait><b>Awaiting inputs.</b> Tap burned regions and set a weight to compute Parkland.</div>';
    const uoT=uoRate();
    return `<div class=bsim-out>
      <h3>Parkland math — step by step</h3>
      <div class=bsim-formula>${adv?'<b>Advanced mode:</b> formulas hidden. Try to work it from the substituted numbers alone.':'<b>Formula:</b> <code>4 mL × kg × %TBSA = 24-hr total LR</code>, then split: HALF in the first 8 hr <u>from the burn</u>, HALF over the next 16 hr. Target UO adult 0.5 mL/kg/hr, child or &lt;30 kg 1 mL/kg/hr.'}</div>
      <ol class=bsim-math>
        <li><b>24-hr total LR.</b> <span>4 mL × <b>${p.kg}</b> kg × <b>${fmt(p.T)}</b>% = <b>${fmt(p.total)} mL</b></span></li>
        <li><b>First-8-hr half.</b> <span>${fmt(p.total)} ÷ 2 = <b>${fmt(p.half)} mL</b></span></li>
        ${p.ph>0?`<li><b>Subtract prehospital fluid.</b> <span>${fmt(p.half)} − <b>${fmt(p.ph)}</b> mL = <b>${fmt(p.firstDue)} mL</b> still due in the first window</span></li>`:'<li class=bsim-dim><b>Subtract prehospital fluid.</b> <span>0 mL given → no subtraction</span></li>'}
        <li><b>Hours LEFT in the first window.</b> <span>8 hr − <b>${fmt(p.eh)}</b> hr elapsed = <b>${fmt(p.left)} hr</b> remaining</span></li>
        <li><b>Current rate.</b> <span>${fmt(p.firstDue)} mL ÷ <b>${fmt(p.left)}</b> hr = <b>${fmt(Math.round(p.rate1))} mL/hr</b> right now</span></li>
        <li><b>Next-16-hr rate.</b> <span>${fmt(p.half)} ÷ 16 = <b>${fmt(Math.round(p.rate2))} mL/hr</b></span></li>
        <li><b>Urine output target.</b> <span>${pedsTarget()?'1':'0.5'} mL/kg/hr × <b>${p.kg}</b> kg = <b>${fmt(uoT)} mL/hr</b>${pedsTarget()?' <i>(child or &lt;30 kg target)</i>':' <i>(adult target)</i>'}</span></li>
      </ol>
      ${p.eh>=7.9?'<div class=bsim-trap><b>Window about to close.</b> With less than 6 min left in the first window, a huge mL/hr rate is unsafe. Clinical teams often re-split the remaining fluid over the acute phase; the formula calculation above assumes the burn is within 8 hr.</div>':''}
      ${adv?'':`<div class=bsim-note><b>Exam standard vs. current practice.</b> The course tests Parkland: 4 mL × kg × %TBSA. Newer ABA guidance starts adults near 2 mL/kg/%TBSA, and many pediatric burn protocols use 3 mL/kg/%TBSA plus maintenance fluid. Every version is titrated to urine output.</div>`}
      ${adv?'':`<div class=bsim-trap><b>Timing trap.</b> Dividing by 8 instead of <b>${fmt(p.left)}</b> gives <b>${fmt(Math.round(p.firstDue/8))} mL/hr</b>, which delivers the first half late.</div>`}
    </div>`}

  function uoPanel(){
    const p=park();if(!p.kg||p.T<=0)return '';
    const tgt=uoRate();const fb=uoFB();
    return `<div class=bsim-uo>
      <h3>How is the client doing? (urine output feedback)</h3>
      <label class=bsim-in bsim-uoi><span>Current urine output</span>
        <span class=bsim-ig><input id=bsim_uo type=number step=1 min=0 value="${S.uo==null?'':S.uo}" oninput="BSIM.setUO(this.value)" aria-label="Current measured urine output in mL per hour"><em>mL/hr</em></span>
        <small>Target for THIS client = <b>${fmt(tgt)} mL/hr</b> (${pedsTarget()?'1':'0.5'} × ${p.kg})</small>
      </label>
      ${fb?`<div class="bsim-fb ${fb.cls}"><b>${fb.k==='low'?'↓':fb.k==='hi'?'↑':'✓'}</b><div><p>${fb.msg}</p><p><b>${fb.fix}</b></p></div></div>`:'<div class=bsim-fb bsim-wait>Enter a measured urine output to see titration guidance.</div>'}
    </div>`}

  function caseCheck(){
    if(!S.caseId)return '';
    const c=CASES.find(x=>x.id===S.caseId);if(!c)return '';
    const p=park();const T=tbsa();const okTbsa=Math.abs(T-c.tbsa)<=0.5;
    return `<div class="bsim-case ${okTbsa?'ok':'warn'}">
      <b>Case loaded: ${esc(c.title)}</b>
      <p>${esc(c.brief)}</p>
      <p><b>Expected %TBSA:</b> ${fmt(c.tbsa)}% · <b>Your tapped %TBSA:</b> ${fmt(T)}% ${okTbsa?'✓':'(check which regions you included)'}</p>
      <p><b>Expected Parkland:</b> 4 × ${c.set.wkg} × ${fmt(c.tbsa)} = <b>${fmt(4*c.set.wkg*c.tbsa)} mL</b> over 24 hr; first-8-hr half = <b>${fmt(2*c.set.wkg*c.tbsa)} mL</b>${c.set.prehosp?` − ${fmt(c.set.prehosp)} prehospital = <b>${fmt(2*c.set.wkg*c.tbsa-c.set.prehosp)} mL</b> owed; ÷ <b>${fmt(Math.max(0.25,8-c.set.burnMin/60))} hr</b> left = <b>${fmt(Math.round((2*c.set.wkg*c.tbsa-c.set.prehosp)/Math.max(0.25,8-c.set.burnMin/60)))} mL/hr</b>`:`; ÷ <b>${fmt(Math.max(0.25,8-c.set.burnMin/60))} hr</b> left = <b>${fmt(Math.round(2*c.set.wkg*c.tbsa/Math.max(0.25,8-c.set.burnMin/60)))} mL/hr</b>`} now.</p>
      <p class=bsim-note><b>Teaching point:</b> ${esc(c.note)}</p>
      <button class=btn onclick="BSIM.clearCase()">Clear case & keep my values</button>
    </div>`}

  function tabs(){const l=S.tab==='learn';
    return `<div class=bl-tabs role=tablist aria-label="Burn simulator mode"><button role=tab aria-selected="${l}" class="${l?'on':''}" onclick="BSIM.setTab('learn')">📘 Learn the math<small>step by step</small></button><button role=tab aria-selected="${!l}" class="${!l?'on':''}" onclick="BSIM.setTab('sandbox')">🧪 Free sandbox<small>tap · weigh · time</small></button></div>`}
  function learnView(){return `${header(true)}${tabs()}
      <div class=bsim-ctrls><label class=bsim-tog><input type=checkbox id=bsim_adv ${S.level==='adv'?'checked':''} onchange="BSIM.setLevel(this.checked?'adv':'beg')"><span></span><b>Advanced</b><small>(hide formulas)</small></label></div>
      <div id=bl-root class=bl-root></div>`}
  function view(){
    if(S.tab==='learn')return learnView();
    return `${header()}${tabs()}
      ${controls()}
      <div class=bsim-grid>
        <div class=card>
          <h3>1. Mark burned regions on the body</h3>
          ${depthLegend()}
          ${bodySVG()}
          <div class=bsim-key><span>Tap a region (or press Enter when focused) to apply the chosen depth. Tap again to clear.</span></div>
          ${regionsList()}
        </div>
        <div class=card>
          <h3>2. Enter weight, time of burn, prehospital fluid</h3>
          ${inputs()}
          <h3>3. Parkland math + urine output target</h3>
          ${mathOut()}
          ${uoPanel()}
          ${caseCheck()}
        </div>
      </div>`}

  // ======================================================================
  // LEARN MODE — guided six-step Parkland stepper + worked examples (Lia 12/3: "You did not teach the burn math well").
  // Two modes share one patient generator and one step spec:
  //   worked = the app solves each step with the numbers substituted and says WHY ("Show me");
  //   try    = the student enters each step; every miss is diagnosed against the common specific mistakes and named.
  // Steps: 1 %TBSA · 2 24-hr total · 3 first-8-hr half + hours LEFT (clock starts at the BURN) · 4 subtract prehospital fluid
  //        · 5 hourly rates (now / next 16 hr) · 6 urine-output target + titrate up/down.
  // Each step is graded against the CORRECT upstream value so one early slip does not cascade.
  // Patients come from a seeded PRNG (seed shown) so a case is replayable and testable. Weights are multiples of 5 kg so the
  // arithmetic stays clean; 40% of adults are given in lb to teach the lb → kg conversion.
  // ======================================================================
  function mulberry(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
  function sumSel(sel,sl,countAll){let t=0;for(const k in sel){const row=DEPTHS.find(x=>x[0]===sel[k]);if(!row)continue;if(countAll||row[2])t+=sl[k]||0}return Math.round(t*100)/100}
  function genPatient(seed){
    const r=mulberry(seed);const pk=a=>a[Math.floor(r()*a.length)];
    const peds=r()<0.3;
    const kg=peds?pk([10,15,20,25]):pk([55,60,65,70,75,80,85,90,95]);
    const lb=(!peds&&r()<0.4)?Math.round(kg*2.2):null;
    const sl=peds?PEDS:ADULT;const keys=Object.keys(sl).filter(k=>k!=='pe');
    let sel,T,tries=0;
    do{sel={};const n=3+Math.floor(r()*3);const pool=keys.slice();
      for(let i=0;i<n&&pool.length;i++){const k=pool.splice(Math.floor(r()*pool.length),1)[0];sel[k]=pk(['sup','spart','dpart','full','spart','dpart'])}
      T=sumSel(sel,sl,false);tries++}
    while((T<9||T>(peds?36:60)||!Object.values(sel).some(d=>d==='sup')&&tries<40)&&tries<60);
    const burnMin=pk([30,60,90,120,180,240]);
    const total=4*kg*T,half=total/2;
    let ph=0;if(burnMin>=60&&r()<0.7){const step=peds?50:250;const cap=Math.floor(half*0.6/step);ph=cap>0?step*(1+Math.floor(r()*Math.min(cap,peds?6:8))):0}
    const left=8-burnMin/60,due=half-ph;
    const uoT=kg*(peds?1:0.5);const cls=pk(['low','ok','hi']);
    const uo=Math.round(cls==='low'?uoT*0.5:cls==='hi'?uoT*1.8:uoT);
    return {seed,peds,kg,lb,sel,burnMin,ph,uo,uoCls:cls,
      E:{T,Tall:sumSel(sel,sl,true),Tother:sumSel(sel,peds?ADULT:PEDS,false),total,half,left,due,rate1:due/left,rate2:half/16,uoT,eh:burnMin/60}}}
  const near=(v,x,tol)=>Math.abs(v-x)<=tol;
  const tolR=x=>Math.max(2,Math.abs(x)*0.015);   // rate / volume tolerance
  const hrTxt=m=>m%60===0?(m/60)+' hr':fmt(m/60)+' hr ('+m+' min)';
  // The step spec. Each step: id, title, why, formula, fields[{id,label,unit,ans,tol}] and diag(vals) → [{field,ok,msg}].
  function stepsFor(pt){const E=pt.E,kgTxt=pt.lb?`${fmt(pt.lb)} lb ÷ 2.2 = <b>${pt.kg} kg</b>`:`<b>${pt.kg} kg</b>`;
    const chart=pt.peds?'peds':'adult';
    return [
    {id:'tbsa',title:'Count the burn (%TBSA)',
      why:'Only <b>partial-thickness and deeper</b> burns count toward fluid. Superficial (1st-degree, sunburn) burns are left out. Use the chart that fits the patient: adult rule of nines, or the peds chart (bigger head, smaller legs).',
      formula:'<code>%TBSA = sum of each marked region (partial + full thickness only)</code>',
      fields:[{id:'v',label:'%TBSA to count',unit:'%',ans:E.T,tol:0.5}],
      worked:()=>`${Object.keys(pt.sel).map(k=>{const row=DEPTHS.find(x=>x[0]===pt.sel[k]);return `${esc(LAB[k])} ${slots2(pt)[k]}% ${row[2]?'<b>counts</b>':'<i>superficial — skip</i>'}`}).join(' · ')}<br>Counted total = <b>${fmt(E.T)}%</b>`,
      diag:v=>{const a=v.v;if(near(a,E.T,0.5))return[{field:'v',ok:true}];
        if(E.Tall!==E.T&&near(a,E.Tall,0.5))return[{field:'v',ok:false,msg:`<b>Mistake: counted the superficial burn.</b> ${fmt(E.Tall)}% includes 1st-degree regions. Superficial burns do NOT count; the counted total is lower.`}];
        if(E.Tother!==E.T&&near(a,E.Tother,0.5))return[{field:'v',ok:false,msg:`<b>Mistake: wrong chart.</b> That total comes from the ${pt.peds?'adult':'peds'} chart. This patient is ${pt.peds?'a child (<30 kg) → use the peds chart (head 18, legs 13.5 each)':'an adult → use the adult rule of nines (head 9, legs 18 each)'}.`}];
        return[{field:'v',ok:false,msg:a>E.T?`Too high. Re-add only the partial- and full-thickness regions, using the ${chart} chart values.`:`Too low. A counted region may be missing. Re-add every partial- and full-thickness region.`}]}},
    {id:'total',title:'24-hour total LR',
      why:'Parkland: <b>4 mL × kg × %TBSA</b> over 24 hr. Weight must be in <b>kg</b>.',
      formula:'<code>4 mL × kg × %TBSA = 24-hr total</code>',
      fields:[{id:'v',label:'24-hr total',unit:'mL',ans:E.total,tol:tolR(E.total)}],
      worked:()=>`Weight: ${kgTxt}<br>4 × ${pt.kg} × ${fmt(E.T)} = <b>${fmt(E.total)} mL</b> in 24 hr`,
      diag:v=>{const a=v.v;if(near(a,E.total,tolR(E.total)))return[{field:'v',ok:true}];let m;
        if(pt.lb&&near(a,4*pt.lb*E.T,tolR(E.total)*2))m='<b>Mistake: used pounds.</b> The formula needs kg. Convert first: lb ÷ 2.2.';
        else if(near(a,E.total/2,tolR(E.total)))m='<b>Mistake: gave only half</b> (the first-8-hr portion; it is also what a 2 mL/kg/% rate would give). This step is the full 24-hr total at the Parkland <b>4 mL</b>.';
        else if(near(a,2*pt.kg*E.T,tolR(E.total)))m='<b>Mistake: used 2 mL.</b> 2 mL/kg/% is the newer ABA / modified-Brooke starting rate. This course tests <b>Parkland: 4 mL</b>.';
        else if(near(a,3*pt.kg*E.T,tolR(E.total)))m='<b>Mistake: used 3 mL.</b> 3 mL/kg/% is a common pediatric protocol factor (plus maintenance). The Parkland formula is <b>4 mL</b>.';
        else if(near(a,4*E.T,E.T))m='<b>Mistake: forgot the weight.</b> Multiply by kg too.';
        else m=`Check the setup: 4 × kg × %TBSA with kg = ${pt.kg} and %TBSA = ${fmt(E.T)}.`;
        return[{field:'v',ok:false,msg:m}]}},
    {id:'half',title:'First-8-hr half + hours LEFT',
      why:'Give <b>half</b> in the first 8 hr, and the 8-hr clock starts at the <b>time of the BURN</b>, not at arrival. Hours left = 8 − hours since the burn.',
      formula:'<code>half = total ÷ 2 &nbsp;·&nbsp; hours left = 8 − hours since burn</code>',
      fields:[{id:'half',label:'First-8-hr half',unit:'mL',ans:E.half,tol:tolR(E.half)},{id:'left',label:'Hours LEFT in the window',unit:'hr',ans:E.left,tol:0.05}],
      worked:()=>`${fmt(E.total)} ÷ 2 = <b>${fmt(E.half)} mL</b> for the first window<br>Burned ${hrTxt(pt.burnMin)} ago → 8 − ${fmt(E.eh)} = <b>${fmt(E.left)} hr left</b>`,
      diag:v=>{const o=[];
        if(near(v.half,E.half,tolR(E.half)))o.push({field:'half',ok:true});
        else o.push({field:'half',ok:false,msg:near(v.half,E.total,tolR(E.total))?'<b>Mistake: gave the whole 24-hr total.</b> Only HALF goes in the first window.':'Half of the 24-hr total is the first-window amount.'});
        if(near(v.left,E.left,0.05))o.push({field:'left',ok:true});
        else o.push({field:'left',ok:false,msg:near(v.left,8,0.05)?'<b>Mistake: started the 8-hour clock at arrival.</b> It starts when the patient was BURNED. Subtract the time already passed.':near(v.left,E.eh,0.05)?'<b>Mistake: gave hours elapsed.</b> You need hours <u>left</u> = 8 − elapsed.':`Hours left = 8 − ${fmt(E.eh)} elapsed.`});
        return o}},
    {id:'due',title:'Subtract prehospital fluid',
      why:'Fluid EMS already gave counts toward the first-window half. Subtract it from the <b>first-8-hr half</b> (not the 24-hr total).',
      formula:'<code>still due = first-8-hr half − prehospital fluid</code>',
      fields:[{id:'v',label:'Still due in the first window',unit:'mL',ans:E.due,tol:tolR(E.due)}],
      worked:()=>pt.ph>0?`${fmt(E.half)} − ${fmt(pt.ph)} = <b>${fmt(E.due)} mL</b> still due`:`No prehospital fluid → nothing to subtract. Still due = <b>${fmt(E.due)} mL</b>`,
      diag:v=>{const a=v.v;if(near(a,E.due,tolR(E.due)))return[{field:'v',ok:true}];let m;
        if(pt.ph>0&&near(a,E.half,tolR(E.half)))m='<b>Mistake: forgot to subtract the prehospital fluid.</b>';
        else if(pt.ph>0&&near(a,E.total-pt.ph,tolR(E.total)))m='<b>Mistake: subtracted from the 24-hr total.</b> Subtract it from the first-8-hr half.';
        else if(pt.ph>0&&near(a,E.half+pt.ph,tolR(E.half)))m='<b>Mistake: added instead of subtracted.</b> Fluid already given reduces what is still owed.';
        else m=`Still due = first-8-hr half (${fmt(E.half)}) − prehospital (${fmt(pt.ph)}).`;
        return[{field:'v',ok:false,msg:m}]}},
    {id:'rate',title:'Hourly rates',
      why:'Spread what is still due over the hours <b>LEFT</b> (not 8). The second half runs over the next 16 hr.',
      formula:'<code>now = still due ÷ hours left &nbsp;·&nbsp; next 16 hr = half ÷ 16</code>',
      fields:[{id:'r1',label:'Rate now (first window)',unit:'mL/hr',ans:E.rate1,tol:tolR(E.rate1)},{id:'r2',label:'Rate for the next 16 hr',unit:'mL/hr',ans:E.rate2,tol:tolR(E.rate2)}],
      worked:()=>`${fmt(E.due)} ÷ ${fmt(E.left)} hr = <b>${fmt(Math.round(E.rate1))} mL/hr</b> now<br>${fmt(E.half)} ÷ 16 = <b>${fmt(Math.round(E.rate2))} mL/hr</b> for hours 8–24`,
      diag:v=>{const o=[];
        if(near(v.r1,E.rate1,tolR(E.rate1)))o.push({field:'r1',ok:true});
        else{let m;const t=tolR(E.rate1);
          if(near(v.r1,E.due/8,t)&&Math.abs(E.left-8)>0.01)m='<b>Mistake: divided by 8.</b> Divide by the hours LEFT in the window, because the clock started at the burn.';
          else if(pt.ph>0&&near(v.r1,E.half/E.left,t))m='<b>Mistake: skipped the prehospital subtraction.</b> Divide the amount still due, not the full half.';
          else if(near(v.r1,E.total/E.left,t))m='<b>Mistake: used the 24-hr total.</b> Only the first-window amount goes over the hours left.';
          else m=`Rate now = still due (${fmt(E.due)}) ÷ hours left (${fmt(E.left)}).`;
          o.push({field:'r1',ok:false,msg:m})}
        if(near(v.r2,E.rate2,tolR(E.rate2)))o.push({field:'r2',ok:true});
        else o.push({field:'r2',ok:false,msg:near(v.r2,E.total/16,tolR(E.total/16))?'<b>Mistake: used the whole 24-hr total.</b> The second HALF runs over 16 hr.':near(v.r2,E.total/24,tolR(E.total/24))?'<b>Mistake: averaged over 24 hr.</b> Fluid is front-loaded; the second half goes over 16 hr.':`Next 16 hr = half (${fmt(E.half)}) ÷ 16.`});
        return o}},
    {id:'uo',title:'Urine-output target + titrate',
      why:`Urine output is the bedside check that the rate is right. Target <b>${pt.peds||pt.kg<30?'1':'0.5'} mL/kg/hr</b> (${pt.peds||pt.kg<30?'child or under 30 kg':'adult'}). Low → increase the LR rate. High → decrease it. On target → keep it.`,
      formula:'<code>target = 0.5 mL/kg/hr (adult) or 1 mL/kg/hr (child / &lt;30 kg) × kg</code>',
      fields:[{id:'t',label:'Urine-output target',unit:'mL/hr',ans:E.uoT,tol:Math.max(0.6,E.uoT*0.03)},{id:'a',type:'choice',label:`Measured urine output is ${pt.uo} mL/hr. What now?`,
        opts:[['up','Increase the LR rate'],['keep','Keep the current rate'],['down','Decrease the LR rate']],ans:pt.uoCls==='low'?'up':pt.uoCls==='hi'?'down':'keep'}],
      worked:()=>`${pt.peds||pt.kg<30?'1':'0.5'} × ${pt.kg} kg = <b>${fmt(E.uoT)} mL/hr</b><br>Measured ${pt.uo} mL/hr is ${pt.uoCls==='low'?'<b>below</b> target → hypovolemia → <b>increase</b> the LR rate (small steps, recheck in 1 hr)':pt.uoCls==='hi'?'<b>above</b> target → over-resuscitation risk → <b>decrease</b> the LR rate, recheck':'<b>on</b> target → <b>keep</b> the rate and keep trending HR, BP, LOC'}`,
      diag:v=>{const o=[];const ans=pt.uoCls==='low'?'up':pt.uoCls==='hi'?'down':'keep';
        if(near(v.t,E.uoT,Math.max(0.6,E.uoT*0.03)))o.push({field:'t',ok:true});
        else{const alt=pt.kg*(pt.peds||pt.kg<30?0.5:1);
          o.push({field:'t',ok:false,msg:near(v.t,alt,0.6)?(pt.peds||pt.kg<30?'<b>Mistake: used the adult factor.</b> A child or any patient under 30 kg needs <b>1 mL/kg/hr</b>.':'<b>Mistake: used the child factor.</b> An adult target is <b>0.5 mL/kg/hr</b>.'):`Target = ${pt.peds||pt.kg<30?'1':'0.5'} mL/kg/hr × ${pt.kg} kg.`})}
        if(v.a===ans)o.push({field:'a',ok:true});
        else o.push({field:'a',ok:false,msg:ans==='up'?'<b>Mistake:</b> urine output is BELOW target. That means underperfusion, so the LR rate goes UP.':ans==='down'?'<b>Mistake:</b> urine output is ABOVE target. That risks over-resuscitation (edema, compartment problems), so the rate comes DOWN.':'<b>Mistake:</b> urine output is within the target range. No change needed.'});
        return o}}]}
  function slots2(pt){return pt.peds?PEDS:ADULT}

  // -------- Learn state (in memory; mode + tab persist) --------
  let LRN=null;
  function newPatient(seed){const sd=seed!=null?seed>>>0:(Math.floor(Math.random()*1e9)+1);
    LRN={seed:sd,pt:genPatient(sd),i:0,tries:{},first:{},shown:{},assisted:{},vals:{}}}
  function ensureLRN(){if(!LRN)newPatient();return LRN}
  function patientCard(pt){
    const dp=Object.keys(pt.sel);
    const facts=[`<li><b>Who:</b> ${pt.peds?'Child':'Adult'} · weight <b>${pt.lb?fmt(pt.lb)+' lb':pt.kg+' kg'}</b></li>`,
      `<li><b>Burned:</b> <b>${hrTxt(pt.burnMin)} ago</b>, arriving now</li>`,
      `<li><b>EMS fluid before arrival:</b> <b>${pt.ph>0?fmt(pt.ph)+' mL LR':'none'}</b></li>`,
      `<li><b>Chart to use:</b> ${pt.peds?'peds (head 18, legs 13.5 each)':'adult rule of nines'}</li>`].join('');
    const regs=dp.map(k=>{const row=DEPTHS.find(x=>x[0]===pt.sel[k]);return `<li class="${row[2]?'':'sup'}"><b>${esc(LAB[k])}</b> ${slots2(pt)[k]}% · ${esc(row[1])}${row[2]?'':' <i>(not counted)</i>'}</li>`}).join('');
    return `<div class="card bl-pt"><div class=bl-pt-h><b>Patient</b><span class=small>case #${LRN.seed}</span></div>
      <div class=bl-pt-b>${bodySVGx(pt.sel,pt.peds,true)}<div class=bl-pt-t><ul class=bl-facts>${facts}</ul><div class=bl-reg-h>Burned regions</div><ul class=bl-regs>${regs}</ul></div></div></div>`}
  function stepper(L,spec){
    return `<ol class=bl-steps aria-label="Parkland steps">${spec.map((s,i)=>`<li class="bl-sp${i<L.i?' done':''}${i===L.i?' cur':''}" ${i===L.i?'aria-current=step':''}><span>${i<L.i?'✓':i+1}</span><em>${esc(s.title.replace(/ \(.*\)/,''))}</em></li>`).join('')}</ol>`}
  function fieldsHTML(s,L){return s.fields.map(f=>{
    if(f.type==='choice')return `<div class=bl-f><span class=bl-fl>${f.label}</span><div class=bl-choice role=radiogroup>${f.opts.map(([k,l])=>`<button type=button class="bl-cb${L.vals.a===k?' on':''}" role=radio aria-checked="${L.vals.a===k}" data-k="${k}">${l}</button>`).join('')}</div><div class=bl-ff data-f="${f.id}"></div></div>`;
    const v=L.vals[f.id];return `<label class=bl-f><span class=bl-fl>${f.label}</span><span class=bsim-ig><input class=bl-in data-f="${f.id}" type=number inputmode=decimal step=any value="${v==null?'':v}" aria-label="${esc(f.label)}"><em>${f.unit}</em></span><span class=bl-ff data-f="${f.id}"></span></label>`}).join('')}
  function paintLearn(){const root=document.getElementById('bl-root');if(!root)return;const L=ensureLRN(),pt=L.pt,spec=stepsFor(pt);const worked=S.lmode==='worked';
    const done=L.i>=spec.length;
    const head=`<div class=bl-modes role=tablist><button role=tab aria-selected="${worked}" class="${worked?'on':''}" onclick="BSIM.setLMode('worked')">👀 Show me a worked example</button><button role=tab aria-selected="${!worked}" class="${!worked?'on':''}" onclick="BSIM.setLMode('try')">✍️ Your turn</button><button class=btn onclick="BSIM.nextPatient()">🎲 New patient</button></div>`;
    let stage='';
    if(done){
      const n=spec.length,got=Object.keys(L.first).filter(k=>L.first[k]).length,asst=Object.keys(L.assisted).length;
      stage=`<div class="card bl-sum"><h3>${worked?'Worked example complete':'Patient done'}</h3>
        <table class=bl-tab><tbody>${spec.map(s=>`<tr><td><b>${esc(s.title)}</b></td><td>${s.worked()}</td></tr>`).join('')}</tbody></table>
        ${worked?'':`<p class=bl-score><b>${got}/${n}</b> steps right on the first try${asst?` · ${asst} used “Show me”`:''}.</p>`}
        <div class=bl-callout><b>Why this exam standard?</b> Parkland (4 mL/kg/%TBSA) is the formula the course tests. Newer ABA guidance starts adults near 2 mL/kg/%TBSA and many pediatric burn protocols use 3 mL/kg/%TBSA plus maintenance fluid; every version is then titrated to urine output. Rule of thumb for titration: low → up, high → down, small steps (many protocols use about 10% per hour), recheck in an hour.</div>
        <div class=bl-act><button class="btn primary" onclick="BSIM.nextPatient()">🎲 Another patient</button><button class=btn onclick="BSIM.setLMode('${worked?'try':'worked'}')">${worked?'Try one yourself →':'See a worked example'}</button></div></div>`;
    }else{
      const s=spec[L.i];const adv=S.level==='adv';
      if(worked){
        stage=`<div class="card bl-step"><div class=bl-sh><span class=bl-num>${L.i+1}</span><h3>${esc(s.title)}</h3></div>
          <p class=bl-why>${s.why}</p>${adv?'':`<div class=bl-formula>${s.formula}</div>`}
          <div class="bl-ok bl-solved"><b>Worked:</b><p>${s.worked()}</p></div>
          <div class=bl-act><button class="btn primary" id=bl-next>${L.i+1<spec.length?'Next step →':'Finish'}</button></div></div>`;
      }else{
        const t=L.tries[s.id]||0;const hintOn=L.shown[s.id];
        stage=`<div class="card bl-step"><div class=bl-sh><span class=bl-num>${L.i+1}</span><h3>${esc(s.title)}</h3></div>
          <p class=bl-why>${s.why}</p>${adv?'':`<div class=bl-formula>${s.formula}</div>`}
          <div class=bl-fields>${fieldsHTML(s,L)}</div>
          <div id=bl-fb class=bl-fb aria-live=polite></div>
          ${hintOn?`<div class="bl-ok bl-hintbox"><b>Substituted:</b><p>${s.worked()}</p></div>`:''}
          <div class=bl-act><button class="btn primary" id=bl-chk>Check</button><button class=btn id=bl-hint>${hintOn?'Hide the worked step':(t?'Show me this step':'Hint: show the worked step')}</button></div></div>`;
      }
    }
    root.innerHTML=head+patientCard(pt)+stepper(L,spec)+stage;
    wireLearn(spec);
  }
  function wireLearn(spec){const L=LRN,root=document.getElementById('bl-root');if(!root)return;
    const nxt=root.querySelector('#bl-next');if(nxt)nxt.onclick=()=>{L.i++;paintLearn();scrollStep()};
    const s=spec[L.i];if(!s||S.lmode==='worked')return;
    root.querySelectorAll('.bl-in').forEach(el=>{el.oninput=()=>{L.vals[el.dataset.f]=el.value===''?undefined:parseFloat(el.value)};el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check(spec)}}});
    root.querySelectorAll('.bl-cb').forEach(b=>b.onclick=()=>{L.vals.a=b.dataset.k;root.querySelectorAll('.bl-cb').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)})});
    const c=root.querySelector('#bl-chk');if(c)c.onclick=()=>check(spec);
    const h=root.querySelector('#bl-hint');if(h)h.onclick=()=>{L.shown[s.id]=!L.shown[s.id];if(L.shown[s.id])L.assisted[s.id]=1;paintLearn()};
  }
  function scrollStep(){const e=document.querySelector('.bl-steps');if(e&&e.scrollIntoView)e.scrollIntoView({behavior:'smooth',block:'nearest'})}
  function check(spec){const L=LRN,s=spec[L.i];if(!s)return;
    const vals={};let missing=false;
    s.fields.forEach(f=>{if(f.type==='choice'){if(!L.vals.a)missing=true;vals.a=L.vals.a}else{const v=L.vals[f.id];if(v==null||isNaN(v))missing=true;vals[f.id]=v}});
    const fb=document.getElementById('bl-fb');
    if(missing){fb.innerHTML='<div class="bl-no">Fill in every box first.</div>';return}
    L.tries[s.id]=(L.tries[s.id]||0)+1;
    const res=s.diag(vals);const allOk=res.every(r=>r.ok);
    document.querySelectorAll('.bl-ff').forEach(e=>e.innerHTML='');
    res.forEach(r=>{const e=document.querySelector(`.bl-ff[data-f="${r.field}"]`);if(e)e.innerHTML=r.ok?'<span class=bl-tick>✓ correct</span>':`<span class=bl-x>${r.msg}</span>`});
    if(allOk){
      if(L.first[s.id]==null){L.first[s.id]=(L.tries[s.id]===1&&!L.assisted[s.id]);if(L.first[s.id]&&typeof Gx!=='undefined')Gx.award(1,1,null)}
      fb.innerHTML=`<div class="bl-ok"><b>Correct.</b><p>${s.worked()}</p></div><div class=bl-act><button class="btn primary" id=bl-go>${L.i+1<spec.length?'Next step →':'Finish'}</button></div>`;
      document.querySelectorAll('.bl-in,.bl-cb,#bl-chk').forEach(e=>e.disabled=true);
      const go=document.getElementById('bl-go');go.onclick=()=>{L.i++;paintLearn();scrollStep()};go.focus({preventScroll:true});
    }else{L.first[s.id]=L.first[s.id]||false;
      fb.innerHTML=`<div class="bl-no"><b>Not yet.</b> Fix the box${res.filter(r=>!r.ok).length>1?'es':''} marked below, then Check again.${(L.tries[s.id]||0)>=2?' Still stuck? Use <b>Show me this step</b>.':''}</div>`}
  }
  function setLMode(m){S.lmode=m==='try'?'try':'worked';save();const L=ensureLRN();L.i=0;L.tries={};L.first={};L.shown={};L.assisted={};L.vals={};route()}
  function nextPatient(seed){newPatient(seed);route()}
  function setTab(t){S.tab=t==='sandbox'?'sandbox':'learn';save();route()}

  // -------- Event wiring (after render) --------
  function after(){
    // Click/keyboard on SVG regions.
    if(S.tab==='learn'){paintLearn();return}
    const svg=document.querySelector('.bsim-body:not(.bsim-ro)');
    if(svg){const handle=(e,k)=>{e.preventDefault();toggleRegion(k)};
      svg.querySelectorAll('.bsim-zone').forEach(el=>{
        const k=el.dataset.k;
        el.addEventListener('click',e=>handle(e,k));
        el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')handle(e,k)});
      });
    }
  }

  // -------- Mutators --------
  function toggleRegion(k){if(!LAB[k])return;if(S.sel[k])delete S.sel[k];else S.sel[k]=S.depth;save();if(typeof Gx!=='undefined')Gx.award(1,1,null);route()}
  function clearRegion(k){delete S.sel[k];save();route()}
  function reset(){S=Object.assign({},DEF,{level:S.level,peds:S.peds,tab:S.tab,lmode:S.lmode});save();route()}
  function setPeds(v){S.peds=!!v;save();route()}
  function setLevel(v){S.level=v==='adv'?'adv':'beg';save();route()}
  function setDepth(v){if(!DEPTH_IDX.hasOwnProperty(v))return;S.depth=v;save();
    const el=document.querySelector('.bsim-depth');if(el)el.outerHTML=depthLegend();after()}
  function setWkg(v){const n=parseFloat(v);if(isNaN(n)||n<=0)return;S.wkg=n;save();repaintSide()}
  function setBurnMin(v){const n=Math.max(0,Math.min(480,parseInt(v)||0));S.burnMin=n;save();repaintSide();const el=document.getElementById('bsim_t');if(el)el.value=n}
  function setPrehosp(v){const n=Math.max(0,parseInt(v)||0);S.prehosp=n;save();repaintSide()}
  function setUO(v){const n=v===''?null:+v;S.uo=n;save();repaintSide()}
  function clearCase(){S.caseId=null;save();repaintSide()}
  // Full re-render but preserve focus on the input the user is typing in.
  function repaintSide(){const focus=document.activeElement;const id=focus&&focus.id;const pos=focus&&typeof focus.selectionStart==='number'?focus.selectionStart:null;
    route();if(id){const e=document.getElementById(id);if(e){e.focus({preventScroll:true});if(pos!=null&&e.setSelectionRange){try{e.setSelectionRange(pos,pos)}catch{}}}}}

  function caseMenu(){const host=document.querySelector('.bsim-case-menu');if(host){host.remove();return}
    const div=document.createElement('div');div.className='bsim-case-menu';
    div.innerHTML=`<div class=bsim-case-h><b>Try a case</b><button class=btn onclick="BSIM.caseMenu()">Close</button></div>
      <div class=bsim-case-grid>${CASES.map(c=>`<button class=bsim-case-card onclick="BSIM.loadCase('${c.id}')"><b>${esc(c.title)}</b><small>${esc(c.brief)}</small></button>`).join('')}</div>`;
    document.querySelector('.wrap').prepend(div);div.scrollIntoView({behavior:'smooth',block:'start'})}

  return {setTab,setLMode,nextPatient,view,after,toggleRegion,clear:clearRegion,reset,setPeds,setLevel,setDepth,setWkg,setBurnMin,setPrehosp,setUO,caseMenu,loadCase,clearCase,
    // test hooks
    _gen:genPatient,_goto:(i)=>{const L=ensureLRN();L.i=i;L.tries={};L.vals={};paintLearn()},_steps:stepsFor,_lrn:()=>LRN,_tbsa:tbsa,_park:park,_pedsTarget:pedsTarget,_uoRate:uoRate,_S:()=>S,_CASES:CASES}
})();

VIEWS.burnsim=()=>BSIM.view();
VIEWS.burnsim.after=()=>BSIM.after();
