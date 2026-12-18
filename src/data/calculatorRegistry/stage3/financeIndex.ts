import type { CalculatorSpec } from '../types';
import { stage3FinancePart1Specs } from './financePart1';
import { stage3FinancePart2Specs } from './financePart2';
import { stage3FinancePart3Specs } from './financePart3';
import { stage3FinancePart4Specs } from './financePart4';
import { stage3FinancePart5Specs } from './financePart5';
import { stage3FinancePart6Specs } from './financePart6';

export const stage3FinanceSpecs: CalculatorSpec[] = [
  ...stage3FinancePart1Specs,
  ...stage3FinancePart2Specs,
  ...stage3FinancePart3Specs,
  ...stage3FinancePart4Specs,
  ...stage3FinancePart5Specs,
  ...stage3FinancePart6Specs,
];
