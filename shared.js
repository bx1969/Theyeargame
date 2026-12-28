// Placeholder clip art, magazine lettering and sound effects.
const CATS = {
  history: { name: 'History', color: '#f5b700' },
  popculture: { name: 'Pop Culture', color: '#ff8c1a' },
  movies: { name: 'Movies', color: '#ff7a70' },
  television: { name: 'Television', color: '#5fd0c0' },
  fashion: { name: 'Fashion', color: '#ff7fb0' },
  sports: { name: 'Sports & Leisure', color: '#4cc98a' },
  musicart: { name: 'Music & Art', color: '#a98bff' },
  today: { name: 'Happened Today', color: '#00a6d6' },
};
// How sure are you? within = years off allowed, win / lose = spaces moved.
const CALLS = {
  safe: { name: 'Safe', hint: 'Within 10 years', within: 10, win: 2, lose: 0 },
  confident: { name: 'Confident', hint: 'Within 5 years', within: 5, win: 3, lose: -1 },
  bold: { name: 'Bold', hint: 'Within 2 years', within: 2, win: 5, lose: -2 },
  exact: { name: 'Dead on', hint: 'The exact year', within: 0, win: 8, lose: -3 },
};
const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `\u2212${-n}` : '0');
const PIECE_NAMES = { phone: 'Rotary Phone', flamingo: 'Lawn Flamingo', cassette: 'Mixtape', toaster: 'Toaster', lavalamp: 'Lava Lamp', skate: 'Roller Skate', tv: 'Old TV', cactus: 'Cactus', fish: 'Suspicious Fish', teapot: 'Teapot', discoball: 'Disco Ball', robot: 'Tin Robot' };
const S = (b) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none">${b}</g></svg>`;
const DRAW = {
  phone: S('<path fill="#e4312b" d="M22 48h56l12 38H10z"/><path fill="#e4312b" d="M8 38c0-24 84-24 84 0v10H70V38H30v10H8z"/><circle fill="#fff" cx="50" cy="66" r="15"/><circle fill="#111" cx="50" cy="66" r="4"/>'),
  flamingo: S('<path d="M48 64v30M58 64v30" stroke="#111"/><ellipse fill="#ff6fa5" cx="54" cy="54" rx="28" ry="16"/><path d="M34 48C12 38 46 26 32 12" stroke="#111" stroke-width="13"/><path d="M34 48C12 38 46 26 32 12" stroke="#ff6fa5" stroke-width="7"/><circle fill="#ff6fa5" cx="28" cy="13" r="8"/><path fill="#111" d="M20 13l-10 10 13-3z"/>'),
  cassette: S('<rect fill="#f5b700" x="6" y="22" width="88" height="58" rx="6"/><rect fill="#fff" x="16" y="30" width="68" height="28"/><circle fill="#111" cx="34" cy="46" r="7"/><circle fill="#111" cx="66" cy="46" r="7"/><path fill="#7b4bff" d="M26 80l6-14h36l6 14z"/>'),
  toaster: S('<path fill="#c98a45" d="M26 40V20c0-8 20-8 20 0v20M54 40V20c0-8 20-8 20 0v20"/><path fill="#a9d6e5" d="M10 84V48c0-10 8-12 14-12h52c6 0 14 2 14 12v36z"/><path d="M80 52v16M28 60h36"/>'),
  lavalamp: S('<path fill="#111" d="M36 14h28l-4-10H40z"/><path fill="#7b4bff" d="M36 14h28l10 52H26z"/><circle fill="#ff8c1a" cx="46" cy="50" r="9"/><circle fill="#ff8c1a" cx="55" cy="30" r="6"/><path fill="#f5b700" d="M26 66h48l-12 14 12 14H26l12-14z"/>'),
  skate: S('<path fill="#fff" d="M28 8h30v30c4 10 30 6 32 26H28z"/><path d="M58 20H46M58 30H46"/><path fill="#19a974" d="M22 64h72v8H22z"/><circle fill="#ff5d8f" cx="36" cy="82" r="10"/><circle fill="#ff5d8f" cx="80" cy="82" r="10"/>'),
  tv: S('<path d="M50 26L32 6M50 26L70 6"/><rect fill="#b5652b" x="8" y="26" width="84" height="58" rx="6"/><rect fill="#9ff0e0" x="16" y="34" width="52" height="42" rx="10"/><circle fill="#fff" cx="80" cy="44" r="5"/><circle fill="#fff" cx="80" cy="60" r="5"/><path d="M22 84v10M78 84v10"/>'),
  cactus: S('<path fill="#19a974" d="M40 72V18c0-14 20-14 20 0v22h8V30c0-9 14-9 14 0v24H60v18z"/><path fill="#19a974" d="M40 58H18V38c0-9 13-9 13 0v8h9z"/><path fill="#e4312b" d="M28 72h44l-6 24H34z"/><path d="M50 22v8M50 40v8"/>'),
  fish: S('<path fill="#00a6d6" d="M66 50l28-22v44z"/><ellipse fill="#00a6d6" cx="42" cy="50" rx="36" ry="24"/><circle fill="#fff" cx="26" cy="44" r="9"/><circle fill="#111" cx="28" cy="46" r="3"/><path d="M14 33l18 3M10 60l14-2M48 40c8 6 8 14 0 20"/>'),
  teapot: S('<path d="M76 46c24-6 20 32-4 26"/><path fill="#ff5d8f" d="M24 60L4 40l8-4 18 12z"/><path fill="#ff5d8f" d="M22 58c0-34 56-34 56 0 0 20-10 28-28 28S22 78 22 58z"/><path d="M36 34h28"/><circle fill="#f5b700" cx="50" cy="24" r="7"/><circle fill="#fff" cx="50" cy="60" r="8"/>'),
  discoball: S('<path d="M50 4v12"/><circle fill="#cfd4ff" cx="50" cy="54" r="38"/><path d="M14 42h72M12 56h76M18 72h64M50 16v76M50 16C22 30 22 78 50 92M50 16c28 14 28 62 0 76"/><path fill="#ff5d8f" d="M36 42h14v14H34z"/><path fill="#f5b700" d="M50 56h16l-3 16H50z"/>'),
  robot: S('<path d="M50 16V6"/><rect fill="#c9ced6" x="28" y="16" width="44" height="30" rx="3"/><circle fill="#f5b700" cx="40" cy="28" r="5"/><circle fill="#f5b700" cx="60" cy="28" r="5"/><path d="M40 39h20M20 56L8 74M80 56l12 18"/><rect fill="#e4312b" x="20" y="48" width="60" height="32"/><circle fill="#fff" cx="38" cy="64" r="6"/><path d="M54 60h16M54 68h16M36 80v14M64 80v14"/>'),
};
let ART = [];
// Uses public/art/<name>.png when it exists, otherwise the built-in drawing.
function artFor(prefix, id) {
  const f = ART.find((a) => a.replace(/\.\w+$/, '') === `${prefix}-${id}`);
  return f ? `art/${encodeURIComponent(f)}` : null;
}
function pieceEl(id) {
  const d = document.createElement('span'); d.className = 'piece';
  const src = artFor('piece', id);
  if (src) { const i = new Image(); i.src = src; i.alt = ''; d.append(i); } else d.innerHTML = DRAW[id] || '';
  return d;
}

