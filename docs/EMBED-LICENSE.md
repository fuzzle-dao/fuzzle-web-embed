# Embed — license and permitted use

This document describes **who may use** the Fuzzle web embed (`fuzzle-embed.js`, Unity WebGL player, `bundles/`, fur data, and related assets). It is **not legal advice**. For a binding agreement, use a signed partner or commercial license from Fuzzle.

**Rights holder:** Fuzzle DAO and its affiliates (including Fuzzle Prime / `fuzzleprime.com`). All Fuzzle names, marks, character designs, and 3D assets are protected by copyright, trademark, and other intellectual property laws.

## Public repository ≠ permission to use

`fuzzle-dao/fuzzle-web-embed` is **public** so official products and CDNs can serve builds and bundles. **Making the code or art downloadable does not grant you a license** to embed Fuzzles on your site, app, or product.

## Who may use the embed without a separate written license

You may use the embed **only** if you fit one of these categories:

1. **Official Fuzzle Prime properties** — Sites and apps operated by or for Fuzzle DAO / Fuzzle Prime (for example `fuzzleprime.com`, `play.fuzzleprime.com`, the AI hub, connect/wallet flows, and other properties we designate in writing).

2. **Signed partners** — You have a **current, written agreement** with Fuzzle DAO (or its designee) that expressly allows the web embed, iframe integration, and/or use of the bundle CDN for your product.

3. **NFT holders (limited display)** — You hold a valid Fuzzle NFT (Fuzzles, Lost Fuzzles, or Stowaways, as applicable) in the wallet connected to your experience, and you use the embed **solely to display or interact with Fuzzles you own** in a non-commercial personal experience, **subject to** the collection terms and any license granted with the NFT. This does **not** include operating a public website, SaaS, game, or commercial service that embeds the player for third parties unless you also qualify as a partner or have written permission.

4. **Internal evaluation** — You may load `demo.html` **locally or on a private staging URL** to evaluate integration **before** signing a partner agreement. You must not ship that integration to production users without permission.

## Who is **not** allowed (without written permission)

If you are **not** an official property, **not** a signed partner, and **not** using the embed only for your own owned NFTs in the limited way above, you **may not**:

- Embed the player or `fuzzle-embed.js` on any public or commercial site or app  
- Link to or hotlink `embed.fuzzleprime.com`, jsDelivr bundles, or this repo’s assets in your product  
- Copy, redistribute, or sublicense the player, scripts, or `.bundle` files (except as explicitly allowed by NFT or partner terms)  
- Use Fuzzle art, names, or likenesses to imply endorsement, partnership, or official “Fuzzle” integration  
- Reverse engineer or extract assets to build a competing character platform, NFT viewer, or game  

**Unauthorized use is prohibited** and may result in takedown, CDN/blocklist requests, and other remedies available under law.

## Written permission

Commercial use, partner integrations, branded experiences, games, apps, and any production embed for audiences other than your own licensed NFT display require **prior written approval** from Fuzzle DAO.

Contact: **legal@fuzzleprime.com** (or **fuzzleprime@gmail.com** if legal mail is not yet configured). Include your company, URL/product, collections and token scope, expected traffic, and whether you need brain API access.

## Technical docs

Integration steps in the root `README.md` and brain docs assume you **already have permission** under this policy or a partner agreement. Brain API access is separate; see `fuzzle-ai-package/deploy/BRAIN-SECURITY.md`.