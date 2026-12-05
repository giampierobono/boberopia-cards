import { nothing, svg, type SVGTemplateResult } from 'lit';

import { CHEEK, INK, n, stroke } from './art';
import type { Mood } from './types';

/*
 * The shared creature face, so the whole set reads as one family: dot eyes with a white
 * glint, blush cheeks and a small mouth, and the same five expressions everywhere. Each
 * creature places the face in its own box and picks its busy look; the eyes are always
 * one `creature-eyes` group so a resident can blink them.
 */

/** Where a face sits and how big it is. */
export interface FaceBox {
  /** Centre x. */
  readonly x: number;
  /** The eye line. */
  readonly y: number;
  /** Scale: 1 is the body size, about 0.66 a 32px head. */
  readonly k: number;
  /** Line width for the face strokes. */
  readonly lw: number;
}

/** How a creature looks when its device is working. */
export type BusyLook =
  /** Happy closed arcs and an open mouth: enjoying the job. */
  | 'joy'
  /** Brows pulled down, a tight mouth: concentrating. */
  | 'focus'
  /** Wide eyes and a small round "o" mouth: on it. */
  | 'oh';

export interface FaceOptions {
  /** Half the distance between the eyes, before scaling (9 by default). */
  readonly dx?: number;
  /** How far below the eye line the mouth sits, before scaling (8 by default). */
  readonly my?: number;
  /** How far out the cheeks sit, before scaling (16 by default). */
  readonly cheekDx?: number;
  /** Override the palette colour for the cheeks. */
  readonly cheekColor?: string;
  /** The busy expression ('focus' by default). */
  readonly busy?: BusyLook;
  /** The happy mouth: an open smile (default) or a thin smile line. */
  readonly smile?: 'open' | 'line';
  /** Leave the mouth out (a creature that draws its own, such as a beak). */
  readonly noMouth?: boolean;
}

/** The open mouth colour shared by every creature. */
export const MOUTH = '#E06A5A';

/** Two dot eyes with glints at x ± dx. */
export function dotEyes(f: FaceBox, dx: number, r = 3.5): SVGTemplateResult {
  const rr = r * f.k;
  return svg`<g class="creature-eyes">${[-dx, dx].map(
    (s) => svg`<circle cx=${n(f.x + s)} cy=${n(f.y)} r=${n(rr)} fill=${INK}></circle>
      <circle cx=${n(f.x + s + rr * 0.35)} cy=${n(f.y - rr * 0.35)} r=${n(rr * 0.36)}
        fill="#FFFFFF"></circle>`,
  )}</g>`;
}

/** An arc eye centred on cx: `down` is a closed, sleepy lid, otherwise a happy "^". */
export const arcEye = (f: FaceBox, cx: number, down: boolean): SVGTemplateResult => {
  const { y, k } = f;
  const d = down ? 4 * k : -4 * k;
  const y0 = down ? y : y + 1.5 * k;
  return stroke(
    `M${n(cx - 4 * k)} ${n(y0)} Q${n(cx)} ${n(y0 + d)} ${n(cx + 4 * k)} ${n(y0)}`,
    f.lw,
  );
};

/** X eyes for an offline creature. */
export const crossEyes = (f: FaceBox, dx: number): SVGTemplateResult => {
  const s = 3.2 * f.k;
  const cross = (cx: number): string =>
    `M${n(cx - s)} ${n(f.y - s)} L${n(cx + s)} ${n(f.y + s)} M${n(cx + s)} ${n(f.y - s)} L${n(cx - s)} ${n(f.y + s)}`;
  return svg`<g class="creature-eyes">${stroke(cross(f.x - dx), f.lw)}${stroke(cross(f.x + dx), f.lw)}</g>`;
};

/** Brows over eyes at x ± dx: `worried` raises the middle, otherwise they pull down. */
export const brows = (f: FaceBox, dx: number, worried: boolean): SVGTemplateResult => {
  const { x, y, k } = f;
  const by = y - 6.5 * k;
  const [outer, inner] = worried ? [1.5 * k, -2 * k] : [-2 * k, 1 * k];
  return svg`${stroke(`M${n(x - dx - 5 * k)} ${n(by + outer)} L${n(x - dx + 4 * k)} ${n(by + inner)}`, f.lw)}
    ${stroke(`M${n(x + dx + 5 * k)} ${n(by + outer)} L${n(x + dx - 4 * k)} ${n(by + inner)}`, f.lw)}`;
};

