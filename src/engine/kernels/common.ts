import type { CalculationResult } from '../../data/calculatorRegistry/types';
import { calcError, parseLocalDate, parseNum } from '../../data/calculatorRegistry/validation';
import { executeCalculatorSpec } from '../runtime';
import { formatNumberHalfUp, roundHalfUp } from '../../utils/decimalRounding';

export { calcError, parseLocalDate, parseNum, executeCalculatorSpec };

export function fmtNum(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '0';
  const d = Math.max(0, Math.min(10, Math.floor(decimals)));
  return String(roundHalfUp(val, d));
}

export function fmtStr(val: number, decimals = 0): string {
  if (!Number.isFinite(val)) return '0';
  const d = Math.max(0, Math.min(8, Math.floor(decimals)));
  return formatNumberHalfUp(val, d, { minDecimals: d, useGrouping: true });
}

export function normalPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

export function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalCdf(x: number): number {
  return 0.5 * (1 + erfApprox(x / Math.SQRT2));
}

export function invNormalCdf(p: number): number {
  if (p <= 0 || p >= 1) return NaN;
  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416,
  ];
  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (p <= pHigh) {
    const q = p - 0.5;
    const r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(
    (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

export function clampInt(val: number, min: number, max: number): number {
  const n = Number.isFinite(val) ? Math.trunc(val) : min;
  return Math.max(min, Math.min(max, n));
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(Number.isFinite(a) ? a : 0));
  let y = Math.abs(Math.trunc(Number.isFinite(b) ? b : 0));
  let guard = 0;
  while (y !== 0 && guard++ < 250) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function egcd(a: number, b: number): [number, number, number] {
  let oldR = Math.trunc(Number.isFinite(a) ? a : 0);
  let r = Math.trunc(Number.isFinite(b) ? b : 0);
  let oldS = 1;
  let s = 0;
  let oldT = 0;
  let t = 1;
  let guard = 0;
  while (r !== 0 && guard++ < 250) {
    const q = Math.trunc(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
    [oldT, t] = [t, oldT - q * t];
  }
  if (oldR < 0) {
    oldR = -oldR;
    oldS = -oldS;
    oldT = -oldT;
  }
  return [oldR, oldS, oldT];
}

export function gammaLn(z: number): number {
  if (!Number.isFinite(z) || z <= 0) return NaN;
  const cof = [
    76.18009172947146,
    -86.50532032941677,
    24.01409824083091,
    -1.231739572450155,
    0.1208650973866179e-2,
    -0.5395239384953e-5,
  ];
  let x = z;
  let y = z;
  let tmp = x + 5.5;
  tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j++) {
    y += 1;
    ser += cof[j] / y;
  }
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
}

export function nCr(n: number, k: number): number {
  const ni = Math.trunc(n);
  let ki = Math.trunc(k);
  if (!Number.isFinite(ni) || !Number.isFinite(ki) || ki < 0 || ki > ni || ni < 0) return 0;
  if (ki === 0 || ki === ni) return 1;
  if (ki > ni - ki) ki = ni - ki;
  if (ni > 1000) {
    return Math.exp(gammaLn(ni + 1) - gammaLn(ki + 1) - gammaLn(ni - ki + 1));
  }
  let res = 1;
  for (let i = 1; i <= ki; i++) {
    res = (res * (ni - ki + i)) / i;
  }
  return Math.round(res);
}

export function chi2RightTailP(chi2: number, df: number): number {
  if (!Number.isFinite(chi2) || !Number.isFinite(df) || chi2 < 0 || df < 1) return NaN;
  if (chi2 === 0) return 1;
  const a = df / 2;
  const x = chi2 / 2;
  const gln = gammaLn(a);

  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 400; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-12) break;
    }
    const pLower = sum * Math.exp(-x + a * Math.log(x) - gln);
    return Math.max(0, Math.min(1, 1 - pLower));
  }

  let b = x + 1 - a;
  let c = 1 / 1e-30;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 400; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = b + an / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-12) break;
  }
  const qUpper = Math.exp(-x + a * Math.log(x) - gln) * h;
  return Math.max(0, Math.min(1, qUpper));
}

function betacf(a: number, b: number, x: number): number {
  const MAXIT = 200;
  const EPS = 3e-12;
  const FPMIN = 1e-30;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAXIT; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

export function betaInc(x: number, a: number, b: number): number {
  if (!Number.isFinite(x) || !Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) return NaN;
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(gammaLn(a + b) - gammaLn(a) - gammaLn(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x < (a + 1) / (a + b + 2)) {
    return Math.max(0, Math.min(1, (bt * betacf(a, b, x)) / a));
  }
  return Math.max(0, Math.min(1, 1 - (bt * betacf(b, a, 1 - x)) / b));
}

export function studentTTwoTailedP(t: number, df: number): number {
  if (!Number.isFinite(t) || !Number.isFinite(df) || df <= 0) return NaN;
  const x = df / (df + t * t);
  return Math.max(0, Math.min(1, betaInc(x, df / 2, 0.5)));
}

export function fDistRightTailP(f: number, df1: number, df2: number): number {
  if (!Number.isFinite(f) || !Number.isFinite(df1) || !Number.isFinite(df2) || f < 0 || df1 <= 0 || df2 <= 0) return NaN;
  if (f === 0) return 1;
  const x = df2 / (df2 + df1 * f);
  return Math.max(0, Math.min(1, betaInc(x, df2 / 2, df1 / 2)));
}

export function poissonCdf(k: number, lambda: number): number {
  const ki = Math.floor(k);
  if (!Number.isFinite(lambda) || lambda <= 0 || ki < 0) return ki < 0 ? 0 : NaN;
  const cap = Math.min(ki, 2000);
  let term = Math.exp(-lambda);
  let sum = term;
  for (let i = 1; i <= cap; i++) {
    term *= lambda / i;
    sum += term;
    if (term < 1e-15 && i > lambda) break;
  }
  return Math.max(0, Math.min(1, sum));
}

export function safeResult(
  primary: number | string,
  unit: string,
  label: string,
  secondaryOutputs?: CalculationResult['secondaryOutputs'],
  steps?: string[]
): CalculationResult {
  if (
    (typeof primary === 'number' && !Number.isFinite(primary)) ||
    (typeof primary === 'string' && (/\bNaN\b/i.test(primary) || /\bInfinity\b/i.test(primary)))
  ) {
    return calcError('Computed output exceeded finite numeric precision.');
  }
  return {
    primaryValue: primary,
    primaryUnit: unit,
    primaryLabel: label,
    secondaryOutputs,
    steps,
  };
}
