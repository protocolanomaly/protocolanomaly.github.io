# Protocol: Anomaly website

The finished site is in `docs/`: English at `/`, 15 more languages at `/it/`, `/de/` and so on. No cookies, no trackers, no server needed.

## Change something
- Texts: `lang/<language>.txt`, one `key = text` per line. Keep the same keys in every file.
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
