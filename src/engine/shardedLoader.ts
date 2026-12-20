import type { EditorialSection } from '../data/calculatorEditorial';
import type { FAQItem } from '../data/calculatorFaqs';
import { buildFallbackEditorial, buildFallbackFaqs } from '../data/editorialFallback';
import { getShardForCategory } from './runtime';
import type { CalculatorSpec, CategoryShardId } from './types';

const specCache = new Map<string, CalculatorSpec>();
const rawEditorialCache = new Map<string, EditorialSection>();
const editorialCache = new Map<string, EditorialSection>();
const faqCache = new Map<string, FAQItem[]>();

const loadedSpecShards = new Set<CategoryShardId>();
const pendingSpecShards = new Map<CategoryShardId, Promise<void>>();

const loadedEditorialShards = new Set<CategoryShardId>();
const pendingEditorialShards = new Map<CategoryShardId, Promise<void>>();

const loadedFaqShards = new Set<CategoryShardId>();
const pendingFaqShards = new Map<CategoryShardId, Promise<void>>();

let enrichEditorialFn:
  | ((slug: string, categorySlug: string, ed: EditorialSection) => EditorialSection)
  | null = null;

function registerSpecs(list: CalculatorSpec[]) {
  for (const spec of list) {
    specCache.set(spec.slug, spec);
  }
}

async function registerLaunch1000Specs(shard: CategoryShardId): Promise<void> {
  const { launch1000MathSpecs } = await import('../data/calculatorRegistry/launch1000MathSpecs');
  registerSpecs(
    launch1000MathSpecs.filter((spec) => getShardForCategory(spec.category) === shard)
  );
}

async function filterLaunch1000Map<T>(
  source: Record<string, T>,
  shard: CategoryShardId
): Promise<Record<string, T>> {
  const { launch1000CategoryMap } = await import('../data/calculatorRegistry/launch1000CategoryMap');
  return Object.fromEntries(
    Object.entries(source).filter(([slug]) => {
      const category = launch1000CategoryMap[slug];
      return Boolean(category && getShardForCategory(category) === shard);
    })
  );
}

