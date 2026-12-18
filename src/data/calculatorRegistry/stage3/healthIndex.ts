import type { CalculatorSpec } from '../types';
import { stage3HealthPart1Specs } from './healthPart1';
import { stage3HealthPart2Specs } from './healthPart2';
import { stage3HealthPart3Specs } from './healthPart3';
import { stage3HealthPart4Specs } from './healthPart4';

export const stage3HealthSpecs: CalculatorSpec[] = [
  ...stage3HealthPart1Specs,
  ...stage3HealthPart2Specs,
  ...stage3HealthPart3Specs,
  ...stage3HealthPart4Specs,
];
