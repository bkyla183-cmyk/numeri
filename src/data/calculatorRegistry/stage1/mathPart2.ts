import type { CalculatorSpec } from '../types';
import { clampInt, egcd, fmtNum, gcd, nCr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';
import { computeNumberTheory } from '../../../engine/kernels/stemKernels';

export const stage1MathPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'euler-totient-coprime-phi-calculator',
    title: "Euler's Totient Function φ(n) & Coprime Density Calculator",
    category: 'math',
    formulaDisplay: 'φ(n) = n · Π_{p | n} (1 − 1/p)',
    inputs: [{ id: 'n', label: 'Positive Integer n (1 to 10⁹)', type: 'number', defaultValue: 360, min: 1, max: 1e9, step: 1 }],
    compute: (n) => {
      const res = computeNumberTheory('totient', n.n, 0);
      if (res.isError) return { primary: 0, unit: '', label: '', error: res.errorMessage };
      return { primary: res.primaryValue!, unit: res.primaryUnit!, label: res.primaryLabel!, secondary: res.secondaryOutputs, steps: res.steps };
    },
  }),
  makeFormulaSpec({
    slug: 'modular-exponentiation-power-mod-calculator',
    title: 'Fast Modular Exponentiation (a^b mod m) Cryptography Calculator',
    category: 'math',
    formulaDisplay: 'R ≡ a^b (mod m)  via O(log b) Binary Square-and-Multiply',
    inputs: [
      { id: 'base', label: 'Base Integer (a)', type: 'number', defaultValue: 7, min: -1e9, max: 1e9, step: 1 },
      { id: 'exp', label: 'Exponent (b ≥ 0)', type: 'number', defaultValue: 256, min: 0, max: 1e12, step: 1 },
      { id: 'mod', label: 'Modulus (m ≥ 2)', type: 'number', defaultValue: 1000000007, min: 2, max: 1e12, step: 1 },
    ],
    compute: (n) => {
      const res = computeNumberTheory('modpow', n.base, n.exp, n.mod);
      if (res.isError) return { primary: 0, unit: '', label: '', error: res.errorMessage };
      return { primary: res.primaryValue!, unit: res.primaryUnit!, label: res.primaryLabel!, secondary: res.secondaryOutputs, steps: res.steps };
    },
  }),
  makeFormulaSpec({
    slug: 'prime-factorization-canonical-divisors-calculator',
    title: 'Canonical Prime Factorization & Total Divisor Count τ(n) Calculator',
    category: 'math',
    formulaDisplay: 'n = Π p_i^{e_i};  τ(n) = Π (e_i + 1)',
    inputs: [{ id: 'n', label: 'Integer n (2 to 10⁹)', type: 'number', defaultValue: 2520, min: 2, max: 1e9, step: 1 }],
    compute: (n) => {
      const res = computeNumberTheory('primes', n.n, 0);
      if (res.isError) return { primary: 0, unit: '', label: '', error: res.errorMessage };
      return { primary: res.primaryValue!, unit: res.primaryUnit!, label: res.primaryLabel!, secondary: res.secondaryOutputs, steps: res.steps };
    },
  }),
  makeFormulaSpec({
    slug: 'extended-euclidean-bezout-identity-calculator',
    title: "Extended Euclidean Algorithm & Bézout's Identity (ax + by = gcd) Calculator",
    category: 'math',
    formulaDisplay: 'a·x + b·y = gcd(a, b)',
    inputs: [
      { id: 'a', label: 'First Integer (a)', type: 'number', defaultValue: 240, min: -1e9, max: 1e9, step: 1 },
      { id: 'b', label: 'Second Integer (b)', type: 'number', defaultValue: 46, min: -1e9, max: 1e9, step: 1 },
    ],
    compute: (n) => {
      const ai = Math.trunc(n.a), bi = Math.trunc(n.b);
      if (ai === 0 && bi === 0) return { primary: 0, unit: '', label: '', error: 'Both integers cannot be zero.' };
      const [g, x, y] = egcd(ai, bi);
      return {
        primary: `x = ${x}, y = ${y}`,
        unit: `gcd = ${g}`,
        label: "Bézout Coefficients (x, y)",
        secondary: [
          { label: 'Greatest Common Divisor', value: g },
          { label: 'Verification a·x + b·y', value: ai * x + bi * y },
        ],
        steps: [`${ai}(${x}) + ${bi}(${y}) = ${g}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sum-of-divisors-sigma-aliquot-perfect-calculator',
    title: 'Sum of Divisors σ(n), Aliquot Sum & Abundant/Deficient/Perfect Checker',
    category: 'math',
    formulaDisplay: 'σ(n) = Σ_{d | n} d;  Aliquot s(n) = σ(n) − n',
    inputs: [{ id: 'n', label: 'Positive Integer n (1 to 10⁸)', type: 'number', defaultValue: 28, min: 1, max: 1e8, step: 1 }],
    compute: (n) => {
      const m = Math.trunc(n.n);
      if (m < 1 || m > 1e8) return { primary: 0, unit: '', label: '', error: 'Require integer n ∈ [1, 10⁸].' };
      let sigma = 0, count = 0;
      for (let d = 1; d * d <= m; d++) {
        if (m % d === 0) {
          sigma += d;
          count++;
          const other = m / d;
          if (other !== d) {
            sigma += other;
            count++;
          }
        }
      }
      const aliquot = sigma - m;
      const cls = aliquot === m ? 'Perfect Number (s(n) = n)' : aliquot > m ? 'Abundant Number (s(n) > n)' : 'Deficient Number (s(n) < n)';
      return {
        primary: sigma,
        unit: `sum of all ${count} divisors`,
        label: `Divisor Sum σ(${m})`,
        secondary: [
          { label: 'Proper Aliquot Sum s(n)', value: aliquot },
          { label: 'Number Classification', value: cls },
        ],
        steps: [`σ(${m}) = ${sigma}, s(${m}) = ${aliquot} (${cls}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'triangular-tetrahedral-figurate-numbers-calculator',
    title: 'Triangular, Square Pyramidal & Tetrahedral Figurate Numbers Calculator',
    category: 'math',
    formulaDisplay: 'T_n = n(n+1)/2;  Te_n = n(n+1)(n+2)/6;  P_n = n(n+1)(2n+1)/6',
    inputs: [{ id: 'n', label: 'Figurate Index n (1 to 10⁶)', type: 'number', defaultValue: 12, min: 1, max: 1e6, step: 1 }],
    compute: (n) => {
      const k = Math.trunc(n.n);
      if (k < 1 || k > 1e6) return { primary: 0, unit: '', label: '', error: 'Index n ∈ [1, 1,000,000] required.' };
      const tri = (k * (k + 1)) / 2;
      const tet = (k * (k + 1) * (k + 2)) / 6;
      const pyr = (k * (k + 1) * (2 * k + 1)) / 6;
      return {
        primary: tri,
        unit: `T_${k} triangular number`,
        label: `${k}-th Triangular Number`,
        secondary: [
          { label: `${k}-th Tetrahedral Number`, value: tet },
          { label: `${k}-th Square Pyramidal Sum (Σi²)`, value: pyr },
        ],
        steps: [`T_${k}=${tri}, Tetrahedral=${tet}, Pyramidal=${pyr}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sum-of-squares-cubes-faulhaber-calculator',
    title: 'Faulhaber Sum of Powers (Σi, Σi², Σi³) Calculator',
    category: 'math',
    formulaDisplay: 'Σi² = n(n+1)(2n+1)/6;  Σi³ = [n(n+1)/2]²',
    inputs: [{ id: 'n', label: 'Upper Bound Integer n (1 to 50,000)', type: 'number', defaultValue: 25, min: 1, max: 50000, step: 5 }],
    compute: (n) => {
      const k = Math.trunc(n.n);
      if (k < 1 || k > 50000) return { primary: 0, unit: '', label: '', error: 'Require integer n ∈ [1, 50,000].' };
      const s1 = (k * (k + 1)) / 2;
      const s2 = (k * (k + 1) * (2 * k + 1)) / 6;
      const s3 = s1 * s1;
      return {
        primary: s2,
        unit: `sum of squares 1²..${k}²`,
        label: `Sum of First ${k} Squares`,
        secondary: [
          { label: `Sum of First ${k} Cubes (Σi³)`, value: s3 },
          { label: `Sum of First ${k} Integers (Σi)`, value: s1 },
        ],
        steps: [`Σi=${s1}, Σi²=${s2}, Σi³=${s3}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'catalan-number-combinatorics-calculator',
    title: 'Catalan Number C_n (Balanced Parentheses & Binary Trees) Calculator',
    category: 'math',
    formulaDisplay: 'C_n = (1 / (n + 1)) · C(2n, n) = (2n)! / [(n+1)! n!]',
    inputs: [{ id: 'n', label: 'Catalan Index n (0 to 25)', type: 'number', defaultValue: 6, min: 0, max: 25, step: 1 }],
    compute: (n) => {
      const k = Math.trunc(n.n);
      if (k < 0 || k > 25) return { primary: 0, unit: '', label: '', error: 'Catalan index n must be ∈ [0, 25].' };
      const val = Math.round(nCr(2 * k, k) / (k + 1));
      return {
        primary: val,
        unit: `C_${k} Catalan paths`,
        label: `${k}-th Catalan Number`,
        secondary: [{ label: 'Central Binomial C(2n, n)', value: nCr(2 * k, k) }],
        steps: [`C(${2 * k}, ${k}) ÷ ${k + 1} = ${val}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'derangements-subfactorial-hat-check-calculator',
    title: 'Derangements !n (Subfactorial Fixed-Point-Free Permutations) Calculator',
    category: 'math',
    formulaDisplay: '!n = (n − 1)(!(n−1) + !(n−2));  P(derangement) ≈ 1/e ≈ 36.788%',
    inputs: [{ id: 'n', label: 'Distinct Elements n (1 to 18)', type: 'number', defaultValue: 6, min: 1, max: 18, step: 1 }],
    compute: (n) => {
      const k = Math.trunc(n.n);
      if (k < 1 || k > 18) return { primary: 0, unit: '', label: '', error: 'Require integer n ∈ [1, 18].' };
      let d0 = 1, d1 = 0;
      let fact = 1;
      for (let i = 1; i <= k; i++) fact *= i;
      let der = k === 1 ? 0 : 1;
      for (let i = 2; i <= k; i++) {
        der = (i - 1) * (d1 + d0);
        d0 = d1;
        d1 = der;
      }
      return {
        primary: der,
        unit: `!${k} derangements`,
        label: `Subfactorial !${k}`,
        secondary: [
          { label: `Total Permutations (${k}!)`, value: fact },
          { label: 'Probability No Element Fixed (!n / n!)', value: `${fmtNum((der / fact) * 100, 4)}%` },
        ],
        steps: [`!${k} = ${der} out of ${fact} (${fmtNum((der / fact) * 100, 3)}%).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'stirling-second-kind-set-partitions-calculator',
    title: 'Stirling Numbers of the Second Kind S(n, k) Set Partitions Calculator',
    category: 'math',
    formulaDisplay: 'S(n, k) = k·S(n−1, k) + S(n−1, k−1)  (k Non-Empty Subsets)',
    inputs: [
      { id: 'n', label: 'Elements in Set (n, 1–18)', type: 'number', defaultValue: 7, min: 1, max: 18, step: 1 },
      { id: 'k', label: 'Non-Empty Subsets (k ≤ n)', type: 'number', defaultValue: 3, min: 1, max: 18, step: 1 },
    ],
    compute: (n) => {
      const ni = Math.trunc(n.n), ki = Math.trunc(n.k);
      if (ni < 1 || ni > 18 || ki < 1 || ki > ni) return { primary: 0, unit: '', label: '', error: 'Require 1 ≤ k ≤ n ≤ 18.' };
      const dp: number[] = Array(ki + 1).fill(0);
      dp[0] = 1;
      for (let i = 1; i <= ni; i++) {
        for (let j = Math.min(i, ki); j >= 1; j--) {
          dp[j] = j * dp[j] + dp[j - 1];
        }
        dp[0] = 0;
      }
      return {
        primary: dp[ki],
        unit: `S(${ni}, ${ki}) partitions`,
        label: 'Stirling Number S(n, k)',
        secondary: [{ label: 'Onto Surjective Functions k!·S(n, k)', value: dp[ki] * Array.from({ length: ki }, (_, i) => i + 1).reduce((a, b) => a * b, 1) }],
        steps: [`S(${ni}, ${ki}) = ${dp[ki]} ways to partition ${ni} items into ${ki} unlabeled non-empty blocks.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'continued-fraction-rational-convergent-calculator',
    title: 'Simple Continued Fraction Expansion [a₀; a₁, a₂, ...] Calculator',
    category: 'math',
    formulaDisplay: 'p / q = a₀ + 1 / (a₁ + 1 / (a₂ + ...))',
    inputs: [
      { id: 'num', label: 'Numerator Integer (p)', type: 'number', defaultValue: 355, min: -1e9, max: 1e9, step: 1 },
      { id: 'den', label: 'Denominator Integer (q ≠ 0)', type: 'number', defaultValue: 113, min: -1e9, max: 1e9, step: 1 },
    ],
    compute: (n) => {
      let a = Math.trunc(n.num), b = Math.trunc(n.den);
      if (b === 0) return { primary: 0, unit: '', label: '', error: 'Denominator q cannot be zero.' };
      if (b < 0) { a = -a; b = -b; }
      const terms: number[] = [];
      let guard = 0;
      while (b !== 0 && guard < 64) {
        const q = Math.floor(a / b);
        terms.push(q);
        const r = a - q * b;
        a = b;
        b = r;
        guard++;
      }
      const repr = terms.length > 1 ? `[${terms[0]}; ${terms.slice(1).join(', ')}]` : `[${terms[0]}]`;
      return {
        primary: repr,
        unit: `${terms.length} partial quotients`,
        label: 'Exact Continued Fraction Expansion',
        secondary: [{ label: 'Decimal Value', value: fmtNum(n.num / n.den, 8) }],
        steps: [`${Math.trunc(n.num)}/${Math.trunc(n.den)} = ${repr}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'linear-diophantine-equation-ax-by-c-calculator',
    title: 'Linear Diophantine Integer Solver (ax + by = c) Calculator',
    category: 'math',
    formulaDisplay: 'Solvable ⇔ gcd(a, b) | c;  Particular (x₀, y₀) = (x_g·c/g, y_g·c/g)',
    inputs: [
      { id: 'a', label: 'Coefficient a', type: 'number', defaultValue: 15, min: -1e7, max: 1e7, step: 1 },
      { id: 'b', label: 'Coefficient b', type: 'number', defaultValue: 21, min: -1e7, max: 1e7, step: 1 },
      { id: 'c', label: 'Target Constant c', type: 'number', defaultValue: 39, min: -1e8, max: 1e8, step: 1 },
    ],
    compute: (n) => {
      const a = Math.trunc(n.a), b = Math.trunc(n.b), c = Math.trunc(n.c);
      if (a === 0 && b === 0) return { primary: 0, unit: '', label: '', error: 'Coefficients a and b cannot both be zero.' };
      const [g, xg, yg] = egcd(a, b);
      if (c % g !== 0) return { primary: 0, unit: '', label: '', error: `No integer solutions exist because gcd(${a}, ${b}) = ${g} does not divide ${c}.` };
      const k = c / g;
      const x0 = xg * k, y0 = yg * k;
      return {
        primary: `x₀ = ${x0}, y₀ = ${y0}`,
        unit: 'particular integer solution',
        label: `Solution to ${a}x + ${b}y = ${c}`,
        secondary: [{ label: 'General Parameterized Family (t ∈ ℤ)', value: `x = ${x0} + (${b / g})t, y = ${y0} − (${a / g})t` }],
        steps: [`gcd=${g} divides ${c} → particular (${x0}, ${y0}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'decimal-to-reduced-fraction-simplifier',
    title: 'Terminating Decimal to Exact Reduced Fraction (p/q) Converter',
    category: 'math',
    formulaDisplay: 'Scale decimal by 10^d and divide by gcd(num, 10^d)',
    inputs: [{ id: 'dec', label: 'Decimal Number', type: 'number', defaultValue: 0.6875, min: -1e6, max: 1e6, step: 0.05 }],
    compute: (n) => {
      const s = String(n.dec);
      if (s.includes('e') || s.includes('E')) return { primary: 0, unit: '', label: '', error: 'Enter a standard non-exponential decimal between −1,000,000 and 1,000,000.' };
      const dot = s.indexOf('.');
      const decimals = dot === -1 ? 0 : Math.min(8, s.length - dot - 1);
      const scale = Math.pow(10, decimals);
      const numRaw = Math.round(n.dec * scale);
      const g = gcd(numRaw, scale) || 1;
      const p = numRaw / g, q = scale / g;
      return {
        primary: `${p} / ${q}`,
        unit: 'irreducible fraction',
        label: 'Lowest-Terms Rational Fraction',
        secondary: [{ label: 'Reduction Divisor (gcd)', value: g }],
        steps: [`${numRaw}/${scale} ÷ ${g} = ${p}/${q}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'parabola-vertex-focus-directrix-calculator',
    title: 'Parabola Vertex, Focus Point & Directrix Line (y = ax² + bx + c)',
    category: 'math',
    formulaDisplay: 'h = −b/(2a);  k = f(h);  Focus = (h, k + 1/(4a));  Directrix y = k − 1/(4a)',
    inputs: [
      { id: 'a', label: 'Quadratic Coeff a (≠ 0)', type: 'number', defaultValue: 0.25, min: -1e4, max: 1e4, step: 0.25 },
      { id: 'b', label: 'Linear Coeff b', type: 'number', defaultValue: -1, min: -1e5, max: 1e5, step: 1 },
      { id: 'c', label: 'Constant c', type: 'number', defaultValue: 3, min: -1e5, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      if (Math.abs(n.a) < 1e-12) return { primary: 0, unit: '', label: '', error: 'Coefficient a must be non-zero for a parabola.' };
      const h = -n.b / (2 * n.a);
      const k = n.a * h * h + n.b * h + n.c;
      const p = 1 / (4 * n.a);
      return {
        primary: `(${fmtNum(h, 4)}, ${fmtNum(k, 4)})`,
        unit: 'vertex (h, k)',
        label: 'Parabola Vertex Coordinates',
        secondary: [
          { label: 'Focal Point', value: `(${fmtNum(h, 4)}, ${fmtNum(k + p, 4)})` },
          { label: 'Directrix Horizontal Line', value: `y = ${fmtNum(k - p, 4)}` },
          { label: 'Latus Rectum Width |1/a|', value: fmtNum(Math.abs(1 / n.a), 4) },
        ],
        steps: [`Vertex (${fmtNum(h, 3)}, ${fmtNum(k, 3)}), focal offset p = ${fmtNum(p, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'conic-section-eccentricity-ellipse-hyperbola-calculator',
    title: 'Conic Section Eccentricity & Focal Distance (a, b) Calculator',
    category: 'math',
    formulaDisplay: 'Ellipse: e = √(1 − b²/a²);  Hyperbola: e = √(1 + b²/a²)',
    inputs: [
      { id: 'conic', label: 'Conic Curve Type', type: 'select', defaultValue: 'ellipse', options: [{ value: 'ellipse', label: 'Ellipse (x²/a² + y²/b² = 1)' }, { value: 'hyperbola', label: 'Hyperbola (x²/a² − y²/b² = 1)' }] },
      { id: 'a', label: 'Semi-Major / Transverse Axis (a)', type: 'number', defaultValue: 10, min: 0.01, max: 1e6, step: 1 },
      { id: 'b', label: 'Semi-Minor / Conjugate Axis (b)', type: 'number', defaultValue: 6, min: 0.01, max: 1e6, step: 1 },
    ],
    compute: (n, raw) => {
      if (n.a <= 0 || n.b <= 0) return { primary: 0, unit: '', label: '', error: 'Semi-axes a and b must be > 0.' };
      const isHyp = raw.conic === 'hyperbola';
      if (!isHyp && n.b > n.a) return { primary: 0, unit: '', label: '', error: 'For horizontal ellipse semi-major convention, set a ≥ b.' };
      const c = isHyp ? Math.hypot(n.a, n.b) : Math.sqrt(Math.max(0, n.a * n.a - n.b * n.b));
      const e = c / n.a;
      return {
        primary: fmtNum(e, 5),
        unit: 'eccentricity (e)',
        label: isHyp ? 'Hyperbolic Eccentricity (>1)' : 'Elliptical Eccentricity (<1)',
        secondary: [{ label: 'Linear Focal Distance (±c)', value: `c = ${fmtNum(c, 4)}` }],
        steps: [`c = ${fmtNum(c, 4)} → e = c/a = ${fmtNum(e, 5)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'rotation-2d-matrix-point-transform-calculator',
    title: '2D Coordinate Rotation Matrix Counter-Clockwise Transform Calculator',
    category: 'math',
    formulaDisplay: "x' = x cos θ − y sin θ;  y' = x sin θ + y cos θ",
    inputs: [
      { id: 'x', label: 'Original x', type: 'number', defaultValue: 5, min: -1e6, max: 1e6, step: 1 },
      { id: 'y', label: 'Original y', type: 'number', defaultValue: 0, min: -1e6, max: 1e6, step: 1 },
      { id: 'angleDeg', label: 'Counter-Clockwise Angle θ', type: 'number', unit: '°', defaultValue: 45, min: -3600, max: 3600, step: 15 },
    ],
    compute: (n) => {
      const th = (n.angleDeg * Math.PI) / 180;
      const xp = n.x * Math.cos(th) - n.y * Math.sin(th);
      const yp = n.x * Math.sin(th) + n.y * Math.cos(th);
      return {
        primary: `(${fmtNum(xp, 4)}, ${fmtNum(yp, 4)})`,
        unit: "rotated (x', y')",
        label: 'Rotated 2D Coordinates',
        secondary: [{ label: 'Preserved Euclidean Radius', value: fmtNum(Math.hypot(xp, yp), 4) }],
        steps: [`Rotated (${n.x}, ${n.y}) by ${n.angleDeg}° → (${fmtNum(xp, 4)}, ${fmtNum(yp, 4)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'gram-schmidt-2d-orthogonalization-calculator',
    title: 'Gram-Schmidt Orthogonalization of Two Vectors Calculator',
    category: 'math',
    formulaDisplay: 'u₁ = v₁;  u₂ = v₂ − [(v₂·u₁)/(u₁·u₁)] u₁',
    inputs: [
      { id: 'v1x', label: 'v₁ x', type: 'number', defaultValue: 3, min: -1e5, max: 1e5, step: 1 },
      { id: 'v1y', label: 'v₁ y', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'v2x', label: 'v₂ x', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'v2y', label: 'v₂ y', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      const uu = n.v1x * n.v1x + n.v1y * n.v1y;
      if (uu < 1e-12) return { primary: 0, unit: '', label: '', error: 'Base vector v₁ must be non-zero.' };
      const dot = n.v2x * n.v1x + n.v2y * n.v1y;
      const k = dot / uu;
      const u2x = n.v2x - k * n.v1x;
      const u2y = n.v2y - k * n.v1y;
      return {
        primary: `(${fmtNum(u2x, 4)}, ${fmtNum(u2y, 4)})`,
        unit: 'orthogonal residual u₂',
        label: 'Gram-Schmidt Orthogonal Vector u₂',
        secondary: [{ label: 'Orthogonality Check (u₁ · u₂)', value: fmtNum(n.v1x * u2x + n.v1y * u2y, 6) }],
        steps: [`proj coeff=${fmtNum(k, 4)} → u₂=(${fmtNum(u2x, 4)}, ${fmtNum(u2y, 4)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'taylor-polynomial-maclaurin-exp-sine-error-calculator',
    title: 'Maclaurin / Taylor Series Truncation & Remainder Error Calculator',
    category: 'math',
    formulaDisplay: 'e^x ≈ Σ_{k=0}^N (x^k / k!)  vs Exact exp(x)',
    inputs: [
      { id: 'x', label: 'Evaluation Point x (∈ [−5, 5])', type: 'number', defaultValue: 1.5, min: -5, max: 5, step: 0.5 },
      { id: 'termsN', label: 'Highest Degree Term N (0 to 15)', type: 'number', defaultValue: 4, min: 0, max: 15, step: 1 },
    ],
    compute: (n) => {
      const N = Math.trunc(n.termsN);
      if (N < 0 || N > 15 || Math.abs(n.x) > 10) return { primary: 0, unit: '', label: '', error: 'Require degree N ∈ [0, 15] and |x| ≤ 10.' };
      let sum = 1, term = 1;
      for (let k = 1; k <= N; k++) {
        term *= n.x / k;
        sum += term;
      }
      const exact = Math.exp(n.x);
      return {
        primary: fmtNum(sum, 6),
        unit: `degree-${N} Maclaurin e^${n.x}`,
        label: `Maclaurin Polynomial T_${N}(${n.x})`,
        secondary: [
          { label: 'Exact exp(x)', value: fmtNum(exact, 6) },
          { label: 'Truncation Error |Exact − T_N|', value: Math.abs(exact - sum).toExponential(3) },
        ],
        steps: [`T_${N}(${n.x}) = ${fmtNum(sum, 6)} vs exact ${fmtNum(exact, 6)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'gray-code-binary-reflection-calculator',
    title: 'Binary Reflected Gray Code & Population Weight Converter',
    category: 'math',
    formulaDisplay: 'Gray(n) = n ⊕ (n >> 1)',
    inputs: [{ id: 'n', label: 'Non-Negative Integer (0 to 65,535)', type: 'number', defaultValue: 13, min: 0, max: 65535, step: 1 }],
    compute: (n) => {
      const m = Math.trunc(n.n);
      if (m < 0 || m > 2147483647) return { primary: 0, unit: '', label: '', error: 'Integer must be between 0 and 2,147,483,647.' };
      const gray = m ^ (m >>> 1);
      const binStr = m.toString(2);
      const grayStr = gray.toString(2).padStart(binStr.length, '0');
      return {
        primary: grayStr,
        unit: `binary Gray (decimal ${gray})`,
        label: `Gray Code for ${m}`,
        secondary: [
          { label: 'Standard Binary', value: binStr },
          { label: 'Active Set Bits (Hamming Weight)', value: binStr.split('1').length - 1 },
        ],
        steps: [`${binStr} ⊕ ${binStr.slice(0, -1) || '0'} = ${grayStr} (${gray}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'hamming-distance-bitwise-xor-calculator',
    title: 'Bitwise Hamming Distance Between Two Integers Calculator',
    category: 'math',
    formulaDisplay: 'd_H(a, b) = popcount(a ⊕ b)',
    inputs: [
      { id: 'a', label: 'First Unsigned Integer (0–4,294,967,295)', type: 'number', defaultValue: 217, min: 0, max: 4294967295, step: 1 },
      { id: 'b', label: 'Second Unsigned Integer (0–4,294,967,295)', type: 'number', defaultValue: 173, min: 0, max: 4294967295, step: 1 },
    ],
    compute: (n) => {
      if (n.a < 0 || n.b < 0 || n.a > 4294967295 || n.b > 4294967295) return { primary: 0, unit: '', label: '', error: 'Enter 32-bit unsigned integers ≥ 0.' };
      const a = Math.trunc(n.a) >>> 0;
      const b = Math.trunc(n.b) >>> 0;
      let xor = (a ^ b) >>> 0;
      let dist = 0;
      while (xor !== 0) {
        dist += xor & 1;
        xor >>>= 1;
      }
      return {
        primary: dist,
        unit: 'differing bit positions',
        label: '32-Bit Hamming Distance',
        secondary: [
          { label: 'Binary A', value: a.toString(2) },
          { label: 'Binary B', value: b.toString(2) },
        ],
        steps: [`${a} ⊕ ${b} has ${dist} differing bits.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'luhn-mod10-checksum-digit-validator-calculator',
    title: 'Luhn Mod-10 Check Digit Generator & Validator Calculator',
    category: 'math',
    formulaDisplay: 'Double alternate digits from right (−9 if > 9); Sum ≡ 0 (mod 10)',
    inputs: [{ id: 'digits', label: 'Numeric Identifier Payload (No Spaces)', type: 'text', defaultValue: '7992739871' }],
    compute: (_n, raw) => {
      const clean = String(raw.digits ?? '').replace(/\s+/g, '');
      if (!/^\d{2,30}$/.test(clean)) return { primary: 0, unit: '', label: '', error: 'Enter 2 to 30 numeric digits (0–9).' };
      const sumWithMode = (s: string) => {
        let sum = 0;
        let alt = false;
        for (let i = s.length - 1; i >= 0; i--) {
          let d = Number(s[i]);
          if (alt) { d *= 2; if (d > 9) d -= 9; }
          sum += d;
          alt = !alt;
        }
        return sum;
      };
      const isValidFull = sumWithMode(clean) % 10 === 0;
      const payloadSum = sumWithMode(clean + '0');
      const nextCheck = (10 - (payloadSum % 10)) % 10;
      return {
        primary: nextCheck,
        unit: 'check digit (when payload + check)',
        label: 'Luhn Mod-10 Generated Check Digit',
        secondary: [
          { label: 'Complete Luhn-Valid Number', value: `${clean}${nextCheck}` },
          { label: 'Input String Already Mod-10 Valid?', value: isValidFull ? 'Yes (Sum ≡ 0 mod 10)' : 'No (Needs Check Digit Appended)' },
        ],
        steps: [`Payload ${clean} → check digit = ${nextCheck} (forming ${clean}${nextCheck}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'scientific-engineering-metric-prefix-formatter',
    title: 'Engineering Notation (10^3k Exponent) & SI Metric Prefix Converter',
    category: 'math',
    formulaDisplay: 'x = m × 10^(3k)  where 1 ≤ |m| < 1,000',
    inputs: [{ id: 'val', label: 'Decimal or Scientific Value', type: 'number', defaultValue: 0.0000475, min: -1e15, max: 1e15, step: 0.0001 }],
    compute: (n) => {
      if (n.val === 0) return { primary: '0.000 × 10⁰', unit: 'base unit', label: 'Engineering Notation', secondary: [{ label: 'SI Prefix', value: 'None (Zero)' }], steps: ['0 = 0 × 10⁰.'] };
      const exp3 = Math.floor(Math.log10(Math.abs(n.val)) / 3) * 3;
      const mant = n.val / Math.pow(10, exp3);
      const prefixes: Record<number, string> = { '-15': 'femto (f)', '-12': 'pico (p)', '-9': 'nano (n)', '-6': 'micro (µ)', '-3': 'milli (m)', 0: '(base unit)', 3: 'kilo (k)', 6: 'mega (M)', 9: 'giga (G)', 12: 'tera (T)', 15: 'peta (P)' };
      const pref = prefixes[exp3] || `10^${exp3}`;
      return {
        primary: `${fmtNum(mant, 4)} × 10^${exp3}`,
        unit: pref,
        label: 'Standard Engineering Notation',
        secondary: [{ label: 'Matched SI Metric Prefix', value: pref }],
        steps: [`${n.val} = ${fmtNum(mant, 4)} × 10^${exp3} (${pref}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'modular-linear-congruence-solver-calculator',
    title: 'Linear Congruence Solver (ax ≡ b mod m) Calculator',
    category: 'math',
    formulaDisplay: 'ax ≡ b (mod m) solvable ⇔ gcd(a, m) | b; yields g incongruent solutions mod m',
    inputs: [
      { id: 'a', label: 'Coefficient a', type: 'number', defaultValue: 14, min: -1e8, max: 1e8, step: 1 },
      { id: 'b', label: 'Remainder Target b', type: 'number', defaultValue: 30, min: -1e8, max: 1e8, step: 1 },
      { id: 'm', label: 'Modulus m (≥ 2)', type: 'number', defaultValue: 100, min: 2, max: 1e8, step: 1 },
    ],
    compute: (n) => {
      const a = Math.trunc(n.a), b = Math.trunc(n.b), m = Math.trunc(n.m);
      if (m < 2) return { primary: 0, unit: '', label: '', error: 'Modulus m must be ≥ 2.' };
      const [g, xg] = egcd(a, m);
      if (b % g !== 0) return { primary: 0, unit: '', label: '', error: `No solution: gcd(${a}, ${m}) = ${g} does not divide ${b}.` };
      const step = m / g;
      const x0 = (((xg * (b / g)) % step) + step) % step;
      return {
        primary: `x ≡ ${x0} (mod ${step})`,
        unit: `${g} solutions mod ${m}`,
        label: 'Smallest Non-Negative Solution',
        secondary: [
          { label: 'Number of Distinct Roots mod m', value: g },
          { label: 'gcd(a, m)', value: g },
        ],
        steps: [`gcd(${a}, ${m})=${g} | ${b} → smallest root x₀=${x0} with period ${step}.`],
      };
    },
  })
];
