# AI Data Automation Platform — Landing Page

## Project Overview

Premium, high-converting, responsive landing page for an advanced AI-driven data automation platform. Built with Astro 7 + Tailwind CSS 4.

## Tech Stack

- **Package Manager:** Bun
- **Framework:** Astro 7 (static/fast-build)
- **Styling:** Tailwind CSS 4 (via `@tailwindcss/vite`)
- **Fonts:** Inter (sans, `--font-inter`), JetBrains Mono (mono, `--font-mono`)
- **Animations:** Native CSS transitions/animations + WAAPI only (no Framer Motion, GSAP, etc.)
- **Icons:** Local SVGs from `src/assets/svg/` — used as Astro components (imported + inlined)
- **3D:** three.js permitted if needed

## Banned Dependencies

NO pre-built UI/component libraries: Shadcn, Radix, HeadlessUI, Tailwind UI, Framer Motion, etc. All components must be built from scratch.

## Color Palette (Tailwind Theme Tokens)

```css
--color-light-white: #f1f6f4
--color-light-yellow: #ffc801
--color-light-green: #114c5a
--color-dark-white: #d9e8e2
--color-dark-yellow: #ff9932
--color-dark-green: #172b36
```

## SVG Usage Pattern

Import SVGs from `src/assets/svg/` as Astro components:

```astro
---
import SearchIcon from '../assets/svg/search.svg';
---
<SearchIcon width={20} height={20} class="text-gray-400" />
```

All SVGs use `currentColor` — Tailwind `text-*` controls icon color. Width/height controlled via props.

## Performance & Motion Constraints

- **Entrance/orchestration timeline:** ≤500ms (must not block TTI)
- **Micro-interactions (hover/toggle):** 150–200ms, `ease-out`
- **Structural layout reflows:** 300–400ms, `ease-in-out`
- **No runtime CSS-in-JS animation engines** — only CSS transitions/animations or WAAPI
- **Hardware-accelerated** properties only (transform, opacity)

## SEO Requirements

- Semantic HTML: `<main>`, `<header>`, `<section>`, `<nav>`, `<article>`, `<footer>`
- OG tags, meta description, accessible alt texts
- Chrome-DevTools-verifiable text nodes

---

## Feature 1: Matrix-Driven Pricing & Currency Switcher

### Location: `src/components/Pricing.astro` (or sub-components)

### Requirements
- Three **currencies**: INR (₹), USD ($), EUR (€)
- Two **billing cycles**: Monthly, Annual (20% discount)
- Three **tiers**: e.g. Starter, Pro, Enterprise

### Data Architecture
Define a **multi-dimensional pricing matrix** (not hardcoded UI values):

```ts
const PRICING_MATRIX = {
  starter:   { base: 29,   regions: { usd: 1, inr: 83, eur: 0.92 } },
  pro:       { base: 99,   regions: { usd: 1, inr: 83, eur: 0.92 } },
  enterprise: { base: 299, regions: { usd: 1, inr: 83, eur: 0.92 } },
};

const ANNUAL_DISCOUNT = 0.8; // 20% off
```

Final value = `base × regionalMultiplier × (isAnnual ? ANNUAL_DISCOUNT : 1)`

### State Isolation Guardrail (Critical for 15pts)
- Changing currency or billing toggle **must NOT re-render the parent layout or sibling components**
- Use a framework-appropriate state isolation pattern:
  - **Island architecture**: Place the entire pricing widget as a client-side island
  - Or use vanilla JS within a `<script>` in the island to update only text node `.textContent`
- Verify via Chrome DevTools → React DevTools / Performance tab: no re-render of parent/sibling components

### Implementation Strategy
1. Create `Pricing.astro` with a `client:load` directive (or `client:visible`)
2. Inside the island, use vanilla JS or a minimal reactive pattern to update only price DOM text nodes
3. Currency switcher = `<select>` or button group
4. Billing toggle = segmented control (Monthly/Annual)
5. Compute prices dynamically from the matrix

---

## Feature 2: Bento-to-Accordion with State Persistence

### Location: `src/components/Features.astro`

### Requirements
- **Desktop (≥768px):** Bento-grid layout (2–3 column grid of feature cards)
- **Mobile (<768px):** Single-column accordion
- **Context Lock:** If user hovers/interacts with a bento node on desktop and resizes below breakpoint, that exact index must transfer to the accordion as the open panel
- **Zero external dependencies** for this feature

### Implementation Strategy
1. Store active index in a shared reactive variable (or `data-*` attribute + event-driven)
2. Use `matchMedia('(max-width: 767px)')` listener to detect breakpoint crossing
3. On resize across breakpoint, read the currently active/hovered bento index and set it as the open accordion panel
4. **CSS-only accordion** with `<details>` / `<summary>` OR JS-controlled max-height toggle
5. Bento grid: CSS Grid with `grid-template-columns` and `grid-rows`, some cells spanning 2 rows/cols

### Zero-Dependency Rule
- No Shadcn, Radix, HeadlessUI, Framer Motion, or any other UI/animation library
- All accordion logic, bento grid, transitions, and index tracking must be hand-written

---

## Page Structure (Suggested)

```
src/pages/index.astro          # single route — imports all sections
src/components/
  ├── Header.astro              # nav + logo
  ├── Hero.astro                # headline, subtext, CTA, visual
  ├── Features.astro            # Bento → Accordion  [client:load]
  ├── Pricing.astro             # Matrix-driven       [client:load]
  ├── Testimonials.astro        # Social proof
  └── Footer.astro              # footer
src/layouts/
  ├── Layout.astro              # base layout (fonts, meta, OG tags, global CSS)
  ├── SectionCentered.astro     # centered content section wrapper
  ├── SectionLeft.astro         # left-aligned content section wrapper
  └── SectionWide.astro         # full-width / edge-to-edge section wrapper
```

## Development

```sh
bun astro dev          # start dev server
bun astro build        # production build
bun astro dev --background  # background mode
```

## Verification

- `bun astro build` must succeed without errors
- Chrome DevTools: verify state isolation (no parent re-render on pricing toggle)
- Chrome DevTools: verify no layout thrashing on resize
- All 14 SVGs should be usable with `width`/`height` props + `text-*` color classes
