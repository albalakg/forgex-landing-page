# ForgeX Landing Page

Static marketing site for ForgeX (Game BaaS). Built for object storage + CDN — no app server on this origin.

## Specs

- [Application / product MVP](docs/application-spec.md)
- [Landing product spec](docs/landing-page-product-spec.md) — UX, narrative, sections, brand
- [Landing tech spec](docs/landing-page-tech-spec.md) — architecture, perf, SEO/bots, motion, deploy
- [Build plan](docs/landing-page-build-plan.md) — step-by-step implementation prompts

## Setup

```bash
npm install
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local Vite dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |

## Layout

```text
src/           HTML, styles, scripts (Vite root)
public/        Copied to CDN root (robots, sitemap, llms* — Step 8)
assets/        Source art (logos, orcs, motifs)
docs/          Specs + build plan
dist/          Build output (gitignored) → upload to S3/CDN
```

## Status

Step 1 scaffold complete. Next: Step 2 — design tokens & page chrome.
