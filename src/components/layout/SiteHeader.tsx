import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { navTabs, uiText } from '../../data/i18n';
import { GlobalSearch } from '../ui/GlobalSearch';
import { MenuIcon } from '../ui/Icons';
import { MobileMenuDrawer } from './MobileMenuDrawer';

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-[1200px] px-4 py-3 sm:px-6 lg:px-8">
        {/* Top Row: Untouched Official Logos + Mobile Language Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <Link
            to="/"
            aria-label={t(uiText.homeLogoAria)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[8px] bg-white py-1 pr-1"
          >
            <img
              src="assets/logos/philhealth-official-logo.png"
              alt="PhilHealth Your Partner in Health"
              width={4000}
              height={1464}
              className="h-8 w-auto object-contain sm:h-12"
            />
            <img
              src="assets/logos/bagong-pilipinas-logo.png"
              alt="Bagong Pilipinas"
              width={90}
              height={86}
              className="h-8 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* Mobile Language Toggle (Matches iPhone 18 Pro Max wireframe) */}
          <div
            className="inline-flex items-center rounded-full border border-[var(--color-border-control)] bg-[var(--color-canvas)] p-0.5 lg:hidden"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[44px] rounded-full px-2.5 text-xs font-bold ${
                lang === 'en'
                  ? 'bg-[var(--color-brand-primary)] text-white'
                  : 'text-[var(--color-ink-primary)]'
              }`}
            >
              ENGLISH
            </button>
            <button
              type="button"
              onClick={() => setLang('fil')}
              aria-pressed={lang === 'fil'}
              className={`min-h-[44px] rounded-full px-2.5 text-xs font-bold ${
                lang === 'fil'
                  ? 'bg-[var(--color-brand-primary)] text-white'
                  : 'text-[var(--color-ink-primary)]'
              }`}
            >
              FILIPINO
            </button>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden w-72 shrink-0 lg:block xl:w-80">
            <GlobalSearch idPrefix="desktop" />
          </div>
        </div>

        {/* Desktop Navigation (All 7 Wireframe Tabs) */}
        <nav aria-label="Primary Navigation" className="mt-2 hidden lg:block">
          <ul className="flex flex-wrap items-center gap-1 border-t border-[var(--color-border-subtle)] pt-2">
            {navTabs.map((tab) => (
              <li key={tab.id}>
                <NavLink
                  to={tab.path}
                  className={({ isActive }) =>
                    `inline-flex min-h-[44px] items-center rounded-[8px] border-b-[3px] px-3 py-2 text-sm font-bold whitespace-nowrap ${
                      isActive
                        ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-surface)] text-[var(--color-brand-primary-hover)]'
                        : 'border-transparent text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)] hover:text-[var(--color-brand-primary)]'
                    }`
                  }
                >
                  {t(tab.label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile / Tablet Row 2: Search Bar + Labeled Menu Button */}
        <div className="mt-3 flex items-center gap-2.5 lg:hidden">
          <div className="min-w-0 flex-1">
            <GlobalSearch idPrefix="mobile" />
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="pressable inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 py-2 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]"
          >
            <MenuIcon className="h-5 w-5" />
            <span>{t(uiText.menuButton)}</span>
          </button>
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
