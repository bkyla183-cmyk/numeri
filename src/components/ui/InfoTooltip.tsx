import React, { useState, useRef, useEffect, useId, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle } from 'lucide-react';

export interface InfoTooltipProps {
  title?: string;
  content: string;
  example?: string;
  bounds?: string;
  ariaLabel?: string;
  side?: 'top' | 'bottom';
  tone?: 'light' | 'dark';
  className?: string;
}

interface PopoverCoords {
  top: number;
  left: number;
  arrowLeft: number;
  placedSide: 'top' | 'bottom';
}

const POPOVER_MAX_WIDTH = 272;
const VIEWPORT_PADDING = 12;
const TRIGGER_GAP = 8;

export const InfoTooltip: React.FC<InfoTooltipProps> = ({
  title,
  content,
  example,
  bounds,
  ariaLabel,
  side = 'top',
  tone = 'light',
  className = '',
}) => {
  const tooltipId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [hoverOpen, setHoverOpen] = useState(false);
  const [focusOpen, setFocusOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [coords, setCoords] = useState<PopoverCoords | null>(null);

  const isOpen = hoverOpen || focusOpen || pinnedOpen;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleHoverClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoverOpen(false);
    }, 110);
  }, [clearCloseTimer]);

  const closeAll = useCallback(() => {
    clearCloseTimer();
    setHoverOpen(false);
    setFocusOpen(false);
    setPinnedOpen(false);
  }, [clearCloseTimer]);

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl || typeof window === 'undefined') return;

    const rect = triggerEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const popoverWidth = Math.min(POPOVER_MAX_WIDTH, vw - VIEWPORT_PADDING * 2);
    const estimatedHeight = popoverRef.current?.offsetHeight || 110;

    const spaceAbove = rect.top - VIEWPORT_PADDING;
    const spaceBelow = vh - rect.bottom - VIEWPORT_PADDING;

    let placedSide: 'top' | 'bottom' = side;
    if (side === 'top' && spaceAbove < estimatedHeight + TRIGGER_GAP && spaceBelow > spaceAbove) {
      placedSide = 'bottom';
    } else if (
      side === 'bottom' &&
      spaceBelow < estimatedHeight + TRIGGER_GAP &&
      spaceAbove > spaceBelow
    ) {
      placedSide = 'top';
    }

    const triggerCenterX = rect.left + rect.width / 2;
    const rawLeft = triggerCenterX - popoverWidth / 2;
    const clampedLeft = Math.max(
      VIEWPORT_PADDING,
      Math.min(rawLeft, vw - popoverWidth - VIEWPORT_PADDING)
    );
    const arrowLeft = Math.max(14, Math.min(popoverWidth - 14, triggerCenterX - clampedLeft));

    const top =
      placedSide === 'top'
        ? Math.max(VIEWPORT_PADDING, rect.top - TRIGGER_GAP - estimatedHeight)
        : Math.min(vh - estimatedHeight - VIEWPORT_PADDING, rect.bottom + TRIGGER_GAP);

    setCoords({
      top,
      left: clampedLeft,
      arrowLeft,
      placedSide,
    });
  }, [side]);

  useEffect(() => {
    if (!isOpen) return;

    updatePosition();
    const rafId = window.requestAnimationFrame(updatePosition);

    const handleReposition = () => updatePosition();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeAll();
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) {
        return;
      }
      closeAll();
    };

    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen, updatePosition, closeAll]);

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  const triggerToneClass =
    tone === 'dark'
      ? isOpen
        ? 'text-cyan-300 bg-slate-800 ring-1 ring-cyan-400/50'
        : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/80'
      : isOpen
        ? 'text-[#2563EB] dark:text-cyan-300 bg-blue-50 dark:bg-slate-800 ring-1 ring-blue-300 dark:ring-cyan-500/40'
        : 'text-slate-400 dark:text-slate-500 hover:text-[#2563EB] dark:hover:text-cyan-300 hover:bg-slate-100 dark:hover:bg-slate-800';

  const popoverNode =
    isOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={popoverRef}
            id={tooltipId}
            role="tooltip"
            data-input-tooltip="true"
            onMouseEnter={() => {
              clearCloseTimer();
              setHoverOpen(true);
            }}
            onMouseLeave={scheduleHoverClose}
            style={{
              position: 'fixed',
              top: coords ? `${coords.top}px` : '-9999px',
              left: coords ? `${coords.left}px` : '-9999px',
              width: `min(${POPOVER_MAX_WIDTH}px, calc(100vw - ${VIEWPORT_PADDING * 2}px))`,
              opacity: coords ? 1 : 0,
            }}
            className="z-[90] rounded-xl bg-[#102A56] dark:bg-slate-950 text-white border border-slate-700/80 dark:border-slate-700 shadow-xl px-3.5 py-2.5 text-left transition-opacity duration-150 pointer-events-auto"
          >
            {coords && (
              <span
                aria-hidden="true"
                style={{ left: `${coords.arrowLeft}px` }}
                className={`absolute -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-[#102A56] dark:bg-slate-950 border-slate-700/80 dark:border-slate-700 ${
                  coords.placedSide === 'top'
                    ? '-bottom-[5px] border-r border-b'
                    : '-top-[5px] border-l border-t'
                }`}
              />
            )}

            {title && (
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] shrink-0" />
                <span className="text-[11px] font-bold tracking-wide text-cyan-200 uppercase leading-tight">
                  {title}
                </span>
              </div>
            )}

            <p className="text-xs leading-relaxed text-slate-100 font-normal normal-case tracking-normal">
              {content}
            </p>

            {example && (
              <div className="mt-2 px-2 py-1 rounded-md bg-slate-900/70 dark:bg-slate-900 border border-slate-700/70 text-[11px] font-mono text-cyan-200 break-words normal-case">
                {example}
              </div>
            )}

            {bounds && (
              <div className="mt-1.5 text-[10px] font-mono text-slate-300/90 normal-case">
                {bounds}
              </div>
            )}
          </div>,
          document.body
        )
      : null;

  return (
    <span className={`inline-flex items-center align-middle ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        data-input-tooltip="true"
        aria-label={ariaLabel || (title ? `Guidance for ${title}` : 'Field input guidance')}
        aria-expanded={isOpen}
        aria-describedby={isOpen ? tooltipId : undefined}
        onMouseEnter={() => {
          clearCloseTimer();
          setHoverOpen(true);
        }}
        onMouseLeave={scheduleHoverClose}
        onFocus={() => setFocusOpen(true)}
        onBlur={() => setFocusOpen(false)}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setPinnedOpen((prev) => !prev);
        }}
        className={`inline-flex items-center justify-center w-5 h-5 rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-cyan-400 ${triggerToneClass}`}
      >
        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      {popoverNode}
    </span>
  );
};
