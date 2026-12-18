import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

export interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({ children, className = '' }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 ${className}`}>{children}</div>
);

export interface SurfaceProps {
  children: React.ReactNode;
  variant?: 'default' | 'subtle' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

const surfaceVariantStyles: Record<NonNullable<SurfaceProps['variant']>, string> = {
  default:
    'bg-[var(--nq-bg-surface)] border border-[var(--nq-border-subtle)] shadow-[var(--nq-shadow-surface)]',
  subtle: 'bg-[var(--nq-bg-surface-subtle)] border border-[var(--nq-border-subtle)]',
  interactive:
    'bg-[var(--nq-bg-surface)] border border-[var(--nq-border-subtle)] shadow-[var(--nq-shadow-surface)] hover:border-[var(--nq-accent-border)] hover:shadow-[var(--nq-shadow-interactive)] transition-[border-color,box-shadow] duration-150',
};

const surfacePaddingStyles: Record<NonNullable<SurfaceProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export const Surface: React.FC<SurfaceProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
}) => (
  <div
    className={`rounded-[var(--nq-radius-lg)] ${surfaceVariantStyles[variant]} ${surfacePaddingStyles[padding]} ${className}`}
  >
    {children}
  </div>
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
}

const buttonVariantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[var(--nq-accent-solid)] hover:bg-[var(--nq-accent-solid-hover)] text-[var(--nq-accent-on-solid)] border border-transparent',
  secondary:
    'bg-[var(--nq-bg-surface)] hover:bg-[var(--nq-bg-surface-hover)] text-[var(--nq-text-primary)] border border-[var(--nq-border-strong)]',
  ghost:
    'bg-transparent hover:bg-[var(--nq-bg-surface-subtle)] text-[var(--nq-text-secondary)] border border-transparent',
};

const buttonSizeStyles: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'min-h-[40px] px-3.5 text-xs',
  md: 'min-h-[44px] sm:min-h-[40px] px-4 text-sm',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...rest
}) => (
  <button
    type={type}
    className={`nq-focus-ring inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--nq-radius-md)] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap ${buttonVariantStyles[variant]} ${buttonSizeStyles[size]} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3';
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  as = 'h2',
  action,
  className = '',
}) => {
  const HeadingTag = as;
  const headingClass =
    as === 'h1'
      ? 'text-[length:var(--nq-text-h1)] font-extrabold tracking-tight leading-[var(--nq-leading-tight)] text-[var(--nq-text-primary)] text-balance'
      : as === 'h2'
      ? 'text-[length:var(--nq-text-h2)] font-bold tracking-tight leading-[var(--nq-leading-snug)] text-[var(--nq-text-primary)]'
      : 'text-[length:var(--nq-text-h3)] font-bold leading-[var(--nq-leading-snug)] text-[var(--nq-text-primary)]';

  return (
    <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 ${className}`}>
      <div className="max-w-2xl space-y-2 text-start">
        {eyebrow && (
          <p className="text-[length:var(--nq-text-meta)] font-semibold uppercase tracking-wider text-[var(--nq-accent-fg)]">
            {eyebrow}
          </p>
        )}
        <HeadingTag className={headingClass}>{title}</HeadingTag>
        {subtitle && (
          <p className="text-[length:var(--nq-text-body)] text-[var(--nq-text-secondary)] leading-[var(--nq-leading-relaxed)]">
            {subtitle}
          </p>
        )}
      </div>
      {action ? <div className="shrink-0 self-start md:self-auto">{action}</div> : null}
    </div>
  );
};

export interface MetadataLineProps {
  items: Array<string | number | undefined | null | false>;
  className?: string;
}

export const MetadataLine: React.FC<MetadataLineProps> = ({ items, className = '' }) => {
  const visible = items.filter((item): item is string | number => item !== undefined && item !== null && item !== false && String(item).trim() !== '');
  if (visible.length === 0) return null;
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[length:var(--nq-text-meta)] text-[var(--nq-text-muted)] tabular-nums ${className}`}
    >
      {visible.map((item, idx) => (
        <React.Fragment key={`${idx}-${String(item)}`}>
          {idx > 0 && <span aria-hidden="true">·</span>}
          <span>{item}</span>
        </React.Fragment>
      ))}
    </div>
  );
};

export interface StatTileProps {
  label: string;
  value: string | number;
  helper?: string;
  className?: string;
}

