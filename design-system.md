# PhilHealth Online Redesign: Design System & Tokens

**Course:** COMP 013: Human-Computer Interaction (Group 8: Bonito, Daigo, Decembrada, Emuslan, Lemoncito)
**Target Website:** `https://www.philhealth.gov.ph/`
**Primary Persona:** Lola Assuncion (67 years old, Senior Citizen, poor eyesight, low digital literacy, Filipino reader, smartphone and desktop user)

---

## 1. Design Direction & Antislop Dials

- **Design Read:** Public civic health-insurance portal for Filipino PhilHealth members (specifically designed for Lola Assuncion and senior citizens, alongside contributors and caregivers), styled in a calm, high-contrast civic editorial language.
- **Dial:** `ENERGY 1 / RHYTHM 2 / MOTION 1`
  - **ENERGY 1 (Calm):** Quiet, authoritative public-service clarity modeled on accessibility-first civic portals so elderly users are never overwhelmed or distracted.
  - **RHYTHM 2 (Consistent with deliberate breaks):** Unified navigation shell across all pages so seniors never lose orientation, paired with purposeful per-page content layouts (editorial hero plus guided wizard, manual carousel, 2-column benefit cards, 3-column member grids, visual bank logo cards, grouped online services) instead of uniform card walls.
  - **MOTION 1 (Subtle transitions only):** Tactile `:active` button press feedback (`120ms-160ms`), hover color shifts gated to fine pointers, and gentle opacity/minimal-scale dialog transitions (`200ms` enter, `150ms` exit). Zero scroll reveals, zero parallax, zero bounce, zero auto-advancing carousels, and zero infinite loops.
- **Liveliness Levers:**
  - **One focal point per screen:** Home leads with the YAKAP hero and "Where should I start?" wizard; Members highlights the Senior Citizens card; Collecting Partners spotlights the official bank logo grids.
  - **Whitespace as structure:** Generous breathing room replaces the existing site's overcrowded center column.
  - **One deliberate accent:** Warm Gold (`#D49B2A`, paired strictly with `#15241D` dark charcoal text) is reserved exclusively for key senior guidance callouts, the Senior Citizen spotlight badge, and primary "Where should I start?" accents.
  - **Identity motif:** Calm forest-green civic headers and structured high-contrast white cards with crisp 1px borders (`#C5D5CC` decorative, `#6E8579` interactive) and explicit text labels on every control.

---

## 2. Color Tokens (CSS Custom Properties)

Active palette complies with the 2 core colors + 1 accent + neutrals rule (`R-29`):

```css
:root {
  /* Core Brand: Dimmed-Down Calm PhilHealth Forest Green */
  --color-brand-primary: #1D5B42;
  --color-brand-primary-hover: #164834;
  --color-brand-surface: #E2EDE7;

  /* Deliberate Accent: Warm Gold (Strictly paired with #15241D text only) */
  --color-accent-gold: #D49B2A;

  /* Neutrals */
  --color-canvas: #F6F8F7;
  --color-surface: #FFFFFF;
  --color-ink-primary: #15241D;
  --color-ink-secondary: #3E5449;
  --color-border-subtle: #C5D5CC;
  --color-border-control: #6E8579;
  --color-border-input: #5E776A;

  /* Semantic Feedback (Always paired with text + icon, never color alone) */
  --color-error-ink: #B42318;
  --color-error-surface: #FEF3F2;
  --color-warning-ink: #7A4F00;
  --color-warning-surface: #FEF7E6;
  --color-success-ink: #164834;
  --color-success-surface: #E2EDE7;

  /* Focus Indicators (WCAG 2.4.7 / 1.4.11) */
  --focus-ring-color: #1D5B42;
  --focus-ring-on-dark: #D49B2A;
  --focus-ring-on-gold: #15241D;
  --focus-ring-width: 3px;
  --focus-ring-offset: 2px;

  /* Radii (Deliberate hierarchy, never all-pill) */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-pill: 9999px;

  /* Elevation (Selective layer markers only) */
  --shadow-none: none;
  --shadow-dropdown: 0 6px 18px rgba(21, 36, 29, 0.10);
  --shadow-modal: 0 16px 40px rgba(21, 36, 29, 0.16);
  --shadow-floating-pill: 0 6px 20px rgba(21, 36, 29, 0.14);

  /* Motion (Subtle, calm, interruptible) */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --duration-press: 120ms;
  --duration-hover: 150ms;
  --duration-modal-enter: 200ms;
  --duration-modal-exit: 150ms;
  --duration-drawer-enter: 220ms;
  --duration-drawer-exit: 160ms;

  /* Typography */
  --font-display: 'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-body: 'Atkinson Hyperlegible', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --measure-prose: 65ch;
}
```

