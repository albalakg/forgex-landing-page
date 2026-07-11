# Landing Page Technical Specification

**Product:** ForgeX  
**Surface:** Marketing landing page  
**Depends on:** [`landing-page-product-spec.md`](./landing-page-product-spec.md), [`application-spec.md`](./application-spec.md)  
**Status:** Source of truth for architecture, performance, SEO/bots, motion implementation, and deploy

---

## 1. Verdict: hosting & SEO

**Ship a static HTML site on object storage + CDN (S3 + CloudFront, or equivalent).**

That is a good SEO choice for this page — often better than a client-rendered SPA.

| Concern | Why static + CDN wins |
| --- | --- |
| Crawlability | Full HTML (headings, copy, links, JSON-LD) in the first response — no “wait for JS” for Googlebot |
| Core Web Vitals | Edge-cached HTML/CSS; tiny TTFB; LCP controllable via hero asset strategy |
| Cost / ops | No origin server for the marketing site; trivial to cache forever with hashed assets |
| Fit | Long-form marketing page with fixed copy and art — no per-request personalization |

**Not required for MVP SEO:** Next.js SSR, a Node origin, or a SPA framework. Those add hydration cost without buying crawlability we already get from static HTML.

**When to revisit:** multi-locale CMS, authenticated marketing experiments that need SSR, or a docs site that wants MDX routing. Until then, keep the marketing surface static.

---

## 2. Goals

1. **First paint fast** — usable hero (brand + headline + CTA) before heavy art and chamber JS.
2. **Progressive enhancement** — page is readable and convertible with CSS only; motion and below-fold media layer in smoothly.
3. **SEO + AI discoverability** — correct meta, structured data, sitemap, robots, and `llms.txt` companions.
4. **Motion that earns its keep** — product-spec motions (hero awaken, realm/publish pulse, chamber entrance) without tanking LCP or ignoring `prefers-reduced-motion`.
5. **Growable base** — clear folder layout, hashed assets, and a build step that can later emit more routes (pricing, legal) without rewriting the host model.

---

## 3. Architecture

```
Browser
  └─ CDN (CloudFront / Cloudflare / Fastly)
       └─ Origin: S3 (or R2) static bucket
            ├─ index.html          (pre-rendered marketing document)
            ├─ assets/             (hashed images, fonts, css, js)
            ├─ robots.txt
            ├─ sitemap.xml
            ├─ llms.txt
            ├─ llms-full.txt
            └─ .well-known/…       (optional future agent hints)
```

**No application server for the landing page.** CTAs link out to:

- Docs / API (external or later static routes)
- Signup / waitlist / dashboard (app domain or third-party form endpoint)

If a waitlist form posts from the page, use a serverless function or hosted form provider — not a long-lived Node process tied to this site.

### 3.1 Recommended stack (MVP)

| Layer | Choice | Why |
| --- | --- | --- |
| Markup | Semantic HTML5 (one `index.html` or SSG-emitted equivalent) | SEO + a11y baseline |
| Styles | One critical CSS path + deferred bundles; CSS variables for brand tokens | Matches product brand tokens; no runtime CSS-in-JS tax |
| Script | Vanilla ES modules; optional small motion helper | Keep JS optional and late |
| Build | Vite (or Eleventy/Astro static) → hashed assets + HTML rewrite | Fast local DX; production fingerprinting |
| Images | Source PNGs in repo → build emits AVIF/WebP + width variants | Hero LCP and lazy chambers |
| Host | S3 + CloudFront (or Cloudflare Pages / R2) | CDN + HTTPS + cache headers |
| DNS | Apex + `www` → CDN | Canonical host for SEO |

Hand-authored single HTML without a bundler is acceptable for a spike; **use a build step before launch** so fonts, CSS, and images get hashing, compression, and width variants.

### 3.2 What we explicitly avoid (MVP)

- Client-only React/Vue SPA as the primary document
- Shipping all chamber PNGs in the critical path
- Heavy animation libraries on the critical path (load after first paint, or CSS-only)
- Purple SaaS template stacks that fight the forge brand

---

## 4. Performance model — “fast first, then improve”

Treat load as **phases**, not one big bundle.

### Phase 0 — Critical shell (must be in first response)

- Document HTML with hero copy, one H1, CTA links, nav
- Inline or tiny linked **critical CSS** (layout, type, hero atmosphere colors, CTA)
- Preload **only** what affects LCP: hero image (or CSS background critical crop) + primary display font (woff2, `font-display: swap` or optional)
- No chamber scripts, no analytics until idle / after interaction policy

**Target (mobile mid-tier, 4G):**

