/* AppShell parts shared by the two lucide-icons sketches (2026-11-26):
   AppShellPanel (Switchboard, Blocks, one box), pushed in from the right at a third, half or the full page
   (components/pane.tsx sizes, components/SwitchboardPanel.tsx rows and Blocks shelf); the box kebab menu
   (app/HomePlate.tsx); the Blocks button on a box; the keyboard shortcuts dialog and keys (lucide.dev). */
(function () {
  const ICONS = {"palette":[["path",{"d":"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{"cx":"13.5","cy":"6.5","r":".5","fill":"currentColor"}],["circle",{"cx":"17.5","cy":"10.5","r":".5","fill":"currentColor"}],["circle",{"cx":"6.5","cy":"12.5","r":".5","fill":"currentColor"}],["circle",{"cx":"8.5","cy":"7.5","r":".5","fill":"currentColor"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"arrow-left":[["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],"arrow-right":[["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],"columns-2":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M12 3v18"}]],"columns-3":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}],["path",{"d":"M15 3v18"}]],"maximize-2":[["path",{"d":"M15 3h6v6"}],["path",{"d":"m21 3-7 7"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M9 21H3v-6"}]],"blocks":[["path",{"d":"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"}],["rect",{"x":"14","y":"2","width":"8","height":"8","rx":"1"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"ellipsis-vertical":[["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"12","cy":"5","r":"1"}],["circle",{"cx":"12","cy":"19","r":"1"}]],"layout-grid":[["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],"pin":[["path",{"d":"M12 17v5"}],["path",{"d":"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]],"star":[["path",{"d":"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"arrow-up-right":[["path",{"d":"M7 7h10v10"}],["path",{"d":"M7 17 17 7"}]],"panel-right":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M15 3v18"}]],"plug":[["path",{"d":"M12 22v-5"}],["path",{"d":"M15 8V2"}],["path",{"d":"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"}],["path",{"d":"M9 8V2"}]],"copy":[["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]]};
  const GITHUB = '<svg viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z"></path></svg>';
  const NYS = '<img class="nysc" src="parts/nysgpt-square.png" alt="">';   // the NYSgpt circle
  const inner = node => node.map(([t, a]) => `<${t} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
  const I = (n, size = 16) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner(ICONS[n])}</svg>`;
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  const CSS = `
  /* light and dark (2026-11-26): the shell's colors; html.dark switches them (the theme button, ported from /Code/sports) */
  :root { --as-ink-rgb: 22,24,29; --as-bg: #f9f9f9; --as-surface: #fff; --as-tile: #f6f6f7; --as-tile-2: #e4e4e9; --as-tile-3: #dddde3; --as-line: #e2e2e3; --as-line-2: #ebebef; --as-inset: #f6f6f7; --as-strong: var(--acc-text); --as-round-fill: #dbe7fa; --as-r: 12px;
    --acc: #033882; --acc-text: #033882; --acc-ring: rgba(37,99,235,.2); --acc-on: #fff; --acc-line: #a8b9d4; }
  /* the Design panel's settings (2026-11-27): accent, dark background, density, corners, card size, fonts, tables, motion */
  html[data-accent="green"] { --acc: #15803d; --acc-text: #15803d; --acc-ring: rgba(21,128,61,.2); --acc-line: #a7d3b5; }
  html[data-accent="orange"] { --acc: #c2410c; --acc-text: #c2410c; --acc-ring: rgba(194,65,12,.2); --acc-line: #f0b89d; }
  html[data-accent="violet"] { --acc: #6d28d9; --acc-text: #6d28d9; --acc-ring: rgba(109,40,217,.2); --acc-line: #c9b3f0; }
  html.dark { --acc-text: #86b6ef; --acc-ring: rgba(134,182,239,.25); --acc-line: #033882; }
  html.dark[data-accent="green"] { --acc: #00ff41; --acc-text: #00ff41; --acc-ring: rgba(0,255,65,.25); --acc-line: #0a5a1e; }
  html.dark[data-accent="orange"] { --acc: #ff6b2c; --acc-text: #ff8a4c; --acc-ring: rgba(255,107,44,.25); --acc-line: #8a3a16; }
  html.dark[data-accent="violet"] { --acc: #7c3aed; --acc-text: #b48cff; --acc-ring: rgba(139,61,255,.25); --acc-line: #5b2bb0; }
  html[data-radius="square"] { --as-r: 4px; } html[data-radius="round"] { --as-r: 20px; }
  html[data-tfont="sans"] { --font-display: "DM Sans", ui-sans-serif, system-ui, sans-serif; }
  html[data-dfont="plex"] { --mono: "IBM Plex Mono", ui-monospace, monospace; --font-mono: "IBM Plex Mono", ui-monospace, monospace; }
  html[data-motion="reduced"] *, html[data-motion="reduced"] *::before, html[data-motion="reduced"] *::after { transition: none !important; animation: none !important; }
  html.dark { color-scheme: dark; --as-ink-rgb: 244,244,244; --as-bg: #050505; --as-surface: #0b0b0b; --as-tile: #161616; --as-tile-2: #1c1c1c; --as-tile-3: #222222; --as-line: #222222; --as-line-2: #171717; --as-inset: #000000; --as-round-fill: rgba(134,182,239,.18); }
  html.dark[data-bg="graphite"] { --as-ink-rgb: 230,230,232; --as-bg: #1a1b1e; --as-surface: #1e1f22; --as-tile: #2a2b30; --as-tile-2: #303136; --as-tile-3: #36373c; --as-line: #36373c; --as-line-2: #2c2d31; --as-inset: #17181b; }
  html.dark[data-bg="navy"] { --as-ink-rgb: 232,236,244; --as-bg: #070b16; --as-surface: #0c1322; --as-tile: #152038; --as-tile-2: #1a2742; --as-tile-3: #22304d; --as-line: #22304d; --as-line-2: #182540; --as-inset: #060a14; }
  /* the theme change grows as a circle from the button (sports: src/app/globals.css, src/components/AppLayout.tsx) */
  ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
  ::view-transition-new(root) { z-index: 9999; }
  ::view-transition-old(root) { z-index: 1; }
  #theme-toggle svg { width: 16px; height: 16px; }
  html.dark .thin-scrollbar { --thumb: rgba(255,255,255,.18); }

  /* AppShellPanel: the right panel, pushed onto the page (500ms ease-in-out) */
  .sb-wrap { position: relative; flex-shrink: 0; width: 0; padding-left: 0; overflow: hidden; display: flex; justify-content: flex-start; transition: width .5s ease-in-out, padding-left .5s ease-in-out; }
  .shell.dragging .sb-wrap, .shell.dragging .side-wrap { transition: none; }
  .shell.dragging, .shell.dragging * { cursor: col-resize !important; user-select: none; }
  /* the divider (nsrgpt components/shell.tsx): 18px wide in the gap, a 4px bar that turns blue */
  .sb-handle { position: absolute; left: 0; top: 50%; z-index: 5; display: flex; align-items: center; justify-content: center; width: 18px; height: 64px; translate: 0 -50%; cursor: col-resize; touch-action: none; outline: none; }
  .sb-handle span { width: 4px; height: 32px; border-radius: 999px; background: rgba(var(--as-ink-rgb),.18); transition: background-color .15s; }
  .sb-handle:hover span, .sb-handle:focus-visible span, .shell.dragging .sb-handle span { background: #033882; }
  .shell.sb-full .sb-handle { display: none; }
  /* Chrome's split-view tab (nsrgpt components/pane.tsx CornerClose): a bite out of each panel's bottom-right corner */
  .bite { position: absolute; right: -1px; bottom: -1px; z-index: 60; height: 44px; pointer-events: none; display: none; }
  .shell.paired .bite { display: block; }
  .bite svg.edge { position: absolute; inset: 0; width: 100%; height: 100%; }
  .bite .fill { fill: var(--as-bg); }
  .bite .rule { fill: none; stroke: rgb(var(--as-ink-rgb)); stroke-width: 1; }
  .bite .bite-tab { position: absolute; bottom: 0; left: 18.5px; display: flex; align-items: center; gap: 6px; height: 35px; font-family: "DM Sans", ui-sans-serif, system-ui, sans-serif; font-size: 13px; color: rgb(var(--as-ink-rgb)); }
  .bite .bite-tab svg { width: 16px; height: 16px; flex-shrink: 0; }
  html.dark img.nysc { content: url("parts/nysgpt-square-white.png"); }   /* the NYSgpt circle: white with black text in dark mode, black with white text in light */
  .bite .bite-tab img, .sb-mark img.nysc { width: 16px; height: 16px; flex-shrink: 0; border-radius: 50%; object-fit: cover; }
  .bite .bx { pointer-events: auto; position: absolute; right: 6px; bottom: 6px; display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 6px; color: rgb(var(--as-ink-rgb)); transition: background-color .15s; }
  .bite .bx:hover { background: color-mix(in oklab, rgb(var(--as-ink-rgb)) 14%, #fff); }
  .bite .bx svg { width: 14px; height: 14px; stroke-width: 2.25; }
  .shell.sb-full .frame { overflow: hidden; }
  .shell.paired .sb-search { padding-right: calc(var(--bite2, 110px) + 8px); }
  .app-header.scrolled { box-shadow: 0 4px 12px -6px rgba(var(--as-ink-rgb),.18); }
  /* Geography: the site's dropdown, not the browser's */
  .geo-wrap { position: relative; }
  .geo { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 6px 10px; border: 1px solid transparent; border-radius: 6px; background: var(--as-tile); font: inherit; font-size: 13px; color: rgb(var(--as-ink-rgb)); transition: border-color .2s, box-shadow .2s; }
  .geo:hover, .geo:focus-visible, .geo-wrap.open .geo { border-color: var(--as-strong); box-shadow: 0 0 0 3px rgba(37,99,235,.2); outline: none; }
  .geo svg { width: 14px; height: 14px; color: rgba(var(--as-ink-rgb),.62); transition: rotate .2s; }
  .geo-wrap.open .geo svg { rotate: 180deg; }
  .geo-menu { position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 40; display: none; flex-direction: column; padding: 4px; border: 1px solid rgb(var(--as-ink-rgb)); border-radius: 12px; background: var(--as-surface); box-shadow: 0 12px 24px -6px rgba(var(--as-ink-rgb),.14), 0 4px 8px -2px rgba(var(--as-ink-rgb),.06); }
  .geo-wrap.open .geo-menu { display: flex; }
  .geo-opt { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; border-radius: 8px; font-size: 13px; text-align: left; color: rgb(var(--as-ink-rgb)); transition: background-color .15s, color .15s; }
  .geo-opt:hover { background: rgba(var(--as-ink-rgb),.06); color: var(--as-strong); }
  .geo-opt svg { width: 14px; height: 14px; color: var(--as-strong); visibility: hidden; }
  .geo-opt.on svg { visibility: visible; }
  .sb-panel { position: relative; flex-shrink: 0; width: var(--sbw, 420px); height: 100%; display: flex; flex-direction: column; overflow: visible; border: 1px solid rgb(var(--as-ink-rgb)); border-radius: 16px; background: var(--as-surface); color: rgb(var(--as-ink-rgb)); box-shadow: 0 4px 24px rgba(0,0,0,.07); font-family: "DM Sans", ui-sans-serif, system-ui, sans-serif; }
  .shell.sb-full .frame { border-color: transparent; box-shadow: none; }
  .sb-header { gap: 8px; }
  .sb-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: "Fraunces", Georgia, serif; font-size: 17px; }
  .sb-dot { position: relative; display: flex; width: 6px; height: 6px; margin: 0 4px; }
  .sb-dot::before, .sb-dot::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #10b981; }
  .sb-dot::before { animation: sb-ping 1s cubic-bezier(0,0,.2,1) infinite; opacity: .6; }
  @keyframes sb-ping { 75%, 100% { transform: scale(2); opacity: 0; } }
  .sb-btn { display: flex; flex-shrink: 0; padding: 6px; border-radius: 8px; color: rgba(var(--as-ink-rgb),.4); transition: background-color .15s, color .15s; }
  .sb-btn:hover { background: rgba(var(--as-ink-rgb),.06); color: rgb(var(--as-ink-rgb)); }
  .sb-body { flex: 1; min-height: 0; overflow-y: auto; }
  .sb-search { flex-shrink: 0; padding: 10px 20px; border-top: 1px solid rgb(var(--as-ink-rgb)); }
  .sb-search input { width: 100%; padding: 8px 14px; border: 1px solid rgb(var(--as-ink-rgb)); border-radius: 999px; background: var(--as-surface); font: inherit; font-size: 13px; color: rgb(var(--as-ink-rgb)); outline: none; }
  .sb-row { width: 100%; display: flex; align-items: center; gap: 12px; padding: 16px 20px; border-bottom: 1px solid rgba(var(--as-ink-rgb),.08); text-align: left; transition: background-color .15s; }
  .sb-row:hover { background: rgba(var(--as-ink-rgb),.06); }
  .sb-mark { display: flex; align-items: center; justify-content: center; width: 16px; height: 16px; flex-shrink: 0; color: rgb(var(--as-ink-rgb)); }
  .sb-mark img, .sb-mark svg { width: 16px; height: 16px; object-fit: contain; border-radius: 3px; }
  .sb-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: "Fraunces", Georgia, serif; font-size: 15px; line-height: 1.2; transition: color .15s, transform .25s ease-out; }
  .sb-row:hover .sb-label { transform: translateX(4px); }
  .sb-count { margin-left: auto; padding-right: 10px; font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 11px; color: rgba(var(--as-ink-rgb),.4); }
  .sb-arrow { display: flex; color: rgba(var(--as-ink-rgb),.4); transition: rotate .3s ease-out, color .15s; }
  .sb-row:hover .sb-label, .sb-row:hover .sb-arrow { color: var(--as-strong); }
  .sb-row:hover .sb-arrow { rotate: -45deg; }
  .sb-item { padding: 24px 20px; }
  .sb-item h2 { margin: 0 0 8px; font-family: "Fraunces", Georgia, serif; font-weight: 400; font-size: 26px; line-height: 1.1; }
  .sb-item p { margin: 0 0 20px; font-size: 14px; line-height: 1.55; color: rgba(var(--as-ink-rgb),.58); }
  .sb-pill { display: inline-flex; align-items: center; height: 40px; padding: 0 20px; border-radius: 999px; background: #033882; color: #fff; font-size: 14px; font-weight: 600; }
  .sb-pill:hover { background: #022b66; }

  /* Blocks: the shelf of slots; a block keeps the slot it is dropped in */
  .sb-shelf { display: grid; gap: 10px; padding: 20px; }
  .sb-tile { position: relative; aspect-ratio: 1; display: flex; flex-direction: column; justify-content: space-between; min-width: 0; padding: 10px; overflow: hidden; border: 1px solid rgba(var(--as-ink-rgb),.08); border-radius: 12px; background: var(--as-surface); color: rgb(var(--as-ink-rgb)); text-align: left; cursor: grab; transition: border-color .15s, background-color .15s; }
  .sb-tile:hover { border-color: var(--type); background: color-mix(in oklab, var(--type) 10%, #fff); }
  .sb-tile.drag { opacity: .4; }
  .sb-tile .sic { display: flex; color: var(--type); }
  .sb-tile .sic svg, .sb-tile .sic img { width: 16px; height: 16px; border-radius: 4px; object-fit: contain; }
  .sb-tile .sl { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; font-family: "Fraunces", Georgia, serif; font-size: 13px; line-height: 1.2; }
  .sb-tile .sm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: rgba(var(--as-ink-rgb),.4); }
  .sb-tile:hover .sl, .sb-tile:hover .sm { color: var(--type); }
  .sb-tile .sx { position: absolute; top: 6px; right: 6px; display: flex; padding: 4px; border-radius: 6px; color: rgba(var(--as-ink-rgb),.4); opacity: 0; }
  .sb-tile:hover .sx { opacity: 1; }
  .sb-tile .sx:hover { background: rgba(var(--as-ink-rgb),.06); color: rgb(var(--as-ink-rgb)); }
  .sb-empty { aspect-ratio: 1; display: flex; align-items: center; justify-content: center; border: 1px dashed rgb(var(--as-ink-rgb)); border-radius: 12px; color: var(--as-strong); transition: border-color .15s, background-color .15s; }
  .sb-empty svg { width: 22px; height: 22px; opacity: 0; transition: opacity .15s; }
  .sb-empty:hover, .sb-empty.over { border-color: var(--as-strong); border-style: solid; background: color-mix(in oklab, #033882 6%, #fff); }
  .sb-empty:hover svg, .sb-empty.over svg { opacity: 1; }

  /* the box kebab: vertical, turns horizontal on hover; its menu opens on hover */
  .kb { position: absolute; z-index: 3; display: flex; align-items: center; justify-content: center; border-radius: 8px; color: rgba(var(--as-ink-rgb),.4); opacity: 0; transition: opacity .2s, background-color .2s, color .2s; }
  .kb svg { transition: transform .2s ease-out; }
  [data-tile]:hover .kb, .kb[aria-expanded="true"] { opacity: 1; }
  .kb:hover, .kb[aria-expanded="true"] { background: var(--as-surface); color: rgb(var(--as-ink-rgb)); }
  .kb:hover svg, .kb[aria-expanded="true"] svg { transform: rotate(90deg); }
  .pnl { position: absolute; z-index: 3; display: flex; align-items: center; justify-content: center; border-radius: 8px; color: rgb(var(--as-ink-rgb)); transition: background-color .15s, color .15s; }
  .pnl:hover { background: var(--as-surface); }
  .pnl.on { color: var(--type, #033882); }
  .pinm { position: absolute; z-index: 2; pointer-events: none; line-height: 1; }
  [data-tile]:hover .pinm { display: none; }
  .km { position: fixed; z-index: 120; min-width: 14rem; display: flex; flex-direction: column; padding: 4px; border: 1px solid rgb(var(--as-ink-rgb)); border-radius: 12px; background: var(--as-surface); color: rgb(var(--as-ink-rgb)); box-shadow: 0 12px 24px -6px rgba(var(--as-ink-rgb),.14), 0 4px 8px -2px rgba(var(--as-ink-rgb),.06); white-space: nowrap; font-family: "DM Sans", ui-sans-serif, system-ui, sans-serif; }
  .km-head { display: flex; flex-direction: column; gap: 2px; padding: 6px 10px; }
  .km-head b { font-weight: 400; font-size: 13px; }
  .km-head span { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 11px; color: rgba(var(--as-ink-rgb),.4); }
  .km-sep { height: 1px; margin: 4px 0; background: color-mix(in oklab, rgb(var(--as-ink-rgb)) 18%, #fff); }
  .km-row { display: flex; align-items: center; gap: 10px; width: 100%; padding: 6px 10px; border-radius: 8px; font-size: 13px; text-align: left; color: rgb(var(--as-ink-rgb)); transition: background-color .15s, color .15s; }
  .km-row svg { flex-shrink: 0; color: rgba(var(--as-ink-rgb),.4); transition: color .15s; }
  .km-row:hover { background: rgba(var(--as-ink-rgb),.06); color: var(--as-strong); }
  .km-row:hover svg { color: var(--as-strong); }
  .km-row .chk { margin-left: auto; display: flex; }

  /* keyboard shortcuts (lucide.dev) */
  .kbd { display: inline-block; min-width: 24px; padding: 2px 6px; border: 1px solid var(--as-line); border-radius: 4px; background: rgba(142,150,170,.14); font-family: inherit; font-size: 12px; font-weight: 500; line-height: 1.5; text-align: center; color: rgba(var(--as-ink-rgb),.62); }
  .kbd-hint { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 16px 20px; border-top: 1px solid rgba(var(--as-ink-rgb),.08); font-size: 13px; color: rgb(var(--as-ink-rgb)); text-align: left; transition: background-color .15s, color .15s; }
  .kb-cur { outline: 2px solid var(--as-strong); outline-offset: -2px; }
  .dz { padding: 4px 0 20px; }
  .dz-sec { padding: 14px 20px; border-bottom: 1px solid rgba(var(--as-ink-rgb),.08); }
  .dz-h { margin: 0 0 10px; font-size: 13px; color: rgba(var(--as-ink-rgb),.58); }
  .dz-seg { display: flex; flex-wrap: wrap; gap: 6px; }
  .dz-opt { padding: 5px 12px; border: 1px solid rgba(var(--as-ink-rgb),.16); border-radius: 999px; font-size: 13px; color: rgb(var(--as-ink-rgb)); transition: background-color .15s, border-color .15s, color .15s; }
  .dz-opt:hover { border-color: var(--as-strong); color: var(--as-strong); }
  .dz-opt.on { border-color: rgb(var(--as-ink-rgb)); background: rgb(var(--as-ink-rgb)); color: var(--as-surface); }
  .dz-sw { display: flex; align-items: center; gap: 8px; padding: 4px 12px 4px 5px; }
  .dz-sw i { width: 18px; height: 18px; border-radius: 50%; background: var(--c); box-shadow: inset 0 0 0 1px rgba(255,255,255,.15); }
  .dz-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .dz-row + .dz-row { margin-top: 10px; }
  .dz-row span { font-size: 13px; color: rgb(var(--as-ink-rgb)); }
  .dz-acts { display: flex; gap: 8px; padding: 16px 20px 0; }
  .dz-btn { flex: 1; padding: 8px 12px; border: 1px solid rgba(var(--as-ink-rgb),.16); border-radius: var(--as-r); font-size: 13px; color: rgb(var(--as-ink-rgb)); transition: border-color .15s, color .15s; }
  .dz-btn:hover { border-color: var(--as-strong); color: var(--as-strong); }
  html[data-radius] :is(.sb-panel, .km, .sb-tile, .sb-empty) { border-radius: var(--as-r); }
  #theme-toggle svg circle { transition: fill .2s; }
  #theme-toggle:hover svg circle, .sb-row[data-go="theme"]:hover svg circle { fill: #f97316; }
  .kbd-hint:hover { background: rgba(var(--as-ink-rgb),.06); color: var(--as-strong); }
  /* header title, from nsrgpt components/AppLayout.tsx + CopyTitle.tsx: 24px display face, 20px from the toggle, copy on hover */
  .hdr-title { display: flex; align-items: center; gap: 4px; min-width: 0; margin-left: 20px; }
  .hdr-text { display: inline-block; min-width: 0; margin-bottom: -.2em; padding-bottom: .2em; overflow: hidden; font-family: "Fraunces", Georgia, serif; font-size: 24px; font-weight: 400; line-height: 1; color: rgb(var(--as-ink-rgb)); white-space: nowrap; text-overflow: ellipsis; }
  .hdr-copy { display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 28px; height: 28px; border-radius: 6px; color: #94a3b8; opacity: 0; transition: opacity .15s, background-color .15s, color .15s; }
  .hdr-title:hover .hdr-copy, .hdr-copy:focus-visible { opacity: 1; }
  .hdr-copy:hover { background: color-mix(in oklab, rgb(var(--as-ink-rgb)) 14%, #fff); color: rgb(var(--as-ink-rgb)); }
  .kbd-hint .keys { display: flex; align-items: center; gap: 4px; }
  .shortcut-plus, .shortcut-or { font-size: 12px; color: rgba(var(--as-ink-rgb),.45); }
  .shortcut-or { margin: 0 4px; }
  .shortcuts-dialog { width: min(480px, 100vw - 32px); margin: auto; padding: 20px 24px 24px; border: 1px solid var(--as-line); border-radius: 12px; background: var(--as-surface); color: rgba(var(--as-ink-rgb),.8); box-shadow: 0 14px 44px rgba(0,0,0,.12), 0 3px 9px rgba(0,0,0,.12); outline: none; font-family: Inter, ui-sans-serif, system-ui, -apple-system, sans-serif; }
  .shortcuts-dialog::backdrop { background-color: #00000080; }
  .shortcuts-dialog[open] { transition: opacity .15s ease-out, transform .2s cubic-bezier(.34,1.4,.64,1); }
  .shortcuts-dialog[open]::backdrop { transition: background-color .15s ease-out; }
  @starting-style { .shortcuts-dialog[open] { opacity: 0; transform: translateY(-6px) scale(.98); } .shortcuts-dialog[open]::backdrop { background-color: #0000; } }
  .shortcuts-dialog.closing { opacity: 0; transform: translateY(-6px) scale(.98); transition: opacity .15s ease-in, transform .15s ease-in; }
  .shortcuts-dialog.closing::backdrop { background-color: #0000; transition: background-color .15s ease-in; }
  .shortcuts-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .shortcuts-header h2 { margin: 0; font-size: 18px; font-weight: 600; }
  .shortcuts-close { display: flex; padding: 4px; border-radius: 6px; color: rgba(var(--as-ink-rgb),.62); cursor: pointer; }
  .shortcuts-close:hover, .shortcuts-close:focus-visible { color: rgba(var(--as-ink-rgb),.8); background: rgba(142,150,170,.14); outline: none; }
  .shortcuts-close svg { width: 20px; height: 20px; }
  .shortcuts-list { display: flex; flex-direction: column; gap: 12px; margin: 0; }
  .shortcut-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .shortcut-keys { display: flex; flex-shrink: 0; order: 2; align-items: center; gap: 4px; }
  .shortcut-description { margin: 0; font-size: 14px; color: rgba(var(--as-ink-rgb),.62); }
  `;
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);

  let A = null;
  const S = { pins: [], favs: new Set(), shelf: new Map() };
  const load = () => {
    try {
      const d = JSON.parse(localStorage.getItem(A.storeKey) || '{}');
      S.pins = d.pins || []; S.favs = new Set(d.favs || []); S.shelf = new Map(d.shelf || []);
    } catch {}
  };
  const save = () => { try { localStorage.setItem(A.storeKey, JSON.stringify({ pins: S.pins, favs: [...S.favs], shelf: [...S.shelf] })); } catch {} };
  const changed = () => { save(); A.refresh(); if (P.open && P.view.kind === 'blocks') renderPanel(); };

  /* ── pins, favorites, blocks ── */
  const isPinned = k => S.pins.includes(k);
  const pinnedFirst = list => { const at = k => S.pins.indexOf(k); const pinned = list.filter(x => isPinned(A.itemKey(x))).sort((a, b) => at(A.itemKey(a)) - at(A.itemKey(b))); return [...pinned, ...list.filter(x => !isPinned(A.itemKey(x)))]; };
  const togglePin = k => { S.pins = isPinned(k) ? S.pins.filter(x => x !== k) : [...S.pins, k]; changed(); };
  const toggleFav = k => { S.favs.has(k) ? S.favs.delete(k) : S.favs.add(k); changed(); };
  const onShelf = k => S.shelf.has(k);
  const freeSlot = () => { const used = new Set(S.shelf.values()); let i = 0; while (used.has(i)) i++; return i; };
  const toggleShelf = k => { onShelf(k) ? S.shelf.delete(k) : S.shelf.set(k, freeSlot()); changed(); };
  const place = (k, slot) => {
    const from = S.shelf.get(k); const other = [...S.shelf].find(([x, s]) => s === slot && x !== k);
    S.shelf.set(k, slot); if (other) S.shelf.set(other[0], from);
    changed();
  };

  const kebabHtml = k => `<button type="button" class="kb" data-k="${esc(k)}" aria-label="Options" aria-haspopup="menu" aria-expanded="false">${I('ellipsis-vertical')}</button>`;
  const pnlHtml = k => `<button type="button" class="pnl${onShelf(k) ? ' on' : ''}" data-k="${esc(k)}" aria-label="${onShelf(k) ? 'Remove from' : 'Add to'} Blocks" title="${onShelf(k) ? 'Remove from' : 'Add to'} Blocks">${I('layout-grid')}</button>`;
  const pinHtml = k => (isPinned(k) ? '<span class="pinm" aria-hidden="true">📍</span>' : '');

  /* ── AppShellPanel ── */
  const P = { open: false, size: 'third', w: 420, view: { kind: 'menu' }, q: '' };
  const THIRD = 420, GAP = 18, MIN = 320;
  const NEXT = { third: 'half', half: 'full', full: 'third' };
  const nextSize = () => P.size === 'custom' ? (P.w < innerWidth / 2 ? 'half' : 'full') : NEXT[P.size];
  const SIZE_ICON = { half: 'columns-2', full: 'maximize-2', third: 'columns-3' };
  const SIZE_LABEL = { half: 'Half the page', full: 'Full page', third: 'A third of the page' };
  const sideW = () => (document.querySelector('.side-wrap.open') ? 258 : 0);
  const room = () => document.querySelector('.shell').clientWidth - 36 - sideW();
  function panelWidth() {
    if (P.size === 'full') return Math.max(MIN, room() - 2);
    if (P.size === 'custom') return Math.max(MIN, Math.min(P.w, room() - GAP - MIN));
    return P.size === 'half' ? Math.round(innerWidth / 2) : THIRD;
  }
  function layout() {
    const w = panelWidth(), full = P.size === 'full', shell = document.querySelector('.shell');
    $('sb-wrap').style.setProperty('--sbw', w + 'px');
    $('sb-wrap').style.width = P.open ? (full ? w : w + GAP) + 'px' : '0px';
    $('sb-wrap').style.paddingLeft = P.open && !full ? GAP + 'px' : '0px';
    shell.classList.toggle('sb-full', P.open && full);
    shell.classList.toggle('paired', P.open && !full);
    fitBites();
  }
  /* Panel 1 and Panel 2 corner tabs: the bite widens to hold its label */
  const biteEdge = w => `M${w - 0.5} 0V0.5A8 8 0 0 1 ${w - 8.5} 8.5H18.5A10 10 0 0 0 8.5 18.5V35.5A8 8 0 0 1 0.5 43.5H0`;
  const biteHtml = (name, act) => `<div class="bite" data-bite="${act}"><svg class="edge" aria-hidden="true"><path class="fill"/><path class="rule"/></svg>${name ? `<span class="bite-tab">${NYS}<span class="nm">${name}</span></span>` : ''}<button type="button" class="bx" data-bx="${act}" aria-label="${act === 'page' ? 'Close the page' : 'Close the panel'}">${I('x')}</button></div>`;
  function fitBites() {
    document.querySelectorAll('.bite').forEach(b => {
      const nm = b.querySelector('.nm');
      // nsrgpt's CornerClose widths: 44px for the x alone; with a label, mark + 6px + label + 38px
      const w = nm ? Math.ceil(18.5 + 16 + 6 + (nm.offsetWidth || 48) + 38) : 44, e = biteEdge(w);
      b.style.width = w + 'px';
      const svg = b.querySelector('svg'); svg.setAttribute('viewBox', `0 0 ${w} 44`);
      svg.querySelector('.fill').setAttribute('d', `${e}V44H${w}V0Z`);
      svg.querySelector('.rule').setAttribute('d', e);
      if (b.dataset.bite === 'panel') $('sb-wrap').style.setProperty('--bite2', w + 'px');
    });
  }
  function setOpen(v) { P.open = v; layout(); if (v) renderPanel(); }
  function openPanel(view) { P.view = view || { kind: 'menu' }; P.q = ''; $('sb-q').value = ''; setOpen(true); }
  function togglePanel() { if (P.open) setOpen(false); else openPanel({ kind: 'menu' }); }

  const MENU = () => [
    ['Slack', `<img src="${A.root}logos/250px-Slack_icon_2019.svg.png" alt="">`],
    ['Discord', `<img src="${A.root}discord-icon.svg" alt="">`],
    ['Blocks', I('blocks'), null, { kind: 'blocks' }],
    ['Design', I('palette'), null, { kind: 'design' }],
    ...(A.themeRow ? [[document.documentElement.classList.contains('dark') ? 'Light mode' : 'Dark mode', themeMark(), null, { kind: 'theme' }]] : []),
    ['NYSgpt', NYS, 234],
    ['Artificial Analysis', `<img src="${A.root}logos/sources/artificial-analysis.png" alt="">`, 190],
    ['GitHub', GITHUB, 400],
    ['Hugging Face', `<img src="${A.root}logos/sources/huggingface.svg" alt="">`, 400],
    ['Kaggle', `<img src="${A.root}logos/sources/kaggle.png" alt="">`, 400],
    ['LLM Stats', `<img src="${A.root}logos/sources/llm-stats.png" alt="">`, 298],
    ['OpenRouter', `<img src="${A.root}logos/sources/openrouter.svg" alt="">`, 276],
  ];
  function renderPanel() {
    const v = P.view, deeper = v.kind !== 'menu';
    const item = v.kind === 'item' ? A.get(v.key) : null;
    $('sb-lead').innerHTML = deeper ? `<button type="button" class="sb-btn" id="sb-back" aria-label="Back">${I('arrow-left')}</button>` : '<span class="sb-dot"></span>';
    $('sb-title').textContent = v.kind === 'blocks' ? 'Blocks' : v.kind === 'design' ? 'Design' : item ? item.noun : 'Switchboard';
    const next = nextSize();
    $('sb-size').innerHTML = I(SIZE_ICON[next]); $('sb-size').setAttribute('aria-label', SIZE_LABEL[next]); $('sb-size').title = SIZE_LABEL[next];
    const body = $('sb-body');
    if (v.kind === 'blocks') return renderBlocks();
    if (v.kind === 'design') return renderDesign();
    if (item) {
      body.innerHTML = `<div class="sb-item" style="--type:${item.color}"><h2>${esc(item.title)}</h2><p>${esc(item.desc || '')}</p><button type="button" class="sb-pill" data-open="${esc(v.key)}">See in action</button></div>`;
      return;
    }
    const q = P.q.trim().toLowerCase();
    body.innerHTML = MENU().filter(([n]) => !q || n.toLowerCase().includes(q)).map(([n, mark, count, go]) =>
      `<button type="button" class="sb-row"${go ? ` data-go="${go.kind}"` : ''}><span class="sb-mark">${mark}</span><span class="sb-label">${n}</span>${count ? `<span class="sb-count">${count}</span>` : ''}<span class="sb-arrow">${I('arrow-right')}</span></button>`).join('');
  }
  /* ── Design: settings kept in localStorage 'as-design' and set as data- attributes on <html>; the page reads them in CSS ── */
  const DZ = [
    ['accent', 'Accent', [['blue', 'Blue', '#033882'], ['green', 'Green', '#00ff41'], ['orange', 'Orange', '#ff6b2c'], ['violet', 'Violet', '#8b3dff']]],
    ['theme', 'Theme', [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']]],
    ['bg', 'Dark background', [['terminal', 'Terminal black'], ['graphite', 'Graphite'], ['navy', 'Navy']]],
    ['density', 'Density', [['comfortable', 'Comfortable'], ['compact', 'Compact']]],
    ['radius', 'Corners', [['square', 'Square'], ['default', 'Default'], ['round', 'Round']]],
    ['cards', 'Card size', [['s', 'S'], ['m', 'M'], ['l', 'L']]],
    ['tfont', 'Title font', [['serif', 'Fraunces'], ['sans', 'DM Sans']]],
    ['dfont', 'Data font', [['jetbrains', 'JetBrains Mono'], ['plex', 'IBM Plex Mono']]],
    ['lines', 'Table column lines', [['on', 'On'], ['off', 'Off']]],
    ['zebra', 'Striped rows', [['off', 'Off'], ['on', 'On']]],
    ['align', 'Default text alignment', [['l', 'Left'], ['c', 'Center'], ['r', 'Right']]],
    ['motion', 'Motion', [['full', 'Full'], ['reduced', 'Reduced']]],
  ];
  const DZ_DEF = { accent: 'blue', bg: 'terminal', density: 'comfortable', radius: 'default', cards: 'm', tfont: 'serif', dfont: 'jetbrains', lines: 'on', zebra: 'off', align: 'c', motion: 'full' };
  let D = (() => { try { return { ...DZ_DEF, ...JSON.parse(localStorage.getItem('as-design') || '{}') }; } catch { return { ...DZ_DEF }; } })();
  const themeNow = () => localStorage.getItem('theme') || (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  const sysDark = matchMedia('(prefers-color-scheme: dark)');
  let redrawTheme = () => {}, flipTheme = null, themeMark = () => '';
  function setTheme(t) {
    localStorage.setItem('theme', t);
    const on = t === 'dark' || (t === 'system' && sysDark.matches);
    document.documentElement.classList.toggle('dark', on); redrawTheme(); A?.onTheme?.(on);
  }
  sysDark.addEventListener('change', () => { if (localStorage.getItem('theme') === 'system') setTheme('system'); });
  function applyDesign() {
    const h = document.documentElement;
    Object.keys(DZ_DEF).forEach(k => { if (D[k] === DZ_DEF[k]) delete h.dataset[k]; else h.dataset[k] = D[k]; });
    if (D.dfont === 'plex' && !document.getElementById('as-plex')) document.head.insertAdjacentHTML('beforeend', '<link id="as-plex" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap">');
  }
  applyDesign();
  if (localStorage.getItem('theme') === 'system') document.documentElement.classList.toggle('dark', sysDark.matches);
  function renderDesign() {
    const cur = k => k === 'theme' ? themeNow() : D[k];
    $('sb-body').innerHTML = `<div class="dz">${DZ.map(([k, label, opts]) => `<div class="dz-sec"><p class="dz-h">${label}</p><div class="dz-seg">${opts.map(([v, l, c]) =>
      `<button type="button" class="dz-opt${c ? ' dz-sw' : ''}${cur(k) === v ? ' on' : ''}" data-dz="${k}" data-v="${v}"${c ? ` style="--c:${c}"` : ''}>${c ? '<i></i>' : ''}${l}</button>`).join('')}</div></div>`).join('')}
      <div class="dz-acts"><button type="button" class="dz-btn" data-dzact="reset">Reset</button><button type="button" class="dz-btn" data-dzact="css">Copy as CSS variables</button></div></div>`;
  }
  function designClick(e) {
    const o = e.target.closest('[data-dz]');
    if (o) { const k = o.dataset.dz, v = o.dataset.v; if (k === 'theme') setTheme(v); else { D[k] = v; localStorage.setItem('as-design', JSON.stringify(D)); applyDesign(); A?.onDesign?.(k, v); } return renderDesign(); }
    const act = e.target.closest('[data-dzact]')?.dataset.dzact;
    if (act === 'reset') { D = { ...DZ_DEF }; localStorage.removeItem('as-design'); applyDesign(); A?.onDesign?.('reset'); return renderDesign(); }
    if (act === 'css') {
      const cs = getComputedStyle(document.documentElement), keys = ['--acc', '--acc-text', '--acc-ring', '--acc-line', '--as-bg', '--as-surface', '--as-tile', '--as-line', '--as-inset', '--as-strong', '--as-r'];
      const text = `:root {\n${keys.map(k => `  ${k}: ${cs.getPropertyValue(k).trim()};`).join('\n')}\n}`;
      return A.copy ? A.copy(text, 'CSS variables copied') : navigator.clipboard.writeText(text);
    }
  }

  let dragKey = null;
  function renderBlocks() {
    const body = $('sb-body');
    const w = Math.max(0, body.clientWidth - 40), GAP = 10;
    const cols = Math.min(6, Math.max(3, Math.floor((w + GAP) / (120 + GAP))));
    const side = (w - GAP * (cols - 1)) / cols;
    const last = Math.max(-1, ...S.shelf.values());
    const rows = Math.max(Math.ceil((last + 1) / cols) + 1, side > 0 ? Math.ceil((body.clientHeight - 40 + GAP) / (side + GAP)) : 0);
    const bySlot = new Map([...S.shelf].map(([k, s]) => [s, k]));
    const q = P.q.trim().toLowerCase();
    const tile = k => {
      const it = A.get(k); if (!it) return '';
      return `<div class="sb-tile" draggable="true" data-k="${esc(k)}" style="--type:${it.color}"><span class="sic">${it.icon}</span><span class="sl">${esc(it.title)}</span><span class="sm">${esc(it.noun)}</span><button type="button" class="sx" data-rm="${esc(k)}" aria-label="Remove">${I('x', 14)}</button></div>`;
    };
    const cells = q
      ? [...S.shelf.keys()].filter(k => (A.get(k)?.title || '').toLowerCase().includes(q)).map(tile)
      : Array.from({ length: rows * cols }, (_, i) => (bySlot.has(i) ? tile(bySlot.get(i)) : `<button type="button" class="sb-empty" data-slot="${i}" aria-label="Add a block here" title="Add a block">${I('plus')}</button>`));
    body.innerHTML = `<div class="sb-shelf" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${cells.join('')}</div>`;
  }

  /* ── kebab menu (opens on hover; on click when A.kebabClick) ── */
  let menu = null, menuFor = null, closeT = 0;
  function closeMenu() { clearTimeout(closeT); menu?.remove(); menu = null; if (menuFor) menuFor.setAttribute('aria-expanded', 'false'); menuFor = null; }
  const later = () => { clearTimeout(closeT); closeT = setTimeout(closeMenu, 160); };
  function openMenu(btn) {
    if (menuFor === btn) return clearTimeout(closeT);
    closeMenu();
    const k = btn.dataset.k, it = A.get(k); if (!it) return;
    menuFor = btn; btn.setAttribute('aria-expanded', 'true');
    const row = (act, icon, label, extra = '') => `<button type="button" class="km-row" data-act="${act}">${icon}<span>${label}</span>${extra}</button>`;
    const star = S.favs.has(k) ? I('star').replace('fill="none"', 'fill="#fbbf24"') : I('star');
    const pin = isPinned(k) ? I('pin').replace('fill="none"', 'fill="currentColor"') : I('pin');
    menu = document.createElement('div');
    menu.className = 'km'; menu.setAttribute('role', 'menu');
    menu.innerHTML = `<div class="km-head"><b>${esc(it.title)}</b><span>${esc(it.group)}</span></div><div class="km-sep"></div>` +
      row('pin', pin, isPinned(k) ? 'Unpin' : 'Pin to top') + row('fav', star, S.favs.has(k) ? 'Unfavorite' : 'Favorite') +
      row('shelf', I('layout-grid'), onShelf(k) ? 'Remove from Blocks' : 'Add to Blocks', onShelf(k) ? `<span class="chk">${I('check', 14)}</span>` : '') +
      '<div class="km-sep"></div>' + row('open', I('arrow-up-right'), 'Open in catalog') + row('panel', I('panel-right'), 'Open in panel') + row('api', I('plug'), 'Try API') + row('copy', I('copy'), 'Copy name');
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect(), h = menu.offsetHeight;
    const top = r.bottom + 4 + h > innerHeight - 8 && r.top - h - 4 > 8 ? r.top - h - 4 : r.bottom + 4;
    menu.style.top = top + 'px'; menu.style.right = (innerWidth - r.right) + 'px';
    menu.addEventListener('mouseenter', () => clearTimeout(closeT));
    if (!A.kebabClick) menu.addEventListener('mouseleave', later);
    menu.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const act = b.dataset.act; closeMenu();
      if (act === 'pin') togglePin(k);
      else if (act === 'fav') toggleFav(k);
      else if (act === 'shelf') toggleShelf(k);
      else if (act === 'open') A.open(k);
      else if (act === 'panel') openPanel({ kind: 'item', key: k });
      else if (act === 'api') (A.tryApi || A.open)(k);
      else if (act === 'copy') A.copy(it.title, 'Name copied');
    });
  }

  /* ── keyboard shortcuts ── */
  let dialog = null;
  const keys = ks => ks.map(k => k === '+' ? '<span class="shortcut-plus">+</span>' : k === 'or' ? '<span class="shortcut-or">or</span>' : `<kbd class="kbd">${k}</kbd>`).join('');
  function shortcuts() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'shortcuts-dialog';
      dialog.innerHTML = `<div class="shortcuts-header"><h2>Keyboard shortcuts</h2><button type="button" class="shortcuts-close" aria-label="Close">${I('x', 20)}</button></div>` +
        `<dl class="shortcuts-list">${A.shortcuts.map(([d, ...ks]) => `<div class="shortcut-row"><dd class="shortcut-keys">${keys(ks)}</dd><dt class="shortcut-description">${d}</dt></div>`).join('')}</dl>`;
      document.body.appendChild(dialog);
      const close = () => { dialog.classList.add('closing'); setTimeout(() => { dialog.classList.remove('closing'); dialog.close(); }, 150); };
      dialog.querySelector('.shortcuts-close').addEventListener('click', close);
      dialog.addEventListener('click', e => { if (e.target === dialog) close(); });
      dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
    }
    if (!dialog.open) dialog.showModal();
  }

  let nav = -1;
  const tiles = () => [...document.querySelectorAll(A.tileSelector)];
  function setNav(i) {
    const ts = tiles();
    ts.forEach(t => t.removeAttribute('data-nav-on'));
    nav = i;
    if (i < 0 || !ts[i]) { nav = -1; return; }
    ts[i].setAttribute('data-nav-on', '');
    ts[i].scrollIntoView({ block: 'nearest' });
  }
  const columns = ts => { if (!ts.length) return 1; const top = Math.round(ts[0].getBoundingClientRect().top); let n = 0; while (n < ts.length && Math.round(ts[n].getBoundingClientRect().top) === top) n++; return n || 1; };
  function onKey(e) {
    if (dialog?.open) return;
    const typing = e.target.closest?.('input, textarea, select');
    if (e.key === '?' && e.shiftKey && !typing) { e.preventDefault(); return shortcuts(); }
    const search = A.search();
    if (e.target === search && e.key === 'ArrowDown') { e.preventDefault(); search.blur(); return setNav(0); }
    if (nav < 0 || typing) return;
    const ts = tiles(), cols = columns(ts);
    const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
    if (move) {
      e.preventDefault();
      const to = nav + move;
      if (to < 0) { setNav(-1); return search.focus(); }
      setNav(Math.min(ts.length - 1, to));
      if (A.isOpen?.() && ts[nav]) A.open(A.keyOf(ts[nav]));   // an open item follows the arrow keys
      return;
    }
    const k = ts[nav] && A.keyOf(ts[nav]);
    if (!k) return;
    if (e.key === 'Enter') { e.preventDefault(); return A.open(k); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'c') { e.preventDefault(); return A.copy(A.get(k).title, 'Name copied'); }
    if (e.shiftKey && e.key === 'C') { e.preventDefault(); return A.copyAlt(k); }
    if (e.key === 'Escape') setNav(-1);
  }

  function init(adapter) {
    A = adapter; load();
    if (A.theme || A.themeRow) {
      const MOON = '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>';
      const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>';
      const dark = () => document.documentElement.classList.contains('dark');
      themeMark = () => `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="${dark() ? 'color:#fbbf24;fill:none' : 'color:#033882;fill:rgba(254,240,138,.6)'}">${dark() ? SUN : MOON}</svg>`;
      // the theme flips with a circle that grows from the point clicked (sports HeroCard)
      flipTheme = (x, y) => {
        const next = !dark(), apply = () => setTheme(next ? 'dark' : 'light');
        if (!document.startViewTransition || document.documentElement.dataset.motion === 'reduced') return apply();
        const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        document.startViewTransition(apply).ready.then(() => document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          { duration: 600, easing: 'cubic-bezier(.76,.32,.29,.99)', pseudoElement: '::view-transition-new(root)' }));
      };
      if (A.themeRow) redrawTheme = () => { if (P.open && (P.view.kind === 'menu' || P.view.kind === 'design')) renderPanel(); };
      else {
        const draw = b => { b.setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode'); b.innerHTML = themeMark(); };
        document.getElementById('sb-toggle')?.insertAdjacentHTML('beforebegin', '<button type="button" class="round" id="theme-toggle"></button>');
        const tb = $('theme-toggle'); tb.style.marginRight = '12px'; draw(tb); redrawTheme = () => { draw(tb); if (P.open && P.view.kind === 'design') renderDesign(); };
        tb.addEventListener('click', () => { const r = tb.getBoundingClientRect(); flipTheme(r.left + r.width / 2, r.top + r.height / 2); });
      }
    }
    if (A.title) {
      document.getElementById('side-toggle')?.insertAdjacentHTML('afterend', `<span class="hdr-title"><span class="hdr-text" title="${esc(A.title)}">${esc(A.title)}</span><button type="button" class="hdr-copy" id="hdr-copy" aria-label="Copy title" title="Copy">${I('copy', 14)}</button></span>`);
      $('hdr-copy').addEventListener('click', e => { const b = e.currentTarget; navigator.clipboard.writeText(A.title).then(() => { b.innerHTML = I('check', 14); setTimeout(() => { b.innerHTML = I('copy', 14); }, 1500); }); });
    }
    document.querySelector('.frame').insertAdjacentHTML('afterend', `<div class="sb-wrap" id="sb-wrap"><div class="sb-handle" id="sb-handle" role="separator" aria-orientation="vertical" aria-label="Resize the panels" tabindex="0"><span></span></div><aside class="sb-panel" id="sb-panel">
      <header class="app-header sb-header"><span id="sb-lead"></span><span class="sb-title" id="sb-title">Switchboard</span><button type="button" class="sb-btn" id="sb-size"></button><button type="button" class="sb-btn" id="sb-close" aria-label="Close the panel">${I('x')}</button></header>
      <div class="sb-body thin-scrollbar" id="sb-body"></div>
      <div class="sb-search"><input id="sb-q" placeholder="Search..." autocomplete="off"></div>
    </aside></div>`);
    $('sb-close').addEventListener('click', () => setOpen(false));
    $('sb-size').addEventListener('click', () => { P.size = nextSize(); layout(); renderPanel(); });
    // the divider: drag the panels apart, both move together; a double click goes back to the third
    const h = $('sb-handle'), shell = document.querySelector('.shell');
    const resizeTo = x => { P.size = 'custom'; P.w = shell.getBoundingClientRect().right - GAP - x - GAP / 2; layout(); };
    h.addEventListener('pointerdown', e => { if (e.button !== 0) return; e.preventDefault(); h.setPointerCapture(e.pointerId); shell.classList.add('dragging'); });
    h.addEventListener('pointermove', e => { if (h.hasPointerCapture(e.pointerId)) resizeTo(e.clientX); });
    const stop = () => { shell.classList.remove('dragging'); renderPanel(); };
    h.addEventListener('pointerup', stop); h.addEventListener('pointercancel', stop); h.addEventListener('lostpointercapture', stop);
    h.addEventListener('dblclick', () => { P.size = 'third'; layout(); renderPanel(); });
    h.addEventListener('keydown', e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); P.size = 'custom'; P.w = panelWidth() + (e.key === 'ArrowLeft' ? 24 : -24); layout(); });
    // the corner tabs: Panel 2's x closes the panel, Panel 1's gives the page to the panel
    document.querySelector('.frame').insertAdjacentHTML('beforeend', biteHtml(A.pageBite ?? 'Panel 1', 'page'));
    $('sb-panel').insertAdjacentHTML('beforeend', biteHtml('', 'panel'));
    document.fonts?.ready.then(fitBites);
    document.addEventListener('click', e => { const b = e.target.closest('[data-bx]'); if (!b) return; if (b.dataset.bx === 'panel') setOpen(false); else if (b.dataset.bx === 'page') { P.size = 'full'; layout(); renderPanel(); } });
    // AppShellHeader: the shadow only while something has scrolled beneath it
    [['.frame > .app-header', '#scroll'], ['.side-header', '.side-body'], ['.sb-header', '#sb-body']].forEach(([hs, ss]) => {
      const hd = document.querySelector(hs), sc = document.querySelector(ss); if (!hd || !sc) return;
      const on = () => hd.classList.toggle('scrolled', sc.scrollTop > 0);
      sc.addEventListener('scroll', on, { passive: true }); on();
    });
    // Geography: the site's dropdown
    const geo = $('f-geo');
    if (geo) {
      const OPTS = ['All', 'New York', 'United States', 'Global'];
      let val = 'All';
      const draw = () => { geo.innerHTML = `<button type="button" class="geo" id="f-geo-btn" aria-haspopup="listbox"><span>${val}</span>${I('chevron-down', 14)}</button><div class="geo-menu" role="listbox">${OPTS.map(o => `<button type="button" class="geo-opt${o === val ? ' on' : ''}" data-geo="${o}" role="option">${o}${I('check', 14)}</button>`).join('')}</div>`; };
      draw();
      geo.addEventListener('click', e => { const o = e.target.closest('[data-geo]'); if (o) { val = o.dataset.geo; draw(); return; } if (e.target.closest('.geo')) geo.classList.toggle('open'); });
      document.addEventListener('click', e => { if (!e.target.closest('#f-geo')) geo.classList.remove('open'); });
      $('f-reset')?.addEventListener('click', () => { val = 'All'; draw(); });
    }
    $('sb-q').addEventListener('input', () => { P.q = $('sb-q').value; renderPanel(); });
    $('sb-panel').addEventListener('click', e => {
      if (e.target.closest('#sb-back')) return openPanel({ kind: 'menu' });
      if (P.view.kind === 'design' && e.target.closest('#sb-body')) return designClick(e);
      const go = e.target.closest('[data-go]'); if (go) return go.dataset.go === 'theme' ? flipTheme?.(e.clientX, e.clientY) : openPanel({ kind: go.dataset.go });
      const rm = e.target.closest('[data-rm]'); if (rm) { e.stopPropagation(); return toggleShelf(rm.dataset.rm); }
      const op = e.target.closest('[data-open]'); if (op) return A.open(op.dataset.open);
      const t = e.target.closest('.sb-tile'); if (t) return A.open(t.dataset.k);
    });
    $('sb-body').addEventListener('dragstart', e => { const t = e.target.closest('.sb-tile'); if (!t) return; dragKey = t.dataset.k; t.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragKey); });
    $('sb-body').addEventListener('dragend', () => { dragKey = null; document.querySelectorAll('.sb-tile.drag, .sb-empty.over').forEach(x => x.classList.remove('drag', 'over')); });
    $('sb-body').addEventListener('dragover', e => {
      const c = e.target.closest('.sb-empty, .sb-tile'); if (!dragKey || !c) return;
      e.preventDefault();
      document.querySelectorAll('.sb-empty.over').forEach(x => x !== c && x.classList.remove('over'));
      if (c.classList.contains('sb-empty')) c.classList.add('over');
    });
    $('sb-body').addEventListener('drop', e => {
      const c = e.target.closest('.sb-empty, .sb-tile'); if (!dragKey || !c) return;
      e.preventDefault();
      const slot = c.classList.contains('sb-empty') ? +c.dataset.slot : S.shelf.get(c.dataset.k);
      if (slot !== undefined) place(dragKey, slot);
      dragKey = null;
    });
    new ResizeObserver(() => { if (P.open && P.view.kind === 'blocks') renderBlocks(); }).observe($('sb-body'));
    addEventListener('resize', () => { if (P.open) layout(); });

    if (!A.kebabClick) {
      document.addEventListener('mouseover', e => { const b = e.target.closest('.kb'); if (b) openMenu(b); });
      document.addEventListener('mouseout', e => { const b = e.target.closest('.kb'); if (b && !b.contains(e.relatedTarget)) later(); });
    }
    document.addEventListener('click', e => {
      const p = e.target.closest('.pnl[data-k]');
      if (p) { e.preventDefault(); e.stopPropagation(); const k = p.dataset.k; if (!onShelf(k)) toggleShelf(k); return openPanel({ kind: 'blocks' }); }
      const kb = e.target.closest('.kb');
      if (kb) { e.preventDefault(); e.stopPropagation(); return A.kebabClick && menuFor === kb ? closeMenu() : openMenu(kb); }
      if (A.kebabClick && menu && !e.target.closest('.km')) closeMenu();
    }, true);
    addEventListener('scroll', closeMenu, true);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', e => {
      const t = e.target.closest(A.tileSelector); if (!t) return;
      const ts = tiles(), i = ts.indexOf(t); if (i < 0) return;
      ts.forEach(x => x.removeAttribute('data-nav-on')); nav = i; t.setAttribute('data-nav-on', '');
    });
    document.getElementById('kbd-hint')?.addEventListener('click', shortcuts);
    A.search()?.addEventListener('input', () => setNav(-1));
    const wrap = $('sb-wrap'); wrap.style.transition = 'none'; layout(); renderPanel(); wrap.offsetWidth; wrap.style.transition = '';
  }

  /* lists (2026-11-27): once someone clicks an item in one of these lists, the arrow keys move a highlight through it and Enter or Space
     acts on the highlighted item. cfg: { list, item, axis: 'y' | 'x', from: an input that hands ArrowDown to the list, auto: () => true while
     the list takes the keys without a click (an open menu), visible: el => bool, enter: el => {} } */
  let LS = [], lcur = null;
  const litems = c => [...document.querySelectorAll(`${c.list} ${c.item}`)].filter(el => el.offsetParent !== null && (!c.visible || c.visible(el)));
  function lmark(el) { document.querySelectorAll('.kb-cur').forEach(x => x.classList.remove('kb-cur')); if (el) { el.classList.add('kb-cur'); el.scrollIntoView({ block: 'nearest' }); } }
  function lists(cfgs) { LS = LS.concat(cfgs); }
  document.addEventListener('pointerdown', e => {
    for (const c of LS) { const it = e.target.closest(`${c.list} ${c.item}`); if (it) { lcur = { c, i: litems(c).indexOf(it) }; lmark(null); return; } }
    if (!LS.length || !e.target.closest(LS.map(c => c.list).join(','))) { lcur = null; lmark(null); }
  }, true);
  document.addEventListener('keydown', e => {
    if (!LS.length || e.metaKey || e.ctrlKey || e.altKey) return;
    if (lcur?.c.auto && !lcur.c.auto()) lcur = null;
    const auto = LS.find(c => c.auto && c.auto());
    const from = !auto && LS.find(c => c.from && e.target.matches?.(c.from));
    const st = auto ? (lcur?.c === auto ? lcur : { c: auto, i: -1 }) : from ? (lcur?.c === from ? lcur : { c: from, i: -1 }) : lcur;
    if (!st || (!auto && !from && e.target.closest?.('input, textarea, select'))) return;
    const c = st.c, keys = c.axis === 'x' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'], d = e.key === keys[0] ? -1 : e.key === keys[1] ? 1 : 0;
    if (e.key === 'Escape') { lcur = null; return lmark(null); }
    const its = litems(c);
    if (d) {
      e.preventDefault(); e.stopImmediatePropagation();
      const i = Math.max(0, Math.min(its.length - 1, st.i < 0 ? 0 : st.i + d)); lcur = { c, i }; lmark(its[i]); return;
    }
    if ((e.key === 'Enter' || (e.key === ' ' && !from)) && its[st.i] && (st.i >= 0)) {
      e.preventDefault(); e.stopImmediatePropagation();
      const i = st.i; (c.enter || (el => el.click()))(its[i]);
      if (!c.auto) setTimeout(() => { const n = litems(c); if (n[i]) lmark(n[i]); }, 0);
    }
  }, true);

  window.AppShell = { biteHtml, fitBites, lists, toggleShelf, toggleFav, isFav: k => S.favs.has(k), init, openPanel, togglePanel, reflow: () => P.open && layout(), shortcuts, pinnedFirst, isPinned, onShelf, kebabHtml, pnlHtml, pinHtml, icon: I, NYS };
})();
