import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton, ActionRowStack } from '../components/ui/ActionRowButton';
import { ExternalLinkIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import {
  aboutHistory,
  affiliationSeals,
  agencyInfoPills,
  contactDetails,
  enablingLaws,
  governancePills,
  publicationCards,
} from '../data/aboutUs';
import { uiText } from '../data/i18n';

function toTelHref(localNumber: string): string {
  const digits = localNumber.replace(/\D/g, '');
  return digits.startsWith('0') ? `tel:+63${digits.slice(1)}` : `tel:+63${digits}`;
}

export function AboutUsPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const leftLaws = enablingLaws.slice(0, 6);
  const rightLaws = enablingLaws.slice(6);

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'About Us', fil: 'Ukol sa Amin' } },
        ]}
        title={t(aboutHistory.heading)}
        subtitle={
          lang === 'fil'
            ? 'Kasaysayan mula sa MARIA Project, mga kaanib na samahan, 24/7 hotline, at mga opisyal na batas ng PhilHealth.'
            : 'History from the 1960s MARIA Project, official affiliations, 24/7 Action Center contact details, publications, and enabling laws.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Top Split: Institutional Logo + MARIA Project History + Affiliations */}
        <section className="card-elevated grid grid-cols-1 items-center gap-6 rounded-[24px] p-6 lg:grid-cols-12">
          <div className="flex items-center justify-center rounded-[18px] bg-[var(--color-canvas)] p-8 lg:col-span-5">
            <img
              src="assets/logos/philhealth-official-logo.png"
              alt="Philippine Health Insurance Corporation Official Emblem"
              width={4000}
              height={1464}
              className="h-auto max-h-40 w-full object-contain"
            />
          </div>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-xl font-extrabold text-[var(--color-ink-primary)]">
              {lang === 'fil' ? 'Kasaysayan' : 'History'}
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-primary)]">
              {t(aboutHistory.mariaParagraph)}
            </p>
            <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {t(aboutHistory.mariaContinuation)}
            </p>

            {/* 3 Clickable Official Affiliation Seals */}
            <div className="pt-2">
              <h3 className="mb-3 text-sm font-bold text-[var(--color-ink-primary)]">
                {lang === 'fil' ? 'Mga Kaanib na Samahan:' : 'Affiliation:'}
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {affiliationSeals.map((seal) => (
                  <a
                    key={seal.id}
                    href={seal.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      lang === 'fil'
                        ? `${seal.shortName}: ${t(seal.fullName)} (magbubukas sa bagong tab)`
                        : `${seal.shortName}: ${t(seal.fullName)} (opens in new tab)`
                    }
                    className="group pressable flex min-h-[44px] items-center gap-3 rounded-[14px] bg-[var(--color-canvas)] px-3.5 py-2.5 shadow-xs ring-1 ring-[var(--color-border-subtle)] transition-all hover:bg-[var(--color-brand-surface)] hover:shadow-sm hover:ring-[var(--color-brand-primary)]/40"
                  >
                    <img
                      src={seal.logoPath}
                      alt=""
                      width={seal.width}
                      height={seal.height}
                      loading="lazy"
                      className="h-[50px] w-[50px] shrink-0 rounded-[8px] bg-white object-contain"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--color-ink-primary)] group-hover:text-[var(--color-brand-primary)]">
                        <span>{seal.shortName}</span>
                        <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-brand-primary)]" />
                      </span>
                      <p className="text-xs leading-snug text-[var(--color-ink-secondary)]">{t(seal.fullName)}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7 Agency Info Links (Hairline-divided ActionRow card matching 94875c2) */}
        <section aria-labelledby="agency-info-heading" className="card-elevated overflow-hidden rounded-[24px]">
          <div className="px-6 py-5">
            <h2 id="agency-info-heading" className="text-xl font-extrabold text-[var(--color-ink-primary)]">
              {lang === 'fil' ? 'Impormasyon ng Ahensya' : 'Agency Profile & Governance'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {agencyInfoPills.map((pill, idx) => (
              <ActionRowButton
                key={pill.id}
                onClick={() => openQuickView(pill.quickView)}
                tone="primary"
                className={`${idx % 2 === 1 ? 'sm:border-l sm:border-l-[var(--color-border-subtle)] lg:border-l-0' : ''} ${
                  idx % 3 !== 0 ? 'lg:border-l lg:border-l-[var(--color-border-subtle)]' : ''
                }`}
              >
                {t(pill.title)}
              </ActionRowButton>
            ))}
          </div>
        </section>

        {/* Hotlines + Connect With Us Block */}
        <section className="card-elevated grid grid-cols-1 overflow-hidden rounded-[24px] lg:grid-cols-12">
          <div className="space-y-4 p-6 lg:col-span-7">
            <div>
              <h2 className="tabular-nums text-xl font-extrabold text-[var(--color-ink-primary)]">
                {lang === 'fil' ? 'Hotline, 24/7 kasama ang Sabado, Linggo, at mga holiday:' : 'Hotline, 24/7 including weekends and holidays:'}{' '}
                <a href="tel:+63286622588" className="text-[var(--color-brand-primary)] underline">
                  {contactDetails.newHotline}
                </a>
              </h2>
              <p className="mt-1 text-sm font-semibold text-[var(--color-ink-secondary)]">
                {t(contactDetails.hotlineHours)}
              </p>
            </div>

            <div className="space-y-1.5 text-base text-[var(--color-ink-primary)]">
              <h3 className="font-bold">
                {lang === 'fil' ? 'Tawag at Text (Call and text)' : 'Call and text'}
              </h3>
              <p className="tabular-nums">
                <span className="font-bold">Smart: </span>
                {contactDetails.smartNumbers.map((num, idx) => (
                  <span key={num}>
                    {idx > 0 ? ', ' : ''}
                    <a href={toTelHref(num)} className="text-[var(--color-brand-primary)] underline">
                      {num}
                    </a>
                  </span>
                ))}
              </p>
              <p className="tabular-nums">
                <span className="font-bold">Globe: </span>
                {contactDetails.globeNumbers.map((num, idx) => (
                  <span key={num}>
                    {idx > 0 ? ', ' : ''}
                    <a href={toTelHref(num)} className="text-[var(--color-brand-primary)] underline">
                      {num}
                    </a>
                  </span>
                ))}
              </p>
            </div>

            <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {t(contactDetails.callbackSchedule)}
            </p>

            <p className="text-base font-bold text-[var(--color-ink-primary)]">{contactDetails.address}</p>
          </div>

          <div className="action-card border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas)] lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="action-card__body p-6">
              <h3 className="text-lg font-extrabold text-[var(--color-ink-primary)]">
                {lang === 'fil' ? 'Makipag-ugnayan sa amin:' : 'Connect with us:'}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                {lang === 'fil'
                  ? 'Direktang email o opisyal na social channels ng PhilHealth.'
                  : 'Direct support email or verified social media channels.'}
              </p>
            </div>
            <ActionRowStack>
              <ActionRowButton href={`mailto:${contactDetails.email}`} external={false} tone="primary">
                {contactDetails.email}
              </ActionRowButton>
              <ActionRowButton href="https://www.facebook.com/PhilHealthofficial/" external tone="secondary">
                {`Facebook: ${contactDetails.facebookHandle}`}
              </ActionRowButton>
              <ActionRowButton href="https://x.com/teamphilhealth" external tone="secondary">
                {`X: @${contactDetails.xHandle}`}
              </ActionRowButton>
            </ActionRowStack>
          </div>
        </section>

        {/* Resources: 3 Publication Cards + 3 Flat ActionRow Stack Links */}
        <section aria-labelledby="resources-heading" className="space-y-5">
          <h2 id="resources-heading" className="text-2xl font-extrabold text-[var(--color-ink-primary)]">
            {lang === 'fil' ? 'Mga Publikasyon at Sanggunian' : 'Publications & Institutional Resources'}
          </h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-8">
              {publicationCards.map((pub) => (
                <article
                  key={pub.id}
                  className="card-elevated card-elevated-interactive action-card rounded-[24px]"
                >
                  <div className="action-card__body flex flex-col space-y-3 p-5">
                    <div className="flex h-40 items-center justify-center overflow-hidden rounded-[14px] bg-[var(--color-canvas)] p-2">
                      <img
                        src={pub.imageSrc}
                        alt={t(pub.imageAlt)}
                        width={pub.imageWidth}
                        height={pub.imageHeight}
                        loading="lazy"
                        className="h-full w-auto rounded-[8px] object-contain"
                      />
                    </div>
                    <h3 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                      {t(pub.title)}
                    </h3>
                    {pub.subtitle ? (
                      <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                        {t(pub.subtitle)}
                      </p>
                    ) : null}
                  </div>
                  <ActionRowButton onClick={() => openQuickView(pub.quickView)} tone="primary">
                    {t(uiText.quickView)}
                  </ActionRowButton>
                </article>
              ))}
            </div>

            <div className="card-elevated action-card rounded-[24px] lg:col-span-4">
              <div className="action-card__body p-6">
                <h3 className="text-base font-extrabold text-[var(--color-ink-primary)]">
                  {lang === 'fil' ? 'Mga Ulat at Abiso' : 'Reports & Notices'}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {lang === 'fil'
                    ? 'I-access ang opisyal na istatistika, plano sa pagbili, at abiso sa privacy.'
                    : 'Inspect official membership statistics, annual procurement plans, and privacy notices.'}
                </p>
              </div>
              <ActionRowStack>
                {governancePills.map((pill) => (
                  <ActionRowButton
                    key={pill.id}
                    onClick={() => openQuickView(pill.quickView)}
                    tone="primary"
                  >
                    {t(pill.title)}
                  </ActionRowButton>
                ))}
              </ActionRowStack>
            </div>
          </div>
        </section>

        {/* Enabling Laws & Regulations: Two Columns of Clean Left-Aligned Links */}
        <section aria-labelledby="laws-heading" className="card-elevated overflow-hidden rounded-[24px]">
          <div className="border-b border-[var(--color-border-subtle)] px-6 py-5 sm:px-8">
            <h2 id="laws-heading" className="text-xl font-extrabold text-[var(--color-ink-primary)]">
              {lang === 'fil' ? 'Mga Batas at Alituntunin sa Pagpapatupad' : 'Laws and Regulations'}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 p-6 sm:p-8 md:grid-cols-2">
            {[leftLaws, rightLaws].map((col, colIdx) => (
              <ul key={colIdx} className="space-y-2 text-left">
                {col.map((law) => (
                  <li key={law.id}>
                    <a
                      href={law.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-start gap-2 rounded-[10px] px-3 py-2 text-left text-base font-normal leading-relaxed text-[var(--color-brand-primary)] underline underline-offset-4 hover:bg-[var(--color-brand-surface)] hover:text-[var(--color-brand-pine)]"
                    >
                      <span>{t(law.title)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
