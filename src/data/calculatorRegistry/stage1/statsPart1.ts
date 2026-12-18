import type { CalculatorSpec } from '../types';
import { fmtNum, normalCdf } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1StatsPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'one-sample-z-test-hypothesis-calculator',
    title: 'One-Sample Z-Test Hypothesis & Two-Tailed P-Value Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'Z = (x̄ − μ₀) / (σ / √n)',
    inputs: [
      { id: 'xbar', label: 'Sample Mean (x̄)', type: 'number', defaultValue: 105.4, min: -1e7, max: 1e7, step: 0.5 },
      { id: 'mu0', label: 'Null Population Mean (μ₀)', type: 'number', defaultValue: 100, min: -1e7, max: 1e7, step: 0.5 },
      { id: 'sigma', label: 'Known Population Std Dev (σ)', type: 'number', defaultValue: 15, min: 1e-6, max: 1e7, step: 0.5 },
      { id: 'n', label: 'Sample Size (n)', type: 'number', defaultValue: 36, min: 1, max: 1e8, step: 1 },
    ],
    compute: (n) => {
      if (n.sigma <= 0 || n.n < 1) return { primary: 0, unit: '', label: '', error: 'Std dev σ > 0 and sample size n ≥ 1 required.' };
      const se = n.sigma / Math.sqrt(n.n);
      const z = (n.xbar - n.mu0) / se;
      const oneTailedP = 1 - normalCdf(Math.abs(z));
      const twoTailedP = 2 * oneTailedP;
      return {
        primary: fmtNum(z, 4),
        unit: 'Z-statistic',
        label: 'One-Sample Z-Score',
        secondary: [
          { label: 'Two-Tailed P-Value', value: twoTailedP < 0.0001 ? twoTailedP.toExponential(3) : fmtNum(twoTailedP, 5) },
          { label: 'One-Tailed P-Value', value: oneTailedP < 0.0001 ? oneTailedP.toExponential(3) : fmtNum(oneTailedP, 5) },
          { label: 'Standard Error (σ/√n)', value: fmtNum(se, 4) },
        ],
        steps: [`SE = ${n.sigma}/√${n.n} = ${fmtNum(se, 4)} → Z = ${fmtNum(z, 4)} (p = ${fmtNum(twoTailedP, 5)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'statistical-power-sample-size-mean-test-calculator',
    title: 'Two-Sample Mean Test Sample Size & Power Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'n per group = 2 · [(Z_{1−α/2} + Z_{1−β}) / d]²',
    inputs: [
      { id: 'diff', label: 'Expected Mean Difference (Δ)', type: 'number', defaultValue: 5.0, min: 0.001, max: 1e7, step: 0.5 },
      { id: 'sd', label: 'Expected Common Std Dev (σ)', type: 'number', defaultValue: 12.0, min: 0.001, max: 1e7, step: 0.5 },
      { id: 'alpha', label: 'Significance Level α', type: 'select', defaultValue: '0.05', options: [{ value: '0.01', label: 'α = 0.01 (99% Confidence)' }, { value: '0.05', label: 'α = 0.05 (95% Confidence)' }, { value: '0.10', label: 'α = 0.10 (90% Confidence)' }] },
      { id: 'power', label: 'Target Statistical Power (1 − β)', type: 'select', defaultValue: '0.80', options: [{ value: '0.80', label: '80% Power' }, { value: '0.90', label: '90% Power' }, { value: '0.95', label: '95% Power' }] },
    ],
    compute: (n) => {
      if (n.diff <= 0 || n.sd <= 0) return { primary: 0, unit: '', label: '', error: 'Mean difference and SD must be > 0.' };
      const zAlpha = n.alpha === 0.01 ? 2.5758 : n.alpha === 0.1 ? 1.6449 : 1.96;
      const zBeta = n.power === 0.95 ? 1.6449 : n.power === 0.9 ? 1.2816 : 0.8416;
      const d = n.diff / n.sd;
      const perGrp = Math.ceil(2 * Math.pow((zAlpha + zBeta) / d, 2));
      return {
        primary: perGrp,
        unit: 'subjects per group',
        label: 'Required Sample Size Per Arm',
        secondary: [
          { label: 'Total Study Enrollment (2 Arms)', value: `${perGrp * 2} participants` },
          { label: 'Target Effect Size (d = Δ/σ)', value: fmtNum(d, 3) },
        ],
        steps: [`n = 2×((${zAlpha}+${zBeta})/${fmtNum(d, 3)})² = ${perGrp} per arm (${perGrp * 2} total).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'f-distribution-variance-ratio-test-calculator',
    title: 'Two-Sample F-Test Variance Ratio & Levene Reference Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'F = s₁² / s₂²  (Ratio of Sample Variances)',
    inputs: [
      { id: 'sd1', label: 'Sample 1 Std Dev (s₁)', type: 'number', defaultValue: 8.4, min: 1e-6, max: 1e6, step: 0.2 },
      { id: 'n1', label: 'Sample 1 Size (n₁)', type: 'number', defaultValue: 25, min: 2, max: 1e6, step: 1 },
      { id: 'sd2', label: 'Sample 2 Std Dev (s₂)', type: 'number', defaultValue: 5.2, min: 1e-6, max: 1e6, step: 0.2 },
      { id: 'n2', label: 'Sample 2 Size (n₂)', type: 'number', defaultValue: 21, min: 2, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (n.sd1 <= 0 || n.sd2 <= 0 || n.n1 < 2 || n.n2 < 2) return { primary: 0, unit: '', label: '', error: 'Positive SDs and n ≥ 2 required.' };
      const v1 = n.sd1 * n.sd1, v2 = n.sd2 * n.sd2;
      const f = v1 >= v2 ? v1 / v2 : v2 / v1;
      const df1 = v1 >= v2 ? Math.trunc(n.n1) - 1 : Math.trunc(n.n2) - 1;
      const df2 = v1 >= v2 ? Math.trunc(n.n2) - 1 : Math.trunc(n.n1) - 1;
      return {
        primary: fmtNum(f, 4),
        unit: `F(${df1}, ${df2}) variance ratio`,
        label: 'Folded F-Statistic (s²_max / s²_min)',
        secondary: [{ label: 'Variances (s₁² vs s₂²)', value: `${fmtNum(v1, 2)} vs ${fmtNum(v2, 2)}` }],
        steps: [`F = max(s₁²,s₂²)/min(s₁²,s₂²) = ${fmtNum(f, 4)} with df=(${df1}, ${df2}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'gini-coefficient-lorenz-inequality-calculator',
    title: 'Gini Coefficient & Lorenz Curve Income Inequality Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'G = [2·Σ(i·y_i) / (n·Σy_i)] − (n + 1)/n  (Sorted ascending y)',
    inputs: [
      { id: 'values', label: 'Distribution Values (comma-separated ≥0)', type: 'text', defaultValue: '22000, 35000, 48000, 62000, 95000, 210000' },
    ],
    compute: (_n, raw) => {
      const vals = String(raw.values ?? '').split(/[\s,;]+/).map(Number).filter((x) => Number.isFinite(x) && x >= 0).sort((a, b) => a - b);
      if (vals.length < 2) return { primary: 0, unit: '', label: '', error: 'Enter at least 2 non-negative values.' };
      const sum = vals.reduce((a, b) => a + b, 0);
      if (sum <= 0) return { primary: 0, unit: '', label: '', error: 'Sum of distribution values must be > 0.' };
      const n = vals.length;
      const weighted = vals.reduce((acc, y, idx) => acc + (idx + 1) * y, 0);
      const gini = (2 * weighted) / (n * sum) - (n + 1) / n;
      return {
        primary: fmtNum(gini, 4),
        unit: 'Gini index (0–1)',
        label: 'Sample Gini Inequality Coefficient',
        secondary: [{ label: 'Top-to-Bottom Spread', value: `${fmtNum(vals[n - 1] - vals[0], 0)}` }],
        steps: [`n=${n}, Σy=${sum} → Gini = ${fmtNum(gini, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'herfindahl-hirschman-hhi-concentration-calculator',
    title: 'Herfindahl-Hirschman Index (HHI) Market Concentration Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'HHI = Σ s_i²  (Shares s_i in % summing to 100%, max = 10,000)',
    inputs: [
      { id: 'shares', label: 'Firm Market Shares % or Revenues (comma-separated)', type: 'text', defaultValue: '32, 24, 18, 14, 12' },
    ],
    compute: (_n, raw) => {
      const vals = String(raw.shares ?? '').split(/[\s,;]+/).map(Number).filter((x) => Number.isFinite(x) && x > 0);
      if (vals.length < 1) return { primary: 0, unit: '', label: '', error: 'Enter positive firm market shares or revenues.' };
      const tot = vals.reduce((a, b) => a + b, 0);
      const hhi = vals.reduce((acc, v) => acc + Math.pow((v / tot) * 100, 2), 0);
      const band = hhi < 1500 ? 'Unconcentrated Competitive (<1,500)' : hhi <= 2500 ? 'Moderately Concentrated (1,500–2,500)' : 'Highly Concentrated Market (>2,500)';
      return {
        primary: fmtNum(hhi, 0),
        unit: 'HHI points (0–10,000)',
        label: 'Herfindahl-Hirschman Index',
        secondary: [
          { label: 'DOJ / FTC Concentration Band', value: band },
          { label: 'Equivalent Equal-Size Firms (10,000/HHI)', value: fmtNum(10000 / hhi, 2) },
        ],
        steps: [`Normalized shares → HHI = ${fmtNum(hhi, 0)} (${band}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'entropy-kullback-leibler-divergence-calculator',
    title: 'Binary Cross-Entropy & Kullback-Leibler (KL) Divergence Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'D_KL(P‖Q) = p ln(p/q) + (1−p) ln((1−p)/(1−q))  [nats]',
    inputs: [
      { id: 'p', label: 'True Bernoulli Probability p ∈ (0, 1)', type: 'number', defaultValue: 0.7, min: 0.001, max: 0.999, step: 0.05 },
      { id: 'q', label: 'Model Predicted Probability q ∈ (0, 1)', type: 'number', defaultValue: 0.5, min: 0.001, max: 0.999, step: 0.05 },
    ],
    compute: (n) => {
      if (n.p <= 0 || n.p >= 1 || n.q <= 0 || n.q >= 1) return { primary: 0, unit: '', label: '', error: 'Probabilities p and q must lie strictly inside (0, 1).' };
      const klNats = n.p * Math.log(n.p / n.q) + (1 - n.p) * Math.log((1 - n.p) / (1 - n.q));
      const ceNats = -(n.p * Math.log(n.q) + (1 - n.p) * Math.log(1 - n.q));
      return {
        primary: fmtNum(klNats, 5),
        unit: 'nats (KL divergence)',
        label: 'Kullback-Leibler Divergence D_KL(P‖Q)',
        secondary: [
          { label: 'KL in Bits (÷ ln 2)', value: `${fmtNum(klNats / Math.LN2, 5)} bits` },
          { label: 'Binary Cross-Entropy Loss', value: `${fmtNum(ceNats, 5)} nats` },
        ],
        steps: [`D_KL = ${fmtNum(klNats, 5)} nats (${fmtNum(klNats / Math.LN2, 5)} bits).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'exponential-smoothing-ewma-forecast-calculator',
    title: 'Exponentially Weighted Moving Average (EWMA) Series Forecast Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'S_t = α·Y_t + (1 − α)·S_{t−1}',
    inputs: [
      { id: 'series', label: 'Historical Time Series (comma-separated)', type: 'text', defaultValue: '112, 118, 125, 119, 132, 140' },
      { id: 'alpha', label: 'Smoothing Factor α ∈ (0, 1]', type: 'number', defaultValue: 0.3, min: 0.01, max: 1, step: 0.05 },
    ],
    compute: (n, raw) => {
      const vals = String(raw.series ?? '').split(/[\s,;]+/).map(Number).filter(Number.isFinite);
      if (vals.length < 2 || n.alpha <= 0 || n.alpha > 1) return { primary: 0, unit: '', label: '', error: 'Need ≥ 2 observations and α ∈ (0, 1].' };
      let s = vals[0];
      for (let i = 1; i < vals.length; i++) {
        s = n.alpha * vals[i] + (1 - n.alpha) * s;
      }
      return {
        primary: fmtNum(s, 3),
        unit: 'next-period forecast',
        label: 'EWMA Smoothed Forecast (S_t+1)',
        secondary: [{ label: 'Last Observed vs Simple Mean', value: `${vals[vals.length - 1]} / ${fmtNum(vals.reduce((a, b) => a + b, 0) / vals.length, 2)}` }],
        steps: [`α=${n.alpha} iterated across ${vals.length} periods → next forecast = ${fmtNum(s, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'moving-average-rmse-mape-forecast-error-calculator',
    title: 'Forecast Accuracy Metrics (MAE, RMSE & MAPE) Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'RMSE = √[Σ(y_i − ŷ_i)² / n];  MAPE = (100/n) Σ |y_i − ŷ_i| / |y_i|',
    inputs: [
      { id: 'actuals', label: 'Actual Values (comma-separated)', type: 'text', defaultValue: '100, 120, 115, 140, 135' },
      { id: 'forecasts', label: 'Forecast Values (matching length)', type: 'text', defaultValue: '96, 125, 112, 132, 142' },
    ],
    compute: (_n, raw) => {
      const a = String(raw.actuals ?? '').split(/[\s,;]+/).map(Number).filter(Number.isFinite);
      const f = String(raw.forecasts ?? '').split(/[\s,;]+/).map(Number).filter(Number.isFinite);
      if (a.length < 2 || a.length !== f.length) return { primary: 0, unit: '', label: '', error: 'Actuals and forecasts must have identical length ≥ 2.' };
      let sq = 0, absE = 0, ape = 0, apeCnt = 0;
      for (let i = 0; i < a.length; i++) {
        const err = a[i] - f[i];
        sq += err * err;
        absE += Math.abs(err);
        if (a[i] !== 0) { ape += Math.abs(err / a[i]); apeCnt++; }
      }
      const rmse = Math.sqrt(sq / a.length);
      const mae = absE / a.length;
      const mape = apeCnt > 0 ? (ape / apeCnt) * 100 : 0;
      return {
        primary: fmtNum(rmse, 3),
        unit: 'RMSE',
        label: 'Root Mean Square Error (RMSE)',
        secondary: [
          { label: 'Mean Absolute Error (MAE)', value: fmtNum(mae, 3) },
          { label: 'Mean Abs Percentage Error (MAPE)', value: `${fmtNum(mape, 2)}%` },
        ],
        steps: [`n=${a.length} → RMSE=${fmtNum(rmse, 3)}, MAE=${fmtNum(mae, 3)}, MAPE=${fmtNum(mape, 2)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'lognormal-distribution-mean-percentile-calculator',
    title: 'Lognormal Distribution Moments, Median & Tail Percentile Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'E[X] = exp(μ + σ²/2);  Median = exp(μ);  P(X ≤ x) = Φ((ln x − μ)/σ)',
    inputs: [
      { id: 'mu', label: 'Log-Space Mean (μ)', type: 'number', defaultValue: 4.0, min: -10, max: 20, step: 0.2 },
      { id: 'sigma', label: 'Log-Space Std Dev (σ > 0)', type: 'number', defaultValue: 0.5, min: 0.01, max: 5, step: 0.05 },
      { id: 'xVal', label: 'Threshold Value (x > 0)', type: 'number', defaultValue: 80, min: 0.001, max: 1e12, step: 5 },
    ],
    compute: (n) => {
      if (n.sigma <= 0 || n.xVal <= 0) return { primary: 0, unit: '', label: '', error: 'Require σ > 0 and x > 0.' };
      const cdf = normalCdf((Math.log(n.xVal) - n.mu) / n.sigma);
      const mean = Math.exp(n.mu + 0.5 * n.sigma * n.sigma);
      const median = Math.exp(n.mu);
      return {
        primary: fmtNum(cdf * 100, 3),
        unit: `% P(X ≤ ${n.xVal})`,
        label: 'Cumulative Lognormal Probability',
        secondary: [
          { label: 'Arithmetic Mean E[X]', value: fmtNum(mean, 3) },
          { label: 'Geometric Median (e^μ)', value: fmtNum(median, 3) },
        ],
        steps: [`Φ((ln(${n.xVal})−${n.mu})/${n.sigma}) = ${fmtNum(cdf * 100, 3)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'beta-pert-three-point-distribution-calculator',
    title: 'PERT Three-Point Beta Expected Value & Variance Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'E = (O + 4M + P) / 6;  SD = (P − O) / 6',
    inputs: [
      { id: 'opt', label: 'Optimistic Estimate (O)', type: 'number', defaultValue: 10, min: -1e7, max: 1e7, step: 1 },
      { id: 'mode', label: 'Most Likely Estimate (M)', type: 'number', defaultValue: 16, min: -1e7, max: 1e7, step: 1 },
      { id: 'pess', label: 'Pessimistic Estimate (P)', type: 'number', defaultValue: 30, min: -1e7, max: 1e7, step: 1 },
    ],
    compute: (n) => {
      if (!(n.opt <= n.mode && n.mode <= n.pess)) return { primary: 0, unit: '', label: '', error: 'Require Optimistic ≤ Most Likely ≤ Pessimistic.' };
      const mean = (n.opt + 4 * n.mode + n.pess) / 6;
      const sd = (n.pess - n.opt) / 6;
      return {
        primary: fmtNum(mean, 3),
        unit: 'PERT expected mean',
        label: 'Weighted PERT Expected Value',
        secondary: [
          { label: 'PERT Standard Deviation (SD)', value: fmtNum(sd, 3) },
          { label: '95% Approx Upper Bound (E + 2σ)', value: fmtNum(mean + 2 * sd, 3) },
        ],
        steps: [`(${n.opt} + 4×${n.mode} + ${n.pess}) ÷ 6 = ${fmtNum(mean, 3)} (±${fmtNum(sd, 3)} SD).`],
      };
    },
  })
];
