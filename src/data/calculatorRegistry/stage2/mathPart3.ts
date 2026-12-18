import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr, gammaLn } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

function erfSafe(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.min(10, Math.abs(x));
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-ax * ax);
  return sign * y;
}

export const stage2MathPart3Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'surface-of-revolution-lateral-area-integral-calculator',
    title: 'Surface Area & Volume of Revolution (Line Segment y = mx + b Around x-Axis) Calculator',
    category: 'math',
    formulaDisplay: 'S = 2π ∫_a^b y √(1 + y′²) dx; V = π ∫_a^b y² dx',
    inputs: [
      { id: 'm', label: 'Slope m in y = mx + b', type: 'number', defaultValue: 0.5, min: -100, max: 100, step: 0.1 },
      { id: 'b', label: 'Intercept b (Ensure y ≥ 0 on [x₁, x₂])', type: 'number', defaultValue: 2, min: 0, max: 1e4, step: 0.5 },
      { id: 'x1', label: 'Interval Start x₁', type: 'number', defaultValue: 0, min: -1e4, max: 1e4, step: 1 },
      { id: 'x2', label: 'Interval End x₂', type: 'number', defaultValue: 6, min: -1e4, max: 1e4, step: 1 },
    ],
    compute: (n) => {
      const y1 = Math.abs(n.m * n.x1 + n.b);
      const y2 = Math.abs(n.m * n.x2 + n.b);
      const dx = Math.abs(n.x2 - n.x1);
      const ds = Math.sqrt(1 + n.m * n.m);
      const surfArea = Math.PI * (y1 + y2) * dx * ds;
      const vol = (Math.PI * dx / 3) * (y1 * y1 + y1 * y2 + y2 * y2);
      return {
        primary: fmtNum(surfArea, 4),
        unit: 'Lateral Surface Area S',
        label: `Enclosed Volume of Revolution V = ${fmtNum(vol, 4)}`,
        secondary: [{ label: 'Endpoint Radii (r₁, r₂)', value: `(${fmtNum(y1, 2)}, ${fmtNum(y2, 2)})` }],
        steps: [`Pappus-Guldinus/Frustum integral across [${n.x1}, ${n.x2}] → S=${fmtNum(surfArea, 4)}, V=${fmtNum(vol, 4)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'parametric-arc-length-curve-speed-calculator',
    title: 'Parametric Curve Arc Length ∫ √(x′² + y′²) dt (Elliptical & Helical Path) Calculator',
    category: 'math',
    formulaDisplay: 'L = ∫_0^T √((−a sin t)² + (b cos t)² + v_z²) dt via 24-Panel Simpson Rule',
    inputs: [
      { id: 'a', label: 'X Semi-Axis a in x = a cos(t)', type: 'number', defaultValue: 5, min: 0, max: 1e5, step: 0.5 },
      { id: 'b', label: 'Y Semi-Axis b in y = b sin(t)', type: 'number', defaultValue: 3, min: 0, max: 1e5, step: 0.5 },
      { id: 'vz', label: 'Helical Pitch Climb Rate v_z (z = v_z · t)', type: 'number', defaultValue: 0, min: -1e4, max: 1e4, step: 0.5 },
      { id: 'tMaxPi', label: 'Angular Span in Multiples of π (e.g. 2 = Full Loop)', type: 'number', unit: 'π rad', defaultValue: 2, min: 0.01, max: 20, step: 0.25 },
    ],
    compute: (n) => {
      const T = Math.max(0.01, Math.min(20, n.tMaxPi)) * Math.PI;
      const N = 48;
      const h = T / N;
      const speed = (t: number) => Math.hypot(-n.a * Math.sin(t), n.b * Math.cos(t), n.vz);
      let s = speed(0) + speed(T);
      for (let i = 1; i < N; i++) s += (i % 2 === 1 ? 4 : 2) * speed(i * h);
      const len = (s * h) / 3;
      return {
        primary: fmtNum(len, 4),
        unit: 'Parametric Arc Length L',
        label: `Evaluated via 48-Panel Simpson Quadrature over [0, ${n.tMaxPi}π]`,
        secondary: [{ label: 'Displacement Straight-Line Chord', value: fmtNum(Math.hypot(n.a * (Math.cos(T) - 1), n.b * Math.sin(T), n.vz * T), 4) }],
        steps: [`Integrated speed √(a²sin²t + b²cos²t + v_z²) over ${n.tMaxPi}π → L = ${fmtNum(len, 4)}.`],
      };
    },
  })
];
