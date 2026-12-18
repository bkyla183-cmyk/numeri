import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type ShareableParamValue = string | number | boolean | null | undefined;
export type ShareableParamMap = Record<string, ShareableParamValue>;

interface CalculatorShareContextValue {
  isShareEnabled: boolean;
  calculatorSlug: string;
  urlSearchVersion: number;
  readSearchParams: () => URLSearchParams | null;
  reportParams: (params: ShareableParamMap) => void;
  applyShareQuery: (queryString: string) => void;
  buildShareUrl: () => string;
  shareUrl: string;
}

const noop = () => {};

const CalculatorShareContext = createContext<CalculatorShareContextValue>({
  isShareEnabled: false,
  calculatorSlug: '',
  urlSearchVersion: 0,
  readSearchParams: () => null,
  reportParams: noop,
  applyShareQuery: noop,
  buildShareUrl: () => '',
  shareUrl: '',
});

function sanitizeParamEntries(params: ShareableParamMap): Record<string, string> {
  const next: Record<string, string> = {};
  for (const [key, raw] of Object.entries(params)) {
    if (raw === undefined || raw === null) continue;
    const str = typeof raw === 'boolean' ? (raw ? '1' : '0') : String(raw);
    if (str.length === 0) continue;
    next[key] = str;
  }
  return next;
}

function shallowRecordEqual(a: Record<string, string>, b: Record<string, string>): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const k of keysA) {
    if (a[k] !== b[k]) return false;
  }
  return true;
}

export const CalculatorShareProvider: React.FC<{
  calculatorSlug: string;
  children: React.ReactNode;
}> = ({ calculatorSlug, children }) => {
  const [paramState, setParamState] = useState<{
    slug: string;
    params: Record<string, string>;
    hasReported: boolean;
  }>({
    slug: calculatorSlug,
    params: {},
    hasReported: false,
  });

  const [urlSearchVersion, setUrlSearchVersion] = useState(0);

  useEffect(() => {
    setParamState({ slug: calculatorSlug, params: {}, hasReported: false });
  }, [calculatorSlug]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleUrlChange = () => setUrlSearchVersion((v) => v + 1);
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const readSearchParams = useCallback((): URLSearchParams | null => {
    if (typeof window === 'undefined') return null;
    const cleanPath = (window.location.pathname || '/').replace(/\/+$/, '').toLowerCase();
    if (cleanPath !== `/calculator/${calculatorSlug.toLowerCase()}`) {
      return null;
    }
    const sp = new URLSearchParams(window.location.search);
    return Array.from(sp.keys()).length > 0 ? sp : null;
  }, [calculatorSlug]);

  const reportParams = useCallback(
    (incoming: ShareableParamMap) => {
      const normalized = sanitizeParamEntries(incoming);
      setParamState((prev) => {
        if (
          prev.slug === calculatorSlug &&
          prev.hasReported &&
          shallowRecordEqual(prev.params, normalized)
        ) {
          return prev;
        }
        return { slug: calculatorSlug, params: normalized, hasReported: true };
      });
    },
    [calculatorSlug]
  );

  const pathWithQuery = useMemo(() => {
    const basePath = `/calculator/${calculatorSlug}`;
    const activeParams = paramState.slug === calculatorSlug ? paramState.params : {};
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(activeParams)) {
      search.set(key, value);
    }
    const qs = search.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }, [calculatorSlug, paramState]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!paramState.hasReported || paramState.slug !== calculatorSlug) return;

    const cleanCurrentPath = (window.location.pathname || '/').replace(/\/+$/, '').toLowerCase();
    if (cleanCurrentPath !== `/calculator/${calculatorSlug.toLowerCase()}`) return;

    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (currentFull !== pathWithQuery) {
      try {
        window.history.replaceState(window.history.state, '', pathWithQuery);
      } catch {
        // Ignore restricted history updates
      }
    }
  }, [calculatorSlug, paramState.hasReported, paramState.slug, pathWithQuery]);

  const shareUrl = useMemo(() => {
    const baseOrigin =
      typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';
    return baseOrigin ? `${baseOrigin}${pathWithQuery}` : pathWithQuery;
  }, [pathWithQuery]);

  const applyShareQuery = useCallback(
    (queryString: string) => {
      if (typeof window === 'undefined') return;
      const cleanPath = `/calculator/${calculatorSlug}`;
      const normalizedQuery = queryString
        ? queryString.startsWith('?')
          ? queryString
          : `?${queryString}`
        : '';
      try {
        window.history.replaceState(window.history.state, '', `${cleanPath}${normalizedQuery}`);
      } catch {
        // Ignore restricted history updates
      }
      setUrlSearchVersion((v) => v + 1);
    },
    [calculatorSlug]
  );

  const buildShareUrl = useCallback(() => shareUrl, [shareUrl]);

  const value = useMemo<CalculatorShareContextValue>(
    () => ({
      isShareEnabled: true,
      calculatorSlug,
      urlSearchVersion,
      readSearchParams,
      reportParams,
      applyShareQuery,
      buildShareUrl,
      shareUrl,
    }),
    [
      calculatorSlug,
      urlSearchVersion,
      readSearchParams,
      reportParams,
      applyShareQuery,
      buildShareUrl,
      shareUrl,
    ]
  );

  return (
    <CalculatorShareContext.Provider value={value}>
      {children}
    </CalculatorShareContext.Provider>
  );
};

export const useCalculatorShare = () => useContext(CalculatorShareContext);

/**
 * Reports active calculator inputs to CalculatorShareContext when running on a dedicated calculator page.
 * Safe no-op inside Side-by-Side Comparison panes.
 */
export function useReportShareParams(params: ShareableParamMap) {
  const { isShareEnabled, reportParams } = useCalculatorShare();
  const serialized = JSON.stringify(params);

  useEffect(() => {
    if (!isShareEnabled) return;
    reportParams(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShareEnabled, reportParams, serialized]);
}

export function getParamString(
  sp: URLSearchParams | null,
  key: string,
  fallback: string,
  maxLen = 500
): string {
  if (!sp) return fallback;
  const raw = sp.get(key);
  if (raw === null) return fallback;
  return raw.slice(0, maxLen);
}

export function getParamEnum<T extends string>(
  sp: URLSearchParams | null,
  key: string,
  allowed: readonly T[],
  fallback: T
): T {
  if (!sp) return fallback;
  const raw = sp.get(key);
  if (raw === null) return fallback;
  return (allowed as readonly string[]).includes(raw) ? (raw as T) : fallback;
}

export function getParamNumberString(
  sp: URLSearchParams | null,
  key: string,
  fallback: string,
  min?: number,
  max?: number
): string {
  if (!sp) return fallback;
  const raw = sp.get(key);
  if (raw === null || raw.trim() === '') return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  if (min !== undefined && n < min) return fallback;
  if (max !== undefined && n > max) return fallback;
  return raw.trim();
}

export function getParamNumber(
  sp: URLSearchParams | null,
  key: string,
  fallback: number,
  min?: number,
  max?: number
): number {
  if (!sp) return fallback;
  const raw = sp.get(key);
  if (raw === null || raw.trim() === '') return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  if (min !== undefined && n < min) return fallback;
  if (max !== undefined && n > max) return fallback;
  return n;
}
