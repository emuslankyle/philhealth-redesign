import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import {
  BrainCareIcon,
  GlobeHealthIcon,
  HeartPulseIcon,
  HospitalIcon,
  ShieldHeartIcon,
  StethoscopeIcon,
} from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { benefitPackages } from '../data/benefits';
import { uiText } from '../data/i18n';
import type { BenefitPackage } from '../data/types';

function BenefitIcon({ iconKey }: { iconKey: BenefitPackage['iconKey'] }) {
  const cls = 'h-8 w-8 text-[var(--color-brand-primary)]';
  switch (iconKey) {
    case 'outpatient':
      return <StethoscopeIcon className={cls} />;
    case 'inpatient':
      return <HospitalIcon className={cls} />;
    case 'z-benefits':
      return <ShieldHeartIcon className={cls} />;
    case 'sdg':
      return <GlobeHealthIcon className={cls} />;
    case 'mental-health':
      return <BrainCareIcon className={cls} />;
    case 'yakap':
      return <HeartPulseIcon className={cls} />;
  }
}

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
        <section aria-label="Benefit Packages" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {benefitPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="card-elevated card-elevated-interactive action-card rounded-[24px]"
            >
              <div className="action-card__body space-y-3 p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-[var(--color-brand-surface)]">
                    <BenefitIcon iconKey={pkg.iconKey} />
                  </div>
                  <h2 className="text-lg font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                    {t(pkg.title)}
                  </h2>
                </div>
                <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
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
