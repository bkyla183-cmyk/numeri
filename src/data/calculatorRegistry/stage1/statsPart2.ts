import type { CalculatorSpec } from '../types';
import { chi2RightTailP, clampInt, fmtNum, normalCdf } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1StatsPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'chi-square-exact-p-value-df-calculator',
    title: 'Chi-Square (χ²) Exact P-Value & Degrees of Freedom Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'p = 1 − P(df/2, χ²/2)  (Upper-Tail Incomplete Gamma Q)',
    inputs: [
      { id: 'chi2', label: 'Chi-Square Statistic (χ² ≥ 0)', type: 'number', defaultValue: 9.488, min: 0, max: 1e6, step: 0.5 },
      { id: 'df', label: 'Degrees of Freedom (df)', type: 'number', defaultValue: 4, min: 1, max: 500, step: 1 },
    ],
    compute: (n) => {
      if (n.chi2 < 0 || n.df < 1 || n.df > 500) return { primary: 0, unit: '', label: '', error: 'Require χ² ≥ 0 and df ∈ [1, 500].' };
      const p = chi2RightTailP(n.chi2, Math.trunc(n.df));
      return {
        primary: p < 0.0001 ? p.toExponential(3) : fmtNum(p, 5),
        unit: 'right-tail p-value',
        label: `P(χ²_${Math.trunc(n.df)} ≥ ${n.chi2})`,
        secondary: [{ label: 'Significance at α = 0.05', value: p < 0.05 ? 'Reject Null (p < 0.05)' : 'Fail to Reject (p ≥ 0.05)' }],
        steps: [`Upper regularized gamma Q(${Math.trunc(n.df) / 2}, ${n.chi2 / 2}) = ${p.toExponential(4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cramers-v-phi-contingency-association-calculator',
    title: "Cramér's V & Phi Contingency Table Association Calculator",
    category: 'statistics-probability',
    formulaDisplay: 'V = √[χ² / (N · min(r − 1, c − 1))]',
    inputs: [
      { id: 'chi2', label: 'Pearson Chi-Square (χ²)', type: 'number', defaultValue: 18.5, min: 0, max: 1e6, step: 0.5 },
      { id: 'nTotal', label: 'Total Table Sample Size (N)', type: 'number', defaultValue: 180, min: 2, max: 1e8, step: 10 },
      { id: 'rows', label: 'Table Rows (r ≥ 2)', type: 'number', defaultValue: 3, min: 2, max: 50, step: 1 },
      { id: 'cols', label: 'Table Columns (c ≥ 2)', type: 'number', defaultValue: 4, min: 2, max: 50, step: 1 },
    ],
    compute: (n) => {
      const dfMin = Math.min(Math.trunc(n.rows) - 1, Math.trunc(n.cols) - 1);
      if (n.chi2 < 0 || n.nTotal < 2 || dfMin < 1) return { primary: 0, unit: '', label: '', error: 'Require χ² ≥ 0, N ≥ 2, and rows/cols ≥ 2.' };
      const v = Math.min(1, Math.sqrt(n.chi2 / (n.nTotal * dfMin)));
      return {
        primary: fmtNum(v, 4),
        unit: "Cramér's V (0–1)",
        label: 'Cramér Nominal Association Strength',
        secondary: [
          { label: 'Min(r−1, c−1) Scaling Dim', value: dfMin },
          { label: 'Bias-Corrected V*', value: fmtNum(Math.sqrt(Math.max(0, n.chi2 / n.nTotal - (dfMin) / Math.max(1, n.nTotal - 1)) / dfMin), 4) },
        ],
        steps: [`√(${n.chi2} ÷ (${n.nTotal}×${dfMin})) = ${fmtNum(v, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bonferroni-sidak-multiple-testing-alpha-calculator',
    title: 'Bonferroni & Šidák Family-Wise Error Rate (FWER) Alpha Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'α_Bonf = α / m;  α_Sidak = 1 − (1 − α)^(1/m)',
    inputs: [
      { id: 'alpha', label: 'Family-Wise Target Alpha (α)', type: 'number', defaultValue: 0.05, min: 0.0001, max: 0.5, step: 0.01 },
      { id: 'testsM', label: 'Simultaneous Hypothesis Tests (m)', type: 'number', defaultValue: 12, min: 1, max: 1e7, step: 1 },
    ],
    compute: (n) => {
      if (n.alpha <= 0 || n.alpha >= 1 || n.testsM < 1) return { primary: 0, unit: '', label: '', error: 'Require α ∈ (0, 1) and m ≥ 1.' };
      const m = Math.trunc(n.testsM);
      const bonf = n.alpha / m;
      const sidak = 1 - Math.pow(1 - n.alpha, 1 / m);
      const uncorrFwer = 1 - Math.pow(1 - n.alpha, m);
      return {
        primary: bonf < 0.0001 ? bonf.toExponential(3) : fmtNum(bonf, 6),
        unit: 'adjusted α threshold',
        label: 'Bonferroni Per-Test Significance Cutoff',
        secondary: [
          { label: 'Šidák Exact Cutoff', value: sidak < 0.0001 ? sidak.toExponential(3) : fmtNum(sidak, 6) },
          { label: 'Uncorrected False-Positive Risk (FWER)', value: `${fmtNum(uncorrFwer * 100, 1)}%` },
        ],
        steps: [`${n.alpha} ÷ ${m} = ${bonf.toExponential(3)} (vs ${fmtNum(uncorrFwer * 100, 1)}% uncorrected inflation).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'coefficient-of-variation-relative-dispersion-calculator',
    title: 'Coefficient of Variation (CV%) & Signal-to-Noise Ratio (SNR) Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'CV% = (s / |x̄|) × 100;  SNR = x̄ / s;  SNR_dB = 20 log₁₀(x̄ / s)',
    inputs: [
      { id: 'dataset', label: 'Numeric Observations (comma-separated)', type: 'text', defaultValue: '98.4, 101.2, 99.8, 100.5, 97.9, 102.1' },
    ],
    compute: (_n, raw) => {
      const vals = String(raw.dataset ?? '').split(/[\s,;]+/).map(Number).filter(Number.isFinite);
      if (vals.length < 2) return { primary: 0, unit: '', label: '', error: 'Enter at least 2 numeric observations.' };
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      if (mean === 0) return { primary: 0, unit: '', label: '', error: 'Sample mean is zero; CV is undefined.' };
      const sd = Math.sqrt(vals.reduce((s, x) => s + (x - mean) ** 2, 0) / (vals.length - 1));
      const cv = (sd / Math.abs(mean)) * 100;
      const snr = Math.abs(mean) / Math.max(1e-12, sd);
      return {
        primary: fmtNum(cv, 3),
        unit: '% CV (RSD)',
        label: 'Relative Standard Deviation (CV%)',
        secondary: [
          { label: 'Sample Mean ± SD', value: `${fmtNum(mean, 3)} ± ${fmtNum(sd, 3)}` },
          { label: 'Linear SNR (μ/σ) / dB', value: `${fmtNum(snr, 2)} (${fmtNum(20 * Math.log10(snr), 1)} dB)` },
        ],
        steps: [`(${fmtNum(sd, 3)} ÷ ${fmtNum(Math.abs(mean), 3)}) × 100 = ${fmtNum(cv, 3)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'spearman-brown-split-half-reliability-calculator',
    title: 'Spearman-Brown Prophecy Formula Test Length & Reliability Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'ρ_new = (k · ρ_old) / [1 + (k − 1)·ρ_old]',
    inputs: [
      { id: 'currRel', label: 'Current Test Reliability (r or α)', type: 'number', defaultValue: 0.72, min: 0.01, max: 0.99, step: 0.02 },
      { id: 'lengthMult', label: 'Test Length Multiplier (k, 2 = double items)', type: 'number', defaultValue: 2.0, min: 0.2, max: 20, step: 0.5 },
      { id: 'targetRel', label: 'Desired Target Reliability (for item sizing)', type: 'number', defaultValue: 0.85, min: 0.1, max: 0.99, step: 0.05 },
    ],
    compute: (n) => {
      if (n.currRel <= 0 || n.currRel >= 1 || n.lengthMult <= 0 || n.targetRel <= 0 || n.targetRel >= 1) {
        return { primary: 0, unit: '', label: '', error: 'Reliability coefficients must be ∈ (0, 1) and k > 0.' };
      }
      const rNew = (n.lengthMult * n.currRel) / (1 + (n.lengthMult - 1) * n.currRel);
      const kReq = (n.targetRel * (1 - n.currRel)) / (n.currRel * (1 - n.targetRel));
      return {
        primary: fmtNum(rNew, 4),
        unit: `projected reliability (at ${n.lengthMult}× items)`,
        label: 'Spearman-Brown Projected Reliability',
        secondary: [{ label: `Multiplier Needed for r = ${n.targetRel}`, value: `${fmtNum(kReq, 2)}× current length` }],
        steps: [`(${n.lengthMult}×${n.currRel}) / (1 + (${n.lengthMult}−1)×${n.currRel}) = ${fmtNum(rNew, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'birthday-paradox-collision-probability-calculator',
    title: 'Birthday Paradox Collision & Hash Conflict Probability Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'P(collision) = 1 − Π_{i=0}^{n−1} (1 − i/N) ≈ 1 − exp(−n(n−1)/(2N))',
    inputs: [
      { id: 'bucketsN', label: 'Outcome Space Size (365 = Year Days)', type: 'number', defaultValue: 365, min: 2, max: 1e12, step: 10 },
      { id: 'peopleK', label: 'Sample / Group Size (k)', type: 'number', defaultValue: 23, min: 1, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (n.bucketsN < 2 || n.peopleK < 1) return { primary: 0, unit: '', label: '', error: 'Space N ≥ 2 and group size k ≥ 1 required.' };
      const k = Math.trunc(n.peopleK);
      let pCollision = 0;
      if (k > n.bucketsN) {
        pCollision = 1;
      } else if (k <= 500) {
        let pUnique = 1;
        for (let i = 1; i < k; i++) {
          pUnique *= 1 - i / n.bucketsN;
        }
        pCollision = 1 - pUnique;
      } else {
        const expArg = (-k * (k - 1)) / (2 * n.bucketsN);
        pCollision = 1 - Math.exp(Math.max(-700, expArg));
      }
      const fiftyPctK = Math.ceil(Math.sqrt(2 * n.bucketsN * Math.LN2));
      return {
        primary: fmtNum(pCollision * 100, 2),
        unit: '% shared match chance',
        label: 'At Least One Collision Probability',
        secondary: [
          { label: 'Approx 50% Collision Threshold', value: `≈ ${fiftyPctK} items` },
          { label: 'No-Match Probability', value: `${fmtNum((1 - pCollision) * 100, 2)}%` },
        ],
        steps: [`N=${n.bucketsN}, k=${k} → collision probability = ${fmtNum(pCollision * 100, 2)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'coupon-collector-expected-draws-calculator',
    title: 'Coupon Collector Expected Random Draws to Complete Set Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'E[T] = n · H_n = n · Σ_{k=1}^n (1/k) ≈ n(ln n + γ) + 0.5',
    inputs: [
      { id: 'setSize', label: 'Unique Items / Coupons in Full Set (n)', type: 'number', defaultValue: 50, min: 1, max: 1e6, step: 5 },
    ],
    compute: (n) => {
      const m = Math.trunc(n.setSize);
      if (m < 1 || m > 1e7) return { primary: 0, unit: '', label: '', error: 'Set size n must be between 1 and 10,000,000.' };
      let expected = 0;
      if (m <= 1000) {
        let harmonic = 0;
        for (let k = 1; k <= m; k++) harmonic += 1 / k;
        expected = m * harmonic;
      } else {
        const eulerGamma = 0.5772156649015329;
        expected = m * (Math.log(m) + eulerGamma) + 0.5 + 1 / (12 * m);
      }
      return {
        primary: fmtNum(expected, 1),
        unit: 'expected draws',
        label: `Expected Random Trials for All ${m} Items`,
        secondary: [{ label: 'Harmonic Multiplier (H_n)', value: `${fmtNum(expected / m, 3)}× set size` }],
        steps: [`n=${m} → E[T] = ${m}×H_${m} = ${fmtNum(expected, 1)} expected draws.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'agresti-coull-binomial-confidence-interval-calculator',
    title: 'Agresti-Coull Binomial Proportion Confidence Interval Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'ñ = n + z²;  p̃ = (x + z²/2)/ñ;  CI = p̃ ± z√[p̃(1 − p̃)/ñ]',
    inputs: [
      { id: 'successes', label: 'Observed Successes (x)', type: 'number', defaultValue: 42, min: 0, max: 1e7, step: 1 },
      { id: 'trials', label: 'Total Trials (n)', type: 'number', defaultValue: 100, min: 1, max: 1e7, step: 5 },
      { id: 'confPct', label: 'Confidence Level', type: 'select', defaultValue: '1.95996', options: [{ value: '1.64485', label: '90% Confidence (z=1.645)' }, { value: '1.95996', label: '95% Confidence (z=1.960)' }, { value: '2.57583', label: '99% Confidence (z=2.576)' }] },
    ],
    compute: (n) => {
      if (n.trials < 1 || n.successes < 0 || n.successes > n.trials) return { primary: 0, unit: '', label: '', error: 'Require 0 ≤ successes ≤ trials.' };
      const z = n.confPct;
      const nTilde = n.trials + z * z;
      const pTilde = (n.successes + 0.5 * z * z) / nTilde;
      const margin = z * Math.sqrt((pTilde * (1 - pTilde)) / nTilde);
      const lo = Math.max(0, pTilde - margin);
      const hi = Math.min(1, pTilde + margin);
      return {
        primary: `${fmtNum(lo * 100, 2)}% – ${fmtNum(hi * 100, 2)}%`,
        unit: 'confidence interval',
        label: 'Agresti-Coull Proportion Interval',
        secondary: [
          { label: 'Adjusted Center (p̃)', value: `${fmtNum(pTilde * 100, 2)}%` },
          { label: 'Margin of Error (±)', value: `±${fmtNum(margin * 100, 2)}%` },
        ],
        steps: [`ñ=${fmtNum(nTilde, 2)}, p̃=${fmtNum(pTilde * 100, 2)}% → [${fmtNum(lo * 100, 2)}%, ${fmtNum(hi * 100, 2)}%].`],
      };
    },
  })
];