async function loadSpecShard(shard: CategoryShardId): Promise<void> {
  if (loadedSpecShards.has(shard)) return;
  const inflight = pendingSpecShards.get(shard);
  if (inflight) return inflight;

  const task = (async () => {
    if (shard === 'finance-business') {
      const [m1, m2, m3, m4, m5, m6, s1f, s1b, s2f, s2b, s3f, s3b, s4f, s4b] = await Promise.all([
        import('../data/calculatorRegistry/activeFinanceBusinessSpecs'),
        import('../data/calculatorRegistry/batch1FinanceSpecs'),
        import('../data/calculatorRegistry/batch2DebtMortgageSpecs'),
        import('../data/calculatorRegistry/batch2TaxBusinessSpecs'),
        import('../data/calculatorRegistry/batch4FinanceSpecs'),
        import('../data/calculatorRegistry/batch4BusinessTaxSpecs'),
        import('../data/calculatorRegistry/stage1/financeIndex'),
        import('../data/calculatorRegistry/stage1/bizTaxIndex'),
        import('../data/calculatorRegistry/stage2/financeIndex'),
        import('../data/calculatorRegistry/stage2/bizTaxIndex'),
        import('../data/calculatorRegistry/stage3/financeIndex'),
        import('../data/calculatorRegistry/stage3/bizTaxIndex'),
        import('../data/calculatorRegistry/stage4/financeIndex'),
        import('../data/calculatorRegistry/stage4/bizTaxIndex'),
      ]);
      registerSpecs(m1.activeFinanceBusinessSpecs);
      registerSpecs(m2.batch1FinanceSpecs);
      registerSpecs(m3.batch2DebtMortgageSpecs);
      registerSpecs(m4.batch2TaxBusinessSpecs);
      registerSpecs(m5.batch4FinanceSpecs);
      registerSpecs(m6.batch4BusinessTaxSpecs);
      registerSpecs(s1f.stage1FinanceSpecs);
      registerSpecs(s1b.stage1BizTaxSpecs);
      registerSpecs(s2f.stage2FinanceSpecs);
      registerSpecs(s2b.stage2BizTaxSpecs);
      registerSpecs(s3f.stage3FinanceSpecs);
      registerSpecs(s3b.stage3BizTaxSpecs);
      registerSpecs(s4f.stage4FinanceSpecs);
      registerSpecs(s4b.stage4BizTaxSpecs);
    } else if (shard === 'math-stats-geo') {
      const [m1, m2, m3, m4, m5, s1m, s1s, s1g, s2m, s2s, s2g, s3m, s3s, s3g, s4m, s4s, s4g] = await Promise.all([
        import('../data/calculatorRegistry/activeMathStatsGeoSpecs'),
        import('../data/calculatorRegistry/batch3EngineeringStatsSpecs'),
        import('../data/calculatorRegistry/batch4MathSpecs'),
        import('../data/calculatorRegistry/batch4GeometrySpecs'),
        import('../data/calculatorRegistry/batch4StatsSpecs'),
        import('../data/calculatorRegistry/stage1/mathIndex'),
        import('../data/calculatorRegistry/stage1/statsIndex'),
        import('../data/calculatorRegistry/stage1/geoPart1'),
        import('../data/calculatorRegistry/stage2/mathIndex'),
        import('../data/calculatorRegistry/stage2/statsIndex'),
        import('../data/calculatorRegistry/stage2/geoIndex'),
        import('../data/calculatorRegistry/stage3/mathIndex'),
        import('../data/calculatorRegistry/stage3/statsIndex'),
        import('../data/calculatorRegistry/stage3/geoIndex'),
        import('../data/calculatorRegistry/stage4/mathIndex'),
        import('../data/calculatorRegistry/stage4/statsIndex'),
        import('../data/calculatorRegistry/stage4/geoIndex'),
      ]);
      registerSpecs(m1.activeMathStatsGeoSpecs);
      registerSpecs(m2.batch3EngineeringStatsSpecs);
      registerSpecs(m3.batch4MathSpecs);
      registerSpecs(m4.batch4GeometrySpecs);
      registerSpecs(m5.batch4StatsSpecs);
      registerSpecs(s1m.stage1MathSpecs);
      registerSpecs(s1s.stage1StatsSpecs);
      registerSpecs(s1g.stage1GeoSpecs);
      registerSpecs(s2m.stage2MathSpecs);
      registerSpecs(s2s.stage2StatsSpecs);
      registerSpecs(s2g.stage2GeoSpecs);
      registerSpecs(s3m.stage3MathSpecs);
      registerSpecs(s3s.stage3StatsSpecs);
      registerSpecs(s3g.stage3GeoSpecs);
      registerSpecs(s4m.stage4MathSpecs);
      registerSpecs(s4s.stage4StatsSpecs);
      registerSpecs(s4g.stage4GeoSpecs);
    } else if (shard === 'health-fitness') {
      const [m1, m2, m3, s1h, s2h, s3h, s4h] = await Promise.all([
        import('../data/calculatorRegistry/activeHealthSpecs'),
        import('../data/calculatorRegistry/batch3HealthSpecs'),
        import('../data/calculatorRegistry/batch4HealthSpecs'),
        import('../data/calculatorRegistry/stage1/healthIndex'),
        import('../data/calculatorRegistry/stage2/healthIndex'),
        import('../data/calculatorRegistry/stage3/healthIndex'),
        import('../data/calculatorRegistry/stage4/healthIndex'),
      ]);
      registerSpecs(m1.activeHealthSpecs);
      registerSpecs(m2.batch3HealthSpecs);
      registerSpecs(m3.batch4HealthSpecs);
      registerSpecs(s1h.stage1HealthSpecs);
      registerSpecs(s2h.stage2HealthSpecs);
      registerSpecs(s3h.stage3HealthSpecs);
      registerSpecs(s4h.stage4HealthSpecs);
    } else if (shard === 'date-edu') {
      const [m1, m2, s1de, s2dt, s2ed, s3dt, s3ed, s4dt, s4ed] = await Promise.all([
        import('../data/calculatorRegistry/activeUtilityDomainSpecs'),
        import('../data/calculatorRegistry/batch4DateEduSpecs'),
        import('../data/calculatorRegistry/stage1/dateEduPart1'),
        import('../data/calculatorRegistry/stage2/dateTimeIndex'),
        import('../data/calculatorRegistry/stage2/educationIndex'),
        import('../data/calculatorRegistry/stage3/dateTimeIndex'),
        import('../data/calculatorRegistry/stage3/educationIndex'),
        import('../data/calculatorRegistry/stage4/dateTimeIndex'),
        import('../data/calculatorRegistry/stage4/educationIndex'),
      ]);
      registerSpecs(m1.activeUtilityDomainSpecs);
      registerSpecs(m2.batch4DateEduSpecs);
      registerSpecs(s1de.stage1DateEduSpecs);
      registerSpecs(s2dt.stage2DateTimeSpecs);
      registerSpecs(s2ed.stage2EducationSpecs);
      registerSpecs(s3dt.stage3DateTimeSpecs);
      registerSpecs(s3ed.stage3EducationSpecs);
      registerSpecs(s4dt.stage4DateTimeSpecs);
      registerSpecs(s4ed.stage4EducationSpecs);
    } else {
      const [m1, m2, m3, m4, m5, s1c, s1sc, s1ht, s2c, s2sc, s2ht, s3c, s3sc, s3ht, s4c, s4sc, s4ht] = await Promise.all([
        import('../data/calculatorRegistry/activeUtilityDomainSpecs'),
        import('../data/calculatorRegistry/batch3EngineeringStatsSpecs'),
        import('../data/calculatorRegistry/batch4ScienceSpecs'),
        import('../data/calculatorRegistry/batch4UnitConverterSpecs'),
        import('../data/calculatorRegistry/batch4HomeTechSpecs'),
        import('../data/calculatorRegistry/stage1/convertersPart1'),
        import('../data/calculatorRegistry/stage1/sciencePart1'),
        import('../data/calculatorRegistry/stage1/homeTechPart1'),
        import('../data/calculatorRegistry/stage2/convertersIndex'),
        import('../data/calculatorRegistry/stage2/scienceIndex'),
        import('../data/calculatorRegistry/stage2/homeTechIndex'),
        import('../data/calculatorRegistry/stage3/convertersIndex'),
        import('../data/calculatorRegistry/stage3/scienceIndex'),
        import('../data/calculatorRegistry/stage3/homeTechIndex'),
        import('../data/calculatorRegistry/stage4/convertersIndex'),
        import('../data/calculatorRegistry/stage4/scienceIndex'),
        import('../data/calculatorRegistry/stage4/homeTechIndex'),
      ]);
      registerSpecs(m1.activeUtilityDomainSpecs);
      registerSpecs(m2.batch3EngineeringStatsSpecs);
      registerSpecs(m3.batch4ScienceSpecs);
      registerSpecs(m4.batch4UnitConverterSpecs);
      registerSpecs(m5.batch4HomeTechSpecs);
      registerSpecs(s1c.stage1ConverterSpecs);
      registerSpecs(s1sc.stage1ScienceSpecs);
      registerSpecs(s1ht.stage1HomeTechSpecs);
      registerSpecs(s2c.stage2ConverterSpecs);
      registerSpecs(s2sc.stage2ScienceSpecs);
      registerSpecs(s2ht.stage2HomeTechSpecs);
      registerSpecs(s3c.stage3ConverterSpecs);
      registerSpecs(s3sc.stage3ScienceSpecs);
      registerSpecs(s3ht.stage3HomeTechSpecs);
      registerSpecs(s4c.stage4ConverterSpecs);
      registerSpecs(s4sc.stage4ScienceSpecs);
      registerSpecs(s4ht.stage4HomeTechSpecs);
    }
    await registerLaunch1000Specs(shard);
    loadedSpecShards.add(shard);
  })().finally(() => {
    pendingSpecShards.delete(shard);
  });

  pendingSpecShards.set(shard, task);
  return task;
}

