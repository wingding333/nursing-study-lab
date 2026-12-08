/* ---------- Triage / priority game: charge-nurse rounds (see first · delegate · first action) ----------
   Route #triage. 30 rounds (Ch 50/51/21 × 10). Each round is also pushed to XQ (see/act → mc, del → mx).
   Round: {id,tp,ch,k:'see'|'del'|'act',unit,stem,cl|rows|o,st,src,fx}
   see client: {rm,nm,dx,v:'HR · BP · …',n:'note',sum:'short line (XQ option)',r:rank 1–4,rat} */
const TRI=[
/* ===================== Ch 50 · Liver ===================== */
{id:'tri-01',tp:'b5',ch:'50',k:'see',unit:'6 North · Hepatology',fx:'Melena with a rising HR in a client with varices outranks expected portal-hypertension findings',
stem:`<p>The charge nurse receives 0700 report on four clients with portal hypertension.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'612',nm:'Mr. Brannagh, 61',dx:'Cirrhosis, known esophageal varices',v:'HR 110 (84 at 0300) · BP 102/64 (124/76 at 0300) · RR 20 · SpO₂ 96%',n:'Passed a large black, sticky stool at 0600. Felt dizzy standing to void.',sum:'Black, sticky stool at 0600; HR 84 → 110; dizzy standing',r:1,
  rat:'Melena is digested blood from the upper GI tract. With known varices, a heart rate up 26/min and a falling BP are early signs of hypovolemia. Variceal bleeding is a life-threatening emergency and can present as melena instead of hematemesis.'},
 {rm:'614',nm:'Ms. Okparaeke, 55',dx:'Portal hypertension, internal hemorrhoids',v:'HR 82 · BP 128/78 · RR 16 · SpO₂ 98%',n:'Small streak of bright red blood on the toilet tissue after a hard stool. Hgb 11.8 g/dL (12 to 16 g/dL), unchanged from yesterday.',sum:'Streak of bright red blood on tissue; Hgb 11.8 g/dL, unchanged',r:2,
  rat:'Hemorrhoids are a portal-hypertension finding. A streak on tissue with steady vital signs and an unchanged Hgb is low-volume bleeding: follow up second (stool pattern, softener per order).'},
 {rm:'616',nm:'Mr. Tobiason, 66',dx:'Cirrhosis, splenomegaly',v:'HR 78 · BP 118/70 · RR 16 · SpO₂ 97%',n:'Platelets 86,000/mm³ (150,000 to 400,000/mm³); 88,000/mm³ yesterday. No bleeding or bruising.',sum:'Platelets 86,000/mm³ (88,000 yesterday); no bleeding',r:3,
  rat:'The enlarged spleen destroys platelets, so a low but stable count is expected in portal hypertension. He needs bleeding precautions, not the first visit.'},
 {rm:'618',nm:'Ms. Draycott, 59',dx:'Cirrhosis with ascites',v:'HR 88 · BP 118/72 · RR 18 · SpO₂ 97%',n:'Visible caput medusae. Abdominal girth 104 cm (103 cm yesterday). Breathing comfortably.',sum:'Caput medusae; abdominal girth up 1 cm since yesterday',r:4,
  rat:'Caput medusae (dilated abdominal veins) is an expected sign, and a 1-cm girth change with easy breathing is not urgent. Keep trending girth and weight.'}],
st:'Expected portal-hypertension findings wait; a sign of bleeding plus a changing vital sign does not.',src:'Ch 50 S12–15'},

{id:'tri-02',tp:'b4',ch:'50',k:'see',unit:'6 North · Hepatology',fx:'Loss of asterixis with a falling LOC means progression toward Stage IV, not improvement',
stem:`<p>The charge nurse is rounding on four clients with hepatic encephalopathy (HE).</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'620',nm:'Mr. Feehily, 63',dx:'HE, Stage II yesterday',v:'HR 96 · BP 132/80 · RR 14 · SpO₂ 95%',n:'Yesterday: confused to time, asterixis present. Today: no asterixis; opens eyes only to a sternal rub; does not follow commands.',sum:'Asterixis gone since yesterday; opens eyes only to a sternal rub',r:1,
  rat:'Asterixis disappears in Stage IV, so losing it here is not improvement: he now responds only to pain. He needs airway protection and urgent provider notification.'},
 {rm:'626',nm:'Ms. Pyott, 60',dx:'HE on lactulose',v:'HR 88 · BP 124/76 · RR 16 · SpO₂ 97%',n:'No stool since 1800 yesterday (14 hours). Slower to answer than at 2200.',sum:'No stool for 14 hours; slower to answer than last night',r:2,
  rat:'Constipation raises ammonia and is a listed worsening factor, and slower answers may be early progression. Check her and the lactulose plan right after Room 620.'},
 {rm:'622',nm:'Ms. Arbuckle, 57',dx:'HE, Stage II',v:'HR 84 · BP 120/74 · RR 16 · SpO₂ 98%',n:'Confused to time with asterixis, unchanged for 2 days. Two soft stools on lactulose since midnight.',sum:'Confusion to time and asterixis, unchanged ×2 days; 2 soft stools',r:3,
  rat:'These Stage II findings are unchanged, and lactulose is producing the target soft stools. Stable; reassess after the clients who are changing.'},
 {rm:'624',nm:'Mr. Ruddock, 68',dx:'HE, Stage I',v:'HR 76 · BP 136/82 · RR 16 · SpO₂ 98%',n:'Sleeps during the day, awake at night, irritable with family. Oriented ×4.',sum:'Sleeps by day, irritable with family; oriented ×4',r:4,
  rat:'Sleep reversal and irritability are Stage I findings, and he is oriented. Lowest acuity of the four.'}],
st:'In HE, a finding that disappears while consciousness falls is a red flag.',src:'Ch 50 S20–22'},

{id:'tri-03',tp:'b6',ch:'50',k:'del',unit:'6 North · Procedure room',fx:'Paracentesis tasks by scope: weight/voiding = AP, site check/reinforcing teaching = LPN, IV albumin/evaluating a BP drop = RN',
stem:`<p>Mr. Quarshie, 62, is having a paracentesis for tense ascites. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Weigh him on the bed scale before the procedure",2,"Measuring weight on a stable client is a standard task. The RN uses the before and after weights to judge success."],
 ["Help him void just before the procedure",2,"Assisting with toileting is within AP scope. The slide lists having the client void before the procedure."],
 ["Give the prescribed IV albumin after 4 L is removed",0,"IV albumin to support volume after fluid removal needs RN administration and assessment of the response. The slide says to be ready to give it."],
 ["Decide whether a post-procedure BP of 96/58 mm Hg (128/80 before) must be reported",0,"Interpreting a change from baseline is evaluation, which the RN does not delegate."],
 ["Check the puncture-site dressing for leakage and reinforce it",1,"Collecting data on a stable site and reinforcing a dressing are within LPN scope; the LPN reports leakage to the RN."],
 ["Reinforce why he stays on bed rest after the procedure",1,"LPNs reinforce teaching the RN has already given."]],
st:'Assessing, evaluating, IV blood products and initial teaching stay with the RN; standard tasks on a stable client go to AP.',src:'Ch 50 S39, S41'},

{id:'tri-04',tp:'b1',ch:'50',k:'act',unit:'6 North · Hepatology',fx:'Potassium 5.8 on furosemide + spironolactone: hold the potassium-sparing diuretic and report',
stem:`<p>Mr. Kittredge, 64, has cirrhosis with ascites and takes furosemide 40 mg and spironolactone 100 mg PO daily. Both are due at 0900. Morning labs: potassium 5.8 mEq/L (3.5 to 5.0 mEq/L), sodium 134 mEq/L (136 to 145 mEq/L), creatinine 1.3 mg/dL (0.6 to 1.2 mg/dL). Apical HR 76/min and regular.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Hold the spironolactone and report the potassium",1,"Spironolactone is potassium-sparing. Giving it with a potassium of 5.8 adds to the hyperkalemia, so hold it and report so the provider can adjust the regimen. <b class=std>Std</b> Get an ECG per protocol."],
 ["Give both; furosemide offsets the potassium",0,"Furosemide wastes potassium, but the pair is no longer balanced: his potassium is already 5.8, so adding spironolactone is unsafe."],
 ["Give spironolactone and recheck potassium tomorrow",0,"Waiting a day with a potassium of 5.8 and a rising creatinine risks dysrhythmia."],
 ["Hold the furosemide and give the spironolactone",0,"This reverses the logic: removing the potassium-wasting drug while giving the potassium-sparing one raises potassium further."]],
st:'Match the abnormal lab to the drug that pushes it the same direction, and hold that drug.',src:'Ch 50 S34, S38 (Std)'},

