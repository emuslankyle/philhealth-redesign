import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ChevronRightIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { partnerGroups } from '../data/partners';

export function PartnersPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div>
      <PageHeroBanner
        title={lang === 'fil' ? 'Mga Katuwang ng PhilHealth' : 'PhilHealth Partners'}
        subtitle={
          lang === 'fil'
            ? 'Piliin ang Collecting Partners upang makita ang mga opisyal na logo ng mga lokal at overseas na bangko.'
            : 'Select Collecting Partners to view recognizable official logos of accredited local and overseas payment banks.'
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <section aria-label="Partner Groups" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {partnerGroups.map((group) => (
            <article
              key={group.id}
              className="card-elevated card-elevated-interactive flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
            >
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-[var(--color-ink-primary)]">{t(group.title)}</h2>
                <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(group.summary)}
                </p>
              </div>
              <div className="mt-6">
                {group.routeTo ? (
                  <Link
                    to={group.routeTo}
                    className="btn-emerald inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-base font-bold"
                  >
                    <span>{t(group.actionLabel)}</span>
                    <ChevronRightIcon className="h-5 w-5" />
                  </Link>
                ) : group.quickView ? (
                  <button
                    type="button"
                    onClick={() => openQuickView(group.quickView!)}
                    className="btn-surface inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-base font-bold"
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
    </div>
  );
}
