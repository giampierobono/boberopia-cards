import '../creatures/index';

import { fireMoreInfo } from 'bober-core/actions';
import {
  type CoverCommand,
  type CoverRow,
  type CoverRowModel,
  CoversCardLogic,
} from 'bober-core/cards/covers';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { creatureFor } from '../creatures/registry';
import { renderCreature, renderHead } from '../creatures/render';
import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { type EnergyLevel, type PaletteToken, v } from '../shared/palette';
import {
  barStyles,
  boberopiaStyles,
  bubbleStyles,
  buttonStyles,
  creatureStyles,
  tagStyles,
} from '../shared/styles';
import { renderBubble, renderEnergyBar, renderIdentity } from '../shared/ui';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The window: its outer box, the wood frame and so the glass height. */
const WINDOW_W = 120;
const WINDOW_H = 84;
const FRAME = 5;
const GLASS_H = WINDOW_H - 2 * FRAME;
/** The shutter's bottom rail, and the head that rides on it. */
const RAIL = 3;
const RIDER = 26;

const OFFLINE_BUBBLE = "I can't reach this shutter";

/** How a cover row looks in Boberopia. */
export interface CoverLook {
  /** The status word: `Offline`, `Opening…`, `Closing…`, `Open` or `Closed`. */
  label: string;
  level: EnergyLevel;
  /** How much of the window the shutter covers, 0–100. */
  shutterPct: number;
  /** Rollipede's stretch, 0 (curled) to 1 (stretched): a closed shutter stretches it. */
  unroll: number;
  /** What Rollipede says about this row, or `null`. */
  bubble: string | null;
}

/** The Boberopia look of a cover row model. */
export function coverLook(m: CoverRowModel): CoverLook {
  const offline = m.status === 'offline';
  const moving = m.status === 'moving';
  const label = offline
    ? 'Offline'
    : moving
      ? m.state === 'closing'
        ? 'Closing…'
        : 'Opening…'
      : m.status === 'open'
        ? 'Open'
        : 'Closed';
  const shutterPct = 100 - (m.pos ?? (m.status === 'open' ? 100 : 0));
  return {
    label,
    level: offline ? 'alert' : moving ? 'watch' : 'fine',
    shutterPct,
    unroll: shutterPct / 100,
    bubble: offline ? OFFLINE_BUBBLE : null,
  };
}

/** The riding head's mood: it dozes behind a closed shutter. */
const RIDER_MOOD: Readonly<Record<CoverRowModel['status'], Mood>> = {
  offline: 'offline',
  moving: 'busy',
  open: 'happy',
  closed: 'asleep',
};

/** The card creature's mood from every row's status. */
function cardMood(models: readonly CoverRowModel[]): Mood {
  const offline = models.filter((m) => m.status === 'offline').length;
  if (models.length > 0 && offline === models.length) return 'offline';
  if (offline > 0) return 'worried';
  if (models.some((m) => m.status === 'moving')) return 'busy';
  if (models.some((m) => m.status === 'open')) return 'happy';
  return 'asleep';
}

/** Rounds to two decimals, for transforms. */
const r2 = (x: number): number => Math.round(x * 100) / 100;

/**
 * Shutters: each row is a little window whose shutter shows the real position, with
 * Open / Stop / Close brick buttons, an energy bar and optional Auto and lock toggles.
 * Rollipede peeks over the card and stretches out as the shutters close.
 */
