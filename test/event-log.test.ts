import '../src/index';

import { eventLineModels, lastEventMinutes } from 'bober-core/cards/event-log';
import type { HomeAssistant } from 'bober-core/types';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  BoberopiaEventLogCard,
  eventLogLook,
  eventLook,
  lastAgoText,
  lineKeys,
  LOG_EMPTY,
} from '../src/cards/event-log';
import { collectActions, ent, hass, mountCard } from './helpers';

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

const TAG = 'boberopia-event-log';
const E = 'sensor.example_event_log';
const states = (events: unknown) =>
  hass({ [E]: ent('ok', { events, friendly_name: 'Example log' }, E) });
const mount = (cfg: Record<string, unknown> = {}, h = states([])) =>
  mountCard<BoberopiaEventLogCard>(TAG, { entity: E, ...cfg }, h);
const q = (el: HTMLElement, sel: string) => [...el.shadowRoot!.querySelectorAll<HTMLElement>(sel)];
const flat = (el: Element | null | undefined) =>
  (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const resident = (card: HTMLElement) => card.shadowRoot!.querySelector('.peek .creature')!;
const residentMood = (card: HTMLElement) =>
  [...resident(card).classList].find((x) => x.startsWith('mood-'));
const bubble = (card: HTMLElement) =>
  card.shadowRoot!.querySelector<HTMLElement>('.peek-bubble .bubble')!;
const source = (card: HTMLElement) => flat(card.shadowRoot!.querySelector('.title .source'));

/** Local-time ISO-less string the Date constructor parses as local time. */
const at = (y: number, mo: number, d: number, h = 0, mi = 0, s = 0) =>
  new Date(y, mo, d, h, mi, s).toISOString();

/** The lines as the card renders them: the core's line models in the Boberopia look. */
const eventLines = (events: unknown, quiet: string[], rows: number, h?: HomeAssistant) =>
  eventLineModels(events, quiet, rows, h).map((m) => eventLook(m, h));
/** The header's last-event text as the card renders it. */
const lastAgo = (events: unknown, now: number) => lastAgoText(lastEventMinutes(events, now));

describe('eventLines', () => {
  const t = at(2026, 11, 5, 7, 3, 9);

  it.each([
    ['on', 'g'],
    ['none', 'g'],
    ['home', 'g'],
    ['running', 'g'],
    ['ok', 'g'],
    ['OK', 'g'],
    ['off', 'r'],
    ['unavailable', 'a'],
    ['5', 'a'],
  ])('colours %s as %s', (to, cls) => {
    expect(eventLines([{ t, id: 'light.a', to }], [], 25)[0].cls).toBe(cls);
  });

  it('a numeric to is amber text, never a throw', () => {
    const [l] = eventLines([{ t, id: 'x.a', to: 5 }], [], 25);
    expect(l.to).toBe('5');
    expect(l.cls).toBe('a');
  });

  it('formats numeric from and to with the profile, text in sentence case', () => {
    const it_ = hass({}, { locale: { language: 'it' } });
    const [l] = eventLines([{ t, id: 'x.a', from: 1234.5, to: 3.4 }], [], 25, it_);
    expect([l.from, l.to]).toEqual(['1.234,5', '3,4']);
    const [m] = eventLines([{ t, id: 'x.a', from: '1234.5', to: 'not_home' }], [], 25, it_);
    expect([m.from, m.to]).toEqual(['1234.5', 'Not home']);
  });

  it('shows the time and the day in the profile', () => {
    const ev = [
      { t: at(2026, 11, 1, 14, 5, 9), id: 'a.b', to: 'on' },
      { t: at(2026, 10, 30, 9, 5, 7), id: 'a.b', to: 'on' },
    ];
    const prof = (locale: Record<string, unknown>) =>
      hass({}, { locale: { language: 'it', ...locale } });
    const it24 = eventLines(ev, [], 25, prof({}));
    expect(it24.map((l) => l.time)).toEqual(['14:05:09', '09:05:07']);
    expect(it24.map((l) => l.daySep)).toEqual(['1 dic', '30 nov']);
    const us = eventLines(ev, [], 25, prof({ language: 'en-US', time_format: '12' }));
    expect(us.map((l) => l.time)).toEqual(['2:05:09 PM', '9:05:07 AM']);
    expect(us.map((l) => l.daySep)).toEqual(['1 Dec', '30 Nov']);
    expect(eventLines(ev, [], 25, prof({ time_format: '12' }))[0].time).toBe('2:05:09 PM');
  });

  it('off is quiet for a quiet prefix, coral otherwise', () => {
    const ev = [
      { t, id: 'binary_sensor.example_peer_phone', to: 'off' },
      { t, id: 'binary_sensor.example_door', to: 'off' },
    ];
    const lines = eventLines(ev, ['binary_sensor.example_peer_'], 25);
    expect(lines.map((l) => l.cls)).toEqual(['d', 'r']);
    expect(lines.map((l) => l.status)).toEqual(['quiet', 'bad']);
  });

  it('labels with the name or id verbatim, ? when missing', () => {
    const ev = [
      { t, id: 'a.b', name: 'Front  door lock', to: 'on' },
      { t, id: 'a.c', to: 'on' },
      { t, to: 'on' },
    ];
    expect(eventLines(ev, [], 25).map((l) => l.label)).toEqual(['Front  door lock', 'a.c', '?']);
  });

  it('formats the time with seconds in local time and from/to in sentence case', () => {
    const [l] = eventLines([{ t, id: 'a.b', from: 'off', to: 'on' }], [], 25);
    expect(l.time).toBe('7:03:09 AM');
    expect(l.from).toBe('Off');
    expect(l.to).toBe('On');
    expect(eventLines([{ t, id: 'a.b', to: 'on' }], [], 25)[0].from).toBe('—');
  });

  it('adds a day label only when the day changes', () => {
    const ev = [
      { t: at(2026, 11, 5, 9), id: 'a.b', to: 'on' },
      { t: at(2026, 11, 5, 8), id: 'a.b', to: 'on' },
      { t: at(2026, 11, 4, 23), id: 'a.b', to: 'on' },
    ];
    expect(eventLines(ev, [], 25).map((l) => l.daySep)).toEqual(['5 Dec', undefined, '4 Dec']);
  });

  it('does not repeat the day label across an invalid line between same-day lines', () => {
    const ev = [
      { t: at(2026, 11, 5, 9), id: 'a.b', to: 'on' },
      { t: 'garbage', id: 'a.b', to: 'on' },
      { t: at(2026, 11, 5, 8), id: 'a.b', to: 'on' },
    ];
    expect(eventLines(ev, [], 25).map((l) => l.daySep)).toEqual(['5 Dec', undefined]);
  });

  it('keys lines by time, label and state, unique even when an event repeats', () => {
    const ev = [
      { t, id: 'a.b', to: 'on' },
      { t, id: 'a.b', to: 'on' },
      { t, id: 'a.c', to: 'on' },
    ];
    const models = eventLineModels(ev, [], 25);
    const keys = lineKeys(
      models.map((m) => eventLook(m)),
      models,
    ).map((x) => x.key);
    const ms = Date.parse(t);
    expect(keys).toEqual([`${ms}|a.b|On`, `${ms}|a.b|On#1`, `${ms}|a.c|On`]);
  });
});

describe('lastAgo', () => {
  const now = new Date(2026, 11, 5, 12, 0, 0).getTime();
  const ago = (min: number) => [{ t: new Date(now - min * 60000).toISOString() }];

  it('reads no events yet without a valid event', () => {
    expect(lastAgo([], now)).toBe('no events yet');
    expect(lastAgo('x', now)).toBe('no events yet');
    expect(lastAgo([{ t: 'bad' }], now)).toBe('no events yet');
  });
  it('uses m, h and d with the source thresholds', () => {
    expect(lastAgo(ago(5), now)).toBe('last 5m ago');
    expect(lastAgo(ago(59), now)).toBe('last 59m ago');
    expect(lastAgo(ago(120), now)).toBe('last 2h ago');
    expect(lastAgo(ago(1439), now)).toBe('last 24h ago');
    expect(lastAgo(ago(3 * 1440), now)).toBe('last 3d ago');
  });
  it('never goes negative for a future event', () => {
    expect(lastAgo(ago(-10), now)).toBe('last 0m ago');
  });
});

describe('eventLogLook', () => {
  it('is happy with events, asleep without, quiet', () => {
    expect(eventLogLook(ent('ok', {}, E), E, 3)).toEqual({ mood: 'happy', bubble: null });
    expect(eventLogLook(ent('ok', {}, E), E, 0)).toEqual({ mood: 'asleep', bubble: null });
  });
  it('is offline and says so when missing or unavailable; quiet when unknown', () => {
    expect(eventLogLook(undefined, E, 0)).toEqual({
      mood: 'offline',
      bubble: `${E}: I can't read the log`,
    });
    expect(eventLogLook(ent('unavailable', { friendly_name: 'Log' }, E), E, 0)).toEqual({
      mood: 'offline',
      bubble: "Log: I can't read the log",
    });
    expect(eventLogLook(ent('unknown', {}, E), E, 0)).toEqual({ mood: 'offline', bubble: null });
  });
});

it('writes once for each new event, even when Quillow stays happy', async () => {
  const first = { t: at(2026, 11, 5, 9), id: 'a.b', to: 'on' };
  const second = { t: at(2026, 11, 5, 10), id: 'a.c', to: 'on' };
  const third = { t: at(2026, 11, 5, 11), id: 'a.d', to: 'on' };
  const card = await mount({}, states([first]));
  expect(q(card, '.peek')[0].dataset.reaction).toBeUndefined();
  card.hass = states([second, first]);
  await card.updateComplete;
  expect(q(card, '.peek')[0].dataset.reaction).toBe('a');
  card.hass = states([second, first]);
  await card.updateComplete;
  expect(q(card, '.peek')[0].dataset.reaction).toBe('a');
  card.hass = states([third, second, first]);
  await card.updateComplete;
  expect(q(card, '.peek')[0].dataset.reaction).toBe('b');
});

describe('time column', () => {
  const logStyle = async (events: unknown, locale: Record<string, unknown>) => {
    const h = hass({ [E]: ent('ok', { events }, E) }, { locale: { language: 'en', ...locale } });
    const card = await mount({}, h);
    return card
      .shadowRoot!.querySelector<HTMLElement>('.log')!
      .style.getPropertyValue('--boberopia-time-w');
  };
  it('is as wide as the longest time of the card, in ch', async () => {
    const ev = [
      { t: at(2026, 11, 5, 23, 5, 7), id: 'a.b', to: 'on' },
      { t: at(2026, 11, 5, 9, 5, 7), id: 'a.b', to: 'off' },
    ];
    expect(await logStyle(ev, { time_format: '12' })).toBe('11ch');
    expect(await logStyle(ev, { time_format: '24' })).toBe('8ch');
    expect(await logStyle([ev[1]], { time_format: '12' })).toBe('10ch');
  });
  it('has a minimum for an empty log', async () => {
    expect(await logStyle([], {})).toBe('8ch');
  });
});

describe('render', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(new Date(2026, 11, 5, 12, 0, 0));
  });
  const EVENTS = [
    {
      t: at(2026, 11, 5, 11, 55),
      id: 'binary_sensor.example_door',
      name: 'Door',
      from: 'on',
      to: 'off',
    },
    { t: at(2026, 11, 4, 8, 0, 1), id: 'light.example', from: 'off', to: 'on' },
  ];

  it('renders day labels, rows, the bad class, the bullets and the title', async () => {
    const card = await mount({}, states(EVENTS));
    const rows = q(card, '.log .row');
    expect(rows).toHaveLength(2);
    expect(rows[0].classList.contains('bad')).toBe(true);
    expect(rows[1].classList.contains('bad')).toBe(false);
    expect(q(card, '.daysep').map(flat)).toEqual(['5 Dec', '4 Dec']);
    expect(flat(rows[0])).toBe('11:55:00 AM Door On → Off');
    expect(flat(rows[1])).toBe('8:00:01 AM light.example Off → On');
    expect(rows[0].querySelector('.arrow .r')!.textContent).toBe('Off');
    expect(rows[0].querySelector('.dot')!.classList.contains('bad')).toBe(true);
    expect(rows[1].querySelector('.dot')!.classList.contains('good')).toBe(true);
    expect(flat(card.shadowRoot!.querySelector('.title-text'))).toBe('Event log');
    expect(source(card)).toBe('2 events · last 5m ago');
  });

  it('gives a truncated name and change their full text as a title', async () => {
    const card = await mount({}, states(EVENTS));
    const row = q(card, '.log .row')[1];
    expect(row.querySelector<HTMLElement>('.label')!.title).toBe('light.example');
    expect(row.querySelector<HTMLElement>('.arrow')!.title).toBe('Off → On');
  });

  it('draws one bullet per row and no creature head in the rows', async () => {
    const many = Array.from({ length: 60 }, (_, i) => ({
      t: at(2026, 11, 5, 10, i % 60),
      id: `sensor.example_${i}`,
      to: String(i),
    }));
    const card = await mount({ rows: 60 }, states(many));
    expect(q(card, '.log .row')).toHaveLength(60);
    expect(q(card, '.log .dot')).toHaveLength(60);
    expect(q(card, '.log .entity-head, .log svg')).toHaveLength(0);
  });

  it('keeps a row node when a new event arrives on top', async () => {
    const card = await mount({}, states(EVENTS));
    const door = q(card, '.log .row')[0];
    card.hass = states([{ t: at(2026, 11, 5, 11, 58), id: 'a.new', to: 'on' }, ...EVENTS]);
    await card.updateComplete;
    expect(q(card, '.log .row')[1]).toBe(door);
  });

  it('uses the title, rows and quiet options; rows null falls back to 25', async () => {
    const many = Array.from({ length: 30 }, (_, i) => ({
      t: at(2026, 11, 5, 10, i),
      id: 'binary_sensor.example_peer_x',
      to: 'off',
    }));
    const card = await mount(
      { title: 'LOG', rows: 3, quiet: ['binary_sensor.example_peer_'] },
      states(many),
    );
    expect(flat(card.shadowRoot!.querySelector('.title-text'))).toBe('LOG');
    expect(q(card, '.log .row')).toHaveLength(3);
    expect(q(card, '.log .row.bad')).toHaveLength(0);
    expect(q(card, '.log .dot.quiet')).toHaveLength(3);
    const c2 = await mount({ rows: null }, states(many));
    expect(q(c2, '.log .row')).toHaveLength(25);
  });

  it('says 1 event in the singular', async () => {
    const card = await mount({}, states([EVENTS[0]]));
    expect(source(card)).toBe('1 event · last 5m ago');
  });

  it('ticks every minute and disconnecting stops it', async () => {
    const card = await mount({}, states(EVENTS));
    const spy = vi.spyOn(card as unknown as { renderBody(): unknown }, 'renderBody');
    await vi.advanceTimersByTimeAsync(60_000);
    await card.updateComplete;
    expect(spy).toHaveBeenCalledTimes(1);
    expect(source(card)).toBe('2 events · last 6m ago');
    card.remove();
    spy.mockClear();
    await vi.advanceTimersByTimeAsync(180_000);
    expect(spy).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('Quillow lives on the card, parked and quiet', async () => {
    const card = await mount({}, states(EVENTS));
    expect(resident(card).getAttribute('aria-label')).toBe('Quillow');
    expect(residentMood(card)).toBe('mood-happy');
    expect(card.shadowRoot!.querySelector('.peek')!.classList.contains('walking')).toBe(false);
    expect(bubble(card).hidden).toBe(true);
  });

  it('lets `creature` pick the resident', async () => {
    const card = await mount({ creature: 'hootle' }, states(EVENTS));
    expect(resident(card).getAttribute('aria-label')).toBe('Hootle');
  });

  it('rows are passive: no own-action marker, no tap action', async () => {
    const card = await mount({}, states(EVENTS));
    expect(q(card, '[data-bober-own-action]')).toHaveLength(0);
    expect(q(card, 'button, [role="button"], [tabindex]')).toHaveLength(0);
    const events = collectActions(card);
    q(card, '.log .row')[0].dispatchEvent(
      new MouseEvent('click', { bubbles: true, composed: true }),
    );
    expect(events).toHaveLength(0);
  });
});

