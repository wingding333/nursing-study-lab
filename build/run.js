/* ---------- CODE RUN v6: endless-runner study game ----------
   Flow per gate: READ card (untimed) → GO → approach with lanes A/B/C (options stay on screen) → result → next.
   Every 5th gate = BOSS (full NCLEX-style item via renderQ). Gold ? tokens in a side lane open a bonus NCLEX-style item.
     During a run the bottom of the stage is a dock for the question + answers; the 3D/2.5D view sits above it, so cards never cover the lanes.
   Hearts (5): dropped ONLY for a wrong answer at a gate or a boss. Obstacles NEVER cost a heart —
     bumping one costs −50 points and resets the streak, at every speed. Boss correct: +1 heart (up to 5).
   Rendering: a real lit/animated Three.js 3D runner loads on demand (dynamic import of three@0.170.0 from the CDN,
     only when #run opens) and renders the shared RUN game state. If WebGL or the import fails, the 2.5D canvas
     renderer below is the automatic fallback. Both read the same state; all game logic, input, scoring and DOM
     overlays live here and are renderer-agnostic.
   Calm mode (html.calm) and prefers-reduced-motion: no shake, bob, speed lines, particles or idle animation in
     either renderer; game stays fully playable. */
const RUN_THEMES={
  hall:{name:'Hospital hallway',ic:'🏥',player:'nurse'},
  body:{name:'Inside the body',ic:'🫀',player:'rbc'},
  city:{name:'Ambulance city run',ic:'🚑',player:'amb'}};
let RUN=null,RUN_LAST=null;
const RUN_BOSS=5,RUN_HEARTS=5;
/* pacing, in game seconds (counted by the loop, so pause stops them): running after a correct answer, after Continue, and the heads-up before a ? question */
const RUN_BREAK=2.2,RUN_BREAK_MISS=.4,RUN_WARN=1.5;
/* running segment between questions: after the feedback, the player runs a lane-dodging stretch (coins +10, obstacles −50, never hearts) for RUN_SPEEDS[*].seg game seconds, then the next question gate appears */
const RUN_SEG_STOP=3.4;                /* spawning stops this many seconds before the end so the lane is clear when the gate arrives */
/* ----- adaptive quality governor -----
   Level 0 = full (shadows, outlines, particles, DPR up to 2), 4 = lightest 3D. Rendering is timed on the real rAF cadence; when the mean frame time of a
   1.2 s window exceeds RQ_SLOW ms the level drops one step (pixel ratio, shadows, outlines, particles). If the lightest 3D level is still slow, 3D is
   abandoned for the 2.5D canvas renderer for the rest of the session (remembered, so the next visit starts there; choosing Graphics: High re-enables 3D).
   Level can step back up once if frames are comfortably fast. Graphics setting (menu): Auto (governor), High (fixed 0), Low (fixed 3). */
const RQ_SLOW=24,RQ_FAST=14,RQ_PR=[2,1.5,1.25,1,.75],RQ_MAX=4;
const RQ={lv:0,last:0,acc:0,n:0,skip:0,fast:0,ups:0,noUp:false,slow:0,fps:0};
const runQPref=()=>{const v=store.get('runq','auto');return v==='high'||v==='low'?v:'auto'};
function runQStart(){const pref=runQPref(),phone=innerWidth<600;if(pref==='high')store.set('run3dslow',false);
  RQ.lv=pref==='high'?0:pref==='low'?3:Math.max(phone?1:0,Math.min(RQ_MAX,+store.get('runqlv',0)||0));
  RQ.last=0;RQ.acc=0;RQ.n=0;RQ.skip=1;RQ.fast=0;RQ.ups=0;RQ.noUp=pref!=='auto';RQ.slow=0}
function runQApply(){runGlass();if(run3dOn())RUN3D.setLevel(RQ.lv);else if($('#runcv')){runSize();if(RUN&&!RUN.over)runRender(RUN)}}
function runGov(now){if(runQPref()!=='auto'||window.RUN3D_HQ)return;if(!RQ.last){RQ.last=now;return}
  const d=Math.min(1000,now-RQ.last);RQ.last=now;if(RQ.skip>0){RQ.skip-=d;return}RQ.acc+=d;RQ.n++;
  if(RQ.acc<1200||RQ.n<3)return;const ms=RQ.acc/RQ.n;RQ.fps=Math.round(1000/ms);RQ.acc=0;RQ.n=0;
  if(ms>RQ_SLOW){RQ.fast=0;RQ.slow++;RQ.noUp=RQ.noUp||RQ.ups>0;
    if(RQ.lv<RQ_MAX){RQ.lv++;RQ.skip=900;RQ.slow=0;store.set('runqlv',RQ.lv);runQApply()}
    else if(ms>40&&RQ.slow>=2&&run3dOn())runBail3D('slow')}
  else if(ms<RQ_FAST&&RQ.lv>0&&!RQ.noUp){if(++RQ.fast>=5){RQ.fast=0;RQ.ups++;RQ.lv--;RQ.skip=900;runQApply()}}else RQ.fast=0}
function runBail3D(why){if(!run3dOn())return;RUN3D.ready=false;RUN3D.hide();RUN3D_state='failed';if(why==='slow')store.set('run3dslow',true);RQ.lv=1;RQ.skip=1500;RQ.slow=0;runSize();
  if(RUN&&!RUN.over){runToast('Lighter graphics on for smoother play · Menu › Graphics',2600);runRender(RUN)}}
const RUN_SPEEDS={chill:{name:'Chill',sub:'No obstacles · slow gates',spd:14,obs:0,seg:10},normal:{name:'Normal',sub:'Obstacles · −50 points',spd:20,obs:1,seg:8},fast:{name:'Fast',sub:'More obstacles · −50 points',spd:28,obs:2,seg:6}};
const runRM=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ----- progression: unlockable nurse scrub skins (persist n316e4:runskin), chosen on the pre-run card ----- */
const RUN_SKINS=[
  {id:'teal',name:'Teal scrubs',top:'#14b8a6',dark:'#0f766e',accent:'#0ea5e9',hair:'#3f2a1d',need:0},
  {id:'rose',name:'Rose scrubs',top:'#fb7185',dark:'#e11d48',accent:'#f472b6',hair:'#1f2937',need:500},
  {id:'violet',name:'Violet scrubs',top:'#8b5cf6',dark:'#6d28d9',accent:'#a78bfa',hair:'#2e1065',need:1500},
  {id:'amber',name:'Sunrise scrubs',top:'#f59e0b',dark:'#b45309',accent:'#fbbf24',hair:'#3f2a1d',need:3000},
  {id:'mint',name:'Mint + navy',top:'#34d399',dark:'#0f766e',accent:'#1e3a8a',hair:'#111827',need:5000}];
function runBestMax(){const b=store.get('runbest',{});const v=Object.values(b).map(Number).filter(n=>!isNaN(n));return v.length?Math.max(0,...v):0}
function runSkinUnlocked(s){return (s.need||0)<=runBestMax()}
function runSkin(){const id=store.get('runskin','teal');const s=RUN_SKINS.find(x=>x.id===id);return (s&&runSkinUnlocked(s))?s:RUN_SKINS[0]}
/* ----- a second, independent customization axis: accessories actually change the model (not just a recolor) ----- */
const RUN_ACCESSORIES=[
  {id:'none',name:'No accessory',ic:'—',need:0},
  {id:'stetho',name:'Stethoscope',ic:'🩺',need:0},
  {id:'glasses',name:'Glasses',ic:'👓',need:800},
  {id:'badge',name:'Gold pin',ic:'🏅',need:2000}];
function runAccUnlocked(a){return (a.need||0)<=runBestMax()}
function runAccessory(){const id=store.get('runaccessory','none');const a=RUN_ACCESSORIES.find(x=>x.id===id);return (a&&runAccUnlocked(a))?a:RUN_ACCESSORIES[0]}
/* ----- playable look: skin tone, hair and build (menu choice, persisted as n316e4:runlook); applies to the hallway nurse ----- */
const RUN_TONES=[['light',0xf2c09a],['medium',0xd89a6c],['tan',0xb4744a],['deep',0x7a4a30]];
const RUN_HAIR=[['pony','Ponytail'],['bun','Puff bun'],['short','Short crop']];
const RUN_BUILDS=[['std','Standard'],['broad','Broad'],['slim','Slim']];
function runLook(){const l=store.get('runlook',{})||{},pick=(list,v)=>list.some(x=>x[0]===v)?v:list[0][0];return{tone:pick(RUN_TONES,l.tone),hair:pick(RUN_HAIR,l.hair),build:pick(RUN_BUILDS,l.build)}}
function runSetLook(k,v){const l=runLook();l[k]=v;store.set('runlook',l);route()}
function runLookUI(){const l=runLook(),row=(lab,k,list,face)=>`<div class=run-skins role=group aria-label="${lab}"><span class=run-row-lab>${lab}</span>${list.map(x=>`<button class="run-skin${l[k]===x[0]?' on':''}" aria-pressed="${l[k]===x[0]}" onclick="runSetLook('${k}','${x[0]}')">${face(x)}</button>`).join('')}</div>`;
  return row('Skin tone','tone',RUN_TONES,x=>`<span class=sk-tone style="background:#${x[1].toString(16)}"></span><small>${x[0]}</small>`)+row('Hair','hair',RUN_HAIR,x=>`<small>${x[1]}</small>`)+row('Build','build',RUN_BUILDS,x=>`<small>${x[1]}</small>`)}
/* ----- hospital ward dressing, themed by the chapter of the current gate (track geometry stays constant) ----- */
const RUN_WARDS={
  '50':{name:'Liver ward',wall:0x1e3a5f,accent:0xf59e0b,glow:0xfbbf24,sign:'HEPATOLOGY',code:'LIVER'},
  '51':{name:'Biliary / Pancreas',wall:0x134e4a,accent:0x2dd4bf,glow:0x5eead4,sign:'ENDOSCOPY',code:'GI'},
  '21':{name:'Burn ICU',wall:0x3b1d1d,accent:0xf97316,glow:0xfb923c,sign:'BURN UNIT',code:'BURN'}};
const RUN_WARD_DEF={name:'Med-Surg',wall:0x1e293b,accent:0x38bdf8,glow:0x7dd3fc,sign:'MED-SURG',code:'MS'};
function runWard(ch){return RUN_WARDS[ch]||RUN_WARD_DEF}
/* ----- combo tiers: escalating multiplier + speed ramp, reset on wrong/obstacle ----- */
const RUN_TIERS=[{at:0,mult:1,name:''},{at:3,mult:2,name:'Nice'},{at:6,mult:3,name:'Hot streak'},{at:10,mult:4,name:'On fire'},{at:15,mult:5,name:'Unstoppable'}];
function runTier(streak){let t=RUN_TIERS[0];for(const x of RUN_TIERS)if(streak>=x.at)t=x;return t}
const runParty=()=>store.get('runparty',false);
/* ----- full-screen colour flash (green correct / red wrong / amber obstacle); off under reduced motion ----- */
function runFlash(kind){if(runRM())return;const el=$('#runflashfx');if(!el)return;el.className='run-flashfx '+kind;el.style.display='block';
  void el.offsetWidth;el.classList.add('go');clearTimeout(el._t);el._t=setTimeout(()=>{el.classList.remove('go');el.style.display='none'},kind==='ok'?260:360)}
/* ----- WebAudio: synthesized SFX + optional music loop, mute toggle; starts suspended until the Start gesture ----- */
const runAudio=(()=>{let ctx=null,master=null,mg=null,mt=null,muted=null,party=false,vol=null;
  const getVol=()=>{if(vol==null){const v=+store.get('runvol',1);vol=v>=0&&v<=1?v:1}return vol},level=()=>isMuted()?0:.5*getVol();
  const isMuted=()=>{if(muted==null)muted=store.get('runmute',false);return muted};
  function ensure(){if(ctx)return ctx;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;ctx=new AC();master=ctx.createGain();master.gain.value=level();master.connect(ctx.destination);mg=ctx.createGain();mg.gain.value=0;mg.connect(master)}catch(e){ctx=null}return ctx}
  function tone(f,dur,type,vol,when){const t=when||ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.3,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.03)}
  return{
    resume(){ensure();if(ctx&&ctx.state==='suspended')ctx.resume().catch(()=>{})},
    get muted(){return isMuted()},
    get volume(){return getVol()},
    setVolume(v){vol=Math.max(0,Math.min(1,+v||0));store.set('runvol',vol);if(master&&ctx)master.gain.setTargetAtTime(level(),ctx.currentTime,.05);return vol},
    setParty(p){party=!!p},
    toggleMute(){return this.setMuted(!isMuted())},
    setMuted(m){muted=!!m;store.set('runmute',muted);if(master&&ctx)master.gain.setTargetAtTime(level(),ctx.currentTime,.05);if(muted)this.music(false);return muted},
    sfx(name){if(!ensure()||isMuted()||ctx.state!=='running')return;const n=ctx.currentTime;
      if(name==='correct'){tone(660,.12,'triangle',.3,n);tone(990,.16,'triangle',.26,n+.08);tone(1320,.22,'sine',.2,n+.17)}
      else if(name==='wrong'){tone(233,.18,'sawtooth',.26,n);tone(155,.3,'sawtooth',.22,n+.05)}
      else if(name==='obstacle'){tone(110,.16,'square',.3,n);tone(82,.22,'square',.24,n+.04)}
      else if(name==='heart'){tone(880,.1,'sine',.28,n);tone(1318,.18,'sine',.24,n+.08)}
      else if(name==='coin'){tone(1245,.06,'sine',.12,n);tone(1660,.09,'sine',.1,n+.04)}
      else if(name==='combo'){tone(523,.08,'triangle',.26,n);tone(784,.1,'triangle',.26,n+.07);tone(1046,.16,'triangle',.24,n+.14)}
      else if(name==='start'){tone(392,.1,'triangle',.26,n);tone(587,.14,'triangle',.24,n+.08)}},
    music(on){if(!ensure()||ctx.state!=='running')return;
      if(!on||isMuted()){if(mt){clearInterval(mt);mt=null}if(mg)mg.gain.setTargetAtTime(0,ctx.currentTime,.4);return}
      if(mt)return;mg.gain.setTargetAtTime(party?.16:.1,ctx.currentTime,.6);
      const scale=party?[523,659,784,880,1046]:[392,440,523,587,659];let i=0;const bpm=party?280:140;
      const beat=()=>{if(!ctx||isMuted()){return}const t=ctx.currentTime,f=scale[i%scale.length];const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g);g.connect(mg);o.start(t);o.stop(t+.35);
        const b=ctx.createOscillator(),bg=ctx.createGain();b.type='sine';b.frequency.value=f/2;bg.gain.setValueAtTime(.001,t);bg.gain.exponentialRampToValueAtTime(.2,t+.02);bg.gain.exponentialRampToValueAtTime(.001,t+.5);b.connect(bg);bg.connect(mg);b.start(t);b.stop(t+.52);i++};
      beat();mt=setInterval(beat,60000/bpm)}
  }})();
const runVolUI=id=>`<label class=run-vol for=${id}>Volume <input type=range id=${id} min=0 max=100 step=5 value=${Math.round(runAudio.volume*100)} oninput="runAudio.resume();runAudio.setVolume(this.value/100)"></label>`;
/* fullscreen: real Fullscreen API where allowed, otherwise (iPhone Safari, sandboxed frames) the stage is pinned over the page */
const runIsFull=()=>{const st=$('#runstage');return !!st&&(document.fullscreenElement===st||st.classList.contains('run-max'))};
function runFull(){const st=$('#runstage');if(!st)return;const done=()=>{runSize();runDock();if(RUN&&!RUN.over)runRender(RUN);else runDrawIdle(true)};
  if(st.classList.contains('run-max')){st.classList.remove('run-max');return done()}
  if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});return}
  const max=()=>{st.classList.add('run-max');done()};
  if(st.requestFullscreen)st.requestFullscreen().catch(max);else max()}
document.addEventListener('fullscreenchange',()=>{if(!$('#runstage'))return;runSize();runDock();if(RUN&&!RUN.over)runRender(RUN);else runDrawIdle(true)});
/* ----- power-ups -----
   Hint Beacon (max 2 held): press H / the button to rule out ONE wrong answer on the current gate; two choices remain. A hinted correct answer scores half.
   Extra Shield (max 1 held): absorbs the next heart that a wrong gate or boss answer would cost. The answer still counts as wrong (streak, stats, review).
   Obstacles never cost hearts, so the shield is not used on them. */
const RUN_HINT_MAX=2;
/* Ask the charge nurse (Lia 12/2): coins fill a charge-nurse meter; every RUN_CN_COST coins earns one call (max 1 held).
   A call rules out ONE wrong answer like a hint, but because it was paid for with coins, a correct answer keeps full points. */
const RUN_CN_COST=20;
function runCNGain(R){if(R.review)return;R.cnPts=(R.cnPts||0)+1;if(R.cnPts>=RUN_CN_COST){if(!R.cn){R.cn=1;R.cnPts=0;runToast('🩺 Charge nurse is free · ask on the next question',2000);runAudio.sfx('heart')}else R.cnPts=RUN_CN_COST}}
function runUseCN(){const R=RUN;if(!R||R.over||R.paused||!R.cn||!R.gate||R.gate.out!=null||(R.phase!=='read'&&R.phase!=='approach'))return;const g=R.gate;
  const wrong=g.opts.map((_,i)=>i).filter(i=>i!==g.ok);g.out=wrong[Math.floor(Math.random()*wrong.length)];g.cn=1;R.cn=0;R.cnN=(R.cnN||0)+1;runPaintOut();runHud();
  const b=document.querySelector('.run-cnbtn');if(b)b.remove();const hb=document.querySelector('.run-hintbtn');if(hb)hb.remove();runToast('🩺 Charge nurse: “Not that one.” One wrong answer ruled out',1800)}
function runUseHint(){const R=RUN;if(!R||R.over||R.paused||!R.hints||!R.gate||R.gate.out!=null||(R.phase!=='read'&&R.phase!=='approach'))return;const g=R.gate;
  const wrong=g.opts.map((_,i)=>i).filter(i=>i!==g.ok);g.out=wrong[Math.floor(Math.random()*wrong.length)];g.cn=0;R.hints--;R.hN++;runPaintOut();runHud();runToast('Hint: one wrong answer ruled out',1400)}
function runPaintOut(){const R=RUN;if(!R||!R.gate)return;const o=R.gate.out;document.querySelectorAll('.ro-opt').forEach((b,i)=>b.classList.toggle('out',i===o));document.querySelectorAll('#runlanes .rl').forEach((b,i)=>b.classList.toggle('out',i===o))}
/* returns true when the shield took the hit */
function runLoseHeart(R){if(R.shield){R.shield=0;runToast('Shield used · no heart lost',1600);return true}R.hearts--;R.heartPulse='loss';return false}
const runTxt=s=>String(s==null?'':s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
VIEWS.run=()=>{RUN_BANK=null;const th=store.get('runtheme','hall'),sp=store.get('runspeed','chill');const best=store.get('runbest',{});const sk=store.get('runskin','teal');const party=runParty(),mute=runAudio.muted,acc=runAccessory();
  const ART={hall:'#dbe7ee,#9fd3d6',body:'#b52a45,#4a0a1c',city:'#6aa6e0,#ffd9a0'};
  return `<div class=sec-h><h2>Code Run</h2><p>Read each question at your own pace, then steer into the lane with the right answer. Every ${RUN_BOSS}th gate is a boss question; gold ? tokens open a bonus question. Draws from the whole lab: ${runPool().length} gate and ${runQPool().length} token/boss questions in this filter. Five hearts, lost only for wrong answers.</p></div>
  <div class=run-setup><div class=run-pick role=group aria-label="World">${Object.entries(RUN_THEMES).map(([k,t])=>`<button class="run-th${th===k?' on':''}" data-th=${k} aria-pressed="${th===k}" onclick="store.set('runtheme','${k}');route()"><span class=th-art style="--g:${ART[k]}"><i>${t.ic}</i></span><b>${t.name}</b><small>Best ${best[k]||0}</small></button>`).join('')}</div>
   <button class="run-go run-go-top" id=rungotop onclick="runStart()">▶ Start run</button>
   <div class=run-speed role=group aria-label="Speed">${Object.entries(RUN_SPEEDS).map(([k,v])=>`<button class="${sp===k?'on':''}" aria-pressed="${sp===k}" onclick="store.set('runspeed','${k}');route()"><b>${v.name}</b><small>${v.sub}</small></button>`).join('')}</div>
   <details class=run-more${store.get('runmore',false)?' open':''} ontoggle="store.set('runmore',this.open)"><summary>Character, sound and effects</summary>
   <div class=run-skins role=group aria-label="Nurse scrubs"><span class=run-row-lab>Scrubs</span>${RUN_SKINS.map(s=>{const lock=!runSkinUnlocked(s);return `<button class="run-skin${sk===s.id&&!lock?' on':''}${lock?' lock':''}" aria-label="${esc(s.name)}${lock?`, locked: reach best ${s.need} to unlock`:''}" ${lock?`disabled title="Reach best ${s.need} to unlock"`:`aria-pressed="${sk===s.id}" onclick="store.set('runskin','${s.id}');route()"`}><span class=sk-sw style="--a:${s.top};--b:${s.accent}"></span><small>${lock?'🔒 '+s.need:s.name.split(' ')[0]}</small></button>`}).join('')}</div>
   <div class=run-skins role=group aria-label="Accessory"><span class=run-row-lab>Accessory</span>${RUN_ACCESSORIES.map(a=>{const lock=!runAccUnlocked(a);return `<button class="run-skin${acc.id===a.id&&!lock?' on':''}${lock?' lock':''}" aria-label="Accessory: ${esc(a.name)}${lock?`, locked: reach best ${a.need} to unlock`:''}" ${lock?`disabled title="Reach best ${a.need} to unlock"`:`aria-pressed="${acc.id===a.id}" onclick="store.set('runaccessory','${a.id}');route()"`}><b class=acc-ic>${a.ic}</b><small>${lock?'🔒 '+a.need:a.name}</small></button>`}).join('')}</div>
   <div class=run-skins role=group aria-label="Graphics quality"><span class=run-row-lab>Graphics</span>${[['auto','Auto','adapts to your device'],['high','High','full detail'],['low','Low','lighter, smoother']].map(([k,n,d])=>`<button class="run-skin${runQPref()===k?' on':''}" aria-pressed="${runQPref()===k}" title="${d}" onclick="store.set('runq','${k}');route()"><small>${n}</small></button>`).join('')}${store.get('run3dslow',false)&&runQPref()==='auto'?'<small class=run-qnote>Using lighter 2D graphics: 3D was too slow on this device. Choose High to retry 3D.</small>':''}</div>
   ${runLookUI()}
   <div class=run-toggles><button class="run-toggle${party?' on':''}" id=runparty aria-pressed="${party}" onclick="store.set('runparty',!runParty());route()">Party mode<small>${party?'On · glow and confetti':'Off · calm effects'}</small></button>
    <button class="run-toggle" id=runmute aria-pressed="${mute}" onclick="runAudio.resume();runAudio.toggleMute();route()">${mute?'🔇 Sound off':'🔊 Sound on'}<small>${mute?'Muted':'SFX + music'}</small></button>${runVolUI('runvol')}</div>
   <p class=small><b>Ask the charge nurse.</b> 🪙 Every ${RUN_CN_COST} coins earns one charge-nurse call (hold 1): a big button on the next question (or press X) rules out one wrong answer, and a correct answer still scores full points.</p>
   <p class=small><b>Power-ups.</b> 💡 Hint Beacon (hold 2): press H to rule out one wrong answer; a hinted correct answer scores half. 🛡️ Extra Shield (hold 1): your next wrong gate or boss answer keeps its heart.</p></details>${runImpPanel()}${runCredit()}</div>
  <div class=run-stage id=runstage><canvas id=runcv aria-hidden=true></canvas>
   <div class=run-flashfx id=runflashfx aria-hidden=true style=display:none></div>
   <div class=run-top id=runtop><span class=rt-brand><svg viewBox="0 0 32 20" width=30 height=19 aria-hidden=true><path d="M1 11h6l3-9 5 17 4-12 2 4h10" fill=none stroke=#3ee59a stroke-width=2.2 stroke-linecap=round stroke-linejoin=round /></svg>Code Run<sup>™</sup></span><span class=rt-sub>Rapid-Response Simulation</span><span class=rt-sp></span><span class=rt-chip id=rtscen>Scenario: Med-Surg</span><span class=rt-chip id=rtmode>Mode: Chill</span><span class=rt-clock>⏱ <span class=rt-cl>Time Elapsed:</span> <b id=runclock>00:00</b></span></div>
   <div class=run-side id=runside><div class=st-card id=runstep></div><div class=ck-card id=runcheck></div></div>
   <div class=run-mon id=runmon role=img aria-label="Patient monitor"><div class=mn-ecg aria-hidden=true><svg viewBox="0 0 240 40" preserveAspectRatio=none><g class=mn-trace><path class=mn-nsr d="M0 24h20l4-3 4 3h12l3 3 4-20 4 28 3-11h18l4-4 6 4h14M120 24h20l4-3 4 3h12l3 3 4-20 4 28 3-11h18l4-4 6 4h14M240 24h20l4-3 4 3h12l3 3 4-20 4 28 3-11h18l4-4 6 4h14" /><path class=mn-vf d="M0 20l5 14 4-26 5 30 4-30 5 26 4-24 5 28 4-26 5 24 4-22 5 22 4-20 5 18 4-14 5 10 4-6 5 3h6M120 20l5 14 4-26 5 30 4-30 5 26 4-24 5 28 4-26 5 24 4-22 5 22 4-20 5 18 4-14 5 10 4-6 5 3h6M240 20l5 14 4-26 5 30 4-30 5 26 4-24 5 28 4-26 5 24 4-22 5 22 4-20 5 18 4-14 5 10 4-6 5 3h6" /></g></svg><b class=mn-rh id=mnrh>NSR</b></div><div class=mn-v><span>HR <b id=mnhr>72</b></span><span>SpO₂ <b id=mnsp>99%</b></span><span>BP <b id=mnbp>118/76</b></span></div><div class=mn-alert id=mnal hidden>⚠ CARDIAC ARREST</div></div>
   <div class=run-streak id=runstreak aria-hidden=true></div>
   <div class=run-hud><span class=run-hearts id=runhearts></span><div class=run-prog id=runprog></div><span class=run-combo id=runcombo hidden></span><span class=run-score id=runscore></span><button class="run-ab" id=runmutebtn onclick="runAudio.resume();runAudio.toggleMute();runHud()" aria-label="Mute" hidden>🔊</button><button class="run-pz" id=runpz onclick="runPause()" aria-label="Pause" hidden>❚❚<span class=pz-t> Pause</span></button></div>
   <div class=run-power id=runpower></div>
   <button class=run-fs id=runfs onclick="runFull()" aria-label="Toggle fullscreen">⛶</button>
   <div class=run-lanes id=runlanes hidden></div>
   <div class=run-seg id=runseg hidden></div>
   <div class=run-toast id=runtoast hidden></div>
   <div class=run-fb id=runflash hidden role=status aria-live=polite></div>
   <div class="run-over menu" id=runover><div class=run-title aria-hidden=true>CODE<span>RUN</span></div><div class=run-card>
     <ol class=run-how><li><b>Read.</b> The run waits for you.</li><li><b>Pick</b> A, B or C.</li><li><b>Steer</b> with arrows, swipe or tap.</li></ol>
     <button class="btn primary big run-go" id=runstartbtn onclick="runStart()">▶ Start run</button><small class=run-keys>▲ jump · ▼ slide · P pause</small></div></div>
   <div class=run-read id=runread hidden></div>
   <div class=run-q id=runq hidden></div>
   <div class=run-over id=runpause hidden><div class=run-card><h2>Paused</h2><p>Press P or Esc to resume.</p>${runVolUI('runvol2')}<p><button class=btn onclick="runFull()">⛶ Fullscreen on/off</button></p><div class=qbtns><button class="btn primary big" onclick="runPause(false)">Resume</button><button class=btn onclick="runEnd()">End run · see summary</button></div></div></div>
  </div>
  <div class=run-pad><button onpointerdown="runPad('L')" aria-label="Move left">◀</button><button onpointerdown="runPad('U')">▲ Jump</button><button onpointerdown="runPad('D')">▼ Slide</button><button onpointerdown="runPad('R')" aria-label="Move right">▶</button></div>`};
VIEWS.run.after=()=>{if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}RUN=null;runAudio.music(false);runSize();runEnsure3D();runDrawIdle()};
function runSize(){const cv=$('#runcv');if(!cv)return;const st=$('#runstage');const w=st.clientWidth;const full=document.fullscreenElement===st||st.classList.contains('run-max');const h=full?innerHeight:Math.round(w<600?Math.max(520,Math.min(640,innerHeight*.72)):Math.min(660,Math.max(480,innerHeight*.74)));
  const dock=RUN&&!RUN.over?(RUN.dockH||(w<600?152:128)):0,vh=h-dock;st.classList.toggle('running',!!dock);st.style.setProperty('--dock',dock+'px');
  const dpr=Math.min(run3dOn()?1:RQ_PR[RQ.lv]||1,window.devicePixelRatio||1),pw=run3dOn()?1:w*dpr,ph=run3dOn()?1:h*dpr;if(cv.width!==Math.round(pw)||cv.height!==Math.round(ph)){cv.width=pw;cv.height=ph}cv.style.height=h+'px';st.style.height=h+'px';cv.getContext('2d').setTransform(run3dOn()?1:dpr,0,0,run3dOn()?1:dpr,0,0);cv._w=w;cv._h=vh;cv._full=h;cv._dpr=dpr;if(run3dOn())RUN3D.resize(w,h,dock)}
window.addEventListener('resize',()=>{if(!$('#runcv'))return;runSize();if(RUN&&!RUN.over)runRender(RUN);else runDrawIdle(true)});
/* ----- game question bank: an adapter over every lab pool (nothing is copied into pool files) -----
   Gate item (array): [question, answer, distractors, chapter, source, rationale, {id, rat:{option:rationale}}]
   - RF rapid-fire items, and short stand-alone single-answer MC items from QB/SW/TR/MK/XQ -> A/B/C gates (correct + 2 of its own distractors, text unchanged).
   - Everything else (long MC, SATA, matrix, cloze, bowtie, highlight, numeric, PM monitor items, NGN items) -> ? token / boss via renderQ. */
const RUN_GATE_STEM=150,RUN_GATE_OPT=55;
let RUN_BANK=null;
function runGateOK(q){if(q.fmt!=='mc'||!q.o||q.o.length<3||q.o.filter(o=>o[1]).length!==1||q.mon)return false;
  if(/<(table|ul|ol|div|img|svg)/i.test(q.stem))return false;const st=runTxt(q.stem);
  return st.length<=RUN_GATE_STEM&&!/\b(above|exhibit|chart|following table)\b/i.test(st)&&q.o.every(o=>runTxt(o[0]).length<=RUN_GATE_OPT&&!/<(table|ul|div|img|svg)/i.test(o[0])&&!/\b(all|none|both) of (the|these)\b/i.test(o[0]))}
/* NGN items only make sense with their case chart, so the chart travels with the item (collapsed) */
function runChart(c,i){const E=c.ehr,notes=E.notes.filter(n=>!n[3]).map(n=>[n[0],n[1]]);for(let k=1;k<=i;k++){const u=c.unfold&&c.unfold[k];if(u)notes.push([u[0],u[1]])}
  return `<details class=run-chart open><summary>Patient chart · ${esc(c.who)}</summary><div>${notes.map(n=>`<p><b>${esc(n[0])}</b> ${n[1]}</p>`).join('')}${E.hp}
  <div class=tablewrap><table class=t><tr><th>Time</th><th>Temp</th><th>HR</th><th>RR</th><th>BP</th><th>SpO₂</th><th>Pain</th></tr>${E.vs.map(v=>`<tr>${v.map(x=>`<td>${esc(String(x))}</td>`).join('')}</tr>`).join('')}</table></div>
  <div class=tablewrap><table class=t><tr><th>Lab (reference)</th><th>${esc(E.labcols[0])}</th><th>${esc(E.labcols[1])}</th></tr>${E.labs.map(l=>`<tr><td>${esc(l[0])} (${esc(l[1])})</td><td>${esc(l[2])}</td><td>${esc(l[3])}${l[4]?' '+l[4]:''}</td></tr>`).join('')}</table></div>
  <p><b>Orders</b></p><ul>${E.orders.map(o=>`<li>${o}</li>`).join('')}</ul></div></details>`}
function runBank(){if(RUN_BANK)return RUN_BANK;const gates=[],qs=[],seen=new Set();
  RF.forEach((r,i)=>gates.push([r[0],r[1],r[2],r[3],r[4],'',{id:'rf'+i,rat:{}}]));
  const add=q=>{const t=TOPIC(q.tp);if(!t||!q.id||seen.has(q.id))return;seen.add(q.id);
    if(runGateOK(q)){const c=q.o.find(o=>o[1]),rat={};q.o.forEach(o=>rat[runTxt(o[0])]=runTxt(o[2]));const std=/class=['"]?std/.test(q.stem);gates.push([runTxt(q.stem.replace(/<b class=['"]?std['"]?>[^<]*<\/b>/g,'')),runTxt(c[0]),q.o.filter(o=>!o[1]).map(o=>runTxt(o[0])),t.ch,(q.src||'')+(std?(q.src?' · ':'')+'Std':''),runTxt(c[2]),{id:q.id,rat}])}
    else{let x=q;if(q.mon){const m=q.mon;x=Object.assign({},q,{stem:`<p class=run-mon><b>${esc(m.who)}</b> · ${esc(m.dx)}<br>HR ${m.hr} · BP ${esc(m.bp)} · SpO₂ ${m.spo2}% · RR ${m.rr} · T ${esc(m.t)}</p>`+q.stem})}qs.push({q:x,ch:t.ch})}};
  const pools=[typeof QB!=='undefined'&&QB,typeof SW!=='undefined'&&SW,typeof PM!=='undefined'&&PM,typeof TR!=='undefined'&&TR,typeof MK!=='undefined'&&MK,typeof XQ!=='undefined'&&XQ];
  pools.forEach(p=>p&&p.forEach(add));
  if(typeof NGN!=='undefined')NGN.forEach(c=>{const t=TOPIC(c.tp);if(!t)return;c.items.forEach((q,i)=>{const id=c.id+'-i'+i;qs.push({q:Object.assign({},q,{id,tp:c.tp,stem:runChart(c,i)+q.stem}),ch:t.ch})})});
  return RUN_BANK={gates,qs}}
function runBankCounts(){const B=runBank(),o={};for(const ch of CH_ORDER){const g=B.gates.filter(x=>x[3]===ch).length,q=B.qs.filter(x=>x.ch===ch).length;o[ch]={gate:g,tokenBoss:q,total:g+q}}return o}
function runPool(){const imp=runImpGates(),src=imp.length?runSrc():'lab',f=r=>filter==='all'||r[3]===filter;const mine=imp.filter(f);
  if(src==='mine'&&mine.length)return mine;const lab=runBank().gates.filter(f);return src==='lab'?lab:lab.concat(mine)}
const runQPool=()=>runSrc()==='mine'&&runImpGates().some(r=>filter==='all'||r[3]===filter)?[]:runBank().qs.filter(x=>filter==='all'||x.ch===filter).map(x=>x.q);
/* ----- imported questions: parsed from JSON / CSV / TXT / pasted text, validated, kept only in localStorage (n316e4:runimport).
   Imported text is never treated as HTML: it is stored raw and escaped at every render. Built-in pools are never touched. ----- */
