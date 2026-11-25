import { ExternalLinkIcon } from '../components/ui/Icons';
import { StatusNotice } from '../components/ui/StatusNotice';
import { useLanguage } from '../context/LanguageContext';
import { transparencyIntro, transparencyItems } from '../data/transparency';

export function TransparencyPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
          {t(transparencyIntro.heading)}
        </h1>
        <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
          {t(transparencyIntro.summary)}
        </p>
      </header>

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

      <section aria-label="Transparency Disclosures" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {transparencyItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6"
          >
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[var(--color-ink-primary)]">{t(item.title)}</h2>
              <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(item.summary)}
              </p>
            </div>
            <div className="mt-5">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                <span>{lang === 'fil' ? 'Buksan sa philhealth.gov.ph' : 'Open on philhealth.gov.ph'}</span>
                <ExternalLinkIcon />
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
