import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

const R_GAS = 8.314462618; // J/(mol·K)
const F_FARADAY = 96485.33212; // C/mol

export const stage4SciencePart3Specs: CalculatorSpec[] = [];
