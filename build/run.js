/* ---------- CODE RUN v3: endless-runner study game ----------
   Flow per gate: READ card (untimed) → GO → approach with lanes A/B/C (options stay on screen) → result → next.
   Every 5th gate = BOSS (full NCLEX-style item via renderQ). Hearts drop only for wrong answers (and obstacles in Fast).
   End of run: summary with every miss (answer + rationale/source) and "Review these" (no-penalty replay of the misses).
   Calm mode (html.calm) and prefers-reduced-motion: no shake, bob, speed lines, particles or idle animation; game stays playable. */
const RUN_THEMES={
  hall:{name:'Hospital hallway',ic:'🏥',player:'nurse'},
  body:{name:'Inside the body',ic:'🫀',player:'rbc'},
  city:{name:'Ambulance city run',ic:'🚑',player:'amb'}};
let RUN=null,RUN_LAST=null;
const RUN_BOSS=5;
const RUN_SPEEDS={chill:{name:'Chill',sub:'No obstacles · slow gates',spd:14,obs:0},normal:{name:'Normal',sub:'Obstacles cost points',spd:20,obs:1},fast:{name:'Fast',sub:'Obstacles cost a heart',spd:28,obs:2}};
const runRM=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const runTxt=s=>String(s==null?'':s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
VIEWS.run=()=>{const th=store.get('runtheme','hall'),sp=store.get('runspeed','chill');const best=store.get('runbest',{});
  return `<div class=sec-h><h2>Code Run</h2><p>Read each question at your own pace, then steer into the lane with the right answer. Every ${RUN_BOSS}th gate is a boss question. Three hearts.</p></div>
  <div class=run-setup><div class=run-pick role=group aria-label="World">${Object.entries(RUN_THEMES).map(([k,t])=>`<button class="run-th${th===k?' on':''}" aria-pressed="${th===k}" onclick="store.set('runtheme','${k}');route()"><i>${t.ic}</i><b>${t.name}</b><small>Best ${best[k]||0}</small></button>`).join('')}</div>
   <div class=run-speed role=group aria-label="Speed">${Object.entries(RUN_SPEEDS).map(([k,v])=>`<button class="${sp===k?'on':''}" aria-pressed="${sp===k}" onclick="store.set('runspeed','${k}');route()"><b>${v.name}</b><small>${v.sub}</small></button>`).join('')}</div></div>
  <div class=run-stage id=runstage><canvas id=runcv aria-hidden=true></canvas>
   <div class=run-hud><span class=run-hearts id=runhearts></span><div class=run-prog id=runprog></div><span class=run-streak id=runstreak></span><span class=run-score id=runscore></span><button class="run-pz" id=runpz onclick="runPause()" aria-label="Pause" hidden>❚❚</button></div>
   <div class=run-lanes id=runlanes hidden></div>
   <div class=run-toast id=runtoast hidden></div>
   <div class=run-fb id=runflash hidden role=status aria-live=polite></div>
   <div class=run-over id=runover><div class=run-card><h2>${RUN_THEMES[th].ic} ${RUN_THEMES[th].name}</h2>
     <ol class=run-how><li><b>Read</b> the question. The run waits for you.</li><li>Tap an answer, or press <b>A</b>/<b>B</b>/<b>C</b> (or <b>←/→</b> then <b>Space</b>).</li><li>Steer while running: <b>←/→</b>, swipe, or tap the left/right side.</li><li>Every ${RUN_BOSS}th gate: a full NCLEX-style boss question.</li></ol>
     <button class="btn primary big" id=runstartbtn onclick="runStart()">Start run</button></div></div>
   <div class=run-read id=runread hidden></div>
   <div class=run-q id=runq hidden></div>
   <div class=run-over id=runpause hidden><div class=run-card><h2>Paused</h2><p>Press P or Esc to resume.</p><div class=qbtns><button class="btn primary big" onclick="runPause(false)">Resume</button><button class=btn onclick="runEnd()">End run · see summary</button></div></div></div>
  </div>
  <div class=run-pad><button onpointerdown="runPad('L')" aria-label="Move left">◀</button><button onpointerdown="runPad('U')">▲ Jump</button><button onpointerdown="runPad('D')">▼ Slide</button><button onpointerdown="runPad('R')" aria-label="Move right">▶</button></div>`};
VIEWS.run.after=()=>{if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}RUN=null;runSize();runDrawIdle()};
function runSize(){const cv=$('#runcv');if(!cv)return;const st=$('#runstage');const w=st.clientWidth;const h=Math.round(w<600?Math.max(460,Math.min(560,innerHeight*.66)):Math.min(600,Math.max(440,w*.55)));
  const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=w*dpr;cv.height=h*dpr;cv.style.height=h+'px';st.style.height=h+'px';cv.getContext('2d').setTransform(dpr,0,0,dpr,0,0);cv._w=w;cv._h=h}
window.addEventListener('resize',()=>{if(!$('#runcv'))return;runSize();if(RUN&&!RUN.over)runDraw(RUN);else runDrawIdle(true)});
function runPool(){return RF.filter(r=>filter==='all'||r[3]===filter)}
function runQPool(){const qb=QB.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});
  const miss=qb.filter(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]),un=qb.filter(q=>!QRES[q.id]);return shuffle(miss).concat(shuffle(un),shuffle(qb))}
