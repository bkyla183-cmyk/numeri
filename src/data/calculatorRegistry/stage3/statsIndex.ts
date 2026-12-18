import type { CalculatorSpec } from '../types';
import { stage3StatsPart1Specs } from './statsPart1';
import { stage3StatsPart2Specs } from './statsPart2';
import { stage3StatsPart3Specs } from './statsPart3';

export const stage3StatsSpecs: CalculatorSpec[] = [
  ...stage3StatsPart1Specs,
  ...stage3StatsPart2Specs,
  ...stage3StatsPart3Specs,
];