const RUN_IMP_KEY='n316e4:runimport',RUN_IMP={q:220,o:90,why:500,src:80,perSet:200,total:600,chars:200000};
function runImpLoad(){try{const d=JSON.parse(localStorage.getItem(RUN_IMP_KEY));if(d&&d.v===1&&Array.isArray(d.sets))
  return{v:1,sets:d.sets.filter(x=>x&&typeof x.id==='string'&&/^s[a-z0-9]+$/.test(x.id)&&Array.isArray(x.items)).map(x=>({id:x.id,name:String(x.name),items:x.items.map(i=>runImpCheck(i).item).filter(Boolean)}))}}catch(e){}return{v:1,sets:[]}}
function runImpSave(d){try{localStorage.setItem(RUN_IMP_KEY,JSON.stringify(d));return true}catch(e){return false}}
const runClean=v=>(typeof v==='string'||typeof v==='number')?String(v).replace(/[\u0000-\u001f\u007f]+/g,' ').replace(/\s+/g,' ').trim():'';
/* one raw record {q,a,w[],ch,why,src} -> {item} or {err} */
function runImpCheck(r){if(!r||typeof r!=='object')return{err:'not a question record'};
  const q=runClean(r.q),a=runClean(r.a),w=(Array.isArray(r.w)?r.w:[]).map(runClean).filter(Boolean),why=runClean(r.why),src=runClean(r.src);
  let ch=runClean(r.ch).replace(/^ch(apter)?\.?\s*/i,'');if(!['50','51','21'].includes(ch))ch='my';
  if(!q)return{err:'missing question text'};if(!a)return{err:'no correct answer marked'};if(w.length<2)return{err:'needs at least 2 wrong answers'};if(w.length>7)return{err:'more than 7 wrong answers'};
  if(q.length>RUN_IMP.q)return{err:`question longer than ${RUN_IMP.q} characters`};if([a,...w].some(o=>o.length>RUN_IMP.o))return{err:`an answer is longer than ${RUN_IMP.o} characters`};
  if(new Set([a,...w].map(x=>x.toLowerCase())).size!==w.length+1)return{err:'duplicate answers'};
  return{item:{q,a,w,ch,why:why.slice(0,RUN_IMP.why),src:src.slice(0,RUN_IMP.src)}}}
function runFromObj(o){if(!o||typeof o!=='object')return null;const r={q:o.q??o.question??o.stem,why:o.why??o.rationale??o.explanation,src:o.src??o.source,ch:o.ch??o.chapter};
  if(Array.isArray(o.options)){const opts=o.options.map(runClean);let k=o.answer??o.correct;
    if(typeof k!=='number'){const t=runClean(k);let i=opts.indexOf(t);if(i<0&&/^[a-h]$/i.test(t))i=t.toLowerCase().charCodeAt(0)-97;k=i}
    r.a=opts[k];r.w=opts.filter((_,i)=>i!==k)}
  else{r.a=o.answer??o.correct;r.w=o.wrong??o.distractors}return r}
function runCSVRows(t){const rows=[];let row=[],cell='',inq=false;for(let i=0;i<t.length;i++){const c=t[i];
    if(inq){if(c==='"'){if(t[i+1]==='"'){cell+='"';i++}else inq=false}else cell+=c}
    else if(c==='"'&&!cell.trim()){inq=true;cell=''}else if(c===','){row.push(cell);cell=''}else if(c==='\n'){row.push(cell);rows.push(row);row=[];cell=''}else if(c!=='\r')cell+=c}
  if(cell||row.length){row.push(cell);rows.push(row)}if(inq)throw new Error('CSV has an unclosed quote');return rows.filter(r=>r.some(c=>c.trim()))}
function runFromCSV(t){const rows=runCSVRows(t);if(!rows.length)return[];const h=rows[0].map(x=>x.trim().toLowerCase());
  if(h.includes('question')){const at=n=>h.indexOf(n);return rows.slice(1).map(r=>({q:r[at('question')],a:r[at('answer')>=0?at('answer'):at('correct')],w:h.map((n,i)=>/^(wrong|distractor)/.test(n)?r[i]:'').filter(x=>x&&x.trim()),ch:r[at('chapter')],why:r[at('rationale')],src:r[at('source')]}))}
  return rows.map(r=>({q:r[0],a:r[1],w:r.slice(2)}))}
/* TXT: blank-line separated blocks (question, then "A) ..." options with * on the right one or an "Answer: B" line), or one "question | correct | wrong | wrong" per line */
function runFromText(t){const out=[];for(const block of t.replace(/\r/g,'').split(/\n\s*\n/)){const lines=block.split('\n').map(x=>x.trim()).filter(Boolean);if(!lines.length)continue;
    if(lines.every(l=>l.split('|').length>=4)){lines.forEach(l=>{const c=l.split('|');out.push({q:c[0],a:c[1],w:c.slice(2)})});continue}
    const r={q:'',w:[]},opts=[];let key=null;
    for(const l of lines){let m;if((m=l.match(/^(answer|correct)\s*[:=]\s*(.+)$/i)))key=m[2].trim();else if((m=l.match(/^(why|rationale|explanation)\s*:\s*(.*)$/i)))r.why=m[2];
      else if((m=l.match(/^(chapter|ch)\s*:\s*(.*)$/i)))r.ch=m[2];else if((m=l.match(/^source\s*:\s*(.*)$/i)))r.src=m[1];
      else if((m=l.match(/^(\*)?\s*(?:([A-Ha-h])[).]|[-•])\s+(.*?)\s*(\*)?$/)))opts.push({id:(m[2]||'').toLowerCase(),t:m[3],ok:!!(m[1]||m[4])});
      else if(!opts.length)r.q+=(r.q?' ':'')+l.replace(/^(q(uestion)?\s*[:.]|\d+[).])\s*/i,'');else opts[opts.length-1].t+=' '+l}
    let ok=opts.filter(o=>o.ok);if(!ok.length&&key){const k=key.toLowerCase().replace(/[).]$/,'');ok=opts.filter(o=>o.id===k||o.t.toLowerCase()===k)}
    if(ok.length===1){r.a=ok[0].t;r.w=opts.filter(o=>o!==ok[0]).map(o=>o.t)}else r.w=opts.map(o=>o.t);out.push(r)}return out}
function runImpParse(text){const t=String(text||'').replace(/^\uFEFF/,'').trim();if(!t)return{items:[],errors:['Nothing to import.']};
  if(t.length>RUN_IMP.chars)return{items:[],errors:['Input is larger than 200,000 characters.']};
  let raw,fmt;try{if(t[0]==='['||t[0]==='{'){fmt='JSON';const j=JSON.parse(t),list=Array.isArray(j)?j:j&&j.questions;if(!Array.isArray(list))throw new Error('expected an array or {"questions":[…]}');raw=list.map(runFromObj)}
    else{const first=t.split('\n')[0].toLowerCase(),csvHead=first.includes(',')&&/(^|,)\s*"?question"?\s*(,|$)/.test(first),txt=/^\s*(\*\s*)?(?:[A-Ha-h][).]|[-•])\s+/m.test(t)||t.split('\n')[0].split('|').length>=4;
      if(!csvHead&&txt){fmt='Text';raw=runFromText(t)}else{fmt='CSV';raw=runFromCSV(t)}}}catch(e){return{items:[],errors:['Could not read the input: '+e.message]}}
  const items=[],errors=[];raw.forEach((r,i)=>{const c=runImpCheck(r);if(c.item)items.push(c.item);else errors.push(`Question ${i+1}: ${c.err}.`)});
  if(items.length>RUN_IMP.perSet){errors.push(`Only the first ${RUN_IMP.perSet} questions were kept.`);items.length=RUN_IMP.perSet}
  if(!items.length&&!errors.length)errors.push('No questions found.');return{items,errors,fmt}}
function runImpAdd(name,text){const p=runImpParse(text);if(!p.items.length)return Object.assign(p,{added:0});const d=runImpLoad(),have=d.sets.reduce((n,x)=>n+x.items.length,0);
  if(have+p.items.length>RUN_IMP.total)return{added:0,errors:[`Limit is ${RUN_IMP.total} imported questions. Remove a set first.`]};
  d.sets.push({id:'s'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),name:runClean(name).slice(0,60)||`My set ${d.sets.length+1}`,items:p.items});
  if(!runImpSave(d))return{added:0,errors:['Storage is full or blocked; nothing was saved.']};RUN_BANK=null;return Object.assign(p,{added:p.items.length})}
function runImpRemove(id){const d=runImpLoad();d.sets=d.sets.filter(x=>x.id!==id);runImpSave(d);if(!d.sets.length)store.set('runsrc','both');RUN_BANK=null;route()}
function runImpGates(){const out=[];runImpLoad().sets.forEach(set=>set.items.forEach((x,i)=>out.push([x.q,x.a,x.w,x.ch,x.src||set.name,x.why,{id:`imp-${set.id}-${i}`,rat:{},imp:true}])));return out}
function runImpFile(inp){const f=inp.files&&inp.files[0];if(!f)return;const msg=$('#runimpmsg');if(f.size>RUN_IMP.chars*2){msg.textContent='File is too large.';return}
  const rd=new FileReader();rd.onload=()=>{$('#runimptext').value=String(rd.result);if(!$('#runimpname').value)$('#runimpname').value=f.name.replace(/\.[^.]+$/,'');msg.textContent='File loaded. Press Import to check it.'};rd.onerror=()=>{msg.textContent='Could not read that file.'};rd.readAsText(f)}
function runImpGo(){const r=runImpAdd($('#runimpname').value,$('#runimptext').value);const skip=r.errors.slice(0,5).join(' ')+(r.errors.length>5?` (+${r.errors.length-5} more)`:'');
  const text=r.added?`Imported ${r.added} question${r.added>1?'s':''} (${r.fmt}).${r.errors.length?' Skipped: '+skip:''}`:'Nothing imported. '+skip;
  if(r.added){RUN_IMP_MSG=text;route()}else $('#runimpmsg').textContent=text}
let RUN_IMP_MSG='';
const runChLab=c=>c==='my'?'Imported':'Ch '+c;
const runSrc=()=>store.get('runsrc','both');
function runImpPanel(){const d=runImpLoad(),n=d.sets.reduce((a,x)=>a+x.items.length,0),src=runSrc(),msg=RUN_IMP_MSG;RUN_IMP_MSG='';
  return `<details class="run-more run-imp"${store.get('runimpopen',false)||msg?' open':''} ontoggle="store.set('runimpopen',this.open)"><summary>My questions${n?` (${n})`:''}</summary>
   <p class=small>Paste text or load a .json, .csv or .txt file. Each question needs one correct answer and at least two wrong ones.</p>
   <pre class=run-impeg>Which finding is expected?
A) First answer *
B) Second answer
C) Third answer
Why: optional rationale
Chapter: 50</pre>
   <p class=small>CSV: <code>question,answer,wrong1,wrong2,chapter,rationale</code>. JSON: <code>[{"question":"…","answer":"…","wrong":["…","…"]}]</code></p>
   <label class=run-implab for=runimpname>Set name</label><input id=runimpname maxlength=60>
   <label class=run-implab for=runimptext>Questions</label><textarea id=runimptext rows=6 spellcheck=false></textarea>
   <div class=run-improw><input type=file id=runimpfile aria-label="Question file" accept=".json,.csv,.txt,text/plain,text/csv,application/json" onchange="runImpFile(this)"><button class="btn primary" id=runimpbtn onclick="runImpGo()">Import</button></div>
   <p id=runimpmsg role=status aria-live=polite class=small>${esc(msg)}</p>
   ${d.sets.length?`<ul class=run-impsets>${d.sets.map(x=>`<li><span><b>${esc(x.name)}</b> · ${x.items.length}</span><button class=btn onclick="runImpRemove('${x.id}')" aria-label="Remove ${esc(x.name)}">Remove</button></li>`).join('')}</ul>
   <div class=run-impsrc role=group aria-label="Question source">${[['both','Lab + mine'],['mine','Mine only'],['lab','Lab only']].map(([k,l])=>`<button class="run-toggle${src===k?' on':''}" aria-pressed="${src===k}" onclick="store.set('runsrc','${k}');route()">${l}</button>`).join('')}</div>
   <p class=small>Questions without a chapter appear under the All filter.</p>`:''}</details>`}
/* random draw without repeats until the (chapter-filtered) pool is used up; remembered across runs */
function runTake(kind){const pool=kind==='g'?runPool():runQPool();if(!pool.length)return null;const id=x=>kind==='g'?x[6].id:x.id;
  const all=store.get('runseen',{});let seen=new Set(all[kind]||[]),fresh=pool.filter(x=>!seen.has(id(x)));
  if(!fresh.length){pool.forEach(x=>seen.delete(id(x)));fresh=pool}
  const it=fresh[Math.floor(Math.random()*fresh.length)];seen.add(id(it));all[kind]=[...seen];store.set('runseen',all);return it}
function runStart(review){const th=store.get('runtheme','hall'),sp=RUN_SPEEDS[store.get('runspeed','chill')]||RUN_SPEEDS.chill;
  const queue=review&&RUN_LAST?[...RUN_LAST.missRF.map(m=>({k:'rf',it:m.it})),...RUN_LAST.missQ.map(q=>({k:'q',q}))]:null;
  if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}cancelAnimationFrame(runDrawIdle._r);
  const party=runParty()&&!runRM(),skin=runSkin(),accessory=runAccessory();
  RUN={th,T:RUN_THEMES[th],sp,party,skin,accessory,ward:'',lane:1,x:1,vx:0,y:0,vy:0,slide:0,land:0,step:0,hearts:RUN_HEARTS,score:0,scoreShown:0,dist:0,objs:[],t:0,inv:0,hitstop:0,paused:false,over:false,phase:'read',gate:null,streak:0,best:0,tier:1,hints:0,shield:0,hN:0,cn:0,cnPts:0,cnN:0,hOK:0,coins:[],coinN:0,nextCoin:0,gN:0,gOK:0,qN:0,qOK:0,tN:0,tOK:0,ch:{},
    missRF:[],missQ:[],again:[],last:performance.now(),shake:0,nextObs:1e9,review:!!(queue&&queue.length),queue,qTotal:queue?queue.length:0,flashG:0};
  ['#runover','#runpause','#runq','#runflash','#runtoast','#runseg'].forEach(s=>$(s).hidden=true);$('#runover').classList.remove('sum');$('#runpz').hidden=false;$('#runmutebtn').hidden=false;RFX.parts=[];
  runAudio.resume();runAudio.setParty(party);if(!runAudio.muted)runAudio.music(true);runAudio.sfx('start');
  runQStart();runGlass();$('#runstage').classList.remove('segrun');runEnsure3D();runSize();if(run3dOn()){RUN3D.setLevel(RQ.lv);RUN3D.reset(RUN)}
  runHud();runNextGate();RUN.raf=requestAnimationFrame(runLoop);
  // the page scrolls inside <main>, not the window: bring the whole stage into view
  $('#runstage').scrollIntoView({block:'start',behavior:'instant'})}
function runAlive(R){return R&&RUN===R&&!R.over&&$('#runcv')}
function runNextGate(){const R=RUN;if(!runAlive(R))return;$('#runlanes').hidden=true;$('#runseg').hidden=true;$('#runstage').classList.remove('segrun');R.seg=null;$('#runflash').hidden=true;R.objs=[];R.coins=[];R.nextCoin=0;R.gate=null;R.wait=false;R.nextObs=1e9;
  let it;
  if(R.review){const nx=R.queue.shift();if(!nx)return runEnd();R.qDone=R.qTotal-R.queue.length;if(nx.k==='q')return runBoss(nx.q);it=nx.it}
  else{if(R.gN>0&&R.gN%RUN_BOSS===0&&!R.bossDone){R.bossDone=true;return runBoss()}R.bossDone=false;
    const due=R.again.findIndex(a=>a.at<=R.gN);it=due>=0?R.again.splice(due,1)[0].it:runTake('g');if(!it)return runEnd()}
  const opts=shuffle([it[1],...shuffle(it[2]).slice(0,2)]);R.gate={it,opts,ok:opts.indexOf(it[1]),z:null,res:null,pick:null,t:0};R.phase='read';R.lane=1;R.ward=(it&&it[3])||R.ward;runHud();
  const rd=$('#runread');rd.hidden=false;R.hudNeed=1;const lab=R.review?`Review ${R.qDone} of ${R.qTotal}`:`Gate ${R.gN+1}`;
  rd.innerHTML=`<div class=run-rcard role=dialog aria-label="Gate question"><div class=run-rh><span class="pill c${it[3]}">${runChLab(it[3])}</span><small>${lab} · no timer</small></div><h3>${esc(it[0])}</h3>
   <div class=run-ropts>${opts.map((o,i)=>`<button class="ro-opt l${i}${i===R.lane?' sel':''}" onclick="runPickLane(${i})" aria-label="Lane ${'ABC'[i]}: ${esc(o)}"><em>${'ABC'[i]}</em><span>${esc(o)}</span></button>`).join('')}</div>
   ${R.cn?`<button class="btn run-cnbtn" onclick="runUseCN()">🩺 Ask the charge nurse <small>rules out one wrong answer · full points · key X</small></button>`:''}<div class=run-rgo><button class="btn primary" onclick="runGo()">Run lane <span id=rgolane>${'ABC'[R.lane]}</span> ▶</button>${R.hints?`<button class="btn run-hintbtn" onclick="runUseHint()">💡 Use hint (${R.hints})</button>`:''}<small>Tap an answer to run into its lane. You can still switch lanes while running.</small></div></div>`;
  const b=rd.querySelector('.ro-opt.sel');if(b)b.focus({preventScroll:true})}
function runSel(d){const R=RUN;if(!R)return;R.lane=Math.max(0,Math.min(2,R.lane+d));document.querySelectorAll('.ro-opt').forEach((b,k)=>b.classList.toggle('sel',k===R.lane));const g=$('#rgolane');if(g)g.textContent='ABC'[R.lane];
  const b=document.querySelector('.ro-opt.sel');if(b)b.focus({preventScroll:true})}
function runPickLane(i){const R=RUN;if(!R||R.over||R.paused)return;if(R.phase==='read'){R.lane=i;runGo();return}if(R.phase==='approach'){R.lane=i;runLanesPaint()}}
function runGo(){const R=RUN;if(!R||R.phase!=='read'||R.paused)return;R.phase='approach';$('#runread').hidden=true;R.gate.z=34;runPanels();
  if(!R.review&&!R.noToken&&R.gN%RUN_BOSS===1&&runQPool().length)R.objs.push({k:'q',lane:Math.random()<.5?0:2,z:20});
  if(!R.review&&!R.noToken){const m=R.gN%RUN_BOSS,k=m===2&&R.hints<RUN_HINT_MAX?'hint':m===4&&!R.shield?'shield':null;if(k)R.objs.push({k,lane:Math.random()<.5?0:2,z:20})}R.nextObs=R.sp.obs&&!R.review?R.t+.9:1e9;
  $('#runlanes').hidden=false;R._lp=-1;runLanesPaint();runPaintOut();runDock();R.last=performance.now();$('#runstage').focus?.({preventScroll:true})}
/* size the answer dock to this gate's text so nothing is clipped and nothing covers the playfield */
function runDock(){const R=RUN,L=$('#runlanes');if(!R||!L||L.hidden)return;const min=$('#runstage').clientWidth<600?152:128;L.style.height='auto';const need=Math.ceil(L.scrollHeight)+11;L.style.height='';
  R.dockH=Math.max(min,need);runSize();runRender(R)}
function runFbFit(){const R=RUN,fb=$('#runflash'),st=$('#runstage');if(!R||!fb||fb.hidden)return;const need=Math.min(Math.round(st.clientHeight*.5),Math.ceil(fb.scrollHeight)+22);
  if(need>(R.dockH||0)){R.dockH=Math.max(need,st.clientWidth<600?152:128);runSize();runRender(R)}}
function runLanesPaint(){const R=RUN,L=$('#runlanes');if(!R||!R.gate||!L||L.hidden||R._lp===R.lane)return;R._lp=R.lane;
  L.innerHTML=`<div class=rl-kick>💬 Team Communication · tap or press A / B / C</div><div class=rl-q>${esc(R.gate.it[0])}</div><div class=rl-row>${R.gate.opts.map((o,i)=>`<button class="rl l${i}${R.lane===i?' here':''}" onclick="runPickLane(${i})" tabindex=-1><em>${'ABC'[i]}</em><span>${esc(o)}</span></button>`).join('')}</div>`;runPaintOut()}
/* ? token: pauses the run for a full NCLEX-style item. Bonus only: +200 if right, no heart at stake. */
function runToken(){const R=RUN,q=runTake('q');if(!q)return;R.phase='token';const box=$('#runq');box.hidden=false;$('#runlanes').hidden=true;runAudio.sfx('heart');
  box.innerHTML=`<div class="run-qcard tok" role=dialog aria-label="Token question"><div class=run-qh><b tabindex=-1><i class=run-coin>?</i> Token question</b><small>Run is paused. Right: +200. No hearts at stake.</small></div><div id=runqq></div></div>`;box.scrollTop=0;box.querySelector('.run-qh b').focus({preventScroll:true});
  renderQ(q,$('#runqq'),{onDone:(s,m)=>{if(!runAlive(R))return;R.tN++;const ok=s>=m,t=TOPIC(q.tp);runTally(R,t&&t.ch,ok);if(ok){R.tOK++;R.score+=200;runAudio.sfx('correct')}else{R.missQ.push(q);runAudio.sfx('wrong')}runHud();
    const b=document.createElement('div');b.className='pager run-qnext';b.innerHTML=`<span class=small>${ok?'+200 points.':'Read the rationale, then continue.'}</span><button class="btn primary">Back to the run →</button>`;
    b.querySelector('button').onclick=()=>{box.hidden=true;R.phase='approach';R.inv=0;$('#runlanes').hidden=false;R._lp=-1;runLanesPaint();R.last=performance.now()};$('#runqq').appendChild(b)}})}
function runTally(R,ch,ok){if(!ch)return;const c=R.ch[ch]||(R.ch[ch]=[0,0]);c[1]++;if(ok)c[0]++}
function runBoss(q){const R=RUN;q=q||runTake('q');if(!q){R.bossDone=true;return runNextGate()}R.phase='boss';const bt=TOPIC(q.tp);if(bt&&bt.ch)R.ward=bt.ch;runHud();const box=$('#runq');box.hidden=false;
  const rule=R.review?'Review question · no hearts at stake.':`Right: +1 heart (max ${RUN_HEARTS}) and +300. Wrong: −1 heart${R.shield?' (your shield takes it)':''}.`;
  box.innerHTML=`<div class=run-qcard role=dialog aria-label="Boss question"><div class=run-qh><b tabindex=-1>👑 Boss question</b><small>${rule}</small></div><div id=runqq></div></div>`;box.scrollTop=0;
  box.querySelector('.run-qh b').focus({preventScroll:true});
  renderQ(q,$('#runqq'),{onDone:(s,m)=>{if(!runAlive(R))return;R.qN++;const ok=s>=m;runTally(R,bt&&bt.ch,ok);if(ok){R.qOK++;R.score+=300;if(!R.review&&R.hearts<RUN_HEARTS){R.hearts=Math.min(RUN_HEARTS,R.hearts+1);R.heartPulse='gain';runAudio.sfx('heart')}runFx('ok');runFlash('ok');runAudio.sfx('correct')}else{R.missQ.push(q);if(!R.review){runLoseHeart(R);R.shake=runRM()?0:.3;R.hitstop=runRM()?0:.18}runFx('bad');runFlash('bad');runAudio.sfx('wrong')}runHud();
    const b=document.createElement('div');b.className='pager run-qnext';const dead=R.hearts<=0;b.innerHTML=`<span class=small>${ok?'Boss cleared.':'Read the rationale, then continue.'}</span><button class="btn primary">${dead?'See summary':'Keep running →'}</button>`;
    b.querySelector('button').onclick=()=>{box.hidden=true;if(R.hearts<=0)return runEnd();runNextGate()};$('#runqq').appendChild(b)}})}
function runPause(force){const R=RUN;if(!R||R.over||R.phase==='boss'||R.phase==='token')return;R.paused=force!=null?!!force:!R.paused;const p=$('#runpause');if(!p)return;p.hidden=!R.paused;
  if(R.paused)p.querySelector('.btn.primary').focus({preventScroll:true});else{R.last=performance.now();const b=document.querySelector('#runread:not([hidden]) .ro-opt.sel,#runflash:not([hidden]) button');if(b)b.focus({preventScroll:true})}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&RUN&&!RUN.over&&$('#runcv'))runPause(true)});
