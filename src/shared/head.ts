import '../creatures';

import { renderIcon } from 'bober-core/icon';
import type { HomeAssistant } from 'bober-core/types';
import { css, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { Directive, directive } from 'lit/directive.js';
import { styleMap } from 'lit/directives/style-map.js';

import { moodForState } from '../creatures/mood';
import { allCreatures, creatureFor, type CreatureRegistry } from '../creatures/registry';
import { renderHead } from '../creatures/render';
import type { Creature, Mood } from '../creatures/types';
import { v } from './palette';

/** The head and badge size when a card does not ask for one. */
export const HEAD_SIZE = 28;

/** The options of a small card's head. */
export interface EntityHeadOptions {
  /** The entity the head stands for; its state sets the mood. */
  entity?: string;
  /** An explicit icon from the config. */
  icon?: string;
  /** The card's element name, e.g. `boberopia-chip`. */
  cardType: string;
  /** An explicit creature id from the config; it wins over everything else. */
  creature?: string;
  /** The square size in px (28 by default). */
  size?: number;
  /**
   * The mood, when the card knows it better than the entity state does (a tile's level,
   * a container's status); otherwise the entity's state sets it.
   */
  mood?: Mood;
}

/**
 * The value of `data-pop`: nothing until the mood first changes, then `a` and `b` in
 * turn on every change. Each value runs its own keyframes, so switching restarts the pop;
 * a render with the same mood keeps the value and nothing moves. The directive lives on
 * its binding, so it remembers the last mood of the head drawn there.
 */
class PopOnChange extends Directive {
  private last?: Mood;
  private value?: 'a' | 'b';

  render(mood: Mood): 'a' | 'b' | typeof nothing {
    if (this.last !== undefined && this.last !== mood) this.value = this.value === 'a' ? 'b' : 'a';
    this.last = mood;
    return this.value ?? nothing;
  }
}

const popOnChange = directive(PopOnChange);

/** The registry calls a head needs; the shared registry by default, a test's own in tests. */
type HeadRegistry = Pick<CreatureRegistry, 'creatureFor' | 'all'>;

/**
 * Picks what a head draws: a creature, or `undefined` for the icon badge.
 *
 * 1. an explicit `creature` id that is registered;
 * 2. with an explicit `icon`, the creature that matches the card type or that icon
 *    (score at least 1), else the badge;
 * 3. otherwise the best creature for the card type, the entity's domain, device class
 *    and icon (Blockle when nothing fits).
 */
function pick(
  reg: HeadRegistry,
  o: EntityHeadOptions,
  attrs: Record<string, unknown> | undefined,
): Creature | undefined {
  if (o.creature) {
    const chosen = reg.all().find((c) => c.id === o.creature);
    if (chosen) return chosen;
  }
  if (o.icon) {
    const m = { cardType: o.cardType, icon: o.icon };
    const best = reg.creatureFor(m);
    return best.matches(m) >= 1 ? best : undefined;
  }
  const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);
  return reg.creatureFor({
    cardType: o.cardType,
    domain: o.entity?.split('.')[0],
    deviceClass: str(attrs?.device_class),
    icon: str(attrs?.icon),
    entityId: o.entity,
  });
}

/** A head renderer over a registry. The app uses `renderEntityHead`; tests pass their own registry. */
export function createEntityHead(
  reg: HeadRegistry,
): (hass: HomeAssistant | undefined, o: EntityHeadOptions) => TemplateResult {
  return (hass, o) => {
    const size = o.size !== undefined && o.size > 0 && Number.isFinite(o.size) ? o.size : HEAD_SIZE;
    const stateObj = o.entity ? hass?.states[o.entity] : undefined;
    // A head with no entity to watch has nothing to be offline about.
    const mood = o.mood ?? (o.entity ? moodForState(stateObj?.state) : 'happy');
    const creature = pick(reg, o, stateObj?.attributes);
    const box = styleMap({ '--boberopia-head-size': `${size}px` });
    const inner = creature
      ? renderHead(creature, mood, size)
      : html`<span class="head-badge mood-${mood}"
          >${renderIcon(o.icon, Math.round((size * 4) / 7))}</span
        >`;
    return html`<span
      class="entity-head"
      data-creature=${creature?.id ?? nothing}
      data-pop=${popOnChange(mood)}
      style=${box}
      >${inner}</span
    >`;
  };
}

/**
 * A small card's head: a creature face in place of a Material icon, or the icon inside a
 * round brick badge when an explicit `icon` fits no creature. The entity's state sets the
 * mood (a missing entity is offline), and the head pops once when the mood changes.
 * List `headStyles` in the card's styles.
 */
export const renderEntityHead = createEntityHead({ creatureFor, all: allCreatures });

/** The head box, the round brick badge and the mood pop (180ms, once, only when motion is welcome). */
export const headStyles = css`
  .entity-head {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--boberopia-head-size, 28px);
    height: var(--boberopia-head-size, 28px);
  }
  .entity-head > svg {
    display: block;
  }
  .head-badge {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: ${unsafeCSS(v('cream'))};
    /* A card may tint the ring (a terminal icon_color); the creature art is never tinted. */
    border: 2px solid var(--boberopia-head-ring, ${unsafeCSS(v('outline'))});
    box-shadow: inset 0 -3px 0 rgba(90, 70, 54, 0.16);
    color: ${unsafeCSS(v('ink'))};
  }
  .head-badge ha-icon {
    display: inline-flex;
    --mdc-icon-size: var(--bober-icon-size);
    width: var(--bober-icon-size);
    height: var(--bober-icon-size);
  }
  .head-badge.mood-offline {
    background: ${unsafeCSS(v('beige'))};
    color: ${unsafeCSS(v('muted'))};
  }
  @media (prefers-reduced-motion: no-preference) {
    .entity-head[data-pop='a'] {
      animation: boberopia-head-pop-a 180ms ease-out;
    }
    .entity-head[data-pop='b'] {
      animation: boberopia-head-pop-b 180ms ease-out;
    }
    /* Two names for the same pop, so a mood change can restart it. */
    @keyframes boberopia-head-pop-a {
      from {
        transform: scale(0.9);
      }
      to {
        transform: scale(1);
      }
    }
    @keyframes boberopia-head-pop-b {
      from {
        transform: scale(0.9);
      }
      to {
        transform: scale(1);
      }
    }
  }
`;
