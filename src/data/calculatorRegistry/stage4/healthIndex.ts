import type { CalculatorSpec } from '../types';
import { stage4HealthPart1Specs } from './healthPart1';
import { stage4HealthPart2Specs } from './healthPart2';
import { stage4HealthPart3Specs } from './healthPart3';
import { stage4HealthPart4Specs } from './healthPart4';

export const stage4HealthSpecs: CalculatorSpec[] = [
  ...stage4HealthPart1Specs,
  ...stage4HealthPart2Specs,
  ...stage4HealthPart3Specs,
  ...stage4HealthPart4Specs,
];
