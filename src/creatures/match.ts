import type { CreatureMatch } from './types';

/**
 * What a creature lives on. Scores, highest first: 3 for one of its card types, 2 for a
 * domain or device class, 1 for an icon keyword or an entity id word. Generic only: no
 * entity ids or names.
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
   * domain) split on `_`, `.` and `-`, so `dry` matches `sensor.example_dry_left_time`
   * but not `sensor.example_drywall`.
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

/** The score of a device for a creature with these rules: 3, 2, 1 or 0. */
export function matchScore(m: CreatureMatch, r: MatchRules): number {
  const card = m.cardType;
  if (card && r.cardTypes?.some((t) => card.endsWith(`-${t}`))) return 3;
  if (m.domain && r.domains?.includes(m.domain)) return 2;
  if (m.deviceClass && r.deviceClasses?.includes(m.deviceClass)) return 2;
  const name = m.icon?.slice(m.icon.indexOf(':') + 1).toLowerCase();
  if (name && r.icons?.some((kw) => hasKeyword(name, kw))) return 1;
  if (m.entityId && r.idWords) {
    const words = idWords(m.entityId);
    if (r.idWords.some((kw) => words.includes(kw))) return 1;
  }
  return 0;
}