async function loadEditorialShard(shard: CategoryShardId): Promise<void> {
  if (loadedEditorialShards.has(shard)) return;
  const inflight = pendingEditorialShards.get(shard);
  if (inflight) return inflight;

  const task = (async () => {
    if (!enrichEditorialFn) {
      const mod = await import('../data/editorial/core75EeatEnrichment');
      enrichEditorialFn = mod.enrichCoreEditorial;
    }

    const registerMap = (raw: Record<string, EditorialSection>) => {
      for (const [slug, ed] of Object.entries(raw)) {
        rawEditorialCache.set(slug, ed);
      }
    };

    if (shard === 'finance-business') {
      const [e1, e2, e3, e4, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/financeBusinessEditorial'),
        import('../data/editorial/batch1FinanceEditorial'),
        import('../data/editorial/batch2Editorial'),
        import('../data/editorial/batch4FinanceBusinessEditorial'),
        import('../data/editorial/shards/stage1-finance-business.json'),
        import('../data/editorial/shards/stage2-finance-business.json'),
        import('../data/editorial/shards/stage3-finance-business.json'),
        import('../data/editorial/shards/stage4-finance-business.json'),
      ]);
      registerMap(e1.financeBusinessEditorial);
      registerMap(e2.batch1FinanceEditorial);
      registerMap(e3.batch2Editorial);
      registerMap(e4.batch4FinanceBusinessEditorial);
      registerMap(s1.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s2.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s3.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s4.default.editorials as unknown as Record<string, EditorialSection>);
    } else if (shard === 'math-stats-geo') {
      const [e1, e2, e3, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/mathStatsGeoEditorial'),
        import('../data/editorial/batch3EngineeringStatsEditorial'),
        import('../data/editorial/batch4MathStatsGeoEduDateEditorial'),
        import('../data/editorial/shards/stage1-math-stats-geo.json'),
        import('../data/editorial/shards/stage2-math-stats-geo.json'),
        import('../data/editorial/shards/stage3-math-stats-geo.json'),
        import('../data/editorial/shards/stage4-math-stats-geo.json'),
      ]);
      registerMap(e1.mathStatsGeoEditorial);
      registerMap(e2.batch3EngineeringStatsEditorial);
      registerMap(e3.batch4MathStatsGeoEduDateEditorial);
      registerMap(s1.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s2.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s3.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s4.default.editorials as unknown as Record<string, EditorialSection>);
    } else if (shard === 'health-fitness') {
      const [e1, e2, e3, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/healthScienceEditorial'),
        import('../data/editorial/batch3HealthEditorial'),
        import('../data/editorial/batch4HealthScienceConvHomeEditorial'),
        import('../data/editorial/shards/stage1-health-fitness.json'),
        import('../data/editorial/shards/stage2-health-fitness.json'),
        import('../data/editorial/shards/stage3-health-fitness.json'),
        import('../data/editorial/shards/stage4-health-fitness.json'),
      ]);
      registerMap(e1.healthScienceEditorial);
      registerMap(e2.batch3HealthEditorial);
      registerMap(e3.batch4HealthScienceConvHomeEditorial);
      registerMap(s1.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s2.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s3.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s4.default.editorials as unknown as Record<string, EditorialSection>);
    } else if (shard === 'date-edu') {
      const [e1, e2, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/convertersDateEduHomeEditorial'),
        import('../data/editorial/batch4MathStatsGeoEduDateEditorial'),
        import('../data/editorial/shards/stage1-date-edu.json'),
        import('../data/editorial/shards/stage2-date-edu.json'),
        import('../data/editorial/shards/stage3-date-edu.json'),
        import('../data/editorial/shards/stage4-date-edu.json'),
      ]);
      registerMap(e1.convertersDateEduHomeEditorial);
      registerMap(e2.batch4MathStatsGeoEduDateEditorial);
      registerMap(s1.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s2.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s3.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s4.default.editorials as unknown as Record<string, EditorialSection>);
    } else {
      const [e1, e2, e3, e4, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/healthScienceEditorial'),
        import('../data/editorial/convertersDateEduHomeEditorial'),
        import('../data/editorial/batch3EngineeringStatsEditorial'),
        import('../data/editorial/batch4HealthScienceConvHomeEditorial'),
        import('../data/editorial/shards/stage1-science-utilities.json'),
        import('../data/editorial/shards/stage2-science-utilities.json'),
        import('../data/editorial/shards/stage3-science-utilities.json'),
        import('../data/editorial/shards/stage4-science-utilities.json'),
      ]);
      registerMap(e1.healthScienceEditorial);
      registerMap(e2.convertersDateEduHomeEditorial);
      registerMap(e3.batch3EngineeringStatsEditorial);
      registerMap(e4.batch4HealthScienceConvHomeEditorial);
      registerMap(s1.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s2.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s3.default.editorials as unknown as Record<string, EditorialSection>);
      registerMap(s4.default.editorials as unknown as Record<string, EditorialSection>);
    }
    const { launch1000Editorial } = await import('../data/editorial/launch1000Editorial');
    registerMap(await filterLaunch1000Map(launch1000Editorial, shard));
    loadedEditorialShards.add(shard);
  })().finally(() => {
    pendingEditorialShards.delete(shard);
  });

  pendingEditorialShards.set(shard, task);
  return task;
}

