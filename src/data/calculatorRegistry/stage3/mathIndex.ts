import type { CalculatorSpec } from '../types';
import { stage3MathPart1Specs } from './mathPart1';
import { stage3MathPart2Specs } from './mathPart2';
import { stage3MathPart3Specs } from './mathPart3';
import { stage3MathPart4Specs } from './mathPart4';

export const stage3MathSpecs: CalculatorSpec[] = [
  ...stage3MathPart1Specs,
  ...stage3MathPart2Specs,
  ...stage3MathPart3Specs,
  ...stage3MathPart4Specs,
];
