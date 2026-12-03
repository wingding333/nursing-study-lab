/* ---------- Extra study modes: Priorities (#prio), Cascades (#cascade), Hard stops (#stops), Cue match (#cue) ----------
   Facts from guide_ch50/51/21 + slides; "Std" = standard nursing knowledge (not on slides). */

/* PRIORITIES: items are listed in the CORRECT order. [text, why-this-position]. ask: act | find | see. fx = tested fact (audit). */
const XPRIO=[
{id:'p01',ch:'50',tp:'b5',ask:'act',fx:'Active variceal bleed order: airway → volume → octreotide → banding',sc:'Mr. Rautio, 58, has cirrhosis and just vomited about 300 mL of bright red blood. He is drowsy. HR 124, BP 86/50, RR 24.',
 items:[['Turn him to his side and suction the oral airway','A drowsy client vomiting blood can aspirate it. Airway comes before volume.'],
  ['Insert two large-bore IVs and start prescribed blood','BP 86/50 with HR 124 is hypovolemic shock from a variceal bleed; replace volume through large-bore IVs (S48).'],
  ['Start the prescribed IV octreotide infusion','Octreotide vasoconstricts and lowers portal pressure (S44). It needs the IV access from step 2.'],
  ['Prepare him for endoscopic variceal banding','Banding (EVL) ligates the bleeding vein (S45), the definitive fix once airway and circulation are supported.']],
 rule:'ABCs: airway → circulation → drug → definitive procedure (order Std)',src:'Ch 50 S43–48'},
{id:'p03',ch:'50',tp:'b4',ask:'find',fx:'HE: airway > infection (a precipitant) > expected asterixis > routine request',sc:'Mr. Tavita, 66, is on day 2 of treatment for hepatic encephalopathy. The night nurse lists four things to follow up.',
 items:[['Snoring respirations and SpO₂ 88% while asleep','An airway/breathing problem in a client with lowered LOC outranks every other finding.'],
  ['Temp 38.4 °C (101.1 °F) and cloudy, foul urine in the Foley bag','Infection is a trigger that worsens encephalopathy (S22). Report for cultures and antibiotics.'],
  ['Wrist flapping when his arms are held out','Asterixis is expected in Stage II (S20). Document and trend it.'],
  ['Asking for a snack at 0300','A routine request, handled after the clinical findings. Moderate protein is allowed (S36).']],
 rule:'ABCs → precipitating cause you can treat → expected finding → routine',src:'Ch 50 S20–22, 36'},
{id:'p04',ch:'50',tp:'b6',ask:'find',fx:'Post-paracentesis: hypotension (fluid shift) outranks leak, pain, expected weight loss',sc:'Ms. Okoro, 54, had 5 L of ascitic fluid removed by paracentesis one hour ago.',
 items:[['BP 86/48 mm Hg, down from 124/72; HR 118','Fluid shifts from the vessels back into the abdomen → hypovolemia. Be ready to give IV albumin (S41).'],
  ['Clear fluid soaking through the puncture dressing','The site is checked for leakage after catheter removal (S41). Continued loss adds to the volume deficit.'],
  ['Tenderness rated 3/10 at the puncture site','Mild, expected discomfort; treat after the unstable findings.'],
  ['Weight 3.9 kg lower than before the procedure','Weight loss is the expected sign of success (S41, 88–89). Document it.']],
 rule:'Unstable vital signs → active fluid loss → comfort → expected result',src:'Ch 50 S39–41, 88–89'},
{id:'p06',ch:'50',tp:'b1',ask:'see',fx:'Liver unit triage: active bleed > early withdrawal (6–8 h) > drug-alcohol interaction question > stable',sc:'At 0700 on a hepatology step-down unit, the night nurse hands off four clients who are all awake and talking.',
 items:[['Mr. Asp, cirrhosis, vomited bright red blood 5 minutes ago','Variceal hemorrhage is a life-threatening emergency that leads to hypovolemic shock (S43).'],
  ['Mr. Lund, admitted last night, now 7 hours from his last drink with new hand tremors','Tremors begin 6–8 hr after the last drink (S30). Score CIWA-Ar and medicate before DTs develop.'],
  ['Ms. Kirwan, chronic hep B on entecavir, asks if wine with dinner is fine','Entecavir has a serious interaction with alcohol (S76). Teach before discharge; no physiologic threat now.'],
  ['Mr. Haugen, compensated cirrhosis, waiting for his discharge papers','Stable; complete discharge after the others.']],
 rule:'Active emergency → impending emergency → teaching that prevents harm → stable',src:'Ch 50 S30, 43, 76'},
{id:'p07',ch:'50',tp:'b1',ask:'find',fx:'Lactulose: overdose (dehydration, hypokalemia) > inadequate effect > common GI effect > taste',sc:'Ms. Brenner, 60, takes lactulose 30 mL four times daily for hepatic encephalopathy. The nurse reviews her day.',
 items:[['8 watery stools today, BP 92/54, K⁺ 2.9 mEq/L (3.5 to 5.0)','Too many stools → dehydration and hypokalemia, which both worsen encephalopathy (Std). Report and hold per order.'],
  ['1 hard stool in 24 hours and more drowsy than yesterday','The goal is 2–3 soft stools/day and less confusion (S24). The dose is not working: report.'],
  ['Bloating and mild abdominal cramping','Common lactulose effect (Std). Monitor.'],
  ['Says the syrup is too sweet to swallow','Mix with juice or water (Std). Preference issue, handled last.']],
 rule:'Harm from the drug → drug not working → side effect → preference',src:'Ch 50 S24; Std'},
{id:'p10',ch:'51',tp:'b27',ask:'find',fx:'Whipple POD 2: pulmonary > hemorrhage > glucose > early wound sign',sc:'Ms. Quintero, 67, is on postoperative day 2 after a Whipple procedure. The nurse finishes the 0800 assessment.',
 items:[['SpO₂ 89% on 2 L, crackles at both bases, RR 28','Pulmonary complications (atelectasis, pneumonia, PE, ARDS) are listed after a Whipple (S73). Breathing first.'],
  ['BP 96/58 (was 128/74), HR 112, more restless','Early hemorrhage at an anastomosis (S72, 74). Circulation next.'],
  ['Blood glucose 252 mg/dL (74 to 106 mg/dL)','Unstable diabetes; check glucose often (S73–74). Treat per protocol.'],
  ['Pink skin 0.5 cm along the incision edges, no drainage','Monitor for wound infection (temperature, redness, induration) (S74); not urgent yet.']],
 rule:'Breathing → circulation → metabolic → monitor',src:'Ch 51 S72–74'},
{id:'p11',ch:'51',tp:'b24',ask:'see',fx:'Pancreatic cancer + VTE (possible PE) first; then post-Whipple bleeding; then hyperglycemia; then stable pain',sc:'A charge nurse on a surgical oncology floor rounds after the 1500 shift report.',
 items:[['Mr. Pyle, pancreatic adenocarcinoma, sudden dyspnea and sharp chest pain','VTE is a common complication of the hypercoagulable state (S58–59). Possible pulmonary embolism.'],
  ['Ms. Ruel, day 1 after Whipple, 150 mL bright red drain output in the last hour','Hemorrhage at an anastomosis (S70, 72).'],
  ['Mr. Dorn, chronic pancreatitis, new thirst and polyuria, glucose 288 mg/dL','Endocrine loss → diabetes (S49–50). Needs treatment but is less immediate.'],
  ['Ms. Faye, cholecystitis, asking for scheduled pain medication, pain 6/10','Stable; give the due analgesic after the higher-acuity clients.']],
 rule:'Possible PE → hemorrhage → hyperglycemia → stable pain',src:'Ch 51 S49–50, 58–59, 70–72'},
{id:'p12',ch:'51',tp:'b14',ask:'find',fx:'Cholecystitis: cholangitis/sepsis signs > leukocytosis > typical referred pain > dyspepsia',sc:'Ms. Ilic, 52, is in the ED with RUQ pain that began after a fried dinner. The nurse sorts the findings.',
 items:[['Temp 39.4 °C (102.9 °F), new yellow sclera and confusion','Fever, jaundice and confusion suggest an infected, obstructed duct (cholangitis/sepsis, Std). Report now.'],
  ['WBC 14,800/mm³ (5,000 to 10,000/mm³)','↑WBC fits cholecystitis (S16); it supports the diagnosis and antibiotic need.'],
  ['Pain 7/10 radiating to the right scapula','Classic referred pain (S13). Treat pain, but it is expected.'],
  ['Belching and fullness after fatty meals for months','Dyspepsia and eructation are typical history (S12, 14).']],
 rule:'Systemic infection → abnormal lab → expected pain → history',src:'Ch 51 S12–16; cholangitis Std'},
{id:'p13',ch:'51',tp:'b17',ask:'find',fx:'Lap chole PACU-to-floor: shock > bile leak > poor deep breathing > expected CO₂ shoulder pain',sc:'Mr. Esko, 48, returned to the floor 3 hours after a laparoscopic cholecystectomy.',
 items:[['BP 90/50, HR 120, cool clammy skin','Possible internal bleeding: circulation first (Std).'],
  ['Green-brown drainage on the umbilical port dressing','Bile-colored drainage suggests a bile leak (Std). Report.'],
  ['Refuses to deep breathe because the incisions hurt','Medicate, then cough and deep breathe with splinting (S23). Prevents atelectasis.'],
  ['Right shoulder ache 5/10','Referred pain from CO₂ insufflation is expected: heat and ambulation (S21).']],
 rule:'Shock → leak → pulmonary prevention → expected pain',src:'Ch 51 S21–23; Std'},
{id:'p14',ch:'51',tp:'b16',ask:'act',fx:'Biliary drain output stops: check kinks/bag below site → flush per order → notify → document',sc:'Ms. Varga-Holt, 74, has an external biliary drain. Output was 300 mL yesterday and 20 mL this shift. She is afebrile and comfortable.',
 items:[['Trace the tubing for kinks and confirm the bag hangs below the insertion site','Check simple mechanical causes first; the bag must stay below the site for gravity drainage (S20).'],
  ['Flush the drain with sterile saline only if a flush order exists','The slide allows flushing per order (S20). Technique is gentle forward flow (Std).'],
  ['Notify the provider that drainage is still reduced','Reduced drainage means the drain is no longer working (S20).'],
  ['Record the amount and color in the chart','Document after the problem is addressed.']],
 rule:'Equipment → prescribed fix → escalate → document',src:'Ch 51 S20; Std'},
{id:'p15',ch:'21',tp:'b33',ask:'act',fx:'Circumferential full-thickness extremity burn with failing distal perfusion: assess circulation → relieve constriction and elevate → prepare for escharotomy → monitor after',sc:'Mr. Arkwright, 34, has a circumferential full-thickness burn around his right forearm. The hand is now cool and pale and he reports numbness and deep aching.',
 items:[['Check distal pulses, color, sensation and capillary refill in the hand','Assess the threatened circulation first; tight circumferential eschar can cut off perfusion as edema builds (Std).'],
  ['Remove any rings and constricting items and elevate the arm','Simple measures reduce venous congestion and pressure while the surgeon is contacted (Std).'],
  ['Notify the surgeon and prepare for an escharotomy','Escharotomy incises the constricting eschar to restore circulation to the limb (S146, Std).'],
  ['After the escharotomy, monitor the limb for bleeding and recheck pulses','Post-procedure the nurse confirms perfusion is restored and watches the incision (Std).']],
 rule:'Circulation threat under a circumferential burn: assess → relieve/elevate → escharotomy → monitor after',src:'Ch 21 S146 (Std)'},
{id:'p16',ch:'21',tp:'b45',ask:'see',fx:'Burn unit: sepsis signs (S146) > low urine output > premedication timing > body image',sc:'At 1900 on a burn unit, a nurse takes over four clients with burns over 50% TBSA.',
 items:[['Mr. Kade, day 4: temp 35.6 °C (96.1 °F), HR 132, new confusion, needing more fluid','Temperature instability, tachycardia and rising fluid needs are sepsis signs in burns (S146).'],
  ['Ms. Orr, hour 20: urine output 22 mL/hr for 2 hours (goal at least 35 mL/hr)','Below 0.5 mL/kg/hr: perfusion is falling. Titrate fluids per protocol (Std; S147).'],
  ['Mr. Tull, day 6: dressing change in 45 minutes, not yet premedicated','Premedicate before wound care (Std). Time-sensitive comfort.'],
  ['Mr. Bix, day 10: tearful, refusing to look at his hands','Body image changes need emotional support (S126); not physiologically unstable.']],
 rule:'Sepsis → perfusion → time-sensitive comfort → psychosocial',src:'Ch 21 S126, 146–147'},
{id:'p17',ch:'21',tp:'b29',ask:'act',fx:'After incontinence on Stage 1 skin: cleanse → barrier → offload → RDN',sc:'Mrs. Toivonen, 82, Braden score 11, was just found incontinent of stool. Her sacrum has non-blanchable redness.',
 items:[['Cleanse with warm water and mild soap, then pat dry','Clean as soon as soiled; don\'t scrub; pat dry (S11). Stool on skin drives MASD.'],
  ['Apply a dimethicone or zinc oxide barrier','Moisture barrier after cleansing (S11).'],
  ['Reposition her to a 30° lateral tilt off the sacrum','Offload the Stage 1 area; 30° tilt, not 90° (S10).'],
  ['Request a dietitian (RDN) consult','Nutrition improves pressure tolerance (S9) but is not urgent right now.']],
 rule:'Remove the irritant → protect → offload → long-term risk',src:'Ch 21 S9–11, 20'},
{id:'p18',ch:'21',tp:'b43',ask:'act',fx:'Home scald first aid: stop the burning (cool running water) → remove rings → cover → get care (Std)',sc:'A nurse at a neighbor\'s home finds Mr. Pellow, 70, who spilled boiling soup on his forearm 1 minute ago. The skin is red and blistering; he wears a wristwatch and a ring.',
 items:[['Hold the forearm under cool running water','Stop the burning process first (Std). Never ice: it deepens the injury.'],
  ['Remove the watch and ring before swelling starts','Edema follows capillary leak (S118); jewelry becomes a tourniquet (Std).'],
  ['Cover the area loosely with a clean, dry cloth','Protects the open blisters from contamination (Std).'],
  ['Arrange for him to be seen today','Scalds are common in older adults (S134); blistered skin needs evaluation.']],
 rule:'Stop the burn → prevent constriction → protect → refer',src:'Ch 21 S118, 134; first aid Std'},
{id:'p19',ch:'21',tp:'b37',ask:'act',fx:'Suspected CO poisoning: 100% O₂ NRB → COHb level → cardiac monitor → detector teaching',sc:'Mr. Dace, 45, was found in his garage with the car running. He has a headache and nausea. SpO₂ reads 99%.',
 items:[['Apply 100% oxygen by non-rebreather mask','CO binds hemoglobin in place of O₂ (S135). Oxygen shortens its half-life (Std).'],
  ['Draw a COHb level','SpO₂ reads falsely normal in CO poisoning (Std). COHb grades severity (S136).'],
  ['Place him on a cardiac monitor','Moderate poisoning brings dysrhythmias and ST depression (S136).'],
  ['Teach about CO detectors before discharge','Detectors checked every 6 months (S152). Prevention, done last.']],
 rule:'Treat → measure → monitor → prevent',src:'Ch 21 S135–136, 152; Std'},
{id:'p20',ch:'21',tp:'b35',ask:'see',fx:'Phone triage: airway (anaphylaxis) > sight (ophthalmic zoster) > possible melanoma > contact dermatitis',sc:'A dermatology clinic nurse returns four phone messages left over the lunch hour.',
 items:[['Hives after a bee sting; lips swelling, throat feels tight','Airway swelling is anaphylaxis (Std). Call 911 / emergency care now.'],
  ['Shingles rash on the forehead and nose tip; eye pain, blurred vision','Zoster near the eye risks eye infection (S83). Same-day care; antivirals within 72 hr.'],
  ['A mole on the upper back grew and bled this week','Sudden change in size or bleeding is suspicious for melanoma (S163). Prompt appointment.'],
  ['Itchy streaks of blisters on both forearms after gardening','Linear vesicles = contact dermatitis (S59). Home care advice.']],
 rule:'Airway → sight → cancer → comfort',src:'Ch 21 S56, 59, 83, 163; anaphylaxis Std'},
{id:'p21',ch:'21',tp:'b38',ask:'find',fx:'Burn resuscitation hour 3: airway edema > low urine output > tachycardia (trend) > thirst (expected)',sc:'Mr. Duquette, 80 kg, is in hour 3 of Parkland resuscitation for a 40% TBSA flame burn.',
 items:[['New hoarse voice and drooling','Airway edema develops during fluid resuscitation (S120, 145). Prepare for intubation.'],
  ['Urine output 15 mL/hr (goal at least 40 mL/hr)','Under-resuscitated: titrate fluids up (Std; S147).'],
  ['HR 126/min','Expected with hypovolemia and the stress response (S119, 124); trend it.'],
  ['Asks for water because he is very thirsty','Thirst is an expected compensatory finding (S125).']],
 rule:'Airway → perfusion → trend → expected',src:'Ch 21 S119–125, 145, 147'},
{id:'p22',ch:'21',tp:'b35',ask:'act',fx:'Extensive drug eruption: notify/stop drug → fluids & temperature → soothing care → allergy teaching',sc:'Ms. Selby, 58, started a new antibiotic 6 days ago. Bright red macules now cover her trunk, arms and thighs. Temp 35.9 °C (96.6 °F), oral intake poor.',
 items:[['Notify the provider so the antibiotic can be stopped','A drug eruption clears only after the drug is stopped (S61).'],
  ['Encourage fluids and keep her warm with blankets','Extensive eruptions can cause dehydration and hypothermia (S61).'],
  ['Apply cool, moist compresses to the itchiest areas','Comfort care (S62). Limit the area cooled so she does not lose more heat.'],
  ['Teach her to report this antibiotic as an allergy','Prevents re-exposure; done once she is stable.']],
 rule:'Remove the cause → protect fluids and temperature → comfort → teach',src:'Ch 21 S61–62'},
{id:'p23',ch:'21',tp:'b31',ask:'find',fx:'POD 5 incision: dehiscence > infection signs > tenderness > expected scant drainage',sc:'Ms. Hale-Ito, 63, is on postoperative day 5 after abdominal surgery. The nurse inspects the incision.',
 items:[['She felt "something give" and pink fluid is soaking the gown','A sudden increase in serosanguineous drainage precedes dehiscence (S28). Act now.'],
  ['Redness 2 cm beyond both edges with warmth and fluctuance','Erythema more than 1 cm each side and fluctuance are infection signs (S46).'],
  ['Mild tenderness along well-approximated edges','Expected for day 5; keep assessing q24h (S46).'],
  ['A scant serosanguineous spot on the gauze','Small amounts are expected (S28).']],
 rule:'Dehiscence → infection → expected tenderness → expected drainage',src:'Ch 21 S28, 46'},
{id:'p24',ch:'51',tp:'b23',ask:'find',fx:'On pancrelipase: hyperglycemia > persistent steatorrhea (dose) > weight trend > lip irritation',sc:'Mr. Rojek, 61, has chronic pancreatitis and takes pancrelipase. At his clinic visit the nurse reviews his log.',
 items:[['Glucose 312 mg/dL (74 to 106) with constant thirst','Endocrine loss → diabetes (S49–50). Most urgent physiologically.'],
  ['Still 5 greasy, floating stools per day despite every dose','Effective therapy means fewer, less fatty stools (S46, 55). The dose or timing needs review.'],
  ['Weight down 1.5 kg over the last 2 weeks','Trend; tied to ongoing malabsorption (S45).'],
  ['Sore, red corners of the mouth','Enzymes irritate mucosa; wipe the lips (Std).']],
 rule:'Metabolic → therapy failing → trend → local irritation',src:'Ch 51 S45–46, 49–50, 55; Std'}
];

