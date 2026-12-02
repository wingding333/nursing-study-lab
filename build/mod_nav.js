/* ---------- More (phone bottom nav overflow) ----------
   ADR: the phone bottom bar holds 6 slots at 390 px; the lab now has 14 sections. Chosen: a "More" view that lists every
   section as large tiles (same data as the rail). Rejected: a horizontally scrolling bottom bar (hidden items, poor discoverability)
   and a popover sheet (extra focus-trap/escape handling). Trade-off: one extra tap on phones for sections outside the bar. */
VIEWS.more=()=>{const sec=[...document.querySelectorAll('nav.rail button[data-v]')].map(b=>({v:b.dataset.v,l:b.title,ic:b.querySelector('svg').outerHTML}));
  return `<div class=sec-h><h2>All sections</h2><p>Every part of the lab.</p></div>
  <div class=moregrid>${sec.map(x=>`<button class=moretile onclick="location.hash='${x.v}'">${x.ic}<span>${esc(x.l)}</span></button>`).join('')}</div>`};
