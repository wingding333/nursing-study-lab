/* ---------- Medication drills: #meds (class list) and #meds-<classId> ; #meds-mix = Hold-or-Give mixed ----------
   Data: MEDS (pushed by mod_meds_c50.js / c51 / c21). Every item is a renderQ item, pushed to XQ with ids 'med-…'.
   Each item carries fx:'tested fact' for the uniqueness audit. Scores: store 'meds'. */
const MEDS=[];
const MD={
  w:s=>/^\s*</.test(s)?s:`<p>${s}</p>`,
  mc:(id,tp,fx,stem,o,st,src)=>({id:'med-'+id,tp,fx,fmt:'mc',stem:MD.w(stem),o,st,src}),
  sata:(id,tp,fx,stem,o,st,src)=>({id:'med-'+id,tp,fx,fmt:'sata',stem:MD.w(stem+' <b>Select all that apply.</b>'),o,st,src}),
  mx:(id,tp,fx,stem,cols,rows,st,src,rowHead)=>({id:'med-'+id,tp,fx,fmt:'mx',stem:MD.w(stem),cols,rows,rowHead:rowHead||'Finding',st,src}),
  cz:(id,tp,fx,stem,s,b,st,src)=>({id:'med-'+id,tp,fx,fmt:'cloze',stem:MD.w(stem),s,b,st,src}),
  HGO:['Hold the dose','Give as ordered','Give and monitor','Clarify the order'],
  /* sc:{who,med,data:[[label,value,flag H|L|'']],note} ; ans index into HGO ; r = 4 rationales in HGO order */
  hg:(id,tp,fx,sc,ans,r,st,src)=>({id:'med-'+id,tp,fx,fmt:'mc',hg:1,
    stem:`<div class=hg-sc><div class=hg-top><span class=hg-who>${sc.who}</span><span class=hg-due><b>Due now</b> ${sc.med}</span></div>`+
      `<div class=hg-data>${sc.data.map(d=>`<span class="hg-v${d[2]?' f'+d[2]:''}"><small>${d[0]}</small><b>${d[1]}</b></span>`).join('')}</div>`+
      (sc.note?`<p class=hg-note>${sc.note}</p>`:'')+`</div><p class=hg-ask>What should the nurse do with this dose?</p>`,
    o:MD.HGO.map((t,i)=>[t,i===ans?1:0,r[i]]),st,src})
};
const MSETS=[['b','Basics','5 quick checks on the core facts'],['h','NCLEX-hard','5 ATI-level items: SATA, matrix, cloze, MC'],['g','Hold or give','5 bedside scenarios with vitals and labs']];
const MSTORE=()=>store.get('meds',{});
function medSave(key,set,s,m){const d=MSTORE();const k=d[key]=d[key]||{};const p=m?Math.round(100*s/m):0;const r=k[set]||{best:0,last:0,n:0};
  r.last=p;r.best=Math.max(r.best,p);r.n++;k[set]=r;store.set('meds',d);return r}
function medCls(id){return MEDS.find(c=>c.id===id)}
function medItems(c,set){return set==='b'?c.basics:set==='h'?c.hard:c.hg}
let MDS=null; // {key, set, list:[items], i, s, m, miss:[]}

VIEWS.meds=(arg)=>{if(arg==='mix')return medMixView();if(arg&&medCls(arg))return medClassView(medCls(arg));return medListView()};
VIEWS.meds.after=(arg)=>{MDS=null};

