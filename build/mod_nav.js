/* ---------- More (phone bottom nav overflow) ----------
   ADR: the phone bottom bar holds 6 slots at 390 px; the lab now has 14 sections. Chosen: a "More" view that lists every
   section as large tiles (same data as the rail). Rejected: a horizontally scrolling bottom bar (hidden items, poor discoverability)
   and a popover sheet (extra focus-trap/escape handling). Trade-off: one extra tap on phones for sections outside the bar. */
VIEWS.more=()=>{const sec=[...document.querySelectorAll('nav.rail button[data-v]')].map(b=>({v:b.dataset.v,l:b.title,ic:b.querySelector('svg').outerHTML}));
  return `<div class=sec-h><h2>All sections</h2><p>Every part of the lab.</p></div>
  <div class=moregrid>${sec.map(x=>`<button class=moretile onclick="location.hash='${x.v}'">${x.ic}<span>${esc(x.l)}</span></button>`).join('')}</div>`};

/* ---------- Burn Simulator nav tile (KEEP LIST safe: APPEND only, template.html owned by another agent) ----------
   Lia 12/2 critical: new interactive Burn Simulator (#burnsim). Template.html is owned by another agent so we inject the rail
   button at runtime (mod_install.js uses the same pattern). The #more view auto-picks it up because it reads nav.rail buttons
   by data-v. aria-current gets synced on hash change and on initial load.
   ADR: insert BEFORE the "Rest" sep so Burn Sim ends the Last-minute / Clinical-judgment flow rather than appearing under Rest.
   Trade-off: tile appears a microtask after load (route() runs before this). No existing nav item is removed, reordered or renamed. */
(function(){
  function addBurnSim(){
    const rail=document.querySelector('nav.rail');if(!rail||typeof rail.querySelector!=='function')return;
    if(rail.querySelector('button[data-v=burnsim]'))return;
    const btn=document.createElement('button');
    btn.title='Burn simulator';btn.dataset.v='burnsim';btn.setAttribute('onclick',"location.hash='burnsim'");
    btn.innerHTML=`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 aria-hidden=true><path d="M12 3c2 3 4 5 4 8a4 4 0 0 1-8 0c0-2 1-4 2-5-.5 2 .5 3 2 3 0-2-1-4 0-6z"/><path d="M8 20c1 .7 2 1 4 1s3-.3 4-1"/></svg><span>Burn sim</span>`;
    const seps=rail.querySelectorAll('.sep');const restSep=seps[seps.length-1];
    if(restSep)rail.insertBefore(btn,restSep);else rail.appendChild(btn);
    const cur=(location.hash.slice(1)||'home').split('-')[0];
    btn.setAttribute('aria-current',cur==='burnsim'?'page':'false');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addBurnSim);else addBurnSim();
  // Sync aria-current on hash change (app.js only syncs buttons already in the DOM at route() time, which is fine once we're inserted).
})();


/* Break reminder counts ALL study time (Lia 12/2): visible time in any section except Home/Break accumulates; 25 min → nudge. Visiting #break resets. */
let STUDY_MS=0,STUDY_T=Date.now();
setInterval(()=>{const now=Date.now(),dt=now-STUDY_T;STUDY_T=now;const v=(location.hash.slice(1)||'home').split('-')[0];
  if(v==='break'){STUDY_MS=0;if(typeof Gx!=='undefined'&&Gx.resetActive)Gx.resetActive();return}
  if(document.visibilityState==='visible'&&v!=='home'&&dt<60e3)STUDY_MS+=dt;
  if(STUDY_MS>=25*60e3&&typeof Gx!=='undefined'&&Gx.nudge){Gx.nudge();STUDY_MS=0}},15e3);
