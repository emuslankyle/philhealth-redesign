# PhilHealth Online Redesign — Google Antigravity Workflow & Setup Handbook (Reviewed)

**Course:** COMP 013 — Human-Computer Interaction (Group 8: Bonito, Daigo, Decembrada, Emuslan, Lemoncito)  
**Target Site:** [PhilHealth Official Website](https://www.philhealth.gov.ph/)  
**Primary Persona:** Lola Assuncion (67 years old, Senior Citizen, poor eyesight, low digital literacy, Filipino reader, smartphone & desktop user)

---

## 1. Refined Project Objectives & Scope

Before running prompts in Google Antigravity, lock these exact objectives so your prototype matches what your professor expects from your proposal, presentation, and wireframes:

* **Goal:** Rebuild the front-end experience of [philhealth.gov.ph](https://www.philhealth.gov.ph/) as a clean, mobile-friendly web application that solves the four usability issues documented in your HCI paper.
* **Four Required HCI Fixes:**
  1. **Language & Recognition:** Instant **English / Filipino** toggle in the top utility bar, plus recognizable **official bank logos** with names underneath on the Collecting Partners page (Recognition over recall).
  2. **Working Controls & Unified Layout:** Zero dead buttons or broken shortcuts; keep all 7 wireframe tabs (**About Us, Benefits, Members, Partners, Online Services, Downloads, Transparency**) plus direct Home shortcuts (**NHDR, Ease of Doing Business, Unclaimed Refunds**).
  3. **No Crowding & In-Place Quick View:** Replace narrow text columns and blind PDF downloads with clean responsive cards and **Quick View** pop-ups (Progressive disclosure).
  4. **Non-Blocking 24/7 Support:** Replace the giant blocking mobile chat popup with a compact bottom-right pill on desktop and a slim, minimizable bottom bar on phones (Fitts's Law).
* **Brand & Visual Rules:**
  * Keep PhilHealth's **original logos untouched** (PhilHealth logo, Bagong Pilipinas logo, ISSA/ASSA/PhilSSA affiliation seals, Ask Henry / Click-to-Call icon, and official partner bank logos).
  * **Dimmed-down green palette:** Use calm, grounded forest green (`#1D5B42` primary, `#164834` deep hover, `#E2EDE7` soft tint) with warm gold (`#D49B2A`) accents instead of harsh lime or overly light green.
  * **High contrast & senior readability:** Dark charcoal text (`#15241D`), generous tap targets (`>= 44px`), and an `A- / A / A+` text-size toggle. Never put white text on `#D49B2A` gold (pair `#D49B2A` with `#15241D` dark text to pass WCAG AA/AAA).
* **Recommended Stack:** Vite + React + TypeScript + Tailwind CSS (matches the installed React/Web design skills).
* **Scope Boundary (From Your PPT):** Front-end interactive prototype only; no real government backend database; keep the official **Transparency** disclosures linked directly to [philhealth.gov.ph](https://www.philhealth.gov.ph/).

---

## 2. Curated Antigravity Skills (Installed in `.agents/skills/`)

Instead of bulk-installing all 36+ skills across the 4 repositories (which pulls in irrelevant or conflicting skills like `write-swift`, `animate-expo`, and `choreograph`), this workspace installs **13 curated, non-conflicting skills** using `--skill`:

| Source Repo | Installed Skills | Purpose for PhilHealth Redesign |
| :--- | :--- | :--- |
| `pbakaus/impeccable` | `impeccable` | Core UI critique, polish, hierarchy, and `design-system.md` tokens. |
| `miqdadbadjuber/anti-slop` | `antislop`, `antislop-human`, `antislop-copywriting`, `antislop-layoutmobile`, `antislop-ui` | Eliminates generic AI card clutter; enforces WCAG contrast, accessible copy, and clean mobile reflow. |
| `vercel-labs/agent-skills` | `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns` | Web accessibility/UI audit and clean, maintainable React component architecture. |
| `emilkowalski/skills` | `emil-design-eng`, `mobile-native`, `remove-animations`, `break-ui` | Crisp desktop/mobile touch polish, subtracting distracting motion for seniors, and worst-case stress testing. |

### Windows Setup Note
On Windows with PowerShell execution policies enabled, run `npx.cmd` instead of `npx`:

```powershell
npx.cmd --yes skills add pbakaus/impeccable --skill impeccable -a antigravity -y --copy
npx.cmd --yes skills add miqdadbadjuber/anti-slop --skill antislop antislop-human antislop-copywriting antislop-layoutmobile antislop-ui -a antigravity -y --copy
npx.cmd --yes skills add vercel-labs/agent-skills --skill web-design-guidelines vercel-react-best-practices vercel-composition-patterns -a antigravity -y --copy
npx.cmd --yes skills add emilkowalski/skills --skill emil-design-eng mobile-native remove-animations break-ui -a antigravity -y --copy
```

---

## 3. Phase-by-Phase Antigravity Prompts

Run these phases **in order** after opening `philhealth-redesign` as your active workspace in Antigravity.

### Phase 1: Project Lock & Design System Setup
```text
Review all files in docs/ (HCI_Proposal.pdf, GROUP_8_HCI_PPT.pdf, and all wireframes in docs/wireframes/) and all official logos in assets/logos/ and assets/images/.
Using our active design skills and AGENTS.md, create a clean project plan and design tokens file (design-system.md) with these strict rules:
1. Keep every original logo from assets/logos/ untouched (PhilHealth, Bagong Pilipinas, ISSA, ASSA, PhilSSA, Ask Henry support icon, and all 7 Collecting Partner bank logos).
2. Color palette: Dimmed-down calm PhilHealth forest green (#1D5B42 primary, #164834 dark hover, #E2EDE7 soft surface), warm gold accent (#D49B2A paired only with dark #15241D text), off-white canvas (#F6F8F7), and high-contrast charcoal text (#15241D) meeting WCAG AA/AAA for senior citizens.
3. No Lorem Ipsum anywhere—use accurate PhilHealth content (YAKAP, Inpatient/Outpatient/Z-Benefits, Senior Citizen 60+ OSCA/PBEF steps, Online Services, PMRF/CF-1/CF-2/ER1/ER2 forms, and 24/7 hotline (02) 866-225-88).
4. Keep motion subtle and calm so it never distracts elderly users.
Do not write the full app yet—confirm the design tokens and component map first.
```

### Phase 2: Full Desktop + Mobile Web App Build
```text
Now build the complete responsive PhilHealth Online Redesign web application (Vite + React + TypeScript + Tailwind CSS) matching every wireframe in docs/wireframes/ and our design-system.md:
- Top Utility Bar: Republic of the Philippines label, A-/A/A+ font size toggle for seniors, instant ENGLISH | FILIPINO toggle that translates the entire UI, and 24/7 Click to Call/Chat button.
- Header: Official PhilHealth + Bagong Pilipinas logos, all 7 working nav tabs (About Us, Benefits, Members, Partners, Online Services, Downloads, Transparency), live Search Bar with instant results dropdown, and a clean mobile hamburger menu matching the iPhone wireframe.
- Home Page: Official PhilHealth YAKAP hero banner + "Where should I start?" step-by-step guided wizard, working carousel (< > arrows + dots), 2 Info cards, and 3 bottom shortcut pills (NHDR, PhilHealth Steps Ease of Doing Business, Unclaimed Refunds).
- About Us: MARIA Project history, 3 official Affiliation logos (ISSA, ASSA, PhilSSA), 7 clickable agency info pills, 24/7 hotlines + Pasig City address, 3 publication cards, and enabling laws list.
- Benefits: 2-column grid of all 6 packages, each opening an in-place Quick View modal (no full-page reload).
- Members: Direct Contributors (5 cards) + Indirect Contributors (6 cards, highlighting Senior Citizens), each with working Quick View modals.
- Partners & Collecting Partners: 2x2 partner grid where clicking Collecting Partners opens Local Collections (4 bank logo cards) and Overseas Collections (3 bank logo cards), each clickable for payment steps.
- Online Services: Grouped into MEMBERSHIP, CONTRIBUTION, and COLLECTION exactly like the wireframe, all clickable.
- Downloads: Official forms (PMRF, CF-1, CF-2, ER1, ER2, YAKAP Selection Form) with Quick View previews before PDF links.
- Transparency: Preserved per project scope with clean official links to philhealth.gov.ph.
- Support Widget: Compact minimizable bottom-right pill on desktop and a slim, non-blocking pinned bottom bar on mobile opening the interactive "Ask Henry 24/7 Action Center" drawer.
```

### Phase 3: Autonomous Self-QA & Polish Loop
```text
Run a full autonomous QA pass on the web app at both desktop (1440px) and mobile (390px) viewports:
1. Click every navigation tab, Quick View button, carousel arrow, search result, "Where should I start?" wizard step, Collecting Partner bank logo, and EN/FIL language toggle. Fix any dead button, missing translation, or console error.
2. Verify mobile layout (390px): zero horizontal scroll, hamburger menu does not clip text, and the slim bottom support bar never blocks reading or tapping buttons (and can be minimized).
3. Verify visual polish using our active design skills: check that the green stays dimmed and calm (#1D5B42), contrast passes WCAG AA/AAA, all original logos load crisply without stretching, and zero Lorem Ipsum remains.
4. Fix every issue found, re-verify, and report a short pass/fail checklist.
```
