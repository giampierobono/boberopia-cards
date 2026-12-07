/**
 * Guards every card in the set, not one card at a time: each card that src/index.ts
 * registers must build on the base sheet, keep its motion behind
 * `prefers-reduced-motion: no-preference`, animate only transform and opacity, and keep
 * its touch targets at least 40px tall. Importing the bundle entry registers the font once.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';

import type { CSSResult } from 'lit';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { boberopiaStyles } from '../src/shared/styles';
import { ent, hass, mountCard } from './helpers';

const INTERACTIVE =
  'button, a[href], input, select, textarea, [role="button"], [tabindex]:not([tabindex="-1"])';

/** The words a card shows for a missing entity, when it draws no creature or head. */
const OFFLINE_TEXT = /\b(Offline|Unavailable|No entity)\b/;

/**
 * The offline mark of a card that draws no creature, head or offline word by design: the
 * header (no creature lives there, like its twin) shows its bad verdict when the health
 * entity is missing.
 */
const OFFLINE_MARK: Record<string, string> = { 'boberopia-header': '.pill.bad' };

const NO_PREFERENCE = '@media (prefers-reduced-motion: no-preference)';

class FakeFontFace {
  constructor(
    readonly family: string,
    readonly source: string,
  ) {}
}

const addFace = vi.fn();
let facesOnImport: FakeFontFace[] = [];

beforeAll(async () => {
  // happy-dom has no FontFace and no document.fonts; stub both before the bundle loads.
  vi.stubGlobal('FontFace', FakeFontFace);
  Object.defineProperty(document, 'fonts', { value: { add: addFace }, configurable: true });
  await import('../src/index');
  // Recorded here: the runner clears mock calls between hooks and tests.
  facesOnImport = addFace.mock.calls.map(([face]) => face as FakeFontFace);
});

afterAll(() => {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(document, 'fonts');
  document.body.replaceChildren();
});

interface CardClass {
  styles?: unknown;
  getStubConfig?: (h: ReturnType<typeof hass>) => Record<string, unknown>;
}

/** Every registered card type, read when the tests run (after the bundle is imported). */
const cardTypes = (): string[] => (window.customCards ?? []).map((c) => c.type);

/** A card's sheets, flattened in order. */
function sheetsOf(type: string): CSSResult[] {
  const ctor = customElements.get(type) as unknown as CardClass | undefined;
  expect(ctor, type).toBeDefined();
  return [ctor!.styles].flat(Infinity as 1) as CSSResult[];
}

/** A card's whole sheet as one string, comments removed. */
const cssOf = (type: string): string =>
  sheetsOf(type)
    .map((s) => s.cssText)
    .join('\n')
    .replace(/\/\*[\s\S]*?\*\//g, '');

/** The index just past the `}` that closes the block opening at `open` (a `{`). */
function closeOf(css: string, open: number): number {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return i + 1;
  }
  return css.length;
}

/** `css` with every no-preference block cut out, by brace depth. */
function withoutMotionBlocks(css: string): string {
  let out = css;
  for (let at = out.indexOf(NO_PREFERENCE); at >= 0; at = out.indexOf(NO_PREFERENCE)) {
    out = out.slice(0, at) + out.slice(closeOf(out, out.indexOf('{', at)));
  }
  return out;
}

/** Every `@keyframes` block: its name and its body. */
function keyframesOf(css: string): { name: string; body: string }[] {
  return [...css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)].map((m) => {
    const open = m.index + m[0].length - 1;
    return { name: m[1], body: css.slice(open + 1, closeOf(css, open) - 1) };
  });
}

/** Every `prop: value` declaration of the given properties. */
const declarations = (css: string, props: string): string[] =>
  [...css.matchAll(new RegExp(`(?<![\\w-])(?:${props})\\s*:\\s*[^;{}]*`, 'g'))].map((m) =>
    m[0].trim(),
  );

const NOT_NAMES = new Set([
  'none',
  'infinite',
  'normal',
  'reverse',
  'alternate',
  'alternate-reverse',
  'forwards',
  'backwards',
  'both',
  'running',
  'paused',
  'linear',
  'ease',
  'ease-in',
  'ease-out',
  'ease-in-out',
  'step-start',
  'step-end',
  'initial',
  'inherit',
  'unset',
  '!important',
]);

