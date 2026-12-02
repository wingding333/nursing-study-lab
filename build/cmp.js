/* Comparison Matrix (Lia's format) + Clinical Judgment active-recall block. */
const CMP=[];
const CMPCOLS=[['patho','Patho & Triggers'],['cues','Hallmark Cues & Labs'],['act','Priority Nursing Actions'],['meds','Key Meds & Titration'],['comp','Complications & Red Flags'],['teach','Patient Teaching']];
const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
VIEWS.compare=(id)=>{if(id){const g=CMP.find(x=>x.id===id);if(g)return cmpPage(g)}
  const chs=CH_ORDER.filter(ch=>filter==='all'||filter===ch);
  return `<div class=sec-h><h2>Comparison Matrix</h2><p>Look-alike conditions side by side. Each page ends with a Clinical Judgment self-test.</p></div>`+
  chs.map(ch=>`<div class="chhead ch${ch}"><span class=dot></span><h2 style="font-size:18px">${CH[ch].name}</h2></div><div class=tl>${CMP.filter(g=>g.ch===ch).map(g=>`<button class="tcard ch${ch}" onclick="location.hash='compare-${g.id}'"><span class=top><span class="pill ${CH[ch].cls}">${g.bps.map(n=>'#'+n).join(' ')}</span><span class=pill>${g.conds.length} conditions</span></span><b>${esc(g.title)}</b><p>${g.conds.map(esc).join(' · ')}</p></button>`).join('')}</div>`).join('')};
const KC=['#4F46E5','#0D9488','#D97706','#DB2777','#2563EB'];
let CMPTAB=store.get('cmptab','glance');
function setCmpTab(t){CMPTAB=t;store.set('cmptab',t);route()}
function cmpPage(g){const i=CMP.indexOf(g),prev=CMP[i-1],next=CMP[i+1],n=g.conds.length;const gl=GL[g.id];
  const kv=ci=>`--k:${KC[ci%KC.length]}`;
  const legend=`<div class=klegend>${g.conds.map((c,ci)=>`<span class=kchip style="${kv(ci)}"><i></i>${esc(c)}</span>`).join('')}</div>`;
  const tabs=`<div class=ctabs role=tablist>${[['glance','At a glance'],['full','Full matrix'],['recall','Self-test']].map(([k,l])=>`<button role=tab aria-selected="${CMPTAB===k}" onclick="setCmpTab('${k}')">${l}</button>`).join('')}</div>`;
  let body='';
  if(CMPTAB==='glance'&&gl){
    body=`<div class=glance style="--n:${n}"><div class="grow ghead"><div class=glab></div>${g.conds.map((c,ci)=>`<div class=gh style="${kv(ci)}">${esc(c)}</div>`).join('')}</div>`+
    gl.rows.map((r,ri)=>`<div class=grow><div class=glab>${esc(r)}</div>${g.conds.map((c,ci)=>`<div class=gt style="${kv(ci)}"><small>${esc(c)}</small><b>${gl.v[ci][ri]}</b></div>`).join('')}</div>`).join('')+`</div>
    <p class=gnote>Tap <b>Full matrix</b> for every detail with slide numbers, or <b>Self-test</b> to quiz yourself.</p>`}
  else if(CMPTAB==='recall'){
    body=`<div class="card recall"><div class=sec-h><h2>Clinical Judgment: active recall</h2><p>Answer out loud, then tap to check.</p></div>
    <div class=rbtns><button class=btn onclick="document.querySelectorAll('.rc-a').forEach(e=>e.classList.add('show'))">Reveal all</button><button class=btn onclick="document.querySelectorAll('.rc-a').forEach(e=>e.classList.remove('show'))">Hide all</button></div>
    <div class=rgrid><div class=rh>Prompt</div><div class=rh>Answer</div>${g.recall.map(([q,a])=>`<div class=rc-q>${q}</div><button class=rc-a onclick="this.classList.toggle('show')"><span>${a}</span></button>`).join('')}</div></div>`}
  else{
    const head=`<tr><th class=sh>Section</th>${g.conds.map((c,ci)=>`<th class=kh style="${kv(ci)}">${esc(c)}</th>`).join('')}</tr>`;
    const rows=CMPCOLS.map(([k,lab])=>`<tr><th class=sh>${lab}</th>${g.cells[k].map((cell,ci)=>`<td class=kc2 style="${kv(ci)}" data-c="${esc(g.conds[ci])}">${ul(cell)}</td>`).join('')}</tr>`).join('');
    body=`<div class=cmpwrap><table class=cmpt>${head}${rows}</table></div>${g.note?`<div class="card gbody" style="padding:16px 20px">${g.note}</div>`:''}`}
  return `<article><span class="pill ${CH[g.ch].cls}">${CH[g.ch].name} · Blueprint ${g.bps.map(n=>'#'+n).join(', ')}</span><h1 style="margin-top:8px;font-size:26px">${esc(g.title)}</h1>${g.sub?`<p style="color:var(--muted);margin:6px 0 0">${g.sub}</p>`:''}</article>
  ${legend}${tabs}${body}
  <div class=pager>${prev?`<button class=btn onclick="location.hash='compare-${prev.id}'">← ${esc(prev.title.slice(0,40))}</button>`:'<span></span>'}${next?`<button class=btn onclick="location.hash='compare-${next.id}'">${esc(next.title.slice(0,40))} →</button>`:'<span></span>'}</div>`}
