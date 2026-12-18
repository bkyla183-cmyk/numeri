import holdSlugsList from './holdSlugs.json';
import launchTierConfig from './launchIndexSet.json';

interface LaunchTierConfig {
  enabled?: boolean;
  activeBatch?: number;
  batchSize?: number;
  launchIndexSet?: string[];
  releaseBatches?: string[][];
}

const parsedLaunchTier = launchTierConfig as LaunchTierConfig;

/**
 * Completed calculator categories (Templates 1–9 = 895 calculators before holds, including five newly completed tools).
 * Unfinished categories (`date-time` and `education`, 105 calculators), slugs listed
 * in `holdSlugs.json` (configurable via `holdSlugs` in launch.config.json), and—when
 * `launchIndexSet.json` has `enabled: true`—slugs outside `launchIndexSet` + open
 * `releaseBatches` remain in the repository/registry but are served with `noindex, nofollow`
 * and excluded from sitemaps, search, cards, and internal links from indexable pages.
 */
export const COMPLETED_CATEGORY_SLUGS_LIST = [
  'finance',
  'business-tax',
  'health-fitness',
  'math',
  'unit-converters',
  'home-tech',
  'science',
  'geometry',
  'statistics-probability',
] as const;

export const COMPLETED_CATEGORY_SLUGS: ReadonlySet<string> = new Set(COMPLETED_CATEGORY_SLUGS_LIST);

export const HELD_CALCULATOR_SLUGS: ReadonlySet<string> = new Set(
  (holdSlugsList as string[]).map((s) => String(s).trim().toLowerCase()).filter(Boolean)
);

export const LAUNCH_TIER_ENABLED: boolean = Boolean(parsedLaunchTier.enabled);
export const ACTIVE_LAUNCH_BATCH: number = Math.max(0, Math.floor(Number(parsedLaunchTier.activeBatch || 0)));

export const ACTIVE_LAUNCH_INDEX_SET: ReadonlySet<string> | null = LAUNCH_TIER_ENABLED
  ? new Set([
      ...(parsedLaunchTier.launchIndexSet || []).map((s) => String(s).trim().toLowerCase()).filter(Boolean),
      ...(parsedLaunchTier.releaseBatches || [])
        .slice(0, ACTIVE_LAUNCH_BATCH)
        .flat()
        .map((s) => String(s).trim().toLowerCase())
        .filter(Boolean),
    ])
  : null;

export const INDEXABLE_CATEGORY_COUNT = COMPLETED_CATEGORY_SLUGS_LIST.length;
export const COMPLETED_CALCULATOR_COUNT = 895;
export const INDEXABLE_CALCULATOR_COUNT = ACTIVE_LAUNCH_INDEX_SET
  ? [...ACTIVE_LAUNCH_INDEX_SET].filter((s) => !HELD_CALCULATOR_SLUGS.has(s)).length
  : COMPLETED_CALCULATOR_COUNT - HELD_CALCULATOR_SLUGS.size;

export function isIndexableCategory(slug: string | undefined | null): boolean {
  if (!slug) return false;
  return COMPLETED_CATEGORY_SLUGS.has(slug.trim().toLowerCase());
}

export function isHeldCalculator(slug: string | undefined | null): boolean {
  if (!slug) return false;
  return HELD_CALCULATOR_SLUGS.has(slug.trim().toLowerCase());
}

export function isInLaunchIndexSet(slug: string | undefined | null): boolean {
  if (!ACTIVE_LAUNCH_INDEX_SET) return true;
  if (!slug) return false;
  return ACTIVE_LAUNCH_INDEX_SET.has(slug.trim().toLowerCase());
}

export function isIndexableCalculator(
  slug: string | undefined | null,
  categorySlug: string | undefined | null
): boolean {
  if (!isIndexableCategory(categorySlug)) return false;
  if (isHeldCalculator(slug)) return false;
  if (!isInLaunchIndexSet(slug)) return false;
  return true;
}

/**
 * Reviewer board attribution toggle (defaults to `false`).
 * Keep disabled unless real, verified subject-matter reviewers have been named.
 * Set `VITE_SHOW_REVIEWER_BOARD=true` only after replacing reviewer details.
 */
export const SHOW_REVIEWER_BOARD: boolean = (() => {
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  if (viteEnv && typeof viteEnv.VITE_SHOW_REVIEWER_BOARD === 'string') {
    return viteEnv.VITE_SHOW_REVIEWER_BOARD === 'true';
  }
  const nodeEnv = (globalThis as unknown as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  if (nodeEnv && typeof nodeEnv.VITE_SHOW_REVIEWER_BOARD === 'string') {
    return nodeEnv.VITE_SHOW_REVIEWER_BOARD === 'true';
  }
  return false;
})();
