import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import allCalcs from '../src/data/allCalculatorsData.json';
import { getCalculatorEditorial } from '../src/data/calculatorEditorial.ts';
import { isIndexableCalculator } from '../src/config/features.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface CountryRule {
  country: string;
  slugPattern: RegExp;
  allowedDomains: string[];
  disallowedForeignDomains: string[];
}

const COUNTRY_RULES: CountryRule[] = [
  {
    country: 'UK',
    slugPattern: /(^uk-|lifetime-isa-lisa|uk-vat|uk-stamp|uk-pension|uk-dividend|uk-corporation|uk-take-home|uk-research)/i,
    allowedDomains: ['gov.uk', 'moneyhelper.org.uk', 'bankofengland.co.uk', 'nhs.uk'],
    disallowedForeignDomains: ['irs.gov', 'ssa.gov', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Canada',
    slugPattern: /(canada-|fhsa-canada|^ontario-|^bc-property)/i,
    allowedDomains: ['canada.ca', 'ontario.ca', 'gov.bc.ca', 'revenuquebec.ca'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au'],
  },
  {
    country: 'Australia',
    slugPattern: /(australia-|superannuation-calculator)/i,
    allowedDomains: ['ato.gov.au', 'servicesaustralia.gov.au', 'moneysmart.gov.au', 'revenue.nsw.gov.au', 'sro.vic.gov.au', 'qro.qld.gov.au', 'wa.gov.au'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'canada.ca'],
  },
  {
    country: 'Germany',
    slugPattern: /^germany-/i,
    allowedDomains: ['gesetze-im-internet.de', 'bundesfinanzministerium.de', 'bzst.de', 'destatis.de'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Singapore',
    slugPattern: /^singapore-/i,
    allowedDomains: ['iras.gov.sg', 'cpf.gov.sg', 'mas.gov.sg'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Ireland',
    slugPattern: /^ireland-/i,
    allowedDomains: ['revenue.ie', 'gov.ie'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Japan',
    slugPattern: /^japan-/i,
    allowedDomains: ['nta.go.jp', 'mof.go.jp'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'South Korea',
    slugPattern: /^south-korea-/i,
    allowedDomains: ['nts.go.kr', 'moef.go.kr'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Hong Kong',
    slugPattern: /^hong-kong-/i,
    allowedDomains: ['ird.gov.hk', 'gov.hk'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'New Zealand',
    slugPattern: /(kiwisaver|^nz-|^new-zealand-)/i,
    allowedDomains: ['ird.govt.nz', 'sorted.org.nz', 'govt.nz'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Brazil',
    slugPattern: /^brazil-/i,
    allowedDomains: ['gov.br', 'planalto.gov.br'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Netherlands',
    slugPattern: /^netherlands-/i,
    allowedDomains: ['belastingdienst.nl', 'government.nl', 'business.gov.nl'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'Switzerland',
    slugPattern: /^switzerland-/i,
    allowedDomains: ['admin.ch', 'ch.ch'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'UAE',
    slugPattern: /(^dubai-uae-|^uae-)/i,
    allowedDomains: ['tax.gov.ae', 'mof.gov.ae', 'u.ae'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'India',
    slugPattern: /^india-/i,
    allowedDomains: ['incometaxindia.gov.in', 'incometax.gov.in', 'gst.gov.in', 'rbi.org.in'],
    disallowedForeignDomains: ['irs.gov', 'gov.uk', 'ato.gov.au', 'canada.ca'],
  },
  {
    country: 'US',
    slugPattern: /(^us-|kiddie-tax|estate-tax-exemption|net-unrealized-appreciation|rsu-vesting|roth-conversion|self-employment-tax|income-tax-calculator|take-home-pay-calculator|overtime-bonus-paycheck|employer-payroll-cost|sole-prop-vs-llc|r-and-d-tax-credit|fifo-vs-lifo|hsa-triple-tax|municipal-bond-tax)/i,
    allowedDomains: ['irs.gov', 'ssa.gov', 'dol.gov', 'investor.gov', 'sec.gov', 'treasury.gov', 'consumerfinance.gov'],
    disallowedForeignDomains: ['gov.uk', 'ato.gov.au', 'canada.ca', 'iras.gov.sg'],
  },
];

function getHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return '';
  }
}

function hostMatches(host: string, domain: string): boolean {
  return host === domain || host.endsWith('.' + domain);
}

const strict = process.argv.includes('--strict');
const crossDomainMismatches: Array<{ slug: string; country: string; badUrl: string }> = [];
const missingAuthority: Array<{ slug: string; country: string; category: string; indexable: boolean; refCount: number; referenceUrls: string[] }> = [];
const verifiedOk: Array<{ slug: string; country: string; refCount: number }> = [];

for (const calc of allCalcs as Array<{ slug: string; name: string; category_slug: string; formula?: string }>) {
  if (calc.slug === 'gst-hst-canada-australia-nz-calculator') continue; // intentionally multi-country
  const rule = COUNTRY_RULES.find((r) => r.slugPattern.test(calc.slug));
  if (!rule) continue;

  const ed = getCalculatorEditorial(calc.slug, calc.name, calc.category_slug, calc.formula);
  const refs = ed.references || [];
  let hasBad = false;
  for (const r of refs) {
    const h = getHost(r.url);
    if (rule.disallowedForeignDomains.some((d) => hostMatches(h, d))) {
      crossDomainMismatches.push({ slug: calc.slug, country: rule.country, badUrl: r.url });
      hasBad = true;
    }
  }
  const hasAllowed = refs.some((r) => rule.allowedDomains.some((d) => hostMatches(getHost(r.url), d)));
  if (!hasAllowed) {
    missingAuthority.push({ slug: calc.slug, country: rule.country, category: calc.category_slug, indexable: isIndexableCalculator(calc.slug, calc.category_slug), refCount: refs.length, referenceUrls: refs.map((r) => r.url) });
  } else if (!hasBad) {
    verifiedOk.push({ slug: calc.slug, country: rule.country, refCount: refs.length });
  }
}

const titleCachePath = path.resolve(__dirname, 'verified-ref-titles.json');
const titleCache: Record<string, { code: number; title: string }> = fs.existsSync(titleCachePath)
  ? JSON.parse(fs.readFileSync(titleCachePath, 'utf8'))
  : {};

const YMYL_CATS = new Set(['finance', 'business-tax', 'health-fitness']);
const AUTH_RE = /\.(gov|edu|gc\.ca|gov\.uk|gov\.au|gov\.sg|govt\.nz|gov\.hk|gov\.br|gov\.ie|go\.jp|go\.kr|admin\.ch|europa\.eu)|canada\.ca|who\.int|cdc\.gov|nih\.gov|nhs\.uk|nist\.gov|revenue\.ie|irs\.gov|sec\.gov|investor\.gov|consumerfinance\.gov|fdic\.gov|sba\.gov|treasurydirect\.gov|medlineplus\.gov|gesetze-im-internet\.de|belastingdienst\.nl|law\.cornell\.edu|nal\.usda\.gov|epa\.gov|afdc\.energy\.gov/i;

const DOMAIN_TOPICAL_TOKENS: Record<string, RegExp> = {
  'health-fitness': /health|medical|clinical|bmi|body|weight|blood|glucose|a1c|gfr|kidney|cholesterol|protein|nutrition|dri|diet|exercise|fitness|running|pace|nist|unit|conversion|pubmed|athletic|endurance|strength|resistance|1rm|pregnan|apgar|child|medicine|fluid|electrolyte|calcium|anion|osmol|metabolic|vo2|heart|pressure|sleep|alcohol|nhlbi|nih|medlineplus|nhs|niddk|cdc/i,
  finance: /tax|irs|investor|sec|bond|treasury|tips|fdic|deposit|mortgage|pmi|4902|annuit|option|margin|asset|allocation|yield|capital|inflation|interest|amortiz|loan|sba|reit|present value|diversif|dollar cost|retirement|pension|stamp duty|land transfer|kiwisaver|lisa|\bisas?\b|\biras?\b|lump[\s-]sum|savings|superannuat|fhsa|529|1031|bank|credit|currency|exchange|foreign|fx|budget|spending|expense|cash|compound|annual growth|cagr|debt|income|dti|apr|percentage rate|balloon|payment|rule of 72|sharpe|sortino|depreciation|resale|electric vehicle|\bev\b|impermanent loss|uniswap|amm/i,
  'business-tax': /tax|irs|sba|business|finance|vat|gst|corporation|payroll|employment|hourly|salary|wage|overtime|\bpay\b|dividend|depreciat|p946|estg|solzg|gewstg|sgb|iras|nta|nts|ird|revenue|gov\.uk|belastingdienst|receita|margin|profit|return|marketing|startup|structure|treat|compa-ratio|gratuity|end[\s-]of[\s-]service|bond|lump[\s-]sum|r&d|research|940|w-4|p15|p538|estimated|npv|irr|present value|cash flow|discount rate|break-even|unit economics/i,
  'home-tech': /nist|si|unit|conversion|energy|ev|charg|epa|water|greenhouse|electric|solar|hvac|tile|flooring|installation|material|coverage|waste|wire|concrete|stair|roof|illumin|rf|antenna|network|subnet|cidr|bandwidth|battery/i,
  math: /math|wolfram|nist|dlmf|matrix|quadratic|polynomial|prime|complex|vector|derivative|integral|triangle|circle|algebra|calculus|equation|function|sequence|number|set|logic|graph|trigonometr|gratuity|percentage/i,
  geometry: /math|wolfram|nist|dlmf|triangle|circle|polyhedr|polygon|sphere|cylinder|cone|ellipse|geometry|area|volume|angle|trigonometr|coordinate|pythagor|euclidean/i,
  statistics: /nist|statist|handbook|probabil|distribut|regression|test|variance|normal|binomial|poisson|bayes|chi-square|anova|wolfram|dlmf|quantitative|confidence|sample/i,
  'statistics-probability': /nist|statist|handbook|probabil|distribut|regression|test|variance|normal|binomial|poisson|bayes|chi-square|anova|wolfram|dlmf|quantitative|confidence|sample|mean|error|standard score|z-score|permutation|combination|sensitivity|specificity|relative risk|signal-to-noise ratio|pareto|gini|lorenz|herfindahl|market concentration|kullback|cross-entropy|entropy|three-point estimation|sidak|šidák|multiple testing|coefficient of variation|birthday problem|coupon collector|m\/m\/1|little's law|queue/i,
  science: /nist|codata|constant|physics|chem|ph|acidity|acid|base|ideal gas|gas law|thermodynamics|si|unit|dlmf|math|iupac|nasa|energy|epa|thermo|optic|wave|quantum|nuclear|fluid|electric/i,
  'unit-converters': /nist|si|unit|conversion|sp 811|metric|customary|measure|temperature|pressure|length|mass|energy/i,
};

const allowlistPath = path.resolve(__dirname, 'single-ref-allowlist.json');
const singleRefAllowlist: Record<string, string> = fs.existsSync(allowlistPath)
  ? JSON.parse(fs.readFileSync(allowlistPath, 'utf8')).allowlisted || {}
  : {};

let lt2RefsAllCount = 0;
let lt2RefsIndexableAllowlisted = 0;
const lt2RefsIndexableViolations: Array<{ slug: string; category: string; count: number }> = [];
let ymylNoAuthCount = 0;
let ymylIndexableNoAuthCount = 0;
const ymylLackingAuthorityIndexableSlugs: string[] = [];
const ymylLackingAuthorityIndexableDetails: Array<{ slug: string; refs: string[] }> = [];
let cachedRefsChecked = 0;
const topicalMismatches: Array<{ slug: string; category: string; url: string; title: string }> = [];

for (const calc of allCalcs as Array<{ slug: string; name: string; category_slug: string; formula?: string }>) {
  const ed = getCalculatorEditorial(calc.slug, calc.name, calc.category_slug, calc.formula);
  const refs = ed.references || [];
  const indexable = isIndexableCalculator(calc.slug, calc.category_slug);

  if (refs.length < 2) {
    lt2RefsAllCount++;
    if (indexable) {
      if (refs.length === 1 && singleRefAllowlist[calc.slug]) {
        lt2RefsIndexableAllowlisted++;
      } else {
        lt2RefsIndexableViolations.push({ slug: calc.slug, category: calc.category_slug, count: refs.length });
      }
    }
  }
  if (YMYL_CATS.has(calc.category_slug) && !refs.some((r) => AUTH_RE.test(r.url))) {
    ymylNoAuthCount++;
    if (indexable) {
      ymylIndexableNoAuthCount++;
      ymylLackingAuthorityIndexableSlugs.push(calc.slug);
      ymylLackingAuthorityIndexableDetails.push({ slug: calc.slug, refs: refs.map((r) => r.url) });
    }
  }
  const catRe = DOMAIN_TOPICAL_TOKENS[calc.category_slug];
  if (catRe) {
    for (const r of refs) {
      const cached = titleCache[r.url];
      if (cached && cached.title) {
        cachedRefsChecked++;
        let referencePath = '';
        try {
          referencePath = decodeURIComponent(new URL(r.url).pathname.replace(/[-_/]+/g, ' '));
        } catch {
          referencePath = '';
        }
        const combined = `${cached.title} ${referencePath} ${r.name || ''} ${r.note || ''}`;
        if (!catRe.test(combined)) {
          topicalMismatches.push({ slug: calc.slug, category: calc.category_slug, url: r.url, title: cached.title });
        }
      }
    }
  }
}

// G3: Clinical-tool pages must have at least one reference naming the tool or original author/issuing body
const CLINICAL_TOOL_REF_RULES: Array<{ slug: string; mustMatch: RegExp; bannedUrl?: RegExp }> = [
  { slug: 'sofa-sequential-organ-failure-score-calculator', mustMatch: /sepsis-3|sofa|singer/i, bannedUrl: /nice\.org\.uk\/guidance\/ng253/i },
  { slug: 'qsofa-sepsis-screening-bedside-calculator', mustMatch: /sepsis-3|qsofa|singer/i, bannedUrl: /nice\.org\.uk\/guidance\/ng253/i },
  { slug: 'has-bled-anticoagulation-bleeding-risk-calculator', mustMatch: /has-bled|pisters/i, bannedUrl: /nice\.org\.uk\/guidance\/ng196/i },
  { slug: 'geneva-revised-pulmonary-embolism-probability-calculator', mustMatch: /geneva|le gal/i, bannedUrl: /nice\.org\.uk\/guidance\/ng158/i },
  { slug: 'hunt-hess-subarachnoid-hemorrhage-grade-calculator', mustMatch: /hunt|hess/i, bannedUrl: /nice\.org\.uk\/guidance\/ng228/i },
  { slug: 'fib-4-liver-fibrosis-index-calculator', mustMatch: /fib-4|sterling/i, bannedUrl: /nice\.org\.uk\/guidance\/ng50/i },
  { slug: 'apri-ast-platelet-ratio-fibrosis-calculator', mustMatch: /apri|wai/i, bannedUrl: /nice\.org\.uk\/guidance\/ng50/i },
  { slug: 'cha2ds2-vasc-stroke-risk-calculator', mustMatch: /cha₂ds₂-vasc|cha2ds2-vasc|lip/i, bannedUrl: /nice\.org\.uk\/guidance\/ng196/i },
  { slug: 'opioid-morphine-milligram-equivalents-mme-calculator', mustMatch: /opioid|mme|dowell|cdc/i },
  { slug: 'alvarado-appendicitis-mantrels-score-calculator', mustMatch: /alvarado|appendicitis/i },
  { slug: 'light-criteria-pleural-effusion-transudate-calculator', mustMatch: /light|transudates/i },
  { slug: 'serum-ascites-albumin-gradient-saag-calculator', mustMatch: /saag|serum-ascites|runyon/i, bannedUrl: /calcium-blood-test/i },
  { slug: 'shock-index-modified-age-shock-calculator', mustMatch: /shock index|schockindex|allgöwer|liu/i },
  { slug: 'steroid-prednisone-glucocorticoid-equivalence-calculator', mustMatch: /corticosteroid|steroid|liu/i },
  { slug: 'apgar-newborn-viability-score-calculator', mustMatch: /apgar/i },
  { slug: 'glasgow-coma-scale-gcs-calculator', mustMatch: /glasgow coma/i },
  { slug: 'news2-national-early-warning-score-calculator', mustMatch: /news/i },
  { slug: 'bishop-score-cervical-ripeness-induction-calculator', mustMatch: /bishop|pelvic scoring/i },
  { slug: 'cockcroft-gault-ibw-adjusted-renal-calculator', mustMatch: /cockcroft|gault/i },
  { slug: 'fena-fractional-excretion-sodium-calculator', mustMatch: /fena|espinel/i },
  { slug: 'homa-ir-insulin-resistance-calculator', mustMatch: /homa|matthews|homeostasis model/i },
  { slug: 'qt-interval-corrected-qtc-calculator', mustMatch: /qtc|qt correction|vandenberk/i, bannedUrl: /high-blood-pressure/i },
];

const clinicalRefViolations: Array<{ slug: string; reason: string }> = [];
for (const rule of CLINICAL_TOOL_REF_RULES) {
  const ed = getCalculatorEditorial(rule.slug);
  const refs = ed?.references || [];
  if (rule.bannedUrl && refs.some((r) => rule.bannedUrl!.test(r.url || ''))) {
    clinicalRefViolations.push({ slug: rule.slug, reason: `contains banned ref matching ${rule.bannedUrl}` });
  }
  const hasNamed = refs.some((r) => rule.mustMatch.test(`${r.name || ''} ${r.organization || ''}`));
  if (!hasNamed) {
    clinicalRefViolations.push({ slug: rule.slug, reason: `no reference title/authors matching ${rule.mustMatch}` });
  }
}

// --- FINAL-3C (H3): Category & Tool-Type Domain-Allow/Disallow Gate ---
const H3_DISALLOWED_RULES: Array<{ id: string; urlRe: RegExp; allowedSlugRe: RegExp; allowedCat?: string }> = [
  { id: 'rfc-only-networking', urlRe: /rfc-editor\.org|datatracker\.ietf\.org/i, allowedSlugRe: /subnet|cidr|ipv4|ipv6|ip-|network|tcp|udp|bandwidth|dns|http|vlan|mac-|port|url|base36|base64|hash|checksum|crc|utf|ascii|epoch|iso-8601|regex|cron|jwt|tls|ssl/i },
  { id: 'energysaver-only-energy', urlRe: /energy\.gov\/energysaver/i, allowedSlugRe: /solar|electric|kwh|watt|hvac|btu|insulation|heat|ac-|air-condition|furnace|boiler|ev-|battery|inverter|generator|led|lighting|appliance|energy|power|thermostat|water-heater|roof-solar|wind-turbine|fuel|mpg/i },
  { id: 'uk-vat-only-vat', urlRe: /gov\.uk\/vat-rates/i, allowedSlugRe: /vat|uk-|sales-tax|gst|value-added/i },
  { id: 'obesity-only-bodycomp', urlRe: /who\.int\/.*obesity|cdc\.gov\/healthyweight/i, allowedSlugRe: /bmi|bmr|tdee|calorie|body-fat|ideal-weight|waist|obesity|weight-loss|macro|lean-body|ffmi|pond|bsa|metabolic/i },
  { id: 'calcium-lab-only-calcium', urlRe: /medlineplus\.gov\/lab-tests\/calcium/i, allowedSlugRe: /calcium|phosphate|parathyroid|pth|bone/i },
  { id: 'hypertension-only-bp', urlRe: /medlineplus\.gov\/highbloodpressure/i, allowedSlugRe: /blood-pressure|map-|mean-arterial|hypertension|pulse-pressure/i },
];

const h3DomainViolations: Array<{ slug: string; rule: string; url: string }> = [];
for (const calc of allCalcs as Array<{ slug: string; category_slug: string }>) {
  const ed = getCalculatorEditorial(calc.slug);
  const refs = ed?.references || [];
  for (const r of refs) {
    const u = String(r?.url || '');
    for (const rule of H3_DISALLOWED_RULES) {
      if (rule.urlRe.test(u) && !rule.allowedSlugRe.test(calc.slug)) {
        h3DomainViolations.push({ slug: calc.slug, rule: rule.id, url: u });
      }
    }
  }
}

// --- Strengthened Finance Reference Gate: fetched/verified <title> must share >=1 topic keyword with calculator title or match curated per-page allowlist ---
const FIN_STOP = new Set([
  'calculator', 'converter', 'estimator', 'planner', 'tool', 'tracker', 'solver',
  'and', 'or', 'the', 'of', 'for', 'to', 'in', 'with', 'on', 'by', 'vs', 'from', 'per', 'a', 'an', 'your', 'free', 'online',
]);

function finTopicTokens(str: string): string[] {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !FIN_STOP.has(w));
}

const FINANCE_CURATED_REF_ALLOWLIST: Record<string, string[]> = {
  'loan-calculator': ['https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/'],
  'mortgage-calculator': ['https://www.consumerfinance.gov/owning-a-home/'],
  'retirement-calculator': ['https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities'],
  'credit-card-payoff-calculator': ['https://www.consumerfinance.gov/consumer-tools/credit-cards/'],
  'car-loan-calculator': ['https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/'],
  'inflation-calculator': ['https://www.investor.gov/introduction-investing/investing-basics/glossary/inflation'],
  'student-loan-calculator': ['https://studentaid.gov/manage-loans/repayment/plans'],
  '401k-calculator': ['https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits'],
  'emergency-fund-calculator': ['https://www.fdic.gov/resources/deposit-insurance/brochures/deposits-at-a-glance'],
  'savings-goal-calculator': ['https://www.fdic.gov/resources/deposit-insurance/'],
  'rent-vs-buy-calculator': [
    'https://www.freddiemac.com/pmms',
    'https://www.consumerfinance.gov/consumer-tools/mortgages/',
  ],
  'roth-ira-vs-traditional-ira-calculator': [
    'https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions',
    'https://www.irs.gov/publications/p590a',
  ],
  'fire-retirement-calculator': [
    'https://www.investor.gov/introduction-investing/getting-started/asset-allocation',
    'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
  ],
  'cagr-calculator': [
    'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
    'https://www.irs.gov/publications/p550',
  ],
  'dividend-reinvestment-drip-calculator': [
    'https://www.irs.gov/publications/p550',
    'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
  ],
  'rule-of-72-calculator': [
    'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
  ],
  'apy-to-apr-calculator': [
    'https://www.law.cornell.edu/cfr/text/12/part-1030',
    'https://www.ncua.gov/regulation-supervision/manuals-guides/federal-consumer-financial-protection-guide/compliance-management/deposit-regulations/truth-savings-act-ncua-rules-regulations-part-707',
  ],
  'covered-call-yield-calculator': [
    'https://www.investor.gov/introduction-investing/investing-basics/glossary/options',
  ],
  'dividend-yield-payout-calculator': [
    'https://www.investor.gov/introduction-investing/investing-basics/glossary/dividends',
  ],
  'stock-options-intrinsic-value-calculator': [
    'https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model',
  ],
  'dollar-cost-averaging-calculator': [
    'https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/investing-basics.html',
  ],
  'stock-position-size-risk-calculator': [
    'https://www.investor.gov/introduction-investing/getting-started/asset-allocation',
    'https://www.irs.gov/publications/p550',
  ],
  'real-rate-of-return-calculator': [
    'https://www.investor.gov/introduction-investing/investing-basics/glossary/inflation',
  ],
  'rmd-calculator': [
    'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions',
  ],
  'debt-snowball-avalanche-calculator': [
    'https://www.consumerfinance.gov/rules-policy/regulations/1026/53/',
  ],
  'heloc-calculator': [
    'https://www.irs.gov/publications/p936',
    'https://www.consumerfinance.gov/consumer-tools/mortgages/',
  ],
  'mortgage-payoff-extra-payment-calculator': [
    'https://www.consumerfinance.gov/ask-cfpb/what-is-a-prepayment-penalty-en-1957/',
  ],
  'arm-mortgage-calculator': [
    'https://www.newyorkfed.org/markets/reference-rates/sofr-averages-and-index',
  ],
  'lease-vs-buy-car-calculator': [
    'https://www.consumerfinance.gov/consumer-tools/auto-loans/',
  ],
  'balloon-loan-calculator': ['https://en.wikipedia.org/wiki/Amortization_calculator'],
  'business-loan-calculator': ['https://en.wikipedia.org/wiki/Amortization_calculator'],
  'annuity-payout-calculator': ['https://en.wikipedia.org/wiki/Amortization_calculator'],
  'mortgage-2-1-buydown-payment-schedule-calculator': ['https://en.wikipedia.org/wiki/Amortization_calculator'],
  'piti-escrow-monthly-housing-payment-calculator': [
    'https://www.consumerfinance.gov/consumer-tools/mortgages/',
    'https://en.wikipedia.org/wiki/Amortization_calculator',
  ],
  'cd-term-deposit-calculator': [
    'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator',
  ],
};

const financeTitleMismatches: Array<{ slug: string; calcTitle: string; url: string; code: number; fetchedTitle: string }> = [];

const FINANCE_TOPIC_EXPANSIONS: Array<{ pattern: RegExp; terms: string[] }> = [
  { pattern: /loan|mortgage|amortiz|payoff|heloc|debt|piti|escrow|ltv|pmi|fha|va-loan|buydown|refinanc/i, terms: ['loan', 'mortgage', 'amortization', 'debt', 'credit', 'repayment', 'payment', 'home', 'housing', 'equity', 'lending', 'escrow', 'pmi'] },
  { pattern: /retirement|fire|rmd|annuity|pension|social-security|superannuation|withdrawal|4-percent|coast/i, terms: ['retirement', 'annuity', 'pension', 'social', 'security', 'withdrawal', 'superannuation', 'contribution', '401k', 'ira', 'income', 'fire'] },
  { pattern: /stock|dividend|drip|share|split|average-down|capital-gains|rsu|nua|equity|covered-call|option/i, terms: ['stock', 'equity', 'dividend', 'capital', 'gain', 'investment', 'shares', 'distribution', 'tax', 'return', 'options'] },
  { pattern: /roi|cagr|return|yield|sharpe|sortino|capm|beta|portfolio|margin|risk|asset-allocation/i, terms: ['return', 'investment', 'portfolio', 'yield', 'risk', 'asset', 'allocation', 'capital', 'growth', 'compound', 'annual', 'margin'] },
  { pattern: /budget|emergency-fund|savings|sinking-fund|cost-of-living|house-deposit|subscription|wedding/i, terms: ['budget', 'saving', 'savings', 'deposit', 'spending', 'expense', 'cash', 'fund', 'cost', 'living', 'price', 'account'] },
  { pattern: /cd-|certificate-of-deposit|term-deposit|cd-ladder|apy|apr|money-market|high-yield|fdic/i, terms: ['deposit', 'certificate', 'savings', 'interest', 'account', 'yield', 'bank', 'term'] },
  { pattern: /credit-card|credit-utilization|minimum-payment|payday|personal-loan|student-loan/i, terms: ['credit', 'card', 'debt', 'payment', 'loan', 'apr', 'interest', 'repayment', 'student', 'payday'] },
  { pattern: /real-estate|rental|cap-rate|cash-on-cash|brrrr|grm|house-hacking|rent-vs-buy|earnest-money/i, terms: ['real', 'estate', 'property', 'rental', 'rent', 'home', 'housing', 'mortgage', 'cash', 'flow', 'investment', 'reit'] },
  { pattern: /car|auto|vehicle|lease|ev-|fuel|depreciation/i, terms: ['car', 'auto', 'vehicle', 'lease', 'fuel', 'electric', 'depreciation', 'residual'] },
  { pattern: /bond|treasury|tips|municipal|muni|duration|convexity|ytm|repo|fixed-income/i, terms: ['bond', 'treasury', 'yield', 'coupon', 'duration', 'fixed', 'income', 'municipal', 'inflation', 'security'] },
  { pattern: /currency|fx-|exchange|carry-trade|foreign-exchange/i, terms: ['currency', 'exchange', 'foreign', 'fx', 'rate', 'forward', 'hedge', 'carry'] },
  { pattern: /crypto|staking|impermanent-loss|amm|defi/i, terms: ['crypto', 'cryptocurrency', 'digital', 'asset', 'token', 'staking', 'liquidity', 'pool', 'defi'] },
  { pattern: /529|college|resp|education-savings/i, terms: ['529', 'college', 'education', 'tuition', 'savings', 'grant', 'resp'] },
  { pattern: /net-worth/i, terms: ['net', 'worth', 'assets', 'liabilities', 'wealth', 'household', 'balance'] },
  { pattern: /inflation|purchasing-power|real-rate/i, terms: ['inflation', 'cpi', 'prices', 'purchasing', 'power', 'real', 'rate'] },
  { pattern: /fx-forward|currency-carry/i, terms: ['currency', 'exchange', 'forward', 'interest', 'parity', 'fx'] },
];

function hasFinanceTopicOverlap(
  calc: { slug: string; name: string },
  ref: { url: string; name?: string; note?: string },
  cachedTitle: string,
  curated: Set<string>
): boolean {
  if (curated.has(ref.url)) return true;
  const calcTokens = new Set(finTopicTokens(`${calc.name} ${calc.slug}`));
  for (const expansion of FINANCE_TOPIC_EXPANSIONS) {
    if (expansion.pattern.test(calc.slug)) {
      for (const term of expansion.terms) calcTokens.add(term);
    }
  }
  let pathText = '';
  try { pathText = decodeURIComponent(new URL(ref.url).pathname.replace(/[-_/]+/g, ' ')); } catch { /* invalid URLs are caught by status checks */ }
  const sourceTokens = finTopicTokens(`${cachedTitle} ${pathText} ${ref.name || ''} ${ref.note || ''}`);
  return sourceTokens.some((token) =>
    calcTokens.has(token) ||
    [...calcTokens].some((candidate) =>
      (candidate.length >= 4 && token.startsWith(candidate.slice(0, 4))) ||
      (token.length >= 4 && candidate.startsWith(token.slice(0, 4)))
    )
  );
}

for (const calc of allCalcs as Array<{ slug: string; name: string; category_slug: string; formula?: string }>) {
  if (calc.category_slug !== 'finance') continue;
  if (!isIndexableCalculator(calc.slug, calc.category_slug)) continue;
  const ed = getCalculatorEditorial(calc.slug, calc.name, calc.category_slug, calc.formula);
  const refs = ed?.references || [];
  const curated = new Set(FINANCE_CURATED_REF_ALLOWLIST[calc.slug] || []);
  const topicalRefs = refs.filter((r) => {
    const cached = titleCache[r.url];
    return Boolean(cached && cached.code === 200 && hasFinanceTopicOverlap(calc, r, cached.title || '', curated));
  });

  // Every indexable finance calculator must retain at least one live, topic-relevant source.
  // Secondary context sources may cover adjacent concepts, but may not replace the primary source.
  if (topicalRefs.length === 0) {
    const first = refs[0];
    const cached = first ? titleCache[first.url] : undefined;
    financeTitleMismatches.push({
      slug: calc.slug,
      calcTitle: calc.name,
      url: first?.url || '(no references)',
      code: cached?.code ?? 0,
      fetchedTitle: cached?.title || 'No live, topic-relevant reference found',
    });
  }

  // A dead or blocked cached source is still an issue even when another reference is valid.
  for (const ref of refs) {
    const cached = titleCache[ref.url];
    if (cached && cached.code !== 200) {
      financeTitleMismatches.push({
        slug: calc.slug,
        calcTitle: calc.name,
        url: ref.url,
        code: cached.code,
        fetchedTitle: cached.title || '',
      });
    }
  }
}

console.log(
  JSON.stringify(
    {
      countryTaggedChecked: verifiedOk.length + missingAuthority.length,
      verifiedWithCountryAuthority: verifiedOk.length,
      crossDomainMismatchesCount: crossDomainMismatches.length,
      crossDomainMismatches,
      countryTaggedMissingAuthorityCount: missingAuthority.length,
      countryTaggedMissingAuthorityIndexableCount: missingAuthority.filter((item) => item.indexable).length,
      countryTaggedMissingAuthorityIndexableDetails: missingAuthority.filter((item) => item.indexable),
      countryTaggedMissingAuthorityDetails: missingAuthority,
      lt2RefsAllCount,
      singleRefAllowlistEntries: Object.keys(singleRefAllowlist).length,
      lt2RefsIndexableAllowlisted,
      lt2RefsIndexableViolationsCount: lt2RefsIndexableViolations.length,
      lt2RefsIndexableViolations: lt2RefsIndexableViolations.slice(0, 20),
      ymylLackingAuthorityAllCount: ymylNoAuthCount,
      ymylLackingAuthorityIndexableCount: ymylIndexableNoAuthCount,
      ymylLackingAuthorityIndexableSlugs,
      ymylLackingAuthorityIndexableDetails,
      cachedTitlesTopicalChecked: cachedRefsChecked,
      topicalMismatchesCount: topicalMismatches.length,
      topicalMismatchSamples: topicalMismatches.slice(0, 10),
      topicalMismatchDetails: topicalMismatches,
      clinicalToolsChecked: CLINICAL_TOOL_REF_RULES.length,
      clinicalRefViolationsCount: clinicalRefViolations.length,
      clinicalRefViolations,
      h3DomainRulesChecked: H3_DISALLOWED_RULES.length,
      h3DomainViolationsCount: h3DomainViolations.length,
      h3DomainViolations: h3DomainViolations.slice(0, 20),
      financeTitleMismatchesCount: financeTitleMismatches.length,
      financeTitleMismatches,
    },
    null,
    2
  )
);

if (
  crossDomainMismatches.length > 0 ||
  lt2RefsIndexableViolations.length > 0 ||
  clinicalRefViolations.length > 0 ||
  h3DomainViolations.length > 0 ||
  financeTitleMismatches.length > 0
) {
  process.exit(1);
}
// Missing country-specific authority on held/noindex records is reported for remediation,
// but must not block launch while those records remain excluded from search.
// Any indexable country-specific calculator without an approved local authority is a blocker.
const missingAuthorityIndexable = missingAuthority.filter((item) => item.indexable);

if (ymylIndexableNoAuthCount > 0) {
  console.error(
    `Reference gate failed: ${ymylIndexableNoAuthCount} indexable YMYL calculators lack an authoritative source.`
  );
  process.exit(1);
}

if (strict && missingAuthorityIndexable.length > 0) {
  console.error(
    `Strict reference gate failed: ${missingAuthorityIndexable.length} indexable country-specific calculators lack an approved local authority.`
  );
  process.exit(1);
}
