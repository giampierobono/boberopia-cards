import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Scuttlebot (#006), the floor-sweeping creature: a wide butter-yellow disc with a cream
 * dome for a head, two short feelers with coral lights, side brushes and two little
 * wheels. It leaves a trail of gathered dust while it cleans, and naps on a mint dock.
 */

const BASE = '#FFE08A';
const DOME = '#FFF2C2';
const BUMPER = '#E9C85A';
const LIGHT = '#FF9E8A';
const DOCK = '#9ED9B8';
const DUST = '#D9CFC4';

interface Colours {
  readonly base: string;
  readonly dome: string;
  readonly bumper: string;
  readonly light: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { base: GREY, dome: GREY, bumper: GREY_DARK, light: GREY_DARK }
    : { base: BASE, dome: DOME, bumper: BUMPER, light: LIGHT };

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${mood === 'asleep' ? svg`<rect x="8" y="63" width="80" height="7" rx="3.5" fill=${DOCK} stroke=${OUTLINE} stroke-width="2.5"></rect>` : nothing}
    ${mood === 'busy' ? svg`<circle cx="4" cy="62" r="2.5" fill=${DUST}></circle><circle cx="9" cy="57" r="3.2" fill=${DUST}></circle><circle cx="5" cy="51" r="2" fill=${DUST}></circle>` : nothing}
    ${stroke('M40 29 L35 15 M56 29 L61 15', 2.5, OUTLINE)}
    <circle cx="35" cy="14" r="3.6" fill=${c.light} stroke=${OUTLINE} stroke-width="2"></circle>
    <circle cx="61" cy="14" r="3.6" fill=${c.light} stroke=${OUTLINE} stroke-width="2"></circle>
    ${stroke('M17 58 L10 64 M79 58 L86 64', 2.5, OUTLINE)}
    <rect class="creature-foot-a" x="26" y="57" width="10" height="9" rx="4.5" fill=${OUTLINE}></rect>
    <rect class="creature-foot-b" x="60" y="57" width="10" height="9" rx="4.5" fill=${OUTLINE}></rect>
    <ellipse cx="48" cy="50" rx="36" ry="11" fill=${c.base} stroke=${OUTLINE} stroke-width="3"></ellipse>
    ${stroke('M16 53 Q48 66 80 53', 2.5, c.bumper)}
    <path d="M24 49 C24 22 72 22 72 49 Z" fill=${c.dome} stroke=${OUTLINE} stroke-width="3"
      stroke-linejoin="round"></path>
    ${mood === 'offline' ? nothing : svg`<path d="M32 36 Q35 30 41 28" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"></path>`}
    ${face(mood, { x: 48, y: 37, k: 0.8, lw: 2.5 }, { dx: 9, my: 6.5, cheekDx: 15.5, busy: 'focus' })}
    ${mood === 'busy' ? stroke('M84 36 L92 36 M86 42 L94 42', 2.5, OUTLINE) : nothing}
    ${mood === 'asleep' ? svg`${zee(74, 14, 7, 2.5)}${zee(84, 5, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(78, 20, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${stroke('M12 12 L9.5 5 M20 12 L22.5 5', 1.6, OUTLINE)}
    <circle cx="9.5" cy="4.5" r="2.3" fill=${c.light} stroke=${OUTLINE} stroke-width="1.3"></circle>
    <circle cx="22.5" cy="4.5" r="2.3" fill=${c.light} stroke=${OUTLINE} stroke-width="1.3"></circle>
    <ellipse cx="16" cy="25" rx="14.5" ry="5.5" fill=${c.base} stroke=${OUTLINE} stroke-width="2"></ellipse>
    <path d="M4.5 25 C4.5 6 27.5 6 27.5 25 Z" fill=${c.dome} stroke=${OUTLINE} stroke-width="2"
      stroke-linejoin="round"></path>
    ${face(mood, { x: 16, y: 17, k: 0.58, lw: 1.7 }, { dx: 9, my: 6.5, cheekDx: 15, busy: 'focus' })}
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 6, 6.5, 1.2) : nothing}
  `;
}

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
};

registerCreature(scuttlebot);