/** The keyframes names an `animation` or `animation-name` declaration uses. */
function animationNames(decl: string): string[] {
  const value = decl
    .slice(decl.indexOf(':') + 1)
    .replace(/\([^)]*\)/g, '')
    .trim();
  return value
    .split(',')
    .flatMap((part) => part.trim().split(/\s+/))
    .filter((t) => t && !NOT_NAMES.has(t) && !/^-?[\d.]+(m?s)?$/.test(t));
}

/** Leaf rules (no nested braces): selector list and body, at any nesting depth. */
const rulesOf = (css: string): { selector: string; body: string }[] =>
  [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    selector: m[1].trim().replace(/\s+/g, ' '),
    body: m[2],
  }));

/** A `px` length property in a rule body, or `undefined`. */
const px = (body: string, prop: string): number | undefined => {
  const m = new RegExp(`(?<![\\w-])${prop}:\\s*(-?[\\d.]+)px`).exec(body);
  return m ? Number(m[1]) : undefined;
};

/**
 * Whether an interactive element (not a brick button) has a 40px target on its own exact
 * base rule (`.cls`, for one of its classes): a `min-height` of at least 40px, or a hit
 * band, an absolute `.cls::after` at least 40px tall over a `position: relative` base.
 */
function hasOwnTarget(el: Element, rules: { selector: string; body: string }[]): boolean {
  return [...el.classList].some((cls) => {
    const base = rules.filter((r) => r.selector === `.${cls}`);
    if (base.some((r) => (px(r.body, 'min-height') ?? 0) >= 40)) return true;
    const band = rules.filter((r) => r.selector === `.${cls}::after`);
    return (
      base.some((r) => /(?<![\w-])position:\s*relative/.test(r.body)) &&
      band.some(
        (r) =>
          /position:\s*absolute/.test(r.body) &&
          Math.max(px(r.body, 'height') ?? 0, px(r.body, 'min-height') ?? 0) >= 40,
      )
    );
  });
}

/**
 * Whether an interactive element has a 40px target. A brick button takes the brick rules:
 * the card's base `.brick-btn` rule sets a 40px floor (a smaller variant's band is checked
 * separately). Every other element needs its own target (`hasOwnTarget`).
 */
function hasTarget(el: Element, rules: { selector: string; body: string }[]): boolean {
  if (el.classList.contains('brick-btn')) {
    return rules.some((r) => r.selector === '.brick-btn' && (px(r.body, 'min-height') ?? 0) >= 40);
  }
  return hasOwnTarget(el, rules);
}

/** `tag.class.class` for a failure message. */
const describeEl = (el: Element): string => [el.localName, ...el.classList].join('.');

/** Core card modules: every `.ts` file in the core's cards folder is one card type. */
const coreCardTypes = (): string[] =>
  readdirSync(dirname(createRequire(import.meta.url).resolve('bober-core/cards/covers')))
    .filter((f) => f.endsWith('.ts') && !f.endsWith('.d.ts') && !f.endsWith('.test.ts'))
    .map((f) => f.slice(0, -3))
    .sort();

/**
 * One example entity per domain the core's stubs look for, each in a shape its card reads,
 * so every stub names an entity and the cards render their live controls.
 */
