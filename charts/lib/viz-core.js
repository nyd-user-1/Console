/* The charts' mechanism: nsrgpt's useEChart, ChartBox, chart menu and controls (components/viz/use-echart.ts, chart-kebab.tsx,
   EChartLegend.tsx, Pills.tsx) in plain JavaScript and ECharts. charts/lib/viz-charts.js holds the charts. */
const $ = id => document.getElementById(id);
const esc = t => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const VI = {"ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>", "list-tree": "<path d=\"M21 12h-8\"/><path d=\"M21 6H8\"/><path d=\"M21 18h-8\"/><path d=\"M3 6v4c0 1.1.9 2 2 2h3\"/><path d=\"M3 10v6c0 1.1.9 2 2 2h3\"/>", "move-horizontal": "<path d=\"m18 8 4 4-4 4\"/><path d=\"M2 12h20\"/><path d=\"m6 8-4 4 4 4\"/>", "move-vertical": "<path d=\"M12 2v20\"/><path d=\"m8 18 4 4 4-4\"/><path d=\"m8 6 4-4 4 4\"/>", "grid-3x3": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M3 15h18\"/><path d=\"M9 3v18\"/><path d=\"M15 3v18\"/>", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>", "undo-2": "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>", "expand": "<path d=\"m15 15 6 6\"/><path d=\"m15 9 6-6\"/><path d=\"M21 16v5h-5\"/><path d=\"M21 8V3h-5\"/><path d=\"M3 16v5h5\"/><path d=\"m3 21 6-6\"/><path d=\"M3 8V3h5\"/><path d=\"M9 9 3 3\"/>", "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>", "file-code-2": "<path d=\"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"m5 12-3 3 3 3\"/><path d=\"m9 18 3-3-3-3\"/>", "arrow-down-to-line": "<path d=\"M12 17V3\"/><path d=\"m6 11 6 6 6-6\"/><path d=\"M19 21H5\"/>", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>", "table-2": "<path d=\"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18\"/>", "link-2": "<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "play": "<polygon points=\"6 3 20 12 6 21 6 3\"/>", "pause": "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>", "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>", "chevron-left": "<path d=\"m15 18-6-6 6-6\"/>", "chevron-right": "<path d=\"m9 18 6-6-6-6\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "search": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>", "messages-square": "<path d=\"M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z\"/><path d=\"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1\"/>", "panel-left-open": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18\"/><path d=\"m14 9 3 3-3 3\"/>"};
const vi = (n, s = 16) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VI[n]}</svg>`;
const el = (tag, cls, html) => { const d = document.createElement(tag); if (cls) d.className = cls; if (html !== undefined) d.innerHTML = html; return d; };
const isDark = () => document.documentElement.classList.contains('dark');
const sum = a => a.reduce((s, x) => s + x, 0), mean = a => sum(a) / a.length, uniq = a => [...new Set(a)];
const lowOf = a => a.reduce((m, x) => x < m ? x : m, Infinity), topOf = a => a.reduce((m, x) => x > m ? x : m, -Infinity);
const groupBy = (a, f) => { const m = new Map(); for (const x of a) { const k = f(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; };
const full = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const SUPS = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = v => String(v).replace(/[-\d]/g, c => SUPS[c]);
/* ── the chart mechanism ───────────────────────────────────────────────────────────────────────────── */
// The theme: an option is recoloured for the active mode, and redrawn when the theme changes (use-echart.ts themed).
const DARK = { '#334155': '#cbd5e1', '#475569': '#94a3b8', '#64748b': '#94a3b8', '#1e3a8a': '#60a5fa', '#f9f9f9': '#15120d' };
const DARK_RAMP = { '#dc2626': '#f87171', '#fca5a5': '#991b1b', '#f8fafc': '#1e293b', '#93c5fd': '#1d4ed8', '#1e3a8a': '#60a5fa' };
const LIGHT = { '#e0f2fe': '#1e3a8a', '#bfefff': '#1d4ed8', '#1e293b': '#cbd5e1', '#10192e': '#cbd5e1', '#f9f9f9': '#ffffff' };
const DARK_START = new Set(['#172554', '#0b1a3a', '#13306b', '#060b18']);
function themed(v, dark, inRamp = false) {
  if (typeof v === 'string') {
    if (v === '#05070d') return 'none';
    const map = dark ? (inRamp ? DARK_RAMP : DARK) : inRamp ? {} : LIGHT;
    return map[v] ?? v;
  }
  if (Array.isArray(v)) {
    if (v.length && typeof v[0] === 'number') return v;
    const out = v.map(x => themed(x, dark, inRamp));
    return !dark && inRamp && typeof v[0] === 'string' && DARK_START.has(v[0]) ? out.reverse() : out;
  }
  if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, themed(x, dark, inRamp || k === 'visualMap')]));
  return v;
}
// nsrgpt's colours: the decay families' palette, the paper's ink, the axes
const PAL = {
  ink: { light: '#16181d', dark: '#f0e9d8' }, blue: { light: '#2f6fdc', dark: '#5b9cff' }, orange: { light: '#e8730c', dark: '#ff8a3d' }, yellow: { light: '#d9ab00', dark: '#ffd84d' },
  green: { light: '#1f9d4c', dark: '#3ddc7a' }, purple: { light: '#8b3fd9', dark: '#b57bff' }, red: { light: '#d42f2f', dark: '#ff5c5c' }, grey: { light: '#a3a3a3', dark: '#6b6b6b' },
};
const PALS = Object.keys(PAL);
const pal = (k, dark = isDark()) => PAL[k][dark ? 'dark' : 'light'];
const ink = (dark = isDark()) => pal('ink', dark);
const AXIS = { nameTextStyle: { color: '#64748b' }, axisLabel: { color: '#475569', fontSize: 10 }, axisLine: { lineStyle: { color: '#94a3b8' } }, splitLine: { show: false } };
const AXIS_D = { nameTextStyle: { color: '#64748b' }, axisLabel: { color: '#475569', fontSize: 10 }, axisLine: { lineStyle: { color: '#1e293b' } } };
const GLAXIS = { nameTextStyle: { color: '#64748b' }, axisLabel: { color: '#475569' }, axisLine: { lineStyle: { color: '#1e293b' } } };
const GRIDLINE = { lineStyle: { color: 'rgba(100,116,139,0.12)' } };
const GL_VIEW = { autoRotate: true, autoRotateSpeed: 3, autoRotateAfterStill: 0, zoomSensitivity: 1 };
const inkOn = hex => { const v = hex.replace('#', ''), ch = i => { const c = parseInt(v.slice(i, i + 2), 16) / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }; return .2126 * ch(0) + .7152 * ch(2) + .0722 * ch(4) > .35 ? '#000' : '#fff'; };

/** A tooltip set off the dot at 45°, clear of the rules through it. */
function diagonalTip(point, _p, _dom, _rect, size) {
  const OFFSET = 26, [w, h] = size.contentSize, [vw] = size.viewSize;
  let x = point[0] + OFFSET, y = point[1] - OFFSET - h;
  if (x + w > vw - 4) x = point[0] - OFFSET - w;
  if (y < 4) y = point[1] + OFFSET;
  return [Math.max(4, x), y];
}
const firstSeriesRow = p => p.seriesIndex === 0 && typeof p.dataIndex === 'number' ? p.dataIndex : null;
const anyRow = p => typeof p.dataIndex === 'number' ? p.dataIndex : null;
const valueRow = i => p => Array.isArray(p.value) && typeof p.value[i] === 'number' ? p.value[i] : null;

/** ECharts' own axis pointer is off on cartesian charts: the rules below are the one crosshair. */
function withCross(option) { if (option.xAxis && option.yAxis) option.tooltip = { ...(option.tooltip ?? {}), axisPointer: { type: 'none' } }; return option; }
/** Marks on: the series' own hover emphasis off, for every type a mark stands in for. */
function withMarks(o, on) {
  if (!on) return o;
  for (const s of [].concat(o.series ?? [])) if (s && ['scatter', 'effectScatter', 'heatmap', 'bar', 'candlestick', 'custom'].includes(s.type)) s.emphasis = { ...(s.emphasis ?? {}), disabled: true };
  return o;
}

/** Two blue rules through a point: over a chart they cross the window; at a datum a table row points to, they stay in the box. */
const RULES = (() => {
  const line = () => { const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); Object.assign(d.style, { position: 'fixed', left: '0', top: '0', pointerEvents: 'none', zIndex: '2147483644', background: 'rgba(59,130,246,0.5)', display: 'none' }); document.body.append(d); return d; };
  const v = line(), h = line();
  return {
    at(x, y, box) {
      Object.assign(v.style, { display: '', left: `${x}px`, top: box ? `${box.top}px` : '0', width: '1px', height: box ? `${box.height}px` : '100dvh' });
      Object.assign(h.style, { display: '', top: `${y}px`, left: box ? `${box.left}px` : '0', height: '1px', width: box ? `${box.width}px` : '100dvw' });
    },
    hide() { v.style.display = 'none'; h.style.display = 'none'; },
  };
})();
/** The charts' pointer (lib/viz-cursor.ts): a cross with an open centre and a faint ring, ink over a paper halo. */
const cursors = new Map();
function scopeCursor(dark = isDark()) {
  if (cursors.has(dark)) return cursors.get(dark);
  const k = dark ? '#f0e9d8' : '#16181d', halo = dark ? '#15120d' : '#ffffff', arms = 'M16 2v10M16 20v10M2 16h10M20 16h10';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="10" fill="none" stroke="${halo}" stroke-width="3" opacity="0.5"/><circle cx="16" cy="16" r="10" fill="none" stroke="${k}" stroke-width="1" opacity="0.4"/><path d="${arms}" stroke="${halo}" stroke-width="3"/><path d="${arms}" stroke="${k}" stroke-width="1"/></svg>`;
  const value = `url("data:image/svg+xml,${encodeURIComponent(svg)}") 16 16, crosshair`;
  cursors.set(dark, value);
  return value;
}
const insideIndex = (data, raw) => typeof data?.indexOfRawIndex === 'function' ? data.indexOfRawIndex(raw) : raw;
function pixelOf(chart, at) {
  try {
    const series = chart.getModel().getSeriesByIndex(at.seriesIndex), cs = series?.coordinateSystem;
    if (!cs || cs.type !== 'cartesian2d') return null;
    const data = series.getData(), i = insideIndex(data, at.dataIndex);
    if (i < 0) return null;
    const p = cs.dataToPoint(cs.dimensions.map(d => data.get(data.mapDimension(d), i)));
    return p && Number.isFinite(p[0]) && Number.isFinite(p[1]) ? [p[0], p[1]] : null;
  } catch { return null; }
}

