import '../creatures/index';

import { fireMoreInfo } from 'bober-core/actions';
import { NumberCardLogic, type NumberModel } from 'bober-core/cards/number';
import { formatNumber } from 'bober-core/format';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';

import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type PaletteToken, v } from '../shared/palette';
import { creatureOption, smallCardStyles } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The head's mood: offline without a number to step (missing, unavailable or text), else happy. */
export function numberMood(m: NumberModel | null): Mood {
  return m?.value == null ? 'offline' : 'happy';
}

/**
 * Stepper for `number` / `input_number`, like its terminal twin: the head of its creature,
 * the name and range, then a − brick, the value and a + brick. Each brick steps once per tap
 * through the core (clamped to the range, disabled at a bound or without a number); a tap on
 * the value opens more-info.
 */
export class BoberopiaNumberCard extends NumberCardLogic {
  static override cardType = 'boberopia-number';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    smallCardStyles,
    css`
      ha-card {
        padding: 10px 12px 14px;
      }
      .head-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        column-gap: 8px;
        margin-bottom: 8px;
        font-size: 14px;
      }
      .head-text {
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .range {
        font-weight: 500;
        color: ${c('muted')};
      }
      .step {
        display: grid;
        grid-template-columns: 48px minmax(0, 1fr) 48px;
        gap: 8px;
        align-items: stretch;
      }
      .step .brick-btn {
        min-width: 0;
        padding: 4px 0;
        font-size: 22px;
        font-weight: 700;
        line-height: 1;
      }
      .step-val {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        column-gap: 4px;
        min-width: 0;
        min-height: 40px;
        box-sizing: border-box;
        padding: 2px 6px;
        border: 2px dashed ${c('beige')};
        border-radius: 10px;
        font-size: 19px;
        font-weight: 700;
        color: ${c('skyDark')};
        overflow-wrap: anywhere;
        text-align: center;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .step-val.missing {
        color: ${c('muted')};
      }
      .unit {
        font-size: 13px;
        font-weight: 500;
        color: ${c('muted')};
      }
      /* Coral text stays bold. */
      .none {
        color: ${c('alert')};
        font-weight: 700;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  private head(m: NumberModel | null): TemplateResult | typeof nothing {
    const entity = this.config.entity;
    if (!entity) return nothing;
    return renderEntityHead(this.hass, {
      entity,
      cardType: BoberopiaNumberCard.cardType,
      creature: creatureOption(this.config),
      mood: numberMood(m),
    });
  }

  protected override renderBody(): TemplateResult {
    const m = this.model();
    if (!m) {
      return html`<div class="head-row">${this.head(m)}<span class="none">No entity</span></div>`;
    }
    const id = m.entityId;
    const range = m.range
      ? ` · ${formatNumber(this.hass, m.range.min)}–${formatNumber(this.hass, m.range.max)}`
      : '';
    return html`<div class="head-row">
        ${this.head(m)}
        <span class="head-text" title=${`${m.name}${range}`}
          ><span class="name small-name">${m.name}</span>${
            range ? html`<span class="range">${range}</span>` : nothing
          }</span
        >
      </div>
      <div class="step">
        <button
          class="brick-btn neutral minus"
          aria-label="Decrease ${m.name}"
          ?disabled=${!m.canDecrease}
          ${press({ tap: () => this.stepBy(m, -m.step) })}
        >
          −
        </button>
        <div
          class="step-val ${m.valueText === null ? 'missing' : ''}"
          aria-label="${m.name}: ${m.valueText ?? '--'}${m.unit ? ` ${m.unit}` : ''}"
          ${press({ tap: () => fireMoreInfo(this, id) })}
        >
          <span>${m.valueText ?? '--'}</span>
          ${m.unit ? html`<span class="unit">${m.unit}</span>` : nothing}
        </div>
        <button
          class="brick-btn neutral plus"
          aria-label="Increase ${m.name}"
          ?disabled=${!m.canIncrease}
          ${press({ tap: () => this.stepBy(m, m.step) })}
        >
          +
        </button>
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaNumberCard.cardType,
    name: 'Boberopia Number',
    description: 'A stepper with − and + bricks and a creature head for number entities',
  },
  BoberopiaNumberCard,
  DOCS_URL,
);
