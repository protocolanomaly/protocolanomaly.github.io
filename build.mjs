// Builds the Protocol: Anomaly website into docs/.
// Run:  node build.mjs
// Moving to your own domain? Change SITE_URL below, run again, push.
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://protocolanomaly.github.io').replace(/\/$/, '');
const OUT = join(dirname(fileURLToPath(import.meta.url)), 'docs');
const UPDATED = '2026-12-28';

const LINKS = {
  community: 'https://www.roblox.com/communities/35639298/Protocol-Anomaly',
  nexvon: 'https://www.roblox.com/users/717406944/profile',
  cookie: 'https://www.roblox.com/users/1646168982/profile',
  liOliver: 'https://www.linkedin.com/in/oliver-bozic-2227b7382/',
  liAndrea: 'https://www.linkedin.com/in/andrea-dibenedetto-421969400/',
  tiktok: 'https://www.tiktok.com/@protocol.anomaly',
  instagram: 'https://www.instagram.com/protocolanomaly/',
  awards: 'https://about.roblox.com/newsroom/2026/09/2026-roblox-innovation-awards',
};

const GAMES = [
  { id: 'detective-duck', name: 'Detective Duck', place: 131572543049913, visits: 69.2 },
  { id: 'bring-back-the-sun', name: 'Bring Back The Sun!', place: 112291455733279, visits: 10.5 },
  { id: 'anomaly-escape-room', name: 'Anomaly: Escape Room', place: 109973411277859, visits: 13.8 },
  { id: 'mindlock-escape-room', name: 'Mindlock: Escape Room', place: 93729973089151, visits: 10.8 },
  { id: 'robber-raccoon', name: 'Robber Raccoon', place: 133132600565998, visits: 0 },
];
const gameUrl = g => `https://www.roblox.com/games/${g.place}`;

