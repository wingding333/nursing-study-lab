/* ---------- Break-time experience (backlog #1, Lia 12/2) ----------
 #break view: warm "you locked in" praise from real stats, a breathing guide in three modes
 (circle 4-4-6, box 4-4-4-4, mandala bloom 4-6) plus "Alternate" (cycles per break), a rotating
 verified quote, and a break timer.
 Keys: n316e4:breakMode (circle|box|mandala|alternate, default alternate), n316e4:breakMin (default 5),
       n316e4:breakN (alternate counter), n316e4:breakQ (last quote index).
 Calm mode / prefers-reduced-motion: visuals stay still; the phase text cues still advance.
 Audio hook (Lia's plugin): window.LabAudio.onBreakStart(mode) / onPhase(phase) / onBreakEnd().
 Quotes: public-domain texts only, checked against the primary text (Long 1862 Marcus Aurelius + Epictetus,
 Gummere 1917 Seneca, James 1890, Thoreau 1854, Emerson 1841, Franklin 1748, Osler 1913). */
const BRK_QUOTES=[
 {q:'My experience is what I agree to attend to.',a:'William James',s:'The Principles of Psychology (1890)'},
 {q:'The faculty of voluntarily bringing back a wandering attention, over and over again, is the very root of judgment, character, and will.',a:'William James',s:'The Principles of Psychology (1890)'},
 {q:'Hold every hour in your grasp. Lay hold of today’s task, and you will not need to depend so much upon tomorrow’s.',a:'Seneca',s:'Letters to Lucilius, 1 (tr. Gummere)'},
 {q:'While we are postponing, life speeds by.',a:'Seneca',s:'Letters to Lucilius, 1 (tr. Gummere)'},
 {q:'Everywhere means nowhere.',a:'Seneca',s:'Letters to Lucilius, 2 (tr. Gummere)'},
 {q:'The primary indication, to my thinking, of a well-ordered mind is a man’s ability to remain in one place and linger in his own company.',a:'Seneca',s:'Letters to Lucilius, 2 (tr. Gummere)'},
 {q:'Men are disturbed not by the things which happen, but by the opinions about the things.',a:'Epictetus',s:'Enchiridion, 5 (tr. Long)'},
 {q:'Nothing great is produced suddenly, since not even the grape or the fig is.',a:'Epictetus',s:'Discourses, I.15 (tr. Long)'},
 {q:'Nowhere either with more quiet or more freedom from trouble does a man retire than into his own soul.',a:'Marcus Aurelius',s:'Meditations, IV (tr. Long)'},
 {q:'Look within. Within is the fountain of good, and it will ever bubble up, if thou wilt ever dig.',a:'Marcus Aurelius',s:'Meditations, VII (tr. Long)'},
 {q:'Confine thyself to the present.',a:'Marcus Aurelius',s:'Meditations, VII (tr. Long)'},
 {q:'Very little indeed is necessary for living a happy life.',a:'Marcus Aurelius',s:'Meditations, VII (tr. Long)'},
 {q:'Every moment think steadily as a Roman and a man to do what thou hast in hand with perfect and simple dignity.',a:'Marcus Aurelius',s:'Meditations, II (tr. Long)'},
 {q:'Our life is frittered away by detail. … Simplify, simplify.',a:'Henry David Thoreau',s:'Walden (1854)'},
 {q:'I went to the woods because I wished to live deliberately.',a:'Henry David Thoreau',s:'Walden (1854)'},
 {q:'Trust thyself: every heart vibrates to that iron string.',a:'Ralph Waldo Emerson',s:'Self-Reliance (1841)'},
 {q:'Lost Time is never found again.',a:'Benjamin Franklin',s:'Poor Richard Improved (1748)'},
 {q:'The load of to-morrow, added to that of yesterday, carried to-day makes the strongest falter.',a:'William Osler',s:'A Way of Life (1913)'},
 {q:'The quiet life in day-tight compartments will help you to bear your own and others’ burdens with a light heart.',a:'William Osler',s:'A Way of Life (1913)'}];

