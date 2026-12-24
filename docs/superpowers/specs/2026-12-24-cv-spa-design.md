# CV Website — Design

Date: 2026-12-24
Location: `/home/ali/Documents/personal/cv-spa/`

## Intent and why

Alireza Mohammad Gholizadegan, a senior Go backend engineer and team lead, wants a personal CV website that genuinely impresses whoever opens it — not just a digital copy of a PDF. It is a showcase of engineering taste as much as a CV: visitors (recruiters, technical leads, potential clients) should land on it and immediately feel that the person behind it builds things with care.

The site is served as his CV, so accuracy, readability, fast load, and a clean printable/PDF path are as important as the visual impact.

## Goals

- A single-page, motion-rich CV site that makes a strong first impression in the first five seconds.
- Bilingual English / Persian (Farsi) with full right-to-left layout when Persian is active.
- Two selectable color themes with the default being the bold monochrome + acid-lime palette.
- All impact numbers and career facts grounded in the existing CV material — no invented achievements.
- Zero backend: static hosting, fast, reliable, no secrets or infrastructure to maintain.
- A one-click path to the classic PDF, plus a print stylesheet that produces a clean paper CV.

## Non-goals

- No CMS, admin panel, user accounts, contact-form backend, visitor analytics, or dynamic data fetching.
- No 3D/WebGL scene or heavy particle simulation that would hurt load time or mobile usability.
- No rewriting or embellishing career history.

## Anti-goals (would make this a failure even if it works)

- Motion for its own sake: slow, janky, or unskippable animation that gets between a recruiter and the facts.
- Generic AI-portfolio look: purple gradients, floating blurred blobs, buzzword clouds.
- Broken RTL layout, unreadable contrast, or a site that ignores `prefers-reduced-motion`.
- Content drift between the site's English and Persian versions, or inventing facts that contradict the shipped CVs.

## Constraints

- Existing source material in `/home/ali/Documents/personal/`:
  - `cv-latex/Alireza_CV.tex` — most detailed English CV (summary, skills, AEC projects, NPG, SternX, Davilo, education, recognition, contact links).
  - `CV_Ardabil_Remote/Alireza_CV_FA.docx` and `Alireza_CV_EN.docx` — Persian and English DOCX versions, used as content sources alongside the LaTeX.
  - `cv-latex/Alireza_CV.pdf` — **English PDF shipped as-is** for EN visitors.
  - `CV_Ardabil_Remote/Alireza_CV_FA.pdf` — **Persian PDF shipped as-is** for FA visitors.
  - `photo.jpg` — portrait.
- The two PDFs are copied unchanged into `public/` (no PDF regeneration); where the existing PDFs differ in details such as location ("Tehran / Ardabil" in EN vs "Ardabil" in FA), the site's corresponding language follows its own PDF.
- Contact details: `alireza.mg.g@gmail.com`, `+98 935 889 8309`, `linkedin.com/in/alireza-gholizadean`, `github.com/alisilver78`. Location: Tehran / Ardabil, Iran; available for remote work.
- Static deployment only (Cloudflare Pages, Vercel, or GitHub Pages).
- Desktop and mobile both matter; many recruiters open links on a phone.

## Approaches considered

| Approach | What it is | Trade-off |
|---|---|---|
| **A — React + TypeScript + Vite + Tailwind + Framer Motion** (chosen) | Motion-first static SPA with full control over scroll choreography and interactive components | Richest animation ecosystem and cleanest component model; requires discipline on bundle size and reduced-motion handling |
| B — Next.js static export | Same visuals plus metadata/OG tooling and an easy future backend/CMS path | Heavier tooling and conventions for what is essentially one page |
| C — Astro + React islands + GSAP | Content in typed Markdown/JSON, near-zero JS by default | Best raw performance, but whole-page scroll choreography feels less fluid — works against the "amaze" goal |

**Picked A** because the page's whole purpose is a fluid, high-craft single-page experience with no server requirements.

## Decided design

### Visual direction: Cinematic Kinetic

Full-bleed statement hero with oversized kinetic typography and real impact counters from the CV (`350%` throughput improvement, `99.99%` uptime, `44k+` node upserts in under four minutes), followed by scroll-driven storytelling through the career. Impact numbers count up on entry; sections reveal with restrained, staggered Framer Motion transitions; a subtle cursor-reactive spotlight or grid in the hero adds depth without a WebGL scene.

Section rhythm (all one page, sticky top bar with section progress):

