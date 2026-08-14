# Landing Page Product Specification

**Product:** ForgeX  
**Surface:** Marketing landing page (`/` and related marketing routes)  
**Depends on:** [`application-spec.md`](./application-spec.md)  
**Status:** Source of truth for landing UX, narrative, section structure, and asset use

---

## 1. Purpose

Sell ForgeX as the game backend studios *forge* — not rent as generic cloud plumbing.

The page must make a mobile/Unity studio feel: *“This is built for games.”* Identity, environments, assets, economy, entities, leaderboards, analytics, and live config should read as game systems first and infrastructure second.

**Primary conversion:** Start Building (project / waitlist / dashboard signup — whatever the live funnel is).  
**Secondary conversion:** View Docs / API.

---

## 2. Audience & Jobs-to-be-Done

| Audience | What they need to believe in one scroll |
| --- | --- |
| Indie Unity studio | I can ship auth, economy, boards, and remote content without a backend hire |
| Small mid-size mobile team | Dev/Live, live config, and analytics won’t trap us in ops hell |
| Technical founder / lead | Security (HMAC, server IAP) and entity model are production-grade |

**Jobs the page must do**

1. Brand recognition in the first viewport (ForgeX = orc forge, not another green SaaS)
2. Explain the full MVP system in game language
3. Prove “live ops” (Dev → Live, config push, lazy assets)
4. Drive signup without drowning the hero in feature debris

---

## 3. Brand & Vibe (non-negotiable)

ForgeX already has a locked visual language. The landing **preserves** it; it does not invent a second aesthetic.

| Token | Direction |
| --- | --- |
| **World** | Obsidian forge / high-fantasy magitech — runes, anvil, hammer, stone logo |
| **Mascot** | Stylized orc smith / warrior with neon-green runic armor |
| **Primary accent** | Electric neon green (energy, CTAs, live indicators) |
| **Secondary heat** | Ember orange (sparks, forge metal, competitive clash) |
| **Surfaces** | Deep charcoal / black with atmospheric depth (gradients, forge haze, subtle grid or stone — not flat fills) |
| **Logo** | Stone “X FORGE” / “FORGEX” with green lightning (`assets/logo-transparent.png`, `assets/logo-scene.png`) |
| **UI chrome** | Clean modern type for body/UI; brand mark stays chiseled/stone. Avoid Inter/Roboto/Arial defaults |
| **Tone of voice** | Confident, short, game-native. Prefer *forge / ship / dominate / live ops* over *leverage / solutions / seamless synergy* |

### Gamification principles (landing, not the product dashboard)

The page itself should feel like entering a game hub:

- Sections are **quests / chambers**, not feature cards in a SaaS grid
- Character assets act as **NPC guides** for each chamber
- Motion = presence (hammer strike, rune pulse, environment switch) — 2–3 intentional motions minimum, not particle spam
- Progress metaphor optional: a thin “path through the forge” as the user scrolls (spell ring / rune trail) — never a cluttered achievement HUD in the hero
- **No cards in the hero.** Elsewhere, avoid card grids unless they enable a real interaction (e.g. Dev/Live toggle demo)

### Explicit anti-patterns

- Generic purple SaaS gradients, cream+terracotta “AI brochure,” broadsheet newspaper layouts
- Inset hero media, floating sticker badges, pill clusters, stat strips in the first viewport
- Replacing brand with a headline that would work for any BaaS after removing the nav

---

## 4. Asset Map

Use existing art; do not invent competing mascots.

| Asset | Role on landing |
| --- | --- |
| `assets/logo-scene.png` / `logo-transparent.png` | Brand mark, nav, loading/forge moments |
| `assets/orc_forge-transparent.png` | Hero forge action — primary craft metaphor |
| `assets/orc-transparent.png` | Alternate hero / “enter the forge” presence |
| `assets/orc_welcome-transparent.png` | Auth & Identity chamber |
| `assets/orc_guard-transparent.png` / `orc_guard2-transparent.png` | Security / trust beat (HMAC, environments sealed) |
| `assets/orc_payment-transparent.png` | Economy & Resources |
| `assets/orc_promo-transparent.png` | Promotions / entity catalog / rewards |
| `assets/orc_pvp-transparent.png` | Leaderboards / competitive ops |
| `assets/orc_contact-transparent.png` | Final CTA / contact / “sealed invitation” |
| `assets/spell_ring_transparent.png` | Motif: section transitions, live-update pulse, environment portal |
| `docs/reference/header*.png` | Composition & lighting reference only (hero layout, CTA treatment, atmosphere) — not pixel-perfect mocks to clone |

---

## 5. Information Architecture

Single long page. One job per section. Rough scroll order:

1. **Hero — Enter the Forge**
2. **The Arsenal — MVP systems overview** (story spine, not a dashboard)
3. **Identity**
4. **Two Realms (Dev & Live)**
5. **Vault — Storage & lazy assets**
6. **War Table — Leaderboards**
7. **economy — Economy & resources**
8. **Codex — Entities**
9. **Command — Management system**
10. **Live Pulse — Real-time config**
11. **analytics — Analytics + AI insights**
12. **Final summons — CTA**

