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
      className="card-elevated rounded-[24px] p-5 sm:p-8"
    >
      <div className="flex items-center gap-3 sm:gap-6">
        <button
          type="button"
          onClick={prevSlide}
          aria-label={lang === 'fil' ? 'Nakaraang balita' : 'Previous highlight'}
          className="btn-gold focus-on-gold inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </button>

        <div className="min-w-0 flex-1 space-y-3 py-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-[var(--color-brand-surface)] px-3.5 py-1 text-xs font-bold text-[var(--color-brand-pine)]">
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

          <div className="pt-1">
            {slide.routeTo ? (
              <Link
                to={slide.routeTo}
                className="btn-emerald inline-flex min-h-[44px] items-center rounded-full px-6 py-2.5 text-sm font-bold"
              >
                {t(slide.actionLabel)}
              </Link>
            ) : slide.quickView ? (
              <button
                type="button"
                onClick={() => openQuickView(slide.quickView!)}
                className="btn-emerald inline-flex min-h-[44px] items-center rounded-full px-6 py-2.5 text-sm font-bold"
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
          className="btn-gold focus-on-gold inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="mt-5 flex items-center justify-center gap-2 pt-3">
        {carouselSlides.map((s, idx) => {
          const active = idx === index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${t(s.title)}`}
              aria-pressed={active}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full hover:bg-[var(--color-canvas)]"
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
    </section>
  );
}
