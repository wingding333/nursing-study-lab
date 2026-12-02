/* ---------- Focus engine: XP, levels, streaks, daily goal, combo, sprints, breaks, rapid fire, flip cards ---------- */
const Gx=(()=>{
  const today=()=>new Date().toLocaleDateString('en-CA');
  let S=store.get('gx',{xp:0,days:[],daily:{},goal:25,best:0,calm:false});
  let combo=0,active=null,breakShown=false;
  const save=()=>store.set('gx',S);
  const level=()=>Math.floor(S.xp/250)+1, lvlPct=()=>(S.xp%250)/2.5;
  const todayN=()=>S.daily[today()]||0;
  function streak(){let n=0;const d=new Date();for(;;){const k=d.toLocaleDateString('en-CA');if(S.days.includes(k)){n++;d.setDate(d.getDate()-1)}else{if(n===0&&k===today()){d.setDate(d.getDate()-1);continue}break}}return n}
  function pop(host,text,cls){if(S.calm||!host)return;const r=host.getBoundingClientRect();const el=document.createElement('div');el.className='xppop '+(cls||'');el.textContent=text;
    el.style.left='50%';el.style.bottom=(innerWidth<760?92:28)+(cls==='combo'?44:0)+'px';document.body.appendChild(el);setTimeout(()=>el.remove(),1300)}
  function award(s,m,host){const full=s>=m;const pts=Math.round(5+15*(m?s/m:0));const before=level();
    S.xp+=pts;const k=today();S.daily[k]=(S.daily[k]||0)+1;if(!S.days.includes(k))S.days.push(k);
    combo=full?combo+1:0;save();
    pop(host,`+${pts} XP`,full?'ok':'');if(combo>=3)setTimeout(()=>pop(host,`🔥 ${combo} in a row`,'combo'),260);
    if(level()>before)setTimeout(()=>toastBig(`Level ${level()}!`,'You\'re climbing. Keep the streak alive.'),500);
    if(todayN()===S.goal)setTimeout(()=>toastBig('Daily goal hit ✓',`${S.goal} questions today.`),700);
    if(!active)active=Date.now();if(!breakShown&&Date.now()-active>25*60e3){breakShown=true;breakNudge()}
    paintChip()}
  function toastBig(t,s){if(S.calm)return;const el=document.createElement('div');el.className='bigtoast';el.innerHTML=`<b>${esc(t)}</b><span>${esc(s)}</span>`;document.body.appendChild(el);setTimeout(()=>el.remove(),2600)}
  function breakNudge(){const el=document.createElement('div');el.className='breaknudge';el.innerHTML=`<b>25 minutes of focus.</b><span>A 5-minute break helps it stick.</span><button class="btn primary" onclick="this.parentNode.remove();location.hash='break'">Take a break</button><button class=btn onclick="this.parentNode.remove()">Keep going</button>`;document.body.appendChild(el)}
  function paintChip(){const c=document.getElementById('gxchip');if(c)c.innerHTML=`<span class=lv>Lv ${level()}</span><span>🔥 ${streak()}</span>`}
  function setCalm(v){S.calm=v;save();document.documentElement.classList.toggle('calm',v)}
  function setGoal(n){S.goal=n;save();route()}
  return {award,level,lvlPct,todayN,streak,paintChip,setCalm,setGoal,get S(){return S},resetActive(){active=Date.now();breakShown=false},nudge(){if(!breakShown){breakShown=true;breakNudge()}},combo:()=>combo}})();

