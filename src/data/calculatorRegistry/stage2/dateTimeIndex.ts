import type { CalculatorSpec } from '../types';
import { stage2DateTimePart1Specs } from './dateTimePart1';
import { stage2DateTimePart2Specs } from './dateTimePart2';

export const stage2DateTimeSpecs: CalculatorSpec[] = [
  ...stage2DateTimePart1Specs,
  ...stage2DateTimePart2Specs,
];
