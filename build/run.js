/* ---------- CODE RUN v4: 3D endless-runner study game ----------
   ADR (12/2/2026) — renderer: Three.js r170, pinned, loaded with a dynamic import from cdn.jsdelivr.net/npm only when #run opens.
   Why: the student rejected the 2D canvas look twice and asked for a real 3D engine; Three.js gives lights, soft shadows, fog and
   PBR materials at ~690 KB without a build step, and the artifact CSP allows scripts from cdn.jsdelivr.net/npm/.
   Alternatives: Babylon Lite (WebGPU-only, needs a bundler — no bundler in this build); inlining three.module.min.js (~690 KB added
   to a 1.6 MB page for every visitor, even those who never open the game); staying on 2D canvas (rejected by the student).
   Trade-offs: first open needs network (cached afterwards). If the import or WebGL fails, the v3 2D renderer below runs instead
   with a one-line note. Everything visual is procedural (geometry + canvas textures); no other libraries, no other fetches.
   Rules (student, 12/2): 5 hearts. Hearts are lost ONLY for wrong answers (gate or boss). Obstacles never cost a heart:
   −50 points and the streak resets. Boss correct: +300 and +1 heart (max 5).
   Flow per gate: READ card (untimed) → GO → approach with lanes A/B/C (options stay on screen) → result → next.
   Every 5th gate = BOSS (full NCLEX-style item via renderQ). End of run: summary with every miss and "Review these".
   Calm mode (html.calm) and prefers-reduced-motion: no shake, bob, flips, particles, flashing lights or idle animation; still playable. */
const RUN_THEMES={
  hall:{name:'Hospital hallway',ic:'🏥',player:'nurse'},
  body:{name:'Inside the body',ic:'🫀',player:'rbc'},
  city:{name:'Ambulance city run',ic:'🚑',player:'amb'}};
let RUN=null,RUN_LAST=null;
const RUN_BOSS=5;
const RUN_HEARTS=5;
const RUN_SPEEDS={chill:{name:'Chill',sub:'No obstacles, slower gates',spd:14,obs:0},normal:{name:'Normal',sub:'Obstacles: −50 points',spd:20,obs:1},fast:{name:'Fast',sub:'More obstacles: −50 points',spd:28,obs:2}};
const runRM=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const runTxt=s=>String(s==null?'':s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
VIEWS.run=()=>{const th=store.get('runtheme','hall'),sp=store.get('runspeed','chill');const best=store.get('runbest',{});
  return `<div class=sec-h><h2>Code Run</h2><p>Read each question at your own pace, then steer into the lane with the right answer. Every ${RUN_BOSS}th gate is a boss question. You have ${RUN_HEARTS} hearts: a wrong answer costs one, obstacles only cost points.</p></div>
  <div class=run-setup><div class=run-pick role=group aria-label="World">${Object.entries(RUN_THEMES).map(([k,t])=>`<button class="run-th${th===k?' on':''}" aria-pressed="${th===k}" onclick="store.set('runtheme','${k}');route()"><i>${t.ic}</i><b>${t.name}</b><small>Best ${best[k]||0}</small></button>`).join('')}</div>
   <div class=run-speed role=group aria-label="Speed">${Object.entries(RUN_SPEEDS).map(([k,v])=>`<button class="${sp===k?'on':''}" aria-pressed="${sp===k}" onclick="store.set('runspeed','${k}');route()"><b>${v.name}</b><small>${v.sub}</small></button>`).join('')}</div></div>
  <div class=run-stage id=runstage data-th="${th}"><canvas id=runcv aria-hidden=true></canvas><div class=run-3d id=run3dhost aria-hidden=true></div><p class=run-note id=runnote hidden></p>
   <div class=run-hud><span class=run-hearts id=runhearts></span><div class=run-prog id=runprog></div><span class=run-streak id=runstreak></span><span class=run-score id=runscore></span><button class="run-pz" id=runpz onclick="runPause()" aria-label="Pause" hidden>❚❚</button></div>
   <div class=run-lanes id=runlanes hidden></div>
   <div class=run-toast id=runtoast hidden></div>
   <div class=run-fb id=runflash hidden role=status aria-live=polite></div>
   <div class="run-over run-intro" id=runover><div class="run-card run-start"><span class=run-world><i>${RUN_THEMES[th].ic}</i>${RUN_THEMES[th].name}</span><h2>Code Run</h2>
     <ol class=run-how><li><b>Read</b> the question. The run waits for you.</li><li>Tap an answer, or press <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> (or <kbd>←</kbd><kbd>→</kbd> then <kbd>Space</kbd>).</li><li>Steer with <kbd>←</kbd><kbd>→</kbd>, jump <kbd>↑</kbd>, slide <kbd>↓</kbd>; on touch, swipe or tap a side.</li><li>Every ${RUN_BOSS}th gate is a full NCLEX-style boss question.</li></ol>
     <p class=run-how-s>Read, then tap an answer to run into its lane. Swipe to steer, jump or slide.</p>
     <ul class=run-rules aria-label="Rules"><li><b class=rr-h aria-hidden=true>♥</b>${RUN_HEARTS} hearts. Only a wrong answer costs a heart.</li><li><b class=rr-o aria-hidden=true>▲</b>Obstacles cost 50 points and reset your streak.</li><li><b class=rr-b aria-hidden=true>👑</b>Boss right: +300 and +1 heart (max ${RUN_HEARTS}).</li></ul>
     <button class="btn primary big" id=runstartbtn onclick="runStart()">Start run</button></div></div>
   <div class=run-read id=runread hidden></div>
   <div class=run-q id=runq hidden></div>
   <div class=run-over id=runpause hidden><div class=run-card><h2>Paused</h2><p>Press P or Esc to resume.</p><div class=qbtns><button class="btn primary big" onclick="runPause(false)">Resume</button><button class=btn onclick="runEnd()">End run · see summary</button></div></div></div>
  </div>
  <div class=run-pad><button onpointerdown="runPad('L')" aria-label="Move left">◀</button><button onpointerdown="runPad('U')">▲ Jump</button><button onpointerdown="runPad('D')">▼ Slide</button><button onpointerdown="runPad('R')" aria-label="Move right">▶</button></div>`};
VIEWS.run.after=()=>{if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}RUN=null;runSize();runDrawIdle();r3Init()};
function runSize(){const cv=$('#runcv');if(!cv)return;const st=$('#runstage');const w=st.clientWidth;const h=Math.round(w<600?Math.max(460,Math.min(560,innerHeight*.66)):Math.min(600,Math.max(440,w*.55)));
  const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=w*dpr;cv.height=h*dpr;cv.style.height=h+'px';st.style.height=h+'px';cv.getContext('2d').setTransform(dpr,0,0,dpr,0,0);cv._w=w;cv._h=h}
window.addEventListener('resize',()=>{if(!$('#runcv'))return;runSize();if(RUN&&!RUN.over)runRender(RUN);else runDrawIdle(true)});
function runRender(R){if(R3&&R3.ok)R3.render(R);else runDraw(R)}
function runPool(){return RF.filter(r=>filter==='all'||r[3]===filter)}
function runQPool(){const qb=QB.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});
  const miss=qb.filter(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]),un=qb.filter(q=>!QRES[q.id]);return shuffle(miss).concat(shuffle(un),shuffle(qb))}
function runStart(review){const th=store.get('runtheme','hall'),sp=RUN_SPEEDS[store.get('runspeed','chill')]||RUN_SPEEDS.chill;
  const queue=review&&RUN_LAST?[...RUN_LAST.missRF.map(m=>({k:'rf',it:m.it})),...RUN_LAST.missQ.map(q=>({k:'q',q}))]:null;
  if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}cancelAnimationFrame(runDrawIdle._r);
  RUN={th,T:RUN_THEMES[th],sp,lane:1,x:1,vx:0,y:0,vy:0,slide:0,land:0,step:0,hearts:RUN_HEARTS,score:0,dist:0,objs:[],t:0,inv:0,paused:false,over:false,phase:'read',gate:null,streak:0,best:0,gN:0,gOK:0,qN:0,qOK:0,
    missRF:[],missQ:[],rfOrder:shuffle(runPool().map((_,i)=>i)),rfi:0,qpool:runQPool(),qi:0,last:performance.now(),shake:0,nextObs:1e9,review:!!(queue&&queue.length),queue,qTotal:queue?queue.length:0,flashG:0};
  ['#runover','#runpause','#runq','#runflash','#runtoast'].forEach(s=>$(s).hidden=true);$('#runpz').hidden=false;RFX.parts=[];
  runHud();runNextGate();RUN.raf=requestAnimationFrame(runLoop);
  const sr=$('#runstage').getBoundingClientRect(),nav=document.querySelector('nav.bottom'),nb=nav&&nav.offsetParent?nav.offsetHeight:0,pad=document.querySelector('.run-pad'),ph=pad&&pad.offsetParent?pad.offsetHeight+10:0;
  if(sr.top<0||sr.bottom+ph>innerHeight-nb)window.scrollBy(0,sr.top-8)}
