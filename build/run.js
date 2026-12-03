/* ---------- CODE RUN v4: endless-runner study game ----------
   Flow per gate: READ card (untimed) → GO → approach with lanes A/B/C (options stay on screen) → result → next.
   Every 5th gate = BOSS (full NCLEX-style item via renderQ).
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
const RUN_SPEEDS={chill:{name:'Chill',sub:'No obstacles · slow gates',spd:14,obs:0},normal:{name:'Normal',sub:'Obstacles · −50 points',spd:20,obs:1},fast:{name:'Fast',sub:'More obstacles · −50 points',spd:28,obs:2}};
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
const runAudio=(()=>{let ctx=null,master=null,mg=null,mt=null,muted=null,party=false;
  const isMuted=()=>{if(muted==null)muted=store.get('runmute',false);return muted};
  function ensure(){if(ctx)return ctx;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;ctx=new AC();master=ctx.createGain();master.gain.value=isMuted()?0:.5;master.connect(ctx.destination);mg=ctx.createGain();mg.gain.value=0;mg.connect(master)}catch(e){ctx=null}return ctx}
  function tone(f,dur,type,vol,when){const t=when||ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.3,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.03)}
  return{
    resume(){ensure();if(ctx&&ctx.state==='suspended')ctx.resume().catch(()=>{})},
    get muted(){return isMuted()},
    setParty(p){party=!!p},
    toggleMute(){return this.setMuted(!isMuted())},
    setMuted(m){muted=!!m;store.set('runmute',muted);if(master&&ctx)master.gain.setTargetAtTime(muted?0:.5,ctx.currentTime,.05);if(muted)this.music(false);return muted},
    sfx(name){if(!ensure()||isMuted()||ctx.state!=='running')return;const n=ctx.currentTime;
      if(name==='correct'){tone(660,.12,'triangle',.3,n);tone(990,.16,'triangle',.26,n+.08);tone(1320,.22,'sine',.2,n+.17)}
      else if(name==='wrong'){tone(233,.18,'sawtooth',.26,n);tone(155,.3,'sawtooth',.22,n+.05)}
      else if(name==='obstacle'){tone(110,.16,'square',.3,n);tone(82,.22,'square',.24,n+.04)}
      else if(name==='heart'){tone(880,.1,'sine',.28,n);tone(1318,.18,'sine',.24,n+.08)}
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
const runTxt=s=>String(s==null?'':s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
VIEWS.run=()=>{const th=store.get('runtheme','hall'),sp=store.get('runspeed','chill');const best=store.get('runbest',{});const sk=store.get('runskin','teal');const party=runParty(),mute=runAudio.muted;const bm=runBestMax();
  return `<div class=sec-h><h2>Code Run</h2><p>Read each question at your own pace, then steer into the lane with the right answer. Every ${RUN_BOSS}th gate is a boss question. Five hearts — you only lose one for a wrong answer. The ward is themed to each question's chapter.</p></div>
  <div class=run-setup><div class=run-pick role=group aria-label="World">${Object.entries(RUN_THEMES).map(([k,t])=>`<button class="run-th${th===k?' on':''}" aria-pressed="${th===k}" onclick="store.set('runtheme','${k}');route()"><i>${t.ic}</i><b>${t.name}</b><small>Best ${best[k]||0}</small></button>`).join('')}</div>
   <div class=run-speed role=group aria-label="Speed">${Object.entries(RUN_SPEEDS).map(([k,v])=>`<button class="${sp===k?'on':''}" aria-pressed="${sp===k}" onclick="store.set('runspeed','${k}');route()"><b>${v.name}</b><small>${v.sub}</small></button>`).join('')}</div>
   <div class=run-skins role=group aria-label="Nurse scrubs"><span class=run-row-lab>Scrubs</span>${RUN_SKINS.map(s=>{const lock=!runSkinUnlocked(s);return `<button class="run-skin${sk===s.id&&!lock?' on':''}${lock?' lock':''}" ${lock?`disabled title="Reach best ${s.need} to unlock"`:`aria-pressed="${sk===s.id}" onclick="store.set('runskin','${s.id}');route()"`}><span class=sk-sw style="--a:${s.top};--b:${s.accent}"></span><small>${lock?'🔒 '+s.need:s.name.split(' ')[0]}</small></button>`}).join('')}</div>
   <div class=run-skins role=group aria-label="Accessory">${(()=>{const acc=runAccessory();return `<span class=run-row-lab>Accessory</span>${RUN_ACCESSORIES.map(a=>{const lock=!runAccUnlocked(a);return `<button class="run-skin${acc.id===a.id&&!lock?' on':''}${lock?' lock':''}" ${lock?`disabled title="Reach best ${a.need} to unlock"`:`aria-pressed="${acc.id===a.id}" onclick="store.set('runaccessory','${a.id}');route()"`}><b class=acc-ic>${a.ic}</b><small>${lock?'🔒 '+a.need:a.name}</small></button>`}).join('')}`})()}</div>
   <div class=run-toggles><button class="run-toggle${party?' on':''}" id=runparty aria-pressed="${party}" onclick="store.set('runparty',!runParty());route()">🎉 Party mode<small>${party?'On · extra juice':'Off'}</small></button>
    <button class="run-toggle" id=runmute aria-pressed="${mute}" onclick="runAudio.resume();runAudio.toggleMute();route()">${mute?'🔇 Sound off':'🔊 Sound on'}<small>${mute?'Muted':'SFX + music'}</small></button></div></div>
  <div class=run-stage id=runstage><canvas id=runcv aria-hidden=true></canvas>
   <div class=run-flashfx id=runflashfx aria-hidden=true style=display:none></div>
   <div class=run-hud><span class=run-hearts id=runhearts></span><div class=run-prog id=runprog></div><span class=run-combo id=runcombo hidden></span><span class=run-score id=runscore></span><button class="run-ab" id=runmutebtn onclick="runAudio.resume();runAudio.toggleMute();runHud()" aria-label="Mute" hidden>🔊</button><button class="run-pz" id=runpz onclick="runPause()" aria-label="Pause" hidden>❚❚</button></div>
   <div class=run-lanes id=runlanes hidden></div>
   <div class=run-toast id=runtoast hidden></div>
   <div class=run-fb id=runflash hidden role=status aria-live=polite></div>
   <div class=run-over id=runover><div class=run-card><h2>🏃 Code Run</h2>
     <ol class=run-how><li><b>Read</b> the question. The run waits for you.</li><li>Tap an answer, or press <b>A</b>/<b>B</b>/<b>C</b> (or <b>←/→</b> then <b>Space</b>).</li><li>Steer while running: <b>←/→</b>, swipe, or tap the left/right side.</li><li>Build a <b>combo</b> of right answers for a bigger multiplier. Every ${RUN_BOSS}th gate: a boss question.</li></ol>
     <button class="btn primary big" id=runstartbtn onclick="runStart()">Start run</button></div></div>
   <div class=run-read id=runread hidden></div>
   <div class=run-q id=runq hidden></div>
   <div class=run-over id=runpause hidden><div class=run-card><h2>Paused</h2><p>Press P or Esc to resume.</p><div class=qbtns><button class="btn primary big" onclick="runPause(false)">Resume</button><button class=btn onclick="runEnd()">End run · see summary</button></div></div></div>
  </div>
  <div class=run-pad><button onpointerdown="runPad('L')" aria-label="Move left">◀</button><button onpointerdown="runPad('U')">▲ Jump</button><button onpointerdown="runPad('D')">▼ Slide</button><button onpointerdown="runPad('R')" aria-label="Move right">▶</button></div>`};
VIEWS.run.after=()=>{if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}RUN=null;runAudio.music(false);runSize();runEnsure3D();runDrawIdle()};
function runSize(){const cv=$('#runcv');if(!cv)return;const st=$('#runstage');const w=st.clientWidth;const h=Math.round(w<600?Math.max(460,Math.min(560,innerHeight*.66)):Math.min(600,Math.max(440,w*.55)));
  const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=w*dpr;cv.height=h*dpr;cv.style.height=h+'px';st.style.height=h+'px';cv.getContext('2d').setTransform(dpr,0,0,dpr,0,0);cv._w=w;cv._h=h;if(run3dOn())RUN3D.resize(w,h)}
window.addEventListener('resize',()=>{if(!$('#runcv'))return;runSize();if(RUN&&!RUN.over)runRender(RUN);else runDrawIdle(true)});
function runPool(){return RF.filter(r=>filter==='all'||r[3]===filter)}
function runQPool(){const qb=QB.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});
  const miss=qb.filter(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]),un=qb.filter(q=>!QRES[q.id]);return shuffle(miss).concat(shuffle(un),shuffle(qb))}
function runStart(review){const th=store.get('runtheme','hall'),sp=RUN_SPEEDS[store.get('runspeed','chill')]||RUN_SPEEDS.chill;
  const queue=review&&RUN_LAST?[...RUN_LAST.missRF.map(m=>({k:'rf',it:m.it})),...RUN_LAST.missQ.map(q=>({k:'q',q}))]:null;
  if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}cancelAnimationFrame(runDrawIdle._r);
  const party=runParty()&&!runRM(),skin=runSkin(),accessory=runAccessory();
  RUN={th,T:RUN_THEMES[th],sp,party,skin,accessory,ward:'',lane:1,x:1,vx:0,y:0,vy:0,slide:0,land:0,step:0,hearts:RUN_HEARTS,score:0,scoreShown:0,dist:0,objs:[],t:0,inv:0,hitstop:0,paused:false,over:false,phase:'read',gate:null,streak:0,best:0,tier:1,gN:0,gOK:0,qN:0,qOK:0,
    missRF:[],missQ:[],rfOrder:shuffle(runPool().map((_,i)=>i)),rfi:0,qpool:runQPool(),qi:0,last:performance.now(),shake:0,nextObs:1e9,review:!!(queue&&queue.length),queue,qTotal:queue?queue.length:0,flashG:0};
  ['#runover','#runpause','#runq','#runflash','#runtoast'].forEach(s=>$(s).hidden=true);$('#runpz').hidden=false;$('#runmutebtn').hidden=false;RFX.parts=[];
  runAudio.resume();runAudio.setParty(party);if(!runAudio.muted)runAudio.music(true);runAudio.sfx('start');
  runEnsure3D();if(run3dOn())RUN3D.reset(RUN);
  runHud();runNextGate();RUN.raf=requestAnimationFrame(runLoop);
  const sr=$('#runstage').getBoundingClientRect(),nav=document.querySelector('nav.bottom'),nb=nav&&nav.offsetParent?nav.offsetHeight:0,pad=document.querySelector('.run-pad'),ph=pad&&pad.offsetParent?pad.offsetHeight+10:0;
  if(sr.top<0||sr.bottom+ph>innerHeight-nb)window.scrollBy(0,sr.top-8)}
function runAlive(R){return R&&RUN===R&&!R.over&&$('#runcv')}
function runNextGate(){const R=RUN;if(!runAlive(R))return;$('#runlanes').hidden=true;$('#runflash').hidden=true;R.objs=[];R.gate=null;R.wait=false;R.nextObs=1e9;
  let it;
  if(R.review){const nx=R.queue.shift();if(!nx)return runEnd();R.qDone=R.qTotal-R.queue.length;if(nx.k==='q')return runBoss(nx.q);it=nx.it}
  else{if(R.gN>0&&R.gN%RUN_BOSS===0&&!R.bossDone){R.bossDone=true;return runBoss()}R.bossDone=false;
    const pool=runPool();if(!pool.length)return runEnd();if(R.rfi>=R.rfOrder.length){R.rfOrder=shuffle(pool.map((_,i)=>i));R.rfi=0}it=pool[R.rfOrder[R.rfi++]]}
  const opts=shuffle([it[1],...shuffle(it[2]).slice(0,2)]);R.gate={it,opts,ok:opts.indexOf(it[1]),z:null,res:null,pick:null,t:0};R.phase='read';R.lane=1;R.ward=(it&&it[3])||R.ward;runHud();
  const rd=$('#runread');rd.hidden=false;const lab=R.review?`Review ${R.qDone} of ${R.qTotal}`:`Gate ${R.gN+1}`;
  rd.innerHTML=`<div class=run-rcard role=dialog aria-label="Gate question"><div class=run-rh><span class="pill c${it[3]}">Ch ${it[3]}</span><small>${lab} · no timer</small></div><h3>${esc(it[0])}</h3>
   <div class=run-ropts>${opts.map((o,i)=>`<button class="ro-opt l${i}${i===R.lane?' sel':''}" onclick="runPickLane(${i})" aria-label="Lane ${'ABC'[i]}: ${esc(o)}"><em>${'ABC'[i]}</em><span>${esc(o)}</span></button>`).join('')}</div>
   <div class=run-rgo><button class="btn primary" onclick="runGo()">Run lane <span id=rgolane>${'ABC'[R.lane]}</span> ▶</button><small>Tap an answer to run into its lane. You can still switch lanes while running.</small></div></div>`;
  const b=rd.querySelector('.ro-opt.sel');if(b)b.focus({preventScroll:true})}
function runSel(d){const R=RUN;if(!R)return;R.lane=Math.max(0,Math.min(2,R.lane+d));document.querySelectorAll('.ro-opt').forEach((b,k)=>b.classList.toggle('sel',k===R.lane));const g=$('#rgolane');if(g)g.textContent='ABC'[R.lane];
  const b=document.querySelector('.ro-opt.sel');if(b)b.focus({preventScroll:true})}
function runPickLane(i){const R=RUN;if(!R||R.over||R.paused)return;if(R.phase==='read'){R.lane=i;runGo();return}if(R.phase==='approach'){R.lane=i;runLanesPaint()}}
function runGo(){const R=RUN;if(!R||R.phase!=='read'||R.paused)return;R.phase='approach';$('#runread').hidden=true;R.gate.z=34;R.nextObs=R.sp.obs&&!R.review?R.t+.9:1e9;
  $('#runlanes').hidden=false;R._lp=-1;runLanesPaint();R.last=performance.now();$('#runstage').focus?.({preventScroll:true})}
function runLanesPaint(){const R=RUN,L=$('#runlanes');if(!R||!R.gate||!L||L.hidden||R._lp===R.lane)return;R._lp=R.lane;
  L.innerHTML=`<div class=rl-q>${esc(R.gate.it[0])}</div><div class=rl-row>${R.gate.opts.map((o,i)=>`<button class="rl l${i}${R.lane===i?' here':''}" onclick="runPickLane(${i})" tabindex=-1><em>${'ABC'[i]}</em><span>${esc(o)}</span></button>`).join('')}</div>`}
function runBoss(q){const R=RUN;q=q||R.qpool[R.qi++%Math.max(1,R.qpool.length)];if(!q)return runNextGate();R.phase='boss';const bt=TOPIC(q.tp);if(bt&&bt.ch)R.ward=bt.ch;runHud();const box=$('#runq');box.hidden=false;
  const rule=R.review?'Review question · no hearts at stake.':`Right: +1 heart (max ${RUN_HEARTS}) and +300. Wrong: −1 heart.`;
  box.innerHTML=`<div class=run-qcard role=dialog aria-label="Boss question"><div class=run-qh><b tabindex=-1>👑 Boss question</b><small>${rule}</small></div><div id=runqq></div></div>`;box.scrollTop=0;
  box.querySelector('.run-qh b').focus({preventScroll:true});
  renderQ(q,$('#runqq'),{onDone:(s,m)=>{if(!runAlive(R))return;R.qN++;const ok=s>=m;if(ok){R.qOK++;R.score+=300;if(!R.review&&R.hearts<RUN_HEARTS){R.hearts=Math.min(RUN_HEARTS,R.hearts+1);R.heartPulse='gain';runAudio.sfx('heart')}runFx('ok');runFlash('ok');runAudio.sfx('correct')}else{R.missQ.push(q);if(!R.review){R.hearts--;R.heartPulse='loss';R.shake=runRM()?0:.3;R.hitstop=runRM()?0:.18}runFx('bad');runFlash('bad');runAudio.sfx('wrong')}runHud();
    const b=document.createElement('div');b.className='pager run-qnext';const dead=R.hearts<=0;b.innerHTML=`<span class=small>${ok?'Boss cleared.':'Read the rationale, then continue.'}</span><button class="btn primary">${dead?'See summary':'Keep running →'}</button>`;
    b.querySelector('button').onclick=()=>{box.hidden=true;if(R.hearts<=0)return runEnd();runNextGate()};$('#runqq').appendChild(b)}})}
function runPause(force){const R=RUN;if(!R||R.over||R.phase==='boss')return;R.paused=force!=null?!!force:!R.paused;const p=$('#runpause');if(!p)return;p.hidden=!R.paused;
  if(R.paused)p.querySelector('.btn.primary').focus({preventScroll:true});else{R.last=performance.now();const b=document.querySelector('#runread:not([hidden]) .ro-opt.sel,#runflash:not([hidden]) button');if(b)b.focus({preventScroll:true})}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&RUN&&!RUN.over&&$('#runcv'))runPause(true)});
document.addEventListener('keydown',e=>{const R=RUN;if(!$('#runcv')||!R||R.over)return;const tg=e.target;
  if(e.metaKey||e.ctrlKey||e.altKey||(tg&&tg.closest&&(tg.closest('#runq')||tg.matches('input,select,textarea'))))return;
  const key=e.key,lk=key.length===1?key.toLowerCase():key;
  if(lk==='p'||key==='Escape'){if(R.phase!=='boss'){e.preventDefault();runPause()}return}
  if(R.paused)return;const abc={a:0,b:1,c:2,'1':0,'2':1,'3':2}[lk];
  if(R.phase==='read'){if(abc!=null){e.preventDefault();runPickLane(abc)}else if(key==='ArrowLeft'||key==='ArrowRight'||key==='ArrowUp'||key==='ArrowDown'){e.preventDefault();runSel(key==='ArrowLeft'||key==='ArrowUp'?-1:1)}
    else if(key===' '||key==='Enter'){if(tg&&tg.classList&&tg.classList.contains('ro-opt'))return;e.preventDefault();runGo()}return}
  if(R.phase==='result'){if(R.wait&&(key===' '||key==='Enter')){e.preventDefault();runContinue()}return}
  if(R.phase!=='approach')return;if(abc!=null){e.preventDefault();runPickLane(abc);return}
  const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',' ':'U',w:'U',ArrowDown:'D',s:'D'}[lk];if(!k)return;e.preventDefault();runKey(k)});
(()=>{let sx=0,sy=0,st=0,on=false;
  document.addEventListener('pointerdown',e=>{if(!e.target.closest||!e.target.closest('#runcv'))return;on=true;sx=e.clientX;sy=e.clientY;st=performance.now()});
  document.addEventListener('pointerup',e=>{if(!on)return;on=false;const R=RUN;if(!R||R.over||R.paused)return;const dx=e.clientX-sx,dy=e.clientY-sy,m=Math.max(Math.abs(dx),Math.abs(dy));
    if(m>=28)return runPad(Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'U':'D'));
    if(m<12&&performance.now()-st<400){const cv=$('#runcv'),r=cv.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width;if(fx<.36)runPad('L');else if(fx>.64)runPad('R')}})})();
function runPad(k){const R=RUN;if(!R||R.over||R.paused)return;if(R.phase==='read'){if(k==='L'||k==='R')runSel(k==='L'?-1:1);return}runKey(k)}
function runKey(k){const R=RUN;if(!R||R.over||R.paused||R.phase!=='approach')return;
  if(k==='L')R.lane=Math.max(0,R.lane-1);if(k==='R')R.lane=Math.min(2,R.lane+1);if(k==='U'&&R.y<=.01){R.vy=9.5;R.slide=0}if(k==='D'){R.slide=.75;if(R.y>0)R.vy=-14}runLanesPaint()}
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
  const mb=$('#runmutebtn');if(mb)mb.textContent=runAudio.muted?'🔇':'🔊'}
function runScoreRoll(){const sc=$('#runscore');if(!sc){return}const step=()=>{const sc2=$('#runscore');if(!sc2){return}const t=+sc2.dataset.t||0;const cur=+(sc2.textContent.replace(/[^\d]/g,''))||0;if(cur===t){sc2._roll=0;return}const d=t-cur,n=cur+Math.sign(d)*Math.max(1,Math.ceil(Math.abs(d)/6));sc2.textContent=(Math.sign(d)>0?Math.min(n,t):Math.max(n,t));sc2._roll=requestAnimationFrame(step)};sc._roll=requestAnimationFrame(step)}
function runToast(html,ms){const f=$('#runtoast');if(!f)return;f.hidden=false;f.innerHTML=html;clearTimeout(f._t);f._t=setTimeout(()=>{f.hidden=true},ms||1100)}
function runHit(){const R=RUN;if(R.inv>0)return;R.inv=1.3;R.shake=runRM()?0:.3;R.hitstop=runRM()?0:.12;R.streak=0;
  R.score=Math.max(0,R.score-50);runToast('Bumped a cart · −50 points, streak reset');runFx('hit');runFlash('hit');runAudio.sfx('obstacle');runHud()}
function runResolve(){const R=RUN,g=R.gate;R.phase='result';R.gN++;g.pick=R.lane;const ok=g.pick===g.ok;g.res=ok?'ok':'bad';g.t=0;$('#runlanes').hidden=true;
  const cv=$('#runcv'),pc=runProj(g.pick,1.6,cv._w,cv._h),fb=$('#runflash');fb.hidden=false;
  if(ok){R.gOK++;const prevTier=runTier(R.streak);R.streak++;R.best=Math.max(R.best,R.streak);const tier=runTier(R.streak),mult=tier.mult;R.score+=100*mult;
    if(!runRM()&&!run3dOn()){burst(pc.x,pc.y-90,'#34D399',26,220);burst(pc.x,pc.y-90,'#FDE047',12,180)}runFx('ok');runFlash('ok');runAudio.sfx('correct');
    if(tier!==prevTier&&tier.mult>1){runToast(`🔥 ${tier.name} · ×${tier.mult}`,1000);runAudio.sfx('combo')}
    fb.className='run-fb ok';fb.innerHTML=`<b class=fb-ic>✓</b><div><b>Correct · +${100*mult}${mult>1?' (×'+mult+')':''}</b><small>${esc(g.it[1])}</small></div>`;Gx.award(1,1,null);
    setTimeout(()=>{if(runAlive(R)&&R.phase==='result'&&R.gate===g)runNextGate()},1150)}
  else{R.streak=0;R.missRF.push({it:g.it,pick:g.opts[g.pick]});if(!R.review){R.hearts--;R.heartPulse='loss';R.shake=runRM()?0:.28;R.hitstop=runRM()?0:.18}R.wait=true;runFx('bad');runFlash('bad');runAudio.sfx('wrong');
    fb.className='run-fb bad';fb.innerHTML=`<b class=fb-ic>✗</b><div><b>Not quite: ${esc(g.it[0])}</b><small>You chose <s>${esc(g.opts[g.pick])}</s></small><small>Answer: <b>${esc(g.it[1])}</b> · Ch ${g.it[3]} ${esc(g.it[4])}</small></div><button class="btn primary" onclick="runContinue()">${R.hearts<=0?'See summary':'Continue ▶'}</button>`;
    Gx.award(0,1,null);fb.querySelector('button').focus({preventScroll:true})}
  runHud()}
function runContinue(){const R=RUN;if(!R||!R.wait||R.paused)return;R.wait=false;if(R.hearts<=0)return runEnd();runNextGate()}
function runLoop(now){const R=RUN;if(!R||R.over)return;if(!$('#runcv')){R.over=true;return}R.raf=requestAnimationFrame(runLoop);
  const dt=Math.min(.05,Math.max(0,(now-R.last)/1000));R.last=now;if(R.paused||R.phase==='boss')return;const rm=runRM();
  // hit-stop: briefly freeze forward travel after a wrong answer / obstacle for punch (off in reduced motion)
  R.hitstop=Math.max(0,(R.hitstop||0)-dt);const frozen=R.hitstop>0;
  const combo=runTier(R.streak).mult,ramp=(combo-1)*2.4;                       // gentle speed ramp with the combo
  let spd=R.phase==='approach'?R.sp.spd+ramp+Math.min(R.sp.obs?10:4,R.gN*.4):R.phase==='result'?(R.wait?5:R.sp.spd*.8):6;
  if(frozen)spd*=.06;R.t+=dt;const dz=spd*dt*.5;R.dist+=dz;R.step+=dz*1.15;
  // critically damped spring toward target lane (smooth, no overshoot); stiffer when reduced motion
  const k=rm?420:190,d=2*Math.sqrt(k);R.vx+=(k*(R.lane-R.x)-d*R.vx)*dt;R.x+=R.vx*dt;if(Math.abs(R.lane-R.x)<.002&&Math.abs(R.vx)<.01){R.x=R.lane;R.vx=0}
  const wasAir=R.y>0;R.vy-=28*dt;R.y=Math.max(0,R.y+R.vy*dt);if(R.y===0){R.vy=Math.max(0,R.vy);if(wasAir)R.land=.18}
  R.slide=Math.max(0,R.slide-dt);R.inv=Math.max(0,R.inv-dt);R.shake=Math.max(0,R.shake-dt);R.land=Math.max(0,R.land-dt);
  if(R.phase==='approach'){const g=R.gate;
    if(R.t>=R.nextObs&&g.z>14){const high=Math.random()<.45;R.objs.push({k:high?'high':'low',lane:Math.random()<.5?0:2,z:Math.min(g.z-7,30)});R.nextObs=R.t+(R.sp.obs===2?1.1:1.7)}
    for(const o of R.objs)o.z-=dz;g.z-=dz;const pl=Math.round(R.x);
    for(const o of R.objs){if(o.hit||o.z>1.9||o.z<.5||o.lane!==pl)continue;if((o.k==='low'&&R.y<.9)||(o.k==='high'&&R.slide<=0)){o.hit=true;runHit();if(R.over)return}}
    R.objs=R.objs.filter(o=>o.z>.3);if(g.z<=1.3)runResolve()}
  else if(R.phase==='result'&&R.gate){R.gate.z-=dz;R.gate.t+=dt;for(const o of R.objs)o.z-=dz}
  runRender(R)}
function runAnsOf(q){try{
  if(q.o){const c=q.o.filter(o=>o[1]);return{a:c.map(o=>runTxt(o[0])).join('; '),w:runTxt(c[0]&&c[0][2])}}
  if(q.fmt==='num')return{a:`${q.ans} ${q.unit||''}`,w:runTxt(q.hint||q.st)};
  if(q.fmt==='bow'){const c=q.c.find(x=>x[1]);return{a:runTxt(c[0]),w:runTxt(c[2])}}
  if(q.b){return{a:q.b.map(bl=>runTxt((bl.find(x=>x[1])||[''])[0])).join(' · '),w:runTxt((q.b[0].find(x=>x[1])||[])[2])}}
  if(q.p){const c=q.p.filter(x=>typeof x!=='string'&&x[1]);return{a:c.map(x=>runTxt(x[0])).join('; '),w:runTxt(c[0]&&c[0][2])}}
  if(q.rows){return{a:q.rows.map(r=>runTxt(r[0])+': '+[].concat(r[1]).map(i=>q.cols[i]).join(', ')).join('; '),w:runTxt(q.st)}}
  }catch(e){}return{a:'',w:runTxt(q.st)}}
function runEnd(){const R=RUN;if(!R||R.over)return;R.over=true;cancelAnimationFrame(R.raf);runAudio.music(false);if(!$('#runover'))return;RUN_LAST=R;
  const best=store.get('runbest',{});const sc=Math.floor(R.score);const nb=!R.review&&sc>(best[R.th]||0);if(nb){best[R.th]=sc;store.set('runbest',best)}
  ['#runlanes','#runq','#runread','#runflash','#runtoast','#runpause','#runpz','#runmutebtn'].forEach(s=>$(s).hidden=true);
  const tot=R.gN+R.qN,ok=R.gOK+R.qOK,acc=tot?Math.round(ok/tot*100):0,nm=R.missRF.length+R.missQ.length;
  const head=R.review?(nm?'Review done':'Review done · all correct'):R.hearts<=0?'Out of hearts':'Run ended';
  const miss=R.missRF.map(m=>`<li><span class="pill c${m.it[3]}">Ch ${m.it[3]}</span><b>${esc(m.it[0])}</b><span>You chose <s>${esc(m.pick)}</s> → Answer: <b>${esc(m.it[1])}</b></span><small>Source: Ch ${m.it[3]} ${esc(m.it[4])}</small></li>`).join('')
    +R.missQ.map(q=>{const a=runAnsOf(q),t=TOPIC(q.tp),s=runTxt(q.stem);return `<li><span class="pill ${t?CH[t.ch].cls:''}">👑 Boss${t?' · Ch '+t.ch:''}</span><b>${esc(s.length>220?s.slice(0,217)+'…':s)}</b>${a.a?`<span>Answer: <b>${esc(a.a.length>260?a.a.slice(0,257)+'…':a.a)}</b></span>`:''}${a.w?`<small>Why: ${esc(a.w)}</small>`:''}${q.src?`<small>Source: ${esc(q.src)}</small>`:''}</li>`}).join('');
  const o=$('#runover');o.hidden=false;
  o.innerHTML=`<div class="run-card wide run-sum" role=dialog aria-label="Run summary"><small class=run-sum-k>${head}</small><h2>${nb?'🏆 New best · ':''}${sc} <small>points</small></h2>
  <div class=run-stats><div><b>${R.gOK}/${R.gN}</b><small>Gates</small></div><div><b>${R.qOK}/${R.qN}</b><small>Boss</small></div><div><b>${acc}%</b><small>Accuracy</small></div><div><b>${R.best}</b><small>Best streak</small></div></div>
  ${nm?`<h3 class=run-mh>Missed (${nm})</h3><ol class=run-miss>${miss}</ol>`:`<p class=run-clean>${tot?'No misses this run.':'No questions answered yet.'}</p>`}
  <div class=qbtns>${nm?`<button class="btn primary big" onclick="runStart(true)">Review these (${nm})</button>`:''}<button class="btn${nm?'':' primary big'}" onclick="runStart()">Run again</button><button class=btn onclick="location.hash='home'">Home</button></div></div>`;
  o.scrollTop=0;o.querySelector('.qbtns .btn').focus({preventScroll:true})}
/* drawing — layered 2.5D renderer: parallax backdrop, perspective world objects, shaded sprites, glow, particles, speed lines, vignette */
const RFX={parts:[]};let RUN_GZ=-99;
function runWrap(c,t,x,y,mw,lh,max){const w=String(t).split(' ');let line='',lines=[];for(const x0 of w){const tst=line?line+' '+x0:x0;if(c.measureText(tst).width>mw&&line){lines.push(line);line=x0}else line=tst}lines.push(line);
  if(lines.length>(max||3)){lines=lines.slice(0,max||3);lines[lines.length-1]+='…'}lines.forEach((l,i)=>c.fillText(l,x,y+(i-(lines.length-1)/2)*lh))}
