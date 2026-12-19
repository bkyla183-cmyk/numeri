import allCalculatorsData from '../src/data/allCalculatorsData.json';
import calcCategoriesData from '../src/data/calcCategoriesData.json';
import { launch1000MathSpecs } from '../src/data/calculatorRegistry/launch1000MathSpecs.ts';
import { launch1000CategoryMap } from '../src/data/calculatorRegistry/launch1000CategoryMap.ts';
import {
  COMPLETED_CALCULATOR_COUNT,
  INDEXABLE_CALCULATOR_COUNT,
  isIndexableCalculator,
} from '../src/config/features.ts';

type CalculatorRow = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category_slug: string;
  formula: string;
  meta_title: string;
  meta_description: string;
};

type CategoryRow = { slug: string; calculator_count: number };

const calculators = allCalculatorsData as CalculatorRow[];
const categories = calcCategoriesData as CategoryRow[];
const failures: string[] = [];
const check = (ok: boolean, message: string) => {
  if (!ok) failures.push(message);
};

const uniqueCount = (values: string[]) => new Set(values.map((v) => String(v))).size;
const ids = calculators.map((c) => c.id);
const slugs = calculators.map((c) => c.slug);
const titles = calculators.map((c) => c.meta_title);
const descriptions = calculators.map((c) => c.meta_description);

check(calculators.length === 1000, `Catalog must contain exactly 1,000 calculators (found ${calculators.length}).`);
check(uniqueCount(ids) === calculators.length, 'Calculator IDs must be unique.');
check(uniqueCount(slugs) === calculators.length, 'Calculator slugs must be unique.');
check(uniqueCount(titles) === calculators.length, 'Calculator meta titles must be unique.');
check(uniqueCount(descriptions) === calculators.length, 'Calculator meta descriptions must be unique.');

const requiredFields: (keyof CalculatorRow)[] = [
  'id', 'name', 'slug', 'description', 'category_slug', 'formula', 'meta_title', 'meta_description',
];
const missingFields = calculators.flatMap((c) =>
  requiredFields.filter((field) => !String(c[field] ?? '').trim()).map((field) => `${c.slug || '(unknown)'}: missing ${field}`)
);
check(missingFields.length === 0, `All catalog records contain required fields (${missingFields.length} missing).`);

const invalidSlugs = calculators.filter((c) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.slug));
check(invalidSlugs.length === 0, `All calculator slugs use canonical lowercase hyphenated format (${invalidSlugs.length} invalid).`);

const formulaPlaceholders = calculators.filter((c) =>
  /\[\.\.\.|\bTBD\b|coming soon|placeholder|formula unavailable|to be added/i.test(c.formula)
);
check(formulaPlaceholders.length === 0, `No formula placeholders or ellipses remain (${formulaPlaceholders.length} found).`);

const badTitles = calculators.filter((c) => c.meta_title.length < 25 || c.meta_title.length > 60);
check(badTitles.length === 0, `Meta titles remain within 25–60 characters (${badTitles.length} out of range).`);

const badDescriptions = calculators.filter((c) => c.meta_description.length < 120 || c.meta_description.length > 160);
check(badDescriptions.length === 0, `Meta descriptions remain within 120–160 characters (${badDescriptions.length} out of range).`);

const launch1000CategoryEntries = Object.entries(launch1000CategoryMap);
const launch1000CatalogRows = new Map(calculators.map((calc) => [calc.slug, calc]));
check(
  launch1000CategoryEntries.length === launch1000MathSpecs.length,
  `Launch-1000 lightweight category map covers every launch calculator (${launch1000CategoryEntries.length} mappings / ${launch1000MathSpecs.length} specs).`
);
for (const spec of launch1000MathSpecs) {
  const catalogRow = launch1000CatalogRows.get(spec.slug);
  check(
    Boolean(catalogRow) && launch1000CategoryMap[spec.slug] === spec.category && catalogRow?.category_slug === spec.category,
    `Launch-1000 category mapping matches spec and catalog for ${spec.slug}.`
  );
}
check(
  launch1000CategoryEntries.every(([slug]) => launch1000MathSpecs.some((spec) => spec.slug === slug)),
  'Launch-1000 category map contains no stale or unknown calculator slugs.'
);

const categoryCounts = new Map<string, number>();
for (const calc of calculators) {
  categoryCounts.set(calc.category_slug, (categoryCounts.get(calc.category_slug) ?? 0) + 1);
}
const categoryMismatches = categories.filter((category) =>
  (categoryCounts.get(category.slug) ?? 0) !== category.calculator_count
);
const unknownCategories = [...categoryCounts.keys()].filter(
  (slug) => !categories.some((category) => category.slug === slug)
);
check(categoryMismatches.length === 0, `Declared category counts match the catalog (${categoryMismatches.length} mismatches).`);
check(unknownCategories.length === 0, `Every calculator maps to a known category (${unknownCategories.length} unknown).`);
check(categories.reduce((sum, category) => sum + category.calculator_count, 0) === calculators.length, 'Category totals sum to exactly 1,000.');

const indexable = calculators.filter((c) => isIndexableCalculator(c.slug, c.category_slug));
check(indexable.length === INDEXABLE_CALCULATOR_COUNT, `Indexable count matches the launch policy (${indexable.length} actual / ${INDEXABLE_CALCULATOR_COUNT} configured).`);
check(COMPLETED_CALCULATOR_COUNT === 895, `Completed-template count remains 895 (found ${COMPLETED_CALCULATOR_COUNT}).`);

console.log(JSON.stringify({
  catalogTotal: calculators.length,
  uniqueIds: uniqueCount(ids),
  uniqueSlugs: uniqueCount(slugs),
  uniqueMetaTitles: uniqueCount(titles),
  uniqueMetaDescriptions: uniqueCount(descriptions),
  categoryCount: categories.length,
  categoryTotal: categories.reduce((sum, category) => sum + category.calculator_count, 0),
  completedCalculatorCount: COMPLETED_CALCULATOR_COUNT,
  indexableCalculatorCount: indexable.length,
  heldOrUnfinishedCount: calculators.length - indexable.length,
  formulaPlaceholderCount: formulaPlaceholders.length,
  titleLengthViolations: badTitles.length,
  descriptionLengthViolations: badDescriptions.length,
  missingRequiredFields: missingFields.length,
  failures: failures.length,
}, null, 2));

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL: ${failure}`);
  process.exit(1);
}
console.log('Catalog integrity checks passed.');