const T = {
  en: {
    path: '/', locale: 'en_US', other: 'it', otherLabel: 'Italiano',
    title: 'Protocol: Anomaly | Roblox developers from Italy',
    desc: 'Nexvon and CookleDeveIoper are a duo of Roblox developers from Italy. They make Detective Duck, Bring Back The Sun! and more, with over 104 million visits.',
    skip: 'Skip to content',
    nav: { games: 'Games', team: 'The duo', story: 'Our story', faq: 'Questions' },
    h1: 'Two Roblox developers from Italy',
    lead: 'We’re Nexvon and Cookie. We make mystery and escape-room games on Roblox, and players have visited them more than 104 million times.',
    play: 'Play our games', meet: 'Meet the duo',
    stats: [['104M+', 'visits to our games'], ['468K+', 'community members'], ['11,000', 'players at once in Bring Back The Sun!'], ['1 of 4', 'nominees for best puzzle game, Roblox Innovation Awards 2026']],
    statsNote: 'Visits and members from Roblox, December 2026.',
    gamesH: 'Our games',
    playGame: n => `Play ${n}`, visits: v => `${v}M+ visits`, newest: 'Our newest game',
    games: {
      'detective-duck': 'Someone committed a crime, and a duck in a hat is on the case. Search each map for evidence, question the suspects and vote on who did it, alone or in a group of up to five.',
      'bring-back-the-sun': 'A wizard has covered the world in endless rain. Solve puzzles, find four relics and break the curse.',
      'anomaly-escape-room': 'You’re stuck, and something isn’t right. Work your way out of each map, alone or with friends.',
      'mindlock-escape-room': 'Themed rooms from ancient temples to wizard realms. Beat the puzzle before time runs out.',
      'robber-raccoon': 'An escape room where you break in. Pull off one heist at a time until you’re ready for the big bank.',
    },
    awardH: 'Our duck made it to the big screen',
    awardP: ['Detective Duck was one of four games nominated for best puzzle game at the 2026 Roblox Innovation Awards.', 'It was also shown during keynotes at the Roblox Developers Conference in California. Not bad for a project we started for fun.'],
    awardLink: 'See the 2026 awards on Roblox',
    awardAlt: 'Detective Duck on the big screen in front of the audience at the Roblox Developers Conference 2026',
    teamH: 'Meet the duo',
    teamP: 'We design and plan every game together. Then one of us writes the code and the other builds the world.',
    oliver: { role: 'UI, scripting, game design and planning', bio: 'Co-founder of Protocol: Anomaly. On Roblox Studio since 2021, covering interface design, game code, game design and planning. Also worked in front-end development with React at AboutBits and Vue at Konverto, both in South Tyrol.', facts: [['Based in', 'South Tyrol, Italy'], ['Speaks', 'Italian, German, English'], ['Works with', 'Luau, Roblox Studio, UI design']] },
    andrea: { role: 'Game design, planning, 3D modelling and building', bio: 'Co-founder of Protocol: Anomaly, known as Cookie. Building on Roblox since 2019, and maker of the 3D models and maps in our games, alongside game design and planning. Also a mechatronics student with CAD experience in SolidWorks and Inventor.', facts: [['Based in', 'Italy'], ['Speaks', 'Italian, English'], ['Works with', 'Blender, Ucupaint, Roblox Studio']] },
    photoAlt: (n, u) => `${n}, known on Roblox as ${u}, co-founder of Protocol: Anomaly`,
    avatarAlt: u => `Roblox avatar of ${u}`,
    rbx: 'Roblox profile',
    storyH: 'How we got here',
    story: [['Dec 2024', 'Cookie starts Abandoned: Escape Room. It goes on to pass 1.2 million visits.'], ['Mar 2025', 'Mindlock: Escape Room becomes the first game in our community.'], ['Aug 2025', 'Anomaly: Escape Room follows, and gives the community its theme.'], ['Oct 2025', 'We start Detective Duck, now our biggest game.'], ['May 2026', 'We start Bring Back The Sun! It later peaks at over 11,000 players at once.'], ['Sep 2026', 'Detective Duck is nominated at the Roblox Innovation Awards.']],
    faqH: 'Questions people ask',
    faq: [
      ['Who is Protocol: Anomaly?', 'Protocol: Anomaly is a two-person Roblox game studio and community from Italy, run by Nexvon (Oliver Bozic) and CookleDeveIoper (Andrea Dibenedetto).'],
      ['Who is Nexvon?', 'Nexvon is Oliver Bozic, a Roblox developer from South Tyrol, Italy, who does UI, scripting, game design and planning at Protocol: Anomaly.'],
      ['Who is CookleDeveIoper?', 'CookleDeveIoper, or Cookie, is Andrea Dibenedetto, who does game design, planning, 3D modelling and building at Protocol: Anomaly. The username is spelled with a capital i where you’d expect an L, so many people search for “CookleDeveloper” or “CookieDeveloper”.'],
      ['Who made Detective Duck?', 'We did. Protocol: Anomaly makes Detective Duck, along with Bring Back The Sun!, Robber Raccoon, Anomaly: Escape Room and Mindlock: Escape Room.'],
      ['How can I contact you?', 'For work and press, message either of us on LinkedIn. For game news and updates, join our Roblox community.'],
    ],
    contactH: 'Come say hi', contactP: 'Players: join the community for updates and new cases. Studios, brands and press: write to us on LinkedIn.',
    join: 'Join the community', liO: 'Oliver on LinkedIn', liA: 'Andrea on LinkedIn',
    legal: 'Protocol: Anomaly is an independent team and is not affiliated with Roblox Corporation. This site uses no cookies and no tracking.',
    nf: ['This page escaped', 'We searched every room and couldn’t find it.', 'Back to the start'],
  },
  it: {
    path: '/it/', locale: 'it_IT', other: 'en', otherLabel: 'English',
    title: 'Protocol: Anomaly | Sviluppatori Roblox dall’Italia',
    desc: 'Nexvon e CookleDeveIoper sono un duo di sviluppatori Roblox dall’Italia. Creano Detective Duck, Bring Back The Sun! e altri giochi, con oltre 104 milioni di visite.',
    skip: 'Vai al contenuto',
    nav: { games: 'Giochi', team: 'Il duo', story: 'La storia', faq: 'Domande' },
    h1: 'Due sviluppatori Roblox dall’Italia',
    lead: 'Siamo Nexvon e Cookie. Creiamo giochi di mistero ed escape room su Roblox, visitati più di 104 milioni di volte.',
    play: 'Gioca ai nostri giochi', meet: 'Conosci il duo',
    stats: [['104 mln+', 'visite ai nostri giochi'], ['468.000+', 'membri della community'], ['11.000', 'giocatori insieme su Bring Back The Sun!'], ['1 su 4', 'tra i candidati a miglior puzzle, Roblox Innovation Awards 2026']],
    statsNote: 'Visite e membri: dati Roblox, dicembre 2026.',
    gamesH: 'I nostri giochi',
    playGame: n => `Gioca a ${n}`, visits: v => `Oltre ${String(v).replace('.', ',')} milioni di visite`, newest: 'Il nostro gioco più recente',
    games: {
      'detective-duck': 'C’è stato un crimine e il caso è in mano a un’anatra col cappello. Cerca le prove in ogni mappa, interroga i sospettati e vota il colpevole, da solo o in gruppi fino a cinque giocatori.',
      'bring-back-the-sun': 'Un mago ha coperto il mondo di pioggia senza fine. Risolvi gli enigmi, trova quattro reliquie e spezza la maledizione.',
      'anomaly-escape-room': 'Sei bloccato e qualcosa non torna. Trova la via d’uscita da ogni mappa, da solo o con gli amici.',
      'mindlock-escape-room': 'Stanze a tema, dai templi antichi ai regni dei maghi. Risolvi l’enigma prima che scada il tempo.',
      'robber-raccoon': 'Un’escape room in cui devi entrare, non uscire. Un colpo alla volta, fino alla grande banca.',
    },
    awardH: 'La nostra anatra è finita sul grande schermo',
    awardP: ['Detective Duck è stato uno dei quattro giochi candidati come miglior puzzle ai Roblox Innovation Awards 2026.', 'È stato anche mostrato durante i keynote della Roblox Developers Conference in California. Niente male per un progetto nato per divertimento.'],
    awardLink: 'Guarda i premi 2026 su Roblox',
    awardAlt: 'Detective Duck sul grande schermo davanti al pubblico della Roblox Developers Conference 2026',
    teamH: 'Conosci il duo',
    teamP: 'Progettiamo e pianifichiamo ogni gioco insieme. Poi uno scrive il codice e l’altro costruisce il mondo.',
    oliver: { role: 'UI, scripting, game design e pianificazione', bio: 'Co-fondatore di Protocol: Anomaly. Su Roblox Studio dal 2021, tra interfacce, codice di gioco, game design e pianificazione. Ha lavorato anche nel front-end con React in AboutBits e con Vue in Konverto, entrambe in Alto Adige.', facts: [['Dove', 'Alto Adige, Italia'], ['Lingue', 'Italiano, tedesco, inglese'], ['Strumenti', 'Luau, Roblox Studio, UI design']] },
    andrea: { role: 'Game design, pianificazione, modellazione 3D e building', bio: 'Co-fondatore di Protocol: Anomaly, conosciuto come Cookie. Costruisce su Roblox dal 2019 e ha creato i modelli 3D e le mappe dei nostri giochi, oltre a occuparsi di game design e pianificazione. Studia meccatronica e ha esperienza CAD con SolidWorks e Inventor.', facts: [['Dove', 'Italia'], ['Lingue', 'Italiano, inglese'], ['Strumenti', 'Blender, Ucupaint, Roblox Studio']] },
    photoAlt: (n, u) => `${n}, su Roblox ${u}, co-fondatore di Protocol: Anomaly`,
    avatarAlt: u => `Avatar Roblox di ${u}`,
    rbx: 'Profilo Roblox',
    storyH: 'Come siamo arrivati qui',
    story: [['Dic 2024', 'Cookie inizia Abandoned: Escape Room, che supererà 1,2 milioni di visite.'], ['Mar 2025', 'Mindlock: Escape Room diventa il primo gioco della nostra community.'], ['Ago 2025', 'Arriva Anomaly: Escape Room, che dà il tema alla community.'], ['Ott 2025', 'Iniziamo Detective Duck, oggi il nostro gioco più grande.'], ['Mag 2026', 'Iniziamo Bring Back The Sun! Arriverà a oltre 11.000 giocatori insieme.'], ['Set 2026', 'Detective Duck riceve una nomination ai Roblox Innovation Awards.']],
    faqH: 'Domande frequenti',
    faq: [
      ['Chi è Protocol: Anomaly?', 'Protocol: Anomaly è uno studio di giochi Roblox e una community dall’Italia, gestito da due persone: Nexvon (Oliver Bozic) e CookleDeveIoper (Andrea Dibenedetto).'],
      ['Chi è Nexvon?', 'Nexvon è Oliver Bozic, sviluppatore Roblox dell’Alto Adige. In Protocol: Anomaly si occupa di UI, scripting, game design e pianificazione.'],
      ['Chi è CookleDeveIoper?', 'CookleDeveIoper, o Cookie, è Andrea Dibenedetto, che in Protocol: Anomaly si occupa di game design, pianificazione, modellazione 3D e building. Nel nome utente c’è una i maiuscola al posto di una L, quindi molti cercano “CookleDeveloper” o “CookieDeveloper”.'],
      ['Chi ha creato Detective Duck?', 'Noi. Protocol: Anomaly crea Detective Duck, Bring Back The Sun!, Robber Raccoon, Anomaly: Escape Room e Mindlock: Escape Room.'],
      ['Come posso contattarvi?', 'Per lavoro e stampa, scrivi a uno di noi su LinkedIn. Per novità e aggiornamenti sui giochi, unisciti alla nostra community Roblox.'],
    ],
    contactH: 'Vieni a salutarci', contactP: 'Giocatori: unitevi alla community per aggiornamenti e nuovi casi. Studi, brand e stampa: scriveteci su LinkedIn.',
    join: 'Unisciti alla community', liO: 'Oliver su LinkedIn', liA: 'Andrea su LinkedIn',
    legal: 'Protocol: Anomaly è un team indipendente e non è affiliato a Roblox Corporation. Questo sito non usa cookie né tracciamento.',
  },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ext = (href, label, cls = '') => `<a href="${href}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ''}>${esc(label)}</a>`;

// The PA mark, redrawn as a vector from the 2026 logo.
const MARK_PATH = 'M53 197 185 51H590C692 51 776 128 782 236L884 51H1036L1379 681H1150L960 466 770 683H537L668 437C641 453 612 461 580 461H330V685H53ZM330 197V335H505C543 335 568 304 568 266 568 228 543 197 505 197ZM945 284 931 379H992L977 284A47 47 0 1 0 945 284Z';
const mark = cls => `<svg class="${cls}" viewBox="53 51 1326 634" aria-hidden="true"><path fill-rule="evenodd" d="${MARK_PATH}"/></svg>`;

const CONFETTI = [[6,12,20,0],[13,34,-40,1],[21,8,65,2],[27,30,10,3],[31,18,-25,4],[25,58,48,5],[33,46,-60,0],[23,80,30,1],[36,8,-15,2],[66,34,75,3],[69,18,20,4],[72,70,-35,5],[73,8,55,0],[78,42,-10,1],[84,24,35,2],[89,46,-70,3],[94,14,15,4],[97,36,-45,5],[74,86,80,3],[17,24,-20,0]];

const CSS = `
@font-face{font-family:Rammetto One;src:url(__A__/rammetto-one.woff2) format("woff2");font-display:swap}
@font-face{font-family:Montserrat;src:url(__A__/montserrat.woff2) format("woff2");font-weight:100 900;font-display:swap}
:root{color-scheme:light;--blue:#1432c8;--deep:#0b1f8f;--cream:#fffdf0;--cyan:#4dfaff;--ink:#0a1450;--c:28px}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:80px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--blue);color:var(--cream);font:500 17px/1.6 Montserrat,system-ui,sans-serif;overflow-x:clip}
img,svg{display:block;max-width:100%}img{height:auto}
h1,h2,h3{font-family:"Rammetto One","Arial Black",sans-serif;font-weight:400;line-height:1.12;margin:0;text-wrap:balance}
h2{font-size:clamp(30px,4.4vw,52px)}p{margin:0;text-wrap:pretty}
a{color:inherit}:focus-visible{outline:3px solid #ffd21f;outline-offset:3px}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;z-index:20;background:var(--cream);color:var(--ink);padding:10px 16px}
.w{max-width:1240px;margin-inline:auto}
.band{padding:clamp(56px,8vw,112px) max(5vw,20px)}
.cut{clip-path:polygon(var(--c) 0,100% 0,100% 100%,0 100%,0 var(--c))}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 26px 12px 30px;font-weight:800;text-decoration:none;text-align:center;line-height:1.2;background:var(--cream);color:var(--ink);clip-path:polygon(14px 0,100% 0,100% 100%,0 100%,0 14px);transition:background .15s}
.btn:hover{background:var(--cyan)}.btn.alt{background:var(--cyan)}.btn.alt:hover{background:var(--cream)}.btn.dark{background:var(--deep);color:var(--cream)}.btn.dark:hover{background:var(--blue)}
.btn:focus-visible{outline-offset:-6px;outline-color:var(--blue)}
.btns{display:flex;flex-wrap:wrap;gap:12px}

header{position:sticky;top:0;z-index:10;background:var(--deep);padding:0 max(3vw,16px)}
header .w{display:flex;align-items:center;gap:8px 28px;min-height:64px}
.home{display:flex;align-items:center;min-height:44px;margin-right:auto}.home svg{width:72px;fill:var(--cream)}
header nav{display:flex;gap:4px}header nav a,.lang{display:flex;align-items:center;min-height:44px;padding:0 12px;text-decoration:none;font-weight:700;font-size:15px}
header nav a:hover,.lang:hover{color:var(--cyan)}

.hero{position:relative;overflow:hidden;min-height:min(calc(100svh - 64px),920px);display:grid;justify-items:center;align-content:start;padding:0 20px 56px;text-align:center;background:radial-gradient(62% 72% at 72% 40%,#5470de 0,#2f4cd6 48%,transparent 100%),linear-gradient(180deg,#1029b4,#1838dc)}
.hero>*{position:relative}
.hero .rac{width:auto;height:min(33svh,300px);margin:-8px 0 -14px 6%;transform-origin:66% 0;animation:swing 5s ease-in-out infinite alternate;z-index:2}
.hero .duck,.hero .mouse{position:absolute;bottom:0;width:auto}
.hero .duck{left:0;height:min(68svh,42vw,640px)}.hero .mouse{right:0;height:min(48svh,30vw,450px)}
.hero .mark{width:min(44vw,48svh,460px);fill:var(--cream);filter:drop-shadow(4px 5px 0 #0b1f8f)}
.word{font-family:"Rammetto One","Arial Black",sans-serif;color:var(--cyan);font-size:min(3.35vw,3.65svh,35px);letter-spacing:.06em;line-height:1;margin-top:18px;white-space:nowrap}
.hero h1{font-size:clamp(26px,2.9vw,40px);max-width:15em;margin-top:26px}
.hero .lead{max-width:33em;margin-top:14px}.hero .btns{justify-content:center;margin-top:24px}
.conf{position:absolute;inset:0;overflow:hidden}.conf i{position:absolute;width:9px;height:17px;animation:drift 7s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(-1.3deg)}to{transform:rotate(1.3deg)}}
@keyframes drift{from{translate:0 -14px}to{translate:6px 18px}}

.stats{background:var(--cream);color:var(--ink);padding-block:clamp(36px,5vw,60px)}
.stats dl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;margin:0}
.stats div{display:flex;flex-direction:column}.stats dt{order:2;font-weight:600;line-height:1.4;margin-top:8px}
.stats dd{margin:0;font:400 clamp(26px,3.1vw,44px)/1 "Rammetto One","Arial Black",sans-serif;color:var(--blue);white-space:nowrap}
.note{font-size:14px;margin-top:24px}

.games{background:var(--blue)}
.lead-game{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center;margin-top:36px}
.lead-game img,.g img{width:100%;aspect-ratio:16/9;object-fit:cover}
.lead-game h3{font-size:clamp(28px,3.4vw,42px)}.g h3{font-size:clamp(21px,2.1vw,27px)}
.vis{color:var(--cyan);font-weight:800;margin-top:8px}
.lead-game p:not(.vis){margin:14px 0 24px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(40px,5vw,64px) clamp(24px,4vw,56px);margin-top:clamp(48px,6vw,80px)}
.g{display:flex;flex-direction:column;align-items:flex-start}.g h3{margin-top:20px}.g p:not(.vis){margin:10px 0 18px;max-width:36em}.g .btn{margin-top:auto}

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
.story b{display:block;font:400 clamp(21px,2vw,26px)/1.2 "Rammetto One","Arial Black",sans-serif;color:var(--cyan);margin-bottom:8px}

.faq{background:var(--cyan);color:var(--ink)}
.faq .w{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:32px clamp(32px,6vw,88px)}
.faq h3{font:800 20px/1.35 Montserrat,system-ui,sans-serif}.faq h3+p{margin:6px 0 28px;max-width:40em}.faq div p:last-child{margin-bottom:0}

.contact{position:relative;overflow:hidden;background:linear-gradient(180deg,#1838dc,#1029b4)}
.contact .in{max-width:620px}.contact p{margin:16px 0 26px;font-size:18px}
.contact .mouse{position:absolute;right:0;bottom:0;height:88%;width:auto}
footer{background:var(--deep);padding:36px max(5vw,20px);font-size:15px}
footer .w{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center}footer svg{width:84px;fill:var(--cream)}
footer nav{display:flex;flex-wrap:wrap;gap:0 20px}footer nav a{display:flex;align-items:center;min-height:44px;font-weight:700}footer p{flex:1 1 100%;max-width:60em}

@media(max-width:900px){
 header .w{gap:4px}header nav a,.lang{padding:0 9px}header nav a:nth-child(n+3){display:none}
 .conf{inset:0 0 auto;height:min(92vw,560px)}
 .hero{min-height:0;padding-bottom:calc(min(64vw,430px) + 24px)}
 .hero .rac{height:auto;width:min(66vw,400px)}.hero .mark{width:min(66vw,400px)}.word{font-size:min(5vw,30px);margin-top:16px}
 .hero .duck{height:min(64vw,430px)}.hero .mouse{height:min(50vw,330px)}
 .stats dl{grid-template-columns:repeat(2,minmax(0,1fr))}.stats dd{font-size:min(6vw,44px)}
 .lead-game,.award .w,.faq .w{grid-template-columns:minmax(0,1fr)}
 .story ol{grid-template-columns:repeat(2,minmax(0,1fr))}
 .contact{padding-bottom:min(66vw,400px)}.contact .mouse{height:min(60vw,360px)}
}
@media(min-width:901px) and (max-height:820px){.hero{padding-bottom:32px}.hero .rac{height:25svh}.hero .mark{width:41svh}.word{font-size:min(3.35vw,3.1svh);margin-top:12px}.hero h1{font-size:30px;margin-top:16px}.hero .lead{margin-top:8px}.hero .btns{margin-top:16px}}
@media(max-width:640px){
 body{font-size:16px}.grid,.duo,.story ol{grid-template-columns:minmax(0,1fr)}
 .story ol{gap:24px}.hero .btns{width:100%}.btns .btn{flex:1 1 100%}.g .btn,.lead-game .btn{width:100%}:root{--c:20px}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.hero .rac,.conf i{animation:none}}
`;

function jsonLd(t, lang) {
  const org = `${SITE_URL}/#org`, img = f => `${SITE_URL}/assets/${f}`;
  const person = (id, name, user, alt, job, photo, links) => ({ '@type': 'Person', '@id': `${SITE_URL}/#${id}`, name, alternateName: [user, ...alt], jobTitle: job, image: img(photo), worksFor: { '@id': org }, sameAs: links });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': org, name: 'Protocol: Anomaly', alternateName: ['Protocol Anomaly', 'PA'], url: `${SITE_URL}/`, logo: img('logo-512.png'), image: img('share.jpg'), description: t.desc, address: { '@type': 'PostalAddress', addressCountry: 'IT' }, founder: [{ '@id': `${SITE_URL}/#nexvon` }, { '@id': `${SITE_URL}/#cookledeveioper` }], sameAs: [LINKS.community, LINKS.tiktok, LINKS.instagram] },
    person('nexvon', 'Oliver Bozic', 'Nexvon', [], 'Roblox developer', 'oliver-bozic-nexvon.jpg', [LINKS.nexvon, LINKS.liOliver]),
    person('cookledeveioper', 'Andrea Dibenedetto', 'CookleDeveIoper', ['CookleDeveloper', 'Cookie'], 'Roblox builder and 3D modeller', 'andrea-dibenedetto-cookledeveioper.jpg', [LINKS.cookie, LINKS.liAndrea]),
    { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: 'Protocol: Anomaly', inLanguage: ['en', 'it'], publisher: { '@id': org } },
    ...GAMES.map(g => ({ '@type': 'VideoGame', name: g.name, url: gameUrl(g), image: img(`${g.id}.webp`), description: t.games[g.id], gamePlatform: 'Roblox', genre: 'Puzzle', inLanguage: lang, author: { '@id': org } })),
    { '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] }).replace(/</g, '\\u003c');
}

function head(t, lang, A) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${SITE_URL}${t.path}">
<link rel="alternate" hreflang="en" href="${SITE_URL}/">
<link rel="alternate" hreflang="it" href="${SITE_URL}/it/">
<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">
<meta name="theme-color" content="#0b1f8f">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Protocol: Anomaly">
<meta property="og:locale" content="${t.locale}">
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
  const homeHref = './', otherHref = lang === 'en' ? 'it/' : '../';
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
  return `${head(t, lang, A)}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header><div class="w">
<a class="home" href="${homeHref}" aria-label="Protocol: Anomaly">${mark('')}</a>
<nav>${Object.entries(t.nav).map(([k, v]) => `<a href="#${k}">${esc(v)}</a>`).join('')}</nav>
<a class="lang" href="${otherHref}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a>
</div></header>
<main id="main">
<section class="hero">
<div class="conf" aria-hidden="true">${CONFETTI.map(([x, y, r, c], i) => `<i style="left:${x}%;top:${y}%;rotate:${r}deg;background:${COLORS[c]};animation-delay:-${(i * 1.3 % 7).toFixed(1)}s"></i>`).join('')}</div>
<img class="duck" src="${A}/duck.webp" width="735" height="1158" alt="">
<img class="mouse" src="${A}/mouse.webp" width="588" height="789" alt="">
<img class="rac" src="${A}/raccoon.webp" width="1041" height="720" alt="">
${mark('mark')}
<p class="word">PROTOCOL: ANOMALY</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
<div class="btns"><a class="btn alt" href="#games">${esc(t.play)}</a><a class="btn" href="#team">${esc(t.meet)}</a></div>
</section>

<section class="band stats"><div class="w">
<dl>${t.stats.map(([n, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(n)}</dd></div>`).join('')}</dl>
<p class="note">${esc(t.statsNote)}</p>
</div></section>

