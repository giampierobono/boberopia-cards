import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

const ROOT = resolve(process.cwd());
const text = (path: string) => readFileSync(new URL(path, `file://${ROOT}/`), 'utf8');

describe('throwaway demo', () => {
  it('isolates the Boberopia instance from every other container', () => {
    const demo = text('tools/demo.mjs');

    expect(demo).toContain("const NAME = 'boberopia-demo';");
    expect(demo).toContain('const PORT = 8125;');
    expect(demo).toContain("const THEME = 'Boberopia';");
    expect(demo).toContain("url_path: 'boberopia-demo'");
    expect(demo).toContain("'custom:boberopia'");
    expect(demo).toContain("'boberopia-cards.js'");
    expect(demo).not.toContain("service: 'set_theme'");
    expect(demo).not.toContain("'docker', ['ps'");
  });

  it('configures a Boberopia-only Lovelace resource', () => {
    const config = text('tools/demo/configuration.yaml');

    expect(config).toContain('url: /local/boberopia-cards.js');
    expect(config).not.toContain('bober-terminal');
  });
});
