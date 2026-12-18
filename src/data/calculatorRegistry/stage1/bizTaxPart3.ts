import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';
import { solveProgressiveBrackets } from '../../../engine/kernels/financeKernels';

export const stage1BizTaxPart3Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'germany-einkommensteuer-income-tax-calculator',
    title: 'Germany Einkommensteuer (Income Tax & SolZ) Calculator',
    category: 'business-tax',
    formulaDisplay: '§32a EStG 2026 Progressive Zones + 5.5% Solidaritätszuschlag',
    inputs: [
      { id: 'taxableEur', label: 'Taxable Income (zvE)', type: 'number', prefix: '€', defaultValue: 68000, min: 0, max: 1e9, step: 1000 },
      { id: 'filingClass', label: 'Assessment Mode', type: 'select', defaultValue: 'single', options: [{ label: 'Individual (Grundtarif)', value: 'single' }, { label: 'Married Joint (Splittingtarif)', value: 'joint' }] },
      { id: 'churchPct', label: 'Church Tax Rate (Kirchensteuer)', type: 'select', defaultValue: '0', options: [{ label: 'None (0%)', value: '0' }, { label: 'Bavaria / Baden-Württ. (8%)', value: '8' }, { label: 'Other States (9%)', value: '9' }] },
    ],
    compute: (n, raw) => {
      if (n.taxableEur < 0) return { primary: 0, unit: '', label: '', error: 'Taxable income cannot be negative.' };
      const split = String(raw.filingClass ?? 'single') === 'joint' ? 2 : 1;
      const z = n.taxableEur / split;
      const calcBase = (v: number): number => {
        const x = Math.floor(v);
        if (x <= 12348) return 0;
        if (x <= 17799) { const y = (x - 12348) / 10000; return (914.51 * y + 1400) * y; }
        if (x <= 69878) { const z2 = (x - 17799) / 10000; return (173.10 * z2 + 2397) * z2 + 1034.87; }
        if (x <= 277825) return 0.42 * x - 11135.63;
        return 0.45 * x - 19470.38;
      };
      const est = Math.floor(calcBase(z)) * split;
      const soliThresh = 20350 * split;
      const soli = est > soliThresh ? Math.min(0.055 * est, 0.119 * (est - soliThresh)) : 0;
      const church = est * ((Number(raw.churchPct ?? 0) || 0) / 100);
      const total = est + soli + church;
      const eff = n.taxableEur > 0 ? (total / n.taxableEur) * 100 : 0;
      return {
        primary: fmtNum(total, 0),
        unit: '€ Total Tax',
        label: 'Annual German Income Tax + Surtaxes',
        secondary: [
          { label: 'Income Tax (ESt)', value: `€${fmtStr(est, 0)}` },
          { label: 'Solidarity Surcharge (SolZ)', value: `€${fmtStr(soli, 0)}` },
          { label: 'Effective Tax Rate', value: `${fmtNum(eff, 1)}%` },
          { label: 'After-Tax Income', value: `€${fmtStr(n.taxableEur - total, 0)}` },
        ],
        steps: [`§32a EStG base tax = €${fmtStr(est, 0)}; SolZ = €${fmtStr(soli, 0)}; Church = €${fmtStr(church, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'singapore-iras-resident-income-tax-calculator',
    title: 'Singapore IRAS Tax Resident Income Tax Calculator',
    category: 'business-tax',
    formulaDisplay: 'IRAS YA 2026 Progressive Resident Brackets (0% – 24%)',
    inputs: [
      { id: 'chargeableSgd', label: 'Annual Chargeable Income', type: 'number', prefix: 'S$', defaultValue: 110000, min: 0, max: 1e9, step: 2000 },
      { id: 'reliefsSgd', label: 'Additional Personal / CPF Reliefs', type: 'number', prefix: 'S$', defaultValue: 15000, min: 0, max: 80000, step: 1000 },
    ],
    compute: (n) => {
      if (n.chargeableSgd < 0 || n.reliefsSgd < 0) return { primary: 0, unit: '', label: '', error: 'Income and reliefs must be ≥ 0.' };
      const net = Math.max(0, n.chargeableSgd - n.reliefsSgd);
      const brackets: Array<[number, number]> = [
        [20000, 0], [10000, 0.02], [10000, 0.035], [40000, 0.07],
        [40000, 0.115], [40000, 0.15], [40000, 0.18], [40000, 0.19],
        [40000, 0.195], [40000, 0.20], [180000, 0.22], [500000, 0.23], [Infinity, 0.24],
      ];
      const res = solveProgressiveBrackets(net, brackets);
      const eff = n.chargeableSgd > 0 ? (res.totalTax / n.chargeableSgd) * 100 : 0;
      return {
        primary: fmtNum(res.totalTax, 0),
        unit: 'S$ Tax Payable',
        label: 'Singapore Resident Income Tax',
        secondary: [
          { label: 'Net Assessable After Reliefs', value: `S$${fmtStr(net, 0)}` },
          { label: 'Marginal Tax Bracket', value: `${fmtNum(res.topRate * 100, 1)}%` },
          { label: 'Effective Rate on Gross', value: `${fmtNum(eff, 2)}%` },
        ],
        steps: [`Assessable S$${fmtStr(net, 0)} across IRAS brackets yields S$${fmtStr(res.totalTax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'dubai-uae-corporate-tax-free-zone-calculator',
    title: 'UAE Corporate Tax (9% Mainland & Qualifying Free Zone) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Tax = 9% × max(0, Taxable Profit − AED 375,000) [Mainland]',
    inputs: [
      { id: 'profitAed', label: 'Adjusted Accounting Profit', type: 'number', prefix: 'AED ', defaultValue: 1200000, min: 0, max: 1e12, step: 25000 },
      { id: 'qualifyingSharePct', label: 'Qualifying Free Zone Income Share', type: 'number', suffix: '%', defaultValue: 0, min: 0, max: 100, step: 5 },
      { id: 'smallBizRelief', label: 'Revenue ≤ AED 3M (Small Business Relief)', type: 'select', defaultValue: 'no', options: [{ label: 'No (Revenue > AED 3M)', value: 'no' }, { label: 'Yes (0% SBR Eligible)', value: 'yes' }] },
    ],
    compute: (n, raw) => {
      if (n.profitAed < 0 || n.qualifyingSharePct < 0 || n.qualifyingSharePct > 100) return { primary: 0, unit: '', label: '', error: 'Profit ≥ 0 and qualifying share 0–100% required.' };
      if (String(raw.smallBizRelief ?? 'no') === 'yes') {
        return {
          primary: '0',
          unit: 'AED Tax (SBR)',
          label: 'UAE Corporate Tax (Small Business Relief)',
          secondary: [
            { label: 'Effective Rate', value: '0.00%' },
            { label: 'Retained Profit', value: `AED ${fmtStr(n.profitAed, 0)}` },
          ],
          steps: ['With revenue ≤ AED 3M, UAE Small Business Relief treats taxable income as zero.'],
        };
      }
      const nonQualifying = n.profitAed * (1 - n.qualifyingSharePct / 100);
      const taxableAbove = Math.max(0, nonQualifying - 375000);
      const tax = taxableAbove * 0.09;
      const eff = n.profitAed > 0 ? (tax / n.profitAed) * 100 : 0;
      return {
        primary: fmtNum(tax, 0),
        unit: 'AED Corporate Tax',
        label: 'UAE Federal Corporate Tax Liability',
        secondary: [
          { label: 'Non-Qualifying Profit', value: `AED ${fmtStr(nonQualifying, 0)}` },
          { label: 'Taxable Base (> AED 375k)', value: `AED ${fmtStr(taxableAbove, 0)}` },
          { label: 'Effective Corporate Tax Rate', value: `${fmtNum(eff, 2)}%` },
        ],
        steps: [`Non-qualifying AED ${fmtStr(nonQualifying, 0)} − AED 375,000 × 9% = AED ${fmtStr(tax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'ireland-corporation-tax-trading-passive-calculator',
    title: 'Ireland Corporation Tax (12.5% Trading vs 25% Passive) Calculator',
    category: 'business-tax',
    formulaDisplay: 'CT = 12.5% × Trading Profit + 25% × Passive/Rental Profit',
    inputs: [
      { id: 'tradingProfit', label: 'Active Trading Income (Case I)', type: 'number', prefix: '€', defaultValue: 650000, min: 0, max: 1e12, step: 25000 },
      { id: 'passiveProfit', label: 'Passive / Rental / Interest Income', type: 'number', prefix: '€', defaultValue: 80000, min: 0, max: 1e12, step: 10000 },
      { id: 'pillarTwo', label: 'MNE Group Revenue ≥ €750M (Pillar Two 15%)', type: 'select', defaultValue: 'no', options: [{ label: 'No (< €750M)', value: 'no' }, { label: 'Yes (15% Minimum Floor)', value: 'yes' }] },
    ],
    compute: (n, raw) => {
      if (n.tradingProfit < 0 || n.passiveProfit < 0) return { primary: 0, unit: '', label: '', error: 'Profits cannot be negative.' };
      const total = n.tradingProfit + n.passiveProfit;
      const standardTax = n.tradingProfit * 0.125 + n.passiveProfit * 0.25;
      const topUp = String(raw.pillarTwo ?? 'no') === 'yes' ? Math.max(0, total * 0.15 - standardTax) : 0;
      const finalTax = standardTax + topUp;
      const eff = total > 0 ? (finalTax / total) * 100 : 0;
      return {
        primary: fmtNum(finalTax, 0),
        unit: '€ Total CT',
        label: 'Irish Corporation Tax Payable',
        secondary: [
          { label: '12.5% Trading Tax', value: `€${fmtStr(n.tradingProfit * 0.125, 0)}` },
          { label: '25% Passive Tax', value: `€${fmtStr(n.passiveProfit * 0.25, 0)}` },
          { label: 'Pillar Two QDMTT Top-Up', value: `€${fmtStr(topUp, 0)}` },
          { label: 'Blended Effective Rate', value: `${fmtNum(eff, 2)}%` },
        ],
        steps: [`12.5% × €${fmtStr(n.tradingProfit, 0)} + 25% × €${fmtStr(n.passiveProfit, 0)} + €${fmtStr(topUp, 0)} top-up.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'australia-franking-credit-dividend-gross-up-calculator',
    title: 'Australia Franking Credit & Dividend Gross-Up Calculator',
    category: 'business-tax',
    formulaDisplay: 'Franking Credit = Cash Div × (CorpRate / (1 − CorpRate)) × Franked%',
    inputs: [
      { id: 'cashDiv', label: 'Cash Dividend Received', type: 'number', prefix: 'A$', defaultValue: 14000, min: 0, max: 1e10, step: 500 },
      { id: 'frankedPct', label: 'Franked Percentage', type: 'number', suffix: '%', defaultValue: 100, min: 0, max: 100, step: 10 },
      { id: 'corpRate', label: 'Company Corporate Tax Rate', type: 'select', defaultValue: '30', options: [{ label: '30% Standard Corporate Rate', value: '30' }, { label: '25% Base Rate Entity', value: '25' }] },
      { id: 'marginalRate', label: 'Investor Marginal Rate (incl. 2% Medicare)', type: 'number', suffix: '%', defaultValue: 39, min: 0, max: 50, step: 1 },
    ],
    compute: (n, raw) => {
      if (n.cashDiv < 0 || n.frankedPct < 0 || n.frankedPct > 100) return { primary: 0, unit: '', label: '', error: 'Dividend ≥ 0 and franked % in 0–100 required.' };
      const cRate = (Number(raw.corpRate ?? 30) || 30) / 100;
      const credit = n.cashDiv * (n.frankedPct / 100) * (cRate / (1 - cRate));
      const grossedUp = n.cashDiv + credit;
      const taxOnGross = grossedUp * (n.marginalRate / 100);
      const netTaxOrRefund = taxOnGross - credit;
      const afterTaxCash = n.cashDiv - netTaxOrRefund;
      return {
        primary: fmtNum(credit, 2),
        unit: 'A$ Franking Credit',
        label: 'Imputation Franking Credit Attached',
        secondary: [
          { label: 'Grossed-Up Taxable Dividend', value: `A$${fmtStr(grossedUp, 2)}` },
          { label: netTaxOrRefund >= 0 ? 'Additional Tax Payable' : 'ATO Tax Credit Refund', value: `A$${fmtStr(Math.abs(netTaxOrRefund), 2)}` },
          { label: 'Net After-Tax Cash Dividend', value: `A$${fmtStr(afterTaxCash, 2)}` },
        ],
        steps: [`Gross-up = A$${fmtStr(n.cashDiv, 2)} + A$${fmtStr(credit, 2)} credit = A$${fmtStr(grossedUp, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'canada-small-business-deduction-sbd-tax-calculator',
    title: 'Canada CCPC Small Business Deduction (SBD) Corporate Tax Calculator',
    category: 'business-tax',
    formulaDisplay: 'SBD Limit = C$500k − max(0, AAII − C$50k) × 5; Combined 12.2% vs 26.5%',
    inputs: [
      { id: 'activeIncome', label: 'Active Business Income (ABI)', type: 'number', prefix: 'C$', defaultValue: 450000, min: 0, max: 1e10, step: 25000 },
      { id: 'aaii', label: 'Adjusted Aggregate Investment Income (AAII)', type: 'number', prefix: 'C$', defaultValue: 20000, min: 0, max: 500000, step: 5000 },
      { id: 'sbdRatePct', label: 'Combined Small Business Rate (Fed+Prov)', type: 'number', suffix: '%', defaultValue: 12.2, min: 8, max: 20, step: 0.5 },
      { id: 'genRatePct', label: 'Combined General Corporate Rate', type: 'number', suffix: '%', defaultValue: 26.5, min: 20, max: 35, step: 0.5 },
    ],
    compute: (n) => {
      if (n.activeIncome < 0 || n.aaii < 0) return { primary: 0, unit: '', label: '', error: 'Incomes cannot be negative.' };
      const limit = Math.max(0, 500000 - Math.max(0, n.aaii - 50000) * 5);
      const sbdBase = Math.min(n.activeIncome, limit);
      const genBase = Math.max(0, n.activeIncome - limit);
      const tax = sbdBase * (n.sbdRatePct / 100) + genBase * (n.genRatePct / 100);
      const eff = n.activeIncome > 0 ? (tax / n.activeIncome) * 100 : 0;
      return {
        primary: fmtNum(tax, 0),
        unit: 'C$ Corporate Tax',
        label: 'CCPC Combined Federal & Provincial Tax',
        secondary: [
          { label: 'Available SBD Limit', value: `C$${fmtStr(limit, 0)}` },
          { label: 'Income Taxed at SBD Rate', value: `C$${fmtStr(sbdBase, 0)}` },
          { label: 'Income Taxed at General Rate', value: `C$${fmtStr(genBase, 0)}` },
          { label: 'Blended Corporate Rate', value: `${fmtNum(eff, 2)}%` },
        ],
        steps: [`Effective SBD limit = C$${fmtStr(limit, 0)} after passive grind; total tax = C$${fmtStr(tax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'withholding-tax-cross-border-treaty-calculator',
    title: 'Cross-Border Withholding Tax & Gross-Up Calculator',
    category: 'business-tax',
    formulaDisplay: 'Standard Net = Gross × (1 − WHT);  Gross-Up = Net / (1 − WHT)',
    inputs: [
      { id: 'invoiceAmt', label: 'Contract Amount', type: 'number', prefix: '$', defaultValue: 50000, min: 0, max: 1e11, step: 1000 },
      { id: 'whtPct', label: 'Treaty Withholding Tax Rate', type: 'number', suffix: '%', defaultValue: 15, min: 0, max: 50, step: 1 },
      { id: 'mode', label: 'Tax Bearing Clause', type: 'select', defaultValue: 'deduct', options: [{ label: 'Deduct WHT from Contract Sum', value: 'deduct' }, { label: 'Gross-Up (Payer Absorbs WHT)', value: 'grossup' }] },
    ],
    compute: (n, raw) => {
      if (n.invoiceAmt < 0 || n.whtPct < 0 || n.whtPct >= 100) return { primary: 0, unit: '', label: '', error: 'Amount ≥ 0 and WHT 0–99.9% required.' };
      const r = n.whtPct / 100;
      const isGrossUp = String(raw.mode ?? 'deduct') === 'grossup';
      const gross = isGrossUp ? n.invoiceAmt / (1 - r) : n.invoiceAmt;
      const wht = gross * r;
      const netRemitted = gross - wht;
      return {
        primary: fmtNum(isGrossUp ? gross : netRemitted, 2),
        unit: isGrossUp ? '$ Grossed-Up Expense' : '$ Net Remittance',
        label: isGrossUp ? 'Total Gross Invoice Cost to Payer' : 'Net Cross-Border Wire Remittance',
        secondary: [
          { label: 'Withholding Tax Remitted to Authority', value: `$${fmtStr(wht, 2)}` },
          { label: 'Net Cash Received by Vendor', value: `$${fmtStr(netRemitted, 2)}` },
          { label: 'Effective Tax Uplift on Net', value: `${fmtNum((wht / Math.max(1, netRemitted)) * 100, 2)}%` },
        ],
        steps: [isGrossUp ? `Gross = $${fmtStr(n.invoiceAmt, 2)} ÷ (1 − ${r}) = $${fmtStr(gross, 2)}.` : `Net = $${fmtStr(gross, 2)} × (1 − ${r}) = $${fmtStr(netRemitted, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'r-and-d-tax-credit-incremental-simplified-calculator',
    title: 'R&D Tax Credit (ASC 14% Alternative Simplified Credit) Calculator',
    category: 'business-tax',
    formulaDisplay: 'ASC Credit = 14% × max(0, Current QRE − 50% × 3-Yr Average Prior QRE)',
    inputs: [
      { id: 'currentQre', label: 'Current Year Qualified Research Expenses (QRE)', type: 'number', prefix: '$', defaultValue: 620000, min: 0, max: 1e11, step: 10000 },
      { id: 'avgPrior3Qre', label: 'Prior 3-Year Average QRE', type: 'number', prefix: '$', defaultValue: 400000, min: 0, max: 1e11, step: 10000 },
      { id: 'section280c', label: '280C Reduced Credit Election (79% Net)', type: 'select', defaultValue: 'yes', options: [{ label: 'Yes — Elect 280C (79% Net Credit)', value: 'yes' }, { label: 'No — Full 100% Gross Credit', value: 'no' }] },
    ],
    compute: (n, raw) => {
      if (n.currentQre < 0 || n.avgPrior3Qre < 0) return { primary: 0, unit: '', label: '', error: 'QRE figures must be ≥ 0.' };
      const base = 0.5 * n.avgPrior3Qre;
      const excess = Math.max(0, n.currentQre - base);
      const grossCredit = n.avgPrior3Qre === 0 ? 0.06 * n.currentQre : 0.14 * excess;
      const netCredit = String(raw.section280c ?? 'yes') === 'yes' ? grossCredit * 0.79 : grossCredit;
      return {
        primary: fmtNum(netCredit, 0),
        unit: '$ Tax Credit',
        label: 'Federal Alternative Simplified R&D Credit',
        secondary: [
          { label: 'Base Amount (50% of 3-Yr Avg)', value: `$${fmtStr(base, 0)}` },
          { label: 'Incremental Excess QRE', value: `$${fmtStr(excess, 0)}` },
          { label: 'Gross Credit (Pre-280C)', value: `$${fmtStr(grossCredit, 0)}` },
        ],
        steps: [n.avgPrior3Qre === 0 ? 'Zero prior-year QRE triggers 6% first-year ASC rate.' : `14% × ($${fmtStr(n.currentQre, 0)} − $${fmtStr(base, 0)}) = $${fmtStr(grossCredit, 0)} gross.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'transfer-pricing-arm-length-cost-plus-markup-calculator',
    title: 'OECD Intercompany Transfer Pricing (Cost-Plus & Berry Ratio) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Arm’s-Length Intercompany Charge = Fully-Loaded Costs × (1 + Markup%)',
    inputs: [
      { id: 'directCosts', label: 'Direct Intercompany Service / Mfg Costs', type: 'number', prefix: '$', defaultValue: 1800000, min: 1, max: 1e12, step: 25000 },
      { id: 'indirectOpex', label: 'Allocated Routine SG&A / Support OpEx', type: 'number', prefix: '$', defaultValue: 450000, min: 0, max: 1e12, step: 10000 },
      { id: 'markupPct', label: 'Comparable Benchmark Net Cost+ Markup', type: 'number', suffix: '%', defaultValue: 8.5, min: 0, max: 60, step: 0.5 },
    ],
    compute: (n) => {
      if (n.directCosts <= 0 || n.indirectOpex < 0 || n.markupPct < 0) return { primary: 0, unit: '', label: '', error: 'Direct costs must be > 0.' };
      const totalCost = n.directCosts + n.indirectOpex;
      const transferRevenue = totalCost * (1 + n.markupPct / 100);
      const profit = transferRevenue - totalCost;
      const berryRatio = n.indirectOpex > 0 ? (transferRevenue - n.directCosts) / n.indirectOpex : 0;
      return {
        primary: fmtNum(transferRevenue, 0),
        unit: '$ Transfer Price',
        label: 'Arm’s-Length Intercompany Billing Total',
        secondary: [
          { label: 'Target Routine Operating Profit', value: `$${fmtStr(profit, 0)}` },
          { label: 'Net Operating Margin (ROS)', value: `${fmtNum((profit / transferRevenue) * 100, 2)}%` },
          { label: 'Berry Ratio (Gross Profit / OpEx)', value: n.indirectOpex > 0 ? `${fmtNum(berryRatio, 2)}×` : 'N/A (0 OpEx)' },
        ],
        steps: [`Cost base $${fmtStr(totalCost, 0)} × (1 + ${n.markupPct}%) = $${fmtStr(transferRevenue, 0)}.`],
      };
    },
  })
];
