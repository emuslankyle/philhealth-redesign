import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { partnerGroups } from '../data/partners';

export function PartnersPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  return (
    <div>
      <PageHeroBanner
        title={lang === 'fil' ? 'Mga Katuwang ng PhilHealth' : 'PhilHealth Partners'}
        subtitle={
          lang === 'fil'
            ? 'Piliin ang Collecting Partners upang makita ang mga opisyal na logo ng mga lokal at overseas na bangko.'
            : 'Select Collecting Partners to view recognizable official logos of accredited local and overseas payment banks.'
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <section aria-label="Partner Groups" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {partnerGroups.map((group) => (
            <article
              key={group.id}
              className="card-elevated card-elevated-interactive action-card rounded-[24px]"
            >
              <div className="action-card__body space-y-3 p-6 sm:p-7">
                <h2 className="text-xl font-extrabold text-[var(--color-ink-primary)]">{t(group.title)}</h2>
                <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(group.summary)}
                </p>
              </div>
              {group.routeTo ? (
                <ActionRowButton to={group.routeTo} tone="primary">
                  {t(group.actionLabel)}
                </ActionRowButton>
              ) : group.quickView ? (
                <ActionRowButton onClick={() => openQuickView(group.quickView!)} tone="secondary">
                  {t(group.actionLabel)}
                </ActionRowButton>
              ) : null}
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
