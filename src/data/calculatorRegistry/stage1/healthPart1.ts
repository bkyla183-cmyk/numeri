import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1HealthPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'apgar-newborn-viability-score-calculator',
    title: 'APGAR Newborn Assessment Score (0–10) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'APGAR = Appearance + Pulse + Grimace + Activity + Respiration (0–2 each)',
    inputs: [
      { id: 'appearance', label: 'Appearance (Skin Color, 0–2)', type: 'select', defaultValue: '2', options: [{ value: '0', label: '0 — Blue / Pale All Over' }, { value: '1', label: '1 — Pink Body, Blue Extremities' }, { value: '2', label: '2 — Completely Pink' }] },
      { id: 'pulse', label: 'Pulse (Heart Rate, 0–2)', type: 'select', defaultValue: '2', options: [{ value: '0', label: '0 — Absent' }, { value: '1', label: '1 — Below 100 bpm' }, { value: '2', label: '2 — ≥ 100 bpm' }] },
      { id: 'grimace', label: 'Grimace (Reflex Irritability, 0–2)', type: 'select', defaultValue: '2', options: [{ value: '0', label: '0 — No Response' }, { value: '1', label: '1 — Grimace / Feeble Cry' }, { value: '2', label: '2 — Vigorous Cry / Cough' }] },
      { id: 'activity', label: 'Activity (Muscle Tone, 0–2)', type: 'select', defaultValue: '2', options: [{ value: '0', label: '0 — Limp / Flaccid' }, { value: '1', label: '1 — Some Flexion' }, { value: '2', label: '2 — Active Motion' }] },
      { id: 'respiration', label: 'Respiration (Breathing Effort, 0–2)', type: 'select', defaultValue: '1', options: [{ value: '0', label: '0 — Absent' }, { value: '1', label: '1 — Slow / Irregular' }, { value: '2', label: '2 — Good Strong Cry' }] },
    ],
    compute: (n) => {
      const total = n.appearance + n.pulse + n.grimace + n.activity + n.respiration;
      const status = total >= 7 ? 'Reassuring (Routine Postnatal Care)' : total >= 4 ? 'Moderately Abnormal (Resuscitative Support)' : 'Critically Low (Immediate Resuscitation)';
      return {
        primary: total,
        unit: '/ 10 points',
        label: 'Total APGAR Score',
        secondary: [{ label: 'Clinical Classification', value: status }],
        steps: [`${n.appearance} + ${n.pulse} + ${n.grimace} + ${n.activity} + ${n.respiration} = ${total} / 10.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bishop-score-cervical-ripeness-induction-calculator',
    title: 'Bishop Score Cervical Ripeness & Labor Induction Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Bishop = Dilation(0–3) + Effacement(0–3) + Station(0–3) + Consistency(0–2) + Position(0–2)',
    inputs: [
      { id: 'dilation', label: 'Cervical Dilation (0–3 pts)', type: 'select', defaultValue: '2', options: [{ value: '0', label: '0 — Closed' }, { value: '1', label: '1 — 1–2 cm' }, { value: '2', label: '2 — 3–4 cm' }, { value: '3', label: '3 — ≥ 5 cm' }] },
      { id: 'effacement', label: 'Cervical Effacement (0–3 pts)', type: 'select', defaultValue: '2', options: [{ value: '0', label: '0 — 0–30%' }, { value: '1', label: '1 — 40–50%' }, { value: '2', label: '2 — 60–70%' }, { value: '3', label: '3 — ≥ 80%' }] },
      { id: 'station', label: 'Fetal Station (0–3 pts)', type: 'select', defaultValue: '1', options: [{ value: '0', label: '0 — −3' }, { value: '1', label: '1 — −2' }, { value: '2', label: '2 — −1 or 0' }, { value: '3', label: '3 — +1 or +2' }] },
      { id: 'consistency', label: 'Consistency (0–2 pts)', type: 'select', defaultValue: '1', options: [{ value: '0', label: '0 — Firm' }, { value: '1', label: '1 — Medium' }, { value: '2', label: '2 — Soft' }] },
      { id: 'position', label: 'Cervical Position (0–2 pts)', type: 'select', defaultValue: '1', options: [{ value: '0', label: '0 — Posterior' }, { value: '1', label: '1 — Mid-position' }, { value: '2', label: '2 — Anterior' }] },
    ],
    compute: (n) => {
      const score = n.dilation + n.effacement + n.station + n.consistency + n.position;
      return {
        primary: score,
        unit: '/ 13 points',
        label: 'Modified Bishop Score',
        secondary: [{ label: 'Induction Readiness', value: score >= 8 ? 'Favorable (High Vaginal Induction Success)' : score >= 6 ? 'Intermediate' : 'Unfavorable (Consider Cervical Ripening)' }],
        steps: [`Sum = ${score} / 13 points.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'fib-4-liver-fibrosis-index-calculator',
    title: 'FIB-4 Non-Invasive Liver Fibrosis Index Calculator',
    category: 'health-fitness',
    formulaDisplay: 'FIB-4 = (Age × AST) / (Platelets [10⁹/L] × √ALT)',
    inputs: [
      { id: 'age', label: 'Patient Age', type: 'number', unit: 'years', defaultValue: 52, min: 18, max: 110, step: 1 },
      { id: 'ast', label: 'AST (SGOT)', type: 'number', unit: 'U/L', defaultValue: 48, min: 1, max: 5000, step: 2 },
      { id: 'alt', label: 'ALT (SGPT)', type: 'number', unit: 'U/L', defaultValue: 42, min: 1, max: 5000, step: 2 },
      { id: 'platelets', label: 'Platelet Count (K/µL = 10⁹/L)', type: 'number', unit: '×10⁹/L', defaultValue: 165, min: 10, max: 1200, step: 5 },
    ],
    compute: (n) => {
      if (n.age <= 0 || n.ast <= 0 || n.alt <= 0 || n.platelets <= 0) return { primary: 0, unit: '', label: '', error: 'Age and lab values must be > 0.' };
      const fib4 = (n.age * n.ast) / (n.platelets * Math.sqrt(n.alt));
      const risk = fib4 < 1.3 ? 'Low Risk Advanced Fibrosis (<1.30)' : fib4 <= 2.67 ? 'Indeterminate Zone (1.30–2.67)' : 'High Risk Advanced Fibrosis (>2.67)';
      return {
        primary: fmtNum(fib4, 2),
        unit: 'FIB-4 index',
        label: 'FIB-4 Hepatic Fibrosis Score',
        secondary: [{ label: 'MASLD/NAFLD Risk Band', value: risk }],
        steps: [`(${n.age} × ${n.ast}) ÷ (${n.platelets} × √${n.alt}) = ${fmtNum(fib4, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'apri-ast-platelet-ratio-fibrosis-calculator',
    title: 'APRI (AST-to-Platelet Ratio Index) Liver Score Calculator',
    category: 'health-fitness',
    formulaDisplay: 'APRI = [(AST / AST_ULN) / Platelets(10⁹/L)] × 100',
    inputs: [
      { id: 'ast', label: 'Measured AST', type: 'number', unit: 'U/L', defaultValue: 64, min: 1, max: 5000, step: 2 },
      { id: 'astUln', label: 'Lab AST Upper Limit of Normal (ULN)', type: 'number', unit: 'U/L', defaultValue: 40, min: 10, max: 100, step: 2 },
      { id: 'platelets', label: 'Platelet Count', type: 'number', unit: '×10⁹/L', defaultValue: 140, min: 10, max: 1200, step: 5 },
    ],
    compute: (n) => {
      if (n.ast <= 0 || n.astUln <= 0 || n.platelets <= 0) return { primary: 0, unit: '', label: '', error: 'Lab inputs must be > 0.' };
      const apri = ((n.ast / n.astUln) / n.platelets) * 100;
      return {
        primary: fmtNum(apri, 2),
        unit: 'APRI score',
        label: 'AST-to-Platelet Ratio Index',
        secondary: [{ label: 'WHO Cirrhosis Screening Band', value: apri < 0.5 ? 'Low Fibrosis Likelihood (<0.5)' : apri < 1.5 ? 'Intermediate / Monitor' : 'Elevated Fibrosis Risk (≥1.5)' }],
        steps: [`((${n.ast}/${n.astUln}) ÷ ${n.platelets}) × 100 = ${fmtNum(apri, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'friedewald-ldl-martins-cholesterol-calculator',
    title: 'Friedewald LDL-C & VLDL Cholesterol Estimator (mg/dL)',
    category: 'health-fitness',
    formulaDisplay: 'VLDL = TG / 5;  LDL-C = Total Cholesterol − HDL − (TG / 5)  [valid TG < 400]',
    inputs: [
      { id: 'tc', label: 'Total Cholesterol', type: 'number', unit: 'mg/dL', defaultValue: 210, min: 40, max: 1000, step: 5 },
      { id: 'hdl', label: 'HDL Cholesterol', type: 'number', unit: 'mg/dL', defaultValue: 52, min: 5, max: 200, step: 2 },
      { id: 'tg', label: 'Fasting Triglycerides (Valid < 400)', type: 'number', unit: 'mg/dL', defaultValue: 140, min: 10, max: 399, step: 5 },
    ],
    compute: (n) => {
      if (n.tc <= 0 || n.hdl <= 0 || n.tg <= 0 || n.tg >= 400) return { primary: 0, unit: '', label: '', error: 'Valid lipids and TG < 400 mg/dL required for Friedewald.' };
      const vldl = n.tg / 5;
      const ldl = Math.max(0, n.tc - n.hdl - vldl);
      const nonHdl = n.tc - n.hdl;
      return {
        primary: fmtNum(ldl, 1),
        unit: 'mg/dL estimated LDL-C',
        label: 'Estimated LDL Cholesterol',
        secondary: [
          { label: 'Non-HDL Cholesterol', value: `${fmtNum(nonHdl, 1)} mg/dL` },
          { label: 'Estimated VLDL (TG/5)', value: `${fmtNum(vldl, 1)} mg/dL` },
        ],
        steps: [`${n.tc} − ${n.hdl} − (${n.tg}/5) = ${fmtNum(ldl, 1)} mg/dL.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cockcroft-gault-ibw-adjusted-renal-calculator',
    title: 'Cockcroft-Gault CrCl With Devine IBW & Adjusted Weight Calculator',
    category: 'health-fitness',
    formulaDisplay: 'CrCl = [(140−Age) × Wt_kg / (72 × SCr)] × (0.85 if F)',
    inputs: [
      { id: 'sex', label: 'Biological Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'age', label: 'Age', type: 'number', unit: 'years', defaultValue: 64, min: 18, max: 110, step: 1 },
      { id: 'heightCm', label: 'Height', type: 'number', unit: 'cm', defaultValue: 175, min: 120, max: 230, step: 1 },
      { id: 'actualKg', label: 'Actual Body Weight', type: 'number', unit: 'kg', defaultValue: 96, min: 25, max: 300, step: 1 },
      { id: 'scr', label: 'Serum Creatinine (SCr)', type: 'number', unit: 'mg/dL', defaultValue: 1.25, min: 0.2, max: 20, step: 0.05 },
    ],
    compute: (n, raw) => {
      if (n.age < 18 || n.heightCm <= 0 || n.actualKg <= 0 || n.scr <= 0) return { primary: 0, unit: '', label: '', error: 'All physical & lab measurements must be positive.' };
      const isF = raw.sex === 'female';
      const htIn = n.heightCm / 2.54;
      const ibw = Math.max(30, (isF ? 45.5 : 50) + 2.3 * (htIn - 60));
      const adjBw = ibw + 0.4 * (n.actualKg - ibw);
      const dosingWt = n.actualKg < ibw ? n.actualKg : n.actualKg > ibw * 1.25 ? adjBw : ibw;
      const crcl = (((140 - n.age) * dosingWt) / (72 * n.scr)) * (isF ? 0.85 : 1);
      return {
        primary: fmtNum(crcl, 1),
        unit: 'mL/min CrCl',
        label: 'Dosing-Weight Cockcroft-Gault CrCl',
        secondary: [
          { label: 'Devine Ideal Body Weight (IBW)', value: `${fmtNum(ibw, 1)} kg` },
          { label: 'Weight Used for Renal Dosing', value: `${fmtNum(dosingWt, 1)} kg` },
        ],
        steps: [`IBW=${fmtNum(ibw, 1)} kg, Dosing Wt=${fmtNum(dosingWt, 1)} kg → CrCl = ${fmtNum(crcl, 1)} mL/min.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'winters-formula-metabolic-acidosis-pco2-calculator',
    title: "Winter's Formula Expected PaCO₂ Compensation Calculator",
    category: 'health-fitness',
    formulaDisplay: 'Expected PaCO₂ = (1.5 × HCO₃⁻) + 8  ± 2 mmHg',
    inputs: [
      { id: 'hco3', label: 'Measured Serum Bicarbonate (HCO₃⁻)', type: 'number', unit: 'mEq/L', defaultValue: 14, min: 2, max: 45, step: 1 },
      { id: 'actualPaco2', label: 'Measured Arterial PaCO₂', type: 'number', unit: 'mmHg', defaultValue: 29, min: 8, max: 120, step: 1 },
    ],
    compute: (n) => {
      if (n.hco3 <= 0 || n.actualPaco2 <= 0) return { primary: 0, unit: '', label: '', error: 'HCO3 and PaCO2 must be > 0.' };
      const exp = 1.5 * n.hco3 + 8;
      const lo = exp - 2, hi = exp + 2;
      const comp = n.actualPaco2 < lo ? 'Concomitant Respiratory Alkalosis' : n.actualPaco2 > hi ? 'Concomitant Respiratory Acidosis' : 'Appropriate Respiratory Compensation';
      return {
        primary: fmtNum(exp, 1),
        unit: 'mmHg (±2 range)',
        label: 'Expected Winter PaCO₂',
        secondary: [
          { label: 'Expected Compensation Window', value: `${fmtNum(lo, 1)} – ${fmtNum(hi, 1)} mmHg` },
          { label: 'Acid-Base Interpretation', value: comp },
        ],
        steps: [`1.5×${n.hco3} + 8 = ${fmtNum(exp, 1)} mmHg (window ${fmtNum(lo, 1)}–${fmtNum(hi, 1)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'parkland-burn-resuscitation-fluid-calculator',
    title: 'Parkland Burn Formula 24-Hour Crystalloid Resuscitation Calculator',
    category: 'health-fitness',
    formulaDisplay: '24h Total = 4 mL × Weight(kg) × %TBSA;  50% in first 8h post-burn',
    inputs: [
      { id: 'weightKg', label: 'Patient Weight', type: 'number', unit: 'kg', defaultValue: 75, min: 3, max: 300, step: 2 },
      { id: 'tbsaPct', label: 'Partial/Full-Thickness Burn Area (%TBSA)', type: 'number', unit: '%', defaultValue: 30, min: 1, max: 100, step: 2 },
    ],
    compute: (n) => {
      if (n.weightKg <= 0 || n.tbsaPct <= 0 || n.tbsaPct > 100) return { primary: 0, unit: '', label: '', error: 'Weight > 0 and %TBSA ∈ (0, 100] required.' };
      const totalMl = 4 * n.weightKg * n.tbsaPct;
      const first8Rate = (totalMl * 0.5) / 8;
      const next16Rate = (totalMl * 0.5) / 16;
      return {
        primary: fmtNum(totalMl, 0),
        unit: 'mL Lactated Ringer / 24h',
        label: 'Total 24-Hour Resuscitation Fluid',
        secondary: [
          { label: 'First 8 Hours Infusion Rate', value: `${fmtNum(first8Rate, 0)} mL/hr (${fmtStr(totalMl * 0.5, 0)} mL)` },
          { label: 'Hours 9–24 Infusion Rate', value: `${fmtNum(next16Rate, 0)} mL/hr` },
        ],
        steps: [`4 × ${n.weightKg} × ${n.tbsaPct} = ${fmtStr(totalMl, 0)} mL (half over first 8h = ${fmtNum(first8Rate, 0)} mL/hr).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'alvarado-appendicitis-mantrels-score-calculator',
    title: 'Alvarado (MANTRELS) Appendicitis Risk Score (0–10) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Score = Migration(1)+Anorexia(1)+Nausea(1)+RLQ Tender(2)+Rebound(1)+Fever(1)+WBC>10k(2)+LeftShift(1)',
    inputs: [
      { id: 'migr', label: 'RLQ Pain Migration (+1)', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'anor', label: 'Anorexia (+1)', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'naus', label: 'Nausea / Vomiting (+1)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'rlq', label: 'RLQ Tenderness (+2)', type: 'select', defaultValue: '2', options: [{ value: '0', label: 'No (0)' }, { value: '2', label: 'Yes (+2)' }] },
      { id: 'reb', label: 'Rebound Tenderness (+1)', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'temp', label: 'Elevated Temp ≥ 37.3°C (+1)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'wbc', label: 'Leukocytosis WBC > 10,000 (+2)', type: 'select', defaultValue: '2', options: [{ value: '0', label: 'No (0)' }, { value: '2', label: 'Yes (+2)' }] },
      { id: 'shift', label: 'Neutrophilia / Left Shift > 75% (+1)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
    ],
    compute: (n) => {
      const score = n.migr + n.anor + n.naus + n.rlq + n.reb + n.temp + n.wbc + n.shift;
      const tier = score <= 4 ? 'Low Likelihood (0–4)' : score <= 6 ? 'Equivocal — Imaging Warranted (5–6)' : 'High Likelihood Appendicitis (7–10)';
      return {
        primary: score,
        unit: '/ 10 points',
        label: 'Alvarado MANTRELS Score',
        secondary: [{ label: 'Risk Stratum', value: tier }],
        steps: [`Total MANTRELS points = ${score} / 10.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'has-bled-anticoagulation-bleeding-risk-calculator',
    title: 'HAS-BLED Atrial Fibrillation Major Bleeding Risk Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Score = HTN + Renal + Liver + Stroke + Bleed + Labile INR + Elderly(>65) + Drugs + Alcohol',
    inputs: [
      { id: 'htn', label: 'Uncontrolled Hypertension (SBP > 160)', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'renal', label: 'Abnormal Renal Function (Dialysis/SCr≥2.26)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'liver', label: 'Abnormal Liver Function (Cirrhosis/Bili>2×)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'stroke', label: 'Prior Stroke History', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'bleed', label: 'Prior Major Bleeding / Predisposition', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'inr', label: 'Labile INR (TTR < 60% on Warfarin)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'elderly', label: 'Age > 65 Years', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'drugs', label: 'Antiplatelets / NSAIDs Use', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'alcohol', label: 'Alcohol ≥ 8 Drinks/Wk', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No (0)' }, { value: '1', label: 'Yes (+1)' }] },
    ],
    compute: (n) => {
      const s = n.htn + n.renal + n.liver + n.stroke + n.bleed + n.inr + n.elderly + n.drugs + n.alcohol;
      return {
        primary: s,
        unit: '/ 9 points',
        label: 'HAS-BLED Risk Score',
        secondary: [{ label: 'Annual Bleed Risk Tier', value: s >= 3 ? 'High Bleeding Risk (≥3 — Address Modifiable Factors)' : 'Low–Moderate Risk (0–2)' }],
        steps: [`HAS-BLED total = ${s} / 9.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sofa-sequential-organ-failure-score-calculator',
    title: 'SOFA (Sequential Organ Failure Assessment) ICU Score Calculator',
    category: 'health-fitness',
    formulaDisplay: 'SOFA = Resp(0–4) + Coag(0–4) + Liver(0–4) + Cardio(0–4) + CNS(0–4) + Renal(0–4)',
    inputs: [
      { id: 'pfRatio', label: 'PaO₂ / FiO₂ Ratio', type: 'number', unit: 'mmHg', defaultValue: 260, min: 30, max: 700, step: 20 },
      { id: 'platelets', label: 'Platelets', type: 'number', unit: '×10³/µL', defaultValue: 110, min: 5, max: 1000, step: 10 },
      { id: 'bili', label: 'Total Bilirubin', type: 'number', unit: 'mg/dL', defaultValue: 1.8, min: 0.1, max: 50, step: 0.2 },
      { id: 'map', label: 'Mean Arterial Pressure (or Pressors)', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'MAP ≥ 70 mmHg (0)' }, { value: '1', label: 'MAP < 70 mmHg (1)' }, { value: '2', label: 'Dopamine ≤5 or Dobutamine (2)' }, { value: '3', label: 'Norepi ≤0.1 µg/kg/min (3)' }, { value: '4', label: 'Norepi >0.1 µg/kg/min (4)' }] },
      { id: 'gcs', label: 'Glasgow Coma Scale (3–15)', type: 'number', defaultValue: 14, min: 3, max: 15, step: 1 },
      { id: 'cr', label: 'Serum Creatinine', type: 'number', unit: 'mg/dL', defaultValue: 1.5, min: 0.2, max: 20, step: 0.2 },
    ],
    compute: (n) => {
      if (n.pfRatio <= 0 || n.platelets <= 0 || n.bili <= 0 || n.cr <= 0 || n.gcs < 3 || n.gcs > 15) {
        return { primary: 0, unit: '', label: '', error: 'Valid ICU parameters and GCS 3–15 required.' };
      }
      const pResp = n.pfRatio >= 400 ? 0 : n.pfRatio >= 300 ? 1 : n.pfRatio >= 200 ? 2 : n.pfRatio >= 100 ? 3 : 4;
      const pCoag = n.platelets >= 150 ? 0 : n.platelets >= 100 ? 1 : n.platelets >= 50 ? 2 : n.platelets >= 20 ? 3 : 4;
      const pLiv = n.bili < 1.2 ? 0 : n.bili < 2.0 ? 1 : n.bili < 6.0 ? 2 : n.bili < 12.0 ? 3 : 4;
      const pCns = n.gcs === 15 ? 0 : n.gcs >= 13 ? 1 : n.gcs >= 10 ? 2 : n.gcs >= 6 ? 3 : 4;
      const pRen = n.cr < 1.2 ? 0 : n.cr < 2.0 ? 1 : n.cr < 3.5 ? 2 : n.cr < 5.0 ? 3 : 4;
      const tot = pResp + pCoag + pLiv + n.map + pCns + pRen;
      return {
        primary: tot,
        unit: '/ 24 points',
        label: 'Total ICU SOFA Score',
        secondary: [{ label: 'Subscores (R/C/L/CV/CNS/Ren)', value: `${pResp}/${pCoag}/${pLiv}/${n.map}/${pCns}/${pRen}` }],
        steps: [`Total SOFA = ${tot} / 24.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'qsofa-sepsis-screening-bedside-calculator',
    title: 'qSOFA Quick Sepsis Bedside Screening Score (0–3)',
    category: 'health-fitness',
    formulaDisplay: 'qSOFA = (RR ≥ 22) + (SBP ≤ 100) + (Altered Mentation GCS < 15)',
    inputs: [
      { id: 'rr', label: 'Respiratory Rate', type: 'number', unit: 'breaths/min', defaultValue: 24, min: 4, max: 70, step: 1 },
      { id: 'sbp', label: 'Systolic Blood Pressure', type: 'number', unit: 'mmHg', defaultValue: 96, min: 30, max: 280, step: 2 },
      { id: 'altered', label: 'Altered Mental Status (GCS < 15)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'Alert (GCS 15) — 0' }, { value: '1', label: 'Altered (GCS < 15) — +1' }] },
    ],
    compute: (n) => {
      if (n.rr <= 0 || n.sbp <= 0) return { primary: 0, unit: '', label: '', error: 'Vital signs must be > 0.' };
      const score = (n.rr >= 22 ? 1 : 0) + (n.sbp <= 100 ? 1 : 0) + n.altered;
      return {
        primary: score,
        unit: '/ 3 points',
        label: 'qSOFA Bedside Score',
        secondary: [{ label: 'Sepsis Triage Flag', value: score >= 2 ? 'Positive (≥2: High Risk Poor Outcome)' : 'Negative (<2 Points)' }],
        steps: [`RR≥22 (${n.rr >= 22 ? 1 : 0}) + SBP≤100 (${n.sbp <= 100 ? 1 : 0}) + AMS (${n.altered}) = ${score}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'news2-national-early-warning-score-calculator',
    title: 'NEWS2 Acute Clinical Early Warning Score Calculator',
    category: 'health-fitness',
    formulaDisplay: 'NEWS2 = RR + SpO₂(Scale1) + O₂ Supplementation + SBP + HR + Consciousness + Temp',
    inputs: [
      { id: 'rr', label: 'Respiratory Rate', type: 'number', unit: '/min', defaultValue: 22, min: 4, max: 60, step: 1 },
      { id: 'spo2', label: 'SpO₂ Oxygen Saturation', type: 'number', unit: '%', defaultValue: 95, min: 50, max: 100, step: 1 },
      { id: 'onO2', label: 'Supplemental Oxygen?', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'Room Air (0)' }, { value: '2', label: 'On Oxygen (+2)' }] },
      { id: 'sbp', label: 'Systolic BP', type: 'number', unit: 'mmHg', defaultValue: 112, min: 40, max: 260, step: 5 },
      { id: 'hr', label: 'Heart Rate', type: 'number', unit: 'bpm', defaultValue: 96, min: 20, max: 240, step: 2 },
      { id: 'tempC', label: 'Body Temperature', type: 'number', unit: '°C', defaultValue: 38.2, min: 30, max: 43, step: 0.2 },
      { id: 'avpu', label: 'Consciousness (ACVPU)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'Alert (0)' }, { value: '3', label: 'Confusion / Voice / Pain / Unresp (+3)' }] },
    ],
    compute: (n) => {
      if (n.rr <= 0 || n.spo2 <= 0 || n.sbp <= 0 || n.hr <= 0) return { primary: 0, unit: '', label: '', error: 'Vital signs must be > 0.' };
      const rPt = n.rr <= 8 ? 3 : n.rr <= 11 ? 1 : n.rr <= 20 ? 0 : n.rr <= 24 ? 2 : 3;
      const oPt = n.spo2 <= 91 ? 3 : n.spo2 <= 93 ? 2 : n.spo2 <= 95 ? 1 : 0;
      const bpPt = n.sbp <= 90 ? 3 : n.sbp <= 100 ? 2 : n.sbp <= 110 ? 1 : n.sbp <= 219 ? 0 : 3;
      const hPt = n.hr <= 40 ? 3 : n.hr <= 50 ? 1 : n.hr <= 90 ? 0 : n.hr <= 110 ? 1 : n.hr <= 130 ? 2 : 3;
      const tPt = n.tempC <= 35.0 ? 3 : n.tempC <= 36.0 ? 1 : n.tempC <= 38.0 ? 0 : n.tempC <= 39.0 ? 1 : 2;
      const score = rPt + oPt + n.onO2 + bpPt + hPt + tPt + n.avpu;
      return {
        primary: score,
        unit: 'NEWS2 points',
        label: 'Aggregate NEWS2 Clinical Score',
        secondary: [{ label: 'Clinical Response Tier', value: score >= 7 ? 'High Risk (Emergency Assessment)' : score >= 5 ? 'Medium Risk (Urgent Review)' : 'Low Clinical Risk (0–4)' }],
        steps: [`NEWS2 = ${rPt}+${oPt}+${n.onO2}+${bpPt}+${hPt}+${tPt}+${n.avpu} = ${score}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'serum-ascites-albumin-gradient-saag-calculator',
    title: 'SAAG (Serum-Ascites Albumin Gradient) Portal Hypertension Calculator',
    category: 'health-fitness',
    formulaDisplay: 'SAAG = Serum Albumin (g/dL) − Ascites Fluid Albumin (g/dL)',
    inputs: [
      { id: 'serumAlb', label: 'Serum Albumin', type: 'number', unit: 'g/dL', defaultValue: 3.4, min: 0.5, max: 7, step: 0.1 },
      { id: 'ascitesAlb', label: 'Ascitic Fluid Albumin', type: 'number', unit: 'g/dL', defaultValue: 1.2, min: 0.1, max: 6, step: 0.1 },
    ],
    compute: (n) => {
      if (n.serumAlb <= 0 || n.ascitesAlb < 0) return { primary: 0, unit: '', label: '', error: 'Albumin measurements must be valid positive values.' };
      const saag = n.serumAlb - n.ascitesAlb;
      return {
        primary: fmtNum(saag, 2),
        unit: 'g/dL',
        label: 'Serum-Ascites Albumin Gradient',
        secondary: [{ label: 'Etiology Pattern', value: saag >= 1.1 ? 'High SAAG (≥1.1 g/dL — Portal Hypertension Likely)' : 'Low SAAG (<1.1 g/dL — Non-Portal Cause)' }],
        steps: [`${n.serumAlb} − ${n.ascitesAlb} = ${fmtNum(saag, 2)} g/dL.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'light-criteria-pleural-effusion-transudate-calculator',
    title: "Light's Criteria Pleural Effusion (Exudate vs Transudate) Calculator",
    category: 'health-fitness',
    formulaDisplay: 'Exudate if: Fluid/Serum Protein > 0.5 OR Fluid/Serum LDH > 0.6 OR Fluid LDH > ⅔ Serum LDH ULN',
    inputs: [
      { id: 'pProt', label: 'Pleural Fluid Total Protein', type: 'number', unit: 'g/dL', defaultValue: 3.6, min: 0.1, max: 15, step: 0.2 },
      { id: 'sProt', label: 'Serum Total Protein', type: 'number', unit: 'g/dL', defaultValue: 6.4, min: 1, max: 15, step: 0.2 },
      { id: 'pLdh', label: 'Pleural Fluid LDH', type: 'number', unit: 'U/L', defaultValue: 210, min: 1, max: 10000, step: 10 },
      { id: 'sLdh', label: 'Serum LDH', type: 'number', unit: 'U/L', defaultValue: 190, min: 10, max: 10000, step: 10 },
      { id: 'sLdhUln', label: 'Lab Serum LDH Upper Limit (ULN)', type: 'number', unit: 'U/L', defaultValue: 225, min: 50, max: 1000, step: 10 },
    ],
    compute: (n) => {
      if (n.sProt <= 0 || n.sLdh <= 0 || n.sLdhUln <= 0) return { primary: 0, unit: '', label: '', error: 'Serum baselines must be > 0.' };
      const protRatio = n.pProt / n.sProt;
      const ldhRatio = n.pLdh / n.sLdh;
      const ulnCut = (2 / 3) * n.sLdhUln;
      const c1 = protRatio > 0.5;
      const c2 = ldhRatio > 0.6;
      const c3 = n.pLdh > ulnCut;
      const met = (c1 ? 1 : 0) + (c2 ? 1 : 0) + (c3 ? 1 : 0);
      return {
        primary: met >= 1 ? 'Exudate' : 'Transudate',
        unit: `(${met}/3 Light criteria met)`,
        label: "Light's Criteria Classification",
        secondary: [
          { label: 'Fluid / Serum Protein Ratio (>0.5)', value: `${fmtNum(protRatio, 2)} (${c1 ? 'Exudative' : 'Transudative'})` },
          { label: 'Fluid / Serum LDH Ratio (>0.6)', value: `${fmtNum(ldhRatio, 2)} (${c2 ? 'Exudative' : 'Transudative'})` },
          { label: 'Fluid LDH vs ⅔ ULN', value: `${n.pLdh} vs ${fmtNum(ulnCut, 0)} U/L (${c3 ? 'Exudative' : 'Transudative'})` },
        ],
        steps: [`Protein ratio=${fmtNum(protRatio, 2)}, LDH ratio=${fmtNum(ldhRatio, 2)} → ${met}/3 criteria met.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'phenytoin-corrected-albumin-level-calculator',
    title: 'Winter-Tozer Corrected Phenytoin (Low Albumin / Renal) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'C_corr = C_measured / [(k × Albumin) + 0.1]  (k=0.20 normal, k=0.10 CrCl<10)',
    inputs: [
      { id: 'measured', label: 'Measured Total Phenytoin', type: 'number', unit: 'mcg/mL', defaultValue: 9.0, min: 0.1, max: 100, step: 0.5 },
      { id: 'albumin', label: 'Serum Albumin', type: 'number', unit: 'g/dL', defaultValue: 2.3, min: 0.5, max: 6, step: 0.1 },
      { id: 'renalStatus', label: 'Renal Clearance Profile', type: 'select', defaultValue: '0.2', options: [{ value: '0.2', label: 'CrCl ≥ 20 mL/min (Normal Binding, k=0.20)' }, { value: '0.1', label: 'CrCl < 10 mL/min / ESRD (Uremic, k=0.10)' }] },
    ],
    compute: (n) => {
      if (n.measured <= 0 || n.albumin <= 0) return { primary: 0, unit: '', label: '', error: 'Phenytoin and albumin must be > 0.' };
      const denom = n.renalStatus * n.albumin + 0.1;
      const corr = n.measured / denom;
      return {
        primary: fmtNum(corr, 1),
        unit: 'mcg/mL (Therapeutic 10–20)',
        label: 'Albumin-Corrected Phenytoin Level',
        secondary: [{ label: 'Correction Denominator', value: fmtNum(denom, 3) }],
        steps: [`${n.measured} ÷ (${n.renalStatus}×${n.albumin} + 0.1) = ${fmtNum(corr, 1)} mcg/mL.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'steroid-prednisone-glucocorticoid-equivalence-calculator',
    title: 'Corticosteroid Anti-Inflammatory Dose Equivalence Converter',
    category: 'health-fitness',
    formulaDisplay: 'Equivalence Potency: Hydrocortisone 20 = Prednisone 5 = Methylprednisolone 4 = Dexamethasone 0.75 mg',
    inputs: [
      { id: 'doseMg', label: 'Current Corticosteroid Dose', type: 'number', unit: 'mg', defaultValue: 40, min: 0.1, max: 5000, step: 2 },
      {
        id: 'fromSteroid',
        label: 'Source Corticosteroid',
        type: 'select',
        defaultValue: '5',
        options: [
          { value: '20', label: 'Hydrocortisone (Potency eq 20 mg)' },
          { value: '5', label: 'Prednisone / Prednisolone (Potency eq 5 mg)' },
          { value: '4', label: 'Methylprednisolone / Triamcinolone (4 mg)' },
          { value: '0.75', label: 'Dexamethasone (Potency eq 0.75 mg)' },
        ],
      },
      {
        id: 'toSteroid',
        label: 'Target Corticosteroid',
        type: 'select',
        defaultValue: '0.75',
        options: [
          { value: '20', label: 'Hydrocortisone' },
          { value: '5', label: 'Prednisone / Prednisolone' },
          { value: '4', label: 'Methylprednisolone' },
          { value: '0.75', label: 'Dexamethasone' },
        ],
      },
    ],
    compute: (n) => {
      if (n.doseMg <= 0) return { primary: 0, unit: '', label: '', error: 'Dose must be > 0 mg.' };
      const eqDose = (n.doseMg / n.fromSteroid) * n.toSteroid;
      const predEq = (n.doseMg / n.fromSteroid) * 5;
      return {
        primary: fmtNum(eqDose, 2),
        unit: 'mg equivalent target dose',
        label: 'Anti-Inflammatory Equivalent Dose',
        secondary: [{ label: 'Prednisone Equivalent Baseline', value: `${fmtNum(predEq, 1)} mg` }],
        steps: [`${n.doseMg} mg × (${n.toSteroid} ÷ ${n.fromSteroid}) = ${fmtNum(eqDose, 2)} mg.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'opioid-morphine-milligram-equivalents-mme-calculator',
    title: 'CDC Morphine Milligram Equivalents (MME/Day) Safety Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Daily MME = Strength_mg × Doses_per_Day × CDC Conversion Factor',
    inputs: [
      {
        id: 'factor',
        label: 'Opioid Agent (CDC Factor)',
        type: 'select',
        defaultValue: '1.5',
        options: [
          { value: '0.15', label: 'Codeine (0.15)' },
          { value: '0.2', label: 'Tramadol (0.2)' },
          { value: '1.0', label: 'Hydrocodone / Morphine (1.0)' },
          { value: '1.5', label: 'Oxycodone (1.5)' },
          { value: '4.0', label: 'Hydromorphone (4.0)' },
        ],
      },
      { id: 'mgPerDose', label: 'Tablet Dose Strength', type: 'number', unit: 'mg', defaultValue: 10, min: 0.5, max: 500, step: 2.5 },
      { id: 'dosesDay', label: 'Units Taken per 24 Hours', type: 'number', defaultValue: 4, min: 1, max: 24, step: 1 },
    ],
    compute: (n) => {
      if (n.mgPerDose <= 0 || n.dosesDay < 1) return { primary: 0, unit: '', label: '', error: 'Dose and daily frequency must be > 0.' };
      const mme = n.mgPerDose * Math.trunc(n.dosesDay) * n.factor;
      return {
        primary: fmtNum(mme, 1),
        unit: 'MME / day',
        label: 'Total Daily Morphine Equivalents',
        secondary: [{ label: 'CDC Guideline Threshold Flag', value: mme >= 90 ? '≥90 MME (Avoid / Specialist Justification)' : mme >= 50 ? '≥50 MME (Increased Overdose Risk)' : '<50 MME' }],
        steps: [`${n.mgPerDose} mg × ${Math.trunc(n.dosesDay)}/day × ${n.factor} = ${fmtNum(mme, 1)} MME/day.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'vancomycin-loading-maintenance-dose-weight-calculator',
    title: 'Vancomycin IV Weight-Based Loading & Maintenance Dose Estimator',
    category: 'health-fitness',
    formulaDisplay: 'Load = 25 mg/kg;  Maintenance = 15–20 mg/kg (Rounded to nearest 250 mg)',
    inputs: [
      { id: 'weightKg', label: 'Actual Body Weight', type: 'number', unit: 'kg', defaultValue: 78, min: 15, max: 250, step: 2 },
      { id: 'loadMgKg', label: 'Loading Target (20–30 mg/kg)', type: 'number', unit: 'mg/kg', defaultValue: 25, min: 15, max: 35, step: 2.5 },
      { id: 'maintMgKg', label: 'Maintenance Target (15–20 mg/kg)', type: 'number', unit: 'mg/kg', defaultValue: 15, min: 10, max: 25, step: 2.5 },
    ],
    compute: (n) => {
      if (n.weightKg <= 0 || n.loadMgKg <= 0 || n.maintMgKg <= 0) return { primary: 0, unit: '', label: '', error: 'Weight and mg/kg targets must be > 0.' };
      const rawLoad = Math.min(3000, n.weightKg * n.loadMgKg);
      const rndLoad = Math.round(rawLoad / 250) * 250;
      const rndMaint = Math.min(2000, Math.round((n.weightKg * n.maintMgKg) / 250) * 250);
      return {
        primary: rndMaint,
        unit: 'mg IV per dose (q12h/AUC-guided)',
        label: 'Rounded Maintenance Dose',
        secondary: [
          { label: 'Rounded Loading Dose (Max 3g)', value: `${rndLoad} mg IV` },
          { label: 'Unrounded Exact Maint.', value: `${fmtNum(n.weightKg * n.maintMgKg, 0)} mg` },
        ],
        steps: [`${n.weightKg}kg × ${n.maintMgKg}mg/kg → ${rndMaint} mg; Load ${rndLoad} mg.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'weight-based-pediatric-acetaminophen-ibuprofen-dose-calculator',
    title: 'Pediatric Acetaminophen & Ibuprofen Liquid Suspension Dose Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Acetaminophen = 15 mg/kg (160mg/5mL);  Ibuprofen (≥6m) = 10 mg/kg (100mg/5mL)',
    inputs: [
      { id: 'weightKg', label: 'Child Weight', type: 'number', unit: 'kg', defaultValue: 16, min: 3, max: 90, step: 0.5 },
    ],
    compute: (n) => {
      if (n.weightKg < 2.5 || n.weightKg > 120) return { primary: 0, unit: '', label: '', error: 'Enter pediatric weight between 2.5 and 120 kg.' };
      const acetMg = Math.min(1000, 15 * n.weightKg);
      const acetMl = (acetMg / 160) * 5;
      const ibuMg = Math.min(800, 10 * n.weightKg);
      const ibuMl = (ibuMg / 100) * 5;
      return {
        primary: fmtNum(acetMl, 1),
        unit: 'mL (160 mg/5mL Acetaminophen q4–6h)',
        label: 'Acetaminophen 15 mg/kg Single Dose',
        secondary: [
          { label: 'Acetaminophen Milligrams', value: `${fmtNum(acetMg, 0)} mg` },
          { label: 'Ibuprofen 10 mg/kg (100mg/5mL, ≥6mo)', value: `${fmtNum(ibuMl, 1)} mL (${fmtNum(ibuMg, 0)} mg q6h)` },
        ],
        steps: [`15×${n.weightKg} = ${fmtNum(acetMg, 0)} mg (${fmtNum(acetMl, 1)} mL of 160mg/5mL).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'harris-benedict-revised-energy-expenditure-calculator',
    title: 'Revised Harris-Benedict (Roza-Shizgal) BMR & Daily Calorie Calculator',
    category: 'health-fitness',
    formulaDisplay: 'M: 88.362 + 13.397W + 4.799H − 5.677A;  F: 447.593 + 9.247W + 3.098H − 4.330A',
    inputs: [
      { id: 'sex', label: 'Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'weightKg', label: 'Weight', type: 'number', unit: 'kg', defaultValue: 76, min: 25, max: 300, step: 1 },
      { id: 'heightCm', label: 'Height', type: 'number', unit: 'cm', defaultValue: 178, min: 100, max: 240, step: 1 },
      { id: 'age', label: 'Age', type: 'number', unit: 'years', defaultValue: 34, min: 15, max: 110, step: 1 },
      { id: 'act', label: 'Activity Multiplier', type: 'select', defaultValue: '1.55', options: [{ value: '1.2', label: '1.20 — Sedentary' }, { value: '1.375', label: '1.375 — Light' }, { value: '1.55', label: '1.55 — Moderate' }, { value: '1.725', label: '1.725 — Very Active' }] },
    ],
    compute: (n, raw) => {
      if (n.weightKg <= 0 || n.heightCm <= 0 || n.age <= 0) return { primary: 0, unit: '', label: '', error: 'Measurements must be > 0.' };
      const bmr =
        raw.sex === 'female'
          ? 447.593 + 9.247 * n.weightKg + 3.098 * n.heightCm - 4.33 * n.age
          : 88.362 + 13.397 * n.weightKg + 4.799 * n.heightCm - 5.677 * n.age;
      const tdee = bmr * n.act;
      return {
        primary: fmtNum(bmr, 0),
        unit: 'kcal/day BMR',
        label: 'Revised Harris-Benedict Basal Rate',
        secondary: [{ label: `Estimated Maintenance (×${n.act})`, value: `${fmtStr(tdee, 0)} kcal/day` }],
        steps: [`BMR = ${fmtNum(bmr, 0)} kcal/day → TDEE = ${fmtStr(tdee, 0)} kcal/day.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'schofield-pediatric-bmr-energy-calculator',
    title: 'WHO / Schofield Pediatric Basal Metabolic Energy Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Age- & Sex-Specific Schofield Weight+Height Regression (Ages 0–18)',
    inputs: [
      { id: 'sex', label: 'Child Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Boy' }, { value: 'female', label: 'Girl' }] },
      { id: 'age', label: 'Child Age (0.1–18 years)', type: 'number', unit: 'years', defaultValue: 8, min: 0.1, max: 18, step: 1 },
      { id: 'weightKg', label: 'Weight', type: 'number', unit: 'kg', defaultValue: 26, min: 2, max: 150, step: 0.5 },
    ],
    compute: (n, raw) => {
      if (n.age <= 0 || n.age > 18 || n.weightKg <= 0) return { primary: 0, unit: '', label: '', error: 'Valid pediatric age (≤18) and weight required.' };
      const m = raw.sex !== 'female';
      let bmr = 0;
      if (n.age < 3) bmr = m ? 59.512 * n.weightKg - 30.4 : 58.317 * n.weightKg - 31.1;
      else if (n.age < 10) bmr = m ? 22.706 * n.weightKg + 504.3 : 20.315 * n.weightKg + 485.9;
      else bmr = m ? 17.686 * n.weightKg + 658.2 : 13.384 * n.weightKg + 692.6;
      return {
        primary: fmtNum(bmr, 0),
        unit: 'kcal/day BMR',
        label: 'Schofield Pediatric Basal Energy',
        secondary: [{ label: 'Typical Active Pediatric Total (×1.55)', value: `${fmtStr(bmr * 1.55, 0)} kcal/day` }],
        steps: [`Schofield weight equation for age ${n.age}y (${raw.sex}) = ${fmtNum(bmr, 0)} kcal/day.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'quicki-insulin-sensitivity-check-index-calculator',
    title: 'QUICKI (Quantitative Insulin Sensitivity Check Index) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'QUICKI = 1 / [log₁₀(Fasting Insulin µU/mL) + log₁₀(Fasting Glucose mg/dL)]',
    inputs: [
      { id: 'insulin', label: 'Fasting Insulin', type: 'number', unit: 'µU/mL', defaultValue: 9.0, min: 0.5, max: 300, step: 0.5 },
      { id: 'glucose', label: 'Fasting Glucose', type: 'number', unit: 'mg/dL', defaultValue: 94, min: 30, max: 600, step: 2 },
    ],
    compute: (n) => {
      if (n.insulin <= 0 || n.glucose <= 0) return { primary: 0, unit: '', label: '', error: 'Insulin and glucose must be > 0.' };
      const denom = Math.log10(n.insulin) + Math.log10(n.glucose);
      if (denom <= 0) return { primary: 0, unit: '', label: '', error: 'Values outside QUICKI log domain.' };
      const quicki = 1 / denom;
      return {
        primary: fmtNum(quicki, 4),
        unit: 'QUICKI index',
        label: 'Insulin Sensitivity Score',
        secondary: [{ label: 'Sensitivity Interpretation', value: quicki < 0.3 ? 'Severe Insulin Resistance (<0.30)' : quicki < 0.34 ? 'Borderline / Reduced Sensitivity' : 'Healthy Sensitivity (≥0.34)' }],
        steps: [`1 / (log₁₀(${n.insulin}) + log₁₀(${n.glucose})) = ${fmtNum(quicki, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'tyg-triglyceride-glucose-insulin-resistance-calculator',
    title: 'TyG (Triglyceride-Glucose) Metabolic Resistance Index Calculator',
    category: 'health-fitness',
    formulaDisplay: 'TyG = ln[(Fasting Triglycerides mg/dL × Fasting Glucose mg/dL) / 2]',
    inputs: [
      { id: 'tg', label: 'Fasting Triglycerides', type: 'number', unit: 'mg/dL', defaultValue: 135, min: 15, max: 2000, step: 5 },
      { id: 'glucose', label: 'Fasting Plasma Glucose', type: 'number', unit: 'mg/dL', defaultValue: 95, min: 30, max: 600, step: 2 },
    ],
    compute: (n) => {
      if (n.tg <= 0 || n.glucose <= 0) return { primary: 0, unit: '', label: '', error: 'Triglycerides and glucose must be > 0.' };
      const tyg = Math.log((n.tg * n.glucose) / 2);
      return {
        primary: fmtNum(tyg, 3),
        unit: 'TyG score',
        label: 'Triglyceride-Glucose Index',
        secondary: [{ label: 'Cardiometabolic Threshold', value: tyg >= 8.8 ? 'Elevated Insulin Resistance Proxy (≥8.8)' : 'Below High-Risk Cutoff (<8.8)' }],
        steps: [`ln((${n.tg} × ${n.glucose}) / 2) = ${fmtNum(tyg, 3)}.`],
      };
    },
  })
];
