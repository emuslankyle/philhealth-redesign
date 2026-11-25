import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { contactDetails } from '../../data/aboutUs';
import { uiText } from '../../data/i18n';
import { CloseIcon, PhoneIcon } from './Icons';
import { StatusNotice } from './StatusNotice';

const quickTopics = [
  {
    id: 'qa-senior',
    q: {
      en: 'How do Senior Citizens 60+ avail of PhilHealth benefits?',
      fil: 'Paano magagamit ng Senior Citizen 60+ ang PhilHealth?',
    },
    a: {
      en: 'Under R.A. 10645, Filipino citizens aged 60+ are automatically covered. Present your OSCA ID at the hospital PhilHealth desk to get your PBEF.',
      fil: 'Sa ilalim ng R.A. 10645, awtomatikong sakop ang 60+ pataas. Ipakita ang OSCA ID sa PhilHealth desk ng ospital para makuha ang PBEF.',
    },
  },
  {
    id: 'qa-yakap',
    q: {
      en: 'What is included in PhilHealth YAKAP?',
      fil: 'Ano ang kasama sa PhilHealth YAKAP?',
    },
    a: {
      en: 'YAKAP covers free primary care consultations, preventive health screenings, essential lab tests, and covered outpatient medicines at accredited clinics.',
      fil: 'Sakop ng YAKAP ang libreng konsultasyon, health screening, mahahalagang lab test, at mga pangunahing gamot sa akreditadong klinika.',
    },
  },
  {
    id: 'qa-banks',
    q: {
      en: 'Which banks accept PhilHealth contributions?',
      fil: 'Saang bangko puwedeng magbayad ng hulog sa PhilHealth?',
    },
    a: {
      en: 'Local partners: LandBank, Bank One Savings, Camalig Bank, and UnionBank. Overseas partners: Bank of Commerce, DBP, and Ventaja.',
      fil: 'Lokal: LandBank, Bank One Savings, Camalig Bank, at UnionBank. Overseas: Bank of Commerce, DBP, at Ventaja.',
    },
  },
];

