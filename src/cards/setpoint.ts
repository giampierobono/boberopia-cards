import '../creatures/index';

import {
  SetpointCardLogic,
  type SetpointModel,
  type SetpointVerdict,
} from 'bober-core/cards/setpoint';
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
import { styleMap } from 'lit/directives/style-map.js';

import { moodForState } from '../creatures/mood';
import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { CORE_LEVEL_ENERGY, LEVEL_FILL, type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { barStyles, boberopiaStyles, bubbleStyles, creatureStyles } from '../shared/styles';
import { renderTitleRow, titleStyles } from '../shared/title';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const OFFLINE_BUBBLE = "I can't reach this device";

/** The verdict under the scale, in words. */
export const VERDICT_TEXT: Readonly<Record<SetpointVerdict, string>> = Object.freeze({
  'no-data': 'No data',
  'no-target': 'No target',
  'on-target': 'On target',
  above: 'Above target',
  below: 'Below target',
});

/** The `hvac_action` values of a thermostat at work. */
export const WORKING_ACTIONS: ReadonlySet<string> = new Set([
  'heating',
  'cooling',
  'preheating',
  'drying',
  'defrosting',
]);

/** How the setpoint's resident looks. */
export interface SetpointLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
  /** Whether it walks: only while the device heats or cools. */
  walk: boolean;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * The resident's look for the card's entity (and its target entity, often the thermostat).
 * Missing or unavailable is offline and says so; unknown is offline and quiet. A device
 * that is `off` sleeps. Otherwise its own `say()` or a value far off target (the core's
 * `bad` level) worries it; a thermostat heating or cooling is busy and walks; the rest is
 * happy, or asleep without a value to watch.
 */
export function setpointLook(
  creature: Creature,
  m: SetpointModel,
  stateObj: HassEntity | undefined,
  targetObj: HassEntity | undefined,
  id: string,
): SetpointLook {
  const name = str(stateObj?.attributes.friendly_name) || id;
  const state = stateObj?.state;
  if (state === undefined || moodForState(state) === 'offline') {
    return {
      mood: 'offline',
      bubble: state === 'unknown' ? null : `${name}: ${OFFLINE_BUBBLE}`,
      walk: false,
    };
  }
  const actions = [stateObj?.attributes.hvac_action, targetObj?.attributes.hvac_action].map(str);
  if (state === 'off' || actions.includes('off'))
    return { mood: 'asleep', bubble: null, walk: false };
  const bubble = creature.say?.({ state, attrs: stateObj?.attributes, name }) ?? null;
  if (bubble !== null || m.level === 'bad') return { mood: 'worried', bubble, walk: false };
  if (actions.some((a) => a !== undefined && WORKING_ACTIONS.has(a))) {
    return { mood: 'busy', bubble: null, walk: true };
  }
  return { mood: m.value === null ? 'asleep' : 'happy', bubble: null, walk: false };
}

/**
 * A value against its target on a scale with a tolerance band, read-only like its terminal
 * twin: the current value big on the left, the target on the right, the scale with the
 * value's fill and the target's flag, and the verdict below. Thermole lives on the card.
 */
export class BoberopiaSetpointCard extends SetpointCardLogic {
  static override cardType = 'boberopia-setpoint';

  static override styles = [
    boberopiaStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    barStyles,
    titleStyles,
    css`
      /* A setpoint with no entity has no resident, so no headroom above it. */
      :host([data-quiet]) {
        padding-top: 0;
      }
      .sp-top {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 6px 12px;
      }
      .sp-label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${c('muted')};
      }
      .sp-cur {
        font-size: 40px;
        font-weight: 700;
        line-height: 1.05;
      }
      .sp-unit {
        margin-inline-start: 3px;
        font-size: 15px;
        font-weight: 600;
        color: ${c('muted')};
      }
      .sp-side {
        margin-inline-start: auto;
        text-align: end;
      }
      .sp-tgt {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.1;
        color: ${c('skyDark')};
      }
      .sp-range {
        font-size: 12px;
        color: ${c('muted')};
      }
      /* The scale: the energy track with the tolerance band, the value's fill and the flag. */
      .scale {
        position: relative;
        margin-top: 22px;
      }
      .scale .energy {
        position: relative;
        height: 18px;
      }
      .scale .band {
        position: absolute;
        top: 0;
        bottom: 0;
        background: ${c('mint')};
      }
      .scale .fill {
        position: relative;
      }
      .scale .tgt {
        position: absolute;
        bottom: calc(100% + 1px);
        transform: translateX(-50%);
        font-size: 12px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
        color: ${c('skyDark')};
      }
      .scale .tick {
        position: absolute;
        top: -3px;
        bottom: -3px;
        width: 3px;
        transform: translateX(-50%);
        background: ${c('outline')};
        border-radius: 2px;
      }
      .sp-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        font-size: 12px;
        color: ${c('muted')};
      }
      .sp-verdict {
        padding: 1px 10px;
        font-weight: 700;
        border: 2px solid ${c('outline')};
        border-radius: 999px;
        color: ${c('ink')};
        background: ${c('beige')};
        text-align: center;
      }
      .sp-verdict.fine {
        background: ${c('mint')};
      }
      .sp-verdict.watch {
        background: ${c('butter')};
      }
      .sp-verdict.alert {
        background: ${c('peach')};
        color: ${c('ink')};
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    // The bundle entry already registers the font; this keeps the card self-contained.
    ensureFont();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    super.willUpdate(changed);
    this.toggleAttribute('data-quiet', !this.config.entity);
  }

  /** Thermole by default; the `creature` override when registered. */
  private resident(id: string, stateObj: HassEntity | undefined): Creature {
    const chosen = str((this.config as { creature?: unknown }).creature);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const attrs = stateObj?.attributes;
    return creatureFor({
      cardType: BoberopiaSetpointCard.cardType,
      domain: id.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  private renderScale(m: SetpointModel): TemplateResult {
    const level = CORE_LEVEL_ENERGY[m.level];
    return html`<div class="scale">
      ${
        m.targetPos === null
          ? nothing
          : html`<div class="tgt" style=${styleMap({ left: `${m.targetPos}%` })}>
              ▼ ${m.targetText}
            </div>`
      }
      <div class="energy">
        ${
          m.band === null
            ? nothing
            : html`<div
                class="band"
                style=${styleMap({ left: `${m.band.left}%`, width: `${m.band.width}%` })}
              ></div>`
        }
        ${
          m.valuePos === null
            ? nothing
            : html`<div
                class="fill"
                style=${styleMap({ width: `${m.valuePos}%`, background: LEVEL_FILL[level] })}
              ></div>`
        }
        ${
          m.targetPos === null
            ? nothing
            : html`<div class="tick" style=${styleMap({ left: `${m.targetPos}%` })}></div>`
        }
      </div>
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const m = this.model();
    const level = CORE_LEVEL_ENERGY[m.level];
    let resident: TemplateResult | typeof nothing = nothing;
    if (cfg.entity) {
      const stateObj = this.stateObj();
      const creature = this.resident(cfg.entity, stateObj);
      const look = setpointLook(
        creature,
        m,
        stateObj,
        this.stateObj(cfg.target_entity),
        cfg.entity,
      );
      resident = renderResident(creature, look.mood, {
        walk: look.walk,
        bubble: look.bubble,
        cue: creature.id === 'thermole' && m.value !== null ? String(m.value) : undefined,
      });
    }
    const unit = m.unit ? html`<span class="sp-unit">${m.unit}</span>` : nothing;
    return html`${resident}
      <div class="titled">
        ${renderTitleRow(cfg.title ?? 'Setpoint', cfg.source)}
        <div class="sp-top">
          <div>
            <div class="sp-label">Now</div>
            <div class="sp-cur">${m.valueText ?? '--'}${m.valueText === null ? nothing : unit}</div>
          </div>
          <div class="sp-side">
            <div class="sp-label">Target</div>
            <div class="sp-tgt">
              ${m.targetText ?? '--'}${m.targetText === null ? nothing : unit}
            </div>
            ${
              m.range
                ? html`<div class="sp-range">${m.range.lowText}–${m.range.highText}</div>`
                : nothing
            }
          </div>
        </div>
        ${this.renderScale(m)}
        <div class="sp-foot">
          <span class="sp-lo">${m.minText}</span>
          <span class="sp-verdict ${level}">${VERDICT_TEXT[m.verdict]}</span>
          <span class="sp-hi">${m.maxText}</span>
        </div>
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaSetpointCard.cardType,
    name: 'Boberopia Setpoint',
    description: 'A value against its target on a scale with a tolerance band, with Thermole',
  },
  BoberopiaSetpointCard,
  DOCS_URL,
);
