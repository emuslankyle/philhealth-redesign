import {
  ChevronRightIcon,
  DocumentIcon,
  MobileDeviceIcon,
  MonitorIcon,
  RemittanceIcon,
  UsersIcon,
} from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { uiText } from '../data/i18n';
import { onlineServices } from '../data/onlineServices';
import type { OnlineServiceItem } from '../data/types';

function ServiceIcon({ iconKey }: { iconKey: OnlineServiceItem['iconKey'] }) {
  switch (iconKey) {
    case 'users':
      return <UsersIcon className="h-8 w-8 text-[var(--color-brand-primary)]" />;
    case 'monitor':
      return <MonitorIcon className="h-8 w-8 text-[var(--color-brand-primary)]" />;
    case 'remittance':
      return <RemittanceIcon className="h-8 w-8 text-[var(--color-brand-primary)]" />;
    case 'mobile':
      return <MobileDeviceIcon className="h-8 w-8 text-[var(--color-brand-primary)]" />;
    case 'spa':
      return <DocumentIcon className="h-8 w-8 text-[var(--color-brand-primary)]" />;
  }
}

export function OnlineServicesPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const groups: Array<{ key: OnlineServiceItem['group']; heading: { en: string; fil: string }; colsClass: string }> = [
    { key: 'membership', heading: { en: 'MEMBERSHIP', fil: 'PAGIGING MIYEMBRO (MEMBERSHIP)' }, colsClass: 'grid-cols-1 md:grid-cols-2' },
    { key: 'contribution', heading: { en: 'CONTRIBUTION', fil: 'KONTRIBUSYON (CONTRIBUTION)' }, colsClass: 'grid-cols-1' },
    { key: 'collection', heading: { en: 'COLLECTION', fil: 'KOLEKSYON (COLLECTION)' }, colsClass: 'grid-cols-1 md:grid-cols-2' },
  ];

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
          {lang === 'fil' ? 'Mga Serbisyong Online ng PhilHealth' : 'PhilHealth Online Services'}
        </h1>
        <p className="max-w-[65ch] text-base text-[var(--color-ink-secondary)]">
          {lang === 'fil'
            ? 'Pumili ng portal upang makita ang mga kailangan bago mag-log in at mabuksan ang opisyal na link.'
            : 'Select any online portal below to preview requirements before opening the official PhilHealth web system.'}
        </p>
      </header>

      {groups.map((grp) => {
        const items = onlineServices.filter((s) => s.group === grp.key);
        return (
          <section key={grp.key} aria-labelledby={`svc-${grp.key}`} className="space-y-4">
            <h2 id={`svc-${grp.key}`} className="text-xl font-bold text-[var(--color-ink-primary)] sm:text-2xl">
              {t(grp.heading)}
            </h2>

            <div className={`grid gap-6 ${grp.colsClass}`}>
              {items.map((svc) => (
                <article
                  key={svc.id}
                  className="flex flex-col justify-between rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-brand-surface)]">
                        <ServiceIcon iconKey={svc.iconKey} />
                      </div>
                      <h3 className="text-lg font-bold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                        {t(svc.title)}
                      </h3>
                    </div>
                    <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                      {t(svc.summary)}
                    </p>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => openQuickView(svc.quickView)}
                      className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
                    >
                      <span>{t(uiText.openPortalGuide)}</span>
                      <ChevronRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
