import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { assertSafeDir, describeUrl, redact, resolveReal } from '../tools/safety.mjs';

const HOME = '/home/someone';

describe('assertSafeDir', () => {
  const ok = (dir: string) => assertSafeDir(dir, { home: HOME });

  it('accepts an absolute folder named boberopia', () => {
    expect(ok('/srv/ha/www/boberopia')).toBe('/srv/ha/www/boberopia');
    expect(ok('/srv/ha/themes/boberopia/')).toBe('/srv/ha/themes/boberopia');
  });

  it.each([
    ['empty', ''],
    ['blank', '   '],
    ['root', '/'],
    ['home', HOME],
    ['home with a slash', `${HOME}/`],
    ['relative', 'www/boberopia'],
    ['wrong folder name', '/srv/ha/www'],
    ['lookalike name', '/srv/ha/www/boberopia-old'],
    ['terminal folder', '/srv/ha/www/bober-terminal/boberopia'],
    ['terminal repo', '/home/someone/git/bober-terminal-cards/boberopia'],
    ['dot-dot escape', '/srv/ha/www/boberopia/../bober-terminal'],
  ])('refuses %s', (_label, dir) => {
    expect(() => ok(dir)).toThrow();
  });

  it('refuses anything that is not a string', () => {
    expect(() => assertSafeDir(undefined, { home: HOME })).toThrow();
  });
});

describe('resolveReal', () => {
  it('follows symlinks, so a link into a terminal folder is refused', () => {
    const root = mkdtempSync(join(tmpdir(), 'boberopia-safety-'));
    mkdirSync(join(root, 'bober-terminal'));
    symlinkSync(join(root, 'bober-terminal'), join(root, 'link'));
    const dir = join(root, 'link', 'boberopia');
    expect(() => assertSafeDir(dir, { home: HOME })).not.toThrow();
    expect(resolveReal(dir)).toContain('bober-terminal');
    expect(() => assertSafeDir(resolveReal(dir), { home: HOME })).toThrow();
  });
});

describe('redact', () => {
  it('removes every occurrence of the secret', () => {
    expect(redact('Bearer abc123 and abc123', 'abc123')).toBe('Bearer *** and ***');
  });

  it('leaves text alone without a secret', () => {
    expect(redact('plain', '')).toBe('plain');
  });
});

describe('describeUrl', () => {
  it('drops credentials, query and fragment', () => {
    expect(describeUrl('http://user:pw@ha.local:8123/path?token=x#y')).toBe(
      'http://ha.local:8123/path',
    );
  });

  it('never echoes an unparsable value', () => {
    expect(describeUrl('not a url secret')).toBe('<invalid url>');
  });
});

describe('public repo hygiene', () => {
  it('has no private-range IP addresses outside test/', () => {
    const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
      .split('\0')
      .filter((f) => f && !f.startsWith('test/') && !f.endsWith('package-lock.json'));
    const privateIp =
      /(?<![\d.])(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}(?![\d.]*\d)/;
    const offenders = files.filter((f) => privateIp.test(readFileSync(f, 'latin1')));
    expect(offenders).toEqual([]);
  });
});