{id:'tri-05',tp:'b10',ch:'50',k:'see',unit:'Transplant ICU step-down',fx:'Day 10 fever, tachycardia, RUQ ache and pale, reduced bile = acute rejection; outranks expected post-op findings',
stem:`<p>The charge nurse on a transplant unit reviews four clients after liver transplant.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'702',nm:'Ms. Ebbesen, 52',dx:'Liver transplant, day 10',v:'T 38.3 °C (100.9 °F) · HR 114 · BP 122/76 · RR 18',n:'T-tube bile changed from dark green to pale yellow; 90 mL in 12 hours (220 mL the prior 12 hours). Says her right side "aches."',sum:'Day 10: T 38.3 °C (100.9 °F), HR 114; bile pale, output halved',r:1,
  rat:'Days 7 to 14 are the acute rejection window. Fever, tachycardia, RUQ pain, less bile and a change in bile color are the slide\'s rejection signs; early diagnosis allows more potent anti-rejection drugs.'},
 {rm:'706',nm:'Ms. Brackenbury, 49',dx:'Liver transplant, day 4',v:'T 37.0 °C (98.6 °F) · HR 84 · BP 130/78 · RR 16',n:'Glucose 196 mg/dL (74 to 106 mg/dL) after IV methylprednisolone. No symptoms.',sum:'Day 4: glucose 196 mg/dL after IV steroid; no symptoms',r:2,
  rat:'<b class=std>Std</b> Corticosteroids raise glucose. It needs treatment per protocol, but she is asymptomatic and the finding has a known cause.'},
 {rm:'704',nm:'Mr. Gundersen, 58',dx:'Liver transplant, day 2',v:'T 37.4 °C (99.3 °F) · HR 92 · BP 126/80 · RR 18',n:'Incisional pain 6/10 with PCA. Splinting when he coughs.',sum:'Day 2: incision pain 6/10 on PCA; T 37.4 °C (99.3 °F)',r:3,
  rat:'Moderate incisional pain on day 2 is expected. Check PCA use and comfort measures after the client with rejection signs.'},
 {rm:'708',nm:'Mr. Corriveau, 61',dx:'Liver transplant, day 13',v:'T 36.9 °C (98.4 °F) · HR 78 · BP 124/74 · RR 16',n:'Total bilirubin 1.4 mg/dL (0.3 to 1.0 mg/dL), down from 2.1 yesterday. Mild itching.',sum:'Day 13: bilirubin 1.4 mg/dL, down from 2.1; mild itching',r:4,
  rat:'He is inside the rejection window, but his bilirubin is falling and he is afebrile, which points to recovery. Lowest priority.'}],
st:'Know the timeline: day 7 to 14 plus fever plus a bile change means rejection.',src:'Ch 50 S83'},

{id:'tri-06',tp:'x50a',ch:'50',k:'del',unit:'5 East · Medical',fx:'Acute hepatitis A inpatient tasks by scope; new bruising/confusion assessment and planning rest = RN',
stem:`<p>Ms. Yamashiro, 34, is admitted with acute hepatitis A and dehydration. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Record the percentage of each meal she eats",2,"Recording intake is a standard AP task; the RN uses it to evaluate nutrition."],
 ["Help her shower, wearing gloves to handle stool-soiled linen",2,"Hygiene with standard precautions is within AP scope; hepatitis A spreads by the fecal-oral route."],
 ["Give her scheduled oral multivitamin",1,"Routine oral medication for a stable client is within LPN scope; supplemental vitamins are often prescribed in hepatitis."],
 ["Reinforce handwashing after toileting with her and her partner",1,"Reinforcing teaching already started by the RN is within LPN scope."],
 ["Assess her new bruising and confusion and decide whether to call the provider",0,"New bleeding and confusion may mean worsening liver function. Assessment and the decision to notify belong to the RN."],
 ["Plan her care so she has long rest periods",0,"Planning care is an RN responsibility; rest is a listed measure to rest the liver."]],
st:'New or changing findings go to the RN, even when the rest of the client\'s care is routine.',src:'Ch 50 S63–64, S72, S80'},

{id:'tri-07',tp:'b11',ch:'50',k:'see',unit:'6 North · Hepatology',fx:'An acute Hgb drop with tachycardia outranks chronic, expected cirrhosis lab abnormalities',
stem:`<p>The charge nurse reviews morning labs for four clients with cirrhosis.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'630',nm:'Mr. Penwardine, 64',dx:'Cirrhosis',v:'HR 104 · BP 108/66 · RR 18 · SpO₂ 97%',n:'Hgb 8.1 g/dL (14 to 18 g/dL), 10.6 g/dL yesterday. Stool guaiac positive.',sum:'Hgb 8.1 g/dL, down from 10.6 in 24 hours; HR 104',r:1,
  rat:'A 2.5 g/dL drop in a day with tachycardia and occult-positive stool means active blood loss. Cirrhosis causes slow gastric mucosal bleeding and prolonged clotting.'},
 {rm:'632',nm:'Ms. Hollinshead, 58',dx:'Cirrhosis, HE history',v:'HR 80 · BP 122/74 · RR 16 · SpO₂ 98%',n:'Ammonia 96 mcg/dL (10 to 80 mcg/dL). Oriented ×4, no asterixis; 3 soft stools since yesterday on lactulose.',sum:'Ammonia 96 mcg/dL; oriented ×4, 3 soft stools on lactulose',r:2,
  rat:'Her ammonia is elevated, but she is oriented without asterixis and lactulose is at goal. Reassess neuro status after the bleeding client.'},
 {rm:'634',nm:'Mr. Ostlund, 66',dx:'Cirrhosis, splenomegaly',v:'HR 76 · BP 126/78 · RR 16 · SpO₂ 97%',n:'Platelets 94,000/mm³ (150,000 to 400,000/mm³); 97,000/mm³ last week. No bleeding.',sum:'Platelets 94,000/mm³ (97,000 last week); no bleeding',r:3,
  rat:'Low platelets are often the first lab sign of cirrhosis and are stable here. Bleeding precautions continue.'},
 {rm:'636',nm:'Ms. Beaulieu, 61',dx:'Cirrhosis',v:'HR 82 · BP 118/70 · RR 16 · SpO₂ 98%',n:'Albumin 2.7 g/dL (3.5 to 5.0 g/dL); 2.8 g/dL last month. 2+ ankle edema.',sum:'Albumin 2.7 g/dL (2.8 last month); 2+ ankle edema',r:4,
  rat:'The failing liver makes less albumin, so low albumin and edema are expected and unchanged. Lowest priority.'}],
st:'A fast trend with a vital-sign change beats a stable abnormal number.',src:'Ch 50 S10, S15–16'},

{id:'tri-08',tp:'b9',ch:'50',k:'see',unit:'Hepatology clinic · phone triage',fx:'Tenofovir bone demineralization: a fall with hip-fracture signs is the priority',
stem:`<p>A clinic nurse is returning calls from four clients taking antivirals for chronic hepatitis B.</p><p>Which client should the nurse call back <b>first</b>?</p>`,
cl:[{rm:'L1',nm:'Mr. Blackwood, 72',dx:'Tenofovir × 2 years; osteopenia',v:'Phone call · lives alone',n:'Slipped on the bathroom floor last night. Right groin pain, can\'t put weight on the leg, and the leg looks shorter.',sum:'Tenofovir: fell last night; groin pain, can\'t bear weight',r:1,
  rat:'Tenofovir causes bone demineralization, so falls lead to fractures. Groin pain, inability to bear weight and a shortened leg suggest a hip fracture that needs emergency care now.'},
 {rm:'L2',nm:'Mr. Kearsley, 55',dx:'Entecavir',v:'Phone call',n:'"I had two beers at a wedding last weekend. Is that a problem?"',sum:'Entecavir: drank two beers at a wedding last weekend',r:2,
  rat:'Entecavir requires avoiding alcohol. He needs teaching today, but nothing suggests harm right now.'},
 {rm:'L3',nm:'Ms. Ferrier, 49',dx:'Tenofovir × 6 months',v:'Lab result',n:'Creatinine 1.1 mg/dL (0.5 to 1.1 mg/dL); 1.0 mg/dL 3 months ago.',sum:'Tenofovir: creatinine 1.1 mg/dL (1.0 three months ago)',r:3,
  rat:'Tenofovir is renally excreted, so kidney function is monitored. This value is at the top of the range and nearly unchanged; keep trending.'},
 {rm:'L4',nm:'Ms. Odunsi, 46',dx:'Tenofovir × 3 weeks',v:'Phone call',n:'Mild nausea the first week, now gone. Asks whether she can take her dose at night.',sum:'Tenofovir: nausea resolved; asks about dosing at night',r:4,
  rat:'A resolved minor effect and a timing question are the lowest priority.'}],
st:'An injury that fits the drug\'s known adverse effect outranks teaching questions.',src:'Ch 50 S76'},

{id:'tri-09',tp:'b4',ch:'50',k:'act',unit:'6 North · Night shift',fx:'Agitated Stage II HE: protect safety without sedation; sedatives worsen HE',
stem:`<p>At 0230, Mr. Harrowgate, 67, who has Stage II hepatic encephalopathy, is pulling at his IV and trying to climb over the side rails. He says, "I have to get to work." Asterixis is present. The cross-cover provider has just prescribed lorazepam 1 mg IV every 6 hours PRN agitation.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Stay with him, lower the bed and calmly reorient him",1,"He is at immediate risk of a fall. Staying with him and making the environment safe protects him without sedation, which can deepen encephalopathy."],
 ["Give the PRN lorazepam to prevent a fall",0,"Sedatives are a listed worsening factor for HE: the failing liver can't clear them. Clarify this order with the provider instead."],
 ["Apply bilateral wrist restraints until morning",0,"<b class=std>Std</b> Restraints are a last resort, need a prescription, and often increase agitation."],
 ["Leave to call the provider for a serum ammonia",0,"Leaving a client who is climbing over the rails risks a fall, and a lab value doesn't change the immediate action."]],
