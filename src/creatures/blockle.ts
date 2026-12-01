import { nothing, svg, type SVGTemplateResult } from 'lit';

import { v } from '../shared/palette';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Blockle (#000), the fallback creature: a small cream brick with two studs on top, a
 * leaf sprout between them and stubby feet. Only its face changes with the mood, and it
 * turns grey when offline.
 */

/** The outline and face lines (the art contract's fixed hexes). Theme-able colours go in
 * `style`, not in presentation attributes, so the theme variables resolve in every browser. */
const OUTLINE = '#5A4636';
const INK = '#4A3828';
/** The cream brick. */
const BRICK = '#FBE5BE';
/** Every offline creature is this grey. */
const GREY = '#D9D2C8';
const GREY_DARK = '#BDB4A8';
/** The open mouth and the sleepy "z". */
const MOUTH = '#E06A5A';

/** Rounds to two decimals so the path data stays short. */
const n = (x: number): number => Math.round(x * 100) / 100;

/** Where a face sits and how big it is: centre x, eye line y, scale. */
interface FaceBox {
  readonly x: number;
  readonly y: number;
  readonly k: number;
  /** Line width for the face strokes. */
  readonly lw: number;
}

/** Two dot eyes, each with a white glint. */
function dotEyes(f: FaceBox, dx: number): SVGTemplateResult {
  const r = 3.5 * f.k;
  return svg`${[-dx, dx].map(
    (s) => svg`<circle cx=${n(f.x + s)} cy=${n(f.y)} r=${n(r)} fill=${INK}></circle>
      <circle cx=${n(f.x + s + r * 0.35)} cy=${n(f.y - r * 0.35)} r=${n(r * 0.36)}
        fill="#FFFFFF"></circle>`,
  )}`;
}

/** A stroked, unfilled line in the face colour. */
const line = (d: string, f: FaceBox, color = INK): SVGTemplateResult =>
  svg`<path d=${d} fill="none" stroke=${color} stroke-width=${f.lw} stroke-linecap="round"
    stroke-linejoin="round"></path>`;

/** The face for a mood, laid out in `f`. */
function face(mood: Mood, f: FaceBox): SVGTemplateResult {
  const { x, y, k } = f;
  const dx = 9 * k; // eye half-spacing
  const my = y + 8 * k; // mouth line
  const cheeks =
    mood === 'offline'
      ? nothing
      : svg`<circle cx=${n(x - 16 * k)} cy=${n(y + 6 * k)} r=${n(3.5 * k)} style="fill: ${v('cheek')}"></circle>
          <circle cx=${n(x + 16 * k)} cy=${n(y + 6 * k)} r=${n(3.5 * k)} style="fill: ${v('cheek')}"></circle>`;

  switch (mood) {
    case 'happy':
      // Open smile.
      return svg`${cheeks}${dotEyes(f, dx)}
        <path d="M${n(x - 6 * k)} ${n(my - 2 * k)} Q${n(x)} ${n(my + 7 * k)} ${n(x + 6 * k)} ${n(my - 2 * k)} Z"
          fill=${MOUTH} stroke=${INK} stroke-width=${n(f.lw * 0.8)} stroke-linejoin="round"></path>`;
    case 'busy': {
      // Focused: brows pulled down towards the middle over the eyes, a tight mouth.
      const by = y - 6 * k;
      return svg`${cheeks}
        ${line(`M${n(x - dx - 5 * k)} ${n(by - 2 * k)} L${n(x - dx + 4 * k)} ${n(by + 1 * k)}`, f)}
        ${line(`M${n(x + dx + 5 * k)} ${n(by - 2 * k)} L${n(x + dx - 4 * k)} ${n(by + 1 * k)}`, f)}
        ${dotEyes(f, dx)}
        ${line(`M${n(x - 3.5 * k)} ${n(my)} L${n(x + 3.5 * k)} ${n(my)}`, f)}`;
    }
    case 'asleep': {
      // Closed eyes as downward arcs, a small round mouth.
      const arc = (cx: number): string =>
        `M${n(cx - 4 * k)} ${n(y)} Q${n(cx)} ${n(y + 4 * k)} ${n(cx + 4 * k)} ${n(y)}`;
      return svg`${cheeks}${line(arc(x - dx), f)}${line(arc(x + dx), f)}
        <circle cx=${n(x)} cy=${n(my + 0.5 * k)} r=${n(1.8 * k)} fill=${INK}></circle>`;
    }
    case 'worried': {
      // Brows raised in the middle, a wobbly mouth.
      const by = y - 7 * k;
      return svg`${cheeks}
        ${line(`M${n(x - dx - 5 * k)} ${n(by + 1.5 * k)} L${n(x - dx + 4 * k)} ${n(by - 2 * k)}`, f)}
        ${line(`M${n(x + dx + 5 * k)} ${n(by + 1.5 * k)} L${n(x + dx - 4 * k)} ${n(by - 2 * k)}`, f)}
        ${dotEyes(f, dx)}
        ${line(
          `M${n(x - 6 * k)} ${n(my + 1 * k)} q${n(3 * k)} ${n(-3 * k)} ${n(6 * k)} 0 q${n(3 * k)} ${n(3 * k)} ${n(6 * k)} 0`,
          f,
        )}`;
    }
    case 'offline': {
      // X eyes and a flat mouth; no cheeks.
      const s = 3.2 * k;
      const cross = (cx: number): string =>
        `M${n(cx - s)} ${n(y - s)} L${n(cx + s)} ${n(y + s)} M${n(cx + s)} ${n(y - s)} L${n(cx - s)} ${n(y + s)}`;
      return svg`${line(cross(x - dx), f)}${line(cross(x + dx), f)}
        ${line(`M${n(x - 4 * k)} ${n(my)} L${n(x + 4 * k)} ${n(my)}`, f)}`;
    }
  }
}

/** The colours of the brick and its sprout for a mood. */
function colours(mood: Mood): { brick: string; leaf: string; leafDark: string } {
  return mood === 'offline'
    ? { brick: GREY, leaf: GREY_DARK, leafDark: GREY_DARK }
    : { brick: BRICK, leaf: v('leaf'), leafDark: v('leafDark') };
}

/** The "z" of a sleeping creature, drawn with paths, at (x, y) with height h. */
const zee = (x: number, y: number, h: number, w: number): SVGTemplateResult =>
  svg`<path d="M${n(x)} ${n(y)} L${n(x + h)} ${n(y)} L${n(x)} ${n(y + h)} L${n(x + h)} ${n(y + h)}"
    fill="none" style="stroke: ${v('muted')}" stroke-width=${w} stroke-linecap="round"
    stroke-linejoin="round"></path>`;

/** A sweat drop with its tip at (x, y), height h. */
const drop = (x: number, y: number, h: number, w: number): SVGTemplateResult =>
  svg`<path d="M${n(x)} ${n(y)} q${n(h * 0.45)} ${n(h * 0.6)} 0 ${n(h)} q${n(-h * 0.45)} ${n(-h * 0.4)} 0 ${n(-h)} Z"
    style="fill: ${v('sky')}" stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>`;

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <path d="M48 25 C48 20 47 16 48 12" fill="none" stroke=${OUTLINE} stroke-width="2.5"
      stroke-linecap="round"></path>
    <path d="M48 15 C42 16 37 12 37 7 C43 6 48 10 48 15 Z" style="fill: ${c.leafDark}"
      stroke=${OUTLINE} stroke-width="2" stroke-linejoin="round"></path>
    <path d="M48 13 C51 8 57 6 61 9 C58 14 53 15 48 13 Z" style="fill: ${c.leaf}"
      stroke=${OUTLINE} stroke-width="2" stroke-linejoin="round"></path>
    <rect x="29" y="17" width="13" height="10" rx="3" style="fill: ${c.brick}" stroke=${OUTLINE}
      stroke-width="3"></rect>
    <rect x="54" y="17" width="13" height="10" rx="3" style="fill: ${c.brick}" stroke=${OUTLINE}
      stroke-width="3"></rect>
    <rect x="33" y="58" width="10" height="9" rx="3" fill=${OUTLINE}></rect>
    <rect x="53" y="58" width="10" height="9" rx="3" fill=${OUTLINE}></rect>
    <rect x="20" y="24" width="56" height="38" rx="10" style="fill: ${c.brick}" stroke=${OUTLINE}
      stroke-width="3"></rect>
    ${mood === 'offline' ? nothing : svg`<rect x="26" y="29" width="10" height="3" rx="1.5" fill="#FFFFFF" opacity="0.7"></rect>`}
    ${face(mood, { x: 48, y: 40, k: 1, lw: 2.5 })}
    ${mood === 'asleep' ? svg`${zee(76, 14, 7, 2.5)}${zee(85, 4, 5, 2)}` : nothing}
    ${mood === 'busy' ? drop(81, 22, 14, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <path d="M16 9 C16 6 15.5 4 16 2.5" fill="none" stroke=${OUTLINE} stroke-width="1.6"
      stroke-linecap="round"></path>
    <path d="M16 5 C13 5 11 3 11 1.5 C14 1.5 16 3 16 5 Z" style="fill: ${c.leafDark}" stroke=${OUTLINE}
      stroke-width="1.2" stroke-linejoin="round"></path>
    <rect x="6" y="5.5" width="7" height="6" rx="2" style="fill: ${c.brick}" stroke=${OUTLINE}
      stroke-width="2"></rect>
    <rect x="19" y="5.5" width="7" height="6" rx="2" style="fill: ${c.brick}" stroke=${OUTLINE}
      stroke-width="2"></rect>
    <rect x="2" y="9" width="28" height="21" rx="6" style="fill: ${c.brick}" stroke=${OUTLINE}
      stroke-width="2"></rect>
    ${face(mood, { x: 16, y: 18, k: 0.66, lw: 1.8 })}
    ${mood === 'asleep' ? zee(25, 1, 4.5, 1.6) : nothing}
    ${mood === 'busy' ? drop(28.5, 1, 7.5, 1.4) : nothing}
  `;
}

export const blockle: Creature = {
  id: 'blockle',
  dexNo: 0,
  name: 'Blockle',
  tag: 'STONE',
  blurb: 'Holds the house together, one brick at a time',
  body,
  head,
  // The fallback: never a match, so it is picked only when nothing else fits.
  matches: () => 0,
};

registerCreature(blockle);
