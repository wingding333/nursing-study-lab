/* ---------- CODE RUN: endless-runner study game (3 themes, answer gates + freeze questions, 3 hearts) ---------- */
const RUN_THEMES={
  hall:{name:'Hospital hallway',ic:'🏥',sky:['#C7D2FE','#EEF2FF'],floor:['#E2E8F0','#CBD5E1'],line:'#94A3B8',wall:'#A5B4FC',coin:'#0EA5E9',coinTxt:'+',
    low:['Crash cart','Wet-floor sign'],high:['Overhead IV line','Privacy curtain'],side:'#818CF8',player:'nurse',tok:'Stethoscope'},
  body:{name:'Inside the body',ic:'🫀',sky:['#7F1D1D','#B91C1C'],floor:['#DC2626','#991B1B'],line:'#FCA5A5',wall:'#F87171',coin:'#60A5FA',coinTxt:'O₂',
    low:['Clot','Plaque'],high:['Valve flap','Bacteria cloud'],side:'#FCA5A5',player:'rbc',tok:'O₂ bubble'},
  city:{name:'Ambulance city run',ic:'🚑',sky:['#0EA5E9','#BAE6FD'],floor:['#334155','#1E293B'],line:'#FDE047',wall:'#64748B',coin:'#F59E0B',coinTxt:'★',
    low:['Traffic cone','Pothole barrier'],high:['Low bridge sign','Construction beam'],side:'#94A3B8',player:'amb',tok:'Siren'}};
/* v2: reading is never timed. READ (question card, runner cruises) → GO → gate with lanes A/B/C (options stay on screen) → feedback.
   Every 5th gate = BOSS (full NCLEX-style question). No coins. Optional light obstacles (Normal/Fast). */
let RUN=null;
const RUN_SPEEDS={chill:{name:'Chill',sub:'No obstacles · slow gates',spd:14,obs:false},normal:{name:'Normal',sub:'A few obstacles',spd:20,obs:true},fast:{name:'Fast',sub:'More obstacles · faster',spd:28,obs:true}};
VIEWS.run=()=>{const th=store.get('runtheme','hall'),sp=store.get('runspeed','chill');const best=store.get('runbest',{});
  return `<div class=sec-h><h2>Code Run</h2><p>Read each question at your own pace, then steer into the lane with the right answer. Every 5th gate is a boss question. Three hearts.</p></div>
  <div class=run-setup><div class=run-pick>${Object.entries(RUN_THEMES).map(([k,t])=>`<button class="run-th${th===k?' on':''}" onclick="store.set('runtheme','${k}');route()"><i>${t.ic}</i><b>${t.name}</b><small>Best ${best[k]||0}</small></button>`).join('')}</div>
   <div class=run-speed>${Object.entries(RUN_SPEEDS).map(([k,v])=>`<button class="${sp===k?'on':''}" onclick="store.set('runspeed','${k}');route()"><b>${v.name}</b><small>${v.sub}</small></button>`).join('')}</div></div>
  <div class=run-stage id=runstage><canvas id=runcv></canvas>
   <div class=run-hud><span id=runhearts></span><span class=run-streak id=runstreak></span><span id=runscore>0</span><button class="btn run-pz" onclick="runPause()" aria-label="Pause">❚❚</button></div>
   <div class=run-lanes id=runlanes hidden></div>
   <div class=run-flash id=runflash hidden></div>
   <div class=run-over id=runover><div class=run-card><h2>${RUN_THEMES[th].ic} ${RUN_THEMES[th].name}</h2>
     <ol class=run-how><li><b>Read</b> the question. The run waits for you.</li><li>Tap <b>Go</b> (or press Space).</li><li>Steer into lane <b>A</b>, <b>B</b> or <b>C</b> with <b>←/→</b>, swipe, or tap the answer.</li><li>Every 5th gate: a full NCLEX-style boss question.</li></ol>
     <button class="btn primary big" onclick="runStart()">Start</button></div></div>
   <div class=run-read id=runread hidden></div>
   <div class=run-q id=runq hidden></div>
  </div>
  <div class=run-pad><button onpointerdown="runKey('L')">◀ Left</button><button onpointerdown="runKey('U')">▲ Jump</button><button onpointerdown="runKey('D')">▼ Slide</button><button onpointerdown="runKey('R')">Right ▶</button></div>`};
