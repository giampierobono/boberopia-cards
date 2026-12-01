import { describe, expect, it } from 'vitest';

import { v } from '../src/shared/palette';
import { mapTerminalColor } from '../src/shared/terminal-map';

const CASES: [string, string, string][] = [
  ['#00ff9c', 'green', v('leafInk')],
  ['#00e5ff', 'cyan', v('skyDark')],
  ['#ffb000', 'amber', v('heatInk')],
  ['#ff3b5c', 'red', v('alert')],
  ['#4f7a66', 'dim', v('muted')],
  ['#e6fff3', 'bright', v('ink')],
  ['#a8ffd2', 'text', v('ink')],
];

describe('mapTerminalColor', () => {
  it.each(CASES)('maps %s and --bober-%s', (hex, name, to) => {
    expect(mapTerminalColor(hex)).toBe(to);
    expect(mapTerminalColor(hex.toUpperCase())).toBe(to);
    expect(mapTerminalColor(`  ${hex} `)).toBe(to);
    expect(mapTerminalColor(`var(--bober-${name})`)).toBe(to);
    expect(mapTerminalColor(`VAR(--BOBER-${name.toUpperCase()})`)).toBe(to);
    expect(mapTerminalColor(`var(--bober-${name}, ${hex})`)).toBe(to);
  });

  it('maps red to the coral of the fixed look values', () => {
    expect(mapTerminalColor('#ff3b5c')).toBe('var(--boberopia-alert, #E8655A)');
  });

  /** WCAG relative luminance of a #RRGGBB colour. */
  const luminance = (hex: string): number => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string): number => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

  it.each(CASES)('maps %s to a colour with at least 3:1 contrast on the cream card', (hex) => {
    const to = mapTerminalColor(hex)!;
    const fallback = /#[0-9A-Fa-f]{6}/.exec(to)![0];
    expect(contrast(fallback, '#FFF8EC')).toBeGreaterThanOrEqual(3);
  });

  it('accepts #rgb, which no terminal colour has, and passes it through', () => {
    // #0f9 is #00ff99, one step off the terminal green; #fff is not a terminal colour.
    expect(mapTerminalColor('#0f9')).toBe('#0f9');
    expect(mapTerminalColor('#FFF')).toBe('#FFF');
  });

  it.each(['#f97316', 'red', 'var(--bober-purple)', 'var(--other)', 'rgb(0, 255, 156)', ''])(
    'passes %j through unchanged',
    (value) => {
      expect(mapTerminalColor(value)).toBe(value);
    },
  );

  it('passes a prototype name through', () => {
    expect(mapTerminalColor('var(--bober-constructor)')).toBe('var(--bober-constructor)');
  });

  it('keeps undefined', () => {
    expect(mapTerminalColor(undefined)).toBeUndefined();
  });
});
