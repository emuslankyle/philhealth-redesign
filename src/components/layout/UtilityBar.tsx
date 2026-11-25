import { useFontScale } from '../../context/FontScaleContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { uiText } from '../../data/i18n';
import type { FontScale } from '../../data/types';
import { PhoneIcon } from '../ui/Icons';

export function UtilityBar() {
  const { lang, setLang, t } = useLanguage();
  const { scale, setScale } = useFontScale();
  const { openDrawer } = useSupport();

  const fontOptions: Array<{ id: FontScale; label: string; aria: string }> = [
    { id: 'compact', label: 'A-', aria: t(uiText.fontCompactLabel) },
    { id: 'default', label: 'A', aria: t(uiText.fontDefaultLabel) },
    { id: 'large', label: 'A+', aria: t(uiText.fontLargeLabel) },
  ];

  return (
    <div className="bg-[var(--color-brand-primary-hover)] text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <p className="hidden text-xs font-medium tracking-normal text-white/95 lg:block">
          {t(uiText.republicLabel)}
        </p>

        <div className="flex w-full flex-wrap items-center justify-between gap-2 lg:w-auto lg:justify-end lg:gap-4">
          {/* Senior Font-Size Toggle (A- | A | A+) */}
          <div className="flex items-center gap-1.5" role="group" aria-label={t(uiText.fontSizeLabel)}>
            <span className="text-xs font-semibold text-white/95">{t(uiText.fontSizeLabel)}</span>
            <div className="inline-flex items-center rounded-[10px] border border-white/30 bg-[#123B2B] p-0.5">
              {fontOptions.map((opt) => {
                const active = scale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScale(opt.id)}
                    aria-label={opt.aria}
                    aria-pressed={active}
                    className={`focus-on-dark min-h-[44px] min-w-[44px] rounded-[8px] px-2.5 text-sm font-bold ${
                      active
                        ? 'bg-[var(--color-accent-gold)] text-[var(--color-ink-primary)]'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instant ENGLISH | FILIPINO Toggle (Desktop Utility Bar) */}
          <div
            className="hidden items-center rounded-full border border-white/35 bg-[#123B2B] p-0.5 lg:inline-flex"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`focus-on-dark min-h-[44px] rounded-full px-3.5 text-xs font-bold ${
                lang === 'en'
                  ? 'bg-white text-[var(--color-ink-primary)]'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              ENGLISH
            </button>
            <button
              type="button"
              onClick={() => setLang('fil')}
              aria-pressed={lang === 'fil'}
              className={`focus-on-dark min-h-[44px] rounded-full px-3.5 text-xs font-bold ${
                lang === 'fil'
                  ? 'bg-white text-[var(--color-ink-primary)]'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              FILIPINO
            </button>
          </div>

          {/* 24/7 Click to Call/Chat */}
          <button
            type="button"
            onClick={openDrawer}
            className="focus-on-dark pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--color-accent-gold)] px-4 py-1.5 text-xs font-bold text-[var(--color-ink-primary)] hover:bg-[#c58d21]"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>{t(uiText.callChatButton)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
