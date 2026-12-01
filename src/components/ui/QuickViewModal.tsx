import { useEffect, useId, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { uiText } from '../../data/i18n';
import type { DefinedListItem, LocalizedText } from '../../data/types';
import { ActionRowButton, ActionRowGroup } from './ActionRowButton';
import { CloseIcon } from './Icons';

function isDefinedItem(item: LocalizedText | DefinedListItem): item is DefinedListItem {
  return 'detail' in item;
}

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
        className="modal-enter action-card max-h-[88dvh] w-full max-w-2xl rounded-[24px] bg-[var(--color-surface)] shadow-[var(--shadow-modal)]"
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 bg-[var(--color-nav-pine)] px-5 py-4 text-white sm:px-6">
          <div className="min-w-0">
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
            className="btn-dark-glass focus-on-dark inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable Body (never clipped, max ~65ch left-aligned prose) */}
        <div className="scroll-contain action-card__body space-y-5 overflow-y-auto px-5 py-5 text-left sm:px-6">
          <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-primary)]">
            {t(activeQuickView.summary)}
          </p>

          {/* Labeled Fields List (for Benefit Packages: Payment, Billing & Coverage, Requirements, Where Available) */}
          {activeQuickView.labeledFields && activeQuickView.labeledFields.length > 0 ? (
            <dl className="divide-y divide-[var(--color-border-subtle)] rounded-[16px] bg-[var(--color-canvas)] px-4 sm:px-5">
              {activeQuickView.labeledFields.map((field, fIdx) => (
                <div key={fIdx} className="py-3.5 sm:grid sm:grid-cols-12 sm:gap-4">
                  <dt className="text-sm font-extrabold text-[var(--color-brand-pine)] sm:col-span-4">
                    {t(field.label)}
                  </dt>
                  <dd className="mt-1 max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-primary)] sm:col-span-8 sm:mt-0">
                    {t(field.value)}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {/* Structured Sections (for Members, Partners, Online Services, About Us) */}
          {activeQuickView.sections.map((section, idx) => (
            <section
              key={idx}
              className="rounded-[16px] bg-[var(--color-canvas)] p-4 sm:p-5"
            >
              <h3 className="mb-3 text-base font-extrabold text-[var(--color-brand-pine)] sm:text-lg">
                {t(section.heading)}
              </h3>
              <ul className="space-y-2.5 text-base leading-relaxed text-[var(--color-ink-primary)]">
                {section.items.map((item, itemIdx) => {
                  if (isDefinedItem(item)) {
                    return (
                      <li key={itemIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-brand-primary)]"
                        />
                        <span className="max-w-[65ch]">
                          {item.term ? (
                            <strong className="font-bold text-[var(--color-ink-primary)]">
                              {t(item.term)}:{' '}
                            </strong>
                          ) : null}
                          {t(item.detail)}
                        </span>
                      </li>
                    );
                  }
                  return (
                    <li key={itemIdx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-brand-primary)]"
                      />
                      <span className="max-w-[65ch]">{t(item)}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          {/* Footnote / Circular Citation */}
          {activeQuickView.footnote ? (
            <p className="max-w-[65ch] rounded-[12px] bg-[var(--color-brand-surface)] px-4 py-3 text-sm leading-relaxed text-[var(--color-ink-primary)]">
              {t(activeQuickView.footnote)}
            </p>
          ) : null}
        </div>

        {/* Flush Bottom Action Row */}
        {activeQuickView.officialUrl ? (
          <ActionRowGroup>
            <ActionRowButton onClick={closeQuickView} tone="secondary">
              {t(uiText.closeModal)}
            </ActionRowButton>
            <ActionRowButton href={activeQuickView.officialUrl} external tone="primary">
              {t(activeQuickView.officialLabel ?? uiText.openOfficialSite)}
            </ActionRowButton>
          </ActionRowGroup>
        ) : (
          <ActionRowButton onClick={closeQuickView} tone="secondary">
            {t(uiText.closeModal)}
          </ActionRowButton>
        )}
      </div>
    </div>
  );
}
