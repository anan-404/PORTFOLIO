# Project Audit — Anand Gupta Portfolio (`D:\PORTFOLIO`)

> **Audit Date:** December 2, 2026  
> **Scope:** Read-only full workspace audit (no source files modified).  
> **Note on Git Sync:** Local workspace changes have **not** been committed or pushed to `origin/main` (`https://github.com/anan-404/PORTFOLIO.git`). Live deployments connected to GitHub currently serve commit `ea68234`.

---

## 1. Folder & File Tree

*(Excludes `node_modules/`, `.git/`, and `dist/`)*

```text
D:\PORTFOLIO\
├── .env.example
├── .gitignore
├── bun.lock
├── index.html
├── metadata.json
├── package-lock.json
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public\
│   ├── anand_about_photo.png
│   ├── anand_portrait_bw.jpg
│   ├── frame_50.png
│   ├── logo-a.png
│   ├── sb_1.png
│   ├── sb_2.png
│   ├── sb_3.png
│   ├── cursors\
│   │   ├── cursor-default.png
│   │   └── cursor-pointer.png
│   └── assets\
│       ├── anand_about_mountain.jpg
│       ├── anand_about_photo.png
│       ├── anand_portrait_bw.jpg
│       ├── logo-a.png
│       └── aistudio\
│           ├── 1_0bdf43b5.png
│           ├── 8_4837ecfc.jpg
│           ├── 9_84f32c3f.jpg
│           ├── 10_e6cdcac3.jpg
│           ├── 11_91c23caf.jpg
│           ├── 14_396645cf.jpg
│           ├── 16_2eab8335.jpg
│           ├── ADOBE_964972ba.png
│           ├── IMG_1832_Original_e9fa9fd8.JPG
│           ├── jwfromsb_ssspin.io_1794412193_a29a5f44.mp4
│           ├── Nom_d_Hydrating_Face_Mist_Copyfolio_6724b518.png
│           ├── ppp_bd0a7d21.png
│           ├── reel_cover_a3a5ee3f.png
│           ├── roman-5_bd0ba1b1.png
│           ├── roman-6_e352e07a.png
│           ├── roman-7_d1890a33.png
│           ├── roman-10_dd6a664f.png
│           ├── roman-campaign_d9cdf8aa.png
│           ├── roman-carousel_b890b2e5.png
│           ├── roman-carousel_... (see roman-carousel_b890b2e5.png)
│           ├── roman-cyclops_e983df60.png
│           ├── roman-editorial_d3d795b1.png
│           ├── roman-social_a9ff17a2.png
│           ├── roman-xii-awareness-growth.jpg
│           ├── roman-xii-organic-reach.jpg
│           ├── roman-xii-styling-formats.jpg
│           ├── Screenshot_2026-11-11_193939_086b065d.png
│           ├── Screenshot_2026-11-11_195724_3660a59b.png
│           ├── Screenshot_2026-11-11_211311_5a726cdd.png
│           ├── Untitled_32bd9e84.png
│           ├── UX_Copywriting__Guiding_Every_Click_18391b55.png
│           ├── Vee_Group_100_26441177.png
│           └── Website_Copy_That_Converts_f3ca1d4e.png
└── src\
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets\
    │   └── images\
    │       ├── casestudy_museum_archive_1794399899590.jpg
    │       ├── casestudy_spatial_audio_1794399898751.jpg
    │       ├── casestudy_strata_finance_1794399898984.jpg
    │       └── hero_editorial_workspace_1794399898402.jpg
    ├── components\
    │   ├── AboutPhilosophy.tsx
    │   ├── ArticleReadingView.tsx
    │   ├── AssetLightboxModal.tsx
    │   ├── CaseStudyCard.tsx              (unused)
    │   ├── CaseStudyDetail.tsx            (unused)
    │   ├── ContactSection.tsx
    │   ├── CredentialLogos.tsx
    │   ├── CredentialsSection.tsx
    │   ├── CustomCursor.tsx
    │   ├── FieldNotesSection.tsx
    │   ├── Footer.tsx
    │   ├── Hero.tsx
    │   ├── InteractiveBeforeAfter.tsx
    │   ├── KineticScrollText.tsx
    │   ├── KonversaCaseStudyView.tsx
    │   ├── MediaViewerModal.tsx
    │   ├── MethodologyExplorer.tsx        (unused)
    │   ├── Navbar.tsx
    │   ├── ProjectCaseStudyView.tsx
    │   ├── SelectedWorkSection.tsx
    │   ├── ShreeCaseStudyView.tsx
    │   ├── SmokedGlassAssetCard.tsx
    │   ├── SocialIcons.tsx
    │   ├── StrategyVaultModal.tsx
    │   ├── StrategyVaultSection.tsx
    │   └── WritingStudioView.tsx
    ├── config\
    │   ├── admin.ts
    │   └── social.ts
    ├── data\
    │   ├── articles.ts
    │   ├── caseStudies.ts                 (legacy)
    │   ├── credentials.ts
    │   ├── patterns.ts
    │   └── projects.ts
    ├── types\
    │   └── index.ts
    └── utils\
        ├── logic.test.ts
        └── logic.ts
```

