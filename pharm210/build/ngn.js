/* ---------- NGN unfolding case studies: 1 per blueprint topic ---------- */
const NGN=[];
const NSTAGES=['Recognize cues','Analyze cues','Prioritize hypotheses','Generate solutions','Take action','Evaluate outcomes'];
let NGS=null; // {id,i,stab,res:{},tab}
function ngnDone(){return store.get('ngndone',{})}
VIEWS.ngn=()=>{const done=ngnDone();const chs=CH_ORDER.filter(c=>filter==='all'||filter===c);
  return `<div class=sec-h><h2>NGN unfolding cases</h2><p>One case per blueprint topic. Six items in clinical-judgment order, an EHR with earlier and today's data, a live monitor, a stability meter and a critical-action checklist.</p></div>`+
  chs.map(ch=>{const cs=NGN.filter(c=>{const t=TOPIC(c.tp);return t&&t.ch===ch});if(!cs.length)return'';
   return `<div class="chhead ch${ch}"><span class=dot></span><h2>${CH[ch].name}</h2></div><div class=ngn-grid>${cs.map(c=>{const t=TOPIC(c.tp);const d=done[c.id];
    return `<button class="ngn-tile ${CH[ch].cls}" onclick="location.hash='case-${c.id}'"><span class=pill>${label(t)}</span><b>${esc(c.title)}</b><small>${esc(c.who)}</small>${d!=null?`<span class=ngn-score>Best ${d}%</span>`:'<span class=ngn-new>Not started</span>'}</button>`}).join('')}</div>`}).join('')};
VIEWS.case=(id)=>{const c=NGN.find(x=>x.id===id);if(!c)return VIEWS.ngn();
  if(!NGS||NGS.id!==id){NGS={id,i:0,stab:100,res:{},tab:0};c.ehr.notes=c.ehr.notes.filter(x=>!x[3])}const t=TOPIC(c.tp);
  return `<div class=ngn-head><a href="#ngn" class=small>← All cases</a><span class="pill ${CH[t.ch].cls}">${CH[t.ch].name} · ${label(t)}</span><h2>${esc(c.title)}</h2></div>
  <div class=ngn-wrap><aside class=ngn-side>
   <div class="bmon"><div class=bmon-bar><span>● BEDSIDE MONITOR</span><span>${esc(c.room||'')}</span></div><div class=bmon-strip id=ngmon></div></div>
   <div class=card><div class=row-b><b>Patient stability</b><b id=ngstab>${NGS.stab}%</b></div><div class=stabbar><i id=ngstabi style="width:${NGS.stab}%"></i></div><p class=small id=ngstabtx></p></div>
   <div class=card><b>Critical action checklist</b><div class=cklist>${c.check.map((x,i)=>`<label><input type=checkbox id="ngck${i}"> ${esc(x)}</label>`).join('')}</div></div></aside>
  <div class=ngn-main><div class=card><div class=ehr-tabs role=tablist>${['Nurses\' notes','History & physical','Vital signs','Labs','Orders'].map((l,i)=>`<button role=tab data-t=${i} aria-selected=${i===NGS.tab} onclick="ngTab(${i})">${l}</button>`).join('')}</div><div class=ehr-body id=ngehr></div></div>
   <div class=card><div class=nsteps>${NSTAGES.map((s,i)=>`<span data-s=${i}><i>${i+1}</i>${s}</span>`).join('')}</div><div id=ngq></div></div></div></div>`};
