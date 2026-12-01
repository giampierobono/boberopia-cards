import '../creatures/index';

import { ActionCardLogic } from 'bober-core/cards/action';
import { registerCard } from 'bober-core/register';
import { css, html, type TemplateResult } from 'lit';

import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import {
  accentStyle,
  brickCardStyles,
  commandMood,
  creatureOption,
  isDead,
  smallCardStyles,
} from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';

/**
 * Small command button, like its terminal twin: the whole card is a cream brick that squashes
 * when pressed, with the head of its creature and the name. The head follows the entity
 * when there is one; an unavailable or missing entity greys the brick. A tap runs the required `tap_action`.
 */
export class BoberopiaActionCard extends ActionCardLogic {
  static override cardType = 'boberopia-action';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    smallCardStyles,
    brickCardStyles,
    css`
      ha-card.brick-btn {
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 8px;
        align-items: center;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  protected override cardClass(): string {
    return `brick-btn ${isDead(this.config.entity, this.stateObj()?.state) ? 'dead' : ''}`;
  }

  protected override cardStyle(): Readonly<Record<string, string>> {
    return accentStyle(this.config.icon_color);
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    return html`${renderEntityHead(this.hass, {
        entity: cfg.entity,
        icon: cfg.icon || undefined,
        cardType: BoberopiaActionCard.cardType,
        creature: creatureOption(cfg),
        mood: commandMood(cfg.entity, this.stateObj()?.state),
      })} <span class="name small-name" title=${cfg.name}>${cfg.name}</span>`;
  }
}

registerCard(
  {
    type: BoberopiaActionCard.cardType,
    name: 'Boberopia Action',
    description: 'A small command brick with a creature head; a tap runs its action',
  },
  BoberopiaActionCard,
  DOCS_URL,
);
