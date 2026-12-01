import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export interface BreadcrumbItem {
  label: { en: string; fil: string };
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { t } = useLanguage();

  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[var(--color-on-pine-muted)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <span aria-hidden="true" className="text-white/50">
                  /
                </span>
              ) : null}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="focus-on-dark inline-flex min-h-[44px] items-center rounded-[6px] px-1.5 text-[var(--color-on-pine-muted)] underline-offset-4 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {t(item.label)}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="inline-flex min-h-[44px] items-center px-1.5 text-white"
                >
                  {t(item.label)}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
