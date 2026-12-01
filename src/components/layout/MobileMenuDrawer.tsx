import { useEffect, useRef, type RefObject } from 'react';
import { NavLink } from 'react-router-dom';
import { useFontScale } from '../../context/FontScaleContext';
import { useLanguage } from '../../context/LanguageContext';
import { navTabs, navTranslations, uiText } from '../../data/i18n';
import type { FontScale } from '../../data/types';
import { CloseIcon } from '../ui/Icons';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export function MobileMenuDrawer({ isOpen, onClose, returnFocusRef }: MobileMenuDrawerProps) {
  const { lang, t } = useLanguage();
  const { scale, setScale } = useFontScale();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const drawerEl = drawerRef.current;
    if (!drawerEl) return;

    const focusableSelector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = Array.from(drawerEl.querySelectorAll<HTMLElement>(focusableSelector));
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !drawerEl) return;

      const current = Array.from(drawerEl.querySelectorAll<HTMLElement>(focusableSelector));
      if (current.length === 0) return;

      const first = current[0];
      const last = current[current.length - 1];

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
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  const fontOptions: Array<{ id: FontScale; label: string }> = [
    { id: 'compact', label: 'A-' },
    { id: 'default', label: 'A' },
    { id: 'large', label: 'A+' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#00291C]/70 backdrop-blur-xs xl:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={t(uiText.menuButton)}
        className="drawer-enter-right scroll-contain flex h-dvh w-[300px] max-w-[85vw] flex-col overflow-y-auto bg-[var(--color-surface)] p-5 pb-24 text-[var(--color-ink-primary)] shadow-[var(--shadow-modal)]"
      >
        <div className="flex h-[48px] shrink-0 items-center justify-between pb-2">
          <span className="text-lg font-extrabold whitespace-nowrap text-[var(--color-brand-pine)]">
            {t(uiText.menuButton)}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(uiText.closeMenu)}
            className="btn-surface inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="mt-3 flex-1">
          <ul className="space-y-2">
            {navTabs.map((tab) => (
              <li key={tab.id}>
                {tab.externalUrl ? (
                  <a
                    href={tab.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex h-[48px] w-full items-center rounded-[14px] px-4 text-base font-bold whitespace-nowrap text-[var(--color-ink-primary)] transition-all hover:bg-[var(--color-brand-surface)]"
                  >
                    <span className="truncate whitespace-nowrap">{navTranslations[lang][tab.id]}</span>
                  </a>
                ) : (
                  <NavLink
                    to={tab.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex h-[48px] w-full items-center rounded-[14px] px-4 text-base font-bold whitespace-nowrap transition-all ${
                        isActive
                          ? 'btn-emerald text-white'
                          : 'text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]'
                      }`
                    }
                  >
                    <span className="truncate whitespace-nowrap">{navTranslations[lang][tab.id]}</span>
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 shrink-0 pt-4">
          <div className="flex items-center justify-between gap-2 rounded-[16px] bg-[var(--color-canvas)] p-3">
            <span className="text-sm font-bold whitespace-nowrap text-[var(--color-ink-primary)]">
              {t(uiText.fontSizeLabel)}
            </span>
            <div className="inline-flex shrink-0 gap-1">
              {fontOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScale(opt.id)}
                  aria-pressed={scale === opt.id}
                  className={`h-[44px] w-[44px] shrink-0 rounded-[10px] text-sm font-extrabold ${
                    scale === opt.id ? 'btn-gold focus-on-gold' : 'btn-surface'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
