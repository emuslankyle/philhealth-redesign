import { useMemo, useState } from 'react';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { PartnersSubNav } from '../components/layout/PartnersSubNav';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
import { CloseIcon } from '../components/ui/Icons';
import { PartnerLogoTile } from '../components/ui/PartnerLogoTile';
import { StatusNotice } from '../components/ui/StatusNotice';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { uiText } from '../data/i18n';
import { buildPartnerQuickView, collectingPartners } from '../data/partners';

type ChannelFilter = 'all' | 'over-the-counter' | 'online';

export function CollectingPartnersAllPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const [query, setQuery] = useState('');
  const [channel, setChannel] = useState<ChannelFilter>('all');

  const otcCount = collectingPartners.filter((p) => p.channel === 'over-the-counter').length;
  const onlineCount = collectingPartners.filter((p) => p.channel === 'online').length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collectingPartners.filter((partner) => {
      if (channel !== 'all' && partner.channel !== channel) return false;
      if (!q) return true;
      return `${partner.name} ${partner.displayName} ${partner.note ?? ''}`.toLowerCase().includes(q);
    });
  }, [query, channel]);

  const filterTabs: Array<{ id: ChannelFilter; label: string }> = [
    {
      id: 'all',
      label: lang === 'fil' ? `Lahat (${collectingPartners.length})` : `All (${collectingPartners.length})`,
    },
    {
      id: 'over-the-counter',
      label: `Over-the-counter (${otcCount})`,
    },
    {
      id: 'online',
      label: `Online / electronic (${onlineCount})`,
    },
  ];

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Partners', fil: 'Katuwang' }, to: '/partners' },
          { label: { en: 'Collecting Partners', fil: 'Collecting Partners' }, to: '/partners/collecting' },
          { label: { en: 'All 28 Partners', fil: 'Lahat ng 28 Partners' } },
        ]}
        topAction={
          <div className="max-w-xs">
            <ActionRowButton to="/partners/collecting" tone="on-dark-muted" leadingBack>
              {lang === 'fil' ? 'Bumalik sa Collecting Partners' : 'Back to Collecting Partners'}
            </ActionRowButton>
          </div>
        }
        title={lang === 'fil' ? 'Lahat ng 28 Collecting Partners' : 'All Accredited Collecting Partners (28)'}
        subtitle={
          lang === 'fil'
            ? 'Maghanap ayon sa pangalan o i-filter ayon sa paraan ng pagbabayad (Over-the-counter o Online / electronic).'
            : 'Search by institution name or filter by payment channel (Over-the-counter or Online / electronic).'
        }
      />

      <PartnersSubNav />

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        {/* Top Bar with Immediate One-Click Back to Horizontal View */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-[var(--color-ink-primary)]">
              {lang === 'fil'
                ? `Lahat ng ${collectingPartners.length} Collecting Partners`
                : `All ${collectingPartners.length} Collecting Partners`}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
              {lang === 'fil'
                ? 'Maghanap ayon sa bangko o bumalik sa pahalang na carousel view.'
                : 'Search and filter the full directory, or return to the horizontal carousel view.'}
            </p>
          </div>

          <div className="card-elevated min-w-[230px] overflow-hidden rounded-[16px]">
            <ActionRowButton
              to="/partners/collecting"
              tone="primary"
              leadingBack
              className="border-t-0"
            >
              {lang === 'fil' ? 'Bumalik sa Carousel' : 'Back to Horizontal View'}
            </ActionRowButton>
          </div>
        </div>

        {/* Search & Clean Underline Filter Tabs Card */}
        <section
          aria-label={lang === 'fil' ? 'Paghahanap at Filter' : 'Search and Filter Collecting Partners'}
          className="card-elevated space-y-4 rounded-[24px] p-5 sm:p-6"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="partner-search-input"
              className="block text-sm font-extrabold text-[var(--color-ink-primary)]"
            >
              {lang === 'fil' ? 'Maghanap ng bangko o payment partner' : 'Search collecting partner by name'}
            </label>
            <div className="relative flex items-center">
              <input
                id="partner-search-input"
                type="text"
                inputMode="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'fil' ? 'Hal. Land Bank, GCash, RCBC...' : 'e.g. Land Bank, GCash, RCBC...'}
                className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border-input)] bg-white py-2 pl-4 pr-12 text-base text-[var(--color-ink-primary)]"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={lang === 'fil' ? 'Burahin ang paghahanap' : 'Clear search'}
                  className="absolute right-1 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas)] hover:text-[var(--color-ink-primary)]"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Clean Underline Tab Headers (Matching 94875c2) */}
          <div
            role="tablist"
            aria-label={lang === 'fil' ? 'Paraan ng pagbabayad' : 'Filter by channel'}
            className="flex flex-wrap gap-1 border-b border-[var(--color-border-subtle)]"
          >
            {filterTabs.map((tab) => {
              const active = channel === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChannel(tab.id)}
                  className={`relative min-h-[48px] px-4 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[var(--color-brand-primary)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--color-brand-primary)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <p className="tabular-nums text-sm font-semibold text-[var(--color-ink-secondary)]" aria-live="polite">
            {lang === 'fil'
              ? `Ipinapakita ang ${filtered.length} sa ${collectingPartners.length} partners.`
              : `Showing ${filtered.length} of ${collectingPartners.length} accredited collecting partners.`}
          </p>
        </section>

        {/* Asterisk Legend Card */}
        <section className="card-elevated action-card rounded-[20px]">
          <div className="action-card__body px-6 py-4">
            <p className="max-w-[70ch] text-sm text-[var(--color-ink-primary)]">
              <strong>*</strong>{' '}
              {lang === 'fil'
                ? 'Gumagamit ng pre-validation system. Gumawa muna ng SPA at ipakita ito sa collecting agent.'
                : 'Uses the pre-validation system. Generate your SPA first and present it to the collecting agent.'}
            </p>
          </div>
          <ActionRowGroup>
            <ActionRowButton href="https://spagen.philhealth.gov.ph/" external tone="primary">
              SPA Generator
            </ActionRowButton>
            <ActionRowButton href="https://www.philhealth.gov.ph/partners/collecting/" external tone="secondary">
              {lang === 'fil' ? 'Opisyal na Listahan' : 'Official PhilHealth List'}
            </ActionRowButton>
          </ActionRowGroup>
        </section>

        {/* Empty State or Full Tactile List */}
        {filtered.length === 0 ? (
          <div className="space-y-4">
            <StatusNotice
              variant="warning"
              title={lang === 'fil' ? 'Walang nahanap' : 'No results'}
              message={
                lang === 'fil'
                  ? `Walang collecting partner na tumugma sa "${query}".`
                  : `No collecting partners matched "${query}".`
              }
            />
            <div className="card-elevated max-w-xs overflow-hidden rounded-[16px]">
              <ActionRowButton
                onClick={() => {
                  setQuery('');
                  setChannel('all');
                }}
                tone="primary"
                className="border-t-0"
              >
                {lang === 'fil' ? 'Burahin ang paghahanap' : 'Clear search'}
              </ActionRowButton>
            </div>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((partner) => (
              <li key={partner.id} className="min-w-0">
                <article className="card-elevated card-elevated-interactive action-card h-full min-w-0 rounded-[22px]">
                  <div className="action-card__body flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                    <div className="w-24 shrink-0 sm:w-28">
                      <PartnerLogoTile partner={partner} sizeClass="min-h-24 w-full" eager />
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <h2 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                        {partner.displayName}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-[8px] bg-[var(--color-brand-surface)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-brand-pine)]">
                          {partner.channel === 'over-the-counter'
                            ? 'Over-the-counter'
                            : 'Online / electronic'}
                        </span>
                        {partner.preValidation ? (
                          <span className="inline-block rounded-[8px] bg-[var(--color-accent-gold)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--color-ink-primary)]">
                            {lang === 'fil' ? 'Kailangan ng SPA*' : 'Pre-validation (SPA)*'}
                          </span>
                        ) : null}
                      </div>
                      {partner.note ? (
                        <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                          {partner.note}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <ActionRowButton
                    onClick={() => openQuickView(buildPartnerQuickView(partner))}
                    tone="primary"
                  >
                    {t(uiText.quickView)}
                  </ActionRowButton>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