const BRK_PAT={
 circle:{label:'4 in · 4 hold · 6 out',ph:[['in','Breathe in',4],['hold','Hold',4],['out','Breathe out',6]]},
 box:{label:'Box breathing · 4 · 4 · 4 · 4',ph:[['in','Breathe in',4],['hold','Hold',4],['out','Breathe out',4],['hold2','Hold',4]]},
 mandala:{label:'Breathe with the bloom · 4 in · 6 out',ph:[['in','Breathe in',4],['out','Breathe out',6]]}};
const BRK_MODES=[['circle','Circle'],['box','Box'],['mandala','Mandala'],['alternate','Alternate']];

/* Focus-time accumulator for the praise line (mod_nav's STUDY_MS resets at each 25-min nudge, so it can't be used). */
let BRK_FOCUS=0,BRK_FT=Date.now(),BRK_PREV='home',BRK=null;
setInterval(()=>{const now=Date.now(),dt=now-BRK_FT;BRK_FT=now;const v=(location.hash.slice(1)||'home').split('-')[0];
  if(v!=='break'&&v!=='home'&&document.visibilityState==='visible'&&dt<60e3)BRK_FOCUS+=dt},5e3);
if(typeof window!=='undefined')window.addEventListener('hashchange',e=>{try{const o=new URL(e.oldURL).hash.slice(1);if(o&&o.split('-')[0]!=='break')BRK_PREV=o}catch(_){}});

function brkStill(){return document.documentElement.classList.contains('calm')||(typeof Gx!=='undefined'&&Gx.S.calm)||matchMedia('(prefers-reduced-motion: reduce)').matches}
function brkAudio(fn,...a){try{const L=window.LabAudio;if(L&&typeof L[fn]==='function')L[fn](...a)}catch(e){}}
function brkFocusMin(){return Math.round(BRK_FOCUS/60e3)}

/* ---------- visuals (SVG, viewBox -150 -150 300 300) ---------- */
const BRK_DEFS=`<defs><radialGradient id=bkg1 cx=50% cy=42% r=60%><stop offset=0 stop-color=#E0F2FE /><stop offset=.45 stop-color=#818CF8 /><stop offset=1 stop-color=#7C3AED /></radialGradient>
<radialGradient id=bkg2 cx=50% cy=50% r=50%><stop offset=0 stop-color=#22D3EE stop-opacity=.55 /><stop offset=1 stop-color=#22D3EE stop-opacity=0 /></radialGradient>
<linearGradient id=bkg3 x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color=#6366F1 /><stop offset=.5 stop-color=#A855F7 /><stop offset=1 stop-color=#22D3EE /></linearGradient>
<filter id=bkblur x=-50% y=-50% width=200% height=200%><feGaussianBlur stdDeviation=10 /></filter></defs>`;
function brkSvgCircle(){return `<svg viewBox="-150 -150 300 300" class=bk-svg aria-hidden=true>${BRK_DEFS}
 <circle r=146 fill=url(#bkg2) class=bk-halo />
 <circle r=132 fill=none stroke=var(--line-strong) stroke-width=1.5 stroke-dasharray="2 7" />
 <circle r=140 fill=none stroke=url(#bkg3) stroke-width=4 stroke-linecap=round pathLength=100 stroke-dasharray="0 100" transform=rotate(-90) class=bk-prog />
 <g class=bk-orb><circle r=104 fill=#A78BFA opacity=.22 class=bk-l3 /><circle r=92 fill=#818CF8 opacity=.30 class=bk-l2 /><circle r=80 fill=url(#bkg1) class=bk-core />
  <ellipse cx=-26 cy=-34 rx=26 ry=14 fill=#fff opacity=.35 transform=rotate(-30) filter=url(#bkblur) /></g></svg>`}
