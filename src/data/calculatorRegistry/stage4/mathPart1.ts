import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

const isPrimeSmall = (n: number): boolean => {
  const x = Math.floor(n);
  if (x < 2) return false;
  if (x === 2 || x === 3) return true;
  if (x % 2 === 0 || x % 3 === 0) return false;
  const lim = Math.min(100000, Math.floor(Math.sqrt(x)));
  for (let i = 5; i <= lim; i += 6) {
    if (x % i === 0 || x % (i + 2) === 0) return false;
  }
  return true;
};

const gcdInt = (a: number, b: number): number => {
  let x = Math.abs(Math.floor(a));
  let y = Math.abs(Math.floor(b));
  let steps = 0;
  while (y > 0 && steps < 64) {
    const t = x % y;
    x = y;
    y = t;
    steps++;
  }
  return x || 1;
};

const modPow = (base: number, exp: number, mod: number): number => {
  if (mod <= 1) return 0;
  let b = ((Math.floor(base) % mod) + mod) % mod;
  let e = Math.max(0, Math.floor(exp));
  let res = 1;
  let steps = 0;
  while (e > 0 && steps < 60) {
    if (e % 2 === 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e = Math.floor(e / 2);
    steps++;
  }
  return res;
};

const combSmall = (n: number, k: number): number => {
  const nn = Math.min(60, Math.max(0, Math.floor(n)));
  const kk = Math.min(nn, Math.max(0, Math.floor(k)));
  if (kk === 0 || kk === nn) return 1;
  const r = Math.min(kk, nn - kk);
  let res = 1;
  for (let i = 1; i <= r; i++) {
    res = (res * (nn - r + i)) / i;
  }
  return res;
};

export const stage4MathPart1Specs: CalculatorSpec[] = [];