// Magazine cut-out lettering. Seeded so it doesn't jump around on every update.
function rng(str) { let h = 7; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0; return () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; }; }
// Typefaces with a size nudge so they look alike in height. The second list is easier to read, for whole words.
const FONTS = [['Abril Fatface', 1.05], ['Alfa Slab One', 0.92], ['Bowlby One', 0.86], ['Bungee Inline', 0.9], ['Chango', 0.82], ['Limelight', 0.98], ['Lobster', 1.12], ['Pacifico', 0.92], ['Righteous', 1.02], ['Rye', 0.9], ['Shrikhand', 0.98], ['Special Elite', 1.08], ['Playfair Display', 1.05], ['Fredoka', 1.1], ['Monoton', 0.86]];
const WORD_FONTS = ['Abril Fatface', 'Alfa Slab One', 'Bowlby One', 'Righteous', 'Special Elite', 'Playfair Display', 'Fredoka', 'Lobster'];
const TITLE_SKIP = ['Monoton', 'Bungee Inline']; // too thin for small paper scraps
// Paper and ink
const PAPERS = [['#1c7a37', '#fff27a'], ['#17683a', '#ffd9ea'], ['#d41f78', '#ffffff'], ['#f59ac4', '#8c1040'], ['#6a35b0', '#ffd9f0'], ['#5b2c9c', '#9dfbd9'], ['#cdbdf0', '#a02a10'], ['#ffc93c', '#6a1fa8'], ['#ffd97a', '#0b6470'], ['#2f7fd6', '#ffffff'], ['#1c5fb0', '#8dfbe6'], ['#a9dcff', '#b01668'], ['#cf4122', '#ffffff'], ['#d63a55', '#fff0d0'], ['#7fd9a8', '#5a1f96'], ['#8fe0b4', '#a3104f'], ['#f1efe9', '#141414'], ['#141414', '#f6f2e6'], ['#ff8a3c', '#4a1470'], ['#f7c6dc', '#0c6b52']];
const PATTERNS = ['none', 'none', 'none', 'repeating-linear-gradient(var(--a),var(--t) 0 .07em,transparent .07em .2em)', 'radial-gradient(var(--t) 28%,transparent 31%) 0 0/.24em .24em', 'repeating-linear-gradient(0deg,var(--t) 0 .1em,transparent .1em .26em),repeating-linear-gradient(90deg,var(--t) 0 .1em,transparent .1em .26em)'];
// Odd paper shapes: four to seven snips, never cutting into the letter
function snip(r) {
  const n = (x) => (x * 1).toFixed(1), e = () => r() * 9, p = [], corner = (x, y, dx, dy) => { if (r() > 0.68) { const c = 14 + r() * 14; p.push([x + dx * c, y], [x, y + dy * c]); } else p.push([x + dx * e(), y + dy * e()]); };
  corner(0, 0, 1, 1); if (r() > 0.7) p.push([35 + r() * 30, r() * 4]);
  const tr = p.length; corner(100, 0, -1, 1); if (p.length - tr === 2) { /* keep clockwise */ } if (r() > 0.75) p.push([100 - r() * 3, 40 + r() * 20]);
  const br = p.length; corner(100, 100, -1, -1); if (p.length - br === 2) [p[br], p[br + 1]] = [p[br + 1], p[br]];
  if (r() > 0.7) p.push([35 + r() * 30, 100 - r() * 4]); corner(0, 100, 1, -1);
  const f = p[0], g = p[1]; if (g && g[0] === 0 && f[1] === 0) [p[0], p[1]] = [g, f];
  return `polygon(${p.map(([x, y]) => `${n(x)}% ${n(y)}%`).join(',')})`;
}
function clip(text, unit = 'word', cls = '') {
  const box = document.createElement('div'); box.className = `clip ${unit} ${cls}`;
  box.setAttribute('role', 'text'); box.setAttribute('aria-label', text);
  const r = rng(text + unit), pick = (l) => l[Math.floor(r() * l.length)], recent = [], usedFonts = [];
  const small = cls === '' && unit === 'letter', pool = unit === 'word' ? FONTS.filter((f) => WORD_FONTS.includes(f[0])) : FONTS.filter((f) => !small || !TITLE_SKIP.includes(f[0]));
  const fresh = (l, seen, keep) => { let v, i = 0; do { v = pick(l); } while (seen.includes(v) && i++ < 20); seen.push(v); if (seen.length > keep) seen.shift(); return v; };
  text.split(/\s+/).forEach((w) => {
    const word = document.createElement('span'); word.className = 'cw'; word.setAttribute('aria-hidden', 'true');
    (unit === 'letter' ? [...w] : [w]).forEach((t) => {
      const s = document.createElement('span'), i = document.createElement('span'); s.className = 'cut'; i.className = 'ink';
      const [font, size] = fresh(pool, usedFonts, 4), [bg, ink] = fresh(PAPERS, recent, 5), caps = ['Monoton', 'Bungee Inline'].includes(font);
      i.textContent = unit === 'letter' ? (caps || r() > 0.42 ? t.toUpperCase() : t.toLowerCase()) : t;
      s.style.cssText = `--bg:${bg};--t:${ink}2e;--a:${Math.floor(r() * 180)}deg;--p:${snip(r)};--pat:${unit === 'word' && r() > 0.4 ? 'none' : pick(PATTERNS)};color:${ink};font-family:"${font}",Georgia,serif;transform:rotate(${(r() * (unit === 'word' ? 5 : 12) - (unit === 'word' ? 2.5 : 6)).toFixed(1)}deg) translateY(${unit === 'word' ? 0 : (r() * 0.14 - 0.07).toFixed(2)}em);font-size:${(size * (0.94 + r() * (unit === 'word' ? 0.1 : 0.24))).toFixed(2)}em`;
      s.append(i); word.append(s);
    });
    box.append(word);
  });
  return box;
}

