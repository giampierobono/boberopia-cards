import '../src/index';

import { setpointLevel, type SetpointModel } from 'bober-core/cards/setpoint';
import type { HomeAssistant } from 'bober-core/types';
import { afterEach, describe, expect, it } from 'vitest';

import { BoberopiaSetpointCard, setpointLook, VERDICT_TEXT } from '../src/cards/setpoint';
import { creatureFor } from '../src/creatures/registry';
import { LEVEL_FILL } from '../src/shared/palette';
import { collectActions, ent, hass, mountCard, root } from './helpers';

const TAG = 'boberopia-setpoint';
const E = 'sensor.example_humidity';
const T = 'select.example_target';
const st = (v: string, t: string | null = '50', attrs: Record<string, unknown> = {}) => ({
  [E]: ent(v, { unit_of_measurement: '%', ...attrs }, E),
  ...(t === null ? {} : { [T]: ent(t, {}, T) }),
});
const mount = (cfg: Record<string, unknown> = {}, h: HomeAssistant = hass(st('58'))) =>
  mountCard<BoberopiaSetpointCard>(TAG, { entity: E, target_entity: T, ...cfg }, h);
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const style = (c: HTMLElement, sel: string) =>
  (q(c, sel)?.getAttribute('style') ?? '').replace(/\s/g, '');
const verdict = (c: HTMLElement) => q(c, '.sp-verdict')!;
const creatureOf = (c: HTMLElement) => q(c, '.peek .creature')!;
const bubble = (c: HTMLElement) => q(c, '.peek-bubble .bubble')!;

afterEach(() => {
  document.body.replaceChildren();
});

describe('setpoint words', () => {
  it('names each verdict', () => {
    const below = { direction: 'below', tolerance: 5 } as const;
    const text = (v: number | null, t: number | null, c: object = below) =>
      VERDICT_TEXT[setpointLevel(v, t, c).verdict];
    expect(text(58, 50)).toBe('Above target');
    expect(text(45, 50)).toBe('On target');
    expect(text(40, 50, { direction: 'both', tolerance: 5 })).toBe('Below target');
    expect(text(40, null)).toBe('No target');
    expect(text(null, 50)).toBe('No data');
  });
});

describe('setpoint look', () => {
  const thermole = creatureFor({ cardType: TAG });
  const m = (extra: Partial<SetpointModel> = {}) =>
    ({ value: 21, level: 'ok', ...extra }) as SetpointModel;
  const C = 'climate.example';
  const climate = (state: string, attrs: Record<string, unknown> = {}) =>
    ent(state, { friendly_name: 'Thermostat', ...attrs }, C);

  it('is busy and walks while heating or cooling', () => {
    for (const action of ['heating', 'cooling']) {
      const s = climate('heat', { hvac_action: action });
      expect(setpointLook(thermole, m(), s, undefined, C)).toEqual({
        mood: 'busy',
        bubble: null,
        walk: true,
      });
    }
  });

  it('reads the action from the target entity too', () => {
    const t = climate('heat', { hvac_action: 'heating' });
    expect(setpointLook(thermole, m(), ent('21', {}, E), t, E).mood).toBe('busy');
  });

  it('sleeps when off', () => {
    expect(setpointLook(thermole, m(), climate('off'), undefined, C)).toEqual({
      mood: 'asleep',
      bubble: null,
      walk: false,
    });
    const idle = climate('heat', { hvac_action: 'off' });
    expect(setpointLook(thermole, m(), idle, undefined, C).mood).toBe('asleep');
  });

  it('is happy and parked when idle on target', () => {
    const s = climate('heat', { hvac_action: 'idle' });
    expect(setpointLook(thermole, m(), s, undefined, C)).toEqual({
      mood: 'happy',
      bubble: null,
      walk: false,
    });
  });

  it('is worried far off target, even while heating', () => {
    const s = climate('heat', { hvac_action: 'heating' });
    expect(setpointLook(thermole, m({ level: 'bad' }), s, undefined, C).mood).toBe('worried');
  });

  it('is offline for a missing or unavailable entity, quietly when unknown', () => {
    expect(setpointLook(thermole, m(), undefined, undefined, C)).toEqual({
      mood: 'offline',
      bubble: `${C}: I can't reach this device`,
      walk: false,
    });
    expect(setpointLook(thermole, m(), climate('unavailable'), undefined, C).bubble).toBe(
      "Thermostat: I can't reach this device",
    );
    expect(setpointLook(thermole, m(), climate('unknown'), undefined, C).bubble).toBeNull();
  });
});