| Metric | Target |
| --- | --- |
| LCP | ≤ 2.5s |
| INP | ≤ 200ms |
| CLS | ≤ 0.1 |
| Transfer before first paint | Keep critical CSS + HTML under ~50–80 KB gzipped where practical |

### Phase 1 — Above-the-fold polish (after first paint / `requestIdleCallback` / `load`)

- Full site CSS (non-critical)
- Hero motion (ember / energy settle) if `prefers-reduced-motion: no-preference`
- Font completion if subset already applied

### Phase 2 — Below-fold progressive load (Intersection Observer)

- Chamber images: `loading="lazy"` + `decoding="async"`; prefer `srcset` / `<picture>`
- Section entrance observers register only when near viewport
- Dev/Live and Publish micro-interactions hydrate when their section approaches

### Phase 3 — Nice-to-have (idle)

- Analytics / pixel
- Optional richer motion (parallax, ring pulse demo) if budget allows
- Prefetch docs domain on CTA hover (`rel=prefetch` / Speculation Rules where supported)

### 4.1 Lazy-loading rules

| Asset | Strategy |
| --- | --- |
| Hero dominant visual | **Eager** + `fetchpriority="high"`; sized width/height to prevent CLS |
| Chamber orcs / motifs | Lazy; decode async; optional blur-up / low-quality placeholder only if CLS-safe |
| Spell ring / decorative | Lazy or CSS-driven; never block LCP |
| Motion JS | Deferred module; skip entirely under reduced motion |
| Third-party scripts | After consent / idle; never in `<head>` sync |

### 4.2 Resource hints

```html
<link rel="preload" as="image" href="/assets/hero-….webp" fetchpriority="high" />
<link rel="preload" as="font" href="/assets/fonts/….woff2" type="font/woff2" crossorigin />
<link rel="preconnect" href="https://cdn.example.com" /> <!-- only if assets on separate host -->
```

Do not preload every chamber image.

### 4.3 Caching

| Path | Cache-Control |
| --- | --- |
| `/assets/*` (hashed) | `public, max-age=31536000, immutable` |
| `/index.html` | `public, max-age=0, must-revalidate` (or short TTL + CDN purge on deploy) |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` | Short TTL (e.g. 1h) or purge on deploy |

HTML must revalidate so copy/CTA updates publish without waiting a year.

---

## 5. Repository & output layout

```
/
├── docs/
│   ├── application-spec.md
│   ├── landing-page-product-spec.md
│   └── landing-page-tech-spec.md          ← this file
├── public/                                 # copied as-is to CDN root
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── llms.txt
│   ├── llms-full.txt
│   ├── favicon.ico / apple-touch-icon.png
│   └── og/                                 # Open Graph stills
├── src/
│   ├── index.html                          # or pages/index
│   ├── styles/
│   │   ├── tokens.css                      # brand CSS variables
│   │   ├── critical.css                    # inlined or extracted for hero
│   │   └── main.css
│   ├── scripts/
│   │   ├── main.js                         # nav, reduced-motion gate
│   │   ├── motion/
│   │   │   ├── hero.js
│   │   │   ├── chambers.js                 # IntersectionObserver entrances
│   │   │   └── interactives.js             # Dev/Live + publish pulse
│   │   └── lazy-media.js
│   └── partials/                           # if SSG: head, nav, footer
├── assets/                                 # source art (repo)
│   └── … orc / logo / spell_ring PNGs
└── dist/                                   # build output → upload to S3
```

Exact folder names may follow the chosen bundler; the **CDN root contract** (HTML + bot files + hashed assets) is what matters.

---

## 6. SEO shell

Aligned with product-spec §10; implement in HTML `<head>` and body semantics.

### 6.1 Document requirements

- One `<html lang="en">`
- One `<h1>` in the hero only
- Section headings as `<h2>` per chamber (product IA §5)
- Descriptive `<title>` and meta description
- Canonical URL: `https://<primary-host>/`
- Open Graph + Twitter card tags pointing at a dedicated OG image (logo-scene or forge still — not a random chamber crop)
- `theme-color` matching forge charcoal / green accent if desired

### 6.2 Structured data (JSON-LD)

Emit at least:

- `Organization` (ForgeX, logo, url)
- `WebSite` (name, url, optional `SearchAction` only if site search exists — skip if not)
- `SoftwareApplication` or `Product` describing Game BaaS / Unity SDK (name, description, applicationCategory, offers placeholder if pricing not live)

Keep JSON-LD in sync with visible copy; do not invent features not in `application-spec.md`.

### 6.3 Crawl files

