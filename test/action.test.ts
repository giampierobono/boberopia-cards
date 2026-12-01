import '../src/index';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaActionCard } from '../src/cards/action';
import { commandMood } from '../src/shared/small';
import { collectActions, ent, haCard, hass, mountCard, pointer, root, tap } from './helpers';

const TAG = 'boberopia-action';
const SCRIPT = 'script.example_reload';
const NONE = { action: 'none' };
const mount = (cfg: Record<string, unknown>, h = hass({})) =>
  mountCard<BoberopiaActionCard>(TAG, { name: 'Go', tap_action: NONE, ...cfg }, h);
const head = (c: HTMLElement) => root(c).querySelector<HTMLElement>('.entity-head')!;
const mood = (c: HTMLElement) =>
  /mood-(\w+)/.exec(head(c).querySelector('svg, .head-badge')!.getAttribute('class')!)![1];

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe('commandMood', () => {
  it('is happy with no entity or an unknown state, offline when missing or unavailable', () => {
    expect(commandMood(undefined, undefined)).toBe('happy');
    expect(commandMood('button.x', 'unknown')).toBe('happy');
    expect(commandMood('button.x', undefined)).toBe('offline');
    expect(commandMood('button.x', 'unavailable')).toBe('offline');
    expect(commandMood('switch.x', 'on')).toBe('happy');
    expect(commandMood('switch.x', 'off')).toBe('asleep');
  });
});

describe('boberopia-action', () => {
  it('is a brick with a head and the name as text', async () => {
    const card = await mount({ name: '<b>Kick</b>', icon: 'mdi:reload' });
    expect(haCard(card).classList).toContain('brick-btn');
    const name = root(card).querySelector('.name')!;
    expect(name.textContent).toBe('<b>Kick</b>');
    expect(name.querySelector('b')).toBeNull();
    expect(head(card).dataset.creature).toBe('rebootle');
  });

  it('puts an icon that fits no creature in a badge', async () => {
    const card = await mount({ icon: 'mdi:rocket-launch' });
    const icon = head(card).querySelector('.head-badge ha-icon') as unknown as { icon: string };
    expect(icon.icon).toBe('mdi:rocket-launch');
  });

  it('takes the icon creature on an action (no card-type creature), else a badge', async () => {
    // Wiffle lists the vpn icon; no creature lives on the action card type itself.
    expect(head(await mount({ icon: 'mdi:vpn' })).dataset.creature).toBe('wiffle');
    const plain = await mount({ icon: 'mdi:shield-key' });
    expect(plain.shadowRoot!.querySelector('.head-badge')).not.toBeNull();
  });

  it('gives the truncated name its full text as a title', async () => {
    const card = await mount({ name: 'Reload every automation now' });
    expect(root(card).querySelector<HTMLElement>('.name')!.title).toBe(
      'Reload every automation now',
    );
  });

  it('lets the creature option win', async () => {
    const card = await mount({ icon: 'mdi:reload', creature: 'quillow' });
    expect(head(card).dataset.creature).toBe('quillow');
  });

  it('follows the entity: asleep when off, happy when on, grey and dead when missing', async () => {
    const off = await mount({ entity: SCRIPT }, hass({ [SCRIPT]: ent('off', {}, SCRIPT) }));
    expect(mood(off)).toBe('asleep');
    off.hass = hass({ [SCRIPT]: ent('on', {}, SCRIPT) });
    await off.updateComplete;
    expect(mood(off)).toBe('happy');
    expect(head(off).dataset.pop).toBe('a');
    const gone = await mount({ entity: SCRIPT });
    expect(mood(gone)).toBe('offline');
    expect(haCard(gone).classList).toContain('dead');
  });

  it('maps a terminal icon_color to the accent, none by default', async () => {
    const card = await mount({ icon: 'mdi:rocket-launch', icon_color: '#00e5ff' });
    expect(haCard(card).style.getPropertyValue('--boberopia-accent')).toBe(
      'var(--boberopia-sky-dark, #2F7FB5)',
    );
    expect(haCard(card).style.getPropertyValue('--boberopia-head-ring')).toBe(
      'var(--boberopia-sky-dark, #2F7FB5)',
    );
    const other = await mount({ icon_color: '#f97316' });
    expect(haCard(other).style.getPropertyValue('--boberopia-accent')).toBe('#f97316');
    const plain = await mount({});
    expect(haCard(plain).hasAttribute('style')).toBe(false);
  });

  it('fires the tap action, and the hold action on a long press', async () => {
    vi.useFakeTimers();
    const TAP = { action: 'perform-action', perform_action: 'script.turn_on' };
    const HOLD = { action: 'more-info' };
    const card = await mount({ tap_action: TAP, hold_action: HOLD, entity: SCRIPT });
    const events = collectActions(card);
    tap(haCard(card));
    expect(events).toHaveLength(1);
    expect(events[0].detail.action).toBe('tap');
    expect(events[0].detail.config.tap_action).toEqual(TAP);
    pointer(haCard(card), 'pointerdown');
    vi.advanceTimersByTime(600);
    pointer(haCard(card), 'pointerup');
    expect(events).toHaveLength(2);
    expect(events[1].detail.action).toBe('hold');
  });

  it('requires tap_action', () => {
    expect(() => new BoberopiaActionCard().setConfig({ type: TAG, name: 'x' } as never)).toThrow(
      'tap_action is required',
    );
  });

  it('stub type is custom:boberopia-action', () => {
    expect(BoberopiaActionCard.getStubConfig(hass({})).type).toBe('custom:boberopia-action');
  });
});
