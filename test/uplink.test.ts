import '../src/index';

import {
  nodeSubParts,
  nodeValue,
  type UplinkNode,
  type UplinkRouteModel,
} from 'bober-core/cards/uplink';
import type { HomeAssistant } from 'bober-core/types';
import { afterEach, describe, expect, it, vi } from 'vitest';

import * as look from '../src/cards/uplink';
import { BoberopiaUplinkCard, routeColours, uplinkLook, verdictText } from '../src/cards/uplink';
import { creatureFor } from '../src/creatures/registry';
import { v } from '../src/shared/palette';
import { collectActions, ent, hass, mountCard, root } from './helpers';

const TAG = 'boberopia-uplink';

/** A node's model as the core builds it for the render (title aside). */
const node = (hs: HomeAssistant | undefined, nd: UplinkNode | null) => ({
  title: '',
  value: nodeValue(hs, nd),
  subParts: nodeSubParts(hs, nd),
});
const nodeText = (hs: HomeAssistant | undefined, nd: UplinkNode | null) =>
  look.nodeText(node(hs, nd));
const nodeSub = (hs: HomeAssistant | undefined, nd: UplinkNode | null) =>
  look.nodeSub(node(hs, nd));

afterEach(() => {
  document.body.replaceChildren();
});

const UP = 'binary_sensor.example_up';
const DOWN = 'binary_sensor.example_down';
const IP = 'sensor.example_ip';
const ST = 'sensor.example_status';

const h = hass({
  [IP]: ent('203.0.113.4', { org: 'Acme', city: 'Rome', zero: 0, flag: false }, IP),
  [ST]: ent('connected', {}, ST),
  [UP]: ent('on', { friendly_name: 'Example internet' }, UP),
  [DOWN]: ent('off', { friendly_name: 'Example backup line' }, DOWN),
});

const q = (c: HTMLElement, sel: string) => root(c).querySelector<HTMLElement>(sel);
const qa = (c: HTMLElement, sel: string) => [...root(c).querySelectorAll<HTMLElement>(sel)];
const moodOf = (c: HTMLElement) =>
  [...q(c, '.peek .creature')!.classList].find((x) => x.startsWith('mood-'));
const bubble = (c: HTMLElement) => q(c, '.peek-bubble .bubble')!;

describe('nodeText / nodeSub', () => {
  it('text wins over attribute, then the state, then --', () => {
    expect(nodeText(h, { text: 'T', entity: IP, attribute: 'org' })).toBe('T');
    expect(nodeText(h, { entity: IP, attribute: 'org' })).toBe('Acme');
    expect(nodeText(h, { entity: IP })).toBe('203.0.113.4');
    expect(nodeText(h, { entity: IP, attribute: 'missing' })).toBe('--');
    expect(nodeText(h, { entity: 'sensor.none' })).toBe('--');
    expect(nodeText(h, null)).toBe('--');
    expect(nodeText(undefined, { entity: IP })).toBe('--');
  });
  it('joins sub, sub_entity and sub_attributes, skipping empty values', () => {
    expect(
      nodeSub(h, {
        sub: 'lan',
        sub_entity: ST,
        entity: IP,
        sub_attributes: ['org', 'nope', 'city', 'flag'],
      }),
    ).toBe('lan · connected · Acme · Rome');
    expect(nodeSub(h, { sub: '', sub_entity: 'sensor.none' })).toBe('');
    expect(nodeSub(h, null)).toBe('');
  });
});

describe('verdict and colours', () => {
  it('reads all up, or how many links are down', () => {
    expect(verdictText(0)).toBe('All links up');
    expect(verdictText(1)).toBe('1 link down');
    expect(verdictText(3)).toBe('3 links down');
  });

  it('maps terminal wire colours and defaults to leaf and g', () => {
    expect(routeColours({ ok_entity: UP, color: '#00e5ff', cls: 'c' })).toEqual({
      cls: 'c',
      wire: v('skyDark'),
    });
    expect(routeColours({ ok_entity: UP, color: 'var(--bober-red)' }).wire).toBe(v('alert'));
    expect(routeColours({ ok_entity: UP, color: '#f97316' }).wire).toBe('#f97316');
    expect(routeColours({ ok_entity: UP })).toEqual({ cls: 'g', wire: v('leafInk') });
    expect(routeColours({ ok_entity: UP, color: '  ' }).wire).toBe(v('leafInk'));
  });
});

