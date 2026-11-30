import { useEffect, useId, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { uiText } from '../../data/i18n';
import { CloseIcon, ExternalLinkIcon } from './Icons';

export function QuickViewModal() {
  const { activeQuickView, closeQuickView } = useSupport();
  const { t } = useLanguage();
  const titleId = useId();
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!activeQuickView) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const modalEl = modalRef.current;
    if (!modalEl) return;

    const focusableSelector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = Array.from(modalEl.querySelectorAll<HTMLElement>(focusableSelector));
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeQuickView();
        return;
      }
      if (e.key !== 'Tab' || !modalEl) return;

      const currentFocusables = Array.from(modalEl.querySelectorAll<HTMLElement>(focusableSelector));
      if (currentFocusables.length === 0) return;

      const first = currentFocusables[0];
      const last = currentFocusables[currentFocusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [activeQuickView, closeQuickView]);

  if (!activeQuickView) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#00291C]/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuickView();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="modal-enter flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[24px] bg-[var(--color-surface)] shadow-[var(--shadow-modal)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-[var(--color-nav-pine)] px-5 py-4 text-white sm:px-6">
          <div>
            {activeQuickView.subtitle ? (
              <p className="mb-1 text-sm font-semibold text-[var(--color-accent-gold)]">
                {t(activeQuickView.subtitle)}
              </p>
            ) : null}
            <h2 id={titleId} className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
              {t(activeQuickView.title)}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeQuickView}
            aria-label={t(uiText.closeModal)}
            className="btn-dark-glass focus-on-dark inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="scroll-contain flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="text-base leading-relaxed text-[var(--color-ink-primary)]">
            {t(activeQuickView.summary)}
          </p>

          {activeQuickView.sections.map((section, idx) => (
            <section
              key={idx}
              className="rounded-[18px] bg-[var(--color-canvas)] p-4 sm:p-5"
            >
              <h3 className="mb-2.5 text-lg font-extrabold text-[var(--color-brand-pine)]">
                {t(section.heading)}
              </h3>
              <ul className="space-y-2 text-[var(--color-ink-primary)]">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--color-brand-primary)]"
                    />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Action Footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 bg-[var(--color-canvas)] px-5 py-4 sm:px-6">
          {activeQuickView.officialUrl ? (
            <a
              href={activeQuickView.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-base font-bold"
            >
              <span>{t(activeQuickView.officialLabel ?? uiText.openOfficialSite)}</span>
              <ExternalLinkIcon />
            </a>
          ) : null}
          <button
            type="button"
            onClick={closeQuickView}
            className="btn-surface inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-base font-bold"
          >
            {t(uiText.closeModal)}
          </button>
        </div>
      </div>
    </div>
  );
}
