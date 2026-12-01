import '../src/index';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaSelectCard } from '../src/cards/select';
import { collectActions, ent, hass, mountCard, root, tap } from './helpers';

const TAG = 'boberopia-select';
const ID = 'input_select.example_mode';
const OPTS = ['low', 'high_speed', 'off'];
const st = (state: string, attrs: Record<string, unknown> = { options: OPTS }) => ({
  [ID]: ent(state, { friendly_name: 'Fan mode', ...attrs }, ID),
});
const mount = (cfg: Record<string, unknown> = {}, h = hass(st('high_speed'))) =>
  mountCard<BoberopiaSelectCard>(TAG, { entity: ID, ...cfg }, h);
const btns = (c: HTMLElement) => [
  ...root(c).querySelectorAll<HTMLButtonElement>('.seg .brick-btn'),
];
const seg = (c: HTMLElement) => root(c).querySelector<HTMLElement>('.seg')!;
const mood = (c: HTMLElement) =>
  /mood-(\w+)/.exec(
    root(c)
      .querySelector('.entity-head')!
      .querySelector('svg, .head-badge')!
      .getAttribute('class')!,
  )![1];
const sheet = () =>
  (BoberopiaSelectCard.styles as unknown[])
    .flat(Infinity as 1)
    .map(String)
    .join('\n');

afterEach(() => {
  document.body.replaceChildren();
});

