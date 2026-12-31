import { createHash } from 'node:crypto';
import { readdirSync } from 'node:fs';
// Builds the Protocol: Anomaly website into docs/.
// Run:  node build.mjs
// Moving to your own domain? Change SITE_URL below, run again, push.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://protocolanomaly.com').replace(/\/$/, '');
const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, 'docs');
const EMAIL = 'contact@protocolanomaly.com';
const UPDATED = '2026-12-28';

const LINKS = {
  community: 'https://www.roblox.com/communities/35639298/Protocol-Anomaly',
  nexvon: 'https://www.roblox.com/users/717406944/profile',
  cookie: 'https://www.roblox.com/users/1646168982/profile',
  liOliver: 'https://www.linkedin.com/in/oliver-bozic-2227b7382/',
  liAndrea: 'https://www.linkedin.com/in/andrea-dibenedetto-421969400/',
  tiktok: 'https://www.tiktok.com/@protocol.anomaly',
  instagram: 'https://www.instagram.com/protocolanomaly/',
  discord: 'https://discord.gg/x2XSNMv8nV',
  youtube: 'https://www.youtube.com/@ProtocolAnomaly',
  awards: 'https://about.roblox.com/newsroom/2026/09/2026-roblox-innovation-awards',
};

const GAMES = [
  { id: 'detective-duck', name: 'Detective Duck', place: 131572543049913, visits: 69.2,
    slides: ['detective-duck-office.webp', 'detective-duck.webp', 'detective-duck-1.webp', 'detective-duck-2.webp', 'detective-duck-3.webp'] },
  { id: 'bring-back-the-sun', name: 'Bring Back The Sun!', place: 112291455733279, visits: 10.5,
    video: 'bring-back-the-sun.mp4', poster: 'bring-back-the-sun-video.webp', slides: ['bring-back-the-sun-sandwich.webp', 'bring-back-the-sun-mouse.webp'] },
  { id: 'anomaly-escape-room', name: 'Anomaly: Escape Room', place: 109973411277859, visits: 13.8 },
  { id: 'mindlock-escape-room', name: 'Mindlock: Escape Room', place: 93729973089151, visits: 10.8 },
  { id: 'robber-raccoon', name: 'Robber Raccoon', place: 107058241332291, visits: 0 },
];
const gameUrl = g => `https://www.roblox.com/games/${g.place}`;

// The texts live in lang/<code>.txt, one "key = text" per line.
// m: how millions are written in a sentence, big: the visits figure in the numbers strip.
const LANGS = {
  en: { name: 'English', og: 'en_US', m: 'M', big: '104M+' },
  it: { name: 'Italiano', og: 'it_IT', m: ' milioni', big: '104 mln+' },
  de: { name: 'Deutsch', og: 'de_DE', m: ' Mio.', big: '104 Mio.+' },
  es: { name: 'Español', og: 'es_ES', m: ' millones', big: '104 M+', pf: 'Portafolio' },
  fr: { name: 'Français', og: 'fr_FR', m: ' millions', big: '104 M+' },
  pt: { name: 'Português', og: 'pt_BR', m: ' milhões', big: '104 mi+', pf: 'Portfólio' },
  nl: { name: 'Nederlands', og: 'nl_NL', m: ' miljoen', big: '104 mln+' },
  pl: { name: 'Polski', og: 'pl_PL', m: ' mln', big: '104 mln+' },
  tr: { name: 'Türkçe', og: 'tr_TR', m: ' milyon', big: '104 Mn+', pf: 'Portfolyo' },
  ru: { name: 'Русский', og: 'ru_RU', m: ' млн', big: '104 млн+', plain: 1, pf: 'Портфолио' },
  ar: { name: 'العربية', og: 'ar_AR', m: ' مليون', big: '104M+', plain: 1, rtl: 1, pf: 'أعمالنا' },
  id: { name: 'Bahasa Indonesia', og: 'id_ID', m: ' juta', big: '104 jt+', pf: 'Portofolio' },
  vi: { name: 'Tiếng Việt', og: 'vi_VN', m: ' triệu', big: '104 triệu+', plain: 1 },
  ja: { name: '日本語', og: 'ja_JP', m: '万', big: '1.04億+', plain: 1, pf: '作品集' },
  ko: { name: '한국어', og: 'ko_KR', m: '만', big: '1.04억+', plain: 1, pf: '포트폴리오' },
  zh: { name: '简体中文', og: 'zh_CN', tag: 'zh-Hans', m: '万', big: '1.04亿+', plain: 1, pf: '作品集' },
  'zh-TW': { name: '繁體中文', og: 'zh_TW', tag: 'zh-Hant', m: '萬', big: '1.04億+', plain: 1, pf: '作品集' },
  sv: { name: 'Svenska', og: 'sv_SE', m: ' miljoner', big: '104 mn+' },
  da: { name: 'Dansk', og: 'da_DK', m: ' mio.', big: '104 mio.+' },
  no: { name: 'Norsk', og: 'nb_NO', tag: 'nb', m: ' millioner', big: '104 mill.+' },
  fi: { name: 'Suomi', og: 'fi_FI', m: ' miljoonaa', big: '104 milj.+' },
  cs: { name: 'Čeština', og: 'cs_CZ', m: ' mil.', big: '104 mil.+' },
  sk: { name: 'Slovenčina', og: 'sk_SK', m: ' mil.', big: '104 mil.+', pf: 'Portfólio' },
  hu: { name: 'Magyar', og: 'hu_HU', m: ' millió', big: '104 M+', pf: 'Portfólió' },
  ro: { name: 'Română', og: 'ro_RO', m: ' mil.', big: '104 mil.+', pf: 'Portofoliu' },
  hr: { name: 'Hrvatski', og: 'hr_HR', m: ' mil.', big: '104 mil.+' },
  sr: { name: 'Српски', og: 'sr_RS', m: ' мил.', big: '104 мил.+', plain: 1, pf: 'Портфолио' },
  bg: { name: 'Български', og: 'bg_BG', m: ' млн.', big: '104 млн.+', plain: 1, pf: 'Портфолио' },
  uk: { name: 'Українська', og: 'uk_UA', m: ' млн', big: '104 млн+', plain: 1, pf: 'Портфоліо' },
  el: { name: 'Ελληνικά', og: 'el_GR', m: ' εκατ.', big: '104 εκ.+', plain: 1, pf: 'Χαρτοφυλάκιο' },
  he: { name: 'עברית', og: 'he_IL', m: ' מיליון', big: '104M+', plain: 1, rtl: 1, pf: 'תיק עבודות' },
  hi: { name: 'हिन्दी', og: 'hi_IN', m: ' मिलियन', big: '104M+', plain: 1, pf: 'पोर्टफ़ोलियो' },
  th: { name: 'ไทย', og: 'th_TH', m: ' ล้าน', big: '104 ล้าน+', plain: 1, pf: 'ผลงาน' },
  ms: { name: 'Bahasa Melayu', og: 'ms_MY', m: ' juta', big: '104 juta+', pf: 'Portfolio' },
  tl: { name: 'Filipino', og: 'fil_PH', tag: 'fil', m: ' milyon', big: '104M+' },
};
const cap = (s, l) => s.charAt(0).toLocaleUpperCase(l) + s.slice(1);

