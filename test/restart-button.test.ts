import '../src/index';

import { containerModel } from 'bober-core/cards/restart-button';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  BoberopiaRestartButtonCard,
  containerLook,
  restartMood,
} from '../src/cards/restart-button';
import { collectActions, ent, haCard, hass, mountCard, pointer, root, tap } from './helpers';

const TAG = 'boberopia-restart-button';
const C = 'sensor.example_containers';
const S = 'sensor.example_container_stats';
const info = [{ name: 'web', state: 'running', health: 'healthy', status: 'Up 3 days' }];
const stats = [{ name: 'web', cpu_percent: 1.234, memory_usage_mib: 41.6 }];
const states = (containers: unknown = info, st: unknown = stats) =>
  hass({
    [C]: ent('ok', { containers }, C),
    [S]: ent('ok', { containers: st }, S),
  });
const TAP = {
  action: 'perform-action',
  perform_action: 'rest_command.example_restart',
  data: { name: 'web' },
  confirmation: { text: 'Restart web?' },
};
const mount = (cfg: Record<string, unknown> = {}, h = states()) =>
  mountCard<BoberopiaRestartButtonCard>(
    TAG,
    { name: 'Web', containers_entity: C, stats_entity: S, container_name: 'web', ...cfg },
    h,
  );
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const head = (c: HTMLElement) => q(c, '.entity-head')!;
const mood = (c: HTMLElement) =>
  /mood-(\w+)/.exec(head(c).querySelector('svg, .head-badge')!.getAttribute('class')!)![1];

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe('containerLook', () => {
  const look = (c: unknown, s: unknown, h?: ReturnType<typeof hass>) =>
    containerLook(containerModel('web', c, s, h));

  it('running with cpu, memory and uptime without the Up prefix', () => {
    expect(look(info, stats)).toEqual({
      cls: 'running',
      text: 'Running / healthy',
      sub: ' · cpu 1.2% · 42M · 3 days',
    });
  });

  it('cpu and memory follow the profile digits', () => {
    const big = [{ name: 'web', cpu_percent: 3.44, memory_usage_mib: 1234.4 }];
    expect(look(info, big, hass({}, { locale: { language: 'it' } })).sub).toBe(
      ' · cpu 3,4% · 1234M · 3 days',
    );
  });

  it('alarm on restarting or unhealthy; other states plain; missing numbers are --', () => {
    expect(look([{ name: 'web', state: 'restarting' }], []).cls).toBe('alarm');
    expect(look([{ name: 'web', state: 'running', health: 'unhealthy' }], []).text).toBe(
      'Running / unhealthy',
    );
    expect(look([{ name: 'web', state: 'exited', health: 'none' }], [])).toEqual({
      cls: 'other',
      text: 'Exited',
      sub: ' · cpu -- · --',
    });
    expect(look('x', 'y').text).toBe('Unknown');
  });
});

describe('restartMood', () => {
  const m = (c: unknown) => containerModel('web', c, []);
  it('happy running, worried on alarm, asleep stopped, offline when unknown or gone', () => {
    expect(restartMood(m(info), 'ok')).toBe('happy');
    expect(restartMood(m([{ name: 'web', state: 'restarting' }]), 'ok')).toBe('worried');
    expect(restartMood(m([{ name: 'web', state: 'exited' }]), 'ok')).toBe('asleep');
    expect(restartMood(m([]), 'ok')).toBe('offline');
    expect(restartMood(m(info), undefined)).toBe('offline');
    expect(restartMood(m(info), 'unavailable')).toBe('offline');
  });
});

