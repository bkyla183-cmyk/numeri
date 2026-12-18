import React, { useState, useMemo, useEffect } from 'react';
import { Search, Calculator, ArrowRight, Filter, Columns2, ChevronLeft, ChevronRight } from 'lucide-react';
import { CalculatorItem, CalculatorCategory } from '../../types';
import { TOTAL_CALCULATORS } from '../../data/lightCatalog';

const PAGE_SIZE = 36;

interface Props {
  calculators: CalculatorItem[];
  categories: CalculatorCategory[];
  onSelectCalculator: (slug: string) => void;
  selectedCategorySlug?: string;
  onSelectCategory?: (slug: string) => void;
  onOpenCompare?: () => void;
  initialSearchQuery?: string;
  isLoading?: boolean;
}

export const CalculatorsDirectory: React.FC<Props> = ({
  calculators,
  categories,
  onSelectCalculator,
  selectedCategorySlug = 'all',
  onSelectCategory,
  onOpenCompare,
  initialSearchQuery,
  isLoading = false,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategorySlug);
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    if (typeof initialSearchQuery === 'string') return initialSearchQuery.trim();
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('q');
      return q ? q.trim() : '';
    }
    return '';
  });
  const [sortBy, setSortBy] = useState<'popular' | 'alpha' | 'featured'>('popular');
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    setActiveCategory(selectedCategorySlug || 'all');
  }, [selectedCategorySlug]);

  useEffect(() => {
    if (typeof initialSearchQuery === 'string') {
      setSearchQuery(initialSearchQuery.trim());
    }
  }, [initialSearchQuery]);

  useEffect(() => {
    setPage(1);
  }, [activeCategory, searchQuery, sortBy]);

  const currentCategory = useMemo(
    () => (activeCategory === 'all' ? undefined : categories.find((c) => c.slug === activeCategory)),
    [activeCategory, categories]
  );

  const filteredCalculators = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return calculators
      .filter((c) => {
        const matchesCat = activeCategory === 'all' || c.category_slug === activeCategory;
        const matchesSearch =
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category_slug.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'alpha') return a.name.localeCompare(b.name);
        if (sortBy === 'featured') return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
        return (b.is_popular ? 1 : 0) - (a.is_popular ? 1 : 0) || a.sort_order - b.sort_order;
      });
  }, [calculators, activeCategory, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCalculators.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedCalculators = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredCalculators.slice(start, start + PAGE_SIZE);
  }, [filteredCalculators, safePage]);

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {currentCategory ? `${currentCategory.name} Calculators` : 'All Online Calculators Directory'}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-400">
            {currentCategory
              ? `${currentCategory.description} (${isLoading ? currentCategory.calculator_count : filteredCalculators.length} tools in this category).`
              : `Browse our curated suite of ${TOTAL_CALCULATORS} free, double-precision online calculators. Choose a category or search by topic.`}
          </p>
        </div>

        {onOpenCompare && (
          <button
            type="button"
            onClick={onOpenCompare}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/80 dark:bg-blue-950/40 text-blue-700 dark:text-cyan-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Columns2 className="w-4 h-4" />
            <span>Compare Side-by-Side (Loan vs. Savings)</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        {/* Category Dropdown */}
        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor="directory-category-select"
            className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </label>
          <select
            id="directory-category-select"
            aria-label="Filter calculators by category"
            value={activeCategory}
            onChange={(e) => {
              setActiveCategory(e.target.value);
              onSelectCategory?.(e.target.value);
            }}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 cursor-pointer"
          >
            <option value="all">All Categories ({TOTAL_CALCULATORS})</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name} ({cat.calculator_count})
              </option>
            ))}
          </select>

          {/* Sort selector */}
          <select
            id="directory-sort-select"
            aria-label="Sort calculators"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popular' | 'alpha' | 'featured')}
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 cursor-pointer"
          >
            <option value="popular">Sort: Most Popular</option>
            <option value="alpha">Sort: Alphabetical (A-Z)</option>
            <option value="featured">Sort: Featured</option>
          </select>
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            id="directory-search-input"
            aria-label="Search calculators directory"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name or keywords..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
        </div>
      </div>

      {/* Default Hub View: Category Grid + Popular Calculators (when no category or search query is active) */}
      {activeCategory === 'all' && !searchQuery.trim() ? (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Browse by Category ({categories.length} Categories)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveCategory(cat.slug);
                    onSelectCategory?.(cat.slug);
                  }}
                  className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 dark:hover:border-cyan-500/70 hover:shadow-md transition-all flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {cat.name}
                      </h3>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        {cat.calculator_count}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-400">
                    Open category <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Popular Calculators
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Use search or pick a category above to browse all {TOTAL_CALCULATORS} tools
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCalculators.slice(0, 18).map((calc) => (
                <a
                  key={calc.id}
                  href={`/calculator/${calc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator(calc.slug);
                  }}
                  className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 dark:hover:border-cyan-500/70 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="capitalize text-xs font-medium text-slate-500 dark:text-slate-400 block">
                      {calc.category_slug.replace('-', ' ')}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {calc.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {calc.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-cyan-400">
                    <span>Calculate</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <>
          {/* Results Count & Pagination Meta */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              Showing {(safePage - 1) * PAGE_SIZE + (filteredCalculators.length > 0 ? 1 : 0)}–
              {Math.min(safePage * PAGE_SIZE, filteredCalculators.length)} of {filteredCalculators.length} calculators
            </span>
            {totalPages > 1 && (
              <span>
                Page {safePage} of {totalPages}
              </span>
            )}
          </div>

          {/* Calculators Cards Grid */}
          {isLoading && paginatedCalculators.length === 0 ? (
            <div className="p-12 text-center border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
              <div className="w-8 h-8 mx-auto rounded-full border-2 border-indigo-600 border-t-transparent animate-spin mb-3" />
              <p className="text-xs font-medium text-slate-500">Loading domain calculators...</p>
            </div>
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
                    className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 dark:hover:border-cyan-500/70 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="capitalize font-medium truncate">{calc.category_slug.replace('-', ' ')}</span>
                        {calc.formula && (
                          <span className="font-mono text-[11px] text-blue-700 dark:text-cyan-400 truncate max-w-[150px]">
                            {calc.formula}
                          </span>
                        )}
                      </div>

                      <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        {calc.name}
                      </h2>

                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {calc.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-cyan-400">
                      <span>Calculate</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>

          {totalPages > 1 && (
            <nav
              aria-label="Calculators directory pagination"
              className="flex flex-wrap items-center justify-center gap-2 pt-4"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => goToPage(safePage - 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 2)
                .map((p, i, arr) => {
                  const prev = arr[i - 1];
                  const showEllipsis = prev && p - prev > 1;
                  return (
                    <React.Fragment key={p}>
                      {showEllipsis && (
                        <span className="px-1.5 text-xs text-slate-400" aria-hidden="true">
                          …
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => goToPage(p)}
                        aria-current={p === safePage ? 'page' : undefined}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors tabular-nums cursor-pointer ${
                          p === safePage
                            ? 'bg-[#102A56] dark:bg-blue-600 text-white'
                            : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {p}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => goToPage(safePage + 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </nav>
          )}
        </>
      ) : (
        <div className="p-12 text-center border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl">
          <Calculator className="w-8 h-8 mx-auto text-slate-400 mb-2" />
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No calculators found
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search query or choosing &quot;All Categories&quot;.
          </p>
        </div>
      )}
        </>
      )}
    </div>
  );
};
