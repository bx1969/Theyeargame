// The game itself. It runs in the board's browser tab, so keep that tab open.
let room, joinUrl, onState = () => {}, links = [], hostPeer;
const NOW = new Date().getFullYear();
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function randomInt(n) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function secret(n) { return Array.from({ length: n }, () => LETTERS[randomInt(LETTERS.length)]).join(''); }

// ---- Rules you can change -------------------------------------------------
const TIMES = { category: 30, guess: 50, reveal: 7 }; // seconds (reveal is the pause after the pieces stop moving)
const SPACES = 50;
const WARP = [6, 14, 22, 31, 39, 46];    // land here: forward 3
const REWIND = [10, 18, 27, 35, 43, 48]; // land here: back 3
const JUMP = 3;
const CLOSEST_BONUS = 1; // extra spaces for the closest guess (two or more guesses needed)
const BUMP = 1;          // spaces a player slides back when someone lands on them
const PICTURE_CLUES = 0.5; // how often to pick a "what year is this from?" picture, when one is left
const OLDER_BY = 10; // questions reach this many years before the oldest player's birth
// Move amounts for each "How sure are you?" choice are in CALLS, at the top of shared.js.
// ---------------------------------------------------------------------------

const PIECES = ['phone', 'flamingo', 'cassette', 'toaster', 'lavalamp', 'skate', 'tv', 'cactus', 'fish', 'teapot', 'discoball', 'robot'];
const CAT_IDS = ['history', 'popculture', 'movies', 'television', 'fashion', 'sports', 'musicart', 'today'];

let timer = null;
let used = new Set();
let wiki = { key: '', items: [] };
let g = fresh();

function fresh() {
  return { phase: 'lobby', players: [], round: 0, turn: 0, category: null, q: null, results: null, winners: null, deadline: 0 };
}
const oldest = () => (g.players.length ? Math.min(...g.players.map((p) => p.born)) : NOW - 60);

// Birth years, guesses in progress and the answer are never sent out early.
function view() {
  return {
    phase: g.phase, round: g.round, now: NOW, pieces: PIECES,
    finish: g.players.length ? oldest() : null,
    spaces: SPACES, warp: WARP, rewind: REWIND,
    players: g.players.map((p) => ({ id: p.id, name: p.name, piece: p.piece, pos: p.pos, guessed: p.guess != null })),
    turn: g.players[g.turn] ? g.players[g.turn].id : null,
    category: g.category,
    question: g.q && {
      text: g.phase === 'guess' ? g.q.text : g.q.full, label: g.q.label || null, img: g.q.img || null,
      credit: g.phase === 'reveal' ? g.q.credit || null : null,
    },
    answer: g.phase === 'reveal' || g.phase === 'over' ? g.q && g.q.year : null,
    results: g.results, moves: g.phase === 'reveal' ? g.moves : null, winners: g.winners,
    remaining: g.deadline ? Math.max(0, g.deadline - Date.now()) : 0,
    joinUrl, room,
  };
}
function push() {
  save();
  const v = view();
  links.forEach((c) => { if (c.open) c.send({ state: v }); });
  v.endsAt = Date.now() + v.remaining;
  onState(v);
}
function wait(sec, fn) {
  clearTimeout(timer);
  g.deadline = sec ? Date.now() + sec * 1000 : 0;
  if (sec) timer = setTimeout(fn, sec * 1000);
}

