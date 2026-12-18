import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  let guard = 0;
  while (y > 0 && guard < 128) {
    const t = x % y;
    x = y;
    y = t;
    guard++;
  }
  return x || 1;
}

export const stage4MathPart2Specs: CalculatorSpec[] = [];
