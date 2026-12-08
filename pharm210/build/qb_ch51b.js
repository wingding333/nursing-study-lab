/* Quiz bank Ch 51, part B (#21–#27). */
QB.push(
/* ---------- #21 Pancreatic insufficiency ---------- */
{id:'qb51-22',tp:'b21',fmt:'mc',fx:'Steatorrhea description: pale, bulky, frothy, foul, visible fat',
stem:`<p>Mr. Halloran, 56, has chronic calcifying pancreatitis from long-term alcohol use. He asks the nurse what his "fatty stools" will look like so he knows what to report.</p><p>Which description should the nurse give?</p>`,
o:[["Pale, bulky and frothy, with a very foul odor and visible fat",1,"Steatorrhea stools are pale, bulky, frothy, offensive-smelling, with visible fat. Colonic bacteria acting on unabsorbed lipids cause the odor."],
["Black, sticky and tarry, with a strong metallic smell",0,"That describes melena from upper GI bleeding."],
["Small, hard and pellet-like, passed with straining",0,"That describes constipation."],
["Green, watery and streaked with clear mucus",0,"That suggests rapid transit or infection."]],
st:"Steatorrhea = fat you can see and smell.",src:"Ch 51 S48"},

{id:'qb51-23',tp:'b21',fmt:'sata',fx:'Chronic pancreatitis key features (gnawing pain, steatorrhea, weight loss, 3 Ps, LUQ mass)',
stem:`<p>Ms. Bjornsdottir, 61, has chronic pancreatitis with pancreatic insufficiency.</p><p>Which findings are consistent with her diagnosis? <b>Select all that apply.</b></p>`,
o:[["Continuous burning, gnawing abdominal pain",1,"Intense, continuous burning or gnawing pain is the major symptom."],["Steatorrhea",1,"Exocrine loss means fat malabsorption."],["Unintended weight loss",1,"Malabsorption causes weight loss."],["Polyuria and polydipsia",1,"Endocrine loss means diabetes."],["A palpable left upper quadrant mass",1,"Possible when a pseudocyst or abscess is present."],["Melena",0,"Not a listed feature."],["Abdominal tenderness more intense than in acute pancreatitis",0,"Tenderness is <b>less</b> intense in chronic than in acute pancreatitis."]],
st:"Chronic = exocrine (fat, weight) + endocrine (diabetes) losses.",src:"Ch 51 S44, S48–52"},

{id:'qb51-24',tp:'b21',fmt:'mc',fx:'Chronic pancreatitis with ascites → also auscultate lungs and ask about orthopnea (respiratory compromise)',
stem:`<p>Mr. Oyelowo, 64, has chronic pancreatitis with massive pancreatic ascites. The nurse has confirmed dullness on percussion and a positive fluid wave.</p><p>Which additional assessment is most important?</p>`,
o:[["Auscultate his lungs and ask about orthopnea",1,"S51–52: respiratory compromise (diminished or adventitious sounds, dyspnea, orthopnea) is a listed feature; auscultate the lungs."],["Palpate deeply for a left upper quadrant mass",0,"A mass may be present (S51), but deep palpation of a tense abdomen is not the priority."],["Check for a Murphy sign under the right ribs",0,"Murphy sign is a cholecystitis exam done by the provider (S15)."],["Tap the face in front of the ear for twitching",0,"Chvostek sign screens for low calcium in ACUTE pancreatitis <b class=std>Std</b>."]],
st:"Big belly fluid → check the lungs.",src:"Ch 51 S51–52"},

/* ---------- #22 Lab values ---------- */
{id:'qb51-25',tp:'b22',fmt:'mx',fx:'Reading results against this lab ranges (amylase 23 to 85, lipase 0 to 160)',
stem:`<p>Mr. Gutierrez, 47, is admitted with abdominal pain. Using this lab's reference ranges (amylase 23 to 85 U/L, lipase 0 to 160 U/L, NCLEX ranges otherwise), the nurse reviews his results.</p><p>For each result, specify its status.</p>`,
cols:['Within range','Above range','Below range'],rowHead:'Result',
rows:[["Amylase 212 U/L",1,"Above the slide's 23–85 U/L; supports pancreatitis."],
["Lipase 148 U/L",0,"Within 0–160 U/L. Amylase and lipase are read together, so one normal value doesn't rule pancreatitis in or out."],
["WBC 15,200/mm³",1,"Above 5,000–10,000/mm³; inflammation."],
["Fasting glucose 184 mg/dL",1,"Above 74–106 mg/dL; the pancreas's endocrine function is stressed."],
["Calcium 7.6 mg/dL",2,"<b class=std>Std</b> Below 9.0–10.5 mg/dL; fat necrosis binds calcium."]],
st:"Apply the exact ranges given. Your professor's rule: always read amylase and lipase together.",src:"Ch 51 S33, S79 (ranges per Lia)"},

{id:'qb51-26',tp:'b22',fmt:'mc',fx:'Rising Hct and BUN in acute pancreatitis = hemoconcentration from third spacing → more IV fluid (Std)',
stem:`<p>Ms. Lefebvre, 52, is on day 1 of acute pancreatitis. Hematocrit 42% on admission, now 51% (female 37% to 47%). BUN 30 mg/dL (10 to 20 mg/dL). HR 112/min.</p><p>How should the nurse interpret these results?</p>`,
o:[["Fluid is leaving her vessels; she needs more IV fluid",1,"Kallikrein raises vascular permeability (S27); fluid shifts out and the blood concentrates <b class=std>Std</b>. IV fluids are a core treatment (S36)."],["Her bleeding has stopped and her blood is rebuilding",0,"Red cells do not rise this fast; this is concentration, not new production."],["Her pancreatitis is improving as expected",0,"Hemoconcentration with tachycardia suggests worsening fluid loss."],["Polycythemia from smoking is the cause",0,"A 9-point jump in a day is not chronic polycythemia."]],
st:"Hct up + BUN up + HR up = dry.",src:"Ch 51 S27, S36; Std"},

{id:'qb51-27',tp:'b22',fmt:'mc',fx:'Hypotension with oliguria outranks expected enzyme and glucose elevations',
stem:`<p>Mr. Andersson, 59, has acute pancreatitis. The nurse reviews his 1400 data.</p><p>Which finding requires immediate follow-up?</p>`,
o:[["BP 86/50 mm Hg with urine output 15 mL/hr",1,"Hypotension with oliguria signals hypovolemic shock and early AKI, both listed complications. Perfusion is failing."],
["Lipase 920 U/L (0 to 160 U/L)",0,"Elevated lipase is expected; the trend matters more than one value."],
["Glucose 162 mg/dL (74 to 106 mg/dL)",0,"Mild hyperglycemia is common and is monitored."],
["HR 104/min with pain rated 6/10",0,"Tachycardia with pain is expected and is reassessed after analgesia."]],
st:"Expected lab abnormalities rank below signs of failing perfusion.",src:"Ch 51 S35"},

/* ---------- #23 PERT ---------- */
{id:'qb51-28',tp:'b23',fmt:'mc',fx:'Needs teaching: skipping enzymes with snacks',
stem:`<p>Ms. Moreau, 57, has chronic pancreatitis and was prescribed pancrelipase delayed-release capsules.</p><p>Which statement indicates a need for further teaching?</p>`,
o:[["\"I can skip a dose when I'm only having a snack.\"",1,"Enzymes are taken with <b>all meals and snacks</b>; any food with fat needs enzymes."],
["\"I'll swallow the capsule whole without chewing it.\"",0,"Correct: don't chew or crush delayed-release forms."],
["\"I'll keep track of how many stools I have each day.\"",0,"Correct: record the number and consistency of stools."],
["\"My stools should become less greasy if this works.\"",0,"Correct: effective therapy means less frequent, less fatty stools."]],
st:"'Further teaching' = find the false statement.",src:"Ch 51 S45–46, S55"},

{id:'qb51-29',tp:'b23',fmt:'mx',fx:'Troubleshooting PERT problems: missed snack doses vs dose adjustment vs mucosal irritation',
stem:`<p>Mr. Takeda, 62, started pancrelipase 2 weeks ago. For each problem he reports, specify the most likely cause.</p>`,
cols:['Doses missed with snacks','Dose may need provider adjustment','Capsule contents irritating the mouth'],rowHead:'Problem',
rows:[["Greasy stools only after his afternoon snack",0,"Enzymes are needed with snacks as well as meals (S55)."],["Greasy stools after every meal although each dose is taken on time",1,"Dose depends on the severity of malabsorption (S46); the provider adjusts it."],["Sore, red lips after sprinkling capsule beads on food",2,"Enzymes irritate the mucosa; beads sprinkled on food must be swallowed at once without chewing, then the lips wiped <b class=std>Std</b>. Never chew or crush them (S55)."],["Weight still falling despite doses with all meals and snacks",1,"Ongoing malabsorption with correct timing suggests the dose is too low (S46)."],["Oily stool after a bedtime snack he eats without capsules",0,"A snack without enzymes leaves fat undigested (S55)."]],
st:"Ask: missed, too little, or misused?",src:"Ch 51 S46, S55; Std"},

{id:'qb51-30',tp:'b23',fmt:'cloze',fx:'Give with each meal and snack, swallowed whole; evaluate by stool number and consistency',
stem:`<p>A nurse is administering pancrelipase to Ms. Varga-Lee, 66, who has pancreatic insufficiency.</p>`,
s:'The nurse gives the enzymes {0} and evaluates effectiveness by {1}.',
b:[[["with each meal and snack, swallowed whole",1,"Take with all meals and snacks; don't chew or crush."],["once daily at bedtime, crushed in applesauce",0,"Wrong timing and crushing destroys the delayed-release coating."],["only when stools are greasy",0,"Enzymes are scheduled with food, not PRN."]],
[["recording stool number and consistency",1,"This is the slide's monitoring method."],["checking serum lipase daily",0,"Serum lipase reflects pancreatic inflammation, not oral enzyme effect."],["measuring urine output",0,"Not an enzyme outcome."]]],
st:"PERT: with food, whole, judged by stools.",src:"Ch 51 S45–46"},

/* ---------- #24 Pancreatic cancer ---------- */
{id:'qb51-31',tp:'b24',fmt:'sata',fx:'Findings that raise suspicion of pancreatic cancer (back pain, new diabetes, clay stools, calf pain, taste change)',
stem:`<p>Mr. Vasquez, 71, a former smoker, reports losing 9 kg in 2 months "without really trying."</p><p>Which additional findings would increase the nurse's suspicion of pancreatic cancer? <b>Select all that apply.</b></p>`,
o:[["Dull abdominal pain that radiates to his back",1,"Vague, dull, nonspecific pain radiating to the back is listed."],["New-onset diabetes",1,"Glucose intolerance or new-onset DM is listed."],["Clay-colored stools and dark urine",1,"Obstruction of the bile duct by a pancreatic head tumor."],["Pain and swelling in the left calf",1,"Thrombophlebitis/VTE is common because the tumor causes a hypercoagulable state."],["Food tasting metallic or rancid",1,"The professor's clinical note: \"food tastes like metal… rancid.\""],["Sudden, severe RUQ pain after a fatty meal",0,"This points to biliary colic or cholecystitis."],["Weight gain with edema",0,"Unexplained weight loss is the cancer cue."]],
st:"Pancreatic cancer = vague, slow, systemic: weight loss, new DM, clots, obstruction signs.",src:"Ch 51 S58, S61–63"},

{id:'qb51-32',tp:'b24',fmt:'mc',fx:'Return of biliary obstruction cues (itching, clay stools) in pancreatic cancer → report',
stem:`<p>Ms. Grant, 68, has metastatic pancreatic cancer and had a biliary stent placed 2 months ago. The home health nurse reviews today's visit.</p><p>Which finding is the priority to report?</p>`,
o:[["Itching and clay-colored stools since yesterday",1,"Clay-colored stools (S62) and pruritus (S89–90) are bile-obstruction signs; their return suggests the stent may be blocked <b class=std>Std</b>."],["Fatigue that is worse late in the afternoon",0,"Weakness and fatigue are listed, expected cues of advanced cancer (S62)."],["Food that tastes like metal at dinner",0,"Taste change is a known symptom (S63 note); manage it through nutrition."],["Weight down 0.5 kg since last week",0,"Gradual weight loss is expected from tumor energy demand (S63–64); it is monitored, not urgent."]],
st:"A new change beats an old, expected symptom.",src:"Ch 51 S62–64, S89–90; Std"},

{id:'qb51-33',tp:'b24',fmt:'mc',fx:'Why VTE is common in pancreatic cancer: thromboplastic tumor products → hypercoagulable state',
stem:`<p>Mr. Lambert, 70, has pancreatic adenocarcinoma. His daughter asks why the nurse checks his calves every shift and why he receives a daily anticoagulant.</p><p>Which explanation is accurate?</p>`,
o:[["Products from the tumor make his blood clot more easily",1,"S58–60: necrotic tumor products are thromboplastic, causing a hypercoagulable state; VTE is a common complication."],["His chemotherapy makes his blood far too thin to clot",0,"Thin blood would raise bleeding risk, not call for an anticoagulant."],["Clots form only because he is on bed rest",0,"Immobility adds risk, but the cancer itself causes hypercoagulability."],["The cancer has spread into his leg veins",0,"Spread is to nodes, liver, lung and peritoneum, not leg veins."]],
st:"Pancreatic tumor = sticky blood.",src:"Ch 51 S58–60"},

/* ---------- #25 Labs/diagnosis pancreatic cancer ---------- */
{id:'qb51-34',tp:'b25',fmt:'mx',fx:'Role of each test: EUS, CEA, CA 19-9, PTC',
stem:`<p>A nurse is preparing teaching about tests for suspected pancreatic cancer.</p><p>For each test, specify its main purpose on the slides.</p>`,
cols:['Gold standard for detecting the tumor','May give early information that tumor cells are present','Monitors a proven diagnosis and spread or recurrence','Alternative to ERCP with biliary drain placement'],rowHead:'Test',
rows:[["Endoscopic ultrasonography (EUS)",0,"EUS is now considered the gold standard for tumor detection and diagnosis."],
["Carcinoembryonic antigen (CEA)",1,"CEA is elevated in most clients and may give early information about tumor cells."],
["CA 19-9",2,"A tumor marker for monitoring a proven diagnosis and watching for spread or recurrence."],
["Percutaneous transhepatic cholangiography (PTC)",3,"An alternative to ERCP that allows placement of a percutaneous transhepatic biliary drain."]],
st:"Each test has one signature job on the slide.",src:"Ch 51 S65–66"},

{id:'qb51-35',tp:'b25',fmt:'mc',fx:'CA 19-9 tracks a proven diagnosis; it does not diagnose',
stem:`<p>Mr. Novotny, 66, has abdominal pain and jaundice. He asks the nurse, "Will the CA 19-9 blood test tell me if I have pancreatic cancer?"</p><p>Which response is accurate?</p>`,
o:[["\"It's mainly used to track the cancer after it's diagnosed.\"",1,"CA 19-9 monitors a proven diagnosis and surveils for spread or recurrence."],
["\"Yes, a high CA 19-9 confirms the diagnosis on its own.\"",0,"No single marker confirms the diagnosis; EUS is the gold standard."],
["\"No, it only measures how well your liver is working right now.\"",0,"CA 19-9 is a tumor marker, not a liver function test."],
["\"It's used to decide which chemotherapy drugs you'll receive.\"",0,"That isn't its stated purpose."]],
st:"Diagnosis vs monitoring: CA 19-9 is for monitoring.",src:"Ch 51 S65"},

{id:'qb51-36',tp:'b25',fmt:'mc',fx:'Amylase and lipase are nonspecific: they also rise in renal failure, bowel ischemia and salivary disease, so an elevation supports but cannot confirm a diagnosis',
stem:`<p>Ms. Ruiz-Ortega, 69, has jaundice and a 6 kg weight loss. She does not drink alcohol. Lipase 240 U/L (0 to 160 U/L); amylase 118 U/L (23 to 85 U/L). She asks, “Does a high level pin down exactly what is wrong?”</p><p>Which response is accurate?</p>`,
o:[["“Other conditions also raise these enzymes, so they can't confirm a cause”",1,"Amylase and lipase rise with renal failure, bowel ischemia, salivary disease and pancreatic tumors, so an elevation is nonspecific; her jaundice and weight loss still need a full work-up."],["“Yes, enzymes this high confirm acute pancreatitis by themselves.”",0,"Elevated enzymes are not specific to pancreatitis."],["“These are liver tests, so they only reflect your jaundice.”",0,"Amylase and lipase are pancreatic enzymes, not liver tests."],["“They rise only after heavy alcohol use, so the lab is wrong.”",0,"Many causes raise these enzymes, not only alcohol."]],
st:"A high amylase or lipase is nonspecific; it cannot name the cause.",src:"Ch 51 S65 (Std)"},

/* ---------- #26 NG tube maintenance ---------- */
{id:'qb51-37',tp:'b26',fmt:'mc',fx:'No NG drainage with distention → check connections and placement, flush per order',
stem:`<p>Mr. O'Shea, 70, is 1 day post-Whipple with an NG tube to low continuous suction. There has been no drainage for 2 hours. His abdomen is more distended and he is nauseated.</p><p>Which action should the nurse take?</p>`,
o:[["Check connections and placement, then flush per order and check return",1,"No drainage means the tube may be blocked. The slide says: no drainage → flush/irrigate per order, with return. Then confirm placement."],
["Increase the suction to high continuous to pull out more fluid",0,"High continuous suction can damage the mucosa and the fresh anastomosis; the slide specifies low continuous or high intermittent."],
["Advance the NG tube 5 cm so it reaches pooled fluid",0,"<b class=std>Std</b> The surgeon repositions an NG after gastric surgery; blind advancement risks the anastomosis."],
["Clamp the tube for an hour and give the PRN antiemetic",0,"Clamping worsens distention."]],
st:"No output plus distention: troubleshoot patency first.",src:"Ch 51 S70–71"},

{id:'qb51-38',tp:'b26',fmt:'sata',fx:'Full NG maintenance bundle from S71 (HOB, output, pH, securing, suction settings)',
stem:`<p>Ms. Petrović, 63, is 1 day after pancreatic surgery. Her NG tube is attached to suction for gastric decompression, and the nurse is writing her NG care plan.</p><p>Which entries belong in the plan? <b>Select all that apply.</b></p>`,
o:[["Keep the head of the bed at 30° or higher",1,"The slide: at least 30°, and ignore the picture with the HOB flat."],["Measure and record NG output",1,"Output is measured; she may need fluid replacement based on it."],["Check aspirate pH to confirm gastric placement",1,"The slide lists checking pH."],["Secure the tube to the client",1,"Keep it attached and secured."],["Use low continuous or high intermittent suction",1,"These are the slide's suction settings."],["Keep her flat to reduce suture tension",0,"Semi-Fowler's reduces tension and supports lung expansion."],["Replace NG losses only if output exceeds 2 L",0,"Replacement is based on measured output and the provider's order, not a fixed 2 L threshold."]],
st:"NG care: position, patency, placement, output, secure.",src:"Ch 51 S70–71"},

{id:'qb51-39',tp:'b26',fmt:'mc',fx:'Dislodged NG after Whipple → secure in place and notify surgeon (no repositioning)',
stem:`<p>The NG tube of Mr. Kowalski, 72, post-Whipple day 2, appears to have pulled out about 8 cm.</p><p>Which action should the nurse take?</p>`,
o:[["Secure the tube where it is and notify the surgeon",1,"<b class=std>Std</b> After a Whipple, the NG passes near fresh anastomoses. Blind repositioning risks injury, so the surgeon decides."],
["Push the tube back in to the original mark",0,"Blind advancement risks perforating the gastrojejunostomy."],
["Remove the tube completely and observe",0,"Decompression is still needed."],
["Check placement with an air bolus and resume suction",0,"Air auscultation isn't reliable; the tube is still displaced."]],
st:"After gastric/pancreatic surgery, NG position is the surgeon's call.",src:"Ch 51 S70–71 (Std)"},

/* ---------- #27 Whipple ---------- */
{id:'qb51-40',tp:'b27',fmt:'hl',fx:'POD 8 findings needing follow-up (leak drainage, rising output, hyperglycemia, fever with pain)',
stem:`<p>Ms. Harrington, 64, is on post-operative day 8 after a Whipple procedure.</p><p><b>Click to highlight the findings that require immediate follow-up.</b></p>`,
p:["0800: Semi-Fowler's. JP drainage changed from serosanguineous to",["clear, colorless and bile-tinged",1,"Clear, colorless, bile-tinged drainage suggests an anastomotic leak; most disruptions occur on days 7–10."],", output",["increased from 60 mL to 240 mL over 8 hours",1,"Rising output with that character signals a leak."],". Incision edges",["approximated, no redness",0,"A healing incision."],". NG output 150 mL/8 hr, green. Glucose",["212 mg/dL",1,"<b class=std>Std</b> Unstable diabetes is a listed complication; a value well above 74–106 mg/dL needs treatment."],". BP 124/76 mm Hg, HR 88/min. Bowel sounds",["hypoactive in all quadrants",0,"Sounds are present and unchanged, and she is passing flatus, so bowel function is slowly returning; keep checking bowel sounds and stools (S74)."],", unchanged from yesterday; passing flatus. Reports",["severe new abdominal pain with T 38.6 °C (101.5 °F)",1,"Fever with severe pain is the slide's cue for intra-abdominal abscess."],"."],
st:"Whipple red flags: drainage character, output trend, fever with pain, glucose.",src:"Ch 51 S70, S74"},

{id:'qb51-41',tp:'b27',fmt:'sata',fx:'Post-Whipple monitoring set (glucose, hemorrhage, infection, bowel function, abscess)',
stem:`<p>Mr. Lindahl, 66, is 2 days post-Whipple.</p><p>Which assessments are priorities in the post-operative plan? <b>Select all that apply.</b></p>`,
o:[["Frequent blood glucose checks",1,"Diabetes: check blood glucose often."],["Pulse, BP, skin color and LOC",1,"These detect hemorrhage."],["Temperature and wound redness or induration",1,"These detect wound infection."],["Bowel sounds and stools",1,"These detect bowel obstruction."],["Temperature plus reports of severe pain",1,"These detect intra-abdominal abscess."],["Daily serum ammonia",0,"Not a listed Whipple parameter."],["Visual acuity",0,"Not related to Whipple complications."]],
st:"Use slide 74's 'monitor for' list as the answer key.",src:"Ch 51 S74"},

{id:'qb51-42',tp:'b27',fmt:'mx',fx:'Structures removed in a Whipple',
stem:`<p>Mrs. Ito, 61, asks what will be removed in her Whipple procedure for cancer of the head of the pancreas.</p><p>For each structure, specify whether it is removed.</p>`,
cols:['Removed','Not removed'],rowHead:'Structure',
rows:[["Head of the pancreas",0,"The proximal head of the pancreas is removed."],["Duodenum",0,"Removed."],["A portion of the jejunum",0,"Removed."],["Gallbladder",0,"Removed."],["Part or all of the stomach",0,"Partial or total gastrectomy is part of the procedure."],["The liver",1,"The liver isn't removed; the common bile duct is anastomosed to the jejunum."],["Both kidneys",1,"Not involved."]],
st:"Whipple removes the head of the pancreas and its neighbors along the GI path, then reconnects to the jejunum.",src:"Ch 51 S69"}
);