describe('uplinkLook', () => {
  const wiffle = creatureFor({ cardType: TAG });
  const route = (ok: string, label?: string, up = false): UplinkRouteModel => ({
    route: { ok_entity: ok, label },
    up,
    from: { title: '', value: null, subParts: [] },
    to: { title: '', value: null, subParts: [] },
  });

  it('picks Wiffle for the card', () => {
    expect(wiffle.id).toBe('wiffle');
  });

  it('is happy and quiet with every link up, or with no route', () => {
    expect(uplinkLook(wiffle, [route(UP, 'A', true)], h)).toEqual({ mood: 'happy', bubble: null });
    expect(uplinkLook(wiffle, [], h)).toEqual({ mood: 'happy', bubble: null });
  });

  it('is worried and says it lost the connection, by label then by name', () => {
    expect(uplinkLook(wiffle, [route(UP, 'A', true), route(DOWN, 'Backup')], h)).toEqual({
      mood: 'worried',
      bubble: 'Backup: I lost the connection',
    });
    expect(uplinkLook(wiffle, [route(DOWN)], h).bubble).toBe(
      'Example backup line: I lost the connection',
    );
    const bare = hass({ [DOWN]: ent('off', {}, DOWN) });
    expect(uplinkLook(wiffle, [route(DOWN)], bare).bubble).toBe(`${DOWN}: I lost the connection`);
  });

  it('a dead route next to a live one worries it, quietly', () => {
    expect(uplinkLook(wiffle, [route(UP, 'A', true), route('binary_sensor.none', 'B')], h)).toEqual(
      { mood: 'worried', bubble: null },
    );
  });

  it('is offline when every route is dead, quiet when unknown', () => {
    const dead = hass({ [UP]: ent('unavailable', {}, UP), [DOWN]: ent('unknown', {}, DOWN) });
    expect(uplinkLook(wiffle, [route(UP, 'Clearnet'), route(DOWN)], dead)).toEqual({
      mood: 'offline',
      bubble: "Clearnet: I can't reach this device",
    });
    expect(uplinkLook(wiffle, [route(DOWN, 'Tunnel')], dead)).toEqual({
      mood: 'offline',
      bubble: null,
    });
    expect(uplinkLook(wiffle, [route(UP, 'X')], undefined).mood).toBe('offline');
  });

  it('a resident with nothing to say worries quietly', () => {
    const quiet = creatureFor({ cardType: 'boberopia-covers' });
    expect(uplinkLook(quiet, [route(DOWN, 'B')], h)).toEqual({ mood: 'worried', bubble: null });
  });
});

