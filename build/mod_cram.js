/* ---------- Cram sheet (#cram), Night-before sheet (#night), Redo missed (#redo) ----------
   Content condensed from build/guide_ch50/51/21.js and the slide text. Slide refs are chapter-local ("S24" inside a Ch 50 block).
   Tags: P = PRIORITY, A = ADVERSE, H = HOLD, X = ANTIDOTE, T = TRAP, M = MUST-KNOW, '' = plain fact.
   Ref 'Std' = standard nursing knowledge, not on the slides. */
const CR_TAG={P:['PRIORITY','crP'],A:['ADVERSE','crA'],H:['HOLD','crH'],X:['ANTIDOTE','crX'],T:['TRAP','crT'],M:['MUST-KNOW','crM']};
const STD='<b class=std>Std</b>';
const CRAM={
/* ===== Ch 50 ===== */
b1:[['M','Lactulose works = <b>2–3 soft stools/day AND less confusion</b>. Usually 30 mL up to 4×/day; given at <b>any</b> encephalopathy stage.','24, 52–53'],
 ['H',`Lactulose: excessive diarrhea → hold/notify per order (dehydration + ↓K⁺ worsen encephalopathy) ${STD}`,'24'],
 ['M','Fluid control: <b>Na 1–2 g/day</b> first → <b>furosemide + spironolactone together</b> (preserves Na⁺/K⁺ balance) → paracentesis.','34–35, 38'],
 ['A','Diuretics: watch <b>hypokalemia</b> (K⁺ below 3.5 mEq/L) and <b>hyponatremia</b> (Na⁺ below 136 mEq/L); daily weight, I&amp;O, girth, edema.','38'],
 ['','Daily weight: same time each morning, after voiding, before breakfast; girth at the same marked spot.','29'],
 ['M','Diet: <b>high-carb, moderate-fat, HIGH-protein</b>; small frequent meals; IV thiamine, folate, multivitamins.','35–37'],
 ['H','<b>Limit meds, especially opioids.</b> Avoid ALL OTC drugs: <b>acetaminophen, NSAIDs</b>, herbals; avoid excess fat-soluble vitamins, iron, niacin.','36–37, 51'],
 ['P','Report <b>any GI bleeding</b> (overt or melena) immediately; family watches for mental status change.','51–52'],
 ['','Pruritus: worse warm and at night → keep cool, moisturize, cool compresses, steroid cream → <b>sertraline</b> if these fail.','33'],
 ['P','Alcohol withdrawal: <b>CIWA-Ar</b> → lorazepam; tremors at <b>6–8 hr</b>; <b>DTs = emergency</b>; IV thiamine + folic acid prevent Wernicke-Korsakoff.','30–31'],
 ['T','"Does it frighten you to consider quitting?" = therapeutic. "Why" questions, "it\'s your choice," ultimatums = not.','94–95']],
b2:[['M','Hep C = <b>bloodborne</b>. Highest incidence = <b>sharing IV drug needles</b>. <b>No vaccine.</b> Most common bloodborne infection and leading cause of cirrhosis in the U.S.','7, 60–61'],
 ['','Other HCV risks: blood/organs <b>before 1992</b>, born <b>1945–1965</b>, needlestick, hemodialysis, incarceration.','60'],
 ['T','Shellfish, food handlers = <b>hep A</b>. Waterborne epidemics = <b>hep E</b>. Neither is hep C.','57–60'],
 ['A','Hep C DAAs (glecaprevir/pibrentasvir, elbasvir/grazoprevir, ledipasvir/sofosbuvir, sofosbuvir/velpatasvir): can <b>reactivate hep B → liver failure</b>. Ask about hep B; monitor ALT.','78–79'],
 ['H','<b>Ledipasvir/sofosbuvir + amiodarone = do not give</b> → severe symptomatic bradycardia.','79'],
 ['','HAV: immunoglobulin <b>within 14 days</b> of exposure. HBV: vaccine <b>series of 3</b> (also prevents HDV). Needleless systems; report hepatitis cases to the health department.','62–64']],
b3:[['M','Early = vague: fatigue, weight change, anorexia/vomiting, RUQ/liver tenderness.','27'],
 ['M','Late: jaundice/icterus, dry skin, pruritus, petechiae/ecchymoses, palmar erythema, spider angiomas, ascites, sacral/dependent edema, A-D-E-K deficiency.','28'],
 ['M','<b>Thrombocytopenia is often the FIRST sign</b> (splenomegaly destroys platelets).','15'],
 ['','↓Vitamin K → factors II, VII, IX, X not made → bleeding, bruising; slow GI bleed → occult-positive stools, anemia.','14–16'],
 ['P','Hepatorenal syndrome: sudden <b>oliguria below 500 mL/24 hr</b>, ↑BUN and creatinine, ↓urine Na. Often the cause of death.','25'],
 ['T','Expected in ESLD: jaundice, pruritus, spider angiomas, palmar erythema. Act now: new confusion/asterixis, hematemesis/melena, shallow RR above 30, urine below 500 mL/day.','25, 28'],
 ['','Abdomen: caput medusae, protruding umbilicus, splenomegaly.','9']],
b4:[['M','↑Ammonia → brain. <b>May be reversible</b> with early intervention.','17, 23'],
 ['T','<b>Asterixis appears in Stage II and DISAPPEARS in Stage IV.</b> Losing the flap in an unarousable client = worse, not better.','19–21'],
 ['A','Worsens HE: <b>high-protein diet, infection, hypovolemia, hypokalemia, constipation, GI bleeding</b>, opioids, sedatives, hypnotics, diuretics.','22'],
 ['P','Lactulose at any stage; moderate protein (no strict restriction); remove legumes from the tray.','24, 36, 101–102'],
 ['',`Monitor ammonia (10 to 80 mcg/dL) and K⁺ (3.5 to 5.0 mEq/L); fall and seizure precautions ${STD}`,'Std']],
b5:[['M','Portal pressure <b>3 → at least 10 mm Hg</b> → splenomegaly (↓platelets), ascites, esophageal varices, caput medusae, hemorrhoids.','12–13'],
 ['P','<b>Bleeding varices = life-threatening emergency</b>: hematemesis or melena → hypovolemic shock.','14, 43'],
 ['','Bleed triggers: ↑abdominal pressure (heavy lifting, vigorous exercise), chest trauma, dry hard food.','14'],
 ['P','Decompensated cirrhosis: <b>manage nausea and vomiting</b> = priority (vomiting can rupture varices).','99–100'],
 ['','Treat: <b>octreotide</b> or vasopressin (vasoconstrict, ↓portal pressure), banding (EVL), sclerotherapy, TIPS.','44–47'],
 ['M','Sengstaken-Blakemore (last resort): esophageal balloon <b>20–40 mm Hg</b>; gastric balloon <b>250 mL air</b> with slight traction.','44'],
 ['P',`Scissors at bedside: a migrated balloon blocks the airway → cut and remove ${STD}`,'Std'],
 ['P',`Active bleed order: airway → two large-bore IVs/volume → vasoactive drug → endoscopy; NPO ${STD}`,'Std'],
 ['','After a bleed: NG to detect new bleeding; blood products via large-bore IVs; VS every hour; PT, PTT, INR, platelets.','48']],
b6:[['M','Before: VS + <b>weight</b>; client <b>voids</b> (prevents bladder injury); HOB up.','39'],
 ['M','After: measure, describe, label and send fluid; dressing (check leakage); bed rest; VS + weight.','41'],
 ['P','Be ready to give <b>IV albumin</b> (fluid shifts back into the abdomen → hypotension).','41'],
 ['T','Success = <b>weight goes down</b>. A large BP drop = shock, not success. Urge to void afterward = should have voided before.','88–89'],
 ['','PleurX = permanent tunneled drain for home use; palliative (ascites keeps re-forming).','42']],
b7:[['M','TIPS = nonsurgical shunt placed by interventional radiology for varices/hemorrhage; home in 1–2 days.','47'],
 ['P','Before: evaluate for <b>right-sided heart failure</b>.','48'],
 ['A',`After: <b>↑pulmonary artery pressure</b> (sudden ↑blood to the right heart) → diuretics. Check JVD, crackles, dyspnea ${STD}`,'48'],
 ['','NG tube for new bleeding; VS every hour; PT, PTT, INR, platelets.','48'],
 ['A',`New or worse hepatic encephalopathy (ammonia bypasses the liver) ${STD}`,'Std']],
b8:[['M','NAFLD = fat stored in the liver <b>unrelated to alcohol</b>: obesity, high cholesterol, type 2 DM, metabolic syndrome.','54'],
 ['','Nearly <b>20%</b> progress to NASH → cirrhosis, liver cancer, failure.','54, 56'],
 ['M','Teach lifestyle change (nutrition, exercise, behavior) and <b>NO supplements, especially herbal</b>.','55'],
 ['T','"Milk thistle will heal my liver" = needs teaching. "This came from drinking" = wrong by definition.','55'],
 ['','↑ALT and AST; early fatigue/malaise; later RUQ pain and pruritus.','55']],
b9:[['M','Tenofovir: <b>monitor kidney function</b> (renally excreted) + teach <b>fall prevention</b> (bone demineralization → fractures).','76'],
 ['H','Lamivudine: <b>never stop without the provider</b> → hep B flare.','76'],
 ['A','Entecavir: <b>avoid alcohol</b> (serious interaction).','76'],
 ['','All nucleoside analogs (lamivudine, adefovir, tenofovir, entecavir): monitor kidney function. Interferon alfa used less.','75–76'],
 ['','Rest is essential; drugs used sparingly; antiemetics may be prescribed.','74']],
b10:[['M','Acute rejection <b>days 7–14</b>: tachycardia, fever, RUQ or flank pain, ↓bile or bile color change, ↑jaundice. ↑bilirubin, ↑transaminases, ↑ALP, <b>prolonged PT</b>.','83'],
 ['','Prophylaxis: prednisone, tacrolimus, cyclosporine.','83'],
 ['A','<b>Cyclosporine → AKI.</b> Monitor nephrotoxic drug levels; early AKI = ↓urine output, ↑BUN and creatinine.','86–87'],
 ['P','T-tube: dependent, secured, emptied often. ↓Bile + RUQ pain, distention, guarding, clay stools → <b>report to surgeon immediately</b>.','85'],
 ['','Infection any time: fever, foul-smelling drainage → early removal of invasive lines, handwashing, cultures.','84']],
b11:[['M','↑AST/ALT/LDH, ↑ALP/GGT, ↑bilirubin (<b>direct AND indirect</b>), ↑ammonia, prolonged PT/INR.','10, 90–91'],
 ['M','↓Albumin, ↓platelets (<b>often the first sign</b>), anemia.','15'],
 ['','Hepatorenal: ↑BUN/creatinine + urine below 500 mL/24 hr + low urine Na.','25'],
 ['','Diagnostics: EGD (varices), ultrasound transient elastography, CT, MRI, ERCP.','10']],
b12:[['M','Professor\'s definition: massive ascites ↑intra-abdominal pressure → limits chest expansion and diaphragm → dyspnea.','26, 40'],
 ['P','Severe ascites: <b>shallow RR 32</b> beats confusion, 38.2 °C (100.8 °F) and HR 110.','97–98'],
 ['','Auscultate lungs every 4–8 hr; HOB up, O₂, paracentesis, diuretics.','40'],
 ['T',`Textbook definition: intrapulmonary vascular dilation → hypoxemia that worsens sitting up, improves lying down ${STD}`,'Std']],
b13:[['M','Hepatitis diet: <b>high-carb, high-calorie</b>; add moderate fat and protein <b>after nausea/anorexia subside</b>.','80'],
 ['','Small frequent meals, favorite foods, high-calorie snacks, vitamins.','80'],
 ['M','Plan = <b>rest the liver</b>; rest is essential.','72, 74'],
 ['T','Cirrhosis = HIGH protein (not moderate). Moderate only with ↑ammonia/encephalopathy.','36']],
x50a:[['','Hepatitis = widespread liver inflammation: viruses A–E, toxins/drugs/alcohol, or EBV, HSV, VZV, CMV.','57–58'],
 ['','Signs: icterus/jaundice, clay stools, dark urine, arthralgia, fatigue, anorexia, pruritus. May have no symptoms, only abnormal labs.','66–69'],
 ['','Care: rest, nutrition, drugs sparingly, antiemetics; antivirals for chronic B and C; prevent spread.','73–74']],
/* ===== Ch 51 ===== */
b14:[['M','<b>RUQ pain → right shoulder/scapula</b> after a <b>high-fat or large meal</b>; N/V, dyspepsia, belching, flatulence, fever.','13–14'],
 ['','Murphy sign (inspiratory arrest) and Blumberg (rebound) are performed only by the provider.','14–15'],
 ['M','Labs: ↑WBC, ↑ALP, ↑AST, ↑LDH, ↑bilirubin. Ultrasound; ERCP or MRCP.','16'],
 ['','Acalculous (no stones): sepsis, burns/trauma, long-term TPN, MODS, hypovolemia.','6'],
 ['','Risk: female, forty, fat, fertile, but also thin young women on very low-fat diets; T2DM, gastric bypass, Crohn\'s, rapid weight loss, sickle cell.','5, 8, 10'],
 ['','Treatment: rest the gut, low-fat diet, IV fluids, IV antibiotics; ursodiol/chenodiol; lap chole if pain persists.','19']],
b15:[['M','Chronic obstruction → jaundice, icterus, <b>clay stools, dark frothy urine, pruritus</b>, steatorrhea.','15'],
 ['P','Priority lab = <b>TOTAL BILIRUBIN</b>.','89–90'],
 ['A',`No bile → ↓vitamin K absorption → bleeding; check PT/INR ${STD}`,'Std'],
 ['','Repeated obstruction → chronic inflammation; gallbladder atrophies.','7']],
b16:[['M','Drainage bag <b>below the insertion site</b> (gravity).','20'],
 ['P','<b>↓Bile drainage = drain not working</b> → assess and report.','20'],
 ['',`May have orders to flush ${STD}: sterile saline, gentle forward pressure, don't aspirate unless ordered.`,'20'],
 ['','T-tube: dependent, secured, emptied often; record quality and quantity.','Ch 50 S85'],
 ['','Open cholecystectomy may have a JP drain.','22'],
 ['A',`Report fever, chills, jaundice, ↑pain (cholangitis or occlusion) ${STD}`,'Std']],
b17:[['M','Lap chole = <b>gold standard</b>: few complications, less pain, quick recovery.','21'],
 ['M','CO₂ → referred <b>shoulder pain = expected</b>; heat may help; <b>ambulate</b>.','21'],
 ['P','Pain control first, then cough and deep breathe with the incision splinted.','23'],
 ['A',`Report fever, ↑abdominal pain, jaundice, bile-colored drainage (bile leak) ${STD}`,'Std']],
b18:[['M','PCS = repeated abdominal or epigastric pain <b>WITH vomiting and/or diarrhea</b>, weeks to months after surgery. Teach to report.','23'],
 ['T','Shoulder pain post-op day 1 = CO₂ (expected). Epigastric pain + vomiting 6 weeks later = PCS (report).','21, 23']],
b19:[['M','Stone moving or lodged → spasm → severe colic with tachycardia, pallor/ash-gray skin, diaphoresis, prostration.','24'],
 ['P','<b>Assess for shock</b> → notify provider/RRT → <b>stay with the client</b> → <b>HOB flat</b> if shock.','24'],
 ['T','Leaving to get meds or raising the HOB = wrong in shock.','24'],
 ['',`NPO, NG if vomiting, antiemetic; watch fever, jaundice, rigid abdomen ${STD}`,'Std']],
b20:[['M','Autodigestion: trypsin, lipase, elastase activate inside the pancreas.','26–27'],
 ['M','<b>Severe, boring, continuous mid-epigastric/LUQ pain → back/left flank</b>; worse supine; eased in fetal position.','32, 36, 78'],
 ['','Causes: gallstones + alcohol. Never assume alcohol. Attacks around holidays.','28–29'],
 ['P','<b>RR 28 = act first</b> (pleural effusion, ARDS) over HR 105, glucose 136, BP 102/76.','91–92'],
 ['M','<b>NPO</b> (rest the gut), IV fluids, <b>PCA morphine or hydromorphone</b>, VS every 4 hr, amylase and lipase.','36–38, 82–83'],
 ['','NG to suction only for continuous vomiting or biliary obstruction.','37'],
 ['','NPO 24–48 hr → clear liquids → small, frequent, high-carb, high-protein, <b>LOW-fat</b>, bland. Enteral preferred over TPN.','39'],
 ['H','Home: <b>no alcohol, no caffeine</b> (not "in moderation"). Report pain, jaundice, clay stools, dark urine.','39, 84–87'],
 ['A','Drugs that can cause it: DPP-4 inhibitors, GLP-1 agonists, thiazides, steroids, sulfonamides, opiates, anticonvulsants.','30–31'],
 ['A',`Cullen/Grey Turner ecchymosis = hemorrhagic; hypocalcemia (Chvostek, Trousseau) ${STD}`,'Std'],
 ['','Complications: hypovolemic shock, AKI, paralytic ileus, pleural effusion, ARDS, DIC, diabetes.','35, 80–81']],
b21:[['M','Exocrine loss → <b>steatorrhea</b>: pale, bulky, frothy, foul stools with visible fat; weight loss.','48'],
 ['M','Endocrine loss → <b>diabetes mellitus</b> (polyuria, polydipsia, polyphagia).','49–50'],
 ['','Pain continuous, burning/gnawing; tenderness <b>less</b> than acute; pancreatic ascites; LUQ mass.','44, 51–52'],
 ['','Types: chronic calcifying (alcohol), obstructive (gallstones), autoimmune, hereditary (BRCA2).','43']],
b22:[['M','Amylase <b>23–85 U/L</b>, lipase <b>0–160 U/L</b> (slide 79). Go by <b>BOTH</b>; falling levels = symptoms subsiding.','33, 78–79'],
 ['','Also ↑WBC, ↑ESR, ↑glucose, ↑bilirubin/ALP/ALT (biliary cause). Contrast CT, ultrasound, x-ray.','33'],
 ['T','The S78 stem swaps the two ranges; this lab uses slide 79.','78–79'],
 ['A',`Calcium may fall (fat necrosis); triglycerides may be high as a cause ${STD}`,'Std'],
 ['T','Glucose 136 mg/dL is expected and monitored; a rising RR is the priority.','91–92']],
b23:[['M','Take <b>with every meal AND snack</b>.','55'],
 ['H','<b>Do not chew or crush</b> delayed-release capsules or enteric tablets.','55'],
 ['M','Effective = <b>fewer, less fatty stools</b>. Record number and consistency daily.','46, 55'],
 ['','Dose depends on severity of malabsorption.','46'],
 ['T','"Once every morning" or "larger stools" = needs teaching.','55'],
 ['',`Swallow with water, wipe lips, pork-derived; monitor weight and glucose ${STD}`,'Std']],
b24:[['M','Diagnosed late. Clay stools, dark urine, jaundice, dull pain → <b>back</b>, weight loss out of proportion to intake, <b>new-onset diabetes</b>.','58, 62–63'],
 ['P','<b>VTE is common</b> (thromboplastic tumor products) → leg/calf pain, sudden dyspnea.','59, 63'],
 ['','Risk: smoking, obesity, chronic pancreatitis, cirrhosis, age over 65, metal exposure.','61'],
 ['','Food tastes metallic/rancid; ↑metabolism → weight loss.','63–64'],
 ['','FOLFIRINOX; biliary stents; palliative care.','67–68, 77']],
b25:[['M','<b>EUS (endoscopic ultrasound) = gold standard.</b>','66'],
 ['M','CEA = early information (elevated in most). <b>CA 19-9 = monitor a proven diagnosis, spread, recurrence.</b>','65'],
 ['','↑Amylase, lipase, ALP, bilirubin.','65'],
 ['','PTC with PTBD = alternative to ERCP.','66']],
b26:[['M','Low continuous or high intermittent suction; keep attached and secured.','71'],
 ['P','No drainage → flush/irrigate per order and check return.','71'],
 ['M',`<b>HOB at least 30°</b>; check pH for gastric placement (pH 1 to 5.5 ${STD}).`,'71'],
 ['','Measure output → may need fluid replacement.','71'],
 ['A',`K⁺ and Cl⁻ loss → metabolic alkalosis ${STD}`,'Std'],
 ['H',`After Whipple/gastric surgery: never reposition the NG without the surgeon ${STD}`,'Std']],
b27:[['M','Whipple = cancer of the pancreatic <b>head</b>. Removes head of pancreas, duodenum, part of jejunum, stomach (part/total), gallbladder ± spleen.','69'],
 ['M','Post-op: NG decompression, <b>semi-Fowler\'s</b>, drains dependent with no kinks.','70'],
 ['P','Drainage should be serosanguineous. <b>Clear, colorless, bile-tinged or frank blood with ↑output = anastomosis leak</b> (days 7–10).','70'],
 ['M','Check <b>glucose often</b> (unstable diabetes). Hemorrhage → pulse, BP, skin color, LOC.','72–74'],
 ['','Jejunostomy feeding preferred; monitor prealbumin and albumin. Fistulas: pancreatic, gastric, biliary.','73, 75']],
/* ===== Ch 21 ===== */
b28:[['M','Stage 1 = intact skin, <b>non-blanchable</b> erythema (not purple/maroon).','20'],
 ['M','Stage 2 = partial thickness, exposed dermis, pink/red moist bed, no slough.','21'],
 ['M','Stage 3 = <b>fat visible</b>. Stage 4 = fascia, muscle, tendon, ligament, cartilage, <b>bone</b>.','22–23'],
 ['','Unstageable = base obscured by slough/eschar. Deep-tissue injury = deep red, maroon, purple.','24'],
 ['P','Professor\'s case: Stage 2 sacral abrasion → <b>transparent film dressing</b>.','175–183'],
 ['H','Skin assessment is <b>not delegated</b> to AP.','17, 19'],
 ['','Measure length × width × depth.','25']],
b29:[['M','<b>Braden within 24 hr</b> of admission; lower score = higher risk; <b>11 or less = extremely high</b>.','12'],
 ['M','HOB not above 30°, 30° tilt, turn at least every 2 hr, float heels, chair clients march 5 steps/hr.','10'],
 ['H','<b>NO donut pillows. NO massaging reddened areas.</b>','10–11'],
 ['','Clean as soon as soiled, pat dry, barrier cream; fluids 2000–3000 mL/day; RDN consult.','9, 11'],
 ['','Shear = skin stays while deep tissue slides; friction = rubbing on linen.','4–5'],
 ['','Device injuries: ears (O₂ tubing) and feet most affected.','7']],
b30:[['M','Find and fix the cause: pressure, moisture, perfusion, nutrition, infection, diabetes.','101–103'],
 ['','Labs: prealbumin, albumin, total protein. Wound cultures not routine.','29'],
 ['P','Frail client with heart failure and eschar → <b>enzymatic</b> dressing (too ill for surgery).','189–190'],
 ['H','Electrical stimulation: <b>not with a pacemaker</b>, a wound over the heart, or skin cancer.','37'],
 ['','NPWT dressing change every <b>48–120 hr</b>; HBOT = 100% O₂ under pressure, about 2 hr.','38–41'],
 ['','Surgery: sharp debridement, grafts, muscle flaps.','43']],
b31:[['M','Improving = <b>beefy red, moist granulation</b>, epithelialization, contraction, smaller size.','27, 51'],
 ['P','Report: sudden ↑size/depth, change in granulation color/texture, change in exudate amount/color/odor.','44'],
 ['P','Strong odor when the dressing comes off → <b>clean the wound and reassess</b> first.','187–188'],
 ['','Serosanguineous = normal first 48 hr; a sudden increase precedes dehiscence.','28'],
 ['','Incisions every 24 hr; erythema over 1 cm on each side = concern. Measure tissue-loss wounds weekly.','46–50']],
b32:[['M','Soot in mouth/nose/throat, hoarseness, cough, wheezes, stridor, drooling, difficulty swallowing.','132, 145'],
 ['P','<b>Wheezes that DISAPPEAR = obstruction → immediate intubation.</b>','145'],
 ['','Indoor fires, steam, toxic fumes; chest burns restrict movement.','120'],
 ['',`Singed nasal hair/eyebrows, carbonaceous sputum ${STD}`,'Std']],
b33:[['P','Emergent: <b>airway → circulation/perfusion → temperature → analgesics → emotional support</b>.','144'],
 ['P','Professor\'s SATA: ABCs, fluid resuscitation, prevent infection, increase calories.','191–192'],
 ['T','Mobilization and self-ADLs = important, not priorities.','191–192']],
b34:[['M','Unsafe behaviors: smoking in bed or when drinking/sedated, accelerants on a flame, no detectors, space heaters, illicit drugs.','141–142, 152–153'],
 ['M','Water heater <b>below 120°F (49°C)</b>; smoke and CO detectors checked every <b>6 months</b>.','142, 152'],
 ['','Scalds common in older adults; tar/asphalt over 400°F (204.4°C).','127–134'],
 ['A',`Electrical "iceberg effect": small surface wound, major internal injury → cardiac monitoring, myoglobinuria ${STD}`,'127–134'],
 ['',`Chemical: acids/alkalis liquefy tissue → remove clothing, flush with large amounts of water ${STD}`,'127–134']],
b35:[['M','Contact = <b>geometric borders</b> where touched; poison ivy = linear vesicle streaks; nickel → earlobes.','57–62'],
 ['M','Atopic = <b>lichenification</b>, extremely itchy, Dennie-Morgan lines, flexures.','57–62'],
 ['','Eczema: vesicles → weeping plaques → lichenification; often hands/feet.','57–62'],
 ['M','Drug eruption: bright red macules, <b>starts on the trunk</b>; clears only after the drug is stopped.','57–62'],
 ['P','Hives: remove the trigger + antihistamine. Hiker → avoid outdoor activity, heat, alcohol.','56, 185–186'],
 ['A','Diphenhydramine: sedation, falls (newer safety warnings).','56'],
 ['','Dry skin: tepid bath every other day, pat dry, colloidal oatmeal, fluids 3000 mL/day; bath oil = fall risk.','53–55']],
b36:[['M','Ongoing assessment including pain; standardized measurement; nonpharmacologic pain relief first.','32–33'],
 ['H','<b>Leave stable, dry heel/limb eschar alone</b> unless infection.','33'],
 ['','Cleanse around the wound with NS; watch for biofilm; osteomyelitis if bone exposed.','33'],
 ['M','Going home without home care → client or caregiver <b>demonstrates the dressing change</b>.','51'],
 ['','Social services for financial barriers; home care nurse if unsafe.','26']],
b37:[['M','CO binds hemoglobin in place of O₂ (COHb); "cherry red."','135–136'],
 ['P',`SpO₂ reads falsely normal → get a COHb level; <b>100% O₂ by non-rebreather</b>; hyperbaric O₂ if severe ${STD}`,'Std'],
 ['','Cyanide: burning wool, silk, polyurethane; tachypnea → bradypnea, tachycardia → bradycardia.','139'],
 ['X',`Cyanide antidote: hydroxocobalamin ${STD}`,'Std'],
 ['P','<b>Intubate when injury is first suspected</b>; don\'t wait for hypoxia. Upright + O₂.','145']],
b38:[['M','Parkland: <b>4 mL × kg × %TBSA</b> = 24-hr total. ½ in first 8 hr <b>from the time of burn</b>, ½ over next 16 hr.','147'],
 ['','154 lb → 70 kg × 4 × 50 = <b>14,000 mL</b>; 7,000 in 8 hr (875 mL/hr), 7,000 in 16 hr (437.5 mL/hr).','147'],
 ['P',`Titrate to urine output at least 0.5 mL/kg/hr (about 30–50 mL/hr); lactated Ringer's ${STD}`,'Std'],
 ['','Capillary leak → hemoconcentration. Leak stops about 24 hr; 48–72 hr remobilization → diuresis + <b>hyponatremia</b>.','118'],
 ['A',`Early ↑K⁺ (cell lysis); fluid overload during remobilization ${STD}`,'Std']],
b39:[['M','Head 9 · each arm 9 · chest 9 · abdomen 9 · upper back 9 · lower back 9 · each leg 18 (9 front + 9 back) · perineum 1.','107'],
 ['T',`Don't count superficial (1st-degree) areas ${STD}`,'Std'],
 ['T','Burned 1300, arrives 1500 → only <b>6 hr</b> left for the first half.','147'],
 ['','Rule of palms: client\'s palm ≈ 1% TBSA.','107']],
b40:[['M','HSV: grouped vesicles on a red base; <b>recurs in the same place</b>.','81'],
 ['M','Zoster: <b>unilateral dermatome</b>; pain BEFORE the rash; antivirals best <b>within 72 hr</b>; Shingrix 2 doses over age 50.','83'],
 ['P','SJS/TEN: drug-triggered → <b>STOP the drug</b>; TEN → burn unit; assess back and legs.','171–174'],
 ['M',`SJS below 10% · overlap 10–30% · TEN above 30% BSA ${STD}`,'Std'],
 ['A','SJS culprits: anticonvulsants, allopurinol, sulfonamides, nevirapine, some antibiotics; professor adds vancomycin, linezolid.','173'],
 ['','MRSA home: shower daily with antibacterial soap; bleach 1 tbsp per quart water; IV vancomycin or daptomycin.','79–80'],
 ['','Tinea = central clearing; candida = satellite lesions; scabies = permethrin/ivermectin.','70–93']],
b41:[['M','Chronic <b>autoimmune</b>; hyperproliferative epidermis → scaled plaques; plaque type most common.','63, 66'],
 ['','Triggers: stress, skin injury, medications, infection.','63'],
 ['','Treatment: emollients, steroids, tar, retinoids; methotrexate + folic acid; UVB.','67'],
 ['A',`Retinoids teratogenic. Methotrexate hepatotoxic, marrow suppression ${STD}`,'67'],
 ['P','Touch <b>without gloves</b> (shake hands) = acceptance.','68']],
b42:[['M','Superficial: dry, pink, painful, no blisters. Superficial partial: <b>moist, red, blanching, BLISTERS, very painful</b>.','111'],
 ['M','Deep partial: less moist, rare blisters, soft dry eschar. Full: any color, <b>no pain</b>, hard leathery eschar, needs graft. 4th: muscle/bone, black.','114, 116'],
 ['','Regrows from sweat/oil glands and hair follicles. Entire dermis burned = no regeneration.','105'],
 ['T','Healing times differ: S110 figure (superficial partial 10–21 days) vs S111 table (about 2 wk).','110–111']],
b43:[['P','Airway → fluids → temperature → pain → infection → nutrition.','144–148'],
 ['M','Burn sepsis cues: ↑fluid needs, oliguria, ileus, <b>hyperglycemia</b>, <b>thrombocytopenia</b>, WBC high OR low, metabolic acidosis, temperature instability.','146'],
 ['','Nutrition: high calorie, may need PEG, 3 meals + 2–3 snacks.','148'],
 ['H',`Opioids IV, not IM (poor absorption); premedicate before wound care ${STD}`,'Std'],
 ['','Assess allergies, meds, immunizations (tetanus).','154–155']],
b44:[['M','Superficial partial = blisters + very painful. Deep partial = rare blisters, soft dry eschar, less pain, 2–6 wk.','111–114'],
 ['T','Painless, leathery, white center inside a painful burn = full-thickness center.','114']],
b45:[['M','Parkland: 70 kg × 50% → 14,000 mL/24 hr; 7,000 in first 8 hr.','147'],
 ['P','GI: <b>over 30% TBSA</b> → ulcers → H2 blocker/PPI + early enteral feeding.','121'],
 ['M','Hypermetabolism → high calorie, PEG.','122, 148'],
 ['','Compensatory (first 2–3 days): ↑HR, ↑RR, ↓bowel sounds, ↑glucose, ↓urine output = expected early.','124–125'],
 ['','Immune suppression → sepsis surveillance.','123, 146'],
 ['P',`Circumferential burns → check distal pulses (escharotomy); warm room and fluids ${STD}`,'Std']],
b46:[['M','Irregular pigmented papule/plaque, <b>red-white-blue</b> variegation; sudden size change, itching, bleeding.','163–164'],
 ['','Upper back and lower legs; <b>soles and palms in dark skin</b>; lymphatic spread, highly metastatic.','164'],
 ['M',`ABCDE: asymmetry, border, color, diameter over 6 mm, evolving ${STD}`,'168'],
 ['','Basal cell = most common, rarely metastasizes. Actinic keratosis = premalignant. Squamous = invades locally.','161–162'],
 ['','Monthly self-exam, body map, no tanning beds, avoid midday sun.','166–167']]
};

