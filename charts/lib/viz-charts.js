/* The charts (2026-11-29): the first ten of nsrgpt's /viz designs, in its order, each with its axes, sliders, colours, hover marks
   and controls. Every value is made up here, from a fixed seed, so a chart draws the same each time. */
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const GROUPS = PALS.map((p, i) => ({ id: p, name: `Group ${'ABCDEFGH'[i]}` }));
const once = f => { let d; return () => (d ??= f()); };
const four = new Intl.NumberFormat('en', { maximumSignificantDigits: 4 });
const pow10 = v => four.format(10 ** v);
/** The ribbon the grids share: its centre at column n, and its half-width. */
const ribbon = n => n < 1 ? .5 : n / (1 + .0075 * n ** (2 / 3) * 1.45), ribbonW = n => 2 + Math.min(13, n * .16) * (n > 140 ? Math.max(.35, 1 - (n - 140) / 70) : 1);

/* 1 · Scatter Plot (nsrgpt /viz/nebula): each dot in its group's colour, the peak's dashed line and a label either side of it */
const scatterData = once(() => {
  const r = rng(11), out = [];
  const f = a => 8.82 - 6.6 * Math.exp(-a / 8.5) - (a > 60 ? (a - 60) * .0062 : (60 - a) * .0035);
  for (let a = 2; a <= 295; a++) {
    const h = Math.max(1, Math.round(1.5 + Math.min(8.5, a / 12) * (a > 265 ? .5 : 1)));
    for (let d = -h; d <= h; d++) {
      const y = f(a) - .011 * d * d * (90 / (a + 34)) - Math.abs(gauss(r)) * .012;
      if (y < .6) continue;
      const g = Math.abs(d) <= 0 && a < 210 ? 'ink' : a > 248 && r() < .35 ? 'green' : a > 205 && (d < 0 || r() < .25) ? 'yellow' : d === -h && a < 190 && r() < .5 ? 'purple' : d === h && a < 40 ? 'red' : d === h && r() < .35 ? 'grey' : d > 0 ? 'blue' : 'orange';
      out.push([a, +y.toFixed(3), g, Math.abs(d) > h - 2 && a > 30]);
    }
  }
  return out;
});
const scatter = {
  id: 'scatter', title: 'Scatter Plot', marks: true, rowOf: firstSeriesRow,
  build: () => ({
    backgroundColor: 'transparent', animationDuration: 1200,
    tooltip: { position: diagonalTip, formatter: p => { const v = p.value; return v ? `X ${v[0]} · Y ${v[1].toFixed(3)}${v[3] ? ' (estimated)' : ''}` : ''; } },
    grid: { left: 40, right: 24, top: 40, bottom: 30 },
    xAxis: { type: 'value', name: 'X', max: 300, ...AXIS, splitLine: { show: true, lineStyle: { color: 'rgba(100,116,139,0.14)' } } },
    yAxis: { type: 'value', name: 'Y value', min: 0, max: 9.2, ...AXIS, axisLabel: { ...AXIS.axisLabel, formatter: v => v.toFixed(1) }, splitLine: { show: true, lineStyle: { color: 'rgba(100,116,139,0.14)' } } },
    series: [{
      type: 'scatter', symbolSize: 3.5, data: scatterData().map(([x, y, g, est], i) => ({ value: [x, y, i, est ? 1 : 0], itemStyle: { color: pal(g), opacity: est ? .45 : .85 } })),
      markPoint: { symbol: 'circle', symbolSize: 7, itemStyle: { color: 'transparent', borderWidth: 0 }, data: [
        { name: 'rising', coord: [62, 9.05], label: { show: true, position: 'left', distance: 8, formatter: '← rising', color: '#94a3b8', fontSize: 11 } },
        { name: 'falling', coord: [62, 9.05], label: { show: true, position: 'right', distance: 8, formatter: 'falling →', color: '#94a3b8', fontSize: 11 } }] },
      markLine: { silent: true, symbol: 'none', label: { show: false }, lineStyle: { type: 'dashed', color: 'rgba(148,163,184,0.55)', width: 1 }, data: [{ xAxis: 62 }] },
    }],
  }),
};