VIEWS.run.after=()=>{runSize();runDrawIdle()};
function runSize(){const cv=$('#runcv');if(!cv)return;const st=$('#runstage');const w=st.clientWidth;const h=Math.min(600,Math.max(420,Math.round(w*0.55)));
  const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=w*dpr;cv.height=h*dpr;cv.style.height=h+'px';st.style.height=h+'px';cv.getContext('2d').setTransform(dpr,0,0,dpr,0,0);cv._w=w;cv._h=h}
window.addEventListener('resize',()=>{if($('#runcv'))runSize()});
function runPool(){return RF.filter(r=>filter==='all'||r[3]===filter)}
function runQPool(){const qb=QB.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});
  const miss=qb.filter(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]),un=qb.filter(q=>!QRES[q.id]);return shuffle(miss).concat(shuffle(un),shuffle(qb))}
function runStart(){const th=store.get('runtheme','hall'),sp=RUN_SPEEDS[store.get('runspeed','chill')];
  RUN={th,T:RUN_THEMES[th],sp,lane:1,x:1,y:0,vy:0,slide:0,hearts:3,score:0,dist:0,objs:[],t:0,inv:0,paused:false,over:false,phase:'read',gate:null,streak:0,best:0,gN:0,gOK:0,qN:0,qOK:0,
    missRF:[],missQ:[],rfOrder:shuffle(runPool().map((_,i)=>i)),rfi:0,qpool:runQPool(),qi:0,last:performance.now(),shake:0,nextObs:0};
  $('#runover').hidden=true;runHud();runNextGate();cancelAnimationFrame(RUN.raf);RUN.raf=requestAnimationFrame(runLoop)}
function runNextGate(){const R=RUN;$('#runlanes').hidden=true;R.objs=[];
  if(R.gN>0&&R.gN%5===0&&!R.bossDone){R.bossDone=true;return runBoss()}R.bossDone=false;
  const pool=runPool();if(!pool.length)return runEnd();if(R.rfi>=R.rfOrder.length){R.rfOrder=shuffle(pool.map((_,i)=>i));R.rfi=0}
  const it=pool[R.rfOrder[R.rfi++]];const opts=shuffle([it[1],...shuffle(it[2]).slice(0,2)]);R.gate={it,opts,ok:opts.indexOf(it[1]),z:null};R.phase='read';
  const rd=$('#runread');rd.hidden=false;
  rd.innerHTML=`<div class=run-rcard><div class=run-rh><span class="pill c${it[3]}">Ch ${it[3]}</span><small>Gate ${R.gN+1} · take your time</small></div><h3>${esc(it[0])}</h3>
   <div class=run-ropts>${opts.map((o,i)=>`<button class="ro-opt l${i}" onclick="runPickLane(${i})"><em>${'ABC'[i]}</em><span>${esc(o)}</span></button>`).join('')}</div>
   <div class=run-rgo><button class="btn primary big" onclick="runGo()">Go ▶</button><small>Pick a lane now or steer while running</small></div></div>`}
function runPickLane(i){if(!RUN)return;RUN.lane=i;document.querySelectorAll('.ro-opt').forEach((b,k)=>b.classList.toggle('sel',k===i));if(RUN.phase==='read')runGo();else runLanesPaint()}
function runGo(){const R=RUN;if(!R||R.phase!=='read')return;R.phase='approach';$('#runread').hidden=true;R.gate.z=34;R.nextObs=R.sp.obs?R.t+.8:1e9;
  const L=$('#runlanes');L.hidden=false;runLanesPaint();R.last=performance.now()}
function runLanesPaint(){const R=RUN,L=$('#runlanes');if(!R||!R.gate||L.hidden)return;
  L.innerHTML=`<div class=rl-q>${esc(R.gate.it[0])}</div><div class=rl-row>${R.gate.opts.map((o,i)=>`<button class="rl l${i}${Math.round(R.x)===i?' here':''}" onclick="runPickLane(${i})"><em>${'ABC'[i]}</em>${esc(o)}</button>`).join('')}</div>`}
