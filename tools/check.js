const fs=require('fs');const h=fs.readFileSync('dist/index.html','utf8');
const js=h.split('<script>')[1].split('</script>')[0].replace('boot();','');
fs.writeFileSync('/tmp/hubjs.js',js+'\nmodule.exports={G,QB:typeof QB!=="undefined"?QB:[],CMP:typeof CMP!=="undefined"?CMP:[],SW:typeof SW!=="undefined"?SW:[],PM:typeof PM!=="undefined"?PM:[],TR:typeof TR!=="undefined"?TR:[],MK:typeof MK!=="undefined"?MK:[],NGN:typeof NGN!=="undefined"?NGN:[],XQ:typeof XQ!=="undefined"?XQ:[]};');
global.document={addEventListener(){},querySelector:()=>({}),querySelectorAll:()=>[],documentElement:{setAttribute(){},removeAttribute(){}}};
global.window={addEventListener(){}};global.location={hash:''};global.localStorage={getItem:()=>null,setItem(){}};
let G;try{G=require('/tmp/hubjs.js').G}catch(e){console.log('ERR',e.message,e.stack.split('\n').slice(0,3).join('\n'));process.exit(1)}
console.log(G.length,'topics');console.log(G.map(t=>t.ch+':'+(t.bp||'x')).join(' '));
for(const t of G)for(const k of ['id','ch','title','kc','body','slides','region'])if(!t[k])console.log('MISSING',t.id,k);
const bps=G.filter(t=>t.bp).map(t=>t.bp).sort((a,b)=>a-b);for(let i=1;i<=46;i++)if(!bps.includes(i))console.log('missing bp',i);
// tag balance
for(const t of G){for(const tag of ['ul','ol','table','div','h4','li','b','p']){const o=(t.body.match(new RegExp('<'+tag+'[ >]','g'))||[]).length,c=(t.body.match(new RegExp('</'+tag+'>','g'))||[]).length;if(o!==c)console.log('UNBALANCED',t.id,tag,o,c)}}
// question checks
const M=require('/tmp/hubjs.js');
const QBx=M.QB;console.log('QB items',QBx.length);
const ids=new Set();for(const q of QBx){if(ids.has(q.id))console.log('DUP id',q.id);ids.add(q.id);
 if(!G.find(t=>t.id===q.tp))console.log('bad tp',q.id);
 const f=q.fmt;
 if((f==='mc'||f==='sata')){const c=q.o.filter(o=>o[1]).length;if(f==='mc'&&c!==1)console.log('mc needs 1 correct',q.id,c);if(f==='sata'&&c<2)console.log('sata few',q.id);if(q.o.some(o=>!o[2]))console.log('no rat',q.id);
   const L=q.o.map(o=>o[0].length),cl=q.o.filter(o=>o[1]).map(o=>o[0].length);if(f==='mc'&&cl[0]===Math.max(...L)&&cl[0]>1.25*L.filter(x=>x!==cl[0]).reduce((a,b)=>Math.max(a,b),0))console.log('LONGEST-GIVEAWAY',q.id)}
 if(f==='mx'&&q.rows.some(r=>typeof r[1]!=='number'||r[1]>=q.cols.length))console.log('mx bad',q.id);
 if(f==='mxm'&&q.rows.some(r=>!Array.isArray(r[1])))console.log('mxm bad',q.id);
 if(f==='cloze'){const n=(q.s.match(/\{\d\}/g)||[]).length;if(n!==q.b.length)console.log('cloze blanks',q.id);q.b.forEach((b,i)=>{if(b.filter(o=>o[1]).length!==1)console.log('cloze correct',q.id,i)})}
 if(f==='bow'){if(q.c.filter(o=>o[1]).length!==1||q.a.filter(o=>o[1]).length!==2||q.m.filter(o=>o[1]).length!==2)console.log('bow counts',q.id)}
 if(f==='hl'){const k=q.p.filter(x=>typeof x!=='string');if(!k.some(x=>x[1]))console.log('hl none',q.id)}
}
const byTp={};QBx.forEach(q=>byTp[q.tp]=(byTp[q.tp]||0)+1);console.log('per topic',JSON.stringify(byTp));
const C=M.CMP;console.log('CMP groups',C.length);
for(const g of C){for(const k of ['patho','cues','act','meds','comp','teach']){if(!g.cells[k]||g.cells[k].length!==g.conds.length)console.log('CMP cells',g.id,k)}if(!g.recall||g.recall.length<4)console.log('recall few',g.id)}
QBx.filter(q=>q.fmt==='num').forEach(q=>{if(typeof q.ans!=='number'||!q.steps)console.log('num bad',q.id)});
{const c={};QBx.forEach(q=>c[q.tp]=(c[q.tp]||0)+1);const miss=G.filter(t=>!c[t.id]).map(t=>t.id);console.log('topics without QB',miss.join(',')||'none')}
// generic validation for SW and PM + cross-pool duplicate detection
function val(pool,name){const ids=new Set();for(const q of pool){if(ids.has(q.id))console.log(name,'DUP id',q.id);ids.add(q.id);if(!G.find(t=>t.id===q.tp))console.log(name,'bad tp',q.id);
 if(q.fmt==='mc'&&q.o.filter(o=>o[1]).length!==1)console.log(name,'mc correct',q.id);
 if(q.fmt==='mc'){const L=q.o.map(o=>o[0].length),c=q.o.find(o=>o[1])[0].length,mx=Math.max(...q.o.filter(o=>!o[1]).map(o=>o[0].length));if(c>1.25*mx&&c>40)console.log(name,'LONGEST-GIVEAWAY',q.id,c,mx)}
 if(q.fmt==='sata'&&q.o.filter(o=>o[1]).length<2)console.log(name,'sata few',q.id)}
 console.log(name,pool.length)}
