import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1BizTaxPart4Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'freemium-to-paid-funnel-unit-profitability-calculator',
    title: 'Freemium-to-Paid Conversion & Free-User Drag Calculator',
    category: 'business-tax',
    formulaDisplay: 'Net Margin / Paid User = Paid Gross Profit − (Free Users per Paid × Cost/Free)',
    inputs: [
      { id: 'convPct', label: 'Free-to-Paid Conversion Rate', type: 'number', suffix: '%', defaultValue: 3.5, min: 0.1, max: 80, step: 0.25 },
      { id: 'paidMonthlyArpu', label: 'Paid Plan Monthly ARPU', type: 'number', prefix: '$', defaultValue: 24, min: 1, max: 10000, step: 1 },
      { id: 'paidGmPct', label: 'Paid Infrastructure Gross Margin', type: 'number', suffix: '%', defaultValue: 85, min: 1, max: 100, step: 1 },
      { id: 'freeInfraCost', label: 'Monthly Hosting/Support Cost per Free User', type: 'number', prefix: '$', defaultValue: 0.22, min: 0, max: 100, step: 0.02 },
    ],
    compute: (n) => {
      if (n.convPct <= 0 || n.convPct > 100 || n.paidMonthlyArpu <= 0) return { primary: 0, unit: '', label: '', error: 'Conversion rate (0–100%) and ARPU must be > 0.' };
      const freePerPaid = 100 / n.convPct - 1;
      const freeDrag = freePerPaid * n.freeInfraCost;
      const paidGp = n.paidMonthlyArpu * (n.paidGmPct / 100);
      const netProfitPerPaid = paidGp - freeDrag;
      const netMarginPct = (netProfitPerPaid / n.paidMonthlyArpu) * 100;
      return {
        primary: fmtNum(netProfitPerPaid, 2),
        unit: '$ / mo Net / Paid',
        label: 'Net Monthly Margin per Paid Subscriber',
        secondary: [
          { label: 'Free Users Supported per Paid User', value: fmtNum(freePerPaid, 1) },
          { label: 'Free-Tier Hosting Drag / Paid User', value: `$${fmtNum(freeDrag, 2)}/mo` },
          { label: 'Blended Net Gross Margin', value: `${fmtNum(netMarginPct, 1)}%` },
        ],
        steps: [`${fmtNum(freePerPaid, 1)} free users × $${n.freeInfraCost} = $${fmtNum(freeDrag, 2)} drag subtracted from $${fmtNum(paidGp, 2)} GP.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'dropshipping-3pl-pick-pack-margin-calculator',
    title: '3PL Fulfillment (Pick, Pack, Storage & Returns) Unit Profit Calculator',
    category: 'business-tax',
    formulaDisplay: 'Expected Profit = Price × (1 − Return%) − COGS − 3PL Fees − Shipping − (0.029·Price + $0.30 card fee)',
    inputs: [
      { id: 'price', label: 'Retail Selling Price', type: 'number', prefix: '$', defaultValue: 64, min: 1, max: 1e6, step: 1 },
      { id: 'cogs', label: 'Landed Unit COGS', type: 'number', prefix: '$', defaultValue: 18, min: 0, max: 1e6, step: 1 },
      { id: 'pickPack', label: '3PL Pick, Pack & Packaging Fee', type: 'number', prefix: '$', defaultValue: 4.5, min: 0, max: 500, step: 0.25 },
      { id: 'outboundShip', label: 'Outbound Parcel Postage', type: 'number', prefix: '$', defaultValue: 7.2, min: 0, max: 500, step: 0.25 },
      { id: 'returnPct', label: 'Expected Refund / Return Rate', type: 'number', suffix: '%', defaultValue: 8, min: 0, max: 60, step: 1 },
    ],
    compute: (n) => {
      if (n.price <= 0 || n.returnPct < 0 || n.returnPct >= 100) return { primary: 0, unit: '', label: '', error: 'Price > 0 and return rate < 100% required.' };
      const realizedRev = n.price * (1 - n.returnPct / 100);
      const payFee = n.price * 0.029 + 0.30;
      const totalFulfill = n.pickPack + n.outboundShip;
      const netBeforeAds = realizedRev - n.cogs - totalFulfill - payFee;
      const marginPct = (netBeforeAds / n.price) * 100;
      return {
        primary: fmtNum(netBeforeAds, 2),
        unit: '$ / order Net CM',
        label: 'Pre-Marketing Unit Profit (After Return Allowance)',
        secondary: [
          { label: 'Contribution Margin %', value: `${fmtNum(marginPct, 1)}%` },
          { label: 'Max Break-Even CAC', value: `$${fmtNum(Math.max(0, netBeforeAds), 2)}` },
          { label: '3PL + Freight Share of Price', value: `${fmtNum((totalFulfill / n.price) * 100, 1)}%` },
        ],
        steps: [`Realized $${fmtNum(realizedRev, 2)} − $${n.cogs} COGS − $${fmtNum(totalFulfill, 2)} 3PL/ship − $${fmtNum(payFee, 2)} card fee.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'restaurant-prime-cost-food-labor-percentage-calculator',
    title: 'Restaurant Prime Cost (Food + Beverage + Total Labor %) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Prime Cost % = (Food/Bev COGS + Gross Payroll + Benefits) / Total Sales',
    inputs: [
      { id: 'totalSales', label: 'Monthly Food & Beverage Revenue', type: 'number', prefix: '$', defaultValue: 140000, min: 1, max: 1e9, step: 5000 },
      { id: 'foodBevCogs', label: 'Monthly Food, Beverage & Packaging COGS', type: 'number', prefix: '$', defaultValue: 42000, min: 0, max: 1e9, step: 1000 },
      { id: 'laborPayroll', label: 'Total Monthly Kitchen & FOH Labor + Taxes', type: 'number', prefix: '$', defaultValue: 44800, min: 0, max: 1e9, step: 1000 },
    ],
    compute: (n) => {
      if (n.totalSales <= 0 || n.foodBevCogs < 0 || n.laborPayroll < 0) return { primary: 0, unit: '', label: '', error: 'Sales > 0 and costs ≥ 0 required.' };
      const cogsPct = (n.foodBevCogs / n.totalSales) * 100;
      const laborPct = (n.laborPayroll / n.totalSales) * 100;
      const primeDollars = n.foodBevCogs + n.laborPayroll;
      const primePct = cogsPct + laborPct;
      return {
        primary: fmtNum(primePct, 1),
        unit: '% Prime Cost',
        label: primePct <= 60 ? 'Restaurant Prime Cost (Healthy ≤ 60%)' : 'Restaurant Prime Cost (Elevated > 60%)',
        secondary: [
          { label: 'Food & Bev COGS %', value: `${fmtNum(cogsPct, 1)}%` },
          { label: 'Total Labor Cost %', value: `${fmtNum(laborPct, 1)}%` },
          { label: 'Remaining Margin for Rent & Profit', value: `$${fmtStr(n.totalSales - primeDollars, 0)} (${fmtNum(100 - primePct, 1)}%)` },
        ],
        steps: [`$${fmtStr(primeDollars, 0)} ÷ $${fmtStr(n.totalSales, 0)} = ${fmtNum(primePct, 1)}% (${fmtNum(cogsPct, 1)}% COGS + ${fmtNum(laborPct, 1)}% labor).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'subcontractor-markup-vs-gross-margin-bid-calculator',
    title: 'Contractor Cost-Plus Markup vs Gross Margin Bid Converter',
    category: 'business-tax',
    formulaDisplay: 'Bid Price = Cost / (1 − Target Margin%);  Markup% = Margin% / (1 − Margin%)',
    inputs: [
      { id: 'jobCost', label: 'Estimated Direct Job Cost', type: 'number', prefix: '$', defaultValue: 85000, min: 1, max: 1e11, step: 1000 },
      { id: 'targetMarginPct', label: 'Desired Gross Margin % of Bid', type: 'number', suffix: '%', defaultValue: 25, min: 0, max: 95, step: 1 },
    ],
    compute: (n) => {
      if (n.jobCost <= 0 || n.targetMarginPct < 0 || n.targetMarginPct >= 100) return { primary: 0, unit: '', label: '', error: 'Cost > 0 and margin 0–99% required.' };
      const m = n.targetMarginPct / 100;
      const bid = n.jobCost / (1 - m);
      const profit = bid - n.jobCost;
      const requiredMarkup = (m / (1 - m)) * 100;
      return {
        primary: fmtNum(bid, 0),
        unit: '$ Bid Price',
        label: 'Required Customer Quote for Target Margin',
        secondary: [
          { label: 'Required Cost-Plus Markup %', value: `${fmtNum(requiredMarkup, 2)}%` },
          { label: 'Expected Gross Profit', value: `$${fmtStr(profit, 0)}` },
        ],
        steps: [`To achieve a ${n.targetMarginPct}% gross margin, apply a ${fmtNum(requiredMarkup, 2)}% markup on $${fmtStr(n.jobCost, 0)} cost.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'fifo-vs-lifo-inventory-cogs-tax-impact-calculator',
    title: 'FIFO vs LIFO Inventory COGS & Tax Shield Calculator',
    category: 'business-tax',
    formulaDisplay: 'LIFO Reserve Diff = COGS(LIFO) − COGS(FIFO);  Tax Shield = Diff × Tax Rate',
    inputs: [
      { id: 'begUnits', label: 'Beginning Inventory Units', type: 'number', defaultValue: 2000, min: 0, max: 1e9, step: 100 },
      { id: 'begCost', label: 'Beginning Unit Cost', type: 'number', prefix: '$', defaultValue: 20, min: 0.01, max: 1e6, step: 1 },
      { id: 'purchUnits', label: 'Units Purchased in Period', type: 'number', defaultValue: 3000, min: 0, max: 1e9, step: 100 },
      { id: 'purchCost', label: 'New Purchase Unit Cost', type: 'number', prefix: '$', defaultValue: 26, min: 0.01, max: 1e6, step: 1 },
      { id: 'soldUnits', label: 'Total Units Sold', type: 'number', defaultValue: 3400, min: 0, max: 2e9, step: 100 },
      { id: 'taxRatePct', label: 'Corporate Tax Rate', type: 'number', suffix: '%', defaultValue: 25, min: 0, max: 60, step: 1 },
    ],
    compute: (n) => {
      const avail = n.begUnits + n.purchUnits;
      if (n.soldUnits > avail) return { primary: 0, unit: '', label: '', error: 'Units sold cannot exceed beginning + purchased units.' };
      const totalGoods = n.begUnits * n.begCost + n.purchUnits * n.purchCost;
      const fifoSoldBeg = Math.min(n.soldUnits, n.begUnits);
      const fifoSoldPurch = n.soldUnits - fifoSoldBeg;
      const fifoCogs = fifoSoldBeg * n.begCost + fifoSoldPurch * n.purchCost;
      const lifoSoldPurch = Math.min(n.soldUnits, n.purchUnits);
      const lifoSoldBeg = n.soldUnits - lifoSoldPurch;
      const lifoCogs = lifoSoldPurch * n.purchCost + lifoSoldBeg * n.begCost;
      const diff = lifoCogs - fifoCogs;
      const taxSaved = diff * (n.taxRatePct / 100);
      return {
        primary: fmtNum(taxSaved, 0),
        unit: '$ Tax Shield (LIFO)',
        label: 'LIFO vs FIFO Corporate Tax Difference',
        secondary: [
          { label: 'FIFO Cost of Goods Sold', value: `$${fmtStr(fifoCogs, 0)} (End Inv: $${fmtStr(totalGoods - fifoCogs, 0)})` },
          { label: 'LIFO Cost of Goods Sold', value: `$${fmtStr(lifoCogs, 0)} (End Inv: $${fmtStr(totalGoods - lifoCogs, 0)})` },
          { label: 'COGS Variance (LIFO − FIFO)', value: `$${fmtStr(diff, 0)}` },
        ],
        steps: [`LIFO COGS $${fmtStr(lifoCogs, 0)} vs FIFO COGS $${fmtStr(fifoCogs, 0)} → $${fmtStr(diff, 0)} × ${n.taxRatePct}% = $${fmtStr(taxSaved, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'early-payment-discount-2-10-net-30-apr-calculator',
    title: 'Trade Credit Early-Payment Discount (2/10 Net 30 APR) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Implied APR = (Discount% / (1 − Discount%)) × (365 / (Net Days − Discount Days))',
    inputs: [
      { id: 'invoiceAmount', label: 'Supplier Invoice Gross Value', type: 'number', prefix: '$', defaultValue: 50000, min: 1, max: 1e11, step: 1000 },
      { id: 'discountPct', label: 'Early Payment Discount (%)', type: 'number', suffix: '%', defaultValue: 2, min: 0.1, max: 30, step: 0.25 },
      { id: 'discountDays', label: 'Discount Window (Days)', type: 'number', suffix: 'days', defaultValue: 10, min: 1, max: 90, step: 1 },
      { id: 'netDays', label: 'Full Net Terms Due (Days)', type: 'number', suffix: 'days', defaultValue: 30, min: 2, max: 180, step: 5 },
    ],
    compute: (n) => {
      if (n.netDays <= n.discountDays || n.discountPct <= 0 || n.discountPct >= 100) return { primary: 0, unit: '', label: '', error: 'Net days must exceed discount days and discount < 100%.' };
      const d = n.discountPct / 100;
      const daysFinanced = n.netDays - n.discountDays;
      const simpleApr = (d / (1 - d)) * (365 / daysFinanced) * 100;
      const ear = (Math.pow(1 + d / (1 - d), 365 / daysFinanced) - 1) * 100;
      const dollarSaved = n.invoiceAmount * d;
      return {
        primary: fmtNum(simpleApr, 2),
        unit: '% Implied APR',
        label: 'Annualized Cost of Skipping Supplier Discount',
        secondary: [
          { label: 'Effective Annual Rate (EAR)', value: `${fmtNum(ear, 2)}%` },
          { label: 'Cash Saved on Invoice', value: `$${fmtStr(dollarSaved, 2)}` },
          { label: 'Extra Credit Days Gained if Skipped', value: `${daysFinanced} days` },
        ],
        steps: [`(${n.discountPct}% ÷ ${100 - n.discountPct}%) × (365 ÷ ${daysFinanced} days) = ${fmtNum(simpleApr, 2)}% annualized APR.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sole-prop-vs-llc-s-corp-se-tax-savings-calculator',
    title: 'Sole Prop / Single-Member LLC vs S-Corp SE Tax Savings Calculator',
    category: 'business-tax',
    formulaDisplay: 'Net SE Savings = [SE_Tax(0.9235×Profit) − FICA(Reasonable Salary)] − Admin  (12.4% SS ≤ $184,500 + 2.9% Med)',
    inputs: [
      { id: 'netProfit', label: 'Annual Business Net Profit (Pre-Salary)', type: 'number', prefix: '$', defaultValue: 185000, min: 10000, max: 1e9, step: 5000 },
      { id: 'reasonableSalary', label: 'S-Corp Reasonable W-2 Officer Salary', type: 'number', prefix: '$', defaultValue: 85000, min: 10000, max: 1e8, step: 5000 },
      { id: 'sCorpAdminCost', label: 'Annual Payroll, Bookkeeping & Tax Prep Extra Cost', type: 'number', prefix: '$', defaultValue: 3200, min: 0, max: 50000, step: 200 },
    ],
    compute: (n) => {
      if (n.reasonableSalary > n.netProfit) return { primary: 0, unit: '', label: '', error: 'Reasonable W-2 salary cannot exceed pre-salary net profit.' };
      const ssCap = 184500;
      const soleSeEarnings = 0.9235 * n.netProfit;
      const soleSeTax = Math.min(soleSeEarnings, ssCap) * 0.124 + soleSeEarnings * 0.029;
      const sCorpFica = Math.min(n.reasonableSalary, ssCap) * 0.124 + n.reasonableSalary * 0.029;
      const grossSavings = soleSeTax - sCorpFica;
      const netSavings = grossSavings - n.sCorpAdminCost;
      const distribution = n.netProfit - n.reasonableSalary;
      return {
        primary: fmtNum(netSavings, 0),
        unit: '$ / year Net Savings',
        label: netSavings > 0 ? 'Estimated Annual Net S-Corp Payroll Savings' : 'Stay Sole Prop / LLC (Admin > SE Savings)',
        secondary: [
          { label: 'Sole Prop / LLC Self-Employment Tax', value: `$${fmtStr(soleSeTax, 0)}` },
          { label: 'S-Corp Combined W-2 FICA Tax', value: `$${fmtStr(sCorpFica, 0)}` },
          { label: 'Tax-Free-of-FICA S-Corp Distribution', value: `$${fmtStr(distribution, 0)}` },
        ],
        steps: [`Sole Prop SE $${fmtStr(soleSeTax, 0)} − S-Corp FICA $${fmtStr(sCorpFica, 0)} − $${fmtStr(n.sCorpAdminCost, 0)} admin = $${fmtStr(netSavings, 0)}.`],
      };
    },
  })
];
