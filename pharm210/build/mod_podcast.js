/* ---------- Podcast ("Listen") ----------
   ADR: one self-contained module. It registers VIEWS.podcast, adds the nav items / home "More ways" tile at runtime
   (WAYS.push, DOM insert into both navs) and wraps VIEWS.topic to add a "Listen to this topic" button, so no other
   source file changes. Why: other agents own app.js/template/home2; a runtime hook avoids merge conflicts.
   Alternatives: edit template.html nav + focus.js WAYS (rejected: shared files). Trade-off: depends on WAYS/VIEWS
   being globals and on the nav markup shape (button[data-v] + svg + span).
   Audio: one shared <audio> element lives on <body>, so playback continues while she moves to other sections;
   a mini bar shows outside #podcast. Files are relative (audio/*.mp3, next to index.html); a missing file marks that
   row "Audio not loaded yet" instead of throwing. Keys: n210e4:podRate, n210e4:podPos, n210e4:podDone. */
const PODS=[
 {id:'00',title:'Lightning blueprint cram',mins:5,desc:'Every blueprint topic in one fast pass. Start here.',file:'audio/ep00_lightning.mp3',grp:1},
 {id:'01',title:'Neuro: topics 1-4, 38-41',mins:11,desc:'Headache, migraine, seizures, muscle relaxants.',file:'audio/ep01_neuro.mp3',grp:2},
 {id:'02',title:'Eye, ear, skin: topics 5-18',mins:18,desc:'Glaucoma drops, ear meds, acne, psoriasis, burns.',file:'audio/ep02_eye_ear_skin.mp3',grp:2},
 {id:'03',title:'Substance use and ADHD: topics 19-28',mins:14,desc:'Withdrawal, overdose reversal, stimulants.',file:'audio/ep03_substance_adhd.mp3',grp:2},
 {id:'04',title:'Psychosis, mood, sleep: topics 29-37',mins:12.5,desc:'Antipsychotics, antidepressants, lithium, sleep and anxiety.',file:'audio/ep04_psych.mp3',grp:2},
 {id:'05',title:'Question drill: Neuro',mins:null,desc:'Hear a question, pause, answer, then hear why.',file:'audio/ep05_drill_neuro.mp3',grp:3},
 {id:'06',title:'Question drill: Eye, ear, skin',mins:null,desc:'Hear a question, pause, answer, then hear why.',file:'audio/ep06_drill_eye_ear_skin.mp3',grp:3},
 {id:'07',title:'Question drill: Substance use and ADHD',mins:null,desc:'Hear a question, pause, answer, then hear why.',file:'audio/ep07_drill_substance_adhd.mp3',grp:3},
 {id:'08',title:'Question drill: Psych',mins:null,desc:'Hear a question, pause, answer, then hear why.',file:'audio/ep08_drill_psych.mp3',grp:3},
 {id:'10',title:'Top exam traps',mins:null,desc:'The answer choices that look right and are not.',file:'audio/ep10_traps.mp3',grp:3},
 {id:'09',title:'Exam-morning must-knows',mins:10,desc:'Play on exam day. Calm, short, high-yield.',file:'audio/ep09_morning.mp3',grp:4}];
