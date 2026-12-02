/* ---------- Extra study modes: Priorities (#prio), Cascades (#cascade), Hard stops (#stops), Cue match (#cue) ----------
   Facts from guide_ch50/51/21 + slides; "Std" = standard nursing knowledge (not on slides). */

/* PRIORITIES: items are listed in the CORRECT order. [text, why-this-position]. ask: act | find | see */
const XPRIO=[
{id:'p01',ch:'50',tp:'b5',ask:'act',sc:'Mr. Rautio, 58, has cirrhosis and just vomited about 300 mL of bright red blood. He is drowsy. HR 124, BP 86/50, RR 24.',
 items:[['Turn him to his side and suction the oral airway','A drowsy client vomiting blood can aspirate it. Airway comes before volume.'],
  ['Insert two large-bore IVs and start prescribed blood','BP 86/50 with HR 124 is hypovolemic shock from a variceal bleed; replace volume through large-bore IVs (S48).'],
  ['Start the prescribed IV octreotide infusion','Octreotide vasoconstricts and lowers portal pressure (S44). It needs the IV access from step 2.'],
  ['Prepare him for endoscopic variceal banding','Banding (EVL) ligates the bleeding vein (S45), the definitive fix once airway and circulation are supported.']],
 rule:'ABCs: airway → circulation → drug → definitive procedure (order Std)',src:'Ch 50 S43–48'},
{id:'p02',ch:'50',tp:'b12',ask:'act',sc:'Ms. Valtonen, 61, has tense ascites. She is lying at 15°, breathing shallowly at 30/min, SpO₂ 90% on room air.',
 items:[['Raise the head of the bed to high Fowler\'s','Ascites pushes on the diaphragm and limits chest expansion (S26, 40). Sitting up is immediate relief.'],
  ['Apply oxygen as prescribed and recheck SpO₂','SpO₂ 90% needs support. Positioning comes first because it may correct the shallow pattern by itself (Std).'],
  ['Auscultate the lungs for crackles or diminished bases','Lungs are auscultated every 4–8 hr with ascites (S40); now it shows what to report.'],
  ['Measure abdominal girth at the marked site','Girth trends ascites (S29). Useful data, but it does not relieve her breathing.']],
 rule:'Breathing first: fix it before you collect trend data',src:'Ch 50 S26, 29, 34, 40'},
{id:'p03',ch:'50',tp:'b4',ask:'find',sc:'Mr. Tavita, 66, is admitted with hepatic encephalopathy and takes lactulose 30 mL four times daily.',
 items:[['Snoring respirations and SpO₂ 88% while asleep','An airway/breathing problem in a client with lowered LOC outranks every other finding.'],
  ['Potassium 3.1 mEq/L (3.5 to 5.0 mEq/L)','Hypokalemia worsens encephalopathy (S22) and causes dysrhythmias; needs a replacement order.'],
  ['No stool in 36 hours despite scheduled lactulose','Constipation raises ammonia (S22); the goal is 2–3 soft stools/day (S24). Report to adjust.'],
  ['Wrist flapping when his arms are held out','Asterixis is expected in Stage II (S20). Document and trend it.']],
 rule:'ABCs → the lab that worsens HE → the cause you can fix → expected finding',src:'Ch 50 S20–24'},
{id:'p04',ch:'50',tp:'b6',ask:'find',sc:'Ms. Okoro, 54, had 5 L of ascitic fluid removed by paracentesis one hour ago.',
 items:[['BP 86/48 mm Hg, down from 124/72; HR 118','Fluid shifts from the vessels back into the abdomen → hypovolemia. Be ready to give IV albumin (S41).'],
  ['Clear fluid soaking through the puncture dressing','The site is checked for leakage after catheter removal (S41). Continued loss adds to the volume deficit.'],
  ['Tenderness rated 3/10 at the puncture site','Mild, expected discomfort; treat after the unstable findings.'],
  ['Weight 3.9 kg lower than before the procedure','Weight loss is the expected sign of success (S41, 88–89). Document it.']],
 rule:'Unstable vital signs → active fluid loss → comfort → expected result',src:'Ch 50 S39–41, 88–89'},
{id:'p05',ch:'50',tp:'b7',ask:'find',sc:'Mr. Mahlangu, 63, returned 4 hours ago from a TIPS procedure for bleeding varices.',
 items:[['New crackles, distended neck veins, SpO₂ 91%','Sudden blood flow to the right heart raises pulmonary artery pressure (S48). Breathing first; diuretics expected.'],
  ['Oriented to person only, with wrist flapping','Portal blood now bypasses the liver, so ammonia is not cleared: new encephalopathy (Std).'],
  ['30 mL of dark brown NG drainage since return','Old blood. The NG is there to detect new bleeding (S48); trend for bright red or rising volume.'],
  ['Soreness 2/10 at the right neck puncture site','Expected discomfort at the jugular access site.']],
 rule:'Breathing → neuro change → bleeding trend → expected discomfort',src:'Ch 50 S47–48; HE after TIPS Std'},
{id:'p06',ch:'50',tp:'b1',ask:'see',sc:'A charge nurse on a liver unit receives report on four clients.',
 items:[['Client with cirrhosis who just vomited bright red blood','Variceal hemorrhage is a life-threatening emergency that leads to hypovolemic shock (S43).'],
  ['Client 7 hours after his last drink with new hand tremors','Tremors begin 6–8 hr after the last drink (S30). Score CIWA-Ar and medicate before DTs develop.'],
  ['Client with hep C due for ledipasvir/sofosbuvir who takes amiodarone','The combination causes severe symptomatic bradycardia (S78). Hold and clarify; harm is preventable, not yet happening.'],
  ['Client on lactulose who had 3 soft stools today and wants a snack','2–3 soft stools/day is the desired effect (S24). Stable.']],
 rule:'Active emergency → impending emergency → preventable harm → stable',src:'Ch 50 S24, 30, 43, 78'},
{id:'p07',ch:'50',tp:'b1',ask:'act',sc:'Mr. Bellweather, 49, is 3 days from his last drink. He is hallucinating and diaphoretic. HR 132, BP 172/98, 38.2 °C (100.8 °F). An IV is in place.',
 items:[['Give IV lorazepam per the CIWA-Ar score as prescribed','Delirium tremens is a medical emergency with autonomic hyperactivity (S30–31). The benzodiazepine treats it and lowers seizure risk.'],
  ['Give the prescribed IV thiamine','Thiamine prevents Wernicke-Korsakoff brain damage (S31) and goes in before any glucose (Std).'],
  ['Start the prescribed dextrose-containing IV fluid','Glucose given before thiamine can precipitate Wernicke encephalopathy (Std), so it runs third.'],
  ['Dim the lights and limit noise and visitors','Low stimulation helps, but it does not treat the emergency.']],
 rule:'Treat the emergency → thiamine before glucose → environment',src:'Ch 50 S30–31; thiamine-before-glucose Std'},
{id:'p08',ch:'51',tp:'b19',ask:'act',sc:'Ms. Szymanska, 44, has severe RUQ colic. Her skin is ash-gray and diaphoretic and she looks exhausted. Her HOB is at 45°.',
 items:[['Take a full set of vital signs to assess for shock','Colic with pallor, diaphoresis and prostration → assess for shock first (S24).'],
  ['Call the Rapid Response Team and stay with her','S24: notify the provider or RRT and stay with the client.'],
  ['Lower the head of the bed flat if she is in shock','Keep the HOB flat if shock occurs (S24); it follows the assessment that confirms shock.'],
  ['Give the prescribed IV opioid for the colic','Pain relief matters (S17–18), but leaving to get medication comes after stabilization.']],
 rule:'Assess → call for help and stay → position for shock → comfort',src:'Ch 51 S17–19, 24'},
{id:'p09',ch:'51',tp:'b20',ask:'act',sc:'Mr. Nakashima, 52, is admitted with acute pancreatitis after holiday drinking. Pain 9/10, vomiting, BP 94/58, HR 118.',
 items:[['Start the prescribed IV fluid bolus','BP 94/58 and HR 118 point to hypovolemia from vasodilation and fluid shifts (S27, 35). Circulation first.'],
  ['Give morphine by PCA as prescribed','PCA opioid is the preferred route (S36, 82–83). Severe pain is next once perfusion is addressed.'],
  ['Help him to side-lying with his knees drawn up','The fetal position eases pancreatic pain (S36).'],
  ['Ask about his alcohol intake and medical history','The history is taken after pain is controlled (S32).']],
 rule:'Circulation → pain → comfort position → history',src:'Ch 51 S27, 32, 35–36, 82–83'},
{id:'p10',ch:'51',tp:'b27',ask:'find',sc:'Ms. Quintero, 67, is on postoperative day 8 after a Whipple procedure.',
 items:[['BP 90/52, HR 126, pale and restless','Hemorrhage at an anastomosis causes hypovolemia (S72, 74). Circulation first.'],
  ['Drain fluid turned clear and bile-tinged; output 40 → 170 mL/shift','Anastomotic leak, most often within 7–10 days (S70). Notify the surgeon.'],
  ['Blood glucose 246 mg/dL (74 to 106 mg/dL)','Unstable diabetes is a Whipple complication (S73–74). Treat per protocol.'],
  ['Hypoactive bowel sounds; passing small amounts of flatus','Monitor for ileus or obstruction (S74); flatus is reassuring.']],
 rule:'Hemorrhage → leak → metabolic → monitor',src:'Ch 51 S70–74'},
{id:'p11',ch:'51',tp:'b24',ask:'see',sc:'A charge nurse on a GI surgical unit receives report on four clients.',
 items:[['Client with pancreatic cancer and sudden dyspnea with chest pain','VTE is a common complication of the hypercoagulable state (S58–59). Possible pulmonary embolism.'],
  ['Day 2 after Whipple: NG has drained nothing for 2 hr; nauseated','Lost decompression → distention, tension on the anastomoses, aspiration risk (S70–71).'],
  ['Chronic pancreatitis with new thirst, polyuria, glucose 288 mg/dL','Endocrine loss → diabetes (S49–50). Needs treatment but is less immediate.'],
  ['Cholecystitis client asking for scheduled pain medication, pain 6/10','Stable; give the due analgesic after the higher-acuity clients.']],
 rule:'Possible PE → failed decompression → hyperglycemia → stable pain',src:'Ch 51 S49–50, 58–59, 70–71'},
{id:'p12',ch:'51',tp:'b16',ask:'find',sc:'Mr. Oduro, 71, has had a percutaneous transhepatic biliary drain for 3 days.',
 items:[['Temp 39.2 °C (102.6 °F), shaking chills, BP 96/58','Fever, chills and falling BP suggest cholangitis/sepsis from a blocked drain (Std). Systemic instability first.'],
  ['Bile output fell from 380 mL to 50 mL this shift','Reduced drainage means the drain is no longer working (S20). Report; it likely explains the fever.'],
  ['Yellow tint to the sclera, new since yesterday','Icterus signals bile backing up from obstruction. Report with the drainage change.'],
  ['Scant dry crusting at the insertion site, no redness','Minor; clean and document per protocol.']],
 rule:'Sepsis signs → device failure → new obstruction sign → local site',src:'Ch 51 S20; cholangitis cues Std'},
{id:'p13',ch:'51',tp:'b26',ask:'act',sc:'Mr. Lisowski, 59, is 1 day after a Whipple. His NG tube on low continuous suction has drained nothing for 90 minutes; his abdomen is distended and he is nauseated.',
 items:[['Check the suction setting, connections and tubing for kinks','Rule out the simplest equipment cause first; suction should be low continuous or high intermittent (S71).'],
  ['Irrigate the NG with normal saline as prescribed and check for return','S71: no drainage → flush/irrigate, with return.'],
  ['Notify the surgeon if there is still no return','After a Whipple the NG lies near fresh anastomoses; it is not repositioned without the surgeon (Std).'],
  ['Record the output to guide fluid replacement','NG output may need replacement (S71). Document after the tube works.']],
 rule:'Equipment → prescribed fix → escalate → document',src:'Ch 51 S70–71; no-reposition rule Std'},
{id:'p14',ch:'21',tp:'b32',ask:'find',sc:'Mr. Duquette, 80 kg, was pulled from a house fire with 30% TBSA partial-thickness burns.',
 items:[['Wheezes heard on arrival are now absent; working hard to breathe','Wheezing that disappears means air can no longer pass: obstruction → immediate intubation (S145).'],
  ['COHb 24% (under 5% nonsmoker) with headache and confusion','Moderate CO poisoning (S136). 100% oxygen by non-rebreather (Std).'],
  ['Urine output 18 mL/hr for 2 hours','Below 0.5 mL/kg/hr (40 mL/hr for 80 kg). Titrate fluids up (Std; S147).'],
  ['Pain rated 8/10 at the burned forearms','IV opioid follows the ABC problems (S144).']],
 rule:'Airway → oxygenation → perfusion → pain',src:'Ch 21 S136, 144–147'},
{id:'p15',ch:'21',tp:'b33',ask:'act',sc:'Ms. Arkwright, 34, arrives with 25% TBSA flame burns to the trunk and arms. She is talking in full sentences.',
 items:[['Apply oxygen and keep her upright','Securing the airway is the first emergent-phase priority (S144); upright + O₂ (S145).'],
  ['Start lactated Ringer\'s through two large-bore IVs','Supporting circulation and perfusion is second (S144); Parkland fluids (S147).'],
  ['Cover her with clean, dry sheets and warm the room','Maintaining body temperature is third (S144); burned skin cannot regulate heat (S106).'],
  ['Give the prescribed IV morphine','Comfort with analgesics is fourth (S144); IV, not IM (Std).']],
 rule:'Emergent phase: airway → circulation → temperature → comfort → emotional support',src:'Ch 21 S144–147'},
{id:'p16',ch:'21',tp:'b45',ask:'see',sc:'A nurse on a burn unit receives report on four clients.',
 items:[['Day 4: temp 35.6 °C (96.1 °F), HR 132, new confusion, needing more fluid','Temperature instability, tachycardia and rising fluid needs are sepsis signs in burns (S146).'],
  ['Day 3: urine 240 mL/hr, sodium 131 mEq/L (136 to 145 mEq/L)','Fluid remobilization causes diuresis and hyponatremia (S118). Report; watch for overload.'],
  ['Day 6: dressing change in 45 minutes; no premedication yet','Premedicate before wound care (Std). Time-sensitive comfort.'],
  ['Day 10: tearful, refusing to look at his hands','Body image changes need emotional support (S126); not physiologically unstable.']],
 rule:'Sepsis → electrolyte shift → time-sensitive comfort → psychosocial',src:'Ch 21 S118, 126, 146'},
{id:'p17',ch:'21',tp:'b29',ask:'act',sc:'Mrs. Toivonen, 82, Braden score 11, was just found incontinent of stool. Her sacrum has non-blanchable redness.',
 items:[['Cleanse with warm water and mild soap, then pat dry','Clean as soon as soiled; don\'t scrub; pat dry (S11). Stool on skin drives MASD.'],
  ['Apply a dimethicone or zinc oxide barrier','Moisture barrier after cleansing (S11).'],
  ['Reposition her to a 30° lateral tilt off the sacrum','Offload the Stage 1 area; 30° tilt, not 90° (S10).'],
  ['Request a dietitian (RDN) consult','Nutrition improves pressure tolerance (S9) but is not urgent right now.']],
 rule:'Remove the irritant → protect → offload → long-term risk',src:'Ch 21 S9–11, 20'},
{id:'p18',ch:'21',tp:'b34',ask:'act',sc:'Mr. Brightwater, 41, a lineworker, touched a high-voltage line. He has a small entry wound on his hand and an exit wound on his foot.',
 items:[['Place him on a continuous cardiac monitor','Electric current crosses the heart; dysrhythmias are the early lethal threat (Std).'],
  ['Start IV fluids and watch for dark red-brown urine','Iceberg effect: hidden muscle damage (S130) releases myoglobin → acute kidney injury (Std).'],
  ['Check pulses, capillary refill and pain in the arm every hour','Deep tissue swelling can cause compartment syndrome (Std).'],
  ['Dress the entry and exit wounds','The visible wounds are small; local care comes last.']],
 rule:'Rhythm → kidneys → limb perfusion → wound',src:'Ch 21 S130; electrical care Std'},
{id:'p19',ch:'21',tp:'b40',ask:'act',sc:'Ms. Hollenbeck, 29, started lamotrigine 3 weeks ago. She now has blistering with sloughing over 22% BSA and burning eyes. Airway patent, SpO₂ 97%.',
 items:[['Hold the next lamotrigine dose and notify the provider','Stop the suspected drug first (S171–174). 22% BSA = SJS/TEN overlap (10–30%).'],
  ['Start the prescribed IV fluids and monitor I&O','Skin loss causes burn-like fluid and electrolyte loss (S172–174).'],
  ['Assess her eyes and give the prescribed eye care','Ocular inflammation is part of the care list (S174).'],
  ['Teach her to list lamotrigine as an allergy','Prevents re-exposure; done once she is stable.']],
 rule:'Remove the cause → fluids → organ protection → teaching',src:'Ch 21 S171–174 (NCLEX SJS/TEN cut-offs)'},
{id:'p20',ch:'21',tp:'b35',ask:'see',sc:'A dermatology clinic nurse returns four phone messages.',
 items:[['Hives after a bee sting; lips swelling, throat feels tight','Airway swelling is anaphylaxis (Std). Call 911 / emergency care now.'],
  ['Shingles rash on the forehead and nose tip; eye pain, blurred vision','Zoster near the eye risks eye infection (S83). Same-day care; antivirals within 72 hr.'],
  ['A mole on the upper back grew and bled this week','Sudden change in size or bleeding is suspicious for melanoma (S163). Prompt appointment.'],
  ['Itchy streaks of blisters on both forearms after gardening','Linear vesicles = contact dermatitis (S59). Home care advice.']],
 rule:'Airway → sight → cancer → comfort',src:'Ch 21 S56, 59, 83, 163; anaphylaxis Std'}
];

