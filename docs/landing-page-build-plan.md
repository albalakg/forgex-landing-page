# Landing Page Build Plan

**Product:** ForgeX  
**Purpose:** Execute the landing page in ordered steps. Each step includes a **copy-paste prompt** that is self-contained enough for an AI agent to (1) produce a short implementation plan, then (2) implement and verify.  
**Depends on:** [`landing-page-product-spec.md`](./landing-page-product-spec.md), [`landing-page-tech-spec.md`](./landing-page-tech-spec.md), [`application-spec.md`](./application-spec.md)

---

## How to use this plan

1. Run steps **in order**. Do not skip ahead unless the prior step’s acceptance checklist is green.
2. For each step: paste the **Agent prompt** into a new agent chat (or continue the same chat if context is still fresh).
3. The agent must **plan first** (short, concrete), then **implement**, then **verify** against the step checklist.
4. Specs win over improvisation. If something conflicts, prefer: product-spec (UX/brand) → tech-spec (architecture) → this plan (sequencing).
5. After each step, leave the repo in a runnable state (`npm install` / `npm run dev` / `npm run build` as applicable).

### Global agent rules (apply to every step)

- Read the listed docs **before** planning or coding.
- Prefer small, focused diffs; no drive-by refactors outside the step scope.
- Do not invent product features beyond `application-spec.md`.
- Preserve ForgeX brand: neon green + ember on charcoal forge world — **not** purple SaaS, cream+terracotta, or newspaper layouts.
- No cards in the hero. No inset/rounded hero media cards. Full-bleed atmosphere.
- Static HTML + Vite (or equivalent static build) → CDN. **No** React/Vue SPA as the primary document.
- Ship progressive enhancement: page must remain readable and CTAs must work with JS disabled.
- Respect `prefers-reduced-motion` whenever motion is touched.
- Do not commit secrets. Do not deploy unless the step explicitly asks for deploy wiring (Step 10).
- End every step with: what changed, how to run it, and checklist results.

### Suggested execution rhythm per prompt

```text
1. Read required files
2. Output a brief PLAN (files to touch, approach, risks, out-of-scope)
3. Wait only if the user asked to approve plans; otherwise proceed to implement after the plan
4. Implement
5. Run build / smoke-check
6. Report acceptance checklist (pass/fail) + handoff notes
```

---

## Step map

| Step | Name | Outcome |
| --- | --- | --- |
| 1 | Project scaffold | Vite static site, folders, scripts, empty shells |
| 2 | Design tokens & chrome | CSS variables, fonts, nav/footer, base atmosphere |
| 3 | Hero | Brand-first full-bleed first viewport + critical CSS path |
| 4 | Chambers markup & layout | All sections 6.2–6.12 structured, wired assets, responsive stacks |
| 5 | Performance & media pipeline | Lazy load, image variants, preload rules, load phases |
| 6 | Motion system | M1 hero awaken + M3 chamber entrances + reduced-motion gate |
| 7 | Interactives | Dev/Live realm switch and/or Live publish pulse (M2) |
| 8 | SEO + bot/AI files | Meta, JSON-LD, robots, sitemap, llms.txt, llms-full.txt |
| 9 | Hardening pass | A11y, CLS, mobile QA, Lighthouse targets, copy polish |
| 10 | Deploy pipeline | S3+CDN (or equivalent) build → upload → cache headers → docs |

---

## Step 1 — Project scaffold

**Goal:** Create the static landing project skeleton so later steps only fill content, styles, and motion.

**Prerequisite:** Specs exist under `docs/`. Source art may live under `assets/` (or will be added later).

### Agent prompt

