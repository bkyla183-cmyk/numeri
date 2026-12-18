import type { CalculatorSpec } from '../types';
import { stage3GeoPart1Specs } from './geoPart1';
import { stage3GeoPart2Specs } from './geoPart2';
import { stage3GeoPart3Specs } from './geoPart3';

export const stage3GeoSpecs: CalculatorSpec[] = [
  ...stage3GeoPart1Specs,
  ...stage3GeoPart2Specs,
  ...stage3GeoPart3Specs,
];