describe('malformed data', () => {
  it.each([
    ['a string', 'oops'],
    ['an object', { a: 1 }],
    ['null', null],
    ['a number', 4],
    ['null or numeric items', [null, 3, 'x']],
    ['missing t', [{ id: 'a.b', to: 'on' }]],
    ['non-ISO t', [{ t: 'last tuesday', id: 'a.b', to: 'on' }]],
  ])('events as %s shows the empty line and an asleep Quillow', async (_n, v) => {
    const card = await mount({}, states(v));
    expect(flat(card.shadowRoot!.querySelector('.log'))).toBe(LOG_EMPTY);
    expect(q(card, '.log .row')).toHaveLength(0);
    expect(residentMood(card)).toBe('mood-asleep');
  });

  it('a missing entity shows the empty line, no events yet and an offline Quillow', async () => {
    const card = await mount({}, hass({}));
    expect(card.shadowRoot!.textContent).toContain(LOG_EMPTY);
    expect(source(card)).toBe('0 events · no events yet');
    expect(residentMood(card)).toBe('mood-offline');
    expect(bubble(card).textContent).toBe(`${E}: I can't read the log`);
  });

  it('a bad line among good ones drops only that line', async () => {
    const card = await mount(
      {},
      states([{ t: 'x', id: 'a.b', to: 'on' }, null, { t: at(2026, 11, 5, 1), id: 'a.ok', to: 5 }]),
    );
    expect(q(card, '.log .row')).toHaveLength(1);
    expect(card.shadowRoot!.textContent).not.toContain('NaN');
  });
});

