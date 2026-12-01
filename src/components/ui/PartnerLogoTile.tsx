import type { CollectingPartnerRecord } from '../../data/types';
import { GovernmentIcon } from './Icons';

export function PartnerLogoTile({
  partner,
  sizeClass = 'h-24 w-full',
  eager = false,
}: {
  partner: CollectingPartnerRecord;
  sizeClass?: string;
  eager?: boolean;
}) {
  if (partner.iconType === 'government') {
    return (
      <div
        className={`flex ${sizeClass} flex-col items-center justify-center gap-1 rounded-[14px] bg-[var(--color-brand-surface)] p-3 text-[var(--color-brand-pine)] shadow-xs`}
      >
        <GovernmentIcon className="h-10 w-10" />
        <span className="text-xs font-bold text-[var(--color-brand-pine)]">LGU</span>
      </div>
    );
  }

  if (!partner.logo) {
    return (
      <div
        className={`flex ${sizeClass} items-center justify-center rounded-[14px] bg-[var(--color-canvas)] p-3 text-center shadow-xs`}
      >
        <span className="text-xs font-extrabold leading-snug text-[var(--color-ink-primary)]">
          {partner.name}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex ${sizeClass} items-center justify-center rounded-[14px] p-3 ring-1 ring-[var(--color-border-subtle)]`}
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
