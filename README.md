# Alireza Mohammad Gholizadegan — CV SPA

A static, bilingual (EN / FA, RTL) single-page CV website with two color
themes (Monochrome + Acid Lime by default, Deep Ink + Go Cyan on toggle),
Framer Motion kinetic effects, count-up impact metrics, an interactive
experience timeline, a filterable stack explorer, contact actions (copy
email, print, language-following PDF download), and a compact localized print
stylesheet.

## Stack

React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Lenis.
No backend.

## Commands

- `npm install`
- `npm test` — Vitest (unit and interaction tests)
- `npm run build` — `tsc --noEmit && vite build` → `dist/`
- `npm run dev` — local dev server

## Deployment (GitHub Pages)

The repo is configured for GitHub Pages via
`.github/workflows/deploy.yml` (`.nojekyll` is present). It runs on pushes
to `main` and deploys the `dist/` output.

To enable: push this directory to a GitHub repository and in the repo
settings set **Settings → Pages → Source: GitHub Actions**.

## Notes

- The shipped CV PDFs in `public/` are unchanged and byte-identical to the
  originals: `Alireza_CV.pdf` (EN) and `Alireza_CV_FA.pdf` (FA). The
  language-following download links always match the active language.
- Language and theme are persisted in `localStorage` (`cv-language`,
  `cv-theme`).
- `prefers-reduced-motion` is respected: counters jump to final values,
  reveals are instant, Lenis is not initialized, and the print output is
  unchanged.
