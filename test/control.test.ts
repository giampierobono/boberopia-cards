import '../src/index';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaControlCard, controlMood, controlPill } from '../src/cards/control';
import { collectActions, ent, haCard, hass, mountCard, pointer, root } from './helpers';

const TAG = 'boberopia-control';
const mount = (cfg: Record<string, unknown>, h = hass({})) =>
  mountCard<BoberopiaControlCard>(TAG, cfg, h);
const pill = (c: HTMLElement) => root(c).querySelector<HTMLElement>('.pill')!;
const head = (c: HTMLElement) => root(c).querySelector<HTMLElement>('.entity-head')!;
const mood = (c: HTMLElement) =>
  /mood-(\w+)/.exec(head(c).querySelector('svg, .head-badge')!.getAttribute('class')!)![1];
const sheet = () =>
  (BoberopiaControlCard.styles as unknown[])
    .flat(Infinity as 1)
    .map(String)
    .join('\n');

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe('control helpers', () => {
  it('maps the core state class to a pill and a mood', () => {
    expect(controlPill('on')).toBe('lit');
    expect(controlPill('off')).toBe('off');
    expect(controlPill('unavailable')).toBe('dead');
    expect(controlPill('unknown')).toBe('dead');
    expect(controlPill('21.5')).toBe('value');
    expect(controlMood('on')).toBe('happy');
    expect(controlMood('off')).toBe('asleep');
    expect(controlMood('21.5')).toBe('happy');
    expect(controlMood('unavailable')).toBe('offline');
  });
});

describe('boberopia-control', () => {
  it('shows a number with its unit in a value pill and the friendly name', async () => {
    const card = await mount(
      { entity: 'sensor.example_temperature' },
      hass({
        'sensor.example_temperature': ent(
          '21.5',
          { unit_of_measurement: '°C', friendly_name: 'Temp' },
          'sensor.example_temperature',
        ),
      }),
    );
    expect(pill(card).textContent).toBe('21.5 °C');
    expect(pill(card).classList).toContain('value');
    expect(pill(card).title).toBe('21.5 °C');
    expect(root(card).querySelector<HTMLElement>('.name')!.textContent).toBe('Temp');
    expect(root(card).querySelector<HTMLElement>('.name')!.title).toBe('Temp');
    expect(haCard(card).classList).toContain('brick-btn');
  });

  it('lets the name keep room and the state shrink, with ellipsis', () => {
    expect(sheet()).toContain(
      'grid-template-columns: auto minmax(5ch, 1fr) minmax(0, max-content)',
    );
    expect(sheet()).toMatch(/\.pill \{[^}]*text-overflow: ellipsis/);
    expect(sheet()).toMatch(/\.pill\.dead \{[^}]*font-weight: 700/);
  });

  it('formats a numeric state with the entity precision and locale', async () => {
    const card = await mount(
      { entity: 'sensor.t' },
      hass(
        { 'sensor.t': ent('21.46', { unit_of_measurement: '°C' }, 'sensor.t') },
        {
          locale: { language: 'it', number_format: 'language' },
          entities: { 'sensor.t': { entity_id: 'sensor.t', display_precision: 1 } },
        },
      ),
    );
    expect(pill(card).textContent).toBe('21,5 °C');
  });

  it('lights the pill butter when on and beige when off, with a capitalized word', async () => {
    const card = await mount({ entity: 'light.a' }, hass({ 'light.a': ent('on', {}, 'light.a') }));
    expect(pill(card).textContent).toBe('On');
    expect(pill(card).classList).toContain('lit');
    expect(mood(card)).toBe('happy');
    card.hass = hass({ 'light.a': ent('off', {}, 'light.a') });
    await card.updateComplete;
    expect(pill(card).classList).toContain('off');
    expect(mood(card)).toBe('asleep');
    expect(head(card).dataset.pop).toBe('a');
  });

  it('humanizes underscores in a word state', async () => {
    const card = await mount(
      { entity: 'person.x' },
      hass({ 'person.x': ent('not_home', {}, 'person.x') }),
    );
    expect(pill(card).textContent).toBe('Not home');
  });

  it('is a dead beige brick with an offline head when the entity is missing', async () => {
    const card = await mount({ entity: 'sensor.gone' });
    expect(pill(card).textContent).toBe('Unavailable');
    expect(pill(card).classList).toContain('dead');
    expect(root(card).querySelector('.name')!.textContent).toBe('sensor.gone');
    expect(haCard(card).classList).toContain('dead');
    expect(mood(card)).toBe('offline');
  });

  it('puts an icon that fits no creature in a badge, and the creature option wins', async () => {
    const h = hass({ 'light.a': ent('on', {}, 'light.a') });
    const badge = await mount({ entity: 'light.a', icon: 'mdi:rocket-launch' }, h);
    expect(root(badge).querySelector('.head-badge')).not.toBeNull();
    const own = await mount({ entity: 'light.a', creature: 'quillow' }, h);
    expect(head(own).dataset.creature).toBe('quillow');
  });

  it('tap toggles, hold opens more-info', async () => {
    const card = await mount({ entity: 'light.a' }, hass({ 'light.a': ent('on', {}, 'light.a') }));
    const events = collectActions(card);
    const target = haCard(card);
    expect(target.classList).toContain('hold');
    pointer(target, 'pointerdown');
    pointer(target, 'pointerup');
    pointer(target, 'pointerdown');
    vi.advanceTimersByTime(500);
    pointer(target, 'pointerup');
    expect(events.map((e) => e.detail.action)).toEqual(['tap', 'hold']);
    expect(events[0].detail.config.tap_action).toEqual({ action: 'toggle' });
    expect(events[1].detail.config.hold_action).toEqual({ action: 'more-info' });
  });

  it('requires entity', () => {
    expect(() => new BoberopiaControlCard().setConfig({ type: TAG } as never)).toThrow(
      'entity is required',
    );
  });

  it('stub type is custom:boberopia-control', () => {
    expect(BoberopiaControlCard.getStubConfig(hass({})).type).toBe('custom:boberopia-control');
  });
});
