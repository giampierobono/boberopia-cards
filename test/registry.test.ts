import { svg } from 'lit';
import { describe, expect, it } from 'vitest';

import { blockle } from '../src/creatures/blockle';
import { allCreatures, createRegistry, creatureFor } from '../src/creatures/registry';
import type { Creature, CreatureMatch } from '../src/creatures/types';

/** A throwaway creature that scores `score` for every match with the given domain. */
function dummy(id: string, dexNo: number, score: number, domain = 'light'): Creature {
  return {
    id,
    dexNo,
    name: id,
    tag: 'SPARK',
    blurb: 'A test creature',
    body: () => svg`<rect width="96" height="72"></rect>`,
    head: () => svg`<rect width="32" height="32"></rect>`,
    matches: (m: CreatureMatch) => (m.domain === domain ? score : 0),
  };
}

/** An isolated registry holding only Blockle, so throwaway creatures never leak. */
function fresh(): ReturnType<typeof createRegistry> {
  const r = createRegistry();
  r.register(blockle);
  return r;
}

describe('creature registry', () => {
  it('falls back to Blockle when nothing else is registered', () => {
    expect(fresh().creatureFor({ domain: 'light' })).toBe(blockle);
  });

  it('falls back to Blockle when every score is 0', () => {
    const r = fresh();
    r.register(dummy('lamp', 900, 3));
    expect(r.creatureFor({ domain: 'switch' })).toBe(blockle);
  });

  it('throws on a duplicate id', () => {
    const r = fresh();
    r.register(dummy('lamp', 900, 1));
    expect(() => r.register(dummy('lamp', 901, 1))).toThrow(/id/);
  });

  it('throws on a duplicate dexNo', () => {
    const r = fresh();
    r.register(dummy('lamp', 900, 1));
    expect(() => r.register(dummy('bulb', 900, 1))).toThrow(/dexNo/);
  });

  it('picks the highest score', () => {
    const r = fresh();
    const low = dummy('low', 901, 1);
    const high = dummy('high', 902, 2);
    r.register(low);
    r.register(high);
    expect(r.creatureFor({ domain: 'light' })).toBe(high);
  });

  it('breaks ties with the lower dexNo, whatever the order of registration', () => {
    const r = fresh();
    const later = dummy('later', 911, 2);
    const earlier = dummy('earlier', 910, 2);
    r.register(later);
    r.register(earlier);
    expect(r.creatureFor({ domain: 'light' })).toBe(earlier);
  });

  it('lists every creature by dexNo', () => {
    const r = fresh();
    r.register(dummy('b', 920, 1));
    r.register(dummy('a', 919, 1));
    expect(r.all().map((c) => c.dexNo)).toEqual([0, 919, 920]);
  });

  it('throws when no fallback is registered', () => {
    expect(() => createRegistry().creatureFor({})).toThrow(/fallback/);
  });

  it('has Blockle in the shared registry once the creature set is imported', async () => {
    await import('../src/creatures/index');
    expect(allCreatures()).toContain(blockle);
    expect(creatureFor({ domain: 'light' }).dexNo).toBeGreaterThanOrEqual(0);
    expect(creatureFor({ domain: 'nothing-matches-this' })).toBe(blockle);
  });
});
