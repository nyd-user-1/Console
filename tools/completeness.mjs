#!/usr/bin/env node
/* Completeness pass (brief 95, 2026-12-03).
   For each source endpoint that was loaded into a table, ask the source's own API for its total with the smallest request
   (page size 1), and set it beside the table's row count from the holdings file (counted 16 November 2026).
   Writes parts/completeness-data.js (window.COMPLETENESS, window.COMPLETENESS_PLANNED) and parts/coverage-data.js (window.API_COVERAGE).

   Run, with keys passed only as environment variables (never printed, never written):
     node tools/with-keys.mjs ~/Code/NYSgpt/.env.local -- node tools/completeness.mjs
   Options: --reuse   rebuild the files from the totals already in parts/completeness-data.js, making no requests
            --only=<text>  ask again only for entries whose id contains <text>; the rest are reused

   Politeness: one GET at a time, a second apart, a plain User-Agent. Read-only GET requests to public APIs only. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CONSOLE = path.dirname(HERE);
const NYS = process.env.NYSGPT_DIR || path.join(os.homedir(), 'Code/NYSgpt');
const HOLDINGS = path.join(NYS, 'docs/reports/2026-11-14-data-holdings/data/holdings-tables.csv');
const APIMAP = path.join(NYS, 'docs/sketches/apimap');
const TOPICS = process.env.CATALOG_TOPICS || path.join(os.homedir(), 'Downloads/NYSgpt-catalog-2026-11-12/catalog-topics.js');
const OUT = path.join(CONSOLE, 'parts/completeness-data.js');
const OUT_COV = path.join(CONSOLE, 'parts/coverage-data.js');
const HELD_AS_OF = '2026-11-16';
const UA = 'completeness-check/1.0';
const REUSE = process.argv.includes('--reuse');
const ONLY = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);

/* keys: an api.data.gov key serves Congress.gov, GovInfo, Regulations.gov, OpenFEC and the Federal Audit Clearinghouse */
const DG = process.env.API_DATA_GOV_KEY || process.env.CONGRESS_API_KEY || process.env.OPENEI_API_KEY || '';
const SECRETS = [DG, process.env.FERC_API_KEY, process.env.USAJOBS_API_KEY, process.env.DATACOMMONS_API_KEY, process.env.EIA_API_KEY,
  process.env.FEC_API_KEY, process.env.CENSUS_API_KEY, process.env.USPTO_ODP_API_KEY, process.env.NY_OPENLEG_API_KEY].filter(Boolean);
const scrub = s => SECRETS.reduce((t, k) => t.split(k).join('DEMO_KEY').split(encodeURIComponent(k)).join('DEMO_KEY'), String(s));

/* ── inputs ── */
function csv(s) {
  const rows = []; let r = [], f = '', q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f); rows.push(r); r = []; f = ''; } else if (c !== '\r') f += c;
  }
  if (f || r.length) { r.push(f); rows.push(r); }
  const h = rows.shift();
  return rows.map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? ''])));
}
const HOLD = new Map(csv(fs.readFileSync(HOLDINGS, 'utf8')).filter(t => t.kind === 'table').map(t => [`${t.database}.${t.table}`, t]));
const loadWin = (file, name) => { const w = {}; vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: w }); return w[name]; };
const LAB = loadWin(path.join(CONSOLE, 'parts/lab-catalog.js'), 'LAB_CATALOG').tables;
const TOP = fs.existsSync(TOPICS) ? loadWin(TOPICS, 'CATALOG_DATA') : [];
const REG = JSON.parse(fs.readFileSync(path.join(APIMAP, 'registry.json'), 'utf8')).apis;
const IDX = JSON.parse(fs.readFileSync(path.join(APIMAP, 'index.json'), 'utf8'));
const prev = (() => { try { return new Map(loadWin(OUT, 'COMPLETENESS').map(e => [e.id, e])); } catch { return new Map(); } })();

