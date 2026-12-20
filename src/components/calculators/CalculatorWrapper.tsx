import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Share2,
  BookOpen,
  Calculator,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Check,
  Info,
  Link2,
  Sparkles,
  Award,
  Layers,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  FileText,
  ExternalLink,
  Globe,
  Clock,
  Columns2,
  History,
  Trash2,
  Copy,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { CalculatorItem, BlogPost } from '../../types';
import type { FAQItem } from '../../data/calculatorFaqs';
import type { EditorialSection } from '../../data/calculatorEditorial';
import { buildFallbackEditorial, buildFallbackFaqs } from '../../data/editorialFallback';
import {
  getCachedCalculatorEditorial,
  getCachedCalculatorFaqs,
  loadCalculatorEditorialAsync,
  loadCalculatorFaqsAsync,
  prefetchCategoryShard,
} from '../../engine';
import {
  TOTAL_CALCULATORS,
  calcCategories,
  findCachedCalculator,
  getCalculatorsInCategorySync,
  getCompanionCalculatorsSync,
  getTopPopularCalculatorsSync,
  loadCalculatorBySlugAsync,
  loadCategoryCalculatorsAsync,
} from '../../data/lightCatalog';
import { AdSlot } from '../ads/AdSlot';
import { CalculatorFeedbackWidget } from './CalculatorFeedbackWidget';
import { RoundingPrecisionBar } from './RoundingPrecisionBar';
import { useToast } from '../../context/ToastContext';
import { copyTextToClipboard } from '../../utils/clipboard';
import {
  CALC_HISTORY_STORAGE_KEY,
  CalculationHistoryEntry,
  HistoryInputItem,
  appendCalculationHistory,
  clearCalculationHistory,
  loadCalculationHistory,
  removeCalculationHistoryEntry,
} from '../../utils/calculationHistory';
import { CalculatorNotePanel } from './CalculatorNotePanel';
import { CalculatorShareProvider, useCalculatorShare } from '../../context/CalculatorShareContext';

interface Props {
  calculator: CalculatorItem;
  relatedPosts?: BlogPost[];
  recentCalculatorSlugs?: string[];
  onBack?: () => void;
  onNavigateHome?: () => void;
  onSelectPost?: (slug: string) => void;
  onSelectCalculator?: (slug: string, queryString?: string) => void;
  onSelectCategory?: (slug: string) => void;
  children: React.ReactNode;
  isSaved?: boolean;
  onToggleSave?: () => void;
  onCompare?: () => void;
}

export const CalculatorWrapper: React.FC<Props> = (props) => {
  return (
    <CalculatorShareProvider key={props.calculator.slug} calculatorSlug={props.calculator.slug}>
      <CalculatorWrapperInner {...props} />
    </CalculatorShareProvider>
  );
};

