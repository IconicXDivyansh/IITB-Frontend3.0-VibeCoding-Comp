# synth.ai — AI Data Automation Platform

Premium landing page for an AI-driven data automation platform. Built with **Astro 7** + **Tailwind CSS 4** + **Bun**.

## Features

- **Hero** — Staggered blurred reveal (heading → description → CTAs), radial glow, stats row, `min-h-screen` layout
- **Bento Grid (Features)** — 6 non-identical cards with per-card color tokens, SVG watermark hover animations (CogIcon spin, stroke-draw trend chart, pie bar translation), scroll-triggered slide-in from left/right, mobile accordion fallback with context lock
- **Matrix-Driven Pricing** — Multi-currency (USD/EUR/INR), billing toggle (Monthly/Annual, 20% off), 3-tier comparison with unified feature matrix, vanilla JS state isolation (no parent re-render), layered shadows, staggered scale-in on scroll
- **Testimonial Carousel** — Single-slide immersive carousel, auto-advance (5s), pause on hover, keyboard navigation, dot indicators, scroll-triggered fade-in, slide content animation
- **Header** — Fixed nav with progressive blur (4px→24px on scroll), width/padding shrink, page-line border frame
- **Footer** — Dark `rounded-2xl` footer, yellow drop-shadow, playful letter-by-letter brand hover effect, link chevron slide-in, staggered scroll reveal
- **Page Lines** — Fixed vertical gradient lines at content edges (hidden <1024px), horizontal hero divider
- **Animations** — CSS keyframes + WAAPI only, hardware-accelerated (transform/opacity), `prefers-reduced-motion` respected, micro-interactions gated behind `(hover: hover)`
- **SEO** — Semantic HTML (`<main>`, `<section>`, `<nav>`, `<article>`, `<footer>`), OG tags, accessible alt texts

## Tech Stack

| Tool | Purpose |
|------|---------|
| Astro 7 | Static site framework, island architecture |
| Tailwind CSS 4 | Utility-first styling, theme tokens |
| Bun | Package manager, runtime |
| Inter | Body/heading font (sans) |
| JetBrains Mono | Mono font (stats, badges, labels) |
| three.js | Available for 3D (not currently used) |

## Commands

```sh
bun dev              # start dev server at localhost:4321
bun astro build      # production build → dist/
bun astro preview    # preview production build
```

## Project Structure

```
src/
├── components/
│   ├── Hero.astro          # Hero section (blur reveal, stats, CTAs)
│   ├── Features.astro      # Bento grid → accordion (client island)
│   ├── Pricing.astro       # Matrix pricing (client island)
│   ├── Testimonials.astro  # Carousel with slide transitions
│   ├── Header.astro        # Fixed nav with progressive blur
│   └── Footer.astro        # Dark footer with brand effect
├── layouts/
│   ├── Layout.astro        # Base layout, fonts, SEO, page lines
│   ├── SectionCentered.astro   # Centered section wrapper
│   └── SectionWide.astro       # Full-width section wrapper
├── pages/
│   └── index.astro         # Single route — imports all sections
├── assets/svg/             # 14 inline SVG components (currentColor)
└── styles/
    └── global.css          # Tailwind theme tokens
```

## Design Tokens

| Token | Hex |
|-------|-----|
| `light-white` | `#f1f6f4` |
| `light-yellow` | `#ffc801` |
| `light-green` | `#114c5a` |
| `dark-white` | `#d9e8e2` |
| `dark-yellow` | `#ff9932` |
| `dark-green` | `#172b36` |
