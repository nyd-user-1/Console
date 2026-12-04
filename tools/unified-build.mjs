// Builds unified.html (2026-12-03): the Lab, the API explorer and the Completeness report as views of one selection.
// The page takes its head, helpers and list of APIs from api-explorer.html, so run this again after that page changes:
//   node tools/unified-build.mjs
import fs from 'node:fs';
const ax = fs.readFileSync('api-explorer.html', 'utf8');
const between = (a, b) => { const i = ax.indexOf(a), j = ax.indexOf(b, i); if (i < 0 || j < 0) throw new Error('marker: ' + a.slice(0, 40)); return ax.slice(i, j); };
const head = ax.slice(0, ax.indexOf('</style>\n</head>')).replace('<title>API explorer · NYSgpt</title>', '<title>Unified view · NYSgpt</title>');
const helpers = between('const $ = id =>', '/* ── the API explorer (2026-11-30)');
const apis = ax.match(/const APIS = (\[.*?\]);\n/s)[1];
const cxIds = ax.match(/const CX_IDS = (\{[\s\S]*?\});\n/)[1];
const init = between('AppShell.init({', "$('sb-toggle').addEventListener");

const css = `
  /* the unified view: one rail, one selection; the three pages are its views */
  .ax-bar .cs + .cs { width: calc(var(--lif-w) + 60px); }
  .ax-bar .cs-btn > span:not(.cs-lg):not(.u-mk) { flex: 1; min-width: 0; overflow: hidden; text-align: left; text-overflow: ellipsis; white-space: nowrap; }
  .cs-row { align-items: center; } .cs-row b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cs-row small { display: block; overflow: hidden; font: 400 11px/1.4 'JetBrains Mono', monospace; color: var(--muted); text-overflow: ellipsis; white-space: nowrap; }
  .cs-row .u-txt { flex: 1; min-width: 0; text-align: left; } .cs-row .u-txt b { display: block; }
  .u-mk { display: inline-flex; flex: 0 0 auto; flex-direction: row; gap: 6px; align-items: center; color: var(--muted); font-size: 12px; white-space: nowrap; } .u-mk svg { flex-shrink: 0; }
  .cs-pop #es-list, .cs-pop #cs-list { max-height: 420px; overflow-y: auto; }
  .u-sep { width: 1px; margin: 14px 0; background: var(--line); }
  .ax-bar .tl .tab.off { opacity: .35; }
  .ax-bar .tl .tab.u-cx { padding: 0 20px; font-size: 14px; color: var(--muted); } .ax-bar .tl .tab.u-cx.on { color: var(--text); }
  .ax-bar .tr { display: block; flex: 1; min-width: 0; padding: 0 24px; overflow: hidden; font-size: 14px; line-height: 64px; color: var(--muted); text-align: right; text-overflow: ellipsis; white-space: nowrap; }
  .u-stage { position: relative; flex: 1; min-height: 0; }
  .u-stage iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: transparent; }
  .u-stage .ax-empty { position: absolute; inset: 0; }
  .u-stage .ax-empty code { max-width: 720px; margin-top: 8px; font: 400 12px/1.5 'JetBrains Mono', monospace; overflow-wrap: anywhere; }
`;

