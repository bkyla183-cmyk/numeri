import type { CalculationResult } from '../../data/calculatorRegistry/types';
import { calcError, fmtNum, fmtStr, normalCdf, normalPdf } from './common';

export function computeBlackScholes(
  optionType: 'call' | 'put',
  spot: number,
  strike: number,
  years: number,
  ratePct: number,
  volPct: number,
  divYieldPct = 0
): CalculationResult {
  if (spot <= 0 || strike <= 0 || years <= 0 || volPct <= 0 || years > 50 || volPct > 500) {
    return calcError('Spot, strike, years (0–50), and volatility (0–500%) must be positive.');
  }
  const r = ratePct / 100;
  const q = divYieldPct / 100;
  const sigma = volPct / 100;
  const sqrtT = Math.sqrt(years);
  const d1 = (Math.log(spot / strike) + (r - q + 0.5 * sigma * sigma) * years) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;

  const discQ = Math.exp(-q * years);
  const discR = Math.exp(-r * years);

  const price =
    optionType === 'call'
      ? spot * discQ * normalCdf(d1) - strike * discR * normalCdf(d2)
      : strike * discR * normalCdf(-d2) - spot * discQ * normalCdf(-d1);

  const delta = optionType === 'call' ? discQ * normalCdf(d1) : discQ * (normalCdf(d1) - 1);
  const gamma = (discQ * normalPdf(d1)) / (spot * sigma * sqrtT);
  const vegaPer1Pct = (spot * discQ * normalPdf(d1) * sqrtT) / 100;
  const thetaPerDay =
    optionType === 'call'
      ? (-(spot * discQ * normalPdf(d1) * sigma) / (2 * sqrtT) -
          r * strike * discR * normalCdf(d2) +
          q * spot * discQ * normalCdf(d1)) /
        365
      : (-(spot * discQ * normalPdf(d1) * sigma) / (2 * sqrtT) +
          r * strike * discR * normalCdf(-d2) -
          q * spot * discQ * normalCdf(-d1)) /
        365;
  const rhoPer1Pct =
    optionType === 'call'
      ? (strike * years * discR * normalCdf(d2)) / 100
      : (-strike * years * discR * normalCdf(-d2)) / 100;

  return {
    primaryValue: fmtNum(price, 4),
    primaryUnit: '$ / share',
    primaryLabel: `Theoretical ${optionType === 'call' ? 'Call' : 'Put'} Premium`,
    secondaryOutputs: [
      { label: 'Delta (Δ)', value: fmtNum(delta, 4) },
      { label: 'Gamma (Γ)', value: fmtNum(gamma, 4) },
      { label: 'Daily Theta (Θ / day)', value: `$${fmtNum(thetaPerDay, 4)}` },
      { label: 'Vega (per 1% IV)', value: `$${fmtNum(vegaPer1Pct, 4)}` },
      { label: 'Rho (per 1% rate)', value: `$${fmtNum(rhoPer1Pct, 4)}` },
    ],
    steps: [
      `d1 = ${fmtNum(d1, 4)}, d2 = ${fmtNum(d2, 4)}.`,
      `${optionType.toUpperCase()} price = $${fmtNum(price, 4)}; Δ = ${fmtNum(delta, 3)}, Θ = $${fmtNum(thetaPerDay, 4)}/day.`,
    ],
  };
}

export function computeAmortization(
  principal: number,
  annualRatePct: number,
  years: number,
  extraAnnualLump = 0,
  currencySymbol = '$'
): CalculationResult {
  if (principal <= 0 || annualRatePct < 0 || years <= 0 || years > 50 || extraAnnualLump < 0) {
    return calcError(
      'Loan principal and years (1–50) must be positive; rates and extra prepayments non-negative.'
    );
  }
  const n = Math.min(600, Math.max(1, Math.round(years * 12)));
  const r = annualRatePct / 100 / 12;
  const pmt =
    r === 0
      ? principal / n
      : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const stdTotalInt = pmt * n - principal;

  let bal = principal;
  let actualInt = 0;
  let mos = 0;
  while (bal > 0.01 && mos < n) {
    const interest = bal * r;
    const extraThisMo = mos > 0 && mos % 12 === 0 ? extraAnnualLump : 0;
    const pay = Math.min(bal + interest, pmt + extraThisMo);
    actualInt += interest;
    bal = Math.max(0, bal + interest - pay);
    mos++;
  }

  return {
    primaryValue: fmtNum(pmt, 2),
    primaryUnit: `${currencySymbol} / month`,
    primaryLabel: 'Monthly Scheduled P&I Payment',
    secondaryOutputs: [
      { label: 'Total Interest (With Prepay)', value: `${currencySymbol}${fmtStr(actualInt, 0)}` },
      {
        label: 'Interest Saved via Prepayment',
        value: `${currencySymbol}${fmtStr(Math.max(0, stdTotalInt - actualInt), 0)}`,
      },
      { label: 'Actual Payoff Horizon', value: `${fmtNum(mos / 12, 1)} yrs (${mos} mos)` },
    ],
    steps: [
      `Principal ${currencySymbol}${fmtStr(principal, 0)} at ${annualRatePct}% over ${years} yrs → ${currencySymbol}${fmtNum(pmt, 2)}/mo.`,
      `With ${currencySymbol}${fmtStr(extraAnnualLump, 0)}/yr prepay, payoff finishes in ${mos} months.`,
    ],
  };
}

export function solveProgressiveBrackets(
  taxableIncome: number,
  brackets: Array<[span: number, rate: number]>
): { totalTax: number; topRate: number } {
  let remaining = Math.max(0, taxableIncome);
  let totalTax = 0;
  let topRate = brackets[0]?.[1] ?? 0;
  for (const [span, rate] of brackets) {
    if (remaining <= 0) break;
    const slice = span === Infinity ? remaining : Math.min(remaining, span);
    totalTax += slice * rate;
    if (slice > 0) topRate = rate;
    remaining -= slice;
  }
  return { totalTax, topRate };
}

export function solveIrrBisection(
  cashFlows: number[],
  loStart = -0.5,
  hiStart = 2.0
): number | null {
  const npvAt = (r: number) => {
    let s = 0;
    for (let t = 0; t < cashFlows.length; t++) {
      s += cashFlows[t] / Math.pow(1 + r, t);
    }
    return s;
  };
  let lo = loStart;
  let hi = hiStart;
  const fLo = npvAt(lo);
  const fHi = npvAt(hi);
  if (!Number.isFinite(fLo) || !Number.isFinite(fHi) || fLo * fHi > 0) {
    return null;
  }
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    if (npvAt(mid) * npvAt(lo) <= 0) hi = mid;
    else lo = mid;
  }
  return 0.5 * (lo + hi);
}
