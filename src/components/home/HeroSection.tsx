import React from 'react';
import { Search, Zap } from 'lucide-react';
import { TOTAL_CALCULATORS, TOTAL_CATEGORIES, TOTAL_POSTS } from '../../data/lightCatalog';

interface Props {
  onOpenSearch: () => void;
  onSelectCalculator: (slug: string) => void;
}

export const HeroSection: React.FC<Props> = ({ onOpenSearch, onSelectCalculator }) => {
  const popularShortcuts = [
    { name: 'Percentage', slug: 'percentage-calculator' },
    { name: 'Mortgage', slug: 'mortgage-calculator' },
    { name: 'BMI & Health', slug: 'bmi-calculator' },
    { name: 'Compound Interest', slug: 'compound-interest-calculator' },
    { name: 'Calorie & TDEE', slug: 'calorie-calculator' },
    { name: 'Loan Payment', slug: 'loan-calculator' },
    { name: 'Scientific', slug: 'scientific-calculator' },
    { name: 'GPA', slug: 'gpa-calculator' },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/60 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 md:pt-16 md:pb-20 text-center space-y-6">
        {/* Editorial Subtitle / Trust Indicator */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-blue-600 dark:text-cyan-400 uppercase tracking-widest">
          <Zap className="w-3.5 h-3.5" />
          <span>Numeriq · Practical Calculators. Clear Answers.</span>
        </div>

        {/* Main Display Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-[1.1] text-balance">
          Practical Calculators. Clear Answers.
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {`Use ${TOTAL_CALCULATORS} curated, double-precision online calculators across ${TOTAL_CATEGORIES} focused domains — backed by transparent formulas, worked examples, and ${TOTAL_POSTS} step-by-step guides.`}
        </p>

        {/* Big Search Bar */}
        <div className="max-w-xl mx-auto pt-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-keyshortcuts="Alt+s Control+k"
            title="Focus global search (Alt+S or Ctrl+K)"
            className="flex items-center gap-3 w-full px-5 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-lg hover:border-blue-600/80 dark:hover:border-cyan-400/80 transition-all cursor-pointer group text-left"
          >
            <Search className="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors shrink-0" />
            <span className="text-sm sm:text-base text-slate-400 dark:text-slate-500 flex-1 select-none">
              Search calculators or guides (e.g. Mortgage, BMI, ROI)...
            </span>
            <kbd className="hidden sm:inline-block px-2 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-md shadow-2xs whitespace-nowrap">
              Alt+S
            </kbd>
          </button>
        </div>

        {/* Quick Popular Shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-medium text-slate-500">Popular:</span>
          {popularShortcuts.map((item) => (
            <a
              key={item.slug}
              href={`/calculator/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectCalculator(item.slug);
              }}
              className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>

      {/* 4-Column Metric Strip */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-slate-900 dark:text-white tabular-nums">
              {TOTAL_CALCULATORS}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Curated Calculators
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-blue-600 dark:text-cyan-400 tabular-nums">
              {TOTAL_CATEGORIES}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Focused Categories
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-slate-900 dark:text-white tabular-nums">
              {TOTAL_POSTS}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Knowledge Guides
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
              100%
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Browser-Based Calculations
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