function runStart(review){const th=store.get('runtheme','hall'),sp=RUN_SPEEDS[store.get('runspeed','chill')]||RUN_SPEEDS.chill;
  const queue=review&&RUN_LAST?[...RUN_LAST.missRF.map(m=>({k:'rf',it:m.it})),...RUN_LAST.missQ.map(q=>({k:'q',q}))]:null;
  if(RUN&&!RUN.over){RUN.over=true;cancelAnimationFrame(RUN.raf)}cancelAnimationFrame(runDrawIdle._r);
  RUN={th,T:RUN_THEMES[th],sp,lane:1,x:1,vx:0,y:0,vy:0,slide:0,land:0,step:0,hearts:3,score:0,dist:0,objs:[],t:0,inv:0,paused:false,over:false,phase:'read',gate:null,streak:0,best:0,gN:0,gOK:0,qN:0,qOK:0,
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
  const rule=R.review?'Review question · no hearts at stake.':'Right: +1 heart (max 3) and +300. Wrong: −1 heart.';
  box.innerHTML=`<div class=run-qcard role=dialog aria-label="Boss question"><div class=run-qh><b tabindex=-1>👑 Boss question</b><small>${rule}</small></div><div id=runqq></div></div>`;box.scrollTop=0;
  box.querySelector('.run-qh b').focus({preventScroll:true});
  renderQ(q,$('#runqq'),{onDone:(s,m)=>{if(!runAlive(R))return;R.qN++;const ok=s>=m;if(ok){R.qOK++;R.score+=300;if(!R.review)R.hearts=Math.min(3,R.hearts+1)}else{R.missQ.push(q);if(!R.review){R.hearts--;R.shake=runRM()?0:.3}}runHud();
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
function runHud(){const R=RUN;if(!R||!$('#runhearts'))return;const h=Math.max(0,R.hearts);
  $('#runhearts').innerHTML=[0,1,2].map(i=>`<i class="${i<h?'on':''}">♥</i>`).join('');$('#runhearts').setAttribute('aria-label',h+' of 3 hearts');
  let pips,lab;if(R.review){const n=Math.min(R.qTotal,10),f=Math.floor(Math.max(0,(R.qDone||1)-1)/R.qTotal*n);pips=[...Array(n)].map((_,i)=>i<f?'on':'');lab=`Review ${R.qDone||0}/${R.qTotal}`}
  else{const boss=R.phase==='boss'&&!R.review,k=boss?RUN_BOSS:R.gN%RUN_BOSS;pips=[...Array(RUN_BOSS)].map((_,i)=>i<k?'on':'');lab=boss?'Boss question':R.gN%RUN_BOSS===0&&R.gN>0&&!R.bossDone?'Boss next':`Boss in ${RUN_BOSS-k}`}
  $('#runprog').innerHTML=`<span class=rp-bar>${pips.map(c=>`<i class="${c}"></i>`).join('')}<b>👑</b></span><small>${lab}</small>`;
  $('#runscore').textContent=Math.floor(R.score);const m=Math.min(3,1+Math.floor(R.streak/3));$('#runstreak').textContent=R.streak>=2?`🔥 ${R.streak}${m>1?' ×'+m:''}`:''}
function runToast(html,ms){const f=$('#runtoast');if(!f)return;f.hidden=false;f.innerHTML=html;clearTimeout(f._t);f._t=setTimeout(()=>{f.hidden=true},ms||1100)}
function runHit(){const R=RUN;if(R.inv>0)return;R.inv=1.3;R.shake=runRM()?0:.3;R.streak=0;
  if(R.sp.obs===2){R.hearts--;runToast('Bumped an obstacle · −1 heart');runHud();if(R.hearts<=0)runEnd();return}
  R.score=Math.max(0,R.score-50);runToast('Bumped · −50, streak reset');runHud()}
function runResolve(){const R=RUN,g=R.gate;R.phase='result';R.gN++;g.pick=R.lane;const ok=g.pick===g.ok;g.res=ok?'ok':'bad';g.t=0;$('#runlanes').hidden=true;
  const cv=$('#runcv'),pc=runProj(g.pick,1.6,cv._w,cv._h),fb=$('#runflash');fb.hidden=false;
  if(ok){R.gOK++;R.streak++;R.best=Math.max(R.best,R.streak);const mult=Math.min(3,1+Math.floor(R.streak/3));R.score+=100*mult;if(!runRM()){burst(pc.x,pc.y-90,'#34D399',26,220);burst(pc.x,pc.y-90,'#FDE047',12,180)}
    fb.className='run-fb ok';fb.innerHTML=`<b class=fb-ic>✓</b><div><b>Correct · +${100*mult}</b><small>${esc(g.it[1])}</small></div>`;Gx.award(1,1,null);
    setTimeout(()=>{if(runAlive(R)&&R.phase==='result'&&R.gate===g)runNextGate()},1150)}
  else{R.streak=0;R.missRF.push({it:g.it,pick:g.opts[g.pick]});if(!R.review){R.hearts--;R.shake=runRM()?0:.28}R.wait=true;
    fb.className='run-fb bad';fb.innerHTML=`<b class=fb-ic>✗</b><div><b>Not quite: ${esc(g.it[0])}</b><small>You chose <s>${esc(g.opts[g.pick])}</s></small><small>Answer: <b>${esc(g.it[1])}</b> · Ch ${g.it[3]} ${esc(g.it[4])}</small></div><button class="btn primary" onclick="runContinue()">${R.hearts<=0?'See summary':'Continue ▶'}</button>`;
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
  runDraw(R)}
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
  runDraw({th,T:RUN_THEMES[th],x:1,vx:0,lane:1,y:0,slide:0,land:0,objs:[],dist:runRM()?0:now*2,step:runRM()?0:now*2.3,t:runRM()?0:now,inv:0,shake:0,phase:'idle'});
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