/* CASCADES: steps in order (step 0 = the IF trigger, shown). decoy = [text, why it doesn't belong]. fx = tested chain. */
const XCASC=[
{id:'c01',ch:'50',tp:'b5',fx:'Portal HTN → varices → rupture → shock',t:'Portal hypertension → variceal rupture',
 steps:['Fibrotic bands replace liver tissue and block blood flow','Portal vein pressure climbs from about 3 to ≥10 mm Hg','Esophageal veins distend into thin-walled varices','Vomiting or straining raises abdominal pressure','A varix ruptures: hematemesis or melena','Hypovolemic shock'],
 decoy:['Blood backs into the spleen → thrombocytopenia','True result of portal hypertension (S13–15), but it is a side branch; it does not lead to the rupture.'],
 act:['Protect the airway: side-lying, suction (Std)','Two large-bore IVs; PRBCs, FFP, platelets as prescribed (S48)','Octreotide or vasopressin to lower portal pressure (S44)','Prepare for banding or sclerotherapy; TIPS or balloon tamponade if those fail (S45–47)'],
 src:'Ch 50 S3, 12–14, 43–48'},
{id:'c02',ch:'50',tp:'b4',fx:'GI bleed protein load → ammonia → HE',t:'GI bleed → hepatic encephalopathy',
 steps:['A GI bleed puts a large protein load in the gut','Gut bacteria break the protein down into ammonia','The failing liver cannot convert ammonia to urea','Ammonia rises in the blood and reaches the brain','Confusion, disorientation, asterixis'],
 decoy:['Kidneys sense low volume and hold sodium','That is the hepatorenal pathway (S25), not how ammonia reaches the brain.'],
 act:['Lactulose 30 mL up to 4×/day; goal 2–3 soft stools/day (S24)','Stop the bleed; limit opioids and sedatives (S22, 36)','Correct potassium and fluid deficits (S22)','Neuro checks; fall and seizure precautions (Std)'],
 src:'Ch 50 S17–24, 36'},
{id:'c03',ch:'50',tp:'b3',fx:'Ascites/splanchnic pooling → renal vasoconstriction → HRS',t:'Ascites → hepatorenal syndrome',
 steps:['Advanced cirrhosis with tense ascites','Blood pools in dilated splanchnic vessels; fluid is lost to ascites','The kidneys sense low effective circulating volume','Intense renal vasoconstriction lowers kidney perfusion','Urine <500 mL/24 hr, rising BUN and creatinine, low urine sodium'],
 decoy:['The kidney tubules are structurally destroyed','In hepatorenal syndrome the kidneys are structurally normal; the failure is from vasoconstriction (Std).'],
 act:['Strict I&O and daily weight (S29)','Report urine <500 mL/24 hr; BUN (10 to 20 mg/dL) and creatinine (0.6 to 1.2 mg/dL) rising (S25)','Avoid nephrotoxic drugs (Std)','Know the prognosis is poor; it is often the cause of death (S25)'],
 src:'Ch 50 S25; mechanism Std'},
{id:'c04',ch:'50',tp:'b6',fx:'Large-volume tap → fluid shift → hypotension → albumin',t:'Large paracentesis → hypotension',
 steps:['Large-volume paracentesis removes protein-rich fluid','Abdominal pressure drops while plasma oncotic pressure stays low','Fluid shifts out of the vessels back into the abdomen','Intravascular volume falls','Hypotension and tachycardia'],
 decoy:['Body weight rises after the procedure','Weight should fall after paracentesis; that is the sign of success (S41, 88–89).'],
 act:['Vital signs and weight before and after (S39, 41)','Give IV albumin as prescribed to hold fluid in the vessels (S41; why = Std)','Bed rest; check the dressing for leakage (S41)','A substantial BP drop is shock, not success: report it (S88–89)'],
 src:'Ch 50 S39–41, 88–89'},
{id:'c05',ch:'51',tp:'b19',fx:'Fatty meal → GB contraction → lodged stone → spasm → colic',t:'Fatty meal → biliary colic',
 steps:['A high-fat or high-volume meal','The gallbladder contracts to release bile','A stone lodges in the cystic duct','The duct spasms trying to push the stone through','Severe colic with tachycardia, pallor, diaphoresis'],
 decoy:['CO₂ irritates the diaphragm → shoulder pain','That is referred pain after laparoscopic surgery (S21), not a step in colic.'],
 act:['Assess for shock (S24)','Notify the provider or RRT and stay with the client (S24)','Keep the HOB flat if shock occurs (S24)','Pain control, rest the gut, IV fluids (S17–19)'],
 src:'Ch 51 S13–14, 17–19, 24; contraction physiology Std'},
{id:'c06',ch:'51',tp:'b15',fx:'Duct obstruction → conjugated bilirubin backs up → jaundice, pruritus, dark urine, clay stools',t:'Bile duct obstruction → jaundice & itching',
 steps:['Repeated stones obstruct the bile duct','Bile cannot drain into the duodenum','Conjugated bilirubin backs up into the blood','Bilirubin deposits in skin and spills into urine','Jaundice, pruritus, dark frothy urine, clay stools'],
 decoy:['Trypsin activates inside the pancreas','That begins pancreatitis (S26), a different cascade.'],
 act:['Priority lab: total bilirubin (S89–90)','Pruritus comfort: stay cool, moisturize, cool compresses (Ch 50 S33)','Check PT/INR: no bile → less vitamin K absorbed (Ch 50 S16)','Prepare for ERCP or surgery to clear the duct (Std)'],
 src:'Ch 51 S7, 15, 89–90'},
{id:'c07',ch:'51',tp:'b20',fx:'Autodigestion → kallikrein vasodilation/leak → third spacing → shock',t:'Pancreatic injury → hypovolemic shock',
 steps:['A gallstone or alcohol injures the pancreas','Trypsin, lipase and elastase activate inside the gland','Kallikrein causes vasodilation and leaky capillaries','Fluid shifts out of the vessels (third spacing)','Hypotension and tachycardia: hypovolemic shock'],
 decoy:['Bile salts deposit in the skin','That is the obstructive-jaundice pathway, not autodigestion.'],
 act:['NPO to rest the gut (S37)','IV fluids; VS q4h or more often (S37)','PCA opioid; fetal position (S36)','Watch RR and breath sounds for effusion/ARDS (S35, 91)'],
 src:'Ch 51 S26–28, 35–37; third spacing Std'},
{id:'c08',ch:'51',tp:'b21',fx:'Fibrosis → ↓lipase/bicarbonate → fat malabsorption → steatorrhea',t:'Chronic pancreatitis → steatorrhea',
 steps:['Years of heavy alcohol use','Inflammation and fibrosis destroy pancreatic tissue','Secretion of lipase and bicarbonate falls','Dietary fat is not digested or absorbed','Pale, bulky, frothy, foul stools; weight loss'],
 decoy:['Islet cells are lost → polyuria and polydipsia','True for chronic pancreatitis (S49–50), but that is the endocrine branch, not the fat-malabsorption chain.'],
 act:['Pancrelipase with every meal and snack (S55)','Do not crush or chew delayed-release forms (S55)','Record stool number and consistency: fewer, less fatty = working (S46)','Monitor glucose for the endocrine loss (S49–50)'],
 src:'Ch 51 S43, 46, 48–50, 55'},
{id:'c09',ch:'21',tp:'b38',fx:'Capillary leak → third spacing → hypovolemia → ↓UO → titrate Parkland',t:'Burn capillary leak → falling urine output',
 steps:['A major burn damages blood vessels','Nearby vessels dilate and leak plasma','Plasma moves into the interstitium (third spacing)','Hypovolemia with hemoconcentration','Kidney perfusion drops → urine output falls'],
 decoy:['Edema fluid returns to the vessels → diuresis','That happens at 48–72 hr when membranes recover (S118), the opposite phase.'],
 act:['Parkland: 4 mL × kg × %TBSA; half in the first 8 hr from the time of the burn (S147)','Lactated Ringer\'s through large-bore IVs (Std)','Hourly urine output; titrate to ≥0.5 mL/kg/hr (Std)','Track HR, BP, LOC; cardiac output is low early (S119)'],
 src:'Ch 21 S118–119, 147'},
{id:'c10',ch:'21',tp:'b32',fx:'Enclosed fire → airway edema → stridor → silent chest = obstruction',t:'Indoor fire → airway obstruction',
 steps:['A fire in an enclosed space','Hot air and smoke reach the upper airway','The trachea and mainstem bronchi swell','Hoarseness, stridor, drooling, wheezes','Wheezes disappear: air can no longer pass'],
 decoy:['CO binds hemoglobin in place of oxygen','CO poisoning happens in the same fire (S135) but is a separate cascade from airway edema.'],
 act:['Place upright and apply oxygen (S145)','Intubate when injury is first suspected; don\'t wait for hypoxia (S145)','Check mouth, nose and throat for soot (S132)','Report any change in breathing at once (S145)'],
 src:'Ch 21 S120, 132, 145'},
{id:'c11',ch:'21',tp:'b37',fx:'CO → COHb → impaired O₂ unloading → neuro decline',t:'Smoke exposure → carbon monoxide poisoning',
 steps:['Incomplete combustion in a closed space','Colorless, odorless CO is inhaled','CO binds hemoglobin in place of O₂ (COHb)','Oxygen cannot unload to the tissues','Headache and confusion, then coma as COHb rises'],
 decoy:['SpO₂ falls in step with the COHb level','Pulse oximetry reads falsely normal in CO poisoning (Std); it does not track COHb.'],
 act:['100% oxygen by non-rebreather (Std)','Order a COHb level; don\'t trust SpO₂ (Std)','Hyperbaric oxygen if severe (Std)','Grade it: 11–20% mild, 21–40% moderate, 41–60% severe (S136)'],
 src:'Ch 21 S135–138'},
{id:'c12',ch:'21',tp:'b29',fx:'HOB >30° → sliding → shear → ischemia → pressure injury',t:'High HOB → shear injury',
 steps:['Head of bed raised above 30°','The client slides down in bed','Skin stays in place while deeper tissue shifts','Vessels stretch and kink → blood supply drops','Ischemia → necrosis → pressure injury'],
 decoy:['Surfaces rub and tear fragile epithelium','That is friction (S4), a separate mechanism from shear.'],
 act:['Keep the HOB at or below 30° (S10)','Use a lift sheet; don\'t drag the client (Std)','30° tilt; turn at least every 2 hr (S10)','Braden within 24 hr; ≤11 = extremely high risk (S12)'],
 src:'Ch 21 S4–7, 10, 12'}
];