<section class="band games" id="games"><div class="w">
<h2>${esc(t.gamesH)}</h2>
<article class="lead-game">
<img class="cut" src="${A}/${duck.id}.webp" srcset="${A}/${duck.id}-800.webp 800w, ${A}/${duck.id}.webp 1600w" sizes="(max-width:900px) 90vw, 760px" width="1600" height="900" alt="${duck.name}">
<div><h3>${duck.name}</h3><p class="vis">${esc(vis(duck))}</p><p>${esc(t.games[duck.id])}</p>${ext(gameUrl(duck), t.playGame(duck.name), 'btn alt')}</div>
</article>
<div class="grid">${rest.map(g => `
<article class="g"><img class="cut" src="${A}/${g.id}.webp" width="1100" height="619" loading="lazy" alt="${esc(g.name)}">
<h3>${esc(g.name)}</h3><p class="vis">${esc(vis(g))}</p><p>${esc(t.games[g.id])}</p>${ext(gameUrl(g), t.playGame(g.name), 'btn')}</article>`).join('')}
</div>
</div></section>

<section class="band award"><div class="w">
<img class="cut" src="${A}/detective-duck-roblox-developers-conference.webp" width="480" height="623" loading="lazy" alt="${esc(t.awardAlt)}">
<div><h2>${esc(t.awardH)}</h2>${t.awardP.map(p => `<p>${esc(p)}</p>`).join('')}${ext(LINKS.awards, t.awardLink, 'btn')}</div>
</div></section>

