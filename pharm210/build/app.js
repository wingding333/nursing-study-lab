/* Hub core: storage, filters, routing, Home / Guide / Full guides views. */
const CH={'50':{name:'Neuro · Ch 52–53',short:'Neuro',tag:'Ch 52–53',cls:'c50'},'21':{name:'Eye, Ear & Skin · Ch 59–61',short:'Eye, Ear & Skin',tag:'Ch 59–61',cls:'c21'},'51':{name:'Psych & Substance · Ch 54–58',short:'Psych & Substance',tag:'Ch 54–58',cls:'c51'}};
const CH_ORDER=['50','21','51'];
/* Lecture chapters (52-61) and the blueprint topic ids each one owns (TOPICS.md). The '50'/'21'/'51' slots above are internal keys. */
const LEC={'52':{short:'Headache',bp:[1,2,3,4],slot:'50'},'53':{short:'Seizures & muscle',bp:[38,39,40,41],slot:'50'},'54':{short:'Sleep & anxiety',bp:[36,37],slot:'51'},'55':{short:'Mood',bp:[32,33,34,35],slot:'51'},'56':{short:'Psychosis',bp:[29,30,31],slot:'51'},'57':{short:'ADHD & narcolepsy',bp:[26,27,28],slot:'51'},'58':{short:'Substance use',bp:[19,20,21,22,23,24,25],slot:'51'},'59':{short:'Eye',bp:[14,15,16,17,18],slot:'21'},'60':{short:'Ear',bp:[10,11,12,13],slot:'21'},'61':{short:'Skin',bp:[5,6,7,8,9],slot:'21'}};
const lecOf=id=>Object.keys(LEC).find(c=>LEC[c].bp.some(n=>'b'+n===id))||null;
const chTag=t=>{const l=lecOf(t.id);return l?'Ch '+l:CH[t.ch].tag};
const REGIONS={brain:'Brain: headache, seizure & psych',eye:'Eyes',ear:'Ears',skin:'Skin',muscle:'Skeletal muscle',meds:'Medications'};
const store={get(k,d){try{const v=localStorage.getItem('n210e4:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('n210e4:'+k,JSON.stringify(v))}catch(e){}}};
let reviewed=new Set(store.get('reviewed',[]));
let filter=store.get('filter','all');
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inFilter=t=>filter==='all'||t.ch===filter;
const topics=()=>G.filter(inFilter);
const label=t=>t.bp?`#${t.bp}`:'Whole chapter';
function wrapTables(html){return html.replace(/<table class=t>/g,'<div class=tablewrap><table class=t>').replace(/<\/table>/g,'</table></div>')}

function setFilter(f){filter=f;store.set('filter',f);document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.f===f));if(typeof Intr!=='undefined')Intr.paint();route()}
/* In a high-contrast mode the top-bar theme button swaps high-contrast light/dark, so it never drops her out of high contrast. */
function setTheme(){if(typeof A11Y!=='undefined'&&A11Y.get('contrast')!=='std'){A11Y.set('contrast',{hcy:'hcd',hcd:'hcl',hcl:'hcy'}[A11Y.get('contrast')]||'hcy');applyTheme();if(typeof SET!=='undefined')SET.paint();return}const cur=store.get('theme',null);const next=cur==='dark'?'light':cur==='light'?null:'dark';store.set('theme',next);applyTheme()}
function applyTheme(){const c=typeof A11Y!=='undefined'?A11Y.get('contrast'):'std';const t=c==='std'?store.get('theme',null):(c==='hcl'?'light':'dark');
  if(typeof A11Y!=='undefined')A11Y.apply();else if(t)document.documentElement.setAttribute('data-theme',t);else document.documentElement.removeAttribute('data-theme');
  $('#themebtn').textContent=c==='hcy'?'Yellow':t==='dark'?'Dark':t==='light'?'Light':'Auto'}

const VIEWS={};
function route(){const h=location.hash.slice(1)||'home';const i0=h.indexOf('-');const v=i0<0?h:h.slice(0,i0),arg=i0<0?undefined:h.slice(i0+1);
  document.querySelectorAll('nav button[data-v]').forEach(b=>b.setAttribute('aria-current',(b.dataset.v===v||(v==='mockrun'&&b.dataset.v==='mock')||(v==='case'&&b.dataset.v==='ngn')||(v==='drill'&&b.dataset.v==='drills'))?'page':'false'));
  const fn=VIEWS[v]||VIEWS.home;$('#main').innerHTML='<div class="wrap'+(fn===VIEWS.home?' wide':'')+'">'+fn(arg)+'</div>';$('#main').scrollTop=0;
  if(fn.after)fn.after(arg)}
window.addEventListener('hashchange',route);

/* ---------- HOME ---------- */
function ringSVG(done,total,color){const r=30,c=2*Math.PI*r,p=total?done/total:0;
  return `<svg viewBox="0 0 74 74" aria-hidden=true><circle cx=37 cy=37 r=${r} fill=none stroke="var(--surface3)" stroke-width=8 /><circle cx=37 cy=37 r=${r} fill=none stroke="${color}" stroke-width=8 stroke-linecap=round stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" transform="rotate(-90 37 37)" style="transition:stroke-dashoffset .6s"/><text x=37 y=42 text-anchor=middle font-size=15 font-weight=700 fill="var(--ink)">${done}/${total}</text></svg>`}
function tubesHTML(){return '<div class=bubbles aria-hidden=true><canvas class=bubcv></canvas></div>'}
function daysLeft(){const exam=new Date('2026-12-10T08:00:00-05:00');const d=Math.ceil((exam-new Date())/864e5);return d}
VIEWS.home=()=>{const dl=daysLeft();const g=Gx.S;const tn=Gx.todayN();const gp=Math.min(1,tn/g.goal);const C=2*Math.PI*44;
  const rings=CH_ORDER.map(ch=>{const ts=G.filter(t=>t.ch===ch);const done=ts.filter(t=>reviewed.has(t.id)).length;
    return `<button class="ring ch${ch}" onclick="location.hash='guide-ch${ch}'">${ringSVG(done,ts.length,`var(--c${ch})`)}<span><b>${CH[ch].name}</b><small>${done} of ${ts.length} reviewed</small></span></button>`}).join('');
  const un=upNext();
  return `<section class=mission>${tubesHTML()}
   <div class=ms-left><span class=ms-eyebrow>NURS 210 Pharm Exam 4 on Thursday, Dec 10</span>
    <h1><span class=ms-big>${dl>0?dl:0}</span> ${dl===1?'day':'days'} to go</h1>
    <p class=ms-sub>Neuro, eye, ear and skin, psych and substance use drugs</p>
    <div class=ms-cta><button class=ms-go onclick="sprintStart(10,'all')"><span>▶</span>Start a 10-min sprint</button>
     <div class=ms-alt><button onclick="sprintStart(5,'all')">5 min</button><button onclick="sprintStart(15,'all')">15 min</button><button onclick="location.hash='rapid'">⚡ 90-sec rapid fire</button><button onclick="location.hash='run'">🏃 Code Run</button></div></div></div>
   <div class=ms-right>
    <div class=ms-ring><svg viewBox="0 0 100 100"><circle cx=50 cy=50 r=44 class=trk /><circle cx=50 cy=50 r=44 class=val stroke-dasharray="${C}" stroke-dashoffset="${C*(1-gp)}"/></svg><div><b>${tn}</b><small>of ${g.goal} today</small></div></div>
    <div class=ms-stats><div class=ms-stat><i>🔥</i><b>${Gx.streak()}</b><small>day streak</small></div><div class=ms-stat><i>⭐</i><b>Lv ${Gx.level()}</b><small>${g.xp} XP</small><span class=xpbar><em style="width:${Gx.lvlPct()}%"></em></span></div></div>
    <div class=ms-goal><small>Daily goal</small>${[15,25,40].map(n=>`<button aria-pressed=${g.goal===n} onclick="Gx.setGoal(${n})">${n}</button>`).join('')}<label class=calm><input type=checkbox ${g.calm?'checked':''} onchange="Gx.setCalm(this.checked)"> Calm mode</label></div>
   </div></section>
  ${typeof alertHTML==='function'?alertHTML():''}
  <div class=bento>
   ${un.length?`<div class=b-up>${un.map((u,i)=>`<button class=un-card style="--c:${u.col};--d:${i*70}ms" onclick="${u.go}"><i>${u.ic}</i><span><b>${esc(u.t)}</b><small>${esc(u.s)}</small></span><em>→</em></button>`).join('')}</div>`:''}
   <div class=b-spin>${typeof swSection==='function'?swSection():''}${statsCard()}</div>
   <div class=b-pm>${typeof pmSection==='function'?pmSection():''}</div>
   <div class="card b-ch"><div class=b-h><h2>Chapters</h2><small>tap to open</small></div><div class=rings>${rings}</div></div>
   <div class="card b-body"><div class=b-h><h2>Explore the body</h2><small>tap a region</small></div><div class=explore2>${bodySVG()}<div class=reglist id=reglist></div></div></div>
   <div class=b-quick>
    <button class="qt qt-run" style="--c:#EA580C" onclick="location.hash='run'"><i>🏃</i><b>Code Run</b><small>Endless runner · answer gates · best ${Math.max(0,...Object.values(store.get('runbest',{})))}</small></button>
    <button class=qt style="--c:#0D9488" onclick="location.hash='flip'"><i>🂠</i><b>Flip cards</b><small>${topics().length} know-cold cards</small></button>
    <button class=qt style="--c:#DC2626" onclick="location.hash='rapid'"><i>⚡</i><b>Rapid fire</b><small>90 s · best ${store.get('rfbest',0)}</small></button>
    <button class=qt style="--c:#9333EA" onclick="location.hash='mock'"><i>✓</i><b>Mock exam</b><small>by chapter, combined or quick 20</small></button>
    <button class=qt style="--c:#DB2777" onclick="location.hash='ngn'"><i>♥</i><b>NGN cases</b><small>${typeof NGN!=='undefined'?NGN.length:0} unfolding cases</small></button>
   </div>
   <div class=b-ways><div class=b-h><h2>More ways to study</h2></div><div class=ways>${waysHTML()}</div></div>
  </div>`};
VIEWS.home.after=()=>{showRegion(REGIONS[store.get('region','brain')]?store.get('region','brain'):'brain');if(typeof alertStart==='function')alertStart();if(typeof pmShow==='function')pmShow();Gx.paintChip()};
function statsCard(){const pools=[...QB,...SW,...PM,...TR,...MK];const chs=CH_ORDER.filter(c=>filter==='all'||filter===c);
  const by={};chs.forEach(c=>by[c]=[0,0,0]);let S=0,M=0,n=0,miss=0;
  pools.forEach(q=>{const r=QRES[q.id];if(!r)return;const t=TOPIC(q.tp);if(!t||!by[t.ch])return;n++;S+=r[0];M+=r[1];if(r[0]<r[1])miss++;by[t.ch][0]+=r[0];by[t.ch][1]+=r[1];by[t.ch][2]++});
  const pct=M?Math.round(100*S/M):null;
  return `<div class="card b-stats"><div class=b-h><h2>Your accuracy</h2><small>${n} answered · ${miss} to redo</small></div>
  <div class=st-top><b>${pct==null?'—':pct+'%'}</b><span>${pct==null?'Answer a few questions to see your numbers.':pct>=80?'Exam-ready pace. Keep it up.':pct>=65?'Close. Redo your misses.':'Focus on missed topics first.'}</span></div>
  ${chs.map(c=>{const b=by[c];const p=b[1]?Math.round(100*b[0]/b[1]):0;return `<div class=st-row><span>${esc(CH[c].short)}</span><div class=mk-track><i style="width:${p}%;background:var(--c${c})"></i></div><b>${b[1]?p+'%':'—'}</b></div>`}).join('')}
  ${miss?`<button class="btn primary" style="margin-top:6px" onclick="sprintStart(10,'missed')">Redo misses</button>`:''}</div>`}
function bodySVG(){const R=(id,col,shape)=>`<g class=rg data-r="${id}" onclick="showRegion('${id}')" role=button tabindex=0 aria-label="${REGIONS[id]}" onkeydown="if(event.key==='Enter')showRegion('${id}')">${shape(col)}</g>`;
  return `<svg class=bodymap viewBox="0 0 200 400" aria-label="Body map">
  <path d="M100 20c18 0 30 14 30 32s-12 34-30 34-30-16-30-34 12-32 30-32zM70 96h60c20 0 34 14 36 34l10 110c1 10-14 12-16 2l-12-86-4 120 14 110c2 12-18 14-20 2l-18-104-18 104c-2 12-22 10-20-2l14-110-4-120-12 86c-2 10-17 8-16-2l10-110c2-20 16-34 36-34z" fill="var(--surface3)"/>
  ${R('brain','#8B5CF6',c=>`<ellipse class=hot cx=100 cy=36 rx=21 ry=14 fill="${c}"/><ellipse class=pulse cx=100 cy=36 rx=21 ry=14 fill="${c}"/>`)}
  ${R('eye','#0EA5E9',c=>`<ellipse class=hot cx=89 cy=61 rx=9 ry=6 fill="${c}"/><ellipse class=hot cx=111 cy=61 rx=9 ry=6 fill="${c}"/>`)}
  ${R('ear','#D97706',c=>`<ellipse class=hot cx=69 cy=55 rx=7 ry=12 fill="${c}"/><ellipse class=hot cx=131 cy=55 rx=7 ry=12 fill="${c}"/>`)}
  ${R('skin','#DB2777',c=>`<rect class=hot x=134 y=120 width=22 height=90 rx=11 fill="${c}" transform="rotate(-8 145 165)"/>`)}
  ${R('muscle','#0D9488',c=>`<rect class=hot x=76 y=262 width=17 height=62 rx=8 fill="${c}"/><rect class=hot x=107 y=262 width=17 height=62 rx=8 fill="${c}"/>`)}
  ${R('meds','#7C3AED',c=>`<rect class=hot x=150 y=40 width=36 height=16 rx=8 fill="${c}" transform="rotate(-30 168 48)"/>`)}
  </svg>`}
function showRegion(id){store.set('region',id);document.querySelectorAll('.bodymap .rg').forEach(g=>g.classList.toggle('on',g.dataset.r===id));
  const ts=topics().filter(t=>t.region===id);const el=$('#reglist');if(!el)return;
  el.innerHTML=`<h3>${REGIONS[id]} <small>${ts.length} topics</small></h3><div class=regchips>`+(ts.length?ts.map(t=>`<button class="regchip ch${t.ch}${reviewed.has(t.id)?' done':''}" onclick="location.hash='topic-${t.id}'"><em>${label(t)}</em>${esc(t.title)}</button>`).join(''):'<p style="color:var(--muted)">No topics here for the selected chapter.</p>')+'</div>'}

/* ---------- GUIDE LIST ---------- */
VIEWS.guide=(arg)=>{const only=arg&&arg.startsWith('ch')?arg.slice(2):null;
  const chs=CH_ORDER.filter(ch=>(filter==='all'||filter===ch)&&(!only||only===ch));
  return `<div class=sec-h><h2>Guide</h2><p>Neuro (#1–4, #38–41) → Eye, Ear & Skin (#5–18) → Psych & Substance (#19–37). Numbers match the professor’s blueprint.</p></div>`+
  chs.map(ch=>{const ts=G.filter(t=>t.ch===ch);return `<div class="chhead ch${ch}"><span class=dot></span><h2 style="font-size:18px">${CH[ch].name}</h2><span class="pill ${CH[ch].cls}">${ts.filter(t=>reviewed.has(t.id)).length}/${ts.length} reviewed</span></div>
  <div class=tl>${ts.map(t=>`<button class="tcard ch${t.ch}" onclick="location.hash='topic-${t.id}'"><span class=top><span class="pill ${CH[t.ch].cls}">${label(t)}</span>${reviewed.has(t.id)?'<span class="pill ok">✓ Reviewed</span>':''}</span><b>${esc(t.title)}</b><p>${esc(t.kc)}</p></button>`).join('')}</div>`}).join('')};

/* ---------- TOPIC ---------- */
VIEWS.topic=(id)=>{const i=G.findIndex(t=>t.id===id);if(i<0)return VIEWS.guide();const t=G[i];const prev=G[i-1],next=G[i+1];const rv=reviewed.has(t.id);
  return `<article class=topic><span class="pill ${CH[t.ch].cls}">${CH[t.ch].name} · ${label(t)}</span><h1 style="margin-top:8px">${esc(t.title)}</h1>
  <div class=meta><span class=s>Slides ${esc(t.slides)}</span><span class=pill>${REGIONS[t.region]}</span></div></article>
  <div class=kc><b class=lab>Know cold</b>${esc(t.kc)}</div>
  <div class="card gbody">${wrapTables(t.body)}</div>
  ${trSection(t.id)}
  <div class=pager>${prev?`<button class=btn onclick="location.hash='topic-${prev.id}'">← ${esc(label(prev))} ${esc(prev.title.slice(0,32))}</button>`:'<span></span>'}
  <button class="btn ${rv?'done':'primary'}" onclick="toggleReviewed('${t.id}')">${rv?'✓ Reviewed':'Mark reviewed'}</button>
  ${next?`<button class=btn onclick="location.hash='topic-${next.id}'">${esc(label(next))} ${esc(next.title.slice(0,32))} →</button>`:'<span></span>'}</div>`};
function toggleReviewed(id){reviewed.has(id)?reviewed.delete(id):reviewed.add(id);store.set('reviewed',[...reviewed]);route()}

/* ---------- FULL GUIDES ---------- */
VIEWS.full=()=>{const chs=CH_ORDER.filter(ch=>filter==='all'||filter===ch);
  return `<div class=sec-h><h2>Full guides</h2><p>Every topic on one scroll. Jump to a chapter or item.</p></div>
  <div class=jump>${chs.map(ch=>`<button class=btn onclick="document.getElementById('fg-${ch}').scrollIntoView({behavior:'smooth'})"><span class="pill ${CH[ch].cls}">${CH[ch].tag}</span>${CH[ch].short}</button>`).join('')}
  ${picker('fgj',{items:topicItems(),value:'',placeholder:'Jump to a topic…'})}</div>`+
  chs.map(ch=>`<div id="fg-${ch}" class="chhead ch${ch} fg-topic"><span class=dot></span><h2>${CH[ch].name}</h2></div>`+
   G.filter(t=>t.ch===ch).map(t=>`<section class="fg-topic gbody" id="fg-t-${t.id}"><span class="pill ${CH[t.ch].cls}">${label(t)}</span> <span class=s>Slides ${esc(t.slides)}</span>
   <h2 style="margin:6px 0 8px">${esc(t.title)}</h2><div class=kc><b class=lab>Know cold</b>${esc(t.kc)}</div>${wrapTables(t.body)}</section>`).join('')).join('')};

function railToggle(){const c=!document.documentElement.classList.contains('railmin');document.documentElement.classList.toggle('railmin',c);store.set('railmin',c);const b=document.querySelector('.railtog');if(b){b.setAttribute('aria-label',c?'Expand sidebar':'Collapse sidebar');b.title=c?'Expand sidebar':'Collapse sidebar'}}
function boot(){applyTheme();if(store.get('railmin',false))railToggle();if(typeof Gx!=='undefined'){Gx.setCalm(Gx.S.calm);Gx.paintChip()}if(typeof Intr!=='undefined')Intr.paint();document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.f===filter));route()}
