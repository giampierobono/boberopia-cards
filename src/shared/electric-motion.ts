import { css, type CSSResult, unsafeCSS } from 'lit';

const treeCycle = css`7.2s`;

/** Two copies let a second activation replay the performance while the creature stays awake. */
function entrance(variant: 'a' | 'b'): CSSResult {
  const phase = unsafeCSS(variant);
  return css`
    .peek[data-reaction=${phase}] .treekachu-canopy {
      animation: treekachu-charge-${phase} 1050ms ease-in-out;
    }
    .peek[data-reaction=${phase}] :is(.treekachu-halo, .treekachu-sparks) {
      animation: treekachu-release-${phase} 1050ms ease-out;
    }
    .peek[data-reaction=${phase}] .treekachu-star {
      animation: treekachu-star-${phase} 1050ms ease-out;
    }
    .peek[data-reaction=${phase}] .plugsy-body {
      animation: plugsy-lean-${phase} 1050ms ease-in-out;
    }
    .peek[data-reaction=${phase}] .plugsy-cord {
      animation: plugsy-tail-${phase} 1050ms ease-in-out;
    }
    .peek[data-reaction=${phase}] .plugsy-heart {
      animation: plugsy-heart-${phase} 1050ms ease-out;
    }
    .peek[data-reaction=${phase}] .plugsy-face {
      animation: electric-face-${phase} 1050ms ease-in-out;
    }
    .peek[data-reaction=${phase}] .plugsy-grin {
      animation: electric-grin-${phase} 1050ms ease-in-out;
    }

    /* The one-shot wins during activation, then the running idle track is visible again. */
    .peek[data-reaction=${phase}] .treekachu-bulb-lit {
      animation:
        treekachu-light-up ${treeCycle} ease-out infinite backwards,
        treekachu-all-on-${phase} 1050ms ease-out;
      animation-delay: var(--boberopia-lamp-delay, 0s), 0s;
    }
    .peek[data-reaction=${phase}] .treekachu-star-lit {
      animation:
        treekachu-final-light ${treeCycle} ease-out infinite,
        treekachu-all-on-${phase} 1050ms ease-out;
    }
    .peek[data-reaction=${phase}] .treekachu-canopy .treekachu-face {
      animation:
        treekachu-resting-face ${treeCycle} linear infinite,
        electric-face-${phase} 1050ms ease-in-out;
    }
    .peek[data-reaction=${phase}] .treekachu-canopy .treekachu-grin {
      animation:
        treekachu-pleased ${treeCycle} linear infinite,
        electric-grin-${phase} 1050ms ease-in-out;
    }

    @keyframes treekachu-all-on-${phase} {
      12%,
      78% {
        opacity: 1;
      }
    }

    @keyframes treekachu-charge-${phase} {
      0%,
      100% {
        transform: none;
      }
      24% {
        transform: rotate(-6deg) scale(1.09, 0.88);
      }
      47% {
        transform: rotate(4deg) scale(0.98, 1.03);
      }
      71% {
        transform: rotate(-2deg);
      }
    }

    @keyframes treekachu-release-${phase} {
      0%,
      26%,
      100% {
        opacity: 0;
        transform: scale(0.74);
      }
      40% {
        opacity: 0.9;
        transform: scale(1.18);
      }
      66% {
        opacity: 0.42;
        transform: scale(1.3);
      }
    }

    @keyframes treekachu-star-${phase} {
      0%,
      100% {
        transform: none;
      }
      24% {
        transform: scale(0.9) rotate(-8deg);
      }
      44% {
        transform: scale(1.2) rotate(8deg);
      }
      73% {
        transform: scale(1.04);
      }
    }

    @keyframes plugsy-lean-${phase} {
      0%,
      100% {
        transform: none;
      }
      20% {
        transform: rotate(-9deg) scale(1.07, 0.93);
      }
      43% {
        transform: rotate(11deg) scale(0.98, 1.04);
      }
      65% {
        transform: rotate(-4deg);
      }
      83% {
        transform: rotate(2deg);
      }
    }

    @keyframes plugsy-tail-${phase} {
      0%,
      100% {
        transform: none;
      }
      21% {
        transform: rotate(12deg) scaleX(0.78);
      }
      44% {
        transform: rotate(-18deg) scaleX(1.12);
      }
      64% {
        transform: rotate(8deg) scaleX(0.93);
      }
      82% {
        transform: rotate(-3deg);
      }
    }

    @keyframes plugsy-heart-${phase} {
      0%,
      27% {
        opacity: 0;
        transform: translate(-6px, 3px) scale(0.35);
      }
      46% {
        opacity: 1;
        transform: translate(-2px, -2px) scale(1);
      }
      73% {
        opacity: 0.9;
        transform: translate(1px, -5px) scale(1.04);
      }
      100% {
        opacity: 0;
        transform: translate(3px, -9px) scale(0.78);
      }
    }

    @keyframes electric-face-${phase} {
      0%,
      28%,
      86%,
      100% {
        opacity: 1;
      }
      35%,
      76% {
        opacity: 0;
      }
    }

    @keyframes electric-grin-${phase} {
      0%,
      28%,
      86%,
      100% {
        opacity: 0;
      }
      35%,
      76% {
        opacity: 1;
      }
    }
  `;
}

