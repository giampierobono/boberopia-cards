/**
 * Guards every card in the set, not one card at a time: each card that src/index.ts
 * registers must build on the base sheet, keep its motion behind
 * `prefers-reduced-motion: no-preference`, animate only transform and opacity, and keep
 * its touch targets at least 40px tall. Importing the bundle entry registers the font once.
 */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import type { CSSResult } from 'lit';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { boberopiaStyles } from '../src/shared/styles';
import { ent, hass, mountCard } from './helpers';

const INTERACTIVE =
  'button, a[href], input, select, textarea, [role="button"], [tabindex]:not([tabindex="-1"])';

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

/** Core card modules: every `.ts` file in the core's cards folder is one card type. */
const coreCardTypes = (): string[] =>
  readdirSync(join(process.cwd(), 'node_modules/bober-core/src/cards'))
    .filter((f) => f.endsWith('.ts') && !f.endsWith('.d.ts') && !f.endsWith('.test.ts'))
    .map((f) => f.slice(0, -3))
    .sort();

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

  it('keeps brick buttons at least 40px tall', () => {
    for (const type of cardTypes()) {
      const base = rulesOf(cssOf(type)).filter((r) => r.selector === '.brick-btn');
      const heights = base.map((r) => px(r.body, 'min-height')).filter((h) => h !== undefined);
      // A card without the button sheet renders no buttons (checked below).
      if (base.length === 0) continue;
      expect(heights.length, type).toBeGreaterThan(0);
      for (const h of heights) expect(h, type).toBeGreaterThanOrEqual(40);
    }
  });

  it('renders nothing interactive in a card without the button sheet, bar a 40px press tile', async () => {
    const h = hass({});
    for (const type of cardTypes()) {
      const rules = rulesOf(cssOf(type));
      if (rules.some((r) => r.selector === '.brick-btn')) continue;
      const ctor = customElements.get(type) as unknown as CardClass;
      const card = await mountCard(type, ctor.getStubConfig?.(h) ?? {}, h);
      const found = [...card.shadowRoot!.querySelectorAll(INTERACTIVE)].filter(
        (el) => el.localName !== 'ha-card',
      );
      // A pressable tile (core `press`) is fine only when its own class sets a 40px floor.
      const small = found.filter(
        (el) =>
          !rules.some(
            (r) =>
              [...el.classList].some((cls) => r.selector.endsWith(`.${cls}`)) &&
              (px(r.body, 'min-height') ?? 0) >= 40,
          ),
      );
      expect(
        small.map((el) => `${el.localName}.${el.className}`),
        type,
      ).toEqual([]);
      card.remove();
    }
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

describe('missing entities', () => {
  it('mounts every card against a hass with no states without throwing or logging errors', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const warns = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const h = hass({});
    try {
      for (const type of cardTypes()) {
        const ctor = customElements.get(type) as unknown as CardClass;
        const card = await mountCard(type, ctor.getStubConfig?.(h) ?? {}, h);
        const root = card.shadowRoot!;
        const body = root.querySelector('ha-card');
        expect(body, `${type} renders ha-card`).not.toBeNull();
        const shown =
          body!.textContent.trim() !== '' ||
          body!.querySelector('svg, ha-icon, ha-state-icon, img') !== null;
        expect(shown, `${type} shows an offline or quiet state, not blank`).toBe(true);
        card.remove();
      }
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
