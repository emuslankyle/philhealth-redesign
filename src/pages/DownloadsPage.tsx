import { useMemo, useState } from 'react';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
import { CloseIcon } from '../components/ui/Icons';
import { StatusNotice } from '../components/ui/StatusNotice';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { downloadForms } from '../data/downloads';
import { uiText } from '../data/i18n';
import type { DownloadFormItem } from '../data/types';

type FilterCategory = 'all' | DownloadFormItem['category'];

export function DownloadsPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [query, setQuery] = useState('');

  const filters: Array<{ id: FilterCategory; label: { en: string; fil: string } }> = [
    { id: 'all', label: { en: `All (${downloadForms.length})`, fil: `Lahat (${downloadForms.length})` } },
    { id: 'member', label: { en: 'Membership', fil: 'Miyembro' } },
    { id: 'claim', label: { en: 'Claims', fil: 'Claims' } },
    { id: 'employer', label: { en: 'Employers', fil: 'Employers' } },
    { id: 'payment', label: { en: 'Payment & ACAs', fil: 'Pagbabayad' } },
    { id: 'accreditation', label: { en: 'Accreditation & E-Claims', fil: 'Akreditasyon' } },
    { id: 'special', label: { en: 'YAKAP & Special', fil: 'YAKAP at Espesyal' } },
  ];

  const visibleForms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return downloadForms.filter((f) => {
      if (filter !== 'all' && f.category !== filter) return false;
      if (!q) return true;
      return `${f.code} ${f.title.en} ${f.title.fil} ${f.summary.en} ${f.summary.fil}`.toLowerCase().includes(q);
    });
  }, [filter, query]);

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Downloads', fil: 'Mga Form' } },
        ]}
        title={lang === 'fil' ? 'Mga Opisyal na Pormularyo (Downloads)' : 'Official PhilHealth Forms (Downloads)'}
        subtitle={
          lang === 'fil'
            ? 'Suriin muna ang gamit at kailangang dokumento ng bawat pormularyo sa pamamagitan ng "Tingnan ang detalye" bago mag-download ng opisyal na PDF.'
            : 'Preview what each official form is for and check required attachments using See details before downloading the official PDF from philhealth.gov.ph.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* Search & Clean Underline Tab Headers Card (94875c2 style) */}
        <section className="card-elevated space-y-4 rounded-[24px] p-5 sm:p-6">
          <div className="space-y-1.5">
            <label
              htmlFor="downloads-search"
              className="block text-sm font-extrabold text-[var(--color-ink-primary)]"
            >
              {lang === 'fil' ? 'Maghanap ng opisyal na pormularyo' : 'Search official forms and guides'}
            </label>
            <div className="relative flex items-center">
              <input
                id="downloads-search"
                type="text"
                inputMode="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'fil' ? 'Hal. PMRF, CF-1, ER1, YAKAP...' : 'e.g. PMRF, CF-1, ER1, YAKAP...'}
                className="min-h-[44px] w-full rounded-[12px] border border-[var(--color-border-input)] bg-white py-2 pl-4 pr-12 text-base text-[var(--color-ink-primary)]"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={lang === 'fil' ? 'Burahin ang paghahanap' : 'Clear search'}
                  className="absolute right-1 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas)] hover:text-[var(--color-ink-primary)]"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>

          <div
            className="flex flex-wrap gap-1 border-b border-[var(--color-border-subtle)]"
            role="tablist"
            aria-label={lang === 'fil' ? 'Mga Kategorya ng Dokumento' : 'Filter forms by category'}
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  id={`tab-${f.id}`}
                  aria-selected={active}
                  aria-controls="downloads-tabpanel"
                  onClick={() => setFilter(f.id)}
                  className={`relative min-h-[48px] px-4 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[var(--color-brand-primary)]'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]'
                  }`}
                >
                  <span>{t(f.label)}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--color-brand-primary)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <p className="tabular-nums text-sm font-semibold text-[var(--color-ink-secondary)]" aria-live="polite">
            {lang === 'fil'
              ? `Ipinapakita ang ${visibleForms.length} sa ${downloadForms.length} na dokumento.`
              : `Showing ${visibleForms.length} of ${downloadForms.length} official documents.`}
          </p>
        </section>

        {/* Forms Grid or Empty State */}
        {visibleForms.length === 0 ? (
          <div className="space-y-4">
            <StatusNotice
              variant="warning"
              title={lang === 'fil' ? 'Walang nahanap na pormularyo' : 'No matching forms'}
              message={
                lang === 'fil'
                  ? `Walang dokumentong tumugma sa "${query}".`
                  : `No forms or guides matched "${query}".`
              }
            />
            <div className="card-elevated max-w-xs overflow-hidden rounded-[16px]">
              <ActionRowButton
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                tone="primary"
                className="border-t-0"
              >
                {lang === 'fil' ? 'Ipakita lahat ng pormularyo' : 'Clear filters'}
              </ActionRowButton>
            </div>
          </div>
        ) : (
          <section
            id="downloads-tabpanel"
            role="tabpanel"
            aria-labelledby={`tab-${filter}`}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {visibleForms.map((form) => (
              <article
                key={form.id}
                className="card-elevated card-elevated-interactive action-card rounded-[24px]"
              >
                <div className="action-card__body space-y-2.5 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-block rounded-[8px] bg-[var(--color-brand-surface)] px-3 py-1 text-xs font-extrabold text-[var(--color-brand-pine)]">
                      {form.code}
                    </span>
                    <span className="tabular-nums rounded-[8px] bg-[var(--color-canvas)] px-2.5 py-1 text-xs font-bold text-[var(--color-ink-secondary)]">
                      {`${form.fileType} • ${form.fileSize}`}
                    </span>
                  </div>

                  <h2 className="text-lg font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                    {t(form.title)}
                  </h2>

                  <p className="max-w-[65ch] text-base leading-relaxed text-[var(--color-ink-secondary)]">
                    {t(form.summary)}
                  </p>
                </div>

                <ActionRowGroup>
                  <ActionRowButton onClick={() => openQuickView(form.quickView)} tone="primary">
                    {t(uiText.quickView)}
                  </ActionRowButton>
                  <ActionRowButton href={form.pdfUrl} external tone="secondary">
                    {lang === 'fil'
                      ? `Opisyal na ${form.fileType}`
                      : `Official ${form.fileType}`}
                  </ActionRowButton>
                </ActionRowGroup>
              </article>
            ))}
          </section>
        )}

        <div className="card-elevated overflow-hidden rounded-[20px]">
          <ActionRowButton
            href="https://www.philhealth.gov.ph/downloads/"
            external
            tone="secondary"
            className="border-t-0"
          >
            {lang === 'fil' ? 'Lahat ng Downloads sa philhealth.gov.ph' : 'View Full Archive on philhealth.gov.ph'}
          </ActionRowButton>
        </div>
      </div>
    </div>
  );
}
