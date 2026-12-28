// Slideshows and the live player count.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.show'), function (box) {
    var track = box.querySelector('.track'), n = track.children.length, dots = box.querySelectorAll('.dots i'), video = track.querySelector('video');
    var auto = !calm, seen = false, hover = false, waited = 0;
    function at() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) { waited = 0; track.scrollTo({ left: (i + n) % n * track.clientWidth, behavior: calm ? 'auto' : 'smooth' }); }
    function film() { if (video) { if (seen && at() === 0 && auto) video.play().catch(function () {}); else if (!seen || at() !== 0) video.pause(); } }
    track.addEventListener('scroll', function () { var a = at(); [].forEach.call(dots, function (d, i) { d.className = i === a ? 'on' : ''; }); });
    track.addEventListener('scrollend', film);
    // Once someone takes over, it stops moving by itself.
    box.querySelector('.prev').onclick = function () { auto = false; go(at() - 1); };
    box.querySelector('.next').onclick = function () { auto = false; go(at() + 1); };
    ['pointerdown', 'keydown', 'wheel'].forEach(function (e) { track.addEventListener(e, function (x) { if (e !== 'wheel' || Math.abs(x.deltaX) > Math.abs(x.deltaY)) auto = false; }, { passive: true }); });
    box.addEventListener('mouseenter', function () { hover = true; }); box.addEventListener('mouseleave', function () { hover = false; });
    if (video) video.addEventListener('ended', function () { if (auto) go(1); });
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; film(); }, { threshold: .6 }).observe(box);
    setInterval(function () {
      if (!auto || !seen || hover || document.hidden || box.contains(document.activeElement)) return;
      if (video && at() === 0 && !video.paused) return;
      if (++waited >= 5) go(at() + 1);
    }, 1000);
  });

  var live = document.querySelector('.live'), lang = document.documentElement.lang + '-u-nu-latn';
  var DATA = 'https://raw.githubusercontent.com/protocolanomaly/protocolanomaly.github.io/data/players.json';
  function num(n) { return new Intl.NumberFormat(lang, { useGrouping: 'always' }).format(n); }
  function draw(d) {
    // An old number is not "right now": show nothing instead.
    var old = Date.now() / 1000 - d.time > 5400;
    live.hidden = old || !d.total;
    [].forEach.call(document.querySelectorAll('.now'), function (p) { var n = d.games[p.dataset.game]; p.hidden = old || !(n >= 5); p.textContent = p.dataset.text.replace('{n}', num(n || 0)); });
    if (live.hidden) return;
    live.querySelector('.count b').textContent = num(d.total);
    live.querySelector('.upd').textContent = live.dataset.updated.replace('{t}', new Date(d.time * 1000).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }));
    var h = d.history.filter(function (p) { return p[0] > d.time - 86400; }), t0 = h[0][0], span = d.time - t0;
    live.classList.toggle('chart', h.length > 3);
    if (h.length < 4) return;
    var max = Math.max.apply(null, h.map(function (p) { return p[1]; })) * 1.08;
    var line = h.map(function (p) { return ((p[0] - t0) / span * 600).toFixed(1) + ' ' + (120 - p[1] / max * 120).toFixed(1); }).join('L');
    live.querySelector('.line').setAttribute('d', 'M' + line);
    live.querySelector('.area').setAttribute('d', 'M' + line + 'L600 120L0 120Z');
  }
  function load() { if (!document.hidden) fetch(DATA + '?t=' + Math.floor(Date.now() / 300000)).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(draw).catch(function () {}); }
  load(); setInterval(load, 300000);
  document.addEventListener('visibilitychange', load);
})();
