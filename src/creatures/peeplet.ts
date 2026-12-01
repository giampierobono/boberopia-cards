import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, INK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Peeplet (#009), the measuring creature: a little garden mushroom whose green cap is a
 * gauge, a cream dial with a needle. It peeks out from under the cap to read things.
 * The needle follows `pose.value` (0 left, 1 right); without it the needle sits in the
 * middle, and swings into the red when worried.
 */

const CAP = '#86C76F';
const CAP_DARK = '#5E9F4E';
const STEM = '#FFF6E6';
const DIAL = '#FFFDF6';
const RED = '#E8655A';
const FOOT = '#D9C2A5';

interface Colours {
  readonly cap: string;
  readonly capDark: string;
  readonly stem: string;
  readonly dial: string;
  readonly red: string;
  readonly foot: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? {
        cap: GREY_DARK,
        capDark: GREY_DARK,
        stem: GREY,
        dial: GREY,
        red: GREY_DARK,
        foot: GREY_DARK,
      }
    : { cap: CAP, capDark: CAP_DARK, stem: STEM, dial: DIAL, red: RED, foot: FOOT };

/** The needle position 0..1. */
function needle(mood: Mood, pose?: Record<string, number>): number {
  const v = pose?.value;
  if (v !== undefined && !Number.isNaN(v)) return Math.min(1, Math.max(0, v));
  return mood === 'worried' ? 0.92 : mood === 'asleep' || mood === 'offline' ? 0.08 : 0.5;
}

/** The dial: a half disc at (cx, cy) of radius r with a red end zone, ticks and the needle. */
function dial(
  c: Colours,
  cx: number,
  cy: number,
  r: number,
  t: number,
  w: number,
): SVGTemplateResult {
  const a = Math.PI * (1 - t);
  const nx = n(cx + Math.cos(a) * r * 0.78);
  const ny = n(cy - Math.sin(a) * r * 0.78);
  const red = Math.PI * 0.22;
  const rx = n(cx + Math.cos(red) * r);
  const ry = n(cy - Math.sin(red) * r);
  return svg`<path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill=${c.dial}
      stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>
    <path d="M${rx} ${ry} A${r} ${r} 0 0 1 ${cx + r} ${cy} L${cx} ${cy} Z" fill=${c.red}></path>
    <path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none"
      stroke=${OUTLINE} stroke-width=${w}></path>
    ${stroke(`M${cx} ${cy} L${nx} ${ny}`, w, INK)}
    <circle cx=${cx} cy=${cy} r=${n(w * 0.9)} fill=${INK}></circle>`;
}

function body(mood: Mood, pose?: Record<string, number>): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <rect class="creature-foot-a" x="35" y="59" width="10" height="8" rx="3.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="59" width="10" height="8" rx="3.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect x="31" y="28" width="34" height="34" rx="13" fill=${c.stem} stroke=${OUTLINE}
      stroke-width="3"></rect>
    <path d="M16 33 C16 9 80 9 80 33 Q48 39 16 33 Z" fill=${c.cap} stroke=${OUTLINE}
      stroke-width="3" stroke-linejoin="round"></path>
    <circle cx="25" cy="25" r="2.6" fill=${c.capDark}></circle>
    <circle cx="71" cy="25" r="2.6" fill=${c.capDark}></circle>
    ${dial(c, 48, 31, 12, needle(mood, pose), 2)}
    ${face(mood, { x: 48, y: 44, k: 0.75, lw: 2.5 }, { dx: 9, my: 7, cheekDx: 14, busy: 'oh', smile: 'line' })}
    ${mood === 'busy' ? stroke('M84 20 Q88 24 84 28 M88 16 Q94 24 88 32', 2.2, CAP_DARK) : nothing}
    ${mood === 'asleep' ? svg`${zee(78, 9, 6, 2.3)}${zee(87, 1.5, 4.5, 1.8)}` : nothing}
    ${mood === 'worried' ? sweat(70, 37, 11, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <rect x="7" y="12" width="18" height="18.5" rx="7" fill=${c.stem} stroke=${OUTLINE}
      stroke-width="2"></rect>
    <path d="M1 15 C1 1 31 1 31 15 Q16 18.5 1 15 Z" fill=${c.cap} stroke=${OUTLINE}
      stroke-width="2" stroke-linejoin="round"></path>
    ${dial(c, 16, 13.5, 6.5, needle(mood), 1.3)}
    ${face(mood, { x: 16, y: 21.5, k: 0.55, lw: 1.6 }, { dx: 8, my: 6.5, cheekDx: 13, busy: 'oh', smile: 'line' })}
    ${mood === 'asleep' ? zee(26.5, 18, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29, 18, 6, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  cardTypes: ['gauges'],
  domains: ['sensor', 'binary_sensor', 'input_number', 'number', 'counter'],
  icons: ['gauge', 'speedometer', 'chart', 'counter', 'sine-wave', 'information', 'numeric'],
};

export const peeplet: Creature = {
  id: 'peeplet',
  dexNo: 9,
  name: 'Peeplet',
  tag: 'LEAF',
  blurb: 'Peeks at every number in the garden',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(peeplet);
