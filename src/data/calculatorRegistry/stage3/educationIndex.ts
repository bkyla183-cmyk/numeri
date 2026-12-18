import type { CalculatorSpec } from '../types';
import { stage3EducationPart1Specs } from './educationPart1';
import { stage3EducationPart2Specs } from './educationPart2';

export const stage3EducationSpecs: CalculatorSpec[] = [
  ...stage3EducationPart1Specs,
  ...stage3EducationPart2Specs,
];
