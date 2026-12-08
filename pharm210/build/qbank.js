/* Quiz bank view. Pool: QB (array of items). */
const QB=[],TR=[],MK=[],MKX=[],XQ=[];
let QBS=null; // session {list:[ids], i, score, max, mode, tp}
function qbPool(mode,tp){let p=QB.filter(q=>{const t=TOPIC(q.tp);return t&&inFilter(t)&&(!tp||q.tp===tp)});
  if(mode==='missed')p=p.filter(q=>QRES[q.id]&&QRES[q.id][0]<QRES[q.id][1]);
  if(mode==='unseen')p=p.filter(q=>!QRES[q.id]);
  return p}
VIEWS.quiz=()=>{const all=qbPool('all',QBTP),missed=qbPool('missed',QBTP),unseen=qbPool('unseen',QBTP);
  const seen=all.filter(q=>QRES[q.id]);const pct=seen.length?Math.round(100*seen.reduce((a,q)=>a+QRES[q.id][0],0)/seen.reduce((a,q)=>a+QRES[q.id][1],0)):0;
  return `<div class=sec-h><h2>Quiz bank</h2><p>ATI/NCLEX-level items for every blueprint topic. Answer order is shuffled every time.</p></div>
  <div class=summary><div class=stat><b>${all.length}</b><small>items in current filter</small></div><div class=stat><b>${seen.length}</b><small>answered</small></div><div class=stat><b>${pct}%</b><small>score on answered</small></div><div class=stat><b>${missed.length}</b><small>to redo</small></div></div>
  <div class="card qbar"><label class=fld-lab>Topic</label>${picker('qbtp',{items:topicItems(t=>QB.some(q=>q.tp===t.id),{all:'All topics in filter'}),value:QBTP,placeholder:'All topics in filter'})}<div class=qbtns>
  <button class="btn primary" onclick="qbStart('all')">Start (${all.length})</button><button class=btn onclick="qbStart('unseen')">Unseen first (${unseen.length})</button><button class=btn onclick="qbStart('missed')" ${missed.length?'':'disabled'}>Redo what I missed (${missed.length})</button></div></div>
  <div id=qbhost></div>`};
let QBTP='';PK.qbtp=v=>{QBTP=v;route()};
function qbStart(mode){const tp=QBTP;let list=qbPool(mode,tp);
  if(mode==='all')list=shuffle(list);if(!list.length){$('#qbhost').innerHTML='<div class=card>Nothing to show for that choice.</div>';return}
  QBS={list:list.map(q=>q.id),i:0,s:0,m:0};qbShow()}
function qbShow(){const host=$('#qbhost');if(!QBS)return;
  if(QBS.i>=QBS.list.length){host.innerHTML=`<div class=card><h3>Set complete</h3><p>Score ${QBS.s}/${QBS.m} (${QBS.m?Math.round(100*QBS.s/QBS.m):0}%).</p><button class="btn primary" onclick="route()">Back to quiz bank</button></div>`;return}
  const q=QB.find(x=>x.id===QBS.list[QBS.i]);host.innerHTML=`<div class=progressbar><i style="width:${100*QBS.i/QBS.list.length}%"></i></div><div id=qbq style="margin-top:12px"></div>`;
  renderQ(q,$('#qbq'),{counter:`${QBS.i+1} of ${QBS.list.length}`,onDone:(s,m)=>{QBS.s+=s;QBS.m+=m;
    const n=document.createElement('div');n.className='pager';n.innerHTML=`<span></span><button class="btn primary" onclick="QBS.i++;qbShow();document.getElementById('main').scrollTop=0">Next →</button>`;$('#qbq').appendChild(n)}})}

/* ---------- TOPIC REVIEW ("Check yourself") on each guide topic ---------- */
function trSection(tid){const qs=TR.filter(q=>q.tp===tid);if(!qs.length)return'';
  return `<section class="card trsec"><div class=trhead><b class=lab>Check yourself</b><span class=s>${qs.length} questions written only for this topic — not repeated in the quiz bank, wheel or monitor</span></div>${qs.map((q,i)=>`<div class=trq id="trq-${q.id}"></div>`).join('')}</section>`}
VIEWS.topic.after=(tid)=>{const qs=TR.filter(q=>q.tp===tid);qs.forEach((q,i)=>{const h=document.getElementById('trq-'+q.id);if(h)renderQ(q,h,{counter:`Check ${i+1} of ${qs.length}`})})};

/* The question card pill from qengine.js prints the internal chapter slot; show the lecture chapter instead. */
{const base=renderQ;renderQ=function(q,host,opts){const uid=base(q,host,opts);const t=TOPIC(q.tp);const p=t&&document.querySelector('#'+uid+' .qmeta .pill');if(p)p.textContent=chTag(t)+' · '+label(t);return uid}}
