import type { CalculatorSpec } from '../types';
import { stage3DateTimePart1Specs } from './dateTimePart1';
import { stage3DateTimePart2Specs } from './dateTimePart2';

export const stage3DateTimeSpecs: CalculatorSpec[] = [
  ...stage3DateTimePart1Specs,
  ...stage3DateTimePart2Specs,
];
