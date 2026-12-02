import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { PartnersSubNav } from '../components/layout/PartnersSubNav';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import { BankIcon, BriefcaseIcon, HospitalIcon, MonitorIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { partnerGroups } from '../data/partners';
import type { PartnerGroup } from '../data/types';

function PartnerGroupIcon({ iconKey }: { iconKey: PartnerGroup['iconKey'] }) {
  const cls = 'h-8 w-8 text-[var(--color-brand-primary)]';
  switch (iconKey) {
    case 'hcp':
      return <HospitalIcon className={cls} />;
    case 'employers':
      return <BriefcaseIcon className={cls} />;
    case 'service-providers':
      return <MonitorIcon className={cls} />;
    case 'collecting':
      return <BankIcon className={cls} />;
  }
}

export function PartnersPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Partners', fil: 'Katuwang' } },
        ]}
        title={lang === 'fil' ? 'Mga Katuwang ng PhilHealth' : 'PhilHealth Partners'}
        subtitle={
          lang === 'fil'
            ? 'Kilalanin ang mga Healthcare Provider, Employer, Health IT Service Provider, at mga Lokal at Overseas Collecting Partner ng PhilHealth.'
            : 'Explore PhilHealth partnerships with Healthcare Providers, Employers, Health IT Service Providers, and Local & Overseas Collecting Partners.'
        }
      />

      <PartnersSubNav />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <section aria-label="Partner Groups" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {partnerGroups.map((group) => (
            <article
              key={group.id}
              className="card-elevated card-elevated-interactive action-card rounded-[24px]"
            >
              <div className="action-card__body space-y-3 p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-[var(--color-brand-surface)]">
                    <PartnerGroupIcon iconKey={group.iconKey} />
                  </div>
                  <h2 className="text-xl font-extrabold text-[var(--color-ink-primary)]">
                    {t(group.title)}
                  </h2>
                </div>
                <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(group.summary)}
                </p>
              </div>
              <ActionRowButton to={group.routeTo} tone="primary">
                {t(group.actionLabel)}
              </ActionRowButton>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
