# Public repository — safety and expectations

`fuzzle-dao/fuzzle-web-embed` is **public** so CDNs (jsDelivr) can serve the `bundles/` tree for **play.fuzzleprime.com**, the AI hub embed, and partners without a separate blob host.

**IP / license:** Public visibility is not permission to use the embed in your product. See **[EMBED-LICENSE.md](./EMBED-LICENSE.md)** (official sites, signed partners, limited NFT-holder display, or written approval from Fuzzle DAO).

## What is in this repo

| Content | Sensitive? |
| --- | --- |
| Unity **WebGL player** (`Build/`, `index.html`, `fuzzle-embed.js`) | Client-only; shipped to browsers anyway |
| **Asset bundles** (`bundles/20261230-pub3/`, ~1.6 GB) | Game art and Addressables payloads — same assets players load in the embed |
| **Catalog** (`StreamingAssets/aa/catalog.bin`) | Public mapping from Fuzzle id → part bundle names |
| **Fur data** (`bundles/…/fur/`) | Groom simulation data for the web viewer |
| **docs**, **demo.html**, CI workflow | No credentials (Actions use secret *names* only) |

There is **no** `.env`, database URL, API key, or wallet material in this repository.

## Residual risks (expected for a web game)

1. **Art extraction** — Anyone can download `.bundle` files from jsDelivr or GitHub. That is the same class of risk as any WebGL/mobile client; bundle-access gating on `ai.fuzzleprime.com` limits *wallet-authenticated* app downloads, not determined public CDN scraping.
2. **Repo size / bandwidth** — Large clone; use shallow clone or CDN URLs in production, not `git clone` on edge servers every deploy.
3. **Third-party Unity assets** — Ensure your org’s licenses allow redistributing embedded store/plugin content inside these bundles (same obligation as shipping the game).

## What staying public does *not* expose

- Supabase, brain API keys, WalletConnect project secrets (those live in **fuzzle-play** / **fuzzle-ai-hub** env, not here)
- Private player PII or wallet pairing codes
- User wallets — the embed does not hold keys; it only renders a Fuzzle and plays WAVs the **parent page** supplies
- Unreleased stamps — only what is committed on `main` is visible; use private branches until ready

## Can strangers use this to cause harm?

| Concern | Reality |
| --- | --- |
| **Steal API keys from the repo** | Audited: no `.env`, no committed tokens; CI only references `secrets.CLOUDFLARE_*` by name. Enable GitHub **secret scanning** on the org (currently off on this repo). |
| **Steal player accounts / wallets** | No auth in this repo; iframe has no access to Cursor, Supabase, or wallet extensions unless a *host page* connects them. |
| **Abuse your AI brain (`ai.fuzzleprime.com`)** | `demo.html` uses **public** `POST /chat` and `POST /tts` (no app key, rate-limited on the brain). Production apps (e.g. Fuzzle AI Hub) must use **`POST /v1/chat/completions`** with a **server-side** `FUZZLE_GATEWAY_APP_KEY` — see `fuzzle-ai-package/deploy/BRAIN-SECURITY.md`. Never put that key in this repo or in `NEXT_PUBLIC_*` env vars. |
| **Host a fake “Fuzzle” site** | They can iframe your embed or mirror bundles (public art). Mitigation: your brand/trust, not repo visibility. Phishing that asks for a seed phrase is a **host-page** problem — don’t ask for wallets inside the embed. |
| **Burn your GitHub/jsDelivr bandwidth** | Possible at scale; impact is mostly CDN/GitHub, not user DBs. |
| **Reverse-engineer unreleased content** | Only builds committed to `main` (e.g. `20261230-pub3`) are visible; keep WIP stamps on private branches. |

### Low-sensitivity metadata in builds

`bundles/…/fur/index.json` may include a developer **machine path** in `"source"` (e.g. `/Volumes/...`). That is not a credential; strip it in the next Unity export if you want zero internal paths public.

### Embed `postMessage` hygiene (for *your* sites, not attackers)

Default `origin=*` on the raw embed page accepts messages from any parent. **Production hosts** (hub, play parent, partners) should pass a real `origin=` (as `fuzzle-embed.js` does with `location.origin`). That prevents random sites from driving `fuzzle:load` / `fuzzle:say` in an iframe they embed.

## Operational checklist

- [ ] Confirm leadership/IP OK with public 3D asset distribution (OG + Lost + Stowaways in `pub3`)
- [ ] Link [EMBED-LICENSE.md](./EMBED-LICENSE.md) from partner onboarding and any external integration docs
- [ ] Prefer pinned jsDelivr tag `@<commit-sha>` for production if you need immutable CDN (branch `main` updates when you push)
- [ ] GitHub **Dependabot / secret scanning** enabled on the org (recommended)
- [ ] Do not commit `.env`, signing keys, or Apple/Google store credentials

## Production consumers

| App | How it loads bundles |
| --- | --- |
| **play.fuzzleprime.com** | Default `bundles` / `furdata` → jsDelivr (`NEXT_PUBLIC_FUZZLE_EMBED_BUNDLES_URL` optional override) |
| **beta hub embed** | `embed.fuzzleprime.com` or `NEXT_PUBLIC_FUZZLE_EMBED_SRC` (player HTML); bundles via query or catalog |
| **Partners** | iframe + `fuzzle-embed.js`; see root `README.md` contract |