document.addEventListener('keydown',e=>{const R=RUN;if(!$('#runcv')||!R||R.over)return;const tg=e.target;
  if(e.metaKey||e.ctrlKey||e.altKey||(tg&&tg.closest&&(tg.closest('#runq')||tg.matches('input,select,textarea'))))return;
  const key=e.key,lk=key.length===1?key.toLowerCase():key;
  if(lk==='p'||key==='Escape'){if(R.phase!=='boss'&&R.phase!=='token'){e.preventDefault();runPause()}return}
  if(lk==='f'){e.preventDefault();runFull();return}
  if(R.paused)return;if(lk==='n'&&R.phase==='run'){e.preventDefault();runSegSkip();return}if(lk==='h'){e.preventDefault();runUseHint();const b=document.querySelector('.run-hintbtn');if(b)b.remove();return}if(lk==='x'&&R.cn){e.preventDefault();runUseCN();return}
  const abc={a:0,b:1,c:2,'1':0,'2':1,'3':2}[lk];
  if(R.phase==='read'){if(abc!=null){e.preventDefault();runPickLane(abc)}else if(key==='ArrowLeft'||key==='ArrowRight'||key==='ArrowUp'||key==='ArrowDown'){e.preventDefault();runSel(key==='ArrowLeft'||key==='ArrowUp'?-1:1)}
    else if(key===' '||key==='Enter'){if(tg&&tg.classList&&tg.classList.contains('ro-opt'))return;e.preventDefault();runGo()}return}
  if(R.phase==='result'&&R.wait&&(key===' '||key==='Enter')){e.preventDefault();runContinue();return}
  if(R.phase!=='approach'&&R.phase!=='run'&&R.phase!=='result')return;if(abc!=null&&R.phase==='approach'){e.preventDefault();runPickLane(abc);return}
  const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',' ':'U',w:'U',ArrowDown:'D',s:'D'}[lk];if(!k)return;e.preventDefault();runKey(k)});
(()=>{let sx=0,sy=0,st=0,on=false;
  document.addEventListener('pointerdown',e=>{if(!e.target.closest||!e.target.closest('#runcv'))return;on=true;sx=e.clientX;sy=e.clientY;st=performance.now()});
  document.addEventListener('pointerup',e=>{if(!on)return;on=false;const R=RUN;if(!R||R.over||R.paused)return;const dx=e.clientX-sx,dy=e.clientY-sy,m=Math.max(Math.abs(dx),Math.abs(dy));
    if(m>=28)return runPad(Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'U':'D'));
    if(m<12&&performance.now()-st<400){const cv=$('#runcv'),r=cv.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width;if(fx<.36)runPad('L');else if(fx>.64)runPad('R')}})})();
function runPad(k){const R=RUN;if(!R||R.over||R.paused)return;if(R.phase==='read'){if(k==='L'||k==='R')runSel(k==='L'?-1:1);return}runKey(k)}
function runKey(k){const R=RUN;if(!R||R.over||R.paused||(R.phase!=='approach'&&R.phase!=='run'&&R.phase!=='result'))return;
  if(k==='L')R.lane=Math.max(0,R.lane-1);if(k==='R')R.lane=Math.min(2,R.lane+1);if(k==='U'&&R.y<=.01){R.vy=9.5;R.slide=0}if(k==='D'){R.slide=.75;if(R.y>0)R.vy=-14}runLanesPaint()}
/* ----- HUD panels (Current Step card, Code Checklist, bedside monitor, scenario/mode chips). Event-driven; cached so unchanged state writes no DOM. -----
   Steps = the 5 gates + boss of one cycle. The monitor mirrors hearts: 5 stable ... 1 = VF / cardiac arrest (display only; the 5-heart rule is unchanged). */
const RUN_VITALS=[null,{rh:'VF',hr:'--',sp:84,bp:'76/42',bad:1},{rh:'SVT',hr:118,sp:89,bp:'92/58'},{rh:'ST',hr:98,sp:93,bp:'104/66'},{rh:'NSR',hr:84,sp:96,bp:'112/72'},{rh:'NSR',hr:72,sp:99,bp:'118/76'}];
function runPanels(){const R=RUN,st=$('#runstep');if(!R||!st)return;
  const N=R.review?Math.max(1,R.qTotal):RUN_BOSS+1,ph=R.phase,after=ph==='result'||ph==='run';let n;
  if(R.review)n=Math.min(N,Math.max(1,R.qDone||1));else if(ph==='boss')n=N;else if(after)n=R.gN%RUN_BOSS===0&&R.gN>0?RUN_BOSS:R.gN%RUN_BOSS;else n=R.gN%RUN_BOSS+1;
  const res=R.gate&&R.gate.res,T=ph==='read'?['Read the question','No timer. Pick A, B or C, then run.']:ph==='approach'?['Choose your lane','Steer into the lane with the right answer.']:ph==='boss'?['Boss question','Right: +1 heart. Wrong: −1 heart.']:ph==='token'||ph==='tokwarn'?['Bonus question','Token: +200, no hearts at stake.']:ph==='run'?['Rapid-response run','Collect coins, dodge obstacles, reach the code room.']:ph==='result'?(res==='ok'?['Correct','Hold the pace.']:['Review the answer','Then keep running.']):['Get ready','Press Start.'];
  const key=[n,N,ph,res,T[0]].join('|');if(st._k!==key){st._k=key;const done=R.review?n-1:n-1+(after?1:0);
    st.innerHTML=`<div class=st-h><b>Current Step</b><span>${n} of ${N}</span></div><div class=st-b><i class=st-ic aria-hidden=true>⚡</i><div><b>${T[0]}</b><small>${T[1]}</small></div></div><div class=st-pips aria-hidden=true>${[...Array(N)].map((_,i)=>`<i class="${i<n-1+(after?1:0)?'on':i===n-1?'act':''}"></i>`).join('')}</div>`;
    const ck=$('#runcheck');ck.hidden=!!R.review;if(!R.review)ck.innerHTML=`<div class=ck-h><b>Code Checklist</b><span>✓ ${Math.min(N,Math.max(0,done))}/${N}</span></div><ul>${[...Array(N)].map((_,i)=>{const d=i<done,a=i===n-1&&!d;return `<li class="${d?'done':''}${a?' act':''}"><i aria-hidden=true>${d?'✓':''}</i>${i===N-1?'Boss question':'Gate '+(i+1)}</li>`}).join('')}</ul>`}
  const sc=$('#rtscen'),md=$('#rtmode'),w=runWard(R.ward);if(sc)sc.textContent='Scenario: '+w.name;if(md)md.textContent='Mode: '+(R.review?'Review':R.sp.name);
  const v=RUN_VITALS[Math.max(1,Math.min(5,R.hearts))]||RUN_VITALS[1],mon=$('#runmon');if(mon&&mon._h!==R.hearts){mon._h=R.hearts;mon.classList.toggle('bad',!!v.bad);mon.classList.toggle('warn',R.hearts<=3);$('#mnrh').textContent=v.rh;$('#mnhr').textContent=v.hr;$('#mnsp').textContent=v.sp+'%';$('#mnbp').textContent=v.bp;$('#mnal').hidden=!v.bad;mon.setAttribute('aria-label',`Patient monitor: ${v.rh}, SpO2 ${v.sp} percent, blood pressure ${v.bp}. Mirrors your hearts.`)}}
function runGlass(){const st=$('#runstage');if(st)st.classList.toggle('glass',RQ.lv<=1&&innerWidth>=600)}
function runHud(){const R=RUN;if(!R||!$('#runhearts'))return;const h=Math.max(0,Math.min(RUN_HEARTS,R.hearts));const hx=$('#runhearts');const rm=runRM();
  hx.innerHTML=[...Array(RUN_HEARTS)].map((_,i)=>`<i class="${i<h?'on':''}">♥</i>`).join('');hx.setAttribute('aria-label',h+' of '+RUN_HEARTS+' hearts');
  if(R.heartPulse&&!rm){hx.classList.remove('gain','loss');void hx.offsetWidth;hx.classList.add(R.heartPulse);R.heartPulse=null}
  let pips,lab;if(R.review){const n=Math.min(R.qTotal,10),f=Math.floor(Math.max(0,(R.qDone||1)-1)/R.qTotal*n);pips=[...Array(n)].map((_,i)=>i<f?'on':'');lab=`Review ${R.qDone||0}/${R.qTotal}`}
  else{const boss=R.phase==='boss'&&!R.review,k=boss?RUN_BOSS:R.gN%RUN_BOSS;pips=[...Array(RUN_BOSS)].map((_,i)=>i<k?'on':'');lab=boss?'Boss question':R.gN%RUN_BOSS===0&&R.gN>0&&!R.bossDone?'Boss next':`Boss in ${RUN_BOSS-k}`}
  $('#runprog').innerHTML=`<span class=rp-bar>${pips.map(c=>`<i class="${c}"></i>`).join('')}<b>👑</b></span><small>${lab}</small>`;
  // combo gauge: fills within the current tier; shows tier label + multiplier
  const tier=runTier(R.streak),ti=RUN_TIERS.indexOf(tier),next=RUN_TIERS[ti+1];const cg=$('#runcombo');
  if(cg){if(R.streak>=2){cg.hidden=false;const lo=tier.at,hi=next?next.at:tier.at+5,pct=Math.max(0,Math.min(1,(R.streak-lo)/Math.max(1,hi-lo)));
    cg.className='run-combo t'+ti+(tier.mult>1?' hot':'');cg.innerHTML=`<b>🔥 ${R.streak}</b><span class=cg-bar><i style="width:${Math.round(pct*100)}%"></i></span><em>×${tier.mult}${tier.name?' '+tier.name:''}</em>`}
    else cg.hidden=true}
  const sc=$('#runscore');if(sc){const target=Math.floor(R.score);if(rm){R.scoreShown=target;sc.textContent=target}else{sc.dataset.t=target;if(!sc._roll)runScoreRoll()}}
  const pw=$('#runpower');if(pw){pw.innerHTML=(R.hints?`<button onclick="runUseHint()" aria-label="Use hint, ${R.hints} held">💡 Hint ×${R.hints}</button>`:'')+(R.shield?'<span role=img aria-label="Extra shield held">🛡️ Shield</span>':'')+(R.seg&&R.seg.mag>0?'<span role=img aria-label="Coin magnet active">🧲 Magnet</span>':'')}
  const mb=$('#runmutebtn');if(mb)mb.textContent=runAudio.muted?'🔇':'🔊';runPanels()}
function runScoreRoll(){const sc=$('#runscore');if(!sc){return}const step=()=>{const sc2=$('#runscore');if(!sc2){return}const t=+sc2.dataset.t||0;const cur=+(sc2.textContent.replace(/[^\d]/g,''))||0;if(cur===t){sc2._roll=0;return}const d=t-cur,n=cur+Math.sign(d)*Math.max(1,Math.ceil(Math.abs(d)/6));sc2.textContent=(Math.sign(d)>0?Math.min(n,t):Math.max(n,t));sc2._roll=requestAnimationFrame(step)};sc._roll=requestAnimationFrame(step)}
function runToast(html,ms){const f=$('#runtoast');if(!f)return;f.hidden=false;f.innerHTML=html;clearTimeout(f._t);f._t=setTimeout(()=>{f.hidden=true},ms||1100)}
function runHit(){const R=RUN;if(R.inv>0)return;R.inv=1.3;R.shake=runRM()?0:.3;R.hitstop=runRM()?0:.12;R.streak=0;
  R.score=Math.max(0,R.score-50);runToast('Bumped a cart · −50 points, streak reset');runFx('hit');runFlash('hit');runAudio.sfx('obstacle');runHud()}
function runResolve(){const R=RUN,g=R.gate;R.phase='result';R.gN++;g.pick=R.lane;const ok=g.pick===g.ok;g.res=ok?'ok':'bad';g.t=0;runTally(R,g.it[3],ok);$('#runlanes').hidden=true;
  const cv=$('#runcv'),pc=runProj(g.pick,1.6,cv._w,cv._h),fb=$('#runflash');fb.hidden=false;
  if(ok){R.gOK++;const prevTier=runTier(R.streak);R.streak++;R.best=Math.max(R.best,R.streak);const tier=runTier(R.streak),mult=tier.mult,pts=(g.out!=null&&!g.cn?50:100)*mult;R.score+=pts;if(g.out!=null&&!g.cn)R.hOK++;
    if(!runRM()&&!run3dOn()){burst(pc.x,pc.y-90,'#34D399',26,220);burst(pc.x,pc.y-90,'#FDE047',12,180)}runFx('ok');runFlash('ok');runAudio.sfx('correct');
    if(tier!==prevTier&&tier.mult>1){runToast(`🔥 ${tier.name} · ×${tier.mult}`,1000);runAudio.sfx('combo')}
    fb.className='run-fb ok';fb.innerHTML=`<b class=fb-ic>✓</b><div><b>Correct · +${pts}${mult>1?' (×'+mult+')':''}</b><small>${esc(g.it[1])}</small></div>`;Gx.award(1,1,null);
    if(runBossNext(R))runToast('👑 Boss question coming up',RUN_BREAK*1000)}
  else{R.streak=0;if(!R.missRF.some(m=>m.it===g.it))R.missRF.push({it:g.it,pick:g.opts[g.pick]});if(!R.review)R.again.push({it:g.it,at:R.gN+3});if(!R.review){g.shielded=runLoseHeart(R);R.shake=runRM()?0:.28;R.hitstop=runRM()?0:.18}R.wait=true;runFx('bad');runFlash('bad');runAudio.sfx('wrong');
    fb.className='run-fb bad';fb.innerHTML=`<b class=fb-ic>✗</b><div><b>${g.it[0].length>70?'Not quite':'Not quite: '+esc(g.it[0])}${g.shielded?' · shield saved your heart':''}</b><small>You chose <s>${esc(g.opts[g.pick])}</s></small><small>Answer: <b>${esc(g.it[1])}</b> · ${g.it[4].startsWith('Ch ')||g.it[6].imp?'':'Ch '+g.it[3]+' '}${esc(g.it[4])}</small>${g.it[5]?`<small>${esc(g.it[5])}</small>`:''}</div><button class="btn primary" onclick="runContinue()">${R.hearts<=0?'See summary':'Next Step ▶'}</button>`;
    Gx.award(0,1,null);fb.querySelector('button').focus({preventScroll:true})}
  runFbFit();
  runHud()}
function runBossNext(R){return !R.review&&R.gN>0&&R.gN%RUN_BOSS===0&&!R.bossDone}
/* after Continue the run goes on for a short break; the loop opens the next question */
function runContinue(){const R=RUN;if(!R||!R.wait||R.paused)return;R.wait=false;if(R.hearts<=0)return runEnd();R.gate.t=RUN_BREAK-RUN_BREAK_MISS;$('#runflash').hidden=true;
  if(runBossNext(R))runToast('👑 Boss question coming up',RUN_BREAK_MISS*1000)}
/* objects in the player's lane: ? token, power-ups, obstacles (−50 points, streak reset, never a heart). Returns true when the loop must stop this frame. */
function runHitCheck(R,pl){for(const o of R.objs){if(o.hit||o.z>1.9||o.z<.5||o.lane!==pl)continue;
  if(o.k==='q'){o.hit=o.got=true;R.phase='tokwarn';R.warn=RUN_WARN;runToast('? Token question coming up',RUN_WARN*1000);runRender(R);return true}
  if(o.k==='hint'||o.k==='shield'){o.hit=o.got=true;if(o.k==='hint'){R.hints=Math.min(RUN_HINT_MAX,R.hints+1);runToast('Hint Beacon collected · press H',1600)}else{R.shield=1;runToast('Extra Shield: your next wrong answer keeps its heart',2200)}runAudio.sfx('heart');runHud();continue}
  if((o.k==='low'&&R.y<.9)||(o.k==='high'&&R.slide<=0)){o.hit=true;runHit();if(R.over)return true}}return false}
/* ----- running segment between questions: lane-dodging stretch with coins (+10) and obstacles (−50, none on Chill), then the next gate -----
   Length: RUN_SPEEDS[speed].seg game seconds (Chill 10, Normal 8, Fast 6). Coins and obstacles stop spawning RUN_SEG_STOP s before the end. */
function runSegStart(){const R=RUN;if(!R||R.over)return;$('#runstage').classList.add('segrun');R.phase='run';R.seg={t:0,dur:R.sp.seg,c:0,sh:-1,lane:1,chain:0,best:0,mag:0,tr:[],ev:runSegPlan(Math.random,R.review?0:R.sp.obs,R.sp.seg,R.sp.spd*.5),i:0,dn:0};R.nextCoin=1e9;R.nextObs=1e9;
  $('#runflash').hidden=true;$('#runlanes').hidden=true;const sg=$('#runseg'),L=R.gate&&R.gate.it;
  sg.hidden=false;sg.innerHTML=`<div class=rs-top><b>Run!</b><span class=rs-coin aria-hidden=true>🪙 <i id=rsc>0</i></span><span class=rs-chain id=rsch aria-hidden=true hidden></span><span class=rs-cn aria-hidden=true>🩺 <i id=rscn>${R.cn?'ready':`${R.cnPts||0}/${RUN_CN_COST}`}</i></span><span class=rs-next aria-hidden=true>Code room in <i id=rst>${R.seg.dur}</i> s</span><button class="btn rs-skip" onclick="runSegSkip()">Next Step →</button></div>
   <div class=rs-bar aria-hidden=true><i id=rsbar></i><em>🚪 Code room</em></div>
   <div class=rs-recap>${L?`Last answer: <b>${esc(L[1])}</b>`:''}</div>
   <small class=rs-rule>Collect coins (+10 each) · jump low obstacles, slide under high ones (−50 if hit) · clean dodges build a chain, 3 in a row starts a coin magnet · hearts are lost only for wrong answers</small>`;
  if(runBossNext(R))runToast('👑 Boss question after this run',2200);runHud()}
function runSegSkip(){const R=RUN;if(!R||R.over||R.paused||R.phase!=='run')return;R.seg=null;runNextGate()}
/* Segment plan (pure, seeded by the caller's rnd so tests are deterministic): a list of timed events {t, coins:[lane...]} or {t, obs:[{k,lane,off}]} (off = seconds after t).
   Safety invariants (asserted by tools/test_run_segplan.js): no obstacles on Chill / review; every obstacle row leaves at least one lane free at its own time;
   two obstacles never sit within 0.85 s of each other unless they share a time (a wall, which keeps a free lane) or the same lane (a jump/slide combo, which is 0.9 s apart);
   rows are at least 0.95 s apart; nothing spawns after dur-RUN_SEG_STOP and every obstacle reaches the player at least 0.4 s before the segment ends (at the nominal speed v). */
/*PLAN-BEGIN*/
function runSegPlan(rnd,lv,dur,v){const ev=[],end=dur-RUN_SEG_STOP,fl=30/v,pick=n=>Math.floor(rnd()*n),kind=()=>rnd()<.45?'high':'low';
  for(let t=.3;t<end;){const n=5+pick(3),zig=rnd()<.35,lanes=[];let l=pick(3);
    for(let i=0;i<n;i++){if(zig&&i&&i%4===0)l+=l===0?1:l===2?-1:(rnd()<.5?-1:1);lanes.push(l)}
    ev.push({t,coins:lanes});t+=(n*1.4+2.4)/v}
  if(lv>0)for(let t=1.4;t<=end;){const r=rnd(),items=[];let foot=0,free=-1;
    if(r<(lv===2?.3:.15)){free=pick(3);for(let l=0;l<3;l++)if(l!==free)items.push({k:kind(),lane:l,off:0})}
    else if(r<(lv===2?.3:.15)+.18&&dur>=8){const l=pick(3),a=kind();items.push({k:a,lane:l,off:0},{k:a==='high'?'low':'high',lane:l,off:.9});foot=.9}
    else if(r<(lv===2?.3:.15)+.36){const l=pick(3),m=l===0?1:l===2?1:(rnd()<.5?0:2);items.push({k:kind(),lane:l,off:0},{k:kind(),lane:m,off:.9});foot=.9}
    else items.push({k:kind(),lane:pick(3),off:0});
    if(t+fl+foot>dur-.4){if(foot===0&&free<0)break;t+=.4;continue}
    ev.push({t,obs:items});if(free>=0)ev.push({t,coins:[free,free,free,free]});t+=foot+(lv===2?.95:1.5)}
  return ev.sort((a,b)=>a.t-b.t)}
/*PLAN-END*/
const RUN_DODGE=['🧼 Clean dodge','🩺 Smooth move','💉 Sharp reflex','🧤 Safe handling'];
function runSegChain(R,S,n){S.chain=n;S.best=Math.max(S.best,n);const e=$('#rsch');if(e){e.hidden=!n;e.textContent=n?`⛓ Chain ×${n}`:''}}
function runSegStep(R,dt,dz){const S=R.seg;if(!S)return false;S.t+=dt;const rem=S.dur-S.t,pl=Math.round(R.x),rm=runRM();
  if(R.gate)R.gate.z-=dz;for(const o of R.objs)o.z-=dz;
  const v=Math.max(8,S.v||R.sp.spd*.5);
  while(S.i<S.ev.length&&S.ev[S.i].t<=S.t){const e=S.ev[S.i++];
    if(e.obs){for(const q of e.obs){const z=30+q.off*v;R.objs.push({k:q.k,lane:q.lane,z});R.coins=R.coins.filter(c=>c.lane!==q.lane||Math.abs(c.z-z)>=2.4)}}
    else{const id=S.tr.length,tr={n:0,g:0};S.tr.push(tr);e.coins.forEach((lane,i)=>{const z=30+i*1.4;if(!R.objs.some(o=>o.lane===lane&&Math.abs(o.z-z)<2.2)){R.coins.push({lane,z,tid:id});tr.n++}})}}
  if(S.mag>0){S.mag=Math.max(0,S.mag-dt);if(S.mag===0)runHud()}
  runCoins(R,null,dz,pl);if(runHitCheck(R,pl))return true;
  for(const o of R.objs){if((o.k!=='low'&&o.k!=='high')||o.clr)continue;
    if(o.hit){o.clr=true;if(S.chain)runSegChain(R,S,0);continue}
    if(o.z>=.5)continue;o.clr=true;
    if(o.lane===pl){const n=S.chain+1;runSegChain(R,S,n);S.dn++;let b=15;R.score+=b;
      if(n%3===0){S.mag=5;b+=30;R.score+=30;runToast(`🧲 Supply magnet · chain ×${n} · +${b} · coins pull in for 5 s`,1700);runAudio.sfx('combo');if(!rm)runFx('ok');runHud()}
      else{runToast(`${RUN_DODGE[S.dn%RUN_DODGE.length]} · +${b}`,900);runAudio.sfx('coin')}}
    else if(Math.abs(R.x-o.lane)<1.2){R.score+=10;runToast('😮 Close call · +10',800);runAudio.sfx('coin')}}
  R.objs=R.objs.filter(o=>o.z>.3);
  const sec=Math.max(0,Math.ceil(rem));if(S.sh!==sec){S.sh=sec;const a=$('#rst'),c=$('#rsc');if(a)a.textContent=sec;if(c)c.textContent=S.c}
  const b=$('#rsbar');if(b)b.style.transform=`scaleX(${Math.max(0,Math.min(1,S.t/S.dur))})`;const c2=$('#rsc');if(c2&&+c2.textContent!==S.c)c2.textContent=S.c;
  if(!(R.hitstop>0)&&dz>0&&dt>0){const v=dz/dt;S.v=S.v?S.v+(v-S.v)*.25:v}S.dz=rem*(S.v||0);   /* code-room door distance: reaches 0 (the player) exactly when the segment ends; visual only, never hit-tested */
  if(S.t>=S.dur){R.seg=null;runNextGate();return true}return false}
/* code-room door state shared by both renderers: z (game units, null = hidden) and open 0..1 (swings open in the last ~1 s; snaps when reduced motion) */
function runDoorState(R,rm){const S=R&&R.seg;if(!S||R.phase!=='run'||!S.v||S.dz==null||S.dz>46)return null;const rem=Math.max(0,S.dur-S.t);let o=Math.max(0,Math.min(1,(1.1-rem)/.9));o=rm?(rem<.6?1:0):o*o*(3-2*o);
  return {z:S.dz,open:o,rem,fl:rm?1:.55+.45*Math.sin((R.t||0)*9)}}
/* coin trails: +10 points each, nothing else (no hearts, no streak). Trails stop short of the gate and keep clear of obstacles and ? tokens. */
function runCoins(R,g,dz,pl){for(const c of R.coins){c.z-=dz;if(!c.got&&c.z<1.7&&c.z>.4&&(c.lane===pl||(R.seg&&R.seg.mag>0&&Math.abs(c.lane-pl)===1))&&R.y<1.4){c.got=true;R.coinN++;R.score+=10;runCNGain(R);{const e=$('#rscn');if(e)e.textContent=R.cn?'ready':`${R.cnPts}/${RUN_CN_COST}`}if(R.seg){R.seg.c++;const t=c.tid!=null&&R.seg.tr[c.tid];if(t&&++t.g===t.n&&t.n>=5){R.score+=25;runToast('💊 Full trail · +25',900);runAudio.sfx('heart')}}runAudio.sfx('coin');runHud()}}
  R.coins=R.coins.filter(c=>!c.got&&c.z>.3);
  if(g&&!R.noCoins&&R.t>=R.nextCoin&&g.z>=22){const lane=Math.floor(Math.random()*3),z0=Math.max(9,g.z-22);
    for(let i=0;i<5;i++){const z=z0+i*1.4;if(!R.objs.some(o=>o.lane===lane&&Math.abs(o.z-z)<2.2))R.coins.push({lane,z})}R.nextCoin=R.t+1.4}}
function runLoop(now){const R=RUN;if(!R||R.over)return;if(!$('#runcv')){R.over=true;return}R.raf=requestAnimationFrame(runLoop);
  const dt=Math.min(.05,Math.max(0,(now-R.last)/1000));R.last=now;if(R.paused||R.phase==='boss'||R.phase==='token'){R.last=now;RQ.last=0;return}runGov(now);const rm=runRM();
  // hit-stop: briefly freeze forward travel after a wrong answer / obstacle for punch (off in reduced motion)
  R.hitstop=Math.max(0,(R.hitstop||0)-dt);const frozen=R.hitstop>0||R.phase==='tokwarn';
  const combo=runTier(R.streak).mult,ramp=(combo-1)*2.4;                       // gentle speed ramp with the combo
  let spd=R.phase==='approach'||R.phase==='run'?R.sp.spd+ramp+Math.min(R.sp.obs?10:4,R.gN*.4):R.phase==='result'?(R.wait?5:R.sp.spd*.8):6;
  if(R.phase==='run'&&R.seg&&!rm)spd*=1+.1*Math.min(1,R.seg.t/R.seg.dur);   /* gentle speed ramp inside a segment (visual pace only; segment length is game seconds) */
  if(frozen)spd*=.06;R.t+=dt;{const sc=R.t|0;if(sc!==R._ck){R._ck=sc;const c=$('#runclock');if(c)c.textContent=String(sc/60|0).padStart(2,'0')+':'+String(sc%60).padStart(2,'0')}}const dz=spd*dt*.5;R.dist+=dz;R.step+=dz*1.15;
  // critically damped spring toward target lane (smooth, no overshoot); stiffer when reduced motion
  const k=rm?420:190,d=2*Math.sqrt(k);R.vx+=(k*(R.lane-R.x)-d*R.vx)*dt;R.x+=R.vx*dt;if(Math.abs(R.lane-R.x)<.002&&Math.abs(R.vx)<.01){R.x=R.lane;R.vx=0}
  const wasAir=R.y>0;R.vy-=28*dt;R.y=Math.max(0,R.y+R.vy*dt);if(R.y===0){R.vy=Math.max(0,R.vy);if(wasAir)R.land=.18}
  R.slide=Math.max(0,R.slide-dt);R.inv=Math.max(0,R.inv-dt);R.shake=Math.max(0,R.shake-dt);R.land=Math.max(0,R.land-dt);
  if(R.phase==='approach'){const g=R.gate;
    if(R.t>=R.nextObs&&g.z>14&&!R.objs.some(o=>(o.k==='q'||o.k==='hint'||o.k==='shield')&&o.z>8)){const high=Math.random()<.45;R.objs.push({k:high?'high':'low',lane:Math.random()<.5?0:2,z:Math.min(g.z-7,30)});R.nextObs=R.t+(R.sp.obs===2?1.1:1.7);const n=R.objs[R.objs.length-1];R.coins=R.coins.filter(c=>c.lane!==n.lane||Math.abs(c.z-n.z)>=2.2)}
    for(const o of R.objs)o.z-=dz;g.z-=dz;const pl=Math.round(R.x);
    runCoins(R,g,dz,pl);
    if(runHitCheck(R,pl))return;
    R.objs=R.objs.filter(o=>o.z>.3);if(g.z<=1.3)runResolve()}
  else if(R.phase==='result'&&R.gate){runCoins(R,null,dz,Math.round(R.x));R.gate.z-=dz;R.gate.t+=dt;for(const o of R.objs)o.z-=dz;if(!R.wait&&R.gate.t>=RUN_BREAK){runSegStart();return}}
  else if(R.phase==='run'){if(runSegStep(R,dt,dz))return}
  else if(R.phase==='tokwarn'){R.warn-=dt;if(R.warn<=0){runToken();return}}
  runHudFade(R);runRender(R)}
/* fade the side HUD cards while a gate sign or the CODE ROOM door is close, so they never cover it (opacity only; CSS .nearsign) */
const RUN_FADE_G=18,RUN_FADE_D=28;
function runHudFade(R){const st=$('#runstage');if(!st)return;let near=false;const S=R.seg;
  if(R.phase==='approach'&&R.gate&&R.gate.z!=null)near=R.gate.z<RUN_FADE_G;
  else if(R.phase==='result'&&R.gate&&R.gate.z!=null)near=R.gate.z>.3;
  else if(R.phase==='run'&&S&&S.v&&S.dz!=null)near=S.dz<RUN_FADE_D;
  if(near!==!!R._nsign){R._nsign=near;st.classList.toggle('nearsign',near)}}
function runAnsOf(q){try{
  if(q.o){const c=q.o.filter(o=>o[1]);return{a:c.map(o=>runTxt(o[0])).join('; '),w:runTxt(c[0]&&c[0][2])}}
  if(q.fmt==='num')return{a:`${q.ans} ${q.unit||''}`,w:runTxt(q.hint||q.st)};
  if(q.fmt==='bow'){const c=q.c.find(x=>x[1]);return{a:runTxt(c[0]),w:runTxt(c[2])}}
  if(q.b){return{a:q.b.map(bl=>runTxt((bl.find(x=>x[1])||[''])[0])).join(' · '),w:runTxt((q.b[0].find(x=>x[1])||[])[2])}}
  if(q.p){const c=q.p.filter(x=>typeof x!=='string'&&x[1]);return{a:c.map(x=>runTxt(x[0])).join('; '),w:runTxt(c[0]&&c[0][2])}}
  if(q.rows){return{a:q.rows.map(r=>runTxt(r[0])+': '+[].concat(r[1]).map(i=>q.cols[i]).join(', ')).join('; '),w:runTxt(q.st)}}
  }catch(e){}return{a:'',w:runTxt(q.st)}}
function runEnd(){const R=RUN;if(!R||R.over)return;R.over=true;{const sg=$('#runstage');if(sg)sg.classList.remove('segrun','nearsign')}cancelAnimationFrame(R.raf);runAudio.music(false);if(!$('#runover'))return;RUN_LAST=R;
  const best=store.get('runbest',{});const sc=Math.floor(R.score);const nb=!R.review&&sc>(best[R.th]||0);if(nb){best[R.th]=sc;store.set('runbest',best)}
  ['#runlanes','#runq','#runread','#runflash','#runseg','#runtoast','#runpause','#runpz','#runmutebtn'].forEach(s=>$(s).hidden=true);
  const nm=R.missRF.length+R.missQ.length;
  const head=R.review?(nm?'Review done':'Review done · all correct'):R.hearts<=0?'Out of hearts':'Run ended';
  const miss=R.missRF.map(m=>`<li><span class="pill c${m.it[3]}">${runChLab(m.it[3])}</span><b>${esc(m.it[0])}</b><span>You chose <s>${esc(m.pick)}</s> → Answer: <b>${esc(m.it[1])}</b></span>${m.it[5]?`<small>Why: ${esc(m.it[5])}</small>`:''}${m.it[6].rat[m.pick]?`<small>Your choice: ${esc(m.it[6].rat[m.pick])}</small>`:''}<small>Source: ${m.it[4].startsWith('Ch ')||m.it[6].imp?'':'Ch '+m.it[3]+' '}${esc(m.it[4])}</small></li>`).join('')
    +R.missQ.map(q=>{const a=runAnsOf(q),t=TOPIC(q.tp),s=runTxt(q.stem);return `<li><span class="pill ${t?CH[t.ch].cls:''}">Question${t?' · Ch '+t.ch:''}</span><b>${esc(s.length>220?s.slice(0,217)+'…':s)}</b>${a.a?`<span>Answer: <b>${esc(a.a.length>260?a.a.slice(0,257)+'…':a.a)}</b></span>`:''}${a.w?`<small>Why: ${esc(a.w)}</small>`:''}${q.src?`<small>Source: ${esc(q.src)}</small>`:''}</li>`}).join('');
  const o=$('#runover');o.hidden=false;o.classList.add('sum');o.classList.remove('menu');runSize();if(run3dOn())RUN3D.frame(R);else runDraw(R);
  const firstN=R.gN+R.qN+R.tN,firstOK=R.gOK+R.qOK+R.tOK,first=firstN?Math.round(firstOK/firstN*100):0;
  const chRows=Object.keys(R.ch).sort().map(c=>{const [k,n]=R.ch[c],p=Math.round(k/n*100);return `<div class=run-chr><span class="pill c${c}">${runChLab(c)}</span><span class=run-chb><i style="width:${p}%"></i></span><b>${k}/${n}</b></div>`}).join('');
  o.innerHTML=`<div class="run-card wide run-sum" role=dialog aria-label="Run summary"><small class=run-sum-k>${head}</small><h2>${nb?'🏆 New best · ':''}${sc} <small>points</small></h2>
  <div class=run-stats><div><b>${first}%</b><small>${R.review?'Review accuracy':'First-try accuracy'}</small></div><div><b>${R.best}</b><small>Best streak</small></div><div><b>${best[R.th]||0}</b><small>High score</small></div><div><b>${R.gOK}/${R.gN}</b><small>Gates</small></div><div><b>${R.coinN}</b><small>Coins</small></div><div><b>${R.hOK}/${R.hN}</b><small>Hinted right</small></div><div><b>${R.cnN||0}</b><small>Charge nurse calls</small></div><div><b>${R.qOK}/${R.qN}</b><small>Boss</small></div><div><b>${R.tOK}/${R.tN}</b><small>Tokens</small></div></div>
  ${chRows?`<h3 class=run-mh>By chapter</h3><div class=run-chs>${chRows}</div>`:''}
  ${nm?`<h3 class=run-mh>Missed (${nm})</h3><ol class=run-miss>${miss}</ol>`:`<p class=run-clean>${firstN?'No misses this run.':'No questions answered yet.'}</p>`}
  <div class=qbtns>${nm?`<button class="btn primary big" onclick="runStart(true)">Retry missed (${nm})</button>`:''}<button class="btn${nm?'':' primary big'}" onclick="runStart()">Play again</button><button class=btn onclick="route()">Menu</button><button class=btn onclick="location.hash='home'">Home</button></div></div>`;
  o.scrollTop=0;o.querySelector('.qbtns .btn').focus({preventScroll:true})}
/* drawing — layered 2.5D renderer: parallax backdrop, perspective world objects, shaded sprites, glow, particles, speed lines, vignette */
const RFX={parts:[]};let RUN_GZ=-99;
function runWrap(c,t,x,y,mw,lh,max){const w=String(t).split(' ');let line='',lines=[];for(const x0 of w){const tst=line?line+' '+x0:x0;if(c.measureText(tst).width>mw&&line){lines.push(line);line=x0}else line=tst}lines.push(line);
  if(lines.length>(max||3)){lines=lines.slice(0,max||3);lines[lines.length-1]+='…'}lines.forEach((l,i)=>c.fillText(l,x,y+(i-(lines.length-1)/2)*lh))}
function runProj(lane,z,W,H){const hz=H*.40,d=7;const s=d/(z+d);const y=hz+(H-hz)*s;const x=W/2+(lane-1)*Math.min(W,H*1.6)*.26*s;return {x,y,s}}
function burst(x,y,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(spd||260)*(.4+Math.random());RFX.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,life:1,col,r:2+Math.random()*4})}}
/* world cards in the menu show a rendered still of each world with its hero */
function runMenuArt(){if(!run3dOn())return;for(const k in RUN_THEMES){const el=document.querySelector(`.run-th[data-th=${k}] .th-art`);if(el)try{el.style.backgroundImage=`url(${RUN3D.preview(k)})`;el.classList.add('has')}catch(e){}}}
function runDrawIdle(once){if(!$('#runcv')||(RUN&&!RUN.over))return;
  if(!once&&performance.now()-(runDrawIdle._t||0)<30){cancelAnimationFrame(runDrawIdle._r);runDrawIdle._r=requestAnimationFrame(()=>runDrawIdle());return}runDrawIdle._t=performance.now();   /* menu preview: 30 fps is plenty */
  const th=store.get('runtheme','hall');const now=performance.now()/1000;
  const idle={th,T:RUN_THEMES[th],x:1,vx:0,lane:1,y:0,slide:0,land:0,objs:[],dist:runRM()?0:now*2,step:runRM()?0:now*2.3,t:runRM()?0:now,inv:0,shake:0,phase:'idle'};
  if(run3dOn()){if(RUN3D.theme!==th)RUN3D.setTheme(th);RUN3D.frame(idle)}else runDraw(idle);
  cancelAnimationFrame(runDrawIdle._r);if(!once&&!runRM()&&!$('#runover').hidden&&!RUN)runDrawIdle._r=requestAnimationFrame(()=>runDrawIdle())}
/* ----- renderer dispatch: 3D (Three.js) when ready, else the 2.5D canvas renderer ----- */
function run3dOn(){return !!(RUN3D&&RUN3D.ready)}
function runRender(R){if(run3dOn()){if(RUN3D.theme!==R.th)RUN3D.setTheme(R.th);RUN3D.frame(R)}else runDraw(R)}
function runFx(kind){if(run3dOn())RUN3D.fx(kind)}
function runDraw(R){const cv=$('#runcv');if(!cv||!R)return;RUN_GZ=R.gate&&R.gate.z!=null&&(R.phase==='approach'||R.phase==='result')?R.gate.z:-99;const c=cv.getContext('2d'),W=cv._w,H=cv._h,th=R.th,hz=H*.40,rm=runRM(),t=rm?0:(R.t||0),D=R.dist||0;
  const moving=R.phase==='approach'||R.phase==='run';c.save();c.clearRect(0,0,W,H);
  if(R.shake>0&&!rm)c.translate((Math.random()-.5)*12*R.shake,(Math.random()-.5)*12*R.shake);
  if(th==='hall')bgHall(c,W,H,hz,D,t);else if(th==='body')bgBody(c,W,H,hz,D,t);else bgCity(c,W,H,hz,D,t);
  // lane strips: brighter for the lane you are in
  if(R.phase==='approach'||R.phase==='read'){RUN_LANE_HEX.forEach((col,l)=>{const a=runProj(l-.46,34,W,H),b=runProj(l+.46,34,W,H),cc=runProj(l+.46,.5,W,H),d=runProj(l-.46,.5,W,H);
    const g=c.createLinearGradient(0,a.y,0,cc.y);g.addColorStop(0,col+'00');g.addColorStop(1,col+(R.lane===l?(moving?'70':'44'):'22'));c.fillStyle=g;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(cc.x,cc.y);c.lineTo(d.x,d.y);c.fill()})}
  const dr=runDoorState(R,rm);const items=[...(R.objs||[])];if(dr)items.push({k:'door',z:dr.z,dr});if(R.gate&&R.gate.z!=null&&(R.phase==='approach'||R.phase==='result'))items.push({k:'gate',z:R.gate.z});items.sort((a,b)=>b.z-a.z);
  const pp=runProj(R.x,1.2,W,H),u=120*pp.s*(H/560);let drewP=false;
  const player=()=>{drewP=true;shadow(c,pp.x,pp.y,u*.55*(1-Math.min(.6,R.y*.12)),u*.13);if(!(R.inv>0&&Math.floor(R.inv*10)%2))drawPlayer(c,R,pp.x,pp.y-R.y*u*.6,u,rm)};
  for(const k of [...(R.coins||[])].sort((a,b)=>b.z-a.z)){if(k.z<.4||k.z>40)continue;const p=runProj(k.lane,k.z,W,H),r=120*p.s*(H/560)*.2;c.fillStyle='#FFC247';c.strokeStyle='#B87400';c.lineWidth=Math.max(1,r*.22);c.beginPath();c.arc(p.x,p.y-r*3,r,0,7);c.fill();c.stroke()}
  for(const o of items){if(o.z<.3||o.z>46)continue;if(!drewP&&o.z<1.2)player();if(o.k==='gate'){drawGate(c,o.z,W,H,R,t);continue}if(o.k==='door'){drawDoor(c,o.z,W,H,o.dr);continue}const p=runProj(o.lane,o.z,W,H);const uu=120*p.s*(H/560);
    shadow(c,p.x,p.y,uu*.7,uu*.16);if(o.k==='q'){if(!o.got){c.fillStyle='#FFC247';c.beginPath();c.arc(p.x,p.y-uu,uu*.42,0,7);c.fill();c.fillStyle='#13243D';c.font=`900 ${uu*.55}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText('?',p.x,p.y-uu)}}else if(o.k==='hint'||o.k==='shield'){if(!o.got){c.fillStyle=o.k==='hint'?'#7FE7FF':'#2979EA';c.beginPath();c.arc(p.x,p.y-uu,uu*.42,0,7);c.fill();c.font=`${uu*.5}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(o.k==='hint'?'💡':'🛡️',p.x,p.y-uu)}}else if(o.k==='low')obsLow(c,th,p.x,p.y,uu,t);else obsHigh(c,th,p.x,p.y,uu,t)}
  if(!drewP)player();
  if(moving&&!rm){c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.5;c.globalAlpha=.22;for(let i=0;i<16;i++){const a=(i*137.5)%360*Math.PI/180,r0=W*.22+((R.t*700+i*97)%(W*.6));c.beginPath();c.moveTo(W/2+Math.cos(a)*r0,hz+Math.sin(a)*r0*.6);c.lineTo(W/2+Math.cos(a)*(r0+50),hz+Math.sin(a)*(r0+50)*.6);c.stroke()}c.globalAlpha=1}
  if(!rm&&RFX.parts.length){const dt=1/60;RFX.parts=RFX.parts.filter(q=>q.life>0);for(const q of RFX.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=520*dt;q.life-=dt*1.6;c.globalAlpha=Math.max(0,q.life);c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}c.globalAlpha=1}
  const vg=c.createRadialGradient(W/2,H*.55,Math.min(W,H)*.38,W/2,H*.55,Math.max(W,H)*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.36)');c.fillStyle=vg;c.fillRect(-20,-20,W+40,H+40);
  c.restore();
  /* v38: canvas is full-bleed under the glass dock; extend the floor into the dock zone */
  if(cv._full>H+2){const d=cv._dpr||1,sy=Math.round((H-6)*d);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(cv,0,sy,cv.width,Math.round(6*d),0,Math.round(H*d),cv.width,cv.height-Math.round(H*d));c.restore()}}
function shadow(c,x,y,rx,ry){const g=c.createRadialGradient(x,y,1,x,y,rx);g.addColorStop(0,'rgba(0,0,0,.38)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
function quad(c,a,b,d,e,fill){c.fillStyle=fill;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();c.fill()}
/* --- INSIDE THE BODY: pulsing vessel tunnel, flowing cells, glow --- */
function bgBody(c,W,H,hz,D,t){const cx=W/2,cy=hz;const pulse=1+Math.sin(t*4.2)*.03;
  let g=c.createRadialGradient(cx,cy,10,cx,cy,Math.max(W,H));g.addColorStop(0,'#FCA5A5');g.addColorStop(.12,'#DC2626');g.addColorStop(.5,'#7F1D1D');g.addColorStop(1,'#2A0A0A');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<16;i++){const z=((i*3-(D%3))+46)%46;if(z<.4)continue;const s=7/(z+7);const rx=W*.75*s*pulse,ry=H*.9*s*pulse;c.strokeStyle=`rgba(254,202,202,${.08+.35*s})`;c.lineWidth=Math.max(1,18*s);c.beginPath();c.ellipse(cx,cy+H*.15*s,rx,ry,0,0,7);c.stroke()}
  // vessel floor (plasma lane)
  const f0=runProj(-1.6,46,W,H),f1=runProj(3.6,46,W,H),f2=runProj(3.6,.2,W,H),f3=runProj(-1.6,.2,W,H);g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'rgba(127,29,29,.2)');g.addColorStop(1,'rgba(153,27,27,.85)');quad(c,f0,f1,f2,f3,g);
  // drifting blood cells
  for(let i=0;i<22;i++){const z=((i*2.1-(D*1.3%2.1))+46)%46;if(z<.5)continue;const lane=((i*7)%9)/2-1.5;const p=runProj(lane<0?-1.3+lane*.1:2.9+(lane-1)*.1+(i%2?-4.3:0),z,W,H);const r=34*p.s*(H/560);
    const yy=p.y-(60+((i*53)%140))*p.s*(H/560);rbc(c,p.x,yy,r,r*.62,t+i)}
  // platelets sparkle
  c.fillStyle='rgba(254,240,138,.8)';for(let i=0;i<30;i++){const a=i*2.4+t*.6,rr=(i*37+t*120)%Math.max(W,H);c.globalAlpha=.25;c.beginPath();c.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.6,1.6,0,7);c.fill()}c.globalAlpha=1}
