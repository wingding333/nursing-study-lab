/* Targeted drills: learn (grouped + hooks + blur self-test) → recall (which-group / fill-the-group) → timed challenge. Plus Burn Math generators.
   Routes: #drills (list), #drill-<id>. Mastery in store('drills'). Content from build/guide_*.js; slide cites "Ch 50 S18". Std = standard nursing knowledge. */
const DRILLS=[
{id:'he',ch:'50',tp:'b4',ic:'🧠',title:'Hepatic encephalopathy: stages + what worsens it',src:'Ch 50 S17–24, 36, 101–102',
 intro:'↑Ammonia reaches the brain. Learn the 4 stages by their signature finding, then the precipitants.',
 groups:[
  {n:'Stage I · subtle',h:'Stage I = the personality "isn\'t quite right": mood, sleep, speech.',s:'S18',i:['Agitation or belligerence (personality change)','Euphoria or depression (emotional lability)','Can\'t concentrate','Slurred or slowed speech','Sleep pattern disturbance']},
  {n:'Stage II · confusion',h:'Stage II = "two hands flapping": asterixis shows up here.',s:'S19–20',i:['Disoriented to person, place, time','Asterixis appears','Ongoing mental confusion']},
  {n:'Stage III · stupor',h:'Stage III = sleepy but still arousable, and twitchy.',s:'S21',i:['Stuporous, drowsy but arousable','Abnormal EEG','Muscle twitching','Hyperreflexia']},
  {n:'Stage IV · coma',h:'Stage IV = unarousable. The flap is GONE (worse, not better).',s:'S21',i:['No response to pain','Asterixis absent','Positive Babinski','Muscle rigidity','Fetor hepaticus (musty, sweet breath)']},
  {n:'Worsens HE',h:'Anything that adds ammonia (protein, blood in the gut, stool sitting), drops K⁺ or volume, or sedates the brain.',s:'S22',i:['High-protein diet','Infection','Hypovolemia','Hypokalemia','Constipation','GI bleeding','Opioids, sedatives, hypnotics','Diuretics']}],
 facts:[
  {q:"Hepatic encephalopathy can be (S17)",a:"Reversible with early intervention",o:["Permanent once confusion starts", "Reversible only after transplant", "Prevented by protein restriction alone"],fx:"HE reversibility"},
  {q:"Asterixis looks like (S20)",a:"Rapid, nonrhythmic wrist and finger flexion-extension",o:["Rhythmic pill-rolling tremor at rest", "Sustained ankle clonus", "Fine tremor only with intention"],fx:"asterixis definition"},
  {q:"Normal source of ammonia (S23)",a:"Breakdown of proteins and amino acids",o:["Breakdown of fats", "Bilirubin conjugation", "Glycogen storage"],fx:"ammonia source"},
  {q:"Earliest HE changes (S17)",a:"Sleep, mood and speech changes",o:["Seizures and coma", "Positive Babinski", "Muscle rigidity"],fx:"early HE signs"}]},

{id:'cirr',ch:'50',tp:'b3',ic:'🫀',title:'Cirrhosis / ESLD: signs by system',src:'Ch 50 S9, 12–20, 25, 27–28',
 intro:'Early cirrhosis is vague. Late findings sort cleanly by body system.',
 groups:[
  {n:'Early (vague)',h:'Early signs are the ones the client ignores.',s:'S27',i:['Fatigue','Significant weight change','Anorexia, vomiting','Abdominal pain, liver tenderness']},
  {n:'Skin',h:'Skin = yellow, itchy, red palms, spiders.',s:'S28',i:['Jaundice and icterus','Pruritus (most common complaint)','Spider angiomas','Palmar erythema','Petechiae, ecchymoses']},
  {n:'Abdomen / portal HTN',h:'Portal pressure backs blood up into the belly veins and spleen.',s:'S9, 12–13',i:['Ascites, protruding umbilicus','Caput medusae','Splenomegaly','Esophageal varices','Hemorrhoids']},
  {n:'Blood & clotting',h:'No vitamin K, a big spleen, slow GI oozing.',s:'S14–16',i:['Platelets low (often FIRST sign)','Prolonged PT / ↑INR','↓Factors II, VII, IX, X','Anemia, occult-positive stools']},
  {n:'Kidney & fluid',h:'Hepatorenal: structurally normal kidneys that are underperfused.',s:'S25, 28',i:['Urine under 500 mL/24 hr','↑BUN and ↑creatinine','Low urine sodium','Dependent edema (legs, sacrum)']},
  {n:'Brain',h:'Ammonia → brain (see HE drill).',s:'S17–20',i:['New confusion','Asterixis','Sleep-wake reversal']}],
 facts:[
  {q:"Spider angioma appearance (S28)",a:"Red center with radiating branches",o:["Flat purple patch, no center", "Raised scaly ring", "Blood-filled blister"],fx:"spider angioma look"},
  {q:"Often the cause of death in liver failure (S25)",a:"Hepatorenal syndrome",o:["Spider angiomas", "Palmar erythema", "Pruritus"],fx:"HRS prognosis"},
  {q:"Why vitamin K is lost (S16)",a:"Less bile, so fat-soluble vitamins aren't absorbed",o:["Kidneys excrete it", "Spleen destroys it", "Lactulose binds it"],fx:"vit K mechanism"},
  {q:"Why circulating plasma proteins fall with ascites (S13)",a:"Proteins collect in the peritoneal fluid",o:["Proteins are lost in urine", "Lactulose removes them", "Spleen consumes them"],fx:"ascites protein shift"}]},

{id:'hep',ch:'50',tp:'b2',ic:'🦠',title:'Hepatitis A–E: how it spreads + prevention',src:'Ch 50 S57–65',
 intro:'Hook (Std): the vowels (A, E) come from the bowels; B, C, D are blood.',
 groups:[
  {n:'Hepatitis A',h:'A = Appetite: shellfish, food handlers, travel. Vaccine + immunoglobulin.',s:'S59, 62–64',i:['Fecal-oral spread','Shellfish from contaminated water','Infected food handlers','Immunoglobulin within 14 days of exposure','Vaccinate before travel to Mexico/Caribbean']},
  {n:'Hepatitis B',h:'B = Body fluids: sex, birth, razors, needlesticks. 3-shot vaccine.',s:'S59, 62–64',i:['Unprotected sex','Shared razors or toothbrushes','Birth (mother to infant)','Vaccine series of 3 injections','Major needlestick risk for health care workers']},
  {n:'Hepatitis C',h:'C = Chronic, Cirrhosis, no Coverage (no vaccine).',s:'S60–61',i:['IV drug needle sharing (highest incidence)','Born 1945–1965 (baby boomers)','No vaccine','Leading cause of cirrhosis in the U.S.','Incarcerated persons']},
  {n:'Hepatitis D',h:'D = Dependent: can\'t replicate without hep B.',s:'S59, 64',i:['Defective virus: needs HBV present','Prevented by the HBV vaccine']},
  {n:'Hepatitis E',h:'E = Environment: water.',s:'S59 · safe water Std',i:['Waterborne','Epidemics in some countries']}],
 facts:[
  {q:"HAV and HBV are declining because of (S61)",a:"Vaccination",o:["Needleless systems alone", "Antiviral drugs", "Safe water"],fx:"HAV/HBV decline"},
  {q:"Toxic hepatitis exposure routes (S58)",a:"Inhalation, ingestion or IV",o:["Fecal-oral only", "Sexual contact only", "Insect bites"],fx:"toxic hepatitis routes"},
  {q:"Places where hep A vaccine is advised (S63)",a:"Dorms, prisons, day care, long-term care",o:["Office jobs", "Single-family homes", "Outpatient clinics only"],fx:"HAV vaccine settings"},
  {q:"Hepatitis types listed as a hemodialysis risk (S59–60)",a:"Hepatitis B and C",o:["Hepatitis A and E", "Hepatitis E only", "Hepatitis A and B"],fx:"hemodialysis = HBV/HCV route"}]},

{id:'panc',ch:'51',tp:'b20',ic:'🔥',title:'Acute pancreatitis: causes + complications',src:'Ch 51 S28–39, 79–83, 91–92',
 intro:'Autodigestion. Sort what starts it, then what it causes.',
 groups:[
  {n:'Cause: the big two',h:'Gallstones and alcohol. "Never assume alcohol" (S29).',s:'S28–29',i:['Gallstones (biliary tract disease)','Alcohol (top cause of chronic)']},
  {n:'Cause: trauma, blockage, other',h:'Something hits, blocks or scopes the pancreas.',s:'S29–31',i:['ERCP','Blunt or penetrating abdominal trauma','Tumor, cyst or abscess obstruction','Penetrating ulcer','Coxsackie B or HIV','Cystic fibrosis']},
  {n:'Cause: metabolic',h:'Fat and calcium: lipids, parathyroid, Ca²⁺.',s:'S31',i:['Hyperlipidemia','Hyperparathyroidism','Hypercalcemia']},
  {n:'Cause: drugs',h:'Two diabetes classes, two diuretic/antibiotic classes, plus opiates, seizure drugs, steroids.',s:'S31',i:['GLP-1 agonists','DPP-4 inhibitors','Thiazides','Sulfonamides','Anticonvulsants','Corticosteroids']},
  {n:'Complication: lungs',h:'Watch RR first: on her ARS item RR 28 beat HR 105 (S91–92).',s:'S35, 91–92',i:['Pleural effusion','ARDS','Atelectasis','Pneumonia']},
  {n:'Complication: systemic',h:'Leak, bleed, infect, fail.',s:'S35, 80–81',i:['Hypovolemic shock','Septic shock from pancreatic infection','Hemorrhage (necrotizing hemorrhagic)','AKI','DIC','Paralytic ileus','Diabetes mellitus']}],
 facts:[
  {q:"Share of chronic pancreatitis from chronic alcohol (S30)",a:"About 40–70%",o:["About 5–10%", "About 90–95%", "About 20%"],fx:"alcohol share chronic"},
  {q:"Elastase in autodigestion (S27)",a:"Vessel necrosis → hemorrhage",o:["Fat necrosis", "Edema and vasodilation", "Insulin release"],fx:"elastase effect"},
  {q:"Kallikrein in autodigestion (S27)",a:"Edema, vascular permeability, vasodilation → shock",o:["Fat necrosis", "Vessel necrosis", "Hypercalcemia"],fx:"kallikrein effect"},
  {q:"When pancreatitis attacks are common (S29)",a:"Holidays and vacation",o:["Early morning", "After fasting", "Winter only"],fx:"attack timing"}]},

{id:'whip',ch:'51',tp:'b27',ic:'✂️',title:'Whipple: complications by system',src:'Ch 51 S69–75',
 intro:'Pancreaticoduodenectomy for cancer of the pancreatic head. Sort complications by system, then leak clues.',
 groups:[
  {n:'Cardiovascular',h:'Bleed at the anastomoses → low volume → heart strain + clots.',s:'S72',i:['Hemorrhage at anastomoses','Hypovolemia','MI','Heart failure','Thrombophlebitis']},
  {n:'Pulmonary',h:'Big upper-abdominal incision = shallow breaths.',s:'S72',i:['Atelectasis','Pneumonia','Pulmonary embolism','ARDS','Pulmonary edema']},
  {n:'Endocrine / renal',h:'Less pancreas = less insulin.',s:'S72',i:['Unstable diabetes','CKD']},
  {n:'GI',h:'Gut stops, stomach holds, bowel blocks.',s:'S73',i:['Paralytic ileus','Gastric retention','Gastric ulceration','Bowel obstruction from peritonitis','Acute pancreatitis','Hepatic failure','Mesenteric thrombosis']},
  {n:'Integumentary',h:'Wound: infect, open, tunnel.',s:'S73',i:['Wound infection','Dehiscence','Pancreatic, gastric or biliary fistula']},
  {n:'Anastomosis leak clues',h:'Drain should be serosanguineous. Anything else + more of it = leak.',s:'S70',i:['Clear, colorless drainage','Bile-tinged drainage','Frank blood with ↑output','Most leaks at days 7–10']}],
 facts:[
  {q:"Only effective treatment for pancreatic cancer (S68)",a:"Resection (small tumors only)",o:["Chemotherapy alone", "Radiation alone", "Stent placement"],fx:"resection role"},
  {q:"Removed in a Whipple (S69)",a:"Pancreatic head, duodenum, part of jejunum and stomach, gallbladder",o:["Entire pancreas and liver lobe", "Tail of the pancreas and spleen only", "Gallbladder and appendix"],fx:"Whipple anatomy"},
  {q:"Monitoring for post-Whipple hemorrhage (S74)",a:"Pulse, BP, skin color, LOC",o:["Bowel sounds and stools", "Blood glucose", "Temperature only"],fx:"hemorrhage monitoring"},
  {q:"Most preferred surgical approach (S68)",a:"Minimally invasive surgery",o:["Open radical pancreatectomy", "Total gastrectomy", "Liver transplant"],fx:"MIS preferred"}]},

{id:'chole',ch:'51',tp:'b14',ic:'🟢',title:'Cholecystitis: risk factors + features',src:'Ch 51 S3–19',
 intro:'Calculous vs acalculous risk, the classic presentation, and the lab panel.',
 groups:[
  {n:'Risk: calculous',h:'The 4 Fs plus "fast" (rapid weight loss), family, bypass, Crohn\'s, sickle cell, type 2 DM.',s:'S5, 8, 10, 12',i:['Female','Forty','Obesity','Fertile / pregnancy','Rapid weight loss','Gastric bypass','Crohn\'s disease','Sickle cell disease','Type 2 diabetes']},
  {n:'Risk: acalculous',h:'No stones = the ICU client: stasis + ischemia.',s:'S6',i:['Sepsis','Severe trauma or burns','Long-term TPN','MODS','Major abdominal surgery']},
  {n:'Classic features',h:'RUQ → right shoulder after a fatty or big meal.',s:'S13–14',i:['RUQ pain to right shoulder/scapula','Pain after a high-fat or large meal','Murphy sign (inspiratory arrest)','Eructation, flatulence, dyspepsia','Rebound tenderness (Blumberg)']},
  {n:'Bile flow blocked',h:'Bile can\'t reach the gut: yellow skin, pale stool, dark urine.',s:'S14',i:['Jaundice','Clay-colored stools','Dark urine']},
  {n:'Lab panel',h:'WBC up + liver/biliary enzymes up.',s:'S16',i:['↑WBC','↑Alkaline phosphatase','↑AST','↑LDH','↑Serum bilirubin']}],
 facts:[
  {q:"Share of cholecystitis that is acute (S3)",a:"95%, usually gallstones",o:["50%, usually alcohol", "75%, usually infection", "25%, usually tumor"],fx:"acute share"},
  {q:"Sphincter of Oddi dysfunction causes (S6)",a:"Reflux and inflammation",o:["Pancreatic necrosis", "Variceal bleeding", "Gallbladder cancer"],fx:"SOD effect"},
  {q:"Why jaundice, clay stools and dark urine appear (S14)",a:"Bile flow is blocked",o:["Gallbladder wall is inflamed only", "Pancreatic enzymes are activated", "Platelets are destroyed"],fx:"obstructive signs mechanism"},
  {q:"Pain pattern that fits cholecystitis (S13)",a:"RUQ, radiating to the right scapula",o:["LUQ, radiating to the left flank", "Periumbilical, moving to the RLQ", "Mid-epigastric, boring to the back"],fx:"pain radiation pattern"}]},

{id:'pi',ch:'21',tp:'b28',ic:'🛏️',title:'Pressure injury stages',src:'Ch 21 S20–25, 175–183',
 intro:'Stage by the deepest tissue you can see. Hook: 1 Red · 2 Dermis · 3 Fat · 4 Frame (bone, muscle) · U Under cover · DTI Deep bruise.',
 groups:[
  {n:'Stage 1',h:'Red, intact, doesn\'t blanch.',s:'S20',i:['Intact skin','Nonblanchable erythema','Dark skin: color differs from surrounding area']},
  {n:'Stage 2',h:'Dermis exposed, pink and moist, no slough.',s:'S21, 181',i:['Partial-thickness loss, exposed dermis','Pink or red moist bed, no slough','Looks like an abrasion or shallow crater','Transparent film dressing fits (S183)']},
  {n:'Stage 3',h:'You can see FAT, but no bone or muscle.',s:'S22',i:['Adipose tissue visible','Granulation with rolled edges','Full thickness, no bone or tendon']},
  {n:'Stage 4',h:'The frame shows: bone, muscle, tendon.',s:'S23',i:['Exposed or palpable bone','Visible muscle or tendon','Exposed cartilage or fascia']},
  {n:'Unstageable',h:'Under cover: base hidden by slough or eschar.',s:'S24 · definition Std',i:['Base obscured by slough or eschar','Depth cannot be seen']},
  {n:'Deep tissue injury',h:'Deep bruise: purple, maroon, blood blister.',s:'S24 · definition Std',i:['Persistent maroon or purple area','Blood-filled blister','Deep red discoloration that doesn\'t blanch']}],
 facts:[
  {q:"Undermining means (S27)",a:"Skin at the margin separated from granulation beneath",o:["Black leathery dead tissue", "Redness extending past the wound", "A tract into deeper tissue only"],fx:"undermining definition"},
  {q:"Cellulitis in wound terms (S27)",a:"Inflammation extending beyond the injury",o:["Healthy granulation", "Dry eschar", "Epithelial edges"],fx:"cellulitis definition"},
  {q:"Other names for pressure injury (S3)",a:"Decubitus ulcer, bedsore, pressure sore",o:["Venous ulcer", "Arterial ulcer", "Diabetic foot ulcer"],fx:"synonyms"},
  {q:"Device sites to inspect (S17)",a:"Under braces, masks, collars, catheter tubing",o:["Only the sacrum and heels", "Only where the client reports pain", "Only areas the AP flags"],fx:"device sites"}]},

{id:'burn',ch:'21',tp:'b42',ic:'🧯',title:'Burn depth: what each one looks like',src:'Ch 21 S105–116',
 intro:'Blisters = superficial partial. Leathery and painless = full thickness. Bone = fourth degree.',
 groups:[
  {n:'Superficial (1st)',h:'Sunburn: dry, pink, sore, peels.',s:'S111',i:['Dry, pink to red','No blisters, no eschar','Heals in about 1 week, epidermis peels']},
  {n:'Superficial partial (2nd)',h:'Blisters + wet + VERY painful.',s:'S111',i:['Moist, red, blanches','Blisters','Very painful','Heals in about 2 weeks, no scar tissue']},
  {n:'Deep partial (2nd)',h:'Partial but "drying out": less of everything, soft eschar.',s:'S114',i:['Less moist, less blanching','Blisters rare','Soft, dry eschar','Heals 2–6 weeks; may need graft']},
  {n:'Full thickness (3rd)',h:'Leather: hard, any color, painless.',s:'S114',i:['Any color: white, black, red, brown','No pain (nerves destroyed)','Hard, inelastic eschar','Requires grafting']},
  {n:'Fourth degree',h:'Down to the frame.',s:'S116',i:['Muscle, tendon or bone involved','Black','Grafting does not work']}],
 facts:[
  {q:"Two burn classification systems (S109)",a:"Degree and thickness",o:["Color and size", "Cause and location", "Pain and edema"],fx:"classification systems"},
  {q:"Burn tissue loss depends on (S109)",a:"Agent, temperature, exposure time",o:["Age only", "Location only", "Client weight"],fx:"tissue loss factors"},
  {q:"Why palms/soles can heal deep burns (S105)",a:"Deep sweat glands regrow epidermis",o:["Thicker eschar forms", "No nerve endings there", "They have no dermis"],fx:"palms/soles regrowth"},
  {q:"Functions lost with burned skin (S106)",a:"Barrier, sensation, temperature, fluid balance",o:["Insulin production", "Vitamin K absorption", "Platelet production"],fx:"functional loss"}]},

{id:'rash',ch:'21',tp:'b35',ic:'🔍',title:'Rash ID: which skin condition?',src:'Ch 21 S56–61, 76–88',
 intro:'Match the look and location to the condition.',
 groups:[
  {n:'Contact dermatitis',h:'Shape of the culprit: geometric, linear, where it touched.',s:'S59–60',i:['Sharp geometric borders','Linear streaks of vesicles (poison ivy)','Earlobes (nickel)','Dorsum of feet (shoes, rubber)']},
  {n:'Atopic dermatitis',h:'Thick, itchy, in the bends.',s:'S60',i:['Lichenification (adult hallmark)','Dennie-Morgan lines','Antecubital and popliteal fossae','Perioral pallor']},
  {n:'Drug eruption',h:'Starts on the trunk, ends when the drug ends.',s:'S61',i:['Bright red macules starting on the trunk','Spreads distally, legs last','Clears only after the drug is stopped']},
  {n:'Herpes simplex',h:'Same spot, every time.',s:'S81',i:['Grouped vesicles on a red base','Recurs in the same area','Reactivated by UV light, fever, menses']},
  {n:'Herpes zoster',h:'One side, one band, pain first.',s:'S83',i:['Unilateral band along a dermatome','Pain and paresthesia before the rash','Antivirals best within 72 hr']},
  {n:'Tinea',h:'Ring with a clear middle.',s:'S85',i:['Annular patch, central clearing','Elevated scaly border','Athlete\'s foot']},
  {n:'Candidiasis',h:'Satellites around a red patch; white plaques in the mouth.',s:'S87',i:['Satellite lesions','Creamy white oral plaques','Fissures at mouth corners']},
  {n:'Urticaria',h:'Histamine wheals; heat makes them worse.',s:'S56, 185–186',i:['White or red edematous papules/plaques','Histamine release after allergen exposure']}],
 facts:[
  {q:"Furuncle look (S74)",a:"Deep, firm, red, painful 1–5 cm nodule",o:["Grouped vesicles on a red base", "Ring with central clearing", "Linear streaks of vesicles"],fx:"furuncle appearance"},
  {q:"Folliculitis look (S72)",a:"Pustules and papules at hair follicles with erythema",o:["Satellite lesions around a red patch", "Unilateral dermatomal band", "Bright red macules starting on the trunk"],fx:"folliculitis appearance"},
  {q:"Herpes simplex type 2 classic site (S81)",a:"Genitalia",o:["Face", "Trunk dermatome", "Scalp"],fx:"HSV-2 site"},
  {q:"Risk with an extensive drug eruption (S61)",a:"Dehydration and hypothermia",o:["Hyperthermia and fluid overload", "Hypoglycemia and seizures", "Bradycardia and hypertension"],fx:"drug eruption extensive complications"}]},

{id:'sjs',ch:'21',tp:'b40',ic:'⚠️',title:'SJS / TEN: triggers + care',src:'Ch 21 S171–174 · cut-offs NCLEX standard',
 intro:'Drug-triggered blistering and sloughing. First action: STOP the drug. SJS under 10% BSA · overlap 10–30% · TEN over 30% (NCLEX standard; slide 172 differs).',
 groups:[
  {n:'Anticonvulsant triggers',h:'"La-Car-Phe-Pheno": lamotrigine, carbamazepine, phenytoin, phenobarbital.',s:'S173',i:['Lamotrigine','Carbamazepine','Phenytoin','Phenobarbital']},
  {n:'Antibiotic & sulfa triggers',h:'Sulfa first, then common antibiotics.',s:'S173',i:['TMP-SMX','Sulfasalazine','Doxycycline','Amoxicillin / ampicillin','Ciprofloxacin, levofloxacin','Rifampin']},
  {n:'Other triggers',h:'Gout, HIV, one NSAID type, two professor add-ons.',s:'S173',i:['Allopurinol','Nevirapine','Oxicam-type NSAIDs','Vancomycin, linezolid (professor)']},
  {n:'Care: every client',h:'Treat like a burn: airway, fluids, eyes, temp, pain, infection.',s:'S174',i:['Stop the suspected drug','Respiratory management','Fluid and electrolyte replacement','Ocular inflammation care','Temperature control','Assess back and legs (hard-to-see areas)']},
  {n:'Care: TEN level',h:'TEN = burn-unit care.',s:'S174',i:['ICU or burn unit','Sterile handling','Reverse isolation']}],
 facts:[
  {q:"Client statement that fits SJS/TEN (S174)",a:"\"I feel like I'm burning inside.\"",o:["\"It only itches at night.\"", "\"The rash is in a ring.\"", "\"It hurt before the band appeared.\""],fx:"SJS client quote"},
  {q:"Drugs the professor adds to the SJS list (S173)",a:"Vancomycin and linezolid",o:["Metformin and insulin", "Acetaminophen and aspirin", "Lactulose and rifaximin"],fx:"professor add-on drugs"},
  {q:"SJS/TEN overlap range (NCLEX)",a:"10–30% BSA",o:["Under 10% BSA", "Over 30% BSA", "30–50% BSA"],fx:"overlap range"},
  {q:"Gout drug that triggers SJS (S173)",a:"Allopurinol",o:["Colchicine", "Probenecid", "Prednisone"],fx:"allopurinol trigger"}]},

{id:'wound',ch:'21',tp:'b36',ic:'🩹',title:'Chronic / non-healing wound care',src:'Ch 21 S27–51, 101–103',
 intro:'Is it improving, does it need reporting, and what is slowing healing?',
 groups:[
  {n:'Improving',h:'Beefy, moist, shrinking, closing from the edges.',s:'S27, 51',i:['Beefy red granulation','Moist, slightly spongy base','Epithelialization from the edges','Wound contraction, smaller measurements']},
  {n:'Report it',h:'Sudden change = report.',s:'S44',i:['Sudden ↑size or depth','Change in granulation color or texture','Change in exudate amount, color or odor']},
  {n:'Best-practice care',h:'Clean around it, leave stable heel eschar, feed it, turn the client, teach-back.',s:'S32–33, 51',i:['Clean surrounding skin gently with NS','Nonpharmacologic pain relief first-line','Leave stable dry heel eschar alone','Refer to RDN for nutrition','Caregiver demonstrates the dressing change']},
  {n:'Slow healing: blood supply',h:'Vessels: hard, leaky, irradiated, squeezed.',s:'S101–103',i:['Arteriosclerosis','Venous insufficiency','Irradiated tissue','Primary closure under tension','Lymphedema']},
  {n:'Slow healing: local',h:'Something in or on the wound.',s:'S101–103',i:['Foreign body','Necrotic tissue','Desiccation or maceration','Wound movement across a joint','Repeated injury or irritation']},
  {n:'Slow healing: systemic',h:'Whole-body problems.',s:'S101–103',i:['High-dose corticosteroids','Uremia','Cirrhosis','Cytotoxic drugs','Prolonged hypothermia']}],
 facts:[
  {q:"Wet-to-damp vs wet-to-dry (S39)",a:"Wet-to-damp: less trauma to healing tissue",o:["Wet-to-damp removes more tissue", "They are identical", "Wet-to-dry is gentler"],fx:"wet-to-damp"},
  {q:"HBOT session (S40)",a:"100% O₂ in a pressurized chamber, about 2 hr",o:["Nasal cannula 6 L for 24 hr", "Room air in a tent", "Topical O₂ for 10 min"],fx:"HBOT"},
  {q:"Healing by third intention (S95)",a:"Delayed closure, high infection risk, scar",o:["Edges approximated right away", "Fills with tissue, no scar", "Heals in 2–3 days"],fx:"third intention"},
  {q:"Wound cultures (S29)",a:"Not routine; open wounds are colonized",o:["Every dressing change", "Daily on all wounds", "Before any cleansing"],fx:"cultures not routine"}]}
];

