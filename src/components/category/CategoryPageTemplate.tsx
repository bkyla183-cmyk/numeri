import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Calculator, ChevronLeft, ChevronRight, Columns2, Search } from 'lucide-react';
import type { CalculatorCategory, CalculatorItem } from '../../types';
import {
  Button,
  InputField,
  MetadataLine,
  PageContainer,
  SectionHeader,
  SelectField,
  StatTile,
  StatusNotice,
  Surface,
} from '../ds';
import { formatDate, formatInteger } from '../../utils/localeFormat';

const PAGE_SIZE = 36;

export interface CategoryPageTemplateProps {
  category: CalculatorCategory;
  categories: CalculatorCategory[];
  calculators: CalculatorItem[];
  isLoading?: boolean;
  onSelectCalculator: (slug: string) => void;
  onSelectCategory: (slug: string) => void;
  onNavigateHome: () => void;
  onNavigateCategories: () => void;
  onOpenCompare?: () => void;
}

const CATEGORY_COPY = {
    home: 'Home',
    categories: 'Categories',
    eyebrow: 'Domain Library',
    calculatorsSuffix: 'Calculators',
    compareCta: 'Compare Side-by-Side',
    toolsUnit: 'tools',
    toolUnit: 'tool',
    totalTools: 'Category Tools',
    featuredTools: 'Featured Tools',
    popularTools: 'Most Popular',
    precisionMeta: '64-bit IEEE 754',
    executionMeta: 'Client-side execution',
    switchCategory: 'Switch Category',
    allCategories: 'All Calculators Directory',
    sortLabel: 'Sort',
    sortPopular: 'Most Popular',
    sortAlpha: 'Alphabetical (A–Z)',
    sortFeatured: 'Featured First',
    searchLabel: 'Filter calculators in this category',
    searchPlaceholder: 'Filter by name, keyword, or formula...',
    showingRange: (start: number, end: number, total: number) =>
      `Showing ${start}–${end} of ${total} calculators`,
    pageOf: (current: number, total: number) => `Page ${current} of ${total}`,
    loadingTitle: 'Loading domain calculators',
    loadingBody: 'Preparing calculators available for this category.',
    emptyTitle: 'No matching calculators',
    emptyBody: 'Clear or adjust your filter query to view all tools in this category.',
    resetFilter: 'Reset Filter',
    calculateAction: 'Open Calculator',
    previous: 'Previous',
    next: 'Next',
    updatedLabel: 'Updated',
    healthDisclaimerTitle: 'Informational Health Notice',
    healthDisclaimerBody:
      'These health and fitness calculators provide general informational estimates from standard published equations and do not replace medical advice or professional healthcare guidance.',
} as const;

