/* Page-side contrast audit (used by tools/play_a11y.py). Text >= 7:1, control boundaries >= 3:1. */
(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});const memo={};
  const rgba=c=>{if(memo[c])return memo[c].slice();cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;memo[c]=[d[0],d[1],d[2],d[3]/255];return memo[c].slice()};
  const over=(top,base)=>{const a=top[3];return [0,1,2].map(i=>top[i]*a+base[i]*(1-a)).concat(1)};
  const lum=c=>{const f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  function backdrop(el){const chain=[];for(let e=el;e;e=e.parentElement)chain.unshift(e);let bg=rgba(getComputedStyle(document.body).backgroundColor),grad=false,op=1,canvas=false;
    for(const e of chain){const s=getComputedStyle(e);const c=rgba(s.backgroundColor);if(e.classList&&e.classList.contains('run-stage'))canvas=true;
      if(c[3]>0){bg=over(c,bg);if(c[3]>.9){grad=false;canvas=false}}
      if(/gradient\(/.test(s.backgroundImage))grad=true;op*=parseFloat(s.opacity)}
    return {bg,grad,op,canvas}}
  const sig=e=>{const one=x=>x.tagName.toLowerCase()+(x.id&&!/\d/.test(x.id)?'#'+x.id:'')+[...(x.classList||[])].slice(0,3).map(c=>'.'+c).join('');return (e.parentElement?one(e.parentElement)+'>':'')+one(e)};
  const visible=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')return false;if(r.right<=0||r.left>=innerWidth)return false;return true};
  const text=[],ctl=[];let n=0,min=99,minAt='';
  for(const e of document.body.querySelectorAll('*')){
    if(!visible(e)||e.closest('[disabled],[aria-disabled=true],.sr-only'))continue;
    const own=[...e.childNodes].filter(t=>t.nodeType===3).map(t=>t.textContent).join('').trim();
    const field=/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName);
    if(!(field||/[\p{L}\p{N}✓✗]/u.test(own)))continue;
    const s=getComputedStyle(e),svg=e.namespaceURI.includes('svg');
    if(svg&&!/^(text|tspan)$/.test(e.tagName))continue;
    const b=backdrop(e);if(b.op<.15)continue;
    let fg=rgba(svg?s.fill:(s.webkitTextFillColor||s.color));
    if(svg){const sv=e.ownerSVGElement,r=e.getBoundingClientRect(),mx=r.x+r.width/2,my=r.y+r.height/2;if(sv){for(const sh of sv.querySelectorAll('rect,circle,ellipse,path,polygon')){if(!(sh.compareDocumentPosition(e)&4))continue;const q=sh.getBoundingClientRect();if(mx>=q.left&&mx<=q.right&&my>=q.top&&my<=q.bottom){const f=getComputedStyle(sh).fill;if(f&&f!=='none'&&!f.startsWith('url')){const c=rgba(f);c[3]*=parseFloat(getComputedStyle(sh).fillOpacity);b.bg=over(c,b.bg)}}}}}
    fg=over([fg[0],fg[1],fg[2],fg[3]*b.op],b.bg);const r=ratio(fg,b.bg);n++;
    const bad=r<6.995||b.grad||b.canvas;if(!b.grad&&!b.canvas&&r<min){min=r;minAt=sig(e)}
    if(bad)text.push({s:sig(e),r:+r.toFixed(2),t:(own||e.value||'').slice(0,30),g:b.grad?'grad':b.canvas?'canvas':'',fg:fg.slice(0,3).map(Math.round).join(),bg:b.bg.slice(0,3).map(Math.round).join()})}
  let cmin=99;
  for(const e of document.body.querySelectorAll('button,input,select,textarea,[role=button],[role=switch]')){
    if(!visible(e)||e.disabled)continue;const s=getComputedStyle(e),p=backdrop(e.parentElement);if(p.op<.05||p.canvas)continue;
    const own=over(rgba(s.backgroundColor),p.bg);let best=ratio(own,p.bg);
    for(const k of ['Top','Left','Bottom'])if(parseFloat(s['border'+k+'Width'])>0&&s['border'+k+'Style']!=='none'){best=Math.max(best,ratio(over(rgba(s['border'+k+'Color']),p.bg),p.bg))}
    /* text-only buttons are identified by their label; only boxed controls and icon/empty controls need a 3:1 edge */
    const textOnly=(e.innerText||'').trim().length>1;
    if(!textOnly){cmin=Math.min(cmin,best);if(best<3)ctl.push({s:sig(e),r:+best.toFixed(2)})}
    else if(parseFloat(s.borderTopWidth)>0){if(best<3)ctl.push({s:sig(e),r:+best.toFixed(2)})}}
  return {n,min:+min.toFixed(2),minAt,text,ctl}})()