Optional thin footer: Docs, API, Pricing (if exists), Login, legal.

Nav can jump to chambers; keep labels short (Docs, API, Pricing, Login). Feature names in nav are optional — prefer fewer links so brand stays dominant.

---

## 6. Section Specs

### 6.1 Hero — Enter the Forge

**One composition.** Full-bleed forge atmosphere (edge-to-edge visual plane). Brand is hero-level — logo / wordmark must survive the “remove the nav” brand test.

**Allowed in first viewport**

- ForgeX brand (logo or monumental wordmark)
- One headline
- One short supporting sentence
- One CTA group (primary + optional secondary)
- One dominant visual (orc forging / logo-scene integrated into the world)

**Forbidden in first viewport**

- Stats, schedules, feature grids, pricing chips, floating badges, secondary promos

**Copy direction (examples — finalize in content pass)**

- Headline energy: *Forge your game’s backend.* / *The game backend, forged.*
- Support: Plug-and-play Unity SDK. Auth, economy, entities, live config — without building the server stack.

**CTAs**

- Primary: **Start Building** (neon fill + restrained glow matching brand)
- Secondary: **View Docs** (ghost / outline)

**Motion (required)**

1. Soft forge ember / spark drift or hammer-impact light kick on load
2. Brand or CTA green energy settle (logo lightning or button awake)
3. Optional parallax between orc and background arch/runes — subtle

**Reference:** `docs/reference/header3.png` for hierarchy; prefer ForgeX naming + assets from `/assets`.

---

### 6.2 The Arsenal — Systems spine

**Job:** Show the MVP as a single forged toolkit before deep dives.

Present the nine MVP pillars as a **horizontal forge rail / rune path** (not a Bootstrap card grid):

1. Auth & Identity  
2. Dev & Live  
3. Storage  
4. Analytics + AI  
5. Leaderboards  
6. Economy  
7. Entities  
8. Management  
9. Live Updates  

One headline + one sentence. Interaction optional: hover/focus highlights a chamber and scrolls or cross-fades the matching orc. If interaction is cut for MVP build time, a composed rail with icons + labels is enough.

---

### 6.3 Identity

**Asset:** `orc_welcome-transparent.png`  
**Product hook:** Anonymous device login, social bind, player profile, sessions.

**Narrative:** Players enter the world in one tap; progress binds when they’re ready.

**Layout:** Full-bleed or large character plane + concise copy + single proof line (e.g. Device ID → JWT → optional Apple/Google link). No card stack.

---

### 6.4 Two Realms (Dev & Live)

**Motif:** `spell_ring_transparent.png` as portal / realm seal; green vs ember as realm tint if useful.  
**Product hook:** Isolated keys, data, configs, assets; promote Dev → Live.

**Narrative:** Train in the practice forge. Ship in the live forge. Same tools, sealed walls.

**Signature interaction (strongly preferred):** A **Dev | Live** switch that restyles the section atmosphere and label (keys, data, config) — this is an allowed interactive “card-like” control because it teaches the product.

---

### 6.5 Vault — Storage & lazy assets

**Asset:** Guard orc optional; spell ring / forge metal language for “vault.”  
**Product hook:** Upload, version, CDN/lazy URLs, manifests, env namespaces.

**Narrative:** Heavy loot stays in the vault until the client needs it — faster boots, smaller binaries, live content swaps.

Keep to one idea: **lazy load by design.**

---

### 6.6 War Table — Leaderboards

**Asset:** `orc_pvp-transparent.png`  
**Product hook:** Configurable boards, secure submit, Top N + Around Me, Redis-speed ranks.

**Narrative:** Competition without standing up your own rank service.

Visual: clash energy (green vs orange) supports “competitive” without needing a fake leaderboard widget full of dummy rows in the first fold of this section — one sample rank strip max if it helps comprehension.

---

### 6.7 economy — Economy & resources

**Asset:** `orc_payment-transparent.png`  
**Product hook:** Server-authoritative balances, ledger, spend/grant, Apple/Google receipt verify before grants.

**Narrative:** Gold only leaves the chest when the forge says so — anti-cheat economy + real-money trust.

---

### 6.8 Codex — Entities

**Asset:** `orc_promo-transparent.png` (promos/loot) + mention weapons / stages / user levels in copy  
**Product hook:** Schema-driven catalogs — stages, user levels, weapons, promotions, custom types; versioned; asset refs.

**Narrative:** Your game’s codex lives on the server — change a weapon, stage reward, or promo without waiting on store review *when paired with Live Updates*.

Avoid a 2×2 icon card farm. Prefer one composed “codex” visual with a short list of entity families.

---

### 6.9 Command — Management system

**Asset:** Forge orc / logo-scene as “workshop command.”  
**Product hook:** Studio login, project keys, unified dashboard for all modules, revision history.

**Narrative:** One command table for the whole backend — not six tabs across six vendors.

Screenshot of dashboard is optional later; for MVP landing, character + copy + 3–5 capability lines is enough. Do not fake a dense admin UI collage in the hero-of-this-section.

