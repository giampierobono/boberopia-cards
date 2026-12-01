import '../creatures/index';

import { TileCardLogic } from 'bober-core/cards/tile';
import { registerCard } from 'bober-core/register';
import type { Level } from 'bober-core/types';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';

import { moodForState } from '../creatures/mood';
import type { Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type PaletteToken, v } from '../shared/palette';
import { accentStyle, creatureOption, smallCardStyles } from '../shared/small';
import { boberopiaStyles, buttonStyles } from '../shared/styles';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** The word for each level, read by screen readers (the bar and the head show it). */
export const LEVEL_TEXT: Readonly<Record<Level, string>> = Object.freeze({
  ok: 'Fine',
  warn: 'Keep an eye',
  bad: 'Needs you',
  off: 'Off',
});

/**
 * The head's mood from the tile's level: fine is happy, warn and bad are worried, and off is
 * offline when the entity is missing or unavailable (asleep when the config set it off).
 */
export function tileMood(level: Level, state: string | undefined, entity?: string): Mood {
  if (level === 'ok') return 'happy';
  if (level === 'warn' || level === 'bad') return 'worried';
  return entity && moodForState(state) === 'offline' ? 'offline' : 'asleep';
}

/**
 * Status tile, like its terminal twin: a compact brick with the head of its creature, the
 * label, the value and the sub line. A bar on the left edge carries the level: butter when
 * fine, yellow to keep an eye, coral when it needs you, beige when off. A tap opens
 * more-info.
 */
export class BoberopiaTileCard extends TileCardLogic {
  static override cardType = 'boberopia-tile';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    headStyles,
    smallCardStyles,
    css`
      /* A column centred vertically, so a tile taller than its content keeps it in the middle. */
      ha-card {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2px;
        min-height: 78px;
        padding: 8px 10px 8px 18px;
        overflow: hidden;
      }
      ha-card.hold {
        cursor: pointer;
      }
      /* The level bar inside the left edge, outlined on its right. */
      .bar {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 7px;
        background: ${c('butter')};
        border-right: 3px solid ${c('outline')};
      }
      .lv-warn .bar {
        background: ${c('watch')};
      }
      .lv-bad .bar {
        background: ${c('alert')};
      }
      .lv-off .bar {
        background: ${c('beige')};
      }
      .top {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        column-gap: 6px;
      }
      .label {
        font-size: 12px;
        letter-spacing: 0.04em;
        color: var(--boberopia-accent, ${c('muted')});
      }
      .value {
        min-width: 0;
        font-size: 19px;
        font-weight: 700;
        line-height: 1.2;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lv-warn .value {
        color: ${c('heatInk')};
      }
      /* Coral text stays bold. */
      .lv-bad .value {
        color: ${c('alert')};
        font-weight: 700;
      }
      .value.missing {
        color: ${c('muted')};
      }
      .sub {
        min-height: 1.3em;
        font-size: 12px;
        color: ${c('muted')};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
  }

  protected override cardClass(): string {
    return `lv-${this.model().level}`;
  }

  protected override cardStyle(): Readonly<Record<string, string>> {
    return accentStyle(this.resolved().icon_color);
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.resolved();
    const m = this.model(cfg);
    // icon_anim is accepted for parity, but a small card's head never moves on its own.
    const head = renderEntityHead(this.hass, {
      entity: cfg.entity,
      icon: cfg.icon || undefined,
      cardType: BoberopiaTileCard.cardType,
      creature: creatureOption(cfg),
      mood: tileMood(m.level, this.stateObj()?.state, cfg.entity),
    });
    return html`<span class="bar"></span>
      <div class="top">
        ${head}
        <span class="label small-name" title=${m.label}>${m.label}</span>
      </div>
      <div class="value ${m.value === null ? 'missing' : ''}" title=${m.value ?? '--'}>
        ${m.value ?? '--'}
      </div>
      <div class="sub" title=${m.sub || nothing}>${m.sub}</div>
      <span class="sr">${LEVEL_TEXT[m.level]}</span>`;
  }
}

registerCard(
  {
    type: BoberopiaTileCard.cardType,
    name: 'Boberopia Tile',
    description: 'A status tile with a creature head, its value and a level bar on the edge',
  },
  BoberopiaTileCard,
  DOCS_URL,
);
