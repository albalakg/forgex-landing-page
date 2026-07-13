---
name: Step 2 Design Tokens
overview: Establish ForgeX brand CSS tokens, self-hosted display/body fonts, atmospheric base styles, and sticky nav/footer chrome on the existing Vite scaffold — without building the hero or chambers.
todos:
  - id: tokens
    content: Implement full tokens.css (surfaces, accents, type, space, radius, focus, z, motion)
    status: completed
  - id: fonts
    content: Vendor Syne + IBM Plex Sans woff2 into public/fonts; @font-face + preload
    status: completed
  - id: atmosphere-base
    content: Atmosphere, typography, skip-link, button primitives in critical.css / main.css
    status: completed
  - id: chrome-html
    content: Sticky header with logo+nav, thin footer, empty hero landmark; copy logo to public/brand
    status: completed
  - id: verify
    content: Smoke-check in browser + npm run build; report acceptance checklist
    status: completed
isProject: false
---

# Step 2 — Design tokens & page chrome

## Context

Step 1 left a runnable Vite shell: [`src/index.html`](src/index.html) + stub styles in [`src/styles/`](src/styles/). Brand art lives at repo-root [`assets/`](assets/) (not Vite-served). Reference [`docs/reference/header3.png`](docs/reference/header3.png) informs lighting/hierarchy only — chrome links follow product-spec (Docs, API, Pricing, Login), not the mock’s feature nav.

## Anti-patterns to avoid

- Flat white/light SaaS backgrounds; purple/indigo gradients; cream+terracotta; Inter/Roboto/Arial as brand type
- Pill-everything (`border-radius: 999px` on all controls); card grids; stat strips; floating badges
- Building hero composition or chamber sections (empty `<section>` landmark only)
- Coupling to a dashboard design system or adding React/SPA

## Token system — [`src/styles/tokens.css`](src/styles/tokens.css)

Define on `:root` (keep `color-scheme: dark`):

| Group | Variables (committed values) |
| --- | --- |
| Surfaces | `--surface-obsidian: #07080a`; `--surface-charcoal: #0e1116`; `--surface-elevated: #161b22`; `--surface-haze: rgba(57, 255, 80, 0.06)` |
| Accents | `--accent-neon: #39ff50`; `--accent-neon-dim: #1fbf3a`; `--accent-ember: #e85d04`; `--accent-ember-soft: #ff8c42` |
| Text | `--text-primary: #f4f6f8`; `--text-muted: #9aa3ad`; `--text-inverse: #07080a` |
| Borders / focus | `--border-subtle: rgba(244, 246, 248, 0.12)`; `--focus-ring: 0 0 0 2px var(--surface-obsidian), 0 0 0 4px var(--accent-neon)` |
| Type | `--font-display: "Syne", …`; `--font-body: "IBM Plex Sans", …`; `--text-xs` … `--text-2xl` scale |
| Spacing | `--space-1` (4px) through `--space-16` (64px) |
| Radius | `--radius-sm: 4px`; `--radius-md: 8px`; `--radius-lg: 12px` (no full pills) |
| Z-index | `--z-skip`, `--z-header`, `--z-overlay` |
| Motion | `--duration-fast/base/slow`; `--ease-out`, `--ease-forge` (unused until Step 6; still defined) |

Neon green tuned toward logo lightning (bright, electric). Ember reserved for secondary heat (sparks/accents), not primary CTAs. Contrast: primary CTA uses neon fill + inverse text; adjust neon slightly if AA fails on charcoal.

## Fonts (committed)

| Role | Face | Why |
| --- | --- | --- |
| Display | **Syne** (700/800) | Expressive geometric sans — engineered/game-tech energy matching header3 headline weight; not Inter |
| Body / UI | **IBM Plex Sans** (400/500/600) | Clean, readable chrome & body; distinct from forbidden defaults |

**Vendor into repo** (no runtime CDN):

1. Download Latin woff2 files into [`public/fonts/`](public/fonts/) (e.g. `syne-700.woff2`, `ibm-plex-sans-400.woff2`, …).
2. Add a short [`public/fonts/README.md`](public/fonts/README.md) noting SIL OFL sources + download date.
3. `@font-face` rules in `tokens.css` (or a tiny `fonts.css` imported first) with `font-display: swap`.
4. Preload display face in `<head>`: `<link rel="preload" as="font" href="/fonts/syne-700.woff2" type="font/woff2" crossorigin />`.

