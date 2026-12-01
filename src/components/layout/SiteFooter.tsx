import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { contactDetails } from '../../data/aboutUs';
import { navTabs, navTranslations, uiText } from '../../data/i18n';
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  TikTokLogoIcon,
  XLogoIcon,
} from '../ui/Icons';

function toTelHref(localNumber: string): string {
  const digits = localNumber.replace(/\D/g, '');
  return digits.startsWith('0') ? `tel:+63${digits.slice(1)}` : `tel:+63${digits}`;
}

export function SiteFooter() {
  const { lang, t } = useLanguage();

  const socialLinks = [
    {
      label: 'Instagram',
      ariaLabel: lang === 'fil' ? 'PhilHealth sa Instagram (magbubukas sa bagong tab)' : 'PhilHealth on Instagram (opens in new tab)',
      href: 'https://www.instagram.com/philhealthofficial/',
      Icon: InstagramLogoIcon,
    },
    {
      label: 'Facebook',
      ariaLabel: lang === 'fil' ? 'PhilHealth sa Facebook (magbubukas sa bagong tab)' : 'PhilHealth on Facebook (opens in new tab)',
      href: 'https://www.facebook.com/PhilHealthofficial/',
      Icon: FacebookLogoIcon,
    },
    {
      label: 'X',
      ariaLabel: lang === 'fil' ? 'PhilHealth sa X (magbubukas sa bagong tab)' : 'PhilHealth on X (opens in new tab)',
      href: 'https://x.com/teamphilhealth',
      Icon: XLogoIcon,
    },
    {
      label: 'TikTok',
      ariaLabel: lang === 'fil' ? 'PhilHealth sa TikTok (magbubukas sa bagong tab)' : 'PhilHealth on TikTok (opens in new tab)',
      href: 'https://www.tiktok.com/@philhealthofficial',
      Icon: TikTokLogoIcon,
    },
  ];

  return (
    <footer className="bg-[var(--color-surface)] shadow-[0_-4px_24px_rgba(0,41,28,0.04)]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Untouched Official Logos + Institutional Summary */}
          <div className="space-y-4 md:col-span-5">
            <div className="inline-flex items-center gap-3 rounded-[10px] bg-white p-1">
              <img
                src="assets/logos/philhealth-official-logo.png"
                alt="PhilHealth Your Partner in Health"
                width={4000}
                height={1464}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
              <img
                src="assets/logos/bagong-pilipinas-logo.png"
                alt="Bagong Pilipinas"
                width={90}
                height={86}
                loading="lazy"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {t(uiText.footerAbout)}
            </p>
          </div>

          {/* Portal Sections */}
          <div className="md:col-span-3">
            <h2 className="mb-3 text-base font-bold text-[var(--color-ink-primary)]">
              {t(uiText.footerQuickLinks)}
            </h2>
            <ul className="space-y-1 text-sm">
              {navTabs.map((tab) => (
                <li key={tab.id}>
                  {tab.externalUrl ? (
                    <a
                      href={tab.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center font-semibold text-[var(--color-brand-primary)] hover:underline"
                    >
                      {navTranslations[lang][tab.id]}
                    </a>
                  ) : (
                    <Link
                      to={tab.path}
                      className="inline-flex min-h-[44px] items-center font-semibold text-[var(--color-brand-primary)] hover:underline"
                    >
                      {navTranslations[lang][tab.id]}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 24/7 Action Center & Official Social Media */}
          <div className="space-y-4 md:col-span-4">
            <h2 className="text-base font-bold text-[var(--color-ink-primary)]">
              {t(uiText.footerContactHeading)}
            </h2>
            <div className="space-y-1.5 text-sm text-[var(--color-ink-primary)]">
              <p className="tabular-nums font-bold">
                Hotline (24/7):{' '}
                <a href="tel:+63286622588" className="text-[var(--color-brand-primary)] underline">
                  {contactDetails.newHotline}
                </a>
              </p>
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
              <p>{contactDetails.address}</p>
              <p>
                <a href={`mailto:${contactDetails.email}`} className="text-[var(--color-brand-primary)] underline">
                  {contactDetails.email}
                </a>
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm font-bold text-[var(--color-ink-primary)]">
                {t(uiText.footerSocialHeading)}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map(({ label, ariaLabel, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ariaLabel}
                    title={label}
                    className="group inline-flex h-[44px] w-[44px] items-center justify-center rounded-full transition-transform duration-150 hover:scale-110"
                  >
                    <Icon className="h-7 w-7" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Emerald Copyright Bar with Untouched Marks & Ask Henry Safe Clearance */}
      <div className="bg-[#066A43] pb-20 text-white sm:pb-3 md:pr-24">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-4 py-2.5 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="block h-9 w-[19.3px] shrink-0 overflow-hidden">
                <img
                  src="assets/logos/philhealth-official-logo.png"
                  alt="PhilHealth"
                  width={4000}
                  height={1464}
                  loading="lazy"
                  className="h-9 w-auto max-w-none"
                />
              </span>
              <span className="leading-none text-white">
                <span className="block font-[var(--font-display)] text-base font-extrabold tracking-tight">
                  PhilHealth
                </span>
                <span className="block text-[10px] font-medium italic text-white/95">
                  Your Partner in Health
                </span>
              </span>
            </div>

            <img
              src="assets/logos/bagong-pilipinas-logo.png"
              alt="Bagong Pilipinas"
              width={90}
              height={86}
              loading="lazy"
              className="h-9 w-auto shrink-0 object-contain"
            />
          </div>

          <p className="text-center text-xs font-bold text-white sm:text-right sm:text-sm">
            {t(uiText.footerCopyright)}
          </p>
        </div>
      </div>
    </footer>
  );
}
