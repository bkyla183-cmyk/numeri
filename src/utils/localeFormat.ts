import { roundHalfUp } from './decimalRounding.ts';

export type SupportedLocale = 'en';

export function getLocaleCode(_lang?: SupportedLocale): string {
  return 'en-US';
}

export function getDirection(_lang?: SupportedLocale): 'ltr' {
  return 'ltr';
}

export function formatInteger(value: number, _lang?: SupportedLocale): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(roundHalfUp(value, 0));
}

export function formatNumber(
  value: number,
  _lang?: SupportedLocale,
  options?: Intl.NumberFormatOptions
): string {
  if (!Number.isFinite(value)) return '—';
  const maxD = options?.maximumFractionDigits ?? 2;
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2,
    ...options,
  }).format(roundHalfUp(value, maxD));
}

export function formatPercent(
  value: number,
  _lang?: SupportedLocale,
  decimals = 1
): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(roundHalfUp(value, decimals) / 100);
}

export function formatDate(
  dateInput: string | number | Date,
  _lang?: SupportedLocale,
  options?: Intl.DateTimeFormatOptions
): string {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(date);
}
