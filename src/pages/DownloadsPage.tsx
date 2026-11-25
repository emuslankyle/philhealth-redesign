import { useState } from 'react';
import { ChevronRightIcon, ExternalLinkIcon } from '../components/ui/Icons';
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
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[var(--color-ink-primary)] sm:text-3xl">
          {lang === 'fil' ? 'Mga Opisyal na Pormularyo (Downloads)' : 'Official PhilHealth Forms (Downloads)'}
        </h1>
        <p className="max-w-[65ch] text-base text-[var(--color-ink-secondary)]">
          {lang === 'fil'
            ? 'Suriin muna ang gamit at kailangang dokumento ng bawat pormularyo sa pamamagitan ng "Tingnan ang Detalye" bago mag-download ng PDF.'
            : 'Preview what each form is for and check required attachments using Quick View before downloading the official PDF.'}
        </p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter forms by category">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className={`pressable min-h-[44px] rounded-full border px-4 py-2 text-sm font-bold ${
                active
                  ? 'border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-white'
                  : 'border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]'
              }`}
            >
              {t(f.label)}
            </button>
          );
        })}
      </div>

      {/* Forms Grid */}
      <section aria-label="Official Forms" className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleForms.map((form) => (
          <article
            key={form.id}
            className="flex flex-col justify-between rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6"
          >
            <div className="space-y-2.5">
              <span className="inline-block rounded-[6px] bg-[var(--color-brand-surface)] px-2.5 py-1 text-xs font-bold text-[var(--color-brand-primary-hover)]">
                {form.code}
              </span>
              <h2 className="text-lg font-bold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                {t(form.title)}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(form.summary)}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openQuickView(form.quickView)}
                className="pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] bg-[var(--color-brand-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-brand-primary-hover)]"
              >
                <span>{t(uiText.quickView)}</span>
                <ChevronRightIcon className="h-4 w-4" />
              </button>

              <a
                href={form.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[var(--color-border-control)] bg-[var(--color-canvas)] px-4 py-2 text-sm font-bold text-[var(--color-ink-primary)] hover:bg-[var(--color-brand-surface)]"
              >
                <span>{lang === 'fil' ? 'Opisyal na PDF' : 'Official PDF'}</span>
                <ExternalLinkIcon />
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
