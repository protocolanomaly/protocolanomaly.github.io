// Builds the Protocol: Anomaly website into docs/.
// Run:  node build.mjs
// Moving to your own domain? Change SITE_URL below, run again, push.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://protocolanomaly.com').replace(/\/$/, '');
const HERE = dirname(fileURLToPath(import.meta.url)), OUT = join(HERE, 'docs');
const EMAIL = 'protocolanomaly@gmail.com';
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
  { id: 'robber-raccoon', name: 'Robber Raccoon', place: 133132600565998, visits: 0 },
];
const gameUrl = g => `https://www.roblox.com/games/${g.place}`;

// The texts live in lang/<code>.txt, one "key = text" per line.
// m: how millions are written in a sentence, big: the visits figure in the numbers strip.
const LANGS = {
  en: { name: 'English', og: 'en_US', m: 'M', big: '104M+' },
  it: { name: 'Italiano', og: 'it_IT', m: ' milioni', big: '104 mln+' },
  de: { name: 'Deutsch', og: 'de_DE', m: ' Mio.', big: '104 Mio.+' },
  es: { name: 'Español', og: 'es_ES', m: ' millones', big: '104 M+' },
  fr: { name: 'Français', og: 'fr_FR', m: ' millions', big: '104 M+' },
  pt: { name: 'Português', og: 'pt_BR', m: ' milhões', big: '104 mi+' },
  nl: { name: 'Nederlands', og: 'nl_NL', m: ' miljoen', big: '104 mln+' },
  pl: { name: 'Polski', og: 'pl_PL', m: ' mln', big: '104 mln+' },
  tr: { name: 'Türkçe', og: 'tr_TR', m: ' milyon', big: '104 Mn+' },
  ru: { name: 'Русский', og: 'ru_RU', m: ' млн', big: '104 млн+', plain: 1 },
  ar: { name: 'العربية', og: 'ar_AR', m: ' مليون', big: '104M+', plain: 1, rtl: 1 },
  id: { name: 'Bahasa Indonesia', og: 'id_ID', m: ' juta', big: '104 jt+' },
  vi: { name: 'Tiếng Việt', og: 'vi_VN', m: ' triệu', big: '104 triệu+', plain: 1 },
  ja: { name: '日本語', og: 'ja_JP', m: '万', big: '1.04億+', plain: 1 },
  ko: { name: '한국어', og: 'ko_KR', m: '만', big: '1.04억+', plain: 1 },
  zh: { name: '简体中文', og: 'zh_CN', tag: 'zh-Hans', m: '万', big: '1.04亿+', plain: 1 },
};
// Every other language opens through Google Translate.
const MORE = 'af sq am hy as az eu be bn bs bg my ca ceb zh-TW hr cs da eo et fi gl ka el gu ha he hi hu is ig ga jw kn kk km rw ku ky lo lv ln lt lb mk mg ms ml mt mi mr mn ne no or ps fa pa ro sm gd sr sn sd si sk sl so su sw sv tl tg ta tt te th ti tk uk ur ug uz cy xh yi yo zu'.split(' ');
const MORE_NAMES = { 'zh-TW': '繁體中文', jw: 'Basa Jawa', tl: 'Filipino', ku: 'Kurdî', no: 'Norsk', ceb: 'Cebuano', mg: 'Malagasy', sm: 'Gagana Samoa', ln: 'Lingála', su: 'Basa Sunda', ti: 'ትግርኛ', tt: 'Татар', eo: 'Esperanto', yi: 'ייִדיש' };
const cap = (s, l) => s.charAt(0).toLocaleUpperCase(l) + s.slice(1);
const moreList = Object.fromEntries(MORE.map(c => [c, MORE_NAMES[c] || cap(new Intl.DisplayNames([c], { type: 'language', fallback: 'none' }).of(c) || '', c)]).sort((a, b) => a[1].localeCompare(b[1], 'en')));
for (const [c, n] of Object.entries(moreList)) if (!n) throw new Error(`No name for ${c}`);

