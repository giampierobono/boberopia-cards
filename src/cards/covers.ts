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
import { BUSY_WALK, HAPPY_WALK, type Walk, walkKeyframes } from '../creatures/walk';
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

/** A window's size: its outer box, the wood frame, the bottom rail and the riding head. */
interface WindowSize {
  readonly w: number;
  readonly h: number;
  readonly frame: number;
  readonly rail: number;
  readonly rider: number;
}

/** The big layout's window. */
const BIG: WindowSize = { w: 120, h: 84, frame: 5, rail: 3, rider: 26 };
/** The medium layout's window: the big one scaled to about two thirds. */
const MEDIUM: WindowSize = { w: 80, h: 60, frame: 4, rail: 2, rider: 20 };

/** How far the rail travels down the glass, from fully open to fully closed. */
const railTravel = (z: WindowSize): number => z.h - 2 * z.frame - z.rail;

/** How the rows are laid out: `medium` (the default) or `big`. */
export type CoversLayout = 'medium' | 'big';

/** The layout a config asks for; anything but `big` is medium. */
export const coversLayout = (config: { layout?: unknown }): CoversLayout =>
  config.layout === 'big' ? 'big' : 'medium';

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
  const raw = 100 - (m.pos ?? (m.status === 'open' ? 100 : 0));
  // A non-finite value shows as closed, like a cover with no position.
  const shutterPct = Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 100;
  return {
    label,
    level: offline ? 'alert' : moving ? 'watch' : 'fine',
    shutterPct,
    unroll: shutterPct / 100,
    bubble: offline ? OFFLINE_BUBBLE : null,
  };
}

/**
 * The medium row's value text: the position when the cover rests open, else the status
 * word (with the position while it moves).
 */
