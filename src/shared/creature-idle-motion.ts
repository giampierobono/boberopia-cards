import { css } from 'lit';

/** Small, anchored gestures between device reactions. Selectors only target resident artwork. */
export const creatureIdleMotionStyles = css`
  /* Keep the perch still. The moving parts below belong to the drawing, so live
     measurements (the gauge needle and water level) keep their actual values. */
  .peek .creature.mood-happy,
  .peek:not(.walking)[data-creature='tockle'] .creature.mood-busy {
    animation: none;
  }

  .peek .mood-happy .blockle-brick {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: blockle-seat-brick 5.9s ease-out -2s infinite;
  }
  @keyframes blockle-seat-brick {
    0%,
    28%,
    70%,
    100% {
      transform: none;
    }
    42% {
      transform: translate(-2px, -10px) rotate(-17deg);
    }
    52% {
      transform: translateY(-9px) rotate(3deg);
    }
    58% {
      transform: scale(1.15, 0.78);
    }
    63% {
      transform: scale(0.97, 1.06);
    }
  }

  .peek .mood-happy .fryble-drawer {
    animation: fryble-open 5.3s ease-in-out -1s infinite;
  }
  .peek .mood-happy .fryble-fries {
    animation: fryble-peek 5.3s ease-out -1s infinite;
  }
  @keyframes fryble-open {
    0%,
    19%,
    76%,
    100% {
      transform: none;
    }
    32%,
    64% {
      transform: translateY(6px);
    }
  }
  @keyframes fryble-peek {
    0%,
    25%,
    70%,
    100% {
      opacity: 0;
      transform: translateY(9px);
    }
    39% {
      opacity: 1;
      transform: translateY(1px);
    }
    48%,
    60% {
      opacity: 1;
      transform: translateY(3px);
    }
  }

  .peek .mood-happy .dampling-sip {
    transform-box: fill-box;
    transform-origin: center;
    animation: dampling-sip 4.3s ease-in-out -1s infinite;
  }
  @keyframes dampling-sip {
    0%,
    16% {
      opacity: 0;
      transform: translate(-7px, 6px) scale(0.3);
    }
    31% {
      opacity: 1;
      transform: translate(0, -4px);
    }
    52% {
      opacity: 1;
      transform: translate(10px, -10px);
    }
    63%,
    100% {
      opacity: 0;
      transform: translate(30px, -4px) scale(0.25);
    }
  }

  .peek .mood-happy .breezle-seed {
    animation: breezle-loft 5.6s ease-in-out -1.6s infinite;
  }
  @keyframes breezle-loft {
    0%,
    10% {
      opacity: 0;
      transform: translate(13px, 54px) rotate(-25deg);
    }
    20% {
      opacity: 1;
      transform: translate(17px, 45px) rotate(-35deg);
    }
    40% {
      opacity: 1;
      transform: translate(22px, 18px) rotate(65deg);
    }
    59% {
      opacity: 1;
      transform: translate(58px, 8px) rotate(160deg);
    }
    78%,
    100% {
      opacity: 0;
      transform: translate(87px, 27px) rotate(295deg);
    }
  }

  .peek .mood-happy .hootle-firefly {
    animation: hootle-firefly 6.7s ease-in-out -1s infinite;
  }
  .peek .mood-happy .hootle-pupil {
    animation: hootle-follow 6.7s ease-in-out -1s infinite;
  }
  @keyframes hootle-firefly {
    0%,
    8% {
      opacity: 0;
      transform: translate(12px, 43px);
    }
    19% {
      opacity: 1;
      transform: translate(16px, 30px);
    }
    33% {
      opacity: 1;
      transform: translate(9px, 23px);
    }
    48% {
      opacity: 1;
      transform: translate(28px, 8px);
    }
    65% {
      opacity: 1;
      transform: translate(74px, 10px);
    }
    82%,
    100% {
      opacity: 0;
      transform: translate(87px, 28px);
    }
  }
  @keyframes hootle-follow {
    0%,
    10%,
    87%,
    100% {
      transform: none;
    }
    22%,
    36% {
      transform: translate(-3px, -1px);
    }
    50% {
      transform: translate(-1px, -3px);
    }
    67%,
    76% {
      transform: translate(3px, -2px);
    }
  }

  .peek .mood-happy .scuttlebot-brush {
    transform-box: fill-box;
    transform-origin: center;
    animation: scuttlebot-whisk 4.2s ease-in-out infinite;
  }
  .peek .mood-happy .scuttlebot-crumb {
    animation: scuttlebot-collect 4.2s ease-in infinite;
  }
  @keyframes scuttlebot-whisk {
    0%,
    22% {
      transform: rotate(0);
    }
    66%,
    100% {
      transform: rotate(2turn);
    }
  }
  @keyframes scuttlebot-collect {
    0%,
    12% {
      opacity: 0;
      transform: none;
    }
    23% {
      opacity: 1;
      transform: none;
    }
    40% {
      opacity: 1;
      transform: translate(4px, -4px);
    }
    51% {
      opacity: 1;
      transform: translate(10px, 0);
    }
    62%,
    100% {
      opacity: 0;
      transform: translate(20px, -5px);
    }
  }

  .peek .mood-happy .thermole-inspect {
    transform-origin: 67px 49px;
    animation: thermole-read 6.4s ease-in-out -2.4s infinite;
  }
  @keyframes thermole-read {
    0%,
    18%,
    82%,
    100% {
      transform: none;
    }
    36%,
    58% {
      transform: translate(-5px, -5px) rotate(-31deg);
    }
    66% {
      transform: translate(-4px, -3px) rotate(-19deg);
    }
  }

  .peek .mood-happy .peeplet-count {
    transform-origin: 67px 46px;
    animation: peeplet-tap 4.9s ease-in-out -0.6s infinite;
  }
  @keyframes peeplet-tap {
    0%,
    19%,
    72%,
    100% {
      transform: none;
    }
    32%,
    49% {
      transform: rotate(68deg);
    }
    40%,
    56% {
      transform: rotate(108deg);
    }
  }

  .peek .mood-happy .rackoon-trays > :nth-child(2) {
    animation: rackoon-eject 6.1s ease-in-out -2.1s infinite;
  }
  @keyframes rackoon-eject {
    0%,
    22%,
    79%,
    100% {
      transform: none;
    }
    32% {
      transform: translateX(4px);
    }
    49%,
    66% {
      transform: translateX(13px);
    }
  }

  .peek .mood-happy .wiffle-dish-left,
  .peek .mood-happy .wiffle-dish-right {
    transform-origin: 36px 28px;
    animation: wiffle-tune 5.1s ease-out -1.8s infinite;
  }
  .peek .mood-happy .wiffle-dish-right {
    transform-origin: 60px 28px;
    animation-delay: -0.8s;
    animation-direction: reverse;
  }
  @keyframes wiffle-tune {
    0%,
    13%,
    77%,
    100% {
      transform: none;
    }
    22%,
    37% {
      transform: rotate(34deg);
    }
    44%,
    59% {
      transform: rotate(18deg);
    }
  }

  .peek :is(.mood-happy, .mood-busy) .tockle-hammer {
    transform-origin: 48px 16px;
    animation: tockle-strike 2s ease-in-out infinite;
  }
  @keyframes tockle-strike {
    0%,
    23%,
    51%,
    79%,
    100% {
      transform: none;
    }
    16% {
      transform: rotate(-48deg);
    }
    70% {
      transform: rotate(48deg);
    }
  }

  .peek .mood-happy .quillow-autograph {
    animation: quillow-write 6.3s linear -1s infinite;
  }
  .peek .mood-happy .quillow-pen {
    animation: quillow-script 6.3s linear -1s infinite;
  }
  .peek .mood-happy .quillow-ink {
    transform-origin: 40px 56px;
    animation: quillow-stroke 6.3s linear -1s infinite;
  }
  @keyframes quillow-write {
    0%,
    9%,
    88%,
    100% {
      opacity: 0;
    }
    16%,
    78% {
      opacity: 1;
    }
  }
  @keyframes quillow-script {
    0%,
    18% {
      transform: none;
    }
    28% {
      transform: translate(3px, -4px);
    }
    35% {
      transform: translate(5px, 0);
    }
    45% {
      transform: translate(8px, -3px);
    }
    51% {
      transform: translate(10px, -1px);
    }
    64% {
      transform: translate(15px, -2px);
    }
    76%,
    100% {
      transform: translate(16px, -7px);
    }
  }
  @keyframes quillow-stroke {
    0%,
    18% {
      transform: scaleX(0);
    }
    64%,
    100% {
      transform: scaleX(1);
    }
  }

  .peek
    :is(.mood-happy, .mood-busy)
    :is(
      .blockle-body-sprout,
      .breezle-sprout,
      .rollipede-feelers,
      .peeplet-frond,
      .quillow-fan,
      .thermole-pom,
      .fryble-knob
    ) {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: boberopia-part-sway 4s ease-in-out infinite;
    animation-duration: var(--boberopia-gesture-period, 4s);
  }

  .peek .blockle-body-sprout {
    --boberopia-gesture-left: rotate(-15deg);
    --boberopia-gesture-right: rotate(12deg);
    --boberopia-gesture-period: 5.3s;
  }

  .peek .mood-happy .breezle-sprout {
    --boberopia-gesture-left: rotate(15deg);
    --boberopia-gesture-right: rotate(-9deg);
    --boberopia-gesture-period: 3.5s;
  }

  .peek .rollipede-feelers {
    --boberopia-gesture-left: rotate(-12deg) scaleY(0.88);
    --boberopia-gesture-right: rotate(9deg);
    --boberopia-gesture-period: 2.9s;
  }

  .peek .peeplet-frond {
    --boberopia-gesture-left: rotate(8deg) scaleY(0.9);
    --boberopia-gesture-right: rotate(-11deg);
    --boberopia-gesture-period: 4.7s;
  }

  .peek .quillow-fan {
    --boberopia-gesture-left: scaleX(0.89) rotate(-5deg);
    --boberopia-gesture-right: scaleX(1.05) rotate(3deg);
    --boberopia-gesture-period: 5.9s;
  }

  .peek .thermole-pom {
    --boberopia-gesture-left: translate(-2px, -1px);
    --boberopia-gesture-right: translate(2px, 0);
    --boberopia-gesture-period: 5.1s;
  }

  .peek .fryble-knob {
    transform-origin: center;
    --boberopia-gesture-left: rotate(24deg);
    --boberopia-gesture-right: rotate(11deg);
    --boberopia-gesture-period: 4.3s;
  }

  .peek :is(.mood-happy, .mood-busy) .dampling-cloud {
    transform-box: fill-box;
    transform-origin: center bottom;
    animation: dampling-cloud-puff 3.9s ease-in-out infinite;
  }

  .peek .mood-busy .scuttlebot-brush {
    transform-box: fill-box;
    transform-origin: center;
    animation: boberopia-tool-turn 690ms linear infinite;
  }

  .peek .mood-busy .scuttlebot-brush + .scuttlebot-brush {
    animation-direction: reverse;
  }

  .peek :is(.mood-happy, .mood-busy) .glowmoth-body-wings {
    transform-box: fill-box;
    transform-origin: center;
    animation: glowmoth-wingbeat 3.8s ease-in-out infinite;
  }

  .peek :is(.mood-happy, .mood-busy) .glowmoth-body-aura {
    animation: glowmoth-body-glow 3.8s ease-in-out infinite;
  }

  .peek .mood-busy .tockle-key {
    transform-box: fill-box;
    transform-origin: left center;
    animation: tockle-wind 1s linear infinite;
    animation-timing-function: steps(2, end);
  }

  .peek :is(.mood-happy, .mood-busy) .rebootle-shell-arrow {
    transform-box: view-box;
    transform-origin: 48px 49px;
    animation: rebootle-ready 4.6s ease-in-out infinite;
  }

  @keyframes boberopia-part-sway {
    0%,
    62%,
    100% {
      transform: none;
    }
    74% {
      transform: var(--boberopia-gesture-left, rotate(-8deg));
    }
    87% {
      transform: var(--boberopia-gesture-right, rotate(6deg));
    }
  }

  @keyframes dampling-cloud-puff {
    0%,
    58%,
    100% {
      transform: none;
    }
    76% {
      transform: scale(1.09, 1.15);
    }
    88% {
      transform: scale(1.02, 0.96);
    }
  }

  @keyframes boberopia-tool-turn {
    to {
      transform: rotate(1turn);
    }
  }

  @keyframes glowmoth-wingbeat {
    0%,
    56%,
    100% {
      transform: scaleX(1);
    }
    62%,
    76% {
      transform: scaleX(0.7);
    }
    69%,
    83% {
      transform: scaleX(1.025);
    }
  }

  @keyframes glowmoth-body-glow {
    0%,
    56%,
    100% {
      opacity: 0.64;
    }
    75% {
      opacity: 1;
    }
  }

  @keyframes tockle-wind {
    0%,
    100% {
      transform: scaleY(1);
    }
    50% {
      transform: scaleY(0.42);
    }
  }

  .peek .mood-happy .rebootle-tuck {
    transform-origin: 48px 39px;
    animation: rebootle-tuck 4.6s ease-in-out infinite;
  }
  @keyframes rebootle-tuck {
    0%,
    45%,
    96%,
    100% {
      transform: none;
    }
    64%,
    82% {
      transform: translateY(6px) scale(0.84, 0.66);
    }
    90% {
      transform: translateY(-2px);
    }
  }

  .peek:not(.walking)[data-creature='glowmoth'] .mood-happy {
    animation: glowmoth-flight 6.8s ease-in-out -1s infinite;
  }
  @keyframes glowmoth-flight {
    0%,
    12%,
    83%,
    100% {
      transform: none;
    }
    27% {
      transform: translate(-6px, -4px) rotate(-8deg);
    }
    46% {
      transform: translate(-19px, 0) rotate(-12deg);
    }
    63% {
      transform: translate(-10px, -5px) rotate(9deg);
    }
  }

  @keyframes rebootle-ready {
    0%,
    66% {
      transform: rotate(0);
    }
    88%,
    100% {
      transform: rotate(360deg);
    }
  }
`;
