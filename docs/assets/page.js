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
  // Our own service first (worker/), then the copy kept on GitHub.
  var API = 'https://api.protocolanomaly.com', DATA = [API + '/', 'https://raw.githubusercontent.com/protocolanomaly/protocolanomaly.github.io/data/players.json'];
  function num(n) { return new Intl.NumberFormat(lang, { useGrouping: 'always' }).format(n); }
  function month(d, style) { return new Intl.DateTimeFormat(lang, { month: style, year: 'numeric', timeZone: 'UTC' }).format(d); }
  // The visits and the last point of the story follow the numbers from Roblox, so a new month shows up by itself.
  function current(d) {
    var n = Math.floor(d.visits / 1e6), now = new Date(d.time * 1000); if (!(n >= 104)) return;
    [].forEach.call(document.querySelectorAll('.mv'), function (e) {
      var f = e.dataset.f, east = f.match(/1([億억] ?)400/);
      e.textContent = east ? Math.floor(n / 100) + east[1] + n % 100 * 100 + f.slice(-1) : /[.,]/.test(f) ? (n / 100).toFixed(2).replace('.', f.charAt(1)) : n;
    });
    [].forEach.call(document.querySelectorAll('.month'), function (e) {
      var was = new Date(e.dataset.was + '-15'); if (now < was) return;
      if (e.tagName === 'B') { var m = month(now, 'short'); e.textContent = m.charAt(0).toLocaleUpperCase(lang) + m.slice(1); }
      else e.textContent = e.textContent.replace(month(was, 'long'), month(now, 'long'));
      e.dataset.was = now.toISOString().slice(0, 7);
    });
  }
  function draw(d) {
    current(d);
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
  function get(i) { return fetch(DATA[i] + '?t=' + Math.floor(Date.now() / 300000)).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(draw).catch(function () { if (DATA[i + 1]) return get(i + 1); }); }
  function load() { if (!document.hidden) get(0); }
  load(); setInterval(load, 300000);
  document.addEventListener('visibilitychange', load);

  // Sketch and final artwork: the handle uncovers one or the other.
  var swap = document.querySelector('.swap input');
  if (swap) { var slide = function () { swap.parentNode.style.setProperty('--p', swap.value + '%'); }; swap.addEventListener('input', slide); slide(); }

  // The contact form. If sending fails, the message opens in the visitor's own mail app, so nothing typed is lost.
  var form = document.querySelector('.write'), said = form && form.querySelector('.said'), opened = Date.now();
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, button = form.querySelector('button'), msg = { email: f.email.value.trim(), title: f.title.value.trim(), text: f.text.value.trim(), website: f.website.value, ms: Date.now() - opened };
    button.disabled = true; said.hidden = true;
    fetch(API + '/contact', { method: 'POST', body: JSON.stringify(msg) }).then(function (r) { if (!r.ok) throw 0; form.reset(); said.textContent = form.dataset.ok; }).catch(function () {
      said.textContent = form.dataset.no.replace('{m}', form.dataset.mail);
      location.href = 'mailto:' + form.dataset.mail + '?subject=' + encodeURIComponent(msg.title) + '&body=' + encodeURIComponent(msg.text);
    }).then(function () { button.disabled = false; said.hidden = false; });
  });
})();
