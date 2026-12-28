# Protocol: Anomaly website

The finished site is in `docs/` (English at `/`, Italian at `/it/`). No cookies, no trackers, no server needed.

## Change something
Edit the texts, numbers or links at the top of `build.mjs`, then run `node build.mjs`. Images are in `docs/assets/`.

## Publish for free: https://protocolanomaly.github.io
1. Create a free GitHub organization named `protocolanomaly`: https://github.com/account/organizations/new?plan=free
2. In it, create a public repository named `protocolanomaly.github.io` and push this folder.
3. In the repository: Settings > Pages > Deploy from a branch > `main` and `/docs`.

## Get found on Google
1. Add the address in Google Search Console: https://search.google.com/search-console
2. Submit `sitemap.xml` there and request indexing for `/` and `/it/`.
3. Link the site from both LinkedIn profiles, TikTok, Instagram and Discord.

## Move to your own domain later
1. Buy the domain, then set it in Settings > Pages > Custom domain and follow the DNS steps there.
2. Change `SITE_URL` in `build.mjs`, run `node build.mjs`, and push.
