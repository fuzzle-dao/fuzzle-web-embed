# Public repository — safety and expectations

`fuzzle-dao/fuzzle-web-embed` is **public** so CDNs (jsDelivr) can serve the `bundles/` tree for **play.fuzzleprime.com**, the AI hub embed, and partners without a separate blob host.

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
- Unreleased stamps — only what is committed on `main` is visible; use private branches until ready

## Operational checklist

- [ ] Confirm leadership/IP OK with public 3D asset distribution (OG + Lost + Stowaways in `pub3`)
- [ ] Prefer pinned jsDelivr tag `@<commit-sha>` for production if you need immutable CDN (branch `main` updates when you push)
- [ ] GitHub **Dependabot / secret scanning** enabled on the org (recommended)
- [ ] Do not commit `.env`, signing keys, or Apple/Google store credentials

## Production consumers

| App | How it loads bundles |
| --- | --- |
| **play.fuzzleprime.com** | Default `bundles` / `furdata` → jsDelivr (`NEXT_PUBLIC_FUZZLE_EMBED_BUNDLES_URL` optional override) |
| **beta hub embed** | `embed.fuzzleprime.com` or `NEXT_PUBLIC_FUZZLE_EMBED_SRC` (player HTML); bundles via query or catalog |
| **Partners** | iframe + `fuzzle-embed.js`; see root `README.md` contract |