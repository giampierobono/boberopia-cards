import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Plugsy (#008), the switching creature: a soft pink plug with two brass prongs for
 * horns, a yellow bolt on its tummy and a curly cord for a tail. Little sparks fizz by
 * its prongs while it is on.
 */

const BODY = '#FFD0DA';
const PRONG = '#E8C46A';
const BOLT = '#F2C94C';
const CORD = '#E79AAE';
const FOOT = '#E7A2B3';
const SPARK = '#F2C94C';

interface Colours {
  readonly body: string;
  readonly prong: string;
  readonly bolt: string;
  readonly cord: string;
  readonly foot: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, prong: GREY_DARK, bolt: GREY_DARK, cord: GREY_DARK, foot: GREY_DARK }
    : { body: BODY, prong: PRONG, bolt: BOLT, cord: CORD, foot: FOOT };

/** The lightning bolt, its top at (x, y), scale k. */
const bolt = (c: Colours, x: number, y: number, k: number, w: number): SVGTemplateResult =>
  svg`<path transform="translate(${x} ${y}) scale(${k})" d="M2 0 L-5 9 L0 9 L-2 17 L6 6 L1 6 L3 0 Z"
    fill=${c.bolt} stroke=${OUTLINE} stroke-width=${w / k} stroke-linejoin="round"></path>`;

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const on = mood === 'happy' || mood === 'busy';
  return svg`
    ${mood === 'happy' ? svg`<path class="plugsy-prong-arc" opacity="0" d="M40 8 l4 -4 2 7 5 -6 5 3" fill="none" stroke="#F2B723" stroke-width="3" stroke-linejoin="round"></path>` : nothing}
    <g class="plugsy-idle-cord">
    <g class="plugsy-cord">
    ${stroke('M67 52 C80 50 86 58 81 63 C77 67 72 61 77 58 C82 55 89 58 90 64', 6, OUTLINE)}
    ${stroke('M67 52 C80 50 86 58 81 63 C77 67 72 61 77 58 C82 55 89 58 90 64', 2.5, c.cord)}
    </g>
    </g>
    <rect class="creature-foot-a" x="33" y="58" width="10" height="9" rx="3.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="53" y="58" width="10" height="9" rx="3.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <g class="plugsy-idle-body">
    <g class="plugsy-body">
    <rect x="37" y="7" width="6" height="17" rx="2" fill=${c.prong} stroke=${OUTLINE} stroke-width="2.5"></rect>
    <rect x="53" y="7" width="6" height="17" rx="2" fill=${c.prong} stroke=${OUTLINE} stroke-width="2.5"></rect>
    <path d="M28 30 C28 22 34 19 42 19 L54 19 C62 19 68 22 68 30 L68 48 C68 57 62 62 54 62 L42 62 C34 62 28 57 28 48 Z"
      fill=${c.body} stroke=${OUTLINE} stroke-width="3" stroke-linejoin="round"></path>
    ${mood === 'offline' ? nothing : svg`<rect x="33" y="25" width="3" height="10" rx="1.5" fill="#FFFFFF" opacity="0.8"></rect>`}
    ${bolt(c, 48, 47, 0.75, 2)}
    <g class="plugsy-face">${face(mood, { x: 48, y: 33, k: 0.85, lw: 2.5 }, { dx: 9, my: 6.5, cheekDx: 14.5, busy: 'oh' })}</g>
    ${
      on
        ? svg`<g class="plugsy-grin" opacity="0">
          ${stroke('M35 34 q3.5 -6 8 0 M53 34 q4.5 -6 8 0', 2.2)}
          <path d="M42 39 Q48 49 54 39 Z" fill="#E06A5A" stroke=${OUTLINE} stroke-width="1.7"></path>
          <ellipse cx="35" cy="39" rx="3" ry="1.9" fill="#F38691"></ellipse>
          <ellipse cx="61" cy="39" rx="3" ry="1.9" fill="#F38691"></ellipse>
        </g>`
        : nothing
    }
    ${on ? svg`${stroke('M30 12 L25 9 M31 6 L28 2 M66 12 L71 9 M65 6 L68 2', 2.2, SPARK)}` : nothing}
    </g>
    </g>
    ${
      on
        ? svg`<path class="plugsy-heart" opacity="0" d="M78 20 C75 18 70 14 74 11 Q77 9 79 12 Q82 9 85 12 C88 16 81 20 78 22 Z"
          fill="#F38691" stroke=${OUTLINE} stroke-width="1.6" stroke-linejoin="round"></path>`
        : nothing
    }
    ${
      on
        ? svg`<g class="plugsy-idle-static" opacity="0" fill="#FFE26D" stroke=${OUTLINE}
          stroke-width="1.2" stroke-linejoin="round">
          <path d="M33 8 L25 13 L30 14 L27 21 L38 12 L32 12 Z"></path>
          <path d="M64 2 L74 8 L70 9 L76 15 L64 11 L68 8 Z"></path>
        </g>`
        : nothing
    }
    ${mood === 'busy' ? stroke('M24 18 L19 17 M72 18 L77 17', 2.2, SPARK) : nothing}
    ${mood === 'asleep' ? svg`${zee(74, 12, 7, 2.5)}${zee(84, 3, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(20, 20, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <rect x="10" y="0.8" width="4" height="9" rx="1.2" fill=${c.prong} stroke=${OUTLINE} stroke-width="1.5"></rect>
    <rect x="18" y="0.8" width="4" height="9" rx="1.2" fill=${c.prong} stroke=${OUTLINE} stroke-width="1.5"></rect>
    <rect x="3.5" y="8" width="25" height="22.5" rx="8" fill=${c.body} stroke=${OUTLINE}
      stroke-width="2"></rect>
    ${face(mood, { x: 16, y: 16.5, k: 0.6, lw: 1.7 }, { dx: 9, my: 6.5, cheekDx: 14, busy: 'oh' })}
    ${mood === 'happy' || mood === 'busy' ? stroke('M7 4 L4 2 M25 4 L28 2', 1.4, SPARK) : nothing}
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 8, 6.5, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  cardTypes: ['switchboard'],
  domains: ['switch', 'input_boolean'],
  deviceClasses: ['outlet', 'power', 'energy'],
  icons: [
    'power-plug',
    'power-socket',
    'toggle-switch',
    'light-switch',
    'electric-switch',
    'flash',
    'lightning-bolt',
  ],
};

export const plugsy: Creature = {
  id: 'plugsy',
  dexNo: 8,
  name: 'Plugsy',
  tag: 'SPARK',
  blurb: 'Flips things on with a happy little fizz',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(plugsy);
