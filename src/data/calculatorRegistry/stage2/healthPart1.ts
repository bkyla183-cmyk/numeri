import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2HealthPart1Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'shock-index-modified-age-shock-calculator',
    title: 'Shock Index, Modified Shock Index & Age Shock Index Calculator',
    category: 'health-fitness',
    formulaDisplay: 'SI = HR / SBP; Modified SI = HR / MAP; Age SI = Age × (HR / SBP)',
    inputs: [
      { id: 'hr', label: 'Heart Rate (bpm)', type: 'number', defaultValue: 112, min: 20, max: 280, step: 2 },
      { id: 'sbp', label: 'Systolic Blood Pressure (mmHg)', type: 'number', defaultValue: 94, min: 30, max: 300, step: 2 },
      { id: 'dbp', label: 'Diastolic Blood Pressure (mmHg)', type: 'number', defaultValue: 62, min: 15, max: 200, step: 2 },
      { id: 'age', label: 'Patient Age (years)', type: 'number', defaultValue: 58, min: 1, max: 115, step: 1 },
    ],
    compute: (n) => {
      if (n.hr <= 0 || n.sbp <= 0 || n.dbp <= 0 || n.age <= 0) {
        return { primary: 0, unit: '', label: '', error: 'All vital signs and age must be positive.' };
      }
      const si = n.hr / n.sbp;
      const map = (n.sbp + 2 * n.dbp) / 3;
      const msi = n.hr / map;
      const ageSi = n.age * si;
      const flag = si >= 1.0 ? 'High Risk (SI ≥ 1.0 — significant occult hypoperfusion/trauma risk)' : si >= 0.7 ? 'Elevated Borderline (0.7–0.99)' : 'Normal Baseline (0.5–0.7)';
      return {
        primary: fmtNum(si, 2),
        unit: '',
        label: 'Classic Shock Index (HR / SBP)',
        secondary: [
          { label: 'Modified Shock Index (HR / MAP)', value: `${fmtNum(msi, 2)} (MAP = ${fmtNum(map, 0)} mmHg)` },
          { label: 'Age Shock Index (Age × SI)', value: `${fmtNum(ageSi, 1)} (≥50 high trauma risk)` },
          { label: 'Hemodynamic Alert', value: flag },
        ],
      };
    },
  })
];
