/* Medication drills — Ch 50 Liver. Slide refs = Ch 50 deck. Std = standard nursing knowledge (not on slides). */
MEDS.push(
/* ===================== LACTULOSE & RIFAXIMIN ===================== */
{id:'lact',ch:'50',name:'Lactulose & rifaximin',drugs:'Lactulose (lactitol) · rifaximin <b class=std>Std</b>',src:'Ch 50 S22, S24, S52–53',
card:{act:'<b>Lactulose</b> is an osmotic laxative: it draws fluid into the colon and keeps ammonia from being absorbed, so ammonia leaves in the stool <span class=s>S24</span>. <b class=std>Std</b> <b>Rifaximin</b> is a poorly absorbed antibiotic that cuts the gut bacteria that make ammonia; it is usually added to lactulose.',
 nurse:['Usual dose <b>30 mL up to 4 times a day</b> <span class=s>S24</span>; given for encephalopathy at <b>any stage</b>','Goal: <b>2–3 soft stools/day</b> and less confusion <span class=s>S24</span>; count and describe every stool','Neuro checks: orientation, asterixis, handwriting; ammonia 10 to 80 mcg/dL','<b class=std>Std</b> Check swallow before PO; NG or retention enema if the client can\'t swallow safely','<b class=std>Std</b> Potassium, sodium, orthostatic BP with frequent stools'],
 hold:['<b class=std>Std</b> More than about 4 loose stools/day with dizziness, low K⁺ or dehydration → hold and report','<b class=std>Std</b> Signs of bowel obstruction or ileus (distention, absent bowel sounds, vomiting) → hold','Do NOT hold because stools are soft or ammonia is normal: soft stools are the goal'],
 ae:['Bloating, flatulence, cramping, very sweet taste <b class=std>Std</b>','Diarrhea → dehydration, hypokalemia, sodium shifts <b class=std>Std</b>','Too many stools can themselves worsen encephalopathy <b class=std>Std</b>'],
 teach:['"TAKE LACTULOSE!" <span class=s>S52</span>: keep taking it when thinking is clear','Report confusion or sleep-wake changes <span class=s>S52</span>','Avoid sedatives, hypnotics and opioids: they precipitate encephalopathy <span class=s>S22</span>','<b class=std>Std</b> Mix with juice or water to cut the sweetness']},
basics:[
MD.mc('lact-b1','b4','Lactulose drug class = osmotic laxative','A nurse is reviewing the drug guide before giving lactulose to Mr. Arceneaux, 63, who has hepatic encephalopathy. Which classification fits how lactulose works?',[
 ['Osmotic laxative that pulls fluid into the colon',1,'Slide 24: lactulose increases osmotic pressure to draw fluid into the colon, which gives the laxative effect and carries ammonia out in his stool.'],
 ['Bulk-forming laxative that adds fiber to stool',0,'Bulk formers such as psyllium add fiber; they do not trap ammonia and would not treat Mr. Arceneaux\'s encephalopathy.'],
 ['Stimulant laxative that irritates the colon wall',0,'Stimulants such as senna act on colon nerves; lactulose acts by osmosis, not by irritation.'],
 ['Antibiotic that suppresses ammonia-making bacteria',0,'That describes rifaximin (Std), which is often added to lactulose; lactulose itself is not an antibiotic.']],
 'Know the drug class: the mechanism of lactulose is in its class name (osmotic).','Ch 50 S24'),
MD.mc('lact-b2','b1','Usual lactulose dose 30 mL up to 4×/day','Ms. Bellweather, 58, with cirrhosis has a new prescription for lactulose. Which order matches the usual dose on the slides?',[
 ['Lactulose 30 mL PO up to 4×/day',1,'Slide 24 lists the usual dose as 30 mL up to 4 times a day, then titrated to stool response.'],
 ['Lactulose 30 mL PO once weekly',0,'Weekly dosing would not keep ammonia down; lactulose has to work every day.'],
 ['Lactulose 5 mL PO at bedtime only',0,'5 mL once a day is far below the slide dose and would not produce the 2–3 soft stools that show effect.'],
 ['Lactulose 300 mL PO every 2 hours until stool',0,'300 mL is the volume used in a retention enema (Std), not an oral dose every 2 hours.']],
 'Numbers on a slide are testable: lactulose 30 mL, up to 4 times a day.','Ch 50 S24'),
MD.mc('lact-b3','b4','Lactulose given at any stage of encephalopathy','Mr. Cardwell, 66, has early (stage I) hepatic encephalopathy: mild sleep changes and a short attention span. His daughter asks whether lactulose is "only for when he gets really confused." Which response is accurate?',[
 ['"It can be started at any stage, even early."',1,'Slide 24: lactulose may be prescribed for signs of encephalopathy regardless of stage, so it fits his stage I changes.'],
 ['"It is saved for stage III, when he can no longer stay awake."',0,'Waiting for stupor lets ammonia climb; the slide says lactulose is used at any stage.'],
 ['"It starts only after his ammonia level goes above 150 mcg/dL."',0,'The slide gives no ammonia cut-off; treatment follows his signs, and levels above 80 mcg/dL are already high.'],
 ['"It is given only if a protein-restricted diet fails first."',0,'Strict protein restriction is not required (S36); lactulose is first-line, not a backup.']],
 'Absolute words like "only" in a distractor are a warning sign.','Ch 50 S24, S36'),
MD.mc('lact-b4','b4','Rifaximin action (Std): reduces ammonia-producing gut bacteria','Rifaximin is added to lactulose for Ms. Dziedzic, 61, after her second episode of encephalopathy. Which explanation of rifaximin is accurate? <b class=std>Std</b>',[
 ['It lowers the number of gut bacteria that produce ammonia',1,'Rifaximin is a poorly absorbed antibiotic that stays in the gut and reduces ammonia-forming bacteria, adding to lactulose\'s effect.'],
 ['It replaces lactulose once her stools are soft and regular',0,'Rifaximin is added to lactulose, not used to replace it; stopping lactulose raises her relapse risk.'],
 ['It binds ammonia in her bloodstream so the kidneys clear it',0,'Rifaximin acts in the bowel lumen; it does not bind ammonia in blood.'],
 ['It is a stool softener that makes the lactulose stools formed',0,'Rifaximin is an antibiotic; it does not change stool form.']],
 'When two drugs are paired, know what each one adds.','Std; Ch 50 S24'),
MD.mc('lact-b5','b4','Expected lactulose adverse effects: bloating, flatulence, cramping','Mr. Engstrom, 70, started lactulose yesterday. Which report is an expected adverse effect the nurse can manage with teaching?',[
 ['"I feel bloated and gassy."',1,'Bloating, flatulence and mild cramping are common, expected effects of lactulose (Std) and do not require stopping it.'],
 ['"My stool looks black and sticky."',0,'Black tarry stool suggests upper GI bleeding, which in cirrhosis must be reported immediately (S52); it is not a lactulose effect.'],
 ['"I get dizzy every time I stand up."',0,'Orthostatic dizziness can mean dehydration from excess stools (Std) and needs assessment, not reassurance.'],
 ['"My hands flap when I hold them out."',0,'Asterixis signals worsening encephalopathy; it is a finding to report, not an adverse effect to expect.']],
 'Separate expected adverse effects from findings that signal complications.','Std; Ch 50 S52')],
hard:[
MD.sata('lact-h1','b1','Home lactulose teaching other than stool target: call if >4 loose stools/dizzy, mix with juice, keep taking when clear, avoid OTC sleep aids','Mr. Galvez, 59, goes home tomorrow on lactulose and rifaximin, and his wife will manage his medicines. Which points should his written instructions contain?',[
 ['Call the provider if you have more than 4 loose stools a day or feel dizzy when you stand',1,'Excess stools can dehydrate him and drop his potassium (Std), which can worsen encephalopathy; he needs a clear point to call.'],
 ['Mix each dose with juice or water if the sweet taste bothers you',1,'Lactulose is very sweet; mixing improves adherence without changing the effect (Std).'],
 ['Keep taking lactulose even on days your thinking feels clear',1,'Slide 52 stresses "TAKE LACTULOSE!": clear thinking shows it is working, not that it can stop.'],
 ['Use an over-the-counter sleep aid if your sleep is disrupted',0,'Hypnotics and sedatives precipitate encephalopathy (S22), and S52 says to avoid OTC drugs.'],
 ['Tell your family to report new confusion or day-night reversal',1,'Slide 52: monitor for mental status changes; family often notices sleep-wake reversal first.'],
 ['Stop rifaximin once the lactulose stools become soft',0,'Rifaximin is added to lactulose for ongoing prevention (Std); soft stools do not mean it can stop.'],
 ['Take an extra dose of lactulose after any heavy protein meal',0,'Doses are titrated by the provider to stool response; self-dosing after meals is not part of the plan.']],
 'For SATA teaching items, test each option against the slide wording and against safety.','Ch 50 S22, S52; Std'),
MD.mx('lact-h2','b4','Lactulose vs rifaximin vs both: which drug each property belongs to','The nurse is comparing the two drugs prescribed for Ms. Falconer, 64, who has recurrent hepatic encephalopathy. For each property, specify which drug it describes.',
 ['Lactulose','Rifaximin <b class=std>Std</b>','Both'],[
 ['Draws fluid into the colon by osmotic pressure',0,'Slide 24: the osmotic laxative effect belongs to lactulose.'],
 ['Is a poorly absorbed antibiotic acting in the gut',1,'Rifaximin (Std) stays in the bowel and kills ammonia-producing bacteria.'],
 ['Intended outcome includes less confusion',2,'Both drugs aim to lower ammonia, so both target a clearer mental status (S24).'],
 ['Can cause diarrhea that lowers serum potassium',0,'Lactulose-induced diarrhea can cause hypokalemia (Std); rifaximin does not work by producing stools.'],
 ['Has a very sweet taste that may need masking',0,'Lactulose is a sugar syrup (Std); rifaximin is a tablet.']],
 'Matrix items reward knowing what is unique to each drug versus shared.','Ch 50 S24; Std','Property'),
MD.cz('lact-h3','b4','Lactulose acidifies colon: NH3 → NH4+ trapped and excreted (Std mechanism)','Mr. Inman, 67, asks how a "sugar syrup" can lower his ammonia level. Complete the nurse\'s explanation. <b class=std>Std</b>',
 'Colon bacteria break lactulose down into acids. The acidic colon converts ammonia into {0}, which cannot cross back into the blood, so it is {1}.',[
 [['ammonium (NH₄⁺)',1,'In an acidic colon, ammonia (NH₃) picks up a hydrogen ion and becomes ammonium (NH₄⁺), which is trapped in the bowel (Std).'],['urea',0,'Urea is made by the liver from ammonia; his failing liver is the reason ammonia builds up.'],['glutamine',0,'Glutamine forms in muscle and brain tissue, not from lactulose in the colon.']],
 [['passed out in the stool',1,'Slide 24: lactulose promotes excretion of ammonia in the stool.'],['filtered by the kidneys',0,'Trapped ammonium leaves with stool, not urine.'],['stored in the liver',0,'His liver cannot process ammonia well; lactulose removes it through the bowel.']]],
 'Explain mechanisms in plain language: acid traps ammonia, stool removes it.','Ch 50 S24; Std'),
MD.mc('lact-h4','b4','See first: client on lactulose with new somnolence and asterixis (worsening HE)','Four clients on the hepatology unit are receiving lactulose today. After the morning huddle, whose bedside does the nurse go to before the others?',[
 ['Mr. Kilbride, who dozes mid-sentence and has a flapping tremor',1,'New somnolence with asterixis means ammonia is rising and his airway and safety are at risk; he needs assessment and a provider report first.'],
 ['Ms. Laramie, who reports bloating, cramping and frequent gas after each dose',0,'Bloating and flatulence are expected lactulose effects (Std) and can wait.'],
 ['Mr. Merriweather, who had 3 soft stools and asks for juice to mix it',0,'Three soft stools is the target range (S24); his request is routine.'],
 ['Ms. Nakashima, who says the syrup tastes "far too sweet"',0,'Sweet taste is a known effect (Std) and is handled with teaching.']],
 'Change in level of consciousness outranks expected drug effects.','Ch 50 S20, S24'),
MD.mc('lact-h5','b4','Question lactulose ordered PRN constipation for client with active HE (must be scheduled & titrated)','Ms. Oberlin, 55, arrives from the ED with stage II hepatic encephalopathy, and her admission orders are reviewed. Which order fails to treat her encephalopathy as written?',[
 ['Lactulose 30 mL PO daily PRN for constipation',1,'PRN-for-constipation dosing will not keep ammonia down; lactulose for encephalopathy is scheduled and titrated to 2–3 soft stools (S24), so the nurse clarifies it.'],
 ['Rifaximin 550 mg PO twice daily',0,'Rifaximin (Std) is commonly added to lactulose for encephalopathy and is appropriate.'],
 ['Neurologic checks with asterixis every 4 hours',0,'Frequent neuro checks track her encephalopathy (S52) and are appropriate.'],
 ['Moderate-protein diet in small, frequent meals',0,'Strict protein restriction is not required (S36); small, frequent meals are best tolerated (S37).']],
 'For "question the prescription," find the order that cannot achieve its purpose as written.','Ch 50 S24, S36–37')],
hg:[
MD.hg('lact-g1','b1','Give lactulose when ammonia is normal and stools soft: maintenance prevents recurrence',{who:'Mr. Pendergast, 62 · cirrhosis, encephalopathy resolving',med:'Lactulose 30 mL PO',data:[['Ammonia','72 mcg/dL (10 to 80)'],['Stools','2 soft since 0600'],['Orientation','×4, no asterixis'],['K⁺','4.0 mEq/L (3.5 to 5.0)']],note:'He asks, "My ammonia is normal now, so do I still need this?"'},1,[
 'Holding because his ammonia is normal would remove the drug that is keeping it normal; nothing in his data is unsafe.',
 'His ammonia of 72 mcg/dL, 2 soft stools, normal potassium and clear orientation show the dose is working; he keeps taking it (S52).',
 'No finding here needs a special recheck beyond routine stool counts and neuro checks.',
 'The order matches the usual dose on slide 24; there is nothing to clarify.'],'Normal values on a drug that controls them are a reason to continue, not to hold.','Ch 50 S24, S52'),
MD.hg('lact-g2','b4','Hold lactulose with signs of bowel obstruction/ileus (Std)',{who:'Ms. Quarles, 68 · cirrhosis, encephalopathy',med:'Lactulose 30 mL PO',data:[['Abdomen','Distended, firm','H'],['Bowel sounds','Absent ×4 quadrants','L'],['Emesis','2 episodes since 0400','H'],['Last stool','26 hours ago'],['BP','118/70 mm Hg']],note:'She is oriented ×2 and has no flatus.'},0,[
 'Absent bowel sounds, distention, vomiting and no flatus suggest ileus or obstruction, when an osmotic laxative is unsafe (Std); hold and report now.',
 'Giving more fluid-drawing laxative into a non-moving bowel can worsen distention and vomiting with aspiration risk.',
 'Monitoring after the dose does not remove the risk of adding a laxative to an obstructed bowel.',
 'The prescription itself is correct for encephalopathy; it is her current abdomen that makes this dose unsafe.'],'A laxative needs a working bowel; absent bowel sounds change the decision.','Std; Ch 50 S24'),
MD.hg('lact-g3','b4','Give and monitor lactulose at 4 loose stools/day (upper limit)',{who:'Mr. Rutledge, 60 · cirrhosis, encephalopathy',med:'Lactulose 30 mL PO',data:[['Stools','4 loose in 24 h','H'],['BP lying/standing','124/76 → 120/74'],['K⁺','3.6 mEq/L (3.5 to 5.0)'],['Orientation','×4']],note:'He says the stools are "a bit much but I feel fine."'},2,[
 'His blood pressure is stable when standing and his potassium is in range, so this dose is not unsafe yet.',
 'Four loose stools is above the 2–3 target (S24); giving without a plan to recount misses an early trend.',
 'Give it, then track stool count, orthostatic BP and the next potassium; report if stools pass 4/day or dizziness starts so the provider can adjust the dose.',
 'The order is appropriate; the issue is titration, which the provider makes from the stool data you report.'],'Borderline data = give with a specific recheck and a reporting threshold.','Ch 50 S24; Std'),
MD.hg('lact-g4','b4','Clarify oral lactulose for client with NG to continuous suction (dose removed)',{who:'Ms. Saltonstall, 57 · cirrhosis, encephalopathy',med:'Lactulose 30 mL PO',data:[['NG tube','Low continuous suction'],['Swallow','Intact'],['Orientation','×2'],['Ammonia','104 mcg/dL (10 to 80)','H']],note:'NG tube placed overnight for repeated vomiting. Lactulose is still needed.'},3,[
 'She still needs ammonia lowered (104 mcg/dL); simply holding leaves her untreated.',
 'Lactulose swallowed or instilled while the NG tube is on continuous suction is pulled straight back out.',
 'Monitoring cannot fix a dose that never reaches her bowel.',
 'Clarify the route or a clamping plan, or a rectal (retention enema) route (Std), so the dose actually reaches the colon.'],'Ask: will this dose reach its site of action as written?','Ch 50 S24; Std'),
MD.hg('lact-g5','b4','Give rifaximin as scheduled maintenance with lactulose (Std)',{who:'Mr. Tennyson, 65 · cirrhosis, prior encephalopathy',med:'Rifaximin 550 mg PO',data:[['Stools','3 soft today'],['Orientation','×4'],['T','36.9 °C (98.4 °F)'],['Creatinine','1.0 mg/dL (0.6 to 1.2)']],note:'He also takes lactulose 30 mL three times daily.'},1,[
 'Nothing in his data contraindicates rifaximin; holding raises his relapse risk.',
 'Rifaximin (Std) is given with lactulose to prevent recurrence; his clear mental status, normal temperature and target stools support giving it.',
 'No single value needs a special recheck with this dose.',
 'Rifaximin plus lactulose is a standard pairing, so the order needs no clarification.'],'Prevention drugs are given when the client looks well; that is the point.','Std; Ch 50 S24')]},

/* ===================== DIURETICS ===================== */
{id:'diur',ch:'50',name:'Diuretics for ascites',drugs:'Furosemide (loop) + spironolactone (potassium-sparing)',src:'Ch 50 S25, S35, S38',
card:{act:'Reduce fluid accumulation and prevent cardiac and respiratory problems. <b>Furosemide</b> (loop) wastes potassium; <b>spironolactone</b> (aldosterone antagonist) spares potassium. Used together to preserve Na⁺ and K⁺ balance <span class=s>S38</span>.',
 nurse:['Daily weight, I&amp;O, abdominal girth, peripheral edema <span class=s>S38</span>','Electrolytes: watch <b>hypokalemia</b> and <b>hyponatremia</b> <span class=s>S38</span>','Na⁺ restriction 1–2 g/day <span class=s>S35</span>','Urine output: under 500 mL/24 h with rising BUN/creatinine = hepatorenal syndrome <span class=s>S25</span>','<b class=std>Std</b> Orthostatic BP; give in the morning'],
 hold:['<b class=std>Std</b> Furosemide: K⁺ under 3.5 mEq/L, SBP under 90 or symptomatic hypotension → hold and report','<b class=std>Std</b> Spironolactone: K⁺ over 5.0 mEq/L → hold and report','<b class=std>Std</b> Oliguria or rising creatinine → report before the dose','<b class=std>Std</b> IV furosemide no faster than 20 mg/min'],
 ae:['Hypokalemia (furosemide), hyperkalemia (spironolactone)','Hyponatremia, dehydration, AKI <b class=std>Std</b>','<b class=std>Std</b> Ototoxicity with rapid IV furosemide; gynecomastia with spironolactone','Over-diuresis can trigger encephalopathy and hepatorenal syndrome <b class=std>Std</b>'],
 teach:['Weigh daily, same time and scale <span class=s>S38</span>','<b class=std>Std</b> Avoid salt substitutes (potassium chloride) with spironolactone','<b class=std>Std</b> Take in the morning; rise slowly','<b class=std>Std</b> Report muscle cramps, weakness, palpitations or ringing in the ears']},
basics:[
MD.mc('diur-b1','b1','Spironolactone is potassium-sparing → hyperkalemia risk','Mr. Upchurch, 61, with cirrhosis starts spironolactone 100 mg daily. Which electrolyte change is this drug most likely to cause?',[
 ['A rise in serum potassium',1,'Spironolactone blocks aldosterone, so the kidney keeps potassium (Std); hyperkalemia is its key electrolyte risk.'],
 ['A fall in serum potassium',0,'Potassium loss is the furosemide (loop) effect; spironolactone has the opposite effect (S38).'],
 ['A rise in serum calcium',0,'Spironolactone has no major effect on calcium.'],
 ['A rise in serum sodium',0,'Diuretics in cirrhosis tend to lower sodium; S38 lists hyponatremia, not hypernatremia.']],
 'Potassium-sparing = potassium stays = watch for high K⁺.','Ch 50 S38; Std'),
MD.mc('diur-b2','b1','Furosemide is a loop diuretic (acts in loop of Henle)','A nursing student asks where furosemide acts. Which response is accurate? <b class=std>Std</b>',[
 ['"In the loop of Henle."',1,'Furosemide blocks sodium-chloride reabsorption in the ascending loop of Henle (Std), producing strong diuresis and potassium loss.'],
 ['"In the collecting duct, by blocking the action of aldosterone."',0,'Blocking aldosterone at the distal tubule and collecting duct is how spironolactone works.'],
 ['"In the glomerulus, by raising filtration pressure."',0,'Furosemide does not act by changing glomerular pressure.'],
 ['"In the bladder, by relaxing the detrusor muscle."',0,'Bladder relaxants are a different class and do not remove ascites fluid.']],
 'Class names often tell you the site of action.','Std'),
MD.mc('diur-b3','b1','Give diuretics in the morning to prevent nocturia (Std)','Ms. Vandermeer, 69, will take furosemide 40 mg and spironolactone 100 mg once daily at home. Which time should the nurse recommend? <b class=std>Std</b>',[
 ['In the morning',1,'Morning dosing places the diuresis during waking hours (Std), reducing nighttime trips to the bathroom and falls.'],
 ['At bedtime, so the drugs work while she is resting',0,'Bedtime dosing causes nocturia and night-time falls in an older adult.'],
 ['With the evening meal, to protect her stomach lining',0,'Evening dosing still produces diuresis overnight; stomach protection is not the main concern.'],
 ['Whenever she notices ankle swelling that day',0,'Diuretics for ascites are scheduled daily, not taken by symptoms.']],
 'Diuretic timing questions: think about sleep and fall risk.','Std'),
MD.mc('diur-b4','b1','Orthostatic hypotension teaching: rise slowly (Std)','Mr. Wexley, 72, is taking furosemide and spironolactone. Which instruction best prevents injury from a common adverse effect? <b class=std>Std</b>',[
 ['Sit on the bed edge before standing',1,'Diuretics reduce circulating volume and cause orthostatic hypotension (Std); rising in stages prevents dizziness and falls.'],
 ['Drink at least 4 liters of water each day',0,'Large fluid intake works against ascites control; fluid goals are set by the provider.'],
 ['Skip the morning dose on days he feels tired or light-headed',0,'Skipping doses lets ascites reaccumulate; fatigue should be reported, not self-managed.'],
 ['Take both diuretics together at bedtime',0,'Bedtime dosing causes nocturia and night falls.']],
 'Safety teaching for diuretics: orthostatic precautions come first.','Std'),
MD.mc('diur-b5','b1','Avoid salt substitutes (KCl) with spironolactone (Std)','Ms. Yarborough, 60, is on a 2-g sodium diet and takes spironolactone. Which product should she avoid? <b class=std>Std</b>',[
 ['A salt substitute made with potassium chloride',1,'Salt substitutes replace sodium with potassium chloride (Std); with a potassium-sparing drug this can cause hyperkalemia.'],
 ['Fresh herbs and lemon juice for seasoning',0,'Herbs and lemon add flavor with no sodium or potassium load and fit her 1–2 g diet (S35).'],
 ['Plain unsalted rice and fresh vegetables',0,'Unsalted whole foods fit her sodium restriction.'],
 ['Low-sodium canned soup checked against her limit',0,'Low-sodium products can fit if the label stays within her daily limit.']],
 'Hidden potassium sources matter most with potassium-sparing diuretics.','Ch 50 S35; Std')],
hard:[
MD.sata('diur-h1','b1','Signs of hypokalemia to report on furosemide (Std)','Mr. Zielinski, 64, takes furosemide for ascites. Which findings should the nurse teach him to report because they suggest low potassium? <b class=std>Std</b>',[
 ['Leg cramps that wake him at night',1,'Muscle cramps are a classic sign of hypokalemia from loop diuretic potassium loss.'],
 ['New muscle weakness climbing stairs',1,'Low potassium impairs muscle contraction and causes weakness.'],
 ['Fluttering or skipped heartbeats',1,'Hypokalemia causes dysrhythmias; palpitations need prompt reporting.'],
 ['Tingling around the mouth and finger spasms',0,'Circumoral tingling and carpopedal spasm point to low calcium, not low potassium.'],
 ['Unusual tiredness and constipation',1,'Fatigue and reduced bowel motility occur with hypokalemia.'],
 ['Brisk, jumpy reflexes',0,'Hypokalemia causes weak or decreased reflexes, not hyperreflexia.'],
 ['Breast tenderness',0,'Breast tenderness is linked to spironolactone (gynecomastia), not low potassium.']],
 'Low potassium = things slow and weaken: muscles, bowels, and the heart\'s rhythm.','Ch 50 S38; Std'),
MD.mx('diur-h2','b1','Furosemide vs spironolactone vs both: effects','For each effect, specify whether it belongs to furosemide, spironolactone, or both.',
 ['Furosemide','Spironolactone','Both'],[
 ['Raises the risk of hypokalemia',0,'Loop diuretics waste potassium (S38).'],
 ['Raises the risk of hyperkalemia',1,'Aldosterone antagonism retains potassium (Std).'],
 ['Can cause gynecomastia and breast tenderness <b class=std>Std</b>',1,'This hormonal effect is linked to spironolactone.'],
 ['Can cause hearing loss if pushed IV too fast <b class=std>Std</b>',0,'Ototoxicity is a furosemide risk with rapid IV administration.'],
 ['Can cause hyponatremia and dehydration',2,'Both increase sodium and water loss; S38 lists hyponatremia to monitor.'],
 ['Is evaluated by daily weight and girth',2,'Both are judged by weight, girth, I&amp;O and edema (S38).']],
 'Learn each drug\'s unique adverse effect; shared effects come from shared purpose.','Ch 50 S38; Std','Effect'),
MD.cz('diur-h3','b1','Target ascites weight loss ~0.5 kg/day without peripheral edema; faster → hypovolemia/HRS (Std)','Ms. Abernour, 57, has ascites without peripheral edema and is starting diuretics. Complete the nurse\'s plan. <b class=std>Std</b>',
 'Because she has no peripheral edema, a safe weight loss is about {0} per day; losing faster than that risks {1}.',[
 [['0.5 kg',1,'Without peripheral edema, ascitic fluid can only be mobilized at about 0.5 kg/day (Std).'],['2 kg',0,'2 kg/day would pull fluid from the vessels faster than ascites can refill them.'],['0.1 kg',0,'0.1 kg/day is slower than the usual goal and would leave the ascites untreated longer.']],
 [['hypovolemia that can trigger hepatorenal syndrome',1,'Over-diuresis drops effective blood volume, and the kidneys constrict their vessels (S25); hypovolemia can also precipitate encephalopathy (Std).'],['rebound hypertension',0,'Rapid diuresis causes low, not high, blood pressure.'],['hypercalcemia',0,'Calcium is not the main risk of over-diuresis in cirrhosis.']]],
 'Pair the number with the reason: slow loss protects the kidneys.','Ch 50 S25; Std'),
MD.mc('diur-h4','b1','Gynecomastia/breast tenderness = spironolactone adverse effect (Std)','Mr. Bramwell, 66, has taken furosemide and spironolactone for 3 months. Which finding most likely reflects an adverse effect of spironolactone specifically?',[
 ['Tender, enlarged breast tissue',1,'Gynecomastia is a hormonal adverse effect of spironolactone (Std) and should be reported; it can affect adherence.'],
 ['Potassium 3.2 mEq/L (3.5 to 5.0 mEq/L)',0,'Low potassium points to furosemide; spironolactone raises potassium.'],
 ['Ringing in both ears after IV doses',0,'Ototoxicity is linked to rapid IV furosemide.'],
 ['Spider angiomas on his chest',0,'Spider angiomas come from cirrhosis itself (excess estrogen), not from the diuretic.']],
 'Know one signature adverse effect per drug.','Std'),
MD.mc('diur-h5','b1','Tinnitus after IV furosemide = ototoxicity, report (Std)','Ms. Calloway-Reed, 74, received furosemide 80 mg IV this morning. She now says her ears are ringing and sounds are muffled. Which action is most appropriate?',[
 ['Report possible ototoxicity and the push rate',1,'Tinnitus and muffled hearing after IV furosemide suggest ototoxicity (Std), linked to rapid push and high doses; the provider needs to know before the next dose.'],
 ['Reassure her that ringing is expected when fluid shifts',0,'Fluid shifts do not explain tinnitus; this is a drug toxicity sign.'],
 ['Give the next dose orally so it absorbs more slowly',0,'Changing the route is a provider decision; the finding needs reporting first.'],
 ['Check her potassium level, because tinnitus is an early sign of hypokalemia',0,'Hypokalemia causes cramps, weakness and dysrhythmias, not tinnitus.']],
 'New sensory changes after a drug = suspect toxicity and report.','Std')],
hg:[
MD.hg('diur-g1','b1','Hold furosemide with K⁺ 3.1',{who:'Mr. Dabrowski, 63 · cirrhosis with ascites',med:'Furosemide 40 mg PO',data:[['K⁺','3.1 mEq/L (3.5 to 5.0)','L'],['Na⁺','137 mEq/L (136 to 145)'],['BP','116/72 mm Hg'],['Weight','Down 0.5 kg']],note:'He reports leg cramps overnight.'},0,[
 'Potassium of 3.1 mEq/L with leg cramps means another potassium-wasting dose could worsen hypokalemia and its dysrhythmia risk; hold and report for replacement and a plan (Std).',
 'His blood pressure and weight are fine, but the low potassium makes this specific drug unsafe right now.',
 'Monitoring after the dose still adds potassium loss to a client who is already low and symptomatic.',
 'The order was appropriate when written; his new potassium value is the problem.'],'Match the lab to the drug: low K⁺ + potassium-wasting diuretic = hold.','Ch 50 S38; Std'),
MD.hg('diur-g2','b1','Hold spironolactone with K⁺ 5.7',{who:'Ms. Eberhardt, 59 · cirrhosis with ascites',med:'Spironolactone 100 mg PO',data:[['K⁺','5.7 mEq/L (3.5 to 5.0)','H'],['Creatinine','1.3 mg/dL (0.5 to 1.1)','H'],['HR','64/min, irregular'],['BP','112/70 mm Hg']],note:'Furosemide was held yesterday for low blood pressure.'},0,[
 'Potassium of 5.7 mEq/L with an irregular pulse and rising creatinine makes a potassium-sparing dose unsafe; hold and report now (Std).',
 'Giving spironolactone would raise her potassium further toward a dangerous rhythm.',
 'This is not a watch-and-wait value; the irregular rhythm needs evaluation before any dose.',
 'The prescription is standard; her potassium and kidney function changed.'],'High K⁺ + potassium-sparing drug + irregular rhythm = hold and report.','Ch 50 S38; Std'),
MD.hg('diur-g3','b1','Give furosemide when K, BP and weight trend are acceptable',{who:'Mr. Fairbanks, 58 · cirrhosis with ascites',med:'Furosemide 40 mg PO',data:[['K⁺','3.8 mEq/L (3.5 to 5.0)'],['Na⁺','138 mEq/L (136 to 145)'],['BP','118/74 mm Hg, no orthostatic drop'],['Weight','Down 0.4 kg'],['Girth','Down 1 cm']],note:''},1,[
 'Every value is in range; holding would let ascites reaccumulate.',
 'Normal potassium and sodium, stable BP and a gradual 0.4-kg weight loss show safe, effective diuresis (S38).',
 'No value is borderline, so routine daily weight and labs are enough.',
 'The order is appropriate and matches his plan.'],'All in range plus a gradual response = give.','Ch 50 S38'),
MD.hg('diur-g4','b1','Clarify furosemide 80 mg IV push over 1 min (>20 mg/min, ototoxicity) (Std)',{who:'Ms. Greenleaf, 71 · cirrhosis, ascites, dyspnea',med:'Furosemide 80 mg IV push over 1 minute',data:[['K⁺','4.2 mEq/L (3.5 to 5.0)'],['BP','134/80 mm Hg'],['SpO₂','93% on 2 L'],['Creatinine','1.0 mg/dL (0.5 to 1.1)']],note:'The order was transcribed from a verbal order.'},3,[
 'Her labs and vitals support giving furosemide; the problem is the ordered rate, not her condition.',
 'Pushing 80 mg in 1 minute is 80 mg/min, four times the usual 20 mg/min limit (Std), raising the ototoxicity risk.',
 'Monitoring her hearing afterward does not make an unsafe push rate acceptable.',
 'Clarify the administration rate (about 4 minutes or longer for 80 mg) before giving it (Std).'],'Check rate as well as dose for IV push drugs.','Std'),
MD.hg('diur-g5','b1','Give and monitor furosemide when K⁺ low-normal and client also takes digoxin (Std)',{who:'Mr. Holloway-Stark, 70 · cirrhosis, atrial fibrillation',med:'Furosemide 40 mg PO',data:[['K⁺','3.5 mEq/L (3.5 to 5.0)'],['Apical HR','72/min'],['BP','122/76 mm Hg'],['Other meds','Digoxin 0.125 mg daily']],note:'No nausea or visual changes.'},2,[
 'His potassium is at the lower limit, not below it, and he has no signs of toxicity.',
 'His potassium is at the edge of the range while he also takes digoxin; giving without a plan misses a real risk.',
 'Give it, then recheck potassium and apical pulse, because low potassium raises the risk of digoxin toxicity (Std); report any drop below 3.5 mEq/L.',
 'Both drugs are appropriate together with monitoring.'],'A value at the edge of normal plus an interacting drug = give with a defined recheck.','Ch 50 S38; Std')]},

/* ===================== VARICES ===================== */
{id:'vari',ch:'50',name:'Variceal bleeding drugs',drugs:'Octreotide · vasopressin · nonselective beta blockers (propranolol, nadolol) <b class=std>Std</b>',src:'Ch 50 S48–49, S52',
card:{act:'<b>Octreotide</b> and <b>vasopressin</b> constrict vessels to reduce blood flow and lower portal pressure; octreotide also suppresses gastrin, serotonin and intestinal peptides, lowering GI blood flow <span class=s>S49</span>. <b class=std>Std</b> <b>Propranolol/nadolol</b> lower portal pressure to prevent a first bleed or rebleed.',
 nurse:['Hourly VS; PT, PTT, INR, platelets <span class=s>S48</span>','NG tube to detect new bleeding; large-bore IVs; PRBCs, FFP, platelets, albumin <span class=s>S48</span>','<b class=std>Std</b> Octreotide: glucose checks','<b class=std>Std</b> Vasopressin: ECG, chest pain, peripheral and bowel perfusion, sodium','<b class=std>Std</b> Beta blocker: apical HR and BP before each dose'],
 hold:['<b class=std>Std</b> Beta blocker: HR under about 55–60/min or SBP under 90 → hold and report','<b class=std>Std</b> Vasopressin: chest pain or ECG ischemia → stop and report','<b class=std>Std</b> Octreotide: glucose out of range → report'],
 ae:['<b class=std>Std</b> Octreotide: hypo- or hyperglycemia, bradycardia, GI upset','<b class=std>Std</b> Vasopressin: coronary, mesenteric and peripheral ischemia; water retention with hyponatremia','<b class=std>Std</b> Beta blockers: bradycardia, hypotension, fatigue, masked hypoglycemia'],
 teach:['Report any GI bleeding, overt or melena, right away <span class=s>S52</span>','Avoid alcohol, NSAIDs, acetaminophen excess <span class=s>S52</span>','<b class=std>Std</b> Do not stop a beta blocker suddenly; check your pulse']},
basics:[
MD.mc('vari-b1','b5','Octreotide also suppresses gastrin, serotonin, intestinal peptides (S49)','Besides constricting blood vessels, how does octreotide lower pressure in Mr. Ingersoll\'s varices?',[
 ['It suppresses gastrin, serotonin and gut peptides',1,'Slide 49: octreotide also suppresses these GI hormones, which lowers GI blood flow and variceal pressure.'],
 ['It forms a clot over the bleeding varix',0,'Octreotide is not a clotting agent; clotting support comes from FFP and platelets (S48).'],
 ['It neutralizes stomach acid at the bleeding site so the clot holds',0,'Acid reduction is the job of H2 blockers and PPIs, not octreotide.'],
 ['It lowers ammonia produced from swallowed blood',0,'Lowering ammonia is lactulose\'s role.']],
 'Know the "also" fact on a slide; it is the detail that gets tested.','Ch 50 S49'),
MD.mc('vari-b2','b5','Vasopressin adverse effect: chest pain/coronary ischemia (Std)','Ms. Jessup, 62, is receiving a vasopressin infusion for bleeding varices. Which adverse effect is the greatest concern? <b class=std>Std</b>',[
 ['Chest pain (coronary vasoconstriction)',1,'Vasopressin constricts arteries throughout the body, including the coronaries (Std); new chest pain needs immediate action.'],
 ['Hyperglycemia from suppressed insulin',0,'Glucose changes are an octreotide concern.'],
 ['Hypokalemia from potassium lost in the urine',0,'Vasopressin causes water retention, not potassium wasting.'],
 ['Bradycardia from beta-receptor blockade',0,'Beta blockade is how propranolol and nadolol work.']],
 'Vasoconstrictors can starve the heart; chest pain is the key warning.','Std; Ch 50 S49'),
MD.mc('vari-b3','b5','Nonselective beta blocker purpose: prevent first bleed/rebleed by lowering portal pressure (Std)','Mr. Kowalewski, 56, has large varices that have never bled. Propranolol is prescribed. Which explanation is accurate? <b class=std>Std</b>',[
 ['It lowers portal pressure to prevent a first bleed',1,'Nonselective beta blockers reduce cardiac output and splanchnic flow (Std), lowering portal pressure and bleeding risk.'],
 ['It stops a variceal bleed once it has started',0,'Active bleeding is treated with octreotide or vasopressin and endoscopy; beta blockers are for prevention.'],
 ['It treats the systemic high blood pressure that causes his varices',0,'Varices come from portal hypertension, not systemic hypertension.'],
 ['It shrinks the liver scar tissue that blocks blood flow',0,'No drug here reverses fibrosis.']],
 'Separate prevention drugs from emergency drugs.','Std'),
MD.mc('vari-b4','b5','Octreotide → monitor glucose (Std)','Which lab should the nurse monitor most closely during Mr. Lindmark\'s octreotide infusion? <b class=std>Std</b>',[
 ['Blood glucose',1,'Octreotide suppresses insulin and glucagon, so it can cause either hypo- or hyperglycemia (Std).'],
 ['Serum lipase',0,'Lipase tracks pancreatic injury, not octreotide effects.'],
 ['Serum magnesium',0,'Magnesium matters in alcohol withdrawal; it is not an octreotide monitoring priority.'],
 ['Serum uric acid',0,'Uric acid is not affected in a clinically important way.']],
 'Octreotide is a somatostatin analog: it affects insulin, so check glucose.','Std'),
MD.mc('vari-b5','b5','Beta blocker teaching: do not stop abruptly (Std)','Ms. Montclair, 54, takes nadolol to prevent variceal bleeding. Which statement shows she understands? <b class=std>Std</b>',[
 ['"I won\'t stop it suddenly."',1,'Stopping a beta blocker abruptly can cause rebound tachycardia and raise portal pressure (Std); fatigue should be reported instead.'],
 ['"I\'ll double the dose if I see black stool."',0,'Black stool means bleeding and needs immediate reporting (S52), not a dose change.'],
 ['"I can stop taking it once my varices have been banded."',0,'Beta blockers usually continue with banding to prevent rebleeding.'],
 ['"I should take it only when my pulse is fast."',0,'Nadolol is scheduled daily; it is not a PRN drug.']],
 'Beta blocker teaching: no abrupt stops, check pulse, report dizziness.','Std; Ch 50 S52')],
hard:[
MD.sata('vari-h1','b5','Vasopressin infusion adverse findings to report (ischemia, hyponatremia) (Std)','Mr. Norcross, 60, is receiving a vasopressin infusion for variceal bleeding. Which findings should the nurse report as possible adverse effects? <b class=std>Std</b>',[
 ['New substernal chest pressure',1,'Coronary vasoconstriction causes myocardial ischemia.'],
 ['ST depression on the monitor',1,'ST changes confirm ischemia from vasoconstriction.'],
 ['Cool, mottled fingertips',1,'Peripheral vasoconstriction can reduce flow to the fingers.'],
 ['New diffuse abdominal pain',1,'Mesenteric vasoconstriction can cause bowel ischemia.'],
 ['Sodium 127 mEq/L (136 to 145 mEq/L)',1,'Vasopressin\'s antidiuretic action retains water and dilutes sodium.'],
 ['BP 128/78 mm Hg, up slightly from 118/72 before the infusion',0,'This blood pressure is acceptable; vasopressin can raise BP, but this value is not concerning.'],
 ['Urine output 45 mL/hr over the last 4 hours, light yellow',0,'45 mL/hr is above the 30 mL/hr minimum and shows adequate perfusion.']],
 'A vasoconstrictor can starve any organ: heart, gut, fingers. Add water retention.','Std; Ch 50 S49'),
MD.mx('vari-h2','b5','Octreotide vs vasopressin vs propranolol: adverse effects','For each adverse effect, specify the drug most associated with it. <b class=std>Std</b>',
 ['Octreotide','Vasopressin','Propranolol'],[
 ['Glucose 58 mg/dL (74 to 106 mg/dL)',0,'Octreotide suppresses insulin and glucagon, so glucose can fall or rise.'],
 ['Chest pain with ST changes',1,'Vasopressin constricts coronary arteries.'],
 ['Resting HR 50/min with fatigue',2,'Beta blockade slows the heart rate and can cause fatigue.'],
 ['Sodium 128 mEq/L from water retention',1,'Vasopressin is antidiuretic hormone.'],
 ['No tremor or racing heart during a low glucose',2,'Beta blockers hide the adrenergic warning signs of hypoglycemia.'],
 ['Gallstones with long-term use',0,'Long-term octreotide reduces gallbladder emptying.']],
 'Match the adverse effect to the mechanism: hormone suppression, vasoconstriction, beta blockade.','Std','Adverse effect'),
MD.cz('vari-h3','b5','Propranolol masks hypoglycemia signs in diabetes (Std)','Mr. Oyelade, 58, has type 1 diabetes and starts propranolol to prevent variceal bleeding. Complete the teaching. <b class=std>Std</b>',
 'Propranolol can hide the {0} that usually warn of low blood sugar, so he should {1}.',[
 [['shakiness and fast heartbeat',1,'Beta blockade blunts the adrenergic signs of hypoglycemia, tremor and tachycardia; sweating may remain.'],['thirst and frequent urination',0,'Thirst and polyuria are signs of high blood sugar.'],['fruity breath and deep breathing',0,'These are signs of DKA, not hypoglycemia.']],
 [['check his glucose more often, especially if he feels "off"',1,'More frequent glucose checks catch lows that his body no longer signals.'],['stop his insulin while taking propranolol',0,'Stopping insulin in type 1 diabetes causes DKA.'],['take propranolol only on days he eats well',0,'Skipping doses raises portal pressure and bleeding risk.']]],
 'Beta blocker + diabetes = masked lows; teach more glucose checks.','Std'),
MD.mc('vari-h4','b5','Octreotide infusion: low glucose is the priority finding (Std)','A nurse is reviewing findings for Ms. Pickering, 63, during her second day on an octreotide infusion after variceal banding. Which finding requires immediate follow-up?',[
 ['Glucose 54 mg/dL (74 to 106 mg/dL), sweaty',1,'Octreotide can cause hypoglycemia (Std); 54 mg/dL with symptoms needs treatment and a report now.'],
 ['HR 92/min, down from 116/min at the start of the infusion',0,'A falling heart rate after bleeding shows improving volume status.'],
 ['Mild nausea after breakfast',0,'Mild GI upset is a common, non-urgent octreotide effect.'],
 ['Two soft brown stools',0,'Brown stool without blood is reassuring after a variceal bleed.']],
 'Symptomatic hypoglycemia is immediately dangerous; treat it first.','Std; Ch 50 S49'),
MD.mc('vari-h5','b5','Nitroglycerin may be given with vasopressin to offset coronary vasoconstriction (Std)','Mr. Quinterro, 59, receives vasopressin for variceal bleeding. The provider adds a nitroglycerin infusion. The student asks why. Which response is accurate? <b class=std>Std</b>',[
 ['"It offsets vasopressin\'s coronary constriction."',1,'Nitroglycerin dilates coronary vessels and reduces the cardiac ischemia risk from vasopressin (Std).'],
 ['"It lowers his blood ammonia from swallowed blood."',0,'Nitroglycerin has no effect on ammonia.'],
 ['"It replaces octreotide, which was stopped."',0,'Nitroglycerin is not a substitute for a vasoactive drug that lowers portal pressure.'],
 ['"It treats the systemic hypertension that caused his varices."',0,'Varices come from portal, not systemic, hypertension.']],
 'When a drug is added to another, ask what risk the second drug offsets.','Std')],
hg:[
MD.hg('vari-g1','b5','Hold propranolol HR 52, BP 92/58',{who:'Mr. Radcliffe, 61 · cirrhosis, varices (no active bleeding)',med:'Propranolol 20 mg PO',data:[['Apical HR','52/min','L'],['BP','92/58 mm Hg','L'],['Dizziness','When standing'],['Hgb','12.6 g/dL (14 to 18)','L']],note:''},0,[
 'HR 52/min and BP 92/58 mm Hg with dizziness are below usual beta blocker parameters (Std); another dose could cause symptomatic bradycardia and falls, so hold and report.',
 'Giving would slow his heart further and lower an already low BP.',
 'With symptoms present, waiting to watch after the dose is not safe.',
 'The prescription is appropriate for prevention; his vitals are what changed.'],'Check apical pulse and BP before every beta blocker dose.','Std'),
MD.hg('vari-g2','b5','Give propranolol HR 68 BP 118/74',{who:'Ms. Sandringham, 55 · cirrhosis, varices',med:'Propranolol 20 mg PO',data:[['Apical HR','68/min'],['BP','118/74 mm Hg'],['Stool','Brown, guaiac negative'],['Glucose','96 mg/dL (74 to 106)']],note:''},1,[
 'Nothing here meets a hold parameter.',
 'Her heart rate and BP are within parameters and there are no signs of bleeding, so the preventive dose is appropriate.',
 'No value calls for more than the usual pre-dose checks.',
 'The order is appropriate for variceal prevention.'],'Within parameters = give.','Std'),
MD.hg('vari-g3','b5','Give and monitor octreotide: mild hyperglycemia 172',{who:'Mr. Thackeray, 57 · bleeding varices, day 2',med:'Octreotide infusion (continue current rate)',data:[['Glucose','172 mg/dL (74 to 106)','H'],['HR','94/min'],['BP','112/70 mm Hg'],['NG drainage','Clear, no new blood']],note:'No history of diabetes.'},2,[
 'Stopping octreotide during a recent variceal bleed could allow a rebleed; 172 mg/dL is not an emergency.',
 'The rising glucose is an octreotide effect (Std) and needs a plan, not silence.',
 'Continue it, recheck glucose per protocol and report the trend so the provider can order coverage.',
 'The order fits his bleed; the glucose is a monitoring issue.'],'Expected adverse effect at a moderate level = continue with a recheck and report.','Std; Ch 50 S48–49'),
MD.hg('vari-g4','b5','Stop vasopressin with chest pain + ST depression',{who:'Ms. Underhill, 66 · bleeding varices',med:'Vasopressin infusion (continue current rate)',data:[['Chest','Pressure 6/10, new','H'],['ECG','New ST depression','H'],['BP','158/92 mm Hg','H'],['HR','58/min']],note:''},0,[
 'New chest pressure with ST depression is myocardial ischemia from coronary vasoconstriction (Std); stop the infusion and report immediately.',
 'Continuing the infusion keeps constricting her coronary arteries.',
 'Ischemic chest pain cannot be watched; it needs action now.',
 'The order was appropriate; her ischemic response is what makes it unsafe now.'],'Chest pain on a vasoconstrictor: stop it and report.','Std'),
MD.hg('vari-g5','b5','Clarify duplicate beta blockers (propranolol + nadolol)',{who:'Mr. Vasilakis, 64 · cirrhosis, varices',med:'Nadolol 40 mg PO',data:[['Apical HR','74/min'],['BP','126/78 mm Hg'],['MAR','Propranolol 20 mg BID also active']],note:'He took propranolol at home; nadolol was added on admission.'},3,[
 'His vitals allow a beta blocker; the problem is the order set, not his condition.',
 'Giving both would double the beta blockade and risk bradycardia and hypotension.',
 'Monitoring does not fix a duplicate therapy order.',
 'Two nonselective beta blockers are active at once; clarify which one should continue before giving either.'],'Watch for same-class duplicates during medication reconciliation.','Std')]},

/* ===================== HEPATITIS B ===================== */
{id:'hbv',ch:'50',name:'Hepatitis B drugs',drugs:'Nucleoside analogs: tenofovir, entecavir, lamivudine, adefovir · interferon alfa-2b, peginterferon alfa-2a',src:'Ch 50 S74–76',
card:{act:'Two groups are approved for chronic hepatitis B: <b>interferon alfa</b> preparations (immunomodulating; used less today because newer drugs work better) and <b>nucleoside analogs</b> (antivirals) <span class=s>S75</span>. <b class=std>Std</b> Analogs suppress viral replication; they control, not cure.',
 nurse:['All nucleoside analogs: <b>monitor kidney function</b> (renally excreted) <span class=s>S76</span>','Tenofovir: bone demineralization → fall prevention <span class=s>S76</span>','Entecavir: avoid alcohol <span class=s>S76</span>; <b class=std>Std</b> take on an empty stomach','Lamivudine: never stop without the provider (flare) <span class=s>S76</span>','<b class=std>Std</b> Interferon: CBC, platelets, mood screening, flu-like symptoms'],
 hold:['<b class=std>Std</b> Rising creatinine → report for dose interval change','<b class=std>Std</b> Interferon: low platelets or neutrophils, severe depression → hold and report','<b class=std>Std</b> Lactic acidosis signs → hold and report'],
 ae:['Nephrotoxicity; bone loss (tenofovir) <span class=s>S76</span>','Hepatitis B flare if stopped <span class=s>S76</span>','<b class=std>Std</b> Lactic acidosis (rare)','<b class=std>Std</b> Interferon: flu-like illness, depression, marrow suppression'],
 teach:['Don\'t stop without the provider <span class=s>S76</span>','Keep kidney lab appointments','<b class=std>Std</b> Report deep rapid breathing, muscle pain, unusual tiredness','Use drugs sparingly; avoid OTC hepatotoxins <span class=s>S74</span>']},
basics:[
MD.mc('hbv-b1','b9','Interferons used less today because newer drugs are more effective (S75)','Ms. Wakefield, 47, asks why her provider did not choose interferon for her chronic hepatitis B. Which response matches the slides?',[
 ['"Newer drugs work better."',1,'Slide 75: interferon alfa drugs are not used as often today because newer, more effective medications exist.'],
 ['"Interferon is only approved for hepatitis C, not B."',0,'Slide 75 lists interferon alfa among the two groups approved for hepatitis B.'],
 ['"Interferon must be taken for life."',0,'Interferon is given as a defined course (Std); that is not the reason it is used less.'],
 ['"Interferon causes bone loss in women."',0,'Bone demineralization is linked to tenofovir (S76).']],
 'The slide gives one reason; pick the option that restates it.','Ch 50 S75'),
MD.mc('hbv-b2','b9','Lamivudine & adefovir = nucleoside analogs (S75)','Mr. Xavierre, 52, takes adefovir for chronic hepatitis B. To which drug group does adefovir belong?',[
 ['Nucleoside analogs',1,'Slide 75 lists lamivudine and adefovir as examples of nucleoside analogs.'],
 ['Interferon alfa preparations',0,'Interferon examples are interferon alfa-2b and peginterferon alfa-2a.'],
 ['Second-generation protease inhibitors',0,'Protease inhibitors such as glecaprevir treat hepatitis C (S77).'],
 ['NS5A inhibitor combinations',0,'NS5A combinations such as ledipasvir/sofosbuvir are hepatitis C drugs (S78).']],
 'Group the hepatitis drugs by virus first, then by class.','Ch 50 S75, S77–78'),
MD.mc('hbv-b3','b9','Entecavir on an empty stomach (Std)','Which instruction should the nurse give about taking entecavir? <b class=std>Std</b>',[
 ['On an empty stomach, 2 hours from meals',1,'Food lowers entecavir absorption (Std); it is taken at least 2 hours after and 2 hours before a meal.'],
 ['Take it with a high-fat meal to improve its absorption',0,'High-fat meals reduce entecavir absorption.'],
 ['Take it with grapefruit juice to boost levels',0,'Grapefruit juice is not part of entecavir teaching.'],
 ['Take it only on days with nausea',0,'Entecavir is taken daily; skipping doses risks resistance and a flare.']],
 'Know which antivirals are food-sensitive.','Std'),
MD.mc('hbv-b4','b9','Interferon common adverse effect = flu-like symptoms (Std)','Ms. Yeung-Barrett, 44, starts peginterferon alfa-2a. Which adverse effect should the nurse teach her to expect most often? <b class=std>Std</b>',[
 ['Fever, chills and aches after doses',1,'Flu-like symptoms are the most common interferon effect (Std) and often lessen over time.'],
 ['Bone fractures from minor falls',0,'Bone demineralization is linked to tenofovir (S76).'],
 ['Severe bradycardia when combined with amiodarone',0,'This interaction is with ledipasvir/sofosbuvir (S78).'],
 ['A sweet taste and loose stools',0,'These describe lactulose.']],
 'Interferon = the body\'s own immune messenger, so it feels like the flu.','Std'),
MD.mc('hbv-b5','b9','Nucleoside analogs suppress viral replication; control, not cure (Std)','Mr. Zamora-Hines, 50, asks whether tenofovir will "get rid of" his hepatitis B. Which response is accurate? <b class=std>Std</b>',[
 ['"It stops the virus copying itself; it controls, not cures."',1,'Nucleoside analogs suppress viral replication (Std); most clients need long-term therapy, and stopping can cause a flare (S76).'],
 ['"It cures the infection after a 12-week course, like hepatitis C drugs."',0,'A fixed 12-week cure describes hepatitis C combinations, not hepatitis B analogs.'],
 ['"It works like a vaccine to build antibodies."',0,'The hepatitis B vaccine prevents infection; tenofovir does not build immunity.'],
 ['"It removes scar tissue so the liver regrows."',0,'Antivirals do not remove fibrosis.']],
 'Hepatitis B drugs control; hepatitis C combinations aim to cure.','Std; Ch 50 S76')],
hard:[
MD.sata('hbv-h1','b9','Peginterferon monitoring: CBC/platelets, depression, thyroid, injection technique (Std)','Ms. Achterlonie, 46, will self-inject peginterferon alfa-2a weekly. Which items belong in the nurse\'s monitoring and teaching plan? <b class=std>Std</b>',[
 ['CBC with platelet and neutrophil counts',1,'Interferon suppresses bone marrow; counts guide dose holds.'],
 ['Screening for low mood or thoughts of self-harm',1,'Interferon can cause depression; screen at every visit.'],
 ['Thyroid function tests',1,'Interferon can trigger thyroid dysfunction.'],
 ['Rotate injection sites',1,'Rotating sites reduces local reactions.'],
 ['Bone density scan before the first dose',0,'Bone loss is a tenofovir concern (S76), not an interferon one.'],
 ['Avoid all protein to rest the liver',0,'Protein restriction is not part of hepatitis care; nutrition should be adequate (S80).'],
 ['Serum ammonia before each injection',0,'Ammonia monitors encephalopathy, not interferon toxicity.']],
 'Interferon toxicity hits blood counts, mood and the thyroid.','Std; Ch 50 S75'),
MD.mx('hbv-h2','b9','Tenofovir: nephrotoxic co-medications need follow-up (Std)','Mr. Bellamy, 63, takes tenofovir for chronic hepatitis B. For each item on his medication list, specify whether it requires follow-up with the provider. <b class=std>Std</b>',
 ['Requires follow-up','No follow-up needed'],[
 ['Naproxen 500 mg twice daily for knee pain',0,'NSAIDs add kidney injury risk to a renally cleared antiviral and are hepatotoxic risks per S52.'],
 ['IV gentamicin started for a urinary infection',0,'Aminoglycosides are nephrotoxic and stack on tenofovir\'s kidney risk.'],
 ['Calcium with vitamin D daily',1,'Calcium and vitamin D support bone health, which tenofovir can weaken (S76).'],
 ['Lisinopril 10 mg daily with stable creatinine',1,'With stable kidney function, this needs routine monitoring only.'],
 ['Over-the-counter herbal "liver cleanse"',0,'Slide 52 warns against liver-toxic herbs and OTC products.']],
 'Ask: does this drug load the same organ as the antiviral?','Ch 50 S52, S76; Std','Medication'),
MD.cz('hbv-h3','b9','Lactic acidosis signs with nucleoside analogs (Std)','Ms. Castellane, 58, takes entecavir and reports 2 days of deep, rapid breathing, muscle aches and unusual weakness. Complete the nurse\'s interpretation. <b class=std>Std</b>',
 'These findings suggest {0}, a rare but serious nucleoside analog effect, so the nurse should {1}.',[
 [['lactic acidosis',1,'Rapid deep breathing, myalgia and weakness are classic signs of lactic acidosis (Std).'],['hepatitis B flare',0,'A flare shows jaundice and rising ALT, usually after stopping the drug.'],['bone demineralization',0,'Bone loss is a tenofovir effect and does not change breathing.']],
 [['hold the next dose and report now for a lactate level',1,'Suspected lactic acidosis needs urgent evaluation before more drug is given.'],['encourage fluids and recheck in a week',0,'Lactic acidosis can be fatal; a week\'s delay is unsafe.'],['tell her to stop entecavir permanently on her own',0,'Stopping without the provider risks a flare (S76); the provider decides.']]],
 'Deep rapid breathing + weakness on an antiviral = think metabolic acidosis.','Std'),
MD.mc('hbv-h4','b9','Interferon + hopelessness → assess suicide risk first (Std)','Mr. Dunmore-Price, 49, in week 6 of peginterferon says, "I don\'t see the point of anything anymore." What is the nurse\'s initial response? <b class=std>Std</b>',[
 ['Ask directly whether he has thoughts of harming himself',1,'Interferon can cause severe depression (Std); direct assessment of suicide risk comes first.'],
 ['Explain that low mood is common and fades after treatment',0,'Reassurance skips the safety assessment.'],
 ['Schedule his next injection a week later than planned',0,'Changing the schedule is a provider decision and does not address safety.'],
 ['Refer him to a hepatitis support group next month',0,'Support is helpful, but it is not the first action for possible suicidal thinking.']],
 'Safety assessment comes before reassurance or referral.','Std'),
MD.mc('hbv-h5','b9','HIV test before HBV nucleoside analog (resistance) (Std)','Before starting entecavir, the nurse reviews Ms. Elsworth\'s pre-treatment checklist. Which item is specifically recommended because of how these antivirals work? <b class=std>Std</b>',[
 ['An HIV test (risk of HIV resistance)',1,'Some HBV nucleoside analogs also act on HIV (Std); using one alone in undiagnosed HIV can create resistant virus.'],
 ['A hepatitis A antibody test, to plan her vaccination series',0,'Vaccination planning is useful, but it is not tied to how entecavir works.'],
 ['A fasting lipid panel, to check cholesterol',0,'Lipids are not an entecavir pre-treatment requirement.'],
 ['A sputum culture, to rule out tuberculosis',0,'TB screening is required before biologics, not HBV antivirals.']],
 'When asked "because of how the drug works," choose the mechanism-linked check.','Std')],
hg:[
MD.hg('hbv-g1','b9','Hold peginterferon with platelets 44k, ANC 600 (Std)',{who:'Ms. Fennimore, 51 · chronic hepatitis B',med:'Peginterferon alfa-2a SubQ (weekly)',data:[['Platelets','44,000/mm³ (150,000 to 400,000)','L'],['ANC','600/mm³ (2,500 to 8,000)','L'],['T','37.1 °C (98.8 °F)'],['Gums','Bleed when brushing','H']],note:''},0,[
 'Platelets of 44,000 with gum bleeding and an ANC of 600 show marrow suppression; interferon is held and the provider adjusts it (Std).',
 'Another dose would deepen her bleeding and infection risk.',
 'Monitoring after the dose cannot undo further marrow suppression.',
 'The order is a standard weekly dose; her counts are the problem.'],'Interferon + falling counts = hold and report.','Std'),
MD.hg('hbv-g2','b9','Give entecavir on an empty stomach at 0600 (Std)',{who:'Mr. Gallardo, 57 · chronic hepatitis B',med:'Entecavir 0.5 mg PO at 0600',data:[['Creatinine','0.9 mg/dL (0.6 to 1.2)'],['ALT','28 U/L (4 to 36)'],['Last meal','Dinner at 1800'],['Breakfast','Arrives 0800']],note:''},1,[
 'Normal kidney function and an empty stomach support giving it now.',
 'Normal creatinine, normal ALT and an empty stomach (Std: 2 hours from food) make 0600 the right time.',
 'No value needs extra follow-up today.',
 'The dose and timing match standard practice.'],'Timing around meals is part of giving it correctly.','Std; Ch 50 S76'),
MD.hg('hbv-g3','b9','Give and monitor peginterferon with expected flu-like symptoms (Std)',{who:'Ms. Hargrove, 45 · chronic hepatitis B',med:'Peginterferon alfa-2a SubQ (weekly)',data:[['T','37.9 °C (100.2 °F) the night after last dose'],['Myalgia','Mild, 24 hours'],['Platelets','168,000/mm³ (150,000 to 400,000)'],['ANC','2,900/mm³ (2,500 to 8,000)'],['Mood','"Tired but okay"']],note:''},2,[
 'Normal counts and stable mood show no reason to hold.',
 'Her post-dose fever and aches need a plan, not just the injection.',
 'Give it with flu-like symptom measures (bedtime dosing, fluids, provider-approved antipyretic in a limited dose) and recheck temperature and mood (Std).',
 'The order is appropriate.'],'Expected, tolerable adverse effects = give with a symptom plan.','Std'),
MD.hg('hbv-g4','b9','Clarify adefovir ordered for client with hepatitis C',{who:'Mr. Ibarguen, 60 · chronic hepatitis C (HBsAg negative)',med:'Adefovir 10 mg PO',data:[['HCV RNA','Detectable'],['HBsAg','Negative'],['Creatinine','0.8 mg/dL (0.6 to 1.2)']],note:'Admission note lists "chronic viral hepatitis."'},3,[
 'His labs are fine; the issue is the drug choice.',
 'Adefovir is a hepatitis B nucleoside analog (S75); it will not treat his hepatitis C.',
 'Monitoring cannot fix a drug that does not match the diagnosis.',
 'Clarify, because his labs show hepatitis C with a negative HBsAg; hepatitis C uses protease inhibitors and NS5A combinations (S77–79).'],'Match the drug to the virus before giving it.','Ch 50 S75, S77–79'),
MD.hg('hbv-g5','b9','Hold lamivudine with suspected lactic acidosis (lactate high, Kussmaul) (Std)',{who:'Ms. Jarrow, 62 · chronic hepatitis B',med:'Lamivudine 100 mg PO',data:[['RR','28/min, deep','H'],['Lactate','5.4 mmol/L (0.5 to 2.2)','H'],['HCO₃⁻','16 mEq/L (21 to 28)','L'],['Muscle pain','Diffuse','H']],note:''},0,[
 'Lactate 5.4 mmol/L, low bicarbonate and deep rapid breathing fit lactic acidosis (Std); hold and report now.',
 'Giving more of the suspected cause could worsen the acidosis.',
 'Lactic acidosis can be life-threatening; it is not a monitor-and-wait finding.',
 'The prescription is standard; her acid-base status is what changed.'],'High lactate + low bicarbonate on an antiviral = hold and report.','Std; Ch 50 S76')]},

/* ===================== HEPATITIS C ===================== */
{id:'hcv',ch:'50',name:'Hepatitis C drugs',drugs:'Protease inhibitors: glecaprevir, grazoprevir, simeprevir, paritaprevir · combinations: glecaprevir/pibrentasvir, elbasvir/grazoprevir, ledipasvir/sofosbuvir, sofosbuvir/velpatasvir',src:'Ch 50 S77–79',
card:{act:'Direct-acting antivirals block viral enzymes (protease, NS5A, NS5B polymerase) that hepatitis C needs to copy itself. <b class=std>Std</b> Most courses are 8–12 weeks and aim for cure.',
 nurse:['Protease inhibitors: monitor <b>CBC and chemistry</b>; kidney and liver function and electrolytes can change <span class=s>S77</span>','Combinations: ask about <b>hepatitis B</b> or other hepatitis and cirrhosis (reactivation → liver failure) <span class=s>S78–79</span>','Monitor liver enzymes, especially <b>ALT</b> <span class=s>S78–79</span>','Ledipasvir/sofosbuvir: <b>genotype 1 only</b>; <b>no amiodarone</b> <span class=s>S78</span>','Sofosbuvir/velpatasvir: almost all genotypes <span class=s>S79</span>'],
 hold:['ALT rising, jaundice → report (liver toxicity or HBV reactivation) <span class=s>S78–79</span>','With amiodarone: bradycardia, chest pain → hold and report <span class=s>S78</span>','<b class=std>Std</b> Potassium or kidney values out of range on a PI → report'],
 ae:['Rash, itching, nausea, headache <span class=s>S77</span>','Kidney or liver impairment, electrolyte imbalance <span class=s>S77</span>','Hepatitis B reactivation <span class=s>S78–79</span>','Severe symptomatic bradycardia with amiodarone <span class=s>S78</span>'],
 teach:['Take every dose for the full course <b class=std>Std</b>','Keep ALT lab visits <span class=s>S78–79</span>','<b class=std>Std</b> Avoid St. John\'s wort; review every new prescription with the provider','No vaccine exists for hepatitis C <span class=s>S61</span>']},
basics:[
MD.mc('hcv-b1','x50a','Ledipasvir/sofosbuvir is for genotype 1 only (S78)','Which client is the slide-supported candidate for ledipasvir/sofosbuvir?',[
 ['Mr. Kellerman, 55, HCV genotype 1',1,'Slide 78: ledipasvir/sofosbuvir is for hepatitis C genotype 1 only.'],
 ['Ms. Lavigne, 48, HCV genotype 3, no cirrhosis',0,'Genotype 3 is outside the slide indication for this combination.'],
 ['Mr. Mbeki-Shaw, 60, chronic hepatitis B',0,'This is a hepatitis C drug; hepatitis B uses nucleoside analogs (S75–76).'],
 ['Ms. Nordquist, 52, acute hepatitis A',0,'Hepatitis A is self-limiting and is not treated with direct-acting antivirals.']],
 'One drug, one genotype: memorize the exception.','Ch 50 S78'),
MD.mc('hcv-b2','x50a','Identify a second-generation protease inhibitor: grazoprevir (S77)','Which drug is a second-generation protease inhibitor for hepatitis C?',[
 ['Grazoprevir',1,'Slide 77 lists glecaprevir, grazoprevir, simeprevir and paritaprevir; the "-previr" ending marks a protease inhibitor.'],
 ['Velpatasvir',0,'Velpatasvir is an NS5A inhibitor ("-asvir") paired with sofosbuvir (S79).'],
 ['Sofosbuvir',0,'Sofosbuvir is an NS5B polymerase inhibitor ("-buvir").'],
 ['Entecavir',0,'Entecavir is a hepatitis B nucleoside analog (S76).']],
 'Stems help: -previr = protease, -asvir = NS5A, -buvir = polymerase.','Ch 50 S76–79'),
MD.mc('hcv-b3','x50a','Liver enzyme emphasized for HCV combinations: ALT (S78–79)','Ms. Ostrowska, 57, is starting sofosbuvir/velpatasvir. Which lab should the nurse teach her will be monitored especially closely?',[
 ['ALT',1,'Slides 78–79: teach that liver enzymes, especially ALT, must be monitored.'],
 ['Serum amylase',0,'Amylase tracks pancreatitis.'],
 ['Hemoglobin A1C',0,'A1C tracks diabetes control.'],
 ['Serum ammonia',0,'Ammonia tracks encephalopathy, not drug liver toxicity.']],
 'ALT is the liver-specific enzyme named on the slide.','Ch 50 S78–79'),
MD.mc('hcv-b4','x50a','HCV DAA course aims for cure; complete the full 8–12 weeks (Std)','Mr. Pryor-Lund, 46, on glecaprevir/pibrentasvir, says, "I feel fine after 3 weeks, so I\'ll stop early." Which response is best? <b class=std>Std</b>',[
 ['"Finishing the full course gives the best chance of cure."',1,'HCV regimens run a fixed 8–12 weeks to reach a cure (Std); stopping early risks relapse and resistance.'],
 ['"You can stop once your ALT is normal."',0,'A normal ALT does not mean the virus is cleared.'],
 ['"Stopping is fine, because the drug stays in your liver for months."',0,'The drug does not persist for months.'],
 ['"Stop now, and restart if symptoms come back."',0,'Stop-start use encourages resistance.']],
 'Hepatitis C therapy is a fixed course; adherence drives cure.','Std'),
MD.mc('hcv-b5','x50a','Avoid St. John\'s wort with HCV DAAs (Std)','Ms. Quenneville, 50, will start ledipasvir/sofosbuvir. Which supplement should the nurse tell her to avoid? <b class=std>Std</b>',[
 ['St. John\'s wort',1,'St. John\'s wort speeds the breakdown of these antivirals (Std), lowering levels and risking treatment failure; S52 also warns against herbs.'],
 ['A plain multivitamin without iron',0,'A basic multivitamin without excess fat-soluble vitamins or iron is generally acceptable (S37).'],
 ['A fiber supplement for constipation',0,'Fiber does not meaningfully affect these drugs.'],
 ['Oral rehydration salts',0,'Electrolyte drinks do not interact.']],
 'Herbal products can quietly reduce antiviral levels.','Std; Ch 50 S52')],
hard:[
MD.mx('hcv-h1','x50a','Which HCV regimen requires which slide check (genotype 1 only; HBV history; ALT)','For each statement, specify whether it matches ledipasvir/sofosbuvir only, sofosbuvir/velpatasvir only, or both, as listed on the slides.',
 ['Ledipasvir/sofosbuvir only','Sofosbuvir/velpatasvir only','Both'],[
 ['Used for genotype 1 only',0,'Slide 78 limits ledipasvir/sofosbuvir to genotype 1.'],
 ['Used for almost all main genotypes',1,'Slide 79 describes sofosbuvir/velpatasvir as covering almost all types.'],
 ['Can reactivate hepatitis B and cause liver failure',2,'Slides 78 and 79 give the HBV reactivation warning for both.'],
 ['Slide warns not to give with amiodarone',0,'Slide 78 pairs the amiodarone warning with ledipasvir/sofosbuvir.'],
 ['Teach that ALT will be monitored',2,'Liver enzyme (ALT) monitoring appears for both.']],
 'Matrix items reward precise slide-to-drug matching.','Ch 50 S78–79'),
MD.sata('hcv-h2','x50a','Signs of HBV reactivation during HCV therapy (jaundice, ALT rise, dark urine, RUQ pain)','Mr. Rasmus-Ortega, 61, has a past hepatitis B infection and is in week 5 of elbasvir/grazoprevir. Which findings suggest hepatitis B reactivation?',[
 ['ALT 410 U/L (4 to 36 U/L), up from 42',1,'A sharp ALT rise signals new liver injury; reactivation can cause liver failure (S78).'],
 ['Yellow sclerae',1,'Jaundice means bilirubin is rising as hepatocytes are injured.'],
 ['Dark, tea-colored urine',1,'Conjugated bilirubin spills into the urine with hepatocellular injury.'],
 ['Right upper quadrant aching and fatigue',1,'Liver inflammation stretches the capsule and causes fatigue.'],
 ['Mild headache on day 2 of therapy',0,'Headache is a common, early drug reaction (S77), not reactivation.'],
 ['Nausea after doses that improved by week 2',0,'Early nausea that resolves is an expected reaction.']],
 'Reactivation looks like acute hepatitis: ALT up, jaundice, dark urine.','Ch 50 S77–78'),
MD.cz('hcv-h3','x50a','Amiodarone risk persists after stopping (long half-life) (Std)','Ms. Saltzman, 66, stopped amiodarone 6 weeks ago and will start ledipasvir/sofosbuvir. Complete the nurse\'s reasoning. <b class=std>Std</b>',
 'The bradycardia risk may still apply because amiodarone {0}, so the nurse should {1}.',[
 [['has a very long half-life and stays in tissue for weeks to months',1,'Amiodarone accumulates in tissue with a half-life of weeks (Std), so the interaction can persist after it is stopped.'],['is cleared within 24 hours of the last dose',0,'Amiodarone is not cleared quickly.'],['only interacts while being started',0,'The interaction depends on drug present in the body, not on starting it.']],
 [['report the recent amiodarone use to the prescriber before the first dose',1,'Slide 78 warns of severe symptomatic bradycardia with amiodarone; the prescriber must weigh the timing.'],['give the first dose and check her pulse in a week',0,'Severe bradycardia can occur early; waiting a week is unsafe.'],['tell her to take a double dose of the antiviral',0,'Dose changes do not reduce an interaction risk.']]],
 'A drug you stopped may still be in the body; check half-life.','Ch 50 S78; Std'),
MD.mc('hcv-h4','x50a','PI: electrolyte imbalance (K 2.9 + palpitations) is the priority (S77)','A nurse is reviewing four clients taking hepatitis C protease inhibitors. Which client needs follow-up first?',[
 ['Mr. Tavener: K⁺ 2.9 mEq/L (3.5 to 5.0), palpitations',1,'Slide 77 warns of electrolyte imbalance; potassium 2.9 with palpitations risks a dysrhythmia.'],
 ['Ms. Ulrich: mild itching on both forearms since starting the drug',0,'Itching is a common reaction listed on S77 and is not urgent.'],
 ['Mr. Vey: occasional headache in the evening',0,'Headache is a common reaction (S77).'],
 ['Ms. Whitcombe: nausea that eases with food',0,'Nausea is common and manageable (S77).']],
 'Abnormal labs with cardiac symptoms come before common, tolerable reactions.','Ch 50 S77'),
MD.mc('hcv-h5','x50a','Question high-dose PPI with ledipasvir (reduced absorption) (Std)','Mr. Yoakum, 58, is in week 4 of ledipasvir/sofosbuvir. He brings heartburn and a list of new orders from urgent care. Which order needs clarification before he starts it? <b class=std>Std</b>',[
 ['Omeprazole 40 mg PO twice daily for reflux',1,'Ledipasvir needs stomach acid to absorb (Std); high-dose PPIs can lower its levels and lead to treatment failure, so the nurse clarifies it.'],
 ['Calcium carbonate PRN separated by 4 hours from the antiviral',0,'Separating an antacid by 4 hours is the standard way to avoid the absorption interaction.'],
 ['Acetaminophen 500 mg PRN, maximum 2 g/day',0,'Limited acetaminophen is generally acceptable in liver disease (Std).'],
 ['Ondansetron 4 mg PO PRN nausea',0,'Ondansetron does not affect ledipasvir absorption.']],
 'Ask whether the new drug changes how the antiviral is absorbed.','Std')],
hg:[
MD.hg('hcv-g1','x50a','Hold glecaprevir/pibrentasvir with ALT surge + jaundice (liver toxicity)',{who:'Ms. Abbington, 54 · chronic hepatitis C, no HBV history',med:'Glecaprevir/pibrentasvir 3 tablets PO',data:[['ALT','318 U/L (4 to 36)','H'],['Total bilirubin','3.4 mg/dL (0.3 to 1.0)','H'],['Sclerae','Yellow','H'],['Week','5 of 8']],note:'Baseline ALT was 52.'},0,[
 'A sixfold ALT rise with new jaundice fits drug liver toxicity (S78); hold and report before more drug is given.',
 'Giving another dose adds more of a possible cause of liver injury.',
 'This level of liver injury needs a provider decision now.',
 'The order was appropriate; her liver values have changed.'],'A steep ALT rise with jaundice = hold and report.','Ch 50 S78'),
MD.hg('hcv-g2','x50a','Give sofosbuvir/velpatasvir with normal labs week 6',{who:'Mr. Brockhurst, 49 · hepatitis C genotype 2',med:'Sofosbuvir/velpatasvir 1 tablet PO',data:[['ALT','31 U/L (4 to 36)'],['Creatinine','0.9 mg/dL (0.6 to 1.2)'],['HR','76/min'],['Week','6 of 12']],note:'No new medications.'},1,[
 'Nothing here meets a hold criterion.',
 'Normal ALT and kidney function, no interacting drugs and a genotype this combination covers (S79) support giving it.',
 'No value needs a special recheck today.',
 'The order matches his genotype and labs.'],'All in range plus the correct genotype = give.','Ch 50 S79'),
MD.hg('hcv-g3','x50a','Give and monitor PI with mild rash/itching (common reaction S77)',{who:'Ms. Carmody, 59 · chronic hepatitis C',med:'Grazoprevir-containing regimen PO',data:[['Skin','Fine pink rash, forearms; itchy'],['Mucosa','No sores'],['T','36.8 °C (98.2 °F)'],['ALT','34 U/L (4 to 36)']],note:''},2,[
 'A mild, non-blistering rash without fever or mucosal involvement is a common reaction (S77), not a hold reason.',
 'The rash still needs follow-up so it is not missed if it spreads.',
 'Give it, document the rash, teach her to report blistering, mouth sores or fever, and recheck skin each shift.',
 'The order is appropriate.'],'Common reaction + no red flags = give, document, recheck.','Ch 50 S77'),
MD.hg('hcv-g4','x50a','Clarify duplicate sofosbuvir-containing regimens',{who:'Mr. Delancey, 63 · hepatitis C genotype 1',med:'Sofosbuvir/velpatasvir 1 tablet PO',data:[['MAR','Ledipasvir/sofosbuvir also active'],['ALT','40 U/L (4 to 36)'],['HR','70/min']],note:'One order came from clinic records, one from the admitting provider.'},3,[
 'His labs are not the issue; the two orders are.',
 'Giving both doubles the sofosbuvir dose and combines two regimens.',
 'Monitoring does not fix duplicate therapy.',
 'Two sofosbuvir-containing regimens are active; clarify which single regimen continues.'],'Look for the same drug hidden inside two combinations.','Ch 50 S78–79'),
MD.hg('hcv-g5','x50a','Give the scheduled dose; don\'t double after a missed dose (Std)',{who:'Ms. Ellery, 52 · hepatitis C genotype 3',med:'Sofosbuvir/velpatasvir 1 tablet PO',data:[['ALT','29 U/L (4 to 36)'],['Creatinine','0.8 mg/dL (0.5 to 1.1)'],['Missed dose','Yesterday (procedure day)']],note:'She asks for two tablets "to catch up."'},1,[
 'Her labs are normal; a missed dose is not a reason to hold today\'s.',
 'Give today\'s single scheduled tablet; doubling is not standard (Std). Report the missed dose so it is documented.',
 'Nothing in her data needs a special recheck.',
 'The order is clear; her request, not the order, is the issue.'],'A missed dose usually means resume the schedule, not double.','Std; Ch 50 S79')]},

/* ===================== IMMUNOSUPPRESSANTS ===================== */
{id:'immu',ch:'50',name:'Post-transplant immunosuppressants',drugs:'Prednisone · tacrolimus · cyclosporine (CSA)',src:'Ch 50 S82–87',
card:{act:'Prophylaxis against graft rejection <span class=s>S83</span>. <b class=std>Std</b> Tacrolimus and cyclosporine are calcineurin inhibitors that block T-cell activation; prednisone is a corticosteroid that suppresses inflammation and immunity.',
 nurse:['Monitor all drug levels with nephrotoxic effects; prevent hypotension <span class=s>S87</span>','Watch BUN, creatinine, urine output: cyclosporine can cause AKI <span class=s>S86</span>','Watch for rejection (fever, RUQ/flank pain, ↓bile, jaundice; ↑bilirubin, transaminases, ALP, PT) <span class=s>S83</span> and infection <span class=s>S84</span>','<b class=std>Std</b> Trough level drawn before the morning dose; same time every day','<b class=std>Std</b> BP, glucose, potassium, magnesium'],
 hold:['<b class=std>Std</b> Never omit without the provider: rejection risk','<b class=std>Std</b> Trough above range with toxicity (tremor, rising creatinine) → hold and report','<b class=std>Std</b> Wrong route or dose conversion → clarify'],
 ae:['Nephrotoxicity (cyclosporine) <span class=s>S86</span>; infection <span class=s>S84</span>','<b class=std>Std</b> Tacrolimus: tremor, headache, hyperglycemia, hyperkalemia','<b class=std>Std</b> Cyclosporine: hypertension, gingival hyperplasia, hirsutism','<b class=std>Std</b> Prednisone: hyperglycemia, fluid retention, mood changes, bone loss'],
 teach:['Lifelong; never skip or stop <b class=std>Std</b>','<b class=std>Std</b> No grapefruit; no live vaccines; check every new drug with the team','Hand hygiene; avoid sick contacts; report fever <span class=s>S84</span>','<b class=std>Std</b> Take prednisone with food; do not stop it suddenly']},
basics:[
MD.mc('immu-b1','b10','Avoid grapefruit with tacrolimus/cyclosporine (Std)','Mr. Fairclough, 55, takes tacrolimus after a liver transplant. Which food should he avoid? <b class=std>Std</b>',[
 ['Grapefruit and its juice',1,'Grapefruit inhibits the enzyme that breaks down tacrolimus (Std), raising levels toward toxicity.'],
 ['Bananas and oranges, which are high in potassium',0,'These are high in potassium and may need moderation, but they do not raise tacrolimus levels.'],
 ['Whole-grain bread',0,'Whole grains do not interact with tacrolimus.'],
 ['Cooked lean chicken',0,'Lean protein supports healing and does not interact.']],
 'Grapefruit + calcineurin inhibitor = higher drug level.','Std'),
MD.mc('immu-b2','b10','Trough level drawn just before the morning dose (Std)','When should the nurse draw Ms. Galloway\'s tacrolimus trough level? <b class=std>Std</b>',[
 ['Just before her morning dose',1,'A trough is the lowest level, measured right before the next dose (Std), and guides dosing.'],
 ['One hour after her morning dose, at peak',0,'One hour after the dose is near the peak, not the trough.'],
 ['At bedtime, whenever convenient',0,'Random timing makes the level impossible to interpret.'],
 ['Only if she develops a tremor',0,'Levels are scheduled routinely, not only when symptoms appear (S87).']],
 'Trough = right before the next dose.','Std; Ch 50 S87'),
MD.mc('immu-b3','b10','Cyclosporine adverse effect: gingival hyperplasia (Std)','Mr. Hadley, 60, has taken cyclosporine for 4 months. Which finding is a recognized adverse effect of this drug? <b class=std>Std</b>',[
 ['Overgrown, swollen gum tissue',1,'Gingival hyperplasia is a classic cyclosporine effect (Std); teach careful oral hygiene and dental visits.'],
 ['Silvery scaling plaques on the elbows',0,'This describes psoriasis.'],
 ['A flapping tremor of both wrists',0,'Asterixis reflects encephalopathy; cyclosporine tremor is a fine tremor.'],
 ['Clay-colored stools',0,'Clay-colored stools mean bile is not reaching the gut (S85).']],
 'Each immunosuppressant has a signature effect; cyclosporine\'s is in the mouth.','Std'),
MD.mc('immu-b4','b10','Prednisone: take with food; don\'t stop abruptly (Std)','Which instruction about prednisone should the nurse include for Ms. Irvine, 52, after her liver transplant? <b class=std>Std</b>',[
 ['With food; never stop it suddenly',1,'Food reduces GI irritation, and abrupt stopping can cause adrenal insufficiency (Std); tapering is ordered by the team.'],
 ['Take it at bedtime on an empty stomach',0,'Bedtime dosing can disturb sleep and an empty stomach raises GI irritation.'],
 ['Skip it on days her blood sugar is above 200',0,'High glucose is reported and treated; prednisone is not self-stopped.'],
 ['Double it when she feels tired',0,'Self-adjusting steroid doses is unsafe.']],
 'Steroids: with food, same time, taper only by order.','Std'),
MD.mc('immu-b5','b10','No live vaccines after transplant (Std)','Mr. Jasper-Vale, 58, is 3 months past a liver transplant. Which vaccine should he avoid? <b class=std>Std</b>',[
 ['MMR (live vaccine)',1,'Live vaccines can cause infection in immunosuppressed clients (Std).'],
 ['Inactivated influenza injection each fall',0,'Inactivated influenza vaccine is recommended after transplant.'],
 ['Recombinant zoster (Shingrix)',0,'Shingrix is recombinant, not live (Std).'],
 ['Pneumococcal vaccine',0,'Pneumococcal vaccine is inactivated and recommended (S84: vaccinations).']],
 'Immunosuppressed = no live vaccines.','Std; Ch 50 S84')],
hard:[
MD.sata('immu-h1','b10','Infection prevention teaching on immunosuppressants (beyond lines)','Ms. Kincaid, 49, is going home after a liver transplant on tacrolimus and prednisone. Which instructions should the nurse include?',[
 ['Wash hands often, and ask visitors to do the same',1,'Good handwashing is a key prevention step (S84).'],
 ['Report a temperature of 38 °C (100.4 °F) or higher right away',1,'Fever may be the only sign of infection when immunity is suppressed (S84).'],
 ['Wear gloves for gardening and avoid cleaning the litter box',1,'Soil and cat litter carry organisms that cause serious infection when immunity is suppressed (Std).'],
 ['Avoid crowds and people who are ill',1,'Limiting exposure lowers infection risk (Std).'],
 ['Stop prednisone if you develop a cold, then restart once you feel well',0,'Stopping steroids suddenly risks adrenal crisis and rejection; illness is reported instead.'],
 ['Eat rare or medium-rare meat to keep your protein intake high for healing',0,'Undercooked meat carries pathogens; food must be well cooked (Std).'],
 ['Skip all routine vaccines, including inactivated ones, for the first 5 years',0,'Inactivated vaccines are part of prevention (S84); only live vaccines are avoided.']],
 'Immunosuppression = prevent exposure, report fever early, never stop drugs.','Ch 50 S84; Std'),
MD.mx('immu-h2','b10','Tacrolimus vs cyclosporine vs prednisone: signature adverse effects (Std)','For each finding, specify the drug most associated with it. <b class=std>Std</b>',
 ['Tacrolimus','Cyclosporine','Prednisone'],[
 ['Fine hand tremor and headache',0,'Tacrolimus is neurotoxic.'],
 ['Increased facial and body hair growth',1,'Hirsutism is a cyclosporine effect.'],
 ['Round "moon" face and fluid retention',2,'Cushingoid changes come from corticosteroids.'],
 ['Overgrown gum tissue',1,'Gingival hyperplasia is linked to cyclosporine.'],
 ['New-onset diabetes with high trough levels',0,'Tacrolimus is strongly linked to post-transplant diabetes.'],
 ['Mood swings and insomnia',2,'Steroids commonly cause mood changes and sleep problems.']],
 'Learn one or two signature effects per drug.','Std','Finding'),
MD.cz('immu-h3','b10','Calcineurin inhibitors: hyperkalemia & hypomagnesemia (Std)','Mr. Lacroix-Penn, 57, is on tacrolimus. Complete the nurse\'s lab plan. <b class=std>Std</b>',
 'Tacrolimus commonly causes {0} and {1}, so both are checked with the trough level.',[
 [['high potassium',1,'Calcineurin inhibitors reduce potassium excretion (Std).'],['low potassium',0,'Low potassium is a loop diuretic effect.'],['high sodium',0,'Sodium is not a typical tacrolimus problem.']],
 [['low magnesium',1,'Tacrolimus increases magnesium loss in urine (Std), raising tremor and seizure risk.'],['high calcium',0,'Calcium is not a typical tacrolimus effect.'],['high magnesium',0,'Tacrolimus wastes magnesium.']]],
 'Calcineurin inhibitors: K⁺ goes up, Mg²⁺ goes down.','Std'),
MD.mc('immu-h4','b10','Low-grade fever on immunosuppressants is reported promptly (signs blunted) (Std)','Ms. Merriman, 53, is 5 weeks past a liver transplant. She reports a temperature of 38.1 °C (100.6 °F), mild cough and "just feeling off." Which action is most appropriate?',[
 ['Notify the transplant team today, since infection signs are blunted',1,'Immunosuppression dampens fever and inflammation (Std), so a mild fever may mean serious infection (S84) and needs prompt evaluation.'],
 ['Tell her to rest and call if the fever goes above 39.5 °C (103.1 °F)',0,'Waiting for a high fever ignores how much her immune response is suppressed.'],
 ['Hold her tacrolimus until the fever resolves',0,'Holding antirejection drugs without the team risks rejection.'],
 ['Suggest an over-the-counter cold remedy',0,'OTC products can interact with tacrolimus and are hepatotoxic risks (S52).']],
 'In immunosuppressed clients, small signs carry big meaning.','Ch 50 S84; Std'),
MD.mc('immu-h5','b10','Question clarithromycin with tacrolimus (raises levels) (Std)','Mr. Norberg, 62, takes tacrolimus after a liver transplant. Which new prescription should the nurse question? <b class=std>Std</b>',[
 ['Clarithromycin 500 mg PO twice daily',1,'Clarithromycin strongly inhibits tacrolimus metabolism (Std), which can raise levels to toxic and nephrotoxic ranges.'],
 ['Acetaminophen 500 mg PRN, maximum 2 g/day',0,'Limited acetaminophen is generally acceptable.'],
 ['Saline nasal spray in each nostril twice daily',0,'Saline spray has no drug interaction.'],
 ['Inactivated influenza vaccine',0,'Inactivated vaccines are recommended after transplant.']],
 'Any new drug can change calcineurin inhibitor levels; macrolides raise them.','Std; Ch 50 S87')],
hg:[
MD.hg('immu-g1','b10','Hold tacrolimus with high trough + tremor + rising Cr (Std target 5–15)',{who:'Ms. Oakhurst, 56 · liver transplant, day 12',med:'Tacrolimus 4 mg PO',data:[['Tacrolimus trough','22 ng/mL (target 5 to 15 per protocol)','H'],['Creatinine','1.8 mg/dL (0.5 to 1.1)','H'],['Tremor','New, both hands','H'],['K⁺','5.4 mEq/L (3.5 to 5.0)','H']],note:''},0,[
 'A trough above target with tremor, rising creatinine and potassium shows tacrolimus toxicity (Std; S86–87); hold and report for a dose change.',
 'Another full dose would push a toxic level higher and worsen kidney injury.',
 'The kidney injury is already happening; this needs a provider decision now.',
 'The prescription was standard; her level and kidney values changed.'],'High trough + toxicity signs = hold and report.','Ch 50 S86–87; Std'),
MD.hg('immu-g2','b10','Give cyclosporine with stable trough, BP, creatinine',{who:'Mr. Pellegrino, 61 · liver transplant, month 3',med:'Cyclosporine 150 mg PO',data:[['Trough','Within protocol target'],['Creatinine','1.0 mg/dL (0.6 to 1.2)'],['BP','128/80 mm Hg'],['T','36.7 °C (98.1 °F)']],note:''},1,[
 'Nothing in his data supports holding an antirejection drug.',
 'Level in range, normal kidney function and controlled BP support giving it on time.',
 'No value needs extra follow-up today.',
 'The order matches his protocol.'],'On-time dosing matters for antirejection drugs.','Ch 50 S83, S87'),
MD.hg('immu-g3','b10','Give and monitor prednisone with glucose 204 (Std)',{who:'Ms. Quayle-Burton, 58 · liver transplant, day 6',med:'Prednisone 20 mg PO',data:[['Glucose','204 mg/dL (74 to 106)','H'],['BP','134/82 mm Hg'],['T','36.9 °C (98.4 °F)'],['Mood','Restless at night']],note:'No history of diabetes.'},2,[
 'Holding the steroid risks rejection and adrenal problems; high glucose is managed, not prevented by omission.',
 'Steroid-induced hyperglycemia needs a plan; giving without one misses it.',
 'Give it with breakfast, report the glucose and recheck per protocol so coverage can be ordered (Std).',
 'The order is appropriate.'],'Expected steroid effect = give and manage the effect.','Std'),
MD.hg('immu-g4','b10','Clarify IV tacrolimus ordered at PO-equivalent dose (Std)',{who:'Mr. Rinaldi, 59 · liver transplant, tolerating diet',med:'Tacrolimus 5 mg IV',data:[['Home dose','Tacrolimus 5 mg PO BID'],['Swallowing','No problems'],['Trough','9 ng/mL (target 5 to 15)']],note:'The order was entered during transfer from ICU.'},3,[
 'His trough is in range; nothing about him needs a hold.',
 'IV tacrolimus is dosed at a small fraction of the oral dose (Std); 5 mg IV risks severe toxicity.',
 'Monitoring cannot make an unsafe route-dose combination acceptable.',
 'He tolerates PO, and the IV dose matches his oral dose; clarify the route and dose before giving.'],'Route changes change doses; check conversions.','Std'),
MD.hg('immu-g5','b10','Give and monitor cyclosporine with new BP 156/94 (Std HTN effect)',{who:'Ms. Sheffield, 50 · liver transplant, month 2',med:'Cyclosporine 125 mg PO',data:[['BP','156/94 mm Hg','H'],['Trough','Within target'],['Creatinine','1.0 mg/dL (0.5 to 1.1)'],['Headache','None']],note:'BP was 128/78 last month.'},2,[
 'Her level and kidney function are acceptable; omitting the dose risks rejection.',
 'Rising BP is a known cyclosporine effect (Std) and needs follow-up.',
 'Give it, recheck BP, and report the trend so an antihypertensive can be considered.',
 'The order is appropriate.'],'Known adverse effect without toxicity = give and report the trend.','Std; Ch 50 S87')]},

/* ===================== VITAMINS & WITHDRAWAL ===================== */
{id:'vit',ch:'50',name:'Vitamins K, B1, B9 & withdrawal benzodiazepine',drugs:'Vitamin K (phytonadione) · B1 – thiamine · B9 – folic acid · lorazepam (CIWA-Ar)',src:'Ch 50 S16, S22, S31, S35, S37',
card:{act:'<b>Vitamin K</b> lets the liver make clotting factors II, VII, IX and X <span class=s>S16</span>. <b>Thiamine (B1)</b> prevents Wernicke-Korsakoff syndrome; <b>folic acid (B9)</b> and multivitamins replace what the liver cannot store <span class=s>S31, S35</span>. <b>Lorazepam</b> is dosed by CIWA-Ar score in alcohol withdrawal <span class=s>S31</span>.',
 nurse:['PT/INR, bleeding precautions','<b class=std>Std</b> Vitamin K: SubQ or PO preferred; IV only diluted and slow; avoid IM with coagulopathy','<b class=std>Std</b> Thiamine before glucose-containing fluids','CIWA-Ar every assessment; medicate by score <span class=s>S31</span>','<b class=std>Std</b> Lorazepam: RR, SpO₂, sedation level; fall precautions'],
 hold:['<b class=std>Std</b> Lorazepam: RR under 12, SpO₂ falling, hard to arouse → hold and report','<b class=std>Std</b> Vitamin K IV push ordered → clarify rate','<b class=std>Std</b> PO vitamin with vomiting/NPO → clarify route'],
 ae:['<b class=std>Std</b> IV vitamin K: flushing, dyspnea, hypotension, rare anaphylaxis','<b class=std>Std</b> Lorazepam: respiratory depression, oversedation; sedatives can precipitate encephalopathy <span class=s>S22</span>','<b class=std>Std</b> Thiamine and folate: rarely any'],
 teach:['Avoid excess vitamins and minerals toxic to the liver: fat-soluble vitamins, excess iron, niacin <span class=s>S37</span>','Soft toothbrush, electric razor, report bruising <b class=std>Std</b>','<b class=std>Std</b> Folic acid daily for anemia; alcohol abstinence supports recovery']},
basics:[
MD.mc('vit-b1','b11','Avoid supplements toxic to liver: fat-soluble vitamins, excess iron, niacin (S37)','Mr. Thorsby, 60, has cirrhosis and wants to "load up on supplements." Which product should the nurse tell him to avoid?',[
 ['High-dose niacin tablets',1,'Slide 37: avoid excessive vitamins and minerals that can be toxic to the liver, such as fat-soluble vitamins, excess iron and niacin.'],
 ['An oral nutrition shake approved by the dietitian',0,'Oral nutritional supplements are recommended when intake or albumin is low (S37).'],
 ['A prescribed daily multivitamin without iron',0,'A prescribed multivitamin is part of his plan (S35, S37).'],
 ['Prescribed folic acid 1 mg daily',0,'Folate is commonly given in late-stage cirrhosis (S35).']],
 'Know the three liver-toxic supplement groups on S37.','Ch 50 S35, S37'),
MD.mc('vit-b2','b11','Vitamin K routes: SubQ/PO preferred; IV risk of anaphylactoid reaction (Std)','Which statement about giving phytonadione (vitamin K) is accurate? <b class=std>Std</b>',[
 ['IV doses are diluted and given slowly',1,'IV vitamin K can cause severe anaphylactoid reactions (Std); it is diluted and given slowly, and SubQ or PO is used when possible.'],
 ['IV push over 30 seconds gives the fastest safe effect on the INR',0,'Rapid IV push raises the risk of severe reactions.'],
 ['IM injection is preferred when the INR is high',0,'IM injection with a high INR risks a large hematoma.'],
 ['It works within 5 minutes of an oral dose',0,'Vitamin K takes hours, because the liver must make new clotting factors.']],
 'Vitamin K is slow to act, and IV doses carry reaction risk.','Std'),
MD.mc('vit-b3','b11','Folic acid = vitamin B9; deficiency → macrocytic anemia (Std)','Ms. Underwood-Hale, 54, who drinks heavily, has a high MCV and low hemoglobin. Folic acid is prescribed. Which label and purpose are correct? <b class=std>Std</b>',[
 ['B9 – folic acid, for macrocytic anemia',1,'Folate deficiency produces large, immature red cells (Std); B9 replacement corrects it.'],
 ['B1 – thiamine, to prevent Wernicke encephalopathy and anemia',0,'That describes thiamine, which is often given with folate but is a different vitamin.'],
 ['B12 – cobalamin, to reverse liver fibrosis',0,'No vitamin reverses fibrosis.'],
 ['Vitamin K, to raise her platelet count',0,'Vitamin K supports clotting factors, not platelets.']],
 'Label vitamins fully: number plus name.','Std; Ch 50 S35'),
MD.mc('vit-b4','x50a','Benzodiazepine reversal agent: flumazenil (Std)','Mr. Vickers, 58, received lorazepam for alcohol withdrawal and is now very difficult to arouse. Which drug reverses benzodiazepine effects? <b class=std>Std</b>',[
 ['Flumazenil',1,'Flumazenil is the benzodiazepine antagonist (Std); it is used cautiously because it can trigger seizures in dependent clients.'],
 ['Naloxone 0.4 mg IV',0,'Naloxone reverses opioids, not benzodiazepines.'],
 ['Thiamine',0,'Thiamine prevents Wernicke-Korsakoff syndrome; it does not reverse sedation.'],
 ['Lactulose',0,'Lactulose lowers ammonia.']],
 'Pair each sedative class with its reversal agent.','Std'),
MD.mc('vit-b5','x50a','Lorazepam key adverse effect: respiratory depression/oversedation (Std)','Which adverse effect of lorazepam is the nurse\'s greatest concern during alcohol withdrawal treatment for Ms. Whitmore, 50, who has cirrhosis? <b class=std>Std</b>',[
 ['Respiratory depression and oversedation',1,'Benzodiazepines depress breathing (Std), and sedatives can precipitate encephalopathy in cirrhosis (S22).'],
 ['Hyperkalemia from reduced kidney excretion',0,'Lorazepam does not cause hyperkalemia.'],
 ['Gingival overgrowth',0,'Gingival overgrowth is a cyclosporine or phenytoin effect.'],
 ['Bone demineralization',0,'Bone loss is a tenofovir concern.']],
 'Sedatives: breathing first, then mental status.','Std; Ch 50 S22')],
hard:[
MD.sata('vit-h1','b11','Monitor for reaction during/after IV vitamin K: flushing, dyspnea, chest tightness, hypotension (Std)','The nurse is infusing diluted IV phytonadione for Mr. Wolcott, 64, who has an INR of 3.1 (0.8 to 1.1). Which findings should prompt the nurse to stop the infusion and report? <b class=std>Std</b>',[
 ['Facial flushing with a feeling of warmth',1,'Flushing can be the first sign of an anaphylactoid reaction.'],
 ['New shortness of breath',1,'Dyspnea suggests a serious reaction.'],
 ['Chest tightness',1,'Chest tightness is a reported reaction to IV vitamin K.'],
 ['BP 84/48 mm Hg, down from 126/78',1,'Sudden hypotension suggests anaphylactoid shock.'],
 ['INR still 3.1 one hour into the infusion',0,'Vitamin K needs hours for the liver to make factors, so an unchanged INR at 1 hour is expected.'],
 ['Old bruises on both forearms',0,'Pre-existing bruises reflect his coagulopathy, not a reaction.']],
 'Separate reaction signs from the slow expected lab response.','Std; Ch 50 S16'),
MD.mx('vit-h2','x50a','CIWA-Ar: medicate vs don\'t at different scores/findings (Std thresholds)','Mr. Yardley, 56, is on a CIWA-Ar protocol with PRN lorazepam (medicate for scores of 10 or higher). For each assessment, specify the action. <b class=std>Std</b>',
 ['Give PRN lorazepam','Do not give now'],[
 ['CIWA-Ar 6, mild anxiety, HR 88/min',1,'A score below the protocol threshold is managed with a quiet room and reassessment.'],
 ['CIWA-Ar 15, tremor, sweating, HR 112/min, RR 18/min',0,'A score above threshold with stable breathing calls for lorazepam per protocol (S31).'],
 ['CIWA-Ar 12, alert, RR 16/min, SpO₂ 97%',0,'Above threshold with safe respiratory status: medicate.'],
 ['Asleep, CIWA-Ar 3 on waking',1,'A low score while resting needs no medication; reassess later.'],
 ['Confused with flapping tremor, no sweating, HR 76/min',1,'Asterixis without autonomic signs points to encephalopathy (S20), where sedatives worsen confusion (S22); report rather than medicate.']],
 'Medicate the score, not the diagnosis, and recognize a look-alike.','Ch 50 S20, S22, S31; Std','Assessment'),
MD.cz('vit-h3','b11','Vitamin K may not correct INR in advanced cirrhosis (liver can\'t synthesize factors) (Std)','Ms. Zeller, 67, has end-stage cirrhosis. After 3 days of vitamin K, her INR is unchanged at 2.0 (0.8 to 1.1). Complete the explanation. <b class=std>Std</b>',
 'Vitamin K works only if the liver can {0}; in end-stage disease the INR may stay high because {1}.',[
 [['build clotting factors II, VII, IX and X',1,'Vitamin K is a cofactor; the liver still has to make the factors (S16).'],['store extra platelets',0,'Platelets are stored in the spleen.'],['make more bile salts',0,'Bile helps absorb vitamin K, but making factors is what vitamin K supports.']],
 [['the damaged hepatocytes cannot make enough factors even with vitamin K',1,'With hepatocellular failure, synthetic capacity is the limit, not vitamin K supply (Std).'],['her vitamin K dose was too high',0,'Extra vitamin K does not prolong the INR.'],['her platelets are destroying the vitamin',0,'Platelets do not break down vitamin K.']]],
 'Biliary obstruction responds to vitamin K; hepatocellular failure may not.','Ch 50 S16; Std'),
MD.mc('vit-h4','x50a','Wernicke triad (confusion, ataxia, eye movement abnormalities) → IV thiamine (Std)','Mr. Ashworth, 52, is in day 2 of alcohol withdrawal. He is newly confused, staggers when walking and has jerky eye movements. Which prescription is the priority? <b class=std>Std</b>',[
 ['IV thiamine',1,'Confusion, ataxia and nystagmus are the Wernicke triad (Std); IV thiamine prevents permanent Wernicke-Korsakoff damage (S31).'],
 ['Lactulose 30 mL PO',0,'Lactulose treats encephalopathy from ammonia; nystagmus and ataxia in withdrawal point to thiamine deficiency.'],
 ['Furosemide 40 mg IV',0,'Diuretics do not treat a vitamin deficiency.'],
 ['Haloperidol 5 mg IM',0,'An antipsychotic does not treat the cause and can lower the seizure threshold.']],
 'Name the syndrome from its triad, then pick its specific treatment.','Ch 50 S31; Std'),
MD.mc('vit-h5','b11','Question IM vitamin K with severe coagulopathy (hematoma) (Std)','Ms. Bristow, 63, has an INR of 2.8 (0.8 to 1.1) and platelets of 41,000/mm³ (150,000 to 400,000/mm³). Her admission orders include vitamin K. Which order is unsafe for her? <b class=std>Std</b>',[
 ['Phytonadione 10 mg IM once',1,'IM injection with a high INR and low platelets risks a large intramuscular hematoma (Std); SubQ, PO or slow IV is preferred.'],
 ['Bleeding precautions with soft toothbrush',0,'Bleeding precautions fit her labs.'],
 ['Repeat PT/INR in the morning',0,'Rechecking the INR evaluates vitamin K response.'],
 ['Electric razor for shaving',0,'Electric razors lower bleeding risk.']],
 'Avoid IM injections when clotting is impaired.','Std; Ch 50 S16')],
hg:[
MD.hg('vit-g1','x50a','Hold lorazepam RR 10, SpO2 89%, hard to arouse despite CIWA 11 (Std)',{who:'Mr. Cavendish, 59 · alcohol withdrawal, cirrhosis',med:'Lorazepam 1 mg IV PRN (CIWA-Ar 11)',data:[['RR','10/min, shallow','L'],['SpO₂','89% on room air','L'],['Arousal','Opens eyes only to sternal rub','L'],['Last dose','90 minutes ago']],note:''},0,[
 'Even with a score above threshold, RR 10, SpO₂ 89% and arousal only to painful stimulus mean another benzodiazepine dose could stop his breathing (Std); hold, support the airway and report.',
 'Treating the score while ignoring respiratory depression is unsafe.',
 'He is already oversedated; watching after another dose is not acceptable.',
 'The PRN order is valid; his respiratory status is the problem.'],'Breathing outranks the withdrawal score.','Ch 50 S22, S31; Std'),
MD.hg('vit-g2','b11','Give folic acid daily with macrocytic anemia',{who:'Ms. Delmonico, 55 · alcohol-related cirrhosis',med:'Folic acid 1 mg PO',data:[['Hgb','10.4 g/dL (12 to 16)','L'],['MCV','108 fL (80 to 95)','H'],['Swallow','Intact'],['Nausea','None']],note:''},1,[
 'Her labs are the reason for the drug, not a reason to hold it.',
 'A low hemoglobin with a high MCV fits folate-deficiency anemia; daily B9 – folic acid is appropriate (S35).',
 'No finding needs extra follow-up for this dose.',
 'The order fits her diagnosis.'],'If the abnormal lab is the indication, give.','Ch 50 S35; Std'),
MD.hg('vit-g3','b11','Give and monitor SubQ vitamin K with low platelets: pressure, bleeding check',{who:'Mr. Ellison-Grey, 62 · cirrhosis, biliary obstruction',med:'Phytonadione 10 mg SubQ',data:[['INR','2.3 (0.8 to 1.1)','H'],['Platelets','64,000/mm³ (150,000 to 400,000)','L'],['Bruises','Both forearms'],['BP','124/76 mm Hg']],note:''},2,[
 'The high INR is why the drug is ordered.',
 'With low platelets, the injection site needs a plan.',
 'Give it with a small-gauge needle, apply pressure for at least 5 minutes, check the site for hematoma, and recheck the INR as ordered (Std).',
 'SubQ is an appropriate route.'],'Indicated drug + bleeding risk at the site = give with site care.','Ch 50 S16; Std'),
MD.hg('vit-g4','b11','Clarify IV push vitamin K over 1 min (Std)',{who:'Ms. Foxworth, 58 · cirrhosis, INR 2.6',med:'Phytonadione 10 mg IV push over 1 minute',data:[['INR','2.6 (0.8 to 1.1)','H'],['Bleeding','Oozing at venipuncture sites'],['BP','118/72 mm Hg']],note:''},3,[
 'She needs vitamin K; withholding it leaves her bleeding.',
 'A 1-minute IV push carries a high risk of a severe reaction (Std).',
 'Monitoring does not make a rapid push safe.',
 'Clarify to a diluted, slow IV infusion (no faster than 1 mg/min) or another route (Std).'],'Right drug, wrong rate = clarify.','Std'),
MD.hg('vit-g5','b11','Clarify PO vitamin K for vomiting NPO client',{who:'Mr. Galbraith, 61 · cirrhosis, vomiting',med:'Phytonadione 10 mg PO',data:[['INR','2.1 (0.8 to 1.1)','H'],['Emesis','3 times in 4 hours','H'],['Diet','NPO since 0600']],note:''},3,[
 'His high INR is a reason to give vitamin K, not to omit it.',
 'An oral tablet given during active vomiting will likely not be absorbed.',
 'Monitoring cannot confirm absorption.',
 'Clarify a SubQ or slow IV route with the provider so the dose works.'],'Ask whether the dose can reach its target as ordered.','Std')]}
);
MEDS.filter(c=>c.ch==='50').forEach(c=>XQ.push(...c.basics,...c.hard,...c.hg));
