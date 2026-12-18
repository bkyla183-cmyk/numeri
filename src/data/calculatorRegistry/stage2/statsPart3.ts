import type { CalculatorSpec } from '../types';
import {
  fmtNum,
  fmtStr,
  normalCdf,
  gammaLn,
} from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

function invNormApprox(p: number): number {
  const clamped = Math.max(1e-6, Math.min(1 - 1e-6, p));
  let lo = -6;
  let hi = 6;
  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi);
    if (normalCdf(mid) < clamped) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

function chiSquareRightTailP(x: number, df: number): number {
  if (x <= 0 || df <= 0) return 1;
  const z = (Math.pow(x / df, 1 / 3) - (1 - 2 / (9 * df))) / Math.sqrt(2 / (9 * df));
  return Math.max(0, Math.min(1, 1 - normalCdf(z)));
}

export const stage2StatsPart3Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'c-chart-defects-per-unit-poisson-limits-calculator',
    title: 'c-Chart & u-Chart Defects Control Limits Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'c-chart: c̄ ± 3√c̄; u-chart: ū ± 3√(ū/n)',
    inputs: [
      { id: 'totalDefects', label: 'Total Observed Defects (Σc)', type: 'number', defaultValue: 132, min: 0, max: 1e8, step: 1 },
      { id: 'subgroups', label: 'Number of Samples Inspected (m)', type: 'number', defaultValue: 25, min: 1, max: 1e6, step: 1 },
      { id: 'unitsPerSample', label: 'Inspection Units per Sample (n)', type: 'number', defaultValue: 4, min: 0.01, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.totalDefects < 0 || n.subgroups < 1 || n.unitsPerSample <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require non-negative defects, m ≥ 1, and n > 0.' };
      }
      const cBar = n.totalDefects / n.subgroups;
      const cUcl = cBar + 3 * Math.sqrt(cBar);
      const cLcl = Math.max(0, cBar - 3 * Math.sqrt(cBar));
      const uBar = cBar / n.unitsPerSample;
      const uUcl = uBar + 3 * Math.sqrt(uBar / n.unitsPerSample);
      const uLcl = Math.max(0, uBar - 3 * Math.sqrt(uBar / n.unitsPerSample));
      return {
        primary: fmtNum(uBar, 4),
        unit: 'defects/unit',
        label: 'Center Line Defects per Unit (ū)',
        secondary: [
          { label: 'u-Chart UCL / LCL', value: `${fmtNum(uUcl, 4)} / ${fmtNum(uLcl, 4)}` },
          { label: 'c-Chart Center Line (c̄)', value: fmtNum(cBar, 3) },
          { label: 'c-Chart UCL / LCL', value: `${fmtNum(cUcl, 3)} / ${fmtNum(cLcl, 3)}` },
        ],
      };
    },
  }),

  makeFormulaSpec({
    slug: 'chi-square-trend-cochran-armitage-ordinal-calculator',
    title: 'Cochran-Armitage Chi-Square Test for Linear Trend Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'Z_CA = [Σ wᵢ(rᵢ − nᵢp̄)] / √[p̄(1−p̄) · (Σ wᵢ²nᵢ − (Σ wᵢnᵢ)²/N)]',
    inputs: [
      { id: 'r1', label: 'Group 1 Events (w=0)', type: 'number', defaultValue: 12, min: 0, max: 1e7, step: 1 },
      { id: 'n1', label: 'Group 1 Total (n₁)', type: 'number', defaultValue: 100, min: 1, max: 1e7, step: 1 },
      { id: 'r2', label: 'Group 2 Events (w=1)', type: 'number', defaultValue: 21, min: 0, max: 1e7, step: 1 },
      { id: 'n2', label: 'Group 2 Total (n₂)', type: 'number', defaultValue: 100, min: 1, max: 1e7, step: 1 },
      { id: 'r3', label: 'Group 3 Events (w=2)', type: 'number', defaultValue: 35, min: 0, max: 1e7, step: 1 },
      { id: 'n3', label: 'Group 3 Total (n₃)', type: 'number', defaultValue: 100, min: 1, max: 1e7, step: 1 },
    ],
    compute: (n) => {
      const rs = [n.r1, n.r2, n.r3];
      const ns = [n.n1, n.n2, n.n3];
      const ws = [0, 1, 2];
      for (let i = 0; i < 3; i++) {
        if (ns[i] < 1 || rs[i] < 0 || rs[i] > ns[i]) {
          return { primary: 0, unit: '', label: '', error: 'Each group requires nᵢ ≥ 1 and 0 ≤ rᵢ ≤ nᵢ.' };
        }
      }
      const N = ns[0] + ns[1] + ns[2];
      const R = rs[0] + rs[1] + rs[2];
      const pBar = R / N;
      if (pBar <= 0 || pBar >= 1) {
        return { primary: 0, unit: '', label: '', error: 'Pooled event rate cannot be 0% or 100%.' };
      }
      let num = 0;
      let wnSum = 0;
      let w2nSum = 0;
      for (let i = 0; i < 3; i++) {
        num += ws[i] * (rs[i] - ns[i] * pBar);
        wnSum += ws[i] * ns[i];
        w2nSum += ws[i] * ws[i] * ns[i];
      }
      const denom = Math.sqrt(pBar * (1 - pBar) * (w2nSum - (wnSum * wnSum) / N));
      if (denom <= 0) return { primary: 0, unit: '', label: '', error: 'Degenerate denominator.' };
      const z = num / denom;
      const chi2 = z * z;
      const pVal = 2 * (1 - normalCdf(Math.abs(z)));
      return {
        primary: fmtNum(chi2, 4),
        unit: '',
        label: 'Cochran-Armitage Trend χ² (df=1)',
        secondary: [
          { label: 'Trend Z-Statistic', value: fmtNum(z, 4) },
          { label: 'Two-Sailed P-Value', value: fmtNum(pVal, 5) },
          { label: 'Group Event Rates', value: `${fmtNum((rs[0] / ns[0]) * 100, 1)}% → ${fmtNum((rs[1] / ns[1]) * 100, 1)}% → ${fmtNum((rs[2] / ns[2]) * 100, 1)}%` },
        ],
      };
    },
  })
];