function runBoss(){const R=RUN;R.phase='boss';const q=R.qpool[R.qi++%R.qpool.length];if(!q){runNextGate();return}const box=$('#runq');box.hidden=false;
  box.innerHTML=`<div class=run-qcard><div class=run-qh><b>👑 Boss question</b><small>Right: +1 heart (max 3) and +300. Wrong: lose a heart.</small></div><div id=runqq></div></div>`;
  renderQ(q,$('#runqq'),{onDone:(s,m)=>{R.qN++;const ok=s>=m;if(ok){R.qOK++;R.score+=300;R.hearts=Math.min(3,R.hearts+1)}else R.missQ.push(q.id);
    const b=document.createElement('div');b.className='pager';b.innerHTML=`<span class=small>${ok?'Boss cleared.':'Read the rationale, then keep running.'}</span><button class="btn primary">Keep running →</button>`;
    b.querySelector('button').onclick=()=>{box.hidden=true;if(!ok){R.hearts--;R.shake=.3}runHud();if(R.hearts<=0)return runEnd();runNextGate()};$('#runqq').appendChild(b)}})}
function runPause(force){if(!RUN||RUN.over)return;RUN.paused=force!=null?force:!RUN.paused;const f=$('#runflash');
  if(RUN.paused){f.hidden=false;f.className='run-flash';f.innerHTML='Paused · press P or tap ❚❚'}else{f.hidden=true;RUN.last=performance.now()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&RUN&&!RUN.over)runPause(true)});
document.addEventListener('keydown',e=>{if(!$('#runcv')||!RUN||RUN.over)return;if(e.target.closest&&e.target.closest('#runq'))return;
  if(RUN.phase==='read'){if(e.key===' '||e.key==='Enter'){e.preventDefault();runGo()}else if('abcABC'.includes(e.key)&&e.key.length===1){runPickLane('abc'.indexOf(e.key.toLowerCase()))}return}
  const k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',' ':'U',ArrowDown:'D',p:'P',P:'P',a:'A',b:'B',c:'C'}[e.key];if(!k)return;e.preventDefault();
  if(k==='P')runPause();else if('ABC'.includes(k))runPickLane('ABC'.indexOf(k));else runKey(k)});
(()=>{let sx=0,sy=0;document.addEventListener('touchstart',e=>{if(!e.target.closest||!e.target.closest('#runcv'))return;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',e=>{if(!e.target.closest||!e.target.closest('#runcv')||!RUN)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;
    runKey(Math.abs(dx)>Math.abs(dy)?(dx<0?'L':'R'):(dy<0?'U':'D'))},{passive:true})})();
function runKey(k){const R=RUN;if(!R||R.over||R.paused||R.phase!=='approach')return;
  if(k==='L')R.lane=Math.max(0,R.lane-1);if(k==='R')R.lane=Math.min(2,R.lane+1);if(k==='U'&&R.y<=.01){R.vy=9.5;R.slide=0}if(k==='D'){R.slide=.75;if(R.y>0)R.vy=-14}runLanesPaint()}
function runHud(){const R=RUN;if(!R)return;$('#runhearts').innerHTML='❤️'.repeat(Math.max(0,R.hearts))+'<span style="opacity:.25">'+'❤️'.repeat(3-Math.max(0,R.hearts))+'</span>';
  $('#runscore').textContent=Math.floor(R.score);$('#runstreak').textContent=R.streak>=2?`🔥 ${R.streak} streak ×${Math.min(3,1+Math.floor(R.streak/3))}`:''}
