// Connects phones straight to the board's browser (WebRTC, via PeerJS).
const PEER_PREFIX = 'retrospect-game-';
// Add ?signal=host:port to test with your own local PeerJS server.
const PEER_OPTS = (() => {
  const s = new URLSearchParams(location.search).get('signal'); if (!s) return {};
  const [host, port] = s.split(':'); return { host, port: Number(port), path: '/', secure: false, config: { iceServers: [] } };
})();

// Finds which pictures exist in art/, so files can be added without editing code.
let artReady = false;
async function findArt() {
  const names = [...Object.keys(PIECE_NAMES).map((p) => `piece-${p}.png`), ...Object.keys(CATS).map((c) => `cat-${c}.png`), 'board-background.png', 'board-logo.webp', 'board-logo.png', 'board-collage.jpg', 'board-collage.png'];
  const ok = await Promise.all(names.map((n) => fetch(`art/${n}`, { method: 'HEAD' }).then((r) => r.ok, () => false)));
  ART = names.filter((_, i) => ok[i]); artReady = true;
}

// Phone side
function joinRoom(room, { onState, onStatus }) {
  let peer, conn, n = 0, waiting = {}, retry, beat, last = 0, tries = 0;
  function drop(msg) {
    clearInterval(beat); clearTimeout(retry);
    Object.values(waiting).forEach((w) => w.no(new Error('The connection dropped. Try again.'))); waiting = {};
    if (peer) { const p = peer; peer = conn = null; p.destroy(); }
    onStatus(msg || 'Reconnecting to the board…');
    retry = setTimeout(open, Math.min(8000, 1200 * ++tries));
  }
  function open() {
    clearTimeout(retry);
    const p = peer = new Peer(PEER_OPTS);
    const stuck = setTimeout(() => { if (p === peer) drop("Still trying to reach the board. Being on the same Wi-Fi as the board usually helps."); }, 15000);
    p.on('open', () => {
      if (p !== peer) return;
      const c = conn = p.connect(PEER_PREFIX + room, { reliable: true });
      c.on('open', () => { clearTimeout(stuck); tries = 0; last = Date.now(); onStatus(''); beat = setInterval(() => { if (Date.now() - last > 12000) drop(); }, 3000); });
      c.on('data', (m) => {
        last = Date.now();
        if (m.state) { m.state.endsAt = Date.now() + m.state.remaining; onState(m.state); }
        if (m.re) { const w = waiting[m.re]; delete waiting[m.re]; if (w) m.error ? w.no(new Error(m.error)) : w.yes(m.ok); }
      });
      c.on('close', () => { clearTimeout(stuck); if (p === peer) drop(); });
    });
    p.on('error', (e) => { clearTimeout(stuck); if (p === peer) drop(e.type === 'peer-unavailable' ? `Can't find game ${room}. Check the code on the big screen, and keep that page open.` : null); });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 9000) drop(); });
  open();
  return (name, body) => new Promise((yes, no) => {
    if (!conn || !conn.open) return no(new Error('Not connected yet. Give it a moment.'));
    waiting[++n] = { yes, no }; conn.send({ id: n, name, body });
  });
}
