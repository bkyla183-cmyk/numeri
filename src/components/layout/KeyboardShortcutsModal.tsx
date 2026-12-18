import React, { useEffect, useRef } from 'react';
import { Keyboard, X } from 'lucide-react';
import { GLOBAL_SHORTCUTS, ShortcutDefinition } from '../../hooks/useGlobalShortcuts';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const GROUP_TITLES: Record<ShortcutDefinition['group'], string> = {
  search: 'Search & Discovery',
  navigation: 'Page Navigation',
  workspace: 'Workspace & Accessibility',
};

export const KeyboardShortcutsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const groups: ShortcutDefinition['group'][] = ['search', 'navigation', 'workspace'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2 id="shortcuts-modal-title" className="text-base font-bold text-slate-900 dark:text-slate-100">
                Keyboard Shortcuts
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Navigate calculators and guides without lifting your hands
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close keyboard shortcuts"
            className="nq-focus-ring p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {groups.map((group) => {
            const items = GLOBAL_SHORTCUTS.filter((s) => s.group === group);
            return (
              <div key={group} className="space-y-2">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {GROUP_TITLES[group]}
                </h3>
                <ul className="divide-y divide-slate-100 dark:divide-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  {items.map((shortcut) => (
                    <li
                      key={shortcut.id}
                      className="flex items-center justify-between gap-4 px-3.5 py-2.5 bg-white dark:bg-slate-900 text-xs"
                    >
                      <span className="text-slate-700 dark:text-slate-200">
                        {shortcut.label}
                      </span>
                      <div className="flex items-center gap-1 shrink-0" dir="ltr">
                        {shortcut.keys.map((key, idx) => (
                          <React.Fragment key={idx}>
                            {idx > 0 && <span className="text-slate-400 text-[10px]">+</span>}
                            <kbd className="px-1.5 py-0.5 text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded">
                              {key}
                            </kbd>
                          </React.Fragment>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="px-6 py-3 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <span>Tip: On macOS, use Option in place of Alt</span>
          <span className="font-mono">Numeriq</span>
        </div>
      </div>
    </div>
  );
};
