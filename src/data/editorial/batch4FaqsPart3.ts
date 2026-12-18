import type { FAQItem } from "../calculatorFaqs.ts";

export const batch4FaqsPart3: Record<string, FAQItem[]> = {
  "bmr-mifflin-katch-mcardle-calculator": [
    {
      "question": "Calculate Basal Metabolic Rate (BMR) Mifflin-St Jeor & Katch-McArdle: what formula and default inputs drive the primary output?",
      "answer": "The Basal Metabolic Rate (BMR) Mifflin-St Jeor & Katch-McArdle Calculator evaluates Mifflin: 10W + 6.25H − 5A (+5 M / −161 F) | Katch: 370 + 21.6×LBM. With default inputs (Biological Sex = male, Body Weight = 78 kg, Height = 178 cm), the engine returns 1738 kcal / day (Mifflin-St Jeor Resting BMR). Alongside that headline metric, it reports Katch-McArdle BMR (Lean Mass): 1752 kcal/day and Sedentary Maintenance TDEE (1.2×): 2085 kcal/day."
    },
    {
      "question": "Sensitivity check for Basal Metabolic Rate (BMR) Mifflin-St Jeor & Katch-McArdle: moving Body Weight from 78 kg to 97.5 kg.",
      "answer": "Holding other Basal Metabolic Rate (BMR) Mifflin-St Jeor & Katch-McArdle fields at their baseline values and changing Body Weight from 78 kg to 97.5 kg shifts the primary output from 1738 kcal / day to 1933 kcal / day. Testing Body Weight alongside Biological Sex shows how sensitive mifflin-st jeor resting bmr is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Basal Metabolic Rate (BMR) Mifflin-St Jeor & Katch-McArdle?",
      "answer": "Valid numeric bounds include Body Weight (20 to 350) and Height (90 to 260); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Basal Metabolic Rate (BMR) Mifflin-St Jeor & Katch-McArdle output is informational only and not medical advice. Primary reference: Basal Metabolic Rate — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Basal_metabolic_rate)."
    }
  ],
  "lean-muscle-mass-boer-hume-calculator": [
    {
      "question": "Calculate Lean Body Mass (Boer, James & Hume): what formula and default inputs drive the primary output?",
      "answer": "The Lean Body Mass (Boer, James & Hume) Calculator evaluates Boer Male = 0.407W + 0.267H − 19.2 | Female = 0.252W + 0.473H − 48.3. With default inputs (Biological Sex = male, Weight = 82 kg, Height = 180 cm), the engine returns 62.2 kg LBM (Boer Lean Body Mass). Alongside that headline metric, it reports Hume Lean Body Mass: 58.4 kg and Implied Anthropometric Body Fat: 24.1% (19.8 kg fat)."
    },
    {
      "question": "If Weight changes from 82 kg to 102.5 kg, how does Lean Body Mass (Boer, James & Hume) shift?",
      "answer": "Holding other Lean Body Mass (Boer, James & Hume) fields at their baseline values and changing Weight from 82 kg to 102.5 kg shifts the primary output from 62.2 kg LBM to 70.6 kg LBM. Testing Weight alongside Biological Sex shows how sensitive boer lean body mass is across realistic scenarios."
    },
    {
      "question": "Before relying on Lean Body Mass (Boer, James & Hume) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Weight (25 to 350) and Height (100 to 250); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Lean Body Mass (Boer, James & Hume) output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "daily-protein-requirements-sport-calculator": [
    {
      "question": "Inside the Daily Protein Requirements by Goal & Sport Calculator, how is Recommended Daily Protein (1.8 g/kg) evaluated from baseline values?",
      "answer": "The Daily Protein Requirements by Goal & Sport Calculator evaluates ISSN / RDA Evidence Targets (0.8 to 2.4 g/kg Body Weight). With default inputs (Body Weight = 75 kg, Training & Nutrition Goal = 1.8, Daily Protein Feedings = 4), the engine returns 135 g / day (Recommended Daily Protein (1.8 g/kg)). Alongside that headline metric, it reports Per Meal Target (4 meals): 34 g/meal and Protein Calories (4 kcal/g): 540 kcal/day."
    },
    {
      "question": "Changing Body Weight to 93.75 kg: what happens to Daily Protein Requirements by Goal & Sport Calculator?",
      "answer": "Holding other Daily Protein Requirements by Goal & Sport fields at their baseline values and changing Body Weight from 75 kg to 93.75 kg shifts the primary output from 135 g / day to 169 g / day. Testing Body Weight alongside Training & Nutrition Goal shows how sensitive recommended daily protein (1.8 g/kg) is across realistic scenarios."
    },
    {
      "question": "Where do the Daily Protein Requirements by Goal & Sport conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Body Weight (25 to 350) and Daily Protein Feedings (1 to 8); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Daily Protein Requirements by Goal & Sport output is informational only and not medical advice. Primary reference: Basal Metabolic Rate — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Basal_metabolic_rate)."
    }
  ],
  "net-carbs-ketogenic-ratio-calculator": [
    {
      "question": "Inside the Net Carbs & Clinical Ketogenic Ratio Calculator, how is Digestible Net Carbohydrates evaluated from baseline values?",
      "answer": "The Net Carbs & Clinical Ketogenic Ratio Calculator evaluates Net Carbs = Total Carbs − Fiber − (Sugar Alcohols × Absorption Factor). With default inputs (Total Carbohydrates = 28 g, Dietary Fiber = 9 g, Sugar Alcohols (Erythritol / Maltitol) = 4 g), the engine returns 15 g Net Carbs (Digestible Net Carbohydrates). Alongside that headline metric, it reports Ketogenic Mass Ratio (Fat : P+NC): 1.29 : 1 and Total Energy (Net): 1635 kcal (74% from fat)."
    },
    {
      "question": "If Total Carbohydrates changes from 28 g to 35 g, how does Net Carbs & Clinical Ketogenic Ratio shift?",
      "answer": "Holding other Net Carbs & Clinical Ketogenic Ratio fields at their baseline values and changing Total Carbohydrates from 28 g to 35 g shifts the primary output from 15 g Net Carbs to 22 g Net Carbs. Testing Total Carbohydrates alongside Dietary Fiber shows how sensitive digestible net carbohydrates is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Net Carbs & Clinical Ketogenic Ratio Calculator?",
      "answer": "Valid numeric bounds include Total Carbohydrates (0 to 1000) and Dietary Fiber (0 to 500); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Net Carbs & Clinical Ketogenic Ratio output is informational only and not medical advice. Primary reference: Basal Metabolic Rate — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Basal_metabolic_rate)."
    }
  ],
  "waist-to-hip-ratio-whr-calculator": [
    {
      "question": "Using WHO Waist-to-Hip Ratio (WHR) Cardiometabolic Risk defaults, what result does the governing formula produce?",
      "answer": "The WHO Waist-to-Hip Ratio (WHR) Cardiometabolic Risk Calculator evaluates WHR = Waist Circumference / Hip Circumference. With default inputs (Biological Sex = female, Waist Circumference (cm or in) = 78, Hip Circumference (matching unit) = 98), the engine returns 0.796 WHR (Low Cardiometabolic Risk). Alongside that headline metric, it reports WHO Threshold: < 0.85 (Female) and Max Waist at Current Hip: 83.3."
    },
    {
      "question": "If Waist Circumference (cm or in) changes from 78 to 97.5, how does WHO Waist-to-Hip Ratio (WHR) Cardiometabolic Risk shift?",
      "answer": "Holding other WHO Waist-to-Hip Ratio (WHR) Cardiometabolic Risk fields at their baseline values and changing Waist Circumference (cm or in) from 78 to 97.5 shifts the primary output from 0.796 WHR to 0.995 WHR. Testing Waist Circumference (cm or in) alongside Biological Sex shows how sensitive low cardiometabolic risk is across realistic scenarios."
    },
    {
      "question": "Where do the WHO Waist-to-Hip Ratio (WHR) Cardiometabolic Risk conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Waist Circumference (cm or in) (20 to 300) and Hip Circumference (matching unit) (30 to 300); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this WHO Waist-to-Hip Ratio (WHR) Cardiometabolic Risk output is informational only and not medical advice. Primary reference: Body Fat Percentage — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Body_fat_percentage)."
    }
  ],
  "a1c-to-estimated-average-glucose-calculator": [
    {
      "question": "What value does HbA1c (%) to Estimated Average Glucose (eAG mg/dL & mmol/L) Converter return for the baseline scenario?",
      "answer": "The HbA1c (%) to Estimated Average Glucose (eAG mg/dL & mmol/L) Converter evaluates ADAG Study: eAG (mg/dL) = 28.7 × A1c − 46.7 | mmol/L = eAG / 18.016. With default inputs (Hemoglobin A1c (NGSP %) = 6.2 %), the engine returns 131 mg/dL eAG (Prediabetes Range (5.7%–6.4%)). Alongside that headline metric, it reports SI Average Glucose (eAG): 7.3 mmol/L and IFCC A1c Equivalent: 44 mmol/mol."
    },
    {
      "question": "Changing Hemoglobin A1c (NGSP %) to 7.75 %: what happens to HbA1c (%) to Estimated Average Glucose (eAG mg/dL & mmol/L) Converter?",
      "answer": "Holding other HbA1c (%) to Estimated Average Glucose (eAG mg/dL & mmol/L) fields at their baseline values and changing Hemoglobin A1c (NGSP %) from 6.2 % to 7.75 % shifts the primary output from 131 mg/dL eAG to 176 mg/dL eAG. Testing Hemoglobin A1c (NGSP %) alongside the remaining inputs shows how sensitive prediabetes range (5.7%–6.4%) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the HbA1c (%) to Estimated Average Glucose (eAG mg/dL & mmol/L) Converter?",
      "answer": "Valid numeric bounds include Hemoglobin A1c (NGSP %) (3.5 to 20); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this HbA1c (%) to Estimated Average Glucose (eAG mg/dL & mmol/L) output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "homa-ir-insulin-resistance-calculator": [
    {
      "question": "Under default settings, what Normal Range (1.0–1.9) does HOMA-IR & QUICKI Insulin Resistance yield?",
      "answer": "The HOMA-IR & QUICKI Insulin Resistance Calculator evaluates HOMA-IR = (Fasting Glucose mg/dL × Fasting Insulin µU/mL) / 405. With default inputs (Fasting Blood Glucose = 94 mg/dL, Fasting Serum Insulin = 8.5 µU/mL), the engine returns 1.97 HOMA-IR (Normal Range (1.0–1.9)). Alongside that headline metric, it reports QUICKI Sensitivity Index: 0.345 and Fasting Glucose in SI: 5.22 mmol/L."
    },
    {
      "question": "Changing Fasting Blood Glucose to 117.5 mg/dL: what happens to HOMA-IR & QUICKI Insulin Resistance Calculator?",
      "answer": "Holding other HOMA-IR & QUICKI Insulin Resistance fields at their baseline values and changing Fasting Blood Glucose from 94 mg/dL to 117.5 mg/dL shifts the primary output from 1.97 HOMA-IR to 2.47 HOMA-IR. Testing Fasting Blood Glucose alongside Fasting Serum Insulin shows how sensitive normal range (1.0–1.9) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the HOMA-IR & QUICKI Insulin Resistance Calculator?",
      "answer": "Valid numeric bounds include Fasting Blood Glucose (30 to 600) and Fasting Serum Insulin (0.5 to 300); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this HOMA-IR & QUICKI Insulin Resistance output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "cholesterol-lipid-ratios-non-hdl-calculator": [
    {
      "question": "What value does Cholesterol Non-HDL, TG/HDL & Atherogenic Lipid Ratios Calculator return for the baseline scenario?",
      "answer": "The Cholesterol Non-HDL, TG/HDL & Atherogenic Lipid Ratios Calculator evaluates Non-HDL = Total Chol − HDL | Calc LDL (Martin/Friedewald) = TC − HDL − TG/5. With default inputs (Total Cholesterol = 195 mg/dL, HDL Cholesterol = 55 mg/dL, Fasting Triglycerides = 110 mg/dL), the engine returns 140 mg/dL (Non-HDL Cholesterol (Elevated ≥130)). Alongside that headline metric, it reports Friedewald Estimated LDL: 118 mg/dL and TC / HDL Ratio (Goal < 4.5): 3.55."
    },
    {
      "question": "Compare Cholesterol Non-HDL, TG/HDL & Atherogenic Lipid Ratios output at 195 mg/dL versus 243.75 mg/dL for Total Cholesterol.",
      "answer": "Holding other Cholesterol Non-HDL, TG/HDL & Atherogenic Lipid Ratios fields at their baseline values and changing Total Cholesterol from 195 mg/dL to 243.75 mg/dL shifts the primary output from 140 mg/dL to 189 mg/dL. Testing Total Cholesterol alongside HDL Cholesterol shows how sensitive non-hdl cholesterol (elevated ≥130) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Cholesterol Non-HDL, TG/HDL & Atherogenic Lipid Ratios Calculator?",
      "answer": "Valid numeric bounds include Total Cholesterol (50 to 1000) and HDL Cholesterol (10 to 200); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Cholesterol Non-HDL, TG/HDL & Atherogenic Lipid Ratios output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "anion-gap-delta-ratio-calculator": [
    {
      "question": "What value does Serum Anion Gap (Albumin-Corrected) & Winter’s Formula Calculator return for the baseline scenario?",
      "answer": "The Serum Anion Gap (Albumin-Corrected) & Winter’s Formula Calculator evaluates AG = Na − (Cl + HCO₃⁻) | Winter pCO₂ = 1.5(HCO₃⁻) + 8 ± 2. With default inputs (Sodium (Na⁺) = 138 mEq/L, Chloride (Cl⁻) = 100 mEq/L, Bicarbonate (HCO₃⁻) = 16 mEq/L), the engine returns 24.5 mEq/L (Albumin-Corrected Anion Gap). Alongside that headline metric, it reports Uncorrected Anion Gap: 22 mEq/L and Winter’s Expected PaCO₂: 30–34 mmHg."
    },
    {
      "question": "If Sodium (Na⁺) changes from 138 mEq/L to 172.5 mEq/L, how does Serum Anion Gap (Albumin-Corrected) & Winter’s Formula shift?",
      "answer": "Holding other Serum Anion Gap (Albumin-Corrected) & Winter’s Formula fields at their baseline values and changing Sodium (Na⁺) from 138 mEq/L to 172.5 mEq/L shifts the primary output from 24.5 mEq/L to 59 mEq/L. Testing Sodium (Na⁺) alongside Chloride (Cl⁻) shows how sensitive albumin-corrected anion gap is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Serum Anion Gap (Albumin-Corrected) & Winter’s Formula Calculator?",
      "answer": "Valid numeric bounds include Sodium (Na⁺) (90 to 190) and Chloride (Cl⁻) (60 to 150); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Serum Anion Gap (Albumin-Corrected) & Winter’s Formula output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "osmolar-gap-serum-osmolality-calculator": [
    {
      "question": "Inside the Calculated Serum Osmolality & Osmolar Gap Calculator, how is Calculated Serum Osmolality evaluated from baseline values?",
      "answer": "The Calculated Serum Osmolality & Osmolar Gap Calculator evaluates Calc Osm = 2·Na + Glucose/18 + BUN/2.8. With default inputs (Sodium (Na⁺) = 140 mEq/L, Glucose = 108 mg/dL, BUN = 14 mg/dL), the engine returns 291 mOsm/kg (Calculated Serum Osmolality). Alongside that headline metric, it reports Osmolar Gap (Measured − Calc): 3 mOsm/kg (Normal ≤10)."
    },
    {
      "question": "If Sodium (Na⁺) changes from 140 mEq/L to 175 mEq/L, how does Calculated Serum Osmolality & Osmolar Gap shift?",
      "answer": "Holding other Calculated Serum Osmolality & Osmolar Gap fields at their baseline values and changing Sodium (Na⁺) from 140 mEq/L to 175 mEq/L shifts the primary output from 291 mOsm/kg to 361 mOsm/kg. Testing Sodium (Na⁺) alongside Glucose shows how sensitive calculated serum osmolality is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Calculated Serum Osmolality & Osmolar Gap Calculator?",
      "answer": "Valid numeric bounds include Sodium (Na⁺) (90 to 190) and Glucose (10 to 2000); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Calculated Serum Osmolality & Osmolar Gap output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "fena-fractional-excretion-sodium-calculator": [
    {
      "question": "Calculate Fractional Excretion of Sodium (FENa) AKI: what formula and default inputs drive the primary output?",
      "answer": "The Fractional Excretion of Sodium (FENa) AKI Calculator evaluates FENa (%) = (U_Na × P_Cr) / (P_Na × U_Cr) × 100. With default inputs (Urine Sodium (U_Na) = 18 mEq/L, Serum Sodium (P_Na) = 138 mEq/L, Urine Creatinine (U_Cr) = 120 mg/dL), the engine returns 0.24 % (Prerenal Azotemia Suggested (< 1%)). Alongside that headline metric, it reports Clinical Cutoff Note: Use FEUrea if patient recently received loop diuretics."
    },
    {
      "question": "Changing Urine Sodium (U_Na) to 22.5 mEq/L: what happens to Fractional Excretion of Sodium (FENa) AKI Calculator?",
      "answer": "Holding other Fractional Excretion of Sodium (FENa) AKI fields at their baseline values and changing Urine Sodium (U_Na) from 18 mEq/L to 22.5 mEq/L shifts the primary output from 0.24 % to 0.3 %. Testing Urine Sodium (U_Na) alongside Serum Sodium (P_Na) shows how sensitive prerenal azotemia suggested (< 1%) is across realistic scenarios."
    },
    {
      "question": "Before relying on Fractional Excretion of Sodium (FENa) AKI figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Urine Sodium (U_Na) (1 to 500) and Serum Sodium (P_Na) (90 to 190); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Fractional Excretion of Sodium (FENa) AKI output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "free-water-deficit-hypernatremia-calculator": [
    {
      "question": "Explain the Hypernatremia Free Water Deficit equation and its worked default output.",
      "answer": "The Hypernatremia Free Water Deficit Calculator evaluates Water Deficit (L) = TBW × ((Current Na / Desired Na) − 1). With default inputs (Body Weight = 70 kg, Total Body Water Fraction = 0.6, Current Serum Sodium = 156 mEq/L), the engine returns 4.8 Liters (Estimated Free Water Deficit). Alongside that headline metric, it reports Estimated Total Body Water: 42 L and Safe Correction Rate Limit: ≤ 10–12 mEq/L per 24h to prevent cerebral edema."
    },
    {
      "question": "Changing Body Weight to 87.5 kg: what happens to Hypernatremia Free Water Deficit Calculator?",
      "answer": "Holding other Hypernatremia Free Water Deficit fields at their baseline values and changing Body Weight from 70 kg to 87.5 kg shifts the primary output from 4.8 Liters to 6 Liters. Testing Body Weight alongside Total Body Water Fraction shows how sensitive estimated free water deficit is across realistic scenarios."
    },
    {
      "question": "Before relying on Hypernatremia Free Water Deficit figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Body Weight (10 to 300) and Current Serum Sodium (140 to 200); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Hypernatremia Free Water Deficit output is informational only and not medical advice. Primary reference: Basal Metabolic Rate — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Basal_metabolic_rate)."
    }
  ],
  "qt-interval-corrected-qtc-calculator": [
    {
      "question": "Calculate QTc Interval (Bazett, Fridericia & Framingham): what formula and default inputs drive the primary output?",
      "answer": "The QTc Interval (Bazett, Fridericia & Framingham) Calculator evaluates Bazett: QT / √RR | Fridericia: QT / ∛RR (RR = 60 / HR). With default inputs (Measured QT Interval = 400 ms, Heart Rate = 75 bpm), the engine returns 447 ms (Bazett) (Normal QTc (<460 ms)). Alongside that headline metric, it reports Fridericia QTc (Preferred @ HR >90): 431 ms and Framingham Linear QTc: 431 ms."
    },
    {
      "question": "Changing Measured QT Interval to 500 ms: what happens to QTc Interval (Bazett, Fridericia & Framingham) Calculator?",
      "answer": "Holding other QTc Interval (Bazett, Fridericia & Framingham) fields at their baseline values and changing Measured QT Interval from 400 ms to 500 ms shifts the primary output from 447 ms (Bazett) to 559 ms (Bazett). Testing Measured QT Interval alongside Heart Rate shows how sensitive normal qtc (<460 ms) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for QTc Interval (Bazett, Fridericia & Framingham)?",
      "answer": "Valid numeric bounds include Measured QT Interval (150 to 900) and Heart Rate (25 to 250); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this QTc Interval (Bazett, Fridericia & Framingham) output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "cha2ds2-vasc-stroke-risk-calculator": [
    {
      "question": "Using CHA₂DS₂-VASc Atrial Fibrillation Stroke Risk defaults, what result does the governing formula produce?",
      "answer": "The CHA₂DS₂-VASc Atrial Fibrillation Stroke Risk Calculator evaluates CHF(+1), HTN(+1), Age ≥75(+2), DM(+1), Stroke/TIA(+2), Vasc(+1), Age 65–74(+1), Sex F(+1). With default inputs (Age Bracket = 1, Sex Category = 0, Hypertension = 1), the engine returns 2 / 9 pts (CHA₂DS₂-VASc Score (Est. Annual Ischemic Stroke Risk ~2.2%)). Alongside that headline metric, it reports ACC/AHA Anticoagulation Guidance Note: Oral anticoagulation generally recommended (clinician review)."
    },
    {
      "question": "Which parameter creates the largest swing in CHA₂DS₂-VASc Atrial Fibrillation Stroke Risk outputs?",
      "answer": "In the CHA₂DS₂-VASc Atrial Fibrillation Stroke Risk Calculator, Age Bracket and Sex Category drive the headline result (2 / 9 pts at baseline). Updating either entry recalculates cha₂ds₂-vasc score (est. annual ischemic stroke risk ~2.2%) via CHF(+1), HTN(+1), Age ≥75(+2), DM(+1), Stroke/TIA(+2), Vasc(+1), Age 65–74(+1), Sex F(+1) while holding the other fields constant."
    },
    {
      "question": "Boundary conditions and authoritative reference for the CHA₂DS₂-VASc Atrial Fibrillation Stroke Risk Calculator?",
      "answer": "All parameters in CHA₂DS₂-VASc Atrial Fibrillation Stroke Risk Calculator are checked for valid finite values before computing cha₂ds₂-vasc score (est. annual ischemic stroke risk ~2.2%). Because anthropometric and clinical formulas reflect population averages, this CHA₂DS₂-VASc Atrial Fibrillation Stroke Risk output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "glasgow-coma-scale-gcs-calculator": [
    {
      "question": "Calculate Glasgow Coma Scale (GCS E/V/M) Neurological: what formula and default inputs drive the primary output?",
      "answer": "The Glasgow Coma Scale (GCS E/V/M) Neurological Calculator evaluates GCS = Eye (1–4) + Verbal (1–5) + Motor (1–6) [Total 3–15]. With default inputs (Eye Opening (E) = 4, Verbal Response (V) = 5, Motor Response (M) = 6), the engine returns 15 GCS (E4V5M6) (Mild Brain Injury / Normal (13–15)). Alongside that headline metric, it reports Component Breakdown: Eye 4/4 · Verbal 5/5 · Motor 6/6."
    },
    {
      "question": "Adjusting Eye Opening (E) and Verbal Response (V) inside Glasgow Coma Scale (GCS E/V/M) Neurological Calculator: what shifts first?",
      "answer": "In the Glasgow Coma Scale (GCS E/V/M) Neurological Calculator, Eye Opening (E) and Verbal Response (V) drive the headline result (15 GCS (E4V5M6) at baseline). Updating either entry recalculates mild brain injury / normal (13–15) via GCS = Eye (1–4) + Verbal (1–5) + Motor (1–6) [Total 3–15] while holding the other fields constant."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Glasgow Coma Scale (GCS E/V/M) Neurological?",
      "answer": "All parameters in Glasgow Coma Scale (GCS E/V/M) Neurological Calculator are checked for valid finite values before computing mild brain injury / normal (13–15). Because anthropometric and clinical formulas reflect population averages, this Glasgow Coma Scale (GCS E/V/M) Neurological output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "pack-years-smoking-exposure-calculator": [
    {
      "question": "Explain the Smoking Pack-Years & USPSTF Screening Eligibility equation and its worked default output.",
      "answer": "The Smoking Pack-Years & USPSTF Screening Eligibility Calculator evaluates Pack-Years = (Cigarettes/Day ÷ 20) × Years Smoked. With default inputs (Average Cigarettes Smoked Per Day = 20, Total Years Smoked = 22 years, Current Age (for USPSTF 50–80 check) = 55 yrs), the engine returns 22 pack-years (Cumulative Smoking Exposure). Alongside that headline metric, it reports Packs Per Day Equivalent: 1 and USPSTF Annual LDCT Lung Screening Criterion: Meets ≥20 Pack-Year & Age 50–80 Criterion."
    },
    {
      "question": "Compare Smoking Pack-Years & USPSTF Screening Eligibility output at 20 versus 25 for Average Cigarettes Smoked Per Day.",
      "answer": "Holding other Smoking Pack-Years & USPSTF Screening Eligibility fields at their baseline values and changing Average Cigarettes Smoked Per Day from 20 to 25 shifts the primary output from 22 pack-years to 27.5 pack-years. Testing Average Cigarettes Smoked Per Day alongside Total Years Smoked shows how sensitive cumulative smoking exposure is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Smoking Pack-Years & USPSTF Screening Eligibility Calculator?",
      "answer": "Valid numeric bounds include Average Cigarettes Smoked Per Day (1 to 100) and Total Years Smoked (0.5 to 90); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Smoking Pack-Years & USPSTF Screening Eligibility output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "body-surface-area-bsa-mosteller-calculator": [
    {
      "question": "What value does Body Surface Area (Mosteller, Du Bois & Haycock BSA) Calculator return for the baseline scenario?",
      "answer": "The Body Surface Area (Mosteller, Du Bois & Haycock BSA) Calculator evaluates Mosteller BSA (m²) = √((Height cm × Weight kg) / 3600). With default inputs (Body Weight = 72 kg, Height = 175 cm), the engine returns 1.871 m² (Mosteller) (Body Surface Area (BSA)). Alongside that headline metric, it reports Du Bois Formula: 1.87 m² and Haycock Formula (Pediatric/Oncology): 1.875 m²."
    },
    {
      "question": "If Body Weight changes from 72 kg to 90 kg, how does Body Surface Area (Mosteller, Du Bois & Haycock BSA) shift?",
      "answer": "Holding other Body Surface Area (Mosteller, Du Bois & Haycock BSA) fields at their baseline values and changing Body Weight from 72 kg to 90 kg shifts the primary output from 1.871 m² (Mosteller) to 2.092 m² (Mosteller). Testing Body Weight alongside Height shows how sensitive body surface area (bsa) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Body Surface Area (Mosteller, Du Bois & Haycock BSA) Calculator?",
      "answer": "Valid numeric bounds include Body Weight (2 to 350) and Height (40 to 260); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Body Surface Area (Mosteller, Du Bois & Haycock BSA) output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "wilks-dots-powerlifting-score-calculator": [
    {
      "question": "What value does Powerlifting DOTS Relative Strength Score Calculator return for the baseline scenario?",
      "answer": "The Powerlifting DOTS Relative Strength Score Calculator evaluates DOTS = Total kg × (500 / Polynomial(Bodyweight kg)). With default inputs (Division = male, Lifter Bodyweight (40–210 kg) = 83 kg, 3-Lift Total (Squat + Bench + Deadlift) = 620 kg), the engine returns 418.55 DOTS pts (Men’s DOTS Relative Strength Score). Alongside that headline metric, it reports Bodyweight Ratio (Total ÷ BW): 7.47× BW and Classification Benchmark: Competitive Class 1."
    },
    {
      "question": "Sensitivity check for Powerlifting DOTS Relative Strength Score: moving Lifter Bodyweight (40–210 kg) from 83 kg to 103.75 kg.",
      "answer": "Holding other Powerlifting DOTS Relative Strength Score fields at their baseline values and changing Lifter Bodyweight (40–210 kg) from 83 kg to 103.75 kg shifts the primary output from 418.55 DOTS pts to 375.74 DOTS pts. Testing Lifter Bodyweight (40–210 kg) alongside Division shows how sensitive men’s dots relative strength score is across realistic scenarios."
    },
    {
      "question": "Where do the Powerlifting DOTS Relative Strength Score conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Lifter Bodyweight (40–210 kg) (40 to 210) and 3-Lift Total (Squat + Bench + Deadlift) (20 to 1500); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Powerlifting DOTS Relative Strength Score output is informational only and not medical advice. Primary reference: One-Repetition Maximum — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/One-repetition_maximum)."
    }
  ],
  "cycling-ftp-watts-per-kg-zones-calculator": [
    {
      "question": "Explain the Cycling FTP (Watts/kg) & 7 Coggan Training Zones equation and its worked default output.",
      "answer": "The Cycling FTP (Watts/kg) & 7 Coggan Training Zones Calculator evaluates FTP ≈ 0.95 × 20-Min Max Power | W/kg = FTP / Weight kg. With default inputs (20-Minute Max Test Avg Power = 280 W, Rider Weight = 72 kg), the engine returns 266 Watts FTP (Power-to-Weight: 3.69 W/kg). Alongside that headline metric, it reports Zone 2 Endurance (56–75% FTP): 149–200 W and Zone 4 Threshold (91–105% FTP): 242–279 W."
    },
    {
      "question": "If 20-Minute Max Test Avg Power changes from 280 W to 350 W, how does Cycling FTP (Watts/kg) & 7 Coggan Training Zones shift?",
      "answer": "Holding other Cycling FTP (Watts/kg) & 7 Coggan Training Zones fields at their baseline values and changing 20-Minute Max Test Avg Power from 280 W to 350 W shifts the primary output from 266 Watts FTP to 333 Watts FTP. Testing 20-Minute Max Test Avg Power alongside Rider Weight shows how sensitive power-to-weight: 3.69 w/kg is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Cycling FTP (Watts/kg) & 7 Coggan Training Zones Calculator?",
      "answer": "Valid numeric bounds include 20-Minute Max Test Avg Power (50 to 700) and Rider Weight (35 to 200); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Cycling FTP (Watts/kg) & 7 Coggan Training Zones output is informational only and not medical advice. Primary reference: VO2 Max — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/VO2_max)."
    }
  ],
  "swimming-css-critical-swim-speed-calculator": [
    {
      "question": "Using Critical Swim Speed (CSS 400m / 200m) Threshold Pace defaults, what result does the governing formula produce?",
      "answer": "The Critical Swim Speed (CSS 400m / 200m) Threshold Pace Calculator evaluates CSS Pace (s / 100m) = (T_400m − T_200m) / 2. With default inputs (400m Time Trial Total Seconds (e.g., 6m00s = 360) = 360 sec, 200m Time Trial Total Seconds (e.g., 2m50s = 170) = 170 sec), the engine returns 1:35 / 100m (Critical Swim Speed (Threshold Pace)). Alongside that headline metric, it reports Est. 1,500m Threshold Swim Time: 23m 45s and Aerobic Speed (m/s): 1.05 m/s."
    },
    {
      "question": "Sensitivity check for Critical Swim Speed (CSS 400m / 200m) Threshold Pace: moving 400m Time Trial Total Seconds (e.g., 6m00s = 360) from 360 sec to 450 sec.",
      "answer": "Holding other Critical Swim Speed (CSS 400m / 200m) Threshold Pace fields at their baseline values and changing 400m Time Trial Total Seconds (e.g., 6m00s = 360) from 360 sec to 450 sec shifts the primary output from 1:35 / 100m to 2:20 / 100m. Testing 400m Time Trial Total Seconds (e.g., 6m00s = 360) alongside 200m Time Trial Total Seconds (e.g., 2m50s = 170) shows how sensitive critical swim speed (threshold pace) is across realistic scenarios."
    },
    {
      "question": "Before relying on Critical Swim Speed (CSS 400m / 200m) Threshold Pace figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include 400m Time Trial Total Seconds (e.g., 6m00s = 360) (180 to 1200) and 200m Time Trial Total Seconds (e.g., 2m50s = 170) (80 to 600); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Critical Swim Speed (CSS 400m / 200m) Threshold Pace output is informational only and not medical advice. Primary reference: VO2 Max — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/VO2_max)."
    }
  ],
  "marathon-half-split-pace-calculator": [
    {
      "question": "Inside the Marathon & Half-Marathon Negative Split Pace Calculator, how is Even Goal Pace (8:01 / mi) evaluated from baseline values?",
      "answer": "The Marathon & Half-Marathon Negative Split Pace Calculator evaluates Target Pace = Finish Seconds / Distance + Negative Split Delta. With default inputs (Race Distance = 42.195, Goal Finish Time (Minutes, e.g., 210 = 3h30m) = 210 min, 2nd-Half Speedup (Negative Split %) = 2 %), the engine returns 4:59 min / km (Even Goal Pace (8:01 / mi)). Alongside that headline metric, it reports 1st Half Conservative Split: 5:02 / km and 2nd Half Negative Split: 4:56 / km."
    },
    {
      "question": "Compare Marathon & Half-Marathon Negative Split Pace output at 210 min versus 262.5 min for Goal Finish Time (Minutes, e.g., 210 = 3h30m).",
      "answer": "Holding other Marathon & Half-Marathon Negative Split Pace fields at their baseline values and changing Goal Finish Time (Minutes, e.g., 210 = 3h30m) from 210 min to 262.5 min shifts the primary output from 4:59 min / km to 6:13 min / km. Testing Goal Finish Time (Minutes, e.g., 210 = 3h30m) alongside Race Distance shows how sensitive even goal pace (8:01 / mi) is across realistic scenarios."
    },
    {
      "question": "Before relying on Marathon & Half-Marathon Negative Split Pace figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Goal Finish Time (Minutes, e.g., 210 = 3h30m) (25 to 600) and 2nd-Half Speedup (Negative Split %) (0 to 10); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Marathon & Half-Marathon Negative Split Pace output is informational only and not medical advice. Primary reference: VO2 Max — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/VO2_max)."
    }
  ],
  "karvonen-heart-rate-reserve-calculator": [
    {
      "question": "What value does Karvonen Heart Rate Reserve (HRR) Target Zone Calculator return for the baseline scenario?",
      "answer": "The Karvonen Heart Rate Reserve (HRR) Target Zone Calculator evaluates Target HR = ((HR_max − HR_rest) × Intensity%) + HR_rest. With default inputs (Age (used if HRmax blank/0) = 35 yrs, Resting Heart Rate (HR_rest) = 58 bpm, Target Exercise Intensity % = 75 %), the engine returns 152 bpm (Karvonen Target Heart Rate (@ 75% HRR)). Alongside that headline metric, it reports Tanaka Estimated HR_max: 184 bpm and Heart Rate Reserve (HRR): 126 bpm."
    },
    {
      "question": "Sensitivity check for Karvonen Heart Rate Reserve (HRR) Target Zone: moving Age (used if HRmax blank/0) from 35 yrs to 43.75 yrs.",
      "answer": "Holding other Karvonen Heart Rate Reserve (HRR) Target Zone fields at their baseline values and changing Age (used if HRmax blank/0) from 35 yrs to 43.75 yrs shifts the primary output from 152 bpm to 148 bpm. Testing Age (used if HRmax blank/0) alongside Resting Heart Rate (HR_rest) shows how sensitive karvonen target heart rate (@ 75% hrr) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Karvonen Heart Rate Reserve (HRR) Target Zone Calculator?",
      "answer": "Valid numeric bounds include Age (used if HRmax blank/0) (12 to 100) and Resting Heart Rate (HR_rest) (30 to 120); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Karvonen Heart Rate Reserve (HRR) Target Zone output is informational only and not medical advice. Primary reference: Heart Rate & Training Zones — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Heart_rate)."
    }
  ],
  "step-count-calories-distance-calculator": [
    {
      "question": "What value does Daily Steps to Distance & Calories Burned Calculator return for the baseline scenario?",
      "answer": "The Daily Steps to Distance & Calories Burned Calculator evaluates Stride ≈ Height × 0.414 | Kcal ≈ 0.04 × Weight_kg/70 × Steps. With default inputs (Daily Step Count = 10000, Height = 175 cm, Weight = 75 kg), the engine returns 7.25 km (Distance Walked (4.5 miles)). Alongside that headline metric, it reports Est. Walking Active Calories: 353 kcal and Estimated Stride Length: 72.5 cm."
    },
    {
      "question": "Changing Daily Step Count to 12500: what happens to Daily Steps to Distance & Calories Burned Calculator?",
      "answer": "Holding other Daily Steps to Distance & Calories Burned fields at their baseline values and changing Daily Step Count from 10000 to 12500 shifts the primary output from 7.25 km to 9.06 km. Testing Daily Step Count alongside Height shows how sensitive distance walked (4.5 miles) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Daily Steps to Distance & Calories Burned Calculator?",
      "answer": "Valid numeric bounds include Daily Step Count (100 to 150000) and Height (100 to 240); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Daily Steps to Distance & Calories Burned output is informational only and not medical advice. Primary reference: Basal Metabolic Rate — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Basal_metabolic_rate)."
    }
  ],
  "met-activity-calorie-burn-calculator": [
    {
      "question": "Calculate Exercise Calorie Burn by Compendium MET Value: what formula and default inputs drive the primary output?",
      "answer": "The Exercise Calorie Burn by Compendium MET Value Calculator evaluates Calories = (MET × 3.5 × Weight_kg / 200) × Minutes. With default inputs (Activity MET Intensity = 8.0, Body Weight = 75 kg, Duration = 45 min), the engine returns 473 kcal (Gross Calories Burned (45 min)). Alongside that headline metric, it reports Burn Rate: 10.5 kcal/min."
    },
    {
      "question": "Compare Exercise Calorie Burn by Compendium MET Value output at 75 kg versus 93.75 kg for Body Weight.",
      "answer": "Holding other Exercise Calorie Burn by Compendium MET Value fields at their baseline values and changing Body Weight from 75 kg to 93.75 kg shifts the primary output from 473 kcal to 591 kcal. Testing Body Weight alongside Activity MET Intensity shows how sensitive gross calories burned (45 min) is across realistic scenarios."
    },
    {
      "question": "Where do the Exercise Calorie Burn by Compendium MET Value conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Body Weight (25 to 300) and Duration (1 to 720); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Exercise Calorie Burn by Compendium MET Value output is informational only and not medical advice. Primary reference: Basal Metabolic Rate — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Basal_metabolic_rate)."
    }
  ],
  "caffeine-half-life-clearance-calculator": [
    {
      "question": "What value does Caffeine Half-Life (5h) & Bedtime Clearance Calculator return for the baseline scenario?",
      "answer": "The Caffeine Half-Life (5h) & Bedtime Clearance Calculator evaluates C(t) = Dose × (0.5)^(t / t_half). With default inputs (Caffeine Consumed (1 shot espresso ≈ 63 mg; coffee ≈ 95 mg) = 200 mg, Hours Between Intake and Bedtime = 8 hrs, Individual Half-Life (Avg Adult = 5.0h) = 5 hrs), the engine returns 66 mg active (Caffeine Remaining After 8 Hours). Alongside that headline metric, it reports Hours Until < 25 mg Threshold: 15 hrs and % Cleared: 67%."
    },
    {
      "question": "If Caffeine Consumed (1 shot espresso ≈ 63 mg; coffee ≈ 95 mg) changes from 200 mg to 250 mg, how does Caffeine Half-Life (5h) & Bedtime Clearance shift?",
      "answer": "Holding other Caffeine Half-Life (5h) & Bedtime Clearance fields at their baseline values and changing Caffeine Consumed (1 shot espresso ≈ 63 mg; coffee ≈ 95 mg) from 200 mg to 250 mg shifts the primary output from 66 mg active to 82.5 mg active. Testing Caffeine Consumed (1 shot espresso ≈ 63 mg; coffee ≈ 95 mg) alongside Hours Between Intake and Bedtime shows how sensitive caffeine remaining after 8 hours is across realistic scenarios."
    },
    {
      "question": "Where do the Caffeine Half-Life (5h) & Bedtime Clearance conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Caffeine Consumed (1 shot espresso ≈ 63 mg; coffee ≈ 95 mg) (5 to 1500) and Hours Between Intake and Bedtime (0 to 48); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Caffeine Half-Life (5h) & Bedtime Clearance output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "creatine-loading-maintenance-dosage-calculator": [
    {
      "question": "Under default settings, what Daily Saturation Maintenance Dose does Creatine Monohydrate Loading & Maintenance Dose yield?",
      "answer": "The Creatine Monohydrate Loading & Maintenance Dose Calculator evaluates Loading (5–7d) = 0.3 g/kg/day | Maintenance = 0.03–0.05 g/kg/day. With default inputs (Body Weight = 80 kg), the engine returns 5 g / day (Daily Saturation Maintenance Dose). Alongside that headline metric, it reports Optional 5–7 Day Loading Protocol: 24 g/day (split 4 doses) and Minimum Clinical Maintenance: 3 g/day."
    },
    {
      "question": "If Body Weight changes from 80 kg to 120 kg, how does Creatine Monohydrate Loading & Maintenance Dose shift?",
      "answer": "Holding other Creatine Monohydrate Loading & Maintenance Dose fields at their baseline values and changing Body Weight from 80 kg to 120 kg shifts the primary output from 5 g / day to 6 g / day. Testing Body Weight alongside the remaining inputs shows how sensitive daily saturation maintenance dose is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Creatine Monohydrate Loading & Maintenance Dose?",
      "answer": "Valid numeric bounds include Body Weight (35 to 250); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Creatine Monohydrate Loading & Maintenance Dose output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "caffeine-ergogenic-sport-dose-calculator": [
    {
      "question": "Calculate ISSN Athletic Caffeine Performance Dose (3–6 mg/kg): what formula and default inputs drive the primary output?",
      "answer": "The ISSN Athletic Caffeine Performance Dose (3–6 mg/kg) Calculator evaluates Ergogenic Window = 3 to 6 mg/kg taken 45–60 Min Pre-Event (400 mg adult daily cap). With default inputs (Athlete Weight = 70 kg, Target Dose (3–6 mg/kg) = 3 mg/kg), the engine returns 210 mg caffeine (Pre-Exercise Performance Dose). Alongside that headline metric, it reports ISSN Optimal Band (3–6 mg/kg): 210–420 mg and Equivalent Espresso Shots (~63mg): 3.3."
    },
    {
      "question": "Sensitivity check for ISSN Athletic Caffeine Performance Dose (3–6 mg/kg): moving Athlete Weight from 70 kg to 87.5 kg.",
      "answer": "Holding other ISSN Athletic Caffeine Performance Dose (3–6 mg/kg) fields at their baseline values and changing Athlete Weight from 70 kg to 87.5 kg shifts the primary output from 210 mg caffeine to 263 mg caffeine. Testing Athlete Weight alongside Target Dose (3–6 mg/kg) shows how sensitive pre-exercise performance dose is across realistic scenarios."
    },
    {
      "question": "Where do the ISSN Athletic Caffeine Performance Dose (3–6 mg/kg) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Athlete Weight (30 to 200) and Target Dose (3–6 mg/kg) (1 to 9); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this ISSN Athletic Caffeine Performance Dose (3–6 mg/kg) output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "pregnancy-weight-gain-iom-calculator": [
    {
      "question": "Using IOM/NAM Pregnancy Weight Gain Guidelines defaults, what result does the governing formula produce?",
      "answer": "The IOM/NAM Pregnancy Weight Gain Guidelines Calculator evaluates 2009/2026 IOM Pre-Pregnancy BMI Stratified Target Bands. With default inputs (Pre-Pregnancy BMI (kg/m²) = 22.5 kg/m², Current Gestational Week (1–42) = 24 weeks), the engine returns 11.5–16 kg (25–35 lb) (Full-Term Target Gain · Normal Weight (18.5–24.9)). Alongside that headline metric, it reports Expected Gain by Week 24: 4.4–7.5 kg and 2nd/3rd Trimester Weekly Rate: 0.35–0.5 kg/wk."
    },
    {
      "question": "Compare IOM/NAM Pregnancy Weight Gain Guidelines output at 22.5 kg/m² versus 28.13 kg/m² for Pre-Pregnancy BMI (kg/m²).",
      "answer": "Holding other IOM/NAM Pregnancy Weight Gain Guidelines fields at their baseline values and changing Pre-Pregnancy BMI (kg/m²) from 22.5 kg/m² to 28.13 kg/m² shifts the primary output from 11.5–16 kg (25–35 lb) to 7–11.5 kg (15–25 lb). Testing Pre-Pregnancy BMI (kg/m²) alongside Current Gestational Week (1–42) shows how sensitive full-term target gain · normal weight (18.5–24.9) is across realistic scenarios."
    },
    {
      "question": "Before relying on IOM/NAM Pregnancy Weight Gain Guidelines figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Pre-Pregnancy BMI (kg/m²) (12 to 60) and Current Gestational Week (1–42) (1 to 42); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this IOM/NAM Pregnancy Weight Gain Guidelines output is informational only and not medical advice. Primary reference: Gestational Age & Naegele Rule — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Gestational_age)."
    }
  ],
  "ivf-fet-due-date-gestational-age-calculator": [
    {
      "question": "Explain the IVF & FET Embryo Transfer Due Date equation and its worked default output.",
      "answer": "The IVF & FET Embryo Transfer Due Date Calculator evaluates EDD = Transfer Date + (266 days − Embryo Age Days). With default inputs (Embryo Transfer Date = 2026-06-01, Embryo Stage at Transfer = 5), the engine returns 2027-02-17 Estimated Due Date (IVF Day-5 Transfer EDD). Alongside that headline metric, it reports Equivalent LMP Date (280d rule): 2026-05-13 and 12-Week Nuchal Scan Milestone: 2026-08-05."
    },
    {
      "question": "Sensitivity in IVF & FET Embryo Transfer Due Date: how strongly do Embryo Transfer Date and Embryo Stage at Transfer affect results?",
      "answer": "In the IVF & FET Embryo Transfer Due Date Calculator, Embryo Transfer Date and Embryo Stage at Transfer drive the headline result (2027-02-17 Estimated Due Date at baseline). Updating either entry recalculates ivf day-5 transfer edd via EDD = Transfer Date + (266 days − Embryo Age Days) while holding the other fields constant."
    },
    {
      "question": "Valid input ranges, edge cases, and references for IVF & FET Embryo Transfer Due Date?",
      "answer": "All parameters in IVF & FET Embryo Transfer Due Date Calculator are checked for valid finite values before computing ivf day-5 transfer edd. Because anthropometric and clinical formulas reflect population averages, this IVF & FET Embryo Transfer Due Date output is informational only and not medical advice. Primary reference: Gestational Age & Naegele Rule — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Gestational_age)."
    }
  ],
  "baby-growth-ponderal-index-calculator": [
    {
      "question": "Explain the Newborn Ponderal Index & Proportionality equation and its worked default output.",
      "answer": "The Newborn Ponderal Index & Proportionality Calculator evaluates PI (g/cm³×100) = (Birth Weight g × 100) / Length_cm³. With default inputs (Infant Birth Weight = 3400 g, Crown-Heel Length = 50 cm), the engine returns 2.72 g/cm³ × 100 (Proportionate Term Newborn (2.25–3.0)). Alongside that headline metric, it reports Weight in Pounds / Ounces: 7 lb 7.9 oz."
    },
    {
      "question": "If Infant Birth Weight changes from 3400 g to 4250 g, how does Newborn Ponderal Index & Proportionality shift?",
      "answer": "Holding other Newborn Ponderal Index & Proportionality fields at their baseline values and changing Infant Birth Weight from 3400 g to 4250 g shifts the primary output from 2.72 g/cm³ × 100 to 3.4 g/cm³ × 100. Testing Infant Birth Weight alongside Crown-Heel Length shows how sensitive proportionate term newborn (2.25–3.0) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Newborn Ponderal Index & Proportionality Calculator?",
      "answer": "Valid numeric bounds include Infant Birth Weight (400 to 8000) and Crown-Heel Length (25 to 75); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Newborn Ponderal Index & Proportionality output is informational only and not medical advice. Primary reference: Adult & Child BMI — CDC (Centers for Disease Control and Prevention, https://www.cdc.gov/bmi/index.html)."
    }
  ],
  "calorie-zig-zag-refeed-planner-calculator": [
    {
      "question": "Calculate Weekly Calorie Cycling (Training & Rest Day Zig-Zag): what formula and default inputs drive the primary output?",
      "answer": "The Weekly Calorie Cycling (Training & Rest Day Zig-Zag) Calculator evaluates Weekly Budget = Target Daily × 7 = (High Days × H) + (Low Days × L). With default inputs (Target Average Daily Calories = 2200 kcal, High-Calorie Training / Refeed Days / Wk = 2, High Day Calorie Boost vs Avg = 20 %), the engine returns 2024 kcal (Low Day) (5 Low Days & 2 High Days (2640 kcal)). Alongside that headline metric, it reports Total Weekly Calorie Budget: 15,400 kcal/wk and High Refeed Day Calories: 2640 kcal/day."
    },
    {
      "question": "Changing Target Average Daily Calories to 2750 kcal: what happens to Weekly Calorie Cycling (Training & Rest Day Zig-Zag) Calculator?",
      "answer": "Holding other Weekly Calorie Cycling (Training & Rest Day Zig-Zag) fields at their baseline values and changing Target Average Daily Calories from 2200 kcal to 2750 kcal shifts the primary output from 2024 kcal (Low Day) to 2530 kcal (Low Day). Testing Target Average Daily Calories alongside High-Calorie Training / Refeed Days / Wk shows how sensitive 5 low days & 2 high days (2640 kcal) is across realistic scenarios."
    },
    {
      "question": "Before relying on Weekly Calorie Cycling (Training & Rest Day Zig-Zag) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Target Average Daily Calories (800 to 8000) and High-Calorie Training / Refeed Days / Wk (1 to 6); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Weekly Calorie Cycling (Training & Rest Day Zig-Zag) output is informational only and not medical advice. Primary reference: Basal Metabolic Rate — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Basal_metabolic_rate)."
    }
  ],
  "intermittent-fasting-eating-window-calculator": [
    {
      "question": "Under default settings, what Last Bite / Fast Begins At does Intermittent Fasting (16:8, 18:6, 20:4) Eating Window yield?",
      "answer": "The Intermittent Fasting (16:8, 18:6, 20:4) Eating Window Calculator evaluates Eating Close = First Meal + (24 − Fast Hours). With default inputs (Fasting Protocol = 16, First Meal Time (HH:MM) = 12:00), the engine returns 20:00 8h eating window (Last Bite / Fast Begins At). Alongside that headline metric, it reports Active Fasting Duration: 16 hours daily."
    },
    {
      "question": "Adjusting Fasting Protocol and First Meal Time (HH:MM) inside Intermittent Fasting (16:8, 18:6, 20:4) Eating Window Calculator: what shifts first?",
      "answer": "In the Intermittent Fasting (16:8, 18:6, 20:4) Eating Window Calculator, Fasting Protocol and First Meal Time (HH:MM) drive the headline result (20:00 8h eating window at baseline). Updating either entry recalculates last bite / fast begins at via Eating Close = First Meal + (24 − Fast Hours) while holding the other fields constant."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Intermittent Fasting (16:8, 18:6, 20:4) Eating Window?",
      "answer": "All parameters in Intermittent Fasting (16:8, 18:6, 20:4) Eating Window Calculator are checked for valid finite values before computing last bite / fast begins at. Because anthropometric and clinical formulas reflect population averages, this Intermittent Fasting (16:8, 18:6, 20:4) Eating Window output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "ffmi-fat-free-mass-index-calculator": [
    {
      "question": "Inside the Normalized Fat-Free Mass Index (FFMI) Muscle Potential Calculator, how is Fit / Athletic evaluated from baseline values?",
      "answer": "The Normalized Fat-Free Mass Index (FFMI) Muscle Potential Calculator evaluates FFMI = LBM_kg / H_m² | Norm FFMI = FFMI + 6.1 × (1.80 − H_m). With default inputs (Body Weight = 80 kg, Height = 180 cm, Body Fat % = 12 %), the engine returns 21.73 kg/m² norm FFMI (Fit / Athletic). Alongside that headline metric, it reports Unadjusted FFMI: 21.73 kg/m² and Fat-Free Mass (LBM): 70.4 kg."
    },
    {
      "question": "Compare Normalized Fat-Free Mass Index (FFMI) Muscle Potential output at 80 kg versus 100 kg for Body Weight.",
      "answer": "Holding other Normalized Fat-Free Mass Index (FFMI) Muscle Potential fields at their baseline values and changing Body Weight from 80 kg to 100 kg shifts the primary output from 21.73 kg/m² norm FFMI to 27.16 kg/m² norm FFMI. Testing Body Weight alongside Height shows how sensitive fit / athletic is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Normalized Fat-Free Mass Index (FFMI) Muscle Potential Calculator?",
      "answer": "Valid numeric bounds include Body Weight (30 to 250) and Height (120 to 240); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Normalized Fat-Free Mass Index (FFMI) Muscle Potential output is informational only and not medical advice. Primary reference: Body Fat Percentage — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Body_fat_percentage)."
    }
  ],
  "sodium-potassium-electrolyte-sweat-calculator": [
    {
      "question": "Explain the Endurance Sweat Rate & Hourly Sodium/Fluid equation and its worked default output.",
      "answer": "The Endurance Sweat Rate & Hourly Sodium/Fluid Calculator evaluates Sweat Rate (L/hr) = [(PreWt − PostWt) + Fluid_L − Urine_L] / Hours. With default inputs (Pre-Workout Nude Weight = 72 kg, Post-Workout Nude Weight = 71 kg, Fluids Drunk During Exercise = 0.5 L), the engine returns 1 L / hr (Hourly Sweat Rate). Alongside that headline metric, it reports Hourly Sweat Sodium Loss: 900 mg Na⁺/hr and Body Mass Dehydration %: 1.39%."
    },
    {
      "question": "Sensitivity check for Endurance Sweat Rate & Hourly Sodium/Fluid: moving Pre-Workout Nude Weight from 72 kg to 90 kg.",
      "answer": "Holding other Endurance Sweat Rate & Hourly Sodium/Fluid fields at their baseline values and changing Pre-Workout Nude Weight from 72 kg to 90 kg shifts the primary output from 1 L / hr to 13 L / hr. Testing Pre-Workout Nude Weight alongside Post-Workout Nude Weight shows how sensitive hourly sweat rate is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Endurance Sweat Rate & Hourly Sodium/Fluid Calculator?",
      "answer": "Valid numeric bounds include Pre-Workout Nude Weight (30 to 200) and Post-Workout Nude Weight (30 to 200); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Endurance Sweat Rate & Hourly Sodium/Fluid output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "blood-volume-nadler-ebv-calculator": [
    {
      "question": "Under default settings, what Nadler Estimated Total Blood Volume does Nadler Total Blood Volume (EBV) & Allowable Blood Loss yield?",
      "answer": "The Nadler Total Blood Volume (EBV) & Allowable Blood Loss Calculator evaluates Male EBV = 0.3669·H³ + 0.03219·W + 0.6041 | Female = 0.3561·H³ + 0.03308·W + 0.1833. With default inputs (Biological Sex = male, Height = 175 cm, Weight = 75 kg), the engine returns 4.98 Liters (Nadler Estimated Total Blood Volume). Alongside that headline metric, it reports Max Allowable Surgical Blood Loss (ABL): 1662 mL."
    },
    {
      "question": "Changing Height to 218.75 cm: what happens to Nadler Total Blood Volume (EBV) & Allowable Blood Loss Calculator?",
      "answer": "Holding other Nadler Total Blood Volume (EBV) & Allowable Blood Loss fields at their baseline values and changing Height from 175 cm to 218.75 cm shifts the primary output from 4.98 Liters to 6.86 Liters. Testing Height alongside Biological Sex shows how sensitive nadler estimated total blood volume is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Nadler Total Blood Volume (EBV) & Allowable Blood Loss Calculator?",
      "answer": "Valid numeric bounds include Height (100 to 240) and Weight (25 to 250); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Nadler Total Blood Volume (EBV) & Allowable Blood Loss output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "reticulocyte-production-index-rpi-calculator": [
    {
      "question": "What value does Reticulocyte Production Index (RPI) Anemia Calculator return for the baseline scenario?",
      "answer": "The Reticulocyte Production Index (RPI) Anemia Calculator evaluates RPI = (Retic% × (Patient Hct / 45)) / Maturation Factor. With default inputs (Measured Reticulocyte % = 4.5 %, Patient Hematocrit % = 25 %), the engine returns 1.25 RPI (Inadequate / Hypoproliferative Response (< 2.0)). Alongside that headline metric, it reports Corrected Reticulocyte Count: 2.5% and Marrow Shift Maturation Factor: 2 days."
    },
    {
      "question": "Compare Reticulocyte Production Index (RPI) Anemia output at 4.5 % versus 5.63 % for Measured Reticulocyte %.",
      "answer": "Holding other Reticulocyte Production Index (RPI) Anemia fields at their baseline values and changing Measured Reticulocyte % from 4.5 % to 5.63 % shifts the primary output from 1.25 RPI to 1.56 RPI. Testing Measured Reticulocyte % alongside Patient Hematocrit % shows how sensitive inadequate / hypoproliferative response (< 2.0) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Reticulocyte Production Index (RPI) Anemia Calculator?",
      "answer": "Valid numeric bounds include Measured Reticulocyte % (0.1 to 40) and Patient Hematocrit % (10 to 60); out-of-range or non-finite entries are rejected before evaluation. Because anthropometric and clinical formulas reflect population averages, this Reticulocyte Production Index (RPI) Anemia output is informational only and not medical advice. Primary reference: BMI & Healthy Weight Reference — NHLBI / NIH (National Heart, Lung, and Blood Institute, https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm)."
    }
  ],
  "newtons-second-law-force-calculator": [
    {
      "question": "Calculate Newton’s Second Law (F = ma) Force & Weight: what formula and default inputs drive the primary output?",
      "answer": "The Newton’s Second Law (F = ma) Force & Weight Calculator evaluates F = m × a | Weight = m × 9.80665 m/s². With default inputs (Object Mass (m) = 25 kg, Net Acceleration (a) = 4.5 m/s²), the engine returns 112.5 Newtons (N) (Net Applied Force). Alongside that headline metric, it reports Pound-Force Equivalent: 25.291 lbf and Earth Surface Gravitational Weight: 245.17 N."
    },
    {
      "question": "Changing Object Mass (m) to 31.25 kg: what happens to Newton’s Second Law (F = ma) Force & Weight Calculator?",
      "answer": "Holding other Newton’s Second Law (F = ma) Force & Weight fields at their baseline values and changing Object Mass (m) from 25 kg to 31.25 kg shifts the primary output from 112.5 Newtons (N) to 140.625 Newtons (N). Testing Object Mass (m) alongside Net Acceleration (a) shows how sensitive net applied force is across realistic scenarios."
    },
    {
      "question": "Before relying on Newton’s Second Law (F = ma) Force & Weight figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Object Mass (m) (0.0001 to 1B+) and Net Acceleration (a) (-1000000000 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Newton’s Second Law (F = ma) Force & Weight figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "projectile-motion-trajectory-calculator": [
    {
      "question": "Calculate 2D Projectile Motion Range, Height & Time of Flight: what formula and default inputs drive the primary output?",
      "answer": "The 2D Projectile Motion Range, Height & Time of Flight Calculator evaluates H_max = h₀ + (v₀sinθ)²/(2g) | t = [v₀sinθ + √((v₀sinθ)² + 2gh₀)] / g. With default inputs (Initial Launch Speed (v₀) = 30 m/s, Launch Angle (θ) = 45 °, Initial Launch Height (h₀) = 1.5 m), the engine returns 93.25 meters (Horizontal Projectile Range). Alongside that headline metric, it reports Maximum Trajectory Height: 24.44 m and Total Time of Flight: 4.396 s."
    },
    {
      "question": "Sensitivity check for 2D Projectile Motion Range, Height & Time of Flight: moving Initial Launch Speed (v₀) from 30 m/s to 37.5 m/s.",
      "answer": "Holding other 2D Projectile Motion Range, Height & Time of Flight fields at their baseline values and changing Initial Launch Speed (v₀) from 30 m/s to 37.5 m/s shifts the primary output from 93.25 meters to 144.88 meters. Testing Initial Launch Speed (v₀) alongside Launch Angle (θ) shows how sensitive horizontal projectile range is across realistic scenarios."
    },
    {
      "question": "Where do the 2D Projectile Motion Range, Height & Time of Flight conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Initial Launch Speed (v₀) (0.01 to 1000000) and Launch Angle (θ) (0 to 90); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying 2D Projectile Motion Range, Height & Time of Flight figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "gravitational-force-orbital-velocity-calculator": [
    {
      "question": "What value does Newton’s Gravitation, Orbital & Escape Velocity Calculator return for the baseline scenario?",
      "answer": "The Newton’s Gravitation, Orbital & Escape Velocity Calculator evaluates F = G·M·m / r² | v_orb = √(GM / r) | v_esc = √(2GM / r). With default inputs (Central Body Mass (Earth = 5.9722e24 kg) = 5.9722e+24 kg, Orbital Radius from Center (Earth Surface+400km = 6,771) = 6771 km, Orbiting Object Mass (m) = 500 kg), the engine returns 7.673 km/s (Circular Orbital Velocity). Alongside that headline metric, it reports Local Escape Velocity: 10.851 km/s and Orbital Period: 92.4 min."
    },
    {
      "question": "Changing Central Body Mass (Earth = 5.9722e24 kg) to 7.46525e+24 kg: what happens to Newton’s Gravitation, Orbital & Escape Velocity Calculator?",
      "answer": "Holding other Newton’s Gravitation, Orbital & Escape Velocity fields at their baseline values and changing Central Body Mass (Earth = 5.9722e24 kg) from 5.9722e+24 kg to 7.46525e+24 kg shifts the primary output from 7.673 km/s to 8.578 km/s. Testing Central Body Mass (Earth = 5.9722e24 kg) alongside Orbital Radius from Center (Earth Surface+400km = 6,771) shows how sensitive circular orbital velocity is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Newton’s Gravitation, Orbital & Escape Velocity Calculator?",
      "answer": "Valid numeric bounds include Central Body Mass (Earth = 5.9722e24 kg) (1 to 1B+) and Orbital Radius from Center (Earth Surface+400km = 6,771) (0.1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Newton’s Gravitation, Orbital & Escape Velocity figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "centripetal-force-acceleration-calculator": [
    {
      "question": "Under default settings, what Centripetal Force does Centripetal Force, Acceleration & G-Force yield?",
      "answer": "The Centripetal Force, Acceleration & G-Force Calculator evaluates a_c = v² / r | F_c = m·v² / r. With default inputs (Object Mass (m) = 1500 kg, Tangential Speed (v) = 25 m/s, Turn Radius (r) = 50 m), the engine returns 18750 Newtons (N) (Centripetal Force). Alongside that headline metric, it reports Centripetal Acceleration (a_c): 12.5 m/s² and Lateral G-Force: 1.275 g."
    },
    {
      "question": "If Object Mass (m) changes from 1500 kg to 1875 kg, how does Centripetal Force, Acceleration & G-Force shift?",
      "answer": "Holding other Centripetal Force, Acceleration & G-Force fields at their baseline values and changing Object Mass (m) from 1500 kg to 1875 kg shifts the primary output from 18750 Newtons (N) to 23437.5 Newtons (N). Testing Object Mass (m) alongside Tangential Speed (v) shows how sensitive centripetal force is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Centripetal Force, Acceleration & G-Force Calculator?",
      "answer": "Valid numeric bounds include Object Mass (m) (0.001 to 1B+) and Tangential Speed (v) (0 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Centripetal Force, Acceleration & G-Force figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "momentum-elastic-collision-calculator": [
    {
      "question": "Inside the 1D Momentum & ideal Elastic Collision Calculator, how is Post-Collision Velocities: v₁′=0, v₂′=9 m/s evaluated from baseline values?",
      "answer": "The 1D Momentum & ideal Elastic Collision Calculator evaluates v₁′ = ((m₁−m₂)v₁ + 2m₂v₂)/(m₁+m₂). With default inputs (Object 1 Mass (m₁) = 4 kg, Object 1 Initial Velocity (v₁) = 6 m/s, Object 2 Mass (m₂) = 2 kg), the engine returns m/s (v₁′) (Post-Collision Velocities: v₁′=0, v₂′=9 m/s). Alongside that headline metric, it reports Object 2 Final Velocity (Elastic v₂′): 9 m/s and ideal Inelastic Sticking Velocity: 3 m/s."
    },
    {
      "question": "Changing Object 1 Mass (m₁) to 5 kg: what happens to 1D Momentum & ideal Elastic Collision Calculator?",
      "answer": "Holding other 1D Momentum & ideal Elastic Collision fields at their baseline values and changing Object 1 Mass (m₁) from 4 kg to 5 kg shifts the primary output from m/s (v₁′) to 0.857 m/s (v₁′). Testing Object 1 Mass (m₁) alongside Object 1 Initial Velocity (v₁) shows how sensitive post-collision velocities: v₁′=0, v₂′=9 m/s is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for 1D Momentum & ideal Elastic Collision?",
      "answer": "Valid numeric bounds include Object 1 Mass (m₁) (0.001 to 1B+) and Object 1 Initial Velocity (v₁) (-1000000 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying 1D Momentum & ideal Elastic Collision figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "potential-energy-spring-hookes-law-calculator": [
    {
      "question": "Under default settings, what Stored Elastic Potential Energy does Hooke’s Law & Elastic Spring Potential Energy yield?",
      "answer": "The Hooke’s Law & Elastic Spring Potential Energy Calculator evaluates F_s = −k·x | PE_elastic = ½·k·x². With default inputs (Spring Stiffness Constant (k) = 400 N/m, Displacement from Equilibrium (x) = 0.25 m), the engine returns 12.5 Joules (J) (Stored Elastic Potential Energy). Alongside that headline metric, it reports Restoring Force Magnitude |F|: 100 N."
    },
    {
      "question": "Changing Spring Stiffness Constant (k) to 500 N/m: what happens to Hooke’s Law & Elastic Spring Potential Energy Calculator?",
      "answer": "Holding other Hooke’s Law & Elastic Spring Potential Energy fields at their baseline values and changing Spring Stiffness Constant (k) from 400 N/m to 500 N/m shifts the primary output from 12.5 Joules (J) to 15.625 Joules (J). Testing Spring Stiffness Constant (k) alongside Displacement from Equilibrium (x) shows how sensitive stored elastic potential energy is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Hooke’s Law & Elastic Spring Potential Energy Calculator?",
      "answer": "Valid numeric bounds include Spring Stiffness Constant (k) (0.001 to 1B+) and Displacement from Equilibrium (x) (0 to 1000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Hooke’s Law & Elastic Spring Potential Energy figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "work-mechanical-power-torque-calculator": [
    {
      "question": "Using Mechanical Torque, Angular RPM & Shaft Power defaults, what result does the governing formula produce?",
      "answer": "The Mechanical Torque, Angular RPM & Shaft Power Calculator evaluates P (Watts) = τ (N·m) × ω (rad/s) | HP = (τ_lb·ft × RPM) / 5252. With default inputs (Shaft Torque (τ) = 180 N·m, Rotational Speed = 3000 RPM), the engine returns 56.549 kW (Mechanical Shaft Power (75.83 HP)). Alongside that headline metric, it reports Imperial Horsepower (HP): 75.83 hp and Torque in Foot-Pounds: 132.76 lb·ft."
    },
    {
      "question": "Changing Shaft Torque (τ) to 225 N·m: what happens to Mechanical Torque, Angular RPM & Shaft Power Calculator?",
      "answer": "Holding other Mechanical Torque, Angular RPM & Shaft Power fields at their baseline values and changing Shaft Torque (τ) from 180 N·m to 225 N·m shifts the primary output from 56.549 kW to 70.686 kW. Testing Shaft Torque (τ) alongside Rotational Speed shows how sensitive mechanical shaft power (75.83 hp) is across realistic scenarios."
    },
    {
      "question": "Before relying on Mechanical Torque, Angular RPM & Shaft Power figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Shaft Torque (τ) (0 to 100000000) and Rotational Speed (0 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Mechanical Torque, Angular RPM & Shaft Power figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "pendulum-period-frequency-calculator": [
    {
      "question": "Explain the Simple Pendulum Period, Frequency & Gravity equation and its worked default output.",
      "answer": "The Simple Pendulum Period, Frequency & Gravity Calculator evaluates T = 2π √(L / g). With default inputs (Pendulum String Length (L) = 1 m, Gravitational Acceleration (g) = 9.80665 m/s²), the engine returns 2.0064 seconds (Full Oscillation Period (T)). Alongside that headline metric, it reports Frequency (f = 1/T): 0.4984 Hz and Beats Per Minute (Half-Swings): 59.8 bpm."
    },
    {
      "question": "Sensitivity check for Simple Pendulum Period, Frequency & Gravity: moving Pendulum String Length (L) from 1 m to 1.25 m.",
      "answer": "Holding other Simple Pendulum Period, Frequency & Gravity fields at their baseline values and changing Pendulum String Length (L) from 1 m to 1.25 m shifts the primary output from 2.0064 seconds to 2.2432 seconds. Testing Pendulum String Length (L) alongside Gravitational Acceleration (g) shows how sensitive full oscillation period (t) is across realistic scenarios."
    },
    {
      "question": "Where do the Simple Pendulum Period, Frequency & Gravity conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Pendulum String Length (L) (0.001 to 1000000) and Gravitational Acceleration (g) (0.1 to 1000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Simple Pendulum Period, Frequency & Gravity figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "snells-law-refraction-critical-angle-calculator": [
    {
      "question": "Calculate Snell’s Law Refraction & Critical Angle: what formula and default inputs drive the primary output?",
      "answer": "The Snell’s Law Refraction & Critical Angle Calculator evaluates n₁·sin(θ₁) = n₂·sin(θ₂) | θ_c = arcsin(n₂ / n₁). With default inputs (Incident Medium Index (n₁) = 1.5, Transmitted Medium Index (n₂) = 1, Incident Angle (θ₁ from Normal) = 30 °), the engine returns 48.59 degrees (°) (Refracted Angle (θ₂)). Alongside that headline metric, it reports Critical Angle (θ_c): 41.81°."
    },
    {
      "question": "Changing Incident Medium Index (n₁) to 1.88: what happens to Snell’s Law Refraction & Critical Angle Calculator?",
      "answer": "Holding other Snell’s Law Refraction & Critical Angle fields at their baseline values and changing Incident Medium Index (n₁) from 1.5 to 1.88 shifts the primary output from 48.59 degrees (°) to 70.052 degrees (°). Testing Incident Medium Index (n₁) alongside Transmitted Medium Index (n₂) shows how sensitive refracted angle (θ₂) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Snell’s Law Refraction & Critical Angle Calculator?",
      "answer": "Valid numeric bounds include Incident Medium Index (n₁) (1 to 5) and Transmitted Medium Index (n₂) (1 to 5); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Snell’s Law Refraction & Critical Angle figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "thin-lens-mirror-focal-equation-calculator": [
    {
      "question": "Explain the Thin Lens & Mirror Equation (1/f = 1/d_o + 1/d_i) equation and its worked default output.",
      "answer": "The Thin Lens & Mirror Equation (1/f = 1/d_o + 1/d_i) Calculator evaluates 1/f = 1/d_o + 1/d_i | M = −d_i / d_o. With default inputs (Focal Length f (+Converging / −Diverging) = 15 cm, Object Distance (d_o > 0) = 40 cm), the engine returns 24 cm (d_i) (Real Inverted Image). Alongside that headline metric, it reports Lateral Magnification (M): -0.6× and Optical Lens Power: 6.67 Diopters."
    },
    {
      "question": "Compare Thin Lens & Mirror Equation (1/f = 1/d_o + 1/d_i) output at 15 cm versus 18.75 cm for Focal Length f (+Converging / −Diverging).",
      "answer": "Holding other Thin Lens & Mirror Equation (1/f = 1/d_o + 1/d_i) fields at their baseline values and changing Focal Length f (+Converging / −Diverging) from 15 cm to 18.75 cm shifts the primary output from 24 cm (d_i) to 35.294 cm (d_i). Testing Focal Length f (+Converging / −Diverging) alongside Object Distance (d_o > 0) shows how sensitive real inverted image is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Thin Lens & Mirror Equation (1/f = 1/d_o + 1/d_i)?",
      "answer": "Valid numeric bounds include Focal Length f (+Converging / −Diverging) (-100000 to 100000) and Object Distance (d_o > 0) (0.01 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Thin Lens & Mirror Equation (1/f = 1/d_o + 1/d_i) figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "doppler-effect-sound-frequency-calculator": [
    {
      "question": "Explain the Acoustic Doppler Shift Observed Frequency equation and its worked default output.",
      "answer": "The Acoustic Doppler Shift Observed Frequency Calculator evaluates f_obs = f₀ × (c + v_obs) / (c − v_src). With default inputs (Emitted Source Frequency (f₀) = 700 Hz, Speed of Sound (c; 343 m/s @ 20°C) = 343 m/s, Observer Speed (+Toward Source / −Away) = 0 m/s), the engine returns 767.09 Hz (Observed Doppler Shifted Frequency). Alongside that headline metric, it reports Frequency Shift (Δf): +67.09 Hz and Source Mach Number: Mach 0.087."
    },
    {
      "question": "Compare Acoustic Doppler Shift Observed Frequency output at 700 Hz versus 875 Hz for Emitted Source Frequency (f₀).",
      "answer": "Holding other Acoustic Doppler Shift Observed Frequency fields at their baseline values and changing Emitted Source Frequency (f₀) from 700 Hz to 875 Hz shifts the primary output from 767.09 Hz to 958.87 Hz. Testing Emitted Source Frequency (f₀) alongside Speed of Sound (c; 343 m/s @ 20°C) shows how sensitive observed doppler shifted frequency is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Acoustic Doppler Shift Observed Frequency Calculator?",
      "answer": "Valid numeric bounds include Emitted Source Frequency (f₀) (1 to 10000000) and Speed of Sound (c; 343 m/s @ 20°C) (50 to 5000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Acoustic Doppler Shift Observed Frequency figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "rc-rl-time-constant-cutoff-calculator": [
    {
      "question": "What value does RC Circuit Time Constant (τ = RC) & Cutoff Frequency Calculator return for the baseline scenario?",
      "answer": "The RC Circuit Time Constant (τ = RC) & Cutoff Frequency Calculator evaluates τ = R × C | f_c = 1 / (2πRC). With default inputs (Resistance (R) = 10000 Ω, Capacitance (C in µF) = 4.7 µF), the engine returns 47 ms (τ = RC) (RC Time Constant (63.2% Charge)). Alongside that headline metric, it reports −3 dB Cutoff Frequency (f_c): 3.39 Hz and 99.3% Settling Time (5τ): 235 ms."
    },
    {
      "question": "Compare RC Circuit Time Constant (τ = RC) & Cutoff Frequency output at 10000 Ω versus 12500 Ω for Resistance (R).",
      "answer": "Holding other RC Circuit Time Constant (τ = RC) & Cutoff Frequency fields at their baseline values and changing Resistance (R) from 10000 Ω to 12500 Ω shifts the primary output from 47 ms (τ = RC) to 58.75 ms (τ = RC). Testing Resistance (R) alongside Capacitance (C in µF) shows how sensitive rc time constant (63.2% charge) is across realistic scenarios."
    },
    {
      "question": "Where do the RC Circuit Time Constant (τ = RC) & Cutoff Frequency conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Resistance (R) (0.01 to 1B+) and Capacitance (C in µF) (0.0001 to 100000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying RC Circuit Time Constant (τ = RC) & Cutoff Frequency figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "resistor-color-code-series-parallel-calculator": [
    {
      "question": "What value does Series & Parallel Resistor Network Equivalent Calculator return for the baseline scenario?",
      "answer": "The Series & Parallel Resistor Network Equivalent Calculator evaluates R_series = Σ R_i | 1 / R_parallel = Σ (1 / R_i). With default inputs (Resistor Values in Ohms (comma-separated) = 100, 220, 470, 1000), the engine returns 56.583 Ω (Parallel) (Parallel Equivalent Resistance). Alongside that headline metric, it reports Series Equivalent Resistance: 1790 Ω and Resistor Count: 4."
    },
    {
      "question": "How responsive is Parallel Equivalent Resistance when Resistor Values in Ohms (comma-separated) moves?",
      "answer": "In the Series & Parallel Resistor Network Equivalent Calculator, Resistor Values in Ohms (comma-separated) and the remaining inputs drive the headline result (56.583 Ω (Parallel) at baseline). Updating either entry recalculates parallel equivalent resistance via R_series = Σ R_i | 1 / R_parallel = Σ (1 / R_i) while holding the other fields constant."
    },
    {
      "question": "Input constraints and verification source behind Series & Parallel Resistor Network Equivalent Calculator?",
      "answer": "All parameters in Series & Parallel Resistor Network Equivalent Calculator are checked for valid finite values before computing parallel equivalent resistance. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Series & Parallel Resistor Network Equivalent figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "voltage-divider-thevenin-calculator": [
    {
      "question": "Using Resistive Voltage Divider & Power Dissipation defaults, what result does the governing formula produce?",
      "answer": "The Resistive Voltage Divider & Power Dissipation Calculator evaluates V_out = V_in × R₂ / (R₁ + R₂). With default inputs (Input Supply Voltage (V_in) = 12 V, Top Resistor (R₁) = 10000 Ω, Bottom Resistor (R₂) = 4700 Ω), the engine returns 3.8367 Volts (V_out) (Unloaded Divider Output Voltage). Alongside that headline metric, it reports Divider Quiescent Current: 0.816 mA and Thévenin Output Resistance: 3197.3 Ω."
    },
    {
      "question": "Compare Resistive Voltage Divider & Power Dissipation output at 12 V versus 15 V for Input Supply Voltage (V_in).",
      "answer": "Holding other Resistive Voltage Divider & Power Dissipation fields at their baseline values and changing Input Supply Voltage (V_in) from 12 V to 15 V shifts the primary output from 3.8367 Volts (V_out) to 4.7959 Volts (V_out). Testing Input Supply Voltage (V_in) alongside Top Resistor (R₁) shows how sensitive unloaded divider output voltage is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Resistive Voltage Divider & Power Dissipation Calculator?",
      "answer": "Valid numeric bounds include Input Supply Voltage (V_in) (0.01 to 1000000) and Top Resistor (R₁) (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Resistive Voltage Divider & Power Dissipation figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "transformer-turns-ratio-impedance-calculator": [
    {
      "question": "Inside the Ideal AC Transformer Voltage, Current & Impedance Calculator, how is Secondary Voltage (10:1 Step-Down) evaluated from baseline values?",
      "answer": "The Ideal AC Transformer Voltage, Current & Impedance Calculator evaluates V₁/V₂ = N₁/N₂ = I₂/I₁ | Z₁ = (N₁/N₂)²·Z₂. With default inputs (Primary AC Voltage (V₁) = 120 V, Primary Turns (N₁) = 1000, Secondary Turns (N₂) = 100), the engine returns 12 V (Secondary) (Secondary Voltage (10:1 Step-Down)). Alongside that headline metric, it reports Primary / Secondary Current: 0.15 A / 1.5 A and Reflected Primary Impedance: 800 Ω."
    },
    {
      "question": "Compare Ideal AC Transformer Voltage, Current & Impedance output at 120 V versus 150 V for Primary AC Voltage (V₁).",
      "answer": "Holding other Ideal AC Transformer Voltage, Current & Impedance fields at their baseline values and changing Primary AC Voltage (V₁) from 120 V to 150 V shifts the primary output from 12 V (Secondary) to 15 V (Secondary). Testing Primary AC Voltage (V₁) alongside Primary Turns (N₁) shows how sensitive secondary voltage (10:1 step-down) is across realistic scenarios."
    },
    {
      "question": "Where do the Ideal AC Transformer Voltage, Current & Impedance conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Primary AC Voltage (V₁) (0.1 to 1000000) and Primary Turns (N₁) (1 to 10000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Ideal AC Transformer Voltage, Current & Impedance figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "coulombs-law-electrostatic-force-calculator": [
    {
      "question": "Calculate Coulomb’s Law Electrostatic Force & E-Field: what formula and default inputs drive the primary output?",
      "answer": "The Coulomb’s Law Electrostatic Force & E-Field Calculator evaluates F = k_e · |q₁·q₂| / r², k_e = 8.98755×10⁹ N·m²/C². With default inputs (Charge q₁ (µC) = 5 µC, Charge q₂ (µC) = -3 µC, Separation Distance (r) = 0.2 m), the engine returns 3.3703 Newtons (N) (Attractive Force). Alongside that headline metric, it reports Field from q₁ at Distance r: 1.1234e+6 N/C."
    },
    {
      "question": "Compare Coulomb’s Law Electrostatic Force & E-Field output at 5 µC versus 6.25 µC for Charge q₁ (µC).",
      "answer": "Holding other Coulomb’s Law Electrostatic Force & E-Field fields at their baseline values and changing Charge q₁ (µC) from 5 µC to 6.25 µC shifts the primary output from 3.3703 Newtons (N) to 4.2129 Newtons (N). Testing Charge q₁ (µC) alongside Charge q₂ (µC) shows how sensitive attractive force is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Coulomb’s Law Electrostatic Force & E-Field?",
      "answer": "Valid numeric bounds include Charge q₁ (µC) (-1000000 to 1000000) and Charge q₂ (µC) (-1000000 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Coulomb’s Law Electrostatic Force & E-Field figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "bernoulli-fluid-reynolds-number-calculator": [
    {
      "question": "Using Pipe Flow Velocity, Reynolds Number (Re) & Flow Regime defaults, what result does the governing formula produce?",
      "answer": "The Pipe Flow Velocity, Reynolds Number (Re) & Flow Regime Calculator evaluates Re = (ρ · v · D) / μ | q = ½ · ρ · v². With default inputs (Pipe Inner Diameter (D) = 50 mm, Fluid Mean Velocity (v) = 1.5 m/s, Fluid Density ρ (Water = 998 kg/m³) = 998 kg/m³), the engine returns 74850 Re (Turbulent Flow (Re > 4,000)). Alongside that headline metric, it reports Volumetric Flow Rate: 176.71 L/min and Bernoulli Dynamic Pressure (½ρv²): 1122.8 Pa."
    },
    {
      "question": "If Pipe Inner Diameter (D) changes from 50 mm to 62.5 mm, how does Pipe Flow Velocity, Reynolds Number (Re) & Flow Regime shift?",
      "answer": "Holding other Pipe Flow Velocity, Reynolds Number (Re) & Flow Regime fields at their baseline values and changing Pipe Inner Diameter (D) from 50 mm to 62.5 mm shifts the primary output from 74850 Re to 93563 Re. Testing Pipe Inner Diameter (D) alongside Fluid Mean Velocity (v) shows how sensitive turbulent flow (re > 4,000) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Pipe Flow Velocity, Reynolds Number (Re) & Flow Regime Calculator?",
      "answer": "Valid numeric bounds include Pipe Inner Diameter (D) (0.1 to 10000) and Fluid Mean Velocity (v) (0 to 500); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Pipe Flow Velocity, Reynolds Number (Re) & Flow Regime figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "buoyancy-archimedes-upthrust-calculator": [
    {
      "question": "Calculate Archimedes Buoyancy Upthrust & Floating Depth: what formula and default inputs drive the primary output?",
      "answer": "The Archimedes Buoyancy Upthrust & Floating Depth Calculator evaluates F_b = ρ_fluid · V_displaced · g. With default inputs (Object Mass = 600 kg, Total Object Volume = 0.8 m³, Fluid Density (Seawater = 1,025 kg/m³) = 1000 kg/m³), the engine returns 7845.3 N (Max Upthrust) (Floats (75% Submerged)). Alongside that headline metric, it reports Object Density: 750 kg/m³ and Apparent Weight in Fluid: 0 N (Floating Equilibrium)."
    },
    {
      "question": "Compare Archimedes Buoyancy Upthrust & Floating Depth output at 0.8 m³ versus 1 m³ for Total Object Volume.",
      "answer": "Holding other Archimedes Buoyancy Upthrust & Floating Depth fields at their baseline values and changing Total Object Volume from 0.8 m³ to 1 m³ shifts the primary output from 7845.3 N (Max Upthrust) to 9806.6 N (Max Upthrust). Testing Total Object Volume alongside Object Mass shows how sensitive floats (75% submerged) is across realistic scenarios."
    },
    {
      "question": "Where do the Archimedes Buoyancy Upthrust & Floating Depth conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Object Mass (0.001 to 1B+) and Total Object Volume (0.0001 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Archimedes Buoyancy Upthrust & Floating Depth figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "heat-transfer-specific-heat-calorimetry-calculator": [
    {
      "question": "Calculate Specific Heat Calorimetry (Q = m·c·ΔT) Energy: what formula and default inputs drive the primary output?",
      "answer": "The Specific Heat Calorimetry (Q = m·c·ΔT) Energy Calculator evaluates Q = m · c · (T_final − T_initial). With default inputs (Substance Mass (m) = 2.5 kg, Specific Heat Capacity c (Water = 4,184 J/kg·K) = 4184 J/(kg·K), Temperature Change ΔT (°C or K) = 45 °C), the engine returns 470.7 kJ (Thermal Energy Transferred (Q)). Alongside that headline metric, it reports Kilocalories (Food kcal): 112.5 kcal and BTU Equivalent: 446.14 BTU."
    },
    {
      "question": "If Substance Mass (m) changes from 2.5 kg to 3.13 kg, how does Specific Heat Calorimetry (Q = m·c·ΔT) Energy shift?",
      "answer": "Holding other Specific Heat Calorimetry (Q = m·c·ΔT) Energy fields at their baseline values and changing Substance Mass (m) from 2.5 kg to 3.13 kg shifts the primary output from 470.7 kJ to 589.32 kJ. Testing Substance Mass (m) alongside Specific Heat Capacity c (Water = 4,184 J/kg·K) shows how sensitive thermal energy transferred (q) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Specific Heat Calorimetry (Q = m·c·ΔT) Energy Calculator?",
      "answer": "Valid numeric bounds include Substance Mass (m) (0.001 to 1B+) and Specific Heat Capacity c (Water = 4,184 J/kg·K) (1 to 50000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Specific Heat Calorimetry (Q = m·c·ΔT) Energy figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "carnot-thermal-efficiency-calculator": [
    {
      "question": "Explain the Carnot Heat Engine Maximum Efficiency & COP equation and its worked default output.",
      "answer": "The Carnot Heat Engine Maximum Efficiency & COP Calculator evaluates η_max = 1 − T_cold(K) / T_hot(K). With default inputs (Hot Reservoir Temp (°C) = 500 °C, Cold Sink Temp (°C) = 25 °C), the engine returns 61.44 % (Carnot Maximum Heat Engine Efficiency). Alongside that headline metric, it reports Kelvin Temperatures (T_H / T_C): 773.15 K / 298.15 K and Ideal Heat Pump / Fridge COP: 1.63 / 0.63."
    },
    {
      "question": "Changing Hot Reservoir Temp (°C) to 625 °C: what happens to Carnot Heat Engine Maximum Efficiency & COP Calculator?",
      "answer": "Holding other Carnot Heat Engine Maximum Efficiency & COP fields at their baseline values and changing Hot Reservoir Temp (°C) from 500 °C to 625 °C shifts the primary output from 61.44 % to 66.8 %. Testing Hot Reservoir Temp (°C) alongside Cold Sink Temp (°C) shows how sensitive carnot maximum heat engine efficiency is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Carnot Heat Engine Maximum Efficiency & COP?",
      "answer": "Valid numeric bounds include Hot Reservoir Temp (°C) (-270 to 10000) and Cold Sink Temp (°C) (-272 to 5000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Carnot Heat Engine Maximum Efficiency & COP figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "stefan-boltzmann-blackbody-radiation-calculator": [
    {
      "question": "Explain the Stefan-Boltzmann Blackbody Power & Wien’s Peak Wavelength equation and its worked default output.",
      "answer": "The Stefan-Boltzmann Blackbody Power & Wien’s Peak Wavelength Calculator evaluates P = ε·σ·A·T⁴ | λ_peak = 2.8978×10⁻³ / T(K). With default inputs (Absolute Surface Temperature (K) = 5778 K, Radiating Surface Area (A) = 1 m², Emissivity (0 < ε ≤ 1) = 1), the engine returns 6.3201e+7 Watts (Total Radiated Thermal Power). Alongside that headline metric, it reports Surface Radiant Exitance (W/m²): 6.3201e+7 W/m² and Wien Peak Wavelength (λ_max): 501.5 nm."
    },
    {
      "question": "Compare Stefan-Boltzmann Blackbody Power & Wien’s Peak Wavelength output at 5778 K versus 7222.5 K for Absolute Surface Temperature (K).",
      "answer": "Holding other Stefan-Boltzmann Blackbody Power & Wien’s Peak Wavelength fields at their baseline values and changing Absolute Surface Temperature (K) from 5778 K to 7222.5 K shifts the primary output from 6.3201e+7 Watts to 1.5430e+8 Watts. Testing Absolute Surface Temperature (K) alongside Radiating Surface Area (A) shows how sensitive total radiated thermal power is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Stefan-Boltzmann Blackbody Power & Wien’s Peak Wavelength?",
      "answer": "Valid numeric bounds include Absolute Surface Temperature (K) (1 to 10000000) and Radiating Surface Area (A) (0.000001 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Stefan-Boltzmann Blackbody Power & Wien’s Peak Wavelength figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "dilution-c1v1-c2v2-solution-calculator": [
    {
      "question": "Under default settings, what Required Stock Volume to Pipette does Laboratory Solution Dilution (C₁V₁ = C₂V₂) yield?",
      "answer": "The Laboratory Solution Dilution (C₁V₁ = C₂V₂) Calculator evaluates V₁ = (C₂ × V₂) / C₁ | Solvent Added = V₂ − V₁. With default inputs (Stock Concentration (C₁) = 10 M or %, Desired Target Concentration (C₂ ≤ C₁) = 2 M or %, Desired Final Volume (V₂) = 500 mL), the engine returns 100 mL stock (V₁) (Required Stock Volume to Pipette). Alongside that headline metric, it reports Diluent / Water Volume Added: 400 mL and Dilution Factor: 5×."
    },
    {
      "question": "Sensitivity check for Laboratory Solution Dilution (C₁V₁ = C₂V₂): moving Stock Concentration (C₁) from 10 M or % to 12.5 M or %.",
      "answer": "Holding other Laboratory Solution Dilution (C₁V₁ = C₂V₂) fields at their baseline values and changing Stock Concentration (C₁) from 10 M or % to 12.5 M or % shifts the primary output from 100 mL stock (V₁) to 80 mL stock (V₁). Testing Stock Concentration (C₁) alongside Desired Target Concentration (C₂ ≤ C₁) shows how sensitive required stock volume to pipette is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Laboratory Solution Dilution (C₁V₁ = C₂V₂) Calculator?",
      "answer": "Valid numeric bounds include Stock Concentration (C₁) (0.0001 to 1000000) and Desired Target Concentration (C₂ ≤ C₁) (0.0001 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Laboratory Solution Dilution (C₁V₁ = C₂V₂) figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "molecular-weight-molar-mass-stoichiometry-calculator": [
    {
      "question": "Calculate Grams to Moles & Avogadro Molecule Count: what formula and default inputs drive the primary output?",
      "answer": "The Grams to Moles & Avogadro Molecule Count Calculator evaluates Moles (n) = Mass (g) / Molar Mass (g/mol) | N = n × N_A. With default inputs (Sample Mass = 36.03 g, Molar Mass (e.g., H₂O = 18.015) = 18.015 g/mol), the engine returns 2 mol (Amount of Substance). Alongside that headline metric, it reports Avogadro Molecule / Atom Count: 1.2044e+24."
    },
    {
      "question": "Compare Grams to Moles & Avogadro Molecule Count output at 36.03 g versus 45.04 g for Sample Mass.",
      "answer": "Holding other Grams to Moles & Avogadro Molecule Count fields at their baseline values and changing Sample Mass from 36.03 g to 45.04 g shifts the primary output from 2 mol to 2.50014 mol. Testing Sample Mass alongside Molar Mass (e.g., H₂O = 18.015) shows how sensitive amount of substance is across realistic scenarios."
    },
    {
      "question": "Before relying on Grams to Moles & Avogadro Molecule Count figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Sample Mass (0 to 1B+) and Molar Mass (e.g., H₂O = 18.015) (1 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Grams to Moles & Avogadro Molecule Count figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "henderson-hasselbalch-buffer-ph-calculator": [
    {
      "question": "Inside the Henderson-Hasselbalch Weak Acid Buffer pH Calculator, how is Calculated Buffer Solution pH evaluated from baseline values?",
      "answer": "The Henderson-Hasselbalch Weak Acid Buffer pH Calculator evaluates pH = pK_a + log₁₀([A⁻] / [HA]). With default inputs (Acid Dissociation Constant (pK_a) = 4.76, Conjugate Base [A⁻] = 0.15 M, Weak Acid [HA] = 0.1 M), the engine returns 4.936 pH (Calculated Buffer Solution pH). Alongside that headline metric, it reports pOH (@ 25°C): 9.064 and Effective Buffer Range: 3.76 – 5.76."
    },
    {
      "question": "Changing Acid Dissociation Constant (pK_a) to 5.95: what happens to Henderson-Hasselbalch Weak Acid Buffer pH Calculator?",
      "answer": "Holding other Henderson-Hasselbalch Weak Acid Buffer pH fields at their baseline values and changing Acid Dissociation Constant (pK_a) from 4.76 to 5.95 shifts the primary output from 4.936 pH to 6.126 pH. Testing Acid Dissociation Constant (pK_a) alongside Conjugate Base [A⁻] shows how sensitive calculated buffer solution ph is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Henderson-Hasselbalch Weak Acid Buffer pH Calculator?",
      "answer": "Valid numeric bounds include Acid Dissociation Constant (pK_a) (-2 to 16) and Conjugate Base [A⁻] (0.000001 to 20); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Henderson-Hasselbalch Weak Acid Buffer pH figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "nernst-equation-cell-potential-calculator": [
    {
      "question": "Inside the Electrochemical Nernst Equation Cell Potential (E_cell) Calculator, how is Spontaneous Galvanic Cell (ΔG < 0) evaluated from baseline values?",
      "answer": "The Electrochemical Nernst Equation Cell Potential (E_cell) Calculator evaluates E = E° − (RT / nF)·ln(Q) | @ 298.15K: E = E° − (0.05916/n)·log₁₀(Q). With default inputs (Standard Cell Potential (E°) = 1.1 V, Electrons Transferred (n) = 2, Reaction Quotient (Q = [Products]/[Reactants]) = 0.1), the engine returns 1.1296 Volts (E_cell) (Spontaneous Galvanic Cell (ΔG < 0)). Alongside that headline metric, it reports Gibbs Free Energy (ΔG): -217.98 kJ/mol."
    },
    {
      "question": "Changing Standard Cell Potential (E°) to 1.38 V: what happens to Electrochemical Nernst Equation Cell Potential (E_cell) Calculator?",
      "answer": "Holding other Electrochemical Nernst Equation Cell Potential (E_cell) fields at their baseline values and changing Standard Cell Potential (E°) from 1.1 V to 1.38 V shifts the primary output from 1.1296 Volts (E_cell) to 1.4096 Volts (E_cell). Testing Standard Cell Potential (E°) alongside Electrons Transferred (n) shows how sensitive spontaneous galvanic cell (δg < 0) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Electrochemical Nernst Equation Cell Potential (E_cell)?",
      "answer": "Valid numeric bounds include Standard Cell Potential (E°) (-10 to 10) and Electrons Transferred (n) (1 to 12); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Electrochemical Nernst Equation Cell Potential (E_cell) figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "arrhenius-activation-energy-rate-calculator": [
    {
      "question": "Under default settings, what Reaction Rate Multiplier does Arrhenius Equation Temperature Rate Multiplier yield?",
      "answer": "The Arrhenius Equation Temperature Rate Multiplier Calculator evaluates ln(k₂ / k₁) = (E_a / R) × (1/T₁ − 1/T₂). With default inputs (Activation Energy (E_a) = 55 kJ/mol, Baseline Temperature T₁ (°C) = 25 °C, Elevated Temperature T₂ (°C) = 35 °C), the engine returns 2.054 × (k₂ / k₁) (Reaction Rate Multiplier). Alongside that headline metric, it reports Percent Speedup: +105.4%."
    },
    {
      "question": "Changing Activation Energy (E_a) to 68.75 kJ/mol: what happens to Arrhenius Equation Temperature Rate Multiplier Calculator?",
      "answer": "Holding other Arrhenius Equation Temperature Rate Multiplier fields at their baseline values and changing Activation Energy (E_a) from 55 kJ/mol to 68.75 kJ/mol shifts the primary output from 2.054 × (k₂ / k₁) to 2.46 × (k₂ / k₁). Testing Activation Energy (E_a) alongside Baseline Temperature T₁ (°C) shows how sensitive reaction rate multiplier is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Arrhenius Equation Temperature Rate Multiplier Calculator?",
      "answer": "Valid numeric bounds include Activation Energy (E_a) (0.1 to 1000) and Baseline Temperature T₁ (°C) (-200 to 2000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Arrhenius Equation Temperature Rate Multiplier figures in the field. Primary reference: NIST Guide for the Use of the International System of Units (SP 811) (NIST, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "beer-lambert-absorbance-spectrophotometry-calculator": [
    {
      "question": "Explain the Beer-Lambert Law (A = ε·l·c) Absorbance & Transmittance equation and its worked default output.",
      "answer": "The Beer-Lambert Law (A = ε·l·c) Absorbance & Transmittance Calculator evaluates A = ε · l · c = −log₁₀(%T / 100). With default inputs (Molar Absorptivity ε = 14900 L/(mol·cm), Cuvette Path Length (l) = 1 cm, Solution Molarity (c in mol/L) = 0.00004 M), the engine returns 0.596 AU (Absorbance) (UV-Vis Optical Absorbance (A)). Alongside that headline metric, it reports Light Transmittance (%T): 25.35%."
    },
    {
      "question": "Changing Molar Absorptivity ε to 18625 L/(mol·cm): what happens to Beer-Lambert Law (A = ε·l·c) Absorbance & Transmittance Calculator?",
      "answer": "Holding other Beer-Lambert Law (A = ε·l·c) Absorbance & Transmittance fields at their baseline values and changing Molar Absorptivity ε from 14900 L/(mol·cm) to 18625 L/(mol·cm) shifts the primary output from 0.596 AU (Absorbance) to 0.745 AU (Absorbance). Testing Molar Absorptivity ε alongside Cuvette Path Length (l) shows how sensitive uv-vis optical absorbance (a) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Beer-Lambert Law (A = ε·l·c) Absorbance & Transmittance Calculator?",
      "answer": "Valid numeric bounds include Molar Absorptivity ε (0.01 to 100000000) and Cuvette Path Length (l) (0.01 to 100); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Beer-Lambert Law (A = ε·l·c) Absorbance & Transmittance figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "free-fall-terminal-velocity-calculator": [
    {
      "question": "What value does Aerodynamic Terminal Velocity & Vacuum Free-Fall Calculator return for the baseline scenario?",
      "answer": "The Aerodynamic Terminal Velocity & Vacuum Free-Fall Calculator evaluates v_t = √(2mg / (ρ·A·C_d)). With default inputs (Falling Object Mass (m) = 80 kg, Projected Cross-Sectional Area (A) = 0.7 m², Drag Coefficient (Skydiver ~1.0; Sphere 0.47) = 1), the engine returns 42.78 m/s (Terminal Velocity (154 km/h · 95.7 mph)). Alongside that headline metric, it reports Gravity Weight Balancing Drag: 784.5 N."
    },
    {
      "question": "Compare Aerodynamic Terminal Velocity & Vacuum Free-Fall output at 80 kg versus 100 kg for Falling Object Mass (m).",
      "answer": "Holding other Aerodynamic Terminal Velocity & Vacuum Free-Fall fields at their baseline values and changing Falling Object Mass (m) from 80 kg to 100 kg shifts the primary output from 42.78 m/s to 47.83 m/s. Testing Falling Object Mass (m) alongside Projected Cross-Sectional Area (A) shows how sensitive terminal velocity (154 km/h · 95.7 mph) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Aerodynamic Terminal Velocity & Vacuum Free-Fall Calculator?",
      "answer": "Valid numeric bounds include Falling Object Mass (m) (0.001 to 1B+) and Projected Cross-Sectional Area (A) (0.0001 to 100000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Aerodynamic Terminal Velocity & Vacuum Free-Fall figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "osmotic-pressure-van-t-hoff-calculator": [
    {
      "question": "What value does Van ’t Hoff Solution Osmotic Pressure (Π = iMRT) Calculator return for the baseline scenario?",
      "answer": "The Van ’t Hoff Solution Osmotic Pressure (Π = iMRT) Calculator evaluates Π (atm) = i × M × 0.082057 × T(K). With default inputs (van ’t Hoff Factor (i; NaCl ≈ 1.9–2.0, Glucose = 1) = 2, Solution Molarity (M) = 0.15 mol/L, Solution Temperature = 37 °C), the engine returns 7.635 atm (Osmotic Pressure (Π)). Alongside that headline metric, it reports Osmotic Pressure (kPa): 773.6 kPa and Osmolarity (i × M): 300 mOsm/L."
    },
    {
      "question": "If van ’t Hoff Factor (i; NaCl ≈ 1.9–2.0, Glucose = 1) changes from 2 to 2.5, how does Van ’t Hoff Solution Osmotic Pressure (Π = iMRT) shift?",
      "answer": "Holding other Van ’t Hoff Solution Osmotic Pressure (Π = iMRT) fields at their baseline values and changing van ’t Hoff Factor (i; NaCl ≈ 1.9–2.0, Glucose = 1) from 2 to 2.5 shifts the primary output from 7.635 atm to 9.544 atm. Testing van ’t Hoff Factor (i; NaCl ≈ 1.9–2.0, Glucose = 1) alongside Solution Molarity (M) shows how sensitive osmotic pressure (π) is across realistic scenarios."
    },
    {
      "question": "Before relying on Van ’t Hoff Solution Osmotic Pressure (Π = iMRT) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include van ’t Hoff Factor (i; NaCl ≈ 1.9–2.0, Glucose = 1) (0.5 to 10) and Solution Molarity (M) (0 to 30); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Van ’t Hoff Solution Osmotic Pressure (Π = iMRT) figures in the field. Primary reference: NIST Reference on Constants, Units, and Uncertainty (CODATA) (National Institute of Standards and Technology, https://physics.nist.gov/cuu/Constants/)."
    }
  ],
  "boiling-point-elevation-freezing-depression-calculator": [
    {
      "question": "Explain the Boiling Point Elevation & Freezing Point Depression equation and its worked default output.",
      "answer": "The Boiling Point Elevation & Freezing Point Depression Calculator evaluates ΔT_b = i·K_b·m | ΔT_f = i·K_f·m (Aqueous: Kb=0.512, Kf=1.86 °C/m). With default inputs (van ’t Hoff Dissociation Factor (i) = 2, Solution Molality (moles solute / kg solvent) = 1.5 mol/kg, Ebullioscopic K_b (Water = 0.512) = 0.512 °C/m), the engine returns -5.58 °C (Water Freezing) (Freezing Point Depression (−5.58 °C)). Alongside that headline metric, it reports New Aqueous Boiling Point: 101.54 °C (+1.54 °C)."
    },
    {
      "question": "If van ’t Hoff Dissociation Factor (i) changes from 2 to 2.5, how does Boiling Point Elevation & Freezing Point Depression shift?",
      "answer": "Holding other Boiling Point Elevation & Freezing Point Depression fields at their baseline values and changing van ’t Hoff Dissociation Factor (i) from 2 to 2.5 shifts the primary output from -5.58 °C (Water Freezing) to -6.98 °C (Water Freezing). Testing van ’t Hoff Dissociation Factor (i) alongside Solution Molality (moles solute / kg solvent) shows how sensitive freezing point depression (−5.58 °c) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Boiling Point Elevation & Freezing Point Depression Calculator?",
      "answer": "Valid numeric bounds include van ’t Hoff Dissociation Factor (i) (1 to 6) and Solution Molality (moles solute / kg solvent) (0 to 30); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Boiling Point Elevation & Freezing Point Depression figures in the field. Primary reference: NIST Guide for the Use of the International System of Units (SP 811) (NIST, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "length-distance-converter": [
    {
      "question": "Inside the Length & Distance Converter (Metric, Imperial, Nautical, Astronomical), how is Kilometers Equivalent evaluated from baseline values?",
      "answer": "The Length & Distance Converter (Metric, Imperial, Nautical, Astronomical) evaluates 1 ft = 0.3048 m (exact) | 1 NM = 1,852 m | 1 ly = 9.46073×10¹⁵ m. With default inputs (Distance Value = 10, From Unit = mi), the engine returns 16.09344 km (Kilometers Equivalent). Alongside that headline metric, it reports Meters (m): 16093.44 and Statute Miles (mi): 10."
    },
    {
      "question": "Compare Length & Distance Converter (Metric, Imperial, Nautical, Astronomical) output at 10 versus 12.5 for Distance Value.",
      "answer": "Holding other Length & Distance Converter (Metric, Imperial, Nautical, Astronomical) fields at their baseline values and changing Distance Value from 10 to 12.5 shifts the primary output from 16.09344 km to 20.1168 km. Testing Distance Value alongside From Unit shows how sensitive kilometers equivalent is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Length & Distance Converter (Metric, Imperial, Nautical, Astronomical)?",
      "answer": "Valid numeric bounds include Distance Value (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Length & Distance Converter (Metric, Imperial, Nautical, Astronomical) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "mass-weight-troy-ounce-converter": [
    {
      "question": "Explain the Mass, Weight & Precious Metals Troy Ounce equation and its worked default output.",
      "answer": "The Mass, Weight & Precious Metals Troy Ounce Converter evaluates 1 lb = 0.45359237 kg | 1 ozt (Troy) = 31.1034768 g vs 1 oz (Avoirdupois) = 28.349523 g. With default inputs (Mass Value = 5, From Unit = ozt), the engine returns 155.51738 grams (g) (Grams Equivalent). Alongside that headline metric, it reports Kilograms (kg): 0.15552 and Troy Ounces (ozt): 5."
    },
    {
      "question": "Changing Mass Value to 6.25: what happens to Mass, Weight & Precious Metals Troy Ounce Converter?",
      "answer": "Holding other Mass, Weight & Precious Metals Troy Ounce fields at their baseline values and changing Mass Value from 5 to 6.25 shifts the primary output from 155.51738 grams (g) to 194.39673 grams (g). Testing Mass Value alongside From Unit shows how sensitive grams equivalent is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Mass, Weight & Precious Metals Troy Ounce Converter?",
      "answer": "Valid numeric bounds include Mass Value (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Mass, Weight & Precious Metals Troy Ounce output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "thermodynamic-temperature-scale-converter": [
    {
      "question": "Under default settings, what Fahrenheit Equivalent does Thermodynamic Temperature Scale Converter (°C, °F, K, °R) yield?",
      "answer": "The Thermodynamic Temperature Scale Converter (°C, °F, K, °R) evaluates K = °C + 273.15 | °F = °C × 9/5 + 32 | °R = K × 9/5. With default inputs (Temperature = 25, Input Scale = C), the engine returns 77 °F (Fahrenheit Equivalent). Alongside that headline metric, it reports Celsius (°C): 25 °C and Kelvin (K): 298.15 K."
    },
    {
      "question": "Sensitivity check for Thermodynamic Temperature Scale Converter (°C, °F, K, °R): moving Temperature from 25 to 31.25.",
      "answer": "Holding other Thermodynamic Temperature Scale Converter (°C, °F, K, °R) fields at their baseline values and changing Temperature from 25 to 31.25 shifts the primary output from 77 °F to 88.25 °F. Testing Temperature alongside Input Scale shows how sensitive fahrenheit equivalent is across realistic scenarios."
    },
    {
      "question": "Before relying on Thermodynamic Temperature Scale Converter (°C, °F, K, °R) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Temperature (-500 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Thermodynamic Temperature Scale Converter (°C, °F, K, °R) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "fluid-liquid-volume-capacity-converter": [
    {
      "question": "Inside the Fluid & Liquid Volume Capacity Converter (L, mL, US & UK Gallons, m³), how is Metric Liters evaluated from baseline values?",
      "answer": "The Fluid & Liquid Volume Capacity Converter (L, mL, US & UK Gallons, m³) evaluates 1 US Gal = 3.785411784 L | 1 UK Imperial Gal = 4.54609 L | 1 m³ = 1,000 L. With default inputs (Volume = 10, From Unit = us_gal), the engine returns 37.85412 Liters (L) (Metric Liters). Alongside that headline metric, it reports US Gallons: 10 and UK Imperial Gallons: 8.32674."
    },
    {
      "question": "Sensitivity check for Fluid & Liquid Volume Capacity Converter (L, mL, US & UK Gallons, m³): moving Volume from 10 to 12.5.",
      "answer": "Holding other Fluid & Liquid Volume Capacity Converter (L, mL, US & UK Gallons, m³) fields at their baseline values and changing Volume from 10 to 12.5 shifts the primary output from 37.85412 Liters (L) to 47.31765 Liters (L). Testing Volume alongside From Unit shows how sensitive metric liters is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Fluid & Liquid Volume Capacity Converter (L, mL, US & UK Gallons, m³)?",
      "answer": "Valid numeric bounds include Volume (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Fluid & Liquid Volume Capacity Converter (L, mL, US & UK Gallons, m³) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "land-floor-area-hectare-acre-converter": [
    {
      "question": "Inside the Land & Floor Area Converter (ft², m², Acres, Hectares, km², mi²), how is Hectares Equivalent evaluated from baseline values?",
      "answer": "The Land & Floor Area Converter (ft², m², Acres, Hectares, km², mi²) evaluates 1 Acre = 43,560 ft² = 4,046.8564224 m² | 1 Hectare = 10,000 m² = 2.4710538 Acres. With default inputs (Area Value = 5, From Unit = acre), the engine returns 2.02343 Hectares (ha) (Hectares Equivalent). Alongside that headline metric, it reports Acres: 5 and Square Meters (m²): 20234.28211."
    },
    {
      "question": "Changing Area Value to 6.25: what happens to Land & Floor Area Converter (ft², m², Acres, Hectares, km², mi²)?",
      "answer": "Holding other Land & Floor Area Converter (ft², m², Acres, Hectares, km², mi²) fields at their baseline values and changing Area Value from 5 to 6.25 shifts the primary output from 2.02343 Hectares (ha) to 2.52929 Hectares (ha). Testing Area Value alongside From Unit shows how sensitive hectares equivalent is across realistic scenarios."
    },
    {
      "question": "Where do the Land & Floor Area Converter (ft², m², Acres, Hectares, km², mi²) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Area Value (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Land & Floor Area Converter (ft², m², Acres, Hectares, km², mi²) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "velocity-knot-mach-speed-converter": [
    {
      "question": "Calculate Speed & Velocity Converter (mph, km/h, m/s, Knots, Sea-Level Mach): what formula and default inputs drive the primary output?",
      "answer": "The Speed & Velocity Converter (mph, km/h, m/s, Knots, Sea-Level Mach) evaluates 1 Knot = 1.852 km/h = 0.514444 m/s | Mach 1 (15°C ISA) = 340.29 m/s. With default inputs (Speed = 450, From Unit = knots), the engine returns 833.4 km/h (Kilometers per Hour). Alongside that headline metric, it reports Miles per Hour (mph): 517.85 and Meters per Second (m/s): 231.5."
    },
    {
      "question": "Changing Speed to 562.5: what happens to Speed & Velocity Converter (mph, km/h, m/s, Knots, Sea-Level Mach)?",
      "answer": "Holding other Speed & Velocity Converter (mph, km/h, m/s, Knots, Sea-Level Mach) fields at their baseline values and changing Speed from 450 to 562.5 shifts the primary output from 833.4 km/h to 1041.75 km/h. Testing Speed alongside From Unit shows how sensitive kilometers per hour is across realistic scenarios."
    },
    {
      "question": "Where do the Speed & Velocity Converter (mph, km/h, m/s, Knots, Sea-Level Mach) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Speed (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Speed & Velocity Converter (mph, km/h, m/s, Knots, Sea-Level Mach) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "pressure-bar-psi-pascal-converter": [
    {
      "question": "What value does Pressure & Vacuum Converter (bar, PSI, kPa, atm, mmHg / Torr) return for the baseline scenario?",
      "answer": "The Pressure & Vacuum Converter (bar, PSI, kPa, atm, mmHg / Torr) evaluates 1 atm = 101.325 kPa = 1.01325 bar = 14.6959 psi = 760 mmHg. With default inputs (Pressure = 35, From Unit = psi), the engine returns 241.317 kPa (Kilopascals (kPa)). Alongside that headline metric, it reports Bar: 2.41317 and PSI: 35."
    },
    {
      "question": "Changing Pressure to 43.75: what happens to Pressure & Vacuum Converter (bar, PSI, kPa, atm, mmHg / Torr)?",
      "answer": "Holding other Pressure & Vacuum Converter (bar, PSI, kPa, atm, mmHg / Torr) fields at their baseline values and changing Pressure from 35 to 43.75 shifts the primary output from 241.317 kPa to 301.646 kPa. Testing Pressure alongside From Unit shows how sensitive kilopascals (kpa) is across realistic scenarios."
    },
    {
      "question": "Before relying on Pressure & Vacuum Converter (bar, PSI, kPa, atm, mmHg / Torr) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Pressure (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Pressure & Vacuum Converter (bar, PSI, kPa, atm, mmHg / Torr) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "power-watt-horsepower-btu-converter": [
    {
      "question": "Explain the Mechanical & Thermal Power Converter (W, kW, Mech/Metric HP, BTU/hr, Ton) equation and its worked default output.",
      "answer": "The Mechanical & Thermal Power Converter (W, kW, Mech/Metric HP, BTU/hr, Ton) evaluates 1 Mechanical HP = 745.69987 W | 1 kW = 3,412.14 BTU/hr | 1 Cooling Ton = 12,000 BTU/hr. With default inputs (Power = 150, From Unit = hp), the engine returns 111.855 kW (Kilowatts (kW)). Alongside that headline metric, it reports Watts (W): 111854.98074 and Mechanical HP: 150."
    },
    {
      "question": "If Power changes from 150 to 187.5, how does Mechanical & Thermal Power Converter (W, kW, Mech/Metric HP, BTU/hr, Ton) shift?",
      "answer": "Holding other Mechanical & Thermal Power Converter (W, kW, Mech/Metric HP, BTU/hr, Ton) fields at their baseline values and changing Power from 150 to 187.5 shifts the primary output from 111.855 kW to 139.819 kW. Testing Power alongside From Unit shows how sensitive kilowatts (kw) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Mechanical & Thermal Power Converter (W, kW, Mech/Metric HP, BTU/hr, Ton)?",
      "answer": "Valid numeric bounds include Power (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Mechanical & Thermal Power Converter (W, kW, Mech/Metric HP, BTU/hr, Ton) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "torque-newton-meter-ft-lb-converter": [
    {
      "question": "Using Torque & Moment Converter (N·m, lb-ft, lb-in, kgf·m) defaults, what result does the governing formula produce?",
      "answer": "The Torque & Moment Converter (N·m, lb-ft, lb-in, kgf·m) evaluates 1 lb·ft = 1.35581795 N·m | 1 N·m = 8.8507458 lb·in. With default inputs (Torque = 100, From Unit = ftlb), the engine returns 135.582 N·m (Newton-Meters). Alongside that headline metric, it reports Pound-Feet (lb·ft): 100 and Pound-Inches (lb·in): 1200."
    },
    {
      "question": "Changing Torque to 125: what happens to Torque & Moment Converter (N·m, lb-ft, lb-in, kgf·m)?",
      "answer": "Holding other Torque & Moment Converter (N·m, lb-ft, lb-in, kgf·m) fields at their baseline values and changing Torque from 100 to 125 shifts the primary output from 135.582 N·m to 169.477 N·m. Testing Torque alongside From Unit shows how sensitive newton-meters is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Torque & Moment Converter (N·m, lb-ft, lb-in, kgf·m)?",
      "answer": "Valid numeric bounds include Torque (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Torque & Moment Converter (N·m, lb-ft, lb-in, kgf·m) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "force-newton-lbf-dyne-converter": [
    {
      "question": "Explain the Force & Thrust Converter (Newtons, kN, Pound-Force lbf, kgf, Dynes) equation and its worked default output.",
      "answer": "The Force & Thrust Converter (Newtons, kN, Pound-Force lbf, kgf, Dynes) evaluates 1 lbf = 4.4482216 N | 1 kgf = 9.80665 N | 1 N = 10⁵ dynes. With default inputs (Force = 500, From Unit = lbf), the engine returns 2224.11081 Newtons (N) (SI Newtons). Alongside that headline metric, it reports Kilonewtons (kN): 2.2241 and Pound-Force (lbf): 500."
    },
    {
      "question": "Changing Force to 625: what happens to Force & Thrust Converter (Newtons, kN, Pound-Force lbf, kgf, Dynes)?",
      "answer": "Holding other Force & Thrust Converter (Newtons, kN, Pound-Force lbf, kgf, Dynes) fields at their baseline values and changing Force from 500 to 625 shifts the primary output from 2224.11081 Newtons (N) to 2780.13851 Newtons (N). Testing Force alongside From Unit shows how sensitive si newtons is across realistic scenarios."
    },
    {
      "question": "Before relying on Force & Thrust Converter (Newtons, kN, Pound-Force lbf, kgf, Dynes) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Force (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Force & Thrust Converter (Newtons, kN, Pound-Force lbf, kgf, Dynes) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "angle-degree-radian-gradian-mil-converter": [
    {
      "question": "Using Angle Converter (Degrees, Radians, Gradians, NATO Mils, Arcminutes) defaults, what result does the governing formula produce?",
      "answer": "The Angle Converter (Degrees, Radians, Gradians, NATO Mils, Arcminutes) evaluates 180° = π rad = 200 gon = 3,200 NATO mils = 10,800′. With default inputs (Angle = 45, From Unit = deg), the engine returns 0.785398 radians (Radians Equivalent). Alongside that headline metric, it reports Degrees (°): 45 and Gradians (gon): 50."
    },
    {
      "question": "Changing Angle to 56.25: what happens to Angle Converter (Degrees, Radians, Gradians, NATO Mils, Arcminutes)?",
      "answer": "Holding other Angle Converter (Degrees, Radians, Gradians, NATO Mils, Arcminutes) fields at their baseline values and changing Angle from 45 to 56.25 shifts the primary output from 0.785398 radians to 0.981748 radians. Testing Angle alongside From Unit shows how sensitive radians equivalent is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Angle Converter (Degrees, Radians, Gradians, NATO Mils, Arcminutes)?",
      "answer": "Valid numeric bounds include Angle (-1000000000 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Angle Converter (Degrees, Radians, Gradians, NATO Mils, Arcminutes) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "frequency-hz-rpm-rad-per-sec-converter": [
    {
      "question": "Inside the Frequency & Angular Velocity Converter (Hz, kHz, MHz, GHz, RPM, rad/s), how is Hertz (Cycles/sec) evaluated from baseline values?",
      "answer": "The Frequency & Angular Velocity Converter (Hz, kHz, MHz, GHz, RPM, rad/s) evaluates 1 Hz = 60 RPM = 2π rad/s | Period T = 1 / f. With default inputs (Frequency / Speed = 1800, From Unit = rpm), the engine returns 30 Hz (Hertz (Cycles/sec)). Alongside that headline metric, it reports RPM: 1800 and Angular Velocity (rad/s): 188.49556."
    },
    {
      "question": "Compare Frequency & Angular Velocity Converter (Hz, kHz, MHz, GHz, RPM, rad/s) output at 1800 versus 2250 for Frequency / Speed.",
      "answer": "Holding other Frequency & Angular Velocity Converter (Hz, kHz, MHz, GHz, RPM, rad/s) fields at their baseline values and changing Frequency / Speed from 1800 to 2250 shifts the primary output from 30 Hz to 37.5 Hz. Testing Frequency / Speed alongside From Unit shows how sensitive hertz (cycles/sec) is across realistic scenarios."
    },
    {
      "question": "Before relying on Frequency & Angular Velocity Converter (Hz, kHz, MHz, GHz, RPM, rad/s) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Frequency / Speed (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Frequency & Angular Velocity Converter (Hz, kHz, MHz, GHz, RPM, rad/s) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "network-bandwidth-data-rate-converter": [
    {
      "question": "Under default settings, what Real-World Download Speed does Network Bandwidth & Transfer Speed Converter (Mbps, Gbps, MB/s, MiB/s) yield?",
      "answer": "The Network Bandwidth & Transfer Speed Converter (Mbps, Gbps, MB/s, MiB/s) evaluates 1 Byte/s = 8 bits/s | Decimal SI 10³ vs Binary IEC MiB/s 2²⁰. With default inputs (Speed = 1000, From Unit = mbps, Reference File Size (for Transfer Time) = 50 GB), the engine returns 125 MB/s (Decimal) (Real-World Download Speed). Alongside that headline metric, it reports Mebibytes/sec (MiB/s): 119.21 and Mbps: 1000."
    },
    {
      "question": "Compare Network Bandwidth & Transfer Speed Converter (Mbps, Gbps, MB/s, MiB/s) output at 1000 versus 1250 for Speed.",
      "answer": "Holding other Network Bandwidth & Transfer Speed Converter (Mbps, Gbps, MB/s, MiB/s) fields at their baseline values and changing Speed from 1000 to 1250 shifts the primary output from 125 MB/s (Decimal) to 156.25 MB/s (Decimal). Testing Speed alongside From Unit shows how sensitive real-world download speed is across realistic scenarios."
    },
    {
      "question": "Before relying on Network Bandwidth & Transfer Speed Converter (Mbps, Gbps, MB/s, MiB/s) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Speed (0 to 1B+) and Reference File Size (for Transfer Time) (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Network Bandwidth & Transfer Speed Converter (Mbps, Gbps, MB/s, MiB/s) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "luminance-lux-footcandle-lumen-converter": [
    {
      "question": "Under default settings, what Foot-Candles Equivalent does Illuminance Converter (Lux, Foot-Candles, Lumens/m² & Area Lumens) yield?",
      "answer": "The Illuminance Converter (Lux, Foot-Candles, Lumens/m² & Area Lumens) evaluates 1 Foot-Candle (fc) = 10.76391 Lux (lm/m²) | Lumens = Lux × Area (m²). With default inputs (Illuminance Level = 500, From Unit = lux, Target Surface Area = 20 m²), the engine returns 46.45 foot-candles (fc) (Foot-Candles Equivalent). Alongside that headline metric, it reports Lux (lm/m²): 500 and Required Delivered Lumens: 10000 lm."
    },
    {
      "question": "Changing Illuminance Level to 625: what happens to Illuminance Converter (Lux, Foot-Candles, Lumens/m² & Area Lumens)?",
      "answer": "Holding other Illuminance Converter (Lux, Foot-Candles, Lumens/m² & Area Lumens) fields at their baseline values and changing Illuminance Level from 500 to 625 shifts the primary output from 46.45 foot-candles (fc) to 58.06 foot-candles (fc). Testing Illuminance Level alongside From Unit shows how sensitive foot-candles equivalent is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Illuminance Converter (Lux, Foot-Candles, Lumens/m² & Area Lumens)?",
      "answer": "Valid numeric bounds include Illuminance Level (0 to 1B+) and Target Surface Area (0.01 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Illuminance Converter (Lux, Foot-Candles, Lumens/m² & Area Lumens) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "radiation-sievert-rem-becquerel-converter": [
    {
      "question": "Using Ionizing Radiation Dose & Activity Converter (Sv, mSv, rem, Gy, Bq, Ci) defaults, what result does the governing formula produce?",
      "answer": "The Ionizing Radiation Dose & Activity Converter (Sv, mSv, rem, Gy, Bq, Ci) evaluates 1 Sv = 100 rem | 1 mSv = 100 mrem = 1,000 µSv | 1 Ci = 3.7×10¹⁰ Bq. With default inputs (Dose / Activity = 2.4, From Unit = msv), the engine returns 240 mrem (Millirem (mrem) Equivalent). Alongside that headline metric, it reports Millisieverts (mSv): 2.4 and Microsieverts (µSv): 2400."
    },
    {
      "question": "If Dose / Activity changes from 2.4 to 3, how does Ionizing Radiation Dose & Activity Converter (Sv, mSv, rem, Gy, Bq, Ci) shift?",
      "answer": "Holding other Ionizing Radiation Dose & Activity Converter (Sv, mSv, rem, Gy, Bq, Ci) fields at their baseline values and changing Dose / Activity from 2.4 to 3 shifts the primary output from 240 mrem to 300 mrem. Testing Dose / Activity alongside From Unit shows how sensitive millirem (mrem) equivalent is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Ionizing Radiation Dose & Activity Converter (Sv, mSv, rem, Gy, Bq, Ci)?",
      "answer": "Valid numeric bounds include Dose / Activity (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Ionizing Radiation Dose & Activity Converter (Sv, mSv, rem, Gy, Bq, Ci) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "dynamic-kinematic-viscosity-converter": [
    {
      "question": "Inside the Dynamic & Kinematic Viscosity Converter (Pa·s, cP, cSt, St, m²/s), how is Dynamic Viscosity (cP) evaluated from baseline values?",
      "answer": "The Dynamic & Kinematic Viscosity Converter (Pa·s, cP, cSt, St, m²/s) evaluates 1 Pa·s = 1,000 cP | 1 cSt = 1 mm²/s = 10⁻⁶ m²/s | ν = μ / ρ. With default inputs (Viscosity = 10, From Unit = cp, Fluid Density (ρ for μ ↔ ν) = 1000 kg/m³), the engine returns 10 cP (mPa·s) (Dynamic Viscosity (cP)). Alongside that headline metric, it reports Pascal-seconds (Pa·s): 0.01 and Centistokes (cSt): 10."
    },
    {
      "question": "Sensitivity check for Dynamic & Kinematic Viscosity Converter (Pa·s, cP, cSt, St, m²/s): moving Viscosity from 10 to 12.5.",
      "answer": "Holding other Dynamic & Kinematic Viscosity Converter (Pa·s, cP, cSt, St, m²/s) fields at their baseline values and changing Viscosity from 10 to 12.5 shifts the primary output from 10 cP (mPa·s) to 12.5 cP (mPa·s). Testing Viscosity alongside From Unit shows how sensitive dynamic viscosity (cp) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Dynamic & Kinematic Viscosity Converter (Pa·s, cP, cSt, St, m²/s)?",
      "answer": "Valid numeric bounds include Viscosity (0 to 1B+) and Fluid Density (ρ for μ ↔ ν) (1 to 30000); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Dynamic & Kinematic Viscosity Converter (Pa·s, cP, cSt, St, m²/s) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "density-kg-m3-lb-ft3-api-converter": [
    {
      "question": "Using Density, Specific Gravity & Petroleum °API Gravity defaults, what result does the governing formula produce?",
      "answer": "The Density, Specific Gravity & Petroleum °API Gravity Converter evaluates SG = ρ / 1,000 kg/m³ | °API = (141.5 / SG) − 131.5 | 1 g/cm³ = 62.42796 lb/ft³. With default inputs (Density / Gravity Value = 850, Input Scale = kgm3), the engine returns 850 kg/m³ (SI Density). Alongside that headline metric, it reports Specific Gravity (g/cm³): 0.85 and lb/ft³: 53.064."
    },
    {
      "question": "Changing Density / Gravity Value to 1062.5: what happens to Density, Specific Gravity & Petroleum °API Gravity Converter?",
      "answer": "Holding other Density, Specific Gravity & Petroleum °API Gravity fields at their baseline values and changing Density / Gravity Value from 850 to 1062.5 shifts the primary output from 850 kg/m³ to 1062.5 kg/m³. Testing Density / Gravity Value alongside Input Scale shows how sensitive si density is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Density, Specific Gravity & Petroleum °API Gravity Converter?",
      "answer": "Valid numeric bounds include Density / Gravity Value (0.01 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Density, Specific Gravity & Petroleum °API Gravity output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "flow-rate-lpm-gpm-cfm-converter": [
    {
      "question": "What value does Volumetric Flow Rate Converter (L/min, US GPM, CFM, m³/h, L/s) return for the baseline scenario?",
      "answer": "The Volumetric Flow Rate Converter (L/min, US GPM, CFM, m³/h, L/s) evaluates 1 US GPM = 3.78541 L/min | 1 CFM = 28.31685 L/min | 1 m³/h = 16.6667 L/min. With default inputs (Flow Rate = 15, From Unit = gpm), the engine returns 56.781 L/min (Liters per Minute). Alongside that headline metric, it reports US GPM: 15 and CFM (ft³/min): 2.005."
    },
    {
      "question": "Changing Flow Rate to 18.75: what happens to Volumetric Flow Rate Converter (L/min, US GPM, CFM, m³/h, L/s)?",
      "answer": "Holding other Volumetric Flow Rate Converter (L/min, US GPM, CFM, m³/h, L/s) fields at their baseline values and changing Flow Rate from 15 to 18.75 shifts the primary output from 56.781 L/min to 70.976 L/min. Testing Flow Rate alongside From Unit shows how sensitive liters per minute is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Volumetric Flow Rate Converter (L/min, US GPM, CFM, m³/h, L/s)?",
      "answer": "Valid numeric bounds include Flow Rate (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Volumetric Flow Rate Converter (L/min, US GPM, CFM, m³/h, L/s) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "electric-charge-ampere-hour-coulomb-converter": [
    {
      "question": "Under default settings, what SI Electric Charge does Electric Charge & Battery Capacity Converter (Ah, mAh, Coulombs, Wh) yield?",
      "answer": "The Electric Charge & Battery Capacity Converter (Ah, mAh, Coulombs, Wh) evaluates 1 Ah = 3,600 Coulombs (A·s) = 1,000 mAh | Wh = Ah × Voltage. With default inputs (Charge / Capacity = 5000, From Unit = mah, Nominal Battery Voltage (for Wh) = 3.7 V), the engine returns 18000 Coulombs (C) (SI Electric Charge). Alongside that headline metric, it reports Ampere-Hours (Ah): 5 and Milliampere-Hours (mAh): 5000."
    },
    {
      "question": "Changing Charge / Capacity to 6250: what happens to Electric Charge & Battery Capacity Converter (Ah, mAh, Coulombs, Wh)?",
      "answer": "Holding other Electric Charge & Battery Capacity Converter (Ah, mAh, Coulombs, Wh) fields at their baseline values and changing Charge / Capacity from 5000 to 6250 shifts the primary output from 18000 Coulombs (C) to 22500 Coulombs (C). Testing Charge / Capacity alongside From Unit shows how sensitive si electric charge is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Electric Charge & Battery Capacity Converter (Ah, mAh, Coulombs, Wh)?",
      "answer": "Valid numeric bounds include Charge / Capacity (0 to 1B+) and Nominal Battery Voltage (for Wh) (0.1 to 10000); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Electric Charge & Battery Capacity Converter (Ah, mAh, Coulombs, Wh) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "magnetic-flux-tesla-gauss-weber-converter": [
    {
      "question": "Using Magnetic Flux & Density Converter (Tesla, mT, Gauss, Weber, Maxwell) defaults, what result does the governing formula produce?",
      "answer": "The Magnetic Flux & Density Converter (Tesla, mT, Gauss, Weber, Maxwell) evaluates 1 Tesla = 10,000 Gauss = 1 Wb/m² | 1 Weber = 10⁸ Maxwells. With default inputs (Magnetic Field / Flux = 1.5, From Unit = tesla), the engine returns 15000 Gauss (G) (Gauss (CGS Density)). Alongside that headline metric, it reports Tesla (T): 1.5 and Millitesla (mT): 1500."
    },
    {
      "question": "Compare Magnetic Flux & Density Converter (Tesla, mT, Gauss, Weber, Maxwell) output at 1.5 versus 1.88 for Magnetic Field / Flux.",
      "answer": "Holding other Magnetic Flux & Density Converter (Tesla, mT, Gauss, Weber, Maxwell) fields at their baseline values and changing Magnetic Field / Flux from 1.5 to 1.88 shifts the primary output from 15000 Gauss (G) to 18800 Gauss (G). Testing Magnetic Field / Flux alongside From Unit shows how sensitive gauss (cgs density) is across realistic scenarios."
    },
    {
      "question": "Where do the Magnetic Flux & Density Converter (Tesla, mT, Gauss, Weber, Maxwell) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Magnetic Field / Flux (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Magnetic Flux & Density Converter (Tesla, mT, Gauss, Weber, Maxwell) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "typography-px-rem-pt-dpi-converter": [
    {
      "question": "Calculate CSS & Print Typography Converter (px, rem, em, pt, mm @ 96 CSS DPI): what formula and default inputs drive the primary output?",
      "answer": "The CSS & Print Typography Converter (px, rem, em, pt, mm @ 96 CSS DPI) evaluates rem = px / BaseFontPx | 1 in = 96 CSS px = 72 Print pt (so 1 pt = 4/3 px). With default inputs (Size Value = 24, From Unit = px, Root HTML Font Size = 16 px), the engine returns 1.5 rem (REM (vs 16px root)). Alongside that headline metric, it reports CSS Pixels (px): 24 px and Print Points (pt): 18 pt."
    },
    {
      "question": "Compare CSS & Print Typography Converter (px, rem, em, pt, mm @ 96 CSS DPI) output at 24 versus 30 for Size Value.",
      "answer": "Holding other CSS & Print Typography Converter (px, rem, em, pt, mm @ 96 CSS DPI) fields at their baseline values and changing Size Value from 24 to 30 shifts the primary output from 1.5 rem to 1.875 rem. Testing Size Value alongside From Unit shows how sensitive rem (vs 16px root) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the CSS & Print Typography Converter (px, rem, em, pt, mm @ 96 CSS DPI)?",
      "answer": "Valid numeric bounds include Size Value (0.1 to 1000000) and Root HTML Font Size (6 to 100); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed CSS & Print Typography Converter (px, rem, em, pt, mm @ 96 CSS DPI) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "clothing-shoe-size-us-uk-eu-converter": [
    {
      "question": "Inside the International Shoe Size Converter (US Men/Women, UK, EU, Foot Length cm/in), how is European Size (ISO Approx) evaluated from baseline values?",
      "answer": "The International Shoe Size Converter (US Men/Women, UK, EU, Foot Length cm/in) evaluates EU ≈ (Foot_cm + 1.5 cm last allowance) × 1.5 | UK ≈ 3 × Last_in − 25 (Adult). With default inputs (Foot Length (Heel to Toe) = 26.5 cm, US Sizing Track = mens), the engine returns 42 EU Size (European Size (ISO Approx)). Alongside that headline metric, it reports US Men’s Size: 9.5 and US Women’s Size: 11."
    },
    {
      "question": "Sensitivity check for International Shoe Size Converter (US Men/Women, UK, EU, Foot Length cm/in): moving Foot Length (Heel to Toe) from 26.5 cm to 33.13 cm.",
      "answer": "Holding other International Shoe Size Converter (US Men/Women, UK, EU, Foot Length cm/in) fields at their baseline values and changing Foot Length (Heel to Toe) from 26.5 cm to 33.13 cm shifts the primary output from 42 EU Size to 52 EU Size. Testing Foot Length (Heel to Toe) alongside US Sizing Track shows how sensitive european size (iso approx) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for International Shoe Size Converter (US Men/Women, UK, EU, Foot Length cm/in)?",
      "answer": "Valid numeric bounds include Foot Length (Heel to Toe) (15 to 36); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed International Shoe Size Converter (US Men/Women, UK, EU, Foot Length cm/in) output. Primary reference: NIST Guide for the Use of the International System of Units (SP 811) (NIST, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "gold-karat-fineness-purity-converter": [
    {
      "question": "Calculate Gold Karat, Millesimal Fineness & Pure Melt Weight: what formula and default inputs drive the primary output?",
      "answer": "The Gold Karat, Millesimal Fineness & Pure Melt Weight Converter evaluates Purity % = (Karat / 24) × 100 | Fineness = round((Karat / 24) × 1000). With default inputs (Gold Karat (0–24K) = 18 K, Gross Jewelry Weight = 20 g, 24K Gold Spot Price ($/troy oz) = $2650), the engine returns 75 % Pure Gold (18K Gold Purity (Fineness 750)). Alongside that headline metric, it reports Millesimal Hallmark: 750 and Fine Gold Mass: 15 g (0.4823 ozt)."
    },
    {
      "question": "Changing Gold Karat (0–24K) to 22.5 K: what happens to Gold Karat, Millesimal Fineness & Pure Melt Weight Converter?",
      "answer": "Holding other Gold Karat, Millesimal Fineness & Pure Melt Weight fields at their baseline values and changing Gold Karat (0–24K) from 18 K to 22.5 K shifts the primary output from 75 % Pure Gold to 93.75 % Pure Gold. Testing Gold Karat (0–24K) alongside Gross Jewelry Weight shows how sensitive 18k gold purity (fineness 750) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Gold Karat, Millesimal Fineness & Pure Melt Weight Converter?",
      "answer": "Valid numeric bounds include Gold Karat (0–24K) (0.1 to 24) and Gross Jewelry Weight (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Gold Karat, Millesimal Fineness & Pure Melt Weight output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "parts-per-million-ppm-percent-converter": [
    {
      "question": "What value does PPM, PPB, Percent & Water mg/L Concentration Converter return for the baseline scenario?",
      "answer": "The PPM, PPB, Percent & Water mg/L Concentration Converter evaluates 1% = 10,000 ppm = 10,000,000 ppb | 1 ppm ≈ 1 mg/L (dilute aqueous). With default inputs (Concentration Value = 250, From Unit = ppm), the engine returns 0.025 % (Percentage (%)). Alongside that headline metric, it reports PPM (mg/L aqueous): 250 and PPB (µg/L aqueous): 250000."
    },
    {
      "question": "Sensitivity check for PPM, PPB, Percent & Water mg/L Concentration: moving Concentration Value from 250 to 312.5.",
      "answer": "Holding other PPM, PPB, Percent & Water mg/L Concentration fields at their baseline values and changing Concentration Value from 250 to 312.5 shifts the primary output from 0.025 % to 0.03125 %. Testing Concentration Value alongside From Unit shows how sensitive percentage (%) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for PPM, PPB, Percent & Water mg/L Concentration?",
      "answer": "Valid numeric bounds include Concentration Value (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed PPM, PPB, Percent & Water mg/L Concentration output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "blood-sugar-mgdl-mmol-lipid-converter": [
    {
      "question": "Explain the Blood Glucose & Lipid Panel Converter (mg/dL ↔ mmol/L) equation and its worked default output.",
      "answer": "The Blood Glucose & Lipid Panel Converter (mg/dL ↔ mmol/L) evaluates Glucose: mmol/L = mg/dL ÷ 18.016 | Cholesterol: ÷ 38.67 | Triglycerides: ÷ 88.57. With default inputs (Lab Analyte = glucose, Conversion Direction = to_si, Lab Value = 110), the engine returns 6.11 mmol/L (Converted Glucose). Alongside that headline metric, it reports Conversion Factor: 18.016 and Direction: US → SI."
    },
    {
      "question": "If Lab Value changes from 110 to 137.5, how does Blood Glucose & Lipid Panel Converter (mg/dL ↔ mmol/L) shift?",
      "answer": "Holding other Blood Glucose & Lipid Panel Converter (mg/dL ↔ mmol/L) fields at their baseline values and changing Lab Value from 110 to 137.5 shifts the primary output from 6.11 mmol/L to 7.63 mmol/L. Testing Lab Value alongside Conversion Direction shows how sensitive converted glucose is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Blood Glucose & Lipid Panel Converter (mg/dL ↔ mmol/L)?",
      "answer": "Valid numeric bounds include Lab Value (0.01 to 10000); out-of-range or non-finite entries are rejected before evaluation. Intermediate calculations use IEEE 754 64-bit floating-point arithmetic prior to rounding the displayed Blood Glucose & Lipid Panel Converter (mg/dL ↔ mmol/L) output. Primary reference: NIST Handbook 44 & SI Brochure Unit Conversion Factors (National Institute of Standards and Technology (NIST), https://www.nist.gov/pml/owm/metric-si/si-units)."
    }
  ],
  "drywall-sheetrock-estimator-calculator": [
    {
      "question": "Inside the Drywall Sheetrock, Joint Compound & Screws Estimator Calculator, how is Sheets (32 ft² each) evaluated from baseline values?",
      "answer": "The Drywall Sheetrock, Joint Compound & Screws Estimator Calculator evaluates Sheets = ceil((WallArea + CeilingArea − Openings) × (1 + Waste%) ÷ SheetSqFt). With default inputs (Total Wall Length / Perimeter = 64 ft, Ceiling Height = 9 ft, Ceiling Drywall Area (0 if excluded) = 240 ft²), the engine returns 27 Drywall Sheets (Sheets (32 ft² each)). Alongside that headline metric, it reports Net Coverage Area: 771 ft² and Joint Compound Needed: 40.9 gal."
    },
    {
      "question": "Changing Total Wall Length / Perimeter to 80 ft: what happens to Drywall Sheetrock, Joint Compound & Screws Estimator Calculator?",
      "answer": "Holding other Drywall Sheetrock, Joint Compound & Screws Estimator fields at their baseline values and changing Total Wall Length / Perimeter from 64 ft to 80 ft shifts the primary output from 27 Drywall Sheets to 32 Drywall Sheets. Testing Total Wall Length / Perimeter alongside Ceiling Height shows how sensitive sheets (32 ft² each) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Drywall Sheetrock, Joint Compound & Screws Estimator?",
      "answer": "Valid numeric bounds include Total Wall Length / Perimeter (4 to 10000) and Ceiling Height (6 to 30); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Drywall Sheetrock, Joint Compound & Screws Estimator figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "lumber-board-feet-framing-calculator": [
    {
      "question": "Using Lumber Board Feet (BF) & Cost Estimator defaults, what result does the governing formula produce?",
      "answer": "The Lumber Board Feet (BF) & Cost Estimator Calculator evaluates Board Feet = (Thickness_in × Width_in × Length_ft × Qty) ÷ 12. With default inputs (Nominal Thickness = 2 in, Nominal Width = 6 in, Board Length = 12 ft), the engine returns 480 Board Feet (BF) (Total Lumber Volume). Alongside that headline metric, it reports Board Feet per Piece: 12 BF and Linear Feet: 480 LF."
    },
    {
      "question": "Compare Lumber Board Feet (BF) & Cost Estimator output at 2 in versus 2.5 in for Nominal Thickness.",
      "answer": "Holding other Lumber Board Feet (BF) & Cost Estimator fields at their baseline values and changing Nominal Thickness from 2 in to 2.5 in shifts the primary output from 480 Board Feet (BF) to 600 Board Feet (BF). Testing Nominal Thickness alongside Nominal Width shows how sensitive total lumber volume is across realistic scenarios."
    },
    {
      "question": "Before relying on Lumber Board Feet (BF) & Cost Estimator figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Nominal Thickness (0.25 to 48) and Nominal Width (0.5 to 48); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Lumber Board Feet (BF) & Cost Estimator figures in the field. Primary reference: Roof Pitch — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Roof_pitch)."
    }
  ],
  "deck-joist-boards-estimator-calculator": [
    {
      "question": "Calculate Decking Boards, Joists & Fastener Estimator: what formula and default inputs drive the primary output?",
      "answer": "The Decking Boards, Joists & Fastener Estimator Calculator evaluates Deck Boards = ceil(Span ÷ (BoardWidth + Gap)) × Rows | Joists = floor(Length ÷ Spacing) + 1. With default inputs (Deck Length (Along House) = 20 ft, Deck Depth (Outward) = 12 ft, Actual Deck Board Width = 5.5 in), the engine returns 563 Linear Feet (Total Decking Board Linear Feet). Alongside that headline metric, it reports 12-ft Deck Boards Equivalent: 47 boards and Joists Required: 16 joists @ 16\" OC."
    },
    {
      "question": "Sensitivity check for Decking Boards, Joists & Fastener Estimator: moving Deck Length (Along House) from 20 ft to 25 ft.",
      "answer": "Holding other Decking Boards, Joists & Fastener Estimator fields at their baseline values and changing Deck Length (Along House) from 20 ft to 25 ft shifts the primary output from 563 Linear Feet to 704 Linear Feet. Testing Deck Length (Along House) alongside Deck Depth (Outward) shows how sensitive total decking board linear feet is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Decking Boards, Joists & Fastener Estimator?",
      "answer": "Valid numeric bounds include Deck Length (Along House) (2 to 500) and Deck Depth (Outward) (2 to 200); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Decking Boards, Joists & Fastener Estimator figures in the field. Primary reference: Roof Pitch — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Roof_pitch)."
    }
  ],
  "fence-posts-pickets-concrete-calculator": [
    {
      "question": "What value does Wood Fence Posts, Rails, Pickets & Concrete Bag Calculator return for the baseline scenario?",
      "answer": "The Wood Fence Posts, Rails, Pickets & Concrete Bag Calculator evaluates Posts = ceil(Perimeter ÷ PostSpacing) + 1 | Pickets = ceil(TotalInches ÷ PicketWidth). With default inputs (Total Fence Run = 160 ft, Post Spacing (OC) = 8 ft, Picket Width = 5.5 in), the engine returns 21 4×4 Posts (Total Fence Posts Required). Alongside that headline metric, it reports Pickets (+5% spare): 367 pickets and Horizontal 2×4 Rails: 60 rails (20 bays)."
    },
    {
      "question": "Compare Wood Fence Posts, Rails, Pickets & Concrete Bag output at 160 ft versus 200 ft for Total Fence Run.",
      "answer": "Holding other Wood Fence Posts, Rails, Pickets & Concrete Bag fields at their baseline values and changing Total Fence Run from 160 ft to 200 ft shifts the primary output from 21 4×4 Posts to 26 4×4 Posts. Testing Total Fence Run alongside Post Spacing (OC) shows how sensitive total fence posts required is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Wood Fence Posts, Rails, Pickets & Concrete Bag?",
      "answer": "Valid numeric bounds include Total Fence Run (8 to 50000) and Post Spacing (OC) (4 to 12); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Wood Fence Posts, Rails, Pickets & Concrete Bag figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "wallpaper-rolls-pattern-repeat-calculator": [
    {
      "question": "Using Wallpaper Rolls & Pattern Match Repeat defaults, what result does the governing formula produce?",
      "answer": "The Wallpaper Rolls & Pattern Match Repeat Calculator evaluates UsableDrops = floor(RollLength ÷ (WallHeight + Repeat + Trim)) | Drops = ceil(Width ÷ RollWidth). With default inputs (Total Wall Width = 42 ft, Wall Height = 9 ft, Roll Width = 20.5 in), the engine returns 9 Rolls (Wallpaper Rolls Required). Alongside that headline metric, it reports Vertical Strips (Drops): 25 strips and Cut Length per Drop: 10.83 ft."
    },
    {
      "question": "Sensitivity check for Wallpaper Rolls & Pattern Match Repeat: moving Total Wall Width from 42 ft to 52.5 ft.",
      "answer": "Holding other Wallpaper Rolls & Pattern Match Repeat fields at their baseline values and changing Total Wall Width from 42 ft to 52.5 ft shifts the primary output from 9 Rolls to 11 Rolls. Testing Total Wall Width alongside Wall Height shows how sensitive wallpaper rolls required is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Wallpaper Rolls & Pattern Match Repeat Calculator?",
      "answer": "Valid numeric bounds include Total Wall Width (1 to 1000) and Wall Height (2 to 30); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Wallpaper Rolls & Pattern Match Repeat figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "carpet-hardwood-flooring-estimator-calculator": [
    {
      "question": "Using Carpet (yd²) & Hardwood Flooring Boxes & Cost Estimator defaults, what result does the governing formula produce?",
      "answer": "The Carpet (yd²) & Hardwood Flooring Boxes & Cost Estimator Calculator evaluates OrderArea = Length × Width × (1 + Waste%) | Carpet_yd² = OrderArea ÷ 9. With default inputs (Room Length = 18 ft, Room Width = 14 ft, Seam / Offcut Waste Allowance = 10 %), the engine returns 277.2 ft² (With Waste) (Total Material Area to Order). Alongside that headline metric, it reports Carpet Square Yards: 30.8 yd² and Hardwood Boxes Required: 14 boxes."
    },
    {
      "question": "Compare Carpet (yd²) & Hardwood Flooring Boxes & Cost Estimator output at 18 ft versus 22.5 ft for Room Length.",
      "answer": "Holding other Carpet (yd²) & Hardwood Flooring Boxes & Cost Estimator fields at their baseline values and changing Room Length from 18 ft to 22.5 ft shifts the primary output from 277.2 ft² (With Waste) to 346.5 ft² (With Waste). Testing Room Length alongside Room Width shows how sensitive total material area to order is across realistic scenarios."
    },
    {
      "question": "Before relying on Carpet (yd²) & Hardwood Flooring Boxes & Cost Estimator figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Room Length (1 to 1000) and Room Width (1 to 1000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Carpet (yd²) & Hardwood Flooring Boxes & Cost Estimator figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "brick-block-mortar-masonry-calculator": [
    {
      "question": "Explain the Brick, Concrete Block (CMU) & Mortar Bag Estimator equation and its worked default output.",
      "answer": "The Brick, Concrete Block (CMU) & Mortar Bag Estimator Calculator evaluates Standard Modular Brick = 6.75 bricks/ft² (⅜\" joint) | Standard 8×8×16 CMU = 1.125 blocks/ft². With default inputs (Wall Length = 30 ft, Wall Height = 8 ft, Masonry Unit = brick), the engine returns 1701 Modular Bricks (Total Masonry Units). Alongside that headline metric, it reports Net Wall Area: 240 ft² and Type N/S Mortar (80-lb bags): 57 bags."
    },
    {
      "question": "Changing Wall Length to 37.5 ft: what happens to Brick, Concrete Block (CMU) & Mortar Bag Estimator Calculator?",
      "answer": "Holding other Brick, Concrete Block (CMU) & Mortar Bag Estimator fields at their baseline values and changing Wall Length from 30 ft to 37.5 ft shifts the primary output from 1701 Modular Bricks to 2127 Modular Bricks. Testing Wall Length alongside Wall Height shows how sensitive total masonry units is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Brick, Concrete Block (CMU) & Mortar Bag Estimator Calculator?",
      "answer": "Valid numeric bounds include Wall Length (1 to 5000) and Wall Height (1 to 200); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Brick, Concrete Block (CMU) & Mortar Bag Estimator figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "asphalt-paving-tonnage-driveway-calculator": [
    {
      "question": "Under default settings, what Hot-Mix Asphalt Tonnage (145 lb/ft³) does Hot-Mix Asphalt Tonnage & Driveway Cost yield?",
      "answer": "The Hot-Mix Asphalt Tonnage & Driveway Cost Calculator evaluates Tons = [Area_ft² × (Thickness_in ÷ 12) × 145 lb/ft³ (compacted)] ÷ 2,000. With default inputs (Driveway Length = 60 ft, Driveway Width = 18 ft, Compacted Thickness = 3 in), the engine returns 19.58 Short Tons (Hot-Mix Asphalt Tonnage (145 lb/ft³)). Alongside that headline metric, it reports Compacted Volume: 10 yd³ and Paved Surface Area: 1080 ft²."
    },
    {
      "question": "Compare Hot-Mix Asphalt Tonnage & Driveway Cost output at 60 ft versus 75 ft for Driveway Length.",
      "answer": "Holding other Hot-Mix Asphalt Tonnage & Driveway Cost fields at their baseline values and changing Driveway Length from 60 ft to 75 ft shifts the primary output from 19.58 Short Tons to 24.47 Short Tons. Testing Driveway Length alongside Driveway Width shows how sensitive hot-mix asphalt tonnage (145 lb/ft³) is across realistic scenarios."
    },
    {
      "question": "Where do the Hot-Mix Asphalt Tonnage & Driveway Cost conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Driveway Length (5 to 50000) and Driveway Width (4 to 500); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Hot-Mix Asphalt Tonnage & Driveway Cost figures in the field. Primary reference: British Thermal Unit — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/British_thermal_unit)."
    }
  ],
  "topsoil-lawn-seed-fertilizer-calculator": [
    {
      "question": "Using Lawn Seeding, Starter Fertilizer & Topsoil Dressing defaults, what result does the governing formula produce?",
      "answer": "The Lawn Seeding, Starter Fertilizer & Topsoil Dressing Calculator evaluates Seed (lb) = (Area_ft² ÷ 1,000) × Rate_lb | Fertilizer N = (Area ÷ 1,000) × N_lb ÷ (N% / 100). With default inputs (Lawn Area = 5000 ft², Seeding Mode = new, Fertilizer Nitrogen % (First Bag Number) = 24 %), the engine returns 40 lb Grass Seed (Grass Seed Weight Needed). Alongside that headline metric, it reports Fertilizer Product (1 lb N/1k ft² @ 24% N): 20.8 lb and Topsoil Dressing Volume: 7.72 yd³."
    },
    {
      "question": "Sensitivity check for Lawn Seeding, Starter Fertilizer & Topsoil Dressing: moving Lawn Area from 5000 ft² to 6250 ft².",
      "answer": "Holding other Lawn Seeding, Starter Fertilizer & Topsoil Dressing fields at their baseline values and changing Lawn Area from 5000 ft² to 6250 ft² shifts the primary output from 40 lb Grass Seed to 50 lb Grass Seed. Testing Lawn Area alongside Seeding Mode shows how sensitive grass seed weight needed is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Lawn Seeding, Starter Fertilizer & Topsoil Dressing Calculator?",
      "answer": "Valid numeric bounds include Lawn Area (50 to 10000000) and Fertilizer Nitrogen % (First Bag Number) (1 to 50); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Lawn Seeding, Starter Fertilizer & Topsoil Dressing figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "rainwater-harvesting-roof-catchment-calculator": [
    {
      "question": "Calculate Rainwater Harvesting Roof Catchment & Cistern Yield: what formula and default inputs drive the primary output?",
      "answer": "The Rainwater Harvesting Roof Catchment & Cistern Yield Calculator evaluates Harvest_Gal = RoofFootprint_ft² × Rain_in × 0.62338 gal/(ft²·in) × RunoffCoeff. With default inputs (Horizontal Roof Catchment Area = 2000 ft², Annual Rainfall Depth = 38 in/yr, Roof Runoff Coefficient (Metal 0.90 / Shingle 0.80) = 0.85), the engine returns 40270 US Gallons / yr (Harvestable Annual Rainwater). Alongside that headline metric, it reports Metric Liters / Year: 152440 L (152.4 m³) and Average Monthly Yield: 3356 gal/mo."
    },
    {
      "question": "Changing Horizontal Roof Catchment Area to 2500 ft²: what happens to Rainwater Harvesting Roof Catchment & Cistern Yield Calculator?",
      "answer": "Holding other Rainwater Harvesting Roof Catchment & Cistern Yield fields at their baseline values and changing Horizontal Roof Catchment Area from 2000 ft² to 2500 ft² shifts the primary output from 40270 US Gallons / yr to 50338 US Gallons / yr. Testing Horizontal Roof Catchment Area alongside Annual Rainfall Depth shows how sensitive harvestable annual rainwater is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Rainwater Harvesting Roof Catchment & Cistern Yield Calculator?",
      "answer": "Valid numeric bounds include Horizontal Roof Catchment Area (50 to 1000000) and Annual Rainfall Depth (0.1 to 400); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Rainwater Harvesting Roof Catchment & Cistern Yield figures in the field. Primary reference: Roof Pitch — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Roof_pitch)."
    }
  ],
  "pool-volume-chlorine-chemical-calculator": [
    {
      "question": "Explain the Swimming Pool Volume, Turnover Flow & Chlorine equation and its worked default output.",
      "answer": "The Swimming Pool Volume, Turnover Flow & Chlorine Calculator evaluates Pool_Gal = Length × Width × AvgDepth × 7.48052 gal/ft³. With default inputs (Pool Length = 32 ft, Pool Width = 16 ft, Shallow End Depth = 3.5 ft), the engine returns 19150 US Gallons (Total Swimming Pool Volume). Alongside that headline metric, it reports Metric Volume: 72491 L (72.5 m³) and 8-Hour Pump Turnover Flow: 39.9 GPM."
    },
    {
      "question": "If Pool Length changes from 32 ft to 40 ft, how does Swimming Pool Volume, Turnover Flow & Chlorine shift?",
      "answer": "Holding other Swimming Pool Volume, Turnover Flow & Chlorine fields at their baseline values and changing Pool Length from 32 ft to 40 ft shifts the primary output from 19150 US Gallons to 23938 US Gallons. Testing Pool Length alongside Pool Width shows how sensitive total swimming pool volume is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Swimming Pool Volume, Turnover Flow & Chlorine Calculator?",
      "answer": "Valid numeric bounds include Pool Length (4 to 500) and Pool Width (4 to 500); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Swimming Pool Volume, Turnover Flow & Chlorine figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "air-conditioner-seers-annual-savings-calculator": [
    {
      "question": "Using Air Conditioner SEER2 Efficiency Upgrade & Payback defaults, what result does the governing formula produce?",
      "answer": "The Air Conditioner SEER2 Efficiency Upgrade & Payback Calculator evaluates Annual_kWh = (BTU/hr × CoolingHours) ÷ (SEER2 × 1,000). With default inputs (AC System Tonnage (1 Ton = 12,000 BTU/hr) = 3.5 Tons, Existing Unit SEER / SEER2 = 10, New Unit SEER2 Rating = 18), the engine returns 444.27 $/year (Annual Cooling Electricity Savings). Alongside that headline metric, it reports Old vs New Cooling Energy: 5880 → 3267 kWh/yr and Annual kWh Reduction: 2613 kWh (44.4%)."
    },
    {
      "question": "If AC System Tonnage (1 Ton = 12,000 BTU/hr) changes from 3.5 Tons to 4.38 Tons, how does Air Conditioner SEER2 Efficiency Upgrade & Payback shift?",
      "answer": "Holding other Air Conditioner SEER2 Efficiency Upgrade & Payback fields at their baseline values and changing AC System Tonnage (1 Ton = 12,000 BTU/hr) from 3.5 Tons to 4.38 Tons shifts the primary output from 444.27 $/year to 555.97 $/year. Testing AC System Tonnage (1 Ton = 12,000 BTU/hr) alongside Existing Unit SEER / SEER2 shows how sensitive annual cooling electricity savings is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Air Conditioner SEER2 Efficiency Upgrade & Payback Calculator?",
      "answer": "Valid numeric bounds include AC System Tonnage (1 Ton = 12,000 BTU/hr) (0.5 to 100) and Existing Unit SEER / SEER2 (5 to 35); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Air Conditioner SEER2 Efficiency Upgrade & Payback figures in the field. Primary reference: British Thermal Unit — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/British_thermal_unit)."
    }
  ],
  "heat-pump-water-heater-roi-calculator": [
    {
      "question": "Using Heat Pump Water Heater (HPWH) vs Electric Tank ROI defaults, what result does the governing formula produce?",
      "answer": "The Heat Pump Water Heater (HPWH) vs Electric Tank ROI Calculator evaluates Annual_kWh = (DailyGal × 365 × 8.34 × ΔT × 0.00029307) ÷ UEF. With default inputs (Daily Hot Water Usage = 65 gal/day, Water Temp Rise (Inlet → Setpoint) = 65 °F, Standard Electric Tank UEF = 0.92), the engine returns 525.62 $/year (Annual Water Heating Savings). Alongside that headline metric, it reports Old Tank vs HPWH Consumption: 4097 vs 1005 kWh/yr and Payback Period: 3.1 years."
    },
    {
      "question": "Changing Daily Hot Water Usage to 81.25 gal/day: what happens to Heat Pump Water Heater (HPWH) vs Electric Tank ROI Calculator?",
      "answer": "Holding other Heat Pump Water Heater (HPWH) vs Electric Tank ROI fields at their baseline values and changing Daily Hot Water Usage from 65 gal/day to 81.25 gal/day shifts the primary output from 525.62 $/year to 657.03 $/year. Testing Daily Hot Water Usage alongside Water Temp Rise (Inlet → Setpoint) shows how sensitive annual water heating savings is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Heat Pump Water Heater (HPWH) vs Electric Tank ROI?",
      "answer": "Valid numeric bounds include Daily Hot Water Usage (5 to 5000) and Water Temp Rise (Inlet → Setpoint) (10 to 120); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Heat Pump Water Heater (HPWH) vs Electric Tank ROI figures in the field. Primary reference: British Thermal Unit — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/British_thermal_unit)."
    }
  ],
  "standby-wattage-cost-efficiency-calculator": [
    {
      "question": "What value does Standby Phantom Power Cost & Idle Wattage Calculator return for the baseline scenario?",
      "answer": "The Standby Phantom Power Cost & Idle Wattage Calculator evaluates Annual_kWh = (Watts × IdleHoursPerDay × 365) ÷ 1,000. With default inputs (Measured Standby / Idle Draw = 45 W, Idle Hours per Day = 20 hrs, Utility Electricity Rate = $0.17 /kWh), the engine returns 55.85 $/year (Annual Standby Electricity Cost). Alongside that headline metric, it reports Annual Wasted Energy: 328.5 kWh/yr and Monthly Bill Share: $4.65/mo."
    },
    {
      "question": "If Measured Standby / Idle Draw changes from 45 W to 56.25 W, how does Standby Phantom Power Cost & Idle Wattage shift?",
      "answer": "Holding other Standby Phantom Power Cost & Idle Wattage fields at their baseline values and changing Measured Standby / Idle Draw from 45 W to 56.25 W shifts the primary output from 55.85 $/year to 69.81 $/year. Testing Measured Standby / Idle Draw alongside Idle Hours per Day shows how sensitive annual standby electricity cost is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Standby Phantom Power Cost & Idle Wattage?",
      "answer": "Valid numeric bounds include Measured Standby / Idle Draw (0.1 to 50000) and Idle Hours per Day (0 to 24); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Standby Phantom Power Cost & Idle Wattage figures in the field. Primary reference: Voltage Drop — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Voltage_drop)."
    }
  ],
  "solar-battery-backup-sizing-calculator": [
    {
      "question": "What value does Solar Home Battery Backup Bank Sizing Calculator (LiFePO4 / Lithium) return for the baseline scenario?",
      "answer": "The Solar Home Battery Backup Bank Sizing Calculator (LiFePO4 / Lithium) evaluates Nameplate_kWh = (DailyLoad_kWh × AutonomyDays) ÷ (DoD × InverterEfficiency). With default inputs (Daily Critical Backup Load = 18 kWh/day, Days of Outage Autonomy = 1.5 days, Max Depth of Discharge (LiFePO4 ~90%) = 90 %), the engine returns 32.61 kWh (Nameplate) (Recommended Battery Storage Bank). Alongside that headline metric, it reports Usable Energy Needed: 27 kWh and 48V Rack Equivalent Capacity: 679 Ah @ 48V."
    },
    {
      "question": "If Daily Critical Backup Load changes from 18 kWh/day to 22.5 kWh/day, how does Solar Home Battery Backup Bank Sizing Calculator (LiFePO4 / Lithium) shift?",
      "answer": "Holding other Solar Home Battery Backup Bank Sizing Calculator (LiFePO4 / Lithium) fields at their baseline values and changing Daily Critical Backup Load from 18 kWh/day to 22.5 kWh/day shifts the primary output from 32.61 kWh (Nameplate) to 40.76 kWh (Nameplate). Testing Daily Critical Backup Load alongside Days of Outage Autonomy shows how sensitive recommended battery storage bank is across realistic scenarios."
    },
    {
      "question": "Before relying on Solar Home Battery Backup Bank Sizing Calculator (LiFePO4 / Lithium) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Daily Critical Backup Load (0.5 to 1000) and Days of Outage Autonomy (0.25 to 14); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Solar Home Battery Backup Bank Sizing Calculator (LiFePO4 / Lithium) figures in the field. Primary reference: Homeowner’s Guide to Going Solar — U.S. DOE (U.S. Department of Energy, https://www.energy.gov/eere/solar/homeowners-guide-going-solar)."
    }
  ],
  "led-lighting-lumens-room-upgrade-calculator": [
    {
      "question": "Using LED Room Lumens, Bulb Count & Halogens Retrofit Savings defaults, what result does the governing formula produce?",
      "answer": "The LED Room Lumens, Bulb Count & Halogens Retrofit Savings Calculator evaluates Lumens = RoomSqFt × TargetFootCandles | AnnualSaved$ = (ΔWatts × Fixtures × Hrs × 365 ÷ 1000) × Rate. With default inputs (Room Floor Area = 320 ft², Target Illuminance (Living 20fc / Kitchen 40fc / Office 50fc) = 35 fc, Lumens per LED Bulb = 800 lm), the engine returns 14 LED Bulbs (Fixtures Needed (11200 lm total)). Alongside that headline metric, it reports Total Required Lumens: 11200 lm and Annual Energy Saved: 1303.1 kWh/yr."
    },
    {
      "question": "Changing Room Floor Area to 400 ft²: what happens to LED Room Lumens, Bulb Count & Halogens Retrofit Savings Calculator?",
      "answer": "Holding other LED Room Lumens, Bulb Count & Halogens Retrofit Savings fields at their baseline values and changing Room Floor Area from 320 ft² to 400 ft² shifts the primary output from 14 LED Bulbs to 18 LED Bulbs. Testing Room Floor Area alongside Target Illuminance (Living 20fc / Kitchen 40fc / Office 50fc) shows how sensitive fixtures needed (11200 lm total) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for LED Room Lumens, Bulb Count & Halogens Retrofit Savings?",
      "answer": "Valid numeric bounds include Room Floor Area (10 to 100000) and Target Illuminance (Living 20fc / Kitchen 40fc / Office 50fc) (5 to 200); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying LED Room Lumens, Bulb Count & Halogens Retrofit Savings figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "home-theater-screen-viewing-distance-calculator": [
    {
      "question": "Using Home Theater 4K Screen Size & THX / SMPTE Viewing Distance defaults, what result does the governing formula produce?",
      "answer": "The Home Theater 4K Screen Size & THX / SMPTE Viewing Distance Calculator evaluates Width = Diag × 16 / √337 | 40° THX FOV Dist = (Width / 2) / tan(20°). With default inputs (16:9 Screen Diagonal Size = 75 in), the engine returns 7.48 ft (THX Cinema 40°) (Recommended 40° FOV Seating Distance). Alongside that headline metric, it reports SMPTE 30° Mixed-Use Distance: 10.16 ft and Screen Dimensions (16:9): 65.4\" W × 36.8\" H."
    },
    {
      "question": "Compare Home Theater 4K Screen Size & THX / SMPTE Viewing Distance output at 75 in versus 93.75 in for 16:9 Screen Diagonal Size.",
      "answer": "Holding other Home Theater 4K Screen Size & THX / SMPTE Viewing Distance fields at their baseline values and changing 16:9 Screen Diagonal Size from 75 in to 93.75 in shifts the primary output from 7.48 ft (THX Cinema 40°) to 9.35 ft (THX Cinema 40°). Testing 16:9 Screen Diagonal Size alongside the remaining inputs shows how sensitive recommended 40° fov seating distance is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Home Theater 4K Screen Size & THX / SMPTE Viewing Distance?",
      "answer": "Valid numeric bounds include 16:9 Screen Diagonal Size (20 to 300); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Home Theater 4K Screen Size & THX / SMPTE Viewing Distance figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "camera-fov-depth-of-field-hyperfocal-calculator": [
    {
      "question": "Using Camera Depth of Field, Field of View & Hyperfocal Distance defaults, what result does the governing formula produce?",
      "answer": "The Camera Depth of Field, Field of View & Hyperfocal Distance Calculator evaluates H = f² / (N · c) + f | Near = s(H − f) / (H + s − 2f). With default inputs (Lens Focal Length (f) = 50 mm, Aperture f-Number (N) = f/2.8, Subject Focus Distance (s) = 5 m), the engine returns 1.71 meters (Total DoF) (Depth of Field Zone). Alongside that headline metric, it reports Hyperfocal Distance: 29.81 m and Near Focus Limit: 4.29 m."
    },
    {
      "question": "Changing Lens Focal Length (f) to 62.5 mm: what happens to Camera Depth of Field, Field of View & Hyperfocal Distance Calculator?",
      "answer": "Holding other Camera Depth of Field, Field of View & Hyperfocal Distance fields at their baseline values and changing Lens Focal Length (f) from 50 mm to 62.5 mm shifts the primary output from 1.71 meters (Total DoF) to 1.07 meters (Total DoF). Testing Lens Focal Length (f) alongside Aperture f-Number (N) shows how sensitive depth of field zone is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Camera Depth of Field, Field of View & Hyperfocal Distance Calculator?",
      "answer": "Valid numeric bounds include Lens Focal Length (f) (4 to 2000) and Aperture f-Number (N) (0.7 to 64); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Camera Depth of Field, Field of View & Hyperfocal Distance figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "3d-printing-filament-cost-weight-calculator": [
    {
      "question": "Inside the 3D Printing Filament Cost, Spool Weight & Print Job Pricing Calculator, how is Total Direct Print Cost (Filament + Power) evaluated from baseline values?",
      "answer": "The 3D Printing Filament Cost, Spool Weight & Print Job Pricing Calculator evaluates MaterialCost = (PartGrams ÷ SpoolGrams) × SpoolCost | Length_m = Weight_g ÷ (ρ × πr²). With default inputs (Sliced Filament Weight = 145 g, Spool Cost (1 kg / 1,000 g) = $22, Estimated Print Time = 6.5 hrs), the engine returns 3.33 USD (Total Direct Print Cost (Filament + Power)). Alongside that headline metric, it reports Filament Cost: $3.19 and Electricity Cost: $0.14."
    },
    {
      "question": "Changing Sliced Filament Weight to 181.25 g: what happens to 3D Printing Filament Cost, Spool Weight & Print Job Pricing Calculator?",
      "answer": "Holding other 3D Printing Filament Cost, Spool Weight & Print Job Pricing fields at their baseline values and changing Sliced Filament Weight from 145 g to 181.25 g shifts the primary output from 3.33 USD to 4.13 USD. Testing Sliced Filament Weight alongside Spool Cost (1 kg / 1,000 g) shows how sensitive total direct print cost (filament + power) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the 3D Printing Filament Cost, Spool Weight & Print Job Pricing Calculator?",
      "answer": "Valid numeric bounds include Sliced Filament Weight (0.1 to 100000) and Spool Cost (1 kg / 1,000 g) (1 to 1000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying 3D Printing Filament Cost, Spool Weight & Print Job Pricing figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "cnc-feeds-speeds-chipload-calculator": [
    {
      "question": "Using CNC Milling Feeds, Spindle Speed (RPM) & Feed Rate (IPM/mm·min) defaults, what result does the governing formula produce?",
      "answer": "The CNC Milling Feeds, Spindle Speed (RPM) & Feed Rate (IPM/mm·min) Calculator evaluates RPM = (SFM × 3.8197) ÷ ToolDia_in | Feed (IPM) = RPM × Flutes × ChipLoad. With default inputs (Surface Speed (SFM — Alum ~400, Steel ~100, Wood ~600) = 350 SFM, End Mill Cutter Diameter = 0.25 in, Number of Flutes (z) = 3), the engine returns 5348 RPM (Spindle Speed). Alongside that headline metric, it reports Feed Rate (IPM): 40.1 in/min and Feed Rate (Metric): 1019 mm/min."
    },
    {
      "question": "Compare CNC Milling Feeds, Spindle Speed (RPM) & Feed Rate (IPM/mm·min) output at 350 SFM versus 437.5 SFM for Surface Speed (SFM — Alum ~400, Steel ~100, Wood ~600).",
      "answer": "Holding other CNC Milling Feeds, Spindle Speed (RPM) & Feed Rate (IPM/mm·min) fields at their baseline values and changing Surface Speed (SFM — Alum ~400, Steel ~100, Wood ~600) from 350 SFM to 437.5 SFM shifts the primary output from 5348 RPM to 6685 RPM. Testing Surface Speed (SFM — Alum ~400, Steel ~100, Wood ~600) alongside End Mill Cutter Diameter shows how sensitive spindle speed is across realistic scenarios."
    },
    {
      "question": "Before relying on CNC Milling Feeds, Spindle Speed (RPM) & Feed Rate (IPM/mm·min) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Surface Speed (SFM — Alum ~400, Steel ~100, Wood ~600) (10 to 5000) and End Mill Cutter Diameter (0.01 to 12); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying CNC Milling Feeds, Spindle Speed (RPM) & Feed Rate (IPM/mm·min) figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "ups-battery-runtime-va-watts-calculator": [
    {
      "question": "What value does UPS Uninterruptible Power Supply Runtime & VA Sizing Calculator return for the baseline scenario?",
      "answer": "The UPS Uninterruptible Power Supply Runtime & VA Sizing Calculator evaluates Runtime_Min ≈ [(Battery_V × Ah × N_bat × Eff) ÷ Load_W] × 60 × PeukertFactor. With default inputs (Connected IT / Server Load = 300 W, UPS Nameplate Rating = 1500 VA, Internal Battery Bus Voltage = 24 V), the engine returns 32.3 Minutes (Estimated UPS Battery Runtime). Alongside that headline metric, it reports Total Stored Battery Energy: 216 Wh and UPS Real-Power Load (vs 0.8 PF): 25%."
    },
    {
      "question": "If Connected IT / Server Load changes from 300 W to 375 W, how does UPS Uninterruptible Power Supply Runtime & VA Sizing shift?",
      "answer": "Holding other UPS Uninterruptible Power Supply Runtime & VA Sizing fields at their baseline values and changing Connected IT / Server Load from 300 W to 375 W shifts the primary output from 32.3 Minutes to 25.9 Minutes. Testing Connected IT / Server Load alongside UPS Nameplate Rating shows how sensitive estimated ups battery runtime is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind UPS Uninterruptible Power Supply Runtime & VA Sizing Calculator?",
      "answer": "Valid numeric bounds include Connected IT / Server Load (5 to 100000) and UPS Nameplate Rating (100 to 500000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying UPS Uninterruptible Power Supply Runtime & VA Sizing figures in the field. Primary reference: Voltage Drop — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Voltage_drop)."
    }
  ],
  "rack-power-pdu-circuit-load-calculator": [
    {
      "question": "Calculate Data Center Server Rack Power, NEC 80% PDU Load & Cooling BTU: what formula and default inputs drive the primary output?",
      "answer": "The Data Center Server Rack Power, NEC 80% PDU Load & Cooling BTU Calculator evaluates MaxContAmps = BreakerAmps × 0.80 | Rack_BTU/hr = Total_Watts × 3.41214. With default inputs (Total Rack IT Power Draw = 2800 W, PDU Supply Voltage = 208, Branch Circuit Breaker Rating = 30 A), the engine returns 14.02 Amps (Continuous Rack Current Draw). Alongside that headline metric, it reports NEC 80% Continuous Circuit Limit: 24 A (58.4% used) and Heat Rejection Cooling Needed: 9554 BTU/hr (0.8 Tons)."
    },
    {
      "question": "Changing Total Rack IT Power Draw to 3500 W: what happens to Data Center Server Rack Power, NEC 80% PDU Load & Cooling BTU Calculator?",
      "answer": "Holding other Data Center Server Rack Power, NEC 80% PDU Load & Cooling BTU fields at their baseline values and changing Total Rack IT Power Draw from 2800 W to 3500 W shifts the primary output from 14.02 Amps to 17.53 Amps. Testing Total Rack IT Power Draw alongside PDU Supply Voltage shows how sensitive continuous rack current draw is across realistic scenarios."
    },
    {
      "question": "Where do the Data Center Server Rack Power, NEC 80% PDU Load & Cooling BTU conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Total Rack IT Power Draw (10 to 100000) and Branch Circuit Breaker Rating (10 to 400); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Data Center Server Rack Power, NEC 80% PDU Load & Cooling BTU figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "raid-storage-capacity-fault-tolerance-calculator": [
    {
      "question": "Calculate RAID Array Usable Capacity, Parity & Fault Tolerance: what formula and default inputs drive the primary output?",
      "answer": "The RAID Array Usable Capacity, Parity & Fault Tolerance Calculator evaluates RAID 0: N×C | RAID 1: C | RAID 5: (N−1)×C | RAID 6: (N−2)×C | RAID 10: (N/2)×C. With default inputs (RAID Level = raid5, Number of Drives (N) = 6, Capacity per Drive (Decimal TB) = 8 TB), the engine returns 40 TB (Usable) (Usable Array Storage Capacity). Alongside that headline metric, it reports Binary OS Capacity (TiB): 36.38 TiB and Storage Efficiency: 83.3% (Raw 48 TB)."
    },
    {
      "question": "If Number of Drives (N) changes from 6 to 7.5, how does RAID Array Usable Capacity, Parity & Fault Tolerance shift?",
      "answer": "Holding other RAID Array Usable Capacity, Parity & Fault Tolerance fields at their baseline values and changing Number of Drives (N) from 6 to 7.5 shifts the primary output from 40 TB (Usable) to 48 TB (Usable). Testing Number of Drives (N) alongside RAID Level shows how sensitive usable array storage capacity is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the RAID Array Usable Capacity, Parity & Fault Tolerance Calculator?",
      "answer": "Valid numeric bounds include Number of Drives (N) (2 to 128) and Capacity per Drive (Decimal TB) (0.1 to 200); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying RAID Array Usable Capacity, Parity & Fault Tolerance figures in the field. Primary reference: RAID — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/RAID)."
    }
  ],
  "cidr-ipv6-subnet-vlsm-calculator": [
    {
      "question": "Explain the IPv6 CIDR Prefix, /64 LAN Count & Subnet Addressing equation and its worked default output.",
      "answer": "The IPv6 CIDR Prefix, /64 LAN Count & Subnet Addressing Calculator evaluates Subnets (/64 LANs) = 2^(64 − Prefix) | Total Addresses = 2^(128 − Prefix). With default inputs (IPv6 CIDR Prefix (/16 to /128) = /48), the engine returns 65,536 /64 Standard LAN Subnets (Available /64 Subnets in /48). Alongside that headline metric, it reports Host Bit Width: 80 bits and Total IPv6 Addresses: 2^80 (~1.209e+24)."
    },
    {
      "question": "Compare IPv6 CIDR Prefix, /64 LAN Count & Subnet Addressing output at /48 versus /60 for IPv6 CIDR Prefix (/16 to /128).",
      "answer": "Holding other IPv6 CIDR Prefix, /64 LAN Count & Subnet Addressing fields at their baseline values and changing IPv6 CIDR Prefix (/16 to /128) from /48 to /60 shifts the primary output from 65,536 /64 Standard LAN Subnets to 16 /64 Standard LAN Subnets. Testing IPv6 CIDR Prefix (/16 to /128) alongside the remaining inputs shows how sensitive available /64 subnets in /48 is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the IPv6 CIDR Prefix, /64 LAN Count & Subnet Addressing Calculator?",
      "answer": "Valid numeric bounds include IPv6 CIDR Prefix (/16 to /128) (16 to 128); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying IPv6 CIDR Prefix, /64 LAN Count & Subnet Addressing figures in the field. Primary reference: Homeowner’s Guide to Going Solar — U.S. DOE (U.S. Department of Energy, https://www.energy.gov/eere/solar/homeowners-guide-going-solar)."
    }
  ],
  "cloud-egress-storage-s3-cost-calculator": [
    {
      "question": "Under default settings, what Total Monthly Cloud Storage & Egress does Cloud Storage & Internet Data Egress Cost yield?",
      "answer": "The Cloud Storage & Internet Data Egress Cost Calculator evaluates Monthly$ = (GB_Stored × StorageRate) + (max(0, EgressGB − FreeGB) × EgressRate) + RequestFees. With default inputs (Average Stored Data = 5000 GB, Storage Rate per GB-Month = $0.023, Monthly Outbound Internet Egress = 1500 GB), the engine returns 241 $/month (Total Monthly Cloud Storage & Egress). Alongside that headline metric, it reports Storage Cost: $115/mo and Egress Cost: $126/mo (1400 billable GB)."
    },
    {
      "question": "Changing Average Stored Data to 6250 GB: what happens to Cloud Storage & Internet Data Egress Cost Calculator?",
      "answer": "Holding other Cloud Storage & Internet Data Egress Cost fields at their baseline values and changing Average Stored Data from 5000 GB to 6250 GB shifts the primary output from 241 $/month to 269.75 $/month. Testing Average Stored Data alongside Storage Rate per GB-Month shows how sensitive total monthly cloud storage & egress is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Cloud Storage & Internet Data Egress Cost Calculator?",
      "answer": "Valid numeric bounds include Average Stored Data (0 to 1B+) and Storage Rate per GB-Month (0 to 10); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Cloud Storage & Internet Data Egress Cost figures in the field. Primary reference: RAID — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/RAID)."
    }
  ],
  "bandwidth-throughput-bdp-tcp-calculator": [
    {
      "question": "What value does TCP Bandwidth-Delay Product (BDP) & Max Single-Stream Throughput Calculator return for the baseline scenario?",
      "answer": "The TCP Bandwidth-Delay Product (BDP) & Max Single-Stream Throughput Calculator evaluates BDP (Bytes) = (Bandwidth_bps × RTT_sec) ÷ 8 | Max_Mbps = (Window_Bits ÷ RTT_sec) ÷ 10⁶. With default inputs (Link Bandwidth = 1000 Mbps, Round-Trip Latency (RTT) = 45 ms, Configured TCP Window Size = 64 KiB), the engine returns 11.65 Mbps (Max Single-Stream Throughput (@ 64 KiB Window)). Alongside that headline metric, it reports Optimal BDP Buffer Size: 5493.2 KiB (5.36 MiB) and Link Utilization Possible: 1.2%."
    },
    {
      "question": "Changing Round-Trip Latency (RTT) to 56.25 ms: what happens to TCP Bandwidth-Delay Product (BDP) & Max Single-Stream Throughput Calculator?",
      "answer": "Holding other TCP Bandwidth-Delay Product (BDP) & Max Single-Stream Throughput fields at their baseline values and changing Round-Trip Latency (RTT) from 45 ms to 56.25 ms shifts the primary output from 11.65 Mbps to 9.32 Mbps. Testing Round-Trip Latency (RTT) alongside Link Bandwidth shows how sensitive max single-stream throughput (@ 64 kib window) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for TCP Bandwidth-Delay Product (BDP) & Max Single-Stream Throughput?",
      "answer": "Valid numeric bounds include Link Bandwidth (0.1 to 10000000) and Round-Trip Latency (RTT) (0.1 to 10000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying TCP Bandwidth-Delay Product (BDP) & Max Single-Stream Throughput figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "password-entropy-crack-time-calculator": [
    {
      "question": "Using Password Entropy (Bits) & Brute-Force Resistance defaults, what result does the governing formula produce?",
      "answer": "The Password Entropy (Bits) & Brute-Force Resistance Calculator evaluates Entropy (bits) = Length × log₂(CharsetSize) | AvgCrackTime = 2^(Bits−1) ÷ Guesses/sec. With default inputs (Password Character Length = 14 chars, Character Pool = 94, Attacker Guess Rate (guesses/sec) = 10000000000), the engine returns 91.8 bits (Password Entropy (Strong)). Alongside that headline metric, it reports Est. Mean Crack Time: 6.66e+0 Billion yrs and Keyspace Combinations: 94^14."
    },
    {
      "question": "Compare Password Entropy (Bits) & Brute-Force Resistance output at 14 chars versus 17.5 chars for Password Character Length.",
      "answer": "Holding other Password Entropy (Bits) & Brute-Force Resistance fields at their baseline values and changing Password Character Length from 14 chars to 17.5 chars shifts the primary output from 91.8 bits to 114.7 bits. Testing Password Character Length alongside Character Pool shows how sensitive password entropy (strong) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Password Entropy (Bits) & Brute-Force Resistance Calculator?",
      "answer": "Valid numeric bounds include Password Character Length (1 to 256) and Attacker Guess Rate (guesses/sec) (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Password Entropy (Bits) & Brute-Force Resistance figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "shannon-entropy-compression-ratio-calculator": [
    {
      "question": "Under default settings, what Compression Savings (4:1 Ratio) does Data Compression Ratio, Space Savings & Bitrate Reduction yield?",
      "answer": "The Data Compression Ratio, Space Savings & Bitrate Reduction Calculator evaluates Ratio = Uncompressed ÷ Compressed | Space Savings % = (1 − Compressed ÷ Uncompressed) × 100. With default inputs (Original Uncompressed Size = 2500 MB, Compressed Archive Size = 625 MB, Upload Speed (Comparison) = 100 Mbps), the engine returns 75 % Space Saved (Compression Savings (4:1 Ratio)). Alongside that headline metric, it reports Compression Ratio: 4 : 1 and Storage Reclaimed: 1875 MB."
    },
    {
      "question": "If Original Uncompressed Size changes from 2500 MB to 3125 MB, how does Data Compression Ratio, Space Savings & Bitrate Reduction shift?",
      "answer": "Holding other Data Compression Ratio, Space Savings & Bitrate Reduction fields at their baseline values and changing Original Uncompressed Size from 2500 MB to 3125 MB shifts the primary output from 75 % Space Saved to 80 % Space Saved. Testing Original Uncompressed Size alongside Compressed Archive Size shows how sensitive compression savings (4:1 ratio) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Data Compression Ratio, Space Savings & Bitrate Reduction Calculator?",
      "answer": "Valid numeric bounds include Original Uncompressed Size (0.01 to 1B+) and Compressed Archive Size (0.01 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Data Compression Ratio, Space Savings & Bitrate Reduction figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "audio-video-bitrate-file-size-calculator": [
    {
      "question": "What value does Video & Audio Bitrate to File Size & Storage Calculator return for the baseline scenario?",
      "answer": "The Video & Audio Bitrate to File Size & Storage Calculator evaluates FileSize_GB = [(Video_kbps + Audio_kbps) × Duration_sec] ÷ (8 × 1,000,000). With default inputs (Video Bitrate = 12000 kbps, Audio Bitrate = 320 kbps, Media Duration = 90 minutes), the engine returns 8.32 GB (Decimal) (Estimated Media File Size). Alongside that headline metric, it reports Megabytes (MB): 8316 MB and Binary Size (GiB): 8.12 GiB."
    },
    {
      "question": "Compare Video & Audio Bitrate to File Size & Storage output at 12000 kbps versus 15000 kbps for Video Bitrate.",
      "answer": "Holding other Video & Audio Bitrate to File Size & Storage fields at their baseline values and changing Video Bitrate from 12000 kbps to 15000 kbps shifts the primary output from 8.32 GB (Decimal) to 10.34 GB (Decimal). Testing Video Bitrate alongside Audio Bitrate shows how sensitive estimated media file size is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Video & Audio Bitrate to File Size & Storage Calculator?",
      "answer": "Valid numeric bounds include Video Bitrate (0 to 10000000) and Audio Bitrate (0 to 100000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Video & Audio Bitrate to File Size & Storage figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "speaker-wire-gauge-damping-calculator": [
    {
      "question": "Using Speaker Wire Gauge (AWG) Resistance & Signal Loss defaults, what result does the governing formula produce?",
      "answer": "The Speaker Wire Gauge (AWG) Resistance & Signal Loss Calculator evaluates R_loop = 2 × OneWay_ft × (Ω/1000ft) | Loss_dB = 20·log₁₀(Z_load ÷ (Z_load + R_loop)). With default inputs (Speaker Nominal Impedance = 8 Ω, One-Way Cable Run Length = 50 ft, Copper Wire Gauge (AWG) = 14), the engine returns 0.27 dB Power/Signal Loss (Wire Attenuation (14 AWG)). Alongside that headline metric, it reports Two-Way Loop Resistance: 0.253 Ω (3.06% of Z) and Wire-Limited Max Damping Factor: 31.7."
    },
    {
      "question": "If Speaker Nominal Impedance changes from 8 Ω to 10 Ω, how does Speaker Wire Gauge (AWG) Resistance & Signal Loss shift?",
      "answer": "Holding other Speaker Wire Gauge (AWG) Resistance & Signal Loss fields at their baseline values and changing Speaker Nominal Impedance from 8 Ω to 10 Ω shifts the primary output from 0.27 dB Power/Signal Loss to 0.217 dB Power/Signal Loss. Testing Speaker Nominal Impedance alongside One-Way Cable Run Length shows how sensitive wire attenuation (14 awg) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Speaker Wire Gauge (AWG) Resistance & Signal Loss?",
      "answer": "Valid numeric bounds include Speaker Nominal Impedance (1 to 32) and One-Way Cable Run Length (1 to 2000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Speaker Wire Gauge (AWG) Resistance & Signal Loss figures in the field. Primary reference: Voltage Drop — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Voltage_drop)."
    }
  ],
  "conduit-fill-nec-wire-capacity-calculator": [
    {
      "question": "Using Electrical Conduit Fill Percentage Calculator (NEC Chapter 9 40% Rule) defaults, what result does the governing formula produce?",
      "answer": "The Electrical Conduit Fill Percentage Calculator (NEC Chapter 9 40% Rule) evaluates Fill % = (WireCount × ConductorArea_in²) ÷ ConduitArea_in² × 100 (NEC Max: 1=53%, 2=31%, ≥3=40%). With default inputs (EMT Conduit Trade Size = 0.75, THHN / THWN-2 Conductor Size = 12, Number of Identical Wires in Conduit = 6), the engine returns 15 % Fill (PASS (NEC Limit ≤ 40%)). Alongside that headline metric, it reports Conductor vs Conduit Area: 0.0798 / 0.533 in² and Max Wires @ 40% Fill: 16 × #12 THHN."
    },
    {
      "question": "Sensitivity check for Electrical Conduit Fill Percentage Calculator (NEC Chapter 9 40% Rule): moving Number of Identical Wires in Conduit from 6 to 7.5.",
      "answer": "Holding other Electrical Conduit Fill Percentage Calculator (NEC Chapter 9 40% Rule) fields at their baseline values and changing Number of Identical Wires in Conduit from 6 to 7.5 shifts the primary output from 15 % Fill to 17.5 % Fill. Testing Number of Identical Wires in Conduit alongside THHN / THWN-2 Conductor Size shows how sensitive pass (nec limit ≤ 40%) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Electrical Conduit Fill Percentage Calculator (NEC Chapter 9 40% Rule)?",
      "answer": "Valid numeric bounds include Number of Identical Wires in Conduit (1 to 200); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Electrical Conduit Fill Percentage Calculator (NEC Chapter 9 40% Rule) figures in the field. Primary reference: Voltage Drop — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Voltage_drop)."
    }
  ],
  "generator-wattage-surge-sizing-calculator": [
    {
      "question": "Explain the Backup Generator Running & Starting Surge Wattage Sizing equation and its worked default output.",
      "answer": "The Backup Generator Running & Starting Surge Wattage Sizing Calculator evaluates Gen_Running = TotalRunWatts × (1 + Headroom%) | Gen_Peak ≥ TotalRun − LargestRun + LargestStart. With default inputs (Refrigerator + Freezer Running Watts = 400 W, Well / Sump Pump Running Watts (3x Surge) = 1000 W, Furnace Blower / Mini-Split Watts (2x Surge) = 1200 W), the engine returns 4200 Running Watts (Recommended Continuous Generator Capacity). Alongside that headline metric, it reports Minimum Peak / Starting Watts: 5500 W and Total Connected Running Load: 3500 W."
    },
    {
      "question": "Sensitivity check for Backup Generator Running & Starting Surge Wattage Sizing: moving Refrigerator + Freezer Running Watts from 400 W to 500 W.",
      "answer": "Holding other Backup Generator Running & Starting Surge Wattage Sizing fields at their baseline values and changing Refrigerator + Freezer Running Watts from 400 W to 500 W shifts the primary output from 4200 Running Watts to 4320 Running Watts. Testing Refrigerator + Freezer Running Watts alongside Well / Sump Pump Running Watts (3x Surge) shows how sensitive recommended continuous generator capacity is across realistic scenarios."
    },
    {
      "question": "Before relying on Backup Generator Running & Starting Surge Wattage Sizing figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Refrigerator + Freezer Running Watts (0 to 20000) and Well / Sump Pump Running Watts (3x Surge) (0 to 50000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Backup Generator Running & Starting Surge Wattage Sizing figures in the field. Primary reference: Voltage Drop — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Voltage_drop)."
    }
  ],
  "pipe-volume-gallons-water-heater-flush-calculator": [
    {
      "question": "Inside the Plumbing Pipe Water Volume & Hot-Water Wait Time Calculator, how is Standing Water Volume in Pipe evaluated from baseline values?",
      "answer": "The Plumbing Pipe Water Volume & Hot-Water Wait Time Calculator evaluates Vol_Gal = π × (ID_in / 2)² × Length_ft × 12 ÷ 231 | Wait_sec = (Vol_Gal ÷ Flow_GPM) × 60. With default inputs (Pipe Inner Diameter (e.g., 1/2\" Type L ≈ 0.545\", 3/4\" ≈ 0.785\") = 0.785 in, Pipe Run Length (Heater to Tap) = 65 ft, Fixture Flow Rate (Shower ~2.0 GPM) = 2 GPM), the engine returns 1.634 US Gallons (Standing Water Volume in Pipe). Alongside that headline metric, it reports Liters Volume: 6.19 L and Cold Flush Delay @ 2 GPM: 49 sec."
    },
    {
      "question": "Compare Plumbing Pipe Water Volume & Hot-Water Wait Time output at 0.785 in versus 0.98 in for Pipe Inner Diameter (e.g., 1/2\" Type L ≈ 0.545\", 3/4\" ≈ 0.785\").",
      "answer": "Holding other Plumbing Pipe Water Volume & Hot-Water Wait Time fields at their baseline values and changing Pipe Inner Diameter (e.g., 1/2\" Type L ≈ 0.545\", 3/4\" ≈ 0.785\") from 0.785 in to 0.98 in shifts the primary output from 1.634 US Gallons to 2.547 US Gallons. Testing Pipe Inner Diameter (e.g., 1/2\" Type L ≈ 0.545\", 3/4\" ≈ 0.785\") alongside Pipe Run Length (Heater to Tap) shows how sensitive standing water volume in pipe is across realistic scenarios."
    },
    {
      "question": "Where do the Plumbing Pipe Water Volume & Hot-Water Wait Time conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Pipe Inner Diameter (e.g., 1/2\" Type L ≈ 0.545\", 3/4\" ≈ 0.785\") (0.1 to 48) and Pipe Run Length (Heater to Tap) (1 to 50000); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Plumbing Pipe Water Volume & Hot-Water Wait Time figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "wood-stove-cord-firewood-btu-calculator": [
    {
      "question": "Using Firewood Cord Volume & Wood Stove Delivered BTU defaults, what result does the governing formula produce?",
      "answer": "The Firewood Cord Volume & Wood Stove Delivered BTU Calculator evaluates Cords = (L × H × StackWidth_ft) ÷ 128 ft³ | NetHeat = Cords × SpeciesBTU × StoveEff%. With default inputs (Stack Length = 16 ft, Stack Height = 4 ft, Split Log Cut Length = 16 in), the engine returns 0.667 Full Cords (128 ft³) (Firewood Stack Volume). Alongside that headline metric, it reports Net Delivered Heat: 12 Million BTU and Equivalent #2 Fuel Oil: 86.6 gal."
    },
    {
      "question": "If Stack Length changes from 16 ft to 20 ft, how does Firewood Cord Volume & Wood Stove Delivered BTU shift?",
      "answer": "Holding other Firewood Cord Volume & Wood Stove Delivered BTU fields at their baseline values and changing Stack Length from 16 ft to 20 ft shifts the primary output from 0.667 Full Cords (128 ft³) to 0.833 Full Cords (128 ft³). Testing Stack Length alongside Stack Height shows how sensitive firewood stack volume is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Firewood Cord Volume & Wood Stove Delivered BTU Calculator?",
      "answer": "Valid numeric bounds include Stack Length (1 to 1000) and Stack Height (1 to 50); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Firewood Cord Volume & Wood Stove Delivered BTU figures in the field. Primary reference: British Thermal Unit — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/British_thermal_unit)."
    }
  ],
  "window-u-factor-heat-loss-calculator": [
    {
      "question": "Explain the Window U-Factor Heat Loss & Double/Triple Pane Upgrade equation and its worked default output.",
      "answer": "The Window U-Factor Heat Loss & Double/Triple Pane Upgrade Calculator evaluates HeatLoss_BTU/yr = Area_ft² × ΔU × HDD × 24 (U = 1 / R-Value). With default inputs (Total Window Glazing Area = 260 ft², Existing Window U-Factor (Single ~1.10 / Old Double ~0.55) = 0.9, New ENERGY STAR U-Factor (Double Low-E ~0.27 / Triple ~0.18) = 0.27), the engine returns 349.09 $/year Heating Saved (Annual Heating Savings (ΔU = 0.63)). Alongside that headline metric, it reports Annual Heating BTU Saved: 18.87 Million BTU (188.7 therms) and R-Value Improvement: R-1.11 → R-3.7."
    },
    {
      "question": "Changing Total Window Glazing Area to 325 ft²: what happens to Window U-Factor Heat Loss & Double/Triple Pane Upgrade Calculator?",
      "answer": "Holding other Window U-Factor Heat Loss & Double/Triple Pane Upgrade fields at their baseline values and changing Total Window Glazing Area from 260 ft² to 325 ft² shifts the primary output from 349.09 $/year Heating Saved to 436.36 $/year Heating Saved. Testing Total Window Glazing Area alongside Existing Window U-Factor (Single ~1.10 / Old Double ~0.55) shows how sensitive annual heating savings (δu = 0.63) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Window U-Factor Heat Loss & Double/Triple Pane Upgrade Calculator?",
      "answer": "Valid numeric bounds include Total Window Glazing Area (5 to 100000) and Existing Window U-Factor (Single ~1.10 / Old Double ~0.55) (0.1 to 2); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Window U-Factor Heat Loss & Double/Triple Pane Upgrade figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ],
  "roof-snow-dead-load-structural-calculator": [
    {
      "question": "Using Roof Snow Load & Ice Accumulation Structural Weight defaults, what result does the governing formula produce?",
      "answer": "The Roof Snow Load & Ice Accumulation Structural Weight Calculator evaluates Load_psf = SnowDepth_in × (Density_pcf ÷ 12) | TotalTons = (Area_ft² × Load_psf) ÷ 2,000. With default inputs (Horizontal Roof Footprint Area = 2200 ft², Accumulated Snow / Ice Depth = 18 in, Snow / Ice Density Category = packed), the engine returns 24 lb/ft² (psf) (Uniform Roof Snow Load Pressure). Alongside that headline metric, it reports Metric Snow Load: 1.15 kPa (117 kg/m²) and Total Roof Weight Burden: 26.4 US Tons (52800 lb)."
    },
    {
      "question": "Sensitivity check for Roof Snow Load & Ice Accumulation Structural Weight: moving Accumulated Snow / Ice Depth from 18 in to 22.5 in.",
      "answer": "Holding other Roof Snow Load & Ice Accumulation Structural Weight fields at their baseline values and changing Accumulated Snow / Ice Depth from 18 in to 22.5 in shifts the primary output from 24 lb/ft² (psf) to 30 lb/ft² (psf). Testing Accumulated Snow / Ice Depth alongside Horizontal Roof Footprint Area shows how sensitive uniform roof snow load pressure is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Roof Snow Load & Ice Accumulation Structural Weight?",
      "answer": "Valid numeric bounds include Horizontal Roof Footprint Area (20 to 500000) and Accumulated Snow / Ice Depth (0 to 300); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Roof Snow Load & Ice Accumulation Structural Weight figures in the field. Primary reference: Roof Pitch — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Roof_pitch)."
    }
  ],
  "aquarium-volume-heater-wattage-calculator": [
    {
      "question": "Under default settings, what Gross Aquarium Capacity does Aquarium Volume, Filled Weight & Heater Wattage yield?",
      "answer": "The Aquarium Volume, Filled Weight & Heater Wattage Calculator evaluates Gallons = (L × W × H_in) ÷ 231 | RecHeater_W ≈ Liters × (ΔT_°C × 0.14). With default inputs (Tank Length = 48 in, Tank Width (Depth) = 18 in, Tank Height = 21 in), the engine returns 78.5 US Gallons (Gross Aquarium Capacity). Alongside that headline metric, it reports Metric Volume: 297 Liters and Water Weight Alone (excl. glass/rock): 655 lb (297 kg)."
    },
    {
      "question": "If Tank Length changes from 48 in to 60 in, how does Aquarium Volume, Filled Weight & Heater Wattage shift?",
      "answer": "Holding other Aquarium Volume, Filled Weight & Heater Wattage fields at their baseline values and changing Tank Length from 48 in to 60 in shifts the primary output from 78.5 US Gallons to 98.2 US Gallons. Testing Tank Length alongside Tank Width (Depth) shows how sensitive gross aquarium capacity is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Aquarium Volume, Filled Weight & Heater Wattage Calculator?",
      "answer": "Valid numeric bounds include Tank Length (4 to 500) and Tank Width (Depth) (4 to 200); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Aquarium Volume, Filled Weight & Heater Wattage figures in the field. Primary reference: Voltage Drop — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Voltage_drop)."
    }
  ],
  "coffee-espresso-brew-ratio-extraction-calculator": [
    {
      "question": "Calculate Coffee & Espresso Brew Ratio, Water Weight & Extraction Yield: what formula and default inputs drive the primary output?",
      "answer": "The Coffee & Espresso Brew Ratio, Water Weight & Extraction Yield Calculator evaluates Ratio = 1 : (Water_g ÷ Dose_g) | Extraction Yield % = (Beverage_g × TDS%) ÷ Dose_g. With default inputs (Dry Ground Coffee Dose = 20 g, Target Brew Ratio (Water parts per 1 Coffee, Pour-Over ~16, Espresso ~2) = 16, Refractometer / Est. TDS % (Filter ~1.35%, Espresso ~9%) = 1.35 %), the engine returns 320 grams Water (Target Brew Water (1:16)). Alongside that headline metric, it reports Expected Liquid Yield: 280 g and Extraction Yield (EY%): 18.9% — SCA Gold Cup Sweet Spot (18–22%)."
    },
    {
      "question": "Compare Coffee & Espresso Brew Ratio, Water Weight & Extraction Yield output at 20 g versus 25 g for Dry Ground Coffee Dose.",
      "answer": "Holding other Coffee & Espresso Brew Ratio, Water Weight & Extraction Yield fields at their baseline values and changing Dry Ground Coffee Dose from 20 g to 25 g shifts the primary output from 320 grams Water to 400 grams Water. Testing Dry Ground Coffee Dose alongside Target Brew Ratio (Water parts per 1 Coffee, Pour-Over ~16, Espresso ~2) shows how sensitive target brew water (1:16) is across realistic scenarios."
    },
    {
      "question": "Where do the Coffee & Espresso Brew Ratio, Water Weight & Extraction Yield conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Dry Ground Coffee Dose (1 to 1000) and Target Brew Ratio (Water parts per 1 Coffee, Pour-Over ~16, Espresso ~2) (1 to 35); out-of-range or non-finite entries are rejected before evaluation. Confirm safety factors, local building or NEC electrical codes, and manufacturer ratings before applying Coffee & Espresso Brew Ratio, Water Weight & Extraction Yield figures in the field. Primary reference: SI Unit Conversion Guide (SP 811) — NIST (National Institute of Standards and Technology, https://www.nist.gov/pml/special-publication-811)."
    }
  ]
};
