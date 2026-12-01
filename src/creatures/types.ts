import type { SVGTemplateResult } from 'lit';

import type { TypeTag } from '../shared/palette';

/** How a creature feels; it follows the device state (see moodForState). */
export type Mood = 'happy' | 'busy' | 'asleep' | 'worried' | 'offline';

/** What a card knows about its device, used to pick the creature that lives on it. */
export interface CreatureMatch {
  /** The card's element name (its static `cardType`), e.g. `boberopia-covers`. */
  cardType?: string;
  /** The entity domain, e.g. `cover`. */
  domain?: string;
  /** The entity's `device_class`, e.g. `shutter`. */
  deviceClass?: string;
  /** The entity's icon, e.g. `mdi:window-shutter`. */
  icon?: string;
  /** The entity id, e.g. `sensor.example_dry_left_time`; its object id words can match. */
  entityId?: string;
}

/**
 * A creature: its dex entry and its art.
 *
 * Art contract:
 * - `body` draws into `viewBox="0 0 96 72"` and `head` into `viewBox="0 0 32 32"`; the
 *   render helpers supply the `<svg>` element, the art supplies only its shapes;
 * - fills come from PALETTE via v(), or are literal sketch hexes;
 * - the outline is `#5A4636`, stroke width 3 on the body and 2 on the head;
 * - the offline art is grey (`#D9D2C8`);
 * - no `<image>`, no `href`, no external URL and no text elements;
 * - the body carries the walk hooks a resident animates (src/shared/resident.ts): one
 *   `creature-eyes` group (blinks) and at least one `creature-foot-a` and one
 *   `creature-foot-b` shape (step in turn), in every mood. They move by transform only,
 *   so the drawing at rest is unchanged.
 */
export interface Creature {
  /** A stable, unique, lowercase id, e.g. `blockle`. */
  readonly id: string;
  /** The unique dex number; shown as `#000`. */
  readonly dexNo: number;
  readonly name: string;
  readonly tag: TypeTag;
  /** One line about the creature, shown as a card subtitle. */
  readonly blurb: string;
  /**
   * The full creature. `pose` carries optional creature-specific values:
   * - `unroll` (Rollipede): the cover position, 0 curled up to 1 stretched out;
   * - `tank` (Dampling): the water tank level, 0 empty to 1 full;
   * - `value` (Peeplet): the dial needle, 0 at the left end to 1 at the right (red) end.
   */
  body(mood: Mood, pose?: Record<string, number>): SVGTemplateResult;
  /** The face alone, small enough for a row or a chip. */
  head(mood: Mood): SVGTemplateResult;
  /** How well this creature fits the device: 0 means no match, higher wins. */
  matches(m: CreatureMatch): number;
  /**
   * A short speech bubble for this creature's own events (a finished cycle, a full
   * tank), or `null` for every other state. `name` is the device's display name.
   */
  say?(s: { state?: string; attrs?: Record<string, unknown>; name: string }): string | null;
}
