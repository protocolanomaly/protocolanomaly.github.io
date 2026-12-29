# Protocol: Anomaly website: write the page in each language

Write each language as a native copywriter for a small game studio would, NOT as a translation. Read `lang/it.txt` and `lang/en.txt` for the meaning, then say the same thing the way people in that country say it. Do not follow the English or Italian word order. If a sentence sounds translated when read aloud, rewrite it. Use existing files only as a list of keys, never as a model of style: they are bad.

## Voice
- Friendly, plain, confident, short. Players are often 9 to 17, brands also read the page. No hype, no marketing clichés, no exclamation marks except in game names, no em or en dashes used as punctuation.
- One form of address through the whole file. Informal singular (du, tú, tu, je, ty, sen...) in European languages, Turkish, Hebrew etc. For ja, ko, use the normal polite website style. French: "vous" everywhere. Portuguese: Brazilian, "você". Spanish: neutral, works in Spain and Latin America (avoid vosotros).
- Avoid masculine-only forms about the visitor or the two founders where the language allows something neutral. The founders' genders are not stated: never write he/she, or his/her.
- Use the words Roblox players really use in that language (for example "map", "escape room", "community", "launch" only if natives say them).

## Facts, do not change
- Two people: CookleDeveIoper (Andrea Dibenedetto, "Cookie", Lombardy) makes 3D models and maps; Nexvon (Oliver Bozic, South Tyrol) writes code and builds the interface. Both design the games. Never say one is above the other.
- Spelling `CookleDeveIoper` has a capital i, not an L: copy it from en.txt. Key a3 explains this, including the two misspellings, which stay as in en.txt with that language's own quotation marks.
- Names never translated: game names, Roblox, Roblox Innovation Awards, Roblox Developers Conference, AboutBits, Konverto, React, Vue, SolidWorks, Inventor, Protocol: Anomaly.
- "nominated" is not "won". w3 = the brand's product inside a game, also in the studio's existing games.

## Format
- File: `lang/<code>.txt`, one `key = text` per line, exactly the same keys and order as `lang/en.txt`, but WITHOUT the key `other`. No empty values, no comments.
- Keep placeholders: {g} {n} {u} {t} {m}. {n} in `visits` is replaced by e.g. "69.2 million" already in the language; {n} in `now` by a number; {t} by a clock time; {m} by an email address; {g} by a game name (so avoid grammar that needs its gender or case).
- The figure in `lead` and `t7` must literally contain `104` and be right for ANY number above 104: where the noun changes with the number (Slavic languages, Arabic, Romanian...) use the abbreviation (e.g. "104 mln"). Exceptions already handled by code: ja uses `1億400万`, ko `1억 400만`, zh and zh-TW `1.04 亿` / `1.04 億`.
- `snote` must contain the month exactly as `new Intl.DateTimeFormat(code+'-u-nu-latn',{month:'long',year:'numeric'})` prints December 2026 (check with node; use nb for no, fil for tl, zh-Hans / zh-Hant). Phrase around it.
- s1, s2, s3, live follow a big number shown above them ("104M+" / "visits to our games"). s4n + s4 read together ("1 of 4" / "nominees for...").
- Digits 0-9 only. Nav labels (nav1..nav6), buttons (play, wB, fS) and model names must be short: nav labels at most about 14 letters.
- mP is a jam tart with a lattice crust (crostata), mF a sniper rifle, vL is the "clay" view (a plain grey model, choose the word 3D artists use), mC a treasure chest.
- fT is the subject line of a message form, fD the message.
- title: "Protocol: Anomaly | ..." under 60 characters. desc: under 170 characters.

## Before you finish
Read every file again top to bottom as a native reader who has never seen the English, and fix anything that sounds foreign, repeats itself, or mixes forms of address.
