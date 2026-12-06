# Reference Website Reconnaissance Audit (`vibrantaa.com`)

**Target URL:** `https://www.vibrantaa.com/`  
**Page Title:** `Vibrantaa | Web Design, Shopify and SaaS Development Studio in Pune`  
**Audit Date:** 2026-12-06  
**Browser / Viewport Matrix:** Chrome (port `9222` CDP) at `1440×900` (desktop), `1280×720` (laptop), and `390×844` (mobile)  
**Document Status:** Reconnaissance complete. No implementation started.

---

## 1. Executive Summary & Architectural Overview

- **Page Height & Flow:** `13,337px` on `1440×900` desktop (`13,364px` on `390×844` mobile), organized into **11 visible bands** (10 `<section>` blocks + 1 `<footer>`).
- **Horizontal Overflow:** `false` across all three tested viewports (`1440×900`, `1280×720`, `390×844`).
- **Scrolling & Animation Stack:** Native browser scroll (`hasLenis: false`, `hasGsap: false` on `window`). Motion is driven by CSS `@keyframes` (49 keyframe rules detected, 89 active Web Animations API instances on initial load) paired with React state transitions, `<canvas>` renders, and scroll/hover micro-interactions.
- **Persistent Chrome / Floating Controls:**
  - **Top Header:** `118px` initial header bar (`position: static` at top of hero), transitioning on scroll into a **centered floating pill navbar** (`Vibrantaa` logo, `Services`, `Portfolio`, `Contact`, `Blog`, `About`, and red `Let's Talk >` CTA). On `390×844` mobile, collapses to a compact pill with logo + hamburger toggle.
  - **Bottom-Left Audio Bar:** Fixed yellow pill (`PLAY MUSIC` with animated equalizer bars `vib-eq`) + circular skip/next button.
  - **Bottom-Right Chat Trigger:** Fixed green circular WhatsApp/chat FAB.

---

## 2. Typography & Color System

### Loaded Font Families (`document.fonts`)
- **Display / Condensed Headlines:** `Anton` (used at `60px`–`145.9px` across major section headers with tight negative tracking `-0.65px` to `-2.92px`).
- **Secondary Display / UI:** `Bricolage Grotesque`, `Host Grotesk`.
- **Body / UI Sans:** `Inter` (`16px` base, `rgb(11, 17, 30)` on light surfaces).
- **Monospace / Badges / Labels:** `JetBrains Mono`.

### Observed Surface & Accent Palette
| Role | Observed Value(s) | Where Used |
| :--- | :--- | :--- |
| **Page Base / Light Neutral** | `rgb(246, 246, 244)` / `rgb(244, 244, 242)` | Default body & "Who's Vibrantaa for?" section |
| **Primary Crimson / Brand Red** | `rgb(186, 7, 39)` / `#BA0727` | Hero card, Why Us (`ActionNook`) band, Contact band |
| **Deep Wine / Footer Red** | `rgb(128, 16, 37)` | Footer surface |
| **Cobalt / Electric Blue** | `rgb(33, 56, 232)` & `rgb(43, 55, 232)` | "About Agency" band, "Build Something Together" band, Comparison winner card |
| **Near-Black / Ink** | `rgb(0, 0, 0)`, `rgb(17, 17, 17)`, `rgb(22, 19, 13)` | Hero outer frame, Services band, Why Us outer frame |
| **Soft Sky / Periwinkle** | `rgb(195, 218, 255)` | "Work built to perform." band |
| **Blush Pink** | `rgb(243, 194, 228)` | "Why Vibrantaa wins" comparison band |
| **Warm Cream** | `rgb(255, 251, 216)` | Hero display text, Contact form card, sticker pills |

---

## 3. Section-by-Section Reconnaissance (`1440×900`)

