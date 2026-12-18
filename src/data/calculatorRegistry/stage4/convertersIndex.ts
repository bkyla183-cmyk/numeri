import type { CalculatorSpec } from '../types';
import { stage4ConvertersPart1Specs } from './convertersPart1';
import { stage4ConvertersPart2Specs } from './convertersPart2';
import { stage4ConvertersPart3Specs } from './convertersPart3';

export const stage4ConverterSpecs: CalculatorSpec[] = [
  ...stage4ConvertersPart1Specs,
  ...stage4ConvertersPart2Specs,
  ...stage4ConvertersPart3Specs,
];
