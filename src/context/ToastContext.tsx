import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { NotificationToast } from '../components/ui/NotificationToast';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: 'success' | 'error';
  copyValue?: string;
  durationMs?: number;
  dedupeKey?: string;
}

interface ActiveToast extends ToastOptions {
  id: string;
  createdAt: number;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => string;
  dismissToast: (id: string) => void;
  dismissToastByKey: (dedupeKey: string) => void;
  clearToasts: () => void;
}

const DEFAULT_DURATION_MS = 4500;
const MAX_VISIBLE_TOASTS = 3;

const ToastContext = createContext<ToastContextValue>({
  showToast: () => '',
  dismissToast: () => {},
  dismissToastByKey: () => {},
  clearToasts: () => {},
});

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ActiveToast[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());

  const clearTimer = useCallback((id: string) => {
    const existing = timersRef.current.get(id);
    if (existing !== undefined) {
      window.clearTimeout(existing);
      timersRef.current.delete(id);
    }
  }, []);

  const dismissToast = useCallback(
    (id: string) => {
      clearTimer(id);
      setToasts((prev) => prev.filter((t) => t.id !== id));
    },
    [clearTimer]
  );

  const dismissToastByKey = useCallback(
    (dedupeKey: string) => {
      setToasts((prev) => {
        const remaining: ActiveToast[] = [];
        for (const t of prev) {
          if (t.dedupeKey === dedupeKey) {
            clearTimer(t.id);
          } else {
            remaining.push(t);
          }
        }
        return remaining;
      });
    },
    [clearTimer]
  );

  const clearToasts = useCallback(() => {
    for (const timerId of timersRef.current.values()) {
      window.clearTimeout(timerId);
    }
    timersRef.current.clear();
    setToasts([]);
  }, []);

  const scheduleDismiss = useCallback(
    (id: string, durationMs: number) => {
      clearTimer(id);
      if (durationMs <= 0) return;
      const timerId = window.setTimeout(() => {
        timersRef.current.delete(id);
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, durationMs);
      timersRef.current.set(id, timerId);
    },
    [clearTimer]
  );

  const showToast = useCallback(
    (options: ToastOptions): string => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const durationMs = options.durationMs ?? DEFAULT_DURATION_MS;

      setToasts((prev) => {
        const filtered = options.dedupeKey
          ? prev.filter((t) => {
              if (t.dedupeKey === options.dedupeKey) {
                clearTimer(t.id);
                return false;
              }
              return true;
            })
          : prev;

        const next = [{ ...options, id, createdAt: Date.now() }, ...filtered];
        const trimmed = next.slice(0, MAX_VISIBLE_TOASTS);
        for (const dropped of next.slice(MAX_VISIBLE_TOASTS)) {
          clearTimer(dropped.id);
        }
        return trimmed;
      });

      scheduleDismiss(id, durationMs);
      return id;
    },
    [clearTimer, scheduleDismiss]
  );

  useEffect(() => {
    return () => {
      for (const timerId of timersRef.current.values()) {
        window.clearTimeout(timerId);
      }
      timersRef.current.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast, dismissToastByKey, clearToasts }}>
      {children}

      {toasts.length > 0 && (
        <div
          data-toast-viewport
          aria-label="Notifications"
          className="fixed top-20 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:w-96 flex flex-col gap-2.5 pointer-events-none"
        >
          {toasts.map((toast) => (
            <NotificationToast
              key={toast.id}
              visible
              stacked
              variant={toast.variant}
              title={toast.title}
              description={toast.description}
              copyValue={toast.copyValue}
              onMouseEnter={() => clearTimer(toast.id)}
              onMouseLeave={() => scheduleDismiss(toast.id, toast.durationMs ?? DEFAULT_DURATION_MS)}
              onCopied={() => scheduleDismiss(toast.id, 1800)}
              onDismiss={() => dismissToast(toast.id)}
            />
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