const body = `<body>
<div class="shell">
<div class="side-wrap" id="side-wrap"><script>document.write(AppShell.sideBarHtml({}))</script></div>
  <main class="frame" id="frame">
    <header class="app-header"><script>document.write(AppShell.headerHtml({}))</script></header>
    <div class="frame-body">
      <div class="ax-bar">
        <div class="cs" id="cs"></div>
        <div class="cs" id="es"></div>
        <div class="tl" id="u-tabs"></div>
        <div class="tr" id="u-st"></div>
      </div>
      <div class="u-stage">
        <iframe id="f-lab" title="Data" hidden></iframe>
        <iframe id="f-api" title="API" hidden></iframe>
        <iframe id="f-cx" title="Completeness" hidden></iframe>
        <div class="ax-empty" id="u-none" hidden></div>
      </div>
    </div>
  </main>
</div>
<div class="dd" id="dd" hidden></div>
<div class="toast" id="toast"></div>
<script src="parts/completeness-data.js"></script>
<script>
${helpers}
const icon = (n, s) => LabUI.ICONS[n] ? LabUI.icon(n, s) : lu(n, s);
L['plug'] = L['plug'] || [['path', { d: 'M12 22v-5' }], ['path', { d: 'M9 8V2' }], ['path', { d: 'M15 8V2' }], ['path', { d: 'M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z' }]];
L['flask-conical'] = L['flask-conical'] || [['path', { d: 'M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2' }], ['path', { d: 'M6.453 15h11.094' }], ['path', { d: 'M8.5 2h7' }]];
L['square-terminal'] = L['square-terminal'] || [['path', { d: 'm7 11 2-2-2-2' }], ['path', { d: 'M11 13h4' }], ['rect', { width: '18', height: '18', x: '3', y: '3', rx: '2', ry: '2' }]];
L['table'] = L['table'] || [['path', { d: 'M12 3v18' }], ['rect', { width: '18', height: '18', x: '3', y: '3', rx: '2' }], ['path', { d: 'M3 9h18' }], ['path', { d: 'M3 15h18' }]];
L['cpu'] = L['cpu'] || [['rect', { width: '16', height: '16', x: '4', y: '4', rx: '2' }], ['rect', { width: '6', height: '6', x: '9', y: '9', rx: '1' }], ['path', { d: 'M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2' }]];
L['database'] = L['database'] || [['ellipse', { cx: '12', cy: '5', rx: '9', ry: '3' }], ['path', { d: 'M3 5V19A9 3 0 0 0 21 19V5' }], ['path', { d: 'M3 12A9 3 0 0 0 21 12' }]];
L['unplug'] = L['unplug'] || LabUI.ICONS['unplug'];

/* ── the selection: a source, then one endpoint of it, with the table loaded from that endpoint where there is one ── */
const APIS = ${apis};
const CX_IDS = ${cxIds};
const CX = window.COMPLETENESS || [];
const SOURCES = [];
const srcOf = (name, logo) => SOURCES.find(s => s.name === name) || (SOURCES.push({ name, logo: logo || '', items: [] }), SOURCES.at(-1));
for (const a of APIS) { const s = srcOf(a.name, a.logo); a.groups.flatMap(([, l]) => l).forEach(e => s.items.push({ title: e.t, path: e.p, api: a.id, cx: CX_IDS[a.id]?.[e.p] || null })); }
for (const e of CX) { const s = srcOf(e.source); const it = s.items.find(i => i.cx === e.id); if (it) Object.assign(it, { e, lab: e.lab }); else s.items.push({ title: e.what || e.endpoint, path: e.endpoint, cx: e.id, e, lab: e.lab }); }
const score = s => (s.items.some(i => i.api && i.lab) ? 0 : s.items.some(i => i.api) ? 1 : 2);
SOURCES.sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name));
for (const s of SOURCES) s.items.sort((a, b) => (b.api && b.lab ? 1 : 0) - (a.api && a.lab ? 1 : 0));

const DATA = [['sample', 'table', 'Table'], ['ai', 'cpu', 'AI'], ['sql', 'database', 'SQL'], ['py', 'square-terminal', 'Python']];
const API = [['api', 'plug', 'Request'], ['mcp', 'unplug', 'MCP'], ['tests', 'flask-conical', 'API tests']];
const S = { src: SOURCES[0], item: SOURCES[0].items[0], tab: new URLSearchParams(location.search).get('tab') || 'sample' };
const kindOf = t => DATA.some(x => x[0] === t) ? 'lab' : API.some(x => x[0] === t) ? 'api' : 'cx';
const has = (it, k) => k === 'lab' ? !!it.lab : k === 'api' ? !!it.api : !!it.cx;
const fmt = n => n == null ? '' : Number(n).toLocaleString('en-US');
const pct = e => e && e.percent != null ? (Math.round(e.percent * 10) / 10) + '%' : '';
const logo = s => \`<span class="cs-lg">\${s.logo ? \`<img src="\${s.logo}" alt="">\` : esc(s.name[0])}</span>\`;
const marks = it => \`<span class="u-mk">\${it.api ? icon('plug', 14) : ''}\${it.lab ? icon('table', 14) : ''}\${pct(it.e)}</span>\`;

function drawPickers() {
  $('cs').innerHTML = \`<button type="button" class="cs-btn" aria-haspopup="listbox">\${logo(S.src)}<span>\${esc(S.src.name)}</span>\${icon('chevron-down', 16)}</button>\` +
    \`<div class="cs-pop"><label class="cs-q">\${icon('search', 16)}<input id="cs-q" placeholder="Switch to another source..." autocomplete="off"></label><div id="cs-list"></div></div>\`;
  $('es').innerHTML = \`<button type="button" class="cs-btn" aria-haspopup="listbox"><span>\${esc(S.item.title)}</span>\${icon('chevron-down', 16)}</button>\` +
    \`<div class="cs-pop"><label class="cs-q">\${icon('search', 16)}<input id="es-q" placeholder="Endpoint or table..." autocomplete="off"></label><div id="es-list"></div></div>\`;
  const sl = () => { const q = $('cs-q').value.toLowerCase(); $('cs-list').innerHTML = SOURCES.map((s, i) => [s, i]).filter(([s]) => !q || s.name.toLowerCase().includes(q)).map(([s, i]) => \`<button type="button" class="cs-row\${s === S.src ? ' on' : ''}" data-s="\${i}">\${logo(s)}<b>\${esc(s.name)}</b><span class="u-mk">\${fmt(s.items.length)}</span></button>\`).join(''); };
  const el = () => { const q = $('es-q').value.toLowerCase(); $('es-list').innerHTML = S.src.items.map((it, i) => [it, i]).filter(([it]) => !q || (it.title + ' ' + it.path + ' ' + (it.lab || []).join(' ')).toLowerCase().includes(q)).map(([it, i]) => \`<button type="button" class="cs-row\${it === S.item ? ' on' : ''}" data-i="\${i}"><span class="u-txt"><b>\${esc(it.title)}</b><small>\${esc(it.path || '')}\${it.lab ? ' · ' + esc(it.lab.join(' / ')) : ''}</small></span>\${marks(it)}</button>\`).join(''); };
  sl(); el(); $('cs-q').addEventListener('input', sl); $('es-q').addEventListener('input', el);
}
for (const id of ['cs', 'es']) $(id).addEventListener('click', e => {
  const s = e.target.closest('[data-s]'), i = e.target.closest('[data-i]');
  if (s) { S.src = SOURCES[+s.dataset.s]; S.item = S.src.items[0]; return pick(); }
  if (i) { S.item = S.src.items[+i.dataset.i]; return pick(); }
  if (e.target.closest('.cs-btn')) { const open = !$(id).classList.contains('open'); $('cs').classList.remove('open'); $('es').classList.remove('open'); $(id).classList.toggle('open', open); if (open) setTimeout(() => $(id + '-q').focus(), 0); }
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('.cs')) { $('cs').classList.remove('open'); $('es').classList.remove('open'); } });

function drawTabs() {
  const b = ([k, i, l]) => \`<button class="tab ti-btn\${S.tab === k ? ' on' : ''}\${has(S.item, kindOf(k)) ? '' : ' off'}" data-t="\${k}" data-tip="\${l}" aria-label="\${l}">\${icon(i, 18)}</button>\`;
  $('u-tabs').innerHTML = DATA.map(b).join('') + '<span class="u-sep"></span>' + API.map(b).join('') + '<span class="u-sep"></span>' +
    \`<button class="tab u-cx\${S.tab === 'cx' ? ' on' : ''}\${S.item.cx ? '' : ' off'}" data-t="cx">Completeness</button>\`;
  const e = S.item.e;
  $('u-st').title = e && e.percent != null ? \`\${fmt(e.rows_held)} of \${fmt(e.source_total)} rows\` : '';
  $('u-st').textContent = !e ? '' : e.percent != null ? \`\${pct(e)} held\` : e.rows_held != null ? \`\${fmt(e.rows_held)} rows held · \${e.status}\` : e.status;
}
$('u-tabs').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { S.tab = b.dataset.t; drawTabs(); show(); } });

const FR = { lab: { el: $('f-lab'), key: '' }, api: { el: $('f-api'), key: '' }, cx: { el: $('f-cx'), key: '' } };
const enc = encodeURIComponent;
function show() {
  const it = S.item, k = kindOf(S.tab);
  for (const f of Object.values(FR)) f.el.hidden = true;
  $('u-none').hidden = true;
  if (!has(it, k)) {
    const e = it.e;
    $('u-none').innerHTML = k === 'lab' ? (e && e.table ? \`<b>Not in the Lab</b>Held as \${esc(e.table)}\${e.rows_held != null ? ': ' + fmt(e.rows_held) + ' rows' : ''}.\` : '<b>No data held from this endpoint</b>')
      : k === 'api' ? \`<b>Not in the API explorer</b>\${e && e.request ? \`<code>\${esc(e.request)}</code>\` : ''}\` : '<b>Not measured</b>';
    $('u-none').hidden = false; return;
  }
  const f = FR[k];
  if (k === 'lab') { const key = it.lab.join('|'); if (f.key !== key) { f.key = key; f.el.src = \`lab.html?pane=1&rail=0&db=\${enc(it.lab[0])}&table=\${enc(it.lab[1])}&tab=\${S.tab}\`; } else f.el.contentWindow.postMessage({ tab: S.tab }, '*'); }
  if (k === 'api') { const key = it.api + '|' + it.path; if (f.key !== key) { f.key = key; f.el.src = \`api-explorer.html?pane=1&rail=0&api=\${enc(it.api)}&ep=\${enc(it.path)}&mode=\${S.tab}\`; } else f.el.contentWindow.postMessage({ mode: S.tab }, '*'); }
  if (k === 'cx') { if (f.key !== it.cx) { f.key = it.cx; f.el.src = \`completeness.html?pane=1&id=\${enc(it.cx)}\`; } }
  f.el.hidden = false;
}
function pick() { $('cs').classList.remove('open'); $('es').classList.remove('open'); if (!has(S.item, kindOf(S.tab))) S.tab = S.item.lab ? 'sample' : S.item.api ? 'api' : 'cx'; drawPickers(); drawTabs(); show(); }
// the Lab's own table picker (the breadcrumb at its foot) changes the selection here too
addEventListener('message', e => {
  const m = e.data || {}; if (!Array.isArray(m.lab) || (S.item.lab && S.item.lab.join('|') === m.lab.join('|'))) return;
  let src = SOURCES.find(s => s.items.some(i => i.lab && i.lab.join('|') === m.lab.join('|')));
  if (!src) { src = srcOf(m.lab[0]); src.items.push({ title: m.lab[1], path: '', lab: m.lab }); }
  S.src = src; S.item = src.items.find(i => i.lab && i.lab.join('|') === m.lab.join('|')); FR.lab.key = m.lab.join('|');
  drawPickers(); drawTabs();
});
pick();

/* ── the shell ── */
$('sm-menu').addEventListener('click', e => { const r = e.target.closest('.sm-row'); if (r && r.dataset.href) location.href = r.dataset.href; });
$('sm-close').addEventListener('click', () => $('side-toggle').click());
$('side-toggle').addEventListener('click', () => { const open = $('side-wrap').classList.toggle('open'); AppShell.reflow(); $('side-toggle').innerHTML = lu(open ? 'panel-left-close' : 'panel-left-open', 24); });
AppShell.lists([{ list: '#sm-menu', item: '.sm-row' }]);
${init}$('sb-toggle').addEventListener('click', () => AppShell.togglePanel());
$('sidebar').insertAdjacentHTML('beforeend', AppShell.biteHtml('', 'side')); AppShell.fitBites();
document.addEventListener('click', e => { if (e.target.closest('[data-bx="side"]') && $('side-wrap').classList.contains('open')) $('side-toggle').click(); });
</script>
<script src="parts/charts-menu.js"></script>
</body>
</html>
`;
fs.writeFileSync('unified.html', head + css + '</style>\n</head>\n' + body);
console.log('unified.html', (fs.statSync('unified.html').size / 1024).toFixed(0) + ' KB');
