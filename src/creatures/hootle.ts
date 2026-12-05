import { nothing, svg, type SVGTemplateResult } from 'lit';

import { CHEEK, GREY, GREY_DARK, INK, n, OUTLINE, stroke, sweat, zee } from './art';
import { brows } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Hootle (#005), the watching creature: a round lavender night bird with two ear tufts,
 * one ordinary eye and one camera-lens eye, a small beak and a lighter tummy. A red dot
 * glows by its ear while it watches live, and its lens sends out little focus arcs when
 * it is recording. Asleep, the lens is covered by a lid.
 */

const BODY = '#CDB8F0';
const TUFT = '#B9A6DF';
const BELLY = '#E8DDFA';
const BEAK = '#FFB347';
const LENS = '#6FA8DC';
const LENS_RIM = '#3E3450';
const REC = '#FF5A5F';

interface Colours {
  readonly body: string;
  readonly tuft: string;
  readonly belly: string;
  readonly beak: string;
  readonly lens: string;
  readonly rim: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, tuft: GREY_DARK, belly: GREY, beak: GREY_DARK, lens: GREY, rim: GREY_DARK }
    : { body: BODY, tuft: TUFT, belly: BELLY, beak: BEAK, lens: LENS, rim: LENS_RIM };

/** The face geometry: the plain eye at (x - dx, y), the lens at (x + dx, y), scale k. */
interface OwlBox {
  readonly x: number;
  readonly y: number;
  readonly k: number;
  readonly lw: number;
}

/** Both eyes for a mood, as the one `creature-eyes` group. */
function eyes(mood: Mood, c: Colours, f: OwlBox): SVGTemplateResult {
  const { x, y, k, lw } = f;
  const dx = 10 * k;
  const ex = x - dx;
  const lx = x + dx;
  const rWhite = 7.5 * k;
  const rLens = 8.5 * k;
  const lid = (cx: number): SVGTemplateResult =>
    stroke(
      `M${n(cx - 4.5 * k)} ${n(y)} Q${n(cx)} ${n(y + 4.5 * k)} ${n(cx + 4.5 * k)} ${n(y)}`,
      lw,
    );
  const cross = (cx: number): SVGTemplateResult => {
    const s = 3.2 * k;
    return stroke(
      `M${n(cx - s)} ${n(y - s)} L${n(cx + s)} ${n(y + s)} M${n(cx + s)} ${n(y - s)} L${n(cx - s)} ${n(y + s)}`,
      lw,
    );
  };
  const white = svg`<circle cx=${n(ex)} cy=${n(y)} r=${n(rWhite)} fill="#FFFFFF" stroke=${OUTLINE}
    stroke-width=${n(lw * 0.8)}></circle>`;
  const lensRing = svg`<circle cx=${n(lx)} cy=${n(y)} r=${n(rLens)} fill=${c.rim} stroke=${OUTLINE}
    stroke-width=${n(lw * 0.8)}></circle>`;
  const lensOpen = svg`${lensRing}
    <circle cx=${n(lx)} cy=${n(y)} r=${n(5 * k)} fill=${c.lens}></circle>
    <circle cx=${n(lx)} cy=${n(y)} r=${n(2.2 * k)} fill=${c.rim}></circle>
    <circle cx=${n(lx + 2.4 * k)} cy=${n(y - 2.4 * k)} r=${n(1.5 * k)} fill="#FFFFFF"></circle>`;
  // A lid over the lens: the ring stays, the glass is covered in body colour.
  const lensShut = svg`${lensRing}
    <circle cx=${n(lx)} cy=${n(y)} r=${n(6 * k)} fill=${c.tuft}></circle>`;
  const pupil = (r: number): SVGTemplateResult =>
    svg`<circle cx=${n(ex + 0.5 * k)} cy=${n(y + 0.5 * k)} r=${n(r * k)} fill=${INK}></circle>
      <circle cx=${n(ex + 1.6 * k)} cy=${n(y - 0.8 * k)} r=${n(1.2 * k)} fill="#FFFFFF"></circle>`;
  switch (mood) {
    case 'happy':
    case 'worried':
      return svg`<g class="creature-eyes">${white}<g class="hootle-pupil">${pupil(3.6)}</g>${lensOpen}</g>`;
    case 'busy':
      return svg`<g class="creature-eyes">${white}${pupil(2.6)}${lensOpen}</g>`;
    case 'asleep':
      return svg`<g class="creature-eyes">${lid(ex)}${lensShut}${lid(lx)}</g>`;
    case 'offline':
      return svg`<g class="creature-eyes">${white}${cross(ex)}${lensShut}${cross(lx)}</g>`;
  }
}

/** The face: cheeks, brows when worried, the eyes and the beak. */
function face(mood: Mood, c: Colours, f: OwlBox): SVGTemplateResult {
  const { x, y, k } = f;
  const by = y + 9 * k;
  const blush =
    mood === 'offline'
      ? nothing
      : svg`${[-1, 1].map(
          (s) =>
            svg`<circle cx=${n(x + s * 17 * k)} cy=${n(y + 8.5 * k)} r=${n(3 * k)}
              style="fill: ${CHEEK}"></circle>`,
        )}`;
  const worried =
    mood === 'worried' ? brows({ x, y: y - 2.5 * k, k, lw: f.lw }, 10 * k, true) : nothing;
  const beak = svg`<path d="M${n(x - 3.8 * k)} ${n(by - 2 * k)} L${n(x + 3.8 * k)} ${n(by - 2 * k)} L${n(x)} ${n(by + 3.5 * k)} Z"
    fill=${c.beak} stroke=${OUTLINE} stroke-width=${n(f.lw * 0.8)} stroke-linejoin="round"></path>`;
  return svg`${blush}${worried}${eyes(mood, c, f)}${beak}`;
}

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const live = mood === 'happy' || mood === 'busy';
  return svg`
    ${
      mood === 'happy'
        ? svg`<g class="hootle-firefly" opacity="0">
      <circle r="4.3" fill="#FFE189" stroke=${OUTLINE} stroke-width="1.6"></circle>
      <path d="M-1 -3 q-5 -6 -6 -2 q1 3 6 3 M1 -3 q2 -6 5 -4 q2 3 -5 5" fill="#E0F5F4" stroke=${OUTLINE} stroke-width="1.2"></path></g>`
        : nothing
    }
    <ellipse class="creature-foot-a" cx="41" cy="63.5" rx="4.5" ry="3.5" fill=${c.beak}
      stroke=${OUTLINE} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="55" cy="63.5" rx="4.5" ry="3.5" fill=${c.beak}
      stroke=${OUTLINE} stroke-width="2"></ellipse>
    <g class="react-part hootle-reaction"><g class="hootle-tilt">
    <path d="M29 24 L25 6 L41 17 Z" fill=${c.tuft} stroke=${OUTLINE} stroke-width="3"
      stroke-linejoin="round"></path>
    <path d="M67 24 L71 6 L55 17 Z" fill=${c.tuft} stroke=${OUTLINE} stroke-width="3"
      stroke-linejoin="round"></path>
    <path d="M27 38 Q16 46 23 56 Q28 50 31 44 Z" fill=${c.tuft} stroke=${OUTLINE} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <path d="M69 38 Q80 46 73 56 Q68 50 65 44 Z" fill=${c.tuft} stroke=${OUTLINE} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <ellipse cx="48" cy="39" rx="22.5" ry="23.5" fill=${c.body} stroke=${OUTLINE}
      stroke-width="3"></ellipse>
    <ellipse cx="48" cy="52" rx="12" ry="8.5" fill=${c.belly}></ellipse>
    ${stroke('M42 51 q2 2 4 0 M50 51 q2 2 4 0 M46 55.5 q2 2 4 0', 1.8, c.tuft)}
    ${face(mood, c, { x: 48, y: 33, k: 1, lw: 2.5 })}
    </g></g>
    ${live ? svg`<circle cx="80" cy="12" r="4" fill=${REC} stroke=${OUTLINE} stroke-width="2"></circle>` : nothing}
    ${mood === 'busy' ? stroke('M74 25 Q78 33 74 41 M79 22 Q85 33 79 44', 2.2, c.lens) : nothing}
    ${mood === 'asleep' ? svg`${zee(75, 12, 7, 2.5)}${zee(85, 3, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(78, 18, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <path d="M6.5 11 L4 1.5 L12.5 7 Z" fill=${c.tuft} stroke=${OUTLINE} stroke-width="1.8"
      stroke-linejoin="round"></path>
    <path d="M25.5 11 L28 1.5 L19.5 7 Z" fill=${c.tuft} stroke=${OUTLINE} stroke-width="1.8"
      stroke-linejoin="round"></path>
    <ellipse cx="16" cy="18" rx="13.5" ry="12.5" fill=${c.body} stroke=${OUTLINE}
      stroke-width="2"></ellipse>
    ${face(mood, c, { x: 16, y: 15.5, k: 0.62, lw: 1.6 })}
    ${mood === 'happy' || mood === 'busy' ? svg`<circle cx="28.5" cy="27" r="2.3" fill=${REC} stroke=${OUTLINE} stroke-width="1.2"></circle>` : nothing}
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 12, 6, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  cardTypes: ['camera', 'gallery'],
  domains: ['camera', 'image'],
  icons: ['cctv', 'camera', 'webcam', 'video', 'doorbell-video', 'eye'],
};

export const hootle: Creature = {
  id: 'hootle',
  dexNo: 5,
  name: 'Hootle',
  tag: 'SPARK',
  blurb: 'Keeps watch at night, especially near the food bowl',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(hootle);
