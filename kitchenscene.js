// KITCHEN SCENE (Dec 2, 2026, V180): William: walking through the house, the Kitchen page should
// look like a kitchen. Behind the meal finder, a farmhouse kitchen fills the sides of the screen:
// on the left a big apron sink under a window, with counters and cabinets filling that side; on the
// right a big range (oven below, burners on top, a hood above), the refrigerator in the far right
// corner, and counters between. The window shows the real sky: light by day, dark with a few stars
// at night. It's drawn dim, so the recipes in the middle stay easy to read. Load after kitchen.js.
(() => {
  const host = document.getElementById('kitchen');
  if (!host) return;
  const cv = document.createElement('canvas');
  cv.className = 'kscene';
  const css = document.createElement('style');
  css.textContent = `
  #kitchen .kscene { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; display: block; background: transparent; min-height: 0; }
  #kitchen .wrap { position: relative; z-index: 1; }`;
  document.head.appendChild(css);
  host.prepend(cv);
  const ctx = cv.getContext('2d');

  // Daylight 0..1 at home, from the sun's height (SkyPath), so the window matches outside.
  function daylight() {
    try {
      const pl = window.Place && Place.current ? Place.current() : null;
      const lat = (pl && pl.lat) || 40.85, lon = (pl && pl.lon) || -77.69;
      const s = window.SkyPath && SkyPath.sun(new Date(), lat, lon);
      if (s && typeof s.alt === 'number') return Math.max(0, Math.min(1, (s.alt + 6) / 12));
    } catch (e) {}
    const h = new Date().getHours(); return h >= 7 && h < 17 ? 1 : 0;
  }
  const mix = (a, b, t) => { const p = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };
  const rr = (x, y, w, h, r) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); };

  function draw() {
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const day = daylight();
    const counterY = H * 0.62, floorY = H * 0.93, upTop = H * 0.08, upBot = H * 0.34;
    const side = Math.max(150, (W - 760) / 2);          // the room on each side of the recipes
    const cab = '#cfc3a8', cabEdge = '#a99c80', top = '#8a6a46', wall = '#e9e0cc', steel = '#9aa3aa';

    // Wall and floor.
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, floorY);
    ctx.fillStyle = '#6e5a44'; ctx.fillRect(0, floorY, W, H - floorY);
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 46) { ctx.beginPath(); ctx.moveTo(x, floorY); ctx.lineTo(x, H); ctx.stroke(); }   // floorboards
    // Backsplash tile between the counters and the upper cabinets.
    ctx.fillStyle = '#f2ede2'; ctx.fillRect(0, upBot, W, counterY - upBot);
    ctx.strokeStyle = 'rgba(0,0,0,0.07)';
    for (let y = upBot; y < counterY; y += 14) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    const run = (x0, x1, uppers = true) => {             // lower cabinets with a counter, and uppers
      if (x1 - x0 < 8) return;
      ctx.fillStyle = cab; ctx.fillRect(x0, counterY, x1 - x0, floorY - counterY);
      ctx.fillStyle = '#3d3328'; ctx.fillRect(x0, floorY - H * 0.025, x1 - x0, H * 0.025);   // toe kick
      ctx.strokeStyle = cabEdge; ctx.lineWidth = 2;
      const n = Math.max(1, Math.round((x1 - x0) / 90)), dw = (x1 - x0) / n;
      for (let i = 0; i < n; i++) {
        const dx = x0 + i * dw;
        ctx.strokeRect(dx + 6, counterY + H * 0.05, dw - 12, floorY - counterY - H * 0.09);   // doors
        ctx.strokeRect(dx + 6, counterY + H * 0.012, dw - 12, H * 0.028);                       // drawers
        ctx.fillStyle = '#5a5046'; ctx.fillRect(dx + dw / 2 - 6, counterY + H * 0.024, 12, 3); // pulls
        ctx.fillRect(dx + dw - 16, counterY + H * 0.08, 3, H * 0.05);
      }
      ctx.fillStyle = top; ctx.fillRect(x0 - 4, counterY - H * 0.022, x1 - x0 + 8, H * 0.024);   // butcher-block counter
      if (uppers) {
        ctx.fillStyle = cab; ctx.fillRect(x0, upTop, x1 - x0, upBot - upTop);
        ctx.strokeStyle = cabEdge;
        for (let i = 0; i < n; i++) { const dx = x0 + i * dw; ctx.strokeRect(dx + 6, upTop + 8, dw - 12, upBot - upTop - 16); ctx.fillStyle = '#5a5046'; ctx.fillRect(dx + dw - 16, upBot - 32, 3, 18); }
      }
    };

    // ---- Left side: the sink under a window, counters filling the rest. ----
    const sinkW = Math.min(side * 0.55, 190), sinkX = Math.max(30, side * 0.42 - sinkW / 2);
    run(0, sinkX - 10); run(sinkX + sinkW + 10, side + W * 0.02);
    // The window over the sink, with the real sky.
    const wx = sinkX - 6, ww = sinkW + 12, wy = upTop + 10, wh = counterY - H * 0.09 - wy;
    ctx.fillStyle = mix('#0d1726', '#9cc3e6', day); ctx.fillRect(wx, wy, ww, wh);
    if (day < 0.3) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (const [fx, fy] of [[0.2, 0.2], [0.7, 0.35], [0.45, 0.12], [0.85, 0.6], [0.3, 0.55]]) ctx.fillRect(wx + ww * fx, wy + wh * fy, 1.6, 1.6); }
    ctx.strokeStyle = '#7a5434'; ctx.lineWidth = 9; ctx.strokeRect(wx, wy, ww, wh);   // a wood window frame
    ctx.strokeStyle = '#6a482c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    ctx.fillStyle = '#8a6040'; ctx.fillRect(wx - 12, wy + wh, ww + 24, 9);           // wood sill
    // The sink cabinet and the big white apron-front sink.
    ctx.fillStyle = cab; ctx.fillRect(sinkX - 10, counterY, sinkW + 20, floorY - counterY);
    ctx.fillStyle = '#3d3328'; ctx.fillRect(sinkX - 10, floorY - H * 0.025, sinkW + 20, H * 0.025);
    ctx.strokeStyle = cabEdge; ctx.lineWidth = 2; ctx.strokeRect(sinkX - 4, counterY + H * 0.12, (sinkW + 8) / 2 - 4, floorY - counterY - H * 0.16); ctx.strokeRect(sinkX + (sinkW + 8) / 2 - 4, counterY + H * 0.12, (sinkW + 8) / 2 - 4, floorY - counterY - H * 0.16);
    ctx.fillStyle = top; ctx.fillRect(sinkX - 14, counterY - H * 0.022, sinkW + 28, H * 0.024);
    rr(sinkX, counterY - H * 0.022, sinkW, H * 0.1, 6); ctx.fillStyle = '#f4f1ea'; ctx.fill();   // apron front
    ctx.strokeStyle = '#cfc8ba'; ctx.lineWidth = 2; ctx.stroke();
    // Faucet: a tall gooseneck.
    ctx.strokeStyle = steel; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const fx0 = sinkX + sinkW / 2, fy0 = counterY - H * 0.022;
    ctx.beginPath(); ctx.moveTo(fx0, fy0); ctx.lineTo(fx0, fy0 - H * 0.12); ctx.quadraticCurveTo(fx0, fy0 - H * 0.16, fx0 + 26, fy0 - H * 0.15); ctx.lineTo(fx0 + 30, fy0 - H * 0.12); ctx.stroke();
    ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(fx0 - 16, fy0 - 4); ctx.lineTo(fx0 - 16, fy0 - 14); ctx.moveTo(fx0 + 16, fy0 - 4); ctx.lineTo(fx0 + 16, fy0 - 14); ctx.stroke();

    // ---- Right side: counters, the big range with its hood, the refrigerator in the corner. ----
    const frW = Math.min(Math.max(side * 0.42, 110), 170), frX = W - frW * 0.55;   // the refrigerator runs off the right edge; you only see part of it
    const rgW = Math.min(Math.max(side * 0.5, 120), 190), rgX = frX - rgW - 14;
    run(W - side - W * 0.02, rgX - 6);
    // Refrigerator: tall white enamel, freezer on top, long handles.
    rr(frX, upTop - H * 0.02, frW, floorY - upTop + H * 0.01, 12); ctx.fillStyle = '#eeebe4'; ctx.fill(); ctx.strokeStyle = '#c9c4b8'; ctx.lineWidth = 2; ctx.stroke();
    const split = upTop + (floorY - upTop) * 0.3;
    ctx.beginPath(); ctx.moveTo(frX, split); ctx.lineTo(frX + frW, split); ctx.stroke();
    ctx.fillStyle = steel; rr(frX + 14, split - H * 0.12, 7, H * 0.09, 3); ctx.fill(); rr(frX + 14, split + H * 0.03, 7, H * 0.18, 3); ctx.fill();
    // Range: oven door with a window, knobs, burners on top, a hood above.
    ctx.fillStyle = '#f0ece3'; ctx.fillRect(rgX, counterY - H * 0.02, rgW, floorY - counterY + H * 0.02);
    ctx.fillStyle = '#2a2724'; ctx.fillRect(rgX, counterY - H * 0.035, rgW, H * 0.018);                   // cooktop
    ctx.fillStyle = '#4a4540'; for (const f of [0.25, 0.75]) { ctx.beginPath(); ctx.ellipse(rgX + rgW * f, counterY - H * 0.037, rgW * 0.14, 3, 0, 0, 6.3); ctx.fill(); }   // burner grates
    ctx.fillStyle = '#3a3633'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(rgX + rgW * (0.15 + 0.175 * k), counterY + H * 0.012, 5, 0, 6.3); ctx.fill(); }   // knobs
    rr(rgX + rgW * 0.1, counterY + H * 0.05, rgW * 0.8, floorY - counterY - H * 0.1, 6); ctx.strokeStyle = '#c9c4b8'; ctx.lineWidth = 2; ctx.stroke();   // oven door
    ctx.fillStyle = '#2a2724'; rr(rgX + rgW * 0.2, counterY + H * 0.1, rgW * 0.6, (floorY - counterY) * 0.32, 5); ctx.fill();   // oven window
    ctx.fillStyle = steel; ctx.fillRect(rgX + rgW * 0.18, counterY + H * 0.065, rgW * 0.64, 5);               // handle
    ctx.fillStyle = '#3d3328'; ctx.fillRect(rgX, floorY - H * 0.025, rgW, H * 0.025);
    // Hood.
    ctx.fillStyle = '#d6d0c3'; ctx.beginPath(); ctx.moveTo(rgX - 8, upBot + H * 0.02); ctx.lineTo(rgX + rgW + 8, upBot + H * 0.02); ctx.lineTo(rgX + rgW * 0.78, upTop + H * 0.02); ctx.lineTo(rgX + rgW * 0.22, upTop + H * 0.02); ctx.closePath(); ctx.fill();
    ctx.fillRect(rgX + rgW * 0.3, 0, rgW * 0.4, upTop + H * 0.02);
    // Uppers between the counter run's uppers and the hood are drawn by run(); fill the gap over the range edges.

    // Dim it all, so the recipes in the middle stay easy to read (more at night, like a kitchen with the lights low).
    ctx.fillStyle = `rgba(8,12,18,${0.38 + 0.12 * (1 - day)})`; ctx.fillRect(0, 0, W, H);   // V180: lighter, per William
    // And a darker band behind the recipes themselves.
    const cw = Math.min(W, 780), cx = (W - cw) / 2;
    const g = ctx.createLinearGradient(cx - 40, 0, cx + 40, 0); g.addColorStop(0, 'rgba(8,12,18,0)'); g.addColorStop(1, 'rgba(8,12,18,0.85)');
    ctx.fillStyle = g; ctx.fillRect(cx - 40, 0, 80, H);
    const g2 = ctx.createLinearGradient(cx + cw - 40, 0, cx + cw + 40, 0); g2.addColorStop(0, 'rgba(8,12,18,0.85)'); g2.addColorStop(1, 'rgba(8,12,18,0)');
    ctx.fillStyle = g2; ctx.fillRect(cx + cw - 40, 0, 80, H);
    ctx.fillStyle = 'rgba(8,12,18,0.85)'; ctx.fillRect(cx + 40, 0, cw - 80, H);
  }
  let shown = false;
  const tick = () => { const on = host.classList.contains('show'); if (on && !shown) draw(); shown = on; };
  new MutationObserver(tick).observe(host, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', () => { if (shown) draw(); });
  setInterval(() => { if (shown) draw(); }, 5 * 60e3);   // the window's sky keeps up
  window.KitchenScene = { draw };
})();
