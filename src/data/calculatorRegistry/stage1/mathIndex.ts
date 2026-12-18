import type { CalculatorSpec } from '../types';
import { stage1MathPart1Specs } from './mathPart1';
import { stage1MathPart2Specs } from './mathPart2';

export const stage1MathSpecs: CalculatorSpec[] = [
  ...stage1MathPart1Specs,
  ...stage1MathPart2Specs,
];
