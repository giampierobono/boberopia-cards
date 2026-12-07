import '../creatures/index';

import {
  type LightExtra,
  type SwitchboardButtonModel,
  SwitchboardCardLogic,
  type SwitchboardRowModel,
} from 'bober-core/cards/switchboard';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import type { HomeAssistant } from 'bober-core/types';
import { css, type CSSResult, html, nothing, type TemplateResult, unsafeCSS } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';

import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { headStyles, renderEntityHead } from '../shared/head';
import { type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { boberopiaStyles, bubbleStyles, buttonStyles, creatureStyles } from '../shared/styles';
import { renderTitleRow, titleStyles } from '../shared/title';
import { capitalize } from '../shared/words';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const OFFLINE_BUBBLE = "I can't reach these switches";

/** The head size inside a toggle brick. */
const HEAD = 24;

/** The look of a button: brightness (` 50%`) and colour (`rgb(r,g,b)`); empty strings otherwise. */
export function lightLook(b: LightExtra): { brightness: string; rgb: string } {
  return {
    brightness: b.brightnessText === null ? '' : ` ${b.brightnessText}%`,
    rgb: b.rgb ? `rgb(${b.rgb.join(',')})` : '',
  };
}

/** The look of a row tag: `Offline` in coral, else the state with a capital first letter. */
export function tagLook(tag: { offline: boolean; state: string }): { cls: string; text: string } {
  return tag.offline
    ? { cls: 'offline', text: 'Offline' }
    : { cls: 'online', text: capitalize(tag.state) };
}

/** How the switchboard's resident looks. */
export interface SwitchboardLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
}

/**
 * The resident's look from every button: offline when every button is unavailable, unknown
 * or missing, and then it says so (`<name>: I can't reach these switches`) unless every one
 * of them is merely unknown, like the other residents. Happy when any switch that can be
 * toggled is on, else asleep. It is never busy, so it never walks.
 */
export function switchboardLook(
  rows: readonly SwitchboardRowModel[],
  name: string,
  hass: HomeAssistant | undefined,
): SwitchboardLook {
  const buttons = rows.flatMap((r) => r.buttons);
  if (buttons.length > 0 && buttons.every((b) => b.dead)) {
    const quiet = buttons.every((b) => hass?.states[b.entity]?.state === 'unknown');
    return { mood: 'offline', bubble: quiet ? null : `${name}: ${OFFLINE_BUBBLE}` };
  }
  const on = buttons.some((b) => !b.dead && !b.readOnly && b.on);
  return { mood: on ? 'happy' : 'asleep', bubble: null };
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * The creature id of a toggle's head: the creature that matches the entity (its domain,
 * device class, icon or id words), else Plugsy.
 */
export function headCreatureId(hass: HomeAssistant | undefined, entity: string): string {
  const attrs = hass?.states[entity]?.attributes;
  const m = {
    domain: entity.split('.')[0],
    deviceClass: str(attrs?.device_class),
    icon: str(attrs?.icon),
    entityId: entity,
  };
  const best = creatureFor(m);
  return best.matches(m) > 0 ? best.id : 'plugsy';
}

/**
 * The creature every entity's head maps to, or undefined when the list is empty or the heads
 * disagree (a mixed group keeps the card's own creature). Missing or unavailable entities
 * still match by their id.
 */
export function groupCreature(
  hass: HomeAssistant | undefined,
  entities: readonly string[],
): Creature | undefined {
  let id: string | undefined;
  for (const [i, entity] of entities.entries()) {
    const next = headCreatureId(hass, entity);
    if (i > 0 && next !== id) return undefined;
    id = next;
  }
  if (id === undefined) return undefined;
  return allCreatures().find((x) => x.id === id);
}

/**
 * Rows of toggle bricks, like its terminal twin: each button is a brick with the head of
 * its device's creature (Plugsy unless another one fits), butter when on and beige when
 * off. A tap toggles, a hold opens more-info; sensors are read-only. Plugsy lives on the
 * card: happy while anything is on, asleep when everything is off.
 */
