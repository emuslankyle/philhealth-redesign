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
import { ActionRowButton, ActionRowStack } from './ActionRowButton';
import { CloseIcon, PhoneIcon } from './Icons';
import { StatusNotice } from './StatusNotice';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: LocalizedText;
  rawText?: string;
  actions?: ChatAction[];
}

function toTelHref(localNumber: string): string {
  const digits = localNumber.replace(/\D/g, '');
  return digits.startsWith('0') ? `tel:+63${digits.slice(1)}` : `tel:+63${digits}`;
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
      id="ask-henry-dialog"
      ref={popupRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="chatbox-enter fixed inset-x-3 bottom-20 z-50 flex h-[min(560px,78dvh)] flex-col overflow-hidden rounded-[24px] bg-[var(--color-surface)] shadow-[var(--shadow-modal)] sm:inset-x-auto sm:bottom-24 sm:right-5 sm:h-[min(580px,78dvh)] sm:w-[min(400px,calc(100vw-40px))]"
    >
      {/* Header (Deep Pine rounded-square top bar with cropped mascot emblem) */}
      <div className="bg-[var(--color-nav-pine)] px-4 pt-3.5 text-white">
        <div className="flex items-center justify-between gap-3 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-xs">
              <span className="block h-[38px] w-[32px] overflow-hidden" aria-hidden="true">
                <img
                  src="assets/logos/ask-henry-click-to-call.png"
                  alt=""
                  width={1973}
                  height={876}
                  className="block h-[38px] w-auto max-w-none -translate-x-[1px]"
                />
              </span>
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
            className="btn-dark-glass focus-on-dark inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Clean Underline Tab Headers (Tab headers keep their distinct tab design) */}
        <div className="grid grid-cols-2 border-t border-white/15" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'chat'}
            onClick={() => setActiveTab('chat')}
            className={`focus-on-dark relative flex h-[46px] items-center justify-center text-xs font-extrabold transition-colors ${
              activeTab === 'chat' ? 'text-[var(--color-accent-gold)]' : 'text-white/80 hover:text-white'
            }`}
          >
            <span>{t(uiText.chatTabLabel)}</span>
            {activeTab === 'chat' ? (
              <span aria-hidden="true" className="absolute inset-x-4 bottom-0 h-[3px] bg-[var(--color-accent-gold)]" />
            ) : null}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hotlines'}
            onClick={() => setActiveTab('hotlines')}
            className={`focus-on-dark relative flex h-[46px] items-center justify-center text-xs font-extrabold transition-colors ${
              activeTab === 'hotlines' ? 'text-[var(--color-accent-gold)]' : 'text-white/80 hover:text-white'
            }`}
          >
            <span>{t(uiText.hotlineTabLabel)}</span>
            {activeTab === 'hotlines' ? (
              <span aria-hidden="true" className="absolute inset-x-4 bottom-0 h-[3px] bg-[var(--color-accent-gold)]" />
            ) : null}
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
                    className={`w-full max-w-[92%] overflow-hidden rounded-[18px] text-sm leading-relaxed ${
                      isUser
                        ? 'rounded-br-[4px] bg-[var(--color-brand-pine)] px-3.5 py-2.5 text-white shadow-[0_4px_12px_rgba(4,68,47,0.18)]'
                        : 'rounded-bl-[4px] bg-white text-[var(--color-ink-primary)] shadow-[var(--shadow-card)]'
                    }`}
                  >
                    <p className={isUser ? '' : 'px-3.5 py-2.5'}>{msg.rawText ?? (msg.text ? t(msg.text) : '')}</p>
                    {!isUser && msg.actions && msg.actions.length > 0 ? (
                      <ActionRowStack>
                        {msg.actions.map((act, i) => (
                          <ActionRowButton key={i} onClick={() => handleActionClick(act)} tone="primary">
                            {t(act.label)}
                          </ActionRowButton>
                        ))}
                      </ActionRowStack>
                    ) : null}
                  </div>
                </div>
              );
            })}

            {messages.length === 1 ? (
              <div className="overflow-hidden rounded-[18px] bg-white shadow-[var(--shadow-card)]">
                <p className="px-4 py-2.5 text-xs font-extrabold text-[var(--color-ink-secondary)]">
                  {lang === 'fil' ? 'Mga mabilisang tanong:' : 'Suggested questions:'}
                </p>
                <ActionRowStack>
                  {starterPrompts.map((prompt, idx) => (
                    <ActionRowButton
                      key={idx}
                      onClick={() => sendUserMessage(t(prompt))}
                      tone="secondary"
                    >
                      {t(prompt)}
                    </ActionRowButton>
                  ))}
                </ActionRowStack>
              </div>
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Composer + Flush Flat Submit Action Row */}
          <form
            onSubmit={handleChatSubmit}
            className="bg-white shadow-[0_-4px_16px_rgba(0,41,28,0.06)]"
          >
            <div className="p-3">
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
                className="min-h-[44px] w-full rounded-[12px] bg-[var(--color-canvas)] px-3.5 py-2 text-base text-[var(--color-ink-primary)] shadow-inner placeholder:text-[var(--color-ink-secondary)] focus:outline-none"
              />
            </div>
            <ActionRowButton type="submit" disabled={!draft.trim()} tone="primary">
              {t(uiText.chatSendLabel)}
            </ActionRowButton>
          </form>
        </>
      ) : (
        /* Tab 2: 24/7 Hotlines & Callback Form */
        <div className="scroll-contain flex-1 space-y-4 overflow-y-auto bg-[var(--color-canvas)] p-4">
          <section className="card-elevated action-card rounded-[18px]">
            <div className="action-card__body flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-brand-surface)] text-[var(--color-brand-primary)]">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[var(--color-ink-primary)]">
                  PhilHealth 24/7 Action Center
                </h3>
                <p className="tabular-nums text-xs font-semibold text-[var(--color-ink-secondary)]">
                  {contactDetails.newHotline}
                </p>
              </div>
            </div>
            <ActionRowButton href="tel:+63286622588" external={false} tone="primary">
              {t(uiText.callHotlineNow)}
            </ActionRowButton>
          </section>

          <section className="card-elevated overflow-hidden rounded-[18px]">
            <div className="p-4 pb-3">
              <h3 className="text-sm font-bold text-[var(--color-ink-primary)]">
                {t(uiText.mobileHotlinesTitle)}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--color-ink-secondary)]">
                {lang === 'fil' ? 'Pindutin upang kopyahin o tumawag.' : 'Tap a hotline to copy or call.'}
              </p>
            </div>
            <div className="divide-y divide-[var(--color-border-subtle)] border-t border-[var(--color-border-subtle)]">
              {[
                ...contactDetails.smartNumbers.map((n) => ({ carrier: 'Smart', n })),
                ...contactDetails.globeNumbers.map((n) => ({ carrier: 'Globe', n })),
              ].map(({ carrier, n }) => (
                <div key={n} className="overflow-hidden bg-white">
                  <div className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm">
                    <span className="text-xs font-bold text-[var(--color-ink-secondary)]">{carrier}</span>
                    <a
                      href={toTelHref(n)}
                      className="tabular-nums text-sm font-extrabold text-[var(--color-brand-primary)] underline"
                    >
                      {n}
                    </a>
                  </div>
                  <ActionRowButton onClick={() => copyNumber(n)} tone="secondary">
                    {copiedNum === n ? t(uiText.copiedNumber) : t(uiText.copyNumber)}
                  </ActionRowButton>
                </div>
              ))}
            </div>
          </section>

          <section className="card-elevated action-card rounded-[18px]">
            <form onSubmit={handleCallbackSubmit} noValidate className="flex flex-1 flex-col">
              <div className="action-card__body space-y-3 p-4">
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-ink-primary)]">
                    {t(uiText.callbackTitle)}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--color-ink-secondary)]">
                    {t(uiText.callbackNote)}
                  </p>
                </div>

                {submitted ? (
                  <StatusNotice
                    variant="success"
                    title={t(uiText.callbackSubmit)}
                    message={t(uiText.callbackSuccess)}
                  />
                ) : null}

                {errors.name || errors.phone ? (
                  <StatusNotice
                    variant="error"
                    title={t(uiText.callbackErrorSummary)}
                    message={`${errors.name ?? ''} ${errors.phone ?? ''}`.trim()}
                  />
                ) : null}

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
              </div>

              <ActionRowButton type="submit" tone="accent">
                {t(uiText.callbackSubmit)}
              </ActionRowButton>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