/* ---------- Smart "up next" ---------- */
function missedIds(pool){return pool.filter(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]).map(q=>q.id)}
function upNext(){const out=[];const qb=QB.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});const miss=missedIds(qb);
  if(miss.length)out.push({ic:'↺',col:'#DB2777',t:`Redo ${miss.length} missed`,s:'Quiz bank questions you got wrong',go:"sprintStart(10,'missed')"});
  const nt=topics().find(t=>!reviewed.has(t.id));if(nt)out.push({ic:'📖',col:'#2563EB',t:`Read ${label(nt)}`,s:nt.title,go:`location.hash='topic-${nt.id}'`});
  if(typeof NGN!=='undefined'){const dn=ngnDone();const nc=NGN.find(c=>{const t=TOPIC(c.tp);return t&&inFilter(t)&&dn[c.id]==null});if(nc)out.push({ic:'♥',col:'#0D9488',t:'Next NGN case',s:nc.title,go:`NGS=null;location.hash='case-${nc.id}'`})}
  const unseen=qb.filter(q=>!QRES[q.id]).length;if(out.length<3&&unseen)out.push({ic:'?',col:'#7C3AED',t:`${unseen} unseen questions`,s:'Fresh quiz bank items',go:"sprintStart(10,'unseen')"});
  return out.slice(0,3)}

/* ---------- Focus sprint ---------- */
let SP=null;
function sprintStart(min,mode){const qb=QB.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});
  const miss=shuffle(qb.filter(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]));const uns=shuffle(qb.filter(q=>!QRES[q.id]));const rest=shuffle(qb.filter(q=>QRES[q.id]&&QRES[q.id][0]>=QRES[q.id][1]));
  const list=mode==='missed'?miss:mode==='unseen'?uns:[...miss,...uns,...rest];
  SP={min,end:Date.now()+min*60e3,list:list.map(q=>q.id),i:0,s:0,m:0,n:0,best:0,streak:0,timer:null};Gx.resetActive();
  if(location.hash==='#sprint')route();else location.hash='sprint'}
VIEWS.sprint=()=>SP?`<div class=sp-top><div class=sp-meta><span class=pill>Focus sprint · ${SP.min} min</span><b id=sptime></b><span id=spcombo class=sp-combo></span></div><div class=sp-bar><i id=spbar></i></div></div><div id=spq></div>`:VIEWS.home();
VIEWS.sprint.after=()=>{if(!SP)return;clearInterval(SP.timer);SP.timer=setInterval(spTick,500);spTick();spNext()};
function spTick(){if(!SP)return;const left=Math.max(0,SP.end-Date.now());const el=$('#sptime');if(!el){clearInterval(SP.timer);return}
  el.textContent=`${Math.floor(left/60e3)}:${String(Math.floor(left/1e3)%60).padStart(2,'0')}`;$('#spbar').style.width=(100-left/(SP.min*600))+'%';if(left<=0&&!SP.over){SP.over=true}}
function spNext(){const host=$('#spq');if(!host)return;if(SP.over||SP.i>=SP.list.length)return spEnd(host);
  const q=QB.find(x=>x.id===SP.list[SP.i]);host.innerHTML='';const h=document.createElement('div');host.appendChild(h);
  renderQ(q,h,{counter:`Sprint · #${SP.i+1}`,onDone:(s,m)=>{SP.s+=s;SP.m+=m;SP.n++;SP.streak=s>=m?SP.streak+1:0;SP.best=Math.max(SP.best,SP.streak);
    const c=$('#spcombo');if(c)c.textContent=SP.streak>=2?`🔥 ${SP.streak} streak`:'';
    const b=document.createElement('div');b.className='pager';b.innerHTML=`<span class=small>${SP.over?'Time\'s up — finish this one.':''}</span><button class="btn primary">${SP.over?'See results':'Next →'}</button>`;
    b.querySelector('button').onclick=()=>{SP.i++;spNext();$('#main').scrollTop=0};h.appendChild(b)}})}
