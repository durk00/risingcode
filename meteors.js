// SHOOTING STARS (V159, Nov 29, 2026): now and then a meteor crosses the Winter scene's night sky,
// a quick, thin streak and nothing more. William asked for them on Nov 28.
//
// When: only on a clear night. The NOAA words have to say clear, with nothing falling, no fog, and
// the sky dark enough for stars. Partly cloudy, cloudy, rain, snow, fog, daylight and "Loading" all
// mean none. On an ordinary clear night they're rare, about one every three nights' worth of dark
// (SPORADIC_PER_HOUR below).
//
// The calendar: the year's meteor showers are built in (SHOWERS below, dates from the International
// Meteor Organization's 2026/2027 calendar). While a shower is active its meteors are added on top of
// the ordinary ones, rising toward its peak night and falling away after it, in proportion to how
// strong it is (its ZHR, the count a watcher would see under a perfect sky). So the Geminids in mid
// December and the Perseids in mid August bring the most, about one every two or three hours at their
// peaks; the Lyrids or the Leonids add a little. A shower only counts while its radiant (the spot in
// the sky its meteors come from) is above the horizon, and counts more the higher it is, the way the
// real ones do: the Perseids pick up after midnight, the Geminids are good from mid evening. A shower's
// meteors fly away from its radiant, so on a Geminid night they all point back toward Gemini. A bright
// moon high in the sky hides some of them, as it does outside.
//
// The house: winter.js hands over the house's outline (roof, chimney and walls, with a margin around
// it), and a streak never draws inside it.
//
// Preview: ?meteors=often sends one every few seconds (still clear nights only, so add
// ?wx=sunny&time=night), and ?meteordate=2026-12-14T02:00 makes the calendar act as if it were that
// moment (which showers are on and where their radiants are). Meteors.rate(date) gives the rate.
(() => {
  const D = Math.PI / 180, DAY = 864e5;
  const q = location.search;
  const OFTEN = /[?&]meteors=often\b/.test(q);
  const dateParam = (q.match(/[?&]meteordate=([\dT:-]+)/) || [])[1];
  const fakeAt = dateParam ? Date.parse(dateParam) : NaN;
  const offset = isNaN(fakeAt) ? 0 : fakeAt - Date.now();          // the preview date moves with the clock
  const nowMs = () => Date.now() + offset;

  const SPORADIC_PER_HOUR = 1 / 30;     // ordinary meteors on a clear, dark, moonless night
  const SPORADIC_ZHR = 10;              // a shower of this ZHR doubles that

  // name, peak (month, day, hour UTC), active days before and after the peak, ZHR, how fast it falls
  // off before and after the peak (powers of ten per day), radiant (right ascension, declination, in
  // degrees), speed (km/s). Peaks and active dates: IMO 2026/2027 calendar; the peak hour is the early
  // morning of the peak night in Pennsylvania. Fall-offs, radiants and speeds are rounded.
  const SHOWERS = [
    ['Quadrantids',             1,  4,  8,  7,  8, 110, 2.5, 2.5,  230, 49, 41],
    ['Lyrids',                  4, 22,  8,  8,  8,  18, 0.22, 0.22, 271, 34, 49],
    ['Eta Aquariids',           5,  6,  8, 17, 22,  50, 0.08, 0.08, 338, -1, 66],
    ['Southern Delta Aquariids', 7, 31,  8, 19, 23,  25, 0.09, 0.09, 340, -16, 41],
    ['Alpha Capricornids',      7, 31,  8, 28, 15,   5, 0.03, 0.03, 307, -10, 23],
    ['Perseids',                8, 13,  8, 27, 11, 100, 0.20, 0.40,  48, 58, 59],
    ['Draconids',              10,  9,  0,  3,  1,  10, 1.0, 1.0,   262, 54, 20],
    ['Orionids',               10, 22,  8, 20, 16,  20, 0.12, 0.12,  95, 16, 66],
    ['Southern Taurids',       11,  5,  8, 46, 15,   5, 0.03, 0.03,  52, 15, 27],
    ['Northern Taurids',       11, 12,  8, 23, 28,   5, 0.03, 0.03,  58, 22, 29],
    ['Leonids',                11, 17,  8, 11, 13,  15, 0.39, 0.39, 152, 22, 71],
    ['Geminids',               12, 14,  8, 10,  3, 150, 0.39, 0.81, 112, 33, 35],
    ['Ursids',                 12, 22,  8,  5,  4,  10, 0.6, 0.6,   217, 76, 33],
  ].map(([name, mo, d, h, before, after, zhr, rise, fall, ra, dec, v]) => ({ name, mo, d, h, before, after, zhr, rise, fall, ra, dec, v }));

  // How strong a shower is at moment t (its ZHR then), 0 outside its active dates.
  function zhrAt(s, t) {
    const y = new Date(t).getUTCFullYear();
    let best = 0;
    for (const yy of [y - 1, y, y + 1]) {                               // the Quadrantids start the December before
      const dd = (t - Date.UTC(yy, s.mo - 1, s.d, s.h)) / DAY;
      if (dd < -s.before || dd > s.after) continue;
      best = Math.max(best, s.zhr * Math.pow(10, -(dd < 0 ? s.rise : s.fall) * Math.abs(dd)));
    }
    return best;
  }
  // Where a radiant is in the sky (degrees; azimuth from north, clockwise), same formula as skypath.js.
  function horizon(ra, dec, t, lat, lon) {
    const d = t / DAY - 10957.5, lst = (280.46061837 + 360.98564736629 * d + lon) * D;
    const H = lst - ra * D, phi = lat * D, de = dec * D;
    const alt = Math.asin(Math.sin(phi) * Math.sin(de) + Math.cos(phi) * Math.cos(de) * Math.cos(H));
    const az = Math.atan2(-Math.cos(de) * Math.sin(H), Math.sin(de) * Math.cos(phi) - Math.cos(de) * Math.cos(H) * Math.sin(phi));
    return { alt: alt / D, az: ((az / D) + 360) % 360 };
  }
  // A bright moon high up hides up to half of them.
  function moonFactor(t, lat, lon) {
    if (!window.SkyPath) return 1;
    const m = SkyPath.moon(t, lat, lon);
    if (m.alt <= 0) return 1;
    const age = (((t - Date.UTC(2000, 0, 6, 18, 14)) / DAY) % 29.530588853 + 29.530588853) % 29.530588853;
    const lit = (1 - Math.cos(age / 29.530588853 * 2 * Math.PI)) / 2;
    return 1 - 0.5 * lit * Math.sin(m.alt * D);
  }
  // Meteors per hour at moment t, as seen under a clear dark sky, and what makes them up.
  function rate(t = nowMs(), lat = 40.8473, lon = -77.6858) {
    t = +t;
    const moon = moonFactor(t, lat, lon), parts = [];
    let total = SPORADIC_PER_HOUR;
    for (const s of SHOWERS) {
      const z = zhrAt(s, t);
      if (z <= 0) continue;
      const r = horizon(s.ra, s.dec, t, lat, lon);
      const perHour = r.alt > 0 ? SPORADIC_PER_HOUR * z * Math.sin(r.alt * D) / SPORADIC_ZHR : 0;
      total += perHour;
      parts.push({ name: s.name, zhr: +z.toFixed(1), radiantAlt: +r.alt.toFixed(1), radiantAz: +r.az.toFixed(1), perHour: perHour * moon, shower: s });
    }
    return { perHour: total * moon, sporadic: SPORADIC_PER_HOUR * moon, moon: +moon.toFixed(2), parts };
  }

  let live = [], last = 0, count = 0, wantOne = false;

  // A new streak. Shower meteors fly straight away from the radiant's place on the screen (and the
  // nearer a meteor starts to the radiant, the shorter it looks); the ordinary ones go any way, mostly
  // downward.
  function spawn(e, t) {
    const r = rate(t, e.lat, e.lon);
    let pick = null, roll = Math.random() * r.perHour;
    for (const p of r.parts) { if (roll < p.perHour) { pick = p; break; } roll -= p.perHour; }
    const { W, H } = e, U = Math.min(W, H);
    let x0, y0, ang, len = U * (0.1 + Math.random() * 0.1), v = 25 + Math.random() * 40;
    for (let tries = 0; tries < 12; tries++) {
      x0 = W * (0.05 + Math.random() * 0.9); y0 = H * (0.04 + Math.random() * 0.4);
      if (!e.inside || !e.inside(x0, y0)) break;
    }
    if (pick && e.place) {
      const rp = e.place({ alt: pick.radiantAlt, az: pick.radiantAz });
      const dx = x0 - rp.x, dy = y0 - rp.y, dist = Math.hypot(dx, dy) || 1;
      ang = Math.atan2(dy, dx);
      len *= Math.max(0.35, Math.min(1, dist / (U * 0.45)));
      v = pick.shower.v;
    } else {
      const down = (20 + Math.random() * 50) * D;
      ang = Math.random() < 0.5 ? down : Math.PI - down;
      if (Math.random() < 0.15) ang = -ang;                              // now and then one climbs
    }
    const bright = Math.random() < 0.06;                                  // the odd brighter one
    if (bright) len *= 1.3;
    live.push({
      x0, y0, dx: Math.cos(ang) * len, dy: Math.sin(ang) * len,
      life: Math.max(0.35, 1.0 - (v - 20) / 60 * 0.55) * 1000 * (bright ? 1.2 : 1),   // faster meteors are quicker
      born: performance.now(), w: bright ? 1.6 : 0.9 + Math.random() * 0.4, a: bright ? 0.95 : 0.55 + Math.random() * 0.3,
      name: pick ? pick.name : 'sporadic',
    });
    count++;
  }

  // e: { W, H, light, cover, clearSky, lat, lon, place(p) -> {x, y}, outline: [[x, y], ...] (the
  // house and its margin), inside(x, y) }
  function draw(ctx, e) {
    const now = performance.now(), dt = Math.min(1000, last ? now - last : 0); last = now;
    const dark = e.light < 0.3 && e.cover < 0.03 && e.clearSky;
    if (!dark) { live = []; wantOne = false; return; }
    const perHour = OFTEN ? 900 : rate(nowMs(), e.lat, e.lon).perHour;  // often: one every four seconds or so
    if (wantOne || Math.random() < 1 - Math.exp(-perHour * dt / 3600e3)) { wantOne = false; spawn(e, nowMs()); }
    if (!live.length) return;
    const vis = (1 - e.light / 0.3) * Math.max(0, 1 - e.cover * 30);
    ctx.save();
    try {
    if (e.outline && e.outline.length) {                                   // everything but the house
      ctx.beginPath(); ctx.rect(0, 0, e.W, e.H);
      ctx.moveTo(e.outline[0][0], e.outline[0][1]);
      for (let i = 1; i < e.outline.length; i++) ctx.lineTo(e.outline[i][0], e.outline[i][1]);
      ctx.closePath(); ctx.clip('evenodd');
    }
    ctx.lineCap = 'round';
    live = live.filter(m => {
      const u = Math.max(0, (now - m.born) / m.life);
      if (u >= 1) return false;
      const head = Math.min(1, u * 1.15), tail = Math.max(0, head - 0.45);
      const hx = m.x0 + m.dx * head, hy = m.y0 + m.dy * head, tx = m.x0 + m.dx * tail, ty = m.y0 + m.dy * tail;
      const a = Math.max(0, Math.min(1, m.a * vis * Math.pow(Math.sin(Math.PI * u), 0.6))) || 0;
      const g = ctx.createLinearGradient(tx, ty, hx, hy);
      g.addColorStop(0, 'rgba(233,241,255,0)'); g.addColorStop(1, `rgba(244,248,255,${a.toFixed(3)})`);
      ctx.strokeStyle = g; ctx.lineWidth = m.w;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
      return true;
    });
    } finally { ctx.restore(); }
  }

  window.Meteors = {
    draw, rate, showers: SHOWERS.map(s => s.name),
    one() { wantOne = true; },                                             // for checking: the next clear-night frame sends one
    get count() { return count; }, get live() { return live.length; },
    streaks: () => live.map(m => ({ x0: m.x0, y0: m.y0, x1: m.x0 + m.dx, y1: m.y0 + m.dy, name: m.name })),
  };
})();