/* ── requests ── */
const sleep = ms => new Promise(r => setTimeout(r, ms));
const cache = new Map();
let calls = 0;
async function get(url, headers = {}) {
  if (cache.has(url)) return cache.get(url);
  for (let tries = 0; tries < 2; tries++) {
    await sleep(calls++ ? 1000 : 0);
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json', ...headers } });
      const text = await r.text();
      let json = null; try { json = JSON.parse(text); } catch {}
      const out = { status: r.status, json, headers: r.headers, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') };
      if (r.status === 429 && !tries) { await sleep(5000); continue; }
      cache.set(url, out); return out;
    } catch (e) { if (tries) return { status: 0, json: null, headers: new Headers(), at: new Date().toISOString().replace(/\.\d+Z$/, 'Z'), error: e.message }; await sleep(5000); }
  }
}
const dig = (o, p) => p.split('.').reduce((v, k) => v == null ? v : v[k], o);
const num = v => v == null || v === '' ? null : Number(v);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

/* ── the targets: each a list endpoint whose records are what a table holds ── */
const T = [];
const add = o => T.push(o);
const K = '{KEY}';   // the api.data.gov key's place in a URL

// Congress.gov API: bills by congress, laws by congress
add({ source: 'Congress.gov', api: 'legislative-branch-congress-gov-api', endpoint: '/v3/bill/{congress}', table: 'govblock_legislative.congress_bill_status', what: 'Bills, 108th to 119th Congress',
  key: 'dg', total_field: 'pagination.count', by: { label: 'Congress', values: range(108, 119), name: ord, url: c => `https://api.congress.gov/v3/bill/${c}?limit=1&format=json&api_key=${K}` } });
add({ source: 'Congress.gov', api: 'legislative-branch-congress-gov-api', endpoint: '/v3/law/{congress}', table: 'govblock_legislative.congress_laws', what: 'Public and private laws, 113th to 119th Congress',
  key: 'dg', total_field: 'pagination.count', by: { label: 'Congress', values: range(113, 119), name: ord, url: c => `https://api.congress.gov/v3/law/${c}?limit=1&format=json&api_key=${K}` } });
// GovInfo: collection counts (one request lists every collection), and bill status by congress
const GI = `https://api.govinfo.gov/collections?api_key=${K}`;
const giTotal = (code, f) => j => (j?.collections || []).find(c => c.collectionCode === code)?.[f];
add({ source: 'GovInfo', api: 'govinfo', endpoint: '/collections/BILLSTATUS', table: 'govblock_legislative.congress_bill_status', what: 'Bill status files, 108th to 119th Congress',
  key: 'dg', total_field: 'count', by: { label: 'Congress', values: range(108, 119), name: ord, url: c => `https://api.govinfo.gov/collections/BILLSTATUS/1990-01-01T00:00:00Z?pageSize=1&offsetMark=*&congress=${c}&api_key=${K}` } });
add({ source: 'GovInfo', api: 'govinfo', endpoint: '/collections', table: 'govblock_legislative.congress_record', what: 'Congressional Record, daily edition',
  key: 'dg', url: GI, total: giTotal('CREC', 'granuleCount'), total_field: 'collections[CREC].granuleCount' });
add({ source: 'GovInfo', api: 'govinfo', endpoint: '/collections', table: 'govblock_legislative.congress_statutes_at_large', what: 'Statutes at Large',
  key: 'dg', url: GI, total: giTotal('STATUTE', 'granuleCount'), total_field: 'collections[STATUTE].granuleCount',
  unit_note: 'GovInfo counts every granule in the Statutes at Large; my table holds one row per law, or one per volume where laws are not marked.' });
add({ source: 'GovInfo', api: 'govinfo', endpoint: '/collections', table: 'govblock_legislative.congress_bill_summaries', what: 'Bill summaries, 113th to 119th Congress',
  key: 'dg', url: GI, total: giTotal('BILLSUM', 'packageCount'), total_field: 'collections[BILLSUM].packageCount',
  unit_note: 'GovInfo counts summary packages; my table holds one row per summary.' });
add({ source: 'GovInfo', api: 'govinfo', endpoint: '/collections', table: 'govblock_regulations.cfr_annual_sections', what: 'Code of Federal Regulations, annual editions',
  key: 'dg', url: GI, total: giTotal('CFR', 'granuleCount'), total_field: 'collections[CFR].granuleCount',
  unit_note: 'GovInfo counts granules across every annual edition; my table holds one row per section.' });