1. **Hero** — name/role, one-line statement ("Systems that stay up." in EN, equivalent Persian line), the three impact counters, contact + PDF shortcuts, scroll cue.
2. **About / Summary** — concise professional summary with a subtle portrait treatment.
3. **Experience** — scroll-driven timeline of roles (AEC, NPG, SternX, Davilo), with expandable project cards for AEC's client platforms (Mashhad Municipality, Irancell, Mobinnet, Maadiran Group, SafePay) so the page stays scannable while rewarding deeper clicks.
4. **Systems & Stack** — interactive skill browser grouped by domain (Backend, Data & Messaging, Infrastructure, Frontend/Mobile Web, Additional Languages) plus a simple animated flow diagram of the technologies named in the CV (Go services ↔ Kafka/RabbitMQ ↔ Redis ↔ PostgreSQL/MongoDB/Elasticsearch). Diagram illustrates the stack, not a claim about any specific system's architecture.
5. **Education & Recognition** — Payame Noor University, MTN Irancell certificate, internal awards.
6. **Contact** — copy-to-clipboard email, phone, LinkedIn, GitHub, download PDF, print CV.

### Color themes

Implemented as CSS custom properties on `<html data-theme="...">`, with Tailwind semantic tokens mapped to those variables; selection persisted in `localStorage`.

- **Default — Monochrome + Acid Lime** (`data-theme="lime"`):
  - Background `#08090a`, elevated surface `#141614`, primary text `#f5f5f3`, muted `#8e918d`, accent `#c8ff3d`.
  - Accent used as text/border/glow on dark surfaces only (high contrast); never as text on light backgrounds.
- **Alternate — Deep Ink + Go Cyan** (`data-theme="cyan"`):
  - Background `#0b1420`, elevated `#12243a`, primary text `#f1f7ff`, muted `#8fb3c9`, accent `#22d3ee`, brand ink `#19334d` (echoes the existing LaTeX CV).
- A visible theme switch in the header toggles between these two; no other themes in v1.

### Bilingual / RTL

- Typed content modules `src/content/cv.en.ts` and `src/content/cv.fa.ts` sharing one schema; a small `LanguageContext` sets `<html lang dir>` and provides `t` / content. No heavy i18n library needed for two languages.
- Persian sets `dir="rtl"` and `lang="fa"`; layout, timeline direction, and reveal directions mirror accordingly. Fonts chosen to cover both Latin and Persian glyphs well (e.g. a modern geometric sans plus a Persian-capable font such as Vazirmatn).
- EN is the default; language choice persisted in `localStorage`.

### Motion, performance, accessibility

- Framer Motion for reveals, layout transitions, and scroll-linked effects; Lenis for smooth scrolling. Animate transform/opacity only.
- Respect `prefers-reduced-motion`: disable smooth scroll, count-up animations, and large translations; keep content fully visible.
- Target Lighthouse ≥ 90 on Performance and Accessibility; keep the initial bundle lean and lazy-load any heavier interactive piece.
- Keyboard-reachable controls, visible focus rings, semantic headings/landmarks, accessible labels for theme/language toggles.
- Print stylesheet (`@media print`) that switches to a clean light paper layout of the compact classic CV (~2 pages, in the active language, with RTL for Persian), matching the downloadable PDF rather than printing the expanded site. `window.print()` triggered by "Print CV". (Design call; can be adjusted during implementation.)
- **Download PDF follows the active language:** EN → `Alireza_CV.pdf` (from `cv-latex/`), FA → `Alireza_CV_FA.pdf` (from `CV_Ardabil_Remote/`).

### Assets and delivery

- Copy `cv-latex/Alireza_CV.pdf` and `CV_Ardabil_Remote/Alireza_CV_FA.pdf` unchanged into `public/`; copy `photo.jpg` into `public/` (optimized/cropped).
- Static Vite build; SEO metadata (title, description, Open Graph image, canonical URL once domain is known), favicon, and Person JSON-LD if desired.
- Deploy as static files to Cloudflare Pages / Vercel / GitHub Pages.
- Repo layout: standard Vite + React + TS (`src/components/`, `src/content/`, `src/hooks/`, `src/styles/`, `public/`). Add `.superpowers/` to `.gitignore`.

## What's left to the builder

- Exact component decomposition, animation timings/easings, responsive breakpoints, and Tailwind token configuration.
- Reconciling EN/FA content from the DOCX files against the more detailed LaTeX source: translate the extra LaTeX sections into Persian consistently, keeping both languages at parity in the site. No career facts may be invented to fill gaps. The shipped PDFs remain unchanged, so small pre-existing differences between them and the site copy are acceptable as long as no new facts are introduced.
- Choice of specific fonts and deployment target (can be settled at implementation time; default to a free static host).
- Any fine-tuning of the animation feel once a working build is visible.