function runFlash(html,cls,ms){const f=$('#runflash');if(!f)return;f.hidden=false;f.className='run-flash '+(cls||'');f.innerHTML=html;clearTimeout(f._t);f._t=setTimeout(()=>{f.hidden=true},ms||1800)}
function runHit(){const R=RUN;if(R.inv>0)return;R.hearts--;R.inv=1.4;R.shake=Gx.S.calm?0:.35;R.streak=0;runHud();runFlash('Ouch, obstacle! −1 heart','bad',1300);if(R.hearts<=0)runEnd()}
function runLoop(now){const R=RUN;if(!R||R.over)return;if(!$('#runcv')){R.over=true;return}R.raf=requestAnimationFrame(runLoop);
  let dt=Math.min(.05,(now-R.last)/1000);R.last=now;if(R.paused||R.phase==='boss')return;
  const spd=R.phase==='read'?6:R.sp.spd+Math.min(10,R.gN*.4);R.t+=dt;const dz=spd*dt*.5;R.dist+=dz;
  R.x+=(R.lane-R.x)*Math.min(1,dt*12);if(Math.round(R.x)!==R._lp){R._lp=Math.round(R.x);runLanesPaint()}R.vy-=28*dt;R.y=Math.max(0,R.y+R.vy*dt);if(R.y===0)R.vy=Math.max(0,R.vy);R.slide=Math.max(0,R.slide-dt);R.inv=Math.max(0,R.inv-dt);R.shake=Math.max(0,R.shake-dt);
  if(R.phase==='approach'){
    if(R.t>=R.nextObs&&R.gate.z>12){const high=Math.random()<.45;R.objs.push({k:high?'high':'low',lane:Math.floor(Math.random()*3),z:Math.min(R.gate.z-6,30)});R.nextObs=R.t+(R.sp.spd>24?1.1:1.7)}
    for(const o of R.objs)o.z-=dz;R.gate.z-=dz;const pl=Math.round(R.x);
    for(const o of R.objs){if(o.hit||o.z>1.9||o.z<.5||o.lane!==pl)continue;if((o.k==='low'&&R.y<.9)||(o.k==='high'&&R.slide<=0)){o.hit=true;runHit()}}
    R.objs=R.objs.filter(o=>o.z>.3);
    if(R.gate.z<=1.3&&R.phase==='approach'){R.phase='result';R.gN++;const g=R.gate;const ok=Math.round(R.x)===g.ok;$('#runlanes').hidden=true;
      if(ok){const pc=runProj(R.x,1.2,$('#runcv')._w,$('#runcv')._h);burst(pc.x,pc.y-80,'#34D399',36);burst(pc.x,pc.y-80,'#FDE047',20);R.gOK++;R.streak++;R.best=Math.max(R.best,R.streak);const mult=Math.min(3,1+Math.floor(R.streak/3));R.score+=100*mult;runFlash(`✓ Correct · +${100*mult}<br><b>${esc(g.it[1])}</b>`,'ok',1500);Gx.award(1,1,null)}
      else{const pc=runProj(R.x,1.2,$('#runcv')._w,$('#runcv')._h);burst(pc.x,pc.y-80,'#F87171',30,200);R.streak=0;R.missRF.push(g.it);R.hearts--;R.shake=Gx.S.calm?0:.35;runFlash(`✗ ${esc(g.it[0])}<br>Answer: <b>${esc(g.it[1])}</b> <small>(Ch ${g.it[3]} ${esc(g.it[4])})</small>`,'bad',2600);Gx.award(0,1,null)}
      runHud();if(R.hearts<=0){setTimeout(runEnd,1200);return}
      setTimeout(()=>{if(RUN===R&&!R.over)runNextGate()},ok?1300:2500)}}
  runHud();runDraw()}
