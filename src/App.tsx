import React, { useState, useEffect, useRef } from 'react';
import { isIndexableCalculator, isIndexableCategory } from './config/features';
import {
  TOTAL_CALCULATORS,
  TOTAL_CATEGORIES,
  TOTAL_POSTS,
  calcCategories,
  blogCategories,
  featuredCalculators,
  postsMeta,
  findCachedCalculator,
  findCachedPostMeta,
  getLoadedCategoryCalculators,
  getLoadedCalculatorsSnapshot,
  getRelatedPostsForCalculatorSync,
  getRelatedPostsForCalculatorAsync,
  getRelatedCalculatorForPost,
  isAllCalculatorsLoaded,
  loadAllCalculatorsAsync,
  loadCalculatorBySlugAsync,
  loadCategoryCalculatorsAsync,
  loadFullPostBySlugAsync,
} from './data/lightCatalog';
import type { BlogPost } from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { FeaturedTrendingSection } from './components/home/FeaturedTrendingSection';
import { TopUsedCalculatorsChart } from './components/home/TopUsedCalculatorsChart';
import { PopularCalculatorsGrid } from './components/home/PopularCalculatorsGrid';
import { CategoriesGrid } from './components/home/CategoriesGrid';
import { SEOHead } from './components/seo/SEOHead';
import { NotFound } from './components/legal/NotFound';
import { ArrowRight, BookOpen } from 'lucide-react';
import {
  CALC_USAGE_STORAGE_KEY,
  CalcUsageMap,
  clearUsageStats,
  getUsageStats,
  recordCalculatorUsage,
} from './utils/usageTracker';
import { useGlobalShortcuts } from './hooks/useGlobalShortcuts';
import { RoundingPrecisionProvider } from './context/RoundingPrecisionContext';
import { ToastProvider } from './context/ToastContext';
import { getDefaultComparePair, getDefaultComparePairAsync } from './context/ComparisonContext';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';

