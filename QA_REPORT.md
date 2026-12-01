# Quality Assurance & Design Consistency Report

**Project:** PhilHealth Online Redesign (`94875c2` Design System + `PhilHealth.pdf` Pages Integration)  
**Build & Typecheck:** `npx.cmd tsc --noEmit` & `npm.cmd run build` (`tsc -b && vite build`): **PASS** (exit code `0`, 85 modules built).  
**Console Errors:** `0` across all 14 routes tested in headless Microsoft Edge (`navShiftPx: 0`).

---

## 1. Logo Verification Summary (Official Assets + All 28 Collecting Partners)

All brand, affiliation, seal, and partner logo assets are cataloged with exact native pixel dimensions and source URLs in `ASSET_MANIFEST.md` and `src/data/collectingPartners.json`.

### Core & Institutional Logos
- **PhilHealth Official Logo (`assets/logos/philhealth-official-logo.png`, `4000x1464`)**: Unmodified, rendered with clear space on `#FFFFFF` in `SiteHeader`, `SiteFooter`, and `AboutUsPage`.
- **Bagong Pilipinas Logo (`assets/logos/bagong-pilipinas-logo.png`, `90x86`)**: Unmodified, rendered in `SiteFooter` beside PhilHealth logo.
- **Affiliations (`affiliation-issa.jpg`, `affiliation-assa.jpg`, `affiliation-philssa.jpg`)**: All 3 official `50x50` seals verified against `https://www.philhealth.gov.ph/about_us/` with spelled-out names:
  - **ISSA**: International Social Security Association
  - **ASSA**: ASEAN Social Security Association
  - **PhilSSA**: Philippine Social Security Association
- **Home Official Seals (4)**: Freedom of Information (`foi.gov.ph/agencies/ph/`), Philippine Transparency Seal (`philhealth.gov.ph/about_us/transparency/`), Corporate Governance Scorecard (`GOCC_Scorecard.pdf`), and NPC DPO/DPS Seal (`NPCSeal.jpg`), all downloaded directly from `https://www.philhealth.gov.ph/` and verified rendering (`naturalWidth > 0`).

