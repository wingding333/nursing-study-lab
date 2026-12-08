/* ---------- Desktop app install (capability `desktop`, declared 12/2 → version 1796223276-7bfa) ----------
   Lia 12/2: wants to open the lab without the chat, as a Mac/Windows app. The Claude desktop app offers "Install as app" for
   artifacts that declare `desktop`. This module adds an in-page "Install as app" / "Open app" button (rail + #more) where
   install.state() allows it, and in the installed app window draws the app icon. Docs: plans/specs/desktop-capability.md.
   ADR: runtime DOM injection instead of editing template.html (another agent owns nav markup); no permissions requested
   (manifest lists none) — the lab needs no files/commands. Trade-off: button appears a moment after load (use() resolves late). */
(function(){
  if(!window.claude||typeof window.claude.use!=='function')return;
  function icon(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#1b1440');g.addColorStop(1,'#3b1f6e');
    x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(8,8,240,240,52):x.rect(8,8,240,240);x.fill();
    const B=[[70,190,26],[128,150,38],[186,196,22],[104,92,18],[170,84,28],[140,214,14],[60,120,14]];
    for(const[bx,by,r]of B){const rg=x.createRadialGradient(bx-r*.35,by-r*.4,r*.1,bx,by,r);
      rg.addColorStop(0,'rgba(255,255,255,.95)');rg.addColorStop(.35,'rgba(214,170,255,.55)');rg.addColorStop(1,'rgba(168,85,247,.15)');
      x.fillStyle=rg;x.beginPath();x.arc(bx,by,r,0,7);x.fill();x.strokeStyle='rgba(236,210,255,.85)';x.lineWidth=2.5;x.stroke()}
    return c.toDataURL('image/png')}
  function btn(label,fn){const b=document.createElement('button');b.type='button';b.className='btn instbtn';b.textContent=label;
    b.onclick=()=>fn().then(st,e=>console.warn('install',e));return b}
  let D=null;
  function st(state){document.querySelectorAll('.instbtn').forEach(b=>b.remove());
    if(state==='opened'||state==='cancelled'){if(D)D.install.state().then(st).catch(()=>{});return}
    const open=state==='installed'&&D.install.open;
    if(!(open||state==='available'))return;
    const mk=()=>btn(open?'Open app':'Install as app',()=>open?D.install.open():D.install.request());
    const rail=document.querySelector('nav.rail');if(rail)rail.appendChild(mk());
    const more=document.querySelector('.moregrid');if(more)more.appendChild(mk())}
  window.claude.use('desktop').then(async d=>{D=d;if(!d)return;
    if(d.app&&d.app.dock){d.app.dock.setIcon(icon()).catch(()=>{});return}   /* inside the installed app */
    if(!d.install)return;
    const go=()=>d.install.state().then(st).catch(()=>{});go();
    addEventListener('hashchange',()=>setTimeout(go,60))}).catch(()=>{});
})();
