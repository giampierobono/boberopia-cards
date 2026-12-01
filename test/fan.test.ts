import '../src/index';

import { fanModel } from 'bober-core/cards/fan';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaFanCard, fanLook, modeText, spinSeconds } from '../src/cards/fan';
import { creatureFor } from '../src/creatures/registry';
import { collectActions, ent, hass, mountCard, root, tap } from './helpers';

const TAG = 'boberopia-fan';
const ID = 'fan.example';
const fan = (state: string, attrs: Record<string, unknown> = {}, id = ID) => ({
  [id]: ent(
    state,
    { percentage: 66, percentage_step: 33.33, preset_modes: ['auto_mode', 'sleep'], ...attrs },
    id,
  ),
});
const mount = (cfg: Record<string, unknown> = {}, h = hass(fan('on'))) =>
  mountCard<BoberopiaFanCard>(TAG, { entity: ID, ...cfg }, h);
const btns = (c: HTMLElement) => [...root(c).querySelectorAll<HTMLButtonElement>('.brick-btn')];
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const fanCss = () =>
  (BoberopiaFanCard.styles as unknown[])
    .flat(Infinity as 1)
    .map(String)
    .join('\n');
const creatureOf = (c: HTMLElement) => q(c, '.peek .creature')!;
const bubble = (c: HTMLElement) => q(c, '.peek-bubble .bubble')!;

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe('fan words', () => {
  const model = (state: string, attrs: Record<string, unknown> = {}, h = hass({})) =>
    fanModel({ entity: ID }, fan(state, attrs)[ID], h)!;

  it('spin duration follows the percentage', () => {
    expect(spinSeconds(0)).toBe('4.50');
    expect(spinSeconds(100)).toBe('0.40');
    expect(spinSeconds(50)).toBe('1.50');
  });

  it('mode text writes the percentage in the digits of the profile', () => {
    expect(modeText(model('on', {}, hass({}, { locale: { language: 'fa' } })))).toBe('Manual ۶۶%');
  });

  it('mode text', () => {
    expect(modeText(model('off'))).toBe('--');
    expect(modeText(model('on', { preset_mode: 'auto_mode' }))).toBe('Auto mode');
    expect(modeText(model('on'))).toBe('Manual 66%');
    expect(modeText(model('on', { percentage: 0 }))).toBe('On');
    expect(modeText(model('unavailable'))).toBe('--');
  });
});

describe('fan look', () => {
  const breezle = creatureFor({ cardType: TAG });
  const s = (state: string, attrs: Record<string, unknown> = {}) =>
    ent(state, { friendly_name: 'Purifier', ...attrs }, ID);

  it('Breezle lives on the card', () => {
    expect(breezle.id).toBe('breezle');
  });

  it('is busy and walks when on, asleep and parked when off', () => {
    expect(fanLook(breezle, s('on'), ID)).toEqual({ mood: 'busy', bubble: null, walk: true });
    expect(fanLook(breezle, s('off'), ID)).toEqual({ mood: 'asleep', bubble: null, walk: false });
  });

  it('worries about the filter, on or off, and does not walk', () => {
    for (const state of ['on', 'off']) {
      expect(fanLook(breezle, s(state, { filter_life: 5 }), ID)).toEqual({
        mood: 'worried',
        bubble: 'Purifier: time for a new filter',
        walk: false,
      });
    }
  });

  it('is offline when missing or unavailable, quietly when unknown', () => {
    expect(fanLook(breezle, undefined, ID)).toEqual({
      mood: 'offline',
      bubble: `${ID}: I can't reach this device`,
      walk: false,
    });
    expect(fanLook(breezle, s('unavailable'), ID).bubble).toBe(
      "Purifier: I can't reach this device",
    );
    expect(fanLook(breezle, s('unknown'), ID)).toEqual({
      mood: 'offline',
      bubble: null,
      walk: false,
    });
  });
});

