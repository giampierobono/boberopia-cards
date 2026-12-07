import '../src/index';

import type { BoberPanelConfig } from 'bober-core/cards/panel';
import type { HassConnection, HomeAssistant } from 'bober-core/types';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BoberopiaPanelCard, panelLook } from '../src/cards/panel';
import { allCreatures } from '../src/creatures/registry';
import { markupStyles } from '../src/shared/markup-styles';
import { mapTerminalColor, terminalHue } from '../src/shared/terminal-map';
import { collectActions, ent, flush, haCard, hass, mountCard, root, tap } from './helpers';

type PanelConfig = Partial<BoberPanelConfig> & {
  creature?: string;
};

const mount = (config: PanelConfig, h: HomeAssistant = hass({})) =>
  mountCard<BoberopiaPanelCard>('boberopia-panel', config, h);

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

type Callback = (msg: unknown) => void;

/** A mocked `hass.connection`: one callback per subscribed template. */
function mockConnection() {
  const subs = new Map<string, Callback>();
  const subscribe = vi.fn((cb: Callback, msg: Record<string, unknown>) => {
    subs.set(msg.template as string, cb);
    return Promise.resolve(() => Promise.resolve());
  });
  const connection = { subscribeMessage: subscribe } as unknown as HassConnection;
  return { connection, subs, subscribe };
}

const FRYER = 'sensor.example_fryer_status';
const DRYER = 'humidifier.example_dryer';
const PURIFIER = 'fan.example_purifier';
const fryer = (state: string) =>
  hass({ [FRYER]: ent(state, { friendly_name: 'Air fryer', icon: 'mdi:pot-steam' }, FRYER) });

const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const creatureOf = (c: HTMLElement) => q(c, '.peek .creature');
const bubble = (c: HTMLElement) => q(c, '.peek-bubble .bubble')!;

describe('panel residents by entity', () => {
  it.each([
    ['weather.example', 'Blockle'],
    ['button.example_reload', 'Rebootle'],
  ])('puts the right resident on %s', async (id, name) => {
    const card = await mount({ title: 'T', entity: id }, hass({ [id]: ent('on', {}, id) }));
    expect(creatureOf(card)!.getAttribute('aria-label')).toBe(name);
  });
});

describe('before setConfig', () => {
  it('connects without throwing', () => {
    const card = document.createElement('boberopia-panel');
    expect(() => document.body.appendChild(card)).not.toThrow();
  });
});

