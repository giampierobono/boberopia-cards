import '../src/index';

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import terminalHeadings from './fixtures/terminal-doc-headings.json';
import { EXTRA_OPTIONS } from './helpers';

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
  const files = [
    resolve(ROOT, 'README.md'),
    ...cardDocs,
    resolve(ROOT, 'docs', 'data-formats.md'),
    resolve(ROOT, 'docs', 'strategy.md'),
    resolve(ROOT, 'CONTRIBUTING.md'),
  ];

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

/** Every Markdown file of the repo, outside dependencies, build output and local notes. */
function markdownFiles(dir = ROOT): string[] {
  const skip = new Set(['node_modules', 'dist', '.git', '.superpowers']);
  return readdirSync(dir).flatMap((name) => {
    if (skip.has(name)) return [];
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith('.md') ? [path] : [];
  });
}

describe('doc images', () => {
  /** Image targets (`![alt](x)` and `<img src="x">`), without web URLs. */
  const images = (text: string): string[] =>
    [...text.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)|<img\s[^>]*src="([^"]+)"/g)]
      .map((m) => m[1] || m[2])
      .filter((t) => !/^[a-z]+:/i.test(t));

  const files = markdownFiles();

  it('finds the README, the card docs and the data formats', () => {
    const rel = files.map((f) => relative(ROOT, f));
    expect(rel).toContain('README.md');
    expect(rel).toContain(join('docs', 'data-formats.md'));
    expect(rel.filter((f) => f.startsWith(join('docs', 'cards')))).toHaveLength(names.length);
  });

  it('sees both image forms, so a broken link cannot slip through unparsed', () => {
    expect(images('![a](x.png) <img src="y.gif" width="9"> ![w](https://e.x/b.svg)')).toEqual([
      'x.png',
      'y.gif',
    ]);
  });

  for (const file of files) {
    it(`${relative(ROOT, file)} shows only images inside the repo that exist`, () => {
      for (const target of images(readFileSync(file, 'utf8'))) {
        const path = resolve(dirname(file), target);
        expect(path.startsWith(ROOT + '/'), `${target} leaves the repo`).toBe(true);
        expect(existsSync(path), `${target} is missing`).toBe(true);
      }
    });
  }

  it('the README shows every creature with its own animation', async () => {
    const { allCreatures } = await import('../src/creatures/registry');
    const readme = readFileSync(resolve(ROOT, 'README.md'), 'utf8');
    expect(allCreatures()).toHaveLength(17);
    for (const c of allCreatures()) {
      expect(readme).toContain(`docs/images/creatures/${c.id}.gif`);
      const dex = `#${String(c.dexNo).padStart(3, '0')}`;
      const row = new RegExp(
        `\\| ${dex}\\s*\\| ${c.name}\\s*\\| ${c.tag}\\s*\\| ${c.blurb}\\s*\\|`,
      );
      expect(readme, `${c.name}'s roster row`).toMatch(row);
    }
    expect(readme).toContain('docs/images/creatures.gif');
  });
});

/** Cards that draw a fixed creature or none, so they take no `creature` override. */
const NO_CREATURE_OPTION = ['camera', 'covers', 'header'];

/** The options a card accepts: the core's CONFIG_KEYS, its extras and `creature`. */
const acceptedKeys = async (name: string): Promise<string[]> => [
  ...(await configKeys(name)),
  ...(EXTRA_OPTIONS[name] ?? []),
  ...(NO_CREATURE_OPTION.includes(name) ? [] : ['creature']),
];

/** The first column of the first table under `## Options`: the documented option names. */
function optionTable(text: string): string[] {
  const section = /^## Options\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(text)?.[1] ?? '';
  const table = /(?:^\|.*\n)+/m.exec(section)?.[0] ?? '';
  return [...table.matchAll(/^\| `([a-z_]+)`/gm)].map((m) => m[1]);
}