function spEnd(host){clearInterval(SP.timer);const p=SP.m?Math.round(100*SP.s/SP.m):0;
  host.innerHTML=`<div class="card sp-end"><div class=sp-trophy>${p>=80?'🏆':p>=60?'⭐':'💪'}</div><h2>${SP.n} answered · ${p}%</h2><p>Longest streak: <b>${SP.best}</b> · Level ${Gx.level()} · 🔥 ${Gx.streak()}-day streak</p>
  <div class=qbtns><button class="btn primary" onclick="location.hash='break'">Take a 5-min break</button><button class=btn onclick="sprintStart(${SP.min},'all')">Another sprint</button><button class=btn onclick="location.hash='home'">Home</button></div></div>`;SP=null}

/* ---------- Break ---------- */
VIEWS.break=()=>`<div class=brk><div class=brk-orb><span id=brkt>5:00</span></div><h2>Break time</h2><p>Stand up, drink water, look at something far away. Breathe in as the circle grows, out as it shrinks.</p><button class=btn onclick="location.hash='home'">I'm back</button></div>`;
VIEWS.break.after=()=>{const end=Date.now()+300e3;const t=setInterval(()=>{const el=$('#brkt');if(!el){clearInterval(t);return}const l=Math.max(0,end-Date.now());el.textContent=`${Math.floor(l/60e3)}:${String(Math.floor(l/1e3)%60).padStart(2,'0')}`;if(!l){clearInterval(t);el.textContent='Ready'}},500);Gx.resetActive()};

/* ---------- Rapid fire (90 s) ---------- */
let RFS=null;
VIEWS.rapid=()=>{const best=store.get('rfbest',0);return `<div class=sec-h><h2>Rapid fire · 90 seconds</h2><p>Must-know numbers and pairs. Tap fast; wrong answers cost 2 seconds. Best: <b>${best}</b></p></div><div id=rfhost><button class="btn primary big" onclick="rfStart()">Start</button></div>`};
function rfPool(){return RF.filter(r=>filter==='all'||r[3]===filter)}
function rfStart(){RFS={end:Date.now()+90e3,score:0,miss:[],order:shuffle(rfPool().map((_,i)=>i)),i:0};rfShow();RFS.t=setInterval(rfTick,200)}
function rfTick(){const el=$('#rftime');if(!el||!RFS){clearInterval(RFS&&RFS.t);return}const l=RFS.end-Date.now();if(l<=0)return rfEnd();el.textContent=Math.ceil(l/1e3)+'s';$('#rfbar').style.width=(l/900)+'%'}
function rfShow(){const pool=rfPool();if(RFS.i>=RFS.order.length){RFS.order=shuffle(pool.map((_,i)=>i));RFS.i=0}
  const r=pool[RFS.order[RFS.i]];const opts=shuffle([r[1],...r[2]]);
  $('#rfhost').innerHTML=`<div class=rf-top><b id=rftime>90s</b><span class=rf-score>${RFS.score}</span></div><div class=sp-bar><i id=rfbar style="width:100%"></i></div>
  <div class="card rf-card"><span class="pill c${r[3]}">Ch ${r[3]}</span><h3>${esc(r[0])}</h3><div class=rf-opts>${opts.map(o=>`<button class=rf-o data-ok="${o===r[1]?1:0}">${esc(o)}</button>`).join('')}</div></div>`;
  document.querySelectorAll('.rf-o').forEach(b=>b.onclick=()=>{const ok=b.dataset.ok==='1';b.classList.add(ok?'ok':'no');
    if(ok)RFS.score++;else{RFS.end-=2000;RFS.miss.push(r)}setTimeout(()=>{RFS.i++;if(RFS)rfShow()},ok?160:650)});rfTick()}
