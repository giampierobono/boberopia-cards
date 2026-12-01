import '../src/index';

import { vacuumModel } from 'bober-core/cards/vacuum';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  batteryValue,
  BoberopiaVacuumCard,
  lapSeconds,
  statusText,
  vacuumLook,
} from '../src/cards/vacuum';
import { allCreatures, creatureFor } from '../src/creatures/registry';
import { LEVEL_FILL } from '../src/shared/palette';
import { collectActions, ent, hass, mountCard, root, tap } from './helpers';

const TAG = 'boberopia-vacuum';
const ID = 'vacuum.example';
const BAT = 'sensor.example_battery';
const CHG = 'sensor.example_charging';
const SVG_NS = 'http://www.w3.org/2000/svg';
const vac = (state: string, attrs: Record<string, unknown> = {}) => ({
  [ID]: ent(state, { battery_level: 80, ...attrs }, ID),
});
const mount = (cfg: Record<string, unknown> = {}, h = hass(vac('cleaning'))) =>
  mountCard<BoberopiaVacuumCard>(TAG, { entity: ID, ...cfg }, h);
const btns = (c: HTMLElement) => [...root(c).querySelectorAll<HTMLButtonElement>('.brick-btn')];
const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const word = (b: HTMLElement) => b.querySelector('.word')!.textContent.trim();
const fill = (c: HTMLElement) => q(c, '.energy .fill')!;
const vacCss = () =>
  (BoberopiaVacuumCard.styles as unknown[])
    .flat(Infinity as 1)
    .map(String)
    .join('\n');
const creatureOf = (c: HTMLElement) => q(c, '.peek .creature')!;
const bubble = (c: HTMLElement) => q(c, '.peek-bubble .bubble')!;

afterEach(() => {
  document.body.replaceChildren();
});

describe('vacuum words', () => {
  const model = (state: string, attrs: Record<string, unknown> = {}) =>
    vacuumModel({ entity: ID }, vac(state, attrs)[ID], undefined, undefined, hass({}))!;

  it('status text: the state in words, Offline when dead', () => {
    expect(statusText(model('cleaning'))).toBe('Cleaning');
    expect(statusText(model('return_to_base'))).toBe('Return to base');
    expect(statusText(model('unavailable'))).toBe('Offline');
    expect(statusText(model('unknown'))).toBe('Offline');
  });

  it('battery value and lap speed', () => {
    expect(batteryValue(model('docked', { battery_level: 42.4 }))).toBe('42%');
    expect(batteryValue(model('docked', { battery_level: null }))).toBe('--');
    expect(lapSeconds(model('cleaning'))).toBe('3');
    expect(lapSeconds(model('returning'))).toBe('1.6');
  });
});

describe('vacuum look', () => {
  const scuttlebot = creatureFor({ cardType: TAG });
  const s = (state: string) => ent(state, { friendly_name: 'Floor robot' }, ID);

  it('Scuttlebot lives on the card', () => {
    expect(scuttlebot.id).toBe('scuttlebot');
  });

  it('is busy and walks while cleaning or heading home', () => {
    for (const state of ['cleaning', 'mopping', 'returning', 'return_to_base']) {
      expect(vacuumLook(scuttlebot, s(state), ID), state).toEqual({
        mood: 'busy',
        bubble: null,
        walk: true,
      });
    }
  });

  it('sleeps parked when docked or charging, waits happy and parked otherwise', () => {
    for (const state of ['docked', 'charging']) {
      expect(vacuumLook(scuttlebot, s(state), ID), state).toEqual({
        mood: 'asleep',
        bubble: null,
        walk: false,
      });
    }
    for (const state of ['paused', 'idle']) {
      expect(vacuumLook(scuttlebot, s(state), ID), state).toEqual({
        mood: 'happy',
        bubble: null,
        walk: false,
      });
    }
  });

  it('is worried and asks for help on an error, from its own say()', () => {
    for (const state of ['error', 'problem']) {
      expect(vacuumLook(scuttlebot, s(state), ID), state).toEqual({
        mood: 'worried',
        bubble: "Floor robot: I'm stuck, can you help?",
        walk: false,
      });
    }
  });

  it('an error worries a resident with nothing to say, quietly', () => {
    const blockle = allCreatures().find((x) => x.id === 'blockle')!;
    expect(vacuumLook(blockle, s('error'), ID)).toEqual({
      mood: 'worried',
      bubble: null,
      walk: false,
    });
  });

  it('is offline when missing or unavailable, quietly when unknown', () => {
    expect(vacuumLook(scuttlebot, undefined, ID)).toEqual({
      mood: 'offline',
      bubble: `${ID}: I can't reach this device`,
      walk: false,
    });
    expect(vacuumLook(scuttlebot, s('unavailable'), ID)).toEqual({
      mood: 'offline',
      bubble: "Floor robot: I can't reach this device",
      walk: false,
    });
    expect(vacuumLook(scuttlebot, s('unknown'), ID)).toEqual({
      mood: 'offline',
      bubble: null,
      walk: false,
    });
  });

  it('matches by entity id when the domain says nothing', () => {
    const c = creatureFor({ cardType: 'other', entityId: 'sensor.example_robot' });
    expect(c.id).toBe('blockle');
    expect(creatureFor({ domain: 'vacuum', entityId: ID }).id).toBe('scuttlebot');
  });
});

