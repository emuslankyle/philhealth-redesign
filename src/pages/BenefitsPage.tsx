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
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Benefits', fil: 'Benepisyo' } },
        ]}
        title={lang === 'fil' ? 'Mga Pakete ng Benepisyo ng PhilHealth' : 'PhilHealth Benefit Packages'}
        subtitle={
          lang === 'fil'
            ? 'Pindutin ang "Tingnan ang detalye" sa anumang pakete upang makita ang pagbabayad, sakop, kailangang dokumento, at kung saan ito magagamit.'
            : 'Select See details on any benefit package to read payment rules, coverage, required documents, and accredited facilities.'
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <section aria-label="Benefit Packages" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefitPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="card-elevated card-elevated-interactive action-card rounded-[22px]"
            >
              <div className="action-card__body flex flex-col items-center justify-center gap-3 p-6">
                <img
                  src={pkg.imageSrc}
                  alt={lang === 'fil' ? t(pkg.imageAlt) : ''}
                  width={pkg.imageWidth}
                  height={pkg.imageHeight}
                  loading="lazy"
                  className="h-48 w-full object-contain"
                />
                <h2
                  className={
                    lang === 'fil'
                      ? 'text-center text-lg font-extrabold leading-snug text-[var(--color-ink-primary)]'
                      : 'sr-only'
                  }
                >
                  {t(pkg.title)}
                </h2>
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
