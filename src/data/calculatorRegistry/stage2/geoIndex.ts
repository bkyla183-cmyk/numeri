import type { CalculatorSpec } from '../types';
import { stage2GeoPart1Specs } from './geoPart1';
import { stage2GeoPart2Specs } from './geoPart2';
import { stage2GeoPart3Specs } from './geoPart3';

export const stage2GeoSpecs: CalculatorSpec[] = [
  ...stage2GeoPart1Specs,
  ...stage2GeoPart2Specs,
  ...stage2GeoPart3Specs,
];