const DRX=(()=>{
  const PAL=['#2563EB','#DB2777','#059669','#D97706','#7C3AED','#DC2626','#0891B2','#65A30D'];
  let cur=null,mode='learn',st=null;
  const get=()=>store.get('drills',{});
  const rec=id=>Object.assign({learn:false,rb:0,rn:0,cb:0,cn:0},get()[id]||{});
  const save=(id,o)=>{const a=get();a[id]=Object.assign(rec(id),o,{last:Date.now()});store.set('drills',a)};
  const mastery=id=>{if(id==='burnmath'){const b=bmRec();return Math.min(100,Math.round((BM_SCORED?b.ok:(b.seen||0))*5))}const r=rec(id);return Math.round((r.learn?20:0)+.3*r.rb+.5*r.cb)};
  const D=id=>DRILLS.find(d=>d.id===id);
  const col=(d,gi)=>PAL[gi%PAL.length];
  const allItems=d=>d.groups.flatMap((g,gi)=>g.i.map(t=>({t,gi})));
  const bar=(p,c)=>`<span class=dr-bar><i style="width:${Math.max(0,Math.min(100,p))}%;${c?`background:${c}`:''}"></i></span>`;
  const aw=ok=>{if(typeof Gx!=='undefined')Gx.award(ok?1:0,1,null)};

  /* ---------- LIST ---------- */
  function list(){const ds=DRILLS.filter(d=>filter==='all'||filter===d.ch);const showBM=filter==='all'||filter==='21';
    const ids=ds.map(d=>d.id).concat(showBM?['burnmath']:[]);const avg=ids.length?Math.round(ids.reduce((s,i)=>s+mastery(i),0)/ids.length):0;
    const bm=bmRec();
    return `<div class=sec-h><h2>Targeted drills</h2><p>Learn → Recall → Challenge. Short rounds, instant feedback.</p></div>
    <div class="card dr-sum"><div><b>${avg}%</b><small>overall mastery · ${ids.filter(i=>mastery(i)>=80).length} of ${ids.length} mastered</small></div>${bar(avg)}</div>
    ${showBM?`<button class="dr-bm" onclick="location.hash='drill-burnmath'"><span class=dr-bm-ic>🔥</span><span class=dr-bm-t><b>Burn Math</b><small>Rule of nines + Parkland · new example every time · worked steps${BM_SCORED?' · streaks':' · reference, not scored'}</small></span>
      ${BM_SCORED?`<span class=dr-bm-st><em>${bm.ok}</em><small>correct</small></span><span class=dr-bm-st><em>${bm.best}</em><small>best streak</small></span>`:`<span class=dr-bm-st><em>${bm.seen||0}</em><small>worked</small></span>`}</button>`:''}
    <div class=dr-grid>${ds.map(d=>{const r=rec(d.id),m=mastery(d.id);return `<button class="dr-card ch${d.ch}" onclick="location.hash='drill-${d.id}'">
      <span class=dr-top><span class="pill ${CH[d.ch].cls}">Ch ${d.ch}</span><span class=dr-ic>${d.ic}</span></span>
      <b>${esc(d.title)}</b><small>${d.groups.length} groups · ${allItems(d).length} items · ${d.facts.length} key numbers</small>
      <span class=dr-steps><i class="${r.learn?'on':''}">Learn${r.learn?' ✓':''}</i><i class="${r.rn?'on':''}">Recall ${r.rn?r.rb+'%':'–'}</i><i class="${r.cn?'on':''}">Challenge ${r.cn?r.cb+'%':'–'}</i></span>
      <span class=dr-mrow>${bar(m,`var(--c${d.ch})`)}<em>${m}%</em></span></button>`}).join('')}</div>
    ${ds.length?'':'<p style="color:var(--muted)">No drills for this chapter.</p>'}`}

  /* ---------- DRILL SHELL ---------- */
  function view(id){if(id==='burnmath')return BM.view();const d=D(id);if(!d)return list();if(cur!==id){cur=id;mode='learn';st=null}
    const m=mastery(id);
    return `<div class=dr-head style="--dc:var(--c${d.ch})"><button class="btn" onclick="location.hash='drills'">← Drills</button>
      <div class=dr-ht><span class="pill ${CH[d.ch].cls}">${CH[d.ch].name} · ${esc(d.src)}</span><h1>${d.ic} ${esc(d.title)}</h1></div>
      <div class=dr-hm><small>Mastery</small>${bar(m,`var(--c${d.ch})`)}<b id=drm>${m}%</b></div></div>
      <div class=dr-tabs role=tablist>${[['learn','1','Learn'],['recall','2','Recall'],['chal','3','Challenge']].map(([k,n,l])=>`<button role=tab aria-selected=${mode===k} data-m="${k}" onclick="DRX.go('${k}')"><i>${n}</i>${l}</button>`).join('')}</div>
      <div id=drbody></div>`}
  function after(id){if(id==='burnmath')return BM.after();if(!D(id))return;paint()}
  function go(m){mode=m;st=null;document.querySelectorAll('.dr-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));paint();const mb=$('#main');if(mb&&innerWidth<760)mb.scrollTop=0}
  function paint(){const b=$('#drbody');if(!b)return;const d=D(cur);b.innerHTML=mode==='learn'?learn(d):mode==='recall'?recallHTML(d):chalHTML(d);
    const m=mastery(cur);const e=$('#drm');if(e){e.textContent=m+'%';e.previousElementSibling.firstElementChild.style.width=m+'%'}
    if(mode==='chal'&&st&&st.run)tick()}

  /* ---------- LEARN ---------- */
  let blur=false;
  function learn(d){const n=allItems(d).length+d.facts.length;
    return `<div class="dr-intro">${esc(d.intro)}</div>
    <div class=dr-lbar><label class=dr-sw><input type=checkbox ${blur?'checked':''} onchange="DRX.blur(this.checked)"><span></span>Self-test blur</label>
      <span class=dr-rv id=drrv>${blur?`Tap a blurred line to reveal · <b>0</b>/${n}`:'Turn on blur to quiz yourself, then tap to reveal.'}</span>
      ${blur?`<button class=btn onclick="DRX.revealAll()">Reveal all</button>`:''}</div>
    <div class=dr-groups>${d.groups.map((g,gi)=>`<section class=dr-g style="--gc:${col(d,gi)}"><header><b>${esc(g.n)}</b><small>${esc(d.ch==='21'?'Ch 21':d.ch==='50'?'Ch 50':'Ch 51')} ${esc(g.s)}</small></header>
      <p class=dr-hook><i>💡</i>${esc(g.h)}</p><ul>${g.i.map(t=>`<li class="${blur?'bl':''}" onclick="DRX.rv(this)">${esc(t)}</li>`).join('')}</ul></section>`).join('')}</div>
    <section class="dr-g dr-facts" style="--gc:#475569"><header><b>Key numbers & one-liners</b></header><ul>${d.facts.map(f=>`<li class="${blur?'bl':''}" onclick="DRX.rv(this)"><span>${esc(f.q)}</span><b>${esc(f.a)}</b></li>`).join('')}</ul></section>
    <div class=dr-next><button class="btn primary big" onclick="DRX.learned()">I've got it → Recall rounds</button></div>`}
  function setBlur(v){blur=v;paint()}
  function rv(li){if(!li.classList.contains('bl'))return;li.classList.remove('bl');li.classList.add('shown');cnt()}
  function revealAll(){document.querySelectorAll('#drbody li.bl').forEach(li=>{li.classList.remove('bl');li.classList.add('shown')});cnt()}
  function cnt(){const e=$('#drrv');if(!e)return;const n=document.querySelectorAll('#drbody .dr-g li').length,s=document.querySelectorAll('#drbody li.shown').length;
    e.innerHTML=`Revealed <b>${s}</b>/${n}`;if(s===n){save(cur,{learn:true});e.innerHTML+=' · ✓ learn step done'}}
  function learned(){save(cur,{learn:true});go('recall')}

  /* ---------- RECALL ---------- */
  function mkWhich(d,it){const opts=shuffle([it.gi,...shuffle(d.groups.map((g,i)=>i).filter(i=>i!==it.gi)).slice(0,3)]);return {k:'which',it,opts}}
  function mkFill(d,gi){const g=d.groups[gi];const mine=shuffle(g.i).slice(0,Math.min(4,g.i.length));const others=shuffle(allItems(d).filter(x=>x.gi!==gi)).slice(0,Math.max(3,7-mine.length));
    return {k:'fill',gi,chips:shuffle([...mine.map(t=>({t,ok:1})),...others.map(x=>({t:x.t,ok:0}))]),need:mine.length,got:0,bad:0,picked:{}}}
  function newRound(d){const its=shuffle(allItems(d));const gis=shuffle(d.groups.map((g,i)=>i));const steps=[];
    for(let k=0;k<6;k++)steps.push(k%3===2?mkFill(d,gis[(k/3|0)%gis.length]):mkWhich(d,its[k]));
    return {steps,i:0,res:[],done:false,ans:null}}
  function recallHTML(d){if(!st)st=newRound(d);const r=rec(d.id);
    if(st.done){const p=Math.round(100*st.res.reduce((a,b)=>a+b,0)/st.res.length);return `<div class="card dr-end"><div class=dr-big>${p}%</div>
      <p>${p>=85?'Solid recall. Move to the timed challenge.':p>=60?'Getting there. One more round locks it in.':'Re-read the groups in Learn, then try again.'}</p>
      <div class=dr-dots>${st.res.map(v=>`<i class="${v>=1?'ok':v>0?'part':'no'}"></i>`).join('')}</div><small>Best recall ${r.rb}% · rounds played ${r.rn}</small>
      <div class=dr-btns><button class="btn" onclick="DRX.go('learn')">Back to Learn</button><button class="btn" onclick="DRX.go('recall')">Another round</button><button class="btn primary" onclick="DRX.go('chal')">Challenge →</button></div></div>`}
    const s=st.steps[st.i];
    const top=`<div class=dr-prog><span>Round · ${st.i+1} of ${st.steps.length}</span><div class=dr-dots>${st.steps.map((x,k)=>`<i class="${k<st.res.length?(st.res[k]>=1?'ok':st.res[k]>0?'part':'no'):k===st.i?'cur':''}"></i>`).join('')}</div></div>`;
    if(s.k==='which'){const a=st.ans;return top+`<div class="card dr-q"><small class=dr-qk>Which group?</small><div class=dr-item>${esc(s.it.t)}</div>
      <div class=dr-opts>${s.opts.map(gi=>{let c='';if(a!=null){if(gi===s.it.gi)c='ok';else if(gi===a)c='no'}return `<button class="dr-opt ${c}" style="--gc:${col(d,gi)}" ${a!=null?'disabled':''} onclick="DRX.pick(${gi})">${esc(d.groups[gi].n)}</button>`}).join('')}</div>
      ${a!=null?fb(a===s.it.gi,a===s.it.gi?'Correct.':`It belongs to <b>${esc(d.groups[s.it.gi].n)}</b>.`,d.groups[s.it.gi])+nextBtn():''}</div>`}
    const g=d.groups[s.gi];const fin=s.got>=s.need;
    return top+`<div class="card dr-q"><small class=dr-qk>Fill the group · tap every item that belongs</small><div class=dr-item style="--gc:${col(d,s.gi)}"><span class=dr-gtag>${esc(g.n)}</span> <small>${s.got}/${s.need} found${s.bad?` · ${s.bad} wrong tap${s.bad>1?'s':''}`:''}</small></div>
      <div class=dr-chips>${s.chips.map((c,k)=>{const p=s.picked[k];return `<button class="dr-chip ${p?(c.ok?'ok':'no'):''} ${fin&&c.ok&&!p?'miss':''}" ${p||fin?'disabled':''} onclick="DRX.chip(${k})">${esc(c.t)}</button>`}).join('')}</div>
      ${fin?fb(!s.bad,s.bad?`All found, with ${s.bad} wrong tap${s.bad>1?'s':''}.`:'Perfect: every item found, no wrong taps.',g)+nextBtn():''}</div>`}
  const fb=(ok,msg,g)=>`<div class="dr-fb ${ok?'ok':'no'}"><b>${ok?'✓':'✗'}</b><span>${msg}<br><small>💡 ${esc(g.h)} · ${esc(g.s)}</small></span></div>`;
  const nextBtn=()=>`<div class=dr-btns><button class="btn primary" id=drnext onclick="DRX.next()">Next →</button></div>`;
  function pick(gi){const s=st.steps[st.i];if(st.ans!=null)return;st.ans=gi;const ok=gi===s.it.gi;st.res.push(ok?1:0);aw(ok);paint();focusNext()}
  function chip(k){const s=st.steps[st.i];if(s.picked[k]||s.got>=s.need)return;s.picked[k]=1;const ok=s.chips[k].ok;if(ok)s.got++;else s.bad++;
    if(s.got>=s.need){const v=s.need/(s.need+s.bad);st.res.push(v);aw(!s.bad)}paint();if(s.got>=s.need)focusNext()}
  function focusNext(){const n=$('#drnext');if(n)n.focus({preventScroll:true})}
  function next(){st.i++;st.ans=null;if(st.i>=st.steps.length){st.done=true;const p=Math.round(100*st.res.reduce((a,b)=>a+b,0)/st.res.length);const r=rec(cur);save(cur,{rb:Math.max(r.rb,p),rn:r.rn+1})}paint()}

  /* ---------- CHALLENGE ---------- */
  const CT=90,CN=12;let timer=null;
  function mkOdd(d){const gs=d.groups.map((g,i)=>i).filter(i=>d.groups[i].i.length>=3);const gi=shuffle(gs)[0];const three=shuffle(d.groups[gi].i).slice(0,3);
    const o=shuffle(allItems(d).filter(x=>x.gi!==gi))[0];return {k:'odd',gi,oi:o.gi,opts:shuffle([...three.map(t=>({t,ok:0})),{t:o.t,ok:1}])}}
  function mkFact(f){return {k:'fact',f,opts:shuffle([{t:f.a,ok:1},...f.o.slice(0,3).map(t=>({t,ok:0}))])}}
  function newChal(d){const its=shuffle(allItems(d));const fs=shuffle(d.facts);const q=[];let a=0,b=0;
    for(let k=0;k<CN;k++){const t=k%3;if(t===1&&b<fs.length)q.push(mkFact(fs[b++]));else if(t===2)q.push(mkOdd(d));else{const w=mkWhich(d,its[a++%its.length]);q.push({k:'which',it:w.it,opts:w.opts.map(gi=>({t:d.groups[gi].n,ok:gi===w.it.gi?1:0,gi}))})}}
    return {q:shuffle(q),i:0,ok:0,left:CT,run:false,done:false,miss:[],ans:null}}
  function chalHTML(d){const r=rec(d.id);if(!st)st=newChal(d);
    if(!st.run&&!st.done)return `<div class="card dr-end"><div class=dr-big>⏱ ${CT}s</div><p>${CN} mixed items: which group, odd one out, key numbers. Instant feedback. Best: ${r.cn?r.cb+'%':'none yet'}.</p>
      <div class=dr-btns><button class="btn primary big" id=drstart onclick="DRX.start()">Start challenge</button></div></div>`;
    if(st.done){const p=Math.round(100*st.ok/CN);return `<div class="card dr-end"><div class=dr-big>${st.ok}/${CN}</div><p>${p}% · ${st.left}s left${p>=r.cb&&p>0?' · new best or tied':''} · best ${r.cb}%</p>
      ${st.miss.length?`<div class=dr-miss><b>Review your misses</b>${st.miss.map(m=>`<div><span>${m[0]}</span><em>→ ${m[1]}</em></div>`).join('')}</div>`:'<p class=dr-ok>No misses.</p>'}
      <div class=dr-btns><button class="btn" onclick="DRX.go('learn')">Learn</button><button class="btn" onclick="DRX.go('recall')">Recall round</button><button class="btn primary" onclick="DRX.go('chal')">Try again</button></div></div>`}
    const s=st.q[st.i];const a=st.ans;
    const head=`<div class=dr-timer><span>⏱ <b id=drt>${st.left}</b>s</span><span class=dr-tbar><i id=drtb style="width:${100*st.left/CT}%"></i></span><span>${st.i+1}/${CN} · ✓ ${st.ok}</span></div>`;
    const prompt=s.k==='which'?`<small class=dr-qk>Which group?</small><div class=dr-item>${esc(s.it.t)}</div>`:s.k==='odd'?`<small class=dr-qk>Odd one out · which does NOT belong with the others?</small>`:`<small class=dr-qk>Key number</small><div class=dr-item>${esc(s.f.q)}</div>`;
    return head+`<div class="card dr-q">${prompt}<div class="dr-opts ${s.k==='which'?'':'col'}">${s.opts.map((o,k)=>{let c='';if(a!=null){if(o.ok)c='ok';else if(k===a)c='no'}
      return `<button class="dr-opt ${c}" ${s.k==='which'?`style="--gc:${col(d,o.gi)}"`:''} ${a!=null?'disabled':''} onclick="DRX.cpick(${k})">${esc(o.t)}</button>`}).join('')}</div>
      ${a!=null&&s.k==='odd'?`<div class="dr-fb ${s.opts[a].ok?'ok':'no'}"><b>${s.opts[a].ok?'✓':'✗'}</b><span>Odd one: ${esc(s.opts.find(o=>o.ok).t)} (${esc(d.groups[s.oi].n)}); others = ${esc(d.groups[s.gi].n)}</span></div>`:''}</div>`}
  function start(){st.run=true;paint();clearInterval(timer);timer=setInterval(()=>{if(!st||!st.run||!$('#drt')){clearInterval(timer);return}st.left--;if(st.left<=0){st.left=0;end()}else{$('#drt').textContent=st.left;$('#drtb').style.width=(100*st.left/CT)+'%'}},1000)}
  function tick(){}
  function cpick(k){if(st.ans!=null||!st.run)return;const d=D(cur);const s=st.q[st.i];st.ans=k;const ok=!!s.opts[k].ok;if(ok)st.ok++;else{
      const right=s.opts.find(o=>o.ok).t;st.miss.push(s.k==='which'?[esc(s.it.t),esc(right)]:s.k==='odd'?[`Odd one out (others = ${esc(d.groups[s.gi].n)})`,esc(right)]:[esc(s.f.q),esc(right)])}
    aw(ok);paint();setTimeout(()=>{if(!st||!st.run)return;st.i++;st.ans=null;if(st.i>=CN)end();else paint()},ok?550:1300)}
  function end(){clearInterval(timer);st.run=false;st.done=true;for(let k=st.i+(st.ans!=null?1:0);k<CN;k++){const s=st.q[k];if(!s)continue;st.miss.push([s.k==='which'?esc(s.it.t):s.k==='fact'?esc(s.f.q):'Odd one out (time ran out)',esc(s.opts.find(o=>o.ok).t)])}
    const p=Math.round(100*st.ok/CN);const r=rec(cur);save(cur,{cb:Math.max(r.cb,p),cn:r.cn+1});paint()}
  window.addEventListener('hashchange',()=>{clearInterval(timer);if(st)st.run=false});
  return {list,view,after,go,blur:setBlur,rv,revealAll,learned,pick,chip,next,start,cpick,mastery,rec,D,get _st(){return st}}
})();

/* ---------- BURN MATH ----------
   BM_SCORED=false (default): unscored worked-example generator (learn-mode reference). true: scored practice with inputs + streak.
   PROGRESS.md lists burn math as a user decision; lead flips this flag once scored calc practice is confirmed. */
var BM_SCORED=false;
function bmRec(){return Object.assign({reps:0,ok:0,streak:0,best:0},store.get('drills',{}).burnmath||{})}
const BM=(()=>{
  let tab='nines',P=null,checked=false,showChart=false;
  const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pickOne=a=>a[Math.floor(Math.random()*a.length)];
  const fmt=n=>Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
  // body slots, each 4.5% (except perineum 1)
  const SL={hA:4.5,hP:4.5,ch:9,ab:9,ub:9,lb:9,raA:4.5,raP:4.5,laA:4.5,laP:4.5,rlA:9,rlP:9,llA:9,llP:9,pe:1};
  const AREAS=[
    ['entire head and neck',['hA','hP']],['face and front of the head',['hA']],['back of the head',['hP']],
    ['chest',['ch']],['abdomen',['ab']],['entire anterior trunk (chest + abdomen)',['ch','ab']],['upper back',['ub']],['lower back',['lb']],['entire back',['ub','lb']],
    ['entire right arm',['raA','raP']],['entire left arm',['laA','laP']],['front of the right arm',['raA']],['back of the left arm',['laP']],['front of the left arm',['laA']],['back of the right arm',['raP']],
    ['front of the right leg',['rlA']],['back of the right leg',['rlP']],['front of the left leg',['llA']],['back of the left leg',['llP']],['entire right leg',['rlA','rlP']],['entire left leg',['llA','llP']],
    ['genitalia and perineum',['pe']]];
  const DEP=[['superficial (1st-degree): red, dry, no blisters',0],['superficial partial-thickness: moist, blistered',1],['deep partial-thickness: soft, dry eschar',1],['full-thickness: white, leathery, painless',1]];
  const pctOf=s=>s.reduce((t,k)=>t+SL[k],0);
  function genNines(){for(;;){const used=new Set();const n=R(3,5);const parts=[];for(const a of shuffle(AREAS)){if(parts.length>=n)break;if(a[1].some(k=>used.has(k)))continue;a[1].forEach(k=>used.add(k));parts.push({name:a[0],pct:pctOf(a[1])})}
      // first 1–2 superficial, rest deeper
      const nsup=R(1,Math.min(2,parts.length-2));parts.forEach((p,i)=>{p.dep=i<nsup?DEP[0]:pickOne(DEP.slice(1))});const ps=shuffle(parts);const tb=ps.filter(p=>p.dep[1]).reduce((t,p)=>t+p.pct,0);if(tb>=9&&tb<=72)return {parts:ps,tbsa:tb}}}
  const hm=t=>String(Math.floor(t/60)).padStart(2,'0')+String(t%60).padStart(2,'0');
  function genPark(tbsa){const kg=R(9,22)*5;const lb=Math.random()<.55;const w=lb?Math.round(kg*2.2):kg;const T=tbsa!=null?tbsa:pickOne([18,20,22.5,25,27,30,31.5,35,36,40,40.5,45,50,54]);
    const burn=R(14,40)*30;const el=R(1,6)*30;const arr=burn+el;const total=4*kg*T;const half=total/2;
    const gmax=Math.floor(half*.5/250);const given=Math.random()<.5&&gmax>=1?R(1,Math.min(8,gmax))*250:0;const left=8-el/60;const first=(half-given)/left;const nxt=half/16;
    return {kg,lb,w,T,burn,arr,el,given,total,half,left,first,nxt}}
  function newP(){checked=false;if(tab==='nines')P={k:'n',n:genNines()};else if(tab==='park')P={k:'p',p:genPark()};else{const n=genNines();P={k:'b',n,p:genPark(n.tbsa)}}}
  function view(){if(!P)newP();const b=bmRec();
    return `<div class=dr-head style="--dc:var(--c21)"><button class=btn onclick="location.hash='drills'">← Drills</button>
      <div class=dr-ht><span class="pill c21">Ch 21 · S106–108, 118–119, 147</span><h1>🔥 Burn Math</h1></div>
      ${BM_SCORED?`<div class=bm-stats><span><em id=bmstreak>${b.streak}</em><small>streak</small></span><span><em>${b.best}</em><small>best</small></span><span><em>${b.ok}/${b.reps}</em><small>correct</small></span></div>`:`<div class=bm-stats><span><em id=bmseen>${b.seen||0}</em><small>examples worked</small></span></div>`}</div>
      ${BM_SCORED?'':`<div class=dr-intro>Worked examples (reference, not scored). Each example is new. Work it on paper, then tap <b>Show worked steps</b> to compare.</div>`}
      <div class=dr-tabs role=tablist>${[['nines','%','Rule of nines'],['park','mL','Parkland'],['both','∑','Both']].map(([k,n,l])=>`<button role=tab aria-selected=${tab===k} onclick="BM.tab('${k}')"><i>${n}</i>${l}</button>`).join('')}</div>
      <div class=bm-rules><span>Adult chart (S107): head 9 · each arm 9 · chest 9 · abdomen 9 · upper back 9 · lower back 9 · each leg front 9 / back 9 · perineum 1 · half a head or arm (front or back) = 4.5 <b class=std>Std</b></span>
      <span>Parkland (S147): 4 mL × kg × %TBSA = 24-hr total · ½ in the first 8 hr <u>from the burn</u> · ½ over the next 16 hr · lb ÷ 2.2 = kg · superficial areas not counted</span></div>
      <div id=bmbody>${body()}</div>`}
  const inp=(id,unit,lab)=>`<label class=bm-in><span>${lab}</span><span class=bm-f><input id=${id} type=text inputmode=decimal autocomplete=off onkeydown="if(event.key==='Enter')BM.check()"><em>${unit}</em></span></label>`;
  function scen(){if(P.k==='n')return `<p class=bm-stem>An adult client has burns on these areas. Calculate the %TBSA used for fluid resuscitation.</p>${areaList(P.n)}`;
    const p=P.p;const wt=p.lb?`${p.w} lb`:`${p.w} kg`;
    const tb=P.k==='b'?`the burns below (calculate %TBSA first)`:`a ${fmt(p.T)}% TBSA partial- and full-thickness burn`;
    return `<p class=bm-stem>A client who weighs <b>${wt}</b> has ${tb}. The burn happened at <b>${hm(p.burn)}</b>; the client arrives in the ED at <b>${hm(p.arr)}</b>.${p.given?` EMS already infused <b>${fmt(p.given)} mL</b> of lactated Ringer's before arrival.`:' No fluid was given before arrival.'} The prescription is the Parkland formula.</p>${P.k==='b'?areaList(P.n):''}`}
  const areaList=n=>`<ul class=bm-areas>${n.parts.map(x=>`<li><b>${esc(x.name)}</b><span>${esc(x.dep[0])}</span></li>`).join('')}</ul>`;
  function body(){if(!BM_SCORED)return `<div class="card bm-card">${scen()}
      <div class=dr-btns><button class="btn primary" id=bmshow onclick="BM.show()">Show worked steps</button><button class=btn id=bmnext onclick="BM.next()">New example →</button></div><div id=bmres></div></div>`;
    const fields=P.k==='n'?inp('bm_tb','%','Total %TBSA'):(P.k==='b'?inp('bm_tb','%','Total %TBSA'):'')+inp('bm_tot','mL','24-hr total')+inp('bm_r1','mL/hr','Rate now, to finish the first half on time')+inp('bm_r2','mL/hr','Rate for the next 16 hr');
    return `<div class="card bm-card">${scen()}<div class=bm-fields>${fields}</div>
      <div class=dr-btns><button class="btn primary" id=bmcheck onclick="BM.check()">Check</button><button class=btn onclick="BM.next()">${checked?'Next problem →':'Skip'}</button></div><div id=bmres></div></div>`}
  const num=id=>{const e=$('#'+id);if(!e)return NaN;const v=parseFloat(e.value.replace(/[, ]/g,''));return v};
  function nSteps(n){const c=n.parts.filter(p=>p.dep[1]);const x=n.parts.filter(p=>!p.dep[1]);
    return `<li>List each area with its chart value.</li>${n.parts.map(p=>`<li class="${p.dep[1]?'':'bm-x'}">${esc(p.name)} = ${fmt(p.pct)}%${p.dep[1]?'':' → superficial, <b>do not count</b>'}</li>`).join('')}
      <li>Add the counted areas: ${c.map(p=>fmt(p.pct)).join(' + ')} = <b>${fmt(n.tbsa)}% TBSA</b>${x.length?` (${x.length} superficial area${x.length>1?'s':''} excluded)`:''}</li>`}
  function pSteps(p){const kgS=p.lb?`<li>${p.w} lb ÷ 2.2 = <b>${p.kg} kg</b></li>`:`<li>Weight already in kg: <b>${p.kg} kg</b></li>`;
    return `${kgS}<li>4 mL × ${p.kg} kg × ${fmt(p.T)}% = <b>${fmt(p.total)} mL</b> over 24 hr</li><li>Half = ${fmt(p.half)} mL in the first 8 hr after the BURN; half = ${fmt(p.half)} mL over the next 16 hr</li>
      <li>Burn ${hm(p.burn)} → arrival ${hm(p.arr)} = ${fmt(p.el/60)} hr already gone → <b>${fmt(p.left)} hr</b> left in the first 8-hr window</li>
      ${p.given?`<li>Already infused: ${fmt(p.half)} − ${fmt(p.given)} = ${fmt(p.half-p.given)} mL still due in the first window</li>`:''}
      <li>${fmt(p.half-p.given)} mL ÷ ${fmt(p.left)} hr = <b>${fmt(Math.round(p.first))} mL/hr</b> now${p.first%1?` (${fmt(Math.round(p.first*100)/100)} rounded)`:''}</li>
      <li>Next 16 hr: ${fmt(p.half)} ÷ 16 = <b>${fmt(Math.round(p.nxt))} mL/hr</b>${p.nxt%1?` (${fmt(p.nxt)} rounded)`:''}</li>
      <li class=bm-trap>Trap: dividing by 8 instead of ${fmt(p.left)} gives ${fmt(Math.round((p.half-p.given)/8))} mL/hr, which finishes the first half late.</li>`}
  function check(){if(!P)return;const res=[];const ok=(v,a,tol)=>Math.abs(v-a)<=tol;
    if(P.k!=='p'){const v=num('bm_tb');res.push(['%TBSA',v,P.n.tbsa,ok(v,P.n.tbsa,0.01),'%'])}
    if(P.k!=='n'){const p=P.p;res.push(['24-hr total',num('bm_tot'),p.total,ok(num('bm_tot'),p.total,1),'mL']);res.push(['First-window rate',num('bm_r1'),Math.round(p.first),ok(num('bm_r1'),p.first,1),'mL/hr']);res.push(['Next-16-hr rate',num('bm_r2'),Math.round(p.nxt),ok(num('bm_r2'),p.nxt,1),'mL/hr'])}
    const all=res.every(r=>r[3]);const first=!checked;checked=true;
    if(first){const b=bmRec();b.reps++;if(all){b.ok++;b.streak++;b.best=Math.max(b.best,b.streak)}else b.streak=0;const a=store.get('drills',{});a.burnmath=b;store.set('drills',a);if(typeof Gx!=='undefined')Gx.award(all?1:0,1,null)}
    const b=bmRec();
    $('#bmres').innerHTML=`<div class="dr-fb ${all?'ok':'no'}"><b>${all?'✓':'✗'}</b><span>${all?`Correct. Streak ${b.streak}${b.streak>=3?' 🔥':''}`:'Not quite. Streak reset. Work through the steps below.'}</span></div>
      <div class=bm-check>${res.map(r=>`<span class="${r[3]?'ok':'no'}">${r[0]}: ${isNaN(r[1])?'—':fmt(r[1])} ${r[3]?'✓':`✗ → ${fmt(r[2])} ${r[4]}`}</span>`).join('')}</div>
      <div class=bm-steps><b>Worked steps</b><ol>${P.k!=='p'?nSteps(P.n):''}${P.k!=='n'?pSteps(P.p):''}</ol><small>Ch 21 S107 (chart), S147 (Parkland worked example). Rates rounded to the nearest whole mL/hr; ±1 accepted. Titrate to urine output ≥0.5 mL/kg/hr <b class=std>Std</b>.</small></div>`;
    const s=$('#bmstreak');if(s)s.textContent=b.streak;const nb=document.querySelector('#bmbody .dr-btns .btn:not(.primary)');if(nb){nb.textContent='Next problem →';nb.focus({preventScroll:true})}}
  const SRC=`<small>Ch 21 S107 (chart), S147 (Parkland worked example). Rates rounded to the nearest whole mL/hr. Titrate to urine output ≥0.5 mL/kg/hr <b class=std>Std</b>.</small>`;
  function ans(){const a=[];if(P.k!=='p')a.push(`%TBSA <b>${fmt(P.n.tbsa)}%</b>`);if(P.k!=='n'){const p=P.p;a.push(`24-hr total <b>${fmt(p.total)} mL</b>`,`Rate now <b>${fmt(Math.round(p.first))} mL/hr</b>`,`Next 16 hr <b>${fmt(Math.round(p.nxt))} mL/hr</b>`)}return a}
  function show(){if(!P||checked)return;checked=true;const a=store.get('drills',{});const b=bmRec();b.seen=(b.seen||0)+1;a.burnmath=b;store.set('drills',a);
    $('#bmres').innerHTML=`<div class=bm-check>${ans().map(x=>`<span class=ok>${x}</span>`).join('')}</div><div class=bm-steps><b>Worked steps</b><ol>${P.k!=='p'?nSteps(P.n):''}${P.k!=='n'?pSteps(P.p):''}</ol>${SRC}</div>`;
    const e=$('#bmseen');if(e)e.textContent=b.seen;const n=$('#bmnext');if(n)n.focus({preventScroll:true})}
  function next(){newP();const e=$('#bmbody');if(e){e.innerHTML=body();const f=document.querySelector('#bmbody input');if(f&&innerWidth>760)f.focus({preventScroll:true})}}
  function setTab(t){tab=t;P=null;route()}
  function after(){}
  return {view,after,check,show,next,tab:setTab,get P(){return P},solve(){return P}}
})();

VIEWS.drills=()=>DRX.list();
VIEWS.drill=id=>DRX.view(id);
VIEWS.drill.after=id=>DRX.after(id);
