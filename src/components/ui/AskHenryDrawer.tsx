import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useSupport } from '../../context/SupportContext';
import { contactDetails } from '../../data/aboutUs';
import {
  generateHenryReply,
  initialBotGreeting,
  starterPrompts,
  type ChatAction,
} from '../../data/chatbotEngine';
import { uiText } from '../../data/i18n';
import type { LocalizedText } from '../../data/types';
import { CloseIcon, PhoneIcon, SendIcon } from './Icons';
import { StatusNotice } from './StatusNotice';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: LocalizedText;
  rawText?: string;
  actions?: ChatAction[];
}

export function AskHenryDrawer() {
  const { lang, t } = useLanguage();
  const { isDrawerOpen, closeDrawer, openQuickView } = useSupport();
  const navigate = useNavigate();

  const titleId = useId();
  const popupRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [activeTab, setActiveTab] = useState<'chat' | 'hotlines'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', sender: 'bot', text: initialBotGreeting },
  ]);
  const [draft, setDraft] = useState('');

  const [copiedNum, setCopiedNum] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Senior Citizen 60+ / OSCA / PBEF');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const el = popupRef.current;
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
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isDrawerOpen, closeDrawer]);

  useEffect(() => {
    if (isDrawerOpen && activeTab === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isDrawerOpen, activeTab]);

  if (!isDrawerOpen) return null;

  function sendUserMessage(textToSend: string) {
    const clean = textToSend.trim();
    if (!clean) return;

    const reply = generateHenryReply(clean);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      rawText: clean,
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      actions: reply.actions,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setDraft('');
    inputRef.current?.focus();
  }

  function handleChatSubmit(e: FormEvent) {
    e.preventDefault();
    sendUserMessage(draft);
  }

  function handleActionClick(action: ChatAction) {
    if (action.route) {
      navigate(action.route);
    }
    if (action.quickView) {
      openQuickView(action.quickView);
    }
    closeDrawer();
  }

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
      ref={popupRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="chatbox-enter fixed inset-x-3 bottom-16 z-50 flex h-[min(520px,74dvh)] flex-col overflow-hidden rounded-[24px] bg-[var(--color-surface)] shadow-[var(--shadow-modal)] sm:inset-x-auto sm:bottom-20 sm:right-5 sm:h-[min(540px,76dvh)] sm:w-[min(400px,calc(100vw-40px))]"
    >
      {/* Header (Borderless Deep Pine rounded-square top bar) */}
      <div className="bg-[var(--color-nav-pine)] px-4 pt-3.5 pb-3 text-white">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="shrink-0 rounded-[10px] bg-white p-1 shadow-xs">
              <img
                src="assets/logos/ask-henry-click-to-call.png"
                alt="Ask Henry PhilHealth Assistant"
                width={1973}
                height={876}
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <h2 id={titleId} className="text-base font-extrabold leading-tight text-white">
                {t(uiText.askHenryDrawerTitle)}
              </h2>
              <p className="text-xs font-medium text-[var(--color-on-pine-muted)]">
                {t(uiText.askHenryDrawerSubtitle)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label={t(uiText.closeModal)}
            className="btn-dark-glass focus-on-dark inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switch Tabs */}
        <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-full bg-black/30 p-1" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'chat'}
            onClick={() => setActiveTab('chat')}
            className={`min-h-[44px] rounded-full text-xs font-extrabold transition-all ${
              activeTab === 'chat'
                ? 'btn-gold focus-on-gold'
                : 'focus-on-dark text-white hover:bg-white/10'
            }`}
          >
            {t(uiText.chatTabLabel)}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hotlines'}
            onClick={() => setActiveTab('hotlines')}
            className={`min-h-[44px] rounded-full text-xs font-extrabold transition-all ${
              activeTab === 'hotlines'
                ? 'btn-gold focus-on-gold'
                : 'focus-on-dark text-white hover:bg-white/10'
            }`}
          >
            {t(uiText.hotlineTabLabel)}
          </button>
        </div>
      </div>

      {/* Tab 1: Interactive Chatbot */}
      {activeTab === 'chat' ? (
        <>
          <div className="scroll-contain flex-1 space-y-3 overflow-y-auto bg-[var(--color-canvas)] p-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-[18px] px-3.5 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? 'rounded-br-[4px] bg-[var(--color-brand-pine)] text-white shadow-[0_4px_12px_rgba(4,68,47,0.18)]'
                        : 'rounded-bl-[4px] bg-white text-[var(--color-ink-primary)] shadow-[var(--shadow-card)]'
                    }`}
                  >
                    <p>{msg.rawText ?? (msg.text ? t(msg.text) : '')}</p>
                    {msg.actions && msg.actions.length > 0 ? (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {msg.actions.map((act, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleActionClick(act)}
                            className="btn-surface inline-flex min-h-[38px] items-center rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--color-brand-primary)]"
                          >
                            {t(act.label)}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}

            {messages.length === 1 ? (
              <div className="pt-1">
                <p className="mb-2 text-xs font-bold text-[var(--color-ink-secondary)]">
                  {lang === 'fil' ? 'Mga mabilisang tanong:' : 'Suggested questions:'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {starterPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendUserMessage(t(prompt))}
                      className="btn-surface inline-flex min-h-[40px] items-center rounded-full px-3.5 py-1.5 text-left text-xs font-semibold"
                    >
                      {t(prompt)}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Composer */}
          <form
            onSubmit={handleChatSubmit}
            className="flex items-center gap-2 bg-white p-3 shadow-[0_-4px_16px_rgba(0,41,28,0.06)]"
          >
            <label htmlFor="ask-henry-input" className="sr-only">
              {t(uiText.chatPlaceholder)}
            </label>
            <input
              ref={inputRef}
              id="ask-henry-input"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t(uiText.chatPlaceholder)}
              enterKeyHint="send"
              className="min-h-[44px] min-w-0 flex-1 rounded-full bg-[var(--color-canvas)] px-4 py-2 text-base text-[var(--color-ink-primary)] shadow-inner placeholder:text-[var(--color-ink-secondary)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={t(uiText.chatSendLabel)}
              className="btn-emerald inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full"
            >
              <SendIcon className="h-5 w-5" />
            </button>
          </form>
        </>
      ) : (
        /* Tab 2: 24/7 Hotlines & Callback Form */
        <div className="scroll-contain flex-1 space-y-4 overflow-y-auto bg-[var(--color-canvas)] p-4">
          <a
            href="tel:+63286622588"
            className="btn-emerald flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold"
          >
            <PhoneIcon className="h-5 w-5" />
            <span className="tabular-nums">{t(uiText.callHotlineNow)}</span>
          </a>

          <section className="card-elevated rounded-[18px] p-4">
            <h3 className="text-sm font-bold text-[var(--color-ink-primary)]">
              {t(uiText.mobileHotlinesTitle)}
            </h3>
            <div className="mt-2.5 space-y-2 text-sm">
              {[
                ...contactDetails.smartNumbers.map((n) => ({ carrier: 'Smart', n })),
                ...contactDetails.globeNumbers.map((n) => ({ carrier: 'Globe', n })),
              ].map(({ carrier, n }) => (
                <div
                  key={n}
                  className="flex items-center justify-between gap-2 rounded-[12px] bg-[var(--color-canvas)] px-3 py-1"
                >
                  <span className="tabular-nums text-xs font-bold text-[var(--color-ink-primary)]">
                    {carrier}: {n}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyNumber(n)}
                    className="btn-surface inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-3 text-xs font-bold text-[var(--color-brand-primary)]"
                  >
                    {copiedNum === n ? t(uiText.copiedNumber) : t(uiText.copyNumber)}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="card-elevated rounded-[18px] p-4">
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

            {errors.name || errors.phone ? (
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
                  className="min-h-[44px] w-full rounded-[12px] bg-[var(--color-canvas)] px-3 py-2 text-base text-[var(--color-ink-primary)] shadow-inner"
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
                  className="min-h-[44px] w-full rounded-[12px] bg-[var(--color-canvas)] px-3 py-2 text-base text-[var(--color-ink-primary)] shadow-inner"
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
                  className="min-h-[44px] w-full rounded-[12px] bg-[var(--color-canvas)] px-3 py-2 text-base text-[var(--color-ink-primary)] shadow-inner"
                >
                  <option value="Senior Citizen 60+ / OSCA / PBEF">Senior Citizen 60+ / OSCA / PBEF</option>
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
                className="btn-gold focus-on-gold min-h-[44px] w-full rounded-full px-4 py-2.5 text-sm font-extrabold"
              >
                {t(uiText.callbackSubmit)}
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
