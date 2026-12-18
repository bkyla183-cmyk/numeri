import type { CalculatorSpec } from '../types';
import { stage4EducationPart1Specs } from './educationPart1';
import { stage4EducationPart2Specs } from './educationPart2';

export const stage4EducationSpecs: CalculatorSpec[] = [
  ...stage4EducationPart1Specs,
  ...stage4EducationPart2Specs,
];
