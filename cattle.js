// BULLS (Dec 2, 2026, V178): a pasture in front of the solar panels, its fence running off the left
// edge of the picture the way the horses' paddock runs off the right. Two or three beef bulls have
// the run of it: a black Angus, a red Hereford with the white face, sometimes a red one. Most of the
// pasture is out of sight to the left, so who's in view is random, and they wander in and out
// slowly, grazing with their heads down, now and then lifting a head to look around. Stocky and
// heavy: a big crest of muscle over the shoulders, short legs, a broad head with short horns, a
// loose dewlap under the throat, a tail with a tuft. Same herd all day; a new pick each day.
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

  function lay(env, L) {
    const S = L.S, a = L.arr;
    const p = { x0: -S * 3.2, x1: a.x1 + a.pw * 0.6 };
    p.base = a.base + env.H * 0.085; p.h = S * 0.2; p.view0 = -S * 0.6;
    return p;
  }
  function pick(env, p) {
    const r = daySeed(env.now), n = 2 + (r() < 0.45 ? 1 : 0), list = [];
    const order = r() < 0.5 ? [0, 1, 2] : [1, 0, 2];
    for (let i = 0; i < n; i++) {
      const b = BREEDS[order[i]];
      const x = preview ? p.x1 * (0.82 - 0.36 * i) : p.x0 + (p.x1 - p.x0) * r();
      list.push({ x, dir: r() < 0.5 ? 1 : -1, coat: b.coat, face: b.face, next: 0, head: 0, headTo: 0, headNext: 0, to: undefined, tail: r() * 6 });
    }
    return list;
  }

  function drawBull(ctx, a, y, s, light, t) {
    ctx.save(); ctx.translate(a.x, y); ctx.scale(a.dir, 1);
    const col = shade(a.coat, light), dark = shade(a.coat, light * 0.7);
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
    // Legs: short and thick.
    ctx.lineWidth = s * 0.1;
    for (const lx of [-0.36, -0.24, 0.24, 0.36]) { ctx.beginPath(); ctx.moveTo(lx * s, -s * 0.42); ctx.lineTo(lx * s, -s * 0.02); ctx.stroke(); }
    ctx.fillStyle = shade('#1a1512', light); for (const lx of [-0.36, -0.24, 0.24, 0.36]) ctx.fillRect(lx * s - s * 0.05, -s * 0.04, s * 0.1, s * 0.04);   // hooves
    ctx.fillStyle = col;
    // Barrel: deep and long.
    ctx.beginPath(); ctx.ellipse(-s * 0.02, -s * 0.56, s * 0.5, s * 0.22, 0, 0, 6.3); ctx.fill();
    // The crest of muscle over the shoulders, the bull's mark.
    ctx.beginPath(); ctx.ellipse(s * 0.26, -s * 0.66, s * 0.26, s * 0.2, -0.25, 0, 6.3); ctx.fill();
    // Head: grazing (down) most of the time, up now and then. a.head 0 down, 1 up, eased.
    const u = a.head * a.head * (3 - 2 * a.head);
    const hx = s * 0.6, hy = -s * (0.14 + 0.5 * u);
    ctx.lineWidth = s * 0.24; ctx.beginPath(); ctx.moveTo(s * 0.36, -s * 0.6); ctx.lineTo(hx - s * 0.04, hy - s * 0.04); ctx.stroke();   // short, thick neck
    // Dewlap: the loose skin hanging under the throat.
    ctx.beginPath(); ctx.moveTo(s * 0.34, -s * 0.48); ctx.quadraticCurveTo(s * 0.44, -s * 0.3 + s * 0.16 * (1 - u), hx - s * 0.06, hy + s * 0.06); ctx.lineTo(hx - s * 0.1, hy - s * 0.04); ctx.closePath(); ctx.fill();
    // Broad head and muzzle.
    ctx.fillStyle = a.face ? shade(a.face, light) : col;
    ctx.beginPath(); ctx.ellipse(hx + s * 0.04, hy + s * 0.02, s * 0.15, s * 0.11, 1.0 - 0.8 * u, 0, 6.3); ctx.fill();
    ctx.fillStyle = shade(a.face ? '#c9b8a6' : '#2a2421', light); ctx.beginPath(); ctx.ellipse(hx + s * 0.12, hy + s * (0.1 - 0.06 * u), s * 0.06, s * 0.05, 0, 0, 6.3); ctx.fill();   // muzzle
    // Short horns, curving out and up, pale with dark tips.
    ctx.strokeStyle = shade('#d9cdb4', light); ctx.lineWidth = Math.max(1, s * 0.035);
    const tx = hx - s * 0.06, ty = hy - s * 0.09;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx - s * 0.1, ty - s * 0.02, tx - s * 0.1, ty - s * 0.09); ctx.stroke();
    // Ear.
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(tx - s * 0.02, ty + s * 0.04, s * 0.06, s * 0.025, -0.4, 0, 6.3); ctx.fill();
    // Tail: down from the tailhead, with a dark tuft, swishing a little.
    const sw = Math.sin(t / 40 + a.tail) * s * 0.04;
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * 0.035);
    ctx.beginPath(); ctx.moveTo(-s * 0.5, -s * 0.66); ctx.quadraticCurveTo(-s * 0.58, -s * 0.48, -s * 0.55 + sw, -s * 0.26); ctx.stroke();
    ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(-s * 0.55 + sw, -s * 0.22, s * 0.035, s * 0.06, 0, 0, 6.3); ctx.fill();
    ctx.restore();
  }

  function draw(ctx, env, L, dt) {
    const p = lay(env, L), light = env.light, S = L.S, t = env.t;
    const dayKey = env.now.toDateString();
    if (!herd || herdDay !== dayKey) { herd = pick(env, p); herdDay = dayKey; }
    const rail = (yy) => { ctx.fillStyle = shade('#7a5a3e', light); ctx.fillRect(Math.max(-20, p.x0), yy, p.x1 - Math.max(-20, p.x0), Math.max(2, S * 0.035)); };
    rail(p.base - p.h * 1.05);                                                     // back rail
    const nowMs = +env.now;
    for (const a of herd) {
      if (nowMs > a.next) {                                                        // a slow wander now and then
        a.next = nowMs + rnd(40, 200) * 1000;
        a.to = preview ? Math.max(S * 0.6, Math.min(p.x1 - S * 0.6, a.x + rnd(-1, 1) * S)) : p.x0 + S * 0.5 + (p.x1 - p.x0 - S) * Math.random();
      }
      if (a.to !== undefined) { const step = 0.1 * dt * 60; if (Math.abs(a.to - a.x) > step) { a.dir = a.to > a.x ? 1 : -1; a.x += a.dir * step; } }
      if (a.x < -S) continue;                                                      // out of sight down the pasture
      if (nowMs >= a.headNext) {                                                   // head down 30-120 s, up 5-15 s
        if (a.headTo === 0) { a.headTo = 1; a.headNext = nowMs + rnd(5, 15) * 1000 + 3000; }
        else { a.headTo = 0; a.headNext = nowMs + rnd(30, 120) * 1000 + 4000; }
      }
      a.head = a.headTo ? Math.min(1, a.head + dt / 3) : Math.max(0, a.head - dt / 4);
      drawBull(ctx, a, p.base - p.h * 0.05, S * 0.46, light, t);
    }
    rail(p.base - p.h * 1.08); rail(p.base - p.h * 0.7); rail(p.base - p.h * 0.32);   // front rails, three high
    ctx.fillStyle = shade('#5e4430', light);
    const step = Math.max(S * 0.55, 30);
    for (let x = p.x1 - Math.max(3, S * 0.05); x > -40; x -= step) ctx.fillRect(x, p.base - p.h * 1.15, Math.max(3, S * 0.05), p.h * 1.15);
  }
  window.Cattle = { draw, debug: () => (herd || []).map(a => ({ x: Math.round(a.x), coat: a.coat, head: +a.head.toFixed(2) })) };
})();
