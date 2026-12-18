import type { CalculatorSpec } from '../types';
import { stage4SciencePart1Specs } from './sciencePart1';
import { stage4SciencePart2Specs } from './sciencePart2';
import { stage4SciencePart3Specs } from './sciencePart3';
import { stage4SciencePart4Specs } from './sciencePart4';

export const stage4ScienceSpecs: CalculatorSpec[] = [
  ...stage4SciencePart1Specs,
  ...stage4SciencePart2Specs,
  ...stage4SciencePart3Specs,
  ...stage4SciencePart4Specs,
];