---

## 2. Section-by-Section Site Breakdown

| Section / View | Controlling Files | Responsibilities & Key Behavior |
| :--- | :--- | :--- |
| **App Shell, Routing & Smooth Scroll** | `src/App.tsx`, `src/main.tsx`, `index.html` | Initializes `Lenis` inertia scrolling, manages route state (`/`, `/work/:slug`, `/writing/:slug`, `/studio`), persists Studio-edited articles in `localStorage` (`anand_field_notes`), locks theme to light/Cream Vanilla (`darkMode = false`), mounts `CustomCursor`. |
| **Custom Cursor** | `src/components/CustomCursor.tsx`, `src/index.css` | Desktop-only (`pointer: fine`) hardware-accelerated cursor rendered via React Portal (`z-[999999]`) with soft white outer aura and white inner core glow. |
| **Navigation** | `src/components/Navbar.tsx` | Fixed top navbar with engraved metallic `"A"` logo (`/logo-a.png`) featuring a 3D `rotateY` spin on hover (`spinAngle + 360`), nav links (`Work`, `Vault`, `Writing`, `About`, `Credentials`), plain-text `"Let's Connect"` CTA, and mobile drawer. |
| **Hero** | `src/components/Hero.tsx` | Sticky scroll-driven viewport (`useScroll` + `useTransform`) with rotating orbital rings, progress line, main H1 (*"Social Strategy Built For Brand Goals & Lasting Trust"*), plain-text `"LET'S CONNECT"` + `"View Work"` CTAs, and 3 interactive 3D-tilt workflow cards (`01`, `02`, `03`). |
| **Selected Work (Case Studies)** | `src/components/SelectedWorkSection.tsx`, `src/components/ProjectCaseStudyView.tsx`, `src/components/ShreeCaseStudyView.tsx`, `src/components/KonversaCaseStudyView.tsx`, `src/components/SmokedGlassAssetCard.tsx`, `src/components/AssetLightboxModal.tsx` | Balanced 2x2 desktop grid displaying the first 4 entries of `SELECTED_PROJECTS` (`01 Vee Group`, `02 The Trace`, `03 Roman XII`, `04 Shree — "Girl Economics"`). Clicking a card opens its dedicated detail view with narrative phases, deliverable bands (4:5 carousels, 9:16 reels, scripts, articles), and full-screen lightbox modal. |
| **Strategy Vault & Teardowns** | `src/components/StrategyVaultSection.tsx`, `src/components/StrategyVaultModal.tsx` | 3-column Bento grid for pre-execution account audits & playbooks (`Bookipi`, `Young Web Solutions`, `Konversa Global`). Clicking `"Inspect Playbook →"` opens a 3-tab interactive modal with diagnostic snapshots, funnel bars, accordions, scripts, and PDF download links. |
| **Writing / Field Notes** | `src/components/FieldNotesSection.tsx`, `src/components/ArticleReadingView.tsx`, `src/components/WritingStudioView.tsx` | Featured essay spotlight + recent articles grid powered by `FIELD_NOTES_ARTICLES` + `localStorage`. Clicking an essay opens `ArticleReadingView` with reading progress bar and pull quotes. Hidden `/studio` route provides local CRUD CMS (`WritingStudioView`). |
| **About & Thinking** | `src/components/AboutPhilosophy.tsx` | Sticky left column with kinetic H2 (*"Content with a purpose, a Personality, and something interesting to say."*) and tilted color portrait (`/assets/anand_about_mountain.jpg`), paired with bio copy, signature quote, and 3 thinking principles (`01`–`03`). |
| **Credentials Ribbon** | `src/components/CredentialsSection.tsx`, `src/components/CredentialLogos.tsx`, `src/data/credentials.ts` | Continuous left-to-right CSS marquee (`animate-marquee-ltr`) displaying 13+ curated certifications from Skill India/Reliance, HubSpot, upGrad, Google, OpenAI, Anthropic, LinkedIn Learning, etc. |
| **Contact** | `src/components/ContactSection.tsx`, `src/config/social.ts`, `src/components/SocialIcons.tsx` | Sticky editorial heading + direct WhatsApp (`https://wa.me/918796794107`) & email (`anan.convo@gmail.com`) links on the left; interactive inquiry form on the right. |
| **Footer** | `src/components/Footer.tsx` | Colophon footer with `/logo-a.png` monogram, social links (`instagram`, `whatsapp`, `linkedin`, `substack` from `src/config/social.ts`), and discreet hidden lock trigger to `/studio`. |

