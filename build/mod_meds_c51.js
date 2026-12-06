/* Medication drills — Ch 51 Biliary & Pancreas. Slide refs = Ch 51 deck. Std = standard nursing knowledge (not on slides). */
MEDS.push(
/* ===================== PERT ===================== */
{id:'pert',ch:'51',name:'Pancreatic enzymes (PERT)',drugs:'Pancrelipase (amylase + lipase + protease), delayed-release capsules',src:'Ch 51 S45–47, S55',
card:{act:'Replaces pancreatic amylase, lipase and protease so fat, starch and protein are digested; the standard of care to prevent malnutrition, malabsorption and weight loss <span class=s>S45</span>.',
 nurse:['Give with <b>all meals and snacks</b> <span class=s>S45</span>','Do not chew or crush delayed-release capsules or enteric tablets <span class=s>S45, S55</span>','Record number and consistency of stools; effective = fewer, less fatty stools <span class=s>S46</span>','Dose depends on severity of malabsorption <span class=s>S46</span>','<b class=std>Std</b> Weight, glucose, fat-soluble vitamin status'],
 hold:['<b class=std>Std</b> No food (NPO, missed meal) → no dose','<b class=std>Std</b> New severe abdominal pain, distention, no stool → hold and report (very high doses: fibrosing colonopathy)','<b class=std>Std</b> Unusually high dose per meal → clarify'],
 ae:['<b class=std>Std</b> Abdominal cramps, nausea','<b class=std>Std</b> Mouth irritation if held in the mouth','<b class=std>Std</b> Hyperuricemia with high doses','<b class=std>Std</b> Porcine source'],
 teach:['Take with every meal and snack; swallow whole <span class=s>S45</span>','Track stools <span class=s>S46</span>','<b class=std>Std</b> Take with the first bite; store away from heat','Avoid alcohol, nicotine and caffeine; bland, low-fat, high-protein meals <span class=s>S47</span>']},
basics:[
MD.mc('pert-b1','b23','PERT timing: with the first bite of the meal (Std)','Ms. Fairhaven, 59, has chronic pancreatitis. When during a meal should she take her pancrelipase? <b class=std>Std</b>',[
 ['With the first bites of the meal',1,'Enzymes must mix with food in the stomach and duodenum (Std); taking them as eating begins matches the food\'s arrival.'],
 ['Two hours after she finishes eating',0,'By 2 hours most of the meal has passed without enzymes, so fat goes undigested.'],
 ['At bedtime, once for the whole day',0,'A single daily dose cannot digest food eaten throughout the day.'],
 ['Only on mornings when stool is greasy',0,'Enzymes are taken with every meal and snack (S45).']],
 'Enzymes work on food that is present; time them with eating.','Std; Ch 51 S45'),
MD.mc('pert-b2','b23','High-dose PERT can raise uric acid → report joint pain (Std)','Mr. Gideon-Shaw, 64, takes high-dose pancrelipase. Which new symptom may reflect an adverse effect the nurse should report? <b class=std>Std</b>',[
 ['A hot, swollen, painful big toe',1,'High enzyme doses can raise uric acid (Std), which can trigger gout.'],
 ['Two formed stools a day',0,'Fewer, formed stools show the enzymes are working (S46).'],
 ['A 1-kg weight gain over a month',0,'Weight gain shows better absorption, the goal of PERT (S45).'],
 ['Less abdominal bloating after meals',0,'Less bloating suggests better digestion.']],
 'Know the less obvious adverse effect alongside the expected benefits.','Std; Ch 51 S45–46'),
MD.mc('pert-b3','b23','Store pancrelipase away from heat (enzymes degrade) (Std)','Ms. Hathaway, 61, keeps her pancrelipase in her car for lunches at work. Which teaching is most accurate? <b class=std>Std</b>',[
 ['"Heat ruins the enzymes; keep them at room temperature."',1,'Enzymes are proteins that lose activity in heat (Std); a hot car can make doses ineffective.'],
 ['"The car is fine as long as the bottle is closed."',0,'A closed bottle does not protect from heat.'],
 ['"Store them in the freezer to keep them strong."',0,'Freezing is not recommended and can damage the capsules.'],
 ['"Open the capsules into a small container so they are easier to carry."',0,'Opening delayed-release capsules removes their protective coating.']],
 'Enzymes are proteins: heat inactivates them.','Std'),
MD.mc('pert-b4','b23','Snack dose is usually about half the meal dose (Std)','Mr. Ingleby, 57, takes 2 pancrelipase capsules with each meal. How does dosing usually work for snacks? <b class=std>Std</b>',[
 ['A smaller dose, often half the meal dose',1,'Snacks contain less fat, so snack doses are often about half the meal dose (Std); every snack still needs enzymes (S45).'],
 ['No dose, since snacks are small',0,'Slide 45 says enzymes are taken with all meals and snacks.'],
 ['Double the meal dose, since snacks are eaten quickly between meals',0,'Snacks need less enzyme than full meals.'],
 ['One capsule at bedtime to cover all snacks',0,'A bedtime dose does not reach snack food eaten earlier.']],
 'Every snack gets enzymes; the provider sets the amount.','Std; Ch 51 S45'),
MD.mc('pert-b5','b21','Malabsorption → fat-soluble vitamin (A, D, E, K) supplementation (Std)','Ms. Jaworski, 66, has pancreatic insufficiency with steatorrhea. Which supplements does the nurse anticipate besides pancrelipase? <b class=std>Std</b>',[
 ['Vitamins A, D, E and K',1,'Fat malabsorption carries fat-soluble vitamins out with stool (Std), so these are often replaced.'],
 ['Vitamin C and the B complex only',0,'Water-soluble vitamins are absorbed without fat; the fat-soluble group is most affected.'],
 ['Potassium chloride only',0,'Potassium is not the main deficiency from steatorrhea.'],
 ['High-dose iron and niacin',0,'Neither is the typical need, and both can be liver-toxic in excess (Ch 50 S37).']],
 'Fat in the stool means fat-soluble vitamins go with it.','Std; Ch 51 S45')],
hard:[
MD.sata('pert-h1','b21','Assessments to evaluate nutrition on PERT beyond stools: weight trend, prealbumin, fat-soluble vitamin deficiency signs, glucose','The nurse is evaluating the nutrition plan for Mr. Kettleby, 60, who takes pancrelipase for chronic pancreatitis. Which assessments are useful besides stool count?',[
 ['Weekly weight on the same scale',1,'Weight gain or stability shows better absorption; preventing weight loss is a PERT goal (S45).'],
 ['Prealbumin trend',1,'Prealbumin reflects recent protein status (Std).'],
 ['Easy bruising or night-vision trouble',1,'These suggest vitamin K or vitamin A deficiency from fat malabsorption (Std).'],
 ['Fasting glucose',1,'Chronic pancreatitis can destroy islet cells; checking glucose finds new diabetes (Std).'],
 ['Serum ammonia',0,'Ammonia tracks liver encephalopathy, not pancreatic nutrition.'],
 ['Daily serum amylase level to judge whether the enzyme dose is right',0,'Amylase monitors pancreatic inflammation, not PERT effectiveness.']],
 'Evaluate nutrition with weight, protein markers, vitamins and glucose.','Ch 51 S45–46; Std'),
MD.mx('pert-h2','b23','Client PERT behaviors: correct vs needs correction (first bite, bedtime, car heat, swallow promptly, provider-adjusted dose)','Ms. Langtry, 58, describes how she takes pancrelipase. For each statement, specify whether it is correct or needs correction.',
 ['Correct','Needs correction'],[
 ['"I take my capsules as I start eating."',0,'Taking enzymes with the first bites matches when food arrives (Std).'],
 ['"I take all of today\'s capsules at bedtime so I don\'t forget."',1,'Enzymes must be with food (S45); a bedtime dose misses every meal.'],
 ['"I keep a bottle in my hot car for work lunches."',1,'Heat inactivates the enzymes (Std).'],
 ['"I swallow them with water and don\'t let them sit in my mouth."',0,'Swallowing promptly prevents mouth irritation (Std).'],
 ['"My provider raised my dose when my stools stayed greasy."',0,'Dose depends on severity of malabsorption (S46), so adjustment is expected.']],
 'Evaluate each statement against when, how and where.','Ch 51 S45–46; Std','Statement'),
MD.cz('pert-h3','b23','PPI/H2 blocker may be added because gastric acid inactivates enzymes (Std)','Mr. Merrion, 63, still has fatty stools on pancrelipase. The provider adds a proton pump inhibitor. Complete the explanation. <b class=std>Std</b>',
 'The PPI is added because {0} can inactivate pancreatic enzymes, so lowering it helps {1}.',[
 [['stomach acid',1,'Enzymes are proteins that acid can denature (Std).'],['bile',0,'Bile helps emulsify fat; it does not destroy enzymes.'],['dietary fiber',0,'Fiber does not inactivate enzymes.']],
 [['more of each dose stay active to digest fat',1,'Less acid lets more enzyme survive to the duodenum (Std), reducing steatorrhea.'],['the enzymes dissolve in the mouth',0,'Enzymes should not dissolve in the mouth.'],['his pancreas regrow its tissue',0,'Acid suppression does not restore pancreatic tissue.']]],
 'When a drug is added to another, ask what it protects.','Std'),
MD.mc('pert-h4','b23','Severe abdominal pain, distention, no stool on high-dose PERT → report (fibrosing colonopathy/obstruction) (Std)','Ms. Nettleton, 62, takes very high doses of pancrelipase. She now has severe cramping abdominal pain, distention and no stool for 3 days. Which action is most appropriate?',[
 ['Report now; high doses are linked to bowel narrowing',1,'Very high enzyme doses are associated with fibrosing colonopathy and obstruction (Std); new pain with distention and no stool needs prompt evaluation.'],
 ['Increase her enzyme dose to improve digestion',0,'Raising the dose could worsen the suspected cause.'],
 ['Give a stool softener and recheck her abdomen again tomorrow morning',0,'Delay risks missing an obstruction.'],
 ['Reassure her that cramping is common with enzymes',0,'Mild cramping can occur, but severe pain with distention and no stool is not expected.']],
 'Severe, new GI pain on a high-dose drug = report, not reassure.','Std'),
MD.mc('pert-h5','b23','Question pancrelipase ordered once daily (not with meals)','Mr. Osterhaus, 59, has steatorrhea from pancreatic insufficiency, and his admission orders are written. Which order cannot work as written?',[
 ['Pancrelipase 2 capsules PO once daily at 0900',1,'Enzymes must be taken with all meals and snacks (S45); a fixed once-daily time cannot match his meals.'],
 ['Bland, low-fat, high-protein, moderate-carbohydrate diet',0,'This diet is on the exacerbation-prevention slide (S47).'],
 ['Record number and consistency of stools each shift',0,'Stool tracking evaluates enzyme effect (S46).'],
 ['Fingerstick glucose before meals',0,'Glucose checks detect pancreatic diabetes (Std).']],
 'Ask whether the order can achieve its purpose as written.','Ch 51 S45–47')],
hg:[
MD.hg('pert-g1','b23','Hold pancrelipase when NPO (no meal)',{who:'Ms. Pemberly, 64 · chronic pancreatitis',med:'Pancrelipase 2 capsules PO with lunch',data:[['Diet','NPO for CT with contrast at 1300'],['Lunch tray','Held'],['Glucose','98 mg/dL (74 to 106)']],note:''},0,[
 'With no food, there is nothing for the enzymes to digest (Std); hold this dose and give with her next meal.',
 'Giving enzymes without food has no benefit and can irritate the GI tract.',
 'Monitoring is not the issue; there is no meal for this dose.',
 'The order is "with lunch," which is already conditional on eating; no clarification is needed.'],'Meal-linked drugs follow the meal.','Ch 51 S45; Std'),
MD.hg('pert-g2','b23','Give pancrelipase with meal tray',{who:'Mr. Quillan, 58 · pancreatic insufficiency',med:'Pancrelipase 2 capsules PO with breakfast',data:[['Breakfast','On the table, eating now'],['Stools','2 formed yesterday (was 6 greasy)'],['Weight','Up 0.8 kg this week']],note:''},1,[
 'Nothing suggests he should skip the dose.',
 'He is eating now and his stools and weight show the therapy is working (S46); give it with his first bites.',
 'No value needs extra follow-up.',
 'The order matches standard use.'],'Effective therapy + meal present = give.','Ch 51 S45–46'),
MD.hg('pert-g3','b21','Give and monitor PERT with new hyperglycemia 214 (Std)',{who:'Ms. Radford, 60 · chronic pancreatitis',med:'Pancrelipase 2 capsules PO with lunch',data:[['Glucose','214 mg/dL (74 to 106)','H'],['Thirst','"All the time"'],['Stools','3 soft/day']],note:'No history of diabetes.'},2,[
 'High glucose is not a reason to withhold digestive enzymes.',
 'New hyperglycemia with thirst needs follow-up.',
 'Give it with lunch, report the glucose and thirst (possible pancreatic diabetes, Std), and recheck glucose per protocol.',
 'The order is appropriate.'],'Give the indicated drug and act on the separate finding.','Std; Ch 51 S45'),
MD.hg('pert-g4','b23','Clarify meal-linked PERT order when client is on continuous tube feeding',{who:'Mr. Sterling-Moss, 66 · chronic pancreatitis',med:'Pancrelipase 2 capsules PO with meals',data:[['Nutrition','Continuous enteral feeding via jejunal tube'],['Oral intake','None'],['Stools','5 greasy in 24 h','H']],note:''},3,[
 'He clearly needs enzymes, so holding indefinitely leaves him malabsorbing.',
 'There are no meals and he takes nothing by mouth, so the order cannot be followed as written.',
 'Monitoring will not get enzymes into his feeding.',
 'Clarify how enzymes should be delivered with continuous feeding.'],'When the order\'s condition ("with meals") never happens, clarify.','Ch 51 S45; Std'),
MD.hg('pert-g5','b23','Clarify unusually high per-meal dose (20 capsules) (Std)',{who:'Ms. Thornbury, 57 · pancreatic insufficiency, 54 kg',med:'Pancrelipase 20 capsules PO with each meal',data:[['Previous dose','2 capsules per meal'],['Stools','4 greasy/day'],['Weight','54 kg']],note:'The order was changed today.'},3,[
 'She needs enzymes; holding every meal is not the fix.',
 'A tenfold jump is far above usual dosing for her weight (Std) and raises the colonopathy risk.',
 'Monitoring cannot make a likely transcription error safe.',
 'Clarify; the dose may have been meant as 2 capsules, or a smaller increase.'],'A sudden tenfold change is a likely error: clarify.','Std; Ch 51 S46')]},

/* ===================== PANCREATITIS & BILIARY ANALGESIA + ACID SUPPRESSION ===================== */
{id:'pain',ch:'51',name:'Pancreatitis & post-op pain, acid suppression',drugs:'Morphine, hydromorphone (PCA) · fentanyl IV/transdermal · IV acetaminophen, IV anti-inflammatory · famotidine (H2 blocker) · pantoprazole (PPI)',src:'Ch 51 S23, S37–38',
card:{act:'Opioids by <b>PCA</b> (morphine or hydromorphone) control acute pancreatitis pain; IV or transdermal fentanyl and epidural analgesia are options <span class=s>S37</span>. After cholecystectomy: opioids, IV acetaminophen and/or IV anti-inflammatory drugs <span class=s>S23</span>. <b>Famotidine</b> (H2 receptor antagonist) and <b>pantoprazole</b> (PPI) decrease gastric acid secretion <span class=s>S38</span>.',
 nurse:['Reassess pain, RR, SpO₂ and sedation after every dose <b class=std>Std</b>','Assess bowel sounds <span class=s>S37</span>; NPO and IV fluids','Cough and deep breathe with incision splinted once pain is controlled <span class=s>S23</span>','Antibiotics mainly for necrotizing pancreatitis or abscess <span class=s>S38</span>','<b class=std>Std</b> Total acetaminophen from all sources'],
 hold:['<b class=std>Std</b> Sedation: frequently drowsy, drifts off mid-sentence, or RR under 10–12 → stop opioid, stimulate, report, naloxone ready','<b class=std>Std</b> Acetaminophen over 4 g/day (lower with liver disease or alcohol use) → clarify','<b class=std>Std</b> NSAID with kidney injury → clarify'],
 ae:['<b class=std>Std</b> Opioids: respiratory depression, sedation, hypotension, constipation and ileus, nausea, itching','Meperidine is rarely used: risks, especially in older adults (Ch 51 S82–83 practice item) <b class=std>Std</b> metabolite causes seizures','<b class=std>Std</b> PPIs/H2 blockers: headache, diarrhea'],
 teach:['PCA: only the client presses the button <b class=std>Std</b>','Splint the incision to cough <span class=s>S23</span>','<b class=std>Std</b> Report constipation, itching, extreme sleepiness']},
basics:[
MD.mc('pain-b1','b20','Famotidine = H2 receptor antagonist; pantoprazole = PPI; both decrease gastric acid (S38)','Mr. Underhay, 52, with acute pancreatitis is prescribed famotidine. Which description is accurate?',[
 ['An H2 blocker that decreases gastric acid',1,'Slide 38 names famotidine as a histamine receptor antagonist that decreases gastric acid secretion.'],
 ['A proton pump inhibitor that heals inflamed pancreatic tissue',0,'Pantoprazole is the PPI example; neither drug heals pancreatic tissue.'],
 ['An antibiotic for necrotizing pancreatitis',0,'Antibiotics are a separate prescription for necrosis or abscess (S38).'],
 ['An opioid given by PCA for pain',0,'PCA opioids are morphine or hydromorphone (S37).']],
 'Learn one example per class on the slide: famotidine = H2, pantoprazole = PPI.','Ch 51 S37–38'),
MD.mc('pain-b2','b20','Typical PCA opioids for pancreatitis: morphine or hydromorphone (S37)','Which drugs does the slide name as typical for PCA in acute pancreatitis?',[
 ['Morphine or hydromorphone',1,'Slide 37: opioids by PCA, typically morphine or hydromorphone.'],
 ['Meperidine or codeine',0,'Meperidine is rarely used because of its risks (practice item), and codeine is not listed.'],
 ['Ibuprofen or naproxen',0,'Oral NSAIDs are not PCA drugs, and the client is NPO.'],
 ['Famotidine or pantoprazole',0,'These reduce gastric acid; they are not analgesics (S38).']],
 'PCA = an opioid the client controls; know the two names on the slide.','Ch 51 S37'),
MD.mc('pain-b3','b20','Meperidine rarely used: risks, especially in older adults (normeperidine seizures Std)','A provider asks the nurse which opioid to avoid for Ms. Varley, 78, with acute pancreatitis. Which response reflects the course material?',[
 ['Meperidine, due to its risks in older adults',1,'The chapter practice item states meperidine is rarely used because of its risks, especially in older adults; its metabolite can cause seizures (Std).'],
 ['Morphine, because it should never be used in acute pancreatitis',0,'Morphine by PCA is the best option per the practice item.'],
 ['Hydromorphone, because it is weaker than codeine',0,'Hydromorphone is a potent opioid named on S37.'],
 ['Fentanyl, because the transdermal route is unsafe',0,'IV or transdermal fentanyl is listed as an option (S37).']],
 'Older adult + meperidine = avoid.','Ch 51 S37, S82–83; Std'),
MD.mc('pain-b4','b17','Post-chole multimodal analgesia: opioids + IV acetaminophen and/or IV anti-inflammatory (S23)','Mr. Wainwright, 47, is 4 hours after laparoscopic cholecystectomy. Which analgesic plan matches the slide?',[
 ['Opioids plus IV acetaminophen and/or IV NSAID',1,'Slide 23 lists opioids, IV acetaminophen and/or IV anti-inflammatory drugs after cholecystectomy.'],
 ['Opioids only, with nonopioid analgesics saved for discharge',0,'The slide pairs nonopioids with opioids early.'],
 ['No analgesia, to keep from masking a bile leak',0,'Withholding analgesia prevents coughing and deep breathing.'],
 ['Antacids only, since the pain is from gas',0,'Shoulder pain from CO₂ is common, but antacids do not treat incisional pain.']],
 'Multimodal plans combine an opioid with a nonopioid.','Ch 51 S23'),
MD.mc('pain-b5','b20','Opioids slow GI motility → assess bowel sounds (S37)','Which assessment is most important to repeat in Ms. Yelverton, 56, who receives PCA hydromorphone for pancreatitis while NPO?',[
 ['Bowel sounds and distention',1,'Slide 37 says to assess bowel sounds; opioids and pancreatitis both slow motility (Std) and can cause ileus.'],
 ['Pupil size and reaction to light every hour',0,'Pupils may constrict with opioids, but they are not the key GI assessment.'],
 ['Capillary refill in the toes',0,'Capillary refill does not track opioid GI effects.'],
 ['Deep tendon reflexes',0,'Reflexes matter for magnesium or calcium problems, not for opioid GI effects.']],
 'Opioids slow the gut; listen to it.','Ch 51 S37; Std')],
hard:[
MD.sata('pain-h1','b20','PCA teaching (client-controlled, lockout, sedation checks, report sleepiness/itching)','Mr. Ashby-Lane, 50, has acute pancreatitis and a new morphine PCA pump. He asks how the button works. Which explanations are accurate?',[
 ['"Press the button when pain starts to rise, not after it is severe."',1,'Early dosing keeps pain controlled and needs fewer doses (Std).'],
 ['"The pump has a lockout, so it won\'t give doses too close together."',1,'The lockout interval is a built-in safety limit (Std).'],
 ['"I will check your breathing and how sleepy you are regularly."',1,'Sedation and respiratory checks catch opioid toxicity early (Std).'],
 ['"Tell me if you feel very sleepy, itchy or nauseated."',1,'These are opioid adverse effects that need follow-up (Std).'],
 ['"You can press extra times during the lockout to build up a dose."',0,'Presses during lockout deliver nothing and do not "build up."'],
 ['"The pump removes any risk of breathing problems."',0,'PCA lowers the risk but does not eliminate it.']],
 'PCA teaching: early use, safety lockout, and the client reports side effects.','Ch 51 S37; Std'),
MD.mx('pain-h2','b20','Appropriate vs question: pancreatitis analgesic prescriptions (oral while NPO, IM fentanyl)','Ms. Bancroft, 61, with acute pancreatitis is NPO. For each prescription, specify whether it is appropriate or should be questioned.',
 ['Appropriate','Question'],[
 ['Morphine by PCA',0,'PCA morphine is the best option in the practice item and S37.'],
 ['Oral hydromorphone 4 mg every 4 hours',1,'She is NPO, and the practice item says IV is the best route for hydromorphone.'],
 ['Fentanyl IM every 2 hours',1,'Fentanyl should be IV or transdermal (S37 and practice item); IM is not a listed route.'],
 ['Transdermal fentanyl patch',0,'Transdermal fentanyl is listed as an option (S37).'],
 ['Pantoprazole 40 mg IV daily',0,'IV PPI decreases gastric acid (S38) and does not require eating.']],
 'Check route against NPO status and the routes on the slide.','Ch 51 S37–38, S82–83'),
MD.cz('pain-h3','b20','Acid suppression in pancreatitis: less acid → less secretin → less pancreatic stimulation (Std)','A student asks why pantoprazole is ordered for Mr. Cottingham, 54, who has acute pancreatitis but no ulcer. Complete the nurse\'s explanation. <b class=std>Std</b>',
 'Pantoprazole {0}. Less acid entering the duodenum means less {1} of the pancreas.',[
 [['decreases gastric acid secretion',1,'Slide 38: H2 blockers and PPIs decrease gastric acid secretion.'],['coats the pancreas to stop autodigestion',0,'PPIs do not coat the pancreas.'],['replaces missing pancreatic lipase',0,'That is pancrelipase.']],
 [['stimulation',1,'Acid in the duodenum releases secretin, which stimulates pancreatic secretion (Std); less acid lets the pancreas rest.'],['blood supply',0,'Acid suppression does not change pancreatic blood flow.'],['insulin production',0,'Insulin release is driven by glucose, not gastric acid.']]],
 'Link the drug to the "rest the pancreas" goal.','Ch 51 S37–38; Std'),
MD.mc('pain-h4','b17','Post-chole: once pain controlled (3/10), cough & deep breathe with splinting (S23)','Ms. Delacourt-Bean, 45, is 6 hours after cholecystectomy. Her pain is 3/10 after IV acetaminophen and an opioid. Which action should the nurse take next?',[
 ['Cough and deep breathe with the incision splinted',1,'Slide 23: encourage coughing and deep breathing once pain is controlled and the incision is splinted.'],
 ['Give a PRN opioid first so her pain reaches 0/10 before any exercises',0,'3/10 is controlled; chasing zero adds sedation without benefit.'],
 ['Keep her flat and still to protect the incision',0,'Immobility raises atelectasis and VTE risk.'],
 ['Wait until tomorrow to begin breathing exercises',0,'Waiting raises pulmonary complication risk.']],
 'Pain control is a means to mobility and lung expansion.','Ch 51 S23'),
MD.mc('pain-h5','b17','Question IV ketorolac with creatinine 2.1 (NSAID nephrotoxicity) (Std)','Mr. Ellingham, 70, is 1 day after cholecystectomy. His creatinine is 2.1 mg/dL (0.6 to 1.2 mg/dL), up from 1.0. Which prescription should the nurse question? <b class=std>Std</b>',[
 ['Ketorolac 30 mg IV every 6 hours',1,'An IV anti-inflammatory is on S23, but NSAIDs reduce kidney blood flow (Std); with rising creatinine, the nurse clarifies.'],
 ['Acetaminophen 1 g IV every 8 hours',0,'IV acetaminophen at this dose is on S23 and does not harm the kidneys.'],
 ['Hydromorphone 0.5 mg IV every 3 hours PRN',0,'A low-dose PRN opioid is reasonable with monitoring.'],
 ['Incentive spirometer 10 times per hour while awake',0,'Lung expansion is appropriate after surgery.']],
 'A drug that fits the slide can still be wrong for this client\'s labs.','Ch 51 S23; Std')],
hg:[
MD.hg('pain-g1','b20','Stop PCA: POSS 3 (drifts off mid-sentence), RR 9',{who:'Mr. Fenwick-Hale, 63 · acute pancreatitis',med:'Hydromorphone PCA (continue)',data:[['RR','9/min','L'],['SpO₂','90% on 2 L','L'],['Sedation','Falls asleep mid-sentence','H'],['Pain','"Better"']],note:''},0,[
 'Falling asleep mid-sentence with RR 9 means opioid toxicity is developing (Std); stop the PCA, stimulate him, report and have naloxone ready.',
 'Continuing the pump adds opioid to a client who is already oversedated.',
 'His breathing is already depressed; watching is not enough.',
 'The PCA order is standard; his response is what changed.'],'Sedation rises before breathing stops; act at the drowsy stage.','Ch 51 S37; Std'),
MD.hg('pain-g2','b20','Give PRN IV morphine pain 8/10, RR 16, alert',{who:'Ms. Garroway, 49 · acute pancreatitis',med:'Morphine 2 mg IV PRN',data:[['Pain','8/10, epigastric to back','H'],['RR','16/min'],['Sedation','Awake and alert'],['BP','128/80 mm Hg']],note:'Last dose 3 hours ago (order: every 2 hours PRN).'},1,[
 'Nothing contraindicates the dose.',
 'Severe pain, a normal respiratory rate, full alertness and stable BP support giving the PRN dose; reassess in 15 to 30 minutes (Std).',
 'Her data are all safe; routine reassessment is enough.',
 'The order and interval are valid.'],'Pain high + breathing and alertness safe = give.','Ch 51 S37; Std'),
MD.hg('pain-g3','b20','Give IV pantoprazole to NPO client (NPO doesn\'t stop IV PPI)',{who:'Mr. Halberd, 58 · acute pancreatitis, NPO',med:'Pantoprazole 40 mg IV',data:[['Diet','NPO day 2'],['Bowel sounds','Hypoactive'],['BP','122/78 mm Hg'],['Mg²⁺','1.8 mEq/L (1.3 to 2.1)']],note:''},1,[
 'NPO status applies to oral intake; an IV PPI is meant for NPO clients.',
 'IV pantoprazole decreases gastric acid secretion (S38) and is appropriate while NPO.',
 'Nothing here needs a special recheck.',
 'The IV route already fits NPO status.'],'"NPO" does not mean "hold IV meds."','Ch 51 S38'),
MD.hg('pain-g4','b17','Clarify scheduled IV acetaminophen when combination opioid/APAP PRNs push total >4 g',{who:'Ms. Ivers, 52 · post-cholecystectomy day 1',med:'Acetaminophen 1 g IV (scheduled every 6 hours)',data:[['Acetaminophen so far today','3 g IV + 2 tablets oxycodone/acetaminophen 325 mg ×3'],['ALT','30 U/L (4 to 36)'],['Pain','5/10']],note:''},3,[
 'Her liver tests are normal, and holding analgesia without a plan leaves her in pain.',
 'Another 1 g would bring her to about 5.95 g today, above the 4 g/day maximum (Std).',
 'Monitoring the liver afterward does not make an overdose acceptable.',
 'Two orders both contain acetaminophen; clarify so total daily intake stays at or under the limit.'],'Add up acetaminophen from every source.','Std; Ch 51 S23'),
MD.hg('pain-g5','b20','Give and monitor morphine with borderline BP 96/58',{who:'Mr. Jephson, 60 · acute pancreatitis',med:'Morphine 2 mg IV PRN',data:[['Pain','7/10','H'],['BP','96/58 mm Hg (baseline 118/74)','L'],['HR','104/min','H'],['RR','16/min'],['Sedation','Alert']],note:'IV fluids at 150 mL/hr.'},2,[
 'Severe pain also drives his heart rate up; holding entirely leaves it untreated.',
 'His BP is soft, and opioids can lower it further (Std).',
 'Give the small dose, recheck BP, HR and sedation within 15 to 30 minutes, and report the low BP trend for fluid review.',
 'The dose and route are appropriate.'],'A borderline vital sign = give with a specific recheck.','Ch 51 S37; Std')]},

/* ===================== URSODIOL ===================== */
{id:'urso',ch:'51',name:'Gallstone dissolution agents',drugs:'Ursodiol · chenodiol (oral bile acids)',src:'Ch 51 S19 (+ <b class=std>Std</b>)',
card:{act:'Oral bile salt dissolution or gallstone-stabilizing agents; long-term therapy to dissolve or stabilize gallstones <span class=s>S19</span>. <b class=std>Std</b> Work only on small, noncalcified cholesterol stones; months to years; stones can recur after stopping.',
 nurse:['Medical management also includes rest the gut, low-fat diet, IV fluids, IV antibiotics <span class=s>S19</span>','<b class=std>Std</b> Liver tests at baseline and periodically (chenodiol hepatotoxic)','<b class=std>Std</b> Follow-up ultrasound to track stones','<b class=std>Std</b> Separate from bile-acid binders and aluminum antacids'],
 hold:['<b class=std>Std</b> ALT rising or jaundice → hold and report','<b class=std>Std</b> Pregnancy → chenodiol contraindicated','<b class=std>Std</b> Fever, jaundice, severe RUQ pain → report (acute obstruction; drug does not treat it)'],
 ae:['<b class=std>Std</b> Chenodiol: diarrhea (dose-related), hepatotoxicity, raised LDL cholesterol','<b class=std>Std</b> Ursodiol: usually well tolerated; GI upset'],
 teach:['Take long term as prescribed; low-fat diet <span class=s>S19</span>','<b class=std>Std</b> Take with meals; keep lab and ultrasound visits','<b class=std>Std</b> Report jaundice, fever or severe pain right away']},
basics:[
MD.mc('urso-b1','b15','Bile acid therapy works on small, noncalcified cholesterol stones (Std)','Which client\'s gallstones are most likely to respond to ursodiol? <b class=std>Std</b>',[
 ['Mr. Kessington: small, noncalcified cholesterol stones',1,'Bile acids dissolve cholesterol stones (Std); small, noncalcified stones respond best.'],
 ['Ms. Larkspur: large, heavily calcified stones',0,'Calcified stones do not dissolve with bile acids.'],
 ['Mr. Morland: pigment stones from hemolysis',0,'Pigment (bilirubin) stones do not respond.'],
 ['Ms. Nightingale-Roe: a stone lodged in the common bile duct with jaundice',0,'An obstructing duct stone needs removal (for example, ERCP), not months of dissolution.']],
 'Dissolution therapy has narrow criteria: small, cholesterol, noncalcified.','Ch 51 S19; Std'),
MD.mc('urso-b2','b15','Stones can recur after stopping dissolution therapy (Std)','Ms. Ormsby, 68, whose stones dissolved after 14 months of ursodiol, asks if she is "cured for good." Which response is accurate? <b class=std>Std</b>',[
 ['"Stones can come back, so follow-up continues."',1,'Gallstones often recur after dissolution therapy ends (Std); follow-up imaging and diet continue.'],
 ['"Yes, once stones dissolve they cannot form again."',0,'Recurrence is common.'],
 ['"Only if you have surgery within the next month."',0,'Surgery is not required after successful dissolution.'],
 ['"No, the drug only hides the stones so they don\'t show on ultrasound."',0,'The stones truly dissolve; they do not just become invisible.']],
 'Dissolution manages stones; it does not remove the tendency to form them.','Std'),
MD.mc('urso-b3','b15','Take ursodiol with meals (Std)','How should Mr. Pettigrew, 71, take his ursodiol? <b class=std>Std</b>',[
 ['With meals, as prescribed',1,'Ursodiol is taken with food (Std), which improves dissolution and matches bile release.'],
 ['On an empty stomach at bedtime only',0,'Taking it apart from food is not the standard instruction.'],
 ['Only when he has right-upper-quadrant pain',0,'It is long-term scheduled therapy (S19), not a PRN pain drug.'],
 ['With an aluminum antacid to prevent heartburn',0,'Aluminum antacids bind bile acids and reduce absorption (Std).']],
 'Long-term scheduled therapy, with meals.','Ch 51 S19; Std'),
MD.mc('urso-b4','b15','Chenodiol may raise LDL cholesterol (Std)','Which lab change can occur with chenodiol and should be monitored? <b class=std>Std</b>',[
 ['A rise in LDL cholesterol',1,'Chenodiol can increase LDL cholesterol (Std); lipids are monitored.'],
 ['A fall in serum potassium',0,'Chenodiol does not typically cause hypokalemia.'],
 ['A rise in serum lipase',0,'Lipase reflects pancreatitis.'],
 ['A fall in platelet count',0,'Thrombocytopenia is not a recognized chenodiol effect.']],
 'Know the lab each drug changes.','Std'),
MD.mc('urso-b5','b14','Low-fat diet with medical management (S19)','Ms. Quenby, 62, on ursodiol, asks what diet to follow. Which matches the slide?',[
 ['A low-fat diet',1,'Slide 19 lists a low-fat diet within medical management of gallbladder disease.'],
 ['A high-fat diet to keep bile flowing',0,'Fat triggers gallbladder contraction and pain.'],
 ['A strict no-protein diet',0,'Protein restriction is not part of gallbladder management.'],
 ['A high-sodium diet to prevent dehydration',0,'Sodium is not a gallbladder diet target.']],
 'Drug plus diet: low fat.','Ch 51 S19')],
hard:[
MD.sata('urso-h1','b15','Ursodiol teaching set (labs & ultrasound, report jaundice/fever/RUQ pain, separate from binders)','Mr. Rathbone, 74, is a poor surgical candidate with small cholesterol gallstones and goes home today on long-term ursodiol. Which points belong on his written discharge sheet?',[
 ['Keep appointments for liver blood tests and follow-up ultrasound',1,'Labs and imaging track safety and stone response (Std).'],
 ['Report yellow skin, fever or severe right-upper-quadrant pain right away',1,'These suggest obstruction or infection, which the drug does not treat (Std).'],
 ['Take cholestyramine at least several hours apart from ursodiol',1,'Bile-acid binders trap ursodiol in the gut (Std).'],
 ['Follow a low-fat diet',1,'Low-fat diet is part of medical management (S19).'],
 ['Expect the stones to be fully dissolved within the first 1 to 2 weeks of therapy',0,'Dissolution takes months to years (Std).'],
 ['Stop the drug on your own once the right-upper-quadrant pain goes away',0,'Therapy is long term (S19); stopping early leaves stones in place.']],
 'Long therapy, lab monitoring, red-flag symptoms, binder spacing.','Ch 51 S19; Std'),
MD.mx('urso-h2','b15','Ursodiol vs chenodiol vs both','For each statement, specify whether it describes ursodiol, chenodiol, or both. <b class=std>Std</b>',
 ['Ursodiol','Chenodiol','Both'],[
 ['Oral bile acid used long term to dissolve stones',2,'Slide 19 names both as long-term dissolution or stabilizing agents.'],
 ['Dose-related diarrhea is common',1,'Diarrhea is a frequent chenodiol effect (Std).'],
 ['Generally well tolerated; most common choice',0,'Ursodiol has fewer adverse effects (Std).'],
 ['Can be hepatotoxic; liver tests required',1,'Chenodiol carries a liver toxicity risk (Std).'],
 ['Works only on cholesterol stones',2,'Both dissolve cholesterol stones only (Std).']],
 'Know which one is the "gentler" agent.','Ch 51 S19; Std','Statement'),
MD.cz('urso-h3','b15','Ursodiol prevents stones during rapid weight loss after bariatric surgery (Std)','Ms. Sallinger, 39, is 2 weeks after gastric bypass and is prescribed ursodiol. Complete the nurse\'s explanation. <b class=std>Std</b>',
 'Rapid weight loss {0}, so ursodiol is given to {1}.',[
 [['makes bile more saturated with cholesterol',1,'Rapid weight loss and gastric bypass are risk factors for gallstones (S5); fast loss raises cholesterol saturation of bile (Std).'],['stops the liver from making bile',0,'Bile production continues.'],['dissolves her existing stones automatically',0,'Weight loss promotes stones; it does not dissolve them.']],
 [['prevent gallstones while weight is coming off',1,'Ursodiol lowers cholesterol saturation (Std), preventing new stones during this high-risk period.'],['treat acute pancreatitis',0,'Ursodiol does not treat pancreatitis.'],['replace pancreatic enzymes',0,'That is pancrelipase.']]],
 'Bile acid therapy can prevent stones as well as dissolve them.','Ch 51 S5; Std'),
MD.mc('urso-h4','b15','On ursodiol with fever, jaundice, RUQ pain → report (acute obstruction/cholangitis; drug doesn\'t treat)','Mr. Tolland, 72, has taken ursodiol for 5 months. He calls with a temperature of 38.9 °C (102 °F), shaking chills, yellow eyes and severe right-upper-quadrant pain. Which instruction is best?',[
 ['"Go to the emergency department now."',1,'Fever, jaundice and RUQ pain suggest an obstructing stone with infection; dissolution therapy cannot treat this (Std).'],
 ['"Take an extra dose of ursodiol tonight."',0,'Extra drug cannot relieve an acute obstruction.'],
 ['"This is expected while stones dissolve."',0,'These are red flags, not expected effects.'],
 ['"Stop ursodiol and call your provider next week."',0,'A week\'s delay risks sepsis.']],
 'A chronic therapy does not cover an acute complication.','Std; Ch 51 S16'),
MD.mc('urso-h5','b15','Estrogen increases bile cholesterol saturation, counteracting ursodiol (Std)','Ms. Upcott, 58, takes ursodiol. Which home medication may reduce its effectiveness? <b class=std>Std</b>',[
 ['Oral estrogen therapy',1,'Estrogens raise cholesterol saturation of bile (Std), working against stone dissolution.'],
 ['Acetaminophen 500 mg PRN',0,'Acetaminophen does not affect bile cholesterol.'],
 ['Lisinopril 10 mg daily',0,'Lisinopril does not interfere.'],
 ['Vitamin D 1,000 units daily',0,'Vitamin D does not affect dissolution.']],
 'Know what promotes stones: estrogen, rapid weight loss.','Std')],
hg:[
MD.hg('urso-g1','b15','Give ursodiol with breakfast, normal labs',{who:'Mr. Vanstone, 70 · cholesterol stones, poor surgical candidate',med:'Ursodiol 300 mg PO with breakfast',data:[['ALT','24 U/L (4 to 36)'],['Bilirubin','0.7 mg/dL (0.3 to 1.0)'],['Pain','None'],['Breakfast','Eating now']],note:''},1,[
 'Normal liver tests and no symptoms give no reason to hold.',
 'Normal labs, no pain and a meal present fit giving ursodiol with food (Std).',
 'No value needs extra follow-up.',
 'The order is standard.'],'Normal labs + no red flags + meal = give.','Ch 51 S19; Std'),
MD.hg('urso-g2','b15','Hold chenodiol with ALT 150',{who:'Ms. Warrender, 63 · cholesterol stones',med:'Chenodiol 250 mg PO',data:[['ALT','150 U/L (4 to 36)','H'],['ALT 1 month ago','30 U/L'],['Sclerae','Clear'],['Stools','2 loose/day']],note:''},0,[
 'A fivefold ALT rise suggests chenodiol liver toxicity (Std); hold and report.',
 'Giving more of a possible liver toxin is unsafe.',
 'This trend needs a provider decision now, not just watching.',
 'The order was appropriate; her liver test changed.'],'Rising ALT on a hepatotoxic drug = hold.','Std'),
MD.hg('urso-g3','b15','Clarify ursodiol scheduled at same time as cholestyramine',{who:'Mr. Yardwick, 66 · gallstones, hyperlipidemia',med:'Ursodiol 300 mg PO at 0800',data:[['Also due 0800','Cholestyramine 4 g PO'],['ALT','29 U/L (4 to 36)']],note:''},3,[
 'His labs are fine; the problem is the schedule.',
 'Given together, cholestyramine binds ursodiol in the gut (Std) and blocks its effect.',
 'Monitoring cannot undo binding in the gut.',
 'Clarify the times so the drugs are separated by several hours.'],'Look at what else is due at the same time.','Std'),
MD.hg('urso-g4','b15','Give and monitor chenodiol with mild diarrhea 3/day (dose-related)',{who:'Ms. Zabriskie, 60 · cholesterol stones',med:'Chenodiol 250 mg PO',data:[['Stools','3 loose/day','H'],['BP','120/76 mm Hg, no orthostatic drop'],['K⁺','3.9 mEq/L (3.5 to 5.0)'],['ALT','28 U/L (4 to 36)']],note:''},2,[
 'Mild diarrhea with stable BP and potassium is not a reason to hold.',
 'The diarrhea needs follow-up.',
 'Give it, track stool frequency, fluids and potassium, and report if it worsens so the dose can be adjusted (Std).',
 'The order is appropriate.'],'Tolerable, dose-related adverse effect = give and track.','Std'),
MD.hg('urso-g5','b15','Hold chenodiol: new positive pregnancy test (Std)',{who:'Ms. Allendale, 33 · cholesterol stones',med:'Chenodiol 250 mg PO',data:[['hCG','Positive today','H'],['ALT','22 U/L (4 to 36)'],['Pain','None']],note:''},0,[
 'Chenodiol can harm a fetus (Std); hold and report the positive pregnancy test.',
 'Normal liver tests do not change the pregnancy contraindication.',
 'Monitoring does not remove the fetal risk.',
 'The order was appropriate before pregnancy; her new status changes the decision.'],'Pregnancy status can turn a routine dose into a hold.','Std')]},

/* ===================== PANCREATIC CANCER CHEMO ===================== */
{id:'chemo',ch:'51',name:'Pancreatic cancer chemotherapy',drugs:'FOLFIRINOX (folinic acid, 5-FU, irinotecan, oxaliplatin) · gemcitabine + capecitabine or nab-paclitaxel',src:'Ch 51 S58, S67 (+ <b class=std>Std</b>)',
card:{act:'Standard: <b>6 months of FOLFIRINOX</b> (folinic acid, 5-fluorouracil, irinotecan, oxaliplatin). If not tolerated: 6 months of gemcitabine + capecitabine, or gemcitabine + nab-paclitaxel for metastatic disease <span class=s>S67</span>.',
 nurse:['<b class=std>Std</b> CBC with ANC and platelets before each cycle','<b class=std>Std</b> Premedicate with antiemetics; track diarrhea, mucositis, neuropathy','VTE is common (tumor products are thromboplastic) <span class=s>S58</span>','<b class=std>Std</b> Dose based on current weight/BSA'],
 hold:['<b class=std>Std</b> ANC and platelets below protocol limits (often ANC under 1,500/mm³, platelets under 100,000/mm³) → hold and report','<b class=std>Std</b> Severe diarrhea with dehydration (irinotecan) → hold and report','<b class=std>Std</b> Large weight change → clarify dose'],
 ae:['<b class=std>Std</b> Neutropenia, thrombocytopenia, anemia (nadir about 7–14 days)','<b class=std>Std</b> Oxaliplatin: cold-triggered tingling','<b class=std>Std</b> Irinotecan: early and late diarrhea','<b class=std>Std</b> 5-FU/capecitabine: mucositis, hand-foot syndrome','<b class=std>Std</b> Gemcitabine: flu-like symptoms, marrow suppression'],
 teach:['<b class=std>Std</b> Temperature of 38 °C (100.4 °F) or higher = call immediately','<b class=std>Std</b> Avoid cold drinks and cold air for several days after oxaliplatin','Report calf swelling or sudden dyspnea (VTE) <span class=s>S58</span>']},
basics:[
MD.mc('chemo-b1','b24','FOLFIRINOX components (S67)','According to the Ch 51 slides, which drugs make up the FOLFIRINOX chemotherapy regimen?',[
 ['Folinic acid, 5-fluorouracil, irinotecan and oxaliplatin',1,'Slide 67 lists these four drugs.'],
 ['Gemcitabine, capecitabine, oxaliplatin and folic acid',0,'Gemcitabine and capecitabine are second-line drugs; folic acid is not folinic acid.'],
 ['Fluorouracil, cisplatin, irinotecan and methotrexate',0,'Cisplatin and methotrexate are not part of this regimen.'],
 ['Folinic acid, fluorouracil, nab-paclitaxel and gemcitabine',0,'Nab-paclitaxel with gemcitabine is the alternative regimen.']],
 'Decode the acronym: FOL-F-IRIN-OX.','Ch 51 S67'),
MD.mc('chemo-b2','b24','Standard FOLFIRINOX course = 6 months (S67)','How long does the standard course of FOLFIRINOX last on the slide?',[
 ['6 months',1,'Slide 67: the standard is 6 months of FOLFIRINOX.'],
 ['6 weeks',0,'Six weeks is too short; the slide states months.'],
 ['12 months',0,'The slide states 6 months.'],
 ['Until the CA 19-9 is normal, however long',0,'CA 19-9 tracks disease (S65); course length is fixed on the slide.']],
 'Durations on a slide are testable.','Ch 51 S65, S67'),
MD.mc('chemo-b3','b24','Gemcitabine: flu-like symptoms (Std)','Ms. Barnstaple, 69, received her first gemcitabine infusion yesterday. Which effect is common and expected? <b class=std>Std</b>',[
 ['Low-grade fever, aches and fatigue',1,'Gemcitabine often causes a flu-like syndrome within a day or two (Std); a temperature of 38 °C (100.4 °F) or higher still needs a call because of neutropenia risk.'],
 ['Hair falling out within 12 hours',0,'Hair loss takes weeks and is not immediate.'],
 ['Cold-triggered tingling in the throat',0,'That is oxaliplatin.'],
 ['Red, peeling palms and soles',0,'Hand-foot syndrome is linked to capecitabine and 5-FU.']],
 'Pair each drug with its signature effect.','Std'),
MD.mc('chemo-b4','b24','Antiemetic premedication before FOLFIRINOX (Std)','Before Mr. Cresswell\'s FOLFIRINOX infusion, which medication does the nurse expect to give first? <b class=std>Std</b>',[
 ['A prescribed antiemetic premedication',1,'FOLFIRINOX is highly emetogenic (Std); antiemetics are given before the infusion.'],
 ['Vitamin K to prevent bleeding',0,'Vitamin K is not a chemotherapy premedication.'],
 ['Furosemide to prevent fluid overload',0,'Diuretics are not routine premedications.'],
 ['An opioid bolus to prevent infusion pain',0,'Opioids are not routine premedications.']],
 'Highly emetogenic regimens = antiemetics before, not after.','Std'),
MD.mc('chemo-b5','b24','Capecitabine: hand-foot syndrome teaching (Std)','Ms. Danforth, 66, takes oral capecitabine with gemcitabine. Which finding should she report as a common capecitabine effect? <b class=std>Std</b>',[
 ['Red, peeling palms and soles',1,'Hand-foot syndrome is a hallmark of capecitabine (Std); early reporting allows a dose change.'],
 ['A fine tremor of both hands when writing',0,'Tremor is a tacrolimus effect.'],
 ['Gum overgrowth',0,'Gum overgrowth is linked to cyclosporine or phenytoin.'],
 ['Silver-white scales on the scalp',0,'This describes psoriasis.']],
 'Capecitabine = hands and feet.','Std; Ch 51 S67')],
hard:[
MD.sata('chemo-h1','b24','Neutropenic teaching during chemo (temp, hand hygiene, avoid sick contacts, no rectal temps, food safety) (Std)','Mr. Ellsworth-Kane, 64, is between FOLFIRINOX cycles and asks how to avoid getting sick at home during his low-count days. Which instructions reduce his infection risk? <b class=std>Std</b>',[
 ['Check your temperature daily and call for 38 °C (100.4 °F) or higher',1,'Fever may be the only infection sign when neutrophils are low.'],
 ['Wash hands often and ask visitors to wash',1,'Hand hygiene is the most effective prevention.'],
 ['Avoid people who are sick and large crowds at the low-count point',1,'Limiting exposure lowers infection risk.'],
 ['Avoid rectal thermometers and suppositories',1,'Rectal devices can injure mucosa and introduce bacteria.'],
 ['Eat rare steak and soft-cooked eggs to boost protein while counts are low',0,'Undercooked meat carries bacteria; food should be well cooked.'],
 ['Take acetaminophen every 4 hours around the clock so fevers never develop',0,'Routine antipyretics hide the fever that signals infection.']],
 'Neutropenia teaching: detect fever early, block exposure, don\'t mask fever.','Std'),
MD.mx('chemo-h2','b24','Home chemo findings: expected/manage vs report now','Ms. Fairweather-Lyle, 61, is on day 9 after FOLFIRINOX. For each finding she reports by phone, specify the action.',
 ['Expected; manage at home','Report now'],[
 ['Fatigue, needing an afternoon nap',0,'Fatigue is common during chemotherapy (Std).'],
 ['Temperature 38.4 °C (101.1 °F)',1,'Fever near the neutrophil low point can mean neutropenic sepsis (Std).'],
 ['Mild nausea controlled with her antiemetic',0,'Controlled nausea is managed with her plan.'],
 ['Six watery stools today and dizziness',1,'Severe diarrhea (irinotecan) with dizziness signals dehydration (Std).'],
 ['Brief tingling in fingers when holding a cold drink',0,'Expected with oxaliplatin; teach cold avoidance (Std).'],
 ['Swollen, tender left calf',1,'VTE is common in pancreatic cancer (S58).']],
 'Fever, severe diarrhea and VTE signs are same-day calls.','Ch 51 S58; Std','Finding'),
MD.cz('chemo-h3','b24','Nadir timing 7–14 days; ANC meaning (Std)','Complete the nurse\'s teaching for Mr. Gainsborough, 70, who starts gemcitabine. <b class=std>Std</b>',
 'Your white cell count is usually lowest about {0} after a dose; at that time your {1} tells us how well you can fight infection.',[
 [['7 to 14 days',1,'The nadir for most regimens falls about 7 to 14 days after treatment (Std).'],['1 to 2 hours',0,'Marrow suppression is not immediate.'],['6 months',0,'Six months is the course length, not the nadir.']],
 [['absolute neutrophil count',1,'The ANC measures infection-fighting neutrophils (Std).'],['platelet count',0,'Platelets reflect bleeding risk.'],['CA 19-9 level',0,'CA 19-9 tracks tumor activity (S65).']]],
 'Nadir timing tells clients when to be most careful.','Std; Ch 51 S65'),
MD.mc('chemo-h4','b24','See first: fever on day 10 of chemo (neutropenic sepsis)','Four clients receiving chemotherapy for pancreatic cancer left phone messages for the oncology triage nurse this morning. Which caller does the nurse return first?',[
 ['Mr. Hollingsworth, day 10, 38.4 °C (101.1 °F), chills',1,'Fever near the nadir can be neutropenic sepsis (Std), a medical emergency.'],
 ['Ms. Inchcombe, day 3, nausea now controlled with scheduled ondansetron',0,'Controlled nausea is expected.'],
 ['Mr. Jolliffe, day 2, tingling with cold drinks',0,'This is expected with oxaliplatin and is handled with teaching.'],
 ['Ms. Kettering-Ash, day 14, mild fatigue',0,'Fatigue is common and not urgent.']],
 'Fever plus chemotherapy = assume neutropenic sepsis until proven otherwise.','Std'),
MD.mc('chemo-h5','b24','Leucovorin (folinic acid) enhances 5-FU (Std)','A student asks why folinic acid (leucovorin) is part of FOLFIRINOX. Which explanation is accurate? <b class=std>Std</b>',[
 ['It strengthens 5-FU\'s effect',1,'Leucovorin stabilizes 5-FU\'s binding to its target enzyme (Std), increasing its anticancer effect.'],
 ['It replaces the folic acid lost from vomiting after each cycle',0,'Folinic acid here is not a vitamin replacement.'],
 ['It prevents oxaliplatin nerve damage',0,'It does not protect nerves.'],
 ['It stops irinotecan diarrhea',0,'Irinotecan diarrhea is managed with antidiarrheals and fluids.']],
 'Know why each regimen component is there.','Std; Ch 51 S67')],
hg:[
MD.hg('chemo-g1','b24','Hold FOLFIRINOX: ANC 900, plt 82k',{who:'Ms. Langford, 63 · pancreatic cancer, cycle 4',med:'FOLFIRINOX cycle 4 (day 1)',data:[['ANC','900/mm³ (2,500 to 8,000)','L'],['Platelets','82,000/mm³ (150,000 to 400,000)','L'],['T','37.0 °C (98.6 °F)'],['Hgb','10.8 g/dL (12 to 16)','L']],note:'Protocol: treat if ANC 1,500 or more and platelets 100,000 or more.'},0,[
 'Her ANC and platelets are below the protocol limits (Std); hold the cycle and report so the oncologist can delay or reduce the dose.',
 'Giving chemotherapy now would deepen neutropenia and thrombocytopenia.',
 'Low counts are a pre-treatment stop point, not something to watch afterward.',
 'The protocol order is valid; her counts don\'t meet it today.'],'Check counts against the protocol before every cycle.','Std'),
MD.hg('chemo-g2','b24','Give gemcitabine with counts within protocol',{who:'Mr. Mallory, 68 · metastatic pancreatic cancer',med:'Gemcitabine IV (day 8)',data:[['ANC','3,200/mm³ (2,500 to 8,000)'],['Platelets','188,000/mm³ (150,000 to 400,000)'],['T','36.8 °C (98.2 °F)'],['Weight','Unchanged']],note:'He reports mild fatigue.'},1,[
 'Counts and temperature meet treatment criteria.',
 'Normal ANC and platelets, no fever and a stable weight support giving the dose; mild fatigue is expected (Std).',
 'No value needs extra follow-up.',
 'The order matches his regimen.'],'Criteria met = treat.','Std; Ch 51 S67'),
MD.hg('chemo-g3','b24','Give and monitor oxaliplatin with cold-triggered tingling that resolves (Std)',{who:'Ms. Northcott, 59 · pancreatic cancer, cycle 3',med:'FOLFIRINOX cycle 3 (includes oxaliplatin)',data:[['ANC','2,800/mm³ (2,500 to 8,000)'],['Platelets','160,000/mm³ (150,000 to 400,000)'],['Neuro','Fingertip tingling with cold drinks for 2 days after each cycle']],note:'She can button her shirt and write normally.'},2,[
 'Brief, cold-triggered tingling without functional loss is not a hold criterion (Std).',
 'Neuropathy can build with each cycle.',
 'Give it, reinforce cold avoidance after the infusion, and recheck fine motor function each cycle; report persistent or function-limiting numbness.',
 'The order is valid.'],'Expected neuropathy without functional loss = give and track function.','Std'),
MD.hg('chemo-g4','b24','Hold irinotecan-containing cycle: 7 watery stools + orthostatic (Std)',{who:'Mr. Ormerod, 66 · pancreatic cancer, cycle 2',med:'FOLFIRINOX cycle 2 (includes irinotecan)',data:[['Stools','7 watery in 24 h','H'],['BP','90/58 mm Hg, dizzy standing','L'],['HR','112/min','H'],['K⁺','3.2 mEq/L (3.5 to 5.0)','L']],note:''},0,[
 'Severe diarrhea with orthostatic hypotension and low potassium shows irinotecan toxicity and dehydration (Std); hold and report for fluids and replacement.',
 'Another irinotecan dose would worsen the diarrhea.',
 'He is already hypovolemic.',
 'The order was appropriate; his condition changed.'],'Severe diarrhea + volume loss = hold.','Std'),
MD.hg('chemo-g5','b24','Clarify chemo dose based on old weight (82 → 68 kg) (Std)',{who:'Ms. Pargeter, 62 · pancreatic cancer',med:'Gemcitabine IV, dose calculated on 82 kg',data:[['Weight today','68 kg (82 kg at cycle 1)','L'],['ANC','2,900/mm³ (2,500 to 8,000)'],['Platelets','170,000/mm³ (150,000 to 400,000)']],note:'Weight loss is common in pancreatic cancer.'},3,[
 'Her counts allow treatment; the dose is the issue.',
 'A dose calculated on 82 kg is too high for her current 68 kg (Std).',
 'Monitoring does not correct an overdose.',
 'Clarify so the dose is recalculated on her current weight and body surface area.'],'Chemo doses follow current weight and BSA.','Std; Ch 51 S67')]}
);
MEDS.filter(c=>c.ch==='51').forEach(c=>XQ.push(...c.basics,...c.hard,...c.hg));