function medListView(){const d=MSTORE();const cls=MEDS.filter(c=>filter==='all'||c.ch===filter);
  const n=cls.reduce((a,c)=>a+c.basics.length+c.hard.length+c.hg.length,0);
  const done=cls.reduce((a,c)=>a+MSETS.filter(s=>d[c.id]&&d[c.id][s[0]]).length,0);
  const hgN=cls.reduce((a,c)=>a+c.hg.length,0);const mix=d.mix&&d.mix.g;
  return `<div class=sec-h><h2>Medication drills</h2><p>Drug classes from the Ch 52–61 slides (neuro, eye/ear/skin, psych &amp; substance use). Each class: a one-screen card, then Basics, NCLEX-hard and Hold-or-give sets. Items appear nowhere else in the lab.</p></div>
  <div class=summary><div class=stat><b>${cls.length}</b><small>drug classes</small></div><div class=stat><b>${n}</b><small>questions</small></div><div class=stat><b>${done}/${cls.length*3}</b><small>sets completed</small></div><div class=stat><b>${mix?mix.best+'%':'—'}</b><small>best mixed Hold-or-give</small></div></div>
  <button class="card med-mixcard" onclick="location.hash='meds-mix'"><span class=med-mixicon aria-hidden=true><i></i><i></i></span><span class=med-mixtxt><b>Hold or give: mixed</b><small>15 bedside scenarios drawn from all ${cls.length} classes in your chapter filter (${hgN} in the pool). Tap Hold / Give / Give and monitor / Clarify.</small></span><span class="btn primary">Start</span></button>
  ${CH_ORDER.filter(ch=>cls.some(c=>c.ch===ch)).map(ch=>`<h3 class="med-chh ${CH[ch].cls}"><span class="pill ${CH[ch].cls}">${CH[ch].name}</span></h3>
   <div class=med-grid>${cls.filter(c=>c.ch===ch).map(c=>{const r=d[c.id]||{};return `<a class="med-tile ch${ch}" href="#meds-${c.id}"><b>${c.name}</b><span class=med-drugs>${c.drugs}</span>
    <span class=med-dots>${MSETS.map(s=>`<i class="${r[s[0]]?(r[s[0]].best>=80?'ok':'part'):''}" title="${s[1]}${r[s[0]]?': best '+r[s[0]].best+'%':''}">${s[1]}${r[s[0]]?' '+r[s[0]].best+'%':''}</i>`).join('')}</span></a>`}).join('')}</div>`).join('')}`}

function medClassView(c){const d=(MSTORE()[c.id])||{};const k=c.card;
  const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  return `<div class=med-back><a href="#meds">← All drug classes</a></div>
  <div class="sec-h"><h2>${c.name}</h2><span class="pill ${CH[c.ch].cls}">${CH[c.ch].name}</span><p>${c.drugs}</p></div>
  <section class="card med-card ch${c.ch}">
   <div class="med-box act"><b class=lab>Action</b><p>${k.act}</p></div>
   <div class="med-box nur"><b class=lab>Key nursing actions</b>${li(k.nurse)}</div>
   <div class="med-box hold"><b class=lab>Hold / report parameters</b>${li(k.hold)}</div>
   <div class="med-box ae"><b class=lab>Adverse effects</b>${li(k.ae)}</div>
   <div class="med-box tch"><b class=lab>Teaching</b>${li(k.teach)}</div>
   <p class=med-src>Source: ${c.src} · <b class=std>Std</b> = standard nursing knowledge, not on the slides.</p>
  </section>
  <div class=med-sets>${MSETS.map(s=>{const r=d[s[0]];return `<button class="med-set s${s[0]}" onclick="medStart('${c.id}','${s[0]}')"><b>${s[1]}</b><small>${s[2]}</small><em>${r?'Best '+r.best+'% · last '+r.last+'%':'Not tried'}</em></button>`}).join('')}</div>
  <div id=medhost></div>`}

function medMixView(){const r=(MSTORE().mix||{}).g;
  return `<div class=med-back><a href="#meds">← All drug classes</a></div>
  <div class=sec-h><h2>Hold or give: mixed</h2><p>15 scenarios across every drug class in your chapter filter.${r?` Best ${r.best}% · last ${r.last}%.`:''}</p></div>
  ${medLegend()}<div class=qbtns><button class="btn primary big" onclick="medStart('mix','g')">Start 15 scenarios</button></div><div id=medhost></div>`}