/* 2 · Stacked Area Chart (/viz/rainfall): stepped areas, the slider along the foot, the legend's chips */
const stackData = once(() => {
  const r = rng(22), xs = Array.from({ length: 294 }, (_, i) => i + 1), bell = (x, c, w) => Math.exp(-((x - c) ** 2) / (2 * w * w));
  const shape = { ink: x => x < 209 ? .7 + r() * 1.6 : 0, blue: x => 1 + 5.2 * bell(x, 110, 62) + r(), orange: x => .6 + 5.4 * bell(x, 138, 58) + r(), yellow: x => x > 140 ? 4.6 * bell(x, 226, 34) + r() * .8 : 0, green: x => x > 228 ? 2.4 * bell(x, 262, 15) + r() * .6 : 0, purple: x => x < 185 ? 1.1 * bell(x, 95, 60) * r() * 1.6 : 0, red: x => x < 42 ? r() * 1.5 : 0, grey: x => 1.4 * bell(x, 120, 80) * r() * 1.4 };
  return { xs, ys: Object.fromEntries(PALS.map(k => [k, xs.map(x => Math.round(shape[k](x)))])) };
});
const stackedArea = {
  id: 'stacked-area', title: 'Stacked Area Chart', controls: v => [legendCtl(v)],
  build: () => {
    const { xs, ys } = stackData();
    return {
      backgroundColor: 'transparent', animationDuration: 900,
      tooltip: { trigger: 'axis', formatter: ps => ps.length ? `X ${ps[0].axisValue} — ${full.format(sum(ps.map(p => p.value || 0)))} items<br/>${ps.filter(p => p.value).map(p => `${p.seriesName} ${full.format(p.value)}`).join(' · ')}` : '' },
      legend: { show: false, icon: 'roundRect', textStyle: { color: '#334155' }, itemWidth: 14, itemHeight: 8 },
      grid: { left: 56, right: 24, top: 40, bottom: 64 },
      dataZoom: [{ type: 'slider', bottom: 8, start: 0, end: 100 }, { type: 'inside' }],
      xAxis: { type: 'category', data: xs, name: 'X', boundaryGap: false, ...AXIS },
      yAxis: { type: 'value', name: 'items', ...AXIS, splitLine: GRIDLINE },
      series: GROUPS.map(g => ({ name: g.name, type: 'line', stack: 'all', data: ys[g.id], showSymbol: false, step: 'middle', lineStyle: { width: 0 }, areaStyle: { color: pal(g.id), opacity: .85 }, itemStyle: { color: pal(g.id) }, emphasis: { focus: 'series' } })),
    };
  },
};

/* 3 · Bar Chart (/viz/bar-large): every value ranked on a log scale, each bar in its group's colour, three reference lines, the slider */
const barData = once(() => { const r = rng(33); return Array.from({ length: 2958 }, () => { const u = gauss(r), e = u * 5.2 + (r() < .05 ? 16 * r() : 0), g = e > 14 ? 'ink' : r() < .48 ? 'blue' : r() < .62 ? 'orange' : r() < .6 ? 'yellow' : r() < .4 ? 'green' : r() < .5 ? 'purple' : 'grey'; return [Math.max(-22, Math.min(32, e)), g]; }).sort((a, b) => b[0] - a[0]).map(([e, g], i) => ({ name: `Item ${i + 1}`, e, g })); });
const bar = {
  id: 'bar', title: 'Bar Chart', marks: true, rowOf: firstSeriesRow,
  build: () => {
    const run = barData(), FLOOR = 25, line = (e, label) => ({ yAxis: e + FLOOR, label: { formatter: label, position: 'insideEndTop', color: ink(), fontSize: 10 } });
    return {
      backgroundColor: 'transparent', animation: false,
      tooltip: { trigger: 'axis', formatter: ps => { const x = run[ps[0]?.dataIndex]; return x ? `${x.name} — ${(10 ** x.e).toExponential(2)} · ${GROUPS.find(g => g.id === x.g).name}` : ''; } },
      grid: { left: 64, right: 24, top: 16, bottom: 64 },
      dataZoom: [{ type: 'slider', bottom: 8, start: 0, end: 100 }, { type: 'inside' }],
      xAxis: { type: 'category', data: run.map(x => x.name), ...AXIS },
      yAxis: { type: 'value', name: 'Value', min: 0, max: 60, interval: 5, ...AXIS, axisLabel: { ...AXIS.axisLabel, formatter: v => `10${sup(v - FLOOR)}` }, splitLine: GRIDLINE },
      series: [{ type: 'bar', barCategoryGap: 0, data: run.map(x => ({ value: x.e + FLOOR, itemStyle: { color: pal(x.g) } })), markLine: { silent: true, symbol: 'none', lineStyle: { color: '#94a3b8', type: 'dashed', width: 1 }, data: [line(0, 'Low mark'), line(7.5, 'Middle mark'), line(17.6, 'High mark')] } }],
    };
  },
};

/* 4 · Scatter Plot, Log Axes (/viz/weight): two groups, both axes log */
const pairData = once(() => { const r = rng(44); return Array.from({ length: 751 }, (_, i) => { const near = r() < .38, lx = near ? 2.9 + gauss(r) * .33 : 2.35 + gauss(r) * .48, ly = 2.35 - .98 * lx + gauss(r) * .3 + (near ? -.18 : .12), z = Math.round(4 + (3.6 - lx) * 34 + gauss(r) * 14); return { x: +(10 ** lx).toFixed(1), y: +(10 ** ly).toPrecision(3), z: Math.max(2, Math.min(112, z)), near, name: `Item ${i + 1}` }; }); });
const scatterLog = {
  id: 'scatter-log', title: 'Scatter Plot, Log Axes', marks: true, rowOf: valueRow(2), controls: v => [legendCtl(v)],
  build: () => {
    const d = pairData(), dark = isDark(), series = (name, want, color) => ({ name, type: 'scatter', symbolSize: 6, itemStyle: { color, opacity: .7 }, data: d.map((p, k) => [p.x, p.y, k, p.near]).filter(p => p[3] === want).map(p => p.slice(0, 3)) });
    return {
      backgroundColor: 'transparent', animationDuration: 900, legend: { show: false, textStyle: { color: '#334155' } },
      tooltip: { formatter: p => `${d[p.value[2]].name} — X ${four.format(p.value[0])} · Y ${four.format(p.value[1])}` },
      grid: { left: 72, right: 32, top: 40, bottom: 56 },
      xAxis: { type: 'log', name: 'X value', nameLocation: 'middle', nameGap: 30, nameTextStyle: { color: '#64748b' }, axisLabel: { color: '#64748b' }, axisLine: { lineStyle: { color: '#94a3b8' } }, splitLine: { show: false } },
      yAxis: { type: 'log', name: 'Y value', nameTextStyle: { color: '#64748b' }, axisLabel: { color: '#64748b' }, splitLine: GRIDLINE },
      series: [series('Group A', true, dark ? '#ff8a3d' : '#e8730c'), series('Group B', false, dark ? '#5b9cff' : '#2f6fdc')],
    };
  },
};

