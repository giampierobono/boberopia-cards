import { svg, type SVGTemplateResult } from 'lit';

import { v } from '../shared/palette';

/*
 * Shared drawing bits for every creature.
 *
 * Colour rule: shared palette colours (cheeks, the sleepy "z", the sweat drop) come from
 * v() and go in `style="fill: …"`; the outline, ink and each creature's own colours stay
 * literal hexes, so a creature's identity never shifts with the theme.
 */

/** The warm outline of every creature. */
export const OUTLINE = '#5A4636';
/** Eyes, mouths and other face lines. */
export const INK = '#4A3828';
/** Every offline creature is this grey. */
export const GREY = '#D9D2C8';
/** The darker grey for offline details. */
export const GREY_DARK = '#BDB4A8';
/** The creatures' blush. */
export const CHEEK = v('cheek');

/** Rounds to two decimals so the path data stays short. */
export const n = (x: number): number => Math.round(x * 100) / 100;

/** The "z" of a sleeping creature, drawn with paths, at (x, y) with height h. */
export const zee = (x: number, y: number, h: number, w: number): SVGTemplateResult =>
  svg`<path class="creature-zee" d="M${n(x)} ${n(y)} L${n(x + h)} ${n(y)} L${n(x)} ${n(y + h)} L${n(x + h)} ${n(y + h)}"
    fill="none" style="stroke: ${v('muted')}" stroke-width=${w} stroke-linecap="round"
    stroke-linejoin="round"></path>`;

/** A stroked, unfilled line with round caps and joins. */
export const stroke = (d: string, w: number, color = INK): SVGTemplateResult =>
  svg`<path d=${d} fill="none" stroke=${color} stroke-width=${w} stroke-linecap="round"
    stroke-linejoin="round"></path>`;

/** A sweat drop with its tip at (x, y), height h, in the shared sky colour. */
export const sweat = (x: number, y: number, h: number, w: number): SVGTemplateResult =>
  svg`<path d="M${n(x)} ${n(y)} q${n(h * 0.45)} ${n(h * 0.6)} 0 ${n(h)} q${n(-h * 0.45)} ${n(-h * 0.4)} 0 ${n(-h)} Z"
    style="fill: ${v('sky')}" stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>`;

/** A four-point sparkle centred on (x, y) with radius r, in butter yellow. */
export const sparkle = (x: number, y: number, r: number, w: number): SVGTemplateResult => {
  const q = n(r * 0.3);
  return svg`<path d="M${n(x)} ${n(y - r)} L${n(x + q)} ${n(y - q)} L${n(x + r)} ${n(y)} L${n(x + q)} ${n(y + q)}
    L${n(x)} ${n(y + r)} L${n(x - q)} ${n(y + q)} L${n(x - r)} ${n(y)} L${n(x - q)} ${n(y - q)} Z"
    fill="#FFD84D" stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>`;
};
