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
  $('#al-top').innerHTML=`<a href="#topic-${t.id}">${chTag(t)} ${label(t)} · ${esc(t.title)}</a>`;e.textContent=t.kc;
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
  h.innerHTML=`<div class=swhead><span class="pill ${CH[t.ch].cls}">Landed on ${chTag(t)} ${label(t)}</span><b>${esc(t.title)}</b><span class=pill>Question ${k+1} of ${qs.length}</span></div><div id=swqq></div>`;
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

/* ---------- "More ways to study": glass squircle app-icon tiles + opaque bubble-field footer ----------
   Markup (focus.js waysHTML) is unchanged; this swaps emoji glyphs for crisp SVG and adds a decorative field behind the grid.
   Styling: css_extras.css (.b-ways, .wy-*). Motion is CSS-only and is off under calm mode / prefers-reduced-motion. */
const WAY_SVG={
 guide:'<path d="M2 5.5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1V19c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z"/><path d="M12 6.5V20"/>',
 full:'<path d="M4 6h16M4 12h16M4 18h10"/>',
 compare:'<rect x="3" y="4" width="7.5" height="16" rx="2"/><rect x="13.5" y="4" width="7.5" height="16" rx="2"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.6a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8M12 17h.01"/>',
 ngn:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M8 12.2h2l1.2-2.4 1.8 4.6 1.2-2.2H16"/>',
 mock:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 14l2 2 4-4"/>',
 'sprint-go':'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 3h5"/>',
 rapid:'<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
 sim:'<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
 drills:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
 meds:'<path d="M10.5 20.5a4.95 4.95 0 0 1-7-7l10-10a4.95 4.95 0 0 1 7 7z"/><path d="M8.5 8.5l7 7"/>',
 triage:'<path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.4h.01"/>',
 prio:'<path d="M12 20V5M6 11l6-6 6 6"/>',
 cascade:'<path d="M4 5h5v7h5v7h6"/><path d="M17.5 16.5 20 19l-2.5 2.5"/>',
 stops:'<path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z"/><path d="M8 12h8"/>',
 cue:'<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',
 cram:'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/>',
 night:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
 redo:'<path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5"/><path d="M4 4v4.5h4.5"/>',
 run:'<circle cx="14.5" cy="4.5" r="1.8"/><path d="M13 8.5l-3 3.8 3.2 2.7-1.2 5.5M10 12.3l-3.2 1M13 8.5l3 2.8 3.2-.6M13.2 15l3.3 2.2.7 3"/>',
 flip:'<rect x="6" y="6" width="13" height="15" rx="2.5"/><path d="M4 17V5.5A2.5 2.5 0 0 1 6.5 3H15"/>'};
function wayDecorate(){const box=document.querySelector('.b-ways');if(!box||box.dataset.wy)return;box.dataset.wy='1';
  box.querySelectorAll('.way').forEach(b=>{const oc=b.getAttribute('onclick')||'';const k=/sprintStart/.test(oc)?'sprint-go':((oc.match(/hash='([^']+)'/)||[])[1]||'');const i=b.querySelector('i');
    if(i&&WAY_SVG[k]){i.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${WAY_SVG[k]}</svg>`;i.setAttribute('aria-hidden','true')}});
  const f=document.createElement('div');f.className='wy-field';f.setAttribute('aria-hidden','true');
  let h='<u class=wy-orb style="--x:12%;--c:#6366F1"></u><u class=wy-orb style="--x:50%;--c:#EC4899"></u><u class=wy-orb style="--x:88%;--c:#06B6D4"></u>';
  for(let n=0;n<16;n++){const s=10+((n*37)%26),x=((n*61)%96)+2,d=9+((n*13)%9),dl=-((n*7)%d);h+=`<b style="--x:${x}%;--s:${s}px;--d:${d}s;--dl:${dl}s"></b>`}
  f.innerHTML=h;box.prepend(f)}
(()=>{const prev=VIEWS.home.after;VIEWS.home.after=function(){const r=prev&&prev.apply(this,arguments);try{wayDecorate()}catch(e){console.warn('ways',e)}return r}})();
