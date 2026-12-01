/* LeftInsetPanel, RightInsetPanel, LeftPanelTab, RightPanelTab (2026-11-29): one definition, here. A page writes only
   <div class="ip ip-left open" data-side="left" data-title="Docs">…its content…</div>, or data-docs-nav for the docs list (parts/docs-nav.js).
   The LeftInsetPanel opens over the page like a sheet, so the page does not move; the RightInsetPanel pushes it. This file adds the PanelTab, the grip,
   the PanelHeader, the styles and the behavior. nsrgpt components/nsr/graph/InsetPanel.tsx and components/rail-toggle.tsx PAPER_TAB. */
(() => {
  document.head.insertAdjacentHTML('beforeend', `<style>  /* ── nsrgpt /graph's inset panels (components/nsr/graph/InsetPanel.tsx, rail-toggle.tsx PAPER_TAB), 2026-11-29: a panel on each side
     of the page, closed on load; its tab on the inner edge opens and closes it (22px wide, 30.25px on hover, as if pulling the panel);
     the grip on the same edge drags its width from 280 to 720px, double click for 284, arrow keys in 24px steps; 500ms open and close ── */
  #scroll:has(.ix) { overflow: hidden; padding: 0; }
  .ix { position: relative; display: flex; height: 100%; }
  .ix-main { flex: 1; min-width: 0; overflow-y: auto; }
  .ip { position: relative; flex-shrink: 0; width: 0; height: 100%; transition: width .5s ease-in-out; }
  .ip.open { width: var(--w, 284px); }
  .ip.drag { transition: none; }
  .ip-clip { display: flex; width: 100%; height: 100%; overflow: hidden; }
  .ip-left { position: absolute; inset: 0 auto 0 0; z-index: 25; }
  .ip-left.open { box-shadow: 8px 0 24px rgba(0,0,0,.12); }
  html.dark .ip-left.open { box-shadow: 8px 0 24px rgba(0,0,0,.6); }
  .ip-clip { justify-content: flex-end; }
  .ip-panel { display: flex; flex-direction: column; flex-shrink: 0; width: var(--w, 284px); height: 100%; min-height: 0; background: var(--paper); }
  .ip-left .ip-panel { border-right: 1px solid var(--paper-rule); }
  .ip-right .ip-panel { border-left: 1px solid var(--paper-rule); }
  .ip-head { display: flex; align-items: center; gap: 8px; padding: 12px; border-bottom: 1px solid var(--paper-rule); }
  .ip-head h2 { margin: 0; font-size: 14px; font-weight: 600; color: var(--paper-text); }
  .ip-head .sb-btn { margin: -8px -6px -8px auto; }   /* the header keeps its height */
  .ip-body { flex: 1; min-height: 0; overflow-y: auto; padding-bottom: 16px; }
  .ip-tab { position: absolute; top: 96px; z-index: 40; display: flex; align-items: center; justify-content: center; width: 30px; height: 32px; border: 1px solid var(--paper-rule); background: var(--paper); color: var(--paper-text); box-shadow: 0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1); transition: width .2s ease-out, color .2s ease-out; user-select: none; }
  .ip-tab:hover { width: 35px; background: var(--paper-quiet); }
  .ip-tab svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .ip-left .ip-tab { right: 0; translate: 100% 0; border-left: 0; border-radius: 0 10px 10px 0; }
  .ip-right .ip-tab { left: 0; translate: -100% 0; border-right: 0; border-radius: 10px 0 0 10px; }
  .ip-grip { position: absolute; top: 50%; z-index: 40; display: none; align-items: center; justify-content: center; width: 18px; height: 64px; translate: 0 -50%; cursor: col-resize; touch-action: none; outline: none; }
  .ip.open .ip-grip { display: flex; }
  .ip-left .ip-grip { right: 0; translate: 50% -50%; }
  .ip-right .ip-grip { left: 0; translate: -50% -50%; }
  .ip-grip span { width: 4px; height: 32px; border-radius: 999px; background: rgba(22,24,29,.5); transition: background-color .15s; }
  html.dark .ip-grip span { background: rgba(240,233,216,.55); }
  .ip-grip:hover span, .ip-grip:focus-visible span, .ip.drag .ip-grip span { background: #033882; }
</style>`);
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const build = () => document.querySelectorAll('.ip[data-side]:not([data-built])').forEach(ip => {
    ip.dataset.built = '';
    if ('docsNav' in ip.dataset) ip.innerHTML = window.DocsNav?.html() || '';
    const nodes = [...ip.childNodes], was = ip.dataset.side === 'left' ? window.AppShell?.kept?.().lip?.[ip.dataset.title] : undefined;
    if (was !== undefined) { ip.style.transition = 'none'; ip.classList.toggle('open', was); }
    ip.innerHTML = `<button type="button" class="ip-tab" aria-expanded="false"></button><div class="ip-grip" role="separator" aria-orientation="vertical" aria-label="Resize the panel" tabindex="0"><span></span></div>` +
      `<div class="ip-clip"><div class="ip-panel"><div class="ip-head"><h2>${esc(ip.dataset.title || '')}</h2></div><div class="ip-body thin-scrollbar"></div></div></div>`;
    ip.querySelector('.ip-body').append(...nodes);
    if ('docsNav' in ip.dataset) ip.querySelector('.ip-body').scrollTop = window.DocsNav?.scroll() || 0;
    if (was !== undefined) { ip.offsetWidth; ip.style.transition = ''; }

  const side = ip.dataset.side, key = 'api:inset-' + side + '-w', tab = ip.querySelector('.ip-tab'), grip = ip.querySelector('.ip-grip');
  const CHL = "<svg viewBox=\"0 0 24 24\"><path d=\"m15 18-6-6 6-6\"/></svg>", CHR = "<svg viewBox=\"0 0 24 24\"><path d=\"m9 18 6-6-6-6\"/></svg>";
  const clamp = v => Math.max(280, Math.min(v, 720, innerWidth - 480));
  const setW = v => ip.style.setProperty('--w', clamp(v) + 'px');
  const saved = +localStorage.getItem(key); if (saved >= 280 && saved <= 720) setW(saved);
  const draw = () => { const open = ip.classList.contains('open'); tab.innerHTML = (side === 'left') === open ? CHL : CHR; tab.setAttribute('aria-expanded', open); tab.setAttribute('aria-label', (open ? 'Close' : 'Open') + ' the ' + side + ' panel'); };
  tab.addEventListener('click', () => { const open = ip.classList.toggle('open'); draw(); if (side === 'left') window.AppShell?.keep?.({ lip: { ...window.AppShell.kept().lip, [ip.dataset.title]: open } }); });
  new MutationObserver(draw).observe(ip, { attributes: true, attributeFilter: ['class'] });
  const w = () => parseInt(getComputedStyle(ip).getPropertyValue('--w')) || 284;
  const save = () => localStorage.setItem(key, w());
  grip.addEventListener('pointerdown', e => { if (e.button !== 0) return; e.preventDefault(); grip.setPointerCapture(e.pointerId); ip.classList.add('drag'); document.body.style.cursor = 'col-resize'; });
  grip.addEventListener('pointermove', e => { if (!grip.hasPointerCapture(e.pointerId)) return; const r = ip.getBoundingClientRect(); setW(side === 'left' ? e.clientX - r.left : r.right - e.clientX); });
  const end = () => { if (!ip.classList.contains('drag')) return; ip.classList.remove('drag'); document.body.style.cursor = ''; save(); };
  grip.addEventListener('pointerup', end); grip.addEventListener('lostpointercapture', end);
  grip.addEventListener('dblclick', () => { setW(284); save(); });
  grip.addEventListener('keydown', e => { const grow = side === 'left' ? 'ArrowRight' : 'ArrowLeft', shrink = side === 'left' ? 'ArrowLeft' : 'ArrowRight'; if (e.key !== grow && e.key !== shrink) return; e.preventDefault(); setW(w() + (e.key === grow ? 24 : -24)); save(); });
  draw();

  });
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', build) : build();
  window.InsetPanels = { build };
})();