/* HARD STOPS: [id, ch, tp, action, stop(1)/safe(0), why, src, fx] */
const XSTOP=[
['s01','21','b29','Massage the reddened area over the sacrum to restore blood flow.',1,'Massaging reddened areas increases the risk for breakdown. Offload and inspect instead.','Ch 21 S11','No massage of reddened areas'],
['s02','21','b29','Place a donut-shaped cushion under the client\'s coccyx in the chair.',1,'Donut pillows damage capillary beds and increase tissue necrosis. Use a tilt-in-space chair with an air-cell cushion.','Ch 21 S10','No donut cushions'],
['s03','21','b29','Leave a bedbound client lying directly on the plastic backing of an incontinence pad.',1,'No skin on plastic: it traps moisture against the skin.','Ch 21 S11','No skin on plastic'],
['s04','21','b29','Scrub the perineal skin firmly to remove dried stool.',1,'Use warm water and mild soap; don\'t scrub; pat dry.','Ch 21 S11','Do not scrub skin during incontinence care'],
['s05','21','b35','Wipe an older adult\'s itchy, dry legs with rubbing alcohol to cool them.',1,'Avoid rubbing alcohol and astringents: they dry the skin further.','Ch 21 S54','Dry-skin teaching: no rubbing alcohol/astringents'],
['s06','21','b43','Put an ice pack directly on a fresh scald to stop the pain.',1,'Ice causes further tissue injury and heat loss. Use cool running water (Std).','Std','No ice on burns'],
['s07','21','b43','Give IM morphine to a client in the emergent phase of a 35% TBSA burn.',1,'Absorption from muscle is unreliable with fluid shifts; give opioids IV.','Std (S144 comfort with analgesics)','Burn analgesia route: IV, not IM'],
['s08','21','b34','Flush a chemical splash on the skin with large amounts of running water.',0,'Remove contaminated clothing and flush with large amounts of water.','Std (Ch 21 S127)','Chemical burn first action: flush with water'],
['s09','21','b40','Teach a client with MRSA to soak in a tub bath each day.',1,'Shower (not bathe) daily with antibacterial soap.','Ch 21 S79','MRSA home: shower, not bath'],
['s10','21','b40','Disinfect MRSA-exposed surfaces with bleach water mixed fresh each day.',0,'1 tablespoon bleach to 1 quart water, mixed daily.','Ch 21 S80','MRSA home: daily bleach solution'],
['s11','21','b40','Have a traveler set her suitcase on the hotel bed to check it for bedbugs.',1,'Keep luggage on a rack away from the bed; inspect box-spring crevices.','Ch 21 S93','Bedbug prevention: luggage rack, not bed'],
['s12','21','b40','Place a client with toxic epidermal necrolysis in reverse isolation with sterile handling.',0,'TEN care is managed like a burn: ICU/burn unit, sterile handling, reverse isolation.','Ch 21 S174','TEN: reverse isolation'],
['s13','21','b30','Start electrical stimulation on a leg wound with a skin cancer at its edge.',1,'E-stim is not used with skin cancer in or near the wound (or a pacemaker or a wound over the heart).','Ch 21 S37','E-stim contraindication: nearby skin cancer'],
['s14','21','b29','Reposition a client with a sacral pressure injury at least every 2 hours and add a pressure-redistributing support surface.',0,'Scheduled turning plus a support surface offloads pressure so the wound can heal.','Ch 21 S30','Offloading a pressure injury: turn at least every 2 hours plus a redistributing support surface'],
['s15','21','b41','Apply a topical retinoid for psoriasis to a client who is trying to get pregnant.',1,'Topical retinoids are teratogenic.','Ch 21 S67','Retinoid teratogenic'],
['s16','50','b1','Advise a client with cirrhosis to start an iron supplement for fatigue.',1,'Teach to avoid excess fat-soluble vitamins, iron and niacin (liver-toxic).','Ch 50 S37','Cirrhosis: avoid iron'],
['s17','50','b1','Add sertraline when cooling and creams have not relieved cirrhosis itching.',0,'SSRIs (sertraline) are the next step when comfort measures fail.','Ch 50 S33','Pruritus: SSRI if measures fail'],
['s18','50','b4','Order a strict no-protein diet for a client with hepatic encephalopathy.',1,'Strict protein restriction is not required; moderate protein is needed for healing.','Ch 50 S36','HE: no strict protein restriction'],
['s19','50','b6','Lay the client flat and supine for the paracentesis.',1,'Position in bed with the HOB elevated.','Ch 50 S39','Paracentesis position: HOB up'],
['s20','50','b6','Discard the drained ascitic fluid without measuring it.',1,'Measure and record drainage precisely, describe it, label and send it to the lab.','Ch 50 S41','Paracentesis: measure, label, send'],
['s21','50','b6','Give IV albumin as prescribed after a 5-L paracentesis.',0,'Albumin holds fluid in the vessels after a large-volume tap.','Ch 50 S41','Albumin after large-volume tap'],
['s22','51','b20','Serve a regular lunch tray on day 1 of acute pancreatitis because pain is now 3/10.',1,'NPO 24–48 hr, then clear liquids first. Food stimulates enzyme secretion and more autodigestion.','Ch 51 S37–39','Pancreatitis day 1: NPO, not regular diet'],
['s23','51','b17','Keep a client in bed after laparoscopic cholecystectomy so the shoulder pain settles.',1,'Ambulate: it helps absorb the CO₂ that causes the shoulder pain.','Ch 51 S21','Lap chole: ambulate for CO₂ pain'],
['s24','51','b26','Keep the HOB at least 30° for a client with an NG tube to suction.',0,'HOB ≥30° prevents aspiration and reduces tension on suture lines.','Ch 51 S71','NG: HOB ≥30°'],
['s25','51','b16','Pull back on the syringe to clear a sluggish biliary drain.',1,'Flush only per order with gentle forward pressure; don\'t aspirate unless ordered.','Ch 51 S20; technique Std','Biliary drain: no aspiration']
];

