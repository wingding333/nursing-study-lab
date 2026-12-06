#!/usr/bin/env node
/* Deterministic test: simulate many Code Run segments (runSegPlan from build/run.js) and assert no unavoidable obstacle layout. Usage: node tools/test_run_segplan.js */
const fs=require('fs'),path=require('path');const src=fs.readFileSync(path.join(__dirname,'../build/run.js'),'utf8');
const m=src.match(/\/\*PLAN-BEGIN\*\/([\s\S]*?)\/\*PLAN-END\*\//);if(!m){console.log('FAIL plan markers missing');process.exit(1)}
const RUN_SEG_STOP=+src.match(/const RUN_SEG_STOP=([\d.]+)/)[1];
const sp=eval('('+src.match(/const RUN_SPEEDS=(\{[^;]*\});/)[1].replace(/\bname:'[^']*',sub:'[^']*',/g,'')+')');
const runSegPlan=new Function('RUN_SEG_STOP',m[1]+';return runSegPlan')(RUN_SEG_STOP);
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let fails=0,segs=0,rows=0,combos=0,walls=0,stag=0;const bad=(s)=>{if(fails++<15)console.log('FAIL',s)};
for(const key of Object.keys(sp))for(let seed=1;seed<=4000;seed++){const {obs,seg,spd}=sp[key],v=spd*.5,rnd=mul(seed*7919+obs),ev=runSegPlan(rnd,obs,seg,v);segs++;
  const os=[];let lastRow=-9;
  for(const e of ev){if(e.t<0||e.t>seg-RUN_SEG_STOP+1e-9)bad(`${key}/${seed} event after stop t=${e.t}`);
    if(e.coins&&e.coins.some(l=>l<0||l>2))bad(`${key}/${seed} coin lane out of range`);
    if(e.obs){rows++;if(e.t-lastRow<.95-1e-9&&lastRow>-9)bad(`${key}/${seed} rows too close`);lastRow=e.t;
      for(const o of e.obs)os.push({k:o.k,lane:o.lane,at:e.t+30/v+o.off,t:e.t+o.off});
      const lanes=new Set(e.obs.filter(o=>o.off===0).map(o=>o.lane));if(lanes.size>=3)bad(`${key}/${seed} all lanes blocked`);
      if(lanes.size===2)walls++;if(e.obs.length===2&&e.obs[0].lane===e.obs[1].lane)combos++;if(e.obs.length===2&&e.obs[0].lane!==e.obs[1].lane&&e.obs[1].off>0)stag++}}
  if(!obs&&os.length)bad(`${key}/${seed} obstacles on Chill`);
  for(const o of os)if(o.at>seg-.4+1e-9)bad(`${key}/${seed} obstacle arrives after segment end`);
  for(let i=0;i<os.length;i++)for(let j=i+1;j<os.length;j++){const a=os[i],b=os[j],d=Math.abs(a.at-b.at);
    if(d<1e-9){const same=os.filter(o=>Math.abs(o.at-a.at)<1e-9).map(o=>o.lane);if(new Set(same).size>=3)bad(`${key}/${seed} 3-wide wall`);if(a.lane===b.lane)bad(`${key}/${seed} duplicate obstacle`)}
    else if(d<.85-1e-9)bad(`${key}/${seed} obstacles ${d.toFixed(2)}s apart`);
    else if(a.lane===b.lane&&a.k===b.k&&d<.85)bad(`${key}/${seed} same-lane same-kind too close`)}}
console.log(`segments ${segs}, obstacle rows ${rows} (walls ${walls}, combos ${combos}, staggers ${stag}), failures ${fails}`);process.exit(fails?1:0)
