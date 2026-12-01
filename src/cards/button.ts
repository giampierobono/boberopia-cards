import '../creatures/index';

import { ButtonCardLogic } from 'bober-core/cards/button';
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

/** The head size of the stacked `size: small` layout; the large one uses the 28px default. */
const SMALL_HEAD = 32;

/** The fill of a button brick: butter while lit, beige when off or unavailable, else cream. */
export function buttonFill(entity: string | undefined, state: string | undefined): string {
  if (isDead(entity, state)) return 'dead';
  if (!entity) return 'neutral';
  return state === 'on' ? 'lit' : 'off';
}

/**
 * Touch button, like its terminal twin: the whole card is a brick that squashes when
 * pressed, butter while its entity is on and beige when it is off, with the head of its
 * creature and the name. `size: small` stacks the head over the name. With an entity a tap
 * toggles it by default.
 */
export class BoberopiaButtonCard extends ButtonCardLogic {
  static override cardType = 'boberopia-button';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    smallCardStyles,
    brickCardStyles,
    css`
      ha-card.brick-btn {
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 10px;
        align-items: center;
        padding: 8px 12px;
      }
      .name {
        font-size: 16px;
      }
      /* The stacked layout: the head over the name, both centred; the name wraps. */
      ha-card.brick-btn.small {
        grid-template-columns: minmax(0, 1fr);
        justify-items: center;
        align-content: center;
        row-gap: 4px;
        padding: 8px 6px;
      }
      ha-card.small .name {
        max-width: 100%;
        font-size: 14px;
        line-height: 1.2;
        white-space: normal;
        overflow-wrap: anywhere;
        text-align: center;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  protected override cardClass(): string {
    const fill = buttonFill(this.config.entity, this.stateObj()?.state);
    return `brick-btn ${fill} ${this.small ? 'small' : ''}`;
  }

  protected override cardStyle(): Readonly<Record<string, string>> {
    return accentStyle(this.config.icon_color);
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    return html`${renderEntityHead(this.hass, {
        entity: cfg.entity,
        icon: cfg.icon || undefined,
        cardType: BoberopiaButtonCard.cardType,
        creature: creatureOption(cfg),
        mood: commandMood(cfg.entity, this.stateObj()?.state),
        size: this.small ? SMALL_HEAD : undefined,
      })} <span class="name small-name" title=${cfg.name}>${cfg.name}</span>`;
  }
}

registerCard(
  {
    type: BoberopiaButtonCard.cardType,
    name: 'Boberopia Button',
    description: 'A touch brick with a creature head that lights up while its entity is on',
  },
  BoberopiaButtonCard,
  DOCS_URL,
);
