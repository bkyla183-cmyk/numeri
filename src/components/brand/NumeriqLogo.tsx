import React from 'react';

export interface NumeriqIconMarkProps {
  className?: string;
  surface?: 'badge' | 'light' | 'dark' | 'monochrome';
  title?: string;
}

export const NumeriqIconMark: React.FC<NumeriqIconMarkProps> = ({
  className = 'w-8 h-8',
  surface = 'badge',
  title = 'NUMERIQ',
}) => {
  if (surface === 'badge') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={title}
      >
        <rect width="64" height="64" rx="14" fill="#102A56" />
        <rect x="16" y="17" width="7" height="30" rx="1" fill="#FFFFFF" />
        <path d="M16.5 17H23.6L47.5 47H40.4L16.5 17Z" fill="#FFFFFF" />
        <rect x="41" y="26.5" width="7" height="20.5" rx="1" fill="#FFFFFF" />
        <rect x="41" y="17" width="7" height="7" rx="1" fill="#06B6D4" />
      </svg>
    );
  }

  if (surface === 'light') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={title}
      >
        <rect x="12" y="12" width="9" height="40" rx="1.5" fill="#102A56" />
        <path d="M12.6 12H21.8L51.4 52H42.2L12.6 12Z" fill="#2563EB" />
        <rect x="43" y="24.5" width="9" height="27.5" rx="1.5" fill="#102A56" />
        <rect x="43" y="12" width="9" height="9" rx="1.5" fill="#06B6D4" />
      </svg>
    );
  }

  if (surface === 'dark') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={title}
      >
        <rect x="12" y="12" width="9" height="40" rx="1.5" fill="#FFFFFF" />
        <path d="M12.6 12H21.8L51.4 52H42.2L12.6 12Z" fill="#FFFFFF" />
        <rect x="43" y="24.5" width="9" height="27.5" rx="1.5" fill="#FFFFFF" />
        <rect x="43" y="12" width="9" height="9" rx="1.5" fill="#06B6D4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <rect x="12" y="12" width="9" height="40" rx="1.5" fill="currentColor" />
      <path d="M12.6 12H21.8L51.4 52H42.2L12.6 12Z" fill="currentColor" />
      <rect x="43" y="24.5" width="9" height="27.5" rx="1.5" fill="currentColor" />
      <rect x="43" y="12" width="9" height="9" rx="1.5" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
};

export interface NumeriqLogoProps {
  variant?: 'horizontal' | 'icon';
  surface?: 'badge' | 'light' | 'dark' | 'monochrome';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 'w-7 h-7', text: 'text-base font-bold' },
  md: { icon: 'w-8 h-8', text: 'text-xl font-extrabold' },
  lg: { icon: 'w-10 h-10', text: 'text-2xl font-extrabold' },
} as const;

export const NumeriqLogo: React.FC<NumeriqLogoProps> = ({
  variant = 'horizontal',
  surface = 'badge',
  size = 'md',
  className = '',
}) => {
  const dims = SIZE_MAP[size];

  if (variant === 'icon') {
    return <NumeriqIconMark surface={surface} className={`${dims.icon} ${className}`.trim()} />;
  }

  const wordmarkTone =
    surface === 'dark'
      ? 'text-white'
      : surface === 'monochrome'
        ? 'text-current'
        : 'text-slate-900 dark:text-white';

  return (
    <span className={`inline-flex items-center gap-2 ${className}`.trim()}>
      <NumeriqIconMark surface={surface} className={`${dims.icon} shrink-0`} />
      <span className={`tracking-tight ${dims.text} ${wordmarkTone}`}>Numeriq</span>
    </span>
  );
};