| File | Role |
| --- | --- |
| `/robots.txt` | Allow marketing routes; point to sitemap; explicit rules for AI training vs search bots as product policy decides |
| `/sitemap.xml` | List canonical URLs (`/`, later `/pricing`, legal pages) |
| `/llms.txt` | Curated Markdown index for LLMs/agents ([llmstxt.org](https://llmstxt.org)) |
| `/llms-full.txt` | Single-fetch Markdown brief of product + landing narrative (optional but **in scope** for this project) |

### 6.4 robots.txt policy (default recommendation)

- Allow all major search crawlers on `/`
- Allow AI **search/user** bots if we want citation in ChatGPT/Perplexity/Claude search
- Decide separately whether to allow **training** user-agents (`GPTBot`, `Google-Extended`, `ClaudeBot`, etc.) — document the choice in this file when finalized
- Always `Sitemap: https://<host>/sitemap.xml`

Training allow/deny is a product/legal call; the tech must support either via robots.txt only (do not rely on `llms.txt` for access control).

---

## 7. Bot / AI files (required deliverables)

### 7.1 `/llms.txt`

Follow the llmstxt.org shape:

1. `# ForgeX` (single H1)
2. Blockquote — one-sentence product summary
3. Optional short prose (no extra H1s)
4. `##` sections with annotated links, e.g.:
   - Product overview / landing
   - Application / module summary (link to public docs or `llms-full.txt` anchors)
   - Docs / API (when live)
   - Contact / start building CTA URL

Keep it curated — not a dump of every asset URL.

### 7.2 `/llms-full.txt`

Markdown narrative an agent can ingest in one request:

- What ForgeX is
- Who it is for
- The nine MVP modules (from application-spec) in game language matching the landing chambers
- How to start (CTA URL)
- Pointers to docs when available

Update when product-spec or application-spec MVP boundaries change.

### 7.3 Optional later

| File | When |
| --- | --- |
| `/ai.txt` or agent policy under `/.well-known/` | If a clearer agent-permissions standard is adopted |
| Per-page `.md` mirrors | If docs site grows and agents should deep-link |

MVP ships **robots.txt + sitemap.xml + llms.txt + llms-full.txt**.

---

## 8. Motion & animation architecture

Product-spec requires ≥ 2–3 intentional motions and `prefers-reduced-motion` respect. Tech approach:

### 8.1 Principles

1. **CSS first** for fades, transforms, opacity, simple pulses — GPU-friendly, no library tax.
2. **JS for orchestration only** — IntersectionObserver thresholds, Dev/Live class toggles, one-shot “awaken” class on load.
3. **No particle spam**; no continuous heavy canvas in the hero.
4. **Reduced motion** = instant final state (content visible, interactive controls still work without animation).

### 8.2 Motion inventory (implementation map)

| ID | Product intent | Tech | Load phase |
| --- | --- | --- | --- |
| M1 | Hero awaken (sparks / energy / settle) | CSS keyframes + `.is-ready` on `documentElement` after fonts/LCP-safe tick | Phase 1 |
| M2 | Realm switch **or** Live publish pulse | Class toggle on section root; CSS atmosphere + ring scale/opacity | Phase 2 (section local) |
| M3 | Chamber entrance | `IntersectionObserver` → `.is-inview` once; CSS `translate`/`opacity` | Phase 2 |
| M4 (optional) | Subtle hero parallax | `pointer` / scroll listener, rAF, max 1 layer, disable on mobile if janky | Phase 3 |

### 8.3 Implementation sketch

```text
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-reduce');
  // skip motion modules; ensure .is-inview / .is-ready applied statically
} else {
  import('./motion/hero.js');        // deferred
  import('./motion/chambers.js');
  import('./motion/interactives.js');
}
```

- Use `content-visibility: auto` carefully on far chambers only if measured win (watch for scroll jump / a11y).
- Prefer `transform` + `opacity`; avoid animating `width`, `top`, large `blur` on full-bleed layers.
- Interactive demos (Dev/Live, Publish): CSS variables for realm tint (`--realm: dev | live`); one control ≥ 44px touch target.

### 8.4 Library policy

| Approach | When allowed |
| --- | --- |
| Pure CSS + IO | **Default** |
| Small helper (~GSAP core / Motion One) | Only if CSS cannot express M1–M2 cleanly; load async after Phase 0; tree-shake aggressively |
| Lottie / Rive / full WebGL | Out of MVP unless art direction explicitly requires and budget is re-approved |

---

## 9. Image & font pipeline

### 9.1 Images

- Source: existing `/assets` PNGs with transparency (orcs, logo, spell ring).
- Build emits:
  - WebP (and AVIF if toolchain easy)
  - Width variants for hero (~1280 / 1920) and chambers (~640 / 960 / 1280)
  - Preserve alpha where needed (WebP)
- Always set intrinsic `width` / `height` or aspect-ratio boxes to protect CLS.
- OG image: separate flattened JPEG/PNG ~1200×630 in `public/og/`.

### 9.2 Fonts

- Expressive display + clean body (not Inter/Roboto/Arial defaults) — final faces chosen in design pass, self-hosted woff2.
- Subset Latin (+ any required glyphs).
- `font-display: swap` (or optional for display face if FOIT preferred for brand moment — measure CLS).

---

## 10. Accessibility & progressive enhancement

- Semantic landmarks: `header`, `main`, `section` with `aria-labelledby`, `footer`
- Skip link to main content
- Focus visible on CTAs and Dev/Live / Publish controls
- Color contrast: neon green on charcoal must meet WCAG AA for text CTAs (adjust token if needed)
- Motion reduce path must not hide copy or CTAs
- Page usable with CSS disabled / JS disabled: all sections’ text and links present in HTML (images may be empty alt if decorative; informative assets get real alt)

---

## 11. Analytics, forms, and third parties

| Concern | MVP approach |
| --- | --- |
| Analytics | Plausible / GA4 / etc. — load idle or after consent; never block render |
| Waitlist / signup | Link to app auth **or** form POST to serverless / Form provider |
| Chat widgets | Out of MVP |
| Cookie banner | Only if analytics/region require it; keep non-blocking |

---

## 12. Deploy pipeline

1. `npm run build` → `dist/`
2. Upload `dist/` to bucket
3. Invalidate CDN paths for `index.html` + bot files (hashed assets can skip invalidate)
4. Optional: GitHub Actions on `main` → deploy

**Environments:** `staging` bucket/distribution + `production`. Same artifact, different hosts.

**Headers (CDN/bucket metadata):**

- `Content-Type` correct for `.html`, `.xml`, `.txt`, fonts, images
- `Content-Security-Policy` baseline (tighten as scripts settle)
- `Referrer-Policy`, `X-Content-Type-Options: nosniff`
- HTTPS redirect + HSTS at CDN

---

## 13. Extensibility (base we can build on)

| Future need | How this architecture absorbs it |
| --- | --- |
| Pricing / legal pages | Additional static HTML routes + sitemap + llms.txt links |
| Blog / docs | Separate static app (Astro) or subdomain; keep marketing CDN contract |
| A/B hero copy | Edge A/B or two static variants + analytics — avoid full SSR unless needed |
| i18n | `/en/`, `/ja/` static trees + hreflang |
| Design system share with dashboard | Extract `tokens.css` later; do not couple landing to dashboard runtime now |

---

## 14. Build scope (tech MVP)

**In**

- Static build → CDN-ready `dist/`
- Performance phases §4
- SEO head + JSON-LD §6
- `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` §7
- Motion modules for M1–M3 with reduced-motion path §8
- Image optimization pipeline §9
- Deploy docs / scripts for S3+CDN (or chosen host)

**Out**

- SSR framework as primary renderer
- Auth implementation on the marketing origin
- Full docs site
- Heavy WebGL / Lottie unless re-scoped

---

## 15. Acceptance criteria

- [ ] First HTML response contains full hero copy, H1, CTAs, and chamber section text (crawlable without JS)
- [ ] Lighthouse / field-ish check: LCP / CLS / INP meet targets in §4 on a throttled mobile profile
- [ ] Hero image is the only eager LCP candidate; chamber art is lazy
- [ ] Hashed static assets cache long-term; HTML revalidates
- [ ] `robots.txt` and `sitemap.xml` live at site root and validate
- [ ] `llms.txt` and `llms-full.txt` live at site root and match product narrative
- [ ] JSON-LD validates (no feature fiction)
- [ ] M1–M3 ship; `prefers-reduced-motion: reduce` disables decorative motion without losing content
- [ ] JS-disabled: page remains readable and CTAs work as links
- [ ] Deploy path documented and repeatable (staging + production)

---

## 16. Relationship to other specs

| Doc | Owns |
| --- | --- |
| `application-spec.md` | Product modules & SDK truth |
| `landing-page-product-spec.md` | Narrative, sections, brand, motion *intent*, SEO copy direction |
| `landing-page-tech-spec.md` | How we build, host, load, animate, and expose the page to crawlers & AI |

If hosting model or bot-file set changes, update this file in the same PR as the implementation.