/* CASCADES: steps in order (step 0 = the IF trigger, shown). decoy = [text, why it doesn't belong]. */
const XCASC=[
{id:'c01',ch:'50',tp:'b5',t:'Portal hypertension → variceal rupture',
 steps:['Fibrotic bands replace liver tissue and block blood flow','Portal vein pressure climbs from about 3 to ≥10 mm Hg','Esophageal veins distend into thin-walled varices','Vomiting or straining raises abdominal pressure','A varix ruptures: hematemesis or melena','Hypovolemic shock'],
 decoy:['Blood backs into the spleen → thrombocytopenia','True result of portal hypertension (S13–15), but it is a side branch; it does not lead to the rupture.'],
 act:['Protect the airway: side-lying, suction (Std)','Two large-bore IVs; PRBCs, FFP, platelets as prescribed (S48)','Octreotide or vasopressin to lower portal pressure (S44)','Prepare for banding or sclerotherapy; TIPS or balloon tamponade if those fail (S45–47)'],
 src:'Ch 50 S3, 12–14, 43–48'},
{id:'c02',ch:'50',tp:'b4',t:'GI bleed → hepatic encephalopathy',
 steps:['A GI bleed puts a large protein load in the gut','Gut bacteria break the protein down into ammonia','The failing liver cannot convert ammonia to urea','Ammonia rises in the blood and reaches the brain','Confusion, disorientation, asterixis'],
 decoy:['Kidneys sense low volume and hold sodium','That is the hepatorenal pathway (S25), not how ammonia reaches the brain.'],
 act:['Lactulose 30 mL up to 4×/day; goal 2–3 soft stools/day (S24)','Stop the bleed; limit opioids and sedatives (S22, 36)','Correct potassium and fluid deficits (S22)','Neuro checks; fall and seizure precautions (Std)'],
 src:'Ch 50 S17–24, 36'},
{id:'c03',ch:'50',tp:'b3',t:'Ascites → hepatorenal syndrome',
 steps:['Advanced cirrhosis with tense ascites','Blood pools in dilated splanchnic vessels; fluid is lost to ascites','The kidneys sense low effective circulating volume','Intense renal vasoconstriction lowers kidney perfusion','Urine <500 mL/24 hr, rising BUN and creatinine, low urine sodium'],
 decoy:['The kidney tubules are structurally destroyed','In hepatorenal syndrome the kidneys are structurally normal; the failure is from vasoconstriction (Std).'],
 act:['Strict I&O and daily weight (S29)','Report urine <500 mL/24 hr; BUN (10 to 20 mg/dL) and creatinine (0.6 to 1.2 mg/dL) rising (S25)','Avoid nephrotoxic drugs (Std)','Know the prognosis is poor; it is often the cause of death (S25)'],
 src:'Ch 50 S25; mechanism Std'},
{id:'c04',ch:'50',tp:'b6',t:'Large paracentesis → hypotension',
 steps:['Large-volume paracentesis removes protein-rich fluid','Abdominal pressure drops while plasma oncotic pressure stays low','Fluid shifts out of the vessels back into the abdomen','Intravascular volume falls','Hypotension and tachycardia'],
 decoy:['Body weight rises after the procedure','Weight should fall after paracentesis; that is the sign of success (S41, 88–89).'],
 act:['Vital signs and weight before and after (S39, 41)','Give IV albumin as prescribed to hold fluid in the vessels (S41; why = Std)','Bed rest; check the dressing for leakage (S41)','A substantial BP drop is shock, not success: report it (S88–89)'],
 src:'Ch 50 S39–41, 88–89'},
{id:'c05',ch:'51',tp:'b19',t:'Fatty meal → biliary colic',
 steps:['A high-fat or high-volume meal','The gallbladder contracts to release bile','A stone lodges in the cystic duct','The duct spasms trying to push the stone through','Severe colic with tachycardia, pallor, diaphoresis'],
 decoy:['CO₂ irritates the diaphragm → shoulder pain','That is referred pain after laparoscopic surgery (S21), not a step in colic.'],
 act:['Assess for shock (S24)','Notify the provider or RRT and stay with the client (S24)','Keep the HOB flat if shock occurs (S24)','Pain control, rest the gut, IV fluids (S17–19)'],
 src:'Ch 51 S13–14, 17–19, 24; contraction physiology Std'},
{id:'c06',ch:'51',tp:'b15',t:'Bile duct obstruction → jaundice & itching',
 steps:['Repeated stones obstruct the bile duct','Bile cannot drain into the duodenum','Conjugated bilirubin backs up into the blood','Bilirubin deposits in skin and spills into urine','Jaundice, pruritus, dark frothy urine, clay stools'],
 decoy:['Trypsin activates inside the pancreas','That begins pancreatitis (S26), a different cascade.'],
 act:['Priority lab: total bilirubin (S89–90)','Pruritus comfort: stay cool, moisturize, cool compresses (Ch 50 S33)','Check PT/INR: no bile → less vitamin K absorbed (Ch 50 S16)','Prepare for ERCP or surgery to clear the duct (Std)'],
 src:'Ch 51 S7, 15, 89–90'},
{id:'c07',ch:'51',tp:'b20',t:'Pancreatic injury → hypovolemic shock',
 steps:['A gallstone or alcohol injures the pancreas','Trypsin, lipase and elastase activate inside the gland','Kallikrein causes vasodilation and leaky capillaries','Fluid shifts out of the vessels (third spacing)','Hypotension and tachycardia: hypovolemic shock'],
 decoy:['Bile salts deposit in the skin','That is the obstructive-jaundice pathway, not autodigestion.'],
 act:['NPO to rest the gut (S37)','IV fluids; VS q4h or more often (S37)','PCA opioid; fetal position (S36)','Watch RR and breath sounds for effusion/ARDS (S35, 91)'],
 src:'Ch 51 S26–28, 35–37; third spacing Std'},
{id:'c08',ch:'51',tp:'b21',t:'Chronic pancreatitis → steatorrhea',
 steps:['Years of heavy alcohol use','Inflammation and fibrosis destroy pancreatic tissue','Secretion of lipase and bicarbonate falls','Dietary fat is not digested or absorbed','Pale, bulky, frothy, foul stools; weight loss'],
 decoy:['Islet cells are lost → polyuria and polydipsia','True for chronic pancreatitis (S49–50), but that is the endocrine branch, not the fat-malabsorption chain.'],
 act:['Pancrelipase with every meal and snack (S55)','Do not crush or chew delayed-release forms (S55)','Record stool number and consistency: fewer, less fatty = working (S46)','Monitor glucose for the endocrine loss (S49–50)'],
 src:'Ch 51 S43, 46, 48–50, 55'},
{id:'c09',ch:'21',tp:'b38',t:'Burn capillary leak → falling urine output',
 steps:['A major burn damages blood vessels','Nearby vessels dilate and leak plasma','Plasma moves into the interstitium (third spacing)','Hypovolemia with hemoconcentration','Kidney perfusion drops → urine output falls'],
 decoy:['Edema fluid returns to the vessels → diuresis','That happens at 48–72 hr when membranes recover (S118), the opposite phase.'],
 act:['Parkland: 4 mL × kg × %TBSA; half in the first 8 hr from the time of the burn (S147)','Lactated Ringer\'s through large-bore IVs (Std)','Hourly urine output; titrate to ≥0.5 mL/kg/hr (Std)','Track HR, BP, LOC; cardiac output is low early (S119)'],
 src:'Ch 21 S118–119, 147'},
{id:'c10',ch:'21',tp:'b32',t:'Indoor fire → airway obstruction',
 steps:['A fire in an enclosed space','Hot air and smoke reach the upper airway','The trachea and mainstem bronchi swell','Hoarseness, stridor, drooling, wheezes','Wheezes disappear: air can no longer pass'],
 decoy:['CO binds hemoglobin in place of oxygen','CO poisoning happens in the same fire (S135) but is a separate cascade from airway edema.'],
 act:['Place upright and apply oxygen (S145)','Intubate when injury is first suspected; don\'t wait for hypoxia (S145)','Check mouth, nose and throat for soot (S132)','Report any change in breathing at once (S145)'],
 src:'Ch 21 S120, 132, 145'},
{id:'c11',ch:'21',tp:'b37',t:'Smoke exposure → carbon monoxide poisoning',
 steps:['Incomplete combustion in a closed space','Colorless, odorless CO is inhaled','CO binds hemoglobin in place of O₂ (COHb)','Oxygen cannot unload to the tissues','Headache and confusion, then coma as COHb rises'],
 decoy:['SpO₂ falls in step with the COHb level','Pulse oximetry reads falsely normal in CO poisoning (Std); it does not track COHb.'],
 act:['100% oxygen by non-rebreather (Std)','Order a COHb level; don\'t trust SpO₂ (Std)','Hyperbaric oxygen if severe (Std)','Grade it: 11–20% mild, 21–40% moderate, 41–60% severe (S136)'],
 src:'Ch 21 S135–138'},
{id:'c12',ch:'21',tp:'b29',t:'High HOB → shear injury',
 steps:['Head of bed raised above 30°','The client slides down in bed','Skin stays in place while deeper tissue shifts','Vessels stretch and kink → blood supply drops','Ischemia → necrosis → pressure injury'],
 decoy:['Surfaces rub and tear fragile epithelium','That is friction (S4), a separate mechanism from shear.'],
 act:['Keep the HOB at or below 30° (S10)','Use a lift sheet; don\'t drag the client (Std)','30° tilt; turn at least every 2 hr (S10)','Braden within 24 hr; ≤11 = extremely high risk (S12)'],
 src:'Ch 21 S4–7, 10, 12'}
];

