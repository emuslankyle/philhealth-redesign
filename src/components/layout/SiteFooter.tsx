import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { contactDetails } from '../../data/aboutUs';
import { navTabs, uiText } from '../../data/i18n';

export function SiteFooter() {
  const { t } = useLanguage();

  const socialLinks = [
    { label: 'Instagram', href: 'https://www.instagram.com/philhealthofficial/' },
    { label: 'Facebook', href: 'https://www.facebook.com/PhilHealthofficial/' },
    { label: 'X', href: 'https://x.com/teamphilhealth' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@philhealthofficial' },
  ];

  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface)] pb-24 md:pb-8">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Untouched Official Logo + Institutional Summary */}
          <div className="space-y-4 md:col-span-5">
            <img
              src="assets/logos/philhealth-official-logo.png"
              alt="PhilHealth Your Partner in Health"
              width={4000}
              height={1464}
              className="h-12 w-auto object-contain"
            />
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {t(uiText.footerAbout)}
            </p>
          </div>

          {/* Portal Sections */}
          <div className="md:col-span-3">
            <h2 className="mb-3 text-base font-bold text-[var(--color-ink-primary)]">
              {t(uiText.footerQuickLinks)}
            </h2>
            <ul className="space-y-2 text-sm">
              {navTabs.map((tab) => (
                <li key={tab.id}>
                  <Link
                    to={tab.path}
                    className="inline-flex min-h-[44px] items-center font-semibold text-[var(--color-brand-primary)] hover:underline"
                  >
                    {t(tab.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 24/7 Action Center & Social Media */}
          <div className="space-y-4 md:col-span-4">
            <h2 className="text-base font-bold text-[var(--color-ink-primary)]">
              {t(uiText.footerContactHeading)}
            </h2>
            <div className="space-y-1.5 text-sm text-[var(--color-ink-primary)]">
              <p className="tabular-nums font-bold">
                Hotline:{' '}
                <a href="tel:+63286622588" className="text-[var(--color-brand-primary)] underline">
                  {contactDetails.newHotline}
                </a>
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
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-3.5 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6 text-center text-xs font-semibold text-[var(--color-ink-secondary)]">
          {t(uiText.footerCopyright)}
        </div>
      </div>
    </footer>
  );
}
