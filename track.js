// The winding path and the collage behind it.
// Add or swap pictures here: a Wikipedia page name, or File:Name.jpg from Wikimedia Commons.
// Your own art wins: save it as art/board-collage.png and it replaces the whole collage.
const DECADES = {
  2020: ['Tesla Cybertruck', 'Perseverance (rover)', 'James Webb Space Telescope', 'SARS-CoV-2', 'Surgical mask', 'Sourdough', 'Ingenuity (helicopter)', 'Motorized scooter', 'Artemis I', 'Pickleball'],
  2010: ['Burj Khalifa', 'Fidget spinner', 'File:Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg', 'Curiosity (rover)', 'Ice Bucket Challenge', 'Selfie stick', 'IPad (1st generation)', 'Food truck', 'Self-balancing scooter', 'Quadcopter'],
  2000: ['IPhone (1st generation)', 'File:Crocs-synthetic-clogs.jpg', 'IPod Classic', 'Barack Obama', 'Wii', 'USB flash drive', 'Segway', 'File:Livestrong wristband.jpg', 'International Space Station', 'Motorola Razr'],
  1990: ['Tamagotchi', 'File:PSX-Console-wController.jpg', 'Hubble Space Telescope', 'Nelson Mandela', 'Nintendo 64', 'Floppy disk', 'Pager', 'Inline skates', 'File:CD autolev crop.jpg', 'Super Nintendo Entertainment System'],
  1980: ["Rubik's Cube", 'DMC DeLorean', 'Game Boy', 'File:Game Worn Air Jordan 1s.jpg', 'Berlin Wall', 'Macintosh 128K', 'Boombox', 'Nintendo Entertainment System', 'Commodore 64', 'VHS', 'Space Shuttle Challenger'],
  1970: ['File:Original Sony Walkman TPS-L2.JPG', 'Disco ball', 'Atari 2600', 'The Blue Marble', 'Polaroid SX-70', 'Richard Nixon', 'Speak & Spell (toy)', 'Simon (game)', '8-track cartridge', 'Platform shoe', 'Concorde'],
  1960: ['Apollo 11', 'Lava lamp', 'The Beatles', 'Ford Mustang (first generation)', 'I Have a Dream', 'Twister (game)', 'Volkswagen Type 2', 'Transistor radio', 'Earthrise', 'Jimi Hendrix', 'Gateway Arch'],
  1950: ['Elvis Presley', 'Hula hoop', 'Jukebox', 'Sputnik 1', 'Rosa Parks', 'Marilyn Monroe', 'Fender Stratocaster', 'Drive-in theater', 'Cadillac Eldorado', 'TV dinner', 'Lucille Ball'],
  1940: ['We Can Do It!', 'Raising the Flag on Iwo Jima', 'Jackie Robinson', 'Nighthawks (Hopper)', 'Humphrey Bogart', 'Slinky', 'Supermarine Spitfire', 'Victory garden', 'Frank Sinatra', 'Mount Rushmore'],
  1930: ['Lunch atop a Skyscraper', 'American Gothic', 'Migrant Mother', 'LZ 129 Hindenburg', 'Amelia Earhart', 'Empire State Building', 'Jesse Owens', 'Dust Bowl', 'Golden Gate Bridge', 'Chrysler Building'],
  1920: ['Charles Lindbergh', 'Louis Armstrong', 'Ford Model T', 'Flapper', "Women's suffrage in the United States", 'Babe Ruth', 'Josephine Baker', 'Spirit of St. Louis', 'Mask of Tutankhamun', 'George Gershwin'],
  1910: ['RMS Titanic', 'World War I', 'Charlie Chaplin', 'Suffragette', 'Panama Canal', 'Harry Houdini', 'Sopwith Camel', 'Silent film'],
  1900: ['Wright Flyer', 'Theodore Roosevelt', 'Ellis Island', 'Phonograph', 'Teddy bear', 'Marie Curie', '1906 San Francisco earthquake', 'Statue of Liberty', 'Steam locomotive'],
};
// Paper color and photo treatment for pictures from each decade.
const ERA = {
  2020: ['#7fd4ff', 'saturate(1.25)'], 2010: ['#9ff0e0', 'saturate(1.2)'], 2000: ['#c9bcff', 'saturate(1.1)'],
  1990: ['#19b8a6', 'saturate(1.45) contrast(1.05)'], 1980: ['#ff5d9e', 'saturate(1.7) contrast(1.1)'], 1970: ['#e08a1e', 'sepia(.45) saturate(1.6)'],
  1960: ['#f5b700', 'saturate(1.5) contrast(1.1)'], 1950: ['#7cc4b4', 'sepia(.35) saturate(1.1)'], 1940: ['#8d8f7a', 'grayscale(.85) sepia(.25)'],
  1930: ['#a08c6c', 'grayscale(1) sepia(.4)'], 1920: ['#b59a6a', 'grayscale(1) sepia(.6)'], 1910: ['#9c8052', 'grayscale(1) sepia(.75)'], 1900: ['#8a6d42', 'grayscale(1) sepia(.9)'],
};
// Made-up headlines for the newspaper scraps.
const NEWS = {
  2020: ['Stay home!', 'Eyes on deep space', 'Mute yourself', 'Bread is back'], 2010: ['Everyone takes a selfie', 'There is an app for that', 'Swipe right', 'Stream it all night'], 2000: ['Hello, new millennium', 'Songs in your pocket', 'Flip phones rule', 'Burn a mix CD'],
  1990: ['You have mail!', 'Grunge is in', 'Be kind, rewind', 'Beep me later'], 1980: ['Totally awesome', 'Big hair, bigger dreams', 'Insert coin', 'Turn it up!'], 1970: ['Disco fever!', 'Gas lines grow', 'Far out!', 'Keep on truckin'],
  1960: ['We made it to the moon', 'Peace & love', 'Flower power', 'Groovy!'], 1950: ['Rock and roll is here', 'A TV in every home', 'Tonight: sock hop', 'Cars get fins'], 1940: ['Victory!', 'Swing all night', 'Save your scraps', 'Plant a garden'],
  1930: ['Hard times', 'Tallest tower opens', 'Tune in tonight', 'Brother, a dime?'], 1920: ['Jazz age roars', 'Across the ocean', 'The bee\'s knees', 'Hemlines rise'], 1910: ['Extra! Extra!', 'Silent stars shine', 'Ladies demand vote', 'New motor cars'], 1900: ['Man takes flight', 'A new century', 'The horseless age', 'Wireless wonder'],
};
const STONES = ['#7fd4ff', '#ff5d9e', '#f5b700', '#c9bcff', '#19b8a6', '#ff8c1a'];

