import '../creatures/index';

import { PanelCardLogic } from 'bober-core/cards/panel';
import { renderIcon } from 'bober-core/icon';
import { renderMarkup } from 'bober-core/markup';
import { registerCard } from 'bober-core/register';
import type { HassEntity } from 'bober-core/types';
import {
  css,
  type CSSResult,
  html,
  nothing,
  type PropertyValues,
  type TemplateResult,
  unsafeCSS,
} from 'lit';

import { DONE_STATES } from '../creatures/fryble';
import { moodForState } from '../creatures/mood';
import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { markupStyles } from '../shared/markup-styles';
import { type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { boberopiaStyles, bubbleStyles, creatureStyles } from '../shared/styles';
import { mapTerminalColor } from '../shared/terminal-map';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

/** Weather conditions that worry a weather panel's resident. */
const STORMY_STATES: ReadonlySet<string> = new Set([
  'lightning',
  'lightning-rainy',
  'hail',
  'exceptional',
]);

const OFFLINE_BUBBLE = "I can't reach this device";

/**
 * States in which an appliance is at work: cooking, drying, purifying and the like. Its
 * resident is busy then, and only a busy resident walks; every other state stays parked.
 */
export const ACTIVE_STATES: ReadonlySet<string> = new Set([
  'on',
  'cooking',
  'preheating',
  'heating',
  'baking',
  'frying',
  'running',
  'working',
  'busy',
  'drying',
  'dehumidifying',
  'humidifying',
  'purifying',
  'cleaning',
]);

/** How the panel's resident looks. */
export interface PanelLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
  /** Whether it walks: only while the appliance is busy. */
  walk: boolean;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * The resident's look for the panel's entity. A missing or unavailable entity is offline
 * and says so; unknown is offline and quiet. Otherwise the creature's own `say()` is the
 * bubble: a finished cycle is happy news, any other event (a full tank, a worn filter)
 * worries it. A working appliance is busy and walks; the rest sit parked. A `weather.*`
 * entity is always awake: happy, or worried in a storm, and it never walks.
 */
export function panelLook(
  creature: Creature,
  stateObj: HassEntity | undefined,
  id: string,
): PanelLook {
  const name = str(stateObj?.attributes.friendly_name) || id;
  const state = stateObj?.state;
  if (state === undefined || moodForState(state) === 'offline') {
    return {
      mood: 'offline',
      bubble: state === 'unknown' ? null : `${name}: ${OFFLINE_BUBBLE}`,
      walk: false,
    };
  }
  if (id.startsWith('weather.')) {
    // The sky never makes the resident sleep or walk: calm weather is happy, a storm worries it.
    return {
      mood: STORMY_STATES.has(state.toLowerCase()) ? 'worried' : 'happy',
      bubble: null,
      walk: false,
    };
  }
  if (creature.id === 'tockle' && Number.isFinite(Number(state)) && Number(state) > 0) {
    return { mood: 'busy', bubble: null, walk: false };
  }
  const lower = state.toLowerCase();
  const bubble = creature.say?.({ state, attrs: stateObj?.attributes, name }) ?? null;
  const mood: Mood =
    bubble !== null && DONE_STATES.has(lower)
      ? 'happy'
      : moodForState(state, { attention: bubble !== null, active: ACTIVE_STATES.has(lower) });
  return { mood, bubble, walk: mood === 'busy' };
}

/**
 * A free-form panel: a title with its source on the right and a markup body, both from
 * plain text or live templates. When the panel has an entity, the creature that fits it
 * (Fryble on a fryer, Dampling on a dehumidifier, Breezle on a purifier) lives on the card
 * and speaks up on its own events. A panel with no entity stays a quiet text card.
 */
export class BoberopiaPanelCard extends PanelCardLogic {
  static override cardType = 'boberopia-panel';

  /**
   * Base font size of each `size` on `ha-card`: `s` 12px, `m` 14px (every Boberopia
   * card) and `l` 18px for wall tablets. The title, source and markup scale with it.
   */
  static override styles = [
    boberopiaStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    markupStyles,
    css`
      /* A text-only panel has no resident, so no headroom above it. */
      :host([data-quiet]) {
        padding-top: 0;
      }
      :host([data-size='s']) ha-card {
        font-size: 12px;
      }
      :host([data-size='m']) ha-card {
        font-size: 14px;
      }
      :host([data-size='l']) ha-card {
        font-size: 18px;
      }
      ha-card.hold {
        cursor: pointer;
      }
      .panel {
        container-type: inline-size;
        min-width: 0;
      }
      .title {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        column-gap: 12px;
        row-gap: 2px;
      }
      .title-text {
        min-width: 0;
        font-size: 1.15em;
        font-weight: 700;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .source {
        min-width: 0;
        margin-inline-start: auto;
        font-size: 0.9em;
        font-weight: 500;
        color: ${c('muted')};
        text-align: end;
        overflow-wrap: anywhere;
      }
      /* With no title, the source is the whole row and reads from the start. */
      .title.source-only .source {
        margin-inline-start: 0;
        text-align: start;
      }
      /* On a narrow card the source drops under the title. */
      @container (max-width: 279px) {
        .source {
          flex-basis: 100%;
          text-align: start;
        }
      }
      /* With an icon: the body (or, with no body, the title row) beside the icon on the right. */
      .with-icon {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .text {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .side {
        flex: none;
        align-self: center;
      }
      .side ha-icon {
        --mdc-icon-size: var(--bober-icon-size, 30px);
        display: block;
        width: var(--bober-icon-size, 30px);
        height: var(--bober-icon-size, 30px);
      }
      @media (prefers-reduced-motion: no-preference) {
        .side .spin {
          animation: boberopia-icon-spin 18s linear infinite;
        }
        .side .float {
          animation: boberopia-icon-float 3.2s ease-in-out infinite;
        }
        .side .pulse {
          animation: boberopia-icon-pulse 1.6s ease-in-out infinite;
        }
        @keyframes boberopia-icon-spin {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes boberopia-icon-float {
          50% {
            transform: translateY(-3px);
          }
        }
        @keyframes boberopia-icon-pulse {
          50% {
            opacity: 0.4;
          }
        }
      }
      .body {
        min-width: 0;
        line-height: 1.4;
        overflow-wrap: anywhere;
      }
      .title + .body,
      .title + .with-icon {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 2px dashed ${c('beige')};
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    // The bundle entry already registers the font; this keeps the card self-contained.
    ensureFont();
  }

  protected override cardClass(): string {
    return 'panel-card';
  }

  /** The resident for the panel's entity: the `creature` override when registered, else the best match. */
  private resident(id: string, stateObj: HassEntity | undefined): Creature {
    const chosen = str((this.config as { creature?: unknown }).creature);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const attrs = stateObj?.attributes;
    return creatureFor({
      cardType: BoberopiaPanelCard.cardType,
      domain: id.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    this.setAttribute('data-size', this.size());
    this.toggleAttribute('data-quiet', !this.config.entity);
  }

  private renderTitleRow(): TemplateResult | typeof nothing {
    if (!this.hasHead()) return nothing;
    const title = this.fieldText('title');
    const source = this.fieldText('source');
    return html`<div class="title${title ? '' : ' source-only'}">
      ${title ? html`<span class="title-text">${title}</span>` : nothing}
      ${source ? html`<span class="source">${renderMarkup(source)}</span>` : nothing}
    </div>`;
  }

  /** The side icon: nothing while `icon` is empty or loading; an unknown `icon_anim` does not animate. */
  private sideIcon(): TemplateResult | typeof nothing {
    const m = this.iconModel();
    if (!m) return nothing;
    // A terminal colour is read again in the Boberopia palette, as on the small cards.
    const color = mapTerminalColor(m.color.trim() || undefined);
    return renderIcon(m.icon, 30, { cls: m.anim, style: color ? { color } : {} });
  }

  protected override renderBody(): TemplateResult {
    const id = this.config.entity;
    let resident: TemplateResult | typeof nothing = nothing;
    if (id) {
      const stateObj = this.stateObj();
      const creature = this.resident(id, stateObj);
      const look = panelLook(creature, stateObj, id);
      resident = renderResident(creature, look.mood, { walk: look.walk, bubble: look.bubble });
    }
    const head = this.renderTitleRow();
    const body = this.hasBody()
      ? html`<div class="body">${renderMarkup(this.fieldText('body'))}</div>`
      : nothing;
    const icon = this.sideIcon();
    // The icon faces the body (the value), as on the tile; with no body it faces the title row.
    let content: TemplateResult;
    if (icon === nothing) content = html`${head}${body}`;
    else if (body !== nothing)
      content = html`${head}
        <div class="with-icon">
          <div class="text">${body}</div>
          <div class="side">${icon}</div>
        </div>`;
    else
      content = html`<div class="with-icon">
        <div class="text">${head}</div>
        <div class="side">${icon}</div>
      </div>`;
    return html`${resident}
      <div class="panel">${content}</div>`;
  }
}

registerCard(
  {
    type: BoberopiaPanelCard.cardType,
    name: 'Boberopia Panel',
    description: 'A free-form text panel with live markup, and the appliance creature living on it',
  },
  BoberopiaPanelCard,
  DOCS_URL,
);