describe('css', () => {
  const css = (BoberopiaEventLogCard.styles as unknown as { cssText?: string }[])
    .map((s) => s.cssText ?? '')
    .join('');
  it('scrolls inside a 420px box with one time column', () => {
    expect(css).toMatch(/\.log \{\s*max-height: 420px;\s*overflow-y: auto;/);
    expect(css).toMatch(
      /grid-template-columns: 14px var\(--boberopia-time-w, 8ch\) minmax\(0, 1fr\) auto;/,
    );
    expect(css).toMatch(/\.arrow \{[^}]*text-align: right;/);
  });
  it('folds a row under 400px, the change under the name', () => {
    const block = /@container \(max-width: 399px\) \{([\s\S]*?)\n {6}\}/.exec(css)?.[1] ?? '';
    expect(block).toMatch(/grid-template-columns: 14px minmax\(0, 1fr\) auto;/);
    expect(block).toMatch(/'dot label time'\s*'\. arrow arrow'/);
  });
  it('keeps coral text bold and has no button sheet', () => {
    expect(css).toMatch(/\.arrow \.r \{\s*font-weight: 700;/);
    expect(css).not.toContain('.brick-btn');
  });
});

describe('editor', () => {
  it('stub type is custom:boberopia-event-log', () => {
    expect(BoberopiaEventLogCard.getStubConfig(hass({}))).toEqual({
      type: 'custom:boberopia-event-log',
      entity: 'sensor.event_log',
    });
  });
});