describe('boberopia-fan', () => {
  it('without an entity or state: no buttons and no exception; rejects bad lists', async () => {
    const a = await mountCard<BoberopiaFanCard>(TAG, {}, hass({}));
    expect(q(a, '.status')!.textContent).toBe('No entity');
    expect(q(a, '.peek')).toBeNull();
    const b = await mount({}, hass({}));
    expect(btns(b)).toEqual([]);
    expect(creatureOf(b).classList.contains('mood-offline')).toBe(true);
    expect(bubble(b).hidden).toBe(false);
    const el = new BoberopiaFanCard();
    expect(() => {
      el.setConfig({ type: TAG, presets: 'sleep' as unknown as string[] });
    }).toThrow(/presets/);
    expect(() => {
      el.setConfig({ type: TAG, presets: null });
    }).not.toThrow();
  });

  it('title, source and status', async () => {
    const c = await mount({ title: 'Air', source: 'purifier' });
    expect(q(c, '.title-text')!.textContent).toBe('Air');
    expect(q(c, '.link')!.textContent).toContain('purifier');
    expect(q(c, '.status')!.textContent).toBe('On');
    const d = await mount();
    expect(q(d, '.title-text')!.textContent).toBe('Fan');
    expect(q(d, '.link')!.textContent).toContain(ID);
    const off = await mount({}, hass(fan('off')));
    expect(q(off, '.status')!.textContent).toBe('Off');
    const dead = await mount({}, hass(fan('unavailable')));
    expect(q(dead, '.status.offline')!.textContent).toBe('Offline');
  });

  it('Breezle follows the fan: busy and walking when on, asleep when off', async () => {
    const on = await mount();
    expect(creatureOf(on).classList.contains('mood-busy')).toBe(true);
    expect(q(on, '.peek')!.classList.contains('walking')).toBe(true);
    expect(bubble(on).hidden).toBe(true);
    const off = await mount({}, hass(fan('off')));
    expect(creatureOf(off).classList.contains('mood-asleep')).toBe(true);
    expect(q(off, '.peek')!.classList.contains('walking')).toBe(false);
  });

  it('shows the filter bubble from Breezle', async () => {
    const c = await mount({}, hass(fan('on', { filter_life: 4, friendly_name: 'Air purifier' })));
    expect(bubble(c).hidden).toBe(false);
    expect(bubble(c).textContent).toBe('Air purifier: time for a new filter');
    expect(creatureOf(c).classList.contains('mood-worried')).toBe(true);
    expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
  });

  it('the creature override replaces Breezle', async () => {
    const c = await mount({ creature: 'dampling' });
    expect(creatureOf(c).getAttribute('aria-label')).toBe('Dampling');
  });

  it('speed label and meter', async () => {
    const c = await mount();
    expect(root(c).textContent).toContain('Speed 2/3');
    expect(root(c).querySelectorAll('.meter i').length).toBe(0);
    const none = await mount({}, hass(fan('on', { percentage_step: 100 })));
    expect(btns(none).length).toBe(1 + 2);
    const hidden = await mount({ speeds: false });
    const pips = [...root(hidden).querySelectorAll('.meter i')];
    expect(pips.map((b) => b.classList.contains('lit'))).toEqual([true, true, false]);
  });

  it('power calls turn_off when on and turn_on when off', async () => {
    const h = hass(fan('on'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const events = collectActions(c);
    const pwr = btns(c)[0];
    expect(pwr.classList.contains('pwr')).toBe(true);
    expect(pwr.classList.contains('lit')).toBe(true);
    tap(pwr);
    expect(spy).toHaveBeenCalledExactlyOnceWith('fan', 'turn_off', { entity_id: ID });
    expect(events.length).toBe(0);
    const h2 = hass(fan('off'));
    const spy2 = vi.spyOn(h2, 'callService');
    const o = await mount({}, h2);
    expect(btns(o)[0].classList.contains('off')).toBe(true);
    tap(btns(o)[0]);
    expect(spy2).toHaveBeenCalledExactlyOnceWith('fan', 'turn_on', { entity_id: ID });
    expect(btns(o).every((b) => b.hasAttribute('data-bober-own-action'))).toBe(true);
  });

  it('speed bricks set the percentage; they fill up to the speed, the current one is pressed', async () => {
    const h = hass(fan('on'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({ presets: [] }, h);
    const b = btns(c);
    expect(b.length).toBe(4);
    const speeds = b.slice(1);
    expect(speeds.map((x) => x.classList.contains('lit'))).toEqual([true, true, false]);
    expect(speeds.map((x) => x.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false']);
    expect(speeds.map((x) => x.textContent.trim())).toEqual(['1', '2', '3']);
    tap(b[1]);
    expect(spy).toHaveBeenLastCalledWith('fan', 'set_percentage', {
      entity_id: ID,
      percentage: 33,
    });
    tap(b[3]);
    expect(spy).toHaveBeenLastCalledWith('fan', 'set_percentage', {
      entity_id: ID,
      percentage: 100,
    });
  });

  it('presets call set_preset_mode; an active preset unpresses the speeds', async () => {
    const h = hass(fan('on', { preset_mode: 'sleep' }));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const b = btns(c);
    expect(b.length).toBe(1 + 3 + 2);
    expect(b.slice(1, 4).some((x) => x.getAttribute('aria-pressed') === 'true')).toBe(false);
    expect(b[4].textContent.trim()).toBe('Auto mode');
    expect(b[5].classList.contains('lit')).toBe(true);
    tap(b[4]);
    expect(spy).toHaveBeenCalledExactlyOnceWith('fan', 'set_preset_mode', {
      entity_id: ID,
      preset_mode: 'auto_mode',
    });
    const own = await mount({ presets: ['turbo'] });
    expect(btns(own).slice(-1)[0].textContent.trim()).toBe('Turbo');
  });

  it('ignores a preset_modes attribute that is not a list', async () => {
    for (const bad of ['auto', 3, { a: 1 }, null]) {
      const c = await mount({}, hass(fan('on', { preset_modes: bad })));
      expect(btns(c).length).toBe(1 + 3);
    }
  });

  it('renders and sends YAML presets that are not strings as text', async () => {
    const h = hass(fan('on', { preset_mode: '2' }));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({ presets: [1, 2] }, h);
    const b = btns(c).slice(-2);
    expect(b.map((x) => x.textContent.trim())).toEqual(['1', '2']);
    expect(b[1].classList.contains('lit')).toBe(true);
    tap(b[0]);
    expect(spy).toHaveBeenCalledExactlyOnceWith('fan', 'set_preset_mode', {
      entity_id: ID,
      preset_mode: '1',
    });
  });

  it('speeds: false hides the speed bricks', async () => {
    const c = await mount({ speeds: false });
    expect(btns(c).length).toBe(1 + 2);
  });

  it('every button is disabled when dead, and never calls', async () => {
    const h = hass(fan('unavailable'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    expect(btns(c).length).toBeGreaterThan(1);
    expect(btns(c).every((b) => b.disabled)).toBe(true);
    for (const b of btns(c)) tap(b);
    expect(spy).not.toHaveBeenCalled();
    expect(bubble(c).textContent).toContain("I can't reach this device");
  });

  it('the source link opens more-info without the card action', async () => {
    const c = await mount();
    const events: CustomEvent<{ entityId: string }>[] = [];
    c.addEventListener('hass-more-info', (e) =>
      events.push(e as CustomEvent<{ entityId: string }>),
    );
    const act = collectActions(c);
    const link = q(c, '.link')!;
    expect(link.hasAttribute('data-bober-own-action')).toBe(true);
    tap(link);
    expect(events.map((e) => e.detail.entityId)).toEqual([ID]);
    expect(act.length).toBe(0);
  });

  it('the pinwheel turns only when on, at a speed from the percentage', async () => {
    const c = await mount();
    const wheel = q(c, '.wheel')!;
    expect(wheel.classList.contains('spin')).toBe(true);
    expect(wheel.style.getPropertyValue('--boberopia-spin')).toBe('1.15s');
    const off = await mount({}, hass(fan('off')));
    expect(q(off, '.wheel')!.classList.contains('spin')).toBe(false);
  });

  it('keeps the pinwheel node and its phase across hass updates', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(1_000_000_000_000 + 700));
    const c = await mount();
    const el = q(c, '.wheel')!;
    const spinOf = () =>
      `${el.style.getPropertyValue('--boberopia-spin')}|${el.style.getPropertyValue('--boberopia-spin-delay')}`;
    const style = spinOf();
    expect(el.style.getPropertyValue('--boberopia-spin-delay')).toMatch(/^-\d+(\.\d+)?s$/);
    vi.setSystemTime(new Date(1_000_000_000_000 + 5700));
    c.hass = hass(fan('on', { friendly_name: 'changed' }));
    await c.updateComplete;
    expect(q(c, '.wheel')).toBe(el);
    expect(spinOf()).toBe(style);
    // A new speed changes the duration, so the phase is recomputed.
    c.hass = hass(fan('on', { percentage: 33 }));
    await c.updateComplete;
    expect(q(c, '.wheel')).toBe(el);
    expect(el.style.getPropertyValue('--boberopia-spin')).toBe('1.87s');
    expect(spinOf()).not.toBe(style);
    // Off: no delay at all.
    c.hass = hass(fan('off'));
    await c.updateComplete;
    expect(el.style.getPropertyValue('--boberopia-spin-delay')).toBe('');
  });

  it('the spin delay reaches the turning blades through the animation', () => {
    expect(fanCss()).toMatch(/animation-delay: var\(--boberopia-spin-delay, 0s\)/);
  });

  it('controls wrap on a narrow card instead of overflowing', () => {
    const css = fanCss();
    expect(css).toMatch(/\.controls \{[^}]*flex-wrap: wrap/);
    expect(css).toMatch(/\.speeds \{[^}]*display: grid/);
    expect(css).toMatch(/\.speeds \{[^}]*flex-basis: 100%/);
    expect(css).toMatch(
      /\.speeds \{[^}]*grid-template-columns: repeat\(\s*auto-fit,\s*minmax\(min\(100%, 44px\), 1fr\)\s*\)/,
    );
    expect(css).toMatch(/\.speeds \.brick-btn \{[^}]*min-width: 0/);
  });

  it('keeps one speed brick per core step: 10 at a 10% step, 100 at a 1% step', async () => {
    const ten = await mount(
      { presets: [] },
      hass(fan('on', { percentage_step: 10, percentage: 40 })),
    );
    const b10 = [...root(ten).querySelectorAll<HTMLButtonElement>('.speeds .brick-btn')];
    expect(b10).toHaveLength(10);
    expect(b10.filter((b) => b.classList.contains('lit'))).toHaveLength(4);
    const hundred = await mount(
      { presets: [] },
      hass(fan('on', { percentage_step: 1, percentage: 50 })),
    );
    const b100 = [...root(hundred).querySelectorAll<HTMLButtonElement>('.speeds .brick-btn')];
    expect(b100).toHaveLength(100);
    expect(b100[49].getAttribute('aria-pressed')).toBe('true');
  });

  it('stub type is custom:boberopia-fan', () => {
    expect(BoberopiaFanCard.getStubConfig(hass({})).type).toBe('custom:boberopia-fan');
  });
});