/* HARD STOPS: [id, ch, tp, action, stop(1)/safe(0), why, src] */
const XSTOP=[
['s01','21','b29','Massage the reddened area over the sacrum to restore blood flow.',1,'Massaging reddened areas increases the risk for breakdown. Offload and inspect instead.','Ch 21 S11'],
['s02','21','b29','Place a donut-shaped cushion under the client\'s coccyx in the chair.',1,'Donut pillows damage capillary beds and increase tissue necrosis. Use a tilt-in-space chair with an air-cell cushion.','Ch 21 S10'],
['s03','51','b26','After a Whipple, advance the NG tube 5 cm when it stops draining.',1,'The tube lies near fresh anastomoses. Only the surgeon repositions it; irrigate per order and notify.','Ch 51 S70–71; Std'],
['s04','21','b37','Wait for SpO₂ to fall before intubating a client with facial burns and hoarseness.',1,'Waiting for hypoxia can make intubation impossible; many are intubated as soon as inhalation injury is suspected.','Ch 21 S145'],
['s05','50','b1','Tell a client with cirrhosis to take acetaminophen for headaches at home.',1,'Teach to avoid all OTC drugs, especially acetaminophen and NSAIDs.','Ch 50 S51'],
['s06','51','b19','Raise the HOB to 45° for a client with biliary colic, BP 82/48 and ash-gray skin.',1,'This is shock from colic: keep the HOB flat, stay with the client, call the RRT.','Ch 51 S24'],
['s07','50','b2','Give ledipasvir/sofosbuvir to a client who also takes amiodarone.',1,'The combination causes severe symptomatic bradycardia. Hold and clarify with the provider.','Ch 50 S78'],
['s08','51','b16','Hang a biliary drain bag on the IV pole above the insertion site.',1,'The bag stays below the insertion site so bile drains by gravity.','Ch 51 S20'],
['s09','51','b23','Crush delayed-release pancrelipase so the client can swallow it more easily.',1,'Delayed-release capsules and enteric tablets are never chewed or crushed.','Ch 51 S55'],
['s10','51','b20','Serve a regular lunch tray on day 1 of acute pancreatitis because pain is now 3/10.',1,'NPO 24–48 hr, then clear liquids first. Food stimulates enzyme secretion and more autodigestion.','Ch 51 S37–39'],
['s11','21','b39','Count sunburned (superficial) areas when adding up the %TBSA.',1,'Superficial (first-degree) burns are not counted toward %TBSA.','Ch 21 S106–108; Std'],
['s12','21','b38','Start the Parkland first-8-hour clock when the client arrives in the ED.',1,'The 8 hours count from the time of injury, not arrival.','Ch 21 S147'],
['s13','21','b36','Debride the stable, dry, hard eschar on an uninfected heel.',1,'Leave stable, hard, dry eschar on heels and limbs alone unless infection is anticipated.','Ch 21 S32–33'],
['s14','21','b40','Give the next lamotrigine dose to a client with new blistering and skin sloughing.',1,'Possible SJS/TEN: stop the suspected drug and notify the provider.','Ch 21 S171–174'],
['s15','50','b4','Place a client with hepatic encephalopathy on a strict no-protein diet.',1,'Strict protein restriction is not required; moderate protein is needed for healing.','Ch 50 S36'],
['s16','50','b6','Have the client void right before a paracentesis.',0,'An empty bladder prevents bladder puncture during the procedure.','Ch 50 S39'],
['s17','21','b29','Float the heels by placing a pillow under the calves.',0,'Floating the heels offloads pressure from a high-risk bony prominence.','Ch 21 S10'],
['s18','21','b29','Turn a bedbound client to a 30° tilt instead of a full 90° side-lying.',0,'A 30° lateral tilt avoids loading the trochanter.','Ch 21 S10'],
['s19','21','b37','Sit a smoke-exposed client upright on oxygen while the team prepares to intubate.',0,'Upright position and oxygen are the immediate actions; report signs at once.','Ch 21 S145'],
['s20','51','b23','Take pancrelipase with an afternoon snack as well as with meals.',0,'Enzymes are taken with all meals and snacks.','Ch 51 S55'],
['s21','21','b41','Shake hands without gloves when greeting a client with plaque psoriasis.',0,'Psoriasis is not contagious; touch without gloves communicates acceptance.','Ch 21 S68'],
['s22','21','b39','Use the client\'s palm (about 1% TBSA) to estimate scattered burns.',0,'Rule of palms: the client\'s palm ≈ 1% TBSA.','Ch 21 S107'],
['s23','50','b6','Give IV albumin as prescribed after a 5-L paracentesis.',0,'Albumin holds fluid in the vessels after a large-volume tap.','Ch 50 S41'],
['s24','51','b26','Keep the HOB at least 30° for a client with an NG tube to suction.',0,'HOB ≥30° prevents aspiration and reduces tension on suture lines.','Ch 51 S71'],
['s25','51','b27','Report clear, bile-tinged drain fluid with rising output on day 8 after a Whipple.',0,'Clear, colorless or bile-tinged drainage with more output signals an anastomotic leak (most within 7–10 days).','Ch 51 S70']
];