export const StatTile: React.FC<StatTileProps> = ({ label, value, helper, className = '' }) => (
  <Surface variant="default" padding="sm" className={`space-y-1 text-start ${className}`}>
    <div className="text-[length:var(--nq-text-meta)] font-medium text-[var(--nq-text-muted)]">
      {label}
    </div>
    <div className="text-xl font-bold tracking-tight text-[var(--nq-text-primary)] tabular-nums">
      {value}
    </div>
    {helper ? (
      <div className="text-[length:var(--nq-text-meta)] text-[var(--nq-text-secondary)]">{helper}</div>
    ) : null}
  </Surface>
);

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hideLabel?: boolean;
  startIcon?: React.ReactNode;
}

export const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  hideLabel = false,
  startIcon,
  className = '',
  ...rest
}) => (
  <div className="w-full">
    <label
      htmlFor={id}
      className={
        hideLabel
          ? 'sr-only'
          : 'block text-[length:var(--nq-text-meta)] font-semibold text-[var(--nq-text-secondary)] mb-1.5 text-start'
      }
    >
      {label}
    </label>
    <div className="relative">
      {startIcon ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-[var(--nq-text-muted)]"
        >
          {startIcon}
        </span>
      ) : null}
      <input
        id={id}
        className={`nq-focus-ring w-full min-h-[44px] sm:min-h-[40px] ${
          startIcon ? 'ps-9 pe-3' : 'px-3'
        } py-2 text-[length:var(--nq-text-sm)] rounded-[var(--nq-radius-md)] border border-[var(--nq-border-strong)] bg-[var(--nq-bg-surface)] text-[var(--nq-text-primary)] placeholder:text-[var(--nq-text-muted)] ${className}`}
        {...rest}
      />
    </div>
  </div>
);

export interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hideLabel?: boolean;
  options: Array<{ label: string; value: string }>;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  id,
  label,
  hideLabel = false,
  options,
  className = '',
  ...rest
}) => (
  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto min-w-0">
    <label
      htmlFor={id}
      className={
        hideLabel
          ? 'sr-only'
          : 'text-[length:var(--nq-text-meta)] font-semibold text-[var(--nq-text-secondary)] whitespace-nowrap'
      }
    >
      {label}
    </label>
    <select
      id={id}
      className={`nq-focus-ring min-h-[44px] sm:min-h-[40px] w-full sm:w-auto max-w-full min-w-0 px-3 py-2 text-[length:var(--nq-text-sm)] font-medium rounded-[var(--nq-radius-md)] border border-[var(--nq-border-strong)] bg-[var(--nq-bg-surface)] text-[var(--nq-text-primary)] cursor-pointer ${className}`}
      {...rest}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

export interface StatusNoticeProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title: string;
  children: React.ReactNode;
  className?: string;
}

const noticeToneConfig = {
  info: {
    Icon: Info,
    box: 'bg-[var(--nq-accent-soft)] border-[var(--nq-accent-border)] text-[var(--nq-text-primary)]',
    iconColor: 'text-[var(--nq-accent-fg)]',
  },
  success: {
    Icon: CheckCircle2,
    box: 'bg-[var(--nq-success-bg)] border-[var(--nq-success-border)] text-[var(--nq-text-primary)]',
    iconColor: 'text-[var(--nq-success-fg)]',
  },
  warning: {
    Icon: AlertTriangle,
    box: 'bg-[var(--nq-warning-bg)] border-[var(--nq-warning-border)] text-[var(--nq-text-primary)]',
    iconColor: 'text-[var(--nq-warning-fg)]',
  },
  danger: {
    Icon: AlertCircle,
    box: 'bg-[var(--nq-danger-bg)] border-[var(--nq-danger-border)] text-[var(--nq-text-primary)]',
    iconColor: 'text-[var(--nq-danger-fg)]',
  },
};

export const StatusNotice: React.FC<StatusNoticeProps> = ({
  tone = 'info',
  title,
  children,
  className = '',
}) => {
  const { Icon, box, iconColor } = noticeToneConfig[tone];
  return (
    <div
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      className={`rounded-[var(--nq-radius-lg)] border p-4 flex items-start gap-3 text-start ${box} ${className}`}
    >
      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconColor}`} aria-hidden="true" />
      <div className="space-y-0.5 text-[length:var(--nq-text-sm)] leading-[var(--nq-leading-relaxed)]">
        <p className="font-semibold text-[var(--nq-text-primary)]">{title}</p>
        <div className="text-[var(--nq-text-secondary)]">{children}</div>
      </div>
    </div>
  );
};
