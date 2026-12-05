import '../src/index';

import { type GaugeModel, gaugeModel } from 'bober-core/cards/gauges';
import type { HomeAssistant } from 'bober-core/types';
import { afterEach, describe, expect, it } from 'vitest';

import {
  BoberopiaGaugesCard,
  footerText,
  GAUGE_ENERGY,
  gaugeBar,
  gaugesLook,
} from '../src/cards/gauges';
import { creatureFor } from '../src/creatures/registry';
import { LEVEL_FILL } from '../src/shared/palette';
import { ent, hass, mountCard, root } from './helpers';

const TAG = 'boberopia-gauges';
const A = 'sensor.example_cpu';
const B = 'sensor.example_memory';

afterEach(() => {
  document.body.replaceChildren();
});

const item = (extra: Record<string, unknown> = {}) => ({ entity: A, label: 'CPU', ...extra });
const mount = (config: Record<string, unknown>, h: HomeAssistant = hass({})) =>
  mountCard<BoberopiaGaugesCard>(TAG, config, h);

const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const qa = (c: HTMLElement, sel: string) => [...root(c).querySelectorAll<HTMLElement>(sel)];
const values = (c: HTMLElement) => qa(c, '.energy-value').map((e) => e.textContent);
const levels = (c: HTMLElement) => qa(c, '.gauge').map((e) => e.className.replace('gauge ', ''));
const creatureOf = (c: HTMLElement) => q(c, '.peek .creature');
const bubble = (c: HTMLElement) => q(c, '.peek-bubble .bubble')!;

const model = (extra: Partial<GaugeModel> = {}): GaugeModel => ({
  level: 'ok',
  pct: 0.5,
  valueText: '50',
  unit: null,
  label: 'CPU',
  ...extra,
});

describe('gauge bar', () => {
  it('maps each core level to an energy level', () => {
    expect(GAUGE_ENERGY).toEqual({ ok: 'fine', warn: 'watch', bad: 'alert', off: 'off' });
  });

  it('fills in percent, with `%` as the default unit and -- without a value', () => {
    expect(gaugeBar(model())).toEqual({ pct: 50, level: 'fine', valueText: '50%' });
    expect(gaugeBar(model({ level: 'bad', pct: 0.756, unit: '°C', valueText: '76' }))).toEqual({
      pct: 75.6,
      level: 'alert',
      valueText: '76°C',
    });
    expect(gaugeBar(model({ level: 'off', pct: 0, valueText: null }))).toEqual({
      pct: 0,
      level: 'off',
      valueText: '--',
    });
  });

  it('takes its level across the thresholds from the core', () => {
    const t = { entity: A, warn: 70, bad: 90 };
    const at = (state: string, extra: Record<string, unknown> = {}) =>
      gaugeBar(gaugeModel({ ...t, ...extra }, hass({ [A]: ent(state, {}, A) }))).level;
    expect(at('69.9')).toBe('fine');
    expect(at('70')).toBe('watch');
    expect(at('89')).toBe('watch');
    expect(at('90')).toBe('alert');
    expect(at('unavailable')).toBe('off');
    // Inverted: low is bad (a filter's life left).
    const inv = { warn: 25, bad: 10, invert: true };
    expect(at('50', inv)).toBe('fine');
    expect(at('25', inv)).toBe('watch');
    expect(at('10', inv)).toBe('alert');
    // A blank threshold (`warn:`) is no threshold.
    expect(at('99', { warn: null, bad: null })).toBe('fine');
  });

  it('joins footer values with -- for missing ones', () => {
    expect(footerText({ label: '', values: ['1', null, '2'], unit: '', cls: null })).toBe('1 -- 2');
    expect(footerText({ label: '', values: [], unit: '', cls: null })).toBe('');
  });
});

