import { PageHeroBanner } from '../components/layout/PageHeroBanner';
import { ActionRowButton } from '../components/ui/ActionRowButton';
import {
  BriefcaseIcon,
  GlobeHealthIcon,
  HeartPulseIcon,
  ShieldHeartIcon,
  StethoscopeIcon,
  UsersIcon,
} from '../components/ui/Icons';
import { useLanguage } from '../context/LanguageContext';
import { useSupport } from '../context/SupportContext';
import { uiText } from '../data/i18n';
import { memberCategories } from '../data/members';
import type { MemberCategory } from '../data/types';

function MemberIcon({ iconKey }: { iconKey: MemberCategory['iconKey'] }) {
  const cls = 'h-7 w-7 text-[var(--color-brand-primary)]';
  switch (iconKey) {
    case 'employees':
      return <BriefcaseIcon className={cls} />;
    case 'self-earning':
      return <StethoscopeIcon className={cls} />;
    case 'ofw':
      return <GlobeHealthIcon className={cls} />;
    case 'senior':
    case 'lifetime':
      return <ShieldHeartIcon className={cls} />;
    case 'kasambahay':
    case 'indigents':
    case '4ps':
    case 'pwd':
    case 'solo-parent':
    case 'children':
      return iconKey === 'children' ? <HeartPulseIcon className={cls} /> : <UsersIcon className={cls} />;
  }
}

export function MembersPage() {
  const { lang, t } = useLanguage();
  const { openQuickView } = useSupport();

  const direct = memberCategories.filter((m) => m.group === 'direct');
  const indirect = memberCategories.filter((m) => m.group === 'indirect');

  return (
    <div>
      <PageHeroBanner
        breadcrumbs={[
          { label: { en: 'Home', fil: 'Tahanan' }, to: '/' },
          { label: { en: 'Members', fil: 'Miyembro' } },
        ]}
        title={lang === 'fil' ? 'Mga Kategorya ng Miyembro' : 'PhilHealth Member Categories'}
        subtitle={
          lang === 'fil'
            ? 'Piliin ang iyong kategorya upang makita ang kwalipikasyon, dokumento, at hakbang sa pagpaparehistro para sa Direct at Indirect Contributors.'
            : 'Choose your membership category to view eligibility rules, required documents, and Senior Citizen OSCA/PBEF steps.'
        }
      />

      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* Direct Contributors (5 cards) */}
        <section aria-labelledby="direct-heading" className="space-y-5">
          <div className="flex items-center">
            <h2
              id="direct-heading"
              className="inline-block rounded-[10px] bg-[var(--color-brand-pine)] px-4 py-2 text-lg font-extrabold text-white sm:text-xl"
            >
              {lang === 'fil' ? 'Mga Direct Contributor' : 'Direct Contributors'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {direct.map((cat) => (
              <article
                key={cat.id}
                className="card-elevated card-elevated-interactive action-card rounded-[22px]"
              >
                <div className="action-card__body space-y-3 p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-brand-surface)]">
                      <MemberIcon iconKey={cat.iconKey} />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                        {t(cat.title)}
                      </h3>
                      {cat.subtitle ? (
                        <p className="mt-1 text-xs font-semibold italic text-[var(--color-brand-primary)]">
                          {t(cat.subtitle)}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {t(cat.summary)}
                  </p>
                </div>
                <ActionRowButton onClick={() => openQuickView(cat.quickView)} tone="secondary">
                  {t(uiText.quickView)}
                </ActionRowButton>
              </article>
            ))}
          </div>
        </section>

        {/* Indirect Contributors (6 cards, Senior Citizens spotlighted with warm surface & accent bottom row) */}
        <section aria-labelledby="indirect-heading" className="space-y-5">
          <div className="flex items-center">
            <h2
              id="indirect-heading"
              className="inline-block rounded-[10px] bg-[var(--color-brand-pine)] px-4 py-2 text-lg font-extrabold text-white sm:text-xl"
            >
              {lang === 'fil' ? 'Mga Indirect Contributor' : 'Indirect Contributors'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {indirect.map((cat) => (
              <article
                key={cat.id}
                className={`card-elevated card-elevated-interactive action-card rounded-[22px] ${
                  cat.highlighted
                    ? 'bg-[#FFFDF2] shadow-[0_10px_32px_rgba(248,226,27,0.22),0_2px_6px_rgba(0,41,28,0.08)]'
                    : ''
                }`}
              >
                <div className="action-card__body space-y-3 p-6">
                  {cat.highlighted && cat.highlightBadge ? (
                    <span className="inline-block rounded-[8px] bg-[var(--color-accent-gold)] px-3 py-1 text-xs font-extrabold text-[var(--color-ink-primary)] shadow-xs">
                      {t(cat.highlightBadge)}
                    </span>
                  ) : null}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-brand-surface)]">
                      <MemberIcon iconKey={cat.iconKey} />
                    </div>
                    <h3 className="text-base font-extrabold leading-snug text-[var(--color-ink-primary)]">
                      {t(cat.title)}
                    </h3>
                  </div>
                  <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {t(cat.summary)}
                  </p>
                </div>
                <ActionRowButton
                  onClick={() => openQuickView(cat.quickView)}
                  tone={cat.highlighted ? 'accent' : 'secondary'}
                >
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
