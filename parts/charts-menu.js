/* The SideBarMenu's Charts group (2026-11-29): nsrgpt's sidebar tree (components/sidebar/SideBarMenuItem.tsx SideBarMenuGroup):
   a row with a chevron folds its pages open and shut; open, they hang off it on tree lines, the trunk down from the row and a
   rounded elbow turning into each page. Shut on every load, open on a chart's own page. One script for every page: it adds the
   group under the Lab row. The charts are in nsrgpt's own order. */
window.CHARTS = [
  ['scatter', 'Scatter Plot'],
  ['stacked-area', 'Stacked Area Chart'],
  ['bar', 'Bar Chart'],
  ['scatter-log', 'Scatter Plot, Log Axes'],
  ['heatmap', 'Heatmap'],
  ['scatter-3d', '3D Scatter Plot'],
  ['scatter-3d-large', '3D Scatter Plot, 50,000 Points'],
  ['strip', 'Strip Plot'],
  ['surface-3d', '3D Surface Plot'],
  ['network', 'Network Graph'],
];
window.chartHref = id => `charts/${id}/${location.protocol === 'file:' ? 'index.html' : ''}`;
(() => {
  const menu = document.getElementById('sm-menu') || document.querySelector('.sm-row')?.parentElement;
  if (!menu || document.getElementById('sm-charts')) return;
  document.head.insertAdjacentHTML('beforeend', `<style>
  #sm-charts { --branch: color-mix(in oklab, rgb(var(--as-ink-rgb)) 18%, var(--as-surface)); margin-bottom: 2px; }
  #sm-charts > .sm-row { margin: 0 -8px; cursor: pointer; }
  #sm-charts .sm-chev { display: flex; padding-right: 8px; color: rgba(var(--as-ink-rgb),.4); transition: color .15s; }
  #sm-charts .sm-chev svg { width: 16px; height: 16px; transition: rotate .15s; }
  #sm-charts > .sm-row:hover .sm-chev { color: var(--as-strong); }
  #sm-charts > .sm-row[aria-expanded="true"] .sm-chev svg { rotate: 180deg; }
  #sm-charts > .sm-row.holds .sm-label { color: var(--as-strong); font-weight: 600; }
  #sm-charts .sm-kids { display: flex; flex-direction: column; margin: 0 -8px; }
  #sm-charts .sm-kids[hidden] { display: none; }
  #sm-charts .sm-kid { position: relative; padding-left: 28px; }
  #sm-charts .sm-kid::after { content: ""; position: absolute; left: 17px; top: 0; width: 20px; height: 16px; border-left: 1.5px solid var(--branch); border-bottom: 1.5px solid var(--branch); border-bottom-left-radius: 10px; pointer-events: none; }
  #sm-charts .sm-kid:not(:last-child)::before { content: ""; position: absolute; left: 17px; top: 0; bottom: 0; width: 1.5px; background: var(--branch); pointer-events: none; }
  #sm-charts a.sm-sub { position: relative; display: block; margin: 0; padding: 6px 12px; overflow: hidden; border-radius: 12px; font-size: 13px; line-height: 20px; color: rgba(var(--as-ink-rgb),.58); text-decoration: none; white-space: nowrap; text-overflow: ellipsis; transition: color .15s, background-color .15s, box-shadow .15s; }
  #sm-charts a.sm-sub:hover { background: color-mix(in oklab, rgb(var(--as-ink-rgb)) 8%, var(--as-surface)); color: rgb(var(--as-ink-rgb)); box-shadow: 0 1px 2px rgba(0,0,0,.06); }
  #sm-charts a.sm-sub.on { background: color-mix(in oklab, rgb(var(--as-ink-rgb)) 8%, var(--as-surface)); font-weight: 600; color: var(--as-strong); box-shadow: 0 1px 2px rgba(0,0,0,.06); }
  #sm-charts a.sm-sub.on::before { content: ""; position: absolute; left: 0; top: 50%; width: 3px; height: 16px; translate: 0 -50%; border-radius: 999px; background: var(--as-strong); }
  </style>`);
  const here = window.CHART_ID, kids = window.CHARTS.map(([id, label]) => `<div class="sm-kid"><a class="sm-row sm-sub${id === here ? ' on' : ''}" href="${window.chartHref(id)}"${id === here ? ' aria-current="page"' : ''} title="${label}">${label}</a></div>`).join('');
  const g = document.createElement('div');
  g.id = 'sm-charts';
  g.innerHTML = `<div class="sm-row" aria-expanded="false"><button type="button" class="sm-label" aria-controls="sm-kids">Charts</button><span class="sm-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></div><div class="sm-kids" id="sm-kids" hidden>${kids}</div>`;
  const lab = menu.querySelector('[data-lab], [data-href="lab.html"], [data-href="lab.html"]');
  lab ? lab.after(g) : menu.append(g);
  const row = g.querySelector('.sm-row'), list = g.querySelector('.sm-kids');
  const set = open => { row.setAttribute('aria-expanded', String(open)); row.querySelector('button').setAttribute('aria-expanded', String(open)); list.hidden = !open; row.classList.toggle('holds', !open && !!here); };
  set(!!here || (window.AppShell?.kept?.().groups || []).includes('Charts'));
  // the group keeps its clicks: the page's own menu handler reads every .sm-row
  g.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.sm-row') === row) set(list.hidden); });
})();