/* 5 · Heatmap (/viz/heatmap): cells in ten bands, long to short; the chips turn each band off and on */
const BANDS = [[15, 99, '≥ 10¹⁵'], [10, 15, '10¹⁰–10¹⁵'], [7, 10, '10⁷–10¹⁰'], [5, 7, '10⁵–10⁷'], [3, 5, '10³–10⁵'], [1, 3, '10–10³'], [-1, 1, '0.1–10'], [-3, -1, '10⁻³–0.1'], [-6, -3, '10⁻⁶–10⁻³'], [-98, -6, '< 10⁻⁶']];
const BAND_L = ['#1b2f80', '#2f6fdc', '#2aa1d6', '#22b39a', '#5cbf4a', '#b5c935', '#f2c230', '#f08a24', '#e0482f', '#b8246b'], BAND_D = ['#5468d9', '#4d8cf0', '#38b6e8', '#2fcfb0', '#6fd65a', '#c8dc45', '#ffd447', '#ff9a3c', '#ff6047', '#e0428e'];
const heatData = once(() => {
  const r = rng(55), out = [];
  for (let n = 1; n <= 177; n++) {
    const c = ribbon(n), w = ribbonW(n);
    for (let z = 1; z <= 118; z++) {
      const d = (z - c) / w;
      if (Math.abs(d) > 1 || z < 1) continue;
      const far = Math.abs(d), v = n > 128 ? 8 - far * 11 - Math.max(0, n - 145) * .22 + gauss(r) * 2.2 : 16 - far * 19 + gauss(r) * 1.6;
      out.push([n, z, far < .14 && n < 126 && r() < .6 ? 99 : far > .9 && r() < .3 ? (r() < .5 ? -99 : -199) : Math.max(-8, Math.min(17, v))]);
    }
  }
  return out;
});
const bandPieces = dark => [{ name: 'Highest', color: ink(dark) }, ...BANDS.map(([, , name], i) => ({ name, color: (dark ? BAND_D : BAND_L)[i] })), { name: 'Not measured', color: dark ? '#6b6b6b' : '#a3a3a3' }, { name: 'Expected', color: dark ? '#3a3a3a' : '#dcdcdc' }];
const heatmap = {
  id: 'heatmap', title: 'Heatmap', marks: true, rowOf: firstSeriesRow, controls: v => [legendCtl(v, { items: bandPieces(isDark()), visualMap: 0 })],
  build: () => {
    const dark = isDark(), ramp = dark ? BAND_D : BAND_L, data = heatData(), axis = (name, len) => ({ type: 'category', data: Array.from({ length: len }, (_, i) => i), name, nameTextStyle: { color: '#64748b' }, axisLabel: { color: '#475569', fontSize: 10, interval: 19 }, axisLine: { lineStyle: { color: '#94a3b8' } }, splitArea: { show: false } });
    return {
      backgroundColor: 'transparent', animation: false,
      tooltip: { formatter: p => { const v = data[p.dataIndex]; return v ? `X ${v[0]} · Y ${v[1]} — ${v[2] === 99 ? 'Highest' : v[2] === -99 ? 'Not measured' : v[2] === -199 ? 'Expected' : (10 ** v[2]).toExponential(2)}` : ''; } },
      grid: { left: 48, right: 24, top: 16, bottom: 44 }, xAxis: axis('X', 179), yAxis: axis('Y', 119),
      visualMap: { type: 'piecewise', show: false, dimension: 2, right: 8, top: 'middle', itemWidth: 12, itemHeight: 10, itemGap: 6, textStyle: { color: '#475569', fontSize: 10 }, pieces: [{ gte: 99, label: 'Highest', color: ink(dark) }, ...BANDS.map(([lo, hi, label], i) => ({ gte: lo, lt: hi, label, color: ramp[i] })), { gt: -199, lte: -99, label: 'Not measured', color: dark ? '#6b6b6b' : '#a3a3a3' }, { lte: -199, label: 'Expected', color: dark ? '#3a3a3a' : '#dcdcdc' }] },
      series: [{ type: 'heatmap', data, progressive: 2000 }],
    };
  },
};

