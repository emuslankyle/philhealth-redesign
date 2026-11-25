import { ChevronRightIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { uiText } from '../data/i18n';
import { memberCategories } from '../data/members';

export function MembersPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const direct = memberCategories.filter((m) => m.group === 'direct');
  const indirect = memberCategories.filter((m) => m.group === 'indirect');

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
          {lang === 'fil' ? 'Mga Kategorya ng Miyembro' : 'PhilHealth Member Categories'}
        </h1>
        <p className="max-w-[65ch] text-base text-[var(--color-ink-secondary)]">
          {lang === 'fil'
            ? 'Piliin ang iyong kategorya upang makita ang mga kailangang dokumento, OSCA/PBEF steps para sa Senior Citizens, at karapatan sa benepisyo.'
            : 'Choose your membership category to view required documents, Senior Citizen OSCA/PBEF steps, and benefit rights.'}
        </p>
      </header>

      {/* Direct Contributors (5 cards matching MEMBERS.png) */}
      <section aria-labelledby="direct-heading" className="space-y-4">
        <h2 id="direct-heading" className="text-xl font-bold text-[var(--color-ink-primary)] sm:text-2xl">
          {lang === 'fil' ? 'Mga Direct Contributor' : 'Direct Contributors'}
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {direct.map((cat) => (
            <article
              key={cat.id}
              className="flex flex-col justify-between overflow-hidden rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
            >
              <div className="space-y-2.5 p-5">
                <h3 className="text-base font-bold leading-snug text-[var(--color-ink-primary)]">
                  {t(cat.title)}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(cat.summary)}
                </p>
              </div>
              <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas)] px-5 py-3">
                <button
                  type="button"
                  onClick={() => openQuickView(cat.quickView)}
                  className="pressable inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-sm font-bold text-[var(--color-ink-primary)] hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
                >
                  <span>{t(uiText.quickView)}</span>
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Indirect Contributors (6 cards matching MEMBERS.png, Senior Citizens highlighted) */}
      <section aria-labelledby="indirect-heading" className="space-y-4">
        <h2 id="indirect-heading" className="text-xl font-bold text-[var(--color-ink-primary)] sm:text-2xl">
          {lang === 'fil' ? 'Mga Indirect Contributor' : 'Indirect Contributors'}
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {indirect.map((cat) => (
            <article
              key={cat.id}
              className={`flex flex-col justify-between overflow-hidden rounded-[14px] border ${
                cat.highlighted
                  ? 'border-2 border-[var(--color-accent-gold)] bg-[var(--color-surface)]'
                  : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)]'
              }`}
            >
              <div className="space-y-2.5 p-5">
                {cat.highlighted && cat.highlightBadge ? (
                  <span className="inline-block rounded-[6px] bg-[var(--color-accent-gold)] px-2.5 py-1 text-xs font-bold text-[var(--color-ink-primary)]">
                    {t(cat.highlightBadge)}
                  </span>
                ) : null}
                <h3 className="text-base font-bold leading-snug text-[var(--color-ink-primary)]">
                  {t(cat.title)}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(cat.summary)}
                </p>
              </div>
              <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas)] px-5 py-3">
                <button
                  type="button"
                  onClick={() => openQuickView(cat.quickView)}
                  className={`pressable inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[10px] px-4 py-2 text-sm font-bold ${
                    cat.highlighted
                      ? 'bg-[var(--color-accent-gold)] text-[var(--color-ink-primary)] hover:bg-[#c58d21]'
                      : 'border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-ink-primary)] hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]'
                  }`}
                >
                  <span>{t(uiText.quickView)}</span>
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
