import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { PartnersSubNav } from '../components/layout/PartnersSubNav';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import { ChevronLeftIcon, ChevronRightIcon } from '../components/ui/Icons';
import { CollectingPartnerCard } from '../components/ui/PartnerLogoTile';
import { useFontScale } from '../context/FontScaleContext';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/i18n';
import { localCollectingPartners, overseasCollectingPartners } from '../data/partners';
import type { FontScale } from '../data/types';

type LocalChannelFilter = 'all' | 'over-the-counter' | 'online';
type SlideDirection = 'next' | 'prev';

function getCardsPerPage(scale: FontScale): number {
  if (typeof window === 'undefined') return scale === 'large' ? 5 : 6;
  if (window.matchMedia('(min-width: 1280px)').matches) return scale === 'large' ? 5 : 6;
  if (window.matchMedia('(min-width: 1024px)').matches) return scale === 'large' ? 4 : 5;
  if (window.matchMedia('(min-width: 768px)').matches) return 3;
  if (window.matchMedia('(min-width: 480px)').matches) return 2;
  return 1;
}

const gridColsClassMap: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
};

export function CollectingPartnersPage() {
  const { lang, t } = useLanguage();
  const { scale } = useFontScale();
  const [channel, setChannel] = useState<LocalChannelFilter>('all');
  const [cardsPerPage, setCardsPerPage] = useState<number>(() => getCardsPerPage(scale));
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState<SlideDirection>('next');
  const [animTick, setAnimTick] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    function updatePerPage() {
      setCardsPerPage(getCardsPerPage(scale));
    }
    updatePerPage();
    const queries = [
      window.matchMedia('(min-width: 1280px)'),
      window.matchMedia('(min-width: 1024px)'),
      window.matchMedia('(min-width: 768px)'),
      window.matchMedia('(min-width: 480px)'),
    ];
    queries.forEach((mq) => mq.addEventListener('change', updatePerPage));
    return () => {
      queries.forEach((mq) => mq.removeEventListener('change', updatePerPage));
    };
  }, [scale]);

  const otcCount = localCollectingPartners.filter((p) => p.channel === 'over-the-counter').length;
  const onlineCount = localCollectingPartners.filter((p) => p.channel === 'online').length;

  const filteredLocal = useMemo(() => {
    if (channel === 'all') return localCollectingPartners;
    return localCollectingPartners.filter((p) => p.channel === channel);
  }, [channel]);

  const totalPages = Math.max(1, Math.ceil(filteredLocal.length / cardsPerPage));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);
  const startIdx = safePageIndex * cardsPerPage;
  const visibleLocal = filteredLocal.slice(startIdx, startIdx + cardsPerPage);
  const endNum = startIdx + visibleLocal.length;

  const prevPage = useCallback(() => {
    setDirection('prev');
    setAnimTick((n) => n + 1);
    setPageIndex((p) => {
      const clamped = Math.min(p, totalPages - 1);
      return clamped <= 0 ? totalPages - 1 : clamped - 1;
    });
  }, [totalPages]);

  const nextPage = useCallback(() => {
    setDirection('next');
    setAnimTick((n) => n + 1);
    setPageIndex((p) => {
      const clamped = Math.min(p, totalPages - 1);
      return clamped >= totalPages - 1 ? 0 : clamped + 1;
    });
  }, [totalPages]);

  function onSelectChannel(nextChannel: LocalChannelFilter) {
    setChannel(nextChannel);
    setPageIndex(0);
    setDirection('next');
    setAnimTick((n) => n + 1);
  }

  function onSelectDot(idx: number) {
    if (idx === safePageIndex) return;
    setDirection(idx > safePageIndex ? 'next' : 'prev');
    setAnimTick((n) => n + 1);
    setPageIndex(idx);
  }

  function onTouchStart(e: TouchEvent<HTMLElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchMove(e: TouchEvent<HTMLElement>) {
    if (touchStartX.current === null || totalPages <= 1) return;
    const currentX = e.touches[0]?.clientX ?? touchStartX.current;
    const delta = currentX - touchStartX.current;
    const clamped = Math.max(-72, Math.min(72, delta * 0.45));
    setDragOffset(clamped);
  }

  function onTouchEnd(e: TouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    setDragOffset(0);
    if (totalPages <= 1 || Math.abs(delta) < 40) return;
    if (delta > 0) prevPage();
    else nextPage();
  }

  function onTouchCancel() {
    touchStartX.current = null;
    setDragOffset(0);
  }

  function onCarouselKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (totalPages <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevPage();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextPage();
    }
  }

  const channelSubtitle =
    channel === 'over-the-counter'
      ? lang === 'fil'
        ? 'Pagbabayad over-the-counter'
        : 'Over-the-counter collection system'
      : channel === 'online'
        ? lang === 'fil'
          ? 'Online at Mobile na pagbabayad'
          : 'Online & Mobile collection'
        : lang === 'fil'
          ? 'Over-the-counter at Online / Mobile'
          : 'Over-the-counter & Online / Mobile';

  const filterTabs: Array<{ id: LocalChannelFilter; label: string }> = [
    {
      id: 'all',
      label: lang === 'fil' ? `Lahat (${localCollectingPartners.length})` : `All (${localCollectingPartners.length})`,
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

  const slideAnimClass =
    animTick > 0 ? (direction === 'next' ? 'carousel-slide-next' : 'carousel-slide-prev') : '';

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
            ? 'Pumili ng bangko o payment partner upang buksan ang opisyal na listahan ng sangay (PDF).'
            : 'Select a partner bank or payment center to open its official PhilHealth branch list (PDF).'
        }
      />

      <PartnersSubNav />

      <div className="mx-auto max-w-[1280px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* Section 1: LOCAL COLLECTION (Horizontal Paginated Carousel) */}
        <section
          aria-labelledby="local-collections-heading"
          aria-roledescription="carousel"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchCancel}
          onKeyDown={onCarouselKeyDown}
          className="space-y-5"
        >
          <span className="sr-only" aria-live="polite">
            {lang === 'fil'
              ? `Ipinapakita ang ${startIdx + 1} hanggang ${endNum} sa ${filteredLocal.length} lokal na partner (Pahina ${safePageIndex + 1} ng ${totalPages}).`
              : `Showing ${startIdx + 1} to ${endNum} of ${filteredLocal.length} local collecting partners (Page ${safePageIndex + 1} of ${totalPages}).`}
          </span>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="local-collections-heading"
                className="text-2xl font-extrabold tracking-tight text-[var(--color-ink-primary)] sm:text-3xl"
              >
                {lang === 'fil' ? 'Lokal na Pagbabayad' : 'Local Collection'}
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--color-ink-secondary)]">
                {channelSubtitle}
              </p>
            </div>

            <Link
              to="/partners/collecting/all"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[12px] px-3 text-sm font-bold text-[var(--color-brand-primary)] transition-colors hover:bg-[var(--color-brand-surface)] hover:underline"
            >
              <span>{`${t(uiText.seeAll)} (${localCollectingPartners.length})`}</span>
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {/* Channel Filter Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'fil' ? 'Paraan ng pagbabayad' : 'Filter local collection channel'}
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

          {/* Mobile Back / Page Counter / Next Bar (< 640px) */}
          {totalPages > 1 ? (
            <div className="flex items-center justify-between gap-2 sm:hidden">
              <button
                type="button"
                onClick={prevPage}
                aria-label={lang === 'fil' ? 'Nakaraang mga partner' : 'Previous partners'}
                className="btn-surface carousel-arrow-btn carousel-arrow-btn--prev inline-flex h-[48px] w-[48px] items-center justify-center rounded-full"
              >
                <ChevronLeftIcon className="carousel-arrow-btn__icon h-6 w-6" />
              </button>
              <span className="tabular-nums text-sm font-bold text-[var(--color-ink-secondary)]">
                {`${safePageIndex + 1} / ${totalPages}`}
              </span>
              <button
                type="button"
                onClick={nextPage}
                aria-label={lang === 'fil' ? 'Susunod na mga partner' : 'Next partners'}
                className="btn-surface carousel-arrow-btn carousel-arrow-btn--next inline-flex h-[48px] w-[48px] items-center justify-center rounded-full"
              >
                <ChevronRightIcon className="carousel-arrow-btn__icon h-6 w-6" />
              </button>
            </div>
          ) : null}

          {/* Horizontal Paginated Bank Logo Carousel */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={prevPage}
              disabled={totalPages <= 1}
              aria-label={lang === 'fil' ? 'Nakaraang mga partner' : 'Previous partners'}
              className="carousel-arrow-btn carousel-arrow-btn--prev hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full text-[var(--color-ink-primary)] disabled:opacity-30 sm:inline-flex"
            >
              <ChevronLeftIcon className="carousel-arrow-btn__icon h-7 w-7" />
            </button>

            <div className="min-w-0 flex-1 overflow-hidden px-1 py-2">
              <ul
                key={`${channel}-${safePageIndex}-${animTick}`}
                style={{
                  transform: dragOffset ? `translate3d(${dragOffset}px, 0, 0)` : undefined,
                  transition: dragOffset === 0 ? 'transform 200ms var(--ease-out)' : 'none',
                }}
                className={`grid gap-4 ${gridColsClassMap[cardsPerPage] ?? 'grid-cols-6'} ${slideAnimClass}`}
              >
                {visibleLocal.map((partner) => (
                  <li key={partner.id} className="min-w-0">
                    <CollectingPartnerCard partner={partner} eager />
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={totalPages <= 1}
              aria-label={lang === 'fil' ? 'Susunod na mga partner' : 'Next partners'}
              className="carousel-arrow-btn carousel-arrow-btn--next hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full text-[var(--color-ink-primary)] disabled:opacity-30 sm:inline-flex"
            >
              <ChevronRightIcon className="carousel-arrow-btn__icon h-7 w-7" />
            </button>
          </div>

          {/* Page Dot Indicators */}
          {totalPages > 1 ? (
            <div
              className={`${totalPages > 8 ? 'hidden sm:flex' : 'flex'} flex-wrap items-center justify-center gap-1`}
              role="group"
              aria-label={lang === 'fil' ? 'Mga pahina ng lokal na partner' : 'Local collecting partner pages'}
            >
              {Array.from({ length: totalPages }, (_, idx) => {
                const active = idx === safePageIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectDot(idx)}
                    aria-label={
                      lang === 'fil' ? `Pahina ${idx + 1} ng ${totalPages}` : `Page ${idx + 1} of ${totalPages}`
                    }
                    aria-pressed={active}
                    className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] hover:bg-[var(--color-brand-surface)]"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        active ? 'w-8 bg-[var(--color-brand-primary)]' : 'w-2.5 bg-[#B8CBC1]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          ) : null}
        </section>

        {/* Section 2: OVERSEAS COLLECTION (Centered 3-Card Row) */}
        <section aria-labelledby="overseas-collections-heading" className="space-y-6 pt-2">
          <div>
            <h2
              id="overseas-collections-heading"
              className="text-2xl font-extrabold tracking-tight text-[var(--color-ink-primary)] sm:text-3xl"
            >
              {lang === 'fil' ? 'Pagbabayad Mula sa Abroad' : 'Overseas Collection'}
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--color-ink-secondary)]">
              {lang === 'fil'
                ? 'Mga akreditadong katuwang para sa Overseas Collections'
                : 'Accredited overseas collection partners'}
            </p>
          </div>

          <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
            {overseasCollectingPartners.map((partner) => (
              <li key={partner.id} className="min-w-0">
                <CollectingPartnerCard partner={partner} eager />
              </li>
            ))}
          </ul>
        </section>

        {/* Minimal Pre-validation Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-5 text-sm text-[var(--color-ink-secondary)]">
          <p className="font-medium">
            <strong>*</strong>{' '}
            {lang === 'fil'
              ? 'Sumusunod sa Pre-validation System (gumawa muna ng SPA bago magbayad).'
              : 'Compliant to Pre-validation System (generate an SPA first before paying).'}
          </p>
          <a
            href="https://spagen.philhealth.gov.ph/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center font-bold text-[var(--color-brand-primary)] hover:underline"
          >
            {lang === 'fil' ? 'Buksan ang SPA Generator' : 'Open SPA Generator'}
          </a>
        </div>
      </div>
    </div>
  );
}
