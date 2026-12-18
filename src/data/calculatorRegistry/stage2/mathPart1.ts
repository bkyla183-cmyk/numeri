import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2MathPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'scalar-triple-product-parallelepiped-volume-calculator',
    title: '3D Scalar Triple Product a · (b × c) & Parallelepiped Volume Calculator',
    category: 'math',
    formulaDisplay: 'V = |a · (b × c)| = |det([a; b; c])|; Tetrahedron Vol = V / 6',
    inputs: [
      { id: 'ax', label: 'Vector a_x', type: 'number', defaultValue: 3, min: -1e5, max: 1e5, step: 1 },
      { id: 'ay', label: 'Vector a_y', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 1 },
      { id: 'az', label: 'Vector a_z', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'bx', label: 'Vector b_x', type: 'number', defaultValue: 0, min: -1e5, max: 1e5, step: 1 },
      { id: 'by', label: 'Vector b_y', type: 'number', defaultValue: 4, min: -1e5, max: 1e5, step: 1 },
      { id: 'bz', label: 'Vector b_z', type: 'number', defaultValue: 2, min: -1e5, max: 1e5, step: 1 },
      { id: 'cx', label: 'Vector c_x', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'cy', label: 'Vector c_y', type: 'number', defaultValue: 1, min: -1e5, max: 1e5, step: 1 },
      { id: 'cz', label: 'Vector c_z', type: 'number', defaultValue: 5, min: -1e5, max: 1e5, step: 1 },
    ],
    compute: (n) => {
      const bxcz = n.by * n.cz - n.bz * n.cy;
      const bxcy = n.bz * n.cx - n.bx * n.cz;
      const bxcx = n.bx * n.cy - n.by * n.cx;
      const stp = n.ax * bxcz + n.ay * bxcy + n.az * bxcx;
      const vol = Math.abs(stp);
      return {
        primary: fmtNum(vol, 3),
        unit: 'Parallelepiped Volume',
        label: `Signed Triple Product = ${fmtNum(stp, 3)} | Tetrahedron Volume = ${fmtNum(vol / 6, 3)}`,
        secondary: [
          { label: 'Vector Cross Product (b × c)', value: `(${fmtNum(bxcz, 2)}, ${fmtNum(bxcy, 2)}, ${fmtNum(bxcx, 2)})` },
          { label: 'Coplanarity Check', value: vol < 1e-9 ? 'Coplanar (Linearly Dependent)' : 'Non-Coplanar 3D Basis' },
        ],
        steps: [`a·(b×c) = ${fmtNum(stp, 3)} → Volume = ${fmtNum(vol, 3)}.`],
      };
    },
  }),
];
