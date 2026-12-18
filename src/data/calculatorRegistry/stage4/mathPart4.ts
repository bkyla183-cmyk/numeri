import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

const binEntropy = (p: number): number => {
  if (p <= 1e-12 || p >= 1 - 1e-12) return 0;
  return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
};

export const stage4MathPart4Specs: CalculatorSpec[] = [];
