import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { uiText } from '../../data/i18n';
import { CloseIcon, PhoneIcon } from './Icons';

export function AskHenryWidget() {
  const { t } = useLanguage();
  const { openDrawer, isMinimized, setMinimized } = useSupport();

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-20 pb-[env(safe-area-inset-bottom,0px)]">
        <button
          type="button"
          onClick={() => {
            setMinimized(false);
            openDrawer();
          }}
          className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--color-border-control)] bg-[var(--color-surface)] px-4 py-2 text-sm font-bold text-[var(--color-ink-primary)] shadow-[var(--shadow-floating-pill)] hover:bg-[var(--color-brand-surface)]"
        >
          <PhoneIcon className="h-4 w-4 text-[var(--color-brand-primary)]" />
          <span>{t(uiText.askHenryRestore)}</span>
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Desktop: Compact Minimizable Bottom-Right Pill */}
      <div className="fixed bottom-5 right-5 z-20 hidden items-center gap-1 rounded-full border border-[var(--color-border-control)] bg-[var(--color-surface)] p-1.5 shadow-[var(--shadow-floating-pill)] md:flex">
        <button
          type="button"
          onClick={openDrawer}
          className="pressable flex min-h-[44px] items-center gap-3 rounded-full bg-white px-2.5 py-1 text-left hover:bg-[var(--color-canvas)]"
        >
          <img
            src="assets/logos/ask-henry-click-to-call.png"
            alt="Ask Henry Click to Call or Chat"
            width={1973}
            height={876}
            className="h-10 w-auto shrink-0 object-contain"
          />
          <span className="pr-1">
            <span className="block text-xs font-bold text-[var(--color-brand-primary)]">
              {t(uiText.askHenryPillTitle)}
            </span>
            <span className="block text-xs font-semibold text-[var(--color-ink-primary)]">
              {t(uiText.askHenryPillSubtitle)}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label={t(uiText.askHenryMinimize)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas)] hover:text-[var(--color-ink-primary)]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Mobile: Slim, Non-Blocking Pinned Bottom Bar (Fitts's Law) */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--color-border-control)] bg-[var(--color-surface)] px-3 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom,0px))] shadow-[var(--shadow-floating-pill)] md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
          <button
            type="button"
            onClick={openDrawer}
            className="pressable flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 rounded-[10px] bg-white px-2 py-1 text-left hover:bg-[var(--color-canvas)]"
          >
            <img
              src="assets/logos/ask-henry-click-to-call.png"
              alt="Ask Henry Click to Call or Chat"
              width={1973}
              height={876}
              className="h-8 w-auto shrink-0 object-contain"
            />
            <span className="truncate text-xs font-bold text-[var(--color-ink-primary)]">
              {t(uiText.askHenryPillSubtitle)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label={t(uiText.askHenryMinimize)}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--color-border-subtle)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
