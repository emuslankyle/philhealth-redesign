import { ChevronRightIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { benefitPackages } from '../data/benefits';
import { uiText } from '../data/i18n';

export function BenefitsPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
          {lang === 'fil' ? 'Mga Pakete ng Benepisyo ng PhilHealth' : 'PhilHealth Benefit Packages'}
        </h1>
        <p className="max-w-[65ch] text-base text-[var(--color-ink-secondary)]">
          {lang === 'fil'
            ? 'Pindutin ang "Tingnan ang Detalye" sa anumang pakete upang mabasa ang sakop at hakbang sa mismong pahina nang hindi nagbubukas ng bagong tab.'
            : 'Select Quick View on any package to inspect coverage, eligibility, and hospital steps right here without leaving the page.'}
        </p>
      </header>

      {/* 2-Column Grid matching BENEFITS.png wireframe */}
      <section aria-label="Benefit Packages" className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {benefitPackages.map((pkg) => (
          <article
            key={pkg.id}
            className="flex flex-col justify-between overflow-hidden rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
          >
            <div className="space-y-3 p-6">
              <h2 className="text-lg font-bold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                {t(pkg.title)}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(pkg.summary)}
              </p>
            </div>
            <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas)] px-6 py-3">
              <button
                type="button"
                onClick={() => openQuickView(pkg.quickView)}
                className="pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-2 text-base font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                <span>{t(uiText.quickView)}</span>
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
