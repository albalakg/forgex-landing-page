# Product Requirement Document (PRD) / Product Specification

**Project Name:** ForgeX (Game Backend-as-a-Service)

This document is the absolute source of truth for building the MVP of ForgeX — a plug-and-play Game Backend-as-a-Service (BaaS) for mobile game developers (primarily Unity).

## 1. Executive Summary & Core Value Prop

| Field | Detail |
| --- | --- |
| **Product Category** | Game Backend-as-a-Service (BaaS) / Developer Tools (DevTools) |
| **Target Audience** | Indie and mid-sized mobile game studios |
| **Core Mission** | Provide production-ready, secure, scalable game backend infrastructure out-of-the-box via a Unity SDK and REST APIs — so studios ship live game systems without building server architecture from scratch |
| **Aesthetic & Brand** | Dark high-fantasy forge aesthetic: obsidian backgrounds, electric neon-green accents, chiseled “FORGE” stone branding, and a stylized orc blacksmith as the product mascot. Feels like a premium RPG command center, not a generic SaaS dashboard |

## 2. System Architecture & Tech Stack

- **Backend Application:** Node.js (Fastify or Express)
- **Client SDK:** C# SDK targeting Unity (iOS + Android)
- **Database Strategy:** Multi-tenant via logical separation
  - Single optimized database cluster; every collection/table enforces `game_id`
  - Strict application-layer query boundaries to prevent cross-tenant leakage
- **Caching / In-Memory:** Redis for leaderboard ranks, live config fan-out, and hot entity lookups
- **Object Storage:** Cloud object storage for game assets with CDN delivery and lazy-load URLs
- **Environments:** Per-project **Dev** and **Live** environment isolation (keys, data, configs, assets)
- **Communication:** Stateless REST for core modules; WebSockets or SSE for live configuration and analytics push updates

## 3. Core MVP Functional Modules

### Module 1: Authentication & Identity

- **Anonymous Login (Device ID):** Instant play. SDK sends device hardware ID; backend issues `player_id` + JWT session
- **Social Sign-In Bindings:** Link anonymous profiles to Google Play Games / Apple Sign-In for cross-device cloud save
- **Player Identity Profile:** Persistent identity surface (display name, avatar ref, level/XP hooks, linked providers)
- **Session Management:** Signed, short-lived tokens for all state mutations

### Module 2: Two Environments (Dev & Live)

- Every ForgeX project provisions **two isolated environments**: `dev` and `live`
- Separate API keys / secrets, data stores, configs, entity catalogs, and asset namespaces
- Dashboard environment switcher; SDK initializes against one environment explicitly
- Promote/publish flow: push validated Dev configs & entity definitions into Live without redeploying game clients
- Hard isolation: Dev traffic never mutates Live player data

### Module 3: Storage & Lazy-Loaded Assets

- Upload and manage binary game assets (textures, audio, catalogs, remote config payloads, promo creatives)
- Per-environment asset namespaces
- **Lazy-load delivery:** Clients request assets on demand via signed/CDN URLs; SDK helpers for cache keys and versioned asset manifests
- Versioning + content hashes so clients invalidate only what changed
- Access control tied to `game_id` + environment

### Module 4: Analytics + AI Insights

- Event ingestion API from the Unity SDK (session start, level complete, economy spend, IAP, funnel steps, custom events)
- Dashboard: core funnels, retention-style views, economy burn/earn, leaderboard engagement
- **AI Insights:** Automated natural-language summaries and anomaly flags over recent telemetry (e.g. “soft currency inflation after promo X”, “stage 7 drop-off spike”)
- Insights are advisory — they surface patterns; studios act via Management / config tools

### Module 5: Leaderboards

- Dashboard-configured boards (ID, sort asc/desc, reset rules)
- Secure score submission from clients
- Retrieval:
  - **Global Top N** (10 / 50 / 100)
  - **Around Me** — rank relative to neighbors
- Backed by Redis for fast rank reads

### Module 6: Economy / Resources

- Server-authoritative virtual currencies and resources (soft/hard currency, materials, energy, etc.)
- Balance reads + guarded mutations (grant, spend, transfer rules)
- Transaction ledger for auditability
- **Server-side IAP verification:** Apple / Google receipt validation before granting paid resources or entitlements
- Economy rules configurable per environment (prices, grant tables, spend costs)

### Module 7: Entity Support

Flexible, schema-driven game entities managed server-side and consumed by clients:

