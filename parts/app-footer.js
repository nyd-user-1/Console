/* AppShellFooter (2026-11-29): one definition, here; the Lab writes it with AppShellFooter.html(). It holds the ContextSwitcher Small
   Variant (left), Learn more (right) and the DetailPanel's frame (index.html?embed=1, hidden for now). The Lab's own script wires them. */
(() => {
  document.head.insertAdjacentHTML('beforeend', `<style>
  /* Bills / Bill History (2026-11-29): the crumbs sit in the dock at the frame's foot, left of the detail panel's tab rail, which starts after them */
  .dp-dock .crumb { position: absolute; top: 0; left: 0; z-index: 2; height: 52px; margin: 0; padding: 0 10px 0 16px; background: var(--as-surface); }
  /* Learn more (2026-11-29): the dock's right end, opposite the crumbs; it opens About this data for the open table */
  .dp-learn { position: absolute; top: 0; right: 0; z-index: 2; display: flex; align-items: center; height: 52px; padding: 0 18px 0 12px; background: var(--as-surface); font-size: 14px; font-weight: 500; color: var(--acc-text); }
  .dp-learn:hover { text-decoration: underline; text-underline-offset: 4px; }
  /* the frame-body stacks the page above the footer */
  .frame-body { display: flex; flex-direction: column; }
  .frame-body > .scroll { flex: 1; min-height: 0; height: auto; }
  .dp-dock { position: relative; flex-shrink: 0; height: 53px; overflow: hidden; border-top: 1px solid rgb(var(--as-ink-rgb)); border-radius: 0 0 15px 15px; background: var(--as-surface); }
  .dp-dock.anim { transition: height .5s ease-in-out; }
  .dp-dock iframe { display: block; width: 100%; height: 100%; border: 0; }
  /* 2026-11-29: the footer shows the breadcrumbs and Learn more only; the detail panel stays loaded in the dock, hidden, with nothing to open it until a new trigger is added */
  .dp-dock { height: 53px !important; }
  .dp-dock iframe { visibility: hidden; }
  .frame:has(.to-top.on) .dp-learn { right: 72px; }   /* clear of the UpArrowCircleButton while it shows */
</style>`);
  const chev = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  // o.labels: the two crumbs' names (the Lab: database and table; the API explorer: API and endpoint); o.frame: false leaves out the DetailPanel's frame
  window.AppShellFooter = { html: (o = {}) => { const [a, b] = o.labels || ['database', 'table']; return `<div class="dp-dock" id="dp-dock"><nav class="crumb" id="crumb"><button id="crumb-db" aria-label="Open another ${a}"><span></span>${chev}</button><span class="sl">/</span><button id="crumb-t" aria-label="Open another ${b}"><span></span>${chev}</button></nav><button type="button" class="dp-learn" id="dp-learn">Learn more</button>${o.frame === false ? '' : '<iframe id="dp-frame" src="index.html?embed=1" title="Details"></iframe>'}</div>`; } };
})();