| # | Selector / ID | Top (px) | Height (px) | Background | Key Layout, Content & Visual Notes |
| :-: | :--- | :---: | :---: | :--- | :--- |
| 1 | Hero (`section.relative.overflow-hidden`) | `104` | `776` | `rgb(0, 0, 0)` outer / Crimson inner rounded card | Full-bleed rounded crimson card (`rounded-[32px]`). Top-left scalloped cat-crew cutout + *"Design that converts. Code that lasts."* Center animated mascot/unicorn + *"HII!"* speech bubble (on laptop `1280×720`, renders orbital particle `<canvas>`). Oversized cream `Anton` headline *"WE BUILD [WEBSITES] THAT CONVERT"* with rotating/floating category pills (`GROWTH`, `WEBSITES`, `SAAS`, `E-COMMERCE`), smiley/heart stickers, spinning circular badge (*"DESIGN THAT CONVERTS ✦ CODE THAT LASTS"*), bottom-left intro copy, bottom-right `Start a Project ->` + `View Our Work` CTAs. |
| 2 | `#work` (Selected Work) | `2860` | `1212` | Sky/cloud backdrop | Centered `Anton` `100px` 2-tone heading (*"WORK WE'RE PROUD TO PUT OUR NAME ON."*). **5-card fanned deck** (`Vedaura`, `Tailmate`, `Leadora` featured center with `New 2026` badge + QR code, `Nexora`, `Bakeza`) with tilt/z-index stacking, hover preview, and click-to-expand interaction. |
| 3 | `.aas` (About Agency) | `4071` | `1040` | `rgb(33, 56, 232)` | Cobalt blue editorial manifesto: arched studio photo top-left, *"About Agency"* label, `81.9px` `Anton` uppercase statement with inline outline icons, horizontal rule, and 2-column *"WHO WE ARE"* studio bio + metadata row (`BASED IN`, `HOW WE WORK`, `CLIENTS IN`). |
| 4 | `#results` ("Work built to perform.") | `5112` | `953` | `rgb(195, 218, 255)` | `* OUR WORK` yellow pill, `60px` `Anton` heading with cobalt accent word (`perform.`), and a **2-row horizontal dual-marquee** of rounded brand concept cards (`ZOLO`, `Testy.`, `mift`, `JOJO & CO.`) with dark pill CTA `View all projects`. |
| 5 | `.wu` (Why Us / `ActionNook.in`) | `6065` | `2254` | `rgb(22, 19, 13)` outer / Crimson inner | `WHY US` blue pill + `ACTIONNOOK.IN — OUR OWN D2C BRAND`. Massive `133.9px` `Anton` headline *"WE DON'T JUST [BUILD STORES.] WE RUN ONE."* with rotated cream/pink highlight pill, followed by proof showcase of their own D2C store. |
| 6 | `#services.svc` (Six Things We Do) | `8319` | `964` | `rgb(17, 17, 17)` | `80.6px` `Anton` heading with yellow oval counter (`2`–`5`) + `All services` pill CTA. **Split-pane interactive explorer**: left column lists `01 WEBSITES` through `06 GROWTH PLAN` as `.svc__row` / `.svc__bar` buttons (active row highlighted in warm yellow); right column displays a large rounded yellow detail card with `01` watermark, retro browser/cursor illustration, category pill (`WEB DEVELOPMENT`), headline, and summary. |
| 7 | `#comparison.cmp` (Why Vibrantaa Wins) | `9282` | `921` | `rgb(243, 194, 228)` | `* COMPARISON` pill, `145.9px` `Anton` heading overlapped by tilted category pills (`STORES`, `SPEED`, `SEO`), spinning circular stamp left, sunglasses cloud sticker right. **4-column comparison table** where the `VIBRANTAA` column is a tilted cobalt-blue card (`Shopify and headless`, `Custom, no templates`, etc.) above a dotted blue footer wave and yellow `START A PROJECT ->` pill CTA. |
| 8 | `#who-for` (Who's Vibrantaa For?) | `10204` | `920` | `rgb(244, 244, 242)` | 2-column layout: left white card decorated with 4 corner stickers (heart, globe, peace hand, flame), yellow-highlighted heading (*"a box to tick."*), and bulleted qualification points; right column has 3 stacked wide pastel horizontal cards (`STORES` in sky blue with expanded bullets + `Build my store` / `Book a call`, `WEBSITES` in yellow, `GROWTH` in pink). |
| 9 | `#build-together` | `11124` | `900` | `rgb(43, 55, 232)` | Full-viewport cobalt statement band: `BUILD SOMETHING` (`80.6px` `Inter` 900) above massive `TOGETHER`, flanked by floating character stickers, tilted service pills (`MARKETING`, `PRODUCT DESIGN`, `WEB DESIGN`), and a rotating circular `LET'S TALK ★` seal at bottom center. |
| 10 | `#contact.cnt` (Get In Touch) | `12024` | `858` | `rgb(186, 7, 39)` | 2-column crimson contact band: left side `GET IN TOUCH`, `106.6px` `Anton` *"LET'S BUILD SOMETHING [REMARKABLE.]"* with cream pill highlight, response SLA copy, and 3-row contact table (`EMAIL US`, `STUDIO`, `RESPONSE TIME`); right side warm-cream rounded card with underline inputs (`YOUR NAME`, `EMAIL ADDRESS`), selectable `PROJECT TYPE` pills, message field, and crimson `Send message ->` button. |
| 11 | `<footer>` | `12882` | `456` | `rgb(128, 16, 37)` | Deep wine-red dotted-pattern footer: left logo badge + studio summary + 3 rounded-square social icon buttons (`X`, `Instagram`, `LinkedIn`); 3 link columns (`NAVIGATION`, `SERVICES`, `CONTACT`); bottom copyright + `Privacy Policy` / `Terms & Refund Policy`. |

---

## 4. Assets, Media & Animation Inventory

- **Media Counts:** `84` `<img>` elements, `1` `<video>` element, `3` `<canvas>` elements, `140` `<svg>` elements.
- **Key Raster/Vector Assets Identified:**
  - `vibrantaa-logo-white.png` (`720×248`)
  - `hero-crew-BpyntYQg.webp` (`520×910`) — scalloped team/cat cutout
  - `rocket-3d-ISSA9E1T.webp` (`150×150`) — hero sticker
  - Tech stack icons via `cdn.simpleicons.org` (`react`, `nextdotjs`, `typescript`, `tailwindcss`, `vite`, `figma`, etc.)
- **Named CSS Keyframe Animations Observed:**
  - **Hero & Stickers:** `vib-hero-ticker`, `vib-crew-spin`, `vib-crew-spin-rev`, `vl-spin`, `vl-rock`, `vib-bt-spin`, `vib-bt-bob`, `aas-float`
  - **Marquees & Cards:** `marquee-left`, `marquee-right`, `anp-drift`, `anp-live`, `anp-fill`, `anp-rock`, `anp-lift`, `anp-wobble`, `anp-ring`
  - **Services & Comparison:** `svc-word`, `svc-pop`, `svc-fade`, `cmp-spin`, `wc-nudge`
  - **Audio / Contact:** `vib-eq`, `cnt-seal`

---

## 5. Responsive Behavior (`1280×720` & `390×844`)

- **Laptop (`1280×720`):** `scrollWidth: 1276 <= 1280` (`overflow: false`). Hero scales cleanly inside the `720px` viewport; the central mascot slot renders an orbital particle `<canvas>` composition (`ref-l-hero.png`), and `WE BUILD PLATFORMS THAT CONVERT` wraps gracefully without clipping.
- **Mobile (`390×844`):** `scrollHeight: 13364`, `overflow: false`.
  - Top nav collapses to a centered pill with logo + hamburger icon (`ref-m-sec-11.png`).
  - Hero stacks vertically: mascot circle + tagline at top, `WE BUILD [WEBSITES] THAT CONVERT.` with blue pill highlight, 4 compact KPI metric tiles (`3x`, `14 DAYS`, `90+`, `24H`), dual CTA buttons (`Start a project ->`, `Our work`), and bottom lime-green ticker bar (`TRUSTED PARTNER`) (`ref-m-sec-1.png`).
  - Footer stacks into a single-column layout (`VIBRANTAA` badge, bio, social icons, 2-column `NAVIGATION` / `SERVICES` links, and `CONTACT` block).

---

## 6. Captured Visual Artifacts (`scratch/`)

- **Desktop (`1440×900`):** `ref-d-sec-1.png` (Hero), `ref-d-sec-2.png` (Selected Work), `ref-d-sec-3.png` (About Agency), `ref-d-sec-4.png` (Results Marquee), `ref-d-sec-5.png` (Why Us), `ref-d-sec-6.png` (Services Explorer), `ref-d-sec-7.png` (Comparison), `ref-d-sec-8.png` (Who's Vibrantaa For), `ref-d-sec-9.png` (Build Together), `ref-d-sec-10.png` (Contact), `ref-d-sec-11.png` (Footer).
- **Laptop (`1280×720`):** `ref-l-hero.png`.
- **Mobile (`390×844`):** `ref-m-sec-1.png` (Hero), `ref-m-sec-2.png`, `ref-m-sec-6.png`, `ref-m-sec-11.png` (Footer).
- **Raw DOM/Style Dump:** `vibrantaa-audit-raw.json`.