function brkSvgBox(){const s=100,lab=[['Breathe in',0,-s-28],['Hold',s+30,0,90],['Breathe out',0,s+30],['Hold',-s-30,0,-90]];
 return `<svg viewBox="-150 -150 300 300" class=bk-svg aria-hidden=true>${BRK_DEFS}
 <rect x=-${s} y=-${s} width=${2*s} height=${2*s} rx=26 fill=url(#bkg2) opacity=.55 class=bk-boxfill />
 <rect x=-${s} y=-${s} width=${2*s} height=${2*s} rx=26 fill=none stroke=var(--line-strong) stroke-width=6 />
 <rect x=-${s} y=-${s} width=${2*s} height=${2*s} rx=26 fill=none stroke=url(#bkg3) stroke-width=6 stroke-linecap=round pathLength=100 stroke-dasharray="0 100" class=bk-trail />
 ${lab.map((l,i)=>`<text class="bk-side bk-s${i}" x=${l[1]} y=${l[2]} ${l[3]?`transform="rotate(${l[3]} ${l[1]} ${l[2]})"`:''} text-anchor=middle dominant-baseline=middle>${l[0]}</text>`).join('')}
 <circle r=22 fill=#22D3EE opacity=.35 filter=url(#bkblur) class=bk-dotglow cx=-${s} cy=-${s} />
 <circle r=11 fill=#fff stroke=url(#bkg3) stroke-width=5 class=bk-dot cx=-${s} cy=-${s} /></svg>`}
function brkSvgMandala(seed){let x=seed||1;const rnd=()=>(x=(x*16807)%2147483647)/2147483647;
 const pal=['#6366F1','#8B5CF6','#22D3EE','#F472B6','#A5B4FC','#2DD4BF','#C084FC'];const L=[];
 const layers=[[24,128,10,'#A5B4FC'],[16,112,18],[12,92,22],[10,70,20],[8,50,16],[6,30,12]];
 layers.forEach(([n,r,w,c0],li)=>{const c=c0||pal[Math.floor(rnd()*pal.length)],c2=pal[Math.floor(rnd()*pal.length)];const sh=rnd();let g='';
  for(let i=0;i<n;i++){const a=360/n*i;
   if(sh<.45)g+=`<path d="M0 ${-r*.42} Q ${w} ${-r*.72} 0 ${-r} Q ${-w} ${-r*.72} 0 ${-r*.42}Z" fill=${c} fill-opacity=.55 stroke=${c2} stroke-opacity=.7 stroke-width=1.2 transform=rotate(${a}) />`;
   else if(sh<.8)g+=`<ellipse cx=0 cy=${-r*.7} rx=${w*.55} ry=${r*.3} fill=${c} fill-opacity=.45 stroke=${c2} stroke-opacity=.6 stroke-width=1 transform=rotate(${a}) />`;
   else g+=`<circle cx=0 cy=${-r*.86} r=${w*.38} fill=${c} fill-opacity=.7 transform=rotate(${a}) />`}
  g+=`<circle r=${r} fill=none stroke=${c2} stroke-opacity=.35 stroke-width=1 stroke-dasharray="${1+rnd()*3} ${3+rnd()*6}" />`;
  L.push(`<g class=bk-ml data-d=${li%2?-1:1} data-v=${(3+li*2.2).toFixed(1)}>${g}</g>`)});
 return `<svg viewBox="-150 -150 300 300" class=bk-svg aria-hidden=true>${BRK_DEFS}<circle r=146 fill=url(#bkg2) class=bk-halo />
 <g class=bk-mand>${L.join('')}<circle r=14 fill=url(#bkg1) /><circle r=5 fill=#fff opacity=.8 /></g></svg>`}

/* ---------- view ---------- */
function brkPickMode(){const m=store.get('breakMode','alternate');if(m!=='alternate')return m;
  const n=store.get('breakN',0);store.set('breakN',n+1);return ['circle','box','mandala'][n%3]}
function brkQuote(step){const n=BRK_QUOTES.length;let i=store.get('breakQ',-1);
  if(step)i=(i+1)%n;else{let j;do{j=Math.floor(Math.random()*n)}while(n>1&&j===i);i=j}
  store.set('breakQ',i);return BRK_QUOTES[i]}
