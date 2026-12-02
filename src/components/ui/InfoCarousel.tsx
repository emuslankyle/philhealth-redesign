import { useCallback, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { carouselSlides } from '../../data/home';
import { uiText } from '../../data/i18n';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

type SlideDirection = 'next' | 'prev';

export function InfoCarousel() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();
  const total = carouselSlides.length;
  // Default to index 1 (31st Anniversary) so left & right adjacent slides peek cleanly on initial view
  const [index, setIndex] = useState(total > 1 ? 1 : 0);
  const [direction, setDirection] = useState<SlideDirection>('next');
  const [animTick, setAnimTick] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  const prevSlide = carouselSlides[prevIndex];
  const slide = carouselSlides[index];
  const nextSlideItem = carouselSlides[nextIndex];

  const goPrev = useCallback(() => {
    setDirection('prev');
    setAnimTick((n) => n + 1);
    setIndex((i) => (i === 0 ? total - 1 : i - 1));
  }, [total]);

  const goNext = useCallback(() => {
    setDirection('next');
    setAnimTick((n) => n + 1);
    setIndex((i) => (i === total - 1 ? 0 : i + 1));
  }, [total]);

  function onSelectDot(idx: number) {
    if (idx === index) return;
    setDirection(idx > index ? 'next' : 'prev');
    setAnimTick((n) => n + 1);
    setIndex(idx);
  }

  function onTouchStart(e: TouchEvent<HTMLElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchMove(e: TouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const currentX = e.touches[0]?.clientX ?? touchStartX.current;
    const delta = currentX - touchStartX.current;
    const clamped = Math.max(-72, Math.min(72, delta * 0.45));
    setDragOffset(clamped);
  }

  function onTouchEnd(e: TouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    setDragOffset(0);
    if (Math.abs(delta) < 40) return;
    if (delta > 0) goPrev();
    else goNext();
  }

  function onTouchCancel() {
    touchStartX.current = null;
    setDragOffset(0);
  }

  function onCarouselKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  }

  function handleCenterClick() {
    if (slide.quickView) {
      openQuickView(slide.quickView);
    }
  }

  const slideAnimClass =
    animTick > 0 ? (direction === 'next' ? 'carousel-slide-next' : 'carousel-slide-prev') : '';

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === 'fil' ? 'Mga Tampok na Abiso at Programa' : 'Featured PhilHealth Announcements'}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchCancel}
      onKeyDown={onCarouselKeyDown}
      className="space-y-4 py-2"
    >
      <span className="sr-only" aria-live="polite">
        {`${index + 1} / ${total}: ${t(slide.title)}`}
      </span>

      {/* 3-Up Coverflow Stage (Canva Design) */}
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label={lang === 'fil' ? 'Nakaraang slide' : 'Previous slide'}
          className="carousel-arrow-btn carousel-arrow-btn--prev inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full text-[var(--color-ink-primary)]"
        >
          <ChevronLeftIcon className="carousel-arrow-btn__icon h-7 w-7" />
        </button>

        {/* Animated Carousel Viewport */}
        <div className="min-w-0 flex-1 overflow-hidden px-1 py-4">
          <div
            key={`${index}-${animTick}`}
            style={{
              transform: dragOffset ? `translate3d(${dragOffset}px, 0, 0)` : undefined,
              transition: dragOffset === 0 ? 'transform 200ms var(--ease-out)' : 'none',
            }}
            className={slideAnimClass}
          >
            {/* Desktop & Tablet 3-Up Stage */}
            <div className="hidden items-center justify-center gap-4 md:flex lg:gap-6">
              {/* Left Peek Slide */}
              <button
                type="button"
                onClick={goPrev}
                aria-label={`${lang === 'fil' ? 'Nakaraang slide:' : 'Previous slide:'} ${t(prevSlide.title)}`}
                className="pressable w-[25%] shrink-0 overflow-hidden rounded-[8px] bg-white opacity-80 shadow-[0_12px_28px_rgba(0,41,28,0.14)] transition-all hover:opacity-100"
              >
                {prevSlide.imageSrc ? (
                  <img
                    src={prevSlide.imageSrc}
                    alt={prevSlide.imageAlt ? t(prevSlide.imageAlt) : t(prevSlide.title)}
                    width={prevSlide.imageWidth ?? 821}
                    height={prevSlide.imageHeight ?? 449}
                    className="h-auto w-full object-contain"
                  />
                ) : null}
              </button>

              {/* Center Active Slide — Picture acts as button to open Quick View */}
              <button
                type="button"
                onClick={handleCenterClick}
                aria-label={`${t(slide.title)} — ${t(uiText.quickView)}`}
                className="pressable z-10 w-[48%] shrink-0 overflow-hidden rounded-[10px] bg-white shadow-[0_20px_48px_rgba(0,41,28,0.22)] transition-transform hover:-translate-y-0.5"
              >
                {slide.imageSrc ? (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt ? t(slide.imageAlt) : t(slide.title)}
                    width={slide.imageWidth ?? 821}
                    height={slide.imageHeight ?? 449}
                    className="h-auto w-full object-contain"
                  />
                ) : null}
              </button>

              {/* Right Peek Slide */}
              <button
                type="button"
                onClick={goNext}
                aria-label={`${lang === 'fil' ? 'Susunod na slide:' : 'Next slide:'} ${t(nextSlideItem.title)}`}
                className="pressable w-[25%] shrink-0 overflow-hidden rounded-[8px] bg-white opacity-80 shadow-[0_12px_28px_rgba(0,41,28,0.14)] transition-all hover:opacity-100"
              >
                {nextSlideItem.imageSrc ? (
                  <img
                    src={nextSlideItem.imageSrc}
                    alt={nextSlideItem.imageAlt ? t(nextSlideItem.imageAlt) : t(nextSlideItem.title)}
                    width={nextSlideItem.imageWidth ?? 821}
                    height={nextSlideItem.imageHeight ?? 449}
                    className="h-auto w-full object-contain"
                  />
                ) : null}
              </button>
            </div>

            {/* Mobile Single Active Banner — Picture acts as button to open Quick View */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={handleCenterClick}
                aria-label={`${t(slide.title)} — ${t(uiText.quickView)}`}
                className="pressable block w-full overflow-hidden rounded-[12px] bg-white shadow-[0_16px_36px_rgba(0,41,28,0.2)]"
              >
                {slide.imageSrc ? (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt ? t(slide.imageAlt) : t(slide.title)}
                    width={slide.imageWidth ?? 821}
                    height={slide.imageHeight ?? 449}
                    className="h-auto w-full object-contain"
                  />
                ) : null}
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={lang === 'fil' ? 'Susunod na slide' : 'Next slide'}
          className="carousel-arrow-btn carousel-arrow-btn--next inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full text-[var(--color-ink-primary)]"
        >
          <ChevronRightIcon className="carousel-arrow-btn__icon h-7 w-7" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div
        className="flex items-center justify-center gap-1.5"
        role="group"
        aria-label={lang === 'fil' ? 'Mga slide' : 'Slide indicators'}
      >
        {carouselSlides.map((s, idx) => {
          const active = idx === index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectDot(idx)}
              aria-label={`Slide ${idx + 1}: ${t(s.title)}`}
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
    </section>
  );
}
