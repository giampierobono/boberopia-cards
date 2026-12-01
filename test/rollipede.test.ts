import '../src/creatures/index';

import { html, render, type SVGTemplateResult } from 'lit';
import { describe, expect, it } from 'vitest';

import { creatureFor } from '../src/creatures/registry';
import { rollipede } from '../src/creatures/rollipede';
import type { Mood } from '../src/creatures/types';

/** Draws body art into a detached svg and returns it. */
function draw(art: SVGTemplateResult): SVGSVGElement {
  const host = document.createElement('div');
  render(html`<svg viewBox="0 0 96 72">${art}</svg>`, host);
  return host.querySelector('svg')!;
}

/** The segment group's inline transform for a mood and an unroll value. */
function transformAt(unroll: number | undefined, mood: Mood = 'happy'): string {
  const pose = unroll === undefined ? undefined : { unroll };
  const g = draw(rollipede.body(mood, pose)).querySelector('.rollipede-segments');
  expect(g).not.toBeNull();
  return g!.getAttribute('style') ?? '';
}

/**
 * The static markup of a template and everything nested in it. happy-dom drops the text
 * of a `<style>` inside an `<svg>` (browsers keep it), so the style is checked here.
 */
function templateText(t: unknown): string {
  if (Array.isArray(t)) return t.map(templateText).join('');
  if (t && typeof t === 'object' && 'strings' in t && 'values' in t) {
    const { strings, values } = t as { strings: readonly string[]; values: readonly unknown[] };
    return strings.map((s, i) => s + (i < values.length ? templateText(values[i]) : '')).join('');
  }
  return '';
}

/** The px offset in a `translateX(<n>px)` transform. */
function offset(style: string): number {
  const m = /transform:\s*translateX\((-?[\d.]+)px\)/.exec(style);
  expect(m, style).not.toBeNull();
  return Number(m![1]);
}

describe('Rollipede', () => {
  it('has its dex entry', () => {
    expect(rollipede.id).toBe('rollipede');
    expect(rollipede.dexNo).toBe(4);
    expect(rollipede.tag).toBe('STONE');
    expect(rollipede.blurb).toBe('Curls up when the sun gets too bright');
  });

  it('lives on covers', () => {
    expect(creatureFor({ domain: 'cover' }).id).toBe('rollipede');
    expect(creatureFor({ cardType: 'boberopia-covers' }).id).toBe('rollipede');
    expect(rollipede.matches({ domain: 'cover' })).toBe(3);
    expect(rollipede.matches({ cardType: 'boberopia-covers' })).toBe(3);
    expect(rollipede.matches({ domain: 'light' })).toBe(0);
    expect(rollipede.matches({ cardType: 'boberopia-lights' })).toBe(0);
    expect(rollipede.matches({})).toBe(0);
  });

  describe('unroll', () => {
    it('is at rest when fully unrolled, and by default', () => {
      expect(transformAt(1)).toContain('transform: translateX(0px)');
      expect(transformAt(undefined)).toBe(transformAt(1));
    });

    it('slides the segments toward the head as it rolls up', () => {
      const [o0, oHalf, o1] = [0, 0.5, 1].map((u) => offset(transformAt(u)));
      expect(o1).toBe(0);
      expect(oHalf).toBeLessThan(0);
      expect(o0).toBeLessThan(oHalf);
      expect(Math.abs(o0)).toBeGreaterThan(Math.abs(oHalf));
    });

    it('clamps out-of-range values', () => {
      expect(transformAt(-1)).toBe(transformAt(0));
      expect(transformAt(2)).toBe(transformAt(1));
      expect(transformAt(Number.NaN)).toBe(transformAt(1));
    });

    it('stays curled up while asleep, whatever the unroll', () => {
      const markup = (u: number): string => draw(rollipede.body('asleep', { unroll: u })).outerHTML;
      expect(markup(0)).toBe(markup(1));
      expect(offset(transformAt(1, 'asleep'))).toBe(offset(transformAt(0)));
    });

    it('animates the slide only when motion is welcome', () => {
      const text = templateText(rollipede.body('happy'));
      const css = /<style>([^<]*)<\/style>/.exec(text)?.[1] ?? '';
      expect(css).toMatch(
        /@media \(prefers-reduced-motion: no-preference\)\s*{\s*\.rollipede-segments\s*{\s*transition: transform 600ms ease-out;?\s*}\s*}/,
      );
      // No transition outside that media query.
      expect(css.replace(/@media[^{]*{[^}]*}\s*}/, '')).not.toMatch(/transition/);
    });
  });
});

describe('Rollipede walk hooks', () => {
  it('names its feet and eyes with the generic hooks so a resident can step and blink them', () => {
    const svg = draw(rollipede.body('happy', { unroll: 1 }));
    expect(svg.querySelectorAll('.creature-foot-a')).toHaveLength(2);
    expect(svg.querySelectorAll('.creature-foot-b')).toHaveLength(1);
    expect(svg.querySelectorAll('.creature-eyes')).toHaveLength(1);
    expect(draw(rollipede.body('busy')).querySelectorAll('.creature-eyes')).toHaveLength(1);
    expect(svg.querySelector('[class^="rollipede-foot"], .rollipede-eyes')).toBeNull();
  });
});
