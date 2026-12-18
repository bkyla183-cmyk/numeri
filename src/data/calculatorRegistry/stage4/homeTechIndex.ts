import type { CalculatorSpec } from '../types';
import { stage4HomeTechPart1Specs } from './homeTechPart1';
import { stage4HomeTechPart2Specs } from './homeTechPart2';
import { stage4HomeTechPart3Specs } from './homeTechPart3';

export const stage4HomeTechSpecs: CalculatorSpec[] = [
  ...stage4HomeTechPart1Specs,
  ...stage4HomeTechPart2Specs,
  ...stage4HomeTechPart3Specs,
];
