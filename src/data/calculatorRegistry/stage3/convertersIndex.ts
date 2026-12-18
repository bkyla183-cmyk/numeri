import type { CalculatorSpec } from '../types';
import { stage3ConvertersPart1Specs } from './convertersPart1';
import { stage3ConvertersPart2Specs } from './convertersPart2';
import { stage3ConvertersPart3Specs } from './convertersPart3';

export const stage3ConverterSpecs: CalculatorSpec[] = [
  ...stage3ConvertersPart1Specs,
  ...stage3ConvertersPart2Specs,
  ...stage3ConvertersPart3Specs,
];
