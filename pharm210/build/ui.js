/* Topic picker (replaces native selects) + global search. */
function picker(id,{items,value,placeholder,onPick}){
  const cur=items.find(i=>i.v===value);
  return `<div class=pk id="pk-${id}"><button class=pk-btn type=button onclick="pkOpen('${id}')" aria-haspopup=listbox>
  ${cur?`<span class="pk-dot ${cur.cls||''}"></span><span class=pk-lab>${esc(cur.l)}</span>`:`<span class=pk-lab style="color:var(--muted)">${esc(placeholder)}</span>`}
  <svg class=pk-chev viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2.2><path d="M6 9l6 6 6-6"/></svg></button>
  <div class="pk-pop hidden" role=listbox><div class=pk-search><svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><circle cx=11 cy=11 r=7 /><path d="M20 20l-3.5-3.5"/></svg><input placeholder="Filter topics…" oninput="pkFilter('${id}',this.value)"></div>
  <div class=pk-list>${items.map(i=>i.group?`<div class=pk-g>${esc(i.group)}</div>`:`<button class="pk-it${i.v===value?' on':''}" data-v="${esc(i.v)}" data-t="${esc((i.l+' '+(i.s||'')).toLowerCase())}" onclick="pkPick('${id}',this.dataset.v)"><span class="pk-dot ${i.cls||''}"></span><span><b>${esc(i.l)}</b>${i.s?`<small>${esc(i.s)}</small>`:''}</span></button>`).join('')}</div></div></div>`}
const PK={};
function pkOpen(id){const pop=document.querySelector(`#pk-${id} .pk-pop`);const open=pop.classList.contains('hidden');document.querySelectorAll('.pk-pop').forEach(p=>{p.classList.add('hidden');p.parentElement.classList.remove('open')});if(open)pop.parentElement.classList.add('open');
  if(open){pop.classList.remove('hidden');const inp=pop.querySelector('input');inp.value='';pkFilter(id,'');setTimeout(()=>inp.focus(),10)}}
function pkFilter(id,q){q=q.toLowerCase().trim();const list=document.querySelector(`#pk-${id} .pk-list`);
  list.querySelectorAll('.pk-it').forEach(b=>b.classList.toggle('hidden',!!q&&!b.dataset.t.includes(q)));
  list.querySelectorAll('.pk-g').forEach(g=>{let n=g.nextElementSibling,any=false;while(n&&!n.classList.contains('pk-g')){if(!n.classList.contains('hidden'))any=true;n=n.nextElementSibling}g.classList.toggle('hidden',!any)})}
function pkPick(id,v){document.querySelector(`#pk-${id} .pk-pop`).classList.add('hidden');if(PK[id])PK[id](v)}
document.addEventListener('click',e=>{if(!e.target.closest('.pk'))document.querySelectorAll('.pk-pop').forEach(p=>p.classList.add('hidden'))});
function topicItems(pred,{all}={}){const out=all?[{v:'',l:all}]:[];CH_ORDER.forEach(ch=>{const ts=G.filter(t=>t.ch===ch&&inFilter(t)&&(!pred||pred(t)));if(!ts.length)return;
  out.push({group:CH[ch].name});ts.forEach(t=>out.push({v:t.id,l:t.title,s:label(t),cls:CH[ch].cls}))});return out}

/* ---------- Global search ---------- */
let SIDX=null;
const strip=h=>String(h).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
function buildIndex(){SIDX=[];
  G.forEach(t=>SIDX.push({kind:'Guide',title:t.title,ch:t.ch,sub:label(t),go:'topic-'+t.id,text:strip(t.kc+' '+t.body)}));
  if(typeof CMP!=='undefined')CMP.forEach(g=>SIDX.push({kind:'Compare',title:g.title,ch:g.ch,sub:g.conds.join(' · '),go:'compare-'+g.id,
    text:strip(g.conds.join(' ')+' '+Object.values(g.cells).flat(2).join(' ')+' '+g.recall.flat().join(' '))}))}
function doSearch(q){if(!SIDX)buildIndex();q=q.trim();const box=$('#sres');if(q.length<2){box.classList.add('hidden');return}
  const terms=q.toLowerCase().split(/\s+/);
  const hits=SIDX.map(e=>{const T=e.text.toLowerCase(),ti=e.title.toLowerCase();if(!terms.every(w=>T.includes(w)||ti.includes(w)))return null;
    let sc=terms.reduce((a,w)=>a+(ti.includes(w)?10:0)+Math.min(5,T.split(w).length-1),0);const p=T.indexOf(terms[0]);
    const st=Math.max(0,p-60),snip=(st?'…':'')+e.text.slice(st,st+170)+'…';return{e,sc,snip}}).filter(Boolean).sort((a,b)=>b.sc-a.sc).slice(0,12);
  const mark=s=>{let h=esc(s);terms.forEach(w=>{if(w.length>1)h=h.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>')});return h};
  box.innerHTML=hits.length?hits.map(h=>`<button class=sr-it onclick="goSearch('${h.e.go}','${esc(terms[0]).replace(/'/g,'')}')"><span class=sr-top><span class="pill ${CH[h.e.ch].cls}">${CH[h.e.ch].tag}</span><span class=pill>${h.e.kind}</span><b>${mark(h.e.title)}</b></span><small>${mark(h.snip)}</small></button>`).join(''):`<div class=sr-none>No matches for "${esc(q)}"</div>`;
  box.classList.remove('hidden')}
function goSearch(go,term){$('#sres').classList.add('hidden');document.body.classList.remove('sopen');location.hash=go;
  setTimeout(()=>{const root=$('#main');const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){const i=n.nodeValue.toLowerCase().indexOf(term);if(i>=0&&!n.parentElement.closest('.rc-a')){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+term.length);const m=document.createElement('mark');m.className='hitflash';r.surroundContents(m);m.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(()=>m.classList.add('fade'),2200);break}}},80)}
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();openSearch()}if(e.key==='Escape'){const pk=document.querySelector('.pk-pop:not(.hidden)');if(pk){pk.classList.add('hidden');pk.parentElement.classList.remove('open');pk.parentElement.querySelector('.pk-btn').focus()}$('#sres')&&$('#sres').classList.add('hidden');document.body.classList.remove('sopen')}});
function openSearch(){document.body.classList.add('sopen');setTimeout(()=>$('#sq').focus(),10)}
document.addEventListener('click',e=>{if(!e.target.closest('.search')&&$('#sres'))$('#sres').classList.add('hidden')});

PK.fgj=v=>{const e=document.getElementById('fg-t-'+v);if(e)e.scrollIntoView({behavior:'smooth'})};