function runProj(lane,z,W,H){const hz=H*.40,d=7;const s=d/(z+d);const y=hz+(H-hz)*s;const x=W/2+(lane-1)*Math.min(W,H*1.6)*.26*s;return {x,y,s}}
function burst(x,y,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(spd||260)*(.4+Math.random());RFX.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,life:1,col,r:2+Math.random()*4})}}
function runDrawIdle(once){if(!$('#runcv')||(RUN&&!RUN.over))return;const th=store.get('runtheme','hall');const now=performance.now()/1000;
  const idle={th,T:RUN_THEMES[th],x:1,vx:0,lane:1,y:0,slide:0,land:0,objs:[],dist:runRM()?0:now*2,step:runRM()?0:now*2.3,t:runRM()?0:now,inv:0,shake:0,phase:'idle'};
  if(run3dOn()){if(RUN3D.theme!==th)RUN3D.setTheme(th);RUN3D.frame(idle)}else runDraw(idle);
  cancelAnimationFrame(runDrawIdle._r);if(!once&&!runRM()&&!$('#runover').hidden&&!RUN)runDrawIdle._r=requestAnimationFrame(()=>runDrawIdle())}
/* ----- renderer dispatch: 3D (Three.js) when ready, else the 2.5D canvas renderer ----- */
function run3dOn(){return !!(RUN3D&&RUN3D.ready)}
function runRender(R){if(run3dOn()){if(RUN3D.theme!==R.th)RUN3D.setTheme(R.th);RUN3D.frame(R)}else runDraw(R)}
function runFx(kind){if(run3dOn())RUN3D.fx(kind)}
function runDraw(R){const cv=$('#runcv');if(!cv||!R)return;RUN_GZ=R.gate&&R.gate.z!=null&&(R.phase==='approach'||R.phase==='result')?R.gate.z:-99;const c=cv.getContext('2d'),W=cv._w,H=cv._h,th=R.th,hz=H*.40,rm=runRM(),t=rm?0:(R.t||0),D=R.dist||0;
  const moving=R.phase==='approach';c.save();c.clearRect(0,0,W,H);
  if(R.shake>0&&!rm)c.translate((Math.random()-.5)*12*R.shake,(Math.random()-.5)*12*R.shake);
  if(th==='hall')bgHall(c,W,H,hz,D,t);else if(th==='body')bgBody(c,W,H,hz,D,t);else bgCity(c,W,H,hz,D,t);
  // lane strips: brighter for the lane you are in
  if(R.phase==='approach'||R.phase==='read'){['#6366F1','#EC4899','#14B8A6'].forEach((col,l)=>{const a=runProj(l-.46,34,W,H),b=runProj(l+.46,34,W,H),cc=runProj(l+.46,.5,W,H),d=runProj(l-.46,.5,W,H);
    const g=c.createLinearGradient(0,a.y,0,cc.y);g.addColorStop(0,col+'00');g.addColorStop(1,col+(R.lane===l?(moving?'70':'44'):'22'));c.fillStyle=g;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(cc.x,cc.y);c.lineTo(d.x,d.y);c.fill()})}
  const items=[...(R.objs||[])];if(R.gate&&R.gate.z!=null&&(R.phase==='approach'||R.phase==='result'))items.push({k:'gate',z:R.gate.z});items.sort((a,b)=>b.z-a.z);
  const pp=runProj(R.x,1.2,W,H),u=120*pp.s*(H/560);let drewP=false;
  const player=()=>{drewP=true;shadow(c,pp.x,pp.y,u*.55*(1-Math.min(.6,R.y*.12)),u*.13);if(!(R.inv>0&&Math.floor(R.inv*10)%2))drawPlayer(c,R,pp.x,pp.y-R.y*u*.6,u,rm)};
  for(const o of items){if(o.z<.3||o.z>46)continue;if(!drewP&&o.z<1.2)player();if(o.k==='gate'){drawGate(c,o.z,W,H,R,t);continue}const p=runProj(o.lane,o.z,W,H);const uu=120*p.s*(H/560);
    shadow(c,p.x,p.y,uu*.7,uu*.16);if(o.k==='low')obsLow(c,th,p.x,p.y,uu,t);else obsHigh(c,th,p.x,p.y,uu,t)}
  if(!drewP)player();
  if(moving&&!rm){c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.5;c.globalAlpha=.22;for(let i=0;i<16;i++){const a=(i*137.5)%360*Math.PI/180,r0=W*.22+((R.t*700+i*97)%(W*.6));c.beginPath();c.moveTo(W/2+Math.cos(a)*r0,hz+Math.sin(a)*r0*.6);c.lineTo(W/2+Math.cos(a)*(r0+50),hz+Math.sin(a)*(r0+50)*.6);c.stroke()}c.globalAlpha=1}
  if(!rm&&RFX.parts.length){const dt=1/60;RFX.parts=RFX.parts.filter(q=>q.life>0);for(const q of RFX.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=520*dt;q.life-=dt*1.6;c.globalAlpha=Math.max(0,q.life);c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}c.globalAlpha=1}
  const vg=c.createRadialGradient(W/2,H*.55,Math.min(W,H)*.38,W/2,H*.55,Math.max(W,H)*.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.36)');c.fillStyle=vg;c.fillRect(-20,-20,W+40,H+40);
  c.restore()}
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
  c.fillStyle='#fff';c.font=`800 ${u*.24}px Inter,system-ui`;c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=4;c.fillText('▼ SLIDE',x,(top+bot)/2);c.shadowBlur=0;c.restore()}
