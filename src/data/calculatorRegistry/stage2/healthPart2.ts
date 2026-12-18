import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2HealthPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'aminoglycoside-dosing-weight-hartford-nomogram-calculator',
    title: 'Aminoglycoside Adjusted Dosing Weight & Hartford 7 mg/kg Dose Calculator',
    category: 'health-fitness',
    formulaDisplay: 'IBW = 50/45.5 + 2.3·(ht_in − 60); AdjBW = IBW + 0.4·(Actual − IBW) if Actual > 1.20·IBW; Dose = DW × mg/kg',
    inputs: [
      { id: 'sex', label: 'Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'heightCm', label: 'Height (cm)', type: 'number', defaultValue: 175, min: 100, max: 230, step: 1 },
      { id: 'weightKg', label: 'Actual Body Weight (kg)', type: 'number', defaultValue: 105, min: 20, max: 300, step: 1 },
      { id: 'mgPerKg', label: 'Target Dose (7 mg/kg Gent/Tobra, 15 mg/kg Amikacin)', type: 'number', defaultValue: 7, min: 1, max: 25, step: 0.5 },
    ],
    compute: (n, raw) => {
      if (n.heightCm <= 0 || n.weightKg <= 0 || n.mgPerKg <= 0) return { primary: 0, unit: '', label: '', error: 'All inputs must be positive.' };
      const htIn = n.heightCm / 2.54;
      const ibw = (raw.sex === 'female' ? 45.5 : 50) + 2.3 * Math.max(0, htIn - 60);
      const dw = n.weightKg < ibw ? n.weightKg : n.weightKg > 1.2 * ibw ? ibw + 0.4 * (n.weightKg - ibw) : ibw;
      const doseMg = dw * n.mgPerKg;
      return {
        primary: fmtNum(doseMg, 0),
        unit: 'mg',
        label: 'Recommended Initial Dose',
        secondary: [
          { label: 'Dosing Weight Selected (ABW / IBW / AdjBW)', value: `${fmtNum(dw, 1)} kg` },
          { label: 'Devine Ideal Body Weight (IBW)', value: `${fmtNum(ibw, 1)} kg` },
          { label: 'Weight Basis Used', value: n.weightKg < ibw ? 'Actual BW (< IBW)' : n.weightKg > 1.2 * ibw ? '40% Adjusted BW (>120% IBW)' : 'Ideal Body Weight' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'fick-cardiac-output-stroke-volume-svr-calculator',
    title: 'Fick Cardiac Output, Cardiac Index, Stroke Volume & SVR Calculator',
    category: 'health-fitness',
    formulaDisplay: 'CO = VO₂ / [13.4 × Hb × (SaO₂ − SvO₂)]; SVR = 80 × (MAP − CVP) / CO',
    inputs: [
      { id: 'vo2', label: 'Oxygen Consumption VO₂ (mL/min, est 125×BSA)', type: 'number', defaultValue: 240, min: 50, max: 1000, step: 10 },
      { id: 'hb', label: 'Hemoglobin (g/dL)', type: 'number', defaultValue: 13.5, min: 3, max: 22, step: 0.5 },
      { id: 'sao2', label: 'Arterial Saturation SaO₂ (%)', type: 'number', defaultValue: 98, min: 40, max: 100, step: 1 },
      { id: 'svo2', label: 'Mixed Venous SvO₂ (%)', type: 'number', defaultValue: 68, min: 10, max: 98, step: 1 },
      { id: 'bsa', label: 'Body Surface Area BSA (m²)', type: 'number', defaultValue: 1.9, min: 0.3, max: 3.5, step: 0.05 },
      { id: 'hr', label: 'Heart Rate (bpm)', type: 'number', defaultValue: 78, min: 25, max: 220, step: 2 },
      { id: 'map', label: 'Mean Arterial Pressure MAP (mmHg)', type: 'number', defaultValue: 85, min: 30, max: 180, step: 2 },
      { id: 'cvp', label: 'Central Venous Pressure CVP (mmHg)', type: 'number', defaultValue: 6, min: 0, max: 40, step: 1 },
    ],
    compute: (n) => {
      const satDiff = (n.sao2 - n.svo2) / 100;
      if (n.vo2 <= 0 || n.hb <= 0 || satDiff <= 0.005 || n.bsa <= 0 || n.hr <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive VO₂, Hb, BSA, HR, and SaO₂ > SvO₂.' };
      }
      const co = n.vo2 / (13.4 * n.hb * satDiff); // L/min
      const ci = co / n.bsa;
      const svMl = (co * 1000) / n.hr;
      const svr = (80 * (n.map - n.cvp)) / co;
      return {
        primary: fmtNum(co, 2),
        unit: 'L/min',
        label: 'Fick Cardiac Output (CO)',
        secondary: [
          { label: 'Cardiac Index (CI)', value: `${fmtNum(ci, 2)} L/min/m² (nl 2.5–4.0)` },
          { label: 'Stroke Volume (SV)', value: `${fmtNum(svMl, 1)} mL/beat` },
          { label: 'Systemic Vascular Resistance (SVR)', value: `${fmtNum(svr, 0)} dyn·s/cm⁵ (nl 800–1200)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'geneva-revised-pulmonary-embolism-probability-calculator',
    title: 'Revised Geneva Clinical Probability Score for Pulmonary Embolism Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Objective clinical items (Age>65, Prior VTE, Surgery/Fracture, Cancer, Unilateral Pain, Hemoptysis, HR, DVT signs)',
    inputs: [
      { id: 'age65', label: 'Age > 65 years (+1)', type: 'select', defaultValue: '1', options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes (+1)' }] },
      { id: 'prevVte', label: 'Previous DVT or PE (+3)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No' }, { value: '3', label: 'Yes (+3)' }] },
      { id: 'surg', label: 'Surgery or Lower-Limb Fracture ≤ 1 mo (+2)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No' }, { value: '2', label: 'Yes (+2)' }] },
      { id: 'cancer', label: 'Active Malignancy (+2)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No' }, { value: '2', label: 'Yes (+2)' }] },
      { id: 'unilateral', label: 'Unilateral Lower-Limb Pain (+3)', type: 'select', defaultValue: '3', options: [{ value: '0', label: 'No' }, { value: '3', label: 'Yes (+3)' }] },
      { id: 'hemoptysis', label: 'Hemoptysis (+2)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No' }, { value: '2', label: 'Yes (+2)' }] },
      { id: 'hrBand', label: 'Heart Rate Band', type: 'select', defaultValue: '3', options: [{ value: '0', label: '0 — < 75 bpm' }, { value: '3', label: '3 — 75–94 bpm' }, { value: '5', label: '5 — ≥ 95 bpm' }] },
      { id: 'dvtExam', label: 'Pain on Deep Vein Palpation & Unilateral Edema (+4)', type: 'select', defaultValue: '0', options: [{ value: '0', label: 'No' }, { value: '4', label: 'Yes (+4)' }] },
    ],
    compute: (_n, raw) => {
      const s = ['age65', 'prevVte', 'surg', 'cancer', 'unilateral', 'hemoptysis', 'hrBand', 'dvtExam'].reduce(
        (a, k) => a + (parseInt(String(raw[k] ?? '0'), 10) || 0),
        0,
      );
      const prob = s <= 3 ? 'Low Probability (0–3): ~8% PE (rule out with negative D-dimer)' : s <= 10 ? 'Intermediate Probability (4–10): ~28% PE (D-dimer or CTPA)' : 'High Probability (≥11): ~74% PE (proceed directly to CTPA)';
      return {
        primary: String(s),
        unit: '/ 22 pts',
        label: 'Revised Geneva Score',
        secondary: [{ label: '3-Tier PE Probability', value: prob }],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'hunt-hess-subarachnoid-hemorrhage-grade-calculator',
    title: 'Hunt & Hess Subarachnoid Hemorrhage (SAH) Clinical Grade Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Clinical grading Grade I (asymptomatic/mild headache) through Grade V (deep coma)',
    inputs: [
      {
        id: 'grade',
        label: 'Neurological Presentation Grade',
        type: 'select',
        defaultValue: '2',
        options: [
          { value: '1', label: 'Grade I — Asymptomatic or mild headache / slight nuchal rigidity' },
          { value: '2', label: 'Grade II — Moderate-to-severe headache, nuchal rigidity, cranial nerve palsy only' },
          { value: '3', label: 'Grade III — Drowsiness, confusion, or mild focal deficit' },
          { value: '4', label: 'Grade IV — Stupor, moderate-to-severe hemiparesis, early decerebrate' },
          { value: '5', label: 'Grade V — Deep coma, decerebrate rigidity, moribund appearance' },
        ],
      },
    ],
    compute: (_n, raw) => {
      const g = parseInt(String(raw.grade || '2'), 10) || 2;
      const survMap: Record<number, string> = {
        1: '~70–90%+ good functional survival',
        2: '~60–80% survival',
        3: '~50% survival',
        4: '~20–30% survival',
        5: '< 10% survival',
      };
      return {
        primary: `Grade ${g}`,
        unit: '',
        label: 'Hunt & Hess SAH Grade',
        secondary: [{ label: 'Historical Outcome Benchmark', value: survMap[g] || survMap[2] }],
      };
    },
  })
];
