import '../src/index';

import { dockerTableModel } from 'bober-core/cards/docker-table';
import { afterEach, describe, expect, it } from 'vitest';

import {
  BoberopiaDockerTableCard,
  cpuCells,
  DOCKER_EMPTY,
  dockerLook,
  healthText,
  rowKeys,
  rowMood,
  stateText,
} from '../src/cards/docker-table';
import { creatureFor } from '../src/creatures/registry';
import { collectActions, ent, hass, mountCard } from './helpers';

afterEach(() => {
  document.body.replaceChildren();
});

const TAG = 'boberopia-docker-table';
const C = 'sensor.example_docker_containers';
const S = 'sensor.example_docker_container_stats';
const states = (containers: unknown, stats?: unknown) =>
  hass({
    [C]: ent('ok', { containers, friendly_name: 'Example containers' }, C),
    [S]: ent('ok', stats === undefined ? {} : { containers: stats }, S),
  });
const mount = (cfg: Record<string, unknown>, h = states([])) =>
  mountCard<BoberopiaDockerTableCard>(TAG, cfg, h);
const q = (el: HTMLElement, sel: string) => [...el.shadowRoot!.querySelectorAll<HTMLElement>(sel)];
const flat = (el: Element | null | undefined) =>
  (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const rows = (card: HTMLElement) => q(card, '.procs .drow:not(.head)');
const headMood = (row: Element) =>
  [...row.querySelector('.entity-head svg')!.classList].find((x) => x.startsWith('mood-'));
const resident = (card: HTMLElement) => card.shadowRoot!.querySelector('.peek .creature')!;
const residentMood = (card: HTMLElement) =>
  [...resident(card).classList].find((x) => x.startsWith('mood-'));
const bubble = (card: HTMLElement) =>
  card.shadowRoot!.querySelector<HTMLElement>('.peek-bubble .bubble')!;

describe('numbers follow the profile', () => {
  const stats = [
    { name: 'a', cpu_percent: 3.44, memory_usage_mib: 1234.4 },
    { name: 'b', cpu_percent: 1, memory_usage_mib: 512 },
  ];
  const cont = [
    { name: 'a', state: 'running' },
    { name: 'b', state: 'running' },
  ];
  const text = async (locale: Record<string, unknown>, sel: string) => {
    const h = hass(
      { [C]: ent('ok', { containers: cont }, C), [S]: ent('ok', { containers: stats }, S) },
      { locale: { language: 'en', ...locale } },
    );
    const card = await mount({ containers_entity: C, stats_entity: S }, h);
    return q(card, sel).map((e) => flat(e));
  };
  it('it', async () => {
    const r = await text({ language: 'it' }, '.procs .drow:not(.head)');
    expect(r[0]).toContain('3,4%');
    expect(r[0]).toContain('1234M');
    const title = await text({ language: 'it' }, '.title .summary');
    expect(title[0]).toContain('cpu 4,4%');
    expect(title[0]).toContain('mem 1,71G');
  });
  it('en', async () => {
    const r = await text({ language: 'en' }, '.procs .drow:not(.head)');
    expect(r[0]).toContain('3.4%');
    expect(r[0]).toContain('1234M');
  });
  it('none and comma_decimal', async () => {
    const none = await text({ language: 'it', number_format: 'none' }, '.procs .drow:not(.head)');
    expect(none[0]).toContain('3.4%');
    expect(none[0]).toContain('1234M');
    const comma = await text(
      { language: 'it', number_format: 'comma_decimal' },
      '.procs .drow:not(.head)',
    );
    expect(comma[0]).toContain('1234M');
  });
});

describe('row look', () => {
  it('fills 8 cells at 25% cpu and never past', () => {
    expect(cpuCells(0)).toBe(0);
    expect(cpuCells(12.5)).toBe(4);
    expect(cpuCells(25)).toBe(8);
    expect(cpuCells(400)).toBe(8);
    expect(cpuCells(-3)).toBe(0);
  });

  it('reads state and health in sentence case', () => {
    expect(stateText({ state: 'running' })).toBe('Running');
    expect(stateText({ state: '' })).toBe('?');
    expect(healthText({ healthText: 'healthy' })).toBe('Healthy');
    expect(healthText({ healthText: null })).toBe('—');
  });

  it('a head is happy only while running and fine', () => {
    expect(rowMood({ running: true, bad: false })).toBe('happy');
    expect(rowMood({ running: true, bad: true })).toBe('worried');
    expect(rowMood({ running: false, bad: false })).toBe('worried');
  });

  it('keys rows by name, unique even when a name repeats', () => {
    expect(rowKeys([{ name: 'a' }, { name: 'b' }, { name: 'a' }]).map((x) => x.key)).toEqual([
      'a',
      'b',
      'a#1',
    ]);
  });
});

describe('dockerLook', () => {
  const rackoon = creatureFor({ cardType: TAG });
  const model = (containers: unknown) => dockerTableModel(containers, undefined);
  const so = (state: string, attrs: Record<string, unknown> = {}) => ent(state, attrs, C);

  it('picks Rackoon for the card', () => {
    expect(rackoon.id).toBe('rackoon');
  });

  it('is happy when nothing is at fault, even with a stopped container', () => {
    const m = model([
      { name: 'a', state: 'running' },
      { name: 'b', state: 'exited' },
    ]);
    expect(dockerLook(rackoon, m, so('ok'), C)).toEqual({ mood: 'happy', bubble: null });
  });

  it('is worried on a fault', () => {
    const m = model([{ name: 'a', state: 'restarting' }]);
    expect(dockerLook(rackoon, m, so('ok'), C)).toEqual({ mood: 'worried', bubble: null });
  });

  it('is offline when the sensor is missing or unavailable and says so; quiet when unknown', () => {
    const m = model([]);
    expect(dockerLook(rackoon, m, undefined, C)).toEqual({
      mood: 'offline',
      bubble: `${C}: I can't reach this device`,
    });
    expect(dockerLook(rackoon, m, so('unavailable', { friendly_name: 'Boxes' }), C)).toEqual({
      mood: 'offline',
      bubble: "Boxes: I can't reach this device",
    });
    expect(dockerLook(rackoon, m, so('unknown'), C)).toEqual({ mood: 'offline', bubble: null });
    expect(dockerLook(rackoon, m, so('ok'), C)).toEqual({ mood: 'offline', bubble: null });
  });

  it("lets a creature's own say() speak, and worry", () => {
    const talker = { ...rackoon, say: () => 'Boxes: hello' };
    const m = model([{ name: 'a', state: 'running' }]);
    expect(dockerLook(talker, m, so('ok'), C)).toEqual({ mood: 'worried', bubble: 'Boxes: hello' });
  });
});

describe('malformed data', () => {
  it.each([
    ['a string', 'oops'],
    ['an object', { a: 1 }],
    ['a number', 5],
    ['null', null],
  ])('attribute is %s', async (_n, v) => {
    const card = await mount({ containers_entity: C, stats_entity: S }, states(v, v));
    expect(card.shadowRoot!.textContent).toContain(DOCKER_EMPTY);
    expect(rows(card)).toHaveLength(0);
  });

  it('items that are null, numbers, strings or lack a name are skipped', async () => {
    const card = await mount(
      { containers_entity: C, stats_entity: S },
      states([null, 3, 'x', {}, { state: 'running' }, { name: 5 }], [null, 7, { cpu_percent: 1 }]),
    );
    expect(card.shadowRoot!.textContent).toContain(DOCKER_EMPTY);
  });

  it('a non-numeric cpu_percent counts as 0 and still renders the row', async () => {
    const card = await mount(
      { containers_entity: C, stats_entity: S },
      states(
        [{ name: 'a', state: 'running' }],
        [{ name: 'a', cpu_percent: 'high', memory_usage_mib: {} }],
      ),
    );
    const row = rows(card)[0];
    expect(row.textContent).toContain('0.0%');
    expect(row.textContent).not.toContain('NaN');
  });

  it('missing entities show the empty line and an offline Rackoon that says so', async () => {
    const card = await mount({ containers_entity: C, stats_entity: S }, hass({}));
    expect(card.shadowRoot!.textContent).toContain(DOCKER_EMPTY);
    expect(card.shadowRoot!.textContent).toContain('0 containers');
    expect(residentMood(card)).toBe('mood-offline');
    expect(bubble(card).textContent).toBe(`${C}: I can't reach this device`);
  });
});

describe('render', () => {
  const containers = [
    { name: 'web', state: 'running', health: 'healthy', status: 'Up 2h' },
    { name: 'db', state: 'restarting', health: 'none', status: 'Restarting' },
    { name: 'old', state: 'exited', status: 'Exited (0) 3 days ago' },
  ];
  const stats = [{ name: 'web', cpu_percent: 12.5, memory_usage_mib: 1536 }];
  const find = (card: HTMLElement, name: string) =>
    rows(card).find((r) => r.querySelector('.dname')!.textContent.includes(name))!;

  it('draws the cpu bar half full at 12.5%', async () => {
    const card = await mount({ containers_entity: C, stats_entity: S }, states(containers, stats));
    const bar = find(card, 'web').querySelector<HTMLElement>('.cpu .bar')!;
    expect(bar.dataset.cells).toBe('4');
    expect(bar.querySelector<HTMLElement>('.fill')!.style.width).toBe('50%');
    expect(find(card, 'web').querySelector('.cpu')!.textContent).toContain('12.5%');
  });

  it('caps the bar at 8 cells', async () => {
    const card = await mount(
      { containers_entity: C, stats_entity: S },
      states([{ name: 'a', state: 'running' }], [{ name: 'a', cpu_percent: 400 }]),
    );
    const bar = q(card, '.cpu .bar')[0];
    expect(bar.dataset.cells).toBe('8');
    expect(bar.querySelector<HTMLElement>('.fill')!.style.width).toBe('100%');
  });

  it('shows the summary with the alarm class on faults', async () => {
    const card = await mount({ containers_entity: C, stats_entity: S }, states(containers, stats));
    const summary = q(card, '.title .summary')[0];
    expect(flat(summary)).toBe('3 containers · 1 up · 1 fault · cpu 12.5% · mem 1.50G');
    expect(summary.querySelector('.r.alarm')!.textContent).toBe('1 fault');
  });

  it('shows no faults when everything is fine, and a happy Rackoon', async () => {
    const card = await mount({ containers_entity: C }, states([{ name: 'a', state: 'running' }]));
    const summary = q(card, '.title .summary')[0];
    expect(flat(summary)).toBe('1 container · 1 up · no faults · cpu 0.0% · mem 0.00G');
    expect(summary.querySelector('.alarm')).toBeNull();
    expect(resident(card).getAttribute('aria-label')).toBe('Rackoon');
    expect(residentMood(card)).toBe('mood-happy');
    expect(bubble(card).hidden).toBe(true);
  });

  it('Rackoon is worried while a container is at fault', async () => {
    const card = await mount({ containers_entity: C }, states(containers));
    expect(residentMood(card)).toBe('mood-worried');
  });

  it('without stats_entity cpu and mem are 0 even if the stats sensor exists', async () => {
    const card = await mount({ containers_entity: C }, states(containers, stats));
    expect(flat(q(card, '.title .summary')[0])).toContain('cpu 0.0%');
  });

  it('orders faults first and numbers the rows', async () => {
    const card = await mount({ containers_entity: C, stats_entity: S }, states(containers, stats));
    expect(rows(card).map((r) => flat(r.querySelector('.dname')))).toEqual(['▲ db', 'web', 'old']);
    expect(rows(card).map((r) => r.querySelector('.num')!.textContent)).toEqual(['01', '02', '03']);
  });

  it('marks a bad row, its marker and state with the alarm, state in sentence case', async () => {
    const card = await mount({ containers_entity: C }, states(containers));
    const bad = q(card, '.procs .drow.bad')[0];
    expect(bad.textContent).toContain('db');
    expect(bad.querySelectorAll('.alarm').length).toBe(2);
    expect(flat(bad.querySelector('.state'))).toBe('● Restarting');
    expect(bad.querySelector('.state')!.classList.contains('r')).toBe(true);
    expect(flat(find(card, 'web').querySelector('.state'))).toBe('● Running');
    expect(find(card, 'web').querySelector('.state')!.classList.contains('g')).toBe(true);
    expect(find(card, 'old').querySelector('.state')!.classList.contains('d')).toBe(true);
  });

  it('gives each row a Rackoon head: happy running, worried stopped or at fault', async () => {
    const card = await mount({ containers_entity: C }, states(containers));
    expect(find(card, 'web').querySelector('.entity-head')!.getAttribute('data-creature')).toBe(
      'rackoon',
    );
    expect(headMood(find(card, 'web'))).toBe('mood-happy');
    expect(headMood(find(card, 'db'))).toBe('mood-worried');
    expect(headMood(find(card, 'old'))).toBe('mood-worried');
    for (const r of rows(card)) expect(r.querySelectorAll('.entity-head')).toHaveLength(1);
  });

  it('lets `creature` pick the resident and the heads', async () => {
    const card = await mount({ containers_entity: C, creature: 'wiffle' }, states(containers));
    expect(resident(card).getAttribute('aria-label')).toBe('Wiffle');
    expect(rows(card)[0].querySelector('.entity-head')!.getAttribute('data-creature')).toBe(
      'wiffle',
    );
  });

  it('shows the dash for health none and fills the sm-only line with a title', async () => {
    const card = await mount({ containers_entity: C, stats_entity: S }, states(containers, stats));
    const db = q(card, '.procs .drow.bad')[0];
    expect(flat(db.querySelector('.sm-only'))).toBe('cpu 0.0% · mem 0M · — · Restarting');
    const web = find(card, 'web').querySelector<HTMLElement>('.sm-only')!;
    expect(flat(web)).toBe('cpu 12.5% · mem 1536M · Healthy · Up 2h');
    expect(web.title).toBe('cpu 12.5% · mem 1536M · Healthy · Up 2h');
    expect(find(card, 'old').querySelector<HTMLElement>('.dname')!.title).toBe('old');
  });

  it('uses the title option verbatim, defaulting to Containers', async () => {
    expect(
      flat((await mount({ containers_entity: C })).shadowRoot!.querySelector('.title-text')),
    ).toBe('Containers');
    document.body.replaceChildren();
    const t = await mount({ containers_entity: C, title: 'BOXES' });
    expect(flat(t.shadowRoot!.querySelector('.title-text'))).toBe('BOXES');
    document.body.replaceChildren();
    const e = await mount({ containers_entity: C, title: '' });
    expect(flat(e.shadowRoot!.querySelector('.title-text'))).toBe('Containers');
  });

  it('keeps a row keyed by name when the order changes', async () => {
    const card = await mount({ containers_entity: C }, states(containers));
    const web = find(card, 'web');
    card.hass = states([containers[0], { ...containers[1], state: 'running' }, containers[2]]);
    await card.updateComplete;
    expect(find(card, 'web')).toBe(web);
  });

  it('renders 40 rows with one small head each', async () => {
    const many = Array.from({ length: 40 }, (_, i) => ({ name: `c${i}`, state: 'running' }));
    const card = await mount({ containers_entity: C }, states(many));
    expect(rows(card)).toHaveLength(40);
    expect(q(card, '.procs .entity-head')).toHaveLength(40);
  });

  it('rows are passive: no own-action marker, no tap action', async () => {
    const card = await mount({ containers_entity: C }, states(containers));
    expect(q(card, '[data-bober-own-action]')).toHaveLength(0);
    expect(q(card, 'button, [role="button"], [tabindex]')).toHaveLength(0);
    const events = collectActions(card);
    rows(card)[0].dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    expect(events).toHaveLength(0);
  });
});

describe('responsive css', () => {
  const css = (BoberopiaDockerTableCard.styles as unknown as { cssText?: string }[])
    .map((s) => s.cssText ?? '')
    .join('');
  it('folds rows under 600px with the sm-only line', () => {
    expect(css).toMatch(/\.sm-only \{\s*display: none;/);
    const block = /@container \(max-width: 599px\) \{([\s\S]*?)\n {6}\}/.exec(css)?.[1] ?? '';
    expect(block).toMatch(/\.drow \{\s*grid-template-columns: 24px minmax\(0, 1fr\) auto;/);
    expect(block).toMatch(/\.drow > \.xs \{\s*display: none;/);
    expect(block).toMatch(/\.sm-only \{\s*display: block;\s*grid-column: 2 \/ -1;/);
    expect(block).toMatch(/\.drow\.head \{\s*display: none;/);
  });
  it('has no button sheet', () => {
    expect(css).not.toContain('.brick-btn');
  });
});

describe('editor', () => {
  it('stub type is custom:boberopia-docker-table', () => {
    expect(BoberopiaDockerTableCard.getStubConfig(hass({}))).toEqual({
      type: 'custom:boberopia-docker-table',
      containers_entity: 'sensor.docker_containers',
      stats_entity: 'sensor.docker_container_stats',
    });
  });
});
