import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

function modPowSafe(base: number, exp: number, mod: number): number {
  if (mod <= 1) return 0;
  let b = ((base % mod) + mod) % mod;
  let e = Math.max(0, Math.floor(exp));
  let res = 1;
  let guard = 0;
  while (e > 0 && guard++ < 64) {
    if (e % 2 === 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e = Math.floor(e / 2);
  }
  return res;
}

function gcdSafe(a: number, b: number): number {
  let x = Math.abs(Math.floor(a));
  let y = Math.abs(Math.floor(b));
  let guard = 0;
  while (y > 0 && guard++ < 100) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function modInvSafe(a: number, m: number): number | null {
  if (m <= 1) return null;
  const mod = Math.floor(m);
  let r0 = mod;
  let r1 = ((Math.floor(a) % mod) + mod) % mod;
  let t0 = 0;
  let t1 = 1;
  let guard = 0;
  while (r1 !== 0 && guard++ < 200) {
    const q = Math.floor(r0 / r1);
    const nextR = r0 - q * r1;
    r0 = r1;
    r1 = nextR;
    const nextT = t0 - q * t1;
    t0 = t1;
    t1 = nextT;
  }
  if (r0 !== 1) return null;
  return ((t0 % mod) + mod) % mod;
}

export const stage2MathPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'tonelli-shanks-modular-square-root-calculator',
    title: 'Modular Square Root x² ≡ a (mod p) Solver',
    category: 'math',
    formulaDisplay: 'Find x ∈ [0, p−1] such that x² ≡ a (mod p) for Small Prime Modulus p',
    inputs: [
      { id: 'a', label: 'Target Residue a', type: 'number', defaultValue: 10, min: 0, max: 50000, step: 1 },
      { id: 'p', label: 'Odd Prime Modulus p (≤ 10,000)', type: 'number', defaultValue: 13, min: 3, max: 10000, step: 2 },
    ],
    compute: (inp) => {
      const p = Math.min(10000, Math.max(3, Math.floor(inp.p)));
      const target = ((Math.floor(inp.a) % p) + p) % p;
      const roots: number[] = [];
      for (let x = 0; x < p; x++) {
        if ((x * x) % p === target) {
          roots.push(x);
          if (roots.length >= 4) break;
        }
      }
      return {
        primary: roots.length > 0 ? roots.join(', ') : 'No Root',
        unit: `Roots mod ${p}`,
        label: roots.length > 0 ? `${roots[0]}² ≡ ${target} (mod ${p})` : `${target} is a Non-Residue Modulo ${p}`,
        secondary: [{ label: 'Reduced Target (a mod p)', value: String(target) }],
        steps: [roots.length > 0 ? `Verified x ∈ {${roots.join(', ')}} satisfies x² ≡ ${target} (mod ${p}).` : `No x² ≡ ${target} (mod ${p}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'collatz-3n-plus-1-stopping-time-calculator',
    title: 'Collatz Conjecture (3n + 1) Trajectory Stopping Time & Peak Altitude Calculator',
    category: 'math',
    formulaDisplay: 'T(n) = n/2 (if even), 3n + 1 (if odd) until reaching 1',
    inputs: [
      { id: 'startN', label: 'Positive Starting Integer n', type: 'number', defaultValue: 27, min: 1, max: 1e9, step: 1 },
    ],
    compute: (inp) => {
      let n = Math.max(1, Math.min(1e9, Math.floor(inp.startN)));
      const init = n;
      let steps = 0, peak = n, odds = 0;
      while (n !== 1 && steps < 1000) {
        if (n % 2 === 0) n = n / 2;
        else { n = 3 * n + 1; odds++; }
        if (n > peak) peak = n;
        steps++;
      }
      return {
        primary: fmtStr(steps, 0),
        unit: 'Total Stopping Steps to Reach 1',
        label: `Peak Trajectory Altitude: ${fmtStr(peak, 0)} (${odds} odd 3n+1 steps)`,
        secondary: [{ label: 'Expansion Ratio (Peak / Start)', value: `${fmtNum(peak / init, 2)}x` }],
        steps: [`Starting at ${init}, reached ${n} in ${steps} steps with max ${fmtStr(peak, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'base36-base62-alphanumeric-radix-encoding-length-calculator',
    title: 'Base-36 & Base-62 Alphanumeric Short-URL ID Radix Encoder Calculator',
    category: 'math',
    formulaDisplay: 'Convert Decimal Integer N into Compact Base-36 (0–9, A–Z) & Base-62 Tokens',
    inputs: [
      { id: 'num', label: 'Non-Negative Integer ID (0 to 9007199254740991)', type: 'number', defaultValue: 9876543210, min: 0, max: 9007199254740991, step: 1000 },
    ],
    compute: (inp) => {
      const n = Math.max(0, Math.min(9007199254740991, Math.floor(inp.num)));
      const b36 = n.toString(36).toUpperCase();
      const alpha62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
      let rem = n, b62 = n === 0 ? '0' : '';
      while (rem > 0) {
        b62 = alpha62[rem % 62] + b62;
        rem = Math.floor(rem / 62);
      }
      return {
        primary: b62,
        unit: `Base-62 Short Code (${b62.length} chars)`,
        label: `Base-36 Code: ${b36} (${b36.length} chars) | Hex: 0x${n.toString(16).toUpperCase()}`,
        secondary: [{ label: 'Bit Width Required ⌈log₂(N+1)⌉', value: `${n > 0 ? Math.ceil(Math.log2(n + 1)) : 1} bits` }],
        steps: [`${n}₁₀ = "${b62}"₆₂ = "${b36}"₃₆.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'stern-brocot-continued-fraction-steps-calculator',
    title: 'Stern-Brocot Tree Left/Right Path Sequence for Fraction p/q Calculator',
    category: 'math',
    formulaDisplay: 'Encode positive rational p/q as binary L/R moves from root 1/1 in the Stern-Brocot Tree',
    inputs: [
      { id: 'p', label: 'Positive Numerator p', type: 'number', defaultValue: 5, min: 1, max: 10000, step: 1 },
      { id: 'q', label: 'Positive Denominator q', type: 'number', defaultValue: 7, min: 1, max: 10000, step: 1 },
    ],
    compute: (inp) => {
      const p0 = Math.max(1, Math.min(10000, Math.floor(inp.p)));
      const q0 = Math.max(1, Math.min(10000, Math.floor(inp.q)));
      const g = gcdSafe(p0, q0);
      let p = p0 / g, q = q0 / g;
      const path: string[] = [];
      let guard = 0;
      while (p !== q && guard++ < 40) {
        if (p < q) { path.push('L'); q -= p; }
        else { path.push('R'); p -= q; }
      }
      return {
        primary: path.join('') || 'ROOT (1/1)',
        unit: `Stern-Brocot Path (${path.length} turns)`,
        label: `Reduced Fraction ${p0 / g}/${q0 / g} located at depth ${path.length}`,
        secondary: [{ label: 'Decimal Value', value: fmtNum(p0 / q0, 6) }],
        steps: [`Euclidean subtractions on ${p0 / g}/${q0 / g} trace "${path.join('') || 'Root'}".`],
      };
    },
  })
];