const Sound = (() => {
  let c;
  const on = () => { c = c || new (window.AudioContext || window.webkitAudioContext)(); c.resume(); };
  const ready = () => c && c.state === 'running';
  function tone(f1, f2, dur, type = 'square', vol = 0.12, at = 0) {
    if (!ready()) return; const t = c.currentTime + at, o = c.createOscillator(), v = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(v).connect(c.destination); o.start(t); o.stop(t + dur);
  }
  function noise(dur, freq, vol = 0.25, at = 0, q = 1, end = freq) {
    if (!ready()) return; const t = c.currentTime + at, b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = q;
    f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(end, t + dur);
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.0008, t + dur); s.connect(f).connect(v).connect(c.destination); s.start(t);
  }
  // Real recordings: sounds/<name>.mp3 is used when it exists, otherwise the built-in version below
  const buf = {}; let asked = false, loop = null, wanted = null;
  const load = (names) => { if (asked) return; asked = true; names.forEach(async (n) => { try { const r = await fetch(`sounds/${n}.mp3`); if (r.ok) { buf[n] = await c.decodeAudioData(await r.arrayBuffer()); if (wanted === n) music(n); } } catch {} }); };
  function file(name, vol = 0.9) { if (!ready() || !buf[name]) return false; const b = c.createBufferSource(), v = c.createGain(); b.buffer = buf[name]; v.gain.value = vol; b.connect(v).connect(c.destination); b.start(); return true; }
  function music(name) {
    wanted = name; if (loop && loop.name === name) return;
    if (loop) { const old = loop; old.v.gain.setTargetAtTime(0, c.currentTime, 0.25); old.b.stop(c.currentTime + 1.2); loop = null; }
    if (!name || !ready() || !buf[name]) return;
    const b = c.createBufferSource(), v = c.createGain(); b.buffer = buf[name]; b.loop = true; v.gain.value = 0.3; b.connect(v).connect(c.destination); b.start(); loop = { name, b, v };
  }
  return {
    on, ready, load, file, music,
    snip() { noise(0.05, 5200, 0.5); noise(0.07, 3400, 0.5, 0.09); },
    stamp() { tone(150, 40, 0.18, 'sine', 0.6); noise(0.06, 900, 0.5); },
    tick() { noise(0.02, 2600, 0.35, 0, 6); },
    rip() { for (let i = 0; i < 9; i++) noise(0.05, 1500 + i * 350, 0.3, i * 0.028); },
    rewind() { for (let i = 0; i < 16; i++) tone(300 + i * 95 + (i % 2) * 220, 700 + i * 110, 0.07, 'sawtooth', 0.05, i * 0.06); noise(1, 900, 0.15, 0, 2, 5000); tone(90, 40, 0.12, 'square', 0.25, 1.02); },
    hop(n, at = 0) { for (let i = 0; i < n; i++) tone(320 + i * 90, 640 + i * 120, 0.13, 'triangle', 0.25, at + i * 0.15); },
    boing(at = 0) { for (let i = 0; i < 6; i++) tone(260 - i * 28, 120, 0.14, 'sawtooth', 0.1, at + i * 0.09); },
    bullseye(at = 0) { [660, 880, 1320, 1760].forEach((f, i) => tone(f, f, 0.5, 'sine', 0.2, at + i * 0.08)); },
    win() { [392, 523, 659, 784, 659, 784, 1046].forEach((f, i) => { tone(f, f, 0.28, 'square', 0.1, i * 0.15); tone(f / 2, f / 2, 0.28, 'triangle', 0.2, i * 0.15); }); noise(1.2, 6000, 0.12, 0.9); },
  };
})();