---

### 6.10 Live Pulse — Real-time configurations

**Motif:** Spell ring pulse / hammer strike  
**Product hook:** Publish revisions; clients subscribe (WS/SSE) or poll; delta refetch; rollback; env-scoped.

**Narrative:** Strike the anvil once — Live clients feel the new shape of the game.

**Motion:** Ring pulse or green shockwave on a “Publish” demo control — best place for a micro-interactive.

---

### 6.11 analytics — Analytics + AI insights

**Tone:** War-room analytics, not purple “AI magic.”  
**Product hook:** Event ingest, funnels/economy views, AI summaries & anomaly flags.

**Narrative:** See what players do. Hear what the data is whispering — then change the codex and push live.

Show one example insight line in product voice, e.g. *“Stage 7 drop-off up 22% since Promo Pack landed.”* — not a fake analytics dashboard full of charts.

---

### 6.12 Final summons

**Asset:** `orc_contact-transparent.png`  
**Job:** Repeat primary CTA with emotional close.

Copy energy: The forge is lit. Bring your game.  
CTA: **Start Building** (+ Docs). Envelope / wax-seal motif can dress the CTA without becoming a sticker pile.

---

## 7. Messaging Pillars (aligned to app MVP)

| Pillar | Landing promise | Product proof |
| --- | --- | --- |
| **Identity** | Players in instantly; progress that travels | Device auth + social link + sessions |
| **Two realms** | Safe iteration, clean production | Dev/Live isolation + promote |
| **Vault** | Content without binary bloat | Storage + lazy manifests |
| **War table** | Ranks that scale | Leaderboards + Redis |
| **economy** | Economy you can trust | Server balances + IAP verify |
| **Codex** | Game data as living entities | Stages, levels, weapons, promos, … |
| **Command** | One place to run it | Management dashboard |
| **Live pulse** | Change the game after ship | Config WS/SSE + revisions |
| **analytics** | Know + act | Analytics + AI insights |

---

## 8. Motion Spec (minimum ship set)

Ship at least three intentional motions across the page:

1. **Hero awaken** — load settle (sparks / energy / orc presence)
2. **Realm switch or Live publish pulse** — teaches Dev/Live or live config
3. **Scroll chamber entrance** — each major section fades/slides character + headline once (respect `prefers-reduced-motion`)

Do not add ambient particle systems that compete with CTAs.

---

## 9. Responsive Behavior

| Breakpoint | Behavior |
| --- | --- |
| **Desktop** | Brand + copy left or integrated; dominant character/full-bleed right or world behind type — match reference energy |
| **Tablet** | Maintain full-bleed atmosphere; scale character; keep CTA group above the fold when possible |
| **Mobile** | Brand + headline + support + CTAs stack first; character becomes atmospheric backdrop or below-fold continuation — still full-bleed, not a rounded inset thumbnail. One column. Chambers stack with one asset each |

Touch targets for Dev/Live and Publish demos must be ≥ 44px.

---

## 10. Content & SEO Shell

- **Title:** ForgeX — Game Backend, Forged  
- **Meta:** Unity-ready Game BaaS: auth, Dev/Live, economy, entities, leaderboards, lazy assets, analytics, and live config  
- **H1:** One only — in hero  
- Open Graph: logo-scene or forge hero still

Exact strings can iterate; pillars above must stay true.

---

## 11. Build Scope for Landing MVP

**In**

- Single landing page implementing sections 6.1–6.12
- Brand tokens (CSS variables), fonts, motion, asset wiring from `/assets`
- Primary + secondary CTAs wired to real destinations (or placeholders clearly marked)
- Dev/Live interactive teaching control **or** Live publish pulse (at least one)

**Out (unless explicitly pulled in)**

- Full docs site, blog, pricing calculator
- Working dashboard embeds
- Auth implementation on the marketing site itself
- Localization

---

## 12. Acceptance Criteria

- [ ] First viewport fails the brand test if ForgeX marks are removed (orc/forge world alone still reads on-brand)
- [ ] Hero contains only brand, one headline, one support line, CTA group, dominant visual
- [ ] All nine MVP modules from `application-spec.md` appear in the page narrative
- [ ] Each deep section uses the mapped orc/motif asset where specified
- [ ] Page feels gamified (chambers, forge metaphor, NPC guides) without fake game HUDs cluttering the hero
- [ ] ≥ 2–3 intentional motions; reduced-motion respected
- [ ] Readable and usable on mobile and desktop
- [ ] CTAs obvious; no competing promo stickers on hero art

---

## 13. Relationship to Application Spec

| App module | Landing chamber |
| --- | --- |
| Authentication & Identity | Identity |
| Two Environments (Dev & Live) | Two Realms |
| Storage, Lazy-Loaded Assets | Vault |
| Analytics + AI Insights | analytics |
| Leaderboards | War Table |
| Economy/Resources | economy |
| Entity Support | Codex |
| Management System | Command |
| Real Live Updates for Configurations | Live Pulse |

If `application-spec.md` changes a module name or MVP boundary, update this file in the same PR.
