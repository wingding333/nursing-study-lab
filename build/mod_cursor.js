/* ---------- Bubble cursor (backlog #10; accessibility pass) ----------
   Two parts. (1) A large black/yellow/white system cursor (CSS, css_zz_a11y.css, html.a11y-ptr) that never lags.
   (2) A dense high-contrast bubble trail on a canvas overlay: pointer-events:none, rAF only while bubbles are alive,
   hard cap of 90 flat circles (no gradients). Fine pointers only; trail off under prefers-reduced-motion or calm mode.
   Toggle: Settings > Accessibility (n316e4:a11yPointer, default off; a V42 cursor=bubbles choice carries over). */
const LabCursor=(()=>{
  const MAX=90,STEP=7;let cv=null,cx=null,parts=[],raf=0,lx=-1e4,ly=-1e4,bound=false,dpr=1,last=0;
  const fine=()=>{try{return matchMedia('(pointer:fine)').matches}catch(e){return false}};
  const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
  const calm=()=>document.documentElement.classList.contains('calm');
  const wanted=()=>typeof A11Y!=='undefined'&&A11Y.get('pointer');
  const allowed=()=>wanted()&&fine()&&!reduced()&&!calm();
  const FILL=['#FFE100','#00E5FF','#FFFFFF','#FF5CD6'];
  function size(){if(!cv)return;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  function mount(){if(cv)return;cv=document.createElement('canvas');cv.id='bubcursor';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);cx=cv.getContext('2d');size()}
  function unmount(){if(raf&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(raf);raf=0;parts=[];if(cv){cv.remove();cv=null;cx=null}}
  function spawn(x,y){if(parts.length>=MAX)parts.shift();
    parts.push({x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*14,r:3.5+Math.random()*5.5,vx:(Math.random()-.5)*.5,vy:-.2-Math.random()*.5,t:0,life:550+Math.random()*350,c:FILL[Math.floor(Math.random()*FILL.length)]})}
  function ring(x,y,r,w,c){cx.beginPath();cx.arc(x,y,r,0,6.2832);cx.lineWidth=w;cx.strokeStyle=c;cx.stroke()}
  function draw(now){const dt=Math.min(50,last?now-last:16);last=now;cx.clearRect(0,0,innerWidth,innerHeight);
    parts=parts.filter(p=>{p.t+=dt;if(p.t>p.life)return false;const k=p.t/p.life,s=dt/16;p.x+=p.vx*s;p.y+=p.vy*s;const r=p.r*(1-k*.55);
      cx.globalAlpha=k<.7?1:(1-k)/.3;cx.beginPath();cx.arc(p.x,p.y,r,0,6.2832);cx.fillStyle=p.c;cx.fill();
      ring(p.x,p.y,r+1,2,'#000000');ring(p.x,p.y,r+2.5,1,'#FFFFFF');return true});
    cx.globalAlpha=1;raf=parts.length?requestAnimationFrame(draw):0;if(!raf)last=0}
  function move(e){if(!cv||e.pointerType&&e.pointerType!=='mouse')return;if(!allowed()){unmount();return}
    const x=e.clientX,y=e.clientY,d=Math.hypot(x-lx,y-ly);if(d<STEP)return;
    const n=lx<-1e3?1:Math.min(6,Math.floor(d/STEP));for(let i=1;i<=n;i++)spawn(lx<-1e3?x:lx+(x-lx)*i/n,ly<-1e3?y:ly+(y-ly)*i/n);
    lx=x;ly=y;if(!raf)raf=requestAnimationFrame(draw)}
  function apply(){if(allowed())mount();else unmount();
    if(!bound&&typeof window!=='undefined'&&window.addEventListener){bound=true;window.addEventListener('pointermove',move,{passive:true});window.addEventListener('resize',size);
      try{matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',apply)}catch(e){}
      if(typeof MutationObserver==='function')new MutationObserver(()=>{if(!allowed()){if(cv)unmount()}else if(!cv)mount()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']})}}
  function set(v){if(typeof A11Y!=='undefined')A11Y.set('pointer',v===true||v==='bubbles');apply()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
  return {apply,set,allowed,active:()=>!!cv,count:()=>parts.length,MAX}})();
