import '../creatures/index';

import { fireMoreInfo } from 'bober-core/actions';
import {
  VacuumCardLogic,
  type VacuumCommand,
  vacuumFlags,
  type VacuumModel,
} from 'bober-core/cards/vacuum';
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
import { CORE_LEVEL_ENERGY, type PaletteToken, v } from '../shared/palette';
import { renderResident, residentStyles } from '../shared/resident';
import {
  barStyles,
  boberopiaStyles,
  bubbleStyles,
  buttonStyles,
  creatureStyles,
} from '../shared/styles';
import { titleStyles } from '../shared/title';
import { renderEnergyBar } from '../shared/ui';

/** A palette token inside a `css` template. */
const c = (token: PaletteToken): CSSResult => unsafeCSS(v(token));

const OFFLINE_BUBBLE = "I can't reach this device";

const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** A raw state as words: underscores as spaces, the first letter capitalized. */
export const stateWords = (s: string): string => capitalize(s.replace(/_/g, ' '));

/** The status line: `Offline` when dead, else the raw state as words (`Return to base`). */
export const statusText = (m: VacuumModel): string => (m.dead ? 'Offline' : stateWords(m.state));

/** The battery value: the percent in the profile's digits, or `--` when unknown. */
export const batteryValue = (m: VacuumModel): string =>
  m.batteryText === null ? '--' : `${m.batteryText}%`;

/** Seconds per lap on the floor tile: a calm lap while cleaning, a quick one home. */
export const lapSeconds = (m: Pick<VacuumModel, 'cleaning'>): string => (m.cleaning ? '3' : '1.6');

/** One command brick: its glyph, its word and its resting fill. */
interface CommandBrick {
  cmd: VacuumCommand;
  glyph: string;
  word: string;
  fill: 'go' | 'neutral';
  /** Whether the brick shows as pressed (lit). */
  on(m: VacuumModel): boolean;
}

/** The command bricks in the twin's order; `locate` only when the card offers it. */
export const COMMANDS: readonly CommandBrick[] = Object.freeze([
  { cmd: 'start', glyph: '▶', word: 'Start', fill: 'go', on: (m) => m.cleaning },
  { cmd: 'pause', glyph: '❚❚', word: 'Pause', fill: 'neutral', on: (m) => m.state === 'paused' },
  { cmd: 'dock', glyph: '⌂', word: 'Dock', fill: 'neutral', on: (m) => m.returning || m.docked },
  { cmd: 'stop', glyph: '■', word: 'Stop', fill: 'neutral', on: () => false },
  { cmd: 'locate', glyph: '◎', word: 'Locate', fill: 'neutral', on: () => false },
]);

/** How the vacuum's resident looks. */
export interface VacuumLook {
  mood: Mood;
  /** What the resident says, or `null`. */
  bubble: string | null;
  /** Whether it walks: only while the robot is on the move (busy). */
  walk: boolean;
}

const str = (x: unknown): string | undefined => (typeof x === 'string' ? x : undefined);

/**
 * The resident's look. Missing or unavailable is offline and says so; unknown is offline
 * and quiet. Then the creature's own `say()` (Scuttlebot asks for help on an error)
 * worries it, and an error stays worried even with a resident that has nothing to say.
 * Cleaning or heading home is busy and walks; docked or charging is asleep on its dock;
 * anything else (paused, idle) is happy and parked.
 */
export function vacuumLook(
  creature: Creature,
  stateObj: HassEntity | undefined,
  id: string,
): VacuumLook {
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
  const { status } = vacuumFlags(state, null);
  if (bubble !== null || status === 'error') return { mood: 'worried', bubble, walk: false };
  switch (status) {
    case 'cleaning':
    case 'returning':
      return { mood: 'busy', bubble: null, walk: true };
    case 'docked':
      return { mood: 'asleep', bubble: null, walk: false };
    default:
      return { mood: 'happy', bubble: null, walk: false };
  }
}