/* Mini comparison charts per topic: {cap, s (slides), h:[...], r:[[...]]} */
const CRAMT={
b2:[{cap:'Hepatitis A–E',s:'57–65',h:['Type','Spread','Prevention'],r:[['A','Fecal-oral: shellfish, food handlers, water','Vaccine; IG within 14 days'],['B','Sex, needles, razors, birth, blood','Vaccine series of 3'],['C','Blood: IV drug needles (highest)','<b>No vaccine</b>'],['D','Needs HBV; parenteral','HBV vaccine prevents HDV'],['E','Waterborne epidemics','Safe water '+STD]]}],
b4:[{cap:'Hepatic encephalopathy stages',s:'18–21',h:['Stage','Key findings'],r:[['I','Personality/sleep change, slurred speech, can\'t concentrate'],['II','Confusion, disorientation, <b>asterixis appears</b>'],['III','Stuporous but arousable, twitching, hyperreflexia'],['IV','Unarousable, <b>no asterixis</b>, + Babinski, fetor hepaticus, seizures']]}],
b10:[{cap:'Rejection vs hepatic complication',s:'83, 85',h:['','Acute rejection','Bile leak / abscess / thrombosis'],r:[['When','Days 7–14','Any time post-op'],['Unique cues','Tachycardia, fever, flank pain, prolonged PT','Distention, guarding, clay stools'],['Shared','↑Bilirubin, ↑jaundice','↑Bilirubin, ↑jaundice']]}],
b11:[{cap:'Cirrhosis labs',s:'10, 15–16',h:['Lab (reference range)','Direction'],r:[['AST 0–35 / ALT 4–36 U/L','↑'],['ALP 30–120 U/L','↑'],['Total bilirubin 0.3–1.0 mg/dL','↑'],['Ammonia 10–80 mcg/dL','↑'],['PT 11–12.5 s / INR 0.8–1.1','Prolonged / ↑'],['Albumin 3.5–5.0 g/dL','↓'],['Platelets 150,000–400,000/mm³','↓ (first sign)']]}],
b12:[{cap:'Hepatopulmonary: know both',s:'26, 40',h:['','Professor (slides)','Textbook '+STD],r:[['Cause','Ascites limits chest/diaphragm','Intrapulmonary vascular dilation'],['Cue','Dyspnea, shallow fast RR','SpO₂ drops sitting up'],['Care','HOB up, O₂, paracentesis','O₂; transplant']]}],
b13:[{cap:'Liver diets',s:'35–37, 80',h:['Condition','Diet'],r:[['Hepatitis','High carb, high calorie → moderate fat/protein after nausea'],['Cirrhosis','High carb, moderate fat, <b>HIGH protein</b>; Na 1–2 g'],['Encephalopathy','<b>Moderate</b> protein + simple carbs; no strict restriction']]}],
b15:[{cap:'Why each finding',s:'15, 89–90',h:['Finding','Cause'],r:[['Pruritus','Bile salts in skin'],['Clay stool','No bilirubin reaching gut'],['Dark frothy urine','Kidneys excrete bilirubin'],['Steatorrhea','No bile → fat not absorbed']]}],
b22:[{cap:'Pancreatitis labs (this lab\'s ranges)',s:'78–79',h:['Lab','Range','Acute pancreatitis'],r:[['Amylase','23–85 U/L','↑'],['Lipase','0–160 U/L','↑'],['WBC','5,000–10,000/mm³','↑'],['Glucose (fasting)','74–106 mg/dL','↑'],['Calcium '+STD,'9.0–10.5 mg/dL','↓']]}],
b25:[{cap:'Pancreatic cancer markers',s:'65–66',h:['Test','Use'],r:[['CEA','Early information; elevated in most'],['CA 19-9','Monitor proven diagnosis, spread, recurrence'],['EUS','<b>Gold standard</b> for detection']]}],
b28:[{cap:'Pressure injury stages',s:'20–24',h:['Stage','Hallmark'],r:[['1','Intact, non-blanchable redness'],['2','Partial thickness, exposed dermis, no slough'],['3','Full thickness, fat visible'],['4','Bone, tendon, muscle exposed'],['Unstageable','Base hidden by slough/eschar'],['DTI','Deep purple/maroon, intact or blood blister']]}],
b30:[{cap:'Debridement choices',s:'34–36',h:['Type','Use','Avoid'],r:[['Autolytic','Fewer procedures','Large necrosis, infection'],['Enzymatic','Fewer procedures; frail clients','Uncontrolled pain'],['Mechanical','Necrotic wounds','Mostly granulation; intact uninfected eschar'],['Sharp/surgical','Devitalized tissue + infection','High bleeding/anesthesia risk']]}],
b31:[{cap:'Healing phases',s:'96–98',h:['Phase','Timing','Hallmark'],r:[['Inflammatory','Injury → 3–5 days','Redness, warmth, edema (expected)'],['Proliferative','Day 4 → 2–4 wk','Granulation, contraction'],['Maturation','3 wk → 1 yr+','Scar remodels, paler']]},
 {cap:'Exudate clues',s:'28',h:['Exudate','Meaning'],r:[['Serosanguineous','Normal first 48 hr'],['Creamy yellow','Staphylococcus'],['Green-blue, fruity','Pseudomonas'],['Beige, fishy','Proteus'],['Brown, fecal','Coliform + Bacteroides']]}],
b33:[{cap:'Burn phases',s:'143, 149–151',h:['Phase','Timing','Focus'],r:[['Emergent','Injury → fluid shift resolves','Airway, fluids, temp, pain'],['Acute','36–48 hr → wound closure','Wounds, nutrition, infection'],['Rehabilitative','Closure → years','Function, scars, roles']]}],
b35:[{cap:'Inflammatory rashes',s:'57–62',h:['Rash','Look','Where'],r:[['Contact','Geometric borders, linear vesicles','Where it touched'],['Atopic','Lichenification, very itchy','Flexures, face, neck'],['Eczema','Vesicles → weeping plaques','Hands, feet'],['Drug eruption','Bright red macules','Starts on trunk']]}],
b37:[{cap:'Carboxyhemoglobin (COHb)',s:'137–138',h:['COHb','Severity','Findings'],r:[['Below 5% '+STD,'Normal (nonsmoker)','—'],['11–20%','Mild','Headache, ↓vision, slight breathlessness'],['21–40%','Moderate','Confusion, tinnitus, ↓BP, ST depression'],['41–60%','Severe','Coma, seizures'],['61–80%','Fatal','Death']]}],
b38:[{cap:'Parkland worked example',s:'147',h:['Step','Result'],r:[['154 lb ÷ 2.2','70 kg'],['4 × 70 × 50%','14,000 mL / 24 hr'],['First 8 hr from burn','7,000 mL (875 mL/hr)'],['Next 16 hr','7,000 mL (437.5 mL/hr)']]}],
b39:[{cap:'Rule of nines (adult)',s:'107',h:['Area','%'],r:[['Head','9'],['Each arm','9'],['Chest / abdomen','9 / 9'],['Upper / lower back','9 / 9'],['Each leg (front + back)','18'],['Perineum','1']]}],
b40:[{cap:'SJS / TEN by BSA '+STD,s:'171–174',h:['Category','Epidermal detachment'],r:[['SJS','Below 10%'],['SJS/TEN overlap','10–30%'],['TEN','Above 30%']]},
 {cap:'Blistery rashes',s:'59, 81, 83, 111',h:['Rash','Clue'],r:[['HSV','Grouped on red base; same spot'],['Zoster','Unilateral dermatome; pain first'],['Poison ivy','Linear streaks'],['SJS/TEN','Drug + sloughing; stop drug'],['Superficial partial burn','Moist, blanching, very painful']]}],
b42:[{cap:'Burn depth',s:'111–116',h:['Depth','Look','Blisters','Pain','Graft'],r:[['Superficial','Dry pink','No','Yes','No'],['Superficial partial','Moist, red, blanches','<b>Yes</b>','<b>Very</b>','No'],['Deep partial','Less moist, soft dry eschar','Rare','Some','Maybe'],['Full thickness','Any color, leathery','No','<b>No</b>','Yes'],['4th degree','Black; muscle/bone','No','No','Doesn\'t work']]}],
b44:[{cap:'Superficial vs deep partial',s:'111–114',h:['','Superficial partial','Deep partial'],r:[['Look','Moist, red, blanching','Less moist, less blanching'],['Blisters','Yes','Rare'],['Pain','Much','Less'],['Eschar','No','Soft, dry'],['Heals','About 2 wk','2–6 wk; may graft']]}]
};