/* 6 · 3D Scatter Plot (/viz/scatter3d): two log measures on the floor, a third for height, two groups */
const scatter3d = {
  id: 'scatter-3d', title: '3D Scatter Plot', gl: true, marks: true, rowOf: firstSeriesRow,
  build: () => {
    const d = pairData(), axis = (name, log) => ({ type: 'value', name, nameTextStyle: { color: '#64748b' }, axisLabel: { color: '#475569', ...(log ? { formatter: pow10 } : {}) }, axisLine: { lineStyle: { color: '#1e293b' } } });
    return {
      backgroundColor: 'transparent',
      tooltip: { formatter: p => { const v = p.value; return d[v[5]] ? `${d[v[5]].name} — X ${four.format(v[3])} · Y ${four.format(v[4])} · Z ${v[2]}` : ''; } },
      xAxis3D: axis('X value', true), yAxis3D: axis('Y value', true), zAxis3D: axis('Z', false),
      grid3D: { boxWidth: 130, boxDepth: 110, boxHeight: 90, viewControl: { ...GL_VIEW, distance: 250, alpha: 18, beta: 38 }, environment: '#05070d' },
      series: [{ type: 'scatter3D', symbolSize: 5, itemStyle: { opacity: .85 }, data: d.map((p, k) => ({ value: [Math.log10(p.x), Math.log10(p.y), p.z, p.x, p.y, k], itemStyle: { color: p.near ? '#00bfff' : '#3b63d8' } })) }],
    };
  },
};

/* 7 · 3D Scatter Plot, 50,000 Points (/viz/scatter3d-dataset): nine groups, small dots */
const BIG_C = ['#3b63d8', '#e8730c', '#d9ab00', '#8b3fd9', '#d42f2f', '#1f9d4c', '#00bfff', '#c026d3', '#94a3b8'];
const bigData = once(() => {
  const r = rng(77), out = [];
  for (let i = 0; i < 50000; i++) {
    const u = r(), year = 2026 - Math.round(Math.abs(gauss(r)) * 27 + r() * 8);
    if (year < 1940) { i--; continue; }
    let x, z, g;
    if (u < .1) { x = -1.6; z = 1 + gauss(r) * 1.5; g = 0; }
    else if (u < .36) { x = 1 + r() * 5; z = 1.6 - .32 * (x - 1) + (Math.sin(x * 9) > .5 ? 1.8 * r() : 0) + gauss(r) * .55; g = 0; }
    else if (u < .72) { x = 6.4 + gauss(r) * .55; z = -.5 + gauss(r) * 1; g = r() < .7 ? 0 : 6; }
    else if (u < .93) { x = 7 + gauss(r) * .45; z = -1.6 + gauss(r) * 1.35; g = 1 + Math.floor(r() * 5); }
    else { x = 8.6 + gauss(r) * .7; z = -1 + gauss(r) * 1.7; g = r() < .6 ? 7 : 8; }
    out.push([+Math.max(-6, Math.min(11, x)).toFixed(2), year, +Math.max(-9, Math.min(7, z)).toFixed(2), g]);
  }
  return out;
});
const scatter3dLarge = {
  id: 'scatter-3d-large', title: '3D Scatter Plot, 50,000 Points', gl: true, marks: true, rowOf: firstSeriesRow,
  build: () => ({
    backgroundColor: 'transparent',
    tooltip: { formatter: p => { const v = p.value; return `Group ${'ABCDEFGHI'[v[3]]} · ${v[1]}<br/>X ${(10 ** v[0]).toExponential(2)} — Z ${(10 ** v[2]).toExponential(2)}`; } },
    xAxis3D: { type: 'value', name: 'log₁₀ X', min: -6, max: 11, ...GLAXIS }, yAxis3D: { type: 'value', name: 'year', min: 1940, max: 2026, ...GLAXIS }, zAxis3D: { type: 'value', name: 'log₁₀ Z', min: -9, max: 7, ...GLAXIS },
    grid3D: { boxWidth: 150, boxDepth: 90, boxHeight: 90, viewControl: { ...GL_VIEW, distance: 250, alpha: 16, beta: 30 }, environment: '#05070d' },
    series: [{ type: 'scatter3D', symbolSize: 2.6, itemStyle: { opacity: .65 }, data: bigData().map(v => ({ value: v, itemStyle: { color: BIG_C[v[3]] } })) }],
  }),
};

/* 8 · Strip Plot (/viz/simplex): one strip per item, a tick per value, shaded by strength; the slider stretches a run of items */
const stripData = once(() => {
  const r = rng(88), names = Array.from({ length: 260 }, (_, i) => `Item ${i + 1}`), lines = [];
  names.forEach((_, s) => {
    const top = 10800 - s * 17 + gauss(r) * 900, count = Math.round(120 + r() * 360);
    for (let k = 0; k < count; k++) {
      const high = r() < .28, y = high ? top - Math.abs(gauss(r)) * 1500 : Math.abs(gauss(r)) * 2100 + r() * 400;
      if (y < 20 || y > 11400) continue;
      lines.push([s, Math.round(y), +Math.max(-3, Math.min(2, -1.1 + gauss(r) * .85 + (high ? .1 : y < 900 ? .9 : 0))).toFixed(2)]);
    }
  });
  return { names, lines };
});
const strip = {
  id: 'strip', title: 'Strip Plot', marks: true, rowOf: firstSeriesRow,
  build: () => {
    const { names, lines } = stripData();
    return {
      backgroundColor: 'transparent', animation: false,
      tooltip: { formatter: p => { const l = lines[p.dataIndex]; return l ? `${names[l[0]]} — Y ${l[1].toLocaleString('en')} · strength ${four.format(10 ** l[2])}` : ''; } },
      grid: { left: 64, right: 24, top: 16, bottom: 84 },
      xAxis: { type: 'category', data: names, name: 'Item, in order', nameLocation: 'middle', nameGap: 34, axisTick: { show: false }, splitLine: { show: false }, ...AXIS_D },
      yAxis: { type: 'value', name: 'Y value', min: 0, max: 11500, splitLine: { lineStyle: { color: '#1e293b', opacity: .12 } }, ...AXIS_D },
      dataZoom: [{ type: 'slider', xAxisIndex: 0, bottom: 8, height: 20, startValue: 110, endValue: 150, brushSelect: true }, { type: 'inside', xAxisIndex: 0 }],
      visualMap: { show: false, dimension: 2, min: -3, max: 2, inRange: { color: ['#0b1a3a', '#1d4ed8', '#00bfff', '#f0f9ff'] } },
      series: [{ type: 'scatter', symbol: 'rect', symbolSize: [4, 1.5], data: lines, progressive: 5000, progressiveThreshold: 10000 }],
    };
  },
};