st:'Safety first, and never treat HE agitation with a drug the liver can\'t clear.',src:'Ch 50 S22 (Std)'},

{id:'tri-10',tp:'b7',ch:'50',k:'act',unit:'Interventional radiology recovery',fx:'Post-TIPS: rising INR, falling platelets and access-site bleeding → direct pressure first, then report',
stem:`<p>Ms. Vandersloot, 59, is 4 hours after a TIPS placed through the right internal jugular vein. INR 2.4 (0.8 to 1.1), 1.6 before the procedure; platelets 52,000/mm³ (150,000 to 400,000/mm³), 78,000/mm³ before. Blood is seeping through the neck dressing and a soft swelling is forming beside it. HR 102, BP 112/70 mm Hg, RR 20, SpO₂ 96%. Her voice is normal.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Apply firm manual pressure over the neck site",1,"Active bleeding at the access site with worsening clotting labs needs direct pressure to control it while help is called. Watch her voice and breathing because the swelling is near the airway."],
 ["Call the radiologist to report the new INR",0,"Reporting is needed, but after the bleeding is controlled; the slide lists PT, PTT, INR and platelets as post-TIPS monitoring."],
 ["Reinforce the dressing with more gauze",0,"Adding gauze hides ongoing bleeding and lets the hematoma keep growing."],
 ["Prepare the platelet transfusion if prescribed",0,"Blood products may follow, but they take time. Pressure works now."]],
st:'Stop visible bleeding first; the labs explain it, but they don\'t treat it.',src:'Ch 50 S47–48 (Std)'},

/* ===================== Ch 51 · Biliary & Pancreas ===================== */
{id:'tri-11',tp:'b20',ch:'51',k:'see',unit:'4 South · GI medical',fx:'DIC (oozing from several sites and falling platelets) outranks expected acute pancreatitis pain, enzymes and glucose',
stem:`<p>The charge nurse receives report on four clients with acute pancreatitis.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'410',nm:'Mr. Pasternak, 54',dx:'Necrotizing pancreatitis, day 3',v:'HR 112 · BP 104/62 · RR 22 · SpO₂ 95%',n:'Blood oozing around the IV site and from his gums; new petechiae on both arms. Platelets 64,000/mm³ (150,000 to 400,000/mm³), 210,000/mm³ on admission.',sum:'Oozing at IV site and gums; platelets 210,000 → 64,000/mm³',r:1,
  rat:'DIC is a listed complication of acute pancreatitis. Bleeding from several sites with a steep platelet drop means clotting factors are being consumed; this is life-threatening.'},
 {rm:'414',nm:'Ms. Rendlesham, 52',dx:'Acute pancreatitis, day 2',v:'HR 90 · BP 128/76 · RR 18 · SpO₂ 97%',n:'Glucose 178 mg/dL (74 to 106 mg/dL). Thirsty; alert.',sum:'Glucose 178 mg/dL; thirsty, alert',r:2,
  rat:'Elevated glucose is a listed lab change in pancreatitis. Treat per protocol after the client who is bleeding.'},
 {rm:'412',nm:'Ms. Guthrie, 47',dx:'Acute pancreatitis, day 1',v:'HR 96 · BP 132/80 · RR 18 · SpO₂ 98%',n:'Pain 7/10, eased when curled on her side. Morphine PCA in use.',sum:'Pain 7/10, eased when curled on her side; PCA in use',r:3,
  rat:'Severe pain that eases in the fetal position is expected, and her PCA is in use. Reassess pain after the unstable client.'},
 {rm:'416',nm:'Mr. Delahunt, 60',dx:'Acute pancreatitis, admitted overnight',v:'HR 94 · BP 136/84 · RR 18 · SpO₂ 97%',n:'Amylase 410 U/L (23 to 85 U/L); lipase 980 U/L (0 to 160 U/L).',sum:'Amylase 410 U/L, lipase 980 U/L on admission',r:4,
  rat:'Both enzymes high at diagnosis is expected. They confirm the diagnosis and are trended for recovery.'}],
st:'Labs that confirm the diagnosis are expected; new bleeding from several sites is a complication.',src:'Ch 51 S33, S35'},

{id:'tri-12',tp:'b26',ch:'51',k:'del',unit:'Surgical step-down',fx:'NG tube maintenance tasks by scope: oral care/measuring = AP, irrigating/pH = LPN, no-drainage assessment and replacement decisions = RN',
stem:`<p>Mr. Pettibone, 66, is 1 day after a Whipple procedure with an NG tube to low continuous suction. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Moisten his lips and give oral care",2,"Oral hygiene is a standard AP task and eases dryness from mouth breathing around the tube."],
 ["Measure and record the NG canister output at end of shift",2,"Measuring output is a standard task; the RN interprets the volume."],
 ["Irrigate the NG tube with 30 mL normal saline as prescribed",1,"A prescribed irrigation on a stable client is within LPN scope. The slide says to flush or irrigate and check for return."],
 ["Check the pH of aspirate before the irrigation",1,"Checking placement with pH is data collection within LPN scope; the slide lists pH to confirm gastric placement."],
 ["Assess him when the tube drains nothing for 2 hours and his abdomen distends",0,"A change in condition needs RN assessment and judgment."],
 ["Decide whether 1,500 mL of NG output in 24 hours needs replacement",0,"Output may need replacement; evaluating losses and contacting the provider is an RN decision."]],
st:'Doing a prescribed skill can be delegated; deciding what a finding means cannot.',src:'Ch 51 S70–71'},

{id:'tri-13',tp:'b27',ch:'51',k:'act',unit:'Surgical step-down',fx:'Post-Whipple drain output stops from a kink → free the tubing and keep it dependent first',
stem:`<p>Ms. Delacorte, 63, is 2 days after a Whipple procedure. Her Jackson-Pratt drain had 60 to 80 mL of serosanguineous drainage each shift; in the past 3 hours there has been none. After assistive personnel repositioned her, the tubing is pinned under her hip, and she reports more pressure at the site. Vital signs are unchanged.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Free the tubing and keep the drain below the site",1,"The slide says to check drains for tension or kinking and keep them dependent. Fix the obvious mechanical cause first, then reassess output."],
 ["Notify the surgeon that the drain output stopped",0,"Report if output doesn't resume or if it changes in color. First correct the kink you can see."],
 ["Irrigate the drain with saline to restore flow",0,"<b class=std>Std</b> Irrigating a surgical drain needs a prescription and could stress the anastomosis."],
 ["Raise her to high Fowler's to help drainage",0,"Semi-Fowler's reduces tension on the suture lines, and raising her doesn't relieve a pinned tube."]],
st:'Check the equipment before you call about the equipment.',src:'Ch 51 S70'},

{id:'tri-14',tp:'b22',ch:'51',k:'see',unit:'4 South · GI medical',fx:'Fever and rising WBC after initial improvement = pancreatic infection; falling enzymes = subsiding',
stem:`<p>The charge nurse reviews the latest labs for four clients with acute pancreatitis.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'420',nm:'Mr. Ainsworth-Grey, 51',dx:'Acute pancreatitis, day 5',v:'T 39.1 °C (102.4 °F) · HR 118 · BP 108/64 · RR 22',n:'WBC 19,800/mm³ (5,000 to 10,000/mm³), 12,400/mm³ on day 3. Pain worse again after 2 better days.',sum:'Day 5: T 39.1 °C (102.4 °F); WBC 12,400 → 19,800/mm³',r:1,
  rat:'A new fever with a climbing WBC after improvement suggests pancreatic infection or abscess, which can lead to septic shock.'},
 {rm:'422',nm:'Ms. Ocampo, 49',dx:'Gallstone pancreatitis, day 2',v:'T 37.6 °C (99.7 °F) · HR 92 · BP 126/78 · RR 18',n:'Glucose 186 mg/dL (74 to 106 mg/dL); ALT 180 U/L (4 to 36 U/L).',sum:'Day 2: glucose 186 mg/dL; ALT 180 U/L with gallstones',r:2,
  rat:'High glucose and ALT are expected with a biliary cause. The glucose needs treatment per protocol after the infected client.'},
 {rm:'424',nm:'Mr. Pollard, 58',dx:'Acute pancreatitis, admitted today',v:'T 37.4 °C (99.3 °F) · HR 96 · BP 134/82 · RR 18',n:'Amylase 460 U/L (23 to 85 U/L); lipase 1,120 U/L (0 to 160 U/L).',sum:'Admission: amylase 460 U/L, lipase 1,120 U/L',r:3,
  rat:'Both enzymes high at diagnosis is expected; they are trended to judge recovery.'},
 {rm:'426',nm:'Ms. Tremblay, 44',dx:'Acute pancreatitis, day 4',v:'T 37.0 °C (98.6 °F) · HR 80 · BP 118/72 · RR 16',n:'Amylase 118 U/L (23 to 85 U/L), down from 520; lipase 210 U/L (0 to 160 U/L), down from 1,400.',sum:'Day 4: amylase and lipase both falling, still above range',r:4,
  rat:'Both enzymes falling toward range means symptoms are subsiding, even though the values are not yet normal.'}],
st:'Read the trend: improvement then a new fever means a complication.',src:'Ch 51 S33, S35, S38'},

{id:'tri-15',tp:'b17',ch:'51',k:'del',unit:'Same-day surgery',fx:'Lap chole post-op tasks by scope: ambulation/I&O = AP, oral analgesic/reinforcing splinting = LPN, new fever with worsening pain and initial discharge teaching = RN',
stem:`<p>Mr. Ostergaard, 49, is 3 hours after a laparoscopic cholecystectomy and is staying overnight. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Walk with him in the hallway",2,"Ambulation helps move the CO₂ that causes referred shoulder pain; walking a stable client is within AP scope."],
 ["Record his oral intake and urine output",2,"Measuring and recording intake and output are standard AP tasks."],
 ["Give the prescribed oral oxycodone for pain of 5/10",1,"An oral analgesic for a stable client is within LPN scope."],
 ["Reinforce splinting his abdomen with a pillow when he coughs",1,"Reinforcing taught technique is within LPN scope; the slide pairs coughing and deep breathing with a splinted incision."],
 ["Assess new, worsening pain with a temperature of 38.4 °C (101.1 °F)",0,"Worsening pain with fever after surgery may be a complication and needs RN assessment."],
 ["Give the initial teaching on what to report after discharge",0,"Initial teaching is an RN responsibility."]],