export const electricMotionStyles = css`
  .peek:is([data-creature='plugsy'], [data-creature='treekachu'])
    .creature:is(.mood-happy, .mood-busy) {
    animation: none;
  }

  .peek .treekachu-canopy,
  .peek .plugsy-body {
    transform-box: fill-box;
    transform-origin: center bottom;
  }

  .peek :is(.treekachu-star, .treekachu-sparks, .treekachu-halo, .plugsy-heart) {
    transform-box: fill-box;
    transform-origin: center;
  }

  .peek .plugsy-cord {
    transform-box: fill-box;
    transform-origin: left center;
  }

  .peek .treekachu-sparks {
    opacity: 0;
  }

  /* One clock for the cheek spark, the three bulbs, the late star and the grin. */
  .peek .treekachu-cheek-spark {
    animation: treekachu-flying-spark ${treeCycle} ease-in infinite;
  }
  .peek .treekachu-bulb-lit {
    animation: treekachu-light-up ${treeCycle} ease-out infinite;
    animation-delay: var(--boberopia-lamp-delay, 0s);
    animation-fill-mode: backwards;
  }
  .peek .treekachu-bulb + .treekachu-bulb {
    --boberopia-lamp-delay: 0.48s;
  }
  .peek .treekachu-bulb + .treekachu-bulb + .treekachu-bulb {
    --boberopia-lamp-delay: 0.96s;
  }
  .peek .treekachu-nightlight {
    animation: treekachu-nightlight 2.4s ease-in-out infinite;
  }
  .peek .treekachu-star-lit,
  .peek .treekachu-star-rays {
    animation: treekachu-final-light ${treeCycle} ease-out infinite;
  }
  .peek .treekachu-canopy[data-treekachu-awake] .creature-eyes > circle {
    animation: treekachu-look-up ${treeCycle} ease-in-out infinite;
  }
  .peek .treekachu-canopy[data-treekachu-awake] .treekachu-face {
    animation: treekachu-resting-face ${treeCycle} linear infinite;
  }
  .peek .treekachu-canopy[data-treekachu-awake] .treekachu-grin {
    animation: treekachu-pleased ${treeCycle} linear infinite;
  }
  .peek :is(.mood-happy, .mood-busy) .treekachu-idle-trunk {
    transform-box: view-box;
    transform-origin: 48px 59px;
    animation: treekachu-branch-shake ${treeCycle} ease-in-out infinite;
  }

  @keyframes treekachu-flying-spark {
    0%,
    8% {
      opacity: 0;
      transform: none;
    }
    12% {
      opacity: 1;
      transform: translate(-2px, -1.8px);
    }
    17% {
      opacity: 1;
      transform: translate(-4px, 1px);
    }
    21% {
      opacity: 1;
      transform: translate(-1px, 5px);
    }
    23%,
    100% {
      opacity: 0;
      transform: translate(-1px, 6px);
    }
  }
  @keyframes treekachu-light-up {
    0%,
    19%,
    85%,
    100% {
      opacity: 0;
    }
    22%,
    76% {
      opacity: 1;
    }
  }
  @keyframes treekachu-look-up {
    0%,
    38%,
    69%,
    100% {
      transform: none;
    }
    43%,
    65% {
      transform: translate(0.3px, -2.35px);
    }
  }
  @keyframes treekachu-branch-shake {
    0%,
    49%,
    66%,
    100% {
      transform: none;
    }
    52% {
      transform: skewX(10deg) scale(1.05, 0.94);
    }
    55% {
      transform: skewX(-11deg);
    }
    59% {
      transform: skewX(6deg);
    }
    62% {
      transform: skewX(-2deg);
    }
  }
  @keyframes treekachu-final-light {
    0%,
    57%,
    92%,
    100% {
      opacity: 0;
    }
    61%,
    83% {
      opacity: 1;
    }
  }
  @keyframes treekachu-pleased {
    0%,
    61%,
    89%,
    100% {
      opacity: 0;
    }
    64%,
    85% {
      opacity: 1;
    }
  }
  @keyframes treekachu-resting-face {
    0%,
    61%,
    89%,
    100% {
      opacity: 1;
    }
    64%,
    85% {
      opacity: 0;
    }
  }
  @keyframes treekachu-nightlight {
    0%,
    100% {
      opacity: 0.16;
    }
    50% {
      opacity: 0.86;
    }
  }

  .peek :is(.mood-happy, .mood-busy) .plugsy-idle-body {
    transform-box: view-box;
    transform-origin: 48px 59px;
    animation: plugsy-idle-lean 4.8s ease-in-out infinite;
  }

  .peek .plugsy-idle-static {
    animation: plugsy-idle-fizz 4.8s ease-out infinite;
  }

  .peek :is(.mood-happy, .mood-busy) .plugsy-idle-cord {
    transform-box: view-box;
    transform-origin: 67px 52px;
    animation: plugsy-tail-idle 4.8s ease-in-out infinite;
  }

  .peek .plugsy-prong-arc {
    animation: plugsy-idle-fizz 4.8s ease-out infinite;
  }
  @keyframes plugsy-idle-lean {
    0%,
    24%,
    62%,
    100% {
      transform: none;
    }
    34% {
      transform: scale(1.09, 0.88);
    }
    42% {
      transform: scale(0.94, 1.08);
    }
    49% {
      transform: scale(1.035, 0.96);
    }
  }

  @keyframes plugsy-idle-fizz {
    0%,
    35%,
    60%,
    100% {
      opacity: 0;
    }
    42% {
      opacity: 0.88;
    }
    49% {
      opacity: 0.28;
    }
    53% {
      opacity: 0.76;
    }
  }

  @keyframes plugsy-tail-idle {
    0%,
    14%,
    72%,
    100% {
      transform: none;
    }
    31%,
    37% {
      transform: rotate(16deg) scaleX(0.56);
    }
    44% {
      transform: rotate(-32deg) scaleX(1.07);
    }
    54% {
      transform: rotate(-17deg) scaleX(0.94);
    }
  }

  ${entrance('a')}
  ${entrance('b')}
`;
