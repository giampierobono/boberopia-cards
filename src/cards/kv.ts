import '../creatures/index';

import { KvCardLogic, type KvRow, type KvRowModel, type KvStatus } from 'bober-core/cards/kv';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';

import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type PaletteToken, v } from '../shared/palette';
import { creatureOption, smallCardStyles } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';
import { renderTitleRow, titleStyles } from '../shared/title';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** Text with a capital first letter. */
const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** The shown text of a present value, by its kind. */
function kvText(m: KvRowModel, text: string): string {
  switch (m.kind) {
    case 'state':
      return capitalize(text.replace(/_/g, ' '));
    case 'ago':
      if (!m.ago) return capitalize(text);
      return m.ago.justNow ? 'Just now' : `${m.ago.value}${m.ago.unit} ago`;
    case 'date':
    case 'value':
      return text;
  }
}

/**
 * A row as shown: `--` for a missing value; plain states and numbers with underscores as
 * spaces and a capital first letter; relative times as `5m ago` or `Just now`; dates, `raw`
 * and `scale`/`decimals` values as they are; and the status, which colours the value.
 */
export function kvLook(m: KvRowModel): { text: string; unit: string; status: KvStatus } {
  const text = m.text === null ? '--' : kvText(m, m.text);
  return { text, unit: m.unit, status: m.status };
}

/** The first row's head mood: worried when bad, offline when dead, else happy. */
export function kvMood(status: KvStatus): Mood {
  if (status === 'bad') return 'worried';
  return status === 'dead' ? 'offline' : 'happy';
}

/**
 * Key/value list, like its terminal twin: the title and source, then one row per value with
 * the label on the left and the value on the right, leaf green when good, coral and bold when
 * bad, muted when missing. The first row carries the head of its entity's creature. A tap (or
 * Enter or Space) on a row opens that entity's more-info.
 */
export class BoberopiaKvCard extends KvCardLogic {
  static override cardType = 'boberopia-kv';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    smallCardStyles,
    titleStyles,
    css`
      ha-card {
        padding: 12px 14px;
      }
      .kv-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, max-content);
        align-items: center;
        column-gap: 10px;
        min-height: 40px;
        box-sizing: border-box;
        padding: 4px 6px;
        border-radius: 8px;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .kv-row + .kv-row {
        border-top: 2px dashed ${c('beige')};
        border-radius: 0;
      }
      .kv-row.with-head {
        grid-template-columns: auto minmax(0, 1fr) minmax(0, max-content);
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
      .val.good {
        color: ${c('leafInk')};
      }
      /* Coral text stays bold. */
      .val.bad {
        color: ${c('alert')};
        font-weight: 700;
      }
      .val.dead {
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

  private renderRow(row: KvRow, i: number, now: number): TemplateResult {
    const { text, unit, status } = kvLook(this.rowModel(row, now));
    const full = unit ? `${text} ${unit}` : text;
    const head =
      i === 0
        ? renderEntityHead(this.hass, {
            entity: row.entity,
            cardType: BoberopiaKvCard.cardType,
            creature: creatureOption(this.config),
            mood: kvMood(status),
          })
        : nothing;
    return html`<div
      class="kv-row ${i === 0 ? 'with-head' : ''} ${status}"
      data-bober-own-action
      tabindex="0"
      role="button"
      @click=${(e: Event) => this.openRow(e, row)}
      @keydown=${(e: KeyboardEvent) => this.onRowKey(e, row)}
    >
      ${head}
      <span class="lbl" title=${row.label}>${row.label}</span>
      <span class="val ${status}" title=${full}
        >${text}${unit ? html` <span class="unit">${unit}</span>` : nothing}</span
      >
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const now = Date.now();
    return html`<div class="titled">
      ${renderTitleRow(cfg.title ?? 'Status', cfg.source)}
      ${repeat(
        cfg.rows,
        (r, i) => `${i}:${r.entity}`,
        (r, i) => this.renderRow(r, i, now),
      )}
    </div>`;
  }
}

registerCard(
  {
    type: BoberopiaKvCard.cardType,
    name: 'Boberopia Key/Value',
    description: 'Labels and values in rows with a creature head; tap a row to open its entity',
  },
  BoberopiaKvCard,
  DOCS_URL,
);
