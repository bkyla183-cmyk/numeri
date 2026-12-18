import type { CalculatorSpec } from '../types';
import { stage4MathPart1Specs } from './mathPart1';
import { stage4MathPart2Specs } from './mathPart2';
import { stage4MathPart3Specs } from './mathPart3';
import { stage4MathPart4Specs } from './mathPart4';

export const stage4MathSpecs: CalculatorSpec[] = [
  ...stage4MathPart1Specs,
  ...stage4MathPart2Specs,
  ...stage4MathPart3Specs,
  ...stage4MathPart4Specs,
];
