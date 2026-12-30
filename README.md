# Fuzzle web embed

3D Fuzzle character for your site: iframe + `postMessage`, lip-sync from your TTS audio, gestures from your chat backend. No UI chrome in the frame—just the character on your background color.

- **WebGPU** → real fur where supported; other browsers get baked **static fur** automatically.
- **Collections:** Fuzzles, Lost Fuzzles, Stowaways (`collection` + `id` required when ids overlap across collections).

Production host: [embed.fuzzleprime.com](https://embed.fuzzleprime.com/). Art bundles are also on the public CDN path used by [play.fuzzleprime.com](https://play.fuzzleprime.com/).

## License — read first

The embed, player, and 3D bundles are **proprietary**. Public GitHub/jsDelivr access does **not** grant a license.

You may use them only if you are an **official Fuzzle Prime property**, a **partner with a signed agreement**, or an **NFT holder** displaying Fuzzles you own under collection terms—or with **written permission** from Fuzzle DAO. Everyone else is **not authorized** to embed or redistribute this stack in production.

Full terms: **[docs/EMBED-LICENSE.md](docs/EMBED-LICENSE.md)**.

## Try it

Open `demo.html` on your embed host, or locally after cloning.

## Embed in a page

```html
<div id="fuzzle" style="width:420px;height:560px"></div>
<script src="https://embed.fuzzleprime.com/fuzzle-embed.js"></script>
<script>
  const fz = FuzzleEmbed.mount('#fuzzle', {
    src: 'https://embed.fuzzleprime.com/',
    collection: 'fuzzles',
    id: 710,
    bg: '#2d2945',
  });

  fz.on('loaded', (e) => console.log(e.name, e.mintId));

  // Your app calls the Fuzzle brain, then:
  // fz.think(true);
  // fz.say(text, wavArrayBuffer, action);
</script>
```

`mintId` from `fuzzle:loaded` is what you send as `mint_id` to the brain (`710`, `L9`, `D94`, …).

### Collections

| Collection | `collection` | Example |
| --- | --- | --- |
| Fuzzles | `fuzzles` | `id=710` |
| Lost Fuzzles | `lost` | `id=9` → brain `L9` |
| Stowaways | `stowaways` | `id=94` → brain `D94` |

Aliases like `lost-fuzzles` and app-style ids (`id=L9`) are accepted.

### Iframe URL (optional)

```
https://embed.fuzzleprime.com/?collection=fuzzles&id=710&bg=2d2945&origin=https://your.site
```

Use `fuzzle-embed.js` when you can—it sets `origin` and handles the message protocol.

| Parameter | Notes |
| --- | --- |
| `origin` | Your site origin; restrict `postMessage` to your page |
| `bundles` / `furdata` | Override art CDN (default: host-relative `bundles/<stamp>/`) |
| `fur` | `auto` (default), `real`, `static`, `none` |
| `furdensity` | `0.05`–`1` for static fur |
| `gpu` | `webgl2` to force static fur path |
| `room` | `floor`, `app`, or `none` |

Iframe needs `allow="autoplay"`; the user must click your page once before audio in a cross-origin frame.

## Messages

**Parent → embed**

| `type` | Purpose |
| --- | --- |
| `fuzzle:load` | `{ collection, id }` — switch character |
| `fuzzle:say` | `{ text, wav \| wavUrl, action?, mute? }` — speak + animate |
| `fuzzle:think` | `{ on }` — thinking pose |
| `fuzzle:stop` | stop speech |

**Embed → parent**

| `type` | When |
| --- | --- |
| `fuzzle:boot` / `fuzzle:progress` | Loading |
| `fuzzle:ready` | Ready for commands |
| `fuzzle:loaded` | Character visible (`name`, `mintId`, …) |
| `fuzzle:speaking` | `{ on, audible }` |
| `fuzzle:error` | `{ code, message }` |

WAV for `fuzzle:say`: `ArrayBuffer`, typed array, `Blob`, base64, or `wavUrl`.

## Hosting this repo

Static HTTPS; ship the whole tree including `bundles/<stamp>/`. The bundle folder is large (~1.7 GB)—see [docs/DEPLOY.md](docs/DEPLOY.md).

License: [docs/EMBED-LICENSE.md](docs/EMBED-LICENSE.md). Security and public-repo notes: [docs/PUBLIC-REPO.md](docs/PUBLIC-REPO.md).

Current build stamp: **`20261230-pub3`**.