/* Marks: which datum is under the pointer, or picked in the data table. Dots grow 1.6× and wear an ink outline; a band sits
   behind a bar or candle; a heatmap cell and a stick wear an outline; a tile draws again at 2×. Drawn on canvases of their own. */
const HOVER_Z = 10, NEAR = 10, PICKED_Z = 9, BAND_Z = -1, TILE_MIN = 12;
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const inkNow = () => cssVar('--paper-text') || ink();
const paperNow = () => cssVar('--paper') || (isDark() ? '#15120d' : '#ffffff');
const bandColour = () => isDark() ? 'rgba(240,233,216,0.09)' : 'rgba(22,24,29,0.07)';
function kindOf(chart, seriesIndex) {
  const s = chart.getModel()?.getSeriesByIndex(seriesIndex), cs = s?.coordinateSystem;
  if (!s || !cs || cs.type !== 'cartesian2d') return null;
  const type = s.subType;
  if (type === 'scatter' || type === 'effectScatter') return 'dot';
  if (type === 'heatmap') return 'cell';
  if (type === 'bar' || type === 'candlestick' || type === 'custom') {
    const base = cs.getBaseAxis?.();
    if (base?.type === 'category' && base.dim === 'x') return 'band';
    if (type === 'custom' && cs.getAxis?.('x')?.type !== 'category' && cs.getAxis?.('y')?.type !== 'category') return 'tile';
    return type === 'bar' ? 'stick' : null;
  }
  return null;
}
function bandAxesOf(chart) {
  const out = new Set();
  chart.getModel()?.eachSeries?.(s => { if (kindOf(chart, s.seriesIndex) !== 'band') return; const i = s.coordinateSystem?.getBaseAxis?.()?.model?.componentIndex; if (typeof i === 'number') out.add(i); });
  return [...out];
}
function bandRect(chart, axisIndex, c) {
  const model = chart.getModel(), axisModel = model.getComponent('xAxis', axisIndex);
  if (!axisModel) return null;
  const grid = model.getComponent('grid', axisModel.get('gridIndex') ?? 0)?.coordinateSystem?.getRect?.();
  if (!grid) return null;
  const x = chart.convertToPixel({ xAxisIndex: axisIndex }, c);
  if (!Number.isFinite(x) || x < grid.x - 1 || x > grid.x + grid.width + 1) return null;
  const w = Math.max(3, axisModel.axis.getBandWidth());
  return { x: x - w / 2, y: grid.y, width: w, height: grid.height };
}
function categoryAt(chart, axisIndex, x, y) {
  const axisModel = chart.getModel().getComponent('xAxis', axisIndex);
  if (!axisModel || !chart.containPixel({ gridIndex: axisModel.get('gridIndex') ?? 0 }, [x, y])) return null;
  const n = axisModel.getCategories?.()?.length ?? 0, p0 = chart.convertToPixel({ xAxisIndex: axisIndex }, 0), p1 = chart.convertToPixel({ xAxisIndex: axisIndex }, 1);
  if (!n || !Number.isFinite(p0) || !Number.isFinite(p1) || p1 === p0) return null;
  return Math.max(0, Math.min(n - 1, Math.round((x - p0) / (p1 - p0))));
}
function plotContains(chart, x, y) {
  const model = chart.getModel?.();
  if (!model) return true;
  if (model.getComponent('grid3D', 0) || model.getComponent('globe', 0)) return true;
  let defined = false, inView = false;
  for (let i = 0; ; i++) { const r = model.getComponent('grid', i)?.coordinateSystem?.getRect?.(); if (!r) break; defined = true; if (x >= r.x && x <= r.x + r.width && y >= r.y && y <= r.y + r.height) return true; }
  for (let i = 0; ; i++) { const cs = model.getComponent('radar', i)?.coordinateSystem; if (!cs) break; defined = true; if (Math.hypot(x - cs.cx, y - cs.cy) <= cs.r + 4) return true; }
  model.eachSeries?.(s => { const rect = s.coordinateSystem?.getViewRectAfterRoam?.(); if (!rect) return; defined = true; if (rect.contain(x, y)) inView = true; });
  return inView || !defined;
}
function markShape(chart, kind, at) {
  const s = chart.getModel().getSeriesByIndex(at.seriesIndex), data = s?.getData();
  if (!data) return null;
  const i = insideIndex(data, at.dataIndex);
  if (i < 0) return null;
  const style = data.getItemVisual(i, 'style') ?? {}, fill = typeof style.fill === 'string' ? style.fill : 'transparent';
  if (kind === 'stick') {
    const l = data.getItemLayout(i);
    if (!l) return null;
    const W = Math.max(8, Math.abs(l.width) + 4), H = Math.max(6, Math.abs(l.height));
    return { rect: { x: Math.min(l.x, l.x + l.width) + Math.abs(l.width) / 2 - W / 2, y: Math.min(l.y, l.y + l.height) + Math.abs(l.height) / 2 - H / 2, width: W, height: H }, fill };
  }
  const p = pixelOf(chart, at);
  if (!p) return null;
  if (kind === 'cell') {
    const cs = s.coordinateSystem, w = Math.max(16, cs.getAxis('x').getBandWidth() + 6), h = Math.max(16, cs.getAxis('y').getBandWidth() + 6);
    return { rect: { x: p[0] - w / 2, y: p[1] - h / 2, width: w, height: h }, fill: 'none' };
  }
  const size = data.getItemVisual(i, 'symbolSize'), [w, h] = Array.isArray(size) ? size : [size ?? 6, size ?? 6];
  if (data.getItemVisual(i, 'symbol') === 'rect') { const W = Math.max(w * 1.6, 14), H = Math.max(h * 1.6, 7); return { rect: { x: p[0] - W / 2, y: p[1] - H / 2, width: W, height: H }, fill }; }
  return { circle: { cx: p[0], cy: p[1], r: Math.max(Math.max(w, h) * .8, 6) }, fill };
}
function tileMark(G, chart, at, inkC, zlevel) {
  const data = chart.getModel().getSeriesByIndex(at.seriesIndex)?.getData(), i = data ? insideIndex(data, at.dataIndex) : -1, e = i >= 0 ? data.getItemGraphicEl(i) : null;
  if (!e) return null;
  const parts = e.isGroup ? e.children() : [e], rect = parts.find(p => p.type === 'rect');
  if (!rect) return null;
  const { x, y, width, height } = rect.shape, k = Math.max(2, TILE_MIN / Math.max(1, Math.min(width, height)));
  const g = new G.Group({ scaleX: k, scaleY: k, originX: x + width / 2, originY: y + height / 2, silent: true }), place = p => ({ x: p.x ?? 0, y: p.y ?? 0, zlevel, silent: true });
  g.add(new G.Rect({ ...place(rect), shape: { ...rect.shape }, style: { fill: 'none', stroke: paperNow(), lineWidth: 6, strokeNoScale: true } }));
  g.add(new G.Rect({ ...place(rect), shape: { ...rect.shape }, style: { fill: rect.style?.fill, stroke: inkC, lineWidth: 2, strokeNoScale: true } }));
  for (const p of parts) if (p.type === 'text') g.add(new G.Text({ ...place(p), style: { ...p.style } }));
  return g;
}
function makeMarks(chart) {
  const G = echarts.graphic, zr = chart.getZr();
  let inkC = inkNow(), axes = bandAxesOf(chart);
  const add = e => { zr.add(e); return e; };
  const ring = () => add(new G.Circle({ shape: { cx: 0, cy: 0, r: 0 }, style: {}, zlevel: HOVER_Z, silent: true, ignore: true })), boxOf = z => add(new G.Rect({ shape: { x: 0, y: 0, width: 0, height: 0 }, style: {}, zlevel: z, silent: true, ignore: true }));
  const dotHalo = ring(), boxHalo = boxOf(HOVER_Z), dot = ring(), box = boxOf(HOVER_Z), bands = new Map();
  let hoverCat = null, hoverTile = null, picked = [], pickedRows = [], ownRows = [], resolve, near = null, tip = false, tileAt = null;
  const shapesOf = (m, z) => { const C = m.circle ? G.Circle : G.Rect, shape = m.circle || m.rect; return [new C({ shape, style: { fill: 'none', stroke: paperNow(), lineWidth: 6 }, zlevel: z, silent: true }), new C({ shape, style: { fill: m.fill, stroke: inkC, lineWidth: 2 }, zlevel: z, silent: true })]; };
  const hideHover = () => { for (const e of [dot, box, dotHalo, boxHalo]) e.attr({ ignore: true }); if (hoverTile) zr.remove(hoverTile); hoverTile = null; };
  const showHover = (kind, at) => {
    if (kind === 'tile') { hideHover(); hoverTile = tileMark(G, chart, at, inkC, HOVER_Z); if (hoverTile) zr.add(hoverTile); return; }
    const m = markShape(chart, kind, at);
    if (!m) return hideHover();
    const style = { fill: m.fill, stroke: inkC, lineWidth: 2 }, halo = { fill: 'none', stroke: paperNow(), lineWidth: 6 }, on = m.circle ? [dotHalo, dot] : [boxHalo, box], off = m.circle ? [box, boxHalo] : [dot, dotHalo];
    off.forEach(e => e.attr({ ignore: true }));
    on[0].attr({ ignore: false, shape: m.circle || m.rect, style: halo }); on[1].attr({ ignore: false, shape: m.circle || m.rect, style });
  };
  const showBand = c => {
    hoverCat = c;
    for (const a of axes) {
      if (!bands.has(a)) bands.set(a, boxOf(BAND_Z));
      const r = c === null ? null : bandRect(chart, a, c);
      bands.get(a).attr(r ? { ignore: false, shape: r, style: { fill: bandColour() } } : { ignore: true });
    }
    for (const [a, e] of bands) if (!axes.includes(a)) e.attr({ ignore: true });
  };
  const drawPicked = () => {
    for (const e of picked) zr.remove(e);
    picked = [];
    const at = resolve ?? (row => ({ seriesIndex: 0, dataIndex: row }));
    for (const d of [...ownRows.map(dataIndex => ({ seriesIndex: 0, dataIndex })), ...pickedRows.map(at)]) {
      if (!d || picked.length >= 3000) continue;
      const kind = kindOf(chart, d.seriesIndex);
      if (kind === 'tile') { const t = tileMark(G, chart, d, inkC, PICKED_Z); if (t) picked.push(add(t)); }
      else if (kind === 'band') { for (const a of axes) { const r = bandRect(chart, a, d.dataIndex); if (r) picked.push(add(new G.Rect({ shape: r, style: { fill: bandColour() }, zlevel: BAND_Z, silent: true }))); } }
      else if (kind) { const m = markShape(chart, kind, d); if (m) for (const e of shapesOf(m, PICKED_Z)) picked.push(add(e)); }
    }
  };
  chart.on('mouseover', p => {
    if (p.componentType !== 'series' || typeof p.seriesIndex !== 'number' || typeof p.dataIndex !== 'number') return;
    const kind = kindOf(chart, p.seriesIndex), at = { seriesIndex: p.seriesIndex, dataIndex: p.dataIndex };
    if (kind && kind !== 'band') showHover(kind, at);
    if (kind === 'dot') near = at;
    tileAt = kind === 'tile' ? at : null;
  });
  chart.on('mouseout', p => { tileAt = null; if (p.componentType === 'series' && (typeof p.seriesIndex !== 'number' || kindOf(chart, p.seriesIndex) !== 'dot')) hideHover(); });
  const dots = () => chart.getModel().getSeries().filter(s => s.subType === 'scatter' && s.coordinateSystem?.type === 'cartesian2d');
  // the dot nearest the pointer within NEAR px takes the hover mark, the tooltip and the click
  zr.on('mousemove', e => {
    let best = null, bd = NEAR * NEAR;
    for (const s of dots()) {
      const d = s.getData();
      for (let i = 0, n = d.count(); i < n; i++) {
        const q = d.getItemLayout(i);
        if (!q || !Number.isFinite(q[0])) continue;
        const dx = q[0] - e.offsetX, dy = q[1] - e.offsetY, dd = dx * dx + dy * dy;
        if (dd < bd) { bd = dd; best = { seriesIndex: s.seriesIndex, dataIndex: d.getRawIndex(i) }; }
      }
    }
    const same = best && near && best.seriesIndex === near.seriesIndex && best.dataIndex === near.dataIndex, had = near !== null;
    near = best;
    if (best) { if (!same) showHover('dot', best); chart.dispatchAction({ type: 'showTip', seriesIndex: best.seriesIndex, dataIndex: best.dataIndex }); tip = true; }
    else if (had || tip) { hideHover(); if (tip) chart.dispatchAction({ type: 'hideTip' }); tip = false; }
  });
  zr.on('mousemove', e => { if (!axes.length) return; let c = null; for (const a of axes) { c = categoryAt(chart, a, e.offsetX, e.offsetY); if (c !== null) break; } if (c !== hoverCat) showBand(c); });
  zr.on('globalout', () => { hideHover(); showBand(null); near = null; tileAt = null; tip = false; });
  chart.on('datazoom', () => { hideHover(); showBand(null); requestAnimationFrame(() => { if (chart.isDisposed()) return; drawPicked(); if (tileAt) showHover('tile', tileAt); }); });
  return {
    refresh() { inkC = inkNow(); axes = bandAxesOf(chart); hideHover(); showBand(null); drawPicked(); },
    leave() { hideHover(); showBand(null); },
    nearest: () => near,
    pick(rows, point) { pickedRows = rows; resolve = point; drawPicked(); },
    own(rows) { ownRows = rows; drawPicked(); },
  };
}
/** The GL scatters' hovered and picked point: drawn again at 4×, opaque, outlined in ink, as a series of its own. */
function makeGLMarks(chart) {
  let hover = null, picked = null, shown = '', inkC = inkNow(), saw = false, check = 0;
  const pointOf = at => {
    const s = chart.getModel().getSeriesByIndex(at.seriesIndex);
    if (!s || s.subType !== 'scatter3D' || s.id === 'mark') return null;
    const data = s.getData(), i = insideIndex(data, at.dataIndex);
    if (i < 0) return null;
    const value = ['x', 'y', 'z'].map(d => data.get(s.coordDimToDataDim(d)[0], i));
    if (value.some(v => !Number.isFinite(v))) return null;
    const style = data.getItemVisual(i, 'style') ?? {}, size = data.getItemVisual(i, 'symbolSize'), px = Array.isArray(size) ? Math.max(size[0], size[1]) : (size ?? 6);
    return { value, color: typeof style.fill === 'string' ? style.fill : inkC, size: px * 4 };
  };
  const draw = () => {
    if (chart.isDisposed()) return;
    const pts = [picked, hover].map(at => at ? pointOf(at) : null).filter(Boolean), key = JSON.stringify(pts);
    if (key === shown) return;
    shown = key;
    chart.setOption({ series: [{ id: 'mark', type: 'scatter3D', grid3DIndex: 0, silent: true, animation: false, tooltip: { show: false }, itemStyle: { opacity: 1, borderColor: inkC, borderWidth: 2 }, emphasis: { itemStyle: { opacity: 1 } }, data: pts.map(p => ({ value: p.value, symbolSize: p.size, itemStyle: { color: p.color, opacity: 1 } })) }] });
    const model = chart.getModel().getSeries().find(x => x.id === 'mark'), view = model ? chart.getViewOfSeriesModel?.(model) : null;
    for (const b of view?._pointsBuilderList ?? []) for (const m of [b?._mesh, b?._prevMesh]) if (m) m.ignorePicking = true;
  };
  chart.on('mousemove', p => {
    if (p.componentType !== 'series' || typeof p.seriesIndex !== 'number' || typeof p.dataIndex !== 'number' || p.seriesType !== 'scatter3D' || p.seriesId === 'mark') return;
    saw = true;
    if (hover?.seriesIndex === p.seriesIndex && hover.dataIndex === p.dataIndex) return;
    hover = { seriesIndex: p.seriesIndex, dataIndex: p.dataIndex };
    draw();
  });
  const zr = chart.getZr();
  zr.on('mousemove', () => { if (check) return; check = requestAnimationFrame(() => { check = 0; if (!saw && hover) { hover = null; draw(); } saw = false; }); });
  zr.on('globalout', () => { hover = null; draw(); });
  return { pick(at) { picked = at; draw(); }, refresh() { inkC = inkNow(); shown = ''; draw(); } };
}

