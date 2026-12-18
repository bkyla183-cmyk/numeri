import type { CalculatorSpec } from '../types';
import { stage4DateTimePart1Specs } from './dateTimePart1';
import { stage4DateTimePart2Specs } from './dateTimePart2';

export const stage4DateTimeSpecs: CalculatorSpec[] = [
  ...stage4DateTimePart1Specs,
  ...stage4DateTimePart2Specs,
];