// New York State Senate, Open Legislation API: needs a key
for (const [ep, t, w] of [['/api/3/members/{sessionYear}', 'legislators', 'Members by session'], ['/api/3/agendas/{year}', 'bill_agendas', 'Committee agendas'], ['/api/3/calendars/{year}', 'bill_calendars', 'Floor calendars']])
  add({ source: 'New York State Senate', api: 'ny-senate-open-legislation', endpoint: ep, table: `govblock_legislative.${t}`, what: w, host: 'https://legislation.nysenate.gov',
    need: 'NY_OPENLEG_API_KEY', reason: 'Needs an Open Legislation API key, which I do not have.' });
// Lobbying Disclosure (Senate and House): filings by year
add({ source: 'Lobbying Disclosure', api: 'legislative-branch-lobbying-disclosure-api', endpoint: '/api/v1/filings/', table: 'govblock_money.lobbying_filings', what: 'Lobbying filings, 2023 to 2026',
  total_field: 'count', by: { label: 'Year', values: range(2023, 2026), url: y => `https://lda.gov/api/v1/filings/?page_size=1&filing_year=${y}` } });
// Federal Register: documents by year (the list's count stops at 10,000; the yearly facet counts every document)
add({ source: 'Federal Register', api: 'national-archives-and-records-administration-federal-register-api-2', endpoint: '/api/v1/documents/facets/yearly', table: 'govblock_regulations.federal_register_documents', what: 'Documents, 1994 to date',
  url: 'https://www.federalregister.gov/api/v1/documents/facets/yearly', total_field: 'sum of {year}.count', facets: true });
// Regulations.gov
for (const [ep, t, w] of [['documents', 'regulations_gov_documents', 'Documents'], ['dockets', 'regulations_gov_dockets', 'Dockets'], ['comments', 'regulations_gov_comments', 'Comments']])
  add({ source: 'Regulations.gov', api: 'regulations-gov', endpoint: `/v4/${ep}`, table: `govblock_regulations.${t}`, what: w, key: 'dg',
    url: `https://api.regulations.gov/v4/${ep}?page[size]=5&api_key=${K}`, total_field: 'meta.totalElements' });
// Treasury Fiscal Data: every dataset endpoint whose name is a table's name
{
  const fd = REG.find(a => a.id === 'department-of-the-treasury-fiscal-data-api');
  for (const e of fd.endpoints.filter(e => e.method === 'GET')) {
    const t = `govblock_treasury.${e.path.split('/').filter(Boolean).pop()}`;
    if (HOLD.has(t)) add({ source: 'Treasury Fiscal Data', api: fd.id, endpoint: e.path, table: t, url: `${fd.base_url}${e.path}?page[size]=1`, total_field: 'meta.total-count' });
  }
}
// FDIC BankFind
for (const [ep, t, w] of [['institutions', 'fdic_institutions', 'Institutions'], ['financials', 'fdic_financials', 'Quarterly financials']])
  add({ source: 'FDIC BankFind', api: 'federal-deposit-insurance-corporation-bankfind-suite-api', endpoint: `/banks/${ep}`, table: `govblock_finance.${t}`, what: w,
    url: `https://api.fdic.gov/banks/${ep}?limit=1&fields=CERT`, total_field: 'meta.total' });
// OSTI
add({ source: 'OSTI', api: 'department-of-energy-osti-gov-api', endpoint: '/api/v1/records', table: 'govblock_research.osti_records', what: 'Research records',
  url: 'https://www.osti.gov/api/v1/records?rows=1', header: 'x-total-count', total_field: 'X-Total-Count (header)' });
// OpenFEC
for (const [ep, t, w] of [['candidates', 'candidates', 'Candidates'], ['committees', 'committees', 'Committees']])
  add({ source: 'OpenFEC', api: 'federal-election-commission-openfec-api', endpoint: `/v1/${ep}/`, table: `govblock_fec.${t}`, what: w, key: 'dg',
    url: `https://api.open.fec.gov/v1/${ep}/?per_page=1&api_key=${K}`, total_field: 'pagination.count',
    unit_note: `The source counts each ${ep.slice(0, -1)} once; my table holds one row per ${ep.slice(0, -1)} in each two-year file.` });