/* CUE MATCH: 6 rounds x 6 pairs. [cue, condition, why, src] */
const XCUE=[
{id:'q1',ch:'50',tp:'b4',t:'Liver failure cues',pairs:[
 ['Wrist flapping appears as the client becomes disoriented to place','Hepatic encephalopathy, Stage II','Asterixis first appears in Stage II, with disorientation.','Ch 50 S19–20'],
 ['Unarousable, no wrist flapping, musty-sweet breath','Hepatic encephalopathy, Stage IV','Asterixis disappears in Stage IV; fetor hepaticus; no response to pain.','Ch 50 S21'],
 ['Dilated veins radiating from the umbilicus','Portal hypertension','Caput medusae: collateral abdominal veins from raised portal pressure.','Ch 50 S9, 13'],
 ['Urine 380 mL/24 hr with abnormally low urine sodium','Hepatorenal syndrome','Sudden oliguria <500 mL/24 hr with low urine Na.','Ch 50 S25'],
 ['SpO₂ 95% lying down, 88% after sitting up','Hepatopulmonary syndrome (textbook)','Orthodeoxia from intrapulmonary vascular dilation (textbook definition).','Std'],
 ['Platelets 96,000/mm³ (150,000 to 400,000/mm³) on pre-op labs; no symptoms','Compensated cirrhosis','Client is unaware; thrombocytopenia on routine labs is often the first clue.','Ch 50 S5, 15']]},
{id:'q2',ch:'51',tp:'b14',t:'Gallbladder & pancreas cues',pairs:[
 ['Stops inhaling mid-breath during RUQ palpation','Acute cholecystitis (Murphy sign)','Inspiratory arrest = Murphy sign; performed by the provider.','Ch 51 S14–15'],
 ['Bluish bruising around the umbilicus','Hemorrhagic pancreatitis (Cullen sign)','Periumbilical ecchymosis from retroperitoneal bleeding.','Std'],
 ['Pale, bulky, frothy, foul stools with visible fat','Exocrine pancreatic insufficiency','Steatorrhea appears when enzyme secretion is greatly reduced.','Ch 51 S48'],
 ['New diabetes, weight loss without eating less, food tastes like metal','Pancreatic cancer','Glucose intolerance, weight loss, taste change (professor note).','Ch 51 S62–63'],
 ['Epigastric pain with vomiting 8 weeks after gallbladder removal','Post-cholecystectomy syndrome','Repeated pain with vomiting and/or diarrhea weeks to months after surgery.','Ch 51 S23'],
 ['Right shoulder ache the evening of laparoscopic surgery','CO₂ insufflation (expected)','Referred pain from insufflation gas; heat and ambulation help.','Ch 51 S21']]},
{id:'q3',ch:'mix',tp:'b11',t:'Lab & test clues',pairs:[
 ['CA 19-9 rising 6 months after pancreatic resection','Pancreatic cancer recurrence','CA 19-9 monitors a proven diagnosis and surveils for spread or recurrence.','Ch 51 S65'],
 ['Amylase and lipase both falling over 3 days','Acute pancreatitis subsiding','Amylase and lipase are "the keys to subsiding of symptoms."','Ch 51 S33'],
 ['COHb 30% (under 5% nonsmoker) with vertigo and confusion','Moderate CO poisoning','COHb 21–40% = moderate.','Ch 21 S136'],
 ['Prolonged PT with clay-colored stools','Vitamin K malabsorption from blocked bile','No bile → vitamin K not absorbed → factors II, VII, IX, X not made.','Ch 50 S16'],
 ['Day 9 after liver transplant: fever, HR 118, rising bilirubin, prolonged PT','Acute graft rejection','Days 7–14: tachycardia, fever, ↑bilirubin and transaminases, prolonged PT.','Ch 50 S83'],
 ['Prealbumin 11 mg/dL (15 to 36 mg/dL) with a stalled wound','Nutrition-related impaired healing','Prealbumin and albumin are wound labs; nutrition deficits impair healing.','Ch 21 S29, 101–103']]},
{id:'q4',ch:'21',tp:'b40',t:'Rash look-alikes',pairs:[
 ['Band of grouped vesicles on one side of the chest after 3 days of burning pain','Herpes zoster','Unilateral dermatomal lesions; pain and paresthesia come before the eruption.','Ch 21 S83'],
 ['Linear streaks of vesicles on the forearms after clearing brush','Contact dermatitis (poison ivy)','Poison ivy/oak = linear streaks with geometric borders.','Ch 21 S59'],
 ['Thick, lichenified skin in elbow and knee creases; Dennie-Morgan lines','Atopic dermatitis','Adult hallmark: lichenification in the antecubital and popliteal fossae.','Ch 21 S60'],
 ['Bright red macules that began on the trunk 6 days after a new antibiotic','Drug eruption','Starts on the trunk and moves distally; clears after the drug is stopped.','Ch 21 S61'],
 ['Ring-shaped patch with a raised scaly border and a clear center','Tinea','Annular patches with elevated scaly borders and central clearing.','Ch 21 S85'],
 ['Red macular rash under the breasts with satellite lesions','Candidiasis','Erythematous macular rash with satellite lesions in skin folds.','Ch 21 S87']]},
{id:'q5',ch:'21',tp:'b42',t:'Burn depth & type',pairs:[
 ['Dry, pink, painful skin with no blisters after a sunburn','Superficial (first degree)','Damage above the basal epidermis: dry, pink to red, painful, no blisters.','Ch 21 S111'],
 ['Moist, red, blanching skin with blisters; very painful','Superficial partial thickness','Into the dermis: moist, red, blanching, blisters, much pain.','Ch 21 S111'],
 ['Less moist, rare blisters, soft dry eschar, some pain','Deep partial thickness','Deeper dermis: less moist and blanching, soft dry eschar.','Ch 21 S114'],
 ['Hard, leathery, white area that does not hurt to pinprick','Full thickness (third degree)','Nerves destroyed: no pain; hard, inelastic eschar; needs grafting.','Ch 21 S114'],
 ['Charred black area with exposed tendon','Fourth degree','Damage to muscle, tendon and bone; grafting does not work.','Ch 21 S116'],
 ['Small wounds on the palm and heel with major hidden muscle damage','Electrical burn (iceberg effect)','Small surface wounds, significant internal injury; entry and exit wounds.','Ch 21 S130']]},
{id:'q6',ch:'21',tp:'b28',t:'Wound & pressure cues',pairs:[
 ['Intact skin with redness over the sacrum that does not blanch','Stage 1 pressure injury','Non-blanchable erythema of intact skin.','Ch 21 S20'],
 ['Crater with visible yellow fat; no bone or tendon','Stage 3 pressure injury','Full-thickness loss with adipose visible.','Ch 21 S22'],
 ['Intact maroon area with a blood-filled blister on the heel','Suspected deep-tissue injury','Persistent deep red, maroon or purple discoloration or blood-filled blister.','Ch 21 S24'],
 ['Greenish-blue drainage staining the dressing, fruity odor','Pseudomonas colonization','Greenish-blue pus with a "fruity" odor.','Ch 21 S28'],
 ['Beige drainage with a fishy odor','Proteus colonization','Beige pus with a "fishy" odor.','Ch 21 S28'],
 ['Sudden increase in serosanguineous drainage from a closed incision','Impending dehiscence','A sudden increase in serosanguineous drainage precedes dehiscence in primary-intention wounds.','Ch 21 S28']]}
];

