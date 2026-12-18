export const CALC_HISTORY_STORAGE_KEY = 'numeriq_calculation_history';
export const MAX_CALCULATION_HISTORY = 10;

export interface HistoryInputItem {
  label: string;
  value: string;
}

export interface CalculationHistoryEntry {
  id: string;
  calculatorSlug: string;
  calculatorName: string;
  inputs: HistoryInputItem[];
  inputsSummary: string | null;
  resultLabel: string | null;
  resultValue: string;
  resultSummary: string;
  queryString?: string;
  performedAt: string;
  timestamp: number;
}

function isValidInputItem(val: unknown): val is HistoryInputItem {
  return (
    typeof val === 'object' &&
    val !== null &&
    typeof (val as HistoryInputItem).label === 'string' &&
    typeof (val as HistoryInputItem).value === 'string'
  );
}

function sanitizeHistoryEntry(raw: unknown): CalculationHistoryEntry | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;

  if (
    typeof obj.id !== 'string' ||
    typeof obj.calculatorSlug !== 'string' ||
    typeof obj.calculatorName !== 'string' ||
    typeof obj.resultSummary !== 'string' ||
    typeof obj.performedAt !== 'string'
  ) {
    return null;
  }

  const rawInputs = Array.isArray(obj.inputs) ? obj.inputs.filter(isValidInputItem) : [];
  const inputsSummary = typeof obj.inputsSummary === 'string' ? obj.inputsSummary : null;
  const resultLabel = typeof obj.resultLabel === 'string' ? obj.resultLabel : null;
  const resultValue =
    typeof obj.resultValue === 'string' && obj.resultValue.length > 0
      ? obj.resultValue
      : obj.resultSummary;
  const queryString =
    typeof obj.queryString === 'string' && obj.queryString.startsWith('?')
      ? obj.queryString.slice(0, 2000)
      : undefined;
  const timestamp =
    typeof obj.timestamp === 'number' && Number.isFinite(obj.timestamp) ? obj.timestamp : Date.now();

  return {
    id: obj.id,
    calculatorSlug: obj.calculatorSlug,
    calculatorName: obj.calculatorName,
    inputs: rawInputs.slice(0, 10),
    inputsSummary,
    resultLabel,
    resultValue,
    resultSummary: obj.resultSummary,
    queryString,
    performedAt: obj.performedAt,
    timestamp,
  };
}

export function loadCalculationHistory(): CalculationHistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CALC_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    const cleaned: CalculationHistoryEntry[] = [];
    for (const item of parsed) {
      const entry = sanitizeHistoryEntry(item);
      if (entry) {
        cleaned.push(entry);
      }
      if (cleaned.length >= MAX_CALCULATION_HISTORY) break;
    }
    return cleaned;
  } catch {
    return [];
  }
}

export function saveCalculationHistory(
  entries: CalculationHistoryEntry[]
): CalculationHistoryEntry[] {
  const sliced = entries.slice(0, MAX_CALCULATION_HISTORY);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CALC_HISTORY_STORAGE_KEY, JSON.stringify(sliced));
    } catch {
      // Ignore storage quota or private-browsing errors cleanly
    }
  }
  return sliced;
}

export function appendCalculationHistory(
  current: CalculationHistoryEntry[],
  newEntry: CalculationHistoryEntry,
  allowDuplicate = false
): { entries: CalculationHistoryEntry[]; added: boolean } {
  const latest = current[0];
  if (
    !allowDuplicate &&
    latest &&
    latest.calculatorSlug === newEntry.calculatorSlug &&
    latest.resultSummary === newEntry.resultSummary &&
    latest.inputsSummary === newEntry.inputsSummary &&
    JSON.stringify(latest.inputs) === JSON.stringify(newEntry.inputs)
  ) {
    return { entries: current, added: false };
  }

  const next = saveCalculationHistory([newEntry, ...current].slice(0, MAX_CALCULATION_HISTORY));
  return { entries: next, added: true };
}

export function removeCalculationHistoryEntry(
  current: CalculationHistoryEntry[],
  id: string
): CalculationHistoryEntry[] {
  const next = current.filter((item) => item.id !== id);
  return saveCalculationHistory(next);
}

export function clearCalculationHistory(): CalculationHistoryEntry[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(CALC_HISTORY_STORAGE_KEY);
    } catch {
      // Ignore storage errors cleanly
    }
  }
  return [];
}
