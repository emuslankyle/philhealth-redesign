import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { benefitPackages } from '../data/benefits';
import { uiText } from '../data/i18n';

export function BenefitsPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div>
      <PageHeroBanner
        title={lang === 'fil' ? 'Mga Pakete ng Benepisyo ng PhilHealth' : 'PhilHealth Benefit Packages'}
        subtitle={
          lang === 'fil'
            ? 'Pindutin ang "Tingnan ang Detalye" sa anumang pakete upang mabasa ang sakop at hakbang sa mismong pahina nang hindi nagbubukas ng bagong tab.'
            : 'Select Quick View on any package to inspect coverage, eligibility, and hospital steps right here without leaving the page.'
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <section aria-label="Benefit Packages" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {benefitPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="card-elevated card-elevated-interactive action-card rounded-[24px]"
            >
              <div className="action-card__body space-y-3 p-6 sm:p-7">
                <h2 className="text-lg font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                  {t(pkg.title)}
                </h2>
                <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(pkg.summary)}
                </p>
              </div>
              <ActionRowButton onClick={() => openQuickView(pkg.quickView)} tone="primary">
                {t(uiText.quickView)}
              </ActionRowButton>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
