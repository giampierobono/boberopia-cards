import { css, unsafeCSS } from 'lit';

import { terminalHue } from './terminal-map';

/** A markup colour class: its terminal colour, mapped the same way as a config colour. */
const hue = (name: string) => unsafeCSS(terminalHue(name) ?? 'inherit');

/** The `t-` text sizes of the markup vocabulary, the same scale as the terminal's. */
export const MARKUP_SIZES = Object.freeze({
  't-xs': '0.8em',
  't-s': '0.9em',
  't-m': '1.15em',
  't-l': '1.5em',
  't-xl': '2.2em',
} as const);

const size = (cls: keyof typeof MARKUP_SIZES) => unsafeCSS(MARKUP_SIZES[cls]);

/**
 * The classes of the core's markup vocabulary (MARKUP_CLASSES) in pastel: the colour
 * classes take the mapped terminal hues without the neon glow, `alarm` and `blink` fade
 * (opacity only, and only when motion is welcome), and the `t-` classes size and lay out.
 */
export const markupStyles = css`
  .g {
    color: ${hue('green')};
    font-weight: 600;
  }
  .c {
    color: ${hue('cyan')};
    font-weight: 600;
  }
  .a {
    color: ${hue('amber')};
    font-weight: 600;
  }
  .r {
    color: ${hue('red')};
    font-weight: 600;
  }
  .d {
    color: ${hue('dim')};
  }
  .w {
    color: ${hue('bright')};
    font-weight: 700;
  }
  .ell {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }

  .t-xs {
    font-size: ${size('t-xs')};
  }
  .t-s {
    font-size: ${size('t-s')};
  }
  .t-m {
    font-size: ${size('t-m')};
  }
  .t-l {
    font-size: ${size('t-l')};
  }
  .t-xl {
    font-size: ${size('t-xl')};
  }
  .t-row {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1.2em;
  }
  .t-line {
    display: block;
  }
  .t-gap {
    margin-top: 6px;
  }
  .t-track {
    letter-spacing: 0.16em;
  }

  /* alarm and blink fade (opacity only) when motion is welcome; otherwise they stay solid. */
  @media (prefers-reduced-motion: no-preference) {
    .blink {
      animation: boberopia-markup-blink 1s steps(1) infinite;
    }
    .alarm {
      animation: boberopia-markup-alarm 0.8s ease-in-out infinite;
    }
    @keyframes boberopia-markup-blink {
      50% {
        opacity: 0.25;
      }
    }
    @keyframes boberopia-markup-alarm {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.3;
      }
    }
  }
`;
