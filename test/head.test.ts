import { render, svg } from 'lit';
import { describe, expect, it } from 'vitest';

import { blockle } from '../src/creatures/blockle';
import { createRegistry } from '../src/creatures/registry';
import type { Creature, CreatureMatch } from '../src/creatures/types';
import { createEntityHead, headStyles, renderEntityHead } from '../src/shared/head';
import { ent, hass } from './helpers';

const NO_PREFERENCE = '@media (prefers-reduced-motion: no-preference)';

/** A throwaway fan creature: 2 for the fan domain, 1 for an icon with "fan" in it. */
const fan: Creature = {
  id: 'testfan',
  dexNo: 903,
  name: 'Testfan',
  tag: 'LEAF',
  blurb: 'A test creature',
  body: () => svg`<rect width="96" height="72"></rect>`,
  head: () => svg`<circle class="testfan-face" cx="16" cy="16" r="12"></circle>`,
  matches: (m: CreatureMatch) => {
    if (m.domain === 'fan') return 2;
    return m.icon?.includes('fan') ? 1 : 0;
  },
};

/** A registry with only Blockle and the test fan, so nothing leaks into the shared one. */
function testHead(): ReturnType<typeof createEntityHead> {
  const r = createRegistry();
  r.register(blockle);
  r.register(fan);
  return createEntityHead(r);
}

/** Renders a head into a fresh container and returns the `.entity-head` element. */
function mount(t: ReturnType<typeof renderEntityHead>, into = document.createElement('div')) {
  render(t, into);
  return into.querySelector<HTMLElement>('.entity-head')!;
}

const cardType = 'boberopia-test';

describe('renderEntityHead', () => {
  it('puts an explicit icon that fits no creature in a round brick badge', () => {
    const head = mount(renderEntityHead(undefined, { icon: 'mdi:rocket', cardType }));
    const badge = head.querySelector('.head-badge');
    expect(badge).not.toBeNull();
    const icon = badge!.querySelector<HTMLElement & { icon?: string }>('ha-icon');
    expect(icon?.icon).toBe('mdi:rocket');
    expect(head.querySelector('svg')).toBeNull();
    expect(head.dataset.creature).toBeUndefined();
  });

  it('draws the creature that matches an explicit icon', () => {
    const head = mount(testHead()(undefined, { icon: 'mdi:fan', cardType }));
    expect(head.dataset.creature).toBe('testfan');
    expect(head.querySelector('svg.creature-head .testfan-face')).not.toBeNull();
    expect(head.querySelector('.head-badge')).toBeNull();
  });

  it('picks the creature from the entity domain without an explicit icon', () => {
    const h = hass({ 'fan.example': ent('on', {}, 'fan.example') });
    const head = mount(testHead()(h, { entity: 'fan.example', cardType }));
    expect(head.dataset.creature).toBe('testfan');
    expect(head.querySelector('svg.creature-head')!.getAttribute('class')).toContain('mood-happy');
  });

  it('passes the entity id to the registry, so its id words can match', () => {
    const h = hass({
      'sensor.example_tank_level': ent('12', {}, 'sensor.example_tank_level'),
    });
    const head = mount(renderEntityHead(h, { entity: 'sensor.example_tank_level', cardType }));
    expect(head.dataset.creature).toBe('dampling');
  });

  it('falls back to Blockle, not the badge, when an entity fits no creature', () => {
    const h = hass({ 'sensor.example': ent('12', {}, 'sensor.example') });
    const head = mount(testHead()(h, { entity: 'sensor.example', cardType }));
    expect(head.dataset.creature).toBe('blockle');
    expect(head.querySelector('.head-badge')).toBeNull();
  });

  it('draws a missing entity offline', () => {
    const head = mount(renderEntityHead(hass({}), { entity: 'sensor.example', cardType }));
    expect(head.querySelector('svg.creature-head')!.getAttribute('class')).toContain(
      'mood-offline',
    );
    const noHass = mount(renderEntityHead(undefined, { entity: 'sensor.example', cardType }));
    expect(noHass.querySelector('svg')!.getAttribute('class')).toContain('mood-offline');
  });

  it('greys the badge of a missing entity', () => {
    const head = mount(
      renderEntityHead(hass({}), { entity: 'sensor.example', icon: 'mdi:rocket', cardType }),
    );
    expect(head.querySelector('.head-badge.mood-offline')).not.toBeNull();
  });

  it('takes an explicit mood over the entity state', () => {
    const h = hass({ 'fan.x': ent('on', {}, 'fan.x') });
    const head = mount(testHead()(h, { entity: 'fan.x', cardType, mood: 'worried' }));
    expect(head.querySelector('svg')!.getAttribute('class')).toContain('mood-worried');
    const badge = mount(renderEntityHead(h, { icon: 'mdi:rocket', cardType, mood: 'offline' }));
    expect(badge.querySelector('.head-badge.mood-offline')).not.toBeNull();
  });

  it('lets an explicit creature id win over the icon and the entity', () => {
    const h = hass({ 'fan.example': ent('on', {}, 'fan.example') });
    const head = mount(
      testHead()(h, { entity: 'fan.example', icon: 'mdi:fan', creature: 'blockle', cardType }),
    );
    expect(head.dataset.creature).toBe('blockle');
  });

  it('ignores an unknown creature id', () => {
    const head = mount(testHead()(undefined, { icon: 'mdi:fan', creature: 'nobody', cardType }));
    expect(head.dataset.creature).toBe('testfan');
  });

  it('sizes the box, the head and the badge icon', () => {
    const head = mount(testHead()(undefined, { icon: 'mdi:fan', cardType, size: 40 }));
    expect(head.style.getPropertyValue('--boberopia-head-size')).toBe('40px');
    expect(head.querySelector('svg')!.getAttribute('width')).toBe('40');
    const badge = mount(renderEntityHead(undefined, { icon: 'mdi:rocket', cardType }));
    expect(badge.style.getPropertyValue('--boberopia-head-size')).toBe('28px');
    const icon = badge.querySelector<HTMLElement>('ha-icon')!;
    expect(icon.style.getPropertyValue('--bober-icon-size')).toBe('16px');
  });

  it.each([
    ['blockle', 'weather.home', 'sunny', 'cloudy', 'blockle-sprout'],
    ['rebootle', 'button.reload', '2026-12-05T10:00:00Z', '2026-12-05T10:01:00Z', 'rebootle-arrow'],
  ])(
    'reacts when %s gets a new device event in the same mood',
    (creature, entity, before, after, part) => {
      const box = document.createElement('div');
      const draw = (state: string) =>
        mount(
          renderEntityHead(hass({ [entity]: ent(state, {}, entity) }), {
            cardType,
            creature,
            entity,
            mood: 'happy',
          }),
          box,
        );
      expect(draw(before).dataset.pop).toBeUndefined();
      const head = draw(after);
      expect(head.dataset.pop).toBe('a');
      expect(head.querySelector(`.${part}`)).not.toBeNull();
      expect(draw(after).dataset.pop).toBe('a');
      expect(draw(before).dataset.pop).toBe('b');
    },
  );

  it('pops only when the mood changes', () => {
    const head = testHead();
    const box = document.createElement('div');
    const draw = (state: string) =>
      mount(
        head(hass({ 'fan.example': ent(state, {}, 'fan.example') }), {
          entity: 'fan.example',
          cardType,
        }),
        box,
      );
    expect(draw('on').dataset.pop).toBeUndefined();
    expect(draw('on').dataset.pop).toBeUndefined();
    expect(draw('off').dataset.pop).toBe('a');
    expect(draw('off').dataset.pop).toBe('a');
    expect(draw('on').dataset.pop).toBe('b');
  });
});

