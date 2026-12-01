import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { uiText } from '../../data/i18n';

export function AskHenryWidget() {
  const { t } = useLanguage();
  const { isDrawerOpen, openDrawer, closeDrawer } = useSupport();

  function togglePopup() {
    if (isDrawerOpen) closeDrawer();
    else openDrawer();
  }

  const label = isDrawerOpen ? t(uiText.askHenryCloseAria) : t(uiText.askHenryOpenAria);

  return (
    <div className="fixed bottom-4 right-4 z-20 pb-[env(safe-area-inset-bottom,0px)] md:bottom-5 md:right-5 md:z-30">
      <button
        type="button"
        onClick={togglePopup}
        aria-label={label}
        aria-expanded={isDrawerOpen}
        aria-controls="ask-henry-dialog"
        className="pressable inline-flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-full bg-white shadow-[var(--shadow-floating-pill)] transition-transform hover:-translate-y-0.5 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-gold)]"
      >
        <span className="pointer-events-none block h-[48px] w-[40px] overflow-hidden" aria-hidden="true">
          <img
            src="assets/logos/ask-henry-click-to-call.png"
            alt=""
            width={1973}
            height={876}
            className="block h-[48px] w-auto max-w-none -translate-x-[1px]"
          />
        </span>
      </button>
    </div>
  );
}