/* ---------- Push renderQ-format versions to XQ for validation (ids px-…) ---------- */
(function(){const ASK={act:'Which action should the nurse take first?',find:'Which finding should the nurse address first?',see:'Which client should the nurse see first?'};
  XPRIO.forEach(p=>XQ.push({id:'px-'+p.id,tp:p.tp,fmt:'mc',stem:`<p>${p.sc}</p><p>${ASK[p.ask]}</p>`,
    o:p.items.map((it,k)=>[it[0],k===0?1:0,(k===0?'This comes first. ':`This is priority ${k+1} of 4, not first. `)+it[1]]),st:p.rule,src:p.src}));
  for(let g=0;g<5;g++){const rows=XSTOP.slice(g*5,g*5+5);
    XQ.push({id:'px-stop'+(g+1),tp:rows[0][2],fmt:'mx',stem:`<p>A nurse educator is observing a newly hired nurse. For each planned action, indicate whether it is appropriate or requires follow-up.</p>`,
      cols:['Appropriate','Requires follow-up'],rowHead:'Planned action',rows:rows.map(r=>[r[3],r[4]?1:0,r[5]]),st:'Hard stops are rules with no exceptions: compare each action with the rule, not with what seems helpful.',src:[...new Set(rows.map(r=>r[6]))].join('; ')})}
  XCUE.forEach(r=>XQ.push({id:'px-'+r.id,tp:r.tp,fmt:'mx',stem:`<p>A nurse is reviewing findings from several clients (${r.t.toLowerCase()}). For each finding, select the condition it most suggests.</p>`,
    cols:r.pairs.map(p=>p[1]),rowHead:'Finding',rows:r.pairs.map((p,k)=>[p[0],k,p[2]]),st:'Match the single hallmark cue, then rule out look-alikes.',src:[...new Set(r.pairs.map(p=>p[3]))].join('; ')}))})();

