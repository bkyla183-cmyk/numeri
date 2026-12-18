import type { CalculatorSpec } from '../types';
import { stage4BizTaxPart1Specs } from './bizTaxPart1';
import { stage4BizTaxPart2Specs } from './bizTaxPart2';
import { stage4BizTaxPart3Specs } from './bizTaxPart3';
import { stage4BizTaxPart4Specs } from './bizTaxPart4';
import { stage4BizTaxPart5Specs } from './bizTaxPart5';

export const stage4BizTaxSpecs: CalculatorSpec[] = [
  ...stage4BizTaxPart1Specs,
  ...stage4BizTaxPart2Specs,
  ...stage4BizTaxPart3Specs,
  ...stage4BizTaxPart4Specs,
  ...stage4BizTaxPart5Specs,
];
