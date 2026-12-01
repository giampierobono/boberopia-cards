import '../src/index';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaNumberCard, numberMood } from '../src/cards/number';
import { collectActions, ent, hass, mountCard, root, tap } from './helpers';

const TAG = 'boberopia-number';
const ID = 'number.example_target';
const st = (state: string, attrs: Record<string, unknown> = {}, id = ID) => ({
  [id]: ent(state, { friendly_name: 'Target', min: 16, max: 30, step: 0.5, ...attrs }, id),
});
const mount = (cfg: Record<string, unknown> = {}, h = hass(st('20.5'))) =>
  mountCard<BoberopiaNumberCard>(TAG, { entity: ID, ...cfg }, h);
const btns = (c: HTMLElement) => [...root(c).querySelectorAll<HTMLButtonElement>('.brick-btn')];
const val = (c: HTMLElement) => root(c).querySelector<HTMLElement>('.step-val')!;
const text = (el: Element) => el.textContent.replace(/\s+/g, ' ').trim();
const mood = (c: HTMLElement) =>
  /mood-(\w+)/.exec(
    root(c)
      .querySelector('.entity-head')!
      .querySelector('svg, .head-badge')!
      .getAttribute('class')!,
  )![1];
const sheet = () =>
  (BoberopiaNumberCard.styles as unknown[])
    .flat(Infinity as 1)
    .map(String)
    .join('\n');

afterEach(() => {
  document.body.replaceChildren();
});

