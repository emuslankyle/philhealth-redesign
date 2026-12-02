import { useLanguage } from '../../context/LanguageContext';
import type { CollectingPartnerRecord } from '../../data/types';
import { GovernmentIcon } from './Icons';

export function PartnerLogoTile({
  partner,
  sizeClass = 'h-24 w-full sm:h-28',
  eager = false,
}: {
  partner: CollectingPartnerRecord;
  sizeClass?: string;
  eager?: boolean;
}) {
  if (partner.iconType === 'government') {
    return (
      <div
        className={`flex ${sizeClass} flex-col items-center justify-center gap-1 rounded-[14px] bg-[var(--color-brand-surface)] p-2 text-[var(--color-brand-pine)]`}
      >
        <GovernmentIcon className="h-10 w-10" />
        <span className="text-xs font-bold text-[var(--color-brand-pine)]">LGU</span>
      </div>
    );
  }

  if (!partner.logo) {
    return (
      <div
        className={`flex ${sizeClass} items-center justify-center rounded-[14px] bg-[var(--color-canvas)] p-2 text-center`}
      >
        <span className="text-xs font-extrabold leading-snug text-[var(--color-ink-primary)] break-words">
          {partner.name}
        </span>
      </div>
    );
  }

  const hasCustomSurface = Boolean(partner.logoSurface);

  return (
    <div
      className={`flex ${sizeClass} items-center justify-center rounded-[14px] ${
        hasCustomSurface ? 'p-3' : 'p-2'
      }`}
      style={{ backgroundColor: partner.logoSurface ?? '#FFFFFF' }}
    >
      <img
        src={partner.logo}
        alt={partner.name}
        width={partner.logoWidth ?? 156}
        height={partner.logoHeight ?? 154}
        loading={eager ? 'eager' : 'lazy'}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
}

export function CollectingPartnerCard({
  partner,
  eager = false,
}: {
  partner: CollectingPartnerRecord;
  eager?: boolean;
}) {
  const { lang } = useLanguage();
  const href = partner.branchListUrl ?? partner.officialUrl;
  const isPdf = href.toLowerCase().endsWith('.pdf');

  const ariaLabel = isPdf
    ? `${partner.name} — ${
        lang === 'fil'
          ? 'Opisyal na listahan ng sangay (PDF, magbubukas sa bagong tab)'
          : 'Official branch list (PDF, opens in new tab)'
      }`
    : `${partner.name} — ${
        lang === 'fil'
          ? 'Opisyal na listahan sa philhealth.gov.ph (magbubukas sa bagong tab)'
          : 'Official PhilHealth directory (opens in new tab)'
      }`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="card-elevated card-elevated-interactive pressable flex h-full min-h-[44px] flex-col items-center justify-between gap-3 rounded-[20px] p-4 text-center"
    >
      <PartnerLogoTile partner={partner} sizeClass="h-24 w-full sm:h-28" eager={eager} />
      <span className="w-full break-words text-xs font-extrabold leading-snug text-[var(--color-ink-primary)] sm:text-sm">
        {partner.displayName}
      </span>
    </a>
  );
}
