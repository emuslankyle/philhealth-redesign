import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { carouselSlides } from '../../data/home';
import { ActionRowButton } from './ActionRowButton';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

export function InfoCarousel() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();
  const [index, setIndex] = useState(0);

  const slide = carouselSlides[index];
  const total = carouselSlides.length;

  function prevSlide() {
    setIndex((i) => (i === 0 ? total - 1 : i - 1));
  }

  function nextSlide() {
    setIndex((i) => (i === total - 1 ? 0 : i + 1));
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === 'fil' ? 'Mga Pangunahing Programa ng PhilHealth' : 'PhilHealth Program Highlights'}
      className="card-elevated action-card rounded-[24px]"
    >
      <div className="action-card__body p-5 sm:p-8 sm:pb-6">
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={prevSlide}
            aria-label={lang === 'fil' ? 'Nakaraang balita' : 'Previous highlight'}
            className="btn-surface inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          <div className="min-w-0 flex-1 space-y-3 py-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-[8px] bg-[var(--color-brand-surface)] px-3 py-1 text-xs font-bold text-[var(--color-brand-pine)]">
                {t(slide.badge)}
              </span>
              <span className="tabular-nums text-xs font-bold text-[var(--color-ink-secondary)]" aria-live="polite">
                {index + 1} / {total}
              </span>
            </div>

            <h2 className="text-xl font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-2xl">
              {t(slide.title)}
            </h2>

            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {t(slide.summary)}
            </p>
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label={lang === 'fil' ? 'Susunod na balita' : 'Next highlight'}
            className="btn-surface inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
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
      {slide.routeTo ? (
        <ActionRowButton to={slide.routeTo} tone="primary">
          {t(slide.actionLabel)}
        </ActionRowButton>
      ) : slide.quickView ? (
        <ActionRowButton onClick={() => openQuickView(slide.quickView!)} tone="primary">
          {t(slide.actionLabel)}
        </ActionRowButton>
      ) : null}
    </section>
  );
}
