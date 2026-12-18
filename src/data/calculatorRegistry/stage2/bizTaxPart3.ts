import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr, normalCdf } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2BizTaxPart3Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'ohlson-o-score-bankruptcy-probability-calculator',
    title: 'Ohlson O-Score Corporate Bankruptcy Probability Calculator',
    category: 'business-tax',
    formulaDisplay: 'P(Distress) = 1 / (1 + e^(−O)), 9-Factor Logistic Credit Score',
    inputs: [
      { id: 'totalAssets', label: 'Total Book Assets ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 250, min: 0.1, max: 1e6, step: 10 },
      { id: 'totalLiab', label: 'Total Liabilities ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 140, min: 0, max: 1e6, step: 10 },
      { id: 'workingCap', label: 'Net Working Capital ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 45, min: -1e5, max: 1e6, step: 5 },
      { id: 'currAssets', label: 'Current Assets ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 95, min: 0.1, max: 1e6, step: 5 },
      { id: 'currLiab', label: 'Current Liabilities ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 50, min: 0.1, max: 1e6, step: 5 },
      { id: 'netIncome', label: 'Current Year Net Income ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 18, min: -1e5, max: 1e6, step: 2 },
      { id: 'prevNetIncome', label: 'Prior Year Net Income ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 14, min: -1e5, max: 1e6, step: 2 },
      { id: 'ffo', label: 'Funds From Operations Pre-Tax ($ Millions)', type: 'number', prefix: '$', suffix: 'M', defaultValue: 28, min: -1e5, max: 1e6, step: 2 },
    ],
    compute: (n) => {
      if (n.totalAssets <= 0 || n.currAssets <= 0 || n.totalLiab < 0) return { primary: 0, unit: '', label: '', error: 'Positive total and current assets required.' };
      const size = Math.log(n.totalAssets / 2.2); // GNP deflator-normalized proxy
      const tlta = n.totalLiab / n.totalAssets;
      const wcta = n.workingCap / n.totalAssets;
      const clca = n.currLiab / n.currAssets;
      const oeneg = n.totalLiab > n.totalAssets ? 1 : 0;
      const nita = n.netIncome / n.totalAssets;
      const futl = n.totalLiab > 0 ? n.ffo / n.totalLiab : 1;
      const intwo = n.netIncome < 0 && n.prevNetIncome < 0 ? 1 : 0;
      const denom = Math.abs(n.netIncome) + Math.abs(n.prevNetIncome);
      const chin = denom > 0 ? (n.netIncome - n.prevNetIncome) / denom : 0;
      const oScore =
        -1.32 -
        0.407 * size +
        6.03 * tlta -
        1.43 * wcta +
        0.0757 * clca -
        2.37 * nita -
        1.83 * futl +
        0.285 * intwo -
        1.72 * oeneg -
        0.521 * chin;
      const prob = (1 / (1 + Math.exp(-Math.max(-30, Math.min(30, oScore))))) * 100;
      return {
        primary: `${fmtNum(prob, 2)}%`,
        unit: '1-Year Distress Probability',
        label: `Ohlson O-Score = ${fmtNum(oScore, 3)} (${oScore > 0.5 ? 'High Risk' : 'Healthy Buffer'})`,
        secondary: [
          { label: 'Raw Logistic O-Score', value: fmtNum(oScore, 3) },
          { label: 'Leverage Ratio (TL / TA)', value: `${fmtNum(tlta * 100, 1)}%` },
          { label: 'FFO / Total Debt Coverage', value: `${fmtNum(futl * 100, 1)}%` },
        ],
        steps: [`O-Score = ${fmtNum(oScore, 3)} → Logistic P = 1/(1+e^(${fmtNum(-oScore, 3)})) = ${fmtNum(prob, 2)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'overhead-absorption-fixed-volume-variance-calculator',
    title: 'Manufacturing Fixed Overhead Spending & Volume Absorption Variance Calculator',
    category: 'business-tax',
    formulaDisplay: 'Spending Var = Budgeted FOH − Actual FOH; Volume Var = (Actual Hrs − Budget Hrs) × Standard FOH Rate',
    inputs: [
      { id: 'budgetFoh', label: 'Budgeted Fixed Manufacturing Overhead ($)', type: 'number', prefix: '$', defaultValue: 360000, min: 0, max: 1e10, step: 10000 },
      { id: 'actualFoh', label: 'Actual Fixed Manufacturing Overhead ($)', type: 'number', prefix: '$', defaultValue: 372000, min: 0, max: 1e10, step: 10000 },
      { id: 'budgetHours', label: 'Denominator Budgeted Machine/Labor Hours', type: 'number', unit: 'hrs', defaultValue: 12000, min: 1, max: 1e8, step: 250 },
      { id: 'stdAllowedHours', label: 'Standard Hours Allowed for Actual Output', type: 'number', unit: 'hrs', defaultValue: 13200, min: 0, max: 1e8, step: 250 },
    ],
    compute: (n) => {
      if (n.budgetHours <= 0) return { primary: 0, unit: '', label: '', error: 'Positive denominator hours required.' };
      const stdRate = n.budgetFoh / n.budgetHours;
      const absorbed = n.stdAllowedHours * stdRate;
      const spendVar = n.budgetFoh - n.actualFoh;
      const volVar = absorbed - n.budgetFoh;
      const totalVar = absorbed - n.actualFoh;
      const fmtV = (v: number) => `${v >= 0 ? '+' : '-'}$${fmtStr(Math.abs(v), 0)} (${v >= 0 ? 'F' : 'U'})`;
      return {
        primary: `${totalVar >= 0 ? '+' : '-'}$${fmtStr(Math.abs(totalVar), 0)}`,
        unit: totalVar >= 0 ? 'Over-Absorbed (Favorable)' : 'Under-Absorbed (Unfavorable)',
        label: `Standard FOH Rate: $${fmtNum(stdRate, 2)}/hr | Absorbed $${fmtStr(absorbed, 0)}`,
        secondary: [
          { label: 'Fixed Overhead Spending Variance', value: fmtV(spendVar) },
          { label: 'Production Volume Absorption Variance', value: fmtV(volVar) },
        ],
        steps: [`Std rate $${fmtNum(stdRate, 2)}/hr × ${n.stdAllowedHours} hrs = $${fmtStr(absorbed, 0)} absorbed vs $${fmtStr(n.actualFoh, 0)} actual.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'zero-based-budgeting-department-envelope-roi-calculator',
    title: 'Zero-Based Budgeting (ZBB) Base-vs-Discretionary Savings & ROI Calculator',
    category: 'business-tax',
    formulaDisplay: 'ZBB Target = Mandatory Baseline + Approved Incremental Decision Packages',
    inputs: [
      { id: 'priorBudget', label: 'Prior-Year Historical Department Budget ($)', type: 'number', prefix: '$', defaultValue: 2400000, min: 1, max: 1e11, step: 50000 },
      { id: 'mandatoryBase', label: 'Zero-Base Minimum Essential Operating Cost ($)', type: 'number', prefix: '$', defaultValue: 1450000, min: 0, max: 1e11, step: 25000 },
      { id: 'approvedPackages', label: 'ROI-Approved Growth Decision Packages ($)', type: 'number', prefix: '$', defaultValue: 520000, min: 0, max: 1e11, step: 25000 },
      { id: 'expectedPkgValue', label: 'Projected Annual Value from Growth Packages ($)', type: 'number', prefix: '$', defaultValue: 1350000, min: 0, max: 1e11, step: 25000 },
    ],
    compute: (n) => {
      const zbbBudget = n.mandatoryBase + n.approvedPackages;
      const savings = n.priorBudget - zbbBudget;
      const savingsPct = n.priorBudget > 0 ? (savings / n.priorBudget) * 100 : 0;
      const pkgRoi = n.approvedPackages > 0 ? ((n.expectedPkgValue - n.approvedPackages) / n.approvedPackages) * 100 : 0;
      return {
        primary: fmtStr(zbbBudget, 0),
        unit: '$ Zero-Based Approved Budget',
        label: `${savings >= 0 ? 'Budget Freed' : 'Net Reinvestment'}: $${fmtStr(Math.abs(savings), 0)} (${fmtNum(Math.abs(savingsPct), 1)}%)`,
        secondary: [
          { label: 'Incremental Package ROI', value: `${fmtNum(pkgRoi, 1)}%` },
          { label: 'Discretionary Share of New Budget', value: `${zbbBudget > 0 ? fmtNum((n.approvedPackages / zbbBudget) * 100, 1) : 0}%` },
        ],
        steps: [`Mandatory $${fmtStr(n.mandatoryBase, 0)} + Approved $${fmtStr(n.approvedPackages, 0)} = $${fmtStr(zbbBudget, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'earnout-expected-payout-probability-pv-calculator',
    title: 'M&A Earnout Expected Payout & Discounted Present Value Calculator',
    category: 'business-tax',
    formulaDisplay: 'PV(Earnout) = [(Max Payout × Achievement Probability)] / (1 + Discount Rate)^Years',
    inputs: [
      { id: 'maxPayout', label: 'Maximum Contractual Earnout Payout ($)', type: 'number', prefix: '$', defaultValue: 8000000, min: 0, max: 1e11, step: 250000 },
      { id: 'probPct', label: 'Probability-Weighted Achievement Likelihood (%)', type: 'number', suffix: '%', defaultValue: 62, min: 0, max: 100, step: 2 },
      { id: 'yearsToPay', label: 'Measurement & Settlement Horizon (Years)', type: 'number', unit: 'yrs', defaultValue: 2.5, min: 0.25, max: 10, step: 0.25 },
      { id: 'discPct', label: 'Counterparty Credit / Risk Discount Rate (%)', type: 'number', suffix: '%', defaultValue: 13.5, min: 0, max: 50, step: 0.5 },
    ],
    compute: (n) => {
      const expectedNominal = n.maxPayout * (n.probPct / 100);
      const pv = expectedNominal / Math.pow(1 + n.discPct / 100, n.yearsToPay);
      return {
        primary: fmtStr(pv, 0),
        unit: '$ ASC 805 Earnout Present Value',
        label: `Expected Undiscounted Payout: $${fmtStr(expectedNominal, 0)} (${fmtNum((pv / Math.max(1, n.maxPayout)) * 100, 1)}% of max)`,
        secondary: [
          { label: 'Time-Value & Credit Discount Haircut', value: `-$${fmtStr(expectedNominal - pv, 0)}` },
          { label: 'Contingent Liability Accretion / Yr', value: `$${fmtStr((expectedNominal - pv) / Math.max(0.25, n.yearsToPay), 0)}/yr` },
        ],
        steps: [`$${fmtStr(expectedNominal, 0)} ÷ (1 + ${n.discPct}%)^${n.yearsToPay} = $${fmtStr(pv, 0)}.`],
      };
    },
  })
];
