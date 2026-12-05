import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Fryble (#001), the cooking creature: a warm peach pot-box with a lid band and a round
 * dial knob on top, two little side grips and a basket drawer for a tummy. While it
 * cooks it squints with joy and lets off two curls of steam. Colours follow the rule in
 * ./art: Fryble's own colours are literal hexes.
 */

const BODY = '#FFB38A';
const LID = '#FFD6B8';
const DRAWER = '#FF8F3F';
const STEAM = '#CFC6BC';

interface Colours {
  readonly body: string;
  readonly lid: string;
  readonly drawer: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, lid: GREY, drawer: GREY_DARK }
    : { body: BODY, lid: LID, drawer: DRAWER };

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${mood === 'busy' ? svg`<g class="fryble-steam">${stroke('M40 18 q-4.5 -4 0 -8 q4.5 -4 0 -8', 2.5, STEAM)}${stroke('M56 18 q4.5 -4 0 -8 q-4.5 -4 0 -8', 2.5, STEAM)}</g>` : nothing}
    <rect class="creature-foot-a" x="30" y="58" width="11" height="9" rx="3" fill=${OUTLINE}></rect>
    <rect class="creature-foot-b" x="55" y="58" width="11" height="9" rx="3" fill=${OUTLINE}></rect>
    <rect x="13" y="35" width="10" height="12" rx="4" fill=${c.lid} stroke=${OUTLINE} stroke-width="3"></rect>
    <rect x="73" y="35" width="10" height="12" rx="4" fill=${c.lid} stroke=${OUTLINE} stroke-width="3"></rect>
    <g class="fryble-knob">
    <circle class="fryble-dial" cx="48" cy="15" r="4.5" fill=${c.drawer} stroke=${OUTLINE} stroke-width="2.5"></circle>
    ${stroke('M48 12 V15', 1.5, OUTLINE)}
    </g>
    <rect x="19" y="26" width="58" height="37" rx="12" fill=${c.body} stroke=${OUTLINE}
      stroke-width="3"></rect>
    <rect x="25" y="17" width="46" height="12" rx="6" fill=${c.lid} stroke=${OUTLINE}
      stroke-width="3"></rect>
    ${mood === 'offline' ? nothing : svg`<rect x="31" y="20" width="9" height="3" rx="1.5" fill="#FFFFFF" opacity="0.8"></rect>`}
    ${
      mood === 'happy'
        ? svg`<g class="fryble-fries" opacity="0" fill="#FFD268" stroke=${OUTLINE} stroke-width="1.7" stroke-linejoin="round">
      <path d="M37 54 l-3 -8 4 -2 4 9 Z"></path><path d="M43 54 l1 -13 4 0 -1 14 Z"></path>
      <path d="M50 54 l4 -9 4 2 -4 9 Z"></path></g>`
        : nothing
    }
    <g class="fryble-drawer"><rect x="34" y="50" width="28" height="10" rx="4" fill=${c.drawer} stroke=${OUTLINE}
      stroke-width="2.5"></rect>
    ${stroke('M43 55 L53 55', 2.5, OUTLINE)}</g>
    ${face(mood, { x: 48, y: 37, k: 0.9, lw: 2.5 }, { busy: 'joy', my: 7.5 })}
    ${mood === 'asleep' ? svg`${zee(78, 12, 7, 2.5)}${zee(87, 3, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(84, 18, 13, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${mood === 'busy' ? svg`${stroke('M5 8 q-2.5 -2.5 0 -5', 1.6, STEAM)}${stroke('M27 8 q2.5 -2.5 0 -5', 1.6, STEAM)}` : nothing}
    <circle cx="16" cy="4.5" r="2.6" fill=${c.drawer} stroke=${OUTLINE} stroke-width="1.6"></circle>
    <rect x="0.8" y="15" width="4" height="7" rx="2" fill=${c.lid} stroke=${OUTLINE} stroke-width="1.6"></rect>
    <rect x="27.2" y="15" width="4" height="7" rx="2" fill=${c.lid} stroke=${OUTLINE} stroke-width="1.6"></rect>
    <rect x="3.5" y="9.5" width="25" height="21" rx="6" fill=${c.body} stroke=${OUTLINE}
      stroke-width="2"></rect>
    <rect x="7" y="5.5" width="18" height="6.5" rx="3.25" fill=${c.lid} stroke=${OUTLINE}
      stroke-width="2"></rect>
    <rect x="11" y="25.5" width="10" height="3.5" rx="1.5" fill=${c.drawer}></rect>
    ${face(mood, { x: 16, y: 17, k: 0.6, lw: 1.7 }, { busy: 'joy', my: 7, cheekDx: 15 })}
    ${mood === 'asleep' ? zee(25.5, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 2, 6.5, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['cook', 'fryer', 'fry', 'oven', 'airfryer'],
  icons: [
    'pot-steam',
    'pot-mix',
    'chef-hat',
    'fryer',
    'stove',
    'toaster-oven',
    'oven',
    'microwave',
    'kettle',
    'grill',
    'food',
  ],
};

/** The states that mean a cooking cycle has finished (lowercase). */
export const DONE_STATES: ReadonlySet<string> = new Set(['finished', 'done', 'complete']);

export const fryble: Creature = {
  id: 'fryble',
  dexNo: 1,
  name: 'Fryble',
  tag: 'HEAT',
  blurb: 'Wakes up at the smell of fries',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
  say: ({ state, name }) =>
    state !== undefined && DONE_STATES.has(state.toLowerCase())
      ? `${name}: all done, come and get it`
      : null,
};

registerCreature(fryble);