```text
# ForgeX Landing — Step 1: Project scaffold

You are a senior frontend engineer building the ForgeX marketing landing page as a **static site** for S3 + CDN.

## Operating mode
1. Read the required docs fully before doing anything else.
2. Write a short PLAN (max ~15 bullets): folder layout, tooling choices, scripts, files you will create, and what you will NOT do in this step.
3. Implement the plan.
4. Verify with install + build.
5. Report checklist + handoff for Step 2.

## Required reading (must open)
- `docs/landing-page-tech-spec.md` — especially §§3, 5, 14
- `docs/landing-page-product-spec.md` — §§1, 3, 5 (context only; do not build sections yet)
- `docs/landing-page-build-plan.md` — Step 1 + Global agent rules

## Goals for this step
- Initialize a Vite (vanilla) static project at the repo root (or clearly documented subfolder if root already conflicted — prefer root).
- Match the tech-spec repository contract as closely as practical:
  - `src/index.html`
  - `src/styles/` (stub `tokens.css`, `critical.css`, `main.css`)
  - `src/scripts/` (`main.js` stub + empty `motion/` folder)
  - `public/` for root crawl files later (create empty placeholders or `.gitkeep`; real bot content is Step 8)
  - `assets/` for source art (do not delete existing art if present)
  - `dist/` as build output (gitignored)
- Add `package.json` scripts: `dev`, `build`, `preview`.
- Add sensible `.gitignore` (node_modules, dist, OS junk, env files).
- Minimal `index.html`: semantic shell only (`header`, `main`, `footer`), skip link stub, placeholder title “ForgeX”, no section content yet.
- `main.js` only boots a reduced-motion class gate stub and logs nothing noisy in production builds.
- Document in a short `README.md`: how to install, run, build, preview; link to the three docs specs.

## Hard constraints
- NO React/Vue/Svelte SPA framework.
- NO section designs, hero art, animations, SEO bot file content, or deploy scripts yet.
- NO purple SaaS starter templates.
- Keep dependencies minimal (Vite only is ideal for this step).
- Do not invent fake product copy beyond a one-line placeholder.

## Acceptance checklist
- [ ] `npm install` works
- [ ] `npm run dev` serves the shell page
- [ ] `npm run build` emits `dist/` with `index.html`
- [ ] Folder structure matches tech-spec intent
- [ ] README explains commands
- [ ] No chamber/hero implementation yet (intentionally thin)

## Done when
Scaffold is runnable and ready for design tokens in Step 2.
```

---

## Step 2 — Design tokens & page chrome

**Goal:** Lock brand CSS variables, typography, and global chrome so every later section inherits the forge look.

### Agent prompt

```text
# ForgeX Landing — Step 2: Design tokens & page chrome

You are a senior UI engineer establishing the ForgeX visual system for a static marketing page.

## Operating mode
1. Read required docs.
2. PLAN: token list, font choices, chrome structure, anti-patterns you will avoid.
3. Implement tokens + base styles + nav/footer chrome.
4. Verify in browser (dev server): dark forge atmosphere visible; no flat white SaaS default.
5. Report checklist + handoff.

## Required reading
- `docs/landing-page-product-spec.md` — §3 Brand & Vibe, §9 Responsive, anti-patterns
- `docs/landing-page-tech-spec.md` — §§3.1, 9.2, 10
- `docs/landing-page-build-plan.md` — Step 2 + Global agent rules
- Inspect existing logo/art under `assets/` if present
- Optional composition reference: `docs/reference/header*.png` (lighting/hierarchy only — do not pixel-clone)

## Goals
- Implement `src/styles/tokens.css` with CSS variables for:
  - Surfaces (obsidian / charcoal depths)
  - Neon green primary accent
  - Ember orange secondary
  - Text colors / muted text
  - Spacing scale, radius (restrained — not pill-everything), focus ring, z-index layers
  - Motion durations/easing tokens (even if unused until Step 6)
- Choose and self-host (or clearly vendor with download into repo) **expressive display + clean body** fonts.
  - FORBIDDEN defaults: Inter, Roboto, Arial, system-ui-only as the brand look.
  - Prefer woff2; `font-display: swap` (or document if optional for display).
- Build global atmosphere in `critical.css` / `main.css`:
  - Deep gradient / forge haze background (not flat single fill)
  - Base typography, links, buttons (primary neon CTA + ghost secondary)
- Implement real page chrome:
  - Sticky/compact header with ForgeX logo mark + short nav (Docs, API, Pricing?, Login) — placeholders OK with `#` or TODO hrefs marked clearly
  - Skip link working
  - Thin footer with legal/docs placeholders
