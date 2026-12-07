import '../src/index';

import { lightExtra, switchboardRowModel } from 'bober-core/cards/switchboard';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  BoberopiaSwitchboardCard,
  headCreatureId,
  lightLook,
  switchboardLook,
  tagLook,
} from '../src/cards/switchboard';
import { collectActions, ent, hass, mountCard, pointer, root, tap } from './helpers';

const TAG = 'boberopia-switchboard';
const LIGHT = 'light.example_lamp';
const SW = 'switch.example_plug';
const BS = 'binary_sensor.example_door';
const ROW = 'sensor.example_row';
const INFO = 'input_datetime.example_until';
const FAN = 'fan.example';
const states = (extra: Record<string, ReturnType<typeof ent>> = {}) =>
  hass({
    [LIGHT]: ent('on', { brightness: 128, rgb_color: [255, 0, 10] }, LIGHT),
    [SW]: ent('off', {}, SW),
    [BS]: ent('on', {}, BS),
    [ROW]: ent('online', {}, ROW),
    ...extra,
  });
const rows = [
  {
    label: 'LIVING',
    entity: ROW,
    buttons: [
      { label: 'LAMP', entity: LIGHT },
      { label: 'PLUG', entity: SW, hold_entity: INFO },
      { label: 'DOOR', entity: BS },
    ],
  },
  { label: 'BARE', buttons: [{ label: 'X', entity: 'cover.x' }] },
];
const mount = (cfg: Record<string, unknown> = {}, h = states()) =>
  mountCard<BoberopiaSwitchboardCard>(TAG, { rows, ...cfg }, h);
const btns = (c: HTMLElement) => [...root(c).querySelectorAll<HTMLButtonElement>('.brick-btn')];
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const creatureOf = (c: HTMLElement) => q(c, '.peek .creature')!;
const bubble = (c: HTMLElement) => q(c, '.peek-bubble .bubble')!;
const headOf = (b: Element) => b.querySelector<HTMLElement>('.entity-head')!;
const headMood = (b: Element) =>
  /mood-(\w+)/.exec(headOf(b).querySelector('svg')!.getAttribute('class')!)![1];

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe('switchboard words', () => {
  it('lightLook writes brightness with % and the colour as rgb()', () => {
    const fa = hass({}, { locale: { language: 'fa' } });
    expect(lightLook(lightExtra(ent('on', { brightness: 128 }, LIGHT), fa)).brightness).toBe(
      ' ۵۰%',
    );
    expect(lightLook(lightExtra(ent('on', { brightness: 128 }, LIGHT)))).toEqual({
      brightness: ' 50%',
      rgb: '',
    });
    expect(lightLook(lightExtra(ent('on', { rgb_color: [1, 2, 3] }, LIGHT))).rgb).toBe(
      'rgb(1,2,3)',
    );
    expect(lightLook(lightExtra(undefined))).toEqual({ brightness: '', rgb: '' });
  });

  it('tagLook: Offline, else the state with a capital', () => {
    expect(tagLook({ offline: true, state: 'unavailable' })).toEqual({
      cls: 'offline',
      text: 'Offline',
    });
    expect(tagLook({ offline: false, state: 'online' })).toEqual({
      cls: 'online',
      text: 'Online',
    });
  });

  it('heads: the matched creature, else Plugsy', () => {
    const h = states();
    expect(headCreatureId(h, SW)).toBe('plugsy');
    expect(headCreatureId(h, FAN)).toBe('breezle');
    expect(headCreatureId(h, 'cover.x')).toBe('rollipede');
    expect(headCreatureId(h, 'scene.example_nothing')).toBe('plugsy');
  });
});

