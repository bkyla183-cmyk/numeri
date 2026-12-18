import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2HealthPart4Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'fetal-estimated-weight-hadlock-ultrasound-calculator',
    title: 'Hadlock 4-Parameter Fetal Estimated Weight (EFW) Calculator',
    category: 'health-fitness',
    formulaDisplay: 'log₁₀(EFW) = 1.3596 + 0.0064·HC + 0.0424·AC + 0.174·FL + 0.00061·BPD·AC − 0.00386·AC·FL',
    inputs: [
      { id: 'bpd', label: 'Biparietal Diameter BPD (cm)', type: 'number', defaultValue: 8.6, min: 1.5, max: 11.5, step: 0.1 },
      { id: 'hc', label: 'Head Circumference HC (cm)', type: 'number', defaultValue: 31.2, min: 6, max: 40, step: 0.2 },
      { id: 'ac', label: 'Abdominal Circumference AC (cm)', type: 'number', defaultValue: 30.8, min: 5, max: 45, step: 0.2 },
      { id: 'fl', label: 'Femur Length FL (cm)', type: 'number', defaultValue: 6.7, min: 1, max: 9, step: 0.1 },
    ],
    compute: (n) => {
      if (n.bpd <= 0 || n.hc <= 0 || n.ac <= 0 || n.fl <= 0) {
        return { primary: 0, unit: '', label: '', error: 'All four ultrasound biometric measurements (cm) must be positive.' };
      }
      const log10Efw =
        1.3596 +
        0.0064 * n.hc +
        0.0424 * n.ac +
        0.174 * n.fl +
        0.00061 * n.bpd * n.ac -
        0.00386 * n.ac * n.fl;
      const efwG = Math.pow(10, Math.min(4.2, log10Efw));
      const efwLb = efwG / 453.59237;
      const lbWhole = Math.floor(efwLb);
      const oz = (efwLb - lbWhole) * 16;
      return {
        primary: fmtNum(efwG, 0),
        unit: 'grams',
        label: 'Hadlock IV Estimated Fetal Weight',
        secondary: [
          { label: 'Imperial Weight (lb / oz)', value: `${lbWhole} lb ${fmtNum(oz, 1)} oz (${fmtNum(efwG / 1000, 2)} kg)` },
          { label: 'HC / AC Head-to-Abdomen Ratio', value: fmtNum(n.hc / n.ac, 2) },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'smoking-cessation-financial-savings-cigarettes-avoided-calculator',
    title: 'Smoking Cessation Savings, Cigarettes Avoided & Health Milestone Calculator',
    category: 'health-fitness',
    formulaDisplay: 'Money Saved = (CPD / Pack Size) × Pack Price × Days Quit',
    inputs: [
      { id: 'cpd', label: 'Cigarettes Smoked Daily Before Quitting', type: 'number', defaultValue: 15, min: 1, max: 100, step: 1 },
      { id: 'packPrice', label: 'Price per 20-Cigarette Pack ($)', type: 'number', defaultValue: 10.5, min: 0.5, max: 50, step: 0.5 },
      { id: 'daysQuit', label: 'Days Smoke-Free', type: 'number', defaultValue: 180, min: 1, max: 20000, step: 10 },
    ],
    compute: (n) => {
      if (n.cpd <= 0 || n.packPrice <= 0 || n.daysQuit <= 0) return { primary: 0, unit: '', label: '', error: 'All inputs must be positive.' };
      const cigsAvoided = n.cpd * n.daysQuit;
      const moneySaved = (cigsAvoided / 20) * n.packPrice;
      const annualSavings = ((n.cpd * 365.25) / 20) * n.packPrice;
      const tarAvoidedG = (cigsAvoided * 10) / 1000; // ~10mg avg tar per cigarette
      return {
        primary: `$${fmtNum(moneySaved, 2)}`,
        unit: '',
        label: 'Cumulative Cash Saved Smoke-Free',
        secondary: [
          { label: 'Cigarettes Not Smoked', value: fmtNum(cigsAvoided, 0) },
          { label: 'Projected Annual Savings Rate', value: `$${fmtNum(annualSavings, 2)} / yr` },
          { label: 'Est. Tar Avoided (~10 mg/cig)', value: `${fmtNum(tarAvoidedG, 0)} g` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'audiometry-pure-tone-average-pta-hearing-loss-calculator',
    title: 'Audiometry Pure-Tone Average (PTA) & WHO Hearing Loss Grade Calculator',
    category: 'health-fitness',
    formulaDisplay: 'PTA₄ = (500 Hz + 1000 Hz + 2000 Hz + 4000 Hz) / 4 [dB HL]',
    inputs: [
      { id: 'hz500', label: '500 Hz Threshold (dB HL)', type: 'number', defaultValue: 25, min: -10, max: 120, step: 5 },
      { id: 'hz1000', label: '1,000 Hz Threshold (dB HL)', type: 'number', defaultValue: 30, min: -10, max: 120, step: 5 },
      { id: 'hz2000', label: '2,000 Hz Threshold (dB HL)', type: 'number', defaultValue: 40, min: -10, max: 120, step: 5 },
      { id: 'hz4000', label: '4,000 Hz Threshold (dB HL)', type: 'number', defaultValue: 55, min: -10, max: 120, step: 5 },
    ],
    compute: (n) => {
      const pta4 = (n.hz500 + n.hz1000 + n.hz2000 + n.hz4000) / 4;
      const pta3 = (n.hz500 + n.hz1000 + n.hz2000) / 3;
      const who =
        pta4 < 20 ? 'Normal Hearing (<20 dB HL)' :
        pta4 < 35 ? 'Mild Hearing Loss (20–34.9 dB)' :
        pta4 < 50 ? 'Moderate Hearing Loss (35–49.9 dB)' :
        pta4 < 65 ? 'Moderately Severe (50–64.9 dB)' :
        pta4 < 80 ? 'Severe (65–79.9 dB)' :
        pta4 < 95 ? 'Profound (80–94.9 dB)' : 'Complete / Deafness (≥95 dB)';
      return {
        primary: fmtNum(pta4, 1),
        unit: 'dB HL',
        label: 'WHO 4-Frequency Pure-Tone Average (PTA₄)',
        secondary: [
          { label: 'Classic 3-Freq Speech PTA (0.5/1/2 kHz)', value: `${fmtNum(pta3, 1)} dB HL` },
          { label: 'WHO 2021 Classification', value: who },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'metabolic-age-phenotypic-bmr-comparison-calculator',
    title: 'Metabolic Age & Fitness Age Benchmark Estimator',
    category: 'health-fitness',
    formulaDisplay: 'MetAge = Age − (BMR_Katch − BMR_Mifflin)÷12 + 0.35·(RHR − 68) + 0.3·(BF% − RefBF [18% M / 25% F])',
    inputs: [
      { id: 'age', label: 'Chronological Age (years)', type: 'number', defaultValue: 42, min: 18, max: 90, step: 1 },
      { id: 'sex', label: 'Sex', type: 'select', defaultValue: 'male', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'wtKg', label: 'Body Weight (kg)', type: 'number', defaultValue: 78, min: 35, max: 220, step: 1 },
      { id: 'htCm', label: 'Height (cm)', type: 'number', defaultValue: 176, min: 130, max: 225, step: 1 },
      { id: 'rhr', label: 'Resting Heart Rate (bpm)', type: 'number', defaultValue: 58, min: 32, max: 120, step: 1 },
      { id: 'bfPct', label: 'Body Fat Percentage (%)', type: 'number', defaultValue: 17, min: 4, max: 55, step: 0.5 },
    ],
    compute: (n, raw) => {
      if (n.age < 18 || n.wtKg <= 0 || n.htCm <= 0 || n.rhr <= 25 || n.bfPct <= 3 || n.bfPct >= 65) {
        return { primary: 0, unit: '', label: '', error: 'Require valid adult age, anthropometrics, RHR > 25, and BF 4–64%.' };
      }
      const isF = raw.sex === 'female';
      const refBf = isF ? 25 : 18;
      const mifflin = 10 * n.wtKg + 6.25 * n.htCm - 5 * n.age + (isF ? -161 : 5);
      const lbm = n.wtKg * (1 - n.bfPct / 100);
      const katch = 370 + 21.6 * lbm;
      const bmrDelta = katch - mifflin;
      // 5 kcal per year in Mifflin slope + RHR fitness adjustment (~0.35 yr per bpm deviation from 68)
      const ageShift = -bmrDelta / 12 + (n.rhr - 68) * 0.35 + (n.bfPct - refBf) * 0.3;
      const estMetAge = Math.max(18, Math.min(95, n.age + ageShift));
      const delta = estMetAge - n.age;
      return {
        primary: fmtNum(estMetAge, 1),
        unit: 'years',
        label: 'Estimated Metabolic / Physiological Age',
        secondary: [
          { label: 'Delta vs Chronological Age', value: `${delta <= 0 ? '' : '+'}${fmtNum(delta, 1)} years` },
          { label: 'Lean-Mass Katch RMR vs Age-Predicted', value: `${fmtNum(katch, 0)} vs ${fmtNum(mifflin, 0)} kcal/day` },
        ],
      };
    },
  })
];