function rfEnd(){clearInterval(RFS.t);const best=store.get('rfbest',0);const nb=RFS.score>best;if(nb)store.set('rfbest',RFS.score);
  $('#rfhost').innerHTML=`<div class="card sp-end"><div class=sp-trophy>${nb?'🏆':'⚡'}</div><h2>${RFS.score} correct${nb?' · new best!':''}</h2>
  ${RFS.miss.length?`<div class=tablewrap><table class=t><tr><th>Missed</th><th>Answer</th><th>Source</th></tr>${RFS.miss.map(m=>`<tr><td>${esc(m[0])}</td><td><b>${esc(m[1])}</b></td><td>Ch ${m[3]} ${esc(m[4])}</td></tr>`).join('')}</table></div>`:'<p>No misses.</p>'}
  <div class=qbtns><button class="btn primary" onclick="rfStart()">Again</button><button class=btn onclick="location.hash='home'">Home</button></div></div>`;RFS=null}

/* ---------- Flip cards: know-cold lines ---------- */
let FC=null;
VIEWS.flip=()=>`<div class=sec-h><h2>Flip cards</h2><p>Topic on the front, the know-cold line on the back. Mark each one; "Again" cards come back.</p></div><div id=fchost></div>`;
VIEWS.flip.after=()=>{const ts=shuffle(topics().slice());FC={q:ts.map(t=>t.id),got:0};fcShow()};
function fcShow(){const h=$('#fchost');if(!h)return;if(!FC.q.length){h.innerHTML=`<div class="card sp-end"><div class=sp-trophy>🧠</div><h2>Deck cleared</h2><div class=qbtns><button class="btn primary" onclick="route()">Shuffle again</button><button class=btn onclick="location.hash='home'">Home</button></div></div>`;return}
  const t=TOPIC(FC.q[0]);h.innerHTML=`<div class=fc-count>${FC.q.length} left · ${FC.got} known</div><button class="fc-card ch${t.ch}" id=fccard onclick="this.classList.toggle('flip')"><span class=fc-f><span class="pill ${CH[t.ch].cls}">${CH[t.ch].short} · ${label(t)}</span><b>${esc(t.title)}</b><small>Tap to flip</small></span><span class=fc-b><span>${esc(t.kc)}</span></span></button>
  <div class=fc-btns><button class=btn onclick="fcMark(0)">Again</button><button class="btn primary" onclick="fcMark(1)">Got it</button></div>`}
function fcMark(ok){const id=FC.q.shift();if(ok)FC.got++;else FC.q.splice(Math.min(3,FC.q.length),0,id);fcShow()}

/* ---------- Home quick-play tabs ---------- */
function qpTab(k){store.set('qptab',k);document.querySelectorAll('.qp-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===k));
  document.querySelectorAll('.qp-pane').forEach(p=>p.hidden=p.dataset.k!==k);if(k==='pm'&&typeof pmShow==='function'&&!$('#pmq'))pmShow()}
const WAYS=[['guide','📖','Guide','#2563EB'],['full','≡','Full guides','#7C3AED'],['compare','⇆','Compare','#0891B2'],['quiz','?','Quiz bank','#4F46E5'],['ngn','♥','NGN cases','#DB2777'],['mock','50','Mock exam','#9333EA'],['sprint-go','⏱','Focus sprint','#EA580C'],['rapid','⚡','Rapid fire','#DC2626'],['sim','◉','Sim lab','#0E7490'],['drills','◎','Drills','#B45309'],['meds','💊','Med drills','#16A34A'],['triage','▲','Triage','#C2410C'],['prio','↑','Priorities','#7C3AED'],['cascade','⇣','Cascades','#0369A1'],['stops','⛔','Hard stops','#B91C1C'],['cue','⇄','Cue match','#0F766E'],['cram','▤','Cram sheet','#475569'],['night','☾','Night before','#4338CA'],['redo','↺','Redo missed','#BE123C'],['run','🏃','Code Run','#EA580C'],['flip','🂠','Flip cards','#0D9488']];
function waysHTML(){return WAYS.map(([k,i,l,c])=>`<button class=way style="--c:${c}" onclick="${k==='sprint-go'?'sprintStart(10,\'all\')':`location.hash='${k}'`}"><i>${i}</i><span>${l}</span></button>`).join('')}