/* Global tables. Row: [ch, col1, col2, col3?, ref] */
const CR_ANTI=[
['50','Hyperammonemia / hepatic encephalopathy','<b>Lactulose</b>: traps ammonia, excreted in stool','Goal 2–3 soft stools/day + less confusion','Ch 50 S24, 52'],
['50','Wernicke-Korsakoff risk (alcohol, malnutrition)','<b>IV thiamine (B1)</b> + folic acid','Thiamine before glucose '+STD,'Ch 50 S31, 35'],
['50','Bleeding from ↓vitamin K (II, VII, IX, X)','<b>Vitamin K (phytonadione)</b> '+STD,'FFP, platelets after variceal bleed','Ch 50 S16, 48'],
['50','Hypotension after large paracentesis','<b>IV albumin</b>','Holds fluid in the vascular space','Ch 50 S41'],
['50','Benzodiazepine oversedation (lorazepam for withdrawal)','<b>Flumazenil</b> '+STD,'Seizure risk in dependence '+STD,'Std'],
['50','Acetaminophen toxicity','<b>Acetylcysteine</b> '+STD,'Avoid OTC acetaminophen in cirrhosis','Ch 50 S51 + Std'],
['51','Opioid oversedation (PCA morphine/hydromorphone)','<b>Naloxone</b> '+STD,'RR and sedation checks','Ch 51 S36 + Std'],
['51','Hypocalcemia from fat necrosis','<b>IV calcium gluconate</b> '+STD,'Chvostek, Trousseau','Std'],
['21','Carbon monoxide poisoning','<b>100% O₂</b> non-rebreather; hyperbaric O₂ if severe '+STD,'SpO₂ falsely normal','Ch 21 S135–138 + Std'],
['21','Cyanide (burning wool, silk, polyurethane)','<b>Hydroxocobalamin</b> '+STD,'Mimics CO','Ch 21 S139 + Std'],
['21','Methotrexate toxicity','<b>Leucovorin</b> '+STD,'Folic acid given with methotrexate','Ch 21 S67 + Std']];
const CR_HOLD=[
['50','Lactulose','Excessive diarrhea, dehydration, K⁺ below 3.5 → hold and notify '+STD,'Ch 50 S24 + Std'],
['50','Furosemide','K⁺ below 3.5 mEq/L, Na⁺ below 136 mEq/L, hypotension','Ch 50 S38 + Std'],
['50','Spironolactone','K⁺ above 5.0 mEq/L '+STD,'Std'],
['50','Opioids, sedatives, hypnotics in cirrhosis','Limit; question new sedatives with HE; hold for RR below 12 or oversedation '+STD,'Ch 50 S22, 36'],
['50','Ledipasvir/sofosbuvir','Client takes <b>amiodarone</b> → do not give','Ch 50 S79'],
['50','Any hep C DAA','History of hep B → ask first (reactivation)','Ch 50 S78–79'],
['50','Lamivudine (nucleoside analogs)','Never stop without the provider','Ch 50 S76'],
['50','OTC acetaminophen, NSAIDs, herbals','Avoid in cirrhosis','Ch 50 S51'],
['50','Cyclosporine / nephrotoxic drugs','↓Urine output, ↑BUN/creatinine → report; check levels','Ch 50 S86–87'],
['51','All oral intake in acute pancreatitis','NPO 24–48 hr; clear liquids first','Ch 51 S38–39'],
['51','Pancreatic enzymes','Never crush/chew; give with every meal and snack','Ch 51 S55'],
['51','NG tube after Whipple','Don\'t reposition without the surgeon '+STD,'Std'],
['21','Suspected drug in SJS/TEN or drug eruption','Stop immediately','Ch 21 S61, 171'],
['21','Electrical stimulation','Pacemaker, wound over the heart, skin cancer','Ch 21 S37'],
['21','Retinoids','Pregnancy','Ch 21 S67'],
['21','IM opioids in burns','Use IV (poor IM absorption) '+STD,'Std'],
['21','Diphenhydramine','Older adults, fall risk','Ch 21 S56'],
['21','Donut pillows; massaging red skin','Never','Ch 21 S10–11']];
const CR_WARN=[
['50','Hep C DAAs','Hep B reactivation → fulminant hepatitis, liver failure (boxed '+STD+')','Ch 50 S78–79'],
['50','Ledipasvir/sofosbuvir + amiodarone','Severe symptomatic bradycardia','Ch 50 S79'],
['50','Lamivudine / nucleoside analogs','Stopping → severe hep B flare (boxed '+STD+')','Ch 50 S76'],
['50','Tenofovir','Kidney toxicity; bone demineralization → fractures','Ch 50 S76'],
['50','Entecavir','Serious interaction with alcohol','Ch 50 S76'],
['50','Cyclosporine, tacrolimus','Nephrotoxicity / AKI','Ch 50 S83, 86'],
['50','Opioids, sedatives, diuretics','Can precipitate hepatic encephalopathy','Ch 50 S22'],
['51','DPP-4 inhibitors, GLP-1 agonists, thiazides, steroids','Can cause acute pancreatitis','Ch 51 S30–31'],
['51','Meperidine','Rarely used (older adults); toxic metabolite '+STD,'Ch 51 S82–83'],
['21','Anticonvulsants, allopurinol, sulfonamides, nevirapine, oxicam NSAIDs; vancomycin, linezolid','SJS/TEN','Ch 21 S173'],
['21','Retinoids (topical and systemic)','Teratogenic','Ch 21 S67'],
['21','Methotrexate','Hepatotoxic, marrow suppression, teratogenic (boxed '+STD+')','Ch 21 S67 + Std'],
['21','Shingrix','↑Guillain-Barré risk','Ch 21 S83'],
['21','Diphenhydramine','Sedation, falls (newer safety warnings)','Ch 21 S56']];
/* Numbers: [ch, number, meaning, ref, night(1)] */
const CR_NUM=[
['50','3 → ≥10 mm Hg','Portal hypertension','Ch 50 S12',1],
['50','20–40 mm Hg · 250 mL air','SB tube esophageal balloon · gastric balloon','Ch 50 S44',1],
['50','1–2 g/day','Sodium restriction for ascites','Ch 50 S35',0],
['50','30 mL up to 4×/day','Lactulose dose','Ch 50 S52',0],
['50','2–3 soft stools/day','Lactulose is working','Ch 50 S24',1],
['50','below 500 mL/24 hr','Hepatorenal oliguria','Ch 50 S25',1],
['50','6–8 hr','Withdrawal tremors after last drink','Ch 50 S30',0],
['50','every 4–8 hr','Lung auscultation with ascites','Ch 50 S40',0],
['50','before 1992 · 1945–1965','HCV risk: transfusion · birth years','Ch 50 S60',0],
['50','within 14 days','Hep A immunoglobulin after exposure','Ch 50 S63',0],
['50','3 injections','Hep B vaccine series','Ch 50 S64',0],
['50','about 20%','NAFLD → NASH','Ch 50 S56',0],
['50','days 7–14','Acute liver transplant rejection','Ch 50 S83',1],
['51','23–85 U/L · 0–160 U/L','Amylase · lipase (slide 79)','Ch 51 S79',1],
['51','24–48 hr','NPO in acute pancreatitis','Ch 51 S39',0],
['51','40–70%','Chronic pancreatitis from alcohol','Ch 51 S30',0],
['51','HOB ≥ 30°','NG tube','Ch 51 S71',1],
['51','pH 1–5.5','Gastric aspirate '+STD,'Std',0],
['51','days 7–10','Whipple anastomosis leak window','Ch 51 S70',1],
['51','over 65','Pancreatic cancer risk age','Ch 51 S61',0],
['21','within 24 hr · ≤11','Braden timing · extremely high risk','Ch 21 S12',1],
['21','HOB ≤ 30° · 30° tilt · q2h','Pressure injury prevention','Ch 21 S10',1],
['21','2000–3000 mL/day','Fluids for skin integrity','Ch 21 S9',0],
['21','5 steps/hr','Chair clients march in place','Ch 21 S10',0],
['21','48–120 hr','NPWT dressing/tubing change','Ch 21 S38',0],
['21','48 hr','Serosanguineous drainage is normal','Ch 21 S28',0],
['21','over 1 cm each side','Incision erythema to report','Ch 21 S46',0],
['21','3–5 d · day 4 → 2–4 wk · 3 wk → 1 yr+','Inflammatory · proliferative · maturation','Ch 21 S96–98',0],
['21','below 120°F (49°C)','Water heater setting','Ch 21 S142',1],
['21','every 6 months','Check smoke and CO detectors','Ch 21 S142',0],
['21','over 400°F (204.4°C)','Tar/asphalt → deep burn in seconds','Ch 21 S129',0],
['21','11–20 / 21–40 / 41–60 / 61–80%','COHb mild / moderate / severe / fatal','Ch 21 S137–138',1],
['21','4 mL × kg × %TBSA','Parkland 24-hr total; ½ in 8 hr, ½ in 16 hr','Ch 21 S147',1],
['21','0.5 mL/kg/hr','Minimum adult urine output in resuscitation '+STD,'Std',1],
['21','~24 hr · 48–72 hr','Leak stops · fluid remobilizes (diuresis, ↓Na)','Ch 21 S118',0],
['21','36–48 hr','Acute phase begins','Ch 21 S150',0],
['21','over 30% TBSA','GI ulcer risk → H2/PPI','Ch 21 S121',1],
['21','9 · 18 · 1','Rule of nines: head/arm/trunk part · each leg · perineum','Ch 21 S107',1],
['21','<10 · 10–30 · >30%','SJS · overlap · TEN BSA '+STD,'Std',1],
['21','within 72 hr','Zoster antivirals','Ch 21 S83',0],
['21','5–10% BSA','Psoriasis → systemic therapy','Ch 21 S67',0],
['21','over 6 mm','Melanoma diameter (ABCDE D) '+STD,'Std',0],
['21','1 tbsp per quart','Bleach solution for MRSA surfaces','Ch 21 S80',0],
['21','3000 mL/day','Fluids for dry skin','Ch 21 S55',0]];
const CR_LABS=[
['WBC','5,000–10,000/mm³','↑ cholecystitis, pancreatitis; burn sepsis high OR low'],
['Glucose, fasting','74–106 mg/dL (older adult 82–115)','↑ pancreatitis, Whipple, burns'],
['Hemoglobin','M 14–18 · F 12–16 g/dL','↓ GI bleeding'],
['Hematocrit','M 42–52 · F 37–47%','↑ hemoconcentration in burns'],
['Sodium','136–145 mEq/L','↓ diuretics, burn remobilization'],
['Potassium','3.5–5.0 mEq/L','↓ diuretics/lactulose (worsens HE); ↑ early burns'],
['BUN','10–20 mg/dL','↑ hepatorenal, AKI'],
['Creatinine','0.6–1.2 mg/dL (F 0.5–1.1)','↑ hepatorenal, tenofovir, cyclosporine'],
['Albumin','3.5–5.0 g/dL','↓ cirrhosis, wounds'],
['Prealbumin','15–36 mg/dL','↓ wounds, Whipple nutrition'],
['PT · INR','11–12.5 s · 0.8–1.1','Prolonged in cirrhosis, rejection'],
['Platelets','150,000–400,000/mm³','↓ first sign of liver dysfunction'],
['ALT · AST','4–36 · 0–35 U/L','↑ liver injury, NAFLD'],
['Alkaline phosphatase','30–120 U/L','↑ biliary obstruction'],
['Total bilirubin','0.3–1.0 mg/dL','↑ jaundice; priority lab in chronic cholecystitis'],
['Ammonia','10–80 mcg/dL','↑ hepatic encephalopathy'],
['Calcium','9.0–10.5 mg/dL','↓ pancreatitis'],
['Magnesium','1.3–2.1 mEq/L','↓ alcohol use '+STD],
['COHb','below 5% (nonsmoker)','↑ CO poisoning'],
['Amylase','23–85 U/L (slide 79)','↑ pancreatitis'],
['Lipase','0–160 U/L (slide 79)','↑ pancreatitis; read with amylase']];

