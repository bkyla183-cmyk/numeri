import allCalcs from '../src/data/allCalculatorsData.json';
import { getFaqsForCalculator } from '../src/data/calculatorFaqs.ts';
import { getCalculatorEditorial } from '../src/data/calculatorEditorial.ts';
import { getCalculatorSpec } from '../src/data/calculatorRegistry/index.ts';
import p3FaqOverridesData from '../src/data/editorial/p3FaqOverrides.json';
import faqOriginLedgerData from '../src/data/editorial/faqOriginLedger.json';
import launchIndexSetData from '../src/config/launchIndexSet.json';
import { isIndexableCalculator } from '../src/config/features.ts';
import { buildFallbackEditorial } from '../src/data/editorialFallback.ts';
import { enrichCoreEditorial } from '../src/data/editorial/core75EeatEnrichment.ts';

interface CalcRow {
  slug: string;
  name: string;
  category_slug: string;
  formula?: string;
}

const FALLBACK_REVIEW_GUARD = [
  getCalculatorEditorial('__quality_fallback_review_guard__', 'Quality Fallback Calculator', 'math', 'f(x)'),
  buildFallbackEditorial('Quality Fallback Calculator', 'math', 'f(x)'),
];
const fallbackNoSpecGuard = getCalculatorEditorial(
  '__quality_fallback_no_spec_guard__',
  'Quality Fallback Calculator',
  'math',
  'f(x)',
);
const fallbackReviewMetadataViolations = [
  ...FALLBACK_REVIEW_GUARD
    .filter((ed) =>
      ed.editorialReview.reviewedBy !== 'Automated fallback — not independently reviewed' ||
      ed.editorialReview.reviewDate !== 'Not reviewed' ||
      !ed.editorialReview.accuracyStandard.includes('not an independent accuracy review')
    )
    .map((ed) => ({
      reviewedBy: ed.editorialReview.reviewedBy,
      reviewDate: ed.editorialReview.reviewDate,
      accuracyStandard: ed.editorialReview.accuracyStandard,
    })),
  ...(fallbackNoSpecGuard.workedExample.result !== 'Unavailable' ||
      !fallbackNoSpecGuard.workedExample.interpretation.includes('No numeric result')
    ? [{ fallbackResult: fallbackNoSpecGuard.workedExample.result, interpretation: fallbackNoSpecGuard.workedExample.interpretation }]
    : []),
];
const enrichedEeatGuard = enrichCoreEditorial('__quality_eeat_guard__', 'finance', {
  overview: 'Quality assurance fixture.',
  detailedExplanation: 'Quality assurance fixture.',
  formulaDisplay: { formula: 'x', variableDefinitions: [] },
  workedExample: { scenario: 'Fixture', inputs: [], steps: [], result: '1', interpretation: 'Fixture.' },
  regulatoryAndStandards: { title: 'Fixture', description: 'Fixture', points: [] },
  commonMistakes: { title: 'Fixture', explanation: 'Fixture' },
  proTips: [],
  editorialReview: { reviewedBy: 'Fixture', reviewDate: 'Fixture', accuracyStandard: 'Fixture' },
} as any);
const eeatMetadataViolations = [
  ...(enrichedEeatGuard.editorialReview?.reviewedBy !== 'Not independently reviewed'
    ? ['editorialReview.reviewedBy must not imply independent review']
    : []),
  ...(enrichedEeatGuard.editorialReview?.reviewDate !== 'Not reviewed'
    ? ['editorialReview.reviewDate must not imply a completed review']
    : []),
  ...(enrichedEeatGuard.eeat?.reviewerRole !== 'Not independently reviewed'
    ? ['eeat.reviewerRole must state that no independent review occurred']
    : []),
  ...(enrichedEeatGuard.eeat?.lastVerifiedDate !== 'Not independently verified'
    ? ['eeat.lastVerifiedDate must not assert an unsupported verification date']
    : []),
  ...(enrichedEeatGuard.eeat?.authorRole !== 'Numeriq content publisher'
    ? ['eeat.authorRole must identify the publisher without inventing a reviewer desk']
    : []),
];

const MIN_FAQ_ANSWER_LEN = 100;
const MIN_FAQ_COUNT = 2;
const MAX_FAQ_COUNT = 4;
const MAX_PAGES_PER_4WORD_STEM = 5;
const MAX_PAGES_PER_NORM_QUESTION = 5;
const MAX_PAGES_PER_LAST6_WORDS = 5;
const MAX_PAGES_PER_SKELETON = 5;
const MAX_PAGES_PER_R1_STRUCTURE = 10;
const MAX_PAGES_PER_F1_STRUCTURE = 5;
const MIN_OVERVIEW_LEN = 250;
const YES_NO_RE = /^(yes|no)\.?$/i;

const BANNED_QUESTION_PHRASES_RE =
  /(default inputs evaluated|default result|default measurement|how are the default|how do the default|default benchmark result)/i;

// Raw label unit dump like "Principal ($) is 10,000 $" or "Rate (%) is 5 %"
const RAW_UNIT_DUMP_RE =
  /\((?:\$|%|€|£|¥|km|kg|lb|lbs|ft|in|cm|mm|m|s|ms|hr|hrs|min|deg|°|px|mb|gb|tb|hz|khz|mhz|v|a|w|kw|j|pa|bar|psi|mol|l|ml)\)\s+(?:is|of|=|at)\s+[0-9]/i;

// Citing a reference org/name as authority for boundary conventions (e.g. "what Wikipedia conventions govern...")
const REF_AUTHORITY_CONVENTION_RE =
  /\b(?:what|which)\b[^?]{0,80}\b(?:conventions?|standards?|guidelines?)\b[^?]{0,40}\bgovern\b/i;

// F1(c): Generated "limits + reference" filler answers (valid ranges belong in limitations)
const LIMITS_ONLY_ANSWER_RE =
  /^(?:supported numeric ranges include|valid numeric bounds include|every input in the .+ is checked for finite numeric validity)/i;

// F1(c): False-premise comparative questions when only one input is varied
const FALSE_PREMISE_QUESTION_RE =
  /^(?:why did changing .+ shift .+ more than changing .+|between .+ and .+, which lever moves .+|does tweaking .+ matter more than tweaking .+|which input drives the biggest swing)/i;

// F1(a): "What if" / perturbation questions whose number must appear in the answer
const WHAT_IF_QUESTION_RE =
  /\b(what if|instead of|turns out to be|set to|moves? to|shifts? from|raising .+ to|lowering .+ to|recalculate .+ using|swap .+ from|updated to|ends up at|becomes )\b/i;

// F1(b): Parse perturbed input label and value from answer
const CHANGE_ANS_PARSE_RE =
  /changing (.+?) from [^\d-]*(-?[\d,]+(?:\.\d+)?)[^]*? to [^\d-]*(-?[\d,]+(?:\.\d+)?)/i;

