import { Link } from 'react-router-dom';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
import { ExternalLinkIcon } from '../components/ui/Icons';
import { InfoCarousel } from '../components/ui/InfoCarousel';
import { StartWizard } from '../components/ui/StartWizard';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import {
  homeHero,
  homeOfficialSeals,
  homePartnerCards,
  homeQuickAccessCards,
  homeShortcutPills,
} from '../data/home';
import { uiText } from '../data/i18n';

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

            {/* Standalone Flat Action Row CTA (Hairline divider, full-width of column, zero capsule) */}
            <div className="space-y-3 pt-1">
              <ActionRowButton onClick={() => openQuickView(homeHero.quickView)} tone="on-dark">
                {t(homeHero.exploreCta)}
              </ActionRowButton>

              <nav
                aria-label={lang === 'fil' ? 'Mga link ng YAKAP' : 'YAKAP Quick Links'}
                className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/95"
              >
                <Link
                  to="/benefits"
                  className="focus-on-dark inline-flex min-h-[44px] items-center px-2 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Benepisyo' : 'Benefits'}
                </Link>
                <span aria-hidden="true" className="text-white/50">
                  •
                </span>
                <button
                  type="button"
                  onClick={() => openQuickView(homeHero.processQuickView)}
                  className="focus-on-dark inline-flex min-h-[44px] items-center bg-transparent px-2 text-sm font-semibold text-white/95 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Proseso' : 'Process'}
                </button>
                <span aria-hidden="true" className="text-white/50">
                  •
                </span>
                <button
                  type="button"
                  onClick={() => openQuickView(homeHero.otherInfoQuickView)}
                  className="focus-on-dark inline-flex min-h-[44px] items-center bg-transparent px-2 text-sm font-semibold text-white/95 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Iba Pang Impormasyon' : 'Other Info'}
                </button>
              </nav>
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

      {/* Spacious Light Canvas Below the Fold */}
      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <InfoCarousel />

        {/* Two Quick-Access Cards: PhilHealth Directory & PhilHealth Member Portal */}
        <section aria-labelledby="home-quick-access-heading" className="space-y-4">
          <h2 id="home-quick-access-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)]">
            {lang === 'fil' ? 'Mabilisang Serbisyo para sa Miyembro' : 'Quick Access for Members'}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {homeQuickAccessCards.map((card) => (
              <article
                key={card.id}
                className="card-elevated card-elevated-interactive action-card rounded-[24px]"
              >
                <div className="action-card__body space-y-4 p-6 sm:p-7">
                  {card.imageSrc ? (
                    <div className="overflow-hidden rounded-[14px] bg-[var(--color-canvas)] p-2">
                      <img
                        src={card.imageSrc}
                        alt={card.imageAlt ? t(card.imageAlt) : t(card.title)}
                        width={card.imageWidth ?? 640}
                        height={card.imageHeight ?? 348}
                        loading="lazy"
                        className="h-44 w-full rounded-[10px] object-contain"
                      />
                    </div>
                  ) : null}
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold leading-snug text-[var(--color-ink-primary)]">
                      {t(card.title)}
                    </h3>
                    <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
                      {t(card.summary)}
                    </p>
                    {card.bullets ? (
                      <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--color-ink-primary)]">
                        {card.bullets.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-primary)]"
                            />
                            <span>{t(b)}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
                {card.officialUrl ? (
                  <ActionRowGroup>
                    <ActionRowButton onClick={() => openQuickView(card.quickView)} tone="secondary">
                      {t(uiText.quickView)}
                    </ActionRowButton>
                    <ActionRowButton href={card.officialUrl} external tone="primary">
                      {t(card.actionLabel)}
                    </ActionRowButton>
                  </ActionRowGroup>
                ) : (
                  <ActionRowButton onClick={() => openQuickView(card.quickView)} tone="primary">
                    {t(card.actionLabel)}
                  </ActionRowButton>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Two Partner Cards: EMR Service Providers & PhilHealth-HMO/PHI Complementation */}
        <section aria-labelledby="home-partner-programs-heading" className="space-y-4">
          <h2 id="home-partner-programs-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)]">
            {lang === 'fil' ? 'Mga Programa para sa Katuwang at Serbisyong Pangkalusugan' : 'Health Systems & Benefit Complementation'}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {homePartnerCards.map((card) => (
              <article
                key={card.id}
                className="card-elevated card-elevated-interactive action-card rounded-[24px]"
              >
                <div className="action-card__body space-y-4 p-6 sm:p-7">
                  {card.imageSrc ? (
                    <div className="overflow-hidden rounded-[14px] bg-[var(--color-canvas)] p-2">
                      <img
                        src={card.imageSrc}
                        alt={card.imageAlt ? t(card.imageAlt) : t(card.title)}
                        width={card.imageWidth ?? 640}
                        height={card.imageHeight ?? 348}
                        loading="lazy"
                        className="h-44 w-full rounded-[10px] object-contain"
                      />
                    </div>
                  ) : null}
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold leading-snug text-[var(--color-ink-primary)]">
                      {t(card.title)}
                    </h3>
                    <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
                      {t(card.summary)}
                    </p>
                  </div>
                </div>
                {card.routeTo ? (
                  <ActionRowGroup>
                    <ActionRowButton onClick={() => openQuickView(card.quickView)} tone="secondary">
                      {t(uiText.quickView)}
                    </ActionRowButton>
                    <ActionRowButton to={card.routeTo} tone="primary">
                      {t(card.actionLabel)}
                    </ActionRowButton>
                  </ActionRowGroup>
                ) : (
                  <ActionRowButton onClick={() => openQuickView(card.quickView)} tone="primary">
                    {t(card.actionLabel)}
                  </ActionRowButton>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Preserved Interactive Member Guidance Wizard */}
        <StartWizard />

        {/* Banner Row: NHDR, Ease of Doing Business, Unclaimed Refunds, Gender and Development */}
        <section aria-labelledby="home-banners-heading" className="space-y-4">
          <h2 id="home-banners-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)]">
            {lang === 'fil' ? 'Mga Espesyal na Programa at Abiso' : 'Special Programs & Public Notices'}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeShortcutPills.map((item) => (
              <article
                key={item.id}
                className="card-elevated card-elevated-interactive action-card rounded-[22px]"
              >
                <div className="action-card__body flex flex-col space-y-3 p-5">
                  {item.imageSrc ? (
                    <div className="overflow-hidden rounded-[12px] bg-[var(--color-canvas)] p-1.5">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt ? t(item.imageAlt) : t(item.title)}
                        width={item.imageWidth ?? 530}
                        height={item.imageHeight ?? 200}
                        loading="lazy"
                        className="h-24 w-full rounded-[8px] object-contain"
                      />
                    </div>
                  ) : null}
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                      {t(item.title)}
                    </h3>
                    {item.subtitle ? (
                      <p className="text-sm font-medium text-[var(--color-ink-secondary)]">
                        {t(item.subtitle)}
                      </p>
                    ) : null}
                  </div>
                </div>
                <ActionRowButton onClick={() => openQuickView(item.quickView)} tone="primary">
                  {t(uiText.quickView)}
                </ActionRowButton>
              </article>
            ))}
          </div>
        </section>

        {/* Official Government Seals Row */}
        <section
          aria-labelledby="home-seals-heading"
          className="card-elevated rounded-[24px] p-6 sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 id="home-seals-heading" className="text-xl font-extrabold text-[var(--color-ink-primary)]">
              {lang === 'fil' ? 'Mga Opisyal na Selyo ng Pamahalaan at Proteksyon ng Datos' : 'Official Transparency & Governance Seals'}
            </h2>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {homeOfficialSeals.map((seal) => (
              <li key={seal.id}>
                <a
                  href={seal.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable flex h-full min-h-[44px] flex-col items-center justify-between gap-3 rounded-[16px] bg-[var(--color-canvas)] p-4 text-center shadow-xs transition-colors hover:bg-[var(--color-brand-surface)]"
                >
                  <img
                    src={seal.imageSrc}
                    alt={t(seal.imageAlt)}
                    width={seal.imageWidth}
                    height={seal.imageHeight}
                    loading="lazy"
                    className="h-24 w-auto object-contain"
                  />
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-brand-primary)]">
                    <span>{t(seal.title)}</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
