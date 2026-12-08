/* ---------- Bubble cursor (backlog #10; accessibility pass, opt-in 12/8) ----------
   Two styles on one canvas overlay (pointer-events:none, rAF only while bubbles are alive, fine pointers only,
   off under prefers-reduced-motion or calm mode):
   - 'hc'   Settings > Accessibility > Large pointer (n316e4:a11yPointer): big black/yellow/white system cursor
            (CSS html.a11y-ptr) + dense flat high-contrast trail, cap 90.
   - 'soft' Settings > Motion & look > Cursor = Bubbles (n316e4:cursor, the V42 option): soap-bubble gradients, cap 36.
   Neither is on by default, so the default look is V42's. hc wins when both are set. */
const LabCursor=(()=>{
  let cv=null,cx=null,parts=[],raf=0,lx=-1e4,ly=-1e4,bound=false,dpr=1,last=0;
  const fine=()=>{try{return matchMedia('(pointer:fine)').matches}catch(e){return false}};
  const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
  const calm=()=>document.documentElement.classList.contains('calm');
  const mode=()=>typeof A11Y!=='undefined'&&A11Y.get('pointer')?'hc':store.get('cursor','default')==='bubbles'?'soft':null;
  const wanted=()=>!!mode();
  const allowed=()=>wanted()&&fine()&&!reduced()&&!calm();
  const CFG={hc:{MAX:90,STEP:7},soft:{MAX:36,STEP:14}};
  const FILL=['#FFE100','#00E5FF','#FFFFFF','#FF5CD6'];
  const HUES=[[99,102,241],[8,145,178],[236,72,153],[16,185,129]];
  function size(){if(!cv)return;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  function mount(){if(cv)return;cv=document.createElement('canvas');cv.id='bubcursor';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);cx=cv.getContext('2d');size()}
  function unmount(){if(raf&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(raf);raf=0;parts=[];if(cv){cv.remove();cv=null;cx=null}}
  function spawn(x,y,m){if(parts.length>=CFG[m].MAX)parts.shift();
    if(m==='hc')parts.push({m,x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*14,r:3.5+Math.random()*5.5,vx:(Math.random()-.5)*.5,vy:-.2-Math.random()*.5,t:0,life:550+Math.random()*350,c:FILL[Math.floor(Math.random()*FILL.length)]});
    else parts.push({m,x:x+(Math.random()-.5)*6,y:y+(Math.random()-.5)*6,r:3+Math.random()*6,vx:(Math.random()-.5)*.35,vy:-.25-Math.random()*.45,t:0,life:650+Math.random()*450,c:HUES[Math.floor(Math.random()*HUES.length)],w:Math.random()*6.28})}
  function ring(x,y,r,w,c){cx.beginPath();cx.arc(x,y,r,0,6.2832);cx.lineWidth=w;cx.strokeStyle=c;cx.stroke()}
  function drawHC(p,k){const r=p.r*(1-k*.55);cx.globalAlpha=k<.7?1:(1-k)/.3;cx.beginPath();cx.arc(p.x,p.y,r,0,6.2832);cx.fillStyle=p.c;cx.fill();
    ring(p.x,p.y,r+1,2,'#000000');ring(p.x,p.y,r+2.5,1,'#FFFFFF');cx.globalAlpha=1}
  function drawSoft(p,k){p.x+=Math.sin(p.w+p.t/180)*.18;const r=p.r*(1+k*.5),a=(1-k)*.85,[R,G2,B]=p.c;
    const g=cx.createRadialGradient(p.x-r*.35,p.y-r*.35,r*.1,p.x,p.y,r);
    g.addColorStop(0,`rgba(255,255,255,${.55*a})`);g.addColorStop(.55,`rgba(${R},${G2},${B},${.10*a})`);g.addColorStop(1,`rgba(${R},${G2},${B},${.38*a})`);
    cx.beginPath();cx.arc(p.x,p.y,r,0,6.2832);cx.fillStyle=g;cx.fill();cx.lineWidth=1;cx.strokeStyle=`rgba(${R},${G2},${B},${.55*a})`;cx.stroke();
    cx.beginPath();cx.arc(p.x-r*.38,p.y-r*.38,r*.22,0,6.2832);cx.fillStyle=`rgba(255,255,255,${.8*a})`;cx.fill()}
  function draw(now){const dt=Math.min(50,last?now-last:16);last=now;cx.clearRect(0,0,innerWidth,innerHeight);
    parts=parts.filter(p=>{p.t+=dt;if(p.t>p.life)return false;const k=p.t/p.life,s=dt/16;p.x+=p.vx*s;p.y+=p.vy*s;(p.m==='hc'?drawHC:drawSoft)(p,k);return true});
    raf=parts.length?requestAnimationFrame(draw):0;if(!raf)last=0}
  function move(e){if(!cv||e.pointerType&&e.pointerType!=='mouse')return;if(!allowed()){unmount();return}
    const m=mode(),{STEP}=CFG[m],x=e.clientX,y=e.clientY,d=Math.hypot(x-lx,y-ly);if(d<STEP)return;
    if(m==='hc'){const n=lx<-1e3?1:Math.min(6,Math.floor(d/STEP));for(let i=1;i<=n;i++)spawn(lx<-1e3?x:lx+(x-lx)*i/n,ly<-1e3?y:ly+(y-ly)*i/n,m)}
    else{spawn(x,y,m);if(Math.random()<.35)spawn(x,y,m)}
    lx=x;ly=y;if(!raf)raf=requestAnimationFrame(draw)}
  function apply(){if(allowed())mount();else unmount();
    if(!bound&&typeof window!=='undefined'&&window.addEventListener){bound=true;window.addEventListener('pointermove',move,{passive:true});window.addEventListener('resize',size);
      try{matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',apply)}catch(e){}
      if(typeof MutationObserver==='function')new MutationObserver(()=>{if(!allowed()){if(cv)unmount()}else if(!cv)mount()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']})}}
  function set(v){if(typeof A11Y!=='undefined')A11Y.set('pointer',v===true||v==='bubbles');apply()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
  return {apply,set,allowed,mode,active:()=>!!cv,count:()=>parts.length,MAX:CFG.hc.MAX}})();