const SEEDED = hass({
  'sensor.example': ent('42', { unit_of_measurement: '%' }, 'sensor.example'),
  'sensor.example_containers': ent(
    'ok',
    { containers: [{ name: 'my-container', state: 'running', health: 'healthy' }] },
    'sensor.example_containers',
  ),
  'sensor.example_log': ent(
    'ok',
    { events: [{ entity: 'light.example', from: 'off', to: 'on', at: new Date().toISOString() }] },
    'sensor.example_log',
  ),
  'sensor.example_peers': ent(
    'ok',
    { interfaces: [{ name: 'wg0', peers: [{ name: 'peer_example', connected: true }] }] },
    'sensor.example_peers',
  ),
  'binary_sensor.example': ent('on', {}, 'binary_sensor.example'),
  'light.example': ent('on', {}, 'light.example'),
  'switch.example': ent('off', {}, 'switch.example'),
  'input_boolean.example': ent('on', {}, 'input_boolean.example'),
  'fan.example': ent(
    'on',
    { percentage: 50, percentage_step: 25, preset_modes: ['auto', 'sleep'] },
    'fan.example',
  ),
  'cover.example': ent('open', { current_position: 50, supported_features: 15 }, 'cover.example'),
  'camera.example': ent(
    'idle',
    { entity_picture: '/api/camera_proxy/camera.example' },
    'camera.example',
  ),
  'image.example': ent(
    '2026-12-01T10:00:00',
    { entity_picture: '/api/image/example' },
    'image.example',
  ),
  'number.example': ent('5', { min: 0, max: 10, step: 1 }, 'number.example'),
  'select.example': ent('auto', { options: ['auto', 'low', 'high'] }, 'select.example'),
  'vacuum.example': ent('docked', { battery_level: 80 }, 'vacuum.example'),
});

/** A card's stub config, built from the seeded hass. */
function stubOf(type: string): Record<string, unknown> {
  const ctor = customElements.get(type) as unknown as CardClass;
  return ctor.getStubConfig?.(SEEDED) ?? {};
}

/** Whether a config names an entity of the seeded hass anywhere. */
const namesEntity = (config: unknown): boolean =>
  JSON.stringify(config)
    .match(/"[a-z_]+\.[a-z0-9_]+"/g)
    ?.some((q) => JSON.parse(q) in SEEDED.states) ?? false;

