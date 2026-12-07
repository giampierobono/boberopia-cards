import '../src/creatures/index';

import { html, render, type SVGTemplateResult, type TemplateResult } from 'lit';
import { describe, expect, it } from 'vitest';

import { allCreatures, creatureFor } from '../src/creatures/registry';
import { renderCreature, renderHead } from '../src/creatures/render';
import type { Mood } from '../src/creatures/types';

const MOODS: readonly Mood[] = ['happy', 'busy', 'asleep', 'worried', 'offline'];

/** Draws raw creature art inside an svg with the given viewBox. */
const drawn = (viewBox: string, art: SVGTemplateResult): SVGSVGElement =>
  mount(html`<svg viewBox=${viewBox}>${art}</svg>`);

function mount(t: TemplateResult): SVGSVGElement {
  const host = document.createElement('div');
  render(t, host);
  return host.querySelector('svg')!;
}

const creatures = allCreatures();

describe('creatures', () => {
  it('include Blockle as #000', () => {
    expect(creatures.find((c) => c.dexNo === 0)?.id).toBe('blockle');
  });

  it('have integer dex numbers from 0 to 999', () => {
    for (const c of creatures) {
      expect(Number.isInteger(c.dexNo), c.id).toBe(true);
      expect(c.dexNo, c.id).toBeGreaterThanOrEqual(0);
      expect(c.dexNo, c.id).toBeLessThanOrEqual(999);
    }
  });

  it('have unique ids, names and dexNos', () => {
    const uniq = (xs: unknown[]): number => new Set(xs).size;
    expect(uniq(creatures.map((c) => c.id))).toBe(creatures.length);
    expect(uniq(creatures.map((c) => c.name))).toBe(creatures.length);
    expect(uniq(creatures.map((c) => c.dexNo))).toBe(creatures.length);
  });

  describe.each(creatures.map((c) => [c.name, c] as const))('%s', (_name, c) => {
    it.each(MOODS)('draws a safe body and head when %s', (mood) => {
      for (const [box, el] of [
        ['0 0 96 72', mount(renderCreature(c, mood))],
        ['0 0 32 32', mount(renderHead(c, mood))],
        ['0 0 96 72', drawn('0 0 96 72', c.body(mood))],
      ] as const) {
        expect(el.getAttribute('viewBox')).toBe(box);
        const markup = el.outerHTML;
        expect(el.children.length).toBeGreaterThan(0);
        expect(markup).not.toMatch(/<image/i);
        expect(markup).not.toMatch(/href/i);
        expect(markup).not.toMatch(/http/i);
        expect(markup).not.toMatch(/<text/i);
        expect(markup).not.toMatch(/<foreignObject/i);
      }
    });

    it.each(MOODS)('carries the generic walk hooks in its body when %s', (mood) => {
      const el = mount(renderCreature(c, mood));
      expect(el.querySelectorAll('.creature-eyes')).toHaveLength(1);
      expect(el.querySelectorAll('.creature-foot-a').length).toBeGreaterThan(0);
      expect(el.querySelectorAll('.creature-foot-b').length).toBeGreaterThan(0);
    });

    it.each(MOODS)('keeps transform attributes off its walk hooks when %s', (mood) => {
      // A resident moves the hooks with a CSS transform, which replaces a transform
      // attribute; a hook that relied on one would jump to the origin while walking.
      const el = mount(renderCreature(c, mood));
      const hooks = el.querySelectorAll('.creature-eyes, .creature-foot-a, .creature-foot-b');
      expect(hooks.length).toBeGreaterThan(0);
      for (const hook of hooks) {
        expect(hook.hasAttribute('transform'), hook.outerHTML.slice(0, 80)).toBe(false);
      }
    });

    it('shows sleep marks only while asleep', () => {
      expect(mount(renderCreature(c, 'asleep')).querySelector('.creature-zee')).not.toBeNull();
      expect(mount(renderCreature(c, 'happy')).querySelector('.creature-zee')).toBeNull();
      expect(mount(renderCreature(c, 'offline')).querySelector('.creature-zee')).toBeNull();
    });

    it('turns grey when offline', () => {
      expect(mount(renderCreature(c, 'offline')).outerHTML).toContain('#D9D2C8');
      expect(mount(renderHead(c, 'offline')).outerHTML).toContain('#D9D2C8');
    });

    it('carries the mood class', () => {
      for (const mood of MOODS) {
        const el = mount(renderCreature(c, mood));
        expect(el.classList.contains('creature')).toBe(true);
        expect(el.classList.contains(`mood-${mood}`)).toBe(true);
      }
    });

    it('is an image with a label, and hidden without one', () => {
      const labelled = mount(renderCreature(c, 'happy', { label: 'A happy creature' }));
      expect(labelled.getAttribute('role')).toBe('img');
      expect(labelled.getAttribute('aria-label')).toBe('A happy creature');
      expect(labelled.hasAttribute('aria-hidden')).toBe(false);
      const hidden = mount(renderCreature(c, 'happy'));
      expect(hidden.getAttribute('aria-hidden')).toBe('true');
      expect(hidden.hasAttribute('role')).toBe(false);
      expect(mount(renderHead(c, 'happy')).getAttribute('aria-hidden')).toBe('true');
    });
  });
});

