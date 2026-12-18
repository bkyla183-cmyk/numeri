import type { CalculationResult } from '../../data/calculatorRegistry/types';
import { calcError, fmtNum, normalCdf } from './common';

export interface UnitFactorDef {
  label: string;
  toBase?: number;
  toSi?: number;
  symbol?: string;
}

export type UnitFactorEntry = UnitFactorDef;

type ExtendedCalcResult = CalculationResult & { isError?: boolean; errorMessage?: string };

function stemError(msg: string): ExtendedCalcResult {
  return {
    ...calcError(msg),
    isError: true,
    errorMessage: msg,
  };
}

export function convertUnitFamily(
  value: number,
  fromKey: string,
  toKey: string,
  units: Record<string, UnitFactorDef>,
  familyOrPrecision: string | number = 6
): ExtendedCalcResult {
  const fromDef = units[fromKey];
  const toDef = units[toKey];
  const precision = typeof familyOrPrecision === 'number' ? familyOrPrecision : 6;
  const familyLabel = typeof familyOrPrecision === 'string' ? familyOrPrecision : 'Converted Value';

  if (!fromDef || !toDef) {
    return stemError(`Unsupported unit selection for ${familyLabel}.`);
  }
  const fromFactor = fromDef.toSi ?? fromDef.toBase;
  const toFactor = toDef.toSi ?? toDef.toBase;
  if (!Number.isFinite(value) || !fromFactor || !toFactor || toFactor === 0) {
    return stemError('Please enter a valid finite measurement value.');
  }
  const baseVal = value * fromFactor;
  const outVal = baseVal / toFactor;
  const symFromLabel = (lbl: string) => {
    const m = lbl.match(/\(([^)]+)\)\s*$/);
    return m ? m[1] : lbl;
  };
  const toSym = toDef.symbol || symFromLabel(toDef.label);
  const fromSym = fromDef.symbol || symFromLabel(fromDef.label);
  const fmtUnitVal = (x: number, dec: number): number | string => {
    const rounded = fmtNum(x, dec);
    if (x !== 0 && Number(String(rounded).replace(/,/g, '')) === 0) {
      return Number(x).toExponential(4);
    }
    return rounded;
  };
  const samplePairs = Object.entries(units)
    .filter(([k]) => k !== toKey)
    .slice(0, 3)
    .map(([_, def]) => {
      const f = def.toSi ?? def.toBase ?? 1;
      const s = def.symbol || symFromLabel(def.label);
      return {
        label: def.label,
        value: `${fmtUnitVal(baseVal / f, Math.min(precision, 5))} ${s}`.trim(),
      };
    });
  const primaryFormatted = fmtUnitVal(outVal, precision);
  return {
    primaryValue: primaryFormatted,
    primaryUnit: toSym,
    primaryLabel:
      typeof familyOrPrecision === 'string' ? `${familyLabel} in ${toDef.label}` : `${toDef.label}`,
    secondaryOutputs: samplePairs,
    steps: [
      `${fmtUnitVal(value, 4)} ${fromSym} × (${fromFactor} ÷ ${toFactor}) = ${primaryFormatted} ${toSym}.`,
    ],
  };
}

export function twoSampleZScorePValue(
  mean1: number,
  mean2: number,
  sd1: number,
  sd2: number,
  n1: number,
  n2: number
): { z: number; pTwoTailed: number; se: number } | null {
  if (n1 < 1 || n2 < 1 || sd1 < 0 || sd2 < 0) return null;
  const se = Math.sqrt((sd1 * sd1) / n1 + (sd2 * sd2) / n2);
  if (se <= 0) return null;
  const z = (mean1 - mean2) / se;
  const pTwoTailed = 2 * (1 - normalCdf(Math.abs(z)));
  return { z, pTwoTailed, se };
}

export function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  let guard = 0;
  while (y !== 0 && guard++ < 200) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function modPowBigInt(base: bigint, exp: bigint, mod: bigint): bigint {
  if (mod <= 0n) return 0n;
  let result = 1n;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) result = (result * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return result;
}

