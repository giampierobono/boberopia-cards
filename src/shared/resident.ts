import { css, type CSSResult, html, type TemplateResult, unsafeCSS } from 'lit';

import { renderCreature } from '../creatures/render';
import type { Creature, Mood } from '../creatures/types';
import { BUSY_WALK, HAPPY_WALK, type Walk, walkKeyframes } from '../creatures/walk';
import { type PaletteToken, v } from './palette';
import { renderBubble, renderIdentity } from './ui';

/*
 * A device card's resident: the creature that peeks over the card's top edge, walks
 * along it when the device is happy or busy, and says something in a speech bubble on
 * events. Any creature that follows the art contract's hook classes (`creature-eyes`,
 * `creature-foot-a`, `creature-foot-b`) can live here.
 *
 * A card lists `residentStyles` after the base sheets (bubbleStyles and creatureStyles
 * included) and renders `renderResident(...)` first in its body, on every update.
 */

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** How far the resident peeks over the card's top edge, in px: the host's top padding. */
export const RESIDENT_TOP_PADDING = 54;

/** The resident's drawing size. */
const CREATURE_W = 96;
const CREATURE_H = (CREATURE_W * 3) / 4;

/** The moods in which a resident walks, and how. */
const WALKS: Partial<Record<Mood, Walk>> = { happy: HAPPY_WALK, busy: BUSY_WALK };

/** Whether a resident walks in this mood (when its card enables walking): happy and busy. */
export const walks = (mood: Mood): boolean => WALKS[mood] !== undefined;

/** The animation rules of one walk (they sit inside a no-preference block). */
function walkRules(w: Walk): CSSResult {
  const run = (kind: string): CSSResult =>
    unsafeCSS(`boberopia-${kind}-${w.name} ${w.seconds}s ease-in-out infinite`);
  return css`
    .peek.walk-${unsafeCSS(w.name)} .peek-walker {
      animation: ${run('walk')};
    }
    .peek.walk-${unsafeCSS(w.name)} .peek-facing {
      animation: ${run('face')};
    }
    .peek.walk-${unsafeCSS(w.name)} .creature-foot-a {
      animation: ${run('feet-a')};
    }
    .peek.walk-${unsafeCSS(w.name)} .creature-foot-b {
      animation: ${run('feet-b')};
    }
  `;
}

/** The resident's track, walker, bubble and motion. */
export const residentStyles = css`
  /* The resident peeks over the card's top edge; its highest point (the sleepy "z")
     stays inside the host box, even with the 2px idle bob. */
  :host {
    padding-top: ${RESIDENT_TOP_PADDING}px;
  }
  /*
   * The peek is a track across the card's top. The walker box is the track minus the
   * creature, so translateX(100%) of its own width is the whole travel: 100% parks the
   * resident at the right end (where it rests when it does not walk, and under reduced
   * motion), 0% is the left end.
   */
  .peek {
    position: absolute;
    top: -${RESIDENT_TOP_PADDING}px;
    left: 16px;
    right: 16px;
    height: ${CREATURE_H}px;
    z-index: 2;
    pointer-events: none;
    /* The walker box spills right while parked (translateX(100%)); clip it sideways only,
       so the z's, the bob and the bubble still rise above the card. */
    overflow-x: clip;
  }
  .peek-walker {
    width: calc(100% - ${CREATURE_W}px);
    height: 100%;
    transform: translateX(100%);
  }
  .peek-facing {
    width: ${CREATURE_W}px;
  }
  .peek .creature {
    display: block;
    pointer-events: none;
  }
  .peek .creature-foot-a,
  .peek .creature-foot-b,
  .peek .creature-eyes {
    transform-box: fill-box;
    transform-origin: center;
  }
  .peek .creature.mood-asleep {
    transform-origin: 50% 82%;
  }
  /*
   * The one speech bubble sits on the card's top edge, left of the resident's face. The
   * status region inside is the bubble row (bubbleStyles); this box only places it.
   */
  .peek-bubble {
    position: absolute;
    right: ${CREATURE_W + 16 + 2}px;
    bottom: calc(100% - 14px);
    left: 8px;
    display: block;
    z-index: 2;
    pointer-events: none;
  }
  .peek-bubble .bubble {
    max-width: 100%;
    padding: 6px 10px;
    font-size: 13px;
    line-height: 1.3;
    transform-origin: right bottom;
    box-shadow: 0 3px 0 ${c('outline')};
  }
  .peek-bubble .bubble::before {
    left: auto;
    right: -11px;
    top: auto;
    bottom: 9px;
    transform: rotate(-135deg);
  }

  /*
   * The resident walks only when motion is welcome: slowly when happy, briskly when busy,
   * stepping its feet and blinking now and then. Asleep it breathes where it is parked.
   */
  @media (prefers-reduced-motion: no-preference) {
    ${walkRules(HAPPY_WALK)}
    ${walkRules(BUSY_WALK)}
    .peek.walking .creature-eyes {
      animation: boberopia-blink 4.6s ease-in-out infinite;
    }
    .peek .creature.mood-asleep {
      animation: boberopia-breathe 4s ease-in-out infinite;
    }
    ${unsafeCSS(walkKeyframes(HAPPY_WALK))}
    ${unsafeCSS(walkKeyframes(BUSY_WALK))}
    @keyframes boberopia-blink {
      0%,
      94% {
        transform: scaleY(1);
      }
      95.3% {
        transform: scaleY(0.1);
      }
      96.6%,
      100% {
        transform: scaleY(1);
      }
    }
    @keyframes boberopia-breathe {
      0%,
      100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.03);
      }
    }
  }
`;

/**
 * The resident: the creature on its track over the card's top edge, then the speech
 * bubble's status region. Render it on every update, with `bubble: null` when there is
 * nothing to say, so the status node stays the same.
 *
 * - `pose` goes to the creature's body (e.g. Rollipede's `unroll`);
 * - `walk` lets it walk when the mood walks (see `walks`); otherwise it stays parked;
 * - `label` names the drawing for assistive tech (the creature's name by default).
 */
export function renderResident(
  c: Creature,
  mood: Mood,
  opts: {
    pose?: Record<string, number>;
    walk?: boolean;
    bubble: string | null;
    label?: string;
    subtitle?: string;
  },
): TemplateResult {
  const walk = opts.walk ? WALKS[mood] : undefined;
  return html`<div class="peek${walk ? ` walking walk-${walk.name}` : ''}">
      <div class="peek-walker">
        <div class="peek-facing">
          ${renderCreature(c, mood, {
            size: CREATURE_W,
            pose: opts.pose,
            idle: true,
            label: opts.label ?? c.name,
          })}
        </div>
      </div>
    </div>
    <div class="peek-bubble">${renderBubble(opts.bubble)}</div>
    ${renderIdentity({ ...c, subtitle: opts.subtitle })}`;
}
