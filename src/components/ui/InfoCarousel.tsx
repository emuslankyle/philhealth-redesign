import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { carouselSlides } from '../../data/home';
import { ActionRowButton } from './ActionRowButton';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from './Icons';

export function InfoCarousel() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slide = carouselSlides[index];
  const total = carouselSlides.length;

  const prevSlide = useCallback(() => {
    setIndex((i) => (i === 0 ? total - 1 : i - 1));
  }, [total]);

  const nextSlide = useCallback(() => {
    setIndex((i) => (i === total - 1 ? 0 : i + 1));
  }, [total]);

  useEffect(() => {
    if (!isPlaying || isPausedByHover) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((i) => (i === total - 1 ? 0 : i + 1));
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying, isPausedByHover, total]);

  function onTouchStart(e: TouchEvent<HTMLElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: TouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) prevSlide();
    else nextSlide();
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === 'fil' ? 'Mga Tampok na Abiso at Programa' : 'Featured PhilHealth Announcements'}
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      onFocusCapture={() => setIsPausedByHover(true)}
      onBlurCapture={() => setIsPausedByHover(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="card-elevated action-card rounded-[24px]"
    >
      <div className="action-card__body p-5 sm:p-8 sm:pb-6">
        {/* Top Bar: Emerald Surface Badge + Slide Counter + Pause/Play */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-[8px] bg-[var(--color-brand-surface)] px-3 py-1 text-xs font-bold text-[var(--color-brand-pine)]">
            {t(slide.badge)}
          </span>

          <div className="flex items-center gap-2.5">
            <span
              className="tabular-nums text-xs font-bold text-[var(--color-ink-secondary)]"
              aria-live="polite"
            >
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((v) => !v)}
              aria-pressed={isPlaying}
              aria-label={
                isPlaying
                  ? lang === 'fil'
                    ? 'Ihinto ang awtomatikong pagpalit ng slide'
                    : 'Pause slide rotation'
                  : lang === 'fil'
                    ? 'I-play ang awtomatikong pagpalit ng slide'
                    : 'Play slide rotation'
              }
              className="btn-surface inline-flex min-h-[44px] items-center gap-1.5 rounded-[12px] px-3 text-xs font-bold text-[var(--color-ink-primary)]"
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
              <span>{isPlaying ? (lang === 'fil' ? 'Ihinto' : 'Pause') : 'Play'}</span>
            </button>
          </div>
        </div>

        {/* Slide Content: Tactile Arrow Controls + Official Banner + Editorial Copy */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={prevSlide}
            aria-label={lang === 'fil' ? 'Nakaraang slide' : 'Previous slide'}
            className="btn-surface hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full sm:inline-flex"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          <div className="grid min-w-0 flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {slide.imageSrc ? (
              <div className="overflow-hidden rounded-[16px] bg-[var(--color-canvas)] p-2 shadow-xs lg:col-span-6">
                <img
                  src={slide.imageSrc}
                  alt={slide.imageAlt ? t(slide.imageAlt) : t(slide.title)}
                  width={slide.imageWidth ?? 821}
                  height={slide.imageHeight ?? 449}
                  className="h-auto w-full rounded-[12px] object-contain"
                />
              </div>
            ) : null}

            <div className={`space-y-3 py-1 ${slide.imageSrc ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
              <h2 className="text-xl font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-2xl">
                {t(slide.title)}
              </h2>

              <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(slide.summary)}
              </p>

              {/* Mobile Arrow Controls */}
              <div className="flex items-center gap-2 pt-1 sm:hidden">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label={lang === 'fil' ? 'Nakaraang slide' : 'Previous slide'}
                  className="btn-surface inline-flex h-[48px] w-[48px] items-center justify-center rounded-full"
                >
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={lang === 'fil' ? 'Susunod na slide' : 'Next slide'}
                  className="btn-surface inline-flex h-[48px] w-[48px] items-center justify-center rounded-full"
                >
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label={lang === 'fil' ? 'Susunod na slide' : 'Next slide'}
            className="btn-surface hidden h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full sm:inline-flex"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div
          className="mt-4 flex items-center justify-center gap-1.5"
          role="group"
          aria-label={lang === 'fil' ? 'Mga slide' : 'Slide indicators'}
        >
          {carouselSlides.map((s, idx) => {
            const active = idx === index;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Slide ${idx + 1}: ${t(s.title)}`}
                aria-pressed={active}
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] hover:bg-[var(--color-canvas)]"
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
      </div>

      {/* Wide Rectangle Flush Bottom Action Row */}
      {slide.quickView ? (
        <ActionRowButton onClick={() => openQuickView(slide.quickView!)} tone="primary">
          {t(slide.actionLabel)}
        </ActionRowButton>
      ) : slide.routeTo ? (
        <ActionRowButton to={slide.routeTo} tone="primary">
          {t(slide.actionLabel)}
        </ActionRowButton>
      ) : null}
    </section>
  );
}