describe('gauges look', () => {
  const peeplet = creatureFor({ cardType: TAG });
  const up = ent('42', { friendly_name: 'CPU' }, A);

  it('is happy when every gauge is fine or watched', () => {
    expect(gaugesLook(peeplet, [model(), model({ level: 'warn' })], up, A)).toEqual({
      mood: 'happy',
      bubble: null,
    });
  });

  it('is worried when any gauge is at alert', () => {
    expect(gaugesLook(peeplet, [model(), model({ level: 'bad' })], up, A).mood).toBe('worried');
  });

  it('is offline for a missing or unavailable first entity, quietly when unknown', () => {
    expect(gaugesLook(peeplet, [model()], undefined, A)).toEqual({
      mood: 'offline',
      bubble: `${A}: I can't reach this device`,
    });
    expect(
      gaugesLook(peeplet, [model()], ent('unavailable', { friendly_name: 'CPU' }, A), A),
    ).toEqual({ mood: 'offline', bubble: "CPU: I can't reach this device" });
    expect(gaugesLook(peeplet, [model()], ent('unknown', {}, A), A)).toEqual({
      mood: 'offline',
      bubble: null,
    });
  });

  it("lets the creature's own say() speak, and worry", () => {
    const talker = { ...peeplet, say: () => 'Tank is full' };
    expect(gaugesLook(talker, [model()], up, A)).toEqual({
      mood: 'worried',
      bubble: 'Tank is full',
    });
  });
});

