import { AlertIcon, CheckCircleIcon } from './Icons';

interface StatusNoticeProps {
  variant: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
}

export function StatusNotice({ variant, title, message }: StatusNoticeProps) {
  const styles = {
    info: 'border-[var(--color-border-subtle)] bg-[var(--color-brand-surface)] text-[var(--color-ink-primary)]',
    success: 'border-[var(--color-brand-primary)] bg-[var(--color-success-surface)] text-[var(--color-success-ink)]',
    warning: 'border-[var(--color-accent-gold)] bg-[var(--color-warning-surface)] text-[var(--color-warning-ink)]',
    error: 'border-[var(--color-error-ink)] bg-[var(--color-error-surface)] text-[var(--color-error-ink)]',
  }[variant];

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-3 rounded-[10px] border p-4 ${styles}`}
    >
      <span className="mt-0.5 shrink-0">
        {variant === 'success' ? <CheckCircleIcon /> : <AlertIcon />}
      </span>
      <div className="space-y-1">
        <p className="font-bold">{title}</p>
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  );
}
