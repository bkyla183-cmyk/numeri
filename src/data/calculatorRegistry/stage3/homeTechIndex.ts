import type { CalculatorSpec } from '../types';
import { stage3HomeTechPart1Specs } from './homeTechPart1';
import { stage3HomeTechPart2Specs } from './homeTechPart2';
import { stage3HomeTechPart3Specs } from './homeTechPart3';

export const stage3HomeTechSpecs: CalculatorSpec[] = [
  ...stage3HomeTechPart1Specs,
  ...stage3HomeTechPart2Specs,
  ...stage3HomeTechPart3Specs,
];
