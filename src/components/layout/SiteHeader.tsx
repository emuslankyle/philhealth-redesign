import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useFontScale } from '../../context/FontScaleContext';
import { useLanguage } from '../../context/LanguageContext';
import { navTabs, navTranslations, uiText } from '../../data/i18n';
import type { FontScale } from '../../data/types';
import { GlobalSearch } from '../ui/GlobalSearch';
import { MenuIcon } from '../ui/Icons';
import { MobileMenuDrawer } from './MobileMenuDrawer';

function UsFlagThumb() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-6 w-6 shrink-0 rounded-full"
      aria-hidden="true"
      data-flag="us"
    >
      <defs>
        <clipPath id="us-flag-circle">
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#us-flag-circle)">
        <rect width="32" height="32" fill="#FFFFFF" />
        <rect y="0" width="32" height="2.46" fill="#B22234" />
        <rect y="4.92" width="32" height="2.46" fill="#B22234" />
        <rect y="9.85" width="32" height="2.46" fill="#B22234" />
        <rect y="14.77" width="32" height="2.46" fill="#B22234" />
        <rect y="19.69" width="32" height="2.46" fill="#B22234" />
        <rect y="24.62" width="32" height="2.46" fill="#B22234" />
        <rect y="29.54" width="32" height="2.46" fill="#B22234" />
        <rect width="16" height="17.23" fill="#3C3B6E" />
        <circle cx="4.5" cy="4.2" r="0.95" fill="#FFFFFF" />
        <circle cx="8.5" cy="4.2" r="0.95" fill="#FFFFFF" />
        <circle cx="12.5" cy="4.2" r="0.95" fill="#FFFFFF" />
        <circle cx="6.5" cy="7.2" r="0.95" fill="#FFFFFF" />
        <circle cx="10.5" cy="7.2" r="0.95" fill="#FFFFFF" />
        <circle cx="4.5" cy="10.2" r="0.95" fill="#FFFFFF" />
        <circle cx="8.5" cy="10.2" r="0.95" fill="#FFFFFF" />
        <circle cx="12.5" cy="10.2" r="0.95" fill="#FFFFFF" />
        <circle cx="6.5" cy="13.2" r="0.95" fill="#FFFFFF" />
        <circle cx="10.5" cy="13.2" r="0.95" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

