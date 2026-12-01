import { useState } from 'react';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton, ActionRowGroup } from '../components/ui/ActionRowButton';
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

  const filters: Array<{ id: FilterCategory; label: { en: string; fil: string } }> = [
    { id: 'all', label: { en: 'All Forms (6)', fil: 'Lahat ng Form (6)' } },
    { id: 'member', label: { en: 'Member & YAKAP', fil: 'Miyembro at YAKAP' } },
    { id: 'claim', label: { en: 'Hospital Claims', fil: 'Hospital Claims' } },
    { id: 'employer', label: { en: 'Employers', fil: 'Mga Employer' } },
  ];

  const visibleForms = filter === 'all' ? downloadForms : downloadForms.filter((f) => f.category === filter);

  return (
    <div>
      <PageHeroBanner
        title={lang === 'fil' ? 'Mga Opisyal na Pormularyo (Downloads)' : 'Official PhilHealth Forms (Downloads)'}
        subtitle={
          lang === 'fil'
            ? 'Suriin muna ang gamit at kailangang dokumento ng bawat pormularyo sa pamamagitan ng "Tingnan ang Detalye" bago mag-download ng PDF.'
            : 'Preview what each form is for and check required attachments using Quick View before downloading the official PDF.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* Clean Underline Tab Headers (Tab headers keep their distinct design) */}
        <div
          className="flex flex-wrap gap-1 border-b border-[var(--color-border-subtle)]"
          role="tablist"
          aria-label="Filter forms by category"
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
                className={`relative min-h-[48px] px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-colors ${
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

        {/* Tab Panel Forms Grid (2-half split action row at bottom of each card) */}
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
                <span className="inline-block rounded-[8px] bg-[var(--color-brand-surface)] px-3 py-1 text-xs font-extrabold text-[var(--color-brand-pine)]">
                  {form.code}
                </span>
                <h2 className="text-lg font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                  {t(form.title)}
                </h2>
                <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(form.summary)}
                </p>
              </div>

              <ActionRowGroup>
                <ActionRowButton onClick={() => openQuickView(form.quickView)} tone="primary">
                  {t(uiText.quickView)}
                </ActionRowButton>
                <ActionRowButton href={form.pdfUrl} external tone="secondary">
                  {lang === 'fil' ? 'Opisyal na PDF' : 'Official PDF'}
                </ActionRowButton>
              </ActionRowGroup>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