const POD_GRP={1:['Step 1','Start here'],2:['Step 2','Topic episodes'],3:['Step 3','Question drills and traps'],4:['Exam day','Morning of the exam']};
const POD_RATES=[1,1.25,1.5,1.75,2];
const Pod={a:null,cur:null,bad:{},dur:{},lastSave:0,
 ls(k,d){try{const v=localStorage.getItem('n210e4:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 ss(k,v){try{localStorage.setItem('n210e4:'+k,JSON.stringify(v))}catch(e){}},
 rate(){const r=+this.ls('podRate',1);return POD_RATES.includes(r)?r:1},
 pos(){return this.ls('podPos',{})||{}},done(){return this.ls('podDone',{})||{}},
 ep(id){return PODS.find(p=>p.id===id)},
 el(){if(this.a)return this.a;const a=document.createElement('audio');a.preload='none';a.id='podaudio';document.body.appendChild(a);this.a=a;
  a.addEventListener('timeupdate',()=>{this.paint();const now=Date.now();if(this.cur&&now-this.lastSave>3000){this.lastSave=now;this.savePos()}});
  a.addEventListener('loadedmetadata',()=>{if(this.cur&&isFinite(a.duration))this.dur[this.cur]=a.duration;this.paint();this.msPos()});
  a.addEventListener('play',()=>{this.paint();this.msState()});
  a.addEventListener('pause',()=>{this.savePos();this.paint();this.msState()});
  a.addEventListener('ratechange',()=>this.msPos());
  a.addEventListener('ended',()=>{const id=this.cur;const d=this.done();d[id]=1;this.ss('podDone',d);const p=this.pos();delete p[id];this.ss('podPos',p);
   const nx=this.ls('podAuto',true)?this.next(id):null;this.repaintList();if(nx)this.play(nx,true);else this.paint()});
  a.addEventListener('error',()=>{if(!this.cur)return;this.bad[this.cur]=1;this.repaintList();this.paint()});
  return a},
 order(){return [...PODS].sort((x,y)=>x.grp-y.grp||PODS.indexOf(x)-PODS.indexOf(y))},
 next(id){const o=this.order();const i=o.findIndex(p=>p.id===id);for(let k=i+1;k<o.length;k++){if(!this.bad[o[k].id]&&o[k].grp!==4)return o[k].id}return null},
 prev(id){const o=this.order();const i=o.findIndex(p=>p.id===id);for(let k=i-1;k>=0;k--){if(!this.bad[o[k].id])return o[k].id}return null},
 savePos(){const a=this.a;if(!a||!this.cur||!isFinite(a.currentTime))return;const p=this.pos();
  if(a.currentTime>3&&!(isFinite(a.duration)&&a.duration-a.currentTime<5))p[this.cur]=Math.floor(a.currentTime);else delete p[this.cur];this.ss('podPos',p)},
 play(id,auto){const e=this.ep(id);if(!e)return;const a=this.el();
  if(this.cur!==id){this.savePos();this.cur=id;delete this.bad[id];a.src=e.file;a.load();const st=this.pos()[id]||0;
   if(st){const go=()=>{try{a.currentTime=st}catch(x){}a.removeEventListener('loadedmetadata',go)};a.addEventListener('loadedmetadata',go)}}
  a.playbackRate=this.rate();a.defaultPlaybackRate=this.rate();this.meta(e);
  const p=a.play();if(p&&p.catch)p.catch(err=>{if(err&&err.name==='NotAllowedError'&&auto){this.paint();return}if(err&&err.name!=='AbortError'){this.bad[id]=1;this.repaintList()}this.paint()});
  this.repaintList();this.paint()},
 toggle(){const a=this.el();if(!this.cur){const o=this.order();const pos=this.pos();const d=this.done();const f=o.find(p=>pos[p.id]&&!this.bad[p.id])||o.find(p=>!d[p.id]&&!this.bad[p.id])||o[0];this.play(f.id);return}
  if(a.paused){a.playbackRate=this.rate();const p=a.play();if(p&&p.catch)p.catch(()=>{})}else a.pause()},
 skip(s){const a=this.el();if(!this.cur||!isFinite(a.currentTime))return;const d=isFinite(a.duration)?a.duration:1e9;a.currentTime=Math.max(0,Math.min(d-.25,a.currentTime+s));this.paint()},
 seek(frac){const a=this.el();if(!this.cur||!isFinite(a.duration))return;a.currentTime=frac*a.duration;this.paint()},
 setRate(r){this.ss('podRate',r);const a=this.el();a.playbackRate=r;a.defaultPlaybackRate=r;
  document.querySelectorAll('.pod-rate button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===r));this.msPos()},
 toggleDone(id){const d=this.done();d[id]?delete d[id]:d[id]=1;this.ss('podDone',d);this.repaintList()},
 meta(e){if(!('mediaSession' in navigator))return;try{
  navigator.mediaSession.metadata=new MediaMetadata({title:e.id+' · '+e.title,artist:'NURS 210 Pharm Exam 4',album:'Study lab podcast'});
  const H={play:()=>this.toggle(),pause:()=>this.el().pause(),seekbackward:d=>this.skip(-((d&&d.seekOffset)||15)),seekforward:d=>this.skip((d&&d.seekOffset)||30),
   previoustrack:()=>{const p=this.prev(this.cur);if(p)this.play(p)},nexttrack:()=>{const n=this.next(this.cur);if(n)this.play(n)},
   seekto:d=>{const a=this.el();if(d&&d.seekTime!=null){a.currentTime=d.seekTime;this.paint()}}};
  Object.keys(H).forEach(k=>{try{navigator.mediaSession.setActionHandler(k,H[k])}catch(x){}})}catch(x){}},
 msState(){if('mediaSession' in navigator)try{navigator.mediaSession.playbackState=this.a&&!this.a.paused?'playing':'paused'}catch(x){}},
 msPos(){const a=this.a;if(!a||!('mediaSession' in navigator)||!navigator.mediaSession.setPositionState||!isFinite(a.duration))return;
  try{navigator.mediaSession.setPositionState({duration:a.duration,playbackRate:a.playbackRate,position:Math.min(a.currentTime,a.duration)})}catch(x){}},
 fmt(s){if(!isFinite(s)||s<0)s=0;s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},
 len(e){const d=this.dur[e.id];return d?Math.round(d/60)+' min':e.mins?e.mins+' min':'drill'},
 probe(){PODS.forEach(e=>{if(this.dur[e.id]||this.bad[e.id]||e.id===this.cur)return;const x=new Audio();x.preload='metadata';
  x.addEventListener('loadedmetadata',()=>{if(isFinite(x.duration)){this.dur[e.id]=x.duration;const r=document.querySelector(`.pod-row[data-id="${e.id}"] .pod-len`);if(r)r.textContent=this.len(e)}x.src=''},{once:true});
  x.addEventListener('error',()=>{if(!x.getAttribute('src'))return;this.bad[e.id]=1;this.repaintList()},{once:true});x.src=e.file})},
 rowHTML(e){const d=this.done(),p=this.pos(),on=this.cur===e.id,playing=on&&this.a&&!this.a.paused,bad=this.bad[e.id];
  return `<div class="pod-row${on?' on':''}${d[e.id]?' done':''}${bad?' bad':''}" data-id="${e.id}">
   <button class=pod-pl onclick="Pod.${on?'toggle()':`play('${e.id}')`}" aria-label="${playing?'Pause':'Play'} episode ${e.id}: ${esc(e.title)}" ${bad?'disabled':''}>${bad?'–':playing?'❚❚':'▶'}</button>
   <span class=pod-tx><b><em>${e.id}</em>${esc(e.title)}</b><small>${bad?'<strong class=pod-miss>Audio not loaded yet</strong>':esc(e.desc)}</small>
   <small class=pod-sub><span class=pod-len>${this.len(e)}</span>${p[e.id]&&!bad?` · resume at ${this.fmt(p[e.id])}`:''}</small></span>
   <button class=pod-ck onclick="Pod.toggleDone('${e.id}')" aria-pressed=${!!d[e.id]} aria-label="${d[e.id]?'Mark not done':'Mark done'}: episode ${e.id}" title="${d[e.id]?'Done':'Mark done'}">✓</button></div>`},
 listHTML(){const o=this.order();return [1,2,3,4].map(g=>`<section class=pod-grp><h3><span>${POD_GRP[g][0]}</span>${POD_GRP[g][1]}</h3>${o.filter(e=>e.grp===g).map(e=>this.rowHTML(e)).join('')}</section>`).join('')},
 repaintList(){const h=document.getElementById('podlist');if(h)h.innerHTML=this.listHTML();this.paint()},
 playerHTML(){const r=this.rate();return `<div class="card pod-player" id=podplayer>
  <div class=pod-now><small>Now playing</small><b id=pod-title>Nothing yet. Tap Play to start with episode 00.</b></div>
  <input id=pod-seek class=pod-seek type=range min=0 max=1000 value=0 aria-label="Position in episode" oninput="Pod.seek(this.value/1000)">
  <div class=pod-time><span id=pod-t0>0:00</span><span id=pod-t1>0:00</span></div>
  <div class=pod-ctl><button class=pod-sk onclick="Pod.skip(-15)" aria-label="Back 15 seconds">↺<small>15</small></button>
   <button class=pod-big id=pod-pp onclick="Pod.toggle()" aria-label="Play">▶</button>
   <button class=pod-sk onclick="Pod.skip(30)" aria-label="Forward 30 seconds">↻<small>30</small></button></div>
  <div class=pod-rate role=group aria-label="Playback speed">${POD_RATES.map(x=>`<button data-r="${x}" aria-pressed=${x===r} onclick="Pod.setRate(${x})">${x}x</button>`).join('')}</div>
  <label class=pod-auto><input type=checkbox id=pod-autonext ${this.ls('podAuto',true)?'checked':''} onchange="Pod.ss('podAuto',this.checked)"> Play the next episode automatically</label></div>`},
 paint(){const a=this.a,e=this.cur&&this.ep(this.cur);const playing=a&&!a.paused;
  const t=document.getElementById('pod-title');if(t)t.innerHTML=e?(this.bad[e.id]?`${e.id} · ${esc(e.title)} <strong class=pod-miss>Audio not loaded yet</strong>`:`${e.id} · ${esc(e.title)}`):'Nothing yet. Tap Play to start with episode 00.';
  const pp=document.getElementById('pod-pp');if(pp){pp.textContent=playing?'❚❚':'▶';pp.setAttribute('aria-label',playing?'Pause':'Play')}
  const cur=a&&isFinite(a.currentTime)?a.currentTime:0,dur=a&&isFinite(a.duration)?a.duration:0;
  const sk=document.getElementById('pod-seek');if(sk&&document.activeElement!==sk){sk.value=dur?Math.round(cur/dur*1000):0;sk.style.setProperty('--p',(dur?cur/dur*100:0)+'%')}
  const t0=document.getElementById('pod-t0'),t1=document.getElementById('pod-t1');if(t0)t0.textContent=this.fmt(cur);if(t1)t1.textContent=dur?'-'+this.fmt(dur-cur):'0:00';
  document.querySelectorAll('.pod-row').forEach(r=>{const on=r.dataset.id===this.cur;r.classList.toggle('on',on);const b=r.querySelector('.pod-pl');if(b&&!b.disabled)b.textContent=on&&playing?'❚❚':'▶'});
  this.mini()},
 mini(){let m=document.getElementById('podmini');const v=(location.hash.slice(1)||'home').split('-')[0];const show=this.cur&&v!=='podcast'&&this.a&&(!this.a.paused||this.a.currentTime>0);
  if(!show){if(m)m.remove();return}
  if(!m){m=document.createElement('div');m.id='podmini';m.className='pod-mini';document.body.appendChild(m)}
  const e=this.ep(this.cur),playing=!this.a.paused;
  m.innerHTML=`<button class=pod-mpp onclick="Pod.toggle()" aria-label="${playing?'Pause':'Play'}">${playing?'❚❚':'▶'}</button><button class=pod-mt onclick="location.hash='podcast'" aria-label="Open the podcast player">🎧 <span>${e.id} · ${esc(e.title)}</span></button>`}};
/* Episode for a guide topic id (b1..b41). */
function podFor(tid){const n=+String(tid||'').replace(/^b/,'');if(!n)return null;
 if((n>=1&&n<=4)||(n>=38&&n<=41))return'01';if(n>=5&&n<=18)return'02';if(n>=19&&n<=28)return'03';if(n>=29&&n<=37)return'04';return null}
VIEWS.podcast=(arg)=>{const d=Pod.done();const n=PODS.filter(p=>d[p.id]).length;
 return `<div class=sec-h><h2>🎧 Listen: Pharm Exam 4 podcast</h2><p>${n} of ${PODS.length} done · works with your phone's lock screen</p></div>
 <div class="card pod-howto"><b>How to use it</b><ol><li><b>Start here:</b> 00 Lightning cram (5 min).</li><li>Then the topic episodes, 01 to 04.</li><li>Then the question drills and the traps episode.</li><li><b>On exam day:</b> 09 Exam-morning must-knows.</li></ol></div>
 ${Pod.playerHTML()}<div id=podlist class=pod-list>${Pod.listHTML()}</div>`};
VIEWS.podcast.after=(arg)=>{Pod.el();Pod.paint();Pod.probe();if(arg&&Pod.ep(arg)){history.replaceState(null,'','#podcast');Pod.play(arg)}};
/* "Listen to this topic" button on #topic-bN. */
(()=>{const base=VIEWS.topic;if(!base)return;const w=function(id){let h=base.apply(this,arguments);const ep=podFor(id);
  if(ep&&typeof h==='string'){const e=Pod.ep(ep);h=h.replace('</article>',`<button class="btn pod-topic" onclick="location.hash='podcast-${ep}'" aria-label="Listen to episode ${ep}: ${esc(e.title)}">🎧 Listen to this topic <small>ep ${ep}</small></button></article>`)}return h};
 Object.defineProperty(w,'after',{get(){return base.after},set(v){base.after=v},configurable:true});VIEWS.topic=w})();
/* Nav: rail (Learn group, after Cram sheet) and phone bottom bar (before More); home "More ways to study" tile. */
(()=>{const ic='<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 aria-hidden=true><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x=3 y=14 width=5 height=7 rx=2 /><rect x=16 y=14 width=5 height=7 rx=2 /></svg>';
 const mk=(rail)=>{const b=document.createElement('button');b.dataset.v='podcast';b.setAttribute('onclick',"location.hash='podcast'");if(rail){b.title='Listen';b.innerHTML=ic+'<span>Listen</span>'}else b.innerHTML=ic+'Listen';return b};
 const rail=document.querySelector('nav.rail');if(rail&&!rail.querySelector('[data-v=podcast]')){const after=rail.querySelector('[data-v=cram]');after?after.after(mk(1)):rail.appendChild(mk(1))}
 const bot=document.querySelector('nav.bottom');if(bot&&!bot.querySelector('[data-v=podcast]')){const more=bot.querySelector('[data-v=more]');more?more.before(mk(0)):bot.appendChild(mk(0))}
 if(typeof WAYS!=='undefined'&&!WAYS.some(w=>w[0]==='podcast'))WAYS.splice(Math.min(3,WAYS.length),0,['podcast','🎧','Listen','#0F766E']);
 if(typeof WAY_SVG!=='undefined')WAY_SVG.podcast='<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>';
 window.addEventListener('hashchange',()=>Pod.mini());
 const st=document.createElement('style');const f=n=>`calc(${n}px*var(--ts,1))`;st.textContent=`
.pod-howto ol{margin:6px 0 0;padding-left:22px;font-size:${f(14.5)};line-height:1.6}
.pod-player{display:flex;flex-direction:column;gap:10px}
.pod-now small{display:block;font-size:${f(11.5)};text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:700}
.pod-now b{font-size:${f(17)};line-height:1.35;overflow-wrap:anywhere}
.pod-seek{-webkit-appearance:none;appearance:none;width:100%;height:28px;background:transparent;margin:0;cursor:pointer}
.pod-seek::-webkit-slider-runnable-track{height:8px;border-radius:99px;background:linear-gradient(var(--accent),var(--accent)) 0/var(--p,0%) 100% no-repeat,var(--surface3)}
.pod-seek::-moz-range-track{height:8px;border-radius:99px;background:var(--surface3)}.pod-seek::-moz-range-progress{height:8px;border-radius:99px;background:var(--accent)}
.pod-seek::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:var(--accent);border:3px solid var(--surface);margin-top:-8px;box-shadow:0 1px 4px rgba(0,0,0,.3)}
.pod-seek::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--accent);border:3px solid var(--surface)}
.pod-time{display:flex;justify-content:space-between;font-size:${f(13)};color:var(--ink2);font-variant-numeric:tabular-nums;margin-top:-6px}
.pod-ctl{display:flex;justify-content:center;align-items:center;gap:22px}
.pod-ctl button{border:1px solid var(--line-strong);background:var(--surface2);color:var(--ink);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-direction:column;line-height:1}
.pod-sk{width:60px;height:60px;font-size:${f(22)}}.pod-sk small{font-size:${f(11)};font-weight:700}
.pod-big{width:76px;height:76px;font-size:${f(28)};background:var(--accent)!important;border-color:var(--accent)!important;color:var(--on-accent)!important;box-shadow:0 4px 14px var(--accent-ring)}
.pod-rate{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
.pod-rate button{min-width:52px;min-height:44px;border-radius:12px;border:1px solid var(--line-strong);background:var(--surface);color:var(--ink2);font-weight:700;font-size:${f(14)}}
.pod-rate button[aria-pressed=true]{background:var(--ink);color:var(--surface);border-color:var(--ink)}
.pod-auto{display:flex;align-items:center;gap:8px;justify-content:center;font-size:${f(13.5)};color:var(--ink2);min-height:36px}.pod-auto input{width:20px;height:20px}
.pod-list{display:flex;flex-direction:column;gap:16px}
.pod-grp h3{font-size:${f(15)};margin:0 0 8px;display:flex;gap:8px;align-items:center}
.pod-grp h3 span{background:var(--accent-weak);color:var(--accent);border-radius:99px;padding:2px 10px;font-size:${f(12)};text-transform:uppercase;letter-spacing:.06em}
.pod-row{display:flex;align-items:center;gap:12px;background:var(--surface);border:1px solid var(--line-strong);border-radius:16px;padding:10px 12px;margin-bottom:8px;min-width:0}
.pod-row.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-ring)}
.pod-row.done .pod-tx b{color:var(--muted)}
.pod-pl{flex:none;width:52px;height:52px;border-radius:50%;border:0;background:var(--accent);color:var(--on-accent);font-size:${f(18)};font-weight:700}
.pod-row.bad .pod-pl{background:var(--surface3);color:var(--muted)}
.pod-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.pod-tx b{font-size:${f(15.5)};line-height:1.3;overflow-wrap:anywhere}.pod-tx b em{font-style:normal;font-variant-numeric:tabular-nums;color:var(--accent);margin-right:8px}
.pod-tx small{font-size:${f(13)};color:var(--ink2);line-height:1.4;overflow-wrap:anywhere}.pod-sub{color:var(--muted)!important}
.pod-miss{color:#B45309;font-weight:700}[data-theme=dark] .pod-miss{color:#FBBF24}
.pod-ck{flex:none;width:46px;height:46px;border-radius:50%;border:2px solid var(--line-strong);background:transparent;color:transparent;font-size:${f(20)};font-weight:800}
.pod-ck[aria-pressed=true]{background:#16A34A;border-color:#16A34A;color:#fff}
.pod-topic{margin-top:12px;min-height:44px;font-size:${f(14)}}.pod-topic small{color:var(--muted);font-weight:600}
.pod-mini{position:fixed;right:16px;bottom:16px;z-index:40;display:flex;align-items:center;gap:6px;max-width:min(420px,calc(100vw - 32px));background:var(--surface);color:var(--ink);border:1px solid var(--line-strong);border-radius:999px;padding:6px 8px 6px 6px;box-shadow:0 6px 24px rgba(0,0,0,.18)}
.pod-mpp{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:var(--accent);color:var(--on-accent);font-weight:700}
.pod-mt{min-width:0;border:0;background:transparent;color:var(--ink);font-weight:650;font-size:${f(13.5)};display:flex;gap:6px;align-items:center;min-height:44px;padding:0 8px}
.pod-mt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:760px){.pod-mini{bottom:calc(72px + env(safe-area-inset-bottom));right:10px;left:10px;max-width:none}.pod-ctl{gap:16px}.pod-row{padding:10px}}
@media (prefers-reduced-motion:reduce){.pod-row,.pod-mini{transition:none}}`;document.head.appendChild(st)})();
