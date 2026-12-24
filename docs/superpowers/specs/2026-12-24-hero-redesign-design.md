# CV SPA — Hero redesign (Hybrid) + scroll-linked progress bar

Date: 2026-12-24
Status: awaiting approval
Supersedes (for the hero only): the "Full-bleed statement hero" section of
`2026-12-24-cv-spa-design.md`.

## Intent

The site should read as a personal CV, not an infrastructure company
landing page. Two changes:

1. The top progress bar must track actual scroll position, not section jumps.
2. The hero must present name, role, contact details, and portrait like a
   résumé header, keeping a hint of the current energy.

## Approaches considered

| Approach | What it is | Trade-off |
|---|---|---|
| A — Classic CV hero | Name, role, contact row, photo; all motion removed | Calmest, but loses the page's kinetic character entirely |
| **B — Hybrid (picked)** | CV header structure + slim inline stats line + subtle spotlight | Keeps some energy without looking like a product landing page |
| C — Paper document look | Light LaTeX-style header card on dark page | Most literal CV look; departs furthest from the site's visual language |

## Decided design

### Progress bar (Header.tsx)

- Width = `scrollY / (scrollHeight − viewportHeight)` × 100, computed in a
  `requestAnimationFrame`-throttled scroll listener writing to a ref (no
  per-frame React re-render). Works with Lenis since it drives native
  scrolling.
- Extracted as a pure `scrollProgress(scrollY, max)` helper with a unit
  test; `prefers-reduced-motion` gets no transition but the same width.
- The existing `data-testid="section-progress"` / `data-active` attributes
  stay (nav highlighting logic untouched), so the header test keeps passing.

### Hero (Hero.tsx)

Desktop layout: two columns — left text column, right portrait.

```
ALIREZA MOHAMMAD GHOLIZADEGAN          ┌─────────┐
Backend Engineer · Go & Distributed    │ portrait│
Systems that stay up.                  │  3:4    │
Tehran/Ardabil · Available for remote  └─────────┘
alireza.mg.g@gmail.com · +98 935 889 8309
linkedin.com/in/… · github.com/alisilver78
──────────────────────────────────────────────
350% throughput improvement · 99.99% uptime ·
44k+ node upserts < 4 min
[ Download PDF ]  [ Experience ↓ ]
```

- `h1` = name (text-5xl→6xl, not the current 8xl statement); the statement
  ("Systems that stay up.") becomes a medium accent subline; role moves to
  an eyebrow above the name. Location/availability line under it.
- Contact row: email, phone, LinkedIn, GitHub as plain links (accent on
  hover). Present in both EN and FA (RTL mirrors via logical properties).
- Stats strip: one inline line using the existing metrics data with the
  existing `useCountUp` on the numbers (no bordered/glowing cards), separated
  by `·`.
- Portrait moves here from About (rounded-xl, accent border as in About);
  About keeps heading + summary only.
- Spotlight: kept, reduced to ~40% opacity and a smaller radius; the big
  blurred orb is removed.
- CTAs unchanged: Download PDF (language-aware) + jump to About.
- Print-only hero block stays as is.

### Tests

- Update `hero.test.tsx`: name is the h1, contact links visible in hero,
  stats line present, photo in hero.
- Update About tests if any assert the photo.
- New `scrollProgress` helper test (0 → 0%, mid, end → 100%, clamping).

## Out of scope

- Custom domain (`gholizadegan.ir`) metadata switch — pending DNS from the
  user; separate change.
- Any other section redesigns.
