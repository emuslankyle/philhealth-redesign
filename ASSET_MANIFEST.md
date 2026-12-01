# Asset Manifest: PhilHealth Online Redesign

Every logo, banner, card visual, publication cover, government seal, and collecting partner asset is mirrored in both `public/assets/` (served at runtime by Vite) and `assets/` (deliverable directory). Existing official logos in `assets/logos/` and `assets/images/philhealth-yakap-banner.png` were kept completely unmodified.

---

## 1. Core Brand, Affiliations & Support Assets (`assets/logos/` & `assets/images/`)

| File | Native Size | Source URL | Usage Note | Verified |
| :--- | :--- | :--- | :--- | :--- |
| `assets/logos/philhealth-official-logo.png` | `4000x1464` | `https://www.philhealth.gov.ph/images/philhealth-official-logo.png` | Site header (full logo on white tile), footer, About Us institutional card | Y |
| `assets/logos/bagong-pilipinas-logo.png` | `90x86` | `https://www.philhealth.gov.ph/` (existing verified workspace asset) | Site footer paired beside PhilHealth logo | Y |
| `assets/logos/philhealth-bagong-pilipinas-header.png` | `330x100` | `https://www.philhealth.gov.ph/images/ph_logobb.png` (existing verified workspace asset) | Preserved untouched in `assets/logos/` | Y |
| `assets/logos/affiliation-issa.jpg` | `50x50` | `https://www.philhealth.gov.ph/about_us/images/issa.jpg` | About Us affiliation seal (International Social Security Association) | Y |
| `assets/logos/affiliation-assa.jpg` | `50x50` | `https://www.philhealth.gov.ph/about_us/images/assa.jpg` | About Us affiliation seal (ASEAN Social Security Association) | Y |
| `assets/logos/affiliation-philssa.jpg` | `50x50` | `https://www.philhealth.gov.ph/about_us/images/philssa.jpg` | About Us affiliation seal (Philippine Social Security Association) | Y |
| `assets/logos/ask-henry-click-to-call.png` | `1973x876` | `https://www.philhealth.gov.ph/images/click-to-contact-chatbot.png` | Locked Ask Henry chatbot launcher & drawer header (untouched) | Y |
| `assets/images/philhealth-yakap-banner.png` | `821x449` | `https://www.philhealth.gov.ph/images/philhealth-yakap-homepage.png` | Home hero visual (`fetchpriority="high"`) | Y |

---

## 2. Home Banners, Cards, Publications & Official Seals (`assets/images/` & `assets/seals/`)

| File | Native Size | Source URL | Usage Note | Verified |
| :--- | :--- | :--- | :--- | :--- |
| `assets/images/banner-24-oras.png` | `821x449` | `https://www.philhealth.gov.ph/images/inpatient-admissions-of-less-than-24-hours.png` | Home Featured Carousel slide 1 (Circular No. 2026-0013) | Y |
| `assets/images/banner-31st-anniversary.png` | `821x449` | `https://www.philhealth.gov.ph/images/philhealth-31st-anniversary.png` | Home Featured Carousel slide 2 (PhilHealth @ 31, 2026) | Y |
| `assets/images/banner-leptospirosis.png` | `821x449` | `https://www.philhealth.gov.ph/images/moderate-to-severe-leptospirosis-package.png` | Home Featured Carousel slide 3 (`₱63,000`, `dating ₱14,300`) | Y |
| `assets/images/card-directory.png` | `640x348` | `https://www.philhealth.gov.ph/images/philhealth-office-directory.png` | Home Quick-Access Card 1 (PhilHealth Directory) | Y |
| `assets/images/card-member-portal.png` | `640x348` | `https://www.philhealth.gov.ph/images/philhealth-member-portal.png` | Home Quick-Access Card 2 (PhilHealth Member Portal) | Y |
| `assets/images/card-emr.png` | `640x348` | `https://www.philhealth.gov.ph/images/electronic-medical-record-service-provider.png` | Home Partner Card 1 (EMR Service Providers) | Y |
| `assets/images/card-hmo-phi.png` | `640x348` | `https://www.philhealth.gov.ph/images/hmo_phi.png` | Home Partner Card 2 (PhilHealth-HMO/PHI Benefit Complementation) | Y |
| `assets/images/banner-nhdr.png` | `530x200` | `https://www.philhealth.gov.ph/images/national-health-data-repository.png` | Home Banner Row: NHDR | Y |
| `assets/images/banner-eodb.png` | `530x200` | `https://www.philhealth.gov.ph/images/ease-of-doing-business.png` | Home Banner Row: PhilHealth Steps (Ease of Doing Business) | Y |
| `assets/images/banner-unclaimed-refunds.png` | `530x200` | `https://www.philhealth.gov.ph/images/philhealth-unclaimed-refunds.png` | Home Banner Row: Unclaimed Refunds ("Check the list now") | Y |
| `assets/images/banner-gad.png` | `530x200` | `https://www.philhealth.gov.ph/images/gender-and-development.png` | Home Banner Row: Gender and Development (GAD) | Y |
| `assets/images/pub-studies.png` | `770x1089` | `https://www.philhealth.gov.ph/about_us/studies/images/studies_v1.png` | About Us Publication Card 1 (PhilHealth STUDIES) | Y |
| `assets/images/pub-strategic-plan.png` | `128x179` | `https://www.philhealth.gov.ph/about_us/images/sp.png` | About Us Publication Card 2 (Strategic Plan 2021-2023) | Y |
| `assets/images/pub-annual-report-2025.jpg` | `136x179` | `https://www.philhealth.gov.ph/about_us/images/ar2025.jpg` | About Us Publication Card 3 (Annual Report 2025 "RISE 30") | Y |
| `assets/seals/seal-foi.png` | `1080x1075` | `https://www.philhealth.gov.ph/images/freedom-of-information-logo.png` | Home Seal Row: Freedom of Information (`foi.gov.ph/agencies/ph/`) | Y |
| `assets/seals/seal-transparency.png` | `1080x1080` | `https://www.philhealth.gov.ph/images/philippine-transparency-seal.png` | Home Seal Row: Philippine Transparency Seal | Y |
| `assets/seals/seal-corporate-governance.png` | `1080x1080` | `https://www.philhealth.gov.ph/images/corporate-governance-logo.png` | Home Seal Row: Corporate Governance Scorecard | Y |
| `assets/seals/seal-npc.png` | `577x1080` | `https://www.philhealth.gov.ph/images/national-private-commission-seal.png` | Home Seal Row: DPO / DPS Registered (NPC Seal) | Y |

