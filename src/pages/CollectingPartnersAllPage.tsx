import { useMemo, useState } from 'react';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { PartnersSubNav } from '../components/layout/PartnersSubNav';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import { CloseIcon } from '../components/ui/Icons';
import { CollectingPartnerCard } from '../components/ui/PartnerLogoTile';
import { StatusNotice } from '../components/ui/StatusNotice';
import { useLanguage } from '../context/LanguageContext';
import { localCollectingPartners, overseasCollectingPartners } from '../data/partners';

type ChannelFilter = 'all' | 'over-the-counter' | 'online';

export function CollectingPartnersAllPage() {
  const { lang } = useLanguage();

  const [query, setQuery] = useState('');
  const [channel, setChannel] = useState<ChannelFilter>('all');

  const otcCount = localCollectingPartners.filter((p) => p.channel === 'over-the-counter').length;
  const onlineCount = localCollectingPartners.filter((p) => p.channel === 'online').length;

  const q = query.trim().toLowerCase();

  const filteredLocal = useMemo(() => {
    return localCollectingPartners.filter((partner) => {
      if (channel !== 'all' && partner.channel !== channel) return false;
      if (!q) return true;
      return `${partner.name} ${partner.displayName} ${partner.note ?? ''}`.toLowerCase().includes(q);
    });
  }, [q, channel]);

  const filteredOverseas = useMemo(() => {
    if (channel !== 'all') return [];
    return overseasCollectingPartners.filter((partner) => {
      if (!q) return true;
      return `${partner.name} ${partner.displayName} ${partner.note ?? ''}`.toLowerCase().includes(q);
    });
  }, [q, channel]);

  const totalMatches = filteredLocal.length + filteredOverseas.length;

  const filterTabs: Array<{ id: ChannelFilter; label: string }> = [
    {
      id: 'all',
      label: lang === 'fil' ? `Lahat (${localCollectingPartners.length})` : `All Local (${localCollectingPartners.length})`,
    },
    {
      id: 'over-the-counter',
      label: `Over-the-counter (${otcCount})`,
    },
    {
      id: 'online',
      label: `Online / Mobile (${onlineCount})`,
    },
  ];

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Partners', fil: 'Katuwang' }, to: '/partners' },
          { label: { en: 'Collecting Partners', fil: 'Collecting Partners' }, to: '/partners/collecting' },
          { label: { en: 'Search Directory', fil: 'Paghahanap' } },
        ]}
        topAction={
          <div className="max-w-xs">
            <ActionRowButton to="/partners/collecting" tone="on-dark-muted" leadingBack>
              {lang === 'fil' ? 'Bumalik sa Collecting Partners' : 'Back to Collecting Partners'}
            </ActionRowButton>
          </div>
        }
        title={lang === 'fil' ? 'Direktoryo ng Collecting Partners' : 'Collecting Partners Directory'}
        subtitle={
          lang === 'fil'
            ? 'Maghanap ng akreditadong bangko at buksan ang opisyal na listahan ng sangay (PDF).'
            : 'Search accredited local and overseas partners and open each official branch list (PDF).'
        }
      />

      <PartnersSubNav />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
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
                placeholder={lang === 'fil' ? 'Hal. Land Bank, GCash, Ventaja...' : 'e.g. Land Bank, GCash, Ventaja...'}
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
        </section>

        {totalMatches === 0 ? (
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
          <>
            {filteredLocal.length > 0 ? (
              <section aria-labelledby="all-local-heading" className="space-y-4">
                <h2
                  id="all-local-heading"
                  className="text-2xl font-extrabold uppercase tracking-tight text-[var(--color-ink-primary)]"
                >
                  {lang === 'fil' ? 'Lokal na Pagbabayad' : 'Local Collections'}
                </h2>
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredLocal.map((partner) => (
                    <li key={partner.id} className="min-w-0">
                      <CollectingPartnerCard partner={partner} />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {filteredOverseas.length > 0 ? (
              <section aria-labelledby="all-overseas-heading" className="space-y-4 pt-2">
                <h2
                  id="all-overseas-heading"
                  className="text-2xl font-extrabold uppercase tracking-tight text-[var(--color-ink-primary)]"
                >
                  {lang === 'fil' ? 'Pagbabayad Mula sa Abroad' : 'Overseas Collections'}
                </h2>
                <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
                  {filteredOverseas.map((partner) => (
                    <li key={partner.id} className="min-w-0">
                      <CollectingPartnerCard partner={partner} />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