- Wire styles into `index.html` appropriately (critical vs main split can be preliminary; refine in Step 5).

## Hard constraints
- Do NOT build the full hero composition or chambers yet (hero can remain an empty `<section>` landmark).
- Do NOT add card grids, pill clusters, stat strips, or purple gradients.
- Buttons/CTAs must be usable and keyboard-focusable with visible focus.
- Keep HTML crawlable and simple.

## Acceptance checklist
- [ ] Tokens cover brand colors + type + spacing
- [ ] Fonts are not Inter/Roboto/Arial defaults
- [ ] Page background has atmospheric depth
- [ ] Nav + footer render on mobile and desktop
- [ ] Primary/secondary button styles exist
- [ ] `npm run build` still succeeds

## Done when
Any new section can reuse tokens/chrome without reinventing the palette.
```

---

## Step 3 — Hero (Enter the Forge)

**Goal:** Ship the first viewport as one brand-first composition with a fast critical path.

### Agent prompt

```text
# ForgeX Landing — Step 3: Hero — Enter the Forge

You are a senior product designer-engineer implementing the ForgeX landing hero. Brand recognition in the first viewport is non-negotiable.

## Operating mode
1. Read required docs + inspect hero assets + reference images.
2. PLAN: layout composition (desktop/mobile), asset choice, LCP strategy, copy finalization, what stays out of the first viewport.
3. Implement hero HTML/CSS (motion deferred to Step 6 — only static “settled” look required now).
4. Verify brand test + mobile stack.
5. Report checklist + handoff.

## Required reading
- `docs/landing-page-product-spec.md` — §6.1 Hero, §3 Brand, §4 Asset map, §8 Motion (intent only), §10 SEO copy direction, §12 Acceptance
- `docs/landing-page-tech-spec.md` — §4 Phase 0–1, §4.1–4.2 (preload/LCP), §10 a11y
- `docs/reference/header*.png` — composition/lighting reference only
- Assets: prefer `assets/orc_forge-transparent.png` or `orc-transparent.png` + logo assets

## Goals
- One full-bleed hero composition (edge-to-edge visual plane). NOT an inset card, side panel media tile, or rounded floating image block.
- First viewport contains ONLY:
  1. ForgeX brand (logo/wordmark at hero-level prominence — must pass “remove the nav” brand test)
  2. One headline (single H1 for the whole page)
  3. One short supporting sentence
  4. One CTA group: Primary **Start Building** + Secondary **View Docs**
  5. One dominant visual (orc forge / integrated logo-scene world)
- Copy direction examples from product-spec; finalize concise game-native wording (forge/ship — not corporate fluff).
- Mobile: brand + headline + support + CTAs stack first; character becomes atmosphere/backdrop or continuation — still full-bleed, not a thumbnail card.
- Prepare LCP correctly even if image pipeline is refined in Step 5:
  - Hero image eager + fetchpriority high
  - width/height or aspect-ratio reserved to avoid CLS
- Keep critical CSS sufficient for hero first paint (refine split in Step 5 if needed).

## Hard constraints
- FORBIDDEN in first viewport: stats, feature grids, pricing chips, floating badges, sticker callouts, pill clusters.
- No cards in the hero.
- Do not implement scroll chamber animations or Dev/Live demos yet.
- Do not add particle spam canvases.
- Secondary pages (docs/signup) may use placeholder URLs if destinations unknown — mark clearly.

