import { useState } from 'react';
import { PageHeroBanner } from '../components/layout/PageHeroBanner';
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
        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter forms by category">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-full px-5 py-2 text-sm font-bold ${
                  active ? 'btn-gold focus-on-gold' : 'btn-surface'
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
              className="card-elevated card-elevated-interactive flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
            >
              <div className="space-y-2.5">
                <span className="inline-block rounded-full bg-[var(--color-brand-surface)] px-3 py-1 text-xs font-extrabold text-[var(--color-brand-pine)]">
                  {form.code}
                </span>
                <h2 className="text-lg font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-xl">
                  {t(form.title)}
                </h2>
                <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(form.summary)}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openQuickView(form.quickView)}
                  className="btn-emerald inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold"
                >
                  <span>{t(uiText.quickView)}</span>
                  <ChevronRightIcon className="h-4 w-4" />
                </button>

                <a
                  href={form.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-surface inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold"
                >
                  <span>{lang === 'fil' ? 'Opisyal na PDF' : 'Official PDF'}</span>
                  <ExternalLinkIcon />
                </a>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
