import { ChevronRightIcon } from '../components/ui/Icons';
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

export function AboutUsPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div className="space-y-10">
      {/* Top Split: Institutional Picture + MARIA Project History + Affiliations */}
      <section className="grid grid-cols-1 items-center gap-6 rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6 lg:grid-cols-12">
        <div className="flex items-center justify-center rounded-[12px] border border-[var(--color-border-subtle)] bg-white p-8 lg:col-span-5">
          <img
            src="assets/logos/philhealth-official-logo.png"
            alt="Philippine Health Insurance Corporation Official Emblem"
            width={4000}
            height={1464}
            className="h-auto max-h-40 w-full object-contain"
          />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
            {t(aboutHistory.heading)}
          </h1>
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
                  className="flex items-center gap-2.5 rounded-[10px] border border-[var(--color-border-subtle)] bg-white px-3 py-2"
                >
                  <img
                    src={seal.logoPath}
                    alt={t(seal.fullName)}
                    width={50}
                    height={50}
                    className="h-[50px] w-[50px] shrink-0 object-contain"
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

      {/* 7 Clickable Agency Info Pills */}
      <section aria-label="Agency Information" className="flex flex-wrap justify-center gap-3">
        {agencyInfoPills.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => openQuickView(pill.quickView)}
            className="pressable inline-flex min-h-[48px] items-center rounded-full border border-[var(--color-border-control)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink-primary)] hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
          >
            {t(pill.title)}
          </button>
        ))}
      </section>

      {/* Hotlines + Pasig Address + Email/Social */}
      <section className="grid grid-cols-1 gap-6 rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <h2 className="tabular-nums text-xl font-bold text-[var(--color-ink-primary)]">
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
            <p className="tabular-nums">Smart: {contactDetails.smartNumbers.join('; ')}</p>
            <p className="tabular-nums">Globe: {contactDetails.globeNumbers.join('; ')}</p>
          </div>

          <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {t(contactDetails.callbackSchedule)}
          </p>

          <p className="text-base font-bold text-[var(--color-ink-primary)]">{contactDetails.address}</p>
        </div>

        <div className="flex flex-col justify-center gap-3 lg:col-span-5">
          <a
            href={`mailto:${contactDetails.email}`}
            className="pressable flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-5 py-2.5 text-sm font-bold text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
          >
            {contactDetails.email}
          </a>
          <a
            href="https://www.facebook.com/PhilHealthofficial/"
            target="_blank"
            rel="noopener noreferrer"
            className="pressable flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
          >
            Facebook: {contactDetails.facebookHandle}
          </a>
          <a
            href="https://x.com/teamphilhealth"
            target="_blank"
            rel="noopener noreferrer"
            className="pressable flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
          >
            X: {contactDetails.xHandle}
          </a>
        </div>
      </section>

      {/* 3 Publication Cards + 3 Governance Pills */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
          {publicationCards.map((pub) => (
            <button
              key={pub.id}
              type="button"
              onClick={() => openQuickView(pub.quickView)}
              className="pressable flex min-h-[130px] flex-col items-start justify-between rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5 text-left hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
            >
              <span className="text-base font-bold text-[var(--color-ink-primary)]">{t(pub.title)}</span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--color-brand-primary)]">
                <span>{t(uiText.quickView)}</span>
                <ChevronRightIcon className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-center gap-3 lg:col-span-4">
          {governancePills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => openQuickView(pill.quickView)}
              className="pressable flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-border-control)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink-primary)] hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
            >
              {t(pill.title)}
            </button>
          ))}
        </div>
      </section>

      {/* Enabling Laws List */}
      <section className="rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6">
        <h2 className="mb-4 text-xl font-bold text-[var(--color-ink-primary)]">
          {lang === 'fil' ? 'Mga Batas at Alituntunin sa Pagpapatupad' : 'Enabling Laws & Implementing Rules'}
        </h2>
        <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {enablingLaws.map((law) => (
            <li key={law.id}>
              <button
                type="button"
                onClick={() => openQuickView(law.quickView)}
                className="flex min-h-[44px] w-full items-start gap-2 rounded-[8px] px-3 py-2 text-left text-sm font-semibold text-[var(--color-brand-primary)] underline hover:bg-[var(--color-brand-surface)]"
              >
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-primary)]" />
                <span>{t(law.title)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
