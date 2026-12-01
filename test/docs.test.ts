import '../src/index';

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

const ROOT = resolve(__dirname, '..');

/** The card names, from the card modules of this set (`src/cards/<name>.ts`). */
const names = readdirSync(resolve(ROOT, 'src', 'cards'))
  .filter((f) => f.endsWith('.ts'))
  .map((f) => f.slice(0, -'.ts'.length));

/** The documented options of a card live in its core logic module. */
const configKeys = async (name: string): Promise<readonly string[]> =>
  ((await import(`bober-core/cards/${name}`)) as { CONFIG_KEYS: readonly string[] }).CONFIG_KEYS;

const docPath = (type: string): string => resolve(ROOT, 'docs', 'cards', `${type}.md`);

describe('card docs', () => {
  const types = (window.customCards ?? []).map((c) => c.type);

  it('registers one card per card module', () => {
    expect(names.length).toBeGreaterThan(0);
    expect(types).toHaveLength(names.length);
  });

  it('has a doc for every registered type', () => {
    const missing = types.filter((t) => !existsSync(docPath(t)));
    expect(missing).toEqual([]);
  });

  it('has a card module for every registered type', () => {
    const files = names.map((n) => `boberopia-${n}`);
    expect(files.sort()).toEqual([...types].sort());
  });

  for (const name of names) {
    const type = `boberopia-${name}`;
    it(`${type} doc mentions every config key`, async () => {
      const keys = await configKeys(name);
      expect(keys.length).toBeGreaterThan(0);
      const text = readFileSync(docPath(type), 'utf8');
      const absent = keys.filter((k) => !new RegExp(`^\\| \`${k}\`\\s*\\|`, 'm').test(text));
      expect(absent).toEqual([]);
    });
  }
});

describe('doc links', () => {
  const cardDocs = readdirSync(resolve(ROOT, 'docs', 'cards')).map((f) =>
    resolve(ROOT, 'docs', 'cards', f),
  );
  const files = [resolve(ROOT, 'README.md'), ...cardDocs];

  /** Relative link and image targets (`](x)` and `src="x"`), without anchors or web URLs. */
  const targets = (text: string): string[] =>
    [...text.matchAll(/\]\(([^)\s]+)\)|\ssrc="([^"]+)"/g)]
      .map((m) => m[1] || m[2])
      .filter((t) => !/^([a-z]+:|#)/i.test(t))
      .map((t) => t.split('#')[0]);

  it('the README links every card doc', () => {
    const linked = targets(readFileSync(files[0], 'utf8'));
    for (const name of names) expect(linked).toContain(`docs/cards/boberopia-${name}.md`);
  });

  for (const file of files) {
    it(`${file.slice(ROOT.length + 1)} links to files that exist`, () => {
      const missing = targets(readFileSync(file, 'utf8')).filter(
        (t) => !existsSync(resolve(dirname(file), t)),
      );
      expect(missing).toEqual([]);
    });
  }
});
