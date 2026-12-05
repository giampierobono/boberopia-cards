import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Tockle (#013), the timekeeping creature: a round brass alarm clock with two bell ears,
 * a little striker between them, a cream dial for a face ringed by hour ticks, splayed
 * clock feet and a winding key for a tail. While a timer runs the bells ring; when the
 * time is up it frets.
 */

const CASE = '#E9BE5C';
const CASE_DARK = '#C99A3A';
const BELL = '#F6D77E';
const DIAL = '#FFF8EC';
const KEY = '#C99A3A';

interface Colours {
  readonly body: string;
  readonly dark: string;
  readonly bell: string;
  readonly dial: string;
  readonly key: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { body: GREY, dark: GREY_DARK, bell: GREY, dial: '#ECE7E0', key: GREY_DARK }
    : { body: CASE, dark: CASE_DARK, bell: BELL, dial: DIAL, key: KEY };

/** Twelve hour ticks on a dial centred on (x, y): long ticks at the quarters. */
const ticks = (x: number, y: number, r: number, w: number, color: string): SVGTemplateResult => {
  let d = '';
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    const inner = i % 3 === 0 ? r * 0.78 : r * 0.86;
    d += `M${n(x + Math.sin(a) * inner)} ${n(y - Math.cos(a) * inner)} L${n(x + Math.sin(a) * r)} ${n(y - Math.cos(a) * r)} `;
  }
  return stroke(d.trim(), w, color);
};

/** A bell dome over (x, y), radius r, tilted out by `s` (-1 left, 1 right). */
const bell = (c: Colours, x: number, y: number, r: number, s: -1 | 1, w: number) =>
  svg`<path d="M${n(x - r)} ${n(y + s * r * 0.25)} A${r} ${r} 0 0 1 ${n(x + r)} ${n(y - s * r * 0.25)} Z"
    fill=${c.bell} stroke=${OUTLINE} stroke-width=${w} stroke-linejoin="round"></path>`;

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const ringing = mood === 'busy' || mood === 'worried';
  return svg`
    ${stroke('M38 58 L33 66', 5, OUTLINE)}${stroke('M58 58 L63 66', 5, OUTLINE)}
    <ellipse class="creature-foot-a" cx="32" cy="66" rx="5" ry="3" fill=${c.dark} stroke=${OUTLINE}
      stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="64" cy="66" rx="5" ry="3" fill=${c.dark} stroke=${OUTLINE}
      stroke-width="2"></ellipse>
    <rect x="72" y="35" width="7" height="5" fill=${c.key} stroke=${OUTLINE} stroke-width="2"></rect>
    <path class="tockle-key" d="M79 37.5 L84 31 Q89 31 88 37.5 Q89 44 84 44 Z" fill=${c.key} stroke=${OUTLINE}
      stroke-width="2.5" stroke-linejoin="round"></path>
    <g class="tockle-hammer">${stroke('M45 15 L48 9 L51 15', 3, OUTLINE)}
    <circle cx="48" cy="8" r="3" fill=${c.dark} stroke=${OUTLINE} stroke-width="2"></circle></g>
    <g class="tockle-bell">${bell(c, 31, 16, 10, -1, 3)}</g>
    <g class="tockle-bell">${bell(c, 65, 16, 10, 1, 3)}</g>
    <circle cx="48" cy="38" r="25" fill=${c.body} stroke=${OUTLINE} stroke-width="3"></circle>
    <circle cx="48" cy="38" r="19" fill=${c.dial} stroke=${OUTLINE} stroke-width="2.5"></circle>
    ${ticks(48, 38, 17, 1.8, c.dark)}
    ${
      mood === 'offline'
        ? nothing
        : svg`<path d="M30 24 Q33 19 39 16" fill="none" stroke="#FFFFFF"
      stroke-width="2.5" stroke-linecap="round" opacity="0.8"></path>`
    }
    ${face(mood, { x: 48, y: 37, k: 0.8, lw: 2.4 }, { dx: 8, my: 7, cheekDx: 12, busy: 'oh' })}
    ${ringing ? stroke('M17 8 L13 4 M15 15 L9 14 M79 8 L83 4 M81 15 L87 14', 2.4, c.dark) : nothing}
    ${mood === 'asleep' ? svg`${zee(78, 52, 7, 2.5)}${zee(87, 45, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(16, 30, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${bell(c, 7, 7.5, 5.2, -1, 1.6)}
    ${bell(c, 25, 7.5, 5.2, 1, 1.6)}
    <circle cx="16" cy="18" r="13.5" fill=${c.body} stroke=${OUTLINE} stroke-width="2"></circle>
    <circle cx="16" cy="18" r="10.5" fill=${c.dial} stroke=${OUTLINE} stroke-width="1.5"></circle>
    ${ticks(16, 18, 9.5, 1.1, c.dark)}
    ${face(mood, { x: 16, y: 17.5, k: 0.5, lw: 1.5 }, { dx: 8, my: 7, cheekDx: 12, busy: 'oh' })}
    ${mood === 'busy' || mood === 'worried' ? stroke('M2 14 L0.5 13 M30 14 L31.5 13', 1.3, c.dark) : nothing}
    ${mood === 'asleep' ? zee(27, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 19, 6.5, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['timer', 'countdown', 'clock', 'stopwatch'],
  cardTypes: ['clock', 'countdown'],
  domains: ['timer'],
  icons: [
    'clock',
    'alarm-check',
    'alarm-snooze',
    'alarm-multiple',
    'alarm-plus',
    'timer',
    'timer-sand',
    'av-timer',
    'hourglass',
    'calendar-clock',
    'progress-clock',
  ],
};

export const tockle: Creature = {
  id: 'tockle',
  dexNo: 13,
  name: 'Tockle',
  tag: 'STONE',
  blurb: 'Counts every minute and rings right on time',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(tockle);