function monthDay() {
  const d = new Date();
  return [String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')];
}
// "Happened Today" uses Wikipedia's On This Day feed, with a built-in backup.
async function loadToday() {
  const [m, d] = monthDay();
  if (wiki.key === m + d && wiki.items.length) return;
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/all/${m}/${d}`);
    if (!r.ok) throw new Error(`status ${r.status}`);
    wiki = { key: m + d, items: cleanWiki(await r.json()) };
    console.log(`Happened Today: loaded ${wiki.items.length} events from Wikipedia.`);
  } catch (e) {
    console.log(`Happened Today: using the built-in list (${e.message}).`);
  }
}
function cleanWiki(j) {
  const grim = /kill|massacre|murder|bomb|crash|attack|dead|die[sd]?\b|shoot|genocide|execut/i;
  const seen = new Set();
  return [...(j.selected || []), ...(j.events || [])]
    .filter((e) => e.text && e.text.length < 170 && !/\b(1\d|20)\d\d\b/.test(e.text) && !grim.test(e.text))
    .filter((e) => !seen.has(e.text) && seen.add(e.text))
    .map((e) => ({ full: e.text, year: e.year, label: 'On this day', img: (e.pages || []).map((p) => freePic(p.thumbnail)).find(Boolean) || null }));
}
function todayPool() {
  const [m, d] = monthDay();
  const live = wiki.key === m + d ? wiki.items : [];
  const exact = Q.dated.filter((e) => e.md === `${m}-${d}`).map((e) => ({ ...e, label: 'On this day' }));
  const month = Q.dated.filter((e) => e.md.startsWith(m + '-') && e.md !== `${m}-${d}`).map((e) => ({ ...e, label: 'This month, back then' }));
  return { first: live.concat(exact), month, backup: Q.dated.filter((e) => !e.md.startsWith(m)).map((e) => ({ ...e, label: 'Back in the day' })) };
}
function pickQuestion(cat) {
  const min = oldest() - OLDER_BY;
  const ok = (q) => q.year >= min && q.year <= NOW;
  const isNew = (q) => !used.has(q.full);
  const pools = cat === 'today' ? Object.values(todayPool()) : [Q[cat]];
  let list = [];
  for (const p of pools) { list = p.filter((q) => ok(q) && isNew(q)); if (list.length) break; }
  if (!list.length) list = pools.flat().filter(ok);
  if (!list.length) list = pools.flat().sort((a, b) => b.year - a.year).slice(0, 8);
  const clues = list.filter((q) => q.clue && PIC[q.page]);
  if (clues.length && randomInt(100) < PICTURE_CLUES * 100) list = clues;
  const q = list[randomInt(list.length)], pic = PIC[q.page];
  used.add(q.full);
  return { full: q.full, year: q.year, label: q.label, text: pic && q.clue ? q.clue : q.full, img: pic ? pic.url : q.img, file: pic ? pic.file : null };
}

function startGame() {
  if (!g.players.length || !['lobby', 'over'].includes(g.phase)) return;
  g.players.forEach((p) => { p.pos = 0; p.guess = null; });
  g.winners = null; g.turn = randomInt(g.players.length); g.round = 0;
  loadToday();
  toCategory();
}
function toCategory() {
  g.phase = 'category'; g.round++; g.q = null; g.results = null; g.category = null;
  g.players.forEach((p) => { p.guess = null; });
  wait(TIMES.category, () => choose(CAT_IDS[randomInt(CAT_IDS.length)]));
  push();
}
function choose(cat) {
  g.category = cat; const q = g.q = pickQuestion(cat); g.phase = 'guess';
  if (q.img) pictureCredit(q.file).then((c) => { q.credit = c; if (g.q === q && g.phase === 'reveal') push(); });
  wait(TIMES.guess, reveal);
  push();
}
// The picture didn't load: ask the question in words instead.
function pictureFailed(url) {
  if (!g.q || g.q.img !== url) return;
  g.q.img = null; g.q.text = g.q.full; push();
}
function reveal() {
  const n = SPACES, off = (p) => (p.guess == null ? null : Math.abs(p.guess - g.q.year));
  const guessed = g.players.filter((p) => p.guess != null), closest = guessed.length > 1 ? Math.min(...guessed.map(off)) : -1;
  g.results = g.players.map((p) => ({ id: p.id, guess: p.guess, diff: off(p), call: p.call, hit: p.guess != null && off(p) <= CALLS[p.call].within, notes: [], route: [p.pos] }));
  // Pieces move one player at a time, starting with whoever picked the category
  const order = g.players.map((_, i) => g.players[(g.turn + i) % g.players.length]), res = (p) => g.results.find((r) => r.id === p.id);
  g.moves = []; // the order things happen, for the board to act out
  const go = (p, by, kind) => { const from = p.pos; p.pos = Math.max(0, Math.min(n, p.pos + by)); if (p.pos === from) return false; res(p).route.push(p.pos); g.moves.push({ id: p.id, kind, from, to: p.pos }); return true; };
  order.forEach((p) => {
    const r = res(p); if (r.guess == null) return;
    const c = CALLS[r.call], base = r.hit ? c.win : c.lose, bonus = r.diff === closest ? CLOSEST_BONUS : 0;
    r.notes.push(`${c.name} ${signed(base)}`); if (bonus) r.notes.push(`Closest ${signed(bonus)}`);
    if (!go(p, base + bonus, 'move')) return;
    if (WARP.includes(p.pos)) { r.notes.push(`Time Warp ${signed(JUMP)}`); go(p, JUMP, 'warp'); }
    else if (REWIND.includes(p.pos)) { r.notes.push(`Rewind ${signed(-JUMP)}`); go(p, -JUMP, 'rewind'); }
    if (p.pos > 0 && p.pos < n) g.players.forEach((o) => { if (o !== p && o.pos === p.pos && go(o, -BUMP, 'bump')) res(o).notes.push(`Bumped by ${p.name} ${signed(-BUMP)}`); });
  });
  g.results.forEach((r) => { r.move = r.route[r.route.length - 1] - r.route[0]; });
  g.phase = 'reveal';
  const home = g.players.filter((p) => p.pos >= n);
  if (home.length) {
    const diffOf = (p) => g.results.find((r) => r.id === p.id).diff ?? 999;
    const best = Math.min(...home.map(diffOf));
    g.winners = home.filter((p) => diffOf(p) === best).map((p) => p.id);
  }
  wait(TIMES.reveal + revealMs() / 1000, next);
  push();
}
const revealMs = () => PACE.start + PACE.cheer + (g.moves || []).reduce((t, m) => t + moveMs(m), 0) * paceOf(g.players.length);
function next() {
  if (g.winners) { g.phase = 'over'; wait(0); push(); return; }
  g.turn = (g.turn + 1) % g.players.length;
  toCategory();
}

const actions = {
  join(b) {
    if (g.phase !== 'lobby') throw 'A game is already going. Join the next one.';
    const name = String(b.name || '').trim().slice(0, 14);
    const born = Number(b.born);
    if (!name) throw 'Type your name first.';
    if (!Number.isInteger(born) || born < 1900 || born > NOW - 4) throw `Enter a birth year from 1900 to ${NOW - 4}.`;
    if (!PIECES.includes(b.piece)) throw 'Pick a piece.';
    if (g.players.some((p) => p.piece === b.piece)) throw 'Someone just grabbed that piece. Pick another.';
    const p = { id: secret(8), token: secret(24), name, born, piece: b.piece, pos: 0, guess: null };
    g.players.push(p); push();
    return { id: p.id, token: p.token };
  },
  start() { startGame(); },
  category(b) {
    const p = me(b);
    if (g.phase !== 'category' || g.players[g.turn] !== p) throw 'It is not your turn to pick.';
    if (!CAT_IDS.includes(b.category)) throw 'Pick a category.';
    choose(b.category);
  },
  guess(b) {
    const p = me(b); const y = Number(b.year);
    if (g.phase !== 'guess') throw 'Time is up for this one.';
    if (!Number.isInteger(y) || y < 1000 || y > NOW) throw `Enter a year up to ${NOW}.`;
    p.guess = y; p.call = Object.hasOwn(CALLS, b.call) ? b.call : 'safe';
    if (g.players.every((x) => x.guess != null)) reveal(); else push();
  },
  next() { if (g.phase === 'reveal') next(); },
  reset() { clearTimeout(timer); timer = null; g = fresh(); used = new Set(); push(); },
};
function me(b) {
  const p = g.players.find((x) => x.token === b.token);
  if (!p) throw 'You are not in this game yet.';
  return p;
}

// ---- Saving, so refreshing the board does not lose the game ----------------
function save() { try { sessionStorage.setItem('yy-board', JSON.stringify({ room, g, used: [...used] })); } catch {} }
function restore() {
  try {
    const o = JSON.parse(sessionStorage.getItem('yy-board')); if (!o) return;
    room = o.room; g = o.g; used = new Set(o.used);
    if (g.phase === 'category') wait(TIMES.category, () => choose(CAT_IDS[randomInt(CAT_IDS.length)]));
    if (g.phase === 'guess') wait(TIMES.guess, reveal);
    if (g.phase === 'reveal') wait(TIMES.reveal, next);
  } catch {}
}

// ---- Room -------------------------------------------------------------------
const PHONE_MAY = ['join', 'start', 'category', 'guess'];
function openRoom(tries = 0) {
  room = room || secret(4);
  const u = new URL('play.html', location.href); u.searchParams.set('room', room);
  const sig = new URLSearchParams(location.search).get('signal'); if (sig) u.searchParams.set('signal', sig);
  joinUrl = u.href;
  const p = hostPeer = new Peer(PEER_PREFIX + room, PEER_OPTS);
  p.on('open', () => { roomStatus(''); push(); });
  p.on('connection', (c) => {
    c.on('open', () => { roomStatus(''); links.push(c); c.send({ state: view() }); });
    c.on('data', (m) => {
      if (!m || !PHONE_MAY.includes(m.name)) return;
      try { c.send({ re: m.id, ok: actions[m.name](m.body || {}) || true }); }
      catch (e) { if (typeof e !== 'string') console.error(e); c.send({ re: m.id, error: typeof e === 'string' ? e : 'Something went wrong. Try again.' }); }
    });
    const gone = () => { links = links.filter((x) => x !== c); };
    c.on('close', gone); c.on('error', gone);
  });
  p.on('disconnected', () => { if (!p.destroyed) setTimeout(() => { if (!p.destroyed && p.disconnected) p.reconnect(); }, 2000); });
  p.on('error', (e) => {
    console.log('Connection:', e.type, e.message);
    if (e.type === 'unavailable-id') {
      p.destroy();
      // After a refresh the old code can stay reserved for a moment. With no players, just take a new code.
      if (!g.players.length) room = null;
      roomStatus('Reopening the room…'); setTimeout(() => openRoom(tries + 1), 2500);
    } else if (['network', 'server-error', 'socket-error', 'socket-closed', 'ssl-unavailable'].includes(e.type)) {
      roomStatus("Can't reach the connection service. Check the internet, then refresh this page.");
    }
  });
}
let roomStatus = () => {};
function startHost(cb, statusCb) {
  onState = cb; roomStatus = statusCb; restore(); openRoom(); loadToday(); loadPictures().then(push); push();
  setInterval(() => links.forEach((c) => { if (c.open) c.send({ hi: 1 }); }), 4000);
}
async function act(name, body = {}) { return actions[name](body); }