/* ---------- Shared engine ---------- */
const XMODES={
  prio:{t:'Priorities',ic:'⇅',col:'#EA580C',d:'Tap 4 actions, findings or clients in priority order. ABCs, Maslow, acute over chronic, safety.',unit:'rounds'},
  cascade:{t:'Cascades',ic:'⛓',col:'#7C3AED',d:'Start from the IF. Tap the cards in order to build the THEN chain. One card is a decoy.',unit:'chains'},
  stops:{t:'Hard stops',ic:'✋',col:'#DC2626',d:'Swipe or tap: Safe to do, or a Hard stop you never do. Instant rationale.',unit:'cards'},
  cue:{t:'Cue match',ic:'🎯',col:'#0891B2',d:'Tap a cue, then the condition it points to. Six pairs per round.',unit:'rounds'}};
let XS=null;
const xBest=()=>store.get('xbest',{});
function xPool(m){const src=m==='prio'?XPRIO:m==='cascade'?XCASC:m==='stops'?XSTOP.map(r=>({id:r[0],ch:r[1],tp:r[2],r})):XCUE;
  const f=src.filter(x=>filter==='all'||x.ch===filter||x.ch==='mix');return f.length?f:src}
function xTabs(cur){return `<div class=xm-tabs role=tablist>${Object.entries(XMODES).map(([k,v])=>`<button role=tab aria-selected=${k===cur} style="--xc:${v.col}" onclick="location.hash='${k}'"><i>${v.ic}</i><span>${v.t}</span></button>`).join('')}</div>`}
function xView(m){const v=XMODES[m];return `<div class=xm style="--xc:${v.col}">${xTabs(m)}<div id=xhost></div></div>`}
function xIntro(m){const v=XMODES[m],b=xBest()[m],n=xPool(m).length;XS=null;
  $('#xhost').innerHTML=`<div class=xm-intro><div class=xm-badge>${v.ic}</div><h2>${v.t}</h2><p>${v.d}</p>
  <div class=xm-meta><span><b>${n}</b> ${v.unit}${filter!=='all'?` · ${CH[filter].short}`:''}</span><span>Best <b>${b?b.pct+'%':'—'}</b></span><span>Best streak <b>${b?b.streak:0}</b></span></div>
  <button class="btn primary big xm-go" onclick="xStart('${m}')">Start</button></div>`}
function xStart(m,ids){let list=shuffle(xPool(m).slice());if(ids){const all=m==='prio'?XPRIO:m==='cascade'?XCASC:m==='stops'?XSTOP.map(r=>({id:r[0],ch:r[1],tp:r[2],r})):XCUE;list=shuffle(all.filter(x=>ids.includes(x.id)))}
  XS={m,list,i:0,pts:0,max:0,streak:0,bs:0,miss:[],missIds:[]};xShow()}
function xHead(){const n=XS.list.length,b=xBest()[XS.m];return `<div class=xh><div class=xh-row><span class=xh-n>${XMODES[XS.m].unit==='cards'?'Card':XMODES[XS.m].unit==='chains'?'Chain':'Round'} <b>${XS.i+1}</b>/${n}</span>
  <span class="xh-st${XS.streak>=2?' hot':''}" aria-label="streak">🔥 ${XS.streak}</span><span class=xh-sc>★ ${XS.pts}</span><span class=xh-b>Best ${b?b.pct+'%':'—'}</span></div>
  <div class=xh-bar><i style="width:${100*XS.i/n}%"></i></div></div>`}
function xShow(){const h=$('#xhost');if(!h||!XS)return;if(XS.i>=XS.list.length)return xEnd();
  h.innerHTML=xHead()+'<div id=xbody></div>';({prio:prioShow,cascade:cascShow,stops:stopShow,cue:cueShow})[XS.m](XS.list[XS.i]);$('#main').scrollTop=0}
function xScore(s,m,perfect){XS.pts+=s;XS.max+=m;XS.streak=perfect?XS.streak+1:0;XS.bs=Math.max(XS.bs,XS.streak);
  if(typeof Gx!=='undefined')Gx.award(perfect?1:0,1,null);
  const st=document.querySelector('.xh-st');if(st){st.textContent='🔥 '+XS.streak;st.classList.toggle('hot',XS.streak>=2)}const sc=document.querySelector('.xh-sc');if(sc)sc.textContent='★ '+XS.pts;
  const bar=document.querySelector('.xh-bar i');if(bar)bar.style.width=(100*(XS.i+1)/XS.list.length)+'%'}
