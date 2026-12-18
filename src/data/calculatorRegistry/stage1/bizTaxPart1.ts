import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1BizTaxPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'interest-coverage-ebit-times-earned-calculator',
    title: 'Interest Coverage Ratio (Times Interest Earned) Calculator',
    category: 'business-tax',
    formulaDisplay: 'ICR = Operating Income (EBIT) / Gross Interest Expense',
    inputs: [
      { id: 'ebit', label: 'Annual Operating Income (EBIT)', type: 'number', prefix: '$', defaultValue: 920000, min: -1e12, max: 1e12, step: 25000 },
      { id: 'da', label: 'Depreciation & Amortization (D&A)', type: 'number', prefix: '$', defaultValue: 180000, min: 0, max: 1e12, step: 10000 },
      { id: 'interestExp', label: 'Annual Interest Expense', type: 'number', prefix: '$', defaultValue: 230000, min: 1, max: 1e12, step: 10000 },
    ],
    compute: (n) => {
      if (n.interestExp <= 0 || n.da < 0) return { primary: 0, unit: '', label: '', error: 'Interest expense must be > 0.' };
      const icr = n.ebit / n.interestExp;
      const ebitdaCov = (n.ebit + n.da) / n.interestExp;
      const tier = icr >= 5 ? 'Strong Investment Grade' : icr >= 2.5 ? 'Adequate Covenant Buffer' : 'Elevated Default Risk';
      return {
        primary: fmtNum(icr, 2),
        unit: '× EBIT Coverage',
        label: `Times Interest Earned (${tier})`,
        secondary: [
          { label: 'EBITDA Interest Coverage', value: `${fmtNum(ebitdaCov, 2)}×` },
          { label: 'Pre-Tax Cushion Above Interest', value: `$${fmtStr(n.ebit - n.interestExp, 0)}` },
        ],
        steps: [`EBIT $${fmtStr(n.ebit, 0)} ÷ Interest $${fmtStr(n.interestExp, 0)} = ${fmtNum(icr, 2)}×.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'debt-service-coverage-dscr-business-loan-calculator',
    title: 'Debt Service Coverage Ratio (DSCR) Commercial Loan Calculator',
    category: 'business-tax',
    formulaDisplay: 'DSCR = Net Operating Income (NOI) / (Annual Principal + Interest)',
    inputs: [
      { id: 'noi', label: 'Annual Net Operating Income (NOI)', type: 'number', prefix: '$', defaultValue: 340000, min: -1e12, max: 1e12, step: 10000 },
      { id: 'annualPrincipal', label: 'Annual Scheduled Principal Repayment', type: 'number', prefix: '$', defaultValue: 110000, min: 0, max: 1e12, step: 5000 },
      { id: 'annualInterest', label: 'Annual Debt Interest Payments', type: 'number', prefix: '$', defaultValue: 145000, min: 1, max: 1e12, step: 5000 },
    ],
    compute: (n) => {
      const tds = n.annualPrincipal + n.annualInterest;
      if (tds <= 0 || n.annualPrincipal < 0 || n.annualInterest < 0) return { primary: 0, unit: '', label: '', error: 'Total debt service must be > 0.' };
      const dscr = n.noi / tds;
      const status = dscr >= 1.25 ? 'Passes Standard 1.25× Lender Covenant' : dscr >= 1.0 ? 'Marginal (Below 1.25× Cushion)' : 'Cash-Flow Deficit (< 1.0×)';
      return {
        primary: fmtNum(dscr, 2),
        unit: '× DSCR',
        label: `Debt Service Coverage (${status})`,
        secondary: [
          { label: 'Total Annual Debt Service', value: `$${fmtStr(tds, 0)}` },
          { label: 'Excess Cash Flow After Debt Service', value: `$${fmtStr(n.noi - tds, 0)}` },
          { label: 'Max Supportable Debt Service @ 1.25×', value: `$${fmtStr(n.noi / 1.25, 0)}` },
        ],
        steps: [`NOI $${fmtStr(n.noi, 0)} ÷ Total Debt Service $${fmtStr(tds, 0)} = ${fmtNum(dscr, 2)}×.`],
      };
    },
  })
];
