import type { BlogCategory, BlogPost, CalculatorCategory, CalculatorItem } from '../types';
import {
  INDEXABLE_CALCULATOR_COUNT,
  INDEXABLE_CATEGORY_COUNT,
  isHeldCalculator,
  isIndexableCalculator,
  isIndexableCategory,
} from '../config/features';
import calcCategoriesData from './calcCategoriesData.json';
import blogCategoriesData from './blogCategoriesData.json';
import catalogMeta from './catalog/catalogMeta.json';
import featuredCalculatorsData from './catalog/featuredCalculators.json';
import postsMetaData from './catalog/postsMeta.json';

export const TOTAL_CALCULATORS: number = INDEXABLE_CALCULATOR_COUNT;
export const TOTAL_CATEGORIES: number = INDEXABLE_CATEGORY_COUNT;
export const TOTAL_POSTS: number = catalogMeta.totalPosts;

export const calcCategories: CalculatorCategory[] = (
  calcCategoriesData as CalculatorCategory[]
).filter((c) => isIndexableCategory(c.slug));
export const blogCategories: BlogCategory[] = blogCategoriesData as BlogCategory[];
export const featuredCalculators: CalculatorItem[] = (
  featuredCalculatorsData as CalculatorItem[]
).filter((c) => isIndexableCalculator(c.slug, c.category_slug));
export const postsMeta: BlogPost[] = postsMetaData as BlogPost[];

export const postRelatedCalcSlugMap: Record<string, string> = {
  'how-to-calculate-bmi-complete-guide': 'bmi-calculator',
  'how-to-use-bmi-calculator': 'bmi-calculator',
  'compound-interest-explained-8th-wonder': 'compound-interest-calculator',
  'how-to-calculate-compound-interest-step-by-step': 'compound-interest-calculator',
  'compound-interest-explained': 'compound-interest-calculator',
  'how-to-calculate-tdee-for-weight-loss': 'calorie-calculator',
  'calorie-calculator-daily-needs': 'calorie-calculator',
  'calorie-deficit-calculator-weight-loss': 'calorie-calculator',
  'mortgage-calculator-guide-how-much-house': 'mortgage-calculator',
  'mortgage-calculator-monthly-payments': 'mortgage-calculator',
  'how-to-pay-off-mortgage-faster': 'mortgage-calculator',
  'gpa-calculator-how-to-calculate-grade-point-average': 'gpa-calculator',
  'gpa-calculator-guide': 'gpa-calculator',
  'how-to-raise-gpa-before-graduation': 'gpa-calculator',
  'understanding-percentage-calculations-daily-life': 'percentage-calculator',
  'percentage-calculator-guide': 'percentage-calculator',
  'how-to-use-loan-emi-calculator': 'loan-calculator',
  'loan-amortization-explained': 'loan-calculator',
  'loan-calculator-apr-interest': 'loan-calculator',
  'body-fat-percentage-what-it-means-how-to-calculate': 'body-fat-calculator',
  'body-fat-percentage-calculator-healthy-ranges': 'body-fat-calculator',
  'sales-tax-calculator-guide-all-50-us-states': 'sales-tax-calculator',
  'tax-calculator-guide': 'income-tax-calculator',
  'federal-income-tax-calculator-2024': 'income-tax-calculator',
  'target-heart-rate-calculator': 'target-heart-rate-calculator',
  'currency-converter-guide': 'currency-converter',
  'currency-converter-exchange-rates-guide-2024': 'currency-converter',
  'retirement-calculator-how-much-needed': 'retirement-calculator',
  'retirement-calculator-how-much-to-retire': 'retirement-calculator',
  'unit-converter-metric-imperial': 'unit-converter',
  'metric-to-imperial-unit-conversion-guide': 'unit-converter',
  'due-date-calculator-pregnancy-guide': 'due-date-calculator',
  'pregnancy-due-date-calculator-guide': 'due-date-calculator',
  'tip-calculator-how-much-to-tip': 'tip-calculator',
  'savings-account-interest-calculator-guide': 'compound-interest-calculator',
  'credit-card-payoff-calculator-debt-strategies': 'credit-card-payoff-calculator',
  'running-pace-calculator-training-guide': 'running-pace-calculator',
  'roi-calculator-investment-returns-guide': 'roi-calculator',
  'scientific-calculator-tips': 'scientific-calculator',
  'scientific-calculator-functions-guide': 'scientific-calculator',
  'water-intake-calculator-daily-hydration-guide': 'water-intake-calculator',
  'student-loan-calculator-payoff-strategies': 'student-loan-calculator',
  'ideal-weight-calculator-healthy-weight-guide': 'ideal-weight-calculator',
  'solar-panel-calculator-savings-guide': 'solar-panel-calculator',
  'standard-deviation-calculator-statistics-guide': 'standard-deviation-calculator',
};