val(M.SW,'SW');val(M.PM,'PM');val(M.TR,'TR');val(M.MK,'MK');const NGI=[];M.NGN.forEach(c=>c.items.forEach((q,k)=>NGI.push(Object.assign({id:c.id+'-i'+k,tp:c.tp},q))));val(NGI,'NGN-items');val(M.XQ,'XQ');console.log('NGN cases',M.NGN.length,M.NGN.filter(c=>c.items.length!==6).map(c=>c.id));
const allIds=[...QBx,...M.SW,...M.PM,...M.TR,...M.MK].map(q=>q.id);const dup=allIds.filter((x,i)=>allIds.indexOf(x)!==i);console.log('cross-pool dup ids',dup.length);
// near-duplicate stems + repeated tested facts across pools (uniqueness rule).
// STOP = question boilerplate ("Which ... should the nurse include? Select all that apply") that made unrelated items look alike.
// FACT = correct-answer text overlap (> .6), a closer proxy for "same tested fact" than stem wording.
// ALLOW = pairs reviewed by hand: different scenario and different tested fact (reason recorded). Add only after review.
const STOP=new Set("which what should nurse nurses select that apply include includes client clients first priority best most action actions intervention interventions instruction instructions information teaching points point plans plan care today with following four receives report caring preparing statement statements finding findings indicates indicate understanding further need needs response take expect expected would about this from have when after their there before will been into them they your during".split(' '));
const ALLOW={
 'qb21-02|sw21-01':'Stage 1 in dark skin (no blanch test, deeper tone) vs light skin non-blanchable redness',
 'qb21-28|px-p19':'single best action vs full CO priority sequence; different scenarios',
 'qb50-27|mk51-10':'tenofovir nephrotoxicity vs contrast risk before CT',
 'mk51-10|ng-b2-i4':'contrast risk before CT vs drug-induced creatinine rise in case',
 'qb50-27|ng-b2-i4':'creatinine is the answer in different topics (b9 vs b2) and clients',
 'pm50-02|px-p01':'HE + lactulose due vs variceal bleed sequence; shared airway-first principle only',
 'tr21-07|sim-b11-c2':'wound measurement trend vs synthetic liver labs (answer words only)',
 'qb21-32|mk21-11':'Parkland on-time arrival vs late arrival with prior fluid',
 'qb21-34|mk21-12':'different Rule of Nines area sets',
 'qb50-07|ng-b1-i0':'highlight boilerplate; different notes and topics',
 'qb51-15|tr51-09':'teaching SATA vs definition cloze (b18 has one core fact)',
 'tr51-28|ng-b10-i2':'matrix boilerplate; Whipple systems vs liver complications',
 'ng-b13-i0|med-urso-h2':'matrix boilerplate; hepatitis diet vs ursodiol'};
const norm=s=>new Set((s||'').replace(/<[^>]+>/g,' ').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>3&&!STOP.has(w)));
const ansN=q=>new Set((q.o||[]).filter(o=>o[1]).map(o=>o[0]).join(' ').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>(w.length>3||/\d/.test(w))&&!STOP.has(w)));
const all=[...QBx.map(q=>['QB',q]),...M.SW.map(q=>['SW',q]),...M.PM.map(q=>['PM',q]),...M.TR.map(q=>['TR',q]),...M.MK.map(q=>['MK',q]),...NGI.map(q=>['NG',q]),...M.XQ.map(q=>['XQ',q])].map(([p,q])=>[p,q.id,norm(q.stem),ansN(q)]);
const Jac=(a,b)=>{if(!a.size||!b.size)return 0;let n=0;a.forEach(w=>{if(b.has(w))n++});return n/(a.size+b.size-n)};
let near=0,fact=0,allowed=0;for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){if(all[i][0]===all[j][0])continue;
 const s=Jac(all[i][2],all[j][2]),a=all[i][3].size>2?Jac(all[i][3],all[j][3]):0;if(s<=0.42&&a<=0.6)continue;
 const k1=all[i][1]+'|'+all[j][1],k2=all[j][1]+'|'+all[i][1];if(ALLOW[k1]||ALLOW[k2]){allowed++;continue}
 if(s>0.42){near++;console.log('NEAR',all[i][1],all[j][1],s.toFixed(2))}if(a>0.6){fact++;console.log('FACT',all[i][1],all[j][1],a.toFixed(2))}}
console.log('near-dup pairs',near,'repeated-fact pairs',fact,'allowed (reviewed)',allowed);
process.exit(0);
