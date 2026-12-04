// DEEP SKY (Dec 4, 2026, V182, William: "one more page after the kitchen ... like a deep sky
// telescope with what's over ... what I would be able to pull from my Seestar. Because not all
// galaxies, not all nebula are visible from my sky year round.")
//
// What's worth pointing the Seestar at tonight from where the iPad is (place.js; Happy Valley by
// default), worked out on the device from the clock and each object's place in the sky. No
// network, nothing to look up.
//   - The dark window: sun more than 18° below the horizon (astronomical night).
//   - TONIGHT: every catalog object that climbs at least 30° during those dark hours, best
//     first, with when it's highest, how high, and which way to face. "UP NOW" when it's
//     already 30° up and it's dark. A note when the moon is up and within 30° of it.
//     V185 (William, 5 AM: "M31 is invisible right now"): late in the night, a target that's
//     already set says "below the horizon now", or "low now" under 30°, so its card can't be
//     read as something to aim at.
//   - OUT OF SEASON: the ones that stay below 30° all night (they're up in daylight this time
//     of year), with the month they're back in the evening sky; and those that never get
//     high from this latitude at all.
//   - The round chart is the sky right now (in daylight, the sky when it gets dark), looking up: overhead in the middle, the horizon
//     around the edge, north at the top, east on the LEFT. Object types are told apart by
//     SHAPE (galaxy oval, nebula square, cluster dots, globular filled, planetary ring), not
//     by color, and anything below 30° is drawn faint.
// Positions are J2000, close enough for a picture and an altitude (a fraction of a degree).
(() => {
  const D = Math.PI / 180;
  const MIN_ALT = 30, LOW_ALT = 20, DARK_SUN = -18, NEAR_ZENITH = 80, MOON_NEAR = 30, CARDS = 12;
  // [id, common name, type, RA hours, Dec degrees, magnitude]
  // types: G galaxy, N nebula, S supernova remnant, P planetary nebula, O open cluster, C globular cluster
  // V184: how big each looks in the sky, in arcminutes (the long way), to frame its close-up picture.
  const SIZE = { M31: 190, M33: 70, M74: 10, M77: 7, 'NGC 891': 13, 'NGC 253': 27, M81: 27, M82: 11, 'NGC 2403': 22, M51: 11,
    M63: 13, M64: 10, M66: 40, M101: 29, M104: 9, M106: 19, M87: 8, 'NGC 4565': 16, 'NGC 7331': 11, M42: 85, M78: 8, 'IC 434': 60,
    'NGC 2237': 80, 'NGC 2264': 60, 'NGC 1499': 145, 'IC 1805': 150, 'IC 1848': 120, 'NGC 281': 35, 'NGC 7635': 15, 'NGC 7380': 25,
    'IC 1396': 170, 'NGC 7000': 120, 'IC 5070': 60, 'NGC 6888': 20, M8: 90, M20: 28, M16: 35, M17: 46, M1: 7, 'NGC 6960': 70,
    'NGC 6992': 75, M27: 8, M57: 1.4, M76: 2.7, M97: 3.4, 'NGC 7293': 16, 'NGC 2392': 0.8, 'NGC 6543': 0.5, M45: 110, 'NGC 869': 60,
    M44: 95, M35: 28, M37: 24, M52: 13, M11: 14, M13: 20, M92: 14, M3: 18, M5: 23, M15: 18, M2: 16, M22: 32 };
  const CAT = [
    ['M31', 'Andromeda Galaxy', 'G', 0.712, 41.27, 3.4], ['M33', 'Triangulum Galaxy', 'G', 1.565, 30.66, 5.7],
    ['M74', 'Phantom Galaxy', 'G', 1.612, 15.78, 9.4], ['M77', 'Cetus A', 'G', 2.712, -0.01, 8.9],
    ['NGC 891', 'Silver Sliver Galaxy', 'G', 2.377, 42.35, 10.0], ['NGC 253', 'Sculptor Galaxy', 'G', 0.793, -25.29, 7.1],
    ['M81', "Bode's Galaxy", 'G', 9.926, 69.07, 6.9], ['M82', 'Cigar Galaxy', 'G', 9.930, 69.68, 8.4],
    ['NGC 2403', 'Caldwell 7 Galaxy', 'G', 7.615, 65.60, 8.4], ['M51', 'Whirlpool Galaxy', 'G', 13.498, 47.20, 8.4],
    ['M63', 'Sunflower Galaxy', 'G', 13.264, 42.03, 8.6], ['M64', 'Black Eye Galaxy', 'G', 12.945, 21.68, 8.5],
    ['M66', 'Leo Triplet', 'G', 11.337, 12.99, 8.9], ['M101', 'Pinwheel Galaxy', 'G', 14.054, 54.35, 7.9],
    ['M104', 'Sombrero Galaxy', 'G', 12.667, -11.62, 8.0], ['M106', 'M106 Galaxy', 'G', 12.316, 47.30, 8.4],
    ['M87', 'Virgo A', 'G', 12.514, 12.39, 8.6], ['NGC 4565', 'Needle Galaxy', 'G', 12.605, 25.99, 9.6],
    ['NGC 7331', 'Deer Lick Galaxy', 'G', 22.618, 34.42, 9.5],
    ['M42', 'Orion Nebula', 'N', 5.588, -5.39, 4.0], ['M78', 'M78 Reflection Nebula', 'N', 5.778, 0.05, 8.3],
    ['IC 434', 'Horsehead & Flame', 'N', 5.682, -2.46, 7.3], ['NGC 2237', 'Rosette Nebula', 'N', 6.538, 5.05, 9.0],
    ['NGC 2264', 'Cone & Christmas Tree', 'N', 6.685, 9.88, 3.9], ['NGC 1499', 'California Nebula', 'N', 4.012, 36.62, 6.0],
    ['IC 1805', 'Heart Nebula', 'N', 2.557, 61.45, 6.5], ['IC 1848', 'Soul Nebula', 'N', 2.855, 60.42, 6.5],
    ['NGC 281', 'Pacman Nebula', 'N', 0.880, 56.62, 7.4], ['NGC 7635', 'Bubble Nebula', 'N', 23.345, 61.20, 10.0],
    ['NGC 7380', 'Wizard Nebula', 'N', 22.783, 58.13, 7.2], ['IC 1396', 'Elephant’s Trunk', 'N', 21.652, 57.50, 3.5],
    ['NGC 7000', 'North America Nebula', 'N', 20.988, 44.33, 4.0], ['IC 5070', 'Pelican Nebula', 'N', 20.847, 44.35, 8.0],
    ['NGC 6888', 'Crescent Nebula', 'N', 20.200, 38.35, 7.4], ['M8', 'Lagoon Nebula', 'N', 18.060, -24.38, 6.0],
    ['M20', 'Trifid Nebula', 'N', 18.040, -23.03, 6.3], ['M16', 'Eagle Nebula', 'N', 18.313, -13.82, 6.0],
    ['M17', 'Omega (Swan) Nebula', 'N', 18.347, -16.17, 6.0],
    ['M1', 'Crab Nebula', 'S', 5.575, 22.01, 8.4], ['NGC 6960', 'Western Veil', 'S', 20.762, 30.72, 7.0],
    ['NGC 6992', 'Eastern Veil', 'S', 20.940, 31.72, 7.0],
    ['M27', 'Dumbbell Nebula', 'P', 19.993, 22.72, 7.5], ['M57', 'Ring Nebula', 'P', 18.893, 33.03, 8.8],
    ['M76', 'Little Dumbbell', 'P', 1.707, 51.57, 10.1], ['M97', 'Owl Nebula', 'P', 11.247, 55.02, 9.9],
    ['NGC 7293', 'Helix Nebula', 'P', 22.493, -20.84, 7.3], ['NGC 2392', 'Eskimo Nebula', 'P', 7.487, 20.91, 9.2],
    ['NGC 6543', "Cat's Eye Nebula", 'P', 17.977, 66.63, 8.1],
    ['M45', 'Pleiades', 'O', 3.783, 24.12, 1.6], ['NGC 869', 'Double Cluster', 'O', 2.342, 57.13, 4.3],
    ['M44', 'Beehive Cluster', 'O', 8.668, 19.98, 3.7], ['M35', 'M35 Cluster', 'O', 6.148, 24.33, 5.1],
    ['M37', 'M37 Cluster', 'O', 5.872, 32.55, 5.6], ['M52', 'M52 Cluster', 'O', 23.403, 61.58, 7.3],
    ['M11', 'Wild Duck Cluster', 'O', 18.852, -6.27, 6.3],
    ['M13', 'Hercules Globular', 'C', 16.695, 36.47, 5.8], ['M92', 'M92 Globular', 'C', 17.285, 43.13, 6.4],
    ['M3', 'M3 Globular', 'C', 13.703, 28.38, 6.2], ['M5', 'M5 Globular', 'C', 15.310, 2.08, 5.6],
    ['M15', 'Pegasus Globular', 'C', 21.500, 12.17, 6.2], ['M2', 'M2 Globular', 'C', 21.558, -0.82, 6.5],
    ['M22', 'Sagittarius Globular', 'C', 18.607, -23.90, 5.1],
  ].map(([id, name, type, ra, dec, mag]) => ({ id, name, type, ra, dec, mag, size: SIZE[id] || 15 }));
  const TYPE = { G: 'galaxy', N: 'nebula', S: 'supernova remnant', P: 'planetary nebula', O: 'star cluster', C: 'globular cluster' };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Altitude and azimuth (from north, clockwise) of a fixed object at time t.
  // V190 (William: "we might as well make it correct"): two corrections the planetarium apps make.
  //  1. PRECESSION. The catalog positions are for the year 2000; Earth's axis has drifted since,
  //     about a third of a degree by 2026. Each position is carried to the date (IAU 1976 angles,
  //     Meeus ch. 21) before the altitude is worked out.
  //  2. REFRACTION. The air bends starlight up, most near the horizon (about half a degree there,
  //     a hundredth of a degree at 60°). Altitudes are the apparent ones, what you see and what a
  //     telescope points to (Saemundsson's formula, Meeus ch. 16, for ordinary air).
  function ofDate(o, t) {
    const T = (t / 864e5 - 10957.5) / 36525, s = D / 3600;
    const zeta = (2306.2181 * T + 0.30188 * T * T + 0.017998 * T ** 3) * s;
    const z = (2306.2181 * T + 1.09468 * T * T + 0.018203 * T ** 3) * s;
    const th = (2004.3109 * T - 0.42665 * T * T - 0.041833 * T ** 3) * s;
    const a0 = o.ra * 15 * D, d0 = o.dec * D;
    const A = Math.cos(d0) * Math.sin(a0 + zeta);
    const B = Math.cos(th) * Math.cos(d0) * Math.cos(a0 + zeta) - Math.sin(th) * Math.sin(d0);
    const C = Math.sin(th) * Math.cos(d0) * Math.cos(a0 + zeta) + Math.cos(th) * Math.sin(d0);
    return { ra: Math.atan2(A, B) + z, dec: Math.asin(Math.max(-1, Math.min(1, C))) };   // radians
  }
  const refraction = (h) => (h < -1.5 ? 0 : 1.02 / Math.tan((h + 10.3 / (h + 5.11)) * D) / 60);   // degrees, h = true altitude
  function horizon(o, t, lat, lon) {
    const d = t / 864e5 - 10957.5, lst = (280.46061837 + 360.98564736629 * d + lon) * D;
    const p = ofDate(o, t);
    const H = lst - p.ra, dec = p.dec, phi = lat * D;
    const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H)) / D;
    const az = Math.atan2(-Math.cos(dec) * Math.sin(H), Math.sin(dec) * Math.cos(phi) - Math.cos(dec) * Math.cos(H) * Math.sin(phi));
    return { alt: alt + refraction(alt), az: ((az / D) + 360) % 360 };
  }
  const sep = (a, b) => {   // angle between two alt/az points, degrees
    const c = Math.sin(a.alt * D) * Math.sin(b.alt * D) + Math.cos(a.alt * D) * Math.cos(b.alt * D) * Math.cos((a.az - b.az) * D);
    return Math.acos(Math.max(-1, Math.min(1, c))) / D;
  };
  const compass = (az) => ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][Math.round(az / 45) % 8];
  const clock = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  // Tonight's dark window: from the next (or current) time the sun is 18° down, to when it comes back up past it.
  // Far north in summer (Scotland in June) the sun never gets 18° down, so the window falls back to
  // 12° (nautical twilight, still dark enough for a Seestar), and the page says it's twilight, not dark.
  function darkWindow(now, lat, lon) {
    const sunAlt = (t) => window.SkyPath.sun(t, lat, lon).alt;
    const step = 5 * 60e3;
    for (const lim of [DARK_SUN, -12]) {
      let start = null;
      if (sunAlt(now) <= lim) { start = now; for (let t = now; t > now - 24 * 3600e3; t -= step) if (sunAlt(t) > lim) { start = t + step; break; } }
      else for (let t = now; t < now + 24 * 3600e3; t += step) if (sunAlt(t) <= lim) { start = t; break; }
      if (start === null) continue;
      let end = start + 12 * 3600e3;
      for (let t = start; t < start + 24 * 3600e3; t += step) if (sunAlt(t) > lim) { end = t; break; }
      return { start, end, darkNow: sunAlt(now) <= lim, twilight: lim !== DARK_SUN };
    }
    return { start: now, end: now, darkNow: false, none: true };   // midnight sun: no dark at all tonight
  }
  // The month an object is due south around 9 PM (back in the evening sky).
  function eveningMonth(ra) {
    const days = (((ra - 9) % 24) + 24) % 24 / 24 * 365.25;
    return MONTHS[new Date(Date.UTC(2026, 2, 20) + days * 864e5).getUTCMonth()];
  }

  function plan(now = Date.now()) {
    // Whose sky: the device's own position even outside the US (deepskyclouds.js).
    const where = window.DeepSkyClouds ? DeepSkyClouds.spot() : { lat: 40.8473, lon: -77.6858, label: 'HAPPY VALLEY, PA', us: true };
    const { lat, lon } = where;
    const win = darkWindow(now, lat, lon);
    const moonAt = (t) => window.SkyPath.moon(t, lat, lon), sunAt = (t) => window.SkyPath.sun(t, lat, lon);
    const mNow = moonAt(now), sNow = sunAt(now);
    // The chart: the sky right now when it's dark; in daylight, the sky as it will be when it gets dark.
    const chartT = win.darkNow ? now : win.start, mChart = moonAt(chartT);
    const lit = Math.round((1 - Math.cos(sep(mNow, sNow) * D)) / 2 * 100);
    let moonSet = null, moonRise = null;
    for (let t = win.start; t <= win.end; t += 10 * 60e3) {
      const up = moonAt(t).alt > 0, prev = moonAt(t - 10 * 60e3).alt > 0;
      if (prev && !up && moonSet === null) moonSet = t;
      if (!prev && up && moonRise === null) moonRise = t;
    }
    const tonight = [], season = [], never = [];
    for (const o of CAT) {
      const maxEver = 90 - Math.abs(lat - o.dec);
      let best = null;
      for (let t = win.start; t <= win.end; t += 10 * 60e3) {
        const h = horizon(o, t, lat, lon);
        if (!best || h.alt > best.alt) best = { ...h, t };
      }
      const nowH = horizon(o, now, lat, lon);
      // Under 20° at its very best: too low from this latitude to bother. 20-30°: a summer-low target (the Lagoon), still seasonal.
      if (maxEver < LOW_ALT) { never.push({ ...o, maxEver }); continue; }
      if (win.none || best.alt < MIN_ALT) { season.push({ ...o, back: eveningMonth(o.ra), low: maxEver < MIN_ALT ? Math.round(maxEver) : null }); continue; }
      const m = moonAt(best.t);
      const moonClose = m.alt > 0 && sep(m, best) < MOON_NEAR && lit > 25;
      tonight.push({ ...o, best, now: nowH, chart: horizon(o, chartT, lat, lon), upNow: win.darkNow && nowH.alt >= MIN_ALT, moonClose, overhead: best.alt > NEAR_ZENITH });
    }
    // Up now first, then by how high it gets, brighter breaking ties.
    tonight.sort((a, b) => (b.upNow - a.upNow) || (b.best.alt - a.best.alt) || (a.mag - b.mag));
    return { lat, lon, where, now, win, chartT, moonChart: mChart, moon: { ...mNow, lit, set: moonSet, rise: moonRise }, tonight, season, never };
  }

  const css = `
  #deepsky { position: fixed; inset: 0; z-index: 5; display: none; background: #05080c; color: #e8eef4; overflow-y: auto;
    font: 500 16px/1.45 ui-monospace, Menlo, monospace; letter-spacing: 0.03em;
    padding: calc(28px + env(safe-area-inset-top, 0px)) max(20px, env(safe-area-inset-right, 0px)) 48px max(20px, env(safe-area-inset-left, 0px)); }
  #deepsky.show { display: block; }
  #deepsky .wrap { max-width: 1100px; margin: 0 auto; }
  #deepsky .back { margin-bottom: 14px; padding: 10px 16px; border-radius: 10px; border: 2px solid #ffb84a; background: #1e2a37; color: #ffb84a; font: 700 15px ui-monospace, monospace; cursor: pointer; }
  #deepsky h1 { color: #ffb84a; font-size: 22px; font-weight: 800; letter-spacing: 0.08em; margin: 0 0 4px; }
  #deepsky p.sub { color: #93a4b4; font-size: 13px; margin: 0 0 16px; }
  #deepsky .cols { display: flex; gap: 24px; align-items: flex-start; }
  #deepsky .dome { flex: 0 0 auto; width: min(46vw, 480px); text-align: center; }
  #deepsky canvas { position: static; width: 100%; height: auto; min-height: 0; aspect-ratio: 1; display: block; background: transparent; }   /* the page's own canvas rule makes every canvas full-screen */
  #deepsky .key { color: #93a4b4; font-size: 12px; margin-top: 6px; }
  #deepsky .legend { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 14px; margin: 12px auto 0; max-width: 420px; text-align: left; }
  #deepsky .legend div { display: flex; align-items: center; gap: 10px; font-size: 13px; color: #cfe0ee; }
  #deepsky .legend canvas { width: 30px; height: 30px; flex: 0 0 30px; aspect-ratio: auto; }
  #deepsky .legend small { display: block; color: #93a4b4; font-size: 11px; }
  #deepsky .list { flex: 1; min-width: 0; }
  #deepsky h2 { font-size: 15px; letter-spacing: 0.1em; color: #ffb84a; margin: 0 0 8px; }
  #deepsky .obj { padding: 10px 12px; margin-bottom: 8px; border-radius: 10px; background: #0d141c; border: 2px solid #1c2833; }
  #deepsky .obj.now { border-color: #e8eef4; }
  #deepsky .obj { cursor: pointer; }
  #deepsky .obj .look { float: right; color: #ffb84a; font-size: 12px; font-weight: 800; }
  #deepsky .obj b { font-size: 16px; }
  #deepsky .obj .tag { display: inline-block; margin-left: 8px; padding: 0 6px; border: 2px solid #e8eef4; border-radius: 6px; font-size: 11px; font-weight: 800; }
  #deepsky .obj .when { color: #cfe0ee; font-size: 14px; }
  #deepsky .obj .warn { color: #93a4b4; font-size: 13px; }
  #deepsky .off { color: #93a4b4; font-size: 13px; line-height: 1.6; }
  #deepsky .off b { color: #cfe0ee; }
  @media (max-width: 760px) { #deepsky .cols { display: block; } #deepsky .dome { width: 100%; max-width: 420px; margin: 0 auto 16px; } }`;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  const el = document.createElement('div'); el.id = 'deepsky'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="wrap"><button type="button" class="back" aria-label="Back to the kitchen">← Back</button><h1>DEEP SKY</h1>
    <p class="sub" id="ds-sub"></p><div class="cols"><div class="dome"><canvas id="ds-c" aria-label="The sky right now"></canvas>
    <div class="key" id="ds-when"></div><div class="key">LOOKING UP · OVERHEAD IN THE MIDDLE · N AT TOP, E ON THE LEFT · TAP A SHAPE TO LOOK</div>
    <div class="legend" id="ds-legend" aria-label="What the shapes mean"></div></div>
    <div class="list" id="ds-list"></div></div></div>`;
  document.body.appendChild(el);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cv = el.querySelector('#ds-c');
  let ctx = cv.getContext('2d');   // let: the legend borrows mark() with its own small canvas

  function mark(type, x, y, r) {
    ctx.beginPath();
    if (type === 'G') { ctx.ellipse(x, y, r * 1.5, r * 0.7, -0.5, 0, 2 * Math.PI); ctx.stroke(); }
    else if (type === 'N') { ctx.strokeRect(x - r, y - r, 2 * r, 2 * r); }
    else if (type === 'S') { ctx.moveTo(x, y - r * 1.3); ctx.lineTo(x + r * 1.3, y); ctx.lineTo(x, y + r * 1.3); ctx.lineTo(x - r * 1.3, y); ctx.closePath(); ctx.stroke(); }
    else if (type === 'P') { ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, 2 * Math.PI); ctx.fill(); }
    else if (type === 'O') { for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) { ctx.beginPath(); ctx.arc(x + dx * r * 0.7, y + dy * r * 0.7, r * 0.28, 0, 2 * Math.PI); ctx.fill(); } }
    else { ctx.arc(x, y, r * 0.9, 0, 2 * Math.PI); ctx.fill(); }
  }

  // V182 (William: "a legend ... what the squares are, what the circles are"): each entry is drawn
  // with the same mark() as the chart, so the legend can never disagree with it.
  const LEGEND = [
    ['G', 'Galaxy', 'Andromeda, Whirlpool'], ['N', 'Nebula', 'Orion, Rosette'],
    ['S', 'Supernova remnant', 'Crab, Veil'], ['P', 'Planetary nebula', 'Ring, Dumbbell'],
    ['O', 'Star cluster', 'Pleiades, Double Cluster'], ['C', 'Globular cluster', 'Hercules'],
    ['moon', 'The moon', 'with how much is lit'], ['faint', 'Faint shape', 'under 30° up, too low for now'],
  ];
  function drawLegend() {
    const box = el.querySelector('#ds-legend'); if (box.childElementCount) return;
    const dpr = window.devicePixelRatio || 1;
    for (const [type, name, eg] of LEGEND) {
      const row = document.createElement('div'), c = document.createElement('canvas');
      c.width = c.height = 30 * dpr; row.appendChild(c);
      const t = document.createElement('span'); t.innerHTML = `${esc(name)}<small>${esc(eg)}</small>`; row.appendChild(t);
      box.appendChild(row);
      const g = c.getContext('2d'), keep = ctx; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.strokeStyle = g.fillStyle = '#ffb84a'; g.lineWidth = 2;
      if (type === 'moon') { g.fillStyle = 'rgba(232,238,244,0.85)'; g.beginPath(); g.arc(15, 15, 9, 0, 2 * Math.PI); g.fill(); continue; }
      if (type === 'faint') g.globalAlpha = 0.35;
      ctx = g; mark(type === 'faint' ? 'G' : type, 15, 15, 7); ctx = keep;
    }
  }

  function drawDome(p) {
    drawLegend();
    const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 400;
    cv.width = W * dpr; cv.height = W * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c = W / 2, R = W / 2 - 22;
    const xy = (alt, az) => { const r = R * (90 - alt) / 90; return [c - r * Math.sin(az * D), c - r * Math.cos(az * D)]; };   // east on the left
    ctx.clearRect(0, 0, W, W);
    const g = ctx.createRadialGradient(c, c, 0, c, c, R);
    g.addColorStop(0, '#0a1220'); g.addColorStop(1, '#101a28');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, R, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = 'rgba(232,238,244,0.18)'; ctx.lineWidth = 1;
    for (const a of [30, 60]) { ctx.beginPath(); ctx.arc(c, c, R * (90 - a) / 90, 0, 2 * Math.PI); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(232,238,244,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c, c, R, 0, 2 * Math.PI); ctx.stroke();
    ctx.fillStyle = '#93a4b4'; ctx.font = '700 13px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const [t, az] of [['N', 0], ['E', 90], ['S', 180], ['W', 270]]) ctx.fillText(t, c - (R + 11) * Math.sin(az * D), c - (R + 11) * Math.cos(az * D));   // just outside the rim at any size
    ctx.font = '10px ui-monospace, monospace'; ctx.fillStyle = 'rgba(147,164,180,0.8)';
    ctx.fillText('30°', c + 4, c - R * 60 / 90 + 8); ctx.fillText('60°', c + 4, c - R * 30 / 90 + 8);
    // Moon, as a disk with its lit share.
    if (p.moonChart.alt > 0) {
      const [x, y] = xy(p.moonChart.alt, p.moonChart.az);
      ctx.fillStyle = 'rgba(232,238,244,0.85)'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = '#ffb84a'; ctx.font = '700 11px ui-monospace, monospace'; ctx.fillText(`MOON ${p.moon.lit}%`, x, y + 18);
    }
    const picks = new Set(p.tonight.slice(0, CARDS).map((o) => o.id));
    const marks = []; lastMarks = marks;
    for (const o of p.tonight) {
      const h = o.chart; if (h.alt <= 0) continue;
      const [x, y] = xy(h.alt, h.az), low = h.alt < MIN_ALT;
      ctx.globalAlpha = low ? 0.35 : 1;
      ctx.strokeStyle = '#ffb84a'; ctx.fillStyle = '#ffb84a'; ctx.lineWidth = 2;
      mark(o.type, x, y, 5);
      marks.push({ o, x, y });
    }
    ctx.globalAlpha = 1;
    // Names for tonight's best only. V182 (William: "space them out a little more"): around
    // Cassiopeia the names ran into each other. Each name tries spots around its mark, near
    // ones first, and takes the first that doesn't cover another name or another mark; if
    // none is free close by, it moves farther out with a thin line back to its mark.
    ctx.font = '700 11px ui-monospace, monospace'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const taken = marks.map((m) => ({ x: m.x - 7, y: m.y - 7, w: 14, h: 14 }));
    const hit = (a) => taken.some((b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h);
    const inside = (a) => Math.hypot(a.x + a.w / 2 - c, a.y + a.h / 2 - c) < R + 6;
    for (const m of marks.filter((m) => picks.has(m.o.id))) {
      const w = ctx.measureText(m.o.id).width + 4, h = 13;
      let spot = null;
      for (const d of [9, 22, 36]) {
        for (const [dx, dy] of [[1, -1], [1, 1], [-1, -1], [-1, 1], [0, -1.3], [0, 1.3], [1, 0], [-1, 0]]) {
          const bx = dx > 0 ? m.x + d : dx < 0 ? m.x - d - w : m.x - w / 2, by = m.y + dy * d * 0.8 - h / 2;
          const box = { x: bx, y: by, w, h };
          if (!hit(box) && inside(box)) { spot = { box, far: d > 9 }; break; }
        }
        if (spot) break;
      }
      if (!spot) spot = { box: { x: m.x + 9, y: m.y - 7 - h / 2, w, h }, far: false };   // nowhere free: the old spot
      taken.push(spot.box);
      if (spot.far) {
        ctx.strokeStyle = 'rgba(232,238,244,0.45)'; ctx.lineWidth = 1; ctx.beginPath();
        ctx.moveTo(m.x, m.y); ctx.lineTo(Math.max(spot.box.x, Math.min(m.x, spot.box.x + spot.box.w)), Math.max(spot.box.y, Math.min(m.y, spot.box.y + spot.box.h))); ctx.stroke();
      }
      ctx.fillStyle = '#e8eef4'; ctx.fillText(m.o.id, spot.box.x + 2, spot.box.y + h / 2);
    }
    ctx.textAlign = 'center';
  }

  function render(now = Date.now()) {
    if (!window.SkyPath) return;
    const p = plan(now);
    const placeName = p.where.label;
    // Tonight's clouds, by the hour; arrives a moment later and redraws the page.
    const C = window.DeepSkyClouds, hours = C ? C.clouds(p.where, () => { if (el.classList.contains('show')) render(); }) : null;
    const cloudAt = (t) => (C ? C.at(hours, t) : null);
    const moonTxt = p.moon.alt > 0
      ? `Moon ${p.moon.lit}% lit, up now${p.moon.set ? `, sets ${clock(p.moon.set)}` : ''}`
      : `Moon ${p.moon.lit}% lit${p.moon.rise ? `, rises ${clock(p.moon.rise)}` : ', down tonight'}`;
    const dark = p.win.none ? 'No dark sky tonight: the sun stays too close below the horizon' : `${p.win.twilight ? 'Twilight only, no full dark' : p.win.darkNow ? 'Dark now' : 'Dark'}${p.win.darkNow ? ', until' : ` from ${clock(p.win.start)} to`} ${clock(p.win.end)}`;
    const cl = C && !p.win.none ? C.summary(hours, p.win.start, p.win.end, clock) : null;
    el.querySelector('#ds-sub').innerHTML = `${esc(placeName)} · ${esc(dark)} · ${esc(moonTxt)}${cl ? `<br>${esc(cl)}` : ''}`;
    const card = (o) => {
      const notes = [];
      if (o.moonClose) notes.push('close to the moon tonight: washed out');
      // Clouds at the hour it's highest, or right now if that hour has already gone by.
      const tc = o.best.t < p.now ? p.now : o.best.t, cc = cloudAt(tc);
      if (cc !== null && cc >= 63) notes.push(`${C.words(cc)} forecast ${tc === p.now ? 'right now' : `at ${clock(tc)}`} (${Math.round(cc)}%)`);
      return `<div class="obj${o.upNow ? ' now' : ''}" data-id="${esc(o.id)}" role="button" tabindex="0">${o.name.startsWith(o.id) ? `<b>${esc(o.name)}</b>` : `<b>${esc(o.id)}</b> ${esc(o.name)}`}${o.upNow ? '<span class="tag">UP NOW</span>' : ''}
        <div class="when">${esc(TYPE[o.type])} · highest ${clock(o.best.t)}, ${o.best.alt >= NEAR_ZENITH ? 'nearly overhead' : `${Math.round(o.best.alt)}° up in the ${compass(o.best.az)}`}${o.upNow ? ` · now ${Math.round(o.now.alt)}° ${compass(o.now.az)}` : p.win.darkNow ? (o.now.alt <= 0 ? ' · <b>below the horizon now</b>' : ` · <b>low now</b>, ${Math.round(o.now.alt)}° ${compass(o.now.az)}`) : ''}</div>
        ${notes.length ? `<div class="warn">${esc(notes.join(' · '))}</div>` : ''}<div class="look">TAP TO LOOK ›</div><div style="clear:both"></div></div>`;
    };
    // "M52 M52 Cluster" reads twice: a name that only repeats the id is dropped.
    const label = (o) => o.name.startsWith(o.id) ? o.name : `${o.id} ${o.name}`;
    // Objects that never reach 30° from here are their own group, with their best month, not "back in"
    // a month that may already be here (the Sculptor Galaxy, in season in November, 24° at best).
    const low = p.season.filter((o) => o.low), byMonth = {};
    for (const o of p.season.filter((o) => !o.low)) (byMonth[o.back] = byMonth[o.back] || []).push(o);
    const order = MONTHS.map((m, i) => MONTHS[(new Date(now).getMonth() + i) % 12]).filter((m) => byMonth[m]);
    el.querySelector('#ds-list').innerHTML =
      `<h2>${p.win.none ? 'NO DARK HOURS TONIGHT · THE SUN NEVER GETS FAR ENOUGH DOWN' : `TONIGHT'S BEST · ${p.tonight.length} GET ${MIN_ALT}° UP IN THE DARK`}</h2>${p.tonight.slice(0, CARDS).map(card).join('')}
       ${p.tonight.length > CARDS ? `<div class="off" style="margin-bottom:8px"><b>Also up tonight:</b> ${p.tonight.slice(CARDS).map((o) => esc(`${label(o)} (best ${clock(o.best.t)})`)).join(' · ')}</div>` : ''}
       <h2 style="margin-top:18px">OUT OF SEASON · UP IN DAYLIGHT THIS TIME OF YEAR</h2>
       <div class="off">${order.map((m) => `<b>Back in the evening sky around ${m}:</b> ${byMonth[m].map((o) => esc(label(o))).join(' · ')}`).join('<br>')}
       ${low.length ? `<br><b>Always low from here, under ${MIN_ALT}°:</b> ${low.map((o) => esc(`${label(o)}, about ${o.low}° at best, in ${o.back}`)).join(' · ')}` : ''}
       ${p.never.length ? `<br><b>Never gets high from here:</b> ${p.never.map((o) => esc(label(o))).join(' · ')}` : ''}</div>`;
    el.querySelector('#ds-when').textContent = p.win.darkNow ? 'THE SKY RIGHT NOW' : `THE SKY AT ${clock(p.chartT)}, WHEN IT GETS DARK`;
    drawDome(p);
  }

  // V184: tap a card, or a shape on the chart, to zoom in on the real picture (deepskyview.js).
  let lastMarks = [];
  const byId = (id) => CAT.find((o) => o.id === id);
  el.addEventListener('click', (e) => {
    if (!window.DeepSkyView) return;
    const card = e.target.closest('.obj[data-id]');
    if (card) { const r = card.getBoundingClientRect(); DeepSkyView.open(byId(card.dataset.id), r.left + 40, r.top + r.height / 2); return; }
    if (e.target === cv) {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      let best = null;
      for (const m of lastMarks) { const d = Math.hypot(m.x - x, m.y - y); if (d < 22 && (!best || d < best.d)) best = { m, d }; }
      if (best) DeepSkyView.open(byId(best.m.o.id), e.clientX, e.clientY);
    }
  });
  el.addEventListener('keydown', (e) => { const card = e.target.closest && e.target.closest('.obj[data-id]'); if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); card.click(); } });
  let timer = null;
  el.addEventListener('click', (e) => { e.stopPropagation(); if (e.target.closest('.back') && window.DeepSky && DeepSky.onBack) DeepSky.onBack(); });
  window.addEventListener('resize', () => { if (el.classList.contains('show')) render(); });
  window.DeepSky = {
    onBack: null, plan, refresh: () => { if (el.classList.contains('show')) render(); },
    // V189: where a target is right now from this sky, for the picture's live coordinates (deepskyview.js).
    ofDate(o, t = Date.now()) { const p = ofDate(o, t); return { ra: ((p.ra / D / 15) % 24 + 24) % 24, dec: p.dec / D }; },
    altaz(o, t = Date.now()) { const w = window.DeepSkyClouds ? DeepSkyClouds.spot() : { lat: 40.8473, lon: -77.6858 }; return horizon(o, t, w.lat, w.lon); },
    show(on) {
      el.classList.toggle('show', !!on); el.setAttribute('aria-hidden', on ? 'false' : 'true');
      clearInterval(timer); timer = null;
      if (on) { render(); timer = setInterval(render, 5 * 60e3); }   // the sky turns; redraw every 5 minutes while open
    },
  };
})();