/* 9 · 3D Surface Plot (/viz/surface): a ridge over a grid, viridis, lit, its edges left empty */
const surfaceData = once(() => {
  const out = [];
  for (let z = 0; z <= 118; z++) for (let n = 0; n <= 178; n++) {
    const d = (z - ribbon(n)) / ribbonW(n), a = n + z, f = 8.82 - 6.6 * Math.exp(-a / 8.5) - (a > 60 ? (a - 60) * .0062 : (60 - a) * .0035);
    out.push([n, z, n < 6 || n > 177 || z < 5 || Math.abs(d) > 1 ? NaN : Math.max(6, f - .62 * d * d + .04 * Math.sin(n * .9) * Math.cos(z * .8))]);
  }
  return out;
});
const surface = {
  id: 'surface-3d', title: '3D Surface Plot', gl: true,
  build: () => ({
    backgroundColor: 'transparent',
    tooltip: { formatter: p => { const v = p.value; return v && Number.isFinite(v[2]) ? `X ${v[0]} · Y ${v[1]} — ${v[2].toFixed(3)}` : ''; } },
    visualMap: { show: false, dimension: 2, min: 7, max: 8.8, inRange: { color: ['#440154', '#3b528b', '#21918c', '#5ec962', '#fde725'] } },
    xAxis3D: { type: 'value', name: 'X', max: 178, ...GLAXIS }, yAxis3D: { type: 'value', name: 'Y', max: 118, ...GLAXIS }, zAxis3D: { type: 'value', name: 'Z value', min: 6, max: 9, ...GLAXIS },
    grid3D: { boxWidth: 178, boxDepth: 118, boxHeight: 50, viewControl: { ...GL_VIEW, distance: 230, alpha: 40, beta: -20 }, light: { main: { intensity: 1.1, shadow: true }, ambient: { intensity: .35 } }, environment: '#05070d' },
    series: [{ type: 'surface', dataShape: [119, 179], data: surfaceData(), shading: 'lambert', wireframe: { show: false } }],
  }),
};

/* 10 · Network Graph (/viz/graph): nodes sized by the links into them, lights flowing along every link, a hover lighting a node's
   chain, a click pinning it, the legend's chips, and the 3D switch that opens the flat graph into depth */