/** Blush cheeks at x ± cx, a little below the eye line. */
export const cheeks = (f: FaceBox, cx: number, color = CHEEK): SVGTemplateResult =>
  svg`${[-cx, cx].map(
    (s) =>
      svg`<circle cx=${n(f.x + s)} cy=${n(f.y + 5.5 * f.k)} r=${n(3.3 * f.k)}
        style="fill: ${color}"></circle>`,
  )}`;

/** The mouth for a mood at the mouth line `my`. */
function mouth(mood: Mood, f: FaceBox, my: number, o: FaceOptions): SVGTemplateResult {
  const { x, k } = f;
  const flat = stroke(`M${n(x - 3.5 * k)} ${n(my)} L${n(x + 3.5 * k)} ${n(my)}`, f.lw);
  const open = svg`<path d="M${n(x - 5.5 * k)} ${n(my - 2 * k)} Q${n(x)} ${n(my + 6.5 * k)} ${n(x + 5.5 * k)} ${n(my - 2 * k)} Z"
    fill=${MOUTH} stroke=${INK} stroke-width=${n(f.lw * 0.8)} stroke-linejoin="round"></path>`;
  const round = svg`<ellipse cx=${n(x)} cy=${n(my + 0.5 * k)} rx=${n(1.9 * k)} ry=${n(2.2 * k)}
    fill=${INK}></ellipse>`;
  switch (mood) {
    case 'happy':
      return o.smile === 'line'
        ? stroke(
            `M${n(x - 4 * k)} ${n(my - 1 * k)} Q${n(x)} ${n(my + 3.5 * k)} ${n(x + 4 * k)} ${n(my - 1 * k)}`,
            f.lw,
          )
        : open;
    case 'busy':
      return o.busy === 'joy' ? open : o.busy === 'oh' ? round : flat;
    case 'asleep':
      return svg`<circle cx=${n(x)} cy=${n(my + 0.5 * k)} r=${n(1.7 * k)} fill=${INK}></circle>`;
    case 'worried':
      return stroke(
        `M${n(x - 5 * k)} ${n(my + 1 * k)} q${n(2.5 * k)} ${n(-2.5 * k)} ${n(5 * k)} 0 q${n(2.5 * k)} ${n(2.5 * k)} ${n(5 * k)} 0`,
        f.lw,
      );
    case 'offline':
      return flat;
  }
}

/** The whole face for a mood, laid out in `f`. */
export function face(mood: Mood, f: FaceBox, o: FaceOptions = {}): SVGTemplateResult {
  const dx = (o.dx ?? 9) * f.k;
  const my = f.y + (o.my ?? 8) * f.k;
  const blush = mood === 'offline' ? nothing : cheeks(f, (o.cheekDx ?? 16) * f.k, o.cheekColor);
  const m = o.noMouth ? nothing : mouth(mood, f, my, o);
  let eyes: SVGTemplateResult;
  let extra: SVGTemplateResult | typeof nothing = nothing;
  switch (mood) {
    case 'happy':
      eyes = dotEyes(f, dx);
      break;
    case 'busy':
      if (o.busy === 'joy') {
        eyes = svg`<g class="creature-eyes">${arcEye(f, f.x - dx, false)}${arcEye(f, f.x + dx, false)}</g>`;
      } else {
        eyes = dotEyes(f, dx, o.busy === 'oh' ? 3.9 : 3.5);
        if (o.busy !== 'oh') extra = brows(f, dx, false);
      }
      break;
    case 'asleep':
      eyes = svg`<g class="creature-eyes">${arcEye(f, f.x - dx, true)}${arcEye(f, f.x + dx, true)}</g>`;
      break;
    case 'worried':
      eyes = dotEyes(f, dx);
      extra = brows(f, dx, true);
      break;
    case 'offline':
      eyes = crossEyes(f, dx);
      break;
  }
  return svg`${blush}${extra}${eyes}${m}`;
}
