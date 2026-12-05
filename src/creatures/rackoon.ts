import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Rackoon (#011), the server creature: a slate-blue bandit with round ears, a dark mask
 * with bright eye rings and a ringed tail. Its tummy is a little rack of three drive bays
 * whose lights show how it feels: green when fine, amber while busy, coral when worried,
 * and dark while it sleeps.
 */

const FUR = '#A9B6CA';
const MASK = '#5E6B82';
const MUZZLE = '#E6ECF4';
const EAR_IN = '#F2B8C6';
const RACK = '#56627A';
const BAY = '#76839B';
const RING = '#6E7B93';

interface Colours {
  readonly fur: string;
  readonly mask: string;
  readonly muzzle: string;
  readonly earIn: string;
  readonly rack: string;
  readonly bay: string;
  readonly ring: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? {
        fur: GREY,
        mask: GREY_DARK,
        muzzle: GREY,
        earIn: GREY_DARK,
        rack: GREY_DARK,
        bay: GREY,
        ring: GREY_DARK,
      }
    : { fur: FUR, mask: MASK, muzzle: MUZZLE, earIn: EAR_IN, rack: RACK, bay: BAY, ring: RING };

/** The drive bay light colour for a mood, or null when the lights are off. */
const ledColour = (mood: Mood): string | null => {
  switch (mood) {
    case 'happy':
      return '#7FC77F';
    case 'busy':
      return '#F2C94C';
    case 'worried':
      return '#E8655A';
    default:
      return null;
  }
};

/** The mask band and the eye rings for a face centred on x with the eye line y. */
const mask = (c: Colours, x: number, y: number, k: number, w: number): SVGTemplateResult => {
  const dx = 8.5 * k;
  return svg`<path d="M${n(x - 19 * k)} ${n(y - 1 * k)} Q${n(x - 12 * k)} ${n(y - 8 * k)} ${n(x)} ${n(y - 3 * k)}
      Q${n(x + 12 * k)} ${n(y - 8 * k)} ${n(x + 19 * k)} ${n(y - 1 * k)} Q${n(x + 14 * k)} ${n(y + 7 * k)} ${n(x)} ${n(y + 3 * k)}
      Q${n(x - 14 * k)} ${n(y + 7 * k)} ${n(x - 19 * k)} ${n(y - 1 * k)} Z"
      fill=${c.mask} stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>
    ${[-dx, dx].map(
      (s) => svg`<circle cx=${n(x + s)} cy=${n(y)} r=${n(5.2 * k)} fill="#FFFFFF"></circle>`,
    )}`;
};

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const led = ledColour(mood);
  const bays = [41, 48, 55].map(
    (y, i) =>
      svg`<g class="rackoon-bay"><rect x="38" y=${y} width="20" height="5" rx="1.5" fill=${c.bay}></rect>
      <circle class="rackoon-led" cx="54.5" cy=${y + 2.5} r="1.5"
        fill=${led && !(mood === 'busy' && i === 1) ? led : c.rack}></circle></g>`,
  );
  return svg`
    <g class="rackoon-tail">
    <path d="M64 56 C78 58 86 48 82 36" fill="none" stroke=${OUTLINE} stroke-width="11"
      stroke-linecap="round"></path>
    <path d="M64 56 C78 58 86 48 82 36" fill="none" stroke=${c.fur} stroke-width="6"
      stroke-linecap="round"></path>
    ${stroke('M71 52.5 L73 59 M78 49 L83 53 M80 41 L86 41', 3, c.ring)}
    </g>
    <rect class="creature-foot-a" x="33" y="59" width="11" height="8" rx="4" fill=${c.mask}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="52" y="59" width="11" height="8" rx="4" fill=${c.mask}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect x="30" y="30" width="36" height="33" rx="11" fill=${c.fur} stroke=${OUTLINE}
      stroke-width="3"></rect>
    <rect x="35" y="38" width="26" height="22" rx="4" fill=${c.rack} stroke=${OUTLINE}
      stroke-width="2.5"></rect>
    <g class="rackoon-trays">${bays}</g>
    <circle cx="31" cy="11" r="7" fill=${c.fur} stroke=${OUTLINE} stroke-width="3"></circle>
    <circle cx="65" cy="11" r="7" fill=${c.fur} stroke=${OUTLINE} stroke-width="3"></circle>
    <circle cx="31" cy="11" r="3.5" fill=${c.earIn}></circle>
    <circle cx="65" cy="11" r="3.5" fill=${c.earIn}></circle>
    <ellipse cx="48" cy="23" rx="22" ry="15" fill=${c.fur} stroke=${OUTLINE} stroke-width="3"></ellipse>
    ${mask(c, 48, 21, 1, 2)}
    <ellipse cx="48" cy="30" rx="7" ry="4.5" fill=${c.muzzle}></ellipse>
    <ellipse cx="48" cy="27" rx="2.2" ry="1.6" fill=${OUTLINE}></ellipse>
    ${face(mood, { x: 48, y: 21, k: 0.78, lw: 2.3 }, { dx: 11, my: 11.5, cheekDx: 21, busy: 'focus', smile: 'line' })}
    ${mood === 'busy' ? stroke('M20 40 L14 40 M21 46 L13 46 M20 52 L14 52', 2.2, '#F2C94C') : nothing}
    ${mood === 'asleep' ? svg`${zee(72, 6, 7, 2.5)}${zee(82, -1, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(18, 14, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const led = ledColour(mood);
  return svg`
    <circle cx="6" cy="7" r="4.8" fill=${c.fur} stroke=${OUTLINE} stroke-width="1.8"></circle>
    <circle cx="26" cy="7" r="4.8" fill=${c.fur} stroke=${OUTLINE} stroke-width="1.8"></circle>
    <circle cx="6" cy="7" r="2.2" fill=${c.earIn}></circle>
    <circle cx="26" cy="7" r="2.2" fill=${c.earIn}></circle>
    <ellipse cx="16" cy="18" rx="14.5" ry="12.5" fill=${c.fur} stroke=${OUTLINE} stroke-width="2"></ellipse>
    ${mask(c, 16, 16, 0.72, 1.4)}
    <ellipse cx="16" cy="24" rx="5" ry="3.4" fill=${c.muzzle}></ellipse>
    <ellipse cx="16" cy="21.8" rx="1.6" ry="1.2" fill=${OUTLINE}></ellipse>
    ${face(mood, { x: 16, y: 16, k: 0.56, lw: 1.5 }, { dx: 11, my: 12, cheekDx: 21, busy: 'focus', smile: 'line' })}
    ${led ? svg`<circle cx="27.5" cy="27" r="2.3" fill=${led} stroke=${OUTLINE} stroke-width="1.2"></circle>` : nothing}
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(3, 16, 6, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['server', 'docker', 'container', 'containers', 'nas', 'cpu', 'disk', 'host'],
  cardTypes: ['docker-table'],
  icons: ['server', 'docker', 'database', 'harddisk', 'nas', 'cpu-64-bit', 'memory', 'console'],
};

export const rackoon: Creature = {
  id: 'rackoon',
  dexNo: 11,
  name: 'Rackoon',
  tag: 'STONE',
  blurb: 'Keeps every little box humming in its rack',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(rackoon);