/* The 3D charts' camera: each turns slowly on open and stops for good at the first press or scroll. Space starts or stops the
   turn. Once the reader has clicked into the chart: arrows orbit and tilt, Shift or Option + arrows pan, + − zoom, 0 resets;
   Esc hands the arrows back to stepping through the charts. */
const CAM = { rot: 1.2, zoom: 1.6, pan: .6 };
let selected = null, engaged = false;
const held = new Set(); let heldPan = false;
function setEngaged(on) { engaged = on; document.querySelector('.vz-frame')?.classList.toggle('engaged', on); if (!on) held.clear(); }
function cameraInput() {
  const x = (held.has('ArrowRight') ? 1 : 0) - (held.has('ArrowLeft') ? 1 : 0), y = (held.has('ArrowUp') ? 1 : 0) - (held.has('ArrowDown') ? 1 : 0);
  const zoom = (held.has('+') || held.has('=') ? 1 : 0) - (held.has('-') || held.has('_') ? 1 : 0);
  return x || y || zoom ? { x, y, zoom, pan: heldPan } : null;
}
const typing = e => !!e.target.closest?.('input, textarea, select, [contenteditable]');
document.addEventListener('keydown', e => {
  if (typing(e) || e.metaKey || e.ctrlKey || KM.open || MENU.open) return;
  const cam = selected?.camera, arrow = e.key.startsWith('Arrow'), take = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (e.key === 'Escape' && engaged) { take(); return setEngaged(false); }
  if (e.key === 'Enter' && engaged && selected?.kb && !e.target.closest?.('button, a')) { take(); return KM.show(selected); }
  if (cam && e.key === ' ' && !e.target.closest?.('button, a')) { take(); return cam.spin(); }
  if (cam && engaged) {
    if (e.key === '0') { take(); return cam.reset(); }
    if (arrow && !e.target.closest?.('#sidebar')) { take(); heldPan = e.shiftKey || e.altKey; held.add(e.key); return cam.moved(); }
    if (['+', '=', '-', '_'].includes(e.key)) { take(); held.add(e.key); return cam.moved(); }
  }
  // [ and ] step the charts at any time; the left and right arrows do until the chart is clicked into
  const step = e.key === '[' || (!engaged && e.key === 'ArrowLeft') ? -1 : e.key === ']' || (!engaged && e.key === 'ArrowRight') ? 1 : 0;
  if (step && !document.querySelector('.kb-cur') && !document.querySelector('[data-nav-on]')) { take(); stepChart(step); }
});
document.addEventListener('keyup', e => { held.delete(e.key); if (e.key === 'Shift' || e.key === 'Alt') for (const k of [...held]) if (k.startsWith('Arrow')) held.delete(k); }, true);
addEventListener('blur', () => held.clear());

