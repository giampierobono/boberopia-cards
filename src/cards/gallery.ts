import '../creatures/index';

import {
  GalleryCardLogic,
  type GalleryImage,
  type GalleryShotModel,
} from 'bober-core/cards/gallery';
import { ago } from 'bober-core/format';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import type { HassEntity } from 'bober-core/types';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { creatureOption, isDead } from '../shared/small';
import { boberopiaStyles, bubbleStyles, creatureStyles } from '../shared/styles';
import { titleStyles } from '../shared/title';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The title when the config sets none. */
export const DEFAULT_TITLE = 'Snapshots';

/** The text on a frame with no picture, and the age of a snapshot with no time. */
export const NO_DATA = 'No data';

/** The smallest grid cell when the config sets no `min`, as the twin's. */
export const DEFAULT_MIN = '120px';

const OFFLINE_BUBBLE = "I can't see anything";

/**
 * The age of a snapshot in the twin's short wording: `5m ago`, `2h ago`, `2d ago` (under a
 * minute is `0m ago`), `No data` when the time is missing or does not parse.
 */
export function shotAgeText(updated: string | undefined, now: number): string {
  const a = ago(updated, now);
  return a ? `${a.value}${a.unit} ago` : NO_DATA;
}

/** How the gallery's resident looks. */
export interface GalleryLook {
  mood: Mood;
  /** What Hootle says, or `null`: only offline images get a bubble. */
  bubble: string | null;
}

/**
 * Hootle's look over the images. An image whose entity is missing or unavailable is
 * offline: with every image offline Hootle is offline, with some it is worried, and either
 * way it names the one offline image (`<label>: I can't see anything`) or, with several,
 * the card (`<title>: I can't see anything`). Otherwise it is happy while any image has a picture
 * and asleep when none has.
 */
export function galleryLook(
  shots: readonly { shot: GalleryShotModel; stateObj: HassEntity | undefined; entity: string }[],
  title: string,
): GalleryLook {
  const dead = shots.filter((s) => isDead(s.entity, s.stateObj?.state));
  if (dead.length) {
    const who = dead.length === 1 ? dead[0].shot.label : title;
    return {
      mood: dead.length === shots.length ? 'offline' : 'worried',
      bubble: `${who}: ${OFFLINE_BUBBLE}`,
    };
  }
  return { mood: shots.some((s) => s.shot.src) ? 'happy' : 'asleep', bubble: null };
}

/**
 * Snapshot images in brick frames, like the terminal twin: a grid that wraps to fit, each
 * frame with its picture (loaded lazily), the label and the age. A tap on a frame opens
 * that image's more-info dialog. Hootle lives on the card, parked, and speaks only when
 * images are offline.
 */
export class BoberopiaGalleryCard extends GalleryCardLogic {
  static override cardType = 'boberopia-gallery';

  static override styles = [
    boberopiaStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    titleStyles,
    css`
      /* A little more room on top, so the resident's bubble clears the title. */
      ha-card {
        padding: 22px 14px 14px;
      }
      .identity {
        margin-block-end: 16px;
      }
      .gallery {
        display: grid;
        grid-template-columns: repeat(
          auto-fill,
          minmax(min(100%, var(--boberopia-min, ${unsafeCSS(DEFAULT_MIN)})), 1fr)
        );
        gap: 12px;
        padding-bottom: 4px;
      }
      /* One frame: a small brick tile that squashes when pressed. */
      .shot {
        box-sizing: border-box;
        min-width: 0;
        min-height: 40px;
        padding: 5px;
        background: ${c('wood')};
        border: 3px solid ${c('outline')};
        border-radius: 10px;
        box-shadow: 0 4px 0 ${c('outline')};
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .shot:active {
        transform: translateY(4px);
        box-shadow: 0 0 0 ${c('outline')};
      }
      .shot:focus-visible {
        outline: 3px solid ${c('skyDark')};
        outline-offset: 2px;
      }
      .pic {
        position: relative;
        display: grid;
        place-items: center;
        aspect-ratio: 4 / 3;
        overflow: hidden;
        border: 2px solid ${c('outline')};
        border-radius: 6px;
        background: linear-gradient(160deg, #3d3350, #241d2c);
      }
      .pic img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .empty {
        padding: 0 6px;
        font-size: 13px;
        font-weight: 600;
        color: #f3ecff;
        text-align: center;
      }
      .cap {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 6px;
        margin-top: 5px;
        padding: 3px 7px;
        font-size: 13px;
        line-height: 1.3;
        background: ${c('cream')};
        border: 2px solid ${c('outline')};
        border-radius: 999px;
      }
      .label {
        min-width: 0;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .age {
        flex: none;
        font-weight: 600;
        color: ${c('muted')};
        font-variant-numeric: tabular-nums;
      }
      /* The press squash eases only when motion is welcome. */
      @media (prefers-reduced-motion: no-preference) {
        .shot {
          transition: transform 80ms ease-out;
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  /** The resident: the `creature` override when registered, else the best fit (Hootle). */
  private resident(): Creature {
    const chosen = creatureOption(this.config);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const images = this.config.images;
    const id = images.length ? images[0].entity : undefined;
    return creatureFor({
      cardType: BoberopiaGalleryCard.cardType,
      domain: id?.split('.')[0],
      entityId: id,
    });
  }

  private renderShot(im: GalleryImage, shot: GalleryShotModel, now: number): TemplateResult {
    const { src, label, updated } = shot;
    const age = shotAgeText(updated, now);
    return html`<div
      class="shot"
      aria-label=${`${label}, ${age}`}
      ${press({ tap: () => this.openImage(im) })}
    >
      <div class="pic">
        ${
          src
            ? html`<img
                src=${src}
                loading="lazy"
                alt=""
                @error=${() => {
                  this.pictureFailed(src);
                }}
              />`
            : nothing
        }
        <span class="empty" aria-hidden=${src ? 'true' : nothing}>${NO_DATA}</span>
      </div>
      <div class="cap">
        <span class="label" title=${label}>${label}</span><span class="age">${age}</span>
      </div>
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const now = Date.now();
    const shots = cfg.images.map((im) => ({
      im,
      entity: im.entity,
      shot: this.shotModel(im),
      stateObj: this.hass?.states[im.entity],
    }));
    const look = galleryLook(shots, cfg.title || DEFAULT_TITLE);
    const grid = styleMap({ '--boberopia-min': cfg.min || DEFAULT_MIN });
    // A gallery is not a device on the move: its resident stays parked.
    return html`${renderResident(this.resident(), look.mood, { walk: false, bubble: look.bubble })}
      <div class="titled">
        <div class="title">
          <span class="title-text">${cfg.title || DEFAULT_TITLE}</span>
          <span class="source">Tap to open</span>
        </div>
        <div class="gallery" style=${grid}>
          ${shots.map((s) => this.renderShot(s.im, s.shot, now))}
        </div>
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaGalleryCard.cardType,
    name: 'Boberopia Gallery',
    description: 'Snapshot images in brick frames with their age, with Hootle; tap to open',
  },
  BoberopiaGalleryCard,
  DOCS_URL,
);