describe('boberopia-setpoint', () => {
  it('renders title, value, target, unit and verdict', async () => {
    const c = await mount({ title: 'Humidity', source: 'rh', direction: 'below' });
    expect(q(c, '.title-text')!.textContent).toBe('Humidity');
    expect(q(c, '.source')!.textContent).toBe('rh');
    expect(q(c, '.sp-cur')!.textContent.trim()).toBe('58%');
    expect(q(c, '.sp-tgt')!.textContent.trim()).toBe('50%');
    expect(verdict(c).textContent).toBe('Above target');
    expect(verdict(c).classList.contains('watch')).toBe(true);
  });

  it('colours the verdict and the fill by level', async () => {
    const bad = await mount({ direction: 'below' }, hass(st('70')));
    expect(verdict(bad).classList.contains('alert')).toBe(true);
    expect(q(bad, '.fill')!.style.background).toBe(LEVEL_FILL.alert);
    const ok = await mount({ direction: 'below' }, hass(st('45')));
    expect(verdict(ok).classList.contains('fine')).toBe(true);
    expect(q(ok, '.fill')!.style.background).toBe(LEVEL_FILL.fine);
  });

  it('a fixed target wins over target_entity; null falls back', async () => {
    const c = await mount({ target: 70 }, hass(st('70', '10')));
    expect(q(c, '.sp-tgt')!.textContent).toContain('70');
    expect(verdict(c).textContent).toBe('On target');
    const n = await mount({ target: null }, hass(st('70', '10')));
    expect(q(n, '.sp-tgt')!.textContent).toContain('10');
  });

  it('reads attributes for value and target', async () => {
    const h = hass({ [E]: ent('x', { rh: 33 }, E), [T]: ent('x', { goal: 30 }, T) });
    const c = await mount({ attribute: 'rh', target_attribute: 'goal' }, h);
    expect(q(c, '.sp-cur')!.textContent).toContain('33');
    expect(q(c, '.sp-tgt')!.textContent).toContain('30');
  });

  it('shows the low–high range of a heat_cool thermostat around its midpoint', async () => {
    const attrs = { current_temperature: 21, target_temp_low: 20, target_temp_high: 24 };
    const c = await mount(
      { attribute: 'current_temperature', target_attribute: 'temperature' },
      hass({ [E]: ent('heat_cool', attrs, E), [T]: ent('heat_cool', attrs, T) }),
    );
    expect(q(c, '.sp-tgt')!.textContent).toContain('22');
    expect(q(c, '.sp-range')!.textContent).toBe('20–24');
    expect(verdict(c).textContent).toBe('On target');
  });

  it('places band, fill and target flag per direction, clamped to the scale', async () => {
    const opts = { min: 20, max: 80, tolerance: 5 };
    const below = await mount({ ...opts, direction: 'below' });
    expect(style(below, '.band')).toContain('left:0%');
    expect(style(below, '.band')).toContain('width:58.333%');
    const above = await mount({ ...opts, direction: 'above' });
    expect(style(above, '.band')).toContain('left:41.667%');
    expect(style(above, '.band')).toContain('width:58.333%');
    const both = await mount({ ...opts, direction: 'both' });
    expect(style(both, '.band')).toContain('left:41.667%');
    expect(style(both, '.band')).toContain('width:16.666%');
    expect(style(both, '.fill')).toContain('width:63.333%');
    expect(style(both, '.tgt')).toContain('left:50%');
    const out = await mount({ min: 60, max: 80 }, hass(st('10', '200')));
    expect(style(out, '.fill')).toContain('width:0%');
    expect(style(out, '.tgt')).toContain('left:100%');
  });

  it('min/max null use 0 and 100; tolerance null is 5', async () => {
    const c = await mount({ min: null, max: null, tolerance: null }, hass(st('55', '50')));
    expect(style(c, '.fill')).toContain('width:55%');
    expect(verdict(c).textContent).toBe('On target');
    expect(q(c, '.sp-lo')!.textContent).toBe('0');
    expect(q(c, '.sp-hi')!.textContent).toBe('100');
  });

  it('max <= min renders without NaN and without throwing', async () => {
    for (const cfg of [
      { min: 50, max: 50 },
      { min: 80, max: 20 },
    ]) {
      const c = await mount(cfg);
      expect(q(c, '.scale')).toBeTruthy();
      expect(root(c).innerHTML).not.toMatch(/NaN|Infinity/);
    }
  });

  it('decimals and locale format the numbers', async () => {
    const h = hass(st('58.456'), { locale: { language: 'it', number_format: 'language' } });
    const c = await mount({ decimals: 1 }, h);
    expect(q(c, '.sp-cur')!.textContent).toContain('58,5');
    expect(q(c, '.sp-tgt')!.textContent).toContain('50,0');
  });

  it('a unit option overrides the entity unit; empty falls back to it', async () => {
    expect(q(await mount({ unit: 'RH' }), '.sp-cur')!.textContent).toContain('RH');
    expect(q(await mount({ unit: '' }), '.sp-cur')!.textContent).toContain('%');
  });

  it('dead states: missing, unavailable, no target', async () => {
    const none = await mount({}, hass({}));
    expect(q(none, '.sp-cur')!.textContent.trim()).toBe('--');
    expect(verdict(none).textContent).toBe('No data');
    expect(q(none, '.fill')).toBeNull();
    expect(creatureOf(none).classList.contains('mood-offline')).toBe(true);
    expect(bubble(none).textContent).toBe(`${E}: I can't reach this device`);
    const un = await mount({}, hass(st('unavailable')));
    expect(verdict(un).textContent).toBe('No data');
    expect(creatureOf(un).classList.contains('mood-offline')).toBe(true);
    const nt = await mount({}, hass(st('50', null)));
    expect(verdict(nt).textContent).toBe('No target');
    expect(q(nt, '.sp-tgt')!.textContent).toContain('--');
    expect(q(nt, '.band')).toBeNull();
    expect(q(nt, '.tgt')).toBeNull();
  });

  describe('resident', () => {
    const C = 'climate.example';
    const thermostat = (state: string, action?: string) =>
      hass({
        [C]: ent(state, { current_temperature: 20, temperature: 21, hvac_action: action }, C),
      });
    const climate = (h: HomeAssistant) =>
      mountCard<BoberopiaSetpointCard>(
        TAG,
        {
          entity: C,
          target_entity: C,
          attribute: 'current_temperature',
          target_attribute: 'temperature',
          min: 10,
          max: 30,
          tolerance: 1,
        },
        h,
      );

    it('is Thermole, busy and walking while heating', async () => {
      const c = await climate(thermostat('heat', 'heating'));
      expect(creatureOf(c).getAttribute('aria-label')).toBe('Thermole');
      expect(creatureOf(c).classList.contains('mood-busy')).toBe(true);
      expect(q(c, '.peek')!.classList.contains('walking')).toBe(true);
      expect(bubble(c).hidden).toBe(true);
    });

    it('sleeps parked when off', async () => {
      const c = await climate(thermostat('off', 'off'));
      expect(creatureOf(c).classList.contains('mood-asleep')).toBe(true);
      expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
    });

    it('is happy and parked on a plain sensor on target', async () => {
      const c = await mount({}, hass(st('52')));
      expect(creatureOf(c).getAttribute('aria-label')).toBe('Thermole');
      expect(creatureOf(c).classList.contains('mood-happy')).toBe(true);
      expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
    });

    it('takes the creature override', async () => {
      const c = await mount({ creature: 'dampling' });
      expect(creatureOf(c).getAttribute('aria-label')).toBe('Dampling');
    });

    it('has no resident and no headroom without an entity', async () => {
      const c = await mountCard<BoberopiaSetpointCard>(TAG, {}, hass({}));
      expect(q(c, '.peek')).toBeNull();
      expect(c.hasAttribute('data-quiet')).toBe(true);
      expect(verdict(c).textContent).toBe('No data');
    });
  });

  it('is read-only like its twin: no buttons, no default action', async () => {
    const c = await mount();
    const events = collectActions(c);
    expect(root(c).querySelectorAll('button, [data-bober-own-action]').length).toBe(0);
    q(c, 'ha-card')!.click();
    expect(events).toEqual([]);
  });

  it('stub type is custom:boberopia-setpoint', () => {
    expect(BoberopiaSetpointCard.getStubConfig(hass({})).type).toBe(`custom:${TAG}`);
  });
});