export class BoberopiaCoversCard extends CoversCardLogic {
  static override cardType = 'boberopia-covers';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    barStyles,
    tagStyles,
    bubbleStyles,
    creatureStyles,
    css`
      /* Rollipede peeks 54px over the card's top edge; its highest point (the sleepy
         "z") stays inside the host box, even with the 2px idle bob. */
      :host {
        padding-top: 54px;
      }
      .peek {
        position: absolute;
        top: -54px;
        right: 20px;
        z-index: 2;
        pointer-events: none;
      }
      .peek .creature {
        display: block;
      }
      /* The one speech bubble sits on the card's top edge, left of Rollipede's face. */
      .peek-bubble {
        position: absolute;
        right: 118px;
        bottom: calc(100% - 14px);
        left: 8px;
        display: flex;
        justify-content: flex-end;
        z-index: 2;
        pointer-events: none;
      }
      .peek-bubble .bubble {
        max-width: 100%;
        padding: 6px 10px;
        font-size: 13px;
        line-height: 1.3;
        transform-origin: right bottom;
        box-shadow: 0 3px 0 ${c('outline')};
      }
      .peek-bubble .bubble::before {
        left: auto;
        right: -11px;
        top: auto;
        bottom: 9px;
        transform: rotate(-135deg);
      }

      .rows {
        display: flex;
        flex-direction: column;
        gap: 14px;
        margin-top: 12px;
      }
      .row {
        container-type: inline-size;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .row + .row {
        padding-top: 14px;
        border-top: 2px dashed ${c('beige')};
      }
      .row-name {
        align-self: flex-start;
        max-width: 100%;
        font-size: 16px;
        font-weight: 700;
        overflow-wrap: anywhere;
        border-radius: 6px;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .row-main {
        display: flex;
        align-items: center;
        gap: 16px;
      }

      /* The window: a wood frame, an outline, the sky and the shutter. */
      .window {
        position: relative;
        flex: none;
        box-sizing: border-box;
        width: ${WINDOW_W}px;
        height: ${WINDOW_H}px;
        border: ${FRAME}px solid ${c('wood')};
        border-radius: 8px;
        box-shadow: 0 0 0 2px ${c('outline')};
        background: ${c('wood')};
      }
      .glass {
        position: absolute;
        inset: 0;
        overflow: hidden;
        border-radius: 3px;
        background: linear-gradient(${c('sky')}, ${c('skyLight')});
      }
      .cloud {
        position: absolute;
        left: 16px;
        bottom: 14px;
        width: 30px;
        height: 9px;
        border-radius: 999px;
        background: #ffffff;
        opacity: 0.9;
      }
      .cloud::before {
        content: '';
        position: absolute;
        left: 7px;
        bottom: 4px;
        width: 14px;
        height: 12px;
        border-radius: 999px;
        background: #ffffff;
      }
      .shutter {
        position: absolute;
        inset: 0;
        transform-origin: top;
        background: repeating-linear-gradient(${c('leaf')} 0 9px, ${c('leafDark')} 9px 12px);
      }
      .rail {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: ${RAIL}px;
        background: ${c('outline')};
      }
      .rider {
        position: absolute;
        top: ${r2(RAIL / 2 - RIDER / 2)}px;
        right: 8px;
        width: ${RIDER}px;
        height: ${RIDER}px;
        z-index: 1;
      }
      .rider .creature-head {
        display: block;
      }
      .row.offline .glass {
        filter: grayscale(1);
      }

      .cover-btns {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .cover-btns .brick-btn {
        width: 100%;
      }
      .glyph {
        font-size: 12px;
      }

      .row .energy-label {
        min-width: 64px;
        text-transform: uppercase;
      }
      .toggles {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .toggles .brick-btn {
        flex: 1 1 0;
        min-width: 96px;
        font-size: 14px;
      }

      /* A narrow row: the window takes the width, the buttons line up below it. */
      @container (max-width: 299px) {
        .row-main {
          flex-wrap: wrap;
          gap: 12px;
        }
        .window {
          width: 100%;
          margin-top: 12px;
        }
        .cover-btns {
          flex-direction: row;
          flex-basis: 100%;
        }
        .cover-btns .brick-btn {
          flex: 1 1 0;
          min-width: 0;
          padding-inline: 4px;
        }
      }

      /* The shutter and its rider glide to a new position only when motion is welcome. */
      @media (prefers-reduced-motion: no-preference) {
        .shutter,
        .rail,
        .rider {
          transition: transform 600ms ease-in-out;
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  private renderWindow(m: CoverRowModel, look: CoverLook): TemplateResult {
    const s = look.shutterPct / 100;
    const railY = r2(s * (GLASS_H - RAIL));
    const mood: Mood = RIDER_MOOD[m.status];
    return html`<div class="window" aria-hidden="true">
      <div class="glass">
        <div class="cloud"></div>
        <div class="shutter" style=${styleMap({ transform: `scaleY(${r2(s)})` })}></div>
        <div class="rail" style=${styleMap({ transform: `translateY(${railY}px)` })}></div>
      </div>
      <div class="rider" style=${styleMap({ transform: `translateY(${railY}px)` })}>
        ${renderHead(creatureFor({ domain: 'cover' }), mood, RIDER)}
      </div>
    </div>`;
  }

  private renderRow(r: CoverRow, m: CoverRowModel): TemplateResult {
    const look = coverLook(m);
    const name = this.rowName(r);
    const cover = (glyph: string, text: string, cmd: CoverCommand, cls: string) =>
      html`<button
        class="brick-btn ${cls}"
        ?disabled=${m.disabled[cmd]}
        aria-label="${text} ${name}"
        ${press({ tap: () => this.coverCommand(r.entity, cmd) })}
      >
        <span class="glyph" aria-hidden="true">${glyph}</span> ${text}
      </button>`;
    const autoId = r.auto_entity;
    const lockId = r.lock_entity;
    // Auto is a pressed/unpressed toggle; the lock says its state in its label instead.
    const toggle = (id: string, text: string, cls: string, pressed?: boolean) =>
      html`<button
        class="brick-btn ${cls}"
        aria-pressed=${pressed === undefined ? nothing : pressed ? 'true' : 'false'}
        ${press({ tap: () => this.toggle(id) })}
      >
        ${text}
      </button>`;
    const toggles =
      autoId || lockId
        ? html`<div class="toggles">
            ${autoId ? toggle(autoId, 'Auto', m.autoOn ? 'lit' : 'off', m.autoOn) : nothing}
            ${
              lockId
                ? toggle(lockId, m.locked ? 'Locked' : 'Unlocked', m.locked ? 'off' : 'lit')
                : nothing
            }
          </div>`
        : nothing;
    return html`<div class="row ${m.status}">
      <div class="row-name" ${press({ tap: () => fireMoreInfo(this, r.entity) })}>${name}</div>
      <div class="row-main">
        ${this.renderWindow(m, look)}
        <div class="cover-btns">
          ${cover('▲', 'Open', 'open', 'go')} ${cover('■', 'Stop', 'stop', 'neutral')}
          ${cover('▼', 'Close', 'close', 'close')}
        </div>
      </div>
      ${renderEnergyBar({
        pct: m.pos,
        level: look.level,
        label: look.label,
        valueText: m.posText === null ? undefined : `${m.posText}%`,
      })}
      ${toggles}
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const rows = cfg.rows.map((r) => ({ r, m: this.rowModel(r) }));
    const models = rows.map((x) => x.m);
    const looks = models.map(coverLook);
    const creature = creatureFor({ domain: 'cover' });
    const unroll = looks.length ? looks.reduce((a, l) => a + l.unroll, 0) / looks.length : 1;
    const i = looks.findIndex((l) => l.bubble !== null);
    const said = i < 0 ? null : looks[i].bubble;
    const says = said === null ? null : `${this.rowName(rows[i].r)}: ${said}`;
    const source = this.source.value.trim();
    return html`<div class="peek">
        ${renderCreature(creature, cardMood(models), {
          size: 96,
          pose: { unroll },
          idle: true,
          label: creature.name,
        })}
      </div>
      <div class="peek-bubble">${renderBubble(says)}</div>
      ${renderIdentity({
        dexNo: creature.dexNo,
        name: creature.name,
        tag: creature.tag,
        subtitle: `${cfg.title ?? 'Shutters'}${source ? ` · ${source}` : ''}`,
      })}
      <div class="rows">${rows.map(({ r, m }) => this.renderRow(r, m))}</div>`;
  }
}

registerCard(
  {
    type: BoberopiaCoversCard.cardType,
    name: 'Boberopia Covers',
    description:
      'Shutters with a window that shows their real position, and Rollipede rolling along',
  },
  BoberopiaCoversCard,
  DOCS_URL,
);