## Acceptance checklist
- [ ] Single page H1 in hero
- [ ] Brand survives nav-removal mental test
- [ ] Only allowed hero elements present
- [ ] Full-bleed atmosphere (not inset media card)
- [ ] CTAs obvious; keyboard accessible
- [ ] Mobile + desktop readable
- [ ] Build succeeds

## Done when
First viewport sells ForgeX identity and conversion without feature debris.
```

---

## Step 4 — Chambers markup & layout

**Goal:** Implement the full long-page IA (Arsenal through Final summons) as semantic sections with mapped assets and one-job layouts.

### Agent prompt

```text
# ForgeX Landing — Step 4: Chambers markup & layout

You are implementing the ForgeX landing narrative spine: chambers as quests, not a SaaS feature card farm.

## Operating mode
1. Read product section specs + asset map + application modules for truthfulness.
2. PLAN: section order, which asset per chamber, layout pattern per section, copy outline, where interactivity stubs go (Dev/Live, Publish) without full JS yet.
3. Implement all sections in HTML + CSS.
4. Smoke-check responsive stacks and JS-disabled readability.
5. Report checklist + handoff.

## Required reading
- `docs/landing-page-product-spec.md` — §§5–7 (IA + every section 6.2–6.12), §4 Asset map, §9 Responsive, gamification principles
- `docs/application-spec.md` — Modules 1–9 (do not invent features)
- `docs/landing-page-tech-spec.md` — §10 semantics; §5 layout
- `docs/landing-page-build-plan.md` — Step 4

## Goals
Implement these sections in order inside `<main>`:

1. The Arsenal — systems spine (forge rail / rune path — NOT Bootstrap card grid)
2. Identity — `orc_welcome-transparent.png`
3. Two Realms (Dev & Live) — spell ring motif; include accessible Dev|Live control markup (behavior in Step 7)
4. Vault — lazy assets narrative
5. War Table — `orc_pvp-transparent.png`
6. economy — `orc_payment-transparent.png`
7. Codex — entities; `orc_promo-transparent.png` as supporting art
8. Command — management system
9. Live Pulse — include Publish demo control markup (behavior in Step 7)
10. analytics — analytics + AI insights (war-room tone, not purple AI magic); one example insight line
11. Final summons — `orc_contact-transparent.png` + repeat CTAs

Rules per section:
- One purpose, one H2, usually one short supporting sentence + minimal proof lines
- Character/motif as NPC guide / visual anchor — not decorative noise
- Avoid card grids unless the control itself needs a contained interactive surface (Dev/Live is allowed)
- Wire images with correct paths; lazy attributes can be added now or finalized in Step 5
- Nav jump links optional; if present, keep labels short

## Hard constraints
- Do not turn chambers into dense admin UI mock collages.
- Do not add fake full analytics dashboards or giant dummy leaderboards (one sample rank strip max if helpful).
- Do not implement motion JS or SEO bot files in this step.
- Copy must stay game-native and true to application-spec.

## Acceptance checklist
- [ ] All chambers 6.2–6.12 present with H2s
- [ ] Mapped assets used where specified
- [ ] Arsenal is a rail/path, not a generic card grid
- [ ] Dev/Live + Publish controls exist in markup (even if inert)
- [ ] Mobile one-column stacks work
- [ ] JS-disabled: all copy and CTA links still available
- [ ] Build succeeds

## Done when
The full story scrolls end-to-end as a forge journey; polish/perf/motion come next.
```

---

## Step 5 — Performance & media pipeline

**Goal:** Enforce “fast first, then improve”: critical shell, lazy chambers, hashed assets, image variants.

### Agent prompt

```text
# ForgeX Landing — Step 5: Performance & media pipeline

You are a web performance engineer optimizing the ForgeX static landing page for LCP/CLS and progressive media loading.

