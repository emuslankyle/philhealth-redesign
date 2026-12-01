import type { ReactNode } from 'react';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

interface PageHeroBannerProps {
  title: string;
  subtitle: string;
  topAction?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHeroBanner({ title, subtitle, topAction, breadcrumbs }: PageHeroBannerProps) {
  return (
    <section className="bg-[linear-gradient(180deg,#00291C_0%,#04442F_100%)] text-white shadow-[0_8px_24px_rgba(0,41,28,0.14)]">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumbs items={breadcrumbs} /> : null}
        {topAction ? <div className="mb-4">{topAction}</div> : null}
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2.5 max-w-[65ch] text-base leading-relaxed text-[var(--color-on-pine-muted)] sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
