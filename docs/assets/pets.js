// Shows the animals and the portfolio as real 3D models. No library: it only
// draws small textured meshes. The page works without it: every animal starts as a
// picture, and slow devices, data saver and old browsers simply keep the picture.
(function () {
  var pets = [].slice.call(document.querySelectorAll('.pet')), nav = navigator, net = nav.connection || {};
  var able = !!(window.DecompressionStream && window.IntersectionObserver && window.WebGLRenderingContext);
  var light = net.saveData || /2g/.test(net.effectiveType || '') || nav.deviceMemory <= 2 || nav.hardwareConcurrency <= 2;
  var base = document.currentScript.src.replace(/[^/]*$/, ''), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sharp = Math.min(window.devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 2), cache = {}, live = [], raf = 0, last = 0, slow = 0, seen = 0, moving = !calm;

  var VS = 'attribute vec4 p;attribute vec4 n;attribute vec2 t;uniform vec4 r;uniform vec4 o;uniform float k;varying vec3 N;varying vec2 T;varying float H;' +
    'vec3 turn(vec3 v){v=vec3(r.x*v.x+r.y*v.z,v.y,r.x*v.z-r.y*v.x);return vec3(v.x,r.z*v.y-r.w*v.z,r.w*v.y+r.z*v.z);}' +
    'void main(){vec3 q=turn(o.w>0.?vec3(p.x*3.,-o.w,p.z*3.):vec3(p.x,p.y*o.y,p.z));N=turn(n.xyz);T=t;H=p.y;float d=5.6-q.z;gl_Position=vec4(q.x*4.95*o.z*k,(q.y+o.x)*4.95*o.z,(d-5.6)*1.6,d);}';
  var FS = 'precision highp float;uniform sampler2D s;uniform vec4 f;varying vec3 N;varying vec2 T;varying float H;void main(){if(f.a>1.5){gl_FragColor=vec4(f.rgb,1.);return;}vec3 n=normalize(N);if(n.z<-.05)n=-n;vec3 c=f.a>.5?f.rgb:texture2D(s,T).rgb;' +
    'float k=max(dot(n,vec3(-.42,.62,.66)),0.);float a=mix(.5,.78,n.y*.5+.5);float rim=pow(1.-max(n.z,0.),3.);vec3 l=vec3(a)+vec3(.62,.6,.55)*k;' +
    'float g=pow(max(dot(n,normalize(vec3(-.42,.62,1.66))),0.),28.)*.16;gl_FragColor=vec4(c*l+vec3(.2,.32,.6)*rim*.45+g,1.);}';

  function load(name) {
    return cache[name] || (cache[name] = Promise.all([
      fetch(base + name + '.bin.gz').then(function (r) { if (!r.ok) throw 0; return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }),
      new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = base + name + (name === 'mouse' ? '-skin.png' : '-skin.webp'); })
    ]));
  }
  function program(gl) {
    var prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); gl.attachShader(prog, o); });
    ['p', 'n', 't'].forEach(function (a, i) { gl.bindAttribLocation(prog, i, a); });
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw 0;
    gl.useProgram(prog); gl.enable(gl.DEPTH_TEST);
    var u = {}; ['r', 'o', 'k', 'f'].forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1f(u.k, 1); return u;
  }
  function mesh(gl, d, name) {
    var head = new Uint32Array(d[0], 0, 2), v = head[0], at = 8, m = { n: head[1], b: [] }, max = 0;
    [[gl.SHORT, 4, 8], [gl.BYTE, 4, 4], [gl.UNSIGNED_SHORT, 2, 4]].forEach(function (a) {
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(d[0], at, v * a[2]), gl.STATIC_DRAW); at += v * a[2]; m.b.push([b, a[0], a[1]]);
    });
    for (var pos = new Int16Array(d[0], 8, v * 4), i = 1; i < pos.length; i += 4) max = Math.max(max, -pos[i]);
    m.floor = max / 32767; m.tri = new Uint16Array(d[0], at, m.n); m.i = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.tri, gl.STATIC_DRAW);
    m.t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, m.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, d[1]);
    if (name === 'mouse') { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); }
    else { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    return m;
  }
  function use(gl, m) {
    m.b.forEach(function (b, i) { gl.bindBuffer(gl.ARRAY_BUFFER, b[0]); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, b[2], b[1], true, 0, 0); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.i); gl.bindTexture(gl.TEXTURE_2D, m.t);
  }
  function start(box) {
    var c = document.createElement('canvas'), gl = c.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
    if (!gl) return;
    load(box.dataset.m).then(function (d) {
      var u = program(gl), m = mesh(gl, d, box.dataset.m); use(gl, m);
      var pet = { box: box, c: c, gl: gl, n: m.n, r: u.r, o: u.o, yaw: +box.dataset.yaw, turn: 0, spin: 0, hop: 0, phase: live.length * 2.1, on: false, drag: null, dirty: true };
      box.appendChild(c); live.push(pet); hands(pet);
      c.addEventListener('webglcontextlost', function () { box.classList.remove('is3d'); pet.dead = true; });
      new IntersectionObserver(function (e) { pet.on = e[e.length - 1].isIntersecting; wake(); }).observe(box);
    }).catch(function () {});
  }
  function hands(p) {
    p.box.addEventListener('pointerdown', function (e) { p.drag = { x: e.clientX, moved: 0 }; p.spin = 0; p.box.setPointerCapture(e.pointerId); wake(); });
    p.box.addEventListener('pointermove', function (e) { if (!p.drag) return; var dx = e.clientX - p.drag.x; p.drag.x = e.clientX; p.drag.moved += Math.abs(dx); p.turn += dx * .011; p.spin = dx * .011; p.dirty = true; wake(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { p.box.addEventListener(n, function (e) { if (p.drag && n === 'pointerup' && p.drag.moved < 5 && !calm) p.hop = 1; p.drag = null; wake(); }); });
  }
  function draw(p, time) {
    var gl = p.gl, size = Math.round(p.box.clientWidth * sharp), t = moving ? time / 1000 + p.phase : 0;
    if (!size) return;
    if (p.c.width !== size) { p.c.width = p.c.height = size; gl.viewport(0, 0, size, size); }
    if (!p.drag) { p.turn += p.spin; p.spin *= .94; if (Math.abs(p.spin) < .0005) { p.spin = 0; p.turn = Math.atan2(Math.sin(p.turn), Math.cos(p.turn)); if (!calm) p.turn *= .97; } }
    var jump = 0, squash = 1 + (moving ? Math.sin(t * 2.2) * .012 : 0);
    if (p.hop > 0) { p.hop = Math.max(0, p.hop - .045); jump = Math.sin(p.hop * Math.PI) * .22; squash += Math.sin(p.hop * Math.PI * 2) * .06; }
    var y = p.yaw + p.turn + (moving ? Math.sin(t * .7) * .16 : 0), x = .1;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(p.r, Math.cos(y), Math.sin(y), Math.cos(x), Math.sin(x)); gl.uniform4f(p.o, jump, squash, 1, 0);
    gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_SHORT, 0);
    p.box.classList.add('is3d'); p.dirty = !!(p.spin || p.hop || p.drag || (!calm && Math.abs(p.turn) > .002));
  }
  function tick(time) {
    raf = 0;
    var active = live.filter(function (p) { return p.on && !p.dead; });
    if (!active.length || document.hidden) { last = 0; return; }
    if (last) { // Too slow? First fewer pixels, then no movement unless someone plays with it.
      seen++; if (time - last > 45) slow++;
      if (seen === 60) { if (slow > 24) { if (sharp > 1) sharp = 1; else moving = false; } seen = slow = 0; }
    }
    last = time;
    if (!tick.at || time - tick.at > 30) { tick.at = time; active.forEach(function (p) { if (moving || p.dirty) draw(p, time); }); }
    if (moving || active.some(function (p) { return p.dirty; })) raf = requestAnimationFrame(tick); else last = 0;
  }
  function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
  document.addEventListener('visibilitychange', wake);
  addEventListener('resize', function () { live.forEach(function (p) { p.dirty = true; }); wake(); });

  // The portfolio: one model at a time, turned, zoomed and shaded like in Blender.
  // It draws only when something changes, and on slow devices it waits for a tap.
  function viewer(box) {
    var stage = box.querySelector('.stage'), pic = stage.querySelector('img'), axes = [].slice.call(box.querySelectorAll('.axes > g')), gl, u, c, grid, meshes = {};
    var tabs = [].slice.call(box.querySelectorAll('[data-m]')), modes = [].slice.call(box.querySelectorAll('[data-view]')), name = '', mode = 'color', photo = false, cur = null, yaw = .6, tilt = .35, zoom = 1, frame = 0, spin = 0, touches = {}, gap = 0;
    function draw() {
      frame = 0; if (!cur || !gl) return;
      var w = Math.round(stage.clientWidth * sharp), h = Math.round(stage.clientHeight * sharp); if (!w) return;
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      if (spin && !touches.n) { yaw += spin; spin *= .93; if (Math.abs(spin) < .001) spin = 0; }
      // Fit the model in the shorter side, also when the picture is taller than wide.
      var fit = zoom * .78 * Math.min(1, w / h); gl.viewport(0, 0, w, h); gl.uniform1f(u.k, h / w);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(u.r, Math.cos(yaw), Math.sin(yaw), Math.cos(tilt), Math.sin(tilt));
      use(gl, grid); gl.uniform4f(u.o, 0, 1, fit, cur.floor + .004); gl.uniform4f(u.f, .32, .32, .32, 2); gl.drawElements(gl.LINES, grid.n, gl.UNSIGNED_SHORT, 0);
      gl.uniform4f(u.f, .6, .25, .29, 2); gl.drawElements(gl.LINES, 2, gl.UNSIGNED_SHORT, grid.n * 2); gl.uniform4f(u.f, .4, .54, .17, 2); gl.drawElements(gl.LINES, 2, gl.UNSIGNED_SHORT, grid.n * 2 + 4);
      use(gl, cur); gl.uniform4f(u.o, 0, 1, fit, 0);
      if (mode === 'wire') {
        if (!cur.w) { for (var seenEdge = {}, e = [], t = cur.tri, i = 0; i < t.length; i++) { var a = t[i], b = t[i % 3 === 2 ? i - 2 : i + 1], k = a < b ? a * 65536 + b : b * 65536 + a; if (!seenEdge[k]) { seenEdge[k] = 1; e.push(a, b); } } cur.wn = e.length; cur.w = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, cur.w); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(e), gl.STATIC_DRAW); }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, cur.w); gl.uniform4f(u.f, .82, .82, .82, 2); gl.drawElements(gl.LINES, cur.wn, gl.UNSIGNED_SHORT, 0);
      } else { gl.uniform4f(u.f, .66, .66, .66, mode === 'clay' ? 1 : 0); gl.drawElements(gl.TRIANGLES, cur.n, gl.UNSIGNED_SHORT, 0); }
      // Blender's axes: Z is up.
      [[1, 0, 0], [0, 0, -1], [0, 1, 0]].forEach(function (v, i) { var x = Math.cos(yaw) * v[0] + Math.sin(yaw) * v[2], z = Math.cos(yaw) * v[2] - Math.sin(yaw) * v[0], y = Math.cos(tilt) * v[1] - Math.sin(tilt) * z; x *= 26; y *= -26; axes[i].firstChild.setAttribute('d', 'M0 0L' + x + ' ' + y); axes[i].lastChild.setAttribute('transform', 'translate(' + x + ' ' + y + ')'); });
      stage.classList.add('is3d'); if (spin) paint();
    }
    function paint() { if (!frame) frame = requestAnimationFrame(draw); }
    function begin() {
      if (gl || !able) return !!gl;
      c = document.createElement('canvas'); gl = c.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' }); if (!gl) { able = false; return false; }
      try { u = program(gl); } catch (e) { gl = null; able = false; return false; }
      var pts = [], idx = [], add = function (x, z, X, Z) { idx.push(pts.length / 4, pts.length / 4 + 1); pts.push(x, 0, z, 0, X, 0, Z, 0); };
      for (var i = -10; i <= 10; i++) if (i) { add(i * 3276, -32760, i * 3276, 32760); add(-32760, i * 3276, 32760, i * 3276); }
      grid = { n: idx.length, i: gl.createBuffer(), t: null, b: [] }; add(-32760, 0, 32760, 0); add(0, -32760, 0, 32760);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Int16Array(pts), gl.STATIC_DRAW); var z = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, z); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(pts.length * 4), gl.STATIC_DRAW);
      grid.b = [[b, gl.SHORT, 4], [z, gl.BYTE, 4], [z, gl.UNSIGNED_SHORT, 2]]; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, grid.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      c.addEventListener('webglcontextlost', function () { stage.classList.remove('is3d'); cur = null; });
      stage.appendChild(c); return true;
    }
    function show(tab) {
      name = tab.dataset.m; tabs.forEach(function (b) { b.setAttribute('aria-pressed', b === tab); }); pic.alt = tab.textContent;
      // Models we have no 3D file for are shown as a picture in the same frame.
      photo = 'photo' in tab.dataset; box.classList.toggle('photo', photo); pic.src = base + (photo ? 'model-' + name + '.webp' : name + '-still.webp');
      if (photo) { cur = null; stage.classList.remove('is3d'); return; }
      var want = name; if (!begin()) { box.classList.add('flat'); return; } if (!meshes[want]) stage.classList.remove('is3d');
      load(want).then(function (d) { if (want !== name) return; cur = meshes[want] || (meshes[want] = mesh(gl, d, want)); yaw = +tab.dataset.yaw; tilt = +tab.dataset.tilt; zoom = 1; spin = 0; paint(); }).catch(function () { delete cache[want]; });
    }
    function size(f) { if (photo) return; if (!cur) return show(tabs.filter(function (t) { return t.getAttribute('aria-pressed') === 'true'; })[0]); zoom = Math.min(2.5, Math.max(.6, zoom * f)); paint(); }
    tabs.forEach(function (b) { b.onclick = function () { show(b); }; });
    modes.forEach(function (b) { b.onclick = function () { mode = b.dataset.view; modes.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); if (cur) paint(); else size(1); }; });
    box.querySelector('.in').onclick = function () { size(1.25); }; box.querySelector('.out').onclick = function () { size(.8); };
    function far() { var k = Object.keys(touches).filter(function (x) { return x !== 'n'; }); return k.length > 1 ? Math.hypot(touches[k[0]].x - touches[k[1]].x, touches[k[0]].y - touches[k[1]].y) : 0; }
    stage.addEventListener('pointerdown', function (e) { if (!cur) return size(1); stage.setPointerCapture(e.pointerId); touches[e.pointerId] = { x: e.clientX, y: e.clientY }; touches.n = (touches.n || 0) + 1; gap = far(); spin = 0; });
    stage.addEventListener('pointermove', function (e) {
      var t = touches[e.pointerId]; if (!t) return; var dx = e.clientX - t.x, dy = e.clientY - t.y; t.x = e.clientX; t.y = e.clientY;
      if (touches.n > 1) { var g = far(); if (gap && g) size(g / gap); gap = g; return; }
      yaw += dx * .01; spin = calm ? 0 : dx * .01; tilt = Math.min(1.5, Math.max(-.5, tilt + dy * .008)); paint();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { stage.addEventListener(n, function (e) { if (!touches[e.pointerId]) return; delete touches[e.pointerId]; touches.n--; paint(); }); });
    stage.addEventListener('keydown', function (e) { var k = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, -.15], ArrowDown: [0, .15] }[e.key]; if (!k || !cur) return; e.preventDefault(); yaw += k[0]; tilt = Math.min(1.5, Math.max(-.5, tilt + k[1])); paint(); });
    addEventListener('resize', paint); if (!able) box.classList.add('flat');
    if (able && !light) { var near = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { near.disconnect(); if (!name) show(tabs[0]); } }, { rootMargin: '200px' }); near.observe(box); }
  }
  [].forEach.call(document.querySelectorAll('.viewer'), viewer);
  if (!pets.length || light || !able) return;

  // Wait until the page itself is ready, then load each animal when it comes near the screen.
  function begin() {
    var near = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { near.unobserve(e.target); start(e.target); } }); }, { rootMargin: '300px' });
    pets.forEach(function (p) { near.observe(p); });
  }
  function idle() { window.requestIdleCallback ? requestIdleCallback(begin, { timeout: 2500 }) : setTimeout(begin, 400); }
  document.readyState === 'complete' ? idle() : addEventListener('load', idle);
})();
