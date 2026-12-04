/* The Lab's interface pieces (2026-11-30, moved out of lab.html), shared with the API explorer: the Lab's icon set, the
   DropDownMenu its Kebab, tabs and column headers open (openDD), the ContextSwitcher Small Variant's list in the AppShellFooter
   (crumbCombo), the tab rail (railHtml) and the data grid (gridHtml). Styles: parts/lab-ui.css. Needs parts/lab-core.js. */
(() => {
  const $ = id => document.getElementById(id), esc = window.LabCore.esc;
  const ICONS = {"chevron-up":[["path",{"d":"m18 15-6-6-6 6"}]],"grip-vertical":[["circle",{"cx":"9","cy":"12","r":"1"}],["circle",{"cx":"9","cy":"5","r":"1"}],["circle",{"cx":"9","cy":"19","r":"1"}],["circle",{"cx":"15","cy":"12","r":"1"}],["circle",{"cx":"15","cy":"5","r":"1"}],["circle",{"cx":"15","cy":"19","r":"1"}]],"arrow-up-down":[["path",{"d":"m21 16-4 4-4-4"}],["path",{"d":"M17 20V4"}],["path",{"d":"m3 8 4-4 4 4"}],["path",{"d":"M7 4v16"}]],"align-left":[["path",{"d":"M21 5H3"}],["path",{"d":"M15 12H3"}],["path",{"d":"M17 19H3"}]],"align-center":[["path",{"d":"M21 5H3"}],["path",{"d":"M17 12H7"}],["path",{"d":"M19 19H5"}]],"align-right":[["path",{"d":"M21 5H3"}],["path",{"d":"M21 12H9"}],["path",{"d":"M21 19H7"}]],"arrow-right-to-line":[["path",{"d":"M17 12H3"}],["path",{"d":"m11 18 6-6-6-6"}],["path",{"d":"M21 5v14"}]],"unplug":[["path",{"d":"m19 5 3-3"}],["path",{"d":"m2 22 3-3"}],["path",{"d":"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z"}],["path",{"d":"M7.5 13.5 10 11"}],["path",{"d":"M10.5 16.5 13 14"}],["path",{"d":"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z"}]],"sliders-horizontal":[["path",{"d":"M10 5H3"}],["path",{"d":"M12 19H3"}],["path",{"d":"M14 3v4"}],["path",{"d":"M16 17v4"}],["path",{"d":"M21 12h-9"}],["path",{"d":"M21 19h-5"}],["path",{"d":"M21 5h-7"}],["path",{"d":"M8 10v4"}],["path",{"d":"M8 12H3"}]],"cpu":[["path",{"d":"M12 20v2"}],["path",{"d":"M12 2v2"}],["path",{"d":"M17 20v2"}],["path",{"d":"M17 2v2"}],["path",{"d":"M2 12h2"}],["path",{"d":"M2 17h2"}],["path",{"d":"M2 7h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"M20 17h2"}],["path",{"d":"M20 7h2"}],["path",{"d":"M7 20v2"}],["path",{"d":"M7 2v2"}],["rect",{"x":"4","y":"4","width":"16","height":"16","rx":"2"}],["rect",{"x":"8","y":"8","width":"8","height":"8","rx":"1"}]],"pencil":[["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],"list-filter":[["path",{"d":"M2 5h20"}],["path",{"d":"M6 12h12"}],["path",{"d":"M9 19h6"}]],"eye-off":[["path",{"d":"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{"d":"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{"d":"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{"d":"m2 2 20 20"}]],"arrow-down-a-z":[["path",{"d":"m3 16 4 4 4-4"}],["path",{"d":"M7 20V4"}],["path",{"d":"M20 8h-5"}],["path",{"d":"M15 10V6.5a2.5 2.5 0 0 1 5 0V10"}],["path",{"d":"M15 14h5l-5 6h5"}]],"arrow-down-z-a":[["path",{"d":"m3 16 4 4 4-4"}],["path",{"d":"M7 4v16"}],["path",{"d":"M15 4h5l-5 6h5"}],["path",{"d":"M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"}],["path",{"d":"M20 18h-5"}]],"globe":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{"d":"M2 12h20"}]],"plug":[["path",{"d":"M12 22v-5"}],["path",{"d":"M15 8V2"}],["path",{"d":"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"}],["path",{"d":"M9 8V2"}]],"table-properties":[["path",{"d":"M15 3v18"}],["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M21 9H3"}],["path",{"d":"M21 15H3"}]],"clock":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 6v6l4 2"}]],"folder-open":[["path",{"d":"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]],"undo-2":[["path",{"d":"M9 14 4 9l5-5"}],["path",{"d":"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]],"redo-2":[["path",{"d":"m15 14 5-5-5-5"}],["path",{"d":"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]],"rotate-ccw":[["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],"rows-3":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M21 9H3"}],["path",{"d":"M21 15H3"}]],"eye":[["path",{"d":"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{"cx":"12","cy":"12","r":"3"}]],"link-2":[["path",{"d":"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{"d":"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{"x1":"8","x2":"16","y1":"12","y2":"12"}]],"code":[["path",{"d":"m16 18 6-6-6-6"}],["path",{"d":"m8 6-6 6 6 6"}]],"database":[["ellipse",{"cx":"12","cy":"5","rx":"9","ry":"3"}],["path",{"d":"M3 5V19A9 3 0 0 0 21 19V5"}],["path",{"d":"M3 12A9 3 0 0 0 21 12"}]],"panel-left-open":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m14 9 3 3-3 3"}]],"panel-left-close":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"m16 15-3-3 3-3"}]],"messages-square":[["path",{"d":"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{"d":"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]],"braces":[["path",{"d":"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"}],["path",{"d":"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"}]],"pin":[["path",{"d":"M12 17v5"}],["path",{"d":"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]],"play":[["path",{"d":"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]],"ellipsis":[["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"19","cy":"12","r":"1"}],["circle",{"cx":"5","cy":"12","r":"1"}]],"ellipsis-vertical":[["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"12","cy":"5","r":"1"}],["circle",{"cx":"12","cy":"19","r":"1"}]],"key-round":[["path",{"d":"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{"cx":"16.5","cy":"7.5","r":".5","fill":"currentColor"}]],"arrow-up":[["path",{"d":"m5 12 7-7 7 7"}],["path",{"d":"M12 19V5"}]],"arrow-down":[["path",{"d":"M12 5v14"}],["path",{"d":"m19 12-7 7-7-7"}]],"sparkles":[["path",{"d":"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{"d":"M20 2v4"}],["path",{"d":"M22 4h-4"}],["circle",{"cx":"4","cy":"20","r":"2"}]],"chart-column":[["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{"d":"M18 17V9"}],["path",{"d":"M13 17V5"}],["path",{"d":"M8 17v-3"}]],"activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"table":[["path",{"d":"M12 3v18"}],["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M3 15h18"}]],"wand-sparkles":[["path",{"d":"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{"d":"m14 7 3 3"}],["path",{"d":"M5 6v4"}],["path",{"d":"M19 14v4"}],["path",{"d":"M10 2v2"}],["path",{"d":"M7 8H3"}],["path",{"d":"M21 16h-4"}],["path",{"d":"M11 3H9"}]],"copy":[["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"message-circle-question-mark":[["path",{"d":"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}],["path",{"d":"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5"}],["path",{"d":"M12 17h.01"}]],"merge":[["path",{"d":"m8 6 4-4 4 4"}],["path",{"d":"M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22"}],["path",{"d":"m20 22-5-5"}]],"layout-grid":[["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],"download":[["path",{"d":"M12 15V3"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{"d":"m7 10 5 5 5-5"}]],"bug":[["path",{"d":"M12 20v-9"}],["path",{"d":"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z"}],["path",{"d":"M14.12 3.88 16 2"}],["path",{"d":"M21 21a4 4 0 0 0-3.81-4"}],["path",{"d":"M21 5a4 4 0 0 1-3.55 3.97"}],["path",{"d":"M22 13h-4"}],["path",{"d":"M3 21a4 4 0 0 1 3.81-4"}],["path",{"d":"M3 5a4 4 0 0 0 3.55 3.97"}],["path",{"d":"M6 13H2"}],["path",{"d":"m8 2 1.88 1.88"}],["path",{"d":"M9 7.13V6a3 3 0 1 1 6 0v1.13"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"upload":[["path",{"d":"M12 3v12"}],["path",{"d":"m17 8-5-5-5 5"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]],"flask-conical":[["path",{"d":"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{"d":"M6.453 15h11.094"}],["path",{"d":"M8.5 2h7"}]],"arrow-left":[["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]]};  // Lucide's, from parts/lucide-icons-data.js
  ICONS['file-text'] = [["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]];   // the API explorer's FieldSelector (2026-11-30)
  ICONS['chevron-right'] = [['path', { d: 'm9 18 6-6-6-6' }]];
  ICONS['panel-top'] = [['rect', { width: '18', height: '18', x: '3', y: '3', rx: '2' }], ['path', { d: 'M3 9h18' }]];
  ICONS.telescope = [['path', { d: 'm10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44' }], ['path', { d: 'm13.56 11.747 4.332-.924' }], ['path', { d: 'm16 21-3.105-6.21' }], ['path', { d: 'M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z' }], ['path', { d: 'm6.158 8.633 1.114 4.456' }], ['path', { d: 'm8 21 3.105-6.21' }], ['circle', { cx: '12', cy: '13', r: '2' }]];   // Lucide's
  ICONS['arrow-right'] = [['path', { d: 'M5 12h14' }], ['path', { d: 'm12 5 7 7-7 7' }]];
  const icon = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${(ICONS[n] || []).map(([t, a]) => `<${t} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('')}</svg>`;
  /* the DropDownMenu (openDD): one box, #dd. An item may carry sub: { items, head? }: its row ends in a chevron, and pointing at it
     (after a short delay) or clicking it opens a second box beside the row, #dd-sub, and a third, #dd-sub2, from a row of that one
     (2026-12-03, brief 97). Escape closes the deepest box first, Arrow Right opens a focused row's box and Arrow Left closes it,
     Arrow Up and Down move between rows; closeDD closes every box. A caller that passes no sub gets the one box, as before. */
  const LEVELS = ['dd', 'dd-sub', 'dd-sub2'];
  const ddEl = (id = 'dd') => $(id) || (document.body.insertAdjacentHTML('beforeend', `<div class="dd" id="${id}" hidden></div>`), $(id));
  const norm = items => items.map(it => Array.isArray(it) ? { label: it[0], run: it[1] } : it);
  const headHtml = h => h ? `<div class="dd-head">${h.copy ? `<button type="button" class="dd-chip" data-ddcopy title="Copy">${esc(h.title)}<span class="cpy">${icon('copy', 13)}</span></button>` : h.title ? `<b>${esc(h.title)}</b>` : ''}${h.sub ? `<span>${esc(h.sub)}</span>` : ''}${h.desc ? `<p class="dd-desc">${esc(h.desc)}</p>` : ''}</div><div class="msep"></div>` : '';
  const itemHtml = (it, i) => it === '-' ? '<div class="msep"></div>' : `<button class="mi${it.checked ? ' checked' : ''}" data-ddi="${i}"${it.disabled ? ' disabled' : ''}${it.sub ? ' aria-haspopup="menu" aria-expanded="false"' : ''}>${it.icon ? `<span class="ic">${icon(it.icon, 16)}</span>` : ''}<span class="lb">${esc(it.label)}</span>${it.hint ? `<span class="hint">${it.hint}</span>` : ''}${it.checked ? `<span class="ck">${icon('check', 14)}</span>` : ''}${it.pin ? `<span class="pinb${it.pin.on ? ' on' : ''}" data-ddpin="${i}" role="button" title="${it.pin.on ? 'Unpin' : 'Pin to the header'}">${icon('pin', 14)}</span>` : ''}${it.sub ? `<span class="sub-ar">${icon('chevron-right', 14)}</span>` : ''}</button>`;
  let subT = 0;
  function closeFrom(level) {   // close the boxes from this level down; the row that opened the first of them is no longer marked
    for (let l = level; l < LEVELS.length; l++) { const d = $(LEVELS[l]); if (d) d.hidden = true; }
    $(LEVELS[level - 1])?.querySelectorAll('.mi.sub-open').forEach(m => { m.classList.remove('sub-open'); m.setAttribute('aria-expanded', 'false'); });
  }
  function fillBox(level, list, o, copy) {
    const box = ddEl(LEVELS[level]);
    box.innerHTML = headHtml(o.head) + list.map(itemHtml).join('') + (o.foot ? `<div class="msep"></div><button class="dd-foot" data-ddfoot title="Copy">${esc(o.foot.text)}</button>` : '');
    box.dataset.level = level; box.setAttribute('role', 'menu');
    box.onclick = e => {
      if (e.target.closest('[data-ddcopy]')) return copy(o.head.copy, 'Name copied');
      if (e.target.closest('[data-ddfoot]')) { closeDD(); return copy(o.foot.copy, 'Link copied'); }
      const pn = e.target.closest('[data-ddpin]');
      if (pn) { list[+pn.dataset.ddpin].pin.toggle(); const on = !pn.classList.contains('on'); pn.classList.toggle('on', on); pn.title = on ? 'Unpin' : 'Pin to the header'; return; }
      const b = e.target.closest('[data-ddi]'); if (!b) return;
      const it = list[+b.dataset.ddi];
      if (it.sub) { clearTimeout(subT); return openSub(level + 1, b, it, copy); }
      closeDD(); it.run?.();
    };
    box.onpointerover = e => {
      clearTimeout(subT);
      const b = e.target.closest('[data-ddi]'); if (!b) return;
      const it = list[+b.dataset.ddi];
      subT = setTimeout(() => { if (box.hidden) return; if (it.sub) { if (!b.classList.contains('sub-open')) openSub(level + 1, b, it, copy); } else closeFrom(level + 1); }, 140);
    };
    return box;
  }
  function openSub(level, row, it, copy) {   // beside the row, top aligned with it; on the left when the right has no room
    if (level >= LEVELS.length) return null;
    const parent = row.closest('.dd');
    closeFrom(level);
    row.classList.add('sub-open'); row.setAttribute('aria-expanded', 'true');
    const box = fillBox(level, norm(it.sub.items), { head: it.sub.head, foot: it.sub.foot }, copy);
    box.hidden = false;
    const r = row.getBoundingClientRect(), p = parent.getBoundingClientRect(), cs = getComputedStyle(box), w = box.offsetWidth, h = box.offsetHeight;
    const top = r.top - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.borderTopWidth) || 0);
    box.style.left = (p.right + 4 + w <= innerWidth - 8 ? p.right + 4 : Math.max(8, p.left - 4 - w)) + 'px';
    box.style.top = Math.max(8, Math.min(innerHeight - 8 - h, top)) + 'px';
    return box;
  }
  function openDD(btn, items, o = {}, copy = (t) => navigator.clipboard.writeText(t)) {
    closeDD();
    const dd = fillBox(0, norm(items), o, copy);
    dd.hidden = false; btn.classList.add('open'); if (o.row) o.row.classList.add('open');
    const r = btn.getBoundingClientRect(), h = dd.offsetHeight;
    dd.style.top = (r.bottom + 4 + h > innerHeight - 8 && r.top - h - 4 > 8 ? r.top - h - 4 : r.bottom + 4) + 'px';
    dd.style.left = (o.align === 'left' ? Math.min(innerWidth - dd.offsetWidth - 8, r.left) : Math.max(8, r.right - dd.offsetWidth)) + 'px';
  }
  function closeDD() {
    clearTimeout(subT);
    LEVELS.forEach(id => { const d = $(id); if (d) d.hidden = true; });
    document.querySelectorAll('.dd .mi.sub-open').forEach(m => { m.classList.remove('sub-open'); m.setAttribute('aria-expanded', 'false'); });
    document.querySelectorAll('.open[data-colmenu], .select-button.open, .kb-h.open, .tab-kb.open, .sm-row.open, .sm-kb.open').forEach(x => x.classList.remove('open'));
  }
  // the keys while a DropDownMenu is open (before the page's own handlers)
  addEventListener('keydown', e => {
    const main = $('dd'); if (!main || main.hidden) return;
    const open = LEVELS.map(id => $(id)).filter(d => d && !d.hidden), deep = open.length - 1;
    const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    const back = l => { const row = $(LEVELS[l - 1])?.querySelector('.mi.sub-open'); closeFrom(l); row?.focus(); };
    if (e.key === 'Escape' && deep > 0) { stop(); return back(deep); }
    if (e.target.closest?.('input, textarea, select')) return;
    const inBox = e.target.closest?.('.dd'), box = inBox || main, lvl = +box.dataset.level || 0;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      stop(); const its = [...box.querySelectorAll('.mi:not([disabled])')], i = its.indexOf(document.activeElement), d = e.key === 'ArrowDown' ? 1 : -1;
      its[i < 0 ? (d > 0 ? 0 : its.length - 1) : (i + d + its.length) % its.length]?.focus();
    } else if (e.key === 'ArrowRight' && inBox && document.activeElement?.matches('.mi[aria-haspopup]')) {
      stop(); document.activeElement.click(); $(LEVELS[lvl + 1])?.querySelector('.mi:not([disabled])')?.focus();
    } else if (e.key === 'ArrowLeft' && inBox && lvl > 0) { stop(); back(lvl); }
  }, true);
  function closeCombo() { $('crumb-combo')?.remove(); }
  function crumbCombo(btn, legend, labels, sel, pick) {
    if ($('crumb-combo')?.dataset.for === btn.id) return closeCombo();
    closeCombo(); const r = btn.getBoundingClientRect(), up = r.top > innerHeight / 2;
    document.body.insertAdjacentHTML('beforeend', `<div class="combo open crumb-combo${up ? ' up' : ''}" id="crumb-combo" data-for="${btn.id}" style="left:${r.left}px;top:${up ? r.top : r.bottom}px"><div class="combo-pop"><label class="combo-search">${icon('search', 16)}<input placeholder="Search..." aria-label="Search ${legend}" autocomplete="off" spellcheck="false"></label><div class="combo-list thin" role="listbox">${labels.map((l, i) => `<button type="button" class="combo-opt${i === sel ? ' sel' : ''}" role="option" data-v="${i}">${icon('check', 16)}<span>${esc(l)}</span></button>`).join('')}</div><p class="combo-none" hidden>No matches</p></div></div>`);
    const cb = $('crumb-combo'), inp = cb.querySelector('input');
    const filter = () => { const q = inp.value.trim().toLowerCase(); let first = null; cb.querySelectorAll('.combo-opt').forEach(o => { const m = o.textContent.toLowerCase().includes(q); o.hidden = !m; o.classList.remove('on'); if (m && !first) first = o; }); (cb.querySelector('.combo-opt.sel:not([hidden])') || first)?.classList.add('on'); cb.querySelector('.combo-none').hidden = !!first; };
    const choose = o => { closeCombo(); pick(+o.dataset.v); };
    inp.addEventListener('input', filter);
    inp.addEventListener('keydown', e => {
      const vis = [...cb.querySelectorAll('.combo-opt:not([hidden])')], i = vis.findIndex(o => o.classList.contains('on'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = vis[Math.max(0, Math.min(vis.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]; vis.forEach(o => o.classList.toggle('on', o === n)); n?.scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter') { e.preventDefault(); if (vis[i]) choose(vis[i]); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeCombo(); btn.focus(); }
    });
    cb.addEventListener('click', e => { const o = e.target.closest('.combo-opt'); if (o) choose(o); });
    filter(); inp.focus(); cb.querySelector('.combo-opt.on')?.scrollIntoView({ block: 'nearest' });
  }
  function gridHtml(o) {   // was the Lab's tableHtml(); o: F, idx, rs ([[i, row]]), full, pin, sort {name, dir}, sel, selOn, align(j, first), width(j), isKey(f), cell(v)
    const { F, idx, rs, full } = o, p = o.pin, srt = o.sort, first = idx[0], cls = j => `${j === o.sel && o.selOn ? 'sel' : ''} al-${o.align(j, first)}${j === p ? ' pin' : ''}`, wst = o.width, isKey = o.isKey, cellH = o.cell;
    const th = j => `<th class="${cls(j).replace(/^sel\b/, '')}" data-j="${j}"${wst(j)}><span class="thw">${full && j !== p ? `<span class="th-grip" draggable="true" aria-label="Drag to move">${icon('grip-vertical', 14)}</span>` : ''}<span class="thc">${isKey(F[j]) ? icon('key-round', 12) : ''}${esc(F[j].name)}${full ? `<span class="ar${F[j].name === srt.name ? ' on' : ''}">${icon(F[j].name === srt.name ? (srt.dir > 0 ? 'arrow-up' : 'arrow-down') : 'arrow-up-down', 12)}</span>` : ''}</span>${full ? `<button class="th-kb" data-colmenu="${j}" aria-label="Column options">${icon('ellipsis-vertical', 14)}</button>` : ''}</span>${full ? `<span class="th-rs" data-rs="${j}" aria-label="Drag to resize"></span>` : ''}</th>`;
    const head = `<tr><th class="rn">#</th>${idx.map(th).join('')}</tr>`;
    const pre = o.selOn ? idx[idx.indexOf(o.sel) - 1] ?? (idx[0] === o.sel ? 'rn' : null) : null;
    const body = rs.map(([i, r]) => `<tr data-i="${i}"><td class="rn${pre === 'rn' ? ' pre-sel' : ''}">${i + 1}</td>${idx.map(j => `<td class="${cls(j)}${j === pre ? ' pre-sel' : ''}" data-j="${j}"${wst(j)}>${cellH(r[j])}</td>`).join('')}</tr>`).join('');
    return `<thead>${head}</thead><tbody>${body}</tbody>`;
  }
  function railHtml({ cur, icons = [], menus = [], panels = [], tabs = [] }) {   // was the Lab's renderTabs(): the Kebab, the icon tabs, the menus, the panel tabs, the pinned tabs
    return `<button class="tab tab-kb" id="tab-more" aria-label="More tabs">${icon('ellipsis', 18)}</button>` +
      icons.map(([k, i, l, href]) => href ? `<a class="tab ti-btn" href="${href}" data-tip="${l}" aria-label="${l}">${icon(i, 18)}</a>` : `<button class="tab ti-btn${cur === k ? ' on' : ''}" data-tab="${k}" data-tip="${l}" aria-label="${l}">${icon(i, 18)}</button>`).join('') +   // [key, icon, label, href]: an href makes it a link
      menus.map(([k, l]) => `<button class="tab" data-lm="${k}">${l}</button>`).join('') +
      panels.map(([k, l]) => `<button class="tab" data-lm="${k}" data-fvopen="${k}">${l}</button>`).join('') +
      tabs.map(([k, l]) => `<button class="tab${cur === k ? ' on' : ''}" data-tab="${k}">${l}</button>`).join('');
  }
  window.LabUI = { ICONS, icon, openDD, closeDD, crumbCombo, closeCombo, gridHtml, railHtml };
})();
