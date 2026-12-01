import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { uiText } from '../../data/i18n';
import { searchIndex } from '../../data/searchIndex';
import type { SearchEntry } from '../../data/types';
import { CloseIcon, SearchIcon } from './Icons';

export function GlobalSearch({ idPrefix = 'desktop' }: { idPrefix?: string }) {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = `${idPrefix}-global-search`;
  const listboxId = useId();

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return [];
    const tokens = trimmed.split(/\s+/);
    return searchIndex
      .filter((entry) => {
        const haystack = `${entry.title.en} ${entry.title.fil} ${entry.category.en} ${entry.category.fil} ${entry.keywords}`.toLowerCase();
        return tokens.every((tok) => haystack.includes(tok));
      })
      .slice(0, 7);
  }, [trimmed]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function selectEntry(entry: SearchEntry) {
    setIsOpen(false);
    setActiveIdx(-1);
    navigate(entry.route);
    if (entry.quickView) {
      openQuickView(entry.quickView);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIdx(-1);
      return;
    }
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }
    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIdx >= 0 && results[activeIdx]) {
      e.preventDefault();
      selectEntry(results[activeIdx]);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <label htmlFor={inputId} className="sr-only">
        {t(uiText.searchLabel)}
      </label>

      {/* Borderless Emerald Pill Search Housing (Uniform 4px green gap top/bottom/left) */}
      <div className="relative flex h-[44px] items-center rounded-full bg-[#06995E] p-[4px] shadow-[0_4px_14px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.22)]">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          inputMode="search"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIdx(-1);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t(uiText.searchPlaceholder)}
          enterKeyHint="search"
          className={`h-[36px] min-h-0 min-w-0 flex-1 rounded-full bg-white py-0 pl-3.5 text-base font-semibold text-[var(--color-ink-primary)] placeholder:text-[var(--color-ink-primary)]/75 focus:outline-none ${
            query.length > 0 ? 'pr-9' : 'pr-3'
          }`}
        />

        {query.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIdx(-1);
              inputRef.current?.focus();
            }}
            aria-label={t(uiText.searchClear)}
            className="absolute right-10 inline-flex h-[36px] w-[36px] items-center justify-center rounded-full text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            inputRef.current?.focus();
          }}
          aria-label={t(uiText.searchLabel)}
          className="focus-on-dark -my-[4px] -mr-[4px] inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-white hover:bg-white/15"
        >
          <SearchIcon className="h-5 w-5" />
        </button>
      </div>

      {isOpen ? (
        <div
          id={listboxId}
          role="listbox"
          className="scroll-contain absolute left-0 right-0 z-40 mt-2 max-h-80 overflow-y-auto rounded-[18px] bg-[var(--color-surface)] p-2 text-[var(--color-ink-primary)] shadow-[var(--shadow-dropdown)]"
        >
          {!trimmed ? (
            <p className="px-3 py-2.5 text-sm text-[var(--color-ink-secondary)]">
              {t(uiText.searchEmptyPrompt)}
            </p>
          ) : results.length === 0 ? (
            <p className="px-3 py-2.5 text-sm text-[var(--color-ink-secondary)]">
              {t(uiText.searchNoResults)}
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((entry, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => selectEntry(entry)}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[12px] px-3 py-2 text-left text-sm ${
                        isSelected
                          ? 'bg-[var(--color-brand-surface)] text-[var(--color-ink-primary)]'
                          : 'text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]'
                      }`}
                    >
                      <span className="font-semibold">{entry.title[lang]}</span>
                      <span className="shrink-0 rounded-full bg-[var(--color-brand-surface)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-brand-pine)]">
                        {entry.category[lang]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