describe('option tables', () => {
  it('reads the creature override only where the docs say so', () => {
    for (const name of names) {
      const source = readFileSync(resolve(ROOT, 'src', 'cards', `${name}.ts`), 'utf8');
      const reads = /creatureOption\(|creature\?: unknown/.test(source);
      expect(reads, name).toBe(!NO_CREATURE_OPTION.includes(name));
    }
  });

  for (const name of names) {
    it(`boberopia-${name} documents exactly the options it accepts`, async () => {
      const documented = optionTable(readFileSync(docPath(`boberopia-${name}`), 'utf8'));
      expect([...documented].sort()).toEqual((await acceptedKeys(name)).sort());
    });
  }
});

describe('heading parity with the terminal docs', () => {
  /** A terminal heading in Boberopia words. */
  const adapt = (h: string): string =>
    h.replace(/Bober Terminal/g, 'Boberopia').replace(/bober-terminal-/g, 'boberopia-');

  /** The ATX headings of a Markdown text, outside fenced code. */
  const headings = (text: string): string[] =>
    text
      .replace(/```[\s\S]*?```/g, '')
      .split('\n')
      .filter((l) => /^#{1,6} /.test(l));

  const entries = Object.entries(terminalHeadings.files);

  it('covers the terminal README, data formats and every card page', () => {
    expect(entries).toHaveLength(2 + names.length);
  });

  for (const [terminalFile, theirs] of entries) {
    const file = adapt(terminalFile);
    it(`${file} keeps every terminal heading, in order`, () => {
      expect(existsSync(resolve(ROOT, file)), `${file} exists`).toBe(true);
      const ours = headings(readFileSync(resolve(ROOT, file), 'utf8'));
      let at = 0;
      for (const h of theirs.map(adapt)) {
        const found = ours.indexOf(h, at);
        expect(found, `${h} is missing or out of order`).toBeGreaterThanOrEqual(0);
        at = found + 1;
      }
    });

    it(`${file} has at least as many YAML examples`, () => {
      const theirs = (terminalHeadings.yamlExamples as Record<string, number>)[terminalFile];
      const ours = readFileSync(resolve(ROOT, file), 'utf8').match(/^```yaml$/gm)?.length ?? 0;
      expect(ours).toBeGreaterThanOrEqual(theirs);
    });
  }
});

/**
 * The nested option tables ("Each item of `rows`:") against the item interfaces core declares
 * for them. Core exports no runtime list of item keys, only TypeScript interfaces, so the test
 * reads the interface's fields from core's source (`node_modules/bober-core/src/cards`). It can
 * only check what core declares there: item keys a card might read without declaring them, or
 * the value types and defaults in the table, are not checked mechanically.
 */
const NESTED: Record<string, Record<string, string>> = {
  covers: { '`rows`': 'CoverRow' },
  gallery: { '`images`': 'GalleryImage' },
  gauges: { '`items`': 'GaugeItem', '`footer`': 'GaugeFooter' },
  header: { '`checks`': 'HeaderCheck', '`limits`': 'HeaderLimit' },
  kv: { '`rows`': 'KvRow' },
  matrix: { '`rows`': 'MatrixRow' },
  switchboard: { '`rows`': 'SwitchboardRow', '`buttons`': 'SwitchboardButton' },
  uplink: { '`routes`': 'UplinkRoute', '(`from`, `to`)': 'UplinkNode' },
};

/** The field names of an interface declared in core's source for a card. */
function coreItemKeys(card: string, name: string): string[] {
  const source = readFileSync(
    resolve(ROOT, 'node_modules', 'bober-core', 'src', 'cards', `${card}.ts`),
    'utf8',
  );
  const body = new RegExp(
    `^export interface ${name}(?: extends [^{]+)? \\{\\n([\\s\\S]*?)^\\}`,
    'm',
  ).exec(source)?.[1];
  if (body === undefined) throw new Error(`core declares no ${name} in ${card}.ts`);
  return [...body.matchAll(/^ {2}(\w+)\??:/gm)].map((m) => m[1]).sort();
}

/** The option names of the table that follows "Each item of <list>:" (or "Each node <list>:"). */
function nestedTable(text: string, list: string): string[] {
  const at = text.search(
    new RegExp(`^Each (?:item of|node) ${list.replace(/[()]/g, '\\$&')}:`, 'm'),
  );
  if (at < 0) return [];
  const table = /(?:^\|.*\n)+/m.exec(text.slice(at))?.[0] ?? '';
  return [...table.matchAll(/^\| `(\w+)`/gm)].map((m) => m[1]).sort();
}

describe('nested option tables', () => {
  it('covers every card page with a nested table', () => {
    const pages = names.filter((n) =>
      /^Each (item of|node)/m.test(readFileSync(docPath(`boberopia-${n}`), 'utf8')),
    );
    expect(pages.sort()).toEqual(Object.keys(NESTED).sort());
  });

  for (const [card, lists] of Object.entries(NESTED)) {
    for (const [list, iface] of Object.entries(lists)) {
      it(`boberopia-${card} documents exactly the keys of each ${list} item (${iface})`, () => {
        const documented = nestedTable(readFileSync(docPath(`boberopia-${card}`), 'utf8'), list);
        expect(documented).toEqual(coreItemKeys(card, iface));
      });
    }
  }
});

describe('Boberopia headings', () => {
  it('every card page has a Creature section', () => {
    const missing = names.filter(
      (n) => !/^## Creature$/m.test(readFileSync(docPath(`boberopia-${n}`), 'utf8')),
    );
    expect(missing).toEqual([]);
  });

  it('the README explains the creatures, how they pick a card and their moods', () => {
    const readme = readFileSync(resolve(ROOT, 'README.md'), 'utf8');
    for (const h of ['## Creatures', '## How creatures pick a card', '## Moods']) {
      expect(readme.split('\n'), h).toContain(h);
    }
  });
});