function runEnd(){const R=RUN;if(!R||R.over)return;R.over=true;cancelAnimationFrame(R.raf);const best=store.get('runbest',{});const sc=Math.floor(R.score);const nb=sc>(best[R.th]||0);if(nb){best[R.th]=sc;store.set('runbest',best)}
  $('#runlanes').hidden=true;$('#runq').hidden=true;$('#runread').hidden=true;const o=$('#runover');o.hidden=false;
  o.innerHTML=`<div class="run-card wide"><h2>${nb?'🏆 New best: ':''}${sc}</h2><p>Gates ${R.gOK}/${R.gN} · Boss ${R.qOK}/${R.qN} · Best streak ${R.best}</p>
  ${R.missRF.length?`<div class=tablewrap><table class=t><tr><th>Missed gate</th><th>Answer</th><th>Source</th></tr>${R.missRF.map(m=>`<tr><td>${esc(m[0])}</td><td><b>${esc(m[1])}</b></td><td>Ch ${m[3]} ${esc(m[4])}</td></tr>`).join('')}</table></div>`:''}
  ${R.missQ.length?`<p>${R.missQ.length} boss question${R.missQ.length>1?'s':''} missed; they're in your redo list.</p>`:''}
  <div class=qbtns><button class="btn primary big" onclick="runStart()">Run again</button>${R.missQ.length?`<button class=btn onclick="sprintStart(10,'missed')">Redo misses</button>`:''}<button class=btn onclick="location.hash='home'">Home</button></div></div>`}
/* drawing — layered, lit 2.5D renderer: sky/backdrop parallax, perspective world objects, shaded sprites, glow, particles, speed lines, vignette */
const RFX={parts:[],lines:[]};
function runWrap(c,t,x,y,mw,lh){const w=String(t).split(' ');let line='',lines=[];for(const x0 of w){const tst=line?line+' '+x0:x0;if(c.measureText(tst).width>mw&&line){lines.push(line);line=x0}else line=tst}lines.push(line);lines=lines.slice(0,3);lines.forEach((l,i)=>c.fillText(l,x,y+(i-(lines.length-1)/2)*lh))}
function runProj(lane,z,W,H){const hz=H*.40,d=7;const s=d/(z+d);const y=hz+(H-hz)*s;const x=W/2+(lane-1)*Math.min(W,H*1.6)*.26*s;return {x,y,s}}
function lerpC(a,b,t){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=(pa>>16)+(((pb>>16)-(pa>>16))*t)|0,g=((pa>>8)&255)+((((pb>>8)&255)-((pa>>8)&255))*t)|0,bl=(pa&255)+(((pb&255)-(pa&255))*t)|0;return `rgb(${r},${g},${bl})`}
function burst(x,y,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(spd||260)*(.4+Math.random());RFX.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,life:1,col,r:2+Math.random()*4})}}
function runDrawIdle(){if(!$('#runcv'))return;const keep=RUN;RUN={th:store.get('runtheme','hall'),T:RUN_THEMES[store.get('runtheme','hall')],x:1,y:0,slide:0,objs:[],dist:0,t:performance.now()/1000,inv:0,shake:0,phase:'idle'};runDraw();RUN=keep&&!keep.over?keep:null;
  if(!RUN&&$('#runcv')&&!$('#runover').hidden){cancelAnimationFrame(runDrawIdle._r);runDrawIdle._r=requestAnimationFrame(runDrawIdle)}}
function runDraw(){const cv=$('#runcv');if(!cv)return;const c=cv.getContext('2d'),W=cv._w,H=cv._h,R=RUN,th=R.th,hz=H*.40,t=R.t||0,D=R.dist||0;
  const fast=R.phase==='approach'?1:.35;c.save();
  const bob=R.phase==='approach'&&!Gx.S.calm?Math.sin(t*12)*2:0;if(R.shake>0)c.translate((Math.random()-.5)*14*R.shake,(Math.random()-.5)*14*R.shake);c.translate(0,bob);
  if(th==='hall')bgHall(c,W,H,hz,D,t);else if(th==='body')bgBody(c,W,H,hz,D,t);else bgCity(c,W,H,hz,D,t);
  // lane glow strips during approach
  if(R.phase==='approach'){['#6366F1','#EC4899','#14B8A6'].forEach((col,l)=>{const a=runProj(l-.46,34,W,H),b=runProj(l+.46,34,W,H),cc=runProj(l+.46,.5,W,H),d=runProj(l-.46,.5,W,H);
    const g=c.createLinearGradient(0,a.y,0,cc.y);g.addColorStop(0,col+'00');g.addColorStop(1,col+(Math.round(R.x)===l?'66':'2a'));c.fillStyle=g;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(cc.x,cc.y);c.lineTo(d.x,d.y);c.fill()})}
  const items=[...(R.objs||[])];if(R.gate&&R.phase==='approach')items.push({k:'gate',z:R.gate.z});items.sort((a,b)=>b.z-a.z);
  for(const o of items){if(o.z<.3||o.z>46)continue;if(o.k==='gate'){drawGate(c,o.z,W,H,R,t);continue}const p=runProj(o.lane,o.z,W,H);const u=120*p.s*(H/560);
    shadow(c,p.x,p.y,u*.7,u*.16);if(o.k==='low')obsLow(c,th,p.x,p.y,u,t);else obsHigh(c,th,p.x,p.y,u,t)}
  const pp=runProj(R.x,1.2,W,H);const u=120*pp.s*(H/560);shadow(c,pp.x,pp.y,u*.55*(1-R.y*.12),u*.13);
  if(!(R.inv>0&&Math.floor(R.inv*12)%2))drawPlayer(c,th,pp.x,pp.y-R.y*u*.6,u,R.slide>0,t,R.x-Math.round(R.x));
  // speed lines
  if(R.phase==='approach'&&!Gx.S.calm){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5;for(let i=0;i<18;i++){const a=(i*137.5+t*40)%360*Math.PI/180,r0=(W*.25+((t*900+i*97)%(W*.6)));const cx=W/2,cy=hz;c.globalAlpha=.25;c.beginPath();c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0*.6);c.lineTo(cx+Math.cos(a)*(r0+60),cy+Math.sin(a)*(r0+60)*.6);c.stroke()}c.globalAlpha=1}
  // particles
  const dt=1/60;RFX.parts=RFX.parts.filter(q=>q.life>0);for(const q of RFX.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=520*dt;q.life-=dt*1.4;c.globalAlpha=Math.max(0,q.life);c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}c.globalAlpha=1;
  // vignette
  const vg=c.createRadialGradient(W/2,H*.55,Math.min(W,H)*.35,W/2,H*.55,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');c.fillStyle=vg;c.fillRect(-20,-20,W+40,H+40);
  c.restore()}
function shadow(c,x,y,rx,ry){const g=c.createRadialGradient(x,y,1,x,y,rx);g.addColorStop(0,'rgba(0,0,0,.38)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
function quad(c,a,b,d,e,fill){c.fillStyle=fill;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(e.x,e.y);c.closePath();c.fill()}
/* --- HOSPITAL HALLWAY: glossy floor, ceiling light panels rushing past, doors with room numbers, handrails --- */
function bgHall(c,W,H,hz,D,t){const V=(x,y)=>({x,y});
  let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#1E1B4B');g.addColorStop(1,'#4338CA');c.fillStyle=g;c.fillRect(0,0,W,H);
  const P=(lx,z,h)=>{const p=runProj(lx,z,W,H);return V(p.x,p.y-h*p.s*(H/560)*260)};
  // ceiling
  quad(c,P(-1.9,46,1),P(3.9,46,1),V(W*1.6,-H*.6),V(-W*.6,-H*.6),'#E0E7FF');
  g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'rgba(30,27,75,.0)');g.addColorStop(1,'rgba(30,27,75,.35)');c.fillStyle=g;c.fillRect(0,0,W,hz);
  // walls
  quad(c,P(-1.9,46,1),P(-1.9,46,0),runProj(-1.9,.2,W,H),V(-W,-H*.8),'#C7D2FE');quad(c,P(3.9,46,1),P(3.9,46,0),runProj(3.9,.2,W,H),V(W*2,-H*.8),'#C7D2FE');
  // floor
  const f0=runProj(-1.9,46,W,H),f1=runProj(3.9,46,W,H),f2=runProj(3.9,.2,W,H),f3=runProj(-1.9,.2,W,H);
  g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#CBD5E1');g.addColorStop(1,'#F1F5F9');quad(c,f0,f1,f2,f3,g);
  // floor tiles + reflections
  for(let i=0;i<24;i++){const z=((i*2-(D%2))+46)%46;if(z<.3)continue;const a=runProj(-1.9,z,W,H),b=runProj(3.9,z,W,H);c.strokeStyle='rgba(100,116,139,.25)';c.lineWidth=Math.max(.5,2*a.s);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
  // doors + rails + ceiling lights rushing past
  for(let i=0;i<10;i++){const z=((i*5-(D%5))+46)%46;if(z<.6)continue;const zz=z+1.6;
    for(const side of [-1.9,3.9]){const a=P(side,z,.62),b=P(side,zz,.62),bb=P(side,zz,0),aa=P(side,z,0);quad(c,a,b,bb,aa,i%3?'#818CF8':'#F472B6');
      const fr=runProj(side,z,W,H);c.fillStyle='rgba(255,255,255,.85)';c.font=`700 ${Math.max(7,18*fr.s)}px Inter,system-ui`;c.textAlign='center';c.fillText(String(400+i*2+(side<0?1:0)),(a.x+b.x)/2,a.y-4*fr.s);
      const r1=P(side,z,.28),r2=P(side,zz+1.4,.28);c.strokeStyle='#94A3B8';c.lineWidth=Math.max(1,5*fr.s);c.beginPath();c.moveTo(r1.x,r1.y);c.lineTo(r2.x,r2.y);c.stroke()}
    const l1=P(0,z,1),l2=P(2,z,1),l3=P(2,z+.9,1),l4=P(0,z+.9,1);c.shadowColor='#fff';c.shadowBlur=16*runProj(1,z,W,H).s;quad(c,l1,l2,l3,l4,'#FFFFFF');c.shadowBlur=0;
    // light pool on the floor
    const fp=runProj(1,z+.4,W,H);const pg=c.createRadialGradient(fp.x,fp.y,1,fp.x,fp.y,160*fp.s);pg.addColorStop(0,'rgba(255,255,255,.55)');pg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=pg;c.beginPath();c.ellipse(fp.x,fp.y,200*fp.s,60*fp.s,0,0,7);c.fill()}}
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
/* --- gate: neon arches with lettered badges --- */
function drawGate(c,z,W,H,R,t){const cols=[['#818CF8','#4F46E5'],['#F472B6','#DB2777'],['#2DD4BF','#0D9488']];
  for(let l=0;l<3;l++){const p=runProj(l,z,W,H);const w=Math.min(W,H*1.6)*.24*p.s,h=230*p.s*(H/560);const [c1,c2]=cols[l];const here=Math.round(R.x)===l;
    c.save();c.shadowColor=c1;c.shadowBlur=(here?36:18)*p.s+4;c.lineWidth=Math.max(2,12*p.s);c.strokeStyle=c1;c.beginPath();c.moveTo(p.x-w/2,p.y);c.lineTo(p.x-w/2,p.y-h*.7);c.quadraticCurveTo(p.x-w/2,p.y-h,p.x,p.y-h);c.quadraticCurveTo(p.x+w/2,p.y-h,p.x+w/2,p.y-h*.7);c.lineTo(p.x+w/2,p.y);c.stroke();c.restore();
    const g=c.createLinearGradient(0,p.y-h,0,p.y);g.addColorStop(0,c1+'55');g.addColorStop(1,c2+'08');c.fillStyle=g;c.fillRect(p.x-w/2,p.y-h*.75,w,h*.75);
    const br=Math.max(8,46*p.s*(H/560));const by=p.y-h*.86;const bg=c.createRadialGradient(p.x-br*.3,by-br*.3,1,p.x,by,br);bg.addColorStop(0,'#fff');bg.addColorStop(.25,c1);bg.addColorStop(1,c2);
    c.fillStyle=bg;c.shadowColor=c1;c.shadowBlur=20*p.s;c.beginPath();c.arc(p.x,by,br,0,7);c.fill();c.shadowBlur=0;c.fillStyle='#fff';c.font=`900 ${br*1.15}px Inter,system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText('ABC'[l],p.x,by+br*.05)}}
