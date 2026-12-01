import { MARKUP_CLASSES } from 'bober-core/markup';
import { describe, expect, it } from 'vitest';

import { MARKUP_SIZES, markupStyles } from '../src/shared/markup-styles';
import { mapTerminalColor } from '../src/shared/terminal-map';

const NO_PREFERENCE = '@media (prefers-reduced-motion: no-preference)';
const text = markupStyles.cssText.replace(/\/\*[\s\S]*?\*\//g, '');

/** The bodies of every leaf rule whose selector list includes `.cls`. */
const rulesFor = (cls: string): string[] =>
  [...text.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter((m) => m[1].split(',').some((s) => s.trim() === `.${cls}`))
    .map((m) => m[2]);

/** The no-preference block, by brace depth. */
function motionBlock(): string {
  const at = text.indexOf(NO_PREFERENCE);
  expect(at).toBeGreaterThan(-1);
  let depth = 0;
  for (let i = text.indexOf('{', at); i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) return text.slice(at, i + 1);
  }
  return text.slice(at);
}

describe('markupStyles', () => {
  it.each([...MARKUP_CLASSES])('has a rule for .%s', (cls) => {
    expect(rulesFor(cls).length).toBeGreaterThan(0);
  });

  it.each([
    ['g', 'green'],
    ['c', 'cyan'],
    ['a', 'amber'],
    ['r', 'red'],
    ['d', 'dim'],
    ['w', 'bright'],
  ])('colours .%s like the colour map maps --bober-%s', (cls, name) => {
    const hue = mapTerminalColor(`var(--bober-${name})`)!;
    expect(hue.startsWith('var(--bober-')).toBe(false);
    expect(rulesFor(cls).join(';')).toContain(`color: ${hue};`);
  });

  it('has no neon glow', () => {
    expect(text).not.toContain('text-shadow');
  });

  it('animates alarm and blink by opacity only, and only when motion is welcome', () => {
    const block = motionBlock();
    const outside = text.replace(block, '');
    expect(outside).not.toMatch(/animation|transition|@keyframes/);
    expect(block).toMatch(/\.blink \{\s*animation: boberopia-markup-blink /);
    expect(block).toMatch(/\.alarm \{\s*animation: boberopia-markup-alarm /);
    for (const name of ['blink', 'alarm']) {
      expect(block).toContain(`@keyframes boberopia-markup-${name}`);
    }
    const props = [...block.matchAll(/@keyframes[^{]+\{([\s\S]*?\}\s*)\}/g)].flatMap((m) =>
      [...m[1].matchAll(/([\w-]+)\s*:/g)].map((p) => p[1]),
    );
    expect(props.length).toBeGreaterThan(0);
    expect(new Set(props)).toEqual(new Set(['opacity']));
  });

  it('sizes the t- classes from the fixed scale', () => {
    expect(MARKUP_SIZES).toEqual({
      't-xs': '0.8em',
      't-s': '0.9em',
      't-m': '1.15em',
      't-l': '1.5em',
      't-xl': '2.2em',
    });
    for (const [cls, size] of Object.entries(MARKUP_SIZES)) {
      expect(rulesFor(cls).join(';'), cls).toContain(`font-size: ${size};`);
    }
    // Every t- size class is on the scale; the other t- classes lay out.
    const sized = MARKUP_CLASSES.filter((c) => /^t-(xs|s|m|l|xl)$/.test(c));
    expect(sized.sort()).toEqual(Object.keys(MARKUP_SIZES).sort());
  });
});