function medLegend(){return `<div class="card med-legend"><div><b class=h0>Hold the dose</b> The client's data make this dose unsafe right now; withhold and report.</div><div><b class=h1>Give as ordered</b> Data are acceptable; nothing needs extra follow-up.</div><div><b class=h2>Give and monitor</b> Give it, but one finding needs a specific recheck or report.</div><div><b class=h3>Clarify the order</b> The prescription itself is wrong, incomplete or conflicts with history or another order.</div></div>`}

function medStart(key,set){let list;
  if(key==='mix'){const cls=MEDS.filter(c=>filter==='all'||c.ch===filter);list=shuffle(cls.flatMap(c=>c.hg)).slice(0,15)}
  else list=medItems(medCls(key),set).slice();
  MDS={key,set,list,i:0,s:0,m:0,miss:[]};medShow();
  const host=$('#medhost');if(host)host.scrollIntoView({block:'start'})}
function medShow(){const host=$('#medhost');if(!host||!MDS)return;
  if(MDS.i>=MDS.list.length)return medEnd(host);
  const q=MDS.list[MDS.i];const lab=MDS.key==='mix'?'Hold or give: mixed':(MSETS.find(s=>s[0]===MDS.set)[1]);
  const cname=MDS.key==='mix'?(MEDS.find(c=>c.hg.includes(q))||{}).name:'';
  host.innerHTML=`<div class=med-run><div class=med-runtop><span class=pill>${lab}</span>${cname?`<span class=small>${cname}</span>`:''}<span class=small>${MDS.i+1} of ${MDS.list.length}</span></div>
   <div class=progressbar><i style="width:${100*MDS.i/MDS.list.length}%"></i></div>${q.hg&&MDS.key!=='mix'&&MDS.i===0?medLegend():''}<div id=medq class="${q.hg?'hgq':''}"></div></div>`;
  renderQ(q,$('#medq'),{counter:`${MDS.i+1} / ${MDS.list.length}`,onDone:(s,m)=>{MDS.s+=s;MDS.m+=m;if(s<m)MDS.miss.push(q);
    const n=document.createElement('div');n.className='pager';n.innerHTML=`<span></span><button class="btn primary" onclick="MDS.i++;medShow();$('#medhost').scrollIntoView({block:'start'})">${MDS.i+1<MDS.list.length?'Next →':'See score'}</button>`;$('#medq').appendChild(n)}});
  if(q.hg){/* keep Hold / Give / Give and monitor / Clarify in a fixed order for muscle memory */
    const body=$('#medq .qbody');const btns=[...body.querySelectorAll('.opt')].sort((a,b)=>a.dataset.i-b.dataset.i);
    btns.forEach((b,k)=>{b.querySelector('.box').textContent=String.fromCharCode(65+k);b.classList.add('hgo','h'+b.dataset.i);body.appendChild(b)})}}
function medEnd(host){const r=medSave(MDS.key,MDS.set,MDS.s,MDS.m);const p=MDS.m?Math.round(100*MDS.s/MDS.m):0;
  const c=MDS.key==='mix'?null:medCls(MDS.key);const nextSet=c?MSETS[(MSETS.findIndex(s=>s[0]===MDS.set)+1)%3]:null;
  host.innerHTML=`<div class="card med-end"><div class=med-big><b>${p}%</b><span>${MDS.s} of ${MDS.m} points · best ${r.best}% · attempt ${r.n}</span></div>
   ${MDS.miss.length?`<p class=small>Missed: ${MDS.miss.map(q=>`<span class=pill>${esc((MEDS.find(k=>k.basics.includes(q)||k.hard.includes(q)||k.hg.includes(q))||{}).name||'')}</span>`).join(' ')}</p>`:'<p class=small>Every item fully correct.</p>'}
   <div class=qbtns><button class="btn primary" onclick="medStart('${MDS.key}','${MDS.set}')">${MDS.key==='mix'?'New 15':'Retry this set'}</button>
   ${nextSet?`<button class=btn onclick="medStart('${c.id}','${nextSet[0]}')">Next: ${nextSet[1]}</button>`:''}<button class=btn onclick="location.hash='meds'">All classes</button></div></div>`}
