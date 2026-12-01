import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton } from '../components/ui/ActionRowButton';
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
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Members', fil: 'Miyembro' } },
        ]}
        title={lang === 'fil' ? 'Mga Kategorya ng Miyembro' : 'PhilHealth Member Categories'}
        subtitle={
          lang === 'fil'
            ? 'Piliin ang iyong kategorya upang makita ang kwalipikasyon, dokumento, at hakbang sa pagpaparehistro para sa Direct at Indirect Contributors.'
            : 'Choose your membership category to view eligibility rules, required documents, and Senior Citizen OSCA/PBEF steps.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* Direct Contributors (5 cards) */}
        <section aria-labelledby="direct-heading" className="space-y-5">
          <div className="border-b border-[var(--color-border-subtle)] pb-2">
            <h2
              id="direct-heading"
              className="text-xl font-extrabold text-[var(--color-ink-primary)] sm:text-2xl"
            >
              {lang === 'fil' ? 'Mga Direct Contributor' : 'Direct Contributors'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {direct.map((cat) => (
              <article
                key={cat.id}
                className="card-elevated card-elevated-interactive action-card rounded-[22px]"
              >
                <div className="action-card__body flex flex-col items-center justify-center gap-3 p-6">
                  <img
                    src={cat.imageSrc}
                    alt={lang === 'fil' ? t(cat.imageAlt) : ''}
                    width={cat.imageWidth}
                    height={cat.imageHeight}
                    loading="lazy"
                    className="h-28 w-full object-contain sm:h-32"
                  />
                  <h3
                    className={
                      lang === 'fil'
                        ? 'text-center text-base font-extrabold leading-snug text-[var(--color-ink-primary)]'
                        : 'sr-only'
                    }
                  >
                    {t(cat.title)}
                  </h3>
                </div>

                <ActionRowButton onClick={() => openQuickView(cat.quickView)} tone="secondary">
                  {t(uiText.quickView)}
                </ActionRowButton>
              </article>
            ))}
          </div>
        </section>

        {/* Indirect Contributors (6 cards, Senior Citizens spotlighted with warm gold surface & accent bottom row) */}
        <section aria-labelledby="indirect-heading" className="space-y-5">
          <div className="border-b border-[var(--color-border-subtle)] pb-2">
            <h2
              id="indirect-heading"
              className="text-xl font-extrabold text-[var(--color-ink-primary)] sm:text-2xl"
            >
              {lang === 'fil' ? 'Mga Indirect Contributor' : 'Indirect Contributors'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {indirect.map((cat) => (
              <article
                key={cat.id}
                className={`card-elevated card-elevated-interactive action-card rounded-[22px] ${
                  cat.highlighted
                    ? 'bg-[#FFFDF2] shadow-[0_10px_32px_rgba(248,226,27,0.22),0_2px_6px_rgba(0,41,28,0.08)]'
                    : ''
                }`}
              >
                <div className="action-card__body flex flex-col items-center justify-center gap-3 p-6">
                  {cat.highlighted && cat.highlightBadge ? (
                    <span className="inline-block rounded-[8px] bg-[var(--color-accent-gold)] px-3 py-1 text-xs font-extrabold text-[var(--color-ink-primary)] shadow-xs">
                      {t(cat.highlightBadge)}
                    </span>
                  ) : null}
                  <img
                    src={cat.imageSrc}
                    alt={lang === 'fil' ? t(cat.imageAlt) : ''}
                    width={cat.imageWidth}
                    height={cat.imageHeight}
                    loading="lazy"
                    className="h-28 w-full object-contain sm:h-32"
                  />
                  <h3
                    className={
                      lang === 'fil'
                        ? 'text-center text-base font-extrabold leading-snug text-[var(--color-ink-primary)]'
                        : 'sr-only'
                    }
                  >
                    {t(cat.title)}
                  </h3>
                </div>

                <ActionRowButton
                  onClick={() => openQuickView(cat.quickView)}
                  tone={cat.highlighted ? 'accent' : 'secondary'}
                >
                  {t(uiText.quickView)}
                </ActionRowButton>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