## Operating mode
1. Read tech-spec performance model.
2. PLAN: critical vs deferred CSS, preload list, image pipeline approach, what stays eager vs lazy.
3. Implement pipeline + wire HTML.
4. Measure with build output sizes + Lighthouse (mobile throttling) if available; note scores honestly.
5. Report checklist + handoff.

## Required reading
- `docs/landing-page-tech-spec.md` — §4 entire (phases, lazy rules, hints, caching), §9 Image & font pipeline, §15 acceptance related to perf
- `docs/landing-page-product-spec.md` — hero vs chambers (what may be eager)
- Current `src/` implementation from Steps 1–4

## Goals
- Enforce load phases:
  - Phase 0: HTML + critical CSS + hero LCP image preload + primary font preload only
  - Phase 1: full CSS after first paint (non-blocking)
  - Phase 2: chamber images lazy (`loading="lazy"`, `decoding="async"`) + srcset/picture where practical
  - Phase 3 hooks: leave idle analytics slot commented or stubbed — do not add heavy third parties yet
- Image pipeline:
  - Produce WebP (AVIF optional) width variants for hero (~1280/1920) and chambers (~640/960/1280)
  - Preserve alpha for orc/logo PNGs where needed
  - Keep source art in repo; emit optimized derivatives via build script or documented tooling
  - Always reserve space (width/height or aspect-ratio) to protect CLS
- Ensure only the hero dominant visual is eager + `fetchpriority="high"`.
- Confirm hashed asset filenames in production build; HTML references updated by Vite.
- Document cache intent in README (hashed assets immutable; HTML revalidate) even if CDN wiring is Step 10.

## Hard constraints
- Do not preload all chamber images.
- Do not add animation libraries.
- Do not break JS-disabled readability.
- Avoid giant uncompressed PNGs in `dist/` if an optimization path is available; if tooling is heavy, ship a pragmatic script (e.g. sharp-based) and use it in build.

## Acceptance checklist
- [ ] Hero is the sole eager LCP image candidate
- [ ] Chambers lazy-load
- [ ] Preloads limited to LCP-critical resources
- [ ] Intrinsic sizing prevents obvious CLS from hero/chambers
- [ ] Production build outputs optimized (or clearly processed) media
- [ ] README documents media/build commands
- [ ] Lighthouse notes recorded (even if not yet green — list gaps for Step 9)

## Done when
Media and CSS loading strategy matches the tech-spec phase model.
```

---

## Step 6 — Motion system (M1 + M3)

**Goal:** Add intentional presence animations without hurting LCP or accessibility.

### Agent prompt

```text
# ForgeX Landing — Step 6: Motion system (Hero awaken + Chamber entrances)

You are implementing restrained, high-craft motion for ForgeX. Motion = presence, not particle spam.

## Operating mode
1. Read motion specs.
2. PLAN: CSS vs JS split, class names, IO thresholds, reduced-motion behavior, load timing (Phase 1/2).
3. Implement M1 + M3 only (M2 is Step 7; optional parallax M4 only if free and non-janky — default SKIP).
4. Verify with and without `prefers-reduced-motion`.
5. Report checklist + handoff.

## Required reading
- `docs/landing-page-product-spec.md` — §8 Motion Spec, §6.1 motion notes, gamification motion principles
- `docs/landing-page-tech-spec.md` — §8 entire (principles, inventory M1/M3, library policy)
- Existing `src/scripts/main.js` and styles from prior steps

## Goals
- **M1 Hero awaken:** after first paint / safe tick, add `.is-ready` (or equivalent). CSS keyframes for soft ember/energy settle and brand/CTA green energy — subtle.
- **M3 Chamber entrance:** IntersectionObserver adds `.is-inview` once per major section; CSS transform/opacity entrance for character + headline.
- **Reduced motion gate** in `main.js`:
  - If `prefers-reduced-motion: reduce`, add `motion-reduce`, apply final visible states immediately, do NOT load decorative motion modules.
  - Controls and content must remain visible.
