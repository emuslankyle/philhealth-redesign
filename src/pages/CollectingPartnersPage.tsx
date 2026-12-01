import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { PartnersSubNav } from '../components/layout/PartnersSubNav';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
import { ChevronLeftIcon, ChevronRightIcon } from '../components/ui/Icons';
import { PartnerLogoTile } from '../components/ui/PartnerLogoTile';
import { StatusNotice } from '../components/ui/StatusNotice';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { uiText } from '../data/i18n';
import { buildPartnerQuickView, collectingPartners } from '../data/partners';

type ChannelFilter = 'all' | 'over-the-counter' | 'online';

function getCardsPerPage(): number {
  if (typeof window === 'undefined') return 4;
  if (window.matchMedia('(min-width: 1024px)').matches) return 4;
  if (window.matchMedia('(min-width: 640px)').matches) return 2;
  return 1;
}

export function CollectingPartnersPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const [channel, setChannel] = useState<ChannelFilter>('all');
  const [cardsPerPage, setCardsPerPage] = useState<number>(getCardsPerPage);
  const [pageIndex, setPageIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    function updatePerPage() {
      setCardsPerPage(getCardsPerPage());
    }
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqTablet = window.matchMedia('(min-width: 640px)');
    mqDesktop.addEventListener('change', updatePerPage);
    mqTablet.addEventListener('change', updatePerPage);
    return () => {
      mqDesktop.removeEventListener('change', updatePerPage);
      mqTablet.removeEventListener('change', updatePerPage);
    };
  }, []);

  const otcCount = collectingPartners.filter((p) => p.channel === 'over-the-counter').length;
  const onlineCount = collectingPartners.filter((p) => p.channel === 'online').length;

  const filteredPartners = useMemo(() => {
    if (channel === 'all') return collectingPartners;
    return collectingPartners.filter((p) => p.channel === channel);
  }, [channel]);

  const totalPages = Math.max(1, Math.ceil(filteredPartners.length / cardsPerPage));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);
  const startIdx = safePageIndex * cardsPerPage;
  const visiblePartners = filteredPartners.slice(startIdx, startIdx + cardsPerPage);
  const endNum = startIdx + visiblePartners.length;

  const prevPage = useCallback(() => {
    setPageIndex((p) => (p <= 0 ? totalPages - 1 : p - 1));
  }, [totalPages]);

  const nextPage = useCallback(() => {
    setPageIndex((p) => (p >= totalPages - 1 ? 0 : p + 1));
  }, [totalPages]);

  function onSelectChannel(nextChannel: ChannelFilter) {
    setChannel(nextChannel);
    setPageIndex(0);
  }

  function onTouchStart(e: TouchEvent<HTMLElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: TouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) prevPage();
    else nextPage();
  }

  function onCarouselKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevPage();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextPage();
    }
  }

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
          { label: { en: 'Collecting Partners', fil: 'Mga Collecting Partner' } },
        ]}
        topAction={
          <div className="max-w-xs">
            <ActionRowButton to="/partners" tone="on-dark-muted" leadingBack>
              {lang === 'fil' ? 'Bumalik sa Mga Katuwang' : 'Back to Partners'}
            </ActionRowButton>
          </div>
        }
        title={lang === 'fil' ? 'Mga Collecting Partner' : 'Collecting Partners'}
        subtitle={
          lang === 'fil'
            ? 'Mga akreditadong bangko at payment center para sa madaling pagbabayad ng kontribusyon ng PhilHealth.'
            : 'Accredited bank and non-bank institutions for over-the-counter and online PhilHealth premium remittance.'
        }
      />

      <PartnersSubNav />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* Horizontal Collecting Partners Carousel Section */}
        <section
          aria-labelledby="collecting-preview-heading"
          aria-roledescription="carousel"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onKeyDown={onCarouselKeyDown}
          className="space-y-5"
        >
          {/* Section Header: Title + Live Range on Left, Prominent "See all (28)" on Top-Right */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2
                id="collecting-preview-heading"
                className="text-2xl font-extrabold text-[var(--color-ink-primary)]"
              >
                Collecting Partners
              </h2>
              <p
                className="tabular-nums mt-1 text-sm font-medium text-[var(--color-ink-secondary)]"
                aria-live="polite"
              >
                {lang === 'fil'
                  ? `Ipinapakita ang ${startIdx + 1}-${endNum} sa ${filteredPartners.length} opisyal na collecting partners (Pahina ${safePageIndex + 1} ng ${totalPages}).`
                  : `Showing ${startIdx + 1}-${endNum} of ${filteredPartners.length} accredited collecting partners (Page ${safePageIndex + 1} of ${totalPages}).`}
              </p>
            </div>

            <div className="card-elevated min-w-[200px] overflow-hidden rounded-[16px]">
              <ActionRowButton
                to="/partners/collecting/all"
                tone="primary"
                className="border-t-0"
              >
                {`${t(uiText.seeAll)} (${collectingPartners.length})`}
              </ActionRowButton>
            </div>
          </div>

          {/* Clean Underline Channel Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'fil' ? 'Paraan ng pagbabayad' : 'Filter by collection channel'}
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
                  onClick={() => onSelectChannel(tab.id)}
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

          {/* Mobile Previous / Counter / Next Bar (< 640px) */}
          <div className="flex items-center justify-between gap-2 sm:hidden">
            <button
              type="button"
              onClick={prevPage}
              aria-label={lang === 'fil' ? 'Nakaraang mga partner' : 'Previous partners'}
              className="btn-surface inline-flex h-[48px] w-[48px] items-center justify-center rounded-full"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <span className="tabular-nums text-sm font-bold text-[var(--color-ink-secondary)]">
              {safePageIndex + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={nextPage}
              aria-label={lang === 'fil' ? 'Susunod na mga partner' : 'Next partners'}
              className="btn-surface inline-flex h-[48px] w-[48px] items-center justify-center rounded-full"
            >
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Horizontal Carousel Row: Flanking < | 4-Card Desktop / 2-Card Tablet / 1-Card Mobile | > */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={prevPage}
              aria-label={lang === 'fil' ? 'Nakaraang mga partner' : 'Previous partners'}
              className="btn-surface hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full sm:inline-flex"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>

            <ul className="grid min-w-0 flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visiblePartners.map((partner) => (
                <li key={partner.id} className="min-w-0">
                  <article className="card-elevated card-elevated-interactive action-card h-full rounded-[22px]">
                    <div className="action-card__body space-y-3 p-5">
                      <PartnerLogoTile partner={partner} sizeClass="h-24 w-full" eager />
                      <div className="space-y-1.5">
                        <span className="inline-block rounded-[8px] bg-[var(--color-brand-surface)] px-2.5 py-1 text-xs font-bold text-[var(--color-brand-pine)]">
                          {partner.channel === 'over-the-counter'
                            ? 'Over-the-counter'
                            : 'Online / electronic'}
                        </span>
                        <h3 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                          {partner.displayName}
                        </h3>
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

            <button
              type="button"
              onClick={nextPage}
              aria-label={lang === 'fil' ? 'Susunod na mga partner' : 'Next partners'}
              className="btn-surface hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full sm:inline-flex"
            >
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Page Indicator Dots */}
          {totalPages > 1 ? (
            <div
              className="flex flex-wrap items-center justify-center gap-1"
              role="group"
              aria-label={lang === 'fil' ? 'Mga pahina ng partner' : 'Collecting partner pages'}
            >
              {Array.from({ length: totalPages }, (_, idx) => {
                const active = idx === safePageIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPageIndex(idx)}
                    aria-label={
                      lang === 'fil' ? `Pahina ${idx + 1} ng ${totalPages}` : `Page ${idx + 1} of ${totalPages}`
                    }
                    aria-pressed={active}
                    className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] hover:bg-[var(--color-surface)]"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 rounded-full transition-all ${
                        active ? 'w-8 bg-[var(--color-brand-primary)]' : 'w-2.5 bg-[#B8CBC1]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          ) : null}
        </section>

        {/* Verified Asterisk Legend */}
        <StatusNotice
          variant="info"
          title={lang === 'fil' ? 'Kahulugan ng Asterisk (*)' : 'Pre-Validation System Legend (*)'}
          message={
            lang === 'fil'
              ? '* Gumagamit ng pre-validation system. Gumawa muna ng Statement of Premium Account (SPA) at ipakita ito sa collecting agent bago magbayad.'
              : '* Uses the pre-validation system. Generate your SPA first and present it to the collecting agent.'
          }
        />

        {/* Tactile Flush Action Card for All 28 / SPA Generator / Official Site */}
        <section className="card-elevated overflow-hidden rounded-[22px]">
          <ActionRowGroup flush>
            <ActionRowButton to="/partners/collecting/all" tone="primary">
              {lang === 'fil'
                ? `Tingnan Lahat ng ${collectingPartners.length} Partners`
                : `See All ${collectingPartners.length} Partners`}
            </ActionRowButton>
            <ActionRowButton href="https://spagen.philhealth.gov.ph/" external tone="secondary">
              {lang === 'fil' ? 'Buksan ang SPA Generator' : 'Open SPA Generator'}
            </ActionRowButton>
          </ActionRowGroup>
          <ActionRowButton href="https://www.philhealth.gov.ph/partners/collecting/" external tone="secondary">
            {lang === 'fil' ? 'Opisyal na Listahan sa philhealth.gov.ph' : 'Official List on philhealth.gov.ph'}
          </ActionRowButton>
        </section>
      </div>
    </div>
  );
}