const STORY = ['2024-12', '2025-03', '2025-08', '2025-10', '2026-05', '2026-09'];
const KEYS = Object.keys(readLang('en'));
function readLang(l) {
  return Object.fromEntries(readFileSync(join(HERE, 'lang', `${l}.txt`), 'utf8').trim().split('\n').map(line => { const i = line.indexOf(' = '); return [line.slice(0, i), line.slice(i + 3).trim()]; }));
}
function load(l) {
  const x = readLang(l), o = LANGS[l], loc = `${o.tag || l}-u-nu-latn`;
  for (const k of KEYS) if (!x[k]) throw new Error(`lang/${l}.txt is missing "${k}"`);
  const num = n => new Intl.NumberFormat(loc).format(n);
  const wide = /^(ja|ko|zh)$/.test(l), sep = { ja: '、', zh: '、', ar: '، ' }[l] || ', ';
  const speak = a => cap(a.map(c => new Intl.DisplayNames([loc], { type: 'language' }).of(c)).join(sep), l);
  const date = d => cap(new Intl.DateTimeFormat(loc, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}-15`)), l);
  const fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const facts = (where, langs, tools) => [[x.based, where], [x.speaks, speak(langs)], [x.works, tools]];
  return {
    ...x, ...o, tag: o.tag || l, path: l === 'en' ? '/' : `/${l}/`,
    nav: { games: x.nav1, team: x.nav2, story: x.nav3, faq: x.nav4 },
    stats: [[o.big, x.s1], [l === 'en' ? '468K+' : `${num(468000)}+`, x.s2], [num(11000), x.s3], [x.s4n, x.s4]],
    playGame: g => fill(x.playG, { g }),
    visits: v => fill(x.visits, { n: (wide ? num(Math.round(v * 100)) : num(v)) + o.m }),
    games: { 'detective-duck': x.dd, 'bring-back-the-sun': x.bb, 'anomaly-escape-room': x.an, 'mindlock-escape-room': x.ml, 'robber-raccoon': x.rr },
    oliver: { role: x.oR, bio: x.oB, facts: facts(x.st, ['it', 'de', 'en'], 'Luau, Roblox Studio') },
    andrea: { role: x.aR, bio: x.aB, facts: facts(x.lom, ['it', 'en'], 'Blender, Ucupaint, Roblox Studio') },
    photoAlt: (n, u) => fill(x.photo, { n, u }), avatarAlt: u => fill(x.avatar, { u }),
    story: STORY.map((d, i) => [date(d), x[`t${i + 1}`]]),
    faq: [1, 2, 3, 4, 5].map(i => [x[`q${i}`], x[`a${i}`]]),
  };
}
const T = Object.fromEntries(Object.keys(LANGS).map(l => [l, load(l)]));
const NOT_FOUND = ['This page escaped', 'We searched every room and couldn’t find it.', 'Back to the start'];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ext = (href, label, cls = '') => `<a href="${href}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ''}><span>${esc(label)}</span></a>`;

// The PA mark, redrawn as a vector from the 2026 logo.
const MARK_PATH = 'M53 197 185 51H590C692 51 776 128 782 236L884 51H1036L1379 681H1150L960 466 770 683H537L668 437C641 453 612 461 580 461H330V685H53ZM330 197V335H505C543 335 568 304 568 266 568 228 543 197 505 197ZM945 284 931 379H992L977 284A47 47 0 1 0 945 284Z';
const mark = cls => `<svg class="${cls}" viewBox="53 51 1326 634" aria-hidden="true"><path fill-rule="evenodd" d="${MARK_PATH}"/></svg>`;

const CONFETTI = [[6,12,20,0],[13,34,-40,1],[21,8,65,2],[27,30,10,3],[31,18,-25,4],[25,58,48,5],[33,46,-60,0],[23,80,30,1],[36,8,-15,2],[66,34,75,3],[69,18,20,4],[72,70,-35,5],[73,8,55,0],[78,42,-10,1],[84,24,35,2],[89,46,-70,3],[94,14,15,4],[97,36,-45,5],[74,86,80,3],[17,24,-20,0]];

const CSS = `
@font-face{font-family:Rammetto One;src:url(__A__/rammetto-one.woff2) format("woff2");font-display:swap}
@font-face{font-family:Rammetto One;src:url(__A__/rammetto-one-latin-ext.woff2) format("woff2");font-display:swap;unicode-range:U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20C0}
@font-face{font-family:Montserrat;src:url(__A__/montserrat.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:Montserrat;src:url(__A__/montserrat-latin-ext.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AA,U+20AD-20C0}
@font-face{font-family:Montserrat;src:url(__A__/montserrat-vietnamese.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
@font-face{font-family:Montserrat;src:url(__A__/montserrat-cyrillic.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
:root{--disp:"Rammetto One","Arial Black",sans-serif;--dw:400;color-scheme:light;--blue:#1432c8;--deep:#0b1f8f;--cream:#fffdf0;--cyan:#4dfaff;--ink:#0a1450;--c:28px}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:80px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--blue);color:var(--cream);font:500 17px/1.6 Montserrat,system-ui,sans-serif;overflow-x:clip}
img,svg{display:block;max-width:100%}img{height:auto}
html.plain{--disp:Montserrat,system-ui,sans-serif;--dw:900}html.plain :is(h1,h2,h3){line-height:1.25}:lang(ko){word-break:keep-all}:lang(ja){word-break:auto-phrase}
h1,h2,h3{font-family:var(--disp);font-weight:var(--dw);line-height:1.12;margin:0;text-wrap:balance}
h2{font-size:clamp(30px,4.4vw,52px)}p{margin:0;text-wrap:pretty}
a{color:inherit}:focus-visible{outline:3px solid #ffd21f;outline-offset:3px}
.skip{position:absolute;top:-99px;inset-inline-start:12px}.skip:focus{top:12px;z-index:20;background:var(--cream);color:var(--ink);padding:10px 16px}
.w{max-width:1240px;margin-inline:auto}
.band{padding:clamp(56px,8vw,112px) max(5vw,20px)}
.cut{clip-path:polygon(var(--c) 0,100% 0,100% 100%,0 100%,0 var(--c))}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 26px 12px 30px;font-weight:800;text-decoration:none;text-align:center;line-height:1.2;background:var(--cream);color:var(--ink);clip-path:polygon(14px 0,100% 0,100% 100%,0 100%,0 14px);transition:background .15s}
.btn:hover{background:var(--cyan)}.btn.alt{background:var(--cyan)}.btn.alt:hover{background:var(--cream)}.btn.dark{background:var(--deep);color:var(--cream)}.btn.dark:hover{background:var(--blue)}
.btn:focus-visible{outline-offset:-6px;outline-color:var(--blue)}
.btns{display:flex;flex-wrap:wrap;gap:12px}

header{position:sticky;top:0;z-index:10;background:var(--deep);padding:0 max(3vw,16px)}
header .w{position:relative;display:flex;align-items:center;gap:8px 28px;min-height:64px}
.home{display:flex;align-items:center;min-height:44px;margin-inline-end:auto}.home svg{width:72px;fill:var(--cream)}
header nav{display:flex;gap:4px}header nav a,.langs summary{display:flex;align-items:center;min-height:44px;padding:0 12px;text-decoration:none;font-weight:700;font-size:15px}
header nav a:hover,.langs summary:hover{color:var(--cyan)}
.langs summary{gap:8px;cursor:pointer;list-style:none}.langs summary::-webkit-details-marker{display:none}
.langs svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8}.langs .short{display:none}
.panel{position:absolute;top:100%;inset-inline-end:0;width:min(600px,100%);max-height:calc(100vh - 76px);max-height:calc(100dvh - 76px);overflow:auto;overscroll-behavior:contain;background:var(--cream);color:var(--ink);padding:20px;box-shadow:0 18px 40px #050b3d66}
.panel b,.panel .all summary{font-weight:800;font-size:15px}.panel>div+div,.panel .all{margin-top:18px}.panel .all summary{color:var(--blue);padding:0}.panel .all summary:hover{color:var(--ink)}.panel .all summary::before{content:"+";font-size:20px}.panel .all[open] summary::before{content:"–"}
.set{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:2px 8px;margin:6px -10px 0}
.set a{display:flex;align-items:center;min-height:44px;padding:4px 10px;font-weight:600;font-size:16px;line-height:1.25;text-decoration:none}.set a:hover{background:var(--cyan)}.set [aria-current]{background:var(--blue);color:var(--cream)}
.sug a{background:#dcfcff}.sug{gap:8px;margin-inline:0}

.hero{position:relative;overflow:hidden;min-height:min(calc(100svh - 64px),920px);display:grid;justify-items:center;align-content:start;padding:0 20px 56px;text-align:center;background:radial-gradient(62% 72% at 72% 40%,#5470de 0,#2f4cd6 48%,transparent 100%),linear-gradient(180deg,#1029b4,#1838dc)}
.hero>*{position:relative}
.hero .rac{width:auto;height:min(33svh,300px);margin:-8px 0 -14px 6%;transform-origin:66% 0;animation:swing 5s ease-in-out infinite alternate;z-index:2}
.hero .duck,.hero .mouse{position:absolute;bottom:0;width:auto}
.hero .duck{left:0;height:min(68svh,42vw,640px)}.hero .mouse{right:0;height:min(48svh,30vw,450px)}
.hero .mark{width:min(44vw,48svh,460px);fill:var(--cream);filter:drop-shadow(4px 5px 0 #0b1f8f)}
.word{direction:ltr;font-family:"Rammetto One","Arial Black",sans-serif;color:var(--cyan);font-size:min(3.35vw,3.65svh,35px);letter-spacing:.06em;line-height:1;margin-top:18px;white-space:nowrap}
.hero h1{font-size:clamp(26px,2.9vw,40px);max-width:15em;margin-top:26px}
.hero .lead{max-width:33em;margin-top:14px}.hero .btns{justify-content:center;margin-top:24px}
.conf{position:absolute;inset:0;overflow:hidden}.conf i{position:absolute;width:9px;height:17px;animation:drift 7s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(-1.3deg)}to{transform:rotate(1.3deg)}}
@keyframes drift{from{translate:0 -14px}to{translate:6px 18px}}

.stats{background:var(--cream);color:var(--ink);padding-block:clamp(36px,5vw,60px)}
.stats dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;margin:0}
.stats div{display:flex;flex-direction:column}.stats dt{order:2;font-weight:600;line-height:1.4;margin-top:8px;hyphens:auto;overflow-wrap:break-word}
.stats dd{margin:0;font:var(--dw) clamp(26px,3.1vw,44px)/1 var(--disp);color:var(--blue);white-space:nowrap}
.note{font-size:14px;margin-top:24px}

.live{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:24px clamp(32px,6vw,88px);align-items:center;margin-bottom:clamp(36px,5vw,60px)}.live[hidden],.now[hidden]{display:none}
.live p{font-weight:700;font-size:19px;line-height:1.35}.live .count{display:flex;align-items:center;gap:16px;font:var(--dw) clamp(44px,6.4vw,88px)/1 var(--disp);color:var(--blue);margin-bottom:10px}.live .count b{font-weight:inherit}
.live .count i,.now::before{content:"";flex:none;width:.24em;height:.24em;border-radius:50%;background:#12b85a;animation:pulse 2s infinite}
.live figure{margin:0}.live:not(.chart) figure svg,.live:not(.chart) figcaption span:first-child{display:none}.live svg{width:100%;height:120px;overflow:visible}.live .area{fill:#4dfaff66}.live .line{fill:none;stroke:var(--blue);stroke-width:3;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.live figcaption{display:flex;justify-content:space-between;gap:16px;font-size:14px;font-weight:600;margin-top:10px}
.now{display:flex;align-items:center;gap:9px;font-weight:800}.now::before{width:10px;height:10px;background:#3ee86b}
@keyframes pulse{50%{opacity:.35}}
.show{position:relative;width:100%;background:var(--deep)}.track{direction:ltr;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.track::-webkit-scrollbar{display:none}
.track>*{flex:0 0 100%;width:100%;height:auto;align-self:flex-start;aspect-ratio:16/9;object-fit:cover;scroll-snap-align:start}.track:focus-visible{outline-offset:-4px}
.show button{position:absolute;top:50%;width:44px;height:44px;margin-top:-22px;border:0;padding:0;display:grid;place-items:center;background:var(--cream);color:var(--ink);cursor:pointer}.show button:hover{background:var(--cyan)}.show .prev{left:0}.show .next{right:0}.show button svg{width:24px;fill:none;stroke:currentColor;stroke-width:3}
.dots{direction:ltr;position:absolute;top:14px;right:14px;display:flex;gap:7px;padding:7px;background:#0b1f8fb3;pointer-events:none}.dots i{width:9px;height:9px;background:#fffdf099}.dots .on{background:var(--cyan)}
.games{background:var(--blue)}
.lead-game{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center;margin-top:36px}
.lead-game img,.g img{width:100%;aspect-ratio:16/9;object-fit:cover}
.lead-game h3{font-size:clamp(28px,3.4vw,42px)}.g h3{font-size:clamp(21px,2.1vw,27px)}
.vis{color:var(--cyan);font-weight:800;margin-top:8px}
.lead-game p:not(.vis,.now){margin:14px 0 24px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(40px,5vw,64px) clamp(24px,4vw,56px);margin-top:clamp(48px,6vw,80px)}
.g{display:flex;flex-direction:column;align-items:flex-start}.g h3{margin-top:20px}.g p:not(.vis,.now){margin:10px 0 18px;max-width:36em}.g .btn{margin-top:auto}

.award{background:#05081f}
.award .w{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(28px,6vw,88px);align-items:center}
.award img{width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 25%}
.award p{margin-top:18px;max-width:34em;font-size:18px}.award .btn{margin-top:28px}

.team{background:var(--cream);color:var(--ink)}.team h2{color:var(--blue)}.team .intro{margin-top:14px;font-size:19px}
.duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(32px,5vw,72px);margin-top:44px}
.pic{position:relative;padding:0 24% 0 0;background:linear-gradient(90deg,transparent 30%,var(--p) 30%)}
.pic .face{width:100%;aspect-ratio:4/5;object-fit:cover}.pic .ava{position:absolute;right:2%;bottom:0;height:66%;width:auto}
.p1{--p:var(--cyan)}.p1 .ava{height:60%;right:-4%}.p2{--p:#c9b8ff}
.duo h3{font-size:clamp(23px,2.5vw,32px);margin-top:26px}.user{font-weight:800;color:var(--blue);margin-top:6px}.role{font-weight:800}
.bio{margin-top:12px}.facts{margin:18px 0 22px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 18px}.facts dt{font-weight:800}.facts dd{margin:0}

.story{background:var(--deep)}
.story ol{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px clamp(24px,4vw,56px)}
.story b{display:block;font:var(--dw) clamp(21px,2vw,26px)/1.2 var(--disp);color:var(--cyan);margin-bottom:8px}

.faq{background:var(--cyan);color:var(--ink)}
.faq h2{font-size:clamp(28px,3.3vw,44px)}.faq .w{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:32px clamp(32px,6vw,88px)}
.faq h3{font:800 20px/1.35 Montserrat,system-ui,sans-serif}.faq h3+p{margin:6px 0 28px;max-width:40em}.faq div p:last-child{margin-bottom:0}

.contact{position:relative;overflow:hidden;background:linear-gradient(180deg,#1838dc,#1029b4)}
.contact .in{max-width:620px}.contact p{margin:16px 0 26px;font-size:18px}
.contact .mouse{position:absolute;right:0;bottom:0;height:88%;width:auto}
[dir=rtl] .contact .mouse{right:auto;left:0;transform:scaleX(-1)}
footer{background:var(--deep);padding:36px max(5vw,20px);font-size:15px}
footer .w{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center}footer svg{width:84px;fill:var(--cream)}
footer nav{display:flex;flex-wrap:wrap;gap:0 20px}footer nav a{display:flex;align-items:center;min-height:44px;font-weight:700}footer p{flex:1 1 100%;max-width:60em}

@media(max-width:900px){
 header .w{gap:4px}header nav a,.langs summary{padding:0 9px}.langs .long{display:none}.langs .short{display:block}header nav a:nth-child(n+3){display:none}
 .conf{inset:0 0 auto;height:min(92vw,560px)}
 .hero{min-height:0;padding-bottom:calc(min(64vw,430px) + 24px)}
 .hero .rac{height:auto;width:min(66vw,400px)}.hero .mark{width:min(66vw,400px)}.word{font-size:min(5vw,30px);margin-top:16px}
 .hero .duck{height:min(64vw,430px)}.hero .mouse{height:min(50vw,330px)}
 .stats dl{grid-template-columns:repeat(2,minmax(0,1fr))}.stats dd{font-size:min(6vw,44px)}
 .live,.lead-game,.award .w,.faq .w{grid-template-columns:minmax(0,1fr)}
 .story ol{grid-template-columns:repeat(2,minmax(0,1fr))}
 .contact{padding-bottom:min(66vw,400px)}.contact .mouse{height:min(60vw,360px)}
}
@media(min-width:901px) and (max-height:820px){.hero{padding-bottom:32px}.hero .rac{height:25svh}.hero .mark{width:41svh}.word{font-size:min(3.35vw,3.1svh);margin-top:12px}.hero h1{font-size:30px;margin-top:16px}.hero .lead{margin-top:8px}.hero .btns{margin-top:16px}}
@media(max-width:640px){
 body{font-size:16px}.grid,.duo,.story ol{grid-template-columns:minmax(0,1fr)}
 .story ol{gap:24px}.hero .btns{width:100%}.btns .btn{flex:1 1 100%}.g .btn,.lead-game .btn{width:100%}:root{--c:20px}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.hero .rac,.conf i,.live .count i,.now::before{animation:none}}
`;

function jsonLd(t, lang) {
  const org = `${SITE_URL}/#org`, img = f => `${SITE_URL}/assets/${f}`;
  const person = (id, name, user, alt, job, photo, links) => ({ '@type': 'Person', '@id': `${SITE_URL}/#${id}`, name, alternateName: [user, ...alt], jobTitle: job, image: img(photo), worksFor: { '@id': org }, sameAs: links });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': org, name: 'Protocol: Anomaly', alternateName: ['Protocol Anomaly', 'PA'], url: `${SITE_URL}/`, email: EMAIL, logo: img('logo-512.png'), image: img('share.jpg'), description: t.desc, address: { '@type': 'PostalAddress', addressCountry: 'IT' }, founder: [{ '@id': `${SITE_URL}/#cookledeveioper` }, { '@id': `${SITE_URL}/#nexvon` }], sameAs: [LINKS.community, LINKS.discord, LINKS.youtube, LINKS.tiktok, LINKS.instagram] },
    person('nexvon', 'Oliver B.', 'Nexvon', [], 'Roblox developer', 'nexvon-photo.jpg', [LINKS.nexvon]),
    person('cookledeveioper', 'Andrea D.', 'CookleDeveIoper', ['CookleDeveloper', 'Cookie'], 'Roblox game designer, 3D modeller and builder', 'cookledeveioper-photo.jpg', [LINKS.cookie]),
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
<script src="${A}/lang.js"></script>
<script src="${A}/page.js" defer></script>
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${SITE_URL}${t.path}">
${Object.values(T).map(x => `<link rel="alternate" hreflang="${x.tag}" href="${SITE_URL}${x.path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">
<meta name="theme-color" content="#0b1f8f">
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
<link rel="preload" href="${A}/rammetto-one.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${jsonLd(t, lang)}</script>
<style>${CSS.replaceAll('__A__', A).trim()}</style>
</head>`;
}

const COLORS = ['#ff2d3a', '#ffd21f', '#3ee86b', '#e04be0', '#2aa5ff', '#fffdf0'];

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
<div class="btns">${ext(li, liLabel, 'btn dark')}${ext(rbx, t.rbx, 'btn alt')}</div>
</article>`;
  const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const show = g => {
    const all = [...(g.video ? [`<video src="${A}/${g.video}" poster="${A}/${g.poster}" width="1280" height="720" muted playsinline controls preload="none" aria-label="${esc(`${g.name}: ${t.trailer}`)}"></video>`] : []), ...g.slides.map((f, i) => `<img src="${A}/${f}" width="1600" height="900"${g.video || i ? ' loading="lazy"' : ''} alt="${esc(g.name)}">`)];
    return `<div class="show cut" role="group" aria-label="${esc(g.name)}"><div class="track" tabindex="0">${all.join('')}</div><button class="prev" type="button" aria-label="${esc(t.prev)}">${arrow('M15 5l-7 7 7 7')}</button><button class="next" type="button" aria-label="${esc(t.next)}">${arrow('M9 5l7 7-7 7')}</button><div class="dots" aria-hidden="true">${all.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div></div>`;
  };
  const now = g => `<p class="now" data-game="${g.id}" data-text="${esc(t.now)}" hidden></p>`;
  return `${head(t, lang, A)}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header><div class="w">
<a class="home" href="./" aria-label="Protocol: Anomaly">${mark('')}</a>
<nav>${Object.entries(t.nav).map(([k, v]) => `<a href="#${k}">${esc(v)}</a>`).join('')}</nav>
<details class="langs"><summary aria-label="${esc(t.lang)}: ${t.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3.4 3 4.6 6 4.6 9.500s-1.200 6.500-4.600 9.500c-3.400-3-4.600-6-4.600-9.500S8.600 5.500 12 2.500Z"/></svg><span class="long">${t.name}</span><span class="short">${lang.toUpperCase()}</span></summary>
<div class="panel"><div hidden><b>${esc(t.sug)}</b><div class="set sug"></div></div>
<div><b>${esc(t.all)}</b><div class="set own">${Object.entries(T).map(([l, x]) => `<a href="${base}${l === 'en' ? '' : `${l}/`}" data-l="${l}" lang="${x.tag}" hreflang="${x.tag}"${l === lang ? ' aria-current="page"' : ''}>${x.name}</a>`).join('')}</div></div>
<details class="all" hidden><summary>${esc(t.other)}</summary><div class="set more"></div></details></div></details>
</div></header>
<main id="main">
<section class="hero">
<div class="conf" aria-hidden="true">${CONFETTI.map(([x, y, r, c], i) => `<i style="left:${x}%;top:${y}%;rotate:${r}deg;background:${COLORS[c]};animation-delay:-${(i * 1.3 % 7).toFixed(1)}s"></i>`).join('')}</div>
<img class="duck" src="${A}/duck.webp" width="735" height="1158" alt="">
<img class="mouse" src="${A}/mouse.webp" width="588" height="789" alt="">
<img class="rac" src="${A}/raccoon.webp" width="1041" height="720" alt="">
${mark('mark')}
<p class="word" translate="no">PROTOCOL: ANOMALY</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
<div class="btns"><a class="btn alt" href="#games">${esc(t.play)}</a><a class="btn" href="#team">${esc(t.meet)}</a></div>
</section>

<section class="band stats"><div class="w">
<div class="live" data-updated="${esc(t.upd)}" hidden><div><p class="count"><i></i><b></b></p><p>${esc(t.live)}</p></div><figure><svg viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path class="area"/><path class="line"/></svg><figcaption><span>${esc(t.day)}</span><span class="upd"></span></figcaption></figure></div>
<dl>${t.stats.map(([n, l]) => `<div><dt>${esc(l)}</dt><dd translate="no"><bdi dir="ltr">${esc(n)}</bdi></dd></div>`).join('')}</dl>
<p class="note">${esc(t.snote)}</p>
</div></section>

<section class="band games" id="games"><div class="w">
<h2>${esc(t.gamesH)}</h2>
<article class="lead-game">
${show(duck)}
<div><h3><bdi>${duck.name}</bdi></h3><p class="vis">${esc(vis(duck))}</p>${now(duck)}<p>${esc(t.games[duck.id])}</p>${ext(gameUrl(duck), t.playGame(duck.name), 'btn alt')}</div>
</article>
<div class="grid">${rest.map(g => `
<article class="g">${g.slides ? show(g) : `<img class="cut" src="${A}/${g.id}.webp" width="1100" height="619" loading="lazy" alt="${esc(g.name)}">`}
<h3><bdi>${esc(g.name)}</bdi></h3><p class="vis">${esc(vis(g))}</p>${now(g)}<p>${esc(t.games[g.id])}</p>${ext(gameUrl(g), t.playGame(g.name), 'btn')}</article>`).join('')}
</div>
</div></section>

<section class="band award"><div class="w">
<img class="cut" src="${A}/detective-duck-roblox-developers-conference.webp" width="480" height="623" loading="lazy" alt="${esc(t.awA)}">
<div><h2>${esc(t.awH)}</h2>${[t.aw1, t.aw2].map(p => `<p>${esc(p)}</p>`).join('')}${ext(LINKS.awards, t.awL, 'btn')}</div>
</div></section>

<section class="band team" id="team"><div class="w">
<h2>${esc(t.teamH)}</h2><p class="intro">${esc(t.teamP)}</p>
<div class="duo">${person(t.oliver, 'p1', 'nexvon', 'Oliver B.', 'Nexvon', 'nexvon-photo.jpg', 'nexvon-avatar.webp', 274, 350, LINKS.liOliver, 'LinkedIn', LINKS.nexvon)}${person(t.andrea, 'p2', 'cookledeveioper', 'Andrea D.', 'CookleDeveIoper', 'cookledeveioper-photo.jpg', 'cookledeveioper-roblox-avatar.webp', 355, 630, LINKS.liAndrea, 'LinkedIn', LINKS.cookie)}
</div></div></section>

<section class="band story" id="story"><div class="w">
<h2>${esc(t.storyH)}</h2>
<ol>${t.story.map(([d, s]) => `<li><b>${esc(d)}</b>${esc(s)}</li>`).join('')}</ol>
</div></section>

<section class="band faq" id="faq"><div class="w">
<h2>${esc(t.faqH)}</h2>
<div>${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a).replace(EMAIL, `<a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>`)}</p>`).join('')}</div>
</div></section>

<section class="band contact" id="contact">
<img class="mouse" src="${A}/mouse.webp" width="588" height="789" loading="lazy" alt="">
<div class="w"><div class="in"><h2>${esc(t.conH)}</h2><p>${esc(t.conP)}</p>
<div class="btns"><a class="btn alt" href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>${ext(LINKS.discord, 'Discord', 'btn')}${ext(LINKS.community, t.join, 'btn')}</div></div></div>
</section>
</main>
<footer><div class="w">
${mark('')}
<nav><a href="mailto:${EMAIL}">Email</a>${ext(LINKS.discord, 'Discord')}${ext(LINKS.community, 'Roblox')}${ext(LINKS.youtube, 'YouTube')}${ext(LINKS.tiktok, 'TikTok')}${ext(LINKS.instagram, 'Instagram')}</nav>
<p>${esc(t.legal)}</p>
</div></footer>
</body>
</html>
`;
}

const write = (p, s) => { const f = join(OUT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
// Google Translate starts from the English page: keep names as they are.
// The spaces around a name go inside the span, or Google drops them.
const NAMES = / ?(?:Protocol: Anomaly|Abandoned: Escape Room|Anomaly: Escape Room|Mindlock: Escape Room|Detective Duck|Bring Back The Sun!|Robber Raccoon|CookleDeveIoper|CookleDeveloper|CookieDeveloper|Cookie\b|Nexvon|Oliver B\.|Andrea D\.|Roblox Innovation Awards|Roblox Developers Conference|AboutBits|Konverto|Luau|Ucupaint|Blender) ?/g;
const keepNames = html => { const i = html.indexOf('<body>'); return html.slice(0, i) + html.slice(i).replace(/>([^<]+)</g, (_, text) => `>${text.replace(NAMES, '<span translate="no">$&</span>')}<`); };
for (const l of Object.keys(LANGS)) write(`${l === 'en' ? '' : `${l}/`}index.html`, l === 'en' ? keepNames(page(l)) : page(l));
const names = Object.fromEntries(Object.entries(LANGS).map(([l, o]) => [l, o.name]));
write('assets/lang.js', readFileSync(join(HERE, 'lang.js'), 'utf8').replace('__SITE__', SITE_URL).replace('__OWN__', JSON.stringify(names)).replace('__MORE__', JSON.stringify(moreList)));
// The 404 page is served from any depth, so it uses full addresses.
{
  const t = T.en, [h, p, b] = NOT_FOUND;
  write('404.html', head({ ...t, title: `${h} | Protocol: Anomaly` }, 'en', `${SITE_URL}/assets`)
    .replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, '').replace(/<script src=[^>]*><\/script>\n/g, '').replace(/<script type="application\/ld\+json">.*?<\/script>\n/s, '<meta name="robots" content="noindex">\n')
    + `\n<body><main class="hero" style="min-height:100svh"><img class="duck" src="${SITE_URL}/assets/duck.webp" width="735" height="1158" alt=""><img class="mouse" src="${SITE_URL}/assets/mouse.webp" width="588" height="789" alt=""><img class="rac" src="${SITE_URL}/assets/raccoon.webp" width="1041" height="720" alt=""><h1 style="margin-top:48px">${esc(h)}</h1><p class="lead">${esc(p)}</p><div class="btns"><a class="btn alt" href="${SITE_URL}/">${esc(b)}</a></div></main></body></html>\n`);
}
write('assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#1432c8" d="M12 0H64V64H0V12Z"/><svg x="6" y="19" width="52" height="25" viewBox="53 51 1326 634"><path fill="#fffdf0" fill-rule="evenodd" d="${MARK_PATH}"/></svg></svg>`);
write('assets/page.js', readFileSync(join(HERE, 'page.js'), 'utf8'));
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
const alts = [...Object.values(T).map(x => [x.tag, x.path]), ['x-default', '/']].map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${p}"/>`).join('');
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${Object.values(T).map(x => x.path).map(p => `<url><loc>${SITE_URL}${p}</loc><lastmod>${UPDATED}</lastmod>${alts}</url>`).join('\n')}\n</urlset>\n`);
write('.nojekyll', '');
if (!/github\.io$/.test(SITE_URL)) write('CNAME', new URL(SITE_URL).hostname + '\n');
console.log('Built', SITE_URL);