describe('state-specific animation artwork', () => {
  it.each([
    ['scuttlebot', '.scuttlebot-dust', 'busy'],
    ['dampling', '.dampling-drops', 'busy'],
    ['wiffle', '.wiffle-signal', 'happy'],
  ] as const)('shows %s effects only when active', (id, selector, mood) => {
    const creature = creatures.find((entry) => entry.id === id)!;
    expect(mount(renderCreature(creature, mood)).querySelector(selector)).not.toBeNull();
    expect(mount(renderCreature(creature, 'asleep')).querySelector(selector)).toBeNull();
    expect(mount(renderCreature(creature, 'offline')).querySelector(selector)).toBeNull();
  });

  it.each([
    ['plugsy', '.plugsy-grin', '.plugsy-heart'],
    ['treekachu', '.treekachu-grin', '.treekachu-halo'],
  ])('gives %s a distinct expression and effect when lit', (id, grin, effect) => {
    const creature = creatures.find((entry) => entry.id === id)!;
    const awake = mount(renderCreature(creature, 'happy'));
    expect(awake.querySelector(grin)?.getAttribute('opacity')).toBe('0');
    expect(awake.querySelector(effect)?.getAttribute('opacity')).toBe('0');
    const asleep = mount(renderCreature(creature, 'asleep'));
    expect(asleep.querySelector(grin)).toBeNull();
    expect(asleep.querySelector(effect)).toBeNull();
  });

  it.each([
    ['plugsy', '.plugsy-idle-body', '.plugsy-idle-static'],
    ['treekachu', '.treekachu-idle-trunk', '.treekachu-cheek-spark'],
  ])('gives %s idle artwork independent of the activation effects', (id, body, effect) => {
    const creature = creatures.find((entry) => entry.id === id)!;
    const awake = mount(renderCreature(creature, 'happy'));
    expect(awake.querySelector(body)).not.toBeNull();
    expect(awake.querySelector(effect)?.getAttribute('opacity')).toBe('0');
    expect(mount(renderCreature(creature, 'asleep')).querySelector(effect)).toBeNull();
  });

  it('strings three Christmas lights up to the star and leaves one nightlight in sleep', () => {
    const tree = creatures.find((entry) => entry.id === 'treekachu')!;
    const awake = mount(renderCreature(tree, 'happy'));
    const lights = [...awake.querySelectorAll('.treekachu-bulb-lit')];
    expect(lights.map((lamp) => lamp.getAttribute('fill'))).toEqual([
      '#FF526A',
      '#FFCE46',
      '#56F2A5',
    ]);
    expect(lights.map((lamp) => Number(lamp.getAttribute('cy')))).toEqual([28, 24, 14]);
    expect(awake.querySelector('.treekachu-star-lit')).not.toBeNull();
    const asleep = mount(renderCreature(tree, 'asleep'));
    expect(asleep.querySelectorAll('.treekachu-nightlight')).toHaveLength(1);
    expect(asleep.querySelectorAll('.creature-zee')).toHaveLength(2);
    expect(
      mount(renderCreature(tree, 'offline')).querySelector('.treekachu-nightlight'),
    ).toBeNull();
  });

  it('sets the angle of Peeplet’s needle from the measured value', () => {
    const peeplet = creatures.find((entry) => entry.id === 'peeplet')!;
    const element = mount(renderCreature(peeplet, 'happy', { pose: { value: 0.75 } }));
    const needle = element.querySelector<SVGElement>('.peeplet-needle');
    expect(needle?.style.transform).toBe('rotate(135deg)');
    expect(needle?.style.transformOrigin).toBe('48px 55px');
  });
});

