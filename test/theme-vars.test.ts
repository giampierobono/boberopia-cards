import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import type { CSSResult } from 'lit';
import { describe, expect, it } from 'vitest';

import { PALETTE, type PaletteToken, v } from '../src/shared/palette';
import * as styles from '../src/shared/styles';

/** The core's layout contract: the one variable outside the --boberopia-* namespace. */
const CORE_VARS = new Set(['--bober-icon-size']);
/** The one place a variable is built from a template, not written out. */
const GENERATOR = 'shared/palette.ts';

const SRC = join(import.meta.dirname, '..', 'src');

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? sources(join(dir, e.name))
      : e.name.endsWith('.ts')
        ? [join(dir, e.name)]
        : [],
  );
}

/**
 * Every `var(` use in `text` that breaks the rule: a `--boberopia-*` variable with a
 * literal fallback, or a core variable. `allowTemplate` accepts `var(${…`.
 */
function violations(text: string, allowTemplate = false): string[] {
  const bad: string[] = [];
  for (const m of text.matchAll(/var\(\s*/g)) {
    const rest = text.slice(m.index + m[0].length);
    if (rest.startsWith('${')) {
      if (!allowTemplate) bad.push(`templated: ${rest.slice(0, 30)}`);
      continue;
    }
    const name = /^--[\w-]+/.exec(rest)?.[0];
    if (!name) {
      bad.push(`not a variable: var(${rest.slice(0, 30)}`);
      continue;
    }
    if (CORE_VARS.has(name)) continue;
    if (!name.startsWith('--boberopia-')) {
      bad.push(`outside the namespace: ${name}`);
      continue;
    }
    // A literal fallback: a comma, then something that is neither empty nor another var().
    const after = rest.slice(name.length);
    if (!/^\s*,\s*(?!var\()[^\s)]/.test(after)) bad.push(`no literal fallback: ${name}`);
  }
  return bad;
}

describe('theme variables', () => {
  it('in src are --boberopia-* with a literal fallback, or --bober-icon-size', () => {
    const files = sources(SRC);
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const rel = relative(SRC, file);
      expect(violations(readFileSync(file, 'utf8'), rel === GENERATOR), rel).toEqual([]);
    }
  });

  it('in every built sheet are --boberopia-* with a literal fallback', () => {
    const sheets = Object.entries<CSSResult>(styles);
    expect(sheets.length).toBeGreaterThan(0);
    for (const [name, sheet] of sheets) {
      expect(violations(sheet.cssText), name).toEqual([]);
    }
  });

  it('from v() always carry the token fallback', () => {
    for (const token of Object.keys(PALETTE) as PaletteToken[]) {
      expect(violations(v(token)), token).toEqual([]);
    }
  });

  it('flags a bare --boberopia-* variable and a foreign one', () => {
    expect(violations('color: var(--boberopia-x);')).toHaveLength(1);
    expect(violations('color: var(--boberopia-x, );')).toHaveLength(1);
    expect(violations('color: var(--boberopia-x, var(--boberopia-y, #FFFFFF));')).toHaveLength(1);
    expect(violations('color: var(--primary-color, #FFFFFF);')).toHaveLength(1);
    expect(violations('width: var(--bober-icon-size);')).toEqual([]);
    expect(violations('color: var(--boberopia-x, #FFFFFF);')).toEqual([]);
  });
});
