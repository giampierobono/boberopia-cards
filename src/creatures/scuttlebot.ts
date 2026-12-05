import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, INK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Scuttlebot (#006), the floor-sweeping creature: a wide, flat butter-yellow disc with a
 * low cream dome for a head, a small square sensor puck on top, two star-shaped side
 * brushes and two little wheels. It leaves a trail of gathered dust while it cleans, and naps on a mint dock.
 */

const BASE = '#FFE08A';
const DOME = '#FFF2C2';
const BUMPER = '#E9C85A';
const LIGHT = '#FF9E8A';
const PUCK = '#A9B8CC';
const DOCK = '#9ED9B8';
const DUST = '#D9CFC4';

interface Colours {
  readonly base: string;
  readonly dome: string;
  readonly bumper: string;
  readonly light: string;
  readonly puck: string;
  readonly slit: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { base: GREY, dome: GREY, bumper: GREY_DARK, light: GREY_DARK, puck: GREY_DARK, slit: GREY }
    : { base: BASE, dome: DOME, bumper: BUMPER, light: LIGHT, puck: PUCK, slit: INK };

/** A star-shaped side brush of six bristles centred on (x, y), radius r. */
function brush(c: Colours, x: number, y: number, r: number, w: number): SVGTemplateResult {
  const d = [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `M${x} ${y} L${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}`;
    })
    .join(' ');
  return svg`${stroke(d, w, OUTLINE)}<circle cx=${x} cy=${y} r=${n(r * 0.32)} fill=${c.light}
    stroke=${OUTLINE} stroke-width=${n(w * 0.7)}></circle>`;
}

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${mood === 'asleep' ? svg`<rect x="8" y="63" width="80" height="7" rx="3.5" fill=${DOCK} stroke=${OUTLINE} stroke-width="2.5"></rect>` : nothing}
    ${
      mood === 'busy'
        ? svg`<g class="scuttlebot-dust" fill=${DUST}>
        <circle cx="4" cy="50" r="2.5"></circle>
        <circle cx="9" cy="45" r="3.2"></circle>
        <circle cx="4" cy="40" r="2"></circle>
      </g>`
        : nothing
    }
    ${
      mood === 'happy'
        ? svg`<g class="scuttlebot-crumb" opacity="0" fill="#C99456" stroke=${OUTLINE} stroke-width="1.7">
      <path d="M2 62 l4 -5 5 3 -2 5 Z"></path><circle cx="3" cy="68" r="1.8"></circle></g>`
        : nothing
    }
    <rect class="creature-foot-a" x="28" y="56" width="10" height="9" rx="4.5" fill=${OUTLINE}></rect>
    <rect class="creature-foot-b" x="58" y="56" width="10" height="9" rx="4.5" fill=${OUTLINE}></rect>
    <ellipse cx="48" cy="50" rx="37" ry="11.5" fill=${c.base} stroke=${OUTLINE} stroke-width="3"></ellipse>
    ${stroke('M15 53 Q48 66 81 53', 2.5, c.bumper)}
    <g class="scuttlebot-brush">${brush(c, 19, 60, 7.5, 2.2)}</g>
    <g class="scuttlebot-brush">${brush(c, 77, 60, 7.5, 2.2)}</g>
    <rect x="40" y="27" width="16" height="9" rx="3" fill=${c.puck} stroke=${OUTLINE}
      stroke-width="2.5"></rect>
    <rect x="43" y="30.2" width="10" height="2.4" rx="1.2" fill=${c.slit}></rect>
    <path d="M21 49 C21 31 75 31 75 49 Z" fill=${c.dome} stroke=${OUTLINE} stroke-width="3"
      stroke-linejoin="round"></path>
    ${mood === 'offline' ? nothing : svg`<path d="M28 43 Q31 38.5 37 37" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"></path>`}
    ${face(mood, { x: 48, y: 41.5, k: 0.72, lw: 2.4 }, { dx: 10, my: 6, cheekDx: 19, busy: 'focus' })}
    ${mood === 'busy' ? stroke('M86 34 L93 34 M88 40 L95 40', 2.5, OUTLINE) : nothing}
    ${mood === 'asleep' ? svg`${zee(72, 14, 7, 2.5)}${zee(82, 5, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(80, 18, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <ellipse cx="16" cy="24" rx="14.5" ry="6" fill=${c.base} stroke=${OUTLINE} stroke-width="2"></ellipse>
    <rect x="11.5" y="8.5" width="9" height="6" rx="1.8" fill=${c.puck} stroke=${OUTLINE}
      stroke-width="1.6"></rect>
    <path d="M3.5 23.5 C3.5 11.5 28.5 11.5 28.5 23.5 Z" fill=${c.dome} stroke=${OUTLINE}
      stroke-width="2" stroke-linejoin="round"></path>
    ${brush(c, 5, 28, 3.6, 1.3)}${brush(c, 27, 28, 3.6, 1.3)}
    ${face(mood, { x: 16, y: 18, k: 0.52, lw: 1.6 }, { dx: 11, my: 6.5, cheekDx: 19, busy: 'focus' })}
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 5, 6.5, 1.2) : nothing}
  `;
}

/** The vacuum states in which the robot needs a hand (the core's `error` status). */
const STUCK_STATES = new Set(['error', 'problem']);

const RULES: MatchRules = {
  cardTypes: ['vacuum'],
  domains: ['vacuum', 'lawn_mower'],
  icons: ['robot-vacuum', 'robot-mower', 'robot', 'vacuum', 'broom'],
};

export const scuttlebot: Creature = {
  id: 'scuttlebot',
  dexNo: 6,
  name: 'Scuttlebot',
  tag: 'STONE',
  blurb: 'Collects every crumb it can find',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
  say: ({ state, name }) =>
    state !== undefined && STUCK_STATES.has(state) ? `${name}: I'm stuck, can you help?` : null,
};

registerCreature(scuttlebot);
