// TV player (Dec 30, 2026, V201). William: on the TV, the picture showed but tapping ▶ only got a
// circle going around and around, on every decade, small screen or full screen.
//
// The TV used to hand each movie to the Internet Archive's own web player (archive.org/embed),
// inside a frame. That player showed the picture but never got the movie going. So now the TV
// asks the Archive which video files the movie has (its public metadata page), and plays the
// best one itself, in the browser's own video player: the same files, without the Archive's
// player in between. The iPad and the Chromebook both have that player built in.
//
// If a file won't play, the next one is tried; if none will, or the Archive's file list can't be
// reached, it falls back to the Archive's player as before. If a movie still hasn't started
// 20 seconds after ▶, a small OPEN ON ARCHIVE.ORG button comes up, so there's always a way in.
(() => {
  const css = document.createElement('style');
  css.textContent = `
  .tvbody .screen video { position: absolute; inset: 0; width: 100%; height: 100%; background: #000; object-fit: contain; }
  .tvbody .screen .tvp-out { position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); z-index: 3;
    font: 700 13px/1 ui-monospace, Menlo, monospace; letter-spacing: 0.12em; color: #ffb84a; background: rgba(5,6,7,0.85);
    border: 2px solid #ffb84a; border-radius: 10px; padding: 10px 14px; text-decoration: none; }`;
  document.head.appendChild(css);

  // Best first: the Archive's own web copies (small, start fast), then the uploaded MP4s, then Ogg
  // (the Chromebook plays Ogg; the iPad doesn't, so it's last).
  const RANK = [/^h\.264$/i, /^h\.264 ia$/i, /^mpeg4$/i, /^512kb mpeg4$/i, /mpeg4/i, /h\.264/i, /^ogg video$/i];
  function rank(f) {
    const fmt = String(f.format || ''), name = String(f.name || '');
    if (/trailer/i.test(name)) return -1;
    if (!/\.(mp4|m4v|ogv)$/i.test(name)) return -1;
    if (/\.ogv$/i.test(name) && !document.createElement('video').canPlayType('video/ogg')) return -1;
    const i = RANK.findIndex(r => r.test(fmt));
    return i < 0 ? (/\.mp4$/i.test(name) ? RANK.length : -1) : i;
  }
  async function files(id) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 9000);
    try {
      const r = await fetch('https://archive.org/metadata/' + encodeURIComponent(id), { signal: ctl.signal });
      if (!r.ok) throw new Error('metadata ' + r.status);
      const list = ((await r.json()).files || []).map(f => ({ f, k: rank(f) })).filter(x => x.k >= 0);
      list.sort((a, b) => a.k - b.k || String(a.f.name).localeCompare(String(b.f.name)));
      return list.slice(0, 4).map(x => 'https://archive.org/download/' + encodeURIComponent(id) + '/' +
        String(x.f.name).split('/').map(encodeURIComponent).join('/'));
    } finally { clearTimeout(timer); }
  }
  const embed = (id, title) => `<iframe src="https://archive.org/embed/${encodeURIComponent(id)}" allow="autoplay; fullscreen" allowfullscreen title="${String(title).replace(/[<>"&]/g, '')}"></iframe>`;
  const outLink = (id) => `<a class="tvp-out" href="https://archive.org/details/${encodeURIComponent(id)}" target="_blank" rel="noopener">OPEN ON ARCHIVE.ORG</a>`;

  let token = 0;   // a newer movie cancels whatever an older one was still setting up
  async function load(el, id, title, still) {
    const mine = ++token, live = () => mine === token && still();
    let srcs = [];
    try { srcs = await files(id); } catch (e) {}
    if (!live()) return;
    if (!srcs.length) { el.innerHTML = embed(id, title); return; }
    el.innerHTML = '<video controls playsinline preload="metadata"></video>';
    const v = el.querySelector('video');
    v.poster = 'https://archive.org/services/img/' + encodeURIComponent(id);
    v.setAttribute('aria-label', String(title));
    let n = 0, started = false, watch = null;
    const next = () => {
      if (!live()) return;
      if (++n < srcs.length) { v.src = srcs[n]; v.load(); }
      else el.innerHTML = embed(id, title) + outLink(id);
    };
    v.addEventListener('error', next);
    v.addEventListener('playing', () => { started = true; const o = el.querySelector('.tvp-out'); if (o) o.remove(); });
    v.addEventListener('play', () => {
      clearTimeout(watch);
      watch = setTimeout(() => { if (live() && !started && !el.querySelector('.tvp-out')) el.insertAdjacentHTML('beforeend', outLink(id)); }, 20000);
    });
    v.src = srcs[0];
  }
  window.TVPlayer = { load };
})();