function rbc(c,x,y,rx,ry,t){const g=c.createRadialGradient(x-rx*.3,y-ry*.4,1,x,y,rx);g.addColorStop(0,'#FCA5A5');g.addColorStop(.55,'#DC2626');g.addColorStop(1,'#7F1D1D');c.fillStyle=g;c.beginPath();c.ellipse(x,y,rx,ry,Math.sin(t)*.3,0,7);c.fill();
  c.fillStyle='rgba(127,29,29,.55)';c.beginPath();c.ellipse(x,y,rx*.45,ry*.4,Math.sin(t)*.3,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(x-rx*.35,y-ry*.45,rx*.25,ry*.15,-.4,0,7);c.fill()}
/* --- AMBULANCE CITY RUN: dusk sky, parallax skyline with lit windows, streetlights, road markings --- */
function bgCity(c,W,H,hz,D,t){let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#1E1B4B');g.addColorStop(.55,'#7C3AED');g.addColorStop(1,'#F97316');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='rgba(253,224,71,.9)';c.shadowColor='#FDE047';c.shadowBlur=40;c.beginPath();c.arc(W*.72,hz*.62,Math.min(W,H)*.06,0,7);c.fill();c.shadowBlur=0;
  for(const [layer,col,hmul,spd] of [[0,'#312E81',.55,.08],[1,'#1E1B4B',.8,.2]]){const bw=W/12;for(let i=-1;i<14;i++){const x=((i*bw-(D*spd*20)%bw)+W)%(W+bw)-bw;const seed=(i+layer*31+Math.floor(D*spd*20/bw)*13)%17;const bh=hz*hmul*(.4+((seed*37)%11)/14);
    c.fillStyle=col;c.fillRect(x,hz-bh,bw-6,bh);if(layer){c.fillStyle='rgba(253,224,71,.75)';for(let wy=hz-bh+8;wy<hz-6;wy+=12)for(let wx=x+6;wx<x+bw-12;wx+=10)if((wx*7+wy*3+seed)%5===0)c.fillRect(wx,wy,4,6)}}}
  const f0=runProj(-1.7,46,W,H),f1=runProj(3.7,46,W,H),f2=runProj(3.7,.2,W,H),f3=runProj(-1.7,.2,W,H);g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#1E293B');g.addColorStop(1,'#334155');quad(c,f0,f1,f2,f3,g);
  // sidewalks
  quad(c,runProj(-2.6,46,W,H),f0,f3,runProj(-2.6,.2,W,H),'#64748B');quad(c,f1,runProj(4.6,46,W,H),runProj(4.6,.2,W,H),f2,'#64748B');
  for(let i=0;i<16;i++){const z=((i*3-(D%3))+46)%46;if(z<.3)continue;for(const lx of [.5,1.5]){const a=runProj(lx,z,W,H),b=runProj(lx,z+1.3,W,H);c.strokeStyle='#FDE047';c.lineWidth=Math.max(1,8*a.s);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}
  for(let i=0;i<8;i++){const z=((i*6-(D%6))+46)%46;if(z<.6)continue;for(const lx of [-2.2,4.2]){const p=runProj(lx,z,W,H);const h=300*p.s*(H/560);c.strokeStyle='#94A3B8';c.lineWidth=Math.max(1,6*p.s);c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,p.y-h);c.stroke();
    c.fillStyle='#FEF9C3';c.shadowColor='#FDE047';c.shadowBlur=24*p.s;c.beginPath();c.arc(p.x+(lx<0?14:-14)*p.s,p.y-h,10*p.s+1,0,7);c.fill();c.shadowBlur=0}}}
/* --- obstacles --- */
function box3(c,x,y,w,h,d,front,side,top){c.fillStyle=front;c.fillRect(x-w/2,y-h,w,h);c.fillStyle=side;c.beginPath();c.moveTo(x+w/2,y-h);c.lineTo(x+w/2+d,y-h-d*.6);c.lineTo(x+w/2+d,y-d*.6);c.lineTo(x+w/2,y);c.fill();c.fillStyle=top;c.beginPath();c.moveTo(x-w/2,y-h);c.lineTo(x-w/2+d,y-h-d*.6);c.lineTo(x+w/2+d,y-h-d*.6);c.lineTo(x+w/2,y-h);c.fill()}
function obsLow(c,th,x,y,u,t){c.save();
  if(th==='hall'){box3(c,x,y-u*.12,u*1.1,u*.62,u*.22,'#DC2626','#991B1B','#F87171');c.fillStyle='#fff';c.fillRect(x-u*.07,y-u*.62,u*.14,u*.38);c.fillRect(x-u*.2,y-u*.5,u*.4,u*.14);
    c.fillStyle='#1E293B';[-.42,.42].forEach(k=>{c.beginPath();c.arc(x+k*u,y-u*.06,u*.09,0,7);c.fill()});c.fillStyle='#FDE047';c.fillRect(x-u*.55,y-u*.74,u*1.1,u*.06)}
  else if(th==='body'){const g=c.createRadialGradient(x-u*.2,y-u*.6,2,x,y-u*.4,u*.8);g.addColorStop(0,'#7F1D1D');g.addColorStop(1,'#1C0606');c.fillStyle=g;c.beginPath();c.ellipse(x,y-u*.38,u*.68,u*.42,0,0,7);c.fill();
    c.strokeStyle='rgba(254,202,202,.5)';c.lineWidth=u*.03;for(let i=0;i<5;i++){c.beginPath();c.moveTo(x-u*.5+i*u*.25,y-u*.7);c.lineTo(x-u*.3+i*u*.2,y-u*.1);c.stroke()}
    c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(x-u*.25,y-u*.6,u*.2,u*.08,-.3,0,7);c.fill()}
  else{const g=c.createLinearGradient(x-u*.4,0,x+u*.4,0);g.addColorStop(0,'#EA580C');g.addColorStop(.5,'#FB923C');g.addColorStop(1,'#C2410C');c.fillStyle=g;c.beginPath();c.moveTo(x,y-u*1.15);c.lineTo(x+u*.42,y-u*.08);c.lineTo(x-u*.42,y-u*.08);c.fill();
    c.fillStyle='#F8FAFC';c.beginPath();c.moveTo(x-u*.24,y-u*.62);c.lineTo(x+u*.24,y-u*.62);c.lineTo(x+u*.3,y-u*.46);c.lineTo(x-u*.3,y-u*.46);c.fill();c.fillStyle='#1F2937';c.fillRect(x-u*.55,y-u*.1,u*1.1,u*.1)}
  c.restore()}
function obsHigh(c,th,x,y,u,t){c.save();const top=y-u*2.5,bot=y-u*1.1;const col=th==='hall'?['#2563EB','#1E40AF']:th==='body'?['#16A34A','#14532D']:['#FACC15','#A16207'];
  c.fillStyle='#94A3B8';c.fillRect(x-u*.66,top,u*.09,y-top);c.fillRect(x+u*.57,top,u*.09,y-top);
  const g=c.createLinearGradient(0,top,0,bot);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);c.fillStyle=g;c.beginPath();c.roundRect(x-u*.7,top,u*1.4,bot-top,u*.1);c.fill();
  if(th==='city'){c.fillStyle='#111827';for(let i=0;i<5;i++){c.beginPath();c.moveTo(x-u*.7+i*u*.32,top);c.lineTo(x-u*.52+i*u*.32,top);c.lineTo(x-u*.7+i*u*.32+u*.36,bot);c.lineTo(x-u*.88+i*u*.32+u*.36,bot);c.fill()}}
  c.fillStyle='#fff';c.font=`800 ${u*.24}px Inter,system-ui`;c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=4;c.fillText('▼ ▼',x,(top+bot)/2);c.shadowBlur=0;c.restore()}
/* --- HOSPITAL HALLWAY: back wall with window light, glossy floor, ceiling panels, doors, rails, hanging ward signs, depth fog --- */
function bgHall(c,W,H,hz,D,t){const V=(x,y)=>({x,y});
  let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#1E1B4B');g.addColorStop(1,'#4338CA');c.fillStyle=g;c.fillRect(0,0,W,H);
  const P=(lx,z,h)=>{const p=runProj(lx,z,W,H);return V(p.x,p.y-h*p.s*(H/560)*260)};
  quad(c,P(-1.9,46,1),P(3.9,46,1),V(W*1.6,-H*.6),V(-W*.6,-H*.6),'#E0E7FF');
  g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'rgba(30,27,75,0)');g.addColorStop(1,'rgba(30,27,75,.3)');c.fillStyle=g;c.fillRect(0,0,W,hz);
  quad(c,P(-1.9,46,1),P(-1.9,46,0),runProj(-1.9,.2,W,H),V(-W,-H*.8),'#C7D2FE');quad(c,P(3.9,46,1),P(3.9,46,0),runProj(3.9,.2,W,H),V(W*2,-H*.8),'#C7D2FE');
  // wall shading toward the camera (depth)
  g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(49,46,129,.28)');g.addColorStop(.3,'rgba(49,46,129,0)');g.addColorStop(.7,'rgba(49,46,129,0)');g.addColorStop(1,'rgba(49,46,129,.28)');c.fillStyle=g;c.fillRect(0,0,W,H);
  // back wall: double doors + daylight window
  const b0=P(-1.9,46,1),b2=P(3.9,46,0);quad(c,b0,V(b2.x,b0.y),b2,V(b0.x,b2.y),'#A5B4FC');
  const bw=b2.x-b0.x,bh=b2.y-b0.y;g=c.createLinearGradient(0,b0.y,0,b2.y);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#BAE6FD');c.fillStyle=g;c.fillRect(b0.x+bw*.3,b0.y+bh*.12,bw*.4,bh*.5);
  c.fillStyle='rgba(99,102,241,.55)';c.fillRect(b0.x+bw*.495,b0.y+bh*.12,bw*.01,bh*.88);
  const glow=c.createRadialGradient(W/2,b0.y+bh*.4,1,W/2,b0.y+bh*.4,bw*1.2);glow.addColorStop(0,'rgba(255,255,255,.55)');glow.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=glow;c.fillRect(b0.x-bw,b0.y-bh,bw*3,bh*3);
  // floor
  const f0=runProj(-1.9,46,W,H),f1=runProj(3.9,46,W,H),f2=runProj(3.9,.2,W,H),f3=runProj(-1.9,.2,W,H);
  g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#CBD5E1');g.addColorStop(1,'#F1F5F9');quad(c,f0,f1,f2,f3,g);
  // floor center sheen (reflection of the window)
  g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');quad(c,runProj(.2,46,W,H),runProj(1.8,46,W,H),runProj(1.8,.2,W,H),runProj(.2,.2,W,H),g);
  for(let i=0;i<24;i++){const z=((i*2-(D%2))+46)%46;if(z<.3)continue;const a=runProj(-1.9,z,W,H),b=runProj(3.9,z,W,H);c.strokeStyle='rgba(100,116,139,.22)';c.lineWidth=Math.max(.5,2*a.s);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
  for(let i=0;i<10;i++){const z=((i*5-(D%5))+46)%46;if(z<.6)continue;const zz=z+1.6;const fr=runProj(1,z,W,H);
    for(const side of [-1.9,3.9]){const a=P(side,z,.62),b=P(side,zz,.62),bb=P(side,zz,0),aa=P(side,z,0);quad(c,a,b,bb,aa,i%3?'#818CF8':'#F472B6');
      const w1=P(side,z+.25,.5),w2=P(side,z+.75,.5),w3=P(side,z+.75,.36),w4=P(side,z+.25,.36);quad(c,w1,w2,w3,w4,'rgba(224,242,254,.85)');
      const r1=P(side,z,.28),r2=P(side,zz+1.4,.28);c.strokeStyle='#94A3B8';c.lineWidth=Math.max(1,5*fr.s);c.beginPath();c.moveTo(r1.x,r1.y);c.lineTo(r2.x,r2.y);c.stroke()}
    const l1=P(0,z,1),l2=P(2,z,1),l3=P(2,z+.9,1),l4=P(0,z+.9,1);c.shadowColor='#fff';c.shadowBlur=16*fr.s;quad(c,l1,l2,l3,l4,'#FFFFFF');c.shadowBlur=0;
    const fp=runProj(1,z+.4,W,H);const pg=c.createRadialGradient(fp.x,fp.y,1,fp.x,fp.y,160*fp.s);pg.addColorStop(0,'rgba(255,255,255,.5)');pg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=pg;c.beginPath();c.ellipse(fp.x,fp.y,200*fp.s,60*fp.s,0,0,7);c.fill()}
  // depth fog at the horizon
  g=c.createLinearGradient(0,hz-H*.16,0,hz+H*.1);g.addColorStop(0,'rgba(224,231,255,0)');g.addColorStop(.6,'rgba(224,231,255,.45)');g.addColorStop(1,'rgba(224,231,255,0)');c.fillStyle=g;c.fillRect(0,hz-H*.16,W,H*.26)}