describe('boberopia-number', () => {
  it('shows No entity without an entity or state, with an offline head when one is set', async () => {
    const a = await mountCard<BoberopiaNumberCard>(TAG, {}, hass({}));
    expect(root(a).querySelector('.none')!.textContent).toBe('No entity');
    expect(root(a).querySelector('.entity-head')).toBeNull();
    const b = await mount({}, hass({}));
    expect(root(b).querySelector('.none')!.textContent).toBe('No entity');
    expect(btns(b)).toEqual([]);
    expect(mood(b)).toBe('offline');
  });

  it('is − and + bricks around the value, at least 40px and never overflowing', async () => {
    const c = await mount();
    expect(btns(c).map((b) => b.textContent.trim())).toEqual(['−', '+']);
    expect(sheet()).toMatch(/\.step \{[^}]*grid-template-columns: 48px minmax\(0, 1fr\) 48px/);
    expect(sheet()).toMatch(/\.step-val \{[^}]*min-height: 40px/);
    expect(sheet()).toMatch(/\.step-val \{[^}]*overflow-wrap: anywhere/);
    expect(mood(c)).toBe('happy');
  });

  it('takes the step from config, then attribute, then 1; decimals follow the step', async () => {
    const h = hass(st('20.5'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    expect(text(val(c))).toBe('20.5');
    tap(btns(c)[1]);
    expect(spy).toHaveBeenLastCalledWith('number', 'set_value', { entity_id: ID, value: 21 });
    const h2 = hass(st('20'));
    const spy2 = vi.spyOn(h2, 'callService');
    const k = await mount({ step: 2 }, h2);
    expect(text(val(k))).toBe('20');
    tap(btns(k)[1]);
    expect(spy2).toHaveBeenLastCalledWith('number', 'set_value', { entity_id: ID, value: 22 });
    const n = await mount({ step: null }, h);
    expect(text(val(n))).toBe('20.5');
    const d = await mount({}, hass(st('5', { step: undefined, min: undefined, max: undefined })));
    expect(text(val(d))).toBe('5');
  });

  it('calls the core once per tap, with no timer of its own', async () => {
    vi.useFakeTimers();
    const h = hass(st('20.5'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    tap(btns(c)[1]);
    tap(btns(c)[1]);
    expect(spy).toHaveBeenCalledTimes(2);
    expect(vi.getTimerCount()).toBe(0);
    vi.useRealTimers();
  });

  it('minus steps down; the domain follows the entity; no hass-action', async () => {
    const h = hass(st('20.5', {}, 'input_number.t'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mountCard<BoberopiaNumberCard>(TAG, { entity: 'input_number.t' }, h);
    const events = collectActions(c);
    tap(btns(c)[0]);
    expect(spy).toHaveBeenCalledExactlyOnceWith('input_number', 'set_value', {
      entity_id: 'input_number.t',
      value: 20,
    });
    expect(events.length).toBe(0);
    expect(btns(c).every((b) => b.hasAttribute('data-bober-own-action'))).toBe(true);
  });

  it('clamps the step at the bounds', async () => {
    const h = hass(st('29.8'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    tap(btns(c)[1]);
    expect(spy).toHaveBeenCalledWith('number', 'set_value', { entity_id: ID, value: 30 });
  });

  it('disables minus at min and plus at max, with no call', async () => {
    const h = hass(st('16'));
    const spy = vi.spyOn(h, 'callService');
    const lo = await mount({}, h);
    expect(btns(lo).map((b) => b.disabled)).toEqual([true, false]);
    tap(btns(lo)[0]);
    expect(spy).not.toHaveBeenCalled();
    const hi = await mount({}, hass(st('30')));
    expect(btns(hi).map((b) => b.disabled)).toEqual([false, true]);
  });

  it('shows the range only when both bounds are finite, in the profile digits', async () => {
    const both = await mount();
    expect(root(both).querySelector('.range')!.textContent).toBe(' · 16–30');
    const it_ = await mount(
      {},
      hass(st('20.5', { min: 0.5, max: 1000 }), {
        locale: { language: 'it', number_format: 'language' },
      }),
    );
    expect(root(it_).querySelector('.range')!.textContent).toBe(' · 0,5–1.000');
    const one = await mount({}, hass(st('20', { max: undefined })));
    expect(root(one).querySelector('.range')).toBeNull();
    const junk = await mount({}, hass(st('20', { min: 'abc', max: null })));
    expect(btns(junk).map((b) => b.disabled)).toEqual([false, false]);
    expect(root(junk).querySelector('.range')).toBeNull();
  });

  it('unavailable shows -- with the unit, disables both bricks and never calls', async () => {
    const h = hass(st('unavailable', { unit_of_measurement: 'min' }));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    expect(text(val(c))).toBe('-- min');
    expect(val(c).classList).toContain('missing');
    expect(btns(c).every((b) => b.disabled)).toBe(true);
    tap(btns(c)[0]);
    tap(btns(c)[1]);
    expect(spy).not.toHaveBeenCalled();
    expect(mood(c)).toBe('offline');
  });

  it('shows the unit and formats with the locale', async () => {
    const c = await mount(
      {},
      hass(st('20.5', { unit_of_measurement: '°C' }), {
        locale: { language: 'it', number_format: 'language' },
      }),
    );
    expect(text(val(c))).toBe('20,5 °C');
  });

  it('tapping the value opens more-info, with no hass-action; it is a keyboard button', async () => {
    const c = await mount();
    const events: CustomEvent[] = [];
    c.addEventListener('hass-more-info', (e) => events.push(e as CustomEvent));
    const act = collectActions(c);
    expect(val(c).hasAttribute('data-bober-own-action')).toBe(true);
    expect(val(c).getAttribute('role')).toBe('button');
    expect(val(c).getAttribute('tabindex')).toBe('0');
    tap(val(c));
    expect(events.map((e) => e.detail as unknown)).toEqual([{ entityId: ID }]);
    expect(act.length).toBe(0);
  });

  it('name falls back to friendly_name then the id; truncated text has a title', async () => {
    const c = await mount();
    expect(root(c).querySelector('.name')!.textContent).toBe('Target');
    expect(root(c).querySelector<HTMLElement>('.head-text')!.title).toBe('Target · 16–30');
    const n = await mount({ name: 'TEMP' });
    expect(root(n).querySelector('.name')!.textContent).toBe('TEMP');
    const i = await mount({}, hass(st('1', { friendly_name: undefined })));
    expect(root(i).querySelector('.name')!.textContent).toBe(ID);
  });

  it('lets the creature option win', async () => {
    const c = await mount({ creature: 'tockle' });
    expect(root(c).querySelector<HTMLElement>('.entity-head')!.dataset.creature).toBe('tockle');
  });

  it('numberMood is offline without a number', () => {
    expect(numberMood(null)).toBe('offline');
  });

  it('stub type is custom:boberopia-number', () => {
    expect(BoberopiaNumberCard.getStubConfig(hass({})).type).toBe('custom:boberopia-number');
  });
});
