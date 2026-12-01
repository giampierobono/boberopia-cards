import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, INK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, CreatureMatch, Mood } from './types';

/*
 * Peeplet (#009), the measuring creature: a little flower whose round head is a gauge.
 * Sunny petals ring a cream dial with a red end zone; the needle is its stamen, a line
 * with a round tip, and its face sits on the dial below. It stands on a short green
 * stalk body with two leaf arms. The needle follows `pose.value` (0 left, 1 right);
 * without it the needle points up, and swings into the red when worried.
 */

const PETAL = '#FFD66B';
const DIAL = '#FFF8EC';
const STALK = '#8CCB78';
const LEAF = '#B4E09A';
const FOOT = '#6FAE5E';
const RED = '#E8655A';
const ANTHER = '#F08A4B';
const TICK = '#B8A898';

interface Colours {
  readonly petal: string;
  readonly dial: string;
  readonly stalk: string;
  readonly leaf: string;
  readonly foot: string;
  readonly red: string;
  readonly anther: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? {
        petal: GREY_DARK,
        dial: GREY,
        stalk: GREY_DARK,
        leaf: GREY,
        foot: GREY_DARK,
        red: GREY_DARK,
        anther: GREY_DARK,
      }
    : { petal: PETAL, dial: DIAL, stalk: STALK, leaf: LEAF, foot: FOOT, red: RED, anther: ANTHER };

/** The needle position 0..1. */
function needle(mood: Mood, pose?: Record<string, number>): number {
  const v = pose?.value;
  if (v !== undefined && !Number.isNaN(v)) return Math.min(1, Math.max(0, v));
  return mood === 'worried' ? 0.92 : mood === 'asleep' || mood === 'offline' ? 0.08 : 0.5;
}

/** A point at `r` from (cx, cy) on the upper half: t 0 is left, 1 is right. */
const at = (cx: number, cy: number, r: number, t: number): [number, number] => {
  const a = Math.PI * (1 - t);
  return [n(cx + Math.cos(a) * r), n(cy - Math.sin(a) * r)];
};

/** The ring of petals around (cx, cy): `count` petals at distance d, size rx by ry. */
function petals(
  c: Colours,
  cx: number,
  cy: number,
  d: number,
  rx: number,
  ry: number,
  w: number,
): SVGTemplateResult {
  const count = 10;
  return svg`${Array.from({ length: count }, (_, i) => {
    const deg = (360 / count) * i;
    const a = (deg * Math.PI) / 180;
    const px = n(cx + Math.cos(a) * d);
    const py = n(cy + Math.sin(a) * d);
    return svg`<ellipse cx=${px} cy=${py} rx=${rx} ry=${ry} transform="rotate(${n(deg + 90)} ${px} ${py})"
      fill=${c.petal} stroke=${OUTLINE} stroke-width=${w}></ellipse>`;
  })}`;
}

/**
 * The dial face: the cream disc, the red end zone and the stamen needle. The gauge sits
 * in the upper part (pivot `lift` above the centre) so the face below stays clear;
 * `ticks` adds the scale marks, left out on the small head.
 */
function dial(
  c: Colours,
  cx: number,
  cy: number,
  r: number,
  t: number,
  w: number,
  ticks: boolean,
): SVGTemplateResult {
  const py = n(cy - r * 0.22);
  const marks = [0, 0.25, 0.5, 0.75]
    .map((p) => {
      const [x1, y1] = at(cx, py, r * 0.6, p);
      const [x2, y2] = at(cx, py, r * 0.74, p);
      return `M${x1} ${y1} L${x2} ${y2}`;
    })
    .join(' ');
  const [z1x, z1y] = at(cx, py, r * 0.67, 0.78);
  const [z2x, z2y] = at(cx, py, r * 0.67, 1);
  const [nx, ny] = at(cx, py, r * 0.5, t);
  return svg`<circle cx=${cx} cy=${cy} r=${r} fill=${c.dial} stroke=${OUTLINE} stroke-width=${w}></circle>
    ${ticks ? stroke(marks, n(w * 0.55), TICK) : nothing}
    <path d="M${z1x} ${z1y} A${n(r * 0.67)} ${n(r * 0.67)} 0 0 1 ${z2x} ${z2y}" fill="none"
      stroke=${c.red} stroke-width=${n(w * 0.9)} stroke-linecap="round"></path>
    ${stroke(`M${cx} ${py} L${nx} ${ny}`, n(w * 0.7), INK)}
    <circle cx=${nx} cy=${ny} r=${n(w * 0.7)} fill=${c.anther} stroke=${OUTLINE}
      stroke-width=${n(w * 0.4)}></circle>
    <circle cx=${cx} cy=${py} r=${n(w * 0.55)} fill=${INK}></circle>`;
}

function body(mood: Mood, pose?: Record<string, number>): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <rect class="creature-foot-a" x="37" y="59" width="10" height="8" rx="3.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="49" y="59" width="10" height="8" rx="3.5" fill=${c.foot}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <path d="M41 51 C35 54 27 51 24 44 C31 41 38 44 41 51 Z" fill=${c.leaf} stroke=${OUTLINE}
      stroke-width="2.5" stroke-linejoin="round"></path>
    <path d="M55 51 C61 54 69 51 72 44 C65 41 58 44 55 51 Z" fill=${c.leaf} stroke=${OUTLINE}
      stroke-width="2.5" stroke-linejoin="round"></path>
    <rect x="40" y="38" width="16" height="23" rx="7" fill=${c.stalk} stroke=${OUTLINE}
      stroke-width="3"></rect>
    ${petals(c, 48, 25, 15.5, 5, 7.5, 2.5)}
    ${dial(c, 48, 25, 14, needle(mood, pose), 3, true)}
    ${face(mood, { x: 48, y: 31, k: 0.62, lw: 2.2 }, { dx: 9, my: 6, cheekDx: 16, busy: 'oh', smile: 'line' })}
    ${mood === 'busy' ? stroke('M78 18 Q82 22 78 26 M83 14 Q89 22 83 30', 2.2, FOOT) : nothing}
    ${mood === 'asleep' ? svg`${zee(76, 8, 6, 2.3)}${zee(85, 1, 4.5, 1.8)}` : nothing}
    ${mood === 'worried' ? sweat(76, 30, 11, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <rect x="13" y="22" width="6" height="9" rx="2.5" fill=${c.stalk} stroke=${OUTLINE}
      stroke-width="1.6"></rect>
    ${petals(c, 16, 13.5, 9, 3, 4.3, 1.5)}
    ${dial(c, 16, 13.5, 8.5, needle(mood), 1.6, false)}
    ${face(mood, { x: 16, y: 17, k: 0.42, lw: 1.4 }, { dx: 9, my: 5.5, cheekDx: 15, busy: 'oh', smile: 'line' })}
    ${mood === 'asleep' ? zee(26.5, 22, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(28.5, 21, 6, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  cardTypes: ['gauges'],
  domains: ['input_number', 'number', 'counter'],
  icons: ['gauge', 'speedometer', 'chart', 'counter', 'sine-wave', 'information', 'numeric'],
};

/**
 * The catch-all sensor domains score only 1, like an icon keyword, so any creature
 * that matches the device class or a more specific domain wins over Peeplet.
 */
const CATCH_ALL: ReadonlySet<string> = new Set(['sensor', 'binary_sensor']);

const matches = (m: CreatureMatch): number =>
  Math.max(matchScore(m, RULES), m.domain !== undefined && CATCH_ALL.has(m.domain) ? 1 : 0);

export const peeplet: Creature = {
  id: 'peeplet',
  dexNo: 9,
  name: 'Peeplet',
  tag: 'LEAF',
  blurb: 'Peeks at every number in the garden',
  body,
  head,
  matches,
};

registerCreature(peeplet);
