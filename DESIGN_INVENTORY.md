# Design Inventory: PhilHealth Online Redesign (MVP Baseline)

Audited from `src/styles/tokens.css`, `src/styles/global.css`, `design-system.md`, `index.html`, and `src/components/`. This inventory is the single visual source of truth for all new and updated pages.

---

## 1. Color Tokens (`src/styles/tokens.css`)

| Role | Token | Value | Notes / Contrast |
| :--- | :--- | :--- | :--- |
| Navbar / Modal Header Deep Pine | `--color-nav-pine` / `--color-brand-pine-dark` | `#00291C` | White `#FFFFFF` on `#00291C` passes WCAG AAA |
| Hero / Brand Pine | `--color-brand-pine` | `#04442F` | `#FFFFFF` on `#04442F` = `11.21:1` (AAA); `#DDF1E6` = `9.50:1` (AAA); `#F8E21B` = `8.48:1` (AAA) |
| Primary Accessible Emerald | `--color-brand-primary` | `#066A43` | `#FFFFFF` on `#066A43` = `6.67:1` (AA/AAA); `#066A43` on `#FFFFFF` = `6.67:1` |
| Primary Hover | `--color-brand-primary-hover` | `#04442F` | Hover state for primary emerald controls |
| Emerald Accent (non-text / graphic) | `--color-brand-emerald-accent` | `#079A60` | **Never** pair with white text (~3:1 fails AA). Use `#066A43` for white-text buttons |
| Soft Brand Surface Tint | `--color-brand-surface` | `#E8F3ED` | Callout backgrounds, badge surfaces, active option highlight |
| Muted Text on Dark Pine | `--color-on-pine-muted` | `#DDF1E6` | Hero & modal subtitles on `#00291C`/`#04442F` |
| Gold Accent | `--color-accent-gold` | `#F8E21B` | Hover `#EAD312`. **Strictly paired with `#0B1F17` dark ink only** (`12.99:1` AAA). Never white text on gold |
| Page Canvas | `--color-canvas` | `#F3F7F5` | Low-glare off-white canvas (`#0B1F17` on `#F3F7F5` = `16.35:1`) |
| Card / Header / Modal Surface | `--color-surface` | `#FFFFFF` | Clean white card surface (ensures official logos remain unmodified) |
| Primary Ink | `--color-ink-primary` | `#0B1F17` | Headings, body copy, gold-button labels |
| Secondary Ink | `--color-ink-secondary` | `#375247` | Subtitles, metadata, captions |
| Subtle Border | `--color-border-subtle` | `#E2EBE6` | Hairline dividers between action rows and table/list items |
| Control / Input Border | `--color-border-control` / `--color-border-input` | `#5C786C` | Interactive control & form input boundaries (3:1+ non-text contrast) |
| Semantic Error | `--color-error-ink` / `--color-error-surface` | `#B42318` / `#FEF3F2` | Always paired with icon + text |
| Semantic Warning | `--color-warning-ink` / `--color-warning-surface` | `#7A4F00` / `#FEF7E6` | Always paired with icon + text |
| Semantic Success | `--color-success-ink` / `--color-success-surface` | `#04442F` / `#E8F3ED` | Always paired with icon + text |
| Focus Rings | `--focus-ring-color` / `--focus-ring-on-dark` / `--focus-ring-on-gold` | `#066A43` / `#F8E21B` / `#0B1F17` | `3px` width, `2px` offset (`:focus-visible`) |

---

## 2. Typography

- **Display & Headings (`h1`–`h4`, `.action-row`)**: `--font-display`: `'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif` (weights `500`, `600`, `700`, `800`; `letter-spacing: -0.02em`; `text-wrap: balance`).
- **Body, Controls, Forms, Hotlines**: `--font-body`: `'Atkinson Hyperlegible', 'Segoe UI', system-ui, -apple-system, sans-serif` (weights `400`, `700`; `line-height: 1.6`; zero artificial paragraph letter-spacing; `--measure-prose: 65ch`).
- **Numeric Precision**: `.tabular-nums` (`font-variant-numeric: tabular-nums`) on hotline numbers, peso amounts, circular numbers, and slide counters.
- **Root Font Scale (`A- | A | A+` via `FontScaleContext`)**:
  - `data-font-scale="compact"` (`A-`): `16px`
  - `data-font-scale="default"` (`A`): `18px`
  - `data-font-scale="large"` (`A+`): `20px`
- **Heading Scale**:
  - Page `h1`: `text-3xl sm:text-4xl` (`lg:text-5xl` on Home hero), `font-extrabold`, one `h1` per page.
  - Section `h2`: `text-xl sm:text-2xl` (or `text-2xl sm:text-3xl`), `font-extrabold`.
  - Card / Subsection `h3`: `text-base` to `text-lg`, `font-extrabold` or `font-bold`.
  - Body text: `text-base` (`1rem`, `>= 16px`, default `18px`), `leading-relaxed` (`1.625`).
  - Helper / metadata: `text-sm` (`0.875rem`).

---

## 3. Spacing, Breakpoints & Layout Shell

- **Container Max Widths**:
  - Header container: `max-w-[1360px] px-4 py-2.5 sm:px-6 lg:px-8`
  - Page content & Footer container: `max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8`
- **Section Rhythm**: `space-y-10` to `space-y-12` between major page sections; `gap-5` or `gap-6` between cards; `p-5`, `p-6`, or `sm:p-7` card inner padding.
- **Breakpoints**: Mobile `< 640px` (verified at `320px` & `360px`), Tablet `640px–1023px` (verified at `768px`), Desktop `>= 1024px` (verified at `1024px` & `1440px`; desktop nav expands at `xl:` `1280px`).
- **Tap Targets**: Every interactive control enforces `min-height: 44px` (`48px` on `.action-row` and tab controls).
- **Safe Margins for Locked Chatbot**: `<main>` uses `pb-24` and `<SiteFooter>` bottom bar uses `pb-24 md:pb-6 md:pr-24` so the fixed `60x60` bottom-right chatbot launcher never covers content.

