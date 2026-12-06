/* ---------- Mock exam (50) + Quick 20 — own pool MKX (mk:'50'|'51'|'21'|'all') ---------- */
let MKS=null;
const MKCH=['50','51','21'];
function mkChOf(q){const t=TOPIC(q.tp);return t?t.ch:'?'}
const mkPool=k=>MKX.filter(q=>q.mk===k);
function mkBuild(quick,ch){if(ch)return shuffle(mkPool(ch));if(!quick)return shuffle(mkPool('all'));
  const want={'50':6,'51':6,'21':8};let out=[];MKCH.forEach(ch=>{out=out.concat(shuffle(mkPool('all').filter(q=>mkChOf(q)===ch)).slice(0,want[ch]))});return shuffle(out)}
VIEWS.mock=()=>{const hist=store.get('mockhist',[]);const last=hist.slice(-5).reverse();
  return `<div class=sec-h><h2>Mock exam</h2><p>Exam conditions: rationales stay hidden until you finish. Then you get your score by chapter and a review of every miss. Every question is original and appears nowhere else in the lab: one mock per chapter plus a combined mock, weighted to the exam blueprint.</p></div>
  <div class=mk-pick><button class="mk-card" onclick="mkStart(false)"><b>${mkPool('all').length}</b><span>Combined mock exam</span><small>All three chapters · every blueprint topic · ~60 min</small></button>
  <button class="mk-card q20" onclick="mkStart(true)"><b>20</b><span>Quick 20</span><small>6 liver · 6 biliary/pancreas · 8 skin/burns · drawn fresh each time</small></button></div>
  <div class=mk-pick>${MKCH.map(c=>`<button class="mk-card" onclick="mkStart(false,'${c}')"><b>${mkPool(c).length}</b><span>Ch ${c} ${CH[c].short} mock</span><small>${CH[c].short} only · blueprint-weighted · shuffled each time</small></button>`).join('')}</div>
  ${last.length?`<div class=card><h3>Recent attempts</h3><div class=tablewrap><table class=t><tr><th>Date</th><th>Type</th><th>Total</th>${MKCH.map(c=>`<th>Ch ${c}</th>`).join('')}</tr>${last.map(a=>`<tr><td>${esc(a.d)}</td><td>${a.quick?'Quick 20':a.chm?'Ch '+a.chm:'Full'}</td><td><b>${a.p}%</b></td>${MKCH.map(c=>`<td>${a.ch[c]!=null?a.ch[c]+'%':'—'}</td>`).join('')}</tr>`).join('')}</table></div></div>`:''}
  <div id=mkhost></div>`};
function mkStart(quick,ch){const list=mkBuild(quick,ch);MKS={quick,ch:ch||null,list:list.map(q=>q.id),i:0,res:{},nodes:{}};if(location.hash==='#mockrun')route();else location.hash='mockrun'}
VIEWS.mockrun=()=>`<div id=mkhost></div>`;
VIEWS.mockrun.after=()=>{if(!MKS){location.hash='mock';return}mkShow()};
function mkShow(){const host=$('#mkhost');if(!host)return;
  if(MKS.i>=MKS.list.length)return mkEnd(host);
  const q=MKX.find(x=>x.id===MKS.list[MKS.i]);
  host.innerHTML=`<div class=mk-top><span class=pill>${MKS.quick?'Quick 20':MKS.ch?'Ch '+MKS.ch+' mock':'Mock exam'}</span><span class=small>Question ${MKS.i+1} of ${MKS.list.length}</span><button class="btn small" onclick="if(confirm('End the exam now? Unanswered questions count as missed.'))mkFinishEarly()">End exam</button></div>
  <div class=progressbar><i style="width:${100*MKS.i/MKS.list.length}%"></i></div><div class=exam id=mkq style="margin-top:12px"></div>`;
  renderQ(q,$('#mkq'),{counter:`${MKS.i+1} / ${MKS.list.length}`,onDone:(s,m)=>{MKS.res[q.id]=[s,m];MKS.nodes[q.id]=$('#mkq').firstElementChild;
    const n=document.createElement('div');n.className='pager';n.innerHTML=`<span class=small>Answer locked. Rationale shows at the end.</span><button class="btn primary" onclick="MKS.i++;mkShow();document.getElementById('main').scrollTop=0">${MKS.i+1<MKS.list.length?'Next →':'Finish & score'}</button>`;$('#mkq').appendChild(n)}})}
function mkFinishEarly(){MKS.i=MKS.list.length;mkShow()}
function mkEnd(host){let S=0,M=0;const ch={};MKCH.forEach(c=>ch[c]=[0,0]);
  MKS.list.forEach(id=>{const q=MKX.find(x=>x.id===id);const r=MKS.res[id]||[0,1];S+=r[0];M+=r[1];const c=mkChOf(q);ch[c][0]+=r[0];ch[c][1]+=r[1]});
  const pct=M?Math.round(100*S/M):0;const chp={};MKCH.forEach(c=>chp[c]=ch[c][1]?Math.round(100*ch[c][0]/ch[c][1]):null);
  const hist=store.get('mockhist',[]);hist.push({d:new Date().toLocaleDateString(),quick:MKS.quick,chm:MKS.ch,p:pct,ch:chp});store.set('mockhist',hist.slice(-20));
  const missed=MKS.list.filter(id=>{const r=MKS.res[id];return !r||r[0]<r[1]});
  const weak=MKCH.filter(c=>chp[c]!=null).sort((a,b)=>chp[a]-chp[b])[0];
  host.innerHTML=`<div class="card mk-score"><div class=mk-big><b>${pct}%</b><span>${S} of ${M} points · ${MKS.list.length-missed.length} of ${MKS.list.length} items fully correct</span></div>
   <div class=mk-bars>${MKCH.map(c=>chp[c]==null?'':`<div class=mk-bar><span class="pill ${CH[c].cls}">Ch ${c} ${CH[c].short}</span><div class=mk-track><i style="width:${chp[c]}%;background:var(--c${c})"></i></div><b>${chp[c]}%</b></div>`).join('')}</div>
   <p class=small>Lowest chapter: <b>Ch ${weak} ${CH[weak].short}</b>. Partial credit on SATA, matrix and highlight items follows +/- scoring.</p>
   <div class=qbtns><button class="btn primary" onclick="mkStart(${MKS.quick},${MKS.ch?"'"+MKS.ch+"'":'null'})">Retake ${MKS.quick?'a new Quick 20':MKS.ch?'Ch '+MKS.ch+' mock':'full mock'}</button><button class=btn onclick="location.hash='mock'">Mock home</button></div></div>
   <div class=sec-h><h2>Review: ${missed.length} missed</h2><p>Every question you missed, with your answer marked and rationales for every option.</p></div><div id=mkrev></div>`;
  const rev=$('#mkrev');missed.forEach((id,k)=>{const node=MKS.nodes[id];const wrap=document.createElement('div');wrap.className='mk-rev';
    if(node){node.querySelectorAll('.pager').forEach(x=>x.remove());wrap.appendChild(node)}else{const q=MKX.find(x=>x.id===id);wrap.innerHTML='<p class=small>Not answered — try it now:</p>';const h=document.createElement('div');wrap.appendChild(h);rev.appendChild(wrap);renderQ(q,h,{})}
    rev.appendChild(wrap)});if(!missed.length)rev.innerHTML='<div class=card>No misses. Every item was fully correct.</div>'}
