import type { CalculatorSpec } from '../types';
import { stage2SciencePart1Specs } from './sciencePart1';
import { stage2SciencePart2Specs } from './sciencePart2';
import { stage2SciencePart3Specs } from './sciencePart3';
import { stage2SciencePart4Specs } from './sciencePart4';

export const stage2ScienceSpecs: CalculatorSpec[] = [
  ...stage2SciencePart1Specs,
  ...stage2SciencePart2Specs,
  ...stage2SciencePart3Specs,
  ...stage2SciencePart4Specs,
];