const R1_BANNED_STRUCTURES: Array<{ id: string; re: RegExp; limit: number }> = [
  {
    id: 'when-more-appropriate-for-verifying',
    re: /\bwhen is\b.+\b(?:more appropriate|more suitable|better suited)\b.+\bfor (?:verifying|checking)\b/i,
    limit: MAX_PAGES_PER_R1_STRUCTURE,
  },
  {
    id: 'differ-from-approximations-when-evaluating',
    re: /\bhow does\b.+\bdiffer from\b.+\b(?:approximations?|shortcuts?|rules?\s+of\s+thumb)\b.+\bwhen (?:evaluating|calculating|estimating|computing)\b/i,
    limit: MAX_PAGES_PER_R1_STRUCTURE,
  },
  {
    id: 'conventions-govern-near-boundary',
    re: /\b(?:what|which)\b.+\b(?:conventions?|standards?)\b.+\bgovern\b.+\bnear (?:boundary|edge|limit)/i,
    limit: MAX_PAGES_PER_R1_STRUCTURE,
  },
  {
    id: 'starting-from-input-what-steps-lead',
    re: /\bstarting from\b.+\bof\s+[^,?]+,?\s+what steps\s+(?:lead to|yield|produce|give)\b/i,
    limit: MAX_PAGES_PER_R1_STRUCTURE,
  },
  {
    id: 'can-handle-zero-negative-extreme',
    re: /\bcan\b.+\bhandle\b.+\b(?:zero|negative|extreme)\b.+\bvalues?\b/i,
    limit: MAX_PAGES_PER_R1_STRUCTURE,
  },
];

// F1(d): Additional 6 banned structures (max 5 pages each)
const F1_BANNED_STRUCTURES: Array<{ id: string; re: RegExp; limit: number }> = [
  {
    id: 'f1d-how-sensitive-adjusting',
    re: /\bhow sensitive is\b.+\bwhen adjusting\b.+\b(?:alongside|together with)\b/i,
    limit: MAX_PAGES_PER_F1_STRUCTURE,
  },
  {
    id: 'f1d-scale-steeply-moves-to',
    re: /\bdoes\b.+\b(?:scale|change)\s+(?:steeply|sharply)\s+when\b.+\bmoves?\s+to\b/i,
    limit: MAX_PAGES_PER_F1_STRUCTURE,
  },
  {
    id: 'f1d-differ-from-another-calculator',
    re: /\b(?:can|could)\b.+\bmake\b.+\bdiffer from another calculator\b/i,
    limit: MAX_PAGES_PER_F1_STRUCTURE,
  },
  {
    id: 'f1d-differ-from-unadjusted-lookup-shortcut',
    re: /\bhow does\b.+\bdiffer from\b.+\bwhen (?:evaluating|calculating|estimating|computing)\b/i,
    limit: MAX_PAGES_PER_F1_STRUCTURE,
  },
  {
    id: 'f1d-for-context-which-formula-links',
    re: /^for [^,]{3,50},\s+(?:what|which) formula (?:links|connects)\b/i,
    limit: MAX_PAGES_PER_F1_STRUCTURE,
  },
  {
    id: 'f1d-walk-me-through-explain-when',
    re: /^(?:walk me through|explain to me)\b.+\bwhen\b/i,
    limit: MAX_PAGES_PER_F1_STRUCTURE,
  },
];

const ALL_STRUCTURES = [...R1_BANNED_STRUCTURES, ...F1_BANNED_STRUCTURES];

const STOP_WORDS = new Set([
  'calculator', 'converter', 'checker', 'solver', 'estimator', 'planner', 'tool',
  'the', 'and', 'for', 'with', 'from', 'into', 'per', 'via', 'using', 'of', 'to', 'in',
  'on', 'at', 'by', 'or', 'a', 'an', 'is', 'are', 'do', 'does', 'did', 'how', 'what',
  'which', 'why', 'when', 'where', 'who', 'can', 'could', 'should', 'would', 'will',
  'if', 'i', 'my', 'your', 'its', 'it', 'this', 'that', 'these', 'those', 'be', 'as',
  'not', 'no', 'than', 'then', 'about', 'near', 'more', 'less', 'most', 'only', 'just',
  'much', 'many', 'get', 'give', 'set', 'take', 'make', 'use', 'used', 'work', 'works',
  'out', 'up', 'down', 'off', 'over', 'under', 'after', 'before', 'between', 'here',
  'there', 'they', 'them', 'their', 'we', 'our', 'you', 'he', 'she', 'his', 'her',
  'so', 'but', 'also', 'still', 'even', 'very', 'too', 'same', 'new', 'old', 'real',
  'say', 'let', 'see', 'show', 'run', 'check', 'figure', 'number', 'numbers', 'value',
  'values', 'result', 'results', 'output', 'answer', 'instead', 'actually', 'happen',
  'happens', 'change', 'changes', 'changed', 'move', 'moves', 'shift', 'shifts',
]);