function wireGL(chart, box) {
  const gm = chart.getModel()?.getComponent?.('grid3D', 0);
  if (!gm) return null;
  const control = () => { const m = chart.isDisposed() ? null : chart.getModel().getComponent('grid3D', 0); return m ? chart.getViewOfComponentModel?.(m)?._control : null; };
  let home = null, frame = 0, last = 0;
  const keep = c => { home ??= { alpha: c.getAlpha(), beta: c.getBeta(), distance: c.getDistance(), center: [...c.getCenter()] }; return home; };
  { const c = control(); if (c) keep(c); }
  const zoomBy = (c, f) => c.setDistance(Math.min(c.maxDistance, Math.max(c.minDistance, c.getDistance() * f)));
  const tick = now => {
    const c = control(), k = cameraInput();
    if (!c || !k) { frame = 0; return; }
    const t = Math.min((now - (last || now)) / 1000, .05), deg = CAM.rot * 180 / Math.PI;
    last = now;
    if (k.pan && (k.x || k.y)) {
      const m = c.getCamera?.()?.worldTransform;
      if (m) { const r = Array.from(m.x.array), u = Array.from(m.y.array), d = CAM.pan * c.getDistance() * t, ctr = [...c.getCenter()]; for (let i = 0; i < 3; i++) ctr[i] += (r[i] * k.x + u[i] * k.y) * d; c.setCenter(ctr); c.update(); }
    } else { if (k.x) c.setBeta(c.getBeta() + k.x * deg * t); if (k.y) c.setAlpha(c.getAlpha() + k.y * deg * t); }
    if (k.zoom) zoomBy(c, 1 - k.zoom * CAM.zoom * t);
    frame = requestAnimationFrame(tick);
  };
  const stop = () => { const c = control(); if (c) c.autoRotate = false; };
  box.addEventListener('pointerdown', stop); box.addEventListener('wheel', stop, { passive: true });
  return {
    spin() { const c = control(); if (c) c.autoRotate = !c.autoRotate; },
    reset() { const c = control(); if (!c) return; const h = keep(c); c.setAlpha(h.alpha); c.setBeta(h.beta); c.setDistance(h.distance); c.setCenter([...h.center]); c.update(); },
    moved() { const c = control(); if (!c) return; keep(c); c.autoRotate = false; if (!frame) { last = 0; frame = requestAnimationFrame(tick); } },
    off() { cancelAnimationFrame(frame); box.removeEventListener('pointerdown', stop); box.removeEventListener('wheel', stop); },
  };
}

