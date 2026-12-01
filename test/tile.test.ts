import '../src/index';

import type { BoberTileConfig } from 'bober-core/cards/tile';
import type { HassConnection, HomeAssistant } from 'bober-core/types';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaTileCard, LEVEL_TEXT, tileMood } from '../src/cards/tile';
import { collectActions, ent, flush, haCard, hass, mountCard, root, tap } from './helpers';

const TAG = 'boberopia-tile';
const S = 'sensor.example_temperature';
const mount = (config: Partial<BoberTileConfig> & Record<string, unknown>, h: HomeAssistant) =>
  mountCard<BoberopiaTileCard>(TAG, config, h);
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const text = (c: HTMLElement, sel: string) => q(c, sel)!.textContent.trim();
const head = (c: HTMLElement) => q(c, '.entity-head')!;
const mood = (c: HTMLElement) =>
  /mood-(\w+)/.exec(head(c).querySelector('svg, .head-badge')!.getAttribute('class')!)![1];

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

type Callback = (msg: unknown) => void;

function mockConnection() {
  const subs = new Map<string, Callback>();
  const connection: HassConnection = {
    subscribeMessage: (cb: Callback, msg: Record<string, unknown>) => {
      subs.set(msg.template as string, cb);
      return Promise.resolve(() => Promise.resolve());
    },
  };
  return { connection, subs };
}

describe('tileMood', () => {
  it('is happy when fine, worried at warn or bad', () => {
    expect(tileMood('ok', '1', S)).toBe('happy');
    expect(tileMood('warn', '1', S)).toBe('worried');
    expect(tileMood('bad', '1', S)).toBe('worried');
  });

  it('is offline when off for a missing or unavailable entity, else asleep', () => {
    expect(tileMood('off', undefined, S)).toBe('offline');
    expect(tileMood('off', 'unavailable', S)).toBe('offline');
    expect(tileMood('off', '12', S)).toBe('asleep');
    expect(tileMood('off', undefined)).toBe('asleep');
  });
});

