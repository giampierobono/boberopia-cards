import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { Directive, directive } from 'lit/directive.js';

import { renderCreature } from '../creatures/render';
import type { Creature, Mood } from '../creatures/types';
import { BUSY_WALK, HAPPY_WALK, type Walk, walkKeyframes } from '../creatures/walk';
import { creatureIdleMotionStyles } from './creature-idle-motion';
import { electricMotionStyles } from './electric-motion';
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

const awake = (mood: Mood): boolean => mood === 'happy' || mood === 'busy';

class ResidentReaction extends Directive {
  private previous?: { id: string; mood: Mood; active?: readonly string[]; cue?: string };
  private variant: 'a' | 'b' = 'b';
  private visible = false;

  render(
    id: string,
    mood: Mood,
    active?: readonly string[],
    cue?: string,
  ): 'a' | 'b' | typeof nothing {
    const before = this.previous;
    this.previous = { id, mood, active, cue };
    const changedCue = cue !== undefined && before?.cue !== cue;
    if (before?.id !== id || (!awake(mood) && !(mood === 'worried' && cue !== undefined))) {
      this.visible = false;
    } else if (
      changedCue ||
      active?.some((entity) => !before.active?.includes(entity)) ||
      (awake(mood) && active === undefined && before.mood !== mood)
    ) {
      this.variant = this.variant === 'a' ? 'b' : 'a';
      this.visible = true;
    }
    return this.visible ? this.variant : nothing;
  }
}

const react = directive(ResidentReaction);

