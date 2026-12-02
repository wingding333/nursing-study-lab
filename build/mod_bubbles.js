/* ---------- Home hero: sensory-tube bubbles, no tubes — WebGL fragment shader ----------
   Lia 12/2: "it should just be a bubble background with varied colors and bubble sizes" → "i want it to look like the
   bubbles inside the sensory tubes, just no tubes. this is supposed to a relaxing visual".
   Look: the hero is the lit water. Three soft LED color zones across the width, each fading slowly through the sensory
   palette (12 s hold, eased fade, zones offset → varied colors); light strongest at the bottom like the LED base.
   Air bubbles rise from aerator streams: dense tiny streams, medium free bubbles, a few large wobbling oblate bubbles;
   each bubble takes the local water color (bright rim, faint body, white highlight).
   Spec + ADR-5: plans/specs/hero-bubbles.md. Calm mode / reduced motion → one still frame. Paused off-screen / hidden tab. */
const BUBBLES=(()=>{
  const HUES=[285,320,232,190,160,45],STEP=12000;
  const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uR;uniform float uT,uD,uS,uV;uniform vec3 uC0,uC1,uC2,uBg;
float h1(float n){return fract(sin(n)*43758.5453);}
vec4 h4(float n){return fract(sin(vec4(n,n+1.37,n+2.71,n+4.13))*43758.5453);}
vec3 water(vec2 p){float u=p.x/uR.x;   /* LED color zones blended across the width */
  float w0=exp(-pow((u-.12)/.32,2.)),w1=exp(-pow((u-.52)/.32,2.)),w2=exp(-pow((u-.92)/.32,2.));
  return (uC0*w0+uC1*w1+uC2*w2)/(w0+w1+w2);}
/* one depth layer of rising bubbles: one bubble per grid cell (fits inside its cell → one lookup per pixel);
   each column rises at its own speed so the grid never shows. blur>0 = out-of-focus bokeh layer. */
vec2 layer(vec2 p,float c,float rmin,float rmax,float spd,float blur,float pres,float seed){
  c*=uS;float cx=floor(p.x/c);float cr=h1(cx*12.9+seed);
  float yy=p.y-uT*spd*uS*(.7+.6*cr)+cr*997.;
  vec2 cell=vec2(cx,floor(yy/c));vec2 lp=vec2(p.x-cx*c,yy-cell.y*c);
  vec4 r4=h4(cell.x*31.7+cell.y*57.3+seed*3.1);
  if(r4.x>pres)return vec2(0.);
  float r=mix(rmin,rmax,r4.y*r4.y)*uS;float wob=c*.08;
  vec2 ctr=vec2(c*.5)+(r4.zw-.5)*max(0.,c-2.*r-2.*wob)+vec2(sin(uT*(1.4+r4.y*1.5)+r4.z*6.28)*wob,0.);
  vec2 q=(lp-ctr)/r;float d=length(q);
  if(blur>0.)return vec2(exp(-d*d*1.6)*.55,0.);
  if(d>=1.)return vec2(.20*exp(-(d-1.)*3.2)*smoothstep(1.9,1.4,d),0.);   /* glow halo */
  float edge=smoothstep(1.,1.-1.5/r,d);
  float body=.30+.70*pow(smoothstep(.35,1.,d),1.3);                    /* lit rim, dimmer middle */
  float hl=smoothstep(.42,.0,length(q-vec2(-.30,.34)))+.35*smoothstep(.20,.0,length(q-vec2(.36,-.40)));
  return vec2(edge*body,edge*clamp(hl,0.,1.));}
void main(){
  vec2 p=gl_FragCoord.xy;float hy=p.y/uR.y;vec3 L=water(p);
  float illum=.55+.45*exp(-hy*1.6);                                      /* LED light from below */
  float vis=uV>0.?mix(.45,1.,smoothstep(uV*.7,uV*1.1,p.x/uR.x)):.6;
  vec2 a=vec2(0.);
  a+=layer(p,62.,10.,15.,16.,1.,.35,1.)*.55;                             /* near bokeh, out of focus */
  a+=layer(p,15.,1.6,3.0,34.,0.,.70,2.)*.55;                             /* far, small, dim */
  a+=layer(p,21.,2.4,4.6,46.,0.,.72,3.)*.80;
  a+=layer(p,29.,3.6,6.6,58.,0.,.70,4.);
  a+=layer(p,44.,5.5,9.5,70.,0.,.55,5.);                                 /* closest sharp bubbles */
  vec3 col;
  if(uD>.5){
    col=vec3(.02,.015,.05)+L*(.05+.18*exp(-hy*1.8));       /* dark water, colored haze */
    vec3 lb=mix(L,vec3(1.),.18)*1.35;
    col+=lb*a.x*illum*vis+vec3(1.)*a.y*.9*illum*vis;}
  else{
    col=mix(vec3(1.),L*.85+.15,.12+.20*exp(-hy*2.));
    col=mix(col,L*.78,clamp(a.x,0.,1.)*.75*vis);
    col=mix(col,vec3(1.),clamp(a.y,0.,1.)*.9*vis);}
  gl_FragColor=vec4(col,1.);}`;
  let cv=null,gl=null,U={},t0=0,still='';
  const dark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
  const off=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
  function hueAt(t){const f=t/STEP,i=Math.floor(f),k=f-i,e=k<.7?0:(1-Math.cos((k-.7)/.3*Math.PI))/2;
    let a=HUES[i%HUES.length],b=HUES[(i+1)%HUES.length];let d=((b-a+540)%360)-180;return (a+d*e+360)%360}
  function rgb(h,s,l){const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return [f(0),f(8),f(4)]}
  function init(c){cv=c;gl=c.getContext('webgl',{antialias:false,alpha:false});
    if(!gl){c.dataset.r='none';return false}
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn('bubbles',gl.getShaderInfoLog(o));return null}return o};
    const v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,FS);if(!v||!f){c.dataset.r='none';gl=null;return false}
    const pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){c.dataset.r='none';gl=null;return false}
    gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    ['uR','uT','uD','uS','uV','uBg','uC0','uC1','uC2'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;c.dataset.r='none'});
    c.dataset.r='webgl';return true}
  function draw(ms){const box=cv.parentNode,r=box.getBoundingClientRect(),d=Math.min(1.5,devicePixelRatio||1);
    const W=Math.max(1,Math.round(r.width*d)),H=Math.max(1,Math.round(r.height*d));
    if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
    const m=box.parentNode,bg=(getComputedStyle(m).backgroundColor.match(/[\d.]+/g)||[255,255,255]).map(Number);
    const lt=m.querySelector('.ms-left');let tv=0;
    if(lt&&r.width>820){const lr=lt.getBoundingClientRect();tv=(lr.right-r.left)/r.width}
    [U.uC0,U.uC1,U.uC2].forEach((u,i)=>{const c=rgb(hueAt(ms+i*STEP*.35),.9,.58);gl.uniform3f(u,c[0],c[1],c[2])});
    gl.uniform2f(U.uR,W,H);gl.uniform1f(U.uT,(ms/1000)%3600);gl.uniform1f(U.uD,dark()?1:0);
    gl.uniform1f(U.uS,d*(r.width<600?.75:1));gl.uniform1f(U.uV,tv);gl.uniform3f(U.uBg,bg[0]/255,bg[1]/255,bg[2]/255);
    gl.drawArrays(gl.TRIANGLES,0,3)}
  function loop(now){requestAnimationFrame(loop);const c=document.querySelector('.mission .bubcv');
    if(!c||document.hidden)return;
    if(c!==cv){still='';if(!init(c))return;t0=now}
    if(!gl)return;
    const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.width<2)return;
    if(off()){const key=dark()+':'+Math.round(r.width)+'x'+Math.round(r.height);if(still!==key){draw(20000);still=key}return}
    still='';draw(now-t0+20000)}
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(loop);
  return {hueAt}})();
