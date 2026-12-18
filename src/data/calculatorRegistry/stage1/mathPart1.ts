import type { CalculatorSpec } from '../types';
import { clampInt, fmtNum, gammaLn, nCr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1MathPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'linear-system-3x3-cramers-rule-calculator',
    title: "3×3 Linear System Solver (Cramer's Rule & Determinant) Calculator",
    category: 'math',
    formulaDisplay: 'x = D_x / D,  y = D_y / D,  z = D_z / D  (for Ax = b)',
    inputs: [
      { id: 'a1', label: 'Row 1: a₁₁x', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'b1', label: 'Row 1: a₁₂y', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'c1', label: 'Row 1: a₁₃z', type: 'number', defaultValue: -1, min: -1e5, max: 1e5, step: 1 },
      { id: 'd1', label: 'Row 1 RHS d₁', type: 'number', defaultValue: 8, min: -1e6, max: 1e6, step: 1 },
      { id: 'a2', label: 'Row 2: a₂₁x', type: 'number', defaultValue: -3, min: -1e5, max: 1e5, step: 1 },
      { id: 'b2', label: 'Row 2: a₂₂y', type: 'number', defaultValue: -1, min: -1e5, max: 1e5, step: 1 },
      { id: 'c2', label: 'Row 2: a₂₃z', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'd2', label: 'Row 2 RHS d₂', type: 'number', defaultValue: -11, min: -1e6, max: 1e6, step: 1 },
      { id: 'a3', label: 'Row 3: a₃₁x', type: 'number', defaultValue: -2, min: -1e5, max: 1e5, step: 1 },
      { id: 'b3', label: 'Row 3: a₃₂y', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'c3', label: 'Row 3: a₃₃z', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'd3', label: 'Row 3 RHS d₃', type: 'number', defaultValue: -3, min: -1e6, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      const det3 = (
        r11: number, r12: number, r13: number,
        r21: number, r22: number, r23: number,
        r31: number, r32: number, r33: number
      ) =>
        r11 * (r22 * r33 - r23 * r32) -
        r12 * (r21 * r33 - r23 * r31) +
        r13 * (r21 * r32 - r22 * r31);
      const D = det3(n.a1, n.b1, n.c1, n.a2, n.b2, n.c2, n.a3, n.b3, n.c3);
      if (Math.abs(D) < 1e-12) return { primary: 0, unit: '', label: '', error: 'Coefficient matrix is singular (det = 0); no unique solution.' };
      const x = det3(n.d1, n.b1, n.c1, n.d2, n.b2, n.c2, n.d3, n.b3, n.c3) / D;
      const y = det3(n.a1, n.d1, n.c1, n.a2, n.d2, n.c2, n.a3, n.d3, n.c3) / D;
      const z = det3(n.a1, n.b1, n.d1, n.a2, n.b2, n.d2, n.a3, n.b3, n.d3) / D;
      return {
        primary: `(${fmtNum(x, 4)}, ${fmtNum(y, 4)}, ${fmtNum(z, 4)})`,
        unit: '(x, y, z)',
        label: 'Unique 3×3 System Solution',
        secondary: [{ label: 'System Determinant (det A)', value: fmtNum(D, 4) }],
        steps: [`det(A)=${fmtNum(D, 4)} → x=${fmtNum(x, 4)}, y=${fmtNum(y, 4)}, z=${fmtNum(z, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'matrix-2x2-inverse-eigenvalues-trace-calculator',
    title: '2×2 Matrix Inverse, Trace, Condition & Spectral Radius Calculator',
    category: 'math',
    formulaDisplay: 'A⁻¹ = (1/det) [[d, −b], [−c, a]];  det = ad − bc',
    inputs: [
      { id: 'a', label: 'Entry a₁₁', type: 'number', defaultValue: 4, min: -1e5, max: 1e5, step: 1 },
      { id: 'b', label: 'Entry a₁₂', type: 'number', defaultValue: 7, min: -1e5, max: 1e5, step: 1 },
      { id: 'c', label: 'Entry a₂₁', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'd', label: 'Entry a₂₂', type: 'number', defaultValue: 6, min: -1e5, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      const det = n.a * n.d - n.b * n.c;
      if (Math.abs(det) < 1e-12) return { primary: 0, unit: '', label: '', error: 'Matrix is singular (det = 0); inverse does not exist.' };
      const i11 = n.d / det, i12 = -n.b / det, i21 = -n.c / det, i22 = n.a / det;
      return {
        primary: `[[${fmtNum(i11, 3)}, ${fmtNum(i12, 3)}], [${fmtNum(i21, 3)}, ${fmtNum(i22, 3)}]]`,
        unit: 'A⁻¹ inverse matrix',
        label: '2×2 Inverse Matrix',
        secondary: [
          { label: 'Determinant / Trace', value: `det = ${fmtNum(det, 3)}, tr = ${fmtNum(n.a + n.d, 3)}` },
          { label: 'Frobenius Norm ||A||_F', value: fmtNum(Math.hypot(n.a, n.b, n.c, n.d), 4) },
        ],
        steps: [`det = ${n.a}×${n.d} − ${n.b}×${n.c} = ${fmtNum(det, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'vector-3d-angle-projection-orthogonality-calculator',
    title: '3D Vector Angle, Orthogonal Projection & Unit Vector Calculator',
    category: 'math',
    formulaDisplay: 'cos θ = (u·v) / (||u|| ||v||);  proj_v(u) = [(u·v) / ||v||²] v',
    inputs: [
      { id: 'ux', label: 'Vector uₓ', type: 'number', defaultValue: 3, min: -1e5, max: 1e5, step: 1 },
      { id: 'uy', label: 'Vector u_y', type: 'number', defaultValue: 4, min: -1e5, max: 1e5, step: 1 },
      { id: 'uz', label: 'Vector u_z', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 1 },
      { id: 'vx', label: 'Vector vₓ', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'vy', label: 'Vector v_y', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 1 },
      { id: 'vz', label: 'Vector v_z', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      const magU = Math.hypot(n.ux, n.uy, n.uz);
      const magV = Math.hypot(n.vx, n.vy, n.vz);
      if (magU < 1e-12 || magV < 1e-12) return { primary: 0, unit: '', label: '', error: 'Both vectors must be non-zero.' };
      const dot = n.ux * n.vx + n.uy * n.vy + n.uz * n.vz;
      const cosT = Math.max(-1, Math.min(1, dot / (magU * magV)));
      const deg = (Math.acos(cosT) * 180) / Math.PI;
      const scalarProj = dot / magV;
      return {
        primary: fmtNum(deg, 2),
        unit: 'degrees angle θ',
        label: 'Angle Between 3D Vectors',
        secondary: [
          { label: 'Dot Product (u·v)', value: fmtNum(dot, 4) },
          { label: 'Scalar Projection of u onto v', value: fmtNum(scalarProj, 4) },
          { label: 'Magnitudes (||u||, ||v||)', value: `${fmtNum(magU, 3)}, ${fmtNum(magV, 3)}` },
        ],
        steps: [`u·v=${dot} → cos θ=${fmtNum(cosT, 4)} → θ=${fmtNum(deg, 2)}°.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'polynomial-quadratic-roots-vieta-sum-product-calculator',
    title: "Vieta's Formulas Quadratic & Cubic Polynomial Root Sum/Product Calculator",
    category: 'math',
    formulaDisplay: 'ax³ + bx² + cx + d = 0:  r₁+r₂+r₃ = −b/a;  r₁r₂+r₂r₃+r₁r₃ = c/a;  r₁r₂r₃ = −d/a',
    inputs: [
      { id: 'a', label: 'Leading Cubic Coeff a (≠ 0)', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'b', label: 'Quadratic Coeff b', type: 'number', defaultValue: -10, min: -1e6, max: 1e6, step: 1 },
      { id: 'c', label: 'Linear Coeff c', type: 'number', defaultValue: 14, min: -1e6, max: 1e6, step: 1 },
      { id: 'd', label: 'Constant Term d', type: 'number', defaultValue: -6, min: -1e6, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (Math.abs(n.a) < 1e-12) return { primary: 0, unit: '', label: '', error: 'Leading coefficient a cannot be zero.' };
      const s1 = -n.b / n.a;
      const s2 = n.c / n.a;
      const s3 = -n.d / n.a;
      return {
        primary: fmtNum(s1, 4),
        unit: 'sum of roots (r₁+r₂+r₃)',
        label: "Vieta's Root Sum (−b/a)",
        secondary: [
          { label: 'Pairwise Root Products (c/a)', value: fmtNum(s2, 4) },
          { label: 'Triple Root Product (−d/a)', value: fmtNum(s3, 4) },
        ],
        steps: [`Sum=${fmtNum(s1, 4)}, Pairwise=${fmtNum(s2, 4)}, Product=${fmtNum(s3, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'synthetic-division-polynomial-remainder-calculator',
    title: 'Synthetic Division Polynomial Evaluation & Remainder Theorem Calculator',
    category: 'math',
    formulaDisplay: 'P(x) = ax³ + bx² + cx + d = (x − k)·Q(x) + P(k)',
    inputs: [
      { id: 'a', label: 'x³ Coefficient (a)', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'b', label: 'x² Coefficient (b)', type: 'number', defaultValue: -5, min: -1e5, max: 1e5, step: 1 },
      { id: 'c', label: 'x Coefficient (c)', type: 'number', defaultValue: 3, min: -1e5, max: 1e5, step: 1 },
      { id: 'd', label: 'Constant (d)', type: 'number', defaultValue: -7, min: -1e5, max: 1e5, step: 1 },
      { id: 'k', label: 'Divisor Root k in (x − k)', type: 'number', defaultValue: 2, min: -1e4, max: 1e4, step: 1 },
    ],
    compute: (n) => {
      const q2 = n.a;
      const q1 = q2 * n.k + n.b;
      const q0 = q1 * n.k + n.c;
      const rem = q0 * n.k + n.d;
      return {
        primary: fmtNum(rem, 4),
        unit: `Remainder P(${n.k})`,
        label: 'Synthetic Division Remainder',
        secondary: [
          { label: 'Quotient Polynomial Q(x)', value: `${fmtNum(q2, 3)}x² + (${fmtNum(q1, 3)})x + (${fmtNum(q0, 3)})` },
          { label: `Is (x − ${n.k}) an Exact Factor?`, value: Math.abs(rem) < 1e-9 ? 'Yes (Remainder = 0)' : 'No' },
        ],
        steps: [`Horner synthetic pass at k=${n.k} yields Q(x)=${fmtNum(q2, 2)}x²+(${fmtNum(q1, 2)})x+(${fmtNum(q0, 2)}), R=${fmtNum(rem, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'newton-raphson-root-finder-cubic-calculator',
    title: 'Newton-Raphson Iterative Real Root Finder (Cubic Equation)',
    category: 'math',
    formulaDisplay: 'x_{n+1} = x_n − f(x_n) / f′(x_n)  for ax³ + bx² + cx + d = 0',
    inputs: [
      { id: 'a', label: 'a (x³ term)', type: 'number', defaultValue: 1, min: -1e4, max: 1e4, step: 1 },
      { id: 'b', label: 'b (x² term)', type: 'number', defaultValue: 0, min: -1e4, max: 1e4, step: 1 },
      { id: 'c', label: 'c (x term)', type: 'number', defaultValue: -2, min: -1e4, max: 1e4, step: 1 },
      { id: 'd', label: 'Constant d', type: 'number', defaultValue: -5, min: -1e4, max: 1e4, step: 1 },
      { id: 'x0', label: 'Initial Guess (x₀)', type: 'number', defaultValue: 2.0, min: -1e4, max: 1e4, step: 0.5 },
    ],
    compute: (n) => {
      if (Math.abs(n.a) + Math.abs(n.b) + Math.abs(n.c) === 0) return { primary: 0, unit: '', label: '', error: 'Polynomial degree must be ≥ 1.' };
      let x = n.x0;
      let iters = 0;
      const f = (t: number) => ((n.a * t + n.b) * t + n.c) * t + n.d;
      const df = (t: number) => (3 * n.a * t + 2 * n.b) * t + n.c;
      for (let i = 0; i < 60; i++) {
        const fx = f(x);
        if (Math.abs(fx) < 1e-11) break;
        const dfx = df(x);
        if (Math.abs(dfx) < 1e-12) return { primary: 0, unit: '', label: '', error: 'Zero derivative encountered; choose a different starting guess x₀.' };
        const next = x - fx / dfx;
        if (!Number.isFinite(next) || Math.abs(next) > 1e12) return { primary: 0, unit: '', label: '', error: 'Iteration diverged; try closer x₀.' };
        x = next;
        iters++;
      }
      return {
        primary: fmtNum(x, 7),
        unit: `converged in ${iters} steps`,
        label: 'Real Polynomial Root Approximation',
        secondary: [{ label: 'Residual |f(x)|', value: Math.abs(f(x)).toExponential(2) }],
        steps: [`Newton-Raphson from x₀=${n.x0} converged to ${fmtNum(x, 7)} in ${iters} iterations.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'trapezoidal-rule-definite-integral-calculator',
    title: 'Composite Trapezoidal Rule Numerical Integration Calculator (∫ x^p dx)',
    category: 'math',
    formulaDisplay: '∫_a^b x^p dx ≈ (h/2)[f(x₀) + 2Σf(x_i) + f(x_n)],  h = (b−a)/n',
    inputs: [
      { id: 'powerP', label: 'Power Exponent (p in x^p)', type: 'number', defaultValue: 2, min: 0, max: 10, step: 1 },
      { id: 'a', label: 'Lower Limit (a)', type: 'number', defaultValue: 0, min: -1e3, max: 1e3, step: 1 },
      { id: 'b', label: 'Upper Limit (b > a)', type: 'number', defaultValue: 4, min: -1e3, max: 1e3, step: 1 },
      { id: 'nSub', label: 'Subintervals (n, capped 1–500)', type: 'number', defaultValue: 8, min: 1, max: 500, step: 2 },
    ],
    compute: (n) => {
      if (n.b <= n.a || n.nSub < 1 || n.nSub > 500 || n.powerP < 0 || n.powerP > 10) {
        return { primary: 0, unit: '', label: '', error: 'Require a < b, subintervals n ∈ [1, 500], and p ∈ [0, 10].' };
      }
      const steps = clampInt(n.nSub, 1, 500);
      const h = (n.b - n.a) / steps;
      const fn = (x: number) => Math.pow(x, n.powerP);
      let sum = 0.5 * (fn(n.a) + fn(n.b));
      for (let i = 1; i < steps; i++) {
        sum += fn(n.a + i * h);
      }
      const trap = h * sum;
      const exact = (Math.pow(n.b, n.powerP + 1) - Math.pow(n.a, n.powerP + 1)) / (n.powerP + 1);
      return {
        primary: fmtNum(trap, 5),
        unit: `area units (n=${steps})`,
        label: 'Trapezoidal Integral Estimate',
        secondary: [
          { label: 'Exact Analytic Definite Integral', value: fmtNum(exact, 5) },
          { label: 'Approximation Error |Est − Exact|', value: fmtNum(Math.abs(trap - exact), 6) },
        ],
        steps: [`h=${fmtNum(h, 4)}, n=${steps} → Trapezoid=${fmtNum(trap, 5)} vs Exact=${fmtNum(exact, 5)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'lagrange-3-point-polynomial-interpolator',
    title: '3-Point Quadratic Lagrange Polynomial Interpolation Calculator',
    category: 'math',
    formulaDisplay: 'P₂(x) = Σ y_i · Π_{j≠i} (x − x_j) / (x_i − x_j)',
    inputs: [
      { id: 'x0', label: 'Node x₀', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'y0', label: 'Value y₀', type: 'number', defaultValue: 2, min: -1e6, max: 1e6, step: 1 },
      { id: 'x1', label: 'Node x₁', type: 'number', defaultValue: 3, min: -1e5, max: 1e5, step: 1 },
      { id: 'y1', label: 'Value y₁', type: 'number', defaultValue: 10, min: -1e6, max: 1e6, step: 1 },
      { id: 'x2', label: 'Node x₂', type: 'number', defaultValue: 5, min: -1e5, max: 1e5, step: 1 },
      { id: 'y2', label: 'Value y₂', type: 'number', defaultValue: 26, min: -1e6, max: 1e6, step: 1 },
      { id: 'xQuery', label: 'Evaluate at Query x', type: 'number', defaultValue: 4, min: -1e5, max: 1e5, step: 0.5 },
    ],
    compute: (n) => {
      if (n.x0 === n.x1 || n.x0 === n.x2 || n.x1 === n.x2) return { primary: 0, unit: '', label: '', error: 'Interpolation nodes x₀, x₁, x₂ must be distinct.' };
      const l0 = ((n.xQuery - n.x1) * (n.xQuery - n.x2)) / ((n.x0 - n.x1) * (n.x0 - n.x2));
      const l1 = ((n.xQuery - n.x0) * (n.xQuery - n.x2)) / ((n.x1 - n.x0) * (n.x1 - n.x2));
      const l2 = ((n.xQuery - n.x0) * (n.xQuery - n.x1)) / ((n.x2 - n.x0) * (n.x2 - n.x1));
      const px = n.y0 * l0 + n.y1 * l1 + n.y2 * l2;
      return {
        primary: fmtNum(px, 4),
        unit: `P₂(${n.xQuery})`,
        label: 'Interpolated Lagrange Output',
        secondary: [{ label: 'Lagrange Basis Weights (L₀, L₁, L₂)', value: `${fmtNum(l0, 3)}, ${fmtNum(l1, 3)}, ${fmtNum(l2, 3)}` }],
        steps: [`P₂(${n.xQuery}) = ${n.y0}(${fmtNum(l0, 3)}) + ${n.y1}(${fmtNum(l1, 3)}) + ${n.y2}(${fmtNum(l2, 3)}) = ${fmtNum(px, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cubic-bezier-parametric-curve-point-calculator',
    title: 'Cubic Bézier Curve Parametric Coordinate B(t) Calculator',
    category: 'math',
    formulaDisplay: 'B(t) = (1−t)³P₀ + 3(1−t)²t·P₁ + 3(1−t)t²·P₂ + t³P₃',
    inputs: [
      { id: 't', label: 'Curve Parameter t ∈ [0, 1]', type: 'number', defaultValue: 0.5, min: 0, max: 1, step: 0.1 },
      { id: 'p0x', label: 'Start P₀ₓ', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 10 },
      { id: 'p0y', label: 'Start P₀_y', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 10 },
      { id: 'p1x', label: 'Control P₁ₓ', type: 'number', defaultValue: 30, min: -1e5, max: 1e5, step: 10 },
      { id: 'p1y', label: 'Control P₁_y', type: 'number', defaultValue: 100, min: -1e5, max: 1e5, step: 10 },
      { id: 'p2x', label: 'Control P₂ₓ', type: 'number', defaultValue: 70, min: -1e5, max: 1e5, step: 10 },
      { id: 'p2y', label: 'Control P₂_y', type: 'number', defaultValue: 100, min: -1e5, max: 1e5, step: 10 },
      { id: 'p3x', label: 'End P₃ₓ', type: 'number', defaultValue: 100, min: -1e5, max: 1e5, step: 10 },
      { id: 'p3y', label: 'End P₃_y', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 10 },
    ],
    compute: (n) => {
      if (n.t < 0 || n.t > 1) return { primary: 0, unit: '', label: '', error: 'Parameter t must satisfy 0 ≤ t ≤ 1.' };
      const u = 1 - n.t;
      const w0 = u * u * u, w1 = 3 * u * u * n.t, w2 = 3 * u * n.t * n.t, w3 = n.t * n.t * n.t;
      const x = w0 * n.p0x + w1 * n.p1x + w2 * n.p2x + w3 * n.p3x;
      const y = w0 * n.p0y + w1 * n.p1y + w2 * n.p2y + w3 * n.p3y;
      return {
        primary: `(${fmtNum(x, 2)}, ${fmtNum(y, 2)})`,
        unit: `B(${n.t}) coordinates`,
        label: 'Cubic Bézier Curve Point',
        secondary: [{ label: 'Bernstein Weights', value: `${fmtNum(w0, 2)}, ${fmtNum(w1, 2)}, ${fmtNum(w2, 2)}, ${fmtNum(w3, 2)}` }],
        steps: [`At t=${n.t}, B(t) = (${fmtNum(x, 2)}, ${fmtNum(y, 2)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'logarithm-change-of-base-antilog-calculator',
    title: 'Arbitrary-Base Logarithm log_b(x) & Antilogarithm b^y Calculator',
    category: 'math',
    formulaDisplay: 'log_b(x) = ln(x) / ln(b);  Antilog_b(y) = b^y',
    inputs: [
      { id: 'baseB', label: 'Logarithm Base b (>0, ≠1)', type: 'number', defaultValue: 2, min: 0.001, max: 1e6, step: 1 },
      { id: 'argX', label: 'Argument x (>0)', type: 'number', defaultValue: 1024, min: 1e-12, max: 1e15, step: 10 },
    ],
    compute: (n) => {
      if (n.baseB <= 0 || Math.abs(n.baseB - 1) < 1e-12 || n.argX <= 0) return { primary: 0, unit: '', label: '', error: 'Require b > 0 (b ≠ 1) and x > 0.' };
      const res = Math.log(n.argX) / Math.log(n.baseB);
      return {
        primary: fmtNum(res, 6),
        unit: `log_${n.baseB}(${n.argX})`,
        label: `Base-${n.baseB} Logarithm`,
        secondary: [
          { label: 'Natural Log ln(x) / Common log₁₀(x)', value: `${fmtNum(Math.log(n.argX), 5)} / ${fmtNum(Math.log10(n.argX), 5)}` },
        ],
        steps: [`ln(${n.argX}) ÷ ln(${n.baseB}) = ${fmtNum(res, 6)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'logistic-growth-s-curve-carrying-capacity-calculator',
    title: 'Logistic S-Curve Growth & Inflection Time Calculator',
    category: 'math',
    formulaDisplay: 'P(t) = K / [1 + ((K − P₀)/P₀)·e^(−rt)]',
    inputs: [
      { id: 'K', label: 'Carrying Capacity Ceiling (K)', type: 'number', defaultValue: 10000, min: 1, max: 1e12, step: 500 },
      { id: 'P0', label: 'Initial Population (P₀)', type: 'number', defaultValue: 250, min: 0.01, max: 1e12, step: 50 },
      { id: 'r', label: 'Intrinsic Growth Rate (r per unit t)', type: 'number', defaultValue: 0.35, min: 0.001, max: 10, step: 0.05 },
      { id: 't', label: 'Elapsed Time (t)', type: 'number', defaultValue: 10, min: 0, max: 1000, step: 1 },
    ],
    compute: (n) => {
      if (n.K <= 0 || n.P0 <= 0 || n.P0 > n.K || n.r <= 0 || n.t < 0) return { primary: 0, unit: '', label: '', error: 'Require 0 < P₀ ≤ K, r > 0, and t ≥ 0.' };
      const A = (n.K - n.P0) / n.P0;
      const Pt = n.K / (1 + A * Math.exp(-n.r * n.t));
      const tInflect = Math.log(A) / n.r;
      const growthRate = n.r * Pt * (1 - Pt / n.K);
      return {
        primary: fmtNum(Pt, 1),
        unit: `population at t = ${n.t}`,
        label: 'Logistic Population P(t)',
        secondary: [
          { label: 'Inflection Point Time (P = K/2)', value: `t = ${fmtNum(tInflect, 2)}` },
          { label: 'Instantaneous Growth Rate dP/dt', value: fmtNum(growthRate, 2) },
        ],
        steps: [`P(${n.t}) = ${n.K}/(1 + ${fmtNum(A, 2)}·e^(−${n.r * n.t})) = ${fmtNum(Pt, 1)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'compound-angle-sum-difference-trig-calculator',
    title: 'Trigonometric Angle Addition sin(α±β) & cos(α±β) Calculator',
    category: 'math',
    formulaDisplay: 'sin(α+β) = sin α cos β + cos α sin β;  cos(α+β) = cos α cos β − sin α sin β',
    inputs: [
      { id: 'alphaDeg', label: 'Angle α (Degrees)', type: 'number', unit: '°', defaultValue: 45, min: -3600, max: 3600, step: 5 },
      { id: 'betaDeg', label: 'Angle β (Degrees)', type: 'number', unit: '°', defaultValue: 30, min: -3600, max: 3600, step: 5 },
    ],
    compute: (n) => {
      const a = (n.alphaDeg * Math.PI) / 180;
      const b = (n.betaDeg * Math.PI) / 180;
      const sinSum = Math.sin(a) * Math.cos(b) + Math.cos(a) * Math.sin(b);
      const cosSum = Math.cos(a) * Math.cos(b) - Math.sin(a) * Math.sin(b);
      const sinDiff = Math.sin(a) * Math.cos(b) - Math.cos(a) * Math.sin(b);
      const cosDiff = Math.cos(a) * Math.cos(b) + Math.sin(a) * Math.sin(b);
      return {
        primary: fmtNum(sinSum, 6),
        unit: `sin(${n.alphaDeg}°+${n.betaDeg}°)`,
        label: 'Sum Angle Sine sin(α + β)',
        secondary: [
          { label: 'cos(α + β)', value: fmtNum(cosSum, 6) },
          { label: 'sin(α − β) / cos(α − β)', value: `${fmtNum(sinDiff, 5)} / ${fmtNum(cosDiff, 5)}` },
        ],
        steps: [`sin(${n.alphaDeg + n.betaDeg}°) = ${fmtNum(sinSum, 6)}, cos(${n.alphaDeg + n.betaDeg}°) = ${fmtNum(cosSum, 6)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'complex-number-nth-power-de-moivre-calculator',
    title: "De Moivre's Theorem Complex Power (a + bi)^n Calculator",
    category: 'math',
    formulaDisplay: '(r ∠ θ)^n = r^n [cos(nθ) + i·sin(nθ)]',
    inputs: [
      { id: 're', label: 'Real Part (a)', type: 'number', defaultValue: 1, min: -1e3, max: 1e3, step: 1 },
      { id: 'im', label: 'Imaginary Part (b)', type: 'number', defaultValue: 1, min: -1e3, max: 1e3, step: 1 },
      { id: 'expN', label: 'Integer Power Exponent (n, −20 to 20)', type: 'number', defaultValue: 6, min: -20, max: 20, step: 1 },
    ],
    compute: (n) => {
      const exp = Math.trunc(n.expN);
      const r = Math.hypot(n.re, n.im);
      if ((r === 0 && exp <= 0) || Math.abs(exp) > 30) return { primary: 0, unit: '', label: '', error: 'Require exponent ∈ [−30, 30] and z ≠ 0 for n ≤ 0.' };
      const theta = Math.atan2(n.im, n.re);
      const rn = Math.pow(r, exp);
      const realOut = rn * Math.cos(exp * theta);
      const imagOut = rn * Math.sin(exp * theta);
      if (!Number.isFinite(realOut) || !Number.isFinite(imagOut)) return { primary: 0, unit: '', label: '', error: 'Magnitude exceeded numeric precision.' };
      const sign = imagOut >= 0 ? '+' : '−';
      return {
        primary: `${fmtNum(realOut, 4)} ${sign} ${fmtNum(Math.abs(imagOut), 4)}i`,
        unit: `z^${exp}`,
        label: 'Rectangular Power Result',
        secondary: [{ label: 'Polar Modulus |z|^n', value: fmtNum(rn, 4) }],
        steps: [`r=${fmtNum(r, 4)}, θ=${fmtNum((theta * 180) / Math.PI, 2)}° → z^${exp} = ${fmtNum(realOut, 4)} ${sign} ${fmtNum(Math.abs(imagOut), 4)}i.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'hyperbolic-inverse-asinh-acosh-atanh-calculator',
    title: 'Inverse Hyperbolic Functions (asinh, acosh, atanh) Calculator',
    category: 'math',
    formulaDisplay: 'asinh(x) = ln(x + √(x²+1));  acosh(x) = ln(x + √(x²−1))',
    inputs: [
      { id: 'x', label: 'Input Value (x)', type: 'number', defaultValue: 1.5, min: -1e6, max: 1e6, step: 0.25 },
    ],
    compute: (n) => {
      const asinh = Math.asinh(n.x);
      const acoshStr = n.x >= 1 ? fmtNum(Math.acosh(n.x), 6) : 'Undefined (requires x ≥ 1)';
      const atanhStr = Math.abs(n.x) < 1 ? fmtNum(Math.atanh(n.x), 6) : 'Undefined (requires |x| < 1)';
      return {
        primary: fmtNum(asinh, 6),
        unit: 'asinh(x)',
        label: 'Inverse Hyperbolic Sine',
        secondary: [
          { label: 'Inverse Hyperbolic Cosine acosh(x)', value: acoshStr },
          { label: 'Inverse Hyperbolic Tangent atanh(x)', value: atanhStr },
        ],
        steps: [`asinh(${n.x}) = ln(${n.x}+√(${n.x}²+1)) = ${fmtNum(asinh, 6)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'golden-ratio-conjugate-divine-section-calculator',
    title: 'Golden Ratio Partition (φ = 1.618034) Segment Splitter Calculator',
    category: 'math',
    formulaDisplay: 'a + b = L;  L / a = a / b = φ = (1 + √5)/2 ≈ 1.61803399',
    inputs: [
      { id: 'totalL', label: 'Total Segment Length (a + b)', type: 'number', defaultValue: 100, min: 0.001, max: 1e9, step: 5 },
    ],
    compute: (n) => {
      if (n.totalL <= 0) return { primary: 0, unit: '', label: '', error: 'Total length must be > 0.' };
      const phi = (1 + Math.sqrt(5)) / 2;
      const major = n.totalL / phi;
      const minor = n.totalL - major;
      return {
        primary: fmtNum(major, 4),
        unit: 'major golden segment (a)',
        label: 'Major Golden Section (L / φ)',
        secondary: [
          { label: 'Minor Section (b = L − a)', value: fmtNum(minor, 4) },
          { label: 'Ratio Check (a / b)', value: fmtNum(major / minor, 6) },
        ],
        steps: [`${n.totalL} ÷ φ = ${fmtNum(major, 4)} (minor ${fmtNum(minor, 4)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'lucas-pell-sequence-nth-term-calculator',
    title: 'Lucas & Pell Number Sequence N-th Term Calculator',
    category: 'math',
    formulaDisplay: 'Lucas: L_n = L_{n−1} + L_{n−2} (2, 1, 3...);  Pell: P_n = 2P_{n−1} + P_{n−2}',
    inputs: [
      { id: 'seqType', label: 'Sequence Family', type: 'select', defaultValue: 'lucas', options: [{ value: 'lucas', label: 'Lucas Numbers (2, 1, 3, 4, 7...)' }, { value: 'pell', label: 'Pell Numbers (0, 1, 2, 5, 12...)' }] },
      { id: 'nIndex', label: 'Index n (0 to 50)', type: 'number', defaultValue: 12, min: 0, max: 50, step: 1 },
    ],
    compute: (n, raw) => {
      const k = Math.trunc(n.nIndex);
      if (k < 0 || k > 50) return { primary: 0, unit: '', label: '', error: 'Sequence index n must be ∈ [0, 50].' };
      const isPell = raw.seqType === 'pell';
      let a = isPell ? 0n : 2n;
      let b = 1n;
      let val = k === 0 ? a : b;
      let sum = k === 0 ? a : a + b;
      for (let i = 2; i <= k; i++) {
        val = isPell ? 2n * b + a : b + a;
        a = b;
        b = val;
        sum += val;
      }
      return {
        primary: Number(val) <= Number.MAX_SAFE_INTEGER ? Number(val) : val.toString(),
        unit: `term n = ${k}`,
        label: `${isPell ? 'Pell' : 'Lucas'} Sequence Term`,
        secondary: [{ label: `Cumulative Partial Sum (0..${k})`, value: sum.toString() }],
        steps: [`${isPell ? 'P' : 'L'}_${k} = ${val.toString()}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'harmonic-series-partial-sum-euler-gamma-calculator',
    title: 'Harmonic Number H_n Partial Sum & Euler-Mascheroni Asymptotic Calculator',
    category: 'math',
    formulaDisplay: 'H_n = Σ_{k=1}^n (1/k) ≈ ln(n) + γ + 1/(2n)',
    inputs: [
      { id: 'n', label: 'Harmonic Index n (1 to 10⁹)', type: 'number', defaultValue: 100, min: 1, max: 1e9, step: 10 },
    ],
    compute: (n) => {
      const m = Math.trunc(n.n);
      if (m < 1 || m > 1e12) return { primary: 0, unit: '', label: '', error: 'Index n must be between 1 and 10¹².' };
      let hn = 0;
      if (m <= 1000) {
        for (let k = 1; k <= m; k++) hn += 1 / k;
      } else {
        const gamma = 0.5772156649015329;
        hn = Math.log(m) + gamma + 1 / (2 * m) - 1 / (12 * m * m);
      }
      return {
        primary: fmtNum(hn, 6),
        unit: `H_${m}`,
        label: `${m}-th Harmonic Number`,
        secondary: [{ label: 'Harmonic Mean of 1..n (n / H_n)', value: fmtNum(m / hn, 4) }],
        steps: [`H_${m} = ${fmtNum(hn, 6)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'binomial-theorem-expansion-term-calculator',
    title: 'Binomial Expansion Coefficient & Specific Term (a + b)^n Calculator',
    category: 'math',
    formulaDisplay: 'T_{k+1} = C(n, k) · a^(n−k) · b^k',
    inputs: [
      { id: 'a', label: 'First Term (a)', type: 'number', defaultValue: 2, min: -100, max: 100, step: 1 },
      { id: 'b', label: 'Second Term (b)', type: 'number', defaultValue: 3, min: -100, max: 100, step: 1 },
      { id: 'n', label: 'Exponent Power (n, 0–30)', type: 'number', defaultValue: 6, min: 0, max: 30, step: 1 },
      { id: 'k', label: 'Term Index k (0 ≤ k ≤ n)', type: 'number', defaultValue: 2, min: 0, max: 30, step: 1 },
    ],
    compute: (n) => {
      const ni = Math.trunc(n.n), ki = Math.trunc(n.k);
      if (ni < 0 || ni > 30 || ki < 0 || ki > ni) return { primary: 0, unit: '', label: '', error: 'Require 0 ≤ k ≤ n ≤ 30.' };
      const coeff = nCr(ni, ki);
      const term = coeff * Math.pow(n.a, ni - ki) * Math.pow(n.b, ki);
      const fullSum = Math.pow(n.a + n.b, ni);
      if (!Number.isFinite(term) || !Number.isFinite(fullSum)) return { primary: 0, unit: '', label: '', error: 'Term magnitude exceeded numeric precision.' };
      return {
        primary: fmtNum(term, 4),
        unit: `k = ${ki} expansion term`,
        label: `Term C(${ni},${ki})·a^${ni - ki}·b^${ki}`,
        secondary: [
          { label: 'Binomial Coefficient C(n, k)', value: coeff },
          { label: 'Complete Sum (a + b)^n', value: fmtNum(fullSum, 4) },
        ],
        steps: [`C(${ni},${ki})=${coeff} → ${coeff}×${n.a}^${ni - ki}×${n.b}^${ki} = ${fmtNum(term, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'stirling-factorial-log10-digits-calculator',
    title: 'Large Factorial Digits Count & Stirling Approximation (n!) Calculator',
    category: 'math',
    formulaDisplay: 'log₁₀(n!) = ln(Γ(n+1)) / ln(10);  Digits = ⌊log₁₀(n!)⌋ + 1',
    inputs: [
      { id: 'n', label: 'Non-Negative Integer n (0 to 1,000,000)', type: 'number', defaultValue: 100, min: 0, max: 1e6, step: 10 },
    ],
    compute: (n) => {
      const m = Math.trunc(n.n);
      if (m < 0 || m > 1e8) return { primary: 0, unit: '', label: '', error: 'Integer n must be between 0 and 10⁸.' };
      const log10Fact = m <= 1 ? 0 : gammaLn(m + 1) / Math.LN10;
      const digits = m <= 1 ? 1 : Math.floor(log10Fact) + 1;
      const frac = log10Fact - Math.floor(log10Fact);
      const mantissa = Math.pow(10, frac);
      return {
        primary: digits,
        unit: `decimal digits in ${m}!`,
        label: `Digit Length of ${m}!`,
        secondary: [{ label: 'Scientific Notation Estimate', value: `${fmtNum(mantissa, 5)} × 10^${Math.floor(log10Fact)}` }],
        steps: [`log₁₀(${m}!) = ${fmtNum(log10Fact, 4)} → ${digits} digits.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'determinant-4x4-matrix-gaussian-calculator',
    title: '4×4 Matrix Determinant & Trace (Gaussian Elimination) Calculator',
    category: 'math',
    formulaDisplay: 'det(A) via Exact Row-Echelon Pivoting (O(n³))',
    inputs: [
      { id: 'row1', label: 'Row 1 (4 numbers, comma-separated)', type: 'text', defaultValue: '2, 1, 0, 3' },
      { id: 'row2', label: 'Row 2 (4 numbers, comma-separated)', type: 'text', defaultValue: '0, 4, -1, 2' },
      { id: 'row3', label: 'Row 3 (4 numbers, comma-separated)', type: 'text', defaultValue: '1, 0, 5, 1' },
      { id: 'row4', label: 'Row 4 (4 numbers, comma-separated)', type: 'text', defaultValue: '3, -2, 1, 4' },
    ],
    compute: (_n, raw) => {
      const parseRow = (s: unknown) => String(s ?? '').split(/[\s,;]+/).map(Number).filter(Number.isFinite);
      const M = [parseRow(raw.row1), parseRow(raw.row2), parseRow(raw.row3), parseRow(raw.row4)];
      if (M.some((r) => r.length !== 4)) return { primary: 0, unit: '', label: '', error: 'Each of the 4 rows must contain exactly 4 finite numbers.' };
      const trace = M[0][0] + M[1][1] + M[2][2] + M[3][3];
      let det = 1;
      for (let i = 0; i < 4; i++) {
        let piv = i;
        for (let r = i + 1; r < 4; r++) {
          if (Math.abs(M[r][i]) > Math.abs(M[piv][i])) piv = r;
        }
        if (Math.abs(M[piv][i]) < 1e-12) { det = 0; break; }
        if (piv !== i) {
          const tmp = M[i]; M[i] = M[piv]; M[piv] = tmp;
          det = -det;
        }
        det *= M[i][i];
        for (let r = i + 1; r < 4; r++) {
          const factor = M[r][i] / M[i][i];
          for (let c = i; c < 4; c++) M[r][c] -= factor * M[i][c];
        }
      }
      return {
        primary: fmtNum(det, 4),
        unit: '4×4 determinant',
        label: 'Matrix Determinant det(A)',
        secondary: [
          { label: 'Matrix Trace (Σ a_ii)', value: fmtNum(trace, 4) },
          { label: 'Invertibility', value: Math.abs(det) < 1e-9 ? 'Singular (Non-Invertible)' : 'Non-Singular (Invertible)' },
        ],
        steps: [`Partial-pivoted Gaussian elimination yields det(A) = ${fmtNum(det, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cauchy-schwarz-triangle-inequality-vectors-calculator',
    title: 'Cauchy-Schwarz Inequality & Cosine Similarity Ratio Calculator',
    category: 'math',
    formulaDisplay: '|u·v| ≤ ||u||·||v||;  Cosine Similarity = (u·v)/(||u|| ||v||)',
    inputs: [
      { id: 'vecU', label: 'Vector u (comma-separated)', type: 'text', defaultValue: '2, -1, 4, 3' },
      { id: 'vecV', label: 'Vector v (same dimension)', type: 'text', defaultValue: '1, 3, 2, -1' },
    ],
    compute: (_n, raw) => {
      const u = String(raw.vecU ?? '').split(/[\s,;]+/).map(Number).filter(Number.isFinite);
      const v = String(raw.vecV ?? '').split(/[\s,;]+/).map(Number).filter(Number.isFinite);
      if (u.length < 2 || u.length !== v.length) return { primary: 0, unit: '', label: '', error: 'Both vectors must have equal length ≥ 2.' };
      let dot = 0, nu = 0, nv = 0;
      for (let i = 0; i < u.length; i++) { dot += u[i] * v[i]; nu += u[i] * u[i]; nv += v[i] * v[i]; }
      const mu = Math.sqrt(nu), mv = Math.sqrt(nv);
      if (mu === 0 || mv === 0) return { primary: 0, unit: '', label: '', error: 'Vectors cannot be zero vectors.' };
      const cosSim = Math.max(-1, Math.min(1, dot / (mu * mv)));
      return {
        primary: fmtNum(cosSim, 5),
        unit: 'cosine similarity [−1, 1]',
        label: 'n-Dimensional Cosine Similarity',
        secondary: [
          { label: '|u·v| vs Cauchy-Schwarz Bound ||u||·||v||', value: `${fmtNum(Math.abs(dot), 3)} ≤ ${fmtNum(mu * mv, 3)}` },
        ],
        steps: [`dim=${u.length}, u·v=${fmtNum(dot, 3)}, ||u||·||v||=${fmtNum(mu * mv, 3)} → cos=${fmtNum(cosSim, 5)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bisection-root-solver-transcendental-calculator',
    title: 'Bisection Numerical Solver (x·e^x = c / Lambert W₀) Calculator',
    category: 'math',
    formulaDisplay: 'Solve x·e^x = c  (Principal Lambert W₀(c)) via 60-step Bisection',
    inputs: [
      { id: 'cVal', label: 'Right-Hand Constant c (≥ −1/e ≈ −0.3678)', type: 'number', defaultValue: 5.0, min: -0.367, max: 1e9, step: 0.5 },
    ],
    compute: (n) => {
      if (n.cVal < -Math.exp(-1)) return { primary: 0, unit: '', label: '', error: 'Real Lambert W₀ requires c ≥ −1/e (−0.367879).' };
      let lo = -1.0, hi = Math.max(1.0, Math.log(Math.max(1, n.cVal)) + 2);
      for (let i = 0; i < 70; i++) {
        const mid = 0.5 * (lo + hi);
        if (mid * Math.exp(mid) <= n.cVal) lo = mid;
        else hi = mid;
      }
      const w = 0.5 * (lo + hi);
      return {
        primary: fmtNum(w, 6),
        unit: 'Lambert W₀(c)',
        label: `Solution x where x·e^x = ${n.cVal}`,
        secondary: [{ label: 'Verification x·e^x', value: fmtNum(w * Math.exp(w), 6) }],
        steps: [`60-step bisection yields W₀(${n.cVal}) = ${fmtNum(w, 6)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'exponential-half-life-doubling-k-solver',
    title: 'Continuous Exponential Doubling Time & Decay Rate Constant (k) Calculator',
    category: 'math',
    formulaDisplay: 'k = ln(y₂/y₁) / Δt;  t_double = ln(2) / k',
    inputs: [
      { id: 'y1', label: 'Initial Quantity (y₁)', type: 'number', defaultValue: 100, min: 1e-6, max: 1e12, step: 10 },
      { id: 'y2', label: 'Final Quantity (y₂)', type: 'number', defaultValue: 320, min: 1e-6, max: 1e12, step: 20 },
      { id: 'dt', label: 'Elapsed Time Interval (Δt)', type: 'number', unit: 'units', defaultValue: 8, min: 0.001, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (n.y1 <= 0 || n.y2 <= 0 || n.dt <= 0) return { primary: 0, unit: '', label: '', error: 'Quantities and elapsed time must be > 0.' };
      const k = Math.log(n.y2 / n.y1) / n.dt;
      const pctStep = (Math.exp(k) - 1) * 100;
      const t2 = Math.abs(k) < 1e-12 ? 'Infinite (No Change)' : `${fmtNum(Math.LN2 / Math.abs(k), 3)} time units`;
      return {
        primary: fmtNum(k, 5),
        unit: 'continuous rate k',
        label: 'Exponential Growth / Decay Constant (k)',
        secondary: [
          { label: k >= 0 ? 'Doubling Time (t₂)' : 'Half-Life (t½)', value: t2 },
          { label: 'Discrete Period % Change', value: `${fmtNum(pctStep, 3)}% per unit t` },
        ],
        steps: [`k = ln(${n.y2}/${n.y1}) ÷ ${n.dt} = ${fmtNum(k, 5)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'double-half-angle-trigonometric-identity-calculator',
    title: 'Double-Angle (2θ) & Half-Angle (θ/2) Trigonometric Identities Calculator',
    category: 'math',
    formulaDisplay: 'sin(2θ) = 2 sin θ cos θ;  cos(2θ) = cos²θ − sin²θ;  sin²(θ/2) = (1 − cos θ)/2',
    inputs: [
      { id: 'deg', label: 'Base Angle θ', type: 'number', unit: '°', defaultValue: 30, min: -3600, max: 3600, step: 5 },
    ],
    compute: (n) => {
      const r = (n.deg * Math.PI) / 180;
      return {
        primary: fmtNum(Math.sin(2 * r), 6),
        unit: `sin(${2 * n.deg}°)`,
        label: 'Double-Angle Sine sin(2θ)',
        secondary: [
          { label: `cos(2θ) = cos(${2 * n.deg}°)`, value: fmtNum(Math.cos(2 * r), 6) },
          { label: `sin(θ/2) / cos(θ/2)`, value: `${fmtNum(Math.sin(r / 2), 5)} / ${fmtNum(Math.cos(r / 2), 5)}` },
        ],
        steps: [`θ=${n.deg}° → sin(2θ)=${fmtNum(Math.sin(2 * r), 6)}, cos(2θ)=${fmtNum(Math.cos(2 * r), 6)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'pascals-triangle-row-sum-central-coefficient-calculator',
    title: "Pascal's Triangle Row Coefficients, Sum & Central Binomial Calculator",
    category: 'math',
    formulaDisplay: 'Row n entries: C(n, k);  Row Sum = 2^n;  Central = C(n, ⌊n/2⌋)',
    inputs: [
      { id: 'rowN', label: 'Triangle Row Index (n, 0 to 16)', type: 'number', defaultValue: 6, min: 0, max: 16, step: 1 },
    ],
    compute: (n) => {
      const r = Math.trunc(n.rowN);
      if (r < 0 || r > 16) return { primary: 0, unit: '', label: '', error: 'Row index n must be ∈ [0, 16].' };
      const coeffs: number[] = [];
      for (let k = 0; k <= r; k++) coeffs.push(nCr(r, k));
      const central = nCr(r, Math.floor(r / 2));
      return {
        primary: coeffs.join(', '),
        unit: `row ${r} (${r + 1} coefficients)`,
        label: `Pascal's Triangle Row ${r}`,
        secondary: [
          { label: 'Row Sum (2^n)', value: Math.pow(2, r) },
          { label: 'Central Peak Coefficient', value: central },
        ],
        steps: [`Row ${r}: [${coeffs.join(', ')}] summing to ${Math.pow(2, r)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'rational-slope-perpendicular-bisector-line-calculator',
    title: 'Perpendicular Bisector Equation & Midpoint Between 2 Points Calculator',
    category: 'math',
    formulaDisplay: 'M = ((x₁+x₂)/2, (y₁+y₂)/2);  m_⊥ = −(x₂ − x₁)/(y₂ − y₁)',
    inputs: [
      { id: 'x1', label: 'Point A x₁', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'y1', label: 'Point A y₁', type: 'number', defaultValue: 3, min: -1e5, max: 1e5, step: 1 },
      { id: 'x2', label: 'Point B x₂', type: 'number', defaultValue: 8, min: -1e5, max: 1e5, step: 1 },
      { id: 'y2', label: 'Point B y₂', type: 'number', defaultValue: 7, min: -1e5, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      const dx = n.x2 - n.x1, dy = n.y2 - n.y1;
      if (dx === 0 && dy === 0) return { primary: 0, unit: '', label: '', error: 'Points A and B must be distinct.' };
      const mx = 0.5 * (n.x1 + n.x2), my = 0.5 * (n.y1 + n.y2);
      const eq = dy === 0 ? `x = ${fmtNum(mx, 3)} (Vertical)` : `y = ${fmtNum(-dx / dy, 3)}x + (${fmtNum(my - (-dx / dy) * mx, 3)})`;
      return {
        primary: eq,
        unit: 'perpendicular bisector line',
        label: 'Perpendicular Bisector Equation',
        secondary: [
          { label: 'Midpoint (M)', value: `(${fmtNum(mx, 3)}, ${fmtNum(my, 3)})` },
          { label: 'Segment Distance AB', value: fmtNum(Math.hypot(dx, dy), 4) },
        ],
        steps: [`Midpoint (${mx}, ${my}), normal slope → ${eq}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'arithmetic-progression-sum-missing-term-calculator',
    title: 'Arithmetic Progression N-th Term & Partial Sum Calculator',
    category: 'math',
    formulaDisplay: 'a_n = a₁ + (n − 1)d;  S_n = (n/2)(a₁ + a_n)',
    inputs: [
      { id: 'a1', label: 'First Term (a₁)', type: 'number', defaultValue: 5, min: -1e8, max: 1e8, step: 1 },
      { id: 'd', label: 'Common Difference (d)', type: 'number', defaultValue: 4, min: -1e6, max: 1e6, step: 1 },
      { id: 'n', label: 'Number of Terms (n ≥ 1)', type: 'number', defaultValue: 20, min: 1, max: 1e6, step: 1 },
    ],
    compute: (n) => {
      if (n.n < 1) return { primary: 0, unit: '', label: '', error: 'Term count n must be ≥ 1.' };
      const k = Math.trunc(n.n);
      const an = n.a1 + (k - 1) * n.d;
      const sn = (k / 2) * (n.a1 + an);
      return {
        primary: fmtNum(sn, 3),
        unit: `sum S_${k}`,
        label: `Sum of First ${k} Terms`,
        secondary: [{ label: `${k}-th Term (a_${k})`, value: fmtNum(an, 3) }],
        steps: [`a_${k}=${fmtNum(an, 3)}, S_${k}=${fmtNum(sn, 3)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'geometric-series-infinite-sum-ratio-calculator',
    title: 'Finite & Infinite Geometric Series Sum (a·r^n) Calculator',
    category: 'math',
    formulaDisplay: 'S_n = a(1 − r^n)/(1 − r);  S_∞ = a/(1 − r) when |r| < 1',
    inputs: [
      { id: 'a', label: 'First Term (a)', type: 'number', defaultValue: 12, min: -1e7, max: 1e7, step: 1 },
      { id: 'r', label: 'Common Ratio (r)', type: 'number', defaultValue: 0.5, min: -10, max: 10, step: 0.1 },
      { id: 'n', label: 'Number of Finite Terms (n)', type: 'number', defaultValue: 10, min: 1, max: 500, step: 1 },
    ],
    compute: (n) => {
      if (n.n < 1 || n.n > 500) return { primary: 0, unit: '', label: '', error: 'Terms n ∈ [1, 500] required.' };
      const k = Math.trunc(n.n);
      const sn = Math.abs(n.r - 1) < 1e-12 ? n.a * k : (n.a * (1 - Math.pow(n.r, k))) / (1 - n.r);
      const inf = Math.abs(n.r) < 1 ? fmtNum(n.a / (1 - n.r), 5) : 'Diverges (|r| ≥ 1)';
      return {
        primary: fmtNum(sn, 5),
        unit: `finite sum S_${k}`,
        label: `Sum of First ${k} Terms`,
        secondary: [
          { label: 'Infinite Series Sum (S_∞)', value: inf },
          { label: `${k}-th Term (a_${k})`, value: fmtNum(n.a * Math.pow(n.r, k - 1), 5) },
        ],
        steps: [`S_${k} = ${fmtNum(sn, 5)}; S_∞ = ${inf}.`],
      };
    },
  }),
];
