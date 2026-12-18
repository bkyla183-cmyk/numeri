import type { EditorialReference } from '../calculatorEditorial.ts';
import { Q3_SECOND_REFERENCES } from './q3SecondReferences.ts';

/**
 * P2 verified HTTP-200 topical reference rules (every URL live-checked HTTP 200 and cached in scripts/verified-ref-titles.json).
 * Used to replace overused generic fallbacks and give YMYL calculators a true .gov/.edu/standards reference.
 */
interface TopicRule {
  pattern: RegExp;
  ref: EditorialReference;
}

export const OVERUSED_GENERIC_URLS = new Set<string>([
  'https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm',
  'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets',
  'https://www.investor.gov/introduction-investing/glossary/compound-interest',
  'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
  'https://mathworld.wolfram.com/Polynomial.html',
]);

export const P2_HEALTH_RULES: TopicRule[] = [
  { pattern: /apgar/i, ref: { name: 'Apgar Score — MedlinePlus Medical Encyclopedia', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/ency/article/003402.htm', note: '1- and 5-minute newborn assessment; resuscitation is never delayed to obtain a score.' } },
  { pattern: /pediatric|child|infant|baby|dos(e|ing)|weight-based-drug|growth|ponderal/i, ref: { name: 'Medicines and Children — MedlinePlus', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/medicinesandchildren.html', note: 'Official safety guidance for pediatric medication dosing; confirm with product label or pharmacist.' } },
  { pattern: /a1c|hba1c|eag|glucose|homa-ir|insulin|blood-sugar|diabetes/i, ref: { name: 'The A1C Test & Diabetes — NIDDK', organization: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIH)', url: 'https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis/a1c-test', note: 'Clinical relationship between HbA1c percentage and estimated average glucose (eAG).' } },
  { pattern: /egfr|gfr|creatinine|cockcroft|kidney|renal|crcl/i, ref: { name: 'Estimated Glomerular Filtration Rate (eGFR) Calculators — NIDDK', organization: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIH)', url: 'https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/kidney-disease/laboratory-evaluation/glomerular-filtration-rate-calculators', note: 'NIH reference for kidney filtration estimation equations.' } },
  { pattern: /anion-gap|bicarb|acid-base|winters/i, ref: { name: 'Anion Gap Blood Test — MedlinePlus', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/lab-tests/anion-gap-blood-test/', note: 'Electrolyte gap calculation and clinical interpretation.' } },
  { pattern: /calcium|corrected-calcium/i, ref: { name: 'Calcium Blood Test — MedlinePlus', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/lab-tests/calcium-blood-test/', note: 'Albumin-corrected total serum calcium reference.' } },
  { pattern: /cholesterol|lipid|ldl|hdl|triglyceride|friedewald/i, ref: { name: 'Cholesterol Levels — MedlinePlus', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/lab-tests/cholesterol-levels/', note: 'Lipid panel ratio and non-HDL cholesterol reference.' } },
  { pattern: /osmol|sodium|hyponatrem|fluid|water|hydrat|electrolyte|iv-|drip|blood-volume|nadler/i, ref: { name: 'Fluid and Electrolyte Balance — MedlinePlus', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/fluidandelectrolytebalance.html', note: 'Clinical fluid, sodium, and electrolyte balance overview.' } },
  { pattern: /blood-pressure|map-|mean-arterial|pulse-pressure|hypertension/i, ref: { name: 'High Blood Pressure — NHLBI / NIH', organization: 'National Heart, Lung, and Blood Institute (NIH)', url: 'https://www.nhlbi.nih.gov/health/high-blood-pressure', note: 'Systolic, diastolic, and hemodynamic blood pressure guidelines.' } },
  { pattern: /protein|macro|carb|keto|calorie|tdee|bmr|mifflin|katch|harris|nutrition|diet|fiber|caffeine|glycemic|sodium-intake/i, ref: { name: 'DRI Calculator for Healthcare Professionals — USDA NAL', organization: 'U.S. Department of Agriculture (NAL)', url: 'https://www.nal.usda.gov/human-nutrition-and-food-safety/dri-calculator', note: 'Dietary Reference Intakes for energy, macronutrients, and daily protein/fluid targets.' } },
  { pattern: /vo2|pace|run|race|marathon|cycling|ftp|swim|one-rep|1rm|wilks|dots|lift|strength|rep-max|met-|calories-burned|exercise|training|hr-|heart-rate|karvonen|lactate|sport/i, ref: { name: 'Exercise and Physical Fitness — MedlinePlus', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/exerciseandphysicalfitness.html', note: 'NIH reference on aerobic conditioning, strength training, and exercise intensity.' } },
  { pattern: /pregnan|ovulat|due-date|gestation|conception|fertility|bishop|lmp|menstru/i, ref: { name: 'Pregnancy — MedlinePlus', organization: 'National Library of Medicine (NIH)', url: 'https://medlineplus.gov/pregnancy.html', note: 'NIH prenatal health, gestational age, and maternal care reference.' } },
  { pattern: /bmi|body-mass|body-fat|ideal-weight|lean-body|lean-muscle|waist|whr|whtr|bsa|body-surface|ponderal|ffmi|weight-loss|body-weight/i, ref: { name: 'About the Body Weight Planner — NIDDK / NIH', organization: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIH)', url: 'https://www.niddk.nih.gov/health-information/weight-management/body-weight-planner', note: 'NIH physiological modeling for body composition, weight balance, and energy expenditure.' } },
];

export const P2_HEALTH_FALLBACK: EditorialReference = {
  name: 'MedlinePlus Medical Tests & Clinical References',
  organization: 'National Library of Medicine (NIH)',
  url: 'https://medlineplus.gov/lab-tests/',
  note: 'Authoritative NIH clinical and health assessment reference.',
};

export const P2_FINANCE_RULES: TopicRule[] = [
  { pattern: /pmi|private-mortgage|ltv|loan-to-value/i, ref: { name: '12 U.S.C. § 4902 — Termination of Private Mortgage Insurance (HPA)', organization: 'Cornell Law School LII (U.S. Code)', url: 'https://www.law.cornell.edu/uscode/text/12/4902', note: 'Federal Homeowners Protection Act automatic PMI termination at 78% LTV (cancellation request at 80%).' } },
  { pattern: /1031-exchange/i, ref: { name: 'Like-Kind Exchanges — Real Estate Tax Tips', organization: 'Internal Revenue Service (IRS)', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips', note: 'IRC Section 1031 tax-deferred real estate exchange rules and identification timelines.' } },
  { pattern: /529-college/i, ref: { name: 'Topic No. 313, Qualified Tuition Programs (QTPs / 529 Plans)', organization: 'Internal Revenue Service (IRS)', url: 'https://www.irs.gov/taxtopics/tc313', note: 'Tax-advantaged qualified education savings plan rules.' } },
  { pattern: /credit-utilization/i, ref: { name: 'Credit Cards — CFPB', organization: 'Consumer Financial Protection Bureau (CFPB)', url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/', note: 'Consumer guidance on credit-card balances, repayment, and account management; utilization is a balance-to-limit ratio.' } },
  { pattern: /construction-to-permanent|construction-loan|draw-interest/i, ref: { name: 'B5-3.1-02, Conversion of Construction-to-Permanent Financing: Single-Closing Transactions', organization: 'Fannie Mae', url: 'https://guide-selling.fanniemae.com/sel/b5-3.1-02/conversion-construction-permanent-financing-single-closing-transactions', note: 'Fannie Mae guidance on construction loan draws, disbursement schedules, and conversion to permanent financing.' } },
  { pattern: /fx-forward|covered-interest-parity|currency-forward/i, ref: { name: 'The Global Financial Crisis and Offshore Dollar Markets — Appendix: Measuring the Foreign Exchange Basis', organization: 'Federal Reserve Bank of New York', url: 'https://www.newyorkfed.org/medialibrary/media/research/current_issues/ci15-6_appendix.pdf', note: 'Defines covered interest rate parity and the relation between domestic and foreign interest rates, spot exchange rates, and forward exchange rates.' } },
  { pattern: /t-bill|treasury-bill|treasury-repo|repo-/i, ref: { name: 'Treasury Bills — TreasuryDirect', organization: 'U.S. Department of the Treasury', url: 'https://www.treasurydirect.gov/marketable-securities/treasury-bills/', note: 'Official U.S. Treasury bill discount and investment yield conventions.' } },
  { pattern: /tips-|inflation-indexed|inflation-linked/i, ref: { name: 'TIPS (Treasury Inflation-Protected Securities) — TreasuryDirect', organization: 'U.S. Department of the Treasury', url: 'https://www.treasurydirect.gov/marketable-securities/tips/', note: 'CPI principal indexation and real yield rules for TIPS.' } },
  { pattern: /bond|ytm|yield|duration|convexity|coupon|muni|fixed-income|credit-spread/i, ref: { name: 'Bonds — FAQs | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/investment-products/bonds-or-fixed-income-products/bonds', note: 'SEC investor guide to bond pricing, yield to maturity, duration, and coupon cash flows.' } },
  { pattern: /annuity|payout|withdrawal|4-percent|fire|retirement|rmd|pension|bucket-strategy|sequence-of-returns/i, ref: { name: 'Annuities | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/investment-products/annuities', note: 'SEC overview of payout periods, income streams, and retirement distribution mechanics.' } },
  { pattern: /option|covered-call|black-scholes|put-call|iron-condor|straddle|greeks|intrinsic/i, ref: { name: 'Options | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/options', note: 'SEC glossary reference on option contracts, strike pricing, and risk.' } },
  { pattern: /margin-call|leverage|short-sell|buying-power|carry-trade/i, ref: { name: 'Margin | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/margin', note: 'SEC reference on margin requirements, maintenance equity, and leverage risk.' } },
  { pattern: /sharpe|sortino|capm|beta|alpha|treynor|portfolio|kelly|var-|value-at-risk|efficient-frontier|asset-allocation|rebalanc/i, ref: { name: 'Asset Allocation | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/asset-allocation', note: 'SEC investor reference on portfolio weighting, diversification, and risk-adjusted return.' } },
  { pattern: /dca|dollar-cost|mutual-fund|etf|expense-ratio|index-fund/i, ref: { name: 'Dollar Cost Averaging | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/dollar-cost-averaging', note: 'SEC glossary on periodic investing and average share cost.' } },
  { pattern: /npv|irr|present-value|dcf|discounted-cash|wacc|mirr|payback/i, ref: { name: 'Net Present Value | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/net-present-value', note: 'Time-value-of-money discounting and capital budgeting glossary reference.' } },
  { pattern: /isa-uk-savings/i, ref: { name: 'Individual Savings Accounts (ISAs): Overview - GOV.UK', organization: 'HM Revenue & Customs (GOV.UK)', url: 'https://www.gov.uk/individual-savings-accounts', note: 'Official UK £20,000 annual adult ISA subscription allowance and tax-free savings rules.' } },
  { pattern: /^(?!.*(?:isa-uk|^uk-|-uk-)).*(?:apy|apr|cd-|certificate-of-deposit|savings|emergency-fund|sinking-fund|money-market|high-yield|fdic)/i, ref: { name: 'Deposit Insurance | FDIC.gov', organization: 'Federal Deposit Insurance Corporation (FDIC)', url: 'https://www.fdic.gov/resources/deposit-insurance/', note: 'Federal deposit insurance coverage and banking account conventions.' } },
  { pattern: /reit|cap-rate|rental|brrrr|dscr|noi|cash-on-cash|real-estate/i, ref: { name: 'Real Estate Investment Trusts (REITs) & Property Metrics | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/real-estate-investment-trusts-reits', note: 'SEC reference for real estate income valuation and investment metrics.' } },
  { pattern: /mortgage|amortiz|buydown|refinanc|heloc|home-equity|closing-cost|earnest-money|down-payment|rent-vs-buy|escrow|arm-|biweekly|piti|ltv|fha|va-loan/i, ref: { name: 'Owning a Home & Mortgage Tools — CFPB', organization: 'Consumer Financial Protection Bureau (CFPB)', url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/', note: 'CFPB consumer guidance on mortgage applications, costs, payment structure, and loan comparisons.' } },
  { pattern: /4-percent-rule|safe-withdrawal|withdrawal-rate/i, ref: { name: 'Morningstar Retirement-Income Research: Safe Withdrawal Rates', organization: 'Morningstar', url: 'https://www.morningstar.com/retirement/morningstars-retirement-income-research-finding-your-safe-withdrawal-rate', note: 'Research on starting withdrawal rates and retirement time horizons; the 4% rule is a scenario assumption, not an assured outcome.' } },
  { pattern: /crypto-impermanent-loss|uniswap|amm/i, ref: { name: 'Understanding Returns — Uniswap Developers', organization: 'Uniswap', url: 'https://developers.uniswap.org/docs/protocols/v2/concepts/understanding-returns', note: 'Protocol explanation and formula for impermanent loss relative to holding the original token pair.' } },
  { pattern: /resp|cesg|registered-education-savings/i, ref: { name: 'Canada Education Savings Grant (CESG)', organization: 'Employment and Social Development Canada (ESDC)', url: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/registered-education-savings-plans-resps/canada-education-savings-programs-cesp/canada-education-savings-grant-cesg.html', note: 'Official grant contribution rates, eligibility, and lifetime maximums for eligible RESPs.' } },
  { pattern: /currency-converter/i, ref: { name: 'Foreign Exchange Rates — H.10', organization: 'Board of Governors of the Federal Reserve System', url: 'https://www.federalreserve.gov/releases/H10/', note: 'Official bilateral foreign exchange rate series for multiple currencies.' } },
  { pattern: /car-depreciation|vehicle-resale/i, ref: { name: 'How to Beat Car Depreciation', organization: 'Kelley Blue Book', url: 'https://www.kbb.com/car-advice/how-to-beat-car-depreciation/', note: 'Vehicle depreciation factors including age, mileage, condition, and market demand.' } },
  { pattern: /ev-vs-gas|electric-vehicle-cost/i, ref: { name: 'Vehicle Cost Calculator', organization: 'U.S. Department of Energy — Alternative Fuels Data Center', url: 'https://afdc.energy.gov/calc/', note: 'Government tool for comparing vehicle purchase, fuel, maintenance, and ownership costs.' } },
  { pattern: /isa-uk-savings/i, ref: { name: 'Individual Savings Accounts (ISAs): Overview — GOV.UK', organization: 'HM Revenue & Customs (GOV.UK)', url: 'https://www.gov.uk/individual-savings-accounts', note: 'Official ISA types, eligibility, annual subscription limits, and tax treatment.' } },
  { pattern: /australian-fhss|fhss/i, ref: { name: 'About the FHSS Scheme', organization: 'Australian Taxation Office (ATO)', url: 'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/withdrawing-and-using-your-super/early-access-to-super/first-home-super-saver-scheme/about-the-fhss-scheme', note: 'Official FHSS voluntary contribution and release rules for first-home buyers.' } },
  { pattern: /inflation|purchasing-power|real-rate|cpi|cola/i, ref: { name: 'Inflation | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/inflation', note: 'Purchasing-power erosion and nominal-to-real return conversion.' } },
  { pattern: /dividend|stock|eps|pe-ratio|p-e-|ev-ebitda|market-cap|buyback|split|drip/i, ref: { name: 'Capital Gains & Equity Returns | Investor.gov', organization: 'U.S. Securities and Exchange Commission (SEC)', url: 'https://www.investor.gov/introduction-investing/glossary/capital-gains', note: 'SEC glossary on equity valuation, distributions, and realized returns.' } },
  { pattern: /sba|7a|504|business-loan|commercial-loan|factoring|merchant-cash|equipment-loan|working-capital/i, ref: { name: '7(a) Loans for Small Business Capital — SBA', organization: 'U.S. Small Business Administration (SBA)', url: 'https://www.sba.gov/funding-programs/loans/7a-loans', note: 'Official SBA 7(a) eligibility, guaranty structure, and lender underwriting guidelines.' } },
];

export const P2_BUSINESS_RULES: TopicRule[] = [
  { pattern: /sba|7a|504|loan|dscr|debt|credit-line|factoring|interest-coverage/i, ref: { name: '7(a) Loans for Small Business Capital — SBA', organization: 'U.S. Small Business Administration (SBA)', url: 'https://www.sba.gov/funding-programs/loans/7a-loans', note: 'Official SBA small-business loan program and repayment qualification guidance.' } },
  { pattern: /roas|cac|ltv|cpc|cpm|ctr|churn|mrr|arr|saas|conversion|funnel|marketing|ad-|affiliate|seo|email/i, ref: { name: 'Marketing and Sales — SBA Business Guide', organization: 'U.S. Small Business Administration (SBA)', url: 'https://www.sba.gov/business-guide/manage-your-business/marketing-sales', note: 'SBA guide to customer acquisition, pricing strategy, and sales economics.' } },
  { pattern: /startup|runway|burn-rate|break-even|breakeven|seed|valuation|cap-table|dilution|safe-/i, ref: { name: 'Calculate Your Startup Costs — SBA Business Guide', organization: 'U.S. Small Business Administration (SBA)', url: 'https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs', note: 'SBA framework for startup capital planning, burn rate, and break-even analysis.' } },
  { pattern: /depreciat|macrs|section-179|bonus-depreciat|salvage|amortization-intangible/i, ref: { name: 'Publication 946, How To Depreciate Property', organization: 'Internal Revenue Service (IRS)', url: 'https://www.irs.gov/publications/p946', note: 'Official IRS MACRS recovery periods, straight-line, and Section 179 deduction rules.' } },
  { pattern: /qbi|199a|pass-through|llc|s-corp|sole-prop|entity/i, ref: { name: 'Choose a Business Structure — SBA Business Guide', organization: 'U.S. Small Business Administration (SBA)', url: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure', note: 'SBA comparison of Sole Proprietorship, LLC, S-Corp, and C-Corp structures.' } },
  { pattern: /margin|markup|ebitda|gross-profit|net-profit|cogs|inventory|eoq|rop|fifo|lifo|turnover|working-capital|cash-conversion|altman|dupont|roe|roa|roic|quick-ratio|current-ratio|commission|billable|utilization|freelance|agency|retainer|fba|shopify|ecommerce|pricing|discount/i, ref: { name: 'Manage Your Finances — SBA Business Guide', organization: 'U.S. Small Business Administration (SBA)', url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances', note: 'SBA financial management reference for margins, cash flow, and operating ratios.' } },
];

export const P2_HOMETECH_RULES: TopicRule[] = [
  { pattern: /ev-|electric-vehicle|charger|charging|level-2|j1772|nema-14-50/i, ref: { name: 'Charging Electric Vehicles at Home — DOE AFDC', organization: 'U.S. Department of Energy (AFDC)', url: 'https://afdc.energy.gov/fuels/electricity-charging-home', note: 'Level 1/2 home EV charging power levels, dedicated circuits, and NEC 125% continuous-load sizing.' } },
  { pattern: /water|pool|rainwater|sprinkler|irrigation|flow-rate|plumb|pipe|gallon|gpm|septic/i, ref: { name: 'WaterSense — U.S. EPA', organization: 'U.S. Environmental Protection Agency (EPA)', url: 'https://www.epa.gov/watersense', note: 'EPA residential water efficiency and fixture flow-rate standards.' } },
  { pattern: /carbon|co2|emission|greenhouse|kwh|solar|battery|energy|hvac|btu|heat-pump|watt|generator/i, ref: { name: 'Greenhouse Gas Equivalencies Calculator — U.S. EPA', organization: 'U.S. Environmental Protection Agency (EPA)', url: 'https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator', note: 'Official EPA energy-to-emissions conversion factors and kWh benchmarks.' } },
];

export const P2_MATH_STATS_RULES: TopicRule[] = [
  { pattern: /geometric-mean/i, ref: { name: 'Geometric Mean — NIST Dataplot Reference', organization: 'National Institute of Standards and Technology (NIST)', url: 'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/geommean.htm', note: 'NIST definition and computation of the geometric mean for positive observations.' } },
  { pattern: /harmonic-mean/i, ref: { name: 'Harmonic Mean — NIST Dataplot Reference', organization: 'National Institute of Standards and Technology (NIST)', url: 'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/harmmean.htm', note: 'NIST definition and computation of the harmonic mean for positive observations.' } },
  { pattern: /relative-error/i, ref: { name: 'NIST TN 1297 — Measurement Error Terminology', organization: 'National Institute of Standards and Technology (NIST)', url: 'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology', note: 'NIST metrology terminology distinguishing measurement error and relative error.' } },
  { pattern: /z-score|t-test|chi-square|anova|p-value|confidence|normal|binomial|poisson|regression|correlation|standard-dev|variance|bayes|sample-size|ab-test|mean-median|percentile|quartile|skew|kurtosis|histogram|hypergeometric|beta-dist|gamma-dist|weibull|markov|monte-carlo|cohen|effect-size|mann-whitney|wilcoxon|kruskal|fisher|odds-ratio|roc|auc|entropy|hhi|gini/i, ref: { name: 'NIST/SEMATECH e-Handbook of Statistical Methods', organization: 'National Institute of Standards and Technology (NIST)', url: 'https://www.itl.nist.gov/div898/handbook/', note: 'Authoritative NIST engineering statistics reference handbook.' } },
  { pattern: /matrix|determinant|eigen|cramer|gaussian|svd|rank|lu-decomp|transpose/i, ref: { name: 'Matrix — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Matrix.html', note: 'Linear algebra matrix operations, determinants, and eigenvalues.' } },
  { pattern: /quadratic|parabola|discriminant|vertex/i, ref: { name: 'Quadratic Equation — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/QuadraticEquation.html', note: 'Quadratic formula, discriminant analysis, and vertex form.' } },
  { pattern: /triangle|pythagor|heron|law-of-cosines|law-of-sines|barycentric|hypotenuse/i, ref: { name: 'Triangle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Triangle.html', note: 'Euclidean triangle identities, area, and coordinate geometry.' } },
  { pattern: /circle|arc|sector|chord|circumference|ellipse|annulus|cylinder|cone|sphere/i, ref: { name: 'Circle — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Circle.html', note: 'Circular and curved geometry definitions and formulas.' } },
  { pattern: /prime|gcd|lcm|factor|modulo|mod-|totient|euler|divisor|fibonacci|crt|chinese-remainder|rsa|diophantine/i, ref: { name: 'Prime Number — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/PrimeNumber.html', note: 'Number theory definitions, modular arithmetic, and divisibility theorems.' } },
  { pattern: /complex|polar|phasor|imaginary/i, ref: { name: 'Complex Number — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/ComplexNumber.html', note: 'Complex arithmetic, modulus, argument, and Euler representation.' } },
  { pattern: /vector|dot-product|cross-product|projection|gradient/i, ref: { name: 'Vector — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Vector.html', note: 'Euclidean vector algebra, norms, dot products, and cross products.' } },
  { pattern: /derivative|taylor|slope|tangent|newton-raphson|diff-/i, ref: { name: 'Derivative — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Derivative.html', note: 'Differential calculus rules and numerical differentiation.' } },
  { pattern: /integral|simpson|trapezoid|riemann|fourier|laplace|ode/i, ref: { name: 'Integral — Wolfram MathWorld', organization: 'Wolfram Research', url: 'https://mathworld.wolfram.com/Integral.html', note: 'Definite integration and numerical quadrature formulas.' } },
];

export const P2_DLMF_REF: EditorialReference = {
  name: 'DLMF: NIST Digital Library of Mathematical Functions',
  organization: 'National Institute of Standards and Technology (NIST)',
  url: 'https://dlmf.nist.gov/',
  note: 'Authoritative NIST reference for mathematical functions and standard identities.',
};

const AUTH_DOMAIN_RE = /\.(gov|edu|gc\.ca|gov\.uk|gov\.au|gov\.sg|govt\.nz|gov\.hk|gov\.br|gov\.ie|go\.jp|go\.kr|admin\.ch|europa\.eu)|canada\.ca|who\.int|cdc\.gov|nih\.gov|nhs\.uk|nist\.gov|revenue\.ie|irs\.gov|sec\.gov|investor\.gov|consumerfinance\.gov|fdic\.gov|sba\.gov|treasurydirect\.gov|medlineplus\.gov|gesetze-im-internet\.de|belastingdienst\.nl|law\.cornell\.edu|nal\.usda\.gov|epa\.gov|afdc\.energy\.gov/i;

export function applyP2TopicEnrichment(
  slug: string,
  categorySlug: string,
  currentRefs: EditorialReference[]
): EditorialReference[] {
  const isForeignNonUs = /^(canada-|fhsa-canada|australia-|germany-|singapore-|ireland-|japan-|south-korea-|hong-kong-|kiwisaver|brazil-|netherlands-|switzerland-|dubai-uae-|india-|uk-|lifetime-isa|ontario-|bc-property)/i.test(slug);
  // Keep explicit empty arrays for WAF-blocked foreign tax pages untouched
  if (isForeignNonUs && currentRefs.length === 0) return currentRefs;

  const isBmiSlug = /bmi|body-mass/i.test(slug);
  const isCompoundSlug = /compound-interest|rule-of-72|future-value|cagr|doubling/i.test(slug);
  const isIncomeTaxSlug = /income-tax|marginal-tax|effective-vs-marginal|bracket/i.test(slug);
  const isPolySlug = /polynomial|cubic|quartic|quadratic|synthetic-division|factoring/i.test(slug);

  // Drop clearly overused/mismatched generic URLs when a specific replacement applies
  const filtered = currentRefs.filter((r) => {
    if (!r?.url) return false;
    if (r.url === 'https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm' && !isBmiSlug) return false;
    if (r.url === 'https://www.investor.gov/introduction-investing/glossary/compound-interest' && !isCompoundSlug) return false;
    if (r.url === 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets' && !isIncomeTaxSlug) return false;
    if (r.url === 'https://mathworld.wolfram.com/Polynomial.html' && !isPolySlug) return false;
    return true;
  });

  const result: EditorialReference[] = [...filtered];
  const seen = new Set(result.map((r) => r.url));
  const add = (ref: EditorialReference) => {
    if (!seen.has(ref.url)) {
      result.push(ref);
      seen.add(ref.url);
    }
  };

  const ruleList =
    categorySlug === 'health-fitness' ? P2_HEALTH_RULES
    : categorySlug === 'finance' ? P2_FINANCE_RULES
    : categorySlug === 'business-tax' ? (isForeignNonUs ? [] : P2_BUSINESS_RULES)
    : categorySlug === 'home-tech' ? P2_HOMETECH_RULES
    : (categorySlug === 'math' || categorySlug === 'geometry' || categorySlug === 'statistics' || categorySlug === 'statistics-probability') ? P2_MATH_STATS_RULES
    : [];

  for (const rule of ruleList) {
    if (result.length >= 2 && result.some((r) => AUTH_DOMAIN_RE.test(r.url))) break;
    if (rule.pattern.test(slug)) {
      add(rule.ref);
      if (result.length >= 2 && result.some((r) => AUTH_DOMAIN_RE.test(r.url))) break;
    }
  }

  // Ensure YMYL pages (non-foreign-WAF) have at least 1 .gov/.edu/NIH/SBA/SEC authority reference
  const hasAuth = result.some((r) => AUTH_DOMAIN_RE.test(r.url));
  if (!hasAuth && !isForeignNonUs) {
    if (categorySlug === 'health-fitness') {
      add(P2_HEALTH_FALLBACK);
    } else if (categorySlug === 'finance' && result.length > 0) {
      add({
        name: 'Investing Basics | Investor.gov',
        organization: 'U.S. Securities and Exchange Commission (SEC)',
        url: 'https://www.investor.gov/introduction-investing',
        note: 'General SEC investor education companion; calculator-specific sources remain the primary formula references.',
      });
    } else if (categorySlug === 'business-tax') {
      add({
        name: 'Manage Your Finances — SBA Business Guide',
        organization: 'U.S. Small Business Administration (SBA)',
        url: 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances',
        note: 'SBA small-business financial ratios, cash flow, and accounting guide.',
      });
    }
  }

  // Raise non-foreign-WAF pages with < 2 refs using a truthful domain standards companion
  if (result.length < 2 && !isForeignNonUs) {
    if (categorySlug === 'math' || categorySlug === 'geometry') {
      add(P2_DLMF_REF);
    } else if (categorySlug === 'statistics' || categorySlug === 'statistics-probability') {
      add({
        name: 'NIST/SEMATECH e-Handbook of Statistical Methods',
        organization: 'National Institute of Standards and Technology (NIST)',
        url: 'https://www.itl.nist.gov/div898/handbook/',
        note: 'NIST reference handbook of engineering statistics and probability distributions.',
      });
    } else if (categorySlug === 'unit-converters') {
      add({
        name: 'Approximate Conversions: U.S. Customary to Metric — NIST',
        organization: 'National Institute of Standards and Technology (NIST)',
        url: 'https://www.nist.gov/pml/owm/approximate-conversions-us-customary-measures-metric',
        note: 'Official NIST unit conversion reference tables.',
      });
    } else if (categorySlug === 'health-fitness') {
      add(P2_HEALTH_FALLBACK);
    } else if (categorySlug === 'finance' && result.length > 0) {
      add({
        name: 'Investing Basics | Investor.gov',
        organization: 'U.S. Securities and Exchange Commission (SEC)',
        url: 'https://www.investor.gov/introduction-investing',
        note: 'General SEC investor education companion; calculator-specific sources remain the primary formula references.',
      });
    } else if (categorySlug === 'business-tax') {
      add({
        name: 'Manage Your Business — Pay Taxes | SBA',
        organization: 'U.S. Small Business Administration (SBA)',
        url: 'https://www.sba.gov/business-guide/manage-your-business/pay-taxes',
        note: 'SBA guide to federal, state, and local business tax obligations.',
      });
    } else if (categorySlug === 'home-tech') {
      add({
        name: 'Approximate Conversions: U.S. Customary to Metric — NIST',
        organization: 'National Institute of Standards and Technology (NIST)',
        url: 'https://www.nist.gov/pml/owm/approximate-conversions-us-customary-measures-metric',
        note: 'NIST dimensional and construction unit conversion tables.',
      });
    } else if (categorySlug === 'science') {
      add(P2_DLMF_REF);
    }
  }

  const q3Ref = Q3_SECOND_REFERENCES[slug];
  if (q3Ref && result.length < 2) {
    add(q3Ref);
  }

  return result.length > 0 ? result : currentRefs;
}
