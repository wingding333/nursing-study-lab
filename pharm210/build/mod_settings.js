/* ---------- Settings (backlog #6): one place for every preference ----------
   ADR: settings live in the existing n210e4:* localStorage keys (no new storage layer). Each control writes its key and
   calls the owning module's own API (Intr.setOn/setPace, Gx.setCalm/setGoal, applyTheme, LabCursor.set), so modules stay
   the source of truth and nothing here duplicates their logic. Alternative considered: a central settings object that
   modules read on every use — rejected because it would require edits across focus.js/app.js/run.js and re-plumbing.
   Trade-off: a module that caches a value at load (e.g. Code Run's mute) only picks the change up on its next start.
   New keys: intrPace 'low'|'normal', sound bool, cursor 'default'|'bubbles', breakMode 'alternate'|'circle'|'box'|'mandala',
   breakMin 5|10|15, landing <view>. */
const SET=(()=>{
  const LAND=[['home','Home'],['guide','Study guide'],['quiz','Quiz bank'],['mock','Mock exam'],['ngn','NGN cases'],['sim','Sim lab'],['run','Code Run'],['cram','Cram sheet'],['night','Night before'],['redo','Redo missed']];
  const PROGRESS=['gx','qres','reviewed','intrSeen','intrMiss','mockhist','ngndone','simdone','pmseen','runbest','rfbest','tribest','xbest','drills','meds','spun','cramflag'];
  let gErr=false,confirmReset=false;
  const reducedOS=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
  const get={
    intrOn:()=>typeof Intr!=='undefined'?Intr.isOn():store.get('intrOn',true),
    intrPace:()=>store.get('intrPace','low')==='normal'?'normal':'low',
    calm:()=>typeof Gx!=='undefined'?!!Gx.S.calm:false,
    theme:()=>store.get('theme',null)||'auto',
    sound:()=>store.get('sound',true)!==false,
    cursor:()=>store.get('cursor','default')==='bubbles'?'bubbles':'default',
    contrast:()=>A11Y.get('contrast'),
    textsize:()=>String(A11Y.get('text')),
    glare:()=>A11Y.get('glare'),
    easyread:()=>A11Y.get('read'),
    pointer:()=>A11Y.get('pointer'),
    breakMode:()=>store.get('breakMode','alternate'),
    breakMin:()=>String(store.get('breakMin',5)),
    goal:()=>String(typeof Gx!=='undefined'?Gx.S.goal:25),
    party:()=>!!store.get('runparty',false),
    guard:()=>typeof LabGuard!=='undefined'?LabGuard.isOn():true,
    landing:()=>store.get('landing','home')};
  const set={
    intrOn:v=>{typeof Intr!=='undefined'?Intr.setOn(v):store.set('intrOn',v)},
    intrPace:v=>{typeof Intr!=='undefined'?Intr.setPace(v):store.set('intrPace',v)},
    calm:v=>{if(typeof Gx!=='undefined')Gx.setCalm(v)},
    theme:v=>{store.set('theme',v==='auto'?null:v);if(typeof applyTheme==='function')applyTheme()},
    sound:v=>{store.set('sound',v);store.set('runmute',!v);try{window.LabAudio&&window.LabAudio.setEnabled&&window.LabAudio.setEnabled(v)}catch(e){}},
    cursor:v=>{store.set('cursor',v==='bubbles'?'bubbles':'default');if(typeof LabCursor!=='undefined')LabCursor.apply()},
    contrast:v=>{A11Y.set('contrast',v);if(typeof applyTheme==='function')applyTheme()},
    textsize:v=>A11Y.set('text',Number(v)),
    glare:v=>A11Y.set('glare',v),
    easyread:v=>A11Y.set('read',v),
    pointer:v=>{typeof LabCursor!=='undefined'?LabCursor.set(v):A11Y.set('pointer',v)},
    breakMode:v=>store.set('breakMode',v),
    breakMin:v=>store.set('breakMin',Number(v)),
    goal:v=>{if(typeof Gx!=='undefined'){Gx.S.goal=Number(v);store.set('gx',Gx.S);if(Gx.paintChip)Gx.paintChip()}},
    party:v=>store.set('runparty',v),
    guard:v=>{typeof LabGuard!=='undefined'?LabGuard.set(v):store.set('guard',v?'on':'off')},
    landing:v=>store.set('landing',v)};
  const IC={
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx=12 cy=12 r=3 />',
    bell:'<path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM9.5 19a2.5 2.5 0 0 0 5 0"/>',
    leaf:'<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7"/>',
    sun:'<circle cx=12 cy=12 r=4 /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sound:'<path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    pointer:'<path d="M5 3l14 7-6 2-2 6z"/><circle cx=18 cy=18 r=2.4 /><circle cx=14.5 cy=21 r=1.2 />',
    breath:'<circle cx=12 cy=12 r=8 /><circle cx=12 cy=12 r=4 />',
    target:'<circle cx=12 cy=12 r=9 /><circle cx=12 cy=12 r=5 /><circle cx=12 cy=12 r=1.5 />',
    run:'<circle cx=14 cy=4.5 r=2 /><path d="M9 21l3-6 3 3v4M7 12l3-4 4 1 3 3 3-1M11 8l1 7"/>',
    gear:'<circle cx=12 cy=12 r=3 /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    home:'<path d="M3 11l9-7 9 7M5 9.5V20h14V9.5"/>',
    reset:'<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/>'};
  const ic=k=>`<svg viewBox="0 0 24 24" width=20 height=20 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true>${IC[k]}</svg>`;
  const sw=(k,label)=>{const on=get[k]();return `<button class="st-sw" role=switch aria-checked="${on}" data-k=${k} aria-label="${esc(label)}"><span class=st-knob></span></button>`};
  const seg=(k,opts,label)=>{const cur=get[k]();return `<div class=st-seg role=radiogroup aria-label="${esc(label)}">${opts.map(([v,l])=>`<button role=radio aria-checked="${String(cur===v)}" data-k=${k} data-v="${v}">${l}</button>`).join('')}</div>`};
  const row=(title,desc,ctl,extra='')=>`<div class="st-row${extra}"><div class=st-txt><b>${title}</b>${desc?`<span>${desc}</span>`:''}</div><div class=st-ctl>${ctl}</div></div>`;
  const group=(icon,title,body,cls='')=>`<section class="card st-group ${cls}"><h3>${ic(icon)}<span>${title}</span></h3>${body}</section>`;
  function body(){const ion=get.intrOn(),calm=get.calm(),ch=typeof Intr!=='undefined'?Intr.activeCh():null;
    return `<div class=st-grid>
    ${group('eye','Accessibility',
      row('Contrast','Standard keeps the normal look. In a high-contrast mode the top-bar theme button cycles the three high-contrast modes.',seg('contrast',[['std','Standard'],['hcy','Yellow on black'],['hcd','High contrast dark'],['hcl','High contrast light']],'Contrast'),' st-wide')+
      row('Text size','100% is the normal size. Astigmatism guidance suggests 110–125%.',seg('textsize',[['100','100%'],['115','115%'],['130','130%'],['150','150%']],'Text size'),' st-wide')+
      row('Reduce glare','Solid surfaces. No blur, glows, text shadows, gradient text or background bubbles.',sw('glare','Reduce glare'))+
      row('Easier reading','Heavier text, wider spacing, underlined links, thicker focus outline.',sw('easyread','Easier reading'))+
      row('Large pointer with bubble trail','High-contrast pointer and trail. Mouse and trackpad. Stops in calm mode or with reduced motion.',sw('pointer','Large pointer with bubble trail')),'st-a11y')}
    ${group('bell','Shift interruptions',
      row('Interruptions','Incoming calls while you study. In a chapter, calls come from that chapter.',sw('intrOn','Interruptions'))+
      row('Pace','Low = about half as often (default).',seg('intrPace',[['low','Low'],['normal','Normal']],'Interruption pace'),ion?'':' st-off')+
      row('Try one now','',`<button class="btn st-test" data-act=test ${ion?'':'disabled'}>Ring a call</button>`,ion?'':' st-off'))}
    ${group('leaf','Motion & look',
      row('Calm mode','Stops background animation, bubbles and confetti.'+(reducedOS()?' Your device already asks for reduced motion.':''),sw('calm','Calm mode'))+
      row('Theme',get.contrast()==='std'?'':'Set by Contrast. Choose Standard to use Theme.',seg('theme',[['auto','Auto'],['light','Light'],['dark','Dark']],'Theme'),get.contrast()==='std'?'':' st-off')+
      row('Cursor','Soft bubbles trail your mouse. Mouse/trackpad only.',seg('cursor',[['default','Default'],['bubbles','Bubbles']],'Cursor style'),calm||reducedOS()||get.pointer()?' st-off':''))}
    ${group('breath','Breaks',
      row('Break visual','Alternate rotates breathing circle, box breathing and mandala.',seg('breakMode',[['alternate','Alternate'],['circle','Circle'],['box','Box'],['mandala','Mandala']],'Break visual'),' st-wide')+
      row('Break length','',seg('breakMin',[['5','5 min'],['10','10 min'],['15','15 min']],'Break length')))}
    ${group('target','Goals & sound',
      row('Daily goal','Questions per day.',seg('goal',[['15','15'],['25','25'],['40','40']],'Daily goal'))+
      row('Sound','Game and break audio.',sw('sound','Sound'))+
      row('Code Run party mode','Confetti and color bursts on streaks.',sw('party','Code Run party mode'))+
      row('Copy protection',(typeof LabGuard!=='undefined'&&LabGuard.isUnlocked()?'Unlocked. Blocks selecting, copying and right-click on study content.':'Locked. Enter the password to change this setting.')+(gErr?' <b style="color:var(--bad,#c62828)">Wrong password.</b>':''),
        typeof LabGuard!=='undefined'&&LabGuard.isUnlocked()?sw('guard','Copy protection')+` <button class=btn data-act=glock>Lock</button>`
        :`<span class=st-lock style="display:flex;gap:6px;align-items:center"><span aria-hidden=true>🔒</span><input type=password id=gpw autocomplete=off aria-label="Copy protection password" placeholder="Password" style="width:150px;padding:9px 12px;border-radius:10px;border:1px solid var(--line,#8886);background:transparent;color:inherit;font:inherit"><button class=btn data-act=gunlock>Unlock</button></span>`,' st-wide'))}
    ${group('home','Start-up',
      row('Open the lab on','',`<select class=st-sel data-k=landing aria-label="Default section">${LAND.map(([v,l])=>`<option value=${v}${get.landing()===v?' selected':''}>${l}</option>`).join('')}</select>`))}
    ${group('reset','Progress',
      confirmReset?`<div class=st-confirm role=alert><b>Erase XP, streaks, scores and question history?</b><span>Settings are kept. This cannot be undone.</span><div class=st-cbtns><button class="btn st-danger" data-act=doreset>Erase progress</button><button class=btn data-act=cancelreset>Cancel</button></div></div>`
      :row('Reset progress','XP, streaks, scores and seen/missed questions. Settings stay.',`<button class="btn st-danger-o" data-act=reset>Reset…</button>`),'st-dz')}
    </div>`}
  function view(){return `<div class=st-head><div class=st-hico>${ic('gear').replace('width=20 height=20','width=26 height=26')}</div><div><h1>Settings</h1><p>Shape the lab around how you study. Changes save instantly on this device.</p></div></div><div id=stroot>${body()}</div>`}
  function paint(){const r=document.getElementById('stroot');if(!r)return;const f=document.activeElement,key=f&&f.dataset?[f.dataset.k,f.dataset.v,f.dataset.act].join('|'):null;
    r.innerHTML=body();if(key){const el=[...r.querySelectorAll('[data-k],[data-act]')].find(e=>[e.dataset.k,e.dataset.v,e.dataset.act].join('|')===key);if(el)el.focus()}}
  function after(){const r=document.getElementById('stroot');if(!r)return;
    r.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!r.contains(b))return;
      if(b.dataset.act){const a=b.dataset.act;
        if(a==='gunlock'){const i=r.querySelector('#gpw');LabGuard.unlock(i?i.value:'').then(ok=>{gErr=!ok;paint();const f=r.querySelector(ok?'[data-k=guard]':'#gpw');if(f)f.focus()});return}
        if(a==='glock'){LabGuard.lock();gErr=false;paint();return}
        if(a==='test'){if(typeof Intr!=='undefined')Intr.fire();return}
        if(a==='reset'){confirmReset=true;paint();const d=r.querySelector('[data-act=cancelreset]');if(d)d.focus();return}
        if(a==='cancelreset'){confirmReset=false;paint();return}
        if(a==='doreset'){PROGRESS.forEach(k=>{try{localStorage.removeItem('n210e4:'+k)}catch(x){}});
          if(typeof Gx!=='undefined'){const keep={calm:Gx.S.calm,goal:Gx.S.goal};store.set('gx',{xp:0,days:[],daily:{},goal:keep.goal,best:0,calm:keep.calm})}
          confirmReset=false;location.hash='home';setTimeout(()=>location.reload(),60);return}}
      const k=b.dataset.k;if(!k||!set[k])return;
      if(b.getAttribute('role')==='switch')set[k](!get[k]());else if(b.dataset.v!=null)set[k](b.dataset.v);
      paint()});
    r.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='gpw'){e.preventDefault();const b=r.querySelector('[data-act=gunlock]');if(b)b.click()}});
    r.addEventListener('change',e=>{const s=e.target.closest('select[data-k]');if(s&&set[s.dataset.k]){set[s.dataset.k](s.value);paint()}})}
  /* Rail entry (self-injecting; runtime injection). Placed last, after the Rest group. */
  function addNav(){const rail=document.querySelector('nav.rail');if(!rail||typeof rail.querySelector!=='function'||rail.querySelector('button[data-v=settings]'))return;
    const btn=document.createElement('button');btn.title='Settings';btn.dataset.v='settings';btn.setAttribute('onclick',"location.hash='settings'");
    btn.innerHTML=`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true><circle cx=12 cy=12 r=3 /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg><span>Settings</span>`;
    rail.appendChild(btn);const cur=(location.hash.slice(1)||'home').split('-')[0];btn.setAttribute('aria-current',cur==='settings'?'page':'false')}
  /* Default landing: only when the page opens with no hash (a shared deep link still wins). Runs before boot()'s first route(). */
  function landing(){if(typeof history==='undefined'||!history.replaceState)return;const l=store.get('landing','home');if(!location.hash&&l!=='home'&&LAND.some(x=>x[0]===l))history.replaceState(null,'','#'+l)}
  landing();
  /* Top-bar "Aa": one tap to the Accessibility section from any view. */
  if(typeof window!=='undefined')window.openA11y=()=>{const go=()=>{const s=document.querySelector('.st-a11y');if(!s)return;s.scrollIntoView({block:'start'});const b=s.querySelector('[aria-checked=true]')||s.querySelector('button');if(b)b.focus({preventScroll:true})};
    if(location.hash==='#settings')go();else{location.hash='settings';setTimeout(go,60)}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addNav);else addNav();
  return {view,after,paint,get,set}})();
VIEWS.settings=()=>SET.view();
VIEWS.settings.after=()=>SET.after();
