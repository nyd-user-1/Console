/* The Lab's table and Preview, one component for two pages (2026-11-26): the Lab (lab.html) and the preview
   in the v3 detail panel. build() makes a table from the catalog and its real sample rows, fills the rest of the
   1,000-row sample with made-up rows, and adds the key columns; render() draws one field as a profile, chart or
   count table, at full size or as the 180px profile card. Data: parts/lab-catalog.js, parts/lab-samples/N.js (loaded when needed). */
(() => {
  const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmt = n => Number(n).toLocaleString('en-US');
  const short = n => { const a = Math.abs(n); return a >= 1e9 ? (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B' : a >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : a >= 1e4 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K' : Number.isInteger(n) ? fmt(n) : (+n.toPrecision(3)).toString(); };
  const slugify = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const snake = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  // seeded randomness, so a table's made-up rows are the same on every visit
  function hash(s) { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // states: code, FIPS, name
  const STATES = [['AK','02','Alaska'],['ME','23','Maine'],['VT','50','Vermont'],['NH','33','New Hampshire'],['WA','53','Washington'],['ID','16','Idaho'],['MT','30','Montana'],['ND','38','North Dakota'],['MN','27','Minnesota'],['IL','17','Illinois'],['WI','55','Wisconsin'],['MI','26','Michigan'],['NY','36','New York'],['RI','44','Rhode Island'],['MA','25','Massachusetts'],['OR','41','Oregon'],['NV','32','Nevada'],['WY','56','Wyoming'],['SD','46','South Dakota'],['IA','19','Iowa'],['IN','18','Indiana'],['OH','39','Ohio'],['PA','42','Pennsylvania'],['NJ','34','New Jersey'],['CT','09','Connecticut'],['CA','06','California'],['UT','49','Utah'],['CO','08','Colorado'],['NE','31','Nebraska'],['MO','29','Missouri'],['KY','21','Kentucky'],['WV','54','West Virginia'],['VA','51','Virginia'],['MD','24','Maryland'],['DE','10','Delaware'],['AZ','04','Arizona'],['NM','35','New Mexico'],['KS','20','Kansas'],['AR','05','Arkansas'],['TN','47','Tennessee'],['NC','37','North Carolina'],['SC','45','South Carolina'],['DC','11','District of Columbia'],['OK','40','Oklahoma'],['LA','22','Louisiana'],['MS','28','Mississippi'],['AL','01','Alabama'],['GA','13','Georgia'],['HI','15','Hawaii'],['TX','48','Texas'],['FL','12','Florida']];
  const ST = {}; STATES.forEach(s => { ST[s[0]] = s; ST[s[2].toUpperCase()] = s; });
  // the standard keys: the shared columns that let one table join another
  const KEY_NAMES = new Set(['state', 'state_code', 'state_fips', 'county', 'county_fips', 'fips', 'zip', 'zip_code', 'zipcode', 'year', 'fiscal_year', 'record_fiscal_year', 'record_date', 'cycle', 'ein', 'cik', 'company_id', 'npi', 'naics', 'bill_number', 'session', 'district', 'patent_id', 'nucid']);
  // each database's source (made up for the sketch; to be filled from the build)
  const SOURCES = { 'AI Chips and Data Centers': 'Epoch AI', 'AI Models and Benchmarks': 'Epoch AI', 'Open-Source AI Models': 'Hugging Face', 'Bills': 'Congress.gov and state legislatures', 'Votes': 'Congress.gov and state legislatures', 'Legislators and Committees': 'Congress.gov and state legislatures', 'New York Bills': 'New York State Legislature', 'New York State Budget': 'New York State Division of the Budget', 'Campaign Donations': 'FEC', 'Campaign Spending': 'FEC', 'Candidates and Committees': 'FEC', 'Lobbying': 'U.S. Senate Lobbying Disclosure', 'Political Organizations': 'IRS', 'Nonprofits': 'IRS', 'Employee Benefit Plans': 'U.S. Department of Labor', 'Federal Contracts': 'USAspending.gov', 'Federal Grants and Loans': 'USAspending.gov', 'Federal Budget and Accounts': 'U.S. Treasury', 'Federal Debt and Interest Rates': 'U.S. Treasury', 'Federal Trust Funds': 'U.S. Treasury', 'Electricity Demand': 'EIA', 'Electricity Prices': 'EIA', 'Power Generation and Fuel Mix': 'EIA', 'Power Plants and Utilities': 'EIA', 'Solar Energy': 'NREL', 'Health Care Prices': 'CMS', 'Health Care Providers': 'CMS', 'Health Insurance Plans and Networks': 'CMS', 'Child Care': 'NYS OCFS', 'Eligible Voters': 'U.S. Census Bureau', 'Election Results': 'State election offices', 'Nuclear Experiments': 'IAEA', 'Nuclear Reaction Data': 'NNDC', 'Nuclear Structure and Decay': 'NNDC', 'Nuclear Science Papers': 'NNDC', 'Research Papers': 'arXiv', 'Tariffs and Trade': 'USITC', 'U.S. Law': 'Office of the Law Revision Counsel', 'Vehicle Safety': 'NHTSA', 'Political Advertising': 'Google and Meta ad libraries', 'SEC Filings': 'SEC EDGAR', 'SEC Financial Statements': 'SEC EDGAR', 'SEC Fund Holdings': 'SEC EDGAR', 'SEC Insider Trading': 'SEC EDGAR', 'Data Commons': 'Data Commons', 'Financial Surveys': 'CFPB', 'Consumer Credit': 'CFPB', 'Mortgage Lending': 'CFPB', 'Code of Federal Regulations': 'eCFR (NARA)', 'Government Domains and Websites': 'CISA', 'Disasters and Flood Insurance': 'FEMA', 'Consumer Complaints': 'CFPB', 'Federal Register': 'Federal Register (NARA)', 'NIH Research Grants': 'NIH', 'Cybersecurity': 'CISA', 'Banks': 'FDIC', 'Utility Rate Database': 'OpenEI', 'Federal Jobs': 'USAJOBS (OPM)', 'FERC Forms and Filings': 'FERC', 'DOE Research': 'OSTI (DOE Office of Scientific and Technical Information)' };
  const sourceOf = d => SOURCES[d] || (/^Patent/.test(d) ? 'USPTO' : 'NYSgpt');
  // source logos (2026-11-27): agency seals from govblock's bucket, repo logos from nsrgpt and NYSgpt; a parent agency's seal where the source is one of its offices
  const LOGOS = { 'AI Chips and Data Centers': 'epoch.svg', 'AI Models and Benchmarks': 'epoch.svg', 'Open-Source AI Models': 'huggingface.svg', 'Bills': 'us-congress.avif', 'Votes': 'us-congress.avif', 'Legislators and Committees': 'us-congress.avif',
    'New York Bills': 'ny-flag.png', 'New York State Budget': 'ny-flag.png', 'Child Care': 'ny-flag.png', 'Campaign Donations': 'fec.avif', 'Campaign Spending': 'fec.avif', 'Candidates and Committees': 'fec.avif', 'Lobbying': 'us-senate.avif',
    'Political Organizations': 'treasury.avif', 'Nonprofits': 'treasury.avif', 'Employee Benefit Plans': 'dol.avif', 'Federal Contracts': 'treasury.avif', 'Federal Grants and Loans': 'treasury.avif', 'Federal Budget and Accounts': 'treasury.avif',
    'Federal Debt and Interest Rates': 'treasury.avif', 'Federal Trust Funds': 'treasury.avif', 'Electricity Demand': 'doe.avif', 'Electricity Prices': 'doe.avif', 'Power Generation and Fuel Mix': 'doe.avif', 'Power Plants and Utilities': 'doe.avif',
    'Solar Energy': 'google.svg', 'Health Care Prices': 'hhs.avif', 'Health Care Providers': 'hhs.avif', 'Health Insurance Plans and Networks': 'hhs.avif', 'Eligible Voters': 'commerce.avif', 'Nuclear Experiments': 'iaea-nds.png',
    'Nuclear Reaction Data': 'nndc.jpg', 'Nuclear Structure and Decay': 'nndc.jpg', 'Nuclear Science Papers': 'nndc.jpg', 'Research Papers': 'arxiv.png', 'Tariffs and Trade': 'usitc.avif', 'U.S. Law': 'us-house.avif', 'Vehicle Safety': 'dot.avif',
    'Political Advertising': 'google.svg', 'SEC Filings': 'sec.avif', 'SEC Financial Statements': 'sec.avif', 'SEC Fund Holdings': 'sec.avif', 'SEC Insider Trading': 'sec.avif', 'App Records': 'nysgpt.svg', 'Data Commons': 'datacommons.png', 'Financial Surveys': 'bureau-of-consumer-financial-protection.avif', 'Consumer Credit': 'bureau-of-consumer-financial-protection.avif', 'Mortgage Lending': 'bureau-of-consumer-financial-protection.avif', 'Code of Federal Regulations': 'national-archives-and-records-administration.avif', 'Government Domains and Websites': 'department-of-homeland-security.avif', 'Disasters and Flood Insurance': 'department-of-homeland-security.avif', 'Consumer Complaints': 'bureau-of-consumer-financial-protection.avif', 'Federal Register': 'national-archives-and-records-administration.avif', 'NIH Research Grants': 'hhs.avif', 'Cybersecurity': 'department-of-homeland-security.avif', 'Banks': 'federal-deposit-insurance-corporation.avif', 'Utility Rate Database': 'doe.avif', 'Federal Jobs': 'office-of-personnel-management.avif', 'FERC Forms and Filings': 'federal-energy-regulatory-commission.avif', 'DOE Research': 'doe.avif' };
  const logoOf = d => LOGOS[d] ? 'parts/logos/' + LOGOS[d] : /^Patent/.test(d) ? 'parts/logos/commerce.avif' : null;

  /* ── loading ── */
  const cat = () => window.LAB_CATALOG;
  const script = src => new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = () => res(); document.head.appendChild(s); });
  let catP;
  const loadCatalog = () => cat() ? Promise.resolve() : (catP ||= script('parts/lab-catalog.js'));
  const dbIndex = d => cat().dbs.indexOf(d);
  const loadSample = d => { const i = dbIndex(d); return i < 0 || window.LAB_SAMPLES?.[i] ? Promise.resolve() : script(`parts/lab-samples/${i}.js`); };
  const sampleOf = t => window.LAB_SAMPLES?.[dbIndex(t.d)]?.[t.t];
  function pickTable(db, name) {
    const ts = cat().tables.filter(t => t.d === db);
    return ts.find(t => t.t === name) || ts.sort((a, b) => (b.r || 0) - (a.r || 0))[0] || cat().tables.find(t => t.t === name) || cat().tables[0];
  }

  /* ── columns: their kind, and made-up values like the real ones ── */
  const NUMT = /int|double|numeric|real|float|decimal/i;
  function kindOf(f) {
    const v = f.vals.filter(x => x !== '' && x != null).map(String);
    if (/bool/i.test(f.type)) return 'bool';
    if (/date|timestamp/i.test(f.type) || (v.length && v.every(x => /^\d{4}-\d{2}-\d{2}/.test(x)))) return 'date';
    const numish = v.length && v.every(x => /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i.test(x.trim()));
    if (!(NUMT.test(f.type) && v.every(x => Number.isFinite(+x))) && !numish) return 'str';
    const n = v.map(Number);
    if (/(^id$|_id$|_seq$|^seq$|_nbr$|^row_order$|^src_line_nbr$)/.test(f.name)) { f.max = Math.max(0, ...n); return 'id'; }
    if (n.length && n.every(x => Number.isInteger(x) && x >= 1800 && x <= 2100)) return 'year';
    if (n.length && n.every(Number.isInteger) && new Set(n).size <= 12 && Math.max(...n) <= 31) return 'str';
    return 'num';
  }
  function synth(f, k, R) {
    const v = f.vals, pick = v.length ? v[Math.floor(R() * v.length)] : '';
    if (pick === '' || pick == null) return pick ?? '';
    switch (f.kind) {
      case 'id': return String((f.max || 0) + k + 1);
      case 'year': return String(Math.min(2026, +pick + Math.round((R() - .5) * 6)));
      case 'num': { const x = parseFloat(pick); if (!Number.isFinite(x)) return pick; const dec = (String(pick).split('.')[1] || '').length; const y = x * (0.55 + R() * 0.9); return dec ? y.toFixed(Math.min(dec, 4)) : String(Math.round(y)); }
      case 'date': { const s = String(pick), d = new Date(s.slice(0, 10) + 'T00:00:00Z'); if (isNaN(d)) return pick; d.setUTCDate(d.getUTCDate() + Math.round((R() - .5) * 720)); return d.toISOString().slice(0, 10) + s.slice(10); }
      case 'bool': return R() < .5 ? 'true' : 'false';
      default: return pick;
    }
  }
  // a column the sample leaves empty takes the same column from the database's other tables, then a known source
  // column (assignee_name: the patent owners table's organization names), then made-up values
  const BORROW = { assignee_name: ['Patent Owners and Inventors', 'disambig_assignee_organization'] };
  const POOLS = {
    company: ['Hudson Valley Semiconductor Corp.', 'Northwind Biotech Inc.', 'Albany Materials LLC', 'Empire Optics Co.', 'Lakeview Pharmaceuticals Inc.', 'Catskill Robotics Corp.', 'Mohawk Energy Systems LLC', 'Genesee Medical Devices Inc.', 'Adirondack Software Inc.', 'Finger Lakes Instruments Co.', 'Seneca Polymers Corp.', 'Saratoga Networks Inc.'],
    person: ['Maria Alvarez', 'James Chen', 'Priya Patel', 'Robert Johnson', 'Aisha Mohammed', 'David Kim', 'Sarah O’Connor', 'Luis Romero', 'Emily Nguyen', 'Michael Brown'],
    city: ['Albany', 'Buffalo', 'Rochester', 'Syracuse', 'Yonkers', 'New York', 'Ithaca', 'Utica', 'Schenectady', 'Binghamton'],
    country: ['US', 'CA', 'DE', 'JP', 'KR', 'CN', 'GB', 'FR'],
  };
  function madeUp(f) {
    const n = f.name, R = rng(hash(n));
    if (/(assignee|company|owner|organi[sz]ation|^org|employer|recipient|sponsor|vendor|firm|issuer|filer)/.test(n)) return POOLS.company;
    if (/(inventor|person|first_name|last_name|full_name|author|candidate|contact)/.test(n)) return POOLS.person;
    if (/city/.test(n)) return POOLS.city;
    if (/country/.test(n)) return POOLS.country;
    if (/state/.test(n)) return STATES.map(s => s[0]);
    if (/url|link|website/.test(n)) return Array.from({ length: 10 }, (_, i) => `https://example.org/${slugify(n)}/${i + 1}`);
    if (/email/.test(n)) return Array.from({ length: 10 }, (_, i) => `contact${i + 1}@example.org`);
    if (/bool/i.test(f.type)) return ['true', 'false'];
    if (/date|timestamp/i.test(f.type)) return Array.from({ length: 12 }, () => new Date(Date.UTC(2020, 0, 1) + R() * 6.9 * 365 * 864e5).toISOString().slice(0, 10));
    if (NUMT.test(f.type)) return Array.from({ length: 12 }, () => String(Math.round(1 + R() * 999)));
    const label = n.replace(/_/g, ' ').replace(/^\w/, c => c.toUpperCase());
    return Array.from({ length: 8 }, (_, i) => `${label} ${i + 1}`);
  }
  async function fillEmpty(t, F) {
    for (const f of F) {
      if (f.vals.some(v => v !== '' && v != null)) continue;
      const vals = [], take = (s, c) => { for (const v of Object.values(s || {})) { const k = v.c.indexOf(c); if (k >= 0) vals.push(...v.r.map(r => r[k]).filter(x => x !== '' && x != null)); if (vals.length > 60) break; } };
      take(window.LAB_SAMPLES?.[dbIndex(t.d)], f.name);
      if (!vals.length && BORROW[f.name]) { const [d, c] = BORROW[f.name]; await loadSample(d); take(window.LAB_SAMPLES?.[dbIndex(d)], c); }
      f.vals = vals.length ? vals : madeUp(f); f.filled = true;
    }
  }
  // the columns I add so a table joins others (made up for the sketch)
  function enrich(F, rows) {
    const add = (at, name, desc, fn) => {
      const f = { name, type: 'string', desc, src: 'added', kind: 'str' };
      F.splice(at + 1, 0, f); rows.forEach(r => r.splice(at + 1, 0, fn(r))); f.vals = rows.slice(0, 50).map(r => r[at + 1]);
    };
    const si = F.findIndex(f => /^(state|state_code|state_abbr|recipient_state|st)$/.test(f.name));
    if (si >= 0 && !F.some(f => f.name === 'state_fips') && rows.some(r => ST[String(r[si]).toUpperCase()]))
      add(si, 'state_fips', 'State FIPS code. Added so this table joins any table keyed by state.', r => ST[String(r[si]).toUpperCase()]?.[1] || '');
    const ci = F.findIndex(f => /^(county|county_name)$/.test(f.name));
    if (ci >= 0 && !F.some(f => f.name === 'county_fips')) {
      const s2 = F.findIndex(f => /^(state|state_code)$/.test(f.name));
      add(ci, 'county_fips', 'County FIPS code. Added so this table joins any table keyed by county.', r => r[ci] ? (ST[String(r[s2] ?? '').toUpperCase()]?.[1] || '36') + String(1 + hash(r[ci]) % 199).padStart(3, '0') : '');
    }
    const oi = F.findIndex(f => /(assignee|company|owner|recipient|employer|organization|sponsor)(_name)?$/.test(f.name));
    if (oi >= 0 && !F.some(f => f.name === 'company_id'))
      add(oi, 'company_id', 'Company number. Added so the same company matches across tables.', r => r[oi] ? 'C' + String(hash(String(r[oi]).toLowerCase()) % 1e7).padStart(7, '0') : '');
  }

  /* ── build: catalog fields + real sample rows + made-up rows to 1,000 (or all rows when a table has fewer) ── */
  async function build(db, name) {
    await loadCatalog();
    const T = pickTable(db, name);
    await loadSample(T.d);
    const smp = sampleOf(T);
    const F = T.f.slice(0, 300).map(([n, type, desc, ex]) => ({ name: n, type, desc, ex, src: 'table' }));
    let base;
    if (smp) { const idx = F.map(f => smp.c.indexOf(f.name)); base = smp.r.map(r => idx.map((k, j) => k >= 0 ? r[k] : F[j].ex)); }
    else base = [F.map(f => f.ex)];
    F.forEach((f, j) => { f.vals = base.map(r => r[j]); });
    await fillEmpty(T, F);
    F.forEach(f => { f.kind = kindOf(f); });
    const N = Math.min(1000, T.r || base.length || 1000), R = rng(hash(T.d + '/' + T.t)), rows = [];
    for (let i = 0; i < N; i++) rows.push(i < base.length ? base[i].map((v, j) => F[j].filled ? F[j].vals[Math.floor(R() * F[j].vals.length)] : v) : F.map(f => synth(f, i - base.length, R)));
    enrich(F, rows);
    return { T, F, rows, N };
  }
  const isNum = f => f.kind === 'num' || f.kind === 'id' || f.kind === 'year';
  const stateCol = m => m.F.findIndex((f, j) => /state/.test(f.name) && f.src !== 'added' && m.rows.slice(0, 200).some(r => ST[String(r[j]).toUpperCase()]));
  function counts(vals) { const c = new Map(); vals.forEach(v => { const k = v === '' || v == null ? '(empty)' : String(v); c.set(k, (c.get(k) || 0) + 1); }); return [...c].sort((a, b) => b[1] - a[1]); }
  // the field a small preview opens on: a measure, then a date, a year, then a value that repeats
  function bestField(m) {
    const first = m.F.slice(0, 16).map((f, j) => [f, j]);
    const hit = k => first.find(([f]) => f.kind === k);
    const rep = first.find(([f, j]) => f.kind === 'str' && new Set(m.rows.map(r => r[j])).size <= m.N * .5);
    return (hit('num') || hit('date') || hit('year') || rep || [null, 0])[1];
  }

  /* ── render ── marks: one hue (dark: the chart skill's dark series blue #3987e5; light: v3's ink), 2px gaps, 4px rounded
     data ends on the baseline; every mark has a hover tooltip */
  const THEMES = {
    dark: { mark: '#3987e5', axis: '#4a4b51', text: '#e6e6e8', muted: '#a1a1a8' },
    light: { mark: '#16181d', axis: '#c2c2c4', text: '#16181d', muted: 'rgba(22,24,29,.58)' },
    terminal: { mark: '#00ff41', axis: '#333333', text: '#f4f4f4', muted: '#8f8f8f' },
    lab: { mark: '#2a78d6', axis: '#c2c2c4', text: '#16181d', muted: 'rgba(22,24,29,.58)' },
  };
  const topPath = (x, y, w, h, r = 4) => { r = Math.min(r, w / 2, h); return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`; };
  const endPath = (x, y, w, h, r = 4) => { r = Math.min(r, h / 2, w); return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`; };
  function render(el, m, { view = 'chart', sel = 0, theme = 'dark' } = {}) {
    const th = THEMES[theme], f = m.F[sel], W = el.clientWidth || 180, H = el.clientHeight || 180, mini = W < 260, N = m.N;
    el.classList.toggle('lp-mini', mini);
    if (!f) { el.innerHTML = ''; return; }
    const vals = m.rows.map(r => r[sel]), filled = vals.filter(v => v !== '' && v != null);
    const head = (ff, sub) => `<div class="lp-head"><b>${esc(ff.name)}</b>${mini ? '' : `<span>${sub}</span>`}</div>`;
    const empty = (msg, sub = '') => { el.innerHTML = head(f, sub) + `<div class="lp-empty">${msg}</div>`; };
    const svg = body => `<svg class="lp-plot" width="${W}" height="${H}">${body}</svg>`;
    const label = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="${th.muted}">${esc(t)}</text>`;
    if (view === 'profile') {
      const n = filled.map(Number).filter(Number.isFinite), top = counts(vals)[0];
      // the 180px card: short labels, the rows spread to fill the card
      const ms = [['Type', f.type], ['Rows', fmt(N)], ['Empty', `${Math.round((N - filled.length) / N * 100)}%`], ['Distinct', fmt(new Set(filled.map(String)).size)]];
      if (isNum(f) && n.length) { const s = [...n].sort((a, b) => a - b); ms.push(['Min', short(s[0])], ['Median', short(s[Math.floor(s.length / 2)])], ['Max', short(s[s.length - 1])]); }
      if (f.kind === 'date' && filled.length) { const s = filled.map(String).sort(); ms.push(['Earliest', s[0].slice(0, 10)], ['Latest', s[s.length - 1].slice(0, 10)]); }
      if (top) ms.push(['Most common', top[0]]);
      if (f.kind === 'str') ms.push(['Longest', `${Math.max(0, ...filled.map(v => String(v).length))} chars`]);
      const fs = Math.min(13.5, Math.max(11, (H - 48) / ms.length * .62));
      el.innerHTML = head(f, '') + `<dl class="lp-prof lp-fill" style="grid-template-rows:repeat(${ms.length},1fr);font-size:${fs}px">${ms.map(([a, b]) => `<dt>${a}</dt><dd title="${esc(b)}" style="font-size:${fs}px">${esc(b)}</dd>`).join('')}</dl>`;
      return;
    }
    if (view === 'table') {
      const c = counts(vals);
      el.innerHTML = head(f, `${fmt(c.length)} distinct values in the sample`) + `<div class="lp-scroll"><table class="lp-freq">${c.slice(0, mini ? 8 : 60).map(([v, k]) => `<tr><td title="${esc(v)}">${esc(v)}</td><td class="c">${fmt(k)}</td>${mini ? '' : `<td class="s">${(k / N * 100).toFixed(1)}%</td>`}</tr>`).join('')}</table></div>`;
      return;
    }
    // chart
    const L = mini ? 12 : 44, Rt = mini ? 12 : 18, Tp = mini ? 34 : 76, B = mini ? 14 : 40, pw = W - L - Rt, ph = H - Tp - B;
    const vbars = (bins, labels, sub) => {
      const max = Math.max(1, ...bins.map(b => b[1])), bw = pw / bins.length, gap = bw > 4 ? 2 : 1;
      const bars = bins.map(([tip, n], i) => { const h = n / max * ph, x = L + i * bw; return `<g data-t="${esc(tip)}" data-v="${fmt(n)} rows"><rect x="${x}" y="${Tp}" width="${bw}" height="${ph}" fill="transparent"/>${n ? `<path d="${topPath(x + gap / 2, Tp + ph - h, Math.max(1, bw - gap), h, mini ? 2 : 4)}" fill="${th.mark}"/>` : ''}</g>`; }).join('');
      const yt = mini ? '' : [0, Math.round(max / 2), max].map(v => label(L - 8, Tp + ph - v / max * ph + 4, short(v), 'end')).join('');
      el.innerHTML = head(f, sub) + svg(`<line x1="${L}" x2="${W - Rt}" y1="${Tp + ph}" y2="${Tp + ph}" stroke="${th.axis}"/>${yt}${bars}${mini ? '' : labels.map(([i, t, a]) => label(L + i * bw, Tp + ph + 18, t, a)).join('')}`);
    };
    if (isNum(f) && f.kind !== 'id') {
      const n = filled.map(Number).filter(Number.isFinite); if (!n.length) return empty('No numbers to chart in this sample.');
      if (f.kind === 'year') { const c = counts(n).sort((a, b) => a[0] - b[0]); return vbars(c, [[0, c[0][0], 'start'], [c.length, c[c.length - 1][0], 'end']], `Rows by year · ${fmt(n.length)} rows`); }
      let lo = Math.min(...n), hi = Math.max(...n); if (lo === hi) hi = lo + 1;
      const k = mini ? 14 : 18, w = (hi - lo) / k, bins = Array.from({ length: k }, (_, i) => [`${short(lo + i * w)} – ${short(lo + (i + 1) * w)}`, 0]);
      n.forEach(x => { bins[Math.min(k - 1, Math.floor((x - lo) / w))][1]++; });
      return vbars(bins, [[0, short(lo), 'start'], [k / 2, short(lo + (hi - lo) / 2)], [k, short(hi), 'end']], `Distribution · ${fmt(n.length)} rows`);
    }
    if (f.kind === 'date') {
      const ds = filled.map(v => String(v).slice(0, 10)).filter(v => /^\d{4}-\d{2}/.test(v)).sort(); if (!ds.length) return empty('No dates to chart in this sample.');
      const byYear = +ds[ds.length - 1].slice(0, 4) - +ds[0].slice(0, 4) >= 2, key = d => byYear ? d.slice(0, 4) : d.slice(0, 7);
      const c = counts(ds.map(key)).sort((a, b) => a[0].localeCompare(b[0]));
      return vbars(c, [[0, c[0][0], 'start'], [c.length, c[c.length - 1][0], 'end']], `Rows by ${byYear ? 'year' : 'month'} · ${fmt(ds.length)} rows`);
    }
    const c = counts(vals), distinct = c.length;
    if (f.kind === 'id' || distinct > N * .9) return empty(mini ? 'Every value is different' : 'Nearly every value in the sample is different, so there is nothing to chart. Try Profile, or pick another field.', `${fmt(distinct)} distinct values`);
    const keep = mini ? 7 : 10, top = c.slice(0, keep), rest = c.slice(keep).reduce((a, b) => a + b[1], 0); if (rest) top.push([`Other (${fmt(distinct - keep)} values)`, rest]);
    const lw = mini ? 0 : Math.min(128, Math.max(24, Math.max(...top.map(t => Math.min(18, t[0].length))) * 7.4 + 12)), rowH = mini ? Math.min(15, (ph + B - 8) / top.length) : (H - Tp - 18) / top.length, bh = mini ? Math.min(18, rowH - 4) : Math.min(30, rowH * .62), max = Math.max(...top.map(t => t[1])), x0 = (mini ? 12 : 16) + lw, bwMax = W - x0 - (mini ? 12 : 54);
    const bars = top.map(([v, n], i) => { const y = Tp + i * rowH, w = Math.max(2, n / max * bwMax), lab = v.length > 18 ? v.slice(0, 17) + '…' : v;
      return `<g data-t="${esc(v)}" data-v="${fmt(n)} rows · ${(n / N * 100).toFixed(1)}%"><rect x="${mini ? 0 : 12}" y="${y - 2}" width="${W - (mini ? 0 : 24)}" height="${rowH}" fill="transparent"/>${mini ? '' : `<text x="16" y="${y + bh / 2 + 4}" font-family="DM Sans, sans-serif" font-size="12.5" fill="${th.text}">${esc(lab)}</text>`}<path d="${endPath(x0, y, w, bh, mini ? 2 : 4)}" fill="${th.mark}"/>${i === 0 && !mini ? `<text x="${x0 + w + 8}" y="${y + bh / 2 + 4}" font-family="JetBrains Mono, monospace" font-size="11" fill="${th.muted}">${fmt(n)}</text>` : ''}</g>`; }).join('');
    el.innerHTML = head(f, `Most common values · ${fmt(distinct)} distinct`) + svg(`<line x1="${x0}" x2="${x0}" y1="${Tp - 4}" y2="${Tp + top.length * rowH - 4}" stroke="${th.axis}"/>${bars}`);
  }
  // one tooltip, for every mark and tile under el
  let tip;
  function tips(el) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'lp-tip'; document.body.appendChild(tip); }
    el.addEventListener('mousemove', e => { const g = e.target.closest('[data-t]'); if (!g) return tip.classList.remove('on'); tip.innerHTML = `${esc(g.dataset.t)}<br><span>${esc(g.dataset.v)}</span>`; tip.style.left = (e.clientX + 14) + 'px'; tip.style.top = (e.clientY + 14) + 'px'; tip.classList.add('on'); });
    el.addEventListener('mouseleave', () => tip.classList.remove('on'));
  }
  // the preview's own styles; each page sets the --lp-* colors
  const css = document.createElement('style');
  css.textContent = `
    .lp-head { position: absolute; top: 14px; left: 16px; right: 16px; z-index: 2; pointer-events: none; }
    .lp-head b { display: block; overflow: hidden; font: 500 14px/20px "JetBrains Mono", monospace; color: var(--lp-text); white-space: nowrap; text-overflow: ellipsis; }
    .lp-head span { display: block; overflow: hidden; font-size: 12.5px; line-height: 18px; color: var(--lp-muted); white-space: nowrap; text-overflow: ellipsis; }
    .lp-plot { position: absolute; inset: 0; }
    .lp-empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 48px; font-size: 14px; color: var(--lp-muted); text-align: center; }
    .lp-scroll { position: absolute; inset: 64px 12px 12px; overflow: auto; scrollbar-width: thin; }
    .lp-scroll.lp-below { top: 84px; }
    .lp-prof { display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; margin: 0; padding: 4px 4px 0; font-size: 13.5px; }
    .lp-prof dt { color: var(--lp-muted); }
    .lp-prof dd { margin: 0; overflow: hidden; font: 13px "JetBrains Mono", monospace; color: var(--lp-text); text-align: right; white-space: nowrap; text-overflow: ellipsis; }
    .lp-freq { width: 100%; border-collapse: collapse; font: 12.5px "JetBrains Mono", monospace; color: var(--lp-text); }
    .lp-freq td { padding: 4px; border-bottom: 1px solid var(--lp-line); }
    .lp-freq td:first-child { max-width: 220px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
    .lp-freq td.c { width: 1%; text-align: right; white-space: nowrap; }
    .lp-freq td.s { width: 1%; padding-left: 10px; color: var(--lp-faint); text-align: right; white-space: nowrap; }
    .lp-mini .lp-head { top: 10px; left: 12px; right: 12px; }
    .lp-mini .lp-head b { font-size: 11px; line-height: 16px; }
    .lp-mini .lp-empty { padding: 24px; font-size: 11.5px; }
    .lp-mini .lp-scroll { inset: 34px 12px 8px; overflow: hidden; }
    .lp-fill { position: absolute; inset: 36px 12px 12px; align-items: center; gap: 0 10px; padding: 0; line-height: 1.2; }
    .lp-mini .lp-freq { font-size: 10.5px; }
    .lp-mini .lp-freq td { padding: 2px 4px; }
    .lp-tip { position: fixed; z-index: 300; padding: 6px 9px; border: 1px solid var(--lp-tip-line, transparent); border-radius: 6px; background: var(--lp-tip-bg); font: 12px/1.45 "JetBrains Mono", monospace; color: var(--lp-tip-text, #fff); pointer-events: none; opacity: 0; transition: opacity .1s; }
    .lp-tip.on { opacity: 1; }
    .lp-tip span { opacity: .7; }`;
  document.head.appendChild(css);

  /* ── Wikidata keys: the property behind a standard key column (checked on wikidata.org 2026-11-28); two tables whose columns share a property can join, even across databases ── */
  const WIKIDATA = [
    [/^(state_fips|statefp|state_fips_code|st_fips)$/, 'P5087', 'FIPS state code'], [/^(state_code|state_abbr|stusps|state_cd|state_postal)$/, 'P5086', 'state code'],
    [/^(county_fips|countyfp|county_fips_code|fips)$/, 'P882', 'FIPS county code'], [/^(zip|zip_code|zipcode|zip5|postal_code)$/, 'P281', 'postal code'],
    [/^(cik|cik_number|sec_cik)$/, 'P5531', 'SEC Central Index Key'], [/^(ein|irs_ein|employer_id_number)$/, 'P1297', 'IRS EIN'],
    [/^(npi|npi_number)$/, 'P9450', 'National Provider Identifier'], [/^(naics|naics_code)$/, 'P3224', 'NAICS code'],
    [/^(uei|recipient_uei|sam_uei|uei_sam)$/, 'P9955', 'SAM ID'], [/^(duns|duns_number|recipient_duns)$/, 'P2771', 'D-U-N-S number'],
    [/^doi$/, 'P356', 'DOI'], [/^orcid$/, 'P496', 'ORCID iD'], [/^(ror|ror_id)$/, 'P6782', 'ROR ID'], [/^(issn|journal_issn)$/, 'P236', 'ISSN'],
    [/^lei$/, 'P1278', 'Legal Entity Identifier'], [/^(ticker|ticker_symbol)$/, 'P249', 'ticker symbol'], [/^(bioguide|bioguide_id)$/, 'P1157', 'US Congress Bio ID'],
    [/^(cand_id|candidate_id|fec_id|cmte_id|committee_id)$/, 'P1839', 'FEC ID'], [/^(eia_plant_id|plant_id|plant_code|orispl_code)$/, 'P10682', 'EIA plant ID'],
    [/^(eiaid|eia_id|utility_id|utility_id_eia)$/, 'P10712', 'EIA utility ID'], [/^(iso2|iso_alpha2|country_iso2)$/, 'P297', 'ISO country code'], [/^(iso3|iso_alpha3|country_iso3)$/, 'P298', 'ISO 3-letter country code'],
  ];
  const wikidataOf = n => { const k = String(n).toLowerCase(), m = WIKIDATA.find(([re]) => re.test(k)); return m ? { pid: m[1], label: m[2] } : null; };
  /* ── linked values: a value that names one of our sources (or another name for it) or a U.S. state points to its Wikipedia entry (parts/nysgpt-about.js) ── */
  let ENT = null;
  function entityOf(v) {
    const A = window.NYS_ABOUT; if (!A) return null;
    if (!ENT) {
      ENT = new Map();
      Object.entries(A.entities || {}).forEach(([k, e]) => [k, e.title, ...((e.wme && e.wme.aka) || [])].forEach(n => { if (n && n.length > 3) ENT.set(n.toLowerCase(), { kind: 'source', key: k }); }));
      Object.keys(A.places || {}).forEach(k => ENT.set(k.toLowerCase(), { kind: 'place', key: k }));
    }
    const s = String(v ?? '').trim().toLowerCase();
    return s.length > 3 && s.length < 90 ? ENT.get(s) || null : null;
  }
  function entityCard(x) {
    const A = window.NYS_ABOUT || {};
    if (x.kind === 'place') { const p = A.places[x.key]; return p && { title: p.title, text: p.abstract, img: p.img, url: p.url }; }
    const e = A.entities[x.key]; if (!e) return null;
    return { title: e.title, text: (e.wme && e.wme.abstract || (e.dbp && (e.dbp.facts.find(f => f[0] === 'Description') || [])[1]) || '').slice(0, 320), img: (e.wme && e.wme.img) || (e.dbp && e.dbp.thumb), url: (e.wme && e.wme.url) || (e.dbp && e.dbp.uri) };
  }

  window.LabCore = { wikidataOf, entityOf, entityCard, esc, fmt, short, slugify, snake, hash, rng, STATES, ST, KEY_NAMES, sourceOf, logoOf, loadCatalog, loadSample, sampleOf, pickTable, kindOf, synth, build, isNum, stateCol, counts, bestField, render, tips };
})();
