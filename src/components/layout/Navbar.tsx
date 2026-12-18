import React, { useEffect, useRef, useState } from 'react';
import { Search, Sun, Moon, Bookmark, Columns2, Menu, X, ChevronDown } from 'lucide-react';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { NumeriqIconMark } from '../brand/NumeriqLogo';
import { calcCategories } from '../../data/lightCatalog';

interface Props {
  currentView: string;
  onNavigate: (view: 'home' | 'calculators' | 'categories' | 'compare' | 'blog' | 'saved') => void;
  onSelectCategory?: (slug: string) => void;
  onOpenSearch: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  savedCount: number;
}

export const Navbar: React.FC<Props> = ({
  currentView,
  onNavigate,
  onSelectCategory,
  onOpenSearch,
  isDark,
  onToggleTheme,
  savedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
  }, [currentView]);

  useEffect(() => {
    if (!megaMenuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMegaMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [megaMenuOpen]);

  const handleMobileNav = (view: 'home' | 'calculators' | 'categories' | 'compare' | 'blog' | 'saved') => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    onNavigate(view);
  };

  const handleCategoryLink = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (onSelectCategory) {
      e.preventDefault();
      setMobileMenuOpen(false);
      setMegaMenuOpen(false);
      onSelectCategory(slug);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Official NUMERIQ brand mark + wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleMobileNav('home');
          }}
          className="nq-focus-ring rounded-lg text-xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
        >
          <NumeriqIconMark className="w-8 h-8 shrink-0 shadow-xs rounded-[7px]" />
          <span className="tracking-tight">Numeriq</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links on lg+ (1024px+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-slate-600 dark:text-slate-400"
        >
          <a
            href="/calculators"
            aria-keyshortcuts="Alt+c"
            title="Calculators directory (Alt+C)"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('calculators');
            }}
            className={`nq-focus-ring rounded-md px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'calculators'
                ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                : 'hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Calculators
          </a>
          <div
            ref={megaMenuRef}
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <div className="flex items-center gap-0.5">
              <a
                href="/categories"
                aria-keyshortcuts="Alt+k"
                title="Categories (Alt+K)"
                onClick={(e) => {
                  e.preventDefault();
                  setMegaMenuOpen(false);
                  onNavigate('categories');
                }}
                className={`nq-focus-ring rounded-md px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentView === 'categories'
                    ? 'text-blue-700 dark:text-blue-400 font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Categories
              </a>
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                aria-label="Toggle categories menu"
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className="nq-focus-ring p-1 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer"
              >
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {megaMenuOpen && (
              <div className="absolute left-0 top-full pt-2 w-[560px] z-50">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg p-4">
                  <div className="grid grid-cols-3 gap-2">
                    {calcCategories.map((cat) => (
                      <a
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        onClick={(e) => handleCategoryLink(e, cat.slug)}
                        className="nq-focus-ring p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors block"
                      >
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between gap-1">
                          <span className="truncate">{cat.name}</span>
                          <span className="font-mono text-[11px] text-slate-400 shrink-0">{cat.calculator_count}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                          {cat.description}
                        </p>
                      </a>
                    ))}
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">{calcCategories.length} active categories</span>
                    <a
                      href="/categories"
                      onClick={(e) => {
                        e.preventDefault();
                        setMegaMenuOpen(false);
                        onNavigate('categories');
                      }}
                      className="font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      View all categories &rarr;
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
          <a
            href="/compare"
            title="Side-by-Side Calculator Comparison"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('compare');
            }}
            className={`nq-focus-ring rounded-md px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              currentView === 'compare'
                ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                : 'hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Compare</span>
          </a>
          <a
            href="/blog"
            aria-keyshortcuts="Alt+g"
            title="Knowledge Hub guides (Alt+G)"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog');
            }}
            className={`nq-focus-ring rounded-md px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'blog'
                ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                : 'hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Knowledge Hub
          </a>
          <a
            href="/saved"
            aria-keyshortcuts="Alt+b"
            title="Saved bookmarks (Alt+B)"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('saved');
            }}
            className={`nq-focus-ring rounded-md px-1 py-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              currentView === 'saved'
                ? 'text-blue-600 dark:text-cyan-400 font-semibold'
                : 'hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved</span>
            {savedCount > 0 && (
              <span className="font-mono text-xs text-blue-600 dark:text-cyan-400 font-bold">
                ({savedCount})
              </span>
            )}
          </a>
        </nav>

        {/* Zone 3: Utilities + Mobile/Tablet Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick Search Button */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-keyshortcuts="Alt+s Control+k"
            className="nq-focus-ring hidden sm:inline-flex items-center gap-2 px-3 py-1.5 text-xs text-slate-500 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            title="Search tools (Alt+S or Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span>Search tools...</span>
            <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
              Alt+S
            </kbd>
          </button>

          {/* Search Icon for Mobile */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-keyshortcuts="Alt+s Control+k"
            className="nq-focus-ring sm:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* PWA Install Prompt */}
          <PWAInstallButton />

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-keyshortcuts="Alt+d"
            className="nq-focus-ring p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={isDark ? 'Switch to light mode (Alt+D)' : 'Switch to dark mode (Alt+D)'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Mobile & Tablet Menu Button (< 1024px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="nq-focus-ring lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer (< 1024px) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1 text-sm font-medium"
        >
          <a
            href="/calculators"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav('calculators');
            }}
            className={`nq-focus-ring block px-3 py-2.5 rounded-xl transition-colors ${
              currentView === 'calculators'
                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-cyan-400 font-semibold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            Calculators
          </a>
          <a
            href="/categories"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav('categories');
            }}
            className={`nq-focus-ring block px-3 py-2.5 rounded-xl transition-colors ${
              currentView === 'categories'
                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 font-semibold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            All {calcCategories.length} Categories
          </a>
          <div className="pl-3 pr-1 py-1 grid grid-cols-1 sm:grid-cols-2 gap-1 border-b border-slate-100 dark:border-slate-800 pb-2 mb-1">
            {calcCategories.map((cat) => (
              <a
                key={cat.slug}
                href={`/category/${cat.slug}`}
                onClick={(e) => handleCategoryLink(e, cat.slug)}
                className="nq-focus-ring flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                <span>{cat.name}</span>
                <span className="font-mono text-[11px] text-slate-400">{cat.calculator_count}</span>
              </a>
            ))}
          </div>
          <a
            href="/compare"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav('compare');
            }}
            className={`nq-focus-ring flex items-center gap-2 px-3 py-2.5 rounded-xl transition-colors ${
              currentView === 'compare'
                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-cyan-400 font-semibold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <Columns2 className="w-4 h-4" />
            <span>Compare</span>
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav('blog');
            }}
            className={`nq-focus-ring block px-3 py-2.5 rounded-xl transition-colors ${
              currentView === 'blog'
                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-cyan-400 font-semibold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            Knowledge Hub
          </a>
          <a
            href="/saved"
            onClick={(e) => {
              e.preventDefault();
              handleMobileNav('saved');
            }}
            className={`nq-focus-ring flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
              currentView === 'saved'
                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-cyan-400 font-semibold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <span className="flex items-center gap-2">
              <Bookmark className="w-4 h-4" />
              <span>Saved</span>
            </span>
            {savedCount > 0 && (
              <span className="font-mono text-xs text-blue-600 dark:text-cyan-400 font-bold">
                ({savedCount})
              </span>
            )}
          </a>
        </nav>
      )}
    </header>
  );
};