/* Night-before: [ch, text, ref] */
const NIGHT=[
['50','Lactulose works = <b>2–3 soft stools/day + less confusion</b>.','S24'],
['50','Cirrhosis fluid plan: Na 1–2 g → furosemide + spironolactone → paracentesis.','S34–38'],
['50','Cirrhosis diet = <b>HIGH protein</b>; moderate protein only with encephalopathy.','S36'],
['50','<b>Thrombocytopenia</b> is often the first sign of liver dysfunction.','S15'],
['50','Asterixis appears Stage II, <b>disappears Stage IV</b>.','S19–21'],
['50','HE worsens with protein, infection, hypovolemia, ↓K⁺, constipation, GI bleed, opioids/sedatives.','S22'],
['50','Bleeding varices = emergency; decompensated cirrhosis → treat nausea/vomiting first.','S43, 99'],
['50','Paracentesis: weigh + void before; success = weight down; have IV albumin ready.','S39–41, 88'],
['50','TIPS: rule out right-sided HF before; ↑pulmonary artery pressure after.','S48'],
['50','Hep C = blood, highest with IV drug needles, no vaccine.','S60–61'],
['50','Tenofovir: kidneys + fall prevention. Lamivudine: never stop on your own.','S76'],
['50','Rejection days 7–14: fever, tachycardia, flank pain, ↓bile, prolonged PT.','S83'],
['50','Severe ascites + shallow RR 32 = act first.','S97–98'],
['50','Hepatitis diet: high carb, high calorie; fat/protein once nausea resolves.','S80'],
['51','Cholecystitis: RUQ → right shoulder after a fatty meal.','S13–14'],
['51','Chronic cholecystitis with clay stools, dark urine, itching → <b>total bilirubin</b>.','S89–90'],
['51','Biliary drain: bag below site; ↓drainage = not working.','S20'],
['51','Lap chole shoulder pain = CO₂ → heat, ambulate.','S21'],
['51','PCS = epigastric pain + vomiting/diarrhea weeks later → report.','S23'],
['51','Biliary colic + pallor, diaphoresis → shock check, call RRT, stay, HOB flat.','S24'],
['51','Pancreatitis: boring LUQ pain to back; NPO, IV fluids, PCA morphine; <b>RR 28 = priority</b>.','S32–38, 91'],
['51','Amylase 23–85, lipase 0–160 U/L; read both together.','S79'],
['51','Home after pancreatitis: no alcohol, no caffeine; small low-fat meals.','S39, 84'],
['51','Chronic pancreatitis = steatorrhea + diabetes.','S48–50'],
['51','PERT with every meal and snack, never crushed; works = fewer, less fatty stools.','S46, 55'],
['51','Pancreatic cancer: pain to back, new diabetes, VTE common. EUS = gold standard; CA 19-9 = monitoring.','S59–66'],
['51','Whipple drain clear/bile-tinged/bloody with ↑output = leak (days 7–10); check glucose.','S70–74'],
['21','Pressure injury: 1 = intact non-blanchable · 2 = dermis · 3 = fat · 4 = bone.','S20–23'],
['21','Braden within 24 hr; ≤11 extremely high risk. No donuts, no massage.','S10–12'],
['21','Improving wound = beefy red, moist granulation. Odor at dressing removal → clean, reassess.','S27, 187'],
['21','Wheezes that disappear = obstruction → intubate now.','S145'],
['21','Burn priorities: airway → circulation → temperature → pain → emotional support.','S144'],
['21','Parkland 4 × kg × %TBSA; half in 8 hr <b>from the burn</b>.','S147'],
['21','COHb: SpO₂ lies → COHb level, 100% O₂.','S135–138 + Std'],
['21','Superficial partial = blisters, very painful. Full thickness = painless, leathery.','S111–114'],
['21','Burn sepsis: ↑fluid needs, hyperglycemia, thrombocytopenia, ileus, WBC high or low.','S146'],
['21','Over 30% TBSA → GI ulcers → H2/PPI + early enteral feeds.','S121'],
['21','Zoster: unilateral dermatome, pain first, antivirals within 72 hr.','S83'],
['21','SJS/TEN: stop the drug; &lt;10 / 10–30 / &gt;30% BSA.','S171–174 + Std'],
['21','Melanoma: irregular, red-white-blue, changing; soles/palms in dark skin.','S163–164'],
['21','Psoriasis: touch without gloves.','S68']];
const NTRAPS=[
['50','Asterixis gone in an unarousable client = Stage IV, not improvement.','S21'],
['50','Big BP drop after paracentesis = shock, not success.','S88–89'],
['50','Cirrhosis is HIGH protein; "moderate" only with encephalopathy.','S36'],
['50','Shellfish/food handlers = hep A, not hep C.','S60'],
['50','Ledipasvir/sofosbuvir + amiodarone = bradycardia.','S79'],
['51','Day-1 shoulder pain = CO₂; weeks later with vomiting = PCS.','S21–23'],
['51','Glucose 136 in pancreatitis is expected; RR 28 is the priority.','S91–92'],
['51','Slide 78 swaps amylase/lipase ranges; use slide 79.','S78–79'],
['51','PERT "once every morning" = needs teaching.','S55'],
['21','Parkland 8 hr starts at the burn, not at arrival.','S147'],
['21','Don\'t count superficial burns in %TBSA.','Std'],
['21','Mobilization and self-ADLs are not emergent burn priorities.','S191–192'],
['21','SpO₂ is falsely normal in CO poisoning.','Std']];

