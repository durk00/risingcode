// DEEP SKY: WHOSE SKY, AND HOW CLOUDY (Dec 4, 2026, V182, William: "when it's cloudy out" and
// "if somebody, say in the UK, is using the app, if it would show their sky").
//
// WHOSE SKY. The rest of the app uses NOAA, which only covers the US, so place.js falls back to
// Happy Valley for a device outside the US. The sky doesn't need NOAA: it needs only where the
// device is. So when the app is set to "Where this device is" and place.js says the device is
// outside the US, Deep Sky asks the browser for the position itself (no second question: the
// person already allowed it) and uses that, rounded to a tenth of a degree. Set to Happy Valley,
// or location not allowed, it's Happy Valley's sky, and the page says so.
//
// HOW CLOUDY. The hourly cloud cover for tonight: NOAA's forecast in the US (the same numbers
// the weather station page shows), and outside the US Open-Meteo, which is free and needs no
// key. Kept for an hour. If neither answers, the page just doesn't show clouds.
(() => {
  const HOME = { lat: 40.8473, lon: -77.6858 };
  let own = null, asking = false;

  /** Where to work out the sky for: { lat, lon, label, us } */
  function spot() {
    const P = window.Place;
    if (P && P.mode() === 'here' && P.status() === 'outside') {
      if (!own && !asking && navigator.geolocation) {
        asking = true;
        navigator.geolocation.getCurrentPosition((pos) => {
          own = { lat: Math.round(pos.coords.latitude * 10) / 10, lon: Math.round(pos.coords.longitude * 10) / 10 };
          asking = false; if (window.DeepSky && DeepSky.refresh) DeepSky.refresh();
        }, () => { asking = false; }, { timeout: 20000, maximumAge: 6 * 3600e3 });
      }
      if (own) return { ...own, label: 'YOUR SKY', us: false };
    }
    if (P) {
      const home = P.lat === HOME.lat && P.lon === HOME.lon;
      const why = { denied: ' (location not allowed)', outside: ' (finding your position…)', unavailable: ' (can’t tell where you are)' }[P.status()] || '';
      // V183 (William: "you don't want it to say Center Hall"): the device's own spot is shown as
      // YOUR SKY, never by the town NOAA names for it, and never by coordinates. Only the Happy
      // Valley setting, or no location, says Happy Valley.
      return { lat: P.lat, lon: P.lon, label: home ? `HAPPY VALLEY, PA${P.mode() === 'here' ? why : ''}` : 'YOUR SKY', us: true };
    }
    return { ...HOME, label: 'HAPPY VALLEY, PA', us: true };
  }

  const hoursOf = (iso) => { const m = /P(?:(\d+)D)?T?(?:(\d+)H)?/.exec(iso || ''); return m ? (+(m[1] || 0)) * 24 + (+(m[2] || 0)) : 1; };
  let cache = { key: '', at: 0, hours: null };

  /** Hourly cloud cover as [{ t, pct }], or null. Calls back when it arrives. */
  function clouds(s, onReady) {
    const key = `${s.lat},${s.lon}`;
    if (cache.key === key && Date.now() - cache.at < 3600e3) return cache.hours;
    if (cache.key === key && cache.loading) return cache.hours;
    cache = { key, at: Date.now(), hours: null, loading: true };
    (async () => {
      let hours = null;
      try {
        if (s.us) {
          const pt = await (await fetch(`https://api.weather.gov/points/${s.lat.toFixed(4)},${s.lon.toFixed(4)}`)).json();
          const g = (await (await fetch(pt.properties.forecastGridData)).json()).properties;
          hours = [];
          for (const v of (g.skyCover && g.skyCover.values) || []) {
            const [st, d] = v.validTime.split('/'); const t0 = Date.parse(st);
            for (let k = 0; k < hoursOf(d); k++) hours.push({ t: t0 + k * 3600e3, pct: v.value });
          }
        } else {
          const j = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${s.lat}&longitude=${s.lon}&hourly=cloud_cover&forecast_days=2&timezone=GMT`)).json();
          hours = (j.hourly.time || []).map((t, i) => ({ t: Date.parse(t + 'Z'), pct: j.hourly.cloud_cover[i] }));
        }
      } catch (e) { hours = null; }
      cache = { key, at: Date.now(), hours: hours && hours.length ? hours : null, loading: false };
      if (onReady) onReady();
    })();
    return null;
  }

  /** The cloud cover at time t, from the hour it falls in; null if unknown. */
  function at(hours, t) {
    if (!hours) return null;
    const h = hours.find((x) => t >= x.t && t < x.t + 3600e3);
    return h && typeof h.pct === 'number' ? h.pct : null;
  }
  // NOAA's own breakpoints, as the weather pages use them.
  const words = (p) => p === null ? null : p >= 88 ? 'cloudy' : p >= 63 ? 'mostly cloudy' : p >= 38 ? 'partly cloudy' : 'clear';

  /** "Clear until 11 PM, then mostly cloudy until 3 AM, then clear" over the dark hours. */
  function summary(hours, start, end, clock) {
    if (!hours) return null;
    const runs = [];
    for (let t = Math.floor(start / 3600e3) * 3600e3; t < end; t += 3600e3) {   // on the hour, the way the forecast comes
      const w = words(at(hours, t)); if (!w) continue;
      if (runs.length && runs[runs.length - 1].w === w) runs[runs.length - 1].to = t + 3600e3;
      else runs.push({ w, from: t, to: t + 3600e3 });
    }
    if (!runs.length) return null;
    if (runs.length === 1) return `Clouds: ${runs[0].w} all night`;
    return 'Clouds: ' + runs.map((r, i) => i === 0 ? `${r.w} until ${clock(r.to)}` : i === runs.length - 1 ? `then ${r.w}` : `then ${r.w} until ${clock(r.to)}`).join(', ');
  }

  window.DeepSkyClouds = { spot, clouds, at, words, summary };
})();