const GENERIC_UNITS = new Set([
  'usd', 'eur', 'gbp', 'cad', 'aud', 'nzd', 'sgd', 'jpy', 'hkd', 'inr', 'chf', 'krw', 'brl',
  'dollars', 'dollar', 'euros', 'euro', 'pounds', 'pound', 'yen', 'percent', 'percentage', 'pct',
  'years', 'year', 'yr', 'yrs', 'months', 'month', 'mo', 'mos', 'weeks', 'week', 'wk', 'days', 'day',
  'hours', 'hour', 'hr', 'hrs', 'minutes', 'minute', 'min', 'seconds', 'second', 'sec', 'ms',
  'kg', 'g', 'mg', 'mcg', 'ug', 'lb', 'lbs', 'oz', 'ton', 'tons', 'km', 'm', 'cm', 'mm', 'nm',
  'mi', 'miles', 'mile', 'ft', 'feet', 'foot', 'in', 'inch', 'inches', 'yd', 'yards',
  'l', 'ml', 'dl', 'gal', 'qt', 'pt', 'cup', 'cups', 'tbsp', 'tsp', 'fl', 'kwh', 'kw', 'mw',
  'w', 'watts', 'watt', 'v', 'volts', 'volt', 'a', 'amps', 'amp', 'ohm', 'ohms', 'hz', 'khz',
  'mhz', 'ghz', 'pa', 'kpa', 'mpa', 'bar', 'psi', 'atm', 'j', 'kj', 'mj', 'kcal', 'cal', 'btu',
  'deg', 'rad', 'rpm', 'mph', 'kph', 'kmh', 'bps', 'kbps', 'mbps', 'gbps', 'kb', 'mb', 'gb', 'tb',
  'px', 'em', 'rem', 'dpi', 'ppi', 'mol', 'mmol', 'meq', 'iu', 'mmhg', 'bpm', 'sqft', 'sqm',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[0-9]+(?:[.,][0-9]+)*/g, ' ')
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function extractNumbers(text: string): number[] {
  return [...text.matchAll(/(?<![a-zA-Z0-9_])(\d{1,3}(?:,\d{3})*(?:\.\d+)?|\d+(?:\.\d+)?)(?![a-zA-Z0-9_])/g)]
    .map((m) => Number(m[1].replace(/,/g, '')))
    .filter((n) => Number.isFinite(n));
}

function cleanLabel(raw: string): string {
  return String(raw || '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*\[[^\]]*\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function get4WordStem(question: string): string {
  const tokens = question
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return tokens.slice(0, 4).join(' ');
}

function normalizeQuestionTemplate(
  question: string,
  calcName: string,
  slug: string
): { norm: string; last6: string } {
  const topicTokens = new Set<string>();
  const rawTopic = `${calcName} ${slug.replace(/-/g, ' ')}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/);
  for (const t of rawTopic) {
    if (t.length >= 2 && !STOP_WORDS.has(t)) topicTokens.add(t);
  }
  const words = tokenize(question).filter(
    (w) => !topicTokens.has(w) && w !== 'calculator' && w !== 'converter'
  );
  return {
    norm: words.join(' ').trim(),
    last6: words.slice(-6).join(' ').trim(),
  };
}

function buildSkeleton(
  question: string,
  calc: CalcRow,
  refNames: string[]
): string {
  const removeTokens = new Set<string>();
  const addFrom = (str: unknown) => {
    if (typeof str !== 'string' || !str) return;
    for (const t of tokenize(str)) {
      if (t.length >= 2 && !STOP_WORDS.has(t)) {
        removeTokens.add(t);
      }
    }
  };

  addFrom(calc.name);
  addFrom(calc.slug.replace(/-/g, ' '));
  for (const r of refNames) addFrom(r);

  const spec: any = getCalculatorSpec(calc.slug);
  if (spec) {
    const defaults: Record<string, any> = {};
    for (const inp of spec.inputs || []) {
      addFrom(inp.label);
      addFrom(inp.unit);
      addFrom(inp.id);
      if (inp.options) {
        for (const opt of inp.options) addFrom(opt.label);
      }
      defaults[inp.id] = inp.defaultValue;
    }
    try {
      const res: any = spec.calculate(defaults);
      if (res) {
        addFrom(res.primary?.label ?? res.primaryLabel);
        addFrom(res.primary?.unit ?? res.primaryUnit);
        for (const s of res.secondary || res.secondaryOutputs || []) {
          addFrom(s.label);
          addFrom(s.unit);
        }
      }
    } catch {}
  }

  const words = tokenize(question).filter(
    (w) =>
      !removeTokens.has(w) &&
      !GENERIC_UNITS.has(w) &&
      w !== 'calculator' &&
      w !== 'converter'
  );
  return words.join(' ').trim();
}

function isAnswerRelevant(question: string, answer: string, calcName: string, spec?: any): boolean {
  const qTokens = tokenize(question).filter(
    (w) => w.length >= 2 && !STOP_WORDS.has(w) && !GENERIC_UNITS.has(w)
  );
  const aLower = answer.toLowerCase();
  const qNums = extractNumbers(question);
  const aNums = extractNumbers(answer);
  const hasSharedNum = qNums.length > 0 && qNums.some((qn) => aNums.includes(qn));
  const topicTokens = tokenize(calcName).filter(
    (w) => w.length >= 3 && !STOP_WORDS.has(w) && !GENERIC_UNITS.has(w)
  );
  if (spec?.inputs) {
    for (const i of spec.inputs) {
      for (const w of tokenize(`${i.label || ''} ${i.unit || ''}`)) {
        if (w.length >= 3 && !STOP_WORDS.has(w)) topicTokens.push(w);
      }
    }
  }
  const matchToken = (t: string) => {
    const stem = t.length >= 6 ? t.slice(0, Math.max(4, t.length - 2)) : t.length >= 5 ? t.slice(0, t.length - 1) : t;
    return aLower.includes(t) || aLower.includes(stem);
  };
  const hasKeyNoun =
    qTokens.length === 0 ||
    hasSharedNum ||
    /[=≥≤²³√π∑∫]|n₀|χ²|\bn\(s\s*\+\s*1\)\/2/.test(answer) ||
    qTokens.some(matchToken) ||
    topicTokens.some(matchToken) ||
    /\b(standard error|discordant pairs|marginal rate|between-subject|peaks at the mean)\b/i.test(answer);
  const hasNumOrCondition =
    /\d/.test(answer) ||
    /\b(if|when|whenever|unless|whether|because|therefore|where|while|once|until|either|without|instead|whereas|each|every|both|same|separate|between|automatically|formula|equation|ratio|threshold|cap|limit|zero|negative|positive|undefined|infinity|increases?|decreases?|doubles?|halves?|shrinks?|grows?|exceeds?|equals?|leaves?|reflect\w*|divid\w*|multipl\w*|subtract\w*|add\w*|simplif\w*|reduc\w*|calculat\w*|comput\w*|evaluat\w*|estimat\w*|eliminat\w*|smooth\w*|offset\w*|percent\w*|rate|depends|higher|lower|greater|smaller|minimum|maximum|extreme|excessive|interest|principal|payment|balance|amortiz\w*|compound\w*|margin|tax|credits?|deduct\w*|bracket|cost|costs|fee|fees|price|income|expense\w*|reserve|budget|account|savings|proportional|linear|exponential|logarithm\w*|slope|parallel|intersect|denominator|numerator|fraction|exponent|power|root|inverse|variance|correlat\w*|probability|distribution|score|scores|risk|dose|unit|units|convert\w*|rounding|applies|before|after|first|total|totals|average|mean|median|standard|range|sample|case|control|require\w*|always|never|only)\b|[=<>≥≤×÷−]/i.test(
      aLower
    );
  return hasKeyNoun && hasNumOrCondition;
}

const emptyFaqAnswers: Array<{ slug: string; index: number; question: string }> = [];
const yesNoFaqAnswers: Array<{ slug: string; index: number; answer: string }> = [];
const shortFaqAnswers: Array<{ slug: string; index: number; len: number; answer: string }> = [];
const limitsOnlyFaqAnswers: Array<{ slug: string; index: number; question: string }> = [];
const g2BannedAnswerTemplates: Array<{ slug: string; index: number; sample: string }> = [];
const falsePremiseFaqQuestions: Array<{ slug: string; index: number; question: string }> = [];
const whatIfNumberMismatches: Array<{ slug: string; index: number; missingNums: number[]; question: string }> = [];
const badStepPerturbations: Array<{ slug: string; index: number; label: string; toVal: number; step: number }> = [];
const irrelevantFaqAnswers: Array<{ slug: string; index: number; question: string }> = [];
const bannedFaqQuestions: Array<{ slug: string; index: number; question: string }> = [];
const rawUnitDumpQuestions: Array<{ slug: string; index: number; question: string }> = [];
const refAuthorityConventionQuestions: Array<{ slug: string; index: number; question: string }> = [];
const badFaqCount: Array<{ slug: string; count: number }> = [];
const emptyOverview: Array<{ slug: string; len: number }> = [];
const emptyWorkedExample: string[] = [];
const emptyFormula: string[] = [];

const answerToSlugs = new Map<string, { raw: string; slugs: Set<string> }>();
const stem4ToSlugs = new Map<string, Set<string>>();
const normQToSlugs = new Map<string, Set<string>>();
const last6ToSlugs = new Map<string, Set<string>>();
const skeletonToSlugs = new Map<string, Set<string>>();
const structureToSlugs = new Map<string, Set<string>>();

for (const calc of allCalcs as CalcRow[]) {
  const ed = getCalculatorEditorial(calc.slug, calc.name, calc.category_slug, calc.formula);
  const refNames: string[] = (ed?.references || []).flatMap((r: any) =>
    [r?.title, r?.name, r?.organization, r?.source].filter((x): x is string => typeof x === 'string')
  );
  const spec: any = getCalculatorSpec(calc.slug);

  const faqs = getFaqsForCalculator(calc.slug, calc.name, calc.category_slug, calc.formula) || [];
  if (faqs.length < MIN_FAQ_COUNT || faqs.length > MAX_FAQ_COUNT) {
    badFaqCount.push({ slug: calc.slug, count: faqs.length });
  }

  const ledgerEntries = (faqOriginLedgerData as { entries?: Record<string, { faqOrigin?: string }> }).entries || {};
  const isHandWritten = ledgerEntries[calc.slug]?.faqOrigin === 'hand-written';

  faqs.forEach((f, idx) => {
    const q = String(f?.question ?? '').trim();
    const ans = String(f?.answer ?? '').trim();
    if (q) {
      if (!isHandWritten && BANNED_QUESTION_PHRASES_RE.test(q)) {
        bannedFaqQuestions.push({ slug: calc.slug, index: idx, question: q });
      }
      if (RAW_UNIT_DUMP_RE.test(q)) {
        rawUnitDumpQuestions.push({ slug: calc.slug, index: idx, question: q });
      }
      if (FALSE_PREMISE_QUESTION_RE.test(q)) {
        falsePremiseFaqQuestions.push({ slug: calc.slug, index: idx, question: q });
      }
      if (REF_AUTHORITY_CONVENTION_RE.test(q)) {
        const qLower = q.toLowerCase();
        const citesRef =
          qLower.includes('wikipedia') ||
          refNames.some((rn) => {
            const tokens = tokenize(rn).filter((t) => t.length >= 4 && !STOP_WORDS.has(t));
            return tokens.some((t) => qLower.includes(t));
          });
        if (citesRef) {
          refAuthorityConventionQuestions.push({ slug: calc.slug, index: idx, question: q });
        }
      }

      for (const st of ALL_STRUCTURES) {
        if (st.re.test(q)) {
          const set = structureToSlugs.get(st.id) || new Set<string>();
          set.add(calc.slug);
          structureToSlugs.set(st.id, set);
        }
      }

      const stem = get4WordStem(q);
      if (stem.split(' ').length >= 4) {
        const set = stem4ToSlugs.get(stem) || new Set<string>();
        set.add(calc.slug);
        stem4ToSlugs.set(stem, set);
      }
      const { norm, last6 } = normalizeQuestionTemplate(q, calc.name, calc.slug);
      if (norm) {
        const set = normQToSlugs.get(norm) || new Set<string>();
        set.add(calc.slug);
        normQToSlugs.set(norm, set);
      }
      if (last6.split(' ').length >= 4) {
        const set = last6ToSlugs.get(last6) || new Set<string>();
        set.add(calc.slug);
        last6ToSlugs.set(last6, set);
      }
      const skel = buildSkeleton(q, calc, refNames);
      if (skel.split(' ').length >= 2) {
        const set = skeletonToSlugs.get(skel) || new Set<string>();
        set.add(calc.slug);
        skeletonToSlugs.set(skel, set);
      }
    }

    if (!ans) {
      emptyFaqAnswers.push({ slug: calc.slug, index: idx, question: q });
      return;
    }
    if (YES_NO_RE.test(ans)) {
      yesNoFaqAnswers.push({ slug: calc.slug, index: idx, answer: ans });
    } else if (ans.length < MIN_FAQ_ANSWER_LEN) {
      shortFaqAnswers.push({ slug: calc.slug, index: idx, len: ans.length, answer: ans });
    }
    if (LIMITS_ONLY_ANSWER_RE.test(ans)) {
      limitsOnlyFaqAnswers.push({ slug: calc.slug, index: idx, question: q });
    }
    // G2: Banned repetitive answer-sentence skeletons, non-answers, and filler audience lists
    if (
      /isolates the direct effect of/i.test(ans) ||
      /All other calculator settings stay fixed so you can see the direct step-level impact/i.test(ans) ||
      /Switching options or scaling .+ re-evaluates/i.test(ans) ||
      /It serves [a-z0-9 ,\/-]+(?:, and | and )[a-z0-9 ,\/-]+ prior to finalizing/i.test(ans)
    ) {
      g2BannedAnswerTemplates.push({ slug: calc.slug, index: idx, sample: ans.slice(0, 90) });
    }

    // F1(a): Check "what if" question number appears in answer (for perturbation FAQs)
    if (q && WHAT_IF_QUESTION_RE.test(q) && CHANGE_ANS_PARSE_RE.test(ans)) {
      const qStripped = q.replace(/\([^)]*\)/g, ' ');
      const qNums = extractNumbers(qStripped);
      const aNums = extractNumbers(ans);
      const missing = qNums.filter(
        (qn) =>
          !calc.name.includes(String(qn)) &&
          !aNums.some((an) =>
            Number.isInteger(an) && Number.isInteger(qn)
              ? an === qn
              : Math.abs(an - qn) <= Math.max(0.001, Math.abs(qn) * 0.00005)
          )
      );
      if (missing.length > 0) {
        whatIfNumberMismatches.push({ slug: calc.slug, index: idx, missingNums: missing, question: q });
      }
    }

    // F1(b): Check step alignment for integer inputs in perturbation answers
    const cm = ans.match(CHANGE_ANS_PARSE_RE);
    if (cm && spec) {
      const ansLabel = cleanLabel(cm[1]);
      const toVal = Number(cm[3].replace(/,/g, ''));
      const inp = (spec.inputs || []).find(
        (i: any) => cleanLabel(i.label) === ansLabel || i.label.toLowerCase() === cm[1].trim().toLowerCase()
      );
      if (inp && typeof inp.step === 'number' && inp.step >= 1 && Number.isInteger(inp.step) && !Number.isInteger(toVal)) {
        badStepPerturbations.push({ slug: calc.slug, index: idx, label: inp.label, toVal, step: inp.step });
      }
    }

    // F1(e): Answer-relevance check
    if (q && !isAnswerRelevant(q, ans, calc.name, spec)) {
      irrelevantFaqAnswers.push({ slug: calc.slug, index: idx, question: q });
    }

    const normAns = ans.toLowerCase().replace(/\s+/g, ' ');
    const entry = answerToSlugs.get(normAns) || { raw: ans, slugs: new Set<string>() };
    entry.slugs.add(calc.slug);
    answerToSlugs.set(normAns, entry);
  });

  const ovLen = (ed?.overview || '').trim().length;
  if (ovLen < MIN_OVERVIEW_LEN) {
    emptyOverview.push({ slug: calc.slug, len: ovLen });
  }
  const hasWorked =
    ed?.workedExample &&
    String(ed.workedExample.scenario ?? '').trim().length > 0 &&
    String(ed.workedExample.result ?? '').trim().length > 0;
  if (!hasWorked) {
    emptyWorkedExample.push(calc.slug);
  }
  if (!ed?.formulaDisplay?.formula || ed.formulaDisplay.formula.trim().length === 0) {
    emptyFormula.push(calc.slug);
  }
}

const duplicateAnswerGroups = [...answerToSlugs.values()]
  .filter((e) => e.slugs.size > 1)
  .map((e) => ({
    count: e.slugs.size,
    sample: e.raw.slice(0, 100),
    slugs: [...e.slugs].sort(),
  }))
  .sort((a, b) => b.count - a.count);

const overusedStems4 = [...stem4ToSlugs.entries()]
  .filter(([, slugs]) => slugs.size > MAX_PAGES_PER_4WORD_STEM)
  .map(([stem, slugs]) => ({ stem, count: slugs.size, slugs: [...slugs].sort().slice(0, 6) }))
  .sort((a, b) => b.count - a.count);

const overusedNormQuestions = [...normQToSlugs.entries()]
  .filter(([, slugs]) => slugs.size > MAX_PAGES_PER_NORM_QUESTION)
  .map(([template, slugs]) => ({ template, count: slugs.size, slugs: [...slugs].sort().slice(0, 6) }))
  .sort((a, b) => b.count - a.count);

const overusedLast6Words = [...last6ToSlugs.entries()]
  .filter(([, slugs]) => slugs.size > MAX_PAGES_PER_LAST6_WORDS)
  .map(([tail, slugs]) => ({ tail, count: slugs.size, slugs: [...slugs].sort().slice(0, 6) }))
  .sort((a, b) => b.count - a.count);

const overusedSkeletons = [...skeletonToSlugs.entries()]
  .filter(([, slugs]) => slugs.size > MAX_PAGES_PER_SKELETON)
  .map(([skeleton, slugs]) => ({ skeleton, count: slugs.size, slugs: [...slugs].sort().slice(0, 6) }))
  .sort((a, b) => b.count - a.count);

const structureCounts = ALL_STRUCTURES.map((st) => ({
  id: st.id,
  count: structureToSlugs.get(st.id)?.size || 0,
  limit: st.limit,
  exceeds: (structureToSlugs.get(st.id)?.size || 0) > st.limit,
}));
const overusedStructures = structureCounts.filter((s) => s.exceeds);

// --- FINAL-3C (H1 & H2) Permanent Content Integrity Gates ---
const H2_UNIT_WORDS = new Set([
  'kg','km','cm','mm','mg','ml','gb','mb','kb','gib','mib','kib','tb','tib','pb','pib','kwh','watt','watts',
  'amp','amps','volt','volts','hz','khz','mhz','ghz','psi','kpa','bar','atm','mol','kat','nkat','mph','rpm',
  'sqft','units','cubic','sq','usd','eur','gbp','cad','aud','sec','min','hrs','days','weeks','months','years',
  'yrs','pct','deg','degrees','rad','radians','liters','grams','meters','feet','inches','pounds','lbs','tons',
  'ounces','oz','btu','kj','mj','ev','nm','um','pa','mpa','gpa','db','bps','kbps','mbps','gbps','iu','n'
]);
const H2_RANDOM_OPENER_RE = /\b(in a quick review|in a quick revision|for the tolerance test|for a margin test|for a range test|for the margin test|for the range test|during a range test|for a homework sample|in a lab check|in a draft update|in the next visit|in a next visit|updated version|on a site sketch|on a shop drawing|on a review log|on a pricing quote|on a tax return|on a network setup|on a problem set)\b/i;
const H1_AUDIENCE_FILLER_RE = /\b(?:It serves [a-z/ -]+,\s+[a-z/ -]+,\s+and\s+[a-z/ -]+|during scenario analysis|when comparing (?:alternatives sensitive to|sensitive alternatives))\b/i;
const H1_STOP = new Set(['the','and','for','with','from','that','this','what','when','where','which','how','does','into','are','can','you','your','its','not','but','all','any','get','use','set','put']);

const h2AnsSkelPages = new Map<string, Set<string>>();
const h2WhatIfByCat = new Map<string, { total: number; whatIf: number }>();
const h2RandomOpeners: string[] = [];
const h1SamePageDupQuestions: Array<{ slug: string; overlap: number }> = [];
const h1AudienceFillerHits: string[] = [];
let h1InputQuoteChecked = 0;

for (const calc of allCalcs as CalcRow[]) {
  const slug = calc.slug;
  const cat = calc.category_slug || 'other';
  const catStat = h2WhatIfByCat.get(cat) || { total: 0, whatIf: 0 };
  catStat.total++;
  const faqs = getFaqsForCalculator(slug);
  const spec = getCalculatorSpec(slug);
  const inLabels = (spec?.inputs || []).map((i: any) => i.label || '');
  const units = (spec?.inputs || []).map((i: any) => i.unit || '').filter(Boolean);
  let outLabels: string[] = [];
  if (spec) {
    try {
      const def = Object.fromEntries(spec.inputs.map((i: any) => [i.id, i.defaultValue]));
      const r = spec.calculate(def);
      outLabels = [r.primaryLabel || '', r.primaryUnit || '', ...(r.secondaryOutputs || []).map((o: any) => o.label || '')];
    } catch {}
  }

  if (Array.isArray(faqs)) {
    const hasWhatIf = faqs.some((f) =>
      /^(Shifting|Adjusting|Moving|Raising|Changing|Updating|Increasing|Bumping|Revising|Setting|Stepping|Altering|Modifying|Replacing|Testing|Advancing|Holding all other)\b/.test(f.answer || '') &&
      /\bfrom\s+[$€£¥₹C]?[-−]?\d/.test(f.answer || '') &&
      /\bto\s+[$€£¥₹C]?[-−]?\d/.test(f.answer || '')
    );
    if (hasWhatIf) catStat.whatIf++;

    // Same-page question Jaccard overlap > 60%
    for (let i = 0; i < faqs.length; i++) {
      const q = faqs[i].question || '';
      const a = faqs[i].answer || '';
      if (/\d/.test(q)) h1InputQuoteChecked++;
      if (H2_RANDOM_OPENER_RE.test(q)) h2RandomOpeners.push(`${slug}[${i}]`);
      if (H1_AUDIENCE_FILLER_RE.test(a) || H1_AUDIENCE_FILLER_RE.test(q)) h1AudienceFillerHits.push(`${slug}[${i}]`);

      const wi = new Set(q.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !H1_STOP.has(w)));
      for (let j = i + 1; j < faqs.length; j++) {
        const wj = new Set((faqs[j].question || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !H1_STOP.has(w)));
        if (wi.size > 0 && wj.size > 0) {
          const inter = [...wi].filter((w) => wj.has(w)).length;
          const jac = inter / new Set([...wi, ...wj]).size;
          if (jac > 0.6) h1SamePageDupQuestions.push({ slug, overlap: Number(jac.toFixed(2)) });
        }
      }

      // Strict answer sentence skeleton (<= 5 pages)
      const phrases = [calc.name || '', ...inLabels, ...outLabels, ...units]
        .map((p) => (p || '').toLowerCase().trim())
        .filter((p) => p.length >= 2)
        .sort((x, y) => y.length - x.length);
      const toks = new Set(
        [calc.name || '', ...inLabels, ...outLabels, ...units]
          .join(' ').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3)
      );
      for (const sent of a.split(/(?<=[.!?])\s+/).filter((x) => x.trim().length > 20)) {
        let s = sent.toLowerCase();
        for (const p of phrases) {
          const cleanP = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          s = s.replace(new RegExp(`(?<![a-z0-9])${cleanP}(?![a-z0-9])`, 'g'), ' ');
        }
        s = s.replace(/[$€£¥₹c]?[-−+]?\d[\d,]*(?:\.\d+)?(?:e[+-]?\d+)?%?/gi, ' <N> ');
        const sk = s.replace(/[^a-z<>\s]/g, ' ').split(/\s+/)
          .filter((w) => w && (w === '<n>' || (!toks.has(w) && !H2_UNIT_WORDS.has(w))))
          .join(' ').replace(/(<n>\s*)+/g, '<N> ').trim();
        if (sk.length < 18) continue;
        if (!h2AnsSkelPages.has(sk)) h2AnsSkelPages.set(sk, new Set());
        h2AnsSkelPages.get(sk)!.add(slug);
      }
    }
  }
  h2WhatIfByCat.set(cat, catStat);
}

const h2OverusedAnswerSkeletons = [...h2AnsSkelPages.entries()]
  .filter(([, set]) => set.size > 5)
  .map(([skeleton, set]) => ({ skeleton, count: set.size }))
  .sort((a, b) => b.count - a.count);

const h2WhatIfCapViolations = [...h2WhatIfByCat.entries()]
  .filter(([, v]) => v.total > 0 && v.whatIf / v.total > 0.35)
  .map(([category, v]) => ({ category, whatIf: v.whatIf, total: v.total, pct: Number(((v.whatIf / v.total) * 100).toFixed(1)) }));

// J1 COHERENCE GATE (replaces repeated-stem / skeleton gates that incentivized synonym rotation)
const J1_BANNED_INJECTED_PHRASES: string[] = [
  'profit summary', 'revenue plan', 'tax computation', 'statutory worksheet',
  'debt schedule', 'lending comparison', 'budget forecast', 'return estimate',
  'capital plan', 'network budget', 'hardware spec check', 'electromagnetic ratio',
  'thermodynamic value', 'kinematic check', 'chemical balance', 'experimental constant',
  'physically valid fiscal projection', 'physically valid', 'spatial measurement',
  'perimeter check', 'surface profile', 'biometric score', 'anthropometric metric',
  'direct proof check', 'algebraic evaluation', 'state calculation', 'SI derivation',
  'unit equivalence', 'base-unit bridge', 'scale translation', 'metrology check',
  'conversion table entry', 'fiscal projection', 'valuation snapshot',
  'reference range check', 'training benchmark', 'wellness indicator',
  'accounting ledger', 'prefix shift', 'patient-care score', 'analytical check',
  'cost worksheet', 'compliance estimate', 'symbolic identity', 'equation readout',
  'canonical output', 'SI scaling factor', 'margin analysis', 'payroll filing',
  'financial projection', 'dimensional ratio', 'mathematical form', 'numerical identity',
  'metabolic calculation', 'pricing model', 'cost sheet', 'balance sheet check',
  'geometric property', 'solid mensuration', 'planar figure', 'engineering estimate',
  'physical quantity', 'clinical index check', 'health metric check', 'lab ratio check',
  'probability mass check', 'statistical summary check', 'data sizing check',
  'system budget', 'load profile check', 'utility estimate', 'household sizing',
];
const j1BannedRes = J1_BANNED_INJECTED_PHRASES.map((p) => ({
  phrase: p,
  re: new RegExp(`\\b${p.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}\\b`, 'i'),
}));

const j1BannedPhraseHits: Array<{ slug: string; phrase: string }> = [];
const j1IncoherentSentences: Array<{ slug: string; sentence: string }> = [];
const J1_STOP = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'your', 'into', 'are', 'was',
  'calculator', 'converter', 'estimator', 'tool', 'using', 'based', 'enter', 'value',
  'values', 'number', 'total', 'rate', 'per', 'unit', 'units', 'min', 'max', 'step',
]);

const p3FaqOverrides = p3FaqOverridesData as Record<string, Array<{ question: string; answer: string }>>;

for (const row of allCalcs as CalcRow[]) {
  const slug = row.slug;
  const spec = getCalculatorSpec(slug);
  const faqs = getFaqsForCalculator(slug, row.name, row.category_slug, row.formula);

  // Build page term set from title, slug, input labels, and output labels
  const termPieces: string[] = [row.name || '', slug.replace(/-/g, ' ')];
  if (spec) {
    termPieces.push(spec.title || '');
    for (const inp of spec.inputs) termPieces.push(inp.label || '', inp.unit || '');
    try {
      const defs: Record<string, any> = {};
      for (const inp of spec.inputs) defs[inp.id] = inp.defaultValue;
      const r: any = spec.calculate(defs);
      termPieces.push(String(r?.primaryLabel || r?.label || ''), String(r?.primaryUnit || r?.unit || ''));
      for (const sec of (r?.secondaryOutputs || r?.secondary || [])) {
        termPieces.push(String(sec?.label || ''));
      }
    } catch { /* ignore */ }
  }
  const pageTerms = new Set(
    termPieces
      .join(' ')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !J1_STOP.has(w))
  );

  for (const faq of faqs) {
    const combined = `${faq.question} ${faq.answer}`;
    for (const { phrase, re } of j1BannedRes) {
      if (re.test(combined)) {
        j1BannedPhraseHits.push({ slug, phrase });
      }
    }
    // Check generated FAQs (or all plain-generated answers) for per-sentence term coherence
    if (p3FaqOverrides[slug]) {
      const sentences = faq.answer
        .split(/(?<=[.!?])\s+/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 35);
      for (const sent of sentences) {
        const words = sent.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(/\s+/);
        const hasTerm = words.some((w) => pageTerms.has(w));
        if (!hasTerm && pageTerms.size > 0) {
          j1IncoherentSentences.push({ slug, sentence: sent.slice(0, 140) });
        }
      }
    }
  }
}

// K4 PLAIN-FAQ HYGIENE GATES
const K4_NON_UNIT_SET = new Set(['', 'numeric', 'option', 'text', 'unitless', '—', '-', 'count', 'none', 'integer', 'boolean', 'select', 'result', 'value', 'sq unit', 'sq units', 'cubic unit', 'cubic units', 'unit', 'units', 'ratio', 'major golden segment (a)']);
const k4AdditionalParamHits: string[] = [];
const k4NonFinanceFeesInLimits: string[] = [];
const k4BadDivisorClaimInLimits: string[] = [];
const k4BadUnitClaimInLimits: string[] = [];
const k4GenericDiffHits: string[] = [];

for (const row of allCalcs as CalcRow[]) {
  const slug = row.slug;
  const cat = row.category_slug || '';
  const spec: any = getCalculatorSpec(slug);
  const faqs = getFaqsForCalculator(slug, row.name, cat, row.formula);

  let hasDiv = false;
  let hasUnits = false;
  if (spec) {
    const code = String(spec.calculate?.toString() || '').replace(/\/\/[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\s*\d+(?:\.\d+)?/g, '');
    hasDiv = /\/|÷/.test(code + (spec.formulaDisplay || ''));
    let pu = '';
    try {
      const defs = Object.fromEntries((spec.inputs || []).map((i: any) => [i.id, i.defaultValue]));
      pu = String(spec.calculate(defs)?.primaryUnit || '');
    } catch {}
    hasUnits = (spec.inputs || []).some((i: any) => i.unit && !K4_NON_UNIT_SET.has(String(i.unit).trim().toLowerCase())) ||
      Boolean(pu && !K4_NON_UNIT_SET.has(pu.trim().toLowerCase()));
  }

  for (const faq of faqs) {
    const q = String(faq.question || '');
    const a = String(faq.answer || '');
    if (/\badditional parameters?\b/i.test(`${q} ${a}`)) {
      k4AdditionalParamHits.push(slug);
    }
    if (/valid input limits for this calculator/i.test(q)) {
      if (cat !== 'finance' && cat !== 'business-tax' && /\b(external fees|local tax rules|local rules|transaction costs)\b/i.test(a)) {
        k4NonFinanceFeesInLimits.push(slug);
      }
      if (spec && !hasDiv && /\b(invalid divisors?|denominator)\b/i.test(a)) {
        k4BadDivisorClaimInLimits.push(slug);
      }
      if (spec && !hasUnits && /\b(mismatched (?:input |clinical )?units|incompatible units)\b/i.test(a)) {
        k4BadUnitClaimInLimits.push(slug);
      }
    }
    if (/different from another calculator/i.test(q)) {
      if (/uses different default constants, unit definitions, or intermediate rounding/i.test(a)) {
        k4GenericDiffHits.push(slug);
      }
    }
  }
}

// J4 FAQ ORIGIN LEDGER COVERAGE + LAUNCH-TIER ORIGIN + K1 FORMULA AUDIT GATES
const faqOriginLedgerCoverageViolations: string[] = [];
const j4LaunchSetOriginViolations: Array<{ slug: string; gateStatus: string }> = [];
const k1LaunchSetFormulaViolations: Array<{ slug: string; formulaAudit: string }> = [];
{
  const lt = launchIndexSetData as { enabled?: boolean; launchIndexSet?: string[]; releaseBatches?: string[][]; activeBatch?: number };
  const ledger = faqOriginLedgerData as {
    totalCalculators?: number;
    counts?: Record<string, number>;
    formulaAuditCounts?: Record<string, number>;
    byCategory?: Record<string, { total?: number }>;
    entries?: Record<string, { category?: string; faqOrigin?: string; gateStatus?: string; formulaAudit?: string }>;
  };
  const rows = allCalcs as CalcRow[];
  const catalogSlugs = new Set(rows.map((row) => row.slug));
  const categoryCounts = new Map<string, number>();
  const originCounts = new Map<string, number>();
  const formulaAuditCounts = new Map<string, number>();

  for (const row of rows) {
    categoryCounts.set(row.category_slug, (categoryCounts.get(row.category_slug) || 0) + 1);
    const entry = ledger.entries?.[row.slug];
    if (!entry) {
      faqOriginLedgerCoverageViolations.push(`Missing FAQ origin ledger entry: ${row.slug}`);
      continue;
    }
    if (entry.category !== row.category_slug) {
      faqOriginLedgerCoverageViolations.push(`FAQ origin category mismatch: ${row.slug} (catalog=${row.category_slug}, ledger=${entry.category || 'missing'})`);
    }
    if (!entry.faqOrigin) {
      faqOriginLedgerCoverageViolations.push(`Missing FAQ origin classification: ${row.slug}`);
    } else {
      originCounts.set(entry.faqOrigin, (originCounts.get(entry.faqOrigin) || 0) + 1);
    }
    const formulaStatus = entry.formulaAudit || 'missing';
    formulaAuditCounts.set(formulaStatus, (formulaAuditCounts.get(formulaStatus) || 0) + 1);
    if (entry.formulaAudit === 'skipped-clinical') {
      if (entry.category !== 'health-fitness' || entry.faqOrigin !== 'custom-safety') {
        faqOriginLedgerCoverageViolations.push(`Invalid clinical-skip classification: ${row.slug}`);
      }
      if (isIndexableCalculator(row.slug, row.category_slug)) {
        faqOriginLedgerCoverageViolations.push(`Unaudited clinical calculator must remain noindex: ${row.slug}`);
      }
    } else if (entry.formulaAudit !== 'pass') {
      faqOriginLedgerCoverageViolations.push(`Missing or invalid formula audit status: ${row.slug} (${entry.formulaAudit || 'missing'})`);
    }
  }

  for (const slug of Object.keys(ledger.entries || {})) {
    if (!catalogSlugs.has(slug)) {
      faqOriginLedgerCoverageViolations.push(`Stale FAQ origin ledger slug: ${slug}`);
    }
  }

  const entryCount = Object.keys(ledger.entries || {}).length;
  if (ledger.totalCalculators !== rows.length) {
    faqOriginLedgerCoverageViolations.push(`FAQ origin ledger totalCalculators mismatch: expected ${rows.length}, found ${ledger.totalCalculators ?? 'missing'}`);
  }
  if (entryCount !== rows.length) {
    faqOriginLedgerCoverageViolations.push(`FAQ origin ledger entry count mismatch: expected ${rows.length}, found ${entryCount}`);
  }

  for (const [origin, count] of originCounts) {
    if (ledger.counts?.[origin] !== count) {
      faqOriginLedgerCoverageViolations.push(`FAQ origin count mismatch for ${origin}: expected ${count}, found ${ledger.counts?.[origin] ?? 'missing'}`);
    }
  }
  for (const [origin, count] of Object.entries(ledger.counts || {})) {
    if ((originCounts.get(origin) || 0) !== count) {
      faqOriginLedgerCoverageViolations.push(`FAQ origin aggregate mismatch for ${origin}: ledger=${count}, entries=${originCounts.get(origin) || 0}`);
    }
  }

  for (const [status, count] of formulaAuditCounts) {
    if (ledger.formulaAuditCounts?.[status] !== count) {
      faqOriginLedgerCoverageViolations.push(`Formula audit count mismatch for ${status}: expected ${count}, found ${ledger.formulaAuditCounts?.[status] ?? 'missing'}`);
    }
  }
  for (const [status, count] of Object.entries(ledger.formulaAuditCounts || {})) {
    if ((formulaAuditCounts.get(status) || 0) !== count) {
      faqOriginLedgerCoverageViolations.push(`Formula audit aggregate mismatch for ${status}: ledger=${count}, entries=${formulaAuditCounts.get(status) || 0}`);
    }
  }

  for (const [category, count] of categoryCounts) {
    if (ledger.byCategory?.[category]?.total !== count) {
      faqOriginLedgerCoverageViolations.push(`FAQ origin category total mismatch for ${category}: expected ${count}, found ${ledger.byCategory?.[category]?.total ?? 'missing'}`);
    }
  }
  for (const [category, stats] of Object.entries(ledger.byCategory || {})) {
    if ((categoryCounts.get(category) || 0) !== stats.total) {
      faqOriginLedgerCoverageViolations.push(`FAQ origin stale category total for ${category}: ledger=${stats.total ?? 'missing'}, catalog=${categoryCounts.get(category) || 0}`);
    }
  }

  if (lt.enabled) {
    const openSlugs: string[] = [
      ...(lt.launchIndexSet || []),
      ...((lt.releaseBatches || []).slice(0, lt.activeBatch || 0).flat()),
    ];
    for (const slug of openSlugs) {
      const entry = ledger.entries?.[slug];
      const status = entry?.gateStatus || 'missing';
      if (status !== 'hand-written' && status !== 'plain-generated-passed') {
        j4LaunchSetOriginViolations.push({ slug, gateStatus: status });
      }
      const fStatus = entry?.formulaAudit || 'missing';
      if (fStatus !== 'pass') {
        k1LaunchSetFormulaViolations.push({ slug, formulaAudit: fStatus });
      }
    }
  }
}

// HAND-FAQ-1 PERMANENT INTEGRITY GATES (3c, 3d, 3e, stale field-count boilerplate)
const staleWhatIfCategoryLabels: Array<{ slug: string; index: number; defLabel: string; newLabel: string }> = [];
const staleFieldCountBoilerplate: Array<{ slug: string; index: number; match: string }> = [];
const mortgagePayoffSemiMonthlyHits: string[] = [];
const strayFenceRadicalHits: string[] = [];

{
  const WHAT_IF_RE = /(?:changing|shifting|adjusting|moving|raising|updating|increasing|bumping|revising|setting|stepping|altering|modifying|replacing|testing|advancing) (.+?) from [^\d-]*(-?[\d,]+(?:\.\d+)?)[^]*? to [^\d-]*(-?[\d,]+(?:\.\d+)?)/i;
  for (const row of allCalcs as CalcRow[]) {
    const slug = row.slug;
    const spec: any = getCalculatorSpec(slug);
    const ed = getCalculatorEditorial(slug, row.name, row.category_slug, row.formula);
    const faqs = getFaqsForCalculator(slug, row.name, row.category_slug, row.formula);

    if (slug === 'mortgage-payoff-extra-payment-calculator') {
      const combined = JSON.stringify({ ed, faqs });
      if (/semi-?monthly/i.test(combined)) {
        mortgagePayoffSemiMonthlyHits.push(slug);
      }
    }
    if (slug === 'fence-posts-pickets-concrete-calculator') {
      const combined = [row.formula || '', spec?.formulaDisplay || '', ed?.formulaDisplay?.formula || '', JSON.stringify(faqs)].join(' ');
      if (combined.includes('√')) {
        strayFenceRadicalHits.push(slug);
      }
    }

    let defLabel = '';
    let defUnit = '';
    const defs: Record<string, any> = {};
    if (spec) {
      for (const i of spec.inputs || []) defs[i.id] = i.defaultValue;
      try {
        const defRes: any = spec.calculate(defs);
        defLabel = String(defRes?.primaryLabel || '').trim();
        defUnit = String(defRes?.primaryUnit || '').trim();
      } catch {}
    }

    faqs.forEach((f, idx) => {
      const ans = String(f?.answer ?? '');
      const mBoiler = ans.match(/(?:takes|requires|uses)\s+\d+\s+fields[^"]*?\band\s+\d+\s+more|plus\s+\d+\s+more\s+fields?/i);
      if (mBoiler) {
        staleFieldCountBoilerplate.push({ slug, index: idx, match: mBoiler[0].slice(0, 80) });
      }
      if (!spec || (!defLabel && !defUnit)) return;
      const m = ans.match(WHAT_IF_RE);
      if (!m) return;
      const ansLabel = cleanLabel(m[1]);
      const toVal = Number(m[3].replace(/,/g, ''));
      const inp = (spec.inputs || []).find(
        (i: any) => cleanLabel(i.label) === ansLabel || i.label.toLowerCase() === m[1].trim().toLowerCase()
      );
      if (!inp) return;
      try {
        const newRes: any = spec.calculate({ ...defs, [inp.id]: toVal });
        const newLabel = String(newRes?.primaryLabel || '').trim();
        const newUnit = String(newRes?.primaryUnit || '').trim();
        if (defLabel && newLabel && defLabel !== newLabel && ans.includes(defLabel) && !ans.includes(newLabel)) {
          staleWhatIfCategoryLabels.push({ slug, index: idx, defLabel, newLabel });
        } else if (defUnit && newUnit && defUnit !== newUnit && ans.includes(defUnit) && !ans.includes(newUnit)) {
          staleWhatIfCategoryLabels.push({ slug, index: idx, defLabel: defUnit, newLabel: newUnit });
        }
      } catch {}
    });
  }
}

const totalErrors =
  fallbackReviewMetadataViolations.length +
  eeatMetadataViolations.length +
  emptyFaqAnswers.length +
  yesNoFaqAnswers.length +
  shortFaqAnswers.length +
  limitsOnlyFaqAnswers.length +
  g2BannedAnswerTemplates.length +
  falsePremiseFaqQuestions.length +
  whatIfNumberMismatches.length +
  badStepPerturbations.length +
  irrelevantFaqAnswers.length +
  bannedFaqQuestions.length +
  rawUnitDumpQuestions.length +
  refAuthorityConventionQuestions.length +
  badFaqCount.length +
  duplicateAnswerGroups.length +
  emptyOverview.length +
  emptyWorkedExample.length +
  emptyFormula.length +
  h2WhatIfCapViolations.length +
  h2RandomOpeners.length +
  h1SamePageDupQuestions.length +
  h1AudienceFillerHits.length +
  j1BannedPhraseHits.length +
  j1IncoherentSentences.length +
  k4AdditionalParamHits.length +
  k4NonFinanceFeesInLimits.length +
  k4BadDivisorClaimInLimits.length +
  k4BadUnitClaimInLimits.length +
  k4GenericDiffHits.length +
  faqOriginLedgerCoverageViolations.length +
  j4LaunchSetOriginViolations.length +
  k1LaunchSetFormulaViolations.length +
  staleWhatIfCategoryLabels.length +
  staleFieldCountBoilerplate.length +
  mortgagePayoffSemiMonthlyHits.length +
  strayFenceRadicalHits.length;

const summary = {
  totalCalculatorsChecked: (allCalcs as CalcRow[]).length,
  fallbackReviewMetadataViolations: fallbackReviewMetadataViolations.length,
  fallbackReviewMetadataViolationDetails: fallbackReviewMetadataViolations,
  eeatMetadataViolations: eeatMetadataViolations.length,
  eeatMetadataViolationDetails: eeatMetadataViolations,
  minFaqAnswerLen: MIN_FAQ_ANSWER_LEN,
  allowedFaqCountRange: `${MIN_FAQ_COUNT}-${MAX_FAQ_COUNT}`,
  minOverviewLen: MIN_OVERVIEW_LEN,
  gateMode: 'J1-COHERENCE + K4-PLAIN-HYGIENE + K1-FORMULA-AUDIT',
  emptyFaqAnswers: emptyFaqAnswers.length,
  yesNoFaqAnswers: yesNoFaqAnswers.length,
  shortFaqAnswers: shortFaqAnswers.length,
  limitsOnlyFaqAnswers: limitsOnlyFaqAnswers.length,
  g2BannedAnswerTemplates: g2BannedAnswerTemplates.length,
  falsePremiseFaqQuestions: falsePremiseFaqQuestions.length,
  whatIfNumberMismatches: whatIfNumberMismatches.length,
  whatIfMismatchSamples: whatIfNumberMismatches.slice(0, 8),
  badStepPerturbations: badStepPerturbations.length,
  badStepSamples: badStepPerturbations.slice(0, 8),
  irrelevantFaqAnswers: irrelevantFaqAnswers.length,
  irrelevantSamples: irrelevantFaqAnswers.slice(0, 8),
  bannedFaqQuestions: bannedFaqQuestions.length,
  rawUnitDumpQuestions: rawUnitDumpQuestions.length,
  refAuthorityConventionQuestions: refAuthorityConventionQuestions.length,
  faqCountOutOfRange: badFaqCount.length,
  duplicateFaqAnswerGroups: duplicateAnswerGroups.length,
  j1BannedPhraseHits: j1BannedPhraseHits.length,
  j1BannedPhraseSamples: j1BannedPhraseHits.slice(0, 10),
  j1IncoherentSentences: j1IncoherentSentences.length,
  j1IncoherentSamples: j1IncoherentSentences.slice(0, 10),
  k4AdditionalParamHits: k4AdditionalParamHits.length,
  k4NonFinanceFeesInLimits: k4NonFinanceFeesInLimits.length,
  k4BadDivisorClaimInLimits: k4BadDivisorClaimInLimits.length,
  k4BadUnitClaimInLimits: k4BadUnitClaimInLimits.length,
  k4GenericDiffHits: k4GenericDiffHits.length,
  faqOriginLedgerCoverageViolations: faqOriginLedgerCoverageViolations.length,
  faqOriginLedgerCoverageSamples: faqOriginLedgerCoverageViolations.slice(0, 20),
  j4LaunchSetOriginViolations: j4LaunchSetOriginViolations.length,
  k1LaunchSetFormulaViolations: k1LaunchSetFormulaViolations.length,
  staleWhatIfCategoryLabels: staleWhatIfCategoryLabels.length,
  staleFieldCountBoilerplate: staleFieldCountBoilerplate.length,
  mortgagePayoffSemiMonthlyHits: mortgagePayoffSemiMonthlyHits.length,
  strayFenceRadicalHits: strayFenceRadicalHits.length,
  informationalOnly_overusedStems4Count: overusedStems4.length,
  informationalOnly_overusedSkeletonsCount: overusedSkeletons.length,
  informationalOnly_h2AnswerSkeletonsGt5Count: h2OverusedAnswerSkeletons.length,
  informationalOnly_h2AnswerSkeletonDetails: h2OverusedAnswerSkeletons.map(({ skeleton, count }) => ({ skeleton, count, slugs: [...(h2AnsSkelPages.get(skeleton) || [])].sort() })),
  h1InputQuoteQuestionsChecked: h1InputQuoteChecked,
  h1SamePageDupQuestionsCount: h1SamePageDupQuestions.length,
  h1AudienceFillerCount: h1AudienceFillerHits.length,
  h2RandomOpenersCount: h2RandomOpeners.length,
  h2WhatIfCapViolationsCount: h2WhatIfCapViolations.length,
  h2WhatIfByCategory: Object.fromEntries(
    [...h2WhatIfByCat.entries()].map(([k, v]) => [k, `${v.whatIf}/${v.total} (${((v.whatIf / v.total) * 100).toFixed(1)}%)`])
  ),
  shortOverviewCount: emptyOverview.length,
  emptyWorkedExample: emptyWorkedExample.length,
  emptyFormula: emptyFormula.length,
  totalFatalViolations: totalErrors,
  status: totalErrors === 0 ? 'PASS' : 'FAIL',
};

console.log(JSON.stringify(summary, null, 2));
if (totalErrors > 0) {
  process.exit(1);
}
