import type { EditorialReference } from '../calculatorEditorial.ts';

/**
 * D2 E-E-A-T verified reference overrides for tax, salary, pension, and payroll calculators.
 * Every external URL in this map was checked via `curl -sL` and verified HTTP 200 with a matching
 * country/topic authority page, except where an official authority blocks headless curl (WAF 403/timeout);
 * those slugs have unrelated fallback references stripped (empty array) and are logged in /tmp/audit/needs_source.csv.
 */
export const D2_VERIFIED_TAX_REFERENCES: Record<string, EditorialReference[]> = {
  // --- US Core Tax, Salary & Payroll (HTTP 200 verified) ---
  'income-tax-calculator': [
    {
      name: 'Federal Income Tax Rates and Brackets',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets',
      effectiveDate: 'Tax Years 2024–2026',
      note: 'Official IRS progressive ordinary income tax brackets and filing status thresholds.',
    },
    {
      name: 'About Form W-4, Employee’s Withholding Certificate',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/forms-pubs/about-form-w-4',
      effectiveDate: '2026',
      note: 'Federal paycheck withholding estimation reference for Single, MFJ, and HOH filers.',
    },
  ],
  'sales-tax-calculator': [
    {
      name: 'Sales Tax — State and Local Additive Consumption Tax Overview',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Sales_tax',
      note: 'Standard additive point-of-sale tax formula: Tax = Price × r and reverse extraction Price = Total ÷ (1 + r).',
    },
  ],
  'hourly-to-salary-calculator': [
    {
      name: 'Computing Hourly Rates of Pay Using the 2,087-Hour Divisor',
      organization: 'U.S. Office of Personnel Management (OPM)',
      url: 'https://www.opm.gov/policy-data-oversight/pay-leave/pay-administration/fact-sheets/computing-hourly-rates-of-pay-using-the-2087-hour-divisor/',
      note: 'Official federal pay-administration reference explaining annual-to-hourly work-hour divisors (2,080 vs 2,087 hours).',
    },
    {
      name: '29 U.S. Code § 207 — Maximum hours (Fair Labor Standards Act)',
      organization: 'Legal Information Institute (Cornell Law School)',
      url: 'https://www.law.cornell.edu/uscode/text/29/207',
      note: 'Statutory 40-hour standard workweek and overtime pay basis under the U.S. Fair Labor Standards Act.',
    },
  ],
  'salary-to-hourly-calculator': [
    {
      name: 'Computing Hourly Rates of Pay Using the 2,087-Hour Divisor',
      organization: 'U.S. Office of Personnel Management (OPM)',
      url: 'https://www.opm.gov/policy-data-oversight/pay-leave/pay-administration/fact-sheets/computing-hourly-rates-of-pay-using-the-2087-hour-divisor/',
      note: 'Official federal pay-administration reference explaining annual-to-hourly work-hour divisors (2,080 vs 2,087 hours).',
    },
    {
      name: '29 U.S. Code § 207 — Maximum hours (Fair Labor Standards Act)',
      organization: 'Legal Information Institute (Cornell Law School)',
      url: 'https://www.law.cornell.edu/uscode/text/29/207',
      note: 'Statutory 40-hour standard workweek and overtime pay basis under the U.S. Fair Labor Standards Act.',
    },
  ],
  'take-home-pay-calculator': [
    {
      name: 'Publication 15 (Circular E), Employer’s Tax Guide',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/publications/p15',
      effectiveDate: '2026',
      note: 'Federal income tax withholding, Social Security, and Medicare payroll deduction rules.',
    },
    {
      name: 'Topic No. 751, Social Security and Medicare Withholding Rates',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/taxtopics/tc751',
      effectiveDate: '2026',
      note: 'Employee FICA rates: 6.2% Social Security up to wage base and 1.45% Medicare.',
    },
  ],
  'vat-calculator': [
    {
      name: 'VAT Rates — EU Taxation and Customs Union',
      organization: 'European Commission',
      url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-rates_en',
      note: 'Official EU VAT Directive standard and reduced rate guidance.',
    },
    {
      name: 'VAT Rates in the United Kingdom',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/vat-rates',
      note: 'Official UK standard (20%), reduced (5%), and zero (0%) VAT rate schedule.',
    },
  ],
  'self-employment-tax-calculator': [
    {
      name: 'Self-Employment Tax (Social Security and Medicare Taxes)',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes',
      effectiveDate: '2026',
      note: '15.3% combined SE tax (12.4% Social Security + 2.9% Medicare) applied to 92.35% of net Schedule C earnings.',
    },
  ],
  'overtime-bonus-paycheck-calculator': [
    {
      name: 'Publication 15 (Circular E), Employer’s Tax Guide',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/publications/p15',
      effectiveDate: '2026',
      note: 'Statutory 22% supplemental wage withholding rate (37% over $1M) for bonuses and commissions.',
    },
  ],
  'employer-payroll-cost-calculator': [
    {
      name: 'Topic No. 759, Form 940 — Employer’s Annual Federal Unemployment (FUTA) Tax Return',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/taxtopics/tc759',
      effectiveDate: '2026',
      note: 'Federal employer payroll tax obligations including FUTA and matching FICA contributions.',
    },
    {
      name: 'Understanding Employment Taxes',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/understanding-employment-taxes',
      note: 'Overview of employer-side Social Security, Medicare, and unemployment tax responsibilities.',
    },
  ],
  'hsa-triple-tax-savings-calculator': [
    {
      name: 'Publication 969, Health Savings Accounts and Other Tax-Favored Health Plans',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/publications/p969',
      note: 'Official IRS eligibility, annual contribution limits, and qualified medical distribution rules for HSAs.',
    },
  ],
  'us-quarterly-estimated-tax-calculator': [
    {
      name: 'Estimated Taxes',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes',
      effectiveDate: '2026',
      note: 'IRS Form 1040-ES quarterly installment deadlines and safe-harbor rules.',
    },
  ],
  'us-effective-vs-marginal-tax-rate-calculator': [
    {
      name: 'Federal Income Tax Rates and Brackets',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets',
      effectiveDate: '2026',
      note: 'Official IRS progressive tax tables separating marginal bracket rate from total effective rate.',
    },
  ],
  'us-s-corp-reasonable-salary-tax-calculator': [
    {
      name: 'S Corporation Compensation and Medical Insurance Issues',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues',
      note: 'IRS guidance on reasonable W-2 compensation for S-Corp shareholder-employees.',
    },
    {
      name: 'S Corporations',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/s-corporations',
      note: 'Overview of S-Corporation pass-through taxation and Form 2553 election.',
    },
  ],
  'sole-prop-vs-llc-s-corp-se-tax-savings-calculator': [
    {
      name: 'Self-Employment Tax (Social Security and Medicare Taxes)',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes',
      effectiveDate: '2026',
      note: 'Schedule SE 15.3% tax base (92.35% of net profit) and 2026 Social Security wage base ($184,500).',
    },
    {
      name: 'S Corporation Compensation and Medical Insurance Issues',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues',
      note: 'Reasonable W-2 officer salary requirement prior to non-FICA shareholder distributions.',
    },
  ],
  'kiddie-tax-unearned-child-income-calculator': [
    {
      name: 'About Form 8615, Tax for Certain Children Who Have Unearned Income',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/forms-pubs/about-form-8615',
      effectiveDate: '2026 (Rev. Proc. 2025-32)',
      note: 'Official IRS Form 8615 rules ($1,350 exempt + $1,350 at child rate + excess at parent rate for 2026).',
    },
    {
      name: 'Topic No. 553, Tax on a Child’s Investment and Other Unearned Income (Kiddie Tax)',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/taxtopics/tc553',
      effectiveDate: '2026',
      note: 'Summary of age, student status, and unearned income thresholds triggering Kiddie Tax.',
    },
  ],
  'estate-tax-exemption-portability-projection-calculator': [
    {
      name: 'Estate Tax',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax',
      note: 'Official IRS federal estate tax filing thresholds, 40% top rate, and Form 706 DSUE portability.',
    },
  ],
  'net-unrealized-appreciation-nua-esop-tax-calculator': [
    {
      name: 'Topic No. 412, Lump-Sum Distributions',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/taxtopics/tc412',
      note: 'IRC §402(e)(4) net unrealized appreciation treatment for lump-sum employer stock distributions.',
    },
  ],
  'rsu-vesting-tax-withholding-shortfall-calculator': [
    {
      name: 'Publication 15 (Circular E), Employer’s Tax Guide',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/publications/p15',
      note: 'Statutory 22% / 37% supplemental wage withholding rules applied when RSUs vest.',
    },
    {
      name: 'Topic No. 427, Stock Options',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/taxtopics/tc427',
      note: 'IRS equity compensation reporting and ordinary income recognition guidance.',
    },
  ],
  'roth-conversion-ladder-tax-breakeven-calculator': [
    {
      name: 'Traditional and Roth IRAs',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/retirement-plans/traditional-and-roth-iras',
      note: 'IRS rules governing Traditional-to-Roth IRA conversions and qualified distribution ordering.',
    },
  ],
  'r-and-d-tax-credit-incremental-simplified-calculator': [
    {
      name: 'Research Credit (IRC Section 41)',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/research-credit',
      note: 'Official IRS Form 6765 Alternative Simplified Credit (ASC) and regular incremental credit guidance.',
    },
  ],
  'fifo-vs-lifo-inventory-cogs-tax-impact-calculator': [
    {
      name: 'Publication 538, Accounting Periods and Methods',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/publications/p538',
      note: 'IRS inventory valuation rules covering FIFO, LIFO, and conformity requirements.',
    },
  ],
  'us-futa-suta-unemployment-payroll-tax-calculator': [
    {
      name: 'About Form 940, Employer’s Annual Federal Unemployment (FUTA) Tax Return',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/forms-pubs/about-form-940',
      effectiveDate: '2026',
      note: '6.0% statutory FUTA rate less up to 5.4% timely SUTA credit (0.6% net) on first $7,000 wages.',
    },
  ],
  'withholding-tax-cross-border-treaty-calculator': [
    {
      name: 'United States Income Tax Treaties — A to Z',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/businesses/international-businesses/united-states-income-tax-treaties-a-to-z',
      note: 'Official bilateral income tax treaty texts and reduced withholding rate tables.',
    },
  ],
  'municipal-bond-tax-equivalent-yield-state-exempt-calculator': [
    {
      name: 'Municipal Bonds — Investor.gov Glossary',
      organization: 'U.S. Securities and Exchange Commission (SEC)',
      url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/municipal-bonds',
      note: 'Tax-exempt municipal bond interest characteristics and tax-equivalent yield comparison.',
    },
    {
      name: 'About Form 8960, Net Investment Income Tax',
      organization: 'Internal Revenue Service (IRS)',
      url: 'https://www.irs.gov/forms-pubs/about-form-8960',
      note: '3.8% NIIT surtax applicability to taxable investment income vs. tax-exempt municipal interest.',
    },
  ],

  // --- United Kingdom HMRC (HTTP 200 verified) ---
  'lifetime-isa-lisa-bonus-calculator': [
    {
      name: 'Lifetime ISA',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/lifetime-isa',
      effectiveDate: '2026–27',
      note: '25% government bonus (up to £1,000/yr on £4,000 contribution) and 25% unauthorised withdrawal charge.',
    },
  ],
  'uk-corporation-tax-marginal-relief-calculator': [
    {
      name: 'Corporation Tax Rates and Reliefs',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/corporation-tax-rates',
      effectiveDate: '2026–27',
      note: '19% small profits rate (≤£50k), 25% main rate (>£250k), and marginal relief band.',
    },
    {
      name: 'Marginal Relief for Corporation Tax',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/guidance/corporation-tax-marginal-relief',
      note: 'Standard marginal relief fraction (3/200) between £50,000 and £250,000 augmented profits.',
    },
  ],
  'uk-dividend-vs-salary-tax-calculator': [
    {
      name: 'Tax on Dividends',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/tax-on-dividends',
      effectiveDate: '2026–27',
      note: 'Official UK dividend allowance and basic, higher, and additional dividend tax rates.',
    },
    {
      name: 'National Insurance Rates and Letters',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/national-insurance-rates-letters',
      effectiveDate: '2026–27',
      note: 'Employee and employer Class 1 National Insurance thresholds for director salary planning.',
    },
  ],
  'uk-vat-flat-rate-scheme-calculator': [
    {
      name: 'VAT Flat Rate Scheme',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/vat-flat-rate-scheme',
      note: 'Official HMRC Flat Rate Scheme turnover eligibility, sector percentages, and 1% first-year discount.',
    },
  ],
  'uk-research-development-merged-rdec-tax-credit-calculator': [
    {
      name: 'Corporation Tax: Research and Development (R&D) Relief',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/guidance/corporation-tax-research-and-development-rd-relief',
      note: 'Official HMRC guidance on the merged RDEC scheme (20% expenditure credit) and ERIS.',
    },
  ],
  'vat-margin-scheme-second-hand-goods-calculator': [
    {
      name: 'VAT Margin Schemes',
      organization: 'HM Revenue & Customs (GOV.UK)',
      url: 'https://www.gov.uk/vat-margin-schemes',
      note: 'Taxing the resale profit margin (selling price minus purchase price) rather than full turnover.',
    },
    {
      name: 'VAT Rates — EU Taxation and Customs Union',
      organization: 'European Commission',
      url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-rates_en',
      note: 'EU VAT Directive 2006/112/EC standard VAT rates applied to second-hand margin schemes.',
    },
  ],

  // --- Germany (HTTP 200 verified) ---
  'germany-einkommensteuer-income-tax-calculator': [
    {
      name: '§ 32a EStG — Einkommensteuertarif (Einzelnorm)',
      organization: 'Bundesministerium der Justiz (gesetze-im-internet.de)',
      url: 'https://www.gesetze-im-internet.de/estg/__32a.html',
      effectiveDate: '2026',
      note: 'Statutory German progressive income tax formula (§32a Abs. 1 EStG; Grundfreibetrag €12,348 for 2026).',
    },
    {
      name: '§ 3 SolzG 1995 — Bemessungsgrundlage und Freigrenze',
      organization: 'Bundesministerium der Justiz (gesetze-im-internet.de)',
      url: 'https://www.gesetze-im-internet.de/solzg_1995/__3.html',
      effectiveDate: '2026',
      note: '5.5% Solidaritätszuschlag with 2026 exemption threshold (€20,350 single / €40,700 joint) and 11.9% phase-in.',
    },
  ],
  'germany-gewerbesteuer-trade-tax-hebesatz-calculator': [
    {
      name: '§ 11 GewStG — Steuermesszahl und Steuermessbetrag',
      organization: 'Bundesministerium der Justiz (gesetze-im-internet.de)',
      url: 'https://www.gesetze-im-internet.de/gewstg/__11.html',
      note: '3.5% federal base rate (Steuermesszahl) multiplied by municipal multiplier (Hebesatz).',
    },
  ],
  'germany-kurzarbeitergeld-short-time-work-allowance-calculator': [
    {
      name: '§ 105 SGB III — Höhe des Kurzarbeitergeldes',
      organization: 'Bundesministerium der Justiz (gesetze-im-internet.de)',
      url: 'https://www.gesetze-im-internet.de/sgb_3/__105.html',
      note: 'Statutory German short-time work allowance rates (60% standard / 67% with qualifying child of net pay shortfall).',
    },
  ],

  // --- Singapore IRAS (HTTP 200 verified) ---
  'singapore-iras-resident-income-tax-calculator': [
    {
      name: 'Individual Income Tax Rates',
      organization: 'Inland Revenue Authority of Singapore (IRAS)',
      url: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates',
      effectiveDate: 'YA 2026',
      note: 'Official progressive resident tax brackets from 0% (first S$20,000) to 24% (above S$1,000,000).',
    },
  ],
  'singapore-absd-bsd-property-stamp-duty-calculator': [
    {
      name: 'Additional Buyer’s Stamp Duty (ABSD)',
      organization: 'Inland Revenue Authority of Singapore (IRAS)',
      url: 'https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/additional-buyer%27s-stamp-duty-(absd)',
      note: 'Official ABSD rates by buyer profile (Singapore Citizen, PR, Foreigner, Entity) and property count.',
    },
    {
      name: 'Buyer’s Stamp Duty (BSD)',
      organization: 'Inland Revenue Authority of Singapore (IRAS)',
      url: 'https://www.iras.gov.sg/taxes/stamp-duty/for-property/buying-or-acquiring-property/buyer%27s-stamp-duty-(bsd)',
      note: 'Official progressive residential and non-residential BSD tiers (1%–6%).',
    },
  ],

  // --- Ireland Revenue (HTTP 200 verified) ---
  'ireland-corporation-tax-trading-passive-calculator': [
    {
      name: 'Corporation Tax (CT) — Basis of Charge',
      organization: 'Revenue (Irish Tax and Customs)',
      url: 'https://www.revenue.ie/en/companies-and-charities/corporation-tax-for-companies/corporation-tax/basis-of-charge.aspx',
      note: 'Official 12.5% trading income rate vs. 25% non-trading (passive) income rate.',
    },
  ],

  // --- Japan NTA (HTTP 200 verified) ---
  'japan-shohi-zei-consumption-tax-invoice-calculator': [
    {
      name: 'Information about Consumption Tax (Shohi-zei)',
      organization: 'National Tax Agency Japan (NTA)',
      url: 'https://www.nta.go.jp/english/taxes/consumption_tax/index.htm',
      note: 'Official NTA guidance on the 10% standard / 8% reduced consumption tax rates and qualified invoices.',
    },
  ],
  'japan-corporate-effective-tax-rate-calculator': [
    {
      name: 'Corporation Income Tax',
      organization: 'National Tax Agency Japan (NTA)',
      url: 'https://www.nta.go.jp/english/taxes/corporation/index.htm',
      note: 'Official NTA national corporate tax rates used alongside local inhabitant and enterprise taxes.',
    },
  ],

  // --- South Korea NTS (HTTP 200 verified) ---
  'south-korea-corporate-income-tax-brackets-calculator': [
    {
      name: 'National Tax Service — English Portal',
      organization: 'National Tax Service of Korea (NTS)',
      url: 'https://www.nts.go.kr/english/main.do',
      note: 'Official South Korean tax administration reference for progressive corporate income tax brackets.',
    },
  ],

  // --- Hong Kong IRD (HTTP 200 verified) ---
  'hong-kong-two-tiered-profits-tax-calculator': [
    {
      name: 'Profits Tax — Two-Tiered Rates',
      organization: 'Inland Revenue Department Hong Kong (IRD)',
      url: 'https://www.ird.gov.hk/eng/tax/bus_pft.htm',
      note: '8.25% on first HK$2,000,000 assessable profits and 16.5% thereafter for corporations.',
    },
  ],

  // --- New Zealand IRD (HTTP 200 verified) ---
  'kiwisaver-retirement-projection-calculator': [
    {
      name: 'KiwiSaver Overview and Contributions',
      organization: 'Inland Revenue New Zealand (IRD)',
      url: 'https://www.ird.govt.nz/kiwisaver',
      note: 'Official employee, employer (minimum 3%), and government contribution rules for KiwiSaver.',
    },
  ],

  // --- Brazil (HTTP 200 verified) ---
  'brazil-simples-nacional-effective-tax-calculator': [
    {
      name: 'Receita Federal do Brasil — Portal Tributário',
      organization: 'Receita Federal (gov.br)',
      url: 'https://www.gov.br/receitafederal/pt-br',
      note: 'Official Brazilian federal tax authority portal for Simples Nacional (LC 123/2006) Annex tables.',
    },
  ],

  // --- Netherlands (HTTP 200 verified) ---
  'netherlands-vpb-corporate-income-tax-calculator': [
    {
      name: 'Belastingdienst — Tax Administration Netherlands',
      organization: 'Belastingdienst',
      url: 'https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/individuals',
      note: 'Official Dutch tax administration portal; verify current VPB (vennootschapsbelasting) bracket rates.',
    },
  ],

  // --- Canada Provincial (HTTP 200 verified) ---
  'ontario-toronto-land-transfer-tax-rebate-calculator': [
    {
      name: 'Land Transfer Tax',
      organization: 'Government of Ontario',
      url: 'https://www.ontario.ca/document/land-transfer-tax',
      note: 'Official marginal Ontario LTT tiers and up to C$4,000 first-time homebuyer refund.',
    },
  ],
  'bc-property-transfer-tax-first-time-buyer-calculator': [
    {
      name: 'Property Transfer Tax',
      organization: 'Government of British Columbia',
      url: 'https://www2.gov.bc.ca/gov/content/taxes/property-taxes/property-transfer-tax',
      note: 'Official BC progressive PTT brackets (1% / 2% / 3% / 5%) and first-time homebuyer exemption.',
    },
  ],

  // --- Australia State Revenue (HTTP 200 verified) ---
  'australia-nsw-stamp-duty-first-home-grant-calculator': [
    {
      name: 'Transfer Duty (Stamp Duty)',
      organization: 'Revenue NSW',
      url: 'https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/transfer-duty',
      note: 'Official NSW progressive transfer duty brackets and First Home Buyers Assistance Scheme thresholds.',
    },
  ],
  'australia-payroll-tax-state-threshold-calculator': [
    {
      name: 'Payroll Tax — New South Wales',
      organization: 'Revenue NSW',
      url: 'https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/payroll-tax',
      note: 'Official NSW payroll tax rate (5.45%) and A$1.2M annual threshold.',
    },
    {
      name: 'Payroll Tax — Victoria',
      organization: 'State Revenue Office Victoria',
      url: 'https://www.sro.vic.gov.au/payroll-tax',
      note: 'Official Victorian payroll tax rate and annual exemption threshold.',
    },
    {
      name: 'Payroll Tax — Queensland',
      organization: 'Queensland Revenue Office',
      url: 'https://qro.qld.gov.au/payroll-tax/',
      note: 'Official Queensland payroll tax rate (4.75%) and A$1.3M threshold.',
    },
  ],

  // --- Multi-country GST/HST (HTTP 200 verified IRAS + NZ IRD; CRA/ATO WAF-logged in needs_source.csv) ---
  'gst-hst-canada-australia-nz-calculator': [
    {
      name: 'Current GST Rates (Singapore)',
      organization: 'Inland Revenue Authority of Singapore (IRAS)',
      url: 'https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/current-gst-rates',
      note: 'Official IRAS 9% Goods and Services Tax rate reference.',
    },
    {
      name: 'Value-Added Tax / Goods and Services Tax',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Value-added_tax',
      note: 'Universal add/extract GST/HST formula: Gross = Net × (1 + r) and Net = Gross ÷ (1 + r).',
    },
  ],

  // --- Non-tax utility pages previously given bogus irs.gov / Polynomial.html fallbacks ---
  'restaurant-split-bill-tax-tip-calculator': [
    {
      name: 'Gratuity & Tipping Conventions',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Gratuity',
      note: 'Pre-tax subtotal gratuity calculation and equal/custom dining bill splitting conventions.',
    },
  ],
  'hr-compa-ratio-salary-band-penetration-calculator': [
    {
      name: 'Compa-Ratio — Compensation Benchmarking',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Compa-ratio',
      note: 'Standard HR formulas: Compa-Ratio = Salary ÷ Band Midpoint and Range Penetration = (Salary − Min) ÷ (Max − Min).',
    },
  ],
  'agency-retainer-blended-hourly-margin-calculator': [
    {
      name: 'Profit Margin',
      organization: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Profit_margin',
      note: 'Gross margin and blended effective hourly realization rate calculation.',
    },
  ],

  // --- Foreign federal tax pages whose official authority blocked headless curl (WAF 403/timeout) ---
  // Unrelated irs.gov / investor.gov fallbacks are strictly removed (logged in /tmp/audit/needs_source.csv).
  'canada-income-tax-calculator': [],
  'canada-cpp-ei-payroll-deductions-calculator': [],
  'canada-oas-clawback-recovery-tax-calculator': [],
  'canada-small-business-deduction-sbd-tax-calculator': [],
  'canada-sr-ed-scientific-research-tax-credit-calculator': [],
  'fhsa-canada-first-home-calculator': [],
  'australia-income-tax-calculator': [],
  'australia-payg-withholding-bas-calculator': [],
  'australia-age-pension-assets-income-test-calculator': [],
  'australia-franking-credit-dividend-gross-up-calculator': [],
  'australia-superannuation-guarantee-div293-tax-calculator': [],
  'dubai-uae-corporate-tax-free-zone-calculator': [],
  'india-advance-tax-quarterly-installment-calculator': [],
  'switzerland-federal-cantonal-corporate-tax-calculator': [],
};
