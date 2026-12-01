import type { Creature, CreatureMatch } from './types';

/** The dex number of the fallback creature (Blockle). */
export const FALLBACK_DEX_NO = 0;

export interface CreatureRegistry {
  /** Adds a creature; throws if its id or dexNo is taken. */
  register(c: Creature): void;
  /**
   * The best creature for a device: the highest `matches` score, ties to the lower
   * dexNo; the fallback (#000) when every score is 0. Throws if no fallback is registered.
   */
  creatureFor(m: CreatureMatch): Creature;
  /** Every registered creature, by dexNo. */
  all(): readonly Creature[];
}

/**
 * A new, empty registry. The app uses the shared one behind the functions below; tests
 * create their own so throwaway creatures never leak into other tests.
 */
export function createRegistry(): CreatureRegistry {
  const byId = new Map<string, Creature>();
  let sorted: readonly Creature[] = [];

  return {
    register(c) {
      if (byId.has(c.id)) throw new Error(`Creature id already registered: ${c.id}`);
      const clash = sorted.find((x) => x.dexNo === c.dexNo);
      if (clash) throw new Error(`Creature dexNo ${c.dexNo} already taken by ${clash.id}`);
      byId.set(c.id, c);
      sorted = Object.freeze([...sorted, c].sort((a, b) => a.dexNo - b.dexNo));
    },

    creatureFor(m) {
      let best: Creature | undefined;
      let bestScore = 0;
      // `sorted` is by dexNo, so a strict `>` keeps the lower dexNo on a tie.
      for (const c of sorted) {
        const score = c.matches(m);
        if (score > bestScore) {
          best = c;
          bestScore = score;
        }
      }
      if (best) return best;
      const fallback = sorted.find((c) => c.dexNo === FALLBACK_DEX_NO);
      if (!fallback) throw new Error('No fallback creature (#000) is registered');
      return fallback;
    },

    all: () => sorted,
  };
}

const shared = createRegistry();

/** Adds a creature to the shared registry; each creature module calls this on import. */
export const registerCreature = (c: Creature): void => {
  shared.register(c);
};

/** The best creature for a device from the shared registry; Blockle when nothing fits. */
export const creatureFor = (m: CreatureMatch): Creature => shared.creatureFor(m);

/** Every creature in the shared registry, by dexNo. */
export const allCreatures = (): readonly Creature[] => shared.all();