export const categoryDefaultGuideLinks: Record<string, string[]> = {
  finance: ['compound-interest-explained-8th-wonder', 'roi-calculator-investment-returns-guide'],
  'business-tax': ['tax-calculator-guide', 'percentage-calculator-guide'],
  math: ['scientific-calculator-functions-guide', 'understanding-percentage-calculations-daily-life'],
  'statistics-probability': ['standard-deviation-calculator-statistics-guide', 'scientific-calculator-functions-guide'],
  geometry: ['scientific-calculator-functions-guide', 'unit-converter-metric-imperial'],
  'health-fitness': ['how-to-calculate-bmi-complete-guide', 'how-to-calculate-tdee-for-weight-loss'],
  'unit-converters': ['unit-converter-metric-imperial', 'metric-to-imperial-unit-conversion-guide'],
  'date-time': ['understanding-percentage-calculations-daily-life', 'scientific-calculator-tips'],
  education: ['gpa-calculator-how-to-calculate-grade-point-average', 'how-to-raise-gpa-before-graduation'],
  science: ['scientific-calculator-functions-guide', 'metric-to-imperial-unit-conversion-guide'],
  'home-tech': ['solar-panel-calculator-savings-guide', 'unit-converter-metric-imperial'],
};

const cachedCalculatorsBySlug = new Map<string, CalculatorItem>(
  featuredCalculators.map((c) => [c.slug.toLowerCase(), c])
);
const loadedCategoryCache = new Map<string, CalculatorItem[]>();
const categoryLoadPromises = new Map<string, Promise<CalculatorItem[]>>();
let allLoaded = false;
let allLoadPromise: Promise<CalculatorItem[]> | null = null;
let cachedAllCalculators: CalculatorItem[] | null = null;
let slugCatMapPromise: Promise<Record<string, string>> | null = null;
let cachedSlugCatMap: Record<string, string> | null = null;
let calcGuideLinksPromise: Promise<Record<string, string[]>> | null = null;
let cachedCalcGuideLinks: Record<string, string[]> | null = null;

const postMetaBySlug = new Map<string, BlogPost>(postsMeta.map((p) => [p.slug.toLowerCase(), p]));
const fullPostBySlug = new Map<string, BlogPost>();
let fullPostsPromise: Promise<BlogPost[]> | null = null;

const directPostsByCalcSlugMap = new Map<string, BlogPost[]>();
for (const p of postsMeta) {
  const target = postRelatedCalcSlugMap[p.slug];
  if (target) {
    const arr = directPostsByCalcSlugMap.get(target) || [];
    arr.push(p);
    directPostsByCalcSlugMap.set(target, arr);
  }
}

export function findCachedCalculator(slug: string): CalculatorItem | undefined {
  if (!slug) return undefined;
  return cachedCalculatorsBySlug.get(slug.toLowerCase());
}

export function findCachedPostMeta(slug: string): BlogPost | undefined {
  if (!slug) return undefined;
  const key = slug.toLowerCase();
  return fullPostBySlug.get(key) || postMetaBySlug.get(key);
}

export function getRelatedCalculatorForPost(postSlug: string): CalculatorItem | undefined {
  const targetSlug = postRelatedCalcSlugMap[postSlug];
  if (!targetSlug) return undefined;
  const calc = findCachedCalculator(targetSlug);
  return calc && isIndexableCalculator(calc.slug, calc.category_slug) ? calc : undefined;
}

export function getLoadedCategoryCalculators(categorySlug: string): CalculatorItem[] | undefined {
  if (cachedAllCalculators) {
    return cachedAllCalculators.filter((c) => c.category_slug === categorySlug);
  }
  return loadedCategoryCache.get(categorySlug);
}

export function isAllCalculatorsLoaded(): boolean {
  return allLoaded;
}

