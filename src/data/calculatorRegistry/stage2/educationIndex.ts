import type { CalculatorSpec } from '../types';
import { stage2EducationPart1Specs } from './educationPart1';
import { stage2EducationPart2Specs } from './educationPart2';

export const stage2EducationSpecs: CalculatorSpec[] = [
  ...stage2EducationPart1Specs,
  ...stage2EducationPart2Specs,
];
