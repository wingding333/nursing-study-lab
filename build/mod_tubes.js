/* ---------- Sensory bubble tubes (Home hero) ----------
   Modeled on Lia's recording of a sensory room (12/2): 4 tubes, LED light from the base, glowing caps, the whole room tinted
   by the current LED color, dense wobbling bubble columns + a few large slow bubbles, slow color fades. No fish.
   ADR: canvas 2D instead of the earlier CSS divs. Why: realistic bubbles (rim + highlight, wobble), room light spill and
   synchronized color fades need per-frame drawing; ~140 bubbles is cheap. Rejected: CSS (no light spill, uniform motion),
   WebGL (overkill, more code). Trade-off: JS loop — it idles when the hero is not on screen, stops when the tab is hidden,
   and is off in calm mode / reduced motion (Lia's choice).
   Modes: 'sync' = every tube shows the same color (as in the video); 'offset' = each tube is a step behind the next.
   Preview switch: localStorage n316e4:tubeMode = 'sync' | 'offset'. */
const TUBES=(()=>{
  const HUES=[350,322,285,232,190,150,45,0];const STEP=12000; // ms per LED color
  const X=[.1,.37,.64,.9],W=[46,54,50,44],HT=[.86,.96,.9,.84];
  let cv,ctx,w,h,dpr,bubs=[],last=0,raf=0;
  const mode=()=>{try{return localStorage.getItem('n316e4:tubeMode')==='offset'?'offset':'sync'}catch(e){return 'sync'}};
  const dark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
  const off=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
  function hueAt(t){const f=t/STEP,i=Math.floor(f),k=f-i,e=k<.7?0:(1-Math.cos((k-.7)/.3*Math.PI))/2; // hold, then ease to next
    let a=HUES[i%HUES.length],b=HUES[(i+1)%HUES.length];let d=((b-a+540)%360)-180;return (a+d*e+360)%360}
  function seed(){bubs=[];X.forEach((x,ti)=>{for(let k=0;k<70;k++)bubs.push(mk(ti,true,false));for(let k=0;k<4;k++)bubs.push(mk(ti,true,true))})}
  function mk(ti,anyY,big){const r=big?4+Math.random()*4:.8+Math.random()*2.4;return{ti,big,r,u:(Math.random()+Math.random()-1)*.55,y:anyY?Math.random():1.02,
    v:big?.035+Math.random()*.02:.07+Math.random()*.08,ph:Math.random()*6.28,wf:big?.6+Math.random()*.4:1.2+Math.random()*2,wa:big?.22:.12+Math.random()*.18}}
  function size(){const r=cv.parentNode.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;cv.width=w*dpr;cv.height=h*dpr;cv.style.width=w+'px';cv.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
  function col(hu,l,a){return `hsla(${hu},95%,${l}%,${a})`}
  function draw(now){const dk=dark(),md=mode();const dt=Math.min(.05,(now-last)/1000||0);last=now;
    const hs=X.map((_,i)=>hueAt(now+(md==='offset'?i*STEP*1.5:0)));
    ctx.clearRect(0,0,w,h);
    // room light: dark room tinted by tube color (dark mode) / soft wash on light background (light mode)
    ctx.fillStyle=dk?'#07060f':'#f6f5ff';ctx.fillRect(0,0,w,h);
    X.forEach((x,i)=>{const cx=x*w,g=ctx.createRadialGradient(cx,h*.75,10,cx,h*.6,w*.42);g.addColorStop(0,col(hs[i],dk?45:70,dk?.26:.26));g.addColorStop(1,col(hs[i],50,0));ctx.fillStyle=g;ctx.fillRect(0,0,w,h)});
    X.forEach((x,i)=>{const cx=x*w,tw=W[i]*(w<500?.8:1),th=h*HT[i],top=h-th,hu=hs[i],L=cx-tw/2;
      // floor pool
      let g=ctx.createRadialGradient(cx,h,2,cx,h,tw*1.6);g.addColorStop(0,col(hu,dk?65:70,dk?.7:.45));g.addColorStop(1,col(hu,60,0));ctx.fillStyle=g;ctx.fillRect(cx-tw*2,h-tw*1.2,tw*4,tw*1.2);
      // water column: brighter at the LED base, fading up
      g=ctx.createLinearGradient(0,h,0,top);g.addColorStop(0,col(hu,dk?62:66,dk?.95:.7));g.addColorStop(.55,col(hu,dk?48:62,dk?.7:.45));g.addColorStop(1,col(hu,dk?40:60,dk?.5:.32));
      ctx.save();ctx.beginPath();ctx.roundRect(L,top,tw,th+4,[tw/2,tw/2,3,3]);ctx.shadowColor=col(hu,60,dk?.9:.55);ctx.shadowBlur=dk?34:22;ctx.fillStyle=g;ctx.fill();ctx.restore();
      ctx.save();ctx.beginPath();ctx.roundRect(L,top,tw,th+4,[tw/2,tw/2,3,3]);ctx.clip();
      // glass: darker edges, two vertical highlights
      g=ctx.createLinearGradient(L,0,L+tw,0);g.addColorStop(0,'rgba(0,0,0,.28)');g.addColorStop(.18,'rgba(255,255,255,.22)');g.addColorStop(.3,'rgba(255,255,255,0)');g.addColorStop(.78,'rgba(255,255,255,0)');g.addColorStop(.86,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(0,0,0,.3)');ctx.fillStyle=g;ctx.fillRect(L,top,tw,th+4);
      // bubbles
      for(const b of bubs){if(b.ti!==i)continue;b.y-=b.v*dt*(h/ th);b.ph+=b.wf*dt;if(b.y<-.02){Object.assign(b,mk(i,false,b.big))}
        const bx=cx+(b.u+Math.sin(b.ph)*b.wa)*tw*.5,by=top+b.y*th;const r=b.r*(w<500?.85:1);
        ctx.beginPath();ctx.arc(bx,by,r,0,6.283);ctx.fillStyle=b.big?'rgba(255,255,255,.10)':'rgba(255,255,255,.35)';ctx.fill();
        ctx.lineWidth=b.big?1.2:.8;ctx.strokeStyle='rgba(255,255,255,'+(b.big?.65:.55)+')';ctx.stroke();
        if(r>1.6){ctx.beginPath();ctx.arc(bx-r*.35,by-r*.35,r*.28,0,6.283);ctx.fillStyle='rgba(255,255,255,.9)';ctx.fill()}}
      ctx.restore();
      // glowing cap
      g=ctx.createRadialGradient(cx,top+6,1,cx,top+6,tw*.9);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,col(hu,72,.9));g.addColorStop(1,col(hu,60,0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,top+6,tw*.7,tw*.3,0,0,6.283);ctx.fill();
      // LED base
      g=ctx.createLinearGradient(0,h-10,0,h);g.addColorStop(0,col(hu,80,.0));g.addColorStop(1,'rgba(255,255,255,.85)');ctx.fillStyle=g;ctx.fillRect(L+2,h-10,tw-4,10)});
    // readability veil behind the text column
    const v=ctx.createLinearGradient(0,0,w*.55,0);v.addColorStop(0,dk?'rgba(7,6,15,.55)':'rgba(246,245,255,.6)');v.addColorStop(1,dk?'rgba(7,6,15,0)':'rgba(246,245,255,0)');ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
  }
  function loop(now){raf=requestAnimationFrame(loop);const c=document.querySelector('.mission .tubecv');
    if(!c||document.hidden){return}if(off()){c.style.display='none';return}c.style.display='';
    if(c!==cv){cv=c;ctx=cv.getContext('2d');size();seed();last=now}
    const r=cv.parentNode.getBoundingClientRect();if(Math.abs(r.width-w)>1||Math.abs(r.height-h)>1)size();
    if(r.bottom<0||r.top>innerHeight)return;draw(now)}
  if(typeof requestAnimationFrame==="function")raf=requestAnimationFrame(loop);return{mode,hueAt}})();
