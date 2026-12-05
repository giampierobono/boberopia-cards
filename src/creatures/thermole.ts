import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, INK, OUTLINE, stroke, sweat, zee } from './art';
import { face } from './face';
import { type MatchRules, matchScore } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

/*
 * Thermole (#007), the warmth-keeping creature: a round caramel mole in an orange knit
 * hat with a cream pompom, a big pink nose, pink digging paws and a little thermometer
 * hugged in one paw. Warm wavy lines rise beside it while the heating or cooling runs.
 */

const FUR = '#C9A083';
const BELLY = '#F4E1CC';
const HAT = '#F08A4B';
const CUFF = '#FFCBA8';
const POM = '#FFF8EC';
const NOSE = '#FF9FA8';
const PAW = '#F7B8B0';
const MERCURY = '#E8655A';
const WAVE = '#F4A270';

interface Colours {
  readonly fur: string;
  readonly belly: string;
  readonly hat: string;
  readonly cuff: string;
  readonly pom: string;
  readonly nose: string;
  readonly paw: string;
  readonly mercury: string;
}

const colours = (mood: Mood): Colours =>
  mood === 'offline'
    ? {
        fur: GREY,
        belly: GREY,
        hat: GREY_DARK,
        cuff: GREY,
        pom: GREY,
        nose: GREY_DARK,
        paw: GREY,
        mercury: GREY_DARK,
      }
    : {
        fur: FUR,
        belly: BELLY,
        hat: HAT,
        cuff: CUFF,
        pom: POM,
        nose: NOSE,
        paw: PAW,
        mercury: MERCURY,
      };

function body(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    ${mood === 'busy' ? svg`<g class="thermole-heat">${stroke('M12 52 q-3 -4 0 -8 q3 -4 0 -8 q-3 -4 0 -8 M20 48 q-3 -4 0 -8 q3 -4 0 -8', 2.5, WAVE)}</g>` : nothing}
    <rect class="creature-foot-a" x="34" y="58" width="11" height="9" rx="4" fill=${c.paw}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="58" width="11" height="9" rx="4" fill=${c.paw}
      stroke=${OUTLINE} stroke-width="2"></rect>
    <ellipse cx="48" cy="44" rx="22" ry="19" fill=${c.fur} stroke=${OUTLINE} stroke-width="3"></ellipse>
    <ellipse cx="48" cy="54" rx="13" ry="7.5" fill=${c.belly}></ellipse>
    <ellipse cx="27" cy="50" rx="5" ry="4" fill=${c.paw} stroke=${OUTLINE} stroke-width="2"></ellipse>
    <g class="thermole-inspect"><g class="react-part thermole-probe">
    <rect x="71" y="28" width="7" height="22" rx="3.5" fill="#FFFFFF" stroke=${OUTLINE} stroke-width="2"></rect>
    <rect x="73.2" y="36" width="2.6" height="14" rx="1.3" fill=${c.mercury}></rect>
    <circle cx="74.5" cy="52" r="4.5" fill=${c.mercury} stroke=${OUTLINE} stroke-width="2"></circle>
    <ellipse cx="69" cy="48" rx="5" ry="4" fill=${c.paw} stroke=${OUTLINE} stroke-width="2"></ellipse>
    </g></g>
    <circle class="thermole-pom" cx="48" cy="11" r="5.5" fill=${c.pom} stroke=${OUTLINE} stroke-width="2.5"></circle>
    <path d="M29 32 C29 12 67 12 67 32 Z" fill=${c.hat} stroke=${OUTLINE} stroke-width="3"
      stroke-linejoin="round"></path>
    ${stroke('M40 17 L40 30 M48 15.5 L48 30 M56 17 L56 30', 2, mood === 'offline' ? GREY : '#D9703A')}
    <rect x="26" y="28" width="44" height="8" rx="4" fill=${c.cuff} stroke=${OUTLINE}
      stroke-width="2.5"></rect>
    ${face(mood, { x: 48, y: 42, k: 0.75, lw: 2.5 }, { dx: 9, my: 10.5, cheekDx: 17, busy: 'focus', smile: 'line' })}
    <ellipse cx="48" cy="47.5" rx="4.5" ry="3.3" fill=${c.nose} stroke=${OUTLINE} stroke-width="2"></ellipse>
    ${mood === 'offline' ? nothing : svg`<circle cx="46.6" cy="46.5" r="1.1" fill="#FFFFFF"></circle>`}
    ${mood === 'asleep' ? svg`${zee(76, 10, 7, 2.5)}${zee(86, 1.5, 5, 2)}` : nothing}
    ${mood === 'worried' ? sweat(20, 24, 12, 2) : nothing}
  `;
}

function head(mood: Mood): SVGTemplateResult {
  const c = colours(mood);
  return svg`
    <ellipse cx="16" cy="20.5" rx="13.5" ry="10.5" fill=${c.fur} stroke=${OUTLINE} stroke-width="2"></ellipse>
    <circle cx="16" cy="3.2" r="2.8" fill=${c.pom} stroke=${OUTLINE} stroke-width="1.5"></circle>
    <path d="M5 13 C5 1 27 1 27 13 Z" fill=${c.hat} stroke=${OUTLINE} stroke-width="2"
      stroke-linejoin="round"></path>
    <rect x="3.5" y="10.5" width="25" height="5" rx="2.5" fill=${c.cuff} stroke=${OUTLINE}
      stroke-width="1.6"></rect>
    ${face(mood, { x: 16, y: 20, k: 0.55, lw: 1.6 }, { dx: 10, my: 11, cheekDx: 19, busy: 'focus', smile: 'line' })}
    <ellipse cx="16" cy="24" rx="3" ry="2.2" fill=${c.nose} stroke=${OUTLINE} stroke-width="1.3"></ellipse>
    ${mood === 'asleep' ? zee(26.5, 0.5, 4, 1.5) : nothing}
    ${mood === 'worried' ? sweat(29.5, 12, 6, 1.2) : nothing}
    ${mood === 'busy' ? stroke('M1.5 28 q-1.5 -2 0 -4 q1.5 -2 0 -4', 1.3, INK) : nothing}
  `;
}

const RULES: MatchRules = {
  cardTypes: ['setpoint'],
  domains: ['climate', 'water_heater'],
  deviceClasses: ['temperature'],
  icons: [
    'thermometer',
    'thermostat',
    'radiator',
    'heat-wave',
    'heating-coil',
    'snowflake',
    'fire',
    'air-conditioner',
    'hvac',
    'water-boiler',
  ],
};

export const thermole: Creature = {
  id: 'thermole',
  dexNo: 7,
  name: 'Thermole',
  tag: 'HEAT',
  blurb: 'Keeps every room just the right warm',
  body,
  head,
  matches: (m) => matchScore(m, RULES),
};

registerCreature(thermole);