/* ---------- helpers ---------- */
function crRef(r,ch){if(r==='Std')return STD;if(/^Ch /.test(r))return `<span class=s>${r}</span>`;return `<span class=s>${ch?'':''}S${r}</span>`}
function crTag(t){const x=CR_TAG[t];return x?`<b class="crl ${x[1]}">${x[0]}</b>`:''}
function crTable(cap,h,rows,cls,s,ch){return `<div class="crtab ${cls||''}">${cap?`<div class=crcap>${cap}${s?` <span class=s>S${s}</span>`:''}</div>`:''}<div class=tablewrap><table class="t crt"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i===0?' class=crk':''}>${c}</td>`).join('')}</tr>`).join('')}</table></div></div>`}
const crChs=()=>CH_ORDER.filter(c=>filter==='all'||filter===c);
const crRows=(T)=>T.filter(r=>filter==='all'||r[0]===filter);
let CRFLAG=store.get('cramflag',false);
function crClosed(){return new Set(store.get('cramclosed',[]))}
function crToggleSave(id,open){const s=crClosed();open?s.delete(id):s.add(id);store.set('cramclosed',[...s])}
function crGo(id){const e=document.getElementById(id);if(!e)return;if(e.tagName==='DETAILS'&&!e.open){e.open=true}e.scrollIntoView({behavior:'smooth',block:'start'})}
function crAll(open){document.querySelectorAll('#cram details.crtopic,#cram details.crsec').forEach(d=>d.open=open);store.set('cramclosed',open?[]:[...document.querySelectorAll('#cram details.crtopic,#cram details.crsec')].map(d=>d.id))}
function crFlag(){CRFLAG=!CRFLAG;store.set('cramflag',CRFLAG);const r=$('#cram');if(r)r.classList.toggle('flagonly',CRFLAG);const b=$('#crflagbtn');if(b)b.setAttribute('aria-pressed',CRFLAG)}
let CR_PRINT_OPEN=null;
/* Download sheet: the artifact frame blocks window.print(), so the sheet is saved as a standalone HTML file
   (all sections expanded, page CSS inlined) via the artifact `downloads` capability; the file prints to PDF from any browser.
   Button stays hidden when the capability is unavailable (local preview, old app). */
