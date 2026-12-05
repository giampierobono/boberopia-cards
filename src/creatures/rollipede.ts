import { nothing, svg, type SVGTemplateResult } from 'lit';

import { v } from '../shared/palette';
import { CHEEK, GREY, GREY_DARK, INK, n, OUTLINE, zee } from './art';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Rollipede (#004), the shutter creature: a round leaf-green head with two pink-tipped
 * antennae, and a segmented body ending in a round tail that it rolls up into. The body
 * follows the cover: `pose.unroll` 1 is stretched out, 0 is curled into a ball beside
 * its head. It stays curled while asleep and turns grey when offline.
 */

// Colour rule (see ./art): palette colours from v() go in `style`; the outline, ink and
// Rollipede's own greens stay literal hexes so it looks itself under any theme.
const BODY = '#B5DC8A';
const SEGMENT = '#8FBF68';
const HEAD = '#A6D67A';
const TIP = v('petal');

/** Where the head sits on the body. */
const HEAD_X = 22;
const HEAD_Y = 38;
/** How far the segments slide toward the head when fully curled (unroll 0). */
const CURL = 29;

/** The segments' offset for an unroll value: 0 at 1, −CURL at 0; NaN counts as 1. */
function slide(unroll: number | undefined): number {
  const u = unroll === undefined || Number.isNaN(unroll) ? 1 : Math.min(1, Math.max(0, unroll));
  return n(-CURL * (1 - u)) || 0;
}

interface Colours {
  readonly body: string;
  readonly segment: string;
  readonly head: string;
  readonly tip: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, segment: GREY_DARK, head: GREY, tip: GREY_DARK }
    : { body: BODY, segment: SEGMENT, head: HEAD, tip: TIP };

/** A fill that is either a hex or a v() reference, as a `style` value. */
const fill = (c: string): string => `fill: ${c}`;

/** A stroked, unfilled line. */
const line = (d: string, w: number, color = INK): SVGTemplateResult =>
  svg`<path d=${d} fill="none" stroke=${color} stroke-width=${w} stroke-linecap="round"
    stroke-linejoin="round"></path>`;

/** Two dot eyes at (±6, -2) with a glint, grouped as `creature-eyes` so a resident can blink them. */
const eyes = (): SVGTemplateResult =>
  svg`<g class="creature-eyes">${[-6, 6].map(
    (x) => svg`<circle cx=${x} cy="-2" r="3.2" fill=${INK}></circle>
      <circle cx=${x + 1.1} cy="-3.1" r="1.1" fill="#FFFFFF"></circle>`,
  )}</g>`;

/** Two round eye whites with the pupils pressed to one side: a glance back along the body. */
const sideEyes = (w: number): SVGTemplateResult =>
  svg`<g class="creature-eyes">${[-6, 6].map(
    (x) => svg`<circle cx=${x} cy="-2" r="4" fill="#FFFFFF" stroke=${INK}
        stroke-width=${n(w * 0.5)}></circle>
      <circle cx=${x + 1.6} cy="-1.6" r="2.3" fill=${INK}></circle>`,
  )}</g>`;

/** The face for a mood, centred on the head's origin; `w` is the line width. */
function face(mood: Mood, w: number): SVGTemplateResult {
  const cheeks =
    mood === 'offline'
      ? nothing
      : svg`<circle cx="-11.5" cy="4.5" r="2.8" style=${fill(CHEEK)}></circle>
          <circle cx="11.5" cy="4.5" r="2.8" style=${fill(CHEEK)}></circle>`;
  switch (mood) {
    case 'happy':
      return svg`${cheeks}${eyes()}${line('M-4 5 Q0 9.5 4 5', w)}`;
    case 'busy':
      // A glance back along the moving body, a small round "on it" mouth.
      return svg`${cheeks}${sideEyes(w)}
        <ellipse cx="0.5" cy="7" rx="1.8" ry="2" fill=${INK}></ellipse>`;
    case 'asleep':
      // Closed, contented arcs and a small round mouth.
      return svg`${cheeks}<g class="creature-eyes">${line('M-9.5 -2 Q-6 1.5 -2.5 -2', w)}${line('M2.5 -2 Q6 1.5 9.5 -2', w)}</g>
        <circle cx="0" cy="6.5" r="1.6" fill=${INK}></circle>`;
    case 'worried':
      // Brows raised in the middle, a flat mouth.
      return svg`${cheeks}
        ${line('M-10.5 -6.5 L-3 -9.5', n(w * 0.85))}${line('M10.5 -6.5 L3 -9.5', n(w * 0.85))}
        ${eyes()}${line('M-3.5 6.5 L3.5 6.5', w)}`;
    case 'offline': {
      const x = (cx: number): string =>
        `M${cx - 2.8} -4.8 L${cx + 2.8} 0.8 M${cx + 2.8} -4.8 L${cx - 2.8} 0.8`;
      return svg`<g class="creature-eyes">${line(x(-6), w)}${line(x(6), w)}</g>${line('M-3.5 6.5 L3.5 6.5', w)}`;
    }
  }
}

/** The antennae: upright, or drooping outward when worried. */
function antennae(mood: Mood, c: Colours, w: number, tipW: number): SVGTemplateResult {
  const droop = mood === 'worried';
  const stalks = droop
    ? 'M-7 -15 Q-12 -23 -19 -21 M7 -15 Q12 -23 19 -21'
    : 'M-7 -15 Q-8.5 -22 -12 -27 M7 -15 Q8.5 -22 12 -27';
  const tips = droop
    ? [
        [-19.5, -20.5],
        [19.5, -20.5],
      ]
    : [
        [-12, -28],
        [12, -28],
      ];
  return svg`${line(stalks, w, OUTLINE)}
    ${tips.map(
      ([x, y]) =>
        svg`<circle cx=${x} cy=${y} r="3.2" style=${fill(c.tip)} stroke=${OUTLINE}
          stroke-width=${tipW}></circle>`,
    )}`;
}

/** The round head with its antennae and face, centred on the origin. */
function headArt(mood: Mood, outline: number, detail: number): SVGTemplateResult {
  const c = colours(mood);
  return svg`<g class="rollipede-feelers">${antennae(mood, c, detail, n(outline * 0.67))}</g>
    <circle cx="0" cy="0" r="17" style=${fill(c.head)} stroke=${OUTLINE}
      stroke-width=${outline}></circle>
    ${mood === 'offline' ? nothing : svg`<path d="M-11 -9 Q-8 -13 -3 -14" fill="none" stroke="#FFFFFF" stroke-width=${detail} stroke-linecap="round" opacity="0.7"></path>`}
    ${face(mood, detail)}`;
}

/**
 * The slide is a CSS transition on the segment group, so it only runs when motion is
 * welcome; the base styles also switch every transition off under reduced motion.
 */
const SLIDE_STYLE = svg`<style>
  @media (prefers-reduced-motion: no-preference) {
    .rollipede-segments {
      transition: transform 600ms ease-out;
    }
  }
</style>`;

function body(mood: Mood, pose?: Record<string, number>): SVGTemplateResult {
  const c = colours(mood);
  // Asleep, it stays curled up whatever the cover is doing.
  const dx = slide(mood === 'asleep' ? 0 : pose?.unroll);
  // The feet carry the hook classes (front and back pair "a", middle "b") so a resident
  // can step them.
  const foot = (x: number, pair: 'a' | 'b'): SVGTemplateResult =>
    svg`<rect class="creature-foot-${pair}" x=${x} y="51" width="7" height="8"
      rx="2.5" style=${fill(c.segment)} stroke=${OUTLINE} stroke-width="2"></rect>`;
  return svg`${SLIDE_STYLE}
    <g class="rollipede-segments" style=${`transform: translateX(${dx}px)`}>
      ${mood === 'busy' ? line('M92.5 33 L95 33 M91.5 40 L95 40 M92.5 47 L95 47', 2, OUTLINE) : nothing}
      ${foot(41, 'a')}${foot(53, 'b')}${foot(71, 'a')}
      <rect x="34" y="26" width="41" height="26" rx="13" style=${fill(c.body)} stroke=${OUTLINE}
        stroke-width="3"></rect>
      <path d="M47.5 27.5 L47.5 50.5 M55.5 27.5 L55.5 50.5" stroke=${c.segment} stroke-width="2.5"
        stroke-linecap="round"></path>
      <circle cx="75" cy="39" r="14" style=${fill(c.body)} stroke=${OUTLINE}
        stroke-width="3"></circle>
      <path d="M75 39.5 a2.2 2.2 0 1 1 2.2 2.2 a5 5 0 0 1 -5.4 -5.6 a8 8 0 0 1 9.4 -6.4"
        fill="none" stroke=${c.segment} stroke-width="2.5" stroke-linecap="round"></path>
    </g>
    <g transform="translate(${HEAD_X} ${HEAD_Y})">${headArt(mood, 3, 2.5)}</g>
    ${mood === 'asleep' ? svg`${zee(64, 14, 7, 2.5)}${zee(75, 4, 5, 2)}` : nothing}
  `;
}

/** The head fits the 32 box at this scale; its strokes are widened to stay 2 and 1.6. */
const HEAD_K = 0.6;

function head(mood: Mood): SVGTemplateResult {
  return svg`<g transform="translate(16 20) scale(${HEAD_K})">
      ${headArt(mood, n(2 / HEAD_K), n(1.6 / HEAD_K))}
    </g>
    ${mood === 'asleep' ? zee(26, 6.5, 4, 1.6) : nothing}
    ${mood === 'busy' ? line('M1 12 L4 12 M0.5 16 L4 16', 1.4, OUTLINE) : nothing}`;
}

export const rollipede: Creature = {
  id: 'rollipede',
  dexNo: 4,
  name: 'Rollipede',
  tag: 'STONE',
  blurb: 'Curls up when the sun gets too bright',
  body,
  head,
  matches: (m) => (m.domain === 'cover' || m.cardType?.endsWith('-covers') ? 3 : 0),
};

registerCreature(rollipede);