const reactionFrames = (variant: 'a' | 'b'): CSSResult => {
  const name = unsafeCSS(`boberopia-react-${variant}`);
  return css`
    .peek[data-reaction=${unsafeCSS(variant)}] .react-part {
      animation: ${name} 480ms ease-out;
    }
    @keyframes ${name} {
      0%,
      100% {
        transform: none;
      }
      35% {
        transform: var(--boberopia-react-transform, none);
      }
      70% {
        transform: var(--boberopia-react-settle, none);
        opacity: var(--boberopia-react-opacity, 1);
      }
    }
  `;
};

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
    .peek .hootle-reaction {
      transform-box: fill-box;
      transform-origin: center bottom;
      --boberopia-react-transform: rotate(-12deg);
      --boberopia-react-settle: rotate(5deg);
    }
    .peek .fryble-steam {
      animation: fryble-puff 1.65s ease-out infinite;
    }
    @keyframes fryble-puff {
      0% {
        opacity: 0.25;
        transform: translateY(3px);
      }
      34% {
        opacity: 1;
      }
      76%,
      100% {
        opacity: 0;
        transform: translateY(-3px);
      }
    }
    .peek .scuttlebot-dust > circle {
      animation: scuttlebot-sweep 950ms ease-out infinite;
    }
    .peek .scuttlebot-dust > circle:nth-child(2) {
      animation-delay: -220ms;
    }
    .peek .scuttlebot-dust > circle:nth-child(3) {
      animation-delay: -520ms;
    }
    .peek .dampling-drops > g {
      animation: dampling-drip 1.35s ease-in infinite;
    }
    .peek .dampling-drops > g:nth-child(2) {
      animation-delay: -450ms;
    }
    .peek .dampling-drops > g:nth-child(3) {
      animation-delay: -900ms;
    }
    .peek .wiffle-signal > path {
      animation: wiffle-wave 1.85s ease-out infinite;
    }
    .peek .wiffle-signal > path:nth-child(2) {
      animation-delay: 200ms;
    }
    .peek .peeplet-needle {
      transition: transform 230ms ease-out;
    }
    @keyframes scuttlebot-sweep {
      0% {
        opacity: 0.8;
        transform: translate(3px, 2px);
      }
      75%,
      100% {
        opacity: 0;
        transform: translate(-6px, -4px);
      }
    }
    @keyframes dampling-drip {
      0% {
        opacity: 0;
        transform: translateY(-5px);
      }
      25% {
        opacity: 1;
      }
      70%,
      100% {
        opacity: 0;
        transform: translateY(9px);
      }
    }
    @keyframes wiffle-wave {
      0%,
      100% {
        opacity: 0.2;
        transform: translateY(1px);
      }
      24% {
        opacity: 1;
      }
      64% {
        opacity: 0.42;
        transform: translateY(-2px);
      }
    }
    ${reactionFrames('a')}
    ${reactionFrames('b')}
    .peek .creature.idle:not(.mood-worried) .creature-eyes,
    .peek.walking .creature-eyes {
      animation: boberopia-blink 4.6s ease-in-out infinite;
    }
    .peek .creature.mood-asleep {
      animation: boberopia-breathe 4s ease-in-out infinite;
    }
    .peek .creature.mood-busy {
      animation: boberopia-work 850ms ease-in-out infinite;
    }
    .peek .creature.mood-worried {
      animation: boberopia-tremble 3.4s ease-in-out infinite;
    }
    .peek .creature.mood-offline {
      animation: boberopia-fade 4.8s ease-in-out infinite;
    }
    .peek .mood-asleep .creature-zee {
      animation: boberopia-sleep-zee 2.4s ease-out infinite;
    }
    .peek .mood-asleep .creature-zee + .creature-zee {
      animation-delay: -1.2s;
    }
    .peek .quillow-quill {
      --boberopia-react-transform: translate(-8px, -2px) rotate(-7deg);
      --boberopia-react-settle: translate(-3px, 1px);
      --boberopia-react-opacity: 1;
      transform-box: fill-box;
      transform-origin: center bottom;
    }
    .peek .thermole-probe {
      --boberopia-react-transform: translateY(-4px) rotate(-10deg);
      --boberopia-react-settle: translateY(-1px);
      transform-box: fill-box;
      transform-origin: left bottom;
    }
    .peek .thermole-heat {
      animation: thermole-rise 1.8s ease-out infinite;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-tail {
      transform-box: view-box;
      transform-origin: 64px 56px;
      animation: rackoon-wag 2.8s ease-in-out infinite;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-led {
      animation: rackoon-probe 1.8s ease-in-out infinite;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-bay:nth-child(2) .rackoon-led {
      animation-delay: -600ms;
    }
    .peek :is(.mood-happy, .mood-busy) .rackoon-bay:nth-child(3) .rackoon-led {
      animation-delay: -1.2s;
    }
    .peek .mood-busy .tockle-bell {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: tockle-tick 1s ease-in-out infinite;
    }
    .peek .mood-busy .tockle-bell + .tockle-bell {
      animation-delay: -500ms;
    }
    @keyframes boberopia-work {
      0%,
      100% {
        transform: translateY(0);
      }
      46% {
        transform: translateY(-3px);
      }
    }
    @keyframes boberopia-tremble {
      0%,
      72%,
      92%,
      100% {
        transform: translateX(0);
      }
      77%,
      86% {
        transform: translateX(-1.5px);
      }
      81% {
        transform: translateX(1.5px);
      }
    }
    @keyframes boberopia-fade {
      0%,
      54%,
      100% {
        opacity: 1;
      }
      75% {
        opacity: 0.72;
      }
    }
    @keyframes boberopia-sleep-zee {
      0% {
        opacity: 0;
        transform: translateY(4px) scale(0.82);
      }
      32% {
        opacity: 1;
      }
      86%,
      100% {
        opacity: 0;
        transform: translateY(-4px) scale(1.08);
      }
    }
    .peek .creature-zee {
      transform-box: fill-box;
      transform-origin: center bottom;
    }
    @keyframes thermole-rise {
      0% {
        opacity: 0.3;
        transform: translateY(3px);
      }
      35% {
        opacity: 0.95;
      }
      88%,
      100% {
        opacity: 0;
        transform: translateY(-4px);
      }
    }
    @keyframes rackoon-wag {
      0%,
      68%,
      100% {
        transform: rotate(0);
      }
      78% {
        transform: rotate(-12deg);
      }
      88% {
        transform: rotate(8deg);
      }
    }
    @keyframes rackoon-probe {
      0%,
      56%,
      100% {
        opacity: 0.65;
      }
      32% {
        opacity: 1;
      }
    }
    @keyframes tockle-tick {
      0%,
      42%,
      100% {
        transform: rotate(0);
      }
      15% {
        transform: rotate(-14deg);
      }
      28% {
        transform: rotate(8deg);
      }
    }

    .peek .mood-busy .breezle-sprout {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: breezle-rustle 1.8s ease-in-out infinite;
    }
    .peek .mood-happy .hootle-tilt,
    .peek .mood-busy .hootle-tilt {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: hootle-look 7s ease-in-out infinite;
    }
    @keyframes breezle-rustle {
      0%,
      100% {
        transform: rotate(-8deg);
      }
      50% {
        transform: rotate(12deg);
      }
    }
    @keyframes hootle-look {
      0%,
      72%,
      100% {
        transform: rotate(0);
      }
      80%,
      89% {
        transform: rotate(9deg);
      }
    }
    ${creatureIdleMotionStyles}
    ${electricMotionStyles}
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
 * - `subtitle` adds context below the creature identity when the card uses it as its heading.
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
    active?: readonly string[];
    cue?: string;
  },
): TemplateResult {
  const walk = opts.walk ? WALKS[mood] : undefined;
  const drawing = renderCreature(c, mood, {
    size: CREATURE_W,
    pose: opts.pose,
    idle: true,
    label: opts.label ?? c.name,
  });
  return html`<div
      class="peek${walk ? ` walking walk-${walk.name}` : ''}"
      data-creature=${c.id}
      data-reaction=${react(c.id, mood, opts.active, opts.cue)}
    >
      <div class="peek-walker">
        <div class="peek-facing">${drawing}</div>
      </div>
    </div>
    <div class="peek-bubble">${renderBubble(opts.bubble)}</div>
    ${renderIdentity({ ...c, subtitle: opts.subtitle })}`;
}