export function AskHenryDrawer() {
  const { lang, t } = useLanguage();
  const { isDrawerOpen, closeDrawer } = useSupport();

  const titleId = useId();
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [copiedNum, setCopiedNum] = useState<string | null>(null);
  const [openTopicId, setOpenTopicId] = useState<string | null>('qa-senior');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Senior Citizen 60+ / OSCA / PBEF');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const el = drawerRef.current;
    if (!el) return;

    const focusableSelector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = Array.from(el.querySelectorAll<HTMLElement>(focusableSelector));
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }
      if (e.key !== 'Tab' || !el) return;
      const current = Array.from(el.querySelectorAll<HTMLElement>(focusableSelector));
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
      previousFocusRef.current?.focus();
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  async function copyNumber(num: string) {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedNum(num);
      setTimeout(() => setCopiedNum(null), 2000);
    } catch {
      setCopiedNum(num);
    }
  }

  function handleCallbackSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (!name.trim()) {
      nextErrors.name = t(uiText.callbackNameError);
    }
    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^09\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = t(uiText.callbackPhoneError);
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setName('');
    setPhone('');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-[#15241D]/55 sm:items-stretch"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="drawer-enter-right scroll-contain flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] shadow-[var(--shadow-modal)] sm:h-full sm:max-h-none sm:max-w-md sm:rounded-none sm:border-l"
      >
        {/* Header with untouched Ask Henry banner */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-brand-surface)] px-5 py-4">
          <div className="flex items-center gap-3">
            <img
              src="assets/logos/ask-henry-click-to-call.png"
              alt="Ask Henry 24/7 Action Center"
              width={1973}
              height={876}
              className="h-11 w-auto shrink-0 rounded-[8px] bg-white p-1 object-contain"
            />
            <h2 id={titleId} className="text-lg font-bold text-[var(--color-ink-primary)]">
              {t(uiText.askHenryDrawerTitle)}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label={t(uiText.closeModal)}
            className="pressable inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-ink-primary)]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="scroll-contain flex-1 space-y-5 overflow-y-auto p-5">
          <p className="text-sm leading-relaxed text-[var(--color-ink-primary)]">
            {t(uiText.askHenryDrawerIntro)}
          </p>

          {/* Direct 24/7 Hotline Call CTA */}
          <a
            href="tel:+63286622588"
            className="pressable flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-3 text-base font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
          >
            <PhoneIcon className="h-5 w-5" />
            <span className="tabular-nums">{t(uiText.callHotlineNow)}</span>
          </a>

          {/* Copyable Mobile Hotlines */}
          <section className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-4">
            <h3 className="text-sm font-bold text-[var(--color-ink-primary)]">
              {t(uiText.mobileHotlinesTitle)}
            </h3>
            <div className="mt-2.5 space-y-2 text-sm">
              {[...contactDetails.smartNumbers.map((n) => ({ carrier: 'Smart', n })), ...contactDetails.globeNumbers.map((n) => ({ carrier: 'Globe', n }))].map(
                ({ carrier, n }) => (
                  <div key={n} className="flex items-center justify-between gap-2 rounded-[8px] bg-white px-3 py-1.5 border border-[var(--color-border-subtle)]">
                    <span className="tabular-nums font-semibold text-[var(--color-ink-primary)]">
                      {carrier}: {n}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyNumber(n)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-[6px] border border-[var(--color-border-control)] px-3 text-xs font-bold text-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
                    >
                      {copiedNum === n ? t(uiText.copiedNumber) : t(uiText.copyNumber)}
                    </button>
                  </div>
                ),
              )}
            </div>
          </section>

          {/* Common Questions */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-[var(--color-ink-primary)]">
              {t(uiText.quickAnswersTitle)}
            </h3>
            {quickTopics.map((item) => {
              const expanded = openTopicId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenTopicId(expanded ? null : item.id)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-canvas)]"
                  >
                    <span>{t(item.q)}</span>
                    <span aria-hidden="true" className="text-lg font-bold text-[var(--color-brand-primary)]">
                      {expanded ? '-' : '+'}
                    </span>
                  </button>
                  {expanded ? (
                    <p className="border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas)] px-3.5 py-3 text-sm leading-relaxed text-[var(--color-ink-primary)]">
                      {t(item.a)}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </section>

          {/* Callback Request Form */}
          <section className="rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-4">
            <h3 className="text-sm font-bold text-[var(--color-ink-primary)]">
              {t(uiText.callbackTitle)}
            </h3>
            <p className="mt-1 text-xs text-[var(--color-ink-secondary)]">
              {t(uiText.callbackNote)}
            </p>

            {submitted ? (
              <div className="mt-3">
                <StatusNotice
                  variant="success"
                  title={t(uiText.callbackSubmit)}
                  message={t(uiText.callbackSuccess)}
                />
              </div>
            ) : null}

            {(errors.name || errors.phone) ? (
              <div className="mt-3">
                <StatusNotice
                  variant="error"
                  title={t(uiText.callbackErrorSummary)}
                  message={`${errors.name ?? ''} ${errors.phone ?? ''}`.trim()}
                />
              </div>
            ) : null}

            <form onSubmit={handleCallbackSubmit} noValidate className="mt-3 space-y-3">
              <div>
                <label htmlFor="cb-name" className="mb-1 block text-xs font-bold text-[var(--color-ink-primary)]">
                  {t(uiText.callbackNameLabel)}
                </label>
                <input
                  id="cb-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  className="min-h-[44px] w-full rounded-[8px] border border-[var(--color-border-input)] bg-white px-3 py-2 text-base text-[var(--color-ink-primary)]"
                />
              </div>

              <div>
                <label htmlFor="cb-phone" className="mb-1 block text-xs font-bold text-[var(--color-ink-primary)]">
                  {t(uiText.callbackPhoneLabel)}
                </label>
                <input
                  id="cb-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  className="min-h-[44px] w-full rounded-[8px] border border-[var(--color-border-input)] bg-white px-3 py-2 text-base text-[var(--color-ink-primary)]"
                />
              </div>

              <div>
                <label htmlFor="cb-topic" className="mb-1 block text-xs font-bold text-[var(--color-ink-primary)]">
                  {t(uiText.callbackTopicLabel)}
                </label>
                <select
                  id="cb-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-[44px] w-full rounded-[8px] border border-[var(--color-border-input)] bg-white px-3 py-2 text-base text-[var(--color-ink-primary)]"
                >
                  <option value="Senior Citizen 60+ / OSCA / PBEF">
                    {lang === 'fil' ? 'Senior Citizen 60+ / OSCA / PBEF' : 'Senior Citizen 60+ / OSCA / PBEF'}
                  </option>
                  <option value="YAKAP Primary Care Clinic">
                    {lang === 'fil' ? 'Klinika ng YAKAP Primary Care' : 'YAKAP Primary Care Clinic'}
                  </option>
                  <option value="Hospital / Z-Benefits Inquiry">
                    {lang === 'fil' ? 'Tanong sa Ospital / Z-Benefits' : 'Hospital / Z-Benefits Inquiry'}
                  </option>
                  <option value="Contributions & Bank Payments">
                    {lang === 'fil' ? 'Hulog at Pagbabayad sa Bangko' : 'Contributions & Bank Payments'}
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="pressable min-h-[44px] w-full rounded-[10px] bg-[var(--color-accent-gold)] px-4 py-2.5 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[#c58d21]"
              >
                {t(uiText.callbackSubmit)}
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
