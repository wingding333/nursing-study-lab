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
  const DEF={tab:'sim',lmode:'worked',focus:false,peds:false,level:'beg',sel:{},depth:'spart',wkg:70,wlb:false,burnMin:30,prehosp:0,uo:null,caseId:null};
  let S=Object.assign({},DEF,store.get('burnsim',{})||{});
  // Normalize loaded state so bad storage doesn't break.
  if(!S.sel||typeof S.sel!=='object')S.sel={};
  if(S.tab!=='sandbox'&&S.tab!=='learn')S.tab='sim';if(S.lmode!=='try')S.lmode='worked';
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

  function tabs(){const t=S.tab;const B=(k,ic,l,sm)=>`<button role=tab aria-selected="${t===k}" class="${t===k?'on':''}" onclick="BSIM.setTab('${k}')">${ic} ${l}<small>${sm}</small></button>`;
    return `<div class=bl-tabs role=tablist aria-label="Burn simulator mode">${B('sim','🏥','Run the scenario','5 objectives')}${B('learn','📘','Learn the math','step by step')}${B('sandbox','🧪','Free sandbox','tap · weigh · time')}</div>`}
  function learnView(){return `${sceneHTML()}${tabs()}
      <div class=bsim-ctrls><label class=bsim-tog><input type=checkbox id=bsim_adv ${S.level==='adv'?'checked':''} onchange="BSIM.setLevel(this.checked?'adv':'beg')"><span></span><b>Advanced</b><small>(hide formulas)</small></label></div>
      <div id=bl-root class=bl-root></div>`}
  function view(){
    if(S.tab==='learn')return learnView();
    if(S.tab==='sim')return `${sceneHTML()}${tabs()}${simView()}`;
    return `${sceneHTML()}${header()}${tabs()}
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
    wireLearn(spec);brief();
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
  function setTab(t){S.tab=t==='sandbox'?'sandbox':t==='learn'?'learn':'sim';save();route()}

  // ======================================================================
  // SCENE + LIVE SCENARIO (rebuilt 12/6 to Lia's reference direction: premium sim-lab HUD).
  // Scene = layered CSS/SVG burn-unit (ceiling lights, bed + patient silhouette, IV pole, pump) with frosted-glass HUD panels:
  // top bar (scenario chip, timer + pause, team/mode chip, Focus toggle, XP), briefing + objectives (x/5), live monitor (canvas).
  // The Parkland/%TBSA arithmetic is the SAME engine as Learn mode (genPatient + stepsFor diag), so every miss is still named.
  // PERF ADR: one small canvas (ECG + pleth) drawn incrementally at <=30 fps with zero per-frame allocation; one 1 Hz interval
  // for the clock/vitals text. Both stop themselves when the stage leaves the DOM. Focus mode / calm / reduced-motion: no rAF,
  // no CSS animation (monitor redraws once a second).
  // ======================================================================
  const lowMo=()=>!!S.focus||document.documentElement.classList.contains('calm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
  const ART=`<svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid slice" focusable=false>
<defs><linearGradient id=bsw x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#3a5276"/><stop offset=1 stop-color="#1a2a45"/></linearGradient>
<linearGradient id=bsf x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#3b4d6b"/><stop offset=1 stop-color="#0d1626"/></linearGradient>
<linearGradient id=bsc x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#e0efff" stop-opacity=".5"/><stop offset=1 stop-color="#dbeafe" stop-opacity="0"/></linearGradient>
<linearGradient id=bsm x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#e2e8f0"/><stop offset=1 stop-color="#94a3b8"/></linearGradient>
<linearGradient id=bsb x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#9db4d3"/><stop offset=1 stop-color="#5b7396"/></linearGradient>
<radialGradient id=bsg><stop offset=0 stop-color="#fff" stop-opacity=".6"/><stop offset=1 stop-color="#fff" stop-opacity="0"/></radialGradient>
<filter id=bsbl x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=7 /></filter></defs>
<rect width=1200 height=340 fill="url(#bsw)"/><rect y=330 width=1200 height=130 fill="url(#bsf)"/>
<g filter="url(#bsbl)" opacity=".7"><rect x=30 y=120 width=150 height=210 rx=10 fill="#33506f"/><rect x=210 y=150 width=110 height=180 rx=10 fill="#2a4560"/><rect x=60 y=60 width=240 height=44 rx=8 fill="#3b6b86" opacity=".55"/></g>
<g opacity=".16" stroke="#bfdbfe" stroke-width=2>${[...Array(9)].map((_,i)=>`<line x1=1010 x2=1170 y1=${70+i*14} y2=${70+i*14}/>`).join('')}</g>
<g><polygon points="150,0 330,0 300,16 180,16" fill="#eef5ff"/><polygon points="500,0 720,0 686,16 534,16" fill="#eef5ff"/><polygon points="880,0 1060,0 1030,16 910,16" fill="#eef5ff"/></g>
<g><polygon points="180,16 300,16 470,330 20,330" fill="url(#bsc)" opacity=".6"/><polygon points="534,16 686,16 880,330 340,330" fill="url(#bsc)" opacity=".75"/><polygon points="910,16 1030,16 1180,330 760,330" fill="url(#bsc)" opacity=".5"/></g>
<ellipse cx=610 cy=360 rx=300 ry=26 fill="url(#bsg)" opacity=".35"/><ellipse cx=745 cy=420 rx=300 ry=22 fill="#000" opacity=".45" filter="url(#bsbl)"/>
<g transform="translate(75,0)"><g stroke="#94a3b8" stroke-width=5 stroke-linecap=round><line x1=420 y1=70 x2=420 y2=404 /><line x1=380 y1=96 x2=460 y2=96 /><line x1=380 y1=404 x2=460 y2=404 /></g>
<rect x=392 y=100 width=34 height=64 rx=9 fill="#e0efff" opacity=".78"/><rect x=394 y=132 width=30 height=30 rx=8 fill="#93c5fd" opacity=".7"/><text x=409 y=122 font-size=11 font-weight=700 fill="#1e3a5f" text-anchor=middle font-family="sans-serif">LR</text>
<rect x=402 y=170 width=14 height=24 rx=4 fill="#cfe3ff" opacity=".7"/><circle class=bs-drop cx=409 cy=176 r=2.4 fill="#93c5fd"/>
<path d="M409 194 C409 270 470 262 540 300" fill=none stroke="#bcd7ff" stroke-width=2.4 opacity=".75"/>
<rect x=388 y=214 width=62 height=54 rx=8 fill="#16233a" stroke="#3b82f6" stroke-opacity=".5"/><rect x=396 y=222 width=46 height=18 rx=3 fill="#0b1324"/><rect x=398 y=224 width=24 height=3 fill="#22d3ee"/><circle cx=438 cy=256 r=3 fill="#34d399"/>
</g>
<rect x=520 y=336 width=500 height=18 rx=4 fill="#334155"/><rect x=530 y=354 width=10 height=50 fill="#475569"/><rect x=990 y=354 width=10 height=50 fill="#475569"/>
<rect x=510 y=240 width=16 height=114 rx=6 fill="#475569"/><rect x=1000 y=270 width=14 height=84 rx=6 fill="#475569"/>
<rect x=528 y=300 width=476 height=38 rx=12 fill="url(#bsm)"/>
<ellipse cx=590 cy=292 rx=58 ry=16 fill="#e8eef7"/>
<circle cx=588 cy=268 r=26 fill="#34435c"/><circle cx=588 cy=268 r=26 fill=none stroke="#7dd3fc" stroke-opacity=".5" stroke-width="2"/>
<path d="M630 296 Q720 232 820 258 Q930 278 1000 300 L1000 312 L630 312 Z" fill="url(#bsb)"/><path d="M650 290 Q720 246 810 262" fill=none stroke="#fff" stroke-opacity=".28" stroke-width=3 stroke-linecap=round />
<g stroke="#94a3b8" stroke-width=4 stroke-linecap=round><line x1=640 y1=288 x2=960 y2=288 /><line x1=660 y1=288 x2=660 y2=326 /><line x1=800 y1=288 x2=800 y2=326 /><line x1=950 y1=288 x2=950 y2=326 /></g>
</svg>`;
  const SIMDEF=()=>({seed:0,pt:null,t:0,paused:false,xp:0,acts:{},obj:[0,0,0,0,0],flags:0,pump:0,cath:false,hour:0,
    hr:0,sbp:0,spo:92,uo:null,tick:0,sb:{},sbFirst:{},sbOpts:null,tOk:false,totOk:false,rateOk:false,tTry:0,rTry:0,log:[],tab:'act',warnedAbc:false});
  let SC=null,TM=0,RAF=0,MON={x:0,last:0,ph:0,y1:0,y2:0};
  function newSim(seed){const sd=seed!=null?seed>>>0:(Math.floor(Math.random()*1e9)+1);SC=SIMDEF();SC.seed=sd;SC.pt=genPatient(sd);
    const pk=SC.pt.peds;SC.hr=pk?138:122;SC.sbp=pk?92:106;SC.spo=92;SC.sbOpts=buildSBAR(SC.pt,sd);logIt('Patient arrives. '+(pk?'Child':'Adult')+' '+SC.pt.kg+' kg, burned '+hrTxt(SC.pt.burnMin)+' ago. Work the five objectives.');return SC}
  function ensureSim(){if(!SC)newSim();return SC}
  function logIt(m,cls){SC.log.unshift({m,cls:cls||''});if(SC.log.length>7)SC.log.length=7}
  const fmtT=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  function award(n,why){SC.xp+=n;logIt('+'+n+' XP · '+why,'xp')}
  function doneN(){return SC.obj.reduce((a,b)=>a+(b?1:0),0)}
  function setObj(i,why){if(SC.obj[i])return;SC.obj[i]=1;award(25,why);if(doneN()===5)logIt('All five objectives complete.','xp')}
  // Nursing actions: [id, label, correct, effect text]. Wrong ones raise a safety flag with the reason.
  const ACTS=[
    ['o2','Assess airway · 100% humidified O2',1,'Airway and breathing first (ABC). Burns with smoke or facial involvement can swell the airway within hours; give 100% O2.'],
    ['iv','Start 2 large-bore IVs',1,'Large-bore access for LR. Use unburned skin when possible.'],
    ['strip','Remove clothing and jewelry · stop the burning',1,'Remove items before swelling traps them; stop the burning process first.'],
    ['cover','Cover with dry sterile sheet · keep warm',1,'Dry sterile cover limits pain and heat loss; burned skin cannot regulate temperature.'],
    ['foley','Insert indwelling urinary catheter',1,'Hourly urine output is the bedside check for the fluid rate.'],
    ['pain','IV opioid for pain, small titrated doses',1,'IV route is reliable in burns; oral and IM absorption is poor with fluid shifts.'],
    ['ice','Apply ice packs to the burns',0,'Ice causes hypothermia and more tissue injury. Cool running water only for minor, small burns.'],
    ['bolus','Give a 1 L normal saline bolus now',0,'Burn fluid is LR from the Parkland calculation, titrated hourly to urine output, not a large bolus.'],
    ['abx','Start prophylactic IV antibiotics',0,'Routine prophylactic antibiotics are not given in the emergent phase.']];
  function buildSBAR(pt,sd){const E=pt.E,r=mulberry(sd^0x9e3779b9),kg=pt.kg;
    const t=hrTxt(pt.burnMin);const tAlt=E.Tall!==E.T?E.Tall:E.T+9;
    const G={S:['Situation',[
        [`${kg} kg ${pt.peds?'child':'adult'}, ${fmt(E.T)}% TBSA partial/full-thickness burns, ${t} ago; needs fluid orders`,1,'Correct: states who, the counted %TBSA and the time of burn.'],
        [`${kg} kg ${pt.peds?'child':'adult'}, ${fmt(tAlt)}% TBSA burns, ${t} ago; needs fluid orders`,0,'This %TBSA is not the counted total; recount partial and full thickness only.'],
        [`${kg} kg ${pt.peds?'child':'adult'} with burns, stable, no urgent needs`,0,'Burns of this size are an emergency; do not under-call urgency.']]],
      B:['Background',[
        [`EMS fluid: ${pt.ph>0?fmt(pt.ph)+' mL LR':'none'}; airway, allergies and tetanus status checked`,1,'Correct: prehospital fluid changes the first-window volume.'],
        ['Past history only; mechanism and prior fluids not known',0,'Prehospital fluid and mechanism drive the calculation. Ask EMS.'],
        ['Insurance details and family contacts',0,'Not what the provider needs for fluid orders.']]],
      A:['Assessment',[
        [`Parkland 24-hr total ${fmt(E.total)} mL LR; ${fmt(Math.round(E.rate1))} mL/hr now; UO target ${fmt(E.uoT)} mL/hr`,1,'Correct: hours left, not 8, and the UO target for this weight.'],
        [`Needs ${fmt(Math.round(E.due/8))} mL/hr now (still due divided by 8 hr); UO target ${fmt(E.uoT)} mL/hr`,0,'The 8-hr clock started at the burn; divide by hours left.'],
        [`Needs ${fmt(Math.round(2*kg*E.T))} mL over 24 hr (2 mL/kg/%); UO target ${fmt(E.uoT)} mL/hr`,0,'This course tests Parkland at 4 mL/kg/%TBSA.']]],
      R:['Recommendation',[
        [`LR at ${fmt(Math.round(E.rate1))} mL/hr titrated to hourly UO; pain orders; burn-center transfer`,1,'Correct: fluid order, titration to urine output, analgesia, transfer.'],
        ['1 L normal saline bolus, then reassess',0,'LR by calculation and titration, not an NS bolus.'],
        ['Hold fluids until the wounds are debrided',0,'Fluids start now; delay worsens shock.']]]};
    for(const k in G){const a=G[k][1].map((o,i)=>[o,i]);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));const x=a[i];a[i]=a[j];a[j]=x}G[k][1]=a.map(x=>x[0])}
    return G}
  // ---- painting ----
  const $i=id=>document.getElementById(id);
  function brief(){const el=$i('bs-bc');if(!el)return;
    if(S.tab==='sim'){const SCx=ensureSim(),pt=SCx.pt;const n=doneN();
      const OB=['Priority actions: airway and O2, 2 IVs, strip and stop the burn','Count %TBSA (partial and full thickness only)','Set the Parkland total and rate now','SBAR the provider with the right numbers','Reassess: urine output on target'];
      el.innerHTML=`<div class=bs-bh><span class=bs-ic aria-hidden=true>🔥</span><div><small>Scenario</small><b>Burn resuscitation</b></div></div>
        <div class=bs-pt><span>${pt.peds?'Child':'Adult'} · ${pt.lb?fmt(pt.lb)+' lb ('+pt.kg+' kg)':pt.kg+' kg'}</span><span>Burned ${hrTxt(pt.burnMin)} ago</span><span>EMS fluid ${pt.ph>0?fmt(pt.ph)+' mL':'none'}</span></div>
        <div class=bs-ob-h><b>Objectives</b><span>${n} / 5 complete</span></div><div class=bs-prog role=progressbar aria-valuemin=0 aria-valuemax=5 aria-valuenow="${n}"><i style="width:${n*20}%"></i></div>
        <ul class=bs-ob>${OB.map((o,i)=>`<li class="${SCx.obj[i]?'on':''}"><span class=bs-ck aria-hidden=true>${SCx.obj[i]?'✓':''}</span>${o}</li>`).join('')}</ul>
        <div class=bs-roles><span class=you>Role: Primary RN (you)</span><span>Provider: on call</span><span>Recorder: Student 2</span></div>`;
    }else if(S.tab==='learn'){const L=ensureLRN(),spec=stepsFor(L.pt);
      el.innerHTML=`<div class=bs-bh><span class=bs-ic aria-hidden=true>📘</span><div><small>Practice</small><b>Parkland, six steps</b></div></div>
        <p class=bs-p>Count %TBSA, 24-hr total, first-8-hr half and hours left, subtract EMS fluid, hourly rates, urine-output target. Every miss is named.</p>
        <div class=bs-pips aria-label="Step ${Math.min(L.i+1,6)} of 6">${spec.map((s,i)=>`<i class="${i<L.i?'d':i===L.i?'c':''}"></i>`).join('')}</div><small class=bs-pipt>Step ${Math.min(L.i+1,6)} of 6</small>`;
    }else el.innerHTML=`<div class=bs-bh><span class=bs-ic aria-hidden=true>🧪</span><div><small>Sandbox</small><b>Tap · weigh · time</b></div></div>
        <p class=bs-p>Mark regions on the chart, set weight, time and EMS fluid. The math appears with your numbers substituted.</p>
        <div class=bs-pt><span><b>${fmt(tbsa())}%</b> TBSA counted</span><span>${fmt(S.wkg)} kg</span></div>`;
    const sc=$i('bs-scn');if(sc)sc.textContent=S.tab==='sim'?'Burn resuscitation':S.tab==='learn'?'Parkland practice':'Free sandbox'}
  function vitals(){const el=$i('bs-mon');if(!el)return;const sim=SC&&S.tab==='sim'?SC:null;
    const j=sim?(sim.tick%3)-1:0;
    const hr=sim?sim.hr+j:'--',spo=sim?Math.min(100,sim.spo+(sim.tick%4===0?1:0)):'--',bp=sim?(sim.sbp+j*2)+'/'+(sim.sbp-38+j):'--/--';
    $i('bs-hr').textContent=hr;$i('bs-spo').textContent=spo;$i('bs-bp').textContent=bp;
    $i('bs-uo').textContent=sim&&sim.cath&&sim.uo!=null?sim.uo:'--';$i('bs-pump').textContent=sim&&sim.pump?fmt(sim.pump):'off';
    const lo=sim&&sim.spo<94;$i('bs-spo').parentNode.classList.toggle('al',!!lo);const hh=sim&&sim.hr>115;$i('bs-hr').parentNode.classList.toggle('al',!!hh);
    const ux=sim&&sim.cath&&sim.uo!=null?sim.uo/uoTargetOf(sim.pt):1;$i('bs-uo').parentNode.classList.toggle('al',ux<0.8||ux>1.2)}
  const uoTargetOf=pt=>pt.E.uoT;
  function timerPaint(){const t=$i('bs-time');if(t&&SC)t.textContent=fmtT(SC.t);const x=$i('bs-xp');if(x&&SC)x.textContent=SC.xp}
  const gs=(x,m,w)=>{const d=(x-m)/w;return Math.exp(-d*d)};
  const ecgY=p=>0.12*gs(p,.15,.04)-0.1*gs(p,.27,.012)+gs(p,.30,.012)-0.2*gs(p,.33,.014)+0.25*gs(p,.55,.06);
  const plY=p=>gs(p,.4,.12)+0.35*gs(p,.64,.1);
  function drawMon(n,reset){const cv=$i('bs-cv');if(!cv)return;const c=cv.getContext('2d'),W=cv.width,H=cv.height;
    const hr=SC&&S.tab==='sim'?SC.hr:84,per=60/hr,pps=W/4,amp=SC&&S.tab==='sim'?Math.max(.35,Math.min(1,(SC.spo-80)/18)):1;
    if(reset){c.clearRect(0,0,W,H);MON.x=0;MON.y1=H*.4;MON.y2=H*.9}
    c.lineWidth=2;c.lineJoin='round';
    for(let i=0;i<n;i++){const x0=MON.x,x1=x0+1;MON.ph=(MON.ph+1/pps/per)%1;
      const ye=H*.42-ecgY(MON.ph)*H*.3,yp=H*.94-plY(MON.ph)*H*.3*amp;
      if(x1>=W){MON.x=0;MON.y1=ye;MON.y2=yp;continue}
      c.clearRect(x1,0,8,H);
      c.strokeStyle='#4ade80';c.beginPath();c.moveTo(x0,MON.y1);c.lineTo(x1,ye);c.stroke();
      c.strokeStyle='#22d3ee';c.beginPath();c.moveTo(x0,MON.y2);c.lineTo(x1,yp);c.stroke();
      MON.x=x1;MON.y1=ye;MON.y2=yp}}
  function frame(t){const cv=$i('bs-cv');if(!cv||!cv.isConnected||lowMo()){RAF=0;return}
    RAF=requestAnimationFrame(frame);const dt=t-MON.last;if(dt<33)return;MON.last=t;drawMon(Math.max(1,Math.min(10,Math.round(dt/1000*cv.width/4))),false)}
  function startScene(){
    if(TM){clearInterval(TM);TM=0}if(RAF){cancelAnimationFrame(RAF);RAF=0}
    const st=$i('bs-stage');if(!st)return;
    st.classList.toggle('bs-focus',lowMo());
    drawMon(0,true);drawMon(480,false);
    if(!lowMo()){MON.last=performance.now();RAF=requestAnimationFrame(frame)}
    brief();vitals();timerPaint();
    TM=setInterval(()=>{const s=$i('bs-stage');if(!s||!s.isConnected){clearInterval(TM);TM=0;return}
      if(document.hidden)return;
      if(SC&&S.tab==='sim'&&!SC.paused&&doneN()<5)SC.t++;
      if(SC)SC.tick++;timerPaint();vitals();
      if(lowMo()){drawMon(0,true);drawMon(480,false)}},1000)}
  function setFocus(v){S.focus=!!v;save();const b=$i('bs-focus');if(b)b.setAttribute('aria-pressed',S.focus);startScene()}
  function togglePause(){if(!SC)return;SC.paused=!SC.paused;const st=$i('bs-stage');st.classList.toggle('bs-paused',SC.paused);const b=$i('bs-pause');b.textContent=SC.paused?'▶':'❚❚';b.setAttribute('aria-label',SC.paused?'Resume scenario':'Pause scenario');
    const m=$i('bs-bar');if(m)m.classList.toggle('dis',SC.paused)}
  function sceneHTML(){const sim=S.tab==='sim';
    return `<section class="bs-stage${lowMo()?' bs-focus':''}${sim?' bs-sim-on':''}" id=bs-stage aria-label="Burn unit simulation">
    <div class=bs-art aria-hidden=true>${ART}</div>
    <header class="bs-top bs-glass"><span class=bs-logo aria-hidden=true>+</span><b class=bs-name>Burn Unit Simulation</b>
      <span class="bs-chip bs-scn">Scenario: <b id=bs-scn></b></span>
      <span class="bs-timer"><svg viewBox="0 0 24 24" width=20 height=20 aria-hidden=true><circle cx=12 cy=13 r=8 fill=none stroke=currentColor stroke-width=2 /><path d="M12 9v4l3 2M9 2h6" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round /></svg><b id=bs-time>00:00</b><small>Target 10 min</small><button class=bs-pb id=bs-pause aria-label="Pause scenario">❚❚</button></span>
      <button class=bs-chip id=bs-mode aria-label="Switch guided and exam mode">Team: RN Cohort · ${S.level==='adv'?'Exam':'Guided'}</button>
      <button class=bs-chip id=bs-focus aria-pressed="${!!S.focus}" title="Low-distraction: stops animation">Focus mode</button>
      <span class=bs-xp>XP <b id=bs-xp>0</b></span></header>
    <div class=bs-body><aside class="bs-glass bs-brief" aria-label="Scenario briefing"><div id=bs-bc></div></aside><div class=bs-mid aria-hidden=true></div>
      <aside class="bs-glass bs-monp" id=bs-mon aria-label="Bedside monitor"><div class=bs-mh><span>BEDSIDE MONITOR</span><span class=bs-live>LIVE</span></div>
        <canvas id=bs-cv width=480 height=120 aria-hidden=true></canvas>
        <div class=bs-vs><div class="v hr"><small>HR</small><b id=bs-hr>--</b></div><div class="v sp"><small>SpO2 %</small><b id=bs-spo>--</b></div><div class="v bp"><small>BP</small><b id=bs-bp>--</b></div><div class="v uo"><small>UO mL/hr</small><b id=bs-uo>--</b></div></div>
        <div class=bs-pumpr>LR pump <b id=bs-pump>off</b> mL/hr</div></aside></div></section>`}
  // ---- live scenario panels ----
  function simView(){const SCx=ensureSim(),pt=SCx.pt,E=pt.E,adv=S.level==='adv';
    return `<div class=bs-sim>
    <div class=bs-cols>
      <section class="card bs-card" aria-label="Burn chart"><h3>Burn chart · case #${SCx.seed}</h3>
        <div class=bs-chartw>${bodySVGx(pt.sel,pt.peds,true)}</div>
        <ul class=bl-regs>${Object.keys(pt.sel).map(k=>{const row=DEPTHS.find(x=>x[0]===pt.sel[k]);return `<li class="${row[2]?'':'sup'}"><b>${esc(LAB[k])}</b> ${slots2(pt)[k]}% · ${esc(row[1])}${row[2]?'':' <i>(not counted)</i>'}</li>`}).join('')}</ul>
        <label class=bs-f><span>1. %TBSA to count</span><span class=bsim-ig><input id=bs-t type=number inputmode=decimal step=any aria-label="Counted percent TBSA"><em>%</em></span></label>
        ${adv?'':`<small class=bs-hint>Partial and full thickness only. ${pt.peds?'Peds chart (head 18, legs 13.5 each).':'Adult rule of nines.'}</small>`}
        <div class=bs-act><button class="btn primary" id=bs-ct>Check %TBSA</button></div><div id=bs-ft class=bs-fbk aria-live=polite></div></section>
      <section class="card bs-card" aria-label="Fluid orders"><h3>Fluid orders · LR</h3>
        <label class=bs-f><span>2. 24-hr total LR</span><span class=bsim-ig><input id=bs-tot type=number inputmode=decimal step=any aria-label="24 hour total in mL"><em>mL</em></span></label>
        <label class=bs-f><span>3. Rate now (first window)</span><span class=bsim-ig><input id=bs-rt type=number inputmode=decimal step=any aria-label="Rate now in mL per hour"><em>mL/hr</em></span></label>
        ${adv?'':`<small class=bs-hint>4 mL × kg × %TBSA. Half in the first 8 hr counted from the BURN, minus EMS fluid, ÷ hours left. Weight ${pt.lb?fmt(pt.lb)+' lb ÷ 2.2 = '+pt.kg+' kg':pt.kg+' kg'}.</small>`}
        <div class=bs-act><button class="btn primary" id=bs-go>Start LR at this rate</button></div><div id=bs-fr class=bs-fbk aria-live=polite></div>
        <h3 class=bs-h3>Reassess · titrate</h3>
        <div class=bs-act><button class=btn id=bs-up>+10%</button><button class=btn id=bs-dn>−10%</button><button class="btn primary" id=bs-re>Reassess in 1 hr</button></div>
        <div id=bs-fu class=bs-fbk aria-live=polite></div></section>
    </div>
    <div class="bs-bar bs-glass" id=bs-bar></div>
    <section class="card bs-card bs-feed" aria-label="Event log"><h3>Event log</h3><ol id=bs-log></ol><div id=bs-win></div></section></div>`}
  function barPaint(){const el=$i('bs-bar');if(!el)return;const S0=SC;
    const tabs=`<div class=bs-bt role=tablist><button role=tab aria-selected="${S0.tab==='act'}" data-t=act>Nursing actions</button><button role=tab aria-selected="${S0.tab==='sbar'}" data-t=sbar>Team communication · SBAR</button><span class=bs-flags>Safety flags <b>${S0.flags}</b></span></div>`;
    let body='';
    if(S0.tab==='act')body=`<div class=bs-chips>${ACTS.map(a=>{const d=S0.acts[a[0]];return `<button class="bs-act-b${d?(a[2]?' ok':' no'):''}" data-a="${a[0]}" aria-pressed="${!!d}" ${d?'disabled':''}><span aria-hidden=true>${d?(a[2]?'✓':'✕'):'○'}</span>${a[1]}</button>`}).join('')}</div>`;
    else body=`<div class=bs-sbar>${Object.keys(S0.sbOpts).map(k=>{const g=S0.sbOpts[k];const pick=S0.sb[k];return `<div class=bs-sg><b>${k} · ${g[0]}</b>${g[1].map((o,i)=>`<button class="bs-sbo${pick===i?(o[1]?' ok':' no'):''}" data-k="${k}" data-i="${i}" ${S0.sb[k]!=null&&g[1][S0.sb[k]][1]?'disabled':''}>${esc(o[0])}</button>`).join('')}${pick!=null?`<small class="bs-sr ${g[1][pick][1]?'ok':'no'}">${esc(g[1][pick][2])}</small>`:''}</div>`}).join('')}</div>`;
    el.innerHTML=tabs+body;
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{SC.tab=b.dataset.t;barPaint()});
    el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>doAct(b.dataset.a));
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>doSbar(b.dataset.k,+b.dataset.i))}
  function logPaint(){const el=$i('bs-log');if(!el)return;el.innerHTML=SC.log.map(l=>`<li class="${l.cls}">${l.m}</li>`).join('');
    const w=$i('bs-win');if(w)w.innerHTML=doneN()===5?`<div class="bs-winc"><b>Scenario complete · ${SC.xp} XP</b><p>Time ${fmtT(SC.t)} · safety flags ${SC.flags}. ${SC.flags?'Review the flagged actions.':'No unsafe actions.'}</p><button class="btn primary" id=bs-new>New patient</button></div>`:'';
    const nb=$i('bs-new');if(nb)nb.onclick=()=>nextSim()}
  function refresh(){brief();vitals();timerPaint();barPaint();logPaint()}
  function doAct(id){const a=ACTS.find(x=>x[0]===id);if(!a||SC.acts[id]||SC.paused)return;SC.acts[id]=1;
    if(a[2]){award(a[0]==='o2'||a[0]==='iv'||a[0]==='strip'?10:8,a[1]);logIt(a[3]);
      if(id==='o2'){SC.spo=98;SC.hr=Math.max(70,SC.hr-3)}if(id==='pain')SC.hr=Math.max(70,SC.hr-6);if(id==='foley')SC.cath=true;
      if(SC.acts.o2&&SC.acts.iv&&SC.acts.strip)setObj(0,'Priority actions complete')}
    else{SC.flags++;logIt('Unsafe: '+a[1]+'. '+a[3],'bad');if(id==='ice')SC.hr=Math.min(150,SC.hr+8)}
    refresh()}
  function doSbar(k,i){if(SC.paused)return;const g=SC.sbOpts[k][1];if(SC.sb[k]!=null&&g[SC.sb[k]][1])return;SC.sb[k]=i;
    if(g[i][1]){if(SC.sbFirst[k]==null){SC.sbFirst[k]=1}award(SC.sbFirst[k]===1&&!SC.sbBad?.[k]?8:4,'SBAR '+k+' correct');if(typeof Gx!=='undefined'&&!SC.sbBad?.[k])Gx.award(1,1,null);
      if(['S','B','A','R'].every(x=>SC.sb[x]!=null&&SC.sbOpts[x][1][SC.sb[x]][1]))setObj(3,'SBAR complete')}
    else{SC.sbBad=SC.sbBad||{};SC.sbBad[k]=1;SC.sbFirst[k]=0}
    barPaint();brief();timerPaint();logPaint()}
  function checkT(){const pt=SC.pt;const v=parseFloat($i('bs-t').value);const f=$i('bs-ft');if(isNaN(v)){f.innerHTML='<div class=bl-no>Enter a number first.</div>';return}
    SC.tTry++;const r=stepsFor(pt)[0].diag({v})[0];
    if(r.ok){f.innerHTML='<div class=bl-ok><b>Correct.</b> '+fmt(pt.E.T)+'% counted.</div>';if(!SC.tOk){SC.tOk=true;if(SC.tTry===1&&typeof Gx!=='undefined')Gx.award(1,1,null);setObj(1,'%TBSA counted'+(SC.tTry===1?' first try':''))}}
    else f.innerHTML='<div class=bl-no>'+r.msg+'</div>';refresh()}
  function startLR(){const pt=SC.pt,E=pt.E,f=$i('bs-fr');const tot=parseFloat($i('bs-tot').value),rt=parseFloat($i('bs-rt').value);
    if(isNaN(tot)||isNaN(rt)||rt<0){f.innerHTML='<div class=bl-no>Enter the total and the rate first.</div>';return}
    SC.rTry++;const sp=stepsFor(pt);const d1=sp[1].diag({v:tot})[0],d2=sp[4].diag({r1:rt,r2:E.rate2}).find(x=>x.field==='r1');
    SC.pump=Math.round(rt);if(!SC.acts.o2&&!SC.warnedAbc){SC.warnedAbc=true;logIt('Airway and breathing come before fluids (ABC). LR is running; secure the airway now.','bad')}
    f.innerHTML=(d1.ok?'<div class=bl-ok><b>24-hr total correct.</b></div>':'<div class=bl-no>'+d1.msg+'</div>')+(d2.ok?'<div class=bl-ok><b>Rate correct.</b> Pump set to '+fmt(SC.pump)+' mL/hr.</div>':'<div class=bl-no>'+d2.msg+' The pump runs at the rate you entered; watch the urine output.</div>');
    logIt('LR started at '+fmt(SC.pump)+' mL/hr.');
    if(d1.ok&&d2.ok&&!SC.rateOk){SC.rateOk=true;if(SC.rTry===1&&typeof Gx!=='undefined')Gx.award(1,1,null);setObj(2,'Parkland rate set'+(SC.rTry===1?' first try':''))}
    refresh()}
  function titrate(pct){if(!SC.pump){$i('bs-fu').innerHTML='<div class=bl-no>Start the LR first.</div>';return}
    SC.pump=Math.max(1,Math.round(SC.pump*(1+pct/100)));logIt('Rate titrated '+(pct>0?'up':'down')+' 10% to '+fmt(SC.pump)+' mL/hr.');refresh()}
  function reassess(){const f=$i('bs-fu'),pt=SC.pt,E=pt.E;
    if(!SC.cath){f.innerHTML='<div class=bl-no>No hourly urine output without a catheter. Insert the Foley (nursing actions).</div>';return}
    SC.hour++;const a=SC.pump>0?SC.pump/E.rate1:0;const ratio=SC.pump>0?Math.pow(a,1.5):0.2;
    SC.uo=Math.round(E.uoT*ratio);const m=Math.min(1,a);
    const base=pt.peds?138:122,bs=pt.peds?92:106;
    SC.hr=Math.round(base-26*m-(SC.acts.pain?6:0)+(SC.pump?0:6)+(a>1.3?4:0));SC.sbp=Math.round(bs+16*m);
    if(a>1.3)SC.spo=Math.max(88,SC.spo-3);
    let k,msg;if(ratio<0.8){k='low';msg=`Hour ${SC.hour}: urine output ${SC.uo} mL/hr is BELOW target ${fmt(E.uoT)}. HR ${SC.hr}, BP ${SC.sbp}. Hypovolemia: titrate the LR rate UP (about 10%) and recheck.`}
    else if(ratio>1.2){k='hi';msg=`Hour ${SC.hour}: urine output ${SC.uo} mL/hr is ABOVE target ${fmt(E.uoT)}. Over-resuscitation risk (edema, overload${a>1.3?', SpO2 falling':''}). Titrate the LR rate DOWN about 10% and recheck.`}
    else{k='ok';msg=`Hour ${SC.hour}: urine output ${SC.uo} mL/hr is ON TARGET (${fmt(E.uoT)} mL/hr). HR ${SC.hr}, BP ${SC.sbp}. Keep the rate; trend HR, BP and LOC.`}
    f.innerHTML=`<div class="${k==='ok'?'bl-ok':'bl-no'}">${msg}</div>`;logIt(msg,k==='ok'?'':'bad');
    if(k==='ok')setObj(4,'Reassessment: urine output on target');refresh()}
  function nextSim(seed){newSim(seed);route()}
  function wireSim(){ensureSim();const g=(i,fn)=>{const e=$i(i);if(e)e.onclick=fn};
    g('bs-ct',checkT);g('bs-go',startLR);g('bs-up',()=>titrate(10));g('bs-dn',()=>titrate(-10));g('bs-re',reassess);
    ['bs-t','bs-tot','bs-rt'].forEach(i=>{const e=$i(i);if(e)e.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();(i==='bs-t'?checkT:startLR)()}}});
    barPaint();logPaint();const st=$i('bs-stage');if(st&&SC.paused){st.classList.add('bs-paused');const b=$i('bs-pause');b.textContent='▶'}}
  function wireScene(){const p=$i('bs-pause');if(p)p.onclick=()=>{if(S.tab==='sim')togglePause()};const f=$i('bs-focus');if(f)f.onclick=()=>setFocus(!S.focus);
    const m=$i('bs-mode');if(m)m.onclick=()=>setLevel(S.level==='adv'?'beg':'adv')}


  // -------- Event wiring (after render) --------
  function after(){
    // Click/keyboard on SVG regions.
    wireScene();
    if(S.tab==='learn'){paintLearn();startScene();return}
    if(S.tab==='sim'){wireSim();startScene();return}
    startScene();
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
  function setFocusPub(v){setFocus(v)}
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
    _gen:genPatient,_goto:(i)=>{const L=ensureLRN();L.i=i;L.tries={};L.vals={};paintLearn()},_steps:stepsFor,_lrn:()=>LRN,_tbsa:tbsa,_park:park,_pedsTarget:pedsTarget,_uoRate:uoRate,_S:()=>S,_CASES:CASES,setFocus,newSim:nextSim,_sim:()=>SC,_acts:ACTS}
})();

VIEWS.burnsim=()=>BSIM.view();
VIEWS.burnsim.after=()=>BSIM.after();