st:'Expected recovery tasks can be shared; a new fever or worsening pain goes to the RN.',src:'Ch 51 S21–23'},

{id:'tri-16',tp:'b24',ch:'51',k:'see',unit:'Oncology',fx:'Melena with tachycardia (GI bleeding) outranks expected pancreatic cancer findings',
stem:`<p>The charge nurse on an oncology unit receives report on four clients with pancreatic cancer.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'512',nm:'Mr. Thorvaldsen, 69',dx:'Pancreatic adenocarcinoma',v:'HR 116 · BP 98/58 · RR 20 · SpO₂ 96%',n:'Two black, tarry stools since 0400. Lightheaded when sitting up.',sum:'Two black, tarry stools since 0400; HR 116, lightheaded',r:1,
  rat:'GI bleeding is a listed sign of pancreatic cancer as the tumor invades nearby GI organs. Tarry stools with tachycardia and orthostatic symptoms mean hypovolemia.'},
 {rm:'514',nm:'Mr. Abelard, 71',dx:'Pancreatic cancer, new diagnosis',v:'HR 84 · BP 132/80 · RR 16 · SpO₂ 98%',n:'Glucose 212 mg/dL (74 to 106 mg/dL). No history of diabetes. Alert.',sum:'Glucose 212 mg/dL; no diabetes history; alert',r:2,
  rat:'New-onset diabetes is a listed finding. It needs treatment and teaching, but he is stable.'},
 {rm:'516',nm:'Ms. Whitlow, 66',dx:'Pancreatic head tumor',v:'HR 80 · BP 124/76 · RR 16 · SpO₂ 98%',n:'Jaundice, clay-colored stools and dark urine since diagnosis. Itching.',sum:'Jaundice, clay stools and dark urine since diagnosis',r:3,
  rat:'Obstructive findings are expected with a head-of-pancreas tumor and have not changed. Treat the itching.'},
 {rm:'518',nm:'Ms. Pennington, 64',dx:'Metastatic pancreatic cancer',v:'HR 78 · BP 118/70 · RR 16 · SpO₂ 97%',n:'Dull ache radiating to her back, 5/10, relieved by her scheduled opioid.',sum:'Dull back pain 5/10, relieved by scheduled opioid',r:4,
  rat:'Dull pain radiating to the back is expected and controlled.'}],
st:'Expected tumor effects wait; new bleeding with a vital-sign change does not.',src:'Ch 51 S62'},

{id:'tri-17',tp:'b16',ch:'51',k:'act',unit:'4 South · GI medical',fx:'Low biliary drain output with correct bag position and no kinks → flush per prescription, then report if not resolved',
stem:`<p>Mr. Galvan-Reid, 70, has a percutaneous transhepatic biliary drain. Output was 280 mL/day; it has been 45 mL in the past 12 hours. The bag hangs below the insertion site, the tubing is straight without kinks, and the dressing is dry. A prescription reads: "Flush drain with 10 mL sterile normal saline every shift and PRN for decreased output."</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Flush the drain with 10 mL sterile saline as prescribed",1,"Reduced bile drainage means the drain is not working. Position and kinks are already ruled out, so the prescribed flush is next; report if output doesn't resume."],
 ["Raise the bag to the level of the insertion site",0,"The bag must stay lower than the insertion site to drain by gravity."],
 ["Clamp the drain and recheck output in 4 hours",0,"Clamping stops drainage; capping is only for long-term drains when the provider orders it."],
 ["Document the low output as expected healing",0,"A drop in drainage means the drain is not working, not that the client is healing."]],
st:'Rule out position and kinks, then use the prescription you already have.',src:'Ch 51 S20'},

{id:'tri-18',tp:'b23',ch:'51',k:'del',unit:'4 South · GI medical',fx:'PERT care tasks by scope: stool counts/weights = AP, giving with meals/reinforcing no-crush = LPN, evaluating effectiveness and new insulin teaching = RN',
stem:`<p>Ms. Hesselgrave, 58, has chronic pancreatitis and takes pancrelipase delayed-release capsules. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Count and describe each stool on the flow sheet",2,"Recording stool number and consistency is a standard task, and it is the data the slide uses to judge PERT."],
 ["Weigh her each morning before breakfast",2,"Daily weight is a standard AP task."],
 ["Give the pancrelipase with her lunch tray",1,"Giving a scheduled oral medication with meals is within LPN scope."],
 ["Reinforce that the capsules are swallowed whole, not chewed",1,"Reinforcing teaching is within LPN scope; delayed-release forms must not be chewed or crushed."],
 ["Decide from 3 days of stool data whether the dose is working",0,"Evaluating effectiveness (fewer, less fatty stools) is an RN judgment."],
 ["Teach her and her husband to give her new insulin",0,"Initial teaching is an RN responsibility; chronic pancreatitis can destroy endocrine function and cause diabetes."]],
st:'Collecting the data can be delegated; deciding what the data mean cannot.',src:'Ch 51 S46, S49, S55'},

{id:'tri-19',tp:'b21',ch:'51',k:'see',unit:'GI clinic · same-day visits',fx:'Endocrine insufficiency: new 3 P\'s with glucose 318 and lethargy outranks expected exocrine findings',
stem:`<p>A clinic nurse is triaging four clients with chronic pancreatitis who arrived for same-day visits.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'C1',nm:'Mr. Szekely, 57',dx:'Chronic calcifying pancreatitis',v:'HR 108 · BP 104/66 · RR 20 · lethargic',n:'Urinating "all the time" and always thirsty and hungry for a week. Fingerstick glucose 318 mg/dL (74 to 106 mg/dL). Dry mucous membranes.',sum:'Polyuria, thirst and hunger; glucose 318 mg/dL; lethargic',r:1,
  rat:'Destroyed islet cells cause diabetes: polyuria, polydipsia and polyphagia. A glucose of 318 with lethargy, tachycardia and dry mucosa means dehydration that needs treatment now.'},
 {rm:'C2',nm:'Ms. Quennell, 51',dx:'Chronic pancreatitis on PERT',v:'HR 82 · BP 122/76 · RR 16',n:'Still has 3 pale, bulky, foul-smelling stools a day; was 6 a day before PERT.',sum:'3 pale, bulky stools a day, down from 6 on PERT',r:2,
  rat:'Steatorrhea is the exocrine finding, and fewer stools show partial PERT response. She needs a dose review, not the first visit.'},
 {rm:'C3',nm:'Mr. Eskildsen, 62',dx:'Chronic pancreatitis',v:'HR 78 · BP 128/80 · RR 16',n:'Lost 1 kg this month. Eating small meals.',sum:'Lost 1 kg this month; eating small meals',r:3,
  rat:'Gradual weight loss from malabsorption is expected; monitor and involve the dietitian.'},
 {rm:'C4',nm:'Ms. Falstead, 59',dx:'Chronic pancreatitis',v:'HR 80 · BP 120/74 · RR 16',n:'Usual burning epigastric pain, 4/10, same as her last three visits.',sum:'Usual burning epigastric pain 4/10, unchanged',r:4,
  rat:'Continuous burning pain is a known feature and is at her baseline.'}],
st:'Exocrine loss is chronic and expected; new endocrine loss with dehydration is acute.',src:'Ch 51 S44, S48–50'},