/* --- players: shaded, animated --- */
function drawPlayer(c,th,x,y,u,slide,t,lean){c.save();c.translate(x,y);c.rotate(lean*.35);c.translate(-x,-y);const sq=slide?.55:1;
  if(th==='body'){const r=u*.62;const g=c.createRadialGradient(x-r*.35,y-u*.8*sq-r*.35,2,x,y-u*.72*sq,r*1.1);g.addColorStop(0,'#FECACA');g.addColorStop(.4,'#EF4444');g.addColorStop(1,'#7F1D1D');c.fillStyle=g;c.shadowColor='#F87171';c.shadowBlur=24;c.beginPath();c.ellipse(x,y-u*.72*sq,r,r*.82*sq,Math.sin(t*3)*.08,0,7);c.fill();c.shadowBlur=0;
    c.fillStyle='rgba(127,29,29,.6)';c.beginPath();c.ellipse(x,y-u*.72*sq,r*.42,r*.34*sq,0,0,7);c.fill();
    c.fillStyle='#fff';[-1,1].forEach(k=>{c.beginPath();c.ellipse(x+k*r*.32,y-u*.9*sq,r*.15,r*.19*sq,0,0,7);c.fill()});c.fillStyle='#111';[-1,1].forEach(k=>{c.beginPath();c.arc(x+k*r*.32+r*.04,y-u*.88*sq,r*.08,0,7);c.fill()});
    c.strokeStyle='#fff';c.lineWidth=u*.04;c.beginPath();c.arc(x,y-u*.62*sq,r*.22,.2,Math.PI-.2);c.stroke();
    c.fillStyle='rgba(191,219,254,.9)';c.font=`800 ${u*.26}px Inter`;c.textAlign='center';c.fillText('O₂',x+r*.95,y-u*1.35*sq)}
  else if(th==='city'){const w=u*1.3,h=u*1.05*sq;const bx=x-w/2,by=y-h-u*.12;let g=c.createLinearGradient(0,by,0,by+h);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#CBD5E1');c.fillStyle=g;c.beginPath();c.roundRect(bx,by,w,h,u*.1);c.fill();
    c.fillStyle='#DC2626';c.fillRect(bx,by+h*.55,w,u*.12);c.fillRect(x-u*.07,by+h*.12,u*.14,h*.36);c.fillRect(x-u*.2,by+h*.24,u*.4,u*.12);
    c.fillStyle='#0EA5E9';c.globalAlpha=.85;c.fillRect(bx+u*.08,by+u*.08,w*.28,h*.3);c.fillRect(bx+w-u*.08-w*.28,by+u*.08,w*.28,h*.3);c.globalAlpha=1;
    const on=Math.floor(t*8)%2;[['#3B82F6',-1],['#EF4444',1]].forEach(([col,k],i)=>{c.fillStyle=(i===on)?col:'#334155';c.shadowColor=col;c.shadowBlur=(i===on)?36:0;c.beginPath();c.roundRect(x+k*u*.22-u*.18,by-u*.16,u*.36,u*.16,u*.05);c.fill()});c.shadowBlur=0;
    c.fillStyle='#0F172A';[-1,1].forEach(k=>{c.beginPath();c.arc(x+k*w*.32,y-u*.1,u*.17,0,7);c.fill();c.fillStyle='#94A3B8';c.beginPath();c.arc(x+k*w*.32,y-u*.1,u*.07,0,7);c.fill();c.fillStyle='#0F172A'});
    c.fillStyle='rgba(254,249,195,.35)';c.beginPath();c.moveTo(x-w*.4,by+h);c.lineTo(x-w*.9,by-u*2);c.lineTo(x+w*.9,by-u*2);c.lineTo(x+w*.4,by+h);c.fill()}
  else{// nurse: back view running, shaded scrubs, ponytail, stethoscope
    const run=Math.sin(t*14),armA=run*.7;const hip=y-u*.62*sq;
    const limb=(x0,y0,ang,len,wid,col)=>{c.strokeStyle=col;c.lineWidth=wid;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+Math.sin(ang)*len,y0+Math.cos(ang)*len);c.stroke()};
    if(!slide){limb(x-u*.12,hip,run*.55,u*.6,u*.2,'#0F766E');limb(x+u*.12,hip,-run*.55,u*.6,u*.2,'#0D9488');c.fillStyle='#F8FAFC';[[-.12,run*.55],[.12,-run*.55]].forEach(([k,a])=>{c.beginPath();c.ellipse(x+k*u+Math.sin(a)*u*.6,hip+Math.cos(a)*u*.6,u*.12,u*.07,0,0,7);c.fill()})}
    const tg=c.createLinearGradient(x-u*.35,0,x+u*.35,0);tg.addColorStop(0,'#0F766E');tg.addColorStop(.5,'#14B8A6');tg.addColorStop(1,'#0F766E');c.fillStyle=tg;c.beginPath();c.roundRect(x-u*.34,y-u*1.32*sq,u*.68,u*.76*sq,u*.16);c.fill();
    limb(x-u*.34,y-u*1.22*sq,.25-armA,u*.5,u*.15,'#14B8A6');limb(x+u*.34,y-u*1.22*sq,-.25+armA,u*.5,u*.15,'#14B8A6');c.fillStyle='#FCD9B6';[[-.34,.25-armA],[.34,-.25+armA]].forEach(([k,a])=>{c.beginPath();c.arc(x+k*u+Math.sin(a)*u*.5,y-u*1.22*sq+Math.cos(a)*u*.5,u*.08,0,7);c.fill()});
    c.fillStyle='#FCD9B6';c.beginPath();c.arc(x,y-u*1.52*sq,u*.24,0,7);c.fill();c.fillStyle='#3F2A1D';c.beginPath();c.arc(x,y-u*1.58*sq,u*.25,Math.PI*1.05,Math.PI*1.95);c.fill();c.beginPath();c.arc(x,y-u*1.52*sq,u*.24,Math.PI,0);c.fill();
    c.beginPath();c.ellipse(x+Math.sin(t*14)*u*.08,y-u*1.36*sq,u*.08,u*.2,Math.sin(t*14)*.3,0,7);c.fill();
    c.strokeStyle='#1E293B';c.lineWidth=u*.05;c.beginPath();c.arc(x,y-u*1.3*sq,u*.2,.3,Math.PI-.3);c.stroke();c.fillStyle='#94A3B8';c.beginPath();c.arc(x+u*.14,y-u*1.12*sq,u*.06,0,7);c.fill()}
  c.restore()}
