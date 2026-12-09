/* ---------- Mock exams: one per lecture chapter (52-61), combined, Quick 20. Pool MKX (mk:'52'…'61'|'all'), loaded from bank/*.json by tools/build.py ---------- */
let MKS=null;
const MKCH=Object.keys(LEC);
/* In-progress exam survives a page reload (e.g. the artifact moving to a new published version, or a viewer's tab restoring): kept in localStorage via store (try/catch inside). Graded question HTML is stored so the end review still shows rationales. */
function mkSave(){if(!MKS)return;try{store.set('mkprog',{quick:MKS.quick,ch:MKS.ch,list:MKS.list,i:MKS.i,res:MKS.res,html:MKS.html||{},t:Date.now()})}catch(e){}}
function mkClear(){try{store.set('mkprog',null)}catch(e){}}
function mkRestore(){const d=store.get('mkprog',null);if(!d||!Array.isArray(d.list)||!d.list.length||d.i>=d.list.length)return false;
  if(d.list.some(id=>!MKX.find(x=>x.id===id)))return false;
  MKS={quick:!!d.quick,ch:d.ch||null,list:d.list,i:d.i|0,res:d.res||{},nodes:{},html:d.html||{}};
  for(const id in MKS.html){const t=document.createElement('template');t.innerHTML=MKS.html[id];if(t.content.firstElementChild)MKS.nodes[id]=t.content.firstElementChild}
  return true}
function mkChOf(q){return lecOf(q.tp)||(LEC[q.mk]?q.mk:null)}
const mkPool=k=>MKX.filter(q=>q.mk===k);
/* Quick 20: weighted by blueprint lines per chapter; drawn from the combined pool, topped up from the chapter mocks if it is short. */
function mkQuick(){const want={'52':2,'53':2,'54':1,'55':2,'56':2,'57':1,'58':3,'59':3,'60':2,'61':2};const base=shuffle(mkPool('all'));const src=base.concat(shuffle(MKX.filter(q=>q.mk!=='all')));
  const out=[];MKCH.forEach(c=>out.push(...src.filter(q=>mkChOf(q)===c).slice(0,want[c])));
  for(const q of src){if(out.length>=20)break;if(!out.includes(q))out.push(q)}return shuffle(out.slice(0,20))}
function mkBuild(quick,ch){return quick?mkQuick():shuffle(mkPool(ch||'all'))}
const mkName=(quick,ch)=>quick?'Quick 20':ch?(ch.endsWith('b')?'Ch '+ch.slice(0,-1)+' Mock B':'Ch '+ch+' mock'):'Combined mock';
VIEWS.mock=()=>{const hist=store.get('mockhist',[]);const last=hist.slice(-5).reverse();const pr=store.get('mkprog',null);const resume=pr&&Array.isArray(pr.list)&&pr.i<pr.list.length&&pr.i>0?pr:null;
  const all=mkPool('all').length,q20=Math.min(20,MKX.length);
  return `<div class=sec-h><h2>Mock exam</h2><p>Each answer is scored and its rationale shows right after you submit it. At the end you get your score by chapter and a review of every question.</p></div>
  ${resume?`<div class="card mk-resume"><h3>Exam in progress</h3><p class=small>${mkName(resume.quick,resume.ch)} · question ${resume.i+1} of ${resume.list.length}. Your answers so far are saved.</p><div class=qbtns><button class="btn primary" onclick="mkResume()">Resume exam</button><button class=btn onclick="mkClear();route()">Discard</button></div></div>`:''}
  <div class=mk-pick><button class="mk-card" onclick="mkStart(false)" ${all?'':'disabled'}><b>${all}</b><span>Combined mock exam</span><small>Chapters 52–61 · shuffled each time</small></button>
  <button class="mk-card q20" onclick="mkStart(true)" ${q20?'':'disabled'}><b>${q20}</b><span>Quick 20</span><small>Mixed chapters · drawn fresh each time</small></button></div>
  <div class=sec-h><h2>By chapter</h2></div>
  <div class=mk-pick>${MKCH.map(c=>{const n=mkPool(c).length,nb=mkPool(c+'b').length;return `<button class="mk-card" data-mk="${c}" onclick="mkStart(false,'${c}')" ${n?'':'disabled style="opacity:.45"'}><b>${n}</b><span>Ch ${c} · ${esc(LEC[c].short)}</span><small>${n?'Mock A · shuffled each time':'Not loaded yet'}</small></button>`+(nb?`<button class="mk-card" data-mk="${c}b" onclick="mkStart(false,'${c}b')"><b>${nb}</b><span>Ch ${c} · ${esc(LEC[c].short)}</span><small>Mock B · all new questions</small></button>`:'')}).join('')}</div>
  ${last.length?`<div class=card><h3>Recent attempts</h3><div class=tablewrap><table class=t><tr><th>Date</th><th>Type</th><th>Total</th></tr>${last.map(a=>`<tr><td>${esc(a.d)}</td><td>${mkName(a.quick,a.chm)}</td><td><b>${a.p}%</b></td></tr>`).join('')}</table></div></div>`:''}
  <div id=mkhost></div>`};
