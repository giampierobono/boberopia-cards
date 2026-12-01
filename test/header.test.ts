import '../src/index';

import type { HassConnection, HassEntity } from 'bober-core/types';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaHeaderCard, HEADER_DEFAULTS, issueText } from '../src/cards/header';
import { collectActions, ent, flush, haCard, hass, mountCard, root } from './helpers';

const TAG = 'boberopia-header';
const states = (s: Record<string, string>): Record<string, HassEntity> =>
  Object.fromEntries(Object.entries(s).map(([id, v]) => [id, ent(v, {}, id)]));
const h = (s: Record<string, string>) => hass(states(s));
const mount = (cfg: Record<string, unknown>, hh = h({})) =>
  mountCard<BoberopiaHeaderCard>(TAG, cfg, hh);
const text = (card: HTMLElement, sel: string) =>
  root(card).querySelector(sel)!.textContent.replace(/\s+/g, ' ').trim();
const cssText = () =>
  (BoberopiaHeaderCard.styles as { cssText?: string }[])
    .flat(Infinity as 1)
    .map((s) => s.cssText ?? '')
    .join('\n');

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('issueText', () => {
  it('shows messages as typed and the fault in sentence case', () => {
    expect(issueText({ kind: 'check', text: 'WAN DOWN' })).toBe('WAN DOWN');
    expect(issueText({ kind: 'limit', text: 'sensor.h' })).toBe('sensor.h');
    expect(issueText({ kind: 'fault', state: 'disk_full' })).toBe('Fault: Disk full');
  });
});

