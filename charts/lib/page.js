/* A chart's page: the chart, the previous and next buttons, and Home's shell (SideBarMenu, AppShellHeader, RightSidePanel). */
document.querySelectorAll('[data-vi]').forEach(e => { e.innerHTML = vi(e.dataset.vi, +e.dataset.s || 16); });
const CH = window.CHARTS, AT = CH.findIndex(c => c[0] === window.CHART_ID);
const chartAt = k => CH[(AT + k + CH.length) % CH.length];
function stepChart(k) { location.href = window.chartHref(chartAt(k)[0]); }
for (const [id, k, word] of [['ch-prev', -1, 'Previous'], ['ch-next', 1, 'Next']]) { const b = $(id), name = `${word}: ${chartAt(k)[1]}`; b.title = name; b.setAttribute('aria-label', name); b.addEventListener('click', () => stepChart(k)); }

const viz = selected = new Viz(DEFS[window.CHART_ID], $('vz'));
viz.ctl = $('vz-ctl');
document.querySelector('.vz-frame').addEventListener('pointerdown', e => { if (!e.target.closest('.vz-foot, .vz-kb')) setEngaged(true); }, true);

const themeBtn = () => viz.theme();
const drawSide = open => { $('side-toggle').setAttribute('aria-expanded', String(open)); };
$('sm-menu').addEventListener('click', e => { const r = e.target.closest('.sm-row'); if (r?.dataset.href) location.href = r.dataset.href; });
$('sm-close').addEventListener('click', () => $('side-toggle').click());
$('side-toggle').addEventListener('click', () => { const open = $('side-wrap').classList.toggle('open'); try { localStorage.setItem('charts-menu', open ? 'open' : 'shut'); } catch {} AppShell.reflow(); drawSide(open); });
AppShell.lists([{ list: '#sm-menu', item: '.sm-row' }, { list: '#sm-results', item: '.sm-res', from: '#sm-q' }, { list: '.vkm', item: '.km-row:not(:disabled)', auto: () => !!KM.open }]);
AppShell.init({
  title: 'NYSgpt', themeRow: true, pageBite: '', storeKey: 'sketch-lucide-v2', root: '../../public/', kebabClick: true, onTheme: themeBtn,
  tileSelector: '.page-no-tiles', keyOf: x => x.dataset.k, itemKey: c => c.slug,
  get: k => { const c = window.NYSGPT?.cards?.find(x => x.slug === k); return c && { title: c.title, group: c.group || '', noun: c.kind, color: '#033882', icon: '', desc: c.desc }; },
  open: k => { location.href = `${window.HOME}#${k}`; }, tryApi: k => { location.href = `${window.HOME}#${k}`; },
  copy: t => navigator.clipboard.writeText(t), copyAlt: () => {}, search: () => $('sm-q'), refresh: () => {},
  shortcuts: [['Previous chart', '[', 'or', '←'], ['Next chart', ']', 'or', '→'], ['Give the arrow keys to the chart', 'Click'], ['Take them back', 'Esc'], ['Open the chart menu (after a click)', 'Enter'], ['3D: turn on or off', 'Space'], ['3D: zoom', '+', 'or', '−'], ['3D: first view', '0'], ['Search (the menu\'s quick search)', '/']],
});
{ const ht = document.querySelector('.hdr-title'); if (ht) { ht.setAttribute('role', 'button'); ht.tabIndex = 0; ht.setAttribute('aria-label', 'Open the menu'); ht.addEventListener('click', () => $('side-toggle').click()); ht.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('side-toggle').click(); } }); } }
$('sb-toggle').addEventListener('click', () => AppShell.togglePanel());
document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input, textarea')) { e.preventDefault(); if (!$('side-wrap').classList.contains('open')) $('side-toggle').click(); $('sm-q').focus(); } });
// quick search: the pages and the charts by name
$('sm-q').addEventListener('input', () => {
  const q = $('sm-q').value.trim().toLowerCase(), list = CH.map(([id, name]) => [window.chartHref(id), name]).filter(([, n]) => n.toLowerCase().includes(q));
  $('sm-menu').hidden = !!q; $('sm-results').hidden = !q; $('sm-x').hidden = !q; if ($('sm-k')) $('sm-k').hidden = !!q;
  $('sm-results').innerHTML = list.length ? `<p class="sm-rh">Charts</p>${list.map(([h, n]) => `<a class="sm-res" href="${h}"><b>${esc(n)}</b></a>`).join('')}` : '<p class="sm-none">No charts match.</p>';
});
$('sm-x').addEventListener('click', () => { $('sm-q').value = ''; $('sm-q').dispatchEvent(new Event('input')); $('sm-q').focus(); });
$('sidebar').insertAdjacentHTML('beforeend', AppShell.biteHtml('', 'side')); AppShell.fitBites();
document.addEventListener('click', e => { if (e.target.closest('[data-bx="side"]') && $('side-wrap').classList.contains('open')) $('side-toggle').click(); });
// the menu is open on the charts' pages until it is closed
{ let shut = false; try { shut = localStorage.getItem('charts-menu') === 'shut'; } catch {} const m = AppShell.kept?.().menu; if (m !== undefined) shut = !m; if (!shut) { const w = $('side-wrap'); w.style.transition = 'none'; w.classList.add('open'); w.offsetWidth; w.style.transition = ''; drawSide(true); } }
viz.drawControls();
viz.mount();