### Color Token Usage Rules

| Token | Hex | Assigned UI Role |
| :--- | :--- | :--- |
| `--color-brand-primary` | `#1D5B42` | Primary action buttons, active nav tab underline/indicator, text links, section markers |
| `--color-brand-primary-hover` | `#164834` | Button `:hover`/`:active`, top utility bar background, high-emphasis dark badges |
| `--color-brand-surface` | `#E2EDE7` | Active tab tint, Quick View callout boxes, selected wizard step, subtle section bands |
| `--color-accent-gold` | `#D49B2A` | Decorative top borders/dividers, Senior Citizen spotlight badge, key "Where should I start?" CTA background |
| `--color-canvas` | `#F6F8F7` | Off-white page canvas reducing glare for older eyes compared to pure `#FFFFFF` |
| `--color-surface` | `#FFFFFF` | Card, header, modal, drawer, and footer surface (ensures untouched official logos sit on clean white) |
| `--color-ink-primary` | `#15241D` | Headings, body copy, and all text placed on `#D49B2A` gold surfaces |
| `--color-ink-secondary` | `#3E5449` | Captions, subtitles, form helper text, and secondary metadata |
| `--color-border-subtle` | `#C5D5CC` | Decorative card dividers and structural rules |
| `--color-border-control` | `#6E8579` | Interactive button/card outline borders (meets 3:1 non-text contrast) |
| `--color-border-input` | `#5E776A` | Form input and search bar borders (meets 4.5:1 contrast) |

---

## 3. Verified WCAG AA/AAA Contrast Matrix

Every pairing below was computed with `.agents/skills/antislop-human/contrast-check.py`.

| Foreground | Background | Ratio | WCAG Verdict | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `#15241D` | `#FFFFFF` | `16.13:1` | AAA Pass (Normal & Large) | Primary body and headings on white cards/modals |
| `#15241D` | `#F6F8F7` | `15.12:1` | AAA Pass (Normal & Large) | Primary body and headings on off-white canvas |
| `#15241D` | `#E2EDE7` | `13.44:1` | AAA Pass (Normal & Large) | Text inside soft forest callout/wizard surfaces |
| `#15241D` | `#D49B2A` | `6.54:1` | AA Normal Pass / AAA Large Pass | **Required** pairing for all text on Warm Gold badges/CTAs |
| `#FFFFFF` | `#164834` | `10.44:1` | AAA Pass (Normal & Large) | Utility bar text, dark hover buttons |
| `#FFFFFF` | `#1D5B42` | `7.99:1` | AAA Pass (Normal & Large) | Primary forest green button labels |
| `#1D5B42` | `#FFFFFF` | `7.99:1` | AAA Pass (Normal & Large) | Links and active nav labels on white header/cards |
| `#1D5B42` | `#F6F8F7` | `7.49:1` | AAA Pass (Normal & Large) | Links and section labels on canvas |
| `#1D5B42` | `#E2EDE7` | `6.66:1` | AA Normal Pass / AAA Large Pass | Interactive labels on soft surface tint |
| `#164834` | `#E2EDE7` | `8.70:1` | AAA Pass (Normal & Large) | High-emphasis labels on soft surface tint |
| `#3E5449` | `#FFFFFF` | `8.17:1` | AAA Pass (Normal & Large) | Secondary captions/helper text on white |
| `#3E5449` | `#F6F8F7` | `7.66:1` | AAA Pass (Normal & Large) | Secondary captions/helper text on canvas |
| `#B42318` | `#FFFFFF` | `6.57:1` | AA Pass | Form validation error text on white |
| `#B42318` | `#FEF3F2` | `6.05:1` | AA Pass | Error banner text on error tint |
| `#7A4F00` | `#FEF7E6` | `6.67:1` | AA Pass | Warning notice text on warning tint |
| `#5E776A` | `#F6F8F7` | `4.55:1` | WCAG 1.4.11 Pass | Search bar and form input borders |
| `#6E8579` | `#FFFFFF` | `3.97:1` | WCAG 1.4.11 Pass | Non-text UI control boundaries |
| `#1D5B42` | `#D49B2A` | `3.24:1` | Non-text 3:1 Pass | Focus ring / graphic accent against gold |
| `#FFFFFF` | `#D49B2A` | `2.46:1` | **FAIL (FORBIDDEN)** | Never place white text on `#D49B2A` gold |