describe('headStyles', () => {
  const text = headStyles.cssText;

  it('has no infinite animation', () => {
    expect(text).not.toMatch(/infinite/);
  });

  it('keeps every animation inside a no-preference block', () => {
    const at = text.indexOf(NO_PREFERENCE);
    expect(at).toBeGreaterThan(0);
    expect(text.slice(0, at)).not.toMatch(/animation|transition|@keyframes/);
  });

  it('pops with a 180ms scale from 0.9 to 1, transform only', () => {
    expect(text).toMatch(/animation: boberopia-head-pop-a 180ms/);
    expect(text).toMatch(/animation: boberopia-head-pop-b 180ms/);
    for (const name of ['a', 'b']) {
      const m = new RegExp(
        `@keyframes boberopia-head-pop-${name} \\{([\\s\\S]*?\\}[\\s\\S]*?\\})`,
      ).exec(text);
      expect(m, name).not.toBeNull();
      expect(m![1]).toMatch(/from \{\s*transform: scale\(0\.9\);\s*\}/);
      expect(m![1]).toMatch(/to \{\s*transform: scale\(1\);\s*\}/);
    }
  });

  it('draws the badge as a round cream brick with a 2px outline and an inset shadow', () => {
    const badge = /\.head-badge \{([^}]*)\}/.exec(text)![1];
    expect(badge).toContain('border-radius: 50%');
    expect(badge).toContain('background: var(--boberopia-cream, #FFF8EC)');
    expect(badge).toContain(
      'border: 2px solid var(--boberopia-head-ring, var(--boberopia-outline, #5A4636))',
    );
    expect(badge).toMatch(/box-shadow: inset /);
    expect(text).toContain('width: var(--boberopia-head-size, 28px)');
  });
});
