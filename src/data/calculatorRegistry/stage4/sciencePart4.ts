import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

const G_CONST = 6.6743e-11; // m^3 kg^-1 s^-2
const M_SUN = 1.98847e30; // kg
const C_LIGHT = 299792458; // m/s
const K_BOLTZ = 1.380649e-23;

export const stage4SciencePart4Specs: CalculatorSpec[] = [];
