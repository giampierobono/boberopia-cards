import { render, type TemplateResult } from 'lit';
import { describe, expect, it } from 'vitest';

import { TYPE_TAGS } from '../src/shared/palette';
import { bubbleStyles } from '../src/shared/styles';
import { renderBubble, renderEnergyBar, renderIdentity } from '../src/shared/ui';

function mount(t: TemplateResult): HTMLElement {
  const el = document.createElement('div');
  render(t, el);
  return el;
}

describe('renderIdentity', () => {
  it.each([
    [4, '#004'],
    [0, '#000'],
    [123, '#123'],
  ])('shows dex number %i as %s', (dexNo, text) => {
    const el = mount(renderIdentity({ dexNo, name: 'Rollipede', tag: 'STONE' }));
    expect(el.querySelector('.dex')!.textContent).toBe(text);
  });

  it('shows the name and the coloured tag pill', () => {
    const el = mount(renderIdentity({ dexNo: 4, name: 'Rollipede', tag: 'SPARK' }));
    expect(el.querySelector('.name')!.textContent).toBe('Rollipede');
    const tag = el.querySelector<HTMLElement>('.type-chip')!;
    expect(tag.textContent).toBe('SPARK');
    expect(tag.getAttribute('style')).toContain(TYPE_TAGS.SPARK.bg);
    expect(tag.getAttribute('style')).toContain(TYPE_TAGS.SPARK.text);
  });

  it('adds the muted subtitle line only when given', () => {
    const plain = mount(renderIdentity({ dexNo: 4, name: 'R', tag: 'STONE' }));
    expect(plain.querySelector('.subtitle')).toBeNull();
    const sub = mount(renderIdentity({ dexNo: 4, name: 'R', tag: 'STONE', subtitle: 'Shutters' }));
    expect(sub.querySelector('.subtitle')!.textContent).toBe('Shutters');
  });
});

describe('renderEnergyBar', () => {
  const width = (pct: number | null): string =>
    mount(renderEnergyBar({ pct, level: 'fine' })).querySelector<HTMLElement>('.fill')!.style.width;

  it.each([
    [60, '60%'],
    [null, '0%'],
    [140, '100%'],
    [-5, '0%'],
  ])('fills %s as %s', (pct, w) => {
    expect(width(pct)).toBe(w);
  });

  it('shows the optional label and value text', () => {
    const el = mount(renderEnergyBar({ pct: 60, level: 'watch', label: 'DONE', valueText: '60%' }));
    expect(el.querySelector('.energy-label')!.textContent).toBe('DONE');
    expect(el.querySelector('.energy-value')!.textContent).toBe('60%');
    const bar = el.querySelector('.energy')!;
    expect(bar.getAttribute('role')).toBe('progressbar');
    expect(bar.getAttribute('aria-valuenow')).toBe('60');
  });

  it('leaves out the label, value and current value when absent', () => {
    const el = mount(renderEnergyBar({ pct: null, level: 'off' }));
    expect(el.querySelector('.energy-label')).toBeNull();
    expect(el.querySelector('.energy-value')).toBeNull();
    expect(el.querySelector('.energy')!.hasAttribute('aria-valuenow')).toBe(false);
  });
});

describe('renderBubble', () => {
  const status = (el: HTMLElement) => el.querySelector<HTMLElement>('[role="status"]')!;

  it('is a bubble inside a status region and escapes its text', () => {
    const el = mount(renderBubble('<b>hi</b>'));
    const region = status(el);
    expect(region.classList.contains('bubble-status')).toBe(true);
    const bubble = region.querySelector<HTMLElement>(':scope > .bubble')!;
    expect(bubble.hasAttribute('role')).toBe(false);
    expect(bubble.textContent).toBe('<b>hi</b>');
    expect(bubble.querySelector('b')).toBeNull();
    expect(bubble.hidden).toBe(false);
    expect(region.textContent).toBe('<b>hi</b>');
  });

  it('keeps the same status node across updates, never hidden; only the bubble hides', () => {
    const el = document.createElement('div');
    render(renderBubble(null), el);
    const region = status(el);
    const bubble = region.querySelector<HTMLElement>('.bubble')!;
    expect(region.hidden).toBe(false);
    expect(region.hasAttribute('hidden')).toBe(false);
    expect(region.textContent).toBe('');
    expect(bubble.hidden).toBe(true);

    render(renderBubble('hello'), el);
    expect(status(el)).toBe(region);
    expect(region.querySelector('.bubble')).toBe(bubble);
    expect(region.hidden).toBe(false);
    expect(bubble.hidden).toBe(false);
    expect(region.textContent).toBe('hello');

    render(renderBubble(null), el);
    expect(status(el)).toBe(region);
    expect(region.hidden).toBe(false);
    expect(region.textContent).toBe('');
    expect(bubble.hidden).toBe(true);
  });

  it('styles the region as a real flex box holding the bubble row, never contents or none', () => {
    const css = bubbleStyles.cssText;
    expect(css).toMatch(
      /\.bubble-status\s*\{\s*display: flex;\s*justify-content: flex-end;\s*width: 100%;\s*\}/,
    );
    expect(css).not.toMatch(/\.bubble-status[^{]*\{[^}]*display: (contents|none)/);
    expect(css).toMatch(/\.bubble\[hidden\]\s*\{\s*display: none;/);
  });
});
