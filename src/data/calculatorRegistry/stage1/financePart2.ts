import type { CalculatorSpec } from '../types';
import { fmtNum, fmtStr } from '../../../engine/kernels/common';
import { makeFormulaSpec } from '../../../engine/kernels/domainFactories';

export const stage1FinancePart2Specs: CalculatorSpec[] = [
  makeFormulaSpec({
    slug: 'roth-conversion-ladder-tax-breakeven-calculator',
    title: 'Roth Conversion Tax Breakeven & Future Wealth Calculator',
    category: 'finance',
    formulaDisplay: 'Roth Net = Bal×(1+r)^t − Tax×(1 + 0.85·r)^t (15% outside tax drag); Trad Net = Bal×(1+r)^t×(1 − Future Tax%)',
    inputs: [
      { id: 'convertAmount', label: 'Pre-Tax Traditional IRA Converted', type: 'number', prefix: '$', defaultValue: 50000, min: 100, max: 1e8, step: 2500 },
      { id: 'currTaxPct', label: 'Current Marginal Conversion Tax Rate (%)', type: 'number', suffix: '%', defaultValue: 22, min: 0, max: 60, step: 1 },
      { id: 'futureTaxPct', label: 'Expected Future Retirement Tax Rate (%)', type: 'number', suffix: '%', defaultValue: 24, min: 0, max: 60, step: 1 },
      { id: 'returnPct', label: 'Expected Annual Investment Return (%)', type: 'number', suffix: '%', defaultValue: 7.5, min: 0, max: 20, step: 0.5 },
      { id: 'years', label: 'Years Compounded Until Withdrawal', type: 'number', suffix: 'yrs', defaultValue: 20, min: 1, max: 60, step: 1 },
    ],
    compute: (n) => {
      if (n.convertAmount <= 0 || n.years <= 0) return { primary: 0, unit: '', label: '', error: 'Conversion amount and years must be > 0.' };
      const growth = Math.pow(1 + n.returnPct / 100, n.years);
      const upfrontTax = n.convertAmount * (n.currTaxPct / 100);
      const rothBal = n.convertAmount * growth;
      const taxableDrag = upfrontTax * Math.pow(1 + (n.returnPct * 0.85) / 100, n.years);
      const rothNetTotal = rothBal - taxableDrag;
      const tradNetTotal = n.convertAmount * growth * (1 - n.futureTaxPct / 100);
      const advantage = rothNetTotal - tradNetTotal;
      return {
        primary: fmtNum(advantage, 0),
        unit: '$ Roth Net Advantage',
        label: advantage >= 0 ? 'Projected After-Tax Gain From Roth Conversion' : 'Keep Pre-Tax (Current Rate Exceeds Future)',
        secondary: [
          { label: 'Tax-Free Roth Ending Balance', value: `$${fmtStr(rothBal, 0)}` },
          { label: 'Upfront Income Tax Due on Conversion', value: `$${fmtStr(upfrontTax, 0)}` },
          { label: 'Traditional After-Tax Equivalent', value: `$${fmtStr(tradNetTotal, 0)}` },
        ],
        steps: [`Roth net $${fmtStr(rothNetTotal, 0)} vs Traditional after-tax $${fmtStr(tradNetTotal, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'canada-oas-clawback-recovery-tax-calculator',
    title: 'Canada OAS (Old Age Security) Clawback Recovery Tax Calculator',
    category: 'finance',
    formulaDisplay: 'Clawback = 15% × max(0, Net World Income − Threshold C$90,997 [2024, editable])',
    inputs: [
      { id: 'netWorldIncome', label: 'Annual Net World Income (Line 23400)', type: 'number', prefix: 'C$', defaultValue: 112000, min: 0, max: 1e7, step: 2000 },
      { id: 'oasGrossAnnual', label: 'Gross Annual OAS Received (Age 65–74)', type: 'number', prefix: 'C$', defaultValue: 8620, min: 0, max: 15000, step: 100 },
      { id: 'threshold', label: 'Annual OAS Recovery Threshold (2024 default)', type: 'number', prefix: 'C$', defaultValue: 90997, min: 70000, max: 130000, step: 500 },
    ],
    compute: (n) => {
      if (n.netWorldIncome < 0 || n.oasGrossAnnual < 0) return { primary: 0, unit: '', label: '', error: 'Income and OAS cannot be negative.' };
      const excess = Math.max(0, n.netWorldIncome - n.threshold);
      const clawback = Math.min(n.oasGrossAnnual, excess * 0.15);
      const netOas = n.oasGrossAnnual - clawback;
      return {
        primary: fmtNum(clawback, 0),
        unit: 'C$ Annual Clawback',
        label: clawback > 0 ? `OAS Reduced by ${fmtNum((clawback / Math.max(1, n.oasGrossAnnual)) * 100, 1)}%` : 'Zero OAS Clawback',
        secondary: [
          { label: 'Net OAS Retained After Recovery Tax', value: `C$${fmtStr(netOas, 0)}/yr (C$${fmtStr(netOas / 12, 0)}/mo)` },
          { label: 'Income Above Threshold', value: `C$${fmtStr(excess, 0)}` },
        ],
        steps: [`15% × max(0, C$${fmtStr(n.netWorldIncome, 0)} − C$${fmtStr(n.threshold, 0)}) = C$${fmtStr(clawback, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'australia-age-pension-assets-income-test-calculator',
    title: 'Australia Age Pension Assets Test Taper Estimator',
    category: 'finance',
    formulaDisplay: 'Reduction = A$3.00 / fortnight per A$1,000 Assets Above Threshold',
    inputs: [
      { id: 'assessableAssets', label: 'Assessable Assets (Excl. Principal Home)', type: 'number', prefix: 'A$', defaultValue: 480000, min: 0, max: 5e6, step: 10000 },
      { id: 'householdStatus', label: 'Status & Homeowner Tier (Sept 2024)', type: 'select', defaultValue: 'single_home', options: [{ label: 'Single Homeowner (Thresh A$314k)', value: 'single_home' }, { label: 'Couple Homeowner Combined (A$470k)', value: 'couple_home' }, { label: 'Single Non-Homeowner (A$566k)', value: 'single_non' }] },
    ],
    compute: (n, raw) => {
      if (n.assessableAssets < 0) return { primary: 0, unit: '', label: '', error: 'Assessable assets cannot be negative.' };
      const tier = String(raw.householdStatus ?? 'single_home');
      const thresh = tier === 'couple_home' ? 470000 : tier === 'single_non' ? 566000 : 314000;
      const maxFn = tier === 'couple_home' ? 1725.2 : 1144.4;
      const excessThousands = Math.max(0, n.assessableAssets - thresh) / 1000;
      const taper = excessThousands * 3;
      const netFn = Math.max(0, maxFn - taper);
      return {
        primary: fmtNum(netFn, 2),
        unit: 'A$ / fortnight',
        label: 'Estimated Age Pension After Assets Test Taper',
        secondary: [
          { label: 'Estimated Annual Age Pension', value: `A$${fmtStr(netFn * 26, 0)}/yr` },
          { label: 'Assets Test Reduction Applied', value: `A$${fmtNum(Math.min(maxFn, taper), 2)}/fortnight` },
        ],
        steps: [`Excess A$${fmtStr(Math.max(0, n.assessableAssets - thresh), 0)} × A$3/1k = A$${fmtNum(taper, 2)}/fn taper.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'sequence-of-returns-risk-retirement-stress-calculator',
    title: 'Sequence of Returns Risk (Early Bear Market Stress) Calculator',
    category: 'finance',
    formulaDisplay: 'Yr1–2 Shock + Yr3–25 Steady Return with 2.5%/yr Withdrawal Inflation: Bal_y = max(0, (Bal_{y-1} − Draw_y)·(1 + r_y))',
    inputs: [
      { id: 'portfolio', label: 'Day-1 Retirement Portfolio', type: 'number', prefix: '$', defaultValue: 1500000, min: 50000, max: 1e9, step: 50000 },
      { id: 'yr1Draw', label: 'Initial Annual Withdrawal', type: 'number', prefix: '$', defaultValue: 64000, min: 1000, max: 1e7, step: 2000 },
      { id: 'yr1ShockPct', label: 'Year-1 Bear Market Return (%)', type: 'number', suffix: '%', defaultValue: -22, min: -60, max: 30, step: 2 },
      { id: 'yr2ShockPct', label: 'Year-2 Bear Market Return (%)', type: 'number', suffix: '%', defaultValue: -12, min: -60, max: 30, step: 2 },
      { id: 'steadyReturnPct', label: 'Years 3–25 Average Nominal Return (%)', type: 'number', suffix: '%', defaultValue: 7.5, min: 1, max: 15, step: 0.5 },
    ],
    compute: (n) => {
      if (n.portfolio <= 0 || n.yr1Draw <= 0) return { primary: 0, unit: '', label: '', error: 'Portfolio and withdrawal must be > 0.' };
      let bal = n.portfolio;
      let draw = n.yr1Draw;
      for (let yr = 1; yr <= 25; yr++) {
        const ret = yr === 1 ? n.yr1ShockPct / 100 : yr === 2 ? n.yr2ShockPct / 100 : n.steadyReturnPct / 100;
        bal = Math.max(0, (bal - draw) * (1 + ret));
        draw *= 1.025;
      }
      const yr2Bal = Math.max(0, ((n.portfolio - n.yr1Draw) * (1 + n.yr1ShockPct / 100) - n.yr1Draw * 1.025) * (1 + n.yr2ShockPct / 100));
      return {
        primary: fmtNum(bal, 0),
        unit: '$ Balance at Year 25',
        label: bal > 0 ? 'Surviving Portfolio Balance After Early Crash' : 'Portfolio Depleted Before Year 25',
        secondary: [
          { label: 'Portfolio Value After Year-2 Shock', value: `$${fmtStr(yr2Bal, 0)}` },
          { label: 'Initial Withdrawal Rate', value: `${fmtNum((n.yr1Draw / n.portfolio) * 100, 2)}%` },
        ],
        steps: [`After Yr1 (${n.yr1ShockPct}%) & Yr2 (${n.yr2ShockPct}%) balance hits $${fmtStr(yr2Bal, 0)}; Year 25 = $${fmtStr(bal, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'bucket-strategy-retirement-cash-bond-equity-calculator',
    title: '3-Bucket Retirement Withdrawal Strategy (Cash / Bond / Growth) Calculator',
    category: 'finance',
    formulaDisplay: 'Bucket 1 = 2 Yrs Net Spend; Bucket 2 = 6 Yrs Bond Buffer; Bucket 3 = Remainder Equity',
    inputs: [
      { id: 'totalPortfolio', label: 'Total Retirement Nest Egg', type: 'number', prefix: '$', defaultValue: 1800000, min: 50000, max: 1e9, step: 25000 },
      { id: 'annualNetGap', label: 'Annual Spending Needed From Portfolio', type: 'number', prefix: '$', defaultValue: 70000, min: 1000, max: 1e7, step: 2000 },
      { id: 'cashYears', label: 'Bucket 1 Cash Runway (Years)', type: 'number', suffix: 'yrs', defaultValue: 2, min: 1, max: 5, step: 0.5 },
      { id: 'bondYears', label: 'Bucket 2 Fixed-Income Runway (Years)', type: 'number', suffix: 'yrs', defaultValue: 6, min: 2, max: 12, step: 1 },
    ],
    compute: (n) => {
      if (n.totalPortfolio <= 0 || n.annualNetGap <= 0) return { primary: 0, unit: '', label: '', error: 'Portfolio and spending gap must be > 0.' };
      const b1 = Math.min(n.totalPortfolio, n.annualNetGap * n.cashYears);
      const b2 = Math.min(Math.max(0, n.totalPortfolio - b1), n.annualNetGap * n.bondYears);
      const b3 = Math.max(0, n.totalPortfolio - b1 - b2);
      const eqShare = (b3 / n.totalPortfolio) * 100;
      return {
        primary: fmtNum(eqShare, 1),
        unit: '% Long-Term Equity',
        label: 'Resulting Bucket-3 Growth Equity Allocation',
        secondary: [
          { label: `Bucket 1 Cash (${n.cashYears} yrs)`, value: `$${fmtStr(b1, 0)} (${fmtNum((b1 / n.totalPortfolio) * 100, 1)}%)` },
          { label: `Bucket 2 Bonds/TIPS (${n.bondYears} yrs)`, value: `$${fmtStr(b2, 0)} (${fmtNum((b2 / n.totalPortfolio) * 100, 1)}%)` },
          { label: 'Bucket 3 Equity Growth Sleeve', value: `$${fmtStr(b3, 0)}` },
        ],
        steps: [`$${fmtStr(b1, 0)} cash + $${fmtStr(b2, 0)} bonds leaves $${fmtStr(b3, 0)} (${fmtNum(eqShare, 1)}%) for growth.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'estate-tax-exemption-portability-projection-calculator',
    title: 'Federal Estate Tax Exposure & Exemption Sunset Projection Calculator',
    category: 'finance',
    formulaDisplay: 'Estate Tax = 40% × max(0, Future Net Estate − Applicable Exemption)',
    inputs: [
      { id: 'currentEstate', label: 'Current Net Worth / Gross Estate', type: 'number', prefix: '$', defaultValue: 18500000, min: 100000, max: 1e11, step: 500000 },
      { id: 'growthPct', label: 'Annual Estate Compounding Rate (%)', type: 'number', suffix: '%', defaultValue: 5.5, min: 0, max: 15, step: 0.5 },
      { id: 'years', label: 'Projection Horizon (Years)', type: 'number', suffix: 'yrs', defaultValue: 10, min: 1, max: 40, step: 1 },
      { id: 'exemptionM', label: 'Available Federal Exemption ($ Millions)', type: 'number', prefix: '$M ', defaultValue: 13.61, min: 3, max: 40, step: 0.5 },
    ],
    compute: (n) => {
      if (n.currentEstate <= 0 || n.years <= 0) return { primary: 0, unit: '', label: '', error: 'Estate and projection years must be > 0.' };
      const futureEstate = n.currentEstate * Math.pow(1 + n.growthPct / 100, n.years);
      const exDollars = n.exemptionM * 1e6;
      const taxable = Math.max(0, futureEstate - exDollars);
      const tax = taxable * 0.4;
      return {
        primary: fmtNum(tax, 0),
        unit: '$ Est. 40% Estate Tax',
        label: tax > 0 ? 'Projected Federal Estate Tax Exposure' : 'Zero Federal Estate Tax Under Current Exemption',
        secondary: [
          { label: `Projected Gross Estate in ${n.years} Yrs`, value: `$${fmtStr(futureEstate, 0)}` },
          { label: 'Taxable Excess Over Exemption', value: `$${fmtStr(taxable, 0)}` },
        ],
        steps: [`Future estate $${fmtStr(futureEstate, 0)} − $${fmtStr(exDollars, 0)} × 40% = $${fmtStr(tax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'kiddie-tax-unearned-child-income-calculator',
    title: 'IRS Form 8615 Kiddie Tax (Child Unearned Income) Calculator',
    category: 'finance',
    formulaDisplay: 'First $1,350 Exempt + Next $1,350 at Child Rate + Excess at Parent Marginal Rate',
    inputs: [
      { id: 'unearnedIncome', label: 'Child Annual Investment / Dividend Income', type: 'number', prefix: '$', defaultValue: 6800, min: 0, max: 1e7, step: 250 },
      { id: 'childTaxPct', label: 'Child Ordinary / Qual Div Rate (10% or 0%)', type: 'number', suffix: '%', defaultValue: 10, min: 0, max: 20, step: 5 },
      { id: 'parentTaxPct', label: 'Parent Marginal Tax Rate (%)', type: 'number', suffix: '%', defaultValue: 32, min: 10, max: 45, step: 1 },
    ],
    compute: (n) => {
      if (n.unearnedIncome < 0) return { primary: 0, unit: '', label: '', error: 'Income cannot be negative.' };
      const tier1Exempt = Math.min(1350, n.unearnedIncome);
      const tier2Child = Math.min(1350, Math.max(0, n.unearnedIncome - 1350));
      const tier3Parent = Math.max(0, n.unearnedIncome - 2700);
      const tax = tier2Child * (n.childTaxPct / 100) + tier3Parent * (n.parentTaxPct / 100);
      return {
        primary: fmtNum(tax, 0),
        unit: '$ Kiddie Tax Due',
        label: 'Total Federal Tax on Child Unearned Income',
        secondary: [
          { label: 'Tax-Free Standard Deduction Slice', value: `$${fmtStr(tier1Exempt, 0)}` },
          { label: 'Taxed at Parent Rate (> $2,700)', value: `$${fmtStr(tier3Parent, 0)}` },
        ],
        steps: [`$${fmtStr(tier2Child, 0)} × ${n.childTaxPct}% + $${fmtStr(tier3Parent, 0)} × ${n.parentTaxPct}% = $${fmtStr(tax, 0)}.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'net-unrealized-appreciation-nua-esop-tax-calculator',
    title: 'Employer Stock NUA (Net Unrealized Appreciation) Tax Savings Calculator',
    category: 'finance',
    formulaDisplay: 'NUA Tax = Cost Basis × Ordinary% + (FMV − Basis) × LTCG%; Compare vs Full Rollover',
    inputs: [
      { id: 'stockFmv', label: 'Company Stock Fair Market Value in 401(k)', type: 'number', prefix: '$', defaultValue: 420000, min: 1000, max: 1e8, step: 10000 },
      { id: 'costBasis', label: 'Average Cost Basis of Shares', type: 'number', prefix: '$', defaultValue: 90000, min: 100, max: 1e8, step: 5000 },
      { id: 'ordTaxPct', label: 'Ordinary Income Marginal Rate (%)', type: 'number', suffix: '%', defaultValue: 24, min: 10, max: 45, step: 1 },
      { id: 'ltcgPct', label: 'Long-Term Capital Gains Rate (%)', type: 'number', suffix: '%', defaultValue: 15, min: 0, max: 23.8, step: 1 },
    ],
    compute: (n) => {
      if (n.costBasis > n.stockFmv || n.stockFmv <= 0) return { primary: 0, unit: '', label: '', error: 'Cost basis cannot exceed stock FMV.' };
      const nuaGain = n.stockFmv - n.costBasis;
      const nuaStrategyTax = n.costBasis * (n.ordTaxPct / 100) + nuaGain * (n.ltcgPct / 100);
      const iraRolloverTax = n.stockFmv * (n.ordTaxPct / 100);
      const saved = iraRolloverTax - nuaStrategyTax;
      return {
        primary: fmtNum(saved, 0),
        unit: '$ NUA Tax Savings',
        label: 'Tax Saved via NUA Distribution vs Full IRA Rollover',
        secondary: [
          { label: 'Net Unrealized Appreciation (LTCG Slice)', value: `$${fmtStr(nuaGain, 0)}` },
          { label: 'Total NUA Tax vs Full Rollover Tax', value: `$${fmtStr(nuaStrategyTax, 0)} vs $${fmtStr(iraRolloverTax, 0)}` },
        ],
        steps: [`NUA tax $${fmtStr(nuaStrategyTax, 0)} vs ordinary IRA tax $${fmtStr(iraRolloverTax, 0)} = $${fmtStr(saved, 0)} saved.`],
      };
    },
  }),
  makeFormulaSpec({
    slug: 'rsu-vesting-tax-withholding-shortfall-calculator',
    title: 'RSU Vesting Tax Withholding (22% Statutory vs Marginal Shortfall) Calculator',
    category: 'finance',
    formulaDisplay: 'Tax Shortfall = Gross Vest × (Actual Marginal + State% − Statutory Withheld%)',
    inputs: [
      { id: 'sharesVested', label: 'RSU Shares Vesting This Tranche', type: 'number', defaultValue: 400, min: 1, max: 1e7, step: 25 },
      { id: 'vestPrice', label: 'Fair Market Price at Vesting Date', type: 'number', prefix: '$', defaultValue: 165, min: 0.5, max: 100000, step: 5 },
      { id: 'fedMarginalPct', label: 'Your True Federal Marginal Bracket (%)', type: 'number', suffix: '%', defaultValue: 35, min: 10, max: 37, step: 1 },
      { id: 'stateFicaPct', label: 'State Tax + Medicare/OASDI Rate (%)', type: 'number', suffix: '%', defaultValue: 7.45, min: 0, max: 20, step: 0.5 },
      { id: 'fedWithheldPct', label: 'Employer Default Federal Withholding (22%/37%)', type: 'number', suffix: '%', defaultValue: 22, min: 10, max: 40, step: 1 },
    ],
    compute: (n) => {
      if (n.sharesVested <= 0 || n.vestPrice <= 0) return { primary: 0, unit: '', label: '', error: 'Shares and price must be > 0.' };
      const gross = n.sharesVested * n.vestPrice;
      const fedGapPct = Math.max(0, n.fedMarginalPct - n.fedWithheldPct);
      const shortfall = gross * (fedGapPct / 100);
      const totalTrueTax = gross * ((n.fedMarginalPct + n.stateFicaPct) / 100);
      return {
        primary: fmtNum(shortfall, 0),
        unit: '$ Extra April Tax Due',
        label: 'Estimated Federal Under-Withholding on RSU Vest',
        secondary: [
          { label: 'Gross Ordinary RSU Income', value: `$${fmtStr(gross, 0)}` },
          { label: 'True All-In Tax Liability (Fed + State/FICA)', value: `$${fmtStr(totalTrueTax, 0)}` },
          { label: 'Net After-All-Taxes Proceeds', value: `$${fmtStr(gross - totalTrueTax, 0)}` },
        ],
        steps: [`$${fmtStr(gross, 0)} × (${n.fedMarginalPct}% − ${n.fedWithheldPct}%) = $${fmtStr(shortfall, 0)} extra tax to reserve.`],
      };
    },
  })
];
