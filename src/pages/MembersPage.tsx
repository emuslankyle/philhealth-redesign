import { PageHeroBanner } from '../components/layout/PageHeroBanner';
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
    <div>
      <PageHeroBanner
        title={lang === 'fil' ? 'Mga Kategorya ng Miyembro' : 'PhilHealth Member Categories'}
        subtitle={
          lang === 'fil'
            ? 'Piliin ang iyong kategorya upang makita ang mga kailangang dokumento, OSCA/PBEF steps para sa Senior Citizens, at karapatan sa benepisyo.'
            : 'Choose your membership category to view required documents, Senior Citizen OSCA/PBEF steps, and benefit rights.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* Direct Contributors (5 cards) */}
        <section aria-labelledby="direct-heading" className="space-y-5">
          <h2 id="direct-heading" className="text-xl font-extrabold text-[var(--color-ink-primary)] sm:text-2xl">
            {lang === 'fil' ? 'Mga Direct Contributor' : 'Direct Contributors'}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {direct.map((cat) => (
              <article
                key={cat.id}
                className="card-elevated card-elevated-interactive flex flex-col justify-between overflow-hidden rounded-[22px] p-6"
              >
                <div className="space-y-2.5">
                  <h3 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                    {t(cat.title)}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {t(cat.summary)}
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => openQuickView(cat.quickView)}
                    className="btn-surface inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold"
                  >
                    <span>{t(uiText.quickView)}</span>
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Indirect Contributors (6 cards, Senior Citizens spotlighted with soft warm shadow & gold button) */}
        <section aria-labelledby="indirect-heading" className="space-y-5">
          <h2 id="indirect-heading" className="text-xl font-extrabold text-[var(--color-ink-primary)] sm:text-2xl">
            {lang === 'fil' ? 'Mga Indirect Contributor' : 'Indirect Contributors'}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {indirect.map((cat) => (
              <article
                key={cat.id}
                className={`card-elevated card-elevated-interactive flex flex-col justify-between overflow-hidden rounded-[22px] p-6 ${
                  cat.highlighted ? 'bg-[#FFFDF2] shadow-[0_10px_32px_rgba(248,226,27,0.22),0_2px_6px_rgba(0,41,28,0.08)]' : ''
                }`}
              >
                <div className="space-y-2.5">
                  {cat.highlighted && cat.highlightBadge ? (
                    <span className="inline-block rounded-full bg-[var(--color-accent-gold)] px-3 py-1 text-xs font-extrabold text-[var(--color-ink-primary)] shadow-xs">
                      {t(cat.highlightBadge)}
                    </span>
                  ) : null}
                  <h3 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                    {t(cat.title)}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {t(cat.summary)}
                  </p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => openQuickView(cat.quickView)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold ${
                      cat.highlighted ? 'btn-gold focus-on-gold' : 'btn-surface'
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
    </div>
  );
}
