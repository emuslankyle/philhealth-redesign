import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import { StatusNotice } from '../components/ui/StatusNotice';
import { useLanguage } from '../context/LanguageContext';
import { transparencyIntro, transparencyItems } from '../data/transparency';

export function TransparencyPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHeroBanner title={t(transparencyIntro.heading)} subtitle={t(transparencyIntro.summary)} />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <StatusNotice
          variant="info"
          title={
            lang === 'fil'
              ? 'Paunawa sa Saklaw ng Redesign'
              : 'Preserved Official Transparency Disclosures'
          }
          message={
            lang === 'fil'
              ? 'Ang lahat ng link sa ibaba ay direktang magbubukas sa opisyal na website ng PhilHealth (philhealth.gov.ph).'
              : 'All links below open the official Philippine Health Insurance Corporation disclosures directly on philhealth.gov.ph.'
          }
        />

        <section aria-label="Transparency Disclosures" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {transparencyItems.map((item) => (
            <article
              key={item.id}
              className="card-elevated card-elevated-interactive action-card rounded-[24px]"
            >
              <div className="action-card__body space-y-2 p-6 sm:p-7">
                <h2 className="text-lg font-extrabold text-[var(--color-ink-primary)]">{t(item.title)}</h2>
                <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(item.summary)}
                </p>
              </div>
              <ActionRowButton href={item.url} external tone="primary">
                {lang === 'fil' ? 'Buksan sa philhealth.gov.ph' : 'Open on philhealth.gov.ph'}
              </ActionRowButton>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
