/* Sim Lab module data — Ch 51 Biliary & Pancreas (b14–b27). Engine: mod_sim.js (SIM[]). Every step/check targets the topic's blueprint focus. */
{
const S51=[
/* ---------- #14 Cholecystitis: signs & symptoms ---------- */
{id:'sim-b14',tp:'b14',title:'Cholecystitis: read the cues',region:'gut',
intro:'Ms. Vantongeren, 44, arrives 2 hours after a cheeseburger and milkshake holding her right side. Sort her cues and decide what they mean (Ch 51 S13–16).',
steps:[
{kind:'sort',prompt:'Which findings fit cholecystitis, and which point to a different abdominal problem?',buckets:['Fits cholecystitis','Points elsewhere'],items:[
['RUQ pain radiating to the right scapula after a high-fat meal',0,'Classic cholecystitis pain: RUQ, radiates to the right shoulder or scapula, triggered by a high-fat or high-volume meal (S13–14).'],
['Eructation (belching) and flatulence after meals',0,'Dyspepsia, eructation and flatulence are listed key features (S13–14).'],
['Inspiratory arrest when the provider palpates under the right ribs',0,'Murphy sign = inspiratory arrest; performed only by the provider (S14–15).'],
['Pain in the LUQ radiating to the left flank after a holiday of drinking',1,'LUQ pain to the left flank after drinking is the professor\'s acute pancreatitis case (S78), not gallbladder.'],
['Burning epigastric pain that eases after eating',1,'Relief with food suggests a duodenal ulcer <b class=std>Std</b>; cholecystitis pain is triggered by eating.'],
['Pain that began at the umbilicus and moved to the RLQ',1,'Periumbilical pain migrating to the RLQ suggests appendicitis <b class=std>Std</b>.']]},
{kind:'vitals',prompt:'Her monitor alarms 1 hour later. What is the best interpretation?',mon:{who:'Ms. Vantongeren, 44',dx:'Suspected acute cholecystitis',hr:112,bp:'134/82',spo2:97,rr:22,t:'38.5 °C (101.3 °F)',alarm:['t','hr']},options:[
['Fever and tachycardia fit gallbladder inflammation; report and expect a rising WBC',1,'Fever is a listed sign, and ↑WBC (5,000 to 10,000/mm³) is the expected lab (S14, 16). Tachycardia accompanies fever and pain.'],
['These vitals are expected after a fatty meal and need no report',0,'A fatty meal triggers pain, not a fever of 38.5 °C (101.3 °F); fever signals inflammation and is reported.'],
['Fever this high means the stone has passed and pain will resolve',0,'A passed stone would reduce symptoms; fever indicates ongoing inflammation.'],
['The pattern indicates hypovolemic shock; lay her flat immediately',0,'BP 134/82 mm Hg is not shock. Flat positioning is for colic with shock (S24).']]},
{kind:'sort',prompt:'Her labs return. Sort each result.',buckets:['Expected ↑ in cholecystitis','Not a cholecystitis marker on the slide'],items:[
['WBC 14,600/mm³ (5,000 to 10,000/mm³)',0,'↑WBC = inflammation (S16).'],
['Alkaline phosphatase 172 U/L (30 to 120 U/L)',0,'↑Alk phos is listed (S16).'],
['AST 68 U/L (0 to 35 U/L)',0,'↑AST is listed (S16).'],
['Total bilirubin 2.3 mg/dL (0.3 to 1.0 mg/dL)',0,'↑Bilirubin is listed, especially if bile flow is blocked (S16).'],
['Troponin I 0.01 ng/mL (under 0.04 ng/mL)',1,'Normal and not a gallbladder marker; may be drawn to rule out cardiac pain <b class=std>Std</b>.'],
['Hemoglobin A1C 5.4% (under 5.7%)',1,'Normal and unrelated to acute inflammation.']]},
{kind:'pick',prompt:'Which new finding suggests a stone is now blocking bile flow?',scene:'<p>Day 2: Ms. Vantongeren\'s pain is 5/10. She asks for the bathroom hat to be removed. The nurse inspects it first.</p>',options:[
['Pale, clay-colored stool and tea-colored urine',1,'Clay stools and dark urine appear when bile flow is blocked (S14).'],
['Continued belching and a feeling of fullness',0,'Expected cholecystitis features (S13), not a sign of new obstruction.'],
['Nausea after a few sips of broth',0,'N/V is an expected feature; it does not show duct obstruction.'],
['Right shoulder ache when she takes a deep breath',0,'Referred pain to the right shoulder is a typical cholecystitis pattern (S13).']]}],
check:[
{fmt:'mc',stem:`<p>A nurse is caring for Mr. Brisbois, 39, a lean distance runner who reports recurrent abdominal pain.</p><p>Which statement by the client is most consistent with cholecystitis?</p>`,
o:[["“After a big plate of fries, the ache spreads up to my right shoulder blade.”",1,"Your response is correct: Mr. Thibodeaux describes RUQ pain radiating to the right scapula after a high-fat meal, the classic pattern (S13–14). Thin clients still get it, especially on very low-fat diets (S10)."],
["“The burning in my upper belly gets better as soon as I eat something.”",0,"Your response is incorrect: relief with food fits a duodenal ulcer <b class=std>Std</b>. His gallbladder pain would be triggered by eating."],
["“The pain is high on my left and bores through to my back when I lie flat.”",0,"Your response is incorrect: LUQ/mid-epigastric boring pain worse supine is acute pancreatitis (S32)."],
["“It started around my belly button and then settled low on my right side.”",0,"Your response is incorrect: periumbilical pain moving to the RLQ suggests appendicitis <b class=std>Std</b>."]],
st:"Match the pain map: RUQ → right shoulder/scapula after fatty food = gallbladder.",src:"Ch 51 S10, 13–14"},
{fmt:'mc',stem:`<p>The provider documents a positive Blumberg sign for Ms. Ekwueme, 51, who has suspected acute cholecystitis.</p><p>How should the nurse interpret this finding?</p>`,
o:[["Inspiratory arrest during deep palpation under the right costal margin",0,"Your response is incorrect: that is the Murphy sign, the other provider-performed sign on the slide (S14–15)."],
["Rebound tenderness when pressure on the abdomen is released",1,"Your response is correct: Blumberg sign = rebound tenderness, a sign of peritoneal irritation from Ms. Ekwueme's inflamed gallbladder (S14). Only the provider performs it (S15)."],
["Bluish discoloration around the umbilicus from retroperitoneal bleeding",0,"Your response is incorrect: periumbilical bruising is the Cullen sign of hemorrhagic pancreatitis <b class=std>Std</b>."],
["Ecchymosis of the flanks that develops over 24 to 48 hours",0,"Your response is incorrect: flank ecchymosis is the Grey Turner sign <b class=std>Std</b>, not a gallbladder sign."]],
st:"Blumberg = rebound; Murphy = inspiratory arrest. Both are provider-only.",src:"Ch 51 S14–15"}]},

/* ---------- #15 Chronic cholecystitis with biliary obstruction ---------- */
{id:'sim-b15',tp:'b15',title:'Chronic cholecystitis: when bile can\'t get out',region:'gut',
intro:'Mr. Gallardo-Reyes, 66, ignored vague post-meal discomfort for 3 years. Now he is yellow and itching. Trace each sign back to the blocked bile (Ch 51 S7, 15, 89–90).',
steps:[
{kind:'order',prompt:'Put the course of chronic cholecystitis in order.',items:[
['Repeated episodes of cystic duct obstruction','Chronic disease starts with repeated obstruction (S7).'],
['Chronic inflammation; calculi often present','Each obstruction inflames the wall (S7).'],
['The gallbladder atrophies','Long-term inflammation shrinks the organ (S7).'],
['Slow, vague symptoms; client delays care','Symptoms develop slowly, so clients wait (S15).'],
['Late signs: jaundice, icterus, clay stools, dark urine','Late signs of biliary obstruction finally bring him in (S15).']]},
{kind:'sort',prompt:'Match each finding to its mechanism.',buckets:['Bilirubin/bile salts in skin & tissue','No bile reaching the gut','Conjugated bilirubin in urine'],items:[
['Pruritus worse at night',0,'Bile salts and bilirubin deposited in skin cause itching (S89–90).'],
['Yellow sclera (icterus)',0,'Excess circulating bilirubin stains tissue (S15).'],
['Clay-colored stool',1,'No bilirubin reaches the gut to color stool (S15).'],
['Bulky, fatty, floating stools (steatorrhea)',1,'No bile → fat not absorbed (S15).'],
['Dark, frothy urine',2,'Conjugated bilirubin is excreted by the kidneys (S89–90).']]},
{kind:'pick',prompt:'Which lab does the nurse review first to explain all three of his complaints?',scene:'<p>Mr. Gallardo-Reyes reports itching, putty-colored stools and urine "like cola that foams."</p>',options:[
['Total bilirubin',1,'Professor\'s ARS Q1: excess circulating bilirubin causes pruritus, clay stools and dark frothy urine (S89–90).'],
['Serum lipase',0,'Lipase matters for pancreatic involvement but does not explain these three findings (S90).'],
['WBC count',0,'WBC reflects inflammation, not the cause of all three findings (S90).'],
['AST and ALT',0,'LFTs matter but are not the first priority on the professor\'s question (S90).']]},
{kind:'pick',prompt:'Which additional finding should the nurse report because of lost bile flow?',scene:'<p>While bathing him, the nurse notes several new findings.</p>',options:[
['Bruises on both forearms he cannot explain',1,'No bile → ↓vitamin K absorption → bleeding risk; check PT/INR <b class=std>Std</b>.'],
['Dry, flaky skin on his lower legs',0,'Common in older adults; not a direct result of blocked bile.'],
['Scratch marks across his upper back',0,'Expected from his pruritus; already explained by bilirubin in skin.'],
['Mild discomfort after a large dinner',0,'Expected chronic cholecystitis symptom (S13).']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Nakashima, 67, has chronic cholecystitis. He tells the nurse his stools now “float and leave an oily ring in the toilet bowl.”</p><p>Which explanation should the nurse give?</p>`,
o:[["Bile is not reaching the intestine, so dietary fat is not being absorbed",1,"Your response is correct: his oily, floating stools are steatorrhea from lack of bile, which reduces fat absorption (S15)."],
["The pancreas has stopped making enough digestive enzymes to break down fat",0,"Your response is incorrect: enzyme loss causes steatorrhea in chronic pancreatitis (S48), but Mr. Nakashima's problem is blocked bile from the gallbladder."],
["Bilirubin is not reaching the intestine, so the stool has lost its color",0,"Your response is incorrect: that explains clay-colored stool (S15), not oily floating stool."],
["Inflammation in the gallbladder is speeding up movement through the colon",0,"Your response is incorrect: the problem is fat malabsorption, not rapid transit."]],
st:"Bile emulsifies fat: no bile → steatorrhea; no bilirubin → clay color.",src:"Ch 51 S15"},
{fmt:'mx',stem:`<p>A nurse is screening Ms. Brightwater, 58, who has chronic cholecystitis.</p><p>For each statement, specify whether it suggests biliary obstruction or is expected with chronic cholecystitis alone.</p>`,
cols:['Suggests biliary obstruction','Expected without obstruction'],rowHead:'Client statement',rows:[
["“My urine looks like cola and foams when I void.”",0,"Dark, frothy urine = conjugated bilirubin spilling into urine from blocked bile flow (S15, 89–90)."],
["“I feel bloated and burp a lot after greasy meals.”",1,"Fullness, eructation and flatulence after fatty food are expected cholecystitis features (S13)."],
["“My stools have turned the color of putty.”",0,"Clay-colored stools mean no bilirubin reaches the gut (S15)."],
["“I itch all over, especially at night.”",0,"Pruritus comes from bile salts/bilirubin deposited in the skin when flow is blocked (S89–90)."],
["“I get a vague ache under my ribs after large meals.”",1,"Episodic vague upper abdominal pain is the usual chronic pattern (S13)."]],
st:"Color changes (skin, stool, urine) + itching = obstruction.",src:"Ch 51 S13, 15, 89–90"}]},

/* ---------- #16 Biliary drain care ---------- */
{id:'sim-b16',tp:'b16',title:'Biliary drain: bedside check',region:'gut',
intro:'Mr. Szabo, 71, has an external percutaneous transhepatic biliary drain for a stricture. Run his drain check (Ch 51 S20; Ch 50 S85).',
steps:[
{kind:'sort',prompt:'Match each description to the drain type.',buckets:['Internal','Internal/external','External'],items:[
['All bile flows into the duodenum; no bag',0,'Internal drain: all bile enters the duodenum (S20).'],
['Part of the bile drains to a bag, part to the duodenum',1,'Internal/external: part drains to a bag (S20).'],
['All bile drains out to a bag',2,'External drain (S20).'],
['Long-term, may later be capped',2,'Long-term external drains may be capped (S20).']]},
{kind:'sort',prompt:'Sort the nurse\'s actions.',buckets:['Correct drain care','Needs correction'],items:[
['Hang the bag below the insertion site',0,'Gravity drainage (S20).'],
['Record bile amount and color each shift',0,'A drop in drainage means the drain is not working (S20); color shows bile vs blood <b class=std>Std</b>.'],
['Flush with sterile saline only when prescribed, using gentle forward pressure',0,'"May have orders to flush" (S20); forward pressure only <b class=std>Std</b>.'],
['Pull back on the syringe to check for bile return',1,'Do not aspirate unless ordered <b class=std>Std</b>.'],
['Clip the bag to the IV pole so it stays off the floor',1,'Above the insertion site, bile cannot drain by gravity (S20).'],
['Clamp the external drain during ambulation',1,'Clamping without an order stops drainage; capping is a provider decision (S20).']]},
{kind:'vitals',prompt:'Day 4: output fell from 380 mL to 45 mL in 24 hours. What is the priority?',mon:{who:'Mr. Szabo, 71',dx:'External biliary drain, day 4',hr:118,bp:'104/62',spo2:95,rr:22,t:'38.9 °C (102.0 °F)',alarm:['t','hr']},options:[
['Assess the drain and site, then report fever with falling output',1,'↓Bile drainage = drain not working (S20). With fever and tachycardia, occlusion/cholangitis must be reported now <b class=std>Std</b>.'],
['Document the lower output as expected healing',0,'Falling drainage plus fever is not healing; the drain may be blocked (S20).'],
['Irrigate forcefully to clear the catheter',0,'Flush only per order with gentle pressure <b class=std>Std</b>.'],
['Give acetaminophen and recheck in 4 hours',0,'Treating the fever hides the cue and delays the report.']]},
{kind:'pick',prompt:'What does the nurse teach before discharge about the bag?',scene:'<p>Mr. Szabo will go home with the external drain. His wife will empty the bag.</p>',options:[
['Keep it lower than where the tube enters the skin, day and night',1,'Bag lower than insertion site (S20).'],
['Keep it level with the tube so bile does not flow back',0,'Level positioning loses the gravity gradient (S20).'],
['Empty it only when completely full to save supplies',0,'A heavy, overfull bag pulls on the catheter and hides output changes <b class=std>Std</b>.'],
['Disconnect it at night and cap the catheter',0,'Capping needs a provider order (S20).']]}],
check:[
{fmt:'mc',stem:`<p>A nurse is assessing the insertion site of Mr. Okonjo's external percutaneous transhepatic biliary drain, placed 2 days ago.</p><p>Which finding requires follow-up?</p>`,
o:[["Green-brown fluid soaking the gauze around the catheter",1,"Your response is correct: bile around the catheter means a leak at the site <b class=std>Std</b>; Mr. Okonjo's bile should flow into the bag, not onto the skin."],
["260 mL of golden-green bile in the bag over 8 hours",0,"Your response is incorrect: steady bile output shows the drain is working; a reduction would signal failure (S20)."],
["The bag hanging from the bed frame below his flank",0,"Your response is incorrect: below the insertion site is the correct gravity position (S20)."],
["Mild tenderness at the site with no redness or warmth",0,"Your response is incorrect: mild tenderness 2 days after placement without signs of infection is expected."]],
st:"Bile belongs in the bag; on the dressing it is a leak.",src:"Ch 51 S20"},
{fmt:'mc',stem:`<p>A preceptor observes a new nurse flushing Ms. Eberhardt's internal/external biliary drain as prescribed.</p><p>Which action by the new nurse requires intervention?</p>`,
o:[["Scrubbing the catheter hub with antiseptic before attaching the syringe",0,"Your response is incorrect: hub antisepsis prevents infection <b class=std>Std</b> and is appropriate."],
["Drawing back on the syringe to see whether bile returns",1,"Your response is correct: the drain is flushed with gentle forward pressure; aspirating is not done unless ordered <b class=std>Std</b>, because it can pull debris or tissue into Ms. Eberhardt's catheter."],
["Using sterile normal saline in the volume on the order",0,"Your response is incorrect: sterile saline per order is the standard flush (S20)."],
["Pushing the saline slowly with gentle forward pressure",0,"Your response is incorrect: gentle forward pressure is correct technique <b class=std>Std</b>."]],
st:"Flush forward only, per order.",src:"Ch 51 S20"}]},

/* ---------- #17 Laparoscopic cholecystectomy: post-op ---------- */
{id:'sim-b17',tp:'b17',title:'Lap chole: post-op recovery',region:'gut',
intro:'Ms. Abernethy-Cole, 48, is 3 hours out from a laparoscopic cholecystectomy. Recover her safely and get her home (Ch 51 S21–23).',
steps:[
{kind:'order',prompt:'Order the post-op respiratory routine.',items:[
['Assess pain and give the prescribed analgesic','Pain must be controlled first (S23).'],
['Splint the incisions with a pillow','Coughing is done with the incision splinted (S23).'],
['Cough and deep breathe','After pain control and splinting (S23).'],
['Ambulate','Ambulation also helps CO₂ shoulder pain (S21).']]},
{kind:'pick',prompt:'She reports a sharp ache in her right shoulder. What should the nurse do?',scene:'<p>Ms. Abernethy-Cole: "My shoulder hurts more than my belly." Incisions are dry. VS stable.</p>',options:[
['Explain it is from the CO₂ gas, apply heat, and help her walk',1,'CO₂ insufflation → radiating shoulder pain; heat may help; AMBULATE (S21).'],
['Keep her in bed until the shoulder pain resolves',0,'Ambulation, not bed rest, helps the gas absorb (S21).'],
['Notify the surgeon of possible bile leak',0,'Shoulder pain after lap chole is expected; bile leak shows as ↑abdominal pain, fever, jaundice <b class=std>Std</b>.'],
['Apply an ice pack and elevate the arm',0,'The slide recommends heat (S21).']]},
{kind:'vitals',prompt:'Which action fits these vitals?',mon:{who:'Ms. Abernethy-Cole, 48',dx:'Lap chole, 3 hr post-op',hr:94,bp:'126/78',spo2:91,rr:14,t:'37.3 °C (99.1 °F)',alarm:['spo2']},options:[
['Give analgesia if due, splint, and coach deep breathing and coughing',1,'Shallow breathing from incisional pain → ↓SpO₂; cough/deep breathe once pain is controlled and splinted (S23).'],
['Increase oxygen and keep her flat',0,'Flat positioning reduces lung expansion; the cause (shallow breaths) needs correcting.'],
['Hold all opioids to protect her respirations',0,'Uncontrolled pain prevents deep breathing (S23); RR 14 is not depressed.'],
['Call the rapid response team',0,'SpO₂ 91% with stable vitals is managed first with pulmonary hygiene.']]},
{kind:'sort',prompt:'Discharge teaching: which reports go to the surgeon?',buckets:['Expected — manage at home','Report'],items:[
['Shoulder ache that eases with walking',0,'CO₂ pain (S21).'],
['Mild incisional soreness',0,'Expected; less pain than open surgery (S21).'],
['Fever with worsening abdominal pain',1,'Infection or bile leak <b class=std>Std</b>.'],
['Yellowing of the eyes',1,'Jaundice suggests a retained stone or duct injury <b class=std>Std</b>.'],
['Green-brown drainage from an incision',1,'Bile-colored drainage = bile leak <b class=std>Std</b>.']]}],
check:[
{fmt:'mc',stem:`<p>A nurse is reviewing post-operative prescriptions for Mr. Lundqvist-Ortiz, 55, after a laparoscopic cholecystectomy.</p><p>Which prescription should the nurse question?</p>`,
o:[["Bed rest until the morning of post-operative day 1",1,"Your response is correct: the slide says AMBULATE after lap chole (S21); bed rest worsens Mr. Lundqvist-Ortiz's CO₂ shoulder pain and delays the quick recovery that makes MIS the gold standard."],
["Acetaminophen 1 g IV every 6 hours for pain",0,"Your response is incorrect: IV acetaminophen is a listed post-op analgesic (S23)."],
["Heating pad on low to the right shoulder as needed",0,"Your response is incorrect: heat may help CO₂ shoulder pain (S21)."],
["Incentive spirometer 10 times per hour while awake",0,"Your response is incorrect: supports coughing and deep breathing (S23) <b class=std>Std</b>."]],
st:"Lap chole = up and walking.",src:"Ch 51 S21, 23"},
{fmt:'mc',stem:`<p>Ms. Whitfield, 50, is 2 hours post laparoscopic cholecystectomy and rates her incisional pain 6/10. She says, “Opioids make me vomit; is there anything else through my IV?”</p><p>Which prescription does the nurse anticipate?</p>`,
o:[["IV acetaminophen on a scheduled basis",1,"Your response is correct: the slide lists opioids, IV acetaminophen and/or IV anti-inflammatory for post-op pain (S23); a non-opioid IV option fits Ms. Whitfield's opioid-induced vomiting."],
["Meperidine IM every 3 to 4 hours as needed",0,"Your response is incorrect: meperidine is an opioid, is rarely used, and IM dosing is not preferred (S82–83)."],
["Oral ursodiol twice daily with meals",0,"Your response is incorrect: ursodiol dissolves stones long term (S19); it is not an analgesic, and her gallbladder is gone."],
["Morphine by PCA with a basal infusion",0,"Your response is incorrect: PCA morphine is the professor's pick for acute pancreatitis pain (S82–83), and it is still an opioid."]],
st:"Post-op lap chole analgesia: opioids, IV acetaminophen, IV anti-inflammatory.",src:"Ch 51 S23",fx:'non-opioid IV analgesic choice after lap chole'}]},

/* ---------- #18 Post-cholecystectomy syndrome ---------- */
{id:'sim-b18',tp:'b18',title:'Post-cholecystectomy syndrome: phone triage',region:'gut',
intro:'You are the surgical clinic nurse returning calls from clients weeks to months after cholecystectomy. Spot PCS (Ch 51 S23).',
steps:[
{kind:'sort',prompt:'Sort each call.',buckets:['Expected recovery','Fits PCS','Other urgent problem'],items:[
['POD 1: right shoulder ache that eases with walking',0,'CO₂ referred pain is expected (S21).'],
['Week 6: repeated epigastric pain with vomiting',1,'PCS = repeated abdominal/epigastric pain with vomiting and/or diarrhea weeks to months later (S23).'],
['Month 3: recurring abdominal pain and loose stools',1,'Pain + diarrhea months later = PCS (S23).'],
['POD 2: fever, worsening RUQ pain and yellow eyes',2,'Early fever + jaundice suggests bile leak or retained stone <b class=std>Std</b>; not PCS timing.'],
['Week 1: mild incision soreness with coughing',0,'Expected incisional pain.']]},
{kind:'pick',prompt:'What does the nurse tell the week-6 caller?',scene:'<p>Mrs. Kowalewska, 54: "I keep getting this pain in my upper stomach and I threw up again today. I thought I was fixed."</p>',options:[
['These symptoms need evaluation; I will schedule you with the surgeon',1,'PCS symptoms are reported and worked up (S23); ERCP may be used <b class=std>Std</b>.'],
['This is gas left over from surgery and will pass',0,'CO₂ pain occurs in the first days, not 6 weeks later (S21).'],
['Stop eating solid food for a week',0,'Not a recommendation; she needs evaluation.'],
['It is normal for pain to return once the gallbladder is gone',0,'Recurring pain with vomiting is not normal; it is PCS (S23).']]},
{kind:'sort',prompt:'Which parts of the definition must be present?',buckets:['Part of the PCS definition','Not part of it'],items:[
['Repeated abdominal or epigastric pain',0,'Core feature (S23).'],
['Vomiting and/or diarrhea',0,'Accompanies the pain (S23).'],
['Onset weeks to months after surgery',0,'Timing (S23).'],
['Right shoulder pain on post-op day 1',1,'CO₂ pain (S21).'],
['Jaundice within 48 hours of surgery',1,'Early complication <b class=std>Std</b>.']]}],
check:[
{fmt:'mc',stem:`<p>A nurse reviews messages from four clients who had a cholecystectomy.</p><p>Which client's report is consistent with post-cholecystectomy syndrome?</p>`,
o:[["Ms. Pedersen, post-op day 1: right shoulder ache that improves when she walks",0,"Your response is incorrect: Ms. Pedersen's shoulder ache is expected CO₂ pain (S21)."],
["Mr. Achebe, day 4: incision redness 3 cm wide with a temperature of 38.4 °C (101.1 °F)",0,"Your response is incorrect: Mr. Achebe's findings suggest a wound infection <b class=std>Std</b>, not PCS."],
["Ms. Lindgren, week 8: repeated episodes of epigastric pain with vomiting",1,"Your response is correct: repeated epigastric pain with vomiting weeks to months after surgery is the slide definition of PCS (S23)."],
["Mr. Haddix, week 1: mild soreness at the umbilical incision when he coughs",0,"Your response is incorrect: Mr. Haddix's incisional soreness is expected early in recovery."]],
st:"PCS = pain + vomiting/diarrhea, weeks to months later.",src:"Ch 51 S21, 23"},
{fmt:'mx',stem:`<p>Ms. Lindgren's post-cholecystectomy syndrome is being caused by a retained stone in the common bile duct.</p><p>For each finding, indicate whether it points to that obstructing stone.</p>`,
cols:['Points to an obstructing stone','Not an obstruction sign'],rowHead:'Finding',rows:[
["Dark, tea-colored urine",0,"Conjugated bilirubin spills into the urine when bile flow is obstructed (S89–90)."],
["Clay-colored (pale) stools",0,"No bile pigment reaches the gut, so the stools lose color (S15)."],
["New yellowing of the sclerae",0,"Jaundice reflects backed-up bilirubin from the blocked duct <b class=std>Std</b>."],
["Mild soreness at a healed port site",1,"An old incision is unrelated to a bile-duct obstruction."]],
st:"Obstruction behind PCS = jaundice, dark urine, clay stools.",src:"Ch 51 S15, S89–90"}]},

/* ---------- #19 Biliary colic: priority interventions ---------- */
{id:'sim-b19',tp:'b19',title:'Biliary colic: act fast',region:'gut',
intro:'Mr. Fairweather, 57, has known gallstones. At 2100 he calls out with severe cramping RUQ pain. Run the priority sequence (Ch 51 S24).',
steps:[
{kind:'vitals',prompt:'What does the nurse do first?',mon:{who:'Mr. Fairweather, 57',dx:'Biliary colic',hr:126,bp:'86/52',spo2:95,rr:26,t:'37.4 °C (99.3 °F)',alarm:['hr','bp']},options:[
['Assess for shock: he is tachycardic and hypotensive',1,'Colic can occur with tachycardia, pallor, diaphoresis, prostration → assess for possible shock (S24).'],
['Raise the head of the bed to ease breathing',0,'HOB is kept FLAT if shock occurs (S24).'],
['Leave to obtain the PRN opioid from the med room',0,'The slide says stay with the client (S24).'],
['Offer a warm compress to the RUQ',0,'Comfort measure; shock assessment comes first.']]},
{kind:'order',prompt:'Order the slide\'s colic-with-shock sequence.',items:[
['Assess for possible shock (VS, skin, LOC)','Assessment first (S24).'],
['Notify the provider or Rapid Response Team','Then call for help (S24).'],
['Stay with the client','Do not leave (S24).'],
['Keep the HOB flat while shock signs persist','Positioning for shock (S24).']]},
{kind:'sort',prompt:'Which findings are shock cues during colic?',buckets:['Shock cue — report','Expected colic pain behavior'],items:[
['Ash-gray, pale skin',0,'Listed with severe colic (S24).'],
['Diaphoresis',0,'Listed (S24).'],
['Prostration (extreme exhaustion)',0,'Listed (S24).'],
['HR 126/min',0,'Tachycardia (S24).'],
['Pain that comes in waves',1,'Wave-like pain = duct spasm pushing the stone (S24), not shock.'],
['Guarding the RUQ',1,'Expected pain response.']]},
{kind:'pick',prompt:'The RRT arrives. Which collaborative care does the nurse anticipate next?',scene:'<p>HR 118, BP 96/60 after a fluid bolus. Pain 8/10. He is vomiting.</p>',options:[
['IV fluids, analgesia, NPO and imaging',1,'Manage pain (priority problem), rest the gut, IV fluids (S17–19); NPO/ultrasound <b class=std>Std</b>.'],
['Low-fat clear-liquid tray to settle his stomach',0,'Rest the gut while vomiting and unstable (S19).'],
['Ambulate him to pass gas',0,'Ambulation is for CO₂ pain after lap chole (S21).'],
['Start oral ursodiol to dissolve the stone',0,'Ursodiol is long-term dissolution (S19), not acute colic care.']]}],
check:[
{fmt:'mc',stem:`<p>During severe biliary colic, Mr. Delacourt, 60, becomes ash-gray and diaphoretic. HR 124/min, BP 88/54 mm Hg. The nurse has called the rapid response team. His wife says, “Please go get him something for the pain right now.”</p><p>Which response is best?</p>`,
o:[["“I'll get his pain medicine and come right back.”",0,"Your response is incorrect: the slide says stay with the client during colic with possible shock (S24)."],
["“I need to stay with him; help is on the way and I'll use the call light.”",1,"Your response is correct: Mr. Delacourt has shock cues; the nurse stays with him and keeps the HOB flat while the RRT comes (S24)."],
["“Let's sit him up so he can breathe easier until they arrive.”",0,"Your response is incorrect: HOB stays flat if shock occurs (S24)."],
["“Pain like this is expected with gallstones; it will pass soon.”",0,"Your response is incorrect: pain with hypotension and tachycardia is not reassuring; it needs urgent action."]],
st:"Colic + shock: assess, call RRT, STAY, flat.",src:"Ch 51 S24"},
{fmt:'mc',stem:`<p>Mr. Brandvold, 58, has biliary colic. He is pale and diaphoretic; HR 122/min, BP 90/56 mm Hg. The nurse reviews the prescriptions just entered.</p><p>Which prescription should the nurse question?</p>`,
o:[["Elevate the head of the bed to 45 degrees for comfort",1,"Your response is correct: Mr. Brandvold has shock cues, and the slide says keep the HOB flat if shock occurs (S24)."],
["Lactated Ringer's 1,000 mL IV bolus over 30 minutes",0,"Your response is incorrect: IV fluids are part of treatment (S19) and support his low BP."],
["NPO until further notice",0,"Your response is incorrect: resting the gut is part of medical treatment (S19)."],
["Morphine 2 mg IV every 2 hours as needed for pain",0,"Your response is incorrect: acute pain is the priority problem and opioids are used (S17–18) <b class=std>Std</b>."]],
st:"Shock = flat; question any order that raises the HOB.",src:"Ch 51 S19, 24"}]},

/* ---------- #20 Acute pancreatitis: S&S & home management ---------- */
{id:'sim-b20',tp:'b20',title:'Acute pancreatitis: admit to discharge',region:'gut',
intro:'Mr. Castellano, 46, has LUQ pain boring into his back after a holiday weekend. Recognize his signs, then send him home safely (Ch 51 S32–42).',
steps:[
{kind:'sort',prompt:'Which findings fit acute pancreatitis?',buckets:['Expected in acute pancreatitis','Not typical'],items:[
['Continuous, boring mid-epigastric/LUQ pain to the back',0,'S32.'],
['Pain worse lying supine, eased in the fetal position',0,'S32, 36.'],
['Jaundice',0,'Listed with assessment (S32).'],
['Hypoactive bowel sounds',0,'Ileus is a complication; assess bowel sounds (S35–36).'],
['RUQ pain to the right shoulder after fried food',1,'Cholecystitis pattern (S13).'],
['Pain relieved by lying flat and still',1,'Supine worsens pancreatic pain (S32).']]},
{kind:'vitals',prompt:'Day 2. Which finding needs immediate intervention?',mon:{who:'Mr. Castellano, 46',dx:'Acute pancreatitis, day 2',hr:104,bp:'108/70',spo2:90,rr:30,t:'38.0 °C (100.4 °F)',alarm:['rr','spo2']},options:[
['RR 30 with SpO₂ 90%: assess lungs for effusion/ARDS and report',1,'Rising RR is the priority (ARS Q2): pleural effusion, infiltrates, ARDS (S35, 91–92).'],
['HR 104: expected with pain; recheck in 4 hours',0,'Tachycardia matters, but the respiratory change is the immediate threat (S91–92).'],
['Temp 38.0 °C (100.4 °F): give acetaminophen first',0,'Low-grade fever is expected; breathing comes first.'],
['BP 108/70: start a fluid bolus before anything else',0,'BP is acceptable; the respiratory decline is the priority.']]},
{kind:'pick',prompt:'Day 4: pain is controlled and enzymes are falling. What is his first oral intake?',scene:'<p>The provider writes "advance diet as tolerated."</p>',options:[
['Clear liquids',1,'First feeding = clear liquids (S39).'],
['Small, high-protein, low-fat bland meals',0,'Comes after clears are tolerated (S39).'],
['Full liquids with milkshakes for calories',0,'High fat stimulates the pancreas (S39).'],
['Regular diet',0,'Too fast after NPO (S39).']]},
{kind:'sort',prompt:'Discharge choices: which show he understands home management?',buckets:['Understands','Needs teaching'],items:[
['Five or six small meals a day',0,'"Small and frequent meals are best" (S41, 86).'],
['Bland, low-fat, high-carbohydrate, high-protein foods',0,'S39.'],
['Report clay stools or dark urine',0,'Biliary complications (S87).'],
['Coffee is fine if I keep it to one cup',1,'Avoid caffeine (S39).'],
['A beer in moderation on holidays',1,'Alcohol is avoided, not "in moderation" (S84–85).'],
['Three large meals so my stomach rests between',1,'Small, frequent meals (S41).']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Ferreira-Holt, 50, is being discharged after acute pancreatitis. He asks which drinks he can have at home.</p><p>Which choice indicates he understands the teaching?</p>`,
o:[["“Sparkling water with lime.”",1,"Your response is correct: it has no caffeine or alcohol, both of which Mr. Ferreira-Holt must avoid (S39, 84–85)."],
["“Unsweetened green tea.”",0,"Your response is incorrect: tea contains caffeine, which is avoided (S39)."],
["“Diet cola, since it has no sugar.”",0,"Your response is incorrect: cola contains caffeine (S39)."],
["“One light beer on the weekend.”",0,"Your response is incorrect: alcohol is avoided completely, not in moderation (S84–85)."]],
st:"No caffeine (tea, coffee, cola, chocolate), no alcohol.",src:"Ch 51 S39, 84–85"},
{fmt:'mx',stem:`<p>A nurse reviews the 0800 data for Ms. Galloway-Ruiz, 49, on day 2 of acute pancreatitis.</p><p>For each finding, specify whether it is expected or requires immediate intervention.</p>`,
cols:['Expected','Requires immediate intervention'],rowHead:'Finding',rows:[
["Glucose 142 mg/dL (74 to 106 mg/dL)",0,"Mild hyperglycemia is expected and monitored (S91–92)."],
["RR 31/min with diminished breath sounds at the bases",1,"Pulmonary complications (effusion, ARDS) are the priority (S35, 91–92)."],
["Curls on her side with knees drawn up",0,"Fetal position eases pancreatic pain (S36)."],
["Urine output 15 mL/hr for 2 hours",1,"Oliguria signals hypovolemia/AKI (S35) <b class=std>Std</b> (goal ≥ 30 mL/hr)."],
["HR 102/min",0,"Tachycardia with pain is expected; trended (S91–92)."]],
st:"Breathing and perfusion problems beat expected pancreatitis findings.",src:"Ch 51 S35–36, 91–92"}]},

/* ---------- #21 Pancreatic insufficiency: S&S ---------- */
{id:'sim-b21',tp:'b21',title:'Pancreatic insufficiency: two glands, two problems',region:'gut',
intro:'Mr. Okwuosa, 58, has chronic calcifying pancreatitis. Separate his exocrine and endocrine losses (Ch 51 S43–52).',
steps:[
{kind:'sort',prompt:'Sort each finding by the function lost.',buckets:['Exocrine loss','Endocrine loss'],items:[
['Pale, bulky, frothy, foul-smelling stools',0,'Steatorrhea (S48).'],
['Visible fat in the stool',0,'S48.'],
['Weight loss despite eating',0,'Malabsorption (S51).'],
['Polyuria and polydipsia',1,'Diabetes mellitus (S49–50).'],
['Polyphagia',1,'S50.'],
['Fasting glucose 198 mg/dL (74 to 106 mg/dL)',1,'Endocrine failure (S49).']]},
{kind:'pick',prompt:'Why are his stools so foul-smelling?',scene:'<p>"The bathroom smell is embarrassing," he says.</p>',options:[
['Colonic bacteria act on unabsorbed fat and protein',1,'S48.'],
['Bile is blocked from reaching the gut',0,'That explains clay stool in biliary obstruction (S15).'],
['He has an intestinal infection',0,'Not the mechanism on the slide.'],
['Excess bicarbonate in the stool',0,'Bicarbonate secretion is reduced (S48).']]},
{kind:'vitals',prompt:'Which finding is the priority to address?',mon:{who:'Mr. Okwuosa, 58',dx:'Chronic pancreatitis, exacerbation',hr:98,bp:'122/76',spo2:91,rr:26,t:'37.2 °C (99.0 °F)',alarm:['rr','spo2']},options:[
['Dyspnea with SpO₂ 91%: auscultate and assess for effusion or ascites pressure',1,'Respiratory compromise (adventitious/diminished sounds, dyspnea, orthopnea) is a listed feature (S44, 52).'],
['HR 98: expected with pain',0,'Acceptable; breathing comes first.'],
['Temp 37.2 °C (99.0 °F): recheck in 4 hours',0,'Normal.'],
['BP 122/76: no action',0,'Normal, not the priority.']]},
{kind:'sort',prompt:'Abdominal exam: chronic vs acute.',buckets:['Fits chronic pancreatitis','More typical of acute'],items:[
['Tenderness less intense than in acute pancreatitis',0,'S52.'],
['Dullness on percussion with a fluid wave',0,'Massive pancreatic ascites (S52).'],
['Possible LUQ mass (pseudocyst)',0,'S44.'],
['Sudden severe boring pain after a binge',1,'Acute onset (S32).']]}],
check:[
{fmt:'mc',stem:`<p>Ms. Valdés-Moreno, 54, has chronic pancreatitis. She reports pale, bulky stools that float, and she has lost 6 kg (13.2 lb) in 3 months while eating her usual diet.</p><p>Which explanation should the nurse provide?</p>`,
o:[["Pancreatic enzyme secretion has dropped enough that fat is not absorbed",1,"Your response is correct: enzyme output must be greatly reduced to cause steatorrhea and weight loss (S48, 51)."],
["Bile cannot reach the intestine because of a stone in the duct",0,"Your response is incorrect: that is biliary obstruction (S15); her loss is pancreatic exocrine function."],
["Her body is no longer producing insulin, so calories are lost in urine",0,"Your response is incorrect: endocrine loss causes polyuria and polydipsia (S50), not bulky floating stools."],
["She has developed an intolerance to dairy products",0,"Your response is incorrect: lactose intolerance does not explain steatorrhea in chronic pancreatitis."]],
st:"Steatorrhea + weight loss = exocrine failure.",src:"Ch 51 S48, 51"},
{fmt:'mc',stem:`<p>A nurse is assessing Mr. Thorsen, 61, who has chronic pancreatitis with long-standing exocrine insufficiency.</p><p>Which finding most likely reflects a fat-soluble vitamin deficiency from his fat malabsorption?</p>`,
o:[["Easy bruising and bleeding gums",1,"Your response is correct: poor fat absorption lowers vitamin K, impairing clotting and causing easy bruising and bleeding (S48, Std)."],
["A fasting glucose of 164 mg/dL (74 to 106 mg/dL)",0,"Your response is incorrect: hyperglycemia reflects endocrine (insulin) loss, not a fat-soluble vitamin deficiency."],
["Pale, greasy stools that float",0,"Your response is incorrect: steatorrhea shows fat is being lost; it is the cause of the deficiency, not a sign of it."],
["A burning epigastric pain rated 6/10",0,"Your response is incorrect: pain is the major symptom of chronic pancreatitis, not a vitamin-deficiency sign."]],
st:"No fat absorption → low vitamins A, D, E, K → bruising, bone and vision problems.",src:"Ch 51 S48 (Std)"}]},

/* ---------- #22 Lab values: pancreatitis ---------- */
{id:'sim-b22',tp:'b22',title:'Pancreatitis labs: read both',region:'gut',
intro:'Ms. Hargreaves, 52, is admitted with epigastric pain. Read her labs the way your professor does: amylase AND lipase together (Ch 51 S33, 78–79). Ranges: amylase 23–85 U/L, lipase 0–160 U/L.',
steps:[
{kind:'sort',prompt:'Sort each admission result.',buckets:['Abnormal — supports pancreatitis','Within range'],items:[
['Amylase 412 U/L (23 to 85 U/L)',0,'↑ (S33, 79).'],
['Lipase 1,180 U/L (0 to 160 U/L)',0,'↑ (S33, 79).'],
['WBC 15,300/mm³ (5,000 to 10,000/mm³)',0,'↑ (S33).'],
['Fasting glucose 151 mg/dL (74 to 106 mg/dL)',0,'↑ from endocrine injury (S79).'],
['Potassium 4.1 mEq/L (3.5 to 5.0 mEq/L)',1,'Normal.'],
['Calcium 9.4 mg/dL (9.0 to 10.5 mg/dL)',1,'Normal today; may fall later <b class=std>Std</b>.']]},
{kind:'pick',prompt:'Which result most suggests a gallstone cause?',scene:'<p>Additional labs return.</p>',options:[
['Alkaline phosphatase 290 U/L (30 to 120 U/L) and bilirubin 2.8 mg/dL',1,'↑Bilirubin, alk phos, ALT point to biliary disease (S33).'],
['ESR 48 mm/hr (0 to 20 mm/hr)',0,'Inflammation marker; does not show cause (S33).'],
['WBC 15,300/mm³',0,'Inflammation, not cause.'],
['Glucose 151 mg/dL',0,'Endocrine injury, not cause.']]},
{kind:'sort',prompt:'Day 3 trends: improving or worsening?',buckets:['Improving','Worsening'],items:[
['Amylase 412 → 160 U/L',0,'Falling enzymes = "keys to subsiding of symptoms" (S33).'],
['Lipase 1,180 → 410 U/L',0,'Falling (S33).'],
['Calcium 9.4 → 7.4 mg/dL (9.0 to 10.5)',1,'Fat necrosis binds calcium <b class=std>Std</b>; report.'],
['WBC 15,300 → 19,800/mm³',1,'Rising → infection/necrosis concern (S35).']]},
{kind:'vitals',prompt:'Calcium is 7.4 mg/dL and her face twitches when tapped. Action?',mon:{who:'Ms. Hargreaves, 52',dx:'Acute pancreatitis, day 3',hr:108,bp:'110/68',spo2:96,rr:20,t:'37.6 °C (99.7 °F)',alarm:['hr']},options:[
['Report hypocalcemia, institute seizure precautions, and check the ECG',1,'Chvostek sign + Ca 7.4 = hypocalcemia <b class=std>Std</b>; risk of tetany, seizures, dysrhythmia.'],
['Recheck the calcium in the morning',0,'Symptomatic hypocalcemia needs report now.'],
['Encourage milk with meals',0,'She is NPO (S39); oral calcium does not treat acute symptoms.'],
['Expected; no action',0,'Twitching is not expected.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Achterberg, 47, has epigastric pain. Amylase 310 U/L (23 to 85 U/L); lipase 120 U/L (0 to 160 U/L).</p><p>Which interpretation reflects how the professor reads these labs?</p>`,
o:[["Acute pancreatitis is confirmed because the amylase is nearly four times normal",0,"Your response is incorrect: the professor says always go by BOTH (S78–79); Mr. Achterberg's lipase is within range."],
["The results are inconclusive alone; both enzymes are interpreted together with other data",1,"Your response is correct: amylase is high but lipase is normal, so the pair does not confirm pancreatitis on its own (S78–79)."],
["Pancreatitis is ruled out because lipase is the only specific test",0,"Your response is incorrect: lipase is more specific <b class=std>Std</b>, but one normal value doesn't rule out disease; read both."],
["The amylase is high from dehydration and can be ignored",0,"Your response is incorrect: an abnormal amylase is not ignored."]],
st:"Amylase AND lipase, always together.",src:"Ch 51 S33, 78–79"},
{fmt:'mx',stem:`<p>A nurse compares day 1 and day 3 labs for Ms. Pellegrino-Shaw, 56, with acute pancreatitis.</p><p>For each trend, specify whether it shows improvement or worsening.</p>`,
cols:['Improvement','Worsening'],rowHead:'Trend',rows:[
["Amylase 520 → 190 U/L (23 to 85 U/L)",0,"Falling amylase signals subsiding disease (S33)."],
["Lipase 980 → 1,450 U/L (0 to 160 U/L)",1,"Rising lipase = ongoing pancreatic injury (S33)."],
["WBC 16,100 → 10,900/mm³ (5,000 to 10,000/mm³)",0,"Falling toward normal."],
["Fasting glucose 188 → 246 mg/dL (74 to 106 mg/dL)",1,"Rising glucose shows worsening endocrine injury (S79)."]],
st:"Trend direction, not one value.",src:"Ch 51 S33, 79"}]},

/* ---------- #23 PERT ---------- */
{id:'sim-b23',tp:'b23',title:'PERT: give it right',region:'meds',
intro:'Ms. Abernathy-Kwon, 59, starts pancrelipase delayed-release capsules. Your job on the slide: TEACH (Ch 51 S45–46, 55).',
steps:[
{kind:'sort',prompt:'Sort the client\'s plans.',buckets:['Correct','Needs teaching'],items:[
['Take capsules with every meal and every snack',0,'S55.'],
['Swallow capsules whole with water',0,'No chewing or crushing (S55); water <b class=std>Std</b>.'],
['Count stools each day and note consistency',0,'Monitoring (S46).'],
['Open the capsule and chew the beads to work faster',1,'Delayed-release capsules are not chewed or crushed (S55).'],
['Take the full day\'s dose with breakfast',1,'Enzymes work only with the food they are taken with (S55).'],
['Skip the dose when eating only a snack',1,'All meals AND snacks (S55).']]},
{kind:'pick',prompt:'Two weeks later. Which report shows the therapy is working?',scene:'<p>She has kept a stool diary.</p>',options:[
['Two formed stools a day with no oily film',1,'Less frequent, less fatty stools = effective (S46, 55).'],
['Larger stools that are easier to pass',0,'"Larger stools" = needs follow-up.'],
['Five soft, greasy stools a day',0,'Unchanged steatorrhea.'],
['Weight is unchanged',0,'Partial; stool record is the slide measure (S46).']]},
{kind:'pick',prompt:'She says, "My roommate takes more capsules than I do." Response?',scene:'<p>They have the same diagnosis.</p>',options:[
['The dose depends on how severe each person\'s malabsorption is',1,'S46.'],
['Everyone should take the same number per meal',0,'Dose is individualized (S46).'],
['You can take extra if you want faster results',0,'Dose is prescribed.'],
['Your roommate probably has cancer',0,'Not supported.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Halvorsen-Pike, 63, takes pancrelipase with breakfast, lunch and dinner. He snacks four times daily and still has five greasy stools a day.</p><p>Which explanation is most likely?</p>`,
o:[["He also needs a dose each time he eats a snack",1,"Your response is correct: enzymes must be taken with all meals AND snacks (S55); Mr. Halvorsen-Pike's four snacks are digested without enzymes."],
["Swallowing the capsules whole keeps the enzymes from working",0,"Your response is incorrect: delayed-release capsules must be swallowed whole (S55)."],
["Taking the capsules with meals rather than 2 hours later blocks absorption",0,"Your response is incorrect: they are taken with food (S55)."],
["Greasy stools are expected during the first year of therapy",0,"Your response is incorrect: effective therapy produces fewer, less fatty stools (S46, 55)."]],
st:"Every time food goes in, enzymes go in.",src:"Ch 51 S46, 55"},
{fmt:'mc',stem:`<p>A nurse is updating the plan of care for Ms. Oduya, 57, who started pancreatic enzyme replacement this week.</p><p>Which documentation best evaluates whether the therapy is effective?</p>`,
o:[["Daily weight on the same scale",0,"Your response is incorrect: weight helps over time, but the slide's monitoring measure is stool number and consistency (S46)."],
["Number and consistency of stools each day",1,"Your response is correct: the slide says record stools per day; fewer, less fatty stools mean Ms. Oduya's therapy works (S46, 55)."],
["Serum lipase level drawn each morning",0,"Your response is incorrect: serum lipase reflects pancreatic inflammation (S33), not replacement effectiveness."],
["Abdominal girth measured at the umbilicus",0,"Your response is incorrect: girth monitors ascites (S52)."]],
st:"PERT works → stools get fewer and less fatty.",src:"Ch 51 S46, 55"}]},

/* ---------- #24 Pancreatic cancer: symptoms & priorities ---------- */
{id:'sim-b24',tp:'b24',title:'Pancreatic cancer: subtle signs, real priorities',region:'gut',
intro:'Mr. Szymanski, 69, a retired aluminum worker and former smoker, has "just not felt right." Find the cancer cues and set priorities (Ch 51 S58–64, 77).',
steps:[
{kind:'sort',prompt:'Which findings raise suspicion for pancreatic cancer?',buckets:['Suspicious','Less likely related'],items:[
['Dull, vague pain radiating to the back',0,'S62.'],
['Weight loss without eating much less',0,'S63–64.'],
['New-onset diabetes at age 69',0,'Glucose intolerance (S63).'],
['Clay stools, dark urine, jaundice',0,'S62.'],
['Food "tastes like metal"',0,'Professor\'s note (S63).'],
['Sharp RUQ pain after fried food relieved within hours',1,'Biliary colic pattern (S13).']]},
{kind:'vitals',prompt:'Day 3 in hospital: new findings. What is the priority?',mon:{who:'Mr. Szymanski, 69',dx:'Pancreatic adenocarcinoma',hr:122,bp:'118/74',spo2:88,rr:30,t:'37.4 °C (99.3 °F)',alarm:['spo2','rr','hr']},options:[
['Suspect pulmonary embolism: VTE is common; raise HOB, O₂, call the provider',1,'VTE is a common complication because tumor products are thromboplastic (S59).'],
['Expected cancer fatigue; encourage rest',0,'Sudden dyspnea and hypoxia are not fatigue.'],
['Give his scheduled opioid for pain',0,'The cause is respiratory/vascular; treat that first.'],
['Check his blood glucose',0,'Important daily, but hypoxia comes first.']]},
{kind:'pick',prompt:'His daughter asks why he keeps losing weight. Best explanation?',scene:'<p>"He eats almost the same as before."</p>',options:[
['Cancer cells use more glucose and protein, raising his metabolism',1,'↑metabolism; never enough calories for the demand (S64).'],
['He must be eating less than he reports',0,'Professor: losing weight without eating much less.'],
['Weight loss is from the chemotherapy only',0,'Weight loss is a presenting sign (S63).'],
['His pancreas is producing too much insulin',0,'Glucose intolerance, not excess insulin (S63).']]},
{kind:'sort',prompt:'Daily priorities in his plan.',buckets:['Priority','Not a priority for this client'],items:[
['Calf size, warmth, tenderness',0,'VTE surveillance (S59, 63).'],
['Capillary glucose',0,'New diabetes (S63).'],
['Stool/urine color and skin for jaundice',0,'Biliary obstruction cues (S62).'],
['Pain control',0,'Priority.'],
['Murphy sign assessment',1,'Gallbladder sign, provider-only (S15).']]}],
check:[
{fmt:'mc',stem:`<p>A nurse is taking histories at a primary care clinic.</p><p>Which client finding is most characteristic of the migratory thrombophlebitis seen with pancreatic cancer?</p>`,
o:[["Mr. Abiodun, 68: tender red cord-like veins that recur in different spots",1,"Your response is correct: migratory superficial thrombophlebitis (Trousseau sign of malignancy) — tender red cords that resolve and recur at new sites — comes from the hypercoagulable state of pancreatic cancer (S59, Std)."],
["Ms. Feeney, 45: a single varicose vein behind one knee for years",0,"Your response is incorrect: a chronic varicosity is not migratory thrombophlebitis."],
["Mr. Larkspur, 52: redness and warmth spreading from an infected toe",0,"Your response is incorrect: that pattern suggests cellulitis, not a migratory clot sign."],
["Ms. Rautio, 60: brief leg cramps at night that resolve with stretching",0,"Your response is incorrect: nocturnal cramps are not a thrombophlebitis sign."]],
st:"Tender red cords that migrate to new sites = Trousseau sign of malignancy.",src:"Ch 51 S59 (Std)"},
{fmt:'sata',stem:`<p>A nurse is planning care for Ms. Rothenberg, 71, newly diagnosed with pancreatic adenocarcinoma.</p><p>Which assessments are priorities? <b>Select all that apply.</b></p>`,
o:[["Calf tenderness, swelling or warmth",1,"Correct: VTE is a common complication (S59); leg or calf pain is a sign (S63)."],
["Sudden shortness of breath",1,"Correct: PE screening <b class=std>Std</b> because of the hypercoagulable state (S59)."],
["Capillary blood glucose",1,"Correct: glucose intolerance/new-onset diabetes (S63)."],
["Color of stools and urine",1,"Correct: clay stools/dark urine signal biliary obstruction (S62)."],
["Number of stools after enzyme doses",0,"Incorrect: that evaluates PERT (S46), not a cancer priority."],
["Pain radiating to the right shoulder after meals",0,"Incorrect: cholecystitis cue (S13)."],
["Inspiratory arrest during RUQ palpation",0,"Incorrect: Murphy sign is provider-performed for cholecystitis (S15)."]],
st:"Pancreatic cancer priorities: VTE, glucose, obstruction, pain.",src:"Ch 51 S59, 62–63"}]},

/* ---------- #25 Labs & diagnosis of pancreatic cancer ---------- */
{id:'sim-b25',tp:'b25',title:'Pancreatic cancer work-up',region:'gut',
intro:'Ms. Lindqvist-Amari, 66, has painless jaundice. Match each test to its job (Ch 51 S65–66).',
steps:[
{kind:'sort',prompt:'Match each test to its role.',buckets:['Gold standard to detect/diagnose','Early information','Monitor proven dx/recurrence','Alternative to ERCP'],items:[
['Endoscopic ultrasonography (EUS)',0,'S66.'],
['CEA',1,'"May provide early information about tumor cells" (S65).'],
['CA 19-9',2,'Monitoring a proven diagnosis and surveillance (S65).'],
['PTC with percutaneous transhepatic biliary drain',3,'S66.']]},
{kind:'sort',prompt:'Which results are expected with a pancreatic head tumor?',buckets:['Increased (expected)','Not expected'],items:[
['Total bilirubin 6.1 mg/dL (0.3 to 1.0 mg/dL)',0,'S65.'],
['Alkaline phosphatase 388 U/L (30 to 120 U/L)',0,'S65.'],
['Amylase 140 U/L (23 to 85 U/L)',0,'S65.'],
['Lipase 290 U/L (0 to 160 U/L)',0,'S65.'],
['Amylase 18 U/L (23 to 85 U/L)',1,'Low, not the slide pattern.']]},
{kind:'pick',prompt:'She asks why she needs EUS after a CT.',scene:'<p>"Didn\'t the CT already show it?"</p>',options:[
['EUS is the gold standard for finding and diagnosing the tumor',1,'S66.'],
['CT cannot see the pancreas',0,'CT gives visual data (S66).'],
['EUS is only for placing a stent',0,'Diagnostic purpose.'],
['EUS measures the tumor markers',0,'Markers are blood tests (S65).']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Dunleavy, 64, had a CT that showed a possible mass in the pancreas. He asks why an endoscopic ultrasound is now scheduled.</p><p>Which response by the nurse is accurate?</p>`,
o:[["“The CT is the gold standard; the ultrasound is a backup if the CT is unclear.”",0,"Your response is incorrect: EUS, not CT, is the gold standard (S66)."],
["“Endoscopic ultrasound is the best test for finding and diagnosing this kind of tumor.”",1,"Your response is correct: EUS is the gold standard for tumor detection and diagnosis (S66); Mr. Dunleavy's CT supplies visual data only."],
["“The ultrasound measures your CA 19-9 level to confirm cancer.”",0,"Your response is incorrect: CA 19-9 is a blood test used to monitor a proven diagnosis (S65)."],
["“It is done to drain bile because ERCP is not possible.”",0,"Your response is incorrect: that describes PTC with a biliary drain (S66)."]],
st:"EUS = gold standard.",src:"Ch 51 S65–66"},
{fmt:'mc',stem:`<p>Ms. Ferraro-Quint, 70, has a 2-cm pancreatic mass on endoscopic ultrasound. Her CEA is 1.8 ng/mL (under 2.5 ng/mL, nonsmoker).</p><p>How should the nurse interpret the CEA?</p>`,
o:[["A normal CEA rules out pancreatic cancer in this client",0,"Your response is incorrect: CEA is elevated in most, not all, clients (S65); the EUS finding stands."],
["CEA is high in most clients, so a normal value does not exclude cancer",1,"Your response is correct: CEA may give early information but is not diagnostic alone; Ms. Ferraro-Quint's EUS is the gold standard (S65–66)."],
["The CEA result should replace the EUS as the deciding test",0,"Your response is incorrect: EUS is the gold standard (S66)."],
["A normal CEA means the tumor has already spread beyond the pancreas",0,"Your response is incorrect: CEA level does not indicate spread; CA 19-9 tracks spread/recurrence (S65)."]],
st:"Markers support; EUS decides.",src:"Ch 51 S65–66"}]},

/* ---------- #26 NG tube maintenance ---------- */
{id:'sim-b26',tp:'b26',title:'NG tube: keep it working',region:'gut',
intro:'Mr. Petrakis, 67, is post-Whipple day 1 with an NG for gastric decompression. Maintain it (Ch 51 S37, 70–71).',
steps:[
{kind:'sort',prompt:'Which suction settings does the slide allow?',buckets:['Allowed','Not on the slide'],items:[
['Low continuous',0,'S71.'],
['High intermittent',0,'S71.'],
['High continuous',1,'Not listed; can damage mucosa <b class=std>Std</b>.'],
['Off and clamped',1,'Not decompression.']]},
{kind:'pick',prompt:'No drainage for 2 hours; abdomen firmer. What first?',scene:'<p>Suction is on and connected. He feels nauseated.</p>',options:[
['Check connections, then irrigate per order and check for return',1,'No drainage → flush/irrigate, with return (S71).'],
['Advance the tube 5 cm to reach fluid',0,'Do not reposition after Whipple without the surgeon <b class=std>Std</b>.'],
['Turn suction to high continuous',0,'Not an allowed setting (S71).'],
['Remove the tube and notify the surgeon',0,'Troubleshoot first.']]},
{kind:'vitals',prompt:'HOB is 10°. He is coughing. Action?',mon:{who:'Mr. Petrakis, 67',dx:'Post-Whipple POD 1, NG to suction',hr:96,bp:'130/78',spo2:93,rr:22,t:'37.5 °C (99.5 °F)',alarm:['spo2']},options:[
['Raise HOB to at least 30°',1,'HOB ≥30° (S71): prevents aspiration, reduces suture-line tension, aids lung expansion.'],
['Lay him flat to rest the anastomosis',0,'Slide: "ignore the picture with HOB flat."'],
['Turn off suction while he coughs',0,'Keep decompression on.'],
['Increase suction pressure',0,'Not indicated.']]},
{kind:'sort',prompt:'Ongoing NG care.',buckets:['Do','Do not'],items:[
['Measure output each shift for replacement',0,'S71.'],
['Check aspirate pH for gastric placement',0,'S71; gastric pH 1–5.5 <b class=std>Std</b>.'],
['Keep the tube secured to the client',0,'S71.'],
['Mouth and nares care',0,'<b class=std>Std</b>.'],
['Let him drink water freely to keep his mouth moist',1,'Fluids are suctioned out with electrolytes <b class=std>Std</b>.']]}],
check:[
{fmt:'mc',stem:`<p>A nurse is evaluating the nasogastric tube of Ms. Vukovic, 62, on post-operative day 2 after a Whipple procedure.</p><p>Which finding indicates the NG tube is functioning as intended?</p>`,
o:[["No drainage for 3 hours, with a firm, distended abdomen",0,"Your response is incorrect: no drainage with distention means the tube is not decompressing; irrigate per order (S71)."],
["About 150 mL of green fluid every 4 hours and a soft abdomen",1,"Your response is correct: steady drainage with a soft abdomen shows Ms. Vukovic's stomach is being decompressed (S70–71)."],
["Aspirate pH of 7.6 with clear yellow fluid",0,"Your response is incorrect: pH above 5.5 does not confirm gastric placement <b class=std>Std</b>."],
["The tape has loosened and the tube mark is 6 cm out",0,"Your response is incorrect: the tube must be secured (S71) and not repositioned without the surgeon <b class=std>Std</b>."]],
st:"Working NG = drainage + soft abdomen.",src:"Ch 51 S70–71"},
{fmt:'mc',stem:`<p>On rounds, the nurse finds Mr. Rasmussen's post-operative NG tube connected to suction set at high continuous.</p><p>Which action should the nurse take?</p>`,
o:[["Leave the setting; higher suction keeps the stomach empty",0,"Your response is incorrect: high continuous is not one of the slide settings (S71)."],
["Clamp the tube until the provider is reached",0,"Your response is incorrect: clamping stops decompression."],
["Change to low continuous or high intermittent as prescribed",1,"Your response is correct: the slide allows low continuous or high intermittent suction (S71); high continuous can injure Mr. Rasmussen's gastric mucosa <b class=std>Std</b>."],
["Disconnect suction and let the tube drain by gravity",0,"Your response is incorrect: not an allowed setting without an order."]],
st:"Low continuous or high intermittent — never high continuous.",src:"Ch 51 S71"}]},

/* ---------- #27 Whipple procedure ---------- */
{id:'sim-b27',tp:'b27',title:'Whipple: post-op watch',region:'gut',
intro:'Ms. Haverkamp, 63, had a Whipple for cancer of the pancreatic head. Watch drains, glucose, wound and bowel (Ch 51 S68–75).',
steps:[
{kind:'sort',prompt:'What is removed in a Whipple?',buckets:['Removed','Stays'],items:[
['Proximal head of the pancreas',0,'S69.'],['Duodenum',0,'S69.'],['Part of the jejunum',0,'S69.'],['Gallbladder',0,'S69.'],['Stomach (partial or total)',0,'S69.'],['Liver',1,'Not removed.'],['Descending colon',1,'Not removed.']]},
{kind:'sort',prompt:'Classify JP drain output.',buckets:['Expected','Report: leak/hemorrhage'],items:[
['Serosanguineous',0,'Expected (S70).'],
['Clear, colorless with ↑output',1,'Anastomosis leak (S70).'],
['Bile-tinged',1,'Leak (S70).'],
['Frank blood with ↑output',1,'Hemorrhage/leak (S70).']]},
{kind:'vitals',prompt:'POD 2. Which action fits the monitor?',mon:{who:'Ms. Haverkamp, 63',dx:'Whipple POD 2',hr:124,bp:'90/56',spo2:95,rr:24,t:'36.9 °C (98.4 °F)',alarm:['hr','bp']},options:[
['Check drains, skin color and LOC for hemorrhage; notify surgeon',1,'Hemorrhage → pulse, BP, skin color, mental status (S74).'],
['Lower the HOB flat to rest the suture line',0,'Semi-Fowler\'s reduces anastomosis tension (S70).'],
['Advance her NG tube',0,'Not indicated.'],
['Recheck in 1 hour',0,'Tachycardia + hypotension need action now.']]},
{kind:'sort',prompt:'Match the monitoring to the complication.',buckets:['Diabetes','Hemorrhage','Bowel obstruction','Wound infection'],items:[
['Blood glucose often',0,'S74.'],['Pulse, BP, skin color, LOC',1,'S74.'],['Bowel sounds and stools',2,'S74.'],['Temperature, redness, induration',3,'S74.']]}],
check:[
{fmt:'mc',stem:`<p>A nurse assesses the abdominal incision of Mr. Bergstrom-Ali, 66, on post-operative day 5 after a Whipple procedure.</p><p>Which finding suggests a wound infection?</p>`,
o:[["Small amount of serosanguineous drainage on the dressing",0,"Your response is incorrect: serosanguineous drainage is expected (S70)."],
["Redness with induration and a temperature of 38.4 °C (101.1 °F)",1,"Your response is correct: wound infection → monitor temperature, redness/hyperpigmentation and induration (S74)."],
["Edges approximated with mild tenderness",0,"Your response is incorrect: expected healing."],
["Hypoactive bowel sounds and no stool yet",0,"Your response is incorrect: bowel sounds/stools monitor for obstruction or ileus (S74), not wound infection."]],
st:"Wound infection = temp + redness + induration.",src:"Ch 51 S70, 74"},
{fmt:'mc',stem:`<p>On post-operative day 9 after a Whipple procedure, Ms. Delvecchio, 64, reports severe abdominal pain. Temperature is 38.8 °C (101.8 °F).</p><p>Which complication should the nurse suspect?</p>`,
o:[["Unstable diabetes",0,"Your response is incorrect: monitored with blood glucose (S74), not fever and pain."],
["Intra-abdominal abscess",1,"Your response is correct: the slide pairs temperature with a report of severe pain for intra-abdominal abscess (S74)."],
["Paralytic ileus",0,"Your response is incorrect: ileus shows as absent bowel sounds and distention (S74)."],
["Early hemorrhage at the anastomosis",0,"Your response is incorrect: hemorrhage shows with pulse, BP, skin color and LOC changes (S74)."]],
st:"Fever + severe pain after Whipple = abscess.",src:"Ch 51 S74"}]}
];
const FX51={"sim-b14-c1": "pain pattern that distinguishes cholecystitis from look-alikes", "sim-b14-c2": "Blumberg sign = rebound tenderness", "sim-b15-c1": "steatorrhea mechanism in biliary obstruction (no bile)", "sim-b15-c2": "client statements: obstruction vs uncomplicated chronic disease", "sim-b16-c1": "bile leak at the insertion site", "sim-b16-c2": "flush technique: no aspiration", "sim-b17-c2": "non-opioid IV analgesic choice after lap chole", "sim-b17-c1": "question bed-rest order (ambulate)", "sim-b18-c1": "identify PCS among post-op reports", "sim-b18-c2": "Recognizing obstructive signs (jaundice, dark urine, clay stools) when PCS is caused by a retained common bile duct stone", "sim-b19-c1": "stay with client during colic with shock", "sim-b19-c2": "question HOB elevation in colic shock", "sim-b20-c1": "home drinks: no caffeine/alcohol", "sim-b20-c2": "expected vs urgent day-2 findings (RR, oliguria)", "sim-b21-c1": "exocrine loss → steatorrhea + weight loss", "sim-b21-c2": "Fat-soluble vitamin deficiency signs (easy bruising from low vitamin K) from exocrine malabsorption in chronic pancreatitis", "sim-b22-c1": "discordant amylase/lipase: read both", "sim-b22-c2": "enzyme/WBC/glucose trends", "sim-b23-c1": "enzymes with snacks too", "sim-b23-c2": "stool count/consistency evaluates PERT", "sim-b24-c1": "Migratory superficial thrombophlebitis (Trousseau sign of malignancy): tender red cords recurring at new sites in pancreatic cancer", "sim-b24-c2": "priority assessments (VTE, glucose, obstruction)", "sim-b25-c1": "EUS is gold standard vs CT", "sim-b25-c2": "normal CEA does not exclude cancer", "sim-b26-c1": "signs of a functioning NG", "sim-b26-c2": "allowed suction settings", "sim-b27-c1": "wound infection signs after Whipple", "sim-b27-c2": "fever + severe pain = intra-abdominal abscess"};
S51.forEach(m=>m.check.forEach((q,i)=>{q.id=m.id+'-c'+(i+1);q.tp=m.tp;q.fx=q.fx||FX51[q.id]}));
SIM.push(...S51);
}