VIEWS.case.after=(id)=>{const c=NGN.find(x=>x.id===id);if(!c)return;ngTab(NGS.tab);ngMon(c);ngItem(c)};
function ngMon(c){const step=Math.min(NGS.i,c.mon.length-1);const m=c.mon[Math.max(0,step)];const el=$('#ngmon');if(el)el.innerHTML=stripHTML(m)}
function ngTab(i){NGS.tab=i;const c=NGN.find(x=>x.id===NGS.id);document.querySelectorAll('.ehr-tabs button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.t===i));
  const E=c.ehr;const host=$('#ngehr');if(!host)return;
  const T=[()=>E.notes.map(n=>`<div class="note${n[2]?' today':''}"><b>${esc(n[0])}</b><div>${n[1]}</div></div>`).join(''),
   ()=>`<div class=hp>${E.hp}</div>`,
   ()=>`<p class=small>Vital signs are illustrative.</p><div class=tablewrap><table class=t><tr><th>Time</th><th>Temp</th><th>HR</th><th>RR</th><th>BP</th><th>SpO₂</th><th>Pain</th></tr>${E.vs.map(v=>`<tr>${v.map((x,j)=>`<td>${j===0?'<b>'+esc(x)+'</b>':esc(String(x))}</td>`).join('')}</tr>`).join('')}</table></div>`,
   ()=>`<p class=small>Values are illustrative; reference ranges shown.</p><div class=tablewrap><table class=t><tr><th>Lab (reference range)</th><th>${esc(E.labcols[0])}</th><th>${esc(E.labcols[1])}</th></tr>${E.labs.map(l=>`<tr><td>${esc(l[0])} <span class=small>(${esc(l[1])})</span></td><td>${esc(l[2])}</td><td class="${l[4]==='H'?'flagH':l[4]==='L'?'flagL':''}">${esc(l[3])}${l[4]?' '+l[4]:''}</td></tr>`).join('')}</table></div>`,
   ()=>`<ul class=orders>${E.orders.map(o=>`<li>${o}</li>`).join('')}</ul>`];
  host.innerHTML=T[i]()}
function ngItem(c){const host=$('#ngq');if(!host)return;document.querySelectorAll('.nsteps span').forEach(s=>{const k=+s.dataset.s;s.className=k<NGS.i?'done':k===NGS.i?'on':''});
  if(NGS.i>=c.items.length)return ngEnd(c,host);
  const q=Object.assign({tp:c.tp},c.items[NGS.i]);
  host.innerHTML=`<div class=nstage>${NGS.i+1}. ${NSTAGES[NGS.i]}</div><div id=ngqq></div>`;
  renderQ(q,$('#ngqq'),{counter:`Item ${NGS.i+1} of 6`,onDone:(s,m)=>{NGS.res[NGS.i]=[s,m];const loss=Math.round((1-s/m)*14);NGS.stab=Math.max(5,NGS.stab-loss);ngStab(loss);
    const b=document.createElement('div');b.className='pager';b.innerHTML=`<span></span><button class="btn primary">${NGS.i<5?'Next item →':'See outcome'}</button>`;
    b.querySelector('button').onclick=()=>{NGS.i++;ngMon(c);if(c.unfold&&c.unfold[NGS.i]){const n=c.unfold[NGS.i];c.ehr.notes=c.ehr.notes.filter(x=>!x[3]);c.ehr.notes.push([n[0],n[1],1,1]);ngTab(0)}ngItem(c);$('#ngq').scrollIntoView({behavior:'smooth',block:'start'})};$('#ngqq').appendChild(b)}})}
function ngStab(loss){const s=NGS.stab;$('#ngstab').textContent=s+'%';const i=$('#ngstabi');i.style.width=s+'%';i.style.background=s>=75?'var(--ok,#10B981)':s>=50?'#F59E0B':'#EF4444';
  $('#ngstabtx').textContent=loss?`That choice cost ${loss} points of stability.`:'Correct choice; the client stays stable.'}
function ngEnd(c,host){let S=0,M=0;Object.values(NGS.res).forEach(r=>{S+=r[0];M+=r[1]});const p=M?Math.round(100*S/M):0;const d=ngnDone();d[c.id]=Math.max(d[c.id]||0,p);store.set('ngndone',d);
  const idx=NGN.indexOf(c),nx=NGN[idx+1];
  host.innerHTML=`<div class=ngn-end><b>${p}%</b><span>${S}/${M} points · final stability ${NGS.stab}%</span><p>${c.outcome}</p><div class=qbtns><button class="btn primary" onclick="NGS=null;route()">Retry case</button>${nx?`<button class=btn onclick="NGS=null;location.hash='case-${nx.id}'">Next case →</button>`:''}<a class=btn href="#topic-${c.tp}">Open the guide</a></div></div>`}
