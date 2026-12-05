import { describe, expect, it } from 'vitest';

import {
  barStyles,
  boberopiaStyles,
  bubbleStyles,
  buttonStyles,
  creatureStyles,
} from '../src/shared/styles';

/** The text of one rule block: from the selector to its closing brace. */
function block(css: string, selector: string): string {
  const start = css.indexOf(selector);
  expect(start, selector).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf('}', start) + 1);
}

describe('base styles', () => {
  const base = boberopiaStyles.cssText;

  it('draws the brick card', () => {
    expect(base).toContain('0 7px 0');
    expect(base).toContain('border-radius: 12px');
    expect(block(base, '\n  ha-card {')).toContain('padding: 16px');
  });

  it('leaves room above the card for a peeking creature', () => {
    expect(block(base, ':host {')).toContain('padding-top: 34px');
  });

  it('uses the rounded font stack', () => {
    expect(base).toContain("'Fredoka', 'Nunito', 'Segoe UI Rounded', system-ui, sans-serif");
  });

  it('stretches to the grid cell when the core asks it to fill', () => {
    expect(base).toContain(':host([data-bober-fill])');
    expect(block(base, ':host([data-bober-fill]) ha-card')).toContain('height: 100%');
  });

  it('turns every animation and transition off under reduced motion', () => {
    const at = base.indexOf('prefers-reduced-motion: reduce');
    expect(at).toBeGreaterThanOrEqual(0);
    const media = base.slice(at, base.indexOf('}', at));
    expect(media).toContain('animation: none !important');
    expect(media).toContain('transition: none !important');
  });
});

describe('component styles', () => {
  it('gives brick buttons a 40px touch height, the fills and a squash on press', () => {
    const css = buttonStyles.cssText;
    expect(block(css, '.brick-btn {')).toContain('min-height: 40px');
    for (const variant of ['.go', '.close', '.lit', '.off', '.neutral']) {
      expect(css).toContain(`.brick-btn${variant}`);
    }
    expect(css).toMatch(/\.brick-btn:active:not\(\[disabled\]\)\s*\{[^}]*translateY\(4px\)/);
    expect(block(css, '.brick-btn[disabled]')).toContain('opacity: 0.5');
  });

  it('only transitions transform on buttons', () => {
    expect(buttonStyles.cssText).toMatch(/transition: transform/);
    expect(buttonStyles.cssText).not.toMatch(/transition:[^;]*box-shadow/);
  });

  it('draws energy bars, tags, bubbles and creatures', () => {
    expect(barStyles.cssText).toContain('.energy .fill');
    expect(block(barStyles.cssText, '.energy {')).toContain('border-radius: 999px');
    expect(block(boberopiaStyles.cssText, '.identity .type-chip {')).toContain(
      'border-radius: 999px',
    );
    expect(bubbleStyles.cssText).toContain('.bubble');
    expect(bubbleStyles.cssText).toContain('180ms');
    expect(creatureStyles.cssText).toContain('.creature.idle');
    expect(creatureStyles.cssText).toContain('translateY(-2px)');
    expect(creatureStyles.cssText).toMatch(/3s ease-in-out/);
  });
});
