import type { CalculatorSpec } from '../types';
import { stage3BizTaxPart1Specs } from './bizTaxPart1';
import { stage3BizTaxPart2Specs } from './bizTaxPart2';
import { stage3BizTaxPart3Specs } from './bizTaxPart3';
import { stage3BizTaxPart4Specs } from './bizTaxPart4';
import { stage3BizTaxPart5Specs } from './bizTaxPart5';

export const stage3BizTaxSpecs: CalculatorSpec[] = [
  ...stage3BizTaxPart1Specs,
  ...stage3BizTaxPart2Specs,
  ...stage3BizTaxPart3Specs,
  ...stage3BizTaxPart4Specs,
  ...stage3BizTaxPart5Specs,
];
