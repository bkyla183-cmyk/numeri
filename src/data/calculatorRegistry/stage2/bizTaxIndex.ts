import type { CalculatorSpec } from '../types';
import { stage2BizTaxPart1Specs } from './bizTaxPart1';
import { stage2BizTaxPart2Specs } from './bizTaxPart2';
import { stage2BizTaxPart3Specs } from './bizTaxPart3';
import { stage2BizTaxPart4Specs } from './bizTaxPart4';

export const stage2BizTaxSpecs: CalculatorSpec[] = [
  ...stage2BizTaxPart1Specs,
  ...stage2BizTaxPart2Specs,
  ...stage2BizTaxPart3Specs,
  ...stage2BizTaxPart4Specs,
];
