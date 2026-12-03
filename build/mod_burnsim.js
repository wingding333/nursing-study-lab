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
  const DEF={peds:false,level:'beg',sel:{},depth:'spart',wkg:70,wlb:false,burnMin:30,prehosp:0,uo:null,caseId:null};
  let S=Object.assign({},DEF,store.get('burnsim',{})||{});
  // Normalize loaded state so bad storage doesn't break.
  if(!S.sel||typeof S.sel!=='object')S.sel={};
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
    const low=tgt*0.8,hi=tgt*1.3;
    if(u<low)return {k:'low',msg:`Urine output ${fmt(u)} mL/hr is BELOW the target (${fmt(tgt)} mL/hr).`,
      fix:`Hypovolemia: titrate the LR rate UP, then recheck in 1 hr.`,cls:'warn'};
    if(u>hi)return {k:'hi',msg:`Urine output ${fmt(u)} mL/hr is ABOVE the target (${fmt(tgt)} mL/hr).`,
      fix:`Over-resuscitation risk (edema, overload). Consider titrating the LR rate DOWN, then recheck.`,cls:'warn'};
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

  function colorFor(k){const d=S.sel[k];if(!d)return'';const row=DEPTHS.find(x=>x[0]===d);return row?row[3]:''}
  function alphaFor(k){const d=S.sel[k];return d?'0.85':'0.12'}
  function regionSVG(k,geom){const fill=colorFor(k);const sel=!!S.sel[k];
    const ariaLabel=`${LAB[k]} — ${slots()[k]}%${sel?` · marked ${DEPTHS.find(x=>x[0]===S.sel[k])[1]}`:' · tap to burn'}`;
    const common=`class="bsim-zone${sel?' bsim-on':''}" role="button" tabindex="0" aria-pressed="${sel}" aria-label="${esc(ariaLabel)}" data-k="${k}" style="fill:${fill||'var(--surface3)'};fill-opacity:${alphaFor(k)}"`;
    if(geom.el){const[cx,cy,rx,ry]=geom.el;return `<ellipse cx=${cx} cy=${cy} rx=${rx} ry=${ry} ${common}/>`}
    const[x,y,w,h]=geom.rc;return `<rect x=${x} y=${y} width=${w} height=${h} rx=5 ${common}/>`;
  }
  function pctLabel(k,geom){const p=slots()[k];const cx=geom.el?geom.el[0]:geom.rc[0]+geom.rc[2]/2;const cy=geom.el?geom.el[1]:geom.rc[1]+geom.rc[3]/2;
    return `<text class=bsim-pct x=${cx} y=${cy+3} aria-hidden=true>${p}%</text>`}
  function bodySVG(){
    const t=`<text class=bsim-ttl x=80 y=16 aria-hidden=true>FRONT</text><text class=bsim-ttl x=360 y=16 aria-hidden=true>BACK</text>`;
    const front=FRONT.map(([k,g])=>regionSVG(k,g)+pctLabel(k,g)).join('');
    const back=BACK.map(([k,g])=>regionSVG(k,g)+pctLabel(k,g)).join('');
    return `<svg viewBox="0 0 440 300" class=bsim-body aria-label="Rule of nines body diagram" role=img>${t}${front}${back}</svg>`}

  // -------- Cases (built-in). Delivered by "Try a case" button. --------
  const CASES=[
    {id:'c1',title:'80 kg · 40% TBSA · straight-in',brief:'Adult 80 kg with partial- and full-thickness burns totaling 40% TBSA. Burned 30 min ago. No prehospital fluid.',
      set:{peds:false,wkg:80,wlb:false,burnMin:30,prehosp:0,sel:{ch:'dpart',ab:'dpart',raA:'spart',laA:'spart',rlA:'spart',llA:'spart',ub:'dpart'},depth:'spart'},
      tbsa:40,note:'Classic board scenario. Count only the partial- and deeper burns.'},
    {id:'c2',title:'65 kg · 25% TBSA · 1 hr out',brief:'Adult 65 kg, 25% TBSA partial-thickness, burned 1 hr ago, arrives now. No prehospital fluid.',
      set:{peds:false,wkg:65,wlb:false,burnMin:60,prehosp:0,sel:{ch:'spart',ab:'spart',raA:'spart',ub:'dpart'},depth:'spart'},
      tbsa:25,note:'Subtract elapsed hr from the first-8-hr window.'},
    {id:'c3',title:'90 kg · 32% TBSA · with prehospital fluid',brief:'Adult 90 kg, 32% TBSA, burned 2 hr ago, EMS already infused 1,500 mL LR before arrival.',
      set:{peds:false,wkg:90,wlb:false,burnMin:120,prehosp:1500,sel:{ch:'dpart',ab:'dpart',raA:'dpart',laA:'dpart',rlA:'spart'},depth:'dpart'},
      tbsa:32,note:'Subtract prehospital 1,500 mL from the first-8-hr half before dividing by hours remaining.'},
    {id:'c4',title:'Child 20 kg · 15% TBSA',brief:'Child 20 kg, 15% TBSA (peds chart; weight is <30 kg so UO target is 1 mL/kg/hr). Burned 20 min ago. No prehospital fluid.',
      set:{peds:true,wkg:20,wlb:false,burnMin:20,prehosp:0,sel:{ab:'spart',ch:'spart'},depth:'spart'},
      tbsa:18,note:'Peds flip: head counts 18%, each leg 13.5%. Target urine output = 1 mL/kg/hr (= 20 mL/hr).'},
    {id:'c5',title:'70 kg · 50% TBSA · DELAYED (late arrival, prehospital fluid)',brief:'Adult 70 kg, 50% TBSA, burned 4 hr ago, EMS infused 2,000 mL LR before arrival. Only 4 hr remain in the first window.',
      set:{peds:false,wkg:70,wlb:false,burnMin:240,prehosp:2000,sel:{ch:'full',ab:'full',raA:'dpart',laA:'dpart',rlA:'dpart',llA:'dpart',ub:'full'},depth:'dpart'},
      tbsa:50,note:'Late-arrival trap: do NOT divide by 8. Divide (half − prehospital) by HOURS LEFT (= 4 hr).'}
  ];
  function loadCase(id){const c=CASES.find(x=>x.id===id);if(!c)return;S=Object.assign({},DEF,c.set,{level:S.level,caseId:id,uo:null});save();route()}

  // -------- Views --------
  function header(){const sum=countedCount();const t=tbsa();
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

  function view(){
    return `${header()}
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

  // -------- Event wiring (after render) --------
  function after(){
    // Click/keyboard on SVG regions.
    const svg=document.querySelector('.bsim-body');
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
  function reset(){S=Object.assign({},DEF,{level:S.level,peds:S.peds});save();route()}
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

  return {view,after,toggleRegion,clear:clearRegion,reset,setPeds,setLevel,setDepth,setWkg,setBurnMin,setPrehosp,setUO,caseMenu,loadCase,clearCase,
    // test hooks
    _tbsa:tbsa,_park:park,_pedsTarget:pedsTarget,_uoRate:uoRate,_S:()=>S,_CASES:CASES}
})();

VIEWS.burnsim=()=>BSIM.view();
VIEWS.burnsim.after=()=>BSIM.after();
