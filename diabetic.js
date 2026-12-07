// KITCHEN: DIABETIC-FRIENDLY SWAPS (Dec 7, 2026, V199). William: "Isn't there another way for the
// app to give you diabetic friendly recipes? ... it could be right under that search bar", and
// from what Chris worked out: "Instead of white flour for a diabetic, you use almond flour ... You
// can make cake with it ... thin crust pizza ... Or monk fruit. Instead of artificial sweetener or
// sugar."
//
// No free recipe source gives carb counts without a key or a server, and a made-up carb count is
// the one thing not to hand a diabetic. So this doesn't count carbs. With the box under the search
// bar ticked, each recipe (the built-in ideas and TheMealDB's) shows the swaps for the high-carb
// ingredients it actually uses: flour to almond flour, sugar to monk fruit, rice to cauliflower
// rice, and so on. Nothing is hidden or reordered; the swaps go on the card. The choice is kept on
// the device. Below the box, one line says what this is and isn't, with the American Diabetes
// Association's free Diabetes Food Hub for vetted recipes with full nutrition.
(() => {
  const KEY = 'risingcode_diabetic';
  // [what it matches, what it never matches, the swap]. First match wins for an ingredient.
  const SWAPS = [
    [/\b(plain|all[- ]purpose|self[- ]rais\w*|white|bread|strong|cake|wholemeal|whole[- ]wheat)?\s*flour\b/, /\b(almond|coconut|corn|rice|chickpea|gram|tapioca|potato)\s+flour\b/, 'almond flour (bakes heavier; most recipes want an extra egg or a little more binding)'],
    [/\b(caster|granulated|brown|white|icing|powdered|demerara|muscovado|light brown|dark brown)?\s*sugar\b/, /\bsugar snap\b/, 'monk fruit sweetener (read the label: many are blended with erythritol)'],
    [/\b(honey|maple syrup|golden syrup|corn syrup|treacle|molasses|agave)\b/, null, 'monk fruit syrup'],
    [/\brice\b/, /\brice (vinegar|wine|paper|noodles?)\b|\bwild rice\b/, 'cauliflower rice'],
    [/\b(pasta|spaghetti|noodles?|macaroni|penne|fettuccine|linguine|tagliatelle|rigatoni|fusilli|farfalle|lasagne|lasagna|orzo|vermicelli)\b/, null, 'zucchini noodles or spaghetti squash'],
    [/\bpotato(es)?\b/, /\bsweet potato|potato starch\b/, 'cauliflower, mashed or roasted, or turnips'],
    [/\bsweet potato(es)?\b/, null, 'roasted butternut squash in a smaller portion, or cauliflower'],
    [/\b(bread ?crumbs|breadcrumbs|panko)\b/, null, 'almond flour, or crushed pork rinds for a crust'],
    [/\b(bread|buns?|rolls?|baguette|ciabatta|pita|naan)\b/, /\bbread ?crumbs|breadcrumbs\b/, 'lettuce wraps or a low-carb bread'],
    [/\btortillas?\b|\bwraps?\b/, null, 'lettuce wraps or low-carb tortillas'],
    [/\b(cornstarch|corn ?flour|cornflour|potato starch)\b/, null, 'a pinch of xanthan gum to thicken'],
    [/\b(pizza dough|puff pastry|shortcrust|pastry|pie crust)\b/, null, 'an almond-flour crust'],
  ];

  let on = false;
  try { on = localStorage.getItem(KEY) === '1'; } catch (e) {}

  /** The swaps for these ingredient names, one per kind, in the order they appear. */
  function swapsFor(names) {
    const out = [], seen = new Set();
    for (const raw of names || []) {
      const n = String(raw || '').toLowerCase();
      for (let i = 0; i < SWAPS.length; i++) {
        const [hit, not, swap] = SWAPS[i];
        if (!hit.test(n) || (not && not.test(n))) continue;
        if (!seen.has(i)) { seen.add(i); out.push({ from: String(raw).trim(), to: swap }); }
        break;
      }
    }
    return out;
  }
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /** The swaps box for a recipe card; shown only while the box under the search bar is ticked. */
  function box(names) {
    const s = swapsFor(names);
    return `<div class="dia-swaps">${s.length
      ? `<b>DIABETIC SWAPS</b><ul>${s.map((x) => `<li>${esc(x.from)} → ${esc(x.to)}</li>`).join('')}</ul>`
      : '<b>DIABETIC SWAPS</b> none needed: nothing in this one is flour, sugar, rice, pasta, potato or bread.'}</div>`;
  }

  const css = `
  #kitchen .dia { display: flex; align-items: center; gap: 10px; margin: 12px 0 0; font-weight: 700; color: #e8eef4; cursor: pointer; }
  #kitchen .dia input { width: 22px; height: 22px; flex: 0 0 22px; padding: 0; accent-color: #ffb84a; }
  #kitchen .dia-note { display: none; color: #93a4b4; font-size: 13px; margin: 6px 0 0; line-height: 1.5; }
  #kitchen .dia-note a { color: #ffb84a; }
  #kitchen .dia-swaps { display: none; border: 2px solid #ffb84a; border-radius: 8px; padding: 6px 10px; margin: 8px 0; font-size: 14px; }
  #kitchen .dia-swaps ul { margin: 4px 0 0 1.1em; padding: 0; }
  #kitchen.dia-on .dia-note, #kitchen.dia-on .dia-swaps { display: block; }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function mount() {
    const k = document.getElementById('kitchen'), form = k && k.querySelector('form');
    if (!form || k.querySelector('.dia')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `<label class="dia"><input type="checkbox" id="kitchen-dia"${on ? ' checked' : ''}> Diabetic-friendly: show low-carb swaps</label>
      <p class="dia-note">Swaps go by each recipe's ingredients, with no carb counts: almond flour for flour, monk fruit for sugar, cauliflower rice for rice, and so on. Portions still count, so go by your own readings. For recipes made for diabetes, with full nutrition, see the American Diabetes Association's free <a href="https://diabetesfoodhub.org" target="_blank" rel="noopener">Diabetes Food Hub</a>.</p>`;
    form.after(...wrap.childNodes);
    k.classList.toggle('dia-on', on);
    k.querySelector('#kitchen-dia').addEventListener('change', (e) => {
      on = !!e.target.checked; k.classList.toggle('dia-on', on);
      try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (err) {}
    });
  }
  mount();
  window.Diabetic = { swapsFor, box, isOn: () => on };
})();