function brkQuoteHTML(q){return `<blockquote>${esc(q.q)}</blockquote><figcaption><b>${esc(q.a)}</b><cite>${esc(q.s)}</cite></figcaption>`}
function brkPraise(){const m=brkFocusMin(),n=typeof Gx!=='undefined'?Gx.todayN():0;
  if(m>=25)return [`You locked in for ${m} minutes.`,'That is a full focus block. Rest now so it sticks.'];
  if(m>=10)return [`${m} focused minutes. Nicely done.`,'Step away for a few minutes and come back sharper.'];
  if(m>=1)return [`${m} minute${m>1?'s':''} of focus. Every rep counts.`,'A short reset keeps your attention fresh.'];
  if(n)return [`${n} question${n>1?'s':''} today. You earned a reset.`,'Step away for a few minutes and come back sharper.'];
  return ['A calm reset before you dive in.','Settle your breathing; your next block will start clearer.']}
function brkStats(){if(typeof Gx==='undefined')return '';const m=brkFocusMin(),xp=Gx.xpToday?Gx.xpToday():0,n=Gx.todayN(),st=Gx.streak();
  const pill=(i,h)=>`<span class=bk-stat><i aria-hidden=true>${i}</i>${h}</span>`,o=[];
  if(m)o.push(pill('⏱',`<b>${m}</b> min focused`));if(xp)o.push(pill('⚡',`<b>+${xp}</b> XP today`));
  if(n)o.push(pill('✓',`<b>${n}</b> ${n===1?'question':'questions'} today`));if(st)o.push(pill('🔥',`<b>${st}</b> day streak`));
  o.push(pill('★',`Level <b>${Gx.level()}</b>`));return o.join('')}

VIEWS.break=()=>{const [h,sub]=brkPraise();const q=brkQuote();const mode=store.get('breakMode','alternate');const len=store.get('breakMin',5);
 return `<div class=brk2 id=brk2>
 <section class=bk-hero><div class=bk-aura aria-hidden=true><i></i><i></i><i></i></div>
  <p class=bk-kick>Break earned</p><h2>${esc(h)}</h2><p class=bk-sub>${esc(sub)}</p><div class=bk-stats>${brkStats()}</div></section>
 <section class=bk-grid>
  <div class=bk-stage id=bkstage data-ph=in>
   <div class="chips bk-modes" role=group aria-label="Breathing guide">${BRK_MODES.map(([k,l])=>`<button class=chip data-m=${k} aria-pressed=${k===mode}>${l}</button>`).join('')}</div>
   <div class=bk-vis id=brkvis></div>
   <div class=bk-cue aria-live=polite><b id=brkph>Breathe in</b><span id=brkcount>4</span></div>
   <p class=bk-pat id=brkpat></p>
  </div>
  <aside class=bk-side>
   <div class=bk-timer><div class=bk-ring><svg viewBox="0 0 100 100" aria-hidden=true><circle cx=50 cy=50 r=44 class=bk-rt /><circle cx=50 cy=50 r=44 class=bk-rp id=brkring pathLength=100 stroke-dasharray="100 100" transform="rotate(-90 50 50)" /></svg>
     <span id=brkt>${len}:00</span></div>
    <div class=bk-tctl><span class=bk-tl id=brktl>left in your break</span><div class="chips bk-len" role=group aria-label="Break length">${[3,5,10].map(m=>`<button class=chip data-len=${m} aria-pressed=${m===len}>${m} min</button>`).join('')}</div>
     <button class="btn bk-plus" id=brkplus>+1 min</button></div></div>
   <figure class=bk-quote id=brkq>${brkQuoteHTML(q)}</figure><button class=bk-qnext id=brkqn aria-label="Another quote">Another quote ↻</button>
   <ul class=bk-tips><li><i aria-hidden=true>🧍</i>Stand up and stretch</li><li><i aria-hidden=true>💧</i>Sip some water</li><li><i aria-hidden=true>👀</i>Look 20 ft away for 20 s</li></ul>
   <button class="btn primary bk-back" id=brkback>I’m back</button>
  </aside></section></div>`};

