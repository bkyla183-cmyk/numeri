import type { CalculatorSpec } from '../types';
import { stage3SciencePart1Specs } from './sciencePart1';
import { stage3SciencePart2Specs } from './sciencePart2';
import { stage3SciencePart3Specs } from './sciencePart3';
import { stage3SciencePart4Specs } from './sciencePart4';

export const stage3ScienceSpecs: CalculatorSpec[] = [
  ...stage3SciencePart1Specs,
  ...stage3SciencePart2Specs,
  ...stage3SciencePart3Specs,
  ...stage3SciencePart4Specs,
];
