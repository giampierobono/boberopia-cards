import '../creatures/index';

import { ClockCardLogic } from 'bober-core/cards/clock';
import { renderMarkup } from 'bober-core/markup';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';

import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { markupStyles } from '../shared/markup-styles';
import { type PaletteToken, v } from '../shared/palette';
import { creatureOption } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** Tockle's head size beside the time. */
export const CLOCK_HEAD_SIZE = 56;

/**
 * Wall clock, like its terminal twin: the time with Tockle's head beside it, the date, a
 * free-form `body` in the markup vocabulary (plain text or a live template), and a
 * full-screen night overlay while `night_entity` is on (a tap hides it for a minute). The
 * head is happy, or follows `entity` when one is set, and never moves on its own; the shared
 * clock updates only the time and date text.
 */
export class BoberopiaClockCard extends ClockCardLogic {
  static override cardType = 'boberopia-clock';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    markupStyles,
    css`
      /* No creature peeks over the card (the head sits inside), so no headroom above it.
         The night overlay is position: fixed in this shadow root: containment on the host
         or ha-card would make them its containing block and trap it. */
      :host {
        padding-top: 0;
        content-visibility: visible;
        contain: none;
      }
      ha-card {
        content-visibility: visible;
        contain: none;
        overflow: visible;
      }
      ha-card.hold {
        cursor: pointer;
      }
      .wrap {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 16px;
        height: 100%;
        min-height: 300px;
        /* The size container lives here, never on the host or ha-card (see above). */
        container-type: inline-size;
      }
      .now {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .time {
        min-width: 0;
        font-size: clamp(36px, min(6.5vw, 30cqw), 110px);
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.02em;
        color: ${c('ink')};
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }
      .date {
        font-size: 22px;
        font-weight: 600;
        margin-top: 10px;
        color: ${c('skyDark')};
        overflow-wrap: anywhere;
      }
      .body {
        font-size: 22px;
        line-height: 1.5;
        padding-top: 12px;
        border-top: 2px dashed ${c('beige')};
        overflow-wrap: anywhere;
      }
      .night {
        position: fixed;
        inset: 0;
        z-index: 1000;
        background: #1e1812;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-family: 'Fredoka', 'Nunito', 'Segoe UI Rounded', system-ui, sans-serif;
      }
      .night-time {
        font-size: 120px;
        color: #5a4636;
        font-weight: 700;
        line-height: 1.45;
        text-shadow: none;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  /**
   * The overlay is a sibling of `ha-card`, outside the card's overflow and its tap/hold
   * target.
   */
  protected override render(): TemplateResult {
    const night = this.showNight()
      ? html`<div
          class="night"
          role="button"
          tabindex="0"
          aria-label="Hide the night screen for a minute"
          data-bober-own-action
          @click=${this.onNightClick}
          @keydown=${this.onNightKey}
        >
          <div class="night-time">${this.timeText()}</div>
        </div>`
      : nothing;
    return html`${super.render()}${night}`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const head = renderEntityHead(this.hass, {
      entity: cfg.entity,
      cardType: BoberopiaClockCard.cardType,
      creature: creatureOption(cfg),
      size: CLOCK_HEAD_SIZE,
    });
    const body = this.hasBody()
      ? html`<div class="body">${renderMarkup(this.bodyText())}</div>`
      : nothing;
    return html`<div class="wrap">
      <div>
        <div class="now">${head}<span class="time">${this.timeText()}</span></div>
        <div class="date">${this.dateText()}</div>
      </div>
      ${body}
    </div>`;
  }
}

registerCard(
  {
    type: BoberopiaClockCard.cardType,
    name: 'Boberopia Clock',
    description: 'A wall clock with Tockle, the date, a templated body and a night screen',
  },
  BoberopiaClockCard,
  DOCS_URL,
);
