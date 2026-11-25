import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { partnerGroups } from '../data/partners';

export function PartnersPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
          {lang === 'fil' ? 'Mga Katuwang ng PhilHealth' : 'PhilHealth Partners'}
        </h1>
        <p className="max-w-[65ch] text-base text-[var(--color-ink-secondary)]">
          {lang === 'fil'
            ? 'Piliin ang Collecting Partners upang makita ang mga opisyal na logo ng mga lokal at overseas na bangko.'
            : 'Select Collecting Partners to view recognizable official logos of accredited local and overseas payment banks.'}
        </p>
      </header>

      {/* 2x2 Partner Grid matching PARTNERS.png */}
      <section aria-label="Partner Groups" className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {partnerGroups.map((group) => (
          <article
            key={group.id}
            className="flex flex-col justify-between rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6"
          >
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-[var(--color-ink-primary)]">{t(group.title)}</h2>
              <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(group.summary)}
              </p>
            </div>
            <div className="mt-6">
              {group.routeTo ? (
                <Link
                  to={group.routeTo}
                  className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[var(--color-brand-primary)] px-5 py-2.5 text-base font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
                >
                  <span>{t(group.actionLabel)}</span>
                  <ChevronRightIcon className="h-5 w-5" />
                </Link>
              ) : group.quickView ? (
                <button
                  type="button"
                  onClick={() => openQuickView(group.quickView!)}
                  className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-5 py-2.5 text-base font-bold text-[var(--color-ink-primary)] hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
                >
                  <span>{t(group.actionLabel)}</span>
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              ) : null}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
