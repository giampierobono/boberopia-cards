import '../creatures/index';

import { CameraCardLogic, type CameraModel, type CameraPtz } from 'bober-core/cards/camera';
import { formatClock } from 'bober-core/format';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';

import { creatureFor } from '../creatures/registry';
import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { boberopiaStyles, bubbleStyles, buttonStyles, creatureStyles } from '../shared/styles';
import { capitalize } from '../shared/words';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The label on the screen when the config sets none. */
export const DEFAULT_LABEL = 'Cam';

const OFFLINE_BUBBLE = "I can't see anything";

/** The card's padding: the frame starts this far inside the card's outline. */
const CARD_PAD = 12;

/**
 * How far Hootle's track sits above the top of the card's padding box. Its feet end
 * 67px down its 72px drawing, so this lands them on the frame's 3px top outline.
 */
const PERCH_TOP = 52;

const PTZ_BUTTONS: { key: keyof CameraPtz; icon: string; title: string }[] = [
  { key: 'left', icon: '◀', title: 'Pan left' },
  { key: 'up', icon: '▲', title: 'Tilt up' },
  { key: 'down', icon: '▼', title: 'Tilt down' },
  { key: 'right', icon: '▶', title: 'Pan right' },
];

/** How the camera looks in Boberopia. */
export interface CameraLook {
  /** Hootle's mood: happy while the camera gives a picture, asleep when off, else offline. */
  mood: Mood;
  /** The status word on the screen: `Live`, `Off` or `Offline`. */
  status: string;
  /** The raw state with a capital first letter, e.g. `Streaming`. */
  stateText: string;
  /** What Hootle says, or `null`: only an unavailable camera gets a bubble. */
  bubble: string | null;
}

/** The Boberopia look of a camera model. */
export function cameraLook(m: CameraModel): CameraLook {
  const mood: Mood = m.live ? 'happy' : m.state === 'off' ? 'asleep' : 'offline';
  return {
    mood,
    status: m.live ? 'Live' : mood === 'asleep' ? 'Off' : 'Offline',
    stateText: capitalize(m.state),
    bubble: m.state === 'unavailable' ? `${m.name}: ${OFFLINE_BUBBLE}` : null,
  };
}

/**
 * A live camera in a brick frame, with Hootle perched on the frame's top edge. Small
 * pills on the screen show whether it is live, the label and the clock; the name and the
 * state sit under the frame, then the optional pan/tilt pad. The stream is Home
 * Assistant's own `picture-entity` card, which the core creates once and only feeds
 * `hass` afterwards.
 */