export function extGcdInt(a: number, b: number): { g: number; x: number; y: number } {
  let oldR = Math.trunc(a);
  let r = Math.trunc(b);
  let oldS = 1;
  let s = 0;
  let oldT = 0;
  let t = 1;
  let guard = 0;
  while (r !== 0 && guard++ < 200) {
    const q = Math.trunc(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
    [oldT, t] = [t, oldT - q * t];
  }
  return { g: oldR, x: oldS, y: oldT };
}

export function eulerPhiCapped(n: number): number | null {
  const num = Math.trunc(n);
  if (num < 1 || num > 1e9) return null;
  let result = num;
  let temp = num;
  let p = 2;
  let steps = 0;
  while (p * p <= temp && steps++ < 40000) {
    if (temp % p === 0) {
      while (temp % p === 0) temp /= p;
      result -= result / p;
    }
    p += p === 2 ? 1 : 2;
  }
  if (temp > 1) result -= result / temp;
  return result;
}

export function computeNumberTheory(
  mode: 'totient' | 'modpow' | 'primes',
  a: number,
  b: number,
  c?: number
): ExtendedCalcResult {
  if (mode === 'totient') {
    const n = Math.trunc(a);
    if (!Number.isFinite(n) || n < 1 || n > 1e9) {
      return stemError('Enter an integer n between 1 and 1,000,000,000.');
    }
    const phi = eulerPhiCapped(n);
    if (phi === null) return stemError('Integer exceeded prime-factorization bound.');
    const density = (phi / n) * 100;
    return {
      primaryValue: phi,
      primaryUnit: `coprime integers ≤ ${n}`,
      primaryLabel: `Euler's Totient φ(${n})`,
      secondaryOutputs: [
        { label: 'Coprime Density φ(n)/n', value: `${fmtNum(density, 3)}%` },
        { label: 'Non-Coprime Count', value: n - phi },
      ],
      steps: [`Counted positive integers k ≤ ${n} with gcd(k, ${n}) = 1 → φ(${n}) = ${phi}.`],
    };
  }

  if (mode === 'modpow') {
    const base = Math.trunc(a);
    const exp = Math.trunc(b);
    const mod = Math.trunc(c ?? 0);
    if (!Number.isFinite(base) || !Number.isFinite(exp) || !Number.isFinite(mod) || exp < 0 || mod < 2) {
      return stemError('Require integer base, exponent ≥ 0, and modulus ≥ 2.');
    }
    if (Math.abs(base) > 1e15 || exp > 1e15 || mod > 1e15) {
      return stemError('Arguments must stay within ±10¹⁵.');
    }
    const ans = modPowBigInt(BigInt(base), BigInt(exp), BigInt(mod));
    return {
      primaryValue: ans.toString(),
      primaryUnit: `(mod ${mod})`,
      primaryLabel: `${base}^${exp} mod ${mod}`,
      secondaryOutputs: [
        { label: 'Modulus m', value: mod },
        { label: 'Binary Bit-Length of Exponent', value: exp === 0 ? 1 : exp.toString(2).length },
      ],
      steps: [`Evaluated ${base}^${exp} mod ${mod} via binary square-and-multiply → ${ans.toString()}.`],
    };
  }

  // primes
  const n = Math.trunc(a);
  if (!Number.isFinite(n) || n < 2 || n > 1e9) {
    return stemError('Enter an integer n between 2 and 1,000,000,000.');
  }
  let rem = n;
  const factors: Array<{ p: number; e: number }> = [];
  let p = 2;
  let guard = 0;
  while (p * p <= rem && guard++ < 40000) {
    if (rem % p === 0) {
      let e = 0;
      while (rem % p === 0) {
        rem /= p;
        e++;
      }
      factors.push({ p, e });
    }
    p += p === 2 ? 1 : 2;
  }
  if (rem > 1) factors.push({ p: rem, e: 1 });
  const canon = factors.map((f) => (f.e > 1 ? `${f.p}^${f.e}` : `${f.p}`)).join(' × ');
  const tau = factors.reduce((acc, f) => acc * (f.e + 1), 1);
  return {
    primaryValue: canon,
    primaryUnit: `${factors.length} distinct prime(s)`,
    primaryLabel: `Canonical Factorization of ${n}`,
    secondaryOutputs: [
      { label: 'Total Positive Divisors τ(n)', value: tau },
      { label: 'Largest Prime Factor', value: factors[factors.length - 1]?.p ?? n },
    ],
    steps: [`${n} = ${canon} → τ(${n}) = ${tau} divisors.`],
  };
}
