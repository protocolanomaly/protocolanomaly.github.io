"""Writes players.json: people playing now per game, plus the last 7 days of totals."""
import json, os, time, urllib.request
GAMES = {'detective-duck': 8851542818, 'bring-back-the-sun': 10107313561, 'anomaly-escape-room': 8464771979, 'mindlock-escape-room': 7455943862, 'robber-raccoon': 10796257802}
def get(url):
    for i in range(4):
        try:
            with urllib.request.urlopen(url, timeout=15) as r: return json.load(r)
        except Exception as e:
            if getattr(e, 'code', 0) == 404 or i == 3: raise
            time.sleep(4)
try: history = get(f"https://raw.githubusercontent.com/{os.environ.get('GITHUB_REPOSITORY', 'protocolanomaly/protocolanomaly.github.io')}/data/players.json?t={int(time.time())}")['history']
except urllib.error.HTTPError as e:
    if e.code != 404: raise  # Never lose the history because of a hiccup.
    history = []
data = get('https://games.roblox.com/v1/games?universeIds=' + ','.join(map(str, GAMES.values())))['data']
live = {g['id']: g['playing'] for g in data}
now, games = int(time.time()), {k: live[v] for k, v in GAMES.items()}
history = [p for p in history if p[0] > now - 7 * 86400] + [[now, sum(games.values())]]
json.dump({'time': now, 'total': sum(games.values()), 'games': games, 'visits': sum(g['visits'] for g in data), 'history': history}, open('players.json', 'w'), separators=(',', ':'))
print(games)