- Defer motion modules; do not block Phase 0.
- Prefer CSS `transform`/`opacity` only. No library unless CSS truly cannot express M1 — if you add one, load async and justify in the report.
- No continuous heavy canvas, no ambient particle systems competing with CTAs.

## Hard constraints
- Do not implement Dev/Live or Publish interactions here (Step 7).
- Do not animate layout properties that cause reflow (`top`, `width`, huge blurs on full-bleed layers).
- Do not hide copy behind motion that never completes on reduced-motion devices.

## Acceptance checklist
- [ ] M1 runs on load (when motion allowed)
- [ ] M3 runs once per chamber on scroll enter
- [ ] Reduced-motion: no decorative animation; content visible
- [ ] Motion JS deferred; LCP path unchanged in intent
- [ ] Build succeeds; no console errors in happy path

## Done when
Page feels alive with ≥2 intentional motions and a solid a11y escape hatch.
```

---

## Step 7 — Interactives (M2)

**Goal:** Teach Dev/Live and/or live config with one polished micro-interaction.

### Agent prompt

```text
# ForgeX Landing — Step 7: Interactives — Dev/Live & Live publish pulse

You are implementing the product-teaching interactions for ForgeX Two Realms and/or Live Pulse.

## Operating mode
1. Read section specs for Two Realms + Live Pulse.
2. PLAN: which interaction is primary if time-boxed (prefer shipping BOTH if straightforward); state model; CSS variable theming; a11y for toggles/buttons.
3. Implement `src/scripts/motion/interactives.js` (or equivalent) + CSS.
4. Verify keyboard, touch ≥44px, reduced-motion still usable.
5. Report checklist + handoff.

## Required reading
- `docs/landing-page-product-spec.md` — §6.4 Two Realms, §6.10 Live Pulse, §8 Motion (item 2)
- `docs/application-spec.md` — Module 2 (environments), Module 9 (live updates)
- `docs/landing-page-tech-spec.md` — §8.2 M2, §8.3, §10 touch/focus
- Existing markup stubs from Step 4

## Goals
Ship **at least one**, preferably both:

### A) Dev | Live realm switch
- Accessible control (toggle or segmented buttons) with aria state
- Switching updates section atmosphere via CSS variables / root class (`data-realm="dev"|"live"`)
- Green vs ember tinting as realm cue is welcome if tasteful
- Labels teach isolation: keys / data / config sealed between realms
- This may be the rare “card-like” interactive surface — allowed because it teaches the product

### B) Live publish pulse
- A “Publish” demo control that triggers spell-ring pulse / green shockwave CSS animation
- Communicates: strike once → live clients feel the update
- Animation is one-shot / short; not infinite spam
- Under reduced-motion: instant state change / short opacity feedback without large movement

Hydrate these when the section nears viewport (Phase 2), not on initial critical path.

## Hard constraints
- Do not build a real backend publish or real env switching.
- Do not add fake complex dashboards.
- Do not require a heavy animation library.
- Touch targets ≥ 44px.

## Acceptance checklist
- [ ] At least one of A/B fully working; both preferred
- [ ] Keyboard operable + visible focus
- [ ] Reduced-motion usable
- [ ] Teaches product concept in under 3 seconds of interaction
- [ ] Does not hurt hero LCP (deferred)
- [ ] Build succeeds

## Done when
M2 from the tech-spec inventory is satisfied.
```

---

## Step 8 — SEO + bot/AI files

**Goal:** Make the site crawlable for search engines and useful for AI agents.

### Agent prompt

```text
# ForgeX Landing — Step 8: SEO shell + bot/AI files

You are implementing discoverability for ForgeX: classic SEO plus llmstxt.org-style AI companion files.

## Operating mode
1. Read SEO/bot sections in specs + current page copy.
2. PLAN: head tags, JSON-LD types, robots policy recommendation, llms content outline.
3. Implement files + HTML head/JSON-LD.
4. Validate mentally against specs (no feature fiction); ensure files land at site root in `dist/`.
5. Report checklist + handoff.