describe('switchboard look', () => {
  const look = (h: ReturnType<typeof hass>, r = rows) =>
    switchboardLook(
      r.map((x) => switchboardRowModel(x, h)),
      'Plugs',
      h,
    );
  const swOnly = [{ label: 'A', buttons: [{ label: 'P', entity: SW }] }];

  it('is happy when any switch is on, asleep when none is', () => {
    expect(look(states())).toEqual({ mood: 'happy', bubble: null });
    expect(look(states(), swOnly)).toEqual({ mood: 'asleep', bubble: null });
    // A read-only sensor that is on does not count as a switch.
    const sensorOn = [{ label: 'A', buttons: [{ label: 'D', entity: BS }] }];
    expect(look(states(), sensorOn).mood).toBe('asleep');
  });

  it('is offline and says so when every button is unreachable', () => {
    expect(look(hass({}))).toEqual({
      mood: 'offline',
      bubble: "Plugs: I can't reach these switches",
    });
  });

  it('is offline and quiet when every button is merely unknown', () => {
    const unknown = (id: string) => ent('unknown', {}, id);
    const all = hass(Object.fromEntries([LIGHT, SW, BS, 'cover.x'].map((id) => [id, unknown(id)])));
    expect(look(all)).toEqual({ mood: 'offline', bubble: null });
    const one = hass({ [LIGHT]: unknown(LIGHT), [SW]: ent('unavailable', {}, SW) });
    expect(
      look(one, [
        {
          label: 'A',
          buttons: [
            { label: 'L', entity: LIGHT },
            { label: 'P', entity: SW },
          ],
        },
      ]),
    ).toEqual({
      mood: 'offline',
      bubble: "Plugs: I can't reach these switches",
    });
  });
});