---

## 4. Typography & Senior Font-Size Scale (`A- | A | A+`)

### Typeface Selection (Purpose & Brand Character)
- **Body, Controls, Forms & Hotlines: `Atkinson Hyperlegible`** (fallback `'Segoe UI', system-ui, -apple-system, sans-serif`). Engineered by the Braille Institute for low-vision readers, with open counters and unambiguous glyphs (`I`, `l`, `1`, `O`, `0`) so seniors never misread hotlines (`(02) 866-225-88`), Republic Act numbers (`R.A. 11223`), or form codes (`CF-1`, `ER1`).
- **Display & Section Headings: `Plus Jakarta Sans`** (weights `600`, `700`; fallback `'Segoe UI', system-ui, sans-serif`). Provides calm civic authority and clean legibility without generic monospace aesthetics or wide-tracked uppercase labels.
- **Numeric Precision:** Apply `font-variant-numeric: tabular-nums` to all hotline numbers, schedules, and benefit amounts.
- **Performance:** Load with `font-display: swap` and non-blocking `<link>` tags so limited-resource devices paint text immediately.

### Senior Font-Size Toggle (`data-font-scale` on `<html>`)

| Control Label | Attribute Value | Root `font-size` | Purpose |
| :--- | :--- | :--- | :--- |
| `A-` | `compact` | `16px` (`100%`) | Compact comfortable baseline (preserves iOS 16px no-zoom input minimum) |
| `A` (Default) | `default` | `18px` (`112.5%`) | Default senior-friendly reading size on initial load |
| `A+` | `large` | `20px` (`125%`) | High-readability mode for poor eyesight |

All spacing and type scale values use `rem` and `clamp()` so text scales smoothly up to 200% browser zoom without clipping or horizontal overflow (WCAG 1.4.4).

### Type Scale Tokens

| Role | Size (`rem` / `clamp`) | Weight | Line Height | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Page Title (`h1`) | `clamp(1.625rem, 2.5vw, 2.25rem)` | `700` | `1.2` | One `h1` per page, `Plus Jakarta Sans` |
| Section Heading (`h2`) | `clamp(1.3125rem, 1.8vw, 1.625rem)` | `700` | `1.25` | `Plus Jakarta Sans` |
| Card / Subsection (`h3`) | `1.125rem` | `600` | `1.3` | `Plus Jakarta Sans` |
| Body Copy | `1rem` | `400` | `1.6` | `Atkinson Hyperlegible`, max width `65ch` |
| Helper / Caption | `0.875rem` | `400` | `1.5` | Never smaller than `0.875rem` |
| Button / Interactive Label | `1rem` | `600` | `1.25` | Explicit action verbs, sentence case |

---

## 5. Layout, Spacing, Breakpoints & Elevation