function mediumValue(m: CoverRowModel, look: CoverLook): string {
  const pct = m.posText === null ? null : `${m.posText}%`;
  if (m.status === 'open') return pct ?? look.label;
  if (m.status === 'moving' && pct !== null) return `${look.label} ${pct}`;
  return look.label;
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

/** The card creature's drawing size. */
const CREATURE_W = 96;
const CREATURE_H = (CREATURE_W * 3) / 4;

/** The moods in which the card creature walks, and how. */
const WALKS: Partial<Record<Mood, Walk>> = { happy: HAPPY_WALK, busy: BUSY_WALK };

/** The animation rules of one walk (to sit inside a no-preference block). */
function walkRules(w: Walk): CSSResult {
  const run = (kind: string): CSSResult =>
    unsafeCSS(`boberopia-${kind}-${w.name} ${w.seconds}s ease-in-out infinite`);
  return css`
    .peek.walk-${unsafeCSS(w.name)} .peek-walker {
      animation: ${run('walk')};
    }
    .peek.walk-${unsafeCSS(w.name)} .peek-facing {
      animation: ${run('face')};
    }
    .peek.walk-${unsafeCSS(w.name)} .rollipede-foot-a {
      animation: ${run('feet-a')};
    }
    .peek.walk-${unsafeCSS(w.name)} .rollipede-foot-b {
      animation: ${run('feet-b')};
    }
  `;
}

/** The medium row's height without wrapped chips: name, bar and buttons. */
const MEDIUM_ROW = 90;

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
      /*
       * The peek is a track across the card's top. The walker box is the track minus the
       * creature, so translateX(100%) of its own width is the whole travel: 100% parks
       * Rollipede at the right end (where it rests when it does not walk, and under
       * reduced motion), 0% is the left end.
       */
      .peek {
        position: absolute;
        top: -54px;
        left: 16px;
        right: 16px;
        height: ${CREATURE_H}px;
        z-index: 2;
        pointer-events: none;
      }
      .peek-walker {
        width: calc(100% - ${CREATURE_W}px);
        height: 100%;
        transform: translateX(100%);
      }
      .peek-facing {
        width: ${CREATURE_W}px;
      }
      .peek .creature {
        display: block;
        pointer-events: none;
      }
      .peek .rollipede-foot,
      .peek .rollipede-eyes {
        transform-box: fill-box;
        transform-origin: center;
      }
      .peek .creature.mood-asleep {
        transform-origin: 50% 82%;
      }
      /* The one speech bubble sits on the card's top edge, left of Rollipede's face. */
      .peek-bubble {
        position: absolute;
        right: ${CREATURE_W + 16 + 2}px;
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
        width: ${BIG.w}px;
        height: ${BIG.h}px;
        border: ${BIG.frame}px solid ${c('wood')};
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
        height: ${BIG.rail}px;
        background: ${c('outline')};
      }
      .rider {
        position: absolute;
        top: ${r2(BIG.rail / 2 - BIG.rider / 2)}px;
        right: 8px;
        width: ${BIG.rider}px;
        height: ${BIG.rider}px;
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

      /*
       * The medium layout (the default): a smaller window on the left; on the right the
       * name and value, the bar, then one line of icon-only buttons and the chips. Its
       * rules are all scoped to .medium, so the big layout above stays as it was.
       */
      /* The rows box is the container for the narrow query: a row cannot query itself. */
      .rows.medium {
        container-type: inline-size;
        gap: 10px;
      }
      .medium .row {
        display: grid;
        grid-template-columns: ${MEDIUM.w}px minmax(0, 1fr);
        grid-template-areas:
          'win head'
          'win bar'
          'win ctrls';
        align-items: center;
        gap: 6px 12px;
      }
      .medium .row + .row {
        padding-top: 10px;
      }
      .medium .window {
        grid-area: win;
        /* Centred on the first 90px (name, bar, buttons), even when the chips wrap below. */
        align-self: start;
        width: ${MEDIUM.w}px;
        height: ${MEDIUM.h}px;
        margin-top: ${(MEDIUM_ROW - MEDIUM.h) / 2}px;
        border-width: ${MEDIUM.frame}px;
        border-radius: 6px;
      }
      .medium .glass {
        border-radius: 2px;
      }
      .medium .cloud {
        left: 10px;
        bottom: 9px;
        width: 20px;
        height: 6px;
      }
      .medium .cloud::before {
        left: 5px;
        bottom: 3px;
        width: 9px;
        height: 8px;
      }
      .medium .shutter {
        background: repeating-linear-gradient(${c('leaf')} 0 6px, ${c('leafDark')} 6px 8px);
      }
      .medium .rail {
        height: ${MEDIUM.rail}px;
      }
      .medium .rider {
        top: ${r2(MEDIUM.rail / 2 - MEDIUM.rider / 2)}px;
        right: 5px;
        width: ${MEDIUM.rider}px;
        height: ${MEDIUM.rider}px;
      }
      .row-head {
        grid-area: head;
        display: flex;
        align-items: baseline;
        gap: 8px;
        min-width: 0;
      }
      .medium .row-name {
        flex: 0 1 auto;
        align-self: auto;
        min-width: 0;
        font-size: 15px;
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .row-value {
        flex: none;
        margin-left: auto;
        font-size: 14px;
        font-weight: 700;
        line-height: 1.2;
        white-space: nowrap;
      }
      .medium .energy-row {
        grid-area: bar;
      }
      /* The bar's label and value are already on the line above. */
      .medium .energy-label,
      .medium .energy-value {
        display: none;
      }
      .row-ctrls {
        grid-area: ctrls;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .medium .cover-btns {
        flex: none;
        flex-direction: row;
        gap: 6px;
      }
      .medium .cover-btns .brick-btn {
        flex: none;
        width: 48px;
        min-width: 44px;
        padding-inline: 0;
      }
      .medium .glyph {
        font-size: 15px;
        line-height: 1;
      }
      .medium .toggles {
        flex: 0 1 auto;
        gap: 6px;
      }
      .medium .toggles .brick-btn {
        position: relative;
        flex: none;
        min-width: 0;
        min-height: 32px;
        padding: 2px 11px;
        font-size: 13px;
        border-radius: 999px;
        box-shadow: 0 3px 0 ${c('outline')};
      }
      /*
       * The chips look 32px tall; an invisible band above and below makes the tap target
       * 40px. The band is placed from the padding box, inside the 3px outline, so it
       * reaches 4px past the outline with an inset of 3 + 4 = 7px.
       */
      .medium .toggles .brick-btn::after {
        content: '';
        position: absolute;
        inset: -7px 0;
      }
      .medium .toggles .brick-btn:active:not([disabled]) {
        transform: translateY(3px);
        box-shadow: 0 0 0 ${c('outline')};
      }
      /* A narrow medium row: the buttons share the full width, the chips get their own line. */
      @container (max-width: 299px) {
        .medium .row {
          grid-template-areas:
            'win head'
            'win bar'
            'ctrls ctrls';
          row-gap: 8px;
        }
        .medium .window {
          align-self: center;
          margin-top: 0;
        }
        /* The value drops below the name rather than squeezing it. */
        .medium .row-head {
          flex-wrap: wrap;
          row-gap: 2px;
        }
        .medium .row-name {
          flex: 1 0 auto;
          max-width: 100%;
        }
        .medium .cover-btns {
          flex: 1 1 100%;
        }
        .medium .cover-btns .brick-btn {
          flex: 1 1 0;
          width: auto;
        }
        .medium .toggles {
          flex: 1 1 100%;
          flex-wrap: wrap;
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

      /*
       * Rollipede walks only when motion is welcome: slowly when happy, briskly when busy,
       * stepping its feet and blinking now and then. Asleep it breathes where it is parked.
       */
      @media (prefers-reduced-motion: no-preference) {
        ${walkRules(HAPPY_WALK)}
        ${walkRules(BUSY_WALK)}
        .peek.walking .rollipede-eyes {
          animation: boberopia-blink 4.6s ease-in-out infinite;
        }
        .peek .creature.mood-asleep {
          animation: boberopia-breathe 4s ease-in-out infinite;
        }
        ${unsafeCSS(walkKeyframes(HAPPY_WALK))}
        ${unsafeCSS(walkKeyframes(BUSY_WALK))}
        @keyframes boberopia-blink {
          0%,
          94% {
            transform: scaleY(1);
          }
          95.3% {
            transform: scaleY(0.1);
          }
          96.6%,
          100% {
            transform: scaleY(1);
          }
        }
        @keyframes boberopia-breathe {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.03);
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

  private renderWindow(m: CoverRowModel, look: CoverLook, size: WindowSize): TemplateResult {
    const s = look.shutterPct / 100;
    const railY = r2(s * railTravel(size));
    const mood: Mood = RIDER_MOOD[m.status];
    return html`<div class="window" aria-hidden="true">
      <div class="glass">
        <div class="cloud"></div>
        <div class="shutter" style=${styleMap({ transform: `scaleY(${r2(s)})` })}></div>
        <div class="rail" style=${styleMap({ transform: `translateY(${railY}px)` })}></div>
      </div>
      <div class="rider" style=${styleMap({ transform: `translateY(${railY}px)` })}>
        ${renderHead(creatureFor({ domain: 'cover' }), mood, size.rider)}
      </div>
    </div>`;
  }

  /** A row's Auto and lock toggles, or nothing when it has neither. */
  private renderToggles(r: CoverRow, m: CoverRowModel): TemplateResult | typeof nothing {
    const autoId = r.auto_entity;
    const lockId = r.lock_entity;
    if (!autoId && !lockId) return nothing;
    // Auto is a pressed/unpressed toggle; the lock says its state in its label instead.
    const toggle = (id: string, text: string, cls: string, pressed?: boolean) =>
      html`<button
        class="brick-btn ${cls}"
        aria-pressed=${pressed === undefined ? nothing : pressed ? 'true' : 'false'}
        ${press({ tap: () => this.toggle(id) })}
      >
        ${text}
      </button>`;
    return html`<div class="toggles">
      ${autoId ? toggle(autoId, 'Auto', m.autoOn ? 'lit' : 'off', m.autoOn) : nothing}
      ${lockId ? toggle(lockId, m.locked ? 'Locked' : 'Unlocked', m.locked ? 'off' : 'lit') : nothing}
    </div>`;
  }

  /** Open, Stop and Close; `withText` adds the word after the glyph (big layout). */
  private renderCoverButtons(
    r: CoverRow,
    m: CoverRowModel,
    name: string,
    withText: boolean,
  ): TemplateResult {
    const cover = (glyph: string, text: string, cmd: CoverCommand, cls: string) =>
      html`<button
        class="brick-btn ${cls}"
        ?disabled=${m.disabled[cmd]}
        aria-label="${text} ${name}"
        ${press({ tap: () => this.coverCommand(r.entity, cmd) })}
      >
        <span class="glyph" aria-hidden="true">${glyph}</span>${withText ? ` ${text}` : nothing}
      </button>`;
    return html`<div class="cover-btns">
      ${cover('▲', 'Open', 'open', 'go')} ${cover('■', 'Stop', 'stop', 'neutral')}
      ${cover('▼', 'Close', 'close', 'close')}
    </div>`;
  }

  private renderBar(m: CoverRowModel, look: CoverLook): TemplateResult {
    return renderEnergyBar({
      pct: m.pos,
      level: look.level,
      label: look.label,
      valueText: m.posText === null ? undefined : `${m.posText}%`,
    });
  }

  private renderRowName(r: CoverRow, name: string): TemplateResult {
    const open = () => fireMoreInfo(this, r.entity);
    return html`<div class="row-name" ${press({ tap: open })}>${name}</div>`;
  }

  /** The big row: the name, the window beside a column of worded buttons, the bar, the toggles. */
  private renderBigRow(r: CoverRow, m: CoverRowModel): TemplateResult {
    const look = coverLook(m);
    const name = this.rowName(r);
    return html`<div class="row ${m.status}">
      ${this.renderRowName(r, name)}
      <div class="row-main">
        ${this.renderWindow(m, look, BIG)} ${this.renderCoverButtons(r, m, name, true)}
      </div>
      ${this.renderBar(m, look)} ${this.renderToggles(r, m)}
    </div>`;
  }

  /** The medium row: a small window beside the name and value, the bar and one line of controls. */
  private renderMediumRow(r: CoverRow, m: CoverRowModel): TemplateResult {
    const look = coverLook(m);
    const name = this.rowName(r);
    return html`<div class="row ${m.status}">
      ${this.renderWindow(m, look, MEDIUM)}
      <div class="row-head">
        ${this.renderRowName(r, name)}<span class="row-value">${mediumValue(m, look)}</span>
      </div>
      ${this.renderBar(m, look)}
      <div class="row-ctrls">
        ${this.renderCoverButtons(r, m, name, false)} ${this.renderToggles(r, m)}
      </div>
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const layout = coversLayout(cfg as { layout?: unknown });
    const rows = cfg.rows.map((r) => ({ r, m: this.rowModel(r) }));
    const models = rows.map((x) => x.m);
    const looks = models.map(coverLook);
    const creature = creatureFor({ domain: 'cover' });
    const unroll = looks.length ? looks.reduce((a, l) => a + l.unroll, 0) / looks.length : 1;
    const i = looks.findIndex((l) => l.bubble !== null);
    const said = i < 0 ? null : looks[i].bubble;
    const says = said === null ? null : `${this.rowName(rows[i].r)}: ${said}`;
    const source = this.source.value.trim();
    const mood = cardMood(models);
    const walk = WALKS[mood];
    return html`<div class="peek${walk ? ` walking walk-${walk.name}` : ''}">
        <div class="peek-walker">
          <div class="peek-facing">
            ${renderCreature(creature, mood, {
              size: CREATURE_W,
              pose: { unroll },
              idle: true,
              label: creature.name,
            })}
          </div>
        </div>
      </div>
      <div class="peek-bubble">${renderBubble(says)}</div>
      ${renderIdentity({
        dexNo: creature.dexNo,
        name: creature.name,
        tag: creature.tag,
        subtitle: `${cfg.title ?? 'Shutters'}${source ? ` · ${source}` : ''}`,
      })}
      <div class="rows ${layout}">
        ${rows.map(({ r, m }) =>
          layout === 'big' ? this.renderBigRow(r, m) : this.renderMediumRow(r, m),
        )}
      </div>`;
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