async function loadFaqShard(shard: CategoryShardId): Promise<void> {
  if (loadedFaqShards.has(shard)) return;
  const inflight = pendingFaqShards.get(shard);
  if (inflight) return inflight;

  const task = (async () => {
    const registerFaqs = (raw: Record<string, FAQItem[]>) => {
      for (const [slug, items] of Object.entries(raw)) {
        faqCache.set(slug, items);
      }
    };

    if (shard === 'finance-business') {
      const [f1, f2, f3, f4, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/calculatorFaqsPart1'),
        import('../data/editorial/batch1FinanceFaqs'),
        import('../data/editorial/batch2Faqs'),
        import('../data/editorial/batch4FaqsPart1'),
        import('../data/editorial/shards/stage1-finance-business.json'),
        import('../data/editorial/shards/stage2-finance-business.json'),
        import('../data/editorial/shards/stage3-finance-business.json'),
        import('../data/editorial/shards/stage4-finance-business.json'),
      ]);
      registerFaqs(f1.calculatorFaqsPart1);
      registerFaqs(f2.batch1FinanceFaqs);
      registerFaqs(f3.batch2Faqs);
      registerFaqs(f4.batch4FaqsPart1);
      registerFaqs(s1.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s2.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s3.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s4.default.faqs as Record<string, FAQItem[]>);
    } else if (shard === 'math-stats-geo') {
      const [f1, f2, f3, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/calculatorFaqsPart1'),
        import('../data/editorial/batch3Faqs'),
        import('../data/editorial/batch4FaqsPart2'),
        import('../data/editorial/shards/stage1-math-stats-geo.json'),
        import('../data/editorial/shards/stage2-math-stats-geo.json'),
        import('../data/editorial/shards/stage3-math-stats-geo.json'),
        import('../data/editorial/shards/stage4-math-stats-geo.json'),
      ]);
      registerFaqs(f1.calculatorFaqsPart1);
      registerFaqs(f2.batch3Faqs);
      registerFaqs(f3.batch4FaqsPart2);
      registerFaqs(s1.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s2.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s3.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s4.default.faqs as Record<string, FAQItem[]>);
    } else if (shard === 'health-fitness') {
      const [f1, f2, f3, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/calculatorFaqsPart2'),
        import('../data/editorial/batch3Faqs'),
        import('../data/editorial/batch4FaqsPart3'),
        import('../data/editorial/shards/stage1-health-fitness.json'),
        import('../data/editorial/shards/stage2-health-fitness.json'),
        import('../data/editorial/shards/stage3-health-fitness.json'),
        import('../data/editorial/shards/stage4-health-fitness.json'),
      ]);
      registerFaqs(f1.calculatorFaqsPart2);
      registerFaqs(f2.batch3Faqs);
      registerFaqs(f3.batch4FaqsPart3);
      registerFaqs(s1.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s2.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s3.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s4.default.faqs as Record<string, FAQItem[]>);
    } else if (shard === 'date-edu') {
      const [f1, f2, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/calculatorFaqsPart2'),
        import('../data/editorial/batch4FaqsPart2'),
        import('../data/editorial/shards/stage1-date-edu.json'),
        import('../data/editorial/shards/stage2-date-edu.json'),
        import('../data/editorial/shards/stage3-date-edu.json'),
        import('../data/editorial/shards/stage4-date-edu.json'),
      ]);
      registerFaqs(f1.calculatorFaqsPart2);
      registerFaqs(f2.batch4FaqsPart2);
      registerFaqs(s1.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s2.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s3.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s4.default.faqs as Record<string, FAQItem[]>);
    } else {
      const [f1, f2, f3, s1, s2, s3, s4] = await Promise.all([
        import('../data/editorial/calculatorFaqsPart2'),
        import('../data/editorial/batch3Faqs'),
        import('../data/editorial/batch4FaqsPart3'),
        import('../data/editorial/shards/stage1-science-utilities.json'),
        import('../data/editorial/shards/stage2-science-utilities.json'),
        import('../data/editorial/shards/stage3-science-utilities.json'),
        import('../data/editorial/shards/stage4-science-utilities.json'),
      ]);
      registerFaqs(f1.calculatorFaqsPart2);
      registerFaqs(f2.batch3Faqs);
      registerFaqs(f3.batch4FaqsPart3);
      registerFaqs(s1.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s2.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s3.default.faqs as Record<string, FAQItem[]>);
      registerFaqs(s4.default.faqs as Record<string, FAQItem[]>);
    }
    const { launch1000Faqs } = await import('../data/editorial/launch1000Faqs');
    registerFaqs(await filterLaunch1000Map(launch1000Faqs, shard));
    loadedFaqShards.add(shard);
  })().finally(() => {
    pendingFaqShards.delete(shard);
  });

  pendingFaqShards.set(shard, task);
  return task;
}

