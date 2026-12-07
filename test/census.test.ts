import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import type { HassEntity } from 'bober-core/types';
import { describe, expect, it } from 'vitest';

import { census, formatCensus } from '../tools/census-lib';

const fixtures = resolve(import.meta.dirname, 'fixtures/census');
const states = JSON.parse(readFileSync(resolve(fixtures, 'states.json'), 'utf8')) as HassEntity[];
const cli = (viewsDir: string, ...extra: string[]) =>
  spawnSync(
    process.execPath,
    [
      resolve(import.meta.dirname, '../tools/census.mjs'),
      viewsDir,
      resolve(fixtures, 'states.json'),
      ...extra,
    ],
    { encoding: 'utf8' },
  );

describe('census', () => {
  it('counts whole creatures and lists the rest as missing', async () => {
    const result = await census(resolve(fixtures, 'views'), states, ['sandbox.yaml']);
    expect(result.views.map((v) => v.file)).toEqual(['lights.yaml']);
    const [view] = result.views;
    expect(Object.keys(view.whole)).toEqual(expect.arrayContaining(['glowmoth', 'rollipede']));
    expect(result.missing).not.toContain('glowmoth');
    expect(result.missing).not.toContain('rollipede');
    expect(result.missing).toContain('treekachu');
    expect(formatCensus(result).join('\n')).toMatch(/whole: \d+\/17/);
  });

  it('skips nothing it is not told to skip', async () => {
    const result = await census(resolve(fixtures, 'views'), states, []);
    expect(result.views.map((v) => v.file)).toEqual(['lights.yaml', 'sandbox.yaml']);
    expect(result.missing).not.toContain('treekachu');
  });

  it('exits 1 when a creature is never whole', () => {
    const run = cli(resolve(fixtures, 'views'), '--skip', 'sandbox.yaml');
    expect(run.status).toBe(1);
    expect(run.stdout).toContain('WHOLE:');
    expect(run.stdout).toContain('never whole:');
  });

  it('exits 0 when every roster creature is whole', () => {
    const run = cli(resolve(fixtures, 'full'));
    expect(run.status).toBe(0);
    expect(run.stdout).toContain('whole: 17/17');
  });
});