// Route-based code-splitting via React.lazy
const CalculatorWrapper = React.lazy(() => import('./components/calculators/CalculatorWrapper').then(m => ({ default: m.CalculatorWrapper })));
const CalculatorEngineRenderer = React.lazy(() => import('./components/calculators/CalculatorEngineRenderer').then(m => ({ default: m.CalculatorEngineRenderer })));
const CalculatorsDirectory = React.lazy(() => import('./components/calculators/CalculatorsDirectory').then(m => ({ default: m.CalculatorsDirectory })));
const CategoryPageTemplate = React.lazy(() => import('./components/category/CategoryPageTemplate').then(m => ({ default: m.CategoryPageTemplate })));
const BlogList = React.lazy(() => import('./components/blog/BlogList').then(m => ({ default: m.BlogList })));
const BlogPostView = React.lazy(() => import('./components/blog/BlogPostView').then(m => ({ default: m.BlogPostView })));
const SavedView = React.lazy(() => import('./components/favorites/SavedView').then(m => ({ default: m.SavedView })));
const SideBySideCompareView = React.lazy(() => import('./components/calculators/SideBySideCompareView').then(m => ({ default: m.SideBySideCompareView })));
const QuickSearchModal = React.lazy(() => import('./components/search/QuickSearchModal').then(m => ({ default: m.QuickSearchModal })));
const KeyboardShortcutsModal = React.lazy(() => import('./components/layout/KeyboardShortcutsModal').then(m => ({ default: m.KeyboardShortcutsModal })));
const PrivacyPolicy = React.lazy(() => import('./components/legal/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));
const TermsOfService = React.lazy(() => import('./components/legal/TermsOfService').then(m => ({ default: m.TermsOfService })));
const AboutEditorial = React.lazy(() => import('./components/legal/AboutEditorial').then(m => ({ default: m.AboutEditorial })));
const ContactUs = React.lazy(() => import('./components/legal/ContactUs').then(m => ({ default: m.ContactUs })));
const Disclaimer = React.lazy(() => import('./components/legal/Disclaimer').then(m => ({ default: m.Disclaimer })));
const Methodology = React.lazy(() => import('./components/legal/Methodology').then(m => ({ default: m.Methodology })));
const EditorialPolicy = React.lazy(() => import('./components/legal/EditorialPolicy').then(m => ({ default: m.EditorialPolicy })));

export type ViewMode =
  | 'home'
  | 'calculators'
  | 'categories'
  | 'blog'
  | 'calculator-detail'
  | 'compare'
  | 'blog-detail'
  | 'saved'
  | 'privacy'
  | 'terms'
  | 'about'
  | 'methodology'
  | 'editorial-policy'
  | 'contact'
  | 'disclaimer'
  | 'not-found';

function resolveInitialRouteState(): {
  view: ViewMode;
  selectedCalcSlug: string;
  resolvingCalcSlug: string | null;
  compareLeftSlug: string;
  compareRightSlug: string;
  selectedPostSlug: string;
  filterCategorySlug: string;
  directorySearchQuery: string;
} {
  const defaults = {
    view: 'home' as ViewMode,
    selectedCalcSlug: 'percentage-calculator',
    resolvingCalcSlug: null as string | null,
    compareLeftSlug: 'loan-calculator',
    compareRightSlug: 'savings-goal-calculator',
    selectedPostSlug: '',
    filterCategorySlug: 'all',
    directorySearchQuery: '',
  };
  if (typeof window === 'undefined') return defaults;

  const rawPathname = window.location.pathname || '/';
  const strippedPath = rawPathname.length > 1 ? rawPathname.replace(/\/+$/, '') : '/';
  const path = strippedPath.toLowerCase();
  const hash = window.location.hash.replace(/^#/, '');

  if (path.startsWith('/calculator/')) {
    const rawSlug = path.slice('/calculator/'.length);
    if (!rawSlug) return { ...defaults, view: 'not-found' };
    const matchedCalc = findCachedCalculator(rawSlug);
    return matchedCalc
      ? { ...defaults, view: 'calculator-detail', selectedCalcSlug: matchedCalc.slug, resolvingCalcSlug: null }
      : { ...defaults, view: 'calculator-detail', selectedCalcSlug: rawSlug, resolvingCalcSlug: rawSlug };
  }
  if (path.startsWith('/guide/') || path.startsWith('/post/')) {
    const rawSlug = path.replace(/^\/(guide|post)\//, '');
    const matchedPost = findCachedPostMeta(rawSlug);
    return matchedPost
      ? { ...defaults, view: 'blog-detail', selectedPostSlug: matchedPost.slug }
      : { ...defaults, view: 'not-found' };
  }
  if (path.startsWith('/category/')) {
    const rawCatSlug = path.slice('/category/'.length);
    const matchedCat = calcCategories.find((cat) => cat.slug.toLowerCase() === rawCatSlug);
    return matchedCat
      ? { ...defaults, view: 'calculators', filterCategorySlug: matchedCat.slug }
      : { ...defaults, view: 'not-found' };
  }
  if (path === '/calculators') {
    const q = new URLSearchParams(window.location.search).get('q') || '';
    return { ...defaults, view: 'calculators', directorySearchQuery: q.trim() };
  }
  if (path === '/categories' || path === '/blog' || path === '/privacy' || path === '/terms' || path === '/about' || path === '/methodology' || path === '/editorial-policy' || path === '/contact' || path === '/disclaimer' || path === '/saved') {
    return { ...defaults, view: path.slice(1) as ViewMode };
  }
  if (path === '/compare') {
    const params = new URLSearchParams(window.location.search);
    const qLeft = params.get('left');
    const qRight = params.get('right');
    const pairDefaults = getDefaultComparePair(qLeft || undefined);
    return {
      ...defaults,
      view: 'compare',
      compareLeftSlug: qLeft || pairDefaults.leftSlug,
      compareRightSlug: qRight || pairDefaults.rightSlug,
    };
  }
  if (path === '/404') {
    return { ...defaults, view: 'not-found' };
  }
  if (hash.startsWith('calc=')) {
    const slug = hash.replace('calc=', '').toLowerCase();
    if (!slug) return { ...defaults, view: 'not-found' };
    const matchedCalc = findCachedCalculator(slug);
    return matchedCalc
      ? { ...defaults, view: 'calculator-detail', selectedCalcSlug: matchedCalc.slug, resolvingCalcSlug: null }
      : { ...defaults, view: 'calculator-detail', selectedCalcSlug: slug, resolvingCalcSlug: slug };
  }
  if (hash.startsWith('post=')) {
    const slug = hash.replace('post=', '').toLowerCase();
    const matchedPost = findCachedPostMeta(slug);
    return matchedPost
      ? { ...defaults, view: 'blog-detail', selectedPostSlug: matchedPost.slug }
      : { ...defaults, view: 'not-found' };
  }
  if (path === '' || path === '/') return defaults;
  return { ...defaults, view: 'not-found' };
}

export default function App() {
  const [initialRoute] = useState(() => resolveInitialRouteState());
  const [view, setView] = useState<ViewMode>(initialRoute.view);
  const [selectedCalcSlug, setSelectedCalcSlug] = useState<string>(initialRoute.selectedCalcSlug);
  const [resolvingCalcSlug, setResolvingCalcSlug] = useState<string | null>(initialRoute.resolvingCalcSlug);
  const [compareLeftSlug, setCompareLeftSlug] = useState<string>(initialRoute.compareLeftSlug);
  const [compareRightSlug, setCompareRightSlug] = useState<string>(initialRoute.compareRightSlug);
  const [selectedPostSlug, setSelectedPostSlug] = useState<string>(initialRoute.selectedPostSlug);
  const [filterCategorySlug, setFilterCategorySlug] = useState<string>(initialRoute.filterCategorySlug);
  const [directorySearchQuery, setDirectorySearchQuery] = useState<string>(initialRoute.directorySearchQuery);
  const [catalogTick, setCatalogTick] = useState<number>(0);
  const [isLoadingDirectory, setIsLoadingDirectory] = useState<boolean>(false);
  const [loadedRelatedPosts, setLoadedRelatedPosts] = useState<BlogPost[] | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [shortcutAnnouncement, setShortcutAnnouncement] = useState<string>('');

  // Dark mode
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('calc_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('calc_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('calc_theme', 'light');
    }
  }, [isDark]);


  // Saved bookmarks
  const [savedCalcs, setSavedCalcs] = useState<string[]>(() => {
    try {
      const item = localStorage.getItem('calc_saved_calcs');
      return item ? JSON.parse(item) : ['percentage-calculator', 'bmi-calculator', 'mortgage-calculator'];
    } catch {
      return ['percentage-calculator', 'bmi-calculator', 'mortgage-calculator'];
    }
  });

  const [savedPosts, setSavedPosts] = useState<string[]>(() => {
    try {
      const item = localStorage.getItem('calc_saved_posts');
      return item ? JSON.parse(item) : [];
    } catch {
      return [];
    }
  });

  const toggleSaveCalc = (slug: string) => {
    setSavedCalcs((prev) => {
      const updated = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      localStorage.setItem('calc_saved_calcs', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleSavePost = (slug: string) => {
    setSavedPosts((prev) => {
      const updated = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      localStorage.setItem('calc_saved_posts', JSON.stringify(updated));
      return updated;
    });
  };

  // Session-local tracking of last 5 calculators visited
  const [recentCalcSlugs, setRecentCalcSlugs] = useState<string[]>([]);

  useEffect(() => {
    if (view !== 'calculator-detail' || !selectedCalcSlug) return;
    if (!findCachedCalculator(selectedCalcSlug)) return;
    setRecentCalcSlugs((prev) =>
      [selectedCalcSlug, ...prev.filter((s) => s !== selectedCalcSlug)].slice(0, 5)
    );
  }, [view, selectedCalcSlug, catalogTick]);

  // Calculator usage frequency tracking (localStorage)
  const [calcUsage, setCalcUsage] = useState<CalcUsageMap>(() => getUsageStats());
  const hasRecordedInitialUrlUsageRef = useRef<boolean>(false);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === CALC_USAGE_STORAGE_KEY) {
        setCalcUsage(getUsageStats());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const trackCalculatorUsage = (slug: string) => {
    setCalcUsage((prev) => recordCalculatorUsage(slug, prev));
  };

  const handleClearCalcUsage = () => {
    setCalcUsage(clearUsageStats());
  };

  // Comprehensive URL Parser supporting clean canonical paths, case/trailing-slash normalization, legacy /post/, and hash fallbacks
  const parseCurrentUrl = (isInitialLoad = false) => {
    if (typeof window === 'undefined') return;

    const rawPathname = window.location.pathname || '/';
    const strippedPath = rawPathname.length > 1 ? rawPathname.replace(/\/+$/, '') : '/';
    const path = strippedPath.toLowerCase();
    const hash = window.location.hash.replace(/^#/, '');

    const normalizeBrowserUrl = (canonicalTarget: string, preserveSearch = false) => {
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const nextFull = `${canonicalTarget}${preserveSearch ? window.location.search : ''}`;
      if (currentFull !== nextFull) {
        try {
          window.history.replaceState({}, '', nextFull);
        } catch {
          // Ignore restricted history updates
        }
      }
    };

    // 1. Check clean path
    if (path.startsWith('/calculator/')) {
      const rawSlug = path.slice('/calculator/'.length);
      if (!rawSlug) {
        setView('not-found');
        return;
      }
      const matchedCalc = findCachedCalculator(rawSlug);
      if (matchedCalc) {
        normalizeBrowserUrl(`/calculator/${matchedCalc.slug}`, true);
        if (isInitialLoad && !hasRecordedInitialUrlUsageRef.current) {
          hasRecordedInitialUrlUsageRef.current = true;
          trackCalculatorUsage(matchedCalc.slug);
        }
        setResolvingCalcSlug(null);
        setSelectedCalcSlug(matchedCalc.slug);
        setView('calculator-detail');
        return;
      }
      setSelectedCalcSlug(rawSlug);
      setResolvingCalcSlug(rawSlug);
      setView('calculator-detail');
      return;
    } else if (path.startsWith('/guide/') || path.startsWith('/post/')) {
      const rawSlug = path.replace(/^\/(guide|post)\//, '');
      const matchedPost = findCachedPostMeta(rawSlug);
      if (matchedPost) {
        normalizeBrowserUrl(`/guide/${matchedPost.slug}`);
        setSelectedPostSlug(matchedPost.slug);
        setView('blog-detail');
        return;
      }
      setView('not-found');
      return;
    } else if (path.startsWith('/category/')) {
      const rawCatSlug = path.slice('/category/'.length);
      const matchedCat = calcCategories.find((cat) => cat.slug.toLowerCase() === rawCatSlug);
      if (matchedCat) {
        normalizeBrowserUrl(`/category/${matchedCat.slug}`);
        setDirectorySearchQuery('');
        setFilterCategorySlug(matchedCat.slug);
        setView('calculators');
        return;
      }
      setView('not-found');
      return;
    } else if (path === '/calculators') {
      normalizeBrowserUrl('/calculators', true);
      const q = new URLSearchParams(window.location.search).get('q') || '';
      setDirectorySearchQuery(q.trim());
      setFilterCategorySlug('all');
      setView('calculators');
      return;
    } else if (path === '/categories') {
      normalizeBrowserUrl('/categories');
      setView('categories');
      return;
    } else if (path === '/blog') {
      normalizeBrowserUrl('/blog');
      setView('blog');
      return;
    } else if (path === '/compare') {
      const params = new URLSearchParams(window.location.search);
      const qLeft = params.get('left');
      const qRight = params.get('right');
      const defaults = getDefaultComparePair(qLeft || undefined);
      setCompareLeftSlug(qLeft || defaults.leftSlug);
      setCompareRightSlug(qRight || defaults.rightSlug);
      setView('compare');
      return;
    } else if (
      path === '/privacy' ||
      path === '/terms' ||
      path === '/about' ||
      path === '/methodology' ||
      path === '/editorial-policy' ||
      path === '/contact' ||
      path === '/disclaimer' ||
      path === '/saved'
    ) {
      normalizeBrowserUrl(path);
      setView(path.replace('/', '') as ViewMode);
      return;
    } else if (path === '/404') {
      setView('not-found');
      return;
    }

    // 2. Check hash fallback (and canonicalize URL when valid)
    if (hash.startsWith('calc=')) {
      const slug = hash.replace('calc=', '').toLowerCase();
      if (!slug) {
        setView('not-found');
        return;
      }
      const matchedCalc = findCachedCalculator(slug);
      if (matchedCalc) {
        normalizeBrowserUrl(`/calculator/${matchedCalc.slug}`);
        if (isInitialLoad && !hasRecordedInitialUrlUsageRef.current) {
          hasRecordedInitialUrlUsageRef.current = true;
          trackCalculatorUsage(matchedCalc.slug);
        }
        setResolvingCalcSlug(null);
        setSelectedCalcSlug(matchedCalc.slug);
        setView('calculator-detail');
        return;
      }
      setSelectedCalcSlug(slug);
      setResolvingCalcSlug(slug);
      setView('calculator-detail');
      return;
    } else if (hash.startsWith('post=')) {
      const slug = hash.replace('post=', '').toLowerCase();
      const matchedPost = findCachedPostMeta(slug);
      if (matchedPost) {
        normalizeBrowserUrl(`/guide/${matchedPost.slug}`);
        setSelectedPostSlug(matchedPost.slug);
        setView('blog-detail');
        return;
      }
      setView('not-found');
      return;
    } else if (hash === 'compare') {
      normalizeBrowserUrl('/compare');
      setView('compare');
      return;
    } else if (
      ['calculators', 'categories', 'blog', 'saved', 'privacy', 'terms', 'about', 'methodology', 'editorial-policy', 'contact', 'disclaimer'].includes(
        hash
      )
    ) {
      normalizeBrowserUrl(`/${hash}`);
      setView(hash as ViewMode);
      return;
    }

    // 3. Home or Unknown Route
    if (path === '' || path === '/') {
      setView('home');
      return;
    }

    // Any unrecognized path routes to 404
    setView('not-found');
  };

  useEffect(() => {
    parseCurrentUrl(true);

    const handlePop = () => parseCurrentUrl(false);
    window.addEventListener('popstate', handlePop);
    window.addEventListener('hashchange', handlePop);

    return () => {
      window.removeEventListener('popstate', handlePop);
      window.removeEventListener('hashchange', handlePop);
    };
  }, []);

  // Hydrate any locally-recorded usage calculators missing from featured cache
  useEffect(() => {
    if (view !== 'home') return;
    const missing = Object.keys(calcUsage).filter((slug) => !findCachedCalculator(slug));
    if (missing.length === 0) return;
    let cancelled = false;
    Promise.all(missing.map((slug) => loadCalculatorBySlugAsync(slug))).then((loaded) => {
      if (!cancelled && loaded.some(Boolean)) {
        setCatalogTick((t) => t + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [view, calcUsage]);

  // Async resolution for deep-linked or navigated non-featured calculators + guide links
  useEffect(() => {
    if (view !== 'calculator-detail' || !selectedCalcSlug) return;
    let cancelled = false;

    loadCalculatorBySlugAsync(selectedCalcSlug).then((matched) => {
      if (cancelled) return;
      if (!matched) {
        setResolvingCalcSlug(null);
        setView('not-found');
        return;
      }
      if (!hasRecordedInitialUrlUsageRef.current && window.location.pathname.toLowerCase().startsWith('/calculator/')) {
        hasRecordedInitialUrlUsageRef.current = true;
        trackCalculatorUsage(matched.slug);
      }
      try {
        const nextFull = `/calculator/${matched.slug}${window.location.search || ''}`;
        const curFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        if (curFull !== nextFull) {
          window.history.replaceState({}, '', nextFull);
        }
      } catch {
        // Ignore history restrictions
      }
      setSelectedCalcSlug(matched.slug);
      setResolvingCalcSlug(null);
      setCatalogTick((t) => t + 1);

      getRelatedPostsForCalculatorAsync(matched.slug, matched.category_slug).then((relPosts) => {
        if (!cancelled) setLoadedRelatedPosts(relPosts);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [view, selectedCalcSlug]);

  // Async hydration for full guide article markdown on /guide/:slug
  useEffect(() => {
    if (view !== 'blog-detail' || !selectedPostSlug) return;
    let cancelled = false;
    loadFullPostBySlugAsync(selectedPostSlug).then((loaded) => {
      if (!cancelled && loaded) {
        setCatalogTick((t) => t + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [view, selectedPostSlug]);

  // Async hydration for category & all-calculator directory views
  useEffect(() => {
    if (view !== 'calculators') return;
    let cancelled = false;

    if (filterCategorySlug !== 'all') {
      if (!getLoadedCategoryCalculators(filterCategorySlug)) {
        setIsLoadingDirectory(true);
        loadCategoryCalculatorsAsync(filterCategorySlug).then(() => {
          if (!cancelled) {
            setIsLoadingDirectory(false);
            setCatalogTick((t) => t + 1);
          }
        });
      } else {
        setIsLoadingDirectory(false);
      }
    } else if (!isAllCalculatorsLoaded()) {
      setIsLoadingDirectory(true);
      loadAllCalculatorsAsync().then(() => {
        if (!cancelled) {
          setIsLoadingDirectory(false);
          setCatalogTick((t) => t + 1);
        }
      });
    } else {
      setIsLoadingDirectory(false);
    }

    return () => {
      cancelled = true;
    };
  }, [view, filterCategorySlug]);

  // Async hydration for Saved bookmarks list
  useEffect(() => {
    if (view !== 'saved') return;
    const missing = savedCalcs.filter((slug) => !findCachedCalculator(slug));
    if (missing.length === 0) return;
    let cancelled = false;
    Promise.all(missing.map((slug) => loadCalculatorBySlugAsync(slug))).then((loaded) => {
      if (!cancelled && loaded.some(Boolean)) {
        setCatalogTick((t) => t + 1);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [view, savedCalcs]);

  // Safe navigation with HTML5 pushState
  const navigateTo = (newView: ViewMode, path: string) => {
    if (path === '/calculators') {
      setFilterCategorySlug('all');
      setDirectorySearchQuery('');
    }
    setView(newView);
    if (typeof window !== 'undefined') {
      try {
        window.history.pushState({}, '', path);
      } catch {
        window.location.hash = path.replace('/', '');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useGlobalShortcuts({
    onOpenSearch: () => {
      setIsShortcutsOpen(false);
      setIsSearchOpen(true);
      setShortcutAnnouncement('Global search opened');
    },
    onToggleSearch: () => {
      setIsShortcutsOpen(false);
      setIsSearchOpen((prev) => {
        const next = !prev;
        setShortcutAnnouncement(next ? 'Global search opened' : 'Global search closed');
        return next;
      });
    },
    onNavigateHome: () => {
      setIsSearchOpen(false);
      setIsShortcutsOpen(false);
      navigateTo('home', '/');
      setShortcutAnnouncement('Navigated to Home page');
    },
    onNavigateCalculators: () => {
      setIsSearchOpen(false);
      setIsShortcutsOpen(false);
      navigateTo('calculators', '/calculators');
      setShortcutAnnouncement('Navigated to Calculators directory');
    },
    onNavigateCategories: () => {
      setIsSearchOpen(false);
      setIsShortcutsOpen(false);
      navigateTo('categories', '/categories');
      setShortcutAnnouncement('Navigated to Categories');
    },
    onNavigateBlog: () => {
      setIsSearchOpen(false);
      setIsShortcutsOpen(false);
      navigateTo('blog', '/blog');
      setShortcutAnnouncement('Navigated to Knowledge Hub');
    },
    onNavigateSaved: () => {
      setIsSearchOpen(false);
      setIsShortcutsOpen(false);
      navigateTo('saved', '/saved');
      setShortcutAnnouncement('Navigated to Saved bookmarks');
    },
    onToggleTheme: () => {
      setIsDark((prev) => {
        const next = !prev;
        setShortcutAnnouncement(next ? 'Switched to dark theme' : 'Switched to light theme');
        return next;
      });
    },
    onToggleShortcutsHelp: () => {
      setIsSearchOpen(false);
      setIsShortcutsOpen((prev) => !prev);
    },
    onEscape: () => {
      setIsSearchOpen(false);
      setIsShortcutsOpen(false);
    },
  });

  // Navigation handlers
  const handleSelectCalculator = (slug: string, queryString?: string) => {
    trackCalculatorUsage(slug);
    setLoadedRelatedPosts(null);
    setSelectedCalcSlug(slug);
    if (!findCachedCalculator(slug)) {
      setResolvingCalcSlug(slug);
    } else {
      setResolvingCalcSlug(null);
    }
    const normalizedQuery = queryString
      ? queryString.startsWith('?')
        ? queryString
        : `?${queryString}`
      : '';
    navigateTo('calculator-detail', `/calculator/${slug}${normalizedQuery}`);
  };

  const handleSelectPost = (slug: string) => {
    setSelectedPostSlug(slug);
    navigateTo('blog-detail', `/guide/${slug}`);
  };

  const handleSelectCategory = (catSlug: string) => {
    setFilterCategorySlug(catSlug);
    navigateTo('calculators', `/category/${catSlug}`);
  };

  const handleOpenCompare = (sourceSlug?: string, explicitRightSlug?: string) => {
    const pair = getDefaultComparePair(sourceSlug);
    const nextLeft = pair.leftSlug;
    const nextRight = explicitRightSlug || pair.rightSlug;
    setCompareLeftSlug(nextLeft);
    setCompareRightSlug(nextRight);
    navigateTo(
      'compare',
      `/compare?left=${encodeURIComponent(nextLeft)}&right=${encodeURIComponent(nextRight)}`
    );
    if (sourceSlug && !explicitRightSlug) {
      getDefaultComparePairAsync(sourceSlug).then((asyncPair) => {
        setCompareLeftSlug(asyncPair.leftSlug);
        setCompareRightSlug(asyncPair.rightSlug);
      });
    }
  };

  const syncCompareUrl = (left: string, right: string) => {
    if (typeof window === 'undefined' || view !== 'compare') return;
    const nextUrl = `/compare?left=${encodeURIComponent(left)}&right=${encodeURIComponent(right)}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (currentUrl !== nextUrl) {
      try {
        window.history.replaceState({}, '', nextUrl);
      } catch {
        // Ignore restricted history updates
      }
    }
  };

  void catalogTick;
  const cachedCatalogSnapshot = getLoadedCalculatorsSnapshot();
  const currentCalculator =
    findCachedCalculator(selectedCalcSlug) ||
    (view === 'calculator-detail' ? undefined : featuredCalculators[0]);
  const currentPost = findCachedPostMeta(selectedPostSlug);
  const activeCategory = filterCategorySlug !== 'all'
    ? calcCategories.find((c) => c.slug === filterCategorySlug)
    : undefined;
  const directoryCalculators =
    filterCategorySlug !== 'all'
      ? getLoadedCategoryCalculators(filterCategorySlug) ||
        cachedCatalogSnapshot.filter((c) => c.category_slug === filterCategorySlug)
      : cachedCatalogSnapshot;

  // Render specific interactive calculator body
  const renderCalculatorBody = () => {
    if (!currentCalculator) return null;
    return <CalculatorEngineRenderer key={currentCalculator.slug} calculator={currentCalculator} />;
  };

  return (
    <RoundingPrecisionProvider>
      <ToastProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Dynamic SEO Head with OpenGraph and Schema.org Structured Data */}
      {view === 'calculator-detail' && currentCalculator ? (
        <SEOHead
          calculator={currentCalculator}
          type="calculator"
          canonicalPath={`/calculator/${currentCalculator.slug}`}
          isNoindex={!isIndexableCalculator(currentCalculator.slug, currentCalculator.category_slug)}
        />
      ) : view === 'blog-detail' && currentPost ? (
        <SEOHead post={currentPost} type="article" canonicalPath={`/guide/${currentPost.slug}`} />
      ) : view === 'calculators' && activeCategory ? (
        <SEOHead
          category={activeCategory}
          description={`Browse ${activeCategory.calculator_count} ${activeCategory.name} calculators available on Numeriq. Double-precision formulas and worked examples for ${activeCategory.description}`}
          canonicalPath={`/category/${activeCategory.slug}`}
          isNoindex={!isIndexableCategory(activeCategory.slug)}
        />
      ) : view === 'calculators' ? (
        <SEOHead
          title={`All ${TOTAL_CALCULATORS} Online Calculators Directory – Numeriq`}
          description={`Browse our curated directory of ${TOTAL_CALCULATORS} free online calculators for mortgage, loans, tax, math, statistics, unit conversions, and health.`}
          canonicalPath="/calculators"
        />
      ) : view === 'blog' ? (
        <SEOHead
          title={`Knowledge Hub – ${TOTAL_POSTS} Calculation Guides & Formulas | Numeriq`}
          description={`Understand the mathematics, scientific formulas, and financial strategies behind Numeriq calculators with ${TOTAL_POSTS} step-by-step guides.`}
          canonicalPath="/blog"
        />
      ) : view === 'categories' ? (
        <SEOHead
          title={`All ${TOTAL_CATEGORIES} Calculator Categories – Numeriq`}
          description={`Explore ${TOTAL_CATEGORIES} focused domains covering finance, business tax, algebra, statistics, geometry, health, science, and unit conversions.`}
          canonicalPath="/categories"
        />
      ) : view === 'privacy' ? (
        <SEOHead
          title="Privacy Policy – Numeriq"
          description="Numeriq privacy policy: client-side calculation privacy, local browser preferences, analytics/advertising disclosures, and user data rights."
          canonicalPath="/privacy"
        />
      ) : view === 'terms' ? (
        <SEOHead
          title="Terms of Service & Usage Agreement – Numeriq"
          description="Terms of service and mathematical calculation guidelines for Numeriq tools, intellectual property, and user warranties."
          canonicalPath="/terms"
        />
      ) : view === 'about' ? (
        <SEOHead
          title="About & Editorial Standards – Numeriq"
          description="Learn about Numeriq editorial principles, double-precision formulas, and reference standards."
          canonicalPath="/about"
        />
      ) : view === 'methodology' ? (
        <SEOHead
          title="Calculation Methodology & Reference Standards – Numeriq"
          description="How Numeriq structures published equations, 64-bit IEEE 754 floating-point arithmetic, boundary handling, and primary reference sources."
          canonicalPath="/methodology"
        />
      ) : view === 'editorial-policy' ? (
        <SEOHead
          title="Editorial Policy – Numeriq"
          description="How Numeriq writes, checks, and updates calculators and guides, our citation standards, advertising independence, and non-advice boundaries."
          canonicalPath="/editorial-policy"
        />
      ) : view === 'contact' ? (
        <SEOHead
          title="Contact Numeriq Support & Formula Editorial Team"
          description="Get in touch with Numeriq regarding calculator inquiries, formula corrections, and feedback."
          canonicalPath="/contact"
        />
      ) : view === 'disclaimer' ? (
        <SEOHead
          title="Mathematical, Financial & Medical Disclaimers – Numeriq"
          description="Statutory disclaimers for financial estimates, medical formulas (BMI, TDEE, pregnancy), and engineering calculators on Numeriq."
          canonicalPath="/disclaimer"
        />
      ) : view === 'compare' ? (
        <SEOHead
          title="Side-by-Side Calculator Comparison – Numeriq"
          description="Compare any two Numeriq calculators in a live split-pane workspace, including Loan vs. Savings and Mortgage vs. Compound Growth."
          canonicalPath="/compare"
          isNoindex
        />
      ) : view === 'saved' ? (
        <SEOHead
          title="Saved Calculators & Bookmarked Guides – Numeriq"
          description="Access your bookmarked formulas, saved calculation tools, and favorite editorial guides in one private workspace."
          canonicalPath="/saved"
          isNoindex
        />
      ) : view === 'not-found' ? (
        <SEOHead
          title="Page Not Found (404) – Numeriq"
          description="The requested calculator, computational tool, or educational guide could not be located on Numeriq."
          canonicalPath="/404"
          isNoindex
        />
      ) : (
        <SEOHead type="website" canonicalPath="/" />
      )}

      {/* Top Bar Header */}
      <Navbar
        currentView={view}
        onNavigate={(newView) => {
          if (newView === 'compare') {
            handleOpenCompare();
            return;
          }
          navigateTo(newView, newView === 'home' ? '/' : `/${newView}`);
        }}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        savedCount={savedCalcs.length + savedPosts.length}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        <React.Suspense fallback={<div className="min-h-[40vh] flex items-center justify-center text-sm text-slate-500">Loading Numeriq workspace...</div>}>
        {/* VIEW 1: HOME */}
        {view === 'home' && (
          <div className="space-y-16 sm:space-y-20 pb-16">
            <HeroSection
              onOpenSearch={() => setIsSearchOpen(true)}
              onSelectCalculator={handleSelectCalculator}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">
              {/* Featured & Trending Calculators (localStorage usage tracking + curated featured) */}
              <FeaturedTrendingSection
                calculators={cachedCatalogSnapshot}
                usageStats={calcUsage}
                onSelectCalculator={handleSelectCalculator}
                onClearUsage={handleClearCalcUsage}
              />

              {/* Recharts Top 5 Most Used Calculators Visualization */}
              <TopUsedCalculatorsChart
                calculators={cachedCatalogSnapshot}
                usageStats={calcUsage}
                onSelectCalculator={handleSelectCalculator}
              />

              {/* Popular Calculators Showcase */}
              <PopularCalculatorsGrid
                calculators={featuredCalculators}
                onSelectCalculator={handleSelectCalculator}
                onViewAll={() => navigateTo('calculators', '/calculators')}
              />

              {/* Categories Grid */}
              <CategoriesGrid
                categories={calcCategories}
                onSelectCategory={handleSelectCategory}
              />

              {/* Knowledge Hub Spotlight on Home */}
              <section className="space-y-6 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Formula Guides &amp; Deep Dives</span>
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                      From the Knowledge Hub
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Understand the principles and math behind every calculation
                    </p>
                  </div>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('blog', '/blog');
                    }}
                    className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>{`Browse All ${TOTAL_POSTS} Guides`}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {postsMeta.slice(0, 3).map((post) => (
                    <a
                      key={post.id}
                      href={`/guide/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPost(post.slug);
                      }}
                      className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer shadow-xs flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span>{post.categories}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.read_time} min read</span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <span>Read full guide</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* VIEW 2: CATEGORY PAGE TEMPLATE (Gate 2) OR ALL-CALCULATORS DIRECTORY */}
        {view === 'calculators' && activeCategory ? (
          <CategoryPageTemplate
            category={activeCategory}
            categories={calcCategories}
            calculators={directoryCalculators}
            isLoading={isLoadingDirectory}
            onSelectCalculator={handleSelectCalculator}
            onSelectCategory={(slug) => {
              setFilterCategorySlug(slug);
              if (slug === 'all') {
                navigateTo('calculators', '/calculators');
              } else {
                navigateTo('calculators', `/category/${slug}`);
              }
            }}
            onNavigateHome={() => navigateTo('home', '/')}
            onNavigateCategories={() => navigateTo('categories', '/categories')}
            onOpenCompare={() => handleOpenCompare()}
          />
        ) : view === 'calculators' ? (
          <CalculatorsDirectory
            calculators={directoryCalculators}
            categories={calcCategories}
            onSelectCalculator={handleSelectCalculator}
            selectedCategorySlug={filterCategorySlug}
            initialSearchQuery={directorySearchQuery}
            isLoading={isLoadingDirectory}
            onSelectCategory={(slug) => {
              setFilterCategorySlug(slug);
              if (slug === 'all') {
                navigateTo('calculators', '/calculators');
              } else {
                navigateTo('calculators', `/category/${slug}`);
              }
            }}
            onOpenCompare={() => handleOpenCompare()}
          />
        ) : null}

        {/* VIEW 2B: SIDE-BY-SIDE COMPARISON */}
        {view === 'compare' && (
          <SideBySideCompareView
            initialLeftSlug={compareLeftSlug}
            initialRightSlug={compareRightSlug}
            onBack={() => navigateTo('calculators', '/calculators')}
            onOpenCalculator={handleSelectCalculator}
            onSyncUrl={syncCompareUrl}
          />
        )}

        {/* VIEW 3: ALL CATEGORIES */}
        {view === 'categories' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                Browse All {calcCategories.length} Computational Categories
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-400">
                Explore specialized tools across science, engineering, business, statistics, health, and mathematics.
              </p>
            </div>

            <CategoriesGrid
              categories={calcCategories}
              onSelectCategory={handleSelectCategory}
              title="All Mathematical & Scientific Domains"
              subtitle="Select any category to view its complete collection of specialized calculators"
            />
          </div>
        )}

        {/* VIEW 4: CALCULATOR DETAIL */}
        {view === 'calculator-detail' && currentCalculator ? (
          <CalculatorWrapper
            calculator={currentCalculator}
            relatedPosts={
              loadedRelatedPosts ??
              getRelatedPostsForCalculatorSync(currentCalculator.slug, currentCalculator.category_slug)
            }
            recentCalculatorSlugs={recentCalcSlugs}
            onBack={() => navigateTo('calculators', '/calculators')}
            onNavigateHome={() => navigateTo('home', '/')}
            onSelectPost={handleSelectPost}
            onSelectCalculator={handleSelectCalculator}
            onSelectCategory={handleSelectCategory}
            isSaved={savedCalcs.includes(currentCalculator.slug)}
            onToggleSave={() => toggleSaveCalc(currentCalculator.slug)}
            onCompare={() => handleOpenCompare(currentCalculator.slug)}
          >
            {renderCalculatorBody()}
          </CalculatorWrapper>
        ) : view === 'calculator-detail' && resolvingCalcSlug ? (
          <div className="min-h-[45vh] flex items-center justify-center text-sm text-slate-500">
            Loading calculator workspace...
          </div>
        ) : null}

        {/* VIEW 5: KNOWLEDGE HUB (BLOG LIST) */}
        {view === 'blog' && (
          <BlogList
            posts={postsMeta}
            categories={blogCategories}
            onSelectPost={handleSelectPost}
          />
        )}

        {/* VIEW 6: BLOG DETAIL (POST READER) */}
        {view === 'blog-detail' && currentPost && (
          currentPost.content ? (
            <BlogPostView
              post={currentPost}
              onBack={() => navigateTo('blog', '/blog')}
              onSelectCalculator={handleSelectCalculator}
              onSelectPost={handleSelectPost}
              onNavigatePath={(path) => {
                if (path === '/about') navigateTo('about', '/about');
                else if (path === '/disclaimer') navigateTo('disclaimer', '/disclaimer');
                else if (path === '/privacy') navigateTo('privacy', '/privacy');
              }}
              relatedPosts={(() => {
                const curCalc = getRelatedCalculatorForPost(currentPost.slug)?.slug;
                const curTags = new Set(
                  String(currentPost.tags || '')
                    .toLowerCase()
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                );
                return postsMeta
                  .filter((p) => p.id !== currentPost.id)
                  .map((p) => {
                    let score = 0;
                    if (curCalc && getRelatedCalculatorForPost(p.slug)?.slug === curCalc) score += 10;
                    if (p.categories === currentPost.categories) score += 4;
                    const pTags = String(p.tags || '')
                      .toLowerCase()
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean);
                    for (const t of pTags) if (curTags.has(t)) score += 2;
                    return { p, score };
                  })
                  .filter((x) => x.score > 0)
                  .sort((a, b) => b.score - a.score)
                  .map((x) => x.p);
              })()}
              isSaved={savedPosts.includes(currentPost.slug)}
              onToggleSave={() => toggleSavePost(currentPost.slug)}
            />
          ) : (
            <div className="min-h-[45vh] flex items-center justify-center text-sm text-slate-500">
              Loading guide article...
            </div>
          )
        )}

        {/* VIEW 7: SAVED BOOKMARKS */}
        {view === 'saved' && (
          <SavedView
            savedCalculatorSlugs={savedCalcs}
            savedPostSlugs={savedPosts}
            allCalculators={cachedCatalogSnapshot}
            allPosts={postsMeta}
            onSelectCalculator={handleSelectCalculator}
            onSelectPost={handleSelectPost}
            onRemoveCalculator={(slug) => toggleSaveCalc(slug)}
            onRemovePost={(slug) => toggleSavePost(slug)}
            onClearAll={() => {
              setSavedCalcs([]);
              setSavedPosts([]);
              localStorage.removeItem('calc_saved_calcs');
              localStorage.removeItem('calc_saved_posts');
            }}
          />
        )}

        {/* VIEW 8: PRIVACY POLICY */}
        {view === 'privacy' && (
          <PrivacyPolicy
            onBack={() => navigateTo('home', '/')}
            onNavigateContact={() => navigateTo('contact', '/contact')}
          />
        )}

        {/* VIEW 9: TERMS OF SERVICE */}
        {view === 'terms' && (
          <TermsOfService onBack={() => navigateTo('home', '/')} />
        )}

        {/* VIEW 10: ABOUT & EDITORIAL STANDARDS */}
        {view === 'about' && (
          <AboutEditorial
            onBack={() => navigateTo('home', '/')}
            onNavigate={(v) => navigateTo(v as ViewMode, v === 'home' ? '/' : `/${v}`)}
          />
        )}

        {/* VIEW 10B: METHODOLOGY */}
        {view === 'methodology' && (
          <Methodology
            onBack={() => navigateTo('home', '/')}
            onNavigate={(v) => navigateTo(v as ViewMode, v === 'home' ? '/' : `/${v}`)}
          />
        )}

        {/* VIEW 10C: EDITORIAL POLICY */}
        {view === 'editorial-policy' && (
          <EditorialPolicy
            onBack={() => navigateTo('home', '/')}
            onNavigate={(v) => navigateTo(v as ViewMode, v === 'home' ? '/' : `/${v}`)}
          />
        )}

        {/* VIEW 11: CONTACT US */}
        {view === 'contact' && (
          <ContactUs onBack={() => navigateTo('home', '/')} />
        )}

        {/* VIEW 12: STATUTORY DISCLAIMER */}
        {view === 'disclaimer' && (
          <Disclaimer onBack={() => navigateTo('home', '/')} />
        )}

        {/* VIEW 13: 404 NOT FOUND */}
        {view === 'not-found' && (
          <NotFound
            onNavigateHome={() => navigateTo('home', '/')}
            onNavigateCalculators={() => navigateTo('calculators', '/calculators')}
            onNavigateCategories={() => navigateTo('categories', '/categories')}
            onOpenSearch={() => setIsSearchOpen(true)}
          />
        )}
        </React.Suspense>
      </main>

      {/* Accessible screen-reader shortcut feedback */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {shortcutAnnouncement}
      </div>

      {/* Global Quick Search Modal */}
      {isSearchOpen && (
        <React.Suspense fallback={null}>
          <QuickSearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
            calculators={cachedCatalogSnapshot}
            posts={postsMeta}
            onSelectCalculator={handleSelectCalculator}
            onSelectPost={handleSelectPost}
            onOpenShortcuts={() => setIsShortcutsOpen(true)}
          />
        </React.Suspense>
      )}

      {/* Keyboard Shortcuts Reference Modal */}
      {isShortcutsOpen && (
        <React.Suspense fallback={null}>
          <KeyboardShortcutsModal
            isOpen={isShortcutsOpen}
            onClose={() => setIsShortcutsOpen(false)}
          />
        </React.Suspense>
      )}

      {/* Offline Mode Status */}
      <OfflineIndicator />

      {/* Footer */}
      <Footer
        onSelectCalculator={handleSelectCalculator}
        onSelectCategory={handleSelectCategory}
        onNavigate={(newView) => navigateTo(newView, newView === 'home' ? '/' : `/${newView}`)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
      />
      </div>
      </ToastProvider>
    </RoundingPrecisionProvider>
  );
}