// Works out a smooth back-and-forth trail that fits any screen shape.
function trail(W, H, n) {
  const lanes = (W > H * 1.05 ? 4 : 5), pitch = H / lanes, r = pitch / 2;
  const x0 = r + W * 0.02, x1 = W - r - W * 0.02, pts = [];
  for (let k = 0; k < lanes; k++) {
    const y = pitch * (k + 0.5), right = k % 2 === 0, a = k ? x0 : W * 0.075, b = k === lanes - 1 ? W * 0.08 : x0;
    const from = right ? a : x1, to = right ? (k === lanes - 1 ? W * 0.92 : x1) : b;
    for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push([from + (to - from) * t, y + Math.sin(t * Math.PI * 2) * pitch * 0.17 * (right ? 1 : -1)]); }
    if (k < lanes - 1) for (let i = 1; i < 24; i++) { const q = Math.PI * i / 24; pts.push([(right ? x1 : x0) + Math.sin(q) * r * 0.86 * (right ? 1 : -1), y + r - Math.cos(q) * r]); }
  }
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = len[len.length - 1];
  const at = (d) => { let i = 1; while (i < len.length - 1 && len[i] < d) i++; const f = Math.max(0, Math.min(1, (d - len[i - 1]) / (len[i] - len[i - 1] || 1))); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; };
  return { at, total, pitch, d: 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') };
}