### Collecting Partners (28 Total: 21 Over-the-Counter, 7 Online / Electronic)
- **21 entries** use verified institutional SVG/PNG logos (Land Bank of the Philippines reuses `landbank.png` for both #11 and #24; Union Bank of the Philippines reuses `unionbank.png` for both #21 and #26).
  - Note on **China Bank Savings, Inc.**: Official `cbs_logo.png` is white-on-transparent; paired with CBS's official `#B10000` red brand surface (`logoSurface`) rather than modifying the logo file.
  - Note on **RCBC** and **BancNet**: Initial header/footer white-on-transparent files were caught by pixel inspection and replaced with colored official RCBC (`rcbc-logo-2.png`) and BancNet (`#ec2c2e` `BancNet_logo.svg`) marks.
  - Note on look-alikes: **Century Rural Bank, Inc.\*** (#4) and **Century Savings Bank Corporation** (#5), and **CIS Bayad Center, Inc.\*** (#8) and **Electronic Commerce Payments (ECPAY), Inc.\*** (#10) are stored and verified as distinct institutions.
- **1 entry** (**Local Government Units (selected LGUs only)**, #12) renders a generic 2px-stroke `GovernmentIcon` SVG (not a fabricated logo), per Section 7.
- **4 entries** (**Century Rural Bank, Inc.\*** #4, **Money Mall Rural Bank, Inc.** #13, **Rural Bank of Bambang (Nueva Vizcaya), Inc.** #17, **Rural Bank of Jose Panganiban (Camarines Norte), Inc.\*** #18) have no publicly accessible official digital logo online (`logo: null`) and render clean neutral text tiles with the institution's full name.

---

## 2. Official Content Verification & PDF-vs-Official Conflicts

Every figure, circular, phone number, and link was checked against `https://www.philhealth.gov.ph/`.

| Item | Verified Official Value / Source | Notes & PDF Conflicts Resolved |
| :--- | :--- | :--- |
| **Leptospirosis Package** | `₱63,000` (LEPT1), up to `₱411,000` (LEPT5), **PhilHealth Circular No. 2026-0008** (`PC2026-0008.pdf`, effective July 15, 2026) | Official PhilHealth banner (`moderate-to-severe-leptospirosis-package.png`) states `₱63,000 (dating ₱14,300)`. Quick View includes `₱63,000 (dating ₱14,300)` alongside the 2024 `₱21,450` 50% adjustment context and LEPT2–LEPT5 tiers (`₱170,000`, `₱230,000`, `₱325,000`, `₱411,000`). |
| **24-Hour Inpatient Admissions** | **PhilHealth Circular No. 2026-0013** (`PC-2026-0013.pdf`) | Verified official banner (`inpatient-admissions-of-less-than-24-hours.png`) and circular covering transfers or deaths under 24 hours. |
| **YAKAP & GAMOT** | 13 lab tests, 6 cancer screenings, up to `₱20,000/year`, 75 drug molecules, **PhilHealth Circular No. 2025-0017** (`PC2025-0017.pdf`) | Verified via `philhealth.gov.ph/yakap/` and official FAQ (`yakap-faqs-31-july-2025.pdf`). |
| **Outpatient Mental Health** | `₱9,000.00/year` (General), `₱16,000.00/year` (Specialty), age 10+ psychiatric / all ages neurologic (**Circular No. 2023-0018**) | Verified on `https://www.philhealth.gov.ph/benefits/`. |
| **Annual Report 2025 ("RISE 30")** | Published **September 24, 2026** (`AR2025_v1.pdf`) | Verified verbatim on `https://www.philhealth.gov.ph/about_us/`. |
| **2026 Omnibus IRR & Enabling Laws** | All 9 PDF links verified on `https://www.philhealth.gov.ph/about_us/` | Includes `2026-Omnibus-IRR.pdf`. |
| **Contact Block** | Hotline `(02) 866-225-88` (24/7); Smart `0998-857-2957`, `0968-865-4670`; Globe `0917-127-5987`, `0917-110-9812`; `actioncenter@philhealth.gov.ph`; Pasig address; Facebook `PhilHealthofficial`; X `@teamphilhealth` | Verified verbatim on `https://www.philhealth.gov.ph/about_us/`. |
| **Collecting Partners Grouping & Asterisk (`*`)** | Official `/partners/collecting/` groups Local Collections into Over-the-counter (`21`) and Online / Mobile App (`7`), plus Overseas Collections (`Bank of Commerce`, `DBP`, `Ventaja`). `*` = **Compliant to Pre-validation System** | **PDF Conflict Fixed:** Prototype's `Local Collection / Overseas Collection` grouping duplicated `Land Bank` and misclassified `Bank of Commerce`, `DBP`, and `Ventaja` solely under Overseas. Replaced with Section 7's official 28-entry list (`21` OTC + `7` Online) and verified `*` legend linking to `https://spagen.philhealth.gov.ph/`. |
| **Electronic Group Enrollment System (eGES)** | `https://www.philhealth.gov.ph/services/` links eGES Login to `20260417_EGROUP-DEACTIVATION-ADVISORY.pdf` | Official link used with an explicit April 17, 2026 advisory notice on the Online Services card (no `#` placeholder). |
| **Self-Earning vs OFW Dialog Overlap** | `https://www.philhealth.gov.ph/members/informal/member.php` lists Migrant Workers & Dual Citizens under Informal Economy | Kept official Informal Economy text verbatim on `Self-Earning Individuals or Professional Practitioners` and added a clear cross-reference to the dedicated `OFWs` (`Circular No. 2026-0011`) category. |
| **Downloads Page** | Built from `https://www.philhealth.gov.ph/downloads/` (19 verified PDFs with byte sizes from `HEAD` checks) | **Not in prototype:** Flagged per Section 6 (`Downloads` was absent from `PhilHealth.pdf`). |

---

## 3. Section 8 Prototype Typos & Layout Fixes Applied

| Prototype Issue | Fix Applied | Location |
| :--- | :--- | :--- |
| `"Conncect with us"` | Fixed to `"Connect with us:"` | `src/pages/AboutUsPage.tsx` |
| `"PRACTICIONERS"` | Fixed to `"Self-Earning Individuals or Professional Practitioners"` | `src/data/members.ts` |
| `"SUSTAINABLE RELATED GOAL-RELATED PACKAGES"` | Fixed to `"Sustainable Development Goal-Related Benefits"` | `src/data/benefits.ts` |
| YAKAP dialog titled `"OUTPATIENT BENEFIT PACKAGES"` | Fixed to `"Yaman ng Kalusugan Program (YAKAP)"` | `src/data/benefits.ts` |
| `"Retired (At least 60 years old with 120 months contribution"` | Fixed to `"Lifetime Members: retired, at least 60 years old, with 120 months of contributions"` | `src/data/members.ts` |
| `"themselve."` and stray `"."` in Senior Citizens | Fixed to `"themselves."` and removed stray period | `src/data/members.ts` |
| Missing spaces: `"(Aged 60 and Above)Individuals"`, `"PensionersIndividuals"`, etc. | Formatted as clean bold `<strong />` terms followed by colon and space | `src/data/members.ts`, `QuickViewModal.tsx` |
| Empty bullet in Kasambahay dialog | Removed empty bullet item | `src/data/members.ts` |
| `"Infant or Children under 21 years old"` | Fixed to `"Infants and Children Under 21 Years Old"` | `src/data/members.ts` |
| Centered bold laws list, long ALL CAPS titles, wide paragraph tracking, justified text, dense paragraphs | Left-aligned text, normal paragraph tracking, `65ch` max width, Title Case headings, labeled `<dl>` lists in Benefits modals, bold defined-term bullets in Members modals | `global.css`, `QuickViewModal.tsx`, `AboutUsPage.tsx`, `benefits.ts`, `members.ts` |
| Chatbot overlapping page buttons/text | Added `pb-24` on `<main>` and `pb-24 md:pb-5 md:pr-24` on footer bottom bar; locked chatbot files untouched | `App.tsx`, `SiteFooter.tsx` |

---

## 4. Accessibility & UX Verification

- **Contrast (`contrast-check.py`):**
  - `#FFFFFF` on `#00291C`: `15.74:1` (AAA Pass)
  - `#FFFFFF` on `#04442F`: `11.21:1` (AAA Pass)
  - `#DDF1E6` on `#04442F`: `9.50:1` (AAA Pass)
  - `#F8E21B` on `#04442F`: `8.48:1` (AAA Pass)
  - `#FFFFFF` on `#066A43`: `6.67:1` (AA/AAA Pass), used for primary emerald action-row hover/active/pill surfaces instead of `#08A568` (`3.19:1` Fail)
  - `#066A43` on `#FFFFFF`: `6.67:1` (AA/AAA Pass) / on `#F3F7F5`: `6.17:1` (AA Pass)
  - `#0B1F17` on `#F8E21B`: `12.99:1` (AAA Pass)
  - `#0B1F17` on `#FFFFFF`: `17.18:1` / on `#F3F7F5`: `15.90:1` (AAA Pass)
  - `#375247` on `#FFFFFF`: `8.54:1` / on `#F3F7F5`: `7.90:1` (AAA Pass)
  - `#5C786C` on `#FFFFFF`: `4.82:1` (AA Pass for input/control borders)
  - `#7A4F00` on `#FEF7E6`: `6.67:1` (AA Pass) & `#B42318` on `#FEF3F2`: `6.05:1` (AA Pass)
- **Keyboard, Focus & Screen Reader Semantics:**
  - `SkipLink` ("Skip to main content") targets `#main-content`.
  - Landmarks: `<header>`, `<nav aria-label="Primary Navigation">`, `<nav aria-label="Breadcrumb">`, `<main>`, `<footer>`.
  - Current nav item marked with gold underline AND `aria-current="page"`.
  - `EN | FIL` segmented control updates `<html lang="en">` / `<html lang="fil">` and persists in `localStorage`.
  - `QuickViewModal` verified in live browser: `role="dialog"`, `aria-modal="true"`, Tab focus trap, `Esc` closes modal, focus returns to triggering `See details` button, background scroll locked, internal scroll enabled without clipping.
  - Carousel defaults to paused (`isPlaying = false`), supports `Play`/`Pause`, keyboard-operable rectangular arrows, labeled dot bars, and mobile touch swipe.
  - All controls enforce `min-height: 44px` (`min-width: 44px` for icon buttons).
  - **200% Zoom & 320px Reflow:** Tested at `720px` CSS viewport with `deviceScaleFactor: 2` (`zoom200Overflow: false`) and at `320px` (`overflow: false`).

---

## 5. Responsive & Interactive Browser Verification

Verified in headless Microsoft Edge (`qa_verify.mjs`) against `vite preview` across **14 routes**:
- **Overflow Check (`scrollWidth <= innerWidth`):** Passed (`overflow: false`) on all 14 routes at `320px`, `360px`, `768px`, `1024px`, and `1440px`.
- **Broken Images (`naturalWidth === 0`):** `0` broken images across all 14 routes (including all 20 images on Home, 13 on About Us, and 29 on All 28 Collecting Partners).
- **Placeholder `#` Links:** `0` (`hashLinks === 0` on all 14 routes).
- **Live Click-Through Results:**
  - `EN -> FIL` toggle switched `<html lang>` to `fil` and persisted across navigation to `/benefits` (`"Mga Pakete ng Benepisyo ng PhilHealth"`).
  - Benefits `See details` opened `<dl>` labeled-field dialog (`"Outpatient Benefit Packages"`), closed on `Escape`, and returned focus to the trigger button.
  - Home Carousel `Next slide` advanced slide title and `Play` toggled `aria-pressed="true"`.
  - Collecting Partners All (`/partners/collecting/all`): rendered `28` items -> `Over-the-counter` tab filtered to `21` -> `Online / electronic` tab filtered to `7` -> search `"zzznomatch"` displayed `"No results"` empty state -> `Clear search` restored all `28` items.
  - Locked Ask Henry chatbot launcher opened `#ask-henry-dialog` and closed cleanly without interfering with page content.

---

## 6. Design Consistency Audit (Existing Reference vs New/Updated Pages)

### Side-by-Side Reference Screenshots (`docs/qa-screenshots/`)
Existing untouched reference page: **`Transparency`** (`transparency-360.png`, `transparency-768.png`, `transparency-1440.png`).

| Page | 360px Screenshot | 768px Screenshot | 1440px Screenshot |
| :--- | :--- | :--- | :--- |
| **Transparency (Existing Reference)** | `docs/qa-screenshots/transparency-360.png` | `docs/qa-screenshots/transparency-768.png` | `docs/qa-screenshots/transparency-1440.png` |
| **Home** | `docs/qa-screenshots/home-360.png` | `docs/qa-screenshots/home-768.png` | `docs/qa-screenshots/home-1440.png` |
| **About Us** | `docs/qa-screenshots/about-360.png` | `docs/qa-screenshots/about-768.png` | `docs/qa-screenshots/about-1440.png` |
| **Benefits** | `docs/qa-screenshots/benefits-360.png` | `docs/qa-screenshots/benefits-768.png` | `docs/qa-screenshots/benefits-1440.png` |
| **Members** | `docs/qa-screenshots/members-360.png` | `docs/qa-screenshots/members-768.png` | `docs/qa-screenshots/members-1440.png` |
| **Partners** | `docs/qa-screenshots/partners-360.png` | `docs/qa-screenshots/partners-768.png` | `docs/qa-screenshots/partners-1440.png` |
| **Collecting Partners (Preview)** | `docs/qa-screenshots/collecting-360.png` | `docs/qa-screenshots/collecting-768.png` | `docs/qa-screenshots/collecting-1440.png` |
| **Collecting Partners (All 28)** | `docs/qa-screenshots/collecting-all-360.png` | `docs/qa-screenshots/collecting-all-768.png` | `docs/qa-screenshots/collecting-all-1440.png` |
| **Online Services** | `docs/qa-screenshots/online-services-360.png` | `docs/qa-screenshots/online-services-768.png` | `docs/qa-screenshots/online-services-1440.png` |
| **Downloads** | `docs/qa-screenshots/downloads-360.png` | `docs/qa-screenshots/downloads-768.png` | `docs/qa-screenshots/downloads-1440.png` |

### Cohesion Checklist (`94875c2` Design System Applied Site-Wide)
- [x] **Header:** Restored verbatim from `94875c2` (`#00291C` bar, emblem mark, fixed equal-width `grid-cols-7` EN/FIL nav with `0.00px` shift, gold US/PH flag toggle, `Aa` font scale popover, emerald pill search, mobile menu drawer).
- [x] **Footer:** Matches `94875c2` (PhilHealth + Bagong Pilipinas logos, 4-item `ActionRowButton` social grid, full 24/7 hotline + clickable `tel:` Smart/Globe numbers, 2026 copyright, `pb-24 md:pr-24` chatbot clearance).
- [x] **Typography:** `Plus Jakarta Sans` headings + `Atkinson Hyperlegible` body across all pages; single `h1` per page; `A- | A | A+` scale propagates globally; normal paragraph letter-spacing and `65ch` prose measure.
- [x] **Spacing & Container:** Unified `max-w-[1200px]` page container, `px-4 sm:px-6 lg:px-8` gutters, `pb-24` bottom clearance.
- [x] **Buttons & Cards:** Zero `RectButton` boxes anywhere; every card uses tactile borderless `.card-elevated rounded-[24px]` / `rounded-[22px]` surfaces on `#F3F7F5` canvas with flush flat `ActionRowButton` / `ActionRowGroup` / `ActionRowStack` bottom bars (`0px` radius, hairline dividers, no capsules).
- [x] **Tabs:** Clean underline tab headers (`PartnersSubNav`, `DownloadsPage`, `CollectingPartnersAllPage`) matching `94875c2`.
- [x] **Chatbot & Preserved Components:** `AskHenryWidget.tsx`, `AskHenryDrawer.tsx`, `chatbotEngine.ts`, `TransparencyPage.tsx`, `StartWizard.tsx`, and `StatusNotice.tsx` have zero diff from `94875c2`.
- [x] **Icons & Images:** Consistent 2px stroke SVG icons (`Icons.tsx`) and unmodified official assets with explicit `width`/`height`.

### Intentional Deviations & Content Updates
1. **Color Contrast (`#066A43` vs `#08A568` / `#079A60`)**: `#FFFFFF` on `#08A568` measured `3.19:1` (WCAG AA fail); interactive emerald elements use `#066A43` (`6.67:1` Pass).
2. **Breadcrumbs (`Breadcrumbs.tsx`)**: Added accessible breadcrumb navigation inside `PageHeroBanner` across inner pages and Partner sub-routes for senior orientation across deeper routes (`/partners/collecting/all`).
3. **PDF Content & Official Assets**: Integrated all PDF sections, official banners/seals, `<dl>` labeled Benefits modals, Bold defined-term Members modals, and all 28 verified Collecting Partners (`21` OTC + `7` Online) inside `94875c2`'s cohesive card/action-row layout.

---

## 7. Items That Could Not Be Verified

1. **4 Localized Rural Bank Logos**: `Century Rural Bank, Inc.`, `Money Mall Rural Bank, Inc.`, `Rural Bank of Bambang (Nueva Vizcaya), Inc.`, and `Rural Bank of Jose Panganiban (Camarines Norte), Inc.` had no verified official digital brand assets publicly hosted online; neutral text tiles are displayed per policy.
2. **Lighthouse Mobile Scores**: Lighthouse CLI was not run in this environment; Performance/Accessibility scores are **not measured** by Lighthouse (WCAG contrast, overflow, keyboard/focus, alt text, image loading, and console error checks were measured directly via `contrast-check.py` and headless Edge CDP).
3. **Authentication-Gated Partner Portals**: External PhilHealth login portals (`memberinquiry.philhealth.gov.ph`, `eprs01.philhealth.gov.ph`, `cec.philhealth.gov.ph`, `ecrs.philhealth.gov.ph`, `ihcp.philhealth.gov.ph`, `partners.philhealth.gov.ph/portal`) require live institutional credentials and were verified at the destination URL level only.

---

## 8. Assumptions Made

1. **Locked Chatbot Exemption**: Per Section 1 ("behavior, look, position and content stay exactly as they are"), `AskHenryWidget.tsx`, `AskHenryDrawer.tsx`, and `chatbotEngine.ts` were left 100% unmodified, including internal circular/pill styling inside the chatbot itself.
2. **7-Tab Navigation**: Preserved the `Transparency` tab alongside the 6 PDF nav tabs in `SiteHeader` and `SiteFooter` per workspace `AGENTS.md` mandatory rule #2 ("Keep all 7 wireframe navigation tabs").
3. **English Translation of YAKAP Hero**: Provided an accurate plain-language English translation of the PDF's Filipino YAKAP hero description when the user selects `EN`, while displaying the exact Filipino copy when `FIL` is active.
4. **Collecting Partners Channel Counts**: Followed Section 7's exact 28-entry list (`21` over-the-counter, `7` online/electronic) as the canonical data model in `src/data/collectingPartners.json`, noting Overseas Collection availability (`Bank of Commerce`, `DBP`) in each institution's `note` field.
5. **Security Bank & BancNet Vector Marks**: Because `securitybank.com` returned HTTP 403 and `bancnet.com.ph` returned HTTP 307 to automated requests, official vector brand marks from `cdn.worldvectorlogo.com` (`security-bank.svg`) and Wikimedia Commons (`BancNet_logo.svg`) were used and documented in `ASSET_MANIFEST.md`.