let CR_DL=null;
function crDL(){if(CR_DL)return CR_DL;CR_DL=Promise.resolve().then(()=>window.claude&&typeof window.claude.use==='function'?window.claude.use('downloads'):null).then(d=>d&&typeof d.save==='function'?d:null,()=>null);return CR_DL}
function crDLShow(){crDL().then(d=>{if(d)document.querySelectorAll('.crdl').forEach(b=>b.hidden=false)})}
async function crSave(kind){const d=await crDL();const root=document.querySelector(kind==='night'?'#main .night':'#cram');if(!d||!root)return;
  const clone=root.cloneNode(true);clone.querySelectorAll('details').forEach(x=>x.open=true);clone.querySelectorAll('button,.crbar,.crjump').forEach(x=>x.remove());clone.classList.remove('flagonly');
  const css=[...document.querySelectorAll('style')].map(x=>x.textContent).join('\n');const dark=document.documentElement.getAttribute('data-theme')==='dark';
  const title=kind==='night'?'Exam 4 night-before sheet':'Exam 4 cram sheet';
  const html=`<!DOCTYPE html><html lang=en${dark?' data-theme=dark':''}><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${title}</title><style>${css}\nbody{padding:24px;max-width:1100px;margin:0 auto}@media print{body{padding:0}}</style></head><body>${clone.outerHTML}</body></html>`;
  const b=document.querySelector('.crdl');const lab=b?b.textContent:'';
  try{await d.save({filename:(kind==='night'?'exam4-night-before':'exam4-cram-sheet')+'.html',data:html});if(b){b.textContent='Saved ✓';setTimeout(()=>b.textContent=lab,2500)}}
  catch(e){const c=e&&e.code;if(c==='declined'||c==='rate_limited')return;if(c==='host_unavailable'){if(b)b.textContent='Open in a browser to download';return}document.querySelectorAll('.crdl').forEach(x=>x.hidden=true)}}
