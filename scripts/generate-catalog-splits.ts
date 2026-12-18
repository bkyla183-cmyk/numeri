import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  calculators,
  calcCategories,
  posts,
  postRelatedCalcSlugMap,
  calculatorGuideLinks,
} from '../src/data/index.ts';
import type { CalculatorItem } from '../src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.resolve(ROOT_DIR, 'src/data/catalog');

fs.mkdirSync(OUT_DIR, { recursive: true });

// 1. Catalog summary meta (tiny JSON for totals)
const catalogMeta = {
  totalCalculators: calculators.length,
  totalCategories: calcCategories.length,
  totalPosts: posts.length,
};
fs.writeFileSync(path.join(OUT_DIR, 'catalogMeta.json'), JSON.stringify(catalogMeta, null, 2) + '\n', 'utf8');

// 2. Featured / popular / priority calculators (loaded synchronously on /)
const PRIORITY_SLUGS = new Set<string>([
  'percentage-calculator',
  'mortgage-calculator',
  'loan-calculator',
  'bmi-calculator',
  'calorie-calculator',
  'compound-interest-calculator',
  'scientific-calculator',
  'age-calculator',
  'gpa-calculator',
  'salary-to-hourly-calculator',
  'unit-converter',
  'standard-deviation-calculator',
  'currency-converter',
  'retirement-calculator',
  'roi-calculator',
  'credit-card-payoff-calculator',
  'car-loan-calculator',
  'student-loan-calculator',
  'emergency-fund-calculator',
  'savings-goal-calculator',
  'rent-vs-buy-calculator',
  '401k-calculator',
  'gross-margin-calculator',
  'income-tax-calculator',
  'sales-tax-calculator',
  'tip-calculator',
  'body-fat-calculator',
  'target-heart-rate-calculator',
  'due-date-calculator',
  'running-pace-calculator',
  'water-intake-calculator',
  'ideal-weight-calculator',
  'solar-panel-calculator',
  ...Object.values(postRelatedCalcSlugMap),
]);

const featuredList: CalculatorItem[] = [];
const seenFeatured = new Set<string>();
for (const c of calculators) {
  if (PRIORITY_SLUGS.has(c.slug) || (c.is_featured && featuredList.length < 36)) {
    if (!seenFeatured.has(c.slug)) {
      seenFeatured.add(c.slug);
      featuredList.push(c);
    }
  }
}
fs.writeFileSync(path.join(OUT_DIR, 'featuredCalculators.json'), JSON.stringify(featuredList), 'utf8');

// 3. Posts metadata without full markdown body (content loaded on /guide/:slug)
const postsMeta = posts.map((p) => ({
  ...p,
  content: '',
}));
fs.writeFileSync(path.join(OUT_DIR, 'postsMeta.json'), JSON.stringify(postsMeta), 'utf8');

// 4. Slug -> Category lookup map (lazy-loaded on non-featured deep links)
const slugCategoryMap: Record<string, string> = {};
for (const c of calculators) {
  slugCategoryMap[c.slug] = c.category_slug;
}
fs.writeFileSync(path.join(OUT_DIR, 'slugCategoryMap.json'), JSON.stringify(slugCategoryMap), 'utf8');

// 5. Calculator -> Guide links map
fs.writeFileSync(
  path.join(OUT_DIR, 'calculatorGuideLinks.json'),
  JSON.stringify(calculatorGuideLinks),
  'utf8'
);

// 6. Per-category JSON splits (11 files)
const byCat = new Map<string, CalculatorItem[]>();
for (const c of calculators) {
  const arr = byCat.get(c.category_slug) ?? [];
  arr.push(c);
  byCat.set(c.category_slug, arr);
}
for (const [catSlug, list] of byCat.entries()) {
  fs.writeFileSync(path.join(OUT_DIR, `cat-${catSlug}.json`), JSON.stringify(list), 'utf8');
}

console.log(
  `✅ Catalog splits generated in src/data/catalog/: ${calculators.length} calculators across ${byCat.size} categories, ${featuredList.length} featured, ${postsMeta.length} post summaries.`
);
