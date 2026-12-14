import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Wiffle (#012), the network creature: a wide, flat turquoise pebble with two feelers that
 * end in little open dishes tilted out to listen, flipper arms and a wavy band on its tummy. While it
 * is connected, signal arcs rise from the top of its head; asleep or offline they are gone.
 */

const BODY = '#86D9CE';
const DARK = '#4FB5A8';
const BELLY = '#D8F4EF';
const DISH = '#F3FBFA';

interface Colours {
  readonly body: string;
  readonly dark: string;
  readonly belly: string;
  readonly dish: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, dark: GREY_DARK, belly: GREY, dish: GREY }
    : { body: BODY, dark: DARK, belly: BELLY, dish: DISH };

/**
 * A dish feeler: a stalk from the head at (x0, y0) to a little open bowl at (x, y) with
 * radius r, tilted out by `s` (-1 left, 1 right), with its feed dot.
 */
const dish = (
  c: Colours,
  s: -1 | 1,
  x0: number,
  y0: number,
  x: number,
  y: number,
  r: number,
  w: number,
): SVGTemplateResult =>
  svg`${stroke(`M${x0} ${y0} Q${n(x0 + s * r * 0.2)} ${n(y + r)} ${x} ${n(y + r * 0.35)}`, w, OUTLINE)}
    <g transform="rotate(${s * 30} ${x} ${y})">
      <path d="M${n(x - r)} ${y} A${r} ${n(r * 0.75)} 0 0 0 ${n(x + r)} ${y} Z" fill=${c.dish}
        stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>
      <ellipse cx=${x} cy=${y} rx=${r} ry=${n(r * 0.28)} fill=${c.dark} stroke=${OUTLINE}
        stroke-width=${n(w * 0.8)}></ellipse>
      ${stroke(`M${x} ${y} L${x} ${n(y - r * 0.55)}`, n(w * 0.8), OUTLINE)}
      <circle cx=${x} cy=${n(y - r * 0.6)} r=${n(r * 0.2)} fill=${c.dish} stroke=${OUTLINE}
        stroke-width=${n(w * 0.6)}></circle>
    </g>`;

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const online = mood === 'happy' || mood === 'busy';
  const weak = mood === 'worried';
  return svg`
    <rect class="creature-foot-a" x="34" y="58" width="11" height="8" rx="4" fill=${c.dark}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="58" width="11" height="8" rx="4" fill=${c.dark}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <g class="wiffle-dish-left">${dish(c, -1, 36, 28, 24, 13, 8, 2.5)}</g>
    <g class="wiffle-dish-right">${dish(c, 1, 60, 28, 72, 13, 8, 2.5)}</g>
    <path d="M23 47 Q12 49 13 57 Q20 57 25 53 Z" fill=${c.dark} stroke=${OUTLINE} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <path d="M73 47 Q84 49 83 57 Q76 57 71 53 Z" fill=${c.dark} stroke=${OUTLINE} stroke-width="2.5"
      stroke-linejoin="round"></path>
    <path d="M20 50 C20 30 33 24 48 24 C63 24 76 30 76 50 C76 58 66 62 48 62 C30 62 20 58 20 50 Z"
      fill=${c.body} stroke=${OUTLINE} stroke-width="3" stroke-linejoin="round"></path>
    <path d="M26 53 q5.5 -4 11 0 t11 0 t11 0 t11 0 Q68 60 48 60.5 Q28 60 26 53 Z" fill=${c.belly}></path>
    ${mood === 'offline' ? nothing : svg`<ellipse cx="31" cy="34" rx="3" ry="5" fill="#FFFFFF" opacity="0.7"></ellipse>`}
    ${face(mood, { x: 48, y: 39, k: 0.85, lw: 2.5 }, { dx: 10, my: 7, cheekDx: 17, busy: 'joy' })}
    ${
      online
        ? svg`<g class="wiffle-signal">
          ${stroke('M42 17 Q48 12 54 17', 2.8, c.dark)}
          ${stroke('M37 12 Q48 3 59 12', 2.8, c.dark)}
        </g>`
        : nothing
    }
    ${weak ? stroke('M42 17 Q48 12 54 17', 2.8, c.dark) : nothing}
    ${mood === 'busy' ? stroke('M11 4 Q7 12 11 20 M85 4 Q89 12 85 20', 2.4, c.dark) : nothing}
    ${mood === 'asleep' ? svg`${zee(80, 36, 7, 2.5)}${zee(88, 29, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(84, 30, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const online = mood === 'happy' || mood === 'busy';
  return svg`
    ${dish(c, -1, 10, 13, 5, 6, 4.5, 1.4)}
    ${dish(c, 1, 22, 13, 27, 6, 4.5, 1.4)}
    <path d="M1.5 24 C1.5 14 8 11 16 11 C24 11 30.5 14 30.5 24 C30.5 29 24 31 16 31 C8 31 1.5 29 1.5 24 Z"
      fill=${c.body} stroke=${OUTLINE} stroke-width="2" stroke-linejoin="round"></path>
    ${face(mood, { x: 16, y: 20.5, k: 0.6, lw: 1.7 }, { dx: 10, my: 7, cheekDx: 16, busy: 'joy' })}
    ${online ? stroke('M12.5 7.5 Q16 4.5 19.5 7.5 M10 4 Q16 -0.5 22 4', 1.7, c.dark) : nothing}
    ${mood === 'worried' ? stroke('M12.5 7.5 Q16 4.5 19.5 7.5', 1.7, c.dark) : nothing}
    ${mood === 'asleep' ? zee(24, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 12, 6.5, 1.2) : nothing}
  `;
}

/** States of a link (a connectivity sensor) that has lost its connection. */
export const LOST_STATES: ReadonlySet<string> = new Set(['off', 'disconnected', 'down']);

const RULES: MatchRules = {
  idWords: [
    'wifi',
    'wan',
    'lan',
    'uplink',
    'internet',
    'network',
    'router',
    'ping',
    'vpn',
    'wireguard',
    'wg',
    'peer',
    'peers',
  ],
  cardTypes: ['uplink', 'wg-peers', 'lan-devices'],
  deviceClasses: ['connectivity'],
  icons: [
    'wifi',
    'wifi-strength-4',
    'lan',
    'lan-connect',
    'lan-disconnect',
    'router',
    'router-wireless',
    'router-network',
    'access-point',
    'access-point-network',
    'network',
    'ethernet',
    'vpn',
    'web',
    'earth',
    'cloud-check',
    'ip-network',
  ],
};

export const wiffle: Creature = {
  id: 'wiffle',
  dexNo: 12,
  name: 'Wiffle',
  tag: 'WATER',
  blurb: 'Listens for every little signal in the air',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
  say: ({ state, name }) =>
    state !== undefined && LOST_STATES.has(state.toLowerCase())
      ? `${name}: I lost the connection`
      : null,
};

registerCreature(wiffle);