describe('render helpers', () => {
  const c = allCreatures()[0];

  it('size the body 96 wide by default, keeping the 4:3 box', () => {
    const el = mount(renderCreature(c, 'happy'));
    expect(el.getAttribute('width')).toBe('96');
    expect(el.getAttribute('height')).toBe('72');
    const big = mount(renderCreature(c, 'happy', { size: 128 }));
    expect(big.getAttribute('width')).toBe('128');
    expect(big.getAttribute('height')).toBe('96');
  });

  it('size the head 28 by default', () => {
    const el = mount(renderHead(c, 'happy'));
    expect(el.getAttribute('width')).toBe('28');
    expect(el.getAttribute('height')).toBe('28');
    expect(mount(renderHead(c, 'happy', 40)).getAttribute('width')).toBe('40');
  });

  it('bob only an awake creature when idle', () => {
    for (const mood of ['happy', 'busy', 'worried'] as const) {
      expect(mount(renderCreature(c, mood, { idle: true })).classList.contains('idle')).toBe(true);
    }
    for (const mood of ['asleep', 'offline'] as const) {
      expect(mount(renderCreature(c, mood, { idle: true })).classList.contains('idle')).toBe(false);
    }
    expect(mount(renderCreature(c, 'happy')).classList.contains('idle')).toBe(false);
  });
});

describe('christmas tree creature', () => {
  it('matches xmas and christmas words in any entity id', () => {
    expect(creatureFor({ entityId: 'switch.porch_xmas_lights', domain: 'switch' }).id).toBe(
      'treekachu',
    );
    expect(creatureFor({ entityId: 'switch.christmas_tree', domain: 'switch' }).id).toBe(
      'treekachu',
    );
  });

  it('ignores icons that are not keywords and unrelated ids', () => {
    expect(
      creatureFor({ entityId: 'switch.desk', domain: 'switch', icon: 'mdi:pine-tree' }).id,
    ).toBe('plugsy');
    expect(creatureFor({ entityId: 'sensor.family_tree', domain: 'sensor' }).id).not.toBe(
      'treekachu',
    );
    expect(creatureFor({ entityId: 'switch.desk_lamp', domain: 'switch' }).id).toBe('plugsy');
  });

  it('matches whole words only', () => {
    expect(creatureFor({ entityId: 'switch.xmaster', domain: 'switch' }).id).toBe('plugsy');
    expect(creatureFor({ entityId: 'switch.christmasy', domain: 'switch' }).id).toBe('plugsy');
  });

  it('matches an icon keyword', () => {
    expect(
      creatureFor({ entityId: 'switch.desk', domain: 'switch', icon: 'mdi:string-lights-xmas' }).id,
    ).toBe('treekachu');
  });

  it('does not take over a sensor that only names the tree', () => {
    expect(
      creatureFor({
        entityId: 'sensor.xmas_tree_temperature',
        domain: 'sensor',
        deviceClass: 'temperature',
      }).id,
    ).toBe('thermole');
    expect(
      creatureFor({ entityId: 'binary_sensor.xmas_lights_overheat', domain: 'binary_sensor' }).id,
    ).not.toBe('treekachu');
  });

  it('is beaten by a card type', () => {
    expect(
      creatureFor({ cardType: 'boberopia-switchboard', entityId: 'switch.xmas', domain: 'switch' })
        .id,
    ).toBe('plugsy');
  });
});
