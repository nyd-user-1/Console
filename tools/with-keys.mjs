#!/usr/bin/env node
/* Runs a command with API keys read from an env file, passed only as environment variables.
   Nothing is printed or written. usage: node tools/with-keys.mjs <env file> -- <command> [args...]
   Reads: OPENEI_API_KEY (an api.data.gov key), FERC_API_KEY, USAJOBS_API_KEY, USAJOBS_EMAIL, DATACOMMONS_API_KEY,
   and CONGRESS_API_KEY, EIA_API_KEY, FEC_API_KEY, CENSUS_API_KEY, USPTO_ODP_API_KEY, NY_OPENLEG_API_KEY where present. */
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const [file, sep, cmd, ...args] = process.argv.slice(2);
if (!file || sep !== '--' || !cmd) { console.error('usage: node tools/with-keys.mjs <env file> -- <command> [args...]'); process.exit(2); }
const NAMES = ['OPENEI_API_KEY', 'FERC_API_KEY', 'USAJOBS_API_KEY', 'USAJOBS_EMAIL', 'DATACOMMONS_API_KEY', 'CONGRESS_API_KEY', 'EIA_API_KEY', 'FEC_API_KEY', 'CENSUS_API_KEY', 'USPTO_ODP_API_KEY', 'NY_OPENLEG_API_KEY', 'API_DATA_GOV_KEY'];
const env = { ...process.env };
for (const line of readFileSync(file, 'utf8').split('\n')) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && NAMES.includes(m[1])) { const v = m[2].trim().replace(/^["']|["']$/g, ''); if (v) env[m[1]] = v; }
}
const r = spawnSync(cmd, args, { stdio: 'inherit', env });
process.exit(r.status ?? 1);
