/* The DetailPanel's Charts tab (2026-11-30): Data Commons Web Components (datacommons.org/datacommons.js, loaded when the tab first opens)
   for one variable of a Data Commons topic. DCCharts.render(el, { topic, title, combo, pick, live }); a null topic adds a Topic picker.
   Which variables can be charted, and where: parts/datacommons-charts-data.js. */
window.DCCharts = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const loading = {};
  const load = src => loading[src] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loading[src]; s.remove(); no(new Error(src)); }; document.head.appendChild(s); });
  // a count for the whole country would flatten New York's line, so counts draw one place
  const isCount = id => /^(Count|Amount|Annual|MarginOfError_Count)_/.test(id);
  function cards([id, name, states, countries, usa, ny, few]) {
    const n = (window.DC_FACETS?.[id] || []).length, fx = n ? `<div class="dcw-fx"><button type="button" class="link-wipe" data-fx="${esc(id)}">Explore other facets (${n})</button><span class="dcw-fxon" data-fxon="${esc(id)}"></span></div>` : '';
    const v = esc(id), area = states >= 10 ? 'parentPlace="country/USA" childPlaceType="State"' : countries >= 10 ? 'parentPlace="Earth" childPlaceType="Country"' : '';
    const places = [usa > 1 && 'country/USA', ny > 1 && 'geoId/36'].filter(Boolean), where = { 'country/USA': 'United States', 'geoId/36': 'New York' };
    const line = isCount(id) ? places.slice(0, 1) : places, one = usa ? 'country/USA' : ny ? 'geoId/36' : '';
    const out = [];
    if (area) out.push(`<div class="dcw-card">${fx}<datacommons-map header="${esc(name)}" ${area} variable="${v}" allowZoom></datacommons-map></div>`);
    if (line.length) out.push(`<div class="dcw-card">${fx}<datacommons-line header="${esc(name)}: ${line.map(p => where[p]).join(' and ')}" places="${line.join(' ')}" variables="${v}"></datacommons-line></div>`);
    if (area) out.push(`<div class="dcw-card">${fx}<datacommons-bar header="${esc(name)}: highest" ${area} variables="${v}" maxPlaces="10" sort="descending" horizontal></datacommons-bar></div>`,
      `<div class="dcw-card">${fx}<datacommons-ranking header="${esc(name)}" ${area} variable="${v}" showHighestLowest></datacommons-ranking></div>`);
    if (!out.length && few) out.push(`<div class="dcw-card">${fx}<datacommons-bar header="${esc(name)}" places="${esc(few)}" variables="${v}"></datacommons-bar></div>`,
      `<div class="dcw-card">${fx}<datacommons-line header="${esc(name)} over time" places="${esc(few)}" variables="${v}"></datacommons-line></div>`);
    if (!out.length && one) out.push(`<div class="dcw-card short">${fx}<datacommons-highlight header="${esc(name)}: ${where[one]}" place="${one}" variable="${v}"></datacommons-highlight></div>`);
    return out.join('');
  }
  function render(el, o) {
    el.innerHTML = '';
    Promise.all([load('parts/datacommons-charts-data.js'), load('parts/datacommons-facets.js'), load('parts/dc-chart-links.js'), load('https://datacommons.org/datacommons.js')]).then(() => {
      const D = window.DC_CHARTS, T = Object.keys(D);
      let topic = o.topic || T.find(t => t === 'Demographics') || T[0], at = 0;
      const draw = () => {
        if (!o.live()) return;
        const V = D[topic];
        if (!V) { el.innerHTML = `<p class="dx-none">No charts for ${esc(o.title)}.</p>`; return; }
        el.innerHTML = `<div class="dcw-pick">${o.combo('dctopic', 'Topic', T, T.indexOf(topic))}${o.combo('dcvar', 'Variable', V.map(v => v[1]), at)}</div><div class="dcw-grid">${cards(V[at])}</div>`;
      };
      o.pick.dctopic = i => { topic = T[i]; at = 0; draw(); };
      o.pick.dcvar = i => { at = i; draw(); };
      draw();
    }).catch(() => { if (o.live()) el.innerHTML = '<p class="dx-none">The charts could not be loaded from datacommons.org.</p>'; });
  }
  const chosen = {};
  function facetDialog(id) {
    let dlg = document.getElementById('dcw-facet');
    if (!dlg) { document.body.insertAdjacentHTML('beforeend', '<dialog class="dcw-dlg" id="dcw-facet"></dialog>'); dlg = document.getElementById('dcw-facet'); }
    const F = window.DC_FACETS?.[id] || [], cur = chosen[id] ?? -1;
    const opt = (i, body) => `<label class="dcw-opt"><input type="radio" name="dcw-f" value="${i}"${cur === i ? ' checked' : ''}><span>${body}</span></label>`;
    dlg.innerHTML = `<h2>Select a facet</h2><p class="dcw-sub">Select the facet that you would like to use to plot “${esc(id)}”</p><form method="dialog">` +
      opt(-1, 'Plot data points using one or more of the facets below to maximize coverage.') +
      F.map(([src, imp, meth, from, to], i) => opt(i, `<b>${esc(src || 'Source not named')}</b>${imp ? `<small>${esc(imp)}</small>` : ''}${meth ? `<small>${esc(meth)}</small>` : ''}${from ? `<small>Date range • ${esc(from)}${to && to !== from ? ` – ${esc(to)}` : ''}</small>` : ''}`)).join('') +
      `<div class="dcw-acts"><button type="button" class="dcw-cancel">Cancel</button><button type="submit" class="dcw-update">Update</button></div></form>`;
    dlg.querySelector('.dcw-cancel').onclick = () => dlg.close();
    dlg.querySelector('form').onsubmit = () => {
      const i = +dlg.querySelector('input[name="dcw-f"]:checked').value; chosen[id] = i;
      document.querySelectorAll(`[data-fxon="${CSS.escape(id)}"]`).forEach(el => { el.textContent = i < 0 ? '' : `Facet: ${F[i][0]}${F[i][3] ? `, ${F[i][3]}${F[i][4] && F[i][4] !== F[i][3] ? `–${F[i][4]}` : ''}` : ''}`; });
    };
    dlg.showModal();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-fx]'); if (b) facetDialog(b.dataset.fx); });
  return { render, cards };
})();