const sizeOf = fed => Math.min(9, 2 + Math.sqrt(fed) * 1.6);
const netModel = once(() => {
  const D = window.NETWORK, n = D.g.length, down = D.g.map(() => []), up = D.g.map(() => []), fed = D.g.map(() => 0);
  for (const [a, b] of D.links) { down[a].push(b); up[b].push(a); fed[b]++; }
  const phase = D.links.map((_, i) => { const t = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return t - Math.floor(t); });
  const cache = new Map(), chain = node => {
    if (cache.has(node)) return cache.get(node);
    const out = new Set([node]);
    for (const next of [down, up]) { const seen = new Set([node]), q = [node]; while (q.length) for (const j of next[q.pop()]) if (!seen.has(j)) { seen.add(j); out.add(j); q.push(j); } }
    cache.set(node, out);
    return out;
  };
  return { n, g: D.g, xy: D.xy, xyz: D.xyz, links: D.links, fed, phase, chains: nodes => { const s = new Set(); for (const x of nodes) for (const j of chain(x)) s.add(j); return s; } };
});
const nodeTip = (m, i) => `Node ${i + 1} · ${GROUPS[m.g[i]].name} · ${m.fed[i]} in`;
const network = {
  id: 'network', title: 'Network Graph', state: { flow: !matchMedia('(prefers-reduced-motion: reduce)').matches, three: false, deep: false, pins: [], hidden: [] },
  sceneOn: v => v.s.deep,
  scene: (v, lib) => network3d(v, lib),
  controls: v => {
    const m = netModel(), kick = () => v.kick?.(), pins = list => { v.set({ pins: list }, { chart: false }); kick(); };
    const last = v.s.pins[v.s.pins.length - 1] ?? null;
    return [
      chipsCtl('', GROUPS.map((g, i) => ({ id: i, label: g.name, color: pal(g.id) })), GROUPS.map((_, i) => i).filter(i => !v.s.hidden.includes(i)), i => { v.s.hidden = v.s.hidden.includes(i) ? v.s.hidden.filter(x => x !== i) : [...v.s.hidden, i]; v.chart?.dispatchAction({ type: 'legendToggleSelect', name: GROUPS[i].name }); v.drawControls(); kick(); }),
      selectCtl('Pin a node', Array.from({ length: m.n }, (_, i) => ({ id: i, label: `Node ${i + 1}` })), last, id => pins(id === null ? [] : [id]), { step: true, none: 'None', width: 120, hideLabel: true }),
      v.s.pins.length ? (() => { const d = el('div', 'vc-row'); for (const i of v.s.pins.slice(-6)) { const b = el('button', 'vc-chip', `Node ${i + 1} ${vi('x', 12)}`); b.type = 'button'; b.setAttribute('aria-label', `Unpin node ${i + 1}`); b.addEventListener('click', () => pins(v.s.pins.filter(x => x !== i))); d.append(b); } return d; })() : null,
      switchCtl('Flow', v.s.flow, () => { v.set({ flow: !v.s.flow }, { chart: false }); kick(); }),
      switchCtl('3D', v.s.three, () => {
        if (!v.s.three) return v.set({ three: true, deep: true });
        v.set({ three: false }, { chart: false }); kick();
        setTimeout(() => { if (!v.s.three) v.set({ deep: false }); }, 640);
      }),
    ];
  },
  onPick: (p, v) => { if (p.dataType === 'node' && typeof p.dataIndex === 'number') { const i = p.dataIndex; v.set({ pins: v.s.pins.includes(i) ? v.s.pins.filter(x => x !== i) : [...v.s.pins, i] }, { chart: false }); v.kick?.(); } },
  build: v => {
    const m = netModel();
    return {
      backgroundColor: 'transparent', animation: false,
      tooltip: { formatter: p => p.dataType === 'node' ? nodeTip(m, p.dataIndex) : '' },
      legend: { show: false, data: GROUPS.map(g => g.name), icon: 'circle', itemWidth: 10, itemHeight: 10, itemGap: 14, textStyle: { color: '#475569', fontSize: 12 }, selected: Object.fromEntries(GROUPS.map((g, i) => [g.name, !v.s.hidden.includes(i)])) },
      series: [{
        type: 'graph', layout: 'none', top: 16, bottom: 16, left: 'center', roam: true, scaleLimit: { min: .4, max: 24 }, emphasis: { disabled: true },
        categories: GROUPS.map(g => ({ name: g.name, itemStyle: { color: pal(g.id) } })), itemStyle: { opacity: .9 }, lineStyle: { color: 'source', opacity: .35, width: .8 },
        data: m.xy.map(([x, y], i) => ({ id: String(i), name: `Node ${i + 1}`, x, y, symbolSize: sizeOf(m.fed[i]), category: m.g[i] })),
        links: m.links.map(([a, b]) => ({ source: String(a), target: String(b) })),
      }],
    };
  },
  after: v => v.scene ? null : networkOverlay(v),
};
/** The 2D graph's lit chains and moving lights, on a canvas over the chart, so a hover never redraws the nodes beneath. */
function networkOverlay(v) {
  const c = v.chart, m = netModel(), canvas = el('canvas', 'vz-over'), ctx = canvas.getContext('2d');
  v.box.insertBefore(canvas, v.kb || null);
  let shown = null, raf = 0, live = true;
  const draw = (now = performance.now()) => {
    if (!live || c.isDisposed()) return;
    const w = canvas.clientWidth, h = canvas.clientHeight, { pins, flow, hidden } = v.s, dark = isDark(), off = new Set(hidden);
    ctx.clearRect(0, 0, w, h);
    const lit = shown !== null || pins.length ? m.chains(shown === null ? pins : [...pins, shown]) : null;
    if (!lit && !flow) return;
    const p0 = c.convertToPixel({ seriesIndex: 0 }, [0, 0]), p1 = c.convertToPixel({ seriesIndex: 0 }, [1, 1]);
    if (!p0 || !p1) return;
    const sx = p1[0] - p0[0], sy = p1[1] - p0[1], at = i => [p0[0] + m.xy[i][0] * sx, p0[1] + m.xy[i][1] * sy];
    const zoom = Number(c.getModel().getSeriesByIndex(0)?.get('zoom') ?? 1) || 1, grow = (zoom - 1) * .6 + 1, on = i => !off.has(m.g[i]) && (!lit || lit.has(i));
    const paths = new Map(), path = k => { if (!paths.has(k)) paths.set(k, new Path2D()); return paths.get(k); }, flush = f => { for (const [k, p] of paths) f(p, pal(GROUPS[k].id, dark)); paths.clear(); };
    if (lit) {
      ctx.globalAlpha = .8; ctx.fillStyle = paperNow(); ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1;
      for (const [a, b] of m.links) { if (!on(a) || !on(b)) continue; const p = path(m.g[a]); p.moveTo(...at(a)); p.lineTo(...at(b)); }
      ctx.lineWidth = 1.2; flush((p, k) => { ctx.strokeStyle = k; ctx.stroke(p); });
      for (const i of lit) { if (!on(i)) continue; const [x, y] = at(i), r = Math.max(1.5, sizeOf(m.fed[i]) / 2 * grow), p = path(m.g[i]); p.moveTo(x + r, y); p.arc(x, y, r, 0, Math.PI * 2); }
      flush((p, k) => { ctx.fillStyle = k; ctx.fill(p); });
      ctx.strokeStyle = ink(dark); ctx.lineWidth = 1.5;
      for (const i of shown === null ? pins : [...pins, shown]) { const [x, y] = at(i); ctx.beginPath(); ctx.arc(x, y, Math.max(1.5, sizeOf(m.fed[i]) / 2 * grow) + 3, 0, Math.PI * 2); ctx.stroke(); }
    }
    if (flow) {
      const t = now / 1000, r = Math.max(1.2, 1.4 * Math.sqrt(grow));
      m.links.forEach(([a, b, period], i) => {
        if (!on(a) || !on(b)) return;
        const f = (t / period + m.phase[i]) % 1, [ax, ay] = at(a), [bx, by] = at(b), x = ax + (bx - ax) * f, y = ay + (by - ay) * f;
        if (x < -4 || y < -4 || x > w + 4 || y > h + 4) return;
        const p = path(m.g[a]); p.moveTo(x + r, y); p.arc(x, y, r, 0, Math.PI * 2);
      });
      flush((p, k) => { ctx.fillStyle = k; ctx.fill(p); });
    }
  };
  const loop = now => { draw(now); raf = live && v.s.flow ? requestAnimationFrame(loop) : 0; };
  const kick = v.kick = () => { if (v.s.flow) { if (!raf) raf = requestAnimationFrame(loop); } else draw(); };
  const fit = () => { const d = devicePixelRatio || 1; canvas.width = Math.round(canvas.clientWidth * d); canvas.height = Math.round(canvas.clientHeight * d); ctx.setTransform(d, 0, 0, d, 0, 0); kick(); };
  const over = p => { if (p.dataType === 'node' && typeof p.dataIndex === 'number' && p.dataIndex !== shown) { shown = p.dataIndex; kick(); } };
  const out = p => { if ((p?.dataType && p.dataType !== 'node') || shown === null) return; shown = null; kick(); };
  c.on('mouseover', over); c.on('mouseout', out); c.on('globalout', out); c.on('graphRoam', kick);
  const ro = new ResizeObserver(fit); ro.observe(canvas); fit();
  v.onTheme = kick;
  return () => { live = false; cancelAnimationFrame(raf); ro.disconnect(); canvas.remove(); v.kick = null; v.onTheme = null; };
}
/** The graph in 3D (three.js): the flat graph opens out into depth over 0.6 s, and folds flat on the way back. */
function network3d(v, { THREE, OrbitControls }) {
  const m = netModel(), n = m.n, UNIT = .45, MORPH = .6, AWAY = 1e6, box = v.plot;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.toneMapping = THREE.NoToneMapping;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'; box.append(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42, 1, 1, 6000);
  camera.position.set(0, 0, 720);
  const ctl = new OrbitControls(camera, renderer.domElement);
  Object.assign(ctl, { enableDamping: true, dampingFactor: .08, minDistance: 60, maxDistance: 2400, autoRotate: true, autoRotateSpeed: .5 });
  ctl.addEventListener('start', () => { ctl.autoRotate = false; });
  ctl.saveState();
  const flat = new Float32Array(n * 3), deep = new Float32Array(n * 3), cur = new Float32Array(n * 3);
  m.xy.forEach(([x, y], i) => flat.set([x * .72, -y * .72, 0], i * 3)); m.xyz.forEach(([x, y, z], i) => deep.set([x * .72, -y * .72, z * .72], i * 3));
  const nodes = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial(), n), shells = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ side: THREE.BackSide }), n);
  nodes.frustumCulled = shells.frustumCulled = false;
  const attr = (g, k, len) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(len), 3));
  const eg = new THREE.BufferGeometry(); attr(eg, 'position', m.links.length * 6); attr(eg, 'color', m.links.length * 6);
  const edges = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .45 }));
  const lg = new THREE.BufferGeometry(); attr(lg, 'position', m.links.length * 3); attr(lg, 'color', m.links.length * 3);
  const lights = new THREE.Points(lg, new THREE.PointsMaterial({ size: 3, sizeAttenuation: false, vertexColors: true }));
  edges.frustumCulled = lights.frustumCulled = false;
  scene.add(nodes, shells, edges, lights);
  let hover = null, mix = 0, raf = 0, last = 0, lit = null;
  const shows = i => !v.s.hidden.includes(m.g[i]), flows = (a, b) => shows(a) && shows(b) && (!lit || (lit.has(a) && lit.has(b)));
  const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), C = new THREE.Color();
  const place = t => {
    const e = t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, marks = new Set(hover === null ? v.s.pins : [...v.s.pins, hover]);
    for (let k = 0; k < n * 3; k++) cur[k] = flat[k] + (deep[k] - flat[k]) * e;
    for (let i = 0; i < n; i++) {
      const big = marks.has(i), r = shows(i) ? sizeOf(m.fed[i]) * UNIT * (big ? 4 : 1) : 0, rs = big ? r * 1.14 : 0;
      P.set(cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]);
      nodes.setMatrixAt(i, M.compose(P, Q, S.set(r, r, r))); shells.setMatrixAt(i, M.compose(P, Q, S.set(rs, rs, rs)));
    }
    nodes.instanceMatrix.needsUpdate = shells.instanceMatrix.needsUpdate = true;
    const a = eg.attributes.position.array;
    m.links.forEach(([f, t2], j) => { a.set(cur.subarray(f * 3, f * 3 + 3), j * 6); a.set(cur.subarray(t2 * 3, t2 * 3 + 3), j * 6 + 3); });
    eg.attributes.position.needsUpdate = true;
  };
  const paint = () => {
    const dark = isDark(), paper = new THREE.Color(), fam = GROUPS.map(g => new THREE.Color(pal(g.id, dark)));
    try { paper.set(paperNow()); } catch { paper.set(dark ? '#0b0b0b' : '#ffffff'); }
    lit = hover !== null || v.s.pins.length ? m.chains(hover === null ? v.s.pins : [...v.s.pins, hover]) : null;
    shells.material.color.set(ink(dark));
    for (let i = 0; i < n; i++) nodes.setColorAt(i, C.copy(fam[m.g[i]]).lerp(paper, lit && !lit.has(i) ? .85 : 0));
    nodes.instanceColor.needsUpdate = true;
    const ec = eg.attributes.color, lc = lg.attributes.color;
    m.links.forEach(([a, b], j) => {
      C.copy(fam[m.g[a]]); lc.setXYZ(j, C.r, C.g, C.b);
      C.lerp(paper, flows(a, b) ? 0 : shows(a) && shows(b) ? .92 : 1); ec.setXYZ(j * 2, C.r, C.g, C.b); ec.setXYZ(j * 2 + 1, C.r, C.g, C.b);
    });
    ec.needsUpdate = lc.needsUpdate = true;
  };
  const tip = el('div', 'vz-tip'); tip.hidden = true; v.box.append(tip);
  const sync = () => { paint(); place(mix); };
  const size = () => { const w = box.clientWidth || 1, h = box.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hit = e => { const r = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); nodes.computeBoundingSphere(); const h = ray.intersectObject(nodes, false)[0]; return h ? h.instanceId : null; };
  let down = null;
  const move = e => { if (e.buttons) return; RULES.at(e.clientX, e.clientY); renderer.domElement.style.cursor = scopeCursor(); const i = hit(e); if (i === hover) return; hover = i; tip.hidden = i === null; if (i !== null) tip.textContent = nodeTip(m, i); sync(); };
  const leave = () => { RULES.hide(); if (hover !== null) { hover = null; tip.hidden = true; sync(); } };
  const press = e => { down = [e.clientX, e.clientY]; };
  const up = e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4) return; const i = hit(e); if (i !== null) network.onPick({ dataType: 'node', dataIndex: i }, v); };
  const D = renderer.domElement;
  D.addEventListener('pointermove', move); D.addEventListener('pointerleave', leave); D.addEventListener('pointerdown', press); D.addEventListener('pointerup', up);
  const ro = new ResizeObserver(size); ro.observe(box); size();
  v.kick = sync; sync();
  const frame = now => {
    const t = now / 1000, dt = Math.min(.05, t - (last || t)), target = v.s.three ? 1 : 0, k = selected === v && engaged ? cameraInput() : null;
    last = t;
    if (mix !== target) { mix = target > mix ? Math.min(target, mix + dt / MORPH) : Math.max(target, mix - dt / MORPH); place(mix); }
    if (k) {
      const off = camera.position.clone().sub(ctl.target);
      if (k.pan && (k.x || k.y)) { const d = CAM.pan * off.length() * dt, mv = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0).multiplyScalar(k.x * d).add(new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1).multiplyScalar(k.y * d)); camera.position.add(mv); ctl.target.add(mv); }
      else if (k.x || k.y) { const s = new THREE.Spherical().setFromVector3(off); s.theta -= k.x * CAM.rot * dt; s.phi = Math.max(.05, Math.min(Math.PI - .05, s.phi - k.y * CAM.rot * dt)); camera.position.copy(ctl.target).add(off.setFromSpherical(s)); }
      if (k.zoom) camera.position.sub(ctl.target).multiplyScalar(1 - k.zoom * CAM.zoom * dt).add(ctl.target);
    }
    lights.visible = v.s.flow;
    if (v.s.flow) {
      const pos = lg.attributes.position;
      m.links.forEach(([a, b, period], j) => { if (!flows(a, b)) return pos.setXYZ(j, AWAY, AWAY, AWAY); const f = (t / period + m.phase[j]) % 1, x = a * 3, y = b * 3; pos.setXYZ(j, cur[x] + (cur[y] - cur[x]) * f, cur[x + 1] + (cur[y + 1] - cur[x + 1]) * f, cur[x + 2] + (cur[y + 2] - cur[x + 2]) * f); });
      pos.needsUpdate = true;
    }
    ctl.update(); renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    theme: sync, update: sync, png: () => { renderer.render(scene, camera); return D.toDataURL('image/png'); },
    camera: { spin() { ctl.autoRotate = !ctl.autoRotate; }, reset() { ctl.reset(); }, moved() { ctl.autoRotate = false; } },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); ctl.dispose(); tip.remove(); RULES.hide(); v.kick = null; for (const o of [nodes, shells, edges, lights]) { o.geometry.dispose(); o.material.dispose(); } renderer.dispose(); },
  };
}

const DEFS = Object.fromEntries([scatter, stackedArea, bar, scatterLog, heatmap, scatter3d, scatter3dLarge, strip, surface, network].map(d => [d.id, d]));
