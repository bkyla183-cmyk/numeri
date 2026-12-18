import type { CalculatorSpec } from '../types';
import {
  fmtNum,
  fmtStr,
  normalCdf,
  gammaLn,
  studentTTwoTailedP,
  fDistRightTailP,
  poissonCdf,
} from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

function invNormApprox(p: number): number {
  const clamped = Math.max(1e-6, Math.min(1 - 1e-6, p));
  let lo = -6, hi = 6;
  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi);
    if (normalCdf(mid) < clamped) lo = mid; else hi = mid;
  }
  return 0.5 * (lo + hi);
}

function logComb(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity;
  return gammaLn(n + 1) - gammaLn(k + 1) - gammaLn(n - k + 1);
}

export const stage2StatsPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'one-sample-chi-square-variance-ci-test-calculator',
    title: 'One-Sample Chi-Square Variance Hypothesis Test & 95% CI Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'χ² = (n − 1)s² / σ₀²; 95% CI(σ²) = [(n−1)s² / χ²_{upper}, (n−1)s² / χ²_{lower}]',
    inputs: [
      { id: 'n', label: 'Sample Size n (≥ 3)', type: 'number', defaultValue: 25, min: 3, max: 1e6, step: 1 },
      { id: 'sampleSd', label: 'Observed Sample SD (s)', type: 'number', defaultValue: 4.8, min: 0.001, max: 1e6, step: 0.2 },
      { id: 'nullSd', label: 'Hypothesized Null SD (σ₀)', type: 'number', defaultValue: 3.5, min: 0.001, max: 1e6, step: 0.2 },
    ],
    compute: (inp) => {
      const df = Math.max(2, Math.floor(inp.n) - 1);
      if (inp.sampleSd <= 0 || inp.nullSd <= 0) return { primary: 0, unit: '', label: '', error: 'Positive SDs required.' };
      const chi2 = (df * inp.sampleSd * inp.sampleSd) / (inp.nullSd * inp.nullSd);
      // Wilson-Hilferty normal approximation for chi2 quantiles and p-value
      const zObs = (Math.pow(chi2 / df, 1 / 3) - (1 - 2 / (9 * df))) / Math.sqrt(2 / (9 * df));
      const pRight = 1 - normalCdf(zObs);
      const pTwo = Math.min(1, 2 * Math.min(pRight, 1 - pRight));
      const chiLow = df * Math.pow(1 - 2 / (9 * df) - 1.96 * Math.sqrt(2 / (9 * df)), 3);
      const chiHigh = df * Math.pow(1 - 2 / (9 * df) + 1.96 * Math.sqrt(2 / (9 * df)), 3);
      const sdLow = Math.sqrt((df * inp.sampleSd * inp.sampleSd) / Math.max(0.01, chiHigh));
      const sdHigh = Math.sqrt((df * inp.sampleSd * inp.sampleSd) / Math.max(0.01, chiLow));
      return {
        primary: fmtNum(chi2, 3),
        unit: `χ² Statistic (df = ${df})`,
        label: `Two-Sided p ≈ ${fmtNum(pTwo, 4)} | 95% CI for σ: [${fmtNum(sdLow, 2)}, ${fmtNum(sdHigh, 2)}]`,
        secondary: [{ label: 'Variance Ratio (s² / σ₀²)', value: `${fmtNum((inp.sampleSd / inp.nullSd) ** 2, 3)}x` }],
        steps: [`χ² = ${df}×${inp.sampleSd}²/${inp.nullSd}² = ${fmtNum(chi2, 3)}, 95% CI σ ∈ [${fmtNum(sdLow, 2)}, ${fmtNum(sdHigh, 2)}].`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'mcnemar-paired-nominal-chi-square-calculator',
    title: "McNemar's Paired Nominal 2×2 Chi-Square Test (Before/After) Calculator",
    category: 'statistics-probability',
    formulaDisplay: 'χ²_Edwards = (|b − c| − 1)² / (b + c) on Discordant Pairs (df = 1)',
    inputs: [
      { id: 'b', label: 'Discordant Pair (+ Before, − After) [b]', type: 'number', defaultValue: 28, min: 0, max: 1e7, step: 1 },
      { id: 'c', label: 'Discordant Pair (− Before, + After) [c]', type: 'number', defaultValue: 11, min: 0, max: 1e7, step: 1 },
    ],
    compute: (n) => {
      const sum = n.b + n.c;
      if (sum <= 0) return { primary: '0.000', unit: 'χ² = 0 (No Discordant Shifts)', label: 'b + c = 0; Both measurements identical' };
      const chiRaw = ((n.b - n.c) ** 2) / sum;
      const chiCorr = (Math.max(0, Math.abs(n.b - n.c) - 1) ** 2) / sum;
      const pVal = 2 * (1 - normalCdf(Math.sqrt(chiCorr)));
      const orDiscord = n.c > 0 ? n.b / n.c : Infinity;
      return {
        primary: fmtNum(chiCorr, 3),
        unit: "McNemar's Continuity-Corrected χ²",
        label: `Two-Sided p = ${fmtNum(pVal, 5)} | Paired Odds Ratio (b/c) = ${Number.isFinite(orDiscord) ? fmtNum(orDiscord, 2) : '∞'}`,
        secondary: [{ label: 'Uncorrected Asymptotic χ²', value: fmtNum(chiRaw, 3) }],
        steps: [`(|${n.b}−${n.c}|−1)² ÷ (${n.b}+${n.c}) = ${fmtNum(chiCorr, 3)} (p=${fmtNum(pVal, 5)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'friedman-repeated-measures-chi-square-calculator',
    title: 'Friedman Non-Parametric Repeated-Measures χ²_F & Kendall W Concordance Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'χ²_F = [12 / (b·k(k+1))] Σ R_j² − 3b(k+1); Kendall W = χ²_F / (b(k−1))',
    inputs: [
      { id: 'blocks', label: 'Matched Subjects / Blocks (b)', type: 'number', defaultValue: 12, min: 2, max: 1000, step: 1 },
      { id: 'r1', label: 'Condition 1 Rank Sum R₁', type: 'number', defaultValue: 16, min: 1, max: 1e6, step: 2 },
      { id: 'r2', label: 'Condition 2 Rank Sum R₂', type: 'number', defaultValue: 25, min: 1, max: 1e6, step: 2 },
      { id: 'r3', label: 'Condition 3 Rank Sum R₃', type: 'number', defaultValue: 31, min: 1, max: 1e6, step: 2 },
    ],
    compute: (n) => {
      const k = 3, b = Math.max(2, n.blocks);
      const chi2F = Math.max(0, (12 / (b * k * (k + 1))) * (n.r1 ** 2 + n.r2 ** 2 + n.r3 ** 2) - 3 * b * (k + 1));
      const pVal = Math.exp(-chi2F / 2); // df = k - 1 = 2
      const kendallW = Math.min(1, chi2F / (b * (k - 1)));
      return {
        primary: fmtNum(chi2F, 3),
        unit: 'Friedman χ²_F (df = 2)',
        label: `p = ${fmtNum(pVal, 5)} | Kendall's Concordance W = ${fmtNum(kendallW, 3)}`,
        secondary: [{ label: 'Expected Rank Sum Sum b·k(k+1)/2', value: fmtStr((b * k * (k + 1)) / 2, 0) }],
        steps: [`χ²_F=${fmtNum(chi2F, 3)} (p=${fmtNum(pVal, 5)}), Kendall W=${fmtNum(kendallW, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'variance-inflation-factor-vif-multicollinearity-calculator',
    title: 'Regression Variance Inflation Factor (VIF) & Multicollinearity Tolerance Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'VIF_j = 1 / (1 − R_j²); Standard Error Inflation = √VIF_j',
    inputs: [
      { id: 'r2', label: 'Auxiliary Predictor R_j² (0 to 0.999)', type: 'number', defaultValue: 0.82, min: 0, max: 0.999, step: 0.02 },
    ],
    compute: (n) => {
      const r2 = Math.max(0, Math.min(0.999, n.r2));
      const tol = 1 - r2;
      const vif = 1 / tol;
      const seMult = Math.sqrt(vif);
      const diag = vif >= 10 ? 'Severe Multicollinearity (VIF ≥ 10)' : vif >= 5 ? 'Moderate Collinearity Caution (5–10)' : 'Acceptable Collinearity (VIF < 5)';
      return {
        primary: fmtNum(vif, 2),
        unit: 'Variance Inflation Factor (VIF)',
        label: `${diag} | Tolerance = ${fmtNum(tol, 3)}`,
        secondary: [{ label: 'Coefficient SE Inflation (√VIF)', value: `${fmtNum(seMult, 2)}x wider CI` }],
        steps: [`1 / (1 − ${r2}) = ${fmtNum(vif, 2)} (SE inflated ${fmtNum(seMult, 2)}x).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'logistic-regression-log-odds-probability-wald-calculator',
    title: 'Binary Logistic Regression Probability P(Y=1), Odds Ratio & Wald χ² Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'logit(p) = β₀ + β₁x₁ + β₂x₂; p = 1 / (1 + e^(−logit)); Wald χ² = (β₁ / SE)²',
    inputs: [
      { id: 'b0', label: 'Intercept β₀', type: 'number', defaultValue: -2.4, min: -20, max: 20, step: 0.2 },
      { id: 'b1', label: 'Predictor 1 Log-Odds Slope β₁', type: 'number', defaultValue: 0.85, min: -10, max: 10, step: 0.1 },
      { id: 'x1', label: 'Predictor 1 Value x₁', type: 'number', defaultValue: 3.0, min: -100, max: 100, step: 0.5 },
      { id: 'b2', label: 'Predictor 2 Log-Odds Slope β₂', type: 'number', defaultValue: 0.4, min: -10, max: 10, step: 0.1 },
      { id: 'x2', label: 'Predictor 2 Value x₂', type: 'number', defaultValue: 1.0, min: -100, max: 100, step: 0.5 },
      { id: 'se1', label: 'Standard Error of β₁ (for Wald Test)', type: 'number', defaultValue: 0.28, min: 0.001, max: 20, step: 0.05 },
    ],
    compute: (n) => {
      const logit = Math.max(-30, Math.min(30, n.b0 + n.b1 * n.x1 + n.b2 * n.x2));
      const prob = 1 / (1 + Math.exp(-logit));
      const or1 = Math.exp(Math.max(-15, Math.min(15, n.b1)));
      const wald = (n.b1 / Math.max(1e-6, n.se1)) ** 2;
      const pWald = 2 * (1 - normalCdf(Math.sqrt(wald)));
      return {
        primary: `${fmtNum(prob * 100, 2)}%`,
        unit: 'Predicted Event Probability P(Y=1)',
        label: `Logit = ${fmtNum(logit, 3)} | Unit Odds Ratio exp(β₁) = ${fmtNum(or1, 3)}`,
        secondary: [{ label: 'Wald Test for β₁ (χ², p-value)', value: `χ²=${fmtNum(wald, 2)}, p=${fmtNum(pWald, 4)}` }],
        steps: [`logit=${fmtNum(logit, 3)} → P=${fmtNum(prob * 100, 2)}%, OR₁=${fmtNum(or1, 3)}.`],
      };
    },
  })
];
