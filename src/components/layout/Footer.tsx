import React from 'react';
import { TOTAL_CALCULATORS, TOTAL_CATEGORIES, TOTAL_POSTS, calcCategories } from '../../data/lightCatalog';
import { NumeriqIconMark } from '../brand/NumeriqLogo';

interface Props {
  onSelectCalculator: (slug: string) => void;
  onSelectCategory: (slug: string) => void;
  onNavigate: (view: 'home' | 'calculators' | 'categories' | 'blog' | 'saved' | 'privacy' | 'terms' | 'about' | 'methodology' | 'editorial-policy' | 'contact' | 'disclaimer') => void;
  onOpenShortcuts?: () => void;
}

export const Footer: React.FC<Props> = ({
  onSelectCalculator,
  onSelectCategory,
  onNavigate,
  onOpenShortcuts,
}) => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-20 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <NumeriqIconMark className="w-7 h-7 shrink-0 rounded-md" />
              <span className="text-base font-bold text-slate-900 dark:text-slate-100">
                Numeriq
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Practical Calculators. Clear Answers. Numeriq provides {TOTAL_CALCULATORS} curated interactive calculators across {TOTAL_CATEGORIES} focused categories alongside {TOTAL_POSTS} educational formula guides.
            </p>
            <div className="pt-2 text-[11px] text-slate-400">
              Double-precision calculation engine · Client-side privacy first.
            </div>
          </div>

          {/* Completed Categories */}
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3 text-[11px]">
              Categories ({TOTAL_CATEGORIES})
            </h2>
            <ul className="space-y-1.5">
              {calcCategories.map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`/category/${cat.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(cat.slug);
                    }}
                    className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3 text-[11px]">
              Popular Calculators
            </h2>
            <ul className="space-y-2">
              <li>
                <a
                  href="/calculator/percentage-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('percentage-calculator');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Percentage Calculator
                </a>
              </li>
              <li>
                <a
                  href="/calculator/mortgage-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('mortgage-calculator');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Mortgage Calculator
                </a>
              </li>
              <li>
                <a
                  href="/calculator/compound-interest-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('compound-interest-calculator');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Compound Interest
                </a>
              </li>
              <li>
                <a
                  href="/calculator/bmi-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('bmi-calculator');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  BMI Calculator
                </a>
              </li>
              <li>
                <a
                  href="/calculator/calorie-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('calorie-calculator');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Calorie &amp; TDEE
                </a>
              </li>
              <li>
                <a
                  href="/calculator/scientific-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCalculator('scientific-calculator');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Scientific Calculator
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance (Mandatory for Google AdSense) */}
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-3 text-[11px]">
              Trust &amp; Legal
            </h2>
            <ul className="space-y-2">
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  About Us &amp; Standards
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Privacy Policy (GDPR/CCPA)
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('terms');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('disclaimer');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Medical &amp; Financial Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="/methodology"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('methodology');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Methodology &amp; Sources
                </a>
              </li>
              <li>
                <a
                  href="/editorial-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('editorial-policy');
                  }}
                  className="nq-focus-ring rounded hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer block"
                >
                  Editorial Policy
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="nq-focus-ring rounded hover:text-blue-600 dark:hover:text-cyan-400 font-medium cursor-pointer block"
                >
                  Contact &amp; Support →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Numeriq. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="nq-focus-ring rounded hover:underline"
            >
              Privacy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('terms');
              }}
              className="nq-focus-ring rounded hover:underline"
            >
              Terms
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="nq-focus-ring rounded hover:underline"
            >
              Editorial Policy
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="nq-focus-ring rounded hover:underline"
            >
              Support
            </a>
            {onOpenShortcuts && (
              <button
                type="button"
                onClick={onOpenShortcuts}
                aria-keyshortcuts="?"
                className="nq-focus-ring rounded hover:underline cursor-pointer"
              >
                Shortcuts (?)
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
