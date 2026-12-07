// Runs inside vitest (see vitest.census.config.ts): reads its input from the environment
// that tools/census.mjs sets, and writes the result as JSON for the CLI to print.
import { readFileSync, writeFileSync } from 'node:fs';

import type { HassEntity } from 'bober-core/types';
import { it } from 'vitest';

import { census, formatCensus } from './census-lib';

it('census', async () => {
  const env = process.env;
  const states = JSON.parse(readFileSync(env.CENSUS_STATES ?? '', 'utf8')) as HassEntity[];
  const skip = JSON.parse(env.CENSUS_SKIP ?? '[]') as string[];
  const result = await census(env.CENSUS_VIEWS ?? '', states, skip);
  writeFileSync(
    env.CENSUS_OUT ?? '',
    JSON.stringify({
      lines: formatCensus(result),
      missing: result.missing,
      failed: result.failures.length > 0 || result.views.length === 0,
    }),
  );
}, 600000);
