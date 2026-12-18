import type { CalculatorSpec } from '../types';
import { stage4StatsPart1Specs } from './statsPart1';
import { stage4StatsPart2Specs } from './statsPart2';
import { stage4StatsPart3Specs } from './statsPart3';

export const stage4StatsSpecs: CalculatorSpec[] = [
  ...stage4StatsPart1Specs,
  ...stage4StatsPart2Specs,
  ...stage4StatsPart3Specs,
];
