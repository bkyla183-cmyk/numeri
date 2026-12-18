import type { CalculatorSpec } from '../types';
import { stage1BizTaxPart1Specs } from './bizTaxPart1';
import { stage1BizTaxPart2Specs } from './bizTaxPart2';
import { stage1BizTaxPart3Specs } from './bizTaxPart3';
import { stage1BizTaxPart4Specs } from './bizTaxPart4';

export const stage1BizTaxSpecs: CalculatorSpec[] = [
  ...stage1BizTaxPart1Specs,
  ...stage1BizTaxPart2Specs,
  ...stage1BizTaxPart3Specs,
  ...stage1BizTaxPart4Specs,
];