/* --- gate: neon arches, lettered badges, answer text on a panel once close; after the pass the picked arch turns green/red and the correct one shows green --- */
const RUN_LC=[['#5B9BF5','#2979EA'],['#A86BE0','#8B3FD1'],['#F59A3C','#E0700B']];
function drawDoor(c,z,W,H,d){const a=runProj(-.5,z,W,H),b=runProj(2.5,z,W,H),s=a.s,w=b.x-a.x,h=250*s*(H/560),x0=a.x,y1=a.y,y0=y1-h,cx=x0+w/2,o=d.open,fl=d.fl;if(w<6)return;
  c.save();c.globalAlpha=Math.min(1,(46-z)/10);
  // room behind (lit) + shadowed floor strip
  const rg=c.createLinearGradient(0,y0,0,y1);rg.addColorStop(0,'#FFF4CC');rg.addColorStop(1,'#FFD978');c.fillStyle=rg;c.fillRect(x0,y0,w,h);
  // two leaves hinged at the outer edges: free edge slides toward the hinge and shortens as it swings open
  const cs=Math.cos(o*1.35),lw=w/2*cs,fh=h*(1-.1*Math.sin(o*1.35));
  for(const sd of [-1,1]){const hx=sd<0?x0:x0+w,fx=hx-sd*lw;c.fillStyle='#EAF2F8';c.beginPath();c.moveTo(hx,y0);c.lineTo(fx,y0+(h-fh)/2);c.lineTo(fx,y1-(h-fh)/2);c.lineTo(hx,y1);c.closePath();c.fill();
    c.fillStyle='rgba(15,40,70,.14)';c.beginPath();c.moveTo(hx,y0);c.lineTo(fx,y0+(h-fh)/2);c.lineTo(fx,y1-(h-fh)/2);c.lineTo(hx,y1);c.closePath();if(o>0)c.fill();
    const wx=hx-sd*lw*.2,ww=lw*.6,wy=y0+h*.18,wh=h*.34;if(o<.97){c.fillStyle='#FFE9A8';c.fillRect(Math.min(wx,wx-sd*ww),wy,ww,wh)}
    c.fillStyle='#B8C4D2';const hd=hx-sd*lw*.93;c.fillRect(hd-w*.006,y0+h*.5,w*.012,h*.2)}
  // frame
  c.strokeStyle='#3A4A63';c.lineWidth=Math.max(3,w*.05);c.lineJoin='round';c.strokeRect(x0-c.lineWidth/2,y0-c.lineWidth/2,w+c.lineWidth,h+c.lineWidth);
  // CODE ROOM sign + red beacon
  const sw=w*.62,sh=Math.max(10,h*.19),sy=y0-c.lineWidth-sh*1.05;c.fillStyle='#fff';c.beginPath();c.roundRect(cx-sw/2-2,sy-2,sw+4,sh+4,sh*.2);c.fill();c.fillStyle='#C81E36';c.beginPath();c.roundRect(cx-sw/2,sy,sw,sh,sh*.18);c.fill();
  if(sh>=13){c.fillStyle='#fff';c.font=`900 ${Math.round(sh*.62)}px Inter,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('CODE ROOM',cx,sy+sh*.54)}
  const lr=Math.max(4,sh*.36),ly=sy-lr*1.1;
  if(RQ.lv<2){const g=c.createRadialGradient(cx,ly,1,cx,ly,lr*3.4);g.addColorStop(0,`rgba(255,60,80,${.25+.6*fl})`);g.addColorStop(1,'rgba(255,60,80,0)');c.fillStyle=g;c.fillRect(cx-lr*3.4,ly-lr*3.4,lr*6.8,lr*6.8)}
  c.fillStyle=fl>.7?'#FF5468':'#C81E36';c.beginPath();c.arc(cx,ly,lr,0,7);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(cx-lr*.3,ly-lr*.3,lr*.28,0,7);c.fill();
  c.restore()}
function drawGate(c,z,W,H,R,t){const g=R.gate,res=g.res;
  for(let l=0;l<3;l++){const p=runProj(l,z,W,H);const w=Math.min(W,H*1.6)*.24*p.s,h=230*p.s*(H/560);let [c1,c2]=RUN_LC[l];const here=R.lane===l;
    let state='';if(res){if(l===g.pick)state=res;else if(l===g.ok)state='key'}
    if(state==='ok'||state==='key'){c1='#34D399';c2='#059669'}else if(state==='bad'){c1='#F87171';c2='#DC2626'}
    const dim=res&&!state?.35:1;c.save();c.globalAlpha=dim;
    c.shadowColor=c1;c.shadowBlur=((here&&!res)||state?34:14)*p.s+4;c.lineWidth=Math.max(2,(here&&!res?15:11)*p.s);c.strokeStyle=c1;
    const open=state==='ok'?Math.min(1,g.t*3)*w*.22:0;
    c.beginPath();c.moveTo(p.x-w/2-open,p.y);c.lineTo(p.x-w/2-open,p.y-h*.7);c.quadraticCurveTo(p.x-w/2-open,p.y-h,p.x,p.y-h);c.quadraticCurveTo(p.x+w/2+open,p.y-h,p.x+w/2+open,p.y-h*.7);c.lineTo(p.x+w/2+open,p.y);c.stroke();c.restore();
    c.save();c.globalAlpha=dim*(state==='ok'?Math.max(0,1-g.t*2.5):1);const fg=c.createLinearGradient(0,p.y-h,0,p.y);fg.addColorStop(0,c1+(state?'88':'55'));fg.addColorStop(1,c2+'08');c.fillStyle=fg;c.fillRect(p.x-w/2,p.y-h*.75,w,h*.75);c.restore();
    c.save();c.globalAlpha=dim;const br=Math.max(9,46*p.s*(H/560));const by=p.y-h*.86;const bg=c.createRadialGradient(p.x-br*.3,by-br*.3,1,p.x,by,br);bg.addColorStop(0,'#fff');bg.addColorStop(.25,c1);bg.addColorStop(1,c2);
    c.fillStyle=bg;c.shadowColor=c1;c.shadowBlur=20*p.s;c.beginPath();c.arc(p.x,by,br,0,7);c.fill();c.shadowBlur=0;c.fillStyle='#fff';c.font=`900 ${br*1.1}px Inter,system-ui`;c.textAlign='center';c.textBaseline='middle';
    c.fillText(state==='ok'||state==='key'?'✓':state==='bad'?'✗':'ABC'[l],p.x,by+br*.05);
    c.restore()}}
/* --- players: shaded, animated; step phase follows ground speed, lean follows lane velocity, squash on landing --- */
function drawPlayer(c,R,x,y,u,rm){const th=R.th,slide=R.slide>0,air=R.y>.05,lean=Math.max(-.35,Math.min(.35,(R.vx||0)*.09)),st=R.step||0,t=rm?0:(R.t||0);
  const sq=slide?.55:1,land=R.land>0?1-R.land*1.1:1;c.save();c.translate(x,y);c.rotate(lean);c.scale(1+(1-land)*.6,land);c.translate(-x,-y);
  if(th==='body'){const r=u*.62,wob=rm?0:Math.sin(st*2)*.06;const cy=y-u*.72*sq;const g=c.createRadialGradient(x-r*.35,cy-r*.35,2,x,cy,r*1.1);g.addColorStop(0,'#FECACA');g.addColorStop(.4,'#EF4444');g.addColorStop(1,'#7F1D1D');
    c.fillStyle=g;c.shadowColor='#F87171';c.shadowBlur=22;c.beginPath();c.ellipse(x,cy,r*(1+wob),r*.82*sq*(1-wob),Math.sin(t*3)*.06,0,7);c.fill();c.shadowBlur=0;
    c.fillStyle='rgba(127,29,29,.55)';c.beginPath();c.ellipse(x,cy,r*.42,r*.34*sq,0,0,7);c.fill();
    c.fillStyle='#fff';[-1,1].forEach(k=>{c.beginPath();c.ellipse(x+k*r*.32,y-u*.9*sq,r*.15,r*.19*sq,0,0,7);c.fill()});c.fillStyle='#111';[-1,1].forEach(k=>{c.beginPath();c.arc(x+k*r*.32+r*.04+lean*r*.2,y-u*.88*sq,r*.08,0,7);c.fill()});
    c.strokeStyle='#fff';c.lineWidth=u*.04;c.lineCap='round';c.beginPath();c.arc(x,y-u*.62*sq,r*.22,.2,Math.PI-.2);c.stroke();
    c.fillStyle='rgba(191,219,254,.95)';c.font=`800 ${u*.26}px Inter,system-ui`;c.textAlign='center';c.textBaseline='alphabetic';c.fillText('O₂',x+r*.95,y-u*1.35*sq-(rm?0:Math.sin(st*2)*u*.05))}
  else if(th==='city'){const bounce=rm||air?0:Math.abs(Math.sin(st*3))*u*.03;const w=u*1.3,h=u*1.05*sq;const bx=x-w/2,by=y-h-u*.12-bounce;let g=c.createLinearGradient(0,by,0,by+h);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#CBD5E1');c.fillStyle=g;c.beginPath();c.roundRect(bx,by,w,h,u*.1);c.fill();
    c.fillStyle='#DC2626';c.fillRect(bx,by+h*.55,w,u*.12);c.fillRect(x-u*.07,by+h*.12,u*.14,h*.36);c.fillRect(x-u*.2,by+h*.24,u*.4,u*.12);
    c.fillStyle='#0EA5E9';c.globalAlpha=.85;c.fillRect(bx+u*.08,by+u*.08,w*.28,h*.3);c.fillRect(bx+w-u*.08-w*.28,by+u*.08,w*.28,h*.3);c.globalAlpha=1;
    const on=rm?0:Math.floor((R.t||0)*6)%2;[['#3B82F6',-1],['#EF4444',1]].forEach(([col,k],i)=>{c.fillStyle=(i===on)?col:'#334155';c.shadowColor=col;c.shadowBlur=(i===on)?30:0;c.beginPath();c.roundRect(x+k*u*.22-u*.18,by-u*.16,u*.36,u*.16,u*.05);c.fill()});c.shadowBlur=0;
    [-1,1].forEach(k=>{const wx=x+k*w*.32,wy=y-u*.1;c.fillStyle='#0F172A';c.beginPath();c.arc(wx,wy,u*.17,0,7);c.fill();c.strokeStyle='#94A3B8';c.lineWidth=u*.03;c.beginPath();const a=st*4;c.moveTo(wx+Math.cos(a)*u*.1,wy+Math.sin(a)*u*.1);c.lineTo(wx-Math.cos(a)*u*.1,wy-Math.sin(a)*u*.1);c.stroke()});
    c.fillStyle='rgba(254,249,195,.12)';c.beginPath();c.moveTo(x-w*.4,by+h);c.lineTo(x-w*.9,by-u*2);c.lineTo(x+w*.9,by-u*2);c.lineTo(x+w*.4,by+h);c.fill()}
  else{// nurse, back view: two-segment legs (thigh + shin with knee bend), counter-swinging arms, vertical bob, ponytail sway
    const ph=st*2.6,sw=air?0:Math.sin(ph),bob=rm||air||slide?0:Math.abs(Math.cos(ph))*u*.05;const by=y-bob;const hip=by-u*.62*sq;
    const seg=(x0,y0,a1,a2,l1,l2,wid,col)=>{const kx=x0+Math.sin(a1)*l1,ky=y0+Math.cos(a1)*l1,fx=kx+Math.sin(a2)*l2,fy=ky+Math.cos(a2)*l2;c.strokeStyle=col;c.lineWidth=wid;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(kx,ky);c.lineTo(fx,fy);c.stroke();return{fx,fy}};
    if(!slide){[[-1,sw,'#0F766E'],[1,-sw,'#0D9488']].forEach(([k,s,col])=>{const a1=air?(k<0?.5:-.2):s*.5,a2=air?(k<0?-.6:.3):a1-Math.max(0,-s)*.9;const f=seg(x+k*u*.12,hip,a1,a2,u*.32,u*.3,u*.19,col);
      c.fillStyle='#F8FAFC';c.beginPath();c.ellipse(f.fx,f.fy,u*.11,u*.065,0,0,7);c.fill()})}
    else{c.strokeStyle='#0F766E';c.lineWidth=u*.19;c.lineCap='round';c.beginPath();c.moveTo(x-u*.16,hip);c.lineTo(x-u*.42,by-u*.06);c.moveTo(x+u*.16,hip);c.lineTo(x+u*.42,by-u*.06);c.stroke()}
    const tg=c.createLinearGradient(x-u*.35,0,x+u*.35,0);tg.addColorStop(0,'#0F766E');tg.addColorStop(.5,'#14B8A6');tg.addColorStop(1,'#0F766E');c.fillStyle=tg;c.beginPath();c.roundRect(x-u*.34,by-u*1.32*sq,u*.68,u*.76*sq,u*.16);c.fill();
    c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x-u*.02,by-u*1.3*sq,u*.04,u*.7*sq);
    const arm=air?-1.2:-sw*.8;[[-1,arm],[1,air?1.2:-arm]].forEach(([k,a])=>{const f=seg(x+k*u*.33,by-u*1.22*sq,k*.18+a*.6,k*.18+a*.6+(air?0:.5*k*0),u*.26,u*.24,u*.14,'#14B8A6');c.fillStyle='#FCD9B6';c.beginPath();c.arc(f.fx,f.fy,u*.075,0,7);c.fill()});
    const hy=by-u*1.52*sq;c.fillStyle='#FCD9B6';c.beginPath();c.arc(x,hy,u*.24,0,7);c.fill();c.fillStyle='#3F2A1D';c.beginPath();c.arc(x,hy-u*.06,u*.25,Math.PI*1.05,Math.PI*1.95);c.fill();c.beginPath();c.arc(x,hy,u*.24,Math.PI,0);c.fill();
    const pt=rm?0:Math.sin(ph)*.35-lean;c.beginPath();c.ellipse(x+Math.sin(pt)*u*.1,hy+u*.17,u*.08,u*.2,pt,0,7);c.fill();
    c.fillStyle='#14B8A6';c.beginPath();c.ellipse(x,hy-u*.02,u*.25,u*.05,0,Math.PI,0);c.fill();
    c.strokeStyle='#1E293B';c.lineWidth=u*.045;c.beginPath();c.arc(x,by-u*1.3*sq,u*.2,.3,Math.PI-.3);c.stroke();c.fillStyle='#94A3B8';c.beginPath();c.arc(x+u*.14,by-u*1.12*sq,u*.06,0,7);c.fill()}
  c.restore()}

/* ============================================================================
   CODE RUN v5 — 3D renderer (Three.js 0.170.0, dynamic import on demand)
   Reads the shared RUN game state; falls back to the 2.5D renderer above when
   WebGL or the import is unavailable. Procedural assets only; no model files.
   Post-processing (bloom) + image-based reflections come from three/addons via
   the page importmap; if those fail to load the scene still renders, unbloomed.
   Performance: instanced scenery that never re-uploads (the decor group is
   periodic and slides modulo its period), pixel ratio capped at 2 (1.5 on
   phones), and an automatic low-power mode (no bloom, no particles, ratio 1)
   when frames run slow or calm/reduced motion is on.
   ============================================================================ */
const RUN3D_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const RUN3D_ADD='https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/';
let RUN3D=null,RUN3D_state='idle';
const RUN_LANE_HEX=['#2979EA','#8B3FD1','#E0700B'];
function run3dSupported(){try{if(!window.WebGLRenderingContext)return false;const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl')||c.getContext('experimental-webgl'))}catch(e){return false}}
function run3dAddons(){
  // addons import the bare specifier "three" -> resolved by the importmap in template.html to RUN3D_URL (same module instance)
  const P=f=>import(RUN3D_ADD+f);const to=new Promise(r=>setTimeout(()=>r(null),7000));
  const all=Promise.all([P('postprocessing/EffectComposer.js'),P('postprocessing/RenderPass.js'),P('postprocessing/UnrealBloomPass.js'),P('postprocessing/OutputPass.js'),P('environments/RoomEnvironment.js')])
    .then(([a,b,c,d,e])=>({EffectComposer:a.EffectComposer,RenderPass:b.RenderPass,UnrealBloomPass:c.UnrealBloomPass,OutputPass:d.OutputPass,RoomEnvironment:e.RoomEnvironment})).catch(()=>null);
  return Promise.race([all,to])}
/* CC BY 4.0 attribution for the nurse model (also in ATTRIBUTION.md; list only what tools/prep_blue_nurse.py does) */
function runCredit(){const a=(u,t)=>`<a href="${u}" target=_blank rel="noopener noreferrer">${t}</a>`;
  return `<p class=run-credit>3D nurse: ${a('https://skfb.ly/pJpPO','"Blue Scrubs Nurse with Stethoscope"')} by ${a('https://sketchfab.com/restore50','restore50')}, licensed ${a('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}. Modified: mesh simplified and repaired; only the colour texture kept, converted to WebP with small touch-ups; skeleton and run, jump and slide animations added; recoloured in game.</p>`}
/* Real rigged nurse (./nurse.glb: Sketchfab "Blue Scrubs Nurse with Stethoscope" by restore50, CC BY 4.0, rigged by tools/prep_blue_nurse.py with clips run/jump/slide; see plans/adr-nurse-model.md).
   Optional: preloaded while the menu is up; any failure (file://, 404, parse error, timeout, <3 clips) resolves null and the procedural runner stays. */
let NURSE_P=null;
function runNurseLoad(){
  if(NURSE_P)return NURSE_P;
  NURSE_P=Promise.race([(async()=>{
    if(location.protocol==='file:')return null;
    const P=f=>import(RUN3D_ADD+f);const [G,S]=await Promise.all([P('loaders/GLTFLoader.js'),P('utils/SkeletonUtils.js')]);
    const r=await fetch('./nurse.glb');if(!r.ok)return null;const buf=await r.arrayBuffer();
    const gltf=await new Promise((ok,no)=>new G.GLTFLoader().parse(buf,'',ok,no));
    const names=gltf.animations.map(a=>a.name);if(!['run','jump','slide'].every(n=>names.includes(n)))return null;
    let tex=false;gltf.scene.traverse(o=>{if(o.isMesh&&o.material.map)tex=true});if(!tex)return null;
    return{gltf,clone:S.clone}})(),new Promise(r=>setTimeout(()=>r(null),90000))]).catch(()=>null);
  return NURSE_P}
function runEnsure3D(){
  const st=$('#runstage');if(!st)return;
  if(RUN3D&&RUN3D.ready){RUN3D.attach();runSize();runMenuArt();return}
  if(RUN3D&&!RUN3D.ready&&RUN3D_state==='failed'&&(runQPref()==='high'||!store.get('run3dslow',false))){RUN3D.ready=true;RUN3D_state='ready';RUN3D.attach();runQStart();RUN3D.setLevel(RQ.lv);runSize();runMenuArt();return}
  if(runQPref()==='high'&&store.get('run3dslow',false)){store.set('run3dslow',false);if(RUN3D_state==='failed'&&!RUN3D)RUN3D_state='idle'}
  if(RUN3D_state==='loading'||RUN3D_state==='failed')return;
  if(!run3dSupported()||(runQPref()==='auto'&&store.get('run3dslow',false))){RUN3D_state='failed';return}
  RUN3D_state='loading';
  import(RUN3D_URL).then(THREE=>run3dAddons().then(AD=>{
    if(!$('#runstage')){RUN3D_state='idle';return}
    try{
      RUN3D=makeRun3D(THREE,AD);RUN3D.ready=true;RUN3D_state='ready';RUN3D.attach();
      runSize();
      RUN3D.setTheme(store.get('runtheme','hall'));runMenuArt();
      if(RUN&&!RUN.over)RUN3D.reset(RUN);else{cancelAnimationFrame(runDrawIdle._r);runDrawIdle()}
    }catch(e){console.warn('Code Run 3D init failed, using 2.5D',e);RUN3D=null;RUN3D_state='failed'}
  })).catch(()=>{RUN3D=null;RUN3D_state='failed'});
}
function makeRun3D(THREE,AD){
  const LANEW=2.2,ZU=.95,JUMPU=1.5,HALF=LANEW*1.5,WALLX=4.65,CEIL=5.4;
  const PER=24,NC=5,FLEN=200;                     // scenery chunk length (repeats), chunk count, floor length
  const stageEl=()=>document.querySelector('#runstage');
  const cv=document.createElement('canvas');cv.id='runcv3d';cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:absolute;left:0;top:0;width:100%;display:block;pointer-events:none;z-index:1';
  const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:(window.devicePixelRatio||1)<1.5,alpha:false,powerPreference:'high-performance'});
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8ee,30,80);scene.background=new THREE.Color(0xdfe8ee);
  const camera=new THREE.PerspectiveCamera(52,16/9,.1,400);
  const DISPOSE=[];const trk=o=>{DISPOSE.push(o);return o};
  const C=h=>new THREE.Color(h);
  const maxAni=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  /* ---- procedural corridor environment (built once via PMREM): dark ward shell, long hot ceiling strips, teal wall line, red emergency panel, cool window. Drives PBR reflections on the glossy floor and fixtures ---- */
  let envTex=null;
  try{const es=new THREE.Scene(),eb=(c,k)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.BackSide}),ef=(c,k)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
    const room=new THREE.Mesh(new THREE.BoxGeometry(10,6,60),eb(0x1b2733,1));es.add(room);
    const addB=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);es.add(b)};
    for(const sx of [-2.35,2.35])for(let z=-24;z<=24;z+=12)addB(.5,.08,7,sx,2.9,z,ef(0xeaf6ff,14));
    addB(.1,.1,56,-4.8,1.5,0,ef(0x4fe3d3,5));addB(.1,.1,56,4.8,1.5,0,ef(0x4fe3d3,5));
    addB(6,3,.1,0,0,-29.5,ef(0xff3a4e,5));addB(2.2,1.4,.1,4.9,1.6,6,ef(0xbfe6ff,7));addB(.1,1.5,2.4,-4.95,1.8,-8,ef(0xbfe6ff,6));
    const pm=new THREE.PMREMGenerator(renderer);envTex=trk(pm.fromScene(es,.02).texture);pm.dispose();scene.environment=envTex;scene.environmentIntensity=.5;
    es.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
  catch(e){envTex=null;if(AD&&AD.RoomEnvironment){try{const pm=new THREE.PMREMGenerator(renderer);scene.environment=trk(pm.fromScene(new AD.RoomEnvironment(),.04).texture);pm.dispose()}catch(e2){}}}
  /* ---- lights: soft sky fill + one shadow-casting key + a cool back light for silhouettes ---- */
  const hemi=new THREE.HemisphereLight(0xffffff,0x8a94a6,.8);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xfff1dd,1.7);sun.position.set(5.5,9,3);sun.target.position.set(0,0,-5);scene.add(sun,sun.target);
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:14,bottom:-10,near:1,far:34});
  const back=new THREE.DirectionalLight(0xbfe3ff,.7);back.position.set(-5,6,-8);scene.add(back);
  /* levels 0-1 only: overhead key spot (soft shadow at lv0), red + teal emergency accent points. Hidden lights are excluded from shader light counts, so lv2+ cost is unchanged */
  const keySpot=new THREE.SpotLight(0xe6f0ff,70,0,.78,.9,1.6);keySpot.position.set(0,5.2,5);keySpot.target.position.set(0,0,-4);scene.add(keySpot,keySpot.target);
  keySpot.shadow.mapSize.set(512,512);keySpot.shadow.bias=-.0006;keySpot.shadow.normalBias=.03;keySpot.shadow.camera.near=1;keySpot.shadow.camera.far=16;keySpot.visible=false;
  const redPt=new THREE.PointLight(0xff2a3d,70,0,2);redPt.position.set(-3.3,3.4,-14);redPt.visible=false;const tealPt=new THREE.PointLight(0x2fe0cf,50,0,2);tealPt.position.set(3.3,3.2,-5);tealPt.visible=false;scene.add(redPt,tealPt);
  /* ---- bloom exists only for opt-in party mode; default rendering is direct (no blown-out whites) ---- */
  let composer=null,bloom=null,bloomOff=false;
  if(AD&&AD.EffectComposer){try{const rt=new THREE.WebGLRenderTarget(8,8,{type:THREE.HalfFloatType,samples:4});composer=new AD.EffectComposer(renderer,rt);composer.addPass(new AD.RenderPass(scene,camera));bloom=new AD.UnrealBloomPass(new THREE.Vector2(256,256),.3,.45,1.1);composer.addPass(bloom);composer.addPass(new AD.OutputPass())}catch(e){composer=null}}
  /* ---- materials ---- */
  const MC=new Map();
  const mat=(c,rough=.6,metal=0,extra)=>{const k=c+'|'+rough+'|'+metal+'|'+(extra?JSON.stringify(extra):'');let m=MC.get(k);
    if(!m){m=trk(new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:rough,metalness:metal,envMapIntensity:.45},extra||{})));MC.set(k,m)}return m};
  const glowM=(c,i=1)=>mat(c,.4,0,{emissive:c,emissiveIntensity:i});
  const basic=(o)=>trk(new THREE.MeshBasicMaterial(o));
  const chrome=mat(0xcfd8e3,.25,.85,{envMapIntensity:1});
  // character material: smooth "toy" shading with a soft fresnel rim so the hero separates from any background
  function toy(c,rough=.55,rimHex=0xbfe0ff,rimK=.35){const m=trk(new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:0,envMapIntensity:.4}));
    const rc=C(rimHex);m.onBeforeCompile=s=>{s.uniforms.rimC={value:rc};s.uniforms.rimK={value:rimK};
      s.fragmentShader='uniform vec3 rimC;uniform float rimK;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=rimC*rimK*pow(1.0-saturate(dot(geometryNormal,geometryViewDir)),3.0);\n#include <opaque_fragment>')};
    m.customProgramCacheKey=()=>'toyrim';return m}
  const OUTLINE=basic({color:0x14203a,side:THREE.BackSide});
  OUTLINE.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*0.016;')};
  /* ---- geometry helpers ---- */
  const GC=new Map();const geo=(k,f)=>{let g=GC.get(k);if(!g){g=trk(f());GC.set(k,g)}return g};
  const rbox=(w,h,d,r=.08,n=3)=>geo(`rb${w},${h},${d},${r},${n}`,()=>{r=Math.min(r,w/2,h/2,d/2);const s=n*2+1,g=new THREE.BoxGeometry(1,1,1,s,s,s),p=g.attributes.position,nr=g.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3();
    const half=[w/2,h/2,d/2];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=[v.x,v.y,v.z].map((x,j)=>{const t=Math.round((x+.5)*s);const flat=half[j]-r;return t<=n?-flat-r*(1-t/n):flat+r*((t-n-1)/n)});
      v.set(a[0],a[1],a[2]);c.set(Math.max(-(w/2-r),Math.min(w/2-r,v.x)),Math.max(-(h/2-r),Math.min(h/2-r,v.y)),Math.max(-(d/2-r),Math.min(d/2-r,v.z)));
      v.sub(c);if(v.lengthSq()<1e-9)v.set(nr.getX(i),nr.getY(i),nr.getZ(i));v.normalize();nr.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,c.x+v.x*r,c.y+v.y*r,c.z+v.z*r)}return g});
  const box=(w,h,d)=>geo(`bx${w},${h},${d}`,()=>new THREE.BoxGeometry(w,h,d));
  const cyl=(a,b,h,n=14)=>geo(`cy${a},${b},${h},${n}`,()=>new THREE.CylinderGeometry(a,b,h,n));
  const sph=(r,n=22)=>geo(`sp${r},${n}`,()=>new THREE.SphereGeometry(r,n,Math.max(8,n*.7|0)));
  const tor=(r,t,arc=Math.PI*2,n=28)=>geo(`to${r},${t},${arc},${n}`,()=>new THREE.TorusGeometry(r,t,8,n,arc));
  const plane=(w,h)=>geo(`pl${w},${h}`,()=>new THREE.PlaneGeometry(w,h));
  // tapered capsule hanging down from its origin (joint): radius r1 at the top, r2 at -len
  const limb=(r1,r2,len)=>geo(`lb${r1},${r2},${len}`,()=>{const p=[];for(let i=0;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI/2;p.push(new THREE.Vector2(Math.max(.001,Math.cos(a)*r2),-len+Math.sin(a)*r2))}
    for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;p.push(new THREE.Vector2(Math.max(.001,Math.cos(a)*r1),Math.sin(a)*r1))}return new THREE.LatheGeometry(p,18)});
  const lathe=(k,pts,n=28)=>geo(k,()=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),n));
  function M(parent,g,m,x=0,y=0,z=0,o){const e=new THREE.Mesh(g,m);e.position.set(x,y,z);if(o){if(o.r)e.rotation.set(o.r[0],o.r[1],o.r[2]);if(o.s)e.scale.set(o.s[0],o.s[1],o.s[2])}
    e.castShadow=!(o&&o.nc);e.receiveShadow=!!(o&&o.rc);if(o&&o.line){const l=new THREE.Mesh(g,OUTLINE);e.add(l)}parent.add(e);return e}
  const skinMat=(()=>{const m=toy(0xffffff,.62,0xcfe6ff,.3);m.vertexColors=true;return m})();
  /* parts: [y, radius, color] from the root joint (y=0) downward; repeat a y with a new color for a clean colour edge */
  function skinLimb(parent,x,y,z,joint,parts,blend){const pts=[],cols=[];const top=parts[0],end=parts[parts.length-1];
    const dense=[];for(let i=0;i<parts.length-1;i++){const a=parts[i],b=parts[i+1],n=a[0]===b[0]?1:Math.max(1,Math.ceil((a[0]-b[0])/.025));for(let k=0;k<n;k++){const t=k/n;dense.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]])}}dense.push(end);
    for(let k=0;k<5;k++){const a=-Math.PI/2+k/5*Math.PI/2;pts.push([end[0]+Math.sin(a)*end[1],Math.max(.001,Math.cos(a)*end[1])]);cols.push(end[2])}
    for(let i=dense.length-1;i>=0;i--){pts.push([dense[i][0],dense[i][1]]);cols.push(dense[i][2])}
    for(let k=1;k<=5;k++){const a=k/5*Math.PI/2;pts.push([top[0]+Math.sin(a)*top[1],Math.max(.001,Math.cos(a)*top[1])]);cols.push(top[2])}
    const SEGS=20,g=trk(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[1],p[0])),SEGS)),n=g.attributes.position.count,col=new Float32Array(n*3),si=new Uint16Array(n*4),sw=new Float32Array(n*4),c=new THREE.Color();
    for(let i=0;i<n;i++){const j=i%pts.length,yy=g.attributes.position.getY(i);c.set(cols[j]);col.set([c.r,c.g,c.b],i*3);let t=Math.max(0,Math.min(1,(joint+blend-yy)/(2*blend)));t=t*t*(3-2*t);si.set([0,1,0,0],i*4);sw.set([1-t,t,0,0],i*4)}
    g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));
    const root=new THREE.Bone(),mid=new THREE.Bone();mid.position.y=joint;root.add(mid);
    const mesh=new THREE.SkinnedMesh(g,skinMat),line=new THREE.SkinnedMesh(g,OUTLINE);mesh.position.set(x,y,z);mesh.add(root,line);parent.add(mesh);mesh.updateMatrixWorld(true);
    const sk=new THREE.Skeleton([root,mid]);trk(sk);mesh.bind(sk);line.bind(sk,mesh.bindMatrix);mesh.castShadow=true;mesh.frustumCulled=line.frustumCulled=false;return{root,mid}}
  const G3=(parent,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g};
  /* ---- textures ---- */
  function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=trk(new THREE.CanvasTexture(c));t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}t.anisotropy=maxAni;return t}
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const noise=(x,w,h,a,n)=>{for(let i=0;i<n;i++){x.fillStyle=`rgba(${rnd()<.5?'40,50,70':'255,255,255'},${rnd()*a})`;x.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2)}};
  const rr=(x,X,Y,W,H,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()};
  const GLOW=ctex(64,64,x=>{const g=x.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
  const SHADOW=ctex(64,64,x=>{const g=x.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(10,16,32,.55)');g.addColorStop(1,'rgba(10,16,32,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
  const FLOOR={
    // hospital vinyl: pale sheet floor, darker safety border, one wayfinding stripe
    hall:ctex(512,512,(x,w,h)=>{x.fillStyle='#b9c6cf';x.fillRect(0,0,w,h);noise(x,w,h,.22,9000);const k=w/(WALLX*2);
      x.fillStyle='#c3d0d9';x.fillRect((WALLX-HALF)*k,0,HALF*2*k,h);noise(x,w,h,.12,5000);
      x.fillStyle='rgba(70,90,110,.28)';for(let y=0;y<h;y+=256)x.fillRect(0,y,w,2);
      x.fillStyle='rgba(60,80,100,.16)';for(let X=k*.9;X<w;X+=k*1.55)x.fillRect(X,0,1.5,h);for(let y=128;y<h;y+=256)x.fillRect(0,y,w,1);
      x.fillStyle='rgba(231,195,74,.85)';x.fillRect(k*.42,0,3,h);x.fillRect(w-k*.42-3,0,3,h);x.fillStyle='rgba(60,190,200,.5)';x.fillRect(k*.62,0,2,h);x.fillRect(w-k*.62-2,0,2,h);
      x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=2;for(let i=0;i<26;i++){const X=rnd()*w,Y=rnd()*h;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(rnd()-.5)*40,Y+rnd()*50);x.stroke()}
      x.fillStyle='#5f7f93';x.fillRect((WALLX-HALF)*k-6,0,6,h);x.fillRect((WALLX+HALF)*k,0,6,h);
      x.save();x.translate(w/2,h/2);x.scale(1.7,1);const q=x.createRadialGradient(0,0,4,0,0,120);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(-130,-130,260,260);x.restore();
      for(const [a,b] of [[0,52],[w,w-52]]){const e=x.createLinearGradient(a,0,b,0);e.addColorStop(0,'rgba(24,34,60,.5)');e.addColorStop(1,'rgba(24,34,60,0)');x.fillStyle=e;x.fillRect(Math.min(a,b),0,52,h)}},[1,FLEN/9.3]),
    body:ctex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#6d1426');g.addColorStop(.5,'#b52a45');g.addColorStop(1,'#6d1426');x.fillStyle=g;x.fillRect(0,0,w,h);
      for(let i=0;i<22;i++){const px=rnd()*w,py=rnd()*h,r=30+rnd()*50;const q=x.createRadialGradient(px,py,1,px,py,r);q.addColorStop(0,'rgba(255,150,160,.28)');q.addColorStop(1,'rgba(255,150,160,0)');x.fillStyle=q;x.fillRect(px-r,py-r,r*2,r*2)}},[1,FLEN/9.3]),
    city:ctex(512,512,(x,w,h)=>{x.fillStyle='#4b5262';x.fillRect(0,0,w,h);noise(x,w,h,.3,16000);const k=w/(WALLX*2);x.fillStyle='#f5c542';x.fillRect((WALLX-HALF)*k-8,0,7,h);x.fillRect((WALLX+HALF)*k+2,0,7,h)},[1,FLEN/9.3])};
  const floorMat=trk(new THREE.MeshStandardMaterial({map:FLOOR.hall,roughness:.5,metalness:0,envMapIntensity:.35}));const floorCol=new THREE.Color(0xffffff);
  const floor=new THREE.Mesh(plane(WALLX*2,FLEN),floorMat);floor.rotation.x=-Math.PI/2;floor.position.set(0,0,-FLEN/2+14);floor.receiveShadow=true;floor.renderOrder=-5;scene.add(floor);
  // lane dividers (dashes, scroll in a 3 u cycle) and the "you are here" lane strip
  const dashG=new THREE.Group();scene.add(dashG);const dashM=basic({color:0xffffff,transparent:true,opacity:.8});
  {const im=new THREE.InstancedMesh(box(.07,.012,1.4),dashM,80),m=new THREE.Matrix4();let n=0;for(let i=0;i<40;i++)[-.5,.5].forEach(l=>{m.makeTranslation(l*LANEW,.008,9-i*3);im.setMatrixAt(n++,m)});im.frustumCulled=false;dashG.add(im)}
  const stripTex=ctex(8,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const strip=new THREE.Mesh(plane(LANEW*.82,16),basic({map:stripTex,color:0xffc247,transparent:true,opacity:.42,depthWrite:false}));strip.rotation.x=-Math.PI/2;strip.position.set(0,.012,-6);scene.add(strip);
  /* ---- static scenery: build one chunk from many meshes, merge by material, repeat the merged chunk ---- */
  function bake(src,parent,cast){src.updateMatrixWorld(true);const B=new Map();
    src.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);let b=B.get(o.material);if(!b){b=[];B.set(o.material,b)}b.push(g)});
    for(const [m,list] of B){const out=trk(new THREE.BufferGeometry());for(const [name,size] of [['position',3],['normal',3],['uv',2]]){let n=0;list.forEach(g=>n+=g.attributes.position.count);const a=new Float32Array(n*size);let o=0;
          for(const g of list){const at=g.attributes[name];if(at)a.set(at.array,o);o+=g.attributes.position.count*size}out.setAttribute(name,new THREE.BufferAttribute(a,size))}
      list.forEach(g=>g.dispose());for(let k=0;k<NC;k++){const e=new THREE.Mesh(out,m);e.position.z=16-k*PER;e.receiveShadow=false;e.castShadow=!!cast;parent.add(e)}}}
  /* ============================== HOSPITAL HALLWAY ============================== */
  const wardM={main:trk(new THREE.MeshStandardMaterial({color:0x087e8b,roughness:.65})),soft:trk(new THREE.MeshStandardMaterial({color:0x9fd3d6,roughness:.7}))};
  function poster(kind){return ctex(256,320,(x,w,h)=>{x.fillStyle='#fdfefe';x.fillRect(0,0,w,h);x.fillStyle=['#087e8b','#2979ea','#ff4d61'][kind];x.fillRect(0,0,w,52);x.lineCap='round';x.lineJoin='round';
    if(kind===0){x.strokeStyle='#ff4d61';x.lineWidth=14;x.beginPath();x.moveTo(20,180);[[70,180],[92,130],[122,235],[150,150],[172,180],[236,180]].forEach(p=>x.lineTo(p[0],p[1]));x.stroke()}
    else if(kind===1){x.fillStyle='#ff4d61';x.beginPath();x.moveTo(128,250);x.bezierCurveTo(20,170,50,90,128,140);x.bezierCurveTo(206,90,236,170,128,250);x.fill()}
    else{x.fillStyle='#2979ea';for(let i=0;i<4;i++){rr(x,40,80+i*52,176,30,12);x.globalAlpha=1-i*.2;x.fill()}x.globalAlpha=1}
    x.fillStyle='#c5d2dc';for(let i=0;i<2;i++)x.fillRect(40,272+i*20,176,9)})}
  const ecgTex=ctex(256,176,(x,w,h)=>{x.fillStyle='#0b1f2e';x.fillRect(0,0,w,h);x.lineWidth=6;x.lineJoin='round';[['#3ee59a',56],['#4fc3ff',122]].forEach(([c,y],j)=>{x.strokeStyle=c;x.beginPath();x.moveTo(8,y);for(let px=8;px<180;px+=58){x.lineTo(px+18,y);x.lineTo(px+25,y-(j?18:36));x.lineTo(px+33,y+14);x.lineTo(px+42,y)}x.stroke()});x.fillStyle='#3ee59a';x.fillRect(200,30,40,34);x.fillStyle='#4fc3ff';x.fillRect(200,106,40,34)});
  const P={wall:mat(0xf3efe6,.85),trim:mat(0x7f93a8,.5,.2),white:mat(0xf7fafc,.45),wood:mat(0xc99a6b,.55),dark:mat(0x2b3648,.55),glass:mat(0xaad8f5,.1,.1,{emissive:0x6fb6e8,emissiveIntensity:.25}),
    blue:mat(0x2979ea,.55),coral:mat(0xff4d61,.5),gold:mat(0xffc247,.45),green:mat(0x3f9d63,.7),pot:mat(0xd9775a,.7),sheet:mat(0xdceeff,.85),lamp:mat(0xffffff,.6,0,{emissive:0xfff4e0,emissiveIntensity:.75}),ceil:mat(0xe4e9ee,.95)};
  let screenM=null,posterM=null;
  /* richer hall materials: seamed wall-panel texture, sign atlas (4x4 cells of 256x128), glow / halo decals */
  const WALLT=ctex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#cfd8de');g.addColorStop(.18,'#e8edef');g.addColorStop(.7,'#eef0ee');g.addColorStop(1,'#d9dfe0');x.fillStyle=g;x.fillRect(0,0,w,h);noise(x,w,h,.08,4000);
    for(let X=0;X<w;X+=128){x.fillStyle='rgba(40,60,80,.3)';x.fillRect(X,0,2,h);x.fillStyle='rgba(255,255,255,.55)';x.fillRect(X+2,0,2,h)}
    x.fillStyle='rgba(40,60,80,.14)';x.fillRect(0,h*.34,w,3);x.fillStyle='rgba(40,60,80,.12)';x.fillRect(0,h*.07,w,3);
    const ao=x.createLinearGradient(0,0,0,h*.14);ao.addColorStop(0,'rgba(20,34,56,.35)');ao.addColorStop(1,'rgba(20,34,56,0)');x.fillStyle=ao;x.fillRect(0,0,w,h*.14)},[6,1]);
  const wallM=trk(new THREE.MeshStandardMaterial({map:WALLT,roughness:.8,envMapIntensity:.3}));
  /* palette sampled from ref_code_run_defib.jpg: wall #35516c..#5d7a9d, ceiling #23415d, deep shade #182837, fog #293f54, floor #3e454e, light #f4f6f9 */
  wallM.color.setHex(0x86a6cc);P.ceil.color.setHex(0x5a7a9e);P.wall.color.setHex(0x9fb6d2);
  const SIGNT=ctex(1024,512,(x,w,h)=>{x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
    const cell=(c,r,bg,fg,txt,sub,fs)=>{const X=c*256,Y=r*128;x.fillStyle=bg;rr(x,X+3,Y+3,250,122,12);x.fill();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=3;rr(x,X+8,Y+8,240,112,8);x.stroke();x.fillStyle=fg;x.font=`800 ${fs||44}px system-ui,Arial,sans-serif`;x.fillText(txt,X+128,Y+(sub?50:64));
      if(sub){x.font='700 21px system-ui,Arial,sans-serif';x.fillText(sub,X+128,Y+94)}};
    cell(0,0,'#0b7285','#fff','ICU','\u2192 Critical Care');cell(1,0,'#2f6fd6','#fff','X-RAY','\u2190 Imaging');cell(2,0,'#7a3fb0','#fff','LAB','\u2190 Specimens');cell(3,0,'#c52b3d','#fff','CODE RM','\u2192 Rapid Response');
    [['401'],['402'],['403'],['404'],['405'],['406']].forEach((t,i)=>cell(i%4,1+(i>>2),'#f4f7f9','#27435a',t[0],'',54));
    cell(2,2,'#1f8a5b','#fff','EXIT','',50);cell(3,2,'#0b7285','#fff','HAND HYGIENE','',24);
    cell(0,3,'#f5c542','#222','CAUTION','Wet floor',40);cell(1,3,'#2f6fd6','#fff','ELEVATORS','\u2192',27);cell(2,3,'#c52b3d','#fff','CRASH CART','',27);cell(3,3,'#1f8a5b','#fff','O\u2082 SHUTOFF','',27)});
  const signM=basic({map:SIGNT,side:THREE.DoubleSide,toneMapped:false}),signBack=mat(0x39485c,.5,.3);
  const sgeo=(c,r,w,h)=>geo(`sg${c},${r},${w},${h}`,()=>{const g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(c+uv.getX(i))/4,1-(r+1)/4+uv.getY(i)/4);return g});
  const stripM=basic({color:0xeaf6ff,toneMapped:false}),accentM=basic({color:0x4fe3d3,toneMapped:false}),redGlow=basic({color:0xff5a6a,toneMapped:false});
  const addM=(c,o)=>basic({map:GLOW,color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
  const sign=(g,c,r,w,h,x,y,z,ry)=>M(g,sgeo(c,r,w,h),signM,x,y,z,{r:[0,ry||0,0],nc:true});
  const wheel=(g,x,y,z,r=.09)=>M(g,tor(r,r*.38,Math.PI*2,14),P.dark,x,y,z,{r:[0,Math.PI/2,0]});
  let doorN=0;
  function pDoor(g,s,z){const n=doorN++%6;const x=s*(WALLX-.06);M(g,box(.12,3.05,2.05),P.trim,x,1.52,z);M(g,box(.14,2.9,1.86),P.wood,x-s*.02,1.45,z);M(g,box(.02,2.9,.04),P.trim,x-s*.1,1.45,z);
    [-.46,.46].forEach(dz=>{M(g,rbox(.04,.9,.5,.02,1),P.glass,x-s*.09,2.05,z+dz);M(g,box(.05,.07,.28),chrome,x-s*.12,1.25,z+dz*.35)});M(g,rbox(.06,.36,.52,.03,1),wardM.main,x-s*.04,2.35,z+1.38);sign(g,n%4,1+(n>>2),.5,.25,s*(WALLX-.145),2.36,z+1.38,-s*Math.PI/2);M(g,box(.02,.05,.5),stripM,x-s*.075,2.58,z+1.38,{nc:true});M(g,rbox(.03,.5,.07,.01,1),accentM,x-s*.09,2.05,z-1.06,{nc:true})}
  function pBed(g,s,z){const x=s*(WALLX-.62);M(g,rbox(.98,.14,2.1,.06),P.trim,x,.55,z);M(g,rbox(.94,.22,2.02,.1),P.white,x,.73,z);M(g,rbox(.98,.16,1.3,.07),P.blue,x,.81,z+.35);M(g,rbox(.66,.16,.42,.08),P.sheet,x,.91,z-.72);
    M(g,rbox(1.02,.72,.1,.05),wardM.soft,x,.86,z-1.1);M(g,rbox(1.02,.46,.1,.05),wardM.soft,x,.72,z+1.1);
    [-.5,.5].forEach(dx=>{M(g,cyl(.025,.025,1.1,8),chrome,x+dx,1.02,z-.1,{r:[Math.PI/2,0,0]});[-.55,.35].forEach(dz=>M(g,cyl(.02,.02,.28,6),chrome,x+dx,.88,z+dz))});
    [-.38,.38].forEach(dx=>[-.85,.85].forEach(dz=>{M(g,cyl(.04,.04,.36,8),chrome,x+dx,.32,z+dz);wheel(g,x+dx,.11,z+dz)}))}
  function pIV(g,x,z){M(g,cyl(.025,.025,2.3,8),chrome,x,1.2,z);M(g,box(.5,.04,.05),chrome,x,.08,z);M(g,box(.05,.04,.5),chrome,x,.08,z);M(g,box(.4,.03,.03),chrome,x,2.35,z);
    [-.17,.17].forEach((d,i)=>{M(g,rbox(.18,.34,.09,.05),i?P.gold:P.glass,x+d,2.1,z);M(g,cyl(.008,.008,1,5),P.glass,x+d*.8,1.45,z)});M(g,rbox(.26,.34,.2,.04),P.dark,x,1.35,z+.08);M(g,box(.16,.1,.01),glowM(0x3ee59a,.7),x,1.42,z+.19)}
  function pMonitor(g,s,z){const x=s*(WALLX-.5);M(g,cyl(.04,.04,1.35,8),chrome,x,.72,z);M(g,cyl(.28,.32,.07,12),P.dark,x,.06,z);const h=G3(g,x,1.65,z);h.rotation.y=-s*.75;M(h,rbox(.82,.62,.16,.06),P.white);M(h,plane(.7,.48),screenM,0,0,.085);M(h,rbox(.3,.08,.2,.03),P.blue,0,-.38,0)}
  function pCart(g,s,z,body){const x=s*(WALLX-.55);M(g,rbox(.7,.95,1.05,.07),body,x,.68,z);M(g,rbox(.78,.07,1.13,.03),P.white,x,1.19,z);
    for(let i=0;i<4;i++){M(g,box(.02,.17,.9),P.white,x-s*.352,.34+i*.22,z);M(g,box(.04,.03,.3),chrome,x-s*.375,.37+i*.22,z)}
    M(g,rbox(.2,.2,.28,.05),P.gold,x,1.33,z-.3);M(g,cyl(.07,.07,.26,10),P.glass,x,1.36,z+.1);M(g,cyl(.06,.06,.2,10),P.coral,x,1.33,z+.3);
    [-.26,.26].forEach(dx=>[-.42,.42].forEach(dz=>wheel(g,x+dx,.1,z+dz,.08)))}
  function pChair(g,s,z){const x=s*(WALLX-.62);M(g,rbox(.62,.1,.62,.04),P.blue,x,.62,z);M(g,rbox(.1,.7,.62,.04),P.blue,x+s*.31,1.0,z);
    [-.34,.34].forEach(dz=>{M(g,tor(.4,.04),P.dark,x+s*.1,.43,z+dz);M(g,tor(.31,.015),chrome,x+s*.1,.43,z+dz*1.1);M(g,cyl(.05,.05,.04,10),chrome,x+s*.1,.43,z+dz,{r:[Math.PI/2,0,0]});M(g,rbox(.5,.06,.08,.02,1),P.dark,x,.88,z+dz);M(g,cyl(.025,.025,.5,8),chrome,x+s*.34,1.25,z+dz,{r:[0,0,-s*.35]});
      M(g,tor(.09,.03,Math.PI*2,12),P.dark,x-s*.34,.12,z+dz*.9)});M(g,box(.22,.04,.5),P.dark,x-s*.48,.2,z,{r:[0,0,s*.25]})}
  function pDesk(g,s,z){const x=s*(WALLX-.6);M(g,rbox(.9,1.1,3.4,.1),P.white,x,.56,z);M(g,box(.04,.62,3.2),wardM.main,x-s*.45,.5,z);M(g,rbox(1.08,.1,3.6,.04),P.wood,x,1.18,z);
    [-.8,.75].forEach((dz,i)=>{const h=G3(g,x,1.52,z+dz);h.rotation.y=-s*(Math.PI/2-.2);M(h,rbox(.66,.44,.05,.02,1),P.dark);M(h,plane(.6,.38),screenM,0,0,.03);M(h,box(.06,.16,.04),P.dark,0,-.29,0)});
    M(g,rbox(.28,.32,.22,.03),P.coral,x,1.4,z+.05);M(g,rbox(.5,.62,3.4,.06),wardM.soft,s*(WALLX-.25),3.0,z)}
  function pPlant(g,s,z){const x=s*(WALLX-.45);M(g,cyl(.27,.2,.5,14),P.pot,x,.25,z);for(let i=0;i<11;i++){const a=i*2.4;M(g,sph(.2,10),P.green,x+Math.cos(a)*.17*(i%3?1:.4),.66+i*.065,z+Math.sin(a)*.17,{s:[.7,1.35,.35],r:[Math.sin(a)*.5,a,Math.cos(a)*.5]})}}
  function pBench(g,s,z){const x=s*(WALLX-.5);[-.62,0,.62].forEach(dz=>{M(g,rbox(.56,.12,.56,.05),wardM.main,x,.55,z+dz);M(g,rbox(.12,.56,.56,.05),wardM.main,x+s*.27,.92,z+dz)});M(g,box(.07,.07,1.9),chrome,x,.46,z);[-.8,.8].forEach(dz=>M(g,cyl(.03,.03,.46,8),chrome,x,.23,z+dz))}
  function pWallBits(g,s,z,k){const x=s*(WALLX-.05),ry=-s*Math.PI/2;M(g,rbox(.05,1.14,.92,.02,1),P.trim,x,2.35,z);M(g,plane(.82,1.04),posterM[k],x-s*.03,2.35,z,{r:[0,ry,0],nc:true});
    M(g,rbox(.12,.34,.2,.05),P.white,x-s*.05,1.55,z+.95);M(g,cyl(.04,.04,.07,8),P.blue,x-s*.08,1.36,z+.95)}
  function pExt(g,s,z){const x=s*(WALLX-.12);M(g,cyl(.11,.11,.5,12),P.coral,x,.85,z);M(g,sph(.11,12),P.coral,x,1.1,z);M(g,cyl(.03,.05,.12,8),P.dark,x,1.24,z)}
  function pGurney(g,s,z){const x=s*(WALLX-.62);M(g,rbox(.9,.06,2.05,.03,1),chrome,x,.5,z);M(g,rbox(.84,.17,1.98,.08),P.white,x,.64,z);M(g,rbox(.8,.14,1.5,.07),P.sheet,x,.78,z+.2);
    M(g,sph(.2,12),P.sheet,x,.92,z-.78,{s:[1.4,.55,1.05]});M(g,rbox(.76,.2,1.1,.09),P.blue,x,.9,z+.35);M(g,sph(.13,12),mat(0xf2c9a6,.6),x,.96,z-.74);
    [-.46,.46].forEach(dx=>M(g,rbox(.03,.18,1.4,.012,1),chrome,x+dx,.98,z+.05));M(g,box(.06,.5,.06),chrome,x,.28,z-.6);M(g,box(.06,.5,.06),chrome,x,.28,z+.6);
    [-.36,.36].forEach(dx=>[-.8,.8].forEach(dz=>{M(g,cyl(.035,.035,.28,8),chrome,x+dx,.26,z+dz);wheel(g,x+dx,.09,z+dz,.07)}));
    const px=x+s*.0;M(g,cyl(.022,.022,1.5,8),chrome,px+.55*s,1.0,z-.95);M(g,box(.38,.03,.03),chrome,px+.55*s,1.75,z-.95);M(g,rbox(.14,.26,.08,.04),P.glass,px+.45*s,1.62,z-.95);M(g,rbox(.14,.26,.08,.04),P.gold,px+.65*s,1.62,z-.95)}
  function pLinen(g,s,z){const x=s*(WALLX-.5);M(g,rbox(.78,.06,.98,.02,1),chrome,x,.28,z);M(g,rbox(.78,.05,.98,.02,1),chrome,x,.82,z);M(g,rbox(.78,.05,.98,.02,1),chrome,x,1.32,z);
    [-.37,.37].forEach(dx=>[-.47,.47].forEach(dz=>{M(g,cyl(.016,.016,1.34,6),chrome,x+dx,.7,z+dz);wheel(g,x+dx,.08,z+dz,.065)}));
    [[.37,.28],[.82,.35],[1.32,.3]].forEach(([y,h],i)=>M(g,rbox(.62,h*.9,.8,.05),i==1?P.sheet:P.white,x,y+h*.45,z));M(g,rbox(.62,.1,.8,.03),P.blue,x,.55,z)}
  function pSign(g,s,z){const x=s*(WALLX-.5);M(g,rbox(.34,.6,.04,.01,1),P.gold,x,.32,z,{r:[0,0,0]});M(g,rbox(.34,.04,.3,.01,1),P.gold,x,.02+.04,z,{nc:true});M(g,sgeo(0,3,.3,.15),signM,x,.42,z+.03,{nc:true})}
  function pSprinkler(g){for(let z=-3;z>-PER;z-=6){M(g,cyl(.05,.05,.03,8),P.trim,-1.2,CEIL-.06,z-1.7,{nc:true});M(g,cyl(.05,.05,.03,8),P.trim,1.2,CEIL-.06,z-1.7,{nc:true})}}
  let endM=null;{const m=addM(0xfff1d6,.4);m.fog=false;endM=new THREE.Mesh(plane(14,8),m);endM.position.set(0,2.8,-102);endM.visible=false;endM.renderOrder=-1;scene.add(endM);endM.material.color.set(0xff6a78);endM.material.opacity=.55}
  /* ---- end of hall: crash cart, defibrillator and a VF monitor, self-lit (no fog) so the vanishing point reads as a code in progress ---- */
  const endG=new THREE.Group();endG.visible=false;scene.add(endG);
  {const mon=ctex(256,160,(x,w,h)=>{x.fillStyle='#04121a';x.fillRect(0,0,w,h);x.strokeStyle='#38ff8c';x.lineWidth=3;x.beginPath();x.moveTo(6,70);for(let i=6;i<170;i+=6)x.lineTo(i,70+Math.sin(i*.9)*(24+((i*7)%11)));x.stroke();
      x.fillStyle='#ff2a3d';x.fillRect(184,10,64,32);x.fillStyle='#fff';x.font='bold 24px sans-serif';x.fillText('VF',198,35);x.font='bold 30px sans-serif';x.fillStyle='#4fc3ff';x.fillText('88',186,84);x.fillStyle='#ff4d61';x.fillText('76/42',176,124);
      x.fillStyle='#ff2a3d';x.fillRect(8,128,150,24);x.fillStyle='#fff';x.font='bold 15px sans-serif';x.fillText('CARDIAC ARREST',14,146)});
    const cartT=ctex(128,160,(x,w,h)=>{x.fillStyle='#b8202f';x.fillRect(0,0,w,h);for(let i=0;i<5;i++){x.fillStyle='#8f1624';x.fillRect(8,10+i*30,112,24);x.fillStyle='#e8d7d9';x.fillRect(42,18+i*30,44,6)}});
    const dfT=ctex(128,96,(x,w,h)=>{x.fillStyle='#d8dde2';x.fillRect(0,0,w,h);x.fillStyle='#0a1a2a';x.fillRect(14,12,70,48);x.fillStyle='#4fc3ff';x.font='bold 22px sans-serif';x.fillText('200J',22,46);x.fillStyle='#ff8a1e';x.beginPath();x.arc(104,34,12,0,7);x.fill();x.fillStyle='#ffc247';x.fillRect(14,70,100,14)});
    const eb=(m,w,h,px,py,pz)=>{const q=new THREE.Mesh(plane(w,h),m);q.position.set(px,py,pz);endG.add(q)};
    const bm=o=>basic(Object.assign({fog:false,toneMapped:false},o));
    eb(bm({map:mon}),5.6,3.5,2.4,3.5,-101);eb(bm({color:0x0b121a}),6,3.9,2.4,3.5,-101.05);
    eb(bm({map:cartT}),3,3.7,-3.2,1.85,-100.9);eb(bm({map:dfT}),2.4,1.8,-.2,1.3,-100.9);eb(bm({color:0x2a3646}),4.6,.5,.3,.25,-100.95);
    const gl=new THREE.Mesh(plane(16,9),basic({map:GLOW,color:0xff2a3d,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false}));gl.position.set(0,3,-100.7);endG.add(gl)}
  const W={};
  function buildHall(){const g=new THREE.Group();scene.add(g);const src=new THREE.Group();
    screenM=basic({map:ecgTex,toneMapped:false});posterM=[0,1,2].map(i=>mat(0xffffff,.8,0,{map:null}));posterM=[0,1,2].map(i=>basic({map:poster(i),color:0xdddddd}));
    for(const s of [-1,1]){M(src,box(.2,CEIL,PER),wallM,s*(WALLX+.1),CEIL/2,-PER/2);M(src,box(.03,1.15,PER),wardM.soft,s*(WALLX-.012),.7,-PER/2);M(src,box(.06,.14,PER),wardM.main,s*(WALLX-.03),.08,-PER/2);
      M(src,box(.09,.14,PER),wardM.main,s*(WALLX-.05),1.34,-PER/2);M(src,cyl(.035,.035,PER,8),P.wood,s*(WALLX-.13),1.22,-PER/2,{r:[Math.PI/2,0,0]});M(src,box(.05,.1,PER),accentM,s*(WALLX-.03),3.35,-PER/2,{nc:true});M(src,box(.05,.05,PER),stripM,s*(WALLX-.03),.32,-PER/2,{nc:true});
      M(src,box(.34,.5,.34),P.white,s*(WALLX-.1),CEIL/2+1.9,-.3);M(src,rbox(.26,CEIL,.5,.06,1),P.white,s*(WALLX-.02),CEIL/2,-.3);M(src,rbox(.26,CEIL,.5,.06,1),P.white,s*(WALLX-.02),CEIL/2,-12.3)}
    // left wall, one period
    pDoor(src,-1,-2.6);pBed(src,-1,-6);pIV(src,-(WALLX-.4),-7.7);pWallBits(src,-1,-5.8,0);pCart(src,-1,-9.8,P.coral);pDoor(src,-1,-14.6);pBench(src,-1,-18);pWallBits(src,-1,-18,2);pPlant(src,-1,-21);pExt(src,-1,-22.6);
    // right wall
    pDesk(src,1,-3.6);pPlant(src,1,-6.4);pDoor(src,1,-9);pChair(src,1,-12);pWallBits(src,1,-11.9,1);pMonitor(src,1,-13.9);pCart(src,1,-16.4,P.blue);pDoor(src,1,-19.8);pIV(src,WALLX-.4,-22.3);
    // daylight windows (high on both walls) and the warm patches they throw onto the floor
    const sky=basic({color:0xbfe6ff,toneMapped:false}),patch=basic({color:0xfff1cf,transparent:true,opacity:.2,depthWrite:false});
    for(const [sd,z] of [[-1,-11.9],[1,-5.8],[1,-18]]){const x=sd*(WALLX-.03);M(src,box(.06,1.3,2.0),P.white,x,3.1,z,{nc:true});M(src,box(.02,1.14,1.84),sky,x-sd*.04,3.1,z,{nc:true});M(src,box(.04,1.16,.06),P.white,x-sd*.06,3.1,z,{nc:true});M(src,box(.04,.06,1.86),P.white,x-sd*.06,3.1,z,{nc:true});
      if(sd>0)M(src,plane(2.6,1.7),patch,sd*(HALF-1.0),.02,z-1.2,{r:[-Math.PI/2,0,.5],nc:true})}
    // ceiling grid + fixtures
    M(src,box(WALLX*2,.1,PER),P.ceil,0,CEIL+.05,-PER/2,{nc:true});for(let z=-3;z>-PER;z-=6){M(src,rbox(2.4,.06,1.1,.03,1),P.lamp,0,CEIL-.02,z,{nc:true});M(src,box(WALLX*2,.14,.16),P.white,0,CEIL-.06,z-3,{nc:true})}
    // linear ceiling light strips in housings (emissive, tone-map exempt so they read as hot white), ceiling vents, door-frame reader lights
    for(let z=-1;z>-PER;z-=6)for(const sx of [-2.35,2.35]){M(src,rbox(.62,.07,3.6,.03,1),P.white,sx,CEIL-.03,z-1.4,{nc:true});M(src,box(.36,.02,3.3),stripM,sx,CEIL-.075,z-1.4,{nc:true})}
    for(let z=-4;z>-PER;z-=6)M(src,box(1.1,.02,.34),P.trim,0,CEIL-.07,z-3.2,{nc:true});
    // hanging blade signs (perpendicular to the walls, face the runner) + wall signs
    [[-1,-8.4,0],[1,-15.4,1],[-1,-21.4,2],[1,-2.2,3]].forEach(([sd,z,c])=>{const x=sd*(WALLX-.85);sign(src,c,0,.9,.45,x,4.7,z,0);M(src,box(.94,.04,.03),signBack,x,4.7+.24,z-.01,{nc:true});[-.4,.4].forEach(d=>M(src,cyl(.012,.012,.3,5),chrome,x+d,CEIL-.2,z-.01,{nc:true}))});
    [[-1,-11.6,2,2],[1,-14.2,3,2],[-1,-20,0,3],[1,-4.0,2,3],[-1,-19.3,3,3]].forEach(([sd,z,c,r],i)=>sign(src,c,r,.62,.31,sd*(WALLX-.045),i&1?2.8:1.9,z,-sd*Math.PI/2));
    bake(src,g,false);
    // planar-mirror fake (lv0-1): the baked chunks again, flipped under the floor; the semi-transparent glossy floor shows them as reflections
    const mir=new THREE.Group();mir.scale.y=-1;mir.visible=false;scene.add(mir);g.children.forEach(c=>{if(c.isMesh){const m=new THREE.Mesh(c.geometry,c.material);m.position.copy(c.position);mir.add(m)}});
    // extra props + glow (own groups so quality levels can hide them: props lv<=1, glow lv<=2)
    const ex=new THREE.Group(),gl=new THREE.Group(),gx=new THREE.Group(),sg=new THREE.Group();g.add(ex,gl);
    pGurney(gx,-1,-12.4);pLinen(gx,1,-17.7);pSign(gx,-1,-16.4);pSprinkler(gx);bake(gx,ex,false);
    // glow: floor light pools under the centre lamps, halo under each strip, soft wall wash, red exit-door glow
    const pool=addM(0xbcd8f5,.085),halo=addM(0xdff0ff,.2),wash=addM(0x9fe8e0,.12);
    for(let z=-3;z>-PER;z-=6){M(sg,plane(5.6,7.5),pool,0,.03,z-.3,{r:[-Math.PI/2,0,0],nc:true})}
    for(let z=-1;z>-PER;z-=6)for(const sd of [-2.35,2.35]){M(sg,plane(1.5,4.8),halo,sd,CEIL-.12,z-1.4,{r:[Math.PI/2,0,0],nc:true});M(sg,plane(2.2,6),pool,sd,.035,z-1.4,{r:[-Math.PI/2,0,0],nc:true})}
    for(const sd of [-1,1])for(let z=-2;z>-PER;z-=6)M(sg,plane(3.4,1.5),wash,sd*(WALLX-.06),3.3,z-1,{r:[0,-sd*Math.PI/2,0],nc:true});
    bake(sg,gl,false);
    // volumetric-feeling light cones under each ceiling strip + a faint haze band (lv0-1)
    const vol=new THREE.Group();g.add(vol);{const vg=new THREE.Group();
      const vt=ctex(4,64,(x,w,h)=>{const q=x.createLinearGradient(0,h,0,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.55,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=q;x.fillRect(0,0,w,h)});
      const cm=basic({map:vt,color:0x9fc8ff,transparent:true,opacity:.045,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
      for(let z=-1;z>-PER;z-=6)for(const sd of [-2.35,2.35]){const cc=new THREE.Mesh(trk(new THREE.CylinderGeometry(.3,1.5,CEIL-.2,10,1,true)),cm);cc.position.set(sd,(CEIL-.2)/2+.05,z-1.4);vg.add(cc)}
      bake(vg,vol,false)}
    return {g,ex,gl,vol,mir,period:PER,floor:FLOOR.hall,rough:.3,bg:0x22374c,fog:[14,70],hemi:[0x7d9cc6,0x182837,.42],sun:[0xe6eeff,1.5],back:[0x2fe0cf,1.4],exp:.85,env:.3,dash:0xffffff,dashOp:.6}}
  /* ============================== INSIDE THE BODY ============================== */
  function buildBody(){const g=new THREE.Group();scene.add(g);const deco=G3(g);
    const vTex=ctex(512,512,(x,w,h)=>{x.fillStyle='#8e2036';x.fillRect(0,0,w,h);for(let i=0;i<90;i++){const px=rnd()*w,py=rnd()*h,r=20+rnd()*50;for(const dx of [0,-w,w])for(const dy of [0,-h,h]){const q=x.createRadialGradient(px+dx,py+dy,1,px+dx,py+dy,r);q.addColorStop(0,i%3?'rgba(214,80,96,.5)':'rgba(70,6,26,.55)');q.addColorStop(1,'rgba(142,32,54,0)');x.fillStyle=q;x.fillRect(px+dx-r,py+dy-r,r*2,r*2)}}},[5,2]);
    const wallM=trk(new THREE.MeshStandardMaterial({map:vTex,side:THREE.BackSide,roughness:.42,envMapIntensity:.3,emissive:0x3a0612,emissiveIntensity:.5}));
    const tg=trk(new THREE.CylinderGeometry(6.4,6.4,PER,48,64,true));tg.rotateX(Math.PI/2);{const p=tg.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),a=Math.atan2(Y,X),u=Z/PER*Math.PI*2;
        const k=1-.075*Math.pow(.5+.5*Math.cos(u*4),4)+.035*Math.sin(a*7+u*2)+.025*Math.sin(a*13-u*3);p.setXY(i,X*k,Y*k)}tg.computeVertexNormals()}
    for(let i=0;i<NC;i++){const t=new THREE.Mesh(tg,wallM);t.position.set(0,2.6,16-i*PER-PER/2);deco.add(t)}
    const src=new THREE.Group();const plat=mat(0xf2b8a0,.5),tissue=mat(0xb83a55,.4),nodeM=mat(0xe8788a,.35,0,{emissive:0x5a1020,emissiveIntensity:.5});
    for(let i=0;i<26;i++){const s=i%2?1:-1,z=-rnd()*PER,x=s*(4.75+rnd()*.5),y=.1+rnd()*.35;M(src,sph(.45,14),i%4?tissue:nodeM,x,y,z,{s:[.8+rnd(),.7+rnd()*.8,.8+rnd()]})}
    for(let i=0;i<14;i++){const s=i%2?1:-1,z=-rnd()*PER,x=s*(4.2+rnd()*1.2),y=1+rnd()*4;for(let j=0;j<4;j++)M(src,sph(.13,8),plat,x+rnd()*.3,y+rnd()*.3,z+rnd()*.3,{s:[1,.6,1]})}
    for(const s of [-1,1])M(src,cyl(.2,.2,PER,10),tissue,s*(WALLX+.1),.06,-PER/2,{r:[Math.PI/2,0,0]});
    bake(src,deco,false);
    const pts=[];for(let i=0;i<=14;i++){const t=i/14;pts.push(new THREE.Vector2(Math.max(.001,t*.46),-(.05+.1*Math.sin(Math.min(1,t*1.15)*Math.PI/2)**4)*(t>.93?Math.sqrt(Math.max(0,(1-t)/.07)):1)))}for(let i=14;i>=0;i--)pts.push(new THREE.Vector2(pts[i].x,-pts[i].y));
    const rbc=new THREE.InstancedMesh(trk(new THREE.LatheGeometry(pts,28)),mat(0xd2303f,.35,0,{emissive:0x5c0712,emissiveIntensity:.5}),40);rbc.frustumCulled=false;g.add(rbc);
    const cells=[];for(let i=0;i<40;i++){const s=i%2?1:-1;cells.push({x:s*(3.9+rnd()*1.6),y:1+rnd()*4.4,z:rnd()*90,sp:.3+rnd(),rx:rnd()*6,ry:rnd()*6,s:.6+rnd()*.7})}
    return {g,deco,period:PER,rbc,cells,floor:FLOOR.body,rough:.62,bg:0x4a0a1c,fog:[18,66],hemi:[0xffd9de,0x35050f,.55],sun:[0xffe3d6,1.5],back:[0xff9bb0,1.3],exp:.88,env:.3,dash:0xffc4cc,dashOp:.45}}
  /* ============================== AMBULANCE CITY RUN ============================== */
  function winTex(base,lit){return ctex(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle='#e9eef5';x.fillRect(i*64+12,j*64+10,40,46);x.fillStyle=rnd()<lit?'#ffd98a':'#4d6f93';x.fillRect(i*64+16,j*64+14,32,38);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(i*64+18,j*64+16,10,34);x.fillStyle='#e9eef5';x.fillRect(i*64+16,j*64+32,32,3)}},[1,1])}
  function buildCity(){const g=new THREE.Group();scene.add(g);const deco=G3(g);
    const sky=new THREE.Mesh(sph(260,24),basic({side:THREE.BackSide,depthWrite:false,fog:false,map:ctex(16,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2a5aa8');q.addColorStop(.38,'#6aa6e0');q.addColorStop(.47,'#ffd9a0');q.addColorStop(.53,'#f6b48a');q.addColorStop(1,'#8a8fa8');x.fillStyle=q;x.fillRect(0,0,w,h)})}));g.add(sky);
    const skyline=ctex(1024,256,(x,w,h)=>{let px=0;while(px<w){const bw=34+rnd()*64,bh=60+rnd()*150;x.fillStyle=rnd()<.5?'#8b93bb':'#9ea3c4';x.fillRect(px,h-bh,bw,bh);x.fillStyle='rgba(255,231,180,.7)';for(let wy=h-bh+10;wy<h-8;wy+=16)for(let wx=px+7;wx<px+bw-8;wx+=13)if(rnd()<.25)x.fillRect(wx,wy,5,7);px+=bw+3}});
    const sl=new THREE.Mesh(plane(240,60),basic({map:skyline,transparent:true,fog:false,depthWrite:false}));sl.position.set(0,17,-170);g.add(sl);
    const src=new THREE.Group();
    const side=mat(0xc2bcb2,.85),curb=mat(0xe4e0d8,.7),roof=mat(0x59627a,.7),trunk=mat(0x7a5236,.8),leaf=mat(0x4f9a57,.75),leaf2=mat(0x77b255,.75),pole=mat(0x2f3b4f,.5,.4),tyre=mat(0x1c212c,.7),win=mat(0x9fc9ee,.1,.3);
    for(const s of [-1,1]){M(src,box(3.2,.18,PER),side,s*(WALLX+1.6),.09,-PER/2);M(src,box(.22,.24,PER),curb,s*(WALLX+.1),.12,-PER/2)}
    const cols=[['#c65f4a',0xffc247],['#3f7f8c',0xff4d61],['#d9a35c',0x2979ea],['#6d6aa8',0x3ee59a],['#b9605f',0x087e8b],['#58789c',0xffc247]];
    const texs=cols.map(c=>winTex(c[0],.25));
    [-1,1].forEach(s=>{let z=0,i=s>0?3:0;while(z>-PER+1){const len=6,h=4.5+((i*7)%4)*1.7,k=i%cols.length;const x=s*(WALLX+3.2+2);
        const t=texs[k].clone();t.needsUpdate=true;t.repeat.set(2,Math.max(1,Math.round((h-2)/2.1)));trk(t);const bm=trk(new THREE.MeshStandardMaterial({map:t,roughness:.75}));
        M(src,box(3.8,h-2,len-.35),bm,x,2+(h-2)/2,z-len/2);const base=mat(C(cols[k][0]).multiplyScalar(.75).getHex(),.75);M(src,box(3.9,2,len-.3),base,x,1,z-len/2);M(src,rbox(4.1,.3,len-.15,.08,1),roof,x,h+.1,z-len/2);
        M(src,box(.08,1.4,len*.56),win,x-s*1.99,.85,z-len*.42);M(src,box(.1,1.8,.9),P.dark,x-s*1.97,.9,z-len*.84);
        for(let a=0;a<6;a++)M(src,box(.9,.1,len*.1),a%2?P.white:mat(cols[k][1],.7),x-s*2.3,1.85,z-len*.42+(a-2.5)*len*.1,{r:[0,0,s*.28]});z-=len;i++}});
    const tree=(x,z)=>{M(src,cyl(.1,.14,1.5,8),trunk,x,.9,z);M(src,sph(.62,14),leaf,x,2.05,z);M(src,sph(.46,12),leaf2,x+.3,2.4,z+.2);M(src,sph(.4,12),leaf,x-.35,2.35,z-.15);M(src,box(.8,.06,.8),P.dark,x,.2,z)};
    const lamp=(s,z)=>{const x=s*(WALLX+.45);M(src,cyl(.06,.09,4.2,8),pole,x,2.2,z);M(src,box(1,.09,.09),pole,x-s*.45,4.3,z);M(src,rbox(.44,.14,.3,.06,1),pole,x-s*.9,4.25,z);M(src,box(.3,.03,.2),glowM(0xfff1c4,1),x-s*.9,4.16,z)};
    const car=(s,z,m)=>{const x=s*(WALLX+1.35);M(src,rbox(1.1,.5,2.1,.18),m,x,.62,z);M(src,rbox(1,.46,1.1,.2),m,x,1.02,z+.1);M(src,rbox(1.03,.28,.9,.1,2),win,x,1.06,z+.1);[-.5,.5].forEach(dx=>[-.7,.7].forEach(dz=>M(src,cyl(.24,.24,.18,14),tyre,x+dx,.42,z+dz,{r:[0,0,Math.PI/2]})))};
    const light=(s,z)=>{const x=s*(WALLX+.5);M(src,cyl(.07,.09,3.4,8),pole,x,1.8,z);M(src,rbox(.36,.95,.3,.08),pole,x,3.7,z);[0xff4d61,0xffc247,0x3ee59a].forEach((c,i)=>M(src,sph(.1,10),glowM(c,i===2?1.1:.15),x,3.98-i*.28,z+.14))};
    const hydrant=(s,z)=>{const x=s*(WALLX+.55);M(src,cyl(.14,.17,.55,10),P.coral,x,.45,z);M(src,sph(.15,10),P.coral,x,.74,z);M(src,cyl(.06,.06,.4,8),P.gold,x,.52,z,{r:[0,0,Math.PI/2]})};
    tree(-(WALLX+.9),-3);lamp(-1,-6);car(-1,-9.5,P.blue);tree(-(WALLX+.9),-14);hydrant(-1,-17);lamp(-1,-18);pBench(src,-1.0,-21);
    light(1,-2);hydrant(1,-4.5);tree(WALLX+.9,-8);lamp(1,-12);car(1,-15.5,P.gold);tree(WALLX+.9,-20);lamp(1,-23);
    for(let z=-.8;z>-1.6;z-=.5)for(let x=-3;x<=3;x+=1)M(src,box(.55,.006,.42),curb,x,.004,z*1.1,{nc:true});
    bake(src,deco,false);
    return {g,deco,period:PER,floor:FLOOR.city,rough:.75,bg:0xd9c3ba,fog:[34,125],hemi:[0xcfe2ff,0x5c5048,.65],sun:[0xffcc8a,2.2],back:[0xff9c5a,1.0],exp:.95,env:.35,dash:0xffffff,dashOp:.9}}
  /* ============================== HEROES (back of the hero faces the chase camera, face toward -z) ============================== */
  const playerG=new THREE.Group();scene.add(playerG);let PLY=null,PLY_KEY=null;let NURSE=null;runNurseLoad().then(n=>{if(!n)return;NURSE=n;try{if(PLY&&PLY.kind==='nurse'&&worldKey==='hall')buildHero(worldKey,runSkin(),runAccessory());for(const k in previews)delete previews[k];if($('#runstage')&&(!RUN||RUN.over))runMenuArt()}catch(e){console.warn('nurse model refresh failed',e)}});
  const hx=h=>parseInt(h.slice(1),16);
  function eyes(g,x,y,z,r,iris){[-1,1].forEach(k=>{const e=G3(g,k*x,y,z);e.userData.eye=1;M(e,sph(r,18),toy(0xffffff,.25,0xffffff,0),0,0,0,{s:[.9,1.15,.5],nc:true});
    M(e,sph(r*.6,14),toy(iris,.2,0xffffff,0),-k*r*.08,-r*.05,-r*.34,{s:[1,1.1,.45],nc:true});M(e,sph(r*.33,10),basic({color:0x10121c}),-k*r*.08,-r*.05,-r*.55,{s:[1,1.1,.4],nc:true});M(e,sph(r*.15,8),basic({color:0xffffff}),r*.14,r*.22,-r*.68,{nc:true})})}
  function sneaker(an,white,accent){M(an,rbox(.185,.05,.35,.025),white,0,-.098,-.06,{line:true});M(an,box(.188,.014,.3),accent,0,-.085,-.06);[-.17,-.1,-.03,.04].forEach(z=>M(an,box(.13,.012,.028),toy(0x3a465c,.8),0,-.122,z));M(an,rbox(.175,.13,.3,.065),white,0,-.02,-.04,{line:true});M(an,sph(.085,12),white,0,-.035,-.17,{s:[1,.75,1.1]});
    M(an,box(.05,.1,.02),accent,0,0,.115);M(an,box(.178,.025,.16),accent,0,-.035,-.02)}
  function rig(root){const shadow=new THREE.Mesh(plane(1.7,1.5),basic({map:SHADOW,transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.016;root.add(shadow);const body=G3(root);return{shadow,body}}
  function buildNurse(skin,acc){const {shadow,body}=rig(playerG);const look=runLook(),toneHex=RUN_TONES.find(x=>x[0]===look.tone)[1],wide=look.build==='broad'?1.14:look.build==='slim'?.9:1;
    const hi=lvl<2,top=toy(hx(skin.top),.7,0xcfe8ff,.55),pants=toy(hx(skin.dark),.72,0xcfe8ff,.5),trim=toy(hx(skin.accent),.5,0xffffff,.45),flesh=toy(toneHex,.6,0xffd2bd,.22),lip=toy(C(toneHex).lerp(C(0xb03a48),.6).getHex(),.5),hair=toy(hx(skin.hair),.42,0xffcf9e,.45),white=toy(0xfafcff,.3),dark=toy(0x232b3d,.35),tie=toy(0xff4d61,.4);
    const hips=G3(body,0,1.03,0);
    M(hips,lathe('pelvis',[[.001,-.2],[.17,-.17],[.245,-.04],[.24,.09],[.22,.14]]),pants,0,0,0,{s:[wide,1,.76*wide],line:true});
    M(hips,tor(.225,.022),white,0,.11,0,{r:[Math.PI/2,0,0],s:[1,.76,1]});
    [-.1,.1].forEach(x=>M(hips,rbox(.12,.12,.03,.012,1),pants,x,-.02,.178,{line:true}));
    const torso=G3(hips,0,.1,0);
    M(torso,lathe('scrubtop',[[.262,-.04],[.25,.03],[.228,.14],[.245,.3],[.285,.44],[.295,.53],[.255,.62],[.16,.675],[.085,.695],[.001,.7]],32),top,0,0,0,{s:[1.04*wide,1,.72*wide],line:true});
    M(torso,tor(.258,.014),trim,0,-.02,0,{r:[Math.PI/2,0,0],s:[1.04,.72,1]});
    M(torso,tor(.105,.022),trim,0,.675,0,{r:[Math.PI/2+.1,0,0],s:[1,.85,1]});
    M(torso,geo('vneck',()=>new THREE.ConeGeometry(.08,.17,3)),flesh,0,.56,-.2,{r:[Math.PI+.18,0,0],s:[1,1,.2]});
    const patch=ctex(256,160,(x)=>{x.clearRect(0,0,256,160);x.strokeStyle='#fff';x.lineWidth=15;x.lineJoin=x.lineCap='round';x.beginPath();x.moveTo(14,88);[[76,88],[104,34],[140,132],[168,60],[184,88],[242,88]].forEach(p=>x.lineTo(p[0],p[1]));x.stroke()});
    M(torso,plane(.3,.19),basic({map:patch,transparent:true,opacity:.92,toneMapped:false}),0,.4,.214,{nc:true});
    M(hips,rbox(.11,.17,.05,.02,1),dark,.2,.0,.2,{line:true});M(hips,box(.07,.1,.006),glowM(0x7fe3ff,.6),.2,.01,.228,{nc:true});M(hips,tor(.255,.012),dark,0,.1,0,{r:[Math.PI/2,0,0],s:[1,.78,1]});
    M(torso,tor(.2,.01,Math.PI,18),tie,0,.62,.04,{r:[Math.PI/2-.3,0,Math.PI]});M(torso,rbox(.09,.12,.015,.008,1),white,.06,.46,.215,{nc:true});
    M(torso,rbox(.1,.13,.02,.008,1),white,-.13,.34,-.19);M(torso,box(.07,.03,.005),tie,-.13,.37,-.203);
    M(torso,cyl(.075,.09,.2,16),flesh,0,.76,0);
    const head=G3(torso,0,.99,0);head.scale.set(.684,.52,.684);   /* realistic proportions ~6.5 heads; body group narrowed (.76) in pose */
    M(head,sph(.31,32),flesh,0,0,0,{s:[.97,1,.95],line:true});M(head,sph(.2,22),flesh,0,-.13,-.07,{s:[1.02,.78,1]});
    [-1,1].forEach(k=>{M(head,sph(.07,12),flesh,k*.3,-.04,.01,{s:[.55,1,.8],line:true});M(head,sph(.016,8),toy(0xffc247,.2),k*.315,-.11,0);
      M(head,tor(.065,.013,Math.PI*.7,12),hair,k*.115,.075,-.29,{r:[0,0,Math.PI*.15-k*.05],nc:true});M(head,sph(.045,10),toy(0xf09085,.8),k*.18,-.1,-.235,{s:[1,.6,.3],nc:true})});
    eyes(head,.112,-.005,-.275,.072,0x6b4226);
    M(head,sph(.033,10),flesh,0,-.075,-.305);M(head,tor(.058,.014,Math.PI*.8,14),lip,0,-.12,-.274,{r:[.2,0,Math.PI*1.1],nc:true});
    // hair: shell over crown and back, swept fringe, side locks
    M(head,geo('hairshell',()=>new THREE.SphereGeometry(.335,32,22,0,Math.PI*2,0,Math.PI*.64)),hair,0,.012,.018,{r:[.62,0,0],line:true});
    [[-.17,.205,-.2,.55],[-.03,.245,-.225,.3],[.12,.23,-.21,-.35],[.22,.17,-.17,-.65]].forEach(([x,y,z,r])=>M(head,sph(.11,16),hair,x,y,z,{s:[1.25,.52,.72],r:[0,0,r]}));
    [-1,1].forEach(k=>M(head,limb(.062,.018,.22),hair,k*.285,.08,-.08,{r:[.1,0,k*.08]}));
    const bun=G3(head,0,.12,.31);if(look.hair==='bun'){M(bun,tor(.1,.034),tie,0,.1,-.06,{r:[1.0,0,0]});M(bun,sph(.19,22),hair,0,.22,-.02,{line:true});for(let i=0;i<7;i++){const a=i*.9;M(bun,sph(.075,10),hair,Math.cos(a)*.15,.22+Math.sin(a)*.15,.02)}}
    else if(look.hair==='short'){M(head,sph(.2,20),hair,0,.17,.11,{s:[1.45,.95,1.05],line:true});M(head,sph(.16,16),hair,.07,.27,-.05,{s:[1.4,.6,1.1],r:[0,0,-.25]})}
    else{M(bun,tor(.075,.034),tie,0,0,0,{r:[.5,0,0]});
    const p1=G3(bun,0,-.02,.05);p1.rotation.x=-.65;M(p1,limb(.09,.13,.18),hair,0,0,0,{line:true});const p2=G3(p1,0,-.2,0);p2.rotation.x=.35;M(p2,limb(.125,.025,.3),hair,0,0,0,{line:true})}
    M(head,tor(.315,.028,Math.PI,32),trim,0,.03,.03,{r:[-.12,0,0]});
    const topC=hx(skin.top),pantC=hx(skin.dark),acC=hx(skin.accent);
    const arms=[-1,1].map(k=>{const L=skinLimb(torso,k*.32*wide,.55,0,-.31,[[0,.112,topC],[-.15,.094,topC],[-.15,.1,acC],[-.185,.098,acC],[-.185,.076,toneHex],[-.31,.062,toneHex],[-.38,.068,toneHex],[-.52,.048,toneHex],[-.55,.045,toneHex]],.07),sh=L.root,el=L.mid;
      M(el,sph(.072,14),flesh,0,-.29,-.008,{s:[.72,1.15,1],line:true});M(el,limb(.028,.022,.05),flesh,-k*.03,-.26,-.055,{r:[.5,0,0]});if(k<0)M(el,tor(.052,.018,Math.PI*2,16),dark,0,-.2,0,{r:[Math.PI/2,0,0]});return{sh,el}});
    const legs=[-1,1].map(k=>{const L=skinLimb(hips,k*.13*wide,-.07,0,-.41,[[0,.138,pantC],[-.2,.12,pantC],[-.41,.1,pantC],[-.52,.106,pantC],[-.74,.088,pantC],[-.74,.098,acC],[-.78,.097,acC],[-.78,.056,0xf5f8fc],[-.85,.052,0xf5f8fc]],.1),hp=L.root,kn=L.mid;
      const an=G3(kn,0,-.44,0);sneaker(an,white,trim);return{hp,kn,an}});
    if(acc.id==='stetho'){M(torso,tor(.15,.022,Math.PI*2,30),dark,0,.655,.01,{r:[Math.PI/2-.12,0,0],s:[1,.95,1]});M(torso,cyl(.016,.016,.36,8),dark,.11,.46,-.215,{r:[-.1,0,.12]});M(torso,cyl(.06,.06,.035,18),chrome,.135,.27,-.22,{r:[Math.PI/2,0,0]})}
    else if(acc.id==='glasses'){[-1,1].forEach(k=>M(head,tor(.083,.012,Math.PI*2,22),dark,k*.112,-.005,-.32));M(head,box(.06,.012,.012),dark,0,.01,-.325)}
    else if(acc.id==='badge'){M(torso,cyl(.055,.055,.02,20),mat(0xffc247,.25,.8),.15,.46,-.205,{r:[Math.PI/2,0,0]})}
    const lids=head.children.filter(o=>o.userData.eye);const ex=hi?nurseExtras({hips,torso,head,arms,legs,skin,wide,hair,toneHex}):null;
    const jl=[hips,torso,head,bun];arms.forEach(a=>jl.push(a.sh,a.el));legs.forEach(l=>jl.push(l.hp,l.kn,l.an));
    return {kind:'nurse',hi,badge:ex&&ex.badge,tails:ex&&ex.tails,jl,pv:new Float32Array(jl.length*3),pvOK:false,ls:0,body,hips,torso,head,bun,arms,legs,shadow,lids,hipY:1.03}}
  /* HI-detail nurse extras (RQ 0-1): back-view reads (yoke, seams, RN patch, tie bow), creases, side stripes, stethoscope, swinging ID badge, hair highlights. Built once. */
  const SCRUB_PROF=[[.03,.25],[.14,.228],[.3,.245],[.44,.285],[.53,.295],[.62,.255]];
  function nurseExtras(o){const {hips,torso,head,arms,legs,skin,wide,hair,toneHex}=o;const A=hx(skin.accent),dk=toy(C(hx(skin.top)).multiplyScalar(.6).getHex(),.8,0xffffff,.1),dkp=toy(C(hx(skin.dark)).multiplyScalar(.62).getHex(),.8,0xffffff,.1),ac=toy(A,.45,0xffffff,.45),white=toy(0xfafcff,.35),navy=toy(0x1d2a44,.4,0xcfe8ff,.5),hl=toy(C(hx(skin.hair)).lerp(C(0xffffff),.32).getHex(),.35,0xffe6c4,.6);
    const sx=1.04*wide,sz=.72*wide;
    // seams that follow the scrub-top profile: centre back + both side seams
    for(let i=0;i<SCRUB_PROF.length-1;i++){const a=SCRUB_PROF[i],b=SCRUB_PROF[i+1],dy=b[0]-a[0],dr=b[1]-a[1],ym=(a[0]+b[0])/2,rm=(a[1]+b[1])/2,lz=Math.hypot(dr*sz,dy),lx=Math.hypot(dr*sx,dy);
      M(torso,box(.014,lz+.01,.008),dk,0,ym,rm*sz+.004,{r:[Math.atan2(dr*sz,dy),0,0],nc:true});
      [-1,1].forEach(k=>M(torso,box(.008,lx+.01,.014),dk,k*(rm*sx+.003),ym,0,{r:[0,0,-Math.atan2(k*dr*sx,dy)],nc:true}))}
    M(torso,tor(.292,.013,Math.PI,26),ac,0,.47,0,{r:[Math.PI/2,0,0],s:[sx,sz,1],nc:true});         // back yoke accent
    M(torso,tor(.262,.008,Math.PI,26),dk,0,.2,0,{r:[Math.PI/2,0,0],s:[sx,sz,1],nc:true});            // fold seam
    // curved "RN" back patch
    const rn=ctex(256,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.95)';x.font='900 86px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('RN',w/2,h/2+4)});
    const pg=trk(new THREE.PlaneGeometry(.2,.1,8,1));const pp=pg.attributes.position;for(let i=0;i<pp.count;i++){const x=pp.getX(i);pp.setZ(i,-x*x/(2*.19))}
    M(torso,pg,basic({map:rn,transparent:true,toneMapped:false}),0,.585,.27*sz+.012,{nc:true,s:[.8,.8,1]});
    // drawstring bow + tails at the back of the waist
    const bow=G3(hips,0,.1,.215*wide*.76);[-1,1].forEach(k=>M(bow,sph(.04,10),ac,k*.045,0,0,{s:[1.2,.8,.6],r:[0,0,k*.3],nc:true}));M(bow,sph(.022,8),ac,0,0,.005,{nc:true});
    const tails=[-1,1].map(k=>{const g=G3(bow,k*.012,-.01,.005);M(g,box(.016,.12,.01),ac,0,-.06,0,{nc:true});return g});
    // back pockets with accent stitch
    [-.1,.1].forEach(x=>{M(hips,rbox(.12,.11,.012,.01,1),dkp,x,-.05,-.0+.215*wide*.76,{nc:true});M(hips,box(.12,.012,.014),ac,x,.0,.215*wide*.76+.004,{nc:true})});
    // fold creases: elbows and knees
    arms.forEach(a=>{[.035,-.035].forEach(y=>M(a.el,tor(.088-Math.abs(y)*.2,.007),dk,0,y,0,{r:[Math.PI/2,0,0],nc:true}))});
    legs.forEach((l,i)=>{const k=i?1:-1;[.04,-.02].forEach(y=>M(l.kn,tor(.098,.008),dkp,0,y,0,{r:[Math.PI/2,0,0],nc:true}));
      M(l.hp,box(.014,.34,.05),ac,k*.126,-.21,0,{nc:true});M(l.kn,box(.014,.3,.05),ac,k*.101,-.22,0,{nc:true})});
    // stethoscope: neck band, two tubes, chest piece (swings with the torso)
    M(torso,tor(.12,.014,Math.PI*1.35,22),navy,0,.745,.0,{r:[Math.PI/2-.35,0,Math.PI*.82],nc:true});
    [-1,1].forEach(k=>{M(torso,limb(.014,.012,.34),navy,k*.12,.57,-.12,{r:[.1,0,k*-.22],nc:true})});
    M(torso,tor(.07,.012,Math.PI*1.1,14),navy,.08,.35,-.205,{r:[0,0,Math.PI*.1],nc:true});
    M(torso,cyl(.052,.056,.03,18),chrome,.1,.3,-.215,{r:[Math.PI/2,0,0],nc:true});M(torso,cyl(.03,.03,.034,14),navy,.1,.3,-.222,{r:[Math.PI/2,0,0],nc:true});
    // ID badge on a clip at the hip (swings)
    const badge=G3(hips,-.215*wide,.12,.02);M(badge,box(.012,.07,.012),chrome,0,-.02,0,{nc:true});M(badge,rbox(.1,.14,.012,.008,1),white,0,-.12,.004,{line:true});M(badge,box(.1,.04,.014),ac,0,-.07,.006,{nc:true});M(badge,sph(.026,10),toy(toneHex,.6),0,-.13,.01,{s:[1,1,.3],nc:true});M(badge,box(.07,.012,.014),dark3(),0,-.175,.008,{nc:true});
    // hair highlights + gloss band so the head back is not one flat colour
    const head_=head;M(head_,sph(.13,16),hl,0,.2,.24,{s:[1.5,.35,.9],r:[.5,0,0],nc:true});M(head_,sph(.1,14),hl,-.12,.14,.27,{s:[1.2,.3,.8],r:[.4,0,.4],nc:true});
    return {badge,tails}}
  const dark3=()=>toy(0x3a465c,.6);
  function buildRBC(){const {shadow,body}=rig(playerG);
    const red=toy(0xe0333f,.34,0xff9d9d,.6),deep=toy(0xa81c33,.4),glove=toy(0xfafcff,.3),sole=toy(0xffc247,.4),o2=toy(0x4fc3ff,.15,0xffffff,.8);
    const hips=G3(body,0,.82,0),torso=G3(hips,0,.62,0);
    // biconcave disc standing upright: thick rim, dimple on both faces
    const pts=[];const R=.64;for(let i=0;i<=22;i++){const t=i/22;pts.push([Math.max(.001,t*R),-(.1+.17*Math.sin(Math.min(1,t/.72)*Math.PI/2)**3)*(t>.72?Math.sqrt(Math.max(0,1-((t-.72)/.28)**2)):1)])}for(let i=22;i>=0;i--)pts.push([pts[i][0],-pts[i][1]]);
    M(torso,lathe('herorbc',pts,48),red,0,0,0,{r:[Math.PI/2,0,0],line:true});
    M(torso,sph(.25,24),deep,0,0,.085,{s:[1,1,.12]});
    const head=G3(torso,0,0,0);eyes(head,.16,.1,-.27,.115,0x5a1a2a);
    M(head,tor(.12,.025,Math.PI,18),toy(0x5a0a18,.5),0,-.1,-.285,{r:[0,0,Math.PI],nc:true});[-1,1].forEach(k=>{M(head,sph(.07,12),toy(0xff8f9c,.7),k*.33,-.06,-.255,{s:[1,.6,.3]});M(head,tor(.09,.017,Math.PI*.65,12),deep,k*.17,.21,-.29,{r:[0,0,Math.PI*.17]})});
    const bun=G3(torso,0,0,0);const bubbles=[[.5,.62,.14,.16],[-.55,.5,.1,.12],[-.34,.76,.16,.085]].map(([x,y,z,r])=>{const b=G3(bun,x,y,z);M(b,sph(r,20),o2,0,0,0,{line:true});M(b,sph(r*.28,8),basic({color:0xffffff}),-r*.35,r*.4,r*.75,{nc:true});return b});
    const arms=[-1,1].map(k=>{const sh=G3(torso,k*.6,-.06,0);M(sh,limb(.085,.07,.2),red,0,0,0,{line:true});const el=G3(sh,0,-.21,0);M(el,limb(.07,.058,.18),red,0,0,0,{line:true});M(el,sph(.11,16),glove,0,-.26,0,{s:[.9,1,1],line:true});M(el,tor(.07,.022,Math.PI*2,16),glove,0,-.18,0,{r:[Math.PI/2,0,0]});return{sh,el}});
    const legs=[-1,1].map(k=>{const hp=G3(hips,k*.2,.04,0);M(hp,limb(.1,.082,.28),red,0,0,0,{line:true});const kn=G3(hp,0,-.3,0);M(kn,limb(.084,.07,.28),red,0,0,0,{line:true});const an=G3(kn,0,-.43,0);sneaker(an,glove,sole);an.scale.setScalar(1.15);return{hp,kn,an}});
    const lids=head.children.filter(o=>o.userData.eye);return {kind:'rbc',lids,body,hips,torso,head,bun,bubbles,arms,legs,shadow,hipY:.82}}
  function buildAmbulance(){const {shadow,body}=rig(playerG);shadow.scale.set(1.25,1.9,1);
    const white=toy(0xf4f7fb,.22,0xbfe0ff,.3),red=toy(0xe8374b,.3),blue=toy(0x1f63d6,.3),glass=toy(0x1b3a5c,.08,0x9fd8ff,.9),dark=toy(0x222a39,.5),gold=toy(0xffc247,.3),tyre=toy(0x151a24,.75),tail=trk(new THREE.MeshStandardMaterial({color:0xff2d3d,emissive:0xff2d3d,emissiveIntensity:.8})),amber=glowM(0xff9d2e,.7);
    const chassis=G3(body,0,0,0);
    M(chassis,rbox(1.62,1.18,1.75,.18,4),white,0,1.17,.3,{line:true});                      // patient module
    M(chassis,rbox(1.5,.9,.95,.24,4),white,0,1.0,-.92,{line:true});M(chassis,rbox(1.53,.36,.52,.12),glass,0,1.2,-1.19,{line:true});[-.5,.5].forEach(x=>{M(chassis,rbox(.24,.14,.06,.03),glowM(0xfff3c4,.8),x,.84,-1.39,{line:true});});
    M(chassis,rbox(.5,.16,.05,.03),dark,0,.82,-1.39);M(chassis,rbox(1.62,.16,.2,.07),chrome,0,.55,-1.46,{line:true});M(chassis,box(1.2,.08,.012),red,0,.99,-1.397);                       // cab + windscreen
    M(chassis,rbox(1.66,.2,2.75,.08),dark,0,.55,-.12,{line:true});
    [-1,1].forEach(s=>{M(chassis,box(.02,.17,1.5),red,s*.815,1.0,.3);M(chassis,box(.02,.07,1.5),blue,s*.815,.85,.3);M(chassis,rbox(.03,.34,.6,.012,1),glass,s*.815,1.4,.35);
      M(chassis,rbox(.1,.24,.13,.04),dark,s*.84,1.18,-1.0,{line:true})});
    // rear face (what the player sees): two doors, windows, star of life, chevrons, lights, step
    [-.38,.38].forEach(x=>{M(chassis,rbox(.72,1.02,.05,.06,2),white,x,1.17,1.19,{line:true});M(chassis,rbox(.46,.3,.03,.05,2),glass,x,1.43,1.22);M(chassis,box(.04,.14,.04),dark,x*.2,1.05,1.23)});
    const star=G3(chassis,-.38,1.02,1.225);[0,Math.PI/3,-Math.PI/3].forEach(a=>M(star,box(.075,.27,.012),blue,0,0,0,{r:[0,0,a]}));M(star,box(.018,.18,.008),white,0,0,.01);
    const heart=G3(chassis,.38,1.02,1.225);[-1,1].forEach(s=>M(heart,sph(.062,14),red,s*.048,.03,0,{s:[1,1,.18]}));M(heart,geo('hcone',()=>new THREE.ConeGeometry(.104,.13,20)),red,0,-.05,0,{r:[Math.PI,0,0],s:[1,1,.16]});
    for(let i=-4;i<=4;i++)M(chassis,box(.11,.2,.012),i%2?red:gold,i*.17,.72,1.222,{r:[0,0,i<0?-.55:.55]});
    [-.68,.68].forEach(x=>{M(chassis,rbox(.13,.3,.06,.03),tail,x,.74,1.21);M(chassis,rbox(.13,.1,.06,.025),amber,x,1.65,1.2);M(chassis,rbox(.13,.1,.06,.025),tail,x,1.78,1.18)});
    M(chassis,rbox(1.74,.17,.24,.07),chrome,0,.54,1.26,{line:true});
    const plate=ctex(128,56,x=>{x.fillStyle='#fff';x.fillRect(0,0,128,56);x.fillStyle='#13243d';x.font='900 38px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('RN·1',64,31)});
    M(chassis,plane(.32,.14),basic({map:plate}),0,.55,1.385,{nc:true});
    const lr=trk(new THREE.MeshStandardMaterial({color:0xff3b4d,emissive:0xff3b4d,emissiveIntensity:.9,roughness:.2})),lb=trk(new THREE.MeshStandardMaterial({color:0x2f86ff,emissive:0x2f86ff,emissiveIntensity:.9,roughness:.2}));
    M(chassis,rbox(1.26,.1,.34,.04),dark,0,1.81,.9);M(chassis,rbox(.5,.2,.28,.09),lr,-.34,1.93,.9,{line:true});M(chassis,rbox(.5,.2,.28,.09),lb,.34,1.93,.9,{line:true});M(chassis,rbox(.14,.14,.2,.05),white,0,1.91,.9);
    const wheels=[];[-1,1].forEach(s=>[-.9,.74].forEach(z=>{const w=G3(body,s*.77,.37,z);const spin=G3(w);M(spin,cyl(.37,.37,.27,26),tyre,0,0,0,{r:[0,0,Math.PI/2],line:true});M(spin,cyl(.21,.21,.29,20),chrome,0,0,0,{r:[0,0,Math.PI/2]});
      for(let i=0;i<3;i++)M(spin,box(.3,.06,.36),dark,0,0,0,{r:[i*Math.PI/3,0,0],s:[1,1,.94]});M(spin,cyl(.07,.07,.32,12),gold,0,0,0,{r:[0,0,Math.PI/2]});M(chassis,tor(.43,.055,Math.PI,24),dark,s*.8,.37,z,{r:[0,Math.PI/2,0]});wheels.push({w,spin,front:z<0})}));
    return {kind:'amb',body,chassis,wheels,lr,lb,shadow}}
  /* ---- real rigged nurse (NURSE set once ./nurse.glb has loaded; used at quality levels 0-2). Faces -z, feet on y=0, ~NH units tall. ---- */
  const NH=2.65,NSC=NH/1.9;                        /* glb: feet y=0, 1.9 tall */
  const NURSE_REF=0xf2c09a;                        /* RUN_TONES light = the texture's own skin colour (tint 1.0); darker tones multiply */
  const nurseUse=()=>!!NURSE&&lvl<=2;
  function buildModelNurse(skin,acc){
    const {shadow,body}=rig(playerG);const look=runLook(),tone=C(RUN_TONES.find(x=>x[0]===look.tone)[1]),ref=C(NURSE_REF);
    const wide=look.build==='broad'?1.1:look.build==='slim'?.92:1;const wrap=G3(body);wrap.rotation.y=Math.PI;wrap.scale.set(NSC*wide,NSC,NSC*wide);
    const model=NURSE.clone(NURSE.gltf.scene);wrap.add(model);
    const mats={},seen=new Map(),rim=C(0xbfe0ff);
    /* one texture holds everything: scrubs are found by hue in the shader (top above the hem, trousers below), skin likewise. The default skin keeps the scan's own blue. */
    const own=skin.id===RUN_SKINS[0].id,U={rimC:{value:rim},rimK:{value:.22},topC:{value:C(hx(skin.top))},legC:{value:C(hx(skin.dark))},recol:{value:own?0:1},toneK:{value:new THREE.Color(Math.min(1,tone.r/ref.r),Math.min(1,tone.g/ref.g),Math.min(1,tone.b/ref.b))}};
    model.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;o.castShadow=true;o.receiveShadow=false;
      let m=seen.get(o.material);if(!m){m=o.material.clone();m.envMapIntensity=.45;
        m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
          sh.vertexShader='varying float vBY;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvBY=position.y;');
          sh.fragmentShader='uniform vec3 rimC,topC,legC,toneK;uniform float rimK,recol;varying float vBY;\n'+sh.fragmentShader
            .replace('#include <map_fragment>','#include <map_fragment>\n{vec3 k=diffuseColor.rgb;float sc=smoothstep(1.12,1.4,k.b/max(k.r,.001))*step(k.g,k.b)*smoothstep(.06,.14,k.b);float sn=step(k.g*1.15,k.r)*step(k.b,k.g)*smoothstep(.1,.18,k.r)*(1.0-sc);diffuseColor.rgb=mix(k,(vBY>.915?topC:legC)*(dot(k,vec3(.2126,.7152,.0722))/.45),sc*recol);diffuseColor.rgb*=mix(vec3(1.0),toneK,sn);}')
            .replace('#include <opaque_fragment>','outgoingLight+=rimC*rimK*pow(1.0-saturate(dot(geometryNormal,geometryViewDir)),3.0);\n#include <opaque_fragment>')};
        m.customProgramCacheKey=()=>'nurse';m.emissive.setRGB(0,0,0);seen.set(o.material,m);mats[m.name]=m}o.material=m});
    /* accessories: built in bind-pose model space, then re-parented to a bone with attach() so they follow the animation (the scan already wears a stethoscope) */
    model.updateMatrixWorld(true);const head=model.getObjectByName('head'),chest=model.getObjectByName('chest'),dk=toy(0x232b3d,.35,0xffffff,.1);
    const extra=[],skels=new Set();model.traverse(o=>{if(o.isSkinnedMesh)skels.add(o.skeleton)});
    const add=(bone,o,x,y,z,rx,ry,rz)=>{extra.push(o);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;wrap.add(o);wrap.updateMatrixWorld(true);bone.attach(o)};
    if(acc.id==='glasses'&&head){[[-.012,.186],[.058,.164]].forEach(p=>add(head,new THREE.Mesh(new THREE.TorusGeometry(.026,.0042,8,22),dk),p[0],1.745,p[1],0,.32));add(head,new THREE.Mesh(new THREE.BoxGeometry(.022,.004,.004),dk),.023,1.752,.176,0,.32)}
    else if(acc.id==='badge'&&chest){add(chest,new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,.008,18),mat(0xffc247,.25,.8)),.1,1.24,.185,Math.PI/2)}
    const mixer=new THREE.AnimationMixer(model),act={};for(const n of['run','jump','slide']){const a=mixer.clipAction(NURSE.gltf.animations.find(c=>c.name===n));a.timeScale=0;a.clampWhenFinished=true;a.setLoop(n==='run'?THREE.LoopRepeat:THREE.LoopOnce,Infinity);a.play();a.setEffectiveWeight(n==='run'?1:0);act[n]=a}
    const dur={run:act.run.getClip().duration,jump:act.jump.getClip().duration,slide:act.slide.getClip().duration};
    return {kind:'nurse',model:true,hi:false,hit:0,flash:0,cur:'run',mixer,act,dur,mats,base:Object.fromEntries(Object.entries(mats).map(([k,m])=>[k,m.color.clone()])),extra,skels,wide,wrap,body,shadow,ls:0,hipY:1.03}}
  /* clips are scrubbed from game state (run phase from R.step, jump from vertical velocity, slide from its countdown) so animation always matches the game; mixer weights give the crossfades */
  const N_IDLE=.2,HITC=C(0xe0182d);                                  /* menu / reduced-motion: frozen run frame (fraction of the cycle) */
  function poseModel(R,dt,rm,idle,air,slide){
    const P=PLY,A=P.act,D=P.dur,want=(idle||rm)?'idle':air?'jump':slide?'slide':'run';
    if(want!==P.cur){const na=want==='idle'?A.run:A[want],oa=P.cur==='idle'?A.run:A[P.cur];P.cur=want;
      if(want==='idle'||dt<=0){for(const k in A)A[k].setEffectiveWeight(A[k]===na?1:0)}
      else{na.reset();na.setEffectiveWeight(1);na.timeScale=0;na.crossFadeFrom(oa,.12,false)}}
    if(want==='idle')A.run.time=D.run*N_IDLE;
    else if(want==='run')A.run.time=D.run*((((R.step||0)*1.3/6.2832)%1+1)%1);
    else if(want==='jump')A.jump.time=D.jump*(.06+.9*Math.max(0,Math.min(1,(9.5-(R.vy||0))/28/.68)));
    else A.slide.time=D.slide*(.08+.72*Math.max(0,Math.min(1,(.75-(R.slide||0))/.75)));
    P.mixer.update(dt>0&&!rm?dt:0);
    const w=P.wrap,hitF=(!rm&&!idle&&R.inv>1)?Math.min(1,(R.inv-1)/.3):0,sq=P.squash*P.squash*.2,t=R.t||0;
    w.rotation.x=-.32*hitF;w.rotation.z=hitF>0?Math.sin(t*50)*.09*hitF:0;w.position.y=-.05*hitF;
    w.scale.set(NSC*P.wide*(1+sq*.5),NSC*(1-sq),NSC*P.wide*(1+sq*.5));
    if(hitF!==P.flash){P.flash=hitF;for(const k in P.mats){const m=P.mats[k];m.color.copy(P.base[k]).lerp(HITC,hitF*.8);m.emissive.setRGB(hitF*.22,0,0)}}}
  function dropModel(){const P=PLY;if(!P||!P.model)return;P.mixer.stopAllAction();for(const k in P.mats)P.mats[k].dispose();for(const o of P.extra)o.geometry.dispose();P.skels.forEach(k=>k.dispose())}  /* textures and mesh geometry are shared with the loaded glb */
  function buildHero(th,skin,acc){const key=th+'|'+skin.id+'|'+acc.id+'|'+Object.values(runLook()).join()+'|'+(th==='hall'&&nurseUse()?'m':lvl<2);if(PLY_KEY===key)return;PLY_KEY=key;dropModel();playerG.clear();PLY=null;
    if(th!=='city'&&th!=='body'&&nurseUse()){try{PLY=buildModelNurse(skin,acc)}catch(e){console.warn('nurse model failed, procedural runner kept',e);NURSE=null;playerG.clear()}}
    if(!PLY)PLY=th==='city'?buildAmbulance():th==='body'?buildRBC():buildNurse(skin,acc);PLY.squash=0;PLY.wasAir=false;playerG.scale.setScalar(PLY.kind==='nurse'?(PLY.model?1:1.2):1)}
  /* ============================== GATES: one big lettered archway per lane ============================== */
  function signTex(sym,hex){return ctex(256,208,(x,w,h)=>{x.fillStyle='#fff';rr(x,2,2,252,204,44);x.fill();x.fillStyle=hex;rr(x,14,14,228,180,34);x.fill();x.fillStyle='rgba(255,255,255,.16)';rr(x,22,20,212,64,28);x.fill();
    x.strokeStyle='#fff';x.fillStyle='#fff';x.lineCap=x.lineJoin='round';
    if(sym==='✓'){x.lineWidth=34;x.beginPath();x.moveTo(66,108);x.lineTo(110,150);x.lineTo(192,64);x.stroke()}
    else if(sym==='✗'){x.lineWidth=34;x.beginPath();x.moveTo(78,60);x.lineTo(178,150);x.moveTo(178,60);x.lineTo(78,150);x.stroke()}
    else{x.font='900 170px Inter,Arial Black,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=12;x.strokeStyle='rgba(10,20,45,.45)';x.strokeText(sym,128,114);x.fillText(sym,128,114)}})}
  const gateG=new THREE.Group();scene.add(gateG);gateG.visible=false;
  const fieldTex=ctex(8,128,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,255,255,.05)');q.addColorStop(1,'rgba(255,255,255,.85)');x.fillStyle=q;x.fillRect(0,0,w,h)});
  const GL=[0,1,2].map(l=>{const a=G3(gateG,(l-1)*LANEW,0,0);const hex=RUN_LANE_HEX[l];
    const frame=trk(new THREE.MeshStandardMaterial({color:hex,roughness:.35,emissive:hex,emissiveIntensity:.28,fog:false}));
    [-.97,.97].forEach(x=>{M(a,rbox(.2,2.7,.3,.08),frame,x,1.35,0,{line:true});M(a,rbox(.3,.18,.46,.07),P.dark,x,.09,0)});M(a,rbox(2.14,.22,.34,.09),frame,0,2.72,0,{line:true});
    const field=new THREE.Mesh(plane(1.76,2.55),basic({map:fieldTex,color:hex,transparent:true,opacity:.28,depthWrite:false,fog:false,side:THREE.DoubleSide}));field.position.y=1.29;a.add(field);
    const tiles={def:signTex('ABC'[l],hex),ok:signTex('✓','#0a9d6c'),bad:signTex('✗','#e02f45')};
    const sign=new THREE.Mesh(plane(2.08,1.84),basic({map:tiles.def,transparent:true,toneMapped:false,fog:false,alphaTest:.05}));sign.position.set(0,3.8,.06);a.add(sign);
    const decal=new THREE.Mesh(plane(1.3,1.55),basic({map:tiles.def,transparent:true,opacity:.8,toneMapped:false,depthWrite:false}));decal.rotation.x=-Math.PI/2;decal.position.set(0,.02,2.2);a.add(decal);
    return{a,frame,field,sign,decal,tiles,hex}});
  function paintGate(G,tile,hex){G.sign.material.map=tile;G.decal.material.map=tile;G.sign.material.needsUpdate=G.decal.material.needsUpdate=true;G.frame.color.set(hex);G.frame.emissive.set(hex);G.field.material.color.set(hex)}
  /* ============================== CODE-ROOM DOOR (running segment): built once, moved/hinged per frame, no per-frame allocation ============================== */
  const doorG=new THREE.Group();scene.add(doorG);doorG.visible=false;
  const DW=3.3,DH=3.1;
  const doorSignTex=ctex(512,128,(x,w,h)=>{x.fillStyle='#fff';rr(x,2,2,508,124,26);x.fill();x.fillStyle='#c81e36';rr(x,10,10,492,108,20);x.fill();x.fillStyle='#fff';x.font='900 72px Inter,Arial Black,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('CODE ROOM',256,68)});
  const dFrame=mat(0x1f2b45,.4,.3),dLeaf=mat(0xb9cfe3,.5,0,{emissive:0x7fb2dc,emissiveIntensity:.12}),dLamp=trk(new THREE.MeshStandardMaterial({color:0xff2a3d,emissive:0xff2a3d,emissiveIntensity:1.2,roughness:.25,fog:false}));
  const dRoom=new THREE.Mesh(plane(DW*2,DH),basic({color:0xffd25a,fog:false,toneMapped:false}));dRoom.position.set(0,DH/2,-.25);doorG.add(dRoom);
  [-1,1].forEach(sd=>{M(doorG,rbox(.34,DH+.3,.5,.08),dFrame,sd*(DW+.17),(DH+.3)/2,0,{nc:true})});M(doorG,rbox(DW*2+.7,.34,.5,.08),dFrame,0,DH+.17,0,{nc:true});
  const dHinge=[-1,1].map(sd=>{const h=G3(doorG,sd*DW,0,0);M(h,rbox(DW,DH,.14,.05),dLeaf,-sd*DW/2,DH/2,0,{nc:true});
    M(h,box(DW*.6,.9,.02),mat(0xffe9a8,.4,0,{emissive:0xffd978,emissiveIntensity:.8}),-sd*DW/2,DH*.62,.08,{nc:true});M(h,box(.1,.9,.08),chrome,-sd*.3,DH*.45,.1,{nc:true});return h});
  const dSign=new THREE.Mesh(plane(3.3,.82),basic({map:doorSignTex,toneMapped:false,fog:false}));dSign.position.set(0,DH+.66,.05);doorG.add(dSign);
  const dBeacon=M(doorG,sph(.24,14),dLamp,0,DH+1.2,.05,{nc:true});
  const dGlow=new THREE.Mesh(plane(1.7,1.7),basic({map:GLOW,color:0xff2a3d,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false}));dGlow.position.set(0,DH+1.2,.2);doorG.add(dGlow);
  function updateDoor(R,rm){const d=runDoorState(R,rm);if(!d||d.z<.3){doorG.visible=false;return}
    doorG.visible=true;doorG.position.z=-d.z*ZU;const a=d.open*1.45;dHinge[0].rotation.y=a;dHinge[1].rotation.y=-a;
    dLamp.emissiveIntensity=.5+1.1*d.fl;dGlow.visible=lvl<2;dGlow.material.opacity=.25+.5*d.fl;dRoom.material.color.setRGB(1,.82+.1*d.open,.36+.2*d.open)}
  /* ============================== OBSTACLES + ? token ============================== */
  const obsG=new THREE.Group();scene.add(obsG);let pools={};
  const hazTex=ctex(256,64,(x,w,h)=>{x.fillStyle='#ffc247';x.fillRect(0,0,w,h);x.fillStyle='#1c2436';for(let i=-2;i<10;i++){x.beginPath();x.moveTo(i*42,0);x.lineTo(i*42+20,0);x.lineTo(i*42-8,h);x.lineTo(i*42-28,h);x.fill()}});
  const hazM=mat(0xffffff,.45,0,{map:hazTex,emissive:0xffc247,emissiveIntensity:.12});
  const downArrow=(g,y,z)=>[-.45,.45].forEach(x=>{M(g,box(.22,.07,.02),P.white,x-.065,y,z,{r:[0,0,-.65]});M(g,box(.22,.07,.02),P.white,x+.065,y,z,{r:[0,0,.65]})});
  const qTex=ctex(256,256,x=>{x.clearRect(0,0,256,256);x.fillStyle='#fff';x.font='900 190px Inter,Arial Black,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.strokeStyle='#8a4b00';x.lineJoin='round';x.strokeText('?',128,138);x.fillText('?',128,138)});
  function makeObs(th,k){const g=new THREE.Group();
    if(k==='q'){const s=G3(g,0,1.15,0);M(s,cyl(.55,.55,.16,36),mat(0xffc247,.28,.55,{emissive:0xb87400,emissiveIntensity:.45}),0,0,0,{r:[Math.PI/2,0,0],line:true});M(s,tor(.55,.07,Math.PI*2,36),mat(0xffe09a,.2,.7),0,0,0);
      [1,-1].forEach(d=>M(s,plane(.78,.78),basic({map:qTex,transparent:true,toneMapped:false}),0,0,d*.095,{r:[0,d>0?0:Math.PI,0],nc:true}));g.userData.spin=s}
    else if(k==='hint'){const s=G3(g,0,1.15,0);const lampM=mat(0x7fe7ff,.2,0,{emissive:0x22b8e0,emissiveIntensity:.7});M(s,sph(.36,24),lampM,0,.12,0,{line:true});M(s,cyl(.17,.17,.2,18),chrome,0,-.27,0,{line:true});M(s,sph(.11,12),P.dark,0,-.42,0,{s:[1,.6,1]});
      [-.8,0,.8].forEach(a=>M(s,box(.06,.2,.06),P.gold,Math.sin(a)*.62,.12+Math.cos(a)*.62,0,{r:[0,0,-a]}));g.userData.spin=s;s.userData.still=1}
    else if(k==='shield'){const s=G3(g,0,1.15,0);const sg=geo('shieldg',()=>{const h=new THREE.Shape();h.moveTo(0,-.62);h.bezierCurveTo(-.4,-.42,-.55,-.1,-.52,.4);h.quadraticCurveTo(-.25,.42,0,.58);h.quadraticCurveTo(.25,.42,.52,.4);h.bezierCurveTo(.55,-.1,.4,-.42,0,-.62);
        return new THREE.ExtrudeGeometry(h,{depth:.1,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2}).translate(0,0,-.05)});M(s,sg,mat(0x2979ea,.25,.4,{emissive:0x0d3f8a,emissiveIntensity:.5}),0,0,0,{line:true});
      [1,-1].forEach(d=>{M(s,box(.14,.46,.04),P.white,0,0,d*.12);M(s,box(.46,.14,.04),P.white,0,0,d*.12)});g.userData.spin=s;s.userData.still=1}
    else if(k==='low'){
      if(th==='hall'){M(g,rbox(1.4,.5,.72,.1),mat(0x2979ea,.5),0,.55,0,{line:true});M(g,rbox(1.46,.1,.78,.04),chrome,0,.85,0,{line:true});M(g,box(1.4,.14,.02),hazM,0,.6,.37);
        M(g,rbox(.5,.2,.4,.08),P.white,-.35,1.0,0,{line:true});M(g,rbox(.36,.24,.3,.07),P.coral,.34,1.02,0,{line:true});[-.55,.55].forEach(x=>[-.25,.25].forEach(z=>wheel(g,x,.14,z,.1)))}
      else if(th==='body'){const m=toy(0xf2c25b,.6),m2=toy(0xdb9a3d,.65);[[0,.42,0,.5,m],[-.45,.3,.08,.34,m2],[.46,.32,-.05,.38,m2],[.12,.7,.1,.28,m],[-.2,.66,-.08,.24,m2]].forEach(([x,y,z,r,mm])=>M(g,geo('plq'+r,()=>new THREE.IcosahedronGeometry(r,2)),mm,x,y,z,{line:true}))}
      else{[-.42,.42].forEach(x=>{M(g,rbox(.52,.08,.52,.03),P.dark,x,.05,0);M(g,cyl(.05,.23,.85,18),mat(0xff7a1a,.5),x,.5,0,{line:true});M(g,cyl(.115,.15,.17,18),P.white,x,.52,0)});M(g,box(1.35,.14,.07),hazM,0,.72,.12,{line:true})}}
    else{
      if(th==='body'){const m=toy(0xf0d9c2,.5);[-.82,.82].forEach(x=>M(g,cyl(.1,.2,2.4,12),m,x,1.2,0,{line:true}));[[0,2.45,.5],[.06,2.2,.62],[-.05,2.32,.4]].forEach(([z,y,d],i)=>M(g,geo('fib'+i,()=>new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-.85,y,z),new THREE.Vector3((i-1)*.3,y-d*1.7,z),new THREE.Vector3(.85,y-.1,z)),20,.085-i*.012,8)),m,0,0,0,{line:true}));[[-.35,1.75],[.25,1.7],[0,1.95]].forEach(([x,y])=>M(g,sph(.17,12),m,x,y,0,{line:true}));downArrow(g,1.8,.2)}
      else{[-.82,.82].forEach(x=>{M(g,cyl(.065,.065,2.25,12),chrome,x,1.12,0,{line:true});M(g,cyl(.2,.24,.1,16),P.dark,x,.05,0)});M(g,rbox(1.9,.62,.18,.07),th==='city'?hazM:mat(0x2979ea,.5),0,1.86,0,{line:true});
        if(th==='city')M(g,rbox(1.3,.34,.04,.012,1),P.dark,0,1.86,.1);downArrow(g,1.86,.13);[-.7,.7].forEach(x=>M(g,sph(.1,14),glowM(0xff4d61,.8),x,2.27,0))}}
    g.traverse(o=>{if(o.isMesh)o.userData.keep=1});return g}
  function getObs(th,k){const key=th+k;const pool=pools[key]||(pools[key]=[]);let m=pool.find(o=>!o.visible);if(!m){m=makeObs(th,k);pool.push(m);obsG.add(m)}m.visible=true;return m}
  const coinGeo=trk(new THREE.CylinderGeometry(.3,.3,.08,22).rotateX(Math.PI/2));
  const coinIM=new THREE.InstancedMesh(coinGeo,mat(0xffc247,.28,.6,{emissive:0xb87400,emissiveIntensity:.55}),48);coinIM.frustumCulled=false;coinIM.count=0;scene.add(coinIM);
  function drawCoins(list,t,rm){let n=0;_s.setScalar(1);for(const c of list){if(n>=48||c.z>40)continue;_e.set(0,rm?.3:Math.sin(t*3+n*.7)*.8,0);_q.setFromEuler(_e);_v.set((c.lane-1)*LANEW,.8+n%5*.04,-c.z*ZU);_m.compose(_v,_q,_s);coinIM.setMatrixAt(n++,_m)}coinIM.count=n;coinIM.instanceMatrix.needsUpdate=true}
  /* ============================== particles ============================== */
  const fxG=new THREE.Group();scene.add(fxG);const fxPool=[];let fxActive=0;
  function burst3d(x,y,z,hex,n,spd){if(runRM()||lvl>=3)return;const col=C(hex);for(let i=0;i<n;i++){let m=fxPool.find(o=>!o.visible);if(!m){if(fxPool.length>90)return;m=new THREE.Mesh(plane(.16,.16),basic({map:GLOW,transparent:true,depthWrite:false,toneMapped:false}));fxPool.push(m);fxG.add(m)}
      m.visible=true;m.material.color.copy(col);m.material.opacity=1;m.position.set(x,y,z);const a=Math.random()*6.28,sp=(spd||1)*(2+Math.random()*3);m.userData.v=new THREE.Vector3(Math.cos(a)*sp,Math.abs(Math.sin(a))*sp+1.5,(Math.random()-.5)*2);m.userData.life=1}fxActive=1}
  const amg=new THREE.Group();scene.add(amg);for(let i=0;i<36;i++){const m=new THREE.Mesh(plane(.14,.09),basic({color:new THREE.Color().setHSL(i/36,.85,.6),side:THREE.DoubleSide}));m.position.set((Math.random()*2-1)*HALF,Math.random()*4,-Math.random()*30);m.userData.sp=Math.random()*2;amg.add(m)}amg.visible=false;
  /* ============================== state, worlds ============================== */
  let Wd=300,Hd=300,camX=0,camShake=0,lastGate=null,gateRes=null,curWard=null,world=null,worldKey='',fovKick=0,lvl=0,lowPower=false;
  const prFor=w=>Math.min(w<600&&RQ_PR[lvl]>1.75?1.75:RQ_PR[lvl],window.devicePixelRatio||1);
  let dockPx=0;/* v38: canvas is full-bleed; the answer dock is a glass overlay. Framing is computed for the area above the dock (Hv) and the view window is extended downward. */
  function applyVO(){const hv=Math.max(1,Hd-dockPx);camera.aspect=Wd/hv;if(dockPx>0)camera.setViewOffset(Wd,hv,0,0,Wd,Hd);else camera.clearViewOffset()}
  function setSize(w,h,dk){Wd=w;Hd=h;if(dk!=null)dockPx=Math.max(0,Math.min(dk,h-200));const pr=prFor(w);renderer.setPixelRatio(pr);renderer.setSize(w,h,false);cv.style.height=h+'px';applyVO();camera.updateProjectionMatrix();if(composer){composer.setPixelRatio(pr);composer.setSize(w,h)}}
  function applyWard(w){curWard=w;const a=C(w.accent);if(w===RUN_WARD_DEF)a.set(0x087e8b);else a.lerp(C(0x1d3557),.18);wardM.main.color.copy(a);wardM.soft.color.copy(a).lerp(C(0xffffff),.58)}
  function setWorld(th){const T=th==='body'||th==='city'?th:'hall';if(!W[T])W[T]=T==='hall'?buildHall():T==='body'?buildBody():buildCity();for(const k in W)W[k].g.visible=k===T;world=W[T];worldKey=T;
    floorMat.map=world.floor;floorMat.needsUpdate=true;scene.fog.color.setHex(world.bg);scene.fog.near=world.fog[0];scene.fog.far=world.fog[1];scene.background.setHex(world.bg);
    hemi.color.setHex(world.hemi[0]);hemi.groundColor.setHex(world.hemi[1]);hemi.intensity=world.hemi[2];sun.color.setHex(world.sun[0]);sun.intensity=world.sun[1];back.color.setHex(world.back[0]);back.intensity=world.back[1];
    renderer.toneMappingExposure=world.exp;dashM.color.setHex(world.dash);dashM.opacity=world.dashOp;applyWard(curWard||RUN_WARD_DEF);applyLv()}
  function applyLv(){if(!world)return;const h=W.hall,hall=worldKey==='hall',hq=hall&&lvl<=1;if(h&&h.ex){h.ex.visible=lvl<=1;h.gl.visible=lvl<=2;h.vol.visible=lvl<=1;h.mir.visible=hq}endM.visible=hall&&lvl<=2;endG.visible=hall&&lvl<=2;
    keySpot.visible=hq;keySpot.castShadow=hall&&lvl===0;redPt.visible=tealPt.visible=hq;
    floorMat.transparent=hq;floorMat.opacity=hq?.74:1;floorMat.depthWrite=true;floorMat.roughness=hq?.16:world.rough;floorMat.metalness=hq?.15:0;floorMat.color.setHex(hq?0x7b8794:0x9aa8b8);
    const ev=hq&&envTex?envTex:null;if(floorMat.envMap!==ev){floorMat.envMap=ev;floorMat.needsUpdate=true}floorMat.envMapIntensity=hq?.9:.35;
    scene.environmentIntensity=hall?(lvl<=1?.4:.35):.5;stripM.color.setHex(0xeaf6ff);if(hq)stripM.color.multiplyScalar(2);accentM.color.setHex(0x4fe3d3);if(hq)accentM.color.multiplyScalar(1.8);
    if(bloom)bloom.strength=hall?.3:.35}
  function updateGate(R){const g=R.gate;if(!g){gateG.visible=false;lastGate=null;return}
    if(g!==lastGate){lastGate=g;gateRes=null;GL.forEach(G=>{paintGate(G,G.tiles.def,G.hex);G.a.visible=true;G.field.scale.y=1})}
    if(g.res&&gateRes!==g.res){gateRes=g.res;GL.forEach((G,l)=>{if(l===g.pick){paintGate(G,g.res==='ok'?G.tiles.ok:G.tiles.bad,g.res==='ok'?'#0a9d6c':'#e02f45');burst3d((l-1)*LANEW,2.6,gateG.position.z+.4,g.res==='ok'?0xffc247:0xff4d61,g.res==='ok'?26:10)}
        else if(l===g.ok&&g.res==='bad')paintGate(G,G.tiles.ok,'#0a9d6c');else paintGate(G,G.tiles.def,'#8a94a8')})}}
  let _last=0;function dtNow(){const n=performance.now();const d=_last?(n-_last)/1000:1/60;_last=n;return Math.max(0,Math.min(.06,d))}
  /* quality level (see RQ in the governor): 0 full · 1 shadow map 512 · 2 no shadows, bloom off · 3 no outlines, no particles · 4 lightest. Pixel ratio per level: RQ_PR */
  function setLevel(n){n=Math.max(0,Math.min(RQ_MAX,n|0));if(n===lvl)return;lvl=n;lowPower=n>=3;
    const shadows=n<2,res=n===0?1024:512;if(sun.shadow.mapSize.x!==res){sun.shadow.mapSize.set(res,res);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
    if(sun.castShadow!==shadows){sun.castShadow=shadows;renderer.shadowMap.enabled=shadows}
    OUTLINE.visible=n<3;applyLv();setSize(Wd,Hd);if(PLY&&PLY.kind==='nurse')buildHero(worldKey,runSkin(),runAccessory())}
  /* ============================== animation ============================== */
  function pose(R,dt,rm,idle){const P=PLY;const air=(R.y||0)>.02,slide=(R.slide||0)>0;const ph=idle?.9:(R.step||0)*1.3,t=rm?0:(R.t||0);
    if(P.wasAir&&!air&&!rm)P.squash=1;P.wasAir=air;P.squash=Math.max(0,P.squash-dt*6);const sq=P.squash*P.squash*.2;
    const jy=(R.y||0)*JUMPU;P.shadow.position.y=.016-jy;P.shadow.material.opacity=Math.max(.35,1-jy*.3);if(P.kind!=='amb'){const sh=(1-Math.min(.35,jy*.12))*(1+P.squash*.18);P.shadow.scale.set(sh,sh,1)}
    if(P.kind==='amb'){const roll=Math.max(-.12,Math.min(.12,(R.vx||0)*.045));
      P.chassis.position.y=(rm||idle?0:Math.sin(ph*2.2)*.022)-(slide?.2:0)-P.squash*.1;P.chassis.rotation.set(air?.08:slide?-.02:0,0,roll);P.chassis.scale.set(1,slide?.82:1,1);
      P.wheels.forEach(w=>{w.spin.rotation.x=-(R.dist||0)*ZU/.37;w.w.rotation.y=w.front?-Math.max(-.4,Math.min(.4,(R.vx||0)*.14)):0});
      const f=rm?-1:Math.floor(t*2.4)%2;P.lr.emissiveIntensity=f<0?.8:f?.25:1.7;P.lb.emissiveIntensity=f<0?.8:f?1.7:.25;return}
    if(P.model){poseModel(R,dt,rm,idle,air,slide);return}
    const s=Math.sin(ph),c=Math.cos(ph),L=P.legs,A=P.arms,rbc=P.kind==='rbc';
    if(P.lids){const blink=!rm&&idle&&(performance.now()%3400)<130;P.lids.forEach(e=>e.scale.y=blink?.12:1)}
    if(!(!idle&&!air&&!slide))P.hips.rotation.set(0,0,0);
    if(idle){L.forEach((l,i)=>{l.hp.rotation.set(0,0,(i?1:-1)*.05);l.kn.rotation.x=0;l.an.rotation.x=0});A[0].sh.rotation.set(0,0,rbc?-.55:-.16);A[0].el.rotation.set(.15,0,0);A[1].sh.rotation.set(0,0,rbc?2.5:2.55);A[1].el.rotation.set(0,0,rm?.35:.35+Math.sin(t*3)*.22);P.torso.rotation.set(0,0,-.03)}
    else if(air){L[0].hp.rotation.set(1.15,0,0);L[0].kn.rotation.x=-1.6;L[1].hp.rotation.set(-.35,0,0);L[1].kn.rotation.x=-.9;A.forEach((a,i)=>{a.sh.rotation.set(i?1.9:-.7,0,(i?1:-1)*(rbc?.6:.3));a.el.rotation.set(.8,0,0)});P.torso.rotation.set(-.15,0,0)}
    else if(slide){L.forEach((l,i)=>{l.hp.rotation.set(1.5-i*.15,0,0);l.kn.rotation.x=-.1-i*.9;l.an.rotation.x=.2});A.forEach((a,i)=>{a.sh.rotation.set(-1.0,0,(i?1:-1)*.7);a.el.rotation.set(.4,0,0)});P.torso.rotation.set(.75,0,0)}
    else{const amp=rm?.55:1;L.forEach((l,i)=>{const k=i?-1:1,ss=s*k,cc=c*k;l.hp.rotation.set((ss*1.0+Math.max(0,ss)*.15)*amp+.14,0,k*.02);l.kn.rotation.x=-(.2+Math.pow(Math.max(0,cc),1.3)*1.9+Math.max(0,-ss)*.2)*amp;l.an.rotation.x=(.12-ss*.35+Math.max(0,cc)*.3)*amp});
      P.hips.rotation.set(0,rm?0:-s*.12,rm?0:c*.05);
      A.forEach((a,i)=>{const k=i?1:-1;a.sh.rotation.set(s*k*.95*amp,0,k*(rbc?.62:.17));a.el.rotation.set((1.35+s*k*.3)*amp,0,0)});P.torso.rotation.set(rbc?-.06:-.24,rm?0:s*.26,rm?0:-c*.04)}
    if(P.head&&!rbc)P.head.rotation.set(idle?0:slide?-.55:air?.05:.14,idle?0:rm?0:-s*.08,idle?.07:0);
    if(!rbc)P.bun.rotation.set(rm||idle?0:-.2+Math.sin(ph*2)*.22,0,rm?0:Math.sin(ph)*.14-(R.vx||0)*.05);
    else P.bubbles.forEach((b,i)=>b.scale.setScalar(1+(rm?0:Math.sin(t*3+i*2)*.07)));
    const hitF=(!rm&&!idle&&R.inv>1)?Math.min(1,(R.inv-1)/.3):0;
    if(hitF>0&&!rbc){P.torso.rotation.x-=.4*hitF;P.head.rotation.x-=.3*hitF;P.head.rotation.z+=Math.sin(t*50)*.12*hitF;A.forEach((a,i)=>{a.sh.rotation.z=(i?1:-1)*(.2+1.0*hitF);a.sh.rotation.x*=1-hitF*.7})}
    if(P.jl){const k=(rm||dt<=0)?1:1-Math.exp(-dt*34),J=P.jl,pv=P.pv;for(let i=0;i<J.length;i++){const r=J[i].rotation,o=i*3;if(P.pvOK){r.x=pv[o]+(r.x-pv[o])*k;r.y=pv[o+1]+(r.y-pv[o+1])*k;r.z=pv[o+2]+(r.z-pv[o+2])*k}pv[o]=r.x;pv[o+1]=r.y;pv[o+2]=r.z}P.pvOK=true}
    if(P.badge){P.badge.rotation.z=rm||idle?0:Math.sin(ph*1+.8)*.35;P.badge.rotation.x=rm||idle?0:-.15-Math.abs(s)*.2}
    if(P.tails)P.tails.forEach((g,i)=>{g.rotation.x=rm||idle?0:.3+Math.sin(ph*2+i)*.35});
    const bob=air||slide||rm||idle?0:Math.abs(s)*.11-.02;P.body.position.y=bob-(slide?(rbc?.42:.62):0)+(hitF>0?-.05*hitF:0);const stretch=air&&!rbc?.05:0;const bw=P.kind==='nurse'?.76:1;P.body.scale.set((1+sq*.5-stretch*.5)*bw,1-sq+stretch,(1+sq*.5-stretch*.5)*bw)}
  const _v=new THREE.Vector3(),_m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_s=new THREE.Vector3();
  function scrollWorld(wz,t,dt,rm){const fm=floorMat.map;fm.offset.y=wz*fm.repeat.y/FLEN;dashG.position.z=wz%3;
    const deco=world.deco||world.g;deco.position.z=wz%world.period;if(world.mir)world.mir.position.z=deco.position.z;
    if(world.rbc){for(let i=0;i<world.cells.length;i++){const q=world.cells[i];const zz=-((((-q.z-wz-(rm?0:t*q.sp*2))%90)+90)%90)+8;_v.set(q.x,q.y+(rm?0:Math.sin(t*.8+i)*.15),zz);_e.set(q.rx+(rm?0:t*q.sp*.5),q.ry+(rm?0:t*.3),0);_q.setFromEuler(_e);_s.setScalar(q.s);_m.compose(_v,_q,_s);world.rbc.setMatrixAt(i,_m)}world.rbc.instanceMatrix.needsUpdate=true}}
  const portrait=()=>Wd<600;
  function runnerCam(px,jy,fovAdd){const hv=Hd-dockPx,narrow=Wd/hv<1.3;camera.fov=(narrow?(Wd/hv<.8?58:52):38)+fovAdd;applyVO();camera.updateProjectionMatrix();
    camera.position.set(camX,(narrow?4.7:4.2)+jy*.25,narrow?7.6:8.2);camera.lookAt(px*.25,(narrow?1.0:1.15)+jy*.1,-6.5)}
  function menuCam(t,rm){const narrow=portrait();camera.fov=narrow?46:40;camera.setViewOffset(Wd,Hd,narrow?0:-Wd*.22,narrow?Hd*.04:0,Wd,Hd);camera.updateProjectionMatrix();
    const city=worldKey==='city';camera.position.set(city?(narrow?4.6:3.6):1.0,city?2.9:2.3,city?(narrow?7.8:5.6):(narrow?7.2:5.4));camera.lookAt(0,city?(narrow?.8:1.0):1.2,0)}
  function draw(party){if(composer&&lvl<2&&!bloomOff){try{composer.render();return}catch(e){bloomOff=true}}renderer.render(scene,camera)}
  /*FX-BEGIN game-feel effects (v37): instanced particle pools, speed streaks, dust/landing rings, auras, gate FX, camera feel, vignette pulse.
    No per-frame allocation: all pools pre-built; scratch objects reused. Level gates: lvl0-1 full, lvl2 cheap subset, lvl3+ off. Calm/reduced motion: static auras only. */
  const FXN={glow:150,chip:110,ring:8,streak:30};
  const _fq=new THREE.Quaternion(),_fz=new THREE.Vector3(0,0,1),_fc=new THREE.Color(),_fs=new THREE.Vector3(),_fp=new THREE.Vector3(),_fm=new THREE.Matrix4(),_fzero=new THREE.Matrix4().makeScale(0,0,0);
  function fxPart(n,mesh,additive,grav){const im=mesh;im.frustumCulled=false;im.count=0;im.renderOrder=additive?6:5;
    for(let i=0;i<n;i++){im.setMatrixAt(i,_fzero);im.setColorAt(i,_fc.setRGB(0,0,0))}scene.add(im);
    const L=new Float32Array(n),ML=new Float32Array(n),X=new Float32Array(n),Y=new Float32Array(n),Z=new Float32Array(n),VX=new Float32Array(n),VY=new Float32Array(n),VZ=new Float32Array(n),SZ=new Float32Array(n),R=new Float32Array(n),Gc=new Float32Array(n),B=new Float32Array(n),SP=new Float32Array(n),AN=new Float32Array(n);
    return{im,n,cur:0,alive:0,cap:n,
      spawn(x,y,z,vx,vy,vz,life,size,col,spin){const i=this.cur%this.cap;this.cur=i+1;L[i]=ML[i]=life;X[i]=x;Y[i]=y;Z[i]=z;VX[i]=vx;VY[i]=vy;VZ[i]=vz;SZ[i]=size;_fc.set(col);R[i]=_fc.r;Gc[i]=_fc.g;B[i]=_fc.b;SP[i]=spin||0;AN[i]=Math.random()*6.28;this.alive=1},
      update(dt){if(!this.alive){im.count=0;return}let any=0;im.count=this.cap;const cq=camera.quaternion;
        for(let i=0;i<this.cap;i++){if(L[i]<=0){if(L[i]!==-1){L[i]=-1;im.setMatrixAt(i,_fzero)}continue}
          L[i]-=dt;if(L[i]<=0){continue}any=1;const a=L[i]/ML[i];VY[i]-=grav*dt;const dr=1-Math.min(1,dt*1.2);VX[i]*=dr;VZ[i]*=dr;X[i]+=VX[i]*dt;Y[i]+=VY[i]*dt;Z[i]+=VZ[i]*dt;if(!additive&&Y[i]<.03){Y[i]=.03;VY[i]*=-.35}
          AN[i]+=SP[i]*dt;_fq.setFromAxisAngle(_fz,AN[i]);_fq.premultiply(cq);const sc=SZ[i]*(additive?(.4+.6*a):Math.min(1,a*4));_fs.set(sc,sc,sc);_fp.set(X[i],Y[i],Z[i]);_fm.compose(_fp,_fq,_fs);im.setMatrixAt(i,_fm);
          const k=additive?a:1;im.setColorAt(i,_fc.setRGB(R[i]*k,Gc[i]*k,B[i]*k))}
        im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;this.alive=any}}}
  const fxGlow=fxPart(FXN.glow,new THREE.InstancedMesh(plane(1,1),trk(new THREE.MeshBasicMaterial({map:GLOW,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})),FXN.glow),true,1.5);
  const fxChip=fxPart(FXN.chip,new THREE.InstancedMesh(plane(1,.55),trk(new THREE.MeshBasicMaterial({side:THREE.DoubleSide,toneMapped:false})),FXN.chip),false,9);
  /* rings: flat on the floor or vertical (facing the camera); grow + fade */
  const fxRings=[];for(let i=0;i<FXN.ring;i++){const m=new THREE.Mesh(trk(new THREE.RingGeometry(.82,1,48)),trk(new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,toneMapped:false})));m.visible=false;m.renderOrder=7;m.userData={t:0,d:1,s:1,v:0};scene.add(m);fxRings.push(m)}
  let ringCur=0;
  function fxRing(x,y,z,hex,size,dur,vertical){const m=fxRings[ringCur++%fxRings.length];m.visible=true;m.material.color.set(hex);m.userData.t=0;m.userData.d=dur;m.userData.s=size;m.userData.v=vertical?1:0;m.position.set(x,y,z);m.rotation.set(vertical?0:-Math.PI/2,0,0);m.scale.setScalar(.1);m.material.opacity=.9}
  /* speed streaks: thin additive slivers flying toward the camera, length and brightness scale with speed */
  const fxStreakM=trk(new THREE.MeshBasicMaterial({map:stripTex,color:0xcfeaff,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,side:THREE.DoubleSide}));
  const fxStreak=new THREE.InstancedMesh(trk(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2)),fxStreakM,FXN.streak);fxStreak.frustumCulled=false;fxStreak.count=0;fxStreak.renderOrder=4;scene.add(fxStreak);
  const stX=new Float32Array(FXN.streak),stY=new Float32Array(FXN.streak),stZ=new Float32Array(FXN.streak),stV=new Float32Array(FXN.streak);
  for(let i=0;i<FXN.streak;i++){stX[i]=(Math.random()*2-1)*(HALF+1.3);stY[i]=.25+Math.random()*3.2;stZ[i]=-Math.random()*45+6;stV[i]=.7+Math.random()*.8}
  /* auras */
  const fxShield=new THREE.Mesh(trk(new THREE.SphereGeometry(.95,20,14)),trk(new THREE.MeshBasicMaterial({color:0x58a6ff,transparent:true,opacity:.2,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})));fxShield.visible=false;fxShield.renderOrder=7;scene.add(fxShield);
  const fxShieldRing=new THREE.Mesh(trk(new THREE.TorusGeometry(.98,.025,6,40)),trk(new THREE.MeshBasicMaterial({color:0xbfe0ff,transparent:true,opacity:.8,toneMapped:false})));fxShieldRing.visible=false;scene.add(fxShieldRing);
  const fxTrailGlow=new THREE.Mesh(plane(2.6,2.6),trk(new THREE.MeshBasicMaterial({map:GLOW,color:0xffc247,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})));fxTrailGlow.visible=false;fxTrailGlow.renderOrder=3;scene.add(fxTrailGlow);
  /* screen-edge vignette pulse: a camera-facing quad with a transparent-centre radial texture */
  const vigTex=ctex(128,128,x=>{const g=x.createRadialGradient(64,64,30,64,64,90);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,1)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const fxVigM=trk(new THREE.MeshBasicMaterial({map:vigTex,color:0xff3355,transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false}));
  const fxVig=new THREE.Mesh(plane(1,1),fxVigM);fxVig.renderOrder=99;fxVig.visible=false;fxVig.frustumCulled=false;scene.add(camera);camera.add(fxVig);
  const FS={fov:0,roll:0,vig:0,vigT:0,lane:-1,inv:0,y:0,lastStep:-1,gate:null,gres:null,gAge:0,magT:0,prevN:0,prevC:new Array(48),stamp:0,fast:0,dprev:0,spd:0,hit:0,trail:0};
  const fxLv=()=>lvl>=3?0:lvl>=2?2:1;
  function fxStage(cls,ms){if(runRM())return;const st=stageEl();if(!st)return;st.classList.add(cls);setTimeout(()=>st.classList.remove(cls),ms||450)}
  function fxPulse(hex,amt){if(runRM())return;FS.vigM=hex;fxVigM.color.set(hex);FS.vig=Math.max(FS.vig,amt)}
  function fxBurst(x,y,z,hex,n,spd,size,life){const lv=fxLv();if(!lv||runRM())return;n=lv===2?Math.ceil(n*.4):n;for(let i=0;i<n;i++){const a=Math.random()*6.28,s=(spd||3)*(.4+Math.random());fxGlow.spawn(x,y,z,Math.cos(a)*s,Math.abs(Math.sin(a))*s+1,(Math.random()-.5)*s,(life||.7)*(.7+Math.random()*.6),size||.3,hex,0)}}
  function fxConfetti(x,y,z,n){const lv=fxLv();if(!lv||runRM())return;n=lv===2?Math.ceil(n*.35):n;const cols=[0xffc247,0x34d399,0x4fe3d3,0xff7a9a,0x7aa8ff,0xffffff];for(let i=0;i<n;i++){const a=Math.random()*6.28,s=2+Math.random()*4.5;fxChip.spawn(x,y,z,Math.cos(a)*s,3+Math.random()*4,Math.sin(a)*s*.7+2,1.4+Math.random()*.8,.13+Math.random()*.1,cols[i%cols.length],(Math.random()-.5)*14)}}
  function fxCoinPop(x,y,z){const lv=fxLv();if(!lv||runRM())return;const n=lv===2?4:10;for(let i=0;i<n;i++){const a=i/n*6.28+Math.random()*.5,s=1.6+Math.random()*1.6;fxGlow.spawn(x,y,z,Math.cos(a)*s,Math.sin(a)*s*.9+1.4,(Math.random()-.5)*1.2,.5+Math.random()*.25,.26,i%3?0xffd45a:0xfff3b0,0)}if(lv===1)fxRing(x,y,z+.2,0xffd45a,.9,.35,true)}
  function fxShatter(lane,z){const lv=fxLv();if(!lv||runRM())return;const x=(lane-1)*LANEW,n=lv===2?14:56;const cols=[0x34d399,0x7ff5c8,0xffffff,0xffc247];for(let i=0;i<n;i++){const ox=(Math.random()-.5)*LANEW*.9,oy=.5+Math.random()*3;fxChip.spawn(x+ox,oy,z,ox*2.4+(Math.random()-.5)*2,Math.random()*4+1,3+Math.random()*5,1.1+Math.random()*.6,.16+Math.random()*.14,cols[i%4],(Math.random()-.5)*16)}
    fxBurst(x,2,z+.3,0xffe9a0,24,4.5,.34,.8);fxRing(x,2,z+.3,0x7ff5c8,3.2,.55,true)}
  function fxWrong(x,z){if(runRM())return;fxRing(x,.05,0,0xff3a52,5.5,.6,false);fxRing(x,1.2,.6,0xff3a52,3.4,.45,true);fxBurst(x,1,0,0xff4d61,14,5,.3,.6);fxPulse(0xff1f3d,.55);fxStage('fx-bad',500)}
  function fxCorrect(x,z){if(runRM())return;fxConfetti(x,2.4,Math.min(z,-1),70);fxRing(x,.05,0,0x34d399,4.5,.7,false);fxPulse(0xffc247,.38);fxStage('fx-ok',500)}
  function fxUpdate(R,dt,t,running,idle,px,jy){
    const rm=runRM(),lv=fxLv();fxVig.visible=false;
    const shield=!!R.shield&&!idle,mag=!!(R.seg&&R.seg.mag>0)&&!idle;
    fxShield.visible=fxShieldRing.visible=shield;
    if(shield){const p=rm?0:Math.sin(t*5)*.04;fxShield.position.set(px,.95+jy,0);fxShield.scale.setScalar(1+p);fxShield.material.opacity=.16+(rm?0:.07*Math.sin(t*4));fxShieldRing.position.copy(fxShield.position);fxShieldRing.rotation.set(rm?1.2:t*1.3,rm?.4:t*.9,0)}
    if(lv===0||rm||idle){fxStreakM.opacity=0;fxStreak.count=0;fxTrailGlow.visible=false;for(const m of fxRings)m.visible=false;fxGlow.update(dt);fxChip.update(dt);return}
    // speed from distance delta (world units per second)
    const dd=R.dist!=null?R.dist-FS.dprev:0;FS.dprev=R.dist||0;const spd=dt>0&&dd>=0&&dd<5?dd*ZU/dt:FS.spd;FS.spd+=(spd-FS.spd)*Math.min(1,dt*4);const sp=FS.spd;
    // streaks
    const ns=lv===1?FXN.streak:10;fxStreak.count=ns;const sk=running?Math.max(0,Math.min(1,(sp-5)/14)):0;fxStreakM.opacity+=(sk*.55-fxStreakM.opacity)*Math.min(1,dt*6);
    if(fxStreakM.opacity>.01){for(let i=0;i<ns;i++){stZ[i]+=sp*stV[i]*dt*1.6;if(stZ[i]>7){stZ[i]=-38-Math.random()*8;stX[i]=(Math.random()*2-1)*(HALF+1.3);stY[i]=.25+Math.random()*3.2}
        const len=.8+sp*.32*stV[i];_fp.set(stX[i],stY[i],stZ[i]);_fs.set(.035,1,len);_fq.identity();_fm.compose(_fp,_fq,_fs);fxStreak.setMatrixAt(i,_fm)}fxStreak.instanceMatrix.needsUpdate=true}
    // footstep dust + landing ring + lane-change puff
    const grounded=(R.y||0)<=.02&&R.phase!=='idle';
    if(running&&grounded&&!(R.slide>0)){const fs=Math.floor((R.step||0)*1.3/Math.PI);if(FS.lastStep<0)FS.lastStep=fs;if(fs!==FS.lastStep){FS.lastStep=fs;const side=fs&1?.16:-.16;for(let i=0;i<(lv===1?3:1);i++)fxGlow.spawn(px+side+(Math.random()-.5)*.2,.08,.25,(Math.random()-.5)*.8,.5+Math.random()*.6,1.2+Math.random()*1.2,.45+Math.random()*.2,.34,0xbfc9d6,0)}}
    else if(!running)FS.lastStep=-1;
    if(FS.y>.02&&grounded&&running){fxRing(px,.04,0,0xdfe8f5,1.7,.4,false);for(let i=0;i<(lv===1?8:3);i++){const a=Math.random()*6.28;fxGlow.spawn(px+Math.cos(a)*.3,.08,Math.sin(a)*.3,Math.cos(a)*1.8,.4+Math.random()*.5,Math.sin(a)*1.8,.5,.4,0xc9d3e0,0)}}
    FS.y=R.y||0;
    // lane change: fov kick, roll, puff
    if(R.lane!=null&&R.lane!==FS.lane){if(FS.lane>=0&&running){FS.fov=1.8;if(grounded)for(let i=0;i<4;i++)fxGlow.spawn(px,.08,.1,(R.lane>FS.lane?-1:1)*(1+Math.random()),.5,.4,.4,.3,0xbfc9d6,0)}FS.lane=R.lane}
    // hit: red shockwave
    if(R.inv>0&&FS.inv<=0&&running){fxRing(px,.05,0,0xff3a52,4.2,.5,false);fxBurst(px,1,0,0xff5468,12,4,.28,.5);fxPulse(0xff1f3d,.5);fxStage('fx-hit',420)}FS.inv=R.inv||0;
    // coin pickup: coins that vanished while close to the runner
    FS.stamp++;const cs=R.coins||[];for(let i=0;i<cs.length;i++)cs[i].fxs=FS.stamp;
    for(let i=0;i<FS.prevN;i++){const c=FS.prevC[i];if(c.fxs!==FS.stamp&&c.z<4.5&&c.z>-1&&running)fxCoinPop((c.lane-1)*LANEW,.85,0)}
    let n=0;for(let i=0;i<cs.length&&n<48;i++)if(cs[i].z<7)FS.prevC[n++]=cs[i];FS.prevN=n;
    // magnet pulses
    if(mag){FS.magT-=dt;if(FS.magT<=0){FS.magT=.38;fxRing(px,.9+jy,0,0xffc247,2.3,.5,false)}}else FS.magT=0;
    // combo trail glow
    const tier=runTier(R.streak||0).mult-1,tg=running&&tier>0;fxTrailGlow.visible=tg;
    if(tg){fxTrailGlow.position.set(px,.9+jy,1.1);fxTrailGlow.quaternion.copy(camera.quaternion);const s=2.2+tier*1.4+Math.sin(t*9)*.15;fxTrailGlow.scale.setScalar(s);fxTrailGlow.material.opacity=Math.min(.5,.2+tier*.12);
      if(lv===1&&(FS.trail-=dt)<=0){FS.trail=.05;fxGlow.spawn(px+(Math.random()-.5)*.3,.5+Math.random()*.8+jy,.7,0,.2,2.5+sp*.2,.4,.28,0xffc247,0)}}
    // gates: rise on appear, glow on approach, shatter on correct
    const g=R.gate;
    if(g){if(g!==FS.gate){FS.gate=g;FS.gres=null;FS.gAge=0}FS.gAge+=dt;const e=Math.min(1,FS.gAge/.8),rise=1-Math.pow(1-e,3);gateG.position.y=-3.4*(1-rise);
      const gz=g.z==null?20:g.z,near=Math.max(0,Math.min(1,1-gz/16));
      if(!g.res){GL.forEach((G,l)=>{const here=R.lane===l&&running;G.frame.emissiveIntensity+=near*(here?1.6:.8)+(rm?0:Math.sin(t*6+l)*.12*near);G.field.material.opacity=Math.min(.7,G.field.material.opacity+near*.22)})}
      if(g.res&&FS.gres!==g.res){FS.gres=g.res;if(g.res==='ok'){fxShatter(g.pick,gateG.position.z+.2);fxCorrect(px,gateG.position.z)}else fxWrong(px,gateG.position.z)}}
    else{gateG.position.y=0;FS.gate=null;FS.gres=null}
    // speed/combo edge tint (very subtle) + pulse decay
    FS.vig=Math.max(0,FS.vig-dt*1.8);const base=running&&sk>0&&lv===1?sk*.1:0;const vo=Math.max(FS.vig,base);
    if(vo>.01){if(FS.vig<base)fxVigM.color.set(0x4fe3d3);fxVig.visible=true;fxVigM.opacity=Math.min(.85,vo);const h=2*Math.tan(camera.fov*Math.PI/360)*.3;fxVig.position.set(0,0,-.3);fxVig.scale.set(h*camera.aspect*1.04,h*1.04,1)}
    // rings
    for(const m of fxRings){if(!m.visible)continue;const u=m.userData;u.t+=dt;const k=u.t/u.d;if(k>=1){m.visible=false;continue}const e=1-Math.pow(1-k,3);m.scale.setScalar(.1+u.s*e);m.material.opacity=.9*(1-k);if(u.v)m.quaternion.copy(camera.quaternion)}
    fxGlow.update(dt);fxChip.update(dt)}
  /* camera feel: called after runnerCam; returns nothing. Disabled in calm/reduced motion. */
  function fxCamera(R,dt,running,px){if(runRM()||fxLv()===0)return;FS.fov=Math.max(0,FS.fov-dt*7);
    const target=running?Math.max(-.06,Math.min(.06,-(R.vx||0)*.012)):0;FS.roll+=(target-FS.roll)*Math.min(1,dt*10);if(Math.abs(FS.roll)>1e-4)camera.rotateZ(FS.roll);
    if(running&&(R.y||0)<=.02&&!(R.slide>0))camera.position.y+=Math.sin((R.step||0)*2.6)*.025}
  /*FX-END*/
  const previews={};
  const api={ready:false,theme:null,
    attach(){const st=stageEl();if(!st)return;const c2=st.querySelector('#runcv');if(cv.parentNode!==st){if(c2&&c2.nextSibling)st.insertBefore(cv,c2.nextSibling);else st.appendChild(cv)}cv.style.display='block'},
    resize(w,h,dk){if(w>0&&h>0)setSize(w,h,dk||0)},
    setLevel,hide(){cv.style.display='none'},
    info(){const i=renderer.info;return{geo:i.memory.geometries,tex:i.memory.textures,prog:i.programs?i.programs.length:0,calls:i.render.calls,tri:i.render.triangles,lv:lvl,pr:renderer.getPixelRatio()}},
    setTheme(th){this.theme=th;setWorld(th);buildHero(worldKey,runSkin(),runAccessory());camX=0},
    reset(R){/*FX*/FS.lane=-1;FS.gate=null;FS.prevN=0;FS.dprev=R.dist||0;FS.lastStep=-1;FS.inv=0;gateG.position.y=0;camX=(R.x-1)*LANEW*.6;lastGate=null;gateRes=null;for(const m of fxPool)m.visible=false;if(this.theme!==R.th)this.setTheme(R.th);buildHero(worldKey,R.skin||runSkin(),R.accessory||runAccessory());applyWard(runWard(R.ward))},
    // still image of a world with its hero, used for the menu's world cards
    preview(th){const pk=th+'|'+runSkin().id+runAccessory().id+Object.values(runLook()).join();if(previews[pk])return previews[pk];const keep=this.theme,w=Wd,h=Hd;setWorld(th);buildHero(worldKey,runSkin(),runAccessory());pose({t:0,step:0,dist:0,y:0},0,true,false);playerG.position.set(0,0,0);playerG.rotation.set(0,Math.PI,0);playerG.visible=true;
      const vis=[gateG.visible,obsG.visible,strip.visible];gateG.visible=obsG.visible=strip.visible=false;renderer.setPixelRatio(1);renderer.setSize(360,220,false);camera.aspect=360/220;camera.clearViewOffset();camera.fov=42;camera.updateProjectionMatrix();camera.position.set(2.1,2.5,5);camera.lookAt(0,1.15,0);
      coinIM.count=0;scrollWorld(th==='hall'?2:5,0,0,true);renderer.render(scene,camera);previews[pk]=cv.toDataURL('image/jpeg',.86);[gateG.visible,obsG.visible,strip.visible]=vis;setSize(w,h,dockPx);if(keep){this.theme=null;this.setTheme(keep)}return previews[pk]},
    fx(kind){const rm=runRM();const z=gateG.visible?gateG.position.z+.5:-2;if(kind==='ok'){if(!rm)fovKick=2.5;burst3d(playerG.position.x,2.2,z,0xffc247,18);/*FX*/if(!gateG.visible)fxConfetti(playerG.position.x,2.2,-1,30)}
      else if(kind==='bad'){if(!rm)camShake=Math.max(camShake,.25);burst3d(playerG.position.x,2,z,0xff4d61,8)}else{if(!rm)camShake=Math.max(camShake,.2);burst3d(playerG.position.x,1,-.8,0xffc247,10)}},
    frame(R){const rm=runRM();const dt=dtNow();const th=R.th||this.theme;if(th!==this.theme)this.setTheme(th);
      const idle=R.phase==='idle';const w=runWard(R.ward);if(w!==curWard)applyWard(w);
      const party=!!R.party&&!rm&&lvl<2,t=R.t||0,px=((R.x!=null?R.x:1)-1)*LANEW,wz=(idle?0:(R.dist||0))*ZU;
      scrollWorld(wz,t,dt,rm);
      const jy=(R.y||0)*JUMPU;playerG.position.set(px,jy,0);
      let lean=Math.max(-.3,Math.min(.3,(R.vx||0)*.1));if(PLY.kind==='nurse'&&!rm){PLY.ls+=(lean-PLY.ls)*Math.min(1,dt*9);lean=PLY.ls}
      if(idle){playerG.rotation.set(0,PLY.kind==='amb'?Math.PI+.1:Math.PI-.2,0)}else playerG.rotation.set(0,-lean*(PLY.kind==='amb'?1:.8),PLY.kind==='amb'?0:-lean*.6);
      pose(R,dt,rm,idle);playerG.visible=!(R.inv>0&&!rm&&Math.floor(t*8)%2===0);
      updateGate(R);updateDoor(R,rm);const running=R.phase==='approach'||R.phase==='run'||R.phase==='read'||R.phase==='token';
      strip.visible=running;strip.position.x=(R.lane!=null?R.lane-1:0)*LANEW;
      if(R.gate){gateG.visible=true;const gz=R.gate.z==null?20:R.gate.z;gateG.position.z=-gz*ZU;
        GL.forEach((G,l)=>{const here=R.lane===l&&running;if(!R.gate.res){G.frame.emissiveIntensity=here?.6:.2;G.field.material.opacity=here?.4:.2;G.sign.scale.setScalar(here?1.04:.96);G.sign.position.y=3.8+(here?.06:0)}
          else{G.sign.scale.setScalar(l===R.gate.pick?1.04:.92);if(R.gate.res==='ok'&&l===R.gate.pick)G.field.scale.y=Math.max(.02,1-(R.gate.t||0)*4)}
          G.decal.visible=gz>3&&!R.gate.res});
        // fade the arch out as the camera passes through it
        gateG.visible=gateG.position.z<.4}
      else gateG.visible=false;
      drawCoins(R.coins||[],t,rm);
      for(const k in pools)for(const m of pools[k])m.visible=false;
      for(const o of (R.objs||[])){if(o.z<=.1||o.z>40||o.got)continue;const m=getObs(worldKey,o.k);m.position.set((o.lane-1)*LANEW,0,-(o.z)*ZU);if(m.userData.spin){m.userData.spin.rotation.y=rm?0:m.userData.spin.userData.still?Math.sin(t*2)*.5:t*2.2;m.userData.spin.position.y=1.15+(rm?0:Math.sin(t*3)*.08)}}
      if(fxActive){let any=false;for(const m of fxPool){if(!m.visible)continue;const v=m.userData.v;m.position.addScaledVector(v,dt);v.y-=9*dt;m.userData.life-=dt*1.5;if(m.userData.life<=0){m.visible=false;continue}any=true;m.material.opacity=m.userData.life;m.quaternion.copy(camera.quaternion)}fxActive=any?1:0}
      if(party){for(const m of amg.children){m.position.y-=dt*(1.5+m.userData.sp);m.position.z+=dt*4;m.rotation.z+=dt*4;if(m.position.y<0){m.position.y=4+Math.random()*2;m.position.z=-Math.random()*30}}}amg.visible=party;
      camX+=(px*.6-camX)*Math.min(1,dt*7);camShake=Math.max(camShake,rm?0:(R.shake||0)*.6);camShake=Math.max(0,camShake-dt*2.2);fovKick=Math.max(0,fovKick-dt*9);
      if(idle)menuCam(t,rm);else{runnerCam(px,jy,rm?0:(runTier(R.streak||0).mult-1)*1.1+fovKick+FS.fov);fxCamera(R,dt,running,px);if(camShake>.001&&!rm){camera.position.x+=(Math.random()-.5)*.2*camShake;camera.position.y+=(Math.random()-.5)*.2*camShake}}
      fxUpdate(R,dt,t,running,idle,px,jy);
      draw(party)},
    heroInfo(){const b=new THREE.Box3().setFromObject(playerG),z=b.getSize(new THREE.Vector3());return{model:!!(PLY&&PLY.model),kind:PLY&&PLY.kind,lvl,min:b.min.toArray(),h:z.y,w:z.x,d:z.z}},
    dispose(){try{for(const o of DISPOSE)o.dispose&&o.dispose();if(composer&&composer.dispose)composer.dispose();renderer.dispose();cv.remove()}catch(e){}}
  };
  return api;
}
