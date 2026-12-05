import { css, type CSSResult, unsafeCSS } from 'lit';

import { type PaletteToken, v } from './palette';

/** A palette token inside a `css` template: its variable with the hex fallback. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/**
 * The base sheet every card lists first: the font, the brick card, room above it for a
 * peeking creature, the core's fill-the-cell contract, the identity line and the
 * reduced-motion switch.
 */
export const boberopiaStyles = css`
  :host {
    display: block;
    box-sizing: border-box;
    /* The creature peeks over the card's top edge, inside the host box; the bottom
       padding keeps the 7px brick shadow inside it too. */
    padding-top: 34px;
    padding-bottom: 7px;
    font-family: 'Fredoka', 'Nunito', 'Segoe UI Rounded', system-ui, sans-serif;
    color: ${c('ink')};
  }
  /* Fill the grid cell when the core asks for it (bober-core fillsCell()). stretch
     leaves room for layout margins; 100% is the fallback. The host is border-box, so
     the card fills what is left below the creature's headroom. */
  :host([data-bober-fill]) {
    height: 100%;
    height: stretch;
  }
  :host([data-bober-fill]) ha-card {
    height: 100%;
  }
  ha-card {
    position: relative;
    box-sizing: border-box;
    padding: 16px;
    background: ${c('card')};
    border: 3px solid ${c('outline')};
    border-radius: 12px;
    box-shadow: 0 7px 0 ${c('outline')};
    color: ${c('ink')};
    font-size: 14px;
    line-height: 1.35;
    text-align: start;
    /* A creature may overlap the top edge. */
    overflow: visible;
  }

  :focus-visible {
    outline: 3px solid ${c('outline')};
    outline-offset: 2px;
  }

  /* Identity line: #004, the name, the type tag; the muted subtitle below. */
  .identity {
    display: flex;
    align-items: center;
    gap: 4px 8px;
    flex-wrap: wrap;
    margin-block-end: 8px;
  }
  .identity .dex {
    font-size: 13px;
    font-weight: 600;
    color: ${c('muted')};
  }
  .identity .name {
    font-size: 18px;
    font-weight: 700;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  /* The type supplies its own colours. */
  .identity .type-chip {
    display: inline-block;
    padding: 1px 10px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    line-height: 1.4;
    border: 2px solid ${c('outline')};
    border-radius: 999px;
  }
  .creature-blurb {
    flex-basis: 100%;
    min-width: 0;
    font-size: 13px;
    line-height: 1.35;
    color: ${c('muted')};
    overflow-wrap: anywhere;
  }
  .subtitle {
    margin-top: 2px;
    font-size: 13px;
    font-weight: 500;
    color: ${c('muted')};
  }

  /* Reduced motion: nothing moves anywhere in the shadow root; decorations stay put. */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;

/** Brick buttons: a solid shadow below that collapses when pressed. */
export const buttonStyles = css`
  .brick-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    box-sizing: border-box;
    min-height: 40px;
    padding: 7px 12px;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    color: ${c('ink')};
    background: ${c('cream')};
    border: 3px solid ${c('outline')};
    border-radius: 10px;
    box-shadow: 0 4px 0 ${c('outline')};
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .brick-btn.go {
    background: ${c('mint')};
  }
  .brick-btn.close {
    background: ${c('peach')};
  }
  .brick-btn.lit {
    background: ${c('butter')};
  }
  .brick-btn.off {
    background: ${c('beige')};
  }
  .brick-btn.neutral {
    background: ${c('cream')};
  }
  .brick-btn:active:not([disabled]) {
    transform: translateY(4px);
    box-shadow: 0 0 0 ${c('outline')};
  }
  .brick-btn[disabled] {
    opacity: 0.5;
    cursor: default;
  }
  /* The press squash eases only when motion is welcome. */
  @media (prefers-reduced-motion: no-preference) {
    .brick-btn {
      transition: transform 80ms ease-out;
    }
  }
`;

/** Energy bars: an outlined, fully rounded white track and a coloured fill. */
export const barStyles = css`
  .energy-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .energy-label {
    flex: none;
    min-width: 44px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: ${c('muted')};
  }
  .energy-value {
    flex: none;
    min-width: 44px;
    font-size: 14px;
    font-weight: 700;
    text-align: end;
  }
  .energy {
    flex: 1 1 auto;
    min-width: 0;
    height: 14px;
    border: 3px solid ${c('outline')};
    border-radius: 999px;
    background: #ffffff;
    overflow: hidden;
  }
  .energy .fill {
    height: 100%;
    border-radius: 999px;
  }
`;

/** A creature's speech bubble: cream, outlined, a tail on the left; it pops in when motion is welcome. */
export const bubbleStyles = css`
  /* The status region is the bubble row: a real box, always displayed (never
     display: none), that puts the bubble at its end. */
  .bubble-status {
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }
  .bubble {
    position: relative;
    padding: 8px 12px;
    font-size: 15px;
    font-weight: 600;
    background: ${c('cream')};
    border: 3px solid ${c('outline')};
    border-radius: 12px;
    transform-origin: left center;
  }
  .bubble[hidden] {
    display: none;
  }
  .bubble::before {
    content: '';
    position: absolute;
    left: -11px;
    top: 12px;
    width: 14px;
    height: 14px;
    background: ${c('cream')};
    border-left: 3px solid ${c('outline')};
    border-bottom: 3px solid ${c('outline')};
    transform: rotate(45deg);
  }
  /* It pops in only when motion is welcome. */
  @media (prefers-reduced-motion: no-preference) {
    .bubble {
      animation: boberopia-pop 180ms ease-out both;
    }
    @keyframes boberopia-pop {
      from {
        opacity: 0;
        transform: scale(0.85);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  }
`;

/** A creature drawing; `idle` adds a slow, small bob. */
export const creatureStyles = css`
  .creature {
    display: block;
  }
  /* It bobs only when motion is welcome. */
  @media (prefers-reduced-motion: no-preference) {
    .creature.idle {
      animation: boberopia-bob 3s ease-in-out infinite;
    }
    @keyframes boberopia-bob {
      0%,
      100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-2px);
      }
    }
  }
`;
