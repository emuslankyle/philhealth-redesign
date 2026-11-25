# PhilHealth Online Redesign: Project Plan & Component Map

**Course:** COMP 013: Human-Computer Interaction (Group 8: Bonito, Daigo, Decembrada, Emuslan, Lemoncito)
**Target Website:** `https://www.philhealth.gov.ph/`
**Target Persona:** Lola Assuncion (67 years old, Senior Citizen, poor eyesight, low digital literacy, Filipino reader, smartphone and desktop user)
**Design System Reference:** `design-system.md`

---

## 1. HCI Problem-to-Solution Matrix (From Proposal & Presentation)

| Documented HCI Problem | Usability Heuristic / Law | Planned Redesign Solution |
| :--- | :--- | :--- |
| 1. No Filipino version & text-only lists | User Control & Freedom; Recognition over Recall | Instant `ENGLISH \| FILIPINO` toggle in `UtilityBar` translating the entire UI; official bank logos with clear names underneath on `CollectingPartnersPage`. |
| 2. Non-working buttons & lost old layout | Consistency & Standards; Help & Documentation | Zero dead controls; unified 7-tab `SiteHeader`; restored Home shortcut pills (`NHDR`, `PhilHealth Steps Ease of Doing Business`, `Unclaimed Refunds`); `"Where should I start?"` guided wizard. |
| 3. Overcrowded center strip, wasted side margins & no Quick View | Progressive Disclosure; Aesthetic & Minimalist Design | Full-width responsive layout (`max-w-[1200px]`) with generous whitespace; in-place `QuickViewModal` across Benefits, Members, Partners, Online Services, Downloads, and About Us. |
| 4. Blocking mobile Click-to-Call/Chat widget | Fitts's Law; Error Prevention | Minimizable bottom-right pill on desktop and slim, minimizable bottom bar on mobile (with reserved scroll padding) opening the `AskHenryDrawer` 24/7 Action Center. |

---

## 2. Wireframe-to-Page Architecture Map

Every page maps directly to `docs/wireframes/` and the 7 navigation tabs in the header:

| Route | Wireframe Source | Page Content & Interactive Behavior |
| :--- | :--- | :--- |
| `/` | `HOME PAGE.png`, `iPhone 18 Pro Max - 1.png` | Untouched `philhealth-yakap-banner.png` hero (`fetchpriority="high"`), `"Where should I start?"` 3-step guided wizard, manual `InfoCarousel` (`< >` arrows + dots, no auto-advance), 2 Info Cards (Senior Citizen 60+ Guide & Facility/Eligibility Check), and 3 Bottom Shortcut Pills (`NHDR`, `PhilHealth Steps Ease of Doing Business`, `Unclaimed Refunds`). |
| `/about` | `ABOUT US.png` | MARIA Project 1960s history, institutional showcase, 3 untouched affiliation seals (`ISSA`, `ASSA`, `PhilSSA`), 7 clickable agency info pills opening Quick View modals, 24/7 hotline `(02) 866-225-88` + Smart/Globe numbers + callback schedule (`8 am - 8 pm`, 12 hours by 7 days) + `Citystate Centre, 709 Shaw Boulevard, Pasig City` address, `actioncenter@philhealth.gov.ph` + social buttons, 3 publication cards, 3 governance pills, and 2-column enabling laws list (`R.A. 7875`, `R.A. 9241`, `R.A. 10606`, `R.A. 11223`, `R.A. 11228`, `PROAC`, `2026 Omnibus IRR`). |
| `/benefits` | `BENEFITS.png` | 2-column grid of all 6 benefit packages: Inpatient Benefit Packages, Outpatient Benefit Packages, Z Benefits Packages for Catastrophic Illnesses, Sustainable Development Goal-Related Benefits, Outpatient Mental Health Services, and Yaman ng Kalusugan Program (YAKAP). Each card opens an in-place Quick View modal. |
| `/members` | `MEMBERS.png` | Direct Contributors (5 cards: Government & Private Employees, Self-Earning Individuals or Professional Practitioners, Lifetime Members, Kasambahay, Overseas Filipino Workers) and Indirect Contributors (6 cards: Indigents, 4Ps Beneficiaries, Senior Citizens highlighted with Warm Gold `#D49B2A` + `#15241D` badge, PWDs, Solo Parent, Infants & Children Under 21). Each card opens a Quick View modal, including Senior Citizen 60+ OSCA and PBEF steps under R.A. 10645. |
| `/partners` | `PARTNERS.png` | 2x2 Partner Grid: Healthcare Providers, Employers, Service Providers (each opening a Quick View modal), and Collecting Partners (navigates to `/partners/collecting`). |
| `/partners/collecting` | `Collecting Partners.png` | Breadcrumb back to Partners, Local Collections (4 official bank logo cards: LandBank of the Philippines, Bank One Savings Corporation, Camalig Bank Inc., Union Bank of the Philippines), and Overseas Collections (3 official bank logo cards: Bank of Commerce, Development Bank of the Philippines, Ventaja International Corporation). Clicking any bank card opens a Quick View modal with step-by-step payment instructions. |
| `/online-services` | `ONLINE SERVICES.png` | Grouped into the 3 exact wireframe sections: **MEMBERSHIP** (Member Portal, Electronic Group Enrollment System), **CONTRIBUTION** (Electronic Premium Remittance System), and **COLLECTION** (Electronic Collection Reporting System, SPA Generator). Each card opens a Quick View guide plus official portal link. |
| `/downloads` | Header Tab (Wireframe Navigation) | Filterable official forms directory (`PMRF`, `CF-1`, `CF-2`, `ER1`, `ER2`, `YAKAP Selection Form`) with in-place Quick View form summaries and required attachments before linking to official PDFs. |
| `/transparency` | Header Tab (Wireframe Navigation) | Preserved per Group 8 project scope: clean, accessible directory of official Transparency Seal disclosures, Annual Procurement Plan, and Governance links pointing directly to `https://www.philhealth.gov.ph/`. |

