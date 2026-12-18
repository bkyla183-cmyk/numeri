import type { CalculatorSpec } from '../types';
import { stage1StatsPart1Specs } from './statsPart1';
import { stage1StatsPart2Specs } from './statsPart2';

export const stage1StatsSpecs: CalculatorSpec[] = [
  ...stage1StatsPart1Specs,
  ...stage1StatsPart2Specs,
];
