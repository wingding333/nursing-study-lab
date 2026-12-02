/* Home interactives: priority alert, spin wheel (SW pool), patient of the moment (PM pool). */
const SW=[],PM=[];
/* ---------- priority alert ---------- */
let ALI=0,ALT=null,ALLEFT=0,ALTOT=1,ALHELD=false,ALPAUSE=store.get('alpause',false);
function alertHTML(){return `<div class=alertbar id=alertbar onpointerenter="ALHELD=true" onpointerleave="ALHELD=false" onfocusin="ALHELD=true" onfocusout="ALHELD=false">
  <span class=al-ic>!</span><div class=al-body><div class=al-hd><b class=al-lab>Priority alert</b><span id=al-pos class=al-pos></span><small id=al-top></small></div><div id=al-txt></div><div class=al-timer><i id=al-bar></i></div></div>
  <div class=al-nav><button class=btn onclick="alertStep(-1)" aria-label="Previous alert">‹</button><button class=btn id=al-pause onclick="alertPause()" aria-label="Pause alerts">${ALPAUSE?'▶':'❚❚'}</button><button class=btn onclick="alertStep(1)" aria-label="Next alert">›</button></div></div>`}
function alertStep(d){const ts=topics();if(!ts.length)return;ALI=(ALI+d+ts.length)%ts.length;const t=ts[ALI];const e=$('#al-txt');if(!e)return;
  $('#alertbar').classList.remove('fadein');void $('#alertbar').offsetWidth;$('#alertbar').classList.add('fadein');
  $('#al-pos').textContent=`${ALI+1} of ${ts.length}`;
  $('#al-top').innerHTML=`<a href="#topic-${t.id}">Ch ${t.ch} ${label(t)} · ${esc(t.title)}</a>`;e.textContent=t.kc;
  ALTOT=20000+Math.min(15000,Math.max(0,t.kc.length-140)*60);ALLEFT=ALTOT}
function alertPause(){ALPAUSE=!ALPAUSE;store.set('alpause',ALPAUSE);const b=$('#al-pause');if(b){b.textContent=ALPAUSE?'▶':'❚❚';b.setAttribute('aria-label',ALPAUSE?'Resume alerts':'Pause alerts')}}
function alertStart(){clearInterval(ALT);ALI=Math.floor(Math.random()*Math.max(1,topics().length));alertStep(0);
  ALT=setInterval(()=>{const bar=$('#al-bar');if(!bar){clearInterval(ALT);return}const hold=ALHELD||ALPAUSE||document.visibilityState==='hidden';bar.parentNode.classList.toggle('paused',hold);if(hold)return;
    ALLEFT-=250;bar.style.width=Math.max(0,100-ALLEFT/ALTOT*100)+'%';if(ALLEFT<=0)alertStep(1)},250)}

/* ---------- spin wheel ---------- */
let SPUN=new Set(store.get('spun',[])),SWROT=0,SWCUR=null;
function swTopics(){return G.filter(t=>inFilter(t)&&SW.some(q=>q.tp===t.id))}
function wheelSVG(ts){const n=ts.length,R=140,cx=150,cy=150;if(!n)return'';
  const seg=(i)=>{const a0=2*Math.PI*i/n-Math.PI/2,a1=2*Math.PI*(i+1)/n-Math.PI/2;const x0=cx+R*Math.cos(a0),y0=cy+R*Math.sin(a0),x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1);
    const am=(a0+a1)/2,tx=cx+(R-18)*Math.cos(am),ty=cy+(R-18)*Math.sin(am);const t=ts[i];
    return `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="var(--c${t.ch})" fill-opacity="${SPUN.has(t.id)?.35:(i%2?.85:1)}" stroke="var(--surface)" stroke-width="1"/>${n<=50?`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="${n>30?8:10}" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="middle" transform="rotate(${(am*180/Math.PI+90).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">${t.bp||'+'}</text>`:''}`};
  return `<div class=wheelbox><svg class=pointer viewBox="0 0 30 24"><path d="M15 24 L3 2 H27Z" fill="var(--ink)"/></svg><svg id=wheel onclick="if(!$('#swbtn').disabled)spin()" viewBox="0 0 300 300" style="transform:rotate(${SWROT}deg)">${ts.map((t,i)=>seg(i)).join('')}<circle cx=150 cy=150 r=34 fill="var(--surface)" stroke="var(--line-strong)"/><text x=150 y=155 text-anchor=middle font-size=13 font-weight=800 fill="var(--accent)">SPIN</text></svg></div>`}
function swPick(ts){const missed=ts.filter(t=>SW.filter(q=>q.tp===t.id).some(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]));
  const unspun=ts.filter(t=>!SPUN.has(t.id));const pool=unspun.length?unspun:(missed.length?missed:ts);return pool[Math.floor(Math.random()*pool.length)]}
function spin(){const ts=swTopics();if(!ts.length)return;const t=swPick(ts),i=ts.indexOf(t),n=ts.length;
  const target=360-(360*(i+.5)/n);SWROT=SWROT-(SWROT%360)+360*5+target;const w=$('#wheel');w.style.transform=`rotate(${SWROT}deg)`;
  $('#swbtn').disabled=true;setTimeout(()=>{SPUN.add(t.id);store.set('spun',[...SPUN]);SWCUR={t,qs:SW.filter(q=>q.tp===t.id).slice(0,2),k:0};swShow();$('#swbtn').disabled=false},2700)}
