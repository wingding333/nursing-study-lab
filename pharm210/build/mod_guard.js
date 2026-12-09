/* ---------- Guard: casual copy deterrents (backlog #4, Lia 12/3 "Studio only + deterrents") ----------
   CASUAL ONLY. A hosted single-file page exposes its source; see plans/specs/security.md for what is and is not protected.
   Setting: localStorage n316e4:guard = 'on' (default) | 'off'. No dialogs, no aria changes, no pointer-events tricks.
   Never touches inputs, the search box, the glossary view/tooltips or the cram-sheet download. */
(function(){
  if(typeof document==='undefined'||typeof window==='undefined'||!window.addEventListener||!document.documentElement||!document.documentElement.setAttribute)return;
  const KEY='n316e4:guard';
  const ALLOW='input,textarea,select,[contenteditable=""],[contenteditable="true"],.search,#sq,#sres,.gl-head,.gl-find,.gl-grid,.gl-list,.gl-card,.gl-pop';
  const EDIT='input,textarea,select,[contenteditable=""],[contenteditable="true"]';
  function on(){try{return localStorage.getItem(KEY)!=='off'}catch(_){return true}}
  function el(n){return n&&n.nodeType===3?n.parentElement:n}
  function allowed(n){n=el(n);return !!(n&&n.closest&&n.closest(ALLOW))}
  function editing(){const a=document.activeElement;return !!(a&&a.matches&&a.matches(EDIT))}
  function apply(){const v=on();const h=document.documentElement;if(v)h.setAttribute('data-guard','on');else h.removeAttribute('data-guard')}
  function selAllowed(){try{const s=getSelection();if(!s||!s.rangeCount)return false;return allowed(s.anchorNode)&&allowed(s.focusNode)}catch(_){return false}}
  function blockClip(e){if(!on())return;if(allowed(e.target)||editing()||selAllowed())return;e.preventDefault()}
  document.addEventListener('copy',blockClip,true);
  document.addEventListener('cut',blockClip,true);
  document.addEventListener('contextmenu',e=>{if(!on())return;if(allowed(e.target))return;e.preventDefault()},true);
  document.addEventListener('keydown',e=>{
    if(!on()||editing()||allowed(e.target))return;
    const k=(e.key||'').toLowerCase(),mod=e.ctrlKey||e.metaKey;let hit=false;
    if(e.key==='F12')hit=true;
    else if(mod&&!e.shiftKey&&!e.altKey&&(k==='s'||k==='p'||k==='u'))hit=true;
    else if(mod&&e.shiftKey&&(k==='i'||k==='j'||k==='c'))hit=true;
    else if(e.metaKey&&e.altKey&&(k==='i'||k==='j'||k==='c'||k==='u'))hit=true;
    if(hit)e.preventDefault();
  },true);
  document.addEventListener('pointerdown',apply,true);
  window.addEventListener('hashchange',apply);
  window.addEventListener('focus',apply);
  /* Password lock (Lia 12/9): the setting can only be changed after unlocking. Only the SHA-256 hash is stored.
     The lock lasts until the page is reloaded or Lock is pressed. Deterrent only, like the guard itself. */
  const HASH='6bf8b31baab6a02a5d2810f6e335dcaaff83ec5504809f21eac6d1cc2a52e446';let unlocked=false;
  async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  async function unlock(pw){try{unlocked=(await sha(String(pw||'')))===HASH}catch(_){unlocked=false}return unlocked}
  window.LabGuard={isOn:on,isUnlocked:()=>unlocked,unlock,lock(){unlocked=false},set(v){if(!unlocked)return;try{localStorage.setItem(KEY,v?'on':'off')}catch(_){}apply()},apply};
  apply();
})();
