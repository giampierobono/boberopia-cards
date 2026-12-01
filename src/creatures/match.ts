import type { CreatureMatch } from './types';

/**
 * The match tiers, highest first. An entity id word sits strictly below an icon keyword,
 * so an explicit icon always beats a word that only happens to be in the id; the catch-all
 * tier (Peeplet's plain `sensor`) sits below both.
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
