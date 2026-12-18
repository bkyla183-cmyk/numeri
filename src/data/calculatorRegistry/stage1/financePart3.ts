import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr, invNormalCdf, normalCdf } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';
import { computeBlackScholes } from '../../../engine/kernels/financeKernels';

function solveBondYtm(price: number, face: number, couponRatePct: number, years: number, freq = 2): number | null {
  if (!Number.isFinite(years) || years <= 0 || years > 100 || price <= 0 || face <= 0) return null;
  const n = Math.round(years * freq);
  const c = (face * (couponRatePct / 100)) / freq;
  const pv = (yAnn: number) => {
    const r = yAnn / freq;
    if (Math.abs(r) < 1e-9) return c * n + face;
    const disc = Math.pow(1 + r, -n);
    return c * ((1 - disc) / r) + face * disc;
  };
  let lo = -0.05;
  let hi = 0.5;
  if (pv(lo) < price || pv(hi) > price) return null;
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    if (pv(mid) > price) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

export const stage1FinancePart3Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'tips-inflation-indexed-bond-real-coupon-calculator',
    title: 'TIPS (Treasury Inflation-Protected Securities) Real & Nominal Payout Calculator',
    category: 'finance',
    formulaDisplay: 'Adjusted Principal = Face × (1 + Cum CPI%); Nominal Coupon = Adj Prin × Real Coupon%',
    inputs: [
      { id: 'parFace', label: 'Initial TIPS Face Principal', type: 'number', prefix: '$', defaultValue: 10000, min: 100, max: 1e8, step: 500 },
      { id: 'realCouponPct', label: 'Stated Fixed Real Coupon Rate (%)', type: 'number', suffix: '%', defaultValue: 1.875, min: 0.125, max: 10, step: 0.125 },
      { id: 'avgCpiPct', label: 'Expected Annual CPI Inflation (%)', type: 'number', suffix: '%', defaultValue: 3.1, min: -2, max: 15, step: 0.25 },
      { id: 'years', label: 'Holding Horizon (Years)', type: 'number', suffix: 'yrs', defaultValue: 10, min: 1, max: 30, step: 1 },
    ],
    compute: (n) => {
      if (n.parFace <= 0 || n.years <= 0) return { primary: 0, unit: '', label: '', error: 'Face value and years must be > 0.' };
      const adjPrincipal = n.parFace * Math.pow(1 + n.avgCpiPct / 100, n.years);
      const yrNAnnualCoupon = adjPrincipal * (n.realCouponPct / 100);
      const nominalEquivYld = ((1 + n.realCouponPct / 100) * (1 + n.avgCpiPct / 100) - 1) * 100;
      return {
        primary: fmtNum(adjPrincipal, 0),
        unit: `$ Adjusted Principal (Yr ${n.years})`,
        label: 'Inflation-Indexed TIPS Redemption Principal',
        secondary: [
          { label: `Annual Coupon Income by Year ${n.years}`, value: `$${fmtStr(yrNAnnualCoupon, 2)}/yr` },
          { label: 'Fisher Nominal Equivalent Yield', value: `${fmtNum(nominalEquivYld, 2)}%` },
        ],
        steps: [`$${fmtStr(n.parFace, 0)} × (1 + ${n.avgCpiPct}%)^${n.years} = $${fmtStr(adjPrincipal, 0)} principal.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'cd-ladder-yield-liquidity-average-calculator',
    title: '5-Rung CD Ladder Blended APY & Annual Cash Liquidity Calculator',
    category: 'finance',
    formulaDisplay: 'Blended APY = Avg(Rung₁..Rung₅); Annual Liquidity = Total / 5 + Annual Interest',
    inputs: [
      { id: 'totalDeposit', label: 'Total Capital Split Across 5 CD Rungs', type: 'number', prefix: '$', defaultValue: 100000, min: 500, max: 1e9, step: 5000 },
      { id: 'apy1yr', label: '1-Year Rung APY (%)', type: 'number', suffix: '%', defaultValue: 4.6, min: 0, max: 15, step: 0.1 },
      { id: 'apy2yr', label: '2-Year Rung APY (%)', type: 'number', suffix: '%', defaultValue: 4.4, min: 0, max: 15, step: 0.1 },
      { id: 'apy3yr', label: '3-Year Rung APY (%)', type: 'number', suffix: '%', defaultValue: 4.25, min: 0, max: 15, step: 0.1 },
      { id: 'apy4yr', label: '4-Year Rung APY (%)', type: 'number', suffix: '%', defaultValue: 4.15, min: 0, max: 15, step: 0.1 },
      { id: 'apy5yr', label: '5-Year Rung APY (%)', type: 'number', suffix: '%', defaultValue: 4.1, min: 0, max: 15, step: 0.1 },
    ],
    compute: (n) => {
      if (n.totalDeposit <= 0) return { primary: 0, unit: '', label: '', error: 'Total deposit must be > 0.' };
      const avgApy = (n.apy1yr + n.apy2yr + n.apy3yr + n.apy4yr + n.apy5yr) / 5;
      const perRung = n.totalDeposit / 5;
      const yr1Interest = n.totalDeposit * (avgApy / 100);
      return {
        primary: fmtNum(avgApy, 2),
        unit: '% Blended APY',
        label: 'Equal-Weighted 5-Year CD Ladder Average APY',
        secondary: [
          { label: 'Allocation Per Annual Rung', value: `$${fmtStr(perRung, 0)} maturing every 12 mos` },
          { label: 'Year-1 Total Ladder Interest Earned', value: `$${fmtStr(yr1Interest, 0)}` },
        ],
        steps: [`Average of 5 rungs = ${fmtNum(avgApy, 2)}% APY ($${fmtStr(yr1Interest, 0)}/yr interest).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'covered-call-max-profit-downside-breakeven-calculator',
    title: 'Covered Call Buy-Write Max Profit, Yield & Breakeven Calculator',
    category: 'finance',
    formulaDisplay: 'Breakeven = Stock − Call Credit;  Called Return = (Strike − Stock + Credit) / Net Debit',
    inputs: [
      { id: 'stockPrice', label: 'Stock Purchase Price', type: 'number', prefix: '$', defaultValue: 82, min: 0.5, max: 1e5, step: 1 },
      { id: 'strike', label: 'Short Call Strike Price', type: 'number', prefix: '$', defaultValue: 86, min: 0.5, max: 1e5, step: 1 },
      { id: 'callCredit', label: 'Call Premium Collected ($ / share)', type: 'number', prefix: '$', defaultValue: 2.35, min: 0.01, max: 1e4, step: 0.1 },
      { id: 'daysToExp', label: 'Days Until Expiration', type: 'number', suffix: 'days', defaultValue: 35, min: 1, max: 730, step: 5 },
    ],
    compute: (n) => {
      const netCost = n.stockPrice - n.callCredit;
      if (netCost <= 0 || n.daysToExp <= 0) return { primary: 0, unit: '', label: '', error: 'Net debit and days must be > 0.' };
      const staticRetPct = (n.callCredit / netCost) * 100;
      const calledProfit = n.strike - netCost;
      const calledRetPct = (calledProfit / netCost) * 100;
      const annCalledPct = calledRetPct * (365 / n.daysToExp);
      return {
        primary: fmtNum(calledRetPct, 2),
        unit: '% Max Return',
        label: 'Assigned (Called Away) Return on Capital',
        secondary: [
          { label: 'Downside Breakeven Price', value: `$${fmtNum(netCost, 2)} (${fmtNum((n.callCredit / n.stockPrice) * 100, 1)}% buffer)` },
          { label: 'Static (Unassigned) Yield', value: `${fmtNum(staticRetPct, 2)}%` },
          { label: 'Annualized Called Yield', value: `${fmtNum(annCalledPct, 1)}% / yr` },
        ],
        steps: [`Net cost $${fmtNum(netCost, 2)}; called at $${n.strike} nets $${fmtNum(calledProfit, 2)}/sh (${fmtNum(calledRetPct, 2)}%).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'crypto-impermanent-loss-amm-uniswap-v2-calculator',
    title: 'DeFi AMM Liquidity Pool Impermanent Loss (Uniswap v2) Calculator',
    category: 'finance',
    formulaDisplay: 'IL = (2·√r / (1 + r)) − 1  where r = (1 + ΔP_A) / (1 + ΔP_B)',
    inputs: [
      { id: 'depositUsd', label: 'Initial 50/50 Liquidity Deposit ($)', type: 'number', prefix: '$', defaultValue: 20000, min: 10, max: 1e10, step: 500 },
      { id: 'tokenAChangePct', label: 'Token A Price Change (%)', type: 'number', suffix: '%', defaultValue: 100, min: -95, max: 2000, step: 10 },
      { id: 'tokenBChangePct', label: 'Token B (or Stablecoin) Price Change (%)', type: 'number', suffix: '%', defaultValue: 0, min: -95, max: 2000, step: 10 },
    ],
    compute: (n) => {
      const mA = 1 + n.tokenAChangePct / 100;
      const mB = 1 + n.tokenBChangePct / 100;
      if (mA <= 0 || mB <= 0 || n.depositUsd <= 0) return { primary: 0, unit: '', label: '', error: 'Price multipliers and deposit must remain positive (> -100%).' };
      const r = mA / mB;
      const ilFrac = (2 * Math.sqrt(r)) / (1 + r) - 1;
      const hodlVal = n.depositUsd * 0.5 * (mA + mB);
      const lpVal = hodlVal * (1 + ilFrac);
      const lossUsd = hodlVal - lpVal;
      return {
        primary: fmtNum(ilFrac * 100, 2),
        unit: '% Impermanent Loss',
        label: 'LP Value Divergence vs Holding 50/50 Spot',
        secondary: [
          { label: 'LP Pool Value (Excl. Trading Fees)', value: `$${fmtStr(lpVal, 0)}` },
          { label: 'HODL Spot Value & Dollar Gap', value: `$${fmtStr(hodlVal, 0)} (−$${fmtStr(lossUsd, 0)})` },
        ],
        steps: [`Price ratio r = ${fmtNum(r, 3)} → 2√r/(1+r) − 1 = ${fmtNum(ilFrac * 100, 2)}% impermanent loss.`],
      };
    },
  })
];