describe(TAG, () => {
  const route = (extra: Record<string, unknown> = {}) => ({
    ok_entity: UP,
    label: 'CLEARNET',
    color: '#00e5ff',
    cls: 'c',
    from: { title: 'NODE', text: 'me', sub: 'lan' },
    to: { title: 'WAN', entity: IP, sub_attributes: ['org', 'city'] },
    ...extra,
  });

  it('renders an up route with a flowing wire, label and verdict, and a happy Wiffle', async () => {
    const c = await mountCard(TAG, { routes: [route()] }, h);
    expect(q(c, '.title-text')!.textContent).toBe('Uplink');
    expect(q(c, '.verdict .g')!.textContent).toBe('All links up');
    const values = qa(c, '.nx');
    expect(values.map((n) => n.textContent)).toEqual(['me', '203.0.113.4']);
    expect(values.every((n) => n.classList.contains('c'))).toBe(true);
    expect(values[1].title).toBe('203.0.113.4');
    expect(qa(c, '.nt').map((n) => n.textContent)).toEqual(['NODE', 'WAN']);
    expect(qa(c, '.ns').map((n) => n.textContent)).toEqual(['lan', 'Acme · Rome']);
    const wire = q(c, '.wire')!;
    expect(wire.classList.contains('flow')).toBe(true);
    expect(wire.style.getPropertyValue('--boberopia-wire')).toBe(v('skyDark'));
    expect(wire.querySelectorAll('.pk')).toHaveLength(2);
    expect(q(c, '.tag')!.textContent).toBe('CLEARNET');
    expect(q(c, '.peek .creature')!.getAttribute('aria-label')).toBe('Wiffle');
    expect(moodOf(c)).toBe('mood-happy');
    expect(bubble(c).hidden).toBe(true);
  });

  it('shows a broken route in coral with an alarm, the far node coral on peach', async () => {
    const c = await mountCard(
      TAG,
      {
        routes: [route({ ok_entity: DOWN }), route({ ok_entity: 'binary_sensor.none' }), route()],
      },
      h,
    );
    const tags = qa(c, '.tag');
    expect(tags[0].textContent).toBe('Link broken');
    expect(tags[0].classList.contains('alarm')).toBe(true);
    expect(tags[0].classList.contains('r')).toBe(true);
    expect(tags[2].textContent).toBe('CLEARNET');
    const wires = qa(c, '.wire');
    expect(wires[0].classList.contains('broken')).toBe(true);
    expect(wires[0].classList.contains('flow')).toBe(false);
    expect(wires[0].querySelector('.pk')).toBeNull();
    expect(wires[0].getAttribute('style') ?? '').not.toContain('--boberopia-wire');
    const routes = qa(c, '.route');
    const [from, to] = [...routes[0].querySelectorAll('.node')];
    expect(to.classList.contains('down')).toBe(true);
    expect(to.querySelector('.nx')!.classList.contains('r')).toBe(true);
    expect(from.classList.contains('down')).toBe(false);
    expect(from.querySelector('.nx')!.classList.contains('c')).toBe(true);
    const verdict = q(c, '.verdict .r')!;
    expect(verdict.textContent).toBe('2 links down');
    expect(verdict.classList.contains('alarm')).toBe(true);
    expect(moodOf(c)).toBe('mood-worried');
    expect(bubble(c).hidden).toBe(false);
    expect(bubble(c).textContent).toBe('CLEARNET: I lost the connection');
  });

  it('defaults cls and colour, and shows the note only when set', async () => {
    const c = await mountCard(
      TAG,
      { routes: [{ ok_entity: UP, from: {}, to: {} }], note: 'a note' },
      h,
    );
    expect(q(c, '.nx')!.classList.contains('g')).toBe(true);
    expect(q(c, '.wire')!.style.getPropertyValue('--boberopia-wire')).toBe(v('leafInk'));
    expect(q(c, '.tag')!.textContent).toBe('');
    expect(q(c, '.nt')).toBeNull();
    const note = q(c, '.note')!;
    expect(note.textContent).toBe('a note');
    expect(note.classList.contains('ell')).toBe(true);
    expect(note.title).toBe('a note');
    const none = await mountCard(TAG, {}, h);
    expect(q(none, '.note')).toBeNull();
    expect(q(none, '.verdict .g')!.textContent).toBe('All links up');
  });

  it('uses the title option verbatim', async () => {
    const c = await mountCard(TAG, { title: 'UPLINK.TRACE', routes: [route()] }, h);
    expect(q(c, '.title-text')!.textContent).toBe('UPLINK.TRACE');
  });

  it('never throws on missing hass or entities and has no inner actions', async () => {
    const c = await mountCard(TAG, { routes: [route(), null] });
    expect(q(c, '.verdict .r')!.textContent).toBe('1 link down');
    expect(qa(c, '.nx')[1].textContent).toBe('--');
    expect(moodOf(c)).toBe('mood-offline');
    expect(bubble(c).textContent).toBe("CLEARNET: I can't reach this device");
    expect(collectActions(c)).toEqual([]);
    expect(qa(c, 'button, [role="button"], [tabindex]')).toHaveLength(0);
  });

  it('lets `creature` pick another resident', async () => {
    const c = await mountCard(TAG, { routes: [route()], creature: 'rackoon' }, h);
    expect(q(c, '.peek .creature')!.getAttribute('aria-label')).toBe('Rackoon');
  });

  it('watches route and node entities, and re-renders only for them', async () => {
    const c = await mountCard(
      TAG,
      { routes: [route({ from: { sub_entity: ST }, to: { entity: IP } })] },
      h,
    );
    const watched = (c as unknown as { watchedEntities(): string[] }).watchedEntities();
    expect(watched).toEqual([UP, ST, IP]);
    const spy = vi.spyOn(c as unknown as { renderBody(): unknown }, 'renderBody');
    c.hass = hass({ ...h.states, 'sensor.other': ent('1', {}, 'sensor.other') });
    await c.updateComplete;
    expect(spy).toHaveBeenCalledTimes(0);
    c.hass = hass({ ...h.states, [ST]: ent('down', {}, ST) });
    await c.updateComplete;
    expect(spy).toHaveBeenCalledTimes(1);
    expect(root(c).textContent).toContain('down');
    c.hass = hass({ ...h.states, [UP]: ent('off', {}, UP) });
    await c.updateComplete;
    expect(q(c, '.tag')!.textContent).toBe('Link broken');
    expect(bubble(c).textContent).toBe('CLEARNET: I lost the connection');
  });

  it('binds the wire colour through a custom property only', () => {
    const css = (BoberopiaUplinkCard.styles as unknown as { cssText?: string }[])
      .map((s) => s.cssText ?? '')
      .join('');
    expect(css).toContain('background: var(--boberopia-wire, #3f8a3d)');
    // The broken tag is coral and bold.
    expect(css).toMatch(
      /\.tag\.r \{\s*color: var\(--boberopia-alert, #E8655A\);\s*font-weight: 700;/,
    );
  });

  it('stub type is custom:boberopia-uplink', () => {
    expect(BoberopiaUplinkCard.getStubConfig(hass({}))).toMatchObject({
      type: 'custom:boberopia-uplink',
    });
  });
});
