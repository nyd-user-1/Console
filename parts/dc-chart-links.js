/* Data Commons chart footers (2026-11-30): the Download, API code and Explore links under each Data Commons chart lose their hover
   underline and take a muted grey ground with rounded corners instead. The charts draw inside their own shadow roots, so a page's CSS
   can't reach the links; this adds one <style> to each chart's shadow root. Loaded by blog.html and by parts/datacommons-charts.js
   (the DetailPanel's Charts tab). */
(() => {
  if (window.DCChartLinks) return;
  const TAGS = ['datacommons-line', 'datacommons-bar', 'datacommons-map', 'datacommons-ranking', 'datacommons-highlight', 'datacommons-pie', 'datacommons-scatter', 'datacommons-gauge', 'datacommons-slider'];
  const CSS = `
    .outlink-item { padding: 2px 8px; border-radius: 6px; transition: background-color .15s; }
    .outlink-item:hover { background: rgba(var(--as-ink-rgb, 0,0,0), .08); }
    .outlink-item a, .outlink-item a:hover, .outlink-item a:focus { text-decoration: none !important; }`;
  const done = new WeakSet();
  const dress = el => { const r = el.shadowRoot; if (!r || done.has(r)) return; const s = document.createElement('style'); s.textContent = CSS; r.appendChild(s); done.add(r); };
  const scan = () => document.querySelectorAll(TAGS.join(',')).forEach(dress);
  // a chart gets its shadow root when datacommons.js defines its tag, so scan then, and whenever charts are added
  TAGS.forEach(t => customElements.whenDefined(t).then(() => requestAnimationFrame(scan)));
  new MutationObserver(() => requestAnimationFrame(scan)).observe(document.documentElement, { childList: true, subtree: true });
  window.DCChartLinks = { scan };
})();
