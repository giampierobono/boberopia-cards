import '../creatures/index';

import { ControlCardLogic, type ControlModel } from 'bober-core/cards/control';
import { isUnavailable, stateClass } from 'bober-core/format';
import { registerCard } from 'bober-core/register';
import { css, type CSSResult, html, type TemplateResult, unsafeCSS } from 'lit';

import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type PaletteToken, v } from '../shared/palette';
import { brickCardStyles, creatureOption, smallCardStyles } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The state pill's class from the core's state class: lit when on, off when off, dead, else a value. */
export function controlPill(state: string): 'lit' | 'off' | 'dead' | 'value' {
  switch (stateClass(state)) {
    case 'g':
      return 'lit';
    case 'd':
      return 'off';
    case 'r':
      return 'dead';
    default:
      return 'value';
  }
}

/**
 * The state as shown: a number as the core formats it with its unit, a word with its
 * underscores as spaces and a capital first letter (`Not home`, `Unavailable`).
 */
export function controlText(m: ControlModel): string {
  const word = m.valueText === m.state;
  const text = word ? m.valueText.replace(/_/g, ' ') : m.valueText;
  const shown = word ? text.charAt(0).toUpperCase() + text.slice(1) : text;
  return m.unit ? `${shown} ${m.unit}` : shown;
}

/** The head's mood: offline when missing, unavailable or unknown, asleep when off, else happy. */
export function controlMood(state: string): Mood {
  if (isUnavailable(state)) return 'offline';
  return state === 'off' ? 'asleep' : 'happy';
}

/**
 * Compact control, like its terminal twin: the whole card is a cream brick that squashes when
 * pressed, with the head of its creature (or the explicit icon in a badge), the name and the
 * state in a pill: butter while on, beige when off, a sky-ink value otherwise, coral and bold
 * when unavailable. A tap toggles and a hold opens more-info by default.
 */
export class BoberopiaControlCard extends ControlCardLogic {
  static override cardType = 'boberopia-control';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    smallCardStyles,
    brickCardStyles,
    css`
      ha-card.brick-btn {
        grid-template-columns: auto minmax(5ch, 1fr) minmax(0, max-content);
        column-gap: 8px;
        align-items: center;
      }
      .pill {
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
        padding: 2px 9px;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.3;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        border: 2px solid ${c('outline')};
        border-radius: 999px;
        background: ${c('cream')};
      }
      .pill.lit {
        background: ${c('butter')};
      }
      .pill.off {
        background: ${c('beige')};
        color: ${c('muted')};
      }
      .pill.value {
        color: ${c('skyDark')};
      }
      /* Coral text stays bold. */
      .pill.dead {
        color: ${c('alert')};
        font-weight: 700;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  protected override cardClass(): string {
    return `brick-btn ${isUnavailable(this.model().state) ? 'dead' : ''}`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const m = this.model();
    const text = controlText(m);
    return html`${renderEntityHead(this.hass, {
        entity: cfg.entity,
        icon: cfg.icon || undefined,
        cardType: BoberopiaControlCard.cardType,
        creature: creatureOption(cfg),
        mood: controlMood(m.state),
      })}
      <span class="name small-name" title=${m.name}>${m.name}</span>
      <span class="pill ${controlPill(m.state)}" title=${text}>${text}</span>`;
  }
}

registerCard(
  {
    type: BoberopiaControlCard.cardType,
    name: 'Boberopia Control',
    description: 'A compact control brick with a creature head, the name and its state',
  },
  BoberopiaControlCard,
  DOCS_URL,
);