function mkResume(){if(mkRestore()){if(location.hash==='#mockrun')route();else location.hash='mockrun'}else{mkClear();route()}}
function mkStart(quick,ch){const list=mkBuild(quick,ch);if(!list.length)return;MKS={quick,ch:ch||null,list:list.map(q=>q.id),i:0,res:{},nodes:{},html:{}};mkSave();if(location.hash==='#mockrun')route();else location.hash='mockrun'}
VIEWS.mockrun=()=>`<div id=mkhost></div>`;
VIEWS.mockrun.after=()=>{if(!MKS&&!mkRestore()){location.hash='mock';return}mkShow()};
function mkShow(){const host=$('#mkhost');if(!host)return;
  if(MKS.i>=MKS.list.length)return mkEnd(host);
  const q=MKX.find(x=>x.id===MKS.list[MKS.i]);
  host.innerHTML=`<div class=mk-top><span class=pill>${mkName(MKS.quick,MKS.ch)}</span><span class=small>Question ${MKS.i+1} of ${MKS.list.length}</span><button class="btn small" onclick="mkEndAsk(this)">End exam</button></div>
  <div class=progressbar><i style="width:${100*MKS.i/MKS.list.length}%"></i></div><div class=exam id=mkq style="margin-top:12px"></div>`;
  renderQ(q,$('#mkq'),{counter:`${MKS.i+1} / ${MKS.list.length}`,onDone:(s,m)=>{MKS.res[q.id]=[s,m];MKS.nodes[q.id]=$('#mkq').firstElementChild;try{MKS.html=MKS.html||{};MKS.html[q.id]=MKS.nodes[q.id].outerHTML}catch(e){}mkSave();
    const n=document.createElement('div');n.className='pager';n.innerHTML=`<span class=small>Answer scored. Read the rationale, then continue.</span><button class="btn primary" onclick="MKS.i++;mkSave();mkShow();document.getElementById('main').scrollTop=0">${MKS.i+1<MKS.list.length?'Next →':'Finish & score'}</button>`;$('#mkq').appendChild(n)}})}
function mkEndAsk(b){if(b.dataset.ask){mkFinishEarly();return}b.dataset.ask=1;b.textContent='Tap again to end (unanswered count as missed)';setTimeout(()=>{if(b.isConnected){delete b.dataset.ask;b.textContent='End exam'}},5000)}
function mkFinishEarly(){MKS.i=MKS.list.length;mkSave();mkShow()}
function mkEnd(host){let S=0,M=0;const ch={};MKCH.forEach(c=>ch[c]=[0,0]);
  MKS.list.forEach(id=>{const q=MKX.find(x=>x.id===id);const r=MKS.res[id]||[0,1];S+=r[0];M+=r[1];const c=mkChOf(q);if(c){ch[c][0]+=r[0];ch[c][1]+=r[1]}});
  const pct=M?Math.round(100*S/M):0;const chp={};MKCH.forEach(c=>chp[c]=ch[c][1]?Math.round(100*ch[c][0]/ch[c][1]):null);
  mkClear();const hist=store.get('mockhist',[]);hist.push({d:new Date().toLocaleDateString(),quick:MKS.quick,chm:MKS.ch,p:pct,ch:chp});store.set('mockhist',hist.slice(-20));
  const missed=MKS.list.filter(id=>{const r=MKS.res[id];return !r||r[0]<r[1]});
  const weak=MKCH.filter(c=>chp[c]!=null).sort((a,b)=>chp[a]-chp[b])[0];
  host.innerHTML=`<div class="card mk-score"><div class=mk-big><b>${pct}%</b><span>${S} of ${M} points · ${MKS.list.length-missed.length} of ${MKS.list.length} items fully correct</span></div>
   <div class=mk-bars>${MKCH.map(c=>chp[c]==null?'':`<div class=mk-bar><span class="pill ${CH[LEC[c].slot].cls}">Ch ${c} ${esc(LEC[c].short)}</span><div class=mk-track><i style="width:${chp[c]}%;background:var(--c${LEC[c].slot})"></i></div><b>${chp[c]}%</b></div>`).join('')}</div>
   <p class=small>${weak?`Lowest chapter: <b>Ch ${weak} ${esc(LEC[weak].short)}</b>. `:''}SATA items use +/- partial credit.</p>
   <div class=qbtns><button class="btn primary" onclick="mkStart(${MKS.quick},${MKS.ch?"'"+MKS.ch+"'":'null'})">Retake ${MKS.quick?'a new Quick 20':mkName(false,MKS.ch)}</button><button class=btn onclick="location.hash='mock'">Mock home</button></div></div>
   <div class=sec-h><h2>Review: all ${MKS.list.length} questions</h2><p>Every question with your answer marked and the rationale for every option. Missed questions are listed first (${missed.length} missed).</p></div>
   <div class=mk-filter role=group aria-label="Review filter"><button class="btn small on" data-f=all onclick="mkFilter(this)">All ${MKS.list.length}</button><button class="btn small" data-f=missed onclick="mkFilter(this)">Missed ${missed.length}</button><button class="btn small" data-f=ok onclick="mkFilter(this)">Correct ${MKS.list.length-missed.length}</button></div><div id=mkrev class="mk-revlist f-all"></div>`;
  const rev=$('#mkrev');const missedSet=new Set(missed);const order=missed.concat(MKS.list.filter(id=>!missedSet.has(id)));
  order.forEach(id=>{const node=MKS.nodes[id];const isMiss=missedSet.has(id);const wrap=document.createElement('div');wrap.className='mk-rev '+(isMiss?'miss':'ok');
    if(node){node.querySelectorAll('.pager').forEach(x=>x.remove());wrap.appendChild(node)}else{const q=MKX.find(x=>x.id===id);wrap.innerHTML='<p class=small>Not answered. Answer it now to see the rationale:</p>';const h=document.createElement('div');wrap.appendChild(h);rev.appendChild(wrap);renderQ(q,h,{})}
    rev.appendChild(wrap)});if(!order.length)rev.innerHTML='<div class=card>No questions.</div>'}
function mkFilter(b){const r=$('#mkrev');if(!r)return;r.className='mk-revlist f-'+b.dataset.f;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}
