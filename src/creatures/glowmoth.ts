import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, OUTLINE, sparkle, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Glowmoth (#010), the light creature: a round butter bulb of a body with a fluffy cream
 * collar, two orchid wings on each side and two little leaf-tipped feelers. Its tummy is a
 * lamp that glows while the light is on; asleep, the glow goes out and the bulb dims.
 */

const BODY = '#FFE08A';
const BODY_DIM = '#F2DDA6';
const WING = '#F4C3E2';
const WING_LOW = '#E9A8D2';
const COLLAR = '#FFF6E2';
const GLOW = '#FFF3B8';
const FEELER = '#E9A8D2';

interface Colours {
  readonly body: string;
  readonly wing: string;
  readonly wingLow: string;
  readonly collar: string;
  readonly glow: string;
  readonly feeler: string;
}

const colours = (mood: Mood): Colours => {
  if (mood === 'offline')
    return {
      body: GREY,
      wing: GREY,
      wingLow: GREY_DARK,
      collar: GREY,
      glow: GREY_DARK,
      feeler: GREY_DARK,
    };
  const lit = mood === 'happy' || mood === 'busy';
  return {
    body: lit ? BODY : BODY_DIM,
    wing: WING,
    wingLow: WING_LOW,
    collar: COLLAR,
    glow: lit ? GLOW : BODY_DIM,
    feeler: FEELER,
  };
};

/** The glow rings behind a lit body. */
const halo = (lit: boolean): SVGTemplateResult | typeof nothing =>
  lit
    ? svg`<circle cx="48" cy="40" r="31" fill="#FFF0A8" opacity="0.45"></circle>
      <circle cx="48" cy="40" r="24" fill="#FFE68A" opacity="0.35"></circle>`
    : nothing;

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const lit = mood === 'happy' || mood === 'busy';
  return svg`
    <g class="glowmoth-body-aura">${halo(lit)}</g>
    ${stroke('M43 18 Q41 11 36 9', 2.5, OUTLINE)}
    ${stroke('M53 18 Q55 11 60 9', 2.5, OUTLINE)}
    <path d="M37 9 Q28 1 22 5 Q28 12 37 9 Z" fill=${c.feeler} stroke=${OUTLINE} stroke-width="2"
      stroke-linejoin="round"></path>
    <path d="M59 9 Q68 1 74 5 Q68 12 59 9 Z" fill=${c.feeler} stroke=${OUTLINE} stroke-width="2"
      stroke-linejoin="round"></path>
    ${stroke('M27 5 L29 9 M31 4 L32 8.5 M69 5 L67 9 M65 4 L64 8.5', 1.4, OUTLINE)}
    <g class="glowmoth-body-wings">
    <path d="M34 30 C22 14 6 16 8 30 C9 40 20 44 34 40 Z" fill=${c.wing} stroke=${OUTLINE}
      stroke-width="3" stroke-linejoin="round"></path>
    <path d="M62 30 C74 14 90 16 88 30 C87 40 76 44 62 40 Z" fill=${c.wing} stroke=${OUTLINE}
      stroke-width="3" stroke-linejoin="round"></path>
    <path d="M35 44 C24 44 15 50 18 58 C21 64 31 60 37 52 Z" fill=${c.wingLow} stroke=${OUTLINE}
      stroke-width="3" stroke-linejoin="round"></path>
    <path d="M61 44 C72 44 81 50 78 58 C75 64 65 60 59 52 Z" fill=${c.wingLow} stroke=${OUTLINE}
      stroke-width="3" stroke-linejoin="round"></path>
    ${
      mood === 'offline'
        ? nothing
        : svg`<circle cx="19" cy="28" r="3" fill="#FFFFFF" opacity="0.7"></circle>
      <circle cx="77" cy="28" r="3" fill="#FFFFFF" opacity="0.7"></circle>`
    }
    </g>
    <ellipse class="creature-foot-a" cx="42" cy="64" rx="4.5" ry="3.5" fill=${c.wingLow}
      stroke=${OUTLINE} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="54" cy="64" rx="4.5" ry="3.5" fill=${c.wingLow}
      stroke=${OUTLINE} stroke-width="2"></ellipse>
    <ellipse cx="48" cy="40" rx="16" ry="22" fill=${c.body} stroke=${OUTLINE} stroke-width="3"></ellipse>
    <ellipse cx="48" cy="52" rx="9.5" ry="7.5" fill=${c.glow} stroke=${OUTLINE} stroke-width="2"></ellipse>
    ${lit ? svg`<circle cx="48" cy="52" r="3.5" fill="#FFFFFF" opacity="0.9"></circle>` : nothing}
    <path d="M33 25 q3.75 -5 7.5 0 q3.75 -5 7.5 0 q3.75 -5 7.5 0 q3.75 -5 7.5 0 L60 28 Q48 22 36 28 Z"
      fill=${c.collar} stroke=${OUTLINE} stroke-width="2.5" stroke-linejoin="round"></path>
    ${face(mood, { x: 48, y: 35, k: 0.75, lw: 2.3 }, { dx: 8, my: 6, cheekDx: 12, busy: 'joy' })}
    ${lit ? svg`${sparkle(86, 50, 4.5, 1.5)}${sparkle(10, 46, 3.5, 1.5)}` : nothing}
    ${mood === 'busy' ? stroke('M48 66 L48 70 M36 64 L33 67 M60 64 L63 67', 2, '#F2C94C') : nothing}
    ${mood === 'asleep' ? svg`${zee(74, 9, 6, 2.2)}${zee(83, 2, 4.5, 1.8)}` : nothing}
    ${mood === 'worried' ? sweat(68, 36, 11, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const lit = mood === 'happy' || mood === 'busy';
  return svg`
    ${lit ? svg`<circle class="glowmoth-aura" cx="16" cy="18" r="15.5" fill="#FFF0A8" opacity="0.55"></circle>` : nothing}
    ${stroke('M13 8 Q11 4 7 2.5 M19 8 Q21 4 25 2.5', 1.5, OUTLINE)}
    <ellipse cx="6.5" cy="2.8" rx="2.6" ry="1.7" fill=${c.feeler} stroke=${OUTLINE} stroke-width="1.2"></ellipse>
    <ellipse cx="25.5" cy="2.8" rx="2.6" ry="1.7" fill=${c.feeler} stroke=${OUTLINE} stroke-width="1.2"></ellipse>
    <g class="glowmoth-wings">
    <path d="M9 14 C3 6 -1 12 1 19 C2 24 6 25 9 22 Z" fill=${c.wing} stroke=${OUTLINE}
      stroke-width="1.6" stroke-linejoin="round"></path>
    <path d="M23 14 C29 6 33 12 31 19 C30 24 26 25 23 22 Z" fill=${c.wing} stroke=${OUTLINE}
      stroke-width="1.6" stroke-linejoin="round"></path>
    </g>
    <ellipse cx="16" cy="18.5" rx="10" ry="12" fill=${c.body} stroke=${OUTLINE} stroke-width="2"></ellipse>
    <path d="M7.5 11.5 q2.1 -2.6 4.2 0 q2.1 -2.6 4.2 0 q2.1 -2.6 4.2 0 q2.1 -2.6 4.2 0 L23 13.5 Q16 10.5 9 13.5 Z"
      fill=${c.collar} stroke=${OUTLINE} stroke-width="1.4" stroke-linejoin="round"></path>
    ${face(mood, { x: 16, y: 18.5, k: 0.55, lw: 1.6 }, { dx: 8.5, my: 7, cheekDx: 12, busy: 'joy' })}
    ${mood === 'asleep' ? zee(26, 4, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(28, 23, 6, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['light', 'lights', 'lamp', 'bulb', 'led', 'lantern'],
  domains: ['light'],
  icons: [
    'lightbulb',
    'lamp',
    'lamps',
    'ceiling-light',
    'floor-lamp',
    'desk-lamp',
    'led-strip',
    'led-strip-variant',
    'string-lights',
    'track-light',
    'wall-sconce',
    'lava-lamp',
    'outdoor-lamp',
    'coach-lamp',
    'chandelier',
  ],
};

export const glowmoth: Creature = {
  id: 'glowmoth',
  dexNo: 10,
  name: 'Glowmoth',
  tag: 'SPARK',
  blurb: 'Glows softly wherever a lamp is on',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(glowmoth);
