import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage2BizTaxPart1Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'japan-shohi-zei-consumption-tax-invoice-calculator',
    title: 'Japan Consumption Tax (Shohi-zei 10% & 8% Reduced Rate) Invoice Calculator',
    category: 'business-tax',
    formulaDisplay: 'Net Tax Payable = Output Tax (10% / 8%) − Qualifying Input Tax Credit',
    inputs: [
      { id: 'stdSales', label: 'Standard-Rate Taxable Sales (Tax-Excl ¥)', type: 'number', prefix: '¥', defaultValue: 12000000, min: 0, max: 1e12, step: 100000 },
      { id: 'redSales', label: 'Reduced 8% Food/Newspaper Sales (Tax-Excl ¥)', type: 'number', prefix: '¥', defaultValue: 3000000, min: 0, max: 1e12, step: 50000 },
      { id: 'stdPurchases', label: 'Qualified 10% Input Purchases (Tax-Excl ¥)', type: 'number', prefix: '¥', defaultValue: 6500000, min: 0, max: 1e12, step: 100000 },
      { id: 'redPurchases', label: 'Qualified 8% Input Purchases (Tax-Excl ¥)', type: 'number', prefix: '¥', defaultValue: 1500000, min: 0, max: 1e12, step: 50000 },
      { id: 'nonQualCreditPct', label: 'Non-Qualified Invoice Transitional Credit (%)', type: 'number', suffix: '%', defaultValue: 80, min: 0, max: 100, step: 10 },
    ],
    compute: (n) => {
      if (n.stdSales < 0 || n.redSales < 0) return { primary: 0, unit: '', label: '', error: 'Sales cannot be negative.' };
      const outTax = n.stdSales * 0.10 + n.redSales * 0.08;
      const inTax = n.stdPurchases * 0.10 + n.redPurchases * 0.08;
      const netPayable = outTax - inTax;
      const grossBilled = n.stdSales * 1.10 + n.redSales * 1.08;
      const nonQualInTax = inTax * (n.nonQualCreditPct / 100);
      const netIfNonQual = outTax - nonQualInTax;
      return {
        primary: fmtStr(netPayable, 0),
        unit: '¥ Net Shohi-zei Remittance',
        label: netPayable >= 0 ? 'Net Consumption Tax Due (Output − Input)' : 'Net Consumption Tax Refundable',
        secondary: [
          { label: 'Gross Tax-Inclusive Sales Total', value: `¥${fmtStr(grossBilled, 0)}` },
          { label: 'Output Tax Collected vs Input Credit', value: `¥${fmtStr(outTax, 0)} vs ¥${fmtStr(inTax, 0)}` },
          { label: `If Non-Qualified (${n.nonQualCreditPct}% Transitional Credit)`, value: `¥${fmtStr(netIfNonQual, 0)} due (¥${fmtStr(nonQualInTax, 0)} credit)` },
          { label: '2-War Tokurei (20% Simplified Cap Ref)', value: `¥${fmtStr(outTax * 0.20, 0)}` },
        ],
        steps: [`Output tax ¥${fmtStr(outTax, 0)} − Input credit ¥${fmtStr(inTax, 0)} = ¥${fmtStr(netPayable, 0)} (non-qualified ${n.nonQualCreditPct}% transitional scenario: ¥${fmtStr(netIfNonQual, 0)}).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'japan-corporate-effective-tax-rate-calculator',
    title: 'Japan Corporate Effective Tax Rate (Hojinzei + Local Enterprise Tax) Calculator',
    category: 'business-tax',
    formulaDisplay: 'ETR ≈ [Corp + Local Corp + Inhabitant + Deductible Enterprise] / (1 + Enterprise Rate)',
    inputs: [
      { id: 'taxableIncome', label: 'Annual Taxable Corporate Income (¥)', type: 'number', prefix: '¥', defaultValue: 35000000, min: 0, max: 1e13, step: 500000 },
      {
        id: 'companySize',
        label: 'Corporate Capitalization Tier',
        type: 'select',
        defaultValue: 'sme',
        options: [
          { label: 'SME (Paid-in Capital ≤ ¥100M)', value: 'sme' },
          { label: 'Large Enterprise (> ¥100M)', value: 'large' },
        ],
      },
      { id: 'enterpriseRate', label: 'Local Enterprise Tax Rate (Jigyozei %)', type: 'number', suffix: '%', defaultValue: 7.0, min: 0, max: 15, step: 0.2 },
      { id: 'inhabitantSurtax', label: 'Inhabitant Tax Rate (% of Corp Tax)', type: 'number', suffix: '%', defaultValue: 10.4, min: 0, max: 25, step: 0.2 },
    ],
    compute: (n, r) => {
      if (n.taxableIncome <= 0) return { primary: '0.00%', unit: 'Effective Rate', label: 'Zero Positive Taxable Income' };
      const isSme = String(r.companySize || 'sme') === 'sme';
      const natCorp = isSme
        ? Math.min(n.taxableIncome, 8000000) * 0.15 + Math.max(0, n.taxableIncome - 8000000) * 0.232
        : n.taxableIncome * 0.232;
      const localCorp = natCorp * 0.103;
      const inhabitant = natCorp * (n.inhabitantSurtax / 100);
      const entRate = n.enterpriseRate / 100;
      const enterpriseTax = (n.taxableIncome * entRate) / (1 + entRate);
      const totalTax = natCorp + localCorp + inhabitant + enterpriseTax;
      const effRate = (totalTax / n.taxableIncome) * 100;
      return {
        primary: `${fmtNum(effRate, 2)}%`,
        unit: 'Effective Combined Rate',
        label: 'Total Japan Corporate Tax Burden',
        secondary: [
          { label: 'Estimated Total Tax Liability', value: `¥${fmtStr(totalTax, 0)}` },
          { label: 'National + Local Corporate Tax', value: `¥${fmtStr(natCorp + localCorp, 0)}` },
          { label: 'Net After-Tax Retained Profit', value: `¥${fmtStr(n.taxableIncome - totalTax, 0)}` },
        ],
        steps: [`National ¥${fmtStr(natCorp, 0)} + Local ¥${fmtStr(localCorp + inhabitant + enterpriseTax, 0)} = ${fmtNum(effRate, 2)}%.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'south-korea-corporate-income-tax-brackets-calculator',
    title: 'South Korea Corporate Income Tax (Progressive Brackets + Local Surtax) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Total Tax = Progressive National CIT (9%–24%) × 1.10 (incl. 10% Local Surtax)',
    inputs: [
      { id: 'taxBase', label: 'Annual Corporate Tax Base (KRW ₩)', type: 'number', prefix: '₩', defaultValue: 650000000, min: 0, max: 1e15, step: 10000000 },
      { id: 'taxCredits', label: 'Qualifying R&D / Investment Tax Credits (₩)', type: 'number', prefix: '₩', defaultValue: 5000000, min: 0, max: 1e14, step: 500000 },
    ],
    compute: (n) => {
      if (n.taxBase <= 0) return { primary: '₩0', unit: 'Total CIT', label: 'No Positive Corporate Tax Base' };
      const b = n.taxBase;
      const b1 = Math.min(b, 200e6) * 0.09;
      const b2 = Math.max(0, Math.min(b, 20e9) - 200e6) * 0.19;
      const b3 = Math.max(0, Math.min(b, 300e9) - 20e9) * 0.21;
      const b4 = Math.max(0, b - 300e9) * 0.24;
      const natCit = Math.max(0, b1 + b2 + b3 + b4 - n.taxCredits);
      const localCit = natCit * 0.10;
      const total = natCit + localCit;
      return {
        primary: fmtStr(total, 0),
        unit: '₩ Total CIT + Local Surtax',
        label: `Effective Corporate Tax Rate: ${fmtNum((total / b) * 100, 2)}%`,
        secondary: [
          { label: 'National CIT (After Credits)', value: `₩${fmtStr(natCit, 0)}` },
          { label: 'Local Income Surtax (10% of CIT)', value: `₩${fmtStr(localCit, 0)}` },
          { label: 'Net Income After Corporate Tax', value: `₩${fmtStr(b - total, 0)}` },
        ],
        steps: [`National brackets ₩${fmtStr(b1 + b2 + b3 + b4, 0)} − credits + 10% local = ₩${fmtStr(total, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'brazil-simples-nacional-effective-tax-calculator',
    title: 'Brazil Simples Nacional Effective DAS Rate (Alíquota Efetiva & Fator R) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Alíquota Efetiva = [(RBT12 × Alíquota Nominal) − Parcela a Deduzir] / RBT12',
    inputs: [
      { id: 'rbt12', label: 'Trailing 12-Month Gross Revenue RBT12 (R$)', type: 'number', prefix: 'R$', defaultValue: 480000, min: 1, max: 4800000, step: 10000 },
      { id: 'monthRev', label: 'Current Month Gross Billing (R$)', type: 'number', prefix: 'R$', defaultValue: 45000, min: 0, max: 2000000, step: 1000 },
      { id: 'payroll12', label: 'Trailing 12-Month Payroll + Pró-Labore (R$)', type: 'number', prefix: 'R$', defaultValue: 145000, min: 0, max: 4800000, step: 5000 },
      {
        id: 'anexo',
        label: 'Simples Nacional Activity Schedule',
        type: 'select',
        defaultValue: 'anexo3_or_5',
        options: [
          { label: 'Services (Auto Anexo III if Fator R ≥ 28%, else V)', value: 'anexo3_or_5' },
          { label: 'Commerce / Retail (Anexo I)', value: 'anexo1' },
          { label: 'Manufacturing / Industry (Anexo II)', value: 'anexo2' },
        ],
      },
    ],
    compute: (n, r) => {
      if (n.rbt12 <= 0) return { primary: 0, unit: '', label: '', error: 'Trailing 12-month revenue must be positive.' };
      const fatorR = n.payroll12 / n.rbt12;
      const mode = String(r.anexo || 'anexo3_or_5');
      let bracketName = 'Anexo III';
      let brackets: [number, number, number][] = [
        [180000, 0.06, 0], [360000, 0.112, 9360], [720000, 0.135, 17640], [1800000, 0.16, 35640], [3600000, 0.21, 125640], [4800000, 0.33, 648000],
      ];
      if (mode === 'anexo1') {
        bracketName = 'Anexo I';
        brackets = [[180000, 0.04, 0], [360000, 0.073, 5940], [720000, 0.095, 13860], [1800000, 0.107, 22500], [3600000, 0.143, 87300], [4800000, 0.19, 378000]];
      } else if (mode === 'anexo2') {
        bracketName = 'Anexo II';
        brackets = [[180000, 0.045, 0], [360000, 0.078, 5940], [720000, 0.10, 13860], [1800000, 0.112, 22500], [3600000, 0.147, 85500], [4800000, 0.30, 720000]];
      } else if (fatorR < 0.28) {
        bracketName = 'Anexo V (Fator R < 28%)';
        brackets = [[180000, 0.155, 0], [360000, 0.18, 4500], [720000, 0.195, 9900], [1800000, 0.205, 17100], [3600000, 0.23, 62100], [4800000, 0.305, 540000]];
      }
      const b = brackets.find((x) => n.rbt12 <= x[0]) ?? brackets[brackets.length - 1];
      const effRate = Math.max(0, (n.rbt12 * b[1] - b[2]) / n.rbt12);
      const dasDue = n.monthRev * effRate;
      return {
        primary: `${fmtNum(effRate * 100, 2)}%`,
        unit: `Effective DAS Rate (${bracketName})`,
        label: 'Simples Nacional Effective Monthly Tax Rate',
        secondary: [
          { label: 'Estimated Monthly DAS Tax Due', value: `R$${fmtStr(dasDue, 2)}` },
          { label: 'Fator R (Payroll / RBT12)', value: `${fmtNum(fatorR * 100, 1)}%` },
          { label: 'Nominal Rate / Deduction', value: `${fmtNum(b[1] * 100, 2)}% / R$${fmtStr(b[2], 0)}` },
        ],
        steps: [`((${n.rbt12} × ${b[1]}) − ${b[2]}) ÷ ${n.rbt12} = ${fmtNum(effRate * 100, 2)}% → DAS R$${fmtStr(dasDue, 2)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'netherlands-vpb-corporate-income-tax-calculator',
    title: 'Netherlands Vpb Corporate Income Tax (19% / 25.8% Brackets) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Vpb = 19% × min(Profit, €200,000) + 25.8% × max(0, Profit − €200,000)',
    inputs: [
      { id: 'profit', label: 'Taxable Dutch BV Corporate Profit (€)', type: 'number', prefix: '€', defaultValue: 420000, min: 0, max: 1e10, step: 10000 },
      { id: 'innovationBox', label: 'Innovation Box Qualifying Profit at 9% (€)', type: 'number', prefix: '€', defaultValue: 0, min: 0, max: 1e10, step: 5000 },
    ],
    compute: (n) => {
      if (n.profit <= 0) return { primary: '€0', unit: 'Dutch Vpb Tax', label: 'No Positive Taxable Profit' };
      const inn = Math.min(n.innovationBox, n.profit);
      const stdProfit = Math.max(0, n.profit - inn);
      const low = Math.min(stdProfit, 200000) * 0.19;
      const high = Math.max(0, stdProfit - 200000) * 0.258;
      const innTax = inn * 0.09;
      const total = low + high + innTax;
      return {
        primary: fmtStr(total, 0),
        unit: '€ Total Vpb Corporate Tax',
        label: `Effective Dutch Corporate Tax Rate: ${fmtNum((total / n.profit) * 100, 2)}%`,
        secondary: [
          { label: '19% Lower Bracket (up to €200k)', value: `€${fmtStr(low, 0)}` },
          { label: '25.8% Upper Bracket (> €200k)', value: `€${fmtStr(high, 0)}` },
          { label: 'Net After-Tax BV Profit', value: `€${fmtStr(n.profit - total, 0)}` },
        ],
        steps: [`19% low (€${fmtStr(low, 0)}) + 25.8% upper (€${fmtStr(high, 0)}) + 9% Innovation Box (€${fmtStr(innTax, 0)}) = €${fmtStr(total, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'switzerland-federal-cantonal-corporate-tax-calculator',
    title: 'Switzerland Federal & Cantonal Corporate Income Tax (Net-of-Tax Base) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Effective Rate = Combined Statutory Rate / (1 + Combined Statutory Rate)',
    inputs: [
      { id: 'preTaxProfit', label: 'Accounting Pre-Tax Profit (CHF)', type: 'number', prefix: 'CHF ', defaultValue: 1200000, min: 0, max: 1e11, step: 25000 },
      { id: 'fedStatRate', label: 'Federal Statutory Rate (Default 8.5%)', type: 'number', suffix: '%', defaultValue: 8.5, min: 0, max: 20, step: 0.5 },
      { id: 'cantonRate', label: 'Cantonal & Municipal Statutory Tax Rate (%)', type: 'number', suffix: '%', defaultValue: 7.5, min: 0, max: 30, step: 0.25 },
    ],
    compute: (n) => {
      if (n.preTaxProfit <= 0) return { primary: 'CHF 0', unit: 'Swiss Corporate Tax', label: 'Zero Taxable Profit' };
      const statTotal = (n.fedStatRate + n.cantonRate) / 100;
      const effRate = statTotal / (1 + statTotal);
      const totalTax = n.preTaxProfit * effRate;
      return {
        primary: `${fmtNum(effRate * 100, 2)}%`,
        unit: 'Effective Profit-Before-Tax Rate',
        label: 'Swiss Corporate Effective Rate (Taxes Are Tax-Deductible)',
        secondary: [
          { label: 'Total Corporate Tax Payable', value: `CHF ${fmtStr(totalTax, 0)}` },
          { label: 'After-Tax Net Profit', value: `CHF ${fmtStr(n.preTaxProfit - totalTax, 0)}` },
          { label: 'Tax Deductibility Shield Savings', value: `CHF ${fmtStr(n.preTaxProfit * statTotal - totalTax, 0)}` },
        ],
        steps: [`${fmtNum(statTotal * 100, 2)}% ÷ (1 + ${fmtNum(statTotal, 4)}) = ${fmtNum(effRate * 100, 2)}% effective tax.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'germany-gewerbesteuer-trade-tax-hebesatz-calculator',
    title: 'Germany Gewerbesteuer (Municipal Trade Tax & Hebesatz) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Gewerbesteuer = max(0, Trade Profit − Allowance) × 3.5% × (Hebesatz / 100)',
    inputs: [
      { id: 'tradeProfit', label: 'Annual Trade Profit (Gewerbeertrag €)', type: 'number', prefix: '€', defaultValue: 180000, min: 0, max: 1e10, step: 5000 },
      { id: 'hebesatz', label: 'Municipal Multiplier (Hebesatz %)', type: 'number', suffix: '%', defaultValue: 410, min: 200, max: 900, step: 10 },
      {
        id: 'entityType',
        label: 'Legal Entity Form',
        type: 'select',
        defaultValue: 'gmbh',
        options: [
          { label: 'GmbH / UG (Corporation — €0 Allowance)', value: 'gmbh' },
          { label: 'Sole Prop / Partnership (€24,500 Allowance)', value: 'person' },
        ],
      },
    ],
    compute: (n, r) => {
      const isPerson = String(r.entityType || 'gmbh') === 'person';
      const allowance = isPerson ? 24500 : 0;
      const taxable = Math.max(0, n.tradeProfit - allowance);
      const messbetrag = taxable * 0.035;
      const gewSt = messbetrag * (n.hebesatz / 100);
      const estg35Credit = isPerson ? Math.min(gewSt, messbetrag * 4.0) : 0;
      const effRate = n.tradeProfit > 0 ? (gewSt / n.tradeProfit) * 100 : 0;
      return {
        primary: fmtStr(gewSt, 0),
        unit: '€ Annual Gewerbesteuer',
        label: `Effective Trade Tax Rate: ${fmtNum(effRate, 2)}% (Hebesatz ${n.hebesatz}%)`,
        secondary: [
          { label: 'Steuermessbetrag (3.5% Base)', value: `€${fmtStr(messbetrag, 0)}` },
          { label: '§35 EStG Income Tax Offset (Max 4.0x)', value: `€${fmtStr(estg35Credit, 0)}` },
          { label: 'Net Trade Tax Cost After §35 Credit', value: `€${fmtStr(gewSt - estg35Credit, 0)}` },
        ],
        steps: [`Taxable €${fmtStr(taxable, 0)} × 3.5% × ${n.hebesatz}% = €${fmtStr(gewSt, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'germany-kurzarbeitergeld-short-time-work-allowance-calculator',
    title: 'Germany Kurzarbeitergeld (Short-Time Work Allowance 60% / 67%) Calculator',
    category: 'business-tax',
    formulaDisplay: 'KuG = Net Wage Loss Difference × 60% (or 67% with Child Tax Allowance)',
    inputs: [
      { id: 'normalGross', label: 'Normal Monthly Gross Salary (€)', type: 'number', prefix: '€', defaultValue: 4200, min: 500, max: 30000, step: 100 },
      { id: 'reductionPct', label: 'Working Hours Reduction (%)', type: 'number', suffix: '%', defaultValue: 40, min: 0, max: 100, step: 5 },
      { id: 'netRatioPct', label: 'Employee Net-to-Gross Ratio (%)', type: 'number', suffix: '%', defaultValue: 64, min: 45, max: 85, step: 1 },
      {
        id: 'hasChild',
        label: 'Child Allowance on Wage Tax Card',
        type: 'select',
        defaultValue: 'no',
        options: [
          { label: 'No Children (60% Replacement)', value: 'no' },
          { label: 'With Dependent Child (67% Replacement)', value: 'yes' },
        ],
      },
    ],
    compute: (n, r) => {
      const kRate = String(r.hasChild || 'no') === 'yes' ? 0.67 : 0.60;
      const ratio = n.netRatioPct / 100;
      const actualGross = n.normalGross * (1 - n.reductionPct / 100);
      const normalNet = n.normalGross * ratio;
      const actualNet = actualGross * ratio;
      const netLoss = Math.max(0, normalNet - actualNet);
      const kug = netLoss * kRate;
      const totalTakeHome = actualNet + kug;
      return {
        primary: fmtStr(totalTakeHome, 0),
        unit: '€ Total Monthly Net Income',
        label: `Actual Net Pay (€${fmtStr(actualNet, 0)}) + Kurzarbeitergeld (€${fmtStr(kug, 0)})`,
        secondary: [
          { label: 'Tax-Free Kurzarbeitergeld Payout', value: `€${fmtStr(kug, 2)}` },
          { label: 'Net Income Retention vs Normal', value: `${normalNet > 0 ? fmtNum((totalTakeHome / normalNet) * 100, 1) : 0}%` },
          { label: 'Employer Gross Wage Saved', value: `€${fmtStr(n.normalGross - actualGross, 0)}/mo` },
        ],
        steps: [`Net loss €${fmtStr(netLoss, 0)} × ${kRate * 100}% = €${fmtStr(kug, 0)} KuG + €${fmtStr(actualNet, 0)} net pay.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'uk-research-development-merged-rdec-tax-credit-calculator',
    title: 'UK Merged R&D Tax Credit (20% Above-the-Line RDEC) Net Benefit Calculator',
    category: 'business-tax',
    formulaDisplay: 'Net Benefit = R&D Spend × 20% × (1 − Applicable Corporation Tax Rate)',
    inputs: [
      { id: 'qualSpend', label: 'Qualifying UK R&D Expenditure (£)', type: 'number', prefix: '£', defaultValue: 150000, min: 0, max: 1e9, step: 5000 },
      { id: 'corpTaxPct', label: 'Applicable Corporation Tax Rate (%)', type: 'number', suffix: '%', defaultValue: 25, min: 19, max: 26.5, step: 0.5 },
      {
        id: 'lossMaking',
        label: 'Profitability & Loss Position',
        type: 'select',
        defaultValue: 'profit',
        options: [
          { label: 'Profit-Making (Main/Marginal Tax Rate Deducted)', value: 'profit' },
          { label: 'Loss-Making (Notional 19% Small Profits Withholding)', value: 'loss' },
        ],
      },
    ],
    compute: (n, r) => {
      const grossCredit = n.qualSpend * 0.20;
      const taxRate = String(r.lossMaking || 'profit') === 'loss' ? 0.19 : n.corpTaxPct / 100;
      const netCashBenefit = grossCredit * (1 - taxRate);
      const effectivePct = n.qualSpend > 0 ? (netCashBenefit / n.qualSpend) * 100 : 0;
      return {
        primary: fmtStr(netCashBenefit, 0),
        unit: '£ Net R&D Cash Benefit',
        label: `Effective R&D Relief: ${fmtNum(effectivePct, 1)}% of Qualifying Spend`,
        secondary: [
          { label: 'Gross 20% Above-the-Line RDEC', value: `£${fmtStr(grossCredit, 0)}` },
          { label: 'Corporation Tax Withheld on Credit', value: `£${fmtStr(grossCredit - netCashBenefit, 0)}` },
        ],
        steps: [`£${fmtStr(n.qualSpend, 0)} × 20% × (1 − ${fmtNum(taxRate * 100, 1)}%) = £${fmtStr(netCashBenefit, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'canada-sr-ed-scientific-research-tax-credit-calculator',
    title: 'Canada SR&ED Tax Credit (CCPC 35% Refundable vs 15% Non-Refundable) Calculator',
    category: 'business-tax',
    formulaDisplay: 'SR&ED ITC = 35% × CCPC Expenditure (up to Limit) + 15% × Excess Spend',
    inputs: [
      { id: 'salaries', label: 'Eligible Canadian R&D Salaries (CAD $)', type: 'number', prefix: 'C$', defaultValue: 320000, min: 0, max: 1e9, step: 10000 },
      { id: 'materials', label: 'Materials & 80% Eligible Contractors (CAD $)', type: 'number', prefix: 'C$', defaultValue: 80000, min: 0, max: 1e9, step: 5000 },
      { id: 'proxyPct', label: 'Prescribed Proxy Overhead on Salaries (%)', type: 'number', suffix: '%', defaultValue: 55, min: 0, max: 65, step: 5 },
      {
        id: 'isCcpc',
        label: 'Corporate Tax Status',
        type: 'select',
        defaultValue: 'ccpc',
        options: [
          { label: 'Qualifying CCPC (35% Refundable up to $3M)', value: 'ccpc' },
          { label: 'Non-CCPC / Foreign-Controlled (15% Non-Refundable)', value: 'non_ccpc' },
        ],
      },
    ],
    compute: (n, r) => {
      const overhead = n.salaries * (n.proxyPct / 100);
      const totalPool = n.salaries + overhead + n.materials;
      const isCcpc = String(r.isCcpc || 'ccpc') === 'ccpc';
      const enhanced = isCcpc ? Math.min(totalPool, 3000000) * 0.35 : 0;
      const regular = isCcpc ? Math.max(0, totalPool - 3000000) * 0.15 : totalPool * 0.15;
      const totalItc = enhanced + regular;
      return {
        primary: fmtStr(totalItc, 0),
        unit: 'C$ Federal SR&ED Credit',
        label: isCcpc ? 'Refundable + Regular Federal SR&ED ITC' : '15% Non-Refundable Federal SR&ED ITC',
        secondary: [
          { label: 'Total Qualifying SR&ED Pool (incl. 55% Proxy)', value: `C$${fmtStr(totalPool, 0)}` },
          { label: 'Effective Cash Recovery Rate', value: `${totalPool > 0 ? fmtNum((totalItc / (n.salaries + n.materials)) * 100, 1) : 0}%` },
        ],
        steps: [`Pool C$${fmtStr(totalPool, 0)} → Enhanced C$${fmtStr(enhanced, 0)} + Regular C$${fmtStr(regular, 0)} = C$${fmtStr(totalItc, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'australia-superannuation-guarantee-div293-tax-calculator',
    title: 'Australia Superannuation Guarantee (SG) & Division 293 High-Income Tax Calculator',
    category: 'business-tax',
    formulaDisplay: 'Div 293 Tax = 15% × min(Concessional Super, max(0, Income + Super − $250,000))',
    inputs: [
      { id: 'oteSalary', label: 'Annual Ordinary Time Earnings Salary (A$)', type: 'number', prefix: 'A$', defaultValue: 240000, min: 0, max: 1e8, step: 5000 },
      { id: 'sgRatePct', label: 'Superannuation Guarantee Rate (%) (FY 2024–25 default)', type: 'number', suffix: '%', defaultValue: 11.5, min: 0, max: 20, step: 0.5 },
      { id: 'salarySacrifice', label: 'Extra Salary-Sacrifice Concessional Super (A$)', type: 'number', prefix: 'A$', defaultValue: 2400, min: 0, max: 100000, step: 500 },
      { id: 'concCap', label: 'Annual Concessional Contributions Cap (A$) (FY 2024–25 default)', type: 'number', prefix: 'A$', defaultValue: 30000, min: 10000, max: 100000, step: 500 },
    ],
    compute: (n) => {
      const sgAmt = n.oteSalary * (n.sgRatePct / 100);
      const totalConc = Math.min(n.concCap, sgAmt + n.salarySacrifice);
      const baseContribTax = totalConc * 0.15;
      const div293Income = n.oteSalary - n.salarySacrifice + totalConc;
      const excessOver250k = Math.max(0, div293Income - 250000);
      const div293Tax = Math.min(totalConc, excessOver250k) * 0.15;
      return {
        primary: fmtStr(div293Tax, 0),
        unit: 'A$ Division 293 Additional Tax',
        label: div293Tax > 0 ? 'Extra 15% High-Income Super Surcharge Applies' : 'Below A$250,000 Division 293 Threshold',
        secondary: [
          { label: 'Total Concessional Super (Cap-Bounded)', value: `A$${fmtStr(totalConc, 0)}` },
          { label: 'Combined Super Tax (15% Fund + Div 293)', value: `A$${fmtStr(baseContribTax + div293Tax, 0)}` },
          { label: 'Div 293 Adjusted Income Total', value: `A$${fmtStr(div293Income, 0)}` },
        ],
        steps: [`Div 293 Income A$${fmtStr(div293Income, 0)} − $250k = A$${fmtStr(excessOver250k, 0)} → 15% tax = A$${fmtStr(div293Tax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'australia-payroll-tax-state-threshold-calculator',
    title: 'Australia State Payroll Tax & Exemption Threshold Calculator',
    category: 'business-tax',
    formulaDisplay: 'Payroll Tax = max(0, Total Australian Taxable Wages − State Threshold) × State Rate',
    inputs: [
      { id: 'annualWages', label: 'Total Annual Taxable Wages & Super (A$)', type: 'number', prefix: 'A$', defaultValue: 2600000, min: 0, max: 1e10, step: 50000 },
      {
        id: 'state',
        label: 'Australian State / Territory',
        type: 'select',
        defaultValue: 'nsw',
        options: [
          { label: 'New South Wales (5.45% above $1.2M)', value: 'nsw' },
          { label: 'Victoria (4.85% above $900k)', value: 'vic' },
          { label: 'Queensland (4.75% above $1.3M)', value: 'qld' },
          { label: 'Western Australia (5.5% above $1.0M)', value: 'wa' },
        ],
      },
    ],
    compute: (n, r) => {
      const st = String(r.state || 'nsw');
      const cfg: Record<string, [number, number]> = {
        nsw: [1200000, 0.0545],
        vic: [900000, 0.0485],
        qld: [1300000, 0.0475],
        wa: [1000000, 0.055],
      };
      const [thresh, rate] = cfg[st] || cfg.nsw;
      const taxable = Math.max(0, n.annualWages - thresh);
      const tax = taxable * rate;
      return {
        primary: fmtStr(tax, 0),
        unit: 'A$ Annual Payroll Tax',
        label: `Effective Payroll Tax Rate: ${n.annualWages > 0 ? fmtNum((tax / n.annualWages) * 100, 2) : '0.00'}%`,
        secondary: [
          { label: 'Taxable Wages Over Exemption Threshold', value: `A$${fmtStr(taxable, 0)}` },
          { label: 'Monthly Payroll Tax Provision', value: `A$${fmtStr(tax / 12, 0)}/mo` },
        ],
        steps: [`max(0, A$${fmtStr(n.annualWages, 0)} − A$${fmtStr(thresh, 0)}) × ${fmtNum(rate * 100, 2)}% = A$${fmtStr(tax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'india-advance-tax-quarterly-installment-calculator',
    title: 'India Advance Tax Quarterly Installment Schedule (15/45/75/100%) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Cumulative Due = 15% (Jun 15), 45% (Sep 15), 75% (Dec 15), 100% (Mar 15)',
    inputs: [
      { id: 'estTax', label: 'Total Estimated Annual Income Tax Liability (₹)', type: 'number', prefix: '₹', defaultValue: 800000, min: 0, max: 1e11, step: 10000 },
      { id: 'tdsCredit', label: 'Estimated Annual TDS / TCS Credit (₹)', type: 'number', prefix: '₹', defaultValue: 160000, min: 0, max: 1e11, step: 5000 },
    ],
    compute: (n) => {
      const netAdv = Math.max(0, n.estTax - n.tdsCredit);
      if (netAdv < 10000) {
        return {
          primary: '₹0',
          unit: 'Exempt (< ₹10,000)',
          label: 'No Advance Tax Required Under Section 208',
          secondary: [{ label: 'Net Tax After TDS', value: `₹${fmtStr(netAdv, 0)}` }],
          steps: [`Net tax ₹${fmtStr(netAdv, 0)} < ₹10,000 statutory threshold.`],
        };
      }
      const q1 = netAdv * 0.15;
      const q2 = netAdv * 0.30;
      const q3 = netAdv * 0.30;
      const q4 = netAdv * 0.25;
      return {
        primary: fmtStr(netAdv, 0),
        unit: '₹ Total Net Advance Tax',
        label: 'Annual Net Tax Due After TDS Credits',
        secondary: [
          { label: 'By June 15 (15% Cumulative)', value: `₹${fmtStr(q1, 0)}` },
          { label: 'By Sept 15 (+30% = 45% Cumul.)', value: `₹${fmtStr(q2, 0)}` },
          { label: 'By Dec 15 (+30% = 75% Cumul.)', value: `₹${fmtStr(q3, 0)}` },
          { label: 'By Mar 15 (+25% = 100% Cumul.)', value: `₹${fmtStr(q4, 0)}` },
        ],
        steps: [`Net liability ₹${fmtStr(netAdv, 0)} split 15%/30%/30%/25% across Jun/Sep/Dec/Mar.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'hong-kong-two-tiered-profits-tax-calculator',
    title: 'Hong Kong Two-Tiered Corporate Profits Tax (8.25% / 16.5%) Calculator',
    category: 'business-tax',
    formulaDisplay: 'Tax = 8.25% × min(Profit, HK$2M) + 16.5% × max(0, Profit − HK$2M)',
    inputs: [
      { id: 'profit', label: 'Annual Assessable Corporate Profit (HK$)', type: 'number', prefix: 'HK$', defaultValue: 4500000, min: 0, max: 1e11, step: 100000 },
      { id: 'taxRebatePct', label: 'Annual Budget One-Off Reduction (%)', type: 'number', suffix: '%', defaultValue: 100, min: 0, max: 100, step: 25 },
      { id: 'rebateCap', label: 'Budget Tax Reduction Cap (HK$)', type: 'number', prefix: 'HK$', defaultValue: 3000, min: 0, max: 50000, step: 500 },
    ],
    compute: (n) => {
      if (n.profit <= 0) return { primary: 'HK$0', unit: 'Profits Tax', label: 'No Assessable Profit' };
      const tier1 = Math.min(n.profit, 2000000) * 0.0825;
      const tier2 = Math.max(0, n.profit - 2000000) * 0.165;
      const grossTax = tier1 + tier2;
      const rebate = Math.min(n.rebateCap, grossTax * (n.taxRebatePct / 100));
      const netTax = Math.max(0, grossTax - rebate);
      return {
        primary: fmtStr(netTax, 0),
        unit: 'HK$ Net Profits Tax',
        label: `Effective Hong Kong Tax Rate: ${fmtNum((netTax / n.profit) * 100, 2)}%`,
        secondary: [
          { label: 'Tier 1 Tax (8.25% on First HK$2M)', value: `HK$${fmtStr(tier1, 0)}` },
          { label: 'Tier 2 Tax (16.5% Excess)', value: `HK$${fmtStr(tier2, 0)}` },
          { label: 'Net Profit After Tax', value: `HK$${fmtStr(n.profit - netTax, 0)}` },
        ],
        steps: [`HK$${fmtStr(tier1, 0)} + HK$${fmtStr(tier2, 0)} − rebate HK$${fmtStr(rebate, 0)} = HK$${fmtStr(netTax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'us-futa-suta-unemployment-payroll-tax-calculator',
    title: 'US FUTA & State SUTA Employer Unemployment Tax Calculator',
    category: 'business-tax',
    formulaDisplay: 'FUTA = Headcount × min(Salary, $7,000) × 0.6%; SUTA = min(Salary, State Cap) × SUTA %',
    inputs: [
      { id: 'employees', label: 'Full-Time Annual Employees', type: 'number', unit: 'staff', defaultValue: 18, min: 1, max: 100000, step: 1 },
      { id: 'avgSalary', label: 'Average Annual Wage per Employee ($)', type: 'number', prefix: '$', defaultValue: 58000, min: 1000, max: 1e6, step: 1000 },
      { id: 'futaNetPct', label: 'Net Federal FUTA Rate (0.6% w/ Credit)', type: 'number', suffix: '%', defaultValue: 0.6, min: 0.6, max: 6.0, step: 0.3 },
      { id: 'sutaWageBase', label: 'State SUTA Taxable Wage Base ($)', type: 'number', prefix: '$', defaultValue: 14000, min: 7000, max: 70000, step: 1000 },
      { id: 'sutaRatePct', label: 'Employer Experience SUTA Rate (%)', type: 'number', suffix: '%', defaultValue: 2.7, min: 0.1, max: 12, step: 0.1 },
    ],
    compute: (n) => {
      const futaBase = n.employees * Math.min(n.avgSalary, 7000);
      const sutaBase = n.employees * Math.min(n.avgSalary, n.sutaWageBase);
      const futaTax = futaBase * (n.futaNetPct / 100);
      const sutaTax = sutaBase * (n.sutaRatePct / 100);
      const total = futaTax + sutaTax;
      return {
        primary: fmtStr(total, 0),
        unit: '$ Annual FUTA + SUTA Cost',
        label: `Average Unemployment Tax Cost: $${fmtStr(total / n.employees, 2)} / Employee`,
        secondary: [
          { label: 'Federal FUTA Liability', value: `$${fmtStr(futaTax, 2)}` },
          { label: 'State SUTA Liability', value: `$${fmtStr(sutaTax, 2)}` },
          { label: '% of Gross Annual Payroll', value: `${fmtNum((total / (n.employees * n.avgSalary)) * 100, 2)}%` },
        ],
        steps: [`FUTA $${fmtStr(futaTax, 0)} + SUTA $${fmtStr(sutaTax, 0)} = $${fmtStr(total, 0)}/yr.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'foreign-exchange-forward-hedging-invoice-margin-calculator',
    title: 'Foreign Exchange (FX) Forward Hedge vs Unhedged Invoice Margin Calculator',
    category: 'business-tax',
    formulaDisplay: 'Hedged Margin = (Invoice Foreign × Forward Rate − Home Cost) / (Invoice Foreign × Forward Rate)',
    inputs: [
      { id: 'foreignRev', label: 'Foreign Receivable Amount (e.g. EUR €)', type: 'number', unit: 'FCY', defaultValue: 150000, min: 100, max: 1e10, step: 5000 },
      { id: 'spotRate', label: 'Current Spot FX Rate (Home per 1 FCY)', type: 'number', unit: 'ratio', defaultValue: 1.085, min: 0.001, max: 1000, step: 0.005 },
      { id: 'forwardRate', label: 'Bank 90-Day Forward FX Rate', type: 'number', unit: 'ratio', defaultValue: 1.091, min: 0.001, max: 1000, step: 0.005 },
      { id: 'homeCogs', label: 'Home-Currency COGS & Fulfillment Cost ($)', type: 'number', prefix: '$', defaultValue: 118000, min: 0, max: 1e10, step: 2000 },
      { id: 'adverseMovePct', label: 'Stress Unhedged Spot Drop (%)', type: 'number', suffix: '%', defaultValue: 5.0, min: 0, max: 50, step: 0.5 },
    ],
    compute: (n) => {
      const hedgedRev = n.foreignRev * n.forwardRate;
      const hedgedProfit = hedgedRev - n.homeCogs;
      const hedgedMargin = hedgedRev > 0 ? (hedgedProfit / hedgedRev) * 100 : 0;
      const stressSpot = n.spotRate * (1 - n.adverseMovePct / 100);
      const unhedgedStressRev = n.foreignRev * stressSpot;
      const protectionGain = hedgedRev - unhedgedStressRev;
      return {
        primary: fmtStr(hedgedProfit, 0),
        unit: '$ Locked-In Gross Profit',
        label: `Hedged Gross Margin: ${fmtNum(hedgedMargin, 2)}% (Forward ${fmtNum(n.forwardRate, 4)})`,
        secondary: [
          { label: 'Hedged Home-Currency Revenue', value: `$${fmtStr(hedgedRev, 0)}` },
          { label: `Cash Protected vs -${n.adverseMovePct}% Spot Drop`, value: `+$${fmtStr(protectionGain, 0)}` },
        ],
        steps: [`Locked revenue $${fmtStr(hedgedRev, 0)} − COGS $${n.homeCogs} = $${fmtStr(hedgedProfit, 0)} (${fmtNum(hedgedMargin, 2)}%).`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'vat-margin-scheme-second-hand-goods-calculator',
    title: 'Second-Hand Goods VAT Margin Scheme Calculator',
    category: 'business-tax',
    formulaDisplay: 'VAT Due = max(0, Selling Price − Purchase Price) × [Rate / (1 + Rate)]',
    inputs: [
      { id: 'sellPrice', label: 'Gross Retail Selling Price (VAT-Exempt Invoice)', type: 'number', prefix: '€', defaultValue: 1850, min: 0, max: 1e8, step: 25 },
      { id: 'buyPrice', label: 'Original Purchase Price from Private Seller', type: 'number', prefix: '€', defaultValue: 1100, min: 0, max: 1e8, step: 25 },
      { id: 'vatRatePct', label: 'Standard Domestic VAT Rate (%)', type: 'number', suffix: '%', defaultValue: 20, min: 1, max: 30, step: 1 },
    ],
    compute: (n) => {
      const grossMargin = Math.max(0, n.sellPrice - n.buyPrice);
      const rDec = n.vatRatePct / 100;
      const vatOnMargin = grossMargin * (rDec / (1 + rDec));
      const vatStandard = n.sellPrice * (rDec / (1 + rDec));
      const netProfit = grossMargin - vatOnMargin;
      return {
        primary: fmtStr(vatOnMargin, 2),
        unit: '€ Margin-Scheme VAT Due',
        label: `Saves €${fmtStr(vatStandard - vatOnMargin, 2)} vs Standard VAT on Full Sale Price`,
        secondary: [
          { label: 'Gross Resale Margin', value: `€${fmtStr(grossMargin, 2)}` },
          { label: 'Net Dealer Profit After Margin VAT', value: `€${fmtStr(netProfit, 2)}` },
        ],
        steps: [`Margin €${grossMargin} × (${n.vatRatePct}% ÷ ${100 + n.vatRatePct}%) = €${fmtStr(vatOnMargin, 2)} VAT.`],
      };
    },
  })
];
