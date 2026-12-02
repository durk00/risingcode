// LOOK IT UP (V146): Shield's checks rebuilt with no AI model. Two kinds of result only:
//   READ HERE      a public record this page fetches and shows as it came, with its source
//                  named and linked (NHTSA for vehicles).
//   LOOK IT UP ↗   a source that won't let a web page read it (BBB, review sites, Pennsylvania's
//                  contractor and business registries). We open it on its own site with the
//                  search filled in where its address allows, and never claim a result.
// Anything with no public source (a fair price, a car's value) says "not available here".
// V151: no separate Restaurants area. Restaurants are looked up under ANY BUSINESS (BBB, Google,
//   Yelp, PA registry), #food opens ANY BUSINESS.
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const enc = encodeURIComponent;
  const ext = (href, text) => `<a class="ext" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;
  const na = (t) => `<span class="na">${esc(t)}</span>`;
  async function getJson(url, ms) {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), ms || 20000) : 0;
    try {
      const r = await fetch(url, ctl ? { signal: ctl.signal } : {});
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { if (timer) clearTimeout(timer); }
  }

  // ---- areas: tap one to open it; the pick is remembered, and #car etc. opens one directly
  const AREAS = ['car', 'home', 'biz'];
  function show(a) {
    if (AREAS.indexOf(a) < 0) return;
    document.querySelectorAll('.area').forEach((b) => b.classList.toggle('on', b.getAttribute('data-area') === a));
    AREAS.forEach((x) => $(x).classList.toggle('on', x === a));
    try { localStorage.setItem('risingcode_lookup_area', a); } catch (e) {}
  }
  document.querySelectorAll('.area').forEach((b) => b.addEventListener('click', () => show(b.getAttribute('data-area'))));

  // ---- VEHICLES: NHTSA's public APIs (no key, readable by a page): vPIC decodes a VIN,
  // then recalls, owner complaints and NCAP crash-test stars for that year, make and model.
  // V150: everything is shown in plain English, read straight from those records (no AI,
  // nothing added), and the links go to NHTSA's own pages for people, not the raw API data.
  const NHTSA = 'https://api.nhtsa.gov';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (y, m, d) => (m >= 1 && m <= 12 && d >= 1 && d <= 31) ? MONTHS[m - 1] + ' ' + d + ', ' + y : '';
  // NHTSA writes recall dates day first (17/01/2020) and complaint dates month first (11/11/2026).
  const recallDate = (s) => { const m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? fmtDate(+m[3], +m[2], +m[1]) : ''; };
  const complaintDate = (s) => { const m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? fmtDate(+m[3], +m[1], +m[2]) : ''; };
  const complaintSort = (s) => { const m = /^(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ''); return m ? +(m[3] + m[1] + m[2]) : 0; };
  // NHTSA's part names come in capitals ("AIR BAGS: AIR BAG/RESTRAINT CONTROL MODULE"); read them as
  // ordinary words, keeping the usual abbreviations in capitals.
  const KEEP = { ABS: 1, ECU: 1, ECM: 1, PCM: 1, TPMS: 1, LED: 1, HID: 1, EV: 1, HVAC: 1, CVT: 1, VIN: 1, GPS: 1, USB: 1, ADAS: 1, AC: 1, DC: 1, '4WD': 1, AWD: 1, FWD: 1, RWD: 1, SRS: 1, USA: 1, US: 1, UK: 1 };
  const words = (s) => String(s || '').toLowerCase().replace(/[a-z0-9]+/g, (w) => KEEP[w.toUpperCase()] ? w.toUpperCase() : w);
  const capFirst = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const partName = (s) => { const g = String(s || '').split(':').map((p) => words(p).trim()).filter(Boolean); return g.length ? capFirst(g[0]) + (g.length > 1 ? ': ' + g.slice(1).join(', ') : '') : ''; };
  const partList = (s) => String(s || '').split(',').map((p) => capFirst(words(p).trim())).filter(Boolean);
  const clean = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  const rated = (v) => /^[1-5]$/.test(String(v == null ? '' : v));
  const starsTxt = (v) => `<span class="stars">${'★'.repeat(+v)}${'☆'.repeat(5 - v)}</span> ${v} star${+v === 1 ? '' : 's'}`;
  const nhtsaVehicle = (y, mk, md) => `https://www.nhtsa.gov/vehicle/${enc(y)}/${enc(mk)}/${enc(md)}`;
  const nhtsaId = (id) => 'https://www.nhtsa.gov/recalls?nhtsaId=' + enc(id);
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : (many || one + 's'));

  function recallCard(x) {
    const warn = [];
    if (x.parkIt) warn.push('NHTSA says don’t drive it: park it until it’s fixed.');
    if (x.parkOutSide) warn.push('NHTSA says park it outside, away from buildings, until it’s fixed.');
    const when = recallDate(x.ReportReceivedDate);
    return `<div class="card"><b>${esc(partName(x.Component) || 'Recall')}</b>
      <div class="meta">Recall ${esc(x.NHTSACampaignNumber)}${when ? ' · announced ' + esc(when) : ''}${x.Manufacturer ? ' · by ' + esc(clean(x.Manufacturer)) : ''}</div>
      ${warn.map((w) => `<div class="row warn">${esc(w)}</div>`).join('')}
      ${clean(x.Summary) ? `<div class="row"><span class="lbl">What’s wrong:</span> ${esc(clean(x.Summary))}</div>` : ''}
      ${clean(x.Consequence) ? `<div class="row"><span class="lbl">What can happen:</span> ${esc(clean(x.Consequence))}</div>` : ''}
      ${clean(x.Remedy) ? `<div class="row"><span class="lbl">The fix:</span> ${esc(clean(x.Remedy))}</div>` : ''}
      ${x.overTheAirUpdate ? '<div class="row">NHTSA lists this fix as an over-the-air software update.</div>' : ''}
      <div class="links">${ext(nhtsaId(x.NHTSACampaignNumber), 'This recall on NHTSA')}</div></div>`;
  }

  function complaintCard(c) {
    const filed = complaintDate(c.dateComplaintFiled), happened = complaintDate(c.dateOfIncident);
    const what = [];
    if (c.crash) what.push('a crash');
    if (c.fire) what.push('a fire');
    if (+c.numberOfInjuries > 0) what.push(plural(+c.numberOfInjuries, 'injury', 'injuries'));
    if (+c.numberOfDeaths > 0) what.push(plural(+c.numberOfDeaths, 'death'));
    const parts = partList(c.components);
    return `<div class="card cmp"><div class="meta">Filed ${esc(filed || 'date not given')}${happened && happened !== filed ? ' · happened ' + esc(happened) : ''}</div>
      ${parts.length ? `<div class="row"><span class="lbl">Part:</span> ${esc(parts.join(', '))}</div>` : ''}
      <div class="row">${what.length ? '<span class="warn">Reported ' + esc(what.join(', ')) + '.</span>' : 'No crash, fire or injury reported.'}</div>
      ${clean(c.summary) ? `<div class="row said">“${esc(clean(c.summary))}”</div>` : ''}
      <div class="links">${ext(nhtsaId(c.odiNumber), 'Complaint ' + c.odiNumber + ' on NHTSA')}</div></div>`;
  }

  function ratingCard(v, r, page) {
    let rows = '';
    if (!r) rows = '<div class="row">Couldn’t read this rating right now.</div>';
    else {
      const line = (label, val, extra) => rated(val) ? `<div class="row"><span class="lbl">${label}:</span> ${starsTxt(val)}${extra || ''}</div>` : '';
      const sub = (pairs) => { const s = pairs.filter((p) => rated(p[1])).map((p) => p[0] + ' ' + plural(+p[1], 'star')); return s.length ? ' <span class="sub">(' + s.join(', ') + ')</span>' : ''; };
      rows += `<div class="row"><span class="lbl">Overall:</span> ${rated(r.OverallRating) ? starsTxt(r.OverallRating) : na('Not rated')}</div>`;
      rows += line('Front crash', r.OverallFrontCrashRating, sub([['driver', r.FrontCrashDriversideRating], ['passenger', r.FrontCrashPassengersideRating]]));
      rows += line('Side crash', r.OverallSideCrashRating, sub([['front seat', r['combinedSideBarrierAndPoleRating-Front']], ['rear seat', r['combinedSideBarrierAndPoleRating-Rear']]]));
      rows += line('Side pole crash', r.SidePoleCrashRating);
      const risk = typeof r.RolloverPossibility === 'number' && r.RolloverPossibility > 0 ? ' <span class="sub">(rollover risk ' + (Math.round(r.RolloverPossibility * 1000) / 10) + '%)</span>' : '';
      rows += line('Rollover', r.RolloverRating, risk);
      if (rated(r.RolloverRating) && /tip/i.test(r.dynamicTipResult || '')) rows += `<div class="row sub">In the tip-over test: ${/^no tip$/i.test(r.dynamicTipResult) ? 'it didn’t tip' : esc(words(r.dynamicTipResult))}.</div>`;
      const tech = [['Stability control', r.NHTSAElectronicStabilityControl], ['Forward collision warning', r.NHTSAForwardCollisionWarning], ['Lane departure warning', r.NHTSALaneDepartureWarning]]
        .filter((t) => t[1] && !/not rated|^$/i.test(t[1])).map((t) => t[0] + ': ' + esc(words(t[1])));
      if (tech.length) rows += `<div class="row sub">${tech.join(' · ')}</div>`;
    }
    return `<div class="card"><b>${esc(v.VehicleDescription)}</b>${rows}<div class="links">${ext(page, 'Ratings on NHTSA')}</div></div>`;
  }

  let cmpList = [], cmpShown = 0;
  const CMP_STEP = 10;
  function moreComplaints() {
    const box = $('cmpList'), btn = $('cmpMore');
    if (!box) return;
    const next = cmpList.slice(cmpShown, cmpShown + CMP_STEP);
    box.insertAdjacentHTML('beforeend', next.map(complaintCard).join(''));
    cmpShown += next.length;
    if (btn) {
      const left = cmpList.length - cmpShown;
      if (left > 0) btn.textContent = 'SHOW ' + Math.min(CMP_STEP, left) + ' MORE (' + left + ' left)';
      else btn.parentNode.removeChild(btn);
    }
  }
  $('carOut').addEventListener('click', (ev) => { if (ev.target && ev.target.id === 'cmpMore') { ev.preventDefault(); moreComplaints(); } });

  $('carForm').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const out = $('carOut');
    let vin = $('carVin').value.trim().toUpperCase(), year = $('carYear').value.trim(), make = $('carMake').value.trim(), model = $('carModel').value.trim();
    let decoded = '';
    if (vin) {
      if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) { out.innerHTML = '<p class="help">A VIN is 17 letters and numbers (never I, O or Q).</p>'; return; }
      out.innerHTML = '<p class="help">Decoding the VIN with NHTSA…</p>';
      try {
        const v = ((await getJson('https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended/' + vin + '?format=json')).Results || [])[0] || {};
        if (!v.ModelYear || !v.Make || !v.Model) { out.innerHTML = '<p class="help">NHTSA couldn’t decode that VIN to a year, make and model. Check it, or enter them below it.</p>'; return; }
        year = v.ModelYear; make = v.Make; model = v.Model;
        const facts = [];
        if (v.BodyClass) facts.push(['Body', v.BodyClass]);
        if (v.DisplacementL && isFinite(+v.DisplacementL)) facts.push(['Engine', (+v.DisplacementL).toFixed(1) + ' liter' + (v.EngineCylinders ? ', ' + v.EngineCylinders + ' cylinders' : '')]);
        if (v.FuelTypePrimary) facts.push(['Fuel', v.FuelTypePrimary]);
        if (v.DriveType) facts.push(['Drive', v.DriveType]);
        if (v.PlantCity) facts.push(['Built in', words(v.PlantCity).replace(/(^|\s)\S/g, (c) => c.toUpperCase()) + (v.PlantCountry ? ', ' + words(v.PlantCountry).replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : '')]);
        decoded = `<div class="card"><b>${esc([year, make, model, v.Trim].filter(Boolean).join(' '))}</b>
          ${facts.map((f) => `<div class="row"><span class="lbl">${esc(f[0])}:</span> ${esc(f[1])}</div>`).join('')}
          <p class="src">VIN ${esc(vin)}, decoded by NHTSA. The recalls below are for every ${esc(year + ' ' + make + ' ' + model)}. To see whether this exact car still has one that hasn’t been fixed, enter the VIN on ${ext('https://www.nhtsa.gov/recalls', 'NHTSA’s recall page')}.</p></div>`;
      } catch (e) { out.innerHTML = '<p class="help">Couldn’t reach NHTSA right now. Try again in a minute.</p>'; return; }
    }
    if (!/^(19|20)\d\d$/.test(year) || !make || !model) { out.innerHTML = '<p class="help">Enter a VIN, or the year, make and model.</p>'; return; }
    out.innerHTML = decoded + '<p class="help">Reading NHTSA records…</p>';
    const q = `make=${enc(make)}&model=${enc(model)}&modelYear=${enc(year)}`;
    const page = nhtsaVehicle(year, make, model);
    const [rec, comp, rat] = await Promise.all([`${NHTSA}/recalls/recallsByVehicle?${q}`, `${NHTSA}/complaints/complaintsByVehicle?${q}`,
      `${NHTSA}/SafetyRatings/modelyear/${enc(year)}/make/${enc(make)}/model/${enc(model)}`].map((u) => getJson(u).catch(() => null)));
    const title = esc(`${year} ${make} ${model}`);
    let html = decoded;
    html += `<div class="links top">${ext(page, 'The ' + year + ' ' + make + ' ' + model + ' on NHTSA')}</div>`;
    // recalls
    const recs = rec ? (rec.results || []) : [];
    html += `<h2>RECALLS${rec ? ' (' + recs.length + ')' : ''}</h2>`;
    if (!rec) html += `<p class="help">Couldn’t read recalls right now.</p>`;
    else if (!recs.length) html += `<p class="help">NHTSA lists no recalls for the ${title}. (If the model name doesn’t match NHTSA’s spelling it finds nothing, so a VIN is surer.)</p>`;
    else html += recs.map(recallCard).join('');
    // complaints: counted from the records, then the owners' own words, newest first
    html += `<h2>OWNER COMPLAINTS</h2>`;
    cmpList = []; cmpShown = 0;
    if (!comp) html += `<p class="help">Couldn’t read complaints right now.</p>`;
    else {
      const list = (comp.results || []).slice().sort((a, b) => complaintSort(b.dateComplaintFiled) - complaintSort(a.dateComplaintFiled));
      if (!list.length) html += `<p class="help">NHTSA lists no owner complaints for the ${title}.</p>`;
      else {
        const sum = (k) => list.reduce((n, c) => n + (+c[k] || 0), 0), cnt = (k) => list.filter((c) => c[k]).length;
        const parts = {};
        list.forEach((c) => partList(c.components).forEach((p) => { parts[p] = (parts[p] || 0) + 1; }));
        const top = Object.keys(parts).sort((a, b) => parts[b] - parts[a]).slice(0, 5);
        html += `<div class="card"><b>${plural(list.length, 'complaint')} filed with NHTSA</b>
          <div class="row">Involving a crash: ${cnt('crash')} · Involving a fire: ${cnt('fire')}</div>
          <div class="row">Injuries reported: ${sum('numberOfInjuries')} · Deaths reported: ${sum('numberOfDeaths')}</div>
          <div class="row"><span class="lbl">Parts named most:</span> ${top.map((p) => esc(p) + ' (' + parts[p] + ')').join(', ')}</div>
          <div class="meta">These are owners’ own reports, in their own words. NHTSA doesn’t confirm them.</div></div>
          <h2>NEWEST FIRST</h2><div id="cmpList"></div>${list.length > CMP_STEP ? '<button class="go more" id="cmpMore" type="button">SHOW MORE</button>' : ''}`;
        cmpList = list;
      }
    }
    // crash tests
    html += `<h2>CRASH-TEST STARS</h2>`;
    if (!rat) html += `<p class="help">Couldn’t read crash-test ratings right now.</p>`;
    else if (!(rat.Results || []).length) html += `<p class="help">NHTSA has no crash-test ratings for the ${title}.</p>`;
    else {
      const det = await Promise.all(rat.Results.slice(0, 4).map((v) => getJson(`${NHTSA}/SafetyRatings/VehicleId/${v.VehicleId}`).then((j) => ({ v, r: (j.Results || [])[0] || {} }), () => ({ v, r: null }))));
      html += det.map(({ v, r }) => ratingCard(v, r, page)).join('');
    }
    html += `<p class="src">Read from NHTSA’s public records just now. Nothing here is scored, judged or added.</p>`;
    // value: no public source
    html += `<h2>PRICE &amp; VALUE</h2><div class="lookup"><b>${na('Not available here')}</b><span>There’s no free public record of what a used car is worth, so this page won’t show a number. Check it yourself: </span><div class="links">${ext('https://www.kbb.com/', 'Kelley Blue Book')}${ext('https://www.edmunds.com/', 'Edmunds')}${ext('https://www.jdpower.com/cars', 'J.D. Power')}</div></div>`;
    out.innerHTML = html;
    if (cmpList.length) moreComplaints();
  });

  // ---- CONTRACTORS and ANY BUSINESS: lookups that open on the source's own site.
  function lookup(name, what, href, how) {
    return `<div class="lookup"><b>${esc(name)} ↗</b><span>${esc(what)}${how ? ' ' + esc(how) : ''}</span><div class="links">${ext(href, 'Open ' + name)}</div></div>`;
  }
  function common(n, c) {
    return lookup('Better Business Bureau', 'BBB rating, accreditation and complaints filed with the BBB.', 'https://www.bbb.org/search?find_text=' + enc(n) + (c ? '&find_loc=' + enc(c) : ''), 'Opens with your search filled in.') +
      lookup('Google reviews', 'Customers’ own reviews and star average on Google Maps.', 'https://www.google.com/maps/search/?api=1&query=' + enc(n + (c ? ' ' + c : '')), 'Opens with your search filled in.') +
      lookup('Yelp reviews', 'Customers’ own reviews on Yelp.', 'https://www.yelp.com/search?find_desc=' + enc(n) + (c ? '&find_loc=' + enc(c) : ''), 'Opens with your search filled in.');
  }
  // V173 (William: the old note was confusing, since the buttons DO open the real reviews): say what they do, plainly.
  const NOTE = '<p class="src">Each button opens that site with your search already filled in, so you see the real reviews and records there. For the contractor registration, type the name on the page it opens.</p>';
  // V172: the hiring checklist's numbers, readable at a glance
  if (!document.getElementById('hire-css')) { const st = document.createElement('style'); st.id = 'hire-css'; st.textContent = '.lookup ol.hire { margin: 10px 0 2px; padding-left: 22px; } .lookup ol.hire li { margin: 0 0 8px; line-height: 1.45; }'; document.head.appendChild(st); }
  const BIZ_NOTE = '<p class="src">Each button opens that site with your search already filled in, so you see the real reviews there. Put the town and state in too, like Centre Hall, PA, so you get the right one.</p>';
  function need(n, out) { if (n) return true; out.innerHTML = '<p class="help">Enter a name first.</p>'; return false; }
  $('homeForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const n = $('homeName').value.trim().slice(0, 80), c = $('homeCity').value.trim().slice(0, 60), out = $('homeOut');
    if (!need(n, out)) return;
    out.innerHTML = `<h2>CHECKS FOR “${esc(n)}”</h2>` +
      // V171 (William): PALS removed. Pennsylvania doesn't license plumbers, electricians or general
      // contractors statewide, so a contractor almost never shows up there, and an empty result looked
      // like a red flag that isn't one. The Attorney General's registration is the check that matters.
      lookup('PA Home Improvement Contractor registration', 'Pennsylvania law requires most home-improvement contractors (those doing $5,000 or more of work a year) to register with the state Attorney General. A contractor who should be registered and isn’t is a red flag. Their registration number, which starts with PA, belongs on their contract and ads.', 'https://hicsearch.attorneygeneral.gov/', 'Step 1: open the page. Step 2: type the contractor’s name or PA number in the search box. Step 3: check that the name and town match.') +
      common(n, c) +
      // V172 (William: "the common sense your brother would tell you before you hired somebody"). There's no
      // public record of what local jobs cost, so no price is shown; this is how to get a fair one yourself.
      `<h2>BEFORE YOU HIRE</h2><div class="lookup"><span>There’s no public record of what jobs cost around here, so this page won’t show a price. Here’s how to get a fair one:</span><ol class="hire">` +
      ['Get at least three written quotes for the same job. Same job, same materials, so you can compare.',
       'Be careful with a quote far below the others. Ask what they left out.',
       'Don’t pay most of it up front. Pay a deposit, then as the work gets done.',
       'Get a written contract with the price, the start and finish dates, and their PA registration number. In Pennsylvania you have three business days to cancel a home-improvement contract.',
       'Ask to see proof of insurance before they start.',
       'Pay by check or card, never cash, and keep the receipts.',
       'Be wary of anyone who knocks on your door, especially after a storm, or pushes you to decide today.',
       'Ask for two or three past customers you can call, and call them.'].map((t) => `<li>${esc(t)}</li>`).join('') +
      `</ol></div>` + NOTE;
  });
  $('bizForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const n = $('bizName').value.trim().slice(0, 80), c = $('bizCity').value.trim().slice(0, 60), out = $('bizOut');
    if (!need(n, out)) return;
    // V170 (William): the PA business registry only opened its blank search page, and CFPB complaints
    // were too much for a pizza shop. ANY BUSINESS is now the three that open straight to the answer.
    out.innerHTML = `<h2>CHECKS FOR “${esc(n)}”</h2>` + common(n, c) + BIZ_NOTE;
  });
  // open the area from #car etc., else the last one used (after everything above is set up)
  let first = (location.hash || '').slice(1);
  if (AREAS.indexOf(first) < 0 && first !== 'food') { try { first = localStorage.getItem('risingcode_lookup_area') || ''; } catch (e) {} }
  if (first === 'food') first = 'biz';   // old links, or a saved pick, of the Restaurants area
  show(AREAS.indexOf(first) < 0 ? 'car' : first);
})();