### Three-State Responsive Reflow
1. **Mobile (`< 640px`, verified at `390px`):** Single-column stack, `16px` page gutters, compact header with labeled `Menu` button, full-width search bar, and slim non-blocking bottom `Ask Henry` bar with reserved `padding-bottom` on `<main>` and `<footer>` so no content is ever covered.
2. **Tablet (`640px` to `1023px`, verified at `768px`):** 2-column card grids, comfortable `24px` gutters, accessible navigation drawer, zero stretched single columns.
3. **Desktop (`>= 1024px`, verified at `1440px`):** Centered `max-w-[1200px]` container with `32px` gutters, 7-tab horizontal navigation + inline search bar, 2-column or 3-column grids matching the wireframes, and a compact minimizable bottom-right `Ask Henry` pill.

### Tap Targets & Radius Rules
- **Minimum Tap Target:** Every interactive control (`button`, `a`, `input`, `select`, carousel arrow, close icon) enforces `min-height: 44px; min-width: 44px;` with at least `8px` (`0.5rem`) spacing between adjacent controls.
- **Border Radius Hierarchy:**
  - `6px` (`--radius-sm`): Form inputs, search fields, status tags.
  - `10px` (`--radius-md`): Primary/secondary buttons, benefit/member/bank cards.
  - `14px` (`--radius-lg`): Modals, drawers, hero banner frame.
  - `9999px` (`--radius-pill`): Reserved strictly for wireframe pill controls (`ENGLISH | FILIPINO` switch, About Us 7 agency info pills, Home 3 bottom shortcut pills, desktop Ask Henry floating pill).
- **Elevation & Shadow Rules:**
  - Zero glassmorphism (`backdrop-filter: blur` omitted so text stays crisp for low-vision seniors).
  - Zero decorative glow.
  - Cards sit flat on the canvas with `1px solid var(--color-border-subtle)`. Shadows are reserved exclusively for floating layers (`--shadow-dropdown`, `--shadow-modal`, `--shadow-floating-pill`).

---

## 6. Motion & Reduced-Motion Budget

- **Allowed Motion Only:**
  - Button `:active` press feedback: `transform: scale(0.98)` (`120ms var(--ease-out)`).
  - Hover color/border transitions: `150ms ease`, gated strictly inside `@media (hover: hover) and (pointer: fine)` so touch devices never suffer sticky hover states.
  - Quick View modal open/close: `opacity` + `scale(0.97) -> scale(1)` (`200ms` enter, `150ms` exit, `transform-origin: center`).
  - Ask Henry drawer & Mobile menu sheet: `transform` + `opacity` (`220ms var(--ease-drawer)` enter, `160ms var(--ease-out)` exit).
- **Forbidden Motion (`0ms`):**
  - Keyboard-triggered focus jumps, `EN | FIL` language switching, `A- | A | A+` font-size switching, and top-level nav tab switches.
  - Never `transition: all`, never `ease-in`, never `scale(0)`, never scroll-reveal animations, never auto-playing carousels, and never infinite pulse/bounce loops.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables transform movement and keeps only a `120ms` opacity fade where needed to prevent jarring teleports.

---

## 7. Mobile-Native Platform Baseline

- **Document `<head>` Meta Tags:**
  - `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />` (never `user-scalable=no` or `maximum-scale=1`).
  - `<meta name="theme-color" content="#164834" />` matching the top utility bar.
- **Global Base CSS Rules:**
  - `-webkit-tap-highlight-color: transparent;` and `-webkit-text-size-adjust: 100%;` on `html`.
  - `cursor: pointer;` on enabled interactive elements (`button`, `a[href]`, `summary`, `select`, `label[for]`, `[role="button"]`), `cursor: not-allowed;` on disabled controls.
  - `touch-action: manipulation;` on all buttons and links to eliminate the 300ms mobile tap delay.
  - `user-select: none;` on button/tab controls only (never on `body`, so seniors can copy hotlines and addresses).
  - `font-size: max(1rem, 16px);` on all `input`, `textarea`, and `select` elements to prevent iOS auto-zoom.
  - `overscroll-behavior: contain;` inside modal and drawer scroll areas.
  - `padding-bottom: env(safe-area-inset-bottom, 0px);` on the mobile pinned support bar.

---

## 8. Official Untouched Asset Registry

