import type { CalculatorSpec } from '../types';
import { stage1FinancePart1Specs } from './financePart1';
import { stage1FinancePart2Specs } from './financePart2';
import { stage1FinancePart3Specs } from './financePart3';
import { stage1FinancePart4Specs } from './financePart4';

export const stage1FinanceSpecs: CalculatorSpec[] = [
  ...stage1FinancePart1Specs,
  ...stage1FinancePart2Specs,
  ...stage1FinancePart3Specs,
  ...stage1FinancePart4Specs,
];
