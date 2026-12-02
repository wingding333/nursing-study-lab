/* ---------- Home hero bubble background — WebGL fragment shader ----------
   Lia 12/2: "forget the tubes … it should just be a bubble background with varied colors and bubble sizes."
   Spec + ADR-5: plans/specs/hero-bubbles.md. One full-hero quad; per pixel, 40 procedural soap bubbles, each with its own
   hue (rim iridescence shifts around the edge), size 8–68 px, slow rise + sway; highlight + small back reflection.
   Bubbles are dimmed behind the text column so the countdown stays readable.
   ADR-5 why WebGL: per-pixel rims/highlights at 40 bubbles stay smooth at 60 fps; Rejected: canvas 2D (gradient-per-bubble
   cost, flat), CSS elements (40 animated layers, no iridescence), Three.js (~670 KB). Trade-off: GPU while visible → DPR <= 1.5,
   paused off-screen / hidden tab; calm mode + reduced motion → one still frame; no WebGL → canvas hidden, plain panel. */
const BUBBLES=(()=>{
  const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uR;uniform float uT,uD,uS,uV;uniform vec3 uBg;
vec4 h4(float n){return fract(sin(vec4(n,n+1.37,n+2.71,n+4.13))*43758.5453);}
vec3 hsv(float h,float s,float v){vec3 k=clamp(abs(fract(h+vec3(0.,2./3.,1./3.))*6.-3.)-1.,0.,1.);return v*mix(vec3(1.),k,s);}
void main(){
  vec2 p=gl_FragCoord.xy;vec3 col=uBg;
  /* dim bubbles behind the text column (uV = fraction of width covered by text; 0 = none) */
  float vis=uV>0.?mix(.5,1.,smoothstep(uV*.75,uV*1.1,p.x/uR.x)):.6;
  for(int k=0;k<40;k++){float fk=float(k);vec4 s=h4(fk*17.31+3.);
    float r=mix(8.,68.,pow(s.x,2.3))*uS;
    float sp=(14.+30.*(1.-s.x))*uS;float L=uR.y+2.*r;
    float y=-r+fract(s.y+uT*sp/L)*L;
    float x=s.z*uR.x+sin(uT*(.22+.3*s.w)+s.y*6.28)*(8.+r*.5)*uS;
    vec2 q=(p-vec2(x,y))/r;float d=length(q);
    if(d<1.){
      float edge=smoothstep(1.,1.-1.6/r,d);
      float ang=atan(q.y,q.x);
      float hue=fract(s.w+.10*sin(ang*2.+uT*.25+fk));
      vec3 bc=uD>.5?hsv(hue,.62,1.):hsv(hue,.78,.88);
      float rim=pow(smoothstep(.62,1.,d),1.6);
      float a=edge*(.07+.80*rim)*vis*(uD>.5?.9:.85);
      col=mix(col,bc,a);
      float hl=smoothstep(.30,.0,length(q-vec2(-.38,.42)))+.5*smoothstep(.13,.0,length(q-vec2(.44,-.46)));
      col=uD>.5?col+vec3(hl)*edge*vis*.75:mix(col,vec3(1.),clamp(hl,0.,1.)*edge*vis*.9);}}
  gl_FragColor=vec4(col,1.);}`;
  let cv=null,gl=null,U={},t0=0,still='';
  const dark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
  const off=()=>document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches;
  function init(c){cv=c;gl=c.getContext('webgl',{antialias:false,alpha:false});
    if(!gl){c.dataset.r='none';return false}
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn('bubbles',gl.getShaderInfoLog(o));return null}return o};
    const v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,FS);if(!v||!f){c.dataset.r='none';gl=null;return false}
    const pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){c.dataset.r='none';gl=null;return false}
    gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    ['uR','uT','uD','uS','uV','uBg'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;c.dataset.r='none'});
    c.dataset.r='webgl';return true}
  function draw(ms){const box=cv.parentNode,r=box.getBoundingClientRect(),d=Math.min(1.5,devicePixelRatio||1);
    const W=Math.max(1,Math.round(r.width*d)),H=Math.max(1,Math.round(r.height*d));
    if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
    const m=box.parentNode,bg=(getComputedStyle(m).backgroundColor.match(/[\d.]+/g)||[255,255,255]).map(Number);
    const lt=m.querySelector('.ms-left');let tv=0;
    if(lt&&r.width>820){const lr=lt.getBoundingClientRect();tv=(lr.right-r.left)/r.width}
    gl.uniform2f(U.uR,W,H);gl.uniform1f(U.uT,(ms/1000)%3600);gl.uniform1f(U.uD,dark()?1:0);
    gl.uniform1f(U.uS,d*(r.width<600?.7:1));gl.uniform1f(U.uV,tv);gl.uniform3f(U.uBg,bg[0]/255,bg[1]/255,bg[2]/255);
    gl.drawArrays(gl.TRIANGLES,0,3)}
  function loop(now){requestAnimationFrame(loop);const c=document.querySelector('.mission .bubcv');
    if(!c||document.hidden)return;
    if(c!==cv){still='';if(!init(c))return;t0=now}
    if(!gl)return;
    const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.width<2)return;
    if(off()){const key=dark()+':'+Math.round(r.width)+'x'+Math.round(r.height);if(still!==key){draw(20000);still=key}return}
    still='';draw(now-t0+20000)}
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(loop);
  return {}})();