---

## 3. Portfolio Data, Copy, Asset Paths & Unused Code

### A. Case Studies (`src/data/projects.ts` — `SELECTED_PROJECTS`)
1. **`01` VEE GROUP** (`vee-group`) — `@veegrp • B2B Business Diagnostics`
   - **Metrics:** `+140%` Organic Reach, `+52%` Save & Share Rate, `3.1x` Inbound Inquiries
   - **Copy Highlights:** 42 monthly assets, ~1,982-company diagnostic repository, Sage + Ruler voice guardrails, `"The Success Trap"` 70s funnel script.
   - **Assets:** `/assets/aistudio/Vee_Group_100_26441177.png`, `8_4837ecfc.jpg`, `9_84f32c3f.jpg`, `10_e6cdcac3.jpg`, `14_396645cf.jpg`, `11_91c23caf.jpg`, `16_2eab8335.jpg`, `reel_cover_a3a5ee3f.png`, `ADOBE_964972ba.png`.
2. **`02` THE TRACE** (`the-trace`) — `The Trace India (Substack Publication)`
   - **Metrics:** `+68%` Completion Rate, `4.2x` Subscriber Growth, `6.5m` Avg. Read Time
   - **Assets:** `/assets/aistudio/ppp_bd0a7d21.png`, `/assets/aistudio/Untitled_32bd9e84.png`.
3. **`03` ROMAN XII** (`roman-xii`) — `@romanxii.in • Indian D2C Denim`
   - **Metrics:** `+339%` MoM Views (`7.4K → 32K`), `87%` Non-Follower (`+398%` Discovery), `₹0` Paid Ad Spend (`100%` Organic)
   - **Copy Highlights:** `"2 Jeans 6 Fits"` barter collab with `@ft.tishh` (`9,999` views, `6,007` unique viewers).
   - **Assets:** `/assets/aistudio/1_0bdf43b5.png`, `roman-xii-organic-reach.jpg`, `roman-xii-awareness-growth.jpg`, `roman-xii-styling-formats.jpg`, `roman-campaign_d9cdf8aa.png`, `roman-editorial_d3d795b1.png`, `roman-social_a9ff17a2.png`, `roman-carousel_b890b2e5.png`, `roman-5_bd0ba1b1.png`, `roman-7_d1890a33.png`, `roman-cyclops_e983df60.png`, `roman-6_e352e07a.png`, `roman-10_dd6a664f.png`.
4. **`04` SHREE — "GIRL ECONOMICS"** (`shree-girl-economics`) — `@heyy.sirrriiii`
   - **Metrics:** `1.4M` 90d Views (18 Reels), `940K` Accounts Reached, `15 Reels` 4-Pillar Launch Slate
   - **Detail View:** Custom `ShreeCaseStudyView.tsx` (Baseline Diagnosis, Co-Investigator Peer Lens, 3 Filming Setups, 4-Pillar Slate, 5 Sponsor Verticals).