describe('boberopia-tile', () => {
  it('connects before setConfig without throwing', () => {
    expect(() => document.body.appendChild(document.createElement(TAG))).not.toThrow();
  });

  it('renders label, value with unit and sub, with a butter bar when fine', async () => {
    const card = await mount(
      { entity: S, sub: 'last hour' },
      hass({ [S]: ent('42', { unit_of_measurement: '%', friendly_name: 'CPU' }, S) }),
    );
    expect(text(card, '.label')).toBe('CPU');
    expect(text(card, '.value')).toBe('42%');
    expect(text(card, '.sub')).toBe('last hour');
    expect(haCard(card).classList).toContain('lv-ok');
    expect(q(card, '.bar')).not.toBeNull();
    expect(text(card, '.sr')).toBe(LEVEL_TEXT.ok);
    expect(mood(card)).toBe('happy');
  });

  it('shows -- muted and an offline head when the entity is missing', async () => {
    const card = await mount({ entity: S }, hass({}));
    expect(text(card, '.value')).toBe('--');
    expect(q(card, '.value')!.classList).toContain('missing');
    expect(haCard(card).classList).toContain('lv-off');
    expect(text(card, '.sr')).toBe('Off');
    expect(mood(card)).toBe('offline');
  });

  it('turns warn and bad by the thresholds, with a worried head', async () => {
    const card = await mount({ entity: S, warn: 65, bad: 75 }, hass({ [S]: ent('70', {}, S) }));
    expect(haCard(card).classList).toContain('lv-warn');
    expect(mood(card)).toBe('worried');
    card.hass = hass({ [S]: ent('80', {}, S) });
    await card.updateComplete;
    expect(haCard(card).classList).toContain('lv-bad');
    expect(text(card, '.sr')).toBe('Needs you');
  });

  it('rounds numeric states with decimals and leaves other states alone', async () => {
    const card = await mount({ entity: S, decimals: 0, unit: '°C' }, hass({ [S]: ent('67.34') }));
    expect(text(card, '.value')).toBe('67°C');
    card.setConfig({ type: TAG, entity: S, decimals: 0 });
    card.hass = hass({ [S]: ent('heating') });
    await card.updateComplete;
    expect(text(card, '.value')).toBe('heating');
  });

  it('formats with the locale', async () => {
    const card = await mount(
      { entity: S, decimals: 1 },
      hass(
        { [S]: ent('3.25', { unit_of_measurement: 'kW' }) },
        { locale: { language: 'it', number_format: 'language' } },
      ),
    );
    expect(text(card, '.value')).toBe('3,3 kW');
  });

  it('picks the head from the entity, the icon, or the creature option', async () => {
    const h = hass({ 'fan.example': ent('on', {}, 'fan.example') });
    const byEntity = await mount({ entity: 'fan.example' }, h);
    expect(head(byEntity).dataset.creature).toBe('breezle');
    const byBadge = await mount({ icon: 'mdi:rocket-launch' }, h);
    expect(head(byBadge).querySelector('.head-badge')).not.toBeNull();
    const chosen = await mount({ entity: 'fan.example', creature: 'hootle' }, h);
    expect(head(chosen).dataset.creature).toBe('hootle');
  });

  it('maps a terminal icon_color onto the label and badge ring, not the creature', async () => {
    const card = await mount({ icon: 'mdi:rocket-launch', icon_color: '#ff3b5c' }, hass({}));
    const style = haCard(card).style;
    expect(style.getPropertyValue('--boberopia-accent')).toBe('var(--boberopia-alert, #E8655A)');
    expect(style.getPropertyValue('--boberopia-head-ring')).toBe('var(--boberopia-alert, #E8655A)');
    const plain = await mount({ entity: S }, hass({ [S]: ent('1', {}, S) }));
    expect(haCard(plain).hasAttribute('style')).toBe(false);
  });

  it('gives the truncated label, value and sub their full text as a title', async () => {
    const card = await mount(
      { entity: S, label: 'Memory pressure', sub: 'last five minutes' },
      hass({ [S]: ent('93', { unit_of_measurement: '%' }, S) }),
    );
    expect(q(card, '.label')!.title).toBe('Memory pressure');
    expect(q(card, '.value')!.title).toBe('93%');
    expect(q(card, '.sub')!.title).toBe('last five minutes');
  });

  it('keeps the head element when only the value changes', async () => {
    const card = await mount({ entity: S }, hass({ [S]: ent('1', {}, S) }));
    const before = head(card);
    card.hass = hass({ [S]: ent('2', {}, S) });
    await card.updateComplete;
    expect(text(card, '.value')).toBe('2');
    expect(head(card)).toBe(before);
    expect(head(card).dataset.pop).toBeUndefined();
  });

  it('opens more-info on a tap by default', async () => {
    const card = await mount({ entity: S }, hass({ [S]: ent('1', {}, S) }));
    const events = collectActions(card);
    tap(haCard(card));
    expect(events).toHaveLength(1);
    expect(events[0].detail.config.tap_action).toEqual({ action: 'more-info' });
  });

  it('renders every templated option and maps the templated colour', async () => {
    const { connection, subs } = mockConnection();
    const T = { level: "{{ 'bad' }}", value: "{{ 'DOWN' }}", icon_color: "{{ '#ffb000' }}" };
    const card = await mount(
      { entity: S, ...T } as never,
      hass({ [S]: ent('on') }, { connection }),
    );
    await flush();
    subs.get(T.level)!({ result: 'bad' });
    subs.get(T.value)!({ result: 'DOWN' });
    subs.get(T.icon_color)!({ result: '#ffb000' });
    await card.updateComplete;
    expect(text(card, '.value')).toBe('DOWN');
    expect(haCard(card).classList).toContain('lv-bad');
    expect(haCard(card).style.getPropertyValue('--boberopia-accent')).toBe(
      'var(--boberopia-heat-ink, #C25E22)',
    );
  });

  it('stub type is custom:boberopia-tile', () => {
    expect(BoberopiaTileCard.getStubConfig(hass({})).type).toBe('custom:boberopia-tile');
  });
});
