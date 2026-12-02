// BOOKS (Dec 1, 2026, V162): a fourth button on the radio set, after RADIO, TV and SPORTS.
// Free audiobooks from LibriVox: books old enough to be free, read aloud by volunteers, kept
// on the Internet Archive (archive.org), the same place the TV's movies come from. No account,
// no ads, no bill. Pick a shelf (Mystery, Adventure, Classics, Westerns, Scripture), tap a book,
// and it plays chapter by chapter; ◀◀ and ▶▶ skip a chapter. It remembers the book, the chapter
// and the spot, so it picks up where you left off, and it keeps playing with the set tucked away
// or the screen off, like the radio. Starting a book turns the radio and the TV off, and starting
// either of those pauses the book, so you never hear two at once. Load after radio.js, tv.js and
// scores.js.
(() => {
  const set = document.querySelector('#radio .set'), radio = document.getElementById('radio');
  if (!set || !window.Radio) return;
  const KEY = 'risingcode_books';
  // Shelves: LibriVox's recordings on the Archive, by author, most listened first.
  const SHELVES = [
    { id: 'mystery', name: 'MYSTERY', q: 'creator:("Doyle" OR "Poe" OR "Christie" OR "Wilkie Collins" OR "Chesterton" OR "Leblanc" OR "Rinehart")' },
    { id: 'adventure', name: 'ADVENTURE', q: 'creator:("Stevenson" OR "Verne" OR "Jack London" OR "Dumas" OR "Haggard" OR "Burroughs" OR "Kipling")' },
    { id: 'classics', name: 'CLASSICS', q: 'creator:("Dickens" OR "Twain" OR "Austen" OR "Hawthorne" OR "Melville" OR "Bronte" OR "Hugo")' },
    { id: 'westerns', name: 'WESTERNS', q: 'creator:("Zane Grey" OR "Owen Wister" OR "Mulford" OR "B. M. Bower" OR "Max Brand" OR "Rex Beach")' },
    { id: 'scripture', name: 'SCRIPTURE', q: 'title:("Bible" OR "Psalms" OR "Gospel" OR "Imitation of Christ" OR "Confessions of Saint Augustine")' },
  ];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  saved.lists = saved.lists || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clean = (t) => String(t || '').replace(/\s*\((?:version \d+|dramatic reading|abridged)[^)]*\)/ig, '').replace(/\s+/g, ' ').trim();
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

  const css = document.createElement('style');
  css.textContent = `
  #radio.books .radiobody, #radio.books .tvbody, #radio.books .scoresbody, #radio:not(.books) .booksbody { display: none; }
  #radio.books .pw { visibility: hidden; }
  #radio .booksbody .shelf { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  #radio .booksbody .shelf button { flex: 1 0 18%; height: 40px; border-radius: 10px; border: 2px solid #ffb84a; background: #1e2a37; color: #ffb84a; font: 800 14px ui-monospace, Menlo, monospace; letter-spacing: 0.04em; cursor: pointer; }
  #radio .booksbody .shelf button.on { background: #ffb84a; color: #14110c; }
  #radio .booksbody .lcd { min-height: 0; }
  #radio .booksbody .lcd .name { font-size: 22px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #radio .booksbody .prog { position: relative; height: 10px; margin: 12px 0 4px; border-radius: 5px; background: #120c06; border: 2px solid #0d0f12; cursor: pointer; }
  #radio .booksbody .prog i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 4px; background: #ffb84a; box-shadow: 0 0 10px rgba(255,184,74,0.6); }
  #radio .booksbody .times { display: flex; justify-content: space-between; font-size: 12px; color: #b98a46; letter-spacing: 0.08em; }
  #radio .booksbody .ctrl { display: flex; gap: 8px; margin: 10px 0; }
  #radio .booksbody .ctrl button { flex: 1; height: 52px; border-radius: 10px; border: 2px solid #ffb84a; background: #1e2a37; color: #ffb84a; font: 800 18px ui-monospace, Menlo, monospace; cursor: pointer; }
  #radio .booksbody .ctrl button.play { flex: 1.6; background: #ffb84a; color: #14110c; }
  #radio .booksbody .ctrl button:disabled { opacity: 0.4; }
  #radio .booksbody .list { max-height: min(30vh, 230px); overflow-y: auto; -webkit-overflow-scrolling: touch; touch-action: pan-y; overscroll-behavior: contain; border-top: 1px solid #3a2a10; }
  #radio .booksbody .list button { display: flex; width: 100%; justify-content: space-between; gap: 10px; padding: 9px 4px; border: 0; border-bottom: 1px solid #2a2010; background: transparent; color: #b98a46; font: 600 14px ui-monospace, Menlo, monospace; letter-spacing: 0.04em; text-transform: uppercase; text-align: left; cursor: pointer; }
  #radio .booksbody .list button span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #radio .booksbody .list button span:last-child { flex: none; }
  #radio .booksbody .list button.on { color: #ffcf7a; font-weight: 800; text-shadow: 0 0 8px rgba(255,184,74,0.5); }
  #radio .booksbody .msg { padding: 10px 4px; font-size: 14px; color: #b98a46; letter-spacing: 0.06em; }
  @media (max-width: 560px) {
    #radio .booksbody .shelf button { flex: 1 0 28%; height: 32px; font-size: 12px; }
    #radio .booksbody .ctrl button { height: 40px; font-size: 13px; letter-spacing: 0; }
    #radio .booksbody .list button { font-size: 12px; padding: 7px 4px; }
    #radio .booksbody .lcd .name { font-size: 17px; }
  }`;
  document.head.appendChild(css);

  const after = set.querySelector('.tab[data-scores]') || set.querySelector('.tab[data-mode="tv"]');
  const tab = document.createElement('button'); tab.type = 'button'; tab.className = 'tab'; tab.dataset.books = '1'; tab.textContent = 'BOOKS';
  after.after(tab);
  const body = document.createElement('div'); body.className = 'booksbody';
  body.innerHTML = `<div class="shelf"></div>
    <div class="lcd"><div class="name">PICK A BOOK</div><div class="sub">&nbsp;</div><div class="prog"><i></i></div><div class="times"><span>0:00</span><span>0:00</span></div></div>
    <div class="ctrl"><button type="button" data-bk="-1">◀◀ CHAPTER</button><button type="button" class="play" data-bplay="1">▶ PLAY</button><button type="button" data-bk="1">CHAPTER ▶▶</button></div>
    <div class="list guide"></div>
    <div class="hint">FREE AUDIOBOOKS FROM LIBRIVOX, READ BY VOLUNTEERS · PICKS UP WHERE YOU LEFT OFF</div>`;
  set.appendChild(body);
  const $ = (s) => body.querySelector(s);
  const audio = new Audio(); audio.preload = 'none';

  let showing = false, shelf = SHELVES.find(s => s.id === saved.shelf) || SHELVES[0], books = null, err = false;
  let book = saved.book || null, chapters = [], ch = saved.ch || 0, loadingBook = false;

  // ---- the Archive -------------------------------------------------------------------
  async function getJSON(url) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 12000);
    try { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); }
    finally { clearTimeout(timer); }
  }
  // The Archive writes "Doyle, Arthur Conan" (and sometimes dates in brackets): shown as "Arthur Conan Doyle".
  function byline(c) {
    const a = String(c || '').replace(/\s*\(.*$/, '').replace(/,\s*\d{3,4}.*$/, '').trim();
    const m = a.match(/^([^,]+),\s*(.+)$/);
    return m ? `${m[2]} ${m[1]}`.trim() : a;
  }
  async function loadShelf() {
    const s = shelf, c = saved.lists[s.id];
    if (c && Date.now() - c.at < 7 * 86400e3 && c.list.length) { books = c.list; draw(); return; }
    books = null; err = false; draw();
    try {
      const q = `collection:librivoxaudio AND (${s.q})`;
      const d = await getJSON('https://archive.org/advancedsearch.php?q=' + encodeURIComponent(q) +
        '&fl[]=identifier&fl[]=title&fl[]=creator&sort[]=downloads+desc&rows=40&output=json');
      const seen = new Set(), list = [];
      for (const x of ((d.response || {}).docs || [])) {
        const title = clean(x.title), key = title.toLowerCase();
        if (!x.identifier || !title || seen.has(key)) continue;
        seen.add(key);
        const creator = Array.isArray(x.creator) ? x.creator[0] : x.creator;
        list.push({ id: x.identifier, title, author: byline(creator) });
        if (list.length >= 20) break;
      }
      saved.lists[s.id] = { at: Date.now(), list }; save();
      if (shelf === s) { books = list; draw(); }
    } catch (e) { if (shelf === s) { err = true; draw(); } }
  }
  async function loadChapters(b) {
    const d = await getJSON('https://archive.org/metadata/' + encodeURIComponent(b.id));
    const files = (d.files || []).filter(f => /_64kb\.mp3$/i.test(f.name || ''));
    const pick = files.length ? files : (d.files || []).filter(f => /\.mp3$/i.test(f.name || ''));
    const secs = (l) => { const p = String(l || '').split(':').map(Number); return p.length > 1 ? p.reduce((a, v) => a * 60 + v, 0) : +l || 0; };
    return pick.sort((a, z) => String(a.name).localeCompare(String(z.name), undefined, { numeric: true }))
      .map(f => ({ url: `https://archive.org/download/${encodeURIComponent(b.id)}/${encodeURIComponent(f.name)}`, title: String(f.title || f.name).replace(/_64kb\.mp3$/i, ''), len: secs(f.length) }));
  }

  // ---- playing -----------------------------------------------------------------------
  function quietOthers() {
    if (window.TV && TV.isOn && TV.isOn()) TV.off();
    if (window.Radio && Radio.quiet) Radio.quiet();
  }
  async function start(b, chapter, at) {
    book = b; ch = chapter || 0; saved.book = b; saved.ch = ch; saved.t = at || 0; save();
    chapters = []; loadingBook = true; draw();
    try { chapters = await loadChapters(b); } catch (e) { chapters = []; }
    loadingBook = false;
    if (book !== b) return;
    if (!chapters.length) { draw(); return; }
    ch = Math.min(ch, chapters.length - 1);
    play(at || 0);
  }
  function play(at) {
    const c = chapters[ch]; if (!c) return;
    quietOthers();
    if (audio.src !== c.url) { audio.src = c.url; audio.currentTime = 0; }
    if (at) { const seek = () => { try { audio.currentTime = at; } catch (e) {} audio.removeEventListener('loadedmetadata', seek); }; audio.addEventListener('loadedmetadata', seek); }
    audio.play().catch(() => {});
    session(); draw();
  }
  function pause() { audio.pause(); keep(); draw(); }
  function keep() { if (book) { saved.ch = ch; saved.t = audio.currentTime || saved.t || 0; save(); } }
  function step(d) {
    if (!chapters.length) return;
    const n = ch + d; if (n < 0 || n >= chapters.length) return;
    ch = n; saved.ch = ch; saved.t = 0; save(); play(0);
  }
  audio.addEventListener('ended', () => { if (ch + 1 < chapters.length) step(1); else { saved.t = 0; save(); draw(); } });
  audio.addEventListener('timeupdate', () => { tick(); if (Math.floor(audio.currentTime) % 10 === 0) keep(); });
  audio.addEventListener('play', draw); audio.addEventListener('pause', draw);
  audio.addEventListener('error', () => { $('.sub').textContent = 'NO SIGNAL · THIS CHAPTER WON’T PLAY · TRY ▶▶'; });
  function session() {
    if (!('mediaSession' in navigator) || !book) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: (chapters[ch] && chapters[ch].title) || book.title, artist: book.author, album: book.title });
      navigator.mediaSession.setActionHandler('play', () => play());
      navigator.mediaSession.setActionHandler('pause', pause);
      navigator.mediaSession.setActionHandler('previoustrack', () => step(-1));
      navigator.mediaSession.setActionHandler('nexttrack', () => step(1));
    } catch (e) {}
  }

  // ---- drawing -----------------------------------------------------------------------
  function tick() {
    const c = chapters[ch], len = (isFinite(audio.duration) && audio.duration) || (c && c.len) || 0, t = audio.currentTime || 0;
    $('.prog i').style.width = len ? Math.min(100, t / len * 100) + '%' : '0';
    const ts = body.querySelectorAll('.times span'); ts[0].textContent = mmss(t); ts[1].textContent = mmss(len);
  }
  // V163 (William: the reader said "Chapter 5" while the display said chapter 3): LibriVox files
  // aren't one per chapter. Many books open with a preface or introduction file, and some files
  // hold two chapters. So the display shows each file's own name from LibriVox ("Chapter 05: The
  // Problem", "Preface"), which matches what the reader announces, plus which track of how many.
  function partLabel(c, i) {
    let t = String((c && c.title) || '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!t || /^[\w-]+\.mp3$/i.test(t) || /^\d+$/.test(t)) return `Part ${i + 1}`;
    return t.length > 48 ? t.slice(0, 46) + '…' : t;
  }
  function draw() {
    body.querySelector('.shelf').innerHTML = SHELVES.map(s => `<button type="button" data-bshelf="${s.id}" class="${s === shelf ? 'on' : ''}">${s.name}</button>`).join('');
    const playing = !audio.paused && !!audio.src;
    if (book) {
      $('.name').textContent = book.title.toUpperCase();
      $('.sub').textContent = loadingBook ? `${book.author.toUpperCase()} · TUNING IN…`
        : chapters.length ? `${book.author.toUpperCase()} · ${partLabel(chapters[ch], ch).toUpperCase()} · TRACK ${ch + 1} OF ${chapters.length}` : `${book.author.toUpperCase()} · NO SIGNAL · CAN’T REACH THE ARCHIVE`;
    } else { $('.name').textContent = 'PICK A BOOK'; $('.sub').textContent = 'TAP A BOOK BELOW TO START IT'; }
    const pb = $('[data-bplay]'); pb.textContent = playing ? '❚❚ PAUSE' : '▶ PLAY'; pb.disabled = !book;
    body.querySelector('[data-bk="-1"]').disabled = !chapters.length || ch === 0;
    body.querySelector('[data-bk="1"]').disabled = !chapters.length || ch >= chapters.length - 1;
    const L = $('.list');
    L.innerHTML = books ? (books.length ? books.map((b, i) => `<button type="button" data-bbook="${i}" class="${book && book.id === b.id ? 'on' : ''}"><span>${esc(b.title)}</span><span>${esc(b.author.split(/\s+/).pop())}</span></button>`).join('') : '<div class="msg">NOTHING ON THIS SHELF RIGHT NOW.</div>')
      : `<div class="msg">${err ? 'NO SIGNAL · CAN’T REACH THE ARCHIVE · CHECK WI-FI' : 'TUNING IN…'}</div>`;
    tick();
  }

  function show() {
    showing = true; radio.classList.remove('scores'); radio.classList.add('books');
    set.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t === tab));
    if (!books) loadShelf(); else draw();
    if (book && !chapters.length && !loadingBook) { loadingBook = true; loadChapters(book).then(c => { chapters = c; loadingBook = false; draw(); }).catch(() => { loadingBook = false; draw(); }); }
  }
  function hide() { showing = false; radio.classList.remove('books'); tab.classList.remove('on'); }
  set.querySelectorAll('.tab:not([data-books])').forEach(t => t.addEventListener('click', hide, true));
  const open0 = Radio.open; Radio.open = function () { if (showing) hide(); return open0.apply(this, arguments); };

  tab.addEventListener('click', (e) => { e.stopPropagation(); show(); });
  body.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    e.stopPropagation();
    if (b.dataset.bshelf) { shelf = SHELVES.find(s => s.id === b.dataset.bshelf) || shelf; saved.shelf = shelf.id; save(); books = null; loadShelf(); return; }
    if (b.dataset.bbook) { const bk = books[+b.dataset.bbook]; if (!bk) return; if (book && book.id === bk.id && chapters.length) { audio.paused ? play() : pause(); } else start(bk, 0, 0); return; }
    if (b.dataset.bplay) {
      if (!book) return;
      if (!audio.paused) return pause();
      if (chapters.length) return play(audio.src ? 0 : saved.t || 0);
      return start(book, saved.ch || 0, saved.t || 0);
    }
    if (b.dataset.bk) step(+b.dataset.bk);
  });
  body.querySelector('.prog').addEventListener('click', (e) => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect(), len = isFinite(audio.duration) ? audio.duration : 0;
    if (len) { audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * len; keep(); }
  });
  window.addEventListener('pagehide', keep);
  window.Books = { pause: () => { if (!audio.paused) pause(); }, isPlaying: () => !audio.paused, show, hide };
})();
