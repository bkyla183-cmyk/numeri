import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage3FinancePart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'fx-forward-outright-covered-interest-parity-calculator',
    title: 'FX Forward Outright & Covered Interest Parity (CIP) Points Calculator',
    category: 'finance',
    formulaDisplay: 'F = S · [(1 + r_quote · d/360) / (1 + r_base · d/360)]; Swap Points = (F − S) × 10,000',
    inputs: [
      { id: 'spot', label: 'Spot Exchange Rate (Quote per Base)', type: 'number', defaultValue: 1.085, min: 0.0001, max: 100000, step: 0.005 },
      { id: 'rBase', label: 'Base Currency Risk-Free Rate (%)', type: 'number', suffix: '%', defaultValue: 3.25, min: -2, max: 50, step: 0.25 },
      { id: 'rQuote', label: 'Quote Currency Risk-Free Rate (%)', type: 'number', suffix: '%', defaultValue: 4.5, min: -2, max: 50, step: 0.25 },
      { id: 'days', label: 'Forward Settlement Tenor (Days)', type: 'number', unit: 'days', defaultValue: 90, min: 1, max: 3650, step: 30 },
    ],
    compute: (n) => {
      if (n.spot <= 0 || n.days <= 0) return { primary: 0, unit: '', label: '', error: 'Spot rate and days must be positive.' };
      const t = n.days / 360;
      const denom = 1 + (n.rBase / 100) * t;
      if (denom <= 0) return { primary: 0, unit: '', label: '', error: 'Base discount factor must remain positive.' };
      const fwd = n.spot * ((1 + (n.rQuote / 100) * t) / denom);
      const pts = (fwd - n.spot) * 10000;
      const annCarry = ((fwd - n.spot) / n.spot) * (360 / n.days) * 100;
      return {
        primary: fmtNum(fwd, 5),
        unit: 'forward FX rate',
        label: `${n.days}-Day Theoretical FX Forward Rate`,
        secondary: [
          { label: 'FX Forward Swap Points (pips)', value: `${pts >= 0 ? '+' : ''}${fmtNum(pts, 1)} pips` },
          { label: 'Annualized Implied Carry Spread', value: `${fmtNum(annCarry, 2)}%` },
        ],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'currency-carry-trade-leveraged-unhedged-return-calculator',
    title: 'FX Carry Trade Leveraged Interest Differential & Spot Buffer Calculator',
    category: 'finance',
    formulaDisplay: 'Net Carry Return = L · (r_high − r_low) + L · %Spot_Move',
    inputs: [
      { id: 'capital', label: 'Posted Margin Equity (USD)', type: 'number', prefix: '$', defaultValue: 25000, min: 100, max: 1e9, step: 1000 },
      { id: 'leverage', label: 'Notional Leverage Multiple (×)', type: 'number', defaultValue: 5, min: 1, max: 50, step: 1 },
      { id: 'rLong', label: 'Long High-Yield Currency Rate (%)', type: 'number', suffix: '%', defaultValue: 7.5, min: 0, max: 60, step: 0.25 },
      { id: 'rShort', label: 'Short Funding Currency Rate + Markup (%)', type: 'number', suffix: '%', defaultValue: 1.25, min: -2, max: 40, step: 0.25 },
      { id: 'spotMovePct', label: '1-Year Spot FX Change (%)', type: 'number', suffix: '%', defaultValue: -2.0, min: -80, max: 200, step: 0.5 },
    ],
    compute: (n) => {
      if (n.capital <= 0 || n.leverage < 1) return { primary: 0, unit: '', label: '', error: 'Positive capital and leverage ≥ 1 required.' };
      const notional = n.capital * n.leverage;
      const carryIncome = notional * ((n.rLong - n.rShort) / 100);
      const fxPnl = notional * (n.spotMovePct / 100);
      const totalPnl = carryIncome + fxPnl;
      const roe = (totalPnl / n.capital) * 100;
      return {
        primary: fmtStr(totalPnl, 2),
        unit: 'USD annual P&L',
        label: `Total Leveraged Carry Return (${fmtNum(roe, 1)}% ROE)`,
        secondary: [
          { label: 'Annual Interest Carry Income', value: `$${fmtStr(carryIncome, 2)}` },
          { label: 'Spot FX Move Breakeven Cushion', value: `${fmtNum(-(n.rLong - n.rShort), 2)}% drop` },
        ],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'municipal-bond-tax-equivalent-yield-state-exempt-calculator',
    title: 'Municipal Bond Tax-Equivalent Yield (TEY) & NIIT Calculator',
    category: 'finance',
    formulaDisplay: 'TEY = TaxFree_Yield / [1 − (Fed_Rate + NIIT_3.8% + State_Rate)]',
    inputs: [
      { id: 'muniYield', label: 'Tax-Exempt Muni Bond YTM (%)', type: 'number', suffix: '%', defaultValue: 3.85, min: 0.1, max: 20, step: 0.1 },
      { id: 'fedBracket', label: 'Federal Marginal Bracket (%)', type: 'number', suffix: '%', defaultValue: 35, min: 0, max: 45, step: 1 },
      { id: 'stateTax', label: 'In-State Marginal Tax Rate (%)', type: 'number', suffix: '%', defaultValue: 6.5, min: 0, max: 16, step: 0.5 },
      { id: 'niit', label: '3.8% NIIT Applies?', type: 'select', defaultValue: '1', options: [{ value: '1', label: 'Yes (+3.8% NIIT)' }, { value: '0', label: 'No (0%)' }] },
    ],
    compute: (n, raw) => {
      if (n.muniYield <= 0) return { primary: 0, unit: '', label: '', error: 'Municipal yield must be positive.' };
      const niitRate = raw.niit === '1' ? 3.8 : 0;
      const combinedTax = Math.min(0.85, (n.fedBracket + niitRate + n.stateTax) / 100);
      const tey = n.muniYield / (1 - combinedTax);
      const treasuryEquiv = n.muniYield / (1 - Math.min(0.85, (n.fedBracket + niitRate) / 100));
      return {
        primary: fmtNum(tey, 2),
        unit: '% taxable CD/corp eq.',
        label: 'Tax-Equivalent Corporate / CD Yield',
        secondary: [
          { label: 'US Treasury Equivalent Yield', value: `${fmtNum(treasuryEquiv, 2)}%` },
          { label: 'Combined Marginal Tax Rate', value: `${fmtNum(combinedTax * 100, 1)}%` },
        ],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'tips-inflation-indexed-bond-breakeven-real-yield-calculator',
    title: 'TIPS Inflation-Linked Bond Breakeven CPI & Principal Uplift Calculator',
    category: 'finance',
    formulaDisplay: 'Breakeven CPI = [(1 + Nominal_Yield) / (1 + TIPS_Real_Yield)] − 1',
    inputs: [
      { id: 'face', label: 'TIPS Par Face Value ($)', type: 'number', prefix: '$', defaultValue: 10000, min: 100, max: 1e8, step: 1000 },
      { id: 'realCoupon', label: 'TIPS Real Yield (%)', type: 'number', suffix: '%', defaultValue: 2.1, min: -3, max: 12, step: 0.1 },
      { id: 'nomTreasury', label: 'Nominal Treasury Yield (%)', type: 'number', suffix: '%', defaultValue: 4.45, min: 0.1, max: 20, step: 0.1 },
      { id: 'actualCpi', label: 'Expected Annual CPI Inflation (%)', type: 'number', suffix: '%', defaultValue: 2.8, min: -2, max: 25, step: 0.1 },
      { id: 'years', label: 'Holding Horizon (Years)', type: 'number', unit: 'yrs', defaultValue: 10, min: 1, max: 30, step: 1 },
    ],
    compute: (n) => {
      if (n.face <= 0 || n.years <= 0 || 1 + n.realCoupon / 100 <= 0) return { primary: 0, unit: '', label: '', error: 'Valid positive face value and years required.' };
      const breakeven = ((1 + n.nomTreasury / 100) / (1 + n.realCoupon / 100) - 1) * 100;
      const adjPrincipal = n.face * Math.pow(Math.max(0.01, 1 + n.actualCpi / 100), n.years);
      const nomTipsYield = ((1 + n.realCoupon / 100) * (1 + n.actualCpi / 100) - 1) * 100;
      return {
        primary: fmtNum(breakeven, 2),
        unit: '% breakeven CPI',
        label: 'Market Implied Breakeven Inflation Rate',
        secondary: [
          { label: `Adjusted TIPS Principal (${n.years}y)`, value: `$${fmtStr(adjPrincipal, 0)}` },
          { label: 'Projected TIPS Nominal Return', value: `${fmtNum(nomTipsYield, 2)}% vs ${fmtNum(n.nomTreasury, 2)}% nominal` },
        ],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'repo-repurchase-agreement-haircut-overnight-interest-calculator',
    title: 'Treasury Repo Financing Haircut, Advance & Overnight Interest Calculator',
    category: 'finance',
    formulaDisplay: 'Cash Loan = Collateral_MV × (1 − Haircut%); Interest = Cash × Rate × (Days / 360)',
    inputs: [
      { id: 'collMv', label: 'Collateral Market Value ($)', type: 'number', prefix: '$', defaultValue: 10000000, min: 1000, max: 1e11, step: 100000 },
      { id: 'haircutPct', label: 'Initial Margin Haircut (%)', type: 'number', suffix: '%', defaultValue: 2.0, min: 0, max: 60, step: 0.5 },
      { id: 'repoRate', label: 'Annualized Repo Rate (%)', type: 'number', suffix: '%', defaultValue: 4.85, min: 0, max: 30, step: 0.05 },
      { id: 'days', label: 'Term Repo Days', type: 'number', unit: 'days', defaultValue: 14, min: 1, max: 365, step: 1 },
    ],
    compute: (n) => {
      if (n.collMv <= 0 || n.haircutPct < 0 || n.haircutPct >= 100 || n.days < 1) return { primary: 0, unit: '', label: '', error: 'Positive collateral, days ≥ 1, and haircut < 100% required.' };
      const cash = n.collMv * (1 - n.haircutPct / 100);
      const interest = cash * (n.repoRate / 100) * (n.days / 360);
      return {
        primary: fmtStr(interest, 2),
        unit: 'USD repo interest',
        label: `${n.days}-Day Repo Interest (ACT/360)`,
        secondary: [
          { label: 'Initial Cash Funding Advance', value: `$${fmtStr(cash, 2)}` },
          { label: 'Maturity Repurchase Payoff', value: `$${fmtStr(cash + interest, 2)}` },
        ],
      };
    },
  })
];
