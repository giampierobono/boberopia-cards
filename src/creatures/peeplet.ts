import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, INK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore, SCORE } from './match';
import { registerCreature } from './registry';
import type { Creature, CreatureMatch, Mood } from './types';

/*
 * Peeplet (#009), the measuring seedling: a plump pea-green bean with a big cream gauge
 * window on its tummy (ticks, a red end zone and a needle), one curled fern frond for an
 * antenna, tiny leaf arms and leaf feet. On the small head the gauge becomes a half-dial
 * visor above its eyes. The needle follows `pose.value` (0 left, 1 right); without it
 * the needle points up, and swings into the red when worried.
 */

const BEAN = '#A9DC9A';
const FROND = '#5E9F4E';
const LEAF = '#7FC46E';
const WINDOW = '#FFF8EC';
const RED = '#E8655A';
const TICK = '#B8A898';
/** The head's visor dial: a touch of butter so it never reads as a plain white cap. */
const VISOR = '#FFF0C2';

interface Colours {
  readonly bean: string;
  readonly frond: string;
  readonly leaf: string;
  readonly window: string;
  readonly red: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { bean: GREY, frond: GREY_DARK, leaf: GREY_DARK, window: GREY, red: GREY_DARK }
    : { bean: BEAN, frond: FROND, leaf: LEAF, window: WINDOW, red: RED };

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

/**
 * The gauge on a half-dial pivoting at (cx, cy) with radius r: the red end zone, the
 * ticks (when asked) and the needle. The window behind it is drawn by the caller.
 */
function gauge(
  c: Colours,
  cx: number,
  cy: number,
  r: number,
  t: number,
  w: number,
  ticks: boolean,
): SVGTemplateResult {
  const marks = [0, 0.25, 0.5, 0.75, 1]
    .map((p) => {
      const [x1, y1] = at(cx, cy, r * 0.72, p);
      const [x2, y2] = at(cx, cy, r * 0.92, p);
      return `M${x1} ${y1} L${x2} ${y2}`;
    })
    .join(' ');
  const [z1x, z1y] = at(cx, cy, r * 0.84, 0.75);
  const [z2x, z2y] = at(cx, cy, r * 0.84, 1);
  const tip = n(cx - r * 0.78);
  return svg`${ticks ? stroke(marks, n(w * 0.6), TICK) : nothing}
    <path d="M${z1x} ${z1y} A${n(r * 0.84)} ${n(r * 0.84)} 0 0 1 ${z2x} ${z2y}" fill="none"
      stroke=${c.red} stroke-width=${n(w * 1.1)} stroke-linecap="round"></path>
    <g class="peeplet-needle" style=${`transform-origin: ${cx}px ${cy}px; transform: rotate(${n(t * 180)}deg)`}>
      ${stroke(`M${cx} ${cy} H${tip}`, w, INK)}
    </g>
    <circle cx=${cx} cy=${cy} r=${n(w * 0.95)} fill=${INK}></circle>`;
}

/**
 * A small leaf centred on (x, y), length l, turned by `deg`. A hook class (`cls`) goes on
 * an outer group with no transform attribute, because a resident moves the hooks with a
 * CSS transform, which would replace the leaf's own placement.
 */
const leaf = (
  fill: string,
  x: number,
  y: number,
  l: number,
  deg: number,
  w: number,
  cls = '',
): SVGTemplateResult => {
  const shape = svg`<path transform="translate(${x} ${y}) rotate(${deg})"
    d="M${-l / 2} 0 Q0 ${n(-l * 0.42)} ${l / 2} 0 Q0 ${n(l * 0.42)} ${-l / 2} 0 Z" fill=${fill}
    stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>`;
  return cls ? svg`<g class=${cls}>${shape}</g>` : shape;
};

/** The curled fern frond: a stem rising from (x, y) that rolls into a fiddlehead, scale k. */
const frond = (c: Colours, x: number, y: number, k: number, w: number): SVGTemplateResult =>
  svg`<g transform="translate(${x} ${y}) scale(${k})">
    ${stroke('M0 0 C-1 -7 1 -13 7 -15 C12 -16.5 15 -12.5 12.5 -9.5 C10.5 -7.5 7.5 -9 8.5 -11.5', w / k, OUTLINE)}
    ${stroke('M0 0 C-1 -7 1 -13 7 -15 C12 -16.5 15 -12.5 12.5 -9.5 C10.5 -7.5 7.5 -9 8.5 -11.5', n((w / k) * 0.45), c.frond)}
  </g>`;

function body(mood: Mood, pose?: Record<string, number>): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${leaf(c.leaf, 38, 64, 13, -12, 2, 'creature-foot-a')}
    ${leaf(c.leaf, 58, 64, 13, 12, 2, 'creature-foot-b')}
    ${leaf(c.leaf, 19.5, 45, 11, -35, 2)}
    ${leaf(c.leaf, 76.5, 45, 11, 35, 2, 'peeplet-count')}
    <g class="peeplet-frond">${frond(c, 47, 21, 1, 3)}</g>
    <ellipse cx="48" cy="42" rx="27" ry="21.5" fill=${c.bean} stroke=${OUTLINE} stroke-width="3"></ellipse>
    ${mood === 'offline' ? nothing : svg`<path d="M28 31 Q31 25.5 37 23.5" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.75"></path>`}
    <path d="M31 57 L31 50 A17 17 0 0 1 65 50 L65 57 Q65 59 63 59 L33 59 Q31 59 31 57 Z"
      fill=${c.window} stroke=${OUTLINE} stroke-width="2.5" stroke-linejoin="round"></path>
    ${gauge(c, 48, 55, 14, needle(mood, pose), 2.2, true)}
    ${face(mood, { x: 48, y: 30, k: 0.68, lw: 2.3 }, { dx: 11, my: 5.2, cheekDx: 21, busy: 'oh', smile: 'line' })}
    ${mood === 'busy' ? stroke('M82 24 Q86 28 82 32 M87 20 Q93 28 87 36', 2.2, FROND) : nothing}
    ${mood === 'asleep' ? svg`${zee(72, 9, 6.5, 2.3)}${zee(82, 1.5, 4.5, 1.8)}` : nothing}
    ${mood === 'worried' ? sweat(79, 22, 11, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${frond(c, 16, 7, 0.42, 1.6)}
    <circle cx="16" cy="18.5" r="12.5" fill=${c.bean} stroke=${OUTLINE} stroke-width="2"></circle>
    <path d="M7 16 A9 9 0 0 1 25 16 Z" fill=${mood === 'offline' ? c.window : VISOR} stroke=${OUTLINE} stroke-width="1.5"
      stroke-linejoin="round"></path>
    ${gauge(c, 16, 16, 8, needle(mood), 1.4, false)}
    ${face(mood, { x: 16, y: 21, k: 0.48, lw: 1.5 }, { dx: 10, my: 5.5, cheekDx: 18, busy: 'oh', smile: 'line' })}
    ${mood === 'asleep' ? zee(26.5, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 4, 6, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  cardTypes: ['gauges'],
  domains: ['input_number', 'number', 'counter'],
  icons: ['gauge', 'speedometer', 'chart', 'counter', 'sine-wave', 'information', 'numeric'],
};

/**
 * The catch-all sensor domains score only SCORE.catchAll, below even an entity id word, so
 * any creature that matches the device class, a specific domain, an icon or an id word
 * wins over Peeplet.
 */
const CATCH_ALL: ReadonlySet<string> = new Set(['sensor', 'binary_sensor']);

const matches = (m: CreatureMatch): number =>
  Math.max(
    matchScore(m, RULES),
    m.domain !== undefined && CATCH_ALL.has(m.domain) ? SCORE.catchAll : 0,
  );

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
