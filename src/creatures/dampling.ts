import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, n, OUTLINE, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Dampling (#002), the damp-drinking creature: a tall sky-blue body under a little cloud
 * of three puffs, with a window in its tummy that shows how full its tank is. The tank
 * follows `pose.tank` (0 empty, 1 full); without it the tank is low, and full when
 * worried. It sweats when the tank is full and sips stray drops while it works.
 */

const BODY = '#A9D8F2';
const CLOUD = '#E4F3FC';
const WATER = '#5DB7E8';
const FOOT = '#7FBEE3';

interface Colours {
  readonly body: string;
  readonly cloud: string;
  readonly water: string;
  readonly foot: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, cloud: GREY, water: GREY_DARK, foot: GREY_DARK }
    : { body: BODY, cloud: CLOUD, water: WATER, foot: FOOT };

/** The tank level 0..1: `pose.tank` when given, else full when worried and low otherwise. */
function level(mood: Mood, pose?: Record<string, number>): number {
  const t = pose?.tank;
  if (t !== undefined && !Number.isNaN(t)) return Math.min(1, Math.max(0, t));
  return mood === 'worried' ? 1 : 0.3;
}

/** A small water drop with its tip at (x, y), height h. */
const drop = (x: number, y: number, h: number, w: number, fill: string): SVGTemplateResult =>
  svg`<path d="M${n(x)} ${n(y)} q${n(h * 0.45)} ${n(h * 0.6)} 0 ${n(h)} q${n(-h * 0.45)} ${n(-h * 0.4)} 0 ${n(-h)} Z"
    fill=${fill} stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>`;

function body(mood: Mood, pose?: Record<string, number>): SVGTemplateResult {
  const c = colours(mood);
  const h = n(14 * level(mood, pose));
  return svg`
    <rect class="creature-foot-a" x="35" y="59" width="10" height="8" rx="4" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="59" width="10" height="8" rx="4" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    ${mood === 'happy' ? svg`<g class="dampling-sip" opacity="0">${drop(16, 40, 10, 2, c.water)}</g>` : nothing}
    <g class="dampling-cloud">
    <circle cx="37" cy="17" r="8.5" fill=${c.cloud} stroke=${OUTLINE} stroke-width="3"></circle>
    <circle cx="49" cy="12" r="10.5" fill=${c.cloud} stroke=${OUTLINE} stroke-width="3"></circle>
    <circle cx="61" cy="18" r="7.5" fill=${c.cloud} stroke=${OUTLINE} stroke-width="3"></circle>
    </g>
    <rect x="29" y="18" width="38" height="45" rx="15" fill=${c.body} stroke=${OUTLINE}
      stroke-width="3"></rect>
    ${mood === 'offline' ? nothing : svg`<rect x="34" y="23" width="3" height="9" rx="1.5" fill="#FFFFFF" opacity="0.8"></rect>`}
    <rect x="37" y="42" width="22" height="17" rx="5" fill="#FFFFFF" stroke=${OUTLINE}
      stroke-width="2.5"></rect>
    ${h > 0 ? svg`<rect x="39.5" y=${n(57 - h)} width="17" height=${h} rx="2.5" fill=${c.water}></rect>` : nothing}
    ${face(mood, { x: 48, y: 30, k: 0.8, lw: 2.5 }, { dx: 9, my: 7.5, cheekDx: 14.5, busy: 'oh' })}
    ${
      mood === 'busy'
        ? svg`<g class="dampling-drops">
        <g>${drop(17, 34, 7, 1.5, c.water)}</g>
        <g>${drop(77, 40, 6, 1.5, c.water)}</g>
        <g>${drop(21, 48, 5, 1.5, c.water)}</g>
      </g>`
        : nothing
    }
    ${mood === 'asleep' ? svg`${zee(72, 8, 7, 2.5)}${zee(82, 0.5, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(75, 20, 13, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <circle cx="9.5" cy="8.5" r="5" fill=${c.cloud} stroke=${OUTLINE} stroke-width="1.8"></circle>
    <circle cx="16.5" cy="5.5" r="5.5" fill=${c.cloud} stroke=${OUTLINE} stroke-width="1.8"></circle>
    <circle cx="23" cy="9" r="4.5" fill=${c.cloud} stroke=${OUTLINE} stroke-width="1.8"></circle>
    <rect x="4" y="9" width="24" height="22" rx="8" fill=${c.body} stroke=${OUTLINE}
      stroke-width="2"></rect>
    <rect x="11" y="25" width="10" height="4" rx="1.5" fill=${c.water}></rect>
    ${face(mood, { x: 16, y: 16.5, k: 0.6, lw: 1.7 }, { dx: 9, my: 6.5, cheekDx: 14, busy: 'oh' })}
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 10, 6.5, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['dehumid', 'dehumidifier', 'dryer', 'humid', 'humidifier', 'tank'],
  domains: ['humidifier'],
  deviceClasses: ['humidifier', 'dehumidifier', 'humidity', 'moisture'],
  icons: [
    'air-humidifier',
    'dehumidifier',
    'humidifier',
    'water-percent',
    'cup-water',
    'water-alert',
  ],
};

/** True for a full-tank flag: `true`, or the string `true` or `on` in any case. */
const tankFull = (x: unknown): boolean =>
  x === true || (typeof x === 'string' && ['true', 'on'].includes(x.trim().toLowerCase()));

export const dampling: Creature = {
  id: 'dampling',
  dexNo: 2,
  name: 'Dampling',
  tag: 'WATER',
  blurb: 'Drinks the damp out of the air',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
  say: ({ state, attrs, name }) =>
    tankFull(attrs?.tank_full) || state?.toLowerCase() === 'full'
      ? `${name}: my tank is full`
      : null,
};

registerCreature(dampling);