// Changes whenever a script, model or picture changes, so phones never mix old and new files.
const V = createHash('sha1').update(['pets.js', 'page.js', 'lang.js'].map(f => readFileSync(join(HERE, f))).concat(readdirSync(join(OUT, 'assets')).filter(f => /\.gz$|-skin\.|-still\.|^model-/.test(f)).sort().map(f => readFileSync(join(OUT, 'assets', f)))).map(x => x.toString('base64')).join()).digest('hex').slice(0, 8);
const STORY = ['2024-12', '2025-03', '2025-08', '2025-10', '2026-05', '2026-09', '2026-12'];
const KEYS = Object.keys(readLang('en'));
function readLang(l) {
  return Object.fromEntries(readFileSync(join(HERE, 'lang', `${l}.txt`), 'utf8').trim().split('\n').map(line => { const i = line.indexOf(' = '); return [line.slice(0, i), line.slice(i + 3).trim()]; }));
}
function load(l) {
  const x = readLang(l), o = LANGS[l], loc = `${o.tag || l}-u-nu-latn`;
  for (const k of KEYS) if (!x[k]) throw new Error(`lang/${l}.txt is missing "${k}"`);
  const num = n => new Intl.NumberFormat(loc).format(n);
  const wide = /^(ja|ko|zh)/.test(l), sep = { ja: '、', zh: '、', 'zh-TW': '、', ar: '، ' }[l] || ', ';
  const speak = a => cap(a.map(c => new Intl.DisplayNames([loc], { type: 'language' }).of(c)).join(sep), l);
  const date = d => cap(new Intl.DateTimeFormat(loc, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}-15`)), l);
  const fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const facts = (where, langs, tools) => [[x.based, where], [x.speaks, speak(langs)], [x.works, tools]];
  return {
    ...x, ...o, tag: o.tag || l, path: l === 'en' ? '/' : `/${l}/`,
    nav: { games: x.nav1, brands: x.nav5, portfolio: o.pf || 'Portfolio', team: x.nav2, story: x.nav3, faq: x.nav4, contact: x.nav6 },
    stats: [[o.big, x.s1], [l === 'en' ? '468K+' : `${num(468000)}+`, x.s2], [num(11000), x.s3]],
    playGame: g => fill(x.playG, { g }),
    visits: v => fill(x.visits, { n: (wide ? num(Math.round(v * 100)) : num(v)) + o.m }),
    games: { 'detective-duck': x.dd, 'bring-back-the-sun': x.bb, 'anomaly-escape-room': x.an, 'mindlock-escape-room': x.ml, 'robber-raccoon': x.rr },
    oliver: { role: x.oR, bio: x.oB, facts: facts(x.st, ['it', 'de', 'en'], 'Luau, Roblox Studio') },
    andrea: { role: x.aR, bio: x.aB, facts: facts(x.lom, ['it', 'en'], 'Blender, Ucupaint, Roblox Studio') },
    photoAlt: (n, u) => fill(x.photo, { n, u }), avatarAlt: u => fill(x.avatar, { u }),
    story: STORY.map((d, i) => [date(d), x[`t${i + 1}`]]).reverse(),
    faq: [1, 2, 3, 4, 5, 6].map(i => [x[`q${i}`], x[`a${i}`]]),
  };
}
const T = Object.fromEntries(Object.keys(LANGS).map(l => [l, load(l)]));
const NOT_FOUND = ['This page escaped', 'We searched every room and couldn’t find it.', 'Back to the start'];

// Visits (in millions) and the month: page.js keeps them current with the numbers from Roblox.
const live = s => esc(s).replace(/104|1[.,]04|1억 400만|1億400万/, n => `<span class="mv" data-f="${n}">${n}</span>`);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ext = (href, label, cls = '') => `<a href="${href}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ''}><span>${esc(label)}</span></a>`;

// The PA mark, redrawn as a vector from the 2026 logo.
const MARK_PATH = 'M53 197 185 51H590C692 51 776 128 782 236L884 51H1036L1379 681H1150L960 466 770 683H537L668 437C641 453 612 461 580 461H330V685H53ZM330 197V335H505C543 335 568 304 568 266 568 228 543 197 505 197ZM945 284 931 379H992L977 284A47 47 0 1 0 945 284Z';
const mark = cls => `<svg class="${cls}" viewBox="53 51 1326 634" aria-hidden="true"><path fill-rule="evenodd" d="${MARK_PATH}"/></svg>`;

// The lettering under the mark, as a drawing, so the page needs one font only.
const word = `<svg class="word" viewBox="0 0 5954 400" aria-hidden="true"><path d="M179 -1Q234 -1 268 12Q302 25 317 53Q333 81 333 126Q333 157 322 182Q310 208 290 226Q270 244 243 254Q217 264 186 264Q179 264 170 264Q162 264 152 264V320H24V9Q70 4 108 2Q146 -1 179 -1ZM200 80Q193 80 185 84Q176 87 168 92Q161 97 156 100Q151 104 151 104V177L174 166Q193 156 208 142Q222 128 222 105Q222 95 216 88Q211 80 200 80ZM390 320V8Q390 8 402 7Q414 6 434 5Q454 4 478 2Q501 1 524 0Q547 -1 566 -1Q603 -1 630 9Q656 19 672 35Q689 51 696 71Q704 91 704 110Q704 144 686 169Q669 193 642 209L727 320H572L518 230V320ZM517 173Q555 159 571 142Q588 126 588 107Q588 91 582 85Q576 79 567 79Q562 79 555 81Q549 83 543 86L517 96ZM952 328Q919 328 888 316Q857 304 832 283Q808 261 793 231Q779 200 779 163Q779 126 792 96Q806 66 830 44Q854 23 885 11Q917 -1 952 -1Q989 -1 1021 11Q1053 22 1078 43Q1102 65 1115 95Q1129 126 1129 164Q1129 202 1115 232Q1100 262 1076 283Q1051 305 1019 316Q987 328 952 328ZM938 226Q949 226 960 216Q972 206 983 190Q993 175 999 157Q1006 140 1006 125Q1006 112 999 103Q992 94 974 94Q964 94 952 103Q940 113 929 129Q919 144 912 162Q906 179 906 194Q906 208 913 217Q921 226 938 226ZM1179 8H1474V109H1387V320H1266V109H1179ZM1697 328Q1664 328 1633 316Q1602 304 1577 283Q1552 261 1538 231Q1523 200 1523 163Q1523 126 1537 96Q1550 66 1575 44Q1599 23 1630 11Q1661 -1 1697 -1Q1734 -1 1766 11Q1798 22 1822 43Q1846 65 1860 95Q1873 126 1873 164Q1873 202 1859 232Q1845 262 1820 283Q1795 305 1763 316Q1732 328 1697 328ZM1683 226Q1693 226 1705 216Q1717 206 1727 190Q1737 175 1744 157Q1750 140 1750 125Q1750 112 1743 103Q1736 94 1719 94Q1708 94 1696 103Q1684 113 1674 129Q1663 144 1657 162Q1650 179 1650 194Q1650 208 1658 217Q1665 226 1683 226ZM2188 311Q2147 328 2098 328Q2065 328 2034 317Q2003 307 1978 288Q1953 268 1939 240Q1924 211 1924 174Q1924 136 1938 103Q1952 71 1977 48Q2002 25 2037 12Q2072 -1 2114 -1Q2122 -1 2134 0Q2146 1 2159 3Q2172 5 2182 9V110Q2169 105 2156 105Q2136 105 2119 115Q2102 124 2091 141Q2081 158 2081 178Q2081 198 2089 209Q2097 221 2112 221Q2118 221 2127 219Q2135 217 2150 209Q2164 201 2188 184ZM2422 328Q2389 328 2358 316Q2327 304 2302 283Q2278 261 2263 231Q2249 200 2249 163Q2249 126 2262 96Q2276 66 2300 44Q2324 23 2355 11Q2387 -1 2422 -1Q2459 -1 2491 11Q2523 22 2547 43Q2572 65 2585 95Q2599 126 2599 164Q2599 202 2584 232Q2570 262 2545 283Q2521 305 2489 316Q2457 328 2422 328ZM2408 226Q2419 226 2430 216Q2442 206 2452 190Q2463 175 2469 157Q2476 140 2476 125Q2476 112 2469 103Q2461 94 2444 94Q2434 94 2422 103Q2410 113 2399 129Q2389 144 2382 162Q2375 179 2375 194Q2375 208 2383 217Q2390 226 2408 226ZM2662 8H2783V226H2888V320H2662ZM2993 68Q3009 68 3020 75Q3031 82 3036 93Q3042 104 3042 116Q3042 130 3035 143Q3029 156 3016 164Q3003 172 2983 172Q2957 172 2946 158Q2934 143 2934 124Q2934 111 2941 98Q2948 85 2961 77Q2975 68 2993 68ZM2993 216Q3009 216 3020 222Q3031 229 3036 240Q3042 251 3042 264Q3042 278 3035 291Q3029 303 3016 312Q3003 320 2983 320Q2966 320 2955 313Q2944 306 2939 295Q2934 284 2934 272Q2934 259 2941 246Q2948 233 2961 224Q2975 216 2993 216ZM3212 320 3368 24Q3373 13 3385 7Q3397 1 3410 1Q3421 1 3432 7Q3444 12 3450 23L3616 320H3458L3445 289H3361L3350 320ZM3370 227H3434L3404 143ZM3670 8H3701L3872 130V8H3982V320H3940L3779 213V320H3670ZM4217 328Q4184 328 4153 316Q4122 304 4098 283Q4073 261 4059 231Q4044 200 4044 163Q4044 126 4058 96Q4071 66 4095 44Q4119 23 4151 11Q4182 -1 4217 -1Q4254 -1 4287 11Q4319 22 4343 43Q4367 65 4380 95Q4394 126 4394 164Q4394 202 4380 232Q4366 262 4341 283Q4316 305 4284 316Q4252 328 4217 328ZM4204 226Q4214 226 4226 216Q4237 206 4248 190Q4258 175 4265 157Q4271 140 4271 125Q4271 112 4264 103Q4257 94 4240 94Q4229 94 4217 103Q4205 113 4195 129Q4184 144 4177 162Q4171 179 4171 194Q4171 208 4178 217Q4186 226 4204 226ZM4457 8H4502L4652 150L4807 8H4850V320H4722V219L4642 306L4565 221V320H4457ZM4905 320 5060 24Q5066 13 5078 7Q5090 1 5102 1Q5114 1 5125 7Q5136 12 5142 23L5308 320H5150L5138 289H5053L5043 320ZM5063 227H5126L5096 143ZM5362 8H5484V226H5589V320H5362ZM5722 198 5627 8H5766L5797 72L5829 8H5946L5849 198V320H5722Z"/></svg>`;

const CSS = `
@font-face{font-family:Montserrat;src:url(__A__/montserrat.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:Montserrat;src:url(__A__/montserrat-latin-ext.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AA,U+20AD-20C0}
@font-face{font-family:Montserrat;src:url(__A__/montserrat-vietnamese.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:Montserrat;src:url(__A__/montserrat-cyrillic.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
/* About 60% light, 30% navy, 10% accent. Blue is the accent on light, cyan on navy: both come from the logo.
   One typeface, two weights (500, 800), sizes 14 17 20 26 and two fluid headings. */
:root{color-scheme:light;--navy:#0d1b63;--blue:#1432c8;--cyan:#4dfaff;--paper:#fff;--soft:#f2f4fa;--ink:#10173a;--mute:#4a5273;--line:#d5daea;--c:24px}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:80px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:500 17px/1.6 Montserrat,system-ui,sans-serif;overflow-x:clip}
:lang(ko){word-break:keep-all}:lang(ja){word-break:auto-phrase}
img,svg{display:block;max-width:100%}img{height:auto}
h1,h2,h3{font-weight:800;line-height:1.2;margin:0;text-wrap:balance}h1,h2{letter-spacing:-.015em}
h2{font-size:clamp(28px,3.4vw,42px)}h3{font-size:20px}p{margin:0;max-width:62ch;text-wrap:pretty}
a{color:inherit}:focus-visible{outline:3px solid var(--blue);outline-offset:3px}.navy :focus-visible,header :focus-visible,footer :focus-visible{outline-color:var(--cyan)}.panel :focus-visible{outline-color:var(--blue)}
.skip{position:absolute;top:-99px;inset-inline-start:12px}.skip:focus{top:12px;z-index:20;background:#fff;padding:10px 16px}
.w{max-width:1200px;margin-inline:auto}
.band{padding:clamp(56px,7.5vw,104px) max(5vw,20px)}.soft{background:var(--soft)}.navy{background:var(--navy);color:#fff}
.cut{clip-path:polygon(var(--c) 0,100% 0,100% 100%,0 100%,0 var(--c))}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 26px;font-weight:800;text-decoration:none;text-align:center;line-height:1.2;background:var(--blue);color:#fff;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%,0 12px);transition:background .15s}
.btn:hover{background:var(--navy)}.btn.two{background:#e3e8f7;color:var(--ink)}.btn.two:hover{background:#cfd7ef}
.navy .btn{background:var(--cyan);color:var(--ink)}.navy .btn:hover{background:#fff}.navy .btn.two{background:#2a3a8c;color:#fff}.navy .btn.two:hover{background:#3a4ba6}
.btn:focus-visible{outline-offset:-6px;outline-color:#fff}.navy .btn:focus-visible,.btn.two:focus-visible{outline-color:var(--blue)}.navy .btn.two:focus-visible{outline-color:var(--cyan)}
.btns{display:flex;flex-wrap:wrap;gap:12px}

header{position:sticky;top:0;z-index:10;background:var(--navy);color:#fff;padding:0 max(3vw,16px)}
header .w{position:relative;display:flex;align-items:center;gap:8px 24px;min-height:64px}
.home{display:flex;align-items:center;min-height:44px;margin-inline-end:auto}.home svg{width:72px;fill:#fff}
header nav{display:flex;gap:4px}header nav a,.langs summary{display:flex;align-items:center;min-height:44px;padding:0 12px;text-decoration:none;font-weight:800;font-size:14px}
header nav a:hover,.langs summary:hover{color:var(--cyan)}
.langs summary{gap:8px;cursor:pointer;list-style:none}.langs summary::-webkit-details-marker{display:none}
.langs svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8}.langs .short{display:none}
.panel{position:absolute;top:100%;inset-inline-end:0;width:min(600px,100%);max-height:calc(100vh - 76px);max-height:calc(100dvh - 76px);overflow:auto;overscroll-behavior:contain;background:#fff;color:var(--ink);padding:20px;box-shadow:0 18px 40px #050b3d66}
.panel b{font-weight:800;font-size:14px}.panel>div+div{margin-top:18px}
.set{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:2px 8px;margin:6px -10px 0}
.set a{display:flex;align-items:center;min-height:44px;padding:4px 10px;line-height:1.25;text-decoration:none}.set a:hover{background:#e3e8f7}.set [aria-current]{background:var(--blue);color:#fff}
.sug a{background:var(--soft)}.sug{gap:8px;margin-inline:0}

.hero{padding:clamp(28px,4vw,56px) max(5vw,20px);overflow:hidden}
.hero .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(20px,3vw,48px);align-items:center;min-height:min(calc(100svh - 176px),600px)}
.logo{direction:ltr;display:block;width:min(100%,250px)}.logo svg{width:100%}.logo .mark{fill:#fff}.logo .word{fill:var(--cyan);margin-top:12px}
.hero h1{font-size:clamp(32px,4.3vw,56px);line-height:1.1;margin-top:32px}
.hero p{font-size:20px;line-height:1.5;margin-top:18px;max-width:34em}.hero .btns{margin-top:30px}
.zoo{direction:ltr;position:relative;width:100%;max-width:640px;aspect-ratio:1/.86;margin-inline:auto}
.pet{display:block;position:relative;aspect-ratio:1/1;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}.pet:active{cursor:grabbing}
.pet img,.pet canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.pet canvas{opacity:0}.pet.is3d canvas{opacity:1}.pet.is3d img{visibility:hidden}
.zoo .pet{position:absolute}.zoo .duck{width:88%;left:9%;top:-15%}.zoo .raccoon{width:58%;left:-9%;bottom:-17%}.zoo .mouse{width:52%;right:-6%;bottom:-6%}

.stats{padding-block:clamp(40px,5vw,64px)}
.stats dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin:0}
.stats div{display:flex;flex-direction:column}.stats dt{order:2;line-height:1.4;margin-top:6px;color:var(--mute);hyphens:auto;overflow-wrap:break-word}
.stats dd{margin:0;font:800 clamp(26px,3vw,38px)/1.1 Montserrat,system-ui,sans-serif;letter-spacing:-.015em;white-space:nowrap}
.note{font-size:14px;margin-top:24px;color:var(--mute)}
.live{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:24px clamp(32px,6vw,88px);align-items:center;margin-bottom:clamp(36px,5vw,56px);padding-bottom:clamp(36px,5vw,56px);border-bottom:1px solid var(--line)}.live[hidden],.now[hidden]{display:none}
.live p{font-size:20px;line-height:1.4}.live .count{display:flex;align-items:center;gap:16px;font-weight:800;font-size:clamp(44px,6vw,76px);line-height:1;letter-spacing:-.02em;color:var(--blue);margin-bottom:10px}
.live .count i,.now::before{content:"";flex:none;width:.2em;height:.2em;border-radius:50%;background:#14934a;animation:pulse 2s infinite}
.live figure{margin:0}.live:not(.chart) figure svg,.live:not(.chart) figcaption span:first-child{display:none}.live svg{width:100%;height:120px;overflow:visible}.live .area{fill:#1432c81a}.live .line{fill:none;stroke:var(--blue);stroke-width:3;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.live figcaption{display:flex;justify-content:space-between;gap:16px;font-size:14px;color:var(--mute);margin-top:10px}
.now{display:flex;align-items:center;gap:9px}.now::before{width:9px;height:9px}
@keyframes pulse{50%{opacity:.35}}

.show{position:relative;width:100%;background:var(--navy)}.track{direction:ltr;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.track::-webkit-scrollbar{display:none}
.track>*{flex:0 0 100%;width:100%;height:auto;align-self:flex-start;aspect-ratio:16/9;object-fit:cover;scroll-snap-align:start}.track:focus-visible{outline-offset:-4px}
.show button{position:absolute;top:50%;width:44px;height:44px;margin-top:-22px;border:0;padding:0;display:grid;place-items:center;background:#fff;color:var(--ink);cursor:pointer}.show button:hover{background:#dfe5f6}.show .prev{left:0}.show .next{right:0}.show button svg{width:24px;fill:none;stroke:currentColor;stroke-width:3}
.dots{direction:ltr;position:absolute;top:14px;right:14px;display:flex;gap:7px;padding:7px;background:#0d1b63b3;pointer-events:none}.dots i{width:9px;height:9px;background:#fff8}.dots .on{background:#fff}
.lead-game{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center;margin-top:36px}
.lead-game img,.g img{width:100%;aspect-ratio:16/9;object-fit:cover}
.lead-game h3{font-size:26px}
.vis{font-weight:800;margin-top:6px}.vis,.now{color:var(--mute)}
.lead-game p:not(.vis,.now){margin:14px 0 24px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(40px,5vw,64px) clamp(24px,4vw,56px);margin-top:clamp(48px,6vw,72px)}
.g{display:flex;flex-direction:column;align-items:flex-start}.g h3{margin-top:20px}.g p:not(.vis,.now){margin:10px 0 18px}.g .btn{margin-top:auto}

/* The model viewer borrows Blender's own greys: it is a tool window, not part of the palette. */
.under{margin-top:14px;font-size:20px;line-height:1.5}
.viewer{position:relative;margin-top:32px;background:#3f3f3f;color:#e8e8e8}.stage{position:relative;height:clamp(340px,56vw,600px);cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}.stage:active{cursor:grabbing}.stage:focus-visible{outline-color:#fff;outline-offset:-4px}
.stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:112px 12px 64px;pointer-events:none}.stage canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0}.stage.is3d canvas{opacity:1}.stage.is3d img{visibility:hidden}.stage:not(.is3d)~.axes,.viewer.flat .views,.viewer.flat .zoom,.viewer.photo .views,.viewer.photo .zoom{display:none}.viewer.photo .stage{cursor:default}
.viewer button{font:inherit;font-size:14px;min-height:44px;min-width:44px;padding:0 14px;border:0;background:#282828;color:#e8e8e8;cursor:pointer}.viewer button:hover{background:#4a4a4a}.viewer button[aria-pressed=true]{background:#4772b3;color:#fff}.viewer button:focus-visible{outline-color:#fff;outline-offset:-4px}
.pick,.views{position:absolute;display:flex;gap:1px}.pick{top:12px;inset-inline:12px;flex-wrap:wrap}.views{bottom:12px;inset-inline-start:12px}
.axes{direction:ltr;position:absolute;top:112px;width:88px;pointer-events:none}.axes text{font-size:11px;font-weight:800;fill:#111}
.axes{right:14px}[dir=rtl] .axes{right:auto;left:14px}.zoom{position:absolute;inset-inline-end:12px;bottom:12px;display:grid;gap:1px}.zoom button{font-size:20px;padding:0}
.brands .top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px clamp(32px,6vw,88px);align-items:end}.brands .top p{font-size:20px;line-height:1.5}
.brands ul{list-style:none;margin:clamp(32px,4vw,52px) 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px clamp(20px,3vw,40px)}
.sk{margin:clamp(32px,4vw,48px) 0 16px}ol.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;counter-reset:s}
.steps li{position:relative;counter-increment:s;padding-top:48px;display:flex;flex-direction:column;min-width:0}.steps li::before{content:counter(s);position:absolute;top:0;inset-inline-start:0;width:34px;height:34px;border-radius:50%;background:var(--blue);color:#fff;font-weight:800;font-size:16px;display:grid;place-items:center;z-index:1}
.steps li:not(:last-child)::after{content:"";position:absolute;top:16px;inset-inline-start:34px;width:calc(100% - 14px);height:2px;background:var(--blue)}.steps b{font-weight:800;font-size:clamp(14px,1.5vw,18px);line-height:1.3;margin-bottom:10px;hyphens:auto;overflow-wrap:anywhere}
.steps img{display:block;width:100%;height:auto;margin-top:auto;aspect-ratio:16/9;object-fit:cover;background:#3d3d3d}.steps img[src*=still]{object-fit:contain;padding:8px}
.swap{margin:clamp(28px,4vw,44px) 0 0}.swap>div{position:relative;--p:50%;overflow:hidden}.swap img{display:block;width:100%;height:auto}.swap .top{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--p)) 0 0)}
.swap i{position:absolute;top:0;bottom:0;left:var(--p);width:4px;margin-left:-2px;background:#fff;pointer-events:none}.swap i::after{content:"↔︎";position:absolute;top:50%;left:50%;width:48px;height:48px;margin:-24px;border-radius:50%;background:var(--blue);color:#fff;font:800 22px/48px system-ui,sans-serif;text-align:center}
.swap input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}.swap input:focus-visible~*,.swap>div:focus-within{outline:3px solid var(--blue);outline-offset:3px}.swap figcaption{margin-top:12px;font-size:16px}
.brands li{border-top:2px solid #4a5bb5;padding-top:18px;font-size:21px;line-height:1.3;font-weight:800}

.award .w{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(28px,6vw,88px);align-items:center}
.award img{width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 25%}
.award p{margin-top:16px}.award .btn{margin-top:28px}


.duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(32px,5vw,72px);margin-top:44px}
.pic{position:relative;padding:0 24% 0 0;background:linear-gradient(90deg,transparent 30%,#dbe1f3 30%)}
.pic .face{width:100%;aspect-ratio:4/5;object-fit:cover}.pic .ava{position:absolute;right:2%;bottom:0;height:66%;width:auto}.p1 .ava{height:60%;right:-4%}
.duo h3{font-size:26px;margin-top:24px}.user{font-weight:800;color:var(--blue);margin-top:4px}.role{font-weight:800}
.bio{margin-top:12px}.facts{margin:18px 0 22px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 18px}.facts dt{font-weight:800}.facts dd{margin:0}

/* Newest first in a column. On wide screens: one line, read from the start to today. */
.story ol{list-style:none;margin:40px 0 0;padding:0;border-inline-start:2px solid var(--line)}
.story li{position:relative;padding:0 0 28px;padding-inline-start:26px;max-width:60ch;hyphens:auto;overflow-wrap:break-word}.story li:last-child{padding-bottom:0}
.story li::before{content:"";position:absolute;inset-inline-start:-8px;top:6px;width:14px;height:14px;border-radius:50%;background:var(--mute);border:3px solid var(--paper)}.story li:first-child::before{background:var(--blue)}
.story b{display:block;font-weight:800;font-size:20px;line-height:1.3;margin-bottom:4px}
@media(min-width:1100px){
 .story ol{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:20px;border:0;border-top:2px solid var(--line)}
 .story li{order:calc(var(--n)*-1);padding:26px 0 0;font-size:14px;line-height:1.5}.story li::before{inset-inline-start:0;top:-8px}.story b{font-size:17px}
}

.faq .w{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:32px clamp(32px,6vw,88px)}
.faq h3+p{margin:6px 0 28px}.faq div p:last-child{margin-bottom:0}.faq p a{color:var(--blue)}

.contact .w{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:32px clamp(32px,6vw,88px);align-items:center}
.contact p{margin:16px 0 28px;font-size:20px;line-height:1.5}.contact .pet{width:min(100%,340px);margin-inline:auto}.contact .write{margin-top:28px}
.write{display:grid;gap:16px;max-width:640px}.write label{display:grid;gap:6px;font-size:14px;font-weight:800}.write input,.write textarea{font:inherit;font-size:17px;font-weight:500;width:100%;min-height:52px;padding:12px 14px;border:2px solid #fff;border-radius:0;background:#fff;color:var(--ink)}.write textarea{resize:vertical;min-height:150px}.write :is(input,textarea):focus-visible{outline:3px solid var(--cyan);outline-offset:2px}
.write .hp{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.write button{border:0;font-family:inherit;font-size:inherit;cursor:pointer}.write button:disabled{opacity:.6;cursor:default}.contact .write p{margin:0;font-size:14px}.contact .write .said{font-size:17px;font-weight:800;color:var(--cyan)}
footer{background:var(--navy);color:#fff;padding:0 max(5vw,20px) 36px;font-size:14px}
footer .w{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;border-top:1px solid #35459b;padding-top:32px}footer svg{width:84px;fill:#fff}
footer nav{display:flex;flex-wrap:wrap;gap:0 20px}footer nav a{display:flex;align-items:center;min-height:44px;font-weight:800}footer p{flex:1 1 100%;color:#d9dff5}

@media(max-width:1000px){.brands ul{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:1180px){header .w{gap:8px}header nav a,.langs summary{padding:0 7px;font-size:13px}.langs .long{display:none}.langs .short{display:block}}
@media(max-width:900px){
 header .w{gap:4px}header nav a,.langs summary{padding:0 9px}.langs .long{display:none}.langs .short{display:block}header nav a:not(:first-child,:last-child){display:none}
 .hero .w,.live,.lead-game,.award .w,.faq .w,.brands .top,.contact .w{grid-template-columns:minmax(0,1fr)}
 .hero .w{min-height:0}.hero p,.contact p,.under,.brands .top p,.live p{font-size:17px}.logo{width:190px}.hero h1{margin-top:24px}.zoo{max-width:480px}
 .stats dl{grid-template-columns:repeat(2,minmax(0,1fr))}.stats dl div:first-child{grid-column:1/-1}.contact .pet{width:min(66vw,280px)}
}
@media(max-width:640px){
 body{font-size:16px}ol.steps{gap:0;grid-template-columns:minmax(0,1fr)}.steps b{font-size:18px}.steps li{padding:4px 0 28px;padding-inline-start:50px}.steps li:not(:last-child)::after{top:34px;bottom:0;inset-inline-start:16px;width:2px;height:auto}.steps li:last-child{padding-bottom:0}.grid,.duo{grid-template-columns:minmax(0,1fr)}.brands ul{gap:20px 14px}.brands li{font-size:17px;padding-top:14px;hyphens:auto;overflow-wrap:break-word;min-width:0}
 .btns .btn{flex:1 1 100%}.viewer{display:flex;flex-direction:column}.pick,.views{position:static;flex-wrap:wrap;background:#282828}.pick{order:-1}.pick button,.views button{flex:1 1 30%;padding:0 6px}.axes{top:auto;right:auto;left:4px;bottom:58px;width:72px}[dir=rtl] .axes{left:auto;right:4px}.zoom{bottom:56px}.stage{height:min(88vw,380px)}.stage img{padding:12px}.g .btn,.lead-game .btn{width:100%}:root{--c:18px}
}
@media(max-width:350px){.stats dd{font-size:21px}.viewer button{font-size:12.5px;padding:0 3px}header nav a,.langs summary{padding:0 6px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.live .count i,.now::before{animation:none}}
`;

function jsonLd(t, lang) {
  const org = `${SITE_URL}/#org`, img = f => `${SITE_URL}/assets/${f}`;
  const person = (id, name, user, alt, job, photo, links) => ({ '@type': 'Person', '@id': `${SITE_URL}/#${id}`, name, alternateName: [user, ...alt], jobTitle: job, image: img(photo), worksFor: { '@id': org }, sameAs: links });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': org, name: 'Protocol: Anomaly', alternateName: ['Protocol Anomaly', 'PA'], url: `${SITE_URL}/`, email: EMAIL, logo: img('logo-512.png'), image: img('share.jpg'), description: t.desc, address: { '@type': 'PostalAddress', addressCountry: 'IT' }, founder: [{ '@id': `${SITE_URL}/#cookledeveioper` }, { '@id': `${SITE_URL}/#nexvon` }], sameAs: [LINKS.community, LINKS.discord, LINKS.youtube, LINKS.tiktok, LINKS.instagram] },
    person('nexvon', 'Oliver Bozic', 'Nexvon', [], 'Roblox developer', 'nexvon-photo.jpg', [LINKS.nexvon, LINKS.liOliver]),
    person('cookledeveioper', 'Andrea Dibenedetto', 'CookleDeveIoper', ['CookleDeveloper', 'Cookie'], 'Roblox game designer, 3D modeller and builder', 'cookledeveioper-photo.jpg', [LINKS.cookie, LINKS.liAndrea]),
    { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: 'Protocol: Anomaly', inLanguage: Object.values(T).map(x => x.tag), publisher: { '@id': org } },
    ...GAMES.map(g => ({ '@type': 'VideoGame', name: g.name, url: gameUrl(g), image: img(g.slides?.[0] || `${g.id}.webp`), description: t.games[g.id], gamePlatform: 'Roblox', genre: 'Puzzle', inLanguage: t.tag, author: { '@id': org } })),
    { '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] }).replace(/</g, '\\u003c');
}

function head(t, lang, A) {
  return `<!DOCTYPE html>
<html lang="${t.tag}" data-l="${lang}"${t.rtl ? ' dir="rtl"' : ''}${t.plain ? ' class="plain"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script src="${A}/lang.js?v=${V}"></script>
<script src="${A}/page.js?v=${V}" defer></script>
<script src="${A}/pets.js?v=${V}" defer></script>
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${SITE_URL}${t.path}">
${Object.values(T).map(x => `<link rel="alternate" hreflang="${x.tag}" href="${SITE_URL}${x.path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">
<meta name="theme-color" content="#0d1b63">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Protocol: Anomaly">
<meta property="og:locale" content="${t.og}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${SITE_URL}${t.path}">
<meta property="og:image" content="${SITE_URL}/assets/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${A}/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${A}/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${A}/apple-touch-icon.png">
<link rel="preload" href="${A}/montserrat.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${jsonLd(t, lang)}</script>
<style>${CSS.replaceAll('__A__', A).trim()}</style>
</head>`;
}

function page(lang) {
  const t = T[lang], A = lang === 'en' ? 'assets' : '../assets';
  const base = lang === 'en' ? './' : '../';
  const [duck, ...rest] = GAMES;
  const vis = g => g.visits ? t.visits(g.visits) : t.newest;
  const person = (p, cls, id, name, user, photo, ava, aw, ah, li, liLabel, rbx) => `
<article class="${cls}" id="${id}">
<div class="pic"><img class="face cut" src="${A}/${photo}" width="520" height="650" loading="lazy" alt="${esc(t.photoAlt(name, user))}"><img class="ava" src="${A}/${ava}" width="${aw}" height="${ah}" loading="lazy" alt="${esc(t.avatarAlt(user))}"></div>
<h3>${esc(name)}</h3><p class="user">${esc(user)}</p><p class="role">${esc(p.role)}</p>
<p class="bio">${esc(p.bio)}</p>
<dl class="facts">${p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
<div class="btns">${ext(li, liLabel, 'btn')}${ext(rbx, t.rbx, 'btn two')}</div>
</article>`;
  const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const show = g => {
    const all = [...(g.video ? [`<video src="${A}/${g.video}" poster="${A}/${g.poster}" width="1280" height="720" muted playsinline controls preload="none" aria-label="${esc(`${g.name}: ${t.trailer}`)}"></video>`] : []), ...g.slides.map((f, i) => `<img src="${A}/${f}" width="1600" height="900"${g.video || i ? ' loading="lazy"' : ''} alt="${esc(g.name)}">`)];
    return `<div class="show cut" role="group" aria-label="${esc(g.name)}"><div class="track" tabindex="0">${all.join('')}</div><button class="prev" type="button" aria-label="${esc(t.prev)}">${arrow('M15 5l-7 7 7 7')}</button><button class="next" type="button" aria-label="${esc(t.next)}">${arrow('M9 5l7 7-7 7')}</button><div class="dots" aria-hidden="true">${all.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div></div>`;
  };
  const pet = (m, yaw, lazy) => `<span class="pet ${m}" data-m="${m}" data-yaw="${yaw}"><img src="${A}/${m}-still.webp?v=${V}" width="640" height="640"${lazy ? ' loading="lazy"' : ''} alt=""></span>`;
  const now = g => `<p class="now" data-game="${g.id}" data-text="${esc(t.now)}" hidden></p>`;
  return `${head(t, lang, A)}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header><div class="w">
<a class="home" href="./" aria-label="Protocol: Anomaly">${mark('')}</a>
<nav>${Object.entries(t.nav).map(([k, v]) => `<a href="#${k}">${esc(v)}</a>`).join('')}</nav>
<details class="langs"><summary aria-label="${esc(t.lang)}: ${t.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3.4 3 4.6 6 4.6 9.500s-1.200 6.500-4.600 9.500c-3.400-3-4.600-6-4.600-9.500S8.600 5.500 12 2.500Z"/></svg><span class="long">${t.name}</span><span class="short">${lang.toUpperCase()}</span></summary>
<div class="panel"><div hidden><b>${esc(t.sug)}</b><div class="set sug"></div></div>
<div><b>${esc(t.all)}</b><div class="set own">${Object.entries(T).map(([l, x]) => `<a href="${base}${l === 'en' ? '' : `${l}/`}" data-l="${l}" lang="${x.tag}" hreflang="${x.tag}"${l === lang ? ' aria-current="page"' : ''}>${x.name}</a>`).join('')}</div></div></div></details>
</div></header>
<main id="main">
<section class="hero navy"><div class="w">
<div><div class="logo">${mark('mark')}${word}</div>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.lead)}</p>
<div class="btns"><a class="btn" href="#games">${esc(t.play)}</a><a class="btn two" href="#brands">${esc(t.nav5)}</a></div></div>
<div class="zoo" aria-hidden="true">${pet('duck', -.5)}${pet('raccoon', .55)}${pet('mouse', -.35)}</div>
</div></section>

<section class="band stats"><div class="w">
<div class="live" data-updated="${esc(t.upd)}" hidden><div><p class="count"><i></i><b></b></p><p>${esc(t.live)}</p></div><figure><svg viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path class="area"/><path class="line"/></svg><figcaption><span>${esc(t.day)}</span><span class="upd"></span></figcaption></figure></div>
<dl>${t.stats.map(([n, l]) => `<div><dt>${esc(l)}</dt><dd translate="no"><bdi dir="ltr">${live(n)}</bdi></dd></div>`).join('')}</dl>
<p class="note month" data-was="${STORY.at(-1)}">${esc(t.snote)}</p>
</div></section>

<section class="band games" id="games"><div class="w">
<h2>${esc(t.gamesH)}</h2>
<article class="lead-game">
${show(duck)}
<div><h3><bdi>${duck.name}</bdi></h3><p class="vis">${esc(vis(duck))}</p>${now(duck)}<p>${esc(t.games[duck.id])}</p>${ext(gameUrl(duck), t.playGame(duck.name), 'btn')}</div>
</article>
<div class="grid">${rest.map(g => `
<article class="g">${g.slides ? show(g) : `<img class="cut" src="${A}/${g.id}.webp" width="1100" height="619" loading="lazy" alt="${esc(g.name)}">`}
<h3><bdi>${esc(g.name)}</bdi></h3><p class="vis">${esc(vis(g))}</p>${now(g)}<p>${esc(t.games[g.id])}</p>${ext(gameUrl(g), t.playGame(g.name), 'btn two')}</article>`).join('')}
</div>
</div></section>

<section class="band soft" id="portfolio"><div class="w">
<h2>${esc(t.nav.portfolio)}</h2><p class="under">${esc(t.pfP)}</p>
<div class="viewer">
<div class="stage" tabindex="0" role="img" aria-label="${esc(t.pfP)}"><img src="${A}/duck-still.webp?v=${V}" width="640" height="640" loading="lazy" alt=""></div>
<div class="pick">${[['duck', t.mD, -.6, .22], ['raccoon', t.mR, .6, .25], ['mouse', t.mM, -.4, .18], ['pie', t.mP, .5, .72], ['woodsword', t.mW, .45, .12], ['sword', t.mS, .45, .12]].map(([m, n, y, x], i) => `<button type="button" data-m="${m}" data-yaw="${y}" data-tilt="${x}" aria-pressed="${!i}">${esc(n)}</button>`).join('')}${[['chest', t.mC], ['rifle', t.mF], ['knife', t.mK]].map(([m, n]) => `<button type="button" data-m="${m}" data-photo aria-pressed="false">${esc(n)}</button>`).join('')}</div>
<div class="views">${[['color', t.vC], ['clay', t.vL]].map(([v, n], i) => `<button type="button" data-view="${v}" aria-pressed="${!i}">${esc(n)}</button>`).join('')}</div>
<svg class="axes" viewBox="-38 -38 76 76" aria-hidden="true">${[['X', '#ff3352'], ['Y', '#8bdc00'], ['Z', '#2890ff']].map(([n, c]) => `<g><path stroke="${c}" stroke-width="2.5"/><g><circle r="8.5" fill="${c}"/><text y="3.8" text-anchor="middle">${n}</text></g></g>`).join('')}</svg>
<div class="zoom"><button type="button" class="in" aria-label="${esc(t.zi)}">+</button><button type="button" class="out" aria-label="${esc(t.zo)}">−</button></div>
</div>
<h3 class="sk">${esc(t.dH)}</h3>
<ol class="steps">${[['sketch-mouse', 958, 508, t.caT, t.c2], ['mouse-still', 640, 640, t.d2, ''], ['bring-back-the-sun-sandwich', 725, 408, t.d3, ''], ['ingame-mouse', 800, 450, t.d4, 'Bring Back The Sun!']].map(([f, w, h, n, a]) => `<li><b>${esc(n)}</b><img src="${A}/${f}.webp?v=${V}" width="${w}" height="${h}" loading="lazy" alt="${esc(a)}"></li>`).join('')}</ol>
<figure class="swap"><div dir="ltr"><img src="${A}/final-duck.webp" width="1200" height="638" loading="lazy" alt="Detective Duck"><img class="top" src="${A}/sketch-duck.webp" width="1200" height="638" loading="lazy" alt="${esc(t.c1)}"><i></i><input type="range" min="0" max="100" value="50" aria-label="${esc(t.dS)}"></div><figcaption>${esc(t.dS)}</figcaption></figure>
</div></section>

<section class="band navy brands" id="brands"><div class="w">
<div class="top"><h2>${esc(t.oH)}</h2><p>${esc(t.wP)}</p></div>
<ul>${[t.caT, t.o3, t.oC, t.oM, t.oT, t.w5t, t.w1t, t.w3t].map(s => `<li>${esc(s)}</li>`).join('')}</ul>
<div class="btns"><a class="btn" href="#contact">${esc(t.wB)}</a></div>
</div></section>

<section class="band award"><div class="w">
<img class="cut" src="${A}/detective-duck-roblox-developers-conference.webp" width="480" height="623" loading="lazy" alt="${esc(t.awA)}">
<div><h2>${esc(t.awH)}</h2>${[t.aw1, t.aw2].map(p => `<p>${esc(p)}</p>`).join('')}${ext(LINKS.awards, t.awL, 'btn two')}</div>
</div></section>

<section class="band soft team" id="team"><div class="w">
<h2>${esc(t.teamH)}</h2>
<div class="duo">${person(t.oliver, 'p1', 'nexvon', 'Oliver Bozic', 'Nexvon', 'nexvon-photo.jpg', 'nexvon-avatar.webp', 274, 350, LINKS.liOliver, 'LinkedIn', LINKS.nexvon)}${person(t.andrea, 'p2', 'cookledeveioper', 'Andrea Dibenedetto', 'CookleDeveIoper', 'cookledeveioper-photo.jpg', 'cookledeveioper-roblox-avatar.webp', 355, 630, LINKS.liAndrea, 'LinkedIn', LINKS.cookie)}
</div></div></section>

<section class="band story" id="story"><div class="w">
<h2>${esc(t.storyH)}</h2>
<ol>${t.story.map(([d, s], i) => `<li style="--n:${i}"><b${i ? '' : ` class="month" data-was="${STORY.at(-1)}"`}>${esc(d)}</b>${i ? esc(s) : live(s)}</li>`).join('')}</ol>
</div></section>

<section class="band soft faq" id="faq"><div class="w">
<h2>${esc(t.faqH)}</h2>
<div>${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>
</div></section>

<section class="band navy contact" id="contact"><div class="w">
<div><h2>${esc(t.conH)}</h2>
<form class="write" action="mailto:${EMAIL}" method="post" enctype="text/plain" data-ok="${esc(t.fOK)}" data-no="${esc(t.fNo)}" data-mail="${EMAIL}">
<label>${esc(t.fE)}<input type="email" name="email" required maxlength="200" autocomplete="email" dir="ltr"></label>
<label>${esc(t.fT)}<input type="text" name="title" required maxlength="150"></label>
<label>${esc(t.fD)}<textarea name="text" required maxlength="5000" rows="6"></textarea></label>
<label class="hp" aria-hidden="true">Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label>
<div class="btns"><button class="btn" type="submit">${esc(t.fS)}</button></div>
<p class="small">${esc(t.fW)}</p><p class="said" role="status" hidden></p>
</form></div>
<div class="side"><div aria-hidden="true">${pet('mouse', -.45, 1)}</div></div>
</div></section>
</main>
<footer><div class="w">
${mark('')}
<nav><a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>${ext(LINKS.discord, 'Discord')}${ext(LINKS.community, 'Roblox')}${ext(LINKS.youtube, 'YouTube')}${ext(LINKS.tiktok, 'TikTok')}${ext(LINKS.instagram, 'Instagram')}</nav>
<p>${esc(t.legal)}</p>
</div></footer>
</body>
</html>
`;
}

const write = (p, s) => { const f = join(OUT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
// If a visitor's browser translates the English page, names stay as they are.
// The spaces around a name go inside the span, or translators drop them.
const NAMES = / ?(?:Protocol: Anomaly|Abandoned: Escape Room|Anomaly: Escape Room|Mindlock: Escape Room|Detective Duck|Bring Back The Sun!|Robber Raccoon|CookleDeveIoper|CookleDeveloper|CookieDeveloper|Cookie\b|Nexvon|Oliver Bozic|Andrea Dibenedetto|Roblox Innovation Awards|Roblox Developers Conference|AboutBits|Konverto|Luau|Ucupaint|Blender) ?/g;
const keepNames = html => { const i = html.indexOf('<body>'); return html.slice(0, i) + html.slice(i).replace(/>([^<]+)</g, (_, text) => `>${text.replace(NAMES, '<span translate="no">$&</span>')}<`); };
for (const l of Object.keys(LANGS)) write(`${l === 'en' ? '' : `${l}/`}index.html`, l === 'en' ? keepNames(page(l)) : page(l));
const names = Object.fromEntries(Object.entries(LANGS).map(([l, o]) => [l, o.name]));
write('assets/lang.js', readFileSync(join(HERE, 'lang.js'), 'utf8').replace('__OWN__', JSON.stringify(names)));
// The 404 page is served from any depth, so it uses full addresses.
{
  const t = T.en, [h, p, b] = NOT_FOUND;
  write('404.html', head({ ...t, title: `${h} | Protocol: Anomaly` }, 'en', `${SITE_URL}/assets`)
    .replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, '').replace(/<script src=[^>]*><\/script>\n/g, '').replace(/<script type="application\/ld\+json">.*?<\/script>\n/s, '<meta name="robots" content="noindex">\n')
    + `\n<body><main class="hero navy" style="min-height:100svh"><div class="w"><div><h1>${esc(h)}</h1><p>${esc(p)}</p><div class="btns"><a class="btn" href="${SITE_URL}/">${esc(b)}</a></div></div><img src="${SITE_URL}/assets/raccoon-still.webp" width="640" height="640" alt=""></div></main></body></html>\n`);
}
write('assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#1432c8" d="M12 0H64V64H0V12Z"/><svg x="6" y="19" width="52" height="25" viewBox="53 51 1326 634"><path fill="#fffdf0" fill-rule="evenodd" d="${MARK_PATH}"/></svg></svg>`);
write('assets/pets.js', readFileSync(join(HERE, 'pets.js'), 'utf8'));
write('assets/page.js', readFileSync(join(HERE, 'page.js'), 'utf8'));
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
const alts = [...Object.values(T).map(x => [x.tag, x.path]), ['x-default', '/']].map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}"/>`).join('');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${Object.values(T).map(x => x.path).map(p => `<url><loc>${SITE_URL}${p}</loc><lastmod>${UPDATED}</lastmod>${alts}</url>`).join('\n')}\n</urlset>\n`);
write('.nojekyll', '');
if (!/github\.io$/.test(SITE_URL)) write('CNAME', new URL(SITE_URL).hostname + '\n');
console.log('Built', SITE_URL);
