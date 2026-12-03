/* ---------- Glossary · tap-a-term · search upgrade (backlog #11, Lia 12/2) ----------
   ADR-7 (glossary + search):
   - Inline terms are added by a MutationObserver on #main, not by editing each view. Why: views are owned by many modules;
     one observer covers guide, compare-free text and every renderQ stem (including ones rendered after the view, e.g. quiz
     "Next"). Alternatives: patching route() (misses late renders; hashchange already holds the original reference) or
     editing every view (touches files other agents own). Trade-off: a DOM walk per render; bounded by first-occurrence-per-view.
   - Only .stem / .gbody / .kc text is underlined, never options, rationales, the mock exam, Code Run, rapid fire or triage
     (timed or graded-under-pressure views), so the glossary cannot hand over an answer. In question stems the popover shows the
     neutral definition only; the "why it matters" line (which can point toward a decision) shows in guides and the glossary.
   - Search extends the existing ui.js index (buildIndex/doSearch are reassigned, not duplicated) with glossary terms, question
     stems (QB/TR/SW/PM/XQ; MK excluded so mock items stay unseen) and NGN cases. Questions open alone in #qx-<id>.
     Alternative: a second search UI (rejected: two search boxes). Trade-off: index built once at idle (~1–2k entries). */
(function(){
  if(typeof GLOSS==='undefined')return;
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  GLOSS.forEach((g,i)=>{g.i=i;g.s=slug(g.t)});
  const BY={};GLOSS.forEach(g=>BY[g.s]=g);
  const reEsc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const ON=()=>store.get('glossOn',true);

  /* ---- matcher: two regexes (case-insensitive words, case-sensitive abbreviations) ---- */
  const ci=new Map(),cs=new Map();
  GLOSS.forEach(g=>{if(g.n)return;[g.t,...(g.a||[])].forEach(n=>{if(g.cs&&/[A-Z]/.test(n))cs.set(n,g);else ci.set(n.toLowerCase(),g)})});
  const mk=(keys,fl)=>keys.length?new RegExp('(?<![A-Za-z0-9])('+[...keys].sort((a,b)=>b.length-a.length).map(reEsc).join('|')+')(?![A-Za-z0-9])',fl):null;
  const RCI=mk([...ci.keys()],'gi'),RCS=mk([...cs.keys()],'g');

  /* ---- inline wrapping ---- */
  const SKIPV=new Set(['mock','mockrun','run','rapid','triage','break','glossary','more','burnsim']);
  const HOSTS='.stem,.gbody,.kc';
  const NOGO='.opt,.qbody,.qres,.qact,.rc-a,#runstage,a,button,select,textarea,input,label,mark,code,kbd,.gl-t,.pill,[data-nogl]';
  let used=new Set(),usedKey='';
  const view=()=>(location.hash.slice(1)||'home').split('-')[0];
  function wrapNode(n,inQ){const txt=n.nodeValue;if(txt.length<3)return;const hits=[];
    for(const [re,map,low] of [[RCI,ci,1],[RCS,cs,0]]){if(!re)continue;re.lastIndex=0;let m;
      while((m=re.exec(txt))){const g=map.get(low?m[1].toLowerCase():m[1]);if(g)hits.push({i:m.index,e:m.index+m[1].length,g})}}
    if(!hits.length)return;hits.sort((a,b)=>a.i-b.i||b.e-a.e);
    const frag=document.createDocumentFragment();let p=0,any=0;
    for(const h of hits){if(h.i<p||used.has(h.g.i))continue;used.add(h.g.i);any=1;
      if(h.i>p)frag.appendChild(document.createTextNode(txt.slice(p,h.i)));
      const s=document.createElement('span');s.className='gl-t';s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-haspopup','dialog');
      s.setAttribute('aria-expanded','false');s.dataset.g=h.g.i;if(inQ)s.dataset.q='1';s.textContent=txt.slice(h.i,h.e);frag.appendChild(s);p=h.e}
    if(!any)return;if(p<txt.length)frag.appendChild(document.createTextNode(txt.slice(p)));n.parentNode.replaceChild(frag,n)}
  function scan(){const k=location.hash;if(k!==usedKey){usedKey=k;used=new Set()}
    if(!ON()||SKIPV.has(view()))return;const main=document.getElementById('main');if(!main)return;
    main.querySelectorAll(HOSTS).forEach(el=>{if(el.dataset.gl)return;el.dataset.gl='1';
      if(el.parentElement&&el.parentElement.closest(HOSTS))return;if(el.closest(NOGO)||el.closest('.mock,.mk-run,[data-nogl]'))return;
      const inQ=el.classList.contains('stem');const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:t=>t.parentElement.closest(NOGO)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
      const nodes=[];let t;while((t=w.nextNode()))nodes.push(t);nodes.forEach(x=>wrapNode(x,inQ))})}
  let raf=0;const kick=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;scan()})};
  function unwrapAll(){document.querySelectorAll('#main .gl-t').forEach(s=>s.replaceWith(document.createTextNode(s.textContent)));
    document.querySelectorAll('#main [data-gl]').forEach(e=>delete e.dataset.gl);used=new Set()}

  /* ---- popover ---- */
  const DOM=typeof document!=='undefined'&&typeof document.createElement==='function'&&typeof matchMedia==='function';
  let pop=null;
  function mkPop(){pop=document.createElement('div');pop.className='gl-pop';pop.id='glpop';pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','false');pop.hidden=true;return pop}
  let cur=null,hideT=0,showT=0,shownAt=0;
  const pills=g=>g.ch.map(c=>`<span class="pill ${CH[c].cls}">Ch ${c}</span>`).join('');
  function show(el){clearTimeout(hideT);if(!pop)mkPop();const g=GLOSS[+el.dataset.g];if(!g)return;if(cur&&cur!==el)cur.setAttribute('aria-expanded','false');cur=el;
    pop.setAttribute('aria-label',g.t);
    pop.innerHTML=`<div class=gl-pop-h><b>${esc(g.t)}</b><span class=gl-pills>${pills(g)}</span><button class=gl-x aria-label="Close definition">✕</button></div><p>${esc(g.d)}</p>${g.w&&!el.dataset.q?`<p class=gl-why><b>Why it matters</b>${esc(g.w)}</p>`:''}<button class=gl-more>Open in glossary →</button>`;
    if(!pop.isConnected)document.body.appendChild(pop);pop.hidden=false;pop.classList.remove('in');el.setAttribute('aria-expanded','true');el.setAttribute('aria-controls','glpop');
    const r=el.getBoundingClientRect(),W=Math.min(340,innerWidth-16);pop.style.width=W+'px';
    let L=Math.max(8,Math.min(r.left+r.width/2-W/2,innerWidth-W-8));const H=pop.offsetHeight;let T=r.bottom+10,up=false;
    if(T+H>innerHeight-8&&r.top-H-10>8){T=r.top-H-10;up=true}
    pop.style.left=L+'px';pop.style.top=T+'px';pop.classList.toggle('up',up);pop.style.setProperty('--ax',Math.max(14,Math.min(W-14,r.left+r.width/2-L))+'px');
    requestAnimationFrame(()=>pop.classList.add('in'));shownAt=Date.now();
    pop.querySelector('.gl-x').onclick=e=>{e.stopPropagation();hide(true)};
    pop.querySelector('.gl-more').onclick=e=>{e.stopPropagation();hide();location.hash='glossary-'+g.s}}
  function hide(refocus){clearTimeout(showT);if(!pop||pop.hidden)return;pop.hidden=true;pop.classList.remove('in');if(cur){cur.setAttribute('aria-expanded','false');if(refocus)cur.focus()}cur=null}
  const hover=DOM?matchMedia('(hover:hover) and (pointer:fine)'):{matches:false};
  if(DOM){
  document.addEventListener('pointerover',e=>{if(!hover.matches)return;const t=e.target.closest&&e.target.closest('.gl-t');
    if(t){clearTimeout(hideT);clearTimeout(showT);showT=setTimeout(()=>show(t),140)}else if(e.target.closest&&e.target.closest('.gl-pop'))clearTimeout(hideT)});
  document.addEventListener('pointerout',e=>{if(!hover.matches)return;const t=e.target.closest&&(e.target.closest('.gl-t')||e.target.closest('.gl-pop'));
    if(t){clearTimeout(showT);hideT=setTimeout(()=>hide(),220)}});
  document.addEventListener('click',e=>{const t=e.target.closest('.gl-t');if(t){e.preventDefault();e.stopPropagation();if(cur===t&&pop&&!pop.hidden&&!hover.matches)hide();else show(t);return}
    if(!e.target.closest('.gl-pop'))hide()},true);
  document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.gl-t');
    if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(cur===t&&pop&&!pop.hidden)hide();else show(t)}
    else if(e.key==='Escape'&&pop&&!pop.hidden){hide(true)}});
  addEventListener('hashchange',()=>hide());addEventListener('resize',()=>hide());
  document.addEventListener('scroll',e=>{if(pop&&!pop.hidden&&Date.now()-shownAt>400&&!(e.target.closest&&e.target.closest('.gl-pop')))hide()},true);
  }

  /* ---- glossary view ---- */
  let glCh='all',glQ='';
  const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  function list(){const q=glQ.trim().toLowerCase();
    return GLOSS.filter(g=>(glCh==='all'||g.ch.includes(glCh))&&(!q||(g.t+' '+(g.a||[]).join(' ')+' '+g.d).toLowerCase().includes(q)))
      .sort((a,b)=>a.t.localeCompare(b.t,'en',{sensitivity:'base'}))}
  function hl(s){const q=glQ.trim();let h=esc(s);if(q.length>1)h=h.replace(new RegExp('('+reEsc(esc(q))+')','ig'),'<mark>$1</mark>');return h}
  function paint(){const L=list(),host=document.getElementById('gllist');if(!host)return;const by={};
    L.forEach(g=>{const k=/[a-z]/i.test(g.t[0])?g.t[0].toUpperCase():'#';(by[k]=by[k]||[]).push(g)});
    document.querySelectorAll('.gl-az button').forEach(b=>b.disabled=!by[b.dataset.l]);
    const cnt=document.getElementById('glcount');if(cnt)cnt.textContent=L.length===GLOSS.length?`${L.length} terms`:`${L.length} of ${GLOSS.length} terms`;
    let k=0;host.innerHTML=L.length?Object.keys(by).sort().map(l=>`<section class=gl-sec id="gl-L-${l}"><h3 class=gl-letter>${l}</h3><div class=gl-grid>${by[l].map(g=>`<article class=gl-card id="gl-${g.s}" style="--d:${Math.min(k++,24)*16}ms">
      <header><h4>${hl(g.t)}</h4><span class=gl-pills>${pills(g)}</span></header><p>${hl(g.d)}</p>${g.w?`<p class=gl-why><b>Why it matters</b>${esc(g.w)}</p>`:''}${g.a&&g.a.length?`<small class=gl-aka>Also: ${g.a.map(esc).join(' · ')}</small>`:''}</article>`).join('')}</div></section>`).join('')
      :`<div class="card gl-empty"><b>No terms match "${esc(glQ)}"</b><span>Try another spelling, or search the whole lab.</span><button class="btn primary" onclick="openSearch();var s=document.getElementById('sq');s.value=${JSON.stringify(glQ).replace(/"/g,'&quot;')};doSearch(s.value)">Search the whole lab</button></div>`}
  let ft=0;
  window.glFilter=v=>{glQ=v;clearTimeout(ft);ft=setTimeout(paint,60)};
  window.glChip=c=>{glCh=c;document.querySelectorAll('.gl-chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));paint()};
  window.glJump=l=>{const e=document.getElementById('gl-L-'+l);if(e)e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})};
  window.glToggle=v=>{store.set('glossOn',v);if(v)kick();else unwrapAll()};
  VIEWS.glossary=()=>`<div class="sec-h gl-head"><h2>Glossary</h2><p>Medical terms used in this lab, in plain language. Tap any <span class=gl-demo>dotted word</span> in a guide or question to see its definition.</p></div>
   <div class="card gl-bar">
    <div class=gl-find><svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 aria-hidden=true><circle cx=11 cy=11 r=7 /><path d="M20 20l-3.5-3.5"/></svg>
     <input id=glq type=search placeholder="Filter terms: varices, eschar, lipase…" autocomplete=off value="${esc(glQ)}" oninput="glFilter(this.value)" aria-label="Filter glossary terms"><span id=glcount class=gl-count></span></div>
    <div class=gl-row><div class=gl-chips role=group aria-label="Chapter">${[['all','All'],['50','Ch 50 Liver'],['51','Ch 51 Biliary & Pancreas'],['21','Ch 21 Skin & Burns']].map(([c,l])=>`<button data-c=${c} class="${c==='all'?'':'c'+c}" aria-pressed=${glCh===c} onclick="glChip('${c}')">${l}</button>`).join('')}</div>
     <div class=gl-tools><label class=gl-toggle title="Underline glossary terms in guides and question stems"><input type=checkbox ${ON()?'checked':''} onchange="glToggle(this.checked)"><span>Underline terms</span></label>
     <button class="btn gl-sbtn" onclick="openSearch()"><svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 aria-hidden=true><circle cx=11 cy=11 r=7 /><path d="M20 20l-3.5-3.5"/></svg>Search everything <kbd>Ctrl K</kbd></button></div></div>
   </div>
   <nav class=gl-az aria-label="Jump to letter">${AZ.map(l=>`<button data-l=${l} onclick="glJump('${l}')">${l}</button>`).join('')}</nav>
   <div id=gllist class=gl-list></div>`;
  VIEWS.glossary.after=arg=>{paint();if(arg&&BY[arg]){const g=BY[arg];if(!list().includes(g)){glQ='';glCh='all';const i=document.getElementById('glq');if(i)i.value='';
      document.querySelectorAll('.gl-chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==='all'));paint()}
    const c=document.getElementById('gl-'+arg);if(c){c.scrollIntoView({block:'center'});c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),2400)}}};

  /* ---- single question from search ---- */
  const POOLS=[['QB','Quiz bank'],['TR','Check yourself'],['SW','Spin wheel'],['PM','Patient of the moment'],['XQ','Practice']];
  function pool(n){try{return {QB,TR,SW,PM,XQ}[n]||[]}catch(e){return[]}}
  function findQ(id){for(const [n,l] of POOLS){const q=pool(n).find(x=>x.id===id);if(q)return{q,pool:l}}return null}
  VIEWS.qx=id=>{const r=findQ(id);if(!r)return `<div class=card><h3>Question not found</h3><p>It may have been rewritten. <a href="#quiz">Open the quiz bank</a>.</p></div>`;
    const t=TOPIC(r.q.tp);return `<div class=gl-qx-h><button class=btn onclick="history.length>1?history.back():location.hash='home'">← Back</button><span class=pill>${esc(r.pool)}</span>${t?`<a class=gl-qx-t href="#topic-${t.id}">Review topic: ${esc(t.title)} →</a>`:''}</div><div id=qxhost></div>`};
  VIEWS.qx.after=id=>{const r=findQ(id),h=document.getElementById('qxhost');if(r&&h)renderQ(r.q,h,{counter:'Opened from search'})};

  /* ---- search: extend index + grouped, keyboard-navigable results ---- */
  if(typeof buildIndex==='function'&&typeof doSearch==='function'){
    const baseIndex=buildIndex;
    const plain=h=>strip(String(h||'')).replace(/\{\d+\}/g,'___');
    buildIndex=function(){baseIndex();const seen=new Set();
      GLOSS.forEach(g=>SIDX.push({kind:'Term',title:g.t,ch:g.ch.length===1?g.ch[0]:'',go:'glossary-'+g.s,text:[g.t,...(g.a||[])].join(' ')+' · '+g.d,def:g.d}));
      POOLS.forEach(([n,l])=>pool(n).forEach(q=>{if(!q||!q.id||seen.has(q.id))return;seen.add(q.id);const t=TOPIC(q.tp);
        const txt=plain(q.stem)+' '+plain(q.s);if(txt.trim().length<8)return;
        SIDX.push({kind:'Question',title:txt.slice(0,96)+(txt.length>96?'…':''),ch:t?t.ch:'',sub:l+(t?' · '+t.title:''),go:'qx-'+q.id,text:txt})}));
      if(typeof NGN!=='undefined')NGN.forEach(c=>{const t=TOPIC(c.tp);const st=[];JSON.stringify(c,(k,v)=>{if(k==='stem'&&typeof v==='string')st.push(plain(v));return v});
        SIDX.push({kind:'Case',title:c.title||c.id,ch:t?t.ch:'',sub:'NGN case'+(c.who?' · '+c.who:''),go:'case-'+c.id,text:(c.title||'')+' '+st.join(' ')})})};
    const ORDER=[['Term','Glossary',4],['Guide','Guide',5],['Compare','Compare',3],['Question','Questions',6],['Case','NGN cases',3]];
    let dt=0;
    function run(q){if(!SIDX)buildIndex();q=q.trim();const box=$('#sres');if(!box)return;if(q.length<2){box.classList.add('hidden');return}
      const terms=q.toLowerCase().split(/\s+/).filter(Boolean),ql=q.toLowerCase();
      const hits=SIDX.map(e=>{const T=e.text.toLowerCase(),ti=e.title.toLowerCase();if(!terms.every(w=>T.includes(w)||ti.includes(w)))return null;
        let sc=terms.reduce((a,w)=>a+(ti.includes(w)?10:0)+Math.min(5,T.split(w).length-1),0);if(ti===ql)sc+=40;else if(ti.startsWith(ql))sc+=15;
        const src=e.def||e.text,p=Math.max(0,src.toLowerCase().indexOf(terms[0]));const st=e.def?0:Math.max(0,p-60);const snip=(st?'…':'')+src.slice(st,st+170)+(src.length>st+170?'…':'');return{e,sc,snip}}).filter(Boolean);
      const mark=s=>{let h=esc(s);terms.forEach(w=>{if(w.length>1)h=h.replace(new RegExp('('+reEsc(esc(w))+')','ig'),'<mark>$1</mark>')});return h};
      const key=esc(terms[0]).replace(/'/g,'');let html='',n=0;
      ORDER.forEach(([k,lab,cap])=>{const g=hits.filter(h=>h.e.kind===k).sort((a,b)=>b.sc-a.sc);if(!g.length)return;
        html+=`<div class=sr-g role=presentation>${lab}<span>${g.length>cap?cap+' of '+g.length:g.length}</span></div>`+g.slice(0,cap).map(h=>`<button class="sr-it${n++===0?' act':''}" role=option onclick="goSearch('${h.e.go}','${h.e.kind==='Question'||h.e.kind==='Case'?'':key}')"><span class=sr-top>${h.e.ch&&CH[h.e.ch]?`<span class="pill ${CH[h.e.ch].cls}">Ch ${h.e.ch}</span>`:''}${k==='Term'?'<span class="pill sr-term">Term</span>':h.e.sub&&k!=='Guide'?`<span class=pill>${esc(h.e.sub.split(' · ')[0])}</span>`:''}<b>${mark(h.e.title)}</b></span><small>${mark(h.snip)}</small></button>`).join('')});
      box.setAttribute('role','listbox');box.innerHTML=html||`<div class=sr-none>No matches for "${esc(q)}"</div>`;box.classList.remove('hidden')}
    doSearch=function(q){clearTimeout(dt);dt=setTimeout(()=>run(q),70)};
    const gs=goSearch;goSearch=function(go,term){if(!term){$('#sres').classList.add('hidden');document.body.classList.remove('sopen');location.hash=go;return}gs(go,term)};
    if(DOM)document.addEventListener('keydown',e=>{if(!e.target||e.target.id!=='sq')return;const box=$('#sres');if(!box||box.classList.contains('hidden'))return;
      const it=[...box.querySelectorAll('.sr-it')];if(!it.length)return;let i=it.findIndex(x=>x.classList.contains('act'));
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();i=(i+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;it.forEach(x=>x.classList.remove('act'));it[i].classList.add('act');it[i].scrollIntoView({block:'nearest'})}
      else if(e.key==='Enter'){e.preventDefault();(it[i]||it[0]).click()}});
    if(DOM){const pre=()=>{if(!SIDX)buildIndex()};let ok=false;if(typeof window.requestIdleCallback==='function'){try{window.requestIdleCallback(pre,{timeout:2500});ok=true}catch(e){}}if(!ok)setTimeout(pre,1200)}}

  /* ---- rail entry (template.html owned elsewhere: inject, like addBurnSim) ---- */
  function addRail(){const rail=document.querySelector('nav.rail');if(!rail||rail.querySelector('button[data-v=glossary]'))return;
    const b=document.createElement('button');b.title='Glossary';b.dataset.v='glossary';b.setAttribute('onclick',"location.hash='glossary'");
    b.innerHTML=`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 aria-hidden=true><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M9.5 11l2-5 2 5M10.2 9.4h2.6"/></svg><span>Glossary</span>`;
    const prac=[...rail.querySelectorAll('.sep')].find(s=>/practice/i.test(s.textContent));if(prac)rail.insertBefore(b,prac);else rail.appendChild(b);
    b.setAttribute('aria-current',view()==='glossary'?'page':'false')}
  function start(){addRail();const m=document.getElementById('main');if(m)new MutationObserver(kick).observe(m,{childList:true,subtree:true});kick()}
  if(DOM){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()}
})();