let trackNow = null, trackJob = 0;
const oldPos = {};
function buildTrack(view, s) {
  const box = el('div', 'world'), cap = el('div', 'caption');
  const W = view.clientWidth, H = view.clientHeight, n = s.spaces; if (!W || !H) return;
  const T = trail(W, H, n), step = T.total / n, job = ++trackJob;
  view.textContent = ''; view.append(box, cap);
  const bg = el('div', 'collage'); box.append(bg);
  const queue = [], r = rng('scraps' + s.room), own = artFor('board', 'collage');
  // Hand-cut outline: straight snips with the odd nick, or a ragged torn edge
  const cut = (torn) => {
    const p = [], k = torn ? 11 : 3, j = torn ? 5 : 7, v = () => (r() * j).toFixed(1), at = (i) => ((i + (i % k ? r() * 0.5 - 0.25 : 0)) / k * 100).toFixed(1);
    for (let i = 0; i < k; i++) p.push(`${at(i)}% ${v()}%`); for (let i = 0; i < k; i++) p.push(`${100 - v()}% ${at(i)}%`);
    for (let i = k; i > 0; i--) p.push(`${at(i)}% ${100 - v()}%`); for (let i = k; i > 0; i--) p.push(`${v()}% ${at(i)}%`);
    return `polygon(${p.join(',')})`;
  };
  const scrap = (x, y, w, h, z, turn, cls, torn) => { const o = el('div', 'scrap'), i = el('div', 'paper ' + cls); o.style.cssText = `left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;z-index:${z};transform:rotate(${turn}deg)`; i.style.clipPath = cut(torn); o.append(i); bg.append(o); return i; };
  // Shuffle every picture and headline from every decade. Each is used once, and each room gets its own mix.
  const shuffle = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const seen = new Set(), pics = shuffle(Object.keys(DECADES).flatMap((d) => DECADES[d].filter((p) => PIC[p]).map((p) => ({ d, url: PIC[p].url.replace('/960px-', '/500px-') })))).filter((p) => !seen.has(p.url) && seen.add(p.url));
  const news = shuffle(Object.keys(NEWS).flatMap((d) => NEWS[d].map((t) => ({ d, t })))), eras = Object.keys(ERA);
  if (own) { bg.style.background = `url("${own}") center/cover`; }
  const size = Math.sqrt(W * H / 40), cols = Math.round(W / size), rows = Math.round(H / size), cw = W / cols, ch = H / rows;
  for (let gy = 0; gy < rows && !own && artReady; gy++) for (let gx = 0; gx < cols; gx++) {
    const x = (gx + 0.5) * cw, y = (gy + 0.5) * ch, jx = x + (r() - 0.5) * cw * 0.3, jy = y + (r() - 0.5) * ch * 0.3, turn = r() * 22 - 11;
    scrap(x, y, cw * 1.6, ch * 1.6, 0, r() * 16 - 8, 'flat', r() > 0.5).style.background = ERA[eras[Math.floor(r() * eras.length)]][0];
    if ((gx * 2 + gy) % 5 === 2 || !pics.length) {
      const h = news.pop(); if (!h) continue;
      const p = scrap(jx, jy, cw * 1.15, ch * 0.95, 2 + Math.floor(r() * 4), turn, 'news', true); p.style.fontSize = cw * 0.125 + 'px'; p.style.background = h.d >= 1980 ? '#f4f4f1' : h.d >= 1950 ? '#eee6d2' : '#dfd0ae';
      p.append(el('b', '', h.t), el('i')); continue;
    }
    const c = pics.pop(), big = 1.12 + r() * 0.3, p = scrap(jx, jy, cw * big, ch * big, 1 + Math.floor(r() * 5), turn, 'pic', r() > 0.6), im = el('div', 'im'); im.style.clipPath = p.style.clipPath; im.style.filter = ERA[c.d][1]; p.append(im); queue.push([im, c.url]);
  }
  // A few downloads at a time, retrying if Wikimedia asks us to slow down
  const load = (p, url, tries = 0) => new Promise((ok) => { const i = new Image(); i.onload = () => { if (job === trackJob) { p.style.backgroundImage = `url("${url}")`; p.classList.add('in'); } ok(); }; i.onerror = () => (tries < 3 && job === trackJob ? setTimeout(() => load(p, url, tries + 1).then(ok), 2500) : ok()); i.src = url; });
  const run = async () => { while (queue.length && job === trackJob) await load(...queue.shift()); };
  for (let k = 0; k < 4; k++) run();
  // The path
  const wide = Math.min(T.pitch * 0.32, step * 1.3, 56), svg = el('div', 'path');
  // Cut the path out of paper: short straight snips down each side
  const ribbon = (w, rough) => { const L = [], R = [], snip = Math.max(14, T.pitch * 0.13); for (let q = 0; q <= T.total + 0.1; q += snip) { const [x, y] = T.at(q), [x2, y2] = T.at(Math.min(T.total, q + 2)), [x1, y1] = T.at(Math.max(0, q - 2)), g = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / g, ny = (x2 - x1) / g, e = q < 1 ? -wide * 0.55 : q + snip > T.total ? wide * 0.55 : 0, a = w / 2 + (r() - 0.4) * rough, b = w / 2 + (r() - 0.4) * rough; L.push([x + nx * a + ny * e, y + ny * a - nx * e]); R.unshift([x - nx * b + ny * e, y - ny * b - nx * e]); } return 'M' + [...L, ...R].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'; };
  svg.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><path d="${ribbon(wide + 16, 9)}" fill="#111"/><path d="${ribbon(wide + 2, 7)}" fill="#fff"/></svg>`;
  box.append(svg);
  const dot = Math.min(wide * 0.74, step * 0.78);
  for (let i = 0; i <= n; i++) {
    const [x, y] = T.at(i * step), warp = s.warp.includes(i), back = s.rewind.includes(i), w = warp || back ? Math.min(dot * 1.3, step * 0.95) : dot, d = el('div', 'stone' + (warp ? ' warp' : back ? ' back' : ''), warp ? '+3' : back ? '\u22123' : i && i < n ? String(i) : '');
    d.style.cssText = `left:${x - w / 2}px;top:${y - w / 2}px;width:${w}px;height:${w}px;font-size:${w * (warp || back ? 0.5 : 0.4)}px;transform:rotate(${r() * 24 - 12}deg)`; if (!warp && !back) d.style.background = STONES[i % STONES.length];
    d.style.clipPath = warp || back ? 'polygon(50% 0,62% 14%,82% 9%,84% 29%,100% 42%,89% 58%,95% 78%,75% 82%,64% 100%,48% 89%,29% 97%,23% 78%,3% 72%,11% 53%,0 36%,18% 27%,21% 8%,39% 14%)' : cut(false); box.append(d);
  }
  const sign = (text, q, cls, up) => { const [x, y] = T.at(q), o = el('div', 'sign ' + cls); o.append(clip(text, 'letter')); box.append(o); const w = o.offsetWidth, h = o.offsetHeight; o.style.left = Math.max(2, Math.min(W - w - 2, x - w / 2)) + 'px'; o.style.top = Math.max(2, Math.min(H - h - 2, y + (up ? -wide / 2 - h - 3 : wide / 2 + 3))) + 'px'; };
  sign('Now', 0, 'end', false); sign(s.finish ? 'Finish ' + s.finish : 'Finish', T.total, 'end', false);
  trackNow = { W, H, world: box, cap, T, step, size: Math.min(T.pitch * 0.46, Math.max(step * 1.35, 36)), toks: {} };
}
function spot(pos, k) { const { T, step, size } = trackNow, [x, y] = T.at(pos * step); return [x - size / 2 + ((k + 1) % 3 - 1) * size * 0.36, y - size * 0.78 - Math.floor(k / 3) * size * 0.3]; }

// ---- Moving the pieces ------------------------------------------------------
const standing = {};                       // where each piece is standing on screen right now
const cam = { x: 0, y: 0, s: 1 };       // center of the view (0 to 1 of the board) and zoom
let scene = 0, playing = null;          // scene changes whenever the current animation should stop
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const put = (t, x, y, sx = 1, sy = 1, turn = 0) => { t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${turn.toFixed(1)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`; };
function aim() {
  const { W, H, world } = trackNow, z = cam.s, tx = Math.min(0, Math.max(W - W * z, W / 2 - cam.x * W * z)), ty = Math.min(0, Math.max(H - H * z, H / 2 - cam.y * H * z));
  world.style.transform = z < 1.002 ? '' : `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${z.toFixed(4)})`;
}
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
// Runs fn(0 to 1) every frame. Resolves false if a newer scene took over.
const tween = (ms, me, fn) => new Promise((ok) => { const t0 = performance.now(); (function f(now) { if (me !== scene) return ok(false); const t = Math.min(1, Math.max(0, (now - t0) / ms)); fn(t); if (t < 1) requestAnimationFrame(f); else ok(true); })(t0); });
const place = (pos) => { const [x, y] = trackNow.T.at(pos * trackNow.step); return [x / trackNow.W, y / trackNow.H]; };
// Stand everyone where they belong, side by side when they share a space
function settle(players, smooth) {
  const crowd = {};
  players.forEach((p) => {
    const t = trackNow.toks[p.id], pos = standing[p.id], k = crowd[pos] = (crowd[pos] ?? -1) + 1; if (!t) return;
    t.style.transition = smooth ? 'transform .22s' : ''; t.style.zIndex = 20 + k; put(t, ...spot(pos, k));
  });
}
function drawTokens(view, s) {
  if (!trackNow) return;
  const id = s.phase === 'reveal' && s.moves ? `${s.room}/${s.round}` : null, first = id && playing !== id, players = s.players;
  Object.keys(standing).forEach((k) => { if (!players.some((p) => p.id === k)) delete standing[k]; });
  if (first || !id) { scene++; players.forEach((p) => { const m = first && !calm() && s.moves.find((q) => q.id === p.id); standing[p.id] = m ? m.from : p.pos; }); if (!id) { playing = null; Object.assign(cam, { s: 1 }); trackNow.cap.textContent = ''; } }
  players.forEach((p) => { if (trackNow.toks[p.id]) return; const t = trackNow.toks[p.id] = pieceEl(p.piece); t.classList.add('tok'); t.title = p.name; t.style.width = trackNow.size + 'px'; trackNow.world.append(t); if (id && !first) settle(players); });
  if (id && !first) return;
  settle(players); aim();
  if (first) { playing = id; if (!calm()) actOut(s); }
}
// Phones show the board silently, so sounds only come from the big screen
const boardFx = (n) => { if (typeof QUIET_BOARD === 'undefined') fx(n); };
async function actOut(s) {
  const me = ++scene, k = paceOf(s.players.length), name = (id) => s.players.find((p) => p.id === id).name, spotOn = s.results.filter((r) => r.diff === 0);
  const say = (text) => { const c = trackNow.cap; c.textContent = ''; if (text) c.append(clip(text, 'word')); };
  if (!await tween(ANSWER_MS, me, () => {})) return; // no hints until the last digit has landed
  if (spotOn.length) say(`${spotOn.map((r) => name(r.id)).join(' & ')} nailed it!`);
  if (!await tween(PACE.start - PACE.scroll + (spotOn.length ? PACE.cheer : 0), me, () => {})) return;
  if (s.moves.length) toBoard();
  if (!await tween(PACE.scroll, me, () => {})) return;
  for (const m of s.moves) {
    const by = m.to - m.from, zoom = trackNow.W < 500 ? 2.3 : 2.1, a = { ...cam }, [cx, cy] = place(m.from), start = a.s < 1.01 ? [cx, cy] : [a.x, a.y];
    say(m.kind === 'move' ? `${name(m.id)} ${signed(by)}` : m.kind === 'warp' ? `Time Warp! ${signed(by)}` : m.kind === 'rewind' ? `Rewind! ${signed(by)}` : `${name(m.id)} gets bumped!`);
    // Zoom in
    if (!await tween(PACE.zoom * k, me, (t) => { const e = ease(t); cam.s = a.s + (zoom - a.s) * e; cam.x = start[0] + (cx - start[0]) * e; cam.y = start[1] + (cy - start[1]) * e; aim(); })) return;
    const tok = () => { const t = trackNow.toks[m.id]; if (t) { t.style.transition = ''; t.style.zIndex = 60; } return t; };
    const follow = (pos) => { const [x, y] = place(pos); cam.x += (x - cam.x) * 0.16; cam.y += (y - cam.y) * 0.16; aim(); };
    if (m.kind === 'move') {
      for (let i = 0; i < Math.abs(by); i++) {
        const from = m.from + Math.sign(by) * i; boardFx('hop');
        // Jump in an arc, stretching on the way up and squashing on landing
        if (!await tween(PACE.hop * k, me, (t) => { const pos = from + Math.sign(by) * t, [x, y] = spot(pos, 0), up = Math.sin(Math.PI * t), sq = t < 0.15 ? 1 - t * 1.4 : t > 0.85 ? 0.8 + (1 - t) * 1.3 : 1 + up * 0.14, el_ = tok(); if (el_) put(el_, x, y - up * trackNow.size * 0.4, 2 - sq, sq, Math.sign(by) * up * 9); follow(pos); })) return;
        standing[m.id] = from + Math.sign(by);
      }
      boardFx('land');
    } else {
      boardFx(m.kind); const spins = m.kind === 'warp' ? 720 : m.kind === 'rewind' ? -720 : -40;
      if (!await tween(PACE.glide * k, me, (t) => { const e = ease(t), pos = m.from + by * e, [x, y] = spot(pos, 0), up = Math.sin(Math.PI * t), big = m.kind === 'bump' ? 1 : 1 + up * 0.35, el_ = tok(); if (el_) put(el_, x + (m.kind === 'bump' ? Math.sin(t * 38) * (1 - t) * trackNow.size * 0.14 : 0), y - up * trackNow.size * (m.kind === 'bump' ? 0.35 : 0.7), big, big, m.kind === 'bump' ? spins * up : spins * e); follow(pos); })) return;
      standing[m.id] = m.to;
    }
    settle(s.players, true);
    if (!await tween(PACE.rest * k, me, () => follow(m.to))) return;
  }
  say(''); const z = { ...cam };
  await tween(600, me, (t) => { const e = ease(t); cam.s = z.s + (1 - z.s) * e; aim(); });
}
