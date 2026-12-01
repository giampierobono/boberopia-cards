import '../creatures/index';

import { fireMoreInfo } from 'bober-core/actions';
import { SelectCardLogic, type SelectModel } from 'bober-core/cards/select';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type PaletteToken, v } from '../shared/palette';
import { creatureOption, smallCardStyles } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';
import { capitalize } from '../shared/words';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/**
 * The default minimum width of an option brick. The core leaves it to the card set; a brick
 * is wider than the twin's 52px, so a word like `Dehydrate` fits without breaking.
 */
export const SEG_MIN = '88px';

/**
 * How an option reads. Options a person typed (the card's `options`, or an `input_select`'s)
 * show as written, so `iPhone` stays `iPhone`; a `select` entity's own options are machine
 * values and show in sentence case (`high_speed` is `High speed`). Underscores are spaces
 * either way (the core's option text).
 */
export function optionLabel(fromConfig: boolean, entityId: string): (text: string) => string {
  return fromConfig || entityId.startsWith('input_select.') ? (t) => t : capitalize;
}

/** The head's mood: offline without an entity or when unavailable or unknown, else happy. */
export function selectMood(m: SelectModel | null): Mood {
  return !m || m.dead ? 'offline' : 'happy';
}

/**
 * Segmented selector for `select` / `input_select`, like its terminal twin: the head of its
 * creature, the name (a tap opens more-info) and the current option, then a wrapping row of
 * option bricks with the current one butter. A tap on a brick selects it through the core;
 * unavailable greys and disables every brick.
 */
export class BoberopiaSelectCard extends SelectCardLogic {
  static override cardType = 'boberopia-select';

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
        grid-template-columns: auto minmax(0, 1fr) minmax(0, max-content);
        align-items: center;
        column-gap: 8px;
        margin-bottom: 10px;
        font-size: 14px;
      }
      .name {
        position: relative;
        min-width: 0;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      /*
       * The name is about 19px tall; an invisible band centred on it makes the tap target
       * 40px without moving anything.
       */
      .name::after {
        content: '';
        position: absolute;
        top: calc(50% - 20px);
        right: 0;
        left: 0;
        height: 40px;
      }
      /* The text inside clips with an ellipsis, so the band above is not clipped with it. */
      .name > .small-name {
        display: block;
      }
      .current {
        min-width: 0;
        font-weight: 600;
        color: ${c('skyDark')};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* Coral text stays bold. */
      .current.dead,
      .none {
        color: ${c('alert')};
        font-weight: 700;
      }
      /* One brick per option, wrapping like the twin's segment grid. */
      .seg {
        display: grid;
        grid-template-columns: repeat(
          auto-fit,
          minmax(min(100%, var(--boberopia-seg-min, 88px)), 1fr)
        );
        gap: 10px 6px;
      }
      .seg .brick-btn {
        min-width: 0;
        padding: 6px 6px;
        font-size: 14px;
        line-height: 1.2;
        overflow-wrap: break-word;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  private head(m: SelectModel | null): TemplateResult | typeof nothing {
    const entity = this.config.entity;
    if (!entity) return nothing;
    return renderEntityHead(this.hass, {
      entity,
      cardType: BoberopiaSelectCard.cardType,
      creature: creatureOption(this.config),
      mood: selectMood(m),
    });
  }

  protected override renderBody(): TemplateResult {
    const m = this.model();
    if (!m) {
      return html`<div class="head-row">${this.head(m)}<span class="none">No entity</span></div>`;
    }
    const id = m.entityId;
    const label = optionLabel(this.config.options != null, id);
    const chosen = m.options.find((o) => o.current);
    const current = chosen ? label(chosen.text) : capitalize(m.stateText);
    return html`<div class="head-row">
        ${this.head(m)}
        <span class="name" title=${m.name} ${press({ tap: () => fireMoreInfo(this, id) })}
          ><span class="small-name">${m.name}</span></span
        >
        <span class="current ${m.dead ? 'dead' : ''}" title=${current}>${current}</span>
      </div>
      <div
        class="seg"
        role="group"
        aria-label=${m.name}
        style=${styleMap({ '--boberopia-seg-min': this.config.min ?? SEG_MIN })}
      >
        ${m.options.map(
          (o) =>
            html`<button
              class="brick-btn ${m.dead ? 'off' : o.current ? 'lit' : 'neutral'}"
              aria-pressed=${o.current ? 'true' : 'false'}
              ?disabled=${m.dead}
              ${press({ tap: () => this.choose(id, o.value) })}
            >
              ${label(o.text)}
            </button>`,
        )}
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaSelectCard.cardType,
    name: 'Boberopia Select',
    description: 'A wrapping row of option bricks with a creature head; the current one is butter',
  },
  BoberopiaSelectCard,
  DOCS_URL,
);
