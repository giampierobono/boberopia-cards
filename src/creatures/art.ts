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
  svg`<path d="M${n(x)} ${n(y)} L${n(x + h)} ${n(y)} L${n(x)} ${n(y + h)} L${n(x + h)} ${n(y + h)}"
    fill="none" style="stroke: ${v('muted')}" stroke-width=${w} stroke-linecap="round"
    stroke-linejoin="round"></path>`;