---

## 3. Component Map & Planned Directory Structure

Stack: **Vite + React + TypeScript + Tailwind CSS** (front-end interactive prototype only, no backend database).

```text
philhealth-redesign/
├── public/
│   └── assets/                        # Exact unmodified copy of assets/logos/ and assets/images/
├── src/
│   ├── styles/
│   │   ├── tokens.css                 # CSS variables synced with design-system.md
│   │   └── global.css                 # Base a11y, focus-visible, tap targets, mobile-native rules
│   ├── context/
│   │   ├── LanguageContext.tsx        # 'en' | 'fil' state, localStorage persistence, updates <html lang>
│   │   ├── FontScaleContext.tsx       # 'compact' | 'default' | 'large' (A- | A | A+)
│   │   └── SupportContext.tsx         # Ask Henry drawer open/closed + minimized pill/bar state
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SkipLink.tsx           # Keyboard "Skip to main content" link
│   │   │   ├── UtilityBar.tsx         # Republic label, A-/A/A+, ENGLISH|FILIPINO, 24/7 Click to Call/Chat
│   │   │   ├── SiteHeader.tsx         # Untouched logos, 7 nav tabs, GlobalSearch, labeled Mobile Menu trigger
│   │   │   ├── MobileMenuDrawer.tsx   # Accessible mobile nav sheet (Escape + focus return, zero clipping)
│   │   │   └── SiteFooter.tsx         # Untouched logo, concise institutional info, hotline, social links
│   │   └── ui/
│   │       ├── QuickViewModal.tsx     # Compound modal (Backdrop, Header, Body, Footer), Escape + focus trap
│   │       ├── GlobalSearch.tsx       # Live search (>=16px input), categorized dropdown, Empty/No-results states
│   │       ├── InfoCarousel.tsx       # Manual < > 44x44px buttons + dots + slide counter
│   │       ├── StartWizard.tsx        # "Where should I start?" 3-step guided finder
│   │       ├── AskHenryWidget.tsx     # Minimizable desktop bottom-right pill + slim mobile bottom bar
│   │       ├── AskHenryDrawer.tsx     # 24/7 hotline tel: link, Smart/Globe copy buttons, callback form, FAQ topics
│   │       └── StatusNotice.tsx       # Accessible Empty / Loading / Error state notice (icon + text)
│   ├── data/
│   │   ├── types.ts                   # Bilingual string & entity interfaces
│   │   ├── i18n.ts                    # Shared UI chrome translations (EN / FIL)
│   │   ├── home.ts                    # Wizard steps, carousel slides, info cards, shortcut pills
│   │   ├── aboutUs.ts                 # MARIA history, 7 agency pills, hotlines, publications, laws
│   │   ├── benefits.ts                # All 6 benefit packages + Quick View details
│   │   ├── members.ts                 # Direct (5) + Indirect (6) categories + Senior 60+ OSCA/PBEF steps
│   │   ├── partners.ts                # 4 partner groups + 7 Collecting Partner banks & payment steps
│   │   ├── onlineServices.ts          # Membership, Contribution, Collection portals
│   │   ├── downloads.ts               # PMRF, CF-1, CF-2, ER1, ER2, YAKAP Selection Form
│   │   ├── transparency.ts            # Official philhealth.gov.ph transparency disclosure links
│   │   └── searchIndex.ts             # Unified bilingual search index across all sections
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AboutUsPage.tsx
│   │   ├── BenefitsPage.tsx
│   │   ├── MembersPage.tsx
│   │   ├── PartnersPage.tsx
│   │   ├── CollectingPartnersPage.tsx
│   │   ├── OnlineServicesPage.tsx
│   │   ├── DownloadsPage.tsx
│   │   └── TransparencyPage.tsx
│   ├── App.tsx
│   └── main.tsx
├── design-system.md
└── project-plan.md
```

---

## 4. Phased Execution & Verification Plan

1. **Phase 1 (Current): Design Tokens & Plan Lock**
   - Confirm `design-system.md` tokens, verified WCAG AA/AAA contrast ratios, asset registry, and component map with the user before writing app code.
2. **Phase 2 (Next, upon confirmation): Full Desktop + Mobile Web App Build**
   - Scaffold Vite + React + TypeScript + Tailwind CSS project, copy untouched official assets to `public/assets/`, implement contexts, layout shell, all 9 pages, Quick View modals, guided wizard, live search, and the non-blocking Ask Henry 24/7 Action Center.
3. **Phase 3: Autonomous Self-QA & Polish Loop**
   - Run TypeScript and production build checks (`tsc` + `vite build`).
   - Verify desktop (`1440px`) and mobile (`390px`) layouts, zero horizontal overflow, 200% zoom reflow, `A-/A/A+` scaling, `EN/FIL` completeness, keyboard navigation (`Tab`, `Enter`, `Escape`), and click-through of every control.
   - Complete the antislop Delivery Gate PASS/FAIL report.