export function getLoadedCalculatorsSnapshot(): CalculatorItem[] {
  if (cachedAllCalculators) return cachedAllCalculators;
  const merged = new Map<string, CalculatorItem>();
  for (const c of featuredCalculators) merged.set(c.slug, c);
  for (const list of loadedCategoryCache.values()) {
    for (const c of list) merged.set(c.slug, c);
  }
  for (const c of cachedCalculatorsBySlug.values()) merged.set(c.slug, c);
  return Array.from(merged.values());
}

export function getCalculatorsInCategorySync(categorySlug: string): CalculatorItem[] {
  return getLoadedCategoryCalculators(categorySlug) ||
    getLoadedCalculatorsSnapshot().filter((c) => c.category_slug === categorySlug);
}

export function getTopPopularCalculatorsSync(limit = 8): CalculatorItem[] {
  return featuredCalculators.filter((c) => c.is_popular).slice(0, limit);
}

export function getCompanionCalculatorsSync(currentSlug: string, currentCategorySlug: string, limit = 6): CalculatorItem[] {
  return featuredCalculators
    .filter((c) => c.slug !== currentSlug && c.category_slug !== currentCategorySlug)
    .slice(0, limit);
}

const categoryModuleImporters: Record<string, () => Promise<{ default: CalculatorItem[] }>> = {
  finance: () => import('./catalog/cat-finance.json') as Promise<{ default: CalculatorItem[] }>,
  'business-tax': () => import('./catalog/cat-business-tax.json') as Promise<{ default: CalculatorItem[] }>,
  math: () => import('./catalog/cat-math.json') as Promise<{ default: CalculatorItem[] }>,
  'statistics-probability': () => import('./catalog/cat-statistics-probability.json') as Promise<{ default: CalculatorItem[] }>,
  geometry: () => import('./catalog/cat-geometry.json') as Promise<{ default: CalculatorItem[] }>,
  'health-fitness': () => import('./catalog/cat-health-fitness.json') as Promise<{ default: CalculatorItem[] }>,
  'unit-converters': () => import('./catalog/cat-unit-converters.json') as Promise<{ default: CalculatorItem[] }>,
  'date-time': () => import('./catalog/cat-date-time.json') as Promise<{ default: CalculatorItem[] }>,
  education: () => import('./catalog/cat-education.json') as Promise<{ default: CalculatorItem[] }>,
  science: () => import('./catalog/cat-science.json') as Promise<{ default: CalculatorItem[] }>,
  'home-tech': () => import('./catalog/cat-home-tech.json') as Promise<{ default: CalculatorItem[] }>,
};

export async function loadCategoryCalculatorsAsync(categorySlug: string): Promise<CalculatorItem[]> {
  if (cachedAllCalculators) {
    return cachedAllCalculators.filter((c) => c.category_slug === categorySlug);
  }
  const existing = loadedCategoryCache.get(categorySlug);
  if (existing) return existing;

  const inflight = categoryLoadPromises.get(categorySlug);
  if (inflight) return inflight;

  const importer = categoryModuleImporters[categorySlug];
  if (!importer) return [];

  const p = importer()
    .then((mod) => {
      const raw = mod.default || [];
      for (const c of raw) cachedCalculatorsBySlug.set(c.slug.toLowerCase(), c);
      const list = raw.filter((c) => !isHeldCalculator(c.slug));
      loadedCategoryCache.set(categorySlug, list);
      return list;
    })
    .catch((error) => {
      categoryLoadPromises.delete(categorySlug);
      throw error;
    })
    .finally(() => {
      categoryLoadPromises.delete(categorySlug);
    });
  categoryLoadPromises.set(categorySlug, p);
  return p;
}

export async function loadAllCalculatorsAsync(): Promise<CalculatorItem[]> {
  if (cachedAllCalculators) return cachedAllCalculators;
  if (allLoadPromise) return allLoadPromise;

  allLoadPromise = import('./allCalculatorsData.json')
    .then((mod) => {
      const rawList = (mod.default as unknown as CalculatorItem[]) || [];
      for (const c of rawList) cachedCalculatorsBySlug.set(c.slug.toLowerCase(), c);
      const list = rawList.filter((c) => isIndexableCalculator(c.slug, c.category_slug));
      cachedAllCalculators = list;
      allLoaded = true;
      return list;
    })
    .catch((error) => {
      allLoadPromise = null;
      throw error;
    });
  return allLoadPromise;
}

