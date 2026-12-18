import type { CalculatorSpec } from '../types';
import { stage1HealthPart1Specs } from './healthPart1';
import { stage1HealthPart2Specs } from './healthPart2';

export const stage1HealthSpecs: CalculatorSpec[] = [
  ...stage1HealthPart1Specs,
  ...stage1HealthPart2Specs,
];
