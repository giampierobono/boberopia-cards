import { describe, expect, it } from 'vitest';

import { v } from '../src/shared/palette';
import { mapTerminalColor } from '../src/shared/terminal-map';

const CASES: [string, string, string][] = [
  ['#00ff9c', 'green', v('leafDark')],
  ['#00e5ff', 'cyan', v('skyDark')],
  ['#ffb000', 'amber', '#F08A4B'],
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

  it('maps the coral and the HEAT orange to the fixed look values', () => {
    expect(v('alert')).toBe('var(--boberopia-alert, #E8655A)');
    expect(mapTerminalColor('#ffb000')).toBe('#F08A4B');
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
