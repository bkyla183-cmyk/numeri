import type { CalculatorSpec } from '../types';
import {
  fmtNum,
  fmtStr,
  normalCdf,
  gammaLn,
  betaInc,
  studentTTwoTailedP,
  fDistRightTailP,
  poissonCdf,
} from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2StatsPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'beta-distribution-mean-cdf-credible-calculator',
    title: 'Beta Distribution Beta(α, β) Exact CDF, Mean, Mode & Variance Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'F(x; α, β) = I_x(α, β) (Regularized Incomplete Beta); μ = α / (α + β)',
    inputs: [
      { id: 'alpha', label: 'Shape Parameter α (> 0)', type: 'number', defaultValue: 4, min: 0.1, max: 1000, step: 0.5 },
      { id: 'beta', label: 'Shape Parameter β (> 0)', type: 'number', defaultValue: 6, min: 0.1, max: 1000, step: 0.5 },
      { id: 'x', label: 'Evaluation Quantile x in [0, 1]', type: 'number', defaultValue: 0.5, min: 0, max: 1, step: 0.05 },
    ],
    compute: (n) => {
      const a = Math.max(0.1, Math.min(1000, n.alpha));
      const b = Math.max(0.1, Math.min(1000, n.beta));
      const x = Math.max(0, Math.min(1, n.x));
      const cdf = betaInc(x, a, b);
      const mean = a / (a + b);
      const sd = Math.sqrt((a * b) / ((a + b) ** 2 * (a + b + 1)));
      const mode = a > 1 && b > 1 ? (a - 1) / (a + b - 2) : a <= 1 && b > 1 ? 0 : 1;
      return {
        primary: fmtNum(cdf, 5),
        unit: `Cumulative Probability P(X ≤ ${fmtNum(x, 2)})`,
        label: `Mean = ${fmtNum(mean, 4)} ± ${fmtNum(sd, 4)} (SD) | Mode = ${fmtNum(mode, 4)}`,
        secondary: [{ label: 'Upper Tail P(X > x)', value: fmtNum(1 - cdf, 5) }],
        steps: [`Evaluated regularized incomplete beta I_${x}(${a}, ${b}) = ${fmtNum(cdf, 5)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'chi-square-distribution-critical-quantile-calculator',
    title: 'Chi-Square (χ²) Critical Value & Inverse Quantile Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'χ²_crit(p, df) via Wilson-Hilferty Cube-Root Quantile Inversion',
    inputs: [
      { id: 'df', label: 'Degrees of Freedom (df)', type: 'number', defaultValue: 5, min: 1, max: 10000, step: 1 },
      { id: 'alpha', label: 'Upper-Tail Significance α (0.0001 to 0.99)', type: 'number', defaultValue: 0.05, min: 0.0001, max: 0.99, step: 0.01 },
    ],
    compute: (inp) => {
      const df = Math.max(1, Math.min(10000, Math.round(inp.df)));
      const a = Math.max(0.0001, Math.min(0.99, inp.alpha));
      const invNorm = (prob: number) => {
        let lo = -6, hi = 6;
        for (let i = 0; i < 60; i++) {
          const mid = 0.5 * (lo + hi);
          if (normalCdf(mid) < prob) lo = mid; else hi = mid;
        }
        return 0.5 * (lo + hi);
      };
      let chiCrit: number;
      let chiLower: number;
      let stepNote: string;
      if (df === 1) {
        const zHi = invNorm(1 - a / 2);
        const zLo = invNorm(0.5 + a / 2);
        chiCrit = zHi * zHi;
        chiLower = zLo * zLo;
        stepNote = `Exact df=1 identity χ² = z_{α/2}² = ${fmtNum(zHi, 4)}² = ${fmtNum(chiCrit, 4)}.`;
      } else if (df === 2) {
        chiCrit = -2 * Math.log(a);
        chiLower = -2 * Math.log(1 - a);
        stepNote = `Exact df=2 identity χ² = −2·ln(${a}) = ${fmtNum(chiCrit, 4)}.`;
      } else {
        const z = invNorm(1 - a);
        const t = 1 - 2 / (9 * df) + z * Math.sqrt(2 / (9 * df));
        chiCrit = df * Math.pow(Math.max(0.01, t), 3);
        chiLower = df * Math.pow(Math.max(0.01, 1 - 2 / (9 * df) - z * Math.sqrt(2 / (9 * df))), 3);
        stepNote = `Wilson-Hilferty quantile at df=${df}, z=${fmtNum(z, 3)} → χ²_crit = ${fmtNum(chiCrit, 4)}.`;
      }
      return {
        primary: fmtNum(chiCrit, 4),
        unit: `Critical χ² (df = ${df}, α = ${a})`,
        label: `Expected Mean = ${df} | Standard Deviation √(2·df) = ${fmtNum(Math.sqrt(2 * df), 3)}`,
        secondary: [{ label: 'Lower-Tail (1−α) Quantile Cutoff', value: fmtNum(chiLower, 4) }],
        steps: [stepNote],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bivariate-normal-conditional-mean-variance-calculator',
    title: 'Bivariate Normal Conditional Mean E[Y|X] & Regression-to-Mean Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'E[Y | X=x] = μ_Y + ρ(σ_Y/σ_X)(x − μ_X); Conditional SD = σ_Y √(1 − ρ²)',
    inputs: [
      { id: 'mx', label: 'X Mean μ_X', type: 'number', defaultValue: 100, min: -1e6, max: 1e6, step: 5 },
      { id: 'sx', label: 'X Standard Deviation σ_X', type: 'number', defaultValue: 15, min: 0.01, max: 1e5, step: 1 },
      { id: 'my', label: 'Y Mean μ_Y', type: 'number', defaultValue: 500, min: -1e6, max: 1e6, step: 10 },
      { id: 'sy', label: 'Y Standard Deviation σ_Y', type: 'number', defaultValue: 80, min: 0.01, max: 1e5, step: 5 },
      { id: 'rho', label: 'Correlation ρ (−0.999 to +0.999)', type: 'number', defaultValue: 0.65, min: -0.999, max: 0.999, step: 0.05 },
      { id: 'xObs', label: 'Conditioning Observation X = x', type: 'number', defaultValue: 130, min: -1e6, max: 1e6, step: 5 },
    ],
    compute: (n) => {
      const rho = Math.max(-0.999, Math.min(0.999, n.rho));
      const condMean = n.my + rho * (n.sy / Math.max(0.01, n.sx)) * (n.xObs - n.mx);
      const condSd = n.sy * Math.sqrt(1 - rho * rho);
      return {
        primary: fmtNum(condMean, 2),
        unit: `Conditional Expectation E[Y | X=${n.xObs}]`,
        label: `Conditional 95% Prediction Band: [${fmtNum(condMean - 1.96 * condSd, 1)}, ${fmtNum(condMean + 1.96 * condSd, 1)}]`,
        secondary: [
          { label: 'Conditional SD σ_Y|X', value: fmtNum(condSd, 2) },
          { label: 'Z-Score Regression Shrinkage Factor', value: `${fmtNum(rho * 100, 1)}% retained` },
        ],
        steps: [`${n.my} + ${rho}×(${n.sy}/${n.sx})(${n.xObs}−${n.mx}) = ${fmtNum(condMean, 2)} ± ${fmtNum(condSd, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'mm1-queue-utilization-wait-time-little-calculator',
    title: 'Single-Server M/M/1 Queueing Metrics (L, L_q, W, W_q) Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'ρ = λ/μ; L = ρ/(1−ρ); L_q = ρ²/(1−ρ); W = 1/(μ−λ); W_q = ρ/(μ−λ)',
    inputs: [
      { id: 'lambda', label: 'Arrival Rate λ (Requests / Sec)', type: 'number', defaultValue: 18, min: 0.01, max: 1e6, step: 1 },
      { id: 'mu', label: 'Service Capacity μ (Requests / Sec)', type: 'number', defaultValue: 24, min: 0.02, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (n.mu <= n.lambda) return { primary: 'Unstable (ρ ≥ 1)', unit: 'Queue Blows Up', label: 'Service Rate μ Must Exceed Arrival Rate λ' };
      const rho = n.lambda / n.mu;
      const L = rho / (1 - rho);
      const Lq = (rho * rho) / (1 - rho);
      const Wms = (1 / (n.mu - n.lambda)) * 1000;
      const Wqms = (rho / (n.mu - n.lambda)) * 1000;
      return {
        primary: `${fmtNum(Wms, 2)} ms`,
        unit: 'Total System Sojourn Time W',
        label: `Queue Wait W_q = ${fmtNum(Wqms, 2)} ms | Utilization ρ = ${fmtNum(rho * 100, 1)}%`,
        secondary: [{ label: 'Avg Requests (In System L / Waiting L_q)', value: `${fmtNum(L, 2)} total (${fmtNum(Lq, 2)} queued)` }],
        steps: [`ρ=${fmtNum(rho, 3)}, W=1/(${n.mu}−${n.lambda})=${fmtNum(Wms, 2)}ms, L=${fmtNum(L, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'brownian-motion-gbm-hitting-time-quantile-calculator',
    title: 'Geometric Brownian Motion (GBM) Log-Normal Terminal Percentiles Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'ln(S_T / S₀) ~ N((μ − ½σ²)T, σ²T)',
    inputs: [
      { id: 's0', label: 'Initial Asset / Process Level S₀', type: 'number', defaultValue: 100, min: 0.01, max: 1e9, step: 5 },
      { id: 'muPct', label: 'Annualized Drift μ (%)', type: 'number', suffix: '%', defaultValue: 8, min: -50, max: 100, step: 1 },
      { id: 'volPct', label: 'Annualized Volatility σ (%)', type: 'number', suffix: '%', defaultValue: 22, min: 0.5, max: 200, step: 2 },
      { id: 'years', label: 'Time Horizon T (Years)', type: 'number', unit: 'yrs', defaultValue: 3, min: 0.05, max: 50, step: 0.5 },
      { id: 'barrier', label: 'Target Terminal Level K', type: 'number', defaultValue: 130, min: 0.01, max: 1e10, step: 5 },
    ],
    compute: (n) => {
      const mu = n.muPct / 100, sig = n.volPct / 100, T = Math.max(0.05, n.years);
      const nu = mu - 0.5 * sig * sig;
      const logMean = Math.log(n.s0) + nu * T;
      const logSd = sig * Math.sqrt(T);
      const median = Math.exp(logMean);
      const p5 = Math.exp(logMean - 1.64485 * logSd);
      const p95 = Math.exp(logMean + 1.64485 * logSd);
      const kSafe = Math.max(0.01, n.barrier);
      const probAboveK = (1 - normalCdf((Math.log(kSafe) - logMean) / Math.max(1e-6, logSd))) * 100;
      const b = Math.log(kSafe / n.s0);
      let hitProbPct = 100;
      let expectedHitStr = '0 yrs (already at barrier)';
      if (Math.abs(b) > 1e-12) {
        const sgn = b > 0 ? 1 : -1;
        const bAbs = Math.abs(b);
        const nuDir = sgn * nu;
        const expArg = Math.min(500, (2 * nuDir * bAbs) / Math.max(1e-12, sig * sig));
        const pHit = (1 - normalCdf((bAbs - nuDir * T) / Math.max(1e-6, logSd))) +
          Math.exp(expArg) * normalCdf((-bAbs - nuDir * T) / Math.max(1e-6, logSd));
        hitProbPct = Math.max(0, Math.min(100, pHit * 100));
        expectedHitStr = nuDir > 1e-9
          ? `${fmtNum(bAbs / nuDir, 3)} yrs (Inverse Gaussian)`
          : '∞ (log-drift does not favor barrier)';
      }
      return {
        primary: fmtNum(median, 2),
        unit: `Median Level at T = ${T} yrs`,
        label: `90% Cone: [${fmtNum(p5, 2)}, ${fmtNum(p95, 2)}] | P(S_T > ${n.barrier}) = ${fmtNum(probAboveK, 1)}%`,
        secondary: [
          { label: 'Expected Arithmetic Mean E[S_T]', value: fmtNum(n.s0 * Math.exp(mu * T), 2) },
          { label: `First-Passage Hit Prob P(τ_${n.barrier} ≤ ${T})`, value: `${fmtNum(hitProbPct, 2)}%` },
          { label: `Expected Hitting Time E[τ_${n.barrier}]`, value: expectedHitStr },
        ],
        steps: [
          `Median S₀·exp((μ−σ²/2)T)=${fmtNum(median, 2)}; P5=${fmtNum(p5, 2)}, P95=${fmtNum(p95, 2)}.`,
          `First-passage P(τ_K ≤ T)=${fmtNum(hitProbPct, 2)}%; E[τ_K]=${expectedHitStr}.`,
        ],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'dice-sum-exact-combinatorial-probability-calculator',
    title: 'Multi-Dice Exact Sum Probability & Cumulative Tail (d Fair s-Sided Dice) Calculator',
    category: 'statistics-probability',
    formulaDisplay: 'Exact Dynamic Programming over d Dice of s Faces for P(Sum = T) & P(Sum ≥ T)',
    inputs: [
      { id: 'dice', label: 'Number of Fair Dice d (1 to 12)', type: 'number', defaultValue: 3, min: 1, max: 12, step: 1 },
      { id: 'sides', label: 'Faces per Die s (2 to 20)', type: 'number', defaultValue: 6, min: 2, max: 20, step: 1 },
      { id: 'target', label: 'Target Sum T', type: 'number', defaultValue: 12, min: 1, max: 240, step: 1 },
    ],
    compute: (inp) => {
      const d = Math.max(1, Math.min(12, Math.round(inp.dice)));
      const s = Math.max(2, Math.min(20, Math.round(inp.sides)));
      const target = Math.max(d, Math.min(d * s, Math.round(inp.target)));
      let dp = new Map<number, number>([[0, 1]]);
      for (let i = 0; i < d; i++) {
        const next = new Map<number, number>();
        for (const [sum, cnt] of dp.entries()) {
          for (let f = 1; f <= s; f++) next.set(sum + f, (next.get(sum + f) ?? 0) + cnt);
        }
        dp = next;
      }
      const total = Math.pow(s, d);
      const exactCnt = dp.get(target) ?? 0;
      let geCnt = 0;
      for (const [sum, cnt] of dp.entries()) if (sum >= target) geCnt += cnt;
      const mean = (d * (s + 1)) / 2;
      return {
        primary: `${fmtNum((exactCnt / total) * 100, 3)}%`,
        unit: `Exact P(Sum = ${target}) (${fmtStr(exactCnt, 0)} / ${fmtStr(total, 0)})`,
        label: `Tail P(Sum ≥ ${target}) = ${fmtNum((geCnt / total) * 100, 2)}% | Expected Mean = ${fmtNum(mean, 1)}`,
        secondary: [{ label: 'Sum Standard Deviation', value: fmtNum(Math.sqrt((d * (s * s - 1)) / 12), 3) }],
        steps: [`DP over ${d}d${s}: exact count(${target})=${exactCnt}, P(≥${target})=${fmtNum((geCnt / total) * 100, 2)}%.`],
      };
    },
  })
];
