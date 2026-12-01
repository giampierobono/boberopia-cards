import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

import { LEVEL_FILL, PALETTE, type PaletteToken, TYPE_TAGS, v } from '../src/shared/palette';

const TOKENS = Object.keys(PALETTE) as PaletteToken[];

describe('palette', () => {
  it('reads a token through its --boberopia-* variable with the hex fallback', () => {
    expect(v('card')).toBe('var(--boberopia-card, #FFF8EC)');
    expect(v('skyLight')).toBe('var(--boberopia-sky-light, #E4F6FD)');
    expect(v('leafDark')).toBe('var(--boberopia-leaf-dark, #B5DC8A)');
    expect(v('skyDark')).toBe('var(--boberopia-sky-dark, #2F7FB5)');
  });

  it('has the full token set', () => {
    expect(TOKENS.sort()).toEqual(
      [
        'card',
        'outline',
        'ink',
        'muted',
        'page',
        'mint',
        'peach',
        'butter',
        'beige',
        'cream',
        'fine',
        'watch',
        'alert',
        'sky',
        'skyLight',
        'skyDark',
        'wood',
        'leaf',
        'leafDark',
        'leafInk',
        'heatInk',
        'cheek',
        'petal',
      ].sort(),
    );
  });

  it.each(TOKENS)('%s has a 6-digit hex fallback', (token) => {
    expect(PALETTE[token].fallback).toMatch(/^#[0-9A-F]{6}$/);
    expect(PALETTE[token].cssVar).toMatch(/^--boberopia-[a-z-]+$/);
  });

  it('keeps the fixed look values', () => {
    const fixed: Partial<Record<PaletteToken, string>> = {
      card: '#FFF8EC',
      outline: '#5A4636',
      ink: '#4A3828',
      muted: '#8A7462',
      page: '#C6E8C4',
      mint: '#BDE7C8',
      peach: '#FFCBA8',
      butter: '#FFE08A',
      beige: '#E6D8C3',
      cream: '#FFF8EC',
      fine: '#7FC77F',
      watch: '#F2C94C',
      alert: '#E8655A',
    };
    for (const [token, hex] of Object.entries(fixed)) {
      expect(PALETTE[token as PaletteToken].fallback, token).toBe(hex);
    }
  });

  it('is frozen', () => {
    expect(Object.isFrozen(PALETTE)).toBe(true);
    expect(Object.isFrozen(PALETTE.card)).toBe(true);
  });

  it('gives SPARK ink text for contrast and the other tags white text', () => {
    expect(TYPE_TAGS.SPARK.text).toBe('#4A3828');
    for (const tag of ['HEAT', 'WATER', 'LEAF', 'STONE'] as const) {
      expect(TYPE_TAGS[tag].text, tag).toBe('#FFFFFF');
    }
    expect(TYPE_TAGS.HEAT.bg).toBe('#F08A4B');
    expect(TYPE_TAGS.WATER.bg).toBe('#4FA3D9');
    expect(TYPE_TAGS.LEAF.bg).toBe('#6CB86A');
    expect(TYPE_TAGS.SPARK.bg).toBe('#F2C94C');
    expect(TYPE_TAGS.STONE.bg).toBe('#A0784F');
  });

  it('maps energy levels to the bar fills, with off as dusty beige', () => {
    expect(LEVEL_FILL).toEqual({
      fine: v('fine'),
      watch: v('watch'),
      alert: v('alert'),
      off: v('beige'),
    });
  });
});

// The theme repo, when it is checked out next to this one (not in CI).
const THEME = resolve(__dirname, '..', '..', 'boberopia-theme', 'themes', 'boberopia.yaml');

describe.skipIf(!existsSync(THEME))('palette and theme', () => {
  it('the theme sets every --boberopia-* token to the same hex, and no other', () => {
    const doc = parse(readFileSync(THEME, 'utf8')) as Record<string, Record<string, unknown>>;
    const [theme] = Object.values(doc);
    const fromTheme = Object.fromEntries(
      Object.entries(theme)
        .filter(([key]) => key.startsWith('boberopia-'))
        .map(([key, hex]) => [key, String(hex).toUpperCase()]),
    );
    const fromCards = Object.fromEntries(
      Object.values(PALETTE).map((e) => [e.cssVar.slice(2), e.fallback]),
    );
    expect(fromTheme).toEqual(fromCards);
  });
});