All 15 official assets in `assets/logos/` and `assets/images/` must remain completely unmodified. Every `<img>` must include explicit `width` and `height` attributes (or `aspect-ratio`) to prevent layout shift (`CLS`).

| Asset Path | Native Size | Aspect | Usage & Surface Rule |
| :--- | :--- | :--- | :--- |
| `assets/images/philhealth-yakap-banner.png` | `821 x 449` | `1.83:1` | Home hero `<img>` with `fetchpriority="high"`, never lazy-loaded. |
| `assets/logos/philhealth-official-logo.png` | `4000 x 1464` | `2.73:1` | Header (paired with Bagong Pilipinas), Footer, and About Us institutional card on `#FFFFFF`. |
| `assets/logos/bagong-pilipinas-logo.png` | `90 x 86` | `1.05:1` | Header paired beside `philhealth-official-logo.png` on `#FFFFFF`. |
| `assets/logos/philhealth-bagong-pilipinas-header.png` | `330 x 100` | `3.30:1` | Combined header lockup option (`height: 44px-52px`, `width: auto`) on `#FFFFFF`. |
| `assets/logos/affiliation-issa.jpg` | `50 x 50` | `1:1` | About Us Affiliation seal; render at native `50x50` inside crisp white bordered badge with "ISSA" label. |
| `assets/logos/affiliation-assa.jpg` | `50 x 50` | `1:1` | About Us Affiliation seal; render at native `50x50` with "ASSA" label. |
| `assets/logos/affiliation-philssa.jpg` | `50 x 50` | `1:1` | About Us Affiliation seal; render at native `50x50` with "PhilSSA" label. |
| `assets/logos/ask-henry-click-to-call.png` | `1973 x 876` | `2.25:1` | Support widget & Ask Henry 24/7 Action Center drawer header; render with `object-contain` at natural `2.25:1` ratio on `#FFFFFF` (never cropped or stretched). |
| `assets/logos/bank-landbank.png` | `136 x 136` | `1:1` | Collecting Partners (Local Collections): LandBank of the Philippines. |
| `assets/logos/bank-bank-one-savings.png` | `156 x 153` | `1.02:1` | Collecting Partners (Local Collections): Bank One Savings Corporation. |
| `assets/logos/bank-camalig-bank.png` | `156 x 153` | `1.02:1` | Collecting Partners (Local Collections): Camalig Bank Inc. |
| `assets/logos/bank-unionbank.png` | `156 x 153` | `1.02:1` | Collecting Partners (Local Collections): Union Bank of the Philippines. |
| `assets/logos/bank-bank-of-commerce.png` | `156 x 154` | `1.01:1` | Collecting Partners (Overseas Collections): Bank of Commerce. |
| `assets/logos/bank-dbp.png` | `156 x 154` | `1.01:1` | Collecting Partners (Overseas Collections): Development Bank of the Philippines. |
| `assets/logos/bank-ventaja.png` | `156 x 155` | `1.01:1` | Collecting Partners (Overseas Collections): Ventaja International Corporation. |

---

## 9. Copywriting, Bilingual (`EN | FIL`) & Icon Policy

- **100% Bilingual Parity:** Every navigation label, heading, wizard step, Quick View modal, search state, form guide, and Ask Henry drawer response translates immediately between English and natural, respectful Filipino (`"Magsimula rito"`, `"Tingnan ang Detalye"`, `"Tulong 24/7"`).
- **Authentic Content Only:** Zero Latin placeholder text, zero fabricated statistics, zero fictional testimonials, zero decorative emojis, and zero em dashes (`R-02`).
- **Specific CTAs (`R-15`):** Replace generic labels ("Learn More", "Click Here") with clear action verbs: `"Quick View"` / `"Tingnan ang Detalye"`, `"View Payment Steps"` / `"Tingnan ang Hakbang sa Pagbabayad"`, `"Start Guided Finder"` / `"Simulan ang Gabay"`.
- **Functional Icons (`R-04`):** Use clean, high-contrast 2px stroke SVG icons paired with visible text labels; mark all decorative/redundant SVG icons `aria-hidden="true"`.