// NIH RePORTER: a total only in answer to a POST search
add({ source: 'NIH RePORTER', api: 'department-of-health-and-human-services-nih-reporter-api', endpoint: '/v2/projects/search', table: 'govblock_grants.nih_projects', what: 'Projects', host: 'https://api.reporter.nih.gov',
  reason: 'The source states its total only in answer to a POST search; this pass makes GET requests only.' });
// openFDA: fda_<category>_<endpoint> holds /<category>/<endpoint>.json
for (const p of ['animalandveterinary/event', 'cosmetic/event', 'device/510k', 'device/classification', 'device/covid19serology', 'device/enforcement', 'device/event', 'device/pma', 'device/recall',
  'device/registrationlisting', 'device/udi', 'drug/drugsfda', 'drug/enforcement', 'drug/event', 'drug/label', 'drug/ndc', 'drug/shortages', 'food/enforcement', 'food/event',
  'other/historicaldocument', 'other/nsde', 'other/substance', 'other/unii', 'tobacco/problem', 'transparency/crl']) {
  const t = `govblock_health.fda_${p.replace('/', '_')}`;
  if (HOLD.has(t)) add({ source: 'openFDA', api: 'openfda', endpoint: `/${p}.json`, table: t, url: `https://api.fda.gov/${p}.json?limit=1`, total_field: 'meta.results.total' });
}
// ClinicalTrials.gov, PubMed
add({ source: 'ClinicalTrials.gov', api: 'clinicaltrials-gov', endpoint: '/api/v2/studies', table: 'govblock_health.ct_studies', what: 'Studies',
  url: 'https://clinicaltrials.gov/api/v2/studies?pageSize=1&countTotal=true&fields=NCTId', total_field: 'totalCount' });