/* CUE MATCH: 6 rounds x 6 pairs. [cue, condition, why, src]. fx = round focus. */
const XCUE=[
{id:'q1',ch:'50',tp:'b3',fx:'ESLD findings → mechanism (vit K, A/D, slow bleed, collaterals, HDV, post-transplant hypothermia)',t:'Liver: name the cause',pairs:[
 ['Occult-positive stool and Hgb 10.2 g/dL (12 to 16 g/dL) with no vomiting','Slow gastric mucosal bleeding','Slow mucosal bleeding causes chronic blood loss and anemia.','Ch 50 S16'],
 ['Bruises after minor bumps, pale stools, PT 15.8 sec (11 to 12.5 sec)','Vitamin K malabsorption','No bile → vitamin K not absorbed → factors II, VII, IX, X not made.','Ch 50 S16'],
 ['Trouble seeing at night and bone pain in biliary cirrhosis','Fat-soluble vitamin (A, D) deficiency','No bile to carry fat-soluble vitamins; the liver cannot store them.','Ch 50 S28, 35; symptom link Std'],
 ['New bleeding hemorrhoids in a client with cirrhosis','Portal hypertension','Raised portal pressure dilates rectal veins (hemorrhoids).','Ch 50 S13'],
 ['A hepatitis B carrier who injects drugs has a sudden, severe flare','Hepatitis D coinfection','HDV is a defective RNA virus that needs HBV; spread parenterally, esp. IV drug use.','Ch 50 S60'],
 ['Shivering, hyperventilation and alkalemia on return from liver transplant','Hypothermia','Slide indicators of hypothermia after transplant.','Ch 50 S86']]},
{id:'q2',ch:'51',tp:'b20',fx:'Acute pancreatitis signs → complication (Cullen, Grey Turner, effusion, ileus, AKI, DIC)',t:'Acute pancreatitis: name the complication',pairs:[
 ['Bluish bruising around the umbilicus','Cullen sign (hemorrhagic pancreatitis)','Periumbilical ecchymosis from retroperitoneal bleeding.','Std'],
 ['Bluish bruising over both flanks','Grey Turner sign (retroperitoneal bleeding)','Flank ecchymosis in hemorrhagic pancreatitis.','Std'],
 ['RR 30 with dullness and diminished breath sounds at the left base','Pleural effusion','Pulmonary complications: pleural effusion, atelectasis, ARDS.','Ch 51 S35, 91–92'],
 ['Distended, silent abdomen with repeated vomiting','Paralytic ileus','Listed complication; assess bowel sounds.','Ch 51 S35–36'],
 ['Urine 15 mL/hr with rising creatinine','Acute kidney injury','AKI is a listed complication (hypovolemia).','Ch 51 S35'],
 ['Oozing from IV sites and gums with falling platelets','Disseminated intravascular coagulation','DIC is on the complication list.','Ch 51 S35']]},
{id:'q3',ch:'21',tp:'b31',fx:'Exudate color/odor → organism; serosanguineous normal; undermining',t:'Wound drainage & wound bed',pairs:[
 ['Creamy yellow pus','Staphylococcus','Creamy yellow exudate = Staphylococcus.','Ch 21 S28'],
 ['Greenish-blue pus staining the dressing, fruity odor','Pseudomonas','Greenish-blue pus with a "fruity" odor.','Ch 21 S28'],
 ['Beige pus with a fishy odor','Proteus','Beige pus with a "fishy" odor.','Ch 21 S28'],
 ['Brownish drainage with a fecal odor after bowel surgery','Coliform + Bacteroides','Brownish "fecal" odor after intestinal surgery.','Ch 21 S28'],
 ['Blood-tinged amber drainage on postoperative day 1','Expected serosanguineous drainage','Normal for the first 48 hr.','Ch 21 S28'],
 ['A swab passes under the skin at the wound margin','Undermining','Separation of skin at the margins from the underlying granulation.','Ch 21 S27']]},
{id:'q4',ch:'21',tp:'b40',fx:'Skin infections/infestations (Box 21.8): anthrax, folliculitis, furuncle, cellulitis, candidiasis, scabies',t:'Skin infections & infestations',pairs:[
 ['Itchy, painless bump like an insect bite that sinks and turns black; handles livestock','Cutaneous anthrax','Center sinks and necroses into eschar with marked edema; animal source.','Ch 21 S70–71'],
 ['Small pustules at hair follicles on thighs under tight, sweaty athletic wear','Folliculitis','Pustules at follicles; moisture and occlusive clothing.','Ch 21 S72–73'],
 ['Deep, firm, red, painful 3-cm nodule on the back of the neck','Furuncle','"Boil," usually Staph aureus; 1–5 cm nodule; posterior neck common.','Ch 21 S74–75'],
 ['Red, warm, swollen lower leg spreading from a scratch','Cellulitis','Dermal/subcutaneous infection extending from another wound.','Ch 21 S76–77'],
 ['Red macular rash in the groin fold with satellite pustules','Candidiasis','Erythematous macular rash with satellite lesions in skin folds.','Ch 21 S87'],
 ['Night itching in several residents on one long-term care unit','Scabies','Mite infestation; crowded living such as LTC; permethrin or ivermectin.','Ch 21 S91–92']]},
{id:'q5',ch:'51',tp:'b27',fx:'Whipple monitoring cue → complication (S72–74 list)',t:'After a Whipple: name the problem',pairs:[
 ['Diminished breath sounds at both bases and a weak cough on day 2','Atelectasis','Pulmonary complications after a Whipple include atelectasis and pneumonia.','Ch 51 S73'],
 ['Red, hardened (indurated) incision with fever','Wound infection','Redness/hyperpigmentation and induration with temperature.','Ch 51 S74'],
 ['No bowel sounds and no stool by day 4 with vomiting','Bowel obstruction or ileus','Monitor bowel sounds and stools.','Ch 51 S73–74'],
 ['Falling BP, pale skin and new restlessness','Hemorrhage','Pulse, BP, skin color and mental status track bleeding.','Ch 51 S72, 74'],
 ['Glucose swings from 62 to 310 mg/dL in one day','Unstable diabetes','Check blood glucose often after a Whipple.','Ch 51 S73–74'],
 ['Painful, swollen left calf on day 5','Thrombophlebitis','Cardiovascular complications include thrombophlebitis.','Ch 51 S72']]},
{id:'q6',ch:'21',tp:'b45',fx:'>50% TBSA course: compensatory response, remobilization overload, early K⁺, chest restriction, contracture, body image',t:'Major burns: what is happening?',pairs:[
 ['Day 1: HR 118, pale cool skin, hypoactive bowel sounds, glucose 168 mg/dL','Expected compensatory stress response','Sympathetic stress response in the first 2–3 days.','Ch 21 S124–125'],
 ['Day 3: crackles and distended neck veins as edema goes down','Fluid overload during remobilization','Edema fluid returns to the vessels at 48–72 hr.','Ch 21 S118; overload Std'],
 ['Hour 2: potassium 5.8 mEq/L (3.5 to 5.0 mEq/L)','Potassium release from damaged cells','Cell lysis raises K⁺ early.','Std'],
 ['Chest wall burn; shallow breaths, cannot expand the chest','Restricted chest movement','Chest burns restrict movement → respiratory failure.','Ch 21 S120'],
 ['Months later: tight, raised scar keeps the elbow from straightening','Contracture','Rehabilitative phase focuses on preventing scars and contractures.','Ch 21 S143'],
 ['Avoids mirrors and withdraws from visitors','Body image disturbance','Self-concept changes after burns.','Ch 21 S126']]}
];