---

## 4. Border Radii, Borders & Elevation

- **Surface & Card Radii (`src/styles/tokens.css`)**:
  - `--radius-sm: 8px` (status tags, emerald surface badges)
  - `--radius-md: 12px` (icon tiles, inner controls, footnote boxes)
  - `--radius-lg: 20px` (nested highlight boxes, status banners)
  - `--radius-xl: 24px` (top-level `.card-elevated` cards & `QuickViewModal` shell)
  - `--radius-pill: 9999px` (carousel arrow buttons, modal close button, header US/PH flag toggle, emerald search pill, chatbot launcher)
- **Flat Card Actions (No Capsules)**: All card CTAs, modal actions, hero CTA, and social footer grids use `ActionRowButton` (`0px` flush rectangular rows separated by `1px solid var(--color-border-subtle)` hairlines, `.action-row`).
- **Tab Headers**: `PartnersSubNav`, `DownloadsPage`, and `CollectingPartnersAllPage` use clean underline tab headers (`min-h-[48px]`, `3px` active emerald bottom bar).
- **Shadows / Elevation**:
  - `--shadow-card`, `--shadow-card-hover` on `.card-elevated` / `.card-elevated-interactive`
  - `--shadow-dropdown`, `--shadow-modal`, `--shadow-btn-gold`, `--shadow-btn-emerald`, `--shadow-btn-surface`

---

## 5. Motion & Reduced Motion

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
- `--duration-press: 120ms`, `--duration-hover: 160ms`, `--duration-modal-enter: 200ms`
- Hover elevations gated behind `@media (hover: hover) and (pointer: fine)`.
- `@media (prefers-reduced-motion: reduce)` disables all transforms and animations.

---

## 6. Icon Style & Image Treatment

- **Icons (`src/components/ui/Icons.tsx`)**: Clean 2px-stroke inline SVGs (`stroke="currentColor"`, `strokeWidth="2"`, `strokeLinecap="round"`, `strokeLinejoin="round"`, `aria-hidden="true"`).
- **Official Images & Logos**: Always rendered unmodified (`object-contain`) on clean `#FFFFFF` surfaces with explicit `width` and `height` attributes to prevent CLS. Hero image uses `fetchPriority="high"`; below-the-fold images use `loading="lazy"`.

---

## 7. Existing Shared Components Inventory (`94875c2` Baseline)

| Component | Path | Purpose | Cohesive Implementation |
| :--- | :--- | :--- | :--- |
| `SiteHeader` | `src/components/layout/SiteHeader.tsx` | Sticky Deep Pine (`#00291C`) header, cropped emblem mark, fixed-width `grid-cols-7` EN/FIL nav, US/PH gold flag toggle, `Aa` font scale popover, search, menu button | Restored verbatim from `94875c2` (`0.00px` layout shift between EN and FIL) |
| `SiteFooter` | `src/components/layout/SiteFooter.tsx` | White summary/links/contact grid + `#00291C` bottom bar with PhilHealth & Bagong Pilipinas logos | Includes clickable `tel:` hotlines (24/7 + Smart/Globe), 4-item `ActionRowButton` social grid, official copyright, and `pb-24 md:pr-24` chatbot clearance |
| `PageHeroBanner` | `src/components/layout/PageHeroBanner.tsx` | Deep Pine gradient page header with `h1`, subtitle, optional `Breadcrumbs`, and `ActionRowButton` back links | Reused across all inner pages |
| `PartnersSubNav` | `src/components/layout/PartnersSubNav.tsx` | Sub-navigation across Partners sections | Uses clean underline tab headers matching `94875c2` `DownloadsPage` |
| `MobileMenuDrawer` | `src/components/layout/MobileMenuDrawer.tsx` | Accessible `w-[300px]` mobile navigation drawer with focus trap & font scale | Restored verbatim from `94875c2` |
| `ActionRowButton` / `Group` / `Stack` | `src/components/ui/ActionRowButton.tsx` | Signature flush card-bottom action rows (`border-radius: 0`) with hairline dividers & chevron | Applied uniformly to every card, quick link grid, service action, and modal footer |
| `GlobalSearch` | `src/components/ui/GlobalSearch.tsx` | Header emerald pill combobox search across `searchIndex` | Restored verbatim from `94875c2` |
| `InfoCarousel` | `src/components/ui/InfoCarousel.tsx` | Highlight carousel on Home | Tactile `rounded-[24px]` card, circular `btn-surface` arrows, Play/Pause control, swipe gestures, official banners, and bottom `ActionRowButton` |
| `QuickViewModal` | `src/components/ui/QuickViewModal.tsx` | Accessible dialog (`role="dialog"`, focus trap, Esc, scroll lock) | Tactile `rounded-[24px]` shell, circular close button, labeled `<dl>` key-value lists, bold defined-term bullets, footnotes, and flush `ActionRowGroup` |
| `StartWizard` | `src/components/ui/StartWizard.tsx` | 2-step senior/member guidance wizard | Untouched from `94875c2` |
| `StatusNotice` | `src/components/ui/StatusNotice.tsx` | Accessible `status`/`alert` notice box | Untouched from `94875c2`; reused for advisories, pre-validation legend, and empty states |
| `AskHenryWidget` / `AskHenryDrawer` | `src/components/ui/AskHenry*.tsx` | 24/7 logo-only chatbot launcher & bilingual dialog | **Untouched** from `94875c2` |