---

## 3. Collecting Partners (All 28 Entries in `src/data/collectingPartners.json`)

Land Bank of the Philippines (`landbank.png`) and Union Bank of the Philippines (`unionbank.png`) each appear twice (Over-the-counter and Online / electronic) and reuse a single logo file per institution.

| # | Display Name | Channel | File Path / Tile | Source URL | Usage Note | Verified |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Bank of Commerce* | Over-the-counter | `assets/partners/bank-of-commerce.png` | `https://www.philhealth.gov.ph/` (existing verified workspace asset) | Collecting Partners preview & full list; `*` pre-validation | Y |
| 2 | Bank One Savings Corporation* | Over-the-counter | `assets/partners/bank-one-savings.png` | `https://www.philhealth.gov.ph/` (existing verified workspace asset) | Collecting Partners preview & full list; `*` pre-validation | Y |
| 3 | Camalig Bank Inc. (A Rural Bank)* | Over-the-counter | `assets/partners/camalig-bank.png` | `https://www.philhealth.gov.ph/` (existing verified workspace asset) | Collecting Partners preview & full list; `*` pre-validation | Y |
| 4 | Century Rural Bank, Inc.* | Over-the-counter | Neutral text tile (`logo: null`) | N/A (no official public digital brand asset available online) | Neutral tile displays full institution name; `*` pre-validation | N (no public logo) |
| 5 | Century Savings Bank Corporation | Over-the-counter | `assets/partners/century-savings-bank.png` | `https://centurysavingsbank.com.ph/app/uploads/2025/03/Logo-V1-1.png` | Collecting Partners preview & full list (distinct from Century Rural Bank) | Y |
| 6 | China Bank Savings, Inc. | Over-the-counter | `assets/partners/china-bank-savings.png` | `https://www.cbs.com.ph/assets/images/cbs_logo.png` | White official CBS logo displayed on official `#B10000` CBS red tile | Y |
| 7 | Citystate Savings Bank, Inc. | Over-the-counter | `assets/partners/citystate-savings-bank.png` | `https://www.citystatesavings.com/images/logo/CSBank-1000_trim.png` | Full list over-the-counter partner | Y |
| 8 | CIS Bayad Center, Inc.* | Over-the-counter | `assets/partners/cis-bayad-center.svg` | `https://www.bayad.com/src/images/bayad-menu-logo.svg` | Official Bayad (CIS Bayad Center) SVG wordmark; `*` pre-validation | Y |
| 9 | Development Bank of the Philippines | Over-the-counter | `assets/partners/dbp.png` | `https://www.philhealth.gov.ph/` (existing verified workspace asset) | Full list over-the-counter partner | Y |
| 10 | Electronic Commerce Payments (ECPAY), Inc.* | Over-the-counter | `assets/partners/ecpay.png` | `https://www.ecpay.com.ph/sites/default/files/ecpay%20logo_1.png` | Full list over-the-counter partner (distinct from Bayad); `*` pre-validation | Y |
| 11 | Land Bank of the Philippines | Over-the-counter | `assets/partners/landbank.png` | `https://www.philhealth.gov.ph/` (existing verified workspace asset) | Full list over-the-counter partner (shared file with #24) | Y |
| 12 | Local Government Units (selected LGUs only) | Over-the-counter | Generic `GovernmentIcon` SVG | Built-in civic building icon (`src/components/ui/Icons.tsx`) | Generic government icon per specification (not a logo) | Y |
| 13 | Money Mall Rural Bank, Inc. | Over-the-counter | Neutral text tile (`logo: null`) | N/A (localized rural bank; no official public digital logo available) | Neutral tile displays full institution name | N (no public logo) |
| 14 | Penbank, Inc. (A Private Development Bank)* | Over-the-counter | `assets/partners/penbank.png` | `https://penbank.com.ph/wp-content/uploads/2018/03/logo.png` | Full list over-the-counter partner; `*` pre-validation | Y |
| 15 | Philippine Business Bank, Inc., A Savings Bank* | Over-the-counter | `assets/partners/philippine-business-bank.png` | `https://d2757667e6zxmo.cloudfront.net/strapi-prod-assets/PBB_new_logo_png%201.png` (linked from `https://www.pbb.com.ph/`) | Full list over-the-counter partner; `*` pre-validation | Y |
| 16 | Rizal Commercial Banking Corporation* | Over-the-counter | `assets/partners/rcbc.png` | `https://www.rcbc.com/uploads/media/rcbc-logo-2.png` | Full list over-the-counter partner (colored RCBC logo); `*` pre-validation | Y |
| 17 | Rural Bank of Bambang (Nueva Vizcaya), Inc. | Over-the-counter | Neutral text tile (`logo: null`) | N/A (localized rural bank; no official public digital logo available) | Neutral tile displays full institution name | N (no public logo) |
| 18 | Rural Bank of Jose Panganiban (Camarines Norte), Inc.* | Over-the-counter | Neutral text tile (`logo: null`) | N/A (localized rural bank; no official public digital logo available) | Neutral tile displays full institution name; `*` pre-validation | N (no public logo) |
| 19 | SM Mart, Inc.* | Over-the-counter | `assets/partners/sm-mart.png` | `https://smstore.com/wp-content/uploads/2023/12/sm-logo.png` | Full list over-the-counter partner (SM Store/SM Mart); `*` pre-validation | Y |
| 20 | UCPB Savings Bank* | Over-the-counter | `assets/partners/ucpb-savings-bank.png` | `https://www.ucpbsavings.com/wp-content/uploads/2025/01/main-logo-1.png` | Full list over-the-counter partner; `*` pre-validation | Y |
| 21 | Union Bank of the Philippines | Over-the-counter | `assets/partners/unionbank.png` | `https://www.philhealth.gov.ph/` (existing verified workspace asset) | Full list over-the-counter partner (shared file with #26) | Y |
| 22 | Bank of the Philippine Islands (via Bizlink) | Online / electronic | `assets/partners/bpi.svg` | `https://www.bpi.com.ph/content/dam/bpi/main-navigation/BPI_RT__96x42_header_rev.svg` | Official BPI SVG logo; Online Collection Scheme | Y |
| 23 | MYEG Philippines, Inc. | Online / electronic | `assets/partners/myeg.png` | `https://portal-assets.myeg.ph/portal/filesseo20211113_062056_370895sEoedFKCz.png` (from `https://www.myeg.ph/`) | Official MYEG Philippines logo; Online Collection Scheme | Y |
| 24 | Land Bank of the Philippines (via EPS) | Online / electronic | `assets/partners/landbank.png` | `https://www.philhealth.gov.ph/` (reused from #11) | Reuses verified `landbank.png`; Online Collection Scheme | Y |
| 25 | Security Bank Corporation (via Digibanker) | Online / electronic | `assets/partners/security-bank.svg` | `https://cdn.worldvectorlogo.com/logos/security-bank.svg` | Vector Security Bank logo (direct `securitybank.com` blocked automated fetch with HTTP 403); Online Collection Scheme | Y (third-party vector mirror of official logo) |
| 26 | Union Bank of the Philippines (via OneHUB) | Online / electronic | `assets/partners/unionbank.png` | `https://www.philhealth.gov.ph/` (reused from #21) | Reuses verified `unionbank.png`; Online Collection Scheme | Y |
| 27 | BancNet Inc. (via e-Gov facility) | Online / electronic | `assets/partners/bancnet.svg` | `https://upload.wikimedia.org/wikipedia/commons/5/57/BancNet_logo.svg` | Vector BancNet logo (`#ec2c2e` official mark; `bancnet.com.ph` returned HTTP 307 redirect); Online Collection Scheme | Y (Wikimedia Commons official mark) |
| 28 | G-Xchange, Inc. (GCash) | Online / electronic | `assets/partners/gcash.svg` | `https://cdn.prod.website-files.com/6385b55675a0bd614777a5c1/6474928322d48888f6c8cfe5_biz-gcash-logo.svg` (from `https://www.gcash.com/`) | Official GCash SVG logo; Mobile App / Online collection | Y |