const CalculatorWrapperInner: React.FC<Props> = ({
  calculator,
  relatedPosts = [],
  recentCalculatorSlugs,
  onBack,
  onNavigateHome,
  onSelectPost,
  onSelectCalculator,
  onSelectCategory,
  children,
  isSaved,
  onToggleSave,
  onCompare,
}) => {
  const { showToast, dismissToastByKey } = useToast();
  const { buildShareUrl, shareUrl: liveShareUrl, applyShareQuery } = useCalculatorShare();
  const showToastRef = useRef(showToast);
  showToastRef.current = showToast;
  const buildShareUrlRef = useRef(buildShareUrl);
  buildShareUrlRef.current = buildShareUrl;

  const [shareStatus, setShareStatus] = useState<'idle' | 'copied'>('idle');
  const [sidebarShareStatus, setSidebarShareStatus] = useState<'idle' | 'shared' | 'copied'>('idle');
  const [copyLinkStatus, setCopyLinkStatus] = useState<'idle' | 'copied'>('idle');
  const shareTimerRef = useRef<number | null>(null);
  const sidebarShareTimerRef = useRef<number | null>(null);
  const copyLinkTimerRef = useRef<number | null>(null);
  const toolContainerRef = useRef<HTMLDivElement | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [recentCalculations, setRecentCalculations] = useState<CalculationHistoryEntry[]>(() =>
    loadCalculationHistory()
  );
  const [historyFilter, setHistoryFilter] = useState<'all' | 'current'>('all');
  const [copiedRecentCalcId, setCopiedRecentCalcId] = useState<string | null>(null);
  const recentCalcTimerRef = useRef<number | null>(null);
  const copiedRecentTimerRef = useRef<number | null>(null);
  const lastNotifiedResultKeyRef = useRef<string | null>(null);
  const recentSlugs = [
    calculator.slug,
    ...(recentCalculatorSlugs?.length ? recentCalculatorSlugs : []).filter(
      (s) => s !== calculator.slug
    ),
  ].slice(0, 5);

  const [trackedRecentSlugs, setTrackedRecentSlugs] = useState<string[]>(recentSlugs);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
      if (sidebarShareTimerRef.current !== null) {
        window.clearTimeout(sidebarShareTimerRef.current);
      }
      if (copyLinkTimerRef.current !== null) {
        window.clearTimeout(copyLinkTimerRef.current);
      }
      if (recentCalcTimerRef.current !== null) {
        window.clearTimeout(recentCalcTimerRef.current);
      }
      if (copiedRecentTimerRef.current !== null) {
        window.clearTimeout(copiedRecentTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (shareTimerRef.current !== null) {
      window.clearTimeout(shareTimerRef.current);
      shareTimerRef.current = null;
    }
    if (sidebarShareTimerRef.current !== null) {
      window.clearTimeout(sidebarShareTimerRef.current);
      sidebarShareTimerRef.current = null;
    }
    if (copyLinkTimerRef.current !== null) {
      window.clearTimeout(copyLinkTimerRef.current);
      copyLinkTimerRef.current = null;
    }
    setShareStatus('idle');
    setSidebarShareStatus('idle');
    setCopyLinkStatus('idle');
    lastNotifiedResultKeyRef.current = null;
    dismissToastByKey('calculator-result');
    dismissToastByKey('calculator-share');
    dismissToastByKey('calculator-share-link');
  }, [calculator.slug, dismissToastByKey]);

  useEffect(() => {
    if (recentCalculatorSlugs && recentCalculatorSlugs.length > 0) {
      setTrackedRecentSlugs(
        [calculator.slug, ...recentCalculatorSlugs.filter((s) => s !== calculator.slug)].slice(0, 5)
      );
      return;
    }
    setTrackedRecentSlugs((prev) =>
      [calculator.slug, ...prev.filter((s) => s !== calculator.slug)].slice(0, 5)
    );
  }, [calculator.slug, recentCalculatorSlugs]);

  const [catalogRevision, setCatalogRevision] = useState(0);

  const recentTools = trackedRecentSlugs
    .map((slug) => findCachedCalculator(slug))
    .filter((item): item is CalculatorItem => Boolean(item));

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    return getCachedCalculatorFaqs(calculator.slug) || buildFallbackFaqs(calculator.name, calculator.formula);
  });

  const [editorial, setEditorial] = useState<EditorialSection>(() => {
    return (
      getCachedCalculatorEditorial(calculator.slug) ||
      buildFallbackEditorial(calculator.name, calculator.category_slug, calculator.formula)
    );
  });

  useEffect(() => {
    let cancelled = false;
    prefetchCategoryShard(calculator.category_slug);

    loadCategoryCalculatorsAsync(calculator.category_slug)
      .then(() => {
        if (!cancelled) setCatalogRevision((v) => v + 1);
      })
      .catch(() => {
        // The current calculator remains usable if its related catalog shard is unavailable.
      });

    for (const rSlug of trackedRecentSlugs) {
      if (!findCachedCalculator(rSlug)) {
        loadCalculatorBySlugAsync(rSlug)
          .then((loaded) => {
            if (!cancelled && loaded) setCatalogRevision((v) => v + 1);
          })
          .catch(() => {
            // A failed recent-item lookup must not interrupt the current calculator.
          });
      }
    }

    const cachedEd = getCachedCalculatorEditorial(calculator.slug);
    if (cachedEd) {
      setEditorial(cachedEd);
      const rel = cachedEd.relatedCalculatorSlugs || [];
      Promise.all(
        rel.filter((s) => !findCachedCalculator(s)).map((s) => loadCalculatorBySlugAsync(s))
      )
        .then((results) => {
          if (!cancelled && results.some(Boolean)) setCatalogRevision((v) => v + 1);
        })
        .catch(() => {
          // Related links are optional; retain the current calculator if a lookup fails.
        });
    } else {
      setEditorial(
        buildFallbackEditorial(calculator.name, calculator.category_slug, calculator.formula)
      );
      loadCalculatorEditorialAsync(
        calculator.slug,
        calculator.name,
        calculator.category_slug,
        calculator.formula
      )
        .then((loaded) => {
          if (!cancelled) {
            setEditorial(loaded);
            const rel = loaded.relatedCalculatorSlugs || [];
            Promise.all(
              rel.filter((s) => !findCachedCalculator(s)).map((s) => loadCalculatorBySlugAsync(s))
            )
              .then((results) => {
                if (!cancelled && results.some(Boolean)) setCatalogRevision((v) => v + 1);
              })
              .catch(() => {
                // Editorial content remains available even if optional related links fail.
              });
          }
        })
        .catch(() => {
          // Keep the already-rendered fallback editorial when a content shard fails.
        });
    }

    const cachedFaqs = getCachedCalculatorFaqs(calculator.slug);
    if (cachedFaqs) {
      setFaqs(cachedFaqs);
    } else {
      setFaqs(buildFallbackFaqs(calculator.name, calculator.formula));
      loadCalculatorFaqsAsync(
        calculator.slug,
        calculator.name,
        calculator.category_slug,
        calculator.formula
      )
        .then((loadedFaqs) => {
          if (!cancelled) setFaqs(loadedFaqs);
        })
        .catch(() => {
          // Keep the synchronous FAQ fallback when an optional FAQ shard fails.
        });
    }

    return () => {
      cancelled = true;
    };
  }, [calculator.slug, calculator.name, calculator.category_slug, calculator.formula]);

  void catalogRevision;

  const sameCategoryTools = getCalculatorsInCategorySync(
    calculator.category_slug
  )
    .filter((c) => c.slug !== calculator.slug)
    .slice(0, 12);

  const companionTools = getCompanionCalculatorsSync(
    calculator.slug,
    calculator.category_slug,
    6
  );

  const popularTools = getTopPopularCalculatorsSync(8);

  const currentCategory = calcCategories.find((c) => c.slug === calculator.category_slug);

  const currentOrigin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';
  const dedicatedPath = `/calculator/${calculator.slug}`;
  const dedicatedUrl = currentOrigin ? `${currentOrigin}${dedicatedPath}` : dedicatedPath;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorage = (e: StorageEvent) => {
      if (e.key === CALC_HISTORY_STORAGE_KEY) {
        setRecentCalculations(loadCalculationHistory());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const extractCurrentResultDetails = (): {
    label: string | null;
    summary: string;
    value: string;
  } | null => {
    const container = toolContainerRef.current;
    if (!container) return null;

    const alerts = container.querySelectorAll('[role="alert"]');
    for (const alertEl of alerts) {
      if (
        !alertEl.closest(
          '[data-rounding-bar], [data-calculator-note], [data-calculator-note-panel], [data-recent-calculations-panel], [data-notification-toast]'
        )
      ) {
        return null;
      }
    }

    const candidates = container.querySelectorAll(
      '[data-calculator-result], .text-4xl.font-mono, .text-3xl.font-mono, .text-4xl.font-extrabold, .text-3xl.font-extrabold, .text-3xl.font-black, .text-4xl.font-black, .text-3xl.font-bold, .text-2xl.font-extrabold.font-mono'
    );

    for (const el of candidates) {
      if (
        el.closest(
          'input, textarea, select, button, [data-rounding-bar], [data-calculator-note], [data-calculator-note-panel], [data-recent-calculations-panel]'
        )
      ) {
        continue;
      }
      const valueText = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!valueText || valueText === 'Error' || valueText === 'Invalid Input' || valueText.length > 80) {
        continue;
      }

      const parent = el.parentElement;
      const labelEl = parent?.querySelector('span, p, label');
      const labelText =
        labelEl && labelEl !== el
          ? (labelEl.textContent || '').replace(/\s+/g, ' ').trim()
          : '';

      if (labelText && !labelText.includes(valueText) && labelText.length <= 50) {
        return {
          label: labelText,
          summary: `${labelText}: ${valueText}`,
          value: valueText,
        };
      }
      return {
        label: null,
        summary: valueText,
        value: valueText,
      };
    }

    return null;
  };

  const extractCurrentInputsData = (): {
    items: HistoryInputItem[];
    summary: string | null;
  } => {
    const container = toolContainerRef.current;
    if (!container) return { items: [], summary: null };

    const controls = container.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >('input, select, textarea');

    const items: HistoryInputItem[] = [];
    const summaryParts: string[] = [];

    for (const control of controls) {
      if (
        control.closest(
          '[data-rounding-bar], [data-calculator-note], [data-calculator-note-panel], [data-recent-calculations-panel]'
        )
      ) {
        continue;
      }
      if (control instanceof HTMLInputElement && control.type === 'hidden') continue;
      if (control instanceof HTMLInputElement && control.type === 'radio' && !control.checked) continue;

      let valueStr = '';
      if (control instanceof HTMLSelectElement) {
        valueStr = (control.options[control.selectedIndex]?.text || control.value || '').trim();
      } else if (control instanceof HTMLInputElement && control.type === 'checkbox') {
        valueStr = control.checked ? 'Yes' : 'No';
      } else {
        valueStr = control.value.trim();
      }

      if (!valueStr) continue;

      let labelText = '';
      if (control.id && typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
        const linkedLabel = container.querySelector(`label[for="${CSS.escape(control.id)}"]`);
        if (linkedLabel) {
          labelText = (linkedLabel.textContent || '').replace(/\s+/g, ' ').trim();
        }
      }
      if (!labelText) {
        const ariaLabel = control.getAttribute('aria-label');
        if (ariaLabel) {
          labelText = ariaLabel.trim();
        }
      }
      if (!labelText) {
        const parentLabel = control.closest('div')?.parentElement?.querySelector('label');
        if (parentLabel) {
          labelText = (parentLabel.textContent || '').replace(/\s+/g, ' ').trim();
        }
      }

      const cleanLabel = labelText.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
      const shortValue = valueStr.length > 24 ? `${valueStr.slice(0, 24)}…` : valueStr;
      const itemLabel = cleanLabel || `Input ${items.length + 1}`;

      if (items.length < 10) {
        items.push({ label: itemLabel, value: shortValue });
      }
      if (summaryParts.length < 3) {
        summaryParts.push(
          cleanLabel && cleanLabel.length <= 24 ? `${cleanLabel}: ${shortValue}` : shortValue
        );
      }
    }

    if (summaryParts.length === 0) return { items, summary: null };
    const joined = summaryParts.join(' · ');
    return {
      items,
      summary: joined.length > 95 ? `${joined.slice(0, 92)}...` : joined,
    };
  };

  const extractCurrentInputsSummary = (): string | null => extractCurrentInputsData().summary;

  const extractCurrentQueryString = (): string | undefined => {
    const shareHref = buildShareUrlRef.current?.() || '';
    const qIdx = shareHref.indexOf('?');
    if (qIdx !== -1) {
      return shareHref.slice(qIdx);
    }
    if (typeof window !== 'undefined' && window.location?.search) {
      return window.location.search;
    }
    return undefined;
  };

  const recordCalculationSnapshot = (allowDuplicate = false, notifyToast = false) => {
    const resultDetails = extractCurrentResultDetails();
    if (!resultDetails) return;

    const resultSummary = resultDetails.summary;
    const { items: inputs, summary: inputsSummary } = extractCurrentInputsData();
    const queryString = extractCurrentQueryString();
    const resultKey = `${calculator.slug}::${resultSummary}::${inputsSummary ?? ''}`;

    const nextEntry: CalculationHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      calculatorSlug: calculator.slug,
      calculatorName: calculator.name,
      inputs,
      inputsSummary,
      resultLabel: resultDetails.label,
      resultValue: resultDetails.value,
      resultSummary,
      queryString,
      performedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      timestamp: Date.now(),
    };

    setRecentCalculations((prev) => {
      const { entries } = appendCalculationHistory(prev, nextEntry, allowDuplicate);
      return entries;
    });

    if (notifyToast && (allowDuplicate || lastNotifiedResultKeyRef.current !== resultKey)) {
      lastNotifiedResultKeyRef.current = resultKey;
      showToastRef.current({
        dedupeKey: 'calculator-result',
        variant: 'success',
        title: `${calculator.name} Calculated`,
        description: resultSummary,
        copyValue: resultDetails.value,
        durationMs: 5000,
      });
    }
  };

  useEffect(() => {
    const container = toolContainerRef.current;
    if (!container) return;

    const isIgnoredSubtree = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return true;
      return Boolean(
        target.closest(
          '[data-rounding-bar], [data-calculator-note], [data-calculator-note-panel], [data-recent-calculations-panel], [data-input-tooltip]'
        )
      );
    };

    const scheduleCapture = (delayMs: number) => {
      if (recentCalcTimerRef.current !== null) {
        window.clearTimeout(recentCalcTimerRef.current);
      }
      recentCalcTimerRef.current = window.setTimeout(() => {
        recentCalcTimerRef.current = null;
        recordCalculationSnapshot(false, true);
      }, delayMs);
    };

    const handleToolInput = (e: Event) => {
      if (isIgnoredSubtree(e.target)) return;
      scheduleCapture(600);
    };

    const handleToolChange = (e: Event) => {
      if (isIgnoredSubtree(e.target)) return;
      scheduleCapture(180);
    };

    const handleToolClick = (e: MouseEvent) => {
      if (isIgnoredSubtree(e.target)) return;
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest('button, [role="button"]');
      if (!btn) return;
      const label = `${btn.getAttribute('aria-label') || ''} ${btn.textContent || ''}`.trim();
      if (/^(copy|copied|reset|clear|advanced|chart|table)/i.test(label)) {
        return;
      }
      scheduleCapture(180);
    };

    const handleWindowKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== '=') return;
      const active = document.activeElement;
      if (
        active &&
        active.closest(
          '[data-rounding-bar], [data-calculator-note-panel], [data-recent-calculations-panel], [role="dialog"]'
        )
      ) {
        return;
      }
      scheduleCapture(180);
    };

    container.addEventListener('input', handleToolInput);
    container.addEventListener('change', handleToolChange);
    container.addEventListener('click', handleToolClick);
    window.addEventListener('keydown', handleWindowKeyDown);

    return () => {
      container.removeEventListener('input', handleToolInput);
      container.removeEventListener('change', handleToolChange);
      container.removeEventListener('click', handleToolClick);
      window.removeEventListener('keydown', handleWindowKeyDown);
      if (recentCalcTimerRef.current !== null) {
        window.clearTimeout(recentCalcTimerRef.current);
        recentCalcTimerRef.current = null;
      }
    };
  }, [calculator.slug, calculator.name]);

  const handleCopyRecentCalculation = async (entry: CalculationHistoryEntry) => {
    const inputText =
      entry.inputs.length > 0
        ? entry.inputs.map((i) => `${i.label}: ${i.value}`).join(', ')
        : entry.inputsSummary;
    const payload = inputText
      ? `${entry.calculatorName} — ${entry.resultSummary} (Inputs: ${inputText})`
      : `${entry.calculatorName} — ${entry.resultSummary}`;
    const ok = await copyTextToClipboard(payload);
    if (!ok) return;

    setCopiedRecentCalcId(entry.id);
    if (copiedRecentTimerRef.current !== null) {
      window.clearTimeout(copiedRecentTimerRef.current);
    }
    copiedRecentTimerRef.current = window.setTimeout(() => {
      setCopiedRecentCalcId(null);
      copiedRecentTimerRef.current = null;
    }, 2000);
  };

  const handleRestoreHistoryEntry = (entry: CalculationHistoryEntry) => {
    if (!entry.queryString) return;
    if (entry.calculatorSlug === calculator.slug) {
      applyShareQuery(entry.queryString);
      showToast({
        dedupeKey: 'calculator-history-restore',
        variant: 'success',
        title: 'Calculation inputs restored',
        description: entry.inputsSummary || entry.resultSummary,
        durationMs: 2800,
      });
    } else {
      onSelectCalculator?.(entry.calculatorSlug, entry.queryString);
    }
  };

  const handleDeleteHistoryEntry = (id: string) => {
    setRecentCalculations((prev) => removeCalculationHistoryEntry(prev, id));
  };

  const handleClearCalculationHistory = () => {
    setRecentCalculations(clearCalculationHistory());
  };

  const resetShareStateAfterDelay = () => {
    if (shareTimerRef.current !== null) {
      window.clearTimeout(shareTimerRef.current);
    }
    shareTimerRef.current = window.setTimeout(() => {
      setShareStatus('idle');
      shareTimerRef.current = null;
    }, 3000);
  };

  const resetSidebarShareStateAfterDelay = () => {
    if (sidebarShareTimerRef.current !== null) {
      window.clearTimeout(sidebarShareTimerRef.current);
    }
    sidebarShareTimerRef.current = window.setTimeout(() => {
      setSidebarShareStatus('idle');
      sidebarShareTimerRef.current = null;
    }, 3500);
  };

  const resolveCurrentShareUrl = () => {
    return (
      buildShareUrl() ||
      (typeof window !== 'undefined' && window.location?.href ? window.location.href : '') ||
      dedicatedUrl
    );
  };

  const handleCopyShareLink = async () => {
    const shareUrl = resolveCurrentShareUrl();
    const didCopy = await copyTextToClipboard(shareUrl);

    if (copyLinkTimerRef.current !== null) {
      window.clearTimeout(copyLinkTimerRef.current);
    }

    if (didCopy) {
      setCopyLinkStatus('copied');
      showToast({
        dedupeKey: 'calculator-share-link',
        variant: 'success',
        title: `Share link copied for ${calculator.name}`,
        description: shareUrl,
        copyValue: shareUrl,
        durationMs: 4000,
      });
      copyLinkTimerRef.current = window.setTimeout(() => {
        setCopyLinkStatus('idle');
        copyLinkTimerRef.current = null;
      }, 3000);
    } else {
      setCopyLinkStatus('idle');
      showToast({
        dedupeKey: 'calculator-share-link',
        variant: 'error',
        title: 'Unable to access clipboard',
        description: shareUrl,
        durationMs: 4000,
      });
    }
  };

  const handleShare = async () => {
    const currentUrl = resolveCurrentShareUrl();
    const didCopy = await copyTextToClipboard(currentUrl);

    if (didCopy) {
      setShareStatus('copied');
      showToast({
        dedupeKey: 'calculator-share',
        variant: 'success',
        title: 'Link copied to clipboard',
        description: currentUrl,
        copyValue: currentUrl,
        durationMs: 3500,
      });
    } else {
      setShareStatus('idle');
      showToast({
        dedupeKey: 'calculator-share',
        variant: 'error',
        title: 'Unable to copy link to clipboard',
        description: currentUrl,
        durationMs: 4000,
      });
    }

    resetShareStateAfterDelay();
  };

  const handleShareWithSummary = async () => {
    const shareUrl = resolveCurrentShareUrl();

    const resultDetails = extractCurrentResultDetails();
    const resultSummary = resultDetails?.summary ?? null;
    const inputsSummary = resultSummary ? extractCurrentInputsSummary() : null;
    const shareTitle = `${calculator.name} | Numeriq`;
    const shareText = resultSummary
      ? `${calculator.name} result on Numeriq — ${resultSummary}${inputsSummary ? ` (${inputsSummary})` : ''}`
      : `Try the ${calculator.name} on Numeriq — ${calculator.description}`;

    const shareData: ShareData = {
      title: shareTitle,
      text: shareText,
      url: shareUrl,
    };

    const canUseWebShare =
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      (typeof navigator.canShare !== 'function' || navigator.canShare(shareData));

    if (canUseWebShare) {
      try {
        await navigator.share(shareData);
        setSidebarShareStatus('shared');
        showToast({
          dedupeKey: 'calculator-share',
          variant: 'success',
          title: `Shared ${calculator.name}`,
          description: resultSummary ? `${resultSummary} · ${shareUrl}` : shareUrl,
          copyValue: resultDetails?.value,
          durationMs: 3500,
        });
        resetSidebarShareStateAfterDelay();
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    const clipboardPayload = resultSummary ? `${shareText}\n${shareUrl}` : shareUrl;
    const didCopy = await copyTextToClipboard(clipboardPayload);

    if (didCopy) {
      setSidebarShareStatus('copied');
      showToast({
        dedupeKey: 'calculator-share',
        variant: 'success',
        title: resultSummary
          ? `${calculator.name} result & link copied`
          : `${calculator.name} link copied to clipboard`,
        description: resultSummary ? `${resultSummary} · ${shareUrl}` : shareUrl,
        copyValue: resultDetails?.value,
        durationMs: 3500,
      });
    } else {
      setSidebarShareStatus('idle');
      showToast({
        dedupeKey: 'calculator-share',
        variant: 'error',
        title: 'Unable to share or access clipboard',
        description: shareUrl,
        durationMs: 4000,
      });
    }

    resetSidebarShareStateAfterDelay();
  };

  const handleLinkClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    onSelectCalculator?.(slug);
  };

  return (
    <div data-calculator-page className="max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-8 space-y-8">
      {/* Breadcrumb Navigation for SEO Crawlers & Deep Internal Linking */}
      <nav
        aria-label="Breadcrumb"
        className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 flex-wrap"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (onNavigateHome) onNavigateHome();
            else onBack?.();
          }}
          className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/calculators"
          onClick={(e) => {
            e.preventDefault();
            onBack?.();
          }}
          className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
        >
          All Calculators
        </a>
        <span aria-hidden="true">/</span>
        {currentCategory ? (
          <a
            href={`/category/${currentCategory.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory?.(currentCategory.slug);
            }}
            className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors capitalize"
          >
            {currentCategory.name}
          </a>
        ) : (
          <span className="capitalize">{calculator.category_slug.replace('-', ' ')}</span>
        )}
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-slate-900 dark:text-slate-100" aria-current="page">
          {calculator.name}
        </span>
      </nav>

      {/* Header & Dedicated URL Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Calculator className="w-3.5 h-3.5" />
            <span>{currentCategory?.name || calculator.category_slug}</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-400 dark:text-slate-500 font-normal">Double-Precision Engine</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            {calculator.name}
          </h1>

          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            {calculator.description}
          </p>

          {/* Dedicated URL Chip */}
          <div className="pt-1 flex items-center gap-2 text-xs font-mono text-slate-400 dark:text-slate-500">
            <Link2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span className="truncate max-w-xs sm:max-w-md select-all">/calculator/{calculator.slug}</span>
          </div>
        </div>

        {/* Actions */}
        <div data-calculator-actions className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
          {onCompare && (
            <button
              type="button"
              data-compare-calculator-button
              onClick={onCompare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Open in Side-by-Side Comparison view"
            >
              <Columns2 className="w-3.5 h-3.5 text-indigo-500" />
              <span>Compare</span>
            </button>
          )}

          {onToggleSave && (
            <button
              type="button"
              onClick={onToggleSave}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSaved
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              title="Save to favorites"
            >
              {isSaved ? <BookmarkCheck className="w-3.5 h-3.5 text-amber-500" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          )}

          <button
            type="button"
            data-copy-share-link-button
            onClick={handleCopyShareLink}
            aria-label="Copy share link with current calculation parameters"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              copyLinkStatus === 'copied'
                ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
            title="Copy URL containing current calculator inputs"
          >
            {copyLinkStatus === 'copied' ? (
              <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            ) : (
              <Link2 className="w-3.5 h-3.5 text-indigo-500" />
            )}
            <span>
              {copyLinkStatus === 'copied' ? 'Link Copied!' : 'Copy Share Link'}
            </span>
          </button>

          <button
            type="button"
            data-share-calculator-button
            onClick={handleShare}
            aria-label="Share calculator configuration URL"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              shareStatus === 'copied'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
            title="Copy current configuration URL to clipboard"
          >
            {shareStatus === 'copied' ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
            <span>
              {shareStatus === 'copied' ? 'Copied!' : 'Share'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div data-calculator-grid className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div data-calculator-main className="lg:col-span-8 space-y-8">
          {/* Interactive Calculator Body */}
          <div data-calculator-tool ref={toolContainerRef}>
            <RoundingPrecisionBar />
            {children}

            {/* Persistent Calculation History Panel (LocalStorage — Last 10 Calculations) */}
            {(() => {
              const currentToolCount = recentCalculations.filter(
                (entry) => entry.calculatorSlug === calculator.slug
              ).length;
              const visibleHistory =
                historyFilter === 'current'
                  ? recentCalculations.filter((entry) => entry.calculatorSlug === calculator.slug)
                  : recentCalculations;

              return (
                <section
                  data-recent-calculations-panel
                  aria-label="Calculation History"
                  className="mt-6 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <History className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
                      <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        Calculation History
                      </h2>
                      <span className="text-[11px] font-mono tabular-nums px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {recentCalculations.length} / 10
                      </span>
                      {recentCalculations.length > 0 && currentToolCount < recentCalculations.length && (
                        <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px]">
                          <button
                            type="button"
                            onClick={() => setHistoryFilter('all')}
                            className={`px-2 py-0.5 rounded-md font-medium transition-colors cursor-pointer ${
                              historyFilter === 'all'
                                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xs'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                            }`}
                          >
                            All ({recentCalculations.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setHistoryFilter('current')}
                            className={`px-2 py-0.5 rounded-md font-medium transition-colors cursor-pointer ${
                              historyFilter === 'current'
                                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xs'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                            }`}
                          >
                            This Tool ({currentToolCount})
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-[11px]">
                      <button
                        type="button"
                        data-log-calculation-button
                        onClick={() => recordCalculationSnapshot(true, true)}
                        className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Log Current</span>
                      </button>

                      {recentCalculations.length > 0 && (
                        <>
                          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                          <button
                            type="button"
                            data-clear-recent-calculations-button
                            onClick={handleClearCalculationHistory}
                            className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Trash2 className="w-3 h-3" aria-hidden="true" />
                            <span>Clear History</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {visibleHistory.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {recentCalculations.length === 0
                        ? 'Adjust any input or run a calculation above — your last 10 calculations (inputs & results) are saved automatically in your browser.'
                        : 'No saved calculations yet for this tool. Switch to "All" to view history from other calculators or run a calculation above.'}
                    </p>
                  ) : (
                    <ul className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1" aria-live="polite">
                      {visibleHistory.map((entry, idx) => {
                        const isSameTool = entry.calculatorSlug === calculator.slug;
                        const isCopied = copiedRecentCalcId === entry.id;
                        return (
                          <li
                            key={entry.id}
                            data-history-entry
                            className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                          >
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                                <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                                  #{idx + 1}
                                </span>
                                {isSameTool ? (
                                  <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">
                                    {entry.calculatorName}
                                  </span>
                                ) : (
                                  <a
                                    href={`/calculator/${entry.calculatorSlug}${entry.queryString || ''}`}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      onSelectCalculator?.(entry.calculatorSlug, entry.queryString);
                                    }}
                                    className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline truncate"
                                  >
                                    {entry.calculatorName}
                                  </a>
                                )}
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">{entry.performedAt}</span>
                              </div>

                              <div className="text-xs sm:text-sm font-bold font-mono text-slate-900 dark:text-slate-100 break-words">
                                {entry.resultSummary}
                              </div>

                              {entry.inputs && entry.inputs.length > 0 ? (
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                  {entry.inputs.map((inp, inpIdx) => (
                                    <span
                                      key={`${entry.id}-inp-${inpIdx}`}
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 text-[11px] text-slate-600 dark:text-slate-300"
                                    >
                                      <span className="text-slate-400 dark:text-slate-500">{inp.label}:</span>
                                      <span className="font-mono font-medium text-slate-800 dark:text-slate-100">
                                        {inp.value}
                                      </span>
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                entry.inputsSummary && (
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    Inputs: {entry.inputsSummary}
                                  </div>
                                )
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-start">
                              {entry.queryString && (
                                <button
                                  type="button"
                                  data-restore-history-button
                                  onClick={() => handleRestoreHistoryEntry(entry)}
                                  aria-label={`Restore inputs for ${entry.calculatorName}`}
                                  title={
                                    isSameTool
                                      ? 'Restore these inputs into the calculator'
                                      : `Open ${entry.calculatorName} with these saved inputs`
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors cursor-pointer"
                                >
                                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                                  <span>{isSameTool ? 'Restore' : 'Open'}</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => handleCopyRecentCalculation(entry)}
                                aria-label={`Copy calculation result: ${entry.resultSummary}`}
                                title="Copy inputs and result"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteHistoryEntry(entry.id)}
                                aria-label="Remove calculation from history"
                                title="Remove entry"
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-800 transition-colors cursor-pointer"
                              >
                                <X className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              );
            })()}

            <CalculatorNotePanel
              calculatorSlug={calculator.slug}
              calculatorName={calculator.name}
            />
          </div>

          <div data-calculator-non-tool className="space-y-8">
          {/* Compliant Post-Results AdSense Zone (separated from interactive Calculate/Reset controls) */}
          <AdSlot format="leaderboard" placement="post-results" />

          {/* On-Page Table of Contents */}
          <nav
            aria-label="On this page"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            <span className="font-semibold uppercase tracking-wider text-slate-400">Contents:</span>
            <a href="#overview" className="nq-focus-ring rounded hover:text-blue-700 dark:hover:text-blue-400 hover:underline">
              Overview
            </a>
            <a href="#formula" className="nq-focus-ring rounded hover:text-blue-700 dark:hover:text-blue-400 hover:underline">
              Formula
            </a>
            <a href="#worked-example" className="nq-focus-ring rounded hover:text-blue-700 dark:hover:text-blue-400 hover:underline">
              Worked Example
            </a>
            {faqs.length > 0 && (
              <a href="#faq" className="nq-focus-ring rounded hover:text-blue-700 dark:hover:text-blue-400 hover:underline">
                FAQs
              </a>
            )}
            {editorial.references && editorial.references.length > 0 && (
              <a href="#references" className="nq-focus-ring rounded hover:text-blue-700 dark:hover:text-blue-400 hover:underline">
                References
              </a>
            )}
            {sameCategoryTools.length > 0 && (
              <a href="#related" className="nq-focus-ring rounded hover:text-blue-700 dark:hover:text-blue-400 hover:underline">
                Related Calculators
              </a>
            )}
          </nav>

          {/* EDITORIAL SECTION 1: IN-DEPTH GUIDE & MATHEMATICAL FORMULATION */}
          <section id="overview" className="scroll-mt-24 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800/80">
              <Info className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                How It Works &amp; Mathematical Principles
              </h2>
            </div>

            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-4 leading-relaxed">
              <p>{editorial.overview}</p>
              <p>{editorial.detailedExplanation}</p>

              {/* Mathematical Formula Box */}
              <div id="formula" className="scroll-mt-24 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="text-slate-400 dark:text-slate-500 block text-[11px] uppercase tracking-wider font-semibold">
                  Formal Mathematical Equation:
                </span>
                <div className="font-mono text-xs sm:text-sm text-blue-900 dark:text-blue-300 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 overflow-x-auto">
                  {editorial.formulaDisplay.formula}
                </div>
              </div>

              {/* Variable Definitions Table */}
              {editorial.formulaDisplay.variableDefinitions.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
                    Variable Definitions &amp; Measurement Units
                  </h3>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-xs divide-y divide-slate-200 dark:divide-slate-800">
                      <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                        <tr>
                          <th className="px-3.5 py-2 font-semibold">Variable</th>
                          <th className="px-3.5 py-2 font-semibold">Name</th>
                          <th className="px-3.5 py-2 font-semibold hidden sm:table-cell">Description</th>
                          <th className="px-3.5 py-2 font-semibold">Unit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                        {editorial.formulaDisplay.variableDefinitions.map((v, i) => (
                          <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                            <td className="px-3.5 py-2 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                              {v.symbol}
                            </td>
                            <td className="px-3.5 py-2 font-medium">{v.name}</td>
                            <td className="px-3.5 py-2 text-slate-500 dark:text-slate-400 hidden sm:table-cell">
                              {v.description}
                            </td>
                            <td className="px-3.5 py-2 text-slate-500 dark:text-slate-400">{v.unit || 'Standard'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* EDITORIAL SECTION 2: STEP-BY-STEP WORKED EXAMPLE */}
          <section id="worked-example" className="scroll-mt-24 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800/80">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Step-by-Step Worked Calculation Example
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {editorial.workedExample.scenario}
            </p>

            {/* Input Parameters Table */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
              {editorial.workedExample.inputs.map((inp, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
                >
                  <span className="text-[11px] text-slate-500 block">{inp.name}</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {inp.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Step-by-Step Arithmetic */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider block">
                Arithmetic Derivation Steps:
              </span>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 list-decimal list-inside leading-relaxed pl-1">
                {editorial.workedExample.steps.map((st, i) => (
                  <li key={i} className="pl-1">
                    {st}
                  </li>
                ))}
              </ol>
            </div>

            {/* Result Box */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Calculated Benchmark Result:</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-emerald-900 dark:text-emerald-200">
                {editorial.workedExample.result}
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 pt-1">
                {editorial.workedExample.interpretation}
              </p>
            </div>
          </section>

          {/* EDITORIAL SECTION 3: DOMAIN STANDARDS, ASSUMPTIONS & BEST PRACTICES */}
          <section className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800/80">
              <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {editorial.regulatoryAndStandards.title}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {editorial.regulatoryAndStandards.description}
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {editorial.regulatoryAndStandards.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Common Mistakes Box */}
            {editorial.commonMistakes && (
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/40 space-y-1.5 mt-4">
                <span className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider block">
                  {Array.isArray(editorial.commonMistakes)
                    ? editorial.commonMistakes[0]?.title || 'Limitations & Common Mistakes'
                    : editorial.commonMistakes.title}
                </span>
                <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                  {Array.isArray(editorial.commonMistakes)
                    ? editorial.commonMistakes.map((m) => m.explanation).join(' ')
                    : editorial.commonMistakes.explanation}
                </p>
              </div>
            )}

            {/* Pro-Tips Box */}
            {editorial.proTips.length > 0 && (
              <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 space-y-2 mt-4">
                <span className="text-xs font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider block">
                  Practical Guidance &amp; Usage Tips:
                </span>
                <ul className="space-y-1.5 text-xs text-indigo-800 dark:text-indigo-300">
                  {editorial.proTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-500 font-bold">✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Mid-Editorial Configurable Ad Zone */}
          <AdSlot format="responsive" placement="mid-editorial" />

          {/* EDITORIAL SECTION 4: FREQUENTLY ASKED QUESTIONS (FAQ) */}
          {faqs.length > 0 && (
            <section id="faq" className="scroll-mt-24 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800/80">
                <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Frequently Asked Questions (FAQ)
                </h2>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="py-3.5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer gap-4"
                      >
                        <span>{faq.question}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 shrink-0 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pr-6">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* AUTHORITATIVE SOURCES & PRIMARY REFERENCES */}
          {editorial.references && editorial.references.length > 0 && (
            <section id="references" className="scroll-mt-24 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800/80">
                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Authoritative Sources &amp; Official References
                </h2>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm">
                {editorial.references.map((ref, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex flex-col gap-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>{ref.name}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {ref.organization}{ref.effectiveDate ? ` · ${ref.effectiveDate}` : ''}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{ref.note}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* E-E-A-T METHODOLOGY, VERIFICATION & YMYL DISCLOSURE */}
          <section
            aria-label="Methodology and Limitations"
            className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4 text-xs text-slate-600 dark:text-slate-400"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  Methodology &amp; Limitations
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>
                  Verification status: {editorial.eeat?.lastVerifiedDate || editorial.editorialReview.reviewDate}
                </span>
                {editorial.eeat?.taxOrRegulationYear && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{editorial.eeat.taxOrRegulationYear}</span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-slate-800 dark:text-slate-200 font-semibold">
                Numeriq
              </div>
              <p className="leading-relaxed">
                {editorial.eeat?.methodology || editorial.editorialReview.accuracyStandard}
              </p>
            </div>

            {editorial.eeat?.limitations && editorial.eeat.limitations.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                  Key Model Assumptions &amp; Limitations
                </span>
                <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                  {editorial.eeat.limitations.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <p className="leading-relaxed">
                <strong className="text-slate-700 dark:text-slate-300">Non-Advice Notice: </strong>
                {editorial.eeat?.nonAdviceDisclaimer ||
                  'Outputs are provided for educational and analytical illustration only and do not constitute individualized financial, tax, medical, or legal advice.'}
              </p>
              <div className="flex items-center gap-3 shrink-0 font-medium">
                <a href="/about" className="text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap">
                  Editorial Standards
                </a>
                <span aria-hidden="true">·</span>
                <a href="/disclaimer" className="text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap">
                  Disclaimers
                </a>
              </div>
            </div>
          </section>

          {/* Pre-Related-Resources Configurable Ad Zone */}
          <AdSlot format="responsive" placement="pre-related" />

          {/* ================================================================ */}
          {/* DEEP INTERNAL LINKING SECTION 1: SAME CATEGORY CALCULATORS */}
          {/* ================================================================ */}
          {sameCategoryTools.length > 0 && (
            <section id="related" className="scroll-mt-24 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                    More {currentCategory?.name || 'Related'} Calculators ({sameCategoryTools.length})
                  </h2>
                </div>
                <span className="text-xs text-slate-500">Explore sibling tools in this domain</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {sameCategoryTools.map((calc) => (
                  <a
                    key={calc.id}
                    href={`/calculator/${calc.slug}`}
                    onClick={(e) => handleLinkClick(e, calc.slug)}
                    className="group p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-850 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {calc.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                        {calc.description}
                      </p>
                    </div>
                    <div className="mt-2.5 flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      <span>Launch Tool</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* ================================================================ */}
          {/* DEEP INTERNAL LINKING SECTION 2: COMPANION & CROSS-CATEGORY TOOLS */}
          {/* ================================================================ */}
          {companionTools.length > 0 && (
            <section className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  Recommended Companion Calculators
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Frequently utilized alongside the {calculator.name} to conduct multi-variable analysis:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {companionTools.map((calc) => (
                  <a
                    key={calc.id}
                    href={`/calculator/${calc.slug}`}
                    onClick={(e) => handleLinkClick(e, calc.slug)}
                    className="group p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-850 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-emerald-600 dark:text-emerald-400 block mb-0.5">
                        {calc.category_slug}
                      </span>
                      <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {calc.name}
                      </h3>
                    </div>
                    <div className="mt-2 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <span>Calculate</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* ================================================================ */}
          {/* DEEP INTERNAL LINKING SECTION 3: BROWSE ALL CATEGORIES DIRECTORY */}
          {/* ================================================================ */}
          <section className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Explore All {calcCategories.length} Calculator Domains
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Direct access to our {TOTAL_CALCULATORS} curated calculators across finance, business tax, math, statistics, health, and unit conversions:
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {calcCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory?.(cat.slug);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    cat.slug === calculator.category_slug
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="text-[10px] text-slate-400">({cat.calculator_count})</span>
                </a>
              ))}
            </div>
          </section>
          </div>
        </div>

        {/* ================================================================ */}
        {/* RIGHT SIDEBAR: FAST ACCESS, POPULAR TOOLS & RELATED GUIDES */}
        {/* ================================================================ */}
        <div data-calculator-sidebar className="lg:col-span-4 space-y-6">
          {/* Permanent URL Direct Access Card */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              <Link2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Dedicated Permanent URL</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bookmark or cite this exact tool for reproducible calculations:
            </p>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs font-mono text-indigo-700 dark:text-indigo-300 break-all select-all">
              {dedicatedUrl}
            </div>
            {liveShareUrl && liveShareUrl !== dedicatedUrl && (
              <div className="space-y-1">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                  Current Calculation State URL:
                </span>
                <div
                  data-share-url-preview
                  className="p-2.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/60 text-[11px] font-mono text-indigo-700 dark:text-indigo-300 break-all select-all"
                >
                  {liveShareUrl}
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                data-copy-share-link-sidebar-button
                onClick={handleCopyShareLink}
                className={`w-full py-2 px-4 text-xs font-semibold rounded-lg border transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  copyLinkStatus === 'copied'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                    : 'bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
                }`}
              >
                {copyLinkStatus === 'copied' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Link2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {copyLinkStatus === 'copied' ? 'Share Link Copied!' : 'Copy Share Link'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleShareWithSummary}
                className="w-full py-2 px-4 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                {sidebarShareStatus !== 'idle' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {sidebarShareStatus === 'shared'
                    ? 'Shared!'
                    : sidebarShareStatus === 'copied'
                      ? 'Result & Link Copied!'
                      : 'Share Results & Link'}
                </span>
              </button>
            </div>
          </div>

          {/* Recently Visited Calculators (Current Session) */}
          {recentTools.length > 0 && (
            <section
              aria-label="Recent calculators"
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>Recent</span>
                </div>
                <span className="text-[11px] font-mono tabular-nums text-slate-400 dark:text-slate-500">
                  {recentTools.length}/5
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentTools.map((recent) => {
                  const isCurrent = recent.slug === calculator.slug;
                  const recentCatName =
                    calcCategories.find((c) => c.slug === recent.category_slug)?.name ||
                    recent.category_slug;

                  if (isCurrent) {
                    return (
                      <div
                        key={recent.id}
                        aria-current="true"
                        className="py-2.5 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-teal-700 dark:text-teal-300 truncate">
                            {recent.name}
                          </div>
                          <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                            {recentCatName}
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-teal-600 dark:text-teal-400 shrink-0">
                          Active
                        </span>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={recent.id}
                      href={`/calculator/${recent.slug}`}
                      onClick={(e) => handleLinkClick(e, recent.slug)}
                      className="py-2.5 flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="font-medium truncate">{recent.name}</div>
                        <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                          {recentCatName}
                        </div>
                      </div>
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </a>
                  );
                })}
              </div>

              {recentTools.length === 1 && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                  Calculators you visit in this session appear here for quick switching.
                </p>
              )}
            </section>
          )}

          {/* Top 8 Popular Calculators Quick Links */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Top 8 Popular Calculators</span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {popularTools.map((p) => (
                <a
                  key={p.id}
                  href={`/calculator/${p.slug}`}
                  onClick={(e) => handleLinkClick(e, p.slug)}
                  className="py-2.5 flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group"
                >
                  <span className="font-medium truncate pr-2">{p.name}</span>
                  <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Related In-depth Guides from Knowledge Hub */}
          {relatedPosts.length > 0 && (
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <h2>Related Knowledge Guides</h2>
              </div>
              <div className="space-y-3">
                {relatedPosts.map((post) => (
                  <a
                    key={post.id}
                    href={`/guide/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPost?.(post.slug);
                    }}
                    className="group block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700/60"
                  >
                    <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500">
                      <span>{post.read_time} min read</span>
                      {post.author?.trim() && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>By {post.author.trim()}</span>
                        </>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Compliant Sidebar Ad Slot */}
          <AdSlot format="rectangle" placement="sidebar-rectangle" />

          {/* Precision & Audit Notice */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 text-xs text-slate-600 dark:text-slate-400 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
              <FileText className="w-3.5 h-3.5 text-indigo-500" />
              <span>Calculation Integrity</span>
            </div>
            <p>
              Numeriq executes calculations client-side with 64-bit IEEE 754 precision. Your confidential figures never leave your device.
            </p>
          </div>
        </div>
      </div>

      {/* Floating Feedback Widget for Individual Calculator Pages */}
      <CalculatorFeedbackWidget
        calculatorSlug={calculator.slug}
        calculatorName={calculator.name}
        categorySlug={calculator.category_slug}
      />
    </div>
  );
};