describe('boberopia-select', () => {
  it('shows No entity in coral without an entity or state', async () => {
    const a = await mountCard<BoberopiaSelectCard>(TAG, {}, hass({}));
    expect(root(a).querySelector('.none')!.textContent).toBe('No entity');
    expect(root(a).querySelector('.entity-head')).toBeNull();
    const b = await mount({}, hass({}));
    expect(root(b).querySelector('.none')!.textContent).toBe('No entity');
    expect(btns(b)).toEqual([]);
    expect(mood(b)).toBe('offline');
  });

  it('renders without option bricks when the options attribute is not a list', async () => {
    for (const options of ['low,high', 3, { a: 1 }, null]) {
      const c = await mount({}, hass(st('low', { options })));
      expect(root(c).querySelector('.current')!.textContent).toBe('Low');
      expect(btns(c)).toEqual([]);
    }
  });

  it('follows attributes.options and lights the current one butter', async () => {
    const c = await mount();
    expect(btns(c).map((b) => b.textContent.trim())).toEqual(['low', 'high speed', 'off']);
    expect(btns(c).map((b) => b.classList.contains('lit'))).toEqual([false, true, false]);
    expect(btns(c).map((b) => b.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false']);
    expect(btns(c).every((b) => b.hasAttribute('data-bober-own-action'))).toBe(true);
    expect(btns(c).every((b) => b.tagName === 'BUTTON')).toBe(true);
    expect(mood(c)).toBe('happy');
  });

  it('options config sets subset and order', async () => {
    const c = await mount({ options: ['off', 'low'] });
    expect(btns(c).map((b) => b.textContent.trim())).toEqual(['off', 'low']);
  });

  it("shows typed options as written and a select entity's machine options in sentence case", async () => {
    const typed = await mount({}, hass(st('iPhone', { options: ['iPhone', 'iPad'] })));
    expect(btns(typed).map((b) => b.textContent.trim())).toEqual(['iPhone', 'iPad']);
    expect(root(typed).querySelector('.current')!.textContent).toBe('iPhone');
    const S = 'select.example_mode';
    const machine = hass({ [S]: ent('high_speed', { options: OPTS }, S) });
    const sel = await mountCard<BoberopiaSelectCard>(TAG, { entity: S }, machine);
    expect(btns(sel).map((b) => b.textContent.trim())).toEqual(['Low', 'High speed', 'Off']);
    expect(root(sel).querySelector('.current')!.textContent).toBe('High speed');
    const cfg = await mountCard<BoberopiaSelectCard>(
      TAG,
      { entity: S, options: ['iPhone', 'high_speed'] },
      hass({ [S]: ent('iPhone', { options: OPTS }, S) }),
    );
    expect(btns(cfg).map((b) => b.textContent.trim())).toEqual(['iPhone', 'high speed']);
    expect(root(cfg).querySelector('.current')!.textContent).toBe('iPhone');
  });

  it('sentence-cases only a machine state that is no option', async () => {
    const c = await mount({}, hass(st('not_listed')));
    expect(root(c).querySelector('.current')!.textContent).toBe('Not listed');
  });

  it('shows the current option and the name, each with a title', async () => {
    const c = await mount();
    const cur = root(c).querySelector<HTMLElement>('.current')!;
    expect(cur.textContent).toBe('high speed');
    expect(cur.title).toBe('high speed');
    const name = root(c).querySelector<HTMLElement>('.name')!;
    expect(name.textContent).toBe('Fan mode');
    expect(name.title).toBe('Fan mode');
    const n = await mount({ name: 'MODE' });
    expect(root(n).querySelector('.name')!.textContent).toBe('MODE');
  });

  it('applies min as --boberopia-seg-min, null-safe', async () => {
    const c = await mount({ min: '80px' });
    expect(seg(c).style.getPropertyValue('--boberopia-seg-min')).toBe('80px');
    const d = await mount({ min: null, options: null });
    expect(seg(d).style.getPropertyValue('--boberopia-seg-min')).toBe('88px');
    expect(btns(d).length).toBe(3);
  });

  it('wraps the option bricks instead of overflowing a narrow card', () => {
    expect(sheet()).toMatch(
      /\.seg \{[^}]*grid-template-columns: repeat\(\s*auto-fit,\s*minmax\(min\(100%, var\(--boberopia-seg-min, 88px\)\), 1fr\)\s*\)/,
    );
    expect(sheet()).toMatch(/\.seg \.brick-btn \{[^}]*min-width: 0/);
    expect(sheet()).toMatch(/\.seg \.brick-btn \{[^}]*overflow-wrap: break-word/);
  });

  it('tapping an option calls select_option and fires no hass-action', async () => {
    const h = hass(st('high_speed'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const events = collectActions(c);
    tap(btns(c)[0]);
    expect(spy).toHaveBeenCalledExactlyOnceWith('input_select', 'select_option', {
      entity_id: ID,
      option: 'low',
    });
    expect(events.length).toBe(0);
  });

  it('uses the select domain for select entities', async () => {
    const h = hass({ 'select.m': ent('a', { options: ['a', 'b'] }, 'select.m') });
    const spy = vi.spyOn(h, 'callService');
    const c = await mountCard<BoberopiaSelectCard>(TAG, { entity: 'select.m' }, h);
    tap(btns(c)[1]);
    expect(spy).toHaveBeenCalledWith('select', 'select_option', {
      entity_id: 'select.m',
      option: 'b',
    });
  });

  it('unavailable disables every brick, greys it, turns the current coral and never calls', async () => {
    const h = hass(st('unavailable'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    expect(btns(c).every((b) => b.disabled && b.classList.contains('off'))).toBe(true);
    const cur = root(c).querySelector('.current')!;
    expect(cur.textContent).toBe('Unavailable');
    expect(cur.classList).toContain('dead');
    expect(sheet()).toMatch(/\.current\.dead,\s*\.none \{[^}]*font-weight: 700/);
    tap(btns(c)[0]);
    expect(spy).not.toHaveBeenCalled();
    expect(mood(c)).toBe('offline');
  });

  it('tapping the name opens more-info', async () => {
    const c = await mount();
    const events: CustomEvent[] = [];
    c.addEventListener('hass-more-info', (e) => events.push(e as CustomEvent));
    const act = collectActions(c);
    const name = root(c).querySelector<HTMLElement>('.name')!;
    expect(name.hasAttribute('data-bober-own-action')).toBe(true);
    tap(name);
    expect(events.length).toBe(1);
    expect(events[0].detail).toEqual({ entityId: ID });
    expect(act.length).toBe(0);
  });

  it('lets the creature option win', async () => {
    const c = await mount({ creature: 'plugsy' });
    expect(root(c).querySelector<HTMLElement>('.entity-head')!.dataset.creature).toBe('plugsy');
  });

  it('stub type is custom:boberopia-select', () => {
    expect(BoberopiaSelectCard.getStubConfig(hass({})).type).toBe('custom:boberopia-select');
  });
});