<section class="band team" id="team"><div class="w">
<h2>${esc(t.teamH)}</h2><p class="intro">${esc(t.teamP)}</p>
<div class="duo">${person(t.oliver, 'p1', 'nexvon', 'Oliver Bozic', 'Nexvon', 'oliver-bozic-nexvon.jpg', 'nexvon-avatar.webp', 274, 350, LINKS.liOliver, 'LinkedIn', LINKS.nexvon)}${person(t.andrea, 'p2', 'cookledeveioper', 'Andrea Dibenedetto', 'CookleDeveIoper', 'andrea-dibenedetto-cookledeveioper.jpg', 'cookledeveioper-roblox-avatar.webp', 355, 630, LINKS.liAndrea, 'LinkedIn', LINKS.cookie)}
</div></div></section>

<section class="band story" id="story"><div class="w">
<h2>${esc(t.storyH)}</h2>
<ol>${t.story.map(([d, s]) => `<li><b>${esc(d)}</b>${esc(s)}</li>`).join('')}</ol>
</div></section>

<section class="band faq" id="faq"><div class="w">
<h2>${esc(t.faqH)}</h2>
<div>${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>
</div></section>

<section class="band contact" id="contact">
<img class="mouse" src="${A}/mouse.webp" width="588" height="789" loading="lazy" alt="">
<div class="w"><div class="in"><h2>${esc(t.contactH)}</h2><p>${esc(t.contactP)}</p>
<div class="btns">${ext(LINKS.community, t.join, 'btn alt')}${ext(LINKS.liOliver, t.liO, 'btn')}${ext(LINKS.liAndrea, t.liA, 'btn')}</div></div></div>
</section>
</main>
<footer><div class="w">
${mark('')}
<nav>${ext(LINKS.community, 'Roblox')}${ext(LINKS.tiktok, 'TikTok')}${ext(LINKS.instagram, 'Instagram')}</nav>
<p>${esc(t.legal)}</p>
</div></footer>
</body>
</html>
`;
}

const write = (p, s) => { const f = join(OUT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
write('index.html', page('en'));
write('it/index.html', page('it'));
// The 404 page is served from any depth, so it uses full addresses.
{
  const t = T.en, [h, p, b] = t.nf;
  write('404.html', head({ ...t, title: `${h} | Protocol: Anomaly` }, 'en', `${SITE_URL}/assets`)
    .replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, '').replace(/<script type="application\/ld\+json">.*?<\/script>\n/s, '<meta name="robots" content="noindex">\n')
    + `\n<body><main class="hero" style="min-height:100svh"><img class="duck" src="${SITE_URL}/assets/duck.webp" width="735" height="1158" alt=""><img class="mouse" src="${SITE_URL}/assets/mouse.webp" width="588" height="789" alt=""><img class="rac" src="${SITE_URL}/assets/raccoon.webp" width="1041" height="720" alt=""><h1 style="margin-top:48px">${esc(h)}</h1><p class="lead">${esc(p)}</p><div class="btns"><a class="btn alt" href="${SITE_URL}/">${esc(b)}</a></div></main></body></html>\n`);
}
write('assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#1432c8" d="M12 0H64V64H0V12Z"/><svg x="6" y="19" width="52" height="25" viewBox="53 51 1326 634"><path fill="#fffdf0" fill-rule="evenodd" d="${MARK_PATH}"/></svg></svg>`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
const alts = `<xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/"/><xhtml:link rel="alternate" hreflang="it" href="${SITE_URL}/it/"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/"/>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${['/', '/it/'].map(p => `<url><loc>${SITE_URL}${p}</loc><lastmod>${UPDATED}</lastmod>${alts}</url>`).join('\n')}\n</urlset>\n`);
write('.nojekyll', '');
console.log('Built', SITE_URL);
