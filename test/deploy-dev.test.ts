import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { deploy, main } from '../tools/deploy-dev.mjs';

let dir: string;
let src: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'boberopia-deploy-'));
  src = join(dir, 'bundle.js');
  writeFileSync(src, 'export {};\n');
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
  vi.restoreAllMocks();
});

describe('deploy-dev', () => {
  it('creates only the last folder and copies the bundle', async () => {
    const target = join(dir, 'www', 'boberopia');
    mkdirSync(join(dir, 'www'));
    const dest = await deploy({ target, src });
    expect(dest).toBe(join(target, 'boberopia-cards.js'));
    expect(readFileSync(dest, 'utf8')).toBe('export {};\n');
    // A second deploy into the existing folder works too.
    await expect(deploy({ target, src })).resolves.toBe(dest);
  });

  it('refuses when the parent folder is missing, and creates nothing', async () => {
    const target = join(dir, 'missing', 'www', 'boberopia');
    await expect(deploy({ target, src })).rejects.toThrow(/parent folder .*does not exist/);
    expect(existsSync(join(dir, 'missing'))).toBe(false);
  });

  it('main exits 1 with a clear error when the parent is missing', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const target = join(dir, 'missing', 'boberopia');
    expect(await main({ env: { BOBEROPIA_DEV_TARGET: target }, src })).toBe(1);
    expect(error.mock.calls.join('\n')).toMatch(/refused: the parent folder .*does not exist/);
    expect(existsSync(join(dir, 'missing'))).toBe(false);
  });

  it('main deploys into an existing parent', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const target = join(dir, 'boberopia');
    expect(await main({ env: { BOBEROPIA_DEV_TARGET: target }, src })).toBe(0);
    expect(existsSync(join(target, 'boberopia-cards.js'))).toBe(true);
  });
});
