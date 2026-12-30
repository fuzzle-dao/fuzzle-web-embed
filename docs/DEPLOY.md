# Deploying the Fuzzle web embed

The v2 build (~1.7 GB under `bundles/20261230-pub3/`) exceeds [Vercel static upload limits](https://vercel.com/docs/limits/overview#general-limits). **Production should use Cloudflare Pages** (or another static host with large file support).

## Cloudflare Pages (recommended)

1. Create a Pages project (e.g. `fuzzle-embed`) connected to this repo, **production branch `main`**.
2. Build settings: **None** (deploy static output as-is). Output directory: **`.`** (repo root).
3. Add GitHub Actions secrets (if using the workflow in `.github/workflows/deploy-cloudflare-pages.yml`):
   - `CLOUDFLARE_API_TOKEN` — Pages Edit
   - `CLOUDFLARE_ACCOUNT_ID`
4. Point **`embed.fuzzleprime.com`** CNAME to your `*.pages.dev` hostname (or custom domain in Pages).

## Vercel

Do **not** deploy the full v2 folder to Vercel. The PR preview for v2 is expected to fail with "Deployment was blocked". Keep `embed.fuzzleprime.com` on Cloudflare after cutover.

## After deploy

- OG Fuzzles: `?collection=fuzzles&id=710`
- Lost: `?collection=lost&id=9` (brain `mint_id`: `L9`)
- Stowaways: `?collection=stowaways&id=94` (brain `mint_id`: `D94`)

Hub / play set `NEXT_PUBLIC_FUZZLE_EMBED_SRC` / bundle URLs to this host when testing beta.