import '../src/creatures/index';

import { render, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';

import { blockle } from '../src/creatures/blockle';
import { rollipede } from '../src/creatures/rollipede';
import type { Mood } from '../src/creatures/types';
import {
  renderResident,
  RESIDENT_TOP_PADDING,
  residentStyles,
  walks,
} from '../src/shared/resident';
import { bubbleStyles } from '../src/shared/styles';

const MOODS: readonly Mood[] = ['happy', 'busy', 'asleep', 'worried', 'offline'];

const host = (): HTMLElement => {
  const el = document.createElement('div');
  document.body.appendChild(el);
  return el;
};

const mount = (t: TemplateResult, el = host()): HTMLElement => {
  render(t, el);
  return el;
};

const track = (el: HTMLElement) => el.querySelector<HTMLElement>('.peek')!;
const status = (el: HTMLElement) => el.querySelectorAll<HTMLElement>('[role="status"]');

/** Every rule body for an exact selector in a sheet. */
const bodiesOf = (css: string, selector: string): string[] =>
  [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter((m) => m[1].trim().replace(/\s+/g, ' ') === selector)
    .map((m) => m[2]);

afterEach(() => {
  document.body.replaceChildren();
});

describe('walks', () => {
  it.each(MOODS)('%s', (mood) => {
    expect(walks(mood)).toBe(mood === 'happy' || mood === 'busy');
  });
});

describe('renderResident', () => {
  it('builds the track, the walker and the facing box around a labelled creature', () => {
    const el = mount(renderResident(rollipede, 'happy', { bubble: null }));
    const walker = track(el).querySelector(':scope > .peek-walker')!;
    const facing = walker.querySelector(':scope > .peek-facing')!;
    const svg = facing.querySelector<SVGElement>(':scope > svg.creature')!;
    expect(svg.classList.contains('mood-happy')).toBe(true);
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toBe('Rollipede');
    expect(el.querySelector('.identity .creature-blurb')?.textContent).toBe(rollipede.blurb);
    expect(svg.getAttribute('width')).toBe('96');
  });

  it('uses the given label and passes the pose to the creature', () => {
    const el = mount(
      renderResident(rollipede, 'happy', {
        bubble: null,
        label: 'Shutter bug',
        pose: { unroll: 0 },
      }),
    );
    expect(el.querySelector('svg.creature')!.getAttribute('aria-label')).toBe('Shutter bug');
    const seg = el.querySelector<SVGGElement>('.rollipede-segments')!;
    expect(seg.getAttribute('style')).toContain('translateX(-29px)');
  });

  it.each(MOODS)('walks when %s only if the card enables it and the mood walks', (mood) => {
    for (const walk of [undefined, false, true]) {
      const el = mount(renderResident(rollipede, mood, { bubble: null, walk }));
      const on = walk === true && walks(mood);
      const cls = [...track(el).classList].sort();
      expect(cls, `${mood} walk=${String(walk)}`).toEqual(
        on ? ['peek', `walk-${mood}`, 'walking'] : ['peek'],
      );
    }
  });

  it('keeps one status node across updates; only the bubble inside hides', () => {
    const el = mount(renderResident(rollipede, 'happy', { bubble: null, walk: true }));
    expect(status(el)).toHaveLength(1);
    const region = status(el)[0];
    expect(region.closest('.peek-bubble')).not.toBeNull();
    expect(region.querySelector<HTMLElement>('.bubble')!.hidden).toBe(true);
    expect(region.textContent).toBe('');

    mount(renderResident(rollipede, 'worried', { bubble: 'Help', walk: true }), el);
    expect(status(el)).toHaveLength(1);
    expect(status(el)[0]).toBe(region);
    expect(region.hidden).toBe(false);
    expect(region.textContent).toBe('Help');

    mount(renderResident(rollipede, 'happy', { bubble: null, walk: true }), el);
    expect(status(el)[0]).toBe(region);
    expect(region.textContent).toBe('');
  });

  it('a resident built from Blockle walks too: the hooks are generic', () => {
    const el = mount(renderResident(blockle, 'busy', { bubble: null, walk: true }));
    expect(track(el).classList.contains('walk-busy')).toBe(true);
    const svg = el.querySelector('.peek-facing svg.creature')!;
    expect(svg.querySelectorAll('.creature-foot-a').length).toBeGreaterThan(0);
    expect(svg.querySelectorAll('.creature-foot-b').length).toBeGreaterThan(0);
    expect(svg.querySelectorAll('.creature-eyes')).toHaveLength(1);
  });
});

describe('residentStyles', () => {
  const css = residentStyles.cssText;

  it('leaves room above the card for the peek', () => {
    expect(RESIDENT_TOP_PADDING).toBe(54);
    expect(css).toMatch(/:host\s*\{\s*padding-top: 54px;/);
    expect(css).toMatch(/\.peek\s*\{[^}]*top: -54px;/);
  });

  it('never catches a tap on the track', () => {
    expect(css).toMatch(/\.peek\s*\{[^}]*pointer-events: none/);
    expect(css).toMatch(/\.peek \.creature\s*\{[^}]*pointer-events: none/);
    expect(css).toMatch(/\.peek-bubble\s*\{[^}]*pointer-events: none/);
  });

  it('a track across the top and a walker box that rests at the right end', () => {
    expect(css).toMatch(/\.peek\s*\{[^}]*position: absolute;[^}]*left: 16px;[^}]*right: 16px;/);
    expect(css).toMatch(
      /\.peek-walker\s*\{[^}]*width: calc\(100% - 96px\);[^}]*transform: translateX\(100%\)/,
    );
  });

  it('steps and blinks the generic hooks, with the walk keyframes, only under no-preference', () => {
    const at = css.indexOf('@media (prefers-reduced-motion: no-preference)');
    expect(at).toBeGreaterThanOrEqual(0);
    expect(css.slice(0, at)).not.toMatch(/animation/);
    const motion = css.slice(at);
    for (const w of ['happy', 'busy']) {
      for (const hook of ['.peek-walker', '.peek-facing', '.creature-foot-a', '.creature-foot-b']) {
        expect(motion).toContain(`.peek.walk-${w} ${hook}`);
      }
      expect(motion).toContain(`@keyframes boberopia-walk-${w}`);
    }
    expect(motion).toMatch(/\.peek\.walking \.creature-eyes\s*\{\s*animation: boberopia-blink/);
    expect(motion).not.toMatch(/\.peek\.walk-[^{]*rollipede/);
  });

  it('the status region is a real flex box that holds the bubble row, never contents or none', () => {
    const all = `${bubbleStyles.cssText}\n${css}`;
    const region = bodiesOf(all, '.bubble-status').join(';');
    expect(region).toMatch(/display: flex;/);
    expect(region).toMatch(/justify-content: flex-end;/);
    expect(region).toMatch(/width: 100%;/);
    expect(all).not.toMatch(/\.bubble-status[^{]*\{[^}]*display: (contents|none)/);
    // The bubble row is now the region's: the wrapper around it is a plain block.
    const peekBubble = bodiesOf(css, '.peek-bubble').join(';');
    expect(peekBubble).toMatch(/display: block;/);
    expect(peekBubble).not.toMatch(/display: flex/);
  });
});
