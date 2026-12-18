import type { CalculatorSpec } from '../types';
import { stage2MathPart1Specs } from './mathPart1';
import { stage2MathPart2Specs } from './mathPart2';
import { stage2MathPart3Specs } from './mathPart3';
import { stage2MathPart4Specs } from './mathPart4';

export const stage2MathSpecs: CalculatorSpec[] = [
  ...stage2MathPart1Specs,
  ...stage2MathPart2Specs,
  ...stage2MathPart3Specs,
  ...stage2MathPart4Specs,
];