const ALL_SHARDS: CategoryShardId[] = [
  'finance-business',
  'math-stats-geo',
  'health-fitness',
  'date-edu',
  'science-utilities',
];

export function getCachedCalculatorSpec(slug: string): CalculatorSpec | undefined {
  return specCache.get(slug);
}

export function getCachedCalculatorEditorial(slug: string): EditorialSection | undefined {
  return editorialCache.get(slug);
}

export function getCachedCalculatorFaqs(slug: string): FAQItem[] | undefined {
  return faqCache.get(slug);
}

export async function loadCalculatorSpecAsync(
  slug: string,
  categorySlug?: string
): Promise<CalculatorSpec | undefined> {
  const hit = specCache.get(slug);
  if (hit) return hit;

  const primaryShard = getShardForCategory(categorySlug);
  await loadSpecShard(primaryShard);
  if (specCache.has(slug)) return specCache.get(slug);

  for (const shard of ALL_SHARDS) {
    if (shard === primaryShard) continue;
    await loadSpecShard(shard);
    if (specCache.has(slug)) return specCache.get(slug);
  }
  return undefined;
}

export async function loadCalculatorEditorialAsync(
  slug: string,
  name: string,
  categorySlug: string,
  formula?: string
): Promise<EditorialSection> {
  const hit = editorialCache.get(slug);
  if (hit) return hit;

  const resolveRaw = (): EditorialSection | undefined => {
    const raw = rawEditorialCache.get(slug);
    if (!raw) return undefined;
    const enriched = enrichEditorialFn ? enrichEditorialFn(slug, categorySlug, raw) : raw;
    editorialCache.set(slug, enriched);
    return enriched;
  };

  const immediate = resolveRaw();
  if (immediate) return immediate;

  const primaryShard = getShardForCategory(categorySlug);
  await loadEditorialShard(primaryShard);
  const fromPrimary = resolveRaw();
  if (fromPrimary) return fromPrimary;

  for (const shard of ALL_SHARDS) {
    if (shard === primaryShard) continue;
    await loadEditorialShard(shard);
    const fromAlt = resolveRaw();
    if (fromAlt) return fromAlt;
  }

  const spec = await loadCalculatorSpecAsync(slug, categorySlug);
  const fallback = buildFallbackEditorial(name, categorySlug, formula, spec);
  editorialCache.set(slug, fallback);
  return fallback;
}

export async function loadCalculatorFaqsAsync(
  slug: string,
  name: string,
  categorySlug: string,
  formula?: string
): Promise<FAQItem[]> {
  const hit = faqCache.get(slug);
  if (hit) return hit;

  const primaryShard = getShardForCategory(categorySlug);
  await loadFaqShard(primaryShard);
  if (faqCache.has(slug)) return faqCache.get(slug)!;

  for (const shard of ALL_SHARDS) {
    if (shard === primaryShard) continue;
    await loadFaqShard(shard);
    if (faqCache.has(slug)) return faqCache.get(slug)!;
  }

  const spec = getCachedCalculatorSpec(slug);
  const fallback = buildFallbackFaqs(name, formula, spec);
  faqCache.set(slug, fallback);
  return fallback;
}

export function prefetchCategoryShard(categorySlug: string): void {
  const shard = getShardForCategory(categorySlug);
  // Prefetch is opportunistic: failures are handled by the awaited loaders at point of use.
  void loadSpecShard(shard).catch(() => undefined);
  void loadEditorialShard(shard).catch(() => undefined);
  void loadFaqShard(shard).catch(() => undefined);
}
