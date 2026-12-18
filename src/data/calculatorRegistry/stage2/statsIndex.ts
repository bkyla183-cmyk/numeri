import type { CalculatorSpec } from '../types';
import { stage2StatsPart1Specs } from './statsPart1';
import { stage2StatsPart2Specs } from './statsPart2';
import { stage2StatsPart3Specs } from './statsPart3';

export const stage2StatsSpecs: CalculatorSpec[] = [
  ...stage2StatsPart1Specs,
  ...stage2StatsPart2Specs,
  ...stage2StatsPart3Specs,
];