/* libraries, loaded when a chart first needs them */
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.append(s); });
let glLib = null, threeLib = null;
const loadGL = () => (glLib ??= script('https://cdn.jsdelivr.net/npm/echarts-gl@2.0.9/dist/echarts-gl.min.js'));
const loadThree = () => (threeLib ??= Promise.all([import('three'), import('three/addons/controls/OrbitControls.js')]).then(([THREE, o]) => ({ THREE, OrbitControls: o.OrbitControls })));

/** One chart: nsrgpt's useEChart and ChartBox. def: see section 6. host: the element the box goes in. */
class Viz {
  constructor(def, host) {
    this.def = def; this.id = def.id; this.s = { ...(def.state || {}) }; this.view = {}; this.box = el('div', 'vz-box'); this.plot = el('div', 'vz-plot');
    this.box.append(this.plot); host.append(this.box); this.run = 0; this.on = false;
    if (def.kebab !== false) { const k = el('button', 'vz-kb', vi('ellipsis')); k.type = 'button'; k.setAttribute('aria-label', 'Chart menu'); k.setAttribute('aria-haspopup', 'menu'); k.setAttribute('aria-expanded', 'false'); k.addEventListener('click', e => { e.stopPropagation(); KM.toggle(this, k); }); this.kb = k; this.box.append(k); }
  }
  get inScene() { return !!this.def.scene && (!this.def.sceneOn || this.def.sceneOn(this)); }
  get gl() { const g = this.def.gl; return typeof g === 'function' ? g(this) : !!g; }
  async mount() {
    if (this.on) return;
    this.on = true;
    const run = ++this.run;
    this.plot.style.opacity = '0';
    this.box.classList.add('loading');
    try {
      if (this.inScene) { const lib = await loadThree(); if (run !== this.run) return; this.scene = this.def.scene(this, lib); this.camera = this.scene.camera; }
      else {
        if (this.gl) await loadGL();
        if (run !== this.run || !window.echarts) { if (!window.echarts) throw new Error('echarts'); return; }
        this.draw();
      }
      this.box.classList.remove('loading');
      requestAnimationFrame(() => { this.plot.style.transition = this.def.still ? '' : 'opacity 0.35s ease'; this.plot.style.opacity = '1'; });
      if (this.def.after) this.offAfter = this.def.after(this);
    } catch (err) { this.box.classList.remove('loading'); this.plot.style.opacity = '1'; this.plot.innerHTML = `<p class="vz-fail">${/jsdelivr|echarts|import/i.test(String(err.message)) ? 'The chart library did not load.' : 'The chart did not draw.'}</p>`; console.error(this.id, err); }
  }
  option() { return withMarks(withCross(this.def.build(this)), !!this.def.marks); }
  draw() {
    const chart = this.chart = echarts.init(this.plot, null, { renderer: 'canvas' }), box = this.box, me = this;
    this.dark = isDark();
    const option = this.option(), slider = Array.isArray(option.dataZoom) && option.dataZoom.some(d => d.type === 'slider');
    chart.setOption(themed(option, this.dark));
    applyChartView(this);
    let hit = null, pickedP = null, down = null, cross = true, over = false, plot = true;
    chart.on('click', p => { hit = me.def.rowOf?.(p, me) ?? null; pickedP = p; });
    const zr = chart.getZr(), proxy = zr.handler?.proxy;
    if (proxy?.setCursor) {
      const setCursor = proxy.setCursor.bind(proxy);
      proxy.setCursor = c => { const base = !c || c === 'default' || c === 'pointer', next = base ? (plot ? scopeCursor() : 'default') : c; cross = next === scopeCursor(); if (!cross) RULES.hide(); setCursor(next); };
    }
    zr.setCursorStyle(scopeCursor());
    this.marked = this.def.marks ? makeMarks(chart) : null;
    this.glMarked = this.gl && this.def.marks ? makeGLMarks(chart) : null;
    if (this.marked && this.def.picked) this.marked.own(this.def.picked(this));
    const move = e => {
      if (e.pointerType === 'touch' || chart.isDisposed()) return;
      over = true;
      const b = box.getBoundingClientRect(), was = plot;
      plot = plotContains(chart, e.clientX - b.left, e.clientY - b.top);
      if (plot !== was) zr.setCursorStyle(plot ? scopeCursor() : 'default');
      if (plot && cross) RULES.at(e.clientX, e.clientY); else RULES.hide();
    };
    const leave = () => { over = false; RULES.hide(); if (!chart.isDisposed()) this.marked?.leave(); };
    const stale = () => { if (!over) RULES.hide(); };
    this.plot.addEventListener('pointermove', move); this.plot.addEventListener('pointerleave', leave); addEventListener('scroll', stale, true);
    this.camera = wireGL(chart, box);
    this.offPlot = () => { this.plot.removeEventListener('pointermove', move); this.plot.removeEventListener('pointerleave', leave); removeEventListener('scroll', stale, true); this.camera?.off?.(); this.camera = null; if (over) RULES.hide(); };
    zr.on('mousedown', e => { down = [e.offsetX, e.offsetY]; });
    zr.on('click', e => {
      const moved = down ? Math.hypot(e.offsetX - down[0], e.offsetY - down[1]) : 0;
      down = null;
      if (moved > 4 || (slider && e.offsetY > chart.getHeight() - 48)) { hit = null; pickedP = null; return; }
      // a beat, so a datum's click (which a GL layer may send after the canvas's) lands first
      setTimeout(() => {
        if (chart.isDisposed()) return;
        const n = !pickedP ? this.marked?.nearest() : null, np = n ? { seriesIndex: n.seriesIndex, dataIndex: n.dataIndex, seriesType: 'scatter' } : null;
        if (pickedP?.componentType === 'markPoint' || pickedP?.componentType === 'markLine') { hit = null; pickedP = null; return; }
        const row = hit ?? (np ? me.def.rowOf?.(np, me) ?? null : null), p = pickedP ?? np;
        hit = null; pickedP = null;
        if (p && typeof p.seriesIndex === 'number' && typeof p.dataIndex === 'number') this.glMarked?.pick({ seriesIndex: p.seriesIndex, dataIndex: p.dataIndex });
        if (me.def.onPick) { if (p) me.def.onPick(p, me); return; }
        if (p && typeof p.seriesIndex === 'number' && typeof p.dataIndex === 'number') this.marked?.pick([0], () => ({ seriesIndex: p.seriesIndex, dataIndex: p.dataIndex }));
      }, 0);
    });
    this.ro = new ResizeObserver(() => { if (chart.isDisposed()) return; chart.resize(); stale(); this.marked?.refresh(); this.glMarked?.refresh(); });
    this.ro.observe(this.plot);
    chart.on('finished', () => this.syncLegend());
    chart.on('legendselectchanged', e => this.legendChanged(e.selected));
    chart.on('datarangeselected', e => this.rangeChanged(e.selected));
    this.syncLegend();
  }
  redraw(replace = !!this.def.replace) {
    if (this.scene) return this.scene.update?.();
    if (!this.chart || this.chart.isDisposed()) return;
    this.chart.setOption(themed(this.option(), this.dark), replace);
    applyChartView(this);
    this.marked?.refresh(); this.glMarked?.refresh();
    if (this.marked && this.def.picked) this.marked.own(this.def.picked(this));
  }
  theme() {
    this.drawControls();
    if (this.scene) return this.scene.theme();
    if (!this.chart) return;
    this.dark = isDark();
    this.chart.setOption(themed(this.option(), this.dark), true);
    applyChartView(this);
    this.marked?.refresh(); this.glMarked?.refresh();
    this.onTheme?.();
  }
  /** State changed: the controls and the chart draw again. */
  set(patch, { controls = true, chart = true } = {}) {
    const was = `${this.gl}${this.inScene}`;
    Object.assign(this.s, patch);
    if (controls) this.drawControls();
    if (!chart) return;
    if (`${this.gl}${this.inScene}` !== was && this.on) { this.unmount(); this.mount(); } else this.redraw();
  }
  unmount() {
    if (!this.on) return;
    this.on = false; this.run++;
    this.offAfter?.(); this.offAfter = null;
    this.ro?.disconnect(); this.offPlot?.(); this.offPlot = null;
    this.scene?.dispose(); this.scene = null; this.camera = null;
    this.chart?.dispose(); this.chart = null; this.marked = null; this.glMarked = null;
    this.plot.replaceChildren(); this.plot.style.transition = ''; this.plot.style.opacity = '0';
  }
  drawControls() {
    if (!this.ctl) return;
    this.ctl.replaceChildren(...(this.def.controls ? this.def.controls(this) : []).filter(Boolean));
    this.ctl.hidden = !this.ctl.children.length;
    if (this.foot) { const f = this.def.foot ? this.def.foot(this) : null; this.foot.replaceChildren(...(f ? [].concat(f) : [])); this.foot.hidden = !f; }
    if (this.chart) this.syncLegend(true);
  }
  syncLegend(force) {
    const L = this.legend;
    if (!L || !this.chart || this.chart.isDisposed() || L.visualMap !== undefined) return;
    const opt = this.chart.getOption(), series = opt.series ?? [], names = opt.legend?.[0]?.data?.map(d => typeof d === 'string' ? d : d.name) ?? series.map(s => s.name ?? '').filter(Boolean);
    const color = name => { const k = series.findIndex(s => s.name === name), c = k >= 0 ? this.chart.getVisual({ seriesIndex: k }, 'color') : null; return typeof c === 'string' ? c : 'var(--paper-muted)'; };
    const items = L.fixed || uniq(names).map(name => ({ name, color: color(name) })), sel = opt.legend?.[0]?.selected ?? {}, key = JSON.stringify([items, sel]);
    if (key === L.key && !force) return;
    L.key = key;
    L.draw(items, new Set(Object.keys(sel).filter(k => sel[k] === false)));
  }
  legendChanged(sel) { const L = this.legend; if (L && L.visualMap === undefined) L.draw(L.items, new Set(Object.keys(sel).filter(k => sel[k] === false))); this.onLegend?.(sel); }
  rangeChanged(sel) { const L = this.legend; if (L && L.visualMap !== undefined) L.draw(L.items, new Set(Object.keys(sel).filter(k => sel[k] === false).map(k => L.items[+k]?.name))); }
}