5. **`05` DIGITAL EXPERIENCES** (`digital-experiences`) — *Not in homepage 2x2 slice; reachable via URL/Prev-Next*
   - **Metrics:** `+38%` Conversion Lift, `29%` Form Drop-off, `+44%` CTA Click Rate
   - **Assets:** `Website_Copy_That_Converts_f3ca1d4e.png`, `UX_Copywriting__Guiding_Every_Click_18391b55.png`, `Nom_d_Hydrating_Face_Mist_Copyfolio_6724b518.png`.
6. **`06` PERSONAL BRAND SYSTEMS** (`personal-brand-systems`) — *Not in homepage 2x2 slice; reachable via URL/Prev-Next*
   - **Metrics:** `3.5x` Audience Growth, `60%` Drafting Time, `+75%` Consistency
   - **Assets:** `/src/assets/images/hero_editorial_workspace_1794399898402.jpg` *(see Broken Assets below)*.

### B. Strategy Vault Playbooks (`StrategyVaultSection.tsx` & `StrategyVaultModal.tsx`)
- **Bookipi (`@bookipi`):** `GLOBAL SAAS • AU → INDIA TRANSCREATION` — `10.1K` baseline, `1.84%` share-to-view, 4 AU→India traps, 3-step comment triage SOP, 3 scripts, PDF link `/assets/Bookipi_International_Instagram_Growth_Playbook.pdf`.
- **Young Web Solutions (`@youngwebsolutions.agency`):** `B2B AGENCY • INBOUND PIPELINE` — `63.6%` single-day dump, `3.9 / 10` storefront score, `45 / 30 / 25` split, 3-path bio router (`AUDIT` / `PARTNER` / `SOFTWARE`), 3 scripts, PDF link `/assets/Young_Web_Solutions_Instagram_Growth_Playbook.pdf`.
- **Konversa Global (`@konversa.in`):** `EDTECH • ORGANIC ENQUIRY ENGINE` — `21 / 24` zero-comment posts, `20.8K` peak reel, `17% → 40%` TOFU lift, 4 pillars, 7-day 70/20/10 calendar accordion, 3 creator scripts, PDF link `/assets/Konversa_Global_Instagram_Strategy.pdf`.

### C. Writing / Field Notes (`src/data/articles.ts`)
1. `what-is-branding-in-2026` — *What is Branding in 2026? What I’ve Learned Over 2 Years of Trying to Figure It Out.* (6 min, `PUBLISHED`)
2. `fallacy-of-frictionless-brand-strategy` — *The Fallacy of Frictionless Brand Strategy* (`PUBLISHED`)
3. `narrative-scaffolding-human-rights-journalism` — *Narrative Scaffolding in Human Rights Journalism* (`PUBLISHED`)
4. `why-most-b2b-content-fails` — *Why Most B2B Content Fails the Intellectual Honesty Test* (`PUBLISHED`)

### D. Unused / Legacy Components & Unreferenced Public Files
- **Unused Components:** `src/components/CaseStudyCard.tsx`, `src/components/CaseStudyDetail.tsx`, `src/components/MethodologyExplorer.tsx`
- **Legacy Data:** `src/data/caseStudies.ts` (references missing `/src/assets/images/casestudy_*.jpg` paths)
- **Unreferenced Files in `public/`:**
  - `/anand_about_photo.png`, `/assets/anand_about_photo.png`
  - `/anand_portrait_bw.jpg`, `/assets/anand_portrait_bw.jpg`
  - `/assets/logo-a.png` (duplicate of `/logo-a.png`)
  - `/frame_50.png`, `/sb_1.png`, `/sb_2.png`, `/sb_3.png`
  - `/assets/aistudio/IMG_1832_Original_e9fa9fd8.JPG`, `Screenshot_2026-11-11_*.png` (3 files), `jwfromsb_ssspin.io_1794412193_a29a5f44.mp4`

---

## 4. Design Tokens & Animation Stack

- **Color Palette (`src/index.css` & components):**
  - **Primary Background (Cream Vanilla):** `#EFE6DE` (`--color-paper`, `--color-charcoal`)
  - **Primary Foreground / Text / Accents (Cherry Cola):** `#9A0002` (`--color-ink`, `--color-accent-light`, `--color-accent-dark`)
  - **Elevated Surfaces / Inverse Text (Mint Cream):** `#F5FFFA` (`--color-paper-elevated`, `--color-charcoal-elevated`, `--color-cream`)
  - **Muted Ink / Hairline Borders:** `rgba(154, 0, 2, 0.72)` / `rgba(154, 0, 2, 0.15–0.25)`
  - **Cursor Glow:** Pure white outer aura (`rgba(255, 255, 255, 0.55)`) + inner white core glow (`rgba(255, 255, 255, 0.5–0.85)`).
