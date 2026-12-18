import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2GeoPart3Specs: CalculatorSpec[] = [

  makeFormulaSpec({
    slug: 'ellipsoid-gaussian-mean-curvature-calculator',
    title: 'Triaxial Ellipsoid Principal, Gaussian & Mean Curvature Calculator',
    category: 'geometry',
    formulaDisplay: 'At tip (a,0,0): κ₁ = a/b², κ₂ = a/c²; Gaussian K = a²/(b²c²); Mean H = ½(κ₁ + κ₂)',
    inputs: [
      { id: 'a', label: 'X Semi-Axis at Evaluation Tip (a)', type: 'number', defaultValue: 5, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'b', label: 'Y Semi-Axis (b)', type: 'number', defaultValue: 3, min: 0.001, max: 1e6, step: 0.5 },
      { id: 'c', label: 'Z Semi-Axis (c)', type: 'number', defaultValue: 2, min: 0.001, max: 1e6, step: 0.5 },
    ],
    compute: (n) => {
      if (n.a <= 0 || n.b <= 0 || n.c <= 0) return { primary: 0, unit: '', label: '', error: 'All three semi-axes must be positive.' };
      const k1 = n.a / (n.b * n.b);
      const k2 = n.a / (n.c * n.c);
      const K = k1 * k2;
      const H = 0.5 * (k1 + k2);
      return {
        primary: fmtNum(K, 5),
        unit: '1/u²',
        label: 'Gaussian Curvature K at Vertex (a,0,0)',
        secondary: [
          { label: 'Principal Curvatures (κ₁, κ₂)', value: `${fmtNum(k1, 4)}, ${fmtNum(k2, 4)}` },
          { label: 'Mean Curvature H', value: fmtNum(H, 4) },
          { label: 'Osculating Radii (1/κ₁, 1/κ₂)', value: `${fmtNum(1 / k1, 4)}, ${fmtNum(1 / k2, 4)}` },
        ],
      };
    },
  })
];