function runAlive(R){return R&&RUN===R&&!R.over&&$('#runcv')}
function runNextGate(){const R=RUN;if(!runAlive(R))return;$('#runlanes').hidden=true;$('#runflash').hidden=true;R.objs=[];R.gate=null;R.wait=false;R.nextObs=1e9;
  let it;
  if(R.review){const nx=R.queue.shift();if(!nx)return runEnd();R.qDone=R.qTotal-R.queue.length;if(nx.k==='q')return runBoss(nx.q);it=nx.it}
  else{if(R.gN>0&&R.gN%RUN_BOSS===0&&!R.bossDone){R.bossDone=true;return runBoss()}R.bossDone=false;
    const pool=runPool();if(!pool.length)return runEnd();if(R.rfi>=R.rfOrder.length){R.rfOrder=shuffle(pool.map((_,i)=>i));R.rfi=0}it=pool[R.rfOrder[R.rfi++]]}
  const opts=shuffle([it[1],...shuffle(it[2]).slice(0,2)]);R.gate={it,opts,ok:opts.indexOf(it[1]),z:null,res:null,pick:null,t:0};R.phase='read';R.lane=1;runHud();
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
function runBoss(q){const R=RUN;q=q||R.qpool[R.qi++%Math.max(1,R.qpool.length)];if(!q)return runNextGate();R.phase='boss';runHud();const box=$('#runq');box.hidden=false;
  const rule=R.review?'Review question. No hearts at stake.':`Right: +300 and +1 heart (max ${RUN_HEARTS}). Wrong: −1 heart.`;
  box.innerHTML=`<div class=run-qcard role=dialog aria-label="Boss question"><div class=run-qh><b tabindex=-1>👑 Boss question</b><small>${rule}</small></div><div id=runqq></div></div>`;box.scrollTop=0;
  box.querySelector('.run-qh b').focus({preventScroll:true});
  renderQ(q,$('#runqq'),{onDone:(s,m)=>{if(!runAlive(R))return;R.qN++;const ok=s>=m;if(ok){R.qOK++;R.score+=300;if(!R.review)R.hearts=Math.min(RUN_HEARTS,R.hearts+1)}else{R.missQ.push(q);if(!R.review){R.hearts--;R.shake=runRM()?0:.3}}runHud();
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
  document.addEventListener('pointerdown',e=>{if(!e.target.closest||!e.target.closest('#runcv,#run3dhost'))return;on=true;sx=e.clientX;sy=e.clientY;st=performance.now()});
  document.addEventListener('pointerup',e=>{if(!on)return;on=false;const R=RUN;if(!R||R.over||R.paused)return;const dx=e.clientX-sx,dy=e.clientY-sy,m=Math.max(Math.abs(dx),Math.abs(dy));
    if(m>=28)return runPad(Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'U':'D'));
    if(m<12&&performance.now()-st<400){const r=$('#runstage').getBoundingClientRect(),fx=(e.clientX-r.left)/r.width;if(fx<.36)runPad('L');else if(fx>.64)runPad('R')}})})();
function runPad(k){const R=RUN;if(!R||R.over||R.paused)return;if(R.phase==='read'){if(k==='L'||k==='R')runSel(k==='L'?-1:1);return}runKey(k)}
function runKey(k){const R=RUN;if(!R||R.over||R.paused||R.phase!=='approach')return;
  if(k==='L')R.lane=Math.max(0,R.lane-1);if(k==='R')R.lane=Math.min(2,R.lane+1);if(k==='U'&&R.y<=.01){R.vy=9.5;R.slide=0}if(k==='D'){R.slide=.75;if(R.y>0)R.vy=-14}runLanesPaint()}
function runHud(){const R=RUN;if(!R||!$('#runhearts'))return;const h=Math.max(0,R.hearts);
  const hb=$('#runhearts'),prev=+(hb.dataset.h||h);hb.dataset.h=h;hb.innerHTML=[...Array(RUN_HEARTS)].map((_,i)=>`<i class="${i<h?'on':''}${i===h&&prev>h?' lost':''}${i===h-1&&h>prev?' won':''}"><svg viewBox="0 0 24 22" aria-hidden=true><path d="M12 21.2 10.4 19.8C4.6 14.6 1 11.3 1 7.2 1 3.9 3.6 1.3 6.9 1.3c1.9 0 3.7.9 5.1 2.3 1.4-1.4 3.2-2.3 5.1-2.3 3.3 0 5.9 2.6 5.9 5.9 0 4.1-3.6 7.4-9.4 12.6z"/></svg></i>`).join('');hb.setAttribute('role','img');hb.setAttribute('aria-label',h+' of '+RUN_HEARTS+' hearts');
  let pips,lab;if(R.review){const n=Math.min(R.qTotal,10),f=Math.floor(Math.max(0,(R.qDone||1)-1)/R.qTotal*n);pips=[...Array(n)].map((_,i)=>i<f?'on':'');lab=`Review ${R.qDone||0}/${R.qTotal}`}
  else{const boss=R.phase==='boss'&&!R.review,k=boss?RUN_BOSS:R.gN%RUN_BOSS;pips=[...Array(RUN_BOSS)].map((_,i)=>i<k?'on':'');lab=boss?'Boss question':R.gN%RUN_BOSS===0&&R.gN>0&&!R.bossDone?'Boss next':`Boss in ${RUN_BOSS-k}`}
  $('#runprog').innerHTML=`<span class=rp-bar>${pips.map(c=>`<i class="${c}"></i>`).join('')}<b>👑</b></span><small>${lab}</small>`;
  $('#runscore').textContent=Math.floor(R.score);const m=Math.min(3,1+Math.floor(R.streak/3));$('#runstreak').textContent=R.streak>=2?`🔥 ${R.streak}${m>1?' ×'+m:''}`:''}
function runToast(html,ms){const f=$('#runtoast');if(!f)return;f.hidden=false;f.innerHTML=html;clearTimeout(f._t);f._t=setTimeout(()=>{f.hidden=true},ms||1100)}
// obstacles never cost a heart (student rule 12/2): −50 points and the streak resets, at every speed
function runHit(){const R=RUN;if(R.inv>0)return;R.inv=1.3;R.shake=runRM()?0:.3;R.streak=0;
  R.score=Math.max(0,R.score-50);runToast('Bumped: −50 points, streak reset');runHud()}
function runResolve(){const R=RUN,g=R.gate;R.phase='result';R.gN++;g.pick=R.lane;const ok=g.pick===g.ok;g.res=ok?'ok':'bad';g.t=0;$('#runlanes').hidden=true;
  const cv=$('#runcv'),pc=runProj(g.pick,1.6,cv._w,cv._h),fb=$('#runflash');fb.hidden=false;const r3=R3&&R3.ok;
  if(ok){R.gOK++;R.streak++;R.best=Math.max(R.best,R.streak);const mult=Math.min(3,1+Math.floor(R.streak/3));R.score+=100*mult;if(!runRM()){if(r3)R3.burst(g.pick,true);else{burst(pc.x,pc.y-90,'#34D399',26,220);burst(pc.x,pc.y-90,'#FDE047',12,180)}}
    fb.className='run-fb ok';fb.innerHTML=`<b class=fb-ic>✓</b><div><b>Correct: +${100*mult}</b><small>${esc(g.it[1])}</small></div>`;Gx.award(1,1,null);
    setTimeout(()=>{if(runAlive(R)&&R.phase==='result'&&R.gate===g)runNextGate()},1150)}
  else{R.streak=0;R.missRF.push({it:g.it,pick:g.opts[g.pick]});if(!R.review){R.hearts--;R.shake=runRM()?0:.28}if(r3&&!runRM())R3.burst(g.pick,false);R.wait=true;
    fb.className='run-fb bad';fb.innerHTML=`<b class=fb-ic>✗</b><div><b>Not quite: ${esc(g.it[0])}</b><small>You chose <s>${esc(g.opts[g.pick])}</s></small><small>Answer: <b>${esc(g.it[1])}</b> (Ch ${g.it[3]} ${esc(g.it[4])})</small>${R.review?'':`<small class=fb-h>−1 heart · ${Math.max(0,R.hearts)} left</small>`}</div><button class="btn primary" onclick="runContinue()">${R.hearts<=0?'See summary':'Continue'}</button>`;
    Gx.award(0,1,null);fb.querySelector('button').focus({preventScroll:true})}
  runHud()}
function runContinue(){const R=RUN;if(!R||!R.wait||R.paused)return;R.wait=false;if(R.hearts<=0)return runEnd();runNextGate()}
function runLoop(now){const R=RUN;if(!R||R.over)return;if(!$('#runcv')){R.over=true;return}R.raf=requestAnimationFrame(runLoop);
  const dt=Math.min(.05,Math.max(0,(now-R.last)/1000));R.last=now;if(R.paused||R.phase==='boss')return;const rm=runRM();
  const spd=R.phase==='approach'?R.sp.spd+Math.min(R.sp.obs?10:4,R.gN*.4):R.phase==='result'?(R.wait?5:R.sp.spd*.8):6;R.t+=dt;const dz=spd*dt*.5;R.dist+=dz;R.step+=dz*1.15;
  // critically damped spring toward target lane (smooth, no overshoot); stiffer when reduced motion
  const k=rm?420:190,d=2*Math.sqrt(k);R.vx+=(k*(R.lane-R.x)-d*R.vx)*dt;R.x+=R.vx*dt;if(Math.abs(R.lane-R.x)<.002&&Math.abs(R.vx)<.01){R.x=R.lane;R.vx=0}
  const wasAir=R.y>0;R.vy-=28*dt;R.y=Math.max(0,R.y+R.vy*dt);if(R.y===0){R.vy=Math.max(0,R.vy);if(wasAir)R.land=.18}
  R.slide=Math.max(0,R.slide-dt);R.inv=Math.max(0,R.inv-dt);R.shake=Math.max(0,R.shake-dt);R.land=Math.max(0,R.land-dt);
  if(R.phase==='approach'){const g=R.gate;
    if(R.t>=R.nextObs&&g.z>14){const high=Math.random()<.45;R.objs.push({k:high?'high':'low',lane:Math.floor(Math.random()*3),z:Math.min(g.z-7,30)});R.nextObs=R.t+(R.sp.obs===2?1.1:1.7)}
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
function runEnd(){const R=RUN;if(!R||R.over)return;R.over=true;cancelAnimationFrame(R.raf);if(!$('#runover'))return;RUN_LAST=R;
  const best=store.get('runbest',{});const sc=Math.floor(R.score);const nb=!R.review&&sc>(best[R.th]||0);if(nb){best[R.th]=sc;store.set('runbest',best)}
  ['#runlanes','#runq','#runread','#runflash','#runtoast','#runpause','#runpz'].forEach(s=>$(s).hidden=true);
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
  runRender({th,T:RUN_THEMES[th],x:1,vx:0,lane:1,y:0,slide:0,land:0,objs:[],dist:runRM()?0:now*2,step:runRM()?0:now*2.3,t:runRM()?0:now,inv:0,shake:0,phase:'idle'});
  cancelAnimationFrame(runDrawIdle._r);if(!once&&!runRM()&&!$('#runover').hidden&&!RUN)runDrawIdle._r=requestAnimationFrame(()=>runDrawIdle())}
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
/* ===================== CODE RUN 3D (Three.js r170) =====================
   One renderer per #run view; created in VIEWS.run.after → r3Init, disposed on re-render, route leave or failure.
   World units: metres. Player at z=0 running toward −z; the world scrolls toward +z. Logic z (RUN.gate.z, objs[].z) × R3_ZK = metres ahead. */
const RUN3D_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const R3_ZK=1.7,R3_LW=2.3,R3_LC=['#6366F1','#EC4899','#14B8A6'];
let R3=null,R3_LIB=null,R3_FAIL='';
function r3Note(msg){const n=$('#runnote');if(!n)return;n.hidden=!msg;n.textContent=msg||''}
function r3Dispose(){if(R3){try{R3.dispose()}catch(e){}}R3=null;const cv=$('#runcv');if(cv)cv.classList.remove('r3off')}
function r3Init(){r3Dispose();const host=$('#run3dhost');if(!host)return;const tok={};r3Init.tok=tok;
  if(!R3_LIB)R3_LIB=import(RUN3D_URL);
  R3_LIB.then(T=>{if(r3Init.tok!==tok||!host.isConnected)return;
    try{R3=r3Create(T,host,store.get('runtheme','hall'));R3_FAIL=''}catch(e){R3=null;R3_FAIL='webgl';host.innerHTML='';r3Note('3D needs WebGL, which is off in this browser. Showing the 2D view.');return}
    $('#runcv').classList.add('r3off');r3Note('');if(RUN&&!RUN.over)runRender(RUN);else runDrawIdle(true),runDrawIdle()})
   .catch(()=>{R3_LIB=null;R3_FAIL='load';if(r3Init.tok===tok)r3Note('3D view could not load (offline?). Showing the 2D view.')})}
window.addEventListener('hashchange',()=>{if(!/^#run(\b|-|$)/.test(location.hash))r3Dispose()});
function r3Create(T,host,th){
  const phone=host.clientWidth<600||matchMedia('(pointer:coarse)').matches;
  const bag=[];const K=o=>(bag.push(o),o);
  const renderer=new T.WebGLRenderer({antialias:!phone,powerPreference:'high-performance',failIfMajorPerformanceCaveat:false});
  let prMax=Math.min(window.devicePixelRatio||1,phone?1:1.5);let pr=prMax;renderer.setPixelRatio(pr);
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  renderer.shadowMap.enabled=!phone;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const cvs=renderer.domElement;cvs.id='run3d';host.appendChild(cvs);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.1,420);scene.add(cam);
  // ---------- helpers
  const rng=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(th.length*7919+11);
  const M=(c,o)=>K(new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:0},o||{})));
  const MB=(c,o)=>K(new T.MeshBasicMaterial(Object.assign({color:c},o||{})));
  const EM=(c,i)=>M(c,{emissive:c,emissiveIntensity:i==null?1.4:i,roughness:.4});
  const box=(w,h,d)=>K(new T.BoxGeometry(w,h,d)),cyl=(a,b,h,s)=>K(new T.CylinderGeometry(a,b,h,s||14)),sph=(r,a,b)=>K(new T.SphereGeometry(r,a||18,b||14)),
    cap=(r,l)=>K(new T.CapsuleGeometry(r,l,5,12)),pln=(w,h)=>K(new T.PlaneGeometry(w,h)),tor=(r,t,a)=>K(new T.TorusGeometry(r,t,10,28,a||Math.PI*2));
  const mesh=(g,m,x,y,z,par,cast)=>{const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);if(par)par.add(o);if(cast&&!phone)o.castShadow=true;return o};
  const grp=(par,x,y,z)=>{const g=new T.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);return g};
  const tex=(w,h,draw,rx,ry,srgb)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=K(new T.CanvasTexture(c));
    if(srgb!==false)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
  const glowTex=tex(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  const blobTex=tex(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
  const glow=(col,s,par,x,y,z,op)=>{const m=new T.Sprite(K(new T.SpriteMaterial({map:glowTex,color:col,transparent:true,opacity:op==null?.8:op,blending:T.AdditiveBlending,depthWrite:false})));m.scale.set(s,s,1);m.position.set(x||0,y||0,z||0);(par||scene).add(m);return m};
  const blob=(par,w,d)=>{const m=mesh(pln(1,1),MB('#000',{map:blobTex,transparent:true,depthWrite:false}),0,.02,0,par);m.rotation.x=-Math.PI/2;m.scale.set(w,d,1);m.renderOrder=1;return m};
  const label=(txt,w,h,bg,fg,font)=>tex(w,h,(c)=>{c.fillStyle=bg;rr(c,0,0,w,h,h*.16);c.fill();c.fillStyle=fg;c.font=font||`800 ${h*.5}px Inter,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+2)});
  // scrolling props: z = wrap(base + S) in [-span+near, near]
  const scrollers=[];const scroll=(o,base,span,near)=>{scrollers.push({o,base,span,near:near==null?14:near});return o};
  const wrapZ=(b,S,span,near)=>((b+S)%span+span)%span-(span-near);
  const laneX=l=>(l-1)*R3_LW;
  // ---------- world
  const W=r3World[th](T,{glowTex,scene,M,MB,EM,box,cyl,sph,cap,pln,tor,mesh,grp,tex,rr,glow,blob,label,scroll,rng,K,phone,laneX});
  // image-based light: PMREM from a tiny procedural scene (gradient dome + bright panels) so glossy floors and metals reflect
  {const es=new T.Scene(),eg=[];const ed=new T.Mesh(K(new T.SphereGeometry(50,24,12)),MB('#fff',{map:tex(16,128,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);W.env.forEach((col,i)=>g.addColorStop(i/(W.env.length-1),col));c.fillStyle=g;c.fillRect(0,0,w,h)}),side:T.BackSide}));es.add(ed);
   for(let i=0;i<6;i++){const m=new T.Mesh(K(new T.PlaneGeometry(10,4)),MB(W.envPanel||'#fff'));m.position.set((i%3-1)*16,30,-30+Math.floor(i/3)*40);m.lookAt(0,0,0);es.add(m)}
   const pm=new T.PMREMGenerator(renderer);const rt=pm.fromScene(es,.02);scene.environment=K(rt.texture);bag.push(rt);pm.dispose();scene.environmentIntensity=W.envI==null?.6:W.envI}
  // lights shared: sun follows the player so the shadow map stays tight
  const hemi=new T.HemisphereLight(W.sky,W.ground,W.hemiI);scene.add(hemi);
  const sun=new T.DirectionalLight(W.sunC,W.sunI);sun.position.set(...W.sunP);scene.add(sun);scene.add(sun.target);
  if(!phone){sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-9;sc.right=9;sc.top=12;sc.bottom=-12;sc.near=1;sc.far=70;sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;sun.shadow.radius=4}
  // ---------- player rig
  const rig=r3Rigs[W.rig](T,{M,EM,MB,box,cyl,sph,cap,pln,tor,mesh,grp,tex,glow,blob,K,phone,label});scene.add(rig.g);
  const pShadow=blob(scene,W.rig==='amb'?2.6:1.2,W.rig==='amb'?4.2:1);
  // ---------- gates: 3 arches with energy field, answer panel, letter badge
  const fieldMat=c=>K(new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{c:{value:new T.Color(c)},t:{value:0},a:{value:1}},
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 c;uniform float t;uniform float a;varying vec2 vU;void main(){float e=min(min(vU.x,1.-vU.x),1.-vU.y);float rim=1.-smoothstep(0.,.14,e);float s=.5+.5*sin(vU.y*46.-t*7.);float h=.5+.5*sin(vU.x*9.+t*2.+vU.y*5.);gl_FragColor=vec4(c*(1.2+rim),a*(.10+.16*s*h+.55*rim)*(.45+.55*vU.y));}'}));
  const gateG=grp(scene);gateG.visible=false;const gates=[];
  const panelDraw=(c,w,h,l,txt,st)=>{c.clearRect(0,0,w,h);const col=st==='ok'||st==='key'?'#10B981':st==='bad'?'#EF4444':R3_LC[l];
    c.fillStyle='rgba(8,12,32,.9)';rr(c,6,6,w-12,h-12,34);c.fill();c.lineWidth=10;c.strokeStyle=col;rr(c,6,6,w-12,h-12,34);c.stroke();
    c.fillStyle=col;rr(c,26,h/2-52,104,104,24);c.fill();c.fillStyle='#fff';c.font='900 70px Inter,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(st==='ok'||st==='key'?'✓':st==='bad'?'✗':'ABC'[l],78,h/2+4);
    const mw=w-190;let fs=74,lines;const words=String(txt).split(/\s+/);
    for(;fs>=34;fs-=4){c.font=`800 ${fs}px Inter,system-ui,sans-serif`;lines=[];let ln='';for(const x of words){const s=ln?ln+' '+x:x;if(c.measureText(s).width>mw&&ln){lines.push(ln);ln=x}else ln=s}lines.push(ln);if(lines.length<=2&&lines.every(L=>c.measureText(L).width<=mw))break}
    if(lines.length>2){lines=lines.slice(0,2);lines[1]+='…'}c.textAlign='left';c.fillStyle='#fff';lines.forEach((L,i)=>c.fillText(L,154,h/2+(i-(lines.length-1)/2)*fs*1.08+3))};
  for(let l=0;l<3;l++){const g=grp(gateG,laneX(l)),col=R3_LC[l];const mat=M(col,{emissive:col,emissiveIntensity:.9,roughness:.25,metalness:.35}),dark=M('#1E293B',{roughness:.4,metalness:.6});
    const L=grp(g,-1.02),Rr=grp(g,1.02);[L,Rr].forEach(p=>{mesh(cyl(.13,.15,2.7,12),mat,0,1.35,0,p,true);mesh(box(.5,.18,.5),dark,0,.09,0,p,true);mesh(cyl(.2,.2,.12,14),dark,0,2.72,0,p)});
    const top=grp(g,0,2.7);const arch=mesh(tor(1.02,.13,Math.PI),mat,0,0,0,top,true);
    const field=mesh(pln(2.04,3.6),fieldMat(col),0,1.75,-.02,g);
    const cv=document.createElement('canvas');cv.width=640;cv.height=224;const pt=K(new T.CanvasTexture(cv));pt.colorSpace=T.SRGBColorSpace;pt.anisotropy=8;
    const panel=mesh(pln(2.2,.77),MB('#fff',{map:pt,transparent:true,toneMapped:false}),0,2.38,.08,g);
    const badge=mesh(K(new T.CircleGeometry(.34,28)),MB('#fff',{map:label('ABC'[l],128,128,col,'#fff','900 80px Inter,system-ui,sans-serif'),transparent:true,toneMapped:false}),0,3.95,.05,g);
    const halo=glow(col,3.2,g,0,3.0,-.1,.35);
    const strip=mesh(pln(R3_LW*.92,60),MB(col,{transparent:true,opacity:.12,blending:T.AdditiveBlending,depthWrite:false}),laneX(l),.03,-24,scene);strip.rotation.x=-Math.PI/2;
    gates.push({g,L,Rr,top,arch,field,cv,pt,panel,badge,halo,mat,strip,col:new T.Color(col),key:''})}
  // ---------- obstacles (pooled per kind)
  const pools={low:[],high:[]};
  const getObs=(k)=>{let m=pools[k].find(x=>!x.userData.used);if(!m){m=k==='low'?W.obsLow():W.obsHigh();m.userData.kind=k;pools[k].push(m);scene.add(m)}m.userData.used=true;return m};
  // ---------- particles (bounded pool)
  const PN=phone?120:220,pp=new Float32Array(PN*3),pc=new Float32Array(PN*3),pv=new Float32Array(PN*3),pl=new Float32Array(PN);let pi=0;
  for(let i=0;i<PN;i++)pp[i*3+1]=-999;
  const pg=K(new T.BufferGeometry());pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));
  const pts=new T.Points(pg,K(new T.PointsMaterial({size:.22,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));pts.frustumCulled=false;scene.add(pts);
  const tmpC=new T.Color();
  function burst(x,y,z,cols,n,sp){for(let k=0;k<n;k++){const i=pi++%PN,a=Math.random()*Math.PI*2,e=Math.random()*Math.PI-.3,v=(sp||6)*(.35+Math.random()*.8);
    pp[i*3]=x;pp[i*3+1]=y;pp[i*3+2]=z;pv[i*3]=Math.cos(a)*Math.cos(e)*v;pv[i*3+1]=Math.abs(Math.sin(e))*v+2;pv[i*3+2]=Math.sin(a)*Math.cos(e)*v*.6;pl[i]=1;
    tmpC.set(cols[k%cols.length]);pc[i*3]=tmpC.r;pc[i*3+1]=tmpC.g;pc[i*3+2]=tmpC.b}}
  // ---------- state
  let lockPr=false,last=performance.now(),camX=0,camRoll=0,fov=60,lastGate=null,ftAvg=16,ftN=0,dead=false,raf2=0;
  const camP=new T.Vector3(0,3.4,7),look=new T.Vector3(),showV=new T.Vector3(),showL=new T.Vector3();let showK=1,lastVO=0;
  function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;if(cvs._w===w&&cvs._h===h)return;cvs._w=w;cvs._h=h;renderer.setSize(w,h,false);cvs.style.width=w+'px';cvs.style.height=h+'px';cam.aspect=w/h;cam.updateProjectionMatrix()}
  function render(R){if(dead)return;if(!host.isConnected){api.dispose();return}resize();
    const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;const rm=runRM(),tt=rm?0:now/1000;
    const S=(R.dist||0)*R3_ZK,px=laneX(R.x==null?1:R.x),py=Math.max(0,(R.y||0)*.9);
    for(const s of scrollers)s.o.position.z=wrapZ(s.base,S,s.span,s.near);
    const gz=R.gate&&(R.phase==='read'||R.phase==='approach'||R.phase==='result')?-(R.gate.z==null?34:R.gate.z)*R3_ZK:null;
    W.update(S,tt,dt,R,{gz,px,rm});
    rig.g.position.set(px,py,0);rig.update(R,tt,dt,rm);pShadow.position.x=px;const sh=1/(1+py*.5);pShadow.scale.set((W.rig==='amb'?2.6:1.2)*sh,(W.rig==='amb'?4.2:1)*sh,1);pShadow.material.opacity=sh;
    // gates
    const g=R.gate;gateG.visible=gz!=null&&gz<8;
    if(gateG.visible){gateG.position.z=gz;if(g!==lastGate){lastGate=g;gates.forEach(G=>G.key='')}
      gates.forEach((G,l)=>{let st='';if(g.res){if(l===g.pick)st=g.res;else if(l===g.ok)st='key'}const key=st+'|'+g.opts[l];
        if(G.key!==key){G.key=key;panelDraw(G.cv.getContext('2d'),G.cv.width,G.cv.height,l,g.opts[l],st);G.pt.needsUpdate=true}
        const here=R.lane===l&&!g.res,c=st==='ok'||st==='key'?'#10B981':st==='bad'?'#EF4444':null;G.mat.emissive.set(c||G.col);G.mat.color.set(c||G.col);G.mat.emissiveIntensity=here?1.6+.4*Math.sin(tt*8):st?1.5:.75;
        G.field.material.uniforms.t.value=tt;G.field.material.uniforms.c.value.set(c||G.col);G.halo.material.color.set(c||G.col);
        const open=st==='ok'?Math.min(1,(g.t||0)*2.2):0;G.L.position.x=-1.02-open*1.4;G.Rr.position.x=1.02+open*1.4;G.top.position.y=2.7+open*2.4;G.top.scale.setScalar(1+open*.5);
        G.field.material.uniforms.a.value=(st==='ok'?1-open:1)*(here?1.5:g.res&&!st?.35:1);G.panel.visible=!(st==='ok'&&open>.6);
        const s=here?1.06:1;G.g.scale.lerp({x:s,y:s,z:s},Math.min(1,dt*10));G.g.position.y=st==='bad'&&!rm?Math.sin((g.t||0)*40)*.04*Math.max(0,1-(g.t||0)*2):0;
        G.dim=g.res&&!st;G.panel.material.opacity=G.dim?.35:1;G.badge.material.opacity=G.dim?.35:1;G.halo.material.opacity=G.dim?.1:here?.6:.35;
        G.strip.visible=!g.res&&(R.phase==='read'||R.phase==='approach');G.strip.material.opacity=(R.lane===l?.3:.08)*(W.stripK||1)})}
    else gates.forEach(G=>G.strip.visible=false);
    // obstacles
    for(const k in pools)pools[k].forEach(m=>m.userData.used=false);
    for(const o of R.objs||[]){if(o.z<-4||o.z>46)continue;const m=o._m&&o._m.userData.kind===o.k&&!o._m.userData.used?o._m:getObs(o.k);m.userData.used=true;o._m=m;
      m.position.set(laneX(o.lane),0,-o.z*R3_ZK);if(o.hit&&!rm){o._f=(o._f||0)+dt;m.position.y=o._f*4-o._f*o._f*9;m.position.x+=o._f*3*(o.lane>=1?1:-1);m.rotation.z=-o._f*5}else{m.rotation.z=0}
      if(m.userData.anim)m.userData.anim(tt,o)}
    for(const k in pools)pools[k].forEach(m=>m.visible=m.userData.used);
    // particles
    let alive=0;for(let i=0;i<PN;i++){if(pl[i]<=0)continue;alive++;pl[i]-=dt*1.25;if(pl[i]<=0){pp[i*3+1]=-999;continue}pv[i*3+1]-=12*dt;pp[i*3]+=pv[i*3]*dt;pp[i*3+1]+=pv[i*3+1]*dt;pp[i*3+2]+=pv[i*3+2]*dt+(R.phase==='approach'||R.phase==='result'?(R.sp?R.sp.spd*.5*R3_ZK*dt:0):0)}
    if(alive||api._pAlive){pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true}api._pAlive=alive;
    // camera: smooth chase with lean; portrait pulls back
    const asp=cam.aspect,port=asp<1,C=W.cam,k=1-Math.exp(-dt*(rm?14:6));
    camX+=(px*(port?.42:.55)-camX)*k;const roll=rm?0:-(R.vx||0)*.012;camRoll+=(roll-camRoll)*k;
    const tf=(port?C.fovP:C.fov)+(R.phase==='approach'&&!rm?4:0);fov+=(tf-fov)*Math.min(1,dt*3);if(Math.abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}
    const idle=R.phase==='idle';showK+=((idle?1:0)-showK)*(idle?1:1-Math.exp(-dt*2.2));
    camP.set(camX,(port?C.yP:C.y)+py*.35,port?C.zP:C.z);look.set(camX*.8,C.ly+py*.25,C.lz);
    if(showK>.001){const a=(rm?0:Math.sin(now/1000*.25)*.35)+C.show[3],sx=C.show[0],sz=C.show[2];const ox=Math.cos(a)*sx-Math.sin(a)*sz,oz=Math.sin(a)*sx+Math.cos(a)*sz;
      camP.lerp(showV.set(px+ox,C.show[1],oz),showK);look.lerp(showL.set(px,C.show[4],0),showK)}
    if(R.shake>0&&!rm){camP.x+=(Math.random()-.5)*.25*R.shake;camP.y+=(Math.random()-.5)*.25*R.shake}
    cam.position.copy(camP);cam.lookAt(look);cam.rotation.z+=camRoll*(1-showK);
    const vo=showK>.01&&cam.aspect>1.3?-cvs._w*.2*showK:0;if(vo!==lastVO){lastVO=vo;if(vo)cam.setViewOffset(cvs._w,cvs._h,vo,0,cvs._w,cvs._h);else cam.clearViewOffset()}
    sun.position.set(px+W.sunP[0],W.sunP[1],W.sunP[2]);sun.target.position.set(px,0,-6);
    renderer.render(scene,cam);
    // adaptive pixel ratio (frame time avg over ~40 frames)
    ftAvg+=(dt*1000-ftAvg)*.05;if(!lockPr&&++ftN>40){ftN=0;let np=pr;if(ftAvg>26&&pr>.6)np=Math.max(.6,pr-.2);else if(ftAvg<15&&pr<prMax)np=Math.min(prMax,pr+.1);if(np!==pr){pr=np;renderer.setPixelRatio(pr);cvs._w=0;resize()}}}
  const api={ok:true,th,render,
    burst(l,ok){const x=laneX(l);burst(x,2.2,-2.4,ok?['#34D399','#FDE047','#A7F3D0','#fff']:['#F87171','#FCA5A5'],ok?70:26,ok?7:4);if(rig.react)rig.react(ok)},
    get pr(){return pr},lockPR(v){prMax=v;pr=v;lockPr=true;renderer.setPixelRatio(v);cvs._w=0;resize()},stats:()=>({alive:api._pAlive||0,pr,ft:Math.round(ftAvg),calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures}),
    dispose(){if(dead)return;dead=true;cancelAnimationFrame(raf2);scene.traverse(o=>{if(o.geometry)bag.push(o.geometry);if(o.material)[].concat(o.material).forEach(m=>{bag.push(m);for(const k in m)if(m[k]&&m[k].isTexture)bag.push(m[k])})});
      new Set(bag).forEach(o=>{try{o.dispose()}catch(e){}});renderer.renderLists.dispose();renderer.dispose();try{renderer.forceContextLoss()}catch(e){}cvs.remove();if(R3===api)R3=null;const c=$('#runcv');if(c)c.classList.remove('r3off')}};
  return api}
/* ---------- worlds: each returns lights/fog config, camera rig, scenery update and obstacle factories ---------- */
const r3World={
 hall(T,H){const{scene,M,MB,EM,box,cyl,sph,cap,pln,mesh,grp,tex,rr,glow,label,scroll,rng,phone}=H;
  scene.background=new T.Color('#D8E4F0');scene.fog=new T.Fog('#D8E4F0',20,92);
  const HW=6.2,CH=4.6,SP=120;
  // floor: speckled vinyl tiles + a centre runner band; walls: wainscot, bumper rail, painted upper wall; ceiling tiles
  const floorT=tex(512,512,(c,w,h)=>{c.fillStyle='#E9EEF5';c.fillRect(0,0,w,h);
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=(x+y)%2?'#E2E8F0':'#EDF1F7';c.fillRect(x*128,y*128,128,128)}
    for(let i=0;i<6000;i++){c.fillStyle=`rgba(${80+rng()*80|0},${90+rng()*70|0},${120+rng()*70|0},${.06+rng()*.14})`;c.fillRect(rng()*w,rng()*h,2,2)}
    c.strokeStyle='rgba(100,116,139,.3)';c.lineWidth=2;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(0,i*128);c.lineTo(w,i*128);c.stroke();c.beginPath();c.moveTo(i*128,0);c.lineTo(i*128,h);c.stroke()}
    [['#22C55E',.06],['#3B82F6',.09],['#F59E0B',.91],['#EC4899',.94]].forEach(([col,x])=>{c.fillStyle=col;c.fillRect(x*w-5,0,10,h)})},1,SP/8);
  const floor=mesh(pln(HW*2,SP),M('#fff',{map:floorT,roughness:.22,metalness:.05}),0,0,-SP/2+14,scene);floor.rotation.x=-Math.PI/2;floor.receiveShadow=!phone;
  const wallT=tex(512,256,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#F8F5EF');g.addColorStop(.7,'#EFEAE0');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(0,0,0,.05)';for(let x=0;x<w;x+=128)c.fillRect(x,0,2,h*.7);
    g=c.createLinearGradient(0,h*.7,0,h);g.addColorStop(0,'#2DD4BF');g.addColorStop(1,'#0F766E');c.fillStyle=g;c.fillRect(0,h*.72,w,h*.28);c.fillStyle='#F8FAFC';c.fillRect(0,h*.7,w,h*.025);c.fillStyle='rgba(255,255,255,.25)';for(let x=0;x<w;x+=64)c.fillRect(x,h*.74,2,h*.26)},SP/8,1);
  const wallM=M('#fff',{map:wallT,roughness:.85});
  [-1,1].forEach(s=>{const wl=mesh(pln(SP,CH),wallM,s*HW,CH/2,-SP/2+14,scene);wl.rotation.y=-s*Math.PI/2;wl.receiveShadow=!phone;
    const rail=mesh(cyl(.05,.05,SP,8),M('#B45309',{roughness:.35}),s*(HW-.12),1.0,-SP/2+14,scene);rail.rotation.x=Math.PI/2;
    mesh(box(.06,.14,SP),M('#334155',{roughness:.5}),s*(HW-.03),.07,-SP/2+14,scene)});
  const ceilT=tex(256,256,(c,w,h)=>{c.fillStyle='#F8FAFC';c.fillRect(0,0,w,h);c.strokeStyle='#CBD5E1';c.lineWidth=4;c.strokeRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle='rgba(148,163,184,.25)';c.fillRect(Math.random()*w,Math.random()*h,2,1)}},HW*2/2.4,SP/2.4);
  const ceil=mesh(pln(HW*2,SP),M('#fff',{map:ceilT,roughness:.9}),0,CH,-SP/2+14,scene);ceil.rotation.x=Math.PI/2;
  // ceiling light panels
  const lightM=EM('#FFFFFF',2.6);for(let z=0;z<SP;z+=7){const p=scroll(grp(scene),z,SP);mesh(box(1.4,.06,2.6),lightM,0,CH-.04,0,p);mesh(box(1.6,.04,2.8),M('#94A3B8'),0,CH-.01,0,p);glow('#FFFBEB',3.4,p,0,CH-.35,0,.35)}
  // doors with room numbers + windows, alternating; set dressing between
  const doorCols=['#7DD3FC','#C4B5FD','#99F6E4','#FBCFE8'],frameM=M('#475569',{roughness:.5}),glassM=EM('#E0F2FE',.6),kickM=M('#94A3B8',{metalness:.5,roughness:.3});
  const skyT=tex(256,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#60A5FA');g.addColorStop(.7,'#BFDBFE');g.addColorStop(1,'#DCFCE7');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.8)';[[60,70,40],[170,50,30],[120,110,26]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,7);c.arc(x+r,y+6,r*.8,0,7);c.arc(x-r,y+8,r*.7,0,7);c.fill()});
    c.fillStyle='#86EFAC';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=16)c.lineTo(x,h*.82-Math.sin(x*.04)*10);c.lineTo(w,h);c.fill()});
  const winM=MB('#fff',{map:skyT});
  let n=0;
  for(let z=0;z<SP;z+=10){[-1,1].forEach(s=>{const k=n++;const p=scroll(grp(scene,s*(HW-.02)),z+(s>0?5:0),SP);p.rotation.y=-s*Math.PI/2;
    if(k%3!==2){// door
      mesh(box(1.5,2.5,.12),frameM,0,1.25,0,p);const d=mesh(box(1.3,2.35,.1),M(doorCols[k%4],{roughness:.5}),0,1.2,.05,p);mesh(box(.3,.5,.02),glassM,.3,1.65,.06,d);mesh(box(1.3,.3,.02),kickM,0,-1.0,.06,d);
      mesh(box(.04,.04,.18),kickM,-.5,0,.1,d);
      mesh(pln(.7,.3),MB('#fff',{map:label(String(400+k*2),256,110,'#1E3A8A','#fff')}),0,2.75,.08,p)}
    else{// window onto the courtyard
      mesh(box(3.2,1.9,.1),frameM,0,2.0,0,p);mesh(pln(3.0,1.7),winM,0,2.0,.06,p);mesh(box(.06,1.7,.04),frameM,0,2.0,.08,p);mesh(box(3.0,.06,.04),frameM,0,2.1,.08,p);mesh(box(3.3,.08,.3),M('#E2E8F0'),0,1.02,.15,p)}
  })}
  // equipment along the walls (beds, IV poles, linen carts, vitals monitors, chairs, sanitizer)
  const white=M('#F1F5F9',{roughness:.5}),steel=M('#CBD5E1',{metalness:.7,roughness:.25}),blue=M('#3B82F6',{roughness:.6}),dark=M('#334155',{roughness:.5});
  const props=[
    p=>{// bed
      mesh(box(.95,.12,2.1),steel,0,.6,0,p,true);mesh(box(.9,.16,2.0),white,0,.74,0,p,true);mesh(box(.7,.12,.35),M('#E0F2FE'),0,.88,-.75,p);mesh(box(.92,.06,1.2),M('#93C5FD'),0,.85,.35,p);
      [-1,1].forEach(a=>{mesh(box(.05,.28,1.0),steel,a*.47,.9,.1,p);[-1,1].forEach(b=>mesh(cyl(.03,.03,.6,6),steel,a*.4,.3,b*.9,p))});mesh(box(.9,.5,.05),steel,0,.95,-1.05,p)},
    p=>{// IV pole + pump
      mesh(cyl(.02,.02,2.1,6),steel,0,1.05,0,p,true);mesh(box(.12,.22,.06),M('#E0F2FE',{transparent:true,opacity:.8}),.1,1.95,0,p);mesh(box(.22,.18,.12),dark,0,1.15,.05,p);mesh(box(.14,.06,.01),EM('#34D399',1.2),0,1.18,.115,p);
      for(let a=0;a<5;a++){const l=mesh(box(.3,.03,.04),steel,0,.06,0,p);l.rotation.y=a*1.256}},
    p=>{// linen cart
      mesh(box(.7,1.1,1.1),M('#0EA5E9',{roughness:.5}),0,.7,0,p,true);mesh(box(.72,.05,1.12),steel,0,1.27,0,p);mesh(box(.6,.5,.02),M('#F8FAFC'),0,.75,.56,p)},
    p=>{// vitals monitor on stand
      mesh(cyl(.03,.03,1.3,6),steel,0,.65,0,p,true);const sc=mesh(box(.5,.38,.12),dark,0,1.45,0,p,true);
      mesh(pln(.44,.3),MB('#fff',{map:tex(128,96,(c,w,h)=>{c.fillStyle='#020617';c.fillRect(0,0,w,h);c.strokeStyle='#22C55E';c.lineWidth=3;c.beginPath();for(let x=0;x<w;x++){const y=40+(x%42>18&&x%42<24?(x%42-21)*-10:Math.sin(x*.3)*2);x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle='#22C55E';c.font='bold 18px sans-serif';c.fillText('HR 78',6,84);c.fillStyle='#38BDF8';c.fillText('SpO2 97',64,84)}),toneMapped:false}),0,0,.065,sc)},
    p=>{// row of chairs
      for(let i=-1;i<=1;i++){mesh(box(.5,.08,.5),blue,0,.46,i*.6,p,true);mesh(box(.08,.5,.5),blue,-.22,.72,i*.6,p);mesh(box(.04,.46,.04),steel,0,.23,i*.6,p)}}];
  for(let z=0;z<SP;z+=10){[-1,1].forEach((s,j)=>{const p=scroll(grp(scene,s*5.25),z+(s>0?0:5),SP);p.rotation.y=-s*Math.PI/2+Math.PI;props[((z/10)*2+j)%props.length](p);
    if(j===0){const sn=scroll(grp(scene,-HW+.04),z+2.5,SP);sn.rotation.y=Math.PI/2;mesh(box(.14,.26,.1),white,0,1.4,.05,sn);mesh(box(.08,.05,.08),M('#38BDF8'),0,1.25,.08,sn)}})}
  // nurses' station: counter with monitors + hanging sign
  const ns=scroll(grp(scene,-4.6),60,SP);mesh(box(1.4,1.1,5),M('#F8FAFC',{roughness:.4}),0,.55,0,ns,true);mesh(box(1.5,.06,5.1),M('#6366F1',{roughness:.3}),0,1.13,0,ns);mesh(box(.04,.3,5),M('#A5B4FC'),.72,.6,0,ns);
  for(let i=-1;i<=1;i++){const mo=mesh(box(.08,.4,.6),dark,-.2,1.42,i*1.4,ns);mo.rotation.y=.2;mesh(pln(.55,.35),EM('#38BDF8',.9),.05,0,0,mo).rotation.y=Math.PI/2}
  mesh(pln(2.4,.5),MB('#fff',{map:label("Nurses' station",512,108,'#0F766E','#fff'),side:T.DoubleSide}),.3,3.2,0,ns).rotation.y=Math.PI/2;
  // hanging direction signs over the corridor (hidden near a gate so they never cover answers)
  const signs=['ICU  →','←  4 West','Radiology  →','←  Lab','Burn unit  →','←  Endoscopy'].map(s=>label(s,512,112,'#1E3A8A','#fff'));const hs=[];
  for(let i=0;i<3;i++){const p=scroll(grp(scene),i*40+20,SP);mesh(cyl(.015,.015,.6,4),steel,-.9,CH-.3,0,p);mesh(cyl(.015,.015,.6,4),steel,.9,CH-.3,0,p);const pl=mesh(pln(2.6,.56),MB('#fff',{map:signs[i*2]}),0,CH-.82,0,p);mesh(box(2.64,.6,.04),M('#1E3A8A'),0,CH-.82,-.03,p);hs.push({p,pl,i})}
  return{env:['#F8FAFC','#E0E7FF','#C7D2FE','#CBD5E1','#94A3B8'],envPanel:'#FFFFFF',envI:.8,stripK:.55,sky:'#FFFFFF',ground:'#94A3B8',hemiI:1.3,sunC:'#FFF7ED',sunI:1.6,sunP:[3,9,4],rig:'nurse',
    cam:{fov:58,fovP:72,y:3.1,yP:3.6,z:6.4,zP:8.4,ly:1.35,lz:-10,show:[2.0,1.55,-4.6,0,1.15]},
    update(S,t,dt,R,o){hs.forEach(h=>{h.p.visible=o.gz==null||Math.abs(h.p.position.z-o.gz)>7;const k=Math.floor((S+h.i*40+20)/SP);h.pl.material.map=signs[(h.i*2+k)%signs.length]})},
    obsLow(){const p=new T.Group();// crash cart
      mesh(box(1.25,.8,.75),M('#DC2626',{roughness:.45}),0,.52,0,p,true);for(let i=0;i<3;i++)mesh(box(1.18,.02,.02),M('#7F1D1D'),0,.3+i*.22,.38,p);for(let i=0;i<3;i++)mesh(box(.3,.04,.03),steel,0,.4+i*.22,.39,p);
      mesh(box(1.3,.06,.8),M('#F1F5F9'),0,.95,0,p);mesh(box(.32,.18,.3),M('#FDE047'),-.35,1.07,0,p);mesh(box(.28,.2,.28),M('#1F2937'),.3,1.08,0,p);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>mesh(cyl(.07,.07,.06,10),dark,a*.5,.07,b*.28,p).rotation.z=Math.PI/2);
      mesh(pln(.42,.42),MB('#fff',{map:label('✚',128,128,'#fff','#DC2626','900 110px sans-serif'),transparent:true}),0,.55,.381,p);return p},
    obsHigh(){const p=new T.Group();// privacy curtain on a rail: slide under it
      [-1,1].forEach(a=>{mesh(cyl(.035,.035,2.35,8),steel,a*1.05,1.18,0,p,true);mesh(cyl(.22,.22,.05,12),dark,a*1.05,.03,0,p)});mesh(cyl(.03,.03,2.2,8),steel,0,2.33,0,p).rotation.z=Math.PI/2;
      const ct=tex(256,128,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);for(let i=0;i<=12;i++)g.addColorStop(i/12,i%2?'#5EEAD4':'#99F6E4');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(15,118,110,.35)';for(let y=10;y<h;y+=26)for(let x=(y/26%2)*13;x<w;x+=26){c.beginPath();c.arc(x,y,4,0,7);c.fill()}});
      const cg=K2(new T.PlaneGeometry(2.1,1.05,24,1));const pos=cg.attributes.position;for(let i=0;i<pos.count;i++)pos.setZ(i,Math.sin(pos.getX(i)*15)*.05);cg.computeVertexNormals();
      const cu=mesh(cg,M('#fff',{map:ct,side:T.DoubleSide,roughness:.9}),0,1.78,0,p,true);
      mesh(pln(1.1,.26),MB('#fff',{map:label('▼ slide',256,60,'#0F172A','#FDE047'),transparent:true}),0,1.42,.08,p);
      p.userData.anim=(t)=>{cu.rotation.x=Math.sin(t*2)*.04};return p;function K2(g){H.K(g);return g}}}},
 body(T,H){const{scene,M,MB,EM,box,cyl,sph,pln,tor,mesh,grp,tex,glow,label,scroll,rng,phone,K}=H;
  scene.background=new T.Color('#3B0A12');scene.fog=new T.Fog('#4A0D16',10,74);
  const R0=6.4,CY=3.1,SP=120;
  const wallT=tex(512,512,(c,w,h)=>{let g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#7F1D1D');g.addColorStop(.5,'#B91C1C');g.addColorStop(1,'#7F1D1D');c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<60;i++){c.strokeStyle=`rgba(${120+rng()*80|0},20,40,${.25+rng()*.35})`;c.lineWidth=1+rng()*4;c.beginPath();let x=rng()*w,y=rng()*h;c.moveTo(x,y);for(let k=0;k<8;k++){x+=(rng()-.5)*60;y+=rng()*50;c.lineTo(x,y)}c.stroke()}
    for(let i=0;i<300;i++){c.fillStyle=`rgba(254,202,202,${rng()*.12})`;c.beginPath();c.ellipse(rng()*w,rng()*h,6+rng()*20,3+rng()*8,rng()*3,0,7);c.fill()}},3,SP/14);
  const tubeG=K(new T.CylinderGeometry(R0,R0,SP,40,1,true));const tube=mesh(tubeG,M('#fff',{map:wallT,side:T.BackSide,roughness:.35,emissive:'#5B0E16',emissiveIntensity:.45}),0,CY,-SP/2+14,scene);tube.rotation.x=Math.PI/2;
  // plasma path the runner rides on
  const pathT=tex(256,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(127,29,29,0)');g.addColorStop(.12,'#9F1239');g.addColorStop(.5,'#E11D48');g.addColorStop(.88,'#9F1239');g.addColorStop(1,'rgba(127,29,29,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.globalCompositeOperation='lighter';for(let i=0;i<120;i++){c.strokeStyle=`rgba(254,205,211,${.04+rng()*.1})`;c.lineWidth=1+rng()*2;const x=20+rng()*(w-40),y=rng()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(rng()-.5)*6,y+20+rng()*60);c.stroke()}},1,SP/12);
  const path=mesh(pln(10.5,SP),M('#fff',{map:pathT,transparent:true,roughness:.15,metalness:.1,emissive:'#4C0519',emissiveIntensity:.5}),0,0,-SP/2+14,scene);path.rotation.x=-Math.PI/2;path.receiveShadow=!phone;
  const under=mesh(pln(13,SP),MB('#2A0509'),0,-.05,-SP/2+14,scene);under.rotation.x=-Math.PI/2;
  // muscular ribs that pulse with the heartbeat
  const ribM=M('#991B1B',{roughness:.4,emissive:'#450A0A',emissiveIntensity:.6}),ribs=[];
  for(let z=0;z<SP;z+=9){const r=scroll(mesh(tor(R0-.15,.32),ribM,0,CY,0,scene),z,SP);ribs.push(r)}
  // branch openings in the vessel wall
  const holeT=tex(128,128,(c)=>{const g=c.createRadialGradient(64,64,10,64,64,64);g.addColorStop(0,'#1A0206');g.addColorStop(.7,'#3F060E');g.addColorStop(.86,'#FB7185');g.addColorStop(1,'rgba(251,113,133,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
  for(let z=0;z<SP;z+=20){const a=(z/20%2?1:-1)*(.9+rng()*.5),p=scroll(grp(scene),z+6,SP);const h=mesh(pln(2.6,2.6),MB('#fff',{map:holeT,transparent:true,depthWrite:false}),Math.sin(a)*(R0-.08),CY-Math.cos(a)*(R0-.08),0,p);h.lookAt(0,CY,h.position.z);}
  // drifting red cells, platelets, oxygen motes (instanced)
  const dg=r3Disc(T,K,.5,14);const NC=phone?36:64;const cells=new T.InstancedMesh(dg,M('#DC2626',{roughness:.35,emissive:'#7F1D1D',emissiveIntensity:.35}),NC);scene.add(cells);
  const cd=[];for(let i=0;i<NC;i++){let a=rng()*Math.PI*2,r=2.6+rng()*3.2;let x=Math.cos(a)*r,y=CY+Math.sin(a)*r;if(Math.abs(x)<3.9&&y<3.3){x=(x<0?-1:1)*(4+rng()*1.5)}cd.push({x,y,z:rng()*SP,sp:.6+rng()*.8,rx:rng()*6,ry:rng()*6,s:.6+rng()*.7})}
  const NP=phone?24:44;const plat=new T.InstancedMesh(K(new T.IcosahedronGeometry(.13,0)),M('#FDE68A',{emissive:'#F59E0B',emissiveIntensity:.5,roughness:.5}),NP);scene.add(plat);
  const pd=[];for(let i=0;i<NP;i++){const a=rng()*Math.PI*2,r=1.5+rng()*4.3;let x=Math.cos(a)*r,y=CY+Math.sin(a)*r;if(y<.4)y=.4+rng();pd.push({x,y,z:rng()*SP,sp:.9+rng()*.6,r:rng()*6})}
  const NO=phone?160:320,op=new Float32Array(NO*3);for(let i=0;i<NO;i++){const a=rng()*Math.PI*2,r=rng()*5.8;op[i*3]=Math.cos(a)*r;op[i*3+1]=Math.max(.2,CY+Math.sin(a)*r);op[i*3+2]=-rng()*SP+14}
  const og=K(new T.BufferGeometry());og.setAttribute('position',new T.BufferAttribute(op,3));const o2=new T.Points(og,K(new T.PointsMaterial({color:'#BFDBFE',size:.14,map:H.glowTex,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false})));scene.add(o2);
  const dm=new T.Object3D();
  // a big white cell patrolling the far wall (set dressing)
  const wbcM=M('#F5F3FF',{roughness:.7,emissive:'#6D28D9',emissiveIntensity:.08});
  const wb=scroll(grp(scene,4.2,4.4),70,SP);mesh(r3Lumpy(T,K,.9,.12,7),wbcM,0,0,0,wb);
  return{env:['#7F1D1D','#F43F5E','#FECDD3','#B91C1C','#450A0A'],envPanel:'#FFE4E6',envI:.55,stripK:1,sky:'#FECDD3',ground:'#450A0A',hemiI:1.1,sunC:'#FFE4E6',sunI:1.5,sunP:[2,9,5],rig:'rbc',
    cam:{fov:60,fovP:74,y:2.9,yP:3.4,z:6.0,zP:8.0,ly:1.25,lz:-10,show:[1.4,1.7,4.0,0,1.0]},
    update(S,t,dt,R,o){const beat=Math.pow(Math.max(0,Math.sin(t*2*Math.PI*1.1)),6);const sc=1+beat*.025;tube.scale.set(sc,1,sc);ribs.forEach(r=>r.scale.setScalar(sc));
      for(let i=0;i<NC;i++){const d=cd[i];const z=((d.z+S*d.sp*1.3+t*4*d.sp)%SP+SP)%SP-(SP-14);dm.position.set(d.x,d.y+Math.sin(t+d.rx)*.2,z);dm.rotation.set(d.rx+t*.6*d.sp,d.ry+t*.4,0);dm.scale.setScalar(d.s);dm.updateMatrix();cells.setMatrixAt(i,dm.matrix)}cells.instanceMatrix.needsUpdate=true;
      for(let i=0;i<NP;i++){const d=pd[i];const z=((d.z+S*d.sp*1.4+t*5)%SP+SP)%SP-(SP-14);dm.position.set(d.x,d.y,z);dm.rotation.set(d.r+t,d.r*2+t*1.3,0);dm.scale.setScalar(1);dm.updateMatrix();plat.setMatrixAt(i,dm.matrix)}plat.instanceMatrix.needsUpdate=true;
      o2.position.z=((S*1.5+t*3)%SP);if(o2.position.z>SP-20)o2.position.z-=SP;
      pathT.offset.y=(S*1.15+t*2)/12;wallT.offset.y=-S/14;wb.position.y=4.4+Math.sin(t*.7)*.3},
    obsLow(){const p=new T.Group();// cholesterol plaque: jump it
      const pl=mesh(r3Lumpy(T,K,.75,.18,3),M('#FCD34D',{roughness:.55,emissive:'#B45309',emissiveIntensity:.25}),0,.25,0,p,true);pl.scale.set(1.25,.75,.85);
      mesh(sph(.9,18,8),M('#9F1239',{roughness:.4}),0,0,0,p).scale.set(1.25,.25,.9);
      for(let i=0;i<5;i++)mesh(sph(.09+rng()*.07,8,6),M('#FEF3C7',{roughness:.3}),(rng()-.5)*1.2,.55+rng()*.25,(rng()-.5)*.6,p);return p},
    obsHigh(){const p=new T.Group();// neutrophil hovering at head height: slide under it
      const c=grp(p,0,2.05);const cell=mesh(r3Lumpy(T,K,.78,.1,5),M('#EDE9FE',{transparent:true,opacity:.82,roughness:.6,emissive:'#7C3AED',emissiveIntensity:.12}),0,0,0,c,true);
      for(let i=0;i<3;i++)mesh(sph(.22,12,10),M('#7C3AED',{roughness:.4,emissive:'#4C1D95',emissiveIntensity:.4}),(i-1)*.26,Math.sin(i*2)*.08,.05,c);
      for(let i=0;i<6;i++){const a=i/6*Math.PI*2,f=mesh(cyl(.03,.09,.5,6),M('#DDD6FE'),Math.cos(a)*.8,Math.sin(a)*.8,0,c);f.rotation.z=a-Math.PI/2}
      mesh(pln(1.1,.26),MB('#fff',{map:label('▼ slide',256,60,'#0F172A','#FDE047'),transparent:true}),0,1.05,.4,p);
      p.userData.anim=(t)=>{c.position.y=2.05+Math.sin(t*2.2)*.08;c.rotation.z=t*.5;cell.scale.set(1+Math.sin(t*3)*.04,1-Math.sin(t*3)*.04,1)};return p}}},
 city(T,H){const{scene,M,MB,EM,box,cyl,sph,pln,mesh,grp,tex,rr,glow,label,scroll,rng,phone,K}=H;
  const skyT=tex(32,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1E1B4B');g.addColorStop(.38,'#5B21B6');g.addColorStop(.62,'#DB2777');g.addColorStop(.8,'#FB923C');g.addColorStop(1,'#FDE68A');c.fillStyle=g;c.fillRect(0,0,w,h)});skyT.wrapS=skyT.wrapT=T.ClampToEdgeWrapping;
  scene.background=new T.Color('#C2577A');const dome=mesh(sph(300,32,16),MB('#fff',{map:skyT,side:T.BackSide,fog:false,depthWrite:false}),0,-40,0,scene);dome.renderOrder=-1;
  scene.fog=new T.Fog('#B9587F',34,175);
  const sunS=glow('#FDBA74',70,scene,0,16,-220,.95);glow('#FEF3C7',22,scene,0,16,-219,1);
  const SP=160;
  const roadT=tex(512,512,(c,w,h)=>{c.fillStyle='#2B2F3A';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=40+rng()*50|0;c.fillStyle=`rgba(${v},${v},${v+8},.5)`;c.fillRect(rng()*w,rng()*h,2,2)}
    const X=m=>(m+5)/10*w;c.fillStyle='#F1F5F9';[-1.15,1.15].forEach(m=>{c.fillRect(X(m)-4,0,8,h*.45)});c.fillStyle='#FACC15';[-3.5,3.5].forEach(m=>c.fillRect(X(m)-5,0,10,h));
    c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,0,X(-4.5),h);c.fillRect(X(4.5),0,w,h)},1,SP/10);
  const road=mesh(pln(10,SP),M('#fff',{map:roadT,roughness:.75}),0,0,-SP/2+14,scene);road.rotation.x=-Math.PI/2;road.receiveShadow=!phone;
  const walkT=tex(256,256,(c,w,h)=>{c.fillStyle='#A8A29E';c.fillRect(0,0,w,h);c.strokeStyle='#78716C';c.lineWidth=3;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(0,i*64);c.lineTo(w,i*64);c.stroke();c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,h);c.stroke()}},1.5,SP/4);
  [-1,1].forEach(s=>{const wk=mesh(box(4,.18,SP),M('#fff',{map:walkT,roughness:.85}),s*7,.09,-SP/2+14,scene);wk.receiveShadow=!phone;mesh(box(.2,.2,SP),M('#D6D3D1'),s*5.05,.1,-SP/2+14,scene)});
  // ground beyond the kerbs (plazas) so no sky shows through gaps
  const gr=mesh(pln(80,SP),M('#3F3A4A',{roughness:.95}),0,-.02,-SP/2+14,scene);gr.rotation.x=-Math.PI/2;
  // buildings: facade textures with floor bands, lit windows (emissive map) and a storefront at street level; UVs scaled to real size
  const facade=(v,lit)=>(c,w,h)=>{const pal=[['#4338CA','#312E81'],['#9A3412','#7C2D12'],['#0F766E','#134E4A'],['#475569','#334155'],['#6D28D9','#4C1D95']][v];
    if(!lit){const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,pal[0]);g.addColorStop(1,pal[1]);c.fillStyle=g;c.fillRect(0,0,w,h)}else{c.fillStyle='#000';c.fillRect(0,0,w,h)}
    const cols=4,rows=6,cw=w/cols,rh=h/rows;for(let r=0;r<rows;r++){if(!lit){c.fillStyle='rgba(255,255,255,.10)';c.fillRect(0,r*rh,w,5)}
      for(let k=0;k<cols;k++){const on=rng()<.45,x=k*cw+cw*.18,y=r*rh+rh*.22,ww=cw*.64,hh=rh*.58;
        if(lit){if(on){c.fillStyle=rng()<.7?'#FCD34D':'#F9A8D4';c.fillRect(x,y,ww,hh)}}else{c.fillStyle=on?'#FEF3C7':'#1E1B4B';c.fillRect(x,y,ww,hh);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x,y,ww,4);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+ww/2-1,y,2,hh)}}}};
  const bm=[];for(let v=0;v<5;v++)bm.push(M('#fff',{map:tex(256,384,facade(v,false)),emissive:'#fff',emissiveMap:tex(256,384,facade(v,true)),emissiveIntensity:1.25,roughness:.75,metalness:.1}));
  const shopT=['PHARMACY','CAFÉ','URGENT CARE','BAKERY','BOOKS','DELI'].map((n,i)=>H.label(n,512,96,['#0F766E','#B45309','#DC2626','#7C3AED','#1D4ED8','#BE185D'][i],'#fff'));
  const roofM=M('#1F2937',{roughness:.9}),acM=M('#94A3B8',{metalness:.5,roughness:.4}),awnM=[M('#F43F5E'),M('#0EA5E9'),M('#F59E0B'),M('#22C55E')],winG=M('#0B1220',{roughness:.1,metalness:.8,emissive:'#FDE68A',emissiveIntensity:.35});
  for(const s of [-1,1]){let z=0,i=0;while(z<SP){const w=8+rng()*6,h=10+rng()*24,d=10;const g=K(new T.BoxGeometry(d,h,w));const uv=g.attributes.uv;
      for(let k=0;k<uv.count;k++){const face=Math.floor(k/4);const fw=face<2?w:face<4?d:d;uv.setXY(k,uv.getX(k)*Math.max(1,Math.round(fw/8)),uv.getY(k)*Math.max(1,Math.round(h/9)))}
      const x0=s*(10.2+d/2+(i%2)*1.5);const p=scroll(grp(scene,x0),z+w/2,SP,30);const bl=mesh(g,bm[(rng()*5)|0],0,h/2+3.2,0,p);g.translate(0,0,0);bl.scale.y=(h-3.2)/h;bl.position.y=3.2+(h-3.2)/2;
      // storefront at street level
      const sf=mesh(box(d,3.2,w),M('#E7E5E4',{roughness:.7}),0,1.6,0,p,true);const fx=-s*(d/2+.01);
      const gl=mesh(pln(w*.8,2.0),winG,fx,1.25,0,p);gl.rotation.y=-s*Math.PI/2;
      const aw=mesh(box(1.0,.12,w*.85),awnM[i%4],fx-s*.45,2.55,0,p);aw.rotation.z=s*.25;
      const sg=mesh(pln(Math.min(4,w*.6),.62),MB('#fff',{map:shopT[(i*5+(s>0?3:0))%6]}),fx-s*.02,2.95,0,p);sg.rotation.y=-s*Math.PI/2;
      mesh(box(d+.3,.4,w+.3),roofM,0,h+.2,0,p);if(rng()<.6)mesh(box(1.4,1,1.4),acM,(rng()-.5)*3,h+.9,(rng()-.5)*3,p);if(rng()<.4){mesh(cyl(.8,.8,1.6,10),M('#78350F'),(rng()-.5)*3,h+1.2,(rng()-.5)*3,p)}
      if(rng()<.35){mesh(cyl(.04,.04,4,4),acM,0,h+2.2,0,p);glow('#EF4444',1.2,p,0,h+4.2,0,.9)}
      z+=w+2+rng()*3;i++}}
  // streetlights with light pools
  const poleM=M('#475569',{metalness:.6,roughness:.4}),lampM=EM('#FEF3C7',2.4),poolT=tex(128,128,(c)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(254,215,170,.55)');g.addColorStop(1,'rgba(254,215,170,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
  for(let z=0;z<SP;z+=20)for(const s of [-1,1]){const p=scroll(grp(scene,s*5.6),z+(s>0?10:0),SP);mesh(cyl(.08,.11,6,8),poleM,0,3,0,p,true);const arm=mesh(box(1.6,.08,.08),poleM,-s*.8,5.95,0,p);mesh(box(.6,.12,.3),lampM,-s*1.5,5.86,0,p);
    glow('#FDE68A',2.6,p,-s*1.5,5.7,0,.7);const pool=mesh(pln(5,5),MB('#fff',{map:poolT,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),-s*2,.03,0,p);pool.rotation.x=-Math.PI/2}
  // trees in planters
  const leafM=M('#15803D',{roughness:.8,flatShading:true}),leafM2=M('#22C55E',{roughness:.8,flatShading:true}),trunkM=M('#78350F');
  for(let z=5;z<SP;z+=20)for(const s of [-1,1]){const p=scroll(grp(scene,s*7.8),z+(s>0?10:0),SP);mesh(box(1.1,.4,1.1),M('#57534E'),0,.38,0,p);mesh(cyl(.1,.14,1.8,6),trunkM,0,1.3,0,p,true);
    mesh(K(new T.IcosahedronGeometry(1.1,1)),z%40<20?leafM:leafM2,0,2.8,0,p,true);mesh(K(new T.IcosahedronGeometry(.75,1)),leafM2,.3,3.5,.2,p,true)}
  // intersections: crosswalk + traffic signal mast arms (signals cycle)
  const zebT=tex(512,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(241,245,249,.92)';for(let x=8;x<w;x+=46)c.fillRect(x,0,26,h)});
  const sigs=[];for(let z=0;z<SP;z+=80){const p=scroll(grp(scene),z+40,SP);const cw=mesh(pln(9.6,3),MB('#fff',{map:zebT,transparent:true}),0,.025,0,p);cw.rotation.x=-Math.PI/2;mesh(pln(9.6,.25),MB('#F1F5F9'),0,.025,2,p).rotation.x=-Math.PI/2;
    for(const s of [-1,1]){mesh(cyl(.12,.14,6.5,8),poleM,s*5.8,3.25,-2,p,true);mesh(box(3.6,.12,.12),poleM,s*4.1,6.2,-2,p);
      const hd=grp(p,s*2.6,5.6,-2);mesh(box(.42,1.2,.36),M('#111827'),0,0,0,hd);const L=['#EF4444','#F59E0B','#22C55E'].map((col,i)=>({m:mesh(K(new T.CircleGeometry(.13,16)),MB(col),0,.36-i*.36,.19,hd),col}));sigs.push(L)}}
  // parked cars at the kerb
  const carCols=['#F43F5E','#0EA5E9','#FACC15','#E2E8F0','#22C55E'];
  for(let z=0;z<SP;z+=32)for(const s of [-1,1]){if(rng()<.35)continue;const p=scroll(grp(scene,s*4.35),z+(s>0?16:3)+rng()*6,SP);const cm=M(carCols[(rng()*5)|0],{metalness:.4,roughness:.35});
    mesh(box(1.7,.6,3.8),cm,0,.6,0,p,true);mesh(box(1.5,.5,2),M('#0F172A',{metalness:.6,roughness:.2}),0,1.12,.2,p);mesh(box(1.52,.06,1.9),cm,0,1.39,.2,p);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>mesh(cyl(.33,.33,.25,12),M('#111827'),a*.8,.33,b*1.2,p).rotation.z=Math.PI/2);mesh(box(.3,.12,.04),EM('#EF4444',1.5),-.55,.7,1.91,p);mesh(box(.3,.12,.04),EM('#EF4444',1.5),.55,.7,1.91,p)}
  return{env:['#1E1B4B','#7C3AED','#F472B6','#FDBA74','#3F3A4A'],envPanel:'#FDE68A',envI:.7,stripK:1.2,sky:'#C4B5FD',ground:'#4C1D95',hemiI:1.25,sunC:'#FFD7A8',sunI:2.1,sunP:[-6,12,-14],rig:'amb',
    cam:{fov:58,fovP:72,y:4.1,yP:4.8,z:9.0,zP:11.5,ly:1.4,lz:-12,show:[4.8,2.6,-9.8,0,1.2]},
    update(S,t,dt,R,o){roadT.offset.y=S/10;walkT.offset.y=S/4;const ph=Math.floor((t+S*.05)/4)%3;sigs.forEach(L=>L.forEach((x,i)=>{x.m.material.color.set(i===(2-ph)?x.col:'#1F2937')}))},
    obsLow(){const p=new T.Group();// sawhorse barricade with amber lamp + cones: jump it
      const st=tex(256,64,(c,w,h)=>{for(let x=-h;x<w+h;x+=40){c.fillStyle='#F97316';c.beginPath();c.moveTo(x,0);c.lineTo(x+20,0);c.lineTo(x+20+h,h);c.lineTo(x+h,h);c.fill();c.fillStyle='#F8FAFC';c.beginPath();c.moveTo(x+20,0);c.lineTo(x+40,0);c.lineTo(x+40+h,h);c.lineTo(x+20+h,h);c.fill()}});
      const bm=M('#fff',{map:st,roughness:.5});mesh(box(1.9,.3,.08),bm,0,.85,0,p,true);mesh(box(1.9,.22,.08),bm,0,.45,0,p,true);
      [-1,1].forEach(a=>{[-1,1].forEach(b=>{const l=mesh(box(.07,1.05,.07),M('#E2E8F0'),a*.8,.5,b*.18,p);l.rotation.x=b*.18})});
      const lamp=mesh(cyl(.1,.1,.14,10),EM('#F59E0B',2),-.7,1.08,0,p);const lg=glow('#FBBF24',.9,p,-.7,1.08,.05,.9);
      [-1.05,1.05].forEach(x=>{mesh(K(new T.ConeGeometry(.18,.6,12)),M('#F97316',{roughness:.4}),x,.3,.5,p,true);mesh(cyl(.13,.15,.08,12),M('#F8FAFC'),x,.36,.5,p)});
      p.userData.anim=(t)=>{const on=runRM()?1:(Math.floor(t*2)%2);lamp.material.emissiveIntensity=on?2.4:.3;lg.material.opacity=on?.9:.1};return p},
    obsHigh(){const p=new T.Group();// height-restriction bar: slide (duck) under it
      const st=tex(256,32,(c,w,h)=>{for(let x=-h;x<w+h;x+=32){c.fillStyle='#FACC15';c.fillRect(x,0,16,h);c.fillStyle='#111827';c.fillRect(x+16,0,16,h)}});
      [-1,1].forEach(a=>mesh(cyl(.09,.09,2.9,8),M('#FACC15',{roughness:.4}),a*1.1,1.45,0,p,true));const bar=mesh(box(2.4,.32,.2),M('#fff',{map:st}),0,2.25,0,p,true);
      mesh(pln(1.5,.36),MB('#fff',{map:label('LOW CLEARANCE',512,120,'#FACC15','#111827'),transparent:true}),0,2.72,.11,p);
      mesh(pln(1.1,.26),MB('#fff',{map:label('▼ duck',256,60,'#0F172A','#FDE047'),transparent:true}),0,1.6,.1,p);return p}}}};
/* geometry helpers: biconcave red-cell disc (Evans–Fung profile) and a lumpy cell body */
function r3Disc(T,K,R,seg){const pts=[];const n=18;const h=r=>.5*R*Math.sqrt(Math.max(0,1-r*r))*(.207+2.003*r*r-1.123*r*r*r*r);
  for(let i=0;i<=n;i++){const r=Math.sin(i/n*Math.PI/2);pts.push(new T.Vector2(Math.max(1e-3,r*R),h(r)))}for(let i=n;i>=0;i--){const r=Math.sin(i/n*Math.PI/2);pts.push(new T.Vector2(Math.max(1e-3,r*R),-h(r)))}
  const g=K(new T.LatheGeometry(pts,seg||24));g.rotateX(Math.PI/2);g.computeVertexNormals();return g}
function r3Lumpy(T,K,r,amp,seed){const g=K(new T.IcosahedronGeometry(r,3));const p=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*7+seed)*Math.sin(v.y*6+seed*2)*Math.sin(v.z*8+seed*.5);v.multiplyScalar(1+n*amp);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
/* ---------- player rigs: articulated nurse, expressive red cell, ambulance with suspension ---------- */
const r3Rigs={
 nurse(T,H){const{M,EM,MB,box,cyl,sph,cap,pln,tor,mesh,grp,label}=H;
  const root=new T.Group(),body=grp(root);const scrub=M('#14B8A6',{roughness:.78}),scrubD=M('#0F9488',{roughness:.8}),skin=M('#E8B08A',{roughness:.55}),hair=M('#3B2416',{roughness:.5}),shoe=M('#F8FAFC',{roughness:.35}),sole=M('#64748B'),dark=M('#1F2937',{roughness:.35,metalness:.4});
  const hips=grp(body,0,.95);mesh(cap(.16,.14),scrubD,0,0,0,hips,true).scale.set(1.3,1,.9);
  const torso=grp(hips,0,.06);const chest=mesh(cap(.2,.3),scrub,0,.3,0,torso,true);chest.scale.set(1.22,1,.82);[-1,1].forEach(s=>mesh(sph(.095,12,10),scrub,s*.23,.5,0,torso,true));
  const vn=mesh(K2(new T.CircleGeometry(.07,3)),skin,0,.55,-.165,torso);vn.rotation.set(Math.PI,0,Math.PI/2);mesh(box(.1,.07,.01),M('#F8FAFC'),.1,.38,-.17,torso);mesh(box(.12,.1,.01),scrubD,-.09,.25,-.17,torso);
  mesh(pln(.22,.12),MB('#fff',{map:label('RN',128,70,'rgba(0,0,0,0)','#F0FDFA','900 52px Inter,sans-serif'),transparent:true}),0,.42,.165,torso);
  mesh(cyl(.06,.07,.12,10),skin,0,.62,0,torso);mesh(tor(.13,.02),dark,0,.58,0,torso).rotation.x=Math.PI/2;
  const head=grp(torso,0,.84);head.scale.setScalar(1.28);mesh(sph(.15),skin,0,0,0,head,true).scale.set(1,1.1,1);const hb=mesh(K2(new T.SphereGeometry(.162,20,14,0,Math.PI)),hair,0,.02,.012,head);hb.scale.set(1.03,1.08,1.05);const ht=mesh(K2(new T.SphereGeometry(.163,20,8,0,Math.PI*2,0,1.05)),hair,0,.03,0,head);ht.scale.set(1.03,1.08,1.04);
  const fM=M('#1F2937',{roughness:.3});[-1,1].forEach(s=>{mesh(sph(.022,8,6),fM,s*.055,.0,-.138,head);const br=mesh(cap(.008,.03),hair,s*.055,.05,-.142,head);br.rotation.z=Math.PI/2+s*.15});
  const sm=mesh(K2(new T.TorusGeometry(.035,.009,6,12,Math.PI)),M('#BE185D'),0,-.06,-.14,head);sm.rotation.z=Math.PI;mesh(sph(.018,6,6),skin,0,-.02,-.152,head);
  [-1,1].forEach(s=>mesh(K2(new T.CircleGeometry(.025,10)),MB('#FDA4AF',{transparent:true,opacity:.6}),s*.085,-.035,-.135,head).rotation.y=Math.PI);
  [-1,1].forEach(s=>mesh(sph(.035,8,6),skin,s*.15,-.01,0,head));mesh(K2(new T.TorusGeometry(.155,.018,6,24,Math.PI)),M('#F472B6'),0,.06,0,head).rotation.y=Math.PI/2;
  const bun=grp(head,0,.06,.15);mesh(sph(.07),hair,0,0,0,bun);mesh(tor(.05,.015),M('#F472B6'),0,0,-.02,bun);const tail=grp(bun,0,-.02,.03);mesh(cap(.05,.2),hair,0,-.13,0,tail);mesh(sph(.045,10,8),hair,0,-.27,.01,tail);
  [-1,1].forEach(s=>{const fr=mesh(cap(.03,.1),hair,s*.12,.03,-.06,head);fr.rotation.x=.2});
  const arm=s=>{const sh=grp(torso,s*.25,.5);mesh(cap(.075,.1),scrub,0,-.07,0,sh,true);mesh(cap(.055,.12),skin,0,-.2,0,sh);const el=grp(sh,0,-.29);mesh(cap(.05,.17),skin,0,-.12,0,el,true);mesh(sph(.055,10,8),skin,0,-.26,0,el);
    if(s>0)mesh(box(.07,.03,.06),dark,0,-.18,0,el);return{sh,el}};
  const leg=s=>{const hp=grp(hips,s*.1,-.05);mesh(cap(.085,.26),scrub,0,-.2,0,hp,true);const kn=grp(hp,0,-.42);mesh(cap(.075,.26),scrub,0,-.18,0,kn,true);const an=grp(kn,0,-.4);
    const sb=mesh(cap(.065,.13),shoe,0,-.03,-.05,an,true);sb.rotation.x=Math.PI/2;mesh(box(.13,.03,.27),sole,0,-.085,-.05,an);return{hp,kn,an}};
  const A=[arm(-1),arm(1)],L=[leg(-1),leg(1)];
  function K2(g){H.K(g);return g}
  const cur={};const J=(k,v,f)=>{cur[k]=cur[k]==null?v:cur[k]+(v-cur[k])*f;return cur[k]};let react=0,rs=0;
  return{g:root,react(ok){react=1;rs=ok?1:-1},update(R,t,dt,rm){const f=1-Math.exp(-dt*16),air=(R.y||0)>.05,sl=(R.slide||0)>0;const ph=(R.step||0)*.78,sw=Math.sin(ph);react=Math.max(0,react-dt*1.5);
    let tx,ty,tz=0,hy=.95,ax=[0,0],ex=[0,0],tx2=[0,0],kx=[0,0],anx=[0,0],tp;
    if(sl){tx=1.05;hy=.42;tx2=[-1.45,-1.25];kx=[.25,.5];anx=[.3,.3];ax=[-.6,-.4];ex=[-.4,-.4];tp=.4}
    else if(air){const up=(R.vy||0)>0;tx=-.18;tx2=[-1.1,-.4];kx=[1.6,.9];anx=[.4,.2];ax=[-2.4,-2.0];ex=[-.3,-.5];tp=up?.5:.2}
    else{tx=-.16;const ks=Math.max(0,-Math.cos(ph));tx2=[sw*.85,-sw*.85];kx=[.2+Math.max(0,-Math.sin(ph+.6))*1.5,.2+Math.max(0,Math.sin(ph+.6))*1.5];anx=[.1,.1];ax=[-sw*.9,sw*.9];ex=[-1.25,-1.25];hy=.95+(rm?0:Math.abs(Math.cos(ph))*.06);tp=sw*.4}
    if(R.phase==='idle'&&rm){tx=0;tx2=[0,0];kx=[0,0];ax=[0,0];ex=[-.2,-.2];hy=.95}
    if(react>0&&rs>0&&!air&&!sl){ax[1]=-2.6*react+ax[1]*(1-react);ex[1]=-.2}
    body.rotation.x=J('bx',tx,f);hips.position.y=J('hy',hy,f);body.rotation.z=J('bz',rm?0:Math.max(-.3,Math.min(.3,-(R.vx||0)*.07)),f);hips.rotation.y=J('hr',rm||air||sl?0:sw*.12,f);torso.rotation.y=J('tr',rm||air||sl?0:-sw*.22,f);
    for(let i=0;i<2;i++){A[i].sh.rotation.x=J('a'+i,ax[i],f);A[i].sh.rotation.z=J('az'+i,(i?-1:1)*(air?.5:.12),f);A[i].el.rotation.x=J('e'+i,ex[i],f);L[i].hp.rotation.x=J('t'+i,tx2[i],f);L[i].kn.rotation.x=J('k'+i,kx[i],f);L[i].an.rotation.x=J('n'+i,anx[i],f)}
    tail.rotation.x=J('tp',rm?0:tp+.3,f*0.6);tail.rotation.z=J('tz',rm?0:-(R.vx||0)*.1+Math.sin(ph)*.15,f*.6);
    if(R.land>0&&!rm)hips.position.y-=R.land*.4}}},
 rbc(T,H){const{M,EM,MB,box,cyl,sph,cap,pln,tor,mesh,grp,K}=H;
  const root=new T.Group(),bod=grp(root,0,.95),spin=grp(bod);
  const disc=mesh(r3Disc(T,K,.62,40),M('#E11D48',{roughness:.28,metalness:.05,emissive:'#7F1D1D',emissiveIntensity:.35}),0,0,0,spin,true);
  const face=grp(bod,0,0,.17);const white=M('#FFFFFF',{roughness:.2}),blk=M('#0F172A',{roughness:.2});
  const eyes=[-1,1].map(s=>{const e=grp(face,s*.17,.1,0);const w=mesh(sph(.11,16,12),white,0,0,0,e);w.scale.set(1,1.15,.55);const p=mesh(sph(.06,12,10),blk,0,-.01,.05,e);mesh(sph(.02,6,6),white,.02,.02,.1,e);return{e,w,p}});
  const brows=[-1,1].map(s=>{const b=mesh(cap(.018,.1),M('#7F1D1D'),s*.17,.27,.03,face);b.rotation.z=Math.PI/2;return b});
  const mouth=mesh(K(new T.TorusGeometry(.085,.022,8,20,Math.PI)),M('#4C0519'),0,-.1,.04,face);mouth.rotation.z=Math.PI;
  const cheeks=[-1,1].map(s=>{const c=mesh(K(new T.CircleGeometry(.05,14)),MB('#FDA4AF',{transparent:true,opacity:.7}),s*.3,-.06,.03,face);return c});
  const limbM=M('#BE123C',{roughness:.5}),glove=M('#FFF1F2',{roughness:.4});
  const arms=[-1,1].map(s=>{const a=grp(bod,s*.6,-.02,0);mesh(cap(.04,.18),limbM,0,-.12,0,a);mesh(sph(.065,10,8),glove,0,-.25,0,a);return a});
  const legs=[-1,1].map(s=>{const l=grp(bod,s*.18,-.48,0);mesh(cap(.045,.2),limbM,0,-.16,0,l);const sh=mesh(cap(.07,.1),M('#1E293B',{roughness:.4}),0,-.32,-.04,l);sh.rotation.x=Math.PI/2;return l});
  const o2=grp(root,0,1.0);const oM=M('#93C5FD',{emissive:'#3B82F6',emissiveIntensity:.8,roughness:.3});const mol=[0,1].map(i=>{const m=grp(o2);mesh(sph(.07,10,8),oM,-.06,0,0,m);mesh(sph(.07,10,8),oM,.06,0,0,m);return m});
  let blink=0,nb=2,react=0,rs=0,flip=0,cur={};const J=(k,v,f)=>{cur[k]=cur[k]==null?v:cur[k]+(v-cur[k])*f;return cur[k]};
  return{g:root,react(ok){react=1;rs=ok?1:-1},update(R,t,dt,rm){const f=1-Math.exp(-dt*14),air=(R.y||0)>.05,sl=(R.slide||0)>0,ph=(R.step||0)*.85;react=Math.max(0,react-dt*.9);
    bod.position.y=J('y',sl?.55:.95+(rm||air?0:Math.abs(Math.sin(ph))*.07),f);const sq=sl?.62:R.land>0&&!rm?1-R.land*1.2:1;bod.scale.set(J('sx',sl?1.18:2-sq,f),J('sy',sq,f),1);
    if(air&&!rm){flip=Math.min(1,flip+dt*1.6)}else flip=0;bod.rotation.x=air&&!rm?-flip*Math.PI*2:J('rx',-.12,f);
    bod.rotation.z=J('rz',rm?0:Math.max(-.4,Math.min(.4,-(R.vx||0)*.09)),f);spin.rotation.z=rm?0:t*.6;
    const look=Math.max(-.04,Math.min(.04,(R.vx||0)*.02));eyes.forEach(e=>{e.p.position.x=look;e.p.position.y=-.01+(air?.03:0)});
    if(!rm){nb-=dt;if(nb<0){blink=.14;nb=2+Math.random()*3}}blink=Math.max(0,blink-dt);eyes.forEach(e=>e.e.scale.y=blink>0?.12:1);
    const happy=react>0&&rs>0,sad=react>0&&rs<0;mouth.scale.set(happy?1.5:sad?.9:1,happy?1.6:sad?.5:1,1);mouth.rotation.z=sad?0:Math.PI;mouth.position.y=sad?-.16:-.1;
    brows.forEach((b,i)=>{b.rotation.z=Math.PI/2+(sad?(i?-.45:.45):happy?(i?.2:-.2):0);b.position.y=.27+(happy?.03:0)});
    legs.forEach((l,i)=>{l.rotation.x=J('l'+i,air?(i?-.8:.6):sl?-1.2:(rm?0:Math.sin(ph+i*Math.PI)*.9),f)});
    arms.forEach((a,i)=>{a.rotation.z=J('a'+i,(i?1:-1)*(air||happy?-2.2:.5+(rm?0:Math.sin(ph*1+i*Math.PI)*.25)),f);a.rotation.x=J('ax'+i,rm?0:Math.sin(ph+i*Math.PI)*.6,f)});
    mol.forEach((m,i)=>{const a=(rm?1:t*1.6)+i*Math.PI;m.position.set(Math.cos(a)*.95,Math.sin(a*1.3)*.25+.15,Math.sin(a)*.5);m.rotation.y=a});o2.position.y=bod.position.y}}},
 amb(T,H){const{M,EM,MB,box,cyl,sph,pln,mesh,grp,tex,glow,K}=H;
  const root=new T.Group(),sus=grp(root),body=grp(sus,0,.42);const white=M('#F8FAFC',{roughness:.35,metalness:.1}),red=M('#DC2626',{roughness:.4}),glass=M('#0F172A',{roughness:.08,metalness:.8}),dark=M('#1F2937',{roughness:.6}),chrome=M('#E2E8F0',{metalness:.9,roughness:.15});
  const sh=new T.Shape();const w=2.0,h=1.95,r=.22;sh.moveTo(-w/2+r,0);sh.lineTo(w/2-r,0);sh.quadraticCurveTo(w/2,0,w/2,r);sh.lineTo(w/2,h-r);sh.quadraticCurveTo(w/2,h,w/2-r,h);sh.lineTo(-w/2+r,h);sh.quadraticCurveTo(-w/2,h,-w/2,h-r);sh.lineTo(-w/2,r);sh.quadraticCurveTo(-w/2,0,-w/2+r,0);
  const bx=K(new T.ExtrudeGeometry(sh,{depth:3.1,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3,curveSegments:6}));bx.translate(0,0,-1.55);
  mesh(bx,white,0,0,.25,body,true);
  // cab
  mesh(box(1.96,1.15,1.2),white,0,.58,-1.95,body,true);const ws=mesh(box(1.8,.55,.05),glass,0,1.38,-2.2,body);ws.rotation.x=-.5;mesh(box(1.97,.5,1.0),white,0,1.3,-1.9,body);
  mesh(box(1.4,.4,.05),M('#334155',{metalness:.6,roughness:.3}),0,.55,-2.56,body);[-1,1].forEach(s=>{mesh(box(.34,.2,.05),EM('#FEF9C3',2.2),s*.72,.62,-2.57,body);glow('#FEF9C3',1.4,body,s*.72,.62,-2.7,.7);mesh(box(.3,.1,.05),EM('#F59E0B',1.6),s*.72,.4,-2.57,body)});
  mesh(box(2.1,.22,.2),dark,0,.12,-2.6,body);mesh(pln(1.2,.26),MB('#fff',{map:tex(256,56,(c,w,h)=>{c.fillStyle='#F8FAFC';c.fillRect(0,0,w,h);c.fillStyle='#DC2626';c.font='900 40px Inter,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('AMBULANCE',w/2,h/2+2)})}),0,1.25,-2.39,body).rotation.y=Math.PI;
  mesh(box(2.04,.16,4.4),red,0,.62,-.4,body);mesh(box(2.06,.1,4.4),M('#FACC15'),0,.48,-.4,body);
  // rear face (seen by the camera): doors, windows, chevrons, star of life
  const rearT=tex(512,512,(c,W,Hh)=>{c.fillStyle='#F8FAFC';c.fillRect(0,0,W,Hh);c.fillStyle='#0F172A';c.beginPath();c.roundRect(60,70,170,140,16);c.roundRect(282,70,170,140,16);c.fill();
    c.fillStyle='rgba(148,163,184,.45)';c.fillRect(70,80,60,40);c.fillRect(292,80,60,40);c.strokeStyle='#CBD5E1';c.lineWidth=6;c.beginPath();c.moveTo(256,30);c.lineTo(256,470);c.stroke();
    for(let x=-120;x<W;x+=64){c.fillStyle='#DC2626';c.beginPath();c.moveTo(x,Hh);c.lineTo(x+32,Hh);c.lineTo(x+132,Hh-120);c.lineTo(x+100,Hh-120);c.fill();c.fillStyle='#FACC15';c.beginPath();c.moveTo(x+32,Hh);c.lineTo(x+64,Hh);c.lineTo(x+164,Hh-120);c.lineTo(x+132,Hh-120);c.fill()}
    c.fillStyle='#F8FAFC';c.fillRect(0,Hh-128,W,10);c.save();c.translate(256,290);c.fillStyle='#2563EB';for(let i=0;i<3;i++){c.fillRect(-18,-60,36,120);c.rotate(Math.PI/3)}c.restore();
    c.fillStyle='#fff';c.fillRect(-3+256,250,6,80);c.fillStyle='#DC2626';c.font='900 46px Inter,sans-serif';c.textAlign='center';c.fillText('AMBULANCE',256,44)});
  mesh(pln(1.98,1.93),M('#fff',{map:rearT,roughness:.4}),0,1.0,1.87,body);
  const sideT=tex(512,256,(c,W,Hh)=>{c.fillStyle='#F8FAFC';c.fillRect(0,0,W,Hh);c.fillStyle='#0F172A';c.beginPath();c.roundRect(40,40,120,70,10);c.fill();c.fillStyle='#DC2626';c.font='900 52px Inter,sans-serif';c.textAlign='center';c.fillText('AMBULANCE',320,90);
    c.save();c.translate(330,170);c.fillStyle='#2563EB';for(let i=0;i<3;i++){c.fillRect(-11,-38,22,76);c.rotate(Math.PI/3)}c.restore()});
  [-1,1].forEach(s=>{const sp=mesh(pln(3.1,1.6),M('#fff',{map:sideT,roughness:.4}),s*1.065,1.15,.25,body);sp.rotation.y=s*Math.PI/2});
  // light bar + rear corner beacons
  mesh(box(1.6,.12,.36),dark,0,2.07,-.9,body);const lights=[];['#EF4444','#3B82F6','#EF4444','#3B82F6'].forEach((col,i)=>{const m=mesh(box(.34,.14,.3),EM(col,2.5),-.57+i*.38,2.18,-.9,body);lights.push({m,g:glow(col,1.6,body,-.57+i*.38,2.22,-.85,.0),col,i})});
  [[-1,'#EF4444'],[1,'#3B82F6']].forEach(([s,col],i)=>{const m=mesh(box(.22,.16,.08),EM(col,2.5),s*.86,1.98,1.88,body);lights.push({m,g:glow(col,1.5,body,s*.86,1.98,1.95,0),col,i:i*2+1})});
  [-1,1].forEach(s=>{mesh(box(.2,.36,.06),EM('#EF4444',1.6),s*.88,.4,1.88,body);mesh(box(.16,.12,.06),EM('#FEF3C7',1),s*.88,.14,1.88,body)});
  mesh(box(2.1,.18,.24),dark,0,-.02,1.95,body);mesh(box(1.4,.06,.3),chrome,0,.1,2.0,body);
  [-1,1].forEach(s=>{const m=mesh(box(.06,.2,.2),dark,s*1.1,1.6,-1.6,body)});
  // wheels: tyre + rim + spokes so rotation reads
  const wheels=[];[[-1,-1.6],[1,-1.6],[-1,1.15],[1,1.15]].forEach(([s,z])=>{const wg=grp(root,s*.95,.42,z);const sp=grp(wg);const t=mesh(cyl(.42,.42,.32,20),M('#111827',{roughness:.85}),0,0,0,sp,true);t.rotation.z=Math.PI/2;
    const rim=mesh(cyl(.25,.25,.34,14),chrome,0,0,0,sp);rim.rotation.z=Math.PI/2;for(let k=0;k<3;k++){const b=mesh(box(.36,.06,.06),dark,0,0,0,sp);b.rotation.set(k*Math.PI/3,0,Math.PI/2);b.position.x=s*.18}
    mesh(box(.5,.12,.9),dark,0,.42,0,wg);wheels.push({wg,sp,front:z<0})});
  let cur={},react=0;const J=(k,v,f)=>{cur[k]=cur[k]==null?v:cur[k]+(v-cur[k])*f;return cur[k]};let lastD=0;
  return{g:root,react(ok){react=ok?1:-1},update(R,t,dt,rm){const f=1-Math.exp(-dt*10),air=(R.y||0)>.05,sl=(R.slide||0)>0;const d=(R.dist||0)*R3_ZK;let dd=d-lastD;lastD=d;if(dd<0||dd>5)dd=0;
    wheels.forEach(w=>{if(!rm||R.phase!=='idle')w.sp.rotation.x-=dd/.42;w.wg.rotation.y=w.front?J('st',rm?0:-(R.vx||0)*.12,f):0;w.wg.position.y=.42+(sl?-.08:0)});
    const bump=rm||air?0:Math.sin(t*13)*.012+Math.sin(t*7.3)*.01;
    sus.position.y=J('sy',sl?-.32:0,f)+bump;sus.scale.y=J('ss',sl?.78:1,f);sus.rotation.z=J('rz',rm?0:Math.max(-.12,Math.min(.12,(R.vx||0)*.035)),f);
    root.rotation.y=J('yaw',rm?0:-(R.vx||0)*.05,f);sus.rotation.x=J('px',air?((R.vy||0)>0?.18:-.08):R.land>0&&!rm?-.06:0,f*1.4);
    const on=Math.floor((rm?0:t)*5)%2;lights.forEach(L=>{const lit=rm?1:(L.i%2===on);L.m.material.emissiveIntensity=lit?3:.15;L.g.material.opacity=lit?(rm?.35:.85):0})}}}};