describe('render', () => {
  it('shows Rebootle, the name as text and the details', async () => {
    const card = await mount({ name: '<b>Web</b>' });
    expect(head(card).dataset.creature).toBe('rebootle');
    expect(mood(card)).toBe('happy');
    expect(q(card, '.name')!.textContent).toBe('<b>Web</b>');
    expect(q(card, '.name b')).toBeNull();
    expect(q(card, '.st-running')!.textContent).toBe('Running / healthy');
    expect(q(card, '.details .sub')!.textContent).toBe(' · cpu 1.2% · 42M · 3 days');
  });

  it('turns peach with a worried Rebootle while the container restarts', async () => {
    const card = await mount({}, states([{ name: 'web', state: 'restarting' }]));
    expect(haCard(card).classList).toContain('alarm');
    expect(mood(card)).toBe('worried');
    expect(q(card, '.st-alarm')!.textContent).toBe('Restarting');
  });

  it('greys the brick and the head when the containers sensor is missing', async () => {
    const card = await mount({}, hass({}));
    expect(haCard(card).classList).toContain('dead');
    expect(mood(card)).toBe('offline');
    expect(q(card, '.details')!.textContent).toBe('Unknown · cpu -- · --');
  });

  it('takes the container from tap_action.data.name when container_name is unset', async () => {
    const card = await mount({ container_name: undefined, tap_action: TAP });
    expect(q(card, '.st-running')).not.toBeNull();
  });

  it('keeps Rebootle whatever the icon, unless the creature option says otherwise', async () => {
    for (const icon of ['mdi:restart', 'mdi:docker', 'mdi:vpn', 'mdi:rocket-launch']) {
      const h = head(await mount({ icon }));
      expect(h.dataset.creature, icon).toBe('rebootle');
      expect(h.querySelector('.head-badge'), icon).toBeNull();
    }
    expect(head(await mount({ creature: 'rackoon' })).dataset.creature).toBe('rackoon');
  });

  it('is only dead, not alarm, when the containers sensor is unavailable', async () => {
    const h = hass({
      [C]: ent('unavailable', { containers: [{ name: 'web', state: 'restarting' }] }, C),
      [S]: ent('ok', { containers: stats }, S),
    });
    const card = await mount({}, h);
    expect(haCard(card).classList).toContain('dead');
    expect(haCard(card).classList).not.toContain('alarm');
    expect(mood(card)).toBe('offline');
  });

  it('gives the truncated name and details line their full text as a title', async () => {
    const card = await mount({ name: 'A very long container name' });
    expect(q(card, '.name')!.title).toBe('A very long container name');
    expect(q(card, '.details')!.title).toBe('Running / healthy · cpu 1.2% · 42M · 3 days');
  });

  it('maps icon_color and border_color through styleMap', async () => {
    const card = await mount({ icon_color: '#00ff9c', border_color: '#ff3b5c' });
    const style = haCard(card).style;
    expect(style.getPropertyValue('--boberopia-accent')).toBe('var(--boberopia-leaf-ink, #3F8A3D)');
    expect(style.getPropertyValue('border-color')).toBe('var(--boberopia-alert, #E8655A)');
    const plain = await mount();
    expect(haCard(plain).hasAttribute('style')).toBe(false);
  });
});

describe('actions', () => {
  it('a tap without tap_action fires nothing and calls no service', async () => {
    const callService = vi.fn();
    const card = await mount({}, { ...states(), callService });
    const events = collectActions(card);
    tap(haCard(card));
    expect(events).toHaveLength(0);
    expect(callService).not.toHaveBeenCalled();
  });

  it('a tap fires one hass-action carrying the confirmation, no service', async () => {
    const callService = vi.fn();
    const card = await mount({ tap_action: TAP }, { ...states(), callService });
    const events = collectActions(card);
    tap(haCard(card));
    expect(events).toHaveLength(1);
    expect(events[0].detail.config.tap_action?.confirmation).toEqual({ text: 'Restart web?' });
    expect(callService).not.toHaveBeenCalled();
  });

  it('a hold opens more-info of the containers sensor', async () => {
    vi.useFakeTimers();
    const card = await mount({ tap_action: TAP });
    const events = collectActions(card);
    pointer(haCard(card), 'pointerdown');
    vi.advanceTimersByTime(600);
    pointer(haCard(card), 'pointerup');
    expect(events).toHaveLength(1);
    expect(events[0].detail.action).toBe('hold');
    expect(events[0].detail.config.hold_action).toEqual({ action: 'more-info', entity: C });
  });
});

describe('stub', () => {
  it('stub type is custom:boberopia-restart-button', () => {
    expect(BoberopiaRestartButtonCard.getStubConfig(hass({})).type).toBe(
      'custom:boberopia-restart-button',
    );
  });
});
