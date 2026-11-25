import { useEffect, useRef, type RefObject } from 'react';
import { NavLink } from 'react-router-dom';
import { useFontScale } from '../../context/FontScaleContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { navTabs, uiText } from '../../data/i18n';
import type { FontScale } from '../../data/types';
import { CloseIcon, PhoneIcon } from '../ui/Icons';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export function MobileMenuDrawer({ isOpen, onClose, returnFocusRef }: MobileMenuDrawerProps) {
  const { t } = useLanguage();
  const { scale, setScale } = useFontScale();
  const { openDrawer } = useSupport();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const drawerEl = drawerRef.current;
    if (!drawerEl) return;

    const focusableSelector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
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
      className="fixed inset-0 z-50 flex justify-end bg-[#15241D]/55 lg:hidden"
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
        className="drawer-enter-right scroll-contain flex h-full w-full max-w-xs flex-col overflow-y-auto border-l border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-modal)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3">
          <span className="font-bold text-[var(--color-ink-primary)]">{t(uiText.menuButton)}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(uiText.closeMenu)}
            className="pressable inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-ink-primary)]"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="mt-4 flex-1">
          <ul className="space-y-1.5">
            {navTabs.map((tab) => (
              <li key={tab.id}>
                <NavLink
                  to={tab.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-[10px] px-4 py-2.5 text-base font-bold ${
                      isActive
                        ? 'bg-[var(--color-brand-surface)] text-[var(--color-brand-primary-hover)] underline underline-offset-4'
                        : 'text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]'
                    }`
                  }
                >
                  {t(tab.label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 space-y-4 border-t border-[var(--color-border-subtle)] pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[var(--color-ink-primary)]">{t(uiText.fontSizeLabel)}</span>
            <div className="inline-flex rounded-[10px] border border-[var(--color-border-control)] p-0.5">
              {fontOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScale(opt.id)}
                  aria-pressed={scale === opt.id}
                  className={`min-h-[44px] min-w-[44px] rounded-[8px] px-2 text-sm font-bold ${
                    scale === opt.id
                      ? 'bg-[var(--color-brand-primary)] text-white'
                      : 'text-[var(--color-ink-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              openDrawer();
            }}
            className="pressable flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--color-accent-gold)] px-4 py-2.5 text-base font-bold text-[var(--color-ink-primary)]"
          >
            <PhoneIcon className="h-5 w-5" />
            <span>{t(uiText.askHenryPillSubtitle)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