describe('boberopia-switchboard', () => {
  it('title, source, rows and the min custom property', async () => {
    const c = await mount({ source: 'src', min: '92px' });
    expect(q(c, '.title-text')!.textContent).toBe('Switchboard');
    expect(q(c, '.source')!.textContent).toBe('src');
    expect(q(c, '.sw-seg')!.style.getPropertyValue('--boberopia-sw-min')).toBe('92px');
    const d = await mount();
    expect(q(d, '.sw-seg')!.style.getPropertyValue('--boberopia-sw-min')).toBe('64px');
  });

  it('rows stretch few buttons and never overflow a narrow card', () => {
    const css = (BoberopiaSwitchboardCard.styles as unknown[])
      .flat(Infinity as 1)
      .map(String)
      .join('\n');
    expect(css).toMatch(/repeat\(\s*auto-fit,\s*minmax\(min\(100%, var\(--boberopia-sw-min/);
    expect(css).not.toContain('auto-fill');
    expect(css).toMatch(/\.sw-seg \.brick-btn \{[^}]*min-width: 0/);
    expect(css).toMatch(/\.sw-text \{[^}]*overflow-wrap: break-word/);
  });

  it('row tag: the state, Offline in coral, none without entity', async () => {
    const c = await mount();
    const tags = [...root(c).querySelectorAll('.sw-tag')];
    expect(tags).toHaveLength(1);
    expect(tags[0].textContent).toBe('Online');
    const dead = await mount({}, states({ [ROW]: ent('unavailable', {}, ROW) }));
    expect(q(dead, '.sw-tag.offline')!.textContent).toBe('Offline');
    const gone = await mount({}, hass({}));
    expect(q(gone, '.sw-tag')!.textContent).toBe('Offline');
  });

  it('bricks: butter when on, beige when off, read-only dashed, light extras', async () => {
    const c = await mount();
    const b = btns(c);
    expect(b[0].classList.contains('lit')).toBe(true);
    expect(b[0].getAttribute('aria-pressed')).toBe('true');
    expect(b[0].textContent).toContain('LAMP 50%');
    expect(b[0].querySelector<HTMLElement>('.sw-dot')!.style.background).toContain(
      'rgb(255, 0, 10)',
    );
    expect(b[1].classList.contains('off')).toBe(true);
    expect(b[1].getAttribute('aria-pressed')).toBe('false');
    expect(b[1].querySelector('.sw-dot')).toBeNull();
    expect(b[2].classList.contains('ro')).toBe(true);
    expect(b[2].hasAttribute('aria-pressed')).toBe(false);
    expect(b[0].classList.contains('ro')).toBe(false);
  });

  it('each brick has a head that follows its switch', async () => {
    const h = states({ [FAN]: ent('on', {}, FAN) });
    const r = [{ label: 'A', buttons: [...rows[0].buttons, { label: 'FAN', entity: FAN }] }];
    const c = await mount({ rows: r }, h);
    const b = btns(c);
    expect(b.map((x) => headOf(x).dataset.creature)).toEqual([
      'glowmoth',
      'plugsy',
      'peeplet',
      'breezle',
    ]);
    expect(b.map(headMood)).toEqual(['happy', 'asleep', 'happy', 'happy']);
    const plugHead = headOf(b[1]);
    c.hass = states({ [FAN]: ent('on', {}, FAN), [SW]: ent('on', {}, SW) });
    await c.updateComplete;
    expect(headOf(btns(c)[1])).toBe(plugHead);
    expect(headMood(btns(c)[1])).toBe('happy');
    expect(plugHead.dataset.pop).toBe('a');
  });

  it('Plugsy lives on the card: happy, asleep, offline; never walks', async () => {
    const c = await mount();
    expect(creatureOf(c).getAttribute('aria-label')).toBe('Plugsy');
    expect(creatureOf(c).classList.contains('mood-happy')).toBe(true);
    expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
    expect(bubble(c).hidden).toBe(true);
    const off = await mount({
      rows: [{ label: 'A', buttons: [{ label: 'P', entity: SW }] }],
    });
    expect(creatureOf(off).classList.contains('mood-asleep')).toBe(true);
    const gone = await mount({}, hass({}));
    expect(creatureOf(gone).classList.contains('mood-offline')).toBe(true);
    expect(bubble(gone).textContent).toBe("Switchboard: I can't reach these switches");
    expect(btns(gone).every((x) => headMood(x) === 'offline')).toBe(true);
    const own = await mount({ creature: 'breezle' });
    expect(creatureOf(own).getAttribute('aria-label')).toBe('Breezle');
  });

  describe("group's creature", () => {
    const peek = (c: HTMLElement) => q(c, '.peek')!.dataset.creature;
    const group = (...entities: string[]) => ({
      rows: [{ label: 'G', buttons: entities.map((entity) => ({ label: 'X', entity })) }],
    });
    const L2 = 'light.example_two';
    const X1 = 'switch.example_xmas_one';
    const X2 = 'switch.example_xmas_two';

    it('lights only: glowmoth', async () => {
      const c = await mount(group(LIGHT, L2), states({ [L2]: ent('off', {}, L2) }));
      expect(peek(c)).toBe('glowmoth');
    });

    it('christmas switches only: treekachu', async () => {
      const c = await mount(
        group(X1, X2),
        states({ [X1]: ent('on', {}, X1), [X2]: ent('off', {}, X2) }),
      );
      expect(peek(c)).toBe('treekachu');
    });

    it('a mix of light, plug and fan keeps plugsy', async () => {
      const c = await mount(group(LIGHT, SW, FAN), states({ [FAN]: ent('on', {}, FAN) }));
      expect(peek(c)).toBe('plugsy');
    });

    it('a missing light next to a present light: glowmoth', async () => {
      const c = await mount(group(LIGHT, 'light.example_missing'));
      expect(peek(c)).toBe('glowmoth');
    });

    it('an unavailable light next to a lit one: glowmoth', async () => {
      const c = await mount(group(LIGHT, L2), states({ [L2]: ent('unavailable', {}, L2) }));
      expect(peek(c)).toBe('glowmoth');
    });

    it('no rows: plugsy', async () => {
      const c = await mount({ rows: [] });
      expect(peek(c)).toBe('plugsy');
    });

    it('the creature override beats a unanimous group', async () => {
      const c = await mount(
        { ...group(LIGHT, L2), creature: 'rackoon' },
        states({ [L2]: ent('off', {}, L2) }),
      );
      expect(peek(c)).toBe('rackoon');
    });
  });

  it('unavailable or missing: disabled and struck through', async () => {
    const c = await mount({}, states({ [SW]: ent('unavailable', {}, SW) }));
    const b = btns(c);
    expect(b[1].disabled).toBe(true);
    expect(b[1].classList.contains('dead')).toBe(true);
    expect(b[0].disabled).toBe(false);
    expect(btns(await mount({}, hass({}))).every((x) => x.disabled && x.matches('.dead'))).toBe(
      true,
    );
  });

  it('tap toggles through the core, without hass-action; disabled never calls', async () => {
    const h = states({ 'cover.x': ent('closed', {}, 'cover.x') });
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const events = collectActions(c);
    const b = btns(c);
    tap(b[0]);
    tap(b[1]);
    tap(b[3]);
    expect(spy.mock.calls).toEqual([
      ['light', 'toggle', { entity_id: LIGHT }],
      ['switch', 'toggle', { entity_id: SW }],
      ['homeassistant', 'toggle', { entity_id: 'cover.x' }],
    ]);
    expect(events).toEqual([]);
    const dh = hass({});
    const dspy = vi.spyOn(dh, 'callService');
    for (const x of btns(await mount({}, dh))) tap(x);
    expect(dspy).not.toHaveBeenCalled();
  });

  describe('hold', () => {
    beforeEach(() => vi.useFakeTimers());
    const info = (c: HTMLElement) => {
      const out: string[] = [];
      c.addEventListener('hass-more-info', (e) =>
        out.push((e as CustomEvent<{ entityId: string }>).detail.entityId),
      );
      return out;
    };

    it('opens hold_entity, else the entity, and does not toggle', async () => {
      const h = states();
      const spy = vi.spyOn(h, 'callService');
      const c = await mount({}, h);
      const out = info(c);
      const events = collectActions(c);
      const b = btns(c);
      for (const x of [b[1], b[0]]) {
        pointer(x, 'pointerdown');
        vi.advanceTimersByTime(600);
        pointer(x, 'pointerup');
      }
      expect(out).toEqual([INFO, LIGHT]);
      expect(spy).not.toHaveBeenCalled();
      expect(events).toEqual([]);
    });

    it('a read-only button opens more-info on tap', async () => {
      const c = await mount();
      const out = info(c);
      tap(btns(c)[2]);
      expect(out).toEqual([BS]);
    });

    it('holding a read-only button opens more-info exactly once', async () => {
      const c = await mount();
      const out = info(c);
      const events = collectActions(c);
      const b = btns(c)[2];
      pointer(b, 'pointerdown');
      vi.advanceTimersByTime(600);
      pointer(b, 'pointerup');
      b.click();
      expect(out).toEqual([BS]);
      expect(events).toEqual([]);
    });

    it('holding or tapping an unavailable button does nothing', async () => {
      const h = states({ [SW]: ent('unavailable', {}, SW) });
      const spy = vi.spyOn(h, 'callService');
      const c = await mount({}, h);
      const out = info(c);
      const events = collectActions(c);
      const b = btns(c)[1];
      expect(b.disabled).toBe(true);
      pointer(b, 'pointerdown');
      vi.advanceTimersByTime(600);
      pointer(b, 'pointerup');
      tap(b);
      expect(out).toEqual([]);
      expect(spy).not.toHaveBeenCalled();
      expect(events).toEqual([]);
    });

    it('a pointer moving past the slop cancels the press', async () => {
      const h = states();
      const spy = vi.spyOn(h, 'callService');
      const c = await mount({}, h);
      const out = info(c);
      const b = btns(c)[0];
      pointer(b, 'pointerdown', 0, 0);
      pointer(b, 'pointermove', 0, 30);
      vi.advanceTimersByTime(600);
      pointer(b, 'pointerup', 0, 30);
      expect(out).toEqual([]);
      expect(spy).not.toHaveBeenCalled();
    });
  });

  it('stub type is custom:boberopia-switchboard', () => {
    expect(BoberopiaSwitchboardCard.getStubConfig(hass({})).type).toBe(
      'custom:boberopia-switchboard',
    );
  });
});

it('renders Treekachu on every Christmas outlet with independent moods', async () => {
  const tree = 'switch.demo_xmas_tree_lights';
  const lilTree = 'switch.demo_small_xmas_tree_lights';
  const other = 'switch.kitchen_xmas_lights';
  const outlet = { device_class: 'outlet', icon: 'mdi:power-plug' };
  const h = states({
    [tree]: ent('on', outlet, tree),
    [lilTree]: ent('off', outlet, lilTree),
    [other]: ent('on', outlet, other),
  });
  const board = await mount(
    {
      rows: [
        {
          label: 'LIVING ROOM',
          buttons: [tree, lilTree, other].map((entity) => ({ label: entity, entity })),
        },
      ],
    },
    h,
  );
  const buttons = btns(board);
  expect(buttons.map((b) => headOf(b).dataset.creature)).toEqual([
    'treekachu',
    'treekachu',
    'treekachu',
  ]);
  expect(buttons.map(headMood)).toEqual(['happy', 'asleep', 'happy']);
  expect(buttons[0].querySelectorAll('.treekachu-sparks path')).toHaveLength(2);
  expect(buttons[1].querySelector('.treekachu-sparks')).toBeNull();
  expect(headOf(buttons[0]).title).toBe(
    'Treekachu · SPARK\nCollects stray sparks to light its star',
  );
  expect(q(board, '.identity .name')?.textContent).toBe('Treekachu');
  expect(q(board, '.identity .type-chip')?.textContent.trim()).toBe('SPARK');
  expect(getComputedStyle(q(board, '.identity .type-chip')!).borderRadius).toBe('999px');
  expect(headCreatureId(h, 'switch.demo_overheat_alert')).toBe('plugsy');
  board.hass = states({
    [tree]: ent('off', outlet, tree),
    [lilTree]: ent('on', outlet, lilTree),
    [other]: ent('on', outlet, other),
  });
  await board.updateComplete;
  expect(buttons.map(headMood)).toEqual(['asleep', 'happy', 'happy']);
  expect(headOf(buttons[1]).dataset.pop).toBe('a');
  expect(buttons[1].querySelectorAll('.treekachu-sparks path')).toHaveLength(2);
});

it('lets Treekachu show the light count and toggle each outlet from its own board', async () => {
  const tree = 'switch.demo_xmas_tree_lights';
  const lilTree = 'switch.demo_small_xmas_tree_lights';
  const setup = {
    title: 'XMAS LIGHTS',
    creature: 'treekachu',
    show_activity: true,
    rows: [
      {
        label: 'LIGHTS',
        buttons: [
          { label: 'XMAS TREE', entity: tree },
          { label: 'LIL XMAS TREE', entity: lilTree },
        ],
      },
    ],
  };
  const lights = (a: string, b: string) =>
    hass({ [tree]: ent(a, {}, tree), [lilTree]: ent(b, {}, lilTree) });
  const h = lights('off', 'off');
  const spy = vi.spyOn(h, 'callService');
  const board = await mount(setup, h);
  expect(q(board, '.identity .name')?.textContent).toBe('Treekachu');
  expect(q(board, '.source')?.textContent).toBe('0 / 2 on');
  const buttons = btns(board);
  tap(buttons[0]);
  tap(buttons[1]);
  expect(spy).toHaveBeenNthCalledWith(1, 'switch', 'toggle', { entity_id: tree });
  expect(spy).toHaveBeenNthCalledWith(2, 'switch', 'toggle', { entity_id: lilTree });
  board.hass = lights('on', 'off');
  await board.updateComplete;
  expect(q(board, '.source')?.textContent).toBe('1 / 2 on');
  expect(q(board, '.peek')?.dataset.reaction).toBe('a');
  board.hass = lights('on', 'on');
  await board.updateComplete;
  expect(q(board, '.source')?.textContent).toBe('2 / 2 on');
  expect(q(board, '.peek')?.dataset.reaction).toBe('b');
  board.hass = lights('on', 'unavailable');
  await board.updateComplete;
  expect(q(board, '.source')?.textContent).toBe('1 / 2 on · 1 unavailable');
  expect(buttons[1].disabled).toBe(true);
});
