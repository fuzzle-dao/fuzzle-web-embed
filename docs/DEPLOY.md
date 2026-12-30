# Deploying the Fuzzle web embed

The v2 build (~1.7 GB under `bundles/20261230-pub3/`) exceeds [Vercel static upload limits](https://vercel.com/docs/limits/overview#general-limits). **Production should use Cloudflare Pages** (or another static host with large file support).

## Cloudflare Pages (recommended)

1. Create a Pages project (e.g. `fuzzle-embed`) connected to this repo, **production branch `main`**.
2. Build settings: **None** (deploy static output as-is). Output directory: **`.`** (repo root).
3. Add GitHub repo secrets (**Settings → Secrets and variables → Actions**), then re-run **Deploy embed to Cloudflare Pages** or push to `main`:
   - `CLOUDFLARE_API_TOKEN` — create at Cloudflare dashboard → **My Profile → API Tokens**; template **Edit Cloudflare Workers** or custom token with **Account → Cloudflare Pages → Edit**.
   - `CLOUDFLARE_ACCOUNT_ID` — Cloudflare dashboard → any zone → right sidebar **Account ID**.
4. Point **`embed.fuzzleprime.com`** CNAME to your `*.pages.dev` hostname (or add the custom domain in Pages). Until this is live, **play** proxies `/embed-bundles/` to embed but bundle files will 404 on Vercel (`.vercelignore` excludes `bundles/`).

## Vercel

Do **not** deploy the full v2 folder to Vercel. The PR preview for v2 is expected to fail with "Deployment was blocked".

**play.fuzzleprime.com** Wormholed loads part bundles via **jsDelivr** (`cdn.jsdelivr.net/gh/fuzzle-dao/fuzzle-web-embed@main/bundles/…`). This repo is **public** so that CDN can serve the `bundles/` tree without a separate Cloudflare deploy.

## After deploy

- OG Fuzzles: `?collection=fuzzles&id=710`
- Lost: `?collection=lost&id=9` (brain `mint_id`: `L9`)
- Stowaways: `?collection=stowaways&id=94` (brain `mint_id`: `D94`)

Hub / play set `NEXT_PUBLIC_FUZZLE_EMBED_SRC` / bundle URLs to this host when testing beta.