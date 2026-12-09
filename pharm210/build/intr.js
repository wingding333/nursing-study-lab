/* ---------- Mixed shift interruptions: incoming phone-call design ---------- */
const Intr=(()=>{
  const KIND={calllight:['Call light','#F59E0B','M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM9.5 19a2.5 2.5 0 0 0 5 0'],
    alarm:['Monitor alarm','#EF4444','M2 12h4l2-5 4 10 2-5h8'],lab:['Lab','#8B5CF6','M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3'],
    family:['Family','#0EA5E9','M8 8a3 3 0 1 0 0-.1M16 9a2.5 2.5 0 1 0 0-.1M3 20c0-3 2.5-5 5-5s5 2 5 5M13 20c.3-2.4 1.6-4 3.5-4s3.5 1.6 3.5 4'],
    coworker:['Coworker','#10B981','M12 8a3.5 3.5 0 1 0 0-.1M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5'],charge:['Charge nurse','#6366F1','M12 8a3.5 3.5 0 1 0 0-.1M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5M17 4l1.5 1.5L21 3'],
    pacu:['PACU','#14B8A6','M4 18h16M6 18V9h12v9M9 12h6'],pharmacy:['Pharmacy','#EC4899','M7 14l7-7a3.5 3.5 0 0 1 5 5l-7 7a3.5 3.5 0 0 1-5-5zM10.5 10.5l3 3'],
    ed:['Emergency dept','#DC2626','M12 5v14M5 12h14']};
  const CHO={go:'Go now',finish:'Finish my task first',delegate:'Delegate',decline:'Decline'};
  /* Pacing (backlog #5): 'low' (default) = roughly half as often as the original cadence; 'normal' = original (every 3-5 answers, 3 min reading). */
  const chSlotTag=ch=>(typeof CH!=='undefined'&&CH[ch]&&CH[ch].tag)?CH[ch].tag:'Ch '+ch;
  const pace=()=>store.get('intrPace','low')==='normal'?'normal':'low';
  const gap=()=>pace()==='normal'?3+Math.floor(Math.random()*3):7+Math.floor(Math.random()*4);
  const readMs=()=>pace()==='normal'?180000:360000;
  let on=store.get('intrOn',true),count=0,next=gap(),open=false,timer=null;
  let seen=new Set(store.get('intrSeen',[])),miss=new Set(store.get('intrMiss',[]));
  const active=()=>on&&INTR.length>0;
  /* Section-specific content (backlog #3): chapter of an item comes from its src ("Ch 50 S14"); active chapter from the 1-chapter filter, then the route (guide-ch21, topic-<id>, any arg starting with a chapter number). */
  const itemCh=it=>{if(it.ch)return it.ch;const m=String(it.src||'').match(/Ch\s*(\d+)/);if(!m)return null;return (typeof LEC!=='undefined'&&LEC[m[1]])?LEC[m[1]].slot:m[1]};
  function activeCh(){const h=location.hash.slice(1)||'home',i=h.indexOf('-'),v=i<0?h:h.slice(0,i),a=i<0?'':h.slice(i+1);
    if(v==='topic'&&typeof G!=='undefined'){const t=G.find(x=>x.id===a);if(t)return t.ch}
    let m=a.match(/^(?:ch)?(50|51|21)(?!\d)/);if(m)return m[1];
    if(typeof filter!=='undefined'&&filter!=='all')return filter;return null}
  const poolFor=ch=>{const c=ch?INTR.filter(x=>itemCh(x)===ch):[];return c.length?c:INTR};
  function pick(){const P=poolFor(activeCh());const m=P.filter(x=>miss.has(x.id));if(m.length&&Math.random()<.6)return m[Math.floor(Math.random()*m.length)];
    let u=P.filter(x=>!seen.has(x.id));if(!u.length){P.forEach(x=>seen.delete(x.id));store.set('intrSeen',[...seen]);u=P}return u[Math.floor(Math.random()*u.length)]}
  function icon(k){const d=KIND[k]||KIND.coworker;return `<svg viewBox="0 0 24 24" width=30 height=30 fill=none stroke="#fff" stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="${d[2]}"/></svg>`}
  function ring(it){if(open)return;open=true;try{window.LabAudio&&window.LabAudio.onInterrupt&&window.LabAudio.onInterrupt(it)}catch(e){}const k=KIND[it.kind]||KIND.coworker;
    const ov=document.createElement('div');ov.className='callov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Incoming call');
    ov.innerHTML=`<div class=callcard style="--k:${k[1]}"><div class=call-top><span class=call-live>● INCOMING CALL</span><span class=call-shift>Shift interruption</span></div>
      <div class=call-ava><span class=rg></span><span class="rg r2"></span><span class=ava>${icon(it.kind)}</span></div>
      <div class=call-from>${esc(it.from)}</div><div class=call-unit>${esc(it.unit)}</div>${k[0]!==it.from?`<div class=call-kind>${k[0]}</div>`:''}
      <div class=call-body id=callbody><div class=call-btns><button class="cbtn ans" id=callans aria-label="Answer"><svg viewBox="0 0 24 24" width=26 height=26 fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg></button></div><div class=call-hint>Answer</div></div></div>`;
    const back=document.activeElement;
    ov.close=()=>{ov.remove();open=false;if(back&&back.isConnected&&back.focus)back.focus({preventScroll:true})};
    ov.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();ov.close();return}if(e.key!=='Tab')return;const f=[...ov.querySelectorAll('button')];if(!f.length)return;const a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}};
    document.body.appendChild(ov);const b=ov.querySelector('#callans');b.focus();
    b.onclick=()=>{const body=ov.querySelector('#callbody');ov.querySelector('.callcard').classList.add('live');
      body.innerHTML=`<div class=call-msg>“${esc(it.msg)}”</div><div class=call-q>What do you do?</div><div class=call-opts>${Object.keys(CHO).map(c=>`<button class="copt" data-c=${c}>${CHO[c]}</button>`).join('')}</div>`;
      body.querySelectorAll('.copt').forEach(x=>x.onclick=()=>answer(it,x.dataset.c,ov));body.querySelector('.copt').focus()}}
  function answer(it,c,ov){const ok=c===it.best;seen.add(it.id);store.set('intrSeen',[...seen]);ok?miss.delete(it.id):miss.add(it.id);store.set('intrMiss',[...miss]);
    const body=ov.querySelector('#callbody');
    body.innerHTML=`<div class="call-verdict ${ok?'ok':'no'}">${ok?'✓ Good call':'✗ Not the best call'}</div>
      <div class="call-wait ${it.urgent?'nw':'w'}">${it.urgent?'This one could not wait':'This one could wait'}</div>
      <div class=call-why><p><b>You chose “${CHO[c]}”:</b> ${it.why[c]}</p>${ok?'':`<p><b>Best: “${CHO[it.best]}”:</b> ${it.why[it.best]}</p>`}<p class=call-src>Source: ${esc(it.src)}</p></div>
      <button class="btn primary call-close" id=callclose>Back to work</button>`;
    const cl=ov.querySelector('#callclose');cl.focus();cl.onclick=()=>ov.close()}
  function fire(){if(!active()||open)return;ring(pick())}
  function tick(){if(!active())return;count++;if(count>=next){count=0;next=gap();setTimeout(fire,900)}}
  function readTimer(){clearInterval(timer);timer=setInterval(()=>{const v=(location.hash.slice(1)||'home').split('-')[0];if(['guide','topic','full','compare'].includes(v)&&document.visibilityState==='visible')fire()},readMs())}
  function paint(){const b=document.getElementById('intrbtn');if(!b)return;const ch=activeCh();
    b.disabled=false;b.setAttribute('aria-pressed',String(on));
    b.innerHTML=`<span class=idot></span><span class=lg>Interruptions: </span>${on?(ch&&poolFor(ch)!==INTR?'on · '+chSlotTag(ch):'on'):'off'}`}
  function setOn(v){on=!!v;store.set('intrOn',on);count=0;next=gap();paint();clearInterval(timer);if(on)readTimer()}
  function toggle(){setOn(!on)}
  function setPace(p){store.set('intrPace',p==='normal'?'normal':'low');count=0;next=gap();if(on)readTimer()}
  if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('hashchange',paint);
  readTimer();
  return {tick,fire,paint,toggle,setOn,setPace,pace,active,activeCh,poolFor,isOn:()=>on,seen:()=>seen.size,total:()=>INTR.length}})();
