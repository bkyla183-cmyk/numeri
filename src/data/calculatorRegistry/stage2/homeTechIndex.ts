import type { CalculatorSpec } from '../types';
import { stage2HomeTechPart1Specs } from './homeTechPart1';
import { stage2HomeTechPart2Specs } from './homeTechPart2';
import { stage2HomeTechPart3Specs } from './homeTechPart3';

export const stage2HomeTechSpecs: CalculatorSpec[] = [
  ...stage2HomeTechPart1Specs,
  ...stage2HomeTechPart2Specs,
  ...stage2HomeTechPart3Specs,
];
