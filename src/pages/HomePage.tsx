import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '../components/ui/Icons';
import { InfoCarousel } from '../components/ui/InfoCarousel';
import { StartWizard } from '../components/ui/StartWizard';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { homeHero, homeInfoCards, homeShortcutPills } from '../data/home';

export function HomePage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div>
      {/* Full-Bleed Deep Pine Hero Seamlessly Flowing From Navbar */}
      <section className="bg-[linear-gradient(180deg,#00291C_0%,#04442F_36%,#055238_100%)] text-white shadow-[0_12px_36px_rgba(0,41,28,0.18)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-6">
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
              <span className="text-[var(--color-accent-gold)]">YAKAP:</span> Yaman ng Kalusugan Program
            </h1>

            <p className="max-w-[54ch] text-base leading-relaxed text-[var(--color-on-pine-muted)] sm:text-lg">
              {t(homeHero.subtitle)}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => openQuickView(homeHero.quickView)}
                className="btn-gold focus-on-gold inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-base font-extrabold"
              >
                <span>{lang === 'fil' ? 'Tuklasin ang YAKAP' : 'Explore YAKAP'}</span>
                <ChevronRightIcon className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/95">
                <Link
                  to="/benefits"
                  className="focus-on-dark inline-flex min-h-[44px] items-center px-2 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Benepisyo' : 'Benefits'}
                </Link>
                <span aria-hidden="true" className="text-white/50">
                  •
                </span>
                <Link
                  to="/members"
                  className="focus-on-dark inline-flex min-h-[44px] items-center px-2 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Gabay sa Senior 60+' : 'Senior 60+ Guide'}
                </Link>
                <span aria-hidden="true" className="text-white/50">
                  •
                </span>
                <a
                  href="#wizard-heading"
                  className="focus-on-dark inline-flex min-h-[44px] items-center px-2 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Saan Magsisimula' : 'Where to Start'}
                </a>
              </div>
            </div>
          </div>

          {/* Right Floating Framed Official YAKAP Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[22px] bg-white p-2.5 shadow-[0_26px_64px_rgba(0,0,0,0.36)]">
              <img
                src="assets/images/philhealth-yakap-banner.png"
                alt="Sa Bagong Pilipinas, malayo ako sa sakit. PhilHealth YAKAP."
                width={821}
                height={449}
                fetchPriority="high"
                className="h-auto w-full rounded-[16px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Spacious Borderless Light Canvas Below the Fold */}
      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <InfoCarousel />

        <StartWizard />

        {/* 2 Info Cards */}
        <section aria-label="Essential Member Guides" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {homeInfoCards.map((card) => (
            <article
              key={card.id}
              className="card-elevated card-elevated-interactive flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
            >
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold leading-snug text-[var(--color-ink-primary)]">
                  {t(card.title)}
                </h2>
                <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(card.summary)}
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => openQuickView(card.quickView)}
                  className="btn-emerald inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold"
                >
                  <span>{t(card.actionLabel)}</span>
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </section>

        {/* 3 Direct Program Shortcuts (Tactile Pill Cards) */}
        <section aria-label="Direct Program Shortcuts" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {homeShortcutPills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => openQuickView(pill.quickView)}
              className="btn-surface flex min-h-[68px] flex-col items-center justify-center rounded-full px-6 py-3 text-center"
            >
              <span className="text-base font-extrabold text-[var(--color-ink-primary)]">{t(pill.title)}</span>
              {pill.subtitle ? (
                <span className="text-xs font-bold text-[var(--color-brand-primary)]">
                  {t(pill.subtitle)}
                </span>
              ) : null}
            </button>
          ))}
        </section>
      </div>
    </div>
  );
}