function xNextBtn(){return `<div class=xm-next><button class="btn primary big" onclick="XS.i++;xShow()">${XS.i+1>=XS.list.length?'See results':'Next →'}</button></div>`}
function xEnd(){const p=XS.max?Math.round(100*XS.pts/XS.max):0;const all=xBest();const old=all[XS.m]||{pct:0,streak:0};const nb=p>old.pct;
  all[XS.m]={pct:Math.max(p,old.pct),streak:Math.max(XS.bs,old.streak)};store.set('xbest',all);const m=XS.m,ids=[...new Set(XS.missIds)];
  $('#xhost').innerHTML=`<div class="xm-end"><div class=xm-trophy>${p>=90?'🏆':p>=70?'⭐':'💪'}</div><h2>${XS.pts} / ${XS.max} · ${p}%${nb?' · new best!':''}</h2>
  <p>Longest streak <b>${XS.bs}</b> · ${XS.miss.length?`${XS.miss.length} to review`:'No misses'}</p>
  <div class=xm-endbtn><button class="btn primary" onclick="xStart('${m}')">Play again</button>${ids.length?`<button class=btn onclick="xStart('${m}',${esc(JSON.stringify(ids)).replace(/&quot;/g,"'")})">Redo misses (${ids.length})</button>`:''}<button class=btn onclick="location.hash='home'">Home</button></div></div>
  ${XS.miss.length?`<h3 class=xm-mh>Review your misses</h3><div class=xm-miss>${XS.miss.map(x=>`<div class=xm-mi><span class="pill ${x.ch&&CH[x.ch]?CH[x.ch].cls:''}">${x.ch&&CH[x.ch]?'Ch '+x.ch:'Mixed'}</span><b>${esc(x.q)}</b>${x.you?`<div class=xm-you><span>You</span>${esc(x.you)}</div>`:''}<div class=xm-ans><span>Answer</span>${esc(x.ans)}</div><p>${esc(x.why)}</p><small>${esc(x.src)}</small></div>`).join('')}</div>`:''}`;XS=null}

/* ---------- Priorities ---------- */
const RANKC=['#DC2626','#EA580C','#CA8A04','#0D9488'];
const XASK={act:'Rank the actions · 1 = do first',find:'Rank the findings · 1 = address first',see:'Rank the clients · 1 = see first'};
function prioShow(it){XS.sub={order:[],sh:shuffle([0,1,2,3])};
  $('#xbody').innerHTML=`<div class="xcard xp-sc"><span class="pill ${CH[it.ch].cls}">${CH[it.ch].name}</span><p>${esc(it.sc)}</p><b class=xp-ask>${XASK[it.ask]}</b></div>
  <div class=xp-list id=xplist>${XS.sub.sh.map(k=>`<button class=xp-o data-k=${k} onclick="prioTap(${k})"><em class=xp-rk></em><span>${esc(it.items[k][0])}</span></button>`).join('')}</div>
  <div class=xm-acts><button class=btn onclick="prioClear()">Clear</button><button class="btn primary big" id=xpchk disabled onclick="prioCheck()">Check order</button></div>`}
function prioPaint(){const o=XS.sub.order;document.querySelectorAll('.xp-o').forEach(b=>{const k=+b.dataset.k,r=o.indexOf(k);const e=b.querySelector('.xp-rk');
  e.textContent=r<0?'':r+1;b.classList.toggle('on',r>=0);b.style.setProperty('--rk',r<0?'transparent':RANKC[r])});const c=$('#xpchk');if(c)c.disabled=o.length<4}
function prioTap(k){const o=XS.sub.order,r=o.indexOf(k);if(r>=0)o.splice(r,1);else{o.push(k);if(o.length===3){const last=[0,1,2,3].find(x=>!o.includes(x));o.push(last)}}prioPaint()}
function prioClear(){XS.sub.order=[];prioPaint()}
function prioCheck(){const it=XS.list[XS.i],o=XS.sub.order;let s=0;o.forEach((k,p)=>{if(k===p)s++});const perfect=s===4;xScore(s,4,perfect);
  if(!perfect){XS.missIds.push(it.id);XS.miss.push({ch:it.ch,q:it.sc,you:o.map((k,p)=>`${p+1}. ${it.items[k][0]}`).join('  '),ans:it.items.map((x,p)=>`${p+1}. ${x[0]}`).join('  '),why:it.rule,src:it.src})}
  $('#xbody').innerHTML=`<div class="xcard xp-sc"><span class="pill ${CH[it.ch].cls}">${CH[it.ch].name}</span><p>${esc(it.sc)}</p></div>
  <div class="xm-verdict ${perfect?'ok':s>=2?'mid':'no'}"><b>${perfect?'Perfect order':`${s} of 4 in the right spot`}</b><span>${esc(it.rule)}</span></div>
  <ol class=xp-res>${it.items.map((x,p)=>{const y=o.indexOf(p);return `<li class="${y===p?'ok':'no'}" style="--rk:${RANKC[p]}"><em>${p+1}</em><div><b>${esc(x[0])}</b><span class=xp-you>${y===p?'✓ You ranked it '+(y+1):'✗ You ranked it '+(y+1)}</span><p>${esc(x[1])}</p></div></li>`}).join('')}</ol>
  <p class=xm-src>Source: ${esc(it.src)}</p>${xNextBtn()}`}

/* ---------- Cascades ---------- */
function cascShow(it){const cards=shuffle([...it.steps.slice(1).map((t,k)=>({t,k:k+1})),{t:it.decoy[0],k:-1}]);XS.sub={pos:1,mis:0,wrong:[],cards,done:false};
  $('#xbody').innerHTML=`<div class="xcard xc-top"><span class="pill ${CH[it.ch].cls}">${CH[it.ch].name}</span><h3>${esc(it.t)}</h3><small>Tap the next card in the chain. ${it.steps.length-1} steps + 1 decoy.</small></div>
  <div class=xc-grid><ol class=xc-chain id=xcchain>${it.steps.map((s,k)=>`<li class="xc-slot${k===0?' fill if':''}" data-k=${k}><em>${k===0?'IF':'THEN'}</em><span>${k===0?esc(s):'?'}</span></li>`).join('')}</ol>
  <div><div class=xc-msg id=xcmsg aria-live=polite>Which happens next?</div><div class=xc-pool id=xcpool>${cards.map((c,i)=>`<button class=xc-card data-i=${i} onclick="cascTap(${i})">${esc(c.t)}</button>`).join('')}</div></div></div><div id=xcrev></div>`}
function cascTap(i){const it=XS.list[XS.i],S=XS.sub;if(S.done)return;const c=S.cards[i],b=document.querySelector(`.xc-card[data-i="${i}"]`);if(!b||b.disabled)return;const msg=$('#xcmsg');
  if(c.k===S.pos){b.disabled=true;b.classList.add('used');const sl=document.querySelector(`.xc-slot[data-k="${S.pos}"]`);sl.classList.add('fill','pop');sl.querySelector('span').textContent=c.t;S.pos++;
    msg.textContent=S.pos<it.steps.length?'✓ Yes. What follows?':'✓ Chain complete';msg.className='xc-msg ok';if(S.pos>=it.steps.length)cascDone()}
  else{S.mis++;S.wrong.push(c.t);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');msg.className='xc-msg no';msg.textContent=c.k<0?'✗ Not next. Ask: does this card belong in this chain at all?':'✗ Not next: that step comes later.'}}
function cascDone(){const it=XS.list[XS.i],S=XS.sub;S.done=true;const m=it.steps.length-1,s=Math.max(0,m-S.mis);xScore(s,m,S.mis===0);
  if(S.mis){XS.missIds.push(it.id);XS.miss.push({ch:it.ch,q:it.t,you:`${S.mis} wrong tap${S.mis>1?'s':''}: ${[...new Set(S.wrong)].join(' · ')}`,ans:it.steps.join(' → '),why:'Decoy: '+it.decoy[0]+'. '+it.decoy[1],src:it.src})}
  document.querySelectorAll('.xc-card').forEach(b=>{b.disabled=true;if(S.cards[+b.dataset.i].k<0)b.classList.add('decoy')});
  $('#xcrev').innerHTML=`<div class="xm-verdict ${S.mis===0?'ok':S.mis<=2?'mid':'no'}"><b>${S.mis===0?'Clean chain':`${S.mis} wrong tap${S.mis>1?'s':''}`}</b><span>${s} / ${m} points</span></div>
  <div class="xcard xc-rev"><div class=xc-decoy><b>Decoy:</b> ${esc(it.decoy[0])}. ${esc(it.decoy[1])}</div><h4>Then the nurse…</h4><ul>${it.act.map(a=>`<li>${esc(a)}</li>`).join('')}</ul><p class=xm-src>Source: ${esc(it.src)}</p></div>${xNextBtn()}`;
  $('#xcrev').scrollIntoView({behavior:'smooth',block:'start'})}

/* ---------- Hard stops ---------- */
function stopShow(it){const r=it.r;XS.sub={done:false};
  $('#xbody').innerHTML=`<div class=xs-stage><div class=xs-deck><div class=xs-ghost></div><div class=xs-ghost g2></div>
  <div class=xs-card id=xscard tabindex=0><span class="pill ${CH[r[1]].cls}">${CH[r[1]].name}</span><b class=xs-q>Would you do this?</b><p>${esc(r[3])}</p><small class=xs-hint>← swipe Hard stop · Safe swipe →</small>
  <i class="xs-lean l">✋ HARD STOP</i><i class="xs-lean r">✓ SAFE</i></div></div></div>
  <div class=xs-btns><button class="xs-b stop" onclick="stopDecide(1)"><i>✋</i>Hard stop</button><button class="xs-b safe" onclick="stopDecide(0)"><i>✓</i>Safe</button></div><div id=xsrev></div>`;
  stopSwipe($('#xscard'))}
function stopSwipe(el){let x0=null,dx=0;el.addEventListener('pointerdown',e=>{if(XS.sub.done)return;x0=e.clientX;dx=0;el.setPointerCapture(e.pointerId);el.style.transition='none'});
  el.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`;el.dataset.lean=dx<-30?'l':dx>30?'r':''});
  const up=()=>{if(x0==null)return;x0=null;el.style.transition='';if(Math.abs(dx)>80)stopDecide(dx<0?1:0);else{el.style.transform='';el.dataset.lean=''}dx=0};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