/* ── the kebab: nsrgpt's chart menu, every option ───────────────────────────────────────────────────── */
const arr = v => Array.isArray(v) ? v : v ? [v] : [];
/** Re-apply a chart's menu toggles after it redraws. */
function applyChartView(v) {
  const w = v.view, chart = v.chart;
  if (!chart || !Object.keys(w).length) return;
  const o = chart.getOption() ?? {}, nx = arr(o.xAxis).length, ny = arr(o.yAxis).length, nl = arr(o.legend).length, patch = {};
  if (w.legend !== undefined && nl) patch.legend = Array.from({ length: nl }, () => ({ show: w.legend }));
  const axis = (n, show, type, current) => Array.from({ length: n }, (_, i) => ({ ...(show !== undefined ? { show } : {}), ...(w.grid !== undefined ? { splitLine: { show: w.grid } } : {}), ...(type && (current[i]?.type === 'value' || current[i]?.type === 'log') ? { type } : {}) }));
  if (nx) patch.xAxis = axis(nx, w.xAxis, w.xType, arr(o.xAxis));
  if (ny) patch.yAxis = axis(ny, w.yAxis, w.yType, arr(o.yAxis));
  chart.setOption(patch);
}
const saveFile = (name, href) => { const a = document.createElement('a'); a.href = href; a.download = name; a.click(); };
const csvOf = rows => rows.map(r => r.map(c => { const t = String(c ?? ''); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; }).join(',')).join('\n');
/** The chart's data as rows, the first a header: its table, else its series. */
function dataRows(v) {
  const o = v.chart?.getOption() ?? {}, rows = [['series', 'point', 'values']];
  for (const s of arr(o.series)) (s.data ?? []).forEach((d, i) => { const x = Array.isArray(d) ? d : d && typeof d === 'object' && 'value' in d ? arr(d.value) : [d]; rows.push([String(s.name ?? ''), String(i), ...x.map(y => y == null ? '' : String(y))]); });
  return rows;
}
const KM = {
  open: null, btn: null, node: null,
  close() { this.node?.remove(); this.btn?.setAttribute('aria-expanded', 'false'); this.node = this.btn = this.open = null; },
  toggle(v, btn) { const same = this.open === v; this.close(); if (!same) this.show(v, btn); },
  show(v, btn = v.kb) {
    const c = v.chart, o = c?.getOption() ?? {}, w = v.view, x0 = arr(o.xAxis)[0], y0 = arr(o.yAxis)[0];
    const st = { legend: w.legend ?? (arr(o.legend).length > 0 && arr(o.legend)[0]?.show !== false), xAxis: w.xAxis ?? (!!x0 && x0.show !== false), yAxis: w.yAxis ?? (!!y0 && y0.show !== false), grid: w.grid ?? ((x0 || y0) ? (y0?.splitLine?.show ?? x0?.splitLine?.show ?? true) !== false : false) };
    const gl = !!v.scene || arr(o.series).some(s => /GL|3D|surface/.test(String(s.type ?? ''))) || arr(o.grid3D).length > 0, flat = !!x0 && !!y0;
    const xLog = x0?.type === 'log', yLog = y0?.type === 'log', sw = t => t === 'value' || t === 'log', name = v.id;
    const toggle = (k, val) => { v.view = { ...v.view, [k]: val }; applyChartView(v); v.marked?.refresh(); };
    const rows = [
      ['list-tree', 'Show legend', () => toggle('legend', !st.legend), { checked: st.legend, off: !arr(o.legend).length }],
      ['move-horizontal', 'Show X axis', () => toggle('xAxis', !st.xAxis), { checked: st.xAxis, off: !flat }],
      ['move-vertical', 'Show Y axis', () => toggle('yAxis', !st.yAxis), { checked: st.yAxis, off: !flat }],
      ['grid-3x3', 'Show grid lines', () => toggle('grid', !st.grid), { checked: st.grid, off: !flat }],
      null,
      ['', xLog ? 'Linear X' : 'Log X', () => toggle('xType', xLog ? 'value' : 'log'), { hint: xLog ? 'log now' : 'linear now', off: !sw(x0?.type) }],
      ['', yLog ? 'Linear Y' : 'Log Y', () => toggle('yType', yLog ? 'value' : 'log'), { hint: yLog ? 'log now' : 'linear now', off: !sw(y0?.type) }],
      ['rotate-ccw', 'Reset zoom', () => c.dispatchAction({ type: 'dataZoom', start: 0, end: 100 }), { off: !arr(o.dataZoom).length }],
      ['undo-2', 'Undo zoom', () => {}, { off: true }],
      null,
      ['expand', 'Fullscreen', () => v.box.requestFullscreen?.(), {}],
      ['image', 'Download PNG', () => saveFile(`${name}.png`, v.scene ? v.scene.png() : c.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: paperNow() })), { off: !c && !v.scene }],
      ['file-code-2', 'Download SVG', () => this.svg(v), { off: gl || !c, hint: gl ? '3D' : '' }],
      ['arrow-down-to-line', 'Download data (CSV)', () => saveFile(`${name}.csv`, URL.createObjectURL(new Blob([csvOf(dataRows(v))], { type: 'text/csv' }))), {}],
      ['copy', 'Copy data', () => navigator.clipboard?.writeText(csvOf(dataRows(v))), {}],
      ['link-2', 'Copy link', () => navigator.clipboard?.writeText(location.href), {}],
    ].filter(r => r !== undefined);
    const m = this.node = el('div', 'km vkm'); m.setAttribute('role', 'menu');
    for (const r of rows) {
      if (!r) { m.append(el('div', 'km-sep')); continue; }
      const [icon, label, act, x] = r, b = el('button', 'km-row', `<span class="vic">${icon ? vi(icon) : ''}</span><span class="vlb">${label}</span>${x.hint ? `<span class="vht">${x.hint}</span>` : ''}${x.checked ? `<span class="chk">${vi('check', 14)}</span>` : ''}`);
      b.type = 'button'; b.setAttribute('role', 'menuitem'); b.disabled = !!x.off;
      b.addEventListener('click', e => { e.stopPropagation(); this.close(); act(); });
      m.append(b);
    }
    document.body.append(m);
    const r = btn.getBoundingClientRect(), h = m.offsetHeight;
    m.style.top = `${r.bottom + 4 + h > innerHeight - 8 && r.top - h - 4 > 8 ? r.top - h - 4 : Math.max(8, Math.min(r.bottom + 4, innerHeight - 8 - h))}px`; m.style.right = `${innerWidth - r.right}px`;
    this.open = v; this.btn = btn; btn.setAttribute('aria-expanded', 'true');
  },
  svg(v) {
    const c = v.chart, ssr = echarts.init(null, null, { renderer: 'svg', ssr: true, width: c.getWidth(), height: c.getHeight() });
    ssr.setOption({ ...themed(v.option(), v.dark), animation: false, backgroundColor: paperNow() });
    const text = ssr.renderToSVGString();
    ssr.dispose();
    saveFile(`${v.id}.svg`, URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' })));
  },
};
document.addEventListener('pointerdown', e => { if (KM.open && !e.target.closest('.vkm, .vz-kb')) KM.close(); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && (KM.open || MENU.open)) { e.preventDefault(); e.stopImmediatePropagation(); KM.close(); MENU.close(); } }, true);
addEventListener('scroll', e => { if (KM.open && !KM.node.contains(e.target)) KM.close(); }, true);
addEventListener('resize', () => KM.close());

