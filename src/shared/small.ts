import { css, type CSSResult, unsafeCSS } from 'lit';

import { moodForState } from '../creatures/mood';
import type { Mood } from '../creatures/types';
import { type PaletteToken, v } from './palette';
import { mapTerminalColor } from './terminal-map';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The `creature` override of a small card's config, when it is a non-empty string. */
export function creatureOption(config: object): string | undefined {
  const x = (config as { creature?: unknown }).creature;
  return typeof x === 'string' && x !== '' ? x : undefined;
}

/** True when a configured entity is missing or unavailable: there is nothing to talk to. */
export const isDead = (entity: string | undefined, state: string | undefined): boolean =>
  !!entity && (state === undefined || state === 'unavailable');

/**
 * The head's mood on a command card (action, button): offline when its entity is missing or
 * unavailable, happy with no entity or an `unknown` state (a button entity that was never
 * pressed is ready, not broken), else the state's mood (on is happy, off asleep).
 */
export function commandMood(entity: string | undefined, state: string | undefined): Mood {
  if (!entity) return 'happy';
  if (isDead(entity, state)) return 'offline';
  return state === 'unknown' ? 'happy' : moodForState(state);
}

/**
 * The accent of a small card from a config colour (`icon_color`), mapped from the terminal
 * palette: it tints the name and the ring of an icon badge, never the creature art. The keys
 * are custom properties, bound through `styleMap` on `ha-card` (the core's `cardStyle()`);
 * no colour means no keys, so `ha-card` keeps no `style` attribute.
 */
export function accentStyle(color: string | undefined): Record<string, string> {
  const mapped = mapTerminalColor(color?.trim() || undefined);
  return mapped ? { '--boberopia-accent': mapped, '--boberopia-head-ring': mapped } : {};
}

/**
 * The shared sheet of the small cards (tile, action, button, restart button): no headroom
 * above the card (a small card has a head inside it, never a peeking resident), the name in
 * the accent colour, and a visually hidden text for screen readers.
 */
export const smallCardStyles = css`
  :host {
    padding-top: 0;
  }
  .small-name {
    min-width: 0;
    font-weight: 700;
    color: var(--boberopia-accent, inherit);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;

/**
 * A whole card as a brick button: `ha-card` carries the `brick-btn` class, so it takes the
 * brick's outline, radius and 4px shadow, and squashes when pressed (translateY 4px, shadow
 * gone). It squashes only when the card has an action (the core's `hold` class).
 */
export const brickCardStyles = css`
  ha-card.brick-btn {
    display: grid;
    width: 100%;
    min-height: 44px;
    padding: 6px 10px;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.25;
    text-align: start;
    justify-content: stretch;
    cursor: default;
  }
  ha-card.brick-btn.hold {
    cursor: pointer;
  }
  ha-card.brick-btn:not(.hold):active {
    transform: none;
    box-shadow: 0 4px 0 ${c('outline')};
  }
  /* Unavailable: dusty beige and muted, like a switchboard brick. */
  ha-card.brick-btn.dead {
    background: ${c('beige')};
    color: ${c('muted')};
  }
`;
