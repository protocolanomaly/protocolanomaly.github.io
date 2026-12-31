# Protocol: Anomaly website

The finished site is in `docs/`: English at `/`, 34 more languages at `/it/`, `/de/` and so on. No cookies, no trackers, no server needed.

## Change something
- Texts: `lang/<language>.txt`, one `key = text` per line. Keep the same keys in every file. When a text changes, rewrite that line in every language following `lang/STYLE.md`; no machine translation service is used.
- Numbers, links, email and design: `build.mjs`. Images: `docs/assets/`.
- Then run `node build.mjs`, commit and push.

## How the language is chosen
`lang.js` uses the visitor's time zone (their location) and their browser languages, and only on the main address. A language picked in the menu is remembered on that device. To add a language, add its file in `lang/` and a line in `LANGS` in `build.mjs`.

## Hosting: https://protocolanomaly.com
Hosted free by GitHub Pages from `main`, folder `/docs`: every push updates the site. `protocolanomaly.github.io` forwards to the domain.
The domain is registered at Cloudflare. DNS: `CNAME @` and `CNAME www`, both to `protocolanomaly.github.io`, "DNS only". Keep auto-renew on.

## Get found on Google
1. Add the address in Google Search Console: https://search.google.com/search-console
2. Submit `sitemap.xml` there and request indexing for `/`, `/it/` and `/de/`.
3. Link the site from both LinkedIn profiles, TikTok, Instagram and Discord.

## Cloudflare service (`worker/`)

`api.protocolanomaly.com` reads players and visits from Roblox every 10 minutes, and sends the contact form to protocolanomaly@gmail.com without storing it. `contact@protocolanomaly.com` is a Cloudflare Email Routing rule that forwards to the same inbox. Publish it with `npx wrangler deploy` inside `worker/`. Email Routing must be on for the domain and the inbox confirmed once.

- `page.js` shows the players, the 24-hour chart, the total visits and the current month in the story. If the player data is over 90 minutes old, those numbers are hidden.
- If the service does not answer, the page uses `players.json` from the `data` branch, last written by hand with `.github/workflows/players.yml` (its timer is off since the service runs), and the form opens the visitor's mail app.
- A new game goes in `GAMES` in `worker/worker.js`, `players.py` and `build.mjs`, with the same id.
- A new milestone in the story: add its month to `STORY` in `build.mjs` and its text to every language file. The last point is always the current month.
- Slideshow images and the video are listed per game in `build.mjs` (`slides`, `video`, `poster`), with files in `docs/assets`.

## 3D models and portfolio

- `pets.js` draws the animals and the portfolio viewer with plain WebGL, no library. Each model is `<name>.bin.gz` (shape), `<name>-skin.webp` (colours) and `<name>-still.webp` (picture) in `docs/assets`.
- With data saver, a very slow connection or a weak device, only the pictures load. In the portfolio, 3D then starts only after a tap. Without 3D support the pictures stay.
- Models without a 3D file are photos: `model-<name>.webp`, listed in the portfolio section of `build.mjs`.

## Design rules

- About 60% light background, 30% navy, 10% accent (blue on light, cyan on navy). One font, Montserrat, in two weights.
- The model viewer uses Blender's greys on purpose.
