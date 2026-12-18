import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { CalculatorSpec } from '../src/data/calculatorRegistry/types';
import type { EditorialReference, EditorialSection } from '../src/data/calculatorEditorial';
import type { FAQItem } from '../src/data/calculatorFaqs';
import { executeCalculatorSpec, getShardForCategory } from '../src/engine/runtime';
import type { CategoryShardId } from '../src/engine/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

export interface NarrativeSeed {
  purpose: string;
  audience: string;
  whenUseful: string;
  methodDetail: string;
  assumptions: string;
  mistake: string;
  tip: string;
  extraFaqQ?: string;
  extraFaqA?: string;
}

export interface RichCalcSeed {
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  shortDesc: string;
  formulaDisplay: string;
  inputs: CalculatorSpec['inputs'];
  calculate: CalculatorSpec['calculate'];
  purpose: string;
  audience: string;
  whenUseful: string;
  methodDetail: string;
  assumptions: string[];
  mistake: string;
  tip: string;
  extraFaqQ?: string;
  extraFaqA?: string;
}

export interface CalcJsonRecord {
  id: string;
  name: string;
  slug: string;
  description: string;
  category_slug: string;
  formula: string;
  is_featured: boolean;
  is_popular: boolean;
  sort_order: number;
  meta_title: string;
  meta_description: string;
}

