import type { CalculatorSpec } from '../types';
import { stage2HealthPart1Specs } from './healthPart1';
import { stage2HealthPart2Specs } from './healthPart2';
import { stage2HealthPart3Specs } from './healthPart3';
import { stage2HealthPart4Specs } from './healthPart4';

export const stage2HealthSpecs: CalculatorSpec[] = [
  ...stage2HealthPart1Specs,
  ...stage2HealthPart2Specs,
  ...stage2HealthPart3Specs,
  ...stage2HealthPart4Specs,
];
