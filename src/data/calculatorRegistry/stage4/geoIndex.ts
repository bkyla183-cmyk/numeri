import type { CalculatorSpec } from '../types';
import { stage4GeoPart1Specs } from './geoPart1';
import { stage4GeoPart2Specs } from './geoPart2';
import { stage4GeoPart3Specs } from './geoPart3';

export const stage4GeoSpecs: CalculatorSpec[] = [
  ...stage4GeoPart1Specs,
  ...stage4GeoPart2Specs,
  ...stage4GeoPart3Specs,
];