describe('boberopia-panel text', () => {
  it('renders a title-only panel as the title row with its source and no body', async () => {
    const card = await mount({ title: 'ROUTINES', source: 'scripts' });
    expect(q(card, '.title .title-text')!.textContent).toBe('ROUTINES');
    expect(q(card, '.title .source')!.textContent).toBe('scripts');
    expect(q(card, '.body')).toBeNull();
  });

  it('renders a title above a body', async () => {
    const card = await mount({ title: 'T', body: 'hello' });
    expect(q(card, '.title .title-text')!.textContent).toBe('T');
    expect(q(card, '.body')!.textContent).toBe('hello');
  });

  it('shows no title row for a body-only panel', async () => {
    const card = await mount({ body: 'hello' });
    expect(q(card, '.title')).toBeNull();
    expect(q(card, '.body')!.textContent).toBe('hello');
  });

  it('renders plain markup in source and body through the whitelist', async () => {
    const card = await mount({
      title: 'T',
      source: '<span class="a">DRYING</span>',
      body: '<b class="g t-l">ON</b>',
    });
    expect(q(card, '.title .source span.a')!.textContent).toBe('DRYING');
    expect(q(card, '.body b.g.t-l')!.textContent).toBe('ON');
  });

  it('renders a body template result as markup', async () => {
    const { connection, subs } = mockConnection();
    const tpl = '{{ \'<span class="a">DRYING 12 MIN</span>\' }}';
    const card = await mount({ body: tpl }, hass({}, { connection }));
    await flush();
    subs.get(tpl)!({ result: '<span class="a">DRYING 12 MIN</span>' });
    await card.updateComplete;
    expect(q(card, '.body span.a')!.textContent).toBe('DRYING 12 MIN');
  });

  it('renders a hostile template result as text only', async () => {
    const { connection, subs } = mockConnection();
    const tpl = '{{ states("sensor.evil") }}';
    const card = await mount({ title: '{{ "T" }}', body: tpl }, hass({}, { connection }));
    await flush();
    subs.get(tpl)!({
      result:
        '<script>alert(1)</script><img src=x onerror="alert(2)">pic' +
        '<a href="javascript:alert(3)" style="color:red" onclick="x()">link</a>' +
        '<span class="evil r" style="position:fixed">ok</span>',
    });
    subs.get('{{ "T" }}')!({ result: '<img src=x onerror="alert(4)">' });
    await card.updateComplete;
    const r = root(card);
    expect(r.querySelector('.panel script, .panel img, .panel a, .panel [style]')).toBeNull();
    expect(r.querySelector('[onerror], [onclick], [href]')).toBeNull();
    expect(q(card, '.body')!.textContent).toBe('piclinkok');
    expect(q(card, '.body span')!.className).toBe('r');
    // The title is text only, never markup.
    expect(q(card, '.title-text')!.textContent).toBe('<img src=x onerror="alert(4)">');
  });

  it('renders the title template result as text', async () => {
    const { connection, subs } = mockConnection();
    const card = await mount({ title: '{{ "X" }}' }, hass({}, { connection }));
    await flush();
    subs.get('{{ "X" }}')!({ result: '<b>BOLD</b>' });
    await card.updateComplete;
    const t = q(card, '.title-text')!;
    expect(t.textContent).toBe('<b>BOLD</b>');
    expect(t.children).toHaveLength(0);
  });

  it('shows no empty title before the title template resolves', async () => {
    const plain = await mount({ source: 'scripts' });
    expect(q(plain, '.title-text')).toBeNull();
    expect(q(plain, '.title')!.classList).toContain('source-only');
    expect(q(plain, '.source')!.textContent).toBe('scripts');
    const { connection, subs } = mockConnection();
    const card = await mount({ title: '{{ "T" }}', source: 'S' }, hass({}, { connection }));
    expect(q(card, '.title-text')).toBeNull();
    await flush();
    subs.get('{{ "T" }}')!({ result: 'T' });
    await card.updateComplete;
    expect(q(card, '.title-text')!.textContent).toBe('T');
  });

  it('accepts a number as plain text', async () => {
    const card = await mount({ title: 2024 as unknown as string, body: 42 as unknown as string });
    expect(q(card, '.title-text')!.textContent).toBe('2024');
    expect(q(card, '.body')!.textContent).toBe('42');
  });

  it('sets the host font scale from size', async () => {
    const l = await mount({ title: 'T', size: 'l' });
    expect(l.getAttribute('data-size')).toBe('l');
    const m = await mount({ title: 'T' });
    expect(m.getAttribute('data-size')).toBe('m');
    const css = BoberopiaPanelCard.elementStyles
      .map((s) => (s as CSSStyleSheet & { cssText: string }).cssText)
      .join('\n');
    expect(css).toMatch(/:host\(\[data-size=['"]?l['"]?\]\)\s*ha-card\s*\{\s*font-size:\s*18px/);
    expect(css).toMatch(/:host\(\[data-size=['"]?m['"]?\]\)\s*ha-card\s*\{\s*font-size:\s*14px/);
    expect(css).toMatch(/:host\(\[data-size=['"]?s['"]?\]\)\s*ha-card\s*\{\s*font-size:\s*12px/);
  });
});

describe('boberopia-panel markup colours', () => {
  it('lists markupStyles, so the markup classes take the Boberopia hues', () => {
    expect(BoberopiaPanelCard.elementStyles).toContain(markupStyles);
    const css = markupStyles.cssText.replace(/\s+/g, ' ');
    for (const [cls, name] of [
      ['g', 'green'],
      ['c', 'cyan'],
      ['a', 'amber'],
      ['r', 'red'],
    ] as const) {
      expect(css).toContain(`.${cls} { color: ${terminalHue(name)!};`);
    }
    // No terminal neon reaches the card.
    expect(css).not.toMatch(/#00ff9c|#00e5ff|#ffb000|#ff3b5c/i);
  });

  it('keeps red (coral) markup bold', () => {
    const css = markupStyles.cssText.replace(/\s+/g, ' ');
    expect(css).toMatch(/\.r \{ color: [^;]+; font-weight: (600|700|bold);/);
  });

  it('renders the terminal markup classes in the card', async () => {
    const card = await mount({
      body: '<span class="g">ok</span><span class="r">bad</span><span class="alarm r">!</span>',
    });
    expect(root(card).querySelectorAll('.body .g, .body .r')).toHaveLength(3);
  });
});

describe('boberopia-panel resident', () => {
  it('has no resident and no headroom without an entity', async () => {
    const card = await mount({ title: 'Commands', source: 'start · pause' });
    expect(q(card, '[role="img"]')).toBeNull();
    expect(q(card, '.peek')).toBeNull();
    expect(q(card, '.bubble-status')).toBeNull();
    expect(card.hasAttribute('data-quiet')).toBe(true);
  });

  it('shows the resident only with an entity: Fryble on a fryer', async () => {
    const card = await mount({ title: 'Fryer', entity: FRYER }, fryer('idle'));
    expect(card.hasAttribute('data-quiet')).toBe(false);
    expect(creatureOf(card)!.getAttribute('aria-label')).toBe('Fryble');
    expect(bubble(card).hidden).toBe(true);
  });

  it("shows Fryble's say on finished, happy and parked", async () => {
    const card = await mount({ title: 'Fryer', entity: FRYER }, fryer('finished'));
    expect(bubble(card).hidden).toBe(false);
    expect(bubble(card).textContent).toBe('Air fryer: all done, come and get it');
    expect(creatureOf(card)!.classList).toContain('mood-happy');
    expect(q(card, '.peek')!.classList).not.toContain('walking');
  });

  it('makes Tockle active only while the dock countdown is positive', async () => {
    const id = 'sensor.dock_dry_left_time';
    const dock = await mount(
      { title: 'DOCK.STATION', entity: id, creature: 'tockle' },
      hass({ [id]: ent('12', {}, id) }),
    );
    expect(creatureOf(dock)?.classList.contains('mood-busy')).toBe(true);
    expect(q(dock, '.peek')?.classList.contains('walking')).toBe(false);
    dock.hass = hass({ [id]: ent('0', {}, id) });
    await dock.updateComplete;
    expect(creatureOf(dock)?.classList.contains('mood-asleep')).toBe(true);
  });

  it('lets a cooking appliance walk, busy', async () => {
    const card = await mount({ title: 'Fryer', entity: FRYER }, fryer('cooking'));
    expect(creatureOf(card)!.classList).toContain('mood-busy');
    expect(q(card, '.peek')!.classList).toContain('walking');
    expect(bubble(card).hidden).toBe(true);
  });

  it('keeps an idle appliance parked', async () => {
    const card = await mount({ title: 'Fryer', entity: FRYER }, fryer('idle'));
    expect(q(card, '.peek')!.classList).not.toContain('walking');
  });

  it('picks Dampling on a dehumidifier and worries about a full tank', async () => {
    const h = hass({
      [DRYER]: ent(
        'on',
        { friendly_name: 'Dryer', device_class: 'dehumidifier', tank_full: true },
        DRYER,
      ),
    });
    const card = await mount({ title: 'Dryer', entity: DRYER }, h);
    expect(creatureOf(card)!.getAttribute('aria-label')).toBe('Dampling');
    expect(creatureOf(card)!.classList).toContain('mood-worried');
    expect(bubble(card).textContent).toBe('Dryer: my tank is full');
    expect(q(card, '.peek')!.classList).not.toContain('walking');
  });

  it('picks Breezle on a purifier and asks for a new filter', async () => {
    const h = hass({
      [PURIFIER]: ent('on', { friendly_name: 'Purifier', filter_life: 3 }, PURIFIER),
    });
    const card = await mount({ title: 'Air', entity: PURIFIER }, h);
    expect(creatureOf(card)!.getAttribute('aria-label')).toBe('Breezle');
    expect(bubble(card).textContent).toBe('Purifier: time for a new filter');
  });

  it('shows the offline creature and text for a missing or unavailable entity', async () => {
    const missing = await mount({ title: 'Fryer', entity: FRYER });
    expect(creatureOf(missing)!.classList).toContain('mood-offline');
    expect(bubble(missing).textContent).toBe(`${FRYER}: I can't reach this device`);
    const down = await mount({ title: 'Fryer', entity: FRYER }, fryer('unavailable'));
    expect(bubble(down).textContent).toBe("Air fryer: I can't reach this device");
    const unknown = await mount({ title: 'Fryer', entity: FRYER }, fryer('unknown'));
    expect(creatureOf(unknown)!.classList).toContain('mood-offline');
    expect(bubble(unknown).hidden).toBe(true);
  });

  it('honours the creature override, and ignores an unknown id', async () => {
    const card = await mount({ title: 'X', entity: FRYER, creature: 'breezle' }, fryer('idle'));
    expect(creatureOf(card)!.getAttribute('aria-label')).toBe('Breezle');
    const bad = await mount({ title: 'X', entity: FRYER, creature: 'nope' }, fryer('idle'));
    expect(creatureOf(bad)!.getAttribute('aria-label')).toBe('Fryble');
  });

  it('panelLook: a creature with no say is quiet', () => {
    const blockle = allCreatures().find((c) => c.id === 'blockle')!;
    expect(panelLook(blockle, ent('cooking', {}, 'sensor.example'), 'sensor.example')).toEqual({
      mood: 'busy',
      bubble: null,
      walk: true,
    });
  });
});

describe('boberopia-panel actions', () => {
  it('fires one hass-action for tap_action navigate', async () => {
    const card = await mount({
      title: 'HOME',
      tap_action: { action: 'navigate', navigation_path: '/example/home' },
    });
    const events = collectActions(card);
    tap(haCard(card));
    expect(events).toHaveLength(1);
    expect(events[0].detail.config.tap_action).toEqual({
      action: 'navigate',
      navigation_path: '/example/home',
    });
    expect(haCard(card).classList).toContain('hold');
  });

  it('fires nothing on a tap without an action', async () => {
    const card = await mount({ title: 'T', entity: 'sensor.x' }, hass({ 'sensor.x': ent('1') }));
    const events = collectActions(card);
    tap(haCard(card));
    expect(events).toHaveLength(0);
    expect(haCard(card).classList).not.toContain('hold');
  });

  it('passes entity to the actions for more-info', async () => {
    const card = await mount({
      title: 'T',
      entity: 'sensor.x',
      tap_action: { action: 'more-info' },
    });
    const events = collectActions(card);
    tap(haCard(card));
    expect(events[0].detail.config.entity).toBe('sensor.x');
  });

  it('stub config comes from the core', () => {
    expect(BoberopiaPanelCard.getStubConfig()).toEqual({
      type: 'custom:boberopia-panel',
      title: 'PANEL',
      body: 'hello',
    });
  });

  it('uses the core editor untouched', () => {
    const form = BoberopiaPanelCard.getConfigForm();
    const names = form.schema.map((f) => (f as { name: string }).name);
    expect(names).toEqual([
      'title',
      'source',
      'body',
      'icon',
      'icon_color',
      'icon_anim',
      'entity',
      'size',
      'tap_action',
      'hold_action',
    ]);
  });
});

describe('boberopia-panel creature from the entity id', () => {
  it('picks Fryble from a start-cook button with no cooking icon', async () => {
    const id = 'button.example_start_cook_a';
    const card = await mount(
      { title: 'Start', entity: id },
      hass({ [id]: ent('unknown', {}, id) }),
    );
    expect(creatureOf(card)!.getAttribute('aria-label')).toBe('Fryble');
  });

  it('picks Dampling from a dehumidifier time sensor', async () => {
    const id = 'sensor.example_dehumidifier_left_time';
    const card = await mount({ title: 'Dry', entity: id }, hass({ [id]: ent('12', {}, id) }));
    expect(creatureOf(card)!.getAttribute('aria-label')).toBe('Dampling');
  });
});

describe('boberopia-panel weather resident', () => {
  const W = 'weather.example';
  const weather = (state: string) => hass({ [W]: ent(state, {}, W) });
  const blockle = () => allCreatures().find((c) => c.id === 'blockle')!;

  it('keeps Blockle awake and still in calm weather', async () => {
    const card = await mount({ title: 'Sky', entity: W }, weather('sunny'));
    expect(creatureOf(card)!.classList).toContain('mood-happy');
    expect(creatureOf(card)!.classList).not.toContain('mood-asleep');
    expect(panelLook(blockle(), ent('sunny', {}, W), W)).toEqual({
      mood: 'happy',
      bubble: null,
      walk: false,
    });
  });

  it.each(['lightning', 'lightning-rainy', 'hail', 'exceptional'])('worries in %s', (state) => {
    expect(panelLook(blockle(), ent(state, {}, W), W).mood).toBe('worried');
  });

  it('lets offline win over the weather mood', async () => {
    const card = await mount({ title: 'Sky', entity: W }, weather('unavailable'));
    expect(creatureOf(card)!.classList).toContain('mood-offline');
    expect(panelLook(blockle(), ent('unknown', {}, W), W).mood).toBe('offline');
  });
});

describe('boberopia-panel icon', () => {
  const panelKids = (c: HTMLElement) =>
    [...q(c, '.panel')!.children].map((el) => el.className.trim());

  it('keeps the DOM unchanged without an icon', async () => {
    const card = await mount({ title: 'T', source: 'S', body: 'b' });
    expect(panelKids(card)).toEqual(['title', 'body']);
    expect(q(card, '.with-icon')).toBeNull();
    expect(q(card, '.text')).toBeNull();
    expect(q(card, '.side')).toBeNull();
    expect(q(card, 'ha-icon')).toBeNull();
  });

  it('renders the icon facing the body (the value), under a full-width title row', async () => {
    const card = await mount({
      title: 'T',
      source: 'S',
      body: 'b',
      icon: 'mdi:weather-sunny',
      icon_color: 'red',
      icon_anim: 'spin',
    });
    expect(panelKids(card)).toEqual(['title', 'with-icon']);
    const row = q(card, '.with-icon')!;
    expect([...row.children].map((el) => el.className)).toEqual(['text', 'side']);
    expect([...q(card, '.text')!.children].map((el) => el.className.trim())).toEqual(['body']);
    const icon = q(card, '.side ha-icon')!;
    expect(icon.classList).toContain('spin');
    expect(icon.style.color).toBe('red');
    expect(icon.style.getPropertyValue('--bober-icon-size')).toBe('30px');
  });

  it('reads a terminal icon_color again in the Boberopia palette, like the small cards', async () => {
    const colorOf = async (icon_color: string) => {
      const card = await mount({ title: 'T', icon: 'mdi:weather-sunny', icon_color });
      return q(card, '.side ha-icon')!.style.color;
    };
    const hex = (v: string) => {
      const el = document.createElement('i');
      el.style.color = v;
      return el.style.color;
    };
    expect(await colorOf('#ffb000')).toBe(hex(mapTerminalColor('#ffb000')!));
    expect(await colorOf('var(--bober-green)')).toBe(hex(mapTerminalColor('var(--bober-green)')!));
    expect(mapTerminalColor('#ffb000')).not.toBe('#ffb000');
    // Any other colour passes through as written.
    expect(await colorOf('var(--boberopia-leaf-ink)')).toBe('var(--boberopia-leaf-ink)');
  });

  it('puts the icon beside the title row when there is no body', async () => {
    const card = await mount({ title: 'T', icon: 'mdi:weather-sunny' });
    expect(panelKids(card)).toEqual(['with-icon']);
    expect([...q(card, '.text')!.children].map((el) => el.className.trim())).toEqual(['title']);
    expect(q(card, '.side ha-icon')).not.toBeNull();
  });

  it('renders no icon and no gap while the icon template is loading or empty', async () => {
    const { connection, subs } = mockConnection();
    const card = await mount({ title: 'T', icon: '{{ "x" }}' }, hass({}, { connection }));
    expect(q(card, 'ha-icon')).toBeNull();
    expect(q(card, '.with-icon')).toBeNull();
    await flush();
    subs.get('{{ "x" }}')!({ result: '' });
    await card.updateComplete;
    expect(q(card, '.with-icon')).toBeNull();
    subs.get('{{ "x" }}')!({ result: 'mdi:sun' });
    await card.updateComplete;
    expect(q(card, '.side ha-icon')).not.toBeNull();
  });

  it('does not animate an unknown icon_anim', async () => {
    const card = await mount({ title: 'T', icon: 'mdi:sun', icon_anim: 'wobble' as never });
    const icon = q(card, '.side ha-icon')!;
    expect(['spin', 'float', 'pulse'].some((a) => icon.classList.contains(a))).toBe(false);
    expect(icon.getAttribute('class')?.trim() ?? '').toBe('');
  });

  it('stops the icon animation under reduced motion and keeps a long source in the row', () => {
    const css = BoberopiaPanelCard.styles
      .flat(Infinity as 1)
      .map((x) => String(x))
      .join('\n');
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*animation: none !important/);
    expect(css).toMatch(/\.side \{[^}]*flex: none/);
    expect(css).toMatch(/\.text \{[^}]*min-width: 0/);
    expect(css).toMatch(/\.text \{[^}]*overflow-wrap: anywhere/);
  });
});
