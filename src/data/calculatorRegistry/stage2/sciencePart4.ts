import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2SciencePart4Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'isochron-rb-sr-k-ar-geochronology-rock-age-calculator',
    title: 'Radiometric Rb-Sr / U-Pb Geochronology Rock Age & Decay Calculator',
    category: 'science',
    formulaDisplay: 't = (1 / λ) · ln(1 + Daughter_radiogenic / Parent_remaining)',
    inputs: [
      { id: 'daughterParentRatio', label: 'Radiogenic Daughter / Parent Molar Ratio (D* / P)', type: 'number', defaultValue: 0.05, min: 0.0001, max: 100, step: 0.01 },
      {
        id: 'system',
        label: 'Geochronology Isotope System',
        type: 'select',
        defaultValue: 'rb87',
        options: [
          { value: 'rb87', label: '⁸⁷Rb → ⁸⁷Sr (t₁/₂ = 49.6 Gyr)' },
          { value: 'u238', label: '²³⁸U → ²⁰⁶Pb (t₁/₂ = 4.468 Gyr)' },
          { value: 'u235', label: '²³⁵U → ²⁰⁷Pb (t₁/₂ = 0.7038 Gyr)' },
          { value: 'k40', label: '⁴⁰K → ⁴⁰Ar/⁴⁰Ca (t₁/₂ = 1.248 Gyr)' },
        ],
      },
    ],
    compute: (n, raw) => {
      if (n.daughterParentRatio <= 0) return { primary: 0, unit: '', label: '', error: 'Daughter/parent ratio must be positive.' };
      const halfLifeGyr: Record<string, number> = {
        rb87: 49.6,
        u238: 4.468,
        u235: 0.7038,
        k40: 1.248,
      };
      const hl = halfLifeGyr[String(raw.system ?? 'rb87')] ?? 49.6;
      const lambda = Math.LN2 / hl;
      const ageGyr = Math.log(1 + n.daughterParentRatio) / lambda;
      const ageMyr = ageGyr * 1000;
      const ageNote =
        ageGyr > 4.6
          ? 'Exceeds age of Earth (~4.54 Gyr) / Solar System (~4.57 Gyr) — verify D*/P ratio, inherited daughter isotope, or open-system parent loss.'
          : 'Within terrestrial geological range (≤ 4.6 Gyr).';
      return {
        primary: ageMyr >= 1000 ? fmtNum(ageGyr, 3) : fmtNum(ageMyr, 1),
        unit: ageMyr >= 1000 ? 'Gyr (Billion yrs)' : 'Ma (Million yrs)',
        label: 'Calculated Crystallization / Closure Age',
        secondary: [
          { label: 'Parent Isotope Remaining Fraction', value: `${fmtNum((1 / (1 + n.daughterParentRatio)) * 100, 2)}%` },
          { label: 'Decay Constant λ', value: `${lambda.toExponential(3)} Gyr⁻¹` },
          { label: 'Age Plausibility Note', value: ageNote },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'darcy-law-groundwater-aquifer-seepage-velocity-calculator',
    title: "Darcy's Law Aquifer Groundwater Flux & Pore Velocity Calculator",
    category: 'science',
    formulaDisplay: 'Darcy Flux q = K · (Δh / L); Actual Pore Seepage Speed v_s = q / n_e',
    inputs: [
      { id: 'kMday', label: 'Hydraulic Conductivity K (m/day, sand=15, gravel=150)', type: 'number', defaultValue: 18, min: 0.0001, max: 10000, step: 2 },
      { id: 'dhM', label: 'Hydraulic Head Drop Δh (m)', type: 'number', defaultValue: 4.5, min: 0.01, max: 1000, step: 0.5 },
      { id: 'lenM', label: 'Aquifer Flow Path Length L (m)', type: 'number', defaultValue: 250, min: 1, max: 1e6, step: 25 },
      { id: 'porosity', label: 'Effective Porosity n_e (0.05–0.50)', type: 'number', defaultValue: 0.28, min: 0.01, max: 0.8, step: 0.02 },
      { id: 'areaM2', label: 'Cross-Sectional Flow Area A (m²)', type: 'number', defaultValue: 400, min: 1, max: 1e8, step: 25 },
    ],
    compute: (n) => {
      if (n.kMday <= 0 || n.dhM <= 0 || n.lenM <= 0 || n.porosity <= 0 || n.areaM2 <= 0) {
        return { primary: 0, unit: '', label: '', error: 'All hydrogeologic parameters must be positive.' };
      }
      const grad = n.dhM / n.lenM;
      const qDarcy = n.kMday * grad; // m/day
      const vPore = qDarcy / n.porosity;
      const Q = qDarcy * n.areaM2; // m^3/day
      const transitDays = n.lenM / vPore;
      return {
        primary: fmtNum(Q, 1),
        unit: 'm³/day',
        label: 'Aquifer Volumetric Groundwater Discharge (Q)',
        secondary: [
          { label: 'True Plume Pore Velocity (v_s = q / n_e)', value: `${fmtNum(vPore, 3)} m/day (${fmtNum(vPore * 365.25, 1)} m/yr)` },
          { label: 'Contaminant / Tracer Transit Time Across L', value: `${fmtNum(transitDays, 0)} days (${fmtNum(transitDays / 365.25, 2)} yrs)` },
        ],
      };
    },
  })
];