## Atmosphere & base UI

**[`src/styles/critical.css`](src/styles/critical.css)** (first-paint):

- Reset kept; body uses `--font-body`, `--text-primary`, atmospheric background (layered linear + radial gradients: obsidian base, soft neon haze top-left, faint ember warmth bottom-center — not a single flat fill).
- Skip-link: high z-index, visible on focus, neon/elevated surface.
- Sticky header shell + primary/ghost button primitives (min ~44px touch height, `:focus-visible` using `--focus-ring`).

**[`src/styles/main.css`](src/styles/main.css)** (chrome polish):

- `.site-header` sticky, compact, translucent charcoal + subtle bottom border; logo + nav flex layout.
- Desktop: logo left, links row, Login accent color.
- Mobile (~≤720px): logo + compact row or simple wrap; no hamburger required for 4 links — keep crawlable list.
- Links, `.btn` / `.btn--primary` / `.btn--ghost`, footer typography.
- Empty `#hero` landmark: min-height stub only (no composition).

## HTML chrome — [`src/index.html`](src/index.html)

```html
<header class="site-header">
  <a class="site-logo" href="/">
    <img src="/brand/logo-transparent.png" alt="ForgeX" width="…" height="…" />
  </a>
  <nav aria-label="Primary">
    <!-- TODO: replace hrefs when destinations exist -->
    <a href="#">Docs</a>
    <a href="#">API</a>
    <a href="#">Pricing</a>
    <a href="#">Login</a>
  </nav>
</header>
<main id="main">
  <section id="hero" aria-label="Enter the Forge"></section>
</main>
<footer class="site-footer">… Docs / API / Privacy / Terms placeholders …</footer>
```

Also add a demo CTA pair in main or footer-adjacent only if needed to prove button classes exist — prefer a small utility strip **outside** hero (e.g. commented example in CSS + one ghost/primary link in footer area, or a visually minimal “Style preview” is unnecessary). Better: style `.btn` classes and use Login as text link + document that hero CTAs in Step 3 reuse `.btn--primary` / `.btn--ghost`. Optionally place one primary + one ghost in the thin footer legal row is wrong. **Decision:** put a visually quiet but real button pair inside `<main>` below the empty hero as temporary scaffolding labeled for Step 3 removal — actually product says keep simple. **Final:** define button classes in CSS; wire Login as `.nav-login` (accent text); add one `.btn.btn--primary` and one `.btn.btn--ghost` as placeholder CTAs in a non-hero stub paragraph under main so checklist “button styles exist” is visually verifiable, with HTML comment `<!-- Step 3: move CTAs into hero -->`.

## Asset path strategy

Vite `root` is `src/`; repo-root `assets/` is **not** served. For Step 2:

- Copy [`assets/logo-transparent.png`](assets/logo-transparent.png) → [`public/brand/logo-transparent.png`](public/brand/logo-transparent.png) for nav (`/brand/...`).
- Leave full art pipeline / hashing for later steps; do not move the whole `assets/` tree.

## File touch list

| File | Action |
| --- | --- |
| `src/styles/tokens.css` | Full token + `@font-face` set |
| `src/styles/critical.css` | Atmosphere, type base, skip-link, buttons, sticky header base |
| `src/styles/main.css` | Nav/footer layout, responsive chrome, link styles |
| `src/index.html` | Logo, nav, footer, font preload, empty hero landmark |
| `public/fonts/*` | New woff2 + README |
| `public/brand/logo-transparent.png` | Copy from assets |
| `README.md` | One-line note on fonts/chrome if helpful (optional, skip if noise) |

No changes to `vite.config.js` or motion JS beyond what already exists.

## Verify

1. `npm run dev` — dark forge gradient visible; no flat white; Syne/Plex applied; sticky nav + footer on desktop and narrow viewport; skip-link works; focus rings on buttons/links.
2. `npm run build` — succeeds; fonts + logo land in `dist/`.

## Out of scope

Hero composition, chamber sections, image optimization pipeline, critical-CSS inlining (Step 5), motion keyframes (Step 6), SEO/meta polish (later).
