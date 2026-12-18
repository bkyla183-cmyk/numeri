import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2FinancePart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'canada-cmhc-mortgage-insurance-premium-calculator',
    title: 'Canada CMHC Mortgage Default Insurance Premium Calculator',
    category: 'finance',
    formulaDisplay: 'CMHC Premium = (Home Price − Down Payment) × LTV Tier Rate (2.8% / 3.1% / 4.0%)',
    inputs: [
      { id: 'price', label: 'Home Purchase Price (CAD)', type: 'number', prefix: '$', defaultValue: 650000, min: 50000, max: 1500000, step: 10000 },
      { id: 'downPct', label: 'Down Payment Percentage (%)', type: 'number', suffix: '%', defaultValue: 10, min: 5, max: 35, step: 0.5 },
      { id: 'rate', label: '5-Year Mortgage Rate (%)', type: 'number', suffix: '%', defaultValue: 4.89, min: 0.5, max: 18, step: 0.05 },
      { id: 'amortYrs', label: 'Amortization Period (Years)', type: 'number', unit: 'yrs', defaultValue: 25, min: 5, max: 30, step: 1 },
    ],
    compute: (n) => {
      if (n.price <= 0 || n.downPct < 5 || n.downPct >= 100 || n.amortYrs <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Require positive home price, down payment ≥ 5%, and valid amortization.' };
      }
      const down = n.price * (n.downPct / 100);
      const baseLoan = n.price - down;
      const ltv = 100 - n.downPct;
      const tierRate = ltv <= 80 ? 0 : ltv <= 85 ? 0.028 : ltv <= 90 ? 0.031 : 0.04;
      const premium = baseLoan * tierRate;
      const totalLoan = baseLoan + premium;
      const rSemi = n.rate / 100 / 2;
      const rMonth = Math.pow(1 + rSemi, 1 / 6) - 1;
      const months = n.amortYrs * 12;
      const pmt = rMonth > 0 ? (totalLoan * rMonth) / (1 - Math.pow(1 + rMonth, -months)) : totalLoan / months;
      return {
        primary: fmtStr(premium, 2),
        unit: 'CAD CMHC Premium',
        label: 'CMHC Mortgage Loan Insurance Premium',
        secondary: [
          { label: 'Applicable CMHC Tier Rate', value: `${fmtNum(tierRate * 100, 2)}% (LTV ${fmtNum(ltv, 1)}%)` },
          { label: 'Total Financed Mortgage', value: `$${fmtStr(totalLoan, 2)}` },
          { label: 'Canadian Semi-Annual Monthly Pmt', value: `$${fmtStr(pmt, 2)}/mo` },
        ],
        steps: [`Base loan $${fmtStr(baseLoan, 0)} × ${fmtNum(tierRate * 100, 2)}% = $${fmtStr(premium, 2)} CMHC premium.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ontario-toronto-land-transfer-tax-rebate-calculator',
    title: 'Ontario & Toronto Land Transfer Tax (LTT) & First-Time Rebate Calculator',
    category: 'finance',
    formulaDisplay: 'Net LTT = Ontario Progressive Tax + Toronto Municipal Tax − Eligible Rebates',
    inputs: [
      { id: 'price', label: 'Property Purchase Price (CAD)', type: 'number', prefix: '$', defaultValue: 850000, min: 50000, max: 20000000, step: 10000 },
      { id: 'inToronto', label: 'Property Located Inside Toronto?', type: 'select', defaultValue: '1', options: [{ label: 'Yes (Ontario + Toronto LTT)', value: '1' }, { label: 'No (Ontario Provincial Only)', value: '0' }] },
      { id: 'ftb', label: 'First-Time Homebuyer Eligible?', type: 'select', defaultValue: '1', options: [{ label: 'Yes (Apply FTHB Rebates)', value: '1' }, { label: 'No', value: '0' }] },
    ],
    compute: (n, raw) => {
      if (n.price <= 0) return { primary: 0, unit: '', label: '', error: 'Purchase price must be > 0.' };
      const calcBrackets = (p: number) => {
        let tax = 0;
        tax += Math.min(p, 55000) * 0.005;
        if (p > 55000) tax += (Math.min(p, 250000) - 55000) * 0.01;
        if (p > 250000) tax += (Math.min(p, 400000) - 250000) * 0.015;
        if (p > 400000) tax += (Math.min(p, 2000000) - 400000) * 0.02;
        if (p > 2000000) tax += (p - 2000000) * 0.025;
        return tax;
      };
      const ontGross = calcBrackets(n.price);
      const isTor = String(raw.inToronto) === '1';
      const torGross = isTor ? calcBrackets(n.price) : 0;
      const isFtb = String(raw.ftb) === '1';
      const ontRebate = isFtb ? Math.min(4000, ontGross) : 0;
      const torRebate = isTor && isFtb ? Math.min(4475, torGross) : 0;
      const netTax = ontGross + torGross - ontRebate - torRebate;
      return {
        primary: fmtStr(netTax, 2),
        unit: 'CAD Net LTT',
        label: 'Total Net Land Transfer Tax Due at Closing',
        secondary: [
          { label: 'Ontario Provincial LTT (Net)', value: `$${fmtStr(ontGross - ontRebate, 2)}` },
          { label: 'Toronto Municipal LTT (Net)', value: `$${fmtStr(torGross - torRebate, 2)}` },
          { label: 'Total First-Time Buyer Rebates', value: `$${fmtStr(ontRebate + torRebate, 2)}` },
        ],
        steps: [`Gross LTT $${fmtStr(ontGross + torGross, 2)} − Rebates $${fmtStr(ontRebate + torRebate, 2)} = $${fmtStr(netTax, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bc-property-transfer-tax-first-time-buyer-calculator',
    title: 'British Columbia Property Transfer Tax (PTT) & FTHB Exemption Calculator',
    category: 'finance',
    formulaDisplay: 'PTT = 1% (≤$200k) + 2% ($200k–$2M) + 3% ($2M–$3M) + 5% (>$3M)',
    inputs: [
      { id: 'price', label: 'Fair Market Purchase Price (CAD)', type: 'number', prefix: '$', defaultValue: 780000, min: 50000, max: 20000000, step: 10000 },
      { id: 'ftb', label: 'BC First-Time Homebuyer Program', type: 'select', defaultValue: '1', options: [{ label: 'Eligible First-Time Buyer', value: '1' }, { label: 'Standard Buyer', value: '0' }] },
    ],
    compute: (n, raw) => {
      if (n.price <= 0) return { primary: 0, unit: '', label: '', error: 'Price must be > 0.' };
      let gross = Math.min(n.price, 200000) * 0.01;
      if (n.price > 200000) gross += (Math.min(n.price, 2000000) - 200000) * 0.02;
      if (n.price > 2000000) gross += (Math.min(n.price, 3000000) - 2000000) * 0.03;
      if (n.price > 3000000) gross += (n.price - 3000000) * 0.05;
      let exemption = 0;
      if (String(raw.ftb) === '1') {
        if (n.price <= 835000) {
          exemption = Math.min(gross, 8000);
        } else if (n.price < 860000) {
          exemption = 8000 * ((860000 - n.price) / 25000);
        }
      }
      const net = Math.max(0, gross - exemption);
      return {
        primary: fmtStr(net, 2),
        unit: 'CAD Net BC PTT',
        label: 'Net BC Property Transfer Tax Payable',
        secondary: [
          { label: 'Gross Marginal BC PTT', value: `$${fmtStr(gross, 2)}` },
          { label: 'BC FTHB Exemption Credit', value: `$${fmtStr(exemption, 2)}` },
          { label: 'Effective Tax Rate', value: `${fmtNum((net / n.price) * 100, 2)}%` },
        ],
        steps: [`Gross PTT $${fmtStr(gross, 2)} − Exemption $${fmtStr(exemption, 2)} = $${fmtStr(net, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'australia-nsw-stamp-duty-first-home-grant-calculator',
    title: 'Australia NSW Transfer Stamp Duty & First Home Buyer Choice Calculator',
    category: 'finance',
    formulaDisplay: 'Progressive NSW Duty Brackets ($0–$1.168M+) minus FHB Exemption/Concession',
    inputs: [
      { id: 'price', label: 'NSW Property Price (AUD)', type: 'number', prefix: '$', defaultValue: 880000, min: 50000, max: 20000000, step: 10000 },
      { id: 'ftb', label: 'First Home Buyer Assistance', type: 'select', defaultValue: '1', options: [{ label: 'Eligible First Home Buyer', value: '1' }, { label: 'Standard / Investor Buyer', value: '0' }] },
    ],
    compute: (n, raw) => {
      if (n.price <= 0) return { primary: 0, unit: '', label: '', error: 'Property price must be positive.' };
      const p = n.price;
      let stdDuty = 0;
      if (p <= 17000) stdDuty = p * 0.0125;
      else if (p <= 36000) stdDuty = 212 + (p - 17000) * 0.015;
      else if (p <= 97000) stdDuty = 497 + (p - 36000) * 0.0175;
      else if (p <= 364000) stdDuty = 1565 + (p - 97000) * 0.035;
      else if (p <= 1212000) stdDuty = 10910 + (p - 364000) * 0.045;
      else stdDuty = 49070 + (p - 1212000) * 0.055;
      let netDuty = stdDuty;
      if (String(raw.ftb) === '1') {
        if (p <= 800000) netDuty = 0;
        else if (p < 1000000) netDuty = stdDuty * ((p - 800000) / 200000);
      }
      return {
        primary: fmtStr(netDuty, 2),
        unit: 'AUD Stamp Duty',
        label: 'Estimated NSW Transfer Stamp Duty',
        secondary: [
          { label: 'Standard NSW Stamp Duty', value: `$${fmtStr(stdDuty, 2)}` },
          { label: 'First-Home Buyer Savings', value: `$${fmtStr(stdDuty - netDuty, 2)}` },
          { label: 'Effective Duty Percentage', value: `${fmtNum((netDuty / p) * 100, 2)}%` },
        ],
        steps: [`Standard NSW duty $${fmtStr(stdDuty, 2)} adjusted for FHB bracket → $${fmtStr(netDuty, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'singapore-absd-bsd-property-stamp-duty-calculator',
    title: 'Singapore BSD & ABSD Residential Stamp Duty Calculator',
    category: 'finance',
    formulaDisplay: 'Total Duty = Progressive BSD (1%–6%) + ABSD (Price × Residency/Count Rate)',
    inputs: [
      { id: 'price', label: 'Property Purchase Price (SGD)', type: 'number', prefix: '$', defaultValue: 1800000, min: 100000, max: 50000000, step: 25000 },
      { id: 'absdRate', label: 'Buyer Residency & Property Count Tier', type: 'select', defaultValue: '20', options: [{ label: 'SC 1st Property (0% ABSD)', value: '0' }, { label: 'PR 1st Property (5% ABSD)', value: '5' }, { label: 'SC 2nd Property (20% ABSD)', value: '20' }, { label: 'PR 2nd Property (30% ABSD)', value: '30' }, { label: 'Foreign Buyer (60% ABSD)', value: '60' }] },
    ],
    compute: (n, raw) => {
      if (n.price <= 0) return { primary: 0, unit: '', label: '', error: 'Purchase price must be > 0.' };
      const p = n.price;
      let bsd = Math.min(p, 180000) * 0.01;
      if (p > 180000) bsd += (Math.min(p, 360000) - 180000) * 0.02;
      if (p > 360000) bsd += (Math.min(p, 1000000) - 360000) * 0.03;
      if (p > 1000000) bsd += (Math.min(p, 1500000) - 1000000) * 0.04;
      if (p > 1500000) bsd += (Math.min(p, 3000000) - 1500000) * 0.05;
      if (p > 3000000) bsd += (p - 3000000) * 0.06;
      const absdPct = Number(raw.absdRate) || 0;
      const absd = p * (absdPct / 100);
      const total = bsd + absd;
      return {
        primary: fmtStr(total, 2),
        unit: 'SGD Total Duty',
        label: 'Combined Singapore BSD + ABSD Duty',
        secondary: [
          { label: "Buyer's Stamp Duty (BSD)", value: `$${fmtStr(bsd, 2)}` },
          { label: `Additional BSD (${absdPct}%)`, value: `$${fmtStr(absd, 2)}` },
          { label: 'Effective Duty Share of Price', value: `${fmtNum((total / p) * 100, 2)}%` },
        ],
        steps: [`BSD $${fmtStr(bsd, 2)} + ABSD $${fmtStr(absd, 2)} = $${fmtStr(total, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'uk-buy-to-let-icr-stress-test-mortgage-calculator',
    title: 'UK Buy-to-Let (BTL) ICR Rental Stress-Test Mortgage Capacity Calculator',
    category: 'finance',
    formulaDisplay: 'Max BTL Loan = (Monthly Rent × 12) / (Stress Rate × ICR Ratio)',
    inputs: [
      { id: 'monthlyRent', label: 'Expected Gross Monthly Rent (GBP)', type: 'number', prefix: '£', defaultValue: 1850, min: 100, max: 100000, step: 50 },
      { id: 'icrPct', label: 'Lender ICR Ratio (125% Basic / 145% Higher Rate)', type: 'select', defaultValue: '145', options: [{ label: '125% (SPV Ltd Co / Basic Tax)', value: '125' }, { label: '145% (Personal Higher Rate Tax)', value: '145' }, { label: '160% (HMO / Multi-Unit)', value: '160' }] },
      { id: 'stressRate', label: 'PRA Stress-Test Pay Rate (%)', type: 'number', suffix: '%', defaultValue: 5.5, min: 2.0, max: 14.0, step: 0.25 },
      { id: 'propValue', label: 'Property Value (for LTV Check, GBP)', type: 'number', prefix: '£', defaultValue: 375000, min: 50000, max: 20000000, step: 10000 },
    ],
    compute: (n, raw) => {
      if (n.monthlyRent <= 0 || n.stressRate <= 0 || n.propValue <= 0) {
        return { primary: 0, unit: '', label: '', error: 'Rent, stress rate, and property value must be > 0.' };
      }
      const icr = (Number(raw.icrPct) || 145) / 100;
      const annualRent = n.monthlyRent * 12;
      const maxLoan = annualRent / ((n.stressRate / 100) * icr);
      const maxLtv = (maxLoan / n.propValue) * 100;
      return {
        primary: fmtStr(maxLoan, 0),
        unit: 'GBP Max BTL Loan',
        label: 'Maximum Rental Stress-Tested Mortgage Borrowing',
        secondary: [
          { label: 'Implied Max LTV on Value', value: `${fmtNum(maxLtv, 1)}%` },
          { label: 'Capped at 75% Standard BTL LTV', value: `£${fmtStr(Math.min(maxLoan, n.propValue * 0.75), 0)}` },
          { label: 'Stressed Annual Interest', value: `£${fmtStr(maxLoan * (n.stressRate / 100), 0)}/yr` },
        ],
        steps: [`£${fmtStr(annualRent, 0)} ÷ (${n.stressRate}% × ${fmtNum(icr, 2)}) = £${fmtStr(maxLoan, 0)} max loan.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'japan-housing-loan-flat35-deduction-calculator',
    title: 'Japan Mortgage & Housing Loan Tax Deduction (住宅ローン控除) Calculator',
    category: 'finance',
    formulaDisplay: 'Yr1 Tax Credit = min(0.975 × Loan, Cap) × 0.7% (est. Year-End Balance = 0.975 × Principal)',
    inputs: [
      { id: 'loanYen', label: 'Mortgage Principal (Million JPY)', type: 'number', suffix: 'M ¥', defaultValue: 45, min: 1, max: 500, step: 1 },
      { id: 'ratePct', label: 'Annual Interest Rate (Flat35 / Variable %)', type: 'number', suffix: '%', defaultValue: 1.85, min: 0.1, max: 10, step: 0.05 },
      { id: 'years', label: 'Loan Term (Years)', type: 'number', unit: 'yrs', defaultValue: 35, min: 5, max: 50, step: 1 },
      { id: 'capYen', label: 'Deduction Eligible Balance Cap (Million JPY)', type: 'number', suffix: 'M ¥', defaultValue: 45, min: 10, max: 100, step: 5 },
    ],
    compute: (n) => {
      if (n.loanYen <= 0 || n.years <= 0) return { primary: 0, unit: '', label: '', error: 'Loan amount and term must be > 0.' };
      const P = n.loanYen * 1e6;
      const rm = n.ratePct / 100 / 12;
      const m = n.years * 12;
      const pmt = rm > 0 ? (P * rm) / (1 - Math.pow(1 + rm, -m)) : P / m;
      const year1TaxCredit = Math.min(P * 0.975, n.capYen * 1e6) * 0.007;
      return {
        primary: fmtStr(pmt, 0),
        unit: 'JPY / month',
        label: 'Monthly Level Mortgage Payment (元利均等)',
        secondary: [
          { label: 'Year-1 0.7% Housing Tax Credit', value: `¥${fmtStr(year1TaxCredit, 0)}/yr` },
          { label: 'Bonus-Free Total 13-Yr Max Credit Est.', value: `¥${fmtStr(year1TaxCredit * 11.2, 0)}` },
          { label: 'Total Lifetime Interest Paid', value: `¥${fmtStr(pmt * m - P, 0)}` },
        ],
        steps: [`Principal ¥${fmtStr(P, 0)} @ ${n.ratePct}% for ${n.years}y → ¥${fmtStr(pmt, 0)}/mo.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'mortgage-earnest-money-emd-cash-to-close-calculator',
    title: 'Earnest Money Deposit (EMD) & Net Cash-to-Close Calculator',
    category: 'finance',
    formulaDisplay: 'Net Cash to Close = Down Payment + Closing Costs − EMD − Seller Credits',
    inputs: [
      { id: 'price', label: 'Purchase Contract Price', type: 'number', prefix: '$', defaultValue: 450000, min: 25000, max: 50000000, step: 5000 },
      { id: 'downPct', label: 'Down Payment (%)', type: 'number', suffix: '%', defaultValue: 20, min: 0, max: 100, step: 1 },
      { id: 'closingPct', label: 'Buyer Closing Costs & Prepaids (%)', type: 'number', suffix: '%', defaultValue: 3.0, min: 0, max: 10, step: 0.25 },
      { id: 'emdAmt', label: 'Earnest Money Already Wired (EMD)', type: 'number', prefix: '$', defaultValue: 10000, min: 0, max: 5000000, step: 500 },
      { id: 'sellerCredit', label: 'Seller Closing Credit / Concession', type: 'number', prefix: '$', defaultValue: 5000, min: 0, max: 5000000, step: 500 },
    ],
    compute: (n) => {
      if (n.price <= 0) return { primary: 0, unit: '', label: '', error: 'Purchase price must be > 0.' };
      const down = n.price * (n.downPct / 100);
      const closing = n.price * (n.closingPct / 100);
      const totalReq = down + closing;
      const wireAtClosing = Math.max(0, totalReq - n.emdAmt - n.sellerCredit);
      return {
        primary: fmtStr(wireAtClosing, 2),
        unit: 'USD Wire at Closing',
        label: 'Remaining Cash Required at Closing Table',
        secondary: [
          { label: 'Total Cash Commitment (Down + Closing)', value: `$${fmtStr(totalReq, 2)}` },
          { label: 'Credits Applied (EMD + Seller)', value: `$${fmtStr(n.emdAmt + n.sellerCredit, 2)}` },
        ],
        steps: [`$${fmtStr(down, 0)} down + $${fmtStr(closing, 0)} closing − $${fmtStr(n.emdAmt + n.sellerCredit, 0)} credits = $${fmtStr(wireAtClosing, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'mortgage-lock-extension-float-down-breakeven-calculator',
    title: 'Mortgage Rate Lock Extension Fee vs. Float-Down Breakeven Calculator',
    category: 'finance',
    formulaDisplay: 'Breakeven Months = Extension or Float-Down Fee / Monthly P&I Savings',
    inputs: [
      { id: 'loan', label: 'Mortgage Loan Amount', type: 'number', prefix: '$', defaultValue: 400000, min: 25000, max: 20000000, step: 10000 },
      { id: 'lockedRate', label: 'Original Locked Rate (%)', type: 'number', suffix: '%', defaultValue: 6.75, min: 1, max: 16, step: 0.125 },
      { id: 'newRate', label: 'Float-Down / Market Rate (%)', type: 'number', suffix: '%', defaultValue: 6.375, min: 1, max: 16, step: 0.125 },
      { id: 'feePct', label: 'Lock Extension or Float-Down Fee (%)', type: 'number', suffix: '%', defaultValue: 0.25, min: 0.01, max: 3, step: 0.05 },
    ],
    compute: (n) => {
      if (n.loan <= 0 || n.lockedRate <= n.newRate) return { primary: 0, unit: '', label: '', error: 'Locked rate must exceed new float-down rate.' };
      const pmt = (r: number) => {
        const rm = r / 100 / 12;
        return (n.loan * rm) / (1 - Math.pow(1 + rm, -360));
      };
      const savMo = pmt(n.lockedRate) - pmt(n.newRate);
      const fee = n.loan * (n.feePct / 100);
      const beMonths = fee / savMo;
      return {
        primary: fmtNum(beMonths, 1),
        unit: 'months to break even',
        label: 'Float-Down / Lock Fee Recovery Timeline',
        secondary: [
          { label: 'Upfront Float-Down Fee', value: `$${fmtStr(fee, 2)}` },
          { label: 'Monthly P&I Reduction', value: `$${fmtStr(savMo, 2)}/mo` },
          { label: '5-Year Net Interest Savings', value: `$${fmtStr(savMo * 60 - fee, 2)}` },
        ],
        steps: [`Fee $${fmtStr(fee, 2)} ÷ $${fmtStr(savMo, 2)}/mo savings = ${fmtNum(beMonths, 1)} months.`],
      };
    },
  })
];