export class BoberopiaCameraCard extends CameraCardLogic {
  static override cardType = 'boberopia-camera';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    css`
      ha-card.camera {
        padding: ${CARD_PAD}px;
      }
      .camera .identity {
        margin-block-end: 16px;
      }
      /* Hootle stays parked on the right, feet on the frame's top edge. */
      .camera .peek {
        top: -${PERCH_TOP}px;
        left: ${CARD_PAD}px;
        right: ${CARD_PAD + 6}px;
      }

      /* The brick frame: warm wood with mortar lines, the outline and a brick shadow. */
      .frame {
        position: relative;
        padding: 7px;
        border: 3px solid ${c('outline')};
        border-radius: 12px;
        box-shadow: 0 4px 0 ${c('outline')};
        background-color: ${c('wood')};
        background-image:
          linear-gradient(rgba(90, 70, 54, 0.22) 2px, transparent 2px),
          linear-gradient(90deg, rgba(90, 70, 54, 0.22) 2px, transparent 2px);
        background-size: 26px 13px;
        background-position: -1px -1px;
      }
      .screen {
        position: relative;
        container-type: inline-size;
        overflow: hidden;
        border: 3px solid ${c('outline')};
        border-radius: 7px;
        background: #2b2333;
        /* Its own layer: the stream repaints without touching the card around it. */
        isolation: isolate;
      }
      /* The picture-entity card's own ha-card, flattened through the variables it reads. */
      .cam {
        --ha-card-border-width: 0;
        --ha-card-border-radius: 0;
        --ha-card-box-shadow: none;
        --ha-card-background: #2b2333;
        min-width: 0;
      }
      .placeholder {
        aspect-ratio: 16 / 9;
        background: linear-gradient(160deg, #3d3350, #241d2c);
      }

      /* Pills on the screen: whether it is live, the label, the clock. */
      .hud {
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
      }
      /* The pills share the top row; the status pill gives way first. */
      .pills {
        position: absolute;
        top: 8px;
        left: 8px;
        right: 8px;
        display: flex;
        justify-content: space-between;
        gap: 6px;
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-width: 0;
        padding: 1px 8px;
        font-size: 12px;
        font-weight: 600;
        line-height: 18px;
        white-space: nowrap;
        color: ${c('ink')};
        background: ${c('cream')};
        border: 2px solid ${c('outline')};
        border-radius: 999px;
      }
      .status {
        flex: 0 1 auto;
        overflow: hidden;
      }
      .status-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .clock {
        flex: none;
        font-variant-numeric: tabular-nums;
      }
      /* A small screen keeps the status word and the clock; a tiny one (two cameras side
         by side on a phone) keeps the dot and the clock. */
      @container (max-width: 199px) {
        .label {
          display: none;
        }
      }
      @container (max-width: 159px) {
        .status-text {
          display: none;
        }
        .status {
          padding-inline: 6px;
        }
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: ${c('alert')};
        box-shadow: 0 0 0 1.5px ${c('outline')};
      }
      .down .dot {
        background: ${c('beige')};
      }

      /* No picture: a quiet night panel with what the camera says. */
      .nosig {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 0 12px;
        text-align: center;
        color: #f3ecff;
        background:
          radial-gradient(circle at 22% 30%, rgba(255, 255, 255, 0.5) 0 1px, transparent 1.5px),
          radial-gradient(circle at 74% 22%, rgba(255, 255, 255, 0.4) 0 1px, transparent 1.5px),
          radial-gradient(circle at 62% 72%, rgba(255, 255, 255, 0.35) 0 1px, transparent 1.5px),
          linear-gradient(160deg, #3d3350, #241d2c);
      }
      .nosig.offline {
        filter: grayscale(1);
      }
      .nosig-title {
        font-size: 16px;
        font-weight: 700;
      }
      .nosig-state {
        font-size: 13px;
        opacity: 0.8;
      }

      /* Under the frame: the camera name and its state. */
      .caption {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-top: 12px;
        padding: 0 2px;
      }
      .cam-name {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 16px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cam-state {
        flex: none;
        font-size: 13px;
        font-weight: 600;
        color: ${c('muted')};
      }

      .ptz {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
        margin-top: 10px;
        padding-bottom: 4px;
      }
      .ptz .brick-btn {
        min-width: 0;
        padding-inline: 4px;
      }
      .glyph {
        font-size: 14px;
        line-height: 1;
      }

      /* The rec dot glows softly while live, only when motion is welcome. */
      @media (prefers-reduced-motion: no-preference) {
        .live .dot {
          animation: boberopia-rec 2.4s ease-in-out infinite;
        }
        @keyframes boberopia-rec {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.35;
          }
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    // The bundle entry already registers the font; this keeps the card self-contained
    // when its module is loaded alone, and is a no-op otherwise.
    ensureFont();
  }

  protected override cardClass(): string {
    return 'camera';
  }

  private renderHud(m: CameraModel, look: CameraLook): TemplateResult {
    const label = this.config.label || DEFAULT_LABEL;
    return html`<div class="hud ${m.live ? 'live' : 'down'}">
      <div class="pills">
        <span class="pill status"
          ><span class="dot" aria-hidden="true"></span
          ><span class="status-text" title=${`${look.status} · ${label}`}
            >${look.status}<span class="label"> · ${label}</span></span
          ></span
        >
        <span class="pill clock">${formatClock(this.hass, new Date(), true)}</span>
      </div>
      ${
        m.live
          ? nothing
          : html`<div class="nosig ${look.mood}">
              <span class="nosig-title"
                >${look.mood === 'asleep' ? 'Hootle is napping' : 'No picture'}</span
              >
              <span class="nosig-state">${look.stateText}</span>
            </div>`
      }
    </div>`;
  }

  private renderPtz(): TemplateResult | typeof nothing {
    if (!this.config.ptz) return nothing;
    return html`<div class="ptz">
      ${PTZ_BUTTONS.map(({ key, icon, title }) => {
        const btn = this.ptzButton(key);
        if (!btn) return html`<span></span>`;
        return html`<button
          class="brick-btn neutral"
          title=${title}
          aria-label=${title}
          ?disabled=${btn.disabled}
          ${press({ tap: () => this.pressPtz(btn.id) })}
        >
          <span class="glyph" aria-hidden="true">${icon}</span>
        </button>`;
      })}
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const m = this.model();
    const look = cameraLook(m);
    const hootle = creatureFor({
      cardType: BoberopiaCameraCard.cardType,
      domain: 'camera',
      entityId: this.config.entity,
    });
    return html`${renderResident(hootle, look.mood, { walk: false, bubble: look.bubble })}
      <div class="frame">
        <div class="screen">
          <div class="cam" data-bober-own-action>
            ${this.inner ?? html`<div class="placeholder"></div>`}
          </div>
          ${this.renderHud(m, look)}
        </div>
      </div>
      <div class="caption">
        <span class="cam-name" title=${m.name}>${m.name}</span
        ><span class="cam-state">${look.stateText}</span>
      </div>
      ${this.renderPtz()}`;
  }
}

registerCard(
  {
    type: BoberopiaCameraCard.cardType,
    name: 'Boberopia Camera',
    description: 'A live camera in a brick frame, with Hootle perched on top keeping watch',
  },
  BoberopiaCameraCard,
  DOCS_URL,
);
