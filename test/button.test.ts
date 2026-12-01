import '../src/index';

import { afterEach, describe, expect, it } from 'vitest';

import { BoberopiaButtonCard, buttonFill } from '../src/cards/button';
import { collectActions, ent, haCard, hass, mountCard, root, tap } from './helpers';

const TAG = 'boberopia-button';
const L = 'light.example_lamp';
const light = (state: string) => hass({ [L]: ent(state, {}, L) });
const mount = (cfg: Record<string, unknown>, h = light('off')) =>
  mountCard<BoberopiaButtonCard>(TAG, { name: 'Lamp', ...cfg }, h);
const head = (c: HTMLElement) => root(c).querySelector<HTMLElement>('.entity-head')!;
const mood = (c: HTMLElement) =>
  /mood-(\w+)/.exec(head(c).querySelector('svg, .head-badge')!.getAttribute('class')!)![1];

afterEach(() => {
  document.body.replaceChildren();
});

describe('buttonFill', () => {
  it('is butter when on, beige when off, cream with no entity, dead when gone', () => {
    expect(buttonFill(L, 'on')).toBe('lit');
    expect(buttonFill(L, 'off')).toBe('off');
    expect(buttonFill(undefined, undefined)).toBe('neutral');
    expect(buttonFill(L, undefined)).toBe('dead');
    expect(buttonFill(L, 'unavailable')).toBe('dead');
  });
});

describe('boberopia-button', () => {
  it('is lit while the entity is on, with a happy Glowmoth', async () => {
    const on = await mount({ entity: L }, light('on'));
    expect(haCard(on).classList).toContain('lit');
    expect(head(on).dataset.creature).toBe('glowmoth');
    expect(mood(on)).toBe('happy');
    const off = await mount({ entity: L }, light('off'));
    expect(haCard(off).classList).toContain('off');
    expect(haCard(off).classList).not.toContain('lit');
    expect(mood(off)).toBe('asleep');
  });

  it('greys an unavailable entity', async () => {
    const card = await mount({ entity: L }, light('unavailable'));
    expect(haCard(card).classList).toContain('dead');
    expect(mood(card)).toBe('offline');
  });

  it('small stacks a 32px head over the name; large is the default', async () => {
    const small = await mount({ size: 'small' });
    expect(haCard(small).classList).toContain('small');
    expect(small.getGridOptions()).toEqual({ columns: 3, rows: 2 });
    expect(head(small).style.getPropertyValue('--boberopia-head-size')).toBe('32px');
    const large = await mount({});
    expect(haCard(large).classList).not.toContain('small');
    expect(large.getGridOptions()).toEqual({ columns: 6, rows: 1 });
    expect(head(large).style.getPropertyValue('--boberopia-head-size')).toBe('28px');
  });

  it('defaults tap to toggle with an entity, none without', async () => {
    const withEntity = await mount({ entity: L });
    const events = collectActions(withEntity);
    tap(haCard(withEntity));
    expect(events).toHaveLength(1);
    expect(events[0].detail.config.tap_action).toEqual({ action: 'toggle' });
    const bare = await mount({});
    const none = collectActions(bare);
    tap(haCard(bare));
    expect(none).toHaveLength(0);
    expect(haCard(bare).classList).not.toContain('hold');
  });

  it('renders the name as text and a badge for an icon no creature fits', async () => {
    const card = await mount({ name: 'A<i>b</i>', icon: 'mdi:rocket-launch' });
    expect(root(card).querySelector('.name')!.textContent).toBe('A<i>b</i>');
    expect(head(card).querySelector('.head-badge')).not.toBeNull();
  });

  it('maps icon_color to the accent and offers it in the editor', async () => {
    const card = await mount({ icon: 'mdi:lamp', icon_color: '#ffb000' });
    expect(haCard(card).style.getPropertyValue('--boberopia-accent')).toBe(
      'var(--boberopia-heat-ink, #C25E22)',
    );
    const plain = await mount({ icon: 'mdi:lamp' });
    expect(haCard(plain).hasAttribute('style')).toBe(false);
    const names = BoberopiaButtonCard.getConfigForm().schema.map((f) => f.name);
    expect(names).toContain('icon_color');
  });

  it('gives the truncated name its full text as a title', async () => {
    const card = await mount({ name: 'Doorbell chime' });
    expect(root(card).querySelector<HTMLElement>('.name')!.title).toBe('Doorbell chime');
  });

  it('takes the creature option', async () => {
    const card = await mount({ entity: L, creature: 'plugsy' }, light('on'));
    expect(head(card).dataset.creature).toBe('plugsy');
  });

  it('stub type is custom:boberopia-button', () => {
    expect(BoberopiaButtonCard.getStubConfig(hass({})).type).toBe('custom:boberopia-button');
  });
});
