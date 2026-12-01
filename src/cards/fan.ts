import '../creatures/index';

import { fireMoreInfo } from 'bober-core/actions';
import { FanCardLogic, type FanModel } from 'bober-core/cards/fan';
import { press } from 'bober-core/press';
import { registerCard } from 'bober-core/register';
import type { HassEntity } from 'bober-core/types';
import { css, type CSSResult, html, nothing, svg, type TemplateResult, unsafeCSS } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { moodForState } from '../creatures/mood';
import { allCreatures, creatureFor } from '../creatures/registry';
import type { Creature, Mood } from '../creatures/types';
import { DOCS_URL } from '../shared/docs';
import { ensureFont } from '../shared/font';
import { type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import { boberopiaStyles, bubbleStyles, buttonStyles, creatureStyles } from '../shared/styles';
import { titleStyles } from '../shared/title';
import { capitalize } from '../shared/words';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const OFFLINE_BUBBLE = "I can't reach this device";

/** The status word for each core status. */
export const STATUS_TEXT: Readonly<Record<FanModel['status'], string>> = Object.freeze({
  offline: 'Offline',
  on: 'On',
  standby: 'Off',
});

/** A preset as shown: underscores as spaces. */
export const presetLabel = (p: string): string => p.replace(/_/g, ' ');

/** The mode line: `--` when off, the preset, `Manual N%`, or `On`. */
export function modeText(m: FanModel): string {
  switch (m.mode) {
    case 'off':
      return '--';
    case 'preset':
      return capitalize(presetLabel(m.preset));
    case 'manual':
      return `Manual ${m.pctText}%`;
    case 'on':
      return 'On';
  }
}

/** Seconds per pinwheel turn, two decimals (`4.50` at 0%), like the terminal rotor. */
export function spinSeconds(pct: number): string {
  return (pct ? 2.6 - (2.2 * pct) / 100 : 4.5).toFixed(2);
}

/** How the fan's resident looks. */
export interface FanLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
  /** Whether it walks: only while the fan runs (busy). */
  walk: boolean;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * The resident's look. Missing or unavailable is offline and says so; unknown is offline
 * and quiet. Then the creature's own `say()` (Breezle's filter warning) worries it, on or
 * off. Otherwise it is busy and walks while the fan is on, and asleep when it is off.
 */
export function fanLook(creature: Creature, stateObj: HassEntity | undefined, id: string): FanLook {
  const name = str(stateObj?.attributes.friendly_name) || id;
  const state = stateObj?.state;
  if (state === undefined || moodForState(state) === 'offline') {
    return {
      mood: 'offline',
      bubble: state === 'unknown' ? null : `${name}: ${OFFLINE_BUBBLE}`,
      walk: false,
    };
  }
  const bubble = creature.say?.({ state, attrs: stateObj?.attributes, name }) ?? null;
  if (bubble !== null) return { mood: 'worried', bubble, walk: false };
  return state === 'on'
    ? { mood: 'busy', bubble: null, walk: true }
    : { mood: 'asleep', bubble: null, walk: false };
}

/** The pinwheel petals: fill colours, one per quarter turn. */
const PETALS: readonly PaletteToken[] = ['mint', 'butter', 'peach', 'sky'];
const PETAL = 'M50 50 C50 34 58 18 76 14 C80 30 70 46 50 50 Z';
const GREY = '#D9D2C8';

/**
 * Fan: a pastel pinwheel that turns while the fan runs, faster at higher speeds, the
 * status and mode, a row of speed bricks, the power brick and the presets. Breezle lives
 * on the card: busy and walking while it runs, asleep when off, worried about the filter.
 */
