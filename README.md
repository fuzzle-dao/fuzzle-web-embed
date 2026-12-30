# Fuzzle web embed (v2)

> **Public repo** — asset bundles are served via CDN for play and partners. See [`docs/PUBLIC-REPO.md`](docs/PUBLIC-REPO.md) for what that exposes and what it does not.

A talking Fuzzle for a web page. The page puts it in an iframe, names the Fuzzle, and hands it the brain's reply (text + WAV).
The Fuzzle stands in a room in the page colour, lip-syncs to the WAV and gestures like in the Fuzzle app. No menus, bubbles or buttons.

It runs on every current browser. Where the browser has WebGPU the Fuzzle wears his real, moving fur; everywhere else (older iPhones,
Firefox, some Android phones) he wears **static fur**: the same fur, baked, that follows his body but does not sway. Nothing to set up.

v2 loads **every collection the Fuzzle app loads**:

| Collection | `collection=` | Ids | Minted | Example |
| --- | --- | --- | --- | --- |
| Fuzzles (the OGs) | `fuzzles` (also `og`, `ogs`) | token id 0 to 9999 | 1,806 | `?collection=fuzzles&id=710` |
| The Lost Fuzzles | `lost` (also `lost-fuzzles`, `the-lost-fuzzles-1`) | token id 4 to 4980 | 1,124 | `?collection=lost&id=9` |
| FuzzleStowaways (Dark Fuzzles) | `stowaways` (also `dark`, `fuzzlestowaways`) | token id 0 to 99 | 100 | `?collection=stowaways&id=94` |