/** Crumb positions on the floor tile, in viewBox units; they twinkle while the robot moves. */
const CRUMBS: readonly (readonly [number, number])[] = [
  [30, 36],
  [68, 30],
  [72, 62],
  [34, 66],
  [56, 44],
];
const GREY = '#D9D2C8';
const GREY_DARK = '#B9AFA3';
const OUTLINE = '#5A4636';
const DUST = '#BFAE9C';

/**
 * Robot vacuum: a little floor tile where the robot laps the rug while it cleans (faster on
 * its way home) and sits on its dock when docked, the status, the battery as an energy bar,
 * the charging line and the start / pause / dock / stop (and locate) bricks. Scuttlebot lives
 * on the card: busy and walking while the robot moves, asleep on its dock, worried when stuck.
 */
export class BoberopiaVacuumCard extends VacuumCardLogic {
  static override cardType = 'boberopia-vacuum';

  static override styles = [
    boberopiaStyles,
    buttonStyles,
    barStyles,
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
      .vac-main {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .tile {
        flex: none;
        width: 92px;
        height: 92px;
        border: 3px solid ${c('outline')};
        border-radius: 12px;
        background: ${c('leaf')};
        box-shadow: 0 4px 0 ${c('outline')};
        box-sizing: border-box;
        overflow: hidden;
      }
      .tile.offline {
        background: ${c('beige')};
      }
      .tile.error {
        background: ${c('peach')};
      }
      .tile svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .orbit {
        transform-origin: 50px 50px;
        transform-box: view-box;
      }
      .vac-info {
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
        overflow-wrap: anywhere;
      }
      .status.offline,
      .status.error {
        color: ${c('alert')};
        font-weight: 700;
      }
      .status.returning {
        color: ${c('skyDark')};
      }
      .status.docked,
      .status.cleaning {
        color: ${c('leafInk')};
      }
      .chg {
        font-size: 15px;
        font-weight: 600;
        color: ${c('muted')};
        overflow-wrap: anywhere;
      }
      .battery {
        margin-top: 14px;
      }
      /* One brick per command, wrapping like the fan's speed bricks. */
      .commands {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 44px), 1fr));
        gap: 10px 6px;
        min-width: 0;
        margin-top: 16px;
      }
      .commands .brick-btn {
        min-width: 0;
        flex-direction: column;
        gap: 0;
        padding: 4px 2px;
        font-size: 13px;
        line-height: 1.1;
      }
      .commands .word {
        max-width: 100%;
        overflow-wrap: anywhere;
      }
      @media (prefers-reduced-motion: no-preference) {
        .tile.moving .orbit {
          animation: boberopia-vacuum-lap 3s linear infinite;
          animation-duration: var(--boberopia-lap, 3s);
        }
        .tile.moving .crumb {
          animation: boberopia-vacuum-crumb 1.85s ease-in-out infinite;
        }
        @keyframes boberopia-vacuum-lap {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes boberopia-vacuum-crumb {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.15;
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

  /** Scuttlebot by default; the `creature` override when registered. */
  private resident(id: string, stateObj: HassEntity | undefined): Creature {
    const chosen = str((this.config as { creature?: unknown }).creature);
    const own = chosen ? allCreatures().find((x) => x.id === chosen) : undefined;
    if (own) return own;
    const attrs = stateObj?.attributes;
    return creatureFor({
      cardType: BoberopiaVacuumCard.cardType,
      domain: id.split('.')[0],
      deviceClass: str(attrs?.device_class),
      icon: str(attrs?.icon),
      entityId: id,
    });
  }

  /** The robot on the floor tile: a butter puck with a cream dome. */
  private puck(x: number, y: number, dead: boolean): TemplateResult {
    return svg`<g class="puck">
      <circle cx=${x} cy=${y} r="10" fill=${dead ? GREY : v('butter')} stroke=${OUTLINE}
        stroke-width="3"></circle>
      <circle cx=${x} cy=${y - 1} r="4.5" fill=${dead ? GREY_DARK : v('cream')} stroke=${OUTLINE}
        stroke-width="2"></circle>
    </g>`;
  }

  private renderTile(m: VacuumModel | null): TemplateResult {
    const dead = !m || m.dead;
    const moving = !!m && (m.cleaning || m.returning);
    const docked = !!m?.docked;
    const look = dead ? 'offline' : m.err ? 'error' : moving ? 'moving' : 'still';
    const lap = styleMap({ '--boberopia-lap': m && moving ? `${lapSeconds(m)}s` : undefined });
    return html`<div class="tile ${look}" style=${lap} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="48"
          r="34"
          fill=${dead ? GREY : v('skyLight')}
          stroke=${OUTLINE}
          stroke-width="2.5"
        ></circle>
        <circle
          cx="50"
          cy="48"
          r="24"
          fill="none"
          stroke=${OUTLINE}
          stroke-opacity="0.25"
          stroke-width="2"
          stroke-dasharray="3 4"
        ></circle>
        ${
          moving
            ? CRUMBS.map(
                ([x, y], i) =>
                  svg`<circle class="crumb" cx=${x} cy=${y} r="2.4" fill=${DUST}
                    style=${styleMap({ animationDelay: `${(i * 0.37).toFixed(2)}s` })}></circle>`,
              )
            : nothing
        }
        <rect
          x="36"
          y="84"
          width="28"
          height="9"
          rx="4.5"
          fill=${dead ? GREY_DARK : v('mint')}
          stroke=${OUTLINE}
          stroke-width="2.5"
        ></rect>
        ${
          moving
            ? svg`<g class="orbit">${this.puck(50, 24, false)}</g>`
            : this.puck(50, docked ? 74 : 48, dead)
        }
      </svg>
    </div>`;
  }

  private renderCommands(m: VacuumModel): TemplateResult {
    const shown = COMMANDS.filter((b) => b.cmd !== 'locate' || m.locate);
    return html`<div class="commands" role="group" aria-label="Commands">
      ${shown.map((b) => {
        const on = b.on(m);
        return html`<button
          class="brick-btn cmd ${b.cmd} ${on ? 'lit' : b.fill}"
          aria-pressed=${on ? 'true' : 'false'}
          ?disabled=${m.disabled[b.cmd]}
          ${press({ tap: () => this.command(m, b.cmd) })}
        >
          <span class="glyph" aria-hidden="true">${b.glyph}</span>
          <span class="word">${b.word}</span>
        </button>`;
      })}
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
      const look = vacuumLook(creature, stateObj, id);
      resident = renderResident(creature, look.mood, { walk: look.walk, bubble: look.bubble });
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
          <span class="title-text">${cfg.title ?? 'Vacuum'}</span>
          ${source}
        </div>
        <div class="vac-main">
          ${this.renderTile(m)}
          <div class="vac-info">
            <div class="label">Status</div>
            <div class="status ${status}">${m ? statusText(m) : 'No entity'}</div>
            ${m?.charging ? html`<div class="chg">${stateWords(m.charging)}</div>` : nothing}
          </div>
        </div>
        ${
          m
            ? html`<div class="battery">
                  ${renderEnergyBar({
                    pct: m.battery,
                    level: CORE_LEVEL_ENERGY[m.batteryLevel],
                    label: 'Battery',
                    valueText: batteryValue(m),
                  })}
                </div>
                ${this.renderCommands(m)}`
            : nothing
        }
      </div>`;
  }
}

registerCard(
  {
    type: BoberopiaVacuumCard.cardType,
    name: 'Boberopia Vacuum',
    description:
      'A robot vacuum lapping its floor tile, a battery bar and command bricks, with Scuttlebot',
  },
  BoberopiaVacuumCard,
  DOCS_URL,
);