{id:'tri-20',tp:'b20',ch:'51',k:'act',unit:'4 South · GI medical',fx:'Vomiting and returning pain on first clear liquids after pancreatitis → stop oral intake and notify',
stem:`<p>Mr. Hollister, 50, is on day 4 of acute pancreatitis. His NPO status was lifted and he started clear liquids at 0800. At 1000 he is nauseated, has vomited 200 mL, and his epigastric pain is back to 7/10 (2/10 this morning). HR 98, T 37.2 °C (99.0 °F).</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Stop oral intake and notify the provider",1,"The slide says to notify the provider immediately if nausea, vomiting or diarrhea occurs when oral intake resumes. Returning pain means the pancreas isn't ready."],
 ["Give the PRN antiemetic and continue clears",0,"An antiemetic hides the signal the slide says to report, and clears keep stimulating the pancreas."],
 ["Advance to a soft, low-fat bland diet",0,"Advancing the diet when he can't tolerate clear liquids increases enzyme release."],
 ["Encourage small sips to prevent dehydration",0,"Continued intake stimulates the pancreas; IV fluids prevent dehydration."]],
st:'When refeeding brings symptoms back, stop and report.',src:'Ch 51 S37, S39'},

/* ===================== Ch 21 · Skin & Burns ===================== */
{id:'tri-21',tp:'b32',ch:'21',k:'see',unit:'Emergency department · fire',fx:'Hoarseness that worsens to stridor = airway narrowing; outranks soot with a clear voice',
stem:`<p>Four adults from an apartment fire arrive in the emergency department.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'ED 3',nm:'Mr. Szalai, 44',dx:'Enclosed-space fire, facial burns',v:'RR 26 · SpO₂ 96% on non-rebreather · HR 118',n:'Voice hoarser than 30 minutes ago; now a high-pitched sound on inspiration.',sum:'Hoarseness worse in 30 minutes; new inspiratory stridor',r:1,
  rat:'Hoarseness progressing to stridor means airway edema is narrowing the airway. The slide warns that waiting may make intubation impossible.'},
 {rm:'ED 4',nm:'Ms. Arkell, 36',dx:'Smoke exposure',v:'RR 18 · SpO₂ 98% · HR 96',n:'Soot in sputum and nares. Voice clear; speaking full sentences.',sum:'Soot in sputum and nares; voice clear, SpO₂ 98%',r:2,
  rat:'Soot shows exposure and risk of inhalation injury, so she needs frequent reassessment. Her airway isn\'t narrowing yet.'},
 {rm:'ED 5',nm:'Mr. Ellington, 29',dx:'Partial-thickness burns, both hands',v:'RR 20 · SpO₂ 99% · HR 110',n:'Pain 9/10. No facial burns or soot.',sum:'Hand burns, pain 9/10; no soot or facial burns',r:3,
  rat:'Severe pain is a priority after airway and breathing are secured.'},
 {rm:'ED 6',nm:'Ms. Nowicki, 58',dx:'Smoke exposure; smokes 1 pack/day',v:'RR 16 · SpO₂ 98% · HR 84',n:'COHb 9% (under 5% nonsmoker; up to about 10% in smokers). Mild headache.',sum:'COHb 9% in a smoker; mild headache',r:4,
  rat:'<b class=std>Std</b> A COHb of 9% is close to a heavy smoker\'s baseline and below the 11% to 20% mild-poisoning range. She stays on oxygen with monitoring.'}],
st:'A voice that is changing means an airway that is closing.',src:'Ch 21 S132, S135–136, S145'},

{id:'tri-22',tp:'b29',ch:'21',k:'del',unit:'Long-term care unit',fx:'Pressure-injury prevention tasks by scope: turning/heels/perineal care = AP, barrier cream + skin check = LPN, Braden reassessment and RDN referral = RN',
stem:`<p>Mrs. Rushbrooke, 86, has a Braden score of 10 and urinary incontinence. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Reposition her every 2 hours using a 30° side tilt",2,"Turning on a schedule is a standard AP task; the 30° tilt keeps pressure off the trochanter and sacrum."],
 ["Float her heels with a pillow under her calves",2,"Positioning devices are within AP scope."],
 ["Clean her after incontinence and pat the skin dry",2,"Perineal care is an AP task. The slide says to pat dry, not rub."],
 ["Apply the prescribed barrier cream and check the sacrum for non-blanchable redness",1,"A topical treatment and data collection on stable skin are within LPN scope; the LPN reports any change."],
 ["Complete the Braden reassessment and update the plan",0,"Risk assessment and care planning are RN responsibilities."],
 ["Decide that she needs a registered dietitian referral",0,"Deciding on referrals is part of RN planning; nutrition is a listed prevention measure."]],
st:'AP: routine prevention. LPN: prescribed treatment and data collection. RN: assessment and planning.',src:'Ch 21 S9–12'},

{id:'tri-23',tp:'b38',ch:'21',k:'act',unit:'Burn ICU · emergent phase',fx:'Urine output below goal with tachycardia in the first 8 hours → increase fluids per titration protocol',
stem:`<p>Mr. Brockway, 80 kg, is 4 hours after a 40% TBSA burn. Lactated Ringer's is running at the Parkland rate with a protocol to titrate to urine output. Urine output was 22 mL and then 18 mL in the past 2 hours and is dark amber. HR 128, BP 96/60 mm Hg.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Increase the LR rate per the titration protocol",1,"Parkland is a starting estimate. Low urine output with tachycardia and low-normal BP means capillary leak is outpacing fluid replacement; titrate per protocol and report. <b class=std>Std</b> Common goal is 0.5 mL/kg/hr (40 mL/hr for 80 kg)."],
 ["Give furosemide to raise urine output",0,"A diuretic deepens hypovolemia; the problem is not enough volume in the vessels."],
 ["Irrigate the catheter to check patency first",0,"Low output that trends down with tachycardia fits hypovolemia; don't delay fluid for a catheter check."],
 ["Recalculate the remaining 16-hour volume",0,"Rate changes follow urine output now; recalculating the total doesn't treat the deficit."]],
st:'Urine output is the scoreboard for burn fluids: low output means more fluid, not a diuretic.',src:'Ch 21 S118–119, S146–147 (Std)'},

{id:'tri-24',tp:'b45',ch:'21',k:'see',unit:'Burn ICU',fx:'Hyperkalemia with ECG changes outranks expected fluid-shift labs in a >50% TBSA burn',
stem:`<p>The charge nurse in a burn ICU reviews four clients with burns over 50% TBSA.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'B1',nm:'Mr. Falstaff, 47',dx:'62% TBSA, hour 14',v:'HR 52 · BP 104/64 · irregular rhythm on monitor',n:'Potassium 6.6 mEq/L (3.5 to 5.0 mEq/L). Peaked T waves on the monitor.',sum:'Hour 14: potassium 6.6 mEq/L with peaked T waves',r:1,
  rat:'Potassium rises early from cell injury, but 6.6 with peaked T waves and a new irregular rhythm means dysrhythmia risk now. <b class=std>Std</b> Notify and prepare to treat.'},
 {rm:'B2',nm:'Ms. Pirelli, 51',dx:'55% TBSA, hour 8',v:'HR 120 · BP 108/68 · urine 42 mL/hr',n:'Hematocrit 55% (37% to 47%).',sum:'Hour 8: hematocrit 55%; urine 42 mL/hr',r:2,
  rat:'Hemoconcentration from capillary leak is expected in the emergent phase, and her urine output shows adequate resuscitation.'},
 {rm:'B3',nm:'Mr. Grimsby, 44',dx:'58% TBSA, day 3',v:'HR 104 · BP 122/76 · urine 160 mL/hr',n:'Sodium 132 mEq/L (136 to 145 mEq/L). Edema decreasing.',sum:'Day 3: sodium 132 mEq/L with diuresis',r:3,
  rat:'At 48 to 72 hours fluid remobilizes, causing diuresis and hyponatremia. Expected; trend sodium.'},
 {rm:'B4',nm:'Ms. Hjelmstad, 39',dx:'52% TBSA, hour 20',v:'HR 116 · BP 112/70 · urine 38 mL/hr',n:'3+ edema of both arms and legs.',sum:'Hour 20: 3+ edema of arms and legs',r:4,
  rat:'Generalized edema is expected from the capillary leak during the first 24 hours.'}],
st:'An expected lab trend becomes the priority when it reaches the heart.',src:'Ch 21 S118, S158–160 (Std)'},

{id:'tri-25',tp:'b36',ch:'21',k:'del',unit:'Med-surg · discharge planning',fx:'Chronic wound tasks by scope: positioning/meal % = AP, routine dressing and premedication = LPN, wound-bed assessment and caregiver return demonstration = RN',
stem:`<p>Mr. Pendleford, 74, has a chronic venous leg ulcer and goes home in 2 days; his daughter will do the dressings. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Reposition him and keep the leg elevated per the plan",2,"Positioning per an established plan is a standard AP task."],
 ["Record how much of each meal he eats",2,"Intake records support the nutrition plan and are within AP scope."],
 ["Do the scheduled saline cleanse and foam dressing change",1,"A routine dressing change on a stable chronic wound is within LPN scope."],
 ["Give the prescribed oral analgesic before the dressing change",1,"A scheduled oral medication is within LPN scope; pain is managed before wound care."],
 ["Assess the wound bed for biofilm or new undermining and revise the plan",0,"Ongoing comprehensive wound assessment and revising the plan are RN responsibilities."],
 ["Evaluate his daughter's return demonstration of the dressing change",0,"The slide requires the caregiver to demonstrate the procedure before discharge; evaluating learning is an RN task."]],