- **Typography (`index.html` & `src/index.css`):**
  - **Primary UI & Display Sans:** `"Albert Sans"` (`--font-sans`, `--font-albert`) — enforced globally on `body, p, h2, button, label, input, select, textarea` via `!important` in `src/index.css`.
  - **Editorial Italic Serif:** `"Instrument Serif"` (`.font-editorial-italic`)
  - **Legacy Tokens:** `"League Spartan"` (`--font-spartan`, `--font-display`) and `"JetBrains Mono"` (`--font-mono`).
- **Border Radii & Spacing:**
  - Nested rounded container system: `rounded-[28px]` outer cards, `rounded-[22px]` / `rounded-[24px]` inner surfaces, `rounded-[14px]`–`rounded-[20px]` sub-cards, `rounded-full` badges/pills.
  - Standard section spacing: `py-20 md:py-28`, `max-w-7xl mx-auto px-6 sm:px-8 md:px-12` (homepage) and `max-w-6xl` (case study views).
- **Animation & Scroll Libraries (`package.json`):**
  - `motion` (`^12.23.24` / `motion/react`) — `useScroll`, `useTransform`, `useSpring`, `useMotionValue`, `whileInView`, `AnimatePresence`, 3D logo `rotateY` hover spin.
  - `lenis` (`^1.3.27`) — smooth inertia wheel/touch scrolling.
  - `lucide-react` (`^0.546.0`) — UI iconography.

---

## 5. Technical Bugs, Duplicate CSS & Broken Links / Assets

1. **Missing Strategy PDF Files (Broken Downloads):**
   - `StrategyVaultModal.tsx` and `KonversaCaseStudyView.tsx` link to three PDFs that do **not** exist in `public/assets/`:
     - `/assets/Bookipi_International_Instagram_Growth_Playbook.pdf`
     - `/assets/Young_Web_Solutions_Instagram_Growth_Playbook.pdf`
     - `/assets/Konversa_Global_Instagram_Strategy.pdf`
2. **Broken `/src/assets/images/...` String Paths in Production Builds:**
   - `src/data/projects.ts` (`personal-brand-systems`) references `/src/assets/images/hero_editorial_workspace_1794399898402.jpg` as a raw string instead of importing it or placing it in `public/`. In `vite build`, `/src/...` paths are not served and will 404.
   - `src/data/caseStudies.ts` (legacy) and `src/components/WritingStudioView.tsx` (`/src/assets/images/cover.jpg`) have the same issue.
3. **Contact Form Has No Backend / Dispatch:**
   - `ContactSection.tsx` (`handleSubmit`) only toggles local `submitted` React state (`Message Dispatched`) without sending an email or posting to any API/form service.
4. **Duplicate / Legacy CSS in `src/index.css`:**
   - `.ambient-glow-amber` and `.ambient-glow-inferno` share identical rules, plus redundant `.dark` overrides (`.dark html`, `.dark .ambient-glow-*`, `.dark .editorial-grid`) even though `darkMode` is locked to `false`.
   - `@theme` maps both `--color-paper` and `--color-charcoal` to `#EFE6DE`, and both `--color-paper-elevated` and `--color-cream` to `#F5FFFA`.
   - `ProjectCaseStudyView.tsx` still references `font-spartan` and `font-mono` classes on Band C articles and Prev/Next navigation cards.
5. **Minor Metadata / Config Hygiene:**
   - `index.html` inline SVG favicon still renders the legacy dark `a.` (`fill='%23161513'`) rather than the Cherry Cola palette or `"A"` mark.
   - `package.json` includes unused backend/AI packages (`@google/genai`, `express`, `dotenv`) from the starter template.
   - `SELECTED_PROJECTS` entries `05` and `06` are excluded from the homepage 2x2 grid (`SELECTED_PROJECTS.slice(0, 4)` in `SelectedWorkSection.tsx`).
