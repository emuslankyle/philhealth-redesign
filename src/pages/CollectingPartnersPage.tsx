import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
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
    <div>
      <PageHeroBanner
        title={lang === 'fil' ? 'Mga Collecting Partner (Opisyal na Bangko)' : 'Collecting Partners'}
        subtitle={
          lang === 'fil'
            ? 'Pindutin ang logo ng bangko upang makita ang eksaktong hakbang sa pagbabayad ng kontribusyon.'
            : 'Select any official bank logo below to view step-by-step PhilHealth payment instructions.'
        }
        topAction={
          <Link
            to="/partners"
            className="btn-dark-glass focus-on-dark inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-bold"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>{lang === 'fil' ? 'Bumalik sa Mga Katuwang' : 'Back to Partners'}</span>
          </Link>
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* LOCAL COLLECTIONS */}
        <section aria-labelledby="local-collections-heading" className="space-y-4">
          <div>
            <h2 id="local-collections-heading" className="text-xl font-extrabold text-[var(--color-ink-primary)] sm:text-2xl">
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
                className="card-elevated card-elevated-interactive flex min-h-[200px] flex-col items-center justify-between rounded-[22px] p-6 text-center"
              >
                <div className="flex h-24 w-full items-center justify-center rounded-[14px] bg-white p-2">
                  <img
                    src={bank.logoPath}
                    alt={bank.name}
                    width={bank.logoWidth}
                    height={bank.logoHeight}
                    className="h-20 w-20 object-contain"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <span className="block text-base font-extrabold text-[var(--color-ink-primary)]">
                    {bank.name}
                  </span>
                  <span className="block text-xs font-bold text-[var(--color-brand-primary)]">
                    {t(bank.shortNote)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* OVERSEAS COLLECTIONS */}
        <section aria-labelledby="overseas-collections-heading" className="space-y-4">
          <div>
            <h2 id="overseas-collections-heading" className="text-xl font-extrabold text-[var(--color-ink-primary)] sm:text-2xl">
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
                className="card-elevated card-elevated-interactive flex min-h-[200px] flex-col items-center justify-between rounded-[22px] p-6 text-center"
              >
                <div className="flex h-24 w-full items-center justify-center rounded-[14px] bg-white p-2">
                  <img
                    src={bank.logoPath}
                    alt={bank.name}
                    width={bank.logoWidth}
                    height={bank.logoHeight}
                    className="h-20 w-20 object-contain"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <span className="block text-base font-extrabold text-[var(--color-ink-primary)]">
                    {bank.name}
                  </span>
                  <span className="block text-xs font-bold text-[var(--color-brand-primary)]">
                    {t(bank.shortNote)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