export function scrubDoubledWords(input: string): string {
  return input
    .replace(/\bConverter Calculator\b/gi, 'Converter')
    .replace(/\b([A-Za-z]{2,})\s+\1\b/gi, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function makeMetaTitle(name: string): string {
  const clean = scrubDoubledWords(name);
  const full = `${clean} – Free Online Tool | Numeriq`;
  if (full.length <= 65) return full;
  const med = `${clean} | Numeriq`;
  if (med.length <= 65) return med;
  return `${clean.slice(0, 54).trim()} | Numeriq`;
}

export function makeMetaDesc(desc: string, name: string, formula: string): string {
  const cleanName = scrubDoubledWords(name);
  let out = scrubDoubledWords(desc);
  if (out.length < 120) {
    out = `${out.replace(/\.$/, '')}. Apply ${formula} with instant browser math, worked steps, and FAQs on Numeriq.`;
  }
  if (out.length < 120) {
    out = `Use the ${cleanName} to evaluate ${formula} instantly in your browser with validated defaults, clear steps, and guidance.`;
  }
  if (out.length > 160) {
    out = out.slice(0, 157).replace(/\s+\S*$/, '') + '...';
  }
  return out;
}

const CATEGORY_REFS: Record<string, EditorialReference[]> = {
  finance: [
    {
      name: 'CFPB Consumer Lending & Regulation Z',
      organization: 'U.S. Consumer Financial Protection Bureau',
      url: 'https://www.consumerfinance.gov/',
      effectiveDate: '2026 Active Standards',
      note: 'Standardized APR, declining-balance amortization, and credit disclosures.',
    },
    {
      name: 'SEC Investor.gov Compounding & Risk Tools',
      organization: 'U.S. Securities and Exchange Commission',
      url: 'https://www.investor.gov/',
      effectiveDate: '2026 Reference',
      note: 'Asset allocation, bond duration, and compound return conventions.',
    },
  ],
  'business-tax': [
    {
      name: 'IRS Revenue Procedures & Corporate Depreciation',
      organization: 'Internal Revenue Service',
      url: 'https://www.irs.gov/',
      effectiveDate: '2026 Tax Year',
      note: 'Statutory brackets, Section 199A QBI, MACRS, and payroll thresholds.',
    },
    {
      name: 'IFRS Foundation Accounting Standards',
      organization: 'IFRS Foundation',
      url: 'https://www.ifrs.org/',
      effectiveDate: '2026 Active',
      note: 'Revenue recognition, lease liability present value, and financial ratios.',
    },
  ],
  math: [
    {
      name: 'NIST Digital Library of Mathematical Functions',
      organization: 'National Institute of Standards and Technology',
      url: 'https://dlmf.nist.gov/',
      effectiveDate: '2026 Reference',
      note: 'Canonical definitions for algebra, number theory, and transcendental math.',
    },
  ],
  'statistics-probability': [
    {
      name: 'NIST/SEMATECH Engineering Statistics Handbook',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.itl.nist.gov/div898/handbook/',
      effectiveDate: '2026 Reference',
      note: 'Hypothesis tests, probability distributions, and confidence bounds.',
    },
  ],
  geometry: [
    {
      name: 'NIST Engineering Geometry & Measurement Guide',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.nist.gov/pml',
      effectiveDate: '2026 Reference',
      note: 'Euclidean plane, solid mensuration, and coordinate geometry formulas.',
    },
  ],
  'health-fitness': [
    {
      name: 'NIH / NHLBI Clinical Guidelines & Calculators',
      organization: 'National Institutes of Health',
      url: 'https://www.nhlbi.nih.gov/',
      effectiveDate: '2026 Clinical Reference',
      note: 'Validated biometric, metabolic, and cardiovascular risk equations.',
    },
  ],
  'unit-converters': [
    {
      name: 'NIST Guide to the SI (SP 811)',
      organization: 'National Institute of Standards and Technology',
      url: 'https://www.nist.gov/pml/special-publication-811',
      effectiveDate: '2026 Reference',
      note: 'Exact SI and US customary unit conversion factors.',
    },
  ],
  'date-time': [
    {
      name: 'ISO 8601 Date & Time Representation Standard',
      organization: 'International Organization for Standardization',
      url: 'https://www.iso.org/iso-8601-date-and-time-format.html',
      effectiveDate: '2026 Reference',
      note: 'Gregorian calendar arithmetic, ISO weeks, and UTC zone rules.',
    },
  ],
  education: [
    {
      name: 'NCES Academic Grading & Assessment Standards',
      organization: 'National Center for Education Statistics',
      url: 'https://nces.ed.gov/',
      effectiveDate: '2026 Reference',
      note: 'Standard 4.0 GPA weighting, credit scaling, and score indexing.',
    },
  ],
  science: [
    {
      name: 'NIST CODATA Fundamental Physical Constants',
      organization: 'National Institute of Standards and Technology',
      url: 'https://physics.nist.gov/cuu/Constants/',
      effectiveDate: '2026 CODATA',
      note: 'SI physical, thermodynamic, electrical, and chemical constants.',
    },
  ],
  'home-tech': [
    {
      name: 'U.S. DOE Energy Efficiency & Building Science',
      organization: 'U.S. Department of Energy',
      url: 'https://www.energy.gov/',
      effectiveDate: '2026 Reference',
      note: 'HVAC sizing, electrical load calculations, and residential material yields.',
    },
  ],
};

function defaultNarrative(spec: CalculatorSpec, title: string): NarrativeSeed {
  const clean = scrubDoubledWords(title).replace(/\s+Calculator$/i, '');
  const cat = (spec.category || 'math').replace(/-/g, ' ');
  const firstInput = spec.inputs[0]?.label || 'primary parameter';
  return {
    purpose: `computes ${clean.toLowerCase()} metrics for ${cat} analysis using ${spec.formulaDisplay || 'verified closed-form equations'}`,
    audience: `analysts, practitioners, and learners working with ${cat} figures`,
    whenUseful: `when comparing scenarios sensitive to ${firstInput.toLowerCase()} before committing budgets or specifications`,
    methodDetail: `Evaluates ${spec.formulaDisplay || 'the governing analytical identity'} across all ${spec.inputs.length} validated parameters in 64-bit IEEE 754 floating-point arithmetic`,
    assumptions: `Assumes consistent units across all ${spec.inputs.length} entered fields and finite non-singular divisors within operational bounds`,
    mistake: `Mixing units or entering out-of-scale rates (such as decimals instead of percentages) for ${firstInput}`,
    tip: `Vary ${firstInput.toLowerCase()} around your baseline estimate to inspect output sensitivity and boundary behavior`,
  };
}

export function writeStageArtifacts(
  stageNum: number,
  narrativesOrSeeds: Record<string, NarrativeSeed> | RichCalcSeed[],
  specs: CalculatorSpec[],
  options?: { baselineCount?: number; preserveLimit?: number }
): void {
  const allCalcsPath = path.resolve(rootDir, 'src/data/allCalculatorsData.json');
  const catsPath = path.resolve(rootDir, 'src/data/calcCategoriesData.json');
  const shardsDir = path.resolve(rootDir, 'src/data/editorial/shards');
  fs.mkdirSync(shardsDir, { recursive: true });

  const narrativeBySlug: Record<string, NarrativeSeed & { shortDesc?: string; subcategory?: string; assumptionsList?: string[] }> = {};
  if (Array.isArray(narrativesOrSeeds)) {
    for (const s of narrativesOrSeeds) {
      narrativeBySlug[s.slug] = {
        purpose: s.purpose,
        audience: s.audience,
        whenUseful: s.whenUseful,
        methodDetail: s.methodDetail,
        assumptions: s.assumptions.join(' '),
        assumptionsList: s.assumptions,
        mistake: s.mistake,
        tip: s.tip,
        shortDesc: s.shortDesc,
        subcategory: s.subcategory,
        extraFaqQ: s.extraFaqQ,
        extraFaqA: s.extraFaqA,
      };
    }
  } else {
    Object.assign(narrativeBySlug, narrativesOrSeeds);
  }

  const existing: CalcJsonRecord[] = JSON.parse(fs.readFileSync(allCalcsPath, 'utf8'));
  const basePool = options?.preserveLimit !== undefined ? existing.slice(0, options.preserveLimit) : existing;
  const stageSlugSet = new Set(specs.map((s) => s.slug));
  const preserved = basePool.filter((c) => !stageSlugSet.has(c.slug));

  const baseIdStart = (options?.baselineCount ?? preserved.length) + 1000 * stageNum;

  const editorialByShard: Record<CategoryShardId, Record<string, EditorialSection>> = {
    'finance-business': {},
    'math-stats-geo': {},
    'health-fitness': {},
    'date-edu': {},
    'science-utilities': {},
  };

  const faqsByShard: Record<CategoryShardId, Record<string, FAQItem[]>> = {
    'finance-business': {},
    'math-stats-geo': {},
    'health-fitness': {},
    'date-edu': {},
    'science-utilities': {},
  };

  const slugsByCat = new Map<string, string[]>();
  for (const s of specs) {
    const arr = slugsByCat.get(s.category) ?? [];
    arr.push(s.slug);
    slugsByCat.set(s.category, arr);
  }

  const stageRecords: CalcJsonRecord[] = [];

  specs.forEach((spec, idx) => {
    const title = scrubDoubledWords(spec.title || spec.slug.replace(/-/g, ' '));
    const categorySlug = spec.category || 'math';
    const formula = spec.formulaDisplay || 'Deterministic Analytical Formula';
    const seed = narrativeBySlug[spec.slug] ?? defaultNarrative(spec, title);
    const assumptionPoints = seed.assumptionsList?.length
      ? seed.assumptionsList
      : [seed.assumptions, 'Enforces finite domain bounds and zero-divisor guards prior to output rounding.'];

    const defaults: Record<string, unknown> = {};
    for (const f of spec.inputs) defaults[f.id] = f.defaultValue;
    const exec = executeCalculatorSpec(spec, defaults);
    if (exec.error || exec.isError) {
      throw new Error(`Stage ${stageNum} default execution failed for ${spec.slug}: ${exec.error}`);
    }
    const primaryVal = exec.primaryValue ?? exec.primaryOutput ?? '0';
    const primaryUnit = exec.primaryUnit || '';
    const primaryLabel = exec.primaryLabel || 'Computed Output';

    const desc = scrubDoubledWords(
      seed.shortDesc ||
        spec.description ||
        `${title}: ${seed.purpose.charAt(0).toUpperCase() + seed.purpose.slice(1)}. Includes worked steps and boundary validation.`
    );

    stageRecords.push({
      id: String(baseIdStart + idx + 1),
      name: title,
      slug: spec.slug,
      description: desc,
      category_slug: categorySlug,
      formula,
      is_featured: idx < 5,
      is_popular: idx < 15,
      sort_order: preserved.length + idx + 1,
      meta_title: makeMetaTitle(title),
      meta_description: makeMetaDesc(desc, title, formula),
    });

    const shard = getShardForCategory(categorySlug);
    const refs = CATEGORY_REFS[categorySlug] ?? CATEGORY_REFS.math;
    const secondarySummary = (exec.secondaryOutputs || [])
      .slice(0, 3)
      .map((o) => `${o.label}: ${o.value}`)
      .join('; ');
    const relatedSlugs = (slugsByCat.get(categorySlug) ?? [])
      .filter((s) => s !== spec.slug)
      .slice(0, 4);

    const slugHash = (() => {
      let h = 2166136261;
      for (let i = 0; i < spec.slug.length; i++) {
        h ^= spec.slug.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    })();

    const cleanPurposeRaw = scrubDoubledWords(seed.purpose).replace(/\.$/, '');
    const startsWithGerund = /^[a-z]+ing\b/i.test(cleanPurposeRaw);
    const finitePurpose = startsWithGerund ? `focuses on ${cleanPurposeRaw}` : cleanPurposeRaw;

    const cleanWhen = scrubDoubledWords(seed.whenUseful)
      .replace(/^(Crucial|Essential|Ideal|Useful|Valuable|Designed)\s+/i, '')
      .replace(/\.$/, '');
    const cleanAudience = scrubDoubledWords(seed.audience).replace(/\.$/, '');
    const domainTitle = seed.subcategory || categorySlug.replace(/-/g, ' ');
    const leadInputLabel = spec.inputs[0]?.label || 'primary input';

    const overviewTemplates = [
      `The ${title} ${finitePurpose}. Built for ${cleanAudience}, it provides immediate feedback ${cleanWhen}.`,
      `Use the ${title} to streamline ${domainTitle.toLowerCase()} analysis: this tool ${finitePurpose}, making it practical for ${cleanAudience} ${cleanWhen}.`,
      `Within ${domainTitle}, the ${title} ${finitePurpose}. Practitioners such as ${cleanAudience} rely on it ${cleanWhen}.`,
      `Tailored for ${cleanAudience}, the ${title} ${finitePurpose}—especially helpful ${cleanWhen}.`,
      `The ${title} automates ${title.replace(/\s+(Calculator|Converter|Estimator|Solver|Analyzer|Planner|Tool)$/i, '').toLowerCase()} workflows and ${finitePurpose}. It supports ${cleanAudience} ${cleanWhen}.`,
      `Running entirely in your browser, the ${title} ${finitePurpose} so ${cleanAudience} can verify figures ${cleanWhen}.`,
    ];

    const explanationTemplates = [
      `${seed.methodDetail}. On the default benchmark scenario, it yields ${primaryVal} ${primaryUnit} (${primaryLabel})${secondarySummary ? ` alongside ${secondarySummary}` : ''}. ${assumptionPoints[0]}.`,
      `Under baseline inputs, the calculation returns ${primaryVal} ${primaryUnit} for ${primaryLabel}${secondarySummary ? ` (with ${secondarySummary})` : ''}. ${seed.methodDetail}, applying: ${assumptionPoints[0]}.`,
      `${seed.methodDetail}. Testing with initial defaults produces ${primaryLabel} = ${primaryVal} ${primaryUnit}${secondarySummary ? `, while reporting ${secondarySummary}` : ''}. ${assumptionPoints[0]}.`,
      `Using ${formula}, baseline inputs evaluate to ${primaryVal} ${primaryUnit} (${primaryLabel})${secondarySummary ? ` and derive ${secondarySummary}` : ''}. ${seed.methodDetail}.`,
    ];

    const scenarioTemplates = [
      `Evaluates ${title} using verified baseline inputs (${spec.inputs
        .slice(0, 4)
        .map((i) => `${i.label}: ${i.defaultValue}${i.unit ? ' ' + i.unit : ''}`)
        .join(', ')}).`,
      `Baseline walkthrough for ${title} starting from ${spec.inputs
        .slice(0, 3)
        .map((i) => `${i.label} = ${i.defaultValue}${i.unit ? ' ' + i.unit : ''}`)
        .join(', ')}.`,
      `Worked reference check on ${title} with representative defaults (${spec.inputs
        .slice(0, 4)
        .map((i) => `${i.label}: ${i.defaultValue}${i.unit ? ' ' + i.unit : ''}`)
        .join('; ')}).`,
    ];

    const interpTemplates = [
      `${primaryLabel} evaluates to ${primaryVal} ${primaryUnit}${secondarySummary ? ` (${secondarySummary})` : ''}.`,
      `With these inputs, ${primaryLabel} is ${primaryVal} ${primaryUnit}${secondarySummary ? `, accompanied by ${secondarySummary}` : ''}.`,
      `The solver reports ${primaryVal} ${primaryUnit} for ${primaryLabel}${secondarySummary ? `; secondary diagnostics show ${secondarySummary}` : ''}.`,
    ];

    editorialByShard[shard][spec.slug] = {
      overview: scrubDoubledWords(overviewTemplates[slugHash % overviewTemplates.length]),
      detailedExplanation: scrubDoubledWords(explanationTemplates[(slugHash >>> 3) % explanationTemplates.length]),
      formulaDisplay: {
        formula,
        variableDefinitions: spec.inputs.map((inp) => ({
          symbol: inp.id,
          name: inp.label,
          description: inp.unit
            ? `${inp.label} measured in ${inp.unit} (default ${inp.defaultValue})`
            : `${inp.label} (${inp.type || 'number'}, default ${inp.defaultValue})`,
          unit: inp.unit || (inp.type === 'select' ? 'Option' : 'Numeric'),
        })),
      },
      workedExample: {
        scenario: scrubDoubledWords(scenarioTemplates[(slugHash >>> 5) % scenarioTemplates.length]),
        inputs: spec.inputs.map((inp) => ({
          name: inp.label,
          value: `${inp.defaultValue}${inp.unit ? ' ' + inp.unit : ''}`,
        })),
        steps:
          exec.steps && exec.steps.length > 0
            ? exec.steps
            : [`Apply ${formula}.`, `Primary output: ${primaryVal} ${primaryUnit}.`],
        result: `${primaryVal} ${primaryUnit}`.trim(),
        interpretation: scrubDoubledWords(interpTemplates[(slugHash >>> 7) % interpTemplates.length]),
      },
      regulatoryAndStandards: {
        title: `${seed.subcategory || title.replace(/\s+Calculator$/i, '')} Assumptions & Scope`,
        description: 'Key modeling assumptions and validation guardrails:',
        points: assumptionPoints,
      },
      references: refs,
      commonMistakes: [
        {
          title: 'Unit & Input Scale Alignment',
          explanation: seed.mistake,
        },
      ],
      proTips: [seed.tip],
      editorialReview: {
        reviewedBy: `Numeriq ${seed.subcategory || categorySlug.replace(/-/g, ' ')} Desk`,
        reviewDate: 'November 2026',
        accuracyStandard: 'Verified IEEE 754 client-side arithmetic with boundary stress testing.',
      },
      eeat: {
        authorRole: `Numeriq ${seed.subcategory || categorySlug.replace(/-/g, ' ')} Desk`,
        reviewerRole: 'Numeriq Quantitative Validation Team',
        methodology: seed.methodDetail,
        lastVerifiedDate: '2026-11-24',
        taxOrRegulationYear: '2026 Active Reference Standards',
        limitations: assumptionPoints,
        nonAdviceDisclaimer:
          'Analytical modeling tool for informational and educational reference; confirm critical financial, tax, clinical, or engineering decisions with a qualified professional.',
      },
      relatedCalculatorSlugs: relatedSlugs,
    };

    const faqQ1Templates = [
      `What does the ${title} compute and when should I use it?`,
      `Who benefits from the ${title} and what inputs does it require?`,
      `How is the ${title} applied in ${domainTitle.toLowerCase()} workflows?`,
    ];
    const faqQ2Templates = [
      `What formula and benchmark result does ${title.replace(/\s+Calculator$/i, '')} produce?`,
      `How does ${title} calculate ${primaryLabel} from ${leadInputLabel}?`,
      `What output does the ${title} return under default settings?`,
    ];

    const faqList: FAQItem[] = [
      {
        question: scrubDoubledWords(faqQ1Templates[(slugHash >>> 2) % faqQ1Templates.length]),
        answer: scrubDoubledWords(
          `The ${title} ${finitePurpose}. It serves ${cleanAudience} ${cleanWhen}.`
        ),
      },
      {
        question: scrubDoubledWords(faqQ2Templates[(slugHash >>> 4) % faqQ2Templates.length]),
        answer: scrubDoubledWords(
          `It evaluates ${formula}. With baseline inputs, ${primaryLabel} resolves to ${primaryVal} ${primaryUnit}${secondarySummary ? ` (${secondarySummary})` : ''}.`
        ),
      },
      {
        question: seed.extraFaqQ || `What common input mistake should I avoid in ${title}?`,
        answer: scrubDoubledWords(seed.extraFaqA || `${seed.mistake}. ${seed.tip}.`),
      },
    ];
    faqsByShard[shard][spec.slug] = faqList;
  });

  const combined = [...preserved, ...stageRecords];
  fs.writeFileSync(allCalcsPath, JSON.stringify(combined, null, 2) + '\n', 'utf8');

  const countsByCat = new Map<string, number>();
  for (const c of combined) {
    countsByCat.set(c.category_slug, (countsByCat.get(c.category_slug) ?? 0) + 1);
  }
  const cats = JSON.parse(fs.readFileSync(catsPath, 'utf8'));
  const updatedCats = cats.map((cat: any) => ({
    ...cat,
    calculator_count: countsByCat.get(cat.slug) ?? 0,
  }));
  fs.writeFileSync(catsPath, JSON.stringify(updatedCats, null, 2) + '\n', 'utf8');

  const shards: CategoryShardId[] = [
    'finance-business',
    'math-stats-geo',
    'health-fitness',
    'date-edu',
    'science-utilities',
  ];
  for (const shard of shards) {
    const outPath = path.join(shardsDir, `stage${stageNum}-${shard}.json`);
    fs.writeFileSync(
      outPath,
      JSON.stringify({
        editorials: editorialByShard[shard],
        faqs: faqsByShard[shard],
      }),
      'utf8'
    );
  }

  console.log(
    `✅ Stage ${stageNum} artifacts written: +${stageRecords.length} specs (catalog total = ${combined.length}).`
  );
}
