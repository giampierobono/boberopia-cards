import '../src/index';

import { type KvRow, type KvRowModel, kvRowModel } from 'bober-core/cards/kv';
import type { HassEntity } from 'bober-core/types';
import { afterEach, describe, expect, it } from 'vitest';

import { BoberopiaKvCard, kvLook, kvMood } from '../src/cards/kv';
import { collectActions, ent, hass, mountCard, root } from './helpers';

const TAG = 'boberopia-kv';
const st = (state: string, attrs: Record<string, unknown> = {}): HassEntity =>
  ent(state, attrs, 's.a');
const sheet = () =>
  (BoberopiaKvCard.styles as unknown[])
    .flat(Infinity as 1)
    .map(String)
    .join('\n');

afterEach(() => {
  document.body.replaceChildren();
});

describe('kvLook', () => {
  const m = (o: Partial<KvRowModel>): KvRowModel => ({
    text: 'x',
    kind: 'value',
    ago: null,
    unit: '',
    status: 'normal',
    ...o,
  });

  it('shows a missing value as --, humanizes plain states, keeps the status', () => {
    expect(kvLook(m({ text: null, status: 'dead' }))).toEqual({
      text: '--',
      unit: '',
      status: 'dead',
    });
    expect(kvLook(m({ text: 'not_home', kind: 'state' })).text).toBe('Not home');
    expect(kvLook(m({ text: 'not_home' })).text).toBe('not_home');
    expect(kvLook(m({ unit: 'W' })).unit).toBe('W');
    expect(kvLook(m({ status: 'bad' })).status).toBe('bad');
  });

  it('words relative times and keeps dates as the profile formats them', () => {
    const a = (o: Partial<KvRowModel>) => kvLook(m({ kind: 'ago', ...o })).text;
    expect(a({ ago: { value: 5, unit: 'm', justNow: false } })).toBe('5m ago');
    expect(a({ ago: { value: 3, unit: 'h', justNow: false } })).toBe('3h ago');
    expect(a({ ago: { value: 2, unit: 'd', justNow: false } })).toBe('2d ago');
    expect(a({ ago: { value: 0, unit: 'm', justNow: true } })).toBe('Just now');
    expect(a({ text: 'never' })).toBe('Never');
    expect(a({ text: null })).toBe('--');
    expect(kvLook(m({ kind: 'date', text: '11/30/2026, 2:05 pm' })).text).toBe(
      '11/30/2026, 2:05 pm',
    );
  });

  it('pins the shown text of a row model', () => {
    const NOW = Date.parse('2026-11-29T12:00:00Z');
    const look = (row: KvRow, s?: HassEntity) => kvLook(kvRowModel(row, s, NOW));
    expect(look({ entity: 's.a', label: 'L' }, st('not_home')).text).toBe('Not home');
    expect(look({ entity: 's.a', label: 'L', attribute: 'x' }, st('1'))).toEqual({
      text: '--',
      unit: '',
      status: 'dead',
    });
    expect(look({ entity: 's.a', label: 'L' }, undefined)).toEqual({
      text: 'Unavailable',
      unit: '',
      status: 'dead',
    });
    const ago: KvRow = { entity: 's.a', label: 'L', format: 'ago' };
    expect(look(ago, st('2026-11-29T11:55:00Z')).text).toBe('5m ago');
    expect(look(ago, st('2026-11-29T11:59:40Z')).text).toBe('Just now');
    expect(look(ago, undefined).text).toBe('--');
  });

  it('kvMood follows the status', () => {
    expect(kvMood('good')).toBe('happy');
    expect(kvMood('normal')).toBe('happy');
    expect(kvMood('bad')).toBe('worried');
    expect(kvMood('dead')).toBe('offline');
  });
});