The same number exists in more than one collection (#94 is a Fuzzle, a Lost Fuzzle and a Stowaway), so always send the
collection with the id. Without `collection` the embed loads a Fuzzle (the OGs), exactly as v1 did, so old pages keep working.
The app's own id form is also taken: `id=L9` is Lost Fuzzle 9, `id=D94` is Stowaway 94.

## Quick start

```html
<div id="fuzzle" style="width:420px;height:560px"></div>
<script src="https://EMBED-HOST/fuzzle-embed.js"></script>
<script>
  const fz = FuzzleEmbed.mount('#fuzzle', { src: 'https://EMBED-HOST/', collection: 'fuzzles', id: 710, bg: '#2d2945' });

  async function reply(userText, history) {
    fz.think(true);                                         // listening pose while the brain works
    const chat = await (await fetch('https://ai.fuzzleprime.com/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [...history, { role: 'user', content: userText }], fuzzle: { mint_id: '710' }   // Lost Fuzzle 9: 'L9', Stowaway 94: 'D94' (the loaded event's mintId) })
    })).json();
    const text = chat.choices[0].message.content;
    const wav = await (await fetch('https://ai.fuzzleprime.com/tts', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, mint_id: '710' })
    })).arrayBuffer();
    fz.say(text, wav, chat.fuzzle && chat.fuzzle.action);  // speaks, lip-syncs, gestures (and waves/dances if asked)
  }
</script>
```

`demo.html` next to this file is a working page that does exactly this (open it on the embed host).

## The iframe

`fuzzle-embed.js` makes it for you. By hand:

```html
<iframe allow="autoplay" style="border:0;width:420px;height:560px;background:#2d2945"
        src="https://EMBED-HOST/?collection=fuzzles&id=710&bg=2d2945&origin=https://your.site"></iframe>
```

| Query | Default | Meaning |
| --- | --- | --- |
| `collection` | `fuzzles` | `fuzzles`, `lost` or `stowaways` (see the table above) |
| `id` | none | the token id in that collection (e.g. `710`); or send `fuzzle:load` later |
| `bg` | `2d2945` | page colour (hex, no `#`). The room and the canvas edge are drawn in exactly this colour |
| `room` | `floor` | `floor`: the page colour with a floor that only shows his shadow; `app`: the app's own lilac room; `none`: colour only |
| `origin` | `*` | your page's origin: the embed then only accepts messages from it and only posts events to it |
| `bundles` | `bundles/<build stamp>` next to the embed | where the Fuzzle art is, if you host it elsewhere |
| `fur` | `auto` | `auto`: real fur where the browser can (WebGPU), static fur elsewhere. `static`: static fur everywhere (lighter; for weak devices). `real`: real fur where possible. `none`: no fur |
| `furdensity` | `1` | `0.05` to `1`: the share of static fur strands drawn, each one wider to keep the coat. Without it the embed thins the static fur by itself on a device drawing under 24 fps |
| `gpu` | | `webgl2`: never use WebGPU in this frame (the static fur path; a way out if a device's WebGPU misbehaves) |
| `bloom` | off | `1`: keep the app room's bloom. Off by default: on the web it only ever turned the tips of crystal ears and wings into glowing stars |
| `furdata` | `bundles/<build stamp>/fur` | where the static fur files are, if you host them elsewhere |

`allow="autoplay"` lets the Fuzzle's voice play once the user has clicked anywhere on your page.

## Messages

Page to embed (`iframe.contentWindow.postMessage(msg, embedOrigin)`):

| Message | Fields | |
| --- | --- | --- |
| `fuzzle:load` | `collection`, `id` | shows another Fuzzle, from any collection (the current one stays until the new one is ready), e.g. `{type: 'fuzzle:load', collection: 'lost', id: 9}` |
| `fuzzle:say` | `text`, `wav`, `action?`, `mute?` | `wav` = the `/tts` WAV as ArrayBuffer, Uint8Array, Blob or base64 (or `wavUrl`). `action` = `wave`, `dance`, `spin`, `sit`, `stand` (the brain's `fuzzle.action`); it starts with his voice. `mute: true` = your page plays the WAV itself and the embed only moves (start it at the same moment) |
| `fuzzle:think` | `on` | listening pose while your page waits for the brain; `say` ends it |
| `fuzzle:stop` | | stops speaking |

Embed to page (`window.addEventListener('message', ...)`, check `event.source === iframe.contentWindow`):

| Event | Fields | |
| --- | --- | --- |
| `fuzzle:boot` | `progress` 0..1 | the player downloading and starting |
| `fuzzle:ready` | `version`, `api`, `fur`, `furMode`, `collections` | the embed takes messages now; `collections` lists what this build loads (`fuzzles`, `lost`, `stowaways`). `api` is `WebGPU` or `OpenGLES3` (WebGL 2); `furMode` is `real` or `static` (`fur` is `true` for real fur) |
| `fuzzle:progress` | `id`, `parts`, `of`, `bytes`, `totalBytes` | a Fuzzle's art downloading |
| `fuzzle:loaded` | `collection`, `id`, `name`, `fullName`, `personality`, `classification`, `seconds`, `fur` | he is up (`collection` is always `fuzzles`, `lost` or `stowaways`, `id` the token id, `name` e.g. `Lost Fuzzle #00009`, `mintId` the id to send the brain as `mint_id`: `710`, `L9` or `D94`, `about` a short text about a Lost or Dark Fuzzle (null for a Fuzzle) that the app adds to the brain's memory, because the brain knows the OG Fuzzles by number but not the other two); `fur` is what he wears: `real`, `static` or `none` |
| `fuzzle:speaking` | `on`, `audible` | voice started / ended. `audible: false` = the browser blocked the sound (the mouth still moves) |
| `fuzzle:room` | `bg`, `clear` | the page colour after calibration |
| `fuzzle:fur` | `fur`, `density`, `fps` | a slow device on static fur: the embed thinned the strands to keep him smooth (only when the page set no `furdensity`) |
| `fuzzle:error` | `code`, `message` | `unknown-id`, `unsupported-collection`, `load-failed`, `bad-wav`, `audio-blocked`, `boot-failed`, `bad-message`, `context-lost` (the browser dropped the graphics context, e.g. a phone short of memory: reload the frame; `fuzzle-embed.js` does that once by itself) |

A `say` sent before `loaded` waits and plays when he is up (only the latest one is kept).

## Limits

- **Fur**: real, moving fur needs WebGPU (Chrome and Edge on desktop, Chrome on most Android phones, Safari 26 on macOS 26 and iOS 26).
  Every other browser gets WebGL 2 and the static fur: the Fuzzle's own fur as it stands at rest, baked once, following his body.
  `fuzzle:ready` (`furMode`) and `fuzzle:loaded` (`fur`) say which. If a device's real fur does not come up within 20 s the embed
  switches to static fur by itself.
- **Sound** in a cross-origin iframe needs `allow="autoplay"` and one click somewhere on your page first. If the browser still blocks
  it you get `fuzzle:error {code: "audio-blocked"}`; play the WAV in your page and send the next replies with `mute: true`.
- **First load**: the player (about 28 MB) plus one Fuzzle's art (about 11 to 19 MB); the browser keeps both, so the next visit
  and the next Fuzzle that shares parts are fast. Static fur adds 1 to 5 MB (his groom's file and one per furry ear or wing part),
  also shared between Fuzzles.
- **Hosting**: serve the folder as it is from any static HTTPS host, `bundles/<stamp>/fur/` included (the static fur). Keep the
  paths **lowercase** (the Fuzzle art files are lowercase and some hosts are case-sensitive). No special headers are needed (the
  player decompresses itself).
- **Size**: the folder holds the art of every minted Fuzzle, Lost Fuzzle and Stowaway (3,030): about 1.7 GB in 2,033 files, the largest 14 MB. A visitor downloads only
  the player and the Fuzzles they see. Give it its own static host (for example `embed.your.site` on Cloudflare Pages: up to 20,000
  files and 25 MiB per file on the free plan) rather than the `public/` folder of a Vercel app: Vercel's limits page (2026-09-16)
  caps static file uploads at 100 MB on Hobby and 1 GB on Pro.

## Updates

This folder is published as the private repository `fuzzle-dao/fuzzle-web-embed`. Each new build is one commit: `git pull` and
redeploy the folder. A build keeps its art under `bundles/<stamp>/`, so a browser never mixes art from two builds. The repository
is generated (source: `fuzzle-app`, `web-embed/` and `scripts/web-build.sh`); change things there, not here.

## What changed in v2 (build 20261230-pub3)

- Lost Fuzzles (1,124) and Stowaways (100) load, next to the 1,806 Fuzzles: `collection=lost` / `collection=stowaways`.
- `fuzzle:ready` lists `collections`; `fuzzle:loaded` adds `mintId` (the id for the brain's `mint_id`) and `about`.
- Pages that send no `collection`, or `collection=fuzzles`, work exactly as before.
- Static fur: 27 furry ears that only Lost Fuzzles and Stowaways wear use the baked strands of the same ear model in another colour
  (the colour still comes from their own material). Up close a striped ear on static fur looks streaky, as the OG ears already did;
  browsers with WebGPU show the real fur.

