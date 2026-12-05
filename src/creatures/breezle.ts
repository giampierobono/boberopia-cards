import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, OUTLINE, sparkle, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Breezle (#003), the fresh-air creature: a round mint body with a two-leaf sprout on
 * top and a round air grille on its tummy. Clean air makes it sparkle; while it works,
 * soft breeze lines swirl past; when the air is bad grey puffs drift around it.
 */

const BODY = '#9ED9B8';
const GRILLE = '#5FAE86';
const LEAF = '#7FC77F';
const LEAF_LIGHT = '#B8E6A8';
const FOOT = '#7DBF9C';
const BREEZE = '#7FC2A8';
const PUFF = '#D2CCC5';

interface Colours {
  readonly body: string;
  readonly grille: string;
  readonly leaf: string;
  readonly leafLight: string;
  readonly foot: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, grille: GREY_DARK, leaf: GREY_DARK, leafLight: GREY, foot: GREY_DARK }
    : { body: BODY, grille: GRILLE, leaf: LEAF, leafLight: LEAF_LIGHT, foot: FOOT };

/** The two-leaf sprout, rooted at (x, y), scale k, outline w. */
const sprout = (c: Colours, x: number, y: number, k: number, w: number): SVGTemplateResult =>
  svg`<g transform="translate(${x} ${y}) scale(${k})">
    <g class="breezle-sprout">
    <path d="M0 0 C-2 -8 3 -15 12 -15 C11 -6 6 -1 0 0 Z" fill=${c.leaf} stroke=${OUTLINE}
      stroke-width=${w / k} stroke-linejoin="round"></path>
    <path d="M0 0 C-5 -6 -12 -6 -15 -1 C-9 2 -4 2 0 0 Z" fill=${c.leafLight} stroke=${OUTLINE}
      stroke-width=${w / k} stroke-linejoin="round"></path>
    </g>
  </g>`;

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${mood === 'worried' ? svg`<circle cx="14" cy="34" r="6" fill=${PUFF}></circle><circle cx="20" cy="27" r="4.5" fill=${PUFF}></circle><circle cx="82" cy="44" r="5.5" fill=${PUFF}></circle>` : nothing}
    ${mood === 'busy' ? svg`${stroke('M8 30 Q15 25 22 30', 2.5, BREEZE)}${stroke('M5 41 Q12 36 19 41', 2.5, BREEZE)}${stroke('M77 32 Q84 27 91 32', 2.5, BREEZE)}${stroke('M80 43 Q87 38 94 43', 2.5, BREEZE)}` : nothing}
    <ellipse class="creature-foot-a" cx="39" cy="62.5" rx="6" ry="4.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="57" cy="62.5" rx="6" ry="4.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></ellipse>
    ${mood === 'happy' ? svg`<path class="breezle-seed" opacity="0" d="M0 0 Q1 -7 9 -7 Q9 0 0 0 Z" fill=${c.foot} stroke=${OUTLINE} stroke-width="2"></path>` : nothing}
    ${sprout(c, 48, 18, 1, 2.5)}
    <circle cx="48" cy="40" r="22.5" fill=${c.body} stroke=${OUTLINE} stroke-width="3"></circle>
    ${mood === 'offline' ? nothing : svg`<path d="M33 30 Q36 24 42 22" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.75"></path>`}
    <circle cx="48" cy="53" r="6.5" fill="none" stroke=${c.grille} stroke-width="2.2"></circle>
    <circle cx="48" cy="53" r="2.6" fill="none" stroke=${c.grille} stroke-width="2.2"></circle>
    ${face(mood, { x: 48, y: 36, k: 0.85, lw: 2.5 }, { dx: 9, my: 7, cheekDx: 15.5, busy: 'joy', smile: 'line' })}
    ${mood === 'happy' ? svg`${sparkle(16, 30, 6, 1.5)}${sparkle(81, 22, 4.5, 1.5)}` : nothing}
    ${mood === 'asleep' ? svg`${zee(74, 12, 7, 2.5)}${zee(84, 3, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(75, 18, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${sprout(c, 16, 7.5, 0.5, 1.5)}
    <circle cx="16" cy="18.5" r="12.5" fill=${c.body} stroke=${OUTLINE} stroke-width="2"></circle>
    <circle cx="16" cy="27" r="2.4" fill="none" stroke=${c.grille} stroke-width="1.4"></circle>
    ${face(mood, { x: 16, y: 17, k: 0.58, lw: 1.7 }, { dx: 9, my: 6.5, cheekDx: 15, busy: 'joy', smile: 'line' })}
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29, 3, 6.5, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['purifier', 'purify', 'fan', 'air'],
  cardTypes: ['fan'],
  domains: ['fan', 'air_quality'],
  deviceClasses: ['aqi', 'pm1', 'pm25', 'pm10', 'volatile_organic_compounds'],
  icons: ['air-purifier', 'air-filter', 'fan', 'weather-windy', 'windsock', 'leaf'],
};

/** The filter life, in percent, below which Breezle asks for a new filter. */
const FILTER_LOW = 10;

/** A finite number from a number or a numeric string, else NaN. */
const num = (x: unknown): number =>
  typeof x === 'number' ? x : typeof x === 'string' && x.trim() !== '' ? Number(x) : NaN;

export const breezle: Creature = {
  id: 'breezle',
  dexNo: 3,
  name: 'Breezle',
  tag: 'LEAF',
  blurb: 'Keeps the air fresh and the leaves happy',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
  say: ({ state, attrs, name }) =>
    num(attrs?.filter_life) < FILTER_LOW || state?.toLowerCase().includes('filter')
      ? `${name}: time for a new filter`
      : null,
};

registerCreature(breezle);