| Entity family (examples) | Purpose |
| --- | --- |
| **Stage / Level defs** | Progression maps, unlock gates, rewards |
| **User levels / XP** | Player progression curves and thresholds |
| **Weapons / Items / Gear** | Catalog entries with stats, rarity, unlock rules |
| **Promotions** | Timed offers, bundles, gift campaigns |
| **Custom entity types** | Studio-defined catalogs within the same entity framework |

- CRUD + versioning via Management System
- Clients fetch catalogs / single entities; support for delta sync after live config updates
- Entities can reference Storage assets (icons, prefabs remote refs)

### Module 8: Management System (Web Dashboard)

- Developer auth (studio sign-up / login)
- Project provisioning → `game_id` + environment secrets
- Unified control plane for:
  - Auth / identity settings
  - Environment switch + promote-to-live
  - Asset storage browser
  - Leaderboards
  - Economy resources & IAP products
  - Entity catalogs (stages, levels, weapons, promos, …)
  - Analytics views + AI insight feed
  - Live configuration publisher
- Data views: players, transactions, config revision history

### Module 9: Real Live Updates for Configurations

- Publish configuration revisions (entities, economy tables, promo windows, feature flags, remote knobs) without app store resubmits
- Clients subscribe via WebSocket/SSE or poll a revision endpoint
- On publish: clients receive update events → refetch affected catalogs / apply deltas
- Revision history, rollback, and environment-scoped publishes (Dev vs Live)
- HMAC-protected admin publish path; client fetch is authenticated per player/session as required

## 4. Security & Anti-Cheat Specifications

Write-heavy and economy-critical endpoints must be tamper-proof.

### HMAC-SHA256 Signature Validation

1. Unity SDK holds the environment `game_secret`
2. Critical payloads are signed with HMAC-SHA256 using the secret
3. Backend recalculates using the secret for that `game_id` + environment
4. Mismatch → request dropped as a malicious attempt

Additional rules:

- Never trust client-reported balances; economy mutations are server-authoritative
- IAP grants only after store verification succeeds
- Live publish requires dashboard-authenticated studio identity + project permissions

## 5. C# Unity SDK Interface Specifications

Clean async/await wrappers around `UnityWebRequest` / `HttpClient`.

```csharp
public class ForgeXClient {
    public static async Task Initialize(string gameId, string gameSecret, ForgeXEnvironment env);

    public static class Auth {
        public static async Task<PlayerProfile> LoginWithDeviceId();
        public static async Task LinkAppleAccount(string appleToken);
        public static async Task LinkGooglePlay(string googleToken);
    }

    public static class Leaderboards {
        public static async Task SubmitScore(string leaderboardId, long score);
        public static async Task<List<LeaderboardEntry>> GetTopScores(string leaderboardId, int limit);
        public static async Task<AroundMeResult> GetAroundMe(string leaderboardId, int radius);
    }

    public static class Economy {
        public static async Task<BalanceSnapshot> GetBalances();
        public static async Task<SpendResult> Spend(string resourceId, long amount, string reason);
        public static async Task<VerificationResult> VerifyReceipt(string platform, string receiptData);
    }

    public static class Entities {
        public static async Task<T> GetEntity<T>(string type, string id);
        public static async Task<List<T>> GetCatalog<T>(string type);
    }

    public static class Storage {
        public static async Task<AssetHandle> GetAsset(string assetKey);
        // Lazy-load: resolve URL + version; download when gameplay needs it
    }

    public static class Analytics {
        public static Task Track(string eventName, Dictionary<string, object> props);
    }

    public static class Config {
        public static async Task<ConfigRevision> GetLatest();
        public static void OnLiveUpdate(Action<ConfigRevision> handler);
    }
}
```

## 6. Out of Scope for MVP

- Synchronous P2P or authoritative matchmaker / lobby servers (ForgeX MVP is state/data-driven)
- Push notification engines or commercial ad-network integrations
- Full ML model training pipelines (AI Insights uses managed/LLM summarization over existing telemetry, not custom model training)
- Cross-game / multiplayer dedicated game servers

## 7. Success Criteria (MVP)

- Studio can create a project, switch Dev/Live, and ship a Unity client against Dev in under a day
- Auth, leaderboards, economy (incl. verified IAP), entities, and lazy assets work via SDK
- Config publish in Live reaches subscribed clients without a client binary update
- Dashboard surfaces analytics + at least one actionable AI insight per active project with traffic
