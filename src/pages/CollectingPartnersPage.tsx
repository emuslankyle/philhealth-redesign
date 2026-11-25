import { Link } from 'react-router-dom';
import { ChevronLeftIcon } from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { collectingBanks } from '../data/partners';

export function CollectingPartnersPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const localBanks = collectingBanks.filter((b) => b.channel === 'local');
  const overseasBanks = collectingBanks.filter((b) => b.channel === 'overseas');

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <Link
          to="/partners"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-[var(--color-border-control)] bg-[var(--color-surface)] px-3.5 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          <span>{lang === 'fil' ? 'Bumalik sa Mga Katuwang' : 'Back to Partners'}</span>
        </Link>

        <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
          {lang === 'fil' ? 'Mga Collecting Partner (Opisyal na Bangko)' : 'Collecting Partners'}
        </h1>
        <p className="max-w-[65ch] text-base text-[var(--color-ink-secondary)]">
          {lang === 'fil'
            ? 'Pindutin ang logo ng bangko upang makita ang eksaktong hakbang sa pagbabayad ng kontribusyon.'
            : 'Select any official bank logo below to view step-by-step PhilHealth payment instructions.'}
        </p>
      </div>

      {/* LOCAL COLLECTIONS (4 bank logo cards matching Collecting Partners.png) */}
      <section aria-labelledby="local-collections-heading" className="space-y-4">
        <div>
          <h2 id="local-collections-heading" className="text-xl font-bold text-[var(--color-ink-primary)] sm:text-2xl">
            {lang === 'fil' ? 'LOKAL NA KOLEKSYON (LOCAL COLLECTIONS)' : 'LOCAL COLLECTIONS'}
          </h2>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            {lang === 'fil' ? 'Sistema ng pagbabayad over-the-counter sa Pilipinas' : 'Over-the-counter collection system'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {localBanks.map((bank) => (
            <button
              key={bank.id}
              type="button"
              onClick={() => openQuickView(bank.quickView)}
              className="pressable flex min-h-[190px] flex-col items-center justify-between rounded-[14px] border border-[var(--color-border-control)] bg-white p-5 text-center hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
            >
              <div className="flex h-24 w-full items-center justify-center rounded-[10px] bg-white p-2">
                <img
                  src={bank.logoPath}
                  alt={bank.name}
                  width={bank.logoWidth}
                  height={bank.logoHeight}
                  className="h-20 w-20 object-contain"
                />
              </div>
              <div className="mt-3 space-y-1">
                <span className="block text-base font-bold text-[var(--color-ink-primary)]">
                  {bank.name}
                </span>
                <span className="block text-xs font-semibold text-[var(--color-brand-primary)]">
                  {t(bank.shortNote)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* OVERSEAS COLLECTIONS (3 bank logo cards matching Collecting Partners.png) */}
      <section aria-labelledby="overseas-collections-heading" className="space-y-4">
        <div>
          <h2 id="overseas-collections-heading" className="text-xl font-bold text-[var(--color-ink-primary)] sm:text-2xl">
            {lang === 'fil' ? 'KOLEKSYON SA ABROAD (OVERSEAS COLLECTIONS)' : 'OVERSEAS COLLECTIONS'}
          </h2>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            {lang === 'fil'
              ? 'Mga katuwang na bangko para sa Overseas Filipino Workers (OFWs)'
              : 'Accredited remittance and payment channels for Overseas Filipino Workers (OFWs)'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {overseasBanks.map((bank) => (
            <button
              key={bank.id}
              type="button"
              onClick={() => openQuickView(bank.quickView)}
              className="pressable flex min-h-[190px] flex-col items-center justify-between rounded-[14px] border border-[var(--color-border-control)] bg-white p-5 text-center hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-surface)]"
            >
              <div className="flex h-24 w-full items-center justify-center rounded-[10px] bg-white p-2">
                <img
                  src={bank.logoPath}
                  alt={bank.name}
                  width={bank.logoWidth}
                  height={bank.logoHeight}
                  className="h-20 w-20 object-contain"
                />
              </div>
              <div className="mt-3 space-y-1">
                <span className="block text-base font-bold text-[var(--color-ink-primary)]">
                  {bank.name}
                </span>
                <span className="block text-xs font-semibold text-[var(--color-brand-primary)]">
                  {t(bank.shortNote)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