/* --- HOSPITAL HALLWAY: back wall with window light, glossy floor, ceiling panels, doors, rails, hanging ward signs, depth fog --- */
const RUN_SIGNS=['ICU →','← 4 West','Radiology','Lab ↑','Burn Unit →','← Endoscopy'];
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
      if(fr.s>.2){c.fillStyle='rgba(255,255,255,.9)';c.font=`700 ${Math.max(8,18*fr.s)}px Inter,system-ui`;c.textAlign='center';c.textBaseline='alphabetic';c.fillText(String(400+i*2+(side<0?1:0)),(a.x+b.x)/2,a.y-4*fr.s)}
      const r1=P(side,z,.28),r2=P(side,zz+1.4,.28);c.strokeStyle='#94A3B8';c.lineWidth=Math.max(1,5*fr.s);c.beginPath();c.moveTo(r1.x,r1.y);c.lineTo(r2.x,r2.y);c.stroke()}
    const l1=P(0,z,1),l2=P(2,z,1),l3=P(2,z+.9,1),l4=P(0,z+.9,1);c.shadowColor='#fff';c.shadowBlur=16*fr.s;quad(c,l1,l2,l3,l4,'#FFFFFF');c.shadowBlur=0;
    const fp=runProj(1,z+.4,W,H);const pg=c.createRadialGradient(fp.x,fp.y,1,fp.x,fp.y,160*fp.s);pg.addColorStop(0,'rgba(255,255,255,.5)');pg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=pg;c.beginPath();c.ellipse(fp.x,fp.y,200*fp.s,60*fp.s,0,0,7);c.fill()}
  // hanging ward signs (slower rhythm than doors = readable depth cue)
  for(let i=0;i<3;i++){const z=((i*15-(D%15))+45)%45+.8;if(z<1.4||Math.abs(z-RUN_GZ)<5)continue;const s1=P(.25,z,.93),s2=P(1.75,z,.93),s3=P(1.75,z,.8),s4=P(.25,z,.8);const p=runProj(1,z,W,H);
    c.strokeStyle='#64748B';c.lineWidth=Math.max(1,3*p.s);c.beginPath();c.moveTo(s1.x+(s2.x-s1.x)*.2,s1.y);c.lineTo(s1.x+(s2.x-s1.x)*.2,P(1,z,1).y);c.moveTo(s1.x+(s2.x-s1.x)*.8,s1.y);c.lineTo(s1.x+(s2.x-s1.x)*.8,P(1,z,1).y);c.stroke();
    quad(c,s1,s2,s3,s4,'#1E3A8A');if(p.s>.16){c.fillStyle='#fff';c.font=`700 ${Math.max(8,30*p.s*(H/560))}px Inter,system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(RUN_SIGNS[(i+Math.floor(D/15)*3)%RUN_SIGNS.length],(s1.x+s2.x)/2,(s1.y+s3.y)/2)}}
  // depth fog at the horizon
  g=c.createLinearGradient(0,hz-H*.16,0,hz+H*.1);g.addColorStop(0,'rgba(224,231,255,0)');g.addColorStop(.6,'rgba(224,231,255,.45)');g.addColorStop(1,'rgba(224,231,255,0)');c.fillStyle=g;c.fillRect(0,hz-H*.16,W,H*.26)}
/* --- gate: neon arches, lettered badges, answer text on a panel once close; after the pass the picked arch turns green/red and the correct one shows green --- */
const RUN_LC=[['#818CF8','#4F46E5'],['#F472B6','#DB2777'],['#2DD4BF','#0D9488']];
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
    // answer panel inside the arch (readable once the gate is near)
    let fs=Math.round(26*p.s*(H/560));const pw=w*.86;if(fs>=10&&!res){const lw=String(g.opts[l]).split(' ');const fit=f=>{c.font=`700 ${f}px Inter,system-ui`;return lw.every(x=>c.measureText(x).width<=pw-f*.8)};while(fs>=10&&!fit(fs))fs--}
    if(fs>=10&&!res){const ph=fs*3.6,py=p.y-h*.5;c.fillStyle='rgba(15,23,42,.78)';c.beginPath();c.roundRect(p.x-pw/2,py-ph/2,pw,ph,fs*.4);c.fill();
      c.fillStyle='#fff';c.font=`700 ${fs}px Inter,system-ui`;runWrap(c,g.opts[l],p.x,py,pw-fs*.8,fs*1.15,3)}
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
const RUN_LANE_HEX=['#6366F1','#EC4899','#14B8A6'],RUN_LANE_HI=['#A5B4FC','#F9A8D4','#5EEAD4'];
function run3dSupported(){try{if(!window.WebGLRenderingContext)return false;const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl')||c.getContext('experimental-webgl'))}catch(e){return false}}
function run3dAddons(){
  // addons import the bare specifier "three" -> resolved by the importmap in template.html to RUN3D_URL (same module instance)
  const P=f=>import(RUN3D_ADD+f);const to=new Promise(r=>setTimeout(()=>r(null),7000));
  const all=Promise.all([P('postprocessing/EffectComposer.js'),P('postprocessing/RenderPass.js'),P('postprocessing/UnrealBloomPass.js'),P('postprocessing/OutputPass.js'),P('environments/RoomEnvironment.js')])
    .then(([a,b,c,d,e])=>({EffectComposer:a.EffectComposer,RenderPass:b.RenderPass,UnrealBloomPass:c.UnrealBloomPass,OutputPass:d.OutputPass,RoomEnvironment:e.RoomEnvironment})).catch(()=>null);
  return Promise.race([all,to])}
function runEnsure3D(){
  const st=$('#runstage');if(!st)return;
  if(RUN3D&&RUN3D.ready){RUN3D.attach();const h=parseInt(st.style.height)||st.clientHeight;RUN3D.resize(st.clientWidth,h);return}
  if(RUN3D_state==='loading'||RUN3D_state==='failed')return;
  if(!run3dSupported()){RUN3D_state='failed';return}
  RUN3D_state='loading';
  import(RUN3D_URL).then(THREE=>run3dAddons().then(AD=>{
    if(!$('#runstage')){RUN3D_state='idle';return}
    try{
      RUN3D=makeRun3D(THREE,AD);RUN3D.ready=true;RUN3D_state='ready';RUN3D.attach();
      const s=$('#runstage'),h=parseInt(s.style.height)||s.clientHeight;RUN3D.resize(s.clientWidth,h);
      RUN3D.setTheme(store.get('runtheme','hall'));
      if(RUN&&!RUN.over)RUN3D.reset(RUN);else{cancelAnimationFrame(runDrawIdle._r);runDrawIdle()}
    }catch(e){console.warn('Code Run 3D init failed, using 2.5D',e);RUN3D=null;RUN3D_state='failed'}
  })).catch(()=>{RUN3D=null;RUN3D_state='failed'});
}
function makeRun3D(THREE,AD){
  const LANEW=1.9,ZU=1.3,JUMPU=1.5;               // world units per lane / per game-z / per game-y
  const SEG=6,PER=4,PERIOD=SEG*PER,NI=17;          // scenery segment, pattern period (segments), instanced segments
  const HALF=LANEW*1.5,WALLX=4.35,CEIL=4.1;
  const stageEl=()=>document.querySelector('#runstage');
  const cv=document.createElement('canvas');cv.id='runcv3d';cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:1;border-radius:inherit';
  const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0b1220,16,62);scene.background=new THREE.Color(0x0b1220);
  const camera=new THREE.PerspectiveCamera(58,16/9,.1,320);
  const DISPOSE=[];const trk=o=>{DISPOSE.push(o);return o};
  const C=h=>new THREE.Color(h);
  // ---- image-based lighting: soft studio reflections on chrome, glossy floor, clearcoat shoes
  if(AD&&AD.RoomEnvironment){try{const pm=new THREE.PMREMGenerator(renderer);scene.environment=trk(pm.fromScene(new AD.RoomEnvironment(),.04).texture);pm.dispose();scene.environmentIntensity=.5}catch(e){}}
  // ---- lights: hemisphere fill, warm key from camera side (lights the runner's back), coloured rim from ahead (silhouette edge)
  const hemi=new THREE.HemisphereLight(0xdbeafe,0x1e1b2e,.9);scene.add(hemi);
  const key=new THREE.DirectionalLight(0xfff1e0,1.6);key.position.set(3,9,9);scene.add(key);
  const rim=new THREE.DirectionalLight(0x8b5cf6,2.4);rim.position.set(-3,14,-5);scene.add(rim);
  const rim2=new THREE.DirectionalLight(0x22d3ee,1.4);rim2.position.set(5,12,-4);scene.add(rim2);
  // ---- post: bloom (threshold high so only emissive light sources glow)
  let composer=null,bloom=null,bloomBase=.7;
  if(AD&&AD.EffectComposer){try{composer=new AD.EffectComposer(renderer);composer.addPass(new AD.RenderPass(scene,camera));bloom=new AD.UnrealBloomPass(new THREE.Vector2(256,256),bloomBase,.4,1.05);composer.addPass(bloom);composer.addPass(new AD.OutputPass())}catch(e){composer=null;bloom=null}}
  // ---- material helpers
  const mat=(c,o={})=>trk(new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:.05},o)));
  const phys=(c,o={})=>trk(new THREE.MeshPhysicalMaterial(Object.assign({color:c,roughness:.6},o)));
  const emat=(c,i,o={})=>trk(new THREE.MeshStandardMaterial(Object.assign({color:c,emissive:C(c),emissiveIntensity:i==null?1.5:i,roughness:.4,metalness:0},o)));
  const basic=(c,o={})=>trk(new THREE.MeshBasicMaterial(Object.assign({color:c},o)));
  const chrome=mat(0xe2e8f0,{metalness:1,roughness:.22});
  // ---- canvas textures
  function ctex(w,h,draw,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=trk(new THREE.CanvasTexture(c));if(o.srgb!==false)t.colorSpace=THREE.SRGBColorSpace;if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(o.rep[0],o.rep[1])}t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
  const noise=(x,w,h,a,n)=>{for(let i=0;i<n;i++){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*a})`;x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}};
  const GLOW=ctex(128,128,(x)=>{const g=x.createRadialGradient(64,64,1,64,64,63);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const SHADOW=ctex(128,128,(x)=>{const g=x.createRadialGradient(64,64,1,64,64,63);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(.6,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const blob=(r,op)=>{const m=new THREE.Mesh(trk(new THREE.PlaneGeometry(r,r*.8)),trk(new THREE.MeshBasicMaterial({map:SHADOW,transparent:true,depthWrite:false,opacity:op==null?1:op})));m.rotation.x=-Math.PI/2;m.position.y=.015;m.renderOrder=1;return m};
  const glowSprite=(hex,size,op)=>{const m=new THREE.Mesh(trk(new THREE.PlaneGeometry(size,size)),trk(new THREE.MeshBasicMaterial({map:GLOW,color:hex,transparent:true,opacity:op==null?1:op,depthWrite:false,blending:THREE.AdditiveBlending})));return m};
  // floor textures per world
  const TEX={
    hall:ctex(512,512,(x,w,h)=>{x.fillStyle='#2a3444';x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=`hsl(215,22%,${30+Math.random()*4}%)`;x.fillRect(i*128+2,j*128+2,124,124)}noise(x,w,h,.06,9000);x.strokeStyle='rgba(10,15,25,.55)';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,h);x.stroke();x.beginPath();x.moveTo(0,i*128);x.lineTo(w,i*128);x.stroke()}},{rep:[2,40]}),
    body:ctex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#5b0f1f');g.addColorStop(.5,'#9f1239');g.addColorStop(1,'#5b0f1f');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='rgba(254,205,211,.25)';x.lineWidth=2;for(let i=0;i<26;i++){x.beginPath();let px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(let k=0;k<6;k++){px+=(Math.random()-.5)*90;py+=Math.random()*80;x.lineTo(px,py)}x.stroke()}noise(x,w,h,.08,6000)},{rep:[2,30]}),
    city:ctex(512,512,(x,w,h)=>{x.fillStyle='#24242c';x.fillRect(0,0,w,h);noise(x,w,h,.16,26000);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<8;i++)x.fillRect(Math.random()*w,Math.random()*h,60+Math.random()*120,8+Math.random()*12)},{rep:[3,36]})};
  // ---- floor (glossy, scrolls by texture offset)
  const FLEN=220;
  const floorMat=mat(0xffffff,{map:TEX.hall,roughness:.18,metalness:.05});
  const floor=new THREE.Mesh(trk(new THREE.PlaneGeometry(WALLX*2,FLEN)),floorMat);floor.rotation.x=-Math.PI/2;floor.position.set(0,0,-FLEN/2+12);scene.add(floor);
  // lane guides: thin glowing lines + a soft glow under each line
  const laneMat=emat(0x38bdf8,1.25);const laneLines=[];
  [-.5,.5].forEach(l=>{const d=new THREE.Mesh(trk(new THREE.BoxGeometry(.05,.012,FLEN)),laneMat);d.position.set(l*LANEW,.006,-FLEN/2+12);scene.add(d);laneLines.push(d)});
  const curbMat=emat(0x38bdf8,.9);[-1,1].forEach(s=>{const r=new THREE.Mesh(trk(new THREE.BoxGeometry(.12,.08,FLEN)),curbMat);r.position.set(s*(HALF+.12),.04,-FLEN/2+12);scene.add(r);laneLines.push(r)});
  // ---- instancing helper: periodic scenery that lives in a group slid modulo PERIOD
  const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=new THREE.Vector3(),_s=new THREE.Vector3();
  function inst(parent,geo,material,list){const im=new THREE.InstancedMesh(geo,material,list.length);
    list.forEach((t,i)=>{_p.set(t[0],t[1],t[2]);_e.set(t[3]||0,t[4]||0,t[5]||0);_q.setFromEuler(_e);_s.set(t[6]||1,t[7]==null?(t[6]||1):t[7],t[8]==null?(t[6]||1):t[8]);_m.compose(_p,_q,_s);im.setMatrixAt(i,_m)});
    im.instanceMatrix.needsUpdate=true;im.frustumCulled=false;parent.add(im);return im}
  const segZ=i=>12-i*SEG;                           // segment i spans z in (segZ-SEG, segZ]
  // ---- WORLD: hospital hallway ------------------------------------------------
  const W={};let wardMats={};
  function buildHall(){const g=new THREE.Group();g.visible=false;scene.add(g);const deco=new THREE.Group();g.add(deco);
    const wallTex=ctex(512,512,(x,w,h)=>{x.fillStyle='#e8edf3';x.fillRect(0,0,w,h);x.fillStyle='#d5dde7';x.fillRect(0,h*.62,w,h*.38);x.fillStyle='#9aa8b8';x.fillRect(0,h*.6,w,6);x.fillStyle='#7c8a9c';x.fillRect(0,h*.95,w,h*.05);noise(x,w,h,.04,5000)},{rep:[FLEN/SEG/2,1]});
    const wallMat=mat(0xffffff,{map:wallTex,roughness:.75});wardMats.wall=wallMat;
    [-1,1].forEach(s=>{const wl=new THREE.Mesh(trk(new THREE.PlaneGeometry(FLEN,CEIL)),wallMat);wl.rotation.y=-s*Math.PI/2;wl.position.set(s*WALLX,CEIL/2,-FLEN/2+12);g.add(wl);
      const rail=new THREE.Mesh(trk(new THREE.CylinderGeometry(.045,.045,FLEN,10)),chrome);rail.rotation.x=Math.PI/2;rail.position.set(s*(WALLX-.1),1.0,-FLEN/2+12);g.add(rail);
      const strip=new THREE.Mesh(trk(new THREE.BoxGeometry(.04,.05,FLEN)),null);strip.position.set(s*(WALLX-.03),.12,-FLEN/2+12);g.add(strip);(wardMats.strips=wardMats.strips||[]).push(strip)});
    const ceilTex=ctex(256,256,(x,w,h)=>{x.fillStyle='#3a4556';x.fillRect(0,0,w,h);x.strokeStyle='rgba(15,20,30,.6)';x.lineWidth=3;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke();noise(x,w,h,.05,1500)},{rep:[4,FLEN/2]});
    const ceil=new THREE.Mesh(trk(new THREE.PlaneGeometry(WALLX*2,FLEN)),mat(0xffffff,{map:ceilTex,roughness:.9}));ceil.rotation.x=Math.PI/2;ceil.position.set(0,CEIL,-FLEN/2+12);g.add(ceil);
    // periodic props
    const L={panel:[],doorJ:[],doorH:[],door:[],doorWin:[],doorLamp:[],bedF:[],bedM:[],bedP:[],bedH:[],pole:[],poleB:[],bag:[],mon:[],monS:[],chairS:[],chairB:[],bin:[],plant:[],sign:[]};
    for(let i=0;i<NI;i++){const z0=segZ(i),v=i%PER;
      L.panel.push([0,CEIL-.03,z0-SEG/2]);
      [-1,1].forEach(s=>{const dz=z0-(s<0?1.6:4.1),wx=s*(WALLX-.01);
        // door with frame, lit room-number lamp above it, small window
        L.doorJ.push([wx-s*.04,1.12,dz-.82]);L.doorJ.push([wx-s*.04,1.12,dz+.82]);L.doorH.push([wx-s*.04,2.3,dz]);L.door.push([wx-s*.02,1.1,dz]);L.doorWin.push([wx-s*.045,1.55,dz-.32]);L.doorLamp.push([wx-s*.07,2.55,dz]);
        const pz=z0-(s<0?4.3:1.5),px=s*(WALLX-.55);
        if((v+(s>0?1:0))%2===0){ // parked bed along the wall
          L.bedF.push([px,.55,pz,0,0,0,1]);L.bedM.push([px,.72,pz]);L.bedP.push([px,.86,pz-.78]);L.bedH.push([s*(WALLX-.55),.95,pz-1.02]);
        }else if(v===1||v===3){ // IV pole + chairs
          L.pole.push([px+s*.1,1.05,pz-.5]);L.poleB.push([px+s*.1,.05,pz-.5]);L.bag.push([px+s*.1,1.85,pz-.5]);
          L.chairS.push([s*(WALLX-.38),.46,pz+.4]);L.chairB.push([s*(WALLX-.16),.76,pz+.4]);L.chairS.push([s*(WALLX-.38),.46,pz+1.0]);L.chairB.push([s*(WALLX-.16),.76,pz+1.0]);
        }else{L.bin.push([px,.38,pz]);L.plant.push([px,.95,pz])}
        if((v+(s>0?2:0))%PER===0){L.mon.push([s*(WALLX-.06),2.05,pz,0,-s*Math.PI/2,0]);L.monS.push([s*(WALLX-.115),2.05,pz,0,-s*Math.PI/2,0])}
      });
      if(i%2===0)L.sign.push([(i/2)%2?HALF*.92:-HALF*.92,3.35,z0-SEG/2]);
    }
    const lampM=emat(0x38bdf8,2.4);(wardMats.lamps=[]).push(lampM);
    const ecg=ctex(256,160,(x,w,h)=>{x.fillStyle='#03140f';x.fillRect(0,0,w,h);x.strokeStyle='#34d399';x.lineWidth=5;x.shadowColor='#34d399';x.shadowBlur=10;x.beginPath();let px=0;x.moveTo(0,h*.55);while(px<w){x.lineTo(px+20,h*.55);x.lineTo(px+28,h*.2);x.lineTo(px+36,h*.8);x.lineTo(px+44,h*.55);px+=64}x.stroke();x.fillStyle='#fbbf24';x.font='bold 30px system-ui';x.fillText('98',w-58,40);x.fillStyle='#38bdf8';x.fillText('72',w-58,h-20)});
    inst(deco,trk(new THREE.BoxGeometry(1.5,.04,.7)),emat(0xf8fafc,3.2),L.panel);
    inst(deco,trk(new THREE.BoxGeometry(.08,2.3,.1)),mat(0x94a3b8,{metalness:.6,roughness:.3}),L.doorJ);
    inst(deco,trk(new THREE.BoxGeometry(.08,.12,1.74)),mat(0x94a3b8,{metalness:.6,roughness:.3}),L.doorH);
    inst(deco,trk(new THREE.BoxGeometry(.04,2.2,1.56)),phys(0x5b7fa6,{roughness:.35,clearcoat:.6}),L.door).userData.ward='door';
    inst(deco,trk(new THREE.BoxGeometry(.02,.5,.3)),emat(0xfef3c7,1.2),L.doorWin);
    inst(deco,trk(new THREE.BoxGeometry(.05,.14,.5)),lampM,L.doorLamp);
    inst(deco,trk(new THREE.BoxGeometry(.9,.12,2.0)),chrome,L.bedF);
    inst(deco,trk(new THREE.CapsuleGeometry(.12,1.7,4,8).rotateX(Math.PI/2).scale(3.4,1,1)),phys(0xf1f5f9,{roughness:.8,sheen:1,sheenColor:C(0xbfdbfe)}),L.bedM);
    inst(deco,trk(new THREE.CapsuleGeometry(.1,.4,4,8).rotateZ(Math.PI/2)),phys(0xffffff,{roughness:.9,sheen:1}),L.bedP);
    inst(deco,trk(new THREE.BoxGeometry(.86,.5,.06)),phys(0x64748b,{roughness:.4,clearcoat:.8}),L.bedH);
    inst(deco,trk(new THREE.CylinderGeometry(.025,.025,2.1,8)),chrome,L.pole);
    inst(deco,trk(new THREE.CylinderGeometry(.28,.3,.06,10)),chrome,L.poleB);
    inst(deco,trk(new THREE.CapsuleGeometry(.1,.22,4,10)),phys(0xbae6fd,{transparent:true,opacity:.75,roughness:.15,clearcoat:1,emissive:C(0x38bdf8),emissiveIntensity:.25}),L.bag);
    inst(deco,trk(new THREE.BoxGeometry(.1,.62,.86)),mat(0x1f2937,{roughness:.4}),L.mon);
    inst(deco,trk(new THREE.PlaneGeometry(.74,.5)),trk(new THREE.MeshBasicMaterial({map:ecg,color:C(0xffffff).multiplyScalar(1.6),toneMapped:false})),L.monS);
    inst(deco,trk(new THREE.BoxGeometry(.5,.08,.5)),phys(0x0ea5e9,{roughness:.5,clearcoat:.4}),L.chairS).userData.ward='chair';
    inst(deco,trk(new THREE.BoxGeometry(.08,.55,.5)),phys(0x0ea5e9,{roughness:.5,clearcoat:.4}),L.chairB).userData.ward='chair';
    inst(deco,trk(new THREE.CylinderGeometry(.2,.17,.76,14)),mat(0xe2e8f0,{metalness:.5,roughness:.35}),L.bin);
    inst(deco,trk(new THREE.IcosahedronGeometry(.36,1)),mat(0x15803d,{roughness:.8,flatShading:true}),L.plant);
    // ward icon (small floating badge, one texture shared across instances; redrawn per chapter)
    const signCv=document.createElement('canvas');signCv.width=signCv.height=192;const signTex=trk(new THREE.CanvasTexture(signCv));signTex.colorSpace=THREE.SRGBColorSpace;
    const signs=L.sign.map(p=>{const m=new THREE.Mesh(trk(new THREE.PlaneGeometry(.62,.62)),trk(new THREE.MeshBasicMaterial({map:signTex,transparent:true,depthWrite:false,toneMapped:false})));m.position.set(p[0],p[1],p[2]);m.userData.baseY=p[1];m.userData.ph=p[2];deco.add(m);return m});
    return {g,deco,period:PERIOD,signs,signCv,signTex,fog:[0x0f1726,16,62],bg:0x0f1726,hemi:[0xc7d2fe,0x111827,.6],key:1.15,rim:[0x818cf8,1.6],rim2:[0x22d3ee,.9],exp:.95,env:.35,laneHex:null,dust:0xbfdbfe,dustOp:.35,bloom:.7}}
  // ---- WORLD: inside the body (vessel tunnel, drifting blood cells) ------------
  function buildBody(){const g=new THREE.Group();g.visible=false;scene.add(g);const deco=new THREE.Group();g.add(deco);
    const vTex=ctex(512,512,(x,w,h)=>{x.fillStyle='#7f1d1d';x.fillRect(0,0,w,h);x.strokeStyle='rgba(254,202,202,.35)';x.lineWidth=3;for(let i=0;i<40;i++){x.beginPath();let px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(let k=0;k<5;k++){px+=(Math.random()-.5)*120;py+=(Math.random()-.5)*120;x.quadraticCurveTo(px+30,py-20,px,py)}x.stroke()}noise(x,w,h,.12,9000)},{rep:[6,FLEN/14]});
    const tube=new THREE.Mesh(trk(new THREE.CylinderGeometry(5.2,5.2,FLEN,40,1,true)),phys(0xffffff,{map:vTex,side:THREE.BackSide,roughness:.5,clearcoat:.4,clearcoatRoughness:.4,sheen:.6,sheenColor:C(0xfda4af),emissive:C(0x7f1d1d),emissiveIntensity:.12}));
    tube.rotation.x=Math.PI/2;tube.position.set(0,3.4,-FLEN/2+12);g.add(tube);
    // rings of light (valve-like bands) for speed/depth cues
    const ringL=[];for(let i=0;i<NI;i++)ringL.push([0,3.4,segZ(i)-SEG/2,0,0,0]);
    inst(deco,trk(new THREE.TorusGeometry(5.05,.06,8,48)),emat(0xfb7185,2.6),ringL);
    // red blood cells: biconcave lathe discs, instanced, drifting + spinning (animated each frame: small count)
    const pts=[];for(let i=0;i<=16;i++){const t=i/16,r=t*.42;const y=.1*Math.sqrt(Math.max(0,1-t*t))*(.35+.65*t*t)*(t<.99?1:0);pts.push(new THREE.Vector2(Math.max(.001,r),y))}for(let i=16;i>=0;i--){const t=i/16;pts.push(new THREE.Vector2(Math.max(.001,t*.42),-pts[i].y))}
    const rbcGeo=trk(new THREE.LatheGeometry(pts,28));
    const rbc=new THREE.InstancedMesh(rbcGeo,phys(0xdc2626,{roughness:.32,clearcoat:1,clearcoatRoughness:.2,sheen:1,sheenColor:C(0xfecaca),emissive:C(0x450a0a),emissiveIntensity:.4}),46);rbc.frustumCulled=false;g.add(rbc);
    const cells=[];for(let i=0;i<46;i++){const a=Math.random()*Math.PI*2,r=3.2+Math.random()*1.5;cells.push({a,r,z:-Math.random()*90+8,sp:.4+Math.random()*.8,rx:Math.random()*6,ry:Math.random()*6,s:.8+Math.random()*.7,da:(Math.random()-.5)*.3})}
    const wbc=new THREE.Mesh(trk(new THREE.IcosahedronGeometry(.55,3)),phys(0xf8fafc,{roughness:.55,sheen:1,sheenColor:C(0xc4b5fd),transparent:true,opacity:.85}));g.add(wbc);
    // translucent "plasma lane" deck so the runner has a readable ground
    return {g,deco,period:SEG,rbc,cells,wbc,fog:[0x2a0710,9,48],bg:0x1f050c,hemi:[0xfecdd3,0x2a0505,.45],key:.95,rim:[0xfb7185,1.5],rim2:[0xf472b6,.8],exp:.9,env:.25,laneHex:0xfda4af,dust:0xfecdd3,dustOp:.4,bloom:.75,floor:TEX.body}}
  // ---- WORLD: ambulance city run (dusk) -----------------------------------------
  function buildCity(){const g=new THREE.Group();g.visible=false;scene.add(g);const deco=new THREE.Group();g.add(deco);
    const sky=new THREE.Mesh(trk(new THREE.SphereGeometry(180,24,16)),trk(new THREE.MeshBasicMaterial({side:THREE.BackSide,depthWrite:false,fog:false,map:ctex(16,256,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0b0a2a');gr.addColorStop(.38,'#3b1d72');gr.addColorStop(.47,'#b4377a');gr.addColorStop(.52,'#fb923c');gr.addColorStop(.56,'#fcd34d');gr.addColorStop(.6,'#1e1b3a');gr.addColorStop(1,'#0b0a1a');x.fillStyle=gr;x.fillRect(0,0,w,h)})})));sky.position.z=-40;g.add(sky);
    // static distant skyline (parallax: does not scroll)
    const sk=ctex(1024,256,(x,w,h)=>{x.clearRect(0,0,w,h);for(let L=0;L<2;L++){x.fillStyle=L?'#1a1438':'#2c1f52';let px=0;while(px<w){const bw=30+Math.random()*70,bh=(L?60:90)+Math.random()*(L?100:140);x.fillRect(px,h-bh,bw,bh);if(L){x.fillStyle='rgba(253,224,71,.8)';for(let wy=h-bh+8;wy<h-6;wy+=12)for(let wx=px+5;wx<px+bw-6;wx+=10)if(Math.random()<.3)x.fillRect(wx,wy,4,5);x.fillStyle='#1a1438'}px+=bw+2}}});
    const sl=new THREE.Mesh(trk(new THREE.PlaneGeometry(300,75)),trk(new THREE.MeshBasicMaterial({map:sk,transparent:true,fog:false,depthWrite:false})));sl.position.set(0,26,-150);g.add(sl);
    // sidewalks + curbs
    const sideTex=ctex(256,256,(x,w,h)=>{x.fillStyle='#57534e';x.fillRect(0,0,w,h);x.strokeStyle='#3f3a36';x.lineWidth=4;x.strokeRect(0,0,w,h);noise(x,w,h,.12,4000)},{rep:[2,FLEN/3]});
    [-1,1].forEach(s=>{const sw=new THREE.Mesh(trk(new THREE.BoxGeometry(4.4,.18,FLEN)),mat(0xffffff,{map:sideTex,roughness:.8}));sw.position.set(s*(WALLX+2.1),.09,-FLEN/2+12);g.add(sw)});
    // buildings: 3 height variants, window emissive maps with repeat tuned per variant so windows don't stretch
    const winTex=(rx,ry)=>ctex(128,128,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const on=Math.random()<.42;x.fillStyle=on?(Math.random()<.7?'#fde68a':'#93c5fd'):'#0b0b12';x.fillRect(i*32+9,j*32+10,14,12)}},{rep:[rx,ry]});
    const VAR=[[3.2,6,2],[3.6,9,3],[3.4,13,4]];const BL=[[],[],[]];const lights=[],lampPos=[];
    for(let i=0;i<NI;i++){const z0=segZ(i);[-1,1].forEach(s=>{const v=(i*7+(s>0?3:0))%3;const b=VAR[v];BL[v].push([s*(WALLX+4.4+b[0]/2),b[1]/2,z0-SEG/2,0,0,0]);
      if(i%2===0)lampPos.push([s*(WALLX+.3),0,z0-1])})}
    const colors=[0x1e293b,0x2a2140,0x1f2a3a];
    VAR.forEach((b,v)=>{const geo=trk(new THREE.BoxGeometry(b[0],b[1],SEG-.5));const wt=winTex(2,b[2]*2);inst(deco,geo,phys(colors[v],{roughness:.55,metalness:.2,clearcoat:.3,emissiveMap:wt,emissive:C(0xffffff),emissiveIntensity:1.25}),BL[v])});
    // street lamps
    inst(deco,trk(new THREE.CylinderGeometry(.07,.09,4.6,8).translate(0,2.3,0)),mat(0x1f2937,{metalness:.7,roughness:.35}),lampPos);
    inst(deco,trk(new THREE.BoxGeometry(1.1,.08,.12).translate(0,4.55,0)),mat(0x1f2937,{metalness:.7,roughness:.35}),lampPos.map(p=>[p[0]-Math.sign(p[0])*.5,p[1],p[2]]));
    inst(deco,trk(new THREE.BoxGeometry(.5,.08,.26).translate(0,4.48,0)),emat(0xfff7d6,4),lampPos.map(p=>[p[0]-Math.sign(p[0])*.95,p[1],p[2]]));
    const lampGlow=[];lampPos.forEach(p=>{const s=glowSprite(0xfcd34d,2.6,.55);s.position.set(p[0]-Math.sign(p[0])*.95,4.3,p[2]);deco.add(s);lampGlow.push(s)});
    // road dashes between lanes (scroll with deco)
    const dash=[];for(let i=0;i<NI;i++)[-.5,.5].forEach(l=>{dash.push([l*LANEW,.012,segZ(i)-1.5]);dash.push([l*LANEW,.012,segZ(i)-4.5])});
    inst(deco,trk(new THREE.BoxGeometry(.1,.01,1.4)),emat(0xfef3c7,1.6),dash);
    return {g,deco,period:SEG,lampGlow,fog:[0x2a1b4a,22,90],bg:0x2a1b4a,hemi:[0xc4b5fd,0x1c1917,.55],key:1.0,rim:[0xf97316,1.7],rim2:[0xa855f7,1.0],exp:.95,env:.3,laneHex:0xfcd34d,dust:0xfde68a,dustOp:.4,bloom:.75,floor:TEX.city,noLanes:false}}
  // ---- floating dust / plasma motes (one Points cloud, re-tinted per world)
  const DUSTN=260;const dustGeo=trk(new THREE.BufferGeometry());const dpos=new Float32Array(DUSTN*3),dseed=new Float32Array(DUSTN);
  for(let i=0;i<DUSTN;i++){dpos[i*3]=(Math.random()*2-1)*WALLX*.95;dpos[i*3+1]=.2+Math.random()*3.6;dpos[i*3+2]=-Math.random()*70-1;dseed[i]=Math.random()*10}
  dustGeo.setAttribute('position',new THREE.BufferAttribute(dpos,3));
  const dustMat=trk(new THREE.PointsMaterial({size:.07,map:GLOW,color:0xffffff,transparent:true,opacity:.4,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));
  const dust=new THREE.Points(dustGeo,dustMat);dust.frustumCulled=false;scene.add(dust);
  // ---- gates: rounded neon arch per lane, big letter tile above it (no answer text: the HUD cards carry the text)
  function tileTex(sym,hex,hi){return ctex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);const r=56;const rr=(X,Y,WW,HH)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+WW,Y,X+WW,Y+HH,r);x.arcTo(X+WW,Y+HH,X,Y+HH,r);x.arcTo(X,Y+HH,X,Y,r);x.arcTo(X,Y,X+WW,Y,r);x.closePath()};
    x.shadowColor=hex;x.shadowBlur=26;rr(18,18,220,220);const g2=x.createLinearGradient(0,18,0,238);g2.addColorStop(0,hi);g2.addColorStop(1,hex);x.fillStyle=g2;x.fill();x.shadowBlur=0;
    x.lineWidth=8;x.strokeStyle='rgba(255,255,255,.85)';rr(22,22,212,212);x.stroke();
    x.fillStyle='rgba(255,255,255,.18)';rr(30,30,196,86);x.fill();
    x.fillStyle='#fff';x.font='900 168px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=10;x.shadowOffsetY=6;x.fillText(sym,128,140)})}
  const fieldTex=ctex(64,256,(x,w,h)=>{const g2=x.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(255,255,255,.0)');g2.addColorStop(.5,'rgba(255,255,255,.35)');g2.addColorStop(1,'rgba(255,255,255,.95)');x.fillStyle=g2;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.25)';for(let y=0;y<h;y+=10)x.fillRect(0,y,w,3)},{rep:[1,1]});
  const gateG=new THREE.Group();scene.add(gateG);gateG.visible=false;
  const GL=[];const AR=.78,PH=2.25;
  const archGeo=trk(new THREE.TorusGeometry(AR,.085,14,40,Math.PI));const postGeo=trk(new THREE.CylinderGeometry(.085,.1,PH,14));const baseGeo=trk(new THREE.CylinderGeometry(.2,.24,.12,18));
  for(let l=0;l<3;l++){const arch=new THREE.Group();arch.position.x=(l-1)*LANEW;gateG.add(arch);
    const m=emat(RUN_LANE_HEX[l],2.4,{metalness:.2,roughness:.25});
    [-AR,AR].forEach(px=>{const p=new THREE.Mesh(postGeo,m);p.position.set(px,PH/2,0);arch.add(p);const b=new THREE.Mesh(baseGeo,chrome);b.position.set(px,.06,0);arch.add(b)});
    const top=new THREE.Mesh(archGeo,m);top.position.y=PH;arch.add(top);
    const field=new THREE.Mesh(trk(new THREE.PlaneGeometry(AR*2-.1,PH+AR*.8)),trk(new THREE.MeshBasicMaterial({map:fieldTex,color:C(RUN_LANE_HEX[l]),transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending})));field.position.y=(PH+AR*.8)/2;arch.add(field);
    const pad=new THREE.Mesh(trk(new THREE.PlaneGeometry(2.2,2.2)),trk(new THREE.MeshBasicMaterial({map:GLOW,color:C(RUN_LANE_HEX[l]),transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending})));pad.rotation.x=-Math.PI/2;pad.position.y=.02;arch.add(pad);
    const halo=glowSprite(RUN_LANE_HEX[l],2.6,.55);halo.position.set(0,PH+AR+.55,-.05);arch.add(halo);
    const tiles={def:tileTex('ABC'[l],RUN_LANE_HEX[l],RUN_LANE_HI[l]),ok:tileTex('✓','#059669','#34d399'),bad:tileTex('✗','#dc2626','#f87171')};
    const tile=new THREE.Mesh(trk(new THREE.PlaneGeometry(1.0,1.0)),trk(new THREE.MeshBasicMaterial({map:tiles.def,transparent:true,depthWrite:false,toneMapped:false,fog:false})));tile.position.set(0,PH+AR+.55,.02);arch.add(tile);
    GL.push({arch,m,field,pad,halo,tile,tiles})}
  function gateColor(l,c,op){const G=GL[l];G.m.color.copy(c);G.m.emissive.copy(c);G.field.material.color.copy(c);G.pad.material.color.copy(c);G.halo.material.color.copy(c);if(op!=null)G.field.material.opacity=op}
  // ---- obstacles (outer lanes only; low = jump, high = slide)
  const obsG=new THREE.Group();scene.add(obsG);let obsLowPool=[],obsHighPool=[];
  const hazard=ctex(256,64,(x,w,h)=>{x.fillStyle='#facc15';x.fillRect(0,0,w,h);x.fillStyle='#111827';for(let i=-2;i<10;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32+16,0);x.lineTo(i*32-16+16,h);x.lineTo(i*32-16,h);x.closePath();x.fill()}});
  const hazMat=mat(0xffffff,{map:hazard,roughness:.4,emissive:C(0xfacc15),emissiveIntensity:.25,emissiveMap:hazard});
  function gurney(){const g=new THREE.Group();
    const frame=new THREE.Mesh(trk(new THREE.BoxGeometry(1.15,.1,.7)),chrome);frame.position.y=.66;g.add(frame);
    const pad=new THREE.Mesh(trk(new THREE.CapsuleGeometry(.13,.85,4,10).rotateZ(Math.PI/2).scale(1,1,2.4)),phys(0x38bdf8,{roughness:.45,clearcoat:.7}));pad.position.y=.8;g.add(pad);
    const strip=new THREE.Mesh(trk(new THREE.BoxGeometry(1.15,.12,.02)),hazMat);strip.position.set(0,.66,.36);g.add(strip);
    [-.48,.48].forEach(x=>[-.26,.26].forEach(z=>{const leg=new THREE.Mesh(trk(new THREE.CylinderGeometry(.03,.03,.58,8)),chrome);leg.position.set(x,.33,z);g.add(leg);const w=new THREE.Mesh(trk(new THREE.TorusGeometry(.06,.03,8,14)),mat(0x111827,{roughness:.6}));w.rotation.y=Math.PI/2;w.position.set(x,.07,z);g.add(w)}));
    const beacon=glowSprite(0xf59e0b,.9,.7);beacon.position.set(0,1.15,0);g.add(beacon);g.add(blob(1.8,.9));return g}
  function barrier(){const g=new THREE.Group();
    [-.62,.62].forEach(x=>{const p=new THREE.Mesh(trk(new THREE.CylinderGeometry(.05,.05,2.3,10)),chrome);p.position.set(x,1.15,0);g.add(p);const ft=new THREE.Mesh(trk(new THREE.CylinderGeometry(.22,.26,.08,14)),mat(0x1f2937));ft.position.set(x,.04,0);g.add(ft)});
    const bar=new THREE.Mesh(trk(new THREE.BoxGeometry(1.6,.42,.12)),hazMat);bar.position.y=1.95;g.add(bar);
    const lamp=new THREE.Mesh(trk(new THREE.SphereGeometry(.09,12,8)),emat(0xef4444,5));lamp.position.set(0,2.24,0);g.add(lamp);
    const lg=glowSprite(0xef4444,1.2,.8);lg.position.set(0,2.24,.05);g.add(lg);
    const bag=new THREE.Mesh(trk(new THREE.CapsuleGeometry(.11,.26,4,10)),phys(0xbae6fd,{transparent:true,opacity:.75,roughness:.2,clearcoat:1}));bag.position.set(.62,2.45,0);g.add(bag);
    g.add(blob(1.8,.8));return g}
  function getObs(k){const pool=k==='low'?obsLowPool:obsHighPool;let m=pool.find(o=>!o.visible);if(!m){m=(k==='low'?gurney:barrier)();pool.push(m);obsG.add(m)}m.visible=true;return m}
  // ---- nurse: stylized mascot with a real two-segment limb rig ------------------
  // Chase cam is behind the runner (camera at +z looking toward -z), so the +z side is the BACK: no face is modeled;
  // the read comes from silhouette, hair bun + cap, two-tone scrubs, clearcoat shoes and a coloured rim light.
  const playerG=new THREE.Group();scene.add(playerG);let PLY=null,PLY_SKIN=null;
  function buildNurse(skin,accessory){for(let i=playerG.children.length-1;i>=0;i--)playerG.remove(playerG.children[i]);const acc=accessory||RUN_ACCESSORIES[0];PLY_SKIN=skin.id+'|'+acc.id;
    const hx=h=>parseInt(h.slice(1),16);
    const fabric=phys(hx(skin.top),{roughness:.78,sheen:1,sheenRoughness:.5,sheenColor:C(0xffffff)}),fabricD=phys(hx(skin.dark),{roughness:.8,sheen:1,sheenRoughness:.5,sheenColor:C(hx(skin.top))}),
      trim=emat(hx(skin.accent),1.6,{roughness:.3}),skinM=phys(0xf2c29b,{roughness:.55,sheen:.4,sheenColor:C(0xffd6c0)}),hairM=phys(hx(skin.hair),{roughness:.45,sheen:1,sheenRoughness:.3,sheenColor:C(0x8b5e3c)}),
      shoeM=phys(0xf8fafc,{roughness:.25,clearcoat:1,clearcoatRoughness:.08}),soleM=phys(hx(skin.accent),{roughness:.35,clearcoat:.6});
    const M=(geo,m,x,y,z,p)=>{const o=new THREE.Mesh(trk(geo),m);o.position.set(x,y,z);p.add(o);return o};
    const shadow=blob(1.35,.95);playerG.add(shadow);
    const body=new THREE.Group();playerG.add(body);
    const hips=new THREE.Group();hips.position.y=1.0;body.add(hips);
    M(new THREE.SphereGeometry(.21,20,14),fabricD,0,0,0,hips).scale.set(1.15,.8,.85);
    const torso=new THREE.Group();torso.position.y=.04;hips.add(torso);
    const prof=[[.205,-.06],[.235,0],[.25,.1],[.245,.24],[.26,.38],[.275,.5],[.24,.6],[.15,.67],[.07,.69]].map(p=>new THREE.Vector2(p[0],p[1]));
    M(new THREE.LatheGeometry(prof,28),fabric,0,0,0,torso).scale.set(1,1,.74);
    const hem=M(new THREE.TorusGeometry(.237,.016,8,36),trim,0,0,0,torso);hem.rotation.x=Math.PI/2;hem.scale.set(1,.74,1);
    M(new THREE.BoxGeometry(.12,.012,.02),trim,0,.5,.205,torso);                                            // back yoke seam accent
    M(new THREE.CylinderGeometry(.065,.075,.12,14),skinM,0,.72,0,torso);
    const head=new THREE.Group();head.position.y=.92;torso.add(head);
    M(new THREE.SphereGeometry(.235,28,22),skinM,0,0,0,head).scale.set(.96,1.04,.98);
    M(new THREE.SphereGeometry(.05,10,8),skinM,.225,-.01,.0,head);M(new THREE.SphereGeometry(.05,10,8),skinM,-.225,-.01,0,head);
    M(new THREE.SphereGeometry(.248,28,22,0,Math.PI*2,0,Math.PI*.62),hairM,0,.0,.012,head).rotation.x=.42;  // hair covering back + top
    M(new THREE.SphereGeometry(.252,28,14,0,Math.PI*2,0,Math.PI*.36),fabricD,0,.03,-.01,head).rotation.x=-.12; // scrub cap
    const band=M(new THREE.TorusGeometry(.232,.018,8,36),trim,0,.075,-.01,head);band.rotation.x=Math.PI/2-.12;
    const bun=new THREE.Group();bun.position.set(0,.04,.22);head.add(bun);M(new THREE.SphereGeometry(.105,18,14),hairM,0,0,.03,bun);M(new THREE.TorusGeometry(.07,.02,8,18),trim,0,0,-.03,bun);
    // arms: shoulder -> elbow -> hand
    const arms=[];[-1,1].forEach(k=>{const sh=new THREE.Group();sh.position.set(k*.29,.56,0);torso.add(sh);
      M(new THREE.SphereGeometry(.1,14,10),fabric,0,0,0,sh);
      M(new THREE.CylinderGeometry(.1,.088,.17,14),fabric,0,-.08,0,sh);                                         // short sleeve
      M(new THREE.CapsuleGeometry(.062,.16,4,10),skinM,0,-.2,0,sh);
      const el=new THREE.Group();el.position.y=-.3;sh.add(el);
      M(new THREE.CapsuleGeometry(.055,.18,4,10),skinM,0,-.12,0,el);M(new THREE.SphereGeometry(.068,12,10),skinM,0,-.27,-.01,el).scale.set(.9,1,1.1);
      arms.push({sh,el})});
    // legs: hip -> knee -> ankle
    const legs=[];[-1,1].forEach(k=>{const hp=new THREE.Group();hp.position.set(k*.115,-.04,0);hips.add(hp);
      M(new THREE.CapsuleGeometry(.098,.3,4,12),fabricD,0,-.2,0,hp);
      const kn=new THREE.Group();kn.position.y=-.43;hp.add(kn);
      M(new THREE.CapsuleGeometry(.085,.3,4,12),fabricD,0,-.19,0,kn);
      M(new THREE.CylinderGeometry(.09,.095,.05,14),trim,0,-.36,0,kn);                                           // cuff trim
      const an=new THREE.Group();an.position.y=-.44;kn.add(an);
      M(new THREE.CapsuleGeometry(.082,.15,4,12).rotateX(Math.PI/2),shoeM,0,-.02,-.05,an).scale.set(1.05,.85,1);
      M(new THREE.CapsuleGeometry(.07,.16,4,10).rotateX(Math.PI/2).scale(1.1,.35,1),soleM,0,-.085,-.05,an);
      legs.push({hp,kn,an})});
    // accessory: a real geometry change
    if(acc.id==='stetho'){const tube=phys(0x111827,{roughness:.35,clearcoat:.6});
      const t=M(new THREE.TorusGeometry(.2,.022,10,30,Math.PI*1.1),tube,0,.66,.02,torso);t.rotation.set(Math.PI/2,0,Math.PI*.95);t.scale.set(1,.82,1);
      [-1,1].forEach(k=>M(new THREE.CylinderGeometry(.018,.018,.26,8),tube,k*.15,.5,-.16,torso).rotation.x=.25);
      M(new THREE.CylinderGeometry(.05,.05,.03,16),chrome,0,.35,-.2,torso).rotation.x=Math.PI/2}
    else if(acc.id==='glasses'){const fr=phys(0x111827,{roughness:.25,metalness:.4,clearcoat:1});
      [-1,1].forEach(k=>M(new THREE.TorusGeometry(.065,.012,8,18),fr,k*.085,.2,-.08,head).rotation.x=-1.1);M(new THREE.CylinderGeometry(.01,.01,.06,6),fr,0,.2,-.08,head).rotation.z=Math.PI/2}
    else if(acc.id==='badge'){const gold=mat(0xf59e0b,{metalness:1,roughness:.2,emissive:C(0x78350f),emissiveIntensity:.3});
      M(new THREE.CylinderGeometry(.06,.06,.018,20),gold,.2,.05,.19,torso).rotation.x=Math.PI/2;M(new THREE.CylinderGeometry(.006,.006,.12,6),gold,.2,.12,.19,torso)}
    PLY={body,hips,torso,head,bun,arms,legs,shadow,squash:0,wasAir:false}}
  // ---- combo trails + fx particles
  const trailG=new THREE.Group();scene.add(trailG);const trails=[];for(let i=0;i<2;i++){const t=glowSprite(0x38bdf8,1.2,0);trailG.add(t);trails.push(t)}
  const fxG=new THREE.Group();scene.add(fxG);const fxPool=[];let fxActive=0;
  function fxSprite(){let m=fxPool.find(o=>!o.visible);if(!m){m=new THREE.Mesh(trk(new THREE.PlaneGeometry(.18,.18)),trk(new THREE.MeshBasicMaterial({map:GLOW,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})));fxPool.push(m);fxG.add(m)}return m}
  function burst3d(x,y,z,hex,n,spd){if(runRM()||lowPower)return;const col=C(hex);for(let i=0;i<n;i++){const m=fxSprite();m.visible=true;m.material.color.copy(col).multiplyScalar(1.6);m.material.opacity=1;m.position.set(x,y,z);const a=Math.random()*Math.PI*2,el=Math.random()*Math.PI,sp=(spd||1)*(2.5+Math.random()*5);m.userData.v=new THREE.Vector3(Math.cos(a)*Math.sin(el)*sp,Math.abs(Math.cos(el))*sp+2.2,Math.sin(a)*Math.sin(el)*sp*.6+1.2);m.userData.life=1;m.userData.dec=1+Math.random()*.8}fxActive=1}
  // confetti (party mode)
  const amg=new THREE.Group();scene.add(amg);for(let i=0;i<36;i++){const m=new THREE.Mesh(trk(new THREE.PlaneGeometry(.14,.09)),trk(new THREE.MeshBasicMaterial({color:new THREE.Color().setHSL(Math.random(),.9,.6),side:THREE.DoubleSide})));m.position.set((Math.random()*2-1)*HALF,Math.random()*4,-Math.random()*40);m.userData.sp=Math.random()*2;amg.add(m)}amg.visible=false;
  // ---- state
  let Wd=300,Hd=300,camX=0,camShake=0,lastGate=null,gateRes=null,curWard=null,partyHue=0,world=null,fovKick=0,bloomFlash=0;
  let lowPower=false,ftAcc=0,ftN=0,basePR=1;
  const worlds={};
  function prFor(w){return Math.min(w<600?1.5:2,window.devicePixelRatio||1)}
  function setSize(w,h){Wd=w;Hd=h;basePR=lowPower?1:prFor(w);renderer.setPixelRatio(basePR);renderer.setSize(w,h,false);camera.aspect=w/Math.max(1,h);camera.updateProjectionMatrix();if(composer){composer.setPixelRatio(basePR);composer.setSize(w,h)}}
  function drawSign(code,hex){const W0=worlds.hall;if(!W0)return;const x=W0.signCv.getContext('2d');const s=192;x.clearRect(0,0,s,s);
    x.beginPath();x.arc(96,96,82,0,7);x.fillStyle='rgba(11,18,32,.92)';x.fill();x.lineWidth=8;x.strokeStyle=hex;x.shadowColor=hex;x.shadowBlur=18;x.beginPath();x.arc(96,96,78,0,7);x.stroke();x.shadowBlur=0;
    x.fillStyle='#f0f9ff';x.textAlign='center';x.textBaseline='middle';let fs=54;const fit=f=>{x.font='800 '+f+'px Inter,system-ui,sans-serif';return x.measureText(code).width<=136};while(fs>18&&!fit(fs))fs-=2;x.font='800 '+fs+'px Inter,system-ui,sans-serif';x.fillText(code,96,100);W0.signTex.needsUpdate=true}
  function applyWard(w){const acc=C(w.accent);curWard=w;
    const lane=world&&world.laneHex!=null?C(world.laneHex):acc;laneMat.color.copy(lane);laneMat.emissive.copy(lane);curbMat.color.copy(lane);curbMat.emissive.copy(lane);
    if(worlds.hall){const H0=worlds.hall;if(wardMats.lamps)wardMats.lamps.forEach(m=>{m.color.copy(acc);m.emissive.copy(acc)});
      (wardMats.strips||[]).forEach(s=>{s.material=laneMat});
      wardMats.wall.color.copy(C(w.wall).lerp(C(0xffffff),.28));
      H0.deco.children.forEach(o=>{if(o.userData.ward==='chair'){o.material.color.copy(acc)}else if(o.userData.ward==='door'){o.material.color.copy(C(w.wall).lerp(C(0x8aa4c8),.35))}});
      drawSign(w.code,'#'+acc.getHexString())}}
  function setWorld(th){const T=th==='body'||th==='city'?th:'hall';if(!worlds[T])worlds[T]=T==='hall'?buildHall():T==='body'?buildBody():buildCity();
    for(const k in worlds)worlds[k].g.visible=k===T;world=worlds[T];
    floorMat.map=world.floor||TEX.hall;floorMat.roughness=T==='city'?.5:T==='body'?.45:.32;floorMat.needsUpdate=true;
    scene.fog.color.setHex(world.fog[0]);scene.fog.near=world.fog[1];scene.fog.far=world.fog[2];scene.background=T==='city'?null:C(world.bg);
    hemi.color.setHex(world.hemi[0]);hemi.groundColor.setHex(world.hemi[1]);hemi.intensity=world.hemi[2];key.intensity=world.key;rim.color.setHex(world.rim[0]);rim.intensity=world.rim[1];rim2.color.setHex(world.rim2[0]);rim2.intensity=world.rim2[1];
    renderer.toneMappingExposure=world.exp;scene.environmentIntensity=world.env;dustMat.color.setHex(world.dust);dustMat.opacity=world.dustOp;if(bloom)bloomBase=world.bloom;
    applyWard(curWard||RUN_WARD_DEF)}
  function ensureWard(ch){const w=runWard(ch);if(w!==curWard)applyWard(w)}
  function updateGate(R){const g=R.gate;if(!g){gateG.visible=false;lastGate=null;return}
    if(g!==lastGate){lastGate=g;gateRes=null;for(let l=0;l<3;l++){const G=GL[l];G.tile.material.map=G.tiles.def;G.tile.material.needsUpdate=true;gateColor(l,C(RUN_LANE_HEX[l]),.3);G.arch.visible=true}}
    if(g.res&&gateRes!==g.res){gateRes=g.res;const green=C(0x10b981),red=C(0xef4444);
      for(let l=0;l<3;l++){const G=GL[l];let c=null,t=null;if(l===g.pick){c=g.res==='ok'?green:red;t=g.res==='ok'?G.tiles.ok:G.tiles.bad}else if(l===g.ok&&g.res==='bad'){c=green;t=G.tiles.ok}
        if(c){gateColor(l,c,.55);G.tile.material.map=t;G.tile.material.needsUpdate=true;if(l===g.pick)burst3d((l-1)*LANEW,2.6,gateG.position.z,g.res==='ok'?0x34d399:0xf87171,g.res==='ok'?40:18)}
        else{G.field.material.opacity=.06;G.halo.material.opacity=.12;G.tile.material.opacity=.35}}}
    if(!g.res)for(let l=0;l<3;l++)GL[l].tile.material.opacity=1}
  let _last=0;function dtNow(){const n=performance.now();const d=_last?(n-_last)/1000:1/60;_last=n;return Math.max(0,Math.min(.06,d))}
  function perf(dt){if(lowPower||window.RUN3D_HQ)return;ftAcc+=dt;ftN++;if(ftN>=90){if(ftAcc/ftN>.03){lowPower=true;setSize(Wd,Hd)}ftAcc=0;ftN=0}}
  // ---- pose the runner
  function pose(R,dt,rm){if(!PLY)return;const P=PLY;const air=(R.y||0)>.02,slide=(R.slide||0)>0;const ph=(R.step||0)*1.3;
    if(P.wasAir&&!air&&!rm)P.squash=1;P.wasAir=air;P.squash=Math.max(0,P.squash-dt*6);
    const s=Math.sin(ph),c=Math.cos(ph);
    if(air){P.legs[0].hp.rotation.x=1.0;P.legs[0].kn.rotation.x=-1.5;P.legs[1].hp.rotation.x=-.25;P.legs[1].kn.rotation.x=-.6;P.arms[0].sh.rotation.x=-.6;P.arms[1].sh.rotation.x=1.6;P.arms.forEach(a=>{a.el.rotation.x=.9;a.sh.rotation.z=0});P.torso.rotation.set(-.12,0,0)}
    else if(slide){P.legs.forEach(L=>{L.hp.rotation.x=1.45;L.kn.rotation.x=-.15;L.an.rotation.x=.3});P.arms.forEach((a,i)=>{a.sh.rotation.x=-.9;a.sh.rotation.z=(i?-1:1)*.35;a.el.rotation.x=.3});P.torso.rotation.set(.5,0,0)}
    else{const amp=rm?.55:1;
      P.legs.forEach((L,i)=>{const sg=i?-1:1,ss=s*sg,cc=c*sg;L.hp.rotation.x=ss*.85*amp+.1;L.kn.rotation.x=-(.2+Math.max(0,cc)*1.35)*amp;L.an.rotation.x=(.15-ss*.25)*amp});
      P.arms.forEach((a,i)=>{const sg=i?1:-1;a.sh.rotation.x=s*sg*.8*amp;a.sh.rotation.z=(i?-1:1)*.08;a.el.rotation.x=(1.25+s*sg*.25)*amp});
      P.torso.rotation.set(-.16,rm?0:s*.14,0)}
    P.head.rotation.set(air?.1:.12,0,0);P.bun.rotation.x=rm?0:Math.sin(ph*2)*.12;
    const bob=air||slide||rm?0:Math.abs(c)*.075;P.body.position.y=bob-(slide?.42:0);
    const sq=P.squash*.16;P.body.scale.set(1+sq*.5,1-sq,1+sq*.5);
    const jy=(R.y||0)*JUMPU;P.shadow.position.y=.015-jy;const sc=Math.max(.45,1-jy*.25);P.shadow.scale.setScalar(sc);P.shadow.material.opacity=.95*sc}
  const _v=new THREE.Vector3();
  const api={ready:false,theme:null,
    attach(){const st=stageEl();if(!st)return;const c2=st.querySelector('#runcv');if(cv.parentNode!==st){if(c2&&c2.nextSibling)st.insertBefore(cv,c2.nextSibling);else st.appendChild(cv)}cv.style.display='block'},
    resize(w,h){if(w>0&&h>0)setSize(w,h)},
    setTheme(th){this.theme=th;setWorld(th);const sk=runSkin(),ac=runAccessory();if(PLY_SKIN!==sk.id+'|'+ac.id)buildNurse(sk,ac);camX=0},
    reset(R){camX=(R.x-1)*LANEW;lastGate=null;gateRes=null;for(const m of fxPool)m.visible=false;const sk=R.skin||runSkin(),ac=R.accessory||runAccessory();if(PLY_SKIN!==sk.id+'|'+ac.id)buildNurse(sk,ac);if(this.theme!==R.th)this.setTheme(R.th);ensureWard(R.ward)},
    fx(kind){const rm=runRM();if(kind==='ok'){if(!rm){fovKick=5;bloomFlash=1}burst3d(0,2.4,gateG.visible?gateG.position.z:-2,0x34d399,30);burst3d(0,2.4,gateG.visible?gateG.position.z:-2,0xfde047,14,.8)}
      else if(kind==='bad'){if(!rm)camShake=Math.max(camShake,.45);burst3d(0,2.3,gateG.visible?gateG.position.z:-2,0xf87171,14)}
      else{if(!rm)camShake=Math.max(camShake,.3);burst3d(PLY?playerG.position.x:0,1,-1,0xf59e0b,14)}},
    frame(R){const rm=runRM();const dt=dtNow();perf(dt);const th=R.th||this.theme;if(th!==this.theme)this.setTheme(th);if(!world)setWorld(th);
      const party=!!(R&&R.party)&&!rm;ensureWard(R.ward);const t=R.t||0;
      const dist=R.dist||0,px=((R.x!=null?R.x:1)-1)*LANEW,tier=runTier(R.streak||0).mult,wz=dist*ZU;
      // scroll: floor/walls by texture offset, periodic scenery by sliding its group modulo the pattern period
      const fm=floorMat.map;if(fm)fm.offset.y=wz*fm.repeat.y/FLEN;
      if(world.deco)world.deco.position.z=wz%world.period;
      if(worlds.hall&&world===worlds.hall){const wt=wardMats.wall.map;wt.offset.x=-wz*wt.repeat.x/FLEN;
        world.signs.forEach(m=>m.position.y=m.userData.baseY+(rm?0:Math.sin(t*1.4+m.userData.ph)*.06))}
      if(world.rbc){const R0=world;const dz=dt*(rm?0:1);for(let i=0;i<R0.cells.length;i++){const q=R0.cells[i];q.z+=dz*q.sp*2;
          let zz=q.z+wz%90;zz=((zz+82)%90+90)%90-82;q.a+=q.da*dz;_v.set(Math.cos(q.a)*q.r,3.4+Math.sin(q.a)*q.r,zz);_e.set(q.rx+t*q.sp,q.ry+t*.5,0);_q.setFromEuler(_e);_s.setScalar(q.s);_m.compose(_v,_q,_s);R0.rbc.setMatrixAt(i,_m)}
        R0.rbc.instanceMatrix.needsUpdate=true;const wzz=((-30+wz*1.0)%90+90)%90-82;R0.wbc.position.set(Math.sin(t*.3)*3.6,3.4+Math.cos(t*.3)*3.4,wzz);R0.wbc.rotation.y=t*.4}
      // dust motes drift + scroll (off in calm/low power)
      dust.visible=!rm&&!lowPower;if(dust.visible){const a=dustGeo.attributes.position.array;for(let i=0;i<DUSTN;i++){a[i*3+2]=-72+((dseed[i]*7.3+wz)%71);a[i*3+1]+=Math.sin(t*.6+dseed[i])*.0015}dustGeo.attributes.position.needsUpdate=true}
      if(party){partyHue=(partyHue+dt*.4)%1;rim.color.setHSL(partyHue,.85,.6);rim2.color.setHSL((partyHue+.5)%1,.85,.6)}
      if(party){for(const m of amg.children){m.position.y-=dt*(1.5+m.userData.sp);m.position.z+=dt*4;m.rotation.z+=dt*4;if(m.position.y<0){m.position.y=4+Math.random()*2;m.position.x=(Math.random()*2-1)*HALF;m.position.z=-Math.random()*40}}amg.visible=true}else amg.visible=false;
      // runner
      const jumpY=(R.y||0)*JUMPU;playerG.position.set(px,jumpY,0);
      const lean=Math.max(-.32,Math.min(.32,(R.vx||0)*.12));playerG.rotation.z=-lean;playerG.rotation.y=lean*.35;
      pose(R,dt,rm);
      // invulnerability blink after an obstacle bump
      playerG.visible=!(R.inv>0&&!rm&&Math.floor(t*14)%2===0);
      const trailOp=rm?0:Math.max(0,Math.min(.8,(tier-1)*.28));trails.forEach((tr,i)=>{tr.material.opacity=trailOp;tr.position.set(px+(i?.32:-.32),1.05+jumpY,.7);tr.scale.setScalar(1+(tier-1)*.3);if(party)tr.material.color.setHSL((partyHue+i*.2)%1,.9,.6)});trailG.visible=trailOp>0;
      // gate
      updateGate(R);if(R.gate){gateG.visible=true;gateG.position.z=-(R.gate.z)*ZU;
        for(let l=0;l<3;l++){const G=GL[l];const here=Math.round(R.x)===l&&(R.phase==='approach'||R.phase==='read');
          if(!R.gate.res){const pl=rm?0:Math.sin(t*5+l)*.05;G.field.material.opacity=(here?.5:.24)+pl;G.halo.material.opacity=here?.9:.5;G.pad.material.opacity=here?.9:.45;G.m.emissiveIntensity=here?3.4:2.2;const sc=here&&!rm?1.12+Math.sin(t*6)*.03:1;G.tile.scale.setScalar(sc)}
          G.tile.position.y=PH+AR+.55+(rm?0:Math.sin(t*2.2+l)*.05);{const near=Math.max(.55,Math.min(1,(R.gate.z-1)/5));if(R.gate.res||!(Math.round(R.x)===l))G.tile.scale.setScalar(near*(R.gate.res&&l===R.gate.pick?1:1))}
          G.tile.getWorldPosition(_v);G.tile.lookAt(camera.position.x,_v.y,camera.position.z);G.halo.quaternion.copy(G.tile.quaternion)}}
      else gateG.visible=false;
      // obstacles
      for(const m of obsLowPool)m.visible=false;for(const m of obsHighPool)m.visible=false;
      for(const o of (R.objs||[])){if(o.z<=.1||o.z>44)continue;const m=getObs(o.k);m.position.set((o.lane-1)*LANEW,0,-(o.z)*ZU)}
      // fx
      if(fxActive){let any=false;for(const m of fxPool){if(!m.visible)continue;const v=m.userData.v;m.position.addScaledVector(v,dt);v.y-=9*dt;m.userData.life-=dt*1.2*m.userData.dec;if(m.userData.life<=0){m.visible=false;continue}any=true;m.material.opacity=Math.max(0,m.userData.life);m.scale.setScalar(.4+m.userData.life*.9);m.quaternion.copy(camera.quaternion)}fxActive=any?1:0}
      // camera: smooth follow, speed FOV, kick on correct, shake on wrong/obstacle
      camX+=(px*.55-camX)*Math.min(1,dt*6);camShake=Math.max(camShake,R.shake||0);camShake=Math.max(0,camShake-dt*2.2);fovKick=Math.max(0,fovKick-dt*12);bloomFlash=Math.max(0,bloomFlash-dt*2.4);
      let sx=0,sy=0;if(camShake>.001&&!rm){sx=(Math.random()-.5)*.36*camShake;sy=(Math.random()-.5)*.36*camShake}
      const narrow=Hd>Wd*.9;const fov=(narrow?66:56)+(rm?0:(tier-1)*1.6)+fovKick;if(Math.abs(camera.fov-fov)>.01){camera.fov=fov;camera.updateProjectionMatrix()}
      camera.position.set(camX+sx,(narrow?3.2:2.85)+sy+jumpY*.22,narrow?5.9:5.3);camera.lookAt(px*.32,1.25+jumpY*.1,-10);
      const useComposer=composer&&!lowPower&&!rm;
      if(useComposer){bloom.strength=bloomBase+bloomFlash*.9+(party?.25:0);composer.render()}else renderer.render(scene,camera)},
    dispose(){try{for(const o of DISPOSE){o.dispose&&o.dispose()}if(composer)composer.dispose&&composer.dispose();renderer.dispose();cv.remove()}catch(e){}}
  };
  buildNurse(runSkin(),runAccessory());
  return api;
}