st:'Doing the dressing can be delegated; judging the wound and the teaching cannot.',src:'Ch 21 S25, S30–33, S44, S51'},

{id:'tri-26',tp:'b46',ch:'21',k:'see',unit:'Dermatology clinic',fx:'A changing, multicolored, bleeding lesion = possible melanoma; see first',
stem:`<p>A dermatology clinic nurse is deciding the order in which to room four walk-in clients.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'D1',nm:'Mr. Castleford, 62',dx:'Lesion on upper back',v:'Outdoor worker',n:'Irregular border with red, white and blue areas. Itched and bled this week; larger than in June.',sum:'Back lesion: red, white and blue; bled this week; growing',r:1,
  rat:'Variegated red, white and blue color with a sudden change in size, itching and bleeding on the upper back matches the slide\'s melanoma description. Melanoma spreads early through lymphatics.'},
 {rm:'D2',nm:'Ms. Lundgren, 39',dx:'Rash after hiking',v:'Afebrile',n:'Linear streaks of vesicles on both legs; intense itching.',sum:'Linear streaks of itchy vesicles after hiking',r:2,
  rat:'Linear vesicles fit poison ivy contact dermatitis. She is uncomfortable, but this is not dangerous.'},
 {rm:'D3',nm:'Mr. Okoye, 55',dx:'Psoriasis',v:'Afebrile',n:'Silvery-scaled plaques on both elbows, flaring with work stress.',sum:'Silvery plaques on elbows, flaring with stress',r:3,
  rat:'A stress-related plaque psoriasis flare is a chronic, non-urgent condition.'},
 {rm:'D4',nm:'Ms. Barnaby, 48',dx:'Mole check',v:'Routine visit',n:'Round, evenly brown 4-mm mole on her forearm, unchanged for 10 years.',sum:'Round, evenly brown 4-mm mole, unchanged 10 years',r:4,
  rat:'Symmetric, single-color, small and unchanged: none of the ABCDE warning signs.'}],
st:'Change over time (the E in ABCDE) plus bleeding moves a lesion to the front.',src:'Ch 21 S161–170'},

{id:'tri-27',tp:'b42',ch:'21',k:'see',unit:'Urgent care · burns',fx:'A painless, white, leathery burn is full thickness; lack of pain can mislead triage',
stem:`<p>An urgent care nurse is triaging four clients with burns.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'U1',nm:'Mr. Trelawney, 40',dx:'Palm and fingers burned on a hot muffler',v:'HR 88 · calm',n:'Skin white, dry and leathery. "It doesn\'t really hurt."',sum:'Palm: white, dry, leathery; "it doesn\'t really hurt"',r:1,
  rat:'No pain with a hard, inelastic, white surface means full thickness: nerve endings are destroyed and grafting is needed. Hands are a critical area. <b class=std>Std</b> Refer to a burn center.'},
 {rm:'U2',nm:'Ms. Coyle, 52',dx:'Grease burn, back of hand, 2 days ago',v:'HR 82',n:'Few blisters, less moist and less painful than yesterday; soft, dry eschar forming.',sum:'Hand: few blisters, less pain, soft dry eschar forming',r:2,
  rat:'Less moisture, rare blisters, less pain and soft dry eschar describe a deep partial-thickness burn, which may need grafting. Less pain here means deeper, not better.'},
 {rm:'U3',nm:'Ms. Wickham, 27',dx:'Scald, forearm, 1 hour ago',v:'HR 104 · crying',n:'Moist, red, blanching, blistered; pain 9/10.',sum:'Forearm: moist, red, blistered; pain 9/10',r:3,
  rat:'Superficial partial thickness is very painful but heals in about 2 weeks. Treat her pain after the deeper burns are triaged.'},
 {rm:'U4',nm:'Mr. Belcourt, 33',dx:'Sunburn',v:'HR 76',n:'Shoulders dry, pink and painful; no blisters.',sum:'Shoulders: dry, pink, painful; no blisters',r:4,
  rat:'Superficial (first-degree) burn: dry, red, painful, no blisters. Lowest priority.'}],
st:'In burns, pain points to shallow injury; no pain points to deep injury.',src:'Ch 21 S104–117'},

{id:'tri-28',tp:'b31',ch:'21',k:'see',unit:'Wound care rounds',fx:'Granulation color change + greenish-blue fruity exudate = infection; odor before cleansing is not yet a sign',
stem:`<p>The wound care nurse is rounding on four clients with healing wounds.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'W1',nm:'Ms. Satterlee, 58',dx:'Open abdominal wound, POD 9',v:'T 38.2 °C (100.8 °F) · HR 102',n:'Granulation tissue now pale and friable, bleeds easily. Greenish-blue drainage staining the dressing with a fruity odor.',sum:'Granulation pale, friable; greenish-blue fruity drainage; T 38.2 °C (100.8 °F)',r:1,
  rat:'Changes in granulation color and texture and in exudate color and odor are the slide\'s infection signs. Greenish-blue pus with a fruity odor suggests Pseudomonas.'},
 {rm:'W2',nm:'Mr. Gallagher, 67',dx:'Stage 3 pressure injury',v:'T 36.9 °C (98.4 °F)',n:'Odor noticed as the old dressing came off, before cleansing. Bed beefy red; scant serous drainage.',sum:'Odor on dressing removal, before cleansing; bed beefy red',r:2,
  rat:'The slide teaches that odor on dressing removal is common: clean the wound and reassess before deciding it is infected. His wound bed looks healthy.'},
 {rm:'W3',nm:'Ms. Tibbetts, 34',dx:'Sutured laceration, day 1',v:'T 37.0 °C (98.6 °F)',n:'Scant serosanguineous drainage on the gauze.',sum:'Day 1: scant serosanguineous drainage',r:3,
  rat:'Serosanguineous drainage is normal for the first 48 hours after injury.'},
 {rm:'W4',nm:'Mr. Wexler, 72',dx:'Healing by second intention',v:'T 36.8 °C (98.2 °F)',n:'Beefy red, moist granulation; wound 0.5 cm smaller than last week.',sum:'Beefy red granulation; 0.5 cm smaller than last week',r:4,
  rat:'Beefy red, moist granulation and shrinking size show healing.'}],
st:'Report change in the wound bed itself; reassess smells only after cleansing.',src:'Ch 21 S27–28, S44, S187–188'},

{id:'tri-29',tp:'b33',ch:'21',k:'act',unit:'Emergency department · burns',fx:'Emergent-phase order: airway clear with no inhalation cues → circulation (IV fluids) before temperature, pain and emotional support',
stem:`<p>Ms. Ballantyne, 31, arrives 40 minutes after a 25% TBSA partial- and full-thickness burn from an outdoor campfire. She speaks in full sentences, with no soot or hoarseness; SpO₂ 98% on room air, RR 22. HR 124, BP 100/62 mm Hg. She is shivering, T 36.2 °C (97.2 °F), pain 9/10, and crying for her husband. One IV attempt failed.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Get large-bore IV access and start fluids",1,"Her airway is clear (outdoors, no inhalation cues), so circulation is next. Tachycardia with a low-normal BP shows early burn shock from capillary leak."],
 ["Cover her with warm blankets to stop the shivering",0,"Maintaining body temperature is the third emergent priority, after airway and circulation."],
 ["Give IV morphine for her pain of 9/10",0,"Comfort is the fourth priority, and she has no working IV yet."],
 ["Bring her husband to the bedside to calm her",0,"Emotional support is the fifth priority."]],
st:'Walk the list in order: airway, circulation, temperature, comfort, emotional support.',src:'Ch 21 S144, S147'},