## Required reading
- `docs/landing-page-product-spec.md` — §10 Content & SEO Shell
- `docs/landing-page-tech-spec.md` — §§6–7 entire
- `docs/application-spec.md` — for accurate product claims in llms-full
- Live `src/index.html` copy for consistency

## Goals

### HTML head
- `lang="en"`, canonical, title, meta description
- Open Graph + Twitter cards
- `theme-color` if appropriate
- OG image in `public/og/` (~1200×630) using logo-scene/forge still — create a reasonable OG asset from existing art if needed
- Favicon / apple-touch-icon from brand mark

### JSON-LD
- `Organization`
- `WebSite` (no SearchAction unless search exists)
- `SoftwareApplication` or `Product` for Game BaaS / Unity SDK
- Claims must match application-spec (no invented modules)

### Root files in `public/` (copied to CDN root)
1. `robots.txt` — allow search crawlers; include Sitemap line; document AI training allow/deny choice in a code comment in the PR/report (default: allow search/user AI bots; be explicit about training bots — pick one and state it)
2. `sitemap.xml` — canonical `/` (and any real extra routes if present)
3. `llms.txt` — llmstxt.org shape: single H1 ForgeX, blockquote summary, curated ## link sections
4. `llms-full.txt` — one-fetch Markdown: what/who/nine modules in chamber language/how to start/docs pointers

Use a placeholder production host if unknown (e.g. `https://forgex.example`) BUT centralize it in one config/constant/comment so Step 10 can replace easily.

## Hard constraints
- `llms.txt` is curated, not a dump of every asset URL.
- Do not use `llms.txt` as access control; robots.txt owns allow/deny.
- Do not add SSR.
- Keep JSON-LD in sync with visible page claims.

## Acceptance checklist
- [ ] Title/description/canonical/OG present
- [ ] JSON-LD present and non-fictional
- [ ] `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` appear at `dist/` root after build
- [ ] llms files match product narrative
- [ ] Single H1 still only in hero
- [ ] Build succeeds

## Done when
Search + AI companion surfaces are shippable with the static artifact.
```

---

## Step 9 — Hardening pass (a11y, responsive, perf QA)

**Goal:** Close acceptance gaps across product + tech specs before deploy wiring.

### Agent prompt

```text
# ForgeX Landing — Step 9: Hardening pass

You are doing a pre-launch hardening pass on the ForgeX landing page. No new features unless required to fix acceptance failures.

## Operating mode
1. Read acceptance criteria in product + tech specs.
2. PLAN: prioritized defect list from auditing the current page (a11y, responsive, perf, brand anti-patterns, content).
3. Fix highest-impact issues first.
4. Re-verify checklists.
5. Report remaining known risks for Step 10 / launch.

## Required reading
- `docs/landing-page-product-spec.md` — §12 Acceptance Criteria, §9 Responsive, §3 anti-patterns
- `docs/landing-page-tech-spec.md` — §15 Acceptance Criteria, §§4, 8, 10
- Full current implementation

## Audit & fix goals
- Brand test: first viewport still ForgeX without nav
- Hero budget still clean (no debris regressions)
- All nine MVP modules represented in narrative
- Motions M1–M3 present; reduced-motion OK
- Keyboard: skip link, nav, CTAs, Dev/Live, Publish
- Focus visible; contrast AA for text CTAs on charcoal (adjust tokens if needed)
- Mobile + desktop layouts; touch targets ≥44px on interactives
- CLS/LCP: fix obvious issues; aim at tech-spec targets; record Lighthouse mobile numbers
- JS disabled: readable + CTAs work
- Remove accidental cards/pill clusters/purple gradients if any crept in
- Ensure chamber images still lazy; hero still sole eager LCP candidate

