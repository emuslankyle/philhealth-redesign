import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useFontScale } from '../../context/FontScaleContext';
import { useLanguage } from '../../context/LanguageContext';
import { navTabs, uiText } from '../../data/i18n';
import type { FontScale } from '../../data/types';
import { GlobalSearch } from '../ui/GlobalSearch';
import { MenuIcon } from '../ui/Icons';
import { MobileMenuDrawer } from './MobileMenuDrawer';

function PhilippineFlagThumb() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6 rounded-full" aria-hidden="true">
      <rect width="32" height="16" fill="#0038A8" />
      <rect y="16" width="32" height="16" fill="#CE1126" />
      <polygon points="0,0 17,16 0,32" fill="#FFFFFF" />
      <circle cx="6.5" cy="16" r="3" fill="#FCD116" />
    </svg>
  );
}

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const { scale, setScale } = useFontScale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fontOpen, setFontOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const fontPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fontOpen) return;
    function onDocClick(e: MouseEvent) {
      if (fontPopoverRef.current && !fontPopoverRef.current.contains(e.target as Node)) {
        setFontOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setFontOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [fontOpen]);

  const fontOptions: Array<{ id: FontScale; label: string; aria: string }> = [
    { id: 'compact', label: 'A-', aria: t(uiText.fontCompactLabel) },
    { id: 'default', label: 'A', aria: t(uiText.fontDefaultLabel) },
    { id: 'large', label: 'A+', aria: t(uiText.fontLargeLabel) },
  ];

  const nextLang = lang === 'en' ? 'fil' : 'en';

  return (
    <header className="sticky top-0 z-30 bg-[var(--color-nav-pine)]/95 text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Single-Row Sleek Navbar Matching Attached Reference */}
        <div className="flex items-center justify-between gap-2 xl:gap-3">
          {/* Top-Left: ONLY Untouched Two-Figure PhilHealth Emblem (No text, no Bagong Pilipinas, no white box) */}
          <Link
            to="/"
            aria-label={t(uiText.homeLogoAria)}
            className="focus-on-dark inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg"
          >
            <span className="block h-[42px] w-[22.5px] overflow-hidden">
              <img
                src="assets/logos/philhealth-official-logo.png"
                alt="PhilHealth"
                width={4000}
                height={1464}
                className="h-[42px] w-auto max-w-none"
              />
            </span>
          </Link>

          {/* Desktop 7-Tab Navigation (Clean borderless white links) */}
          <nav aria-label="Primary Navigation" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {navTabs.map((tab) => (
                <li key={tab.id}>
                  <NavLink
                    to={tab.path}
                    className={({ isActive }) =>
                      `focus-on-dark relative inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
                        isActive
                          ? 'font-bold text-[var(--color-accent-gold)]'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{t(tab.label)}</span>
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-[var(--color-accent-gold)]"
                          />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Controls: Gold Flag Language Switch + Aa Font Popover + Emerald Search Pill */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Gold Language Switch matching attached reference image */}
            <button
              type="button"
              role="switch"
              aria-checked={lang === 'fil'}
              aria-label={lang === 'fil' ? 'Switch language to English' : 'Switch language to Filipino'}
              onClick={() => setLang(nextLang)}
              className="btn-gold focus-on-gold inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-3 py-1 text-[13px] font-extrabold"
            >
              {lang === 'fil' ? (
                <>
                  <span>Filipino</span>
                  <span className="inline-flex h-7 w-11 items-center justify-start rounded-full bg-[#9AA5A0] p-0.5 shadow-inner">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
                      <PhilippineFlagThumb />
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex h-7 w-11 items-center justify-end rounded-full bg-[#04442F] p-0.5 shadow-inner">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-[#04442F] shadow-sm">
                      EN
                    </span>
                  </span>
                  <span>English</span>
                </>
              )}
            </button>

            {/* Senior Font-Size Popover (Aa) */}
            <div ref={fontPopoverRef} className="relative">
              <button
                type="button"
                onClick={() => setFontOpen((v) => !v)}
                aria-expanded={fontOpen}
                aria-label={t(uiText.fontSizeLabel)}
                className="btn-dark-glass focus-on-dark inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-3 text-sm font-bold"
              >
                Aa
              </button>

              {fontOpen ? (
                <div
                  role="group"
                  aria-label={t(uiText.fontSizeLabel)}
                  className="absolute right-0 z-50 mt-2 flex items-center gap-1.5 rounded-[18px] bg-white p-2 text-[var(--color-ink-primary)] shadow-[var(--shadow-dropdown)]"
                >
                  {fontOptions.map((opt) => {
                    const active = scale === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setScale(opt.id)}
                        aria-label={opt.aria}
                        aria-pressed={active}
                        className={`min-h-[44px] min-w-[44px] rounded-[12px] px-3 text-sm font-extrabold ${
                          active ? 'btn-gold focus-on-gold' : 'btn-surface'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Desktop Emerald Pill Search Bar */}
            <div className="hidden w-48 lg:block xl:w-52">
              <GlobalSearch idPrefix="desktop" />
            </div>

            {/* Mobile Labeled Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="btn-dark-glass focus-on-dark inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-bold xl:hidden"
            >
              <MenuIcon className="h-5 w-5" />
              <span className="hidden sm:inline">{t(uiText.menuButton)}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Row 2: Emerald Pill Search Bar */}
        <div className="mt-2.5 lg:hidden">
          <GlobalSearch idPrefix="mobile" />
        </div>
      </div>

      <MobileMenuDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </header>
  );
}
