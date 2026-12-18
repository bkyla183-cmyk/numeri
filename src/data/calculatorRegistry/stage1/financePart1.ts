import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';
import { computeAmortization, solveIrrBisection } from '../../../engine/kernels/financeKernels';

function pmtMonthly(principal: number, annualPct: number, months: number): number {
  const r = annualPct / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

export const stage1FinancePart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'mortgage-2-1-buydown-payment-schedule-calculator',
    title: 'Mortgage 2-1 Temporary Rate Buydown Payment & Seller Credit Calculator',
    category: 'finance',
    formulaDisplay: 'Yr1 Rate = Note − 2%; Yr2 Rate = Note − 1%; Escrow = 12×(Diff₁ + Diff₂)',
    inputs: [
      { id: 'loanAmount', label: 'Mortgage Principal Amount', type: 'number', prefix: '$', defaultValue: 450000, min: 1000, max: 1e8, step: 5000 },
      { id: 'noteRate', label: 'Permanent 30-Yr Note Rate (%)', type: 'number', suffix: '%', defaultValue: 6.75, min: 2.1, max: 20, step: 0.125 },
      { id: 'termYears', label: 'Amortization Term (Years)', type: 'number', suffix: 'yrs', defaultValue: 30, min: 5, max: 40, step: 5 },
    ],
    compute: (n) => {
      if (n.loanAmount <= 0 || n.noteRate <= 2 || n.termYears <= 0) return { primary: 0, unit: '', label: '', error: 'Loan > 0 and note rate > 2% required.' };
      const mos = Math.round(n.termYears * 12);
      const pmtFull = pmtMonthly(n.loanAmount, n.noteRate, mos);
      const pmtY1 = pmtMonthly(n.loanAmount, n.noteRate - 2, mos);
      const pmtY2 = pmtMonthly(n.loanAmount, n.noteRate - 1, mos);
      const subsidy = 12 * (pmtFull - pmtY1) + 12 * (pmtFull - pmtY2);
      return {
        primary: fmtNum(pmtY1, 2),
        unit: '$ / mo (Year 1)',
        label: 'Year-1 Buydown Monthly P&I Payment',
        secondary: [
          { label: `Year-2 Payment (${fmtNum(n.noteRate - 1, 3)}%)`, value: `$${fmtStr(pmtY2, 2)}/mo` },
          { label: `Year 3–${n.termYears} Full Payment (${n.noteRate}%)`, value: `$${fmtStr(pmtFull, 2)}/mo` },
          { label: 'Required Seller / Lender Escrow Credit', value: `$${fmtStr(subsidy, 0)} (${fmtNum((subsidy / n.loanAmount) * 100, 2)}% of loan)` },
        ],
        steps: [`Yr1 P&I $${fmtNum(pmtY1, 2)}/mo; Yr2 $${fmtNum(pmtY2, 2)}/mo; Full $${fmtNum(pmtFull, 2)}/mo; Subsidy = $${fmtStr(subsidy, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'mortgage-discount-points-breakeven-months-calculator',
    title: 'Mortgage Discount Points Buy-Down Breakeven Months Calculator',
    category: 'finance',
    formulaDisplay: 'Breakeven Months = (Points% × Loan) / (Base Monthly P&I − Reduced P&I)',
    inputs: [
      { id: 'loan', label: 'Mortgage Principal', type: 'number', prefix: '$', defaultValue: 400000, min: 1000, max: 1e8, step: 5000 },
      { id: 'baseRate', label: 'Par Mortgage Rate (0 Points)', type: 'number', suffix: '%', defaultValue: 6.75, min: 0.5, max: 20, step: 0.125 },
      { id: 'boughtRate', label: 'Bought-Down Rate (%)', type: 'number', suffix: '%', defaultValue: 6.25, min: 0.25, max: 20, step: 0.125 },
      { id: 'pointsCostPct', label: 'Discount Points Fee (% of Loan)', type: 'number', suffix: '%', defaultValue: 1.5, min: 0.1, max: 6, step: 0.25 },
      { id: 'termYrs', label: 'Loan Term (Years)', type: 'number', suffix: 'yrs', defaultValue: 30, min: 5, max: 40, step: 5 },
    ],
    compute: (n) => {
      if (n.loan <= 0 || n.boughtRate >= n.baseRate || n.termYrs <= 0) return { primary: 0, unit: '', label: '', error: 'Bought-down rate must be lower than par rate.' };
      const mos = Math.round(n.termYrs * 12);
      const pBase = pmtMonthly(n.loan, n.baseRate, mos);
      const pLow = pmtMonthly(n.loan, n.boughtRate, mos);
      const moSave = pBase - pLow;
      const upfront = n.loan * (n.pointsCostPct / 100);
      const beMos = Math.ceil(upfront / moSave);
      return {
        primary: String(beMos),
        unit: 'months to break even',
        label: `Points Payback Period (${fmtNum(beMos / 12, 1)} Years)`,
        secondary: [
          { label: 'Upfront Discount Points Fee', value: `$${fmtStr(upfront, 0)}` },
          { label: 'Monthly P&I Savings', value: `$${fmtNum(moSave, 2)}/mo` },
          { label: '7-Year Net Undiscounted Savings', value: `$${fmtStr(moSave * 84 - upfront, 0)}` },
        ],
        steps: [`Upfront $${fmtStr(upfront, 0)} ÷ $${fmtNum(moSave, 2)}/mo savings = ${beMos} months.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'piti-escrow-monthly-housing-payment-calculator',
    title: 'Full PITI + HOA + PMI Monthly Housing Escrow Calculator',
    category: 'finance',
    formulaDisplay: 'Total Payment = Monthly P&I + Tax/12 + Insurance/12 + PMI + HOA',
    inputs: [
      { id: 'homePrice', label: 'Property Purchase Price', type: 'number', prefix: '$', defaultValue: 500000, min: 10000, max: 1e8, step: 10000 },
      { id: 'downPct', label: 'Down Payment (%)', type: 'number', suffix: '%', defaultValue: 15, min: 0, max: 95, step: 1 },
      { id: 'ratePct', label: '30-Year Mortgage Interest Rate', type: 'number', suffix: '%', defaultValue: 6.5, min: 0.5, max: 20, step: 0.125 },
      { id: 'annualTax', label: 'Annual Property Taxes', type: 'number', prefix: '$', defaultValue: 6000, min: 0, max: 500000, step: 250 },
      { id: 'annualIns', label: 'Annual Homeowners Insurance', type: 'number', prefix: '$', defaultValue: 1800, min: 0, max: 100000, step: 100 },
      { id: 'pmiRatePct', label: 'Annual PMI Rate (0% if ≥ 20% Down)', type: 'number', suffix: '%', defaultValue: 0.55, min: 0, max: 3, step: 0.05 },
      { id: 'monthlyHoa', label: 'Monthly HOA / Condo Dues', type: 'number', prefix: '$', defaultValue: 120, min: 0, max: 10000, step: 20 },
    ],
    compute: (n) => {
      if (n.homePrice <= 0 || n.downPct < 0 || n.downPct >= 100) return { primary: 0, unit: '', label: '', error: 'Home price > 0 and down payment 0–99% required.' };
      const loan = n.homePrice * (1 - n.downPct / 100);
      const pi = pmtMonthly(loan, n.ratePct, 360);
      const escrow = (n.annualTax + n.annualIns) / 12;
      const pmi = n.downPct >= 20 ? 0 : (loan * (n.pmiRatePct / 100)) / 12;
      const total = pi + escrow + pmi + n.monthlyHoa;
      return {
        primary: fmtNum(total, 2),
        unit: '$ / month All-In',
        label: 'Total Monthly Housing Outflow (PITI + HOA)',
        secondary: [
          { label: 'Principal & Interest (P&I)', value: `$${fmtStr(pi, 2)}` },
          { label: 'Monthly Property Tax + Ins Escrow', value: `$${fmtStr(escrow, 2)}` },
          { label: 'Monthly PMI + HOA', value: `$${fmtStr(pmi + n.monthlyHoa, 2)}` },
        ],
        steps: [`Loan $${fmtStr(loan, 0)} → P&I $${fmtNum(pi, 2)} + Escrow $${fmtNum(escrow, 2)} + PMI/HOA $${fmtNum(pmi + n.monthlyHoa, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'mortgage-recast-lump-sum-payment-reduction-calculator',
    title: 'Mortgage Recast Lump-Sum Payment Reduction Calculator',
    category: 'finance',
    formulaDisplay: 'New Monthly P&I = Amortize(Current Balance − Lump Sum, Same Rate, Remaining Months)  |  Net Interest Saved = ΔInterest − Recast Fee',
    inputs: [
      { id: 'currentBalance', label: 'Current Mortgage Principal Balance', type: 'number', prefix: '$', defaultValue: 360000, min: 1000, max: 1e8, step: 5000 },
      { id: 'ratePct', label: 'Existing Mortgage Interest Rate', type: 'number', suffix: '%', defaultValue: 6.25, min: 0.5, max: 20, step: 0.125 },
      { id: 'remainingYears', label: 'Remaining Amortization Years', type: 'number', suffix: 'yrs', defaultValue: 26, min: 1, max: 40, step: 1 },
      { id: 'lumpSum', label: 'One-Time Principal Curtailment Paid', type: 'number', prefix: '$', defaultValue: 60000, min: 1000, max: 1e8, step: 5000 },
      { id: 'recastFee', label: 'Servicer Recast Admin Fee', type: 'number', prefix: '$', defaultValue: 300, min: 0, max: 5000, step: 50 },
    ],
    compute: (n) => {
      if (n.lumpSum >= n.currentBalance || n.remainingYears <= 0) return { primary: 0, unit: '', label: '', error: 'Lump sum must be less than current mortgage balance.' };
      const mos = Math.round(n.remainingYears * 12);
      const oldPmt = pmtMonthly(n.currentBalance, n.ratePct, mos);
      const newBal = n.currentBalance - n.lumpSum;
      const newPmt = pmtMonthly(newBal, n.ratePct, mos);
      const moDrop = oldPmt - newPmt;
      const intSaved = oldPmt * mos - n.currentBalance - (newPmt * mos - newBal);
      return {
        primary: fmtNum(newPmt, 2),
        unit: '$ / mo Recast P&I',
        label: 'New Reduced Monthly P&I Payment',
        secondary: [
          { label: 'Monthly Cash Flow Relief', value: `$${fmtNum(moDrop, 2)}/mo (from $${fmtNum(oldPmt, 2)})` },
          { label: 'Remaining Lifetime Interest Saved', value: `$${fmtStr(intSaved - n.recastFee, 0)}` },
        ],
        steps: [`Re-amortizing $${fmtStr(newBal, 0)} over ${mos} mos lowers payment by $${fmtNum(moDrop, 2)}/mo.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'jumbo-vs-conforming-mortgage-payment-calculator',
    title: 'Jumbo Loan vs Conforming + 80/10/10 Piggyback HELOC Calculator',
    category: 'finance',
    formulaDisplay: 'Compare Blended (80% Conforming 1st + 10% HELOC 2nd) vs Single 90% Jumbo',
    inputs: [
      { id: 'homePrice', label: 'Home Purchase Price', type: 'number', prefix: '$', defaultValue: 1050000, min: 100000, max: 1e8, step: 25000 },
      { id: 'downPct', label: 'Cash Down Payment (%)', type: 'number', suffix: '%', defaultValue: 10, min: 5, max: 30, step: 5 },
      { id: 'jumboRate', label: 'Single Jumbo Loan Rate (%)', type: 'number', suffix: '%', defaultValue: 6.95, min: 1, max: 20, step: 0.125 },
      { id: 'confRate', label: 'Conforming 1st Mortgage Rate (%)', type: 'number', suffix: '%', defaultValue: 6.45, min: 1, max: 20, step: 0.125 },
      { id: 'helocRate', label: 'Piggyback 2nd Lien HELOC Rate (%)', type: 'number', suffix: '%', defaultValue: 8.75, min: 1, max: 25, step: 0.25 },
    ],
    compute: (n) => {
      if (n.homePrice <= 0 || n.downPct >= 20) return { primary: 0, unit: '', label: '', error: 'Use down payment < 20% to evaluate 80% 1st + piggyback 2nd structure.' };
      const jumboLoan = n.homePrice * (1 - n.downPct / 100);
      const jumboPmt = pmtMonthly(jumboLoan, n.jumboRate, 360);
      const firstLoan = n.homePrice * 0.8;
      const secondLoan = Math.max(0, jumboLoan - firstLoan);
      const firstPmt = pmtMonthly(firstLoan, n.confRate, 360);
      const secondPmt = (secondLoan * (n.helocRate / 100)) / 12;
      const piggyTotal = firstPmt + secondPmt;
      const diff = jumboPmt - piggyTotal;
      return {
        primary: fmtNum(piggyTotal, 2),
        unit: '$ / mo Piggyback',
        label: diff >= 0 ? `Piggyback Saves $${fmtNum(diff, 0)}/mo vs Jumbo` : `Single Jumbo Saves $${fmtNum(-diff, 0)}/mo`,
        secondary: [
          { label: 'Single Jumbo Monthly P&I', value: `$${fmtStr(jumboPmt, 2)}/mo` },
          { label: '80% Conforming 1st + IO 2nd Breakdown', value: `$${fmtStr(firstPmt, 0)} + $${fmtStr(secondPmt, 0)}` },
        ],
        steps: [`Jumbo $${fmtNum(jumboPmt, 2)}/mo vs 80% Conforming + HELOC $${fmtNum(piggyTotal, 2)}/mo.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'interest-only-mortgage-balloon-reset-calculator',
    title: 'Interest-Only (IO) Mortgage & Amortization Reset Shock Calculator',
    category: 'finance',
    formulaDisplay: 'IO Payment = Principal × r;  Reset Payment = Amortize(P, r, Term − IO Months)',
    inputs: [
      { id: 'principal', label: 'Loan Principal Amount', type: 'number', prefix: '$', defaultValue: 600000, min: 1000, max: 1e8, step: 10000 },
      { id: 'ratePct', label: 'Annual Interest Rate', type: 'number', suffix: '%', defaultValue: 6.5, min: 0.5, max: 20, step: 0.125 },
      { id: 'totalYears', label: 'Total Loan Term (Years)', type: 'number', suffix: 'yrs', defaultValue: 30, min: 10, max: 40, step: 5 },
      { id: 'ioYears', label: 'Interest-Only Period (Years)', type: 'number', suffix: 'yrs', defaultValue: 10, min: 1, max: 15, step: 1 },
    ],
    compute: (n) => {
      if (n.ioYears >= n.totalYears || n.principal <= 0) return { primary: 0, unit: '', label: '', error: 'IO years must be strictly less than total loan years.' };
      const ioPmt = (n.principal * (n.ratePct / 100)) / 12;
      const remMos = Math.round((n.totalYears - n.ioYears) * 12);
      const resetPmt = pmtMonthly(n.principal, n.ratePct, remMos);
      const shockPct = ((resetPmt - ioPmt) / Math.max(1, ioPmt)) * 100;
      return {
        primary: fmtNum(resetPmt, 2),
        unit: '$ / mo Reset P&I',
        label: `Payment Shock After Year ${n.ioYears} (+${fmtNum(shockPct, 1)}%)`,
        secondary: [
          { label: `Years 1–${n.ioYears} Interest-Only Payment`, value: `$${fmtStr(ioPmt, 2)}/mo` },
          { label: 'Monthly Payment Jump at Reset', value: `+$${fmtStr(resetPmt - ioPmt, 2)}/mo` },
        ],
        steps: [`IO = $${fmtNum(ioPmt, 2)}/mo; remaining ${n.totalYears - n.ioYears} yrs amortizes $${fmtStr(n.principal, 0)} at $${fmtNum(resetPmt, 2)}/mo.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'mortgage-assumption-blended-rate-equity-gap-calculator',
    title: 'Assumable Mortgage Blended Interest Rate & 2nd-Lien Calculator',
    category: 'finance',
    formulaDisplay: 'Blended Rate = (Assumed Bal × Rate₁ + 2nd Lien × Rate₂) / Total Debt',
    inputs: [
      { id: 'purchasePrice', label: 'Home Purchase Price', type: 'number', prefix: '$', defaultValue: 550000, min: 10000, max: 1e8, step: 10000 },
      { id: 'downCash', label: 'Buyer Cash Down Payment', type: 'number', prefix: '$', defaultValue: 80000, min: 0, max: 1e8, step: 5000 },
      { id: 'assumedBal', label: 'Assumable Seller Mortgage Balance', type: 'number', prefix: '$', defaultValue: 340000, min: 1000, max: 1e8, step: 5000 },
      { id: 'assumedRate', label: 'Assumable Mortgage Rate (%)', type: 'number', suffix: '%', defaultValue: 3.125, min: 0.5, max: 15, step: 0.125 },
      { id: 'secondRate', label: 'Gap 2nd Mortgage / HELOC Rate (%)', type: 'number', suffix: '%', defaultValue: 8.5, min: 1, max: 25, step: 0.25 },
      { id: 'marketRate', label: 'Today’s New 30-Yr Market Rate (%)', type: 'number', suffix: '%', defaultValue: 6.75, min: 1, max: 20, step: 0.125 },
    ],
    compute: (n) => {
      const totalNeeded = n.purchasePrice - n.downCash;
      if (totalNeeded <= n.assumedBal || n.assumedBal <= 0) return { primary: 0, unit: '', label: '', error: 'Purchase price minus cash down must exceed assumed balance.' };
      const gapLoan = totalNeeded - n.assumedBal;
      const blended = (n.assumedBal * n.assumedRate + gapLoan * n.secondRate) / totalNeeded;
      const pmtAssumed = pmtMonthly(n.assumedBal, n.assumedRate, 300);
      const pmtGap = pmtMonthly(gapLoan, n.secondRate, 180);
      const pmtMarket = pmtMonthly(totalNeeded, n.marketRate, 360);
      return {
        primary: fmtNum(blended, 3),
        unit: '% Blended Rate',
        label: 'Weighted Blended Debt Cost vs New Market Loan',
        secondary: [
          { label: 'Required Gap 2nd-Lien Loan', value: `$${fmtStr(gapLoan, 0)}` },
          { label: 'Combined Assumed + Gap Monthly P&I', value: `$${fmtStr(pmtAssumed + pmtGap, 0)}/mo` },
          { label: `New 30-Yr Single Loan at ${n.marketRate}%`, value: `$${fmtStr(pmtMarket, 0)}/mo` },
        ],
        steps: [`$${fmtStr(n.assumedBal, 0)} @ ${n.assumedRate}% + $${fmtStr(gapLoan, 0)} @ ${n.secondRate}% = ${fmtNum(blended, 3)}% blended.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'commercial-balloon-mortgage-dscr-refinance-calculator',
    title: 'Commercial Mortgage Balloon Balance & Refinance Stress Calculator',
    category: 'finance',
    formulaDisplay: 'Balloon(k) = P·[(1+r)^N − (1+r)^k] / [(1+r)^N − 1]',
    inputs: [
      { id: 'loan', label: 'Commercial Mortgage Principal', type: 'number', prefix: '$', defaultValue: 2500000, min: 10000, max: 1e9, step: 50000 },
      { id: 'initRate', label: 'Initial Note Rate (%)', type: 'number', suffix: '%', defaultValue: 6.25, min: 0.5, max: 20, step: 0.125 },
      { id: 'amortYrs', label: 'Amortization Schedule (Years)', type: 'number', suffix: 'yrs', defaultValue: 25, min: 5, max: 40, step: 5 },
      { id: 'balloonYrs', label: 'Balloon Maturity Term (Years)', type: 'number', suffix: 'yrs', defaultValue: 7, min: 1, max: 20, step: 1 },
      { id: 'refiStressRate', label: 'Projected Refinance Rate at Balloon (%)', type: 'number', suffix: '%', defaultValue: 7.5, min: 1, max: 25, step: 0.25 },
    ],
    compute: (n) => {
      if (n.balloonYrs >= n.amortYrs || n.loan <= 0) return { primary: 0, unit: '', label: '', error: 'Balloon maturity must be shorter than amortization term.' };
      const r = n.initRate / 100 / 12;
      const N = Math.round(n.amortYrs * 12);
      const k = Math.round(n.balloonYrs * 12);
      const pmt = pmtMonthly(n.loan, n.initRate, N);
      const balloon = r === 0 ? n.loan * (1 - k / N) : n.loan * ((Math.pow(1 + r, N) - Math.pow(1 + r, k)) / (Math.pow(1 + r, N) - 1));
      const newPmt = pmtMonthly(balloon, n.refiStressRate, N - k);
      return {
        primary: fmtNum(balloon, 0),
        unit: '$ Balloon Payoff',
        label: `Unpaid Principal Balance Due at Year ${n.balloonYrs}`,
        secondary: [
          { label: 'Initial Monthly P&I Payment', value: `$${fmtStr(pmt, 2)}/mo` },
          { label: 'Principal Paid Down Before Balloon', value: `$${fmtStr(n.loan - balloon, 0)}` },
          { label: `Stressed Refinance Payment @ ${n.refiStressRate}%`, value: `$${fmtStr(newPmt, 2)}/mo` },
        ],
        steps: [`After ${k} mos of ${N}-mo amort, remaining balloon = $${fmtStr(balloon, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'construction-to-permanent-draw-interest-calculator',
    title: 'Construction-to-Permanent Loan Draw Interest & Conversion Calculator',
    category: 'finance',
    formulaDisplay: 'Draw Interest ≈ (Total Budget × Avg Draw Utilization%) × Rate × (Months / 12)',
    inputs: [
      { id: 'constBudget', label: 'Total Construction Loan Amount', type: 'number', prefix: '$', defaultValue: 650000, min: 10000, max: 1e9, step: 25000 },
      { id: 'constMonths', label: 'Build Duration (Months)', type: 'number', suffix: 'mos', defaultValue: 11, min: 1, max: 36, step: 1 },
      { id: 'constRate', label: 'Construction Phase Interest Rate (%)', type: 'number', suffix: '%', defaultValue: 8.25, min: 1, max: 25, step: 0.25 },
      { id: 'avgUtilPct', label: 'Average Draw Balance Utilization (%)', type: 'number', suffix: '%', defaultValue: 55, min: 20, max: 100, step: 5 },
      { id: 'permRate', label: 'Permanent 30-Yr Takeout Rate (%)', type: 'number', suffix: '%', defaultValue: 6.5, min: 1, max: 20, step: 0.125 },
    ],
    compute: (n) => {
      if (n.constBudget <= 0 || n.constMonths <= 0) return { primary: 0, unit: '', label: '', error: 'Budget and duration must be > 0.' };
      const avgBal = n.constBudget * (n.avgUtilPct / 100);
      const totalConstInt = avgBal * (n.constRate / 100) * (n.constMonths / 12);
      const permPmt = pmtMonthly(n.constBudget, n.permRate, 360);
      return {
        primary: fmtNum(totalConstInt, 0),
        unit: '$ Build Phase Interest',
        label: 'Estimated Interest Paid During Construction Draws',
        secondary: [
          { label: 'Average Monthly Interest Carry', value: `$${fmtStr(totalConstInt / n.constMonths, 0)}/mo` },
          { label: 'Post-Completion Permanent P&I', value: `$${fmtStr(permPmt, 2)}/mo` },
        ],
        steps: [`Avg drawn balance $${fmtStr(avgBal, 0)} × ${n.constRate}% × (${n.constMonths}/12) = $${fmtStr(totalConstInt, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'seller-financing-wraparound-note-yield-calculator',
    title: 'Seller Financing Carryback Note & Cash-Flow Yield Calculator',
    category: 'finance',
    formulaDisplay: 'Note Payment = Amort(Financed Bal, Note Rate, Amort Yrs); Balloon at Term',
    inputs: [
      { id: 'salePrice', label: 'Agreed Sale Price', type: 'number', prefix: '$', defaultValue: 480000, min: 10000, max: 1e9, step: 10000 },
      { id: 'buyerDown', label: 'Buyer Down Payment Cash', type: 'number', prefix: '$', defaultValue: 96000, min: 0, max: 1e9, step: 5000 },
      { id: 'noteRate', label: 'Seller Note Interest Rate (%)', type: 'number', suffix: '%', defaultValue: 7.25, min: 0, max: 25, step: 0.25 },
      { id: 'amortYrs', label: 'Amortization Schedule (Years)', type: 'number', suffix: 'yrs', defaultValue: 30, min: 5, max: 40, step: 5 },
      { id: 'balloonYrs', label: 'Note Balloon Payoff Year', type: 'number', suffix: 'yrs', defaultValue: 5, min: 1, max: 30, step: 1 },
    ],
    compute: (n) => {
      const noteAmt = n.salePrice - n.buyerDown;
      if (noteAmt <= 0 || n.balloonYrs > n.amortYrs) return { primary: 0, unit: '', label: '', error: 'Financed note > 0 and balloon ≤ amortization term required.' };
      const r = n.noteRate / 100 / 12;
      const N = Math.round(n.amortYrs * 12);
      const k = Math.round(n.balloonYrs * 12);
      const pmt = pmtMonthly(noteAmt, n.noteRate, N);
      const balloon = r === 0 ? noteAmt * (1 - k / N) : noteAmt * ((Math.pow(1 + r, N) - Math.pow(1 + r, k)) / (Math.pow(1 + r, N) - 1));
      const intEarned = pmt * k - (noteAmt - balloon);
      return {
        primary: fmtNum(pmt, 2),
        unit: '$ / mo Note Income',
        label: 'Monthly Seller Note Cash Flow Received',
        secondary: [
          { label: `Balloon Payoff Received at Yr ${n.balloonYrs}`, value: `$${fmtStr(balloon, 0)}` },
          { label: 'Total Note Interest Collected', value: `$${fmtStr(intEarned, 0)}` },
        ],
        steps: [`Seller finances $${fmtStr(noteAmt, 0)} at ${n.noteRate}% → $${fmtNum(pmt, 2)}/mo + $${fmtStr(balloon, 0)} balloon.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'rent-to-own-lease-option-credit-calculator',
    title: 'Rent-to-Own Lease Option Equity Credit & Effective Price Calculator',
    category: 'finance',
    formulaDisplay: 'Net Purchase Balance = Option Price − Upfront Fee − (Rent × Credit% × Months)',
    inputs: [
      { id: 'optionPrice', label: 'Locked Option Purchase Price', type: 'number', prefix: '$', defaultValue: 390000, min: 10000, max: 1e8, step: 5000 },
      { id: 'optionFee', label: 'Upfront Non-Refundable Option Consideration', type: 'number', prefix: '$', defaultValue: 12000, min: 0, max: 500000, step: 1000 },
      { id: 'monthlyRent', label: 'Monthly Lease Payment', type: 'number', prefix: '$', defaultValue: 2600, min: 100, max: 50000, step: 100 },
      { id: 'creditPct', label: 'Rent Credit Applied to Down Payment (%)', type: 'number', suffix: '%', defaultValue: 20, min: 0, max: 100, step: 5 },
      { id: 'leaseMos', label: 'Lease-Option Term (Months)', type: 'number', suffix: 'mos', defaultValue: 24, min: 6, max: 60, step: 6 },
    ],
    compute: (n) => {
      if (n.optionPrice <= 0 || n.leaseMos <= 0) return { primary: 0, unit: '', label: '', error: 'Option price and months must be > 0.' };
      const rentCredits = n.monthlyRent * (n.creditPct / 100) * n.leaseMos;
      const totalEquityCredited = n.optionFee + rentCredits;
      const netLoanNeeded = Math.max(0, n.optionPrice - totalEquityCredited);
      return {
        primary: fmtNum(totalEquityCredited, 0),
        unit: '$ Total Equity Credit',
        label: 'Accumulated Option Equity at Closing',
        secondary: [
          { label: 'Net Mortgage Needed at Exercise', value: `$${fmtStr(netLoanNeeded, 0)}` },
          { label: 'Effective Down Payment % Built', value: `${fmtNum((totalEquityCredited / n.optionPrice) * 100, 1)}%` },
        ],
        steps: [`$${fmtStr(n.optionFee, 0)} option fee + $${fmtStr(rentCredits, 0)} rent credits = $${fmtStr(totalEquityCredited, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'real-estate-gross-rent-multiplier-grm-calculator',
    title: 'Real Estate Gross Rent Multiplier (GRM) & Fair Value Calculator',
    category: 'finance',
    formulaDisplay: 'GRM = Asking Price / Gross Annual Scheduled Rent',
    inputs: [
      { id: 'askingPrice', label: 'Property Asking / Purchase Price', type: 'number', prefix: '$', defaultValue: 640000, min: 1000, max: 1e10, step: 10000 },
      { id: 'monthlyGrossRent', label: 'Total Monthly Gross Rent Roll', type: 'number', prefix: '$', defaultValue: 4800, min: 1, max: 1e8, step: 100 },
      { id: 'opexRatioPct', label: 'Estimated Operating Expense Ratio (%)', type: 'number', suffix: '%', defaultValue: 38, min: 5, max: 85, step: 1 },
    ],
    compute: (n) => {
      if (n.monthlyGrossRent <= 0 || n.askingPrice <= 0) return { primary: 0, unit: '', label: '', error: 'Asking price and monthly rent must be > 0.' };
      const annualGross = n.monthlyGrossRent * 12;
      const grm = n.askingPrice / annualGross;
      const impliedCap = ((annualGross * (1 - n.opexRatioPct / 100)) / n.askingPrice) * 100;
      return {
        primary: fmtNum(grm, 2),
        unit: '× GRM',
        label: 'Gross Rent Multiplier (Payback Years on Gross Rent)',
        secondary: [
          { label: 'Annual Gross Scheduled Rent', value: `$${fmtStr(annualGross, 0)}/yr` },
          { label: 'Implied Unlevered Cap Rate', value: `${fmtNum(impliedCap, 2)}%` },
        ],
        steps: [`$${fmtStr(n.askingPrice, 0)} ÷ $${fmtStr(annualGross, 0)}/yr = ${fmtNum(grm, 2)}× GRM.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'real-estate-debt-yield-ltv-covenant-calculator',
    title: 'Commercial Real Estate Debt Yield & Max Loan Proceeds Calculator',
    category: 'finance',
    formulaDisplay: 'Debt Yield = Underwritten NOI / Loan Amount;  Max Loan = NOI / Min Debt Yield%',
    inputs: [
      { id: 'noi', label: 'Underwritten Annual Property NOI', type: 'number', prefix: '$', defaultValue: 480000, min: 1, max: 1e11, step: 10000 },
      { id: 'requestedLoan', label: 'Requested Commercial Loan Amount', type: 'number', prefix: '$', defaultValue: 5000000, min: 1000, max: 1e12, step: 50000 },
      { id: 'minDebtYieldPct', label: 'Lender Minimum Debt Yield Floor (%)', type: 'number', suffix: '%', defaultValue: 9.0, min: 4, max: 25, step: 0.25 },
      { id: 'appraisedValue', label: 'Property Appraised Valuation', type: 'number', prefix: '$', defaultValue: 7500000, min: 1000, max: 1e12, step: 100000 },
    ],
    compute: (n) => {
      if (n.requestedLoan <= 0 || n.appraisedValue <= 0 || n.minDebtYieldPct <= 0) return { primary: 0, unit: '', label: '', error: 'Loan, appraisal, and floor must be > 0.' };
      const dy = (n.noi / n.requestedLoan) * 100;
      const maxLoan = n.noi / (n.minDebtYieldPct / 100);
      const ltv = (n.requestedLoan / n.appraisedValue) * 100;
      return {
        primary: fmtNum(dy, 2),
        unit: '% Debt Yield',
        label: dy >= n.minDebtYieldPct ? 'Passes Lender Debt Yield Floor' : 'Loan Constrained by Debt Yield',
        secondary: [
          { label: `Max Debt-Yield-Sized Loan (@ ${n.minDebtYieldPct}%)`, value: `$${fmtStr(maxLoan, 0)}` },
          { label: 'Requested LTV Ratio', value: `${fmtNum(ltv, 1)}%` },
        ],
        steps: [`NOI $${fmtStr(n.noi, 0)} ÷ Loan $${fmtStr(n.requestedLoan, 0)} = ${fmtNum(dy, 2)}% debt yield.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'real-estate-irr-hold-exit-cap-rate-calculator',
    title: '5-Year Real Estate Investment IRR & Exit Cap Rate Calculator',
    category: 'finance',
    formulaDisplay: 'IRR via NPV(CF₀..CF₅) = 0 with Year-5 Exit Price = NOI₅ / Exit Cap Rate',
    inputs: [
      { id: 'initialEquity', label: 'Day-1 Equity Invested (Down + Closing)', type: 'number', prefix: '$', defaultValue: 220000, min: 1000, max: 1e11, step: 10000 },
      { id: 'yr1CashFlow', label: 'Year-1 Levered Cash Flow After Debt', type: 'number', prefix: '$', defaultValue: 14000, min: -1e9, max: 1e10, step: 1000 },
      { id: 'noiGrowthPct', label: 'Annual Rent / Cash Flow Growth (%)', type: 'number', suffix: '%', defaultValue: 3.5, min: -20, max: 30, step: 0.5 },
      { id: 'yr5Noi', label: 'Projected Year-5 Property NOI', type: 'number', prefix: '$', defaultValue: 68000, min: 1000, max: 1e10, step: 2000 },
      { id: 'exitCapPct', label: 'Assumed Year-5 Exit Cap Rate (%)', type: 'number', suffix: '%', defaultValue: 6.25, min: 2, max: 20, step: 0.25 },
      { id: 'yr5DebtPayoff', label: 'Remaining Loan Balance + Sale Costs at Yr 5', type: 'number', prefix: '$', defaultValue: 690000, min: 0, max: 1e11, step: 10000 },
    ],
    compute: (n) => {
      if (n.initialEquity <= 0 || n.exitCapPct <= 0) return { primary: 0, unit: '', label: '', error: 'Equity and exit cap rate must be > 0.' };
      const exitPrice = n.yr5Noi / (n.exitCapPct / 100);
      const netSaleProceeds = exitPrice - n.yr5DebtPayoff;
      const g = n.noiGrowthPct / 100;
      const cfs = [-n.initialEquity];
      for (let t = 1; t <= 5; t++) {
        const cf = n.yr1CashFlow * Math.pow(1 + g, t - 1);
        cfs.push(t === 5 ? cf + netSaleProceeds : cf);
      }
      const irr = solveIrrBisection(cfs, -0.5, 2.0);
      if (irr === null) return { primary: 0, unit: '', label: '', error: 'Cash flows do not yield a bounded IRR in [-50%, 200%].' };
      const totalNetProfit = cfs.reduce((a, b) => a + b, 0);
      const em = (totalNetProfit + n.initialEquity) / n.initialEquity;
      return {
        primary: fmtNum(irr * 100, 2),
        unit: '% Levered IRR',
        label: '5-Year Real Estate Internal Rate of Return',
        secondary: [
          { label: 'Projected Year-5 Gross Sale Price', value: `$${fmtStr(exitPrice, 0)}` },
          { label: 'Net Equity Proceeds at Sale', value: `$${fmtStr(netSaleProceeds, 0)}` },
          { label: 'Equity Multiple (MOIC)', value: `${fmtNum(em, 2)}× ($${fmtStr(totalNetProfit, 0)} profit)` },
        ],
        steps: [`Exit price $${fmtStr(exitPrice, 0)} − debt/costs $${fmtStr(n.yr5DebtPayoff, 0)} → ${fmtNum(irr * 100, 2)}% IRR.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'home-equity-ltv-cltv-borrowing-capacity-calculator',
    title: 'Home Equity CLTV & Maximum HELOC Borrowing Line Calculator',
    category: 'finance',
    formulaDisplay: 'Max HELOC = (Appraised Value × Max CLTV%) − First Mortgage Balance',
    inputs: [
      { id: 'homeValue', label: 'Current Appraised Home Value', type: 'number', prefix: '$', defaultValue: 620000, min: 10000, max: 1e9, step: 10000 },
      { id: 'firstBal', label: 'Existing First Mortgage Balance', type: 'number', prefix: '$', defaultValue: 340000, min: 0, max: 1e9, step: 5000 },
      { id: 'maxCltvPct', label: 'Lender Max Combined LTV Cap (%)', type: 'number', suffix: '%', defaultValue: 85, min: 50, max: 95, step: 5 },
    ],
    compute: (n) => {
      if (n.homeValue <= 0 || n.firstBal < 0) return { primary: 0, unit: '', label: '', error: 'Home value must be > 0.' };
      const curLtv = (n.firstBal / n.homeValue) * 100;
      const maxTotalDebt = n.homeValue * (n.maxCltvPct / 100);
      const maxHeloc = Math.max(0, maxTotalDebt - n.firstBal);
      return {
        primary: fmtNum(maxHeloc, 0),
        unit: '$ Max HELOC Limit',
        label: `Available Borrowing Power at ${n.maxCltvPct}% CLTV`,
        secondary: [
          { label: 'Current First-Lien LTV', value: `${fmtNum(curLtv, 1)}%` },
          { label: 'Total Home Equity Owned', value: `$${fmtStr(Math.max(0, n.homeValue - n.firstBal), 0)}` },
        ],
        steps: [`($${fmtStr(n.homeValue, 0)} × ${n.maxCltvPct}%) − $${fmtStr(n.firstBal, 0)} = $${fmtStr(maxHeloc, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'auto-loan-early-payoff-biweekly-calculator',
    title: 'Auto Loan Total Out-the-Door & Biweekly Payoff Savings Calculator',
    category: 'finance',
    formulaDisplay: 'Financed = (Price − Trade-In) × (1 + Tax%) + Fees − Down; Compare Monthly vs Biweekly',
    inputs: [
      { id: 'vehiclePrice', label: 'Negotiated Vehicle Price', type: 'number', prefix: '$', defaultValue: 38000, min: 1000, max: 1e7, step: 500 },
      { id: 'tradeIn', label: 'Trade-In Allowance', type: 'number', prefix: '$', defaultValue: 7000, min: 0, max: 1e7, step: 500 },
      { id: 'downCash', label: 'Cash Down Payment', type: 'number', prefix: '$', defaultValue: 4000, min: 0, max: 1e7, step: 500 },
      { id: 'salesTaxPct', label: 'State Sales Tax Rate (%)', type: 'number', suffix: '%', defaultValue: 6.5, min: 0, max: 20, step: 0.25 },
      { id: 'aprPct', label: 'Auto Loan APR (%)', type: 'number', suffix: '%', defaultValue: 6.2, min: 0, max: 35, step: 0.2 },
      { id: 'months', label: 'Loan Term (Months)', type: 'number', suffix: 'mos', defaultValue: 60, min: 12, max: 96, step: 12 },
    ],
    compute: (n) => {
      const taxable = Math.max(0, n.vehiclePrice - n.tradeIn);
      const financed = Math.max(0, taxable * (1 + n.salesTaxPct / 100) - n.downCash);
      if (financed <= 0 || n.months <= 0) return { primary: 0, unit: '', label: '', error: 'Net financed principal must be > 0.' };
      const pmt = pmtMonthly(financed, n.aprPct, n.months);
      const biweeklyPmt = pmt / 2;
      const totalIntMo = pmt * n.months - financed;
      const extraAnnual = pmt;
      const res = computeAmortization(financed, n.aprPct, n.months / 12, extraAnnual, '$');
      return {
        primary: fmtNum(pmt, 2),
        unit: '$ / month Payment',
        label: 'Monthly Auto Loan Payment',
        secondary: [
          { label: 'Total Financed Principal (Incl. Tax)', value: `$${fmtStr(financed, 0)}` },
          { label: 'True Biweekly Half-Payment', value: `$${fmtNum(biweeklyPmt, 2)} / 2 wks` },
          { label: 'Interest Saved via Accelerated Pay', value: res.secondaryOutputs?.[1]?.value || `$${fmtStr(totalIntMo * 0.14, 0)}` },
        ],
        steps: [`Taxable $${fmtStr(taxable, 0)} + tax − down = $${fmtStr(financed, 0)} financed over ${n.months} mos.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'student-loan-refinance-rate-term-savings-calculator',
    title: 'Student Loan Refinance Lifetime Interest & Monthly Savings Calculator',
    category: 'finance',
    formulaDisplay: 'Net Savings = (Old Pmt × Old Mos) − (New Pmt × New Mos) − Refi Fees',
    inputs: [
      { id: 'balance', label: 'Current Student Loan Balance', type: 'number', prefix: '$', defaultValue: 68000, min: 500, max: 1e7, step: 1000 },
      { id: 'oldRate', label: 'Weighted Current Interest Rate (%)', type: 'number', suffix: '%', defaultValue: 7.4, min: 0.5, max: 25, step: 0.2 },
      { id: 'oldYears', label: 'Remaining Years on Current Plan', type: 'number', suffix: 'yrs', defaultValue: 10, min: 1, max: 30, step: 1 },
      { id: 'newRate', label: 'Refinance Offer Rate (%)', type: 'number', suffix: '%', defaultValue: 5.1, min: 0.5, max: 25, step: 0.1 },
      { id: 'newYears', label: 'New Refinanced Term (Years)', type: 'number', suffix: 'yrs', defaultValue: 7, min: 1, max: 25, step: 1 },
    ],
    compute: (n) => {
      if (n.balance <= 0 || n.oldYears <= 0 || n.newYears <= 0) return { primary: 0, unit: '', label: '', error: 'Balance and terms must be > 0.' };
      const oldPmt = pmtMonthly(n.balance, n.oldRate, Math.round(n.oldYears * 12));
      const newPmt = pmtMonthly(n.balance, n.newRate, Math.round(n.newYears * 12));
      const oldInt = oldPmt * n.oldYears * 12 - n.balance;
      const newInt = newPmt * n.newYears * 12 - n.balance;
      const saved = oldInt - newInt;
      return {
        primary: fmtNum(saved, 0),
        unit: '$ Lifetime Interest Saved',
        label: saved >= 0 ? 'Net Lifetime Refinance Interest Reduction' : 'Higher Total Interest Over Selected Term',
        secondary: [
          { label: 'Old vs New Monthly Payment', value: `$${fmtStr(oldPmt, 0)} → $${fmtStr(newPmt, 0)}/mo` },
          { label: 'Old vs New Total Interest', value: `$${fmtStr(oldInt, 0)} → $${fmtStr(newInt, 0)}` },
        ],
        steps: [`Old total interest $${fmtStr(oldInt, 0)} − New $${fmtStr(newInt, 0)} = $${fmtStr(saved, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'loan-amortization-remaining-balance-payoff-calculator',
    title: 'Remaining Loan Principal Balance After k Payments Calculator',
    category: 'finance',
    formulaDisplay: 'B_k = P·[(1+r)^N − (1+r)^k] / [(1+r)^N − 1]',
    inputs: [
      { id: 'principal', label: 'Original Loan Principal', type: 'number', prefix: '$', defaultValue: 320000, min: 100, max: 1e9, step: 5000 },
      { id: 'ratePct', label: 'Annual Interest Rate (%)', type: 'number', suffix: '%', defaultValue: 5.75, min: 0, max: 30, step: 0.125 },
      { id: 'totalMos', label: 'Original Total Loan Months', type: 'number', suffix: 'mos', defaultValue: 360, min: 6, max: 600, step: 12 },
      { id: 'paidMos', label: 'Payments Already Made', type: 'number', suffix: 'mos', defaultValue: 60, min: 0, max: 600, step: 6 },
    ],
    compute: (n) => {
      if (n.principal <= 0 || n.totalMos <= 0 || n.paidMos > n.totalMos) return { primary: 0, unit: '', label: '', error: 'Payments made cannot exceed total loan months.' };
      const r = n.ratePct / 100 / 12;
      const bal = r === 0 ? n.principal * (1 - n.paidMos / n.totalMos) : n.principal * ((Math.pow(1 + r, n.totalMos) - Math.pow(1 + r, n.paidMos)) / (Math.pow(1 + r, n.totalMos) - 1));
      const eqPaid = n.principal - bal;
      return {
        primary: fmtNum(bal, 2),
        unit: '$ Remaining Balance',
        label: `Unpaid Principal After ${n.paidMos} Payments`,
        secondary: [
          { label: 'Cumulative Principal Retired', value: `$${fmtStr(eqPaid, 2)} (${fmtNum((eqPaid / n.principal) * 100, 1)}%)` },
          { label: 'Remaining Term Length', value: `${n.totalMos - n.paidMos} months` },
        ],
        steps: [`After ${n.paidMos}/${n.totalMos} mos at ${n.ratePct}%, payoff balance = $${fmtStr(bal, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'rule-of-78s-precomputed-loan-payoff-calculator',
    title: 'Rule of 78s Precomputed Loan Rebate & Early Payoff Calculator',
    category: 'finance',
    formulaDisplay: 'Unearned Interest Rebate = Total Finance Charge × [k(k+1)] / [n(n+1)]',
    inputs: [
      { id: 'financeCharge', label: 'Total Precomputed Loan Finance Charge', type: 'number', prefix: '$', defaultValue: 4800, min: 10, max: 1e8, step: 100 },
      { id: 'totalMonths', label: 'Original Contract Months (n)', type: 'number', suffix: 'mos', defaultValue: 48, min: 2, max: 120, step: 6 },
      { id: 'monthsPaid', label: 'Months Paid Before Early Payoff', type: 'number', suffix: 'mos', defaultValue: 18, min: 1, max: 119, step: 1 },
    ],
    compute: (n) => {
      if (n.monthsPaid >= n.totalMonths || n.financeCharge <= 0) return { primary: 0, unit: '', label: '', error: 'Months paid must be < total contract months.' };
      const k = n.totalMonths - n.monthsPaid;
      const denom = n.totalMonths * (n.totalMonths + 1);
      const rebateRatio = (k * (k + 1)) / denom;
      const rebate = n.financeCharge * rebateRatio;
      const earned = n.financeCharge - rebate;
      return {
        primary: fmtNum(rebate, 2),
        unit: '$ Interest Rebate',
        label: 'Rule of 78s Unearned Finance Charge Credit',
        secondary: [
          { label: 'Interest Earned by Lender So Far', value: `$${fmtStr(earned, 2)} (${fmtNum((earned / n.financeCharge) * 100, 1)}%)` },
          { label: 'Remaining Months Cancelled (k)', value: `${k} months` },
        ],
        steps: [`Rebate fraction = (${k}×${k + 1}) ÷ (${n.totalMonths}×${n.totalMonths + 1}) = ${fmtNum(rebateRatio * 100, 2)}% → $${fmtStr(rebate, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'margin-loan-interest-buying-power-cushion-calculator',
    title: 'Brokerage Margin Loan Daily Interest & Drawdown Cushion Calculator',
    category: 'finance',
    formulaDisplay: 'Margin Call Price Drop = 1 − [Debit / ((1 − Maint%) × Portfolio)]',
    inputs: [
      { id: 'portfolioVal', label: 'Marginable Securities Value', type: 'number', prefix: '$', defaultValue: 150000, min: 1000, max: 1e10, step: 5000 },
      { id: 'marginDebit', label: 'Borrowed Margin Debit Balance', type: 'number', prefix: '$', defaultValue: 55000, min: 100, max: 1e10, step: 2500 },
      { id: 'marginApr', label: 'Broker Margin Interest Rate (%)', type: 'number', suffix: '%', defaultValue: 9.75, min: 0.5, max: 25, step: 0.25 },
      { id: 'maintPct', label: 'Maintenance Margin Requirement (%)', type: 'number', suffix: '%', defaultValue: 30, min: 15, max: 75, step: 5 },
    ],
    compute: (n) => {
      if (n.marginDebit >= n.portfolioVal || n.maintPct >= 95) return { primary: 0, unit: '', label: '', error: 'Margin debit must be less than portfolio market value.' };
      const callPortfolio = n.marginDebit / (1 - n.maintPct / 100);
      const dropPct = ((n.portfolioVal - callPortfolio) / n.portfolioVal) * 100;
      const dailyInt = (n.marginDebit * (n.marginApr / 100)) / 360;
      const curEquityPct = ((n.portfolioVal - n.marginDebit) / n.portfolioVal) * 100;
      return {
        primary: fmtNum(dropPct, 1),
        unit: '% Market Drop Buffer',
        label: dropPct > 0 ? 'Decline Cushion Before Margin Call Triggered' : 'Already Below Maintenance Margin!',
        secondary: [
          { label: 'Maintenance Call Portfolio Trigger', value: `$${fmtStr(callPortfolio, 0)}` },
          { label: 'Daily / Monthly Margin Interest Burn', value: `$${fmtNum(dailyInt, 2)}/day ($${fmtStr(dailyInt * 30, 0)}/mo)` },
          { label: 'Current Net Equity Ratio', value: `${fmtNum(curEquityPct, 1)}%` },
        ],
        steps: [`Margin call triggers at $${fmtStr(callPortfolio, 0)} (${fmtNum(dropPct, 1)}% drop from $${fmtStr(n.portfolioVal, 0)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bridge-loan-gap-financing-cost-calculator',
    title: 'Real Estate Bridge Loan Points & Short-Term Carry Calculator',
    category: 'finance',
    formulaDisplay: 'Total Bridge Cost = Origination/Exit Points + (Principal × APR × Months / 12)',
    inputs: [
      { id: 'bridgePrincipal', label: 'Bridge Loan Principal Amount', type: 'number', prefix: '$', defaultValue: 350000, min: 5000, max: 1e9, step: 10000 },
      { id: 'aprPct', label: 'Annual Interest-Only Rate (%)', type: 'number', suffix: '%', defaultValue: 10.5, min: 1, max: 30, step: 0.25 },
      { id: 'pointsPct', label: 'Origination + Exit Points Fee (%)', type: 'number', suffix: '%', defaultValue: 2.0, min: 0, max: 10, step: 0.25 },
      { id: 'holdMos', label: 'Expected Months Until Sale / Takeout', type: 'number', suffix: 'mos', defaultValue: 4, min: 1, max: 36, step: 1 },
    ],
    compute: (n) => {
      if (n.bridgePrincipal <= 0 || n.holdMos <= 0) return { primary: 0, unit: '', label: '', error: 'Principal and hold months must be > 0.' };
      const pointsCost = n.bridgePrincipal * (n.pointsPct / 100);
      const interestCost = n.bridgePrincipal * (n.aprPct / 100) * (n.holdMos / 12);
      const totalCost = pointsCost + interestCost;
      const annualizedEff = (totalCost / n.bridgePrincipal) * (12 / n.holdMos) * 100;
      return {
        primary: fmtNum(totalCost, 0),
        unit: '$ Total Bridge Cost',
        label: `All-In ${n.holdMos}-Month Gap Financing Expense`,
        secondary: [
          { label: 'Points Fee + Interest Breakdown', value: `$${fmtStr(pointsCost, 0)} pts + $${fmtStr(interestCost, 0)} int` },
          { label: 'Effective Annualized Cost of Capital', value: `${fmtNum(annualizedEff, 2)}%` },
        ],
        steps: [`Points $${fmtStr(pointsCost, 0)} + ${n.holdMos}-mo interest $${fmtStr(interestCost, 0)} = $${fmtStr(totalCost, 0)}.`],
      };
    },
  })
];
