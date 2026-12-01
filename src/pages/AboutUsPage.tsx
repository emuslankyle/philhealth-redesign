import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton, ActionRowStack } from '../components/ui/ActionRowButton';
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

  return (
    <div>
      <PageHeroBanner
        title={t(aboutHistory.heading)}
        subtitle={
          lang === 'fil'
            ? 'Kasaysayan ng MARIA Project, mga opisyal na hotline, pamamahala, at mga batas na nagtatag sa PhilHealth.'
            : 'History from the 1960s MARIA Project, official 24/7 Action Center hotlines, governance, and enabling laws.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Top Split: Institutional Picture + MARIA Project History + Affiliations */}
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
            <p className="text-base leading-relaxed text-[var(--color-ink-primary)]">
              {t(aboutHistory.mariaParagraph)}
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {t(aboutHistory.mariaContinuation)}
            </p>

            {/* 3 Official Affiliation Seals (Native 50x50 untouched) */}
            <div className="pt-2">
              <h2 className="mb-3 text-sm font-bold text-[var(--color-ink-primary)]">
                {lang === 'fil' ? 'Mga Kaanib na Samahan:' : 'Affiliation:'}
              </h2>
              <div className="flex flex-wrap gap-3">
                {affiliationSeals.map((seal) => (
                  <div
                    key={seal.id}
                    className="flex items-center gap-2.5 rounded-[14px] bg-[var(--color-canvas)] px-3.5 py-2.5 shadow-xs"
                  >
                    <img
                      src={seal.logoPath}
                      alt={t(seal.fullName)}
                      width={50}
                      height={50}
                      className="h-[50px] w-[50px] shrink-0 rounded-md bg-white object-contain"
                    />
                    <div>
                      <p className="text-sm font-bold text-[var(--color-ink-primary)]">{seal.shortName}</p>
                      <p className="max-w-[18ch] text-xs text-[var(--color-ink-secondary)]">{t(seal.fullName)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7 Agency Info Sections (Unified Flat Action Rows in Multi-Column Card) */}
        <section aria-label="Agency Information" className="card-elevated overflow-hidden rounded-[24px]">
          <div className="px-6 py-4">
            <h2 className="text-lg font-extrabold text-[var(--color-ink-primary)]">
              {lang === 'fil' ? 'Impormasyon ng Ahensya' : 'Agency Information'}
            </h2>
          </div>
          <ActionRowStack>
            {agencyInfoPills.map((pill) => (
              <ActionRowButton key={pill.id} onClick={() => openQuickView(pill.quickView)} tone="secondary">
                {t(pill.title)}
              </ActionRowButton>
            ))}
          </ActionRowStack>
        </section>

        {/* Hotlines + Pasig Address + Email/Social */}
        <section className="card-elevated grid grid-cols-1 overflow-hidden rounded-[24px] lg:grid-cols-12">
          <div className="space-y-4 p-6 lg:col-span-7">
            <div>
              <h2 className="tabular-nums text-xl font-extrabold text-[var(--color-ink-primary)]">
                {lang === 'fil' ? 'Bagong Hotline:' : 'New Hotline:'}{' '}
                <a href="tel:+63286622588" className="text-[var(--color-brand-primary)] underline">
                  {contactDetails.newHotline}
                </a>
              </h2>
              <p className="text-sm font-semibold text-[var(--color-ink-secondary)]">
                {t(contactDetails.hotlineHours)}
              </p>
            </div>

            <div className="space-y-1 text-base text-[var(--color-ink-primary)]">
              <p className="font-bold">
                {lang === 'fil' ? 'Mobile Hotlines Tawag at Text (24/7)' : 'Mobile Hotlines Call and text (24/7)'}
              </p>
              <p className="tabular-nums">
                Smart:{' '}
                {contactDetails.smartNumbers.map((num, idx) => (
                  <span key={num}>
                    {idx > 0 ? '; ' : ''}
                    <a href={toTelHref(num)} className="text-[var(--color-brand-primary)] underline">
                      {num}
                    </a>
                  </span>
                ))}
              </p>
              <p className="tabular-nums">
                Globe:{' '}
                {contactDetails.globeNumbers.map((num, idx) => (
                  <span key={num}>
                    {idx > 0 ? '; ' : ''}
                    <a href={toTelHref(num)} className="text-[var(--color-brand-primary)] underline">
                      {num}
                    </a>
                  </span>
                ))}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {t(contactDetails.callbackSchedule)}
            </p>

            <p className="text-base font-bold text-[var(--color-ink-primary)]">{contactDetails.address}</p>
          </div>

          <div className="flex flex-col justify-end border-t border-[var(--color-border-subtle)] lg:col-span-5 lg:border-l lg:border-t-0">
            <ActionRowStack flush>
              <ActionRowButton href={`mailto:${contactDetails.email}`} external={false} tone="primary">
                {contactDetails.email}
              </ActionRowButton>
              <ActionRowButton href="https://www.facebook.com/PhilHealthofficial/" external tone="secondary">
                {`Facebook: ${contactDetails.facebookHandle}`}
              </ActionRowButton>
              <ActionRowButton href="https://x.com/teamphilhealth" external tone="secondary">
                {`X: ${contactDetails.xHandle}`}
              </ActionRowButton>
            </ActionRowStack>
          </div>
        </section>

        {/* 3 Publication Cards + 3 Governance Rows */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
            {publicationCards.map((pub) => (
              <article
                key={pub.id}
                className="card-elevated card-elevated-interactive action-card min-h-[160px] rounded-[22px]"
              >
                <div className="action-card__body flex items-center p-5">
                  <h3 className="text-base font-extrabold text-[var(--color-ink-primary)]">{t(pub.title)}</h3>
                </div>
                <ActionRowButton onClick={() => openQuickView(pub.quickView)} tone="primary">
                  {t(uiText.quickView)}
                </ActionRowButton>
              </article>
            ))}
          </div>

          <div className="card-elevated overflow-hidden rounded-[22px] lg:col-span-4">
            <ActionRowStack flush className="h-full justify-between">
              {governancePills.map((pill) => (
                <ActionRowButton key={pill.id} onClick={() => openQuickView(pill.quickView)} tone="secondary">
                  {t(pill.title)}
                </ActionRowButton>
              ))}
            </ActionRowStack>
          </div>
        </section>

        {/* Enabling Laws List */}
        <section className="card-elevated overflow-hidden rounded-[24px]">
          <div className="px-6 py-5">
            <h2 className="text-xl font-extrabold text-[var(--color-ink-primary)]">
              {lang === 'fil' ? 'Mga Batas at Alituntunin sa Pagpapatupad' : 'Enabling Laws & Implementing Rules'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            {enablingLaws.map((law, idx) => (
              <ActionRowButton
                key={law.id}
                onClick={() => openQuickView(law.quickView)}
                tone="primary"
                className={idx % 2 === 1 ? 'md:border-l md:border-l-[var(--color-border-subtle)]' : ''}
              >
                {t(law.title)}
              </ActionRowButton>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
