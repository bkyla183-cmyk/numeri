import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2MathPart4Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'base-n-repeating-decimal-period-length-calculator',
    title: 'Unit Fraction 1/d Base-10 Non-Repeating Prefix & Repeating Period Length Calculator',
    category: 'math',
    formulaDisplay: '1/d = 0.(prefix)(cycle...); Strip factors of 2 & 5 for prefix, find multiplicative order mod coprime part',
    inputs: [
      { id: 'd', label: 'Positive Denominator d (2 to 5,000)', type: 'number', defaultValue: 7, min: 2, max: 5000, step: 1 },
    ],
    compute: (inp) => {
      const d0 = Math.max(2, Math.min(5000, Math.floor(inp.d)));
      let d = d0, p2 = 0, p5 = 0;
      while (d % 2 === 0) { d /= 2; p2++; }
      while (d % 5 === 0) { d /= 5; p5++; }
      const prefixLen = Math.max(p2, p5);
      let period = 0;
      if (d > 1) {
        let rem = 10 % d;
        period = 1;
        while (rem !== 1 && period <= d) {
          rem = (rem * 10) % d;
          period++;
        }
      }
      return {
        primary: period === 0 ? 'Terminating (0)' : `${period} digits`,
        unit: `Repeating Period of 1/${d0}`,
        label: period === 0 ? `Exact Terminating Decimal (${prefixLen} decimal places)` : `Non-repeating prefix: ${prefixLen} digit(s), then repeats every ${period} digits`,
        secondary: [{ label: 'Full-Reptend Prime Check (Period = d−1)', value: period === d0 - 1 ? 'Yes (Cyclic Number!)' : 'No' }],
        steps: [`1/${d0}: 2^${p2}·5^${p5} gives prefix ${prefixLen}, ord_${d}(10) = ${period}.`],
      };
    },
  })
];
