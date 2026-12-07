import type { CreatureMatch } from './types';

/**
 * The match tiers, highest first. An entity id word sits strictly below an icon keyword,
 * so an explicit icon always beats a word that only happens to be in the id.
 *
 * The catch-all tier (0.25) sits below every other tier. It is for domains that say little
 * about the device: Peeplet's plain `sensor` and friends, and Rebootle's plain `button`
 * (often an appliance's own control). Any real match, even an id word, beats it, and it
 * still beats nothing, so such an entity gets that creature rather than Blockle.
 *
 * One creature does not use these tiers: Rollipede scores 3 for `domain: cover`, the card
 * type tier, not 2. A cover is a shutter on whatever card shows it, and Rollipede is the only
 * shutter creature, so a cover keeps it even on a card type another creature owns: at 3 it
 * ties that creature, and the registry keeps the lower dex number, Rollipede's #004 (only
 * Breezle, #003, keeps its own fan card). It shipped that way with the covers card before
 * the tiers existed, and `test/rollipede.test.ts` pins it.
 *
 * Treekachu scores 2.5, between the domain and card-type tiers: a seasonal device must
 * beat its plain domain creature, yet a card type still beats it.
 */
export const SCORE = {
  cardType: 3,
  domain: 2,
  icon: 1,
  idWord: 0.5,
  catchAll: 0.25,
} as const;

/**
 * What a creature lives on. Scores, highest first (see SCORE): 3 for one of its card
 * types, 2 for a domain or device class, 1 for an icon keyword, 0.5 for an entity id word.
 * A creature's own `matches()` may add the 0.25 catch-all tier (see SCORE).
 * Generic only: no entity ids or names.
 */
export interface MatchRules {
  /** Card names without the `boberopia-` prefix, e.g. `camera`. */
  readonly cardTypes?: readonly string[];
  readonly domains?: readonly string[];
  readonly deviceClasses?: readonly string[];
  /**
   * Icon keywords, matched as whole dash-separated parts of the icon name, so `fan`
   * matches `mdi:fan-off` and `mdi:ceiling-fan` but not `mdi:fanfare`.
   */
  readonly icons?: readonly string[];
  /**
   * Entity id words, matched as whole parts of the object id (the part after the
   * domain) split on `_`, `.` and `-`, so `tank` matches `sensor.example_tank_level`
   * but not `sensor.example_tankless`.
   */
  readonly idWords?: readonly string[];
}

/** True when `kw` is a run of whole dash-separated parts of `name`. */
function hasKeyword(name: string, kw: string): boolean {
  return `-${name}-`.includes(`-${kw}-`);
}

/**
 * The lowercase words of an entity's object id: the part after the domain, split on `_`,
 * `.` and `-`.
 */
export function idWords(entityId: string): string[] {
  const dot = entityId.indexOf('.');
  return entityId
    .slice(dot + 1)
    .toLowerCase()
    .split(/[_.-]+/)
    .filter((w) => w !== '');
}

/** The score of a device for a creature with these rules: 3, 2, 1, 0.5 or 0. */
export function matchScore(m: CreatureMatch, r: MatchRules): number {
  const card = m.cardType;
  if (card && r.cardTypes?.some((t) => card.endsWith(`-${t}`))) return SCORE.cardType;
  if (m.domain && r.domains?.includes(m.domain)) return SCORE.domain;
  if (m.deviceClass && r.deviceClasses?.includes(m.deviceClass)) return SCORE.domain;
  const name = m.icon?.slice(m.icon.indexOf(':') + 1).toLowerCase();
  if (name && r.icons?.some((kw) => hasKeyword(name, kw))) return SCORE.icon;
  if (m.entityId && r.idWords) {
    const words = idWords(m.entityId);
    if (r.idWords.some((kw) => words.includes(kw))) return SCORE.idWord;
  }
  return 0;
}