window.addEventListener('beforeprint',()=>{const ds=document.querySelectorAll('#main details');CR_PRINT_OPEN=[...ds].map(d=>d.open);ds.forEach(d=>d.open=true)});
window.addEventListener('afterprint',()=>{if(!CR_PRINT_OPEN)return;document.querySelectorAll('#main details').forEach((d,i)=>{if(CR_PRINT_OPEN[i]===false)d.open=false});CR_PRINT_OPEN=null});

function crTopicHTML(t,closed){const L=CRAM[t.id]||[];const T=CRAMT[t.id]||[];const id='cr-'+t.id;
  return `<details class="crtopic ch${t.ch}" id="${id}" ${closed.has(id)?'':'open'} ontoggle="crToggleSave(this.id,this.open)">
  <summary><span class="pill ${CH[t.ch].cls}">${label(t)}</span><b>${esc(t.title)}</b><span class=s>Ch ${t.ch} S${esc(t.slides)}</span><a class=crgo href="#topic-${t.id}" onclick="event.stopPropagation()" title="Open the full guide topic">Guide →</a></summary>
  <div class=crbody><p class=crkc><b class=lab>Know cold</b>${esc(t.kc)} <span class=s>S${esc(t.slides.split(',')[0])}</span></p>
  <ul class=crl-list>${L.map(([tg,tx,rf])=>`<li class="${tg?'tg tg'+tg:'plain'}">${crTag(tg)}<span class=crtx>${tx}</span> ${crRef(rf)}</li>`).join('')}</ul>
  ${T.map(c=>crTable(c.cap,c.h,c.r,'mini',c.s)).join('')}</div></details>`}

function crSecHTML(id,title,cls,inner,closed,sub){return `<details class="crsec ${cls}" id="${id}" ${closed.has(id)?'':'open'} ontoggle="crToggleSave(this.id,this.open)"><summary><b>${title}</b>${sub?`<small>${sub}</small>`:''}</summary><div class=crbody>${inner}</div></details>`}

VIEWS.cram=()=>{const chs=crChs();const closed=crClosed();
  const chRef=r=>r[r.length-1];
  const anti=crRows(CR_ANTI),hold=crRows(CR_HOLD),warn=crRows(CR_WARN),nums=crRows(CR_NUM);
  const legend=Object.entries(CR_TAG).map(([k,v])=>`<b class="crl ${v[1]}">${v[0]}</b>`).join('')+STD;
  return `<div id=cram class="${CRFLAG?'flagonly':''}">
  <div class=sec-h><h2>Cram sheet</h2><p>Every blueprint topic on one scroll, in blueprint order. Slide numbers on every line; ${STD} = standard nursing knowledge, not on the slides.</p></div>
  <div class=crbar><div class=crtabs role=navigation aria-label="Jump to">
   ${chs.map(c=>`<button class="crtab-b ch${c}" onclick="crGo('crch-${c}')"><i></i>Ch ${c}<span class=lg> ${CH[c].short}</span></button>`).join('')}
   <button class=crtab-b onclick="crGo('crs-anti')">Antidotes</button><button class=crtab-b onclick="crGo('crs-hold')">Hold</button><button class=crtab-b onclick="crGo('crs-warn')">Warnings</button><button class=crtab-b onclick="crGo('crs-num')">Numbers</button>${filter==='all'||true?`<button class=crtab-b onclick="crGo('crs-lab')">Labs</button>`:''}</div>
   <div class=crtools><button class=btn onclick="crAll(true)">Expand all</button><button class=btn onclick="crAll(false)">Collapse all</button><button class=btn id=crflagbtn aria-pressed=${CRFLAG} onclick="crFlag()" title="Hide plain lines; show only labeled lines">Flagged only</button><button class="btn primary crdl" hidden onclick="crSave('cram')" title="Saves an HTML file with every section open; open it and print to PDF">Download sheet</button></div></div>
  <div class=crlegend>${legend}</div>
  ${chs.map(c=>{const ts=G.filter(t=>t.ch===c);return `<section class="crch ch${c}" id="crch-${c}"><div class="chhead ch${c}"><span class=dot></span><h2>${CH[c].name}</h2><span class="pill ${CH[c].cls}">${ts.length} topics</span></div>
    <div class=crjump>${ts.map(t=>`<button class="crj ch${c}" onclick="crGo('cr-${t.id}')" title="${esc(t.title)}">${t.bp?'#'+t.bp:'Ch'}</button>`).join('')}</div>
    ${ts.map(t=>crTopicHTML(t,closed)).join('')}</section>`}).join('')}
  <section class=crtables>
  ${crSecHTML('crs-anti','Antidotes and reversal','sec-anti',crTable('',['Problem','Antidote / reversal','Note','Source'],anti.map(r=>[r[1],`<b class="crl crX">ANTIDOTE</b> ${r[2]}`,r[3],crRef(chRef(r))])),closed,'ANTIDOTE')}
  ${crSecHTML('crs-hold','Hold / question / never rules','sec-hold',crTable('',['Drug or action','Hold, question or avoid when','Source'],hold.map(r=>[r[1],`<b class="crl crH">HOLD</b> ${r[2]}`,crRef(chRef(r))])),closed,'HOLD')}
  ${crSecHTML('crs-warn','Black-box and key warnings','sec-warn',crTable('',['Drug','Warning','Source'],warn.map(r=>[r[1],`<b class="crl crA">ADVERSE</b> ${r[2]}`,crRef(chRef(r))])),closed,'ADVERSE')}
  ${crSecHTML('crs-num','Numbers to memorize','sec-num',crTable('',['Number','What it means','Source'],nums.map(r=>[`<b class=crn>${r[1]}</b>`,r[2],crRef(r[3])])),closed,nums.length+' numbers')}
  ${crSecHTML('crs-lab','Lab reference ranges used in this lab','sec-lab',`<p class=small>NCLEX standard ranges, except amylase and lipase (Ch 51 slide 79).</p>`+crTable('',['Lab','Reference range','Exam 4 link'],CR_LABS.map(r=>[`<b>${r[0]}</b>`,`<span class=crn>${r[1]}</span>`,r[2]])),closed,CR_LABS.length+' labs')}
  </section></div>`};
VIEWS.cram.after=()=>{crDLShow()};

/* ---------- Night-before sheet ---------- */
VIEWS.night=()=>{const chs=crChs();const items=crRows(NIGHT),traps=crRows(NTRAPS),nums=crRows(CR_NUM).filter(r=>r[4]);
  return `<div class=night>
  <div class=nt-head><div><span class=nt-eye>Night before · Exam 4 · Tue 12/8</span><h2>The short list</h2><p>${items.length} must-knows, ${nums.length} numbers, ${traps.length} traps${filter==='all'?'':' for '+CH[filter].name}. Read once, slowly. Then sleep.</p></div>
  <button class="btn primary crdl" hidden onclick="crSave('night')" title="Saves an HTML file; open it and print to PDF">Download sheet</button></div>
  <div class=nt-grid>
   <section class=nt-col><h3>Must-knows</h3>${chs.map(c=>{const it=items.filter(r=>r[0]===c);return it.length?`<div class="nt-ch ch${c}"><h4><i></i>${CH[c].name}</h4><ol>${it.map(r=>`<li>${r[1]} <span class=s>${r[2]}</span></li>`).join('')}</ol></div>`:''}).join('')}</section>
   <aside class=nt-side>
    <section class=nt-box><h3>Numbers</h3><table class=nt-num>${nums.map(r=>`<tr><td><b>${r[1]}</b></td><td>${r[2]} <span class=s>${r[3].replace('Ch ','')}</span></td></tr>`).join('')}</table></section>
    <section class="nt-box nt-trap"><h3>Traps</h3><ul>${traps.map(r=>`<li>${r[1]} <span class=s>Ch ${r[0]} ${r[2]}</span></li>`).join('')}</ul></section>
    <section class="nt-box nt-calm"><h3>Before you sleep</h3><p>Lay out ID, pencil, calculator if allowed. Set two alarms. Eat breakfast.</p></section>
   </aside></div></div>`};

