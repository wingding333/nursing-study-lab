/* ---------- More (phone bottom nav overflow) ----------
   ADR: the phone bottom bar holds 6 slots at 390 px; the lab now has 14 sections. Chosen: a "More" view that lists every
   section as large tiles (same data as the rail). Rejected: a horizontally scrolling bottom bar (hidden items, poor discoverability)
   and a popover sheet (extra focus-trap/escape handling). Trade-off: one extra tap on phones for sections outside the bar. */
VIEWS.more=()=>{const sec=[...document.querySelectorAll('nav.rail button[data-v]')].map(b=>({v:b.dataset.v,l:b.title,ic:b.querySelector('svg').outerHTML}));
  return `<div class=sec-h><h2>All sections</h2><p>Every part of the lab.</p></div>
  <div class=moregrid>${sec.map(x=>`<button class=moretile onclick="location.hash='${x.v}'">${x.ic}<span>${esc(x.l)}</span></button>`).join('')}</div>`};

/* Break reminder counts ALL study time (Lia 12/2): visible time in any section except Home/Break accumulates; 25 min → nudge. Visiting #break resets. */
let STUDY_MS=0,STUDY_T=Date.now();
setInterval(()=>{const now=Date.now(),dt=now-STUDY_T;STUDY_T=now;const v=(location.hash.slice(1)||'home').split('-')[0];
  if(v==='break'){STUDY_MS=0;if(typeof Gx!=='undefined'&&Gx.resetActive)Gx.resetActive();return}
  if(document.visibilityState==='visible'&&v!=='home'&&dt<60e3)STUDY_MS+=dt;
  if(STUDY_MS>=25*60e3&&typeof Gx!=='undefined'&&Gx.nudge){Gx.nudge();STUDY_MS=0}},15e3);
