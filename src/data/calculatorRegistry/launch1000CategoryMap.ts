/** Lightweight category index for launch-1000 editorial/FAQ filtering.
 * Keep this file free of imports from calculator-spec modules so content shards
 * do not pull calculation code into their dependency graph just to find categories.
 */
export const launch1000CategoryMap: Record<string, string> = {
  'geometric-mean-calculator': 'statistics-probability',
  'harmonic-mean-calculator': 'statistics-probability',
  'aspect-ratio-calculator': 'math',
  'fuel-cost-calculator': 'home-tech',
  'relative-error-calculator': 'statistics-probability',
};