describe('boberopia-gauges', () => {
  it('stub type is custom:boberopia-gauges', () => {
    expect(BoberopiaGaugesCard.getStubConfig(hass({})).type).toBe(`custom:${TAG}`);
  });

  it('renders one energy bar per item, with rounded values and the default unit', async () => {
    const h = hass({ [A]: ent('41.6', {}, A) });
    const c = await mount({ items: [item(), item({ entity: B, label: 'RAM', unit: '°C' })] }, h);
    expect(qa(c, '.energy')).toHaveLength(2);
    expect(qa(c, '.energy-label').map((e) => e.textContent)).toEqual(['CPU', 'RAM']);
    expect(values(c)).toEqual(['42%', '--']);
    expect(q(c, '.energy')!.getAttribute('aria-valuenow')).toBe('41.6');
    expect(q(c, '.title-text')!.textContent).toBe('Gauges');
  });

  it('renders the title and source', async () => {
    const c = await mount({ title: 'Vitals', source: 'every 30s', items: [item()] });
    expect(q(c, '.title-text')!.textContent).toBe('Vitals');
    expect(q(c, '.source')!.textContent).toBe('every 30s');
  });

  it('colours each bar by its level', async () => {
    const t = { warn: 70, bad: 90 };
    const h = hass({
      [A]: ent('75', {}, A),
      [B]: ent('95', {}, B),
      'sensor.example_disk': ent('10', {}, 'sensor.example_disk'),
    });
    const c = await mount(
      {
        items: [
          item(t),
          item({ entity: B, ...t }),
          item({ entity: 'sensor.example_disk', ...t }),
          item({ entity: 'sensor.example_none' }),
        ],
      },
      h,
    );
    expect(levels(c)).toEqual(['watch', 'alert', 'fine', 'off']);
    const fills = qa(c, '.energy .fill').map((f) => f.style.background);
    expect(fills).toEqual([LEVEL_FILL.watch, LEVEL_FILL.alert, LEVEL_FILL.fine, LEVEL_FILL.off]);
    expect(qa(c, '.energy .fill')[0].style.width).toBe('75%');
  });

  it('shows -- for missing and unavailable entities without throwing', async () => {
    const h = hass({ [A]: ent('unavailable', {}, A) });
    const c = await mount({ items: [item(), item({ entity: 'sensor.example_none' })] }, h);
    expect(values(c)).toEqual(['--', '--']);
    expect(levels(c)).toEqual(['off', 'off']);
    expect(creatureOf(c)!.classList.contains('mood-offline')).toBe(true);
    expect(bubble(c).textContent).toBe(`${A}: I can't reach this device`);
  });

  it('formats footer entries, each in its markup class (ink by default)', async () => {
    const h = hass({
      'sensor.example_rate': ent('1536', {}, 'sensor.example_rate'),
      'sensor.example_l1': ent('0.456', {}, 'sensor.example_l1'),
      'sensor.example_l2': ent('1.2', {}, 'sensor.example_l2'),
      'sensor.example_text': ent('hello', {}, 'sensor.example_text'),
    });
    const c = await mount(
      {
        items: [item()],
        footer: [
          { label: 'NET', entity: 'sensor.example_rate', format: 'rate', cls: 'c' },
          { label: 'LOAD', entities: ['sensor.example_l1', 'sensor.example_l2'], decimals: 2 },
          { label: 'TXT', entity: 'sensor.example_text', unit: '!' },
          { label: 'GONE', entity: 'sensor.example_none' },
          null,
        ],
      },
      h,
    );
    const spans = qa(c, '.footer > .foot').map((s) => ({
      text: s.textContent.replace(/\s+/g, ' ').trim(),
      cls: s.querySelector('.foot-label ~ span')!.className,
    }));
    expect(spans).toEqual([
      { text: 'NET 1.5 KB/s', cls: 'c' },
      { text: 'LOAD 0.46 1.20', cls: 'w' },
      { text: 'TXT hello!', cls: 'w' },
      { text: 'GONE --', cls: 'w' },
    ]);
  });

  it('has no footer without footer entries', async () => {
    const c = await mount({ items: [item()] });
    expect(q(c, '.footer')).toBeNull();
  });

  it('numbers follow the profile in the bars and the footer', async () => {
    const states = {
      [A]: ent('1234.4', {}, A),
      'sensor.example_rate': ent('1536', {}, 'sensor.example_rate'),
      'sensor.example_load': ent('0.456', {}, 'sensor.example_load'),
    };
    const cfg = {
      items: [item({ max: 2000 })],
      footer: [
        { label: 'NET', entity: 'sensor.example_rate', format: 'rate' },
        { label: 'LOAD', entity: 'sensor.example_load', decimals: 2 },
      ],
    };
    const run = async (locale: Record<string, unknown>) => {
      const c = await mount(cfg, hass(states, { locale: { language: 'it', ...locale } }));
      return [
        values(c)[0],
        qa(c, '.foot')
          .map((s) => s.textContent.replace(/\s+/g, ' ').trim())
          .join(' '),
      ];
    };
    expect(await run({})).toEqual(['1.234%', 'NET 1,5 KB/s LOAD 0,46']);
    expect(await run({ language: 'en' })).toEqual(['1,234%', 'NET 1.5 KB/s LOAD 0.46']);
    expect(await run({ number_format: 'none' })).toEqual(['1234%', 'NET 1.5 KB/s LOAD 0.46']);
  });

  describe('resident', () => {
    it('is Peeplet for the first gauge, happy and parked when all is fine', async () => {
      const h = hass({ [A]: ent('20', {}, A), [B]: ent('75', {}, B) });
      const t = { warn: 70, bad: 90 };
      const c = await mount({ items: [item(t), item({ entity: B, ...t })] }, h);
      expect(q(c, '.peek .creature')!.getAttribute('aria-label')).toBe('Peeplet');
      expect(q(c, '.identity .name')?.textContent).toBe('Peeplet');
      expect(creatureOf(c)!.classList.contains('mood-happy')).toBe(true);
      expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
      expect(bubble(c).hidden).toBe(true);
    });

    it('is worried when any gauge is at alert, still parked and quiet', async () => {
      const h = hass({ [A]: ent('20', {}, A), [B]: ent('95', {}, B) });
      const t = { warn: 70, bad: 90 };
      const c = await mount({ items: [item(t), item({ entity: B, ...t })] }, h);
      expect(creatureOf(c)!.classList.contains('mood-worried')).toBe(true);
      expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
      expect(bubble(c).hidden).toBe(true);
    });

    it('takes the creature override', async () => {
      const h = hass({ [A]: ent('20', {}, A) });
      const c = await mount({ items: [item()], creature: 'thermole' }, h);
      expect(q(c, '.peek .creature')!.getAttribute('aria-label')).toBe('Thermole');
      const unknown = await mount({ items: [item()], creature: 'nobody' }, h);
      expect(q(unknown, '.peek .creature')!.getAttribute('aria-label')).toBe('Peeplet');
    });

    it('has no resident and no headroom without items', async () => {
      const c = await mount({ items: [] });
      expect(q(c, '.peek')).toBeNull();
      expect(q(c, '.identity')).toBeNull();
      expect(c.hasAttribute('data-quiet')).toBe(true);
      expect(qa(c, '.energy')).toHaveLength(0);
    });
  });

  it('rejects a config without items or with an item lacking an entity', () => {
    const card = document.createElement(TAG) as HTMLElement & { setConfig(c: unknown): void };
    expect(() => card.setConfig({ type: TAG })).toThrow('items must be a list');
    expect(() => card.setConfig({ type: TAG, items: [{}] })).toThrow('each item needs an entity');
  });
});
