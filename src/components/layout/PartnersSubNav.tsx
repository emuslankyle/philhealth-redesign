import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

const partnerNavItems = [
  { to: '/partners', end: true, label: { en: 'Overview', fil: 'Pangkalahatan' } },
  { to: '/partners/healthcare-providers', end: false, label: { en: 'Healthcare Providers', fil: 'Healthcare Providers' } },
  { to: '/partners/employers', end: false, label: { en: 'Employers', fil: 'Mga Employer' } },
  { to: '/partners/service-providers', end: false, label: { en: 'Service Providers', fil: 'Service Providers' } },
  { to: '/partners/collecting', end: false, label: { en: 'Collecting Partners', fil: 'Collecting Partners' } },
];

export function PartnersSubNav() {
  const { lang, t } = useLanguage();

  return (
    <nav
      aria-label={lang === 'fil' ? 'Mga Seksyon ng Mga Katuwang' : 'Partners Sections'}
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-1 px-4 sm:px-6 lg:px-8">
        {partnerNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `relative inline-flex min-h-[48px] items-center px-4 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${
                isActive
                  ? 'text-[var(--color-brand-primary)]'
                  : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>{t(item.label)}</span>
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--color-brand-primary)]"
                  />
                ) : null}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
