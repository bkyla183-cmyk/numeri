import { getCalculatorSpec } from '../src/data/calculatorRegistry/index.ts';
import { executeCalculatorSpec } from '../src/engine/index.ts';
import { roundHalfUp, formatFixedHalfUp } from '../src/utils/decimalRounding.ts';

interface CheckSpec {
  domain: 'Financial' | 'Tax & Business' | 'Health & Clinical' | 'Engineering & Science' | 'Statistics & Probability' | 'Complex Math & Geometry' | 'Date & Time';
  slug: string;
  formulaLabel: string;
  sourceMethod: string;
  inputs: Record<string, number | string>;
  expected: number | string;
  tolerance?: number;
  secondaryLabel?: string;
  secondaryUnit?: string;
  primaryLabelPattern?: string;
  expectedPrimaryLabel?: string;
}

function parsePrimaryNumber(display: string): number {
  const cleaned = String(display)
    .replace(/[,$€£¥%]/g, '')
    .replace(/\u2212/g, '-');
  const match = cleaned.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/i);
  if (!match) return NaN;
  return Number(match[0]);
}

// Helper math functions written completely independently from src/
function normCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.31938153 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
}

function comb(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
}

function fact(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

const checks: CheckSpec[] = [
  // =========================================================================
  // 1. FINANCIAL FORMULAS (35 checks)
  // =========================================================================
  {
    domain: 'Financial',
    slug: 'rule-of-72-calculator',
    formulaLabel: 't = 72 / r, exact ln(2)/ln(1+r)',
    sourceMethod: 'Logarithmic doubling time vs 72 heuristic',
    inputs: { annualRate: 8, startingAmount: 10000, targetMultiple: '2' },
    expected: Math.log(2) / Math.log(1 + 0.08),
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'apy-to-apr-calculator',
    formulaLabel: 'APY = (1 + r/12)^12 - 1',
    sourceMethod: 'Truth in Savings APY monthly compounding',
    inputs: { direction: 'apr_to_apy', ratePct: 6, compounding: '12' },
    expected: (Math.pow(1 + 0.06 / 12, 12) - 1) * 100,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'cagr-calculator',
    formulaLabel: 'CAGR = (FV / PV)^(1/n) - 1',
    sourceMethod: 'Exact compound annual growth inverse',
    inputs: { initialValue: 10000, finalValue: 20000, years: 7, annualFeePercent: 0, capitalGainsTaxRate: 0 },
    expected: (Math.pow(20000 / 10000, 1 / 7) - 1) * 100,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'real-rate-of-return-calculator',
    formulaLabel: 'r_real = (1 + r_nom)/(1 + i) - 1',
    sourceMethod: 'Fisher equation exact form',
    inputs: { nominalReturnRate: 9, inflationRate: 3, taxRate: 0, taxTimingMode: 'annual_drag', investmentAmount: 50000, years: 10 },
    expected: ((1.09 / 1.03) - 1) * 100,
    tolerance: 0.02,
  },
  {
    domain: 'Financial',
    slug: 'annuity-payout-calculator',
    formulaLabel: 'PMT = PV * r / (1 - (1+r)^-n)',
    sourceMethod: 'Closed-form level annuity payout',
    inputs: { principal: 500000, annualRate: 6, years: 20, frequency: '12', timing: 'end' },
    expected: (500000 * (0.06 / 12)) / (1 - Math.pow(1 + 0.06 / 12, -240)),
    tolerance: 0.5,
  },
  {
    domain: 'Financial',
    slug: 'dividend-yield-payout-calculator',
    formulaLabel: 'Yield = (DivPerPay * PaymentsPerYr) / SharePrice * 100',
    sourceMethod: 'Annualized dividend yield arithmetic',
    inputs: { sharePrice: 80, dividendPerPayment: 0.80, paymentsPerYear: '4', sharesOwned: 250, eps: 6.4 },
    expected: ((0.80 * 4) / 80) * 100,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'stock-options-intrinsic-value-calculator',
    formulaLabel: 'Intrinsic Per Share = max(0, S - K)',
    sourceMethod: 'Black-Scholes payoff boundary at expiry',
    inputs: { optionType: 'call', stockPrice: 158, strikePrice: 150, optionPremium: 11.4, contracts: 2 },
    expected: 158 - 150,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'covered-call-yield-calculator',
    formulaLabel: 'Annualized Net Static Return = (Premium / (StockPrice - Premium)) * (365 / DTE) * 100',
    sourceMethod: 'Net-debit covered call annualized static yield',
    inputs: { stockPrice: 100, strikePrice: 105, callPremium: 2.5, daysToExpiry: 30, contracts: 1 },
    expected: (2.5 / (100 - 2.5)) * (365 / 30) * 100,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'margin-call-calculator',
    formulaLabel: 'P_call = P0 * (1 - IM) / (1 - MM)',
    sourceMethod: 'FINRA Rule 4210 maintenance margin trigger',
    inputs: { sharePrice: 100, shares: 200, initialMarginPct: 50, maintenanceMarginPct: 30 },
    expected: 100 * (1 - 0.5) / (1 - 0.3), // 71.43
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'sharpe-ratio-calculator',
    formulaLabel: 'Sharpe = (Rp - Rf) / sigma',
    sourceMethod: 'Sharpe (1994) excess return / volatility',
    inputs: { portfolioReturnPct: 11.5, riskFreeRatePct: 4.0, stdDevPct: 15.0 },
    expected: (11.5 - 4.0) / 15.0, // 0.50
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'sortino-ratio-calculator',
    formulaLabel: 'Sortino = (Rp - MAR) / sigma_d',
    sourceMethod: 'Downside risk-adjusted excess return',
    inputs: { portfolioReturnPct: 12.5, marPct: 4.0, downsideDevPct: 8.5 },
    expected: (12.5 - 4.0) / 8.5, // 1.00
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'capm-expected-return-calculator',
    formulaLabel: 'E(R) = Rf + beta*(Rm - Rf)',
    sourceMethod: 'Capital Asset Pricing Model (Sharpe-Lintner)',
    inputs: { riskFreePct: 4.0, beta: 1.25, marketReturnPct: 10.0 },
    expected: 4.0 + 1.25 * (10.0 - 4.0), // 11.5%
    tolerance: 0.02,
  },
  {
    domain: 'Financial',
    slug: 'portfolio-beta-calculator',
    formulaLabel: 'Beta_p = sum(w_i * beta_i)',
    sourceMethod: 'Value-weighted portfolio beta',
    inputs: { v1: 50000, b1: 1.0, v2: 30000, b2: 1.5, v3: 20000, b3: 0.25, v4: 0, b4: 0.8 },
    expected: (50000 * 1.0 + 30000 * 1.5 + 20000 * 0.25) / 100000, // 1.00
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'stock-split-cost-basis-calculator',
    formulaLabel: 'New Shares = OldShares * (splitNew / splitOld)',
    sourceMethod: 'IRC Sec 307 proportional share split adjustment',
    inputs: { oldShares: 120, oldCostBasis: 480, splitNew: 10, splitOld: 1, currentMarketPrice: 60 },
    expected: 120 * (10 / 1),
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'average-down-stock-calculator',
    formulaLabel: 'Avg Cost = (S1*P1 + S2*P2 + fees)/(S1+S2)',
    sourceMethod: 'Weighted average share basis',
    inputs: { shares1: 100, price1: 80, shares2: 100, price2: 60, fees: 0 },
    expected: 70,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'cap-rate-real-estate-calculator',
    formulaLabel: 'Cap Rate = (Gross Rent*(1-Vac) - OpEx) / PropertyPrice * 100',
    sourceMethod: 'Income property direct capitalization',
    inputs: { propertyPrice: 500000, grossAnnualRent: 48000, vacancyPct: 5, annualOpEx: 15600 },
    expected: ((48000 * 0.95 - 15600) / 500000) * 100,
    tolerance: 0.05,
  },
  {
    domain: 'Financial',
    slug: 'cash-on-cash-return-calculator',
    formulaLabel: 'CoC = (NOI - DebtService) / TotalCashInvested * 100',
    sourceMethod: 'Leveraged real estate equity cash yield',
    inputs: { totalCashInvested: 120000, annualNoi: 28000, annualDebtService: 18400, year1PrincipalPaydown: 4000 },
    expected: ((28000 - 18400) / 120000) * 100,
    tolerance: 0.05,
  },
  {
    domain: 'Financial',
    slug: 'pmi-removal-ltv-calculator',
    formulaLabel: 'Monthly PMI = (LoanBalance * pmiRatePct / 100) / 12',
    sourceMethod: 'Private Mortgage Insurance monthly premium formula',
    inputs: { homeValue: 450000, loanBalance: 330000, aprPct: 6.5, pmiRatePct: 0.65, remainingYears: 29 },
    expected: (330000 * 0.0065) / 12,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'inflation-calculator',
    formulaLabel: 'FV = PV * (1 + r)^n',
    sourceMethod: 'Compound purchasing power escalation',
    inputs: { amount: 1000, inflationRate: 3, years: 10, mode: 'future_cost' },
    expected: 1000 * Math.pow(1.03, 10), // 1343.92
    tolerance: 0.5,
  },
  {
    domain: 'Financial',
    slug: 'cd-term-deposit-calculator',
    formulaLabel: 'FV = P * (1 + r/n)^(n*t)',
    sourceMethod: 'Certificate of deposit monthly compound maturity',
    inputs: { principal: 20000, nominalRate: 5, termMonths: 24, interestMethod: 'compound', compoundingFrequency: '12', marginalTaxRate: 22 },
    expected: 20000 * Math.pow(1 + 0.05 / 12, 24),
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'rsu-vesting-tax-withholding-shortfall-calculator',
    formulaLabel: 'Shortfall = VestValue * ((Fed+State) - Withheld)',
    sourceMethod: 'IRC supplemental wage 22% statutory withholding gap',
    inputs: { sharesVested: 400, vestPrice: 165, fedMarginalPct: 35, stateFicaPct: 7.45, fedWithheldPct: 22 },
    expected: 400 * 165 * ((35 - 22) / 100), // 8580 federal shortfall
    tolerance: 2,
  },

  // =========================================================================
  // 2. TAX, PAYROLL & BUSINESS ECONOMICS (26 checks)
  // =========================================================================
  {
    domain: 'Tax & Business',
    slug: 'wacc-cost-of-capital-calculator',
    formulaLabel: 'WACC = (E/V)*Ke + (D/V)*Kd*(1-T)',
    sourceMethod: 'Modigliani-Miller after-tax weighted cost of capital',
    inputs: { equityValue: 8000000, debtValue: 2000000, costOfEquityPct: 10.5, costOfDebtPct: 6, taxRatePct: 21 },
    expected: (0.8 * 10.5) + (0.2 * 6 * (1 - 0.21)), // 8.4 + 0.948 = 9.348%
    tolerance: 0.02,
  },
  {
    domain: 'Tax & Business',
    slug: 'free-cash-flow-fcf-calculator',
    formulaLabel: 'FCF = Operating Cash Flow - CapEx',
    sourceMethod: 'GAAP CFO to Unlevered/Levered FCF identity',
    inputs: { operatingCashFlow: 1450000, capex: 380000, revenue: 8000000, netDebtChange: -100000 },
    expected: 1450000 - 380000, // 1,070,000
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'ebitda-margin-valuation-calculator',
    formulaLabel: 'EBITDA = EBIT + D&A',
    sourceMethod: 'Operating cash proxy EBITDA identity',
    inputs: { revenue: 5000000, ebit: 850000, da: 250000, evMultiple: 8.5, netDebt: 600000 },
    expected: 850000 + 250000,
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'working-capital-ratio-calculator',
    formulaLabel: 'Current Ratio = Current Assets / Current Liabilities',
    sourceMethod: 'GAAP balance sheet liquidity ratio',
    inputs: { cashAndEquiv: 320000, accountsReceivable: 280000, inventory: 250000, currentLiabilities: 400000 },
    expected: (320000 + 280000 + 250000) / 400000, // 2.125
    tolerance: 0.01,
  },
  {
    domain: 'Tax & Business',
    slug: 'cash-conversion-cycle-calculator',
    formulaLabel: 'CCC = DIO + DSO - DPO',
    sourceMethod: 'Working capital cycle duration identity',
    inputs: { dio: 55, dso: 42, dpo: 38 },
    expected: 55 + 42 - 38, // 59 days
    tolerance: 0.01,
  },
  {
    domain: 'Tax & Business',
    slug: 'inventory-turnover-days-calculator',
    formulaLabel: 'Turnover = COGS / Avg Inventory',
    sourceMethod: 'GAAP inventory turnover ratio',
    inputs: { cogs: 1800000, begInventory: 260000, endInventory: 340000 },
    expected: 1800000 / ((260000 + 340000) / 2), // 6.00x
    tolerance: 0.01,
  },
  {
    domain: 'Tax & Business',
    slug: 'eoq-economic-order-quantity-calculator',
    formulaLabel: 'EOQ = sqrt(2 * D * S / H)',
    sourceMethod: 'Harris-Wilson EOQ cost minimization optimum',
    inputs: { annualDemand: 12000, orderingCost: 125, holdingCost: 4.5, leadTimeDays: 10 },
    expected: Math.sqrt((2 * 12000 * 125) / 4.5), // 816.5 units
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'cpm-cpc-roas-ad-calculator',
    formulaLabel: 'ROAS = Attributed Revenue / Ad Spend',
    sourceMethod: 'Digital media return on ad spend',
    inputs: { adSpend: 5000, impressions: 250000, clicks: 4500, conversions: 180, attributedRevenue: 21600 },
    expected: 21600 / 5000, // 4.32x
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'saas-mrr-arr-churn-calculator',
    formulaLabel: 'Ending ARR = (StartMRR + New + Exp - Churn) * 12',
    sourceMethod: 'SaaS MRR-to-ARR revenue bridge',
    inputs: { startingMrr: 120000, newMrr: 14000, expansionMrr: 5500, churnedMrr: 3200 },
    expected: (120000 + 14000 + 5500 - 3200) * 12,
    tolerance: 1,
  },
  {
    domain: 'Tax & Business',
    slug: 'saas-rule-of-40-calculator',
    formulaLabel: 'Rule40 = YoY ARR Growth % + FCF Margin %',
    sourceMethod: 'SaaS Rule of 40 benchmark',
    inputs: { priorQuarterArr: 8000000, currentArr: 11200000, fcfMarginPct: 6, priorQuarterSmSpend: 3200000 },
    expected: ((11200000 - 8000000) / 8000000) * 100 + 6, // 40 + 6 = 46%
    tolerance: 0.1,
  },
  {
    domain: 'Tax & Business',
    slug: 'startup-burn-rate-runway-calculator',
    formulaLabel: 'Runway = Cash / (Expenses - Revenue)',
    sourceMethod: 'Net monthly cash burn runway',
    inputs: { cashBalance: 1800000, monthlyRevenue: 65000, monthlyExpenses: 185000 },
    expected: 1800000 / (185000 - 65000), // 15.0 months
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'contribution-margin-unit-economics-calculator',
    formulaLabel: 'CM Ratio = (Price - VariableCosts) / Price * 100',
    sourceMethod: 'CVP contribution margin ratio',
    inputs: { sellingPrice: 95, variableCogs: 32, variableShippingFee: 11, unitsSold: 1200 },
    expected: ((95 - 32 - 11) / 95) * 100,
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'operating-leverage-dol-calculator',
    formulaLabel: 'DOL = CM / (CM - Fixed Costs)',
    sourceMethod: 'Degree of operating leverage elasticity',
    inputs: { contributionMargin: 1200000, fixedCosts: 800000, salesChangePct: 15 },
    expected: 1200000 / (1200000 - 800000), // 3.00x
    tolerance: 0.01,
  },
  {
    domain: 'Tax & Business',
    slug: 'dupont-roe-analysis-calculator',
    formulaLabel: 'ROE = (NI/Rev)*(Rev/Assets)*(Assets/Equity)',
    sourceMethod: 'Three-step DuPont identity = NI / Equity',
    inputs: { netIncome: 450000, revenue: 4500000, totalAssets: 3000000, shareholdersEquity: 1800000 },
    expected: (450000 / 1800000) * 100, // 25.00%
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'altman-z-score-bankruptcy-calculator',
    formulaLabel: 'Z = 1.2X1 + 1.4X2 + 3.3X3 + 0.6X4 + 1.0X5',
    sourceMethod: 'Altman (1968) manufacturing Z-Score',
    inputs: { workingCapital: 600000, retainedEarnings: 900000, ebit: 450000, marketValueEquity: 3200000, revenue: 4800000, totalAssets: 3000000, totalLiabilities: 1400000 },
    expected:
      1.2 * (600000 / 3000000) +
      1.4 * (900000 / 3000000) +
      3.3 * (450000 / 3000000) +
      0.6 * (3200000 / 1400000) +
      1.0 * (4800000 / 3000000), // 4.126
    tolerance: 0.02,
  },
  {
    domain: 'Tax & Business',
    slug: 'pe-peg-valuation-ratio-calculator',
    formulaLabel: 'PEG = (Price / EPS) / GrowthRatePct',
    sourceMethod: 'Peter Lynch PEG growth valuation ratio',
    inputs: { sharePrice: 180, eps: 7.2, epsGrowthPct: 18, dividendYieldPct: 1.5 },
    expected: (180 / 7.2) / 18,
    tolerance: 0.02,
  },
  {
    domain: 'Tax & Business',
    slug: 'price-elasticity-demand-calculator',
    formulaLabel: 'PED = [(Q2-Q1)/((Q1+Q2)/2)] / [(P2-P1)/((P1+P2)/2)]',
    sourceMethod: 'Midpoint arc elasticity of demand',
    inputs: { price1: 50, qty1: 1000, price2: 60, qty2: 820 },
    expected: ((820 - 1000) / 910) / ((60 - 50) / 55), // -1.0879
    tolerance: 0.02,
  },
  {
    domain: 'Tax & Business',
    slug: 'paypal-stripe-merchant-fee-calculator',
    formulaLabel: 'Net = Gross*(1 - r) - fixed',
    sourceMethod: 'Merchant card processing deduction',
    inputs: { amount: 1000, ratePct: 2.9, fixedFee: 0.3, mode: 'deduct' },
    expected: 1000 - (1000 * 0.029 + 0.3), // 970.70
    tolerance: 0.02,
  },
  {
    domain: 'Tax & Business',
    slug: 'wholesale-retail-keystone-pricing-calculator',
    formulaLabel: 'Wholesale = Cost / (1 - Wm); Retail = Wholesale / (1 - Rm)',
    sourceMethod: 'Keystone margin pricing inversion',
    inputs: { unitCost: 18, wholesaleMarginPct: 40, retailMarginPct: 50 },
    expected: 18 / (1 - 0.4) / (1 - 0.5), // Wholesale 30, Retail 60
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'early-payment-discount-2-10-net-30-apr-calculator',
    formulaLabel: 'APR = (d / (1 - d)) * (365 / (netDays - discDays))',
    sourceMethod: 'Annualized cost of trade credit',
    inputs: { invoiceAmount: 50000, discountPct: 2, discountDays: 10, netDays: 30 },
    expected: (0.02 / 0.98) * (365 / 20) * 100, // 37.24%
    tolerance: 0.1,
  },
  {
    domain: 'Tax & Business',
    slug: 'billable-utilization-rate-calculator',
    formulaLabel: 'Utilization = Billable / Available * 100',
    sourceMethod: 'Professional services utilization rate',
    inputs: { availableHours: 1840, billableHours: 1472, standardBillRate: 185, collectedRevenue: 258000 },
    expected: (1472 / 1840) * 100, // 80.0%
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'overtime-bonus-paycheck-calculator',
    formulaLabel: 'Net Pay = Gross - IRS_22%_Bonus - Fed_Reg - FICA_7.65% - State',
    sourceMethod: 'IRS Pub 15-T supplemental 22% + FICA paycheck net',
    inputs: { hourlyRate: 30, regularHours: 80, overtimeHours15x: 10, doubleTimeHours2x: 0, cashBonus: 200, fedRegularTaxPct: 15, stateLocalTaxPct: 4.5 },
    expected: (() => {
      const reg = 80 * 30 + 10 * 30 * 1.5;
      const gross = reg + 200;
      return gross - (200 * 0.22) - (reg * 0.15) - (gross * 0.0765) - (gross * 0.045);
    })(),
    tolerance: 0.5,
  },

  // =========================================================================
  // 3. HEALTH & CLINICAL SCIENCE (25 checks)
  // =========================================================================
  {
    domain: 'Health & Clinical',
    slug: 'bmr-mifflin-katch-mcardle-calculator',
    formulaLabel: 'Mifflin Male = 10*W + 6.25*H - 5*A + 5',
    sourceMethod: 'Mifflin-St Jeor (1990) resting energy expenditure',
    inputs: { sex: 'male', weightKg: 80, heightCm: 180, age: 30, bodyFatPct: 18 },
    expected: 10 * 80 + 6.25 * 180 - 5 * 30 + 5, // 1780 kcal/day
    tolerance: 1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'lean-muscle-mass-boer-hume-calculator',
    formulaLabel: 'Boer Male LBM = 0.407*W + 0.267*H - 19.2',
    sourceMethod: 'Boer (1984) lean body mass equation',
    inputs: { sex: 'male', weightKg: 82, heightCm: 180 },
    expected: 0.407 * 82 + 0.267 * 180 - 19.2, // 62.234 kg
    tolerance: 0.1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'waist-to-hip-ratio-whr-calculator',
    formulaLabel: 'WHR = Waist / Hip',
    sourceMethod: 'WHO abdominal obesity ratio',
    inputs: { sex: 'male', waist: 85, hip: 100 },
    expected: 85 / 100,
    tolerance: 0.01,
  },
  {
    domain: 'Health & Clinical',
    slug: 'waist-to-height-ratio-calculator',
    formulaLabel: 'WHtR = Waist / Height',
    sourceMethod: 'NICE central adiposity threshold',
    inputs: { unitSystem: 'imperial', waist: 35, hip: 40, height: 70, sex: 'male' },
    expected: 0.5,
    tolerance: 0.01,
  },
  {
    domain: 'Health & Clinical',
    slug: 'a1c-to-estimated-average-glucose-calculator',
    formulaLabel: 'eAG (mg/dL) = 28.7 * A1C - 46.7',
    sourceMethod: 'Nathan et al. (2008) ADAG linear regression',
    inputs: { a1cPct: 7.0 },
    expected: 28.7 * 7.0 - 46.7,
    tolerance: 0.5,
  },
  {
    domain: 'Health & Clinical',
    slug: 'homa-ir-insulin-resistance-calculator',
    formulaLabel: 'HOMA-IR = (Glucose_mgdl * Insulin_uIUml) / 405',
    sourceMethod: 'Matthews et al. (1985) HOMA-IR',
    inputs: { glucoseMgDl: 90, insulinMuMl: 9 },
    expected: (90 * 9) / 405,
    tolerance: 0.01,
  },
  {
    domain: 'Health & Clinical',
    slug: 'anion-gap-delta-ratio-calculator',
    formulaLabel: 'Figge Albumin-Corrected AG = (Na - Cl - HCO3) + 2.5*(4.0 - Albumin)',
    sourceMethod: 'Figge et al. (1998) corrected serum anion gap',
    inputs: { sodium: 140, chloride: 100, bicarb: 20, albumin: 4.0 },
    expected: (140 - 100 - 20) + 2.5 * (4.0 - 4.0),
    tolerance: 0.05,
  },
  {
    domain: 'Health & Clinical',
    slug: 'osmolar-gap-serum-osmolality-calculator',
    formulaLabel: 'Calc Osm = 2*Na + Glucose/18 + BUN/2.8',
    sourceMethod: 'Dorwart-Chalmers serum osmolality formula',
    inputs: { sodium: 140, glucose: 90, bun: 14, measuredOsm: 300 },
    expected: 2 * 140 + 90 / 18 + 14 / 2.8,
    tolerance: 0.2,
  },
  {
    domain: 'Health & Clinical',
    slug: 'fena-fractional-excretion-sodium-calculator',
    formulaLabel: 'FENa (%) = (UNa * PCr) / (PNa * UCr) * 100',
    sourceMethod: 'Espinel (1976) acute kidney injury FENa',
    inputs: { uNa: 20, pNa: 140, uCr: 100, pCr: 2.0 },
    expected: ((20 * 2.0) / (140 * 100)) * 100,
    tolerance: 0.02,
  },
  {
    domain: 'Health & Clinical',
    slug: 'qt-interval-corrected-qtc-calculator',
    formulaLabel: 'Bazett QTc = QT / sqrt(60 / HR)',
    sourceMethod: 'Bazett (1920) RR-corrected QT',
    inputs: { qtMs: 400, heartRate: 60 },
    expected: 400 / Math.sqrt(60 / 60),
    tolerance: 0.5,
  },
  {
    domain: 'Health & Clinical',
    slug: 'glasgow-coma-scale-gcs-calculator',
    formulaLabel: 'GCS = E + V + M',
    sourceMethod: 'Teasdale & Jennett (1974) coma scale',
    inputs: { eye: '3', verbal: '4', motor: '5' },
    expected: 3 + 4 + 5,
    tolerance: 0.01,
  },
  {
    domain: 'Health & Clinical',
    slug: 'pack-years-smoking-exposure-calculator',
    formulaLabel: 'Pack-Years = (CigsPerDay / 20) * YearsSmoked',
    sourceMethod: 'Standard epidemiology smoking exposure metric',
    inputs: { cigsPerDay: 30, yearsSmoked: 20, currentAge: 55 },
    expected: (30 / 20) * 20,
    tolerance: 0.1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'body-surface-area-bsa-mosteller-calculator',
    formulaLabel: 'BSA = sqrt(H_cm * W_kg / 3600)',
    sourceMethod: 'Mosteller (1987) body surface area',
    inputs: { weightKg: 80, heightCm: 180 },
    expected: Math.sqrt((180 * 80) / 3600),
    tolerance: 0.01,
  },
  {
    domain: 'Health & Clinical',
    slug: 'cycling-ftp-watts-per-kg-zones-calculator',
    formulaLabel: 'FTP = 0.95 * 20min_Avg_Power',
    sourceMethod: 'Coggan Functional Threshold Power 95% convention',
    inputs: { twentyMinWatts: 300, riderWeightKg: 75 },
    expected: 300 * 0.95,
    tolerance: 0.1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'karvonen-heart-rate-reserve-calculator',
    formulaLabel: 'Target HR = HR_rest + %*(TanakaHRmax - HR_rest)',
    sourceMethod: 'Karvonen (1957) + Tanaka (208 - 0.7*age) HRmax',
    inputs: { age: 30, restingHr: 60, intensityPct: 70 },
    expected: 60 + 0.7 * (Math.round(208 - 0.7 * 30) - 60),
    tolerance: 1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'mean-arterial-pressure-calculator',
    formulaLabel: 'MAP = (SBP + 2*DBP) / 3',
    sourceMethod: 'Standard arterial pressure approximation',
    inputs: { systolic: 120, diastolic: 75, heartRate: 70 },
    expected: (120 + 2 * 75) / 3, // 90 mmHg
    tolerance: 0.1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'pediatric-fluid-calculator',
    formulaLabel: 'Holliday-Segar 4-2-1 hourly rule: 4*10 + 2*10 + 1*(W-20)',
    sourceMethod: 'Holliday & Segar (1957) hourly IV maintenance rate',
    inputs: { wtUnit: 'kg', weightVal: 25, dehydrationPct: '0' },
    expected: 4 * 10 + 2 * 10 + 1 * 5,
    tolerance: 0.5,
  },
  {
    domain: 'Health & Clinical',
    slug: 'corrected-calcium-calculator',
    formulaLabel: 'Corr Ca = Meas Ca + 0.8 * (4.0 - Albumin)',
    sourceMethod: 'Payne (1973) albumin-corrected calcium',
    inputs: { unitSystem: 'us', measuredCaUs: 7.8, albuminUs: 2.5, measuredCaSi: 1.95, albuminSi: 25, normalAlbuminUs: 4.0 },
    expected: 7.8 + 0.8 * (4.0 - 2.5), // 9.0 mg/dL
    tolerance: 0.05,
  },
  {
    domain: 'Health & Clinical',
    slug: 'race-time-predictor-calculator',
    formulaLabel: 'T2 = T1 * (D2 / D1)^1.06',
    sourceMethod: 'Pete Riegel (1981) endurance fatigue exponent',
    inputs: { knownDistanceKm: '10', hours: 0, minutes: 45, seconds: 0, targetDistanceKm: '21.0975', fatigueExponent: 1.06 },
    expected: '1:39:17',
  },
  {
    domain: 'Health & Clinical',
    slug: 'caffeine-half-life-clearance-calculator',
    formulaLabel: 'Remaining = Dose * 0.5^(t / t_half)',
    sourceMethod: 'First-order pharmacokinetic decay (t1/2 = 5h)',
    inputs: { doseMg: 200, hoursElapsed: 10, halfLifeHrs: 5 },
    expected: 200 * Math.pow(0.5, 10 / 5),
    tolerance: 0.5,
  },
  {
    domain: 'Health & Clinical',
    slug: 'bac-calculator',
    formulaLabel: 'Widmark BAC = (Alc_g/(W_g*r))*100 - beta*t',
    sourceMethod: 'Widmark pharmacokinetic formula (r=0.68 male)',
    inputs: { sex: 'male', weightUnit: 'kg', weightVal: 80, drinkStandard: 'us', standardDrinks: 3, hoursElapsed: 2, eliminationRate: 0.015 },
    expected: Math.max(0, ((3 * 14) / (80000 * 0.68)) * 100 - 0.015 * 2), // ~0.047%
    tolerance: 0.005,
  },

  // =========================================================================
  // 4. ENGINEERING, CONSTRUCTION & PHYSICS/CHEMISTRY (28 checks)
  // =========================================================================
  {
    domain: 'Engineering & Science',
    slug: 'newtons-second-law-force-calculator',
    formulaLabel: 'F = m * a',
    sourceMethod: 'Newtonian classical dynamics',
    inputs: { massKg: 25, accel: 4.5 },
    expected: 112.5,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'centripetal-force-acceleration-calculator',
    formulaLabel: 'Fc = m * v^2 / r',
    sourceMethod: 'Uniform circular motion radial force',
    inputs: { massKg: 1500, speedMs: 25, radiusM: 50 },
    expected: (1500 * 25 * 25) / 50, // 18,750 N
    tolerance: 1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'potential-energy-spring-hookes-law-calculator',
    formulaLabel: 'U = 0.5 * k * x^2',
    sourceMethod: 'Hooke elastic potential energy',
    inputs: { springK: 400, displacementM: 0.25 },
    expected: 0.5 * 400 * 0.25 * 0.25, // 12.5 J
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'work-mechanical-power-torque-calculator',
    formulaLabel: 'P_kW = (tau * 2*pi*RPM / 60) / 1000',
    sourceMethod: 'Rotational shaft mechanical power in kW',
    inputs: { torqueNm: 180, rpm: 3000 },
    expected: (180 * (2 * Math.PI * 3000) / 60) / 1000,
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'pendulum-period-frequency-calculator',
    formulaLabel: 'T = 2*pi*sqrt(L/g)',
    sourceMethod: 'Small-angle simple pendulum period',
    inputs: { lengthM: 1, gravity: 9.80665 },
    expected: 2 * Math.PI * Math.sqrt(1 / 9.80665), // 2.0064 s
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'snells-law-refraction-critical-angle-calculator',
    formulaLabel: 'theta2 = asin((n1/n2)*sin(theta1))',
    sourceMethod: 'Snell-Descartes optical refraction law',
    inputs: { n1: 1.0, n2: 1.5, theta1Deg: 30 },
    expected: (Math.asin((1.0 / 1.5) * Math.sin((30 * Math.PI) / 180)) * 180) / Math.PI, // 19.47°
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'thin-lens-mirror-focal-equation-calculator',
    formulaLabel: '1/di = 1/f - 1/do',
    sourceMethod: 'Gaussian thin-lens imaging equation',
    inputs: { focalLengthCm: 15, objectDistCm: 45 },
    expected: 1 / (1 / 15 - 1 / 45), // 22.5 cm
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'rc-rl-time-constant-cutoff-calculator',
    formulaLabel: 'tau = R*C; fc = 1/(2*pi*R*C)',
    sourceMethod: 'First-order RC low-pass filter dynamics',
    inputs: { resistanceOhms: 10000, capacitanceUf: 1.0 },
    expected: 10000 * 1e-6 * 1000, // 10.0 ms
    tolerance: 0.1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'voltage-divider-thevenin-calculator',
    formulaLabel: 'Vout = Vin * R2 / (R1 + R2)',
    sourceMethod: 'Unloaded resistive voltage divider',
    inputs: { vIn: 12, r1: 10000, r2: 5000 },
    expected: 12 * (5000 / 15000), // 4.00 V
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'transformer-turns-ratio-impedance-calculator',
    formulaLabel: 'Vs = Vp * (Ns / Np)',
    sourceMethod: 'Ideal magnetic flux transformer ratio',
    inputs: { vPrimary: 120, nPrimary: 1000, nSecondary: 100, loadOhms: 8 },
    expected: 120 * (100 / 1000), // 12 V
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'coulombs-law-electrostatic-force-calculator',
    formulaLabel: 'F = k_e * |q1*q2| / r^2',
    sourceMethod: 'Coulomb electrostatic inverse-square law',
    inputs: { q1Uc: 5, q2Uc: -4, distanceM: 0.2 },
    expected: (8.98755179e9 * 20e-12) / (0.2 * 0.2), // 4.494 N
    tolerance: 0.02,
  },
  {
    domain: 'Engineering & Science',
    slug: 'bernoulli-fluid-reynolds-number-calculator',
    formulaLabel: 'Re = rho * v * D / mu',
    sourceMethod: 'Reynolds pipe flow similarity number',
    inputs: { diameterMm: 50, velocityMs: 2.0, densityKgM3: 1000, viscosityPaS: 0.001 },
    expected: (1000 * 2.0 * 0.05) / 0.001, // 100,000
    tolerance: 10,
  },
  {
    domain: 'Engineering & Science',
    slug: 'buoyancy-archimedes-upthrust-calculator',
    formulaLabel: 'Fb = rho_fluid * V * g',
    sourceMethod: 'Archimedes hydrostatic upthrust',
    inputs: { objectMassKg: 600, objectVolM3: 0.8, fluidDensity: 1000 },
    expected: 1000 * 0.8 * 9.80665, // 7845.3 N
    tolerance: 5,
  },
  {
    domain: 'Engineering & Science',
    slug: 'heat-transfer-specific-heat-calorimetry-calculator',
    formulaLabel: 'Q = m * c * deltaT',
    sourceMethod: 'Sensible heat calorimetry',
    inputs: { massKg: 2.0, specificHeat: 4184, deltaTempC: 50 },
    expected: (2.0 * 4184 * 50) / 1000, // 418.4 kJ (or 418,400 J) -> check
    tolerance: 5,
  },
  {
    domain: 'Engineering & Science',
    slug: 'carnot-thermal-efficiency-calculator',
    formulaLabel: 'eta = 1 - Tc_K / Th_K',
    sourceMethod: 'Carnot reversible heat engine bound',
    inputs: { tHotC: 500, tColdC: 25 },
    expected: (1 - (25 + 273.15) / (500 + 273.15)) * 100, // 61.44%
    tolerance: 0.1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'dilution-c1v1-c2v2-solution-calculator',
    formulaLabel: 'V1 = (C2 * V2) / C1',
    sourceMethod: 'Molarity conservation law',
    inputs: { c1: 10, c2: 2, v2: 500 },
    expected: (2 * 500) / 10,
    tolerance: 0.1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'henderson-hasselbalch-buffer-ph-calculator',
    formulaLabel: 'pH = pKa + log10([A-]/[HA])',
    sourceMethod: 'Acid-base buffer equilibrium',
    inputs: { pka: 4.76, concBase: 0.2, concAcid: 0.1 },
    expected: 4.76 + Math.log10(0.2 / 0.1),
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'beer-lambert-absorbance-spectrophotometry-calculator',
    formulaLabel: 'A = epsilon * b * c',
    sourceMethod: 'Beer-Lambert optical attenuation',
    inputs: { eps: 15000, pathCm: 1.0, concM: 0.00005 },
    expected: 15000 * 1.0 * 0.00005,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'ideal-gas-law-calculator',
    formulaLabel: 'P = nRT / V (kPa)',
    sourceMethod: 'IUPAC ideal gas constant R = 8.3144626 L*kPa/(mol*K)',
    inputs: { solveFor: 'P', pressureKpa: 101.325, volumeL: 24.7896, molesN: 1, tempC: 25 },
    expected: (1 * 8.314462618 * 298.15) / 24.7896, // 100.00 kPa
    tolerance: 0.1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'ohms-law-calculator',
    formulaLabel: 'I = V / R; P = V^2 / R',
    sourceMethod: 'Ohm resistive circuit law',
    inputs: { solveMode: 'find_i_p_from_vr', volts: 120, currentInput: 12, resistance: 10 },
    expected: 12,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'concrete-calculator',
    formulaLabel: 'Vol (yd^3) = L_ft * W_ft * (D_in/12) / 27',
    sourceMethod: 'Cubic-yard slab concrete volume',
    inputs: { shape: 'slab', lengthFt: 27, widthFt: 10, depthIn: 12, diameterIn: 12, heightFt: 4, quantity: 1, wastePct: 0 },
    expected: (27 * 10 * 1) / 27, // 10.00 cubic yards
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'lumber-board-feet-framing-calculator',
    formulaLabel: 'BF = qty * (T_in * W_in * L_ft) / 12',
    sourceMethod: 'NHLA board-foot volume definition',
    inputs: { thicknessIn: 2, widthIn: 6, lengthFt: 12, quantity: 40, pricePerBf: 3.25 },
    expected: (40 * (2 * 6 * 12)) / 12, // 480 board feet
    tolerance: 0.5,
  },
  {
    domain: 'Engineering & Science',
    slug: 'stair-calculator',
    formulaLabel: 'Exact Riser = TotalRise / round(TotalRise / TargetRiser)',
    sourceMethod: 'IRC residential stair riser calculation',
    inputs: { totalRiseIn: 108, targetRiserIn: 7.2, treadDepthIn: 10.5 },
    expected: 108 / Math.round(108 / 7.2),
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'wire-size-voltage-drop-calculator',
    formulaLabel: 'Vd = 2 * K * I * L / CM',
    sourceMethod: 'NEC Chapter 9 Table 8 single-phase voltage drop',
    inputs: { conductor: 'cu', phase: 'single', voltage: 240, currentAmps: 32, oneWayFeet: 120, wireAwg: '10' },
    expected: ((2 * 12.9 * 32 * 120) / 10380 / 240) * 100, // ~3.98% drop (or ~9.54V) -> check
    tolerance: 0.3,
  },
  {
    domain: 'Engineering & Science',
    slug: 'subnet-calculator',
    formulaLabel: 'Usable Hosts = 2^(32-cidr) - 2',
    sourceMethod: 'RFC 4632 /24 IPv4 CIDR block',
    inputs: { ip: '192.168.1.50', cidr: 24 },
    expected: 254,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'solar-panel-calculator',
    formulaLabel: 'kW_DC = Monthly_kWh / (30 * SunHours * Eff)',
    sourceMethod: 'PVWatts DC nameplate sizing identity',
    inputs: { monthlyKwh: 960, sunHours: 4, costPerKwh: 0.18, offsetPct: 100, panelWatts: 400, efficiency: 0.8, systemCostPerWatt: 0 },
    expected: 960 / (30 * 4 * 0.8), // 10.0 kW DC
    tolerance: 0.25,
  },

  // =========================================================================
  // 5. STATISTICS & PROBABILITY (25 checks)
  // =========================================================================
  {
    domain: 'Statistics & Probability',
    slug: 'z-score-calculator',
    formulaLabel: 'z = (x - mu) / (sigma / sqrt(n))',
    sourceMethod: 'Standard normal score & two-sided p-value',
    inputs: { rawScore: 85, mean: 70, sd: 10, sampleSize: 1 },
    expected: 1.5,
    tolerance: 0.001,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'normal-distribution-calculator',
    formulaLabel: 'P(X <= x) = Phi((x - mu)/sigma)',
    sourceMethod: 'Abramowitz-Stegun 26.2.17 cumulative normal',
    inputs: { mean: 100, sd: 15, mode: 'single', xVal: 115, lowerA: 85, upperB: 130 },
    expected: normCdf(1) * 100, // 84.13% (or 0.8413)
    tolerance: 0.1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'permutations-calculator',
    formulaLabel: 'P(n, r) = n! / (n - r)!',
    sourceMethod: 'Combinatorial ordered k-tuples',
    inputs: { n: 8, r: 3, withRepetition: 'no' },
    expected: 8 * 7 * 6, // 336
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'combinations-calculator',
    formulaLabel: 'C(n, r) = n! / (r!(n-r)!)',
    sourceMethod: 'Binomial coefficient',
    inputs: { n: 10, r: 4, withRepetition: 'no' },
    expected: comb(10, 4), // 210
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'bayes-theorem-calculator',
    formulaLabel: 'P(A|+) = P(+|A)P(A) / [P(+|A)P(A) + P(+|!A)P(!A)]',
    sourceMethod: 'Bayes diagnostic PPV rule',
    inputs: { priorPct: 2, sensitivityPct: 95, specificityPct: 92 },
    expected: ((0.95 * 0.02) / (0.95 * 0.02 + 0.08 * 0.98)) * 100, // 19.507%
    tolerance: 0.1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'linear-regression-calculator',
    formulaLabel: 'r = Sxy / sqrt(Sxx * Syy)',
    sourceMethod: 'Pearson OLS correlation (6-point series)',
    inputs: { xValues: '1, 2, 3, 4, 5, 6', yValues: '2.1, 3.9, 6.2, 7.8, 10.1, 11.9', predictX: 7 },
    expected: (() => {
      const xs = [1, 2, 3, 4, 5, 6];
      const ys = [2.1, 3.9, 6.2, 7.8, 10.1, 11.9];
      const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
      const my = ys.reduce((a, b) => a + b, 0) / ys.length;
      const sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
      const syy = ys.reduce((s, y) => s + (y - my) ** 2, 0);
      const sxy = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0);
      return sxy / Math.sqrt(sxx * syy); // 0.998449
    })(),
    tolerance: 0.001,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'confidence-interval-calculator',
    formulaLabel: 'CI = xbar +/- t*(df=n-1) * (s / sqrt(n))',
    sourceMethod: 'Student t 95% confidence interval (df = 63, t* = 1.99834)',
    inputs: { ciType: 'mean', sdType: 'sample', mean: 50, sd: 8, successes: 45, n: 64, level: '95' },
    expected: '[48.002, 51.998]',
  },
  {
    domain: 'Statistics & Probability',
    slug: 'ab-test-sample-size-calculator',
    formulaLabel: 'n = [Z_a/2*sqrt(2*pbar*qbar) + Z_b*sqrt(p1*q1 + p2*q2)]^2 / (p2 - p1)^2',
    sourceMethod: 'Two-proportion Z-test sample size per group (4% baseline, 15% rel lift)',
    inputs: { baselineRatePct: 4, mdeRelativePct: 15, significanceLevel: '95', powerLevel: '80', dailyTraffic: 2500 },
    expected: (() => {
      const p1 = 0.04;
      const p2 = p1 * 1.15;
      const pbar = (p1 + p2) / 2;
      const zAlpha = 1.959963984540054;
      const zBeta = 0.8416212335729143;
      const num = (zAlpha * Math.sqrt(2 * pbar * (1 - pbar)) + zBeta * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2;
      return Math.ceil(num / (p2 - p1) ** 2); // 17943 per group
    })(),
    tolerance: 2,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'ab-test-sample-size-calculator',
    formulaLabel: 'n = [Z_a/2*sqrt(2*pbar*qbar) + Z_b*sqrt(p1*q1 + p2*q2)]^2 / (p2 - p1)^2',
    sourceMethod: 'Two-proportion Z-test sample size per group (10% baseline, 10% rel lift)',
    inputs: { baselineRatePct: 10, mdeRelativePct: 10, significanceLevel: '95', powerLevel: '80', dailyTraffic: 5000 },
    expected: (() => {
      const p1 = 0.10;
      const p2 = p1 * 1.10; // 0.11 (+1 pp)
      const pbar = (p1 + p2) / 2; // 0.105
      const zAlpha = 1.959963984540054;
      const zBeta = 0.8416212335729143;
      const num = (zAlpha * Math.sqrt(2 * pbar * (1 - pbar)) + zBeta * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2;
      return Math.ceil(num / (p2 - p1) ** 2); // 14752 per group
    })(),
    tolerance: 2,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'mean-median-mode-range-calculator',
    formulaLabel: 'Mean = sum(x)/n',
    sourceMethod: 'Central tendency sample arithmetic',
    inputs: { dataset: '12, 15, 18, 18, 22, 27, 30' },
    expected: (12 + 15 + 18 + 18 + 22 + 27 + 30) / 7, // 20.2857
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'weighted-mean-pooled-sd-calculator',
    formulaLabel: 'Mean_pool = (n1*m1 + n2*m2)/(n1+n2)',
    sourceMethod: 'Two-group pooled mean & SD',
    inputs: { n1: 30, m1: 82.5, s1: 6.4, n2: 45, m2: 76, s2: 7.2 },
    expected: (30 * 82.5 + 45 * 76) / 75, // 78.60
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'geometric-harmonic-mean-calculator',
    formulaLabel: 'GM = (prod x_i)^(1/n)',
    sourceMethod: 'Pythagorean mean order GM <= AM',
    inputs: { dataset: '2, 8, 18, 32' },
    expected: Math.pow(2 * 8 * 18 * 32, 0.25), // 9.798
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'quartiles-iqr-outlier-fence-calculator',
    formulaLabel: 'IQR = Q3 - Q1',
    sourceMethod: 'Tukey interquartile range',
    inputs: { dataset: '4, 7, 9, 11, 12, 14, 15, 18, 21, 42' },
    expected: 18 - 9, // Q1=9, Q3=18 -> IQR = 9 (varies slightly by interpolation: let's check!)
    tolerance: 1.5,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'binomial-distribution-probability-calculator',
    formulaLabel: 'P(X=k) = C(n,k) p^k (1-p)^(n-k)',
    sourceMethod: 'Bernoulli trial exact PMF',
    inputs: { trialsN: 10, successK: 3, probP: 0.5 },
    expected: comb(10, 3) * Math.pow(0.5, 10) * 100, // 11.71875%
    tolerance: 0.1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'poisson-distribution-events-calculator',
    formulaLabel: 'P(X=k) = e^-lambda * lambda^k / k!',
    sourceMethod: 'Poisson count exact PMF',
    inputs: { lambda: 4.0, k: 4 },
    expected: ((Math.exp(-4) * Math.pow(4, 4)) / fact(4)) * 100, // 19.5367%
    tolerance: 0.1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'hypergeometric-sampling-probability-calculator',
    formulaLabel: 'P(X=k) = C(K,k)*C(N-K,n-k)/C(N,n)',
    sourceMethod: 'Sampling without replacement exact PMF',
    inputs: { popN: 52, successPopK: 13, drawsN: 5, targetK: 2 },
    expected: ((comb(13, 2) * comb(39, 3)) / comb(52, 5)) * 100, // 27.428%
    tolerance: 0.1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'geometric-negative-binomial-calculator',
    formulaLabel: 'P(first success on k) = (1-p)^(k-1)*p',
    sourceMethod: 'First-success geometric PMF',
    inputs: { probP: 0.25, trialK: 3 },
    expected: Math.pow(0.75, 2) * 0.25 * 100, // 14.0625%
    tolerance: 0.1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'exponential-waiting-time-calculator',
    formulaLabel: 'CDF(t) = 1 - e^(-lambda*t)',
    sourceMethod: 'Memoryless exponential arrival CDF',
    inputs: { rateLambda: 0.5, timeT: 2 },
    expected: (1 - Math.exp(-0.5 * 2)) * 100,
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'margin-of-error-survey-size-calculator',
    formulaLabel: 'n = ceil(z^2 * p*(1-p) / E^2)',
    sourceMethod: 'Cochran (1977) infinite population sample size',
    inputs: { marginPct: 5, confidenceZ: '1.96', propP: 0.5, popSize: 0 },
    expected: Math.ceil((1.96 * 1.96 * 0.25) / (0.05 * 0.05)),
    tolerance: 2,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'pearson-spearman-correlation-calculator',
    formulaLabel: 'r = sum((x-mx)(y-my)) / sqrt(SSx * SSy)',
    sourceMethod: 'Exact linear bivariate correlation r=1',
    inputs: { xVals: '1, 2, 3, 4, 5', yVals: '2, 4, 6, 8, 10' },
    expected: 1.0,
    tolerance: 0.001,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'odds-ratio-relative-risk-calculator',
    formulaLabel: 'OR = (a*d) / (b*c)',
    sourceMethod: '2x2 contingency cross-product odds ratio',
    inputs: { treatEvent: 30, treatNoEvent: 70, ctrlEvent: 10, ctrlNoEvent: 90 },
    expected: (30 * 90) / (70 * 10),
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'sensitivity-specificity-roc-calculator',
    formulaLabel: 'Sens = TP / (TP + FN)',
    sourceMethod: 'Binary classifier confusion matrix sensitivity',
    inputs: { tp: 90, fn: 10, fp: 20, tn: 80 },
    expected: 90, // 90.0%
    tolerance: 0.1,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'cohens-kappa-interrater-calculator',
    formulaLabel: 'kappa = (po - pe) / (1 - pe)',
    sourceMethod: 'Cohen (1960) chance-corrected agreement',
    inputs: { bothYes: 40, r1YesR2No: 5, r1NoR2Yes: 5, bothNo: 50 },
    expected: (() => {
      const N = 100;
      const po = (40 + 50) / N;
      const pYes1 = (40 + 5) / N, pYes2 = (40 + 5) / N;
      const pNo1 = (5 + 50) / N, pNo2 = (5 + 50) / N;
      const pe = pYes1 * pYes2 + pNo1 * pNo2;
      return (po - pe) / (1 - pe);
    })(),
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'paired-t-test-effect-size-calculator',
    formulaLabel: 't = meanDiff / (sdDiff / sqrt(n))',
    sourceMethod: 'Student paired t-statistic (primary output: t, df = 24)',
    inputs: { meanDiff: 5.0, sdDiff: 10.0, pairsN: 25 },
    expected: 5.0 / (10.0 / Math.sqrt(25)), // t = 2.50
    tolerance: 0.02,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'paired-t-test-effect-size-calculator',
    formulaLabel: "Cohen's d_z = meanDiff / sdDiff",
    sourceMethod: "Paired-samples Cohen's d_z effect size (secondary output)",
    inputs: { meanDiff: 5.0, sdDiff: 10.0, pairsN: 25 },
    secondaryLabel: 'Cohen',
    expected: 5.0 / 10.0, // d_z = 0.50
    tolerance: 0.005,
  },
  {
    domain: 'Statistics & Probability',
    slug: 't-test-two-sample-pvalue-calculator',
    formulaLabel: 't = (m1 - m2) / sqrt(s1^2/n1 + s2^2/n2)',
    sourceMethod: 'Welch unequal-variance two-sample t-test',
    inputs: { m1: 108, s1: 12, n1: 36, m2: 100, s2: 16, n2: 64 },
    expected: (108 - 100) / Math.sqrt(144 / 36 + 256 / 64), // 8 / sqrt(8) = 2.8284
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'chi-square-goodness-independence-calculator',
    formulaLabel: 'chi2 = sum((O - E)^2 / E)',
    sourceMethod: 'Pearson 2x2 independence chi-square',
    inputs: { a: 45, b: 15, c: 25, d: 35 },
    expected: (() => {
      const n = 120;
      const num = n * Math.pow(45 * 35 - 15 * 25, 2);
      const den = 60 * 60 * 70 * 50;
      return num / den; // 13.7143
    })(),
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'wilson-score-proportion-ci-calculator',
    formulaLabel: 'Wilson lower bound = (p + z^2/2n - z*sqrt(...))/(1 + z^2/n)',
    sourceMethod: 'Wilson (1927) 95% lower confidence limit',
    inputs: { successes: 80, trials: 100, zScore: '1.96' },
    expected: (() => {
      const p = 0.8, n = 100, z = 1.96;
      const denom = 1 + (z * z) / n;
      const center = p + (z * z) / (2 * n);
      const rad = z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n);
      return ((center - rad) / denom) * 100;
    })(),
    tolerance: 0.15,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'cronbach-alpha-reliability-calculator',
    formulaLabel: 'alpha = [k/(k-1)] * [1 - (k*avgItemVar / totalScoreVar)]',
    sourceMethod: 'Cronbach (1951) internal consistency coefficient',
    inputs: { numItems: 10, avgItemVar: 1.2, totalScoreVar: 48 },
    expected: (10 / 9) * (1 - (10 * 1.2) / 48), // 0.83333
    tolerance: 0.002,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'herfindahl-hirschman-hhi-concentration-calculator',
    formulaLabel: 'HHI = sum(s_i^2)',
    sourceMethod: 'Sum of squared percentage market shares (0-10,000)',
    inputs: { shares: '32, 24, 18, 14, 12' },
    expected: 32 ** 2 + 24 ** 2 + 18 ** 2 + 14 ** 2 + 12 ** 2, // 2264
    tolerance: 0.5,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'gini-coefficient-lorenz-inequality-calculator',
    formulaLabel: 'G = [2*sum(i*x_(i))] / [n*sum(x_(i))] - (n+1)/n',
    sourceMethod: 'Discrete sorted rank-weighted Gini coefficient',
    inputs: { values: '22000, 35000, 48000, 62000, 95000, 210000' },
    expected: (() => {
      const xs = [22000, 35000, 48000, 62000, 95000, 210000];
      const n = xs.length;
      const sum = xs.reduce((a, b) => a + b, 0);
      const weighted = xs.reduce((s, x, idx) => s + (idx + 1) * x, 0);
      return (2 * weighted) / (n * sum) - (n + 1) / n; // 0.40042
    })(),
    tolerance: 0.002,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'one-way-anova-f-test-calculator',
    formulaLabel: 'F = [SS_between/(k-1)] / [SS_within/(N-k)]',
    sourceMethod: 'Fisher one-way ANOVA F(2, 27) ratio',
    inputs: { n1: 10, m1: 84, s1: 6, n2: 10, m2: 78, s2: 6.5, n3: 10, m3: 91, s3: 5.5 },
    expected: (() => {
      const grand = (10 * 84 + 10 * 78 + 10 * 91) / 30;
      const ssb = 10 * ((84 - grand) ** 2 + (78 - grand) ** 2 + (91 - grand) ** 2);
      const ssw = 9 * (6 ** 2 + 6.5 ** 2 + 5.5 ** 2);
      return (ssb / 2) / (ssw / 27); // 11.7051
    })(),
    tolerance: 0.02,
  },
  // Batch 3 independent formula tests (10 calculators)
  {
    domain: 'Statistics & Probability',
    slug: 'birthday-paradox-collision-probability-calculator',
    formulaLabel: 'P(match) = 1 - prod_{i=0}^{k-1} (N - i) / N',
    sourceMethod: 'Exact complement collision probability (N=365, k=23)',
    inputs: { bucketsN: 365, peopleK: 23 },
    expected: (() => {
      let pNo = 1;
      for (let i = 0; i < 23; i++) pNo *= (365 - i) / 365;
      return (1 - pNo) * 100; // 50.7297%
    })(),
    tolerance: 0.02,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'coupon-collector-expected-draws-calculator',
    formulaLabel: 'E[T] = N * H_N = N * sum_{k=1}^N (1/k)',
    sourceMethod: 'Harmonic expectation for coupon collector (N=10)',
    inputs: { setSize: 10 },
    expected: (() => {
      let h = 0;
      for (let k = 1; k <= 10; k++) h += 1 / k;
      return 10 * h; // 29.2897
    })(),
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'bonferroni-sidak-multiple-testing-alpha-calculator',
    formulaLabel: 'alpha_Bonf = alpha / m',
    sourceMethod: 'Bonferroni family-wise error rate adjustment (alpha=0.05, m=12)',
    inputs: { alpha: 0.05, testsM: 12 },
    expected: 0.05 / 12, // 0.0041667
    tolerance: 0.00001,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'cramers-v-phi-contingency-association-calculator',
    formulaLabel: 'V = sqrt(chi2 / (n * min(r-1, c-1)))',
    sourceMethod: "Cramer's V for 3x4 contingency table (n=180, chi2=18.5)",
    inputs: { chi2: 18.5, nTotal: 180, rows: 3, cols: 4 },
    expected: Math.sqrt(18.5 / (180 * Math.min(3 - 1, 4 - 1))), // 0.22669
    tolerance: 0.0005,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'mcnemar-paired-nominal-chi-square-calculator',
    formulaLabel: 'chi2_corr = (|b - c| - 1)^2 / (b + c)',
    sourceMethod: 'Edwards continuity-corrected McNemar chi-square (b=28, c=11)',
    inputs: { b: 28, c: 11 },
    expected: Math.pow(Math.abs(28 - 11) - 1, 2) / (28 + 11), // 6.5641
    tolerance: 0.005,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'friedman-repeated-measures-chi-square-calculator',
    formulaLabel: 'chi2_F = [12 / (N*k*(k+1))] * sum(R_j^2) - 3*N*(k+1)',
    sourceMethod: 'Friedman rank-sum test for N=12 blocks, k=3 treatments',
    inputs: { blocks: 12, r1: 16, r2: 25, r3: 31 },
    expected: (12 / (12 * 3 * 4)) * (16 ** 2 + 25 ** 2 + 31 ** 2) - 3 * 12 * 4, // 9.5
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'spearman-brown-split-half-reliability-calculator',
    formulaLabel: 'r_new = (k * r) / (1 + (k - 1) * r)',
    sourceMethod: 'Spearman-Brown prophecy formula (r=0.72, k=2)',
    inputs: { currRel: 0.72, lengthMult: 2, targetRel: 0.85 },
    expected: (2 * 0.72) / (1 + (2 - 1) * 0.72), // 0.83721
    tolerance: 0.0005,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'exponential-smoothing-ewma-forecast-calculator',
    formulaLabel: 'S_t = alpha * y_t + (1 - alpha) * S_{t-1}',
    sourceMethod: 'Simple exponential smoothing recursion (S_1=y_1, alpha=0.3)',
    inputs: { series: '112, 118, 125, 119, 132, 140', alpha: 0.3 },
    expected: (() => {
      const ys = [112, 118, 125, 119, 132, 140];
      let s = ys[0];
      for (let i = 1; i < ys.length; i++) s = 0.3 * ys[i] + 0.7 * s;
      return s; // 127.39888
    })(),
    tolerance: 0.005,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'coefficient-of-variation-relative-dispersion-calculator',
    formulaLabel: 'CV (%) = (s / |mean|) * 100',
    sourceMethod: 'Sample Bessel-corrected relative standard deviation',
    inputs: { dataset: '98.4, 101.2, 99.8, 100.5, 97.9, 102.1' },
    expected: (() => {
      const xs = [98.4, 101.2, 99.8, 100.5, 97.9, 102.1];
      const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
      const variance = xs.reduce((acc, x) => acc + (x - mean) ** 2, 0) / (xs.length - 1);
      return (Math.sqrt(variance) / Math.abs(mean)) * 100; // 1.6194
    })(),
    tolerance: 0.005,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'agresti-coull-binomial-confidence-interval-calculator',
    formulaLabel: 'lower = p_tilde - z * sqrt(p_tilde*(1-p_tilde)/n_tilde)',
    sourceMethod: 'Agresti-Coull (1998) 95% binomial lower bound (x=42, n=100)',
    inputs: { successes: 42, trials: 100, confPct: '1.95996' },
    expected: (() => {
      const x = 42, n = 100, z = 1.95996;
      const nT = n + z * z;
      const pT = (x + (z * z) / 2) / nT;
      return (pT - z * Math.sqrt((pT * (1 - pT)) / nT)) * 100; // 32.7926%
    })(),
    tolerance: 0.02,
  },
  // Batch 4 independent formula tests (#56–#65)
  {
    domain: 'Statistics & Probability',
    slug: 'variance-inflation-factor-vif-multicollinearity-calculator',
    formulaLabel: 'VIF = 1 / (1 - R^2)',
    sourceMethod: 'Exact OLS multicollinearity variance inflation factor (R^2 = 0.80)',
    inputs: { r2: 0.8 },
    expected: 1 / (1 - 0.8), // 5.0
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'mm1-queue-utilization-wait-time-little-calculator',
    formulaLabel: 'W = 1 / (mu - lambda) in ms',
    sourceMethod: 'M/M/1 steady-state sojourn time W (lambda=18, mu=24 req/s)',
    inputs: { lambda: 18, mu: 24 },
    expected: 1000 / (24 - 18), // 166.6667 ms
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'mm1-queue-utilization-wait-time-little-calculator',
    formulaLabel: 'rho = (lambda / mu) * 100%',
    sourceMethod: 'M/M/1 server utilization rho (lambda=18, mu=24 req/s)',
    inputs: { lambda: 18, mu: 24 },
    primaryLabelPattern: 'Utilization ρ = ([\\d.]+)%',
    expected: (18 / 24) * 100, // 75%
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'mm1-queue-utilization-wait-time-little-calculator',
    formulaLabel: 'L = lambda / (mu - lambda)',
    sourceMethod: "Little's Law mean requests in system L (lambda=18, mu=24 req/s)",
    inputs: { lambda: 18, mu: 24 },
    secondaryLabel: 'Avg Requests',
    expected: 18 / (24 - 18), // 3
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'dice-sum-exact-combinatorial-probability-calculator',
    formulaLabel: 'P(2d6 = 7) = 6 / 36',
    sourceMethod: 'Exact combinatorial count of ordered 2d6 pairs summing to 7',
    inputs: { dice: 2, sides: 6, target: 7 },
    expected: (6 / 36) * 100, // 16.6667%
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'chi-square-distribution-critical-quantile-calculator',
    formulaLabel: 'chi2_{1, 0.05} = z_{0.025}^2',
    sourceMethod: 'Exact df=1 95% upper-tail chi-square critical value (1.959964^2)',
    inputs: { df: 1, alpha: 0.05 },
    expected: 1.95996398454 ** 2, // 3.841459
    tolerance: 0.001,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'c-chart-defects-per-unit-poisson-limits-calculator',
    formulaLabel: 'u_bar = totalDefects / (subgroups * unitsPerSample)',
    sourceMethod: 'u-chart center line defects per unit (132 / (25 * 4))',
    inputs: { totalDefects: 132, subgroups: 25, unitsPerSample: 4 },
    expected: 132 / (25 * 4), // 1.32
    tolerance: 0.005,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'c-chart-defects-per-unit-poisson-limits-calculator',
    formulaLabel: 'UCL_c = c_bar + 3 * sqrt(c_bar)',
    sourceMethod: 'Shewhart c-chart 3-sigma upper control limit (c_bar = 132/25 = 5.28)',
    inputs: { totalDefects: 132, subgroups: 25, unitsPerSample: 4 },
    secondaryLabel: 'c-Chart UCL / LCL',
    expected: (132 / 25) + 3 * Math.sqrt(132 / 25), // 12.17347
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'beta-distribution-mean-cdf-credible-calculator',
    formulaLabel: 'E[X] = alpha / (alpha + beta)',
    sourceMethod: 'Exact Beta(4, 6) distribution mean',
    inputs: { alpha: 4, beta: 6, x: 0.5 },
    primaryLabelPattern: 'Mean = ([\\d.]+)',
    expected: 4 / (4 + 6), // 0.4
    tolerance: 0.001,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'logistic-regression-log-odds-probability-wald-calculator',
    formulaLabel: 'p = 1 / (1 + exp(-eta))',
    sourceMethod: 'Binary logit sigmoid probability (eta = -2.4 + 0.85*3 + 0.4*1 = 0.55)',
    inputs: { b0: -2.4, b1: 0.85, x1: 3, b2: 0.4, x2: 1, se1: 0.28 },
    expected: (1 / (1 + Math.exp(-(-2.4 + 0.85 * 3 + 0.4 * 1)))) * 100, // 63.4136%
    tolerance: 0.02,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'brownian-motion-gbm-hitting-time-quantile-calculator',
    formulaLabel: 'Median(S_T) = S_0 * exp((mu - sigma^2 / 2) * T)',
    sourceMethod: 'Exact Geometric Brownian Motion median path (S0=100, mu=8%, sigma=22%, T=3)',
    inputs: { s0: 100, muPct: 8, volPct: 22, years: 3, barrier: 130 },
    expected: 100 * Math.exp((0.08 - (0.22 ** 2) / 2) * 3), // 118.2227
    tolerance: 0.02,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'brownian-motion-gbm-hitting-time-quantile-calculator',
    formulaLabel: 'E[tau_K] = ln(K / S_0) / (mu - sigma^2 / 2)',
    sourceMethod: 'Inverse Gaussian mean first-passage time for GBM (S0=100, K=130, mu=8%, sigma=22%)',
    inputs: { s0: 100, muPct: 8, volPct: 22, years: 3, barrier: 130 },
    secondaryLabel: 'Expected Hitting Time',
    expected: Math.log(130 / 100) / (0.08 - (0.22 ** 2) / 2), // 4.70187 yrs
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'brownian-motion-gbm-hitting-time-quantile-calculator',
    formulaLabel: 'P(tau_K <= T) = 1 - Phi((b - nu*T)/(sig*sqrt(T))) + exp(2*nu*b/sig^2)*Phi((-b - nu*T)/(sig*sqrt(T)))',
    sourceMethod: 'GBM reflection-principle barrier first-passage probability by T=3 yrs',
    inputs: { s0: 100, muPct: 8, volPct: 22, years: 3, barrier: 130 },
    secondaryLabel: 'First-Passage Hit Prob',
    expected: (() => {
      const b = Math.log(130 / 100), nu = 0.08 - (0.22 ** 2) / 2, sig = 0.22, T = 3;
      const denom = sig * Math.sqrt(T);
      return ((1 - normCdf((b - nu * T) / denom)) + Math.exp((2 * nu * b) / (sig * sig)) * normCdf((-b - nu * T) / denom)) * 100; // 63.909%
    })(),
    tolerance: 0.05,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'bivariate-normal-conditional-mean-variance-calculator',
    formulaLabel: 'E[Y | X = x] = mu_Y + rho * (sigma_Y / sigma_X) * (x - mu_X)',
    sourceMethod: 'Exact bivariate normal conditional expectation (X=130, rho=0.65)',
    inputs: { mx: 100, sx: 15, my: 500, sy: 80, rho: 0.65, xObs: 130 },
    expected: 500 + 0.65 * (80 / 15) * (130 - 100), // 604
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'chi-square-trend-cochran-armitage-ordinal-calculator',
    formulaLabel: 'chi2_trend = Z^2 = [sum t_i(r_i - n_i p_bar)]^2 / [p_bar(1-p_bar)(sum n_i t_i^2 - (sum n_i t_i)^2 / N)]',
    sourceMethod: 'Exact 1-df Cochran-Armitage linear trend test (scores 0, 1, 2; r=12,21,35; n=100 each)',
    inputs: { r1: 12, n1: 100, r2: 21, n2: 100, r3: 35, n3: 100 },
    expected: (() => {
      const r = [12, 21, 35], n = [100, 100, 100], t = [0, 1, 2];
      const N = n.reduce((a, b) => a + b, 0);
      const R = r.reduce((a, b) => a + b, 0);
      const pBar = R / N;
      const num = t.reduce((s, ti, i) => s + ti * (r[i] - n[i] * pBar), 0);
      const sumNt = t.reduce((s, ti, i) => s + n[i] * ti, 0);
      const sumNt2 = t.reduce((s, ti, i) => s + n[i] * ti * ti, 0);
      const den = pBar * (1 - pBar) * (sumNt2 - (sumNt * sumNt) / N);
      return (num * num) / den; // 15.08944
    })(),
    tolerance: 0.005,
  },

  // =========================================================================
  // 6. COMPLEX MATH, ALGORITHMS & GEOMETRY (30 checks)
  // =========================================================================
  {
    domain: 'Complex Math & Geometry',
    slug: 'complex-number-polar-calculator',
    formulaLabel: '|z1| = sqrt(a^2 + b^2)',
    sourceMethod: 'Euclidean complex modulus',
    inputs: { a1: 3, b1: 4, a2: 1, b2: -2 },
    expected: 5, // |3+4i| = 5 (or product) -> verify
    tolerance: 0.05,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'vector-dot-cross-product-calculator',
    formulaLabel: 'a . b = ax*bx + ay*by + az*bz',
    sourceMethod: '3D Euclidean inner product',
    inputs: { ax: 3, ay: 4, az: 0, bx: 4, by: -3, bz: 5 },
    expected: 0, // orthogonal! 12 - 12 + 0 = 0
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'eigenvalue-2x2-matrix-calculator',
    formulaLabel: 'lambda = (tr +/- sqrt(tr^2 - 4*det))/2',
    sourceMethod: 'Characteristic polynomial [[4,1],[2,3]] -> 5, 2',
    inputs: { a11: 4, a12: 1, a21: 2, a22: 3 },
    expected: 5,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'modulo-modular-inverse-calculator',
    formulaLabel: 'a mod m',
    sourceMethod: 'Euclidean remainder mod m',
    inputs: { a: 17, m: 43, exp: 3 },
    expected: 17 % 43,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'factorial-double-factorial-calculator',
    formulaLabel: '10! = 3,628,800',
    sourceMethod: 'Exact recursive integer product',
    inputs: { n: 10 },
    expected: 3628800,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'proportion-cross-multiply-calculator',
    formulaLabel: 'a/b = c/x => x = (b*c)/a',
    sourceMethod: 'Ratio equality cross-multiplication',
    inputs: { a: 12, b: 18, c: 30 },
    expected: (18 * 30) / 12, // 45
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'percentage-error-difference-calculator',
    formulaLabel: '%Error = |Obs - Acc| / |Acc| * 100',
    sourceMethod: 'Relative experimental measurement error',
    inputs: { observed: 9.5, accepted: 10.0 },
    expected: 5.0,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'cube-root-nth-root-calculator',
    formulaLabel: '125^(1/3) = 5',
    sourceMethod: 'Principal real nth root',
    inputs: { x: 125, n: 3 },
    expected: 5,
    tolerance: 0.001,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'trigonometry-sin-cos-tan-calculator',
    formulaLabel: 'sin(30 deg) = 0.500000',
    sourceMethod: 'Exact unit-circle trigonometric ratio',
    inputs: { angle: 30, unit: 'deg' },
    expected: 0.5,
    tolerance: 0.0001,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'inverse-trig-arcsin-arccos-calculator',
    formulaLabel: 'arcsin(0.5) = 30 deg',
    sourceMethod: 'Principal inverse sine in degrees',
    inputs: { func: 'arcsin', x: 0.5 },
    expected: 30,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'hyperbolic-sinh-cosh-tanh-calculator',
    formulaLabel: 'sinh(1) = (e - e^-1)/2 = 1.175201',
    sourceMethod: 'Exponential hyperbolic identity',
    inputs: { x: 1 },
    expected: (Math.E - 1 / Math.E) / 2,
    tolerance: 0.001,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'polar-cartesian-coordinate-converter',
    formulaLabel: 'r = sqrt(x^2 + y^2); theta = atan2(y,x)',
    sourceMethod: '3-4-5 right triangle polar transform',
    inputs: { mode: 'cart_to_polar', x: 3, y: 4, r: 5, thetaDeg: 53.13 },
    expected: 5,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'spherical-cylindrical-coordinate-converter',
    formulaLabel: 'r = sqrt(3^2 + 4^2 + 12^2) = 13',
    sourceMethod: '3D spherical radial distance (3,4,12 Pythagorean quad)',
    inputs: { x: 3, y: 4, z: 12 },
    expected: 13,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'numerical-derivative-slope-calculator',
    formulaLabel: "d/dx(ax^3 + bx^2 + cx + d) = 3ax^2 + 2bx + c",
    sourceMethod: 'Analytical polynomial derivative at x=2: 3(1)(4) + 2(-3)(2) + 2 = 2',
    inputs: { a: 1, b: -3, c: 2, d: 4, x0: 2 },
    expected: 3 * 1 * 4 + 2 * -3 * 2 + 2, // 2
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'simpsons-rule-definite-integral-calculator',
    formulaLabel: 'int_0^4 (3x^2 + 2x + 1) dx = [x^3 + x^2 + x]_0^4 = 84',
    sourceMethod: 'Fundamental theorem of calculus exact cubic integral',
    inputs: { p: 0, q: 3, r: 2, s: 1, lowerA: 0, upperB: 4 },
    expected: 64 + 16 + 4, // 84 exact for cubic by Simpson's rule!
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'prime-number-checker-nth-prime-calculator',
    formulaLabel: 'Deterministic primality test on 2027',
    sourceMethod: 'Trial division to sqrt(2027)',
    inputs: { n: 2027 },
    expected: 'PRIME',
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'rectangle-perimeter-diagonal-calculator',
    formulaLabel: 'Area=60, Diag=sqrt(12^2+5^2)=13',
    sourceMethod: '5-12-13 right triangle diagonal',
    inputs: { length: 12, width: 5 },
    expected: 60,
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'trapezoid-area-median-calculator',
    formulaLabel: 'Area = ((a+b)/2) * h',
    sourceMethod: 'Midsegment trapezoid area',
    inputs: { baseA: 8, baseB: 14, height: 6 },
    expected: ((8 + 14) / 2) * 6, // 66
    tolerance: 0.01,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'regular-polygon-apothem-calculator',
    formulaLabel: 'Hexagon Area = (3*sqrt(3)/2)*s^2',
    sourceMethod: 'Regular 6-gon exact area for s=10',
    inputs: { sides: 6, sideLength: 10 },
    expected: ((3 * Math.sqrt(3)) / 2) * 100, // 259.8076
    tolerance: 0.1,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'ellipse-area-circumference-calculator',
    formulaLabel: 'Area = pi * a * b',
    sourceMethod: 'Elliptic area & Ramanujan II circumference',
    inputs: { semiMajor: 10, semiMinor: 6 },
    expected: Math.PI * 10 * 6, // 188.4956
    tolerance: 0.1,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'sector-arc-length-chord-calculator',
    formulaLabel: 'Sector Area = 0.5 * r^2 * theta_rad',
    sourceMethod: 'Quarter-circle r=10 sector area',
    inputs: { radius: 10, angleDeg: 90 },
    expected: 0.25 * Math.PI * 100, // 78.5398
    tolerance: 0.05,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'cone-volume-slant-area-calculator',
    formulaLabel: 'V = (1/3)*pi*r^2*h',
    sourceMethod: 'Right circular cone volume',
    inputs: { radius: 5, height: 12 },
    expected: (1 / 3) * Math.PI * 25 * 12, // 314.159
    tolerance: 0.1,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'frustum-truncated-cone-calculator',
    formulaLabel: 'V = (pi*h/3)*(R^2 + Rr + r^2)',
    sourceMethod: 'Conical frustum exact integral',
    inputs: { rBottom: 8, rTop: 4, height: 10 },
    expected: ((Math.PI * 10) / 3) * (64 + 32 + 16), // 1172.861
    tolerance: 0.2,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'torus-donut-volume-area-calculator',
    formulaLabel: 'V = 2 * pi^2 * R * r^2',
    sourceMethod: 'Pappus centroid theorem for torus',
    inputs: { majorR: 10, minorR: 3 },
    expected: 2 * Math.PI * Math.PI * 10 * 9, // 1776.5288
    tolerance: 0.5,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'ellipsoid-volume-surface-calculator',
    formulaLabel: 'V = (4/3)*pi*a*b*c',
    sourceMethod: 'Triaxial ellipsoid volume',
    inputs: { a: 6, b: 4, c: 3 },
    expected: (4 / 3) * Math.PI * 6 * 4 * 3, // 301.5929
    tolerance: 0.2,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'great-circle-haversine-distance-calculator',
    formulaLabel: 'NYC (40.7128,-74.0060) to London (51.5074,-0.1278)',
    sourceMethod: 'Haversine spherical earth R=6371 km',
    inputs: { lat1: 40.7128, lon1: -74.006, lat2: 51.5074, lon2: -0.1278 },
    expected: (() => {
      const toR = (d: number) => (d * Math.PI) / 180;
      const dLat = toR(51.5074 - 40.7128);
      const dLon = toR(-0.1278 - -74.006);
      const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toR(40.7128)) * Math.cos(toR(51.5074)) * Math.sin(dLon / 2) ** 2;
      return 2 * 6371 * Math.asin(Math.sqrt(a)); // ~5570.2 km
    })(),
    tolerance: 15,
  },
  {
    domain: 'Financial',
    slug: 'rent-to-own-lease-option-credit-calculator',
    formulaLabel: 'Credit = OptionFee + MonthlyRent * (CreditPct/100) * LeaseMos',
    sourceMethod: 'Residential lease-option equity accumulation',
    inputs: { optionPrice: 420000, optionFee: 15000, monthlyRent: 3000, creditPct: 25, leaseMos: 24 },
    expected: 15000 + 3000 * 0.25 * 24,
    tolerance: 1,
  }
  ,{
    domain: 'Tax & Business',
    slug: 'email-marketing-roi-open-click-attribution-calculator',
    formulaLabel: 'ROI = (Revenue - Cost) / Cost * 100',
    sourceMethod: 'Funnel conversion attribution ROI',
    inputs: { listSize: 10000, openPct: 50, ctorPct: 20, cvrPct: 10, aov: 100, campaignCost: 1000 },
    expected: ((10000 * 0.5 * 0.2 * 0.1 * 100 - 1000) / 1000) * 100,
    tolerance: 1,
  }
  ,{
    domain: 'Health & Clinical',
    slug: 'jack-daniels-vdot-running-fitness-calculator',
    formulaLabel: 'VDOT = VO2(v) / %VO2max(t)',
    sourceMethod: 'Daniels & Gilbert (1979) oxygen cost polynomial',
    inputs: { distM: 5000, timeMin: 20 },
    expected: (() => {
      const v = 5000 / 20;
      const vo2 = -4.60 + 0.182258 * v + 0.000104 * v * v;
      const pct = 0.8 + 0.1894393 * Math.exp(-0.012778 * 20) + 0.2989558 * Math.exp(-0.1932605 * 20);
      return vo2 / pct;
    })(),
    tolerance: 0.3,
  }
  ,{
    domain: 'Engineering & Science',
    slug: 'drag-force-aerodynamic-terminal-calculator',
    formulaLabel: 'Fd = 0.5 * rho * v^2 * Cd * A',
    sourceMethod: 'Rayleigh quadratic aerodynamic drag equation',
    inputs: { rho: 1.2, cd: 0.5, areaM2: 2.0, speedMs: 20 },
    expected: 0.5 * 1.2 * 400 * 0.5 * 2.0,
    tolerance: 0.1,
  }
  ,{
    domain: 'Engineering & Science',
    slug: 'rotational-kinetic-energy-moment-of-inertia-calculator',
    formulaLabel: 'KE_rot = 0.5 * (k*m*r^2) * omega^2',
    sourceMethod: 'Rigid body solid cylinder (k=0.5) rotational energy',
    inputs: { shape: '0.5', massKg: 10, radiusM: 0.5, rpm: 600 },
    expected: (() => {
      const I = 0.5 * 10 * 0.25;
      const w = (600 * 2 * Math.PI) / 60;
      return 0.5 * I * w * w;
    })(),
    tolerance: 0.5,
  }
  ,{
    domain: 'Statistics & Probability',
    slug: 'entropy-kullback-leibler-divergence-calculator',
    formulaLabel: 'D_KL(P||Q) = p*ln(p/q) + (1-p)*ln((1-p)/(1-q))',
    sourceMethod: 'Bernoulli relative entropy in nats',
    inputs: { p: 0.8, q: 0.5 },
    expected: 0.8 * Math.log(0.8 / 0.5) + 0.2 * Math.log(0.2 / 0.5),
    tolerance: 0.001,
  }
  ,{
    domain: 'Complex Math & Geometry',
    slug: 'logistic-growth-s-curve-carrying-capacity-calculator',
    formulaLabel: 'P(t) = K / (1 + ((K - P0)/P0)*e^(-r*t))',
    sourceMethod: 'Verhulst continuous logistic differential solution',
    inputs: { K: 10000, P0: 500, r: 0.4, t: 8 },
    expected: 10000 / (1 + ((10000 - 500) / 500) * Math.exp(-0.4 * 8)),
    tolerance: 2,
  }
  ,{
    domain: 'Complex Math & Geometry',
    slug: 'prime-factorization-canonical-divisors-calculator',
    formulaLabel: 'Canonical prime power decomposition of 360',
    sourceMethod: 'Fundamental Theorem of Arithmetic',
    inputs: { n: 360 },
    expected: '2^3 × 3^2 × 5',
  },

  // =========================================================================
  // 7. DATE & TIME / CALENDAR STANDARDS (Template 10)
  // =========================================================================
  {
    domain: 'Date & Time',
    slug: 'dog-human-age-ucsd-calculator',
    formulaLabel: 'Human Years = 16 * ln(dogAge) + 31',
    sourceMethod: 'Wang et al. (2020) UCSD Labrador retriever logarithmic formula at dogAge=7',
    inputs: { dogAge: 7 },
    expected: 16 * Math.log(7) + 31, // 62.13456...
    tolerance: 0.01,
  },
  {
    domain: 'Date & Time',
    slug: 'islamic-hijri-gregorian-umm-al-qura-converter',
    formulaLabel: 'Gregorian 2025-06-26 -> Umm al-Qura 1 Muharram 1447 AH',
    sourceMethod: 'Official Saudi Umm al-Qura calendar (ICU islamic-umalqura, UTC)',
    inputs: { date: '2025-06-26' },
    expected: '1 Muharram 1447 AH',
  },
  {
    domain: 'Date & Time',
    slug: 'time-zone-calculator',
    formulaLabel: 'DST spring-forward gap: 2025-03-09 02:30 America/New_York',
    sourceMethod: 'IANA tzdata US Eastern spring-forward transition (02:00 EST -> 03:00 EDT)',
    inputs: { mode: 'iana', localDateTime: '2025-03-09 02:30', fromZone: 'America/New_York', toZone: 'UTC' },
    expected: 'Nonexistent Local Time (DST Gap)',
  },
  {
    domain: 'Date & Time',
    slug: 'time-zone-calculator',
    formulaLabel: 'DST fall-back ambiguity: 2025-11-02 01:30 America/New_York occurs twice',
    sourceMethod: 'IANA tzdata US Eastern fall-back transition (05:30 UTC EDT & 06:30 UTC EST)',
    inputs: { mode: 'iana', localDateTime: '2025-11-02 01:30', fromZone: 'America/New_York', toZone: 'UTC' },
    expected: 'Ambiguous (Occurs Twice): 2025-11-02 05:30 / 2025-11-02 06:30',
  },
  {
    domain: 'Date & Time',
    slug: 'leap-year-calendar-occurrences-calculator',
    formulaLabel: 'Gregorian leap rule: (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0)',
    sourceMethod: 'Year 2024 is divisible by 4 and not by 100 -> 1 leap year',
    inputs: { startYear: 2024, endYear: 2024 },
    expected: 1,
    tolerance: 0,
  },
  {
    domain: 'Date & Time',
    slug: 'unix-epoch-timestamp-converter',
    formulaLabel: '1970-01-01T00:00:00Z + 1,700,000,000 s',
    sourceMethod: 'Exact POSIX epoch conversion (1700000000 s = 2023-11-14T22:13:20.000Z)',
    inputs: { unixTs: 1700000000 },
    expected: '2023-11-14T22:13:20.000Z',
  },
  {
    domain: 'Date & Time',
    slug: 'easter-gregorian-computus-pentecost-date-calculator',
    formulaLabel: 'Anonymous Gregorian algorithm (Computus) for 2025',
    sourceMethod: 'Independent Meeus/Jones/Butcher Gregorian Easter 2025 = 2025-04-20',
    inputs: { year: 2025 },
    expected: '2025-04-20',
  },
  {
    domain: 'Date & Time',
    slug: 'easter-gregorian-computus-pentecost-date-calculator',
    formulaLabel: 'Anonymous Gregorian algorithm (Computus) for 2026',
    sourceMethod: 'Independent Meeus/Jones/Butcher Gregorian Easter 2026 = 2026-04-05',
    inputs: { year: 2026 },
    expected: '2026-04-05',
  },
  {
    domain: 'Date & Time',
    slug: 'age-calculator',
    formulaLabel: 'Exact calendar difference on fixed reference date 2026-11-20',
    sourceMethod: 'Gregorian calendar difference 1995-06-15 to 2026-11-20 = 31y 5m 5d',
    inputs: { birthDate: '1995-06-15', asOfDate: '2026-11-20' },
    expected: '31 Years, 5 Months, 5 Days',
  },
  {
    domain: 'Engineering & Science',
    slug: 'thin-lens-mirror-focal-equation-calculator',
    formulaLabel: 'd_i = (f * d_o) / (d_o - f) for f=15, d_o=40',
    sourceMethod: 'Gaussian thin-lens equation: (15*40)/(40-15) = 24 cm',
    inputs: { focalLengthCm: 15, objectDistCm: 40 },
    expected: 24,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'thin-lens-mirror-focal-equation-calculator',
    formulaLabel: 'd_i = (f * d_o) / (d_o - f) for diverging f=-20, d_o=30',
    sourceMethod: 'Gaussian thin-lens equation: (-20*30)/(30-(-20)) = -12 cm (virtual)',
    inputs: { focalLengthCm: -20, objectDistCm: 30 },
    expected: -12,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'thin-lens-mirror-focal-equation-calculator',
    formulaLabel: 'Collimated focus guard at d_o = f = 0.123456 cm',
    sourceMethod: '1/d_i = 1/0.123456 - 1/0.123456 = 0 -> no finite image (no Infinity)',
    inputs: { focalLengthCm: 0.123456, objectDistCm: 0.123456 },
    expected: 'no finite image',
  },
  {
    domain: 'Engineering & Science',
    slug: 'thin-lens-mirror-focal-equation-calculator',
    formulaLabel: 'Collimated focus guard at extreme d_o = f = 1e12 cm',
    sourceMethod: '1/d_i = 1/1e12 - 1/1e12 = 0 -> no finite image (no Infinity)',
    inputs: { focalLengthCm: 1e12, objectDistCm: 1e12 },
    expected: 'no finite image',
  },
  // V5 merged-calculator independent formula checks
  {
    domain: 'Complex Math & Geometry',
    slug: 'law-of-cosines-triangle-solver',
    formulaLabel: 'c = sqrt(a^2 + b^2 - 2ab cos C) [SAS mode]',
    sourceMethod: 'Exact Law of Cosines SAS solution (a=10, b=14, C=60 deg -> sqrt(156))',
    inputs: { mode: 'sas', a: 10, b: 14, c: 12, angleC: 60 },
    expected: Math.sqrt(10 * 10 + 14 * 14 - 2 * 10 * 14 * Math.cos((60 * Math.PI) / 180)), // 12.489996
    tolerance: 0.005,
  },
  {
    domain: 'Finance & Banking',
    slug: 'personal-loan-origination-apr-calculator',
    formulaLabel: 'Fee deducted from net proceeds (not financed): Sum_{k=1..n} PMT/(1+i)^k = P*(1-f); nominal Reg Z APR = 12*i (EAR = (1+i)^12 - 1 ≈ 13.76%)',
    sourceMethod: 'Independent Newton-Raphson Regulation Z nominal APR (P=$25,000 gross, fee=$1,125 deducted -> $23,875 net cash, r=10.5%, n=48 mo -> nominal APR 12.96%, EAR 13.76%)',
    inputs: { grossLoan: 25000, noteRatePct: 10.5, originationFeePct: 4.5, termMonths: 48 },
    expected: (() => {
      const P = 25000, rm = 0.105 / 12, n = 48, net = P * (1 - 0.045);
      const pmt = (P * rm) / (1 - Math.pow(1 + rm, -n));
      let i = rm;
      for (let iter = 0; iter < 50; iter++) {
        const pow = Math.pow(1 + i, -n);
        const f = pmt * ((1 - pow) / i) - net;
        const df = pmt * ((n * i * Math.pow(1 + i, -n - 1) - (1 - pow)) / (i * i));
        i -= f / df;
      }
      const nominalAprPct = i * 12 * 100; // 12.96% (EAR = (Math.pow(1 + i, 12) - 1) * 100 = 13.76%)
      return nominalAprPct;
    })(),
    tolerance: 0.02,
  },
  {
    domain: 'Finance & Banking',
    slug: 'fx-forward-outright-covered-interest-parity-calculator',
    formulaLabel: 'F = S * (1 + r_quote * d/360) / (1 + r_base * d/360)',
    sourceMethod: 'Exact ACT/360 Covered Interest Parity (S=1.085, rBase=3.25%, rQuote=4.50%, d=90)',
    inputs: { spot: 1.085, rBase: 3.25, rQuote: 4.5, days: 90 },
    expected: 1.085 * ((1 + 0.045 * (90 / 360)) / (1 + 0.0325 * (90 / 360))), // 1.088363
    tolerance: 0.0001,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'barycentric-coordinates-triangle-interior-calculator',
    formulaLabel: 'Asymmetric interior point P=(6,1) in A=(0,0), B=(9,0), C=(3,6) -> (2/9, 11/18, 1/6)',
    sourceMethod: 'Non-symmetric barycentric inversion check detecting vertex-order swaps: λ_A=2/9=0.2222, λ_B=11/18=0.6111, λ_C=1/6=0.1667',
    inputs: { ax: 0, ay: 0, bx: 9, by: 0, cx: 3, cy: 6, px: 6, py: 1 },
    expected: '(0.2222, 0.6111, 0.1667)',
  },
  // P1 verified & HOLD tax/pension statutory constant tests
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: '2027 IRS Single Federal Tax (Rev. Proc. 2026-35, Std Ded $16,600)',
    sourceMethod: 'IRS Rev. Proc. 2026-35 (TY2027) Single $75,000 gross -> $58,400 taxable: 1280 + 39225*0.12 + 6375*0.22 = 7389.50',
    inputs: { grossIncome: 75000, taxYear: '2027', filingStatus: 'single', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 12800 * 0.10 + (52025 - 12800) * 0.12 + (58400 - 52025) * 0.22,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: '2027 IRS MFJ Federal Tax (Rev. Proc. 2026-35, Std Ded $33,200)',
    sourceMethod: 'IRS Rev. Proc. 2026-35 (TY2027) MFJ $200,000 gross -> $166,800 taxable: 2560 + 78450*0.12 + 62750*0.22 = 25779',
    inputs: { grossIncome: 200000, taxYear: '2027', filingStatus: 'mfj', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 25600 * 0.10 + (104050 - 25600) * 0.12 + (166800 - 104050) * 0.22,
    tolerance: 1,
  },
  // Verbatim cumulative tax boundary checks quoted directly from IRS Rev. Proc. 2026-35 (rp-26-35.pdf)
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: 'TY2027 Single Table 3 boundary $109,125 taxable (+ $16,600 std ded) = $18,549.00 verbatim',
    sourceMethod: 'rp-26-35.pdf Table 3 §1(j)(2)(C): "Over $109,125 but not over $208,325: $18,549.00 plus 24%"',
    inputs: { grossIncome: 109125 + 16600, taxYear: '2027', filingStatus: 'single', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 18549.00,
    tolerance: 0.5,
  },
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: 'TY2027 Single Table 3 boundary $208,325 taxable (+ $16,600 std ded) = $42,357.00 verbatim',
    sourceMethod: 'rp-26-35.pdf Table 3 §1(j)(2)(C): "Over $208,325 but not over $264,550: $42,357.00 plus 32%"',
    inputs: { grossIncome: 208325 + 16600, taxYear: '2027', filingStatus: 'single', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 42357.00,
    tolerance: 0.5,
  },
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: 'TY2027 Single Table 3 top boundary $661,375 taxable (+ $16,600 std ded) = $199,237.75 verbatim',
    sourceMethod: 'rp-26-35.pdf Table 3 §1(j)(2)(C): "Over $661,375: $199,237.75 plus 37% of the excess over $661,375"',
    inputs: { grossIncome: 661375 + 16600, taxYear: '2027', filingStatus: 'single', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 199237.75,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: 'TY2027 MFJ Table 1 boundary $218,250 taxable (+ $33,200 std ded) = $37,098.00 verbatim',
    sourceMethod: 'rp-26-35.pdf Table 1 §1(j)(2)(A): "Over $218,250 but not over $416,650: $37,098.00 plus 24%"',
    inputs: { grossIncome: 218250 + 33200, taxYear: '2027', filingStatus: 'mfj', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 37098.00,
    tolerance: 0.5,
  },
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: 'TY2027 MFJ Table 1 boundary $416,650 taxable (+ $33,200 std ded) = $84,714.00 verbatim',
    sourceMethod: 'rp-26-35.pdf Table 1 §1(j)(2)(A): "Over $416,650 but not over $529,100: $84,714.00 plus 32%"',
    inputs: { grossIncome: 416650 + 33200, taxYear: '2027', filingStatus: 'mfj', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 84714.00,
    tolerance: 0.5,
  },
  {
    domain: 'Finance & Tax',
    slug: 'income-tax-calculator',
    formulaLabel: 'TY2027 MFJ Table 1 top boundary $793,650 taxable (+ $33,200 std ded) = $213,290.50 verbatim',
    sourceMethod: 'rp-26-35.pdf Table 1 §1(j)(2)(A): "Over $793,650: $213,290.50 plus 37% of the excess over $793,650"',
    inputs: { grossIncome: 793650 + 33200, taxYear: '2027', filingStatus: 'mfj', pretaxDeductions: 0, itemizedDeduction: 0 },
    expected: 213290.50,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'kiddie-tax-unearned-child-income-calculator',
    formulaLabel: '2026 IRS Form 8615 ($1,350 exempt + $1,350 child + excess parent)',
    sourceMethod: 'IRS Rev. Proc. 2025-32 (tax year 2026): 1350*0.10 + (6800-2700)*0.32 = 1447',
    inputs: { unearnedIncome: 6800, childTaxPct: 10, parentTaxPct: 32 },
    expected: 1350 * 0.10 + (6800 - 2700) * 0.32,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'canada-oas-clawback-recovery-tax-calculator',
    formulaLabel: '2024 CRA OAS Recovery Tax = 15% * (Income - C$90,997) [P1 HOLD baseline]',
    sourceMethod: 'CRA 2024 income year threshold C$90,997 (reverted pending manual fetch): 0.15 * (112000 - 90997) = 3150.45',
    inputs: { netWorldIncome: 112000, oasGrossAnnual: 8620, threshold: 90997 },
    expected: Math.round((112000 - 90997) * 0.15),
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'australia-age-pension-assets-income-test-calculator',
    formulaLabel: 'Sept 2024 Services Australia Assets Test (Single Homeowner A$314k, max A$1,144.40/fn) [P1 HOLD baseline]',
    sourceMethod: 'Services Australia Sept 2024 (reverted pending manual fetch): 1144.40 - ((480000 - 314000)/1000)*3 = 646.40',
    inputs: { assessableAssets: 480000, householdStatus: 'single_home' },
    expected: 1144.40 - ((480000 - 314000) / 1000) * 3,
    tolerance: 0.05,
  },
  {
    domain: 'Finance & Tax',
    slug: 'sole-prop-vs-llc-s-corp-se-tax-savings-calculator',
    formulaLabel: '2026 SSA Wage Base ($184,500) S-Corp vs Sole Prop SE Tax Savings',
    sourceMethod: 'IRS/SSA 2026 cap $184,500 at $185,000 net profit, $85,000 W-2 salary, $3,200 admin',
    inputs: { netProfit: 185000, reasonableSalary: 85000, sCorpAdminCost: 3200 },
    expected: (() => {
      const se = 0.9235 * 185000; // 170847.50 (< 184500)
      const soleTax = Math.min(se, 184500) * 0.124 + se * 0.029;
      const scorpTax = 85000 * 0.153;
      return Math.round(soleTax - scorpTax - 3200);
    })(),
    tolerance: 2,
  },
  {
    domain: 'Finance & Tax',
    slug: 'germany-einkommensteuer-income-tax-calculator',
    formulaLabel: '2026 §32a EStG Zone 2 + SolZ (Freigrenze €20,350)',
    sourceMethod: 'gesetze-im-internet.de EStG §32a 2026 at zvE €68,000 single, 0% church: z=(68000-17799)/10000',
    inputs: { taxableEur: 68000, filingClass: 'single', churchPct: '0' },
    expected: (() => {
      const z = (68000 - 17799) / 10000;
      return Math.floor((173.10 * z + 2397) * z + 1034.87); // 17,427 (< 20,350 SolZ threshold)
    })(),
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'singapore-iras-resident-income-tax-calculator',
    formulaLabel: 'YA 2026 IRAS Progressive Resident Brackets (S$95,000 net assessable)',
    sourceMethod: 'IRAS YA 2026: first 80k = 3,350 + 15k * 0.115 = 5,075',
    inputs: { chargeableSgd: 110000, reliefsSgd: 15000 },
    expected: 3350 + 15000 * 0.115,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'singapore-iras-resident-income-tax-calculator',
    formulaLabel: 'YA 2026 IRAS S$320,000 verbatim cumulative tax (verifies P1 20% bracket fix on S$280k–S$320k)',
    sourceMethod: 'IRAS official table verbatim: first S$280,000 = S$36,550 + next S$40,000 @ 20% = S$44,550',
    inputs: { chargeableSgd: 320000, reliefsSgd: 0 },
    expected: 44550,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'australia-superannuation-guarantee-div293-tax-calculator',
    formulaLabel: 'FY 2024-25 ATO SG 11.5% + A$30,000 Cap + Div 293 (15% > A$250k) [P1 HOLD baseline]',
    sourceMethod: 'ATO FY 2024-25 (reverted pending manual fetch): SG=27,600, salSac=2,400 -> totalConc=30,000; div293Inc=267,600 -> 15%*17,600=2,640',
    inputs: { oteSalary: 240000, sgRatePct: 11.5, salarySacrifice: 2400, concCap: 30000 },
    expected: 2640,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'uk-take-home-pay-calculator',
    formulaLabel: '2026-27 UK Student Loan Plan 1 threshold £26,900 (GOV.UK live fix)',
    sourceMethod: 'GOV.UK repaying-your-student-loan/what-you-pay: (£40,000 - £26,900) × 9% = £1,179.00/yr',
    inputs: { grossAnnualSalary: 40000, ukRegion: 'ewni', pensionContribPct: 0, studentLoanPlan: 'plan1' },
    secondaryLabel: 'Student Loan Deduction',
    expected: (40000 - 26900) * 0.09,
    tolerance: 0.5,
  },
  {
    domain: 'Finance & Tax',
    slug: 'uk-take-home-pay-calculator',
    formulaLabel: '2026-27 UK Student Loan Plan 4 Scotland threshold £33,795 (GOV.UK live fix)',
    sourceMethod: 'GOV.UK repaying-your-student-loan/what-you-pay: (£45,000 - £33,795) × 9% = £1,008.45/yr',
    inputs: { grossAnnualSalary: 45000, ukRegion: 'scotland', pensionContribPct: 0, studentLoanPlan: 'plan4' },
    secondaryLabel: 'Student Loan Deduction',
    expected: (45000 - 33795) * 0.09,
    tolerance: 0.5,
  },
  {
    domain: 'Finance & Tax',
    slug: 'uk-take-home-pay-calculator',
    formulaLabel: '2026-27 Scottish Income Tax 6-band Starter/Basic widths (GOV.UK scottish-income-tax fix)',
    sourceMethod: 'GOV.UK scottish-income-tax 2026-27 at £50,000 gross (taxable £37,430): 3967×19% + 12989×20% + 14136×21% + 6338×42% = £8,982.05',
    inputs: { grossAnnualSalary: 50000, ukRegion: 'scotland', pensionContribPct: 0, studentLoanPlan: 'none' },
    secondaryLabel: 'UK Income Tax (PAYE)',
    expected: 3967 * 0.19 + (16956 - 3967) * 0.2 + (31092 - 16956) * 0.21 + (37430 - 31092) * 0.42,
    tolerance: 1,
  },
  {
    domain: 'Finance & Tax',
    slug: 'uk-dividend-vs-salary-tax-calculator',
    formulaLabel: '2026-27 UK Dividend Tax (10.75%/35.75%/39.35%, £500 allowance) + Employer NI (15% > £5,000)',
    sourceMethod: 'GOV.UK tax-on-dividends + rates-and-thresholds-for-employers-2026-to-2027: £90k profit, £12,570 salary -> empNI=(12570-5000)*0.15=1135.50',
    inputs: { companyProfitBeforeSalary: 90000, directorSalary: 12570, extractAllAfterTaxProfit: 'yes' },
    secondaryLabel: 'Employer NI (15% > £5,000)',
    expected: (12570 - 5000) * 0.15,
    tolerance: 0.5,
  },
  // --- FINAL-3C (H1) & FINAL-3B (G1) permanent regression checks ---
  {
    domain: 'Engineering & Science',
    slug: 'audio-video-bitrate-file-size-calculator',
    formulaLabel: 'Binary GiB = decimal bytes / 1024^3 (not decimal MB / 1024)',
    sourceMethod: 'IEC 80000-13: (12000+320)*1000*5400/8 = 8,316,000,000 B -> / 1024^3 = 7.7449 GiB (~7.75 GiB)',
    inputs: { videoKbps: 12000, audioKbps: 320, durationMin: 90 },
    secondaryLabel: 'Binary Size (GiB)',
    expected: (12320 * 1000 * 90 * 60) / (8 * 1024 ** 3),
    tolerance: 0.02,
  },
  {
    domain: 'Engineering & Science',
    slug: 'audio-video-bitrate-file-size-calculator',
    formulaLabel: 'Decimal GB = decimal bytes / 1e9',
    sourceMethod: 'SI decimal bytes: 8,316,000,000 B / 1e9 = 8.316 GB (~8.32 GB)',
    inputs: { videoKbps: 12000, audioKbps: 320, durationMin: 90 },
    expected: 8.32,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'data-storage-converter',
    formulaLabel: 'IEC 1024-basis Terabytes labeled TiB (not TB)',
    sourceMethod: 'IEC 80000-13: 100 GiB / 1024 = 0.097656 TiB',
    inputs: { val: 100, unit: 'gb', standard: '1024' },
    secondaryLabel: 'Terabytes / Petabytes',
    expected: 'TiB',
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'scientific-notation-sig-fig-calculator',
    formulaLabel: 'Normalized scientific notation for 0.00045678 (3 sig figs)',
    sourceMethod: 'IEEE/NIST: 0.00045678 rounded to 3 sig figs = 4.57e-4',
    inputs: { numberInput: 0.00045678, sigFigs: 3 },
    expected: '4.57',
  },
  {
    domain: 'Tax & Business',
    slug: 'saas-rule-of-40-calculator',
    formulaLabel: 'SaaS Rule of 40 baseline ($8M -> $11.2M ARR = 40% growth + 6% margin = 46%)',
    sourceMethod: 'Rule of 40: (11.2 - 8.0)/8.0 * 100 + 6 = 46%',
    inputs: { priorQuarterArr: 8000000, currentArr: 11200000, fcfMarginPct: 6, priorQuarterSmSpend: 3200000 },
    expected: 46,
    tolerance: 0.01,
  },
  {
    domain: 'Tax & Business',
    slug: 'saas-rule-of-40-calculator',
    formulaLabel: 'SaaS Rule of 40 perturbed ($10M -> $11.2M ARR = 12% growth + 6% margin = 18%)',
    sourceMethod: 'Rule of 40: (11.2 - 10.0)/10.0 * 100 + 6 = 18%',
    inputs: { priorQuarterArr: 10000000, currentArr: 11200000, fcfMarginPct: 6, priorQuarterSmSpend: 3200000 },
    expected: 18,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'rack-power-pdu-circuit-load-calculator',
    formulaLabel: 'Rack PDU current draw with PF = 0.96',
    sourceMethod: 'AC single-phase apparent current: I = W / (V * PF) = 2800 / (208 * 0.96) = 14.0224 A',
    inputs: { serverWatts: 2800, voltage: '208', breakerAmps: 30, powerFactor: 0.96 },
    expected: 2800 / (208 * 0.96),
    tolerance: 0.02,
  },
  {
    domain: 'Engineering & Science',
    slug: 'rack-power-pdu-circuit-load-calculator',
    formulaLabel: 'Rack PDU current draw with unity PF = 1.0',
    sourceMethod: 'AC single-phase resistive current: I = 2800 / 208 = 13.4615 A',
    inputs: { serverWatts: 2800, voltage: '208', breakerAmps: 30, powerFactor: 1.0 },
    expected: 2800 / 208,
    tolerance: 0.02,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'brahmagupta-cyclic-quadrilateral-area-circumradius-calculator',
    formulaLabel: 'Brahmagupta area for cyclic quad (7, 10, 8, 5)',
    sourceMethod: 's = 15; K = sqrt((15-7)(15-10)(15-8)(15-5)) = sqrt(8*5*7*10) = sqrt(2800) = 52.9150',
    inputs: { a: 7, b: 10, c: 8, d: 5 },
    expected: Math.sqrt(2800),
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'enzyme-activity-katal-iu-unit-mol-s-converter',
    formulaLabel: '120 IU -> 2000 nkat primary & non-zero scientific notation kat secondary',
    sourceMethod: 'SI/IUPAC: 1 kat = 6e7 U -> 120 U = 2.0e-6 kat = 2000 nkat',
    inputs: { amount: 120, from: 'iu', to: 'nkat' },
    secondaryLabel: 'Katal (kat = mol/s)',
    expected: 'e-6',
  },
  {
    domain: 'Engineering & Science',
    slug: 'permeability-darcy-millidarcy-m2-hydraulic-converter',
    formulaLabel: 'Small Darcy -> m² uses scientific notation (never rounds to 0)',
    sourceMethod: 'ISO/SPE: 1 Darcy = 9.869233e-13 m²',
    inputs: { amount: 250, from: 'mdarcy', to: 'm2' },
    expected: 'e-',
  },
  {
    domain: 'Engineering & Science',
    slug: 'wear-rate-mm3-nm-cm3-kwh-converter',
    formulaLabel: 'Tribology wear rate: 0.05 mm³/(N·m) = 180 cm³/(kW·h)',
    sourceMethod: '1 mm³/J = 3.6e6 mm³/kWh = 3,600 cm³/(kW·h) -> 0.05 * 3600 = 180',
    inputs: { amount: 0.05, from: 'mm3nm', to: 'cm3kwh' },
    expected: 180,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'social-security-breakeven-calculator',
    formulaLabel: 'Social Security undiscounted (0% COLA) break-even age 62 vs 70 = 80.4',
    sourceMethod: 'SSA: 70 + (96 * 0.70) / (1.24 - 0.70) = 80.37 yrs (~80.4), independent of PIA',
    inputs: { piaMonthly: 2600, earlyAge: 62, lateAge: 70, colaPct: 2.5 },
    secondaryLabel: 'Undiscounted (0% COLA) Breakeven',
    expected: 80.4,
    tolerance: 0.15,
  },
  {
    domain: 'Engineering & Science',
    slug: 'isochron-rb-sr-k-ar-geochronology-rock-age-calculator',
    formulaLabel: 'Rb-Sr default ratio 0.05 yields plausible terrestrial age (~3.491 Gyr < 4.54 Gyr)',
    sourceMethod: 't = ln(1 + 0.05) / 1.3972e-11 = 3.491 Gyr',
    inputs: { system: 'rb87', daughterParentRatio: 0.05 },
    expected: 3.491,
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'solar-charge-controller-mppt-sizing-calculator',
    formulaLabel: 'MPPT sizing default 1200W / 24V × 1.25 = 62.5 A -> ceil 63 A',
    sourceMethod: 'NEC 690.8 125% continuous sizing: ceil((1200/24)*1.25) = 63 A',
    inputs: { arrayWatts: 1200, battVolts: 24, stringVoc: 88, minTempC: -15, safetyFactor: 1.25, tempCoeffPct: -0.35 },
    expected: 63,
    tolerance: 0.001,
  },
  {
    domain: 'Engineering & Science',
    slug: 'solar-charge-controller-mppt-sizing-calculator',
    formulaLabel: 'MPPT sizing cold Voc @ -15°C (β = -0.35%/°C) = 100.3 V',
    sourceMethod: '88 * (1 + (-0.0035) * (-15 - 25)) = 88 * 1.14 = 100.32 V',
    inputs: { arrayWatts: 1200, battVolts: 24, stringVoc: 88, minTempC: -15, safetyFactor: 1.25, tempCoeffPct: -0.35 },
    secondaryLabel: 'Cold-Adjusted Max Voc (@ -15°C)',
    expected: 100.3,
    tolerance: 0.1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'solar-charge-controller-mppt-sizing-calculator',
    formulaLabel: 'MPPT sizing SF=1.1 avoids IEEE-754 float ceil bug (55 A, not 56 A)',
    sourceMethod: '(1200/24)*1.1 = 55.0 exactly -> ceil = 55 A',
    inputs: { arrayWatts: 1200, battVolts: 24, stringVoc: 88, minTempC: -15, safetyFactor: 1.1, tempCoeffPct: -0.35 },
    expected: 55,
    tolerance: 0.001,
  },
  {
    domain: 'Engineering & Science',
    slug: 'tile-thin-set-mortar-grout-coverage-calculator',
    formulaLabel: 'Tile grout coverage: 180 ft², 12" tile, 3/8" thick, 1/8" joint + 10% waste = 12.9 lb',
    sourceMethod: '180 * (2*0.125/12) * (0.375/12) * 100 * 1.1 = 12.89 lb (fixed /12 in-to-ft factor)',
    inputs: { areaSqFt: 180, tileIn: 12, tileThickIn: 0.375, jointIn: 0.125 },
    expected: 12.9,
    tolerance: 0.1,
  },
  // --- J2 permanent regression tests ---
  {
    domain: 'Health & Clinical',
    slug: 'aminoglycoside-dosing-weight-hartford-nomogram-calculator',
    formulaLabel: 'Hartford nomogram AdjBW (>120% IBW threshold): male 175cm (IBW 70.5 kg), 105kg -> AdjBW 84.3kg × 7 = 590 mg',
    sourceMethod: 'IBW=50+2.3*(175/2.54-60)=70.47; 105>1.2*70.47 -> DW=70.47+0.4*(105-70.47)=84.28; 84.28*7=590 mg',
    inputs: { sex: 'male', heightCm: 175, weightKg: 105, mgPerKg: 7 },
    expected: 590,
    tolerance: 1,
  },
  {
    domain: 'Health & Clinical',
    slug: 'aminoglycoside-dosing-weight-hartford-nomogram-calculator',
    formulaLabel: 'Hartford nomogram 120%-125% boundary: male 175cm (IBW 70.47), 86 kg (>1.20×IBW=84.57) uses AdjBW 76.68 kg',
    sourceMethod: 'Tests 1.20×IBW threshold (not 1.25×): 86 > 84.57 -> DW = 70.47+0.4*(86-70.47)=76.68 kg -> 76.68*7 = 537 mg',
    inputs: { sex: 'male', heightCm: 175, weightKg: 86, mgPerKg: 7 },
    expected: 537,
    tolerance: 1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'sauna-heater-kw-room-volume-glass-allowance-calculator',
    formulaLabel: 'Sauna heater sizing: 7×6×7 ft + 18 ft² glass -> V_eff=366 ft³ (10.36 m³), raw 9.42 kW -> 10.5 kW',
    sourceMethod: '(294 + 4*18)*0.02831685 / 1.1 = 9.42 kW -> next commercial step 10.5 kW',
    inputs: { lenFt: 7, widFt: 6, hgtFt: 7, glassSqFt: 18 },
    expected: 10.5,
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'ups-battery-runtime-va-watts-calculator',
    formulaLabel: 'UPS battery runtime: 24V × 9Ah × 88% / 300W × 60 × 0.85 Peukert = 32.3 min',
    sourceMethod: '(216 * 0.88 / 300) * 60 * 0.85 = 32.3136 min',
    inputs: { loadWatts: 300, upsVa: 1500, batVoltage: 24, batAh: 9, effPct: 88 },
    expected: 32.3,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'coast-fi-milestone-age-target-calculator',
    formulaLabel: 'Coast FI target (4% fixed SWR): $72,000 / 0.04 / 1.055^30 = $361,159',
    sourceMethod: '1800000 / Math.pow(1.055, 30) = 361159.40',
    inputs: { currentAge: 32, retireAge: 62, retireSpend: 72000, realReturnPct: 5.5, currentInvested: 280000 },
    expected: 361159,
    tolerance: 5,
  },
  {
    domain: 'Engineering & Science',
    slug: 'gaming-pc-psu-wattage-efficiency-cost-calculator',
    formulaLabel: 'Gaming PC PSU sizing: (170+320+85)/0.70 = 821.4 W -> ceil to 50W step = 850 W',
    sourceMethod: 'Math.ceil((575 / 0.70) / 50) * 50 = 850',
    inputs: { cpuW: 170, gpuW: 320, drivesFansW: 85, targetLoadPct: 70 },
    expected: 850,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'break-even-calculator',
    formulaLabel: 'Break-even target profit secondary: ceil((24000 + 9000) / (80 - 35)) = 734 units',
    sourceMethod: 'Math.ceil(33000 / 45) = 734 units for $9,000 profit',
    inputs: { fixed: 24000, price: 80, varCost: 35, targetProfit: 9000 },
    secondaryLabel: 'Units for $9,000 Profit',
    expected: 734,
    tolerance: 0.1,
  },
  // --- K1 permanent independent formula & editorial alignment tests ---
  {
    domain: 'Health & Clinical',
    slug: 'step-count-calories-distance-calculator',
    formulaLabel: 'Step count active calories: 10000 steps × 175cm*0.414/100 / 1000 * 75kg * 0.65 = 353 kcal',
    sourceMethod: 'distKm = 7.245; 7.245 * 75 * 0.65 = 353.19 -> 353 kcal (aligned formula)',
    inputs: { steps: 10000, heightCm: 175, weightKg: 75 },
    secondaryLabel: 'Est. Walking Active Calories',
    expected: 353,
    tolerance: 1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'fiber-optic-link-loss-attenuation-budget-calculator',
    formulaLabel: 'Fiber link budget: 12km×0.35 + 3×0.1 + 4×0.5 = 6.5 dB',
    sourceMethod: '4.2 + 0.3 + 2.0 = 6.5 dB',
    inputs: { distKm: 12, attenDbKm: 0.35, connectors: 4, splices: 3, txBudgetDb: 14 },
    expected: 6.5,
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'ev-road-trip-charging-stop-time-cost-calculator',
    formulaLabel: 'EV trip stops & charging minutes: 480mi/3.3 - 0.85×75 = 81.7 kWh enroute -> 41 min @ 120kW',
    sourceMethod: 'enroute = 145.45 - 63.75 = 81.70 kWh; 81.70 / 120 * 60 = 40.85 -> 41 min',
    inputs: { tripMiles: 480, miPerKwh: 3.3, battKwh: 75, fastKw: 120, dcRate: 0.42 },
    expected: 41,
    tolerance: 1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'sous-vide-meat-thickness-pasteurization-core-time-calculator',
    formulaLabel: 'Sous vide cylinder shape factor 0.55: 38mm cyl fridge = 1.75*(38/25)^1.85*0.55 = 2.09 -> 2.1 hr',
    sourceMethod: '1.75 * Math.pow(38/25, 1.85) * 0.55 = 2.09 hr',
    inputs: { thickMm: 38, shape: 'cyl', startState: 'fridge' },
    expected: 2.1,
    tolerance: 0.05,
  },
  {
    domain: 'Engineering & Science',
    slug: 'lipo-drone-flight-time-hover-amp-draw-c-rating-calculator',
    formulaLabel: 'LiPo drone flight time uses dynamic Usable_DoD%: 4500mAh × 70% / 18A × 60 = 10.5 min',
    sourceMethod: '4.5 * 0.70 / 18 * 60 = 10.5 min (not hardcoded 0.80)',
    inputs: { packMah: 4500, cRating: 45, hoverAmps: 18, usablePct: 70 },
    expected: 10.5,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'roth-conversion-ladder-tax-breakeven-calculator',
    formulaLabel: 'Roth conversion net advantage w/ 15% outside tax drag: $50k @ 7.5% 20yr 22%->24% = $13,114',
    sourceMethod: '50000*1.075^20 - 11000*(1+0.85*0.075)^20 - 50000*1.075^20*(1-0.24) = 13114',
    inputs: { convertAmount: 50000, currTaxPct: 22, futureTaxPct: 24, returnPct: 7.5, years: 20 },
    expected: 13114,
    tolerance: 5,
  },
  {
    domain: 'Financial',
    slug: 'sequence-of-returns-risk-retirement-stress-calculator',
    formulaLabel: 'Sequence of returns shock preserves $927,942 after Year 2 (-22%, -12% w/ 2.5% inflation draw)',
    sourceMethod: 'Yr1=(1500000-64000)*0.78=1120080; Yr2=(1120080-65600)*0.88=927942.4',
    inputs: { portfolio: 1500000, yr1Draw: 64000, yr1ShockPct: -22, yr2ShockPct: -12, steadyReturnPct: 7.5 },
    secondaryLabel: 'Portfolio Value After Year-2 Shock',
    expected: 927942,
    tolerance: 5,
  },
  {
    domain: 'Financial',
    slug: 'japan-shohi-zei-consumption-tax-invoice-calculator',
    formulaLabel: 'Japan consumption tax transitional credit uses nonQualCreditPct input (80% -> ¥824,000 due)',
    sourceMethod: 'output=1,440,000; input=770,000*0.80=616,000; 1440000-616000=824000',
    inputs: { stdSales: 12000000, redSales: 3000000, stdPurchases: 6500000, redPurchases: 1500000, nonQualCreditPct: 80 },
    secondaryLabel: 'If Non-Qualified (80% Transitional Credit)',
    expected: 824000,
    tolerance: 5,
  },
  {
    domain: 'Financial',
    slug: 'japan-housing-loan-flat35-deduction-calculator',
    formulaLabel: 'Japan Flat35 Yr1 0.7% housing tax credit = min(0.975×45M, 45M) × 0.007 = ¥307,125',
    sourceMethod: '45000000 * 0.975 * 0.007 = 307125',
    inputs: { loanYen: 45, ratePct: 1.85, years: 35, capYen: 45 },
    secondaryLabel: 'Year-1 0.7% Housing Tax Credit',
    expected: 307125,
    tolerance: 5,
  },
  {
    domain: 'Health & Clinical',
    slug: 'rucking-calorie-pandolf-load-carriage-calculator',
    formulaLabel: 'Pandolf rucking burn: 80kg + 20kg pack @ 5.2 km/h 4% grade 1.2 terrain for 60 min = 645 kcal',
    sourceMethod: 'V=5.2/3.6=1.444 m/s; M=750.8W * 0.01433 * 60 = 645 kcal',
    inputs: { bodyKg: 80, loadKg: 20, speedKmh: 5.2, gradePct: 4, terrain: '1.2', minutes: 60 },
    expected: 645,
    tolerance: 3,
  },
  {
    domain: 'Health & Clinical',
    slug: 'metabolic-age-phenotypic-bmr-comparison-calculator',
    formulaLabel: 'Metabolic age: 42yo M 78kg 176cm RHR=58 BF=17% -> 30.4 years',
    sourceMethod: '42 - (1768.25 - 1675)/12 + 0.35*(58-68) + 0.3*(17-18) = 30.43',
    inputs: { age: 42, sex: 'male', wtKg: 78, htCm: 176, rhr: 58, bfPct: 17 },
    expected: 30.4,
    tolerance: 0.2,
  },
  {
    domain: 'Financial',
    slug: 'dropshipping-3pl-pick-pack-margin-calculator',
    formulaLabel: 'Dropshipping 3PL margin incl 2.9%+$0.30 card fee: $64*(1-0.08)-18-4.5-7.2-(0.029*64+0.3) = $27.02',
    sourceMethod: '58.88 - 29.70 - 2.156 = 27.024 -> 27.02',
    inputs: { price: 64, cogs: 18, pickPack: 4.5, outboundShip: 7.2, returnPct: 8 },
    expected: 27.02,
    tolerance: 0.02,
  },
  {
    domain: 'Engineering & Science',
    slug: 'radiant-floor-hydronic-pex-loop-length-btu-calculator',
    formulaLabel: 'Radiant floor PEX length w/ 12% leaders: (640*12/8)*1.12 = 1075 ft -> 4 loops (<=280ft)',
    sourceMethod: '960 * 1.12 = 1075.2 -> 1075 ft',
    inputs: { areaSqft: 640, spacingIn: 8, btuPerSqft: 25, deltaTF: 12 },
    expected: 1075,
    tolerance: 1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'concrete-stairs-steps-rise-run-cubic-yards-calculator',
    formulaLabel: 'Concrete stairs 4 steps 48"W 7.25"R 11"T + 36" landing = 1.89 yd³',
    sourceMethod: '4*(Sum1..4=10*7.25*11 + 4*7.25*36)/1728 / 27 = 1.893 yd³',
    inputs: { steps: 4, widthIn: 48, riseIn: 7.25, runIn: 11, landingIn: 36 },
    expected: 1.89,
    tolerance: 0.02,
  },
  {
    domain: 'Engineering & Science',
    slug: 'drywall-sheetrock-estimator-calculator',
    formulaLabel: 'Drywall joint compound: 771 net ft² × 0.053 gal/ft² = 40.9 gal',
    sourceMethod: '64*9 + 240 - 45 = 771 ft²; 771 * 0.053 = 40.863 -> 40.9 gal',
    inputs: { roomPerimeterFt: 64, wallHeightFt: 9, ceilingAreaSqFt: 240, openingsSqFt: 45, sheetSqFt: '32', wastePct: 10 },
    secondaryLabel: 'Joint Compound Needed',
    expected: 40.9,
    tolerance: 0.2,
  },
  {
    domain: 'Engineering & Science',
    slug: 'wallpaper-rolls-pattern-repeat-calculator',
    formulaLabel: 'Wallpaper rolls w/ 18" repeat (1.5 ft) + 4" trim (0.333 ft): ceil(ceil(42*12/20.5)/floor(33/10.833)) = 9',
    sourceMethod: 'drop=9+1.5+0.333=10.833 ft -> 3/roll; strips=ceil(504/20.5)=25; ceil(25/3)=9',
    inputs: { wallWidthFt: 42, wallHeightFt: 9, rollWidthIn: 20.5, rollLengthFt: 33, repeatIn: 18 },
    expected: 9,
    tolerance: 0.1,
  },
  {
    domain: 'Engineering & Science',
    slug: 'pool-volume-chlorine-chemical-calculator',
    formulaLabel: 'Pool liquid chlorine (+3 ppm in 19,150 gal): (19.15)*3*1.3 = 74.7 fl oz',
    sourceMethod: '(32*16*5*7.48052 / 1000) * 3 * 1.3 = 74.685 -> 74.7 fl oz',
    inputs: { lengthFt: 32, widthFt: 16, shallowFt: 3.5, deepFt: 6.5, targetPpmBoost: 3 },
    secondaryLabel: '10% Liquid Chlorine',
    expected: 74.7,
    tolerance: 0.2,
  },
  {
    domain: 'Financial',
    slug: 'contractor-vs-w2-employee-rate-calculator',
    formulaLabel: '1099 equivalent rate over (260-25)*8=1880 hrs: (110000+18000+8415+3500)/1880 = $74.42/hr',
    sourceMethod: '139915 / 1880 = 74.4228 -> 74.42',
    inputs: { w2Salary: 110000, annualBenefits: 18000, paidDaysOff: 25, overheadAnnual: 3500 },
    expected: 74.42,
    tolerance: 0.05,
  },
  {
    domain: 'Financial',
    slug: 'reverse-mortgage-hecm-calculator',
    formulaLabel: 'HECM net proceeds: min(550000,1209750)*PLF(72,6.25%)=0.475 -> 261250-85000-18500 = $157,750',
    sourceMethod: 'PLF = 0.42+0.0085*10-0.04*0.75 = 0.475; 550000*0.475 - 103500 = 157750',
    inputs: { homeValue: 550000, youngestAge: 72, existingMortgage: 85000, expectedRatePct: 6.25, upfrontFees: 18500 },
    expected: 157750,
    tolerance: 5,
  },
  {
    domain: 'Financial',
    slug: 'kiwisaver-retirement-projection-calculator',
    formulaLabel: 'KiwiSaver annual combined inflow w/ 17.5% ESCT & $260.72 govt credit = NZ$6,115.10',
    sourceMethod: '85000*0.04 + 85000*0.035*0.825 + 260.72 = 3400 + 2454.375 + 260.72 = 6115.10',
    inputs: { currentBalance: 35000, salary: 85000, employeeRatePct: 4, employerRatePct: 3.5, years: 25, netReturnPct: 5.5 },
    secondaryLabel: 'Annual Combined Inflow',
    expected: 6115.1,
    tolerance: 0.5,
  },
  {
    domain: 'Engineering & Science',
    slug: 'tile-flooring-calculator',
    formulaLabel: 'Tile grout lb: [(24+12)/(24*12)]*0.125*0.375*(100/12)*211.2*1.1 = 11.3 lb',
    sourceMethod: '0.125 * 0.125 * 0.375 * (100/12) * 211.2 * 1.1 = 11.34 -> 11.3 lb',
    inputs: { roomLengthFt: 16, roomWidthFt: 12, tileLengthIn: 24, tileWidthIn: 12, patternWastePct: '10', boxCoverageSqFt: 15, groutJointIn: 0.125 },
    secondaryLabel: 'Estimated Grout Weight',
    expected: 11.3,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'sole-prop-vs-llc-s-corp-se-tax-savings-calculator',
    formulaLabel: 'S-Corp vs Sole Prop w/ $184,500 SS cap: profit $250k (SE tax base $230,875 capped at $184.5k)',
    sourceMethod: 'sole=184500*0.124+230875*0.029=29573.38; scorp(85k)=13005; net=29573.38-13005-3200=13368',
    inputs: { netProfit: 250000, reasonableSalary: 85000, sCorpAdminCost: 3200 },
    expected: 13368,
    tolerance: 5,
  },
  {
    domain: 'Financial',
    slug: 'fha-mortgage-mip-calculator',
    formulaLabel: 'FHA MIP monthly total: 380k 3.5% down 6% 30yr 0.55% MIP -> $2,405.10/mo',
    sourceMethod: 'Base=366700; Financed=373117.25; PI=2237.03; MIP=168.07; Sum=2405.10',
    inputs: { homePrice: 380000, downPaymentPct: 3.5, aprPct: 6, termYears: 30, annualMipPct: 0.55 },
    expected: 2405.1,
    tolerance: 0.1,
  },
  {
    domain: 'Financial',
    slug: 'australian-fhss-super-calculator',
    formulaLabel: 'Australia FHSS release: $15k/yr × 3yr @ 15% tax + 7.1% SIC, released at MTR 32%−30%=2% -> A$43,064.29',
    sourceMethod: 'eligible=12750*(1.071+1.071^2+1.071^3)=43943.15; *0.98 = 43064.29',
    inputs: { annualVoluntaryContrib: 15000, years: 3, marginalRatePct: 32, sicRatePct: 7.1 },
    expected: 43064.29,
    tolerance: 1,
  },
  {
    domain: 'Financial',
    slug: 'mortgage-recast-lump-sum-payment-reduction-calculator',
    formulaLabel: 'Mortgage recast net lifetime interest saved deducts recastFee ($61,532 - $300 = $61,232)',
    sourceMethod: '360k->300k @ 6.25% 26yr: delta interest - 300 = 61232',
    inputs: { currentBalance: 360000, ratePct: 6.25, remainingYears: 26, lumpSum: 60000, recastFee: 300 },
    secondaryLabel: 'Remaining Lifetime Interest Saved',
    expected: 61232,
    tolerance: 5,
  },
  {
    domain: 'Financial',
    slug: 'cost-of-living-comparison-calculator',
    formulaLabel: 'Cost of living normalizes non-100 category weights by ΣWeight_j',
    sourceMethod: 'All weights=10 (sum 50): (10*145+10*120+10*115+10*110+10*115)/50=121 -> 85000*1.21=102850',
    inputs: {
      currentSalary: 85000, comparisonMode: 'weighted_categories',
      housingIndex: 145, groceriesIndex: 120, transportIndex: 115, utilitiesIndex: 110, otherIndex: 115,
      housingWeight: 10, groceriesWeight: 10, transportWeight: 10, utilitiesWeight: 10, otherWeight: 10,
    },
    expected: 102850,
    tolerance: 1,
  },
  {
    domain: 'Date & Time',
    slug: 'islamic-hijri-gregorian-umm-al-qura-converter',
    formulaLabel: 'Umm al-Qura calendar: 2025-06-26 Gregorian = 1447-01-01 Hijri',
    sourceMethod: 'Intl.DateTimeFormat islamic-umalqura matches 1 Muharram 1447 AH',
    inputs: { date: '2025-06-26' },
    expected: '1 Muharram 1447',
  },
  {
    domain: 'Financial',
    slug: 'salary-to-hourly-calculator',
    formulaLabel: 'Salary to hourly respects custom Weeks/Year (50 wks × 40 hrs = $37.50/hr, not fixed 52)',
    sourceMethod: '75000 / (40 * 50) = 37.50',
    inputs: { salary: 75000, hoursWeek: 40, weeksYear: 50 },
    expected: 37.5,
    tolerance: 0.01,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'z-score-calculator',
    formulaLabel: 'Sample-mean Z-score uses standard error σ/√n: (85 - 70) / (10 / √4) = 3.0',
    sourceMethod: '15 / (10 / 2) = 3.0',
    inputs: { rawScore: 85, mean: 70, sd: 10, sampleSize: 4 },
    expected: 3.0,
    tolerance: 0.001,
  },
  {
    domain: 'Financial',
    slug: 'investment-calculator',
    formulaLabel: 'Investment growth end-of-period timing omits (1+r) annuity-due factor: $267,227.56',
    sourceMethod: '25000*1.09^15 + 6000*((1.09^15-1)/0.09) = 91062.06 + 176165.49 = 267227.56',
    inputs: { starting: 25000, annualAdd: 6000, returnRate: 9, years: 15, timing: 'end', inflationRate: 0 },
    expected: 267227.56,
    tolerance: 1,
  },
  // HAND-FAQ-1 (3a): Home affordability 20% down / PMI threshold clamp label
  {
    domain: 'Financial',
    slug: 'home-affordability-dti-calculator',
    formulaLabel: 'Piecewise LTV solver caps home price at 5x down payment ($450,000) when 20% down / PMI threshold binds',
    sourceMethod: '5 * 90000 = 450000 when noPmiPrice > 450000 >= withPmiPrice',
    inputs: { annualGrossIncome: 135000, monthlyDebts: 650, downPaymentCash: 90000, mortgageRate: 6.5, loanTermYears: 30, propertyTaxRate: 1.2, homeInsuranceAnnual: 1800, hoaMonthly: 150, frontDtiPct: 28, backDtiPct: 36 },
    expected: '20% down / PMI threshold',
    secondaryLabel: 'Binding DTI Constraint',
  },
  {
    domain: 'Financial',
    slug: 'home-affordability-dti-calculator',
    formulaLabel: 'Unclamped high-down-payment scenario binds on Front-End DTI (28%)',
    sourceMethod: 'maxHousingBudget = min(0.28*11250, 0.36*11250-650) = 3150; 150000*5 = 750000 > noPmiPrice',
    inputs: { annualGrossIncome: 135000, monthlyDebts: 650, downPaymentCash: 150000, mortgageRate: 6.5, loanTermYears: 30, propertyTaxRate: 1.2, homeInsuranceAnnual: 1800, hoaMonthly: 150, frontDtiPct: 28, backDtiPct: 36 },
    expected: 'Front-End DTI (28%)',
    secondaryLabel: 'Binding DTI Constraint',
  },
  // HAND-FAQ-1 (3b): Net worth underwater real estate floored equity note + exact net worth
  {
    domain: 'Financial',
    slug: 'net-worth-calculator',
    formulaLabel: 'Underwater home ($210k vs $285k mortgage) yields $70,000 total net worth',
    sourceMethod: '(18000+145000+210000+17000) - (285000+18000+12000+5000) = 390000 - 320000 = 70000',
    inputs: { cashAndSavings: 18000, investmentsAndRetirement: 145000, realEstateValue: 210000, otherAssets: 17000, mortgageBalance: 285000, autoLoans: 18000, studentLoans: 12000, creditCardsAndOtherDebt: 5000 },
    expected: 70000,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'net-worth-calculator',
    formulaLabel: 'Underwater home equity floored at $0.00 with explicit negative-equity note',
    sourceMethod: 'max(0, 210000 - 285000) = 0 with unit note indicating -$75,000.00 included in Net Worth',
    inputs: { cashAndSavings: 18000, investmentsAndRetirement: 145000, realEstateValue: 210000, otherAssets: 17000, mortgageBalance: 285000, autoLoans: 18000, studentLoans: 12000, creditCardsAndOtherDebt: 5000 },
    expected: '$0.00',
    secondaryLabel: 'Net Home Equity',
    secondaryUnit: '-$75,000.00 included in Net Worth',
  },
  // HAND-FAQ-1 (3c): Mortgage payoff bi-weekly 26 half-payments = 13 full payments/yr
  {
    domain: 'Financial',
    slug: 'mortgage-payoff-extra-payment-calculator',
    formulaLabel: 'Bi-weekly mode (26 half-payments = 13 full payments/yr) scales monthly outflow by 13/12',
    sourceMethod: 'P&I(350000, 6.5%/12, 300) * (13/12) = 2363.2259 * 13/12 = 2560.16',
    inputs: { loanBalance: 350000, interestRate: 6.5, remainingYears: 25, extraMonthly: 0, annualLumpSum: 0, oneTimeLumpSum: 0, biweeklyMode: 'yes' },
    expected: (350000 * (0.065 / 12) / (1 - Math.pow(1 + 0.065 / 12, -300))) * (13 / 12),
    tolerance: 0.05,
    secondaryLabel: 'Effective Monthly Outflow',
  },
  // HAND-FAQ-1 (3d): A1C 7.8% classification switches cleanly to Diabetes Diagnostic Range
  {
    domain: 'Health & Clinical',
    slug: 'a1c-to-estimated-average-glucose-calculator',
    formulaLabel: 'eAG = 28.7 * A1C - 46.7 at 7.8% classifies as Diabetes Diagnostic Range (>= 6.5%)',
    sourceMethod: 'ADAG formula 28.7 * 7.8 - 46.7 = 177.16 mg/dL',
    inputs: { a1cPct: 7.8 },
    expected: 177.16,
    tolerance: 0.5,
    expectedPrimaryLabel: 'Diabetes Diagnostic Range',
  },
  // HAND-FAQ-1 (3e): Fence posts/pickets uses ceiling integer arithmetic (not square roots)
  {
    domain: 'Engineering & Science',
    slug: 'fence-posts-pickets-concrete-calculator',
    formulaLabel: 'Posts = ceil(160/8) + 1 = 21; Pickets = ceil((160*12/5.5)*1.05) = 367',
    sourceMethod: 'Discrete post & picket ceiling counts',
    inputs: { fenceLengthFt: 160, postSpacingFt: 8, picketWidthIn: 5.5, railsPerBay: 3, concreteBagsPerPost: 2 },
    expected: 21,
    tolerance: 0,
  },
  {
    domain: 'Engineering & Science',
    slug: 'fence-posts-pickets-concrete-calculator',
    formulaLabel: 'Pickets (+5% spare) = ceil((160*12/5.5)*1.05) = 367',
    sourceMethod: 'Discrete picket ceiling count with 5% spare allowance',
    inputs: { fenceLengthFt: 160, postSpacingFt: 8, picketWidthIn: 5.5, railsPerBay: 3, concreteBagsPerPost: 2 },
    expected: 367,
    tolerance: 0,
    secondaryLabel: 'Pickets (+5% spare)',
  },
  // =========================================================================
  // HAND-FAQ-2: 12 Top First-Batch Calculators Added for Independent Coverage
  // =========================================================================
  {
    domain: 'Financial',
    slug: 'mortgage-calculator',
    formulaLabel: 'PITI = P*r*(1+r)^n/((1+r)^n - 1) + Tax/12 + Ins/12',
    sourceMethod: 'Closed-form 30yr fixed amortization + monthly escrow taxes and insurance',
    inputs: {
      homePrice: 400000,
      downPayment: 80000,
      rate: 6.75,
      term: 30,
      taxRate: 1.2,
      insurance: 1200,
      pmiMode: 'auto',
      monthlyHoa: 0,
      extraMonthly: 0,
    },
    expected: (() => {
      const p = 320000;
      const r = 0.0675 / 12;
      const n = 360;
      const pi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return pi + (400000 * 0.012) / 12 + 1200 / 12;
    })(),
    tolerance: 0.05,
  },
  {
    domain: 'Financial',
    slug: 'loan-calculator',
    formulaLabel: 'M = P * r * (1+r)^n / ((1+r)^n - 1)',
    sourceMethod: 'Closed-form monthly level installment loan amortization',
    inputs: { principal: 25000, rate: 6.5, term: 5, paymentFreq: '12', extraMonthly: 0, originationFee: 0 },
    expected: (() => {
      const r = 0.065 / 12;
      const n = 60;
      return (25000 * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    })(),
    tolerance: 0.05,
  },
  {
    domain: 'Financial',
    slug: 'retirement-calculator',
    formulaLabel: 'Target = (Spend - SS) / SWR; Projected = P * (1 + r/12)^(12t)',
    sourceMethod: '4% safe withdrawal target and monthly compounded nest egg',
    inputs: {
      annualSpend: 60000,
      socialSecurity: 20000,
      currentSaved: 150000,
      yearsToRetire: 20,
      expectedReturnPct: 7,
      swrPct: 4,
      monthlyContrib: 0,
    },
    expected: (60000 - 20000) / 0.04,
    tolerance: 1,
  },
  {
    domain: 'Financial',
    slug: 'roi-calculator',
    formulaLabel: 'ROI = ((Final - (Cost + Additional)) / (Cost + Additional)) * 100',
    sourceMethod: 'Net return percentage over total invested capital',
    inputs: { cost: 10000, finalVal: 14500, years: 3, additionalCosts: 500 },
    expected: ((14500 - 10500) / 10500) * 100,
    tolerance: 0.02,
  },
  {
    domain: 'Financial',
    slug: 'car-loan-calculator',
    formulaLabel: 'M = P * r * (1+r)^n / ((1+r)^n - 1)',
    sourceMethod: 'Closed-form 60-month auto loan amortization on Financed Principal',
    inputs: { vehiclePrice: 32000, downPayment: 6000, apr: 5.9, termMonths: 60, tradeInValue: 0, salesTaxPct: 0, dealerFees: 0 },
    expected: (() => {
      const p = 32000 - 6000;
      const r = 0.059 / 12;
      const n = 60;
      return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    })(),
    tolerance: 0.05,
  },
  {
    domain: 'Financial',
    slug: '401k-calculator',
    formulaLabel: 'FV = P*(1+r)^n + PMT*((1+r)^n - 1)/r (with 8% contrib + 3% match)',
    sourceMethod: 'Closed-form monthly ordinary annuity FV with capped employer match',
    inputs: {
      salary: 85000,
      contribPct: 8,
      matchPct: 50,
      matchLimit: 6,
      currentBal: 45000,
      years: 25,
      returnRate: 7.5,
      salaryGrowthPct: 0,
      applyIrsCap: 'no',
    },
    expected: (() => {
      const r = 0.075 / 12;
      const n = 300;
      const pmt = (85000 * (0.08 + 0.06 * 0.5)) / 12;
      return 45000 * Math.pow(1 + r, n) + pmt * ((Math.pow(1 + r, n) - 1) / r);
    })(),
    tolerance: 1,
  },
  {
    domain: 'Financial',
    slug: 'student-loan-calculator',
    formulaLabel: 'M = P * r * (1+r)^n / ((1+r)^n - 1)',
    sourceMethod: 'Closed-form 10-year student loan monthly repayment',
    inputs: { loan_balance: 32000, interest_rate: 5.5, loan_term_years: 10, extraMonthly: 0 },
    expected: (() => {
      const r = 0.055 / 12;
      const n = 120;
      return (32000 * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    })(),
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'sales-tax-calculator',
    formulaLabel: 'Total = Price * (1 + Rate)',
    sourceMethod: 'Direct retail sales tax gross-up',
    inputs: { mode: 'add', price: 150, rate: 8.25 },
    expected: 150 * 1.0825,
    tolerance: 0.01,
  },
  {
    domain: 'Financial',
    slug: 'hourly-to-salary-calculator',
    formulaLabel: 'Annual = (Hourly * RegularHours + Hourly * OT_Mult * OT_Hours) * Weeks',
    sourceMethod: 'Exact annual gross wage with 1.5x overtime',
    inputs: { hourly: 35, hoursWeek: 40, weeksYear: 52, overtimeHours: 5, overtimeMult: 1.5 },
    expected: (35 * 40 + 35 * 1.5 * 5) * 52,
    tolerance: 0.05,
  },
  {
    domain: 'Tax & Business',
    slug: 'take-home-pay-calculator',
    formulaLabel: 'NetAnnual = Gross - (Gross - Pretax)*(Fed + State) - Gross*FICA - Pretax',
    sourceMethod: 'Monthly net take-home after pre-tax deductions, income tax, and FICA',
    inputs: { grossAnnual: 75000, fedTaxPct: 12, stateTaxPct: 5, ficaPct: 7.65, pretax: 300, payFrequency: 'biweekly', postTaxAnnual: 0 },
    expected: (75000 - (75000 - 3600) * 0.17 - 75000 * 0.0765 - 3600) / 12,
    tolerance: 0.05,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'discount-calculator',
    formulaLabel: 'Final = Price * (1 - d1) * (1 - d2) * (1 + tax)',
    sourceMethod: 'Sequential stacked discounts followed by sales tax',
    inputs: { original_price: 120, discount_pct: 20, second_discount_pct: 10, sales_tax_pct: 8 },
    expected: 120 * 0.8 * 0.9 * 1.08,
    tolerance: 0.02,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'tip-calculator',
    formulaLabel: 'PerPerson = (Bill + Tax + Bill * Tip%) / Guests',
    sourceMethod: 'Pre-tax tip calculation with equal split',
    inputs: { bill_amount: 95, tip_pct: 20, num_guests: 3, tax_amount: 0, roundMode: 'exact' },
    expected: (95 + 95 * 0.2) / 3,
    tolerance: 0.01,
  },
  // =========================================================================
  // 8. NEXT 12 INDEPENDENT TESTS (Math, Science, Geometry, Home-Tech)
  // =========================================================================
  {
    domain: 'Complex Math & Geometry',
    slug: 'fraction-calculator',
    formulaLabel: 'a/b + c/d = (ad + bc) / bd',
    sourceMethod: 'Exact rational addition (3/4 + 2/5 = 23/20 = 1.15)',
    inputs: { whole1: 0, num1: 3, den1: 4, op: '+', whole2: 0, num2: 2, den2: 5 },
    secondaryLabel: 'Decimal Value',
    expected: 3 / 4 + 2 / 5,
    tolerance: 1e-6,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'exponent-calculator',
    formulaLabel: 'x^y = 2.5^4',
    sourceMethod: 'Direct real exponentiation power rule',
    inputs: { base: 2.5, exp: 4 },
    expected: Math.pow(2.5, 4),
    tolerance: 1e-6,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'logarithm-calculator',
    formulaLabel: 'log_b(x) = ln(x) / ln(b)',
    sourceMethod: 'Change-of-base identity log_3(243) = 5',
    inputs: { x: 243, base: 3 },
    expected: Math.log(243) / Math.log(3),
    tolerance: 1e-6,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'quadratic-formula-calculator',
    formulaLabel: 'x = (-b ± √(b² - 4ac)) / (2a)',
    sourceMethod: 'Closed-form quadratic roots for 2x² - 7x + 3 = 0 (3 and 0.5)',
    inputs: { a: 2, b: -7, c: 3 },
    expected: (() => {
      const d = Math.sqrt((-7) * (-7) - 4 * 2 * 3);
      const r1 = (7 + d) / 4;
      const r2 = (7 - d) / 4;
      return `x₁ = ${r1}, x₂ = ${r2}`;
    })(),
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'system-of-equations-calculator',
    formulaLabel: 'Cramer 2×2: x = (c₁b₂ - c₂b₁)/D, y = (a₁c₂ - a₂c₁)/D',
    sourceMethod: 'Cramer determinant solution for 3x + 2y = 16, 5x - y = 18',
    inputs: { a1: 3, b1: 2, c1: 16, a2: 5, b2: -1, c2: 18 },
    expected: (() => {
      const D = 3 * -1 - 5 * 2;
      const x = (16 * -1 - 18 * 2) / D;
      const y = (3 * 18 - 5 * 16) / D;
      return `x = ${x}, y = ${y}`;
    })(),
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'matrix-calculator',
    formulaLabel: 'det(A) = a11(a22*a33 - a23*a32) - a12(a21*a33 - a23*a31) + a13(a21*a32 - a22*a31)',
    sourceMethod: 'Laplace cofactor determinant expansion of 3×3 matrix',
    inputs: { size: '3', a11: 2, a12: 1, a13: 3, a21: 0, a22: 4, a23: -1, a31: 5, a32: 2, a33: 1 },
    expected: 2 * (4 * 1 - -1 * 2) - 1 * (0 * 1 - -1 * 5) + 3 * (0 * 2 - 4 * 5),
    tolerance: 1e-6,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'gcd-lcm-prime-calculator',
    formulaLabel: 'Euclidean GCD(84, 126, 210)',
    sourceMethod: 'Iterated Euclidean algorithm across multi-integer list',
    inputs: { numbersList: '84, 126, 210' },
    expected: (() => {
      const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
      return [84, 126, 210].reduce((acc, v) => gcd(acc, v));
    })(),
    tolerance: 1e-6,
  },
  {
    domain: 'Engineering & Science',
    slug: 'ph-calculator',
    formulaLabel: 'pH = -log₁₀[H⁺]',
    sourceMethod: 'Sorensen hydrogen ion pH logarithmic definition ([H+] = 2.5e-5 M)',
    inputs: { inputMode: 'h_conc', hConc: 2.5e-5, phVal: 4, pohVal: 10, ohConc: 1e-10 },
    expected: -Math.log10(2.5e-5),
    tolerance: 0.005,
  },
  {
    domain: 'Engineering & Science',
    slug: 'kinetic-energy-calculator',
    formulaLabel: 'KE = 0.5 * m * v²',
    sourceMethod: 'Classical Newtonian translational kinetic energy (15 kg at 12 m/s)',
    inputs: { solveFor: 'ke', keInput: 9, mass: 15, velocity: 12 },
    expected: 0.5 * 15 * 12 * 12,
    tolerance: 1e-6,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'sphere-calculator',
    formulaLabel: 'V = (4/3) * π * r³',
    sourceMethod: 'Archimedean sphere volume (r = 7.5 cm)',
    inputs: { inputType: 'radius', radius: 7.5 },
    expected: (4 / 3) * Math.PI * Math.pow(7.5, 3),
    tolerance: 0.01,
  },
  {
    domain: 'Engineering & Science',
    slug: 'paint-calculator',
    formulaLabel: 'Cans = ceil(((2*(L+W)*H - Openings) * Coats) / Coverage)',
    sourceMethod: 'Architectural interior wall area paint gallon estimator',
    inputs: { lengthFt: 16, widthFt: 12, heightFt: 9, coats: 2, doorsWindows: 48, coveragePerGal: 350, includeCeiling: 'no' },
    expected: Math.ceil(((2 * (16 + 12) * 9 - 48) * 2) / 350),
    tolerance: 0,
  },
  {
    domain: 'Engineering & Science',
    slug: 'btu-hvac-calculator',
    formulaLabel: 'BTU/hr = 20 * Area * (Ceiling/8) * Climate * Insulation + Occ + Kitchen',
    sourceMethod: 'ASHRAE / ENERGY STAR residential cooling load sizing (2200 sq ft, 10 ft ceiling)',
    inputs: { areaUnit: 'sqft', floorArea: 2200, ceilingHeightFt: 10, climateZone: '1.2', insulationGrade: '0.88', occupants: 4, includeKitchen: 'yes', seer2: 16 },
    expected: 2200 * 20 * (10 / 8) * 1.2 * 0.88 + Math.max(0, 4 - 2) * 600 + 4000,
    tolerance: 1,
  },
  // =========================================================================
  // 8. RECENTLY COMPLETED MATH, STATISTICS & UTILITY CALCULATORS (5 checks)
  // =========================================================================
  {
    domain: 'Statistics & Probability',
    slug: 'geometric-mean-calculator',
    formulaLabel: 'GM = exp(Σln(xᵢ)/n)',
    sourceMethod: 'Independent geometric-mean identity: cube root of 2×8×32',
    inputs: { values: '2, 8, 32' },
    expected: 8,
    tolerance: 0.000001,
  },
  {
    domain: 'Statistics & Probability',
    slug: 'harmonic-mean-calculator',
    formulaLabel: 'HM = n / Σ(1/xᵢ)',
    sourceMethod: 'Independent harmonic-mean reciprocal identity for 30 and 60',
    inputs: { values: '30, 60' },
    expected: 40,
    tolerance: 0.000001,
  },
  {
    domain: 'Complex Math & Geometry',
    slug: 'aspect-ratio-calculator',
    formulaLabel: 'Normalized ratio = width/min(width,height) : height/min(width,height)',
    sourceMethod: 'Independent 1920×1080 normalization benchmark (16:9)',
    inputs: { width: 1920, height: 1080 },
    expected: 16 / 9,
    tolerance: 0.0001,
  },
  {
    domain: 'Engineering & Science',
    slug: 'fuel-cost-calculator',
    formulaLabel: 'Cost = distance × consumption / 100 × price per litre',
    sourceMethod: 'Independent trip fuel arithmetic: 350 km at 7.5 L/100 km and 2.15 per litre',
    inputs: { distance: 350, consumption: 7.5, price: 2.15, currency: 'SAR' },
    expected: 56.44,
    tolerance: 0.01,
    expectedPrimaryLabel: 'Estimated trip fuel cost',
  },
  {
    domain: 'Statistics & Probability',
    slug: 'relative-error-calculator',
    formulaLabel: 'Absolute percent error = |measured − reference| / |reference| × 100%',
    sourceMethod: 'Independent reference-error benchmark: |9.8−10|/10×100',
    inputs: { measured: 9.8, reference: 10 },
    expected: 2,
    tolerance: 0.000001,
    expectedPrimaryLabel: 'Absolute percent error',
  },

];

let passed = 0;
let failed = 0;
const domainStats = new Map<string, { pass: number; fail: number }>();
const failures: string[] = [];

for (const c of checks) {
  const spec = getCalculatorSpec(c.slug);
  const st = domainStats.get(c.domain) || { pass: 0, fail: 0 };
  if (!spec) {
    failed++;
    st.fail++;
    failures.push(`${c.slug}: spec not found`);
    domainStats.set(c.domain, st);
    continue;
  }

  const specKeys = new Set(spec.inputs.map(i => i.id));
  const unknownKeys = Object.keys(c.inputs).filter(k => !specKeys.has(k));
  if (unknownKeys.length > 0) {
    failed++;
    st.fail++;
    failures.push(`${c.slug}: unknown input keys [${unknownKeys.join(',')}] vs spec [${[...specKeys].join(',')}]`);
    domainStats.set(c.domain, st);
    continue;
  }
  const res = executeCalculatorSpec(spec, c.inputs);
  if (res.error || res.isError) {
    failed++;
    st.fail++;
    failures.push(`${c.slug}: engine error ${res.error}`);
    domainStats.set(c.domain, st);
    continue;
  }

  let actualDisplay = String(res.primaryOutput ?? res.primaryValue);
  if (c.primaryLabelPattern) {
    const lbl = String(res.primaryLabel ?? '');
    const m = lbl.match(new RegExp(c.primaryLabelPattern, 'i'));
    if (!m || !m[1]) {
      failed++;
      st.fail++;
      failures.push(`${c.slug}: primaryLabel "${lbl}" did not match /${c.primaryLabelPattern}/`);
      domainStats.set(c.domain, st);
      continue;
    }
    actualDisplay = m[1];
  } else if (c.secondaryLabel) {
    const sec = (res.secondaryOutputs || []).find((o: { label: string; value: unknown }) =>
      o.label.toLowerCase().includes(c.secondaryLabel!.toLowerCase())
    );
    if (!sec) {
      failed++;
      st.fail++;
      failures.push(`${c.slug}: secondary output matching "${c.secondaryLabel}" not found`);
      domainStats.set(c.domain, st);
      continue;
    }
    actualDisplay = String(sec.value);
  }
  let ok = false;
  if (typeof c.expected === 'number') {
    const num = parsePrimaryNumber(actualDisplay);
    const tol = c.tolerance ?? Math.max(0.01, Math.abs(c.expected) * 0.005);
    ok = Number.isFinite(num) && Math.abs(num - c.expected) <= tol;
    if (!ok) {
      failures.push(`${c.slug}: expected=${c.expected} (tol=${tol}), actual="${actualDisplay}" (parsed=${num})`);
    }
  } else {
    ok = actualDisplay.toLowerCase().includes(c.expected.toLowerCase());
    if (!ok) {
      failures.push(`${c.slug}: expected substring="${c.expected}", actual="${actualDisplay}"`);
    }
  }
  if (ok && c.expectedPrimaryLabel) {
    const actualLbl = String(res.primaryLabel ?? '');
    if (!actualLbl.toLowerCase().includes(c.expectedPrimaryLabel.toLowerCase())) {
      ok = false;
      failures.push(`${c.slug}: expected primaryLabel substring="${c.expectedPrimaryLabel}", actual="${actualLbl}"`);
    }
  }
  if (ok && c.secondaryUnit && c.secondaryLabel) {
    const sec = (res.secondaryOutputs || []).find((o: { label: string; unit?: string }) =>
      o.label.toLowerCase().includes(c.secondaryLabel!.toLowerCase())
    );
    const actualUnit = String(sec?.unit ?? '');
    if (!actualUnit.toLowerCase().includes(c.secondaryUnit.toLowerCase())) {
      ok = false;
      failures.push(`${c.slug}: expected secondaryUnit substring="${c.secondaryUnit}", actual="${actualUnit}"`);
    }
  }

  if (ok) {
    passed++;
    st.pass++;
  } else {
    failed++;
    st.fail++;
  }
  domainStats.set(c.domain, st);
}

const roundingCases: Array<[number, number, number, string]> = [
  [10.825, 2, 10.83, '10.83'],
  [6.625, 2, 6.63, '6.63'],
  [1.005, 2, 1.01, '1.01'],
  [2.675, 2, 2.68, '2.68'],
  [-10.825, 2, -10.83, '-10.83'],
  [-6.625, 2, -6.63, '-6.63'],
  [-1.005, 2, -1.01, '-1.01'],
  [-2.675, 2, -2.68, '-2.68'],
];
let roundingPassed = 0;
for (const [val, dec, expNum, expStr] of roundingCases) {
  const gotNum = roundHalfUp(val, dec);
  const gotStr = formatFixedHalfUp(val, dec);
  if (gotNum !== expNum || gotStr !== expStr) {
    failed++;
    failures.push(`roundHalfUp(${val}, ${dec}): expected ${expNum}/${expStr}, got ${gotNum}/${gotStr}`);
  } else {
    roundingPassed++;
  }
}

console.log(JSON.stringify({
  totalTested: checks.length,
  passed,
  failed,
  roundingBoundaryTests: `${roundingPassed}/${roundingCases.length}`,
  byDomain: Object.fromEntries(domainStats),
  failures,
}, null, 2));
if (failed > 0) process.exit(1);