VIEWS.break.after=()=>{if(typeof Gx!=='undefined')Gx.resetActive();
 if(BRK&&BRK.stop)BRK.stop();
 const st={mode:brkPickMode(),t0:performance.now(),ph:-1,raf:0,iv:0,tiv:0,ended:false,seed:1+Math.floor(Math.random()*2e9),
  end:Date.now()+store.get('breakMin',5)*60e3,total:store.get('breakMin',5)*60e3,focus:BRK_FOCUS};
 BRK=st;BRK_FOCUS=0;
 const root=$('#brk2');const vis=$('#brkvis');
 function endHook(){if(!st.ended){st.ended=true;brkAudio('onBreakEnd')}}
 function mount(mode){st.mode=mode;st.t0=performance.now();st.ph=-1;
  vis.innerHTML=mode==='box'?brkSvgBox():mode==='mandala'?brkSvgMandala(st.seed):brkSvgCircle();vis.dataset.mode=mode;root.dataset.mode=mode;
  $('#brkpat').textContent=BRK_PAT[mode].label;st.els={orb:vis.querySelector('.bk-orb'),l2:vis.querySelector('.bk-l2'),l3:vis.querySelector('.bk-l3'),prog:vis.querySelector('.bk-prog'),
   dot:vis.querySelector('.bk-dot'),glow:vis.querySelector('.bk-dotglow'),trail:vis.querySelector('.bk-trail'),halo:vis.querySelector('.bk-halo'),
   mand:vis.querySelector('.bk-mand'),ml:[...vis.querySelectorAll('.bk-ml')]};
  frame(performance.now(),brkStill())}
 const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
 function frame(now,still){const P=BRK_PAT[st.mode].ph,cyc=P.reduce((a,x)=>a+x[2],0);let e=((now-st.t0)/1e3)%cyc,i=0;
  while(e>=P[i][2]){e-=P[i][2];i++}const [k,label,dur]=P[i],p=e/dur;
  if(i!==st.ph){st.ph=i;$('#brkph').textContent=label;$('#bkstage').dataset.ph=k;brkAudio('onPhase',k);
   vis.querySelectorAll('.bk-side').forEach((t,j)=>t.classList.toggle('on',j===i))}
  const c=$('#brkcount');const n=String(Math.max(1,Math.ceil(dur-e)));if(c.textContent!==n)c.textContent=n;
  const E=st.els;let s;/* breath level 0..1 */
  const lvl=k==='in'?ease(p):k==='out'?1-ease(p):k==='hold'?1:0;
  if(still){s=.86;
   if(E.orb)E.orb.setAttribute('transform','scale(.86)');if(E.prog)E.prog.setAttribute('stroke-dasharray','100 0');
   if(E.trail)E.trail.setAttribute('stroke-dasharray','100 0');if(E.mand)E.mand.setAttribute('transform','scale(.95)');return}
  if(E.orb){s=.62+.38*lvl;E.orb.setAttribute('transform',`scale(${s.toFixed(4)})`);
   E.l2.setAttribute('transform',`scale(${(1+.05*Math.sin(now/700)).toFixed(4)})`);E.l3.setAttribute('transform',`scale(${(1+.07*Math.sin(now/900+1)).toFixed(4)})`);
   E.prog.setAttribute('stroke-dasharray',`${(p*100).toFixed(2)} 100`);E.halo.setAttribute('opacity',(.35+.65*lvl).toFixed(3))}
  if(E.dot){/* perimeter: top L->R (in), right T->B (hold), bottom R->L (out), left B->T (hold2) */
   const S=100,q=(i+p)/4,side=i,t=p;let x,y;
   if(side===0){x=-S+2*S*t;y=-S}else if(side===1){x=S;y=-S+2*S*t}else if(side===2){x=S-2*S*t;y=S}else{x=-S;y=S-2*S*t}
   E.dot.setAttribute('cx',x.toFixed(2));E.dot.setAttribute('cy',y.toFixed(2));E.glow.setAttribute('cx',x.toFixed(2));E.glow.setAttribute('cy',y.toFixed(2));
   E.trail.setAttribute('stroke-dasharray',`${(q*100).toFixed(2)} 100`)}
  if(E.mand){s=.8+.2*lvl;E.mand.setAttribute('transform',`scale(${s.toFixed(4)})`);E.halo.setAttribute('opacity',(.3+.7*lvl).toFixed(3));
   const T=now/1e3;E.ml.forEach(g=>g.setAttribute('transform',`rotate(${(T*g.dataset.v*g.dataset.d).toFixed(2)})`))}}
 function loop(now){if(!document.body.contains(vis)){stop();return}
  if(brkStill()){if(!st.iv){st.iv=setInterval(()=>{if(!document.body.contains(vis)){stop();return}frame(performance.now(),true)},250)}frame(now,true);st.raf=0;return}
  frame(now,false);st.raf=requestAnimationFrame(loop)}
 function stop(){cancelAnimationFrame(st.raf);clearInterval(st.iv);clearInterval(st.tiv);st.raf=st.iv=0;endHook()}
 st.stop=stop;
 function tick(){const el=$('#brkt');if(!el){stop();return}const l=Math.max(0,st.end-Date.now());
  el.textContent=l?`${Math.floor(l/60e3)}:${String(Math.floor(l/1e3)%60).padStart(2,'0')}`:'Ready';
  $('#brkring').setAttribute('stroke-dasharray',`${(100*l/st.total).toFixed(2)} 100`);
  if(!l&&!root.classList.contains('done')){el.textContent='Ready';root.classList.add('done');$('#brktl').textContent='Break complete. You’re ready.';
   $('#brkback').textContent='Back to studying';endHook()}}
 function restartTimer(min){st.total=min*60e3;st.end=Date.now()+st.total;root.classList.remove('done');$('#brktl').textContent='left in your break';$('#brkback').textContent='I’m back';
  if(st.ended){st.ended=false;brkAudio('onBreakStart',st.mode)}tick()}
 root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;store.set('breakMode',m);
  root.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  mount(m==='alternate'?['circle','box','mandala'][(['circle','box','mandala'].indexOf(st.mode)+1)%3]:m)});
 root.querySelectorAll('[data-len]').forEach(b=>b.onclick=()=>{const m=+b.dataset.len;store.set('breakMin',m);
  root.querySelectorAll('[data-len]').forEach(x=>x.setAttribute('aria-pressed',x===b));restartTimer(m)});
 $('#brkplus').onclick=()=>{if(root.classList.contains('done'))restartTimer(1);else{st.end+=60e3;st.total+=60e3;tick()}};
 $('#brkqn').onclick=()=>{const f=$('#brkq');f.innerHTML=brkQuoteHTML(brkQuote(1));f.classList.remove('in');void f.offsetWidth;f.classList.add('in')};
 $('#brkback').onclick=()=>{stop();location.hash=BRK_PREV&&BRK_PREV!=='break'?BRK_PREV:'home'};
 mount(st.mode);brkAudio('onBreakStart',st.mode);
 st.tiv=setInterval(tick,500);tick();st.raf=requestAnimationFrame(loop)};

/* ---------- 25-min nudge (called by Gx.breakNudge) ---------- */
function breakNudgeUI(){document.querySelectorAll('.breaknudge').forEach(x=>x.remove());
 const m=Math.max(brkFocusMin(),25),len=store.get('breakMin',5);const el=document.createElement('div');el.className='breaknudge bn2';el.setAttribute('role','status');
 el.innerHTML=`<div class=bn2-orb aria-hidden=true><i></i></div><div class=bn2-txt><b>${m} minutes locked in. Nice work.</b><span>A ${len}-minute break now helps it stick.</span></div>
 <div class=bn2-btns><button class="btn primary" data-go>Take a break</button><button class=btn data-x>Keep going</button></div>`;
 el.querySelector('[data-go]').onclick=()=>{el.remove();location.hash='break'};el.querySelector('[data-x]').onclick=()=>el.remove();
 document.body.appendChild(el)}
