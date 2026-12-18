import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

const C_LIGHT = 299792458; // m/s
const H_PLANCK = 6.62607015e-34; // J·s
const E_CHARGE = 1.602176634e-19; // C
const K_BOLTZ = 1.380649e-23; // J/K

export const stage4SciencePart1Specs: CalculatorSpec[] = [];
