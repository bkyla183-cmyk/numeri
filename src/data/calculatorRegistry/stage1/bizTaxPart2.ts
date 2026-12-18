import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1BizTaxPart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'saas-payback-period-gross-margin-cac-calculator',
    title: 'Gross-Margin-Adjusted CAC Payback Period Calculator',
    category: 'business-tax',
    formulaDisplay: 'CAC Payback (Months) = Fully-Loaded CAC / (ARPA × Gross Margin%)',
    inputs: [
      { id: 'cac', label: 'Fully-Loaded Customer Acquisition Cost (CAC)', type: 'number', prefix: '$', defaultValue: 1850, min: 1, max: 1e7, step: 50 },
      { id: 'arpa', label: 'Monthly ARPA (Subscription Revenue / Acct)', type: 'number', prefix: '$', defaultValue: 195, min: 1, max: 1e6, step: 5 },
      { id: 'gmPct', label: 'Subscription Gross Margin (%)', type: 'number', suffix: '%', defaultValue: 78, min: 1, max: 100, step: 1 },
    ],
    compute: (n) => {
      const monthlyGp = n.arpa * (n.gmPct / 100);
      if (monthlyGp <= 0 || n.cac <= 0) return { primary: 0, unit: '', label: '', error: 'CAC, ARPA, and gross margin must be > 0.' };
      const months = n.cac / monthlyGp;
      return {
        primary: fmtNum(months, 1),
        unit: 'months payback',
        label: months <= 12 ? 'Strong Payback (≤ 12 Months)' : 'Extended CAC Recovery Period',
        secondary: [
          { label: 'Monthly Gross Profit per Customer', value: `$${fmtNum(monthlyGp, 2)}` },
          { label: '12-Month Net Cash Contribution / Acct', value: `$${fmtStr(monthlyGp * 12 - n.cac, 0)}` },
        ],
        steps: [`$${fmtStr(n.cac, 0)} ÷ ($${n.arpa} × ${n.gmPct}%) = ${fmtNum(months, 1)} months.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ecommerce-break-even-roas-target-margin-calculator',
    title: 'E-Commerce Break-Even ROAS & Max CPA Calculator',
    category: 'business-tax',
    formulaDisplay: 'Break-Even ROAS = 1 / Contribution Margin%;  Max CPA = AOV × CM%',
    inputs: [
      { id: 'aov', label: 'Average Order Value (AOV)', type: 'number', prefix: '$', defaultValue: 92, min: 1, max: 1e6, step: 2 },
      { id: 'cogs', label: 'Product COGS per Order', type: 'number', prefix: '$', defaultValue: 26, min: 0, max: 1e6, step: 1 },
      { id: 'fulfillPay', label: 'Shipping, Packaging & Card Fee / Order', type: 'number', prefix: '$', defaultValue: 11.5, min: 0, max: 1e5, step: 0.5 },
      { id: 'targetProfitPct', label: 'Desired Net Profit Margin After Ads', type: 'number', suffix: '%', defaultValue: 15, min: 0, max: 80, step: 1 },
    ],
    compute: (n) => {
      if (n.aov <= 0) return { primary: 0, unit: '', label: '', error: 'AOV must be > 0.' };
      const cmDollars = n.aov - n.cogs - n.fulfillPay;
      if (cmDollars <= 0) return { primary: 0, unit: '', label: '', error: 'Pre-ad contribution margin must be positive.' };
      const cmRatio = cmDollars / n.aov;
      const beRoas = 1 / cmRatio;
      const targetNetRatio = cmRatio - n.targetProfitPct / 100;
      const targetRoas = targetNetRatio > 0 ? 1 / targetNetRatio : 0;
      return {
        primary: fmtNum(beRoas, 2),
        unit: '× Break-Even ROAS',
        label: 'Minimum ROAS to Break Even on First Order',
        secondary: [
          { label: 'Pre-Ad Contribution Margin', value: `$${fmtNum(cmDollars, 2)} (${fmtNum(cmRatio * 100, 1)}%)` },
          { label: `Target ROAS (For ${n.targetProfitPct}% Net Profit)`, value: targetRoas > 0 ? `${fmtNum(targetRoas, 2)}×` : 'Exceeds Unit Margin' },
          { label: 'Max Break-Even Ad CPA', value: `$${fmtNum(cmDollars, 2)}` },
        ],
        steps: [`1 ÷ ${fmtNum(cmRatio * 100, 1)}% contribution margin = ${fmtNum(beRoas, 2)}× break-even ROAS.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'email-marketing-roi-open-click-attribution-calculator',
    title: 'Email Campaign Funnel (Open, CTR, Conversion & ROI) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Attributed Rev = List × Open% × Click-of-Open% × CVR% × AOV',
    inputs: [
      { id: 'listSize', label: 'Delivered Campaign Recipients', type: 'number', defaultValue: 50000, min: 1, max: 1e9, step: 1000 },
      { id: 'openPct', label: 'Unique Open Rate (%)', type: 'number', suffix: '%', defaultValue: 36, min: 0.1, max: 100, step: 1 },
      { id: 'ctorPct', label: 'Click-to-Open Rate (CTOR %)', type: 'number', suffix: '%', defaultValue: 11, min: 0.1, max: 100, step: 0.5 },
      { id: 'cvrPct', label: 'Landing Page Conversion Rate (%)', type: 'number', suffix: '%', defaultValue: 4.5, min: 0.1, max: 100, step: 0.5 },
      { id: 'aov', label: 'Average Order Gross Profit / AOV', type: 'number', prefix: '$', defaultValue: 68, min: 1, max: 1e6, step: 2 },
      { id: 'campaignCost', label: 'ESP Platform + Creative Production Cost', type: 'number', prefix: '$', defaultValue: 850, min: 1, max: 1e7, step: 50 },
    ],
    compute: (n) => {
      if (n.listSize <= 0 || n.campaignCost <= 0) return { primary: 0, unit: '', label: '', error: 'List size and campaign cost must be > 0.' };
      const clicks = n.listSize * (n.openPct / 100) * (n.ctorPct / 100);
      const orders = clicks * (n.cvrPct / 100);
      const rev = orders * n.aov;
      const roi = ((rev - n.campaignCost) / n.campaignCost) * 100;
      return {
        primary: fmtNum(roi, 0),
        unit: '% Campaign ROI',
        label: 'Email Campaign Return on Investment',
        secondary: [
          { label: 'Projected Attributed Revenue', value: `$${fmtStr(rev, 0)}` },
          { label: 'Unique Link Clicks & Orders', value: `${fmtStr(Math.round(clicks), 0)} clicks → ${fmtNum(orders, 1)} orders` },
          { label: 'Revenue per 1,000 Emails Sent', value: `$${fmtNum((rev / n.listSize) * 1000, 2)}` },
        ],
        steps: [`${fmtStr(Math.round(clicks), 0)} clicks × ${n.cvrPct}% CVR × $${n.aov} = $${fmtStr(rev, 0)} revenue (${fmtNum(roi, 0)}% ROI).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'influencer-cpm-cpe-sponsorship-roi-calculator',
    title: 'Influencer Sponsorship CPM, CPE & Break-Even ROI Calculator',
    category: 'business-tax',
    formulaDisplay: 'CPM = (Fee / Views) × 1,000;  CPE = Fee / Engagements',
    inputs: [
      { id: 'sponsorFee', label: 'Total Creator Sponsorship Fee + Product Cost', type: 'number', prefix: '$', defaultValue: 3500, min: 1, max: 1e8, step: 100 },
      { id: 'estViews', label: 'Expected Campaign Views / Impressions', type: 'number', defaultValue: 140000, min: 100, max: 1e10, step: 5000 },
      { id: 'engRatePct', label: 'Creator Average Engagement Rate (%)', type: 'number', suffix: '%', defaultValue: 4.2, min: 0.1, max: 60, step: 0.2 },
      { id: 'profitPerSale', label: 'Gross Profit per Customer Order', type: 'number', prefix: '$', defaultValue: 42, min: 1, max: 1e6, step: 2 },
    ],
    compute: (n) => {
      if (n.estViews <= 0 || n.sponsorFee <= 0 || n.profitPerSale <= 0) return { primary: 0, unit: '', label: '', error: 'Views, fee, and unit profit must be > 0.' };
      const cpm = (n.sponsorFee / n.estViews) * 1000;
      const engagements = n.estViews * (n.engRatePct / 100);
      const cpe = n.sponsorFee / Math.max(1, engagements);
      const beOrders = Math.ceil(n.sponsorFee / n.profitPerSale);
      return {
        primary: fmtNum(cpm, 2),
        unit: '$ Effective CPM',
        label: 'Sponsorship Cost per 1,000 Impressions',
        secondary: [
          { label: 'Cost per Engagement (CPE)', value: `$${fmtNum(cpe, 3)}` },
          { label: 'Break-Even Orders Needed', value: `${fmtStr(beOrders, 0)} orders` },
        ],
        steps: [`($${fmtStr(n.sponsorFee, 0)} ÷ ${fmtStr(n.estViews, 0)}) × 1,000 = $${fmtNum(cpm, 2)} CPM.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'retail-gmroi-gross-margin-return-inventory-calculator',
    title: 'Retail GMROI (Gross Margin Return on Inventory Investment) Calculator',
    category: 'business-tax',
    formulaDisplay: 'GMROI = Annual Gross Margin Dollars / Average Inventory Cost',
    inputs: [
      { id: 'annualSales', label: 'Annual Category Net Sales', type: 'number', prefix: '$', defaultValue: 960000, min: 1, max: 1e12, step: 25000 },
      { id: 'grossMarginPct', label: 'Category Gross Margin (%)', type: 'number', suffix: '%', defaultValue: 46, min: 1, max: 99, step: 1 },
      { id: 'avgInvCost', label: 'Average Inventory Value at Cost', type: 'number', prefix: '$', defaultValue: 160000, min: 1, max: 1e12, step: 5000 },
    ],
    compute: (n) => {
      if (n.avgInvCost <= 0 || n.annualSales <= 0) return { primary: 0, unit: '', label: '', error: 'Sales and average inventory cost must be > 0.' };
      const gmDollars = n.annualSales * (n.grossMarginPct / 100);
      const gmroi = gmDollars / n.avgInvCost;
      const cogs = n.annualSales - gmDollars;
      const turns = cogs / n.avgInvCost;
      return {
        primary: fmtNum(gmroi, 2),
        unit: '× GMROI ($/$)',
        label: gmroi >= 2.5 ? 'Strong Merchandise Return (≥ $2.50/$1)' : 'Gross Margin Return on Inventory',
        secondary: [
          { label: 'Annual Gross Profit Dollars', value: `$${fmtStr(gmDollars, 0)}` },
          { label: 'Inventory Turns per Year', value: `${fmtNum(turns, 2)}×` },
        ],
        steps: [`$${fmtStr(gmDollars, 0)} gross profit ÷ $${fmtStr(n.avgInvCost, 0)} avg inventory = $${fmtNum(gmroi, 2)} returned per $1 stocked.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'retail-sales-per-square-foot-productivity-calculator',
    title: 'Retail Store Sales per Square Foot & Rent Ratio Calculator',
    category: 'business-tax',
    formulaDisplay: 'Sales / SqFt = Annual Net Store Sales / Selling Floor Square Footage',
    inputs: [
      { id: 'annualSales', label: 'Annual Net Store Revenue', type: 'number', prefix: '$', defaultValue: 1450000, min: 1, max: 1e12, step: 25000 },
      { id: 'sellingSqFt', label: 'Selling Floor Space', type: 'number', suffix: 'sq ft', defaultValue: 2400, min: 50, max: 1e7, step: 100 },
      { id: 'annualRent', label: 'Total Annual Lease Occupancy Cost', type: 'number', prefix: '$', defaultValue: 108000, min: 0, max: 1e10, step: 2000 },
    ],
    compute: (n) => {
      if (n.sellingSqFt <= 0 || n.annualSales <= 0) return { primary: 0, unit: '', label: '', error: 'Sales and square footage must be > 0.' };
      const spsf = n.annualSales / n.sellingSqFt;
      const rentPct = (n.annualRent / n.annualSales) * 100;
      return {
        primary: fmtNum(spsf, 0),
        unit: '$ / sq ft / yr',
        label: 'Annual Retail Sales Productivity per Sq Ft',
        secondary: [
          { label: 'Occupancy Cost % of Sales', value: `${fmtNum(rentPct, 1)}%` },
          { label: 'Monthly Sales per Sq Ft', value: `$${fmtNum(spsf / 12, 2)}/sq ft/mo` },
        ],
        steps: [`$${fmtStr(n.annualSales, 0)} ÷ ${fmtStr(n.sellingSqFt, 0)} sq ft = $${fmtStr(spsf, 0)}/sq ft.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'inventory-shrinkage-rate-loss-margin-calculator',
    title: 'Inventory Shrinkage Rate & Sales Recovery Impact Calculator',
    category: 'business-tax',
    formulaDisplay: 'Shrink % = (Book Inventory − Physical Count) / Period Sales',
    inputs: [
      { id: 'bookInv', label: 'Book Inventory Value (ERP)', type: 'number', prefix: '$', defaultValue: 540000, min: 0, max: 1e12, step: 5000 },
      { id: 'physInv', label: 'Physical Audit Count Value', type: 'number', prefix: '$', defaultValue: 518000, min: 0, max: 1e12, step: 5000 },
      { id: 'periodSales', label: 'Period Retail Sales', type: 'number', prefix: '$', defaultValue: 1800000, min: 1, max: 1e13, step: 25000 },
      { id: 'netMarginPct', label: 'Store Net Profit Margin (%)', type: 'number', suffix: '%', defaultValue: 8, min: 0.5, max: 60, step: 0.5 },
    ],
    compute: (n) => {
      if (n.periodSales <= 0 || n.netMarginPct <= 0) return { primary: 0, unit: '', label: '', error: 'Sales and profit margin must be > 0.' };
      const loss = n.bookInv - n.physInv;
      const shrinkPct = (loss / n.periodSales) * 100;
      const salesToRecover = Math.max(0, loss) / (n.netMarginPct / 100);
      return {
        primary: fmtNum(shrinkPct, 2),
        unit: '% Shrinkage Rate',
        label: 'Inventory Shrinkage Percentage of Sales',
        secondary: [
          { label: 'Inventory Dollar Variance', value: `$${fmtStr(loss, 0)}` },
          { label: `Extra Sales Needed to Recover Loss (at ${n.netMarginPct}% NPM)`, value: `$${fmtStr(salesToRecover, 0)}` },
        ],
        steps: [`($${fmtStr(n.bookInv, 0)} − $${fmtStr(n.physInv, 0)}) ÷ $${fmtStr(n.periodSales, 0)} = ${fmtNum(shrinkPct, 2)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'takt-time-manufacturing-line-balancing-calculator',
    title: 'Lean Takt Time & Workstations Line Balancing Calculator',
    category: 'business-tax',
    formulaDisplay: 'Takt Time = Net Available Production Seconds / Daily Customer Demand',
    inputs: [
      { id: 'shiftHrs', label: 'Net Available Production Hours / Day', type: 'number', suffix: 'hrs', defaultValue: 7.5, min: 0.5, max: 24, step: 0.5 },
      { id: 'dailyDemand', label: 'Daily Customer Unit Demand', type: 'number', suffix: 'units', defaultValue: 450, min: 1, max: 1e7, step: 10 },
      { id: 'totalWorkContentSec', label: 'Total Manual Assembly Work Content', type: 'number', suffix: 'sec', defaultValue: 210, min: 1, max: 1e6, step: 5 },
    ],
    compute: (n) => {
      if (n.shiftHrs <= 0 || n.dailyDemand <= 0 || n.totalWorkContentSec <= 0) return { primary: 0, unit: '', label: '', error: 'Hours, demand, and work content must be > 0.' };
      const availSec = n.shiftHrs * 3600;
      const taktSec = availSec / n.dailyDemand;
      const minStations = Math.ceil(n.totalWorkContentSec / taktSec);
      const lineEfficiency = (n.totalWorkContentSec / (minStations * taktSec)) * 100;
      return {
        primary: fmtNum(taktSec, 1),
        unit: 'sec / unit Takt',
        label: 'Required Production Cadence (Takt Time)',
        secondary: [
          { label: 'Theoretical Minimum Workstations', value: `${minStations} stations` },
          { label: 'Line Balancing Efficiency', value: `${fmtNum(lineEfficiency, 1)}%` },
          { label: 'Required Throughput Rate', value: `${fmtNum(n.dailyDemand / n.shiftHrs, 1)} units/hr` },
        ],
        steps: [`${fmtStr(availSec, 0)} sec ÷ ${n.dailyDemand} units = ${fmtNum(taktSec, 1)} sec/unit → ${minStations} stations.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'freight-dimensional-dim-weight-shipping-calculator',
    title: 'Parcel Dimensional (DIM) Weight & Billable Freight Weight Calculator',
    category: 'business-tax',
    formulaDisplay: 'DIM Weight (lbs) = ceil((L × W × H) / DIM Divisor); Billable = max(Actual, DIM)',
    inputs: [
      { id: 'lengthIn', label: 'Box Length (Inches)', type: 'number', suffix: 'in', defaultValue: 18, min: 1, max: 200, step: 1 },
      { id: 'widthIn', label: 'Box Width (Inches)', type: 'number', suffix: 'in', defaultValue: 14, min: 1, max: 200, step: 1 },
      { id: 'heightIn', label: 'Box Height (Inches)', type: 'number', suffix: 'in', defaultValue: 12, min: 1, max: 200, step: 1 },
      { id: 'actualLb', label: 'Actual Scale Weight', type: 'number', suffix: 'lbs', defaultValue: 14.5, min: 0.1, max: 10000, step: 0.5 },
      { id: 'dimDivisor', label: 'Carrier DIM Divisor (139 Commercial / 166 Ground)', type: 'select', defaultValue: '139', options: [{ label: '139 (UPS / FedEx Standard)', value: '139' }, { label: '166 (USPS / Discounted Ground)', value: '166' }] },
    ],
    compute: (n, raw) => {
      if (n.lengthIn <= 0 || n.widthIn <= 0 || n.heightIn <= 0 || n.actualLb <= 0) return { primary: 0, unit: '', label: '', error: 'Box dimensions and actual weight must be > 0.' };
      const div = Number(raw.dimDivisor ?? 139) || 139;
      const cuIn = n.lengthIn * n.widthIn * n.heightIn;
      const dimLb = Math.ceil(cuIn / div);
      const billable = Math.max(Math.ceil(n.actualLb), dimLb);
      return {
        primary: String(billable),
        unit: 'lbs Billable',
        label: dimLb > n.actualLb ? 'Dimensional Weight Dominates (Oversized Box)' : 'Actual Scale Weight Governs Rate',
        secondary: [
          { label: 'Calculated DIM Weight', value: `${dimLb} lbs` },
          { label: 'Box Cubic Volume', value: `${fmtStr(cuIn, 0)} in³ (${fmtNum(cuIn / 1728, 2)} ft³)` },
        ],
        steps: [`(${n.lengthIn}×${n.widthIn}×${n.heightIn}) ÷ ${div} = ${fmtNum(cuIn / div, 1)} → ${dimLb} lbs DIM vs ${n.actualLb} lbs actual.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'landed-cost-import-tariff-duty-margin-calculator',
    title: 'Import Landed Cost (FOB + Ocean Freight + Tariff Duty) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Unit Landed Cost = (FOB + Ocean/Air Freight + Insurance + Customs Duty) / Qty',
    inputs: [
      { id: 'fobTotal', label: 'Supplier FOB Invoice Total', type: 'number', prefix: '$', defaultValue: 45000, min: 1, max: 1e11, step: 1000 },
      { id: 'freightIns', label: 'International Freight, Drayage & Cargo Insurance', type: 'number', prefix: '$', defaultValue: 6200, min: 0, max: 1e10, step: 200 },
      { id: 'dutyPct', label: 'Harmonized Tariff / Customs Duty Rate', type: 'number', suffix: '%', defaultValue: 12.5, min: 0, max: 100, step: 0.5 },
      { id: 'brokerFee', label: 'Customs Brokerage, MPF & Harbor Fees', type: 'number', prefix: '$', defaultValue: 750, min: 0, max: 1e9, step: 50 },
      { id: 'units', label: 'Total Imported Units in Shipment', type: 'number', defaultValue: 3000, min: 1, max: 1e9, step: 100 },
    ],
    compute: (n) => {
      if (n.fobTotal <= 0 || n.units <= 0) return { primary: 0, unit: '', label: '', error: 'FOB value and units must be > 0.' };
      const dutyDollars = n.fobTotal * (n.dutyPct / 100);
      const totalLanded = n.fobTotal + n.freightIns + dutyDollars + n.brokerFee;
      const unitLanded = totalLanded / n.units;
      const upliftPct = ((totalLanded - n.fobTotal) / n.fobTotal) * 100;
      return {
        primary: fmtNum(unitLanded, 2),
        unit: '$ / unit Landed',
        label: 'True Landed Unit Cost at Warehouse',
        secondary: [
          { label: 'Total Shipment Landed Value', value: `$${fmtStr(totalLanded, 0)}` },
          { label: 'Customs Duty & Tariff Charge', value: `$${fmtStr(dutyDollars, 0)}` },
          { label: 'Total Import Uplift Over FOB', value: `+${fmtNum(upliftPct, 1)}%` },
        ],
        steps: [`Total $${fmtStr(totalLanded, 0)} ÷ ${fmtStr(n.units, 0)} units = $${fmtNum(unitLanded, 2)}/unit.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bundle-pricing-discount-margin-erosion-calculator',
    title: 'Product Bundle Discount & Profit Margin Erosion Calculator',
    category: 'business-tax',
    formulaDisplay: 'Bundle Profit = (Standalone Sum × (1 − Disc%)) − Sum(COGS); Break-Even Lift = Old CM / New CM',
    inputs: [
      { id: 'standalonePrice', label: 'Combined Standalone Retail Price', type: 'number', prefix: '$', defaultValue: 150, min: 1, max: 1e6, step: 5 },
      { id: 'bundleCogs', label: 'Combined Bundle COGS & Extra Pick Cost', type: 'number', prefix: '$', defaultValue: 55, min: 0, max: 1e6, step: 1 },
      { id: 'discountPct', label: 'Promotional Bundle Discount (%)', type: 'number', suffix: '%', defaultValue: 20, min: 0, max: 85, step: 2 },
    ],
    compute: (n) => {
      if (n.standalonePrice <= 0) return { primary: 0, unit: '', label: '', error: 'Standalone price must be > 0.' };
      const bundlePrice = n.standalonePrice * (1 - n.discountPct / 100);
      const oldGm = n.standalonePrice - n.bundleCogs;
      const newGm = bundlePrice - n.bundleCogs;
      const newGmPct = (newGm / Math.max(0.01, bundlePrice)) * 100;
      const reqVolLift = newGm > 0 ? ((oldGm / newGm) - 1) * 100 : 0;
      return {
        primary: fmtNum(newGmPct, 1),
        unit: '% Bundle Margin',
        label: 'Post-Discount Gross Margin Percentage',
        secondary: [
          { label: 'Customer Bundle Price', value: `$${fmtNum(bundlePrice, 2)} (Profit: $${fmtNum(newGm, 2)})` },
          { label: 'Volume Lift Needed to Maintain Total Profit', value: newGm > 0 ? `+${fmtNum(reqVolLift, 1)}% units` : 'Loss on Every Bundle' },
        ],
        steps: [`Discounted price $${fmtNum(bundlePrice, 2)} − $${n.bundleCogs} COGS = $${fmtNum(newGm, 2)} (${fmtNum(newGmPct, 1)}%).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'tiered-volume-rebate-net-realized-price-calculator',
    title: 'B2B Volume Rebate & Net Realized Pocket Price Calculator',
    category: 'business-tax',
    formulaDisplay: 'Net Pocket Revenue = List Invoice × (1 − Volume Rebate% − Co-Op Marketing%)',
    inputs: [
      { id: 'grossSales', label: 'Annual Customer Gross Invoice Volume', type: 'number', prefix: '$', defaultValue: 500000, min: 1, max: 1e12, step: 10000 },
      { id: 'rebatePct', label: 'Retroactive Annual Volume Rebate (%)', type: 'number', suffix: '%', defaultValue: 6.5, min: 0, max: 40, step: 0.5 },
      { id: 'coopPct', label: 'MDF / Co-Op Marketing & Early Pay Allowance', type: 'number', suffix: '%', defaultValue: 2.5, min: 0, max: 30, step: 0.5 },
      { id: 'grossListGmPct', label: 'List Price Gross Margin (%)', type: 'number', suffix: '%', defaultValue: 42, min: 1, max: 99, step: 1 },
    ],
    compute: (n) => {
      if (n.grossSales <= 0) return { primary: 0, unit: '', label: '', error: 'Gross sales must be > 0.' };
      const totalGivebackPct = n.rebatePct + n.coopPct;
      const pocketRev = n.grossSales * (1 - totalGivebackPct / 100);
      const cogs = n.grossSales * (1 - n.grossListGmPct / 100);
      const pocketGm = pocketRev - cogs;
      const pocketGmPct = (pocketGm / Math.max(1, pocketRev)) * 100;
      return {
        primary: fmtNum(pocketRev, 0),
        unit: '$ Net Pocket Revenue',
        label: 'Net Realized Revenue After Off-Invoice Rebates',
        secondary: [
          { label: 'Total Rebates & MDF Accrued', value: `$${fmtStr(n.grossSales - pocketRev, 0)} (${fmtNum(totalGivebackPct, 1)}%)` },
          { label: 'True Pocket Gross Margin', value: `${fmtNum(pocketGmPct, 1)}% ($${fmtStr(pocketGm, 0)})` },
        ],
        steps: [`$${fmtStr(n.grossSales, 0)} × (1 − ${fmtNum(totalGivebackPct, 1)}%) = $${fmtStr(pocketRev, 0)} pocket revenue.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'agency-retainer-blended-hourly-margin-calculator',
    title: 'Agency Retainer Delivery Margin & Realized Hourly Rate Calculator',
    category: 'business-tax',
    formulaDisplay: 'Realized Rate = Monthly Retainer / Actual Hours;  Delivery Margin = (Rev − Loaded Cost) / Rev',
    inputs: [
      { id: 'retainerFee', label: 'Monthly Client Retainer Fee', type: 'number', prefix: '$', defaultValue: 18000, min: 1, max: 1e9, step: 500 },
      { id: 'hoursLogged', label: 'Total Team Hours Logged on Account / Mo', type: 'number', suffix: 'hrs', defaultValue: 112, min: 1, max: 10000, step: 5 },
      { id: 'loadedCostPerHr', label: 'Blended Loaded Staff Cost per Hour', type: 'number', prefix: '$', defaultValue: 78, min: 1, max: 5000, step: 2 },
    ],
    compute: (n) => {
      if (n.retainerFee <= 0 || n.hoursLogged <= 0) return { primary: 0, unit: '', label: '', error: 'Retainer fee and hours logged must be > 0.' };
      const realizedRate = n.retainerFee / n.hoursLogged;
      const deliveryCost = n.hoursLogged * n.loadedCostPerHr;
      const gmDollars = n.retainerFee - deliveryCost;
      const gmPct = (gmDollars / n.retainerFee) * 100;
      return {
        primary: fmtNum(gmPct, 1),
        unit: '% Delivery Margin',
        label: gmPct >= 50 ? 'Healthy Agency Account Margin (≥ 50%)' : 'Scope Creep Margin Compression',
        secondary: [
          { label: 'Effective Realized Hourly Rate', value: `$${fmtNum(realizedRate, 2)}/hr` },
          { label: 'Monthly Gross Profit on Retainer', value: `$${fmtStr(gmDollars, 0)}` },
        ],
        steps: [`$${fmtStr(n.retainerFee, 0)} − (${n.hoursLogged} hrs × $${n.loadedCostPerHr}) = $${fmtStr(gmDollars, 0)} (${fmtNum(gmPct, 1)}%).`],
      };
    },
  })
];