VIEWS.night.after=()=>{crDLShow()};
/* ---------- Redo missed ---------- */
// NGN items carry no id; give them the id check.js uses so their results save under a unique key.
function crNgIds(){if(typeof NGN==='undefined')return;NGN.forEach(c=>c.items.forEach((q,k)=>{if(!q.id)q.id=c.id+'-i'+k}))}
crNgIds();
function rdNgEx(c,k){const E=c.ehr;const notes=E.notes.filter(x=>!x[3]).slice();let un=null;if(c.unfold){for(let j=k;j>=0;j--){if(c.unfold[j]){un=c.unfold[j];break}}}if(un)notes.push([un[0],un[1],1]);
  return [['Nurses\' notes',notes.map(n=>`<div class="note${n[2]?' today':''}"><b>${esc(n[0])}</b><div>${n[1]}</div></div>`).join('')],['History & physical',`<div class=hp>${E.hp}</div>`],
   ['Vital signs',`<table class=t><tr><th>Time</th><th>Temp</th><th>HR</th><th>RR</th><th>BP</th><th>SpO₂</th><th>Pain</th></tr>${E.vs.map(v=>`<tr>${v.map(x=>`<td>${esc(String(x))}</td>`).join('')}</tr>`).join('')}</table>`],
   ['Labs',`<table class=t><tr><th>Lab (reference range)</th><th>${esc(E.labcols[0])}</th><th>${esc(E.labcols[1])}</th></tr>${E.labs.map(l=>`<tr><td>${esc(l[0])} <span class=small>(${esc(l[1])})</span></td><td>${esc(l[2])}</td><td>${esc(l[3])}${l[4]?' '+l[4]:''}</td></tr>`).join('')}</table>`],
   ['Orders',`<ul class=orders>${E.orders.map(o=>`<li>${o}</li>`).join('')}</ul>`]]}
function rdPools(){crNgIds();const P=[];const add=(key,lab,arr,map)=>{if(typeof arr==='undefined'||!arr)return;arr.forEach(q=>P.push({key,lab,q:map?map(q):q}))};
  add('QB','Quiz bank',typeof QB!=='undefined'?QB:null);add('SW','Spin wheel',typeof SW!=='undefined'?SW:null);add('PM','Patient of the moment',typeof PM!=='undefined'?PM:null);
  add('TR','Check yourself',typeof TR!=='undefined'?TR:null);add('MK','Mock exam',typeof MK!=='undefined'?MK:null);
  if(typeof NGN!=='undefined')NGN.forEach(c=>c.items.forEach((it,k)=>P.push({key:'NGN',lab:'NGN case',q:Object.assign({tp:c.tp},it,{_case:c,_k:k})})));
  add('XQ','Practice',typeof XQ!=='undefined'?XQ:null);
  const seen=new Set();return P.filter(p=>{if(!p.q||!p.q.id||seen.has(p.q.id))return false;seen.add(p.q.id);return true})}
function rdMissed(){return rdPools().filter(p=>{const r=QRES[p.q.id];const t=TOPIC(p.q.tp);return r&&r[0]<r[1]&&t&&inFilter(t)})}
function rdPrep(p){const q=p.q;if(p.key==='PM'&&q.mon){const m=q.mon;return Object.assign({},q,{stem:`<div class=rd-mon><b>● ${esc(m.who)}</b> · ${esc(m.dx)}<span>HR ${m.hr} · BP ${esc(m.bp)} · SpO₂ ${m.spo2}% · RR ${m.rr} · T ${esc(m.t)}</span></div>`+q.stem})}
  if(p.key==='NGN'&&q._case){const c=q._case;return Object.assign({},q,{ex:rdNgEx(c,q._k),stem:`<p class=small><b>${esc(c.title)}</b> · ${esc(c.who)} · item ${q._k+1} of 6</p>`+q.stem})}
  return q}
const rdSnip=h=>{const s=String(h).replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();return s.length>150?s.slice(0,147)+'…':s};
let RDS=null;
function rdStart(ids,mode){if(!ids.length)return;RDS={list:mode==='shuffle'?shuffle(ids):ids.slice(),i:0,cleared:0,still:[],done:false};if(location.hash==='#redo-go')route();else location.hash='redo-go'}
function rdStartAll(mode){rdStart(rdMissed().map(p=>p.q.id),mode)}
function rdOne(id){rdStart([id],'order')}
VIEWS.redo=(arg)=>{if(arg==='go'&&RDS)return rdSessionHTML();
  const miss=rdMissed();const chs=crChs();
  if(!miss.length)return `<div class=sec-h><h2>Redo missed</h2><p>Every question you missed in any section: quiz bank, spin wheel, patient of the moment, check yourself, mock exam, NGN cases and practice sets.</p></div>
   <div class="card rd-empty"><div class=rd-emo>✓</div><h3>Nothing to redo${filter==='all'?'':' in '+CH[filter].name}</h3><p>No missed questions are saved. Questions you miss anywhere in the lab show up here until you get them right.</p><div class=qbtns><button class="btn primary" onclick="location.hash='quiz'">Go to the quiz bank</button><button class=btn onclick="location.hash='mock'">Take a mock exam</button></div></div>`;
  const byPool={};miss.forEach(p=>byPool[p.lab]=(byPool[p.lab]||0)+1);
  return `<div class=sec-h><h2>Redo missed</h2><p>Every question you missed across all sections, grouped by chapter and topic. Get one right and it leaves this list.</p></div>
  <div class="card rd-top"><div class=rd-big><b>${miss.length}</b><small>to redo</small></div><div class=rd-pools>${Object.entries(byPool).map(([k,n])=>`<span class=pill>${esc(k)} · ${n}</span>`).join('')}</div>
   <div class=qbtns><button class="btn primary big" onclick="rdStartAll('order')">Redo all (${miss.length})</button><button class=btn onclick="rdStartAll('shuffle')">Redo all, shuffled</button></div></div>
  ${chs.map(c=>{const ms=miss.filter(p=>TOPIC(p.q.tp).ch===c);if(!ms.length)return'';const tps=G.filter(t=>t.ch===c&&ms.some(p=>p.q.tp===t.id));
   return `<details class="crsec rd-ch ch${c}" open><summary><span class="pill ${CH[c].cls}">Ch ${c}</span><b>${CH[c].name}</b><small>${ms.length} missed</small><button class="btn rd-chbtn" onclick="event.preventDefault();rdStart(${esc(JSON.stringify(ms.map(p=>p.q.id))).replace(/"/g,'&quot;')},'order')">Redo chapter</button></summary><div class=crbody>
    ${tps.map(t=>{const tm=ms.filter(p=>p.q.tp===t.id);return `<div class=rd-topic><div class=rd-th><span class="pill ${CH[c].cls}">${label(t)}</span><b>${esc(t.title)}</b><span class=small>${tm.length}</span></div>
     ${tm.map(p=>{const r=QRES[p.q.id];return `<div class=rd-row><span class="pill rd-pool">${esc(p.lab)}</span><span class=rd-sn>${esc(rdSnip(p.q.stem))}</span><span class=rd-sc>${r[0]}/${r[1]}</span><button class=btn onclick="rdOne('${p.q.id}')">Redo</button></div>`}).join('')}</div>`}).join('')}</div></details>`}).join('')}`};
function rdSessionHTML(){const n=RDS.list.length;
  return `<div class=rd-sess><div class=rd-bar><a href="#redo" class=small onclick="RDS=null">← Back to the list</a><span class=pill>Redo · ${Math.min(RDS.i+1,n)} of ${n}</span><span class="pill ok" id=rdcl>${RDS.cleared} cleared</span></div><div class=progressbar><i id=rdprog style="width:${100*RDS.i/n}%"></i></div><div id=rdq></div></div>`}
VIEWS.redo.after=(arg)=>{if(arg==='go'&&RDS)rdShow()};
function rdShow(){const host=$('#rdq');if(!host||!RDS)return;const n=RDS.list.length;
  if(RDS.i>=n){RDS.done=true;const left=rdMissed().length;
    host.innerHTML=`<div class="card rd-end"><h2>${RDS.cleared} of ${n} cleared</h2><p>${RDS.still.length?`${RDS.still.length} still missed. They stay on your list.`:'Every question in this set is now correct.'} ${left} left to redo overall.</p>
    <div class=qbtns>${RDS.still.length?`<button class="btn primary" onclick="rdStart(RDS.still,'shuffle')">Redo the ${RDS.still.length} still missed</button>`:''}<button class=btn onclick="RDS=null;location.hash='redo'">Back to the list</button></div></div>`;return}
  const id=RDS.list[RDS.i];const p=rdPools().find(x=>x.q.id===id);if(!p){RDS.i++;return rdShow()}
  host.innerHTML='';const h=document.createElement('div');host.appendChild(h);
  renderQ(rdPrep(p),h,{counter:`${p.lab} · ${RDS.i+1} of ${n}`,onDone:(s,m)=>{const ok=s>=m;if(ok)RDS.cleared++;else RDS.still.push(id);
    const cl=$('#rdcl');if(cl)cl.textContent=RDS.cleared+' cleared';
    const b=document.createElement('div');b.className='pager';b.innerHTML=`<span class="rd-msg ${ok?'ok':'no'}">${ok?'✓ Cleared from your redo list':'Still missed: it stays on your list'}</span><button class="btn primary">${RDS.i+1<n?'Next →':'See results'}</button>`;
    b.querySelector('button').onclick=()=>{RDS.i++;const pr=$('#rdprog');if(pr)pr.style.width=(100*RDS.i/n)+'%';const sp=document.querySelector('.rd-bar .pill');if(sp)sp.textContent=`Redo · ${Math.min(RDS.i+1,n)} of ${n}`;rdShow();$('#main').scrollTop=0};h.appendChild(b)}})}