function PhilippineFlagThumb() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-6 w-6 shrink-0 rounded-full"
      aria-hidden="true"
      data-flag="ph"
    >
      <defs>
        <clipPath id="ph-flag-circle">
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#ph-flag-circle)">
        <rect width="32" height="16" fill="#0038A8" />
        <rect y="16" width="32" height="16" fill="#CE1126" />
        <polygon points="0,0 16,16 0,32" fill="#FFFFFF" />
        <circle cx="5.8" cy="16" r="2.7" fill="#FCD116" />
        <circle cx="2.5" cy="6.2" r="1" fill="#FCD116" />
        <circle cx="11.5" cy="16" r="1" fill="#FCD116" />
        <circle cx="2.5" cy="25.8" r="1" fill="#FCD116" />
      </g>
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

  const isFilipino = lang === 'fil';
  const nextLang = isFilipino ? 'en' : 'fil';
  const currentAccessibleLang = isFilipino ? uiText.langFilipinoAccessible : uiText.langEnglishAccessible;
  const targetAccessibleLang = isFilipino ? uiText.langEnglishAccessible : uiText.langFilipinoAccessible;

  return (
    <header className="sticky top-0 z-30 bg-[var(--color-nav-pine)]/95 text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md">
      <div className="mx-auto max-w-[1360px] px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Adaptive Single-Row Navbar (Scales cleanly across A- / A / A+ and EN / FIL) */}
        <div className="flex min-h-[48px] items-center justify-between gap-2 xl:gap-3">
          {/* Top-Left: ONLY Untouched Two-Figure PhilHealth Emblem */}
          <Link
            to="/"
            aria-label={t(uiText.homeLogoAria)}
            className="focus-on-dark inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-lg"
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

          {/* Desktop 7-Tab Navigation: Equal-width grid scaling smoothly with root font size */}
          <nav aria-label="Primary Navigation" className="hidden min-w-0 flex-1 xl:block">
            <ul className="mx-auto grid w-full max-w-[840px] grid-cols-7 items-center">
              {navTabs.map((tab) => (
                <li key={tab.id} className="min-w-0">
                  {tab.externalUrl ? (
                    <a
                      href={tab.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-on-dark relative flex min-h-[44px] w-full items-center justify-center rounded-full px-1 py-1.5 text-center text-[0.70rem] font-semibold leading-tight text-white/90 transition-colors hover:bg-white/10 hover:text-white 2xl:text-[0.78rem]"
                    >
                      <span>{navTranslations[lang][tab.id]}</span>
                    </a>
                  ) : (
                    <NavLink
                      to={tab.path}
                      className={({ isActive }) =>
                        `focus-on-dark relative flex min-h-[44px] w-full items-center justify-center rounded-full px-1 py-1.5 text-center text-[0.70rem] font-semibold leading-tight transition-colors 2xl:text-[0.78rem] ${
                          isActive
                            ? 'text-[var(--color-accent-gold)]'
                            : 'text-white/90 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{navTranslations[lang][tab.id]}</span>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[var(--color-accent-gold)]"
                            />
                          ) : null}
                        </>
                      )}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Controls: Flag Language Switch + Aa Font Popover + Emerald Search Pill */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Gold Flag Language Switch (US Flag for EN, PH Flag for FIL) */}
            <button
              type="button"
              role="switch"
              aria-checked={isFilipino}
              aria-label={`Language: ${currentAccessibleLang}. Activate to switch to ${targetAccessibleLang}.`}
              onClick={() => setLang(nextLang)}
              className="btn-gold focus-on-gold inline-flex min-h-[44px] min-w-[136px] shrink-0 items-center justify-between gap-2 rounded-full px-2.5 py-1 text-[0.75rem] font-extrabold whitespace-nowrap"
            >
              <span
                className={`inline-flex h-7 w-11 shrink-0 items-center rounded-full p-0.5 shadow-inner transition-colors duration-200 ${
                  isFilipino ? 'bg-[#6F7B76]' : 'bg-[#04442F]'
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    isFilipino ? 'translate-x-4' : 'translate-x-0'
                  }`}
                >
                  {isFilipino ? <PhilippineFlagThumb /> : <UsFlagThumb />}
                </span>
              </span>

              <span className="min-w-[66px] shrink-0 px-1 text-center whitespace-nowrap">
                {isFilipino ? uiText.langFilipinoLabel : uiText.langEnglishLabel}
                <span className="sr-only"> ({currentAccessibleLang})</span>
              </span>
            </button>

            {/* Senior Font-Size Popover (Aa) */}
            <div ref={fontPopoverRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setFontOpen((v) => !v)}
                aria-expanded={fontOpen}
                aria-label={t(uiText.fontSizeLabel)}
                className="btn-dark-glass focus-on-dark inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-sm font-bold"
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
                        className={`h-[44px] min-w-[44px] rounded-[12px] px-3 text-sm font-extrabold ${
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
            <div className="hidden w-[184px] shrink-0 lg:block 2xl:w-[200px]">
              <GlobalSearch idPrefix="desktop" />
            </div>

            {/* Tablet / Mobile Adaptive Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={t(uiText.menuButton)}
              className="btn-dark-glass focus-on-dark inline-flex min-h-[44px] w-[44px] shrink-0 items-center justify-center gap-2 rounded-full text-sm font-bold whitespace-nowrap sm:w-auto sm:min-w-[96px] sm:px-3.5 xl:hidden"
            >
              <MenuIcon className="h-5 w-5 shrink-0" />
              <span className="hidden whitespace-nowrap sm:inline">{t(uiText.menuButton)}</span>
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
