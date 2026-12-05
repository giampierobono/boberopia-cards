import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Quillow (#015), the note-keeping creature: a plump ivory pillow of a body with a fan of
 * five soft periwinkle feathers on its back, each with a quill shaft, a small pointed
 * nose and a little scroll it holds against its tummy. While it is busy it writes a new
 * line on the scroll.
 */

const BODY = '#FBF1E4';
const FEATHER = '#9DAEEA';
const FEATHER_DARK = '#7287D6';
const INK_TIP = '#4A3828';
const SCROLL = '#FFFDF7';
const NOSE = '#E79AAE';

interface Colours {
  readonly body: string;
  readonly feather: string;
  readonly featherDark: string;
  readonly tip: string;
  readonly scroll: string;
  readonly nose: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? {
        body: '#ECE7E0',
        feather: GREY,
        featherDark: GREY_DARK,
        tip: GREY_DARK,
        scroll: '#ECE7E0',
        nose: GREY_DARK,
      }
    : {
        body: BODY,
        feather: FEATHER,
        featherDark: FEATHER_DARK,
        tip: INK_TIP,
        scroll: SCROLL,
        nose: NOSE,
      };

/**
 * One feather: a soft, round-tipped vane from its base (x, y) out along angle `a` (radians,
 * 0 is up) with length l and half width hw, a quill shaft down its middle and two small
 * notches in its edge.
 */
const feather = (
  c: Colours,
  x: number,
  y: number,
  a: number,
  l: number,
  hw: number,
  w: number,
): SVGTemplateResult => {
  const ux = Math.sin(a);
  const uy = -Math.cos(a);
  const px = -uy;
  const py = ux;
  const at = (t: number, s: number): string =>
    `${n(x + ux * l * t + px * hw * s)} ${n(y + uy * l * t + py * hw * s)}`;
  const vane = `M${at(0.08, 0)} C${at(0.3, 1.35)} ${at(0.95, 1.2)} ${at(1, 0)} C${at(0.95, -1.2)} ${at(0.3, -1.35)} ${at(0.08, 0)} Z`;
  const notches = `M${at(0.55, 0.98)} L${at(0.5, 0.55)} M${at(0.72, -0.85)} L${at(0.66, -0.45)}`;
  return svg`<path d=${vane} fill=${c.feather} stroke=${OUTLINE} stroke-width=${w}
      stroke-linejoin="round"></path>
    ${stroke(notches, w * 0.7, OUTLINE)}
    ${stroke(`M${at(0, 0)} L${at(0.9, 0)}`, w * 0.7, c.featherDark)}`;
};

/** The fan of five feathers behind a body centred on (x, y), scale k. */
const fan = (c: Colours, x: number, y: number, k: number, w: number): SVGTemplateResult =>
  svg`${[-1.15, 1.15, -0.58, 0.58, 0].map((a) =>
    feather(c, x, y, a, (a === 0 ? 37 : Math.abs(a) < 1 ? 35 : 31) * k, 7.5 * k, w),
  )}`;

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <g class="quillow-fan">${fan(c, 48, 40, 1, 2.5)}</g>
    <rect class="creature-foot-a" x="35" y="59" width="10" height="8" rx="4" fill=${c.featherDark}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="59" width="10" height="8" rx="4" fill=${c.featherDark}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <ellipse cx="48" cy="42" rx="21" ry="20" fill=${c.body} stroke=${OUTLINE} stroke-width="3"></ellipse>
    <path d="M45.5 37.5 L50.5 37.5 L48 41 Z" fill=${c.nose} stroke=${OUTLINE} stroke-width="1.5"
      stroke-linejoin="round"></path>
    ${face(mood, { x: 48, y: 33, k: 0.78, lw: 2.3 }, { dx: 9, my: 10, cheekDx: 14.5, busy: 'focus', smile: 'line' })}
    <rect x="35" y="47" width="26" height="13" rx="2" fill=${c.scroll} stroke=${OUTLINE} stroke-width="2.2"></rect>
    <rect x="33" y="45" width="4" height="17" rx="2" fill=${c.featherDark} stroke=${OUTLINE} stroke-width="2"></rect>
    <rect x="59" y="45" width="4" height="17" rx="2" fill=${c.featherDark} stroke=${OUTLINE} stroke-width="2"></rect>
    ${
      mood === 'happy'
        ? svg`<g class="quillow-autograph" opacity="0">
      <path class="quillow-ink" d="M40 56 l3 -4 2 4 3 -3 2 2 5 -1" fill="none" stroke=${c.tip} stroke-width="2" stroke-linecap="round"></path>
      <g class="quillow-pen">${feather(c, 40, 56, 0.72, 18, 3.9, 1.7)}</g></g>`
        : nothing
    }
    ${stroke(mood === 'happy' ? 'M40 50 L56 50' : mood === 'busy' ? 'M40 51 L56 51 M40 55 L48 55' : 'M40 51 L56 51 M40 55 L53 55', 1.6, c.featherDark)}
    ${
      mood === 'busy'
        ? svg`${stroke('M50 55 q1.5 -2 3 0 t3 0', 1.6, c.tip)}
      <circle cx="74" cy="58" r="2" fill=${c.tip}></circle>`
        : nothing
    }
    ${
      mood === 'happy'
        ? svg`<g class="react-part quillow-quill" opacity="0">
          ${feather(c, 56, 55, 0.62, 18, 3.9, 1.7)}
        </g>`
        : nothing
    }
    ${mood === 'asleep' ? svg`${zee(76, 34, 7, 2.5)}${zee(86, 27, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(72, 34, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${fan(c, 16, 19, 0.5, 1.4)}
    <circle cx="16" cy="19.5" r="11.5" fill=${c.body} stroke=${OUTLINE} stroke-width="2"></circle>
    <path d="M14.5 22.3 L17.5 22.3 L16 24.4 Z" fill=${c.nose} stroke=${OUTLINE} stroke-width="1"
      stroke-linejoin="round"></path>
    ${face(mood, { x: 16, y: 18.5, k: 0.55, lw: 1.6 }, { dx: 9, my: 10, cheekDx: 14.5, busy: 'focus', smile: 'line' })}
    ${mood === 'asleep' ? zee(27, 15, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 17, 6.5, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['log', 'logbook', 'history', 'journal', 'notes', 'note', 'events', 'diary'],
  cardTypes: ['event-log'],
  domains: ['todo', 'input_text'],
  icons: [
    'history',
    'notebook',
    'note',
    'note-text',
    'text-box',
    'clipboard-text',
    'format-list-bulleted',
    'book-open',
    'feather',
    'fountain-pen',
    'pencil',
    'message-text',
  ],
};

export const quillow: Creature = {
  id: 'quillow',
  dexNo: 15,
  name: 'Quillow',
  tag: 'LEAF',
  blurb: 'Writes down every little thing that happens',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(quillow);
