import { Link } from 'react-router-dom';
import { InfoCarousel } from '../components/ui/InfoCarousel';
import { StartWizard } from '../components/ui/StartWizard';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { homeHero, homeInfoCards, homeShortcutPills } from '../data/home';

export function HomePage() {
  const { t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div className="space-y-10">
      {/* Section 1: YAKAP Hero + Guided Wizard */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] lg:col-span-7">
          <div className="border-b border-[var(--color-border-subtle)] bg-white">
            <img
              src="assets/images/philhealth-yakap-banner.png"
              alt="Sa Bagong Pilipinas, malayo ako sa sakit. PhilHealth YAKAP."
              width={821}
              height={449}
              fetchPriority="high"
              className="h-auto w-full object-contain"
            />
          </div>
          <div className="space-y-4 p-5 sm:p-6">
            <h1 className="text-2xl font-bold leading-tight text-[var(--color-ink-primary)] sm:text-3xl">
              {t(homeHero.title)}
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {t(homeHero.subtitle)}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => openQuickView(homeHero.quickView)}
                className="pressable inline-flex min-h-[44px] items-center rounded-[10px] bg-[var(--color-brand-primary)] px-5 py-2.5 text-base font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                {t(homeHero.primaryCta)}
              </button>
              <Link
                to="/members"
                className="pressable inline-flex min-h-[44px] items-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-surface)] px-5 py-2.5 text-base font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
              >
                {t(homeHero.secondaryCta)}
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <StartWizard />
        </div>
      </section>

      {/* Section 2: Manual Highlight Carousel */}
      <InfoCarousel />

      {/* Section 3: 2 Info Cards (Matches HOME PAGE.png wireframe) */}
      <section aria-label="Essential Member Guides" className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {homeInfoCards.map((card) => (
          <article
            key={card.id}
            className="flex flex-col justify-between rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6"
          >
            <div className="space-y-3">
              <h2 className="text-xl font-bold leading-snug text-[var(--color-ink-primary)]">
                {t(card.title)}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(card.summary)}
              </p>
            </div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => openQuickView(card.quickView)}
                className="pressable inline-flex min-h-[44px] items-center rounded-[10px] border border-[var(--color-brand-primary)] bg-[var(--color-brand-surface)] px-4 py-2 text-sm font-bold text-[var(--color-brand-primary-hover)] hover:bg-[var(--color-brand-primary)] hover:text-white"
              >
                {t(card.actionLabel)}
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Section 4: 3 Bottom Shortcut Pills (NHDR, PhilHealth Steps, Unclaimed Refunds) */}
      <section aria-label="Direct Program Shortcuts" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {homeShortcutPills.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => openQuickView(pill.quickView)}
            className="pressable flex min-h-[56px] flex-col items-center justify-center rounded-full border border-[var(--color-border-control)] bg-[var(--color-surface)] px-6 py-3 text-center hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
          >
            <span className="text-base font-bold text-[var(--color-ink-primary)]">{t(pill.title)}</span>
            {pill.subtitle ? (
              <span className="text-xs font-semibold text-[var(--color-brand-primary)]">
                {t(pill.subtitle)}
              </span>
            ) : null}
          </button>
        ))}
      </section>
    </div>
  );
}
