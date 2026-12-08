/* ---------- Interactive modes: content (#interact) ----------
   Four interaction types that are NOT multiple choice (Lia 12/3: "same quizzes, interactiveness severely lacking"):
   order (drag-to-sequence), hot (labeled-diagram hotspots), match (timed pair matching), flow (timed branching patient).
   Content rules: NCLEX-level, chapters 50 liver / 51 biliary-pancreas / 21 skin-burns, facts chosen to be absent from the
   QB/SW/PM/TR/MK/NGN/XQ pools (checked by grep on fx tags; see tools/playinteract.py "fx collision" test).
   Every item carries fx:'tested fact' per the uniqueness rule. Accessed lazily by mod_interact.js (this file sorts after it). */
const IX={
/* ---------------- 1. DRAG TO ORDER: steps are listed in the CORRECT order; the UI shuffles them ---------------- */
order:[
{id:'io-chol',ch:'51',title:'Cholangitis with falling BP',
 scn:'Mr. Brandt-Ellery, 63, has jaundice, fever 39.4 °C (102.9 °F) and RUQ pain from a bile duct stone. He is now confused, BP 84/50, HR 122. Order your actions.',
 fx:'cholangitis response order: stabilize, cultures before antibiotics, then urgent biliary drainage',
 steps:[
  {t:'Place him on a monitor and recheck airway, vital signs and level of consciousness',why:'He is unstable, so airway, breathing and circulation come before any task.'},
  {t:'Insert a large-bore IV and draw blood cultures and a lactate level',why:'Cultures must be drawn before the first antibiotic dose; the IV also gives fluid access.'},
  {t:'Give the ordered IV fluid bolus and broad-spectrum antibiotic',why:'Early fluids and antibiotics treat the sepsis; an infected, blocked duct will not clear with drugs alone.'},
  {t:'Keep him NPO and prepare consent and transport for urgent biliary drainage (ERCP)',why:'The source is an obstructed, infected duct; drainage is the definitive step once he is resuscitating.'}]},
{id:'io-bx',ch:'50',title:'Percutaneous liver biopsy',
 scn:'Ms. Wolcott-Pryce, 52, with suspected cirrhosis, is scheduled for a percutaneous liver biopsy. Order the nursing actions from before the procedure to after it.',
 fx:'liver biopsy nursing sequence: coagulation check, exhale-and-hold breath, right-side lying after',
 steps:[
  {t:'Verify signed consent and acceptable PT/INR and platelet results',why:'A liver that cannot clot can bleed into the abdomen; check coagulation before the needle.'},
  {t:'Position her supine with the right arm raised above the head',why:'This opens the lower right rib spaces so the provider can reach the liver.'},
  {t:'Coach her to exhale and hold her breath while the needle goes in',why:'Holding still at the end of exhalation keeps the liver from moving and lowers the risk of tearing it.'},
  {t:'Turn her onto her right side with a pillow or pressure under the puncture site',why:'Right-side lying compresses the liver against the chest wall and helps seal the puncture.'},
  {t:'Check vital signs and the site often; report falling BP, rising HR or increasing pain',why:'Hemorrhage is the main early complication; a worsening trend matters more than any single number.'}]},
{id:'io-elec',ch:'21',title:'High-voltage electrical injury',
 scn:'Mr. Ferrante-Locke, 36, was shocked by a downed power line and is lying beside it. Order the nursing actions from the moment you arrive.',
 fx:'electrical injury order: power off, airway and cervical spine, cardiac monitoring, fluids for myoglobinuria, then wound survey',
 steps:[
  {t:'Confirm the power source is turned off before touching him',why:'Rescuer safety comes first; a second victim helps no one.'},
  {t:'Open the airway with cervical spine protection and check breathing',why:'Muscle contraction and falls can injure the neck, and breathing can stop.'},
  {t:'Attach a cardiac monitor or obtain a 12-lead ECG',why:'Current passing through the chest can cause dysrhythmias, including delayed ones.'},
  {t:'Start IV fluids as ordered and watch for dark, tea-colored urine',why:'Deep muscle damage releases myoglobin; extra fluid protects the kidneys.'},
  {t:'Inspect for entrance and exit wounds and check distal pulses',why:'Small skin burns hide deeper damage; the wound survey follows life threats.'}]},
{id:'io-hbv',ch:'50',title:'Needlestick from a hepatitis B source',
 scn:'A nurse who never completed hepatitis B vaccination is stuck with a needle used on a client who is HBsAg-positive. Order the post-exposure steps.',
 fx:'hepatitis B needlestick: wash, report at once, test source and exposed, HBIG plus vaccine within 24 hours',
 steps:[
  {t:'Wash the puncture site with soap and water',why:'Immediate cleansing is the first action; flush mucous membranes with water if they were exposed.'},
  {t:'Report the exposure to the supervisor and employee health right away',why:'Prophylaxis works best inside a short window, so the clock starts now.'},
  {t:'Arrange baseline blood testing for the exposed nurse and, with consent, the source client',why:'Results show vaccination and infection status and decide which treatment is needed.'},
  {t:'Receive hepatitis B immune globulin and start the vaccine series, ideally within 24 hours',why:'Immune globulin gives immediate passive protection; the vaccine builds lasting immunity.'},
  {t:'Complete the incident report and schedule follow-up testing',why:'Documentation and repeat testing finish the process but never delay treatment.'}]},
{id:'io-ercp',ch:'51',title:'Recovery after ERCP',
 scn:'Mr. Castellanos-Reyd, 61, returns after ERCP with sedation and throat spray for a common bile duct stone. Order the nursing priorities.',
 fx:'post-ERCP order: sedation and airway, gag reflex before oral intake, abdominal reassessment, then diet advance',
 steps:[
  {t:'Monitor airway, oxygen saturation and sedation until he is awake',why:'Sedation and throat anesthesia threaten the airway first.'},
  {t:'Confirm the gag reflex has returned before anything by mouth',why:'Numb throat tissue raises aspiration risk.'},
  {t:'Reassess the abdomen and vital signs at intervals for pain, rigidity, distention or fever',why:'Pancreatitis, perforation and infection are the feared complications of ERCP.'},
  {t:'Report new pain at once and expect amylase and lipase levels or imaging',why:'Early detection lets the provider treat post-ERCP complications.'},
  {t:'Advance from clear liquids as ordered',why:'Diet is advanced last, once he is awake, swallowing safely and pain-free.'}]},
{id:'io-cell',ch:'21',title:'Cellulitis with fever',
 scn:'Mr. Valtierra-Hume, 57, has a hot, red, swollen lower leg, temperature 38.8 °C (101.8 °F) and HR 108. Order the nursing actions.',
 fx:'cellulitis order: vital signs and sepsis screen, mark margins as baseline, cultures before antibiotic, then reassess against margins',
 steps:[
  {t:'Check vital signs and screen for sepsis',why:'Systemic signs change urgency before any local care.'},
  {t:'Outline the edge of the redness with a skin marker and record the date and time',why:'A baseline lets the team judge spread and response to treatment.'},
  {t:'Collect cultures of any drainage, and blood cultures because he is febrile',why:'Cultures are drawn before the first antibiotic dose.'},
  {t:'Give the ordered IV antibiotic and elevate the leg',why:'Treatment follows cultures; elevation reduces edema and discomfort.'},
  {t:'Recheck the redness against the marked line and report spread beyond it',why:'Spread past the line after treatment starts means the infection is not controlled.'}]}
],
/* ---------------- 2. HOTSPOTS: tap the place on the diagram. zones = labeled regions; qs = prompts ---------------- */
hot:[
{id:'ih-bili',ch:'51',title:'Biliary tree and pancreas',svg:'bili',
 intro:'Tap the structure that fits each clinical picture. Names stay visible; the skill is linking the problem to the place.',
 zones:[['liver','Liver'],['gb','Gallbladder'],['cystic','Cystic duct'],['chd','Common hepatic duct'],['cbd','Common bile duct'],['pduct','Pancreatic duct'],['ampulla','Ampulla of Vater'],['pancreas','Pancreas (head)'],['duo','Duodenum']],
 qs:[
  {z:'cystic',q:'A gallstone lodges in the duct that leaves the gallbladder. She has pain after a fatty meal, but bilirubin and liver enzymes stay normal. Where is it?',
   why:'The cystic duct drains only the gallbladder. Blocking it causes colic or gallbladder inflammation, but bile from the liver still reaches the intestine, so there is no jaundice.',fx:'stone location by effect: cystic duct blockage gives colic without jaundice'},
  {z:'cbd',q:'Labs show a rising direct (conjugated) bilirubin and alkaline phosphatase, and the plan is ERCP stone extraction. The stone sits in the shared duct below where the cystic duct joins. Where is it?',
   why:'The common bile duct carries bile from both the liver and the gallbladder. A stone there causes a cholestatic lab pattern (direct bilirubin and alkaline phosphatase up) and is reached by ERCP through the ampulla.',fx:'locating a stone below the cystic duct junction from cholestatic labs (direct bilirubin, ALP)'},
  {z:'ampulla',q:'One stone sits at the shared opening into the duodenum. Bile and pancreatic juice both back up and lipase rises. Where?',
   why:'At the ampulla of Vater the bile duct and the pancreatic duct usually meet, so one stone can cause cholestasis and gallstone pancreatitis together.',fx:'ampulla stone blocks bile and pancreatic outflow together'},
  {z:'pancreas',q:'A tumor in the head of this organ squeezes the bile duct as it passes through, causing painless jaundice. Which organ?',
   why:'The distal bile duct runs through the pancreatic head, so tumors there compress it early. That is why jaundice can be the first sign.',fx:'pancreatic head mass compresses distal bile duct'},
  {z:'gb',q:'Between meals bile is stored and concentrated here, then squeezed out after a fatty meal. Where?',
   why:'The gallbladder concentrates bile and contracts in response to cholecystokinin released when fat reaches the duodenum.',fx:'gallbladder stores and concentrates bile, contracts to cholecystokinin'},
  {z:'liver',q:'Bile is made continuously by the cells of this organ and drains through the right and left hepatic ducts. Which organ?',
   why:'Hepatocytes make bile; the hepatic ducts collect it and join to form the common hepatic duct.',fx:'hepatocytes make bile, drained by right and left hepatic ducts'},
  {z:'pduct',q:'Lipase and amylase leave the pancreas through this duct. Scarring or a stone here backs enzymes up and can cause pain and fatty stools. Which duct?',
   why:'The main pancreatic duct carries enzymes toward the ampulla. Blockage reduces enzyme delivery to the gut, so fat is poorly digested.',fx:'main pancreatic duct carries enzymes; blockage causes pain and steatorrhea'}
 ]},
{id:'ih-skin',ch:'21',title:'Layers of the skin',svg:'skin',
 intro:'A cross-section of skin. Tap the layer that matches each skin cancer, burn or injection fact.',
 zones:[['corneum','Stratum corneum (outer dead cells)'],['squamous','Squamous cell layer'],['basal','Basal cell layer'],['papillary','Upper (papillary) dermis'],['reticular','Deep (reticular) dermis'],['hypo','Hypodermis (subcutaneous fat)']],
 qs:[
  {z:'basal',q:'Basal cell carcinoma, the most common skin cancer, starts in cells of this layer, the deepest part of the epidermis. Tap it.',
   why:'Basal cells sit at the bottom of the epidermis and keep dividing to replace the cells above them. Basal cell carcinoma grows slowly and rarely spreads.',fx:'basal cell carcinoma originates in the basal layer'},
  {z:'squamous',q:'Squamous cell carcinoma grows from the flat keratinocytes of this layer, often on sun-exposed skin. Tap it.',
   why:'Squamous cells make up the bulk of the epidermis. Squamous cell carcinoma is more likely to spread than basal cell carcinoma, especially on lips and ears.',fx:'squamous cell carcinoma originates in squamous keratinocyte layer'},
  {z:'corneum',q:'After a sunburn the skin peels in 3 to 7 days. Which layer is being shed?',
   why:'A superficial burn damages only the epidermis. The dead outer cells slough off, and healing leaves no scar.',fx:'sunburn peeling sheds stratum corneum'},
  {z:'papillary',q:'In a superficial partial-thickness burn, blisters and a wet pink base are extremely painful. Capillary loops and nerve endings sit in this layer just beneath the epidermis. Tap it.',
   why:'The upper dermis is rich in capillary loops and nerve endings, so exposing it causes weeping, blanching color and severe pain.',fx:'upper dermis holds capillary loops and nerve endings: painful weeping burn base'},
  {z:'reticular',q:'In a deep partial-thickness burn, healing depends on hair follicles and sweat glands that reach down into this thick layer. Tap it.',
   why:'The deeper the surviving glands and follicles lie, the slower new skin grows. Deep partial burns often take more than 3 weeks and may need grafting.',fx:'deep dermis follicles and glands supply regrowth in deep partial burns'},
  {z:'hypo',q:'Subcutaneous heparin and insulin are injected into this layer of fat and connective tissue. Tap it.',
   why:'The hypodermis insulates and cushions. Drugs placed here absorb more slowly than IM injections, which is why subcutaneous dosing suits steady effect.',fx:'subcutaneous injections deposit in hypodermis'}
 ]}
],
/* ---------------- 3. MATCHING: pairs [term, partner]; UI shuffles both columns, timed with streak ---------------- */
match:[
{id:'im-test',ch:'51',title:'Test ↔ what it shows',fx:'biliary and pancreatic diagnostics matched to purpose (HIDA, MRCP, elastase, fecal fat, EUS, secretin)',
 pairs:[
  ['HIDA scan','Tracer imaging of gallbladder filling and emptying; shows a blocked cystic duct'],
  ['MRCP','Noninvasive MRI of bile and pancreatic ducts, no scope; screen for implanted metal first'],
  ['RUQ ultrasound','First-line imaging for gallstones and widened bile ducts'],
  ['Fecal elastase','Low level points to exocrine pancreatic insufficiency'],
  ['72-hour fecal fat','Measures how much stool fat is lost, confirming steatorrhea'],
  ['Endoscopic ultrasound','Close-up pancreatic images with needle biopsy from inside the GI tract'],
  ['Secretin stimulation','Checks how well the pancreas releases fluid and bicarbonate on command']]},
{id:'im-liver',ch:'50',title:'Liver job ↔ what fails',fx:'liver functions matched to consequence of failure (glucose, drug clearance, estrogen, albumin, clotting factors, ammonia, aldosterone, bile salts)',
 pairs:[
  ['Stores glycogen, makes new glucose','Fasting hypoglycemia; check glucose in a confused client'],
  ['Breaks down many drugs','Sedatives and opioids last longer at usual doses'],
  ['Inactivates estrogen','Spider angiomas, palmar erythema, gynecomastia in men'],
  ['Makes albumin','Low oncotic pressure: ascites and edema'],
  ['Makes clotting factors','Prolonged INR and easy bruising'],
  ['Converts ammonia to urea','Ammonia rises while BUN may fall'],
  ['Clears aldosterone','Sodium and water retention worsens ascites'],
  ['Makes bile salts','Fat malabsorption: pale greasy stools, low vitamins A, D, E, K']]},
{id:'im-burn',ch:'21',title:'Burn problem ↔ nursing focus',fx:'major burn complications matched to nursing focus (Curling ulcer, myoglobinuria, limb perfusion checks, early hyperkalemia, tetanus, hypermetabolism, contracture)',
 pairs:[
  ['Curling ulcer','Stress ulcer after major burn: acid suppression and early enteral feeding'],
  ['Dark tea-colored urine after electrical injury','Myoglobin from muscle damage: notify provider, expect extra fluids'],
  ['Pain out of proportion in a fully burned arm','Check pain, pallor, pulses, paresthesia and paralysis; call provider'],
  ['Peaked T waves on day 1','Hyperkalemia from cell breakdown: watch ECG and potassium'],
  ['Unknown tetanus history','Give tetanus prophylaxis as ordered'],
  ['Hypermetabolic state','High-calorie, high-protein feedings started early'],
  ['Healing skin crossing a joint','Contracture prevention: early range of motion, positioning, splints']]}
],
/* ---------------- 4. BRANCHING CLINICAL-JUDGMENT FLOWS ----------------
   vit0 = starting vitals (t in °F). choice.v = change applied to vitals after that choice; sc 2 best / 1 partial / 0 harmful.
   late = index of the choice that happens if the timer runs out (the passive one). */
flow:[
{id:'if-panc',ch:'51',title:'Pancreatitis: night-shift breathing change',
 intro:'0200. Mr. Ostrander-Pike, 58, has acute biliary pancreatitis on day 2: NPO, IV fluids at 200 mL/h and a morphine PCA.',
 vit0:{hr:104,sbp:128,dbp:74,sp:94,rr:22,t:100.6},
 fx:'branching: new hypoxia in acute pancreatitis, alert client, not opioid depression; recognize pulmonary complication and escalate',
 nodes:[
  {id:'n1',enter:{hr:118,sbp:124,dbp:70,sp:89,rr:28},q:'He says he cannot get a deep breath. SpO2 is 89% on 2 L/min, RR 28, HR 118, BP 124/70. He is awake, speaking in short phrases, with crackles at both bases. What do you do first?',
   late:2,ch:[
    {l:'Raise the head of the bed, increase oxygen per protocol and complete a focused respiratory assessment',sc:2,fb:'Airway and breathing come first. Sitting upright improves lung expansion and raises saturation while you gather data.',v:{sp:3,rr:-2},next:'n2'},
    {l:'Give naloxone for suspected opioid overdose',sc:0,fb:'Opioid respiratory depression is slow, shallow breathing with sedation. He is alert at RR 28, so naloxone treats the wrong problem and removes his pain control.',v:{hr:6,rr:2},next:'n2'},
    {l:'Hold the PCA and recheck in 30 minutes',sc:1,fb:'Holding pain medicine does not treat hypoxia, and 30 minutes is too long to wait with a falling saturation.',v:{sp:-2,rr:2},next:'n2'}]},
  {id:'n2',q:'Sedation scale: awake and alert. PCA history: 3 small doses in 6 hours. Pupils normal. Diminished breath sounds with fine crackles at both bases. Intake exceeds output by 3.2 L since admission. What does this most suggest?',
   late:2,ch:[
    {l:'A pulmonary complication of pancreatitis such as pleural effusion or ARDS, or fluid overload; notify the provider now',sc:2,fb:'Respiratory problems are recognized complications of severe pancreatitis, and the positive fluid balance adds to them. Alert, rapid breathing with low PCA use argues against opioid effect.',v:{},next:'n3'},
    {l:'Anxiety; coach slow breathing',sc:0,fb:'Anxiety is a diagnosis of exclusion. A low saturation with crackles needs a physical explanation.',v:{sp:-3,hr:6},next:'n3'},
    {l:'Atelectasis from shallow breathing; encourage incentive spirometry and reassess later',sc:1,fb:'Incentive spirometry helps, but with hypoxia, crackles and positive fluid balance it should not replace escalation.',v:{sp:-1,rr:1},next:'n3'}]},
  {id:'n3',q:'You call the provider. Which SBAR content matters most?',
   late:2,ch:[
    {l:'Falling SpO2 despite oxygen, rapid breathing, new bilateral crackles, 3.2 L positive balance, alert with low PCA use; request ABG, chest x-ray and bedside evaluation',sc:2,fb:'Specific trends and a clear request let the provider act quickly and rule out opioid effect.',v:{sp:1},next:'n4'},
    {l:'Say he seems short of breath and ask for something to help him sleep',sc:0,fb:'Sedation could further impair breathing, and the report lacks the data needed to decide.',v:{sp:-3,rr:2},next:'n4'},
    {l:'Report vital signs and ask the provider to come when rounds are finished',sc:1,fb:'The data are right, but the delay is unsafe with a worsening saturation.',v:{sp:-2,rr:2},next:'n4'}]},
  {id:'n4',enter:{sp:90,rr:30},q:'Orders arrive: ABG, portable chest x-ray, high-flow oxygen and ICU evaluation. SpO2 is 90% and RR 30. What do you do while you wait?',
   late:2,ch:[
    {l:'Keep continuous pulse oximetry, head of bed up and NPO; ask the provider to review the IV fluid rate; prepare for ICU transfer',sc:2,fb:'Monitoring, positioning and a fluid review address both the lungs and the cause.',v:{sp:3,rr:-3},next:'n5'},
    {l:'Send him to radiology for a CT with a transporter and no monitor',sc:0,fb:'A hypoxic client must never travel unmonitored. Portable imaging was ordered for this reason.',v:{sp:-5,hr:8},next:'n5'},
    {l:'Wait for the ICU team before doing anything else',sc:1,fb:'You can keep monitoring and preparing while the team comes. Waiting passively wastes time.',v:{sp:-1,rr:1},next:'n5'}]},
  {id:'n5',q:'His pain climbs to 7/10 and breathing stays rapid. How do you handle analgesia?',
   late:2,ch:[
    {l:'Give the prescribed analgesic with continuous pulse oximetry, and ask the provider about non-sedating options',sc:2,fb:'Untreated pain makes him splint and breathe shallowly. Safe dosing with monitoring controls pain without hiding respiratory change.',v:{hr:-8,rr:-2,sp:1},next:null},
    {l:'Give the prescribed dose and recheck pain in an hour without added monitoring',sc:1,fb:'Pain relief is right, but no extra monitoring risks missing sedation in a client with limited respiratory reserve.',v:{hr:-4},next:null},
    {l:'Stop all pain medicine to protect his breathing',sc:0,fb:'Unrelieved pain worsens splinting, shallow breathing and anxiety.',v:{hr:8,rr:3,sp:-2},next:null}]}],
 take:['Alert, rapid breathing with crackles is not opioid depression.','Respiratory complications such as pleural effusion and ARDS can follow severe pancreatitis.','Report trends with data (SpO2, RR, fluid balance, sedation level) and a specific request.','Treat pain safely with monitoring; do not leave it untreated.']},
{id:'if-bx',ch:'50',title:'After the liver biopsy: shoulder pain and falling BP',
 intro:'Three hours after a percutaneous liver biopsy, Ms. Quillfeather-Dane, 61, who has cirrhosis, is on the unit.',
 vit0:{hr:96,sbp:112,dbp:68,sp:97,rr:18,t:98.2},
 fx:'branching: delayed bleeding after liver biopsy, shoulder pain and shock signs, escalate, blood verification',
 nodes:[
  {id:'n1',q:'She reports a dull ache in the right upper abdomen and new right shoulder pain. She looks pale. HR 96, BP 112/68. The dressing is dry. What do you do?',
   late:1,ch:[
    {l:'Recheck vital signs every 15 minutes, keep her on her right side, inspect the site and notify the provider of the trend',sc:2,fb:'Shoulder pain can mean blood irritating the diaphragm. A dry dressing does not exclude bleeding because it may be internal.',v:{hr:6,sbp:-8,dbp:-4},next:'n2'},
    {l:'Give the prescribed analgesic and reassess with routine vital signs in an hour',sc:1,fb:'Treating pain is reasonable, but the hour wait misses a developing bleed.',v:{hr:20,sbp:-22,dbp:-12},next:'n2'},
    {l:'Turn her onto her left side for comfort',sc:0,fb:'Right-side lying compresses the puncture site. Lying on the left removes that pressure and encourages bleeding.',v:{hr:14,sbp:-16,dbp:-9},next:'n2'}]},
  {id:'n2',enter:{hr:112,sbp:96,dbp:58},q:'Now HR 112, BP 96/58. Her skin is cool and damp and her abdomen is firm and tender. Hemoglobin is pending. What next?',
   late:1,ch:[
    {l:'Call the provider and rapid response now, confirm two large-bore IVs, give oxygen, keep her NPO and anticipate type and crossmatch',sc:2,fb:'These signs mean shock from hemorrhage. Early help, access and blood readiness save time.',v:{hr:6,sbp:-6,dbp:-4,sp:1},next:'n3'},
    {l:'Notify the provider and wait for the hemoglobin before other steps',sc:1,fb:'Hemoglobin lags behind acute bleeding. Waiting for it loses time.',v:{hr:12,sbp:-10,dbp:-6},next:'n3'},
    {l:'Sit her upright to ease the abdominal pain',sc:0,fb:'Sitting up lowers BP further in hypovolemia. Treat the bleed, not just the pain.',v:{hr:10,sbp:-12,dbp:-8},next:'n3'}]},
  {id:'n3',enter:{hr:124,sbp:88,dbp:52},q:'The provider suspects intra-abdominal bleeding and orders a fluid bolus, stat hemoglobin, type and crossmatch, INR and urgent CT with interventional radiology. BP 88/52, HR 124.',
   late:1,ch:[
    {l:'Start the bolus as ordered, keep monitoring and prepare her for transfer with a nurse and monitor',sc:2,fb:'Volume support begins at once, and an unstable client travels with monitoring and a nurse.',v:{hr:-6,sbp:8,dbp:5},next:'n4'},
    {l:'Start the bolus, then wait for the radiology team to call before preparing the transfer',sc:1,fb:'The bolus is right, but preparation should run in parallel with treatment.',v:{hr:-2,sbp:4,dbp:2},next:'n4'},
    {l:'Send her to CT with a transporter while the bolus runs',sc:0,fb:'An unstable client must not travel without a nurse and a monitor.',v:{hr:8,sbp:-8,dbp:-5},next:'n4'}]},
  {id:'n4',q:'Hemoglobin is 6.9 g/dL. The provider orders 2 units of packed red blood cells.',
   late:1,ch:[
    {l:'Verify order and unit with a second nurse at the bedside, take vital signs, start slowly, and stay with her for the first 15 minutes',sc:2,fb:'Two-person verification prevents fatal mismatches, and a slow start lets you catch a transfusion reaction early.',v:{hr:-10,sbp:10,dbp:6},next:'n5'},
    {l:'Verify with a second nurse, run the blood fast, and check vital signs only when it finishes',sc:1,fb:'Verification is right, but vital signs and observation during the first minutes are essential.',v:{hr:-4,sbp:6,dbp:4},next:'n5'},
    {l:'Skip the second-nurse check to save time because this is an emergency',sc:0,fb:'Identification errors are the leading cause of severe transfusion reactions. Urgency never removes verification.',v:{hr:6,sbp:-4},next:'n5'}]},
  {id:'n5',q:'Interventional radiology stops the bleeding and she returns to the unit. How do you monitor her now?',
   late:1,ch:[
    {l:'Continue frequent vital signs and report falling BP, rising HR, new abdominal distention or shoulder pain',sc:2,fb:'Re-bleeding can follow treatment, and the same cues give the earliest warning.',v:{hr:-12,sbp:12,dbp:7},next:null},
    {l:'Return to routine every-4-hour vital signs now that the bleeding was treated',sc:1,fb:'Monitoring should stay close after a bleed until she is clearly stable.',v:{hr:-6,sbp:6,dbp:3},next:null},
    {l:'Let her walk and eat right away to speed recovery',sc:0,fb:'After a bleed she needs bed rest and monitoring, with diet advanced only as ordered.',v:{hr:6,sbp:-6},next:null}]}],
 take:['Right shoulder pain after biopsy can signal bleeding into the abdomen.','A dry dressing does not rule out internal hemorrhage.','Right-side lying after biopsy compresses the puncture site.','Never skip two-person blood verification, even in an emergency.']},
{id:'if-burn',ch:'21',title:'Burn day 5: changing wound and temperature',
 intro:'Mr. Pellegrino-Voss, 44, burn day 5, flame burn covering 32% of his trunk and arms. A low-grade fever and fast pulse are expected in this hypermetabolic phase.',
 vit0:{hr:104,sbp:118,dbp:70,sp:96,rr:20,t:100.4},
 fx:'branching: invasive burn wound infection signs (dark green-black, odor, early eschar separation) with hypothermia and sepsis, cultures before antibiotics',
 nodes:[
  {id:'n1',q:'During the dressing change you see a dark green-black area with a sweet musty odor. The eschar is separating early at the edge and the surrounding skin is newly red and swollen. What do you do?',
   late:2,ch:[
    {l:'Recognize possible invasive wound infection, document and photograph the change per policy, and notify the provider',sc:2,fb:'Color change, odor, early eschar separation and new redness are warning signs. Low-grade fever alone does not explain them.',v:{},next:'n2'},
    {l:'Document it as normal healing because low-grade fever is expected in burns',sc:0,fb:'Expected hypermetabolism does not explain local wound changes. Dismissing them delays treatment.',v:{hr:10,rr:2,t:-1.2},next:'n2'},
    {l:'Apply the usual topical agent and recheck at tomorrow\'s dressing change',sc:1,fb:'Topical care continues, but waiting a day delays evaluation of a possible infection.',v:{hr:8,t:-0.8},next:'n2'}]},
  {id:'n2',enter:{t:96.4,hr:128,sbp:100,dbp:58,rr:26},q:'An hour later: temperature 35.8 °C (96.4 °F), HR 128, BP 100/58, RR 26, urine output 25 mL/h and new confusion. What does this mean and what do you do?',
   late:2,ch:[
    {l:'Treat as possible sepsis: notify the provider urgently and start the sepsis protocol as ordered',sc:2,fb:'In burn sepsis a falling temperature, rapid pulse, low urine output and confusion are ominous. A low temperature is not reassuring.',v:{},next:'n3'},
    {l:'Cover him with warm blankets; a lower temperature is reassuring',sc:0,fb:'Hypothermia can be a sign of sepsis in burns. Warmth is reasonable, but it does not replace urgent evaluation.',v:{hr:8,sbp:-6,rr:2},next:'n3'},
    {l:'Recheck his temperature in an hour',sc:1,fb:'Reassessment alone ignores several worsening signs at once.',v:{hr:6,sbp:-4},next:'n3'}]},
  {id:'n3',q:'The provider orders blood cultures, a lactate, wound cultures and a broad-spectrum IV antibiotic. What is the correct order of events?',
   late:2,ch:[
    {l:'Draw blood cultures before the first antibiotic dose, then give the antibiotic promptly',sc:2,fb:'Cultures first preserve the chance to identify the organism, and the antibiotic is not delayed.',v:{hr:-4,sbp:4},next:'n4'},
    {l:'Give the antibiotic first, then draw cultures',sc:0,fb:'Antibiotics before cultures can sterilize the sample and hide the organism.',v:{hr:2},next:'n4'},
    {l:'Draw cultures but hold the antibiotic until every lab result is back',sc:1,fb:'Do not wait for labs; early antibiotics matter in sepsis.',v:{hr:6,sbp:-4},next:'n4'}]},
  {id:'n4',q:'Which precautions protect the other clients on the burn unit?',
   late:2,ch:[
    {l:'Strict hand hygiene, sterile technique for wound care, dedicated equipment, and contact precautions if a resistant organism is suspected',sc:2,fb:'Open burns are a major route of spread. Equipment sharing and poor hand hygiene transmit organisms.',v:{},next:'n5'},
    {l:'No change; the infection is only in his wound',sc:0,fb:'Wound organisms spread by hands and equipment.',v:{},next:'n5'},
    {l:'Start contact precautions only after cultures confirm the organism',sc:1,fb:'Waiting for results leaves other clients exposed. Act on the suspicion.',v:{},next:'n5'}]},
  {id:'n5',enter:{sbp:92,dbp:54},q:'The provider changes the topical agent and requests a surgical evaluation for excision. He is shivering and BP is 92/54. What now?',
   late:2,ch:[
    {l:'Keep the room warm, monitor vital signs and urine output closely, give fluids as ordered, treat pain and prepare for the OR',sc:2,fb:'Warmth, perfusion monitoring and pain control support him through surgery. Cold raises his metabolic demand.',v:{hr:-14,sbp:14,dbp:8,rr:-4,t:1.8},next:null},
    {l:'Cool the room to settle his shivering',sc:0,fb:'Cooling a shivering, hypothermic burn client worsens heat loss and metabolic stress.',v:{hr:6,sbp:-6,t:-1},next:null},
    {l:'Wait to start warming measures until the OR team arrives',sc:1,fb:'Warming should begin now; delay increases metabolic stress.',v:{hr:-4,sbp:4,t:0.6},next:null}]}],
 take:['Dark green-black color, odor and early eschar separation suggest invasive burn wound infection.','Low temperature with tachycardia, low urine output and confusion can mean burn sepsis.','Draw cultures before the first antibiotic dose.','Keep a burn client warm; cold increases metabolic demand.']}
]};
