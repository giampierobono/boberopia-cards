import '../src/index';

import { collectGroups } from 'bober-core/strategy/collect';
import { homeView, viewForGroup } from 'bober-core/strategy/view';
import type { HomeAssistant } from 'bober-core/types';
import { describe, expect, it } from 'vitest';

import { BOBEROPIA_COPY } from '../src/strategy/copy';
import { ent, hass } from './helpers';

interface StrategyClass {
  generate(
    config: { type: string },
    hass: HomeAssistant,
  ): Promise<{
    title: string;
    views: { path: string; sections: { cards: { type: string }[] }[] }[];
  }>;
}

const h = hass(
  {
    'light.a': ent('on', {}, 'light.a'),
    'sensor.t': ent('21', { unit_of_measurement: '°C' }, 'sensor.t'),
    'cover.c': ent('open', {}, 'cover.c'),
    'light.loose': ent('on', {}, 'light.loose'),
  },
  {
    areas: { alpha: { area_id: 'alpha', name: 'Alpha' } },
    entities: {
      'light.a': { entity_id: 'light.a', area_id: 'alpha' },
      'sensor.t': { entity_id: 'sensor.t', area_id: 'alpha' },
      'cover.c': { entity_id: 'cover.c', area_id: 'alpha' },
    },
  },
);

const generate = async () => {
  const cls = customElements.get('ll-strategy-dashboard-boberopia') as unknown as StrategyClass;
  return cls.generate({ type: 'custom:boberopia' }, h);
};

describe('boberopia dashboard strategy', () => {
  it('registers the strategy element and its picker entry', () => {
    expect(customElements.get('ll-strategy-dashboard-boberopia')).toBeDefined();
    const entries = (window.customStrategies ?? []).filter((s) => s.type === 'boberopia');
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({
      strategyType: 'dashboard',
      name: 'Boberopia',
      documentationURL: 'https://github.com/giampierobono/boberopia-cards#strategy',
    });
  });

  it('only generates registered boberopia cards', async () => {
    const out = await generate();
    expect(out.title).toBe('Boberopia');
    const types = new Set(
      out.views.flatMap((v) => v.sections.flatMap((s) => s.cards)).map((c) => c.type),
    );
    expect(types.size).toBeGreaterThan(3);
    const registered = new Set((window.customCards ?? []).map((c) => `custom:${c.type}`));
    for (const t of types) {
      expect(t.startsWith('custom:boberopia-'), t).toBe(true);
      expect(
        registered.has(t) || customElements.get(t.replace('custom:', '')) !== undefined,
        t,
      ).toBe(true);
    }
  });

  it('builds the same views and cards as the core does for the same hass', async () => {
    const out = await generate();
    const { areas, other } = collectGroups(h, BOBEROPIA_COPY.otherName);
    const opts = { prompt: BOBEROPIA_COPY.prompt, headerExtras: { sweep: true } };
    const expected = [
      homeView(areas, other, opts, 'boberopia', BOBEROPIA_COPY),
      ...areas.map((g) => viewForGroup(g, opts, 'boberopia', BOBEROPIA_COPY)),
      ...(other.entities.length ? [viewForGroup(other, opts, 'boberopia', BOBEROPIA_COPY)] : []),
    ];
    expect(out.views.map((v) => v.path)).toEqual(expected.map((v) => v.path));
    const count = (vs: { sections: { cards: unknown[] }[] }[]) =>
      vs.map((v) => v.sections.reduce((n, s) => n + s.cards.length, 0));
    expect(count(out.views)).toEqual(count(expected));
  });

  it('names a group view in sentence case, and the other group as odds and ends', () => {
    expect(BOBEROPIA_COPY.groupCommand('living_room')).toBe('Inside Living room');
    expect(BOBEROPIA_COPY.groupCommand('kitchen')).toBe('Inside Kitchen');
    expect(BOBEROPIA_COPY.groupCommand('other')).toBe('Odds and ends');
  });
});
