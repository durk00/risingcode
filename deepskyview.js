// DEEP SKY: TAP A TARGET, ZOOM IN TO THE REAL THING (Dec 4, 2026, V184). William: "if you click
// on something, it zooms in, say to the Andromeda Galaxy or to a nebula ... it can zoom in kind
// of slow. But once you're in looking at an image, there would have to be an exit out ... back
// to ... the list and everything that's within that circle."
//
// THE PICTURES ARE REAL, NOT DRAWN. They come from the CDS image service in Strasbourg
// (hips2fits: free, no key), cut from professional sky surveys at the spot and width asked for:
// the Digitized Sky Survey in color for big targets, Pan-STARRS for small ones, where it's
// sharper. Two pictures per target: a wide one around it and a close one framed on it.
//
// THE ZOOM. The wide picture rises out of the spot that was tapped, settles in the middle, then
// slowly magnifies toward the target until it covers exactly what the close picture covers, and
// the close picture fades in over it. Both are centered on the target, so they line up.
//
// THE EXIT. "✕ BACK TO THE SKY" at the top left, always there, and Escape on a keyboard. Swipes
// on the picture don't change screens (index.html).
//
// V187: the view is round, like looking into an eyepiece, with a darkened rim.
// V188 (William: "take them out ... We're not going off the Seestar with this"): no Seestar frame
// box on the picture any more; just the image.
// Under the picture: what it is, how big it looks in the sky, the survey's credit, and one line
// saying this is a long exposure: through an eyepiece, most of these are faint and gray.
(() => {
  const SVC = 'https://alasky.cds.unistra.fr/hips-image-services/hips2fits';
  const DSS = 'CDS/P/DSS2/color', PS1 = 'CDS/P/PanSTARRS/DR1/color-z-zg-g';
  const ZOOM_IN_MS = 1200, MAGNIFY_MS = 4500, FADE_MS = 1400;
  const TYPE = { G: 'galaxy', N: 'nebula', S: 'supernova remnant', P: 'planetary nebula', O: 'star cluster', C: 'globular cluster' };

  // How wide the close picture is, in degrees: the target's size with room around it.
  function fovFor(o) {
    const sizeDeg = (o.size || 15) / 60;
    return Math.min(5, Math.max(0.2, sizeDeg * 1.6));
  }
  const url = (o, fov, px, hips) => `${SVC}?hips=${encodeURIComponent(hips)}&width=${px}&height=${px}&fov=${fov.toFixed(4)}&projection=TAN&coordsys=icrs&ra=${(o.ra * 15).toFixed(5)}&dec=${o.dec.toFixed(5)}&format=jpg`;
  const sizeWords = (arcmin) => arcmin >= 60 ? `${(arcmin / 60).toFixed(arcmin >= 120 ? 0 : 1)}° across (the full moon is ½°)` : `${Math.round(arcmin) || '<1'} arcminutes across (the full moon is 30)`;

  const css = `
  .ds-view { position: fixed; inset: 0; z-index: 30; background: rgba(0,0,0,0); transition: background 0.5s; overflow: hidden; }
  .ds-view.on { background: #000; }
  .ds-view .stage { position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%); overflow: hidden; border-radius: 50%; }
  /* V187 (William: "round them a bit ... like you're looking through a telescope"): a round view, the edge darkening like an eyepiece's field stop */
  .ds-view .stage::after { content: ''; position: absolute; inset: 0; border-radius: 50%; pointer-events: none; z-index: 3;
    box-shadow: inset 0 0 0 2px rgba(147,164,180,0.35), inset 0 0 40px 18px rgba(0,0,0,0.85); }
  .ds-view .stage img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; transform-origin: 50% 50%; opacity: 0; }
  .ds-view .exit { position: absolute; left: max(16px, env(safe-area-inset-left, 0px)); top: calc(16px + env(safe-area-inset-top, 0px)); z-index: 2; padding: 12px 18px; border-radius: 10px; border: 2px solid #ffb84a; background: #1e2a37; color: #ffb84a; font: 800 16px ui-monospace, monospace; cursor: pointer; }
  .ds-view .info { position: absolute; left: 0; right: 0; bottom: calc(14px + env(safe-area-inset-bottom, 0px)); padding: 0 20px; text-align: center; color: #cfe0ee; font: 500 14px/1.45 ui-monospace, monospace; opacity: 0; transition: opacity 0.8s; }
  .ds-view .info b { color: #ffb84a; font-size: 17px; }
  .ds-view .info small { display: block; color: #93a4b4; font-size: 12px; }
  .ds-view .coords { position: absolute; right: max(16px, env(safe-area-inset-right, 0px)); top: calc(16px + env(safe-area-inset-top, 0px)); text-align: right; color: #cfe0ee; font: 600 13px/1.5 ui-monospace, monospace; opacity: 0; transition: opacity 0.8s; font-variant-numeric: tabular-nums; }
  .ds-view .coords b { color: #ffb84a; }
  @media (max-width: 600px) { .ds-view .coords { left: 16px; right: 16px; top: calc(74px + env(safe-area-inset-top, 0px)); text-align: center; font-size: 12px; } }
  .ds-view .wait { position: absolute; left: 0; right: 0; top: 46%; text-align: center; color: #93a4b4; font: 600 15px ui-monospace, monospace; }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  let view = null, anims = [];
  let tick = null;
  function close() {
    clearInterval(tick); tick = null;
    if (!view) return;
    anims.forEach((a) => { try { a.cancel(); } catch (e) {} }); anims = [];
    view.remove(); view = null;
  }
  document.addEventListener('keydown', (e) => { if (view && e.key === 'Escape') { e.stopPropagation(); close(); } }, true);

  const load = (src) => new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = src; });

  /** Opens the zoom on object o, rising from screen point (x, y). */
  async function open(o, x, y) {
    close();
    const vw = window.innerWidth, vh = window.innerHeight;
    const side = Math.round(Math.min(vw - 24, vh * 0.72));
    const fov = fovFor(o), wide = Math.min(30, fov * 5), ratio = wide / fov;
    const small = fov < 0.35;   // Pan-STARRS is sharper for the little ones
    const px = Math.min(1400, Math.round(side * Math.min(2, window.devicePixelRatio || 1)));

    view = document.createElement('div'); view.className = 'ds-view';
    view.innerHTML = `<button type="button" class="exit">✕ BACK TO THE SKY</button>
      <div class="stage" style="width:${side}px;height:${side}px"></div>
      <div class="wait">Getting the picture of ${o.id}…</div><div class="coords"></div><div class="info"></div>`;
    document.body.appendChild(view);
    const me = view;
    view.addEventListener('click', (e) => { e.stopPropagation(); if (e.target.closest('.exit')) close(); });
    requestAnimationFrame(() => me.classList.add('on'));

    let wImg, tImg;
    // The close-up tries Pan-STARRS for a small target and falls back to the DSS if that doesn't come.
    let usedPS1 = small;
    const tight = () => load(url(o, fov, px, small ? PS1 : DSS)).catch(() => { usedPS1 = false; return load(url(o, fov, px, DSS)); });
    try { [wImg, tImg] = await Promise.all([load(url(o, wide, px, DSS)), tight()]); }
    catch (e) { if (view === me) me.querySelector('.wait').textContent = 'Couldn’t get the picture. It needs the internet. Tap ✕ to go back.'; return; }
    if (view !== me) return;   // closed while loading
    me.querySelector('.wait').remove();
    const stage = me.querySelector('.stage');
    stage.appendChild(wImg); stage.appendChild(tImg);

    me.querySelector('.info').innerHTML =
      `<b>${o.id}${o.name.startsWith(o.id) ? '' : ` · ${o.name}`}</b><br>${TYPE[o.type] || ''} · ${sizeWords(o.size || 0)} · this picture is ${fov >= 1 ? fov.toFixed(1) + '°' : Math.round(fov * 60) + ' arcminutes'} wide` +
      `<small>A long-exposure photo, like a camera on a good rig gets after stacking. Through an eyepiece most of these look faint and gray.<br>` +
      `Close-up: ${usedPS1 ? 'Pan-STARRS DR1' : 'Digitized Sky Survey (DSS2), STScI/AURA'} · via hips2fits, CDS Strasbourg</small>`;

    // V189 (William: "if the coordinates change as the thing moves, that would be more than enough"):
    // where it sits in the sky (RA/Dec, fixed, the numbers a GoTo mount takes) and where it is from
    // here right now (altitude and compass bearing), ticking every second as the sky turns.
    const co = me.querySelector('.coords');
    const hms = (h) => { const s = Math.round(h * 3600); return `${Math.floor(s / 3600)}h ${String(Math.floor(s / 60) % 60).padStart(2, '0')}m ${String(s % 60).padStart(2, '0')}s`; };
    const dms = (d) => { const s = Math.round(Math.abs(d) * 3600); return `${d < 0 ? '−' : '+'}${Math.floor(s / 3600)}° ${String(Math.floor(s / 60) % 60).padStart(2, '0')}′ ${String(s % 60).padStart(2, '0')}″`; };
    const pts = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const live = () => {
      if (view !== me || !window.DeepSky || !DeepSky.altaz) return;
      const h = DeepSky.altaz(o);
      const where = h.alt > 0 ? `<b>${h.alt.toFixed(2)}°</b> up · bearing <b>${h.az.toFixed(2)}°</b> ${pts[Math.round(h.az / 22.5) % 16]}` : `below the horizon (${h.alt.toFixed(2)}°) · bearing ${h.az.toFixed(2)}° ${pts[Math.round(h.az / 22.5) % 16]}`;
      // V190: both catalog (J2000) and today's (JNow) positions; GoTo mounts take one or the other.
      const n = DeepSky.ofDate ? DeepSky.ofDate(o) : o;
      co.innerHTML = `J2000 · RA ${hms(o.ra)} · Dec ${dms(o.dec)}<br>TODAY · RA ${hms(n.ra)} · Dec ${dms(n.dec)}<br>NOW ${where}`;
    };
    live(); clearInterval(tick); tick = setInterval(live, 1000);

    // 1. Rise out of the tapped spot to the middle.
    const r = stage.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const from = `translate(${(x ?? cx) - cx}px, ${(y ?? cy) - cy}px) scale(0.06)`;
    wImg.style.opacity = '1';
    const a1 = wImg.animate([{ transform: from, opacity: 0.2 }, { transform: 'translate(0,0) scale(1)', opacity: 1 }], { duration: ZOOM_IN_MS, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
    anims.push(a1); await a1.finished.catch(() => {}); if (view !== me) return;
    // 2. Slowly magnify the wide picture until it covers what the close one covers.
    const a2 = wImg.animate([{ transform: 'scale(1)' }, { transform: `scale(${ratio})` }], { duration: MAGNIFY_MS, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
    anims.push(a2);
    // 3. The close picture fades in over the end of the magnify.
    const a3 = tImg.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_MS, delay: MAGNIFY_MS - FADE_MS * 0.8, easing: 'ease-in-out', fill: 'forwards' });
    anims.push(a3);
    await a3.finished.catch(() => {}); if (view !== me) return;
    me.querySelector('.info').style.opacity = '1';
    me.querySelector('.coords').style.opacity = '1';
  }

  window.DeepSkyView = { open, close, isOpen: () => !!view };
})();
