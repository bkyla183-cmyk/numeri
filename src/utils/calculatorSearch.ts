/**
 * Lightweight, dependency-free search ranking for calculator and guide discovery.
 * Keeps the full static search index small while supporting common user terminology.
 */

export interface SearchableEntry {
  title: string;
  slug: string;
  category?: string;
  categorySlug?: string;
  description?: string;
  tags?: string;
}

const SYNONYM_GROUPS: string[][] = [
  ['bmi', 'body mass index'],
  ['car loan', 'auto loan', 'vehicle loan'],
  ['mortgage', 'home loan', 'house loan'],
  ['paycheck', 'take home pay', 'net pay'],
  ['roi', 'return on investment'],
  ['gpa', 'grade point average'],
  ['apr', 'annual percentage rate'],
  ['tip', 'gratuity'],
  ['calorie calculator', 'calories', 'tdee'],
  ['compound interest', 'interest compounding'],
  ['unit converter', 'unit conversion', 'convert units'],
];

export function normalizeSearchText(value: string): string {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function synonymPhrases(query: string): string[] {
  const normalized = normalizeSearchText(query);
  const group = SYNONYM_GROUPS.find((items) =>
    items.some((item) => {
      const phrase = normalizeSearchText(item);
      return normalized === phrase ||
        normalized.startsWith(`${phrase} `) ||
        normalized.endsWith(` ${phrase}`) ||
        normalized.includes(` ${phrase} `);
    })
  );
  return group ? group.map(normalizeSearchText) : [];
}

export function scoreSearchEntry(query: string, entry: SearchableEntry): number {
  const q = normalizeSearchText(query);
  if (!q) return 0;

  const title = normalizeSearchText(entry.title);
  const slug = normalizeSearchText(entry.slug.replace(/-/g, ' '));
  const category = normalizeSearchText(entry.category || '');
  const categorySlug = normalizeSearchText((entry.categorySlug || '').replace(/-/g, ' '));
  const description = normalizeSearchText(entry.description || '');
  const tags = normalizeSearchText(entry.tags || '');
  const all = [title, slug, category, categorySlug, description, tags].join(' ');

  if (title === q) return 140;
  if (title.startsWith(q)) return 125;
  if (title.includes(q)) return 115;
  if (slug.includes(q)) return 105;

  const aliases = synonymPhrases(q);
  if (aliases.length) {
    const queryPhrase = aliases.find((phrase) =>
      q === phrase || q.startsWith(`${phrase} `) || q.endsWith(` ${phrase}`) || q.includes(` ${phrase} `)
    );
    const remainingTerms = queryPhrase
      ? q.replace(queryPhrase, ' ').split(' ').filter(Boolean)
      : [];
    const aliasMatch = aliases.find((phrase) =>
      phrase !== queryPhrase &&
      remainingTerms.every((term) => all.includes(term)) &&
      (title.includes(phrase) || slug.includes(phrase) || description.includes(phrase) || tags.includes(phrase))
    );
    if (aliasMatch) return title.includes(aliasMatch) ? 108 : 88;
  }

  const terms = q.split(' ').filter(Boolean);
  if (terms.length === 0) return 0;
  const titleHits = terms.filter((term) => title.includes(term)).length;
  const slugHits = terms.filter((term) => slug.includes(term)).length;
  const categoryHits = terms.filter((term) => category.includes(term) || categorySlug.includes(term)).length;
  const contentHits = terms.filter((term) => all.includes(term)).length;

  if (contentHits === terms.length) {
    if (titleHits === terms.length) return 100;
    if (titleHits + slugHits >= terms.length) return 90;
    if (categoryHits > 0) return 72;
    return 60;
  }

  if (contentHits > 0) return Math.round((contentHits / terms.length) * 45);
  return 0;
}
