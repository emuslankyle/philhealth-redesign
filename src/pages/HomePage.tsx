import { Link } from 'react-router-dom';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
import { ArrowRightIcon } from '../components/ui/Icons';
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
import type { HomeInfoCard } from '../data/types';

function HomeFeatureCard({ card }: { card: HomeInfoCard }) {
  const { t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <article className="relative flex flex-col rounded-[24px] bg-[linear-gradient(180deg,#1D5B42_0%,#154935_100%)] text-white shadow-[0_14px_34px_rgba(0,41,28,0.16)]">
      {card.imageSrc ? (
        <div className="-mt-10 mx-auto w-[84%] max-w-[360px]">
          <button
            type="button"
            onClick={() => openQuickView(card.quickView)}
            aria-label={`${t(card.title)} — ${t(uiText.quickView)}`}
            className="focus-on-dark pressable block w-full overflow-hidden rounded-[22px] border border-[#0B1F17]/65 bg-[radial-gradient(circle_at_center,#FFFFFF_45%,#E0F5E7_100%)] p-3 shadow-[0_10px_24px_rgba(0,41,28,0.18)] transition-transform hover:-translate-y-0.5"
          >
            <img
              src={card.imageSrc}
              alt={card.imageAlt ? t(card.imageAlt) : t(card.title)}
              width={card.imageWidth ?? 640}
              height={card.imageHeight ?? 348}
              loading="lazy"
              className="h-40 w-full rounded-[12px] object-contain sm:h-44"
            />
          </button>
        </div>
      ) : null}

      <div className="flex-1 space-y-3 px-6 pb-6 pt-5 sm:px-7">
        <h3 className="text-xl font-extrabold leading-snug text-white">
          {t(card.title)}
        </h3>
        <p className="max-w-[65ch] text-base leading-relaxed text-[#E8F3ED]">
          {t(card.summary)}
        </p>
        {card.bullets ? (
          <ul className="space-y-1.5 text-sm leading-relaxed text-white/95">
            {card.bullets.map((b, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-gold)]"
                />
                <span>{t(b)}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-b-[24px]">
        {card.routeTo ? (
          <ActionRowGroup>
            <ActionRowButton onClick={() => openQuickView(card.quickView)} tone="on-dark-muted">
              {t(uiText.quickView)}
            </ActionRowButton>
            <ActionRowButton to={card.routeTo} tone="on-dark">
              {t(card.actionLabel)}
            </ActionRowButton>
          </ActionRowGroup>
        ) : card.officialUrl ? (
          <ActionRowGroup>
            <ActionRowButton onClick={() => openQuickView(card.quickView)} tone="on-dark-muted">
              {t(uiText.quickView)}
            </ActionRowButton>
            <ActionRowButton href={card.officialUrl} external tone="on-dark">
              {t(card.actionLabel)}
            </ActionRowButton>
          </ActionRowGroup>
        ) : (
          <ActionRowButton onClick={() => openQuickView(card.quickView)} tone="on-dark">
            {t(card.actionLabel)}
          </ActionRowButton>
        )}
      </div>
    </article>
  );
}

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

            {/* Gold Pill Explore YAKAP CTA + Inline Quick Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <button
                type="button"
                onClick={() => openQuickView(homeHero.quickView)}
                className="btn-gold focus-on-gold group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-7 py-3 text-base font-extrabold text-[var(--color-ink-primary)]"
              >
                <span>{t(homeHero.exploreCta)}</span>
                <ArrowRightIcon className="h-5 w-5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
              </button>

              <nav
                aria-label={lang === 'fil' ? 'Mga link ng YAKAP' : 'YAKAP Quick Links'}
                className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-white/95"
              >
                <Link
                  to="/benefits"
                  className="focus-on-dark inline-flex min-h-[44px] items-center px-1.5 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Benepisyo' : 'Benefits'}
                </Link>
                <span aria-hidden="true" className="text-white/60">
                  •
                </span>
                <button
                  type="button"
                  onClick={() => openQuickView(homeHero.processQuickView)}
                  className="focus-on-dark inline-flex min-h-[44px] items-center bg-transparent px-1.5 text-sm font-bold text-white/95 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Proseso' : 'Process'}
                </button>
                <span aria-hidden="true" className="text-white/60">
                  •
                </span>
                <button
                  type="button"
                  onClick={() => openQuickView(homeHero.otherInfoQuickView)}
                  className="focus-on-dark inline-flex min-h-[44px] items-center bg-transparent px-1.5 text-sm font-bold text-white/95 hover:text-[var(--color-accent-gold)] hover:underline"
                >
                  {lang === 'fil' ? 'Iba Pang Impormasyon' : 'Other Info'}
                </button>
              </nav>
            </div>
          </div>

          {/* Right Floating Framed Official YAKAP Visual — Picture acts as button to open Quick View */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => openQuickView(homeHero.quickView)}
              aria-label={`${t(homeHero.title)} — ${t(uiText.quickView)}`}
              className="focus-on-dark pressable block w-full overflow-hidden rounded-[22px] bg-white p-2.5 shadow-[0_26px_64px_rgba(0,0,0,0.36)] transition-transform hover:-translate-y-0.5"
            >
              <img
                src="assets/images/philhealth-yakap-banner.png"
                alt="Sa Bagong Pilipinas, malayo ako sa sakit. PhilHealth YAKAP."
                width={821}
                height={449}
                fetchPriority="high"
                className="h-auto w-full rounded-[16px] object-contain"
              />
            </button>
          </div>
        </div>
      </section>

      {/* Spacious Light Canvas Below the Fold */}
      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <InfoCarousel />

        {/* Two Quick-Access Cards: PhilHealth Directory & PhilHealth Member Portal */}
        <section aria-labelledby="home-quick-access-heading" className="space-y-6">
          <h2 id="home-quick-access-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)]">
            {lang === 'fil' ? 'Mabilisang Serbisyo para sa Miyembro' : 'Quick Access for Members'}
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 pt-10 md:grid-cols-2">
            {homeQuickAccessCards.map((card) => (
              <HomeFeatureCard key={card.id} card={card} />
            ))}
          </div>
        </section>

        {/* Two Partner Cards: EMR Service Providers & PhilHealth-HMO/PHI Complementation */}
        <section aria-labelledby="home-partner-programs-heading" className="space-y-6">
          <h2 id="home-partner-programs-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)]">
            {lang === 'fil' ? 'Mga Programa para sa Katuwang at Serbisyong Pangkalusugan' : 'Health Systems & Benefit Complementation'}
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 pt-10 md:grid-cols-2">
            {homePartnerCards.map((card) => (
              <HomeFeatureCard key={card.id} card={card} />
            ))}
          </div>
        </section>

        {/* Preserved Interactive Member Guidance Wizard */}
        <StartWizard />

        {/* Banner Row: NHDR, Ease of Doing Business, Unclaimed Refunds, Gender and Development (Logo-only clickable buttons) */}
        <section aria-labelledby="home-banners-heading">
          <h2 id="home-banners-heading" className="sr-only">
            {lang === 'fil' ? 'Mga Espesyal na Programa at Abiso' : 'Special Programs & Public Notices'}
          </h2>
          <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeShortcutPills.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openQuickView(item.quickView)}
                aria-label={`${t(item.title)} — ${t(uiText.quickView)}`}
                title={t(item.title)}
                className="pressable block w-full overflow-hidden rounded-[4px] bg-white shadow-[0_6px_18px_rgba(0,41,28,0.12)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,41,28,0.18)]"
              >
                {item.imageSrc ? (
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt ? t(item.imageAlt) : t(item.title)}
                    width={item.imageWidth ?? 530}
                    height={item.imageHeight ?? 200}
                    loading="lazy"
                    className="h-auto w-full object-contain"
                  />
                ) : null}
              </button>
            ))}
          </div>
        </section>

        {/* Official Government Seals — Plain base, zero boxes, 3-on-top + 1-centered-below formation */}
        <section aria-labelledby="home-seals-heading" className="pt-2">
          <h2 id="home-seals-heading" className="sr-only">
            {lang === 'fil' ? 'Mga Opisyal na Selyo ng Pamahalaan at Proteksyon ng Datos' : 'Official Transparency & Governance Seals'}
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {homeOfficialSeals.slice(0, 3).map((seal) => (
              <li key={seal.id}>
                <a
                  href={seal.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t(seal.title)} (${lang === 'fil' ? 'magbubukas sa bagong tab' : 'opens in a new tab'})`}
                  title={t(seal.title)}
                  className="pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full p-1 transition-transform duration-150 motion-safe:hover:scale-105"
                >
                  <img
                    src={seal.imageSrc}
                    alt={t(seal.imageAlt)}
                    width={seal.imageWidth}
                    height={seal.imageHeight}
                    loading="lazy"
                    className="h-20 w-auto object-contain sm:h-24"
                  />
                </a>
              </li>
            ))}
          </ul>
          {homeOfficialSeals[3] ? (
            <div className="mt-4 flex justify-center">
              <a
                href={homeOfficialSeals[3].officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t(homeOfficialSeals[3].title)} (${lang === 'fil' ? 'magbubukas sa bagong tab' : 'opens in a new tab'})`}
                title={t(homeOfficialSeals[3].title)}
                className="pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] p-1 transition-transform duration-150 motion-safe:hover:scale-105"
              >
                <img
                  src={homeOfficialSeals[3].imageSrc}
                  alt={t(homeOfficialSeals[3].imageAlt)}
                  width={homeOfficialSeals[3].imageWidth}
                  height={homeOfficialSeals[3].imageHeight}
                  loading="lazy"
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </a>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