describe('cards contract', () => {
  it('has a boberopia twin for every core card type', () => {
    const core = coreCardTypes();
    expect(core.length).toBeGreaterThan(0);
    const picker = new Set(cardTypes());
    for (const name of core) {
      const type = `boberopia-${name}`;
      expect(customElements.get(type), type).toBeDefined();
      expect(picker.has(type), `${type} in window.customCards`).toBe(true);
    }
    // And nothing registered without a core twin.
    expect(cardTypes().sort()).toEqual(core.map((n) => `boberopia-${n}`));
  });

  it('registers at least one card', () => {
    expect(cardTypes().length).toBeGreaterThan(0);
  });

  it('lists boberopiaStyles as the first sheet of every card', () => {
    for (const type of cardTypes()) {
      expect(sheetsOf(type)[0], type).toBe(boberopiaStyles);
    }
  });

  it('keeps every animation and transition inside a no-preference block', () => {
    for (const type of cardTypes()) {
      const outside = withoutMotionBlocks(cssOf(type));
      const left = declarations(outside, 'animation|animation-name|transition').filter(
        (d) => !/^(animation|transition):\s*none !important$/.test(d),
      );
      expect(left, type).toEqual([]);
      expect(outside, type).not.toContain('@keyframes');
      // The only `none !important` left is the base reduced-motion switch.
      expect(outside, type).toMatch(
        /@media \(prefers-reduced-motion: reduce\)[\s\S]*animation: none !important;[\s\S]*transition: none !important/,
      );
    }
  });

  it('animates only transform and opacity in every @keyframes body', () => {
    for (const type of cardTypes()) {
      for (const { name, body } of keyframesOf(cssOf(type))) {
        const props = [...body.matchAll(/([\w-]+)\s*:/g)].map((m) => m[1]);
        expect(props.length, `${type} ${name}`).toBeGreaterThan(0);
        expect(
          props.filter((p) => p !== 'transform' && p !== 'opacity'),
          `${type} ${name}`,
        ).toEqual([]);
      }
    }
  });

  it('transitions only transform or opacity', () => {
    for (const type of cardTypes()) {
      for (const d of declarations(cssOf(type), 'transition|transition-property')) {
        if (d.endsWith('none !important')) continue;
        const props = d
          .slice(d.indexOf(':') + 1)
          .split(',')
          .map((p) => p.trim().split(/\s+/)[0]);
        expect(
          props.filter((p) => p !== 'transform' && p !== 'opacity'),
          `${type}: ${d}`,
        ).toEqual([]);
      }
    }
  });

  it('defines a matching @keyframes for every animation it uses', () => {
    for (const type of cardTypes()) {
      const css = cssOf(type);
      const used = declarations(css, 'animation|animation-name').flatMap(animationNames);
      const defined = new Set(keyframesOf(css).map((k) => k.name));
      if (used.length > 0) expect(defined.size, type).toBeGreaterThan(0);
      for (const name of used) expect(defined.has(name), `${type} uses ${name}`).toBe(true);
    }
  });

  it('clips the resident track sideways so it never widens the card', () => {
    for (const type of cardTypes()) {
      const css = cssOf(type);
      if (!css.includes('.peek-walker')) continue;
      const peek = rulesOf(css).filter((r) => r.selector === '.peek');
      expect(peek.length, type).toBeGreaterThan(0);
      expect(
        peek.some((r) => /overflow-x:\s*clip/.test(r.body)),
        type,
      ).toBe(true);
      expect(
        peek.some((r) => /(?<![\w-])overflow(-y)?:\s*(hidden|clip)/.test(r.body)),
        type,
      ).toBe(false);
    }
  });

  it('keeps the base brick button at least 40px tall in every card that has one', () => {
    for (const type of cardTypes()) {
      const base = rulesOf(cssOf(type)).filter((r) => r.selector === '.brick-btn');
      if (base.length === 0) continue;
      const heights = base.map((r) => px(r.body, 'min-height')).filter((h) => h !== undefined);
      expect(heights.length, type).toBeGreaterThan(0);
      for (const h of heights) expect(h, type).toBeGreaterThanOrEqual(40);
    }
  });

  it('gives every interactive element a 40px target, live and offline', async () => {
    const empty = hass({});
    const small: string[] = [];
    for (const type of cardTypes()) {
      const rules = rulesOf(cssOf(type));
      const stub = stubOf(type);
      for (const h of [SEEDED, empty]) {
        const card = await mountCard(type, stub, h);
        const found = [...card.shadowRoot!.querySelectorAll(INTERACTIVE)].filter(
          (el) => el.localName !== 'ha-card',
        );
        const where = `${type} ${h === SEEDED ? 'live' : 'offline'}`;
        for (const el of found)
          if (!hasTarget(el, rules)) small.push(`${where}: ${describeEl(el)}`);
        card.remove();
      }
    }
    expect(small).toEqual([]);
  });

  it('gives a smaller brick button a hit area of at least 40px', () => {
    for (const type of cardTypes()) {
      const rules = rulesOf(cssOf(type));
      for (const rule of rules) {
        const h = px(rule.body, 'min-height');
        if (!rule.selector.endsWith('.brick-btn') || h === undefined || h >= 40) continue;
        const where = `${type} ${rule.selector}`;
        // The band is placed from the padding box, so the outline width counts against it.
        expect(rule.body, where).toMatch(/position: relative/);
        const after = rules.find((r) => r.selector === `${rule.selector}::after`);
        expect(after, where).toBeDefined();
        expect(after!.body, where).toMatch(/position: absolute/);
        const inset = /inset:\s*(-?[\d.]+)px\s+0(?:px)?\s*;/.exec(after!.body);
        expect(inset, where).not.toBeNull();
        const base = rules.find((r) => r.selector === '.brick-btn')!.body;
        expect(base, type).toMatch(/box-sizing: border-box/);
        const border = Number(/(?<![\w-])border:\s*(\d+)px/.exec(base)![1]);
        const hit = h - 2 * border - 2 * Number(inset![1]);
        expect(hit, where).toBeGreaterThanOrEqual(40);
      }
    }
  });
});

/**
 * The option names a card source declares beyond its core config type: top-level keys of
 * an inline `as { key?: T }` cast, and of the body of an `interface X extends Bober...Config`
 * or a `Config & { ... }` intersection (nested braces are balanced, and only the body's own
 * keys count). The core ignores unknown keys instead of rejecting them, so this is a guard
 * against accidents: it scans declarations only, and a read through `Record<string, unknown>`
 * or `any` is not caught.
 */