function stopDecide(v){if(!XS||XS.m!=='stops'||XS.sub.done)return;XS.sub.done=true;const r=XS.list[XS.i].r,ok=v===r[4];xScore(ok?1:0,1,ok);
  if(!ok){XS.missIds.push(r[0]);XS.miss.push({ch:r[1],q:r[3],you:v?'Hard stop':'Safe',ans:r[4]?'Hard stop':'Safe',why:r[5],src:r[6]})}
  const el=$('#xscard');el.style.transition='transform .35s, opacity .35s';el.style.transform=`translateX(${v?-1:1}*0px)`;el.classList.add('out',v?'gl':'gr');
  document.querySelectorAll('.xs-b').forEach(b=>b.disabled=true);
  $('#xsrev').innerHTML=`<div class="xm-verdict ${ok?'ok':'no'}"><b>${ok?'Correct':'Not quite'}: ${r[4]?'✋ Hard stop':'✓ Safe to do'}</b><span>You chose ${v?'Hard stop':'Safe'}</span></div>
  <div class="xcard xs-why"><p>${esc(r[5])}</p><p class=xm-src>Source: ${esc(r[6])}</p></div>${xNextBtn()}`}
document.addEventListener('keydown',e=>{if(!XS||XS.m!=='stops'||XS.sub.done)return;if(e.key==='ArrowLeft')stopDecide(1);else if(e.key==='ArrowRight')stopDecide(0)});

/* ---------- Cue match ---------- */
const PAIRC=['#2563EB','#DB2777','#0D9488','#D97706','#7C3AED','#DC2626'];
function cueShow(it){XS.sub={sel:null,side:null,done:{},mis:0,wrong:[],cu:shuffle([0,1,2,3,4,5]),co:shuffle([0,1,2,3,4,5]),n:0};
  $('#xbody').innerHTML=`<div class="xcard xq-top"><span class="pill ${it.ch==='mix'?'':CH[it.ch].cls}">${it.ch==='mix'?'Mixed chapters':CH[it.ch].name}</span><h3>${esc(it.t)}</h3><small>Tap a cue, then the condition it points to.</small></div>
  <div class=xq-grid><div><h4 class=xq-h>Cues</h4><div class=xq-col>${XS.sub.cu.map(k=>`<button class="xq-b cue" data-k=${k} onclick="cueTap('cue',${k})">${esc(it.pairs[k][0])}</button>`).join('')}</div></div>
  <div><h4 class=xq-h>Conditions</h4><div class="xq-col xq-conds">${XS.sub.co.map(k=>`<button class="xq-b cond" data-k=${k} onclick="cueTap('cond',${k})">${esc(it.pairs[k][1])}</button>`).join('')}</div></div></div>
  <div class=xc-msg id=xqmsg aria-live=polite>0 of 6 matched</div><div id=xqrev></div>`}
function cueTap(side,k){const S=XS.sub,it=XS.list[XS.i];if(S.done[k]&&true&&document.querySelector(`.xq-b.${side}[data-k="${k}"]`).classList.contains('lock'))return;
  if(S.sel==null||S.side===side){S.sel=k;S.side=side;document.querySelectorAll('.xq-b').forEach(b=>b.classList.toggle('sel',b.classList.contains(side)&&+b.dataset.k===k));return}
  const cue=side==='cue'?k:S.sel,cond=side==='cond'?k:S.sel;const bc=document.querySelector(`.xq-b.cue[data-k="${cue}"]`),bd=document.querySelector(`.xq-b.cond[data-k="${cond}"]`);
  document.querySelectorAll('.xq-b').forEach(b=>b.classList.remove('sel'));S.sel=null;S.side=null;const msg=$('#xqmsg');
  if(cue===cond){S.done[cue]=1;const col=PAIRC[S.n%6];S.n++;[bc,bd].forEach(b=>{b.classList.add('lock');b.style.setProperty('--pc',col);b.disabled=true});msg.className='xc-msg ok';msg.textContent=`✓ Match · ${S.n} of 6`;if(S.n===6)cueDone()}
  else{S.mis++;S.wrong.push([cue,cond]);[bc,bd].forEach(b=>{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')});msg.className='xc-msg no';msg.textContent=`✗ Not a match · ${S.n} of 6`}}
function cueDone(){const it=XS.list[XS.i],S=XS.sub;const s=Math.max(0,6-S.mis);xScore(s,6,S.mis===0);
  if(S.mis){XS.missIds.push(it.id);const seen=new Set();S.wrong.forEach(([c,d])=>{if(seen.has(c))return;seen.add(c);const p=it.pairs[c];XS.miss.push({ch:it.ch==='mix'?'':it.ch,q:p[0],you:it.pairs[d][1],ans:p[1],why:p[2],src:p[3]})})}
  $('#xqrev').innerHTML=`<div class="xm-verdict ${S.mis===0?'ok':S.mis<=2?'mid':'no'}"><b>${S.mis===0?'All six, no misses':`${S.mis} wrong match${S.mis>1?'es':''}`}</b><span>${s} / 6 points</span></div>
  <div class="xcard xq-rev">${it.pairs.map((p,k)=>`<div class=xq-ri><b>${esc(p[0])}</b><span class=xq-arrow>→ ${esc(p[1])}</span><p>${esc(p[2])} <small>${esc(p[3])}</small></p></div>`).join('')}</div>${xNextBtn()}`;
  $('#xqrev').scrollIntoView({behavior:'smooth',block:'start'})}

/* ---------- Routes ---------- */
['prio','cascade','stops','cue'].forEach(m=>{VIEWS[m]=()=>xView(m);VIEWS[m].after=()=>xIntro(m)});