// Every sound in the game. Names match the files in sounds/. See SOUND-LIST.md.
const FX = {
  join: () => Sound.stamp(), snip: () => Sound.snip(), category: () => Sound.rip(), question: () => Sound.rewind(), tick: () => Sound.tick(),
  reveal: () => Sound.stamp(), correct: () => Sound.bullseye(), hop: () => Sound.hop(1), land: () => Sound.stamp(), warp: () => Sound.hop(6),
  rewind: () => Sound.rewind(), bump: () => Sound.boing(), win: () => Sound.win(),
};
const MUSIC = ['lobby', 'thinking'];
function fx(name) { if (!Sound.file(name)) FX[name](); }

// Paper-scrap confetti
function confetti(count = 150) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight, u = Math.max(9, Math.min(W, H) / 48), t0 = performance.now(); let last = t0;
  cv.className = 'confetti'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  const bits = Array.from({ length: count }, (_, i) => { const left = i % 2, a = (left ? -1.05 : -2.09) + (Math.random() - 0.5) * 0.9, v = H * (0.75 + Math.random() * 0.75); return { x: left ? 0 : W, y: H * 0.85, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 1.15, r: Math.random() * 7, vr: (Math.random() - 0.5) * 9, f: Math.random() * 7, c: PAPERS[i % PAPERS.length][0], p: [0, 1, 2, 3, 4].map((k) => { const q = k * 1.257, d = u * (0.6 + Math.random() * 0.7); return [Math.cos(q) * d, Math.sin(q) * d]; }) }; });
  (function frame(now) {
    const dt = Math.min(0.04, (now - last) / 1000); last = now; g.clearRect(0, 0, W, H); const life = (now - t0) / 1000;
    bits.forEach((b) => { b.vy += H * 1.25 * dt; b.vx *= 1 - 1.1 * dt; b.vy *= 1 - 0.9 * dt; b.x += (b.vx + Math.sin(life * 4 + b.f) * 40) * dt; b.y += b.vy * dt; b.r += b.vr * dt; g.save(); g.translate(b.x, b.y); g.rotate(b.r); g.scale(1, Math.cos(life * 6 + b.f)); g.beginPath(); b.p.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = b.c; g.fill(); g.lineWidth = u * 0.18; g.strokeStyle = '#fff'; g.stroke(); g.restore(); });
    if (life < 5 && bits.some((b) => b.y < H + 40)) requestAnimationFrame(frame); else cv.remove();
  })(t0);
}

// How long each piece movement takes, so the host can wait for all of them
const PACE = { start: 1500, cheer: 1300, zoom: 520, hop: 230, glide: 900, rest: 320 };
const paceOf = (players) => (players > 8 ? 0.5 : players > 4 ? 0.7 : 1);
const moveMs = (m) => PACE.zoom + (m.kind === 'move' ? Math.abs(m.to - m.from) * PACE.hop : PACE.glide) + PACE.rest;

function photo(url, onFail) {
  const f = document.createElement('div'), i = new Image(); f.className = 'photo'; i.alt = 'Picture clue'; i.referrerPolicy = 'no-referrer-when-downgrade';
  i.onerror = () => { f.remove(); if (onFail) onFail(url); }; i.src = url; f.append(i); return f;
}
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
