import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { PartnersSubNav } from '../components/layout/PartnersSubNav';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
import { ExternalLinkIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import {
  employersData,
  healthcareProvidersData,
  serviceProvidersData,
} from '../data/partners';

export function HealthcareProvidersPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Partners', fil: 'Katuwang' }, to: '/partners' },
          { label: healthcareProvidersData.title },
        ]}
        topAction={
          <div className="max-w-xs">
            <ActionRowButton to="/partners" tone="on-dark-muted" leadingBack>
              {lang === 'fil' ? 'Bumalik sa Mga Katuwang' : 'Back to Partners'}
            </ActionRowButton>
          </div>
        }
        title={t(healthcareProvidersData.title)}
        subtitle={t(healthcareProvidersData.intro)}
      />
      <PartnersSubNav />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <section className="card-elevated action-card rounded-[24px]">
          <div className="action-card__body space-y-2 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-[var(--color-ink-primary)] sm:text-xl">
              {lang === 'fil' ? 'Listahan ng Mga Pasilidad sa Online Services' : 'Health Facilities Directory & Registration'}
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {lang === 'fil'
                ? 'Tingnan ang Health Facilities at Health Care Professionals sa aming Online Services o sa opisyal na website ng PhilHealth.'
                : 'Check facility accreditation status or register as a facility or health care professional via Online Services or philhealth.gov.ph.'}
            </p>
          </div>
          <ActionRowGroup>
            <ActionRowButton to="/online-services#health-facilities" tone="primary">
              {lang === 'fil' ? 'Buksan sa Online Services' : 'Go to Online Services'}
            </ActionRowButton>
            <ActionRowButton href={healthcareProvidersData.officialUrl} external tone="secondary">
              {lang === 'fil' ? 'Opisyal na Pahina' : 'Official philhealth.gov.ph Page'}
            </ActionRowButton>
          </ActionRowGroup>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {healthcareProvidersData.sections.map((sec) => (
            <section
              key={sec.id}
              className="card-elevated flex h-full flex-col justify-between rounded-[24px] p-6"
            >
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-[var(--color-ink-primary)]">
                  {t(sec.title)}
                </h2>
                <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(sec.description)}
                </p>
                <ul className="space-y-1.5 pt-2">
                  {sec.links.map((lnk) => (
                    <li key={lnk.href}>
                      <a
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] px-2 text-sm font-semibold text-[var(--color-brand-primary)] underline underline-offset-4 hover:bg-[var(--color-brand-surface)] hover:text-[var(--color-brand-pine)]"
                      >
                        <span>{t(lnk.label)}</span>
                        <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EmployersPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Partners', fil: 'Katuwang' }, to: '/partners' },
          { label: employersData.title },
        ]}
        topAction={
          <div className="max-w-xs">
            <ActionRowButton to="/partners" tone="on-dark-muted" leadingBack>
              {lang === 'fil' ? 'Bumalik sa Mga Katuwang' : 'Back to Partners'}
            </ActionRowButton>
          </div>
        }
        title={t(employersData.title)}
        subtitle={t(employersData.intro)}
      />
      <PartnersSubNav />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <section className="card-elevated action-card rounded-[24px]">
          <div className="action-card__body space-y-2 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-[var(--color-ink-primary)] sm:text-xl">
              {lang === 'fil' ? 'Direktang Akses sa EPRS at ePOAF' : 'Direct Employer Remittance Portals'}
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {lang === 'fil'
                ? 'Mag-remit ng buwanang kontribusyon gamit ang Electronic Premium Remittance System (EPRS) o isumite ang iyong ePOAF registration.'
                : 'Remit monthly employee contributions via EPRS or submit your ePOAF registration online.'}
            </p>
          </div>
          <ActionRowGroup>
            <ActionRowButton href="https://eprs01.philhealth.gov.ph/" external tone="primary">
              EPRS Login
            </ActionRowButton>
            <ActionRowButton href="https://epoaf.philhealth.gov.ph/employer/" external tone="secondary">
              {lang === 'fil' ? 'Buksan ang ePOAF' : 'Open ePOAF'}
            </ActionRowButton>
          </ActionRowGroup>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {employersData.sections.map((sec) => (
            <section key={sec.id} className="card-elevated rounded-[24px] p-6">
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-[var(--color-ink-primary)]">
                  {t(sec.title)}
                </h2>
                <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(sec.description)}
                </p>
                <ul className="space-y-1.5 pt-2">
                  {sec.links.map((lnk) => (
                    <li key={lnk.href}>
                      <a
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] px-2 text-sm font-semibold text-[var(--color-brand-primary)] underline underline-offset-4 hover:bg-[var(--color-brand-surface)] hover:text-[var(--color-brand-pine)]"
                      >
                        <span>{t(lnk.label)}</span>
                        <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <div className="card-elevated overflow-hidden rounded-[20px]">
          <ActionRowButton
            href={employersData.officialUrl}
            external
            tone="secondary"
            className="border-t-0"
          >
            {lang === 'fil' ? 'Buksan ang Opisyal na Pahina ng Mga Employer sa philhealth.gov.ph' : 'Open Official Employers Page on philhealth.gov.ph'}
          </ActionRowButton>
        </div>
      </div>
    </div>
  );
}

export function ServiceProvidersPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Partners', fil: 'Katuwang' }, to: '/partners' },
          { label: serviceProvidersData.title },
        ]}
        topAction={
          <div className="max-w-xs">
            <ActionRowButton to="/partners" tone="on-dark-muted" leadingBack>
              {lang === 'fil' ? 'Bumalik sa Mga Katuwang' : 'Back to Partners'}
            </ActionRowButton>
          </div>
        }
        title={t(serviceProvidersData.title)}
        subtitle={t(serviceProvidersData.intro)}
      />
      <PartnersSubNav />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <section className="card-elevated action-card rounded-[24px]">
          <div className="action-card__body space-y-2 p-6 sm:p-7">
            <h2 className="text-lg font-extrabold text-[var(--color-ink-primary)] sm:text-xl">
              {lang === 'fil' ? 'Opisyal na Direktoryo ng EMR Service Providers' : 'Official EMR Service Providers Directory'}
            </h2>
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {lang === 'fil'
                ? 'Tingnan ang kumpletong listahan at contact details ng mga sertipikadong Health IT / EMR provider sa philhealth.gov.ph.'
                : 'Browse all certified eClaims and YAKAP Health IT providers with contact details and pricing links on philhealth.gov.ph.'}
            </p>
          </div>
          <ActionRowButton href={serviceProvidersData.officialUrl} external tone="primary">
            {lang === 'fil' ? 'Buksan ang Opisyal na EMR Service Providers' : 'Open Official EMR Service Providers Directory'}
          </ActionRowButton>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {serviceProvidersData.categories.map((cat) => (
            <section key={cat.id} className="card-elevated rounded-[24px] p-6">
              <div className="mb-3 flex items-start justify-between gap-2">
                <h2 className="text-lg font-extrabold leading-snug text-[var(--color-ink-primary)]">
                  {t(cat.name)}
                </h2>
                <span className="tabular-nums mt-0.5 shrink-0 rounded-[8px] bg-[var(--color-brand-surface)] px-2.5 py-1 text-xs font-extrabold text-[var(--color-brand-pine)]">
                  {cat.count}
                </span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--color-ink-primary)]">
                {cat.examples.map((ex) => (
                  <li key={ex} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-primary)]"
                    />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