describe('boberopia-header', () => {
  it('stub type is custom:boberopia-header', () => {
    expect(BoberopiaHeaderCard.getStubConfig(h({})).type).toBe('custom:boberopia-header');
  });

  it('renders the defaults, the leaf, the ledge and the all-good verdict', async () => {
    const card = await mount({});
    expect(text(card, '.top')).toBe(HEADER_DEFAULTS.tagline);
    expect(text(card, '.title-text')).toBe('Status');
    expect(root(card).querySelector('.prompt')).toBeNull();
    expect(root(card).querySelectorAll('svg.leaf')).toHaveLength(1);
    expect(root(card).querySelector('.ledge')).not.toBeNull();
    expect(text(card, '.verdict')).toBe('All good');
    expect(haCard(card).classList.contains('bad')).toBe(false);
    expect(card.getGridOptions()).toEqual({ columns: 'full', rows: 'auto' });
  });

  it('has no creature and no motion of its own', async () => {
    const card = await mount({});
    expect(root(card).querySelector('.entity-head, .peek, .creature')).toBeNull();
    expect(cssText()).not.toMatch(/\.leaf[^{]*\{[^}]*animation/);
  });

  it('renders prompt, command, tagline and meta verbatim', async () => {
    const card = await mount({
      prompt: 'root@house:~#',
      command: './home',
      tagline: 'HOUSE',
      meta: 'SUNNY',
    });
    expect(text(card, '.top')).toBe('HOUSE SUNNY');
    expect(text(card, '.title-text')).toBe('root@house:~# ./home');
    expect(text(card, '.prompt')).toBe('root@house:~#');
  });

  it('lists joined issues in bold coral, ledge plain without health', async () => {
    const card = await mount(
      {
        checks: [
          { entity: 'binary_sensor.a', message: 'WAN DOWN' },
          { entity: 'binary_sensor.b', message: 'VPN DOWN' },
        ],
      },
      h({ 'binary_sensor.a': 'off', 'binary_sensor.b': 'off' }),
    );
    expect(text(card, '.verdict')).toBe('Needs a look WAN DOWN · VPN DOWN');
    expect(text(card, '.issues')).toBe('WAN DOWN · VPN DOWN');
    expect(cssText()).toMatch(/\.issues\s*\{[^}]*font-weight:\s*700/);
    expect(haCard(card).classList.contains('bad')).toBe(false);
  });

  it('turns the ledge coral only when health_entity is set and not on', async () => {
    const issue = {
      checks: [{ entity: 'binary_sensor.a', message: 'WAN DOWN' }],
      limits: [{ entity: 'sensor.t', max: 30, message: 'HOT' }],
    };
    const healthy = await mount(
      { ...issue, health_entity: 'binary_sensor.h' },
      h({ 'binary_sensor.a': 'off', 'sensor.t': '40', 'binary_sensor.h': 'on' }),
    );
    expect(text(healthy, '.verdict')).toBe('Needs a look WAN DOWN · HOT');
    expect(haCard(healthy).classList.contains('bad')).toBe(false);
    const sick = await mount(
      { ...issue, health_entity: 'binary_sensor.h' },
      h({ 'binary_sensor.a': 'on', 'sensor.t': '20', 'binary_sensor.h': 'off' }),
    );
    expect(haCard(sick).classList.contains('bad')).toBe(true);
    expect(cssText()).toMatch(/ha-card\.bad \.ledge\s*\{[^}]*--boberopia-alert/);
  });

  it('a missing health entity keeps the ledge but fails the verdict', async () => {
    const card = await mount({ health_entity: 'binary_sensor.gone' });
    expect(text(card, '.verdict')).toBe('Needs a look Health check failed');
    expect(haCard(card).classList.contains('bad')).toBe(false);
  });

  it('shows the fault of the problems entity', async () => {
    const card = await mount({ problems_entity: 'sensor.p' }, h({ 'sensor.p': 'disk_full' }));
    expect(text(card, '.issues')).toBe('Fault: Disk full');
  });

  it('ticks the timestamp every second, updating only the time text', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(new Date(2026, 10, 29, 9, 5, 7));
    const card = await mount({});
    expect(text(card, '.time')).toBe('11/29/2026, 9:05:07 AM');
    const leaf = root(card).querySelector('svg.leaf');
    const verdict = root(card).querySelector('.verdict');
    vi.advanceTimersByTime(1000);
    await card.updateComplete;
    expect(text(card, '.time')).toBe('11/29/2026, 9:05:08 AM');
    expect(root(card).querySelector('svg.leaf')).toBe(leaf);
    expect(root(card).querySelector('.verdict')).toBe(verdict);

    const up = await mount({ uptime_entity: 'sensor.up' }, h({ 'sensor.up': '3d 4h' }));
    expect(text(up, '.up')).toBe('Uptime 3d 4h ·');
    expect(text(up, '.stamp .time')).toBe('11/29/2026, 9:05:08 AM');
    expect(text(up, '.uptime')).toBe('3d 4h');
  });

  it('shows the timestamp in the date and time format of the profile', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(new Date(2026, 10, 30, 14, 5, 9));
    const stamp = async (locale: Record<string, unknown>) => {
      const card = await mount({}, hass(states({}), { locale: { language: 'it', ...locale } }));
      return text(card, '.time');
    };
    expect(await stamp({})).toBe('30/11/2026 14:05:09');
    expect(await stamp({ language: 'en-US', time_format: '12' })).toBe('11/30/2026, 2:05:09 PM');
    expect(await stamp({ date_format: 'YMD', time_format: '12' })).toBe('2026/11/30 2:05:09 PM');
  });

  it('keeps the time and the uptime each on one line, the stamp may wrap between them', () => {
    expect(cssText()).toMatch(/\.stamp > span\s*\{[^}]*white-space:\s*nowrap/);
    expect(cssText()).toMatch(/\.stamp\s*\{[^}]*flex-wrap:\s*wrap/);
  });

  it('accepts sweep for parity and draws no view-wide effect', async () => {
    const card = await mount({ sweep: true });
    expect(root(card).querySelector('.sweep')).toBeNull();
    expect(cssText()).not.toContain('position: fixed');
  });

  it('re-renders when a limit bound entity changes, not for unrelated ones', async () => {
    const cfg = { limits: [{ entity: 'sensor.h', min_entity: 'number.t', message: 'LOW' }] };
    const card = await mount(cfg, h({ 'sensor.h': '18', 'number.t': '10', 'sensor.z': '1' }));
    expect(text(card, '.verdict')).toBe('All good');
    card.hass = h({ 'sensor.h': '18', 'number.t': '10', 'sensor.z': '2' });
    await card.updateComplete;
    const before = root(card).querySelector('.verdict');
    card.hass = h({ 'sensor.h': '18', 'number.t': '20', 'sensor.z': '2' });
    await card.updateComplete;
    expect(root(card).querySelector('.verdict')).toBe(before);
    expect(text(card, '.verdict')).toBe('Needs a look LOW');
  });

  it('has no tap action by default', async () => {
    const card = await mount({});
    const events = collectActions(card);
    haCard(card).click();
    expect(events.length).toBe(0);
  });

  it('renders a meta template once it resolves', async () => {
    const TPL = "{{ states('weather.example') }}";
    const subs: { cb: (m: unknown) => void; template: unknown }[] = [];
    const connection: HassConnection = {
      subscribeMessage: (cb: (m: unknown) => void, msg: Record<string, unknown>) => {
        subs.push({ cb, template: msg.template });
        return Promise.resolve(() => Promise.resolve());
      },
    };
    const card = await mount({ meta: TPL }, hass({}, { connection }));
    await flush();
    expect(subs.map((s) => s.template)).toEqual([TPL]);
    expect(text(card, '.meta')).toBe('');
    subs[0].cb({ result: 'Sunny · 21°C', listeners: {} });
    await card.updateComplete;
    expect(text(card, '.meta')).toBe('Sunny · 21°C');
  });

  it('never overflows: the title and the issues wrap', () => {
    const css = cssText();
    expect(css).toMatch(/\.title-text\s*\{[^}]*overflow-wrap:\s*anywhere/);
    expect(css).toMatch(/\.issues\s*\{[^}]*overflow-wrap:\s*anywhere/);
    expect(css).toMatch(/\.status\s*\{[^}]*flex-wrap:\s*wrap/);
  });
});
