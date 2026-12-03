/* ---------- Bubble cursor (backlog #10) ----------
   Soft soap-bubble trail behind the pointer. Canvas overlay, pointer-events:none, rAF only while bubbles are alive,
   hard cap of 36 particles. Fine pointers only (mouse/trackpad); off under prefers-reduced-motion or calm mode.
   Toggle: n316e4:cursor = 'bubbles' | 'default' (Settings). The system cursor stays visible (accessibility). */
const LabCursor=(()=>{
  const MAX=36;let cv=null,cx=null,parts=[],raf=0,lx=-1e4,ly=-1e4,bound=false,dpr=1;
  const fine=()=>{try{return matchMedia('(pointer:fine)').matches}catch(e){return false}};
  const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
  const calm=()=>document.documentElement.classList.contains('calm');
  const wanted=()=>store.get('cursor','default')==='bubbles';
  const allowed=()=>wanted()&&fine()&&!reduced()&&!calm();
  const HUES=[[99,102,241],[8,145,178],[236,72,153],[16,185,129]];
  function size(){if(!cv)return;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  function mount(){if(cv)return;cv=document.createElement('canvas');cv.id='bubcursor';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);cx=cv.getContext('2d');size()}
  function unmount(){if(raf&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(raf);raf=0;parts=[];if(cv){cv.remove();cv=null;cx=null}}
  function spawn(x,y){if(parts.length>=MAX)parts.shift();const c=HUES[Math.floor(Math.random()*HUES.length)];
    parts.push({x:x+(Math.random()-.5)*6,y:y+(Math.random()-.5)*6,r:3+Math.random()*6,vx:(Math.random()-.5)*.35,vy:-.25-Math.random()*.45,t:0,life:650+Math.random()*450,c,w:Math.random()*6.28})}
  function draw(t0){const now=performance.now();cx.clearRect(0,0,innerWidth,innerHeight);
    parts=parts.filter(p=>{p.t+=16;if(p.t>p.life)return false;const k=p.t/p.life;p.x+=p.vx+Math.sin(p.w+p.t/180)*.18;p.y+=p.vy;const r=p.r*(1+k*.5),a=(1-k)*.85,[R,G2,B]=p.c;
      const g=cx.createRadialGradient(p.x-r*.35,p.y-r*.35,r*.1,p.x,p.y,r);
      g.addColorStop(0,`rgba(255,255,255,${.55*a})`);g.addColorStop(.55,`rgba(${R},${G2},${B},${.10*a})`);g.addColorStop(1,`rgba(${R},${G2},${B},${.38*a})`);
      cx.beginPath();cx.arc(p.x,p.y,r,0,6.2832);cx.fillStyle=g;cx.fill();cx.lineWidth=1;cx.strokeStyle=`rgba(${R},${G2},${B},${.55*a})`;cx.stroke();
      cx.beginPath();cx.arc(p.x-r*.38,p.y-r*.38,r*.22,0,6.2832);cx.fillStyle=`rgba(255,255,255,${.8*a})`;cx.fill();return true});
    raf=parts.length?requestAnimationFrame(draw):0}
  function move(e){if(!cv||e.pointerType&&e.pointerType!=='mouse')return;if(!allowed()){unmount();return}
    const d=Math.hypot(e.clientX-lx,e.clientY-ly);if(d<14)return;lx=e.clientX;ly=e.clientY;spawn(lx,ly);if(Math.random()<.35)spawn(lx,ly);if(!raf)raf=requestAnimationFrame(draw)}
  function apply(){if(allowed())mount();else unmount();
    if(!bound&&typeof window!=='undefined'&&window.addEventListener){bound=true;window.addEventListener('pointermove',move,{passive:true});window.addEventListener('resize',size);
      try{matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',apply)}catch(e){}
      if(typeof MutationObserver==='function')new MutationObserver(()=>{if(calm()&&cv)unmount();else if(!cv&&allowed())mount()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']})}}
  function set(v){store.set('cursor',v==='bubbles'?'bubbles':'default');apply()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
  return {apply,set,allowed,active:()=>!!cv,count:()=>parts.length}})();