export class BoberopiaFanCard extends FanCardLogic {
  static override cardType = 'boberopia-fan';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    bubbleStyles,
    creatureStyles,
    residentStyles,
    titleStyles,
    css`
      .link {
        position: relative;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      /*
       * The source link is about 17px tall; an invisible band centred on it makes the tap target
       * 40px without moving anything.
       */
      .link::after {
        content: '';
        position: absolute;
        top: calc(50% - 20px);
        right: 0;
        left: 0;
        height: 40px;
      }
      .fan-main {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .wheel {
        flex: none;
        width: 92px;
        height: 92px;
        border: 3px solid ${c('outline')};
        border-radius: 50%;
        background: ${c('skyLight')};
        box-shadow: 0 4px 0 ${c('outline')};
        box-sizing: border-box;
        overflow: hidden;
      }
      .wheel.off {
        background: ${c('beige')};
      }
      .wheel svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .blades {
        transform-origin: 50px 50px;
        transform-box: view-box;
      }
      .fan-info {
        min-width: 0;
        flex: 1 1 auto;
      }
      .label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${c('muted')};
      }
      .status {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.15;
      }
      .status.offline {
        color: ${c('alert')};
        font-weight: 700;
      }
      .status.standby {
        color: ${c('muted')};
      }
      .mode {
        font-size: 15px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .mode.idle {
        color: ${c('muted')};
      }
      .meter {
        display: flex;
        gap: 4px;
        margin-top: 4px;
      }
      .meter i {
        flex: 1 1 0;
        max-width: 22px;
        height: 10px;
        border: 2px solid ${c('outline')};
        border-radius: 4px;
        background: #ffffff;
      }
      .meter i.lit {
        background: ${c('butter')};
      }
      .controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px 8px;
        margin-top: 16px;
      }
      .controls .pwr {
        flex: 0 0 auto;
        min-width: 84px;
      }
      /* One brick per core step, wrapping like the terminal twin's segment grid. */
      .speeds {
        display: grid;
        flex-basis: 100%;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 44px), 1fr));
        gap: 10px 6px;
        min-width: 0;
      }
      .speeds .brick-btn {
        min-width: 0;
        padding-inline: 4px;
      }
      .presets {
        display: flex;
        flex-wrap: wrap;
        gap: 10px 8px;
        flex-basis: 100%;
      }
      .presets .brick-btn {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .none {
        color: ${c('alert')};
        font-weight: 700;
      }
      @media (prefers-reduced-motion: no-preference) {
        .wheel.spin .blades {
          animation: boberopia-fan-spin 2s linear infinite;
          animation-duration: var(--boberopia-spin, 2s);
          animation-delay: var(--boberopia-spin-delay, 0s);
        }
        @keyframes boberopia-fan-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      }
    `,
  ];

  override connectedCallback(): void {
    super.connectedCallback();
    // The bundle entry already registers the font; this keeps the card self-contained.
    ensureFont();
  }

  /** Breezle by default; the `creature` override when registered. */
  private resident(id: string, stateObj: HassEntity | undefined): Creature {
    const chosen = str((this.config as { creature?: unknown }).creature);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const attrs = stateObj?.attributes;
    return creatureFor({
      cardType: BoberopiaFanCard.cardType,
      domain: id.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  /**
   * The spin the pinwheel's current animation started with. The negative delay is
   * computed once per start (off to on, or a new duration) from the wall clock and kept
   * across renders, so a re-render at the same speed never restarts the phase. A new speed
   * takes a fresh phase, so the wheel may jump to another angle when the speed changes.
   */
  private spin?: { spinS: string; delay: string };

  /** Animation delay for the current spin; computed when the spin starts or its duration changes. */
  private delayFor(on: boolean, spinS: string): string {
    if (!on) {
      this.spin = undefined;
      return '';
    }
    if (this.spin?.spinS !== spinS) {
      const phase = ((Date.now() / 1000) % Number(spinS)).toFixed(2);
      this.spin = { spinS, delay: `-${phase}s` };
    }
    return this.spin.delay;
  }

  private renderWheel(m: FanModel | null): TemplateResult {
    const dead = !m || m.dead;
    const on = !!m?.on;
    const spinS = spinSeconds(m?.pct ?? 0);
    const delay = this.delayFor(on, spinS);
    const spin = styleMap({
      '--boberopia-spin': `${spinS}s`,
      '--boberopia-spin-delay': delay || undefined,
    });
    return html`<div class="wheel ${on ? 'spin' : 'off'}" style=${spin} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <g class="blades">
          ${PETALS.map(
            (p, i) =>
              svg`<path d=${PETAL} transform="rotate(${i * 90} 50 50)" fill=${dead ? GREY : v(p)}
                stroke="#5A4636" stroke-width="3" stroke-linejoin="round"></path>`,
          )}
        </g>
        <circle cx="50" cy="50" r="8" fill="#FFF8EC" stroke="#5A4636" stroke-width="3"></circle>
      </svg>
    </div>`;
  }

  private renderControls(m: FanModel): TemplateResult {
    const { on, dead, n, lvl, preset } = m;
    return html`<div class="controls">
      <button
        class="brick-btn pwr ${on ? 'lit' : 'off'}"
        aria-pressed=${on ? 'true' : 'false'}
        ?disabled=${dead}
        ${press({ tap: () => this.togglePower(m) })}
      >
        ⏻ ${on ? 'On' : 'Off'}
      </button>
      ${
        m.speeds
          ? html`<div class="speeds" role="group" aria-label="Speed">
              ${Array.from({ length: n }, (_, k) => k + 1).map(
                (i) =>
                  html`<button
                    class="brick-btn speed ${on && i <= lvl ? 'lit' : 'neutral'}"
                    aria-label="Speed ${i} of ${n}"
                    aria-pressed=${on && !preset && lvl === i ? 'true' : 'false'}
                    ?disabled=${dead}
                    ${press({ tap: () => this.setSpeed(m, i) })}
                  >
                    ${i}
                  </button>`,
              )}
            </div>`
          : nothing
      }
      ${
        m.presets.length
          ? html`<div class="presets">
              ${m.presets.map(
                (p) =>
                  html`<button
                    class="brick-btn preset ${on && preset === p ? 'lit' : 'neutral'}"
                    aria-pressed=${on && preset === p ? 'true' : 'false'}
                    ?disabled=${dead}
                    ${press({ tap: () => this.setPreset(m, p) })}
                  >
                    ${capitalize(presetLabel(p))}
                  </button>`,
              )}
            </div>`
          : nothing
      }
    </div>`;
  }

  protected override renderBody(): TemplateResult {
    const cfg = this.config;
    const id = cfg.entity;
    const m = this.model();
    let resident: TemplateResult | typeof nothing = nothing;
    if (id) {
      const stateObj = this.stateObj();
      const creature = this.resident(id, stateObj);
      const look = fanLook(creature, stateObj, id);
      resident = renderResident(creature, look.mood, {
        walk: look.walk,
        bubble: look.bubble,
      });
    }
    const source = id
      ? html`<span class="source link" ${press({ tap: () => fireMoreInfo(this, id) })}
          >${cfg.source || id} ⋯</span
        >`
      : nothing;
    const status = m?.status ?? 'offline';
    return html`${resident}
      <div class="titled">
        <div class="title">
          <span class="title-text">${cfg.title ?? 'Fan'}</span>
          ${source}
        </div>
        <div class="fan-main">
          ${this.renderWheel(m)}
          <div class="fan-info">
            <div class="label">Status</div>
            <div class="status ${status}">${m ? STATUS_TEXT[status] : 'No entity'}</div>
            ${
              m
                ? html`<div class="label">Mode</div>
                    <div class="mode ${m.on ? '' : 'idle'}">${modeText(m)}</div>`
                : nothing
            }
            ${
              m?.n
                ? html`<div class="label">Speed ${m.on && m.lvl ? `${m.lvl}/${m.n}` : '--'}</div>
                    ${
                      m.speeds
                        ? nothing
                        : html`<div class="meter">
                            ${Array.from(
                              { length: m.n },
                              (_, i) => html`<i class=${m.on && i < m.lvl ? 'lit' : ''}></i>`,
                            )}
                          </div>`
                    }`
                : nothing
            }
          </div>
        </div>
        ${m ? this.renderControls(m) : nothing}
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaFanCard.cardType,
    name: 'Boberopia Fan',
    description:
      'A fan or air purifier with a turning pinwheel, speed bricks and presets, with Breezle',
  },
  BoberopiaFanCard,
  DOCS_URL,
);
