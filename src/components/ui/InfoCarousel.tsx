import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { carouselSlides } from '../../data/home';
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
      className="rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-4 sm:p-6"
    >
      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={prevSlide}
          aria-label={lang === 'fil' ? 'Nakaraang balita' : 'Previous highlight'}
          className="pressable inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </button>

        <div className="min-w-0 flex-1 space-y-3 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-[6px] bg-[var(--color-brand-surface)] px-3 py-1 text-xs font-bold text-[var(--color-brand-primary-hover)]">
              {t(slide.badge)}
            </span>
            <span className="tabular-nums text-xs font-bold text-[var(--color-ink-secondary)]" aria-live="polite">
              {index + 1} / {total}
            </span>
          </div>

          <h2 className="text-xl font-bold leading-snug text-[var(--color-ink-primary)] sm:text-2xl">
            {t(slide.title)}
          </h2>

          <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
            {t(slide.summary)}
          </p>

          <div className="pt-1">
            {slide.routeTo ? (
              <Link
                to={slide.routeTo}
                className="pressable inline-flex min-h-[44px] items-center rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                {t(slide.actionLabel)}
              </Link>
            ) : slide.quickView ? (
              <button
                type="button"
                onClick={() => openQuickView(slide.quickView!)}
                className="pressable inline-flex min-h-[44px] items-center rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                {t(slide.actionLabel)}
              </button>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label={lang === 'fil' ? 'Susunod na balita' : 'Next highlight'}
          className="pressable inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-canvas)] text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="mt-4 flex items-center justify-center gap-2 border-t border-[var(--color-border-subtle)] pt-3">
        {carouselSlides.map((s, idx) => {
          const active = idx === index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${t(s.title)}`}
              aria-pressed={active}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] hover:bg-[var(--color-canvas)]"
            >
              <span
                aria-hidden="true"
                className={`h-3 rounded-full ${
                  active
                    ? 'w-7 bg-[var(--color-brand-primary)]'
                    : 'w-3 bg-[var(--color-border-control)]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
