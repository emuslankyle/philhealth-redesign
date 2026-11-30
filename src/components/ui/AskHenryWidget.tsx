import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { uiText } from '../../data/i18n';
import { CloseIcon, PhoneIcon } from './Icons';

export function AskHenryWidget() {
  const { t } = useLanguage();
  const { isDrawerOpen, openDrawer, closeDrawer, isMinimized, setMinimized } = useSupport();

  function togglePopup() {
    if (isDrawerOpen) closeDrawer();
    else openDrawer();
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-5 z-30 pb-[env(safe-area-inset-bottom,0px)]">
        <button
          type="button"
          onClick={() => {
            setMinimized(false);
            openDrawer();
          }}
          className="btn-gold focus-on-gold inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold"
        >
          <PhoneIcon className="h-4 w-4" />
          <span>{t(uiText.askHenryRestore)}</span>
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Desktop: Tactile Borderless Gold Pill with Layered Shadow */}
      <div className="btn-gold fixed bottom-5 right-5 z-30 hidden items-center gap-1 rounded-full p-1 md:flex">
        <button
          type="button"
          onClick={togglePopup}
          aria-expanded={isDrawerOpen}
          className="focus-on-gold flex min-h-[44px] items-center gap-2.5 rounded-full px-2.5 py-1 text-left transition-colors hover:bg-black/5"
        >
          <span className="inline-flex shrink-0 items-center rounded-full bg-white px-1.5 py-1 shadow-xs">
            <img
              src="assets/logos/ask-henry-click-to-call.png"
              alt="Ask Henry PhilHealth Assistant"
              width={1973}
              height={876}
              className="h-7 w-auto object-contain"
            />
          </span>
          <span className="pr-1">
            <span className="block text-sm font-extrabold leading-tight text-[var(--color-ink-primary)]">
              {t(uiText.askHenryPillTitle)}
            </span>
            <span className="block text-[11px] font-bold text-[var(--color-brand-pine)]">
              {t(uiText.askHenryPillSubtitle)}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label={t(uiText.askHenryMinimize)}
          className="focus-on-gold inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[var(--color-ink-primary)] hover:bg-black/10"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Mobile: Slim, Non-Blocking Pinned Bottom Bar (Zero harsh top border) */}
      <div className="fixed inset-x-0 bottom-0 z-20 bg-[linear-gradient(180deg,#FDF04B_0%,#F2D70B_100%)] px-3 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom,0px))] shadow-[0_-6px_24px_rgba(0,41,28,0.18)] md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
          <button
            type="button"
            onClick={togglePopup}
            aria-expanded={isDrawerOpen}
            className="focus-on-gold flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 rounded-full px-2 py-1 text-left hover:bg-black/5"
          >
            <span className="inline-flex shrink-0 items-center rounded-full bg-white px-1.5 py-0.5 shadow-xs">
              <img
                src="assets/logos/ask-henry-click-to-call.png"
                alt="Ask Henry PhilHealth Assistant"
                width={1973}
                height={876}
                className="h-7 w-auto object-contain"
              />
            </span>
            <span className="truncate text-sm font-extrabold text-[var(--color-ink-primary)]">
              {t(uiText.askHenryPillTitle)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label={t(uiText.askHenryMinimize)}
            className="focus-on-gold inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-[var(--color-ink-primary)] hover:bg-black/10"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}