add({ source: 'PubMed', api: 'pubmed-eutils', endpoint: '/entrez/eutils/esearch.fcgi', table: 'govblock_health.pubmed_articles', what: 'Articles',
  url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=all[sb]&retmax=0&retmode=json', total_field: 'esearchresult.count' });
// OpenAlex
for (const e of ['works', 'authors', 'sources', 'institutions', 'funders', 'publishers', 'topics', 'concepts', 'keywords', 'subfields', 'fields', 'domains'])
  add({ source: 'OpenAlex', api: 'openalex', endpoint: `/${e}`, table: `govblock_scholarly.openalex_${e}`, url: `https://api.openalex.org/${e}?per_page=1&select=id`, total_field: 'meta.count' });
// Federal Audit Clearinghouse: the count is in the Content-Range header when asked for
for (const e of ['general', 'federal_awards', 'findings', 'findings_text', 'corrective_action_plans', 'passthrough', 'secondary_auditors', 'additional_eins', 'additional_ueis', 'resubmission'])
  add({ source: 'Federal Audit Clearinghouse', api: 'fac-gov', endpoint: `/${e}`, table: `govblock_executive.fac_${e}`, key: 'dg-header',
    url: `https://api.fac.gov/${e}?limit=1`, headers: { Prefer: 'count=exact' }, header: 'content-range', total_field: 'Content-Range (header)' });
// The source states no total
add({ source: 'NHTSA', api: 'department-of-transportation-nhtsa-apis-vpic-recalls-complaints', endpoint: '/recalls/recallsByVehicle', table: 'govblock_vehicles.nhtsa_recalls', what: 'Recalls',
  url: 'https://api.nhtsa.gov/recalls/recallsByVehicle?make=honda&model=accord&modelYear=2020', none: 'The API answers one vehicle at a time; its Count is that vehicle\'s recalls.' });
add({ source: 'NHTSA', api: 'department-of-transportation-nhtsa-apis-vpic-recalls-complaints', endpoint: '/complaints/complaintsByVehicle', table: 'govblock_vehicles.nhtsa_complaints', what: 'Complaints',
  url: 'https://api.nhtsa.gov/complaints/complaintsByVehicle?make=honda&model=accord&modelYear=2020', none: 'The API answers one vehicle at a time; its count is that vehicle\'s complaints.' });
add({ source: 'OpenEI', api: 'department-of-energy-utility-rate-database-api-rates-utilities-incentives', endpoint: '/utility_rates', table: 'govblock_siting.utility_rate_database', what: 'Utility rates', key: 'dg',
  url: `https://api.openei.org/utility_rates?version=latest&format=json&limit=1&api_key=${K}`, none: 'The response lists rates without a total.' });
add({ source: 'Census Data API', api: 'department-of-commerce-census-data-api', endpoint: '/data/2024/acs/acs5', table: 'govblock_census.acs5_2024', what: 'American Community Survey, 5-year, 2024',
  url: 'https://api.census.gov/data/2024/acs/acs5?get=NAME&for=state:36', none: 'The API returns values for the places asked for; it states no count of rows.' });
// Needs a key I do not have
add({ source: 'PatentsView', api: 'department-of-commerce-patentsview-and-open-data-portal', endpoint: '/api/v1/patent/', table: 'govblock_patents.pv_g_patent', what: 'Granted patents', host: 'https://search.patentsview.org',
  need: 'USPTO_ODP_API_KEY', reason: 'Needs a PatentsView API key, which I do not have.' });

/* ── the Lab's name for a stored table ── */
const snake = s => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const labKey = new Set(LAB.map(t => t.d + '|' + t.t));
const bySrc = new Map(TOP.filter(t => t.src && labKey.has(t.database + '|' + t.table)).map(t => [t.src, [t.database, t.table]]));
// ties the catalog does not record: same publisher's database in the Lab, row counts within 0.1%
const LAB_TIE = { 'govblock_finance.fdic_institutions': ['Banks', 'Institutions'], 'govblock_finance.fdic_financials': ['Banks', 'Financials'] };
function labFor(table, rows) {
  if (LAB_TIE[table] && labKey.has(LAB_TIE[table].join('|'))) return LAB_TIE[table];
  if (bySrc.has(table)) return bySrc.get(table);
  const name = table.split('.').pop();
  const hits = LAB.filter(t => snake(t.t) === name || snake(t.t) === name.replace(/^(fda|pv|fac|openalex|cc)_/, ''));
  const close = hits.filter(t => rows && t.r && Math.abs(t.r - rows) / rows < 0.02);
  const h = close.length === 1 ? close[0] : hits.length === 1 && (!rows || !hits[0].r || Math.abs(hits[0].r - rows) / rows < 0.02) ? hits[0] : null;
  return h ? [h.d, h.t] : null;
}
const human = s => s.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());

/* the status: from the unrounded ratio; a percent under 100 rounds down, so 99.96 reads 99.9 */
function judge(e) {
  e.percent = null;
  if (e.source_total == null) return e;
  if (e.unit_note) { e.status = 'Different unit'; return e; }
  if (e.rows_held == null) { e.status = 'Not measured'; e.reason = 'The holdings file has no row count for this table.'; return e; }
  if (!e.source_total) { e.status = 'Source states no total'; e.reason = 'The source states a total of 0.'; return e; }
  const raw = e.rows_held / e.source_total * 100, d = raw < 1 ? 100 : 10;
  e.percent = raw < 100 ? Math.floor(raw * d) / d : Math.round(raw * 10) / 10;
  e.status = raw >= 100 ? 'Complete' : 'Short'; e.reason = null;
  return e;
}

/* ── measure ── */
const entries = [];
for (const t of T) {
  const h = HOLD.get(t.table);
  if (!h) { console.error('no holdings row for', t.table); continue; }
  const id = `${t.table.split('.').pop()}--${snake(t.source).replace(/_/g, '-')}`;
  const lab = labFor(t.table, num(h.rows));
  const e = { id, source: t.source, api: t.api, endpoint: t.endpoint, what: t.what || (lab ? lab[1] : human(t.table.split('.').pop())), dataset: h.dataset, domain: h.domain, table: t.table, lab,
    rows_held: num(h.rows), held_as_of: HELD_AS_OF, years_held: h.years || null,
    source_total: null, asked_at: null, request: null, request_headers: null, total_field: t.total_field || null, percent: null, unit_note: t.unit_note || null, by_year: null, by_label: t.by?.label || null, status: 'Not measured', reason: null };
  const keyed = u => u.split(K).join(DG);
  const shown = u => u.split(K).join('DEMO_KEY');
  const hdrs = t.key === 'dg-header' ? { 'X-Api-Key': DG, ...(t.headers || {}) } : (t.headers || {});
  const shownHdrs = t.key === 'dg-header' ? { 'X-Api-Key': 'DEMO_KEY', ...(t.headers || {}) } : (t.headers || null);
  const old = prev.get(id);
  if (REUSE || (ONLY && !id.includes(ONLY))) {
    if (old) for (const k of ['source_total', 'asked_at', 'request', 'request_headers', 'by_year', 'status', 'reason', 'total_field']) e[k] = old[k];
    entries.push(judge(e)); continue;
  }
  if (t.reason) { e.reason = t.reason; e.request = t.host + t.endpoint; entries.push(e); continue; }
  if ((t.key === 'dg' || t.key === 'dg-header') && !DG) { e.reason = 'Needs an api.data.gov key, which I do not have.'; e.request = shown(t.url || t.by.url(t.by.values[0])); entries.push(e); continue; }
  try {
    if (t.by) {
      const rows = [];
      for (const v of t.by.values) {
        const r = await get(keyed(t.by.url(v)), hdrs);
        const n = num(dig(r.json, t.total_field));
        rows.push([t.by.name ? t.by.name(v) : String(v), null, Number.isFinite(n) ? n : null]);
        e.asked_at = r.at;
      }
      e.by_year = rows;
      e.request = shown(t.by.url(t.by.values[0])).replace(/([?&/])(congress=|filing_year=)?\b(108|113|2023)\b/, (m, a, b) => `${a}${b || ''}{${t.by.label.toLowerCase()}}`);
      e.source_total = rows.every(r => r[2] != null) ? rows.reduce((s, r) => s + r[2], 0) : null;
      e.total_field = `sum of ${t.total_field} by ${t.by.label.toLowerCase()}`;
      if (e.source_total == null) e.reason = 'At least one request by ' + t.by.label.toLowerCase() + ' did not answer with a total.';
    } else {
      const r = await get(keyed(t.url), hdrs);
      e.asked_at = r.at; e.request = shown(t.url); e.request_headers = shownHdrs;
      if (r.status !== 200 && r.status !== 206) { e.reason = `The request answered HTTP ${r.status || 'no response'}.`; entries.push(e); continue; }
      if (t.none) { e.status = 'Source states no total'; e.reason = t.none; entries.push(e); continue; }
      let n;
      if (t.facets) {
        const yrs = Object.values(r.json || {}).filter(v => v && v.name && Number.isFinite(v.count)).map(v => [v.name, null, v.count]);
        e.by_year = yrs; e.by_label = 'Year'; n = yrs.reduce((s, y) => s + y[2], 0);
      } else if (t.header) {
        const v = r.headers.get(t.header) || ''; n = num(v.includes('/') ? v.split('/').pop() : v);
      } else n = num(t.total ? t.total(r.json) : dig(r.json, t.total_field));
      e.source_total = Number.isFinite(n) ? n : null;
      if (e.source_total == null) { e.status = 'Source states no total'; e.reason = `The response has no ${t.total_field}.`; }
    }
  } catch (err) { e.reason = 'The request failed: ' + scrub(err.message); }
  entries.push(judge(e));
  process.stderr.write(`${e.status.padEnd(22)} ${id}\n`);
}

/* ── the Lab's planned tables: in the catalog, never built ── */
const planned = TOP.filter(t => t.plan == 1 && t.src == null).map(t => [t.database, t.table]);

/* ── API coverage: per registry API, its endpoints by probe outcome, the reasons grouped as registry.summary.json groups them ── */
const NOT_TRIED = [[/^not probed: write method/, 'Write method'], [/^not probed: no example value/, 'Placeholder with no value'], [/^not probed: read-only POST/, 'Read-only POST with no example body'],
  [/^not probed: needs a key/, 'Key not on file'], [/^not probed: (host gave no answer|host answered 429)/, 'Host down or 429'], [/^not probed: the SAM\.gov key/, 'SAM.gov daily limit'], [/^not probed/, 'Other']];
const FAILED = [[/^HTTP 5\d\d/, 'Server error (HTTP 5xx)'], [/^HTTP 401|^HTTP 403/, 'Refused (HTTP 401 or 403)'], [/^HTTP 404|^HTTP 410/, 'Not found (HTTP 404)'], [/^HTTP 4\d\d/, 'Bad request (other HTTP 4xx)'],
  [/HTML page/, 'Answered an HTML page'], [/^no answer/, 'No answer (timeout or connection)'], [/^empty answer/, 'Empty answer'], [/./, 'Other']];
const group = (rules, s) => rules.find(([re]) => re.test(s))[1];
const heldIds = new Set(IDX.filter(x => x.status === 'held').map(x => x.id));
const apis = REG.map(a => {
  const c = { answered: 0, failed: 0, not_tried: 0 }, why_failed = {}, why_not = {};
  for (const e of a.endpoints) {
    const p = e.probe || {}, r = p.reason || '';
    if (p.ok) c.answered++;
    else if (/^not probed/.test(r) || p.status == null && !/^no answer/.test(r)) { c.not_tried++; const g = group(NOT_TRIED, r || 'not probed'); why_not[g] = (why_not[g] || 0) + 1; }
    else { c.failed++; const g = group(FAILED, r || (p.status ? 'HTTP ' + p.status : '')); why_failed[g] = (why_failed[g] || 0) + 1; }
  }
  return { id: a.id, name: a.name, dept: a.department || '', agency: a.agency || '', held: heldIds.has(a.id), endpoints: a.endpoints.length, ...c, why_failed, why_not };
});
const inReg = new Set(REG.map(a => a.id));
for (const x of IDX.filter(x => x.status === 'held' && !inReg.has(x.id)))
  apis.push({ id: x.id, name: x.name, dept: x.department_agency || '', agency: x.office || '', held: true, endpoints: null, answered: null, failed: null, not_tried: null, why_failed: {}, why_not: {}, not_in_registry: true });
const sum = k => apis.reduce((s, a) => s + (a[k] || 0), 0);
const roll = k => apis.reduce((o, a) => { for (const [g, n] of Object.entries(a[k])) o[g] = (o[g] || 0) + n; return o; }, {});
const probeDates = [...new Set(REG.flatMap(a => a.endpoints.map(e => e.probe?.when).filter(Boolean)))].sort();
const coverage = { measured_at: probeDates.at(-1) || null, totals: { apis: REG.length, apis_listed: IDX.length, held: heldIds.size, held_in_registry: apis.filter(a => a.held && !a.not_in_registry).length,
  endpoints: sum('endpoints'), answered: sum('answered'), failed: sum('failed'), not_tried: sum('not_tried'), why_failed: roll('why_failed'), why_not: roll('why_not') }, apis };

/* ── write ── */
const stamp = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const body = `/* Completeness (tools/completeness.mjs, ${stamp}): per source endpoint loaded into a table, the rows held (holdings file, ${HELD_AS_OF})
   beside the total the source's own API states. Requests are shown with any key replaced by DEMO_KEY. */
window.COMPLETENESS=${JSON.stringify(entries)};
window.COMPLETENESS_PLANNED=${JSON.stringify(planned)};
`;
fs.writeFileSync(OUT, scrub(body));
fs.writeFileSync(OUT_COV, scrub(`/* API coverage (tools/completeness.mjs, ${stamp}): every registry API's endpoints by probe outcome (registry.json, probed ${coverage.measured_at}),
   and the APIs index.json marks as held. */
window.API_COVERAGE=${JSON.stringify(coverage)};
`));
const by = s => entries.filter(e => e.status === s).length;
console.log(`${entries.length} entries: ${by('Complete')} Complete, ${by('Short')} Short, ${by('Different unit')} Different unit, ${by('Source states no total')} Source states no total, ${by('Not measured')} Not measured; ${calls} requests; Lab tie for ${entries.filter(e => e.lab).length}`);
