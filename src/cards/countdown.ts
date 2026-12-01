import '../creatures/index';

import {
  CountdownCardLogic,
  type CountdownModel,
  type CountdownRowModel,
} from 'bober-core/cards/countdown';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';

import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type EnergyLevel, type PaletteToken, v } from '../shared/palette';
import { creatureOption } from '../shared/small';
import { barStyles, boberopiaStyles, buttonStyles } from '../shared/styles';
import { renderTitleRow, titleStyles } from '../shared/title';
import { renderEnergyBar } from '../shared/ui';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** A Home Assistant value in sentence case: underscores as spaces, a capital first letter. */
const sentence = (s: string): string => {
  const t = s.replace(/_/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** The share of the total left at which Tockle starts to fret and the bar turns coral. */
export const LOW_SHARE = 0.1;

export interface CountdownLook {
  /** Tockle's mood. */
  mood: Mood;
  /** The energy bar's fill. */
  level: EnergyLevel;
  /** The big text: the time left, `Off`, `Idle` or `Done`. */
  big: string;
  /** The line beside it: `min left`, `h:mm left`, `No signal` or the status. */
  sub: string;
  /** The status line's text and its tone. */
  statusText: string;
  statusTone: 'alert' | 'warm' | 'fine';
}

/** Whether a running countdown with a known total is in its last tenth. */
const low = (m: CountdownModel): boolean =>
  m.status === 'running' && m.pct > 0 && m.pct <= LOW_SHARE;

/**
 * The Boberopia words, colours and mood of a countdown model, after the twin's: running shows
 * the time left and the status in warm ink, with Tockle busy and the bar draining green
 * (coral and Tockle worried in the last 10%); idle and done show the status in leaf ink with
 * Tockle asleep or happy; offline shows `Off` and `No signal` with the status in coral.
 */
export function countdownLook(m: CountdownModel): CountdownLook {
  const text = sentence(m.state);
  switch (m.status) {
    case 'offline':
      return {
        mood: 'offline',
        level: 'off',
        big: 'Off',
        sub: 'No signal',
        statusText: 'Offline',
        statusTone: 'alert',
      };
    case 'running':
      return {
        mood: low(m) ? 'worried' : 'busy',
        level: low(m) ? 'alert' : 'fine',
        big: m.remainingText ?? '',
        sub: m.hours ? 'h:mm left' : 'min left',
        statusText: text,
        statusTone: 'warm',
      };
    case 'idle':
      return {
        mood: 'asleep',
        level: 'off',
        big: 'Idle',
        sub: text,
        statusText: text,
        statusTone: 'fine',
      };
    case 'done':
      return {
        mood: 'happy',
        level: 'fine',
        big: 'Done',
        sub: text,
        statusText: text,
        statusTone: 'fine',
      };
  }
}

/** A detail row's value as shown: `--` when missing, else in sentence case. */
export const rowText = (r: CountdownRowModel): string =>
  r.value === null ? '--' : sentence(r.value);

/**
 * Countdown, like its terminal twin's ring: Tockle's head beside the time left, an energy bar
 * that drains from the total, the device status and detail rows (a tap opens a row's
 * entity). Tockle is busy while it runs and worried in the last 10%.
 */
export class BoberopiaCountdownCard extends CountdownCardLogic {
  static override cardType = 'boberopia-countdown';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    barStyles,
    headStyles,
    titleStyles,
    css`
      :host {
        padding-top: 0;
      }
      ha-card {
        padding: 12px 14px;
      }
      .hero {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .left {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        column-gap: 8px;
        min-width: 0;
      }
      .big {
        font-size: 30px;
        font-weight: 700;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }
      .sub {
        min-width: 0;
        font-size: 14px;
        font-weight: 600;
        color: ${c('muted')};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .bar {
        margin: 10px 0 12px;
      }
      .status-row {
        display: flex;
        align-items: baseline;
        gap: 10px;
        min-width: 0;
        margin-bottom: 4px;
      }
      .label {
        flex: none;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${c('muted')};
      }
      .status {
        min-width: 0;
        font-size: 18px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .status.warm {
        color: ${c('heatInk')};
      }
      .status.fine {
        color: ${c('leafInk')};
      }
      /* Coral text stays bold. */
      .status.alert {
        color: ${c('alert')};
        font-weight: 700;
      }
      .kv-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
        align-items: center;
        column-gap: 10px;
        min-height: 40px;
        box-sizing: border-box;
        padding: 4px 6px;
        border-top: 2px dashed ${c('beige')};
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .kv-row:hover {
        background: ${c('skyLight')};
      }
      .kv-row:focus-visible {
        outline: 3px solid ${c('skyDark')};
        outline-offset: -3px;
      }
      .lbl,
      .val {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lbl {
        color: ${c('muted')};
        font-weight: 500;
      }
      .val {
        text-align: end;
        font-weight: 700;
      }
      .val.missing {
        color: ${c('muted')};
        font-weight: 500;
      }
      .unit {
        font-weight: 500;
        color: ${c('muted')};
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  private renderRow(r: CountdownRowModel): TemplateResult {
    const text = rowText(r);
    const unit = r.value !== null && r.unit ? r.unit : '';
    return html`<div class="kv-row" ${press({ tap: () => this.openRow(r.entity) })}>
      <span class="lbl" title=${r.label || nothing}>${r.label}</span>
      <span
        class="val ${r.value === null ? 'missing' : ''}"
        title=${unit ? `${text} ${unit}` : text}
        >${text}${unit ? html` <span class="unit">${unit}</span>` : nothing}</span
      >
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const m = this.model();
    const look = countdownLook(m);
    const head = renderEntityHead(this.hass, {
      entity: cfg.status_entity,
      cardType: BoberopiaCountdownCard.cardType,
      creature: creatureOption(cfg),
      mood: look.mood,
      size: 44,
    });
    return html`<div class="titled">
      ${renderTitleRow(cfg.title ?? 'Timer', cfg.source)}
      <div class="hero">
        ${head}
        <div class="left">
          <span class="big">${look.big}</span>
          <span class="sub" title=${look.sub}>${look.sub}</span>
        </div>
      </div>
      <div class="bar">${renderEnergyBar({ pct: m.pct * 100, level: look.level })}</div>
      <div class="status-row">
        <span class="label">Status</span>
        <span class="status ${look.statusTone}" title=${look.statusText}>${look.statusText}</span>
      </div>
      ${repeat(
        this.rows(),
        (r, i) => `${i}:${r.entity}`,
        (r) => this.renderRow(r),
      )}
    </div>`;
  }
}

registerCard(
  {
    type: BoberopiaCountdownCard.cardType,
    name: 'Boberopia Countdown',
    description: 'A timer whose energy bar drains, with Tockle fretting near the end',
  },
  BoberopiaCountdownCard,
  DOCS_URL,
);