export class BoberopiaSwitchboardCard extends SwitchboardCardLogic {
  static override cardType = 'boberopia-switchboard';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    headStyles,
    titleStyles,
    css`
      .sw-row {
        padding: 10px 0;
      }
      .sw-row + .sw-row {
        border-top: 2px dashed ${c('beige')};
      }
      .sw-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 4px 8px;
        margin-bottom: 8px;
      }
      .sw-label {
        min-width: 0;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${c('muted')};
        overflow-wrap: anywhere;
      }
      .sw-tag {
        padding: 0 10px;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.5;
        border: 2px solid ${c('outline')};
        border-radius: 999px;
        background: ${c('mint')};
      }
      .sw-tag.offline {
        background: ${c('cream')};
        color: ${c('alert')};
        font-weight: 700;
      }
      /* Few buttons stretch to fill the row (auto-fit), and none is wider than the row. */
      .sw-seg {
        display: grid;
        grid-template-columns: repeat(
          auto-fit,
          minmax(min(100%, var(--boberopia-sw-min, 64px)), 1fr)
        );
        gap: 12px 8px;
      }
      /* A toggle brick: the head on top, the label under it, the light's dot in a corner. */
      .sw-seg .brick-btn {
        position: relative;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        padding: 6px 6px 5px;
        font-size: 13px;
        line-height: 1.15;
        text-align: center;
      }
      .sw-text {
        max-width: 100%;
        overflow-wrap: break-word;
      }
      .brick-btn.ro {
        border-style: dashed;
      }
      .brick-btn.dead {
        background: ${c('beige')};
        color: ${c('muted')};
      }
      .brick-btn.dead .sw-text {
        text-decoration: line-through;
      }
      .sw-dot {
        position: absolute;
        top: 5px;
        right: 5px;
        width: 10px;
        height: 10px;
        border: 2px solid ${c('outline')};
        border-radius: 50%;
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    // The bundle entry already registers the font; this keeps the card self-contained.
    ensureFont();
  }

  /** The `creature` override when registered, else the group's creature, else Plugsy. */
  private resident(rows: readonly SwitchboardRowModel[]): Creature {
    const chosen = str((this.config as { creature?: unknown }).creature);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const entities = rows.flatMap((r) => r.buttons.map((b) => b.entity));
    return (
      groupCreature(this.hass, entities) ??
      creatureFor({ cardType: BoberopiaSwitchboardCard.cardType })
    );
  }

  private renderButton(b: SwitchboardButtonModel): TemplateResult {
    const { brightness, rgb } = lightLook(b);
    const fill = b.dead ? 'dead' : b.on ? 'lit' : 'off';
    return html`<button
      class="brick-btn ${fill} ${b.readOnly ? 'ro' : ''}"
      aria-pressed=${b.readOnly ? nothing : b.on ? 'true' : 'false'}
      ?disabled=${b.dead}
      title=${b.entity}
      ${press({ tap: () => this.tapButton(b), hold: () => this.holdButton(b) })}
    >
      ${renderEntityHead(this.hass, {
        entity: b.entity,
        cardType: BoberopiaSwitchboardCard.cardType,
        creature: headCreatureId(this.hass, b.entity),
        size: HEAD,
      })}
      <span class="sw-text">${b.label}${brightness}</span>
      ${rgb ? html`<span class="sw-dot" style=${styleMap({ background: rgb })}></span>` : nothing}
    </button>`;
  }

  private renderRow(r: SwitchboardRowModel, min: string): TemplateResult {
    const look = r.tag ? tagLook(r.tag) : null;
    return html`<div class="sw-row">
      <div class="sw-head">
        <span class="sw-label">${r.label}</span>
        ${look ? html`<span class="sw-tag ${look.cls}">${look.text}</span>` : nothing}
      </div>
      <div class="sw-seg" style=${styleMap({ '--boberopia-sw-min': min })}>
        ${repeat(
          r.buttons,
          (b, i) => `${i}:${b.entity}`,
          (b) => this.renderButton(b),
        )}
      </div>
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const rows = this.rowModels();
    const title = cfg.title ?? 'Switchboard';
    const look = switchboardLook(rows, title, this.hass);
    const switches = rows.flatMap((row) => row.buttons).filter((button) => !button.readOnly);
    const active = switches
      .filter((button) => !button.dead && button.on)
      .map((button) => button.entity);
    const unavailable = switches.filter((button) => button.dead).length;
    const source =
      (cfg as { show_activity?: boolean }).show_activity === true
        ? `${active.length} / ${switches.length} on${unavailable ? ` · ${unavailable} unavailable` : ''}`
        : cfg.source;
    return html`${renderResident(this.resident(rows), look.mood, { bubble: look.bubble, active })}
      <div class="titled">
        ${renderTitleRow(title, source)} ${rows.map((r) => this.renderRow(r, cfg.min ?? '64px'))}
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaSwitchboardCard.cardType,
    name: 'Boberopia Switchboard',
    description:
      'Rows of toggle bricks with a creature head each; tap toggles, hold opens the entity',
  },
  BoberopiaSwitchboardCard,
  DOCS_URL,
);
