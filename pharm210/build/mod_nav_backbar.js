/* Back bar (Lia 12/9): every view except home gets Back / Guide / Home at the top, so a guide section can always be left. */
(function(){let depth=0;window.addEventListener('hashchange',()=>{depth++});
  function bar(){const h=(location.hash.slice(1)||'home'),v=h.split('-')[0];const m=document.getElementById('main');if(!m||v==='home')return;
    if(m.querySelector(':scope > .backbar'))return;const b=document.createElement('div');b.className='backbar';
    b.style.cssText='position:sticky;top:0;z-index:30;display:flex;gap:8px;padding:8px 0 10px;background:var(--bg,Canvas)';
    const btn=(t,f,l)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.setAttribute('aria-label',l);
      x.style.cssText='min-height:44px;padding:8px 16px;border-radius:12px;border:2px solid currentColor;background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer';x.onclick=f;b.appendChild(x)};
    btn('← Back',()=>{if(depth>0){depth-=2;history.back()}else location.hash=v==='topic'?'guide':'home'},'Go back');
    if(v!=='guide')btn('Guide',()=>{location.hash='guide'},'Open the guide');
    btn('Home',()=>{location.hash='home'},'Go home');m.prepend(b)}
  const run=()=>setTimeout(bar,60);window.addEventListener('hashchange',run);document.addEventListener('DOMContentLoaded',run);run();
  new MutationObserver(()=>{const m=document.getElementById('main');if(m&&!m.querySelector(':scope > .backbar'))bar()}).observe(document.documentElement,{childList:true,subtree:false});
  setInterval(()=>{const m=document.getElementById('main');if(m&&!m.querySelector(':scope > .backbar'))bar()},700);})();
