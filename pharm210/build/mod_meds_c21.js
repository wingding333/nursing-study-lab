/* Medication drills — Ch 21 Skin, Hair, Nails & Burns. Slide refs = Ch 21 deck. Std = standard nursing knowledge (not on slides). */
MEDS.push(
/* ===================== BURN DRUGS ===================== */
{id:'burn',ch:'21',name:'Burn drug therapy',drugs:'IV opioids · H2 blockers & PPIs · topical antimicrobials (silver sulfadiazine, mafenide, silver nitrate) <b class=std>Std</b> · tetanus <b class=std>Std</b>',src:'Ch 21 S121, S123, S146, S157 (+ <b class=std>Std</b>)',
card:{act:'<b>H2 blockers and PPIs</b>, GI-protective drugs and early enteral feeding prevent stress ulcers, especially in ventilated clients, multiorgan problems and burns over 30% TBSA <span class=s>S121</span>. <b class=std>Std</b> <b>IV opioids</b> control burn pain; <b>topical antimicrobials</b> suppress wound bacteria; <b>tetanus</b> prophylaxis covers the open wound.',
 nurse:['Pain management is a priority problem <span class=s>S156–157</span>; <b class=std>Std</b> IV route in the emergent phase, premedicate before wound care','Sepsis surveillance: HR, RR, temperature, rising fluid needs, glucose, platelets <span class=s>S146</span>','Antibiotic therapy can further reduce immune function <span class=s>S123</span>','<b class=std>Std</b> Topicals: sterile gloves, thin even layer (about 1/16 inch), cleanse old cream first','<b class=std>Std</b> Tetanus booster if over 5 years since the last dose'],
 hold:['<b class=std>Std</b> Opioid: RR under 12, increasing sedation, SBP falling → hold and report','<b class=std>Std</b> Mafenide: rapid deep breathing, low pH or HCO₃⁻ → hold and report','<b class=std>Std</b> Sulfa allergy with sulfonamide topical → clarify'],
 ae:['<b class=std>Std</b> Silver sulfadiazine: transient leukopenia, sulfa sensitivity','<b class=std>Std</b> Mafenide: burning pain on application, metabolic acidosis (carbonic anhydrase inhibition)','<b class=std>Std</b> Silver nitrate: black staining, hyponatremia and hypochloremia','<b class=std>Std</b> Opioids: respiratory depression, constipation'],
 teach:['<b class=std>Std</b> Pain medicine is timed before dressing changes','<b class=std>Std</b> Report increasing pain, odor or drainage at home','High-calorie diet; may need a PEG <span class=s>S148</span>']},
basics:[
MD.mc('burn-b1','b45','Who is at highest stress-ulcer risk per S121 (ventilated, multiorgan, >30% TBSA)','Which client with burns is at highest risk for stress ulcers according to the slide?',[
 ['Mr. Quarrington, 45% TBSA, mechanically ventilated',1,'Slide 121: ulcers develop especially in ventilated clients, multiorgan problems and burns over 30% TBSA; he meets two criteria.'],
 ['Ms. Rowntree, 8% TBSA superficial partial-thickness, eating well',0,'A small burn with oral intake does not meet the slide\'s high-risk criteria.'],
 ['Mr. Salcombe, 12% TBSA, discharged on day 3',0,'Twelve percent without ventilation or organ failure is lower risk.'],
 ['Ms. Tregarthen, 4% TBSA hand burn from hot oil',0,'A small hand burn is not a stress-ulcer risk group.']],
 'Memorize the three high-risk groups on S121.','Ch 21 S121'),
MD.mc('burn-b2','b43','Premedicate: time IV opioid so peak effect covers the dressing change (Std)','Ms. Ullswater, 33, has a dressing change scheduled for 1000. When should the nurse give her IV morphine premedication? <b class=std>Std</b>',[
 ['Shortly before, timed to peak during the change',1,'IV morphine peaks in about 20 minutes (Std); giving it shortly before the procedure matches peak effect to peak pain.'],
 ['Two hours before, so the full dose is absorbed by the time the change starts',0,'By 2 hours the IV dose is past its peak.'],
 ['After the dressing change, if she still hurts',0,'Waiting until after leaves the most painful part uncovered.'],
 ['Only if she cries out during the change',0,'Pain is anticipated and treated ahead of time.']],
 'Premedication timing follows the drug\'s peak, which depends on route.','Ch 21 S157; Std'),
MD.mc('burn-b3','b43','Mafenide penetrates eschar and stings on application (Std)','Mr. Varcoe, 26, has deep burns with thick eschar on his ear. Mafenide acetate is prescribed. Which teaching should the nurse give? <b class=std>Std</b>',[
 ['"It reaches through eschar but stings after it goes on."',1,'Mafenide penetrates eschar well (Std), which suits cartilage burns, but it causes burning pain on application.'],
 ['"It is painless and cools the skin."',0,'Mafenide is known for stinging, not for being painless.'],
 ['"It cannot reach through eschar, so it is used only on shallow surface burns."',0,'Penetrating eschar is its key advantage.'],
 ['"It turns the skin black for several weeks."',0,'Black staining is linked to silver nitrate.']],
 'Know each topical\'s advantage and its trade-off.','Std'),
MD.mc('burn-b4','b43','Silver nitrate stains black and can cause hyponatremia (Std)','A burn unit uses silver nitrate dressings for Ms. Westbury, 41. Which adverse effects should the nurse monitor for? <b class=std>Std</b>',[
 ['Black staining; low sodium and chloride',1,'Silver nitrate stains anything it touches and draws sodium and chloride out through the wound (Std).'],
 ['Metabolic acidosis with rapid, deep breathing and a low bicarbonate',0,'That is a mafenide effect.'],
 ['A temporary drop in white blood cells',0,'Transient leukopenia is linked to silver sulfadiazine.'],
 ['Gingival overgrowth',0,'Gum overgrowth is linked to cyclosporine or phenytoin.']],
 'Silver nitrate: stains black, pulls out sodium.','Std'),
MD.mc('burn-b5','b45','Antibiotic therapy can further reduce immune function in burns (S123)','A student asks why antibiotics are not given routinely to every burn client. Which slide-based explanation is accurate?',[
 ['"Antibiotics can further lower immune function."',1,'Slide 123: burns suppress immunity, and antibiotic therapy can reduce immune function further.'],
 ['"Burn wounds never become infected."',0,'Burns greatly increase infection risk (S123).'],
 ['"Antibiotics cannot reach the skin."',0,'Systemic and topical antibiotics do reach wounds.'],
 ['"Infection only becomes a concern once the wound has fully closed."',0,'Infection risk begins as soon as the barrier is lost.']],
 'Slide facts about trade-offs are commonly tested.','Ch 21 S123')],
hard:[
MD.sata('burn-h1','b43','Before mafenide dressing change: premedicate, warm room, sterile technique, thin layer, check RR/acid-base (Std)','Mr. Yelland, 30, has a 28% TBSA burn. Wound cleansing and mafenide application are scheduled in 20 minutes. Which preparations by the nurse are correct? <b class=std>Std</b>',[
 ['Give the prescribed IV opioid shortly before starting',1,'Premedication matches peak analgesia to the procedure.'],
 ['Warm the room and limit the time the wounds are exposed',1,'Burn clients lose heat quickly.'],
 ['Use sterile gloves and apply a thin, even layer',1,'Sterile technique and about 1/16 inch keep coverage effective.'],
 ['Review his respiratory rate and latest bicarbonate',1,'Mafenide can cause metabolic acidosis, seen as rapid deep breathing.'],
 ['Leave old cream in place and add a new layer on top',0,'Old cream and exudate are removed first.'],
 ['Tell him the cream will feel cool and soothing',0,'Mafenide stings on application; honest preparation builds trust.']],
 'Procedure SATA: pain, temperature, asepsis and drug-specific monitoring.','Ch 21 S157; Std'),
MD.mx('burn-h2','b43','Silver sulfadiazine vs mafenide vs both (Std)','For each statement, specify whether it describes silver sulfadiazine, mafenide, or both. <b class=std>Std</b>',
 ['Silver sulfadiazine','Mafenide','Both'],[
 ['Can cause metabolic acidosis',1,'Mafenide inhibits carbonic anhydrase.'],
 ['Can cause a temporary drop in WBC',0,'Transient leukopenia is linked to silver sulfadiazine.'],
 ['Penetrates thick eschar well',1,'Mafenide penetrates eschar.'],
 ['Is a sulfonamide-related topical; ask about sulfa reactions',2,'Both carry sulfonamide-related cautions.'],
 ['Applied with sterile gloves in a thin layer',2,'Both are applied with sterile technique.'],
 ['Usually painless when applied',0,'Silver sulfadiazine is soothing; mafenide stings.']],
 'One unique effect each, plus shared application rules.','Std','Statement'),
MD.cz('burn-h3','b43','Silver-impregnated dressings stay several days, reducing painful dressing changes (Std)','Ms. Zennor, 44, asks why her new silver dressing will not be changed daily. Complete the explanation. <b class=std>Std</b>',
 'Silver-impregnated dressings release antimicrobial silver over {0}, so they {1}.',[
 [['several days',1,'Silver dressings provide sustained release (Std).'],['about 10 minutes',0,'Release lasts days, not minutes.'],['only while wet with saline every hour',0,'They do not need hourly saline.']],
 [['reduce how often she goes through painful dressing changes',1,'Fewer changes mean less pain and less wound disturbance (Std).'],['replace the need for any pain medicine',0,'Pain management remains a priority (S157).'],['make infection monitoring unnecessary',0,'Sepsis surveillance continues (S146).']]],
 'A dressing choice can be a pain-management strategy.','Ch 21 S146, S157; Std'),
MD.mc('burn-h4','b43','Before IV opioid premed in emergent phase: check RR, sedation and BP (hypovolemia) (Std)','Mr. Abercrombie, 37, is 6 hours post-burn with a 32% TBSA injury. Which assessment is most important before giving IV hydromorphone? <b class=std>Std</b>',[
 ['RR, sedation level and BP',1,'Opioids depress breathing and lower BP (Std); in the emergent phase he may already be hypovolemic.'],
 ['Wound culture and sensitivity results from admission',0,'Cultures guide antimicrobials, not opioid safety.'],
 ['Calorie count from yesterday',0,'Nutrition matters (S148) but does not determine opioid safety.'],
 ['Range of motion in burned joints',0,'ROM matters for contractures, not the opioid decision.']],
 'Before any opioid: breathing, alertness, blood pressure.','Std; Ch 21 S118'),
MD.mc('burn-h5','b43','AP applying burn cream with bare hands requires intervention (Std sterile)','The nurse observes an assistive person helping with Ms. Bellingham\'s silver sulfadiazine application. Which action requires intervention? <b class=std>Std</b>',[
 ['Spreading the cream with bare hands',1,'Bare hands contaminate an open burn; topicals are applied with sterile gloves (Std), and wound care is not delegated to AP.'],
 ['Keeping the room warm during the dressing change',0,'Warmth prevents heat loss.'],
 ['Covering unexposed areas with a warm blanket',0,'This also conserves heat.'],
 ['Telling the nurse right away that the client rates pain at 8/10',0,'Reporting pain is appropriate.']],
 '"Requires intervention" = find the unsafe action.','Std')],
hg:[
MD.hg('burn-g1','b43','Give and monitor silver sulfadiazine with WBC 3,600 (transient leukopenia) (Std)',{who:'Mr. Calderbank, 29 · 22% TBSA burn, day 3',med:'Silver sulfadiazine 1% topical BID',data:[['WBC','3,600/mm³ (5,000 to 10,000)','L'],['T','37.2 °C (99.0 °F)'],['Wound','Pink, no odor or purulence'],['WBC on day 1','6,800/mm³']],note:''},2,[
 'Silver sulfadiazine often causes a transient drop in WBC that resolves (Std); with no infection signs, holding leaves the wound without antimicrobial cover.',
 'The falling WBC still needs follow-up.',
 'Apply it, report the WBC, and recheck the CBC per the provider; WBC change above or below normal is also a sepsis cue (S146), so trend temperature and HR.',
 'The order is appropriate.'],'Known transient lab effect = continue with a recheck and report.','Ch 21 S146; Std'),
MD.hg('burn-g2','b43','Hold mafenide with metabolic acidosis (RR 30, pH 7.30, HCO3 17) (Std)',{who:'Ms. Dunkerley, 35 · 30% TBSA burn',med:'Mafenide acetate topical',data:[['RR','30/min, deep','H'],['pH','7.30 (7.35 to 7.45)','L'],['HCO₃⁻','17 mEq/L (21 to 28)','L'],['PaCO₂','30 mm Hg (35 to 45)','L']],note:''},0,[
 'Low pH and bicarbonate with compensatory deep breathing fit mafenide-induced metabolic acidosis (Std); hold this application and report.',
 'Applying more mafenide adds to the acid load.',
 'Her acid-base status is already abnormal.',
 'The topical order was appropriate; her response changed.'],'Rapid deep breathing on mafenide: check the ABG and hold.','Std'),
MD.hg('burn-g3','b43','Give IV morphine premed: RR 16, BP 112/70, pain 8',{who:'Mr. Eddington, 31 · 18% TBSA burn, day 4',med:'Morphine 4 mg IV before dressing change',data:[['Pain','8/10','H'],['RR','16/min'],['BP','112/70 mm Hg'],['Sedation','Awake, alert']],note:''},1,[
 'Nothing contraindicates the opioid.',
 'Severe anticipated pain with safe RR, BP and alertness supports premedicating as ordered (S157).',
 'No value needs extra follow-up.',
 'The order fits the procedure.'],'Safe vital signs + painful procedure = premedicate.','Ch 21 S157; Std'),
MD.hg('burn-g4','b43','Clarify silver sulfadiazine for client with documented sulfonamide anaphylaxis (Std)',{who:'Ms. Farleigh, 48 · 15% TBSA burn',med:'Silver sulfadiazine 1% topical',data:[['Allergy','Trimethoprim-sulfamethoxazole: anaphylaxis (2021)','H'],['Wound','Clean partial thickness'],['T','36.9 °C (98.4 °F)']],note:''},3,[
 'Her wound needs antimicrobial coverage, so simply holding is incomplete.',
 'Applying a sulfonamide-related topical to a client with sulfa anaphylaxis risks a severe reaction (Std).',
 'Watching for anaphylaxis after applying it is not acceptable.',
 'Clarify for a non-sulfonamide alternative such as a silver dressing.'],'Allergy conflict with the drug class = clarify.','Std'),
MD.hg('burn-g5','b45','Give pantoprazole IV for 40% TBSA ventilated client (S121)',{who:'Mr. Gwilliam, 52 · 40% TBSA burn, ventilated',med:'Pantoprazole 40 mg IV',data:[['NG aspirate','Clear'],['Hgb','13.9 g/dL (14 to 18)'],['Tube feeding','Started at 20 mL/hr']],note:''},1,[
 'No bleeding is present; prevention is the reason to give it.',
 'He meets two stress-ulcer risk criteria (ventilated, over 30% TBSA) on S121; give the PPI with early enteral feeding.',
 'His clear aspirate and stable Hgb need only routine monitoring.',
 'The order fits the slide.'],'Prevention drugs are given before the problem appears.','Ch 21 S121')]},

/* ===================== PSORIASIS ===================== */
{id:'psor',ch:'21',name:'Psoriasis therapy',drugs:'Emollients · topical corticosteroids · tar · topical retinoid · methotrexate + folic acid · systemic retinoids · biologics · UVB',src:'Ch 21 S63–67 (+ <b class=std>Std</b>)',
card:{act:'Topical: emollients and corticosteroids; tar preparations suppress cell division and reduce inflammation; topical retinoid (teratogenic). Systemic (5–10% BSA): biologics, methotrexate with folic acid, systemic retinoids. Phototherapy: UVB <span class=s>S67</span>.',
 nurse:['Emotional support: self-esteem suffers with visible lesions <span class=s>S67</span>','<b class=std>Std</b> Methotrexate: CBC, liver tests, creatinine; weekly dosing check','<b class=std>Std</b> Biologics: TB test before starting; infection screening','<b class=std>Std</b> UVB: eye protection, exposure timing','<b class=std>Std</b> Pregnancy test and contraception with retinoids and methotrexate'],
 hold:['<b class=std>Std</b> Methotrexate: low counts, rising ALT, mouth ulcers → hold and report','<b class=std>Std</b> Biologic: active infection or fever → hold and report','<b class=std>Std</b> Methotrexate written "daily" → clarify (weekly)'],
 ae:['Topical retinoid: teratogenic <span class=s>S67</span>','<b class=std>Std</b> Topical steroids: skin thinning, striae (avoid face and folds)','<b class=std>Std</b> Tar: odor, staining, photosensitivity','<b class=std>Std</b> Methotrexate: marrow suppression, hepatotoxicity, mucositis','<b class=std>Std</b> Biologics: serious infection, TB reactivation'],
 teach:['<b class=std>Std</b> Apply emollients right after bathing on damp skin','<b class=std>Std</b> Methotrexate is a once-weekly dose; take folic acid as prescribed','<b class=std>Std</b> Avoid live vaccines on biologics or methotrexate','Triggers include stress, skin injury, medications, infection <span class=s>S63</span>']},
basics:[
MD.mc('psor-b1','b41','Folic acid with methotrexate reduces toxicity (Std)','Mr. Hallworth, 47, asks why folic acid was prescribed with his methotrexate for psoriasis. Which response is accurate? <b class=std>Std</b>',[
 ['"It lowers methotrexate side effects like mouth sores."',1,'Methotrexate blocks folate metabolism; folic acid reduces mucositis, GI and marrow toxicity (Std) without blocking the effect on psoriasis.'],
 ['"It treats the plaques directly."',0,'Folic acid has no antipsoriatic effect.'],
 ['"It replaces the methotrexate on the days of the week you don\'t take it."',0,'Folic acid does not substitute for methotrexate.'],
 ['"It protects your skin from UV light."',0,'Folic acid does not affect photosensitivity.']],
 'Know why a drug pair exists.','Ch 21 S67; Std'),
MD.mc('psor-b2','b41','Topical corticosteroid AE: skin thinning/atrophy (avoid face/folds) (Std)','Which adverse effect of long-term potent topical corticosteroids should the nurse teach Ms. Ilsley, 39, about? <b class=std>Std</b>',[
 ['Thinning of the skin and stretch marks',1,'Long-term potent steroids cause atrophy and striae (Std), especially on the face and skin folds.'],
 ['Black staining of clothing',0,'Staining is linked to tar or silver nitrate.'],
 ['Birth defects if absorbed in pregnancy',0,'Teratogenicity is the topical retinoid warning (S67).'],
 ['Hair loss on the scalp',0,'Topical steroids do not cause hair loss.']],
 'Steroids on skin = thin skin over time.','Std; Ch 21 S67'),
MD.mc('psor-b3','b41','Biologics: TB test before starting (Std)','Before Mr. Jellicoe, 52, starts a biologic for psoriasis, which test does the nurse expect? <b class=std>Std</b>',[
 ['A TB screening test',1,'Biologics suppress immune pathways that contain latent TB (Std); screening prevents reactivation.'],
 ['A serum ammonia level',0,'Ammonia relates to liver encephalopathy.'],
 ['A sweat chloride test for cystic fibrosis',0,'Sweat chloride screens for cystic fibrosis.'],
 ['A lipase level',0,'Lipase reflects pancreatic disease.']],
 'Biologic = immune suppression = screen for latent infection first.','Std; Ch 21 S67'),
MD.mc('psor-b4','b41','UVB phototherapy: eye protection and burn risk (Std)','Which instruction is most important for Ms. Kennerley, 44, starting UVB phototherapy? <b class=std>Std</b>',[
 ['Wear protective goggles during every session',1,'UV light can damage the eyes (Std); goggles are required.'],
 ['Apply tar ointment just before each session',0,'Tar can increase photosensitivity unless timed by the provider.'],
 ['Increase exposure time on her own if plaques persist',0,'Exposure is set by the provider; self-increase risks burns.'],
 ['Stop all moisturizers during treatment',0,'Emollients remain part of skin care (S67).']],
 'Phototherapy safety: protect the eyes, follow timing.','Std; Ch 21 S67'),
MD.mc('psor-b5','b41','Apply emollients right after bathing on damp skin (Std)','When should Mr. Langdale, 58, apply his emollient for psoriasis? <b class=std>Std</b>',[
 ['Right after bathing, while the skin is damp',1,'Emollients seal in water when applied to damp skin (Std).'],
 ['Only once a week, after scales lift',0,'Daily or more frequent use is needed for dryness.'],
 ['Before showering, so the water spreads it evenly over the plaques',0,'Applying before bathing removes the product.'],
 ['Only on plaques that are bleeding',0,'Emollients are used on all dry skin.']],
 'Moisturizers trap water: apply on damp skin.','Std; Ch 21 S67')],
hard:[
MD.sata('psor-h1','b41','Methotrexate monitoring and teaching (CBC, LFTs, creatinine, mouth sores, contraception, weekly) — alcohol excluded','Ms. Mallender, 36, will start methotrexate for psoriasis covering 9% BSA. Which items belong in the nurse\'s plan? <b class=std>Std</b>',[
 ['Baseline and periodic CBC',1,'Methotrexate suppresses marrow.'],
 ['Liver function tests at intervals',1,'Methotrexate is hepatotoxic.'],
 ['Serum creatinine',1,'Methotrexate is cleared by the kidneys; impaired clearance raises toxicity.'],
 ['Report mouth sores or sore throat',1,'Mucositis and infection are toxicity signs.'],
 ['Reliable contraception during therapy',1,'Methotrexate is teratogenic.'],
 ['Take the tablets every day for best results',0,'For psoriasis, methotrexate is a once-weekly dose; daily dosing has caused fatal toxicity.'],
 ['Get a live shingles vaccine before starting',0,'Live vaccines are avoided with immunosuppression.']],
 'Methotrexate: marrow, liver, kidneys, mouth, pregnancy, weekly.','Ch 21 S67; Std'),
MD.mx('psor-h2','b41','Psoriasis therapy client statements: correct vs needs teaching (Std)','Mr. Netherby, 49, describes his psoriasis regimen. For each statement, specify whether it is correct or needs further teaching. <b class=std>Std</b>',
 ['Correct','Needs teaching'],[
 ['"I use my strong steroid cream on my face every day."',1,'Potent steroids on the face cause atrophy.'],
 ['"I put on moisturizer right after my shower."',0,'Damp-skin application seals in water.'],
 ['"I wear goggles in the light box."',0,'Eye protection is required for UVB.'],
 ['"I take methotrexate on Mondays only."',0,'Once-weekly dosing is correct.'],
 ['"I skipped my TB test because I feel healthy."',1,'TB screening is required before biologics regardless of symptoms.']],
 'Evaluate each statement against the safety rule for that therapy.','Std; Ch 21 S67','Statement'),
MD.cz('psor-h3','b41','Methotrexate interaction: TMP-SMX/NSAIDs raise toxicity (Std)','Ms. Ormskirk, 54, takes weekly methotrexate. Her urgent care provider prescribes trimethoprim-sulfamethoxazole. Complete the nurse\'s reasoning. <b class=std>Std</b>',
 'This combination can {0}, so the nurse should {1}.',[
 [['raise methotrexate toxicity, including marrow suppression',1,'TMP-SMX adds antifolate effects and reduces methotrexate clearance (Std).'],['make methotrexate less effective on plaques',0,'The danger is toxicity, not loss of effect.'],['cause hyperkalemia only',0,'TMP-SMX can raise potassium, but marrow toxicity is the key concern.']],
 [['contact the prescriber about her methotrexate before she takes it',1,'An alternative antibiotic avoids the interaction.'],['tell her to double her folic acid',0,'Self-adjusting folic acid is not the safe fix.'],['tell her to take them 2 hours apart',0,'Spacing doses does not prevent this interaction.']]],
 'Methotrexate interactions raise toxicity; check every new prescription.','Std'),
MD.mc('psor-h4','b41','Systemic retinoid (acitretin): avoid pregnancy for 3 years after stopping; no blood donation (Std)','Ms. Penhallow, 31, starts a systemic retinoid (acitretin) for severe psoriasis. Which teaching is essential? <b class=std>Std</b>',[
 ['No pregnancy for 3 years after stopping; no blood donation',1,'Acitretin is teratogenic and lingers in the body (Std), so pregnancy and blood donation are restricted for years.'],
 ['Avoid pregnancy only on the days she actually takes the capsule, then resume',0,'The drug lingers; the risk is not limited to dosing days.'],
 ['Take it with grapefruit juice to boost absorption',0,'Grapefruit is not part of acitretin teaching.'],
 ['Stop it if plaques look worse in week 1',0,'Initial flare can occur; stopping is a provider decision.']],
 'Systemic retinoids: teratogenic for years, not days.','Ch 21 S67; Std'),
MD.mc('psor-h5','b41','Topical steroid under occlusion over large areas needs teaching (systemic absorption) (Std)','Which statement by Mr. Quainton, 60, about his topical corticosteroid requires further teaching? <b class=std>Std</b>',[
 ['"I wrap plastic over my whole torso every night."',1,'Occlusion over large areas greatly increases systemic absorption (Std) unless specifically prescribed.'],
 ['"I apply a thin layer only to the plaques, not the normal skin around them."',0,'A thin layer on plaques is correct.'],
 ['"I keep it off my face and skin folds."',0,'Avoiding thin skin areas is correct.'],
 ['"I wash my hands after applying it."',0,'Handwashing prevents unintended spread.']],
 '"More" is not better with topical steroids.','Std')],
hg:[
MD.hg('psor-g1','b41','Hold weekly methotrexate: ALT 118, plt 88k',{who:'Mr. Radstock, 55 · psoriasis, 10% BSA',med:'Methotrexate 15 mg PO (weekly, due today)',data:[['ALT','118 U/L (4 to 36)','H'],['Platelets','88,000/mm³ (150,000 to 400,000)','L'],['Mouth','Two small ulcers','H'],['Creatinine','1.0 mg/dL (0.6 to 1.2)']],note:''},0,[
 'Rising ALT, low platelets and new mouth ulcers are methotrexate toxicity signs (Std); hold and report.',
 'Another dose would worsen liver and marrow toxicity.',
 'Toxicity is already present.',
 'The weekly order is correct; his labs changed.'],'Methotrexate toxicity triad: liver, marrow, mouth.','Std'),
MD.hg('psor-g2','b41','Clarify methotrexate ordered daily (weekly for psoriasis) (Std)',{who:'Ms. Sedbergh, 46 · psoriasis, newly admitted',med:'Methotrexate 15 mg PO daily',data:[['Home schedule','15 mg every Friday'],['ALT','26 U/L (4 to 36)'],['Platelets','240,000/mm³ (150,000 to 400,000)']],note:'Admission orders transcribed from her pill bottle.'},3,[
 'Her labs allow methotrexate; the order frequency is the problem.',
 'Daily dosing would give seven times her weekly dose (Std) and can be fatal.',
 'Monitoring cannot make a daily methotrexate order safe.',
 'Clarify to once weekly, matching her Friday home schedule.'],'Methotrexate "daily" for psoriasis = stop and clarify.','Std'),
MD.hg('psor-g3','b41','Give folic acid daily with methotrexate',{who:'Mr. Thursby, 50 · psoriasis on weekly methotrexate',med:'Folic acid 1 mg PO',data:[['CBC','Within range'],['ALT','24 U/L (4 to 36)'],['Mouth','No sores']],note:''},1,[
 'Normal labs are not a reason to hold folic acid; it is preventive.',
 'Folic acid reduces methotrexate toxicity (Std) and is given as prescribed.',
 'No value needs extra follow-up.',
 'The order pairs appropriately with methotrexate (S67).'],'Protective companion drugs are given routinely.','Ch 21 S67; Std'),
MD.hg('psor-g4','b41','Hold biologic injection: fever 38.6 + productive cough (Std)',{who:'Ms. Upwood, 41 · psoriasis on a biologic',med:'Biologic injection SubQ (due today)',data:[['T','38.6 °C (101.5 °F)','H'],['Cough','Productive, green sputum','H'],['RR','22/min','H'],['SpO₂','95%']],note:''},0,[
 'Active infection signs with fever mean an immune-suppressing biologic could worsen the infection (Std); hold and report.',
 'Giving it suppresses the immune response she needs now.',
 'She has an active infection.',
 'The order is appropriate when she is well.'],'Active infection + biologic = hold.','Std; Ch 21 S67'),
MD.hg('psor-g5','b41','Give and monitor coal tar before beach trip: photosensitivity teaching (Std)',{who:'Mr. Vowles, 38 · plaque psoriasis',med:'Coal tar 2% ointment to plaques at bedtime',data:[['Skin','No irritation'],['Plans','Beach trip tomorrow']],note:'He dislikes the smell.'},2,[
 'There is no irritation or allergy; the plaques still need treatment.',
 'His beach plan raises a photosensitivity risk that needs teaching.',
 'Apply it, teach sun avoidance and protection on treated areas (tar increases photosensitivity, Std), and check skin for burns after the trip.',
 'The order is appropriate.'],'Give and teach around the specific risk.','Ch 21 S67; Std')]},

/* ===================== HSV / ZOSTER ANTIVIRALS ===================== */
{id:'antv',ch:'21',name:'Herpes antivirals & zoster vaccine',drugs:'Acyclovir · valacyclovir · famciclovir · recombinant zoster vaccine (Shingrix)',src:'Ch 21 S81, S83 (+ <b class=std>Std</b>)',
card:{act:'Topical and/or oral antivirals for herpes simplex <span class=s>S81</span>; acyclovir, valacyclovir or famciclovir for zoster are most helpful in the first 72 hours after eruption <span class=s>S83</span>. <b class=std>Std</b> They shorten outbreaks and lower viral shedding; they do not cure. Shingrix: recombinant vaccine, 2-dose series for adults over 50 <span class=s>S83</span>.',
 nurse:['Start within 72 hours of eruption <span class=s>S83</span>','HSV is very transmissible: others avoid contact with lesions <span class=s>S81</span>','<b class=std>Std</b> IV acyclovir: infuse over at least 1 hour, hydrate, I&amp;O, creatinine','<b class=std>Std</b> Renal dose adjustment in older adults','Shingrix: increased risk of Guillain-Barré syndrome after vaccination <span class=s>S83</span>'],
 hold:['<b class=std>Std</b> Rising creatinine or low urine output on IV acyclovir → hold and report','<b class=std>Std</b> IV push ordered → clarify','History of Guillain-Barré with Shingrix order → clarify <span class=s>S83</span>'],
 ae:['<b class=std>Std</b> Headache, nausea','<b class=std>Std</b> IV acyclovir: crystal nephropathy, phlebitis','<b class=std>Std</b> Neurotoxicity (confusion) with impaired kidneys','Guillain-Barré risk after Shingrix <span class=s>S83</span>'],
 teach:['Triggers for HSV reactivation: UV light, irritation, fever, fatigue, menses, stress <span class=s>S81</span>','<b class=std>Std</b> Start HSV episodic therapy at the first tingle','Postherpetic neuralgia is common in older adults <span class=s>S83</span>','Compresses, calamine or baking soda soothe zoster <span class=s>S83</span>']},
basics:[
MD.mc('antv-b1','b40','Shingrix: 2-dose series for adults over 50 (S83)','Mrs. Wexcombe, 56, asks about the shingles vaccine. Which statement matches the slide?',[
 ['"It is 2 doses, for adults over 50."',1,'Slide 83: vaccination is recommended in a two-dose series for adults older than 50.'],
 ['"It is one dose given only after age 75."',0,'The slide states two doses for adults over 50.'],
 ['"It is only for adults who have never had chickenpox or its vaccine."',0,'Prior chickenpox is the reason zoster can occur.'],
 ['"It is a yearly shot like the flu vaccine."',0,'It is a two-dose series, not yearly.']],
 'Numbers on a slide (2 doses, over 50) are testable.','Ch 21 S83'),
MD.mc('antv-b2','b40','Shingrix is recombinant (not live) (Std)','Mr. Yeovil, 64, takes methotrexate and asks if the shingles vaccine is safe for him. Which fact is most relevant? <b class=std>Std</b>',[
 ['Shingrix is a recombinant, non-live vaccine',1,'Recombinant vaccines contain no live virus (Std), so they can be used with immunosuppression when the provider approves.'],
 ['Shingrix is a live vaccine that must be avoided',0,'Shingrix is not live.'],
 ['Shingrix works only if given within 72 hours of a rash',0,'The 72-hour window applies to antivirals, not the vaccine.'],
 ['Shingrix replaces his need for methotrexate monitoring',0,'Vaccination does not change drug monitoring.']],
 'Know which vaccines are live.','Ch 21 S83; Std'),
MD.mc('antv-b3','b40','HSV antivirals shorten outbreaks but don\'t cure (Std)','Ms. Zouche, 29, starts valacyclovir for recurrent genital herpes and asks if it will "get rid of" the virus. Which response is accurate? <b class=std>Std</b>',[
 ['"It shortens outbreaks, but the virus stays dormant."',1,'Antivirals reduce viral replication during outbreaks (Std); HSV stays latent in nerve ganglia.'],
 ['"Yes, a full course clears the virus completely."',0,'No current antiviral eradicates latent HSV.'],
 ['"It only works on cold sores, not genital lesions."',0,'Antivirals treat both HSV-1 and HSV-2.'],
 ['"It makes you immune, so you can stop avoiding contact with others\' skin."',0,'Transmission precautions continue (S81).']],
 'Herpes antivirals control; they don\'t cure.','Ch 21 S81; Std'),
MD.mc('antv-b4','b40','Famciclovir is one of the three zoster antivirals on S83','Which drug does the slide list with acyclovir and valacyclovir for herpes zoster?',[
 ['Famciclovir',1,'Slide 83 lists acyclovir, valacyclovir and famciclovir.'],
 ['Fluconazole',0,'Fluconazole is an antifungal.'],
 ['Famotidine',0,'Famotidine is an H2 blocker.'],
 ['Oseltamivir',0,'Oseltamivir treats influenza.']],
 'Look-alike names: famciclovir (antiviral) vs famotidine (H2 blocker).','Ch 21 S83'),
MD.mc('antv-b5','b40','Valacyclovir is a prodrug of acyclovir → less frequent dosing (Std)','Why might valacyclovir be chosen over oral acyclovir for Mr. Abbotsford, 70, with zoster? <b class=std>Std</b>',[
 ['It is better absorbed, so doses are less frequent',1,'Valacyclovir is a prodrug with higher bioavailability (Std), allowing three-times-daily dosing instead of five.'],
 ['It cures zoster while acyclovir does not',0,'Neither drug cures latent virus.'],
 ['It has no effect on the kidneys, so creatinine needs no monitoring',0,'Both are cleared by the kidneys and need renal dose adjustment.'],
 ['It is a vaccine given after the rash',0,'Valacyclovir is an antiviral, not a vaccine.']],
 'Prodrug = better absorption = fewer doses = better adherence.','Std')],
hard:[
MD.sata('antv-h1','b40','IV acyclovir nursing: hydrate, I&O, creatinine, watch confusion, check IV site (Std)','Ms. Bridgwater, 76, has disseminated zoster and receives IV acyclovir every 8 hours. Which interventions belong in her plan of care? <b class=std>Std</b>',[
 ['Maintain hydration and monitor intake and output',1,'Adequate urine flow prevents acyclovir crystals in the kidneys.'],
 ['Monitor serum creatinine',1,'Rising creatinine signals nephrotoxicity.'],
 ['Assess for new confusion or tremor',1,'Neurotoxicity occurs more often in older adults with reduced kidney function.'],
 ['Check the IV site for redness and pain',1,'Acyclovir is irritating and can cause phlebitis.'],
 ['Restrict fluids to 1,000 mL/day',0,'Restricting fluids raises the risk of crystal nephropathy.'],
 ['Place her in a standard room without precautions',0,'Disseminated zoster requires airborne and contact precautions (Std).']],
 'IV acyclovir: water, kidneys, brain, vein.','Ch 21 S83; Std'),
MD.mx('antv-h2','b40','Zoster drug/vaccine statements: accurate vs inaccurate (72 h window, GBS, 2 doses, no cure, PHN)','For each statement about herpes zoster treatment and prevention, specify whether it is accurate or inaccurate.',
 ['Accurate','Inaccurate'],[
 ['Antivirals are most helpful in the first 72 hours after eruption',0,'Slide 83 states this.'],
 ['Shingrix carries an increased risk of Guillain-Barré syndrome',0,'Slide 83 notes this risk.'],
 ['Antivirals cure the virus so zoster cannot return',1,'Antivirals do not eradicate latent virus (Std).'],
 ['Postherpetic neuralgia is common in older adults',0,'Slide 83 states this.'],
 ['Shingrix is given as a single lifetime dose',1,'It is a two-dose series (S83).']],
 'True/false matrices: test each line against the slide wording.','Ch 21 S83; Std','Statement'),
MD.cz('antv-h3','b40','Older adults with low CrCl need renal dose reduction of acyclovir/valacyclovir (neurotoxicity) (Std)','Mr. Caversham, 82, has zoster and a creatinine clearance of 28 mL/min. Valacyclovir is prescribed at the full adult dose. Complete the nurse\'s reasoning. <b class=std>Std</b>',
 'Because valacyclovir is cleared by the {0}, the full dose can build up and cause {1}.',[
 [['kidneys',1,'Acyclovir and valacyclovir are renally cleared (Std).'],['liver',0,'Hepatic clearance is not the main route.'],['lungs',0,'The lungs do not clear this drug.']],
 [['confusion and hallucinations',1,'Antiviral neurotoxicity occurs with high levels in older adults with low clearance (Std).'],['hypoglycemia',0,'Hypoglycemia is not a typical effect.'],['black, tarry stools',0,'This suggests GI bleeding, not antiviral toxicity.']]],
 'Older adult + renally cleared drug = check the dose.','Std'),
MD.mc('antv-h4','b40','Episodic HSV therapy: start at the first tingling (prodrome) (Std)','Which statement by Ms. Dorrington, 34, shows she understands episodic valacyclovir for recurrent cold sores? <b class=std>Std</b>',[
 ['"I\'ll start it at the first tingle, before blisters."',1,'Starting in the prodrome gives the best effect (Std).'],
 ['"I\'ll wait until the sores crust over, then take it."',0,'Crusted lesions are healing; starting then has little benefit.'],
 ['"I\'ll take it only if the sores last longer than the usual 6 weeks."',0,'Waiting misses the window.'],
 ['"I\'ll take it with every meal for the rest of my life."',0,'This describes neither episodic nor typical suppressive dosing.']],
 'Earlier is better for herpes antivirals.','Ch 21 S81; Std'),
MD.mc('antv-h5','b40','Question IV acyclovir IV push (infuse over ≥1 hour) (Std)','The nurse reviews prescriptions for Mr. Endicott, 69, admitted with herpes zoster ophthalmicus. Which prescription should the nurse question? <b class=std>Std</b>',[
 ['Acyclovir 700 mg IV push over 2 minutes',1,'IV acyclovir must be infused over at least 1 hour (Std); rapid push raises the risk of crystal nephropathy and phlebitis.'],
 ['Ophthalmology consult today',0,'Eye involvement needs specialist evaluation.'],
 ['Normal saline at 100 mL/hr',0,'Hydration protects the kidneys during acyclovir.'],
 ['Cool compresses to the forehead lesions',0,'Compresses are soothing (S83).']],
 'Check rate and route for IV antivirals.','Std; Ch 21 S83')],
hg:[
MD.hg('antv-g1','b40','Hold IV acyclovir: Cr 2.1 up from 0.9, UO 18 mL/h',{who:'Ms. Fairlie, 78 · disseminated zoster',med:'Acyclovir IV (dose due now)',data:[['Creatinine','2.1 mg/dL (0.5 to 1.1), was 0.9','H'],['Urine output','18 mL/hr','L'],['Confusion','New, mild','H'],['BP','124/70 mm Hg']],note:''},0,[
 'A rising creatinine, low urine output and new confusion point to acyclovir nephrotoxicity and neurotoxicity (Std); hold and report.',
 'Another dose adds drug that her kidneys cannot clear.',
 'Kidney injury and confusion are already present.',
 'The order was appropriate at her old creatinine; it needs a provider decision now.'],'Renally cleared drug + failing kidneys = hold.','Std'),
MD.hg('antv-g2','b40','Give valacyclovir day 2 zoster with normal labs',{who:'Mr. Gatcombe, 61 · zoster, rash day 2',med:'Valacyclovir 1 g PO',data:[['Creatinine','0.9 mg/dL (0.6 to 1.2)'],['Pain','5/10, burning'],['Rash onset','36 hours ago']],note:''},1,[
 'Normal kidney function and an early rash give no reason to hold.',
 'Starting within 72 hours of eruption (S83) with normal creatinine supports giving it now.',
 'No value needs extra follow-up beyond pain management.',
 'The order is standard.'],'Within 72 hours + normal kidneys = give.','Ch 21 S83'),
MD.hg('antv-g3','b40','Give and monitor IV acyclovir: poor intake, dark urine, Cr normal (hydrate)',{who:'Ms. Haldon, 73 · disseminated zoster',med:'Acyclovir IV (dose due now)',data:[['Oral intake','About 600 mL yesterday','L'],['Urine','Dark amber'],['Creatinine','1.0 mg/dL (0.5 to 1.1)'],['BP','118/72 mm Hg']],note:''},2,[
 'Her kidney function is still normal, so the dose is not unsafe yet.',
 'Low intake and concentrated urine raise her crystal nephropathy risk.',
 'Give it over at least 1 hour, increase fluids (oral or as ordered IV), track I&amp;O and recheck creatinine (Std).',
 'The order is appropriate.'],'Normal labs but rising risk = give and prevent.','Std'),
MD.hg('antv-g4','b40','Clarify Shingrix for client with GBS history (S83)',{who:'Mr. Ivybridge, 67 · discharge day',med:'Recombinant zoster vaccine (Shingrix) IM',data:[['History','Guillain-Barré syndrome 4 months ago','H'],['T','36.8 °C (98.2 °F)'],['Immunizations','Influenza done']],note:''},3,[
 'He is not acutely ill; the issue is the vaccine choice and timing.',
 'Slide 83 notes an increased risk of Guillain-Barré after Shingrix; his recent GBS needs the provider\'s decision first.',
 'Monitoring after vaccination does not address the risk.',
 'Clarify with the provider because his recent GBS history conflicts with the slide warning.'],'History that matches a known vaccine risk = clarify first.','Ch 21 S83'),
MD.hg('antv-g5','b40','Give and monitor famciclovir with mild headache/nausea',{who:'Ms. Kingsbridge, 58 · zoster, day 3 of famciclovir',med:'Famciclovir 500 mg PO',data:[['Headache','Mild, relieved by rest'],['Nausea','Mild'],['Creatinine','0.8 mg/dL (0.5 to 1.1)'],['Rash','New lesions stopped forming']],note:''},2,[
 'Mild headache and nausea are not reasons to stop a time-sensitive antiviral.',
 'Her symptoms need a plan so they do not threaten adherence.',
 'Give it with food, track headache and nausea, and report if they worsen (Std).',
 'The order is appropriate.'],'Tolerable adverse effects + effective therapy = give and support.','Ch 21 S83; Std')]},

/* ===================== SJS / TEN TRIGGER DRUGS ===================== */
{id:'sjs',ch:'21',name:'SJS/TEN trigger drugs',drugs:'Anticonvulsants (lamotrigine, carbamazepine, phenytoin, phenobarbital) · allopurinol · sulfonamides · some antibiotics · nevirapine · oxicam NSAIDs',src:'Ch 21 S171–174',
card:{act:'Stevens-Johnson syndrome and toxic epidermal necrolysis are life-threatening skin reactions usually triggered by a drug <span class=s>S171–172</span>. Treatment: <b>stop the suspected drug</b> and give supportive care <span class=s>S171, S174</span>.',
 nurse:['Know the trigger list <span class=s>S173</span>: anticonvulsants, allopurinol, sulfonamides (TMP-SMX, sulfasalazine), antibiotics (doxycycline, amoxicillin/ampicillin, ciprofloxacin, levofloxacin, oxcarbazepine, rifampin), nevirapine, oxicam NSAIDs; instructor note: vancomycin, linezolid','Assess areas not easily seen (back, legs) <span class=s>S174</span>','Client may say "I feel like I\'m burning inside / my eyes" <span class=s>S174</span>','Supportive care: airway, skin, nutrition, fluids and electrolytes, temperature, pain, eyes, infection prevention <span class=s>S174</span>'],
 hold:['New painful or dusky rash, blisters, mucosal erosions or fever on a trigger drug → hold and report','Documented prior SJS/TEN to the same drug or class → clarify','<b class=std>Std</b> Aromatic anticonvulsants can cross-react'],
 ae:['SJS under 10% BSA; overlap 10–30%; TEN over 30% (NCLEX standard)','Mucosal erosions, eye inflammation, skin sloughing <span class=s>S174</span>'],
 teach:['<b class=std>Std</b> Report fever, sore throat, mouth sores or any rash in the first weeks of a new trigger drug','<b class=std>Std</b> Carry a record of the reaction; never take the drug again']},
basics:[
MD.mc('sjs-b1','b40','Allopurinol is an SJS/TEN trigger (S173)','Mr. Lanherne, 66, started a gout medication 3 weeks ago and now has a blistering rash with mouth sores. Which drug on his list is on the slide\'s trigger list?',[
 ['Allopurinol',1,'Slide 173 lists allopurinol as a drug commonly associated with SJS/TEN.'],
 ['Colchicine',0,'Colchicine is not on the slide list.'],
 ['Acetaminophen',0,'Acetaminophen is not on the slide list.'],
 ['Amlodipine',0,'Amlodipine is not on the slide list.']],
 'Memorize the S173 list by class.','Ch 21 S173'),
MD.mc('sjs-b2','b40','Sulfonamide triggers: TMP-SMX and sulfasalazine (S173)','Which pair of drugs belongs to the sulfonamide group on the SJS/TEN slide?',[
 ['TMP-SMX and sulfasalazine',1,'Slide 173 lists both under sulfonamides.'],
 ['Lamotrigine and carbamazepine, both started in the last month',0,'These are listed as anticonvulsants.'],
 ['Ciprofloxacin and levofloxacin',0,'These are listed under antibiotics.'],
 ['Meloxicam and piroxicam',0,'These are oxicam NSAIDs.']],
 'Group the trigger list by class.','Ch 21 S173'),
MD.mc('sjs-b3','b40','Nevirapine (NNRTI) is an SJS/TEN trigger (S173)','Ms. Mevagissey, 38, recently started an HIV medication and has a new fever and target-like rash. Which drug on her list is on the slide\'s trigger list?',[
 ['Nevirapine',1,'Slide 173 lists nevirapine, a nonnucleoside reverse-transcriptase inhibitor.'],
 ['Tenofovir',0,'Tenofovir is not on the slide\'s SJS list.'],
 ['Lamivudine',0,'Lamivudine is not on the slide\'s SJS list.'],
 ['Ondansetron',0,'Ondansetron is not on the slide list.']],
 'One antiviral is on the list: nevirapine.','Ch 21 S173'),
MD.mc('sjs-b4','b40','Assess areas not easily visualized (back, legs) (S174)','Mr. Nancekivell, 57, is admitted with suspected SJS. Which assessment does the slide specifically stress?',[
 ['Check the back and legs',1,'Slide 174: assess areas you cannot easily visualize, such as the back and legs.'],
 ['Check only the face and mouth, since SJS starts there',0,'Lesions can be anywhere.'],
 ['Measure abdominal girth daily',0,'Girth tracks ascites.'],
 ['Test deep tendon reflexes',0,'Reflexes are not an SJS assessment.']],
 'Hidden areas hide sloughing skin.','Ch 21 S174'),
MD.mc('sjs-b5','b40','Oxicam NSAIDs (meloxicam, piroxicam) are triggers (S173)','Which NSAID type is mainly associated with SJS/TEN on the slide?',[
 ['Oxicam type (meloxicam, piroxicam)',1,'Slide 173 lists NSAIDs of the oxicam type mainly.'],
 ['Salicylate type, such as daily low-dose aspirin',0,'The slide names the oxicam type.'],
 ['COX-2 selective type only',0,'The slide does not limit the risk to COX-2 drugs.'],
 ['Topical NSAID gels only',0,'The slide does not specify topical products.']],
 'Know the specific NSAID subtype.','Ch 21 S173')],
hard:[
MD.sata('sjs-h1','b40','Med reconciliation: which home meds are SJS/TEN triggers (S173)','The nurse is reconciling medications for Ms. Ottery, 63, who has an early blistering rash. Which drugs on her list are SJS/TEN triggers on the slide?',[
 ['Phenytoin 100 mg three times daily',1,'Phenytoin is listed under anticonvulsants (S173).'],
 ['Sulfasalazine 1 g twice daily',1,'Sulfasalazine is listed under sulfonamides.'],
 ['Levofloxacin 750 mg daily',1,'Levofloxacin is listed under antibiotics.'],
 ['Meloxicam 15 mg daily',1,'Meloxicam is an oxicam NSAID.'],
 ['Metoprolol 25 mg twice daily',0,'Metoprolol is not on the list.'],
 ['Levothyroxine 75 mcg daily',0,'Levothyroxine is not on the list.'],
 ['Atorvastatin 20 mg daily',0,'Atorvastatin is not on the list.']],
 'Scan each drug against the trigger classes.','Ch 21 S173'),
MD.mx('sjs-h2','b40','Trigger drug → class on S173','For each drug, specify the trigger group it belongs to on the slide.',
 ['Anticonvulsant','Sulfonamide','Antibiotic','Other listed trigger'],[
 ['Oxcarbazepine',2,'The slide lists oxcarbazepine with the antibiotics (S173), although it is pharmacologically an anticonvulsant.'],
 ['Phenobarbital',0,'Listed under anticonvulsants.'],
 ['Rifampin',2,'Listed under antibiotics.'],
 ['Trimethoprim-sulfamethoxazole',1,'Listed under sulfonamides.'],
 ['Allopurinol',3,'Listed on its own.'],
 ['Nevirapine',3,'Listed as a nonnucleoside reverse-transcriptase inhibitor.']],
 'Match the drug to the group as the slide shows it.','Ch 21 S173','Drug'),
MD.cz('sjs-h3','b40','Instructor note: vancomycin & linezolid also carry SJS risk (S173)','Complete the note from your instructor\'s SJS slide.',
 'Although the book does not state it, your instructor adds risk with {0} and {1}.',[
 [['vancomycin',1,'The instructor note on S173 adds vancomycin.'],['cefazolin',0,'Cefazolin is not in the note.'],['metronidazole',0,'Metronidazole is not in the note.']],
 [['linezolid',1,'The instructor note on S173 adds linezolid.'],['gentamicin',0,'Gentamicin is not in the note.'],['clindamycin',0,'Clindamycin is not in the note.']]],
 'Instructor additions to slides are high-yield.','Ch 21 S173'),
MD.mc('sjs-h4','b40','Prior SJS from phenytoin → question carbamazepine (aromatic anticonvulsant cross-reactivity) (Std)','Mr. Penryn, 44, developed SJS from phenytoin 2 years ago and has a new seizure plan from neurology. Which order on the plan needs clarification? <b class=std>Std</b>',[
 ['Carbamazepine 200 mg PO twice daily',1,'Carbamazepine is another aromatic anticonvulsant on S173 and can cross-react with phenytoin (Std).'],
 ['Acetaminophen 650 mg PO every 6 hours PRN headache',0,'Acetaminophen is not on the trigger list.'],
 ['Lorazepam 1 mg IV PRN seizure',0,'Lorazepam is not on the list.'],
 ['Pantoprazole 40 mg daily',0,'Pantoprazole is not on the list.']],
 'Prior SJS: avoid the drug and its close relatives.','Ch 21 S173; Std'),
MD.mc('sjs-h5','b40','Early SJS warning teaching when starting a trigger drug: fever, sore throat, mouth sores, rash (Std)','Ms. Quethiock, 27, starts lamotrigine. Which instruction best helps catch SJS early? <b class=std>Std</b>',[
 ['"Call for fever, sore throat, mouth sores or rash."',1,'SJS often begins with flu-like symptoms and mucosal pain before or with the rash (Std); early reporting allows the drug to be stopped (S174).'],
 ['"A mild rash is expected in the first month, so keep taking it."',0,'A new rash on lamotrigine is never assumed benign.'],
 ['"Only call if the rash covers more than half your body."',0,'Waiting for extensive skin loss delays stopping the drug.'],
 ['"Take an antihistamine and wait a week."',0,'Antihistamines may hide early signs.']],
 'Early warning signs include the prodrome, not just the rash.','Ch 21 S174; Std')],
hg:[
MD.hg('sjs-g1','b40','Hold allopurinol: dusky painful rash, oral erosions, fever',{who:'Mr. Rillaton, 69 · gout, allopurinol started 18 days ago',med:'Allopurinol 100 mg PO',data:[['Skin','Dusky, painful patches on trunk; early blisters','H'],['Mouth','Erosions on lips','H'],['T','38.5 °C (101.3 °F)','H'],['Eyes','"Burning"','H']],note:''},0,[
 'Painful dusky skin with blisters, mucosal erosions, fever and burning eyes on a trigger drug fit SJS (S173–174); hold and report immediately.',
 'Another dose continues exposure to the likely cause.',
 'Early SJS can progress to TEN.',
 'The prescription was appropriate for gout; his reaction is what changed.'],'Trigger drug + mucosal involvement = stop it.','Ch 21 S173–174'),
MD.hg('sjs-g2','b40','Give allopurinol: no rash, tolerating',{who:'Ms. Sancreed, 64 · gout, allopurinol for 8 months',med:'Allopurinol 100 mg PO',data:[['Skin','Intact, no rash'],['Mouth','No sores'],['T','36.7 °C (98.1 °F)'],['Creatinine','0.9 mg/dL (0.5 to 1.1)']],note:''},1,[
 'Being on a trigger list does not mean every dose is unsafe.',
 'No rash, no mucosal lesions, no fever and normal kidney function after long-term use support giving it.',
 'No value needs extra follow-up.',
 'The order is appropriate.'],'Trigger drug + no warning signs = give.','Ch 21 S173'),
MD.hg('sjs-g3','b40','Clarify TMP-SMX ordered for client with documented SJS to sulfamethoxazole',{who:'Mr. Trebarwith, 52 · urinary tract infection',med:'Trimethoprim-sulfamethoxazole DS PO',data:[['Allergy','Stevens-Johnson syndrome to sulfamethoxazole (2019)','H'],['T','37.9 °C (100.2 °F)'],['Creatinine','1.0 mg/dL (0.6 to 1.2)']],note:''},3,[
 'He still needs an antibiotic for his infection.',
 'Re-exposure to a drug that caused SJS can be fatal.',
 'Monitoring cannot make re-exposure safe.',
 'Clarify for a non-sulfonamide antibiotic.'],'Documented SJS to the drug = clarify, never give.','Ch 21 S173'),
MD.hg('sjs-g4','b40','Give and monitor vancomycin with infusion flushing (slow rate) (Std; instructor note)',{who:'Ms. Ventongimps, 47 · MRSA cellulitis',med:'Vancomycin IV (infusing now)',data:[['Skin','Flushing of face and neck, itchy, no blisters'],['Mouth','No lesions'],['BP','126/78 mm Hg'],['Rate','Infusing over 30 minutes']],note:''},2,[
 'Flushing during a fast infusion without blisters, mucosal lesions or hypotension fits an infusion-rate reaction (Std), not SJS.',
 'The reaction needs action, not just continuation.',
 'Slow the infusion (to at least 60 minutes per policy), report the reaction, and keep checking skin and mucosa, since the instructor notes SJS risk with vancomycin (S173).',
 'The drug and dose are appropriate.'],'Tell infusion flushing apart from SJS by checking blisters and mucosa.','Ch 21 S173; Std'),
MD.hg('sjs-g5','b40','Give and monitor phenytoin in client with old SJS from sulfasalazine (different class) (Std)',{who:'Mr. Wheal-Rose, 55 · seizures',med:'Phenytoin 100 mg PO',data:[['History','SJS from sulfasalazine 10 years ago'],['Skin','Intact'],['Phenytoin level','14 mcg/mL (10 to 20)'],['Phenytoin','Taken for 6 years']],note:''},2,[
 'His prior SJS was from a different drug class, and he has taken phenytoin safely for years.',
 'He is still on a trigger drug with a history of SJS.',
 'Give it, keep the level in range, and reinforce early warning teaching (fever, mouth sores, rash) because phenytoin is on S173.',
 'The order is appropriate.'],'History of SJS raises vigilance even when the drug is safe to give.','Ch 21 S173; Std')]}
);
MEDS.filter(c=>c.ch==='21').forEach(c=>XQ.push(...c.basics,...c.hard,...c.hg));
