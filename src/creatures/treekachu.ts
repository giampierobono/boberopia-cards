import { nothing, svg, type SVGTemplateResult } from 'lit';

import { GREY, GREY_DARK, OUTLINE, stroke, zee } from './art';
import { face } from './face';
import { idWords, SCORE } from './match';
import { registerCreature } from './registry';
import type { Creature, Mood } from './types';

const CHRISTMAS_WORDS: readonly string[] = ['xmas', 'christmas'];

const STAR =
  'M16 0.9 L17.7 4.3 L21.5 4.8 L18.8 7.5 L19.4 11.2 L16 9.5 L12.6 11.2 L13.2 7.5 L10.5 4.8 L14.3 4.3 Z';
const GARLAND = [
  { x: 8, y: 28, colour: '#FF526A', glass: '#A64C58' },
  { x: 24, y: 24, colour: '#FFCE46', glass: '#BC9752' },
  { x: 10, y: 14, colour: '#56F2A5', glass: '#4E947B' },
] as const;

function garland(mood: Mood): SVGTemplateResult {
  const awake = mood === 'happy' || mood === 'busy';
  return svg`<path d="M4.5 26 Q11 32 23 25 Q29 21 21 20 Q12 19 9 14 Q9 12 15 10"
      fill="none" stroke=${mood === 'offline' ? GREY_DARK : '#477357'} stroke-width="1.1" stroke-linecap="round"></path>
    ${GARLAND.map(
      ({ x, y, colour, glass }, i) => svg`<g class="treekachu-bulb">
      <circle cx=${x} cy=${y} r="2.25" fill=${mood === 'offline' ? GREY_DARK : glass}
        stroke=${OUTLINE} stroke-width=".85"></circle>
      ${awake ? svg`<circle class="treekachu-bulb-lit" cx=${x} cy=${y} r="2.05" fill=${colour}></circle>` : nothing}
      ${mood === 'asleep' && i === 1 ? svg`<circle class="treekachu-nightlight" cx=${x} cy=${y} r="2" fill=${colour} opacity=".45"></circle>` : nothing}
      <circle cx=${x - 0.55} cy=${y - 0.65} r=".55" fill="#FFF6DD" opacity=".8"></circle>
    </g>`,
    )}`;
}

function head(mood: Mood): SVGTemplateResult {
  const offline = mood === 'offline';
  const lit = mood === 'happy' || mood === 'busy';
  const needles = offline ? GREY : '#83CA91';
  const star = offline ? GREY_DARK : lit ? '#FFE268' : '#D9C893';

  return svg`<g class="treekachu-canopy" ?data-treekachu-awake=${lit} transform=${mood === 'asleep' ? 'translate(0 3) scale(1 0.9)' : nothing}>
    <path d="M16 7 L22 13 L25 13 L23 17 L29 23 L24 23 L30 29 Q16 34 2 29 L8 23
      L3 23 L10 17 L7 15 L11 14 Z"
      fill=${needles} stroke=${OUTLINE} stroke-width="1.7" stroke-linejoin="round"></path>
    ${garland(mood)}
    ${lit ? svg`<circle class="treekachu-halo" cx="16" cy="5.5" r="6" fill="#FFE487" opacity="0"></circle>` : nothing}
    <g class="treekachu-star">
    <path d=${STAR} fill=${offline ? GREY_DARK : '#BCAB83'} stroke=${OUTLINE} stroke-width="1.2" stroke-linejoin="round"></path>
    ${
      lit
        ? svg`<path class="treekachu-star-lit" d=${STAR} fill="#FFE568"></path>
      <path class="treekachu-star-rays" d="M7.8 4.3 l-2 -.8 M8.7 8.5 l-2.1 1 M24.2 4.3 l2 -.8 M23.3 8.5 l2.1 1"
        fill="none" stroke="#D79121" stroke-width="1.3" stroke-linecap="round" opacity="0"></path>`
        : nothing
    }
    </g>
    <g class="treekachu-face">${face(mood, { x: 16, y: 18.5, k: 0.57, lw: 1.4 }, { cheekDx: 11, cheekColor: star, smile: 'line' })}</g>
    ${
      lit
        ? svg`<g class="treekachu-grin" opacity="0">
          ${stroke('M8.2 19 q2.8 -4 5.2 0 M18.6 19 q2.4 -4 5.2 0', 1.35)}
          <path d="M13.2 22 Q16 27 18.8 22 Z" fill="#E06A5A" stroke=${OUTLINE} stroke-width="1"></path>
          <circle cx="8.5" cy="21.4" r="1.5" fill="#FFE268"></circle>
          <circle cx="23.5" cy="21.4" r="1.5" fill="#FFE268"></circle>
        </g>`
        : nothing
    }
    ${
      lit
        ? svg`<path class="treekachu-cheek-spark" d="M10 19.7 l-2.7 2.4 1.5 .2 -1.1 2.6 3.5 -3 -1.5 -.2 Z"
      fill="#FFF280" stroke="#A65F2D" stroke-width=".65" stroke-linejoin="round" opacity="0"></path>`
        : nothing
    }
    ${
      lit
        ? svg`<g class="treekachu-sparks" fill="#FFE268" stroke=${OUTLINE} stroke-width="0.7"
          stroke-linejoin="round">
          <path d="M6 3 L1 8 H3.8 L2 13 L8 7 H5 Z"></path>
          <path d="M27.5 4 L24 8.5 H26.4 L25.4 13 L31 7.7 H28 Z"></path>
        </g>`
        : nothing
    }
  </g>`;
}

function body(mood: Mood): SVGTemplateResult {
  const feet = mood === 'offline' ? GREY_DARK : '#A87452';
  return svg`
    <ellipse class="creature-foot-a" cx="36" cy="61" rx="8" ry="5"
      fill=${feet} stroke=${OUTLINE} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="60" cy="61" rx="8" ry="5"
      fill=${feet} stroke=${OUTLINE} stroke-width="2"></ellipse>
    <g class="treekachu-idle-trunk">
      <g transform="translate(18 2) scale(1.875)">${head(mood)}</g>
    </g>
    ${mood === 'asleep' ? svg`${zee(73, 15, 7, 2.3)}${zee(83, 6, 5, 1.8)}` : nothing}
  `;
}

export const treekachu: Creature = {
  id: 'treekachu',
  dexNo: 16,
  name: 'Treekachu',
  tag: 'SPARK',
  blurb: 'Collects stray sparks to light its star',
  body,
  head,
  matches: ({ entityId, icon, domain }) => {
    const iconParts =
      icon
        ?.slice(icon.indexOf(':') + 1)
        .toLowerCase()
        .split('-') ?? [];
    const seasonal =
      (entityId && idWords(entityId).some((w) => CHRISTMAS_WORDS.includes(w))) ||
      iconParts.some((w) => CHRISTMAS_WORDS.includes(w));
    if (!seasonal) return 0;
    // Only an outlet or a light is the tree itself; a sensor that merely names it is not.
    return domain === 'switch' || domain === 'light' ? SCORE.domain + SCORE.idWord : SCORE.idWord;
  },
};

registerCreature(treekachu);
