import pathlib
R={'qb_ch51a.js':[
('["A 26-year-old male marathon runner with a BMI of 21 and a typical mixed diet",','["A 26-year-old male marathon runner with a BMI of 21 who eats a typical mixed diet and has no family history",'),
('["A 62-year-old male with controlled hypertension and a BMI of 25",','["A 62-year-old male with controlled hypertension, a BMI of 25 and a stable weight for 10 years",'),
('["A 31-year-old female with a BMI of 23 who eats a balanced, moderate-fat diet",','["A 31-year-old female with a BMI of 23 who eats a balanced, moderate-fat diet and has never been pregnant",')],
'qb_ch51b.js':[
('["Black, sticky and tarry with a metallic smell",','["Black, sticky and tarry, with a strong metallic smell",'),
('["Small, hard and pellet-like",','["Small, hard and pellet-like, passed with straining",'),
('["Green, watery and mucus-streaked",','["Green, watery and streaked with clear mucus",'),
('["WBC rising from 11,000 to 14,500/mm³",','["WBC rising from 11,000 to 14,500/mm³ over two days",'),
('["Glucose rising from 130 to 190 mg/dL",','["Fasting glucose rising from 130 to 190 mg/dL",'),
('["Hematocrit rising from 42% to 51%",','["Hematocrit rising from 42% to 51% since admission",'),
('["The tumor uses a large share of his calories, so intake can\'t keep up",','["The tumor burns calories faster than he can take them in",'),
('["He is secretly eating less than he reports",','["He is probably eating less than he reports to his family",'),
('["The chemotherapy is causing him to retain fluid",','["The chemotherapy is causing him to retain fluid in his tissues",'),
('["Weight loss means the tumor is shrinking",','["Weight loss means the tumor is shrinking with treatment",'),
('["\\"It\'s mainly used to follow pancreatic cancer once it\'s diagnosed and watch for recurrence.\\"",','["\\"It\'s mainly used to track the cancer after it\'s diagnosed.\\"",'),
('["\\"No, it only measures how well your liver is working.\\"",','["\\"No, it only measures how well your liver is working right now.\\"",'),
('["\\"It\'s used to choose your chemotherapy drugs.\\"",','["\\"It\'s used to decide which chemotherapy drugs you\'ll receive.\\"",'),
('["Check the tube\'s connections and placement, then flush per the order and check for return",','["Check connections and placement, then flush per order and check return",'),
('["Increase the suction to high continuous",','["Increase the suction to high continuous to pull out more fluid",'),
('["Advance the NG tube 5 cm to reach more fluid",','["Advance the NG tube 5 cm so it reaches pooled fluid",'),
('["Clamp the tube and give an antiemetic",','["Clamp the tube for an hour and give the PRN antiemetic",')]}
for f,rs in R.items():
    p=pathlib.Path(f);s=p.read_text()
    for a,b in rs:
        if a not in s: raise SystemExit('NF '+a[:60])
        s=s.replace(a,b,1)
    p.write_text(s)
print('ok')