describe('boberopia-kv', () => {
  const cfg = {
    title: 'System',
    source: 'src',
    rows: [
      { entity: 'sensor.example_a', label: 'A' },
      { entity: 'sensor.example_b', label: 'B', bad: ['off'] },
    ],
  };
  const h = () =>
    hass({
      'sensor.example_a': ent('on', {}, 'sensor.example_a'),
      'sensor.example_b': ent('off', {}, 'sensor.example_b'),
    });
  const rows = (c: HTMLElement) => [...root(c).querySelectorAll<HTMLElement>('.kv-row')];

  it('renders title, source and rows', async () => {
    const card = await mountCard<BoberopiaKvCard>(TAG, cfg, h());
    expect(root(card).querySelector('.title-text')!.textContent).toBe('System');
    expect(root(card).querySelector('.source')!.textContent).toBe('src');
    expect(rows(card)).toHaveLength(2);
    expect(rows(card)[1].querySelector('.val')!.classList).toContain('bad');
    expect(card.getCardSize()).toBe(2);
    expect(card.getGridOptions()).toEqual({ columns: 12, rows: 'auto' });
    const d = await mountCard<BoberopiaKvCard>(TAG, { rows: cfg.rows }, h());
    expect(root(d).querySelector('.title-text')!.textContent).toBe('Status');
  });

  it('puts a head on the first row only, by its entity, mood from its status', async () => {
    const card = await mountCard<BoberopiaKvCard>(TAG, { rows: [cfg.rows[1], cfg.rows[0]] }, h());
    const heads = root(card).querySelectorAll('.entity-head');
    expect(heads).toHaveLength(1);
    expect(rows(card)[0].querySelector('.entity-head')).not.toBeNull();
    expect(rows(card)[0].classList).toContain('with-head');
    expect(heads[0].querySelector('svg, .head-badge')!.getAttribute('class')).toContain(
      'mood-worried',
    );
    const own = await mountCard<BoberopiaKvCard>(TAG, { ...cfg, creature: 'quillow' }, h());
    expect(root(own).querySelector<HTMLElement>('.entity-head')!.dataset.creature).toBe('quillow');
    const empty = await mountCard<BoberopiaKvCard>(TAG, { rows: [] }, h());
    expect(root(empty).querySelector('.entity-head')).toBeNull();
  });

  it('shows missing entities muted, with an offline head and no exception', async () => {
    const card = await mountCard<BoberopiaKvCard>(TAG, cfg, hass({}));
    const vals = rows(card).map((r) => r.querySelector<HTMLElement>('.val')!);
    expect(vals.map((v) => v.textContent)).toEqual(['Unavailable', 'Unavailable']);
    expect(vals.every((v) => v.classList.contains('dead'))).toBe(true);
    expect(
      root(card).querySelector('.entity-head svg, .entity-head .head-badge')!.getAttribute('class'),
    ).toContain('mood-offline');
  });

  it('gives truncated labels and values a title, units included', async () => {
    const card = await mountCard<BoberopiaKvCard>(
      TAG,
      { rows: [{ entity: 's.p', label: 'Power draw' }] },
      hass({ 's.p': ent('42', { unit_of_measurement: 'W' }, 's.p') }),
    );
    expect(root(card).querySelector<HTMLElement>('.lbl')!.title).toBe('Power draw');
    expect(root(card).querySelector<HTMLElement>('.val')!.title).toBe('42 W');
    expect(sheet()).toMatch(/\.val \{[^}]*text-align: end/);
    expect(sheet()).toMatch(/\.val\.bad \{[^}]*font-weight: 700/);
    expect(sheet()).toMatch(/\.kv-row \{[^}]*grid-template-columns: minmax\(0, 1fr\) minmax\(0/);
    expect(sheet()).toMatch(/\.kv-row \{[^}]*min-height: 40px/);
  });

  it('row click opens more-info for that row only; Enter and Space too', async () => {
    const card = await mountCard<BoberopiaKvCard>(TAG, cfg, h());
    const events = collectActions(card);
    const r = rows(card);
    expect(r[1].hasAttribute('data-bober-own-action')).toBe(true);
    expect(r[1].getAttribute('role')).toBe('button');
    expect(r[1].getAttribute('tabindex')).toBe('0');
    r[1].click();
    expect(events.length).toBe(1);
    expect(events[0].detail.config.entity).toBe('sensor.example_b');
    expect(events[0].detail.config.tap_action).toEqual({ action: 'more-info' });
    r[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(events.length).toBe(2);
    expect(events[1].detail.config.entity).toBe('sensor.example_a');
    const space = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    r[1].dispatchEvent(space);
    expect(events.length).toBe(3);
    expect(space.defaultPrevented).toBe(true);
  });

  it('card itself has no tap action', async () => {
    const card = await mountCard<BoberopiaKvCard>(TAG, cfg, h());
    const events = collectActions(card);
    root(card).querySelector<HTMLElement>('.title')!.click();
    expect(events.length).toBe(0);
  });

  it('re-renders when any row entity changes', async () => {
    const card = await mountCard<BoberopiaKvCard>(TAG, cfg, h());
    card.hass = hass({
      'sensor.example_a': ent('on', {}, 'sensor.example_a'),
      'sensor.example_b': ent('on', {}, 'sensor.example_b'),
    });
    await card.updateComplete;
    expect(rows(card)[1].querySelector('.val')!.classList).not.toContain('bad');
  });

  it('requires rows with entity and label', () => {
    expect(() => new BoberopiaKvCard().setConfig({ type: TAG } as never)).toThrow(
      'rows must be a list',
    );
  });

  it('stub type is custom:boberopia-kv', () => {
    expect(BoberopiaKvCard.getStubConfig(hass({})).type).toBe('custom:boberopia-kv');
  });
});
