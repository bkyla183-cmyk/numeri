import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2BizTaxPart4Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'affiliate-partner-commission-tier-roas-margin-calculator',
    title: 'Affiliate & Partner Program Commission Tier & Net ROAS Margin Calculator',
    category: 'business-tax',
    formulaDisplay: 'Net Partner Contribution = Revenue × (GM% − Affiliate Commission%) − Platform Fee',
    inputs: [
      { id: 'partnerSales', label: 'Monthly Partner-Attributed Sales ($)', type: 'number', prefix: '$', defaultValue: 90000, min: 0, max: 1e10, step: 5000 },
      { id: 'grossMarginPct', label: 'Product Gross Margin Before Affiliate (%)', type: 'number', suffix: '%', defaultValue: 62, min: 5, max: 98, step: 2 },
      { id: 'commPct', label: 'Affiliate Commission Payout Rate (%)', type: 'number', suffix: '%', defaultValue: 18, min: 1, max: 60, step: 1 },
      { id: 'networkFeePct', label: 'Affiliate Network Override Fee (% of Payout)', type: 'number', suffix: '%', defaultValue: 20, min: 0, max: 50, step: 5 },
      { id: 'platformFixed', label: 'Monthly Tracking SaaS Fixed Cost ($)', type: 'number', prefix: '$', defaultValue: 600, min: 0, max: 50000, step: 100 },
    ],
    compute: (n) => {
      const payout = n.partnerSales * (n.commPct / 100);
      const netFee = payout * (n.networkFeePct / 100);
      const totalPartnerCost = payout + netFee + n.platformFixed;
      const gpBefore = n.partnerSales * (n.grossMarginPct / 100);
      const netProfit = gpBefore - totalPartnerCost;
      const roas = totalPartnerCost > 0 ? n.partnerSales / totalPartnerCost : 0;
      return {
        primary: fmtStr(netProfit, 0),
        unit: '$ Monthly Net Partner Profit',
        label: `Channel ROAS: ${fmtNum(roas, 2)}x | Net Contribution Margin: ${n.partnerSales > 0 ? fmtNum((netProfit / n.partnerSales) * 100, 1) : '0.0'}%`,
        secondary: [
          { label: 'Publisher Commission + Network Fee', value: `$${fmtStr(payout + netFee, 0)}` },
          { label: 'Break-Even Max Commission Ceiling', value: `${fmtNum(Math.max(0, n.grossMarginPct / (1 + n.networkFeePct / 100)), 1)}%` },
        ],
        steps: [`Gross profit $${fmtStr(gpBefore, 0)} − Total partner cost $${fmtStr(totalPartnerCost, 0)} = $${fmtStr(netProfit, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'hr-compa-ratio-salary-band-penetration-calculator',
    title: 'HR Compensation Compa-Ratio & Pay Band Range Penetration Calculator',
    category: 'business-tax',
    formulaDisplay: 'Compa-Ratio = Salary / Band Midpoint; Penetration = (Salary − Min) / (Max − Min)',
    inputs: [
      { id: 'actualSalary', label: 'Employee Base Annual Salary ($)', type: 'number', prefix: '$', defaultValue: 118000, min: 1000, max: 1e7, step: 2000 },
      { id: 'bandMin', label: 'Pay Grade Band Minimum ($)', type: 'number', prefix: '$', defaultValue: 96000, min: 1000, max: 1e7, step: 2000 },
      { id: 'bandMid', label: 'Pay Grade Market Midpoint ($)', type: 'number', prefix: '$', defaultValue: 120000, min: 1000, max: 1e7, step: 2000 },
      { id: 'bandMax', label: 'Pay Grade Band Maximum ($)', type: 'number', prefix: '$', defaultValue: 144000, min: 1000, max: 1e7, step: 2000 },
    ],
    compute: (n) => {
      if (n.bandMid <= 0 || n.bandMax <= n.bandMin) return { primary: 0, unit: '', label: '', error: 'Band max must exceed band min, with positive midpoint.' };
      const compaRatio = (n.actualSalary / n.bandMid) * 100;
      const penetration = ((n.actualSalary - n.bandMin) / (n.bandMax - n.bandMin)) * 100;
      const headroomToMid = n.bandMid - n.actualSalary;
      const bandQuartile = penetration < 25 ? 'Q1 (Developing)' : penetration < 50 ? 'Q2 (Proficient)' : penetration < 75 ? 'Q3 (Seasoned)' : 'Q4 (Top-of-Band)';
      return {
        primary: `${fmtNum(compaRatio, 1)}%`,
        unit: 'Compa-Ratio vs Midpoint',
        label: `Range Penetration: ${fmtNum(penetration, 1)}% (${bandQuartile})`,
        secondary: [
          { label: 'Salary Spread Width ((Max−Min)/Min)', value: `${fmtNum(((n.bandMax - n.bandMin) / n.bandMin) * 100, 1)}%` },
          { label: 'Dollar Gap to Band Midpoint', value: `${headroomToMid >= 0 ? '+' : '-'}$${fmtStr(Math.abs(headroomToMid), 0)}` },
        ],
        steps: [`$${n.actualSalary} ÷ $${n.bandMid} = ${fmtNum(compaRatio, 1)}% compa-ratio; Penetration = ${fmtNum(penetration, 1)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'vendor-consolidation-volume-tier-discount-savings-calculator',
    title: 'Procurement Vendor Consolidation & Volume Tier Rebate Savings Calculator',
    category: 'business-tax',
    formulaDisplay: 'Total Savings = Consolidated Spend × Tier Discount% + (Eliminated Vendors × Admin Cost/Vendor)',
    inputs: [
      { id: 'annualSpend', label: 'Consolidatable Category Annual Spend ($)', type: 'number', prefix: '$', defaultValue: 1400000, min: 1000, max: 1e11, step: 25000 },
      { id: 'currentVendors', label: 'Current Fragmented Vendor Count', type: 'number', unit: 'vendors', defaultValue: 9, min: 2, max: 500, step: 1 },
      { id: 'targetVendors', label: 'Target Preferred Suppliers', type: 'number', unit: 'vendors', defaultValue: 2, min: 1, max: 100, step: 1 },
      { id: 'tierDiscPct', label: 'Negotiated Volume Discount Gain (%)', type: 'number', suffix: '%', defaultValue: 5.5, min: 0, max: 40, step: 0.5 },
      { id: 'adminPerVendor', label: 'Annual Onboarding, AP & Audit Cost / Vendor ($)', type: 'number', prefix: '$', defaultValue: 4200, min: 0, max: 100000, step: 200 },
    ],
    compute: (n) => {
      const priceSavings = n.annualSpend * (n.tierDiscPct / 100);
      const reducedVendors = Math.max(0, n.currentVendors - n.targetVendors);
      const adminSavings = reducedVendors * n.adminPerVendor;
      const total = priceSavings + adminSavings;
      return {
        primary: fmtStr(total, 0),
        unit: '$ Total Annual Procurement Savings',
        label: `Unit Price Savings $${fmtStr(priceSavings, 0)} + Vendor Admin Reduction $${fmtStr(adminSavings, 0)}`,
        secondary: [
          { label: 'Total Cost Reduction % of Category Spend', value: `${fmtNum((total / Math.max(1, n.annualSpend)) * 100, 2)}%` },
          { label: 'Average Spend per Retained Supplier', value: `$${fmtStr((n.annualSpend - priceSavings) / Math.max(1, n.targetVendors), 0)}` },
        ],
        steps: [`Price discount $${fmtStr(priceSavings, 0)} + ${reducedVendors} cut vendors × $${n.adminPerVendor} = $${fmtStr(total, 0)}/yr.`],
      };
    },
  })
];
