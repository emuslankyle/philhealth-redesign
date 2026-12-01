import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { uiText } from '../data/i18n';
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
            ? 'Pindutin ang "Tingnan ang Detalye" sa anumang bangko upang makita ang eksaktong hakbang sa pagbabayad ng kontribusyon.'
            : 'Select Quick View on any accredited bank below to view step-by-step PhilHealth payment instructions.'
        }
        topAction={
          <div className="max-w-xs">
            <ActionRowButton to="/partners" tone="on-dark-muted">
              {lang === 'fil' ? 'Bumalik sa Mga Katuwang' : 'Back to Partners'}
            </ActionRowButton>
          </div>
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* LOCAL COLLECTIONS (Square Bank Logo Cards) */}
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
              <article
                key={bank.id}
                className="card-elevated card-elevated-interactive action-card min-h-[248px] rounded-[22px]"
              >
                <div className="action-card__body flex flex-col items-center justify-center p-5 text-center">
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
                    <h3 className="text-base font-extrabold text-[var(--color-ink-primary)]">
                      {bank.name}
                    </h3>
                    <p className="text-xs font-bold text-[var(--color-brand-primary)]">
                      {t(bank.shortNote)}
                    </p>
                  </div>
                </div>
                <ActionRowButton onClick={() => openQuickView(bank.quickView)} tone="primary">
                  {t(uiText.quickView)}
                </ActionRowButton>
              </article>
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
              <article
                key={bank.id}
                className="card-elevated card-elevated-interactive action-card min-h-[248px] rounded-[22px]"
              >
                <div className="action-card__body flex flex-col items-center justify-center p-5 text-center">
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
                    <h3 className="text-base font-extrabold text-[var(--color-ink-primary)]">
                      {bank.name}
                    </h3>
                    <p className="text-xs font-bold text-[var(--color-brand-primary)]">
                      {t(bank.shortNote)}
                    </p>
                  </div>
                </div>
                <ActionRowButton onClick={() => openQuickView(bank.quickView)} tone="primary">
                  {t(uiText.quickView)}
                </ActionRowButton>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
