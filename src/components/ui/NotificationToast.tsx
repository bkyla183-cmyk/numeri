import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, X, Copy, Check } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/clipboard';

export interface NotificationToastProps {
  visible: boolean;
  title: string;
  description?: string;
  variant?: 'success' | 'error';
  copyValue?: string;
  onCopied?: () => void;
  onDismiss: () => void;
  stacked?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  visible,
  title,
  description,
  variant = 'success',
  copyValue,
  onCopied,
  onDismiss,
  stacked = false,
  onMouseEnter,
  onMouseLeave,
}) => {
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCopied(false);
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = null;
    }
  }, [copyValue, title, visible]);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  if (!visible) return null;

  const isSuccess = variant === 'success';

  const handleCopy = async () => {
    if (!copyValue) return;
    const ok = await copyTextToClipboard(copyValue);
    if (!ok) return;

    setCopied(true);
    onCopied?.();

    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
    }
    copiedTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copiedTimerRef.current = null;
    }, 2000);
  };

  return (
    <div
      data-notification-toast
      role={isSuccess ? 'status' : 'alert'}
      aria-live={isSuccess ? 'polite' : 'assertive'}
      aria-atomic="true"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`${
        stacked
          ? 'w-full pointer-events-auto'
          : 'fixed top-20 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:w-96'
      } rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-3.5 flex items-start gap-3 transition-opacity duration-200 motion-reduce:transition-none`}
    >
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
          isSuccess
            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
            : 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        ) : (
          <AlertCircle className="w-4 h-4" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div>
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
            {title}
          </p>
          {description && (
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {description}
            </p>
          )}
        </div>

        {copyValue && (
          <button
            type="button"
            data-toast-copy-button
            onClick={handleCopy}
            aria-label={`Copy result ${copyValue} to clipboard`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
              copied
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 dark:hover:bg-indigo-950/50 dark:hover:border-indigo-700 dark:hover:text-indigo-300'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>Copy to Clipboard</span>
              </>
            )}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