{id:'tri-30',tp:'b40',ch:'21',k:'see',unit:'Urgent care · rashes',fx:'Drug-triggered blistering with mucosal sores and fever = SJS; see first among blistery rashes',
stem:`<p>An urgent care nurse is triaging four clients with blistering rashes.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'R1',nm:'Mr. Vukovich, 41',dx:'Started phenytoin 3 weeks ago',v:'T 38.6 °C (101.5 °F) · HR 112',n:'Painful, dusky target spots on his trunk that are starting to blister; sores inside his mouth.',sum:'Phenytoin × 3 weeks: dusky blistering trunk spots, mouth sores, fever',r:1,
  rat:'Anticonvulsants are listed SJS/TEN triggers. Drug-triggered blistering with mucosal sores and fever is life-threatening; the drug must be stopped.'},
 {rm:'R2',nm:'Ms. Delaney, 72',dx:'Herpes zoster, day 3 of valacyclovir',v:'T 37.1 °C (98.8 °F)',n:'Band of vesicles on the left chest; pain 6/10.',sum:'Zoster band on left chest, day 3 of valacyclovir; pain 6/10',r:2,
  rat:'Zoster pain in an older adult needs attention, but she is already on an antiviral and the rash is one-sided and contained.'},
 {rm:'R3',nm:'Ms. Herrera, 33',dx:'Rash after hiking',v:'T 36.9 °C (98.4 °F)',n:'Linear streaks of vesicles on both shins; intense itching.',sum:'Linear streaks of itchy vesicles on both shins',r:3,
  rat:'Linear vesicle streaks fit poison ivy. Uncomfortable but not dangerous.'},
 {rm:'R4',nm:'Mr. Quarrendon, 25',dx:'Recurrent lip lesion',v:'T 37.0 °C (98.6 °F)',n:'Grouped vesicles on a red base on the lower lip, same spot as last spring.',sum:'Grouped vesicles on lower lip, same spot as last spring',r:4,
  rat:'Recurrent herpes simplex in the same place; lowest priority.'}],
st:'A new drug plus blisters plus mucous membranes means stop the drug and act now.',src:'Ch 21 S81–83, S171–174'}
];

/* ---- push to XQ (renderQ formats) so check.js validates and dedups ---- */
TRI.forEach(r=>{const b={id:r.id,tp:r.tp,stem:r.stem,st:r.st,src:r.src,fx:r.fx};
  if(r.k==='see')XQ.push(Object.assign(b,{stem:r.stem.replace(/<p>(Which client[^<]*|Which [^<]*first[^<]*)<\/p>$/,'')+'<ul>'+r.cl.map(c=>`<li><b>Room ${c.rm} · ${c.nm}</b> (${c.dx}): ${c.v}. ${c.n}</li>`).join('')+'</ul>'+(r.stem.match(/<p>[^<]*(<b>[^<]*<\/b>[^<]*)?<\/p>$/)||[''])[0],fmt:'mc',o:r.cl.map(c=>[`Room ${c.rm} · ${c.nm}: ${c.sum}`,c.r===1?1:0,c.rat])}));
  else if(r.k==='act')XQ.push(Object.assign(b,{fmt:'mc',o:r.o}));
  else XQ.push(Object.assign(b,{fmt:'mx',cols:['RN','LPN','AP'],rowHead:'Task',rows:r.rows}))});

/* ---------- game engine ---------- */
const TRI_K={see:['See first','#DC2626','Tap clients in the order you would see them (1 = first).'],del:['Delegate','#7C3AED','Assign each task to the RN, LPN or AP.'],act:['First action','#0891B2','Choose the action to take first.']};
const TRI_SEC=60;let TG=null;
function triPool(){return TRI.filter(r=>filter==='all'||r.ch===filter)}
VIEWS.triage=()=>{if(TG&&TG.live)return triBoardHTML();const p=triPool(),best=store.get('tribest',0);
  const cnt=k=>p.filter(r=>r.k===k).length;
  return `<div class=tri-intro><div class=tri-hero><span class=tri-eye>Charge nurse · shift board</span><h2>Triage &amp; priority</h2>
   <p>${p.length} rounds${filter!=='all'?' · '+esc(CH[filter].name):' · all chapters'}. Each round has a ${TRI_SEC}-second clock you can pause. Rationale for every client after you lock in.</p>
   <div class=tri-kinds>${Object.keys(TRI_K).map(k=>`<span style="--k:${TRI_K[k][1]}"><b>${cnt(k)}</b>${TRI_K[k][0]}</span>`).join('')}</div>
   <div class=tri-cta><button class="btn primary big" id=tristart onclick="triStart()">▶ Start shift</button><span class=tri-best>Best score: <b>${best}</b></span></div></div></div>`};
function triStart(ids){const pool=ids?TRI.filter(r=>ids.includes(r.id)):shuffle(triPool());if(!pool.length)return;
  TG={live:true,replay:!!ids,q:pool,i:0,score:0,streak:0,bestStreak:0,res:[],t:TRI_SEC,paused:false,done:false,sel:null};
  if(location.hash!=='#triage')location.hash='triage';else route()}
VIEWS.triage.after=()=>{if(TG&&TG.live)triRound()};
function triBoardHTML(){return `<div class=tri-board id=trib><div class=tri-bar>
  <div class=tri-unit><small>Shift board</small><b id=triunit></b></div>
  <div class=tri-stat><small>Score</small><b id=triscore>0</b></div><div class=tri-stat><small>Streak</small><b id=tristreak>0</b></div>
  <div class=tri-clock><svg viewBox="0 0 44 44"><circle cx=22 cy=22 r=19 class=trk /><circle cx=22 cy=22 r=19 class=val id=triring /></svg><b id=tritime>${TRI_SEC}</b></div>
  <button class="btn tri-pause" id=tripause onclick="triPause()" aria-label="Pause timer">❚❚</button></div>
  <div class=tri-dots id=tridots></div><div id=trihost></div></div>`}
function triDots(){$('#tridots').innerHTML=TG.q.map((r,i)=>{const x=TG.res[i];return `<i class="${x?(x.hit?'hit':'miss'):''}${i===TG.i&&!TG.done?' cur':''}" style="--c:var(--c${r.ch})" title="Round ${i+1}"></i>`}).join('')}
function triHud(){$('#triscore').textContent=TG.score;$('#tristreak').textContent=TG.streak?('🔥 '+TG.streak):'0'}
function triRound(){const r=TG.q[TG.i];TG.t=TRI_SEC;TG.done=false;TG.paused=false;TG.sel=r.k==='see'?[]:r.k==='del'?{}:null;
  const ord=n=>shuffle([...Array(n).keys()]);if(r.k==='act')r.oo=ord(r.o.length);
  $('#triunit').textContent=`Round ${TG.i+1}/${TG.q.length} · ${r.unit}`;triDots();triHud();
  const K=TRI_K[r.k],t=TOPIC(r.tp);
  let body='';
  if(r.k==='see')body=`<div class=tri-pts>${ord(r.cl.length).map(j=>[r.cl[j],j]).map(([c,j])=>`<button class=tri-pt data-j=${j} onclick="triPick(${j})"><span class=tri-ord></span>
    <span class=tri-rm>${esc(c.rm)}</span><b>${esc(c.nm)}</b><small>${esc(c.dx)}</small>
    <span class=tri-vs>${c.v.split(' · ').map(x=>`<em>${esc(x)}</em>`).join('')}</span><span class=tri-note>${esc(c.n)}</span></button>`).join('')}</div>`;
  if(r.k==='del')body=`<div class=tri-del>${ord(r.rows.length).map(j=>[r.rows[j],j]).map(([w,j])=>`<div class=tri-row data-j=${j}><span>${esc(w[0])}</span><div class=tri-seg role=group aria-label="Assign task">${['RN','LPN','AP'].map((c,ci)=>`<button data-c=${ci} onclick="triAssign(${j},${ci})">${c}</button>`).join('')}</div></div>`).join('')}</div>`;
  if(r.k==='act')body=`<div class=tri-acts>${r.oo.map((oi,j)=>`<button class=tri-act data-i=${oi} onclick="triAct(${oi})"><span class=tri-let>${String.fromCharCode(65+j)}</span><span>${esc(r.o[oi][0])}</span></button>`).join('')}</div>`;
  $('#trihost').innerHTML=`<div class="tri-card" style="--k:${K[1]}"><div class=tri-head><span class=tri-kind>${K[0]}</span><span class="pill ${t?CH[t.ch].cls:''}">${t?('Ch '+t.ch+' · '+label(t)):''}</span></div>
   <div class=tri-stem>${r.stem}</div><p class=tri-how>${K[2]}</p>${body}
   <div class=tri-foot><button class=btn onclick="triClear()">Clear</button><button class="btn primary" id=trilock onclick="triLock()" disabled>Lock in</button></div><div id=trires></div></div>`;
  clearInterval(TG.tm);TG.tm=setInterval(triTick,250);TG.last=Date.now();triClock()}
TRI.forEach(r=>{if(r.k==='act')r.oo=r.o.map((x,i)=>i)});
function triTick(){if(!$('#trib')||!TG){clearInterval(TG&&TG.tm);return}const now=Date.now(),dt=(now-TG.last)/1000;TG.last=now;
  if(TG.paused||TG.done)return;TG.t=Math.max(0,TG.t-dt);triClock();if(TG.t<=0)triLock(true)}
function triClock(){const el=$('#tritime');if(!el)return;el.textContent=Math.ceil(TG.t);const C=2*Math.PI*19,ring=$('#triring');ring.style.strokeDasharray=C;ring.style.strokeDashoffset=C*(1-TG.t/TRI_SEC);
  $('#trib').classList.toggle('low',TG.t<=10&&!TG.done)}
function triPause(){if(!TG||TG.done)return;TG.paused=!TG.paused;$('#trib').classList.toggle('paused',TG.paused);const b=$('#tripause');b.textContent=TG.paused?'▶':'❚❚';b.setAttribute('aria-label',TG.paused?'Resume timer':'Pause timer')}
function triReady(){const r=TG.q[TG.i];const ok=r.k==='see'?TG.sel.length>=1:r.k==='del'?Object.keys(TG.sel).length===r.rows.length:TG.sel!=null;$('#trilock').disabled=!ok}
function triPick(j){if(TG.done||TG.paused)return;const s=TG.sel,k=s.indexOf(j);if(k>=0)s.splice(k);else s.push(j);
  if(s.length===3){const last=[0,1,2,3].find(x=>!s.includes(x));s.push(last)}
  document.querySelectorAll('.tri-pt').forEach(b=>{const n=s.indexOf(+b.dataset.j);b.classList.toggle('on',n>=0);b.querySelector('.tri-ord').textContent=n>=0?n+1:''});triReady()}
function triAssign(j,c){if(TG.done||TG.paused)return;TG.sel[j]=c;document.querySelectorAll(`.tri-row[data-j="${j}"] button`).forEach(b=>b.classList.toggle('on',+b.dataset.c===c));triReady()}
function triAct(i){if(TG.done||TG.paused)return;TG.sel=i;document.querySelectorAll('.tri-act').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));triReady()}
function triClear(){if(TG.done)return;const r=TG.q[TG.i];TG.sel=r.k==='see'?[]:r.k==='del'?{}:null;
  document.querySelectorAll('.tri-pt,.tri-seg button,.tri-act').forEach(b=>b.classList.remove('on'));document.querySelectorAll('.tri-ord').forEach(o=>o.textContent='');triReady()}
function triLock(timeout){if(TG.done)return;TG.done=true;clearInterval(TG.tm);const r=TG.q[TG.i];let hit=false,pts=0,html='';
  const B=(c)=>`<span class="badge ${c?'bc':'bi'}">${c?'CORRECT':'INCORRECT'}</span>`;
  if(r.k==='see'){const s=TG.sel;hit=s.length>0&&r.cl[s[0]].r===1;let pos=0;s.forEach((j,n)=>{if(n>0&&r.cl[j].r===n+1)pos++});pts=hit?100+10*pos:0;
    document.querySelectorAll('.tri-pt').forEach(b=>{const c=r.cl[+b.dataset.j];b.classList.add(c.r===1?'right':s[0]===+b.dataset.j?'wrong':'dim');b.insertAdjacentHTML('beforeend',`<span class=tri-key>Priority ${c.r}</span>`)});
    html=r.cl.slice().sort((a,b)=>a.r-b.r).map(c=>{const mine=s.indexOf(r.cl.indexOf(c));return `<div class="ro ${c.r===1?'rc':'ri'}"><div class=rohead>${B(c.r===1)}${mine===0?'<span class="badge my">My Answer</span>':''}<span class=rot><b>${c.r}. Room ${esc(c.rm)} · ${esc(c.nm)}</b>${mine>=0?` <small class=tri-yr>you ranked ${mine+1}</small>`:''}</span></div><div class=rorat>${c.rat}</div></div>`}).join('')}
  if(r.k==='act'){hit=TG.sel!=null&&r.o[TG.sel][1]===1;pts=hit?100:0;
    document.querySelectorAll('.tri-act').forEach(b=>{const o=r.o[+b.dataset.i];b.classList.add(o[1]?'right':TG.sel===+b.dataset.i?'wrong':'dim')});
    html=r.oo.map(i=>{const o=r.o[i],me=TG.sel===i;return `<div class="ro ${o[1]?'rc':'ri'}"><div class=rohead>${B(o[1])}${me?'<span class="badge my">My Answer</span>':''}<span class=rot>${esc(o[0])}</span></div><div class=rorat>${me?`<b class=${o[1]?'yc':'yi'}>Your response is ${o[1]?'correct':'incorrect'}:</b> `:''}${o[2]}</div></div>`}).join('')}
  if(r.k==='del'){const cols=['RN','LPN','AP'];let n=0;r.rows.forEach((w,j)=>{if(TG.sel[j]===w[1])n++});hit=n===r.rows.length;pts=Math.round(100*n/r.rows.length);
    document.querySelectorAll('.tri-row').forEach(row=>{const j=+row.dataset.j,w=r.rows[j];row.classList.add(TG.sel[j]===w[1]?'right':'wrong');row.querySelectorAll('button').forEach(b=>{if(+b.dataset.c===w[1])b.classList.add('key')})});
    html=`<p class=tri-tally>${n} of ${r.rows.length} tasks assigned correctly.</p>`+r.rows.map((w,j)=>{const me=TG.sel[j],ok=me===w[1];return `<div class="ro ${ok?'rc':'ri'}"><div class=rohead>${B(ok)}<span class=rot>${esc(w[0])}</span></div><div class=rorat><b class=${ok?'yc':'yi'}>${me==null?'Not assigned':'You chose '+cols[me]}${ok?'.':'; the answer is '+cols[w[1]]+'.'}</b> ${w[2]}</div></div>`}).join('')}
  if(hit){TG.streak++;TG.bestStreak=Math.max(TG.bestStreak,TG.streak);pts+=Math.round(Math.min(20,TG.t/3))+Math.min(25,5*(TG.streak-1))}else TG.streak=0;
  TG.score+=pts;TG.res[TG.i]={id:r.id,hit,pts,timeout:!!timeout};saveRes(r.id,hit?1:0,1);
  if(typeof Gx!=='undefined')Gx.award(hit?1:0,1,null);triHud();triDots();$('#trib').classList.remove('low','paused');
  document.querySelectorAll('.tri-foot').forEach(f=>f.remove());const last=TG.i===TG.q.length-1;
  $('#trires').innerHTML=`<div class="tri-verdict ${hit?'ok':'no'}"><b>${hit?'✓ Correct':timeout?'⏱ Time\'s up':'✗ Not quite'}</b><span>${hit?'+'+pts+' points':pts?'+'+pts+' partial':'0 points'}${hit&&TG.streak>1?' · streak '+TG.streak:''}</span></div>
   <div class=tri-rats>${html}</div><p class=strat><b>Test-taking strategy:</b> ${r.st}</p><p class=srcl>Source: ${r.src}</p>
   <div class=tri-next><button class="btn primary big" id=trinext onclick="triNext()">${last?'See shift results':'Next round →'}</button></div>`;
  $('#trires').scrollIntoView({behavior:'smooth',block:'nearest'})}
function triNext(){if(TG.i<TG.q.length-1){TG.i++;triRound();$('#main').scrollTop=0}else triEnd()}
function triEnd(){TG.live=false;clearInterval(TG.tm);const n=TG.q.length,h=TG.res.filter(x=>x&&x.hit).length,miss=TG.q.filter((r,i)=>!TG.res[i]||!TG.res[i].hit);
  let best=store.get('tribest',0),nb=false;if(!TG.replay&&TG.score>best){best=TG.score;store.set('tribest',best);nb=true}
  const pct=Math.round(100*h/n);
  const ans=r=>r.k==='see'?r.cl.slice().sort((a,b)=>a.r-b.r).map(c=>`<li><b>${c.r}. Room ${esc(c.rm)} · ${esc(c.nm)}</b> — ${c.rat}</li>`).join(''):r.k==='act'?r.o.map(o=>`<li>${o[1]?'<b>✓ '+esc(o[0])+'</b>':esc(o[0])} — ${o[2]}</li>`).join(''):r.rows.map(w=>`<li><b>${['RN','LPN','AP'][w[1]]}</b>: ${esc(w[0])} — ${w[2]}</li>`).join('');
  $('#trib').innerHTML=`<div class=tri-end><span class=tri-eye>Shift complete</span><div class=tri-big>${TG.score}<small>points</small></div>
   <div class=tri-endstats><span><b>${h}/${n}</b>rounds correct (${pct}%)</span><span><b>${TG.bestStreak}</b>best streak</span><span><b>${best}</b>${nb?'new best!':'best score'}</span></div>
   <div class=tri-dots>${TG.q.map((r,i)=>`<i class="${TG.res[i]&&TG.res[i].hit?'hit':'miss'}" style="--c:var(--c${r.ch})"></i>`).join('')}</div>
   <div class=tri-endbtns>${miss.length?`<button class="btn primary big" onclick="triStart(${esc(JSON.stringify(miss.map(r=>r.id)))})">↺ Replay ${miss.length} missed</button>`:''}<button class="btn big" onclick="TG=null;triStart()">New shift</button><button class=btn onclick="TG=null;location.hash='home'">Home</button></div>
   ${miss.length?`<h3 class=tri-mh>Missed rounds</h3>${miss.map(r=>`<details class=tri-miss style="--c:var(--c${r.ch})"><summary><span class=tri-kind style="--k:${TRI_K[r.k][1]}">${TRI_K[r.k][0]}</span>${r.stem.replace(/<[^>]+>/g,' ').slice(0,140)}…</summary><ul>${ans(r)}</ul><p class=strat><b>Strategy:</b> ${r.st}</p><p class=srcl>Source: ${r.src}</p></details>`).join('')}`:'<p class=tri-clean>No misses this shift.</p>'}</div>`;
  $('#main').scrollTop=0}
window.addEventListener('hashchange',()=>{if(TG&&TG.live&&!location.hash.startsWith('#triage')){clearInterval(TG.tm);TG=null}});
