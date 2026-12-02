// BULLS, A COW AND HER CALF (Dec 2, 2026, V178): a pasture in front of the solar panels, running off the left edge of the
// picture the way the horses' paddock runs off the right. William: bulls are kept in with electric wire,
// not a board fence, four strands, and fully closed in: a wire line between them and the panels, one
// along the front and one across the right end; only the far left, out of sight, is left open. Two or three beef bulls have
// the run of it: a black Angus, a red Hereford with the white face, sometimes a red one. Most of the
// pasture is out of sight to the left, so who's in view is random, and they wander in and out
// slowly, grazing with their heads down, now and then lifting a head to look around. Stocky and
// heavy: a big crest of muscle over the shoulders, short legs, a broad head with short horns, a
// loose dewlap under the throat, a tail with a tuft. Same herd all day; a new pick each day.
// What they eat follows the season (William): from late April through October they graze the pasture
// grass; from November into April the grass is done, so a round bale of hay sits in a steel ring feeder
// near the right end, and the bulls spend much of the day there, heads in the ring. The bale goes down
// over about a week and a fresh one replaces it.
// Drawn from homestead.js (after the panels, so the pasture is in front of them).
// Preview for checking: ?bulls brings them all into view now.
(() => {
  const preview = /[?&]bulls\b/.test(location.search);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const shade = (hex, light, floor = 0.22) => {
    const n = parseInt(hex.slice(1), 16), k = floor + (1 - floor) * light;
    return `rgb(${((n >> 16) & 255) * k | 0},${((n >> 8) & 255) * k | 0},${(n & 255) * k | 0})`;
  };
  function daySeed(d) { let h = 2166136261; for (const ch of ('bulls' + d.toDateString())) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); }
  const BREEDS = [
    { coat: '#1f1b19', face: null },          // black Angus
    { coat: '#7a3a22', face: '#e6dfd3' },     // Hereford: red, white face
    { coat: '#8a4e2c', face: null },          // red
  ];
  let herd = null, herdDay = '';
  // Hay season: the grass isn't growing (November through mid-April).
  const haySeason = (d) => { const m = d.getMonth(), day = d.getDate(); return m >= 10 || m <= 2 || (m === 3 && day < 20); };
  function drawFeeder(ctx, x, y, S, light, left) {
    const r = S * 0.2, bh = r * 1.1 * (0.35 + 0.65 * left);                        // the bale shrinks as it's eaten
    // The bale: tan hay, loose on top, inside the ring.
    ctx.fillStyle = shade('#b99a5c', light); ctx.beginPath(); ctx.ellipse(x, y - bh * 0.5, r * 0.92, bh * 0.55, 0, 0, 6.3); ctx.fill();
    ctx.strokeStyle = shade('#8f7442', light); ctx.lineWidth = Math.max(0.8, S * 0.008);
    for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * r * 0.3, y - bh * 0.15); ctx.lineTo(x + k * r * 0.28 + r * 0.05, y - bh * 0.95); ctx.stroke(); }
    // Scattered hay on the ground around it.
    ctx.fillStyle = shade('#a88a50', light); ctx.beginPath(); ctx.ellipse(x, y, r * 1.35, r * 0.18, 0, 0, 6.3); ctx.fill();
    // The steel ring feeder: a top and bottom rail with bars between.
    ctx.strokeStyle = shade('#4d5a52', light); ctx.lineWidth = Math.max(1.2, S * 0.018);
    const top = y - r * 0.95, bot = y - r * 0.15;
    ctx.beginPath(); ctx.moveTo(x - r, top); ctx.lineTo(x + r, top); ctx.moveTo(x - r, bot); ctx.lineTo(x + r, bot); ctx.stroke();
    ctx.lineWidth = Math.max(0.8, S * 0.01);
    for (let k = 0; k <= 8; k++) { const bx = x - r + (2 * r) * k / 8; ctx.beginPath(); ctx.moveTo(bx, top); ctx.lineTo(bx + r * 0.08, bot); ctx.stroke(); }
    ctx.lineWidth = Math.max(1.2, S * 0.018); ctx.beginPath(); ctx.moveTo(x - r, top); ctx.lineTo(x - r, y); ctx.moveTo(x + r, top); ctx.lineTo(x + r, y); ctx.stroke();   // legs
  }

  function lay(env, L) {
    const S = L.S, a = L.arr;
    const p = { x0: -S * 3.2, x1: a.x1 + a.pw * 0.6 };
    p.back = a.base + env.H * 0.012;           // the wire line between the bulls and the panels
    p.base = a.base + env.H * 0.09;            // the front wire line
    p.h = S * 0.24;                            // the wire's height (four strands)
    p.S = S;
    return p;
  }
  function pick(env, p) {
    const r = daySeed(env.now), n = 2 + (r() < 0.45 ? 1 : 0), list = [];
    const order = r() < 0.5 ? [0, 1, 2] : [1, 0, 2];
    for (let i = 0; i < n; i++) {
      const b = BREEDS[order[i]];
      const fxp = p.x1 - p.S * 0.9, x = preview ? [fxp - p.S * 0.62, fxp + p.S * 0.62, -p.S * 2][i] : p.x0 + (p.x1 - p.x0) * r();
      list.push({ x, depth: preview ? [0.4, 0.75, 0.5][i] : 0.25 + 0.6 * r(), dir: preview ? [1, -1, 1][i] : r() < 0.5 ? 1 : -1, coat: b.coat, face: b.face, next: 0, head: 0, headTo: 0, headNext: +env.now + (5 + 40 * r()) * 1000, to: undefined, tail: r() * 6 });
    }
    // V178 (William): a calf, black, brown and white. A calf means a mother, so a cow is in with them too:
    // a black baldy (black with a white face), no horns, smaller than the bulls, and her calf sticks close.
    const cx = preview ? p.x1 * 0.16 : p.x0 + (p.x1 - p.x0) * r();
    list.push({ kind: 'cow', x: cx, depth: preview ? 0.35 : 0.3 + 0.4 * r(), dir: preview ? -1 : r() < 0.5 ? 1 : -1, coat: '#1f1b19', face: '#e6dfd3', next: 0, head: 0, headTo: 0, headNext: +env.now + (5 + 40 * r()) * 1000, to: undefined, tail: r() * 6 });
    list.push({ kind: 'calf', x: cx + (preview ? p.S * 0.42 : 0), depth: 0, dir: 1, side: preview ? 1 : r() < 0.5 ? 1 : -1, head: 1, headTo: 1, headNext: +env.now + (5 + 20 * r()) * 1000, tail: r() * 6 });
    return list;
  }

  function drawBull(ctx, a, y, s, light, t, atRing) {
    ctx.save(); ctx.translate(a.x, y); ctx.scale(a.dir, 1);
    const col = shade(a.coat, light), dark = shade(a.coat, light * 0.7);
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
    // Legs: short and thick.
    ctx.lineWidth = s * 0.1;
    for (const lx of [-0.36, -0.24, 0.24, 0.36]) { ctx.beginPath(); ctx.moveTo(lx * s, -s * 0.36); ctx.lineTo(lx * s, -s * 0.02); ctx.stroke(); }
    ctx.fillStyle = shade('#1a1512', light); for (const lx of [-0.36, -0.24, 0.24, 0.36]) ctx.fillRect(lx * s - s * 0.05, -s * 0.04, s * 0.1, s * 0.04);   // hooves
    ctx.fillStyle = col;
    // Barrel: deep and long.
    ctx.beginPath(); ctx.ellipse(-s * 0.02, -s * 0.49, s * 0.52, s * 0.22, 0, 0, 6.3); ctx.fill();
    // The crest of muscle over the shoulders, the bull's mark.
    if (a.kind !== 'cow') { ctx.beginPath(); ctx.ellipse(s * 0.26, -s * 0.58, s * 0.26, s * 0.19, -0.25, 0, 6.3); ctx.fill(); }
    else { ctx.fillStyle = shade('#d9a99a', light); ctx.beginPath(); ctx.ellipse(-s * 0.24, -s * 0.31, s * 0.08, s * 0.05, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = col; }   // a cow: no crest; her udder
    // Head: grazing (down) most of the time, up now and then. a.head 0 down, 1 up, eased.
    const u = a.head * a.head * (3 - 2 * a.head);
    const hx = s * 0.6, hy = -s * ((atRing ? 0.3 : 0.13) + (atRing ? 0.25 : 0.42) * u);   // at the hay ring the head goes into the ring, not to the ground
    ctx.lineWidth = s * 0.24; ctx.beginPath(); ctx.moveTo(s * 0.36, -s * 0.52); ctx.lineTo(hx - s * 0.04, hy - s * 0.04); ctx.stroke();   // short, thick neck
    // Dewlap: the loose skin hanging under the throat (white on a Hereford, like the face and the brisket).
    if (a.face) { ctx.fillStyle = shade(a.face, light); ctx.beginPath(); ctx.ellipse(s * 0.38, -s * 0.38, s * 0.1, s * 0.12, 0.3, 0, 6.3); ctx.fill(); }   // white brisket
    ctx.beginPath(); ctx.moveTo(s * 0.34, -s * 0.42); ctx.quadraticCurveTo(s * 0.44, -s * 0.26 + s * 0.12 * (1 - u), hx - s * 0.06, hy + s * 0.06); ctx.lineTo(hx - s * 0.1, hy - s * 0.04); ctx.closePath(); ctx.fill();
    ctx.fillStyle = col;
    if (a.face) { ctx.strokeStyle = shade(a.face, light); ctx.lineWidth = s * 0.07; ctx.beginPath(); ctx.moveTo(s * 0.42, -s * 0.6); ctx.lineTo(hx - s * 0.06, hy - s * 0.1); ctx.stroke(); }   // Hereford: white along the top of the neck
    // Broad head and muzzle.
    ctx.fillStyle = a.face ? shade(a.face, light) : col;
    ctx.beginPath(); ctx.ellipse(hx + s * 0.04, hy + s * 0.02, s * 0.15, s * 0.11, 1.0 - 0.8 * u, 0, 6.3); ctx.fill();
    ctx.fillStyle = shade(a.face ? '#c9b8a6' : '#2a2421', light); ctx.beginPath(); ctx.ellipse(hx + s * 0.12, hy + s * (0.1 - 0.06 * u), s * 0.06, s * 0.05, 0, 0, 6.3); ctx.fill();   // muzzle
    // Short horns, curving out and up, pale with dark tips.
    ctx.strokeStyle = shade('#d9cdb4', light); ctx.lineWidth = Math.max(1, s * 0.035);
    const tx = hx - s * 0.06, ty = hy - s * 0.09;
    if (a.kind !== 'cow') { ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx - s * 0.1, ty - s * 0.02, tx - s * 0.1, ty - s * 0.09); ctx.stroke(); }   // the cow has none
    // Ear.
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(tx - s * 0.02, ty + s * 0.04, s * 0.06, s * 0.025, -0.4, 0, 6.3); ctx.fill();
    // Tail: down from the tailhead, with a dark tuft, swishing a little.
    const sw = Math.sin(t / 40 + a.tail) * s * 0.04;
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * 0.035);
    ctx.beginPath(); ctx.moveTo(-s * 0.52, -s * 0.58); ctx.quadraticCurveTo(-s * 0.6, -s * 0.42, -s * 0.57 + sw, -s * 0.22); ctx.stroke();
    ctx.fillStyle = a.face ? shade(a.face, light) : dark; ctx.beginPath(); ctx.ellipse(-s * 0.57 + sw, -s * 0.18, s * 0.035, s * 0.06, 0, 0, 6.3); ctx.fill();   // the switch (white on a Hereford)
    ctx.restore();
  }

  // The calf: black, with a white face and a brown patch over the back, on legs long for its size.
  function drawCalf(ctx, a, y, s, light, t) {
    ctx.save(); ctx.translate(a.x, y); ctx.scale(a.dir, 1);
    const col = shade('#211c1a', light), brown = shade('#8a4e2c', light), white = shade('#ebe5da', light);
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = s * 0.08;
    for (const lx of [-0.28, -0.18, 0.2, 0.3]) { ctx.beginPath(); ctx.moveTo(lx * s, -s * 0.48); ctx.lineTo(lx * s, -s * 0.02); ctx.stroke(); }
    ctx.strokeStyle = white; ctx.lineWidth = s * 0.085;
    for (const lx of [-0.28, 0.3]) { ctx.beginPath(); ctx.moveTo(lx * s, -s * 0.14); ctx.lineTo(lx * s, -s * 0.03); ctx.stroke(); }   // two white socks
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -s * 0.56, s * 0.38, s * 0.17, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = brown; ctx.beginPath(); ctx.ellipse(-s * 0.1, -s * 0.64, s * 0.2, s * 0.08, -0.1, 0, 6.3); ctx.fill();   // brown patch over the back
    const u = a.head * a.head * (3 - 2 * a.head), hx = s * 0.46, hy = -s * (0.3 + 0.42 * u);
    ctx.strokeStyle = col; ctx.lineWidth = s * 0.15; ctx.beginPath(); ctx.moveTo(s * 0.28, -s * 0.62); ctx.lineTo(hx - s * 0.04, hy); ctx.stroke();
    ctx.fillStyle = white; ctx.beginPath(); ctx.ellipse(hx + s * 0.04, hy + s * 0.02, s * 0.13, s * 0.1, 1.0 - 0.8 * u, 0, 6.3); ctx.fill();   // white face
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(hx - s * 0.06, hy - s * 0.05, s * 0.07, s * 0.03, -0.5, 0, 6.3); ctx.fill();   // ear
    ctx.fillStyle = shade('#c99a8e', light); ctx.beginPath(); ctx.ellipse(hx + s * 0.12, hy + s * (0.09 - 0.05 * u), s * 0.045, s * 0.035, 0, 0, 6.3); ctx.fill();   // pink nose
    const sw = Math.sin(t / 30 + a.tail) * s * 0.05;
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * 0.035);
    ctx.beginPath(); ctx.moveTo(-s * 0.38, -s * 0.62); ctx.quadraticCurveTo(-s * 0.46, -s * 0.48, -s * 0.44 + sw, -s * 0.36); ctx.stroke();
    ctx.restore();
  }
  function draw(ctx, env, L, dt) {
    const p = lay(env, L), light = env.light, S = L.S, t = env.t;
    const dayKey = env.now.toDateString();
    if (!herd || herdDay !== dayKey) { herd = pick(env, p); herdDay = dayKey; }
    // Electric wire: four strands on thin steel posts with white insulators, wooden posts at the corners.
    const strands = [0.22, 0.45, 0.68, 0.9];
    const wireLine = (y0, xa, xb) => {
      const step = Math.max(S * 0.7, 36), posts = [];
      for (let x = xb; x > xa - step; x -= step) posts.push(Math.max(xa, x));
      ctx.strokeStyle = shade('#b9bec4', light, 0.35); ctx.lineWidth = Math.max(0.8, S * 0.008);
      for (const f of strands) {                                                  // each strand sags a little between posts
        ctx.beginPath();
        for (let k = 0; k < posts.length; k++) { const x = posts[k], y = y0 - p.h * f;
          if (!k) ctx.moveTo(x, y); else { const px = posts[k - 1]; ctx.quadraticCurveTo((x + px) / 2, y + S * 0.012, x, y); } }
        ctx.stroke();
      }
      posts.forEach((x, k) => {
        const corner = k === 0;
        ctx.fillStyle = corner ? shade('#5e4430', light) : shade('#3c4440', light);
        const pw = corner ? Math.max(3, S * 0.05) : Math.max(1.5, S * 0.018);
        ctx.fillRect(x - pw / 2, y0 - p.h * 1.05, pw, p.h * 1.05);
        ctx.fillStyle = shade('#ece8df', light, 0.3);                                 // insulators
        for (const f of strands) ctx.fillRect(x - pw / 2 - 1, y0 - p.h * f - 1, pw + 2, Math.max(2, S * 0.014));
      });
    };
    wireLine(p.back, Math.max(-20, p.x0), p.x1);                                   // behind the bulls, in front of the panels
    const hay = haySeason(env.now), fx = p.x1 - S * 0.9, fy = p.back + (p.base - p.back) * 0.45;
    const baleLeft = 1 - ((Math.floor(+env.now / 864e5) % 7) + (env.now.getHours() / 24)) / 7;   // a fresh bale every 7 days
    if (hay) drawFeeder(ctx, fx, fy, S, light, baleLeft);
    const nowMs = +env.now;
    const cow = herd.find(a => a.kind === 'cow'), calf = herd.find(a => a.kind === 'calf');
    for (const a of herd) {
      if (a.kind === 'calf') continue;
      if (nowMs > a.next) {                                                        // a slow wander now and then
        a.next = nowMs + rnd(40, 200) * 1000;
        a.to = preview ? a.x
          : hay && Math.random() < 0.6 ? fx + (Math.random() < 0.5 ? -1 : 1) * S * rnd(0.45, 0.6)     // hay season: most of the time at the feeder
          : p.x0 + S * 0.5 + (p.x1 - p.x0 - S * 1.2) * Math.random();
        if (hay && Math.abs(a.to - fx) < S) a.depth = 0.45 + (a.to < fx ? -0.08 : 0.08);  // standing round the ring
      }
      if (a.to !== undefined) { const step = 0.1 * dt * 60; if (Math.abs(a.to - a.x) > step) { a.dir = a.to > a.x ? 1 : -1; a.x += a.dir * step; } }
      if (nowMs >= a.headNext) {                                                   // head down 30-120 s, up 5-15 s
        if (a.headTo === 0) { a.headTo = 1; a.headNext = nowMs + rnd(5, 15) * 1000 + 3000; }
        else { a.headTo = 0; a.headNext = nowMs + rnd(30, 120) * 1000 + 4000; }
      }
      a.head = a.headTo ? Math.min(1, a.head + dt / 3) : Math.max(0, a.head - dt / 4);
    }
    if (cow && calf) {                                                             // the calf stays close by its mother, on the near side
      const want = cow.x + calf.side * S * 0.42;
      const step = 0.14 * dt * 60; if (Math.abs(want - calf.x) > step) { calf.dir = want > calf.x ? 1 : -1; calf.x += calf.dir * step; } else calf.dir = cow.dir;
      calf.depth = Math.min(1, cow.depth + 0.16);
      if (nowMs >= calf.headNext) { calf.headTo = calf.headTo ? 0 : 1; calf.headNext = nowMs + (calf.headTo ? rnd(10, 30) : rnd(4, 12)) * 1000; }   // a calf looks around more than it grazes
      calf.head = calf.headTo ? Math.min(1, calf.head + dt / 2) : Math.max(0, calf.head - dt / 2.5);
    }
    for (const a of [...herd].sort((m, n) => m.depth - n.depth)) {                 // farther ones first
      if (a.x < -S) continue;                                                      // out of sight down the pasture
      const y = p.back + (p.base - p.back) * a.depth, sc = 0.86 + 0.14 * a.depth;
      if (a.kind === 'calf') drawCalf(ctx, a, y, S * 0.27 * sc, light, t);
      else drawBull(ctx, a, y, S * (a.kind === 'cow' ? 0.4 : 0.46) * sc, light, t, hay && Math.abs(a.x - fx) < S * 0.75);
    }
    wireLine(p.base, Math.max(-20, p.x0), p.x1);                                   // the front line
    // The right end, closing it in: a short run of wire from the back corner to the front corner.
    ctx.strokeStyle = shade('#b9bec4', light, 0.35); ctx.lineWidth = Math.max(0.8, S * 0.008);
    for (const f of strands) { ctx.beginPath(); ctx.moveTo(p.x1, p.back - p.h * f); ctx.lineTo(p.x1, p.base - p.h * f); ctx.stroke(); }
    { const pw = Math.max(3, S * 0.05); ctx.fillStyle = shade('#5e4430', light);   // the front corner post again, over the end wires
      ctx.fillRect(p.x1 - pw / 2, p.base - p.h * 1.05, pw, p.h * 1.05); }
  }
  window.Cattle = { draw, debug: () => (herd || []).map(a => ({ x: Math.round(a.x), coat: a.coat, head: +a.head.toFixed(2) })) };
})();
