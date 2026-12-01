import '../creatures/index';

import { MatrixCardLogic, type MatrixRow } from 'bober-core/cards/matrix';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';

import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { markupStyles } from '../shared/markup-styles';
import { type PaletteToken, v } from '../shared/palette';
import { creatureOption } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';
import { renderTitleRow, titleStyles } from '../shared/title';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** A cell as shown: its number, or `--` when it has none. */
export const cellText = (cell: string | null): string => cell ?? '--';

/** The size of a row's head. */
export const MATRIX_HEAD_SIZE = 24;

/** The entity whose creature heads a row: its first cell's entity, or `undefined`. */
export const rowEntity = (r: MatrixRow): string | undefined =>
  r.entities.find((e): e is string => !!e);

/** A row's head mood: offline when none of its cells has a number, else happy. */
export const rowMood = (cells: readonly (string | null)[]): Mood =>
  cells.some((x) => x !== null) ? 'happy' : 'offline';

/**
 * Number table, like its terminal twin: one row per metric and one column per period. Each
 * row starts with the head of its first entity's creature (offline when the row has no
 * number at all) and its label, then one small brick per cell, coloured by the row's `cls`.
 * On a wide card the column names head the table; on a narrow one the head row hides (like
 * the twin's) and each brick carries its column name, wrapping onto new lines as needed.
 * Cells are passive.
 */
export class BoberopiaMatrixCard extends MatrixCardLogic {
  static override cardType = 'boberopia-matrix';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    markupStyles,
    titleStyles,
    css`
      :host {
        padding-top: 0;
      }
      ha-card {
        padding: 12px 14px;
      }
      .matrix {
        display: grid;
        row-gap: 8px;
      }
      .mrow {
        display: grid;
        grid-template-columns: minmax(0, 1.4fr) repeat(var(--boberopia-cols, 1), minmax(0, 1fr));
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .head .col {
        min-width: 0;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${c('muted')};
        text-align: end;
        padding-inline-end: 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .rlabel {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .lbl {
        min-width: 0;
        font-weight: 600;
        color: ${c('ink')};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* A cell is a small brick: cream, a thin outline and a short solid shadow. */
      .cell {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        justify-content: center;
        min-width: 0;
        min-height: 32px;
        box-sizing: border-box;
        padding: 3px 8px;
        background: #ffffff;
        border: 2px solid ${c('outline')};
        border-radius: 8px;
        box-shadow: 0 2px 0 ${c('outline')};
      }
      .cell.missing {
        background: ${c('beige')};
      }
      .cap {
        display: none;
      }
      .num {
        max-width: 100%;
        font-size: 15px;
        font-weight: 700;
        line-height: 1.2;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* The markup colour classes set their own weight; numbers stay bold, coral too. */
      .num.g,
      .num.c,
      .num.a,
      .num.r,
      .num.w {
        font-weight: 700;
      }
      .num.missing {
        color: ${c('muted')};
        font-weight: 500;
      }
      .unit {
        font-size: 11px;
        font-weight: 500;
        color: ${c('muted')};
      }
      /* Narrow: the column names move into the bricks, the label takes its own line and
         the bricks wrap. */
      @container (max-width: 419px) {
        .row.head {
          display: none;
        }
        .mrow {
          grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
        }
        .rlabel {
          grid-column: 1 / -1;
        }
        .cap {
          display: block;
          max-width: 100%;
          font-size: 11px;
          font-weight: 600;
          color: ${c('muted')};
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  private renderCell(r: MatrixRow, value: string | null, column: string): TemplateResult {
    const text = cellText(value);
    const unit = value !== null && r.unit ? r.unit : '';
    const full = unit ? `${text} ${unit}` : text;
    const tone = value === null ? 'missing' : r.cls || 'w';
    return html`<span
      class="cell ${value === null ? 'missing' : ''}"
      title=${column ? `${column}: ${full}` : full}
    >
      <span class="cap">${column}</span>
      <span class="num ${tone}"
        >${text}${unit ? html`<span class="unit"> ${unit}</span>` : nothing}</span
      >
    </span>`;
  }

  private renderRow(r: MatrixRow): TemplateResult {
    const columns = this.config.columns;
    const cells = r.entities.map((e) => this.cell(r, e));
    const head = renderEntityHead(this.hass, {
      entity: rowEntity(r),
      cardType: BoberopiaMatrixCard.cardType,
      creature: creatureOption(this.config),
      mood: rowMood(cells),
      size: MATRIX_HEAD_SIZE,
    });
    return html`<div class="row mrow">
      <span class="rlabel">${head}<span class="lbl" title=${r.label}>${r.label}</span></span>
      ${cells.map((x, i) => this.renderCell(r, x, i < columns.length ? columns[i] : ''))}
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const style = { '--boberopia-cols': String(this.columnCount()) };
    return html`<div class="titled">
      ${renderTitleRow(cfg.title ?? 'Stats', cfg.source)}
      <div class="matrix" style=${styleMap(style)}>
        <div class="row head mrow">
          <span></span
          >${cfg.columns.map((col) => html`<span class="col" title=${col}>${col}</span>`)}
        </div>
        ${repeat(
          cfg.rows,
          (r, i) => `${i}:${r.label}`,
          (r) => this.renderRow(r),
        )}
      </div>
    </div>`;
  }
}

registerCard(
  {
    type: BoberopiaMatrixCard.cardType,
    name: 'Boberopia Matrix',
    description: 'A table of numbers as small bricks, one row per metric with a creature head',
  },
  BoberopiaMatrixCard,
  DOCS_URL,
);
