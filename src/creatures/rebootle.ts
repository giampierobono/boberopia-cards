import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, n, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore, SCORE } from './match';
import { registerCreature } from './registry';
import type { Creature, CreatureMatch, Mood } from './types';

/*
 * Rebootle (#014), the do-it-again creature: a cherry-red beetle with a round cream face,
 * two feelers that curl into little arrows, and a shell split down the middle with a cream
 * "go round again" arrow painted across it. It has six stubby legs. While a script or
 * restart runs, the arrow spins with motion marks around the shell.
 */

const SHELL = '#EE7466';
const SHELL_DARK = '#C9564A';
const FACE = '#FFF1E0';
const ARROW = '#FFF1E0';
const LEG = '#8A5A48';

interface Colours {
  readonly shell: string;
  readonly dark: string;
  readonly face: string;
  readonly arrow: string;
  readonly leg: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? { shell: GREY, dark: GREY_DARK, face: '#ECE7E0', arrow: '#ECE7E0', leg: GREY_DARK }
    : { shell: SHELL, dark: SHELL_DARK, face: FACE, arrow: ARROW, leg: LEG };

/**
 * A round "again" arrow centred on (x, y), radius r: three quarters of a ring with an
 * arrow head at its end.
 */
const again = (x: number, y: number, r: number, w: number, color: string): SVGTemplateResult => {
  const a0 = -Math.PI * 0.3;
  const a1 = Math.PI * 1.15;
  const p = (a: number, rr = r): string => `${n(x + Math.cos(a) * rr)} ${n(y + Math.sin(a) * rr)}`;
  const head = r * 0.55;
  return svg`${stroke(`M${p(a0)} A${r} ${r} 0 1 1 ${p(a1)}`, w, color)}
    <path d="M${p(a0, r - head)} L${p(a0, r + head)} L${p(a0 - 0.75)} Z" fill=${color}
      stroke=${color} stroke-width=${n(w * 0.5)} stroke-linejoin="round"></path>`;
};

/** A feeler from (x0, y0) curling out to an arrow tip; `s` is -1 left, 1 right. */
const feeler = (x0: number, y0: number, s: -1 | 1, k: number, w: number): SVGTemplateResult => {
  const x1 = x0 + s * 7 * k;
  const y1 = y0 - 9 * k;
  return svg`${stroke(`M${n(x0)} ${n(y0)} Q${n(x0 + s * 1 * k)} ${n(y1)} ${n(x1)} ${n(y1)}`, w, OUTLINE)}
    ${stroke(`M${n(x1 - s * 2.5 * k)} ${n(y1 - 2.5 * k)} L${n(x1)} ${n(y1)} L${n(x1 - s * 2.5 * k)} ${n(y1 + 2.5 * k)}`, w, OUTLINE)}`;
};

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  const busy = mood === 'busy';
  return svg`
    ${stroke('M30 50 L20 54 M31 57 L23 63 M66 50 L76 54 M65 57 L73 63', 3, c.leg)}
    <rect class="creature-foot-a" x="34" y="59" width="10" height="8" rx="4" fill=${c.leg}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="52" y="59" width="10" height="8" rx="4" fill=${c.leg}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <ellipse cx="48" cy="45" rx="23" ry="18" fill=${c.shell} stroke=${OUTLINE} stroke-width="3"></ellipse>
    ${stroke('M48 30 L48 62', 2.5, OUTLINE)}
    <g class="rebootle-shell-arrow">${again(48, 49, 7.5, 3, c.arrow)}</g>
    ${mood === 'offline' ? nothing : svg`<ellipse cx="33" cy="40" rx="3" ry="5" fill="#FFFFFF" opacity="0.6"></ellipse>`}
    <g class="rebootle-tuck">
    ${feeler(42, 14, -1, 1, 2.5)}${feeler(54, 14, 1, 1, 2.5)}
    <circle cx="48" cy="26" r="14" fill=${c.face} stroke=${OUTLINE} stroke-width="3"></circle>
    ${face(mood, { x: 48, y: 25, k: 0.75, lw: 2.3 }, { dx: 8, my: 6.5, cheekDx: 12.5, busy: 'focus' })}
    </g>
    ${busy ? stroke('M16 34 Q12 44 16 54 M80 34 Q84 44 80 54 M10 38 Q7 44 10 50 M86 38 Q89 44 86 50', 2.2, c.dark) : nothing}
    ${mood === 'asleep' ? svg`${zee(70, 8, 7, 2.5)}${zee(80, 1, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(68, 12, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <path d="M2 31 Q2 20 16 20 Q30 20 30 31 Z" fill=${c.shell} stroke=${OUTLINE} stroke-width="1.8"
      stroke-linejoin="round"></path>
    ${feeler(12.5, 8, -1, 0.6, 1.5)}${feeler(19.5, 8, 1, 0.6, 1.5)}
    <circle cx="16" cy="17" r="11" fill=${c.face} stroke=${OUTLINE} stroke-width="2"></circle>
    ${face(mood, { x: 16, y: 16.5, k: 0.55, lw: 1.6 }, { dx: 8, my: 6.5, cheekDx: 12.5, busy: 'focus' })}
    <g class="rebootle-arrow">${again(26.5, 26.5, 2.6, 1.4, mood === 'offline' ? GREY_DARK : SHELL_DARK)}</g>
    ${mood === 'asleep' ? zee(26, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29, 7, 6.5, 1.2) : nothing}
  `;
}

const RULES: MatchRules = {
  idWords: ['restart', 'reboot', 'reload', 'script', 'automation', 'routine'],
  cardTypes: ['restart-button'],
  domains: ['script', 'automation'],
  icons: [
    'restart',
    'reload',
    'refresh',
    'power-cycle',
    'power',
    'backup-restore',
    'script',
    'script-text',
    'play-circle',
    'gesture-tap-button',
    'button-pointer',
    'cog-play',
  ],
};

/**
 * Plain buttons score only SCORE.catchAll: a button is often an appliance's own control
 * (a start-cook button, say), so the appliance creature found from the id words or the
 * icon wins over Rebootle, which takes the buttons nothing else claims.
 */
const BUTTONS: ReadonlySet<string> = new Set(['button', 'input_button']);

const matches = (m: CreatureMatch): number =>
  Math.max(
    matchScore(m, RULES),
    m.domain !== undefined && BUTTONS.has(m.domain) ? SCORE.catchAll : 0,
  );

export const rebootle: Creature = {
  id: 'rebootle',
  dexNo: 14,
  name: 'Rebootle',
  tag: 'LEAF',
  blurb: 'Happy to go round and try it all again',
  body,
  head,
  matches,
};

registerCreature(rebootle);
