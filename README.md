# Protocol: Anomaly website

The finished site is in `docs/`: English at `/`, 15 more languages at `/it/`, `/de/` and so on. No cookies, no trackers, no server needed.

## Change something
- Texts: `lang/<language>.txt`, one `key = text` per line. Keep the same keys in every file.
- Numbers, links, email and design: `build.mjs`. Images: `docs/assets/`.
- Then run `node build.mjs`, commit and push.

## How the language is chosen
`lang.js` uses the visitor's time zone (their location) and their browser languages, and only on the main address. A language picked in the menu is remembered on that device. To add a language, add its file in `lang/` and a line in `LANGS` in `build.mjs`.

## Publish for free: https://protocolanomaly.github.io
1. Create a free GitHub organization named `protocolanomaly`: https://github.com/account/organizations/new?plan=free
2. In it, create a public repository named `protocolanomaly.github.io` and push this folder.
3. In the repository: Settings > Pages > Deploy from a branch > `main` and `/docs`.

## Get found on Google
1. Add the address in Google Search Console: https://search.google.com/search-console
2. Submit `sitemap.xml` there and request indexing for `/`, `/it/` and `/de/`.
3. Link the site from both LinkedIn profiles, TikTok, Instagram and Discord.

## Move to your own domain later
1. Buy the domain, then set it in Settings > Pages > Custom domain and follow the DNS steps there.
2. Change `SITE_URL` in `build.mjs`, run `node build.mjs`, and push.
