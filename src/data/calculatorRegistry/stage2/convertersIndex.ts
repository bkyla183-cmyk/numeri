import type { CalculatorSpec } from '../types';
import { stage2ConverterPart1Specs } from './convertersPart1';
import { stage2ConverterPart2Specs } from './convertersPart2';
import { stage2ConverterPart3Specs } from './convertersPart3';

export const stage2ConverterSpecs: CalculatorSpec[] = [
  ...stage2ConverterPart1Specs,
  ...stage2ConverterPart2Specs,
  ...stage2ConverterPart3Specs,
];
