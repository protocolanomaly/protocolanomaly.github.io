// api.protocolanomaly.com
// GET /          people playing now, 7 days of totals and all visits (read from Roblox every 10 minutes)
// POST /contact  sends the contact form to our inbox; nothing is stored
const GAMES = { 'detective-duck': 8851542818, 'bring-back-the-sun': 10107313561, 'anomaly-escape-room': 8464771979, 'mindlock-escape-room': 7455943862, 'robber-raccoon': 10796257802 };
// The first Robber Raccoon place, now closed: its visits still count in the total.
const CLOSED = [9886892641];
const OLD = 'https://raw.githubusercontent.com/protocolanomaly/protocolanomaly.github.io/data/players.json';

async function save(env) {
  // A failed read throws, so the history is never overwritten because of a hiccup.
  const before = await env.PLAYERS.get('now', 'json') || await (await fetch(OLD)).json();
  const r = await fetch('https://games.roblox.com/v1/games?universeIds=' + [...Object.values(GAMES), ...CLOSED].join());
  if (!r.ok) throw new Error('Roblox answered ' + r.status);
  const data = (await r.json()).data, live = Object.fromEntries(data.map(g => [g.id, g.playing])), visits = data.reduce((a, g) => a + g.visits, 0);
  const games = Object.fromEntries(Object.entries(GAMES).map(([k, id]) => [k, live[id]]));
  const total = Object.values(games).reduce((a, b) => a + b, 0), now = Math.floor(Date.now() / 1000);
  if (!Number.isInteger(total)) throw new Error('A game is missing from the answer');
  const history = [...before.history.filter(p => p[0] > now - 7 * 86400), [now, total]];
  await env.PLAYERS.put('now', JSON.stringify({ time: now, total, games, visits, history }));
}

const SITES = ['https://protocolanomaly.com', 'https://www.protocolanomaly.com'];
async function contact(request, env) {
  const origin = request.headers.get('origin'), answer = status => new Response(null, { status, headers: { 'access-control-allow-origin': SITES[0], vary: 'origin' } });
  if (!SITES.includes(origin)) return answer(403);
  if (!(await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'x' })).success) return answer(429);
  const raw = await request.text(); if (raw.length > 12000) return answer(413);
  let m; try { m = JSON.parse(raw); } catch { return answer(400); }
  // Bots fill the hidden field or send within two seconds: say yes, send nothing.
  if (m.website || !(m.ms > 2000)) return answer(204);
  const ok = (s, max) => typeof s === 'string' && s.trim() && s.length <= max;
  if (!ok(m.email, 200) || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(m.email) || !ok(m.title, 150) || !ok(m.text, 5000)) return answer(400);
  try {
    await env.EMAIL.send({ to: env.INBOX, from: { email: 'contact@protocolanomaly.com', name: 'Protocol: Anomaly website' }, replyTo: m.email, subject: '[Site] ' + m.title.replace(/\s+/g, ' '), text: `From: ${m.email}\n\n${m.text}` });
  } catch (e) { console.error('mail', e.code || e.message); return answer(502); }
  return answer(204);
}

export default {
  scheduled: (event, env) => save(env),
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/contact') return request.method === 'POST' ? contact(request, env) : new Response(null, { status: 405 });
    if (pathname !== '/' || request.method !== 'GET') return new Response(null, { status: 404 });
    const body = await env.PLAYERS.get('now');
    return new Response(body || '{}', { status: body ? 200 : 503, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': body ? 'public, max-age=60' : 'no-store' } });
  }
};