function declaredOptions(source: string): string[] {
  const starts = [
    ...source.matchAll(/\bas\s*\{/g),
    ...source.matchAll(/\binterface\s+\w+\s+extends\s+[^{]*\{/g),
    ...source.matchAll(/Config\s*&\s*\{/g),
  ].map((m) => m.index + m[0].length - 1);
  return starts.flatMap((open) => {
    const body = source.slice(open + 1, closeOf(source, open) - 1);
    let depth = 0;
    let top = '';
    for (const ch of body) {
      if ('{[('.includes(ch)) depth++;
      else if ('}])'.includes(ch)) depth--;
      else if (depth === 0) top += ch;
    }
    return [...top.matchAll(/(?:^|[;,\s])(\w+)\??\s*:/g)].map((m) => m[1]);
  });
}

/**
 * Boberopia-only options besides `creature`, by card. `covers.layout` is the author's own
 * medium/big layout switch, kept on purpose; the twin does not send it. Anything else here
 * needs the same explicit decision.
 */
const EXTRA_OPTIONS: Record<string, readonly string[]> = { covers: ['layout'] };

describe('twin options', () => {
  const cardsDir = resolve(__dirname, '..', 'src', 'cards');
  const names = readdirSync(cardsDir)
    .filter((f) => f.endsWith('.ts'))
    .map((f) => f.slice(0, -3));

  for (const name of names) {
    it(`${name} reads only the core options and creature`, async () => {
      const { CONFIG_KEYS } = (await import(`bober-core/cards/${name}`)) as {
        CONFIG_KEYS: readonly string[];
      };
      const allowed = new Set([...CONFIG_KEYS, 'creature', 'type', ...(EXTRA_OPTIONS[name] ?? [])]);
      const extra = declaredOptions(readFileSync(resolve(cardsDir, `${name}.ts`), 'utf8')).filter(
        (k) => !allowed.has(k),
      );
      expect(extra).toEqual([]);
    });
  }

  it('sees the extra options this check exists to catch', () => {
    expect(declaredOptions('(cfg as { show_activity?: boolean }).x')).toEqual(['show_activity']);
    expect(declaredOptions('interface P extends BoberPanelConfig {\n  cards?: X[];\n}')).toEqual([
      'cards',
    ]);
    expect(
      declaredOptions('interface P extends BoberPanelConfig {\n  cards?: { type: string }[];\n}'),
    ).toEqual(['cards']);
  });

  it('still sees covers layout as declared, so its exception cannot go stale', () => {
    const covers = readFileSync(resolve(__dirname, '..', 'src', 'cards', 'covers.ts'), 'utf8');
    expect(declaredOptions(covers)).toContain('layout');
  });
});

describe('missing entities', () => {
  it('mounts every stub on a hass without its entities: offline, no throw, no errors', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const warns = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const h = hass({});
    const notOffline: string[] = [];
    try {
      for (const type of cardTypes()) {
        const stub = stubOf(type);
        const card = await mountCard(type, stub, h);
        const root = card.shadowRoot!;
        const body = root.querySelector('ha-card');
        expect(body, `${type} renders ha-card`).not.toBeNull();
        const shown =
          body!.textContent.trim() !== '' ||
          body!.querySelector('svg, ha-icon, ha-state-icon, img') !== null;
        expect(shown, `${type} shows an offline or quiet state, not blank`).toBe(true);
        if (namesEntity(stub)) {
          const offline =
            root.querySelector(['.mood-offline', OFFLINE_MARK[type]].filter(Boolean).join(', ')) !==
              null || OFFLINE_TEXT.test(body!.textContent);
          if (!offline) notOffline.push(type);
        }
        card.remove();
      }
      expect(notOffline, 'cards that do not show their entity offline').toEqual([]);
      expect(errors).not.toHaveBeenCalled();
      expect(warns).not.toHaveBeenCalled();
    } finally {
      errors.mockRestore();
      warns.mockRestore();
    }
  });
});

describe('font', () => {
  it('importing the bundle registers the Fredoka face once, even after mounting cards', async () => {
    expect(facesOnImport.map((f) => f.family)).toEqual(['Fredoka']);
    addFace.mockClear();
    const h = hass({ 'cover.example': ent('open', { current_position: 50 }, 'cover.example') });
    for (const type of cardTypes()) {
      const ctor = customElements.get(type) as unknown as CardClass;
      await mountCard(type, ctor.getStubConfig?.(h) ?? {}, h);
    }
    expect(addFace).not.toHaveBeenCalled();
  });
});
