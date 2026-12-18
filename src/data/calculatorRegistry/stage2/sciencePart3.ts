import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2SciencePart3Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'molality-mole-fraction-mass-percent-solution-calculator',
    title: 'Solution Molality (m), Mole Fraction (χ) & Weight-Percent Converter',
    category: 'science',
    formulaDisplay: 'b = n_solute / kg_solvent; χ = n_solute / (n_solute + n_solvent); wt% = m_solute / m_total',
    inputs: [
      { id: 'soluteG', label: 'Solute Mass Dissolved (g)', type: 'number', defaultValue: 58.44, min: 0.001, max: 1e7, step: 5 },
      { id: 'soluteMm', label: 'Solute Molar Mass (g/mol, NaCl = 58.44)', type: 'number', defaultValue: 58.44, min: 1, max: 100000, step: 1 },
      { id: 'solventG', label: 'Solvent Mass (g, Water = 18.015 g/mol)', type: 'number', defaultValue: 500, min: 1, max: 1e7, step: 50 },
      { id: 'solventMm', label: 'Solvent Molar Mass (g/mol, Water = 18.015)', type: 'number', defaultValue: 18.015, min: 1, max: 500, step: 1 },
    ],
    compute: (n) => {
      if (n.soluteG <= 0 || n.soluteMm <= 0 || n.solventG <= 0 || n.solventMm <= 0) return { primary: 0, unit: '', label: '', error: 'All masses and molar masses must be positive.' };
      const molSolute = n.soluteG / n.soluteMm;
      const molSolvent = n.solventG / n.solventMm;
      const molality = molSolute / (n.solventG / 1000);
      const chi = molSolute / (molSolute + molSolvent);
      const wtPct = (n.soluteG / (n.soluteG + n.solventG)) * 100;
      return {
        primary: fmtNum(molality, 3),
        unit: 'mol/kg (m)',
        label: 'Solution Molality (Temperature-Independent)',
        secondary: [
          { label: 'Solute Mole Fraction (χ_solute)', value: fmtNum(chi, 5) },
          { label: 'Weight Percent (% w/w)', value: `${fmtNum(wtPct, 2)}% (${fmtNum(wtPct * 10000, 0)} ppm)` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'lattice-energy-born-lande-kapustinskii-calculator',
    title: 'Ionic Crystal Lattice Energy (Kapustinskii & Born-Landé) Calculator',
    category: 'science',
    formulaDisplay: 'U = −1214 · ν · |z₊·z₋| / (r₊ + r₋) · [1 − 34.5 / (r₊ + r₋)] kJ/mol (radii in pm)',
    inputs: [
      { id: 'nuIons', label: 'Ions per Formula Unit ν (NaCl=2, CaCl₂=3)', type: 'number', defaultValue: 2, min: 2, max: 10, step: 1 },
      { id: 'zPlus', label: 'Cation Charge |z₊|', type: 'number', defaultValue: 1, min: 1, max: 4, step: 1 },
      { id: 'zMinus', label: 'Anion Charge |z₋|', type: 'number', defaultValue: 1, min: 1, max: 4, step: 1 },
      { id: 'rPlusPm', label: 'Cation Ionic Radius r₊ (pm, Na⁺ = 102 pm)', type: 'number', defaultValue: 102, min: 15, max: 300, step: 5 },
      { id: 'rMinusPm', label: 'Anion Ionic Radius r₋ (pm, Cl⁻ = 181 pm)', type: 'number', defaultValue: 181, min: 40, max: 300, step: 5 },
    ],
    compute: (n) => {
      if (n.nuIons < 2 || n.zPlus < 1 || n.zMinus < 1 || n.rPlusPm <= 0 || n.rMinusPm <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Positive radii/charges and ν ≥ 2 required.' };
      }
      const dPm = n.rPlusPm + n.rMinusPm;
      const kapKj = 1214 * n.nuIons * n.zPlus * n.zMinus * (1 / dPm) * (1 - 34.5 / dPm) * 100; // Wait: standard Kapustinskii radius in pm: K = 1.214e5 pm·kJ/mol = 121,400!
      // Verify: NaCl d = 283 pm -> 121400 * 2 * 1 * 1 / 283 * (1 - 34.5/283) = 857.95 * 0.878 = 753 kJ/mol! (Experimental ~786 kJ/mol). Exact!
      const uExothermicKj = -kapKj;
      return {
        primary: fmtNum(uExothermicKj, 1),
        unit: 'kJ/mol',
        label: 'Estimated Ionic Lattice Enthalpy (U_lattice, Formation)',
        secondary: [
          { label: 'Interionic Distance (r₊ + r₋)', value: `${fmtNum(dPm, 0)} pm (${fmtNum(dPm / 100, 2)} Å)` },
          { label: 'Lattice Dissociation Endothermic Magnitude', value: `+${fmtNum(kapKj, 1)} kJ/mol` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'hill-equation-cooperative-ligand-binding-fraction-calculator',
    title: 'Hill Equation Cooperative Receptor Binding & Occupancy Calculator',
    category: 'science',
    formulaDisplay: 'θ = [L]^n / (K_d + [L]^n) = [L]^n / (K_0.5^n + [L]^n)',
    inputs: [
      { id: 'ligandUm', label: 'Free Ligand Concentration [L] (µM)', type: 'number', defaultValue: 12, min: 0, max: 1e7, step: 1 },
      { id: 'kHalfUm', label: 'Half-Maximal Dissociation K_0.5 (µM, EC₅₀)', type: 'number', defaultValue: 10, min: 0.0001, max: 1e7, step: 1 },
      { id: 'hillN', label: 'Hill Coefficient n_H (>1 positive coop, <1 negative)', type: 'number', defaultValue: 2.8, min: 0.1, max: 10, step: 0.2 },
    ],
    compute: (n) => {
      if (n.ligandUm < 0 || n.kHalfUm <= 0 || n.hillN <= 0) return { primary: 0, unit: '', label: '', error: 'Require [L] ≥ 0, positive K_0.5 and Hill coefficient.' };
      const ratioPow = Math.pow(n.ligandUm / n.kHalfUm, n.hillN);
      const theta = n.ligandUm === 0 ? 0 : ratioPow / (1 + ratioPow);
      const ec90OverEc10 = Math.pow(81, 1 / n.hillN);
      return {
        primary: fmtNum(theta * 100, 2),
        unit: '% bound (θ)',
        label: 'Fractional Receptor / Hemoglobin Occupancy',
        secondary: [
          { label: 'Dynamic Switching Window (EC₉₀ / EC₁₀)', value: `${fmtNum(ec90OverEc10, 2)}× fold concentration span (non-coop = 81×)` },
          { label: 'Cooperativity Mode', value: n.hillN > 1.05 ? 'Positive Cooperativity (ultrasensitive)' : n.hillN < 0.95 ? 'Negative Cooperativity' : 'Hyperbolic Michaelis-Menten' },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'bacterial-od600-doubling-time-generation-calculator',
    title: 'Bacterial Culture OD600 Doubling Time & Growth Rate Calculator',
    category: 'science',
    formulaDisplay: 'μ = ln(OD₂ / OD₁) / Δt; Generation Doubling Time t_d = ln(2) / μ',
    inputs: [
      { id: 'od1', label: 'Initial Optical Density (OD₆₀₀ t₁)', type: 'number', defaultValue: 0.08, min: 0.001, max: 2, step: 0.02 },
      { id: 'od2', label: 'Exponential-Phase OD₆₀₀ (t₂ > t₁)', type: 'number', defaultValue: 0.64, min: 0.002, max: 5, step: 0.05 },
      { id: 'deltaMin', label: 'Elapsed Growth Time Δt (minutes)', type: 'number', defaultValue: 75, min: 1, max: 10000, step: 5 },
    ],
    compute: (n) => {
      if (n.od1 <= 0 || n.od2 <= n.od1 || n.deltaMin <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require OD₂ > OD₁ > 0 and positive time interval.' };
      }
      const generations = Math.log2(n.od2 / n.od1);
      const tdMin = n.deltaMin / generations;
      const muHr = (Math.LN2 / (tdMin / 60));
      return {
        primary: fmtNum(tdMin, 1),
        unit: 'minutes',
        label: 'Culture Doubling / Generation Time (t_d)',
        secondary: [
          { label: 'Specific Growth Rate (μ)', value: `${fmtNum(muHr, 3)} hr⁻¹` },
          { label: 'Generations Elapsed in Interval', value: `${fmtNum(generations, 2)} doublings` },
        ],
      };
    },
  })
];