/* ── controls ──────────────────────────────────────────────────────────────────────────────────────── */
/** A chart's legend as chips: a click shows or hides a series. items: fixed rows; visualMap: a piecewise visualMap's pieces. */
function legendCtl(v, { items, visualMap } = {}) {
  const box = el('div', 'vc-row');
  const L = v.legend = {
    fixed: items, visualMap, items: items || [], key: '', off: new Set(),
    draw(list, off) {
      this.items = list; this.off = off;
      box.replaceChildren(...list.map(it => { const b = el('button', `vc-chip${off.has(it.name) ? ' off' : ''}`, `<i style="background:${it.color}"></i>${esc(it.name)}`); b.type = 'button'; b.setAttribute('aria-pressed', String(!off.has(it.name))); b.addEventListener('click', () => this.toggle(it.name)); return b; }));
    },
    toggle(name) {
      if (!v.chart) return;
      if (visualMap === undefined) return v.chart.dispatchAction({ type: 'legendToggleSelect', name });
      const selectedPieces = {};
      this.items.forEach((it, i) => { selectedPieces[i] = it.name === name ? this.off.has(name) : !this.off.has(it.name); });
      v.chart.dispatchAction({ type: 'selectDataRange', visualMapIndex: visualMap, selected: selectedPieces });
    },
  };
  if (items) L.draw(items, new Set());
  return box;
}
const labelled = (label, node) => { const d = el('div', 'vc-lab'); if (label) d.append(el('span', 'vc-l', esc(label))); d.append(node); return d; };
function pillsCtl(label, options, value, onChange) {
  const box = el('div', 'vc-row'); box.setAttribute('role', 'group'); if (label) box.setAttribute('aria-label', label);
  for (const o of options) { const b = el('button', `vc-pill${o.id === value ? ' on' : ''}`, esc(o.label)); b.type = 'button'; b.setAttribute('aria-pressed', String(o.id === value)); b.addEventListener('click', () => onChange(o.id)); box.append(b); }
  return labelled(label, box);
}
/** Pills that each turn on and off, with a colour dot. */
function chipsCtl(label, options, on, onToggle) {
  const box = el('div', 'vc-row');
  for (const o of options) { const b = el('button', `vc-chip pick${on.includes(o.id) ? ' on' : ''}`, `${o.color ? `<i style="background:${o.color}"></i>` : ''}${esc(o.label)}`); b.type = 'button'; b.setAttribute('aria-pressed', String(on.includes(o.id))); b.addEventListener('click', () => onToggle(o.id)); box.append(b); }
  return labelled(label, box);
}
function switchCtl(label, on, onToggle) { const b = el('button', `vc-switch${on ? ' on' : ''}`, `<span>${esc(label)}</span><i><b></b></i>`); b.type = 'button'; b.setAttribute('aria-pressed', String(on)); b.addEventListener('click', onToggle); return b; }
function rangeCtl(label, min, max, step, value, onInput, fmt = String) {
  const d = el('label', 'vc-range', `<span>${esc(label)}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"><b>${esc(fmt(value))}</b>`), i = d.querySelector('input');
  i.addEventListener('input', () => { d.querySelector('b').textContent = fmt(+i.value); onInput(+i.value); });
  return d;
}
function inputCtl(label, value, onInput, placeholder = '', width = 76) {
  const d = el('label', 'vc-input', `${label ? `<span>${esc(label)}</span>` : ''}<input type="text" inputmode="decimal" value="${esc(value)}" placeholder="${esc(placeholder)}" style="width:${width}px">`), i = d.querySelector('input');
  i.addEventListener('input', () => onInput(i.value));
  return d;
}
function iconCtl(icon, label, onClick) { const b = el('button', 'vc-ico', vi(icon, 14)); b.type = 'button'; b.setAttribute('aria-label', label); b.title = label; b.addEventListener('click', onClick); return b; }
const textCtl = t => el('span', 'vc-text', esc(t));
function legendBar(title, segments) { return el('div', 'vc-bar', `<p>${esc(title)}</p><div>${segments.map(s => `<span style="background:${s.color};color:${inkOn(s.color)}">${esc(s.label)}</span>`).join('')}</div>`); }
/** The site's dropdown (MenuSelect, NuclidePicker): a list with a search past twelve options, the picked one checked; step: ‹ › buttons. */
const MENU = { open: null, node: null, close() { this.node?.remove(); this.node = null; this.open?.setAttribute('aria-expanded', 'false'); this.open = null; } };
function selectCtl(label, options, value, onPick, { step = false, swatch = '', none = '', width = 170, hideLabel = false } = {}) {
  const d = el('div', 'vc-sel'), b = el('button', 'vc-dd'), cur = options.find(o => o.id === value);
  if (swatch) d.append(el('i', 'vc-sw', ''));
  if (swatch) d.firstChild.style.background = swatch;
  b.type = 'button'; b.style.width = `${width}px`; b.setAttribute('aria-label', label); b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
  b.innerHTML = `<span>${esc(cur?.label ?? (none || 'None'))}</span>${vi('chevron-down', 14)}`;
  b.addEventListener('click', e => {
    e.stopPropagation();
    if (MENU.open === b) return MENU.close();
    MENU.close();
    const list = [...(none ? [{ id: null, label: none }] : []), ...options], m = MENU.node = el('div', 'combo-pop vc-pop'), search = list.length > 12;
    m.innerHTML = `${search ? '<div class="combo-search"><input placeholder="Search..." autocomplete="off" spellcheck="false" aria-label="Search the list"></div>' : ''}<div class="combo-list thin-scrollbar" role="listbox"></div>`;
    const box = m.querySelector('.combo-list');
    let at = 0;
    const draw = () => {
      const q = (m.querySelector('input')?.value || '').trim().toLowerCase(), L = list.filter(o => !q || o.label.toLowerCase().includes(q) || (o.alt || '').toLowerCase().includes(q));
      box.innerHTML = L.length ? L.map((o, i) => `<button type="button" class="combo-opt${o.id === value ? ' sel' : ''}${i === at ? ' on' : ''}" role="option" data-i="${list.indexOf(o)}">${vi('check', 14)}<span>${esc(o.label)}</span></button>`).join('') : '<p class="combo-none">No matches.</p>';
      box.querySelector('.combo-opt.on')?.scrollIntoView({ block: 'nearest' });
    };
    at = Math.max(0, list.findIndex(o => o.id === value)); draw();
    const pick = i => { MENU.close(); onPick(list[i].id); };
    box.addEventListener('click', ev => { const o = ev.target.closest('.combo-opt'); if (o) pick(+o.dataset.i); });
    m.addEventListener('input', () => { at = 0; draw(); });
    m.addEventListener('keydown', ev => {
      const opts = box.querySelectorAll('.combo-opt');
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); ev.stopPropagation(); at = Math.max(0, Math.min(opts.length - 1, at + (ev.key === 'ArrowDown' ? 1 : -1))); draw(); }
      else if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); if (opts[at]) pick(+opts[at].dataset.i); }
    });
    m.addEventListener('pointerdown', ev => ev.stopPropagation());
    document.body.append(m);
    const r = b.getBoundingClientRect(), w = Math.max(220, r.width);
    Object.assign(m.style, { position: 'fixed', left: `${Math.min(r.left, innerWidth - w - 8)}px`, right: 'auto', width: `${w}px`, top: `${r.bottom + 6 + m.offsetHeight > innerHeight - 8 && r.top - m.offsetHeight - 6 > 8 ? r.top - m.offsetHeight - 6 : r.bottom + 6}px` });
    MENU.open = b; b.setAttribute('aria-expanded', 'true');
    (m.querySelector('input') || (box.tabIndex = -1, box)).focus();
  });
  d.append(b);
  if (step) {
    const go = k => { const i = options.findIndex(o => o.id === value); onPick(options[((i < 0 ? 0 : i + k) + options.length) % options.length].id); };
    d.append(iconCtl('chevron-left', `Previous ${label.toLowerCase()}`, () => go(-1)), iconCtl('chevron-right', `Next ${label.toLowerCase()}`, () => go(1)));
  }
  return hideLabel ? d : labelled(label, d);
}
document.addEventListener('pointerdown', e => { if (MENU.open && !e.target.closest('.vc-pop') && e.target.closest('.vc-dd') !== MENU.open) MENU.close(); });
addEventListener('scroll', e => { if (MENU.open && !MENU.node.contains(e.target)) MENU.close(); }, true);