async function loadSlugCategoryMapAsync(): Promise<Record<string, string>> {
  if (cachedSlugCatMap) return cachedSlugCatMap;
  if (!slugCatMapPromise) {
    slugCatMapPromise = import('./catalog/slugCategoryMap.json')
      .then((mod) => {
        cachedSlugCatMap = (mod.default as Record<string, string>) || {};
        return cachedSlugCatMap;
      })
      .catch((error) => {
        slugCatMapPromise = null;
        throw error;
      });
  }
  return slugCatMapPromise;
}

export async function loadCalculatorBySlugAsync(slug: string): Promise<CalculatorItem | undefined> {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  const cached = cachedCalculatorsBySlug.get(normalized);
  if (cached) return cached;

  const map = await loadSlugCategoryMapAsync();
  const categorySlug = map[normalized];
  if (!categorySlug) return undefined;

  await loadCategoryCalculatorsAsync(categorySlug);
  return cachedCalculatorsBySlug.get(normalized);
}

export async function loadFullPostBySlugAsync(slug: string): Promise<BlogPost | undefined> {
  if (!slug) return undefined;
  const key = slug.toLowerCase();
  const cached = fullPostBySlug.get(key);
  if (cached) return cached;

  if (!fullPostsPromise) {
    fullPostsPromise = import('./postsData.json').then((mod) => {
      const raw = (mod.default as Array<Record<string, unknown>>) || [];
      const hydrated: BlogPost[] = raw.map((p) => {
        const rawAuthor =
          typeof p.author === 'string' && p.author.trim()
            ? p.author.trim()
            : typeof p.author_name === 'string' && p.author_name.trim()
            ? p.author_name.trim()
            : undefined;
        return {
          id: String(p.id),
          title: String(p.title),
          slug: String(p.slug),
          excerpt: String(p.excerpt),
          content: String(p.content || ''),
          categories: String(p.categories),
          tags: String(p.tags || ''),
          read_time: Number(p.read_time) || 4,
          created_at: String(p.created_at),
          ...(rawAuthor ? { author: rawAuthor } : {}),
          view_count: Number(p.view_count) || 1240,
          featured: p.featured === 'true' || p.featured === true,
          published: p.published !== 'false' && p.published !== false,
          meta_description: String(p.meta_description || p.excerpt || ''),
          meta_keywords: String(p.meta_keywords || ''),
        };
      });
      for (const hp of hydrated) fullPostBySlug.set(hp.slug.toLowerCase(), hp);
      return hydrated;
    }).catch((error) => {
      fullPostsPromise = null;
      throw error;
    });
  }

  await fullPostsPromise;
  return fullPostBySlug.get(key);
}

export function getRelatedPostsForCalculatorSync(
  calculatorSlug: string,
  categorySlug?: string,
  limit = 3
): BlogPost[] {
  const results: BlogPost[] = [];
  const seen = new Set<string>();

  for (const p of directPostsByCalcSlugMap.get(calculatorSlug) || []) {
    if (!seen.has(p.slug)) {
      seen.add(p.slug);
      results.push(p);
    }
  }
  if (cachedCalcGuideLinks) {
    for (const gSlug of cachedCalcGuideLinks[calculatorSlug] || []) {
      if (results.length >= limit) break;
      const p = postMetaBySlug.get(gSlug.toLowerCase());
      if (p && !seen.has(p.slug)) {
        seen.add(p.slug);
        results.push(p);
      }
    }
  }
  if (categorySlug) {
    for (const gSlug of categoryDefaultGuideLinks[categorySlug] || []) {
      if (results.length >= limit) break;
      const p = postMetaBySlug.get(gSlug.toLowerCase());
      if (p && !seen.has(p.slug)) {
        seen.add(p.slug);
        results.push(p);
      }
    }
  }
  return results.slice(0, limit);
}

export async function getRelatedPostsForCalculatorAsync(
  calculatorSlug: string,
  categorySlug?: string,
  limit = 3
): Promise<BlogPost[]> {
  if (!cachedCalcGuideLinks) {
    if (!calcGuideLinksPromise) {
      calcGuideLinksPromise = import('./catalog/calculatorGuideLinks.json')
        .then((mod) => {
          cachedCalcGuideLinks = (mod.default as Record<string, string[]>) || {};
          return cachedCalcGuideLinks;
        })
        .catch((error) => {
          calcGuideLinksPromise = null;
          throw error;
        });
    }
    await calcGuideLinksPromise;
  }
  return getRelatedPostsForCalculatorSync(calculatorSlug, categorySlug, limit);
}
