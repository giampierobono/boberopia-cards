#!/usr/bin/env node
// Usage: npm run census -- <viewsDir> <states.json> [--skip sandbox.yaml]...
// Reports which creatures render whole and which only as heads in dashboard views. Exits 0
// when every roster creature is whole and every card mounted, 1 when some creature is not
// whole, a card failed to mount or no view was found, 2 on a usage or run error.
// The tool never calls Home Assistant: the states file (`/api/states` shape) is input only.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USAGE = 'usage: npm run census -- <viewsDir> <states.json> [--skip sandbox.yaml]...';

const args = process.argv.slice(2);
const skip = [];
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--skip' && i + 1 < args.length) skip.push(args[++i]);
  else positional.push(args[i]);
}
if (positional.length !== 2) {
  console.error(USAGE);
  process.exit(2);
}

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'census-'));
const out = join(dir, 'result.json');
try {
  const vitest = join(root, 'node_modules', 'vitest', 'vitest.mjs');
  const run = spawnSync(
    process.execPath,
    [vitest, 'run', '--config', 'vitest.census.config.ts', '--reporter=dot'],
    {
      cwd: root,
      encoding: 'utf8',
      env: {
        ...process.env,
        CENSUS_VIEWS: resolve(positional[0]),
        CENSUS_STATES: resolve(positional[1]),
        CENSUS_SKIP: JSON.stringify(skip),
        CENSUS_OUT: out,
      },
    },
  );
  let result;
  try {
    result = JSON.parse(readFileSync(out, 'utf8'));
  } catch {
    console.error(run.stdout + run.stderr);
    console.error('census failed');
    process.exit(2);
  }
  console.log(result.lines.join('\n'));
  process.exit(result.missing.length || result.failed ? 1 : 0);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