function swShow(){const h=$('#swq');if(!SWCUR||!h)return;const {t,qs,k}=SWCUR;
  if(k>=qs.length){h.innerHTML=`<div class=swdone>Done with <b>${esc(t.title)}</b>. <a href="#topic-${t.id}">Review the guide</a> or spin again.</div>`;return}
  h.innerHTML=`<div class=swhead><span class="pill ${CH[t.ch].cls}">Landed on Ch ${t.ch} ${label(t)}</span><b>${esc(t.title)}</b><span class=pill>Question ${k+1} of ${qs.length}</span></div><div id=swqq></div>`;
  renderQ(qs[k],$('#swqq'),{onDone:()=>{const n=document.createElement('div');n.className='pager';n.innerHTML=`<span></span><button class="btn primary" onclick="SWCUR.k++;swShow()">${k+1<qs.length?'Next question →':'Finish'}</button>`;$('#swqq').appendChild(n)}})}
function swSection(){const ts=swTopics();if(!ts.length)return'';const left=ts.filter(t=>!SPUN.has(t.id)).length;
  return `<div class="card spin"><div class=sec-h><h2>Spin the wheel</h2><p>2 fresh questions per spin · unspun first</p></div>
  <div class=spingrid>${wheelSVG(ts)}<div class=spinside><div class=spinstat><b>${ts.length-left}/${ts.length}</b><small>topics spun</small></div><button id=swbtn class="btn primary big" onclick="spin()">Spin</button><button class=btn onclick="SPUN=new Set();store.set('spun',[]);route()">Reset wheel</button></div></div><div id=swq></div></div>`}

/* ---------- patient of the moment ---------- */
let PMSEEN=new Set(store.get('pmseen',[]));
function pmNext(){let pool=PM.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});if(!pool.length)return null;
  let fresh=pool.filter(q=>!PMSEEN.has(q.id));if(!fresh.length){PMSEEN=new Set();store.set('pmseen',[]);fresh=pool}
  return fresh[Math.floor(Math.random()*fresh.length)]}
function ecgPath(){let d='M0 40';for(let x=0;x<600;x+=100){d+=` L${x+30} 40 L${x+36} 34 L${x+42} 40 L${x+50} 40 L${x+54} 46 L${x+58} 8 L${x+62} 56 L${x+66} 40 L${x+80} 40 L${x+88} 30 L${x+96} 40 L${x+100} 40`}return d}
function monHTML(m){const al=k=>m.alarm&&m.alarm.includes(k)?' alarm':'';
  return `<div class=monitor><div class=mon-top><b>${esc(m.who)}</b><span>${esc(m.dx)}</span></div>
  <div class=mon-grid><div class="mon-ecg"><svg viewBox="0 0 300 64" preserveAspectRatio=none><path class=ecg d="${ecgPath()}"/></svg></div>
  <div class="tile hr${al('hr')}"><small>HR</small><b>${m.hr}</b></div><div class="tile bp${al('bp')}"><small>BP</small><b>${m.bp}</b></div><div class="tile sp${al('spo2')}"><small>SpO₂</small><b>${m.spo2}${typeof m.spo2==='number'?'%':''}</b></div><div class="tile rr${al('rr')}"><small>RR</small><b>${m.rr}</b></div><div class="tile tp${al('t')}"><small>Temp</small><b>${m.t}</b></div></div></div>`}
function stripHTML(m){const al=k=>m.alarm&&m.alarm.includes(k)?' al':'';
  return `<div class=bm-who><b>${esc(m.who)}</b><span>${esc(m.dx)}</span></div><div class=bm-vit><svg class=bm-ecg viewBox="0 0 300 40" preserveAspectRatio=none aria-hidden=true><path d="${ecgPath().replace(/ (\d+)/g,(x,n)=>' '+n)}" transform="scale(1 .62)"/></svg>
  <span class="v${al('hr')}"><small>HR</small>${m.hr}</span><span class="v${al('bp')}"><small>BP</small>${m.bp}</span><span class="v${al('spo2')}"><small>SpO₂</small>${m.spo2}${typeof m.spo2==='number'?'%':''}</span><span class="v${al('rr')}"><small>RR</small>${m.rr}</span><span class="v${al('t')}"><small>T</small>${m.t}</span></div>`}
function pmShow(){const h=$('#pmhost');if(!h)return;const pool=PM.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)});const q=pmNext();if(!q){h.innerHTML='<p>No patients for this filter.</p>';$('#pmstrip').innerHTML='';return}
  const seenN=pool.filter(x=>PMSEEN.has(x.id)).length+1;PMSEEN.add(q.id);store.set('pmseen',[...PMSEEN]);
  $('#pmcount').textContent=`${pool.length} patients`;$('#pmstrip').innerHTML=stripHTML(q.mon);
  h.innerHTML=`<div class="small muted bm-n">Patient ${Math.min(seenN,pool.length)} of ${pool.length} · no repeats until you've seen them all</div><div id=pmq></div><div id=pmnext class=bm-next></div>`;
  renderQ(q,$('#pmq'),{onDone:()=>{$('#pmnext').innerHTML=`<button class="btn primary" onclick="pmShow();document.querySelector('.bmon').scrollIntoView({behavior:'smooth',block:'start'})">Next patient</button>`}})}
function pmSection(){if(!PM.length)return'';return `<div class=bmon><div class=bmon-bar><span>● BEDSIDE MONITOR</span><span id=pmcount></span></div><div class=bmon-strip id=pmstrip></div><div class=bmon-scr><div class=bmon-lab>PATIENT OF THE MOMENT</div><div id=pmhost></div></div></div>`}
