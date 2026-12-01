import '../creatures/index';

import { type GaugeFooterModel, type GaugeModel, GaugesCardLogic } from 'bober-core/cards/gauges';
import { registerCard } from 'bober-core/register';
import type { HassEntity, Level } from 'bober-core/types';
import {
  css,
  type CSSResult,
  html,
  nothing,
  type PropertyValues,
  type TemplateResult,
  unsafeCSS,
} from 'lit';
import { repeat } from 'lit/directives/repeat.js';

import { moodForState } from '../creatures/mood';
import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { markupStyles } from '../shared/markup-styles';
import { CORE_LEVEL_ENERGY, type EnergyLevel, type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import {
  barStyles,
  boberopiaStyles,
  bubbleStyles,
  buttonStyles,
  creatureStyles,
} from '../shared/styles';
import { renderTitleRow, titleStyles } from '../shared/title';
import { renderEnergyBar } from '../shared/ui';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const OFFLINE_BUBBLE = "I can't reach this device";

/**
 * The energy level of a gauge: under the `warn` threshold is fine, at or past it keep an
 * eye, at or past `bad` it needs you; no value is an empty, beige bar. The thresholds
 * themselves (and `invert`) are the core's `gaugeLevel`.
 */
export const GAUGE_ENERGY: Readonly<Record<Level, EnergyLevel>> = CORE_LEVEL_ENERGY;

/** One gauge as an energy bar: the fill in percent, its colour level and the value text. */
export function gaugeBar(m: GaugeModel): { pct: number; level: EnergyLevel; valueText: string } {
  return {
    pct: Math.round(m.pct * 1000) / 10,
    level: GAUGE_ENERGY[m.level],
    // Like the terminal twin: `--` without a value, `%` without a unit.
    valueText: m.valueText === null ? '--' : `${m.valueText}${m.unit ?? '%'}`,
  };
}

/** The values of a footer entry, space-separated, `--` for each missing one. */
export function footerText(f: GaugeFooterModel): string {
  return f.values.map((x) => x ?? '--').join(' ');
}

/** How the gauges' resident looks. */
export interface GaugesLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * The resident's look. It lives for the first gauge's entity: missing or unavailable is
 * offline and says so, unknown is offline and quiet. Otherwise it is worried when any gauge
 * is at its `bad` level (or its own `say()` has news), and happy when every gauge is fine.
 */
export function gaugesLook(
  creature: Creature,
  models: readonly GaugeModel[],
  stateObj: HassEntity | undefined,
  id: string,
): GaugesLook {
  const name = str(stateObj?.attributes.friendly_name) || id;
  const state = stateObj?.state;
  if (state === undefined || moodForState(state) === 'offline') {
    return {
      mood: 'offline',
      bubble: state === 'unknown' ? null : `${name}: ${OFFLINE_BUBBLE}`,
    };
  }
  const bubble = creature.say?.({ state, attrs: stateObj?.attributes, name }) ?? null;
  const alert = models.some((m) => m.level === 'bad');
  return { mood: alert || bubble !== null ? 'worried' : 'happy', bubble };
}

/**
 * A list of gauges as energy bars that fill green, then yellow at `warn`, then coral at
 * `bad`, with an optional footer of values. Peeplet, the gauge seedling, lives on the card
 * for the first gauge's entity: happy while everything is fine, worried when a gauge needs
 * you, its belly needle on the first gauge's value.
 */
export class BoberopiaGaugesCard extends GaugesCardLogic {
  static override cardType = 'boberopia-gauges';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    barStyles,
    markupStyles,
    titleStyles,
    css`
      /* A card with no gauges has no resident, so no headroom above it. */
      :host([data-quiet]) {
        padding-top: 0;
      }
      /*
       * One row per gauge on a shared grid, so the labels, bars and values line up: each
       * energy row spans the grid and takes its columns (subgrid).
       */
      .gauges {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr) max-content;
        column-gap: 10px;
        row-gap: 10px;
        align-items: center;
      }
      .gauge {
        display: contents;
      }
      .gauges .energy-row {
        display: grid;
        grid-column: 1 / -1;
        grid-template-columns: subgrid;
        align-items: center;
      }
      .gauges .energy-label {
        min-width: 0;
        max-width: 9em;
        overflow-wrap: anywhere;
      }
      .gauges .energy-value {
        min-width: 3.2em;
      }
      .gauge.off .energy-label,
      .gauge.off .energy-value {
        color: ${c('muted')};
      }
      .gauge.alert .energy-value {
        color: ${c('alert')};
      }
      .footer {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: 12px;
        padding-top: 8px;
        border-top: 2px dashed ${c('beige')};
        font-size: 13px;
      }
      .foot-label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${c('muted')};
      }
      /* Narrow: the label sits above its bar and value. */
      @container (max-width: 279px) {
        .gauges .energy-row {
          grid-template-columns: minmax(0, 1fr) max-content;
          row-gap: 2px;
        }
        .gauges .energy-label {
          grid-column: 1 / -1;
          max-width: none;
        }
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
    this.toggleAttribute('data-quiet', this.config.items.length === 0);
  }

  /** The resident for the first gauge: the `creature` override when registered, else the best match. */
  private resident(id: string, stateObj: HassEntity | undefined): Creature {
    const chosen = str((this.config as { creature?: unknown }).creature);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const attrs = stateObj?.attributes;
    return creatureFor({
      cardType: BoberopiaGaugesCard.cardType,
      domain: id.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  private renderGauge(m: GaugeModel): TemplateResult {
    const bar = gaugeBar(m);
    return html`<div class="gauge ${bar.level}">
      ${renderEnergyBar({ pct: bar.pct, level: bar.level, label: m.label, valueText: bar.valueText })}
    </div>`;
  }

  private renderFooter(f: GaugeFooterModel): TemplateResult {
    const label = f.label ? html`<span class="foot-label">${f.label}</span> ` : nothing;
    return html`<span class="foot"
      >${label}<span class=${f.cls ?? 'w'}>${footerText(f)}${f.unit}</span></span
    >`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const models = this.gauges();
    const items = cfg.items.map((it, i) => ({ it, m: models[i] }));
    const footer = this.footer();
    let resident: TemplateResult | typeof nothing = nothing;
    const first = cfg.items[0]?.entity;
    if (first) {
      const stateObj = this.stateObj(first);
      const creature = this.resident(first, stateObj);
      const look = gaugesLook(creature, models, stateObj, first);
      // Only a busy resident walks, and gauges never make it busy: it stays parked.
      resident = renderResident(creature, look.mood, {
        pose: { value: models[0].pct },
        walk: false,
        bubble: look.bubble,
      });
    }
    return html`${resident}
      <div class="titled">
        ${renderTitleRow(cfg.title ?? 'Gauges', cfg.source)}
        <div class="gauges">
          ${repeat(
            items,
            (x, i) => `${i}:${x.it.entity}`,
            (x) => this.renderGauge(x.m),
          )}
        </div>
        ${
          footer.length
            ? html`<div class="footer">${footer.map((f) => this.renderFooter(f))}</div>`
            : nothing
        }
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaGaugesCard.cardType,
    name: 'Boberopia Gauges',
    description: 'Gauges as energy bars with warn and bad thresholds, and Peeplet keeping watch',
  },
  BoberopiaGaugesCard,
  DOCS_URL,
);
