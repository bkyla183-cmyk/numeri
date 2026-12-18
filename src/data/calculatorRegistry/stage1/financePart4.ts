import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1FinancePart4Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'coast-fi-milestone-age-target-calculator',
    title: 'Coast FIRE Milestone Portfolio & Target Age Calculator',
    category: 'finance',
    formulaDisplay: 'Coast FI Target = (Retirement Spend ÷ 0.04 [fixed 4% SWR]) ÷ (1 + Real Return%)^(Retire Age − Current Age)',
    inputs: [
      { id: 'currentAge', label: 'Current Age', type: 'number', suffix: 'yrs', defaultValue: 32, min: 18, max: 75, step: 1 },
      { id: 'retireAge', label: 'Target Full Retirement Age', type: 'number', suffix: 'yrs', defaultValue: 62, min: 30, max: 85, step: 1 },
      { id: 'retireSpend', label: 'Annual Retirement Spending (Today’s $)', type: 'number', prefix: '$', defaultValue: 72000, min: 10000, max: 1e7, step: 2000 },
      { id: 'realReturnPct', label: 'Real After-Inflation Return (%)', type: 'number', suffix: '%', defaultValue: 5.5, min: 1, max: 12, step: 0.25 },
      { id: 'currentInvested', label: 'Current Invested Portfolio', type: 'number', prefix: '$', defaultValue: 280000, min: 0, max: 1e9, step: 10000 },
    ],
    compute: (n) => {
      const yrs = n.retireAge - n.currentAge;
      if (yrs <= 0 || n.retireSpend <= 0) return { primary: 0, unit: '', label: '', error: 'Retirement age must exceed current age.' };
      const fullFi = n.retireSpend / 0.04;
      const coastNeeded = fullFi / Math.pow(1 + n.realReturnPct / 100, yrs);
      const pctDone = (n.currentInvested / coastNeeded) * 100;
      return {
        primary: fmtNum(coastNeeded, 0),
        unit: '$ Coast FIRE Number',
        label: n.currentInvested >= coastNeeded ? 'Coast FIRE Achieved! ($0 Further Savings Needed)' : `Coast FIRE Progress (${fmtNum(pctDone, 1)}% Funded)`,
        secondary: [
          { label: 'Full Age-' + n.retireAge + ' FI Target (4% SWR)', value: `$${fmtStr(fullFi, 0)}` },
          { label: 'Projected Value of Current Savings Alone', value: `$${fmtStr(n.currentInvested * Math.pow(1 + n.realReturnPct / 100, yrs), 0)}` },
        ],
        steps: [`$${fmtStr(fullFi, 0)} ÷ (1 + ${n.realReturnPct}%)^${yrs} = $${fmtStr(coastNeeded, 0)} Coast FI target.`],
      };
    },
  })
];
