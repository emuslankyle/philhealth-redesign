# PhilHealth Online Redesign — Project Rules (`AGENTS.md`)

**Course:** COMP 013 — Human-Computer Interaction (Group 8: Bonito, Daigo, Decembrada, Emuslan, Lemoncito)  
**Target Website:** `https://www.philhealth.gov.ph/`  
**Primary Persona:** Lola Assuncion (67 years old, Senior Citizen, poor eyesight, low digital literacy, Filipino reader, smartphone & desktop user)

---

## 1. Mandatory HCI Fixes (From Proposal & Pitch)

1. **Language & Recognition:**
   - Provide an instant **English / Filipino (`ENGLISH | FILIPINO`)** toggle in the top utility bar that translates the entire UI.
   - Display recognizable **official bank logos** with names underneath on the **Collecting Partners** page (Recognition over recall).
2. **Working Controls & Unified Layout:**
   - Zero dead buttons, placeholder alerts, or broken links.
   - Keep all 7 wireframe navigation tabs (**About Us, Benefits, Members, Partners, Online Services, Downloads, Transparency**) plus direct Home shortcuts (**NHDR, PhilHealth Steps Ease of Doing Business, Unclaimed Refunds**).
3. **No Crowding & In-Place Quick View:**
   - Replace narrow cramped text columns and blind PDF downloads with full-width responsive cards and **Quick View** modals/drawers (Progressive disclosure).
4. **Non-Blocking 24/7 Support:**
   - Replace the giant blocking mobile chat popup with a compact, minimizable bottom-right pill on desktop and a slim, non-blocking pinned bottom bar on mobile (Fitts's Law) opening the **Ask Henry 24/7 Action Center** drawer.

---

## 2. Visual & Accessibility Rules

- **Color Palette (Dimmed-Down Calm Forest Green):**
  - Primary: `#1D5B42`
  - Dark Hover: `#164834`
  - Soft Surface Tint: `#E2EDE7`
  - Off-White Canvas: `#F6F8F7`
  - High-Contrast Charcoal Text: `#15241D`
  - Warm Gold Accent: `#D49B2A`
- **WCAG Contrast Rule for Gold (`#D49B2A`):**
  - **NEVER** use `#D49B2A` for body text or white-on-gold buttons (white on `#D49B2A` is ~2.5:1 and fails WCAG AA).
  - When `#D49B2A` is used as a badge or button background, pair it strictly with dark charcoal `#15241D` text (~7.5:1 contrast), or use it only as a decorative border/accent.
- **Senior Readability:**
  - Minimum tap target size `>= 44px × 44px`.
  - Working `A- | A | A+` font-size toggle in the top utility bar.
  - Respect `prefers-reduced-motion: reduce`; keep transitions subtle and calm so elderly users are never distracted.

---

## 3. Untouched Official Assets & Naming Standards

- **Never redraw or modify official logos.** Use the exact files in `assets/`:
  - `assets/logos/philhealth-bagong-pilipinas-header.png` (and `philhealth-official-logo.png`, `bagong-pilipinas-logo.png`)
  - `assets/logos/affiliation-issa.jpg`, `affiliation-assa.jpg`, `affiliation-philssa.jpg`
  - `assets/logos/ask-henry-click-to-call.png`
  - `assets/logos/bank-landbank.png`, `bank-bank-one-savings.png`, `bank-camalig-bank.png`, `bank-unionbank.png`, `bank-bank-of-commerce.png`, `bank-dbp.png`, `bank-ventaja.png`
  - `assets/images/philhealth-yakap-banner.png`
- **Standardized Naming:**
  - Use **PhilSSA** (Philippine Social Security Association, matching `philhealth.gov.ph/about_us/`), not "PhilASSA".
  - Use **Ask Henry 24/7 Action Center** for the support widget label (matching Group 8 wireframes), while preserving the official `ask-henry-click-to-call.png` icon asset.

---

## 4. Technical Stack & Scope Boundary

- **Recommended Stack:** Vite + React + TypeScript + Tailwind CSS (aligns with `vercel-react-best-practices` and `vercel-composition-patterns`).
- **No Lorem Ipsum:** Use accurate PhilHealth content (YAKAP, Inpatient/Outpatient/Z-Benefits, Senior Citizen 60+ OSCA/PBEF steps, Online Services, PMRF/CF-1/CF-2/ER1/ER2 forms, and 24/7 hotline `(02) 866-225-88`).
- **Scope Boundary:** Front-end interactive prototype only; no real government backend database. Keep the **Transparency** tab disclosures linked directly to `https://www.philhealth.gov.ph/`.