describe('boberopia-vacuum', () => {
  it('without an entity or its state: No entity, no buttons, no exception', async () => {
    const a = await mountCard<BoberopiaVacuumCard>(TAG, {}, hass({}));
    expect(q(a, '.status')!.textContent).toBe('No entity');
    expect(q(a, '.peek')).toBeNull();
    expect(btns(a)).toEqual([]);
    const b = await mount({}, hass({}));
    expect(q(b, '.status')!.textContent).toBe('No entity');
    expect(btns(b)).toEqual([]);
    expect(creatureOf(b).classList.contains('mood-offline')).toBe(true);
    expect(bubble(b).textContent).toBe(`${ID}: I can't reach this device`);
  });

  it('title, source and status', async () => {
    const c = await mount({ title: 'Floor robot', source: 'ground floor' });
    expect(q(c, '.title-text')!.textContent).toBe('Floor robot');
    expect(q(c, '.link')!.textContent).toContain('ground floor');
    expect(q(c, '.status')!.textContent).toBe('Cleaning');
    const d = await mount();
    expect(q(d, '.title-text')!.textContent).toBe('Vacuum');
    expect(q(d, '.link')!.textContent).toContain(ID);
    const r = await mount({}, hass(vac('returning')));
    expect(q(r, '.status.returning')!.textContent).toBe('Returning');
    const rh = await mount({}, hass(vac('return_to_base')));
    expect(q(rh, '.status')!.textContent).toBe('Return to base');
  });

  it('the source link opens more-info without the card action', async () => {
    const c = await mount();
    const events = collectActions(c);
    const info: CustomEvent<{ entityId: string }>[] = [];
    c.addEventListener('hass-more-info', (e) => info.push(e as CustomEvent<{ entityId: string }>));
    const link = q(c, '.link')!;
    expect(link.hasAttribute('data-bober-own-action')).toBe(true);
    tap(link);
    expect(info.map((e) => e.detail.entityId)).toEqual([ID]);
    expect(events).toEqual([]);
  });

  it('battery bar from battery_entity, else the attribute', async () => {
    const h = hass({ ...vac('docked', { battery_level: 80 }), [BAT]: ent('40', {}, BAT) });
    const a = await mount({ battery_entity: BAT }, h);
    expect(q(a, '.energy-value')!.textContent).toBe('40%');
    expect(fill(a).style.width).toBe('40%');
    expect(q(a, '.energy')!.getAttribute('aria-valuenow')).toBe('40');
    const b = await mount({}, h);
    expect(q(b, '.energy-value')!.textContent).toBe('80%');
    expect(fill(b).style.width).toBe('80%');
    const none = await mount({}, hass({ [ID]: ent('docked', {}, ID) }));
    expect(q(none, '.energy-value')!.textContent).toBe('--');
    expect(fill(none).style.width).toBe('0%');
    expect(q(none, '.energy')!.hasAttribute('aria-valuenow')).toBe(false);
  });

  it('battery fill: red up to 15, yellow up to 35, green above, beige when unknown', async () => {
    const colour = async (b: number | null) =>
      fill(await mount({}, hass(vac('docked', { battery_level: b })))).style.background;
    const css = (token: string) => {
      const probe = document.createElement('i');
      probe.style.background = token;
      return probe.style.background;
    };
    expect(await colour(12)).toBe(css(LEVEL_FILL.alert));
    expect(await colour(15)).toBe(css(LEVEL_FILL.alert));
    expect(await colour(30)).toBe(css(LEVEL_FILL.watch));
    expect(await colour(35)).toBe(css(LEVEL_FILL.watch));
    expect(await colour(80)).toBe(css(LEVEL_FILL.fine));
    expect(await colour(null)).toBe(css(LEVEL_FILL.off));
  });

  it('writes the battery level in the digits of the profile', async () => {
    const h = hass(vac('docked', { battery_level: 40 }), { locale: { language: 'fa' } });
    expect(q(await mount({}, h), '.energy-value')!.textContent).toBe('۴۰%');
  });

  it('unset battery_entity / charging_entity do not borrow the card entity', async () => {
    const h = hass(vac('docked', { battery_level: 55 }));
    const c = await mount({ battery_entity: null, charging_entity: null }, h);
    expect(q(c, '.energy-value')!.textContent).toBe('55%');
    expect(q(c, '.chg')).toBeNull();
    const d = await mount({ battery_entity: BAT }, h);
    expect(q(d, '.energy-value')!.textContent).toBe('--');
  });

  it('charging line, in words', async () => {
    const h = hass({ ...vac('docked'), [CHG]: ent('charging', {}, CHG) });
    expect(q(await mount({ charging_entity: CHG }, h), '.chg')!.textContent).toBe('Charging');
    const words = hass({ ...vac('docked'), [CHG]: ent('not_charging', {}, CHG) });
    expect(q(await mount({ charging_entity: CHG }, words), '.chg')!.textContent).toBe(
      'Not charging',
    );
    const empty = hass({ ...vac('docked'), [CHG]: ent('', {}, CHG) });
    expect(q(await mount({ charging_entity: CHG }, empty), '.chg')).toBeNull();
  });

  it('buttons and their states', async () => {
    const c = await mount();
    const b = btns(c);
    expect(b.map(word)).toEqual(['Start', 'Pause', 'Dock', 'Stop']);
    expect(b.map((x) => x.disabled)).toEqual([true, false, false, false]);
    expect(b[0].classList.contains('lit')).toBe(true);
    expect(b[0].getAttribute('aria-pressed')).toBe('true');
    expect(b[3].classList.contains('neutral')).toBe(true);
    expect(b.every((x) => x.hasAttribute('data-bober-own-action'))).toBe(true);
    const d = btns(await mount({}, hass(vac('docked'))));
    expect(d.map((x) => x.disabled)).toEqual([false, true, true, true]);
    expect(d[0].classList.contains('go')).toBe(true);
    expect(d[2].classList.contains('lit')).toBe(true);
    const r = btns(await mount({}, hass(vac('returning'))));
    expect(r[2].classList.contains('lit')).toBe(true);
    expect(r[0].disabled).toBe(false);
    const p = btns(await mount({}, hass(vac('paused'))));
    expect(p[1].classList.contains('lit')).toBe(true);
    expect(p[1].disabled).toBe(true);
  });

  it('the buttons call the core services, and no hass-action', async () => {
    const h = hass(vac('returning'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    const events = collectActions(c);
    for (const b of btns(c)) tap(b);
    expect(spy.mock.calls).toEqual([
      ['vacuum', 'start', { entity_id: ID }],
      ['vacuum', 'pause', { entity_id: ID }],
      ['vacuum', 'return_to_base', { entity_id: ID }],
      ['vacuum', 'stop', { entity_id: ID }],
    ]);
    expect(events).toEqual([]);
  });

  it('disabled buttons never call', async () => {
    const h = hass(vac('docked'));
    const spy = vi.spyOn(h, 'callService');
    const c = await mount({}, h);
    for (const b of btns(c)) if (b.disabled) tap(b);
    expect(spy).not.toHaveBeenCalled();
    const dh = hass(vac('unavailable'));
    const dspy = vi.spyOn(dh, 'callService');
    const dead = await mount({ locate: true }, dh);
    expect(btns(dead)).toHaveLength(5);
    expect(btns(dead).every((b) => b.disabled)).toBe(true);
    for (const b of btns(dead)) tap(b);
    expect(dspy).not.toHaveBeenCalled();
  });

  it('locate adds a Locate brick', async () => {
    const h = hass(vac('docked'));
    const spy = vi.spyOn(h, 'callService');
    expect(btns(await mount({}, h))).toHaveLength(4);
    const b = btns(await mount({ locate: true }, h));
    expect(word(b[4])).toBe('Locate');
    expect(b[4].disabled).toBe(false);
    tap(b[4]);
    expect(spy).toHaveBeenCalledExactlyOnceWith('vacuum', 'locate', { entity_id: ID });
  });

  it('dead: Offline in coral, grey tile, all buttons disabled, offline bubble', async () => {
    const c = await mount({}, hass(vac('unavailable', { friendly_name: 'Floor robot' })));
    expect(q(c, '.status.offline')!.textContent).toBe('Offline');
    expect(q(c, '.tile')!.classList.contains('offline')).toBe(true);
    expect(q(c, '.orbit')).toBeNull();
    expect(btns(c).every((b) => b.disabled)).toBe(true);
    expect(creatureOf(c).classList.contains('mood-offline')).toBe(true);
    expect(bubble(c).textContent).toBe("Floor robot: I can't reach this device");
  });

  it('Scuttlebot follows the robot: busy and walking while cleaning', async () => {
    const c = await mount();
    expect(creatureOf(c).classList.contains('mood-busy')).toBe(true);
    expect(q(c, '.peek')!.classList.contains('walking')).toBe(true);
    expect(bubble(c).hidden).toBe(true);
  });

  it('Scuttlebot sleeps parked on its dock when docked', async () => {
    const c = await mount({}, hass(vac('docked')));
    expect(creatureOf(c).classList.contains('mood-asleep')).toBe(true);
    expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
    expect(bubble(c).hidden).toBe(true);
  });

  it('error: coral status, worried Scuttlebot and the stuck bubble', async () => {
    const c = await mount({}, hass(vac('error', { friendly_name: 'Floor robot' })));
    expect(q(c, '.status.error')!.textContent).toBe('Error');
    expect(q(c, '.tile')!.classList.contains('error')).toBe(true);
    expect(creatureOf(c).classList.contains('mood-worried')).toBe(true);
    expect(q(c, '.peek')!.classList.contains('walking')).toBe(false);
    expect(bubble(c).hidden).toBe(false);
    expect(bubble(c).textContent).toBe("Floor robot: I'm stuck, can you help?");
  });

  it('the creature override replaces Scuttlebot', async () => {
    const c = await mount({ creature: 'breezle' });
    expect(creatureOf(c).getAttribute('aria-label')).toBe('Breezle');
    const bad = await mount({ creature: 'nope' });
    expect(creatureOf(bad).getAttribute('aria-label')).toBe('Scuttlebot');
  });

  it('the robot laps the tile only while moving; 3 s cleaning, 1.6 s heading home', async () => {
    const cl = await mount();
    expect(q(cl, '.tile')!.classList.contains('moving')).toBe(true);
    expect(q(cl, '.tile')!.style.getPropertyValue('--boberopia-lap')).toBe('3s');
    expect(q(cl, '.orbit')).not.toBeNull();
    const crumbs = [...root(cl).querySelectorAll<SVGElement>('circle.crumb')];
    expect(crumbs).toHaveLength(5);
    expect(new Set(crumbs.map((x) => x.style.animationDelay)).size).toBe(5);
    const rt = await mount({}, hass(vac('returning')));
    expect(q(rt, '.tile')!.style.getPropertyValue('--boberopia-lap')).toBe('1.6s');
    for (const s of ['docked', 'paused', 'idle', 'error']) {
      const c = await mount({}, hass(vac(s)));
      expect(q(c, '.tile')!.classList.contains('moving'), s).toBe(false);
      expect(q(c, '.orbit'), s).toBeNull();
      expect(q(c, 'circle.crumb'), s).toBeNull();
    }
  });

  it('svg children are created in the SVG namespace', async () => {
    for (const s of ['cleaning', 'docked']) {
      const c = await mount({}, hass(vac(s)));
      const nodes = root(c).querySelectorAll('.tile svg *');
      expect(nodes.length).toBeGreaterThan(4);
      for (const n of nodes) expect(n.namespaceURI).toBe(SVG_NS);
    }
  });

  it('command bricks wrap on a narrow card instead of overflowing', () => {
    const css = vacCss();
    expect(css).toMatch(/\.commands \{[^}]*display: grid/);
    expect(css).toMatch(
      /\.commands \{[^}]*grid-template-columns: repeat\(\s*auto-fit,\s*minmax\(min\(100%, 44px\), 1fr\)\s*\)/,
    );
    expect(css).toMatch(/\.commands \.brick-btn \{[^}]*min-width: 0/);
  });

  it('stub type is custom:boberopia-vacuum', () => {
    expect(BoberopiaVacuumCard.getStubConfig(hass({})).type).toBe('custom:boberopia-vacuum');
  });
});