## Hard constraints
- Do not start deploy infrastructure (Step 10).
- Do not expand scope into docs site, auth, or blog.
- Prefer fixing over rewriting the whole page.

## Acceptance checklist
- [ ] Product-spec §12 checklist reviewed item-by-item with pass/fail notes
- [ ] Tech-spec §15 checklist reviewed item-by-item with pass/fail notes
- [ ] Lighthouse (mobile) numbers captured in the step report
- [ ] No critical a11y blockers remaining
- [ ] Build succeeds

## Done when
Page is launch-candidate quality pending real hosting/domain in Step 10.
```

---

## Step 10 — Deploy pipeline (S3 + CDN)

**Goal:** Make `dist/` shippable with repeatable upload, cache headers, and environment notes.

### Agent prompt

```text
# ForgeX Landing — Step 10: Deploy pipeline (static hosting + CDN)

You are a platform-minded frontend engineer wiring deployment for a static ForgeX landing site.

## Operating mode
1. Read deploy section of tech-spec + current README.
2. PLAN: host choice (S3+CloudFront OR Cloudflare Pages/R2 — pick one concrete default, document alternatives briefly), cache headers, invalidate strategy, env split, CI outline.
3. Implement scripts/docs (and CI workflow if credentials pattern is standard). Do NOT require the user to paste secrets into the repo.
4. Replace placeholder canonical host if the user provided a real domain; otherwise keep a single CONFIG place clearly marked.
5. Report exact commands to deploy staging/production.

## Required reading
- `docs/landing-page-tech-spec.md` — §§3, 4.3 Caching, 12 Deploy, 15
- `docs/landing-page-build-plan.md` — Step 10
- Current bot files host placeholders from Step 8

## Goals
- Document and/or script:
  1. `npm run build` → `dist/`
  2. Upload to bucket/pages project
  3. Invalidate/purge `index.html` + bot files (hashed assets can be immutable)
- Set/cache header guidance:
  - `/assets/*` hashed → long-cache immutable
  - `index.html` → must-revalidate / short TTL
  - robots/sitemap/llms* → short TTL or purge on deploy
- Security header baseline notes: HTTPS, HSTS at CDN, `nosniff`, Referrer-Policy, CSP starter
- Staging vs production environments described
- Optional GitHub Actions workflow templated with secrets via GitHub Secrets (no raw keys committed)
- Update README with deploy runbook
- Ensure `Content-Type` for `.txt` / `.xml` / fonts is correct in docs/scripts

## Hard constraints
- No long-lived Node server for the marketing site.
- Do not commit AWS/Cloudflare secrets.
- Do not force-push or change git config.
- If real cloud credentials are unavailable, ship a complete runbook + scripts that are ready when credentials exist; do not fake a successful remote deploy.

## Acceptance checklist
- [ ] One recommended host path documented end-to-end
- [ ] Cache header strategy documented and encoded in script/config where possible
- [ ] Invalidate/purge strategy clear
- [ ] README runbook updated
- [ ] Bot files + HTML included in deploy artifact
- [ ] Placeholder domain replacement instructions clear
- [ ] Local `npm run build` still green

## Done when
A human can deploy staging/production from the runbook without reinventing architecture.
```

---

## Cross-step definition of done (whole project)

The landing MVP is complete when:

1. All Steps 1–10 checklists are green or explicitly waived in writing.
2. Product-spec §12 and tech-spec §15 are satisfied.
3. `dist/` is the single deployable artifact for CDN origin.
4. Motions M1–M3 exist with reduced-motion support.
5. `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` ship at site root.
6. First viewport remains brand-first, full-bleed, and uncluttered.

---

## Optional stretch (after Step 10 — not required)

Only if explicitly requested:

- Analytics idle loader (Plausible/GA4) + consent if needed
- Speculation Rules / prefetch on CTA hover
- Extra legal/pricing static routes + sitemap/llms updates
- M4 subtle parallax if mobile performance stays clean