export const CategoryPageTemplate: React.FC<CategoryPageTemplateProps> = ({
  category,
  categories,
  calculators,
  isLoading = false,
  onSelectCalculator,
  onSelectCategory,
  onNavigateHome,
  onNavigateCategories,
  onOpenCompare,
}) => {
  const lang = 'en' as const;
  const t = CATEGORY_COPY;
  const dir = 'ltr' as const;
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'alpha' | 'featured'>('popular');
  const [page, setPage] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const p = Number(new URLSearchParams(window.location.search).get('page'));
      if (Number.isInteger(p) && p >= 1) return p;
    }
    return 1;
  });

  useEffect(() => {
    setSearchQuery('');
    setSortBy('popular');
    if (typeof window !== 'undefined') {
      const p = Number(new URLSearchParams(window.location.search).get('page'));
      setPage(Number.isInteger(p) && p >= 1 ? p : 1);
    } else {
      setPage(1);
    }
  }, [category.slug]);

  useEffect(() => {
    if (searchQuery || sortBy !== 'popular') {
      setPage(1);
    }
  }, [searchQuery, sortBy]);

  const categoryCalculators = useMemo(
    () => calculators.filter((c) => c.category_slug === category.slug),
    [calculators, category.slug]
  );

  const filteredCalculators = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categoryCalculators
      .filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          (c.formula && c.formula.toLowerCase().includes(q)) ||
          (c.subcategory && c.subcategory.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'alpha') return a.name.localeCompare(b.name);
        if (sortBy === 'featured') return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
        return (b.is_popular ? 1 : 0) - (a.is_popular ? 1 : 0) || a.sort_order - b.sort_order;
      });
  }, [categoryCalculators, searchQuery, sortBy]);

  const featuredCount = useMemo(
    () => categoryCalculators.filter((c) => c.is_featured).length,
    [categoryCalculators]
  );

  const popularCount = useMemo(
    () => categoryCalculators.filter((c) => c.is_popular).length,
    [categoryCalculators]
  );

  const totalPages = Math.max(1, Math.ceil(filteredCalculators.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const paginatedCalculators = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredCalculators.slice(start, start + PAGE_SIZE);
  }, [filteredCalculators, safePage]);

  const getPageHref = (targetPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, targetPage));
    return clamped <= 1
      ? `/category/${category.slug}`
      : `/category/${category.slug}?page=${clamped}`;
  };

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);
    if (typeof window !== 'undefined') {
      const nextUrl = clamped <= 1 ? `/category/${category.slug}` : `/category/${category.slug}?page=${clamped}`;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        try {
          window.history.replaceState({}, '', nextUrl);
        } catch {
          // Ignore restricted history updates
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const displayTotalCount = isLoading ? category.calculator_count : categoryCalculators.length;
  const formattedCount = formatInteger(displayTotalCount, lang);
  const startRange =
    filteredCalculators.length > 0 ? (safePage - 1) * PAGE_SIZE + 1 : 0;
  const endRange = Math.min(safePage * PAGE_SIZE, filteredCalculators.length);

  return (
    <div className="bg-[var(--nq-bg-canvas)] text-[var(--nq-text-primary)]">
    <PageContainer className="space-y-8">
      <div dir={dir} className="space-y-8">
        {/* Accessible Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-[length:var(--nq-text-meta)] text-[var(--nq-text-muted)]">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="nq-focus-ring rounded px-1 py-0.5 hover:text-[var(--nq-text-primary)] transition-colors"
              >
                {t.home}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a
                href="/categories"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCategories();
                }}
                className="nq-focus-ring rounded px-1 py-0.5 hover:text-[var(--nq-text-primary)] transition-colors"
              >
                {t.categories}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[var(--nq-text-primary)] px-1">
              {category.name}
            </li>
          </ol>
        </nav>

        {/* Category Header */}
        <header className="space-y-6">
          <SectionHeader
            as="h1"
            eyebrow={t.eyebrow}
            title={`${category.name} ${t.calculatorsSuffix}`}
            subtitle={category.description}
            action={
              onOpenCompare ? (
                <Button variant="secondary" size="sm" onClick={onOpenCompare}>
                  <Columns2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.compareCta}</span>
                </Button>
              ) : undefined
            }
          />

          <MetadataLine
            items={[
              `${formattedCount} ${displayTotalCount === 1 ? t.toolUnit : t.toolsUnit}`,
              t.precisionMeta,
              t.executionMeta,
              `${t.updatedLabel}: ${formatDate('2026-11-29T00:00:00Z', lang)}`,
            ]}
          />

          {/* Compact Domain Stats Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatTile
              label={t.totalTools}
              value={formatInteger(displayTotalCount, lang)}
              helper={category.name}
            />
            <StatTile
              label={t.featuredTools}
              value={isLoading ? '—' : formatInteger(featuredCount, lang)}
              helper={t.precisionMeta}
            />
            <StatTile
              label={t.popularTools}
              value={isLoading ? '—' : formatInteger(popularCount, lang)}
              helper={t.executionMeta}
            />
          </div>

          {category.slug === 'health-fitness' && (
            <StatusNotice tone="info" title={t.healthDisclaimerTitle}>
              {t.healthDisclaimerBody}
            </StatusNotice>
          )}
        </header>

        {/* Filter, Category Switcher & Search Toolbar */}
        <Surface variant="default" padding="sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <SelectField
                id="category-template-switcher"
                label={t.switchCategory}
                value={category.slug}
                onChange={(e) => onSelectCategory(e.target.value)}
                options={[
                  { label: t.allCategories, value: 'all' },
                  ...categories.map((cat) => ({
                    label: `${cat.name} (${formatInteger(cat.calculator_count, lang)})`,
                    value: cat.slug,
                  })),
                ]}
              />

              <SelectField
                id="category-template-sort"
                label={t.sortLabel}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'popular' | 'alpha' | 'featured')}
                options={[
                  { label: t.sortPopular, value: 'popular' },
                  { label: t.sortAlpha, value: 'alpha' },
                  { label: t.sortFeatured, value: 'featured' },
                ]}
              />
            </div>

            <div className="w-full lg:w-80">
              <InputField
                id="category-template-search"
                type="search"
                label={t.searchLabel}
                hideLabel
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                startIcon={<Search className="w-4 h-4" />}
              />
            </div>
          </div>
        </Surface>

        {/* Results Meta Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--nq-text-meta)] text-[var(--nq-text-muted)] tabular-nums">
          <span>
            {t.showingRange(startRange, endRange, filteredCalculators.length)}
          </span>
          {totalPages > 1 && <span>{t.pageOf(safePage, totalPages)}</span>}
        </div>

        {/* Category Grid / Loading / Empty States */}
        {isLoading && paginatedCalculators.length === 0 ? (
          <StatusNotice tone="info" title={t.loadingTitle}>
            {t.loadingBody}
          </StatusNotice>
        ) : paginatedCalculators.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {paginatedCalculators.map((calc) => (
                <a
                  key={calc.id}
                  href={`/calculator/${calc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator(calc.slug);
                  }}
                  className="nq-focus-ring group rounded-[var(--nq-radius-lg)] border border-[var(--nq-border-subtle)] bg-[var(--nq-bg-surface)] p-5 shadow-[var(--nq-shadow-surface)] hover:border-[var(--nq-accent-border)] hover:shadow-[var(--nq-shadow-interactive)] transition-[border-color,box-shadow] duration-150 flex flex-col justify-between text-start"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[length:var(--nq-text-meta)] text-[var(--nq-text-muted)]">
                      <span className="font-medium truncate">
                        {calc.subcategory || category.name}
                      </span>
                      {calc.formula ? (
                        <span
                          dir="ltr"
                          className="font-mono text-[11px] text-[var(--nq-accent-fg)] truncate max-w-[165px]"
                        >
                          {calc.formula}
                        </span>
                      ) : null}
                    </div>

                    <h2 className="text-[length:var(--nq-text-h3)] font-bold text-[var(--nq-text-primary)] group-hover:text-[var(--nq-accent-fg)] transition-colors leading-[var(--nq-leading-snug)]">
                      {calc.name}
                    </h2>

                    <p className="text-[length:var(--nq-text-sm)] text-[var(--nq-text-secondary)] line-clamp-2 leading-[var(--nq-leading-relaxed)]">
                      {calc.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--nq-border-subtle)] flex items-center justify-between text-[length:var(--nq-text-meta)] font-semibold text-[var(--nq-accent-fg)]">
                    <span>{t.calculateAction}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Category calculators pagination"
                className="flex flex-wrap items-center justify-center gap-2 pt-4"
              >
                {safePage <= 1 ? (
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--nq-radius-md)] h-8 px-3 text-[length:var(--nq-text-xs)] border border-[var(--nq-border-default)] bg-[var(--nq-bg-surface)] text-[var(--nq-text-muted)] opacity-50 pointer-events-none"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.previous}</span>
                  </span>
                ) : (
                  <a
                    href={getPageHref(safePage - 1)}
                    onClick={(e) => {
                      e.preventDefault();
                      goToPage(safePage - 1);
                    }}
                    className="nq-focus-ring inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--nq-radius-md)] h-8 px-3 text-[length:var(--nq-text-xs)] border border-[var(--nq-border-default)] bg-[var(--nq-bg-surface)] text-[var(--nq-text-primary)] hover:bg-[var(--nq-bg-subtle)] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.previous}</span>
                  </a>
                )}

                {Array.from({ length: totalPages }, (_, idx) => idx + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 2)
                  .map((p, i, arr) => {
                    const prev = arr[i - 1];
                    const showEllipsis = prev && p - prev > 1;
                    const isCurrent = p === safePage;
                    return (
                      <React.Fragment key={p}>
                        {showEllipsis && (
                          <span className="px-1.5 text-xs text-[var(--nq-text-muted)]" aria-hidden="true">
                            …
                          </span>
                        )}
                        <a
                          href={getPageHref(p)}
                          onClick={(e) => {
                            e.preventDefault();
                            goToPage(p);
                          }}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`nq-focus-ring inline-flex items-center justify-center font-semibold rounded-[var(--nq-radius-md)] h-8 px-3 text-[length:var(--nq-text-xs)] tabular-nums min-w-[40px] border transition-colors ${
                            isCurrent
                              ? 'bg-[var(--nq-accent-solid)] text-[var(--nq-text-on-accent)] border-[var(--nq-accent-solid)] hover:bg-[var(--nq-accent-hover)]'
                              : 'bg-[var(--nq-bg-surface)] text-[var(--nq-text-primary)] border-[var(--nq-border-default)] hover:bg-[var(--nq-bg-subtle)]'
                          }`}
                        >
                          {formatInteger(p, lang)}
                        </a>
                      </React.Fragment>
                    );
                  })}

                {safePage >= totalPages ? (
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--nq-radius-md)] h-8 px-3 text-[length:var(--nq-text-xs)] border border-[var(--nq-border-default)] bg-[var(--nq-bg-surface)] text-[var(--nq-text-muted)] opacity-50 pointer-events-none"
                  >
                    <span>{t.next}</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                ) : (
                  <a
                    href={getPageHref(safePage + 1)}
                    onClick={(e) => {
                      e.preventDefault();
                      goToPage(safePage + 1);
                    }}
                    className="nq-focus-ring inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--nq-radius-md)] h-8 px-3 text-[length:var(--nq-text-xs)] border border-[var(--nq-border-default)] bg-[var(--nq-bg-surface)] text-[var(--nq-text-primary)] hover:bg-[var(--nq-bg-subtle)] transition-colors"
                  >
                    <span>{t.next}</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </nav>
            )}
          </>
        ) : (
          <Surface variant="subtle" padding="lg" className="text-center space-y-3">
            <Calculator className="w-8 h-8 mx-auto text-[var(--nq-text-muted)]" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-[length:var(--nq-text-h3)] font-bold text-[var(--nq-text-primary)]">
                {t.emptyTitle}
              </h2>
              <p className="text-[length:var(--nq-text-sm)] text-[var(--nq-text-secondary)]">
                {t.emptyBody}
              </p>
            </div>
            {searchQuery.trim() && (
              <div className="pt-1">
                <Button variant="secondary" size="sm" onClick={() => setSearchQuery('')}>
                  {t.resetFilter}
                </Button>
              </div>
            )}
          </Surface>
        )}
      </div>
    </PageContainer>
    </div>
  );
};
