import type { CalculatorSpec } from '../types';
import { fmtNum } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2EducationPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'irt-rasch-1pl-item-response-probability-calculator',
    title: 'Item Response Theory (1PL Rasch / 2PL) Exam Question Probability Calculator',
    category: 'education',
    formulaDisplay: 'P(Correct | θ) = c + (1 − c) / [1 + exp(−a(θ − b))]',
    inputs: [
      { id: 'theta', label: 'Student Ability Logit (θ, −3 to +3)', type: 'number', defaultValue: 1.2, min: -4, max: 4, step: 0.2 },
      { id: 'bDiff', label: 'Item Difficulty Logit (b, −3 to +3)', type: 'number', defaultValue: 0.5, min: -4, max: 4, step: 0.2 },
      { id: 'aDisc', label: 'Item Discrimination (a, 1.0 for pure Rasch 1PL)', type: 'number', defaultValue: 1.4, min: 0.2, max: 3.5, step: 0.1 },
      { id: 'cGuess', label: 'Pseudo-Guessing Parameter (c, 0=open, 0.25=4-choice)', type: 'number', defaultValue: 0, min: 0, max: 0.5, step: 0.05 },
    ],
    compute: (n) => {
      if (n.aDisc <= 0 || n.cGuess < 0 || n.cGuess >= 1) {
        return { primary: 0, unit: '', label: '', error: 'Discrimination a > 0 and guessing 0 ≤ c < 1 required.' };
      }
      const pStar = 1 / (1 + Math.exp(-n.aDisc * (n.theta - n.bDiff)));
      const prob = n.cGuess + (1 - n.cGuess) * pStar;
      // Fisher information for 2PL (c=0) / 3PL
      const info = (n.aDisc * n.aDisc * Math.pow(prob - n.cGuess, 2) * (1 - prob)) / (Math.pow(1 - n.cGuess, 2) * Math.max(1e-9, prob));
      return {
        primary: fmtNum(prob * 100, 1),
        unit: '% chance',
        label: 'Predicted Probability of Correct Response',
        secondary: [
          { label: 'Fisher Item Information I(θ)', value: fmtNum(info, 3) },
          { label: 'Ability−Difficulty Margin (θ − b)', value: `${fmtNum(n.theta - n.bDiff, 2)} logits` },
        ],
      };
    },
  })
];
