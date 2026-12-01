import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
import {
  DocumentIcon,
  HospitalIcon,
  MobileDeviceIcon,
  MonitorIcon,
  RemittanceIcon,
  SearchIcon,
  ShieldHeartIcon,
  StethoscopeIcon,
  UsersIcon,
} from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { uiText } from '../data/i18n';
import { onlineServices } from '../data/onlineServices';
import type { OnlineServiceItem } from '../data/types';

function ServiceIcon({ iconKey }: { iconKey: OnlineServiceItem['iconKey'] }) {
  const cls = 'h-7 w-7 text-[var(--color-brand-primary)]';
  switch (iconKey) {
    case 'users':
      return <UsersIcon className={cls} />;
    case 'monitor':
      return <MonitorIcon className={cls} />;
    case 'remittance':
      return <RemittanceIcon className={cls} />;
    case 'mobile':
      return <MobileDeviceIcon className={cls} />;
    case 'spa':
      return <DocumentIcon className={cls} />;
    case 'search':
      return <SearchIcon className={cls} />;
    case 'claims':
      return <ShieldHeartIcon className={cls} />;
    case 'hospital':
      return <HospitalIcon className={cls} />;
    case 'stethoscope':
      return <StethoscopeIcon className={cls} />;
  }
}

export function OnlineServicesPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const groups: Array<{
    key: OnlineServiceItem['group'];
    heading: { en: string; fil: string };
    colsClass: string;
  }> = [
    {
      key: 'membership',
      heading: { en: 'Membership', fil: 'Pagiging Miyembro (Membership)' },
      colsClass: 'grid-cols-1 md:grid-cols-2',
    },
    {
      key: 'benefits',
      heading: { en: 'Benefits', fil: 'Mga Benepisyo (Benefits)' },
      colsClass: 'grid-cols-1 md:grid-cols-2',
    },
    {
      key: 'contribution',
      heading: { en: 'Contribution', fil: 'Kontribusyon (Contribution)' },
      colsClass: 'grid-cols-1',
    },
    {
      key: 'collection',
      heading: { en: 'Collection', fil: 'Koleksyon (Collection)' },
      colsClass: 'grid-cols-1 md:grid-cols-2',
    },
    {
      key: 'accreditation',
      heading: { en: 'Accreditation', fil: 'Akreditasyon (Accreditation)' },
      colsClass: 'grid-cols-1 md:grid-cols-2',
    },
  ];

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Online Services', fil: 'E-Serbisyo' } },
        ]}
        title={lang === 'fil' ? 'Mga Serbisyong Online ng PhilHealth' : 'PhilHealth Online Services'}
        subtitle={
          lang === 'fil'
            ? 'Direktang buksan ang opisyal na mga portal ng PhilHealth o pindutin ang "Tingnan ang detalye" upang makita ang mga gabay.'
            : 'Access official PhilHealth online portals directly or select See details to review requirements before logging in.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {groups.map((grp) => {
          const items = onlineServices.filter((s) => s.group === grp.key);
          return (
            <section key={grp.key} aria-labelledby={`svc-${grp.key}`} className="space-y-4">
              <div className="border-b border-[var(--color-border-subtle)] pb-2">
                <h2
                  id={`svc-${grp.key}`}
                  className="text-xl font-extrabold text-[var(--color-ink-primary)] sm:text-2xl"
                >
                  {t(grp.heading)}
                </h2>
              </div>

              <div className={`grid gap-6 ${grp.colsClass}`}>
                {items.map((svc) => (
                  <article
                    key={svc.id}
                    id={svc.id}
                    className="card-elevated card-elevated-interactive action-card rounded-[24px]"
                  >
                    <div className="action-card__body space-y-3 p-6 sm:p-7">
                      <div className="flex items-center gap-4">
                        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-[14px] bg-[var(--color-brand-surface)]">
                          <ServiceIcon iconKey={svc.iconKey} />
                        </div>
                        <h3 className="text-lg font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                          {t(svc.title)}
                        </h3>
                      </div>

                      <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
                        {t(svc.summary)}
                      </p>

                      {svc.bullets ? (
                        <ul className="space-y-1.5 pt-1 text-sm leading-relaxed text-[var(--color-ink-primary)]">
                          {svc.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-primary)]"
                              />
                              <span>{t(b)}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {svc.advisoryNote ? (
                        <p className="max-w-[65ch] rounded-[12px] bg-[var(--color-warning-surface)] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[var(--color-warning-ink)]">
                          {t(svc.advisoryNote)}
                        </p>
                      ) : null}
                    </div>

                    {svc.actions.length === 1 ? (
                      <ActionRowGroup>
                        <ActionRowButton href={svc.actions[0].href} external tone="primary">
                          {t(svc.actions[0].label)}
                        </ActionRowButton>
                        <ActionRowButton onClick={() => openQuickView(svc.quickView)} tone="secondary">
                          {t(uiText.quickView)}
                        </ActionRowButton>
                      </ActionRowGroup>
                    ) : (
                      <>
                        <ActionRowGroup>
                          <ActionRowButton href={svc.actions[0].href} external tone="primary">
                            {t(svc.actions[0].label)}
                          </ActionRowButton>
                          <ActionRowButton href={svc.actions[1].href} external tone="secondary">
                            {t(svc.actions[1].label)}
                          </ActionRowButton>
                        </ActionRowGroup>
                        <ActionRowButton onClick={() => openQuickView(svc.quickView)} tone="secondary">
                          {t(uiText.quickView)}
                        </ActionRowButton>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