/* ---------- Push renderQ-format versions to XQ for validation (ids px-…) ---------- */
(function(){const ASK={act:'Place these nursing actions in priority order. Select the one that belongs at the top.',find:'Place these findings in priority order. Select the one that belongs at the top.',see:'Place these clients in priority order. Select the one that belongs at the top.'};
  XPRIO.forEach(p=>XQ.push({id:'px-'+p.id,tp:p.tp,fx:p.fx,fmt:'mc',stem:`<p>${p.sc}</p><p>${ASK[p.ask]}</p>`,
    o:p.items.map((it,k)=>[it[0],k===0?1:0,(k===0?'This comes first. ':`This is priority ${k+1} of 4, not first. `)+it[1]]),st:p.rule,src:p.src}));
  for(let g=0;g<5;g++){const rows=XSTOP.slice(g*5,g*5+5);
    XQ.push({id:'px-stop'+(g+1),tp:rows[0][2],fx:rows.map(r=>r[7]).join(' | '),fmt:'mx',stem:`<p>A nurse educator is observing a newly hired nurse. For each planned action, indicate whether it is appropriate or requires follow-up.</p>`,
      cols:['Appropriate','Requires follow-up'],rowHead:'Planned action',rows:rows.map(r=>[r[3],r[4]?1:0,r[5]]),st:'Hard stops are rules with no exceptions: compare each action with the rule, not with what seems helpful.',src:[...new Set(rows.map(r=>r[6]))].join('; ')})}
  XCUE.forEach(r=>XQ.push({id:'px-'+r.id,tp:r.tp,fx:r.fx,fmt:'mx',stem:`<p>A nurse is reviewing findings from several clients (${r.t.toLowerCase()}). For each finding, select the condition it most suggests.</p>`,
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
  <div class=xs-card id=xscard tabindex=0><span class="pill ${CH[r[1]].cls}">${CH[r[1]].name}</span><b class=xs-q>Would you do this?</b><p>${esc(r[3])}</p><small class=xs-hint>← Hard stop · swipe or tap · Safe →</small>
  <i class="xs-lean l">✋ HARD STOP</i><i class="xs-lean r">✓ SAFE</i></div></div></div>
  <div class=xs-btns><button class="xs-b stop" onclick="stopDecide(1)"><i>✋</i>Hard stop</button><button class="xs-b safe" onclick="stopDecide(0)"><i>✓</i>Safe</button></div><div id=xsrev></div>`;
  stopSwipe($('#xscard'))}
function stopSwipe(el){let x0=null,dx=0;el.addEventListener('pointerdown',e=>{if(XS.sub.done)return;x0=e.clientX;dx=0;el.setPointerCapture(e.pointerId);el.style.transition='none'});
  el.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`;el.dataset.lean=dx<-30?'l':dx>30?'r':''});
  const up=()=>{if(x0==null)return;x0=null;el.style.transition='';if(Math.abs(dx)>80)stopDecide(dx<0?1:0);else{el.style.transform='';el.dataset.lean=''}dx=0};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
function stopDecide(v){if(!XS||XS.m!=='stops'||XS.sub.done)return;XS.sub.done=true;const r=XS.list[XS.i].r,ok=v===r[4];xScore(ok?1:0,1,ok);
  if(!ok){XS.missIds.push(r[0]);XS.miss.push({ch:r[1],q:r[3],you:v?'Hard stop':'Safe',ans:r[4]?'Hard stop':'Safe',why:r[5],src:r[6]})}
  const el=$('#xscard');el.style.transition='';el.style.transform='';el.dataset.lean='';el.classList.add('out',v?'gl':'gr');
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
function cueTap(side,k){const S=XS.sub,it=XS.list[XS.i];const me=document.querySelector(`.xq-b.${side}[data-k="${k}"]`);if(!me||me.classList.contains('lock'))return;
